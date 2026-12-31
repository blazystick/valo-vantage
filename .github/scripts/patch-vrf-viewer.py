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
styles.write_text(styles.read_text() + """
.player.vantage-coach-selected,
.player[data-vantage-coach-selected="true"] {
  border: 2px solid #e2bd42 !important;
  outline: none !important;
  box-shadow: none !important;
  background: inherit !important;
}
""" + """
/* VANTAGE embedded viewer: minimal, sharp and without decorative motion. */
*, *::before, *::after {
  border-radius: 2px !important;
  box-shadow: none !important;
  animation: none !important;
  transition: none !important;
  scroll-behavior: auto !important;
}
h1 { font-style: normal; }
#scrubber { position: relative !important; }
.vantage-selected-range {
  position: absolute; z-index: 2; top: 2px; bottom: 2px;
  min-width: 2px; pointer-events: none;
  background: rgba(235, 235, 235, .28);
  border-left: 2px solid #f2f2f2; border-right: 2px solid #f2f2f2;
}
#scrubber #seek { position: relative; z-index: 3; }
""")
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
    "const displayName = (window as any).__vantageRiotNames?.[p.id] || info.name(p.id)\\n    const title = p.deadAt === undefined ? t('following', displayName) : t('deathLocation', displayName)"
)
roster.write_text(source.replace(needle, insert, 1))
styles.write_text(styles.read_text() + """
.players .player.vantage-coach-selected {
  border: 2px solid #f2c94c !important;
  outline: none !important;
  box-shadow: none !important;
  filter: none !important;
  transform: none !important;
}
.players .player.vantage-coach-selected::after { display: none !important; }
""")

styles.write_text(styles.read_text() + "\n/* VANTAGE replay skin: compact match-center layout, with no AI-branded chrome. */\n:root{--bg:#08090b;--surface:#0c0d10;--card:#111318;--raised:#1a1d23;--line:#292d35;--hairline:#20232a;--text:#f1f2f4;--muted:#a1a5ae;--subtle:#777d88;--mint:#ff4655;--coral:#ff4655;--aqua:#58a9e8;--gold:#f4c85a;--header:54px;--rounds:42px;--footer:76px;--rail:clamp(230px,25vw,360px);font-family:Inter,\"Segoe UI\",Arial,sans-serif;background:#08090b;color:#f1f2f4}\nbody{grid-template-rows:var(--header) var(--rounds) minmax(0,1fr) var(--footer)}.match{background:#090a0c;border-bottom:1px solid #24262c}h1{font-style:normal;font-size:20px;letter-spacing:.04em}h1 span{color:#ff4655}\n.scoreboard{gap:12px}.score b{font-size:27px}.clock{padding:0 14px}.rounds{background:#0c0d10;border-bottom:1px solid #24262c}.round{border-radius:3px;background:#191b21;color:#b9bdc6}.round.current,.round.current:enabled:hover{background:#f2f2f2;color:#111}\n#workspace{grid-template-columns:minmax(220px,25%) minmax(360px,1fr) minmax(250px,25%);grid-template-rows:minmax(0,1fr) minmax(0,1fr);background:#08090b}\n.team{min-height:0;padding:0 12px 8px;background:#090a0c}.team.attack{grid-column:1;grid-row:1;border:0;border-bottom:1px solid #252831}.team.defend{display:contents}\n#defend-title,#defend-buy,#defend-players{grid-column:1;grid-row:2}#defend-title{align-self:start;display:flex;min-height:42px;padding:0 15px;background:#090a0c}#defend-players{align-self:stretch;min-width:0;overflow:auto;padding:0 12px 8px;background:#090a0c}\n.team.attack .team-title{min-height:42px}.team-title h2{font-size:13px;text-transform:uppercase;letter-spacing:.07em}.team-title h2:before{width:3px;height:12px}\n.players{gap:4px;grid-auto-rows:minmax(56px,auto);overflow:auto}.player{min-height:56px;padding:5px 7px;border:1px solid #252a33!important;border-left:2px solid var(--team)!important;border-radius:4px!important;background:#111318!important;display:grid;grid-template-columns:38px minmax(0,1fr) auto;gap:4px 8px}\n.player:enabled:hover,.player.selected{border-color:#515967!important;background:#191d25!important}.badge{width:34px;height:34px;border-radius:50%!important;border:1px solid #5b606a!important;background:#1d222a!important}\n.player-top{min-width:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px}.player-top strong{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;color:#f3f4f6}.player-top .agent{font-size:10px;color:#9299a5}\n.player-line{grid-column:2/4;display:flex;align-items:center;gap:6px;min-width:0}.player-line .gun-name,.player-line .credits,.player-line .ammo{font-size:9px}.vitals{grid-column:2/4;gap:6px}.vitals .hp{height:3px}.vitals>b,.vitals .armor,.vitals .kda{font-size:9px}\n#stage{grid-column:2;grid-row:1/3;min-width:0;min-height:0;margin:10px;border:1px solid #252a32;border-radius:8px;background-color:#0b0d11;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:32px 32px;overflow:hidden}#board{width:100%;height:100%}\n.team.defend .team-bottom{grid-column:3;grid-row:1/3;display:flex;flex-direction:column;min-height:0;padding:12px;border:1px solid #252a32;border-radius:7px;background:#0d0f13;overflow:hidden}\n#all-kills{justify-content:space-between;width:100%;min-height:32px;padding:0 0 10px;border-bottom:1px solid #292d35;color:#f0f1f3;text-align:left}#feed{flex:1;min-height:0;overflow:auto;padding-top:8px}\n.feed-item{display:grid;grid-template-columns:42px minmax(0,1fr) 30px minmax(0,1fr);gap:5px;padding:8px 2px;border-bottom:1px solid #20242b;background:transparent!important;font-size:10px}.feed-item time{color:#9299a5}\n.attack{--team:#58a9e8}.defend{--team:#ff5360}.team.attack .player{--team:#58a9e8}.team.defend .player{--team:#ff5360}\n#objective{border:1px solid #292d35;background:#111318}footer{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;background:#0c0d10;border-top:1px solid #282c34}\n#transport{gap:4px}#transport button,#jump-controls button,.dock button{border-radius:4px!important;color:#c4c8d0}#play{background:#ff4655!important;color:white!important;border:0!important;min-width:38px}#jump-controls{display:none}#phase{background:#252831;color:#eee}.score.attack{color:#58a9e8}.score.defend{color:#ff5360}\n#tools,#zoom,#heat-legend,#following,#inspector,dialog,#tip,#toast{border-radius:6px!important;background:#11141a!important;border-color:#343a45!important}\n@media(max-width:900px){#workspace{grid-template-columns:minmax(185px,30%) minmax(260px,1fr) minmax(185px,25%)}.player{grid-template-columns:32px minmax(0,1fr) auto;padding:4px}.badge{width:29px;height:29px}}\n@media(max-width:680px){body{grid-template-rows:50px 38px minmax(0,1fr) 66px}#workspace{grid-template-columns:112px minmax(0,1fr);grid-template-rows:minmax(0,1fr) 150px}.team.attack{grid-column:1;grid-row:1}#defend-title,#defend-buy,#defend-players{display:none}#stage{grid-column:2;grid-row:1;margin:5px}.team.defend .team-bottom{grid-column:1/3;grid-row:2;padding:6px}.players{grid-auto-rows:48px}.player{min-height:46px;grid-template-columns:27px minmax(0,1fr);padding:3px}.badge{width:24px;height:24px}.player-line,.vitals{display:none}footer{grid-template-columns:auto minmax(0,1fr);padding:0 7px}.dock{display:none}.scoreboard{gap:4px}.score b{font-size:20px}.match-name{display:none}}\n")
