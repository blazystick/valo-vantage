from pathlib import Path
reader = Path("third_party/vrfview/src/reader.ts")
source = reader.read_text()
old = "    if (!(blob instanceof Blob) || blob instanceof File || blob.size !== size) return this.reject('rawRead')"
new = "    if (!blob || typeof blob.arrayBuffer !== 'function' || blob.size !== size) return this.reject('rawRead')"
if old not in source:
    raise SystemExit("Could not locate the VRF local-file realm check")
reader.write_text(source.replace(old, new, 1))
main = Path("third_party/vrfview/src/main.ts")
source = main.read_text()
source = source.replace(" + ' · vrfview'", " + ' · VANTAGE'")
main.write_text(source)
styles = Path("third_party/vrfview/web/style.css")
assets = Path("third_party/vrfview/src/assets.ts")
source = assets.read_text()
old_opacity = "this.map = { transform, image, opacity: 0.88 }"
if old_opacity not in source:
    raise SystemExit("Could not locate official map image layer")
assets.write_text(source.replace(old_opacity, "this.map = { transform, image, opacity: 1 }", 1))
terrain = Path("third_party/vrfview/src/terrain.ts")
source = terrain.read_text()
needle = "      ctx.drawImage(image.image, 0, 0, 1, 1)"
insert = """      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.filter = 'none'
      ctx.drawImage(image.image, 0, 0, 1, 1)
      ctx.filter = 'none'"""
if needle not in source:
    raise SystemExit("Could not locate official map draw call")
terrain.write_text(source.replace(needle, insert, 1))
roster = Path("third_party/vrfview/src/roster.ts")
source = roster.read_text()
label_anchor = "    const label = info.name(id), dead = player.deadAt !== undefined, selected = follow === id"
if label_anchor not in source:
    raise SystemExit("Could not locate the replay roster name label")
source = source.replace(label_anchor, "    this.installVantageNames()\n    const label = (window as any).__vantageRiotNames?.[id] || info.name(id), dead = player.deadAt !== undefined, selected = follow === id", 1)
update_anchor = "  update(frame: Frame) {"
listener = """  private staticNamesInstalled = false

  private installVantageNames() {
    if (this.staticNamesInstalled) return
    this.staticNamesInstalled = true
    window.addEventListener('message', event => {
      if (event.source !== window.parent || event.origin !== location.origin || event.data?.type !== 'vantage-vrf-player-names') return
      const names = event.data.names
      if (!names || typeof names !== 'object') return
      ;(window as any).__vantageRiotNames = names
      for (const card of document.querySelectorAll<HTMLElement>('.players .player[data-player]')) {
        const name = names[Number(card.dataset.player)]
        if (typeof name === 'string') {
          const label = card.querySelector('strong')
          if (label) label.textContent = name
        }
      }
    })
  }

"""
if update_anchor not in source:
    raise SystemExit("Could not locate replay roster update method")
source = source.replace(update_anchor, listener + update_anchor, 1)
needle = "      card.node.dataset.player = String(id)\n"
insert = """      card.node.dataset.player = String(id)
      if (window.parent !== window) card.node.addEventListener('contextmenu', event => {
        event.preventDefault()
        event.stopPropagation()
        window.parent.postMessage({ type: 'vantage-vrf-player-select', playerId: id }, location.origin)
      })
"""
class_hook = "    card.node.className = 'player' + (dead ? ' dead' : '') + (selected ? ' selected' : '')" + chr(10)
class_insert = class_hook + "    if (card.node.dataset.vantageCoachSelected === 'true') card.node.classList.add('vantage-coach-selected')" + chr(10)
if class_hook not in source:
    raise SystemExit("Could not locate replay roster player class hook")
source = source.replace(class_hook, class_insert, 1)
if needle not in source:
    raise SystemExit("Could not locate the replay roster player card hook")
source = source.replace('<strong>${esc(label)}</strong>', '<strong>${esc(label)}</strong>')
source = source.replace('<span class="agent">${image(art.roleIcons.get(key), \'role\', role ?? \'\', join(role, profile?.role?.description))}${esc(agent)}</span>', '<span class="agent">${image(art.roleIcons.get(key), \'role\', role ?? \'\', join(role, profile?.role?.description))}${esc(role ?? \'\')}</span>')
if '<strong>${esc(label)}</strong>' not in source:
    raise SystemExit("Could not apply agent-name roster label")

# Use resolved Riot IDs consistently in the kill feed and follow indicator.
source = source.replace(
    "const name = (id?: number) => `<span class=\"${side(info.players.get(id ?? 0)?.team, frame.round)}\">${esc(info.name(id))}</span>`",
    "const name = (id?: number) => `<span class=\"${side(info.players.get(id ?? 0)?.team, frame.round)}\">${esc((window as any).__vantageRiotNames?.[id ?? 0] || info.name(id))}</span>`"
)
source = source.replace(
    "const title = p.deadAt === undefined ? t('following', info.name(p.id)) : t('deathLocation', info.name(p.id))",
    "const displayName = (window as any).__vantageRiotNames?.[p.id] || info.name(p.id)\n    const title = p.deadAt === undefined ? t('following', displayName) : t('deathLocation', displayName)"
)
roster.write_text(source.replace(needle, insert, 1))
styles.write_text(styles.read_text() + """
/* VANTAGE replay layout: fixed rails, deliberate spacing, native viewer motion. */
:root {
  --bg:#08090c; --surface:#0d0f13; --card:#13161c; --raised:#1c2028;
  --line:#292e38; --hairline:#20242c; --text:#f2f3f5; --muted:#a0a6b1;
  --subtle:#777f8c; --mint:#ff4655; --coral:#ff5360; --aqua:#55a8e8;
  --gold:#f2c65d; --header:64px; --rounds:46px; --footer:88px;
  --rail:clamp(250px,24vw,340px);
  font-family:Inter,"Segoe UI",Arial,sans-serif;
  color-scheme:dark; background:var(--bg); color:var(--text);
}
* { box-sizing:border-box; }
body {
  display:grid; height:100vh; height:100dvh; overflow:hidden;
  grid-template-columns:minmax(0,1fr);
  grid-template-rows:var(--header) var(--rounds) minmax(0,1fr) var(--footer);
  background:var(--bg);
}
.match,.rounds,footer { background:var(--surface); border-color:var(--line); }
.match { min-width:0; padding-inline:18px; gap:16px; }
.identity { min-width:0; gap:16px; }
h1 { font-style:normal; font-size:21px; letter-spacing:.02em; }
h1 span { color:var(--mint); }
.match-name { min-width:0; }
#map-name { max-width:180px; }
.scoreboard { gap:18px; }
.score b { font-size:28px; }
.clock { gap:9px; padding-inline:14px; }
#clock { font-size:20px; }
.actions { gap:6px; }
.actions button { border-radius:5px; min-height:36px; }
.actions .primary,#play { background:#ff4655; color:#fff; }
.rounds { gap:8px; padding-inline:16px; }
.round { min-width:28px; border-radius:4px; }
.round.current { background:#f1f2f4; color:#111318; }
#workspace {
  display:grid; min-height:0; min-width:0; overflow:hidden;
  grid-template-columns:minmax(220px,var(--rail)) minmax(360px,1fr) minmax(220px,var(--rail));
  grid-template-rows:34px minmax(0,1fr) 34px minmax(0,1fr);
  background:#08090c;
}
.team { display:contents; }
.team.attack > .team-title { grid-column:1; grid-row:1; }
#attack-players { grid-column:1; grid-row:2; }
.team.defend > .team-title { grid-column:1; grid-row:3; }
#defend-players { grid-column:1; grid-row:4; }
#attack-buy,#defend-buy,.team.attack > .team-bottom { display:none!important; }
.team-title {
  min-width:0; min-height:0; padding:0 14px;
  background:#0b0d11; border-bottom:1px solid #252a33;
}
.team-title h2 { font-size:12px; text-transform:uppercase; letter-spacing:.08em; }
.team-title h2:before { width:3px; height:12px; border-radius:0; }
.team-title > span { font-size:11px; }
.players {
  display:grid; grid-template-columns:minmax(0,1fr);
  grid-template-rows:repeat(5,minmax(0,1fr)); gap:5px;
  min-width:0; min-height:0; overflow:auto;
  padding:6px 9px; background:#0b0d11;
}
.player {
  display:grid; grid-template-columns:38px minmax(0,1fr) auto;
  grid-template-rows:minmax(0,1fr) 15px 4px;
  align-content:center; align-items:center; gap:2px 8px;
  min-width:0; min-height:0; width:100%; padding:4px 7px;
  border:1px solid #292e38; border-left:2px solid var(--team);
  border-radius:4px; background:#12151b;
  transition:background-color .16s ease,border-color .16s ease,transform .16s ease;
}
.player:enabled:hover { transform:translateX(2px); background:#1a1e26; }
.badge { grid-area:1/1/3; width:34px; height:34px; border-radius:50%; }
.player-top { grid-area:1/2; display:flex; flex-direction:column; align-items:flex-start; gap:1px; min-width:0; }
.player-top strong { display:block; max-width:100%; font-size:12px; line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.player-top .agent { font-size:10px; color:#9299a5; }
.ult { grid-area:1/3; }
.player-line { grid-area:2/2/3/4; min-width:0; gap:5px; font-size:10px; }
.weapon-image { max-width:34px; }
.gun-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.credits { margin-left:auto; font-size:10px; }
.vitals { grid-area:3/2/4/4; min-width:0; gap:5px; margin:0; font-size:9px; }
.hp { height:3px; max-width:none; }
.vitals b,.armor,.kda { font-size:9px; }
.team.defend > .team-bottom {
  grid-column:3; grid-row:1/5; display:flex!important;
  flex-direction:column; min-width:0; min-height:0;
  margin:10px; padding:12px; overflow:hidden;
  border:1px solid #292e38; border-radius:6px; background:#0e1116;
}
#all-kills {
  display:flex; justify-content:space-between; width:100%; min-height:34px;
  padding:0 0 9px; border-bottom:1px solid #292e38;
  text-align:left; font-size:12px;
}
#all-kills small { color:var(--muted); }
#feed { flex:1; min-height:0; overflow:auto; padding-top:6px; }
.feed-item {
  display:grid; grid-template-columns:36px minmax(0,1fr) 24px minmax(0,1fr);
  gap:4px; padding:8px 2px; border-bottom:1px solid #20242c;
  background:transparent; font-size:10px;
}
.feed-item time { color:var(--muted); }
#stage {
  grid-column:2; grid-row:1/5; min-width:0; min-height:0;
  margin:10px; overflow:hidden; border:1px solid #292e38;
  border-radius:6px; background-color:#0b0d11;
  background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);
  background-size:32px 32px;
}
#board { display:block; width:100%; height:100%; }
#zoom,#tools,#heat-legend,#following,#inspector,#tip,#toast {
  border-radius:5px; border-color:#343a45; background:#11151b;
}
#zoom button,#tools button { min-width:30px; min-height:30px; }
footer {
  display:grid; grid-template-columns:auto minmax(160px,1fr) auto;
  gap:12px; min-width:0; padding-inline:12px; border-top:1px solid #292e38;
}
#transport { gap:4px; }
#transport button,.dock button { min-height:34px; border-radius:4px; }
#play { min-width:38px; }
.timeline-stack { min-width:0; }
.track-wrap { display:grid; grid-template-columns:42px minmax(0,1fr) 42px; align-items:center; gap:8px; }
#scrubber { min-width:0; height:28px; }
#scrubber canvas { width:100%; height:100%; }
#seek { z-index:3; }
.dock { gap:4px; }
@media (max-width:1050px) {
  :root { --rail:clamp(205px,24vw,250px); --header:58px; --footer:78px; }
  .match { padding-inline:10px; }
  .match-name #source { display:none; }
  .scoreboard { gap:9px; }
  .actions button { padding-inline:7px; }
  .dock button span { display:none; }
  .player { grid-template-columns:32px minmax(0,1fr) auto; padding-inline:5px; }
  .badge { width:29px; height:29px; }
}
@media (max-width:760px) {
  :root { --header:52px; --rounds:40px; --footer:66px; }
  body { grid-template-rows:var(--header) var(--rounds) minmax(0,1fr) var(--footer); }
  .match-name,.actions #demo,.actions #language,.actions #help { display:none; }
  .scoreboard { position:static; transform:none; margin-left:auto; }
  .score b { font-size:21px; }
  .clock { gap:5px; padding-inline:7px; }
  #clock { font-size:15px; }
  #workspace {
    overflow:auto; grid-template-columns:minmax(0,1fr) minmax(0,1fr);
    grid-template-rows:minmax(280px,48vh) 30px auto 30px auto minmax(140px,auto);
  }
  #stage { grid-column:1/3; grid-row:1; margin:5px; }
  .team.attack > .team-title { grid-column:1; grid-row:2; }
  #attack-players { grid-column:1; grid-row:3; }
  .team.defend > .team-title { grid-column:2; grid-row:4; }
  #defend-players { grid-column:2; grid-row:5; }
  .players { grid-template-rows:repeat(5,minmax(52px,auto)); padding:5px; }
  .player { min-height:50px; }
  .team.defend > .team-bottom { grid-column:1/3; grid-row:6; margin:5px; min-height:130px; }
  footer { grid-template-columns:auto minmax(0,1fr); padding-inline:6px; }
  #transport #back,#transport #forward,#transport #loop,.dock { display:none; }
  .track-wrap { grid-template-columns:34px minmax(0,1fr) 34px; gap:4px; }
}

""")
