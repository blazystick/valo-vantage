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
/* VANTAGE Replay Lab — fixed tactical three-column composition. */
:root{
  --bg:#080a0e;--surface:#10141b;--card:#151b24;--raised:#202936;
  --line:#2b3543;--hairline:#202936;--text:#f3f5f8;--muted:#a5afbd;
  --subtle:#768394;--mint:#ff4655;--coral:#ff5967;--aqua:#55a8e8;
  --gold:#f4c85c;--header:62px;--rounds:44px;--footer:82px;
  --rail:clamp(220px,22vw,300px);
  font-family:Inter,"Segoe UI",Arial,sans-serif;color-scheme:dark;
}
*,*::before,*::after{
  animation:initial!important;transition:initial!important;
  text-shadow:initial!important;
}
body{
  display:grid!important;grid-template-columns:minmax(0,1fr);
  grid-template-rows:var(--header) var(--rounds) minmax(0,1fr) var(--footer);
  width:100%;height:100vh;height:100dvh;min-width:0;overflow:hidden;
  background:var(--bg);color:var(--text);
}
.match,.rounds,footer{min-width:0;background:var(--surface);border-color:var(--line)}
.match{height:var(--header);padding:0 18px;gap:14px}
.identity{min-width:0;gap:12px}
h1{font-size:19px;font-weight:850;letter-spacing:.07em}
h1:before{content:"V";display:inline-grid;place-items:center;width:27px;height:27px;margin-right:9px;border:1px solid #ff4655;color:#ff4655;font-size:16px}
h1 span{color:#ff4655}
.scoreboard{gap:16px}
.score b{font-size:27px}
.clock{padding:0 12px}
#clock{font-size:19px}
.actions{gap:6px}
.actions button{min-height:34px;padding-inline:10px;border-radius:4px}
.actions .primary,#play{background:#ff4655;color:white;border-color:#ff4655}
.rounds{height:var(--rounds);gap:7px;padding:0 14px}
.round{min-width:28px;height:28px;border-radius:4px}
.round.current{background:#f3f5f8;color:#11151b}
#workspace{
  display:grid!important;grid-template-columns:minmax(0,var(--rail)) minmax(340px,1fr) minmax(0,var(--rail));
  grid-template-rows:30px 24px minmax(0,1fr) 126px;
  gap:0;min-width:0;min-height:0;overflow:hidden;background:#080a0e;
}
.team{display:contents!important}
.team.attack>.team-title{grid-column:3;grid-row:1}
#attack-buy{grid-column:3;grid-row:2}
#attack-players{grid-column:3;grid-row:3}
.team.attack>.team-bottom{grid-column:3;grid-row:4}
.team.defend>.team-title{grid-column:1;grid-row:1}
#defend-buy{grid-column:1;grid-row:2}
#defend-players{grid-column:1;grid-row:3}
.team.defend>.team-bottom{grid-column:1;grid-row:4}
#stage{
  grid-column:2;grid-row:1/5;position:relative;min-width:0;min-height:0;
  margin:9px;overflow:hidden;border:1px solid #2b3543;border-radius:6px;
  background:#0b1017;
}
#board{display:block;width:100%;height:100%;max-width:100%;max-height:100%}
.team-title{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  min-width:0;min-height:0;padding:0 12px;background:#10151d;
  border-bottom:1px solid #2b3543;
}
.team-title h2{font-size:11px;font-weight:850;letter-spacing:.11em;text-transform:uppercase}
.team.attack>.team-title h2{color:#ff6672}
.team.defend>.team-title h2{color:#64b7f2}
.team-title h2:before{display:inline-block;width:3px;height:12px;margin-right:8px;background:currentColor;content:""}
.team-title>span{font-size:10px;color:#a5afbd}
.team-buy{min-height:0;margin:0;padding:3px 10px;background:#0d1219;color:#a5afbd;font-size:10px}
.players{
  display:grid!important;grid-template-columns:minmax(0,1fr);
  grid-template-rows:repeat(5,minmax(0,1fr));gap:5px;
  min-width:0;min-height:0;overflow:hidden;padding:6px 8px;background:#0b1017;
}
#defend-players .player{--team:#55a8e8;border-left:3px solid #55a8e8}
#attack-players .player{--team:#ff5967;border-left:3px solid #ff5967}
.player{
  display:grid;grid-template-columns:36px minmax(0,1fr) auto;
  grid-template-rows:minmax(0,1fr) 13px 4px;align-items:center;
  gap:1px 7px;width:100%;min-width:0;min-height:0;padding:4px 7px;
  border:1px solid #2b3543;border-radius:4px;background:#151b24;
  transition:background .16s ease,border-color .16s ease,transform .16s ease;
}
.player:enabled:hover{transform:translateX(2px);background:#202936}
.badge{grid-area:1/1/3;width:32px;height:32px;border-radius:50%;overflow:hidden}
.player-top{grid-area:1/2;display:flex;flex-direction:column;align-items:flex-start;gap:1px;min-width:0}
.player-top strong{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;line-height:1.2}
.player-top .agent{font-size:9px;color:#9aa7b7}
.ult{grid-area:1/3}
.player-line{grid-area:2/2/3/4;display:flex;gap:5px;min-width:0;font-size:9px}
.weapon-image{max-width:31px;filter:none!important}
.gun-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.credits{margin-left:auto;font-size:9px}
.vitals{grid-area:3/2/4/4;display:flex;gap:5px;min-width:0;margin:0;font-size:8px}
.hp{height:3px;max-width:none;border-radius:2px}
.hp i{border-radius:2px}
#defend-players .player .badge{border-color:#55a8e8}
#attack-players .player .badge{border-color:#ff5967}
.team.attack>.team-bottom,.team.defend>.team-bottom{
  display:flex!important;flex-direction:column;min-width:0;min-height:0;
  margin:5px 8px 7px;padding:7px 9px;overflow:hidden;
  border:1px solid #2b3543;border-radius:5px;background:#10151d;
}
.spike-card .section-label,#all-kills{
  display:flex;justify-content:space-between;align-items:center;min-height:24px;
  padding:0 0 5px;border-bottom:1px solid #2b3543;color:#e7ebf1;font-size:10px;
}
#objective{flex:1;min-height:0;overflow:auto;border:0;background:transparent;font-size:10px}
#feed{flex:1;min-height:0;overflow:auto;padding-top:3px}
.feed-item{
  display:grid;grid-template-columns:32px minmax(0,1fr) 20px minmax(0,1fr);
  gap:4px;padding:5px 1px;border-bottom:1px solid #202936;
  border-radius:0;background:transparent;font-size:9px;
}
.feed-item time{color:#9aa7b7}
#zoom,#tools,#heat-legend,#following,#inspector,#tip,#toast{
  border:1px solid #344253;border-radius:5px;background:#101722;color:#eef2f7;
}
#zoom button,#tools button{min-width:30px;min-height:30px;border-radius:4px}
#transport{display:flex;align-items:center;gap:4px}
footer{
  display:grid;grid-template-columns:auto minmax(120px,1fr) auto;
  align-items:center;gap:10px;min-width:0;height:var(--footer);
  padding:7px 12px;border-top:1px solid #2b3543;
}
#transport button,.dock button{min-height:32px;border-radius:4px}
#play{min-width:38px}
.timeline-stack{min-width:0}
.track-wrap{display:grid;grid-template-columns:36px minmax(0,1fr) 36px;align-items:center;gap:7px}
#scrubber{position:relative;min-width:0;height:26px}
#scrubber canvas{display:block;width:100%;height:100%}
#seek{z-index:3}
#jump-controls{display:flex;gap:4px;justify-content:center;overflow:hidden}
#jump-controls button{min-height:23px;padding:1px 6px;font-size:9px}
.dock{display:flex;gap:4px}
.dock button{padding:0 8px}
@media(max-width:1050px){
  :root{--rail:clamp(190px,23vw,240px);--header:56px;--footer:74px}
  .match{padding-inline:9px}
  .match-name #source{display:none}
  .scoreboard{gap:8px}
  .actions button{padding-inline:6px}
  .dock button span{display:none}
  .player{grid-template-columns:30px minmax(0,1fr) auto;padding-inline:4px}
  .badge{width:27px;height:27px}
}
@media(max-width:760px){
  :root{--header:50px;--rounds:38px;--footer:64px}
  body{grid-template-rows:var(--header) var(--rounds) minmax(0,1fr) var(--footer)}
  .match-name,.actions #demo,.actions #language,.actions #help{display:none}
  .scoreboard{position:static;transform:none;margin-left:auto}
  .score b{font-size:20px}
  .clock{padding-inline:6px}
  #clock{font-size:14px}
  #workspace{
    overflow:auto;grid-template-columns:minmax(0,1fr) minmax(0,1fr);
    grid-template-rows:minmax(260px,42vh) 28px minmax(250px,auto) 28px minmax(250px,auto) minmax(120px,auto);
  }
  #stage{grid-column:1/3;grid-row:1;margin:5px}
  .team.defend>.team-title{grid-column:1;grid-row:2}
  #defend-players{grid-column:1;grid-row:3}
  .team.attack>.team-title{grid-column:2;grid-row:4}
  #attack-players{grid-column:2;grid-row:5}
  .team.defend>.team-bottom{grid-column:1/3;grid-row:6}
  .team.attack>.team-bottom{display:none!important}
  .players{grid-template-rows:repeat(5,minmax(48px,auto));overflow:visible;padding:5px}
  .player{min-height:48px}
  footer{grid-template-columns:auto minmax(0,1fr);padding-inline:5px}
  #transport #back,#transport #forward,#transport #loop,.dock{display:none}
  #jump-controls{display:none}
  .track-wrap{grid-template-columns:30px minmax(0,1fr) 30px;gap:3px}
}

""")
