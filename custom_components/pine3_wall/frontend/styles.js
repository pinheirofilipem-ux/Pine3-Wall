// Pine3 Wall - panel styles.
export const css = `
*,*::before,*::after{box-sizing:border-box}
:host{display:block;position:relative;min-height:100vh;color:#fff;font-family:"Pine3 Figtree",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;
  --display:"Pine3 Outfit","Pine3 Figtree",sans-serif;
  --glass:rgba(255,255,255,.09);--glass-hi:rgba(255,255,255,.14);--glass-strong:rgba(30,24,36,.72);--line:rgba(255,255,255,.12);--muted:rgba(255,255,255,.66);
  --cream:#f5efe1;--ink:#2a221f;--ink-soft:rgba(42,34,31,.6);--amber:#f6b83f;--r:28px;
  --ring-bg:#202329;--ring-dim:rgba(255,255,255,.12);--ring-off:rgba(255,255,255,.2);--ring-idle:rgba(255,255,255,.4);
  --sheen:linear-gradient(145deg,rgba(255,255,255,.10),rgba(255,255,255,.025) 45%,rgba(255,255,255,0) 70%);
  --edge:inset 0 1px 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.02);--lift:0 18px 44px -22px rgba(0,0,0,.55)}
.bg{position:fixed;inset:0;z-index:0;transition:background .6s}
.bg::after{content:"";position:absolute;inset:0;background:radial-gradient(transparent 45%,rgba(0,0,0,.28))}
.wrap{position:relative;z-index:1;max-width:1500px;margin:0 auto;padding:0 40px calc(var(--dock-space,108px) + 14px)}
.glass{background:var(--sheen),var(--glass);backdrop-filter:blur(26px) saturate(170%);-webkit-backdrop-filter:blur(26px) saturate(170%);border:1px solid var(--line);box-shadow:var(--edge),var(--lift)}
.hero .t,h2,.rc .nm,.clock,.status,.tile .nm,.tile.sensor .val,.ring .tgt,.sheet .hd .nm,.wpill b,.big-num,.media .ttl{font-family:var(--display)}
header{display:flex;align-items:center;gap:10px;padding:22px 0 0}
header .sp{flex:1}
.iconbtn{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:#fff;cursor:pointer;border:1px solid var(--line);background:var(--glass);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);flex:none}
.iconbtn ha-icon{--mdc-icon-size:22px}
.eyebrow{font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);display:flex;align-items:center;gap:10px}
.badge{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--glass-hi);font-size:11px;letter-spacing:0;color:#fff}
.top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding-top:36px;flex-wrap:wrap}
.clock{font-variant-numeric:tabular-nums;font-weight:300;font-size:clamp(52px,7vw,76px);letter-spacing:-.02em;line-height:1;margin-top:8px}
.right{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.wpill{display:flex;align-items:center;gap:12px;height:56px;padding:0 22px 0 18px;border-radius:999px}
.wpill ha-icon{--mdc-icon-size:26px}
.wpill b{font-size:26px;font-weight:400}
.wpill span{color:var(--muted);font-size:16px}
.people{display:flex}
.av{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-family:var(--display);font-weight:600;font-size:20px;color:var(--ink);border:2px solid rgba(255,255,255,.35);position:relative;margin-left:-12px;background-size:cover;background-position:center}
.av:first-child{margin-left:0}
.av i{position:absolute;right:-1px;bottom:-1px;width:14px;height:14px;border-radius:50%;border:2px solid #3a2238;background:#6b6b6b}
.av.home i{background:#34c759}
.statusrow{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-top:36px;flex-wrap:wrap}
.status{font-size:clamp(30px,4vw,40px);font-weight:300;letter-spacing:-.01em;margin-top:8px}
.actions{display:flex;gap:12px;flex-wrap:wrap}
.pill{all:unset;cursor:pointer;height:46px;padding:0 20px;border-radius:999px;background:var(--glass-hi);font-weight:600;font-size:16px;display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);transition:transform .12s}
.pill:active{transform:scale(.96)}
.pill ha-icon{--mdc-icon-size:20px}
.pill.act,.pill.solid{background:var(--cream);color:var(--ink);border-color:transparent}
.sect{margin-top:30px}
.scenes{display:flex;gap:12px;overflow-x:auto;padding:14px 0 4px;scrollbar-width:none}
.scenes::-webkit-scrollbar{display:none}
.scene{flex:none;display:flex;align-items:center;gap:10px;height:52px;padding:0 24px 0 20px;border-radius:999px;cursor:pointer;font-weight:600;font-size:17px;transition:transform .12s,background .2s}
.scene ha-icon{--mdc-icon-size:20px}
.scene:active{transform:scale(.96)}
.scene.fired{background:var(--cream);color:var(--ink)}
.scene.on{background:var(--cream);color:var(--ink);border-color:transparent}
.scene.on ha-icon{color:var(--amber)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px;margin-top:22px}
.rc{position:relative;min-width:0;border-radius:var(--r);padding:22px;min-height:250px;cursor:pointer;display:flex;flex-direction:column;transition:transform .15s,background .25s,color .25s}
.rc:active{transform:scale(.98)}
.rc.on{background:var(--cream);color:var(--ink);border-color:transparent;box-shadow:0 18px 40px -18px rgba(0,0,0,.45)}
.rc .row1{display:flex;justify-content:space-between;align-items:flex-start}
.ri{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi)}
.ri ha-icon{--mdc-icon-size:26px}
.rc.on .ri{background:var(--amber);color:var(--ink)}
.pw{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi);cursor:pointer;flex:none;transition:transform .12s}
.pw:active{transform:scale(.92)}
.pw ha-icon{--mdc-icon-size:28px}
.rc.on .pw,.tile.on .pw{background:rgba(42,34,31,.08);color:var(--ink)}
.rc .foot{margin-top:auto}
.rc .nm{font-size:22px;font-weight:500;letter-spacing:-.01em;line-height:1.15}
.rc .meta{font-size:16px;color:var(--muted);margin-top:4px}
.rc.on .meta{color:var(--ink-soft)}
.dots{display:flex;align-items:center;gap:6px;margin-top:12px;min-height:22px}
.dots i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.28)}
.rc.on .dots i{background:rgba(42,34,31,.16)}
.dots i.on,.rc.on .dots i.on{background:var(--amber)}
.dots .tmp{margin-left:auto;font-size:16px;font-variant-numeric:tabular-nums}
.rc .eyebrow{color:inherit;opacity:.7}
.rc.on .eyebrow{color:var(--ink)}
.big-num{font-size:46px;font-weight:300;letter-spacing:-.02em;line-height:1}
.big-txt{font-family:var(--display);font-size:30px;font-weight:300;line-height:1.15}
.media .ttl{font-size:22px;font-weight:500}
.media .art{color:var(--muted);font-size:15px;margin-top:2px}
.media .bar{height:6px;border-radius:3px;background:rgba(255,255,255,.2);margin-top:14px;overflow:hidden}
.media .bar i{display:block;height:100%;background:#fff;border-radius:3px}
.media .ctl{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:12px}
.media .ctl span{cursor:pointer;display:grid;place-items:center}
.media .ctl .pp{width:52px;height:52px;border-radius:50%;background:var(--cream);color:var(--ink)}
.hero{padding:30px 2px 4px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.hero .t{font-size:clamp(36px,5vw,52px);font-weight:400;letter-spacing:-.02em;line-height:1.05}
.hero .s{color:var(--muted);font-size:17px;margin-top:8px}
h2{font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin:32px 2px 0;font-family:inherit}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:18px;margin-top:16px}
/* a room's categories share rows: the outer grid has the same columns as the tiles, each category spans its own tiles */
.tiles.secs{grid-auto-flow:row dense;align-items:start;row-gap:0;margin-top:0}
.secs>.sec{grid-column:span var(--span,1);min-width:0;display:flex;flex-direction:column}
/* every device card in a room has the same height: each category is one row (see _packSections), rows share one height */
.wrap:not(.editing) .tiles.secs{grid-auto-rows:1fr;align-items:stretch}
.secs>.sec>.tiles{flex:1;grid-auto-rows:1fr}
.secs>.sec>h2{margin-top:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.secs>.sec>.tiles{grid-template-columns:repeat(var(--span,1),minmax(0,1fr));margin-top:10px}
.tile{position:relative;border-radius:26px;padding:18px;cursor:pointer;min-height:170px;display:flex;flex-direction:column;justify-content:space-between;transition:background .25s,color .25s,transform .12s;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.tile:active{transform:scale(.97)}
.tile.big{grid-column:span 2}
/* robot vacuum card */
.vac-hd{display:flex;align-items:center;gap:16px;margin-top:18px}
.vac-bat{display:flex;flex-direction:column;align-items:center;justify-content:center;width:86px;height:86px;border-radius:50%;background:color-mix(in srgb,var(--acc) 22%,transparent);flex:none}
.vac-bat ha-icon{--mdc-icon-size:26px;color:var(--acc)}.vac-bat b{font-size:18px;font-weight:600}
.vac-st b{display:block;font-family:var(--display);font-size:24px;font-weight:400}
.vac-st small{display:block;color:var(--muted);font-size:14px;margin-top:3px}
.vac-st .vac-err{color:#ff9f0a}
.vac-rt .pill{height:42px}
.vac-rt .pill ha-icon{--mdc-icon-size:18px}
.vac-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}
.vac-b{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:18px;background:rgba(255,255,255,.08);font-size:14px;font-weight:600;text-align:center}
.vac-b ha-icon{--mdc-icon-size:24px}
.vac-b.act{background:var(--cream);color:var(--ink)}
.vac-b:active{transform:scale(.96)}
.vac-note{color:var(--muted);font-size:14px;margin-top:6px}
.vac-map{display:block;width:100%;max-height:340px;object-fit:contain;border-radius:18px;margin-top:16px;background:rgba(0,0,0,.25)}
[data-vclean][disabled]{opacity:.5;pointer-events:none}
.vac-folds{margin-top:18px;display:flex;flex-direction:column;gap:8px}
.vac-sec{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.07);font-weight:600;font-size:15px}
.vac-sec span{flex:1}.vac-sec small{color:var(--muted);font-weight:500}
.vac-sec ha-icon{--mdc-icon-size:20px}.vac-sec .chev{transition:transform .2s}.vac-sec.open .chev{transform:rotate(180deg)}
.vac-secb{padding:0 2px 6px}.vac-secb .sub:first-child{margin-top:6px}
/* Climate screen */
.tiles.clim{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.clc .clrow{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:12px}
.clcur b{display:block;font-family:var(--display);font-size:36px;font-weight:300;line-height:1}
.clcur small{display:block;font-size:13px;color:var(--muted);margin-top:4px}
.tile.on .clcur small{color:var(--ink-soft)}
.clset{display:flex;align-items:center;gap:8px}
.clset b{font-size:20px;font-weight:500;min-width:54px;text-align:center;font-variant-numeric:tabular-nums}
.clset .round{width:42px;height:42px;font-size:22px}
.tile.on .clset .round{background:rgba(42,34,31,.08);color:var(--ink)}
.tiles.rtemp{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}
.tile.rt{min-height:0;gap:10px}
.rt .nm{margin-top:0}
.rtv{display:flex;align-items:baseline;gap:12px}
.rtv b{font-family:var(--display);font-size:30px;font-weight:300}
.rtv span{display:flex;align-items:center;gap:3px;color:var(--muted);font-size:15px}
.rtv ha-icon{--mdc-icon-size:16px}
.tile .row1{display:flex;justify-content:space-between;align-items:flex-start}
.tile .ic{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi);transition:background .2s}
.tile .ic ha-icon{--mdc-icon-size:24px}
.tile .pw{width:54px;height:54px}
.tile .pw ha-icon{--mdc-icon-size:24px}
.tile .nm{font-weight:500;font-size:19px;line-height:1.2;margin-top:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tile .st{font-size:15px;color:var(--muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.on{background:var(--cream);color:var(--ink);border-color:transparent;box-shadow:0 18px 40px -20px rgba(0,0,0,.45)}
.tile.on .st,.tile.on .ex{color:var(--ink-soft)}
.tile.on .ic{background:var(--acc);color:var(--ink)}
.tile.sensor{cursor:default}
.tile.sensor .val{font-size:34px;font-weight:300;letter-spacing:-.02em;margin-top:6px}
.tile.na{opacity:.45}
.tile .ex{font-size:13px;color:var(--muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dock{position:fixed;left:50%;bottom:calc(22px + var(--p3-fsab));transform:translateX(-50%);z-index:5;display:flex;gap:6px;padding:7px;border-radius:999px;background:var(--sheen),rgba(26,22,30,.5);backdrop-filter:blur(26px) saturate(170%);-webkit-backdrop-filter:blur(26px) saturate(170%);border:1px solid var(--line);box-shadow:var(--edge),0 16px 40px -18px rgba(0,0,0,.6)}
.dock button{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;height:50px;padding:0 24px;border-radius:999px;font-size:18px;font-weight:500;color:var(--muted);transition:background .2s,color .2s}
.dock[hidden]{display:none}
.dock{width:max-content;max-width:calc(100vw - 24px)}
.dock button span{white-space:nowrap}
/* tablets: a lower, lighter dock */
@media (max-width:1280px),(max-height:820px){.dock{bottom:calc(14px + var(--p3-fsab));padding:6px;gap:4px}.dock .blob{top:6px;bottom:6px}.dock button{height:44px;padding:0 18px;font-size:16px;gap:8px}.dock ha-icon{--mdc-icon-size:20px}}
.dock.compact{gap:2px}
.dock.compact button{padding:0 14px;height:44px;font-size:16px;gap:8px}
.dock.compact button:not(.act) span,.dock.icons button span{display:none}
.dock.icons button{padding:0 15px}
/* light effects (this device): no frosted-glass blur, the costliest thing for weak tablets */
:host(.lite){--glass:rgba(255,255,255,.12);--glass-strong:rgba(34,26,40,.94);--lift:0 0 0 transparent}
:host(.lite) *,:host(.lite) *::before,:host(.lite) *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
:host(.lite) .dock{background:rgba(34,28,38,.94)}
:host(.lite) .ov{background:rgba(10,4,12,.72)}
.dock button{position:relative;z-index:1;transition:color .35s}
.dock button.act{color:var(--ink)}
.dock .blob{position:absolute;left:0;top:7px;bottom:7px;border-radius:999px;pointer-events:none;transition:transform .55s cubic-bezier(.34,1.36,.5,1),width .55s cubic-bezier(.34,1.36,.5,1)}
.dock .blob::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--cream);
  box-shadow:inset 0 1px 1px rgba(255,255,255,.85),inset 0 -2px 4px rgba(0,0,0,.10),0 6px 18px rgba(0,0,0,.22)}
.dock .blob::after{content:"";position:absolute;inset:1px 12% auto;height:45%;border-radius:999px;background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,0));opacity:.7}
.dock .blob.go::before{animation:lens .55s cubic-bezier(.3,.9,.4,1)}
@keyframes lens{
  0%{transform:none}
  35%{transform:scale(1.16,.86);background:rgba(255,255,255,.22);backdrop-filter:blur(3px) saturate(190%) brightness(1.15);-webkit-backdrop-filter:blur(3px) saturate(190%) brightness(1.15);
      box-shadow:inset 0 1px 2px rgba(255,255,255,.9),inset 0 -1px 3px rgba(255,255,255,.35),0 8px 24px rgba(0,0,0,.25)}
  70%{transform:scale(.97,1.04)}
  100%{transform:none}}
.wrap.vin{animation:vin .46s cubic-bezier(.2,.8,.2,1)}
.wrap.vin.flat{animation-name:vinflat}
@keyframes vin{from{opacity:0;transform:translateY(14px) scale(.985);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes vinflat{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
/* Settings → Appearance → Animations off */
:host(.noanim) *,:host(.noanim) *::before,:host(.noanim) *::after{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){.wrap.vin,.dock .blob.go::before{animation:none}.dock .blob{transition:none}}
.dock ha-icon{--mdc-icon-size:22px}
.empty{color:var(--muted);padding:40px 4px}
.ov{position:fixed;inset:0;z-index:10;background:radial-gradient(120% 90% at 50% 40%,rgba(10,6,14,.32),rgba(6,3,8,.62));backdrop-filter:blur(14px) saturate(120%);-webkit-backdrop-filter:blur(14px) saturate(120%);display:grid;place-items:center}
.ov.enter{animation:fade .18s}
@keyframes fade{from{opacity:0}}
@keyframes up{from{transform:translateY(40px);opacity:0}}
@keyframes pop{from{transform:scale(.94);opacity:0}}
.sheet{width:min(400px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;border-radius:34px;padding:24px;background:var(--sheen),var(--glass-strong);backdrop-filter:blur(40px) saturate(180%);-webkit-backdrop-filter:blur(40px) saturate(180%);border:1px solid rgba(255,255,255,.14);box-shadow:var(--edge),0 40px 90px -30px rgba(0,0,0,.7)}
.ov.enter .sheet{animation:pop .22s cubic-bezier(.2,.9,.3,1.2)}
.sheet .hd{display:flex;align-items:center;gap:12px}
.sh-only{display:none}.sheet.cols .sh-only{display:block}
.sheet{position:relative}
.sh-x{all:unset;cursor:pointer;flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:var(--muted);background:rgba(255,255,255,.08);margin-left:4px}
.sh-x:hover{color:#fff;background:rgba(255,255,255,.16)}.sh-x ha-icon{--mdc-icon-size:22px}
/* landscape screens: wider sheets, in two columns when there is a main control and more */
@media (min-width:900px) and (min-aspect-ratio:4/3){
  .ov .sheet{width:min(460px,calc(100vw - 48px))}
  .ov .sheet.wide{width:min(640px,calc(100vw - 48px))}
  .ov .sheet.cols{width:min(1120px,calc(100vw - 64px));max-height:calc(100vh - 40px);display:grid;grid-template-columns:minmax(330px,.85fr) minmax(0,1.15fr);grid-template-rows:auto minmax(0,1fr);column-gap:28px;overflow:hidden}
  .sheet.cols>.hd{grid-column:1/-1;padding-bottom:6px}
  .sh-main,.sh-side{min-height:0;overflow:auto;scrollbar-width:thin;padding:0 4px 4px}
  .sheet.cols .sh-side>.sub:first-child,.sheet.cols .sh-side>.wx-alert:first-child,.sheet.cols .sh-side>.vac-folds:first-child{margin-top:12px}
  .sheet.cols .ring{margin-top:18px}
  .sheet.cols .vslider{height:260px}
  .sheet.cols .row.presets{flex-wrap:wrap;overflow:visible}
  .sheet.cols .sh-side>.sub:first-child{margin-top:12px}
  .sheet.cols .sh-side>.row:first-of-type{justify-content:flex-start}
  .sheet.cols .sh-side .vac-map{margin-top:12px;max-height:300px}
  .ov .sheet.cols-sm{width:min(860px,calc(100vw - 64px))}
  .sheet.cols .sh-side .swatches{justify-content:flex-start;flex-wrap:wrap}
  .sheet.cols .sh-side .attrs{margin-top:12px}
  .sheet.cols .sh-side>.row{justify-content:flex-start}
  .sheet.cols .sh-main>.vslider:first-child{margin-top:18px}
  .sheet.wide1 .dv-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}
  .sheet.wide1 .dv-tgrid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
  .sheet.wide1 .row.presets{flex-wrap:wrap;overflow:visible}
}
.sheet .hd .ic{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--acc,rgba(255,255,255,.15));color:var(--ink)}
.sheet .hd .nm{font-size:20px;font-weight:500;flex:1}
.sheet .hd .st{font-size:14px;color:var(--muted)}
.vslider{position:relative;width:124px;height:300px;margin:26px auto 10px;border-radius:38px;background:rgba(255,255,255,.14);overflow:hidden;cursor:ns-resize;touch-action:none}
.vslider .fill{position:absolute;left:0;right:0;bottom:0;background:var(--cream)}
.vslider .lbl{position:absolute;left:0;right:0;bottom:16px;text-align:center;font-weight:600;font-family:var(--display);font-size:18px;color:var(--ink)}
.row{display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap}
.swatches{display:flex;gap:10px;justify-content:center;margin-top:14px}
/* compact sheet: lights and TVs, one narrow column */
.ov .sheet.ck{width:min(400px,calc(100vw - 32px));padding:18px;display:flex;flex-direction:column;gap:12px}
.sheet.ck .hd{gap:10px}.sheet.ck .hd .ic{width:44px;height:44px}.sheet.ck .hd .ic.off{background:rgba(255,255,255,.14);color:#fff}
.sheet.ck .hd .nm{font-size:19px}.sheet.ck .hd .st{font-size:13px}.sheet.ck .sh-x{width:36px;height:36px;flex:none}
.sheet.ck .sub{margin-top:4px}
.ck-bar.hslider{height:58px;margin:0;border-radius:18px}
.ck-bar.hslider .ck-bl,.ck-bar.hslider .lbl{position:absolute;top:50%;transform:translateY(-50%);color:#fff;mix-blend-mode:difference;font-weight:700;font-size:16px;font-family:var(--display);pointer-events:none}
.ck-bar.hslider .ck-bl{left:16px;display:flex;align-items:center;gap:10px}.ck-bar .ck-bl ha-icon{--mdc-icon-size:20px}.ck-bar.hslider .lbl{left:auto;right:18px}
.ck-sws{display:flex;justify-content:space-between;align-items:center;padding:2px 2px}
.ck-sws .sw{width:34px;height:34px;border:none;flex:none}.ck-sws .sw.on{box-shadow:0 0 0 3px rgb(30,24,36),0 0 0 5px #fff}
.sw-pick{position:relative;display:grid;place-items:center;background:conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red)!important;color:#fff;overflow:hidden}
.sw-pick.on{background:var(--cur)!important}
.sw-pick ha-icon{--mdc-icon-size:16px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}
.sw-pick input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0}
.ck-box{border-radius:20px;background:rgba(255,255,255,.07)}
.ck-rd{display:flex;align-items:center;gap:12px;padding:12px 16px;font-size:15px}.ck-rd+.ck-rd{border-top:1px solid rgba(255,255,255,.08)}
.ck-rd ha-icon{--mdc-icon-size:18px;opacity:.7}.ck-rd span{flex:1;color:var(--muted);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ck-rd b{font-weight:600}
.ck-np{display:grid;grid-template-columns:56px 1fr;gap:12px;align-items:center;padding:12px}
.ck-art{width:56px;height:56px;border-radius:12px;object-fit:cover;background:rgba(255,255,255,.1);display:grid;place-items:center}
.ck-npt{min-width:0}.ck-npt b{display:block;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ck-npt small{color:var(--muted);font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ck-prog{grid-column:1/-1;height:4px;border-radius:4px;background:rgba(255,255,255,.15)}.ck-prog i{display:block;height:100%;background:#fff;border-radius:4px}
.ck-tr{display:flex;justify-content:center;align-items:center;gap:22px}.ck-tr .round{width:48px;height:48px}.ck-tr .round.big{width:58px;height:58px;background:var(--cream);color:var(--ink)}
.ck-lbl{font-size:11px;font-weight:700;letter-spacing:.12em;color:var(--muted);text-transform:uppercase;margin:2px 4px -4px}
.ck-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -18px;padding:0 18px}.ck-chips::-webkit-scrollbar{display:none}.ck-chips .pill{flex:none}
.ck-tg{all:unset;cursor:pointer;box-sizing:border-box;border-radius:22px;padding:14px 16px 14px 18px;display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.1);color:#fff;transition:background .25s,transform .12s}
.ck-tg:active{transform:scale(.98)}.ck-tg>ha-icon{--mdc-icon-size:26px}.ck-tg span{flex:1}.ck-tg b{display:block;font-size:17px}.ck-tg small{opacity:.7;font-size:13px}
.ck-tg i{width:40px;height:40px;border-radius:50%;border:2px solid rgba(255,255,255,.3);display:grid;place-items:center}.ck-tg i ha-icon{--mdc-icon-size:22px}
.ck-tg.on{background:var(--acc);color:var(--ink)}.ck-tg.on i{border-color:rgba(0,0,0,.25)}

.sw{width:32px;height:32px;border-radius:50%;cursor:pointer;border:2px solid rgba(255,255,255,.4)}
.ring{width:230px;height:230px;margin:22px auto 6px;border-radius:50%;display:grid;place-items:center;position:relative}
.ring .tgt{font-size:56px;font-weight:300;letter-spacing:-.03em}
.ring .cur{font-size:14px;color:var(--muted);text-align:center}
.round{all:unset;cursor:pointer;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.14);font-size:26px}
.attrs{margin-top:14px;font-size:13px;color:var(--muted);display:grid;grid-template-columns:auto 1fr;gap:6px 14px}
.attrs b{color:#fff;font-weight:500;text-align:right;overflow:hidden;text-overflow:ellipsis}
.more{display:flex;justify-content:center;margin-top:18px}
.more button{all:unset;cursor:pointer;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:var(--muted);background:rgba(255,255,255,.08)}
.more button:hover{color:#fff;background:rgba(255,255,255,.16)}
.more ha-icon{--mdc-icon-size:20px}
.ring.sm{width:180px;height:180px;margin-top:16px}.ring.sm .tgt{font-size:44px}.ring.sm .cur{font-size:12px;max-width:130px;margin:0 auto}
.ring .tgt.rng{font-size:38px}.ring.sm .tgt.rng{font-size:30px}
.ring .act{font-size:13px;font-weight:600;letter-spacing:.04em;margin-top:2px}
.tset{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px}
.tset span{width:78px;color:var(--muted);font-size:14px}
.tset b{width:58px;text-align:center;font-size:20px;font-weight:500}
.tset .round{width:46px;height:46px;font-size:22px}
.themes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.themes .th{height:64px;border-radius:18px;cursor:pointer;display:flex;align-items:flex-end;padding:8px 10px;font-size:12px;font-weight:600;border:2px solid transparent}
.themes .th.act{border-color:#fff}
.list{margin-top:12px;display:flex;flex-direction:column;gap:6px;max-height:36vh;overflow:auto}
.list .it{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 12px;border-radius:16px;background:rgba(255,255,255,.06);font-size:15px}
.list .it span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.list .it small{color:var(--muted)}
.list .pill{height:36px;font-size:14px;padding:0 14px}
.sub{font-size:12px;font-weight:600;color:var(--muted);margin:22px 2px 0;text-transform:uppercase;letter-spacing:.18em}
.set{padding:40px 0 60px}
.vin-r{animation:vinr .32s cubic-bezier(.2,.8,.2,1)}.vin-l{animation:vinl .32s cubic-bezier(.2,.8,.2,1)}
@keyframes vinr{from{transform:translateX(90px);opacity:0}to{transform:none;opacity:1}}@keyframes vinl{from{transform:translateX(-90px);opacity:0}to{transform:none;opacity:1}}
.set-hd{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap}
/* the header with "Save changes" and ✕ stays on top while the settings scroll */
.set-hd{position:sticky;top:0;z-index:8;margin:0 -20px;padding:12px 20px 14px;border-radius:0 0 28px 28px;background:linear-gradient(180deg,var(--glass-strong) 70%,transparent);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.set-hd .t{font-family:var(--display);font-size:clamp(38px,5vw,54px);font-weight:400;letter-spacing:-.02em;margin-top:10px;line-height:1}
.set-hd .s{color:var(--muted);font-size:17px;margin-top:10px}
.set-hd .actions{align-items:center}
.pill.dim{opacity:.55;cursor:default}
.set-body{display:grid;grid-template-columns:270px minmax(0,1fr);gap:40px;margin-top:40px;align-items:start}
.set-nav{display:flex;flex-direction:column;gap:6px;position:sticky;top:150px}
.set-nav button{all:unset;cursor:pointer;display:flex;align-items:center;gap:14px;height:58px;padding:0 14px;border-radius:18px;font-size:18px;font-weight:500;color:rgba(255,255,255,.85);transition:background .2s}
.set-nav button:hover{background:rgba(255,255,255,.06)}
.set-nav button.act{background:rgba(255,255,255,.9);color:var(--ink)}
.set-nav .ni{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi)}
.set-nav button.act .ni{background:rgba(42,34,31,.08)}
.set-nav ha-icon{--mdc-icon-size:20px}
.set-main{display:flex;flex-direction:column;gap:22px;min-width:0}
.panel{border-radius:32px;padding:28px}
.panel h3{font-family:var(--display);font-size:23px;font-weight:500;margin:26px 0 4px}
.panel p{color:var(--muted);font-size:16px;margin:0 0 16px}
.preview{display:flex;justify-content:center;gap:22px;padding:10px 0 8px;flex-wrap:wrap}
.pv{width:210px;min-height:230px;flex:none;cursor:default}
.pv .ri{background:var(--amber)!important;color:var(--ink)}
.pv.off .ri{background:var(--glass-hi)!important;color:#fff}
.pv-badge{position:absolute;top:-12px;right:-12px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--amber);color:var(--ink);font-weight:700;font-size:15px;border:3px solid rgba(255,255,255,.25)}
.pv-bar{height:34px;border-radius:17px;background:rgba(42,34,31,.08);margin-top:14px;overflow:hidden}
.pv-bar i{display:block;width:75%;height:100%;border-radius:17px;background:var(--amber)}
.swr{display:flex;flex-wrap:wrap;gap:14px}
.swc{width:56px;height:56px;border-radius:50%;cursor:pointer;border:3px solid rgba(255,255,255,.18);position:relative;transition:transform .12s}
.swc:hover{transform:scale(1.06)}
.swc.act{border-color:#fff}
.swc.act::after{content:"";position:absolute;left:50%;top:50%;width:14px;height:8px;border-left:2.5px solid #2a221f;border-bottom:2.5px solid #2a221f;transform:translate(-50%,-65%) rotate(-45deg)}
.bgs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px}
.bgc{cursor:pointer;border-radius:24px;padding:10px;border:3px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05)}
.bgc div{height:110px;border-radius:16px}
.bgc span{display:block;font-weight:600;margin:10px 4px 2px}
.bgc.act{border-color:#fff;background:rgba(255,255,255,.14)}
.opts{display:flex;flex-direction:column;gap:4px}
.opt{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 4px;border-bottom:1px solid var(--line)}
.opt:last-child{border-bottom:0}
.opt b{display:block;font-size:17px;font-weight:600}
.opt small{display:block;color:var(--muted);font-size:14px;margin-top:2px}
.tg{width:58px;height:34px;border-radius:17px;background:rgba(255,255,255,.18);position:relative;cursor:pointer;flex:none;transition:background .2s}
.tg i{position:absolute;top:3px;left:3px;width:28px;height:28px;border-radius:50%;background:#fff;transition:transform .2s;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.tg.on{background:var(--amber)}
.tg.on i{transform:translateX(24px)}
.list.big{max-height:none}
.list.big .it{padding:10px 12px;gap:12px;font-size:16px}
.ri.sm{width:40px;height:40px}.ri.sm ha-icon{--mdc-icon-size:20px}
.mini{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi)}
.mini[disabled]{opacity:.3;cursor:default}
.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin-top:14px}
.facts div{padding:16px;border-radius:20px;background:rgba(255,255,255,.06)}
.facts small{display:block;color:var(--muted);font-size:13px}
.facts b{display:block;font-family:var(--display);font-size:24px;font-weight:500;margin-top:4px}
a.pill{color:inherit;text-decoration:none}
.toast{position:fixed;left:50%;bottom:calc(30px + var(--p3-fsab));transform:translateX(-50%);z-index:20;background:var(--cream);color:var(--ink);font-weight:600;padding:14px 22px;border-radius:999px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:pop .2s}
.wpill{cursor:pointer}
.hero .right{display:flex;gap:12px;align-items:center}
.sheet.wide{width:min(560px,calc(100vw - 32px))}
.fhs{display:flex;gap:10px;overflow-x:auto;padding:10px 2px 4px;scrollbar-width:none}
.fhs::-webkit-scrollbar{display:none}
.fh{flex:none;width:68px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border-radius:18px;background:rgba(255,255,255,.06)}
.fh small{font-size:12px;color:var(--muted)}
.fh b{font-family:var(--display);font-weight:500;font-size:18px}
.pp{color:#7cc4ff!important}
.fds{display:flex;flex-direction:column;margin-top:8px}
.fday{display:grid;grid-template-columns:52px 26px 44px 36px minmax(60px,1fr) 38px;align-items:center;gap:10px;padding:11px 4px;border-bottom:1px solid var(--line);font-size:16px}
.fday:last-child{border-bottom:0}

.fday b{font-family:var(--display);font-weight:500;text-align:right}
.fday small{color:var(--muted);text-align:right}
.opt.col{flex-direction:column;align-items:stretch}
.seg{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.seg .pill{height:40px;font-size:15px;padding:0 16px}
.seg.sm{margin:0;gap:4px;flex-wrap:nowrap}
.mini.on{background:var(--cream);color:var(--ink);font-weight:700}
.mini{font-size:13px;font-weight:600}
/* edit mode */
.edhint{color:var(--muted);font-size:15px;margin-top:10px}
.editing .rc[data-key],.editing .tile[data-key]{animation:wob .35s ease-in-out infinite alternate;cursor:grab;touch-action:none}
.editing .rc[data-key]:nth-child(2n),.editing .tile[data-key]:nth-child(2n){animation-delay:-.17s}
@keyframes wob{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}
.dragging{animation:none!important;transform:scale(1.04)!important;z-index:3;box-shadow:0 24px 50px rgba(0,0,0,.45)!important;cursor:grabbing!important}
.ed-x{all:unset;position:absolute;left:-10px;top:-10px;z-index:2;width:32px;height:32px;border-radius:50%;background:#ff453a;color:#fff;display:grid;place-items:center;font-size:22px;font-weight:700;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35)}
.ed-big{all:unset;position:absolute;right:-10px;bottom:-10px;z-index:2;width:34px;height:34px;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35)}
.ed-big ha-icon{--mdc-icon-size:18px}
.edbar{position:fixed;right:22px;bottom:calc(22px + var(--p3-fsab));z-index:6;display:flex;gap:10px}
.edbar .pill{height:52px;padding:0 24px;font-size:17px;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.rc.add,.tile.add{border:2px dashed rgba(255,255,255,.3);background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--muted);cursor:pointer;font-weight:600}
.rc.add ha-icon,.tile.add ha-icon{--mdc-icon-size:30px;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--glass-hi);color:#fff}
.rc.big{grid-column:span 2}
.quick{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.qk{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;height:36px;padding:0 12px;border-radius:999px;background:rgba(42,34,31,.07);font-size:14px;font-weight:600;max-width:100%}
.rc.glass .qk{background:var(--glass-hi)}
.qk span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px}
.qk ha-icon{--mdc-icon-size:18px}
.qk.on ha-icon{color:var(--amber)}
.rc.on .qk.on{background:var(--amber);color:var(--ink)}
.rc.on .qk.on ha-icon{color:var(--ink)}
/* list layout */
.as-list .grid{grid-template-columns:1fr;gap:10px}
.as-list .rc{min-height:0;flex-direction:row;align-items:center;gap:16px;padding:14px 18px;border-radius:22px}
.as-list .rc .row1{display:contents}
.as-list .rc .ri{order:0}
.as-list .rc .foot{order:1;margin:0;flex:1;display:flex;align-items:center;gap:18px;min-width:0}
.as-list .rc .foot .nm{font-size:19px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.as-list .rc .foot .meta{margin:0;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.as-list .rc .dots{margin:0}
.as-list .rc .pw{order:2;width:52px;height:52px}
.as-list .rc .quick{order:3;margin:0}
.as-list .rc.big{grid-column:auto}
.as-list .rc .eyebrow{margin:0!important;padding:0!important;flex:none!important}
.as-list .rc .big-num,.as-list .rc .big-txt{font-size:24px}
.as-list .rc.media{flex-wrap:wrap}
.as-list .tiles{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}
.as-list .tile{min-height:0;flex-direction:row;align-items:center;gap:14px;padding:12px 16px;border-radius:20px}
.as-list .tile .row1{display:contents}
.as-list .tile .ic{order:0;flex:none}
.as-list .tile .tx{order:1;flex:1;min-width:0}
.as-list .tile .nm{margin-top:0;-webkit-line-clamp:1}
.as-list .tile .pw{order:2;width:46px;height:46px}
.as-list .tile.big{grid-column:auto}
.as-list .tile.sensor .val{font-size:22px;margin-top:0}
/* screensaver */
.saver{position:fixed;inset:0;z-index:30;background:radial-gradient(80% 70% at 50% 40%,#22121f,#050305);display:grid;place-items:center;cursor:pointer}
.saver.enter{animation:fade .6s}
.sv-in{text-align:center;animation:drift 60s ease-in-out infinite alternate}
@keyframes drift{0%{transform:translate(-4vw,-3vh)}50%{transform:translate(3vw,2vh)}100%{transform:translate(-2vw,4vh)}}
.sv-clock{font-size:clamp(90px,18vw,220px);font-weight:200;margin:0;color:rgba(255,255,255,.92)}
.sv-date{font-size:clamp(18px,2.4vw,28px);color:rgba(255,255,255,.6);margin-top:6px}
.sv-meta{display:flex;gap:26px;justify-content:center;margin-top:26px;color:rgba(255,255,255,.55);font-size:18px;flex-wrap:wrap}
.sv-meta span{display:flex;align-items:center;gap:8px}
.search{all:unset;box-sizing:border-box;width:100%;height:48px;padding:0 18px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid var(--line);font-size:16px;color:#fff}
.search::placeholder{color:var(--muted)}
.it.off{opacity:.55}
.it ha-icon{--mdc-icon-size:20px;flex:none}
.tag{font-style:normal;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--muted);white-space:nowrap}
.tag.pri{background:color-mix(in srgb,var(--amber) 30%,transparent);color:#fff}
.opt.dis{opacity:.5;pointer-events:none}
:host(:fullscreen),:host-context(:fullscreen){min-height:100vh}
.dv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;margin-top:10px}
.dv-r{display:flex;flex-direction:column;gap:2px;padding:12px;border-radius:16px;background:rgba(255,255,255,.07);min-width:0}
.dv-rv{display:flex;align-items:center;gap:6px;min-width:0}
.dv-r ha-icon{--mdc-icon-size:18px;color:var(--amber);flex:none}
.dv-r b{font-family:var(--display);font-weight:500;font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dv-r small{color:var(--muted);font-size:12px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.dv-list{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.dv-c{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);font-size:15px}
.dv-c>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dv-c small{color:var(--muted)}
.dv-c ha-icon{--mdc-icon-size:20px;flex:none}
.dv-c.col{flex-direction:column;align-items:stretch}
.dv-h{display:flex;align-items:center;gap:10px}
.dv-c .seg{margin-top:6px}
.dv-c .seg .pill{height:34px;font-size:14px;padding:0 14px}
.dv-v{font-variant-numeric:tabular-nums;min-width:48px;text-align:center;font-weight:600}
.hslider{position:relative;height:52px;margin:18px 0 4px;border-radius:26px;background:rgba(255,255,255,.14);overflow:hidden;cursor:ew-resize;touch-action:none}
.hslider .fill{position:absolute;left:0;top:0;bottom:0;background:var(--cream)}
.hslider .lbl{position:absolute;left:18px;top:50%;transform:translateY(-50%);font-weight:600;font-family:var(--display);font-size:17px;color:var(--ink);mix-blend-mode:normal}
.row.presets{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;scrollbar-width:none;margin-top:12px}
.row.presets::-webkit-scrollbar{display:none}
.row.presets .pill{flex:none;height:40px;font-size:15px}
.dv-tgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
.dv-t{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.07);font-size:14px;font-weight:600;min-width:0;transition:background .2s,color .2s}
.dv-t span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dv-t ha-icon{--mdc-icon-size:19px;flex:none}
.dv-t.on{background:var(--cream);color:var(--ink)}
.dv-t.on ha-icon{color:var(--ink)}
.dv-sel{padding:8px 10px 8px 12px;text-align:left}
.dv-sv{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}
.dv-sv small{font-size:11px;font-weight:500;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dv-sv b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dv-sel .chev{--mdc-icon-size:18px;color:var(--muted);transition:transform .25s}
.dv-sel.open{background:rgba(255,255,255,.14)}.dv-sel.open .chev{transform:rotate(180deg)}
.dv-opts{grid-column:1/-1;padding:2px 2px 4px}.dv-opts.enter{animation:pop .2s}
.dv-opts .row.presets{margin-top:0}
.dv-opts .pill{height:36px;font-size:14px;padding:0 14px}
.sheet.dev .sub{margin-top:16px}
@media (max-width:720px){
  .ov.dev{place-items:end center}
  .sheet.dev{width:100vw;max-width:none;max-height:92vh;border-radius:28px 28px 0 0;padding:16px 16px 22px;border-bottom:0}
  .ov.enter .sheet.dev{animation:up .26s cubic-bezier(.2,.9,.3,1)}
  .sheet.dev .hd .ic{width:40px;height:40px}.sheet.dev .hd .nm{font-size:18px}.sheet.dev .hd .pill{height:40px;padding:0 16px;font-size:15px}
  .sheet.dev .dv-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .sheet.dev .dv-r{padding:9px 10px;border-radius:14px}.sheet.dev .dv-r b{font-size:15px}.sheet.dev .dv-r ha-icon{--mdc-icon-size:15px}
  .sheet.dev .dv-r small{font-size:11px}
  .sheet.dev .hslider{height:46px;margin-top:14px}
  .sheet.dev .more{margin-top:12px}

  .tag{display:none}

  .rc.big{grid-column:span 2}.edbar{right:12px;bottom:calc(14px + var(--p3-fsab))}.edbar .pill{height:46px;padding:0 18px}
  .as-list .rc .foot{flex-direction:column;align-items:flex-start;gap:2px}.as-list .rc .dots{display:none}.as-list .tiles{grid-template-columns:1fr}
  .fday{grid-template-columns:44px 24px 40px 32px minmax(40px,1fr) 34px;gap:8px;font-size:14px}.stage{height:58vh;min-height:340px;border-radius:24px;margin-bottom:20px}.hint3{display:none}

  .set{padding-top:20px}.set-body{grid-template-columns:1fr;gap:18px;margin-top:22px}
  .set-nav{flex-direction:row;overflow-x:auto;position:static;scrollbar-width:none}.set-nav::-webkit-scrollbar{display:none}
  .set-nav button{height:46px;font-size:15px;flex:none;padding:0 14px 0 8px}.set-nav .ni{width:30px;height:30px}
  .panel{padding:20px;border-radius:26px}.swc{width:44px;height:44px}.pv{width:160px;min-height:190px}.bgs{grid-template-columns:1fr 1fr}

  .wrap{padding:0 16px calc(var(--dock-space,94px) + 12px)}.top{padding-top:20px}.statusrow{margin-top:24px}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.rc{min-height:190px;padding:16px;border-radius:24px}
  .rc .nm{font-size:18px}.rc .meta{font-size:14px}.ri{width:44px;height:44px}.pw{width:50px;height:50px}
  .tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tile{min-height:150px;padding:14px}.tile .nm{font-size:16px}.tile .pw{width:44px;height:44px}
  .wpill{height:48px;padding:0 16px}.wpill b{font-size:22px}.wpill span{display:none}.av,.iconbtn{width:46px;height:46px}
  .dock button{padding:0 16px;height:46px}.dock button span{display:none}.big-num{font-size:38px}.big-txt{font-size:24px}
}
/* tablets in landscape (short screens): denser cards, so three rows of rooms or devices fit above the dock */
@media (min-width:721px) and (max-height:920px){
  .hero{padding-top:18px}.hero .t{font-size:40px}.hero .s{font-size:15px;margin-top:4px}.top{padding-top:22px}
  .grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:16px}
  .rc{min-height:clamp(116px,calc((100vh - 226px) / 3),250px);padding:16px;border-radius:24px}
  .ri{width:42px;height:42px}.ri ha-icon{--mdc-icon-size:22px}.pw{width:50px;height:50px}.pw ha-icon{--mdc-icon-size:24px}
  .rc .nm{font-size:19px}.rc .meta{font-size:14px;margin-top:2px}.dots{margin-top:8px;min-height:14px}.dots .tmp{font-size:14px}
  .tiles{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px;margin-top:12px}
  .tile{min-height:clamp(112px,calc((100vh - 352px) / 3),170px);padding:14px;border-radius:22px}
  .tile .ic{width:42px;height:42px}.tile .ic ha-icon{--mdc-icon-size:22px}.tile .pw{width:46px;height:46px}.tile .pw ha-icon{--mdc-icon-size:22px}
  .tile .nm{font-size:17px;margin-top:8px}.tile .st{font-size:14px}
  .tile.sensor .val{font-size:24px;margin-top:0;line-height:1.15}.tile.sensor .nm{margin-top:6px}.tile .ex{margin-top:2px}
}
@media (min-width:721px) and (max-height:920px){.secs>.sec>h2{margin-top:14px;letter-spacing:.14em}.secs>.sec>.tiles{margin-top:8px}}
/* a room on a wide screen: the back button sits beside the title instead of on a row of its own */
/* a room: the home screen's look; header with status and lights, category chips, one grid of cards */
.rhead{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:32px;padding-top:26px}
.rtitle .t{font-family:var(--display);font-size:clamp(40px,4.4vw,60px);font-weight:400;letter-spacing:-.02em;line-height:1.02;margin-top:6px}
.rstat{min-width:0;border-left:1px solid var(--line);padding-left:28px}
.rstat .status{font-size:clamp(22px,2.3vw,30px);margin-top:0}.rstat .onchips{margin-top:6px}.rstat .oc{height:26px;font-size:12px}
.rhead .right{display:flex;align-items:center;gap:10px;flex-wrap:nowrap}
.rchips{display:flex;gap:10px;align-items:center;overflow-x:auto;scrollbar-width:none;margin-top:18px;padding-bottom:2px}
.rchips::-webkit-scrollbar{display:none}
.rchips .pill{flex:none;height:42px;font-size:15px}.rchips .pill small{opacity:.6;font-weight:600;margin-left:2px}
.rchips .scene{flex:none;height:42px;font-size:15px;padding:0 18px 0 14px}
.rsep{flex:none;width:1px;height:26px;background:var(--line);margin:0 4px}
.tiles.rgrid{grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px;margin-top:16px;grid-auto-rows:1fr}
.rgrid .tile{border-radius:var(--r);padding:18px;min-height:clamp(130px,calc((100vh - var(--dock-space,108px) - 236px) / 3),210px)}
.rgrid .tile .ic{width:46px;height:46px}
.rgrid .tile .nm{font-size:19px;margin-top:auto;padding-top:10px}
.rgrid .tile .tx{margin-top:auto}
@media (min-width:721px){.roomv>header{position:absolute;padding:0;margin-top:44px}.roomv>header .iconbtn{width:46px;height:46px}.roomv>.rhead{padding-left:62px}}
@media (min-width:721px) and (max-height:920px){
  .roomv>header{margin-top:26px}.rhead{padding-top:16px;gap:24px}.rtitle .t{font-size:44px}.rchips{margin-top:12px}.tiles.rgrid{gap:12px;margin-top:12px}
  .rgrid .tile{padding:14px 16px;min-height:clamp(118px,calc((100vh - var(--dock-space,100px) - 206px) / 3),200px)}
  .rgrid .tile .ic{width:40px;height:40px}.rgrid .tile .pw{width:44px;height:44px}.rgrid .tile .nm{font-size:17px}
  .rhead .pill{height:42px}
}
/* list layout: the room's cards as rows */
.as-list .tiles.rgrid{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));grid-auto-rows:auto;gap:10px}
.as-list .rgrid .tile{min-height:0;border-radius:20px;padding:12px 16px}
.as-list .rgrid .tile .nm{margin-top:0;padding-top:0}.as-list .rgrid .tile .tx{margin-top:0}
@media (max-width:720px){
  .rhead{grid-template-columns:1fr auto;gap:12px;padding-top:12px}.rstat{grid-column:1/-1;grid-row:2;border:0;padding:0}
  .rhead .right .pill{display:none}.tiles.rgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .rgrid .tile{min-height:150px}
}
/* the Home screen on a landscape tablet: clock, status, scenes and two rows of cards on one screen */
@media (min-width:721px) and (max-height:920px){
  .top{padding-top:14px}.clock{font-size:52px;margin-top:4px}.wpill{height:48px}.wpill b{font-size:22px}.av,.top .iconbtn{width:46px;height:46px}
  .statusrow{margin-top:12px}.status{font-size:28px;margin-top:4px}.statusrow .pill{height:42px}
  .hsc{margin-top:14px}.hsc .scenes{padding-top:8px}.hsc .scene{height:42px;padding:0 18px 0 16px;font-size:15px}
  .hgrid{grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;margin-top:14px}
  .hgrid .rc{min-height:clamp(116px,calc((100vh - 384px) / 2),210px)}
  .hgrid .big-num{font-size:36px}.hgrid .big-txt{font-size:22px}.hgrid .media .ttl{font-size:18px}.hgrid .media .ctl{gap:14px;margin-top:8px}.hgrid .media .ctl .pp{width:42px;height:42px}.hgrid .media .bar{margin-top:8px}
}
@media (min-width:721px) and (max-height:680px){
  .hero{padding-top:12px}.hero .t{font-size:34px}
  .rc{padding:12px 14px;border-radius:22px}.ri{width:36px;height:36px}.ri ha-icon{--mdc-icon-size:20px}.pw{width:42px;height:42px}.pw ha-icon{--mdc-icon-size:22px}
  .rc .nm{font-size:17px}.rc .meta{font-size:13px;margin-top:1px}.dots{margin-top:5px;min-height:10px}.dots i{width:8px;height:8px}
  .tile{padding:12px;min-height:clamp(96px,calc((100vh - 320px) / 3),170px)}.tile .ic{width:36px;height:36px}.tile .pw{width:40px;height:40px}.tile .nm{font-size:16px;margin-top:6px}.tile .st{font-size:13px}
}
/* ---------- home layouts ---------- */
.sdet{color:var(--muted);font-size:15px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* "Big clock": the home status sits beside a large clock */
.top.t1{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,470px);grid-template-areas:"clock stat side" "sc sc side";align-items:center;column-gap:36px;row-gap:0}
.t1 .tclock{grid-area:clock}.t1 .tstat{grid-area:stat}.t1 .tsc{grid-area:sc;min-width:0}
.t1 .tside{grid-area:side;align-self:start;display:flex;flex-direction:column;gap:12px;min-width:0}.t1 .tside .right{justify-content:flex-end}
.tdate{font-size:clamp(15px,1.4vw,18px);letter-spacing:.07em;color:rgba(255,255,255,.82)}
.t1 .clock{font-size:clamp(70px,7.8vw,116px);line-height:.95;margin-top:6px}
.t1 .tstat{min-width:0;border-left:1px solid var(--line);padding-left:32px}
.t1 .tstat .status{font-size:clamp(24px,2.5vw,32px);margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t1 .tstat .actions{margin-top:12px;flex-wrap:nowrap;gap:8px}.t1 .tstat .pill{padding:0 13px;font-size:14px;white-space:nowrap;flex:none;gap:6px}.t1 .tstat .pill ha-icon{--mdc-icon-size:18px}
/* home weather card: now, the next hours, tomorrow */
.wxc{border-radius:24px;padding:14px 18px;cursor:pointer;display:flex;gap:16px;min-width:0}
.wxc ha-icon{--mdc-icon-size:22px}
.wx-now{display:flex;align-items:center;gap:12px;min-width:0}
.wx-now>ha-icon{--mdc-icon-size:44px;color:var(--amber);flex:none}
.wx-t{display:flex;flex-direction:column;min-width:0}
.wx-t b{font-family:var(--display);font-size:36px;font-weight:300;line-height:1}
.wx-t span{font-size:15px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wx-t small{color:var(--muted);font-size:13px;margin-top:2px;white-space:nowrap}
.wx-hrs{display:flex;gap:4px;justify-content:space-between;min-width:0}
.wx-hrs>div{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:44px}
.wx-hrs small{color:var(--muted);font-size:12px}.wx-hrs b{font-size:15px;font-weight:600}
.wx-wait{color:var(--muted);font-size:13px;align-items:center}
.wxc .pp{display:flex;align-items:center;gap:1px;color:#64d2ff;font-size:11px}.wxc .pp ha-icon{--mdc-icon-size:12px}
.wx-tom{display:flex;flex-direction:column;gap:3px}
.wx-tom>small{color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.12em}
.wx-tl{display:flex;align-items:center;gap:8px}.wx-tl b{font-size:17px;font-weight:600}.wx-tl span{color:var(--muted);font-size:15px}
.wxc.wide{align-items:center;justify-content:space-between;gap:12px;padding:12px 16px}
.wxc.wide .wx-now{flex:none}.wxc.wide .wx-now>ha-icon{--mdc-icon-size:36px}.wxc.wide .wx-t b{font-size:30px}
.wxc.wide .wx-hrs{flex:1;padding:0 10px;gap:2px;border-left:1px solid var(--line);border-right:1px solid var(--line)}
.wxc.wide .wx-hrs>div{min-width:38px}.wxc.wide .wx-tom{flex:none}
.wxc.tall{flex-direction:column;gap:12px;margin-top:20px}
.wxc.tall .wx-hrs{padding:10px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.wxc.tall .wx-tom{flex-direction:row;align-items:center;justify-content:space-between}
/* IPMA warnings: a banner coloured by level */
.wx-alert{display:flex;align-items:flex-start;gap:10px;padding:8px 12px;border-radius:14px;background:color-mix(in srgb,var(--lv) 22%,transparent);border:1px solid color-mix(in srgb,var(--lv) 55%,transparent)}
.wx-alert>ha-icon{--mdc-icon-size:20px;color:var(--lv);flex:none;margin-top:1px}
.wx-alert b{display:block;font-size:14px;font-weight:600}.wx-alert small{display:block;font-size:12px;color:var(--muted)}
.wx-alert p{margin:8px 0 0;font-size:14px;line-height:1.4}
.wx-alert.full{margin-top:12px;padding:12px 14px}.wx-alert.full b{font-size:16px}
.wx-at{flex:1;min-width:0}.wx-alert:not(.full) .wx-at{display:flex;align-items:baseline;gap:8px;min-width:0}
.wx-alert:not(.full) .wx-at b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wx-alert:not(.full) .wx-at small{white-space:nowrap;flex:none}
.wx-more{flex:none;align-self:center;font-size:12px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--lv);color:#1d1406}
.wxc.tall .wx-alert{padding:6px 10px}.wxc.tall{gap:10px}.wxc.tall .wx-hrs{padding:8px 0}
.lv-yellow{--lv:#ffcc00}.lv-orange{--lv:#ff9500}.lv-red{--lv:#ff3b30}
.wxc.wide.has-alert{flex-wrap:wrap;row-gap:10px}.wxc.wide .wx-alert{flex-basis:100%}
.wx-alert{min-width:0;max-width:100%}.wxc.wide .wx-alert{order:5}
.wx-al{--mdc-icon-size:18px;color:var(--lv);margin-left:2px}
.wx-ok{display:flex;align-items:center;gap:8px;margin-top:14px;color:var(--muted);font-size:14px}.wx-ok ha-icon{--mdc-icon-size:18px;color:#30d158}
.wx-chips{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.wx-chips span{display:flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08);font-size:13px;color:var(--muted)}
.wx-chips span b{color:#fff}.wx-chips ha-icon{--mdc-icon-size:16px;color:var(--amber)}
/* "Two columns": clock, weather and what is on in a third; actions, scenes and cards in two thirds */
.hcols{display:grid;grid-template-columns:minmax(250px,1fr) 2fr;gap:36px;align-items:start;padding-top:26px}
.hleft{position:sticky;top:20px;min-width:0}
.hleft .clock{font-size:clamp(80px,8.6vw,128px);line-height:.95;margin-top:8px}
.hleft .tdate{font-size:clamp(15px,1.45vw,19px)}
.hwx{margin-top:18px}.hwx .wpill{display:inline-flex}
.hstat{margin-top:24px}.hstat .status{font-size:clamp(24px,2.5vw,32px);margin-top:6px}
.hon{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;color:var(--muted);font-size:16px}
.hon li{display:flex;align-items:center;gap:10px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hon ha-icon{--mdc-icon-size:20px;color:var(--amber);flex:none}
.hon .hmore{padding-left:30px}
.hpeople{margin-top:22px}
.hmain{min-width:0}
.hbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.hbar .sp{flex:1}.hbar .actions{display:flex;gap:10px}
.hmain .hsc{margin-top:14px}
.hcols .hgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:16px}
.hcols .hgrid .rc{min-height:clamp(120px,calc((100vh - 316px) / 3),230px);padding:16px}
.hcols .hgrid .rc .meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hcols .hgrid .big-num{font-size:32px}.hcols .hgrid .big-txt{font-size:20px}
.hcols .hgrid .media .ttl{font-size:16px}.hcols .hgrid .media .art{font-size:13px}.hcols .hgrid .media .bar{margin-top:6px}
.hcols .hgrid .media .ctl{gap:12px;margin-top:6px}.hcols .hgrid .media .ctl .pp{width:38px;height:38px}
@media (min-width:721px) and (max-height:920px){
  .t1 .pill,.hbar .pill{height:42px}
  .hcols{padding-top:14px;gap:28px}.hwx{margin-top:12px}.hstat{margin-top:16px}.hon{font-size:15px;gap:6px}
}
@media (min-width:721px) and (max-height:760px){
  .hcols .hgrid{gap:10px;margin-top:12px}.hcols .hgrid .rc{padding:12px 14px}.hmain .hsc{margin-top:8px}.hmain .hsc .scenes{padding-top:6px}
  .hcols .ri{width:38px;height:38px}.hcols .pw{width:44px;height:44px}
}
@media (max-width:720px){
  .top.t1{grid-template-columns:1fr;grid-template-areas:"side" "clock" "stat" "sc";gap:14px}.t1 .tstat{border:0;padding:0}.wxc.wide{flex-wrap:wrap}.wxc.wide .wx-hrs{order:3;flex-basis:100%;border:0;padding:8px 0 0}
  .hcols{grid-template-columns:1fr;gap:18px}.hleft{position:static}.hcols .hgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
/* home: sidebar layout (a full-height glass sidebar, the cards beside it) */
.hside{display:grid;grid-template-columns:clamp(290px,29vw,380px) minmax(0,1fr);gap:26px;align-items:start;padding-top:20px}
.sb{position:sticky;top:20px;height:calc(100vh - var(--dock-space,108px) - 34px);border-radius:32px;padding:22px 20px 16px;display:flex;flex-direction:column;gap:14px;min-width:0;overflow:hidden}
.sb .tdate{font-size:14px}.sb .clock{font-size:clamp(64px,6.4vw,88px);line-height:.92;margin-top:-6px}
.sb .wxc{background:rgba(255,255,255,.06);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:none;margin-top:0;padding:12px 14px;border-radius:22px;gap:8px}
.sb .wxc .wx-hrs{padding:6px 0}.sb .wxc .wx-hrs>div{min-width:0}
.sbst .status{font-size:22px;line-height:1.15}.sbst .sdet{font-size:14px;margin-top:4px}
.sbst .actions{margin-top:10px}.sbst .pill{height:40px;font-size:15px;padding:0 16px}
.sb>.sp{flex:1}
.sb .wx-alert{padding:7px 10px}.sb .wx-alert .wx-at{display:block}.sb .wx-alert .wx-at b{white-space:normal;font-size:13px;line-height:1.25}.sb .wx-alert .wx-at small{margin-top:1px}
.sbft{display:flex;align-items:center;gap:8px;padding-top:12px;border-top:1px solid var(--line)}.sbft .sp{flex:1}
.sbft .iconbtn{width:44px;height:44px}
.hside .hgrid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:0}
.hside .hmain>.hsc{margin-top:0}.hside .hmain>.hsc .scenes{padding:8px 0 14px}.hside .hmain>.hsc .scene{height:44px;padding:0 18px 0 16px;font-size:16px}
.hside.has-sc .hgrid .rc{min-height:clamp(110px,calc((100vh - var(--dock-space,108px) - 160px) / 3),230px)}
.hside .hgrid .rc{min-height:clamp(120px,calc((100vh - var(--dock-space,108px) - 76px) / 3),240px);padding:16px}
.hside .hgrid .rc .meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hside .hgrid .big-num{font-size:32px}.hside .hgrid .big-txt{font-size:20px}
.hside .hgrid .media .ttl{font-size:16px}.hside .hgrid .media .art{font-size:13px}.hside .hgrid .media .bar{margin-top:6px}
.hside .hgrid .media .ctl{gap:12px;margin-top:6px}.hside .hgrid .media .ctl .pp{width:38px;height:38px}
@media (min-width:721px) and (max-height:760px){
  .sb{padding:16px 16px 12px;gap:9px}.sb .clock{font-size:clamp(52px,5vw,66px)}.sb .wxc{padding:10px 12px}.sb .wxc .wx-hrs{padding:4px 0}
  .hside .hgrid{gap:10px}.hside .hgrid .rc{padding:12px 14px}.hside .ri{width:38px;height:38px}.hside .pw{width:44px;height:44px}
}
@media (max-width:1000px) and (min-width:721px){.hside .hgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:720px){
  .hside{grid-template-columns:1fr;gap:18px;margin-bottom:0}.sb{position:static;height:auto}  .hside .hgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.hside .hgrid .rc,.hside.has-sc .hgrid .rc{min-height:150px}
}
/* security: green when all is secure */
.secst{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 12px;border-radius:999px;font-weight:600;font-size:15px}
.secst ha-icon{--mdc-icon-size:22px}
.secst.ok{background:rgba(48,209,88,.18);color:#5fe08a}.secst.bad{background:rgba(255,159,10,.2);color:#ffb340}
.tile.secok.glass .ic{background:#30d158;color:#06210f}
/* climate card with direct control: ring, modes and − / + */
.tile.clx{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:18px;--clx-trk:rgba(255,255,255,.12);--clx-off:rgba(255,255,255,.3)}
.tile.clx.on{--clx-trk:rgba(42,34,31,.12)}
.clx-ring{position:relative;width:clamp(96px,10vw,128px);aspect-ratio:1;flex:none}
.clx-ring svg{width:100%;height:100%;transform:rotate(135deg);overflow:visible}
.clx-ring circle{fill:none;stroke-width:7;stroke-linecap:round;transition:stroke-dasharray .3s}
.clx-ring circle.trk{stroke:var(--clx-trk)}
.clx-t{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;grid-template-columns:auto auto;align-content:center}
.clx-t b{font-family:var(--display);font-weight:300;font-size:clamp(34px,3.4vw,44px);line-height:1;font-variant-numeric:tabular-nums}
.clx-t sup{font-size:18px;align-self:start;margin-top:2px}
.clx-t small{grid-column:1/-1;font-size:12px;color:var(--muted);margin-top:2px}
.clx-t.rng b{font-size:22px}.clx-t.long b{font-size:clamp(26px,2.6vw,34px)}
.clx-r{min-width:0;display:flex;flex-direction:column;gap:10px}
.clx-r .nm{margin:0;font-size:19px;-webkit-line-clamp:1}.clx-r .st{margin:-8px 0 0}
.clx-seg{display:flex;padding:3px;border-radius:999px;background:rgba(255,255,255,.1)}
.tile.clx.on .clx-seg{background:rgba(42,34,31,.08)}
.clx-seg button{all:unset;cursor:pointer;flex:1;text-align:center;height:34px;line-height:34px;border-radius:999px;font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}
.tile.clx.on .clx-seg button{color:var(--ink-soft)}
.clx-seg button.act{background:#fff;color:var(--ink)}
.tile.clx.on .clx-seg button.act{background:var(--ink);color:var(--cream)}
.clx-pm{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.clx-pm button{all:unset;cursor:pointer;height:38px;border-radius:999px;display:grid;place-items:center;font-size:22px;background:rgba(255,255,255,.12)}
.tile.clx.on .clx-pm button{background:rgba(42,34,31,.1);color:var(--ink)}
.clx-pm button:active,.clx-seg button:active{transform:scale(.96)}
.tiles.clim{grid-template-columns:repeat(auto-fill,minmax(400px,1fr))}.tiles.clim .tile.clx{grid-column:auto;min-height:170px}
.as-list .tile.clx{grid-column:span 1}
@media (min-width:721px) and (max-height:760px){.clx-r{gap:7px}.clx-seg button{height:30px;line-height:30px;font-size:13px}.clx-pm button{height:32px}.tile.clx{gap:14px}}
@media (max-width:720px){.tiles.clim{grid-template-columns:1fr}.tile.clx{grid-column:1/-1}}
/* room view: a wide vacuum card with quick commands */
/* cleaning a room: the robot's button on the room card and the bar in the room view */
.rc .pw.rb{align-self:center;margin:0 8px 0 auto;width:46px;height:46px}.rc .pw.rb ha-icon{--mdc-icon-size:22px}
.rc .pw.rb.busy{background:#30d158;color:#06210f}
.as-list .rc .pw.rb{margin:0}
.toast.say{width:max-content;bottom:calc(120px + var(--p3-fsab));text-align:center;max-width:calc(100vw - 80px)}
.rclean{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:16px;padding:12px 14px;border-radius:26px}
.rc-i{display:flex;align-items:center;gap:14px;flex:1 1 220px;min-width:0;cursor:pointer}
.rc-i .ic{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;background:#30d158;color:#06210f}.rc-i .ic ha-icon{--mdc-icon-size:22px}
.rc-i b{display:block;font-family:var(--display);font-size:17px;font-weight:500}.rc-i small{display:block;color:var(--muted);font-size:14px;margin-top:2px}
.rc-b{display:flex;flex-wrap:wrap;gap:10px}.rc-b .pill[disabled]{opacity:.5;pointer-events:none}
.cln-h{display:flex;justify-content:space-between;align-items:center;margin:20px 2px 10px;font-size:14px;font-weight:600;color:var(--muted)}
.cln-h button{all:unset;cursor:pointer;color:var(--fg,#fff);padding:6px 4px}
.cln-r{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.cln-r button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:54px;padding:8px 14px;border-radius:18px;background:rgba(255,255,255,.08);font-size:16px;font-weight:500}
.cln-r button span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cln-r ha-icon{--mdc-icon-size:22px;flex:none}.cln-r .ck{opacity:.45}
.cln-r button.on{background:var(--cream);color:var(--ink)}.cln-r .on .ck{opacity:1}
.cln-r button:active{transform:scale(.97)}
.cln button:focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.cln-m,.cln-go{display:flex;gap:10px}.cln-m{flex-wrap:wrap}.cln-m .pill{flex:1 1 auto;white-space:nowrap}.cln-go .pill{flex:1}.cln-m .pill,.cln-go .pill{justify-content:center;padding:0 12px}
@media (max-width:720px){.cln-m .pill{font-size:15px;gap:6px;padding:0 6px;white-space:nowrap}.cln-m ha-icon{--mdc-icon-size:18px}}
.cln-go{margin-top:22px}.cln-go .pill{height:54px}.cln-go .pill[disabled]{opacity:.5;pointer-events:none}
@media (max-width:720px){.rc-b{flex:1 1 100%}.rc-b .pill{flex:1 1 auto;justify-content:center;padding-left:10px;padding-right:10px}.rc .pw.rb{width:38px;height:38px;margin-right:6px}.rc .pw.rb ha-icon{--mdc-icon-size:20px}.rc .pw.rb+.pw{width:42px;height:42px}}
.tile.vacw{flex-direction:row;align-items:stretch;gap:16px}
.vw-l{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between}
.tile.vacw .ic{background:#30d158;color:#06210f}.tile.vacw.err .ic{background:#ff9f0a;color:#2a1500}
.tile.vacw .nm{margin-top:10px;-webkit-line-clamp:1}
.vw-err{display:flex;align-items:center;gap:5px;color:#ff9f0a;font-weight:600;font-size:14px;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.on .vw-err{color:#b25f00}.vw-err ha-icon{--mdc-icon-size:16px;flex:none}
.vw-meta{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px;color:var(--muted);margin-top:4px}
.tile.on .vw-meta{color:var(--ink-soft)}
.vw-meta span{display:inline-flex;align-items:center;gap:3px;white-space:nowrap}.vw-meta ha-icon{--mdc-icon-size:16px}
.vw-bar{height:6px;border-radius:9px;background:rgba(42,34,31,.12);margin-top:8px;overflow:hidden}.vw-bar i{display:block;height:100%;background:#30d158;border-radius:9px}
.vw-q{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:clamp(170px,17vw,220px);align-content:center;flex:none}
.vq{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:52px;padding:6px 4px;border-radius:18px;background:rgba(255,255,255,.12);font-size:13px;font-weight:600;text-align:center;line-height:1.15}
.vq span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vq ha-icon{--mdc-icon-size:22px}.vq:active{transform:scale(.95)}
.vq.main{background:#30d158;color:#06210f}
.tile.on .vq{background:rgba(42,34,31,.08);color:var(--ink)}.tile.on .vq.main{background:var(--ink);color:var(--cream)}
.editing .vq,.editing [data-lk]{pointer-events:none}
@media (max-width:720px){.tile.vacw{grid-column:1/-1;flex-direction:column}.vw-q{width:auto;grid-template-columns:repeat(4,1fr)}}
/* lock: only the icon (un)locks on the tile; a big lock button in its card */
.tile [data-lk]{width:54px;height:54px;cursor:pointer;transition:transform .12s}.tile [data-lk] ha-icon{--mdc-icon-size:26px}.tile [data-lk]:active{transform:scale(.92)}
.lockbig{all:unset;cursor:pointer;display:grid;place-items:center;width:150px;height:150px;border-radius:50%;margin:26px auto 8px;background:#ff9f0a;color:#2a1500;transition:transform .12s,background .25s}
.lockbig.ok{background:#30d158;color:#06210f}.lockbig ha-icon{--mdc-icon-size:64px}.lockbig:active{transform:scale(.95)}.lockbig[disabled]{opacity:.5;pointer-events:none}
.lockcap{text-align:center;color:var(--muted);font-size:14px}
/* camera card: last picture seen here (or the icon) and a play button; it never streams by itself */
.tile.camt{grid-column:span 2;overflow:hidden;background-color:rgba(0,0,0,.25)}
.camt-bg{position:absolute;inset:0;background-size:cover;background-position:center}
.camt-sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.1) 30%,rgba(0,0,0,.65))}
.tile.camt:not(.pic) .camt-sh{background:radial-gradient(120% 120% at 70% 20%,rgba(90,200,250,.18),transparent 60%)}
.tile.camt>.row1,.tile.camt>.tx,.tile.camt>.camt-play{position:relative}
.tile.camt .ic{background:#5ac8fa;color:#06202a}
.tile.camt.pic .nm,.tile.camt.pic .st{color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.5)}
.camt-play{position:absolute!important;left:50%;top:44%;transform:translate(-50%,-50%);width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.42);border:1px solid rgba(255,255,255,.3);color:#fff}
.camt-play ha-icon{--mdc-icon-size:30px}
@media (max-width:720px){.tile.camt{grid-column:1/-1}}
/* live camera window */
.camov .sheet.cam{width:min(1040px,calc(100vw - 48px));max-height:calc(100vh - 32px);display:grid;grid-template-columns:minmax(0,1fr) 240px;grid-template-rows:auto minmax(0,1fr);gap:16px 20px;overflow:hidden}
/* live video: no frosted glass (re-blurring the page under a playing video flickers on tablets) */
.camov{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(6,3,8,.86)}
.camov .sheet.cam{backdrop-filter:none;-webkit-backdrop-filter:none;background:var(--sheen),rgb(30,24,36)}
.sheet.cam>.hd{grid-column:1/-1}.sheet.cam .hd .ic{background:#5ac8fa;color:#06202a}
.sheet.cam .st{display:flex;align-items:center;gap:8px}
.live{display:inline-flex;align-items:center;gap:6px;background:#ff453a;color:#fff;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:3px 9px}
.live i{width:7px;height:7px;border-radius:50%;background:#fff;animation:blink 1.2s infinite}
@keyframes blink{50%{opacity:.25}}
.cam-v{position:relative;border-radius:22px;overflow:hidden;background:#000;aspect-ratio:4/3;max-height:calc(100vh - 150px);min-height:0;justify-self:stretch}
.cam-s{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1;display:block}
.cam-wait{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--muted);font-size:14px}
.cam-wait ha-icon{--mdc-icon-size:40px;animation:blink 1.6s infinite}
.cam-bar{position:absolute;right:12px;bottom:12px;z-index:2;font-size:13px}
.cam-bar span{display:inline-flex;align-items:center;gap:5px;background:rgba(0,0,0,.55);color:#fff;border-radius:999px;padding:5px 11px}
.cam-bar ha-icon{--mdc-icon-size:16px}.cam-bar b{font-weight:600}
.cam-side{display:flex;flex-direction:column;gap:12px;min-height:0;overflow:auto}
.cam-b{all:unset;cursor:pointer;border-radius:22px;padding:16px 12px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;background:rgba(255,255,255,.1);transition:transform .12s,background .2s}
.cam-b ha-icon{--mdc-icon-size:34px}.cam-b b{font-size:17px}.cam-b small{font-size:13px;opacity:.75}
.cam-b:active{transform:scale(.96)}.cam-b[disabled]{opacity:.45;pointer-events:none}
.cam-b.door{background:#ff9f0a;color:#2a1500}
.cam-b.door.arm{background:#fff;color:#2a1500;box-shadow:0 0 0 4px #ff9f0a}
.cam-b.door.ok{background:#30d158;color:#06210f;pointer-events:none}
.cam-note{margin-top:auto;font-size:13px;color:var(--muted);text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
.cam-edit{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08);color:var(--muted);font-size:13px;font-weight:600}.cam-edit ha-icon{--mdc-icon-size:16px}
.cam-pk-h{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.cam-pk{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.07);font-weight:600;font-size:15px}
.cam-pk.on{background:rgba(255,159,10,.22)}.cam-pk.on ha-icon{color:#ff9f0a}.cam-pk span{display:flex;flex-direction:column;min-width:0}.cam-pk small{font-weight:500;color:var(--muted);font-size:12px}
.cam-pk-ok{align-self:center;margin-top:6px}
.bell-ic{background:#ff9f0a!important;color:#2a1500!important;animation:bellwob 1.1s ease-in-out infinite}
.bellov.done .bell-ic{background:rgba(255,255,255,.15)!important;color:#fff!important;animation:none}
@keyframes bellwob{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(-14deg)}20%,40%{transform:rotate(14deg)}}
.bell-v{cursor:pointer}.bell-shot{object-fit:cover}
.bell-v::after{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(circle at 50% 50%,rgba(0,0,0,.05),rgba(0,0,0,.45))}
.bell-play{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;font-size:18px;text-shadow:0 1px 8px rgba(0,0,0,.6)}
.bell-play span{width:92px;height:92px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.22);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:2px solid rgba(255,255,255,.7);transition:transform .12s}
.bell-play ha-icon{--mdc-icon-size:48px}.bell-v:active .bell-play span{transform:scale(.94)}
.bell-when{left:12px;right:auto;z-index:3}
.bell-snap{transition:opacity .35s}.bell-new{opacity:0}
.bell-wait::before{content:"";position:absolute;left:12px;top:12px;z-index:3;width:18px;height:18px;border-radius:50%;border:2.5px solid rgba(255,255,255,.35);border-top-color:#fff;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}.bell-none{z-index:2;top:auto;bottom:16%}
.bellov.nocam .sheet.cam{width:min(460px,calc(100vw - 48px));grid-template-columns:1fr}
.bellov.nocam .cam-side{flex-direction:row;flex-wrap:wrap}.bellov.nocam .cam-b{flex:1 1 150px}
@media (max-width:720px),(orientation:portrait){.camov .sheet.cam{grid-template-columns:1fr;overflow:auto}.cam-side{flex-direction:row;flex-wrap:wrap}.cam-b{flex:1 1 140px}.cam-note{width:100%}}
.devinfo{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);margin:-4px 0 10px}.devinfo ha-icon{--mdc-icon-size:18px}
/* short landscape screens: the wide vacuum card keeps its four buttons inside the card */
@media (min-width:721px) and (max-height:760px){.vw-q{gap:6px}.vq{min-height:44px;padding:4px;font-size:12px}.vq ha-icon{--mdc-icon-size:19px}.tile.vacw .nm{margin-top:6px}}
/* forecast sheet: now, chips and warnings; hours as small cards and days with a range bar */
.fnow{display:flex;align-items:center;gap:14px;margin-top:6px}
.fnow>ha-icon{--mdc-icon-size:54px;color:var(--amber)}
.fnow>b{font-family:var(--display);font-weight:300;font-size:64px;line-height:1}
.fnow span{display:block;font-size:20px;font-weight:600}.fnow small{display:block;font-size:15px;color:var(--muted);margin-top:2px}
.fcst .wx-chips{margin-top:14px}.fcst .wx-chips span{font-size:14px;padding:7px 12px}
.fcst .sh-main .sub{margin-top:18px}
.fsrc{margin-top:18px;font-size:13px;color:var(--muted)}
.fcst .fh{width:72px;padding:12px 4px;border-radius:18px}
.fcst .fh ha-icon{--mdc-icon-size:24px}
.fcst .fday small{text-align:right}.fcst .fday>span{font-weight:600}
.frng{position:relative;height:6px;border-radius:999px;background:rgba(255,255,255,.1)}
.frng i{position:absolute;top:0;bottom:0;border-radius:999px}
.frng .fdot{width:10px;height:10px;top:-2px;margin-left:-5px;background:#fff;border:2px solid rgba(0,0,0,.35);box-sizing:border-box}
.fcst .fday b{text-align:left}
/* home: the date row (with the people when shown), what is on as chips, rows with a "+N" and the small menus */
.drow{display:flex;align-items:center;gap:12px;min-width:0}
.drow .people{flex:none}.drow .av{width:30px;height:30px;font-size:13px;margin-left:-8px;border-width:1.5px}.drow .av:first-child{margin-left:0}.drow .av i{width:9px;height:9px;border-width:1.5px}
.onchips{position:relative;display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;min-width:0}
.oc{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:30px;max-width:100%;padding:0 11px 0 8px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.06);font-size:13px;color:rgba(255,255,255,.88);white-space:nowrap}
.oc span{overflow:hidden;text-overflow:ellipsis}
.oc ha-icon{--mdc-icon-size:16px;color:var(--amber);flex:none}
.oc.fitmore{padding:0 11px;color:var(--muted);font-weight:600}
.oc:active,.scene.fitmore:active{transform:scale(.96)}
[data-fit]>[hidden]{display:none!important}
.scenes[data-fit]{position:relative;flex-wrap:wrap;overflow:visible}
.scene.fitmore{padding:0 20px;font-weight:700;justify-content:center}
.hgrid.fill>.rc{min-height:var(--rch)!important}
.cmore{all:unset;box-sizing:border-box;position:fixed;top:12px;right:6px;z-index:6;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:rgba(255,255,255,.62);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}
.cmore[hidden]{display:none}.cmore ha-icon{--mdc-icon-size:18px}.cmore:active{background:rgba(255,255,255,.16)}
.pmenu{position:fixed;z-index:12;min-width:220px;max-width:min(340px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;padding:8px;border-radius:22px;background:var(--sheen),var(--glass-strong);backdrop-filter:blur(30px) saturate(170%);-webkit-backdrop-filter:blur(30px) saturate(170%);border:1px solid rgba(255,255,255,.14);box-shadow:var(--edge),0 20px 50px -20px rgba(0,0,0,.7);animation:pop .16s}
.pm-h{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);padding:8px 12px 4px}
.pm-i{display:flex;align-items:center;gap:6px}
.pm-b{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:14px;font-size:15px;font-weight:500}
.pm-b:active{background:rgba(255,255,255,.1)}
.pm-b ha-icon{--mdc-icon-size:20px;color:var(--pmc,var(--muted));flex:none}
.pm-b span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pm-b small{display:block;font-size:12px;font-weight:400;color:var(--muted);margin-top:1px}
.pm-pw{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:34px;height:34px;margin-right:4px;border-radius:50%;display:grid;place-items:center;background:var(--cream);color:var(--ink)}.pm-pw ha-icon{--mdc-icon-size:18px}
/* the next days in the weather card, with a range bar */
.wx-days{display:grid;grid-template-columns:auto 20px auto auto minmax(24px,1fr) auto;align-items:center;gap:5px 8px;min-width:0;font-size:13px}
.wx-days>div{display:contents}.wx-days>div[hidden]{display:none}
.wx-days span{color:var(--muted);font-size:12px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.wx-days ha-icon{--mdc-icon-size:18px}
.wx-days small{color:var(--muted);text-align:right}.wx-days .pp{justify-content:flex-end}
.wx-days b{font-weight:600;text-align:right}
.wx-days .frng{display:block;height:5px}
.wxc.tall .wx-hrs{border-bottom:0;padding-bottom:0}
.wxc.tall .wx-days{padding-top:10px;border-top:1px solid var(--line)}
/* big clock home: a larger weather card, as tall as the status and scenes beside it */
.top.t1{grid-template-columns:auto minmax(0,1fr) minmax(0,540px);align-items:start}
.t1 .tside{align-self:stretch}
.wxc.big{flex:1;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:"now days" "hrs hrs" "al al";align-content:space-between;gap:10px 20px;padding:16px 18px;border-radius:26px}
.wxc.big .wx-now{grid-area:now}.wxc.big .wx-now>ha-icon{--mdc-icon-size:48px}.wxc.big .wx-t b{font-size:48px}
.wxc.big .wx-days{grid-area:days;align-content:center;gap:8px 8px;padding-left:18px;border-left:1px solid var(--line)}
.wxc.big .wx-days{grid-template-columns:auto 20px auto minmax(24px,1fr) auto}
.wxc.big .wx-hrs{grid-area:hrs;flex-direction:row;padding:10px 2px 0;border-top:1px solid var(--line)}
.wxc.big .wx-hrs>div{flex-direction:row;align-items:center;gap:6px;min-width:0}
.wxc.big .wx-hrs b{font-size:15px}
.wxc.big .wx-alert{grid-area:al}
.t1 .tsc .hsc{margin-top:16px}
/* classic home: the status on the clock's row */
.top.tcl{display:flex;align-items:flex-end;gap:28px;padding-top:22px}
.tcl .clst{flex:1;min-width:0;border-left:1px solid var(--line);padding-left:28px}
.tcl .right{align-self:flex-start}
.tcl~.hsc{margin-top:18px}
.hside .sbst .status{font-size:24px}
@media (min-width:721px) and (max-height:760px){
  .wxc.big{padding:12px 16px;gap:8px 18px}.wxc.big .wx-t b{font-size:42px}.wxc.big .wx-days{gap:6px 8px}
  .wx-days{row-gap:3px}.wxc.tall .wx-days{padding-top:8px}.hcols .wxc.tall{margin-top:14px}.hcols .hstat{margin-top:12px}
}
@media (max-width:720px){
  .top.t1{grid-template-columns:1fr}.wxc.big{grid-template-columns:1fr;grid-template-areas:"now" "days" "hrs" "al"}.wxc.big .wx-days{border:0;padding:0}
  .top.tcl{flex-wrap:wrap;gap:12px}.tcl .clst{flex-basis:100%;order:3;border:0;padding:0}
  .cmore{position:absolute;top:14px;right:12px}
  .wrap>.top:first-child,.wrap>.hcols:first-child,.wrap>.hside:first-child{margin-top:36px}
  .wxc.big .wx-hrs>div{flex-direction:column;gap:2px}
}


/* ---------- safe areas: the status bar / notch and the home indicator ----------
   Home Assistant pads its own pages but not a custom panel, so the panel keeps clear of them itself. Its variables
   come from the Companion app or, in a browser or an installed app, from env(); they are 0 where there is nothing. */
:host{--p3-sat:var(--safe-area-inset-top,env(safe-area-inset-top,0px));--p3-fsat:var(--p3-sat);--p3-fsab:var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px));--p3-fixtop:0px}
/* the panel measures (_insets) what is left to cover once Home Assistant has placed it, for the page (--p3-sat) and for
   what is fixed to the screen (--p3-fsat / --p3-fsab); the background reaches up under the status bar (--p3-fixtop) */
.wrap{padding-top:var(--p3-sat)}
.cmore{top:calc(12px + var(--p3-fsat))}
.bg{top:calc(-1 * var(--p3-fixtop))}

/* ---------- phones: one kind of window ----------
   Every window (device, light, weather, camera) is a card centred between the status bar and the home indicator, as
   wide as the screen allows, scrolling inside with its title and close button always in view. */
@media (max-width:720px){
  /* a compact top: no Home Assistant menu button (it is in ⋮), ⋮ on the date's line, smaller round buttons and dock */
  .cmore{position:absolute;top:calc(10px + var(--p3-sat));right:14px;width:38px;height:38px}
  .cmore ha-icon{--mdc-icon-size:20px}
  .wrap>.top:first-child,.wrap>.hcols:first-child,.wrap>.hside:first-child{margin-top:0}
  .wrap>.top:first-child,.wrap>.hcols:first-child>:first-child>.top:first-child,.wrap>.hside:first-child .top:first-child{padding-top:21px;padding-right:48px}
  header{padding-top:10px}.iconbtn,.roomv>header .iconbtn{width:38px;height:38px}.iconbtn ha-icon{--mdc-icon-size:20px}
  .roomv>header{margin-top:10px}
  /* the family's day, the agenda and the chores start with their title on ⋮'s line too, clear of it; a card that
     fills the width (an empty screen's note) starts below ⋮ */
  .wrap>.fd:first-child,.wrap>.cal:first-child,.wrap>.ch:first-child{margin-top:16px}
  .wrap>.fd:first-child>:first-child,.wrap>.cal:first-child>:first-child,.wrap>.ch:first-child>:first-child{padding-right:48px}
  .wrap>.panel:first-child{margin-top:58px}
  .dock{padding:5px;gap:2px}.dock button{height:40px;padding:0 14px}.dock ha-icon{--mdc-icon-size:20px}.dock .blob{top:5px;bottom:5px}
  .ov,.ov.dev{place-items:center;padding:calc(var(--p3-fsat) + 12px) 12px calc(var(--p3-fsab) + 12px);box-sizing:border-box}
  .ov .sheet,.ov .sheet.dev,.ov .sheet.wide,.ov .sheet.ck,.ov .sheet.cols,.ov .sheet.cam{width:min(460px,100%);max-width:none;
    max-height:calc(100vh - var(--p3-fsat) - var(--p3-fsab) - 24px);max-height:calc(100dvh - var(--p3-fsat) - var(--p3-fsab) - 24px);
    border-radius:28px;border-bottom:1px solid rgba(255,255,255,.14);padding:18px;overscroll-behavior:none}
  .ov.enter .sheet.dev{animation:pop .22s cubic-bezier(.2,.9,.3,1.2)}
  .ov .sheet>.hd{position:sticky;top:-18px;z-index:3;margin:-18px -18px 2px;padding:18px 18px 10px;gap:10px;
    background:var(--glass-strong);backdrop-filter:blur(30px) saturate(160%);-webkit-backdrop-filter:blur(30px) saturate(160%)}
  .ov .sheet>.hd .ic{width:40px;height:40px;flex:none}
  .ov .sheet>.hd .nm{font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ov .sheet>.hd .st{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ov .sheet>.hd .pill{flex:none;height:38px;padding:0 14px;font-size:15px}
  .ov .sheet>.hd .sh-x{width:38px;height:38px;margin-left:0}
  /* choices wrap onto more lines instead of running off the edge, cut mid-word */
  .sheet .row.presets{flex-wrap:wrap;overflow:visible}
  /* rows that scroll sideways run to the screen's edge instead of stopping at the page margin, cut mid-word */
  .rchips{margin-left:-16px;margin-right:-16px;padding-left:16px;padding-right:16px;scroll-padding:0 16px}
  .rchips>*:last-child{margin-right:16px}
}

/* an icon holds its place before it has drawn itself: a redraw on a state update no longer makes the page or a window
   shorter for a moment (which made them jump when scrolled to the end) */
ha-icon{min-width:var(--mdc-icon-size,24px);min-height:var(--mdc-icon-size,24px)}

/* the dock follows a finger sliding along it (_bindDockSlide): the page doesn't take that gesture */
.dock{touch-action:none}
/* the camera window: a spinner until the first picture or frame (.cam-v.on), then the picture alone */
.cam-wait::after{content:"";width:26px;height:26px;margin-top:4px;border-radius:50%;border:3px solid rgba(255,255,255,.18);border-top-color:rgba(255,255,255,.85);animation:camspin .9s linear infinite}
@keyframes camspin{to{transform:rotate(360deg)}}
.cam-v.on .cam-wait{display:none}
/* nothing shows in the picture area before the first picture or frame (Safari drew an empty image with a light frame) */
.cam-s{opacity:0;transition:opacity .2s}.cam-v.on .cam-s{opacity:1}
.camov .sheet.cam{background:var(--sheen),rgba(30,24,36,1)}
`;
