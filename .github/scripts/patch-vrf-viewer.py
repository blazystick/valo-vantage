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

"""
ui_patch = ui_patch.replace("</style>", animation_css + "\n\n/* Stronger broadcast styling + platform-independent vector marks */\n@keyframes v-border-run{to{background-position:200% 0}}\n@keyframes v-ring{0%{transform:scale(.88);opacity:.8}100%{transform:scale(1.28);opacity:0}}\n@keyframes v-bar{0%,100%{opacity:.7}50%{opacity:1}}\n@keyframes v-float-in{0%{opacity:0;transform:translateY(16px) scale(.97)}100%{opacity:1;transform:translateY(0) scale(1)}}\n.team .player{position:relative!important;isolation:isolate!important;overflow:hidden!important;border-radius:8px!important;background:linear-gradient(112deg,#141e2a 0%,#101720 72%,#171e29 100%)!important}\n.team .player::before{content:\"\";position:absolute;z-index:-1;inset:0 0 auto;height:2px;background:linear-gradient(90deg,transparent,var(--v-red),transparent);background-size:200% 100%;animation:v-border-run 4s linear infinite}\n.team.defend .player::before{background-image:linear-gradient(90deg,transparent,#56b4ef,transparent)}\n.team .player::after{content:\"\";position:absolute;z-index:-1;right:-28px;top:-28px;width:76px;height:76px;border:1px solid rgba(255,255,255,.06);border-radius:50%;animation:v-ring 4s ease-out infinite}\n.player-top strong .v-riot-name{color:#f5f7fb!important;font-weight:850;letter-spacing:.01em}\n.player-top strong .v-riot-tag{color:#ff7883!important;font-weight:750;letter-spacing:.04em}\n.team.defend .player-top strong .v-riot-tag{color:#75caff!important}\n.player-top .agent{color:#e8bd76!important}\n.credits{display:inline-flex!important;align-items:center;gap:5px;color:#8fe0b6!important;font-size:11px!important;font-weight:850!important}\n.credits::before{content:\"\";display:inline-block;flex:0 0 15px;width:15px;height:15px;margin:0;background-repeat:no-repeat;background-position:center;background-size:contain;filter:drop-shadow(0 0 4px rgba(242,196,93,.4));background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5 21.5 8v8L12 21.5 2.5 16V8z' fill='%23e8bd76' fill-opacity='.14' stroke='%23f3c96b' stroke-width='1.7'/%3E%3Cpath d='M15.7 8.8c-.7-.8-1.8-1.2-3.4-1.2-1.8 0-3 .8-3 2 0 3 6.4 1.1 6.4 4.1 0 1.3-1.2 2.2-3.3 2.2-1.6 0-2.9-.5-3.8-1.5M12 5.9v12.2' fill='none' stroke='%23f3c96b' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E\");animation:v-drift 2.6s ease-in-out infinite}\n.credits::after{content:\"\";position:absolute}\n.rounds #strip button{border:1px solid #334355!important;background:linear-gradient(145deg,#172331,#101720)!important}\n.rounds #strip button[aria-current=\"true\"],.rounds #strip button.active{border-color:#ff5968!important;box-shadow:0 0 14px rgba(255,70,85,.22)!important}\n#transport button svg,.dock button svg,.rounds button svg{width:18px!important;height:18px!important;stroke-width:1.9!important;transition:transform .25s ease,filter .25s ease!important}\n#transport button:hover svg,.dock button:hover svg,.rounds button:hover svg{transform:scale(1.16) rotate(-4deg)!important;filter:drop-shadow(0 0 5px currentColor)}\n#transport button:focus-visible,.dock button:focus-visible,.rounds button:focus-visible{outline:2px solid #f3c96b!important;outline-offset:3px}\n#vantage-kill-feed{font-size:0!important}\n#vantage-kill-feed::before{content:\"\";width:18px;height:18px;background:center/contain no-repeat url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 5h16v11H9l-5 4z' fill='none' stroke='%23f1f5f9' stroke-width='1.7' stroke-linejoin='round'/%3E%3Cpath d='M8 9h8M8 12h5' stroke='%23ff6674' stroke-width='1.7' stroke-linecap='round'/%3E%3C/svg%3E\")}\n#vantage-kill-feed::after{content:\"KILL FEED\";font-size:10px;letter-spacing:.1em;font-weight:850}\n#draw{font-size:0!important}\n#draw::after{content:\"DRAW\";font-size:10px;letter-spacing:.1em;font-weight:850}\n#transport button,#speeds,.dock button{border-radius:7px!important}\n#stage{border-radius:10px!important;background:radial-gradient(ellipse at center,rgba(42,62,82,.16),transparent 70%),#080b10!important}\n#scrubber{border-radius:7px}\n#seek{accent-color:#ff5968}\n#inspector:not([hidden]){box-shadow:-18px 0 50px rgba(0,0,0,.38)!important}\n.team-title h2{letter-spacing:.16em!important}\n.team-title h2::after{content:\"\";display:inline-block;width:22px;height:2px;margin:0 0 3px 8px;background:currentColor;opacity:.65;animation:v-bar 2s ease-in-out infinite}\n#workspace .player:hover{transform:translateY(-3px) scale(1.012)!important;border-color:#71849a!important;z-index:2}\n\n\n</style>", 1)
ui_patch = ui_patch.replace("</script>", "</script>\n" + "\n<script id=\"vantage-custom-vector-ui\">\n(()=> {\n const splitRiotTags=()=>{\n   document.querySelectorAll('.players .player-top strong').forEach(el=>{\n     if(el.dataset.vantageTagStyled==='1') return;\n     const raw=(el.textContent||'').trim();\n     if(!raw) return;\n     const at=raw.lastIndexOf('#');\n     if(at>0 && at<raw.length-1){\n       const name=raw.slice(0,at),tag=raw.slice(at+1);\n       el.textContent='';\n       const n=document.createElement('span');n.className='v-riot-name';n.textContent=name;\n       const t=document.createElement('span');t.className='v-riot-tag';t.textContent='#'+tag;\n       el.append(n,t);\n     } else {\n       const n=document.createElement('span');n.className='v-riot-name';n.textContent=raw;\n       el.textContent='';el.append(n);\n     }\n     el.dataset.vantageTagStyled='1';\n   });\n };\n const start=()=>{\n   splitRiotTags();\n   const root=document.querySelector('.players')||document.body;\n   new MutationObserver(()=>splitRiotTags()).observe(root,{subtree:true,childList:true,characterData:true});\n   const kill=document.querySelector('#vantage-kill-feed');\n   if(kill) kill.setAttribute('aria-label','Open kill feed');\n };\n if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();\n})();\n</script>" + "\n", 1)
html = html.replace("</head>", ui_patch + "\n</head>", 1)
viewer_html.write_text(html)


# VANTAGE_REPLAY_POLISH_20270101
roster = Path("third_party/vrfview/src/roster.ts")
roster_source = roster.read_text()
roster_source = roster_source.replace(
    "<strong>${esc(agent !== '—' ? agent : label)}</strong>",
    "<strong>${esc(label)}</strong>"
)
roster_source = roster_source.replace(
    """<span class="agent">${image(art.roleIcons.get(key), 'role', role ?? '', join(role, profile?.role?.description))}${esc(role ?? '')}</span>""",
    """<span class="agent">${image(art.roleIcons.get(key), 'role', role ?? '', join(role, profile?.role?.description))}${esc(agent)}</span>"""
)
roster_source = roster_source.replace(
    """${image(art.credits, 'credit', art.creditsName ?? t('credits')) || '₡'} """,
    ""
)
if "<strong>${esc(label)}</strong>" not in roster_source:
    raise SystemExit("Could not restore persistent player Riot ID labels")
if "|| '₡'" in roster_source:
    raise SystemExit("Could not remove the legacy credit glyph")
roster.write_text(roster_source)

# A restrained pulse around the selected player on the real tactical canvas.
board_file = Path("third_party/vrfview/src/board.ts")
board_source = board_file.read_text()
pulse_anchor = "    const tint = color(role)\n"
if pulse_anchor not in board_source:
    raise SystemExit("Could not locate player rendering accent")
board_source = board_source.replace(
    pulse_anchor,
    pulse_anchor + "    const selectionPulse = 0.5 + 0.5 * Math.sin(performance.now() / 720)\n",
    1
)
dead_ring = "      if (selected) ring(ctx, q, radius + 5, 1, '#fff', 1.5)"
dead_replacement = """      if (selected) {
        ring(ctx, q, radius + 9 + selectionPulse * 1.5, 1,
          'rgba(235, 245, 255, ' + (0.18 + selectionPulse * 0.12) + ')', 4)
        ring(ctx, q, radius + 5, 1, '#f4f8ff', 1.8)
      }"""
if dead_ring not in board_source:
    raise SystemExit("Could not locate selected dead-player marker")
board_source = board_source.replace(dead_ring, dead_replacement, 1)
live_ring = "    if (selected) ring(ctx, q, r + 9, 1, '#fff', 1.5)"
live_replacement = """    if (selected) {
      ring(ctx, q, r + 13 + selectionPulse * 1.6, 1,
        'rgba(235, 245, 255, ' + (0.18 + selectionPulse * 0.12) + ')', 4)
      ring(ctx, q, r + 9, 1, '#f4f8ff', 1.8)
    }"""
if live_ring not in board_source:
    raise SystemExit("Could not locate selected live-player marker")
board_source = board_source.replace(live_ring, live_replacement, 1)
board_file.write_text(board_source)

# Replace the decorative dashboard-like skin with a restrained broadcast skin.
viewer_html = Path("third_party/vrfview/web/index.html")
final_html = viewer_html.read_text()
clean_css = r'''
:root {
  --bg: #0b1118; --surface: #111923; --card: #17212c; --raised: #202c39;
  --line: #2b3948; --hairline: #202b37; --text: #edf3f8; --muted: #a9b8c6;
  --subtle: #7d91a3; --mint: #c5d9e9; --coral: #f06a77; --aqua: #65b4e8;
  --gold: #e5bd77;
  font-family: Inter, "Segoe UI", Arial, sans-serif;
}
html, body { background: var(--bg); color: var(--text); }
.match, .rounds, footer { background: #111923 !important; border-color: #2a3745 !important; }
h1 { font-style: normal !important; letter-spacing: -.04em !important; }
h1 span { color: #f06a77 !important; }
.score b { font-variant-numeric: tabular-nums; }
.team { background: #0f1720 !important; }
.team.attack { border-right: 1px solid #263443 !important; }
.team.defend { border-left: 1px solid #263443 !important; }
.team.attack .team-title h2 { color: #f07882 !important; }
.team.defend .team-title h2 { color: #76bde9 !important; }
.players { gap: 6px !important; }
.players .player {
  border: 1px solid #2c3b4b !important; border-radius: 5px !important;
  background: #151f2a !important;
  transition: background-color .16s ease, border-color .16s ease, transform .16s ease !important;
}
.players .player:hover {
  background: #1c2936 !important; border-color: #52687c !important; transform: translateY(-1px);
}
.players .player.selected {
  background: #1a2835 !important; border-color: #b6d3e8 !important;
  box-shadow: inset 0 0 0 1px rgba(210, 235, 250, .12) !important;
}
.players .player.vantage-coach-selected,
.players .player[data-vantage-coach-selected="true"] {
  border: 1px solid rgba(239, 248, 255, .96) !important;
  outline: 1px solid rgba(216, 237, 250, .58) !important;
  outline-offset: 1px !important;
  box-shadow: 0 0 0 1px rgba(235, 247, 255, .12), 0 0 12px rgba(220, 241, 255, .2) !important;
  filter: none !important;
}
.player-top strong { color: #f2f6fa !important; font-weight: 750 !important; }
.player-top strong .v-riot-name { color: #f4f7fa !important; }
.team.attack .player-top strong .v-riot-tag { color: #ff7885 !important; font-weight: 750; }
.team.defend .player-top strong .v-riot-tag { color: #76c5f4 !important; font-weight: 750; }
.player-top .agent { color: #aebdca !important; font-size: 11px; }
.credits {
  display: inline-flex !important; align-items: center; gap: 5px;
  color: #a9d6bc !important; font-weight: 700 !important; font-variant-numeric: tabular-nums;
}
.credits::before {
  content: ""; display: inline-block; flex: 0 0 15px; width: 15px; height: 15px;
  background: center / contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.5 21.5 8v8L12 21.5 2.5 16V8z' fill='%23e5bd77' fill-opacity='.12' stroke='%23e5bd77' stroke-width='1.6'/%3E%3Cpath d='M16 8.5c-.8-.7-2-1.1-3.6-1.1-1.8 0-3 .7-3 1.9 0 2.9 6.6 1.1 6.6 4.1 0 1.3-1.2 2.2-3.5 2.2-1.7 0-3-.5-4-1.4M12 5.8v12.4' fill='none' stroke='%23f0ce8f' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
}
#stage { border: 1px solid #2a3948 !important; background: #080d13 !important; }
#board { filter: none !important; }
.floating, #following, #heat-legend, #player-choices {
  border: 1px solid #344657 !important; border-radius: 6px !important;
  background: rgba(15, 23, 32, .96) !important; box-shadow: 0 5px 18px rgba(0, 0, 0, .28) !important;
}
#tools button, #zoom button, .dock button, #transport button,
#jump-controls button, .rounds > button, .rounds #strip button {
  transition: color .14s ease, background-color .14s ease, border-color .14s ease, transform .14s ease !important;
}
#tools button:enabled:hover, #zoom button:enabled:hover, .dock button:enabled:hover,
#transport button:enabled:hover, #jump-controls button:enabled:hover, .rounds button:enabled:hover {
  background: #263746 !important; border-color: #526a7e !important; color: #fff !important;
}
#transport #play { background: #dceaf4 !important; color: #101a22 !important; border: 1px solid #eaf4fb !important; }
#transport #play:enabled:hover { background: #fff !important; }
.dock button.active, #tools button.active, #jump-controls button.active {
  background: #243748 !important; border-color: #66849b !important; color: #f3f8fc !important;
}
.rounds #strip { gap: 5px; }
.rounds #strip button {
  min-width: 31px; border: 1px solid #334354; border-radius: 4px !important; background: #17222d;
}
.rounds #strip button.current, .rounds #strip button[aria-current="true"] {
  border-color: #e8f2f9 !important; background: #2a3b4a !important; color: #fff !important;
  box-shadow: inset 0 -2px #e8f2f9 !important;
}
.rounds #strip .break, .rounds #strip .overtime { color: #a8bac8; }
footer {
  position: relative !important; z-index: 100 !important; isolation: isolate; overflow: visible !important;
}
#workspace { position: relative; z-index: 1; }
.timeline-stack, .track-wrap, #scrubber { position: relative !important; overflow: visible !important; }
#scrubber { z-index: 101; }
#tip {
  position: absolute !important; z-index: 10000 !important; bottom: calc(100% + 9px) !important;
  max-width: min(86vw, 460px) !important; white-space: nowrap;
  border: 1px solid #60788d !important; border-radius: 5px !important;
  background: #101a24 !important; color: #f4f8fc !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, .48) !important;
}
#round-tip, #round-banner { z-index: 10001 !important; }
#inspect, #zoom #inspect, #map-inspection { display: none !important; }
#draw { font-size: inherit !important; }
#draw::after { content: none !important; }
#vantage-kill-feed { display: none !important; }
:focus-visible { outline: 2px solid #c9dfef !important; outline-offset: 2px; }
button:active { transform: translateY(1px); }
@media (prefers-reduced-motion: reduce) {
  .players .player, #tools button, #zoom button, .dock button,
  #transport button, #jump-controls button, .rounds button { transition-duration: .01ms !important; }
}
'''
style_tag = '<style id="vantage-fixed-replay-ui">\n' + clean_css + '\n</style>'
final_html, style_count = re.subn(
    r'<style id="vantage-fixed-replay-ui">.*?</style>',
    lambda _: style_tag, final_html, count=1, flags=re.S
)
if style_count != 1:
    raise SystemExit("Could not replace the over-animated replay skin")

# Remove the page-wide MutationObserver and its repeated defaults/change events.
script_start = final_html.find("<script>\n(() => {")
if script_start >= 0:
    script_end = final_html.find("</script>", script_start)
    if script_end < 0:
        raise SystemExit("Could not find the end of the old replay setup script")
    final_html = final_html[:script_start] + final_html[script_end + len("</script>"):]
if "Keep watching: the upstream viewer can rebuild the dock" in final_html:
    raise SystemExit("The replay setup MutationObserver is still present")
viewer_html.write_text(final_html)

# Override earlier yellow selection styling after all legacy CSS additions.
styles = Path("third_party/vrfview/web/style.css")
styles.write_text(styles.read_text() + """
.players .player.vantage-coach-selected,
.players .player[data-vantage-coach-selected="true"] {
  border: 1px solid rgba(239, 248, 255, .96) !important;
  outline: 1px solid rgba(216, 237, 250, .58) !important;
  outline-offset: 1px !important;
  box-shadow: 0 0 0 1px rgba(235, 247, 255, .12),
    0 0 12px rgba(220, 241, 255, .2) !important;
}
""")


# VANTAGE_UI_TRIM_20270101: keep only Draw + one Kill Feed action in the dock.
viewer_html = Path("third_party/vrfview/web/index.html")
trim_html = viewer_html.read_text()
trim_script = r"""
<script id="vantage-ui-trim">
(() => {
  const norm = value => String(value || '').replace(/\\s+/g, ' ').trim().toLowerCase();
  const hiddenWords = /^(heat ?map|more|display|events|live|first ?hit|3s? before|next ?kill|loop|spike|kill ?feed)$/i;
  const hide = el => {
    if (!el || el.id === 'vantage-kill-feed' || el.dataset.vantageKeep === 'true') return;
    el.style.setProperty('display', 'none', 'important');
    el.setAttribute('aria-hidden', 'true');
  };
  const setup = () => {
    const dock = document.querySelector('.dock');
    if (!dock) return;
    // Remove every restored dock action except Draw. The single Kill Feed
    // button below proxies the original Events action without showing it.
    const originalEvents = [...dock.querySelectorAll('button')].find(button =>
      /events/i.test([button.textContent, button.title, button.getAttribute('aria-label'), button.dataset.panel].join(' '))
    );
    dock.querySelectorAll('button').forEach(button => {
      if (button.id === 'draw' || button.id === 'vantage-kill-feed') return;
      const label = norm([button.textContent, button.title, button.getAttribute('aria-label'), button.dataset.panel].join(' '));
      if (hiddenWords.test(label) || /heat|layer|event|display|more|loop/i.test(label)) hide(button);
    });
    let kill = document.getElementById('vantage-kill-feed');
    if (!kill) {
      kill = document.createElement('button');
      kill.id = 'vantage-kill-feed';
      kill.type = 'button';
      kill.textContent = 'KILL FEED';
      kill.addEventListener('click', () => {
        if (originalEvents) originalEvents.click();
        const filter = document.querySelector('#event-filter');
        if (filter) {
          const option = [...filter.options].find(item => /kill/i.test(item.textContent || item.value));
          if (option) {
            filter.value = option.value;
            filter.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      });
    }
    const draw = dock.querySelector('#draw');
    if (draw) draw.insertAdjacentElement('afterend', kill);
    else dock.appendChild(kill);

    // Remove the unwanted transport shortcuts and loop control.
    ['#live', '#first-hit', '#lead-in', '#next-kill', '#loop'].forEach(selector => {
      document.querySelectorAll(selector).forEach(hide);
    });
    document.querySelectorAll('#transport button, #jump-controls button, footer button').forEach(button => {
      if (button.id === 'draw' || button.id === 'vantage-kill-feed') return;
      const label = norm([button.textContent, button.title, button.getAttribute('aria-label'), button.id].join(' '));
      if (/^(live|first ?hit|3s? before|next ?kill|loop)$/.test(label)) hide(button);
    });

    // Strip the Spike and embedded Kill Feed blocks from player cards.
    document.querySelectorAll('.players .player').forEach(card => {
      card.querySelectorAll('*').forEach(node => {
        if (node.children.length) return;
        if (/^(spike|kill ?feed)$/i.test(norm(node.textContent))) {
          hide(node.closest('.spike-card, .feed, .team-bottom, .player-extra, .player-bottom, .objective') || node);
        }
      });
    });
    document.querySelectorAll('.team-buy,.team-bottom,.spike-card,#objective,#feed,#all-kills,[class*="spike-card"],[id*="spike-card"],[class*="player-kill-feed"],[id*="player-kill-feed"]').forEach(hide);
    // Hide any restored Events/Heatmap/More/Display dock item by its visible label.
    dock.querySelectorAll('button,[role="button"]').forEach(button => {
      const label = norm([button.textContent, button.title, button.getAttribute('aria-label')].join(' '));
      if (/^(heat ?map|more|display|events|loop)$/.test(label)) hide(button);
    });
  };
  setup();
  const observer = new MutationObserver(setup);
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
</script>
"""
if 'id="vantage-ui-trim"' in trim_html:
    trim_html = re.sub(r'<script id="vantage-ui-trim">.*?</script>', lambda _: trim_script, trim_html, count=1, flags=re.S)
elif "</body>" in trim_html:
    trim_html = trim_html.replace("</body>", trim_script + "\\n</body>", 1)
else:
    trim_html += trim_script
trim_html = trim_html.replace("</head>", """
<style id="vantage-ui-trim-css">
#loop,#live,#first-hit,#lead-in,#next-kill,
#team-buy,.team-buy,.team-bottom,.spike-card,#objective,#feed,#all-kills,
.dock button[data-panel="layers"],.dock button[data-panel="events"],
.dock .heat-toggle,.dock #map-settings { display:none!important; }
#vantage-kill-feed { display:inline-flex!important; align-items:center; justify-content:center;
  min-height:34px; padding:0 13px; border:1px solid #3b4b5e; border-radius:5px;
  background:#182331; color:#e9f0f7; font-size:10px; font-weight:800; letter-spacing:.1em; }
</style>
</head>
""", 1)
viewer_html.write_text(trim_html)


# VANTAGE_FINAL_ROUND_DRAW_FIX_20270101
# Remove the stray literal backslash-n left by the previous HTML injection.
viewer_html = Path("third_party/vrfview/web/index.html")
final_ui_html = viewer_html.read_text()
final_ui_html = final_ui_html.replace("\\n</body>", "</body>")
final_ui_html = final_ui_html.replace("\\n</html>", "</html>")

final_controls_css = r"""
<style id="vantage-final-round-draw">
/* Keep the round rail clickable and centered; only the numbered rounds remain. */
.rounds { display:flex!important; align-items:center!important; justify-content:center!important; gap:0!important; position:relative!important; z-index:140!important; }
.rounds > strong, #previous, #next, #round-buy, #round-trades { display:none!important; }
.rounds #strip { flex:0 1 auto!important; width:max-content!important; max-width:100%!important; min-width:0!important; margin:0 auto!important; display:flex!important; align-items:center!important; justify-content:center!important; gap:6px!important; overflow-x:auto!important; overflow-y:hidden!important; pointer-events:auto!important; position:relative!important; z-index:141!important; }
.rounds #strip button[data-round] { position:relative!important; z-index:142!important; pointer-events:auto!important; cursor:pointer!important; flex:0 0 auto!important; }
.rounds #strip span { flex:0 0 1px!important; }
#round-tip { pointer-events:none!important; }
#round-number, #phase, #clock, .clock { display:none!important; }
#attack-count, #defend-count, #attack-alive, #defend-alive,
.team-title > span { display:none!important; }
.team-title { justify-content:center!important; text-align:center!important; }
.team-title h2 { width:100%!important; margin:0!important; text-align:center!important; }
.scoreboard { justify-content:center!important; }
.scoreboard .clock { display:none!important; }
/* The upstream .floating display rule must never override the native hidden state. */
[hidden] { display:none!important; }
#tools[hidden] { display:none!important; }
#tools:not([hidden]) {
  display:flex!important; flex-direction:column!important; align-items:stretch!important;
  position:fixed!important; z-index:10050!important; right:20px!important; bottom:150px!important;
  width:min(260px,calc(100vw - 32px))!important; max-height:min(58vh,520px)!important;
  overflow:auto!important; padding:10px!important; gap:5px!important;
  border:1px solid #405366!important; border-radius:7px!important;
  background:#111923!important; color:#edf3f8!important;
  box-shadow:0 12px 34px rgba(0,0,0,.52)!important;
}
#tools:not([hidden]) button { display:flex!important; align-items:center!important; gap:9px!important; min-height:34px!important; }
#draw { position:relative!important; z-index:10051!important; pointer-events:auto!important; cursor:pointer!important; }
#vantage-kill-feed { position:relative!important; z-index:10051!important; }
</style>
"""
if 'id="vantage-final-round-draw"' in final_ui_html:
    final_ui_html = re.sub(r'<style id="vantage-final-round-draw">.*?</style>', lambda _: final_controls_css.strip(), final_ui_html, count=1, flags=re.S)
else:
    final_ui_html = final_ui_html.replace("</head>", final_controls_css + "\n</head>", 1)

final_controls_script = r"""
<script id="vantage-final-round-draw-script">
(() => {
  const hide = node => {
    if (!node || node.dataset.vantageFinalHidden === '1') return;
    node.dataset.vantageFinalHidden = '1';
    node.style.setProperty('display','none','important');
    node.setAttribute('aria-hidden','true');
  };
  const clean = () => {
    const nav = document.querySelector('.rounds');
    if (nav) {
      nav.querySelectorAll(':scope > strong,:scope > #previous,:scope > #next,:scope > #round-buy,:scope > #round-trades')
        .forEach(hide);
      nav.querySelectorAll('button').forEach(button => {
        const text = (button.textContent || '').trim();
        const label = [button.id,button.title,button.getAttribute('aria-label')].join(' ').toLowerCase();
        if (/^(<|>|‹|›|«|»|←|→)$/.test(text) || /previous|next/.test(label) || /round-buy|round-trades/.test(label)) hide(button);
      });
      const strip = nav.querySelector('#strip');
      if (strip) {
        strip.style.setProperty('margin-inline','auto','important');
        strip.style.setProperty('justify-content','center','important');
        strip.querySelectorAll('button[data-round]').forEach(button => {
          button.style.setProperty('pointer-events','auto','important');
          button.style.setProperty('cursor','pointer','important');
          button.style.setProperty('position','relative','important');
          button.style.setProperty('z-index','142','important');
        });
      }
    }
    ['#round-number','#phase','#clock','.clock','#attack-count','#defend-count','#attack-alive','#defend-alive']
      .forEach(selector => document.querySelectorAll(selector).forEach(hide));
    document.querySelectorAll('.team-title > span').forEach(hide);
    document.querySelectorAll('.team-title h2').forEach(title => {
      title.style.setProperty('width','100%','important');
      title.style.setProperty('text-align','center','important');
    });
    const draw = document.getElementById('draw');
    const tools = document.getElementById('tools');
    if (draw && tools) {
      draw.setAttribute('aria-controls','tools');
      draw.style.setProperty('pointer-events','auto','important');
      // Keep the original upstream click handler; it controls tools.hidden.
      if (tools.hidden) draw.setAttribute('aria-expanded','false');
      else draw.setAttribute('aria-expanded','true');
    }
  };
  clean();
  new MutationObserver(clean).observe(document.documentElement,{subtree:true,childList:true});
})();
</script>
"""
if 'id="vantage-final-round-draw-script"' not in final_ui_html:
    final_ui_html = final_ui_html.replace("</body>", final_controls_script + "\n</body>", 1)
viewer_html.write_text(final_ui_html)


# VANTAGE_INTERACTION_AND_MOTION_20270101
# Patch the actual viewer modules before bundling: click handling must call the
# existing Transport/drawing functions, not rely on CSS or synthetic DOM tricks.
viewer_root = Path("third_party/vrfview")
main_ts = viewer_root / "src/main.ts"
main_src = main_ts.read_text()
old_draw = "button('draw').onclick = e => drawing(el('tools').hidden, e.detail === 0)"
if old_draw not in main_src:
    raise SystemExit("Could not locate the upstream Draw handler")
main_src = main_src.replace(
    old_draw,
    "button('draw').onclick = e => drawing(el('tools').hidden, e.detail === 0)",
    1
)
anchor = "document.addEventListener('click', event => {"
if anchor not in main_src:
    raise SystemExit("Could not locate the replay click dispatcher")
capture = r"""
// VANTAGE: route round and Draw actions directly before other UI layers can swallow them.
document.addEventListener('click', event => {
  const target = event.target instanceof Element ? event.target : undefined
  if (!target) return
  const draw = target.closest<HTMLButtonElement>('#draw')
  if (draw) {
    event.preventDefault()
    event.stopImmediatePropagation()
    drawing(el('tools').hidden, true)
    return
  }
  const round = target.closest<HTMLButtonElement>('#strip button[data-round]')
  if (round) {
    event.preventDefault()
    event.stopImmediatePropagation()
    const index = Number(round.dataset.round)
    if (Number.isInteger(index)) transport.round(index)
  }
}, true)

"""
if "VANTAGE: route round and Draw actions directly" not in main_src:
    main_src = main_src.replace(anchor, capture + anchor, 1)
main_ts.write_text(main_src)

# Death transitions are driven by the replay's actual dead class on each roster card.
styles = viewer_root / "web/style.css"
css = styles.read_text()
css += r"""
/* VANTAGE motion pass: restrained broadcast-style UI, no neon blue/green panels. */
:root {
  --panel: #101010 !important;
  --panel-raised: #171717 !important;
  --panel-border: #343434 !important;
  --text-muted: #a7a7a7 !important;
  --accent: #dedede !important;
}
.match, .rounds, footer, #inspector, .panel, .floating, #tools,
#zoom, #heat-legend, #player-choices, .dock, #transport, #jump-controls {
  background-color: #101010 !important;
  border-color: #333 !important;
  color: #ededed !important;
}
button, select, input, .rounds #strip button, .dock button,
#transport button, #jump-controls button {
  background-color: #191919 !important;
  border-color: #383838 !important;
  color: #e8e8e8 !important;
}
button:hover, select:hover, .rounds #strip button:hover {
  background-color: #292929 !important;
  border-color: #777 !important;
}
button.active, .dock button.active, #tools button.active,
.rounds #strip button.current, .rounds #strip button[aria-current="true"] {
  background: #303030 !important;
  border-color: #d0d0d0 !important;
  color: #fff !important;
  box-shadow: inset 0 -2px #bdbdbd !important;
}
#transport #play { background:#e5e5e5!important; color:#101010!important; border-color:#fff!important; }
#tools:not([hidden]) { background:#0c0c0c!important; border-color:#555!important; }
#stage { background:#080808!important; border-color:#333!important; }
#board { filter: saturate(.92) contrast(1.035); }
.players .player {
  transform: translateZ(0);
  transition: filter .52s cubic-bezier(.2,.75,.25,1),
    opacity .52s ease, background-color .42s ease,
    border-color .42s ease, box-shadow .42s ease !important;
  will-change: filter, opacity;
}
.players .player.dead {
  filter: grayscale(1) brightness(.43) saturate(0) !important;
  opacity: .76 !important;
  background: linear-gradient(110deg,#101010,#171717 54%,#0b0b0b) !important;
  border-color: #292929 !important;
  box-shadow: inset 3px 0 0 #555, 0 3px 12px rgba(0,0,0,.3) !important;
}
.players .player.dead .badge,
.players .player.dead .portrait-image,
.players .player.dead .agent,
.players .player.dead .player-line,
.players .player.dead .vitals {
  filter: grayscale(1) brightness(.62) !important;
}
.players .player.dead .badge { position:relative; }
.players .player.dead .badge::after {
  content:""; position:absolute; inset:-3px; border:1px solid #777;
  border-radius:50%; opacity:0; animation:vantage-death-ring .72s ease-out 1;
}
.players .player.dead .player-top strong { color:#999!important; }
.players .player.selected:not(.dead) {
  border-color:#eee!important;
  box-shadow:0 0 0 1px rgba(255,255,255,.18),0 0 16px rgba(255,255,255,.09)!important;
  animation:vantage-select-in .34s cubic-bezier(.2,.8,.2,1) both;
}
#spotlight:not([hidden]) { animation:vantage-panel-in .28s cubic-bezier(.2,.8,.2,1) both; }
#tools:not([hidden]) { animation:vantage-panel-in .2s cubic-bezier(.2,.8,.2,1) both; transform-origin:bottom right; }
#player-choices:not([hidden]) { animation:vantage-panel-in .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes vantage-death-ring {
  0% { opacity:.75; transform:scale(.62); }
  100% { opacity:0; transform:scale(1.65); }
}
@keyframes vantage-select-in {
  0% { transform:translateY(3px) scale(.985); }
  100% { transform:translateY(0) scale(1); }
}
@keyframes vantage-panel-in {
  0% { opacity:0; transform:translateY(7px) scale(.985); }
  100% { opacity:1; transform:translateY(0) scale(1); }
}
@media (prefers-reduced-motion:reduce) {
  .players .player, #spotlight, #tools, #player-choices { animation:none!important; transition:none!important; }
}
"""
styles.write_text(css)

# Add an animated impact ripple to the actual canvas kill marker. It is keyed to
# replay time, so it remains deterministic while scrubbing and when paused.
markers = viewer_root / "src/markers.ts"
marker_src = markers.read_text()
old = """        disc(ctx, hit, 11, '#141820', color(victim), 1.7)
        text(ctx, '×', ...hit, 17, '#ffede5')
        sideCue(ctx, victim, [hit[0] + 8, hit[1] - 8], 4)"""
new = """        const pulse = board.reduceMotion ? 0 : ((frame.t - event.t) % 760) / 760
        if (pulse > 0) {
          ctx.save()
          ctx.globalAlpha = (1 - pulse) * .42
          ring(ctx, hit, 12 + pulse * 17, 1, '#f0f0f0', 1.35)
          ctx.restore()
        }
        disc(ctx, hit, 11, '#141414', color(victim), 1.7)
        text(ctx, '×', ...hit, 17, '#fff')
        sideCue(ctx, victim, [hit[0] + 8, hit[1] - 8], 4)"""
if old not in marker_src:
    raise SystemExit("Could not locate the upstream kill marker drawing block")
if "const pulse = board.reduceMotion ? 0 : (elapsed % 760) / 760" not in marker_src:
    marker_src = marker_src.replace(old, new, 1)
markers.write_text(marker_src)


# VANTAGE_RELIABLE_CONTROLS_AND_BLACK_SKIN_20270101
# Round selection is wired directly to the existing Transport instance.
# Do not intercept document-level clicks: the upstream viewer uses those for
# panels, tools, players, and timeline actions.
rounds = Path("third_party/vrfview/src/round-strip.ts")
round_src = rounds.read_text()
property_anchor = "  private previewed?: HTMLElement\n"
if "onSelect?: (index: number) => void" not in round_src:
    if property_anchor not in round_src:
        raise SystemExit("Could not locate RoundStrip state")
    round_src = round_src.replace(property_anchor, property_anchor + "  onSelect?: (index: number) => void\n", 1)
button_anchor = "      node.dataset.round = String(i)\n"
button_hook = """      node.dataset.round = String(i)
      node.addEventListener('click', event => {
        if (!this.onSelect) return
        event.stopPropagation()
        this.onSelect(i)
      })
"""
if "this.onSelect(i)" not in round_src:
    if button_anchor not in round_src:
        raise SystemExit("Could not locate RoundStrip button creation")
    round_src = round_src.replace(button_anchor, button_hook, 1)
rounds.write_text(round_src)

main = Path("third_party/vrfview/src/main.ts")
main_src = main.read_text()
main_src, removed = re.subn(
    r"\n// VANTAGE: route round and Draw actions directly before other UI layers can swallow them\.\ndocument\.addEventListener\('click', event => \{.*?\n\}, true\)\n",
    "\n",
    main_src,
    count=1,
    flags=re.S
)
# Bind the strip after Transport exists; this survives round-strip rebuilds.
wire_anchor = "  }, start)\n  bookmarks = new BookmarkControls(board, transport, message)"
wire = "  }, start)\n  hud.strip.onSelect = index => transport.round(index)\n  bookmarks = new BookmarkControls(board, transport, message)"
if "hud.strip.onSelect = index => transport.round(index)" not in main_src:
    if wire_anchor not in main_src:
        raise SystemExit("Could not locate Transport initialization for round binding")
    main_src = main_src.replace(wire_anchor, wire, 1)
# Keep Draw on its native target handler; do not stop its event before it reaches the button.
main_src = main_src.replace(
    "button('draw').onclick = e => drawing(el('tools').hidden, e.detail === 0)",
    "button('draw').onclick = () => drawing(el('tools').hidden, true)",
    1
)
main.write_text(main_src)

# The former page-wide reset disabled every animation and transition, including
# the requested player-death and selection motion. Remove only those two rules.
styles = Path("third_party/vrfview/web/style.css")
css = styles.read_text()
css = css.replace("  animation: none !important;\n  transition: none !important;\n", "")
styles.write_text(css)

# The old inline MutationObserver scripts were blocked by the viewer CSP.
# Their layout responsibilities are now handled by deterministic CSS below.
viewer_html = Path("third_party/vrfview/web/index.html")
html = viewer_html.read_text()
html = re.sub(r'<script id="vantage-ui-trim">.*?</script>', '', html, count=1, flags=re.S)
html = re.sub(r'<script id="vantage-final-round-draw-script">.*?</script>', '', html, count=1, flags=re.S)
black_skin = r"""
<style id="vantage-complete-black-theme">
:root {
  color-scheme: dark !important;
  --bg:#050505 !important; --surface:#0b0b0b !important; --card:#111 !important;
  --raised:#191919 !important; --line:#303030 !important; --hairline:#242424 !important;
  --text:#f4f4f4 !important; --muted:#aaa !important; --subtle:#777 !important;
  --mint:#d7d7d7 !important; --coral:#ff4655 !important; --aqua:#4aa3ff !important;
  --gold:#e4e4e4 !important; --team:#aaa !important;
  background:#050505 !important; color:#f4f4f4 !important;
}
html,body { background:#050505 !important; color:#f4f4f4 !important; }
body { background:#050505 !important; }
.match,.rounds,footer,.team,.team-title,.players,#workspace,#stage,
#inspector,.panel,.panel-head,.floating,#tools,#zoom,#heat-legend,
#player-choices,#following,.dock,#transport,#jump-controls,
.track-wrap,.recording,.review-result,.analysis,.filters,#log,
#objective,#feed,.team-bottom,.team-buy,.scoreboard,.clock {
  background-color:#080808 !important;
  color:#ededed !important;
  border-color:#292929 !important;
}
.match { border-bottom:1px solid #303030 !important; }
.rounds { border-bottom:1px solid #292929 !important; }
footer { border-top:1px solid #303030 !important; }
#workspace { background:#030303 !important; }
.team { background:#080808 !important; }
.team.attack { --team:#ff4655 !important; border-color:#252525 !important; }
.team.defend { --team:#409dff !important; border-color:#252525 !important; }
.team-title { background:#0b0b0b !important; border-bottom:1px solid #282828 !important; }
.team.attack .team-title h2 { color:#ff5965 !important; }
.team.defend .team-title h2 { color:#55aaff !important; }
.players { background:#070707 !important; }
.player,.player.selected,.player.dead {
  background:#111 !important; color:#ddd !important;
  border:1px solid #292929 !important; border-radius:5px !important;
}
.team.attack .player { border-left:3px solid #a8323c !important; }
.team.defend .player { border-left:3px solid #286cae !important; }
.player.selected:not(.dead) {
  background:#191919 !important; border-color:#d7d7d7 !important;
  box-shadow:inset 0 0 0 1px #555,0 0 14px #ffffff12 !important;
}
.player.dead {
  filter:grayscale(1) brightness(.46) !important; opacity:.72 !important;
  background:linear-gradient(110deg,#090909,#171717 55%,#080808) !important;
  border-color:#252525 !important;
}
.player-top strong,.player-line,.vitals,.credits,.ammo,.gun-name { color:#e4e4e4 !important; }
.player .agent,.player .ult,.player .kda,.player .armor { color:#999 !important; }
.badge { background:#0c0c0c !important; border-color:#555 !important; }
.hp { background:#292929 !important; }
.hp i { background:#ddd !important; }
.hp.low i { background:#999 !important; }
.score { color:#ddd !important; }
.score.attack { --team:#ff4655 !important; }
.score.defend { --team:#409dff !important; }
.score b { color:#f5f5f5 !important; }
button,select,input,summary {
  background:#151515 !important; color:#eee !important;
  border:1px solid #363636 !important; border-radius:4px !important;
}
button:enabled:hover,select:hover {
  background:#242424 !important; color:#fff !important; border-color:#777 !important;
}
button:disabled { opacity:.35 !important; }
button.active,.dock button.active,#tools button.active {
  background:#292929 !important; color:#fff !important; border-color:#aaa !important;
  box-shadow:inset 0 -2px #ddd !important;
}
#transport #play,.actions #open {
  background:#e8e8e8 !important; color:#080808 !important; border-color:#fff !important;
}
#stage { background:#030303 !important; border:1px solid #303030 !important; }
#board { filter:contrast(1.04) saturate(.82) !important; }
#tools:not([hidden]),.floating,#inspector {
  background:#090909 !important; border:1px solid #444 !important;
  box-shadow:0 12px 32px #000b !important;
}
.panel-head { border-bottom:1px solid #333 !important; }
input[type="range"] { accent-color:#ddd !important; }
a { color:#aaa !important; }
#toast,#tip,#round-tip,#round-banner {
  background:#111 !important; color:#eee !important; border-color:#555 !important;
}
#previous,#next,#round-buy,#round-trades,
#live,#first-hit,#lead-in,#next-kill,#loop,
.team-buy,.team-bottom,.spike-card,#objective,#feed,#all-kills {
  display:none !important;
}
#strip { justify-content:center !important; gap:8px !important; }
#strip button.round {
  position:relative !important; overflow:visible !important;
  min-width:31px !important; height:31px !important; margin-block:5px !important;
  background:#111 !important; border:1px solid #363636 !important;
  color:#ddd !important; border-radius:4px !important;
}
#strip button.round::before,#strip button.round::after {
  content:""; position:absolute; left:2px; right:2px; height:2px;
  border-radius:2px; background:#555; pointer-events:none;
}
#strip button.round::before { top:-5px; }
#strip button.round::after { bottom:-5px; }
#strip button.round[data-winner="Blue"]::before,
#strip button.round[data-winner="Blue"]::after { background:#409dff !important; }
#strip button.round[data-winner="Red"]::before,
#strip button.round[data-winner="Red"]::after { background:#ff4655 !important; }
#strip button.round.current {
  background:#242424 !important; border-color:#eee !important;
  color:#fff !important; box-shadow:inset 0 0 0 1px #888 !important;
}
.break { background:#555 !important; }
.overtime { color:#999 !important; }
#draw { position:relative !important; z-index:10051 !important; pointer-events:auto !important; }
#tools:not([hidden]) { z-index:10050 !important; }
.players .player { transition:filter .45s ease,opacity .45s ease,background-color .35s ease,border-color .35s ease !important; }
.players .player.dead .badge::after {
  content:""; position:absolute; inset:-3px; border:1px solid #888;
  border-radius:50%; animation:vantage-death-ring .72s ease-out 1 !important;
}
.players .player.selected:not(.dead) { animation:vantage-select-in .3s ease both !important; }
#tools:not([hidden]),#spotlight:not([hidden]),#player-choices:not([hidden]) {
  animation:vantage-panel-in .2s ease both !important;
}
@keyframes vantage-death-ring { 0%{opacity:.8;transform:scale(.6)} 100%{opacity:0;transform:scale(1.7)} }
@keyframes vantage-select-in { 0%{transform:translateY(3px)} 100%{transform:translateY(0)} }
@keyframes vantage-panel-in { 0%{opacity:0;transform:translateY(6px)} 100%{opacity:1;transform:translateY(0)} }
@media (prefers-reduced-motion:reduce) {
  .players .player,#tools,#spotlight,#player-choices { animation:none !important; transition:none !important; }
}
</style>
"""
html = re.sub(r'<style id="vantage-complete-black-theme">.*?</style>', '', html, count=1, flags=re.S)
html = html.replace("</head>", black_skin + "\n</head>", 1)
viewer_html.write_text(html)


# VANTAGE_DRAW_BUTTON_AND_SINGLE_ROUND_LINE_20270102
# Bind Draw directly on the button in capture phase. The old onclick path was
# vulnerable to the embedded viewer's delegated UI handlers and focus routing.
main = Path("third_party/vrfview/src/main.ts")
main_src = main.read_text()
main_src = main_src.replace(
    "button('draw').onclick = () => drawing(el('tools').hidden, true)",
    """button('draw').onclick = null
button('draw').addEventListener('click', event => {
  event.preventDefault()
  const tools = el('tools')
  drawing(tools.hidden, true)
}, true)""",
    1
)
if "const tools = el('tools')\n  drawing(tools.hidden, true)" not in main_src:
    raise SystemExit("Could not install the direct Draw button handler")
main.write_text(main_src)

# Keep exactly one winner stripe: the lower stripe only.
viewer_html = Path("third_party/vrfview/web/index.html")
html = viewer_html.read_text()
html = html.replace(
    '#strip button.round::before,#strip button.round::after {',
    '#strip button.round::after {'
)
html = re.sub(r'#strip button.round::before \{[^}]*\}\n?', '', html)
html = html.replace(
    '#strip button.round[data-winner="Blue"]::before,\n#strip button.round[data-winner="Blue"]::after {',
    '#strip button.round[data-winner="Blue"]::after {'
)
html = html.replace(
    '#strip button.round[data-winner="Red"]::before,\n#strip button.round[data-winner="Red"]::after {',
    '#strip button.round[data-winner="Red"]::after {'
)
viewer_html.write_text(html)

# Add a replay-time impact pulse to each kill marker on the actual map canvas.
markers = Path("third_party/vrfview/src/markers.ts")
marker_src = markers.read_text()
old = """        disc(ctx, hit, 11, '#141820', color(victim), 1.7)
        text(ctx, '×', ...hit, 17, '#ffede5')
        sideCue(ctx, victim, [hit[0] + 8, hit[1] - 8], 4)"""
new = """        if (!board.reduceMotion) {
          const pulse = (elapsed % 900) / 900
          ctx.save()
          ctx.globalAlpha = (1 - pulse) * .48
          ring(ctx, hit, 12 + pulse * 24, 1, '#f4f4f4', 1.5)
          ctx.restore()
        }
        disc(ctx, hit, 11, '#111', color(victim), 1.7)
        text(ctx, '×', ...hit, 17, '#fff')
        sideCue(ctx, victim, [hit[0] + 8, hit[1] - 8], 4)"""
if old in marker_src:
    marker_src = marker_src.replace(old, new, 1)
elif "const pulse = board.reduceMotion ? 0 : ((frame.t - event.t) % 760) / 760" in marker_src:
    marker_src = marker_src.replace(
        "const pulse = board.reduceMotion ? 0 : ((frame.t - event.t) % 760) / 760",
        "const pulse = board.reduceMotion ? 0 : (elapsed % 900) / 900",
        1
    ).replace("12 + pulse * 17", "12 + pulse * 24", 1)
else:
    raise SystemExit("Could not locate kill marker block for map animation")
markers.write_text(marker_src)

# Add subtle motion to map overlays and player/ability markers without animating
# the map texture itself, keeping the tactical view readable.
styles = Path("third_party/vrfview/web/style.css")
css = styles.read_text()
css += """
/* VANTAGE tactical motion: layered, restrained and tied to replay state. */
#board { transform:translateZ(0); }
#stage { position:relative; isolation:isolate; }
#stage::after {
  content:""; position:absolute; inset:0; pointer-events:none; z-index:2;
  border:1px solid #ffffff08;
  box-shadow:inset 0 0 42px #0005;
}
#tools button, .dock button, #transport button, #strip button.round {
  transition:background-color .18s ease,border-color .18s ease,
    color .18s ease,transform .18s cubic-bezier(.2,.8,.2,1),
    box-shadow .18s ease !important;
}
#tools button:active, .dock button:active, #transport button:active {
  transform:scale(.96) !important;
}
#strip button.round.current {
  animation:vantage-round-focus .38s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes vantage-round-focus {
  0% { transform:translateY(3px); filter:brightness(.72); }
  100% { transform:translateY(0); filter:brightness(1); }
}
@media (prefers-reduced-motion:reduce) {
  #tools button,.dock button,#transport button,#strip button.round { transition:none!important; }
  #strip button.round.current { animation:none!important; }
}
"""
styles.write_text(css)


# VANTAGE_DEEP_REPAIR_DRAW_IDENTITY_COMPACT_20270102
# This final pass runs after every earlier compatibility patch so it can repair
# the actual code that is bundled into the iframe, not just decorate its HTML.
viewer_root = Path("third_party/vrfview")
main = viewer_root / "src/main.ts"
main_src = main.read_text()

# Replace the Draw state transition with a guarded, explicit visibility update.
old_drawing = """function drawing(show: boolean, moveFocus = false) {
  if (show && maps.calibrating) return
  if (show) { transport.play(false); inspector.show(); showStage() }
  el('tools').hidden = !show
  button('draw').setAttribute('aria-expanded', String(show))
  button('draw').classList.toggle('active', show)
  setTool(show ? 'pen' : 'pan')
  if (moveFocus) {
    if (show) focusDrawingTool()
    else button('draw').focus({ preventScroll: true })
  }
}"""
new_drawing = """function drawing(show: boolean, moveFocus = false) {
  // Draw is available only after a replay has installed its board/input stack.
  if (!board || !transport || !pointer || !maps) {
    if (show) {
      const toast = el('toast')
      toast.hidden = false
      toast.textContent = 'Load a replay before opening drawing tools.'
    }
    return
  }
  // A stale map-calibration state must not silently swallow the Draw action.
  if (show && maps.calibrating) {
    maps.cancel(false)
    syncLayers()
  }
  const panel = el('tools')
  if (show) {
    transport.play(false)
    inspector.show()
    showStage()
  }
  panel.hidden = !show
  panel.toggleAttribute('hidden', !show)
  if (show) panel.style.setProperty('display', 'flex', 'important')
  else panel.style.setProperty('display', 'none', 'important')
  button('draw').setAttribute('aria-expanded', String(show))
  button('draw').classList.toggle('active', show)
  setTool(show ? 'pen' : 'pan')
  if (moveFocus) {
    if (show) focusDrawingTool()
    else button('draw').focus({ preventScroll: true })
  }
}"""
if old_drawing in main_src:
    main_src = main_src.replace(old_drawing, new_drawing, 1)
elif "A stale map-calibration state must not silently swallow the Draw action." not in main_src:
    raise SystemExit("Could not find the original Draw state transition")

# Use a dedicated capture listener on the Draw button only. This avoids the
# page-wide capture interception that previously broke other viewer controls.
main_src = re.sub(r"^button\('draw'\)\.onclick = .*$", "", main_src, count=1, flags=re.M)
if "VANTAGE_DRAW_DIRECT_BUTTON_HANDLER" not in main_src:
    draw_anchor = "button('help').onclick = help"
    direct_handler = """button('help').onclick = help
// VANTAGE_DRAW_DIRECT_BUTTON_HANDLER
const drawControl = button('draw')
drawControl.type = 'button'
drawControl.onclick = null
drawControl.addEventListener('click', event => {
  event.preventDefault()
  event.stopImmediatePropagation()
  try {
    const panel = el('tools')
    drawing(panel.hidden || panel.hasAttribute('hidden'), false)
  } catch (reason) {
    console.error('[VANTAGE DRAW] Could not toggle drawing tools', reason)
    const toast = el('toast')
    toast.hidden = false
    toast.textContent = 'Draw error: ' + (reason instanceof Error ? reason.message : String(reason))
  }
}, true)"""
    if draw_anchor not in main_src:
        raise SystemExit("Could not find the Draw handler insertion point")
    main_src = main_src.replace(draw_anchor, direct_handler, 1)
main.write_text(main_src)

# Keep the Riot ID as the primary identity; show name and hashtag as separate
# visual fields instead of replacing the player name with the agent name.
roster = viewer_root / "src/roster.ts"
roster_src = roster.read_text()
old_identity = "    const label = (window as any).__vantageRiotNames?.[id] || info.name(id), dead = player.deadAt !== undefined, selected = follow === id"
new_identity = """    const identity = String((window as any).__vantageRiotNames?.[id] || info.name(id))
    const tagAt = identity.lastIndexOf('#')
    const label = tagAt > 0 ? identity.slice(0, tagAt) : identity
    const tag = tagAt > 0 ? identity.slice(tagAt + 1) : ''
    const dead = player.deadAt !== undefined, selected = follow === id"""
if old_identity in roster_src:
    roster_src = roster_src.replace(old_identity, new_identity, 1)
elif "const tagAt = identity.lastIndexOf('#')" not in roster_src:
    raise SystemExit("Could not locate the Riot ID field in the replay roster")
old_player_name = "<strong>${esc(agent !== '—' ? agent : label)}</strong>"
new_player_name = """<strong class="player-name"><span class="riot-name">${esc(label)}</span>${tag ? '<span class="riot-tag">#' + esc(tag) + '</span>' : ''}</strong>"""
if old_player_name in roster_src:
    roster_src = roster_src.replace(old_player_name, new_player_name, 1)
elif "<strong>${esc(label)}</strong>" in roster_src:
    roster_src = roster_src.replace("<strong>${esc(label)}</strong>", new_player_name, 1)
elif 'class="player-name"' not in roster_src:
    raise SystemExit("Could not replace the final player label")
roster.write_text(roster_src)

# The kill marker uses replay-relative time. Define elapsed inside kill() so
# the animation is type-safe and remains deterministic during scrubbing.
markers = viewer_root / "src/markers.ts"
marker_src = markers.read_text()
kill_start = "  const { ctx, replay, info, layers, art, labels } = board\n  const guide ="
if kill_start in marker_src and "  const elapsed = Math.max(0, frame.t - event.t)\n  const guide =" not in marker_src:
    marker_src = marker_src.replace(kill_start, "  const { ctx, replay, info, layers, art, labels } = board\n  const elapsed = Math.max(0, frame.t - event.t)\n  const guide =", 1)
if "const pulse = (elapsed % 900) / 900" not in marker_src and "const pulse = board.reduceMotion ? 0 : (elapsed % 900) / 900" not in marker_src:
    raise SystemExit("Could not verify the replay-time kill pulse")
markers.write_text(marker_src)

# Add a travelling pulse to live ability/projectile trails on the map canvas.
effects = viewer_root / "src/effects.ts"
effects_src = effects.read_text()
trail_end = """    ctx.restore()
  })
  return head
}"""
trail_motion = """    if (!ended && !board.reduceMotion && visible(board.camera, head, 22)) {
      const phase = ((frame.t - e.t) % 860) / 860
      ctx.save()
      ctx.globalAlpha = .38 * (1 - phase)
      ring(ctx, head, 4 + phase * 10, 1, tint, 1.35)
      ctx.globalAlpha = .92
      disc(ctx, head, 2.2, tint, '#0b1320', 1)
      ctx.restore()
    }
    ctx.restore()
  })
  return head
}"""
if trail_end in effects_src:
    effects_src = effects_src.replace(trail_end, trail_motion, 1)
elif "const phase = ((frame.t - e.t) % 860) / 860" not in effects_src:
    raise SystemExit("Could not locate the map ability-trail renderer")
effects.write_text(effects_src)

# Compact roster controls and create a distinct identity hierarchy. The real
# Riot name/tag and agent/role remain visible, but cards no longer fill the rail.
viewer_html = viewer_root / "web/index.html"
html = viewer_html.read_text()
precision_style = r"""
<style id="vantage-precision-identity-motion">
#workspace {
  grid-template-columns:minmax(178px,min(20vw,240px)) minmax(0,1fr) minmax(178px,min(20vw,240px)) !important;
}
.team { min-width:0 !important; }
.players {
  align-content:start !important;
  grid-template-rows:repeat(5,minmax(60px,72px)) !important;
  gap:6px !important;
  overflow-y:auto !important;
  padding:7px 5px !important;
}
.player {
  width:calc(100% - 8px) !important;
  max-width:232px !important;
  min-width:0 !important;
  min-height:60px !important;
  max-height:72px !important;
  margin-inline:auto !important;
  padding:4px 6px !important;
  grid-template-columns:32px minmax(0,1fr) auto !important;
  grid-template-rows:minmax(0,1fr) 14px 4px !important;
  gap:1px 6px !important;
  border-radius:5px !important;
  overflow:hidden !important;
  position:relative !important;
  isolation:isolate !important;
  transition:transform .22s cubic-bezier(.2,.8,.2,1),
    border-color .22s ease,background .22s ease,filter .28s ease !important;
}
.player > * { position:relative; z-index:1; }
.badge { width:28px !important; height:28px !important; grid-area:1/1/3 !important; }
.player-top {
  grid-area:1/2 !important;
  display:flex !important;
  flex-direction:column !important;
  align-items:flex-start !important;
  justify-content:center !important;
  min-width:0 !important;
  gap:1px !important;
}
.player-name {
  display:flex !important;
  align-items:baseline !important;
  gap:4px !important;
  max-width:100% !important;
  min-width:0 !important;
  overflow:hidden !important;
  white-space:nowrap !important;
  line-height:1.1 !important;
  font-size:10.5px !important;
  font-weight:760 !important;
  letter-spacing:.005em !important;
}
.riot-name {
  min-width:0 !important;
  overflow:hidden !important;
  text-overflow:ellipsis !important;
  color:#f1f1f1 !important;
}
.riot-tag {
  flex:none !important;
  color:#ff6570 !important;
  font-size:9px !important;
  font-weight:850 !important;
  letter-spacing:.045em !important;
  text-shadow:0 0 10px #ff465522 !important;
}
.player-top .agent {
  display:flex !important;
  align-items:center !important;
  gap:4px !important;
  max-width:100% !important;
  overflow:hidden !important;
  color:#8f9ba7 !important;
  font-size:8.5px !important;
  letter-spacing:.07em !important;
  text-transform:uppercase !important;
  line-height:1 !important;
}
.player-top .role-image { width:10px !important; height:10px !important; }
.player-line {
  grid-area:2/2/3/4 !important;
  display:flex !important;
  align-items:center !important;
  gap:4px !important;
  min-width:0 !important;
  font-size:8.5px !important;
}
.player-line .weapon-image { max-width:25px !important; max-height:13px !important; }
.player-line .gun-name { font-size:8.5px !important; }
.player-line .ammo,.player-line .credits { font-size:8px !important; }
.vitals {
  grid-area:3/2/4/4 !important;
  gap:4px !important;
  margin:0 !important;
  font-size:8px !important;
}
.vitals .hp { height:3px !important; }
.ult { font-size:8px !important; }
.team.attack .player { border-left:2px solid #b83d49 !important; }
.team.defend .player { border-left:2px solid #347fbd !important; }
.player:hover {
  transform:translateX(2px) !important;
  border-color:#777 !important;
  background:#191919 !important;
}
.player.selected:not(.dead) {
  transform:translateX(3px) !important;
  border-color:#e8e8e8 !important;
  box-shadow:inset 0 0 0 1px #ffffff20,0 5px 18px #0008 !important;
}
.player.selected:not(.dead)::after {
  content:"" !important;
  position:absolute !important;
  z-index:0 !important;
  inset:0 !important;
  pointer-events:none !important;
  background:linear-gradient(105deg,#ffffff0d,transparent 62%) !important;
  animation:vantage-card-focus .52s ease-out both !important;
}
#strip button.round::before { display:none !important; }
#strip button.round::after {
  display:block !important;
  left:3px !important; right:3px !important;
  bottom:-5px !important; height:2px !important;
  opacity:.95 !important;
}
#strip button.round[data-winner="Blue"]::after { background:#409dff !important; }
#strip button.round[data-winner="Red"]::after { background:#ff4655 !important; }
#tools[hidden] { display:none !important; }
#tools:not([hidden]) { display:flex !important; }
.dock { position:relative !important; z-index:60 !important; gap:5px !important; }
.dock button {
  min-width:0 !important;
  min-height:30px !important;
  padding:5px 8px !important;
  font-size:10px !important;
  letter-spacing:.015em !important;
  border-radius:4px !important;
}
#draw { z-index:2147483000 !important; pointer-events:auto !important; touch-action:manipulation !important; }
#draw.active { border-color:#d8d8d8 !important; color:#fff !important; }
#tools:not([hidden]) { transform-origin:left center !important; animation:vantage-tools-open .24s cubic-bezier(.2,.8,.2,1) both !important; }
@keyframes vantage-card-focus {
  0% { opacity:0; transform:translateX(-12px); }
  45% { opacity:1; }
  100% { opacity:.42; transform:translateX(0); }
}
@keyframes vantage-tools-open {
  0% { opacity:0; transform:translate(-7px,-50%) scale(.985); }
  100% { opacity:1; transform:translate(0,-50%) scale(1); }
}
@media(max-width:900px) {
  #workspace { grid-template-columns:minmax(145px,20vw) minmax(0,1fr) minmax(145px,20vw) !important; }
  .players { grid-template-rows:repeat(5,minmax(56px,68px)) !important; }
  .player { max-width:210px !important; min-height:56px !important; max-height:68px !important; }
}
@media(max-width:640px) {
  #workspace { grid-template-columns:minmax(105px,1fr) minmax(0,1.45fr) minmax(105px,1fr) !important; }
  .players { grid-template-rows:repeat(5,minmax(48px,58px)) !important; padding:4px 2px !important; gap:4px !important; }
  .player { width:100% !important; max-width:none !important; min-height:48px !important; max-height:58px !important; padding:3px !important; grid-template-columns:1fr !important; grid-template-rows:19px 12px 3px !important; gap:1px !important; }
  .badge,.ult,.credits { display:none !important; }
  .player-top { grid-area:1/1 !important; }
  .player-name { font-size:8.5px !important; gap:2px !important; }
  .riot-tag { font-size:7.5px !important; }
  .player-top .agent { font-size:7px !important; }
  .player-line { grid-area:2/1/3/2 !important; font-size:7px !important; }
  .player-line .gun-name { font-size:7px !important; }
  .vitals { grid-area:3/1/4/2 !important; font-size:7px !important; }
  .dock button { min-height:28px !important; padding:4px 5px !important; font-size:9px !important; }
}
@media(prefers-reduced-motion:reduce) {
  .player,#tools:not([hidden]),#strip button.round.current { transition:none!important;animation:none!important; }
}
</style>
"""
html = re.sub(r'<style id="vantage-precision-identity-motion">.*?</style>', '', html, count=1, flags=re.S)
html = html.replace("</head>", precision_style + "\n</head>", 1)
viewer_html.write_text(html)


# VANTAGE_RIOT_TAG_LATE_RESOLVE_20270102
# The upstream polish pass restores a simple <strong> after our first pass;
# reapply the split name/tag markup to the final source and preserve it when
# Riot ID resolution arrives asynchronously after the roster was first drawn.
roster = Path("third_party/vrfview/src/roster.ts")
roster_src = roster.read_text()
if 'class="player-name"' not in roster_src:
    old_markup = "<strong>${esc(label)}</strong>"
    new_markup = """<strong class="player-name"><span class="riot-name">${esc(label)}</span>${tag ? '<span class="riot-tag">#' + esc(tag) + '</span>' : ''}</strong>"""
    if old_markup not in roster_src:
        raise SystemExit("Could not locate the final player-name markup")
    roster_src = roster_src.replace(old_markup, new_markup, 1)

old_late_update = """          const label = card.querySelector('strong')
          if (label) label.textContent = name"""
new_late_update = """          const label = card.querySelector<HTMLElement>('.player-name')
          if (label) {
            const separator = name.lastIndexOf('#')
            const displayName = separator > 0 ? name.slice(0, separator) : name
            const displayTag = separator > 0 ? name.slice(separator + 1) : ''
            const namePart = document.createElement('span')
            namePart.className = 'riot-name'
            namePart.textContent = displayName
            label.replaceChildren(namePart)
            if (displayTag) {
              const tagPart = document.createElement('span')
              tagPart.className = 'riot-tag'
              tagPart.textContent = '#' + displayTag
              label.append(tagPart)
            }
          }"""
if old_late_update in roster_src:
    roster_src = roster_src.replace(old_late_update, new_late_update, 1)
elif "label.replaceChildren(namePart)" not in roster_src:
    raise SystemExit("Could not preserve name/tag styling after Riot ID resolution")
roster.write_text(roster_src)


# VANTAGE_DRAW_HITTEST_BRIDGE_AND_TAG_GREY_20270102
# The visible dock button can sit above nested canvas/panel layers. Route the
# Draw action from the document capture phase by both event path and exact
# button geometry; this also reveals whether a click reaches the viewer at all.
main = Path("third_party/vrfview/src/main.ts")
main_src = main.read_text()
main_src = re.sub(
    r"(?ms)^// VANTAGE_DRAW_DIRECT_BUTTON_HANDLER\nconst drawControl = button\('draw'\).*?^\}, true\)\n?",
    "",
    main_src,
    count=1
)
# Remove the upstream no-op placeholder as well; there must be one Draw router.
main_src = re.sub(r"(?m)^button\('draw'\)\.onclick = .*$\n?", "", main_src, count=1)
if "VANTAGE_DRAW_DOCUMENT_ROUTER" not in main_src:
    anchor = "button('help').onclick = help"
    router = """button('help').onclick = help
// VANTAGE_DRAW_DOCUMENT_ROUTER
const drawControl = button('draw')
drawControl.type = 'button'
drawControl.onclick = null
let drawSuppressClickUntil = 0
function vantageDrawActivate(source: string) {
  try {
    const toolsPanel = el('tools')
    const shouldOpen = toolsPanel.hidden || toolsPanel.hasAttribute('hidden') ||
      getComputedStyle(toolsPanel).display === 'none'
    console.info('[VANTAGE DRAW] activation received', { source, shouldOpen, board: !!board, pointer: !!pointer, maps: !!maps })
    drawing(shouldOpen, false)
    const visible = !toolsPanel.hidden && getComputedStyle(toolsPanel).display !== 'none'
    drawControl.classList.toggle('active', visible)
    drawControl.setAttribute('aria-expanded', String(visible))
    console.info('[VANTAGE DRAW] state after activation', { visible, tool: board?.sketch?.tool })
    if (shouldOpen && !visible) {
      toolsPanel.hidden = false
      toolsPanel.style.setProperty('display', 'flex', 'important')
      toolsPanel.style.setProperty('visibility', 'visible', 'important')
    }
  } catch (reason) {
    console.error('[VANTAGE DRAW] activation failed', reason)
    const toast = el('toast')
    toast.hidden = false
    toast.textContent = 'Draw error: ' + (reason instanceof Error ? reason.message : String(reason))
  }
}
function vantageDrawHit(event: Event) {
  const path = typeof event.composedPath === 'function' ? event.composedPath() : []
  if (path.includes(drawControl) || (event.target instanceof Element && event.target.closest('#draw') === drawControl)) return true
  if (!('clientX' in event) || !('clientY' in event)) return false
  const pointerEvent = event as MouseEvent
  const rect = drawControl.getBoundingClientRect()
  return pointerEvent.clientX >= rect.left && pointerEvent.clientX <= rect.right &&
    pointerEvent.clientY >= rect.top && pointerEvent.clientY <= rect.bottom
}
document.addEventListener('pointerup', event => {
  if (!vantageDrawHit(event)) return
  console.info('[VANTAGE DRAW] pointerup reached Draw hit area', { target: event.target })
  event.preventDefault()
  event.stopImmediatePropagation()
  drawSuppressClickUntil = Date.now() + 650
  vantageDrawActivate('pointerup')
}, true)
document.addEventListener('click', event => {
  if (!vantageDrawHit(event)) return
  event.preventDefault()
  event.stopImmediatePropagation()
  if (Date.now() < drawSuppressClickUntil) {
    drawSuppressClickUntil = 0
    return
  }
  console.info('[VANTAGE DRAW] click reached Draw hit area', { target: event.target })
  vantageDrawActivate('click')
}, true)"""
    if anchor not in main_src:
        raise SystemExit("Could not find the Draw document router insertion point")
    main_src = main_src.replace(anchor, router, 1)
main.write_text(main_src)

# The Riot tag is intentionally secondary metadata: grey, not red.
viewer_html = Path("third_party/vrfview/web/index.html")
html = viewer_html.read_text()
html = re.sub(
    r"(\.riot-tag\s*\{[^}]*?color:)\s*#[0-9a-fA-F]{3,8}",
    r"\1 #9299a3",
    html,
    count=1,
    flags=re.S
)
# Widen both team rails and cards horizontally while preserving compact card height.
html = html.replace(
    "#workspace { grid-template-columns:minmax(178px,min(20vw,240px)) minmax(0,1fr) minmax(178px,min(20vw,240px)) !important; }",
    "#workspace { grid-template-columns:minmax(205px,min(24vw,300px)) minmax(0,1fr) minmax(205px,min(24vw,300px)) !important; }",
    1
)
html = html.replace(
    "width:calc(100% - 8px) !important;\n  max-width:232px !important;",
    "width:100% !important;\n  max-width:none !important;",
    1
)
html = html.replace(
    "#workspace { grid-template-columns:minmax(145px,20vw) minmax(0,1fr) minmax(145px,20vw) !important; }",
    "#workspace { grid-template-columns:minmax(165px,23vw) minmax(0,1fr) minmax(165px,23vw) !important; }",
    1
)
html = html.replace(
    ".player { max-width:210px !important; min-height:56px !important; max-height:68px !important; }",
    ".player { max-width:none !important; width:100% !important; min-height:56px !important; max-height:68px !important; }",
    1
)
# Keep the mobile team rails balanced; desktop horizontal expansion is the target.
# Make the Draw hit area explicit above any dock decoration.
html = html.replace(
    "#draw { z-index:2147483000 !important; pointer-events:auto !important; touch-action:manipulation !important; }",
    "#draw { position:relative !important; z-index:2147483000 !important; pointer-events:auto !important; touch-action:manipulation !important; }\n#draw *,#draw i,#draw span { pointer-events:none !important; }\n.dock { pointer-events:auto !important; isolation:isolate !important; }\nfooter { position:relative !important; z-index:80 !important; }",
    1
)
viewer_html.write_text(html)


# VANTAGE_DRAW_REBUILT_PARENT_BRIDGE_AND_WIDE_TEAMS_20270102
# Rebuild Draw as one explicit state machine. The parent page measures the
# actual button in the iframe and forwards only pointer releases inside it.
viewer_root = Path("third_party/vrfview")
main = viewer_root / "src/main.ts"
src = main.read_text()
start = src.find("// VANTAGE_DRAW_DOCUMENT_ROUTER")
if start < 0:
    raise SystemExit("Missing previous Draw router; refusing to layer another handler")
click_listener = src.find("document.addEventListener('click'", start)
if click_listener < 0:
    raise SystemExit("Could not locate the legacy Draw click listener")
end_marker = "}, true)"
end = src.find(end_marker, click_listener)
if end < 0:
    raise SystemExit("Could not locate the end of the legacy Draw click listener")
end += len(end_marker)
rebuilt = """// VANTAGE_DRAW_REBUILT_20270102
const drawControl = button('draw')
const drawPanel = el('tools')
drawControl.type = 'button'
drawControl.onclick = null
let vantageDrawOpen = false
let vantageDrawRectKey = ''
function vantageDrawPublishRect() {
  const rect = drawControl.getBoundingClientRect()
  const next = [rect.left, rect.top, rect.width, rect.height].map(value => Math.round(value * 10) / 10).join(',')
  if (next === vantageDrawRectKey) return
  vantageDrawRectKey = next
  window.parent.postMessage({ type: 'vantage-vrf-draw-rect', rect: { x: rect.left, y: rect.top, width: rect.width, height: rect.height } }, location.origin)
}
function vantageDrawSet(open: boolean, source: string, focus = false) {
  try {
    if (!board || !transport || !pointer || !maps) throw new Error('Replay controls are not ready')
    if (open && maps.calibrating) { maps.cancel(false); syncLayers() }
    if (open) { transport.play(false); inspector.show(); showStage() }
    vantageDrawOpen = open
    drawPanel.hidden = !open
    drawPanel.toggleAttribute('hidden', !open)
    drawPanel.style.setProperty('display', open ? 'flex' : 'none', 'important')
    drawPanel.style.setProperty('visibility', open ? 'visible' : 'hidden', 'important')
    drawPanel.style.setProperty('pointer-events', open ? 'auto' : 'none', 'important')
    drawControl.classList.toggle('active', open)
    drawControl.setAttribute('aria-expanded', String(open))
    setTool(open ? 'pen' : 'pan')
    console.info('[VANTAGE DRAW] state', { source, open, tool: board.sketch.tool })
    if (focus) {
      if (open) focusDrawingTool()
      else drawControl.focus({ preventScroll: true })
    }
    requestAnimationFrame(vantageDrawPublishRect)
  } catch (error) {
    console.error('[VANTAGE DRAW] failed', { source, error })
    const toast = el('toast')
    toast.hidden = false
    toast.textContent = 'Draw error: ' + (error instanceof Error ? error.message : String(error))
  }
}
function vantageDrawToggle(source: string, focus = false) { vantageDrawSet(!vantageDrawOpen, source, focus) }
drawControl.addEventListener('click', event => {
  event.preventDefault()
  event.stopImmediatePropagation()
  vantageDrawToggle('iframe-button', true)
}, true)
drawControl.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  vantageDrawToggle('keyboard', true)
})
window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== location.origin) return
  if (event.data?.type === 'vantage-vrf-draw-toggle') vantageDrawToggle('parent-bridge', true)
})
const vantageDrawObserver = new ResizeObserver(vantageDrawPublishRect)
vantageDrawObserver.observe(drawControl)
window.addEventListener('resize', vantageDrawPublishRect, { passive: true })
requestAnimationFrame(vantageDrawPublishRect)"""
src = src[:start] + rebuilt + src[end:]
main.write_text(src)

# Give the parent page an exact hit target for the Draw button inside the iframe.
parent = Path("js/vrf-lab.js")
parent_src = parent.read_text()
anchor = '  window.addEventListener("message",event=>{'
bridge = """  let drawButtonRect = null;
  let drawBridgeLast = 0;
  document.addEventListener("pointerup", event => {
    if (!document.body.classList.contains("vrf-lab-mode") || !drawButtonRect) return;
    const frameRect = frame.getBoundingClientRect();
    if (event.clientX < frameRect.left || event.clientX > frameRect.right ||
        event.clientY < frameRect.top || event.clientY > frameRect.bottom) return;
    const x = event.clientX - frameRect.left;
    const y = event.clientY - frameRect.top;
    const r = drawButtonRect;
    if (x < r.x || x > r.x + r.width || y < r.y || y > r.y + r.height) return;
    const now = performance.now();
    if (now - drawBridgeLast < 450) return;
    drawBridgeLast = now;
    frame.contentWindow?.postMessage({type:"vantage-vrf-draw-toggle"},location.origin);
    console.info("[VANTAGE DRAW BRIDGE] parent forwarded Draw activation");
  }, true);
"""
if False:  # Parent hit-testing bridge removed; Draw now handles its own native button.
    bridge = "  // VANTAGE_DRAW_PARENT_BRIDGE_20270102\n" + bridge
    if anchor not in parent_src:
        raise SystemExit("Could not find parent message listener for Draw bridge")
    parent_src = parent_src.replace(anchor, """  window.addEventListener("message",event=>{
    if(event.source===frame.contentWindow&&event.origin===location.origin&&event.data?.type==="vantage-vrf-draw-rect"){
      const r=event.data.rect;
      drawButtonRect=r&&[r.x,r.y,r.width,r.height].every(Number.isFinite)?r:null;
      return;
    }
    if(event.source!==frame.contentWindow||event.origin!==location.origin)return;""", 1)
    # Insert the parent pointer bridge immediately before the message listener.
    parent_src = parent_src.replace('  window.addEventListener("message",event=>{', bridge + '  window.addEventListener("message",event=>{', 1)
parent.write_text(parent_src)

# The team rails now take substantially more of the viewport; cards use the
# complete rail width. Keep a sensible center map and collapse only on mobile.
viewer_html = viewer_root / "web/index.html"
html = viewer_html.read_text()
html += """
<style id="vantage-extra-wide-team-rails">
#workspace {
  grid-template-columns:minmax(280px,min(30vw,440px)) minmax(360px,1fr) minmax(280px,min(30vw,440px)) !important;
}
.team,.players { min-width:0 !important; }
.players { padding:10px 12px !important; gap:8px !important; }
.players .player {
  width:100% !important; max-width:none !important; min-width:0 !important;
  min-height:66px !important; max-height:82px !important;
  padding:6px 12px !important;
  grid-template-columns:42px minmax(0,1fr) auto !important;
  gap:3px 12px !important;
}
.players .badge { width:36px !important; height:36px !important; }
.players .player-name { font-size:13px !important; gap:6px !important; }
.players .riot-tag { color:#9299a3 !important; font-size:10px !important; }
.players .player-top .agent { font-size:10px !important; }
.players .player-line { font-size:10px !important; gap:8px !important; }
.players .player-line .weapon-image { max-width:36px !important; max-height:18px !important; }
.players .vitals { font-size:9px !important; gap:7px !important; }
#draw { position:relative !important; z-index:2147483000 !important; pointer-events:auto !important; }
#tools:not([hidden]) { display:flex !important; pointer-events:auto !important; }
@media(max-width:1100px) {
 #workspace { grid-template-columns:minmax(190px,25vw) minmax(250px,1fr) minmax(190px,25vw) !important; }
 .players { padding:6px 5px !important; gap:5px !important; }
 .players .player { padding:4px 6px !important; gap:2px 6px !important; }
}
@media(max-width:700px) {
 #workspace { grid-template-columns:minmax(115px,1fr) minmax(0,1.25fr) minmax(115px,1fr) !important; }
 .players { padding:4px 2px !important; gap:4px !important; }
 .players .player { min-height:48px !important; max-height:58px !important; padding:3px !important; }
}
</style>
"""
viewer_html.write_text(html)

# Add more readable, replay-synchronised combat/ability motion. Canvas redraws
# already follow replay time, so pulses stay deterministic when scrubbing.
effects = viewer_root / "src/effects.ts"
effect_src = effects.read_text()
if "VANTAGE_ABILITY_TRAIL_CORE_20270102" not in effect_src:
    old = """    if (!ended && !board.reduceMotion && visible(board.camera, head, 22)) {
      const phase = ((frame.t - e.t) % 860) / 860
      ctx.save()
      ctx.globalAlpha = .38 * (1 - phase)
      ring(ctx, head, 4 + phase * 10, 1, tint, 1.35)
      ctx.globalAlpha = .92
      disc(ctx, head, 2.2, tint, '#0b1320', 1)
      ctx.restore()
    }"""
    new = """    // VANTAGE_ABILITY_TRAIL_CORE_20270102
    if (!ended && !board.reduceMotion && visible(board.camera, head, 30)) {
      const phase = ((frame.t - e.t) % 760) / 760
      const wave = .5 + .5 * Math.sin(phase * Math.PI * 2)
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = .13 + wave * .16
      ring(ctx, head, 7 + phase * 15, 2, tint, 2.2)
      ctx.globalAlpha = .58
      ring(ctx, head, 3 + wave * 2, 1, tint, 1.2)
      ctx.globalAlpha = .95
      disc(ctx, head, 2.8 + wave * .7, tint, '#0b1320', 1)
      ctx.restore()
    }"""
    if old in effect_src:
      effect_src = effect_src.replace(old, new, 1)
    elif "VANTAGE_ABILITY_TRAIL_CORE_20270102" not in effect_src:
      raise SystemExit("Could not locate the current ability trail pulse for enhancement")
effects.write_text(effect_src)

# Keep the upstream typed kill marker renderer unchanged; its ReplayEvent
# model does not expose a position field in this pinned viewer revision.


# VANTAGE_DRAW_CLEAN_REWRITE_20270102
# Remove every historical Draw router before installing one native button handler.
draw_main = Path("third_party/vrfview/src/main.ts")
draw_src = draw_main.read_text()

draw_src = re.sub(
    r"(?ms)^// VANTAGE_DRAW_DIRECT_BUTTON_HANDLER\n.*?^\}, true\)\n?",
    "",
    draw_src,
    count=1
)

router_start = draw_src.find("// VANTAGE_DRAW_DOCUMENT_ROUTER")
if router_start >= 0:
    router_end = draw_src.find("document.addEventListener('click'", router_start)
    if router_end < 0:
        raise SystemExit("Could not find the legacy Draw router click handler")
    router_end = draw_src.find("}, true)", router_end)
    if router_end < 0:
        raise SystemExit("Could not find the end of the legacy Draw router")
    router_end += len("}, true)")
    draw_src = draw_src[:router_start] + draw_src[router_end:]

draw_src = re.sub(
    r"(?ms)^// VANTAGE_DRAW_REBUILT_20270102\n.*?^requestAnimationFrame\(vantageDrawPublishRect\)\n?",
    "",
    draw_src,
    count=1
)

clean_drawing = """function drawing(show: boolean, moveFocus = false) {
  const tools = el('tools')
  const control = button('draw')
  if (show && (!board || !transport || !pointer || !maps)) return
  if (show && maps.calibrating) {
    maps.cancel(false)
    syncLayers()
  }
  if (show) {
    transport.play(false)
    inspector.show()
    showStage()
  }
  tools.hidden = !show
  control.setAttribute('aria-expanded', String(show))
  control.classList.toggle('active', show)
  setTool(show ? 'pen' : 'pan')
  if (moveFocus) {
    if (show) focusDrawingTool()
    else control.focus({ preventScroll: true })
  }
}"""
draw_src, drawing_count = re.subn(
    r"(?ms)^function drawing\(show: boolean, moveFocus = false\) \{.*?^\}",
    clean_drawing,
    draw_src,
    count=1
)
if drawing_count != 1:
    raise SystemExit("Could not replace the Draw state function cleanly")

draw_src = re.sub(r"(?m)^button\('draw'\)\.onclick = .*?\n", "", draw_src)
draw_anchor = "button('help').onclick = help"
clean_handler = """button('help').onclick = help
// VANTAGE_DRAW_CLEAN_BUTTON_20270102
button('draw').type = 'button'
button('draw').onclick = event => {
  event.preventDefault()
  drawing(el('tools').hidden, true)
}"""
if "VANTAGE_DRAW_CLEAN_BUTTON_20270102" not in draw_src:
    if draw_anchor not in draw_src:
        raise SystemExit("Could not find the native Draw button insertion point")
    draw_src = draw_src.replace(draw_anchor, clean_handler, 1)

if any(marker in draw_src for marker in (
    "VANTAGE_DRAW_DOCUMENT_ROUTER",
    "VANTAGE_DRAW_REBUILT_20270102",
    "VANTAGE_DRAW_DIRECT_BUTTON_HANDLER",
    "vantageDrawPublishRect",
    "vantageDrawSet",
    "vantageDrawToggle",
)):
    raise SystemExit("A legacy Draw router remains after cleanup")
draw_main.write_text(draw_src)

parent_file = Path("js/vrf-lab.js")
parent_src = parent_file.read_text()
parent_src = re.sub(
    r"(?s)\s*// VANTAGE_DRAW_PARENT_BRIDGE_20270102.*?\}, true\);",
    "",
    parent_src,
    count=1
)
parent_src = re.sub(
    r"(?s)\s*if\(event\.source===frame\.contentWindow&&event\.origin===location\.origin&&event\.data\?\.type===\"vantage-vrf-draw-rect\"\)\{.*?return;\}",
    "",
    parent_src,
    count=1
)
parent_file.write_text(parent_src)
