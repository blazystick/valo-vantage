from pathlib import Path
# VANTAGE: expose only the validated replay account UUID needed for Riot ID lookup.
model = Path("../vrfkit/crates/vrfkit/src/vrfview/model.rs")
model_source = model.read_text()
player_model = """    pub agent: Option<&'static str>,
}"""
player_model_new = """    pub agent: Option<&'static str>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub puuid: Option<String>,
}"""
if player_model not in model_source:
    raise SystemExit("Could not locate the redacted VRF player model")
model_source = model_source.replace(player_model, player_model_new, 1)
model_source = model_source.replace("redacted: true,", "redacted: false,", 1)
model.write_text(model_source)

# Keep the decoder's privacy opt-in strict, but use a typed bool across the
# wasm-bindgen ABI so the explicit `true` passed by decode.ts cannot
# be misread as a non-boolean JsValue.
web = Path("../vrfkit/crates/vrfkit-wasm/src/web.rs")
web_source = web.read_text()
old_abi = "export function convert_vrf_to_vrfview_json(\\n    fileBytes: number, readAt: ReadAt, progress: Progress, redact?: true\\n): Uint8Array;"
new_abi = "export function convert_vrf_to_vrfview_json(\\n    fileBytes: number, readAt: ReadAt, progress: Progress, redact: true\\n): Uint8Array;"
if old_abi not in web_source:
    raise SystemExit("Could not locate decoder privacy ABI declaration")
web_source = web_source.replace(old_abi, new_abi, 1)
old_guard = """    redact: JsValue,
) -> Result<Uint8Array, JsValue> {
    if !redact.is_undefined() && redact.as_bool() != Some(true) {"""
new_guard = """    redact: bool,
) -> Result<Uint8Array, JsValue> {
    if !redact {"""
if old_guard not in web_source:
    raise SystemExit("Could not locate strict decoder privacy guard")
web.write_text(web_source.replace(old_guard, new_guard, 1))

parser = Path("../vrfkit/crates/vrfkit/src/vrfview.rs")
parser_source = parser.read_text()
parser_source = parser_source.replace(
    "//! A bundle carries\n//! no account, actor or session identifiers.",
    "//! The VANTAGE build additionally projects validated account UUIDs for Riot ID lookup."
)
player_row = """                id,
                label: format!("Player {id}"),
                agent,
                team,
            });"""
player_row_new = """                id,
                label: format!("Player {id}"),
                agent,
                team,
                puuid: p.subject.as_ref().map(|subject| subject.as_str().to_owned()),
            });"""
if player_row not in parser_source:
    raise SystemExit("Could not locate validated player subject projection")
parser.write_text(parser_source.replace(player_row, player_row_new, 1))

path = Path("src/main.ts")
source = path.read_text()
needle = "  const { data } = replay\n"
if needle not in source:
    raise SystemExit("Could not locate replay installation hook")
insert = """  const { data } = replay
if (origin === 'direct-vrf') {
  const identityProbe = (data.players || []).map(player => {
    const rawPlayer = player as unknown as Record<string, unknown>
    return {
      id: rawPlayer.id ?? null,
      puuid: rawPlayer.puuid ?? null,
      subject: rawPlayer.subject ?? null,
      keys: Object.keys(rawPlayer),
    }
  })
  console.info('[VANTAGE VRF DECODER] Raw identity probe', {
    playerCount: identityProbe.length,
    withPuuid: identityProbe.filter(player => typeof player.puuid === 'string').length,
    players: identityProbe,
  })
}
if (origin === 'direct-vrf' && window.parent !== window) {
  const tracks = data.tracks.slice(0, 12).map(track => {
    const source = track.samples
    const count = Math.floor(source.length / 6)
    const samples = []
    for (const round of data.rounds) {
      const indices = []
      for (let i = 0; i < count; i++) {
        const time = source[i * 6]
        if (time >= round.start && time <= round.end) indices.push(i)
      }
      const step = Math.max(1, Math.ceil(indices.length / 10))
      for (let j = 0; j < indices.length; j += step) {
        const i = indices[j]
        for (let k = 0; k < 6; k++) samples.push(source[i * 6 + k])
      }
    }
    return { p: track.p, samples }
  })
  const compact = {
    format: data.format,
    map: data.map,
    players: data.players.slice(0, 20),
    rounds: data.rounds,
    events: data.events,
    states: data.states,
    tracks,
    provenance: data.provenance,
  }
  window.parent.postMessage({ type: 'vantage-vrf-replay', bundle: compact }, location.origin)
}
"""
path.write_text(source.replace(needle, insert, 1))
main = Path("src/main.ts")
source = main.read_text()
transport_hook = "let transport: Transport, coaching: DeferredReview, evidence: EvidencePanel | undefined"
listener = "\n".join([
    "window.addEventListener('message', event => {",
    "  if (event.source !== window.parent || event.origin !== location.origin) return",
    "  const request = event.data",
    "  if (request?.type !== 'vantage-vrf-seek-range' || !Number.isFinite(request.startMs) || !Number.isFinite(request.endMs)) return",
    "  const index = board.replay.data.rounds.findIndex(round => round.number === Number(request.roundNumber))",
    "  if (index < 0) return",
    "  const round = board.replay.data.rounds[index]",
    "  const start = Math.max(round.start, Math.min(round.end, request.startMs))",
    "  const end = Math.max(start, Math.min(round.end, request.endMs))",
    "  transport.jump(start)",
    "  const scrubber = document.getElementById('scrubber')",
    "  if (!scrubber) return",
    "  scrubber.querySelector('.vantage-selected-range')?.remove()",
    "  const marker = document.createElement('div')",
    "  marker.className = 'vantage-selected-range'",
    "  const span = Math.max(1, round.end - round.start)",
    "  const left = Math.max(0, Math.min(100, (start - round.start) / span * 100))",
    "  const right = Math.max(left, Math.min(100, (end - round.start) / span * 100))",
    "  marker.style.left = left + '%'",
    "  marker.style.width = Math.max(0.7, right - left) + '%'",
    "  marker.title = 'Selected coaching interval'",
    "  const seek = document.getElementById('seek')",
    "  scrubber.insertBefore(marker, seek || null)",
    "})",
])
if transport_hook not in source:
    raise SystemExit("Could not locate viewer transport hook")
source = source.replace(transport_hook, transport_hook + "\n" + listener, 1)
main.write_text(source)
