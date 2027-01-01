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
model.write_text(model_source)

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

# Permit exactly one validated UUID field in the browser's strict direct-import schema.
import json
policy_path = Path("scripts/browser-policy.json")
policy = json.loads(policy_path.read_text())
if "puuid" not in policy["keys"]["player"]:
    policy["keys"]["player"].append("puuid")
policy_path.write_text(json.dumps(policy, indent=2) + "\n")

model_types = Path("src/model.ts")
types_source = model_types.read_text()
types_anchor = "  agent: string | null\n  role?: string"
types_replacement = "  agent: string | null\n  puuid?: string\n  role?: string"
if types_anchor not in types_source:
    raise SystemExit("Could not locate browser Player type")
types_source = types_source.replace(types_anchor, types_replacement, 1)
validation_anchor = "(player.agent === null || label(player.agent)) && (player.role === undefined || label(player.role)), 'player fields')"
validation_replacement = "(player.agent === null || label(player.agent)) &&\n      (player.puuid === undefined || typeof player.puuid === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(player.puuid)) &&\n      (player.role === undefined || label(player.role)), 'player fields')"
if validation_anchor not in types_source:
    raise SystemExit("Could not locate browser player validation")
model_types.write_text(types_source.replace(validation_anchor, validation_replacement, 1))

validator = Path("src/wasm-drop/validate.ts")
validator_source = validator.read_text()
privacy_anchor = "(player.agent === null || policy.agents.includes(player.agent)))"
privacy_replacement = "(player.agent === null || policy.agents.includes(player.agent)) &&\n      (player.puuid === undefined || typeof player.puuid === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(player.puuid)))"
if privacy_anchor not in validator_source:
    raise SystemExit("Could not locate strict player privacy validation")
validator.write_text(validator_source.replace(privacy_anchor, privacy_replacement, 1))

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


# VANTAGE compact replay interface: fixed controls and readable player rails.
from pathlib import Path
import re
viewer_html = Path("web/index.html")
html = viewer_html.read_text()
html = html.replace('<strong data-i18n="rounds"></strong>', '')
html = re.sub(r'\s*<button id="round-buy".*?</button>', '', html, count=1)
html = re.sub(r'\s*<button id="round-trades".*?</button>', '', html, count=1)
html = re.sub(r'\s*<button id="demo".*?</button>', '', html, count=1)
html = re.sub(r'\s*<button id="help".*?</button>', '', html, count=1)
html = re.sub(r'<button id="loop".*?</button>', '', html, count=1)
html = re.sub(r'<div id="jump-controls".*?</div>', '', html, count=1, flags=re.S)
html = re.sub(r'<button id="review".*?</button>', '', html, count=1)
html = re.sub(r'<button id="heat-settings".*?</button>', '', html, count=1)
html = re.sub(r'<button id="heat".*?</button>', '', html, count=1)
html = html.replace('<button data-panel="events" aria-controls="events-panel" data-title="eventsHint"><i data-icon="list"></i><span data-i18n="events"></span></button>',
                    '<button id="vantage-kill-feed" data-panel="events" aria-controls="events-panel"><i data-icon="list"></i><span>Kill Feed</span></button>', 1)
html = html.replace('<button data-panel="layers" aria-controls="layers-panel" data-title="displayHint"><i data-icon="layers"></i><span data-i18n="display"></span></button>', '', 1)
html = html.replace('<button id="map-settings" data-panel="map" aria-controls="map-panel" data-title="moreHint"><i data-icon="settings"></i><span data-i18n="more"></span></button>', '', 1)
html = re.sub(r'<div class="team-bottom spike-card">.*?</div>\s*</div>', '', html, count=1, flags=re.S)
html = re.sub(r'<div class="team-bottom">\s*<button id="all-kills".*?</div>\s*</div>', '', html, count=1, flags=re.S)
html = html.replace('<span lang="ko">한국어</span><span aria-hidden="true">/</span><span lang="en">EN</span>', '<span>EN / TR</span>', 1)
html = html.replace('<title>vrfview</title>', '<title>VANTAGE Replay</title>', 1)
html = html.replace('<b id="round-number"></b>', '', 1).replace('<strong id="clock"></strong>', '', 1)
html = html.replace('<span id="attack-alive"></span>', '', 1).replace('<span id="defend-alive"></span>', '', 1)
html = html.replace('<small id="attack-count"></small>', '', 1).replace('<small id="defend-count"></small>', '', 1)
html = html.replace('<button id="back" data-title="back" data-label="back"><span data-i18n="back5"></span></button>', '', 1)
html = html.replace('<button id="forward" data-title="forward" data-label="forward"><span data-i18n="forward5"></span></button>', '', 1)

injected = r"""
<style>
:root{--vantage-bg:#090c11;--vantage-panel:#111720;--vantage-line:#283342;--vantage-red:#ff4655;--vantage-blue:#54a9e8;font-family:Inter,"Segoe UI",Arial,sans-serif}
html,body{width:100%;height:100%;min-width:0;overflow:hidden;background:var(--vantage-bg)}
body{display:grid;grid-template-rows:60px 46px minmax(0,1fr) 76px}
.match{height:60px;min-width:0;padding:0 18px;background:#10151d;border-bottom:1px solid var(--vantage-line)}
.identity h1{font-size:19px;letter-spacing:.07em;font-weight:850}
.identity h1:before{content:"V";display:inline-grid;place-items:center;width:27px;height:27px;margin-right:9px;border:1px solid var(--vantage-red);color:var(--vantage-red)}
.identity h1 span{color:var(--vantage-red)}
#source,.clock{display:none!important}
.scoreboard{gap:14px}
.score b{font-size:25px}
.actions{gap:7px}
.actions #language{border:1px solid #344253;border-radius:4px;min-height:32px}
.rounds{height:46px;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;background:#111720;border-bottom:1px solid var(--vantage-line)}
.rounds>strong,.rounds>button{display:none!important}
.rounds #strip{display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;max-width:100%;overflow:hidden}
.rounds #strip button{min-width:31px;height:30px;border-radius:4px}
#workspace{display:grid!important;grid-template-columns:minmax(220px,min(24vw,310px)) minmax(300px,1fr) minmax(220px,min(24vw,310px));grid-template-rows:minmax(0,1fr);gap:0;min-width:0;min-height:0;overflow:hidden;background:#080b10}
.team{display:flex!important;flex-direction:column!important;min-width:0;min-height:0;overflow:hidden;background:#0c1118}
.team.attack{grid-column:3;grid-row:1}.team.defend{grid-column:1;grid-row:1}
#stage{grid-column:2;grid-row:1;min-width:0;min-height:0;margin:8px;border:1px solid var(--vantage-line);border-radius:5px;overflow:hidden}
#board{width:100%;height:100%;display:block}
.team-title{height:36px;min-height:36px;display:flex;align-items:center;justify-content:center;padding:0 10px;background:#121923;border-bottom:1px solid var(--vantage-line)}
.team-title h2{font-size:11px;letter-spacing:.12em;font-weight:850}
.team.attack .team-title h2{color:#ff6874}.team.defend .team-title h2{color:#65b9f1}
.team-title>span,.team-buy,.team-bottom,.spike-card,#objective,#feed,#all-kills{display:none!important}
.players{display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(5,minmax(0,1fr));gap:6px;min-width:0;min-height:0;overflow:hidden;padding:8px;background:#0a0f16}
.player{display:grid;grid-template-columns:42px minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) 16px 5px;align-items:center;gap:2px 8px;min-width:0;min-height:0;width:100%;padding:5px 8px;border:1px solid #2b3543;border-radius:5px;background:#151c26}
.team.defend .player{border-left:3px solid var(--vantage-blue)}.team.attack .player{border-left:3px solid var(--vantage-red)}
.badge{grid-area:1/1/3;width:38px;height:38px;border-radius:50%;overflow:visible}
.player-top{grid-area:1/2;display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0}
.player-top strong{max-width:100%;font-size:12px;font-weight:750;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.player-top .agent{font-size:10px;color:#9eabbc}
.player-line{grid-area:2/2;display:flex;align-items:center;gap:6px;min-width:0;font-size:10px}
.weapon-image{max-width:30px;max-height:18px;object-fit:contain}
.gun-name{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ammo{font-size:9px;color:#aab6c4}.credits{grid-column:3;grid-row:2;font-size:9px;white-space:nowrap}
.vitals{grid-area:3/2/4/4;display:flex;align-items:center;gap:6px;min-width:0;margin:0;font-size:9px}
.hp{height:4px;flex:1;max-width:none;border-radius:2px}.hp i{border-radius:2px}
.armor,.kda{white-space:nowrap}
footer{height:76px;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:14px;padding:8px 14px;background:#10151d;border-top:1px solid var(--vantage-line);min-width:0}
#transport{display:flex;align-items:center;gap:8px}
#transport button{height:38px;min-width:42px;border-radius:5px}
#speeds{height:36px;min-width:68px}
.timeline-stack{min-width:0;width:100%}
.track-wrap{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;gap:8px}
#scrubber{height:28px;min-width:0}#scrubber canvas{width:100%;height:100%}#seek{width:100%}
#jump-controls,.dock,.heat-toggle,#compact,#inspector{display:none!important}
#round-number,#clock,#phase,#attack-count,#defend-count,#attack-alive,#defend-alive{display:none!important}
@media(max-width:900px){body{grid-template-rows:54px 42px minmax(0,1fr) 66px}.match{height:54px;padding-inline:8px}.scoreboard{gap:6px}.score b{font-size:19px}#workspace{grid-template-columns:minmax(160px,26vw) minmax(0,1fr) minmax(160px,26vw)}.player{grid-template-columns:30px minmax(0,1fr);padding:3px 5px;gap:1px 5px}.badge{width:28px;height:28px}.player-top strong{font-size:10px}.player-top .agent,.player-line{font-size:9px}.credits{display:none!important}}
@media(max-width:640px){body{grid-template-rows:50px 38px minmax(0,1fr) 60px}.match{height:50px}.identity .match-name{display:none}.scoreboard{margin-left:auto}.score b{font-size:16px}#workspace{grid-template-columns:minmax(115px,1fr) minmax(0,1.5fr) minmax(115px,1fr)}.team-title{height:28px;min-height:28px;padding:0 3px}.team-title h2{font-size:9px}.players{padding:4px 3px;gap:4px}.player{grid-template-columns:1fr;grid-template-rows:22px 15px 4px;padding:3px;gap:1px}.badge,.ult,.credits{display:none!important}.player-top{grid-area:1/1}.player-top strong{font-size:9px}.player-top .agent{font-size:8px}.player-line{grid-area:2/1}.vitals{grid-area:3/1}.armor,.kda{display:none!important}footer{height:60px;padding:4px 6px;gap:5px}#transport button{min-width:34px;height:32px}#speeds{min-width:54px;height:32px}.track-wrap{grid-template-columns:30px minmax(0,1fr) 30px;gap:4px}}
</style>
<script>
(() => {
  const $ = id => document.getElementById(id);
  const force = () => {
    const setCheck=(id,value)=>{const n=$(id);if(n&&n.checked!==value){n.checked=value;n.dispatchEvent(new Event('change',{bubbles:true}));}};
    setCheck('skip-buy',true);setCheck('hide-results',true);setCheck('assets',true);
    const trail=$('trail');if(trail&&trail.value!=='3'){trail.value='3';trail.dispatchEvent(new Event('change',{bubbles:true}));}
    document.querySelectorAll('#layer-options input[type=checkbox][data-layer]').forEach(box=>{
      const text=((box.dataset.layer||'')+' '+(box.closest('label')?.innerText||'')).toLowerCase();
      const off=/elevation|high.?contrast/.test(text);
      if(box.checked===off){box.checked=!off;box.dispatchEvent(new Event('change',{bubbles:true}));}
    });
  };
  const trim=()=>{
    ['round-buy','round-trades','demo','help','loop','review','heat','heat-settings','map-settings','attack-alive','defend-alive','attack-count','defend-count','round-number','clock','objective','feed','all-kills'].forEach(id=>{const n=$(id);if(n)n.remove();});
    const rounds=document.querySelector('.rounds>strong');if(rounds)rounds.remove();
    const partial=[...document.querySelectorAll('*')].find(n=>n.children.length===0&&/partial replay/i.test(n.textContent||''));if(partial)partial.remove();
    const jumps=$('jump-controls');if(jumps)jumps.remove();
    const dock=document.querySelector('footer .dock');if(dock)dock.remove();
    const spike=document.querySelector('.spike-card');if(spike)spike.remove();
    const bottom=document.querySelector('.team.defend .team-bottom');if(bottom)bottom.remove();
    const lang=$('language');if(lang){lang.innerHTML='EN / TR';lang.title='English / Türkçe';}
  };
  const init=()=>{trim();force();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  const observer=new MutationObserver(()=>{trim();force();});observer.observe(document.documentElement,{subtree:true,childList:true});setTimeout(()=>observer.disconnect(),10000);
})();
</script>
"""
html = html.replace('</head>', injected + '\n</head>', 1)
viewer_html.write_text(html)

# Keep the footer Kill Feed shortcut visible in place of Heatmap/Display/More.

viewer_html = Path("web/index.html")
html = viewer_html.read_text()
html = html.replace("</head>", "\n<style id=\"vantage-footer-patch\">\nfooter{grid-template-columns:auto minmax(0,1fr) auto!important}\nfooter .dock{display:flex!important;align-items:center;justify-content:flex-end}\nfooter .dock>*:not(#vantage-kill-feed){display:none!important}\n#vantage-kill-feed{display:inline-flex!important;align-items:center;gap:7px;min-height:36px;padding:0 12px;border:1px solid #344253;border-radius:5px;background:#151d28;color:#f4f6f8;font-weight:700}\n</style>\n" + "\n</head>", 1)
viewer_html.write_text(html)

# The viewer CSP blocks inline JavaScript; ship the VANTAGE UI controller as a same-origin asset.
viewer_html = Path("web/index.html")
html = viewer_html.read_text()
controller = re.search(r'<script>\s*(\(\(\) => \{.*?\}\)\(\);)\s*</script>', html, re.S)
if controller:
    Path("web/vantage-ui.js").write_text(controller.group(1) + "\n")
    html = html[:controller.start()] + '<script src="./vantage-ui.js" defer></script>' + html[controller.end():]
    viewer_html.write_text(html)

# Preserve the single Kill Feed dock item; other dock controls are hidden by the compact skin.
ui_controller = Path("web/vantage-ui.js")
if ui_controller.exists():
    ui = ui_controller.read_text()
    ui = ui.replace("    const dock=document.querySelector('footer .dock');if(dock)dock.remove();\n", "")
    ui_controller.write_text(ui)

# Allow the Kill Feed events drawer to open when its dock shortcut is pressed.
viewer_html = Path("web/index.html")
html = viewer_html.read_text()
html = html.replace("</head>", '<style>#inspector:not([hidden]){display:flex!important;z-index:30}</style>\n</head>', 1)
viewer_html.write_text(html)
