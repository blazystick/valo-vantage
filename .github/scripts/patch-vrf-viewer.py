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
source = source.replace('<strong>${esc(label)}</strong>', '<strong>${esc(agent !== \'—\' ? agent : label)}</strong>')
source = source.replace('<span class="agent">${image(art.roleIcons.get(key), \'role\', role ?? \'\', join(role, profile?.role?.description))}${esc(agent)}</span>', '<span class="agent">${image(art.roleIcons.get(key), \'role\', role ?? \'\', join(role, profile?.role?.description))}${esc(role ?? \'\')}</span>')
if '<strong>${esc(agent !== \'—\' ? agent : label)}</strong>' not in source:
    raise SystemExit("Could not apply agent-name roster label")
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
