import re
from pathlib import Path
reader = Path("third_party/vrfview/src/reader.ts")
source = reader.read_text()
old = "    if (!(blob instanceof Blob) || blob instanceof File || blob.size !== size) return this.reject('rawRead')"
new = "    if (!blob || typeof blob.arrayBuffer !== 'function' || blob.size !== size) return this.reject('rawRead')"
if old not in source:
    raise SystemExit("Could not locate the VRF local-file realm check")
reader.write_text(source.replace(old, new, 1))
# Convert the viewer's language identifiers to English/Turkish.
lang = Path("third_party/vrfview/src/i18n.ts")
i18n = lang.read_text()
replacements = {
    "export type Language = 'en' | 'ko'": "export type Language = 'en' | 'tr'",
    "export const locales = { en: 'en-US', ko: 'ko-KR' } as const": "export const locales = { en: 'en-US', tr: 'tr-TR' } as const",
    "if (query === 'ko' || query === 'en') return query": "if (query === 'tr' || query === 'en') return query",
    "if (saved === 'ko' || saved === 'en') return saved": "if (saved === 'tr' || saved === 'en') return saved",
    "return browser?.toLowerCase().startsWith('ko') ? 'ko' : 'en'": "return browser?.toLowerCase().startsWith('tr') ? 'tr' : 'en'",
    "type Pair = readonly [en: string, ko: string]": "type Pair = readonly [en: string, tr: string]",
    "pair[lang === 'ko' ? 1 : 0]": "pair[lang === 'tr' ? 1 : 0]",
    "language: ['Switch to Korean', '영어로 전환']": "language: ['Switch to Turkish', 'Türkçeye geç']",
}
for old, new in replacements.items():
    i18n = i18n.replace(old, new)
# The embedded replay viewer is English-only. Do not expose or retain a locale switch.
i18n = i18n.replace("export type Language = 'en' | 'tr'", "export type Language = 'en'")
i18n = i18n.replace("export const locales = { en: 'en-US', tr: 'tr-TR' } as const", "export const locales = { en: 'en-US' } as const")
i18n = re.sub(r'export function chooseLanguage\(.*?\n}\n', "export function chooseLanguage(_query?: string | null, _saved?: string | null, _browser?: string): Language {\n  return 'en'\n}\n", i18n, count=1, flags=re.S)
i18n = i18n.replace("export const localized = (pair: Pair, lang = language) => pair[lang === 'tr' ? 1 : 0]", "export const localized = (pair: Pair, _lang = language) => pair[0]")
i18n = i18n.replace("language: ['Switch to Turkish', 'Türkçeye geç']", "language: ['Language switching is disabled', '']")
i18n = i18n.replace("lang === 'tr' ? 1 : 0", "0")
lang.write_text(i18n)
if "export type Language = 'en'" not in i18n:
    raise SystemExit("Could not lock the VRF viewer to English-only mode")
lang.write_text(i18n)

# Keep all viewer modules on the same English/Turkish language union.
# Update the shared catalogue label helper's language type as well.
names_module = Path("third_party/vrfview/src/names.ts")
names_source = names_module.read_text()
names_source = names_source.replace("lang: 'ko' | 'en' = 'en'", "lang: 'tr' | 'en' = 'en'")
names_source = names_source.replace("lang === 'ko'", "lang === 'tr'")
names_source = names_source.replace("lang: 'tr' | 'en' = 'en'", "_lang: 'en' = 'en'")
names_source = names_source.replace("lang === 'tr' ? 1 : 0", "0")
names_module.write_text(names_source)

for relative in ("assets.ts", "coaching/strings.ts", "main.ts"):
    module = Path("third_party/vrfview/src") / relative
    module_source = module.read_text()
    module_source = module_source.replace("this.lang === 'ko'", "this.lang === 'tr'")
    module_source = module_source.replace("lang === 'ko'", "lang === 'tr'")
    module_source = module_source.replace("language === 'ko'", "language === 'tr'")
    module_source = module_source.replace("'ko' : 'en'", "'tr' : 'en'")
    module_source = module_source.replace("? 'en' : 'ko'", "? 'en' : 'en'")
    # The embedded viewer is English-only; normalize all stale Turkish branches.
    module_source = module_source.replace("'tr'", "'en'")
    module.write_text(module_source)

main = Path("third_party/vrfview/src/main.ts")
main_source = main.read_text().replace(" + ' · vrfview'", " + ' · VANTAGE'")
main_source = main_source.replace("language === 'ko' ? 'en' : 'ko'", "language === 'tr' ? 'en' : 'tr'")
main.write_text(main_source)

# Replace the upstream hard-coded Korean language label in the actual HTML.
viewer_html = Path("third_party/vrfview/web/index.html")
html_source = viewer_html.read_text()
import re
html_source = re.sub(r'\s*<button id="language"[^>]*>.*?</button>', '', html_source, count=1, flags=re.S)
if '한국어' in html_source or '<span lang="ko">' in html_source:
    raise SystemExit("Could not replace the Korean language switch label")
viewer_html.write_text(html_source)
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


# VANTAGE_FIXED_REPLAY_UI: presentation-only changes. Preserve upstream DOM nodes.
from pathlib import Path
viewer_html = Path("third_party/vrfview/web/index.html")
html = viewer_html.read_text()
ui_patch = r"""
<style id="vantage-fixed-replay-ui">
:root{--v-bg:#090d13;--v-panel:#101720;--v-line:#273343;--v-red:#ff4655;--v-blue:#56b4ef;font-family:Inter,"Segoe UI",Arial,sans-serif}
html,body{width:100%;height:100%;min-width:0;min-height:0;overflow:hidden;background:var(--v-bg)}
body{display:grid;height:100dvh;grid-template-rows:58px 44px minmax(0,1fr) 110px}
.match{position:relative;height:58px;min-width:0;padding:0 16px;background:#101720;border-bottom:1px solid var(--v-line)}
.identity h1{font-size:18px;font-weight:850;letter-spacing:.07em}
.identity h1:before{content:"V";display:inline-grid;place-items:center;width:25px;height:25px;margin-right:8px;border:1px solid var(--v-red);color:var(--v-red)}
.identity h1 span{color:var(--v-red)}
#source,.clock,#round-number,#clock,#phase{display:none!important}
.scoreboard{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:24px}
.score b{font-size:24px}
.actions{gap:7px}
#demo,#help{display:none!important}
#language{display:none!important}
.rounds{height:44px;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;background:#111923;border-bottom:1px solid var(--v-line)}
.rounds>strong{display:none!important}
.rounds #strip{display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;max-width:100%;overflow:hidden}
.rounds #strip button{min-width:32px;height:30px;border-radius:5px}
#round-buy,#round-trades{display:none!important}
#workspace{display:grid!important;grid-template-columns:minmax(210px,min(24vw,300px)) minmax(300px,1fr) minmax(210px,min(24vw,300px));grid-template-rows:minmax(0,1fr);gap:0;min-width:0;min-height:0;overflow:hidden;background:#080b10}
.team{display:flex!important;flex-direction:column!important;min-width:0;min-height:0;overflow:hidden;background:#0c121a}
.team.attack{grid-column:3;grid-row:1}.team.defend{grid-column:1;grid-row:1}
.team-title{height:38px;min-height:38px;display:flex;align-items:center;justify-content:center;padding:0 10px;background:#121b26;border-bottom:1px solid var(--v-line)}
.team-title h2{font-size:12px;letter-spacing:.1em;font-weight:850}
.team.attack .team-title h2{color:var(--v-red)}.team.defend .team-title h2{color:var(--v-blue)}
.team-title>span,.team-buy,.team-bottom,.spike-card,#objective,#feed,#all-kills{display:none!important}
.players{display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(5,minmax(0,1fr));gap:6px;min-width:0;min-height:0;overflow:hidden;padding:8px;background:#0a1017}
.player{display:grid;grid-template-columns:42px minmax(0,1fr) auto;grid-template-rows:minmax(0,1fr) 17px 5px;align-items:center;gap:2px 8px;min-width:0;min-height:0;width:100%;padding:5px 8px;border:1px solid #2b3949;border-radius:6px;background:#151e29}
.team.defend .player{border-left:3px solid var(--v-blue)}.team.attack .player{border-left:3px solid var(--v-red)}
.badge{grid-area:1/1/3;width:38px;height:38px;border-radius:50%;overflow:visible}
.player-top{grid-area:1/2;display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0}
.player-top strong{max-width:100%;font-size:12px;font-weight:750;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.player-top .agent{font-size:10px;color:#aab8c8}
.player-line{grid-area:2/2;display:flex;align-items:center;gap:6px;min-width:0;font-size:10px}
.weapon-image{max-width:34px;max-height:20px;object-fit:contain}
.gun-name{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ammo,.credits{font-size:9px;color:#aab6c4;white-space:nowrap}
.credits{grid-column:3;grid-row:2}
.vitals{grid-area:3/2/4/4;display:flex;align-items:center;gap:6px;min-width:0;margin:0;font-size:9px}
.hp{height:4px;flex:1;max-width:none;border-radius:2px}.hp i{border-radius:2px}
.armor,.kda{white-space:nowrap}
#stage{grid-column:2;grid-row:1;min-width:0;min-height:0;margin:8px;border:1px solid var(--v-line);border-radius:6px;overflow:hidden}
#board{width:100%;height:100%;display:block}
footer{height:110px;min-height:110px;position:relative;z-index:20;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:7px 12px;background:#101720;border-top:1px solid var(--v-line);min-width:0}
#transport{display:flex;align-items:center;gap:7px}
#transport button{height:38px;min-width:42px;border-radius:5px}
#loop{display:none!important}
#speeds{height:36px;min-width:68px}
.timeline-stack{min-width:0;width:100%}
.track-wrap{display:grid;grid-template-columns:40px minmax(0,1fr) 40px;align-items:center;gap:7px}
#scrubber{height:28px;min-width:0}#scrubber canvas{width:100%;height:100%}#seek{width:100%}
#jump-controls{display:flex!important;align-items:center;gap:4px}
.dock{display:flex;align-items:center;gap:6px}
.dock .heat-toggle,.dock button[data-panel="layers"],.dock #map-settings,.dock button[data-panel="events"]{display:none!important}
#live,#first-hit,#lead-in,#next-kill{display:none!important}
.dock{display:flex!important;align-items:center;gap:8px}#draw{order:1!important}#vantage-kill-feed{order:2!important;display:inline-flex!important;align-items:center;justify-content:center;gap:7px;min-height:36px;padding:0 13px;border:1px solid #3b4b5e;border-radius:5px;background:#182331;color:#e9f0f7;font-weight:700}
#inspector:not([hidden]){display:flex!important;z-index:30}
#compact,.heat-toggle,#heat,#heat-settings,#heat-panel,#layers-panel,#map-panel,#review{display:none!important}
@media(max-width:900px){body{grid-template-rows:54px 40px minmax(0,1fr) 120px}footer{height:120px;min-height:120px;grid-template-columns:1fr;grid-template-rows:36px 42px 30px;gap:3px}#transport{justify-content:center}#jump-controls{justify-content:center;flex-wrap:wrap}.dock{justify-content:center}.match{height:54px;padding-inline:8px}.scoreboard{gap:8px}.score b{font-size:19px}#workspace{grid-template-columns:minmax(155px,25vw) minmax(0,1fr) minmax(155px,25vw)}.player{grid-template-columns:30px minmax(0,1fr);padding:3px 5px;gap:1px 5px}.badge{width:28px;height:28px}.player-top strong{font-size:10px}.player-top .agent,.player-line{font-size:9px}.credits{display:none!important}}
@media(max-width:640px){body{grid-template-rows:50px 36px minmax(0,1fr) 140px}footer{height:140px;min-height:140px;grid-template-columns:1fr;grid-template-rows:36px 46px 38px;gap:4px;padding:5px 6px}#transport{justify-content:center;flex-wrap:wrap}#jump-controls{justify-content:center;flex-wrap:wrap}.dock{justify-content:center;flex-wrap:wrap}.match{height:50px}.identity .match-name{display:none}.scoreboard{position:static;transform:none;margin-left:auto}.score b{font-size:16px}#workspace{grid-template-columns:minmax(112px,1fr) minmax(0,1.5fr) minmax(112px,1fr)}.team-title{height:28px;min-height:28px;padding:0 3px}.team-title h2{font-size:9px}.players{padding:4px 3px;gap:4px}.player{grid-template-columns:1fr;grid-template-rows:22px 15px 4px;padding:3px;gap:1px}.badge,.ult,.credits{display:none!important}.player-top{grid-area:1/1}.player-top strong{font-size:9px}.player-top .agent{font-size:8px}.player-line{grid-area:2/1}.vitals{grid-area:3/1}.armor,.kda{display:none!important}footer{height:90px;min-height:90px;padding:5px 6px;gap:5px}#transport button{min-width:34px;height:32px}#speeds{min-width:54px;height:32px}.track-wrap{grid-template-columns:28px minmax(0,1fr) 28px;gap:4px}}
</style>
<script>
(() => {
  const $ = (sel, root=document) => root.querySelector(sel);
  const setup=()=>{
    const languageButton=$("#language");
    if(languageButton) languageButton.remove();
    const nav=$(".dock");
    if(nav){
      let b=$("#vantage-kill-feed");
      if(!b){
        b=document.createElement("button");
        b.id="vantage-kill-feed"; b.type="button"; b.textContent="Kill Feed";
        b.addEventListener("click",()=>{
          const original=$('button[data-panel="events"]');
          if(original) original.click();
          const filter=$("#event-filter");
          if(filter){
            const option=[...filter.options].find(o=>o.value==="kill"||/kill/i.test(o.textContent||""));
            if(option){filter.value=option.value;filter.dispatchEvent(new Event("change",{bubbles:true}));}
          }
        });
      }
      const draw=$("#draw");
      if(draw){
        // Always insert directly after Draw, even if the upstream viewer changes its wrappers.
        if(draw.nextElementSibling!==b) draw.insertAdjacentElement("afterend",b);
      } else if(b.parentElement!==nav) {
        nav.appendChild(b);
      }
    }
    const defaults=()=>{
      const set=(id,value)=>{const e=$("#"+id);if(e){e.checked=value;e.disabled=true;e.dispatchEvent(new Event("change",{bubbles:true}));}};
      set("skip-buy",false);
      set("hide-results",false);
      set("assets",true);
      const trail=$("#trail");if(trail){trail.value="3";trail.disabled=true;trail.dispatchEvent(new Event("change",{bubbles:true}));}
      $("#layer-options")?.querySelectorAll('input[type="checkbox"][data-layer]').forEach(e=>{
        const label=((e.dataset.layer||"")+" "+(e.closest("label")?.innerText||"")).toLowerCase();
        const off=/high.?contrast|elevation.?arrows/.test(label);
        e.checked=!off;e.disabled=true;e.dispatchEvent(new Event("change",{bubbles:true}));
      });
      const assets=$("#assets");if(assets){assets.checked=true;assets.disabled=true;assets.dispatchEvent(new Event("change",{bubbles:true}));}
    };
    defaults();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",setup,{once:true});else setup();
  const observer=new MutationObserver(()=>{setup();});
  observer.observe(document.documentElement,{subtree:true,childList:true});
  // Keep watching: the upstream viewer can rebuild the dock after initialization.
})();
</script>
"""

# Correct exact upstream layout selectors after composing the base presentation patch.
ui_patch = ui_patch.replace(
    '.team.attack{grid-column:3;grid-row:1}.team.defend{grid-column:1;grid-row:1}',
    '.team.attack{grid-column:1;grid-row:1}.team.defend{grid-column:3;grid-row:1}'
)
ui_patch = ui_patch.replace(
    '#source,.clock,#round-number,#clock,#phase{display:none!important}',
    '#source,.clock,#round-number,#clock,#phase,#attack-count,#defend-count{display:none!important}'
)

if "</head>" not in html:
    raise SystemExit("Could not find replay viewer head closing tag")
# Highlight the selected TR/EN label without destroying the native language spans.
ui_patch = ui_patch.replace(
    "</style>",
    'html[lang="tr"] #language [lang="tr"],html[lang="en"] #language [lang="en"]{color:var(--text);font-weight:800}#language span{color:var(--subtle)}\\n</style>'
)
animation_css = r"""
/* VANTAGE MOTION SYSTEM — lively match broadcast, never an AI dashboard. */
@keyframes v-enter{from{opacity:0;transform:translateY(9px) scale(.985);filter:blur(3px)}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
@keyframes v-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes v-pulse{0%,100%{box-shadow:0 0 0 rgba(255,70,85,0)}50%{box-shadow:0 0 18px rgba(255,70,85,.18)}}
@keyframes v-blue-pulse{0%,100%{box-shadow:0 0 0 rgba(86,180,239,0)}50%{box-shadow:0 0 16px rgba(86,180,239,.16)}}
@keyframes v-scan{0%{background-position:0 -120%}100%{background-position:0 220%}}
@keyframes v-glint{0%{background-position:180% 0}100%{background-position:-180% 0}}
@keyframes v-track{0%,100%{filter:brightness(.9)}50%{filter:brightness(1.35)}}
@keyframes v-spin{to{transform:rotate(360deg)}}
@keyframes v-number{0%,100%{text-shadow:0 0 0 transparent}50%{text-shadow:0 0 12px currentColor}}
*,*::before,*::after{transition:color .22s ease,background-color .22s ease,border-color .22s ease,opacity .22s ease,filter .22s ease,box-shadow .22s ease,transform .22s ease!important;scroll-behavior:smooth!important}
body>*{animation:v-enter .65s cubic-bezier(.2,.75,.25,1) both}
.match,.rounds,footer,.team-title{position:relative;overflow:hidden}
.match::after,.rounds::after,footer::after,.team-title::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 0%,rgba(255,255,255,.035) 48%,transparent 100%);background-size:100% 220%;animation:v-scan 7s linear infinite}
.identity h1{animation:v-drift 4s ease-in-out infinite}
.score b{animation:v-number 2.8s ease-in-out infinite}
.team.defend .team-title{animation:v-blue-pulse 4s ease-in-out infinite}
.team.attack .team-title{animation:v-pulse 4s ease-in-out infinite}
.player{animation:v-enter .55s both,v-drift 5s ease-in-out infinite;animation-delay:calc(var(--v-i,0)*65ms),calc(var(--v-i,0)*65ms)}
.team.defend .player{animation-name:v-enter,v-blue-pulse}
.team.attack .player{animation-name:v-enter,v-pulse}
.player:nth-child(1){--v-i:1}.player:nth-child(2){--v-i:2}.player:nth-child(3){--v-i:3}.player:nth-child(4){--v-i:4}.player:nth-child(5){--v-i:5}
.player-top strong{color:#f2f6fb;text-shadow:0 0 10px rgba(255,255,255,.12);animation:v-number 4s ease-in-out infinite}
.player-top .agent{color:#f0bd67!important;font-weight:750;letter-spacing:.035em;text-transform:uppercase}
.player-top .agent img{filter:drop-shadow(0 0 5px rgba(240,189,103,.4))}
.credits{color:#8be0b1!important;font-weight:800;font-variant-numeric:tabular-nums}
.credits::before{content:"◈";display:inline-block;margin-right:4px;color:#f3c969;font-size:12px;text-shadow:0 0 8px rgba(243,201,105,.5);animation:v-drift 2.8s ease-in-out infinite}
.hp i{animation:v-track 2.4s ease-in-out infinite}
#stage{animation:v-blue-pulse 5s ease-in-out infinite}
#board{animation:v-track 8s ease-in-out infinite}
#transport button,.dock button,.rounds #strip button,#speeds{position:relative;overflow:hidden;animation:v-drift 3.5s ease-in-out infinite}
#transport button:hover,.dock button:hover,.rounds #strip button:hover{transform:translateY(-3px) scale(1.04)!important;filter:brightness(1.3);box-shadow:0 7px 22px rgba(255,70,85,.18)!important}
#vantage-kill-feed{animation:v-pulse 2.4s ease-in-out infinite}
#draw{animation:v-blue-pulse 3s ease-in-out infinite}
#scrubber,#seek{animation:v-track 3s ease-in-out infinite}
#scrubber canvas{filter:drop-shadow(0 0 4px rgba(86,180,239,.18))}
#inspector:not([hidden]){animation:v-enter .35s ease both}
button:active{transform:scale(.96)!important}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}}
"""
ui_patch = ui_patch.replace("</style>", animation_css + "\n</style>", 1)
html = html.replace("</head>", ui_patch + "\n</head>", 1)
viewer_html.write_text(html)
