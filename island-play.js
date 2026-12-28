/* Island Play · generated from the shared island-play modules. Edit minigames.js for local activities. */
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // tablet.css
  var tablet_default = `/* Tablet controls stay outside the main canvas and the club's modal shadow root. */
body{--tb-ink:#11354c;--tb-sea:#087672;--tb-foam:#e6f5f1;--tb-gold:#ffca52;--tb-paper:#fffcf3;--tb-text:#456579;--tb-bottom:max(22px,env(safe-area-inset-bottom,0px));--tb-side:max(24px,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))}
body.tb-chinese{--tb-ink:#293833;--tb-sea:#9a3528;--tb-foam:#faeadb;--tb-gold:#f8cb76;--tb-paper:#fff9eb;--tb-text:#735b45}
body.tb-english{--tb-ink:#0d3540;--tb-sea:#08715e;--tb-gold:#ffcb53}
#tb-intro,#tb-sheet,#tb-controls,#tb-quiz-pen{font:600 15px/1.4 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;letter-spacing:0;text-shadow:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;box-sizing:border-box}
:is(#tb-intro,#tb-sheet,#tb-controls) *{box-sizing:border-box}
:is(#tb-intro,#tb-sheet,#tb-controls) button,#tb-quiz-pen{border:0;color:inherit;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;font:inherit;touch-action:manipulation;text-shadow:none;white-space:nowrap;min-height:44px;box-shadow:none;margin:0;letter-spacing:0}
:is(#tb-intro,#tb-sheet,#tb-controls) button:focus-visible,#tb-quiz-pen:focus-visible{outline:3px solid #43c6f6;outline-offset:3px}
:is(#tb-intro,#tb-sheet,#tb-controls) svg,#tb-quiz-pen svg{height:21px;width:21px;flex:none;display:block}
#tb-intro{display:flex;justify-content:center;align-items:center;gap:7px 13px;flex-wrap:wrap;margin:9px auto 4px;position:relative;width:fit-content;max-width:100%;color:white;z-index:1}
#tb-intro #tb-setup{border-radius:24px;padding:8px 16px;background:#102e40e8;color:white;border:1px solid #ffffff62;font-size:14px;min-height:42px}
#tb-setup b{font:400 24px/18px sans-serif;opacity:.8;margin-left:2px}
#tb-intro .tb-tutorial{display:none;font-size:14px;font-weight:600}
.tb-enabled #tb-intro{padding:6px 16px 6px 6px;border-radius:26px;background:var(--tb-ink);box-shadow:0 4px 16px #11263725;color:#f5fbff}
.tb-enabled #tb-intro #tb-setup{background:var(--tb-gold);color:var(--tb-ink);font-weight:800;border:0}
.tb-enabled #tb-intro .tb-tutorial{display:block}
.tb-enabled.tb-math #title #controls-help,.tb-enabled.tb-chinese #title .tkeys,.tb-enabled.tb-english #title #duoHelp>:not(#pad-info),.tb-enabled.tb-math #title #pad-keys{display:none}
.tb-enabled.tb-english #duoHelp{padding:5px 12px;margin-block:6px;background:none;border:none}
.tb-enabled.tb-english .tFoot{margin-top:5px}
.tb-enabled.tb-english #title .tWrap{max-height:none;margin:auto;padding:clamp(18px,3vh,28px);width:min(626px,100%);background:#082633d6;border:1px solid #ffffff40;border-radius:26px;box-shadow:0 16px 50px #00192345;backdrop-filter:blur(10px)}
.tb-enabled.tb-english #title .road{gap:6px 10px}
.tb-enabled.tb-english #title .tFoot,.tb-enabled.tb-english #title #pad-info{text-align:center}
.tb-enabled.tb-english #title .nameRow button{min-height:50px}
@media(max-height:740px){.tb-enabled.tb-english #title .tSub{margin:10px 0}.tb-enabled.tb-english #title .tWrap{padding:16px 20px}.tb-enabled.tb-english #title .road{margin-bottom:12px}.tb-enabled.tb-english #title{padding-block:12px}}
.tb-enabled.tb-english #title,.tb-enabled.tb-chinese #title{overflow-y:auto;touch-action:pan-y;align-items:safe center}
.tb-enabled :is(#joy,#btn-jump,.rbtns,#hint,#hint-keys,#regroup),.tb-enabled #ip-open kbd,.tb-enabled #actions kbd,.tb-enabled.tb-math :is(.prompts kbd,.ch-choices .key),.tb-enabled.tb-english #prompts kbd,.tb-enabled.tb-chinese #prompts .k{display:none!important}
.tb-enabled.tb-chinese.duo #prompts button:before{content:'1P';color:#fff;background:#1864c0;border-radius:8px;padding:3px 7px;font-weight:750}
.tb-enabled.tb-chinese.duo #prompts #prompt2:before{content:'2P';background:#bb4b17}
.tb-enabled.tb-chinese #actions{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));bottom:auto;left:50%;right:auto;transform:translateX(-50%);gap:7px;max-width:none;flex-wrap:nowrap;align-items:center;background:#182e2ed9;border:1px solid #ffffff60;padding:5px;border-radius:18px;box-shadow:0 4px 14px #17211f21}
.tb-enabled.tb-chinese #actions .abtn{width:56px;height:53px;border:0;background:none;box-shadow:none;color:#fff;border-radius:13px;font-size:12px}
.tb-enabled.tb-chinese #actions #ip-open{background:#a93122;color:#fff6ce;white-space:nowrap;padding:1px 3px;min-width:49px}
.tb-enabled.tb-chinese #actions .i{font-size:21px}
.tb-enabled.tb-chinese #hud-top{max-width:calc(50vw - 181px);left:max(12px,env(safe-area-inset-left,0px))}
.tb-enabled.tb-chinese .rankcard{max-width:100%;box-sizing:border-box}
.tb-enabled.tb-chinese .rankinfo{min-width:0}
.tb-enabled.tb-chinese #minimap-wrap{right:max(12px,env(safe-area-inset-right,0px))}
.tb-enabled.tb-chinese #minimap{width:clamp(94px,13vw,138px);height:auto}
.tb-enabled.tb-math #hud{left:max(14px,env(safe-area-inset-left,0px));right:max(14px,env(safe-area-inset-right,0px))}
.tb-enabled.tb-math #hud .hud-right button{min-width:46px;min-height:46px}
.tb-enabled.tb-english #tl{left:max(14px,env(safe-area-inset-left,0px));width:min(27vw,284px)}
.tb-enabled.tb-english #tr{right:max(14px,env(safe-area-inset-right,0px));gap:8px}
.tb-enabled.tb-english #tr .tbtn{min-width:46px;min-height:44px}
.tb-enabled.tb-english #card{box-sizing:border-box;width:min(39vw,355px);min-width:0;max-height:31vh;overflow:auto;touch-action:pan-y}
.tb-enabled.tb-english #minimap{width:clamp(86px,9vw,118px);height:auto}
.tb-enabled.tb-english #toasts{bottom:65%;width:min(41vw,390px);pointer-events:none}
.tb-enabled.tb-english #qListen{min-height:43px}
.tb-enabled.tb-english #banner{top:22%;pointer-events:none}
.tb-enabled.tb-english #banner .b1{font-size:16px}
.tb-enabled.tb-english #banner .b2{font-size:clamp(26px,4vw,52px)}
.tb-enabled.tb-english #cHint{display:none}
.tb-enabled.tb-english #qTitle{font-size:11px}
.tb-enabled :is(.course-item,.opt,.choice,.mcard,.mhead .iconbtn,.tbtn,.tile,.optSay,#dNext,#dClose,#dSay){min-height:44px}
.tb-enabled #tb-quiz-pen{background:#eaf4f0;color:#174c50;border-radius:14px;min-width:44px;width:44px;height:44px;border:1px solid #367b764f;padding:0;flex:none;cursor:pointer;pointer-events:auto;align-self:center}
.tb-enabled.tb-math #tb-quiz-pen{border:2px solid #15324a;border-radius:12px}
.tb-enabled.tb-math .course-header>div:first-child{flex:1;min-width:0}
.tb-enabled.tb-math :is(#modal-card .small-btn,#challenge .small-btn){min-height:44px;min-width:44px;justify-content:center}
.tb-enabled.tb-math .ch-head{flex-wrap:wrap}
.tb-enabled.tb-english #dHead{flex-wrap:wrap}
.tb-enabled.tb-english #dHead .say{min-width:44px}
.tb-enabled.tb-english .tWrap .road li small{display:block;width:100%;margin-left:38px}
.tb-enabled.tb-english .tWrap .road li{align-content:start;gap:2px 10px}
.tb-enabled.tb-english .tWrap .road{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}
@media(max-width:720px){.tb-enabled.tb-english .tWrap .road{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:510px),(max-height:620px){.tb-enabled.tb-english .tWrap .road{display:none}}
@media(max-width:560px){.tb-enabled.tb-english .tWrap .lg{width:34px;font-size:24px}.tb-enabled.tb-english .tWrap .isles{font-size:30px}.tb-enabled.tb-english #title .tWrap{padding:14px;box-sizing:border-box}}
.tb-enabled.tb-english #tb-quiz-pen{background:#114e54;color:#efefca;border-color:#c2fff462}
.tb-enabled :is(#prompts,.prompts){bottom:calc(var(--tb-bottom) + 76px)!important;max-width:calc(100vw - 555px);flex-flow:column;gap:6px;align-items:center;pointer-events:none;z-index:14}
.tb-enabled :is(#prompts,.prompts) button{pointer-events:auto;max-width:100%;min-height:44px;white-space:normal;line-height:1.34;font-size:14px}
.tb-enabled.tb-math .prompts span{white-space:normal}
.tb-enabled.tb-chinese #toasts{pointer-events:none}
.tb-enabled.tb-english #toasts .toast,.tb-enabled.tb-chinese #toasts .toast{pointer-events:none}
.tb-enabled.tb-moving :is(.hud-right .counter,#minimap-wrap .clock,#hud-top .chips,#stats,#mapWrap,#hint-keys){visibility:hidden}
.tb-enabled.tb-moving.tb-chinese #minimap,.tb-enabled.tb-moving.tb-english #badge{opacity:.56}
#tb-controls{position:fixed;inset:0;z-index:18;pointer-events:none;color:white;--tb-d:clamp(134px,18vmin,166px);--tb-btn:clamp(66px,8.6vmin,78px);--tb-gap:15px;--tb-b:calc(var(--tb-bottom) + 14px)}
#tb-controls[hidden],#tb-controls:not(.tb-pair) .tb-2,#tb-controls:not(.tb-pair) #tb-group,#tb-note[hidden],#tb-sheet:not([open]),#tb-sheet [hidden]{display:none!important}
.tb-big #tb-controls{--tb-d:clamp(148px,21vmin,192px);--tb-btn:clamp(72px,10vmin,88px)}
#tb-controls .tb-bank{--p:#1962b8;--edge:#bbebff;--dark:#094585}
#tb-controls .tb-2{--p:#bd4b16;--edge:#ffdda6;--dark:#8c2d0e}
#tb-controls .tb-stick,#tb-controls [data-play]{touch-action:none;pointer-events:auto;cursor:pointer;position:absolute;display:grid;place-items:center;color:white;box-shadow:0 5px 14px #0b22333b,inset 0 1px 3px #ffffff6b;border-radius:50%;transform:translateZ(0)}
#tb-controls .tb-stick{width:var(--tb-d);height:var(--tb-d);bottom:var(--tb-b);left:var(--tb-side);background:radial-gradient(circle,#12344696 0 60%,#142e478a 61%);border:2px solid #ffffffbf}
#tb-controls .tb-2 .tb-stick{left:auto;right:var(--tb-side)}
#tb-controls .tb-track{position:absolute;inset:10%;border-radius:50%;border:1px dashed #ffffff92}
#tb-controls .tb-track:before,#tb-controls .tb-track:after{content:'';position:absolute;background:var(--edge);border-radius:6px;inset:0;opacity:.95;clip-path:polygon(50% 0,57% 8%,43% 8%,50% 0,50% 100%,57% 92%,43% 92%,50% 100%)}
#tb-controls .tb-track:after{transform:rotate(90deg)}
#tb-controls .tb-knob{position:relative;display:grid;place-items:center;width:46%;height:46%;background:linear-gradient(150deg,var(--p),var(--dark));color:white;font-size:19px;font-weight:800;border:3px solid white;border-radius:50%;box-shadow:0 4px 9px #0b253363,inset 0 0 0 3px #ffffff28;pointer-events:none}
#tb-controls .tb-stick.tb-held{border-color:var(--edge);background-color:var(--p)}
#tb-controls .tb-act{position:absolute;bottom:var(--tb-b);left:calc(var(--tb-side) + var(--tb-d) + var(--tb-gap));width:calc(var(--tb-btn) + 28px);height:calc(var(--tb-btn) * 2 + 12px)}
#tb-controls .tb-2 .tb-act,#tb-controls:not(.tb-pair) .tb-1 .tb-act{left:auto;right:calc(var(--tb-side) + var(--tb-d) + var(--tb-gap))}
#tb-controls:not(.tb-pair) .tb-1 .tb-act{right:var(--tb-side);width:calc(var(--tb-btn) * 2 + 20px);height:calc(var(--tb-btn) + 44px)}
#tb-controls [data-play]{height:var(--tb-btn);width:var(--tb-btn);background:#113146dd;border:2px solid #ffffffdf;padding:6px;gap:0;font-size:13px;line-height:1;font-weight:750;align-content:center}
#tb-controls [data-play] svg{height:24px;width:24px;margin-bottom:4px;color:var(--edge)}
#tb-controls .tb-jump{bottom:0;left:0;background:var(--p)}
#tb-controls .tb-use{right:0;top:0}
#tb-controls .tb-2 .tb-jump{right:0;left:auto}
#tb-controls .tb-2 .tb-use{left:0;right:auto}
#tb-controls .tb-lit{color:#173548;background:#ffce61;border-color:#fff4c8;box-shadow:0 0 0 5px #fff4ba63,0 6px 18px #38270952}
#tb-controls .tb-lit svg{color:inherit}
#tb-controls [data-play]:active{transform:scale(.91)}
#tb-dock,#tb-note{position:absolute;bottom:var(--tb-bottom);left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:3px;border:1px solid #ffffff69;padding:4px;background:#102d3eea;box-shadow:0 4px 16px #07203433;border-radius:21px;white-space:nowrap}
.tb-chinese #tb-dock{background:#272e26ed;color:#fff3d3}
#tb-controls #tb-dock button{pointer-events:auto;min-width:54px;border-radius:16px;padding:6px 12px;background:none;font-size:14px;line-height:1.24}
#tb-controls #tb-dock button:active{background:#ffffff22}
#tb-controls #tb-dock svg{color:var(--tb-gold)}
#tb-note{bottom:calc(var(--tb-bottom) + 139px);padding:10px 16px;font-size:14px;max-width:90vw;white-space:normal}
#tb-sheet{position:fixed;inset:0;margin:auto;width:min(540px,94vw);height:fit-content;max-width:96vw;max-height:92vh;max-height:92dvh;overflow:hidden;display:flex;flex-direction:column;background:var(--tb-paper);border:2px solid var(--tb-ink);border-radius:24px;color:var(--tb-ink);padding:0;box-shadow:0 18px 65px #00182f5e;touch-action:pan-y;color-scheme:light;font-weight:550;text-align:left}
#tb-sheet::backdrop{background:#09263299;backdrop-filter:blur(3px)}
#tb-sheet header{display:flex;flex:none;align-items:center;gap:11px;background:var(--tb-ink);color:#fff;padding:11px 17px 11px 22px}
#tb-sheet h2{margin:0;flex:1;font:750 21px/1.4 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:#fff;letter-spacing:.02em;text-shadow:none}
#tb-sheet #tb-heading{display:grid;color:var(--tb-gold)}
#tb-sheet #tb-heading svg{width:27px;height:27px}
#tb-sheet #tb-done{background:#ffffff12;color:white;border:1px solid #ffffff5e;width:44px;height:44px;border-radius:15px}
#tb-content{padding:16px 22px 22px;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
#tb-sheet fieldset{min-width:0;border:0;padding:0;margin:0 0 14px}
#tb-sheet legend{font-weight:740;padding:0 0 7px}
#tb-sheet .tb-options,#tb-sheet .tb-inks,#tb-sheet .tb-samples,#tb-sheet .tb-toggles,#tb-sheet .tb-swatches{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
#tb-sheet button,#tb-sheet select,#tb-sheet input.tb-copy{background:white;color:var(--tb-ink);padding:8px 10px;border:1px solid #a7bfc0;border-radius:13px;min-height:44px;box-sizing:border-box;font:650 15px/1.25 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
#tb-sheet :is(select,input.tb-copy){font-size:16px;letter-spacing:0;width:auto;max-width:180px;min-width:0;user-select:text;-webkit-user-select:text;touch-action:auto}
#tb-sheet button[disabled]{opacity:.45;cursor:default}
#tb-sheet .tb-options button{flex:1}
#tb-sheet button[aria-pressed=true]{color:white;background:var(--tb-sea);border-color:var(--tb-sea);box-shadow:0 2px 0 var(--tb-ink)}
#tb-sheet .tb-how{background:var(--tb-foam);border-radius:15px;padding:12px 15px;margin-bottom:16px}
#tb-sheet p{margin:7px 0 0;font-size:14px;line-height:1.6;text-align:left;color:var(--tb-text);text-shadow:none}
#tb-sheet .tb-how p{margin:3px 0 0}
#tb-sheet .tb-bottom{margin-top:17px}
#tb-sheet #tb-return{background:var(--tb-gold);border-color:var(--tb-ink);color:var(--tb-ink);font-weight:800}
#tb-sheet label{display:inline-flex;gap:7px;align-items:center;font-size:14px;font-weight:600;min-height:44px;white-space:nowrap}
#tb-sheet input[type=checkbox]{width:22px;height:22px;accent-color:var(--tb-sea);margin:0}
#tb-sheet .tb-toggles{gap:5px 22px}
#tb-sheet.tb-writing-mode{width:min(990px,96vw)}
#tb-sheet .tb-paper{width:min(100%,101vh);width:min(100%,101dvh);aspect-ratio:16/9;position:relative;margin:13px auto;overflow:hidden;border:1px solid #a5c0c5;border-radius:12px;touch-action:none;box-shadow:0 3px 0 #143f4a0f}
#tb-sheet .tb-paper canvas{display:block;position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
#tb-sheet .tb-swatches{gap:1px;margin-inline:auto}
#tb-sheet button[data-ink^="#"]{border:none;background:transparent;padding:0;height:44px;width:44px;border-radius:50%;box-shadow:none}
#tb-sheet button[data-ink^="#"]:after{content:'';width:27px;height:27px;border-radius:50%;background:var(--swatch)}
#tb-sheet button[data-ink^="#"][aria-pressed=true]:after{outline:2px solid var(--swatch);outline-offset:3px}
#tb-sheet .tb-samples label{margin-left:auto}
#tb-sheet .tb-lesson{margin:0 0 12px;max-height:76px;overflow:auto;padding:9px 12px;background:var(--tb-foam);border-radius:12px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}
@media(max-width:960px){
  #tb-controls #tb-dock button{font-size:12px;flex-direction:column;gap:2px;min-width:54px;padding:5px 8px}
  #tb-dock svg{height:18px;width:18px}
  .tb-enabled :is(#prompts,.prompts){max-width:min(66vw,480px);bottom:calc(var(--tb-bottom) + 202px)!important}
  .tb-enabled.tb-english #tr .tbtn span{display:none}
  .tb-enabled.tb-english #tl{width:min(28vw,247px)}
  .tb-enabled.tb-chinese #actions .abtn{width:46px;height:47px}
  .tb-enabled.tb-chinese #hud-top{max-width:calc(50vw - 153px)}
  .tb-enabled.tb-chinese .rankseal{display:none}
  .tb-enabled.tb-math .ch-head{flex-wrap:wrap;gap:6px}
  #tb-sheet .tb-inks button span{display:none}
  #tb-sheet .tb-inks button{min-width:44px}
}
@media(max-width:810px){
  #tb-controls{--tb-d:125px;--tb-btn:62px;--tb-gap:9px}
  .tb-big #tb-controls{--tb-d:139px;--tb-btn:69px}
  #tb-controls .tb-act{width:calc(var(--tb-btn) + 9px)}
  .tb-enabled.tb-math #hud .counter{display:none}
  .tb-enabled.tb-english #card{width:36vw}
  .tb-enabled.tb-chinese #hud-top .rankname span{display:none}
}
@media(max-width:715px),(max-height:520px){
  #tb-controls,.tb-big #tb-controls{--tb-d:clamp(86px,18vw,115px);--tb-btn:clamp(49px,9vw,56px);--tb-gap:7px;--tb-b:calc(var(--tb-bottom) + 34px)}
  #tb-controls{--tb-side:max(12px,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px));--tb-bottom:max(9px,env(safe-area-inset-bottom,0px))}
  #tb-controls #tb-dock{padding:1px;gap:1px}
  #tb-controls #tb-dock button{font-size:11px;min-width:44px;padding:3px 8px}
  #tb-controls #tb-dock button span{display:none}
  #tb-controls [data-play]{font-size:11px}
  #tb-controls [data-play] svg{height:19px;width:19px;margin-bottom:2px}
  #tb-controls .tb-act{width:var(--tb-btn);height:calc(2 * var(--tb-btn) + 7px)}
  #tb-controls .tb-knob{font-size:15px}
  .tb-enabled #tb-intro{border-radius:17px;padding:6px 10px}
  .tb-enabled #tb-intro .tb-tutorial{font-size:12px}
  .tb-enabled.tb-chinese #actions{top:auto;bottom:calc(var(--tb-bottom) + 169px)}
  .tb-enabled.tb-chinese #actions .abtn{height:44px;width:47px}
  .tb-enabled.tb-chinese #hud-top{max-width:calc(100vw - 145px)}
  .tb-enabled :is(#prompts,.prompts){bottom:calc(var(--tb-bottom) + 171px)!important;max-width:87vw}
  .tb-enabled.tb-chinese #prompts{bottom:calc(var(--tb-bottom) + 228px)!important}
  .tb-enabled.tb-english #card{width:calc(100vw - 40px);top:auto;bottom:calc(var(--tb-bottom) + 220px);max-height:24vh}
  .tb-enabled.tb-english #tl{width:calc(100vw - 152px)}
  .tb-enabled.tb-english #tr .tbtn{min-width:41px;padding:6px}
  #tb-content{padding:12px}
  #tb-sheet header{padding:7px 13px}
  #tb-sheet .tb-samples label{margin-left:0}
  #tb-sheet .tb-paper{width:100%}
  #tb-sheet .tb-inks{gap:4px}
  #tb-sheet .tb-swatches{margin:0}
}
@media(max-height:570px){.tb-enabled.tb-chinese #actions{top:10px;bottom:auto}.tb-enabled.tb-chinese #hud-top{max-width:calc(50vw - 150px)}.tb-enabled.tb-chinese #hud-top .chips{display:none}.tb-enabled :is(#prompts,.prompts){bottom:calc(var(--tb-bottom) + 66px)!important;max-width:40vw}.tb-enabled.tb-english #mapWrap{display:none}}
`;

  // tablet-input.js
  function detectTablet({ ua, platform, touches, short, coarse }) {
    const huawei = /HUAWEI|HarmonyOS|OpenHarmony|HMSCore|MatePad/i.test(ua);
    const ipad = !huawei && (/iPad/i.test(ua) || /MacIntel|Macintosh/i.test(platform + " " + ua) && touches > 1 && short >= 600);
    const tablet = ipad || /MatePad|\bTablet\b|\bPad\b/i.test(ua) || (touches > 0 || coarse || huawei) && short >= 600;
    return { tablet, label: ipad ? "iPad" : huawei && tablet ? "华为平板" : "平板" };
  }
  function stickValue(dx, dy, radius) {
    const len = Math.hypot(dx, dy), ratio2 = Math.min(1, len / radius);
    if (ratio2 <= 0.12) return { x: 0, y: 0, run: false };
    const k = (ratio2 - 0.12) / 0.88 / len;
    return { x: dx * k, y: -dy * k, run: ratio2 > 0.91 };
  }
  function footpath(from, to, passable) {
    const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const stride = 0.68, distance = gap(from, to);
    if (!Number.isFinite(distance) || distance > 28 || distance < 0.25) return [];
    function clear(a, b) {
      const steps = Math.ceil(gap(a, b) / 0.32);
      for (let i = 1; i <= steps; i++) {
        const f = i / steps;
        if (!passable(a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f)) return false;
      }
      return true;
    }
    if (clear(from, to)) return [to];
    const start2 = { i: 0, j: 0, x: from.x, z: from.z, cost: 0, f: distance };
    const frontier = [start2], costs = /* @__PURE__ */ new Map([[0, 0]]), tested = /* @__PURE__ */ new Map();
    let next = start2;
    for (let visited = 0; frontier.length && visited < 750; visited++) {
      let k = 0;
      for (let i = 1; i < frontier.length; i++) if (frontier[i].f < frontier[k].f) k = i;
      const p = frontier[k], last = frontier.pop();
      if (k < frontier.length) frontier[k] = last;
      if (costs.get(p.i * 256 + p.j) < p.cost) continue;
      if (gap(p, to) < gap(next, to)) next = p;
      if (gap(p, to) < 0.52) break;
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue;
        const i = p.i + di, j = p.j + dj, key = i * 256 + j, cost = p.cost + stride * (di && dj ? Math.SQRT2 : 1);
        if (cost > distance + 11 || (costs.get(key) ?? Infinity) <= cost) continue;
        const x = from.x + i * stride, z = from.z + j * stride;
        if (!tested.has(key)) tested.set(key, passable(x, z));
        if (!tested.get(key) || !passable((p.x + x) / 2, (p.z + z) / 2)) continue;
        costs.set(key, cost);
        frontier.push({ i, j, x, z, cost, f: cost + 1.07 * Math.hypot(x - to.x, z - to.z), prev: p });
      }
    }
    if (next === start2 || gap(next, to) > 2.15) return [];
    const points = [];
    for (let p = next; p; p = p.prev) points.unshift({ x: p.x, z: p.z });
    if (clear(next, to)) points.push(to);
    const path2 = [];
    for (let i = 0; i < points.length - 1; ) {
      let j = points.length - 1;
      while (j > i + 1 && !clear(points[i], points[j])) j--;
      path2.push(points[j]);
      i = j;
    }
    return path2;
  }
  function assignLevel(level2, ms) {
    if (ms > 35 && level2 > 0) return level2 - 1;
    if (ms < 21 && level2 < 2) return level2 + 1;
    return level2;
  }

  // handwriting.js
  var W = 1e3;
  var H = 562.5;
  var sheets = {
    math: { name: "几何草稿纸", samples: ["方格纸", "坐标轴", "空白纸"], tips: "选直线、矩形或圆，按住起点拖动。画圆时起点为圆心。" },
    chinese: { name: "田字格练字", samples: ["山", "水", "日", "月", "明", "林", "春", "学", "岛", "海"], tips: "在田字格里临摹，也可以输入一个想练的字。" },
    english: { name: "英语书写本", samples: ["Aa", "Bb", "Cc", "apple", "island", "Hello!", "Thank you."], tips: "在四线格里描写，也可以输入想练的字母或单词。" }
  };
  var colors = ["#1c3954", "#1863cf", "#bb3933", "#087b62"];
  function notebook(site3, settings2, save2, icon2) {
    const spec = sheets[site3], math2 = site3 === "math", cn2 = site3 === "chinese";
    const tools = math2 ? ["pen", "line", "box", "circle", "eraser"] : ["pen", "eraser"];
    const labels = { pen: "画笔", line: "直线", box: "矩形", circle: "圆", eraser: "橡皮", undo: "撤销", redo: "重做", clean: "清空" };
    const strokes = [], future = [];
    let stroke = null, sample = spec.samples[0], tool = "pen", color = colors[0], canvas, base, ctx, root;
    const action = (k) => `<button type="button" data-ink="${k}" aria-label="${labels[k]}">${icon2(k)}<span>${labels[k]}</span></button>`;
    function renderPaper() {
      const c = base.getContext("2d");
      c.setTransform(base.width / W, 0, 0, base.height / H, 0, 0);
      c.fillStyle = "#fffef8";
      c.fillRect(0, 0, W, H);
      const line = (x, y, u, v, col = "#dbe7e7", width = 1, dash = []) => {
        c.setLineDash(dash);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(u, v);
        c.strokeStyle = col;
        c.lineWidth = width;
        c.stroke();
      };
      if (math2) {
        if (sample === "空白纸") return;
        for (let i = -16; i <= 16; i++) line(W / 2 + i * 32, 0, W / 2 + i * 32, H, i % 5 ? "#d8e7eb" : "#b6d0d7");
        for (let i = -9; i <= 9; i++) line(0, H / 2 + i * 32, W, H / 2 + i * 32, i % 5 ? "#d8e7eb" : "#b6d0d7");
        if (sample === "坐标轴") {
          const axis = (...a) => line(...a, "#577991", 2);
          axis(8, H / 2, 988, H / 2);
          axis(W / 2, H - 8, W / 2, 12);
          for (const d of [-1, 1]) {
            axis(988, H / 2, 974, H / 2 + d * 7);
            axis(500, 12, 500 + d * 7, 26);
          }
          c.font = "italic 22px serif";
          c.fillStyle = "#3a6070";
          c.fillText("O", 477, H / 2 + 24);
          c.fillText("x", 969, H / 2 + 27);
          c.fillText("y", 515, 26);
        }
      } else if (cn2) {
        const side = 222;
        for (let i = 0; i < 8; i++) {
          const x = 25 + i % 4 * 243, y = 48 + Math.floor(i / 4) * 245;
          c.setLineDash([]);
          c.strokeStyle = "#ca7663";
          c.lineWidth = 2;
          c.strokeRect(x, y, side, side);
          line(x, y + 111, x + side, y + 111, "#d7a699", 1.6, [8, 6]);
          line(x + 111, y, x + 111, y + side, "#d7a699", 1.6, [8, 6]);
          if (i < 4) {
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.font = '184px "Kaiti SC",STKaiti,KaiTi,"Noto Serif SC",serif';
            c.fillStyle = i === 0 ? "#36484a" : "#d8d7cf";
            c.fillText(sample, x + 111, y + 120, 210);
          }
        }
      } else {
        for (let i = 0; i < 3; i++) {
          const y = 51 + 173 * i;
          for (let j = 0; j < 4; j++) line(25, y + 42 * j, 975, y + 42 * j, j === 2 ? "#c16e60" : "#8dacc1", j === 2 ? 2 : 1.5, j === 1 ? [10, 6] : []);
          if (i < 2) {
            c.font = '82px "Trebuchet MS",Arial,sans-serif';
            c.fillStyle = i ? "#d1d9df" : "#577285";
            c.textBaseline = "alphabetic";
            c.fillText(sample, 50, y + 84, 880);
          }
        }
      }
    }
    function paint(s, from = 0) {
      if (s.tool === "clean") {
        ctx.clearRect(0, 0, W, H);
        return;
      }
      const [a] = s.pts, b = s.pts.at(-1);
      ctx.globalCompositeOperation = s.tool === "eraser" ? "destination-out" : "source-over";
      ctx.strokeStyle = ctx.fillStyle = s.color;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      if (s.tool === "box") {
        ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
        return;
      }
      if (s.tool === "circle") {
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.hypot(b.x - a.x, b.y - a.y), 0, Math.PI * 2);
        ctx.stroke();
        return;
      }
      if (s.tool === "line") {
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        return;
      }
      let prev = s.pts[Math.max(0, from - 1)];
      for (let i = from; i < s.pts.length; i++) {
        const p = s.pts[i];
        const width = s.tool === "eraser" ? 33 : 2 + p.pressure * 5;
        ctx.beginPath();
        ctx.lineWidth = width;
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (p === prev) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, width / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        prev = p;
      }
    }
    function redraw() {
      ctx.clearRect(0, 0, W, H);
      strokes.forEach((s) => paint(s));
      if (stroke) paint(stroke);
    }
    function controls() {
      for (const b of root.querySelectorAll("[data-ink]")) {
        const k = b.dataset.ink;
        if (tools.includes(k) || colors.includes(k)) b.setAttribute("aria-pressed", String(k === tool || k === color));
        else b.disabled = k === "redo" ? !future.length : !strokes.length || k === "clean" && strokes.at(-1)?.tool === "clean";
      }
    }
    function finish() {
      if (!stroke) return;
      strokes.push(stroke);
      stroke = null;
      future.length = 0;
      controls();
    }
    function mount(container, problem) {
      if (root) {
        container.replaceChildren(root);
        const lesson = root.querySelector(".tb-lesson");
        lesson.textContent = problem;
        lesson.hidden = !problem;
        return;
      }
      root = document.createElement("div");
      container.replaceChildren(root);
      root.innerHTML = `<div class="tb-lesson" hidden></div><div class="tb-inks">${tools.map(action).join("")}<div class="tb-swatches">${colors.map((c, i) => `<button aria-label="${["墨色", "蓝色", "红色", "绿色"][i]}" data-ink="${c}" style="--swatch:${c}"></button>`).join("")}</div>${["undo", "redo", "clean"].map(action).join("")}</div>
      <div class="tb-paper"><canvas aria-hidden="true"></canvas><canvas aria-label="可用笔或手指书写的练习纸" id="tb-writing"></canvas></div>
      <div class="tb-samples"><select aria-label="练习模板">${spec.samples.map((t) => `<option>${t}</option>`).join("")}</select>${math2 ? "" : `<input class="tb-copy" placeholder="${cn2 ? "输入汉字" : "输入英文"}" aria-label="自选临摹内容" maxlength="${cn2 ? 4 : 22}" autocomplete="off"><button class="tb-use">临摹</button>`}<label><input type="checkbox" id="tb-stylus" ${settings2.pen ? "checked" : ""}> 仅用笔书写</label></div>
      <p class="tb-paper-tip">${spec.tips} 笔迹只保留到刷新页面。</p>`;
      const find = (q) => root.querySelector(q);
      if (settings2.pen) find(".tb-paper-tip").textContent = "只接受浏览器识别为笔的输入。若无法落笔，请关闭此选项。";
      if (problem) {
        const q = find(".tb-lesson");
        q.hidden = false;
        q.textContent = problem;
      }
      [base, canvas] = root.querySelectorAll("canvas");
      for (const c of [base, canvas]) {
        c.width = 1600;
        c.height = 900;
      }
      ctx = canvas.getContext("2d");
      ctx.setTransform(1.6, 0, 0, 1.6, 0, 0);
      const select = find("select");
      if (spec.samples.includes(sample)) select.value = sample;
      else find(".tb-copy").value = sample;
      const change = (t) => {
        if (!t || t === sample) return;
        finish();
        sample = t;
        renderPaper();
        if (!math2 && strokes.length && strokes.at(-1).tool !== "clean") {
          strokes.push({ tool: "clean" });
          future.length = 0;
          redraw();
          controls();
        }
      };
      select.onchange = () => change(select.value);
      if (!math2) {
        const input = find(".tb-copy");
        find(".tb-use").onclick = () => {
          const v = input.value.trim();
          if (!v) return;
          change(cn2 ? [...v][0] : v);
          select.selectedIndex = spec.samples.indexOf(sample);
        };
        input.onkeydown = (e) => {
          if (e.key === "Enter" && !e.isComposing) find(".tb-use").click();
        };
      }
      find("#tb-stylus").onchange = (e) => {
        finish();
        settings2.pen = e.target.checked;
        save2();
        find(".tb-paper-tip").textContent = settings2.pen ? "只接受浏览器识别为笔的输入。若无法落笔，请关闭此选项。" : spec.tips;
      };
      for (const b of root.querySelectorAll("[data-ink]")) b.onclick = () => {
        finish();
        const key = b.dataset.ink;
        if (key === "undo" && strokes.length) future.push(strokes.pop());
        else if (key === "redo" && future.length) strokes.push(future.pop());
        else if (key === "clean") {
          strokes.push({ tool: "clean" });
          future.length = 0;
        } else if (colors.includes(key)) {
          color = key;
          if (tool === "eraser") tool = "pen";
        } else if (tools.includes(key)) tool = key;
        controls();
        redraw();
      };
      function point(e) {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height, pressure: e.pointerType === "pen" && e.pressure > 0 ? e.pressure : 0.48 };
      }
      canvas.onpointerdown = (e) => {
        if (settings2.pen && e.pointerType !== "pen") return;
        if (stroke) {
          if (e.pointerType !== "pen" || stroke.pen) return;
          stroke = null;
          redraw();
        }
        e.preventDefault();
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch {
        }
        stroke = { tool: e.button === 5 ? "eraser" : tool, color, pen: e.pointerType === "pen", id: e.pointerId, pts: [point(e)] };
        paint(stroke);
      };
      const extend = (e) => {
        if (!stroke || e.pointerId !== stroke.id) return;
        const list = e.getCoalescedEvents?.() || [];
        if (tool === "pen" || stroke.tool === "eraser") {
          const pts = list.length ? list.map(point) : [point(e)], from = stroke.pts.length;
          stroke.pts.push(...pts);
          paint(stroke, from);
        } else {
          stroke.pts[1] = point(e);
          redraw();
        }
      };
      canvas.onpointermove = extend;
      canvas.onpointerup = (e) => {
        if (e.pointerId === stroke?.id) {
          extend(e);
          finish();
        }
      };
      canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
        if (e.pointerId === stroke?.id) finish();
      };
      renderPaper();
      redraw();
      controls();
    }
    return { mount, finish, name: spec.name };
  }

  // tablet.js
  var site = "chinese";
  var math = site === "math";
  var cn = site === "chinese";
  var doc = document;
  var body = doc.body;
  var $ = (q) => doc.querySelector(q);
  var by = (id) => doc.getElementById(id);
  var version = "isle-tablet-" + site + "-1";
  var device = detectTablet({ ua: navigator.userAgent, platform: navigator.platform, touches: navigator.maxTouchPoints, coarse: matchMedia("(any-pointer:coarse)").matches, short: Math.max(Math.min(screen.width, screen.height), Math.min(innerWidth, innerHeight)) });
  var prefs = { mode: "auto", quality: "auto", size: "normal", tap: true, hide: true, pen: false };
  try {
    const old = JSON.parse(localStorage.getItem(version));
    for (const key in prefs) if (typeof old?.[key] === typeof prefs[key]) prefs[key] = old[key];
  } catch {
  }
  var enabled = false;
  var host;
  var duo = false;
  var visible = false;
  var modal = false;
  var level = 1;
  var oldLevel = -1;
  var ratio = 1;
  var hasShadow = true;
  var installPrompt = null;
  var frames = 0;
  var start = 0;
  var cooldown = 0;
  var idle = 0;
  var focus = null;
  var lastHint = 0;
  var graphics = ["流畅", "均衡", "高清"];
  var paths = {
    tablet: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM10 18h4",
    close: "M6 6l12 12M6 18 18 6",
    jump: "M12 18V4m-7 7 7-7 7 7M4 20h16",
    use: "M9 12V4a1.6 1.6 0 0 1 3.2 0v6-1a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v1a1.5 1.5 0 0 1 3 0v2q0 8-7 8h-2q-3 0-6-4l-4-6q1-3 4-1L9 14Z",
    pen: "M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4M12 21h9",
    home: "M3 10 12 3l9 7v10H3ZM9 20v-7h6v7",
    group: "M10 6H5v5M5 6l5 5m4-5h5v5m0-5-5 5M5 14v5h5m-5 0 5-5m4 5h5v-5m0 5-5-5",
    full: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
    line: "M4 20 20 4",
    box: "M4 5h16v14H4Z",
    circle: "M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18",
    undo: "M9 4 3 10l6 6M4 10h10q7 0 7 8v2",
    redo: "m15 4 6 6-6 6m5-6H10q-7 0-7 8v2",
    eraser: "m3 13 10-10 8 8-10 10H9Zm4-4 8 8M9 21h12",
    clean: "M4 7h16m-14 0 1 14h10l1-14M9 7V3h6v4m-5 4v6m4-6v6"
  };
  var icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
  var css = doc.createElement("style");
  css.textContent = tablet_default;
  doc.head.append(css);
  body.classList.add("tb-" + site);
  function el(tag2, id, parent = body) {
    const n = doc.createElement(tag2);
    n.id = id;
    parent.append(n);
    return n;
  }
  var intro = el("div", "tb-intro", $(math ? "#title" : cn ? "#title .tcard" : "#title .tWrap"));
  var titleActions = $(math ? ".title-actions" : cn ? ".start-row" : ".nameRow");
  titleActions.after(intro);
  intro.innerHTML = `<button type="button" id="tb-setup">${icon("tablet")}<span></span><b>›</b></button><span class="tb-tutorial">左右分区可双人同玩 · 单指转视角 · 双指缩放</span>`;
  var overlay = el("div", "tb-controls");
  overlay.hidden = true;
  function playerControls(n) {
    return `<div class="tb-bank tb-${n}" data-player="${n}">
 <div class="tb-stick" role="group" aria-label="${n}P 移动摇杆"><div class="tb-track"></div><div class="tb-knob">${n}P</div></div>
 <div class="tb-act"><button class="tb-jump" data-play="jump" aria-label="${n}P 跳跃">${icon("jump")}<span>跳跃</span></button><button class="tb-use" data-play="use" aria-label="${n}P 互动">${icon("use")}<span>互动</span></button></div>
 </div>`;
  }
  overlay.innerHTML = playerControls(1) + playerControls(2) + `<div id="tb-dock">
 <button id="tb-group" aria-label="集合两位玩家">${icon("group")}<span>集合</span></button>
 <button id="tb-pen" aria-label="打开手写板">${icon("pen")}<span>手写板</span></button>
 <button id="tb-menu" aria-label="平板设置">${icon("tablet")}<span>平板</span></button></div>
 <div id="tb-note" role="status" hidden></div>`;
  var dialog = el("dialog", "tb-sheet");
  dialog.setAttribute("aria-labelledby", "tb-name");
  dialog.innerHTML = `<header><div id="tb-heading"></div><h2 id="tb-name"></h2><button id="tb-done" aria-label="关闭并返回">${icon("close")}</button></header><section id="tb-content"></section>`;
  var inner = by("tb-content");
  var pads = [...overlay.querySelectorAll(".tb-bank")];
  function save() {
    try {
      localStorage.setItem(version, JSON.stringify(prefs));
    } catch {
    }
  }
  var paper = notebook(site, prefs, save, icon);
  function note(text) {
    const b = by("tb-note");
    b.textContent = text;
    b.hidden = false;
    clearTimeout(lastHint);
    lastHint = setTimeout(() => b.hidden = true, 2e3);
  }
  var zero = () => ({ x: 0, y: 0, run: false });
  var hands = pads.map((p) => ({ stick: p.querySelector(".tb-stick"), knob: p.querySelector(".tb-knob"), use: p.querySelector(".tb-use"), id: null, axes: zero(), route: [], marker: null, remaining: Infinity, stall: 0 }));
  var pointers = /* @__PURE__ */ new Map();
  function cancelPath(hand) {
    hand.route = [];
    if (hand.marker) hand.marker.visible = false;
    hand.remaining = Infinity;
    hand.stall = 0;
  }
  function release(h) {
    h.axes = zero();
    h.id = null;
    h.knob.style.transform = "";
    h.stick.classList.remove("tb-held");
  }
  function reset() {
    for (const h of hands) {
      release(h);
      cancelPath(h);
    }
    pointers.clear();
    body.classList.remove("tb-moving");
    idle = 0;
  }
  function show(on) {
    const active = enabled && on && !modal;
    if (visible === active) return;
    visible = active;
    overlay.hidden = !active;
    body.classList.toggle("tb-explore", active);
    if (!active) {
      reset();
      by("tb-note").hidden = true;
    }
  }
  function apply() {
    enabled = prefs.mode === "on" || prefs.mode !== "off" && device.tablet;
    body.classList.toggle("tb-enabled", enabled);
    body.classList.toggle("tb-big", prefs.size === "large");
    $("#tb-setup span").textContent = enabled ? device.label + "模式 · 已开启" : "平板模式";
    by("tb-setup").setAttribute("aria-pressed", String(enabled));
    oldLevel = -1;
    level = 1;
    frames = 0;
    cooldown = performance.now() + 4e3;
    reset();
    show(false);
    if (host) quality();
  }
  function quality() {
    if (!host) return;
    const i = enabled ? prefs.quality === "auto" ? level : Number(prefs.quality) : -1;
    const shadows = host.shadows?.() ?? hasShadow;
    const renderer = host.renderer();
    const wantShadow = shadows && i !== 0;
    if (i === oldLevel && renderer.shadowMap.enabled === wantShadow) return;
    oldLevel = i;
    const budget = [125e4, 235e4, 395e4][i];
    const scale = i < 0 ? ratio : Math.max(0.65, Math.min(devicePixelRatio || 1, [1, 1.45, 2][i], Math.sqrt(budget / (innerWidth * innerHeight))));
    if (Math.abs(renderer.getPixelRatio() - scale) > 0.01) renderer.setPixelRatio(scale);
    if (renderer.shadowMap.enabled !== wantShadow) {
      renderer.shadowMap.enabled = wantShadow;
      host.scene().traverse((o) => {
        if (o.material) for (const m of [].concat(o.material)) m.needsUpdate = true;
      });
    }
  }
  function full() {
    return !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  }
  var standalone = () => !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  var canFull = () => !!(doc.documentElement.requestFullscreen || doc.documentElement.webkitRequestFullscreen);
  function homeAdvice() {
    if (standalone()) return "已从主屏幕打开。";
    if (device.label === "iPad") return "在 Safari 点分享，选择「添加到主屏幕」。从新图标打开可隐藏浏览器工具栏。";
    if (device.label === "华为平板") return "在华为浏览器菜单中选择「添加到桌面」或「添加至主屏幕」。具体选项取决于系统与浏览器版本。";
    return "在浏览器的分享或更多菜单中选择「添加到主屏幕」或「安装应用」。";
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    if (device.tablet || enabled) {
      e.preventDefault();
      installPrompt = e;
    }
  });
  function option(key, label, choices2) {
    return `<fieldset><legend>${label}</legend><div class="tb-options">${choices2.map(([v, t]) => `<button data-pref="${key}" data-val="${v}" aria-pressed="${String(prefs[key]) === v}">${t}</button>`).join("")}</div></fieldset>`;
  }
  function settings() {
    const fs = full();
    inner.innerHTML = `${option("mode", "操作模式", [["auto", "自动识别"], ["on", "平板触控"], ["off", "原有布局"]])}
    <div class="tb-how"><b>${device.label}模式${enabled ? "已开启" : "未开启"}</b><p>${enabled ? "双人时，左边控制 1P，右边控制 2P。摇杆推到底奔跑。拖动画面转向，双指开合调整远近。" : "选「平板触控」可打开双人摇杆、手写板和画质设置。回到原有布局后，可在标题页重新开启。"}</p></div>
    ${option("quality", "画质" + (enabled && prefs.quality === "auto" ? " · 当前" + graphics[level] : ""), [["auto", "自动"], ["0", "流畅"], ["1", "均衡"], ["2", "高清"]])}
    ${option("size", "触控按键", [["normal", "标准"], ["large", "加大"]])}
    <div class="tb-toggles"><label><input type="checkbox" data-check="tap" ${prefs.tap ? "checked" : ""}> 点地面行走</label><label><input type="checkbox" data-check="hide" ${prefs.hide ? "checked" : ""}> 移动时精简界面</label></div>
    <p>轻点附近空地会绕开障碍。双人时按点击位置的左右半屏分配角色，推摇杆即可接管。</p>
    <div class="tb-options tb-bottom">${canFull() || fs ? `<button id="tb-full">${icon("full")}${fs ? "退出全屏" : "进入全屏"}</button>` : ""}${installPrompt && !standalone() ? `<button id="tb-install">${icon("home")}安装</button>` : ""}<button id="tb-return">完成</button></div>
    <p id="tb-install-tip" role="status"></p>`;
    by("tb-install-tip").textContent = homeAdvice();
    for (const b of inner.querySelectorAll("[data-pref]")) b.onclick = () => {
      prefs[b.dataset.pref] = b.dataset.val;
      save();
      apply();
      const y = inner.scrollTop;
      settings();
      inner.scrollTop = y;
      inner.querySelector(`[data-pref="${b.dataset.pref}"][aria-pressed=true]`)?.focus({ preventScroll: true });
    };
    for (const b of inner.querySelectorAll("[data-check]")) b.onchange = () => {
      prefs[b.dataset.check] = b.checked;
      save();
    };
    by("tb-return").onclick = close;
    if (by("tb-full")) by("tb-full").onclick = async () => {
      const entering = !full(), target = entering ? doc.documentElement : doc;
      const fn = entering ? target.requestFullscreen || target.webkitRequestFullscreen : doc.exitFullscreen || doc.webkitExitFullscreen;
      const fallback = () => {
        if (!modal && !window.islandPlay?.active) open("settings");
        const tip = by("tb-install-tip");
        if (tip) tip.textContent = "浏览器未能保持全屏。" + homeAdvice();
      };
      close();
      try {
        await fn.call(target);
        if (entering) setTimeout(() => {
          if (!full() && !modal && !doc.hidden) fallback();
        }, 650);
      } catch {
        fallback();
      }
    };
    if (by("tb-install")) by("tb-install").onclick = async () => {
      const p = installPrompt;
      installPrompt = null;
      try {
        await p.prompt();
        await p.userChoice;
      } catch {
      }
      if (modal) settings();
    };
  }
  function selectedQuestion() {
    const candidates = math ? [".ch-prompt", "#modal-card h2"] : cn ? [".qprompt", ".mhead h2"] : ["#dEn", "#mBox h2", "#cTitle"];
    for (const selector of candidates) {
      const el2 = $(selector);
      if (el2?.getClientRects().length && el2.innerText.trim()) return el2.innerText.trim().slice(0, 280);
    }
    return "";
  }
  function open(kind) {
    if (modal || window.islandPlay?.active) return;
    focus = doc.activeElement;
    modal = true;
    show(false);
    reset();
    host?.reset();
    dialog.classList.toggle("tb-writing-mode", kind === "pen");
    by("tb-heading").innerHTML = icon(kind === "pen" ? "pen" : "tablet");
    by("tb-name").textContent = kind === "pen" ? paper.name : device.label + "设置";
    if (kind === "pen") paper.mount(inner, selectedQuestion());
    else settings();
    inner.scrollTop = 0;
    dialog.showModal();
    by("tb-done").focus({ preventScroll: true });
  }
  function close() {
    if (!modal) return;
    paper.finish();
    dialog.close();
    modal = false;
    reset();
    host?.reset();
    if (focus?.isConnected) focus.focus({ preventScroll: true });
    focus = null;
    start = 0;
    cooldown = performance.now() + 1500;
  }
  by("tb-done").onclick = close;
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  by("tb-setup").onclick = by("tb-menu").onclick = () => open("settings");
  by("tb-pen").onclick = () => open("pen");
  by("tb-group").onclick = () => {
    if (visible && host.ready() && duo) {
      reset();
      host.recall();
    }
  };
  window.addEventListener("keydown", (e) => {
    if (!modal) return;
    e.stopImmediatePropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.target.matches?.(".tb-copy") && e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      inner.querySelector(".tb-use")?.click();
    }
  }, true);
  function bindStick(hand, index) {
    const stick = hand.stick;
    const move = (e) => {
      if (hand.id !== e.pointerId) return;
      const rect2 = stick.getBoundingClientRect(), r = rect2.width * 0.35;
      const dx = e.clientX - rect2.left - rect2.width / 2, dy = e.clientY - rect2.top - rect2.height / 2;
      const k = Math.min(1, r / (Math.hypot(dx, dy) || 1));
      hand.axes = stickValue(dx, dy, r);
      hand.knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
    };
    stick.onpointerdown = (e) => {
      if (!visible || !host.ready() || hand.id !== null) return;
      e.preventDefault();
      cancelPath(hand);
      hand.id = e.pointerId;
      stick.classList.add("tb-held");
      try {
        stick.setPointerCapture(e.pointerId);
      } catch {
      }
      move(e);
    };
    stick.onpointermove = move;
    stick.onpointerup = stick.onpointercancel = stick.onlostpointercapture = (e) => {
      if (hand.id === e.pointerId) release(hand);
    };
    for (const b of pads[index].querySelectorAll("button")) {
      const run = () => {
        if (!visible || !host.ready() || index && !duo) return;
        if (b.dataset.play === "jump") host.jump(index);
        else if (host.near(index)) {
          cancelPath(hand);
          host.interact(index);
          if (!host.ready()) show(false);
        } else note("先靠近人物或互动目标");
      };
      b.onpointerdown = (e) => {
        e.preventDefault();
        try {
          b.setPointerCapture(e.pointerId);
        } catch {
        }
        run();
      };
      b.onclick = (e) => {
        if (e.detail === 0 && !e.pointerType) run();
      };
    }
  }
  hands.forEach(bindStick);
  function walk(x, y) {
    const which = duo && x > innerWidth / 2 ? 1 : 0, hand = hands[which];
    if (hand.id !== null) return;
    cancelPath(hand);
    if (host.tapObject?.(x, y, which)) return;
    if (!prefs.tap) return;
    const T4 = window.THREE, ray = new T4.Raycaster(), rect2 = host.canvas.getBoundingClientRect();
    ray.setFromCamera(new T4.Vector2(2 * (x - rect2.left) / rect2.width - 1, 1 - 2 * (y - rect2.top) / rect2.height), host.camera);
    let goal;
    if (host.terrain) goal = ray.intersectObject(host.terrain, false)[0]?.point;
    else {
      const plane = new T4.Plane(new T4.Vector3(0, 1, 0), 0);
      goal = ray.ray.intersectPlane(plane, new T4.Vector3());
      if (goal) {
        const height = host.ground(goal.x, goal.z);
        if (height != null) {
          plane.constant = -height;
          goal = ray.ray.intersectPlane(plane, new T4.Vector3());
        }
      }
    }
    const from = host.players()[which];
    if (!goal || !from || host.ground(goal.x, goal.z) == null || Math.hypot(from.x - goal.x, from.z - goal.z) > 28) return note("请点附近可通行的地面");
    if (Math.hypot(from.x - goal.x, from.z - goal.z) < 0.25) return;
    hand.route = footpath(from, goal, host.passable);
    if (!hand.route.length) return note("这条路走不通，换个落点试试");
    if (!hand.marker) {
      hand.marker = new T4.Mesh(new T4.RingGeometry(0.29, 0.42, 28).rotateX(-Math.PI / 2), new T4.MeshBasicMaterial({ color: which ? 16745261 : 2128639, transparent: true, opacity: 0.9, side: T4.DoubleSide, depthWrite: false }));
      host.scene().add(hand.marker);
    }
    const dest = hand.route.at(-1);
    hand.marker.position.set(dest.x, (host.ground(dest.x, dest.z) ?? 0) + 0.09, dest.z);
    hand.marker.visible = true;
  }
  function gestures(canvas) {
    const gap = () => {
      const [a, b] = pointers.values();
      return Math.max(12, Math.hypot(a.x - b.x, a.y - b.y));
    };
    const listen = (name, fn) => canvas.addEventListener(name, (e) => {
      if (!visible || !host.ready() || e.pointerType === "mouse" && e.button > 0) return;
      e.stopImmediatePropagation();
      if (e.cancelable) e.preventDefault();
      fn(e);
    }, { capture: true, passive: false });
    listen("pointerdown", (e) => {
      if (pointers.size >= 2) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: 0, time: performance.now() });
      if (pointers.size === 2) for (const p of pointers.values()) p.moved = Infinity;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
      }
    });
    listen("pointermove", (e) => {
      const p = pointers.get(e.pointerId);
      if (!p) return;
      const d = pointers.size === 2 ? gap() : 0, dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.moved += Math.hypot(dx, dy);
      p.x = e.clientX;
      p.y = e.clientY;
      if (d) host.zoom(d / gap());
      else if (p.moved > 5) host.look(dx, dy);
    });
    const end = (e) => {
      const p = pointers.get(e.pointerId);
      pointers.delete(e.pointerId);
      if (p && e.type === "pointerup" && p.moved < 9 && performance.now() - p.time < 450) walk(e.clientX, e.clientY);
    };
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) listen(type, end);
  }
  function movement(i, pos, yaw, manual, dt) {
    const h = hands[i];
    if (!visible) return null;
    if (manual || h.id !== null) cancelPath(h);
    if (!h.route.length) return h.axes;
    let dx, dz, len;
    while (h.route.length) {
      dx = h.route[0].x - pos.x;
      dz = h.route[0].z - pos.z;
      len = Math.hypot(dx, dz);
      if (len > 0.29) break;
      h.route.shift();
      h.stall = 0;
      h.remaining = Infinity;
    }
    if (!h.route.length) {
      cancelPath(h);
      return h.axes;
    }
    if (len < h.remaining - 0.035) {
      h.stall = 0;
      h.remaining = len;
    } else h.stall += dt;
    if (h.stall > 0.82) {
      cancelPath(h);
      return h.axes;
    }
    const k = Math.min(1, len * 1.3) / len, c = Math.cos(yaw), s = Math.sin(yaw);
    return { x: (c * dx - s * dz) * k, y: (-s * dx - c * dz) * k, run: false };
  }
  var quizButton = doc.createElement("button");
  quizButton.id = "tb-quiz-pen";
  quizButton.type = "button";
  quizButton.title = "手写板";
  quizButton.setAttribute("aria-label", "手写板");
  quizButton.innerHTML = icon("pen");
  quizButton.onclick = () => open("pen");
  function quiz() {
    if (!enabled || !host || visible || window.islandPlay?.active) {
      quizButton.remove();
      return;
    }
    const bar = math ? $("#challenge:not([hidden]) .ch-head,#modal:not([hidden]) .course-header") : cn ? $("#modal:not([hidden]) .mhead") : $("#dialog:not([hidden]) #dHead,#modal:not([hidden]) .mTop");
    if (!bar) {
      quizButton.remove();
      return;
    }
    if (quizButton.parentNode !== bar) bar.insertBefore(quizButton, bar.lastElementChild);
  }
  var changes = new MutationObserver(quiz);
  for (const id of ["modal", "dialog", "challenge"]) if (by(id)) changes.observe(by(id), { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
  function frame(dt) {
    if (modal) return true;
    if (!host || !enabled) return false;
    const active = host.ready() && !window.islandPlay?.active;
    if (active && cn && host.renderer().shadowMap.enabled !== (!!host.shadows() && oldLevel !== 0)) quality();
    if (duo !== host.duo()) {
      duo = host.duo();
      reset();
      overlay.classList.toggle("tb-pair", duo);
    }
    if (active !== visible) {
      show(active);
      quiz();
      start = 0;
    }
    if (!active) return false;
    let moving = false;
    for (let i = 0; i < (duo ? 2 : 1); i++) {
      const h = hands[i], on = !!host.near(i);
      if (h.use.classList.contains("tb-lit") !== on) h.use.classList.toggle("tb-lit", on);
      if (h.axes.x || h.axes.y || h.route.length) moving = true;
    }
    idle = moving ? 0.9 : Math.max(0, idle - dt);
    const hide = prefs.hide && idle > 0;
    if (body.classList.contains("tb-moving") !== hide) body.classList.toggle("tb-moving", hide);
    if (prefs.quality === "auto" && !doc.hidden) {
      const now = performance.now();
      if (!start || now < cooldown) {
        start = now;
        frames = 0;
      } else if (++frames >= 70 || now - start >= 3200) {
        const next = assignLevel(level, (now - start) / frames);
        if (level !== next) {
          level = next;
          quality();
          cooldown = now + 1e4;
        }
        start = now;
        frames = 0;
      }
    }
    return false;
  }
  function resize() {
    reset();
    paper.finish();
    start = 0;
    oldLevel = -1;
    quality();
  }
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", reset);
  window.addEventListener("blur", () => {
    reset();
    paper.finish();
    start = 0;
  });
  doc.addEventListener("visibilitychange", () => {
    reset();
    paper.finish();
    start = 0;
  });
  window.addEventListener("pagehide", reset);
  apply();
  window.islandTablet = {
    attach(adapter) {
      host = adapter;
      ratio = host.renderer().getPixelRatio();
      hasShadow = host.renderer().shadowMap.enabled;
      gestures(host.canvas);
      quality();
      frame(0);
    },
    frame,
    movement,
    reset,
    quality,
    close,
    get enabled() {
      return enabled;
    },
    get active() {
      return modal;
    }
  };

  // play.css
  var play_default = ":host{display:block;width:100%;min-width:0;text-align:left;letter-spacing:normal;touch-action:pan-y;color-scheme:light;--ink:#123449;--sea:#096d71;--mist:#e3f3ee;--paper:#fffefa;--gold:#ffca54;--muted:#496676;--p1:#155eb6;--p2:#b0451c;--line:#cbdfdf;--base:system-ui,'PingFang SC','Microsoft YaHei',sans-serif;--heading:'Fredoka','ZCOOL KuaiLe','PingFang SC',sans-serif}\n*{box-sizing:border-box}button{font:inherit;cursor:pointer;touch-action:manipulation;color:inherit;border:0;background:none;padding:0;border-radius:10px;position:relative}button:disabled{cursor:default;opacity:.52}button:focus-visible{outline:3px solid var(--sea);outline-offset:3px}button:hover:not(:disabled){filter:brightness(.96)}button:active:not(:disabled){transform:translateY(1px)}\n.ip-shell{background:var(--paper);font:15px/1.55 var(--base);color:var(--ink);border:3px solid var(--ink);border-radius:22px;overflow:hidden;isolation:isolate;user-select:none;-webkit-user-select:none}\n.ip-shell.chinese{--ink:#302e28;--sea:#17614e;--mist:#ebefe1;--line:#d8cdb7;--paper:#fffbf1;--gold:#f2c572;--heading:'Ma Shan Zheng','Kaiti SC',serif}\n.ip-shell.english{--ink:#0c3541;--sea:#086e6d;--mist:#def4ee;--paper:#fbf9f0;--gold:#ffc845}\n.ip-body{max-height:calc(94vh - 6px);max-height:calc(94dvh - 6px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scroll-padding:76px 12px 20px;scrollbar-width:thin}\nh2,h3,h4,p{margin:0}h2,h3{font:700 clamp(21px,3vw,29px)/1.32 var(--heading);overflow-wrap:anywhere}.chinese :is(h2,h3){font-weight:400}h3{font-size:21px;margin-block:12px 7px}p{color:var(--muted);line-height:1.7;margin-top:5px}small{font-size:13px;color:var(--muted)}.sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}\n.ip-flex,.ip-row,.ip-bar,.ip-heading,.ip-bank,.ip-level-dots,.ip-story,.ip-result,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ip-row{justify-content:center;gap:8px}.ip-heading{justify-content:space-between;margin-bottom:18px}.ip-bar{padding:12px 20px;gap:12px;background:var(--ink);color:white;position:sticky;top:0;z-index:8;flex-wrap:nowrap}.ip-brand{font:700 clamp(18px,3vw,24px)/1.3 var(--heading);letter-spacing:.02em}.ip-spacer{flex:1}.ip-bar>svg{width:40px;height:38px}.ip-close{width:36px;height:36px;font-size:23px;line-height:1;border:1px solid #ffffff50;flex:none}.ip-bank{gap:6px;font-size:14px;white-space:nowrap;flex-wrap:nowrap}.ip-bank svg{width:28px;height:28px}.ip-bank b{font-size:20px;color:var(--gold)}\nnav{padding:10px 21px;gap:8px;justify-content:flex-start;border-bottom:1px solid var(--line)}nav button{padding:8px 18px;font-weight:700}nav .ip-selected{background:var(--ink);color:var(--paper)}.ip-new:after{content:'';position:absolute;right:4px;top:4px;width:8px;height:8px;background:#e95c39;border:1px solid white;border-radius:50%}\nmain{padding:20px 24px 22px;background:var(--paper);min-width:0;overflow-wrap:anywhere}.ip-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:14px 0}.ip-tilegame{background:white;border:1.5px solid var(--line);text-align:left;border-radius:16px;padding:14px 14px 14px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 3px var(--line);transition:border-color .16s,transform .16s}.ip-tilegame:hover:not(:disabled){border-color:var(--sea);transform:translateY(-2px)}.ip-desc{display:grid;gap:4px;min-width:0;flex:1}.ip-desc b{font-size:17px;line-height:1.25}.ip-desc small{line-height:1.5}.ip-kicker{font-size:12px;color:var(--sea);font-weight:750}.ip-cover,.ip-portrait,.ip-medal{display:grid;place-items:center;border-radius:50%;background:#def3ec;flex:none}.ip-cover{width:clamp(54px,7.3vw,80px);aspect-ratio:1}.ip-cover svg{height:auto;width:83%}.ip-tilegame:nth-child(3n+2) .ip-cover{background:#ffedcf}.ip-tilegame:nth-child(3n) .ip-cover{background:#e2f0ff}.ip-recommended{background:linear-gradient(135deg,#eafaf5,#fffefa);border-color:var(--sea)}.ip-level-dots{gap:4px;color:var(--muted);font-size:12px}.ip-level-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.ip-level-dots i.lit{background:#f4b02c;border:1px solid #dc9217}.ip-level-dots i:last-child{margin-right:4px}.ip-progress{font:600 14px var(--base);color:var(--sea);vertical-align:middle;white-space:nowrap}.ip-btn,.ip-tile{border:1.5px solid var(--line);background:white;color:var(--ink);border-radius:11px;padding:9px 13px;font-weight:650;line-height:1.4;min-height:42px;box-shadow:0 2px var(--line);min-width:0;overflow-wrap:anywhere}.ip-btn:not(:disabled):hover,.ip-tile:hover{border-color:var(--sea)}.ip-primary,.ip-tile.on{background:var(--gold);border-color:var(--ink);box-shadow:0 3px var(--ink)}.ip-active,.ip-tile.ok{background:var(--mist);color:var(--sea);border-color:var(--sea);opacity:1!important}.ip-bar .ip-btn{background:#ffffff14;color:white;border:1px solid #ffffff57;box-shadow:none;min-height:34px;padding:5px 11px}\n.ip-play{display:grid;grid-template-columns:minmax(0,2.3fr) minmax(242px,1fr);align-items:start;gap:20px}.ip-panel{display:grid;gap:14px;min-width:0}.ip-task{font-size:16px;line-height:1.65;font-weight:650;white-space:pre-line}.ip-roles>span{display:inline-flex;gap:5px;align-items:center;font-weight:650;font-size:13px}.ip-pill{display:inline-flex;align-items:center;justify-content:center;font:700 12px/1.45 var(--base);border-radius:6px;padding:1px 6px;vertical-align:middle;white-space:nowrap;flex:none}.ip-b1{background:var(--p1);color:white}.ip-b2{background:var(--p2);color:white}.ip-actions,.ip-builders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ip-actions:empty{display:none}.ip-actions .ip-btn{padding:9px 7px;min-height:46px}.ip-actions .wide{grid-column:1/-1}.ip-feedback,.ip-flash{background:var(--mist);padding:11px 13px;border-radius:12px;font-size:14px;line-height:1.65;color:var(--ink);white-space:pre-line}.ip-flash{margin-bottom:13px;font-weight:650}.ip-warn{background:#ffe8cb;color:#732d0b;padding:9px 16px}.ip-extras{gap:7px}.ip-extras .ip-btn{font-size:13px;flex:1;min-width:55px;padding:7px 5px;min-height:36px}.ip-board{width:100%;min-width:0;display:grid;align-items:center;position:relative;align-self:center;container-type:inline-size}.ip-board svg{max-width:100%;height:auto}.ip-scene{position:relative;width:100%;min-width:0;display:block;overflow:hidden;background:var(--mist);color:var(--ink);padding:clamp(10px,2vw,20px);border-radius:16px;text-align:center}.ip-note{font-size:14px;line-height:1.6;color:var(--muted)}.ip-complete{pointer-events:none;margin:20px auto 0;max-width:630px}.ip-result,.ip-story{padding:clamp(16px,3vw,28px);background:var(--mist);border-radius:18px;gap:20px;flex-wrap:nowrap}.ip-story>div,.ip-result>div{flex:1;min-width:0}.ip-medal{max-width:105px;background:#fff8cb;aspect-ratio:1;animation:pop .38s ease}.ip-medal svg,.ip-portrait svg{width:85%;height:auto}.ip-story>svg{max-width:24%;height:auto}.ip-results{justify-content:center;margin:20px 0 4px}\n.ip-companion{background:var(--mist);border-radius:16px;text-align:center;padding:20px 10px}.ip-companion .ip-flex{justify-content:center}.ip-portrait{margin:auto;background:var(--paper);width:108px;height:108px}.ip-village{border-radius:18px;padding:0 5% 2%;background:linear-gradient(#94dcee 0%,#f6f7d9 30%,#58c7d1 30%,#2489a8 100%);text-align:center;overflow:hidden}.ip-sky{display:flex;align-items:center;justify-content:space-between;padding-left:4%;height:clamp(55px,12cqw,90px);font-size:clamp(13px,3cqw,19px);font-weight:800}.ip-sky svg{width:14%}.ip-lot{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-radius:14% / 17%;border:7px solid #ffde93;overflow:hidden;background:#9ed879;box-shadow:0 7px #b77c50,0 15px #9aede869}.ip-cell{display:grid;place-items:center;width:100%;min-width:0;aspect-ratio:1.35;border:1px dashed #4a995683;color:#27614395;border-radius:0;font-size:20px}.ip-cell.shore{background:#ffe2a5}.ip-cell:hover{background:#fff5b1}.ip-cell svg{height:100%;width:100%;position:absolute;inset:0;filter:drop-shadow(1px 3px 1px #14384b42)}.ip-shore{font-size:13px;color:white;padding:17px 0 3px}.ip-builders .ip-btn{font-size:14px;display:flex;align-items:center;justify-content:center;gap:4px;padding:6px}.ip-builders .ip-btn svg{width:34px;height:34px;flex:none}.ip-builders small{display:block;font-size:12px;font-weight:500}\n.ip-chart{background:#76d3dd;position:relative}.ip-archipelago{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:2px solid var(--ink);border-radius:12px;overflow:hidden;margin-bottom:9px}.ip-sea-cell{position:relative;display:flex;align-items:center;justify-content:center;border:1px dashed #20778b77;background:#a5e2e3;aspect-ratio:1.3}.ip-sea-cell small{position:absolute;left:3px;top:0;font:700 11px/1.4 var(--base)}.ip-sea-cell svg{position:absolute;max-width:75%;height:85%;top:11%;left:13%}.ip-goal1{box-shadow:inset 0 0 0 4px var(--p1);background:#bbdaff}.ip-goal2{box-shadow:inset 0 0 0 4px var(--p2);background:#ffcc9b}.ip-boat{z-index:1;color:white;border:2px solid white;border-radius:50%;padding:4px;font-size:clamp(11px,3cqw,17px);box-shadow:0 2px var(--ink)}.ip-label-1,.ip-label-2{background:var(--paper);border-radius:12px;padding:4px 11px;font-size:14px}.ip-label-1{color:var(--p1)}.ip-label-2{color:var(--p2)}.ip-market{margin-bottom:15px}\n.ip-footnote,footer{font-size:13px;color:var(--muted);line-height:1.75}footer{border-top:1px solid var(--line);background:var(--paper);padding:12px 22px}footer span{display:inline-block}.ip-body [data-p1],.ip-body [data-p2]{outline:3px solid var(--p1)!important;outline-offset:1px}.ip-body [data-p2]{outline-color:var(--p2)!important}.ip-body [data-p1][data-p2]{outline-color:var(--p1)!important;box-shadow:inset 0 0 0 3px var(--p2)!important}.ip-body .ip-cell:is([data-p1],[data-p2]){outline-offset:-4px}\n.ip-market{padding:10px 16px;border-radius:16px;background:#173d52;gap:12px}.ip-market svg{width:65px;height:65px}.ip-market button:disabled{opacity:.76}\n.ip-diorama{display:block;width:min(100%,840px);height:auto;max-height:58vh;object-fit:contain;border-radius:18px;margin:auto;background:#82d9e4}\n.ip-board [data-act]{cursor:pointer;touch-action:manipulation}.ip-board [data-act][disabled]{cursor:default}\n@keyframes pop{from{opacity:.4;transform:scale(.66) rotate(-15deg)}to{opacity:1;transform:none}}\n@media(max-width:900px){.ip-grid{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:15px}.ip-play{gap:14px;grid-template-columns:minmax(0,1.7fr) minmax(218px,1fr)}.ip-panel{gap:10px}.ip-brand{font-size:19px}.ip-task{font-size:15px}.ip-bar{padding:10px 14px}.ip-portrait{width:76px;height:76px}.ip-tilegame{padding:12px}}\n@media(max-width:700px){.ip-play{display:flex;flex-direction:column;gap:12px}.ip-panel{width:100%}.ip-board{align-self:auto}.ip-bar{padding:9px;gap:6px}.ip-bank{font-size:12px;gap:3px}.ip-bank b{font-size:16px}.ip-bank svg,.ip-bar>svg{width:22px;height:22px}.ip-brand{font-size:16px}.ip-btn{font-size:14px}.ip-heading{margin-bottom:11px;gap:8px}.ip-heading h2{font-size:21px}.ip-heading p{font-size:14px}.ip-levels .ip-btn{min-height:34px;padding:6px 9px;font-size:13px}main{padding:12px}.ip-grid{gap:11px}.ip-extras .ip-btn{min-height:39px}.ip-tilegame{gap:10px}.ip-actions .ip-btn{min-height:42px}.ip-builders{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ip-builders .ip-btn{font-size:12px;flex-wrap:wrap}.ip-builders .ip-btn svg{width:26px;height:26px}.ip-desc b{font-size:16px}.ip-desc small{font-size:12px}nav{gap:3px;padding:9px 8px}nav button{padding:8px 3px;flex:1;font-size:14px;white-space:nowrap}nav button:first-child{flex:1.32}.ip-level-dots{font-size:11px}.ip-results{gap:7px;margin-top:12px}.ip-result{gap:10px;padding:14px}.ip-medal{max-width:58px}footer{padding:10px 12px;font-size:12px}.ip-story{gap:8px}.ip-story p,.ip-result p{font-size:14px}}\n@media(max-width:545px){.ip-grid{grid-template-columns:minmax(0,1fr)}.ip-cover{width:64px}.ip-tilegame{padding:10px}.ip-companion{display:grid;grid-template-columns:72px 1fr;align-items:center;gap:9px;text-align:left;padding:12px}.ip-companion .ip-flex{justify-content:flex-start}.ip-companion h3{margin:0}.ip-portrait{grid-row:span 2;width:68px;height:68px}.ip-companion .ip-btn{padding:7px 9px}.ip-sea-cell small{font-size:9px}.ip-boat{padding:3px}.ip-label-1,.ip-label-2{font-size:12px}}\n@media(max-width:380px){.ip-bar>svg,.ip-bank svg{display:none}.ip-brand{font-size:14px}.ip-bar .ip-btn{font-size:12px;padding-inline:7px}.ip-actions .ip-btn{font-size:13px}.ip-scene{padding:9px}.ip-pill{font-size:11px;padding:1px 4px}}\n.tablet :is(nav button,.ip-btn,.ip-close,.ip-extras .ip-btn,.ip-levels .ip-btn){min-height:44px;min-width:44px;touch-action:manipulation}\n.tablet .ip-actions .ip-btn{min-height:53px}.tablet .ip-roles{gap:12px}.tablet .ip-pill{font-size:14px;min-height:23px}\n@media(orientation:portrait) and (min-width:701px){.tablet .ip-play{display:flex;flex-direction:column}.tablet .ip-board,.tablet .ip-panel{width:100%;max-width:650px;align-self:center}.tablet .ip-actions,.tablet .ip-builders{grid-template-columns:repeat(3,minmax(0,1fr))}.tablet .ip-play{gap:14px}.tablet .ip-panel{gap:12px}.tablet .ip-flex.ip-roles{justify-content:center}.tablet .ip-board .ip-scene>svg{max-height:39vh}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n";

  // sculpt.js
  var sculpt_exports = {};
  __export(sculpt_exports, {
    boot: () => boot,
    contact: () => contact,
    face: () => face,
    jacket: () => jacket,
    pack: () => pack,
    profile: () => profile,
    rounded: () => rounded,
    sculpt: () => sculpt,
    sleeve: () => sleeve,
    trailHat: () => trailHat,
    turf: () => turf
  });
  var T = globalThis.THREE;
  var forms = /* @__PURE__ */ new Map();
  var models = /* @__PURE__ */ new Map();
  var cached = (map, id, make) => {
    if (!map.has(id)) map.set(id, make());
    return map.get(id);
  };
  var clay = () => cached(forms, "clay", () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0 }));
  var ball = (u, v) => cached(forms, `ball${u}:${v}`, () => new T.SphereGeometry(1, u, v));
  function rounded(w, h, d, r) {
    return cached(forms, `box${[w, h, d, r]}`, () => {
      const geo = new T.BoxGeometry(w, h, d, 3, 3, 3), p = geo.attributes.position, n = geo.attributes.normal;
      const q = new T.Vector3(), s = new T.Vector3(), v = new T.Vector3();
      const half = new T.Vector3(w, h, d).multiplyScalar(0.5);
      const radius = Math.min(0.99 * Math.min(half.x, half.y, half.z), r);
      for (let i = 0; i < p.count; i++) {
        q.fromBufferAttribute(p, i);
        for (const k of ["x", "y", "z"]) {
          s[k] = Math.sign(q[k]) * (half[k] - radius);
          v[k] = Math.abs(q[k]) > half[k] * 0.65 ? Math.sign(q[k]) : 0;
        }
        v.normalize();
        s.addScaledVector(v, radius);
        p.setXYZ(i, s.x, s.y, s.z);
        n.setXYZ(i, v.x, v.y, v.z);
        const uv = geo.attributes.uv, face2 = Math.floor(i / 16);
        const u = face2 < 2 ? radius / d : radius / w, t = face2 === 2 || face2 === 3 ? radius / d : radius / h;
        const inset = (value, k) => value < 0.1 ? 0 : value > 0.9 ? 1 : value < 0.5 ? k : 1 - k;
        uv.setXY(i, inset(uv.getX(i), u), inset(uv.getY(i), t));
      }
      return geo;
    });
  }
  function profile(points, sides = 16) {
    return cached(forms, `lathe${sides}:${points}`, () => new T.LatheGeometry(points.map(([x, y]) => new T.Vector2(x, y)), sides));
  }
  function sculpt(id, build) {
    const geo = cached(models, id, () => {
      const xyz = [], rgb = [], norm = [], faces = [];
      const pos = new T.Vector3(), normal = new T.Vector3(), pivot = new T.Vector3(), size = new T.Vector3(), rot = new T.Quaternion(), axis = new T.Vector3(0, 1, 0), angles = new T.Euler();
      const mat = new T.Matrix4(), nm = new T.Matrix3(), paint = new T.Color();
      function add(g, c, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) {
        const base = xyz.length / 3, p = g.attributes.position, n = g.attributes.normal;
        if (!rx?.isQuaternion) rot.setFromEuler(angles.set(rx, ry, rz, "YXZ"));
        else rot.copy(rx);
        mat.compose(pivot.set(x, y, z), rot, size.set(w, h, d));
        nm.getNormalMatrix(mat);
        paint.set(c);
        for (let i = 0; i < p.count; i++) {
          pos.fromBufferAttribute(p, i).applyMatrix4(mat);
          normal.fromBufferAttribute(n, i).applyNormalMatrix(nm);
          const f = 0.94 + 0.06 * normal.y;
          xyz.push(pos.x, pos.y, pos.z);
          norm.push(normal.x, normal.y, normal.z);
          rgb.push(paint.r * f, paint.g * f, paint.b * f);
        }
        if (g.index) {
          for (const i of g.index.array) faces.push(base + i);
        } else for (let i = 0; i < p.count; i++) faces.push(base + i);
      }
      const orb = (c, x, y, z, w, h = w, d = w, rz = 0, rx = 0, ry = 0) => add(ball(w < 0.09 ? 8 : 12, w < 0.09 ? 5 : 8), c, x, y, z, w, h, d, rx, ry, rz);
      const box = (c, x, y, z, w, h, d, r = 0, rz = 0, rx = 0, ry = 0) => r ? add(rounded(w, h, d, r), c, x, y, z, 1, 1, 1, rx, ry, rz) : add(cached(forms, "cube", () => new T.BoxGeometry()), c, x, y, z, w, h, d, rx, ry, rz);
      const lathe = (c, points, x = 0, y = 0, z = 0, sides = 16) => add(profile(points, sides), c, x, y, z);
      const ring = (c, x, y, z, r, wire, vertical = false, segments = 20) => add(cached(forms, `ring${r},${wire},${segments}`, () => new T.TorusGeometry(r, wire, 5, segments)), c, x, y, z, 1, 1, 1, vertical ? 0 : Math.PI / 2);
      const rod = (c, a, b, r, tip = r, sides = 7) => {
        const v = new T.Vector3(...b).sub(new T.Vector3(...a)), length = v.length();
        if (!length) return;
        const ratio2 = tip / r;
        add(cached(forms, `rod${ratio2}:${sides}`, () => new T.CylinderGeometry(ratio2, 1, 1, sides)), c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, length, r, rot.setFromUnitVectors(axis, v.normalize()));
      };
      const puff = (c, x, y, z, w, h, d, ry = 0) => add(ball(8, 5), c, x, y, z, w, h, d, 0, ry);
      build({ add, orb, box, lathe, ring, rod, puff });
      const out = new T.BufferGeometry();
      for (const [name, array] of [["position", xyz], ["normal", norm], ["color", rgb]]) out.setAttribute(name, new T.Float32BufferAttribute(array, 3));
      out.setIndex(faces);
      out.computeBoundingSphere();
      return out;
    });
    const object = new T.Mesh(geo, clay());
    object.castShadow = true;
    object.receiveShadow = true;
    object.userData.keep = true;
    return object;
  }
  function contact(radius, opacity = 0.32) {
    const map = cached(forms, "shadow", () => {
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      const ctx = c.getContext("2d"), gradient = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
      for (const [r, a] of [[0, 1], [0.3, 0.8], [0.62, 0.34], [1, 0]]) gradient.addColorStop(r, `rgba(255,255,255,${a})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 96, 96);
      return new T.CanvasTexture(c);
    });
    const m = new T.Mesh(cached(forms, "contact" + radius, () => new T.PlaneGeometry(radius * 2, radius * 2).rotateX(-Math.PI / 2)), new T.MeshBasicMaterial({ color: 2830660, map, opacity, transparent: true, depthWrite: false }));
    return m;
  }
  function turf(geo, radius, style) {
    const tex = cached(forms, `meadow-${style}`, () => {
      const c = document.createElement("canvas");
      c.width = c.height = 1024;
      const g = c.getContext("2d");
      let seed = 17;
      const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
      g.fillStyle = style === "sand" ? "#fdf8ee" : "#f2f9ed";
      g.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 180; i++) {
        const x = random() * 1024, y = random() * 1024, r = 25 + random() * 100;
        const grad = g.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, i % 2 ? "rgba(70,137,132,.10)" : "rgba(255,252,216,.34)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grad;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      for (let i = 0; i < 950; i++) {
        const x = random() * 1024, y = random() * 1024, s = 0.4 + random() * 0.9;
        g.fillStyle = i % 3 === 0 ? "rgba(255,255,225,.75)" : style === "sand" ? "rgba(169,123,83,.25)" : "rgba(48,125,99,.21)";
        for (let j = 0; j < 3; j++) {
          g.beginPath();
          g.ellipse(x + j * 4 * s, y + random() * 5, 2.7 * s, 1.25 * s, j - 0.9, 0, Math.PI * 2);
          g.fill();
        }
      }
      const map = new T.CanvasTexture(c);
      map.anisotropy = 4;
      if (style === "valley") {
        map.wrapS = map.wrapT = T.RepeatWrapping;
        map.repeat.set(7, 7);
      }
      if (T.SRGBColorSpace) map.colorSpace = T.SRGBColorSpace;
      return map;
    });
    const { position: p, uv } = geo.attributes;
    for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / (2.42 * radius), 0.5 - p.getZ(i) / (2.42 * radius));
    return tex;
  }
  var ivory = 16773585;
  var gold = 16758067;
  var ink = 2241866;
  var leather = 10571824;
  function face(skin, hair, style = "short", four = false) {
    return sculpt(`face-${skin}-${hair}-${style}-${four}`, ({ orb, rod, add }) => {
      add(ball(20, 14), skin, 0, 0, 0, 0.485, 0.45, 0.452);
      for (const i of [-1, 1]) {
        orb(skin, i * 0.462, -0.03, 0, 0.088, 0.113, 0.084);
        orb(14388338, i * 0.482, -0.04, 0.059, 0.044, 0.061, 0.03);
        for (const y of four ? [-0.045, 0.102] : [0.014]) {
          const z = four ? 0.411 : 0.423;
          orb(2105656, i * 0.162, y, z, 0.047, four ? 0.053 : 0.07, 0.037);
          orb(16775922, i * 0.162 - 9e-3, y + 0.024, z + 0.032, 0.015);
        }
        orb(15896961, i * 0.28, -0.085, 0.354, 0.075, 0.035, 0.022, 0, 0, i * 0.54);
        if (style !== "monk") orb(hair, i * 0.179, 0.133, 0.393, 0.065, 0.019, 0.019, -i * 0.11);
      }
      rod(8404025, [-0.062, -0.11, 0.444], [0, -0.139, 0.437], 0.012);
      rod(8404025, [0, -0.139, 0.437], [0.062, -0.11, 0.444], 0.012);
      if (style === "monk" || style === "bald") return;
      orb(hair, 0, 0.028, -0.145, 0.515, 0.478, 0.404);
      orb(hair, 0, 0.264, 0.018, 0.506, 0.275, 0.456);
      orb(hair, -0.155, 0.302, 0.312, 0.302, 0.128, 0.137, 0.27);
      orb(hair, 0.26, 0.276, 0.288, 0.202, 0.116, 0.12, -0.48);
      for (const i of [-1, 1]) orb(hair, i * 0.422, 0.113, 0.145, 0.074, 0.183, 0.117, i * 0.12);
      if (style === "long") orb(hair, 0, -0.279, -0.28, 0.452, 0.47, 0.24);
      if (style === "pig") for (const i of [-1, 1]) orb(hair, i * 0.51, -0.154, -0.2, 0.162, 0.235, 0.165, i * 0.28);
      if (style === "bun") orb(hair, 0, 0.442, -0.19, 0.198);
    });
  }
  function trailHat(sea) {
    return sculpt("hat" + sea, ({ lathe, ring, orb, rod }) => {
      const col = sea ? 2377838 : 15646843, band = sea ? 16299847 : 7881779;
      lathe(col, [[0, 0.245], [0.54, 0.235], [0.68, 0.248], [0.708, 0.275], [0.7, 0.305], [0.52, 0.323], [0.476, 0.345], [0.436, 0.59], [0.39, 0.649], [0.29, 0.672], [0, 0.664]], 0, 0, 0, 24);
      ring(sea ? 1256520 : 11169852, 0, 0.278, 0, 0.69, 0.021, false, 28);
      lathe(band, [[0.486, 0.345], [0.476, 0.456]], 0, 0, 0, 24);
      ring(ivory, 0, 0.463, 0, 0.469, 0.014);
      orb(gold, 0, 0.44, 0.485, 0.108, 0.107, 0.032);
      orb(ink, 0, 0.442, 0.51, 0.078, 0.078, 0.02);
      rod(ivory, [-0.032, 0.395, 0.53], [0.032, 0.49, 0.53], 0.018, 8e-3);
      if (!sea) {
        orb(2724222, 0.407, 0.532, 0.317, 0.062, 0.211, 0.045, -0.58);
        orb(gold, 0.384, 0.41, 0.324, 0.054);
      }
    });
  }
  function pack(color, pocket) {
    return sculpt("pack" + color + "-" + pocket, ({ box, orb, rod }) => {
      box(color, 0, 0, 0, 0.7, 0.73, 0.345, 0.107);
      box(pocket, 0, -0.122, -0.177, 0.572, 0.336, 0.152, 0.06);
      box(color, 0, 0.113, -0.177, 0.665, 0.198, 0.111, 0.066);
      box(leather, 0, 0.066, -0.241, 0.122, 0.228, 0.038, 0.018);
      box(gold, 0, 0.012, -0.267, 0.135, 0.085, 0.03, 0.013);
      box(ivory, 0, -0.135, -0.259, 0.169, 0.128, 0.02, 9e-3);
      box(14707524, 0, -0.135, -0.272, 0.072, 0.072, 0.014, 0, 0.785);
      rod(15050079, [-0.396, 0.362, -0.012], [0.396, 0.362, -0.012], 0.116, 0.116, 12);
      for (const i of [-1, 1]) {
        rod(8472887, [i * 0.203, 0.362, -0.012], [i * 0.267, 0.362, -0.012], 0.124, 0.124, 12);
        orb(ivory, i * 0.395, 0.362, -0.012, 0.012, 0.076, 0.076);
        box(leather, i * 0.299, 0.104, 0.347, 0.085, 0.679, 0.084, 0.037, i * 0.086);
      }
    });
  }
  function boot(shoe) {
    return sculpt("shoe" + shoe, ({ box }) => {
      box(shoe, 0, 0.134, 0.044, 0.327, 0.216, 0.448, 0.092);
      box(15914924, 0, 0.048, 0.044, 0.339, 0.095, 0.461, 0.044);
      box(11430219, 0, 0.19, 0.147, 0.242, 0.07, 0.12, 0.024);
      box(ivory, 0, 0.225, 0.143, 0.145, 0.022, 0.036, 9e-3);
    });
  }
  function jacket(color, scarf) {
    return sculpt("jacket-" + color + "-" + scarf, ({ lathe, orb, box, rod }) => {
      lathe(color, [[0, -0.456], [0.335, -0.456], [0.41, -0.434], [0.449, -0.374], [0.447, -0.275], [0.407, 0.225], [0.376, 0.337], [0.286, 0.415], [0.17, 0.426], [0, 0.426]]);
      lathe(ink, [[0.435, -0.418], [0.456, -0.374], [0.453, -0.322]]);
      lathe(scarf, [[0.266, 0.314], [0.415, 0.337], [0.429, 0.398], [0.375, 0.47], [0.23, 0.484]]);
      box(scarf, 0.108, 0.245, 0.427, 0.15, 0.285, 0.063, 0.022, 0.38);
      for (const s of [-1, 1]) {
        rod(leather, [s * 0.302, 0.325, 0.247], [s * 0.302, -0.278, 0.333], 0.047);
        box(gold, s * 0.302, -0.059, 0.342, 0.119, 0.087, 0.042, 9e-3);
      }
      for (const y of [-0.22, -0.045, 0.122]) orb(gold, 0, y, 0.439, 0.034);
    });
  }
  function sleeve(color, skin) {
    return sculpt("sleeve-" + color + "-" + skin, ({ lathe, orb }) => {
      orb(skin, 0, -0.617, 0.01, 0.129, 0.147, 0.135);
      lathe(color, [[0, -0.548], [0.14, -0.548], [0.153, -0.497], [0.154, -0.077], [0.143, 0.013], [0.115, 0.078], [0.07, 0.11], [0, 0.112]], 0, 0, 0, 12);
      lathe(ivory, [[0.15, -0.533], [0.161, -0.513], [0.16, -0.446]], 0, 0, 0, 12);
    });
  }

  // scenery.js
  var scenery_exports = {};
  __export(scenery_exports, {
    cottage: () => cottage,
    courtyard: () => courtyard,
    eaves: () => eaves,
    foliage: () => foliage,
    lanternFrame: () => lanternFrame,
    palmCrown: () => palmCrown,
    plinth: () => plinth,
    screens: () => screens,
    station: () => station,
    wildflowers: () => wildflowers
  });
  var T2 = globalThis.THREE;
  var tau = Math.PI * 2;
  var ivory2 = 16773067;
  var brass = 16363597;
  var oak = 10049586;
  var navy = 2180699;
  var jade = 3176816;
  function sheet(add, col, n, m, point, both = false) {
    const pos = [], indices = [];
    for (let v = 0; v <= m; v++) for (let u = 0; u <= n; u++) {
      pos.push(...point(u / n, v / m));
      if (v < m && u < n) {
        const a = u + v * (n + 1), b = a + n + 1;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    const g = new T2.BufferGeometry();
    g.setAttribute("position", new T2.Float32BufferAttribute(pos, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    add(g, col);
    if (both) {
      g.setIndex(indices.reverse());
      g.computeVertexNormals();
      add(g, col);
    }
    g.dispose();
  }
  function eaves(w, d, h, color, sectors = 4) {
    return sculpt(`eaves-${[w, d, h, color, sectors]}`, ({ rod, orb, add }) => {
      const rect2 = sectors === 4, tint = new T2.Color(color), edge = tint.clone().multiplyScalar(0.58), highlight = tint.clone().multiplyScalar(1.18);
      const a = rect2 ? w / 2 : w, b = rect2 ? d / 2 : d, ridge = rect2 ? Math.max(0, a - b * 0.91) : 0;
      const corners = rect2 ? [[-a, b], [a, b], [a, -b], [-a, -b]] : Array.from({ length: sectors }, (_, j) => [a * Math.cos(j * tau / sectors), -b * Math.sin(j * tau / sectors)]);
      const pitch = Math.min(0.21, h * 0.22), lip = Math.min(0.125, h * 0.16);
      for (let k = 0; k < sectors; k++) {
        let pt = function(u, v) {
          const base = x + (x1 - x) * u, sz = z + (z1 - z) * u;
          const top = ridge * (Math.sign(x) * (1 - u) + Math.sign(x1) * u);
          const lift = (2 * u - 1) ** 4 * pitch * v ** 3;
          return [top + (base - top) * v, h * (1 - v) ** 1.62 + lift, sz * v];
        };
        const [x, z] = corners[k], [x1, z1] = corners[(k + 1) % sectors];
        const n = rect2 ? Math.max(4, Math.round(Math.hypot(x1 - x, z1 - z) / 0.58)) : 4;
        const roofPoint = (u, v) => pt(1 - u, v);
        sheet(add, tint, n, 5, roofPoint, true);
        sheet(add, edge, n, 1, (u, v) => {
          const [x2, y, z2] = pt(u, 1);
          return [x2, y - v * lip, z2];
        }, true);
        for (let i = 0; i <= n; i++) {
          const u = i / n, main = i === 0 || i === n;
          if (i === n) continue;
          for (let j = 0; j < 4; j++) rod(main ? edge : highlight, pt(u, j / 4), pt(u, (j + 1) / 4), main ? 0.063 : 0.031, main ? 0.063 : 0.031, 5);
          if (main) {
            const [x2, y, z2] = pt(u, 1);
            rod(edge, [x2, y, z2], [x2 * 1.039, y + pitch * 0.8, z2 * 1.039], 0.079, 0.027);
            orb(brass, x2 * 1.039, y + pitch * 0.8, z2 * 1.039, 0.048);
          }
        }
      }
      if (ridge > 0.05) {
        rod(edge, [-ridge - 0.085, h, 0], [ridge + 0.085, h, 0], 0.087);
        for (const s of [-1, 1]) orb(brass, s * (ridge + 0.08), h + 0.034, 0, 0.086);
      } else {
        orb(brass, 0, h + 0.08, 0, 0.126);
        rod(brass, [0, h + 0.07, 0], [0, h + 0.34, 0], 0.096, 0.014);
      }
    });
  }
  function screens(w, d, h) {
    return sculpt("lattice-" + [w, d, h], ({ box, orb }) => {
      const z = d / 2 + 0.091;
      for (const i of [-1, 1]) {
        const x = i * w * 0.306;
        box(5386024, x, h * 0.55, z, w * 0.207, h * 0.415, 0.087);
        box(16766608, x, h * 0.55, z + 0.052, w * 0.167, h * 0.34, 0.03);
        for (const t of [-1, 1]) {
          box(8273968, x + w * 0.031 * t, h * 0.55, z + 0.076, 0.043, h * 0.34, 0.047);
          box(8273968, x, h * (0.55 + 0.058 * t), z + 0.076, w * 0.167, 0.041, 0.048);
        }
        box(6437930, x, h * 0.33, z + 0.044, w * 0.237, 0.088, 0.163);
        orb(brass, i * 0.095, h * 0.349, z, 0.057);
        box(9651251, i * 0.481 * w, h * 0.89, 0, 0.29, 0.155, d + 0.29);
        box(6831921, i * w * 0.5, h * 0.511, 0, 0.103, h * 0.434, d * 0.37);
        box(15841651, i * (w * 0.5 + 0.062), h * 0.511, 0, 0.052, h * 0.362, d * 0.33);
        for (let k = -1; k <= 1; k++) box(7423538, i * (w * 0.5 + 0.104), h * 0.511, k * d * 0.084, 0.036, h * 0.397, 0.052);
        box(7423538, i * (w * 0.5 + 0.105), h * 0.511, 0, 0.036, 0.053, d * 0.334);
      }
      box(6699314, 0, h * 0.362, z - 0.01, 0.038, h * 0.72, 0.043);
      box(7554351, 0, h * 0.9, 0, w + 0.32, 0.164, d + 0.186);
      box(4616816, 0, h * 0.884, z, w * 0.33, 0.214, 0.083);
      box(brass, 0, h * 0.85, z + 0.046, w * 0.324, 0.026, 0.031);
    });
  }
  function courtyard() {
    return sculpt("courtyard", ({ rod, lathe, ring, box }) => {
      const stone = 9799801;
      lathe(8479312, [[2.29, 0.295], [2.29, 0.459], [2.148, 0.526]], 0, 0, 0, 8);
      lathe(jade, [[1.99, 1.516], [2.059, 1.58], [2.099, 1.745], [1.84, 1.834], [0, 1.834]], 0, 0, 0, 8);
      lathe(brass, [[2.141, 0.577], [2.12, 0.651]], 0, 0, 0, 8);
      for (const r of [4.49, 4.83, 8.78, 10.52]) ring(r < 5 ? 6654594 : stone, 0, 0.2, 0, r, 0.043, false, 64);
      for (let i = 0; i < 32; i++) {
        const a = i * tau / 32, x = Math.sin(a), z = Math.cos(a);
        rod(stone, [x * 8.79, 0.202, z * 8.79], [x * 10.54, 0.202, z * 10.54], 0.023, 0.023, 4);
        if (i % 4 === 0) {
          const X = (r, t) => [x * r + z * t, 0.207, z * r - x * t];
          for (const s of [-1, 1]) {
            rod(jade, X(5.3, 0), X(6.4, s * 0.426), 0.053);
            rod(jade, X(6.4, s * 0.426), X(7.53, 0), 0.053);
          }
          box(13603398, x * 6.4, 0.207, z * 6.4, 0.311, 0.026, 0.311, 0, 0, 0, 0.786 + a);
        } else if (i % 2 === 0) rod(11905940, [x * 4.84, 0.201, z * 4.84], [x * 8.77, 0.201, z * 8.77], 0.018, 0.018, 4);
      }
      for (let i = 0; i < 8; i++) {
        const a = i * tau / 8;
        for (const s of [-1, 1]) rod(14266733, [Math.sin(a) * 3.49, 0.311, Math.cos(a) * 3.49], [Math.sin(a + s * 0.2) * 3.05, 0.311, Math.cos(a + s * 0.2) * 3.05], 0.053);
      }
    });
  }
  function lanternFrame() {
    return sculpt("lanternFrame", ({ lathe, rod, orb, ring }) => {
      lathe(6967623, [[0.177, 0], [0.167, 0.287], [0.099, 0.373]], 0, 0, 0, 8);
      rod(oak, [0, 1.87, 0], [0.443, 2.347, 0], 0.045);
      orb(brass, 0, 2.436, 0, 0.095);
      for (const y of [1.699, 2.303]) {
        ring(brass, 0.6, y, 0, 0.15, 0.036);
        rod(8465442, [0.6, y - 0.054, 0], [0.6, y + 0.053, 0], 0.14);
      }
      rod(brass, [0.6, 1.72, 0], [0.6, 1.504, 0], 0.022);
      orb(brass, 0.6, 1.564, 0, 0.064);
      rod(12203553, [0.6, 1.51, 0], [0.6, 1.282, 0], 0.043, 0.077);
      for (let i = 0; i < 6; i++) {
        const x = Math.cos(tau * i / 6), z = Math.sin(tau * i / 6);
        for (const s of [-1, 1]) rod(16750688, [0.6 + x * 0.29, 2, z * 0.29], [0.6 + x * 0.147, 2 + s * 0.286, z * 0.147], 0.015);
      }
    });
  }
  function palmCrown() {
    return sculpt("sunPalm", ({ add, rod, orb }) => {
      for (let i = 0; i < 11; i++) {
        let pt = function(u, v) {
          const t = u * 2 - 1, span = 0.5 * Math.sin(0.08 + v * 3.04) ** 0.72;
          const len = r * v - (Math.round(v * 10) % 3 === 1 ? 0.125 : 0) * Math.abs(t);
          return [x * len + z * t * span, 1.01 * Math.sin(v * 2.39) - tilt * v * v - 0.34 * Math.abs(t) * span, z * len - x * t * span];
        };
        const a = i * 2.4, r = i < 7 ? 2.66 : 1.9, tilt = i < 7 ? 1.65 + 0.17 * Math.sin(i) : 0.51;
        const x = Math.cos(a), z = Math.sin(a);
        sheet(add, [2194528, 4695911, 3515510, 8046684][i % 4], 2, 10, pt, true);
        for (let j = 0; j < 4; j++) rod(9684053, pt(0.5, j * 0.2), pt(0.5, j * 0.2 + 0.2), 0.031, 0.02, 4);
      }
      for (let i = 0; i < 3; i++) orb(9981997, 0.269 * Math.cos(i * 2.093), -0.172, 0.269 * Math.sin(i * 2.093), 0.237, 0.282, 0.24);
    });
  }
  function foliage(kind) {
    return sculpt("leaves" + kind, ({ puff, rod, add }) => {
      if (kind === "bamboo") {
        const leaf = new T2.OctahedronGeometry(1, 0);
        for (let j = 0; j < 4; j++) {
          const a = j * 2.38, x = Math.sin(a), z = Math.cos(a), y = -2.08 + j * 0.62;
          rod(9684300, [0, y, 0], [x * 0.73, y + 0.56, z * 0.73], 0.051, 0.021, 3);
          for (let k = -1; k <= 1; k++) {
            const bearing = a + k * 0.67;
            add(leaf, k ? 5673290 : 7517780, x * 0.58 + Math.sin(bearing) * 0.327, y + 0.3 + k * 0.051, z * 0.58 + Math.cos(bearing) * 0.327, 0.107, 0.033, 0.439, 0.491 - k * 0.16, bearing);
          }
        }
        leaf.dispose();
        return;
      }
      const colors2 = { round: [2713938, 5613926, 9093981], maple: [11487284, 14970933, 16755796], peach: [12736378, 15568796, 16758715], willow: [4689495, 8698447, 11652440] };
      if (kind === "pine") {
        for (let i = 0; i < 3; i++) rod([2181462, 2320724, 3769178][i], [0, -1.32 + i * 0.726, 0], [0, 0.41 + i * 0.69, 0], 1.24 - i * 0.245, 0.065, 9);
        return;
      }
      const [dark, mid, light] = colors2[kind];
      puff(dark, 0, -0.162, 0, 1.25, 0.879, 1.16);
      for (let j = 0; j < 3; j++) {
        const a = tau * j / 3;
        puff(mid, Math.sin(a) * 0.672, 0.175, Math.cos(a) * 0.67, 0.895, 0.86, 0.85, a);
      }
      puff(light, 0.08, 0.784, -0.04, 0.964, 0.829, 0.96);
      if (kind === "willow") for (let i = 0; i < 10; i++) {
        const a = tau * i / 10, x = Math.cos(a) * 1.076, z = Math.sin(a) * 1.076;
        rod(i % 2 ? mid : light, [x, 0.394, z], [x * 1.23, -1.31 - 0.32 * Math.cos(i * 4), z * 1.23], 0.189, 0.02, 5);
      }
    });
  }
  function plinth(color) {
    return sculpt("block-" + color, ({ lathe, ring, box }) => {
      lathe(9659196, [[0.96, 0], [1, 0.15], [0.99, 0.245], [0.86, 0.31], [0.773, 0.967], [0.754, 1.067]], 0, 0, 0, 12);
      lathe(16768422, [[0.894, 0.295], [0.819, 0.883]], 0, 0, 0, 12);
      lathe(navy, [[0.955, 0.194], [0.958, 0.271], [0.908, 0.32]], 0, 0, 0, 12);
      lathe(color, [[0.817, 0.715], [0.868, 0.752], [0.843, 0.899], [0.809, 0.93]], 0, 0, 0, 12);
      ring(ivory2, 0, 0.952, 0, 0.832, 0.064, false, 16);
      for (let i = 0; i < 6; i++) {
        const a = i * tau / 6;
        box(navy, Math.sin(a) * 0.856, 0.52, Math.cos(a) * 0.856, 0.132, 0.131, 0.047, 0, 0.785, 0, a);
      }
    });
  }
  function station(accent) {
    return sculpt("dock-" + accent, ({ box, rod, orb }) => {
      box(navy, 0, 2.297, 0, 3.609, 4.177, 0.597, 0.172);
      box(2578794, 0, 0.242, 0, 4.118, 0.483, 0.983, 0.096);
      box(brass, 0, 0.411, 0, 4.08, 0.085, 0.969, 0.032);
      box(1655383, 0, 4.284, 0, 3.978, 0.262, 0.849, 0.116);
      box(accent, 0, 4.365, 0, 3.861, 0.167, 0.839, 0.071);
      for (const s of [-1, 1]) {
        const x = s * 1.786;
        rod(11952952, [x, 0.425, 0], [x, 4.185, 0], 0.176, 0.164, 10);
        for (const y of [0.61, 1.044, 3.7, 4.056]) rod(brass, [x, y - 0.071, 0], [x, y + 0.071, 0], 0.185, 0.191, 10);
        for (const z of [-0.306, 0.306]) {
          box(16240250, s * 1.615, 2.355, z, 0.06, 3.79, 0.085);
          for (const y of [0.506, 4.18]) orb(brass, s * 1.526, y, z * 1.12, 0.054);
        }
      }
    });
  }
  function cottage(w, d, h, roof) {
    return sculpt("porch-" + [w, d, h, roof], ({ box, orb, rod, add }) => {
      const z = d / 2;
      const a = w / 2 + 0.37, b = d / 2 + 0.38, rise = Math.min(2.03, w * 0.41), len = Math.hypot(a, rise);
      box(7555379, 0, 0.228, 0, w + 0.137, 0.408, d + 0.132, 0.05);
      box(ivory2, 0, h - 0.043, 0, w + 0.37, 0.183, d + 0.39);
      const gable = new T2.Shape();
      gable.moveTo(-a, 0);
      gable.lineTo(a, 0);
      gable.lineTo(0, rise);
      gable.closePath();
      const infill = new T2.ExtrudeGeometry(gable, { depth: d, bevelEnabled: false, steps: 1 });
      add(infill, ivory2, 0, h - 0.035, -z);
      infill.dispose();
      for (const i of [-1, 1]) {
        const slope = -i * Math.atan2(rise, a);
        box(roof, i * a * 0.5, h + rise * 0.5, 0, len + 0.13, 0.235, 2 * b, 0.076, slope);
        for (const side of [-1, 1]) box(ivory2, i * a * 0.5, h + rise * 0.5, side * b, len + 0.154, 0.143, 0.118, 0, slope);
        for (let j = 0; j < 4; j++) box(roof, i * a * (0.125 + j / 4), h + rise * (0.875 - j / 4) + 0.117, 0, 0.118, 0.061, 2 * b, 0, slope);
        box(5980212, i * w * 0.305, h * 0.54, z + 0.088, 1.063, 1.24, 0.17, 0.064);
        box(7846089, i * w * 0.305, h * 0.54, z + 0.188, 0.837, 0.998, 0.059);
        box(ivory2, i * w * 0.305, h * 0.54, z + 0.239, 0.073, 1.057, 0.047);
        box(ivory2, i * w * 0.305, h * 0.54, z + 0.24, 0.85, 0.072, 0.047);
        box(11428148, i * w * 0.305, h * 0.54 - 0.639, z + 0.213, 1.222, 0.126, 0.278);
        box(9918005, i * w * 0.494, h * 0.47, z, 0.139, h * 0.97, 0.158);
        box(16766099, i * 0.594, 1.215, z + 0.056, 0.161, 2.122, 0.203);
      }
      box(jade, 0, 1.221, z + 0.103, 1.072, 2.142, 0.142, 0.054);
      orb(brass, 0.327, 1.151, z + 0.225, 0.085);
      box(12349506, 0, 0.174, z + 0.321, 1.647, 0.31, 0.658, 0.072);
      box(roof, 0, 2.368, z + 0.29, 1.629, 0.155, 0.765, 0.046, 0, 0.19);
      rod(roof, [0, h + rise, -b], [0, h + rise, b], 0.172);
      box(10375734, w * 0.28, h + 1.414, -d * 0.15, 0.56, 1.611, 0.569, 0.053);
      box(ivory2, w * 0.28, h + 2.203, -d * 0.15, 0.72, 0.217, 0.72, 0.047);
    });
  }
  function wildflowers(petal) {
    return sculpt("floret-" + petal, ({ rod, orb }) => {
      rod(3702100, [0, -0.325, 0], [0, 0, 0], 0.022, 0.021, 5);
      for (const s of [-1, 1]) orb(6467158, 0.069 * s, -0.193, 0.02, 0.109, 0.038, 0.05, 0.515 * s);
      for (let j = 0; j < 5; j++) {
        const a = tau * j / 5;
        orb(petal, 0.092 * Math.sin(a), 0.04 * Math.cos(a), 0.081 * Math.cos(a), 0.073, 0.048, 0.071);
      }
      orb(brass, 0, 0.046, -0.026, 0.071);
    });
  }

  // home.js
  function preview(host2, lot, angle, canvas, site3) {
    const T4 = window.THREE, renderer = host2.renderer();
    const scene = new T4.Scene(), camera = new T4.OrthographicCamera(-8, 8, 5.79, -5.79, 0.1, 90);
    scene.background = new T4.Color(8575460);
    camera.position.set(Math.sin(angle) * 14, 12, Math.cos(angle) * 14);
    camera.lookAt(0, 0, 0);
    const modern = !!T4.SRGBColorSpace;
    const sun = new T4.DirectionalLight(16773590, modern ? 1.69 : 0.57);
    sun.position.set(5, 12, 7);
    scene.add(sun, new T4.HemisphereLight(16054783, 11771040, modern ? 1.72 : 0.61));
    const materials2 = /* @__PURE__ */ new Map();
    const shapes = { box: new T4.BoxGeometry(), ball: new T4.SphereGeometry(0.5, 12, 10), cylinder: new T4.CylinderGeometry(0.5, 0.5, 1, 12), roof: new T4.ConeGeometry(0.72, 1, 4), spire: new T4.ConeGeometry(0.5, 1, 8) };
    const cream2 = 16772031, wood2 = 9592892, blue2 = 2255244, teal = 1472873, red3 = 14902596, gold4 = 16762190, leaf = 4426582;
    function put(type, col, x, y, z, w, h, d, parent = scene) {
      if (!materials2.has(col)) materials2.set(col, new T4.MeshLambertMaterial({ color: col }));
      const mesh = new T4.Mesh(shapes[type], materials2.get(col));
      mesh.position.set(x, y, z);
      mesh.scale.set(w, h, d);
      parent.add(mesh);
      return mesh;
    }
    const terrace = (color, w, h, d, r, y, z) => {
      const m = put("box", color, 0, y, z, 1, 1, 1);
      m.geometry = rounded(w, h, d, r);
    };
    put("ball", 11266780, 0, -0.654, 0, 14.51, 0.3, 12.1);
    terrace(5422781, 11.72, 0.6, 9.52, 0.281, -0.754, 0);
    terrace(16108420, 11.12, 0.65, 8.91, 0.31, -0.396, 0);
    terrace(8963940, 10.34, 0.38, 6.29, 0.179, -0.18, -0.86);
    for (let i = 0; i < 38; i++) {
      const s = i % 2 ? 1 : -1, along = Math.sin(i * 2.38), shallow = i % 3 === 0;
      const x = shallow ? along * 5.16 : s * (5.38 + 0.04 * Math.sin(i)), z = shallow ? s * 4.27 : along * 4.08;
      put("ball", shallow ? 15249001 : 16112799, x, -0.084, z, 0.238, 0.176, 0.255);
      if (i % 4 === 0) put("ball", 7645786, x * 0.92, 0.048, z * 0.92 - 0.236, 0.272, 0.248, 0.252);
    }
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12;
      put("box", i % 3 ? 14286838 : 5816015, Math.cos(a) * 7.6, -0.26, Math.sin(a) * 6, 0.48, 0.035, 0.08).rotation.y = 0.3;
    }
    for (let n = 0; n < 20; n++) {
      const x = (n % 5 - 2) * 2, z = (Math.floor(n / 5) - 1.5) * 2;
      const g = new T4.Group();
      g.position.set(x, n >= 15 ? -0.055 : 0, z);
      scene.add(g);
      const box = (col, x2, y, z2, w, h, d) => put("box", col, x2, y, z2, w, h, d, g);
      const orb = (col, x2, y, z2, size) => put("ball", col, x2, y, z2, size, size, size, g);
      const stick = (col, x2, y, z2, w, h) => put("cylinder", col, x2, y, z2, w, h, w, g);
      const roof = (col, y, w, h) => {
        if (site3 === "chinese") {
          const roof2 = eaves(w * 3, w * 3, h * 3, col);
          roof2.scale.setScalar(1 / 3);
          roof2.position.y = y - h / 2;
          g.add(roof2);
        } else put("roof", col, 0, y, 0, w, h, w, g).rotation.y = Math.PI / 4;
      };
      const kind = lot[n];
      if (!kind) {
        if (n >= 15) {
          orb(16769696, 0.31, 0, 0.23, 0.181);
          orb(16772049, 0.14, 0.016, 0.148, 0.113);
        } else if (n % 3 === 0) {
          const flower = wildflowers(n % 2 ? 16756051 : 16772591);
          flower.position.set(0.38, 0.288, 0.42);
          g.add(flower);
        } else for (let j = 0; j < 3; j++) put("ball", j % 2 ? 11458406 : 6465620, 0.49 - j * 0.074, 0.081, 0.47, 0.076, 0.242, 0.098, g).rotation.z = (j - 1) * 0.64;
        continue;
      }
      put("ball", n >= 15 ? 14265957 : 6330707, -0.143, 0.021, -0.137, 1.84, 0.055, 1.62, g);
      switch (kind) {
        case "house":
        case "hut": {
          if (kind === "hut") g.scale.setScalar(0.72);
          box(cream2, 0, 0.6, 0, 1.44, 1.2, 1.32);
          roof(kind === "hut" ? teal : site3 === "chinese" ? 2641761 : red3, 1.65, 1.77, 0.96);
          box(wood2, 0, 0.43, 0.68, 0.4, 0.8, 0.1);
          orb(gold4, 0.12, 0.42, 0.76, 0.07);
          box(wood2, 0, 0.125, 0, 1.51, 0.17, 1.37);
          box(cream2, 0, 0.091, 0.762, 0.62, 0.16, 0.31);
          box(teal, 0, 0.936, 0.735, 0.63, 0.107, 0.295);
          for (const s of [-1, 1]) {
            box(blue2, s * 0.475, 0.65, 0.675, 0.26, 0.36, 0.06);
            box(blue2, s * 0.73, 0.61, 0, 0.05, 0.43, 0.5);
            box(cream2, s * 0.475, 0.65, 0.712, 0.034, 0.358, 0.021);
            box(wood2, s * 0.475, 0.452, 0.704, 0.349, 0.048, 0.126);
            box(cream2, s * 0.759, 0.61, 0, 0.025, 0.43, 0.046);
            box(cream2, s * 0.76, 0.61, 0, 0.025, 0.049, 0.49);
            box(site3 === "chinese" ? red3 : wood2, s * 0.694, 0.621, 0.65, 0.081, 1.149, 0.075);
          }
          if (kind === "hut") orb(gold4, 0, 1.35, 0.72, 0.19);
          else box(wood2, 0.42, 1.78, -0.37, 0.28, 0.65, 0.28);
          break;
        }
        case "tree":
          stick(wood2, 0, 0.65, 0, 0.25, 1.3);
          orb(leaf, 0, 1.35, 0, 1.43);
          orb(8833351, 0.2, 1.82, 0.16, 0.99);
          for (let j = 0; j < 7; j++) orb(red3, 0.64 * Math.sin(j * 2.4), 1.2 + j * 0.08, 0.64 * Math.cos(j * 2.4), 0.23);
          break;
        case "garden":
          box(wood2, 0, 0.14, 0, 1.57, 0.22, 1.35);
          for (let j = 0; j < 6; j++) {
            const a = (j % 3 - 1) * 0.47, b = Math.floor(j / 3) * 0.6 - 0.3, h = 0.6 + 0.14 * (j % 2);
            stick(teal, a, h / 2, b, 0.055, h);
            const bloom2 = wildflowers([red3, 16748175, cream2][j % 3]);
            bloom2.position.set(a, h, b);
            bloom2.scale.setScalar(1.3);
            g.add(bloom2);
          }
          break;
        case "chair":
          for (const i of [-1, 1]) {
            box(wood2, i * 0.6, 0.29, 0, 0.12, 0.56, 0.64);
            box(wood2, i * 0.6, 0.56, -0.3, 0.1, 0.9, 0.1);
          }
          box(12088130, 0, 0.55, 0, 1.65, 0.14, 0.7);
          box(14916442, 0, 0.95, -0.3, 1.65, 0.3, 0.13);
          break;
        case "pond":
          put("ball", blue2, 0, 0.08, 0, 1.72, 0.22, 1.45, g);
          put("ball", 4441295, 0.05, 0.15, 0, 1.5, 0.14, 1.2, g);
          for (let j = 0; j < 8; j++) orb(9346195, 0.81 * Math.sin(j * 0.785), 0.13, 0.65 * Math.cos(j * 0.785), 0.27);
          orb(16748926, 0.3, 0.22, 0.1, 0.22);
          break;
        case "dock":
          for (let j = 0; j < 6; j++) box(j % 2 ? wood2 : 13469264, 0, 0.17, j * 0.37 - 0.85, 1.36, 0.16, 0.33);
          for (const i of [-1, 1]) for (const j of [-1, 1]) stick(wood2, i * 0.62, 0.26, j * 0.91, 0.18, 1.12);
          break;
        case "lamp":
          stick(wood2, 0, 0.9, 0, 0.11, 1.8);
          orb(16751684, 0, 1.6, 0, 0.8);
          stick(gold4, 0, 1.6, 0, 0.81, 0.1);
          roof(red3, 2.04, 0.85, 0.4);
          break;
        case "cup":
          box(wood2, 0, 0.18, 0, 1, 0.36, 0.85);
          stick(gold4, 0, 0.59, 0, 0.19, 0.52);
          orb(gold4, 0, 1, 0, 0.94);
          for (const i of [-1, 1]) orb(gold4, i * 0.48, 1.13, 0, 0.35);
          break;
        case "beacon":
          if (site3 === "chinese") {
            for (let j = 0; j < 3; j++) {
              const w = 1.5 - j * 0.26;
              box(red3, 0, 0.5 + j * 0.8, 0, w, 0.9, w);
              box(cream2, 0, 0.53 + j * 0.8, w / 2, 0.45, 0.43, 0.04);
              roof(teal, 1 + j * 0.8, w + 0.44, 0.7);
            }
            orb(gold4, 0, 3, 0, 0.35);
          } else if (site3 === "english") {
            box(cream2, 0, 0.5, 0, 1.8, 1, 1.4);
            box(blue2, 0, 0.59, 0.72, 1.55, 0.45, 0.04);
            stick(cream2, 0, 1.57, 0, 0.42, 1.15);
            stick(blue2, 0, 2.02, 0, 1.28, 0.52);
            stick(gold4, 0, 2.34, 0, 1.42, 0.14);
            stick(red3, 0, 2.59, 0, 0.08, 0.55);
            orb(red3, 0, 2.94, 0, 0.19);
          } else {
            for (let j = 0; j < 4; j++) stick(j % 2 ? red3 : cream2, 0, 0.28 + j * 0.55, 0, 1.24 - 0.13 * j, 0.56);
            stick(blue2, 0, 2.24, 0, 1.22, 0.16);
            stick(gold4, 0, 2.62, 0, 0.76, 0.62);
            roof(red3, 3.12, 1.01, 0.48);
          }
          break;
      }
    }
    const target = new T4.WebGLRenderTarget(canvas.width, canvas.height);
    const prev = renderer.getRenderTarget(), px = new Uint8Array(canvas.width * canvas.height * 4);
    try {
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.readRenderTargetPixels(target, 0, 0, canvas.width, canvas.height, px);
      const ctx = canvas.getContext("2d"), image = ctx.createImageData(canvas.width, canvas.height);
      for (let y = 0; y < canvas.height; y++) {
        const start2 = (canvas.height - 1 - y) * canvas.width * 4;
        image.data.set(px.subarray(start2, start2 + canvas.width * 4), y * canvas.width * 4);
      }
      if (modern) {
        const lut = Array.from({ length: 256 }, (_, i) => Math.round(255 * (i <= 0.8 ? i / 255 * 12.92 : 1.055 * (i / 255) ** (1 / 2.4) - 0.055)));
        for (let j = 0; j < image.data.length; j++) if (j % 4 !== 3) image.data[j] = lut[image.data[j]];
      }
      ctx.putImageData(image, 0, 0);
    } finally {
      renderer.setRenderTarget(prev);
      target.dispose();
      for (const g of Object.values(shapes)) g.dispose();
      for (const m of materials2.values()) m.dispose();
    }
  }

  // art.js
  var ink2 = "#173d52";
  var gold2 = "#ffca54";
  var paper2 = "#fff6dc";
  var red = "#ef6849";
  var green = "#68cc97";
  var blue = "#6bbaef";
  var wood = "#ba7247";
  var path = (d, f = "none", s = ink2, w = 3) => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  var dot = (x, y, r, f, s = ink2, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  var rect = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink2}" stroke-width="3"/>`;
  var group = (x, y, s, body2) => `<g transform="translate(${x} ${y}) scale(${s})">${body2}</g>`;
  var star = (x, y, r, f = gold2) => group(x, y, r / 22, path("M0 -22L7 -8 22 -6 11 5 14 21 0 14 -14 21 -11 5 -22 -6 -7 -8Z", f));
  var wave = path("M5 78q10 -9 22 0t22 0t22 0t22 0", "#50bdcc", ink2, 3);
  var sail = path("M49 17V64M44 25L13 58H44ZM55 31L84 58H55Z", paper2) + path("M49 17L70 22 49 27Z", red) + path("M10 64H90L78 79H24Z", red) + wave;
  var envelope = rect(11, 26, 78, 51, 7, paper2) + path("M14 30L50 57 86 30M14 72L39 49M86 72L61 49") + dot(50, 54, 9, red);
  function building(roof, wall = paper2) {
    return rect(20, 40, 60, 44, 2, wall) + path("M10 45L49 13 90 45Z", roof) + rect(43, 56, 15, 28, 2, wood) + rect(26, 54, 10, 11, 2, blue) + rect(64, 54, 10, 11, 2, blue);
  }
  var tower = path("M34 79L41 27H59L67 79Z", paper2) + path("M39 40H61L63 52H37Z", red) + rect(35, 16, 30, 14, 3, gold2) + path("M28 16L50 4 72 16Z", red) + rect(44, 64, 12, 16, 3, ink2) + wave;
  function tree(x, y) {
    return group(x, y, 0.86, rect(43, 50, 14, 35, 4, wood) + dot(33, 44, 18, green) + dot(67, 44, 18, green) + dot(50, 27, 22, "#a7db75") + dot(42, 27, 5, red) + dot(65, 46, 5, red));
  }
  function bloom(x, y, r) {
    return group(x, y, r / 16, path("M0 3V37L15 23L0 28 -13 22") + dot(-9, 0, 7, paper2) + dot(9, 0, 7, paper2) + dot(0, -9, 7, paper2) + dot(0, 9, 7, paper2) + dot(0, 0, 6, gold2));
  }
  function pet(type) {
    const eyes = dot(38, 52, 3, ink2, ink2, 1) + dot(62, 52, 3, ink2, ink2, 1);
    const smile = path("M45 63Q50 68 55 63");
    if (type === "fox") return path("M18 48L14 11 40 29Q50 25 60 29L86 11 82 48Q94 65 50 84Q6 65 18 48Z", "#f89745") + path("M19 55Q38 52 50 67Q62 52 81 55Q76 69 50 82Q24 69 19 55Z", paper2, paper2) + eyes + dot(50, 65, 4, ink2);
    if (type === "panda") return dot(23, 26, 15, ink2) + dot(77, 26, 15, ink2) + dot(50, 51, 34, "#fff9e2") + dot(35, 49, 10, ink2) + dot(65, 49, 10, ink2) + dot(37, 46, 3, paper2, paper2) + dot(63, 46, 3, paper2, paper2) + smile;
    if (type === "crane") return path("M68 69Q22 91 11 55Q33 65 48 61L44 30Q44 10 65 17L69 33 58 38Z", paper2) + dot(54, 18, 8, red) + dot(59, 29, 2, ink2) + path("M68 29L93 36 68 38Z", gold2) + path("M51 76L47 92M62 74L70 88M15 58L41 65 32 76Z", ink2);
    if (type === "qilin") return path("M29 34L20 7 36 20 39 9 45 32M71 34L80 7 64 20 61 9 55 32", gold2) + dot(50, 53, 33, "#61caa2") + rect(30, 59, 40, 22, 11, paper2) + eyes + smile + star(50, 32, 10);
    if (type === "dolphin") return path("M12 58Q2 22 55 26Q68 30 82 56L90 67 73 66Q65 87 38 78Q18 73 12 58Z", blue) + path("M21 65Q51 54 76 65Q56 90 25 70Z", paper2, paper2) + path("M37 25Q38 10 57 9L52 25M22 61L7 74Q20 80 35 68", blue) + dot(60, 46, 4, ink2) + path("M67 61Q74 65 79 61");
    if (type === "parrot") return path("M28 64L18 91 47 77", blue) + dot(50, 48, 33, red) + dot(63, 45, 17, paper2) + dot(64, 44, 4, ink2) + path("M77 45Q98 48 84 65L72 60Z", gold2) + path("M40 48Q12 43 11 78Q43 82 40 48Z", green);
    if (type === "owl") return path("M18 47L16 13 32 24Q50 17 68 24L84 13 82 49Q84 83 50 85Q16 82 18 47Z", wood) + dot(34, 45, 16, paper2) + dot(66, 45, 16, paper2) + dot(36, 44, 6, ink2) + dot(64, 44, 6, ink2) + path("M43 57L57 57 50 67Z", gold2) + path("M39 70L50 76 61 70", paper2);
    if (type === "star") return star(50, 49, 40) + eyes + smile;
    return dot(50, 50, 31, blue) + path("M24 42Q4 26 6 48L22 60M76 42Q96 26 94 48L78 60", paper2) + path("M32 40H68M40 40V61M60 40V61Q60 68 67 61", "none", ink2, 5) + star(64, 15, 11);
  }
  var marks = {
    ship: sail,
    mail: envelope,
    beacon: tower,
    light: tower,
    wheel: dot(50, 52, 37, red) + path("M50 52V15A37 37 0 0 1 87 52ZM50 52V89A37 37 0 0 1 13 52Z", blue) + dot(50, 52, 8, gold2) + path("M39 5H61L50 24Z", gold2),
    crate: rect(12, 28, 76, 58, 6, wood) + path("M12 29L26 15H90L88 29Z", "#f8cd86") + rect(43, 29, 14, 26, 2, gold2) + path("M23 66H44M23 75H39", "none", paper2, 4),
    tree: tree(7, 10),
    garden: bloom(27, 48, 14) + bloom(68, 47, 13) + bloom(48, 32, 20),
    house: building(red),
    hut: building("#26a599", "#f8d398") + dot(50, 31, 6, paper2),
    dock: path("M20 37H78L90 77H10Z", wood) + path("M18 48H82M14 61H85M20 31V83M80 31V83") + wave,
    chair: rect(14, 23, 72, 32, 6, wood) + rect(9, 55, 82, 12, 4, "#ffc378") + path("M22 67V82M76 67V82M17 40H83"),
    pond: path("M8 56Q12 36 34 38T68 32Q97 34 89 58T51 77Q4 79 8 56Z", blue) + dot(60, 46, 12, green) + dot(35, 51, 9, green) + bloom(65, 33, 8),
    bridge: rect(12, 18, 11, 62, 5, wood) + rect(77, 18, 11, 62, 5, wood) + path("M18 26Q50 56 82 26M18 63Q50 83 82 63") + Array.from({ length: 6 }, (_, i) => rect(8 + i * 14, 40 + Math.sin(i * Math.PI / 5) * 10, 14, 14, 3, "#ffa847")).join("") + wave,
    fish: path("M65 46L91 29 85 53 92 73 65 62Z", "#e88c35") + path("M8 55Q35 9 74 53Q38 98 8 55Z", gold2) + dot(27, 50, 4, ink2) + path("M42 34Q32 54 42 72M53 52L66 48 60 59Z", red) + dot(17, 26, 6, blue) + dot(29, 13, 4, paper2),
    blocks: rect(11, 49, 37, 36, 4, blue) + rect(50, 49, 37, 36, 4, red) + rect(31, 12, 37, 36, 4, gold2) + star(50, 30, 10, paper2),
    scale: path("M49 13V77M22 82H78M10 31L90 20M21 30L7 60H35L21 30M78 22L64 52H92L78 22", paper2) + dot(49, 26, 7, gold2) + path("M6 60Q21 85 36 60ZM63 52Q78 77 93 52Z", red),
    snow: path("M6 80L37 15 56 51 69 24 95 80Z", blue) + path("M24 42L37 15 51 42 36 35ZM58 47L69 24 81 47 69 40Z", paper2) + star(81, 13, 7),
    cut: path("M13 14H84V85L13 14Z", gold2) + path("M8 29L64 85H8Z", green) + path("M12 19L77 86"),
    ball: dot(50, 50, 37, "#f68941") + path("M21 28L80 72M26 78L73 22M15 50Q50 51 53 14M47 86Q45 50 86 52"),
    chest: rect(11, 27, 78, 56, 9, wood) + rect(9, 39, 82, 13, 3, gold2) + rect(41, 42, 18, 22, 3, gold2) + dot(50, 52, 3, ink2) + star(68, 18, 11),
    stamp: rect(20, 11, 60, 78, 7, "#ed7559") + rect(28, 20, 44, 60, 3, paper2) + path("M48 29V34M35 42V35H65V42M40 47H58L50 54V70H45M35 57H64", "none", "#a23523", 4),
    tiles: rect(12, 20, 38, 62, 5, paper2) + rect(50, 20, 38, 62, 5, paper2) + path("M18 42H43M30 30V71M18 62L30 43 43 62M57 42H81M69 30V71M56 64L69 43 82 64", "none", "#126c62", 4),
    stage: rect(10, 17, 80, 65, 5, paper2) + path("M11 19H43Q42 41 25 50Q32 59 35 81H11ZM89 19H57Q58 41 75 50Q68 59 65 81H89Z", red) + star(50, 53, 12),
    hill: dot(68, 27, 17, red) + path("M6 81L46 15 81 81Z", green) + path("M34 81L72 36 95 81Z", "#248f86") + wave,
    bow: path("M23 10Q91 50 23 90L44 50Z", paper2) + path("M23 10Q91 50 23 90", "none", wood, 7) + path("M17 50H91M75 39L91 50 75 61M18 41L31 50 18 59", "none", red, 5),
    pagoda: rect(28, 27, 44, 58, 4, red) + path("M50 5L89 33H11ZM27 45L9 59H91L73 45Z", green) + rect(40, 64, 20, 21, 4, gold2),
    brush: path("M25 60L71 9 86 22 35 71Z", wood) + path("M24 58Q9 59 10 91Q44 81 40 71Z", ink2) + path("M27 53L45 68", "none", gold2, 7) + path("M45 85H86", "none", red, 6),
    lens: dot(39, 38, 29, "#b6e9e9", ink2, 6) + path("M61 61L85 85", "none", ink2, 14) + path("M61 61L85 85", "none", wood, 7) + star(40, 37, 14),
    book: path("M50 29Q36 17 9 20V75Q33 70 50 83Q67 70 91 75V20Q64 17 50 29Z", paper2) + path("M50 29V83M19 37L37 41M19 49L37 53M61 41L79 37M61 53L79 49"),
    cafe: path("M12 37H74Q77 85 42 85Q8 85 12 37Z", red) + path("M75 42Q104 49 71 68M33 27Q23 18 35 9M51 27Q40 19 51 9") + star(42, 57, 11, paper2),
    run: path("M14 34L43 42Q50 60 82 54L94 74H27Q9 61 14 34Z", blue) + path("M22 65H90M10 21L33 28M4 36H8M45 49L34 57M57 54L46 62") + star(72, 26, 12),
    cart: path("M6 17H20L36 71H81M25 33H93L81 62H35Z", gold2) + dot(42, 81, 7, ink2) + dot(78, 81, 7, ink2) + path("M47 38V58M65 38V58"),
    paw: dot(20, 43, 10, wood) + dot(40, 25, 10, wood) + dot(63, 25, 10, wood) + dot(82, 45, 10, wood) + path("M23 74Q20 66 36 50Q48 36 60 48L78 67Q88 89 62 82Q48 76 37 82Q26 84 23 74Z", gold2),
    plane: path("M35 47L9 27 20 19 55 33 77 13Q94 4 88 24L68 46 79 80 70 89 51 62 31 78 29 92 18 83 8 73 22 68Z", paper2) + path("M57 30L69 43M36 49L50 62", "none", blue, 6),
    sprout: path("M50 77V44Q9 53 10 13Q46 9 50 44Q58 15 89 18Q85 53 50 48", green) + path("M10 84Q50 56 90 84Z", wood),
    map: path("M9 29L35 17 63 28 90 17V74L63 85 35 74 9 85Z", paper2) + path("M35 17V74M63 28V85M18 61Q41 19 74 48") + path("M69 42L83 56M83 42L69 56", "none", red, 5),
    bottle: path("M56 10L79 24 69 39 75 54 50 88 12 63 35 30 48 29Z", "#94e1dc") + path("M49 28L70 41M57 12L78 25", "none", wood, 5) + star(46, 58, 14),
    cup: path("M18 27H8Q8 55 32 51M82 27H92Q92 55 68 51M50 59V82M29 84H71", "none", ink2, 5) + path("M19 15H81Q79 64 50 64Q21 64 19 15Z", gold2) + star(50, 37, 13, paper2),
    lamp: rect(32, 13, 36, 71, 5, gold2) + dot(50, 48, 32, red) + path("M50 15Q13 49 50 81Q85 49 50 15M50 84V96", "none", gold2, 4),
    gate: path("M10 85V36Q50 -11 90 36V85Z", green) + path("M28 85V45Q50 19 72 45V85Z", ink2) + star(50, 57, 16)
  };
  function illustration(name, hat = 0) {
    if (name === "beacon") name = true ? "pagoda" : false ? "plane" : "light";
    const topper = hat === 1 ? star(76, 21, 13) : hat === 2 ? path("M24 24L19 3 40 14 50 2 62 14 80 3 74 24Z", gold2) : hat === 3 ? path("M80 4A18 18 0 1 0 95 29Q70 33 80 4Z", gold2) + star(90, 13, 6, paper2) : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${marks[name] || pet(name)}${topper}</svg>`;
  }

  // islands.js
  var sites = {
    math: {
      title: "数岛游乐港",
      unit: "晶石",
      petNames: ["小数灵", "蓝海豚", "星沙"],
      pets: ["sprite", "dolphin", "star"],
      titleQuest: "修复机械巨塔",
      prize: "齿轮灯塔",
      opening: "海上的巨塔停转了。校准配重、搭起检修台，再把光送到塔尖，让远航的船找到回家的方向。",
      ending: "齿轮重新转动，光束划过海面。你们修好了机械巨塔！",
      route: [["balance", "校准塔底的配重"], ["blocks", "搭建空中的检修台"], ["light", "点亮塔顶的棱镜"]],
      art: ["bridge", "fish", "blocks", "scale", "snow", "cut", "ball", "chest", "light", "wheel"],
      areas: { count: "fish", addsub: "fish", muldiv: "fish", fraction: "bridge", geometry: "cut", negative: "ski", square: "blocks", equation: "balance", function: "basket", pythagoras: "treasure", probability: "lab", complex: "light", calculus: "basket" },
      errand: "treasure",
      tournament: "balance",
      lesson: "数学机关"
    },
    chinese: {
      title: "文曲游艺坊",
      unit: "墨玉",
      petNames: ["团团熊猫", "白羽仙鹤", "如意麒麟"],
      pets: ["panda", "crane", "qilin"],
      titleQuest: "失落的藏书阁",
      prize: "藏书阁",
      opening: "一阵风吹散了镇阁古卷。找到知道真相的证人，修好残缺的字，再把散落的故事装订成册。",
      ending: "古卷重新装订，阁门上的篆印缓缓亮起。藏书阁重开了！",
      route: [["detective", "寻访最后一位目击者"], ["repair", "修复阁中残卷"], ["story", "补完遗失的故事"]],
      art: ["stamp", "tiles", "stage", "hill", "bow", "pagoda", "brush", "lens", "book"],
      areas: { center: "story", pinyin: "archery", hanzi: "press", chengyu: "theatre", poem: "poem", history: "history", peak: "repair", islet: "detective" },
      errand: "detective",
      tournament: "match",
      lesson: "学堂挑战"
    },
    english: {
      title: "Word Isles 游乐港",
      unit: "贝壳",
      petNames: ["彩羽鹦鹉", "栗子狐狸", "星眼猫头鹰"],
      pets: ["parrot", "fox", "owl"],
      titleQuest: "环游世界",
      prize: "远航候机楼",
      opening: "今天要赶上一趟国际航班。备好旅行用品，找到港口的接驳点，再根据广播安排登机。",
      ending: "最后一名旅客也登上了飞机。Welcome aboard！下一站，整个世界。",
      route: [["shop", "Shopping · 买齐旅行物资"], ["mail", "Directions · 找到接驳点"], ["airport", "Boarding · 听广播登机"]],
      art: ["mail", "cafe", "run", "cart", "paw", "plane", "sprout", "map", "crate"],
      areas: { alpha: "run", woods: "run", garden: "pack", farm: "farm", village: "rescue", harbor: "cafe", school: "map", park: "rescue", airport: "airport", turtle: "map", coral: "mail", light: "mail" },
      errand: "map",
      tournament: "run",
      lesson: "向导任务"
    }
  };
  var site2 = sites["chinese"];
  var events = [
    ["漂流瓶的藏宝图", "解开瓶里的线索，收下第一片星图。", "bottle"],
    ["迷路的小伙伴", "帮助路边的小动物，把它带回安全的地方。", "paw"],
    ["风暴后的码头", "修复风暴后的通路，让补给顺利到达。", "bridge"],
    ["岛民的邀请赛", "完成岛民的小游戏，留下你的最佳步数。", "cup"],
    ["月下集市", "帮掌柜完成委托或用材料换取月灯图纸和伙伴的月牙发饰。", "lamp"],
    ["双生石门", "把两只小船分别开到同色石台，合力开启洞窟。", "gate"]
  ];
  var objects = [
    ["house", "小屋", 3],
    ["garden", "花圃", 1],
    ["dock", "木码头", 2],
    ["hut", "伙伴窝", 2],
    ["tree", "果树", 1],
    ["chair", "长椅", 1],
    ["pond", "鱼塘", 2],
    ["lamp", "月灯", 2],
    ["cup", "纪念杯", 0],
    ["beacon", site2.prize, 0]
  ];
  var materials = Object.fromEntries(objects.map(([id, name, cost]) => [id, { name, cost }]));
  var visitedKey = (id, n) => `${id}:${n}`;
  function progressOf(save2) {
    const p = save2.islandClub || {};
    return save2.islandClub = {
      wood: 6,
      xp: 0,
      best: {},
      personal: [{}, {}],
      eventBest: {},
      wonEvents: {},
      finished: false,
      chapter: 0,
      lot: {},
      pets: [null, null],
      learned: {},
      moon: false,
      hat: 0,
      ...p
    };
  }
  function earn(p, n) {
    p.wood += n;
    p.xp += n;
  }
  var rank = (p) => p.xp >= 24 ? 4 : p.xp >= 12 ? 3 : p.xp >= 6 ? 2 : 1;
  function canEquip(p, id) {
    return id === 0 || id === 1 && (rank(p) >= 3 || !!p.wonEvents[6]) || id === 2 && rank(p) >= 4 || id === 3 && !!p.moon;
  }
  function recordEvent(p, id, moves) {
    const first = !p.wonEvents[id];
    p.eventBest[id] = Math.min(p.eventBest[id] || Infinity, moves);
    if (first) {
      p.wonEvents[id] = true;
      earn(p, 2);
      if (id === 4) p.moon = true;
      if (id === 6 && !p.hat) p.hat = 1;
    }
    return first;
  }
  function recordRace(p, id, level2, steps) {
    const key = visitedKey(id, level2);
    return steps.map((n, i) => p.personal[i][key] = Math.min(p.personal[i][key] || Infinity, n));
  }
  function win(p, id, level2, steps) {
    const key = visitedKey(id, level2), old = p.best[key];
    if (!old) earn(p, 3);
    p.best[key] = Math.min(old || Infinity, Math.max(1, steps));
    return !old;
  }
  function place(p, tool, index) {
    const old = p.lot[index];
    if (tool === "erase" && !old) return "这个位置已经是空地。";
    if (old === tool) return "这里已经放好了。";
    if (tool === "lamp" && !p.moon) return "去奇遇里的月下集市，先换取月灯图纸。";
    if (tool === "beacon" && !p.finished) return "完成终章后可以摆放这座地标。";
    if (tool === "cup" && !Object.keys(p.best).length) return "完成任意一关即可摆放纪念杯。";
    if (tool === "dock" && index < 15) return "码头要建在最下面一排的海边。";
    if ((tool === "cup" || tool === "beacon") && Object.values(p.lot).includes(tool)) return "只有一件纪念品，先收起原来那一件吧。";
    const delta = (materials[old]?.cost || 0) - (materials[tool]?.cost || 0);
    if (p.wood + delta < 0) return `还差 ${-p.wood - delta} ${site2.unit}。首次过关可获得材料。`;
    p.wood += delta;
    if (tool === "erase") delete p.lot[index];
    else p.lot[index] = tool;
    return tool === "erase" ? `已收起${materials[old].name}，材料全部退回。` : `${materials[tool].name}建好了！${old ? "原建筑材料已退回。" : ""}`;
  }

  // companions.js
  var T3 = globalThis.THREE;
  var cream = 16774356;
  var ink3 = 2108484;
  var gold3 = 16759608;
  var red2 = 15159353;
  var jade2 = 2599816;
  function companion(type, hat) {
    const group2 = new T3.Group(), wings = [];
    const owl = type === "owl", bird = owl || type === "parrot" || type === "crane";
    const coat = { panda: ink3, crane: cream, qilin: jade2, owl: 9851693, parrot: 14960179, fox: 15300913, dolphin: 3779810, star: gold3, sprite: 4573409 }[type];
    const body2 = sculpt("friend-" + type, ({ add, orb, rod, box }) => {
      if (type === "star") {
        const outline = new T3.Shape();
        for (let j = 0; j < 10; j++) {
          const a = j * Math.PI / 5, r = j % 2 ? 0.29 : 0.55;
          const x = Math.sin(a) * r, y = Math.cos(a) * r;
          if (!j) outline.moveTo(x, y);
          else outline.lineTo(x, y);
        }
        outline.closePath();
        const shape = new T3.ExtrudeGeometry(outline, { depth: 0.13, bevelEnabled: true, bevelSize: 0.054, bevelThickness: 0.08, bevelSegments: 3, steps: 1 });
        add(shape.translate(0, 0, -0.065), gold3);
        shape.dispose();
        for (const i of [-1, 1]) {
          orb(ink3, i * 0.12, 0.036, 0.163, 0.032, 0.055, 0.034);
          orb(red2, i * 0.19, -0.045, 0.16, 0.037, 0.02, 0.018);
        }
        orb(ink3, 0, -0.066, 0.161, 0.054, 0.022, 0.018);
        return;
      }
      if (type === "dolphin") {
        orb(coat, 0, 0.02, 0, 0.37, 0.345, 0.546, 0, -0.15);
        orb(cream, 0, -0.093, 0.133, 0.323, 0.232, 0.413);
        orb(coat, 0, 0.03, 0.487, 0.202, 0.116, 0.285);
        orb(cream, 0, -0.022, 0.5, 0.18, 0.074, 0.276);
        rod(coat, [0, 0.225, 0.04], [0, 0.524, -0.185], 0.134, 0.024);
        rod(coat, [0, 0.028, -0.15], [0, -0.18, -0.655], 0.283, 0.08);
        for (const i of [-1, 1]) {
          orb(coat, i * 0.157, -0.166, -0.656, 0.241, 0.049, 0.13, 0, 0, i * 0.39);
          orb(coat, i * 0.37, -0.13, -0.05, 0.212, 0.065, 0.123, -i * 0.65);
          orb(ink3, i * 0.254, 0.099, 0.38, 0.044);
          orb(cream, i * 0.262, 0.124, 0.405, 0.012);
        }
        return;
      }
      const head = type === "panda" ? cream : coat;
      orb(coat, 0, -0.167, 0, 0.325, 0.313, 0.291);
      orb(cream, 0, -0.19, 0.085, 0.291, 0.234, 0.225);
      orb(head, 0, 0.124, 0, 0.42, 0.357, 0.369);
      for (const i of [-1, 1]) {
        if (type === "panda") {
          orb(ink3, i * 0.304, 0.385, -0.043, 0.149, 0.152, 0.103);
          orb(ink3, i * 0.142, 0.156, 0.319, 0.103, 0.124, 0.063, -i * 0.42);
        } else if (type === "fox" || owl) {
          rod(coat, [i * 0.238, 0.315, 0], [i * 0.387, 0.61, -0.06], 0.168, 0.023);
          if (!owl) rod(16760716, [i * 0.277, 0.391, 0.09], [i * 0.364, 0.54, 0.031], 0.084, 0.014);
          orb(cream, i * 0.197, owl ? 0.125 : 0.02, 0.275, owl ? 0.192 : 0.171, owl ? 0.198 : 0.122, 0.095, i * 0.22);
        } else if (type === "qilin") {
          rod(gold3, [i * 0.216, 0.306, -0.062], [i * 0.31, 0.63, -0.165], 0.081, 0.014);
          rod(gold3, [i * 0.261, 0.48, -0.11], [i * 0.43, 0.556, -0.071], 0.048, 0.01);
          orb(jade2, i * 0.377, 0.275, -0.019, 0.165, 0.076, 0.08, i * 0.52);
          orb(cream, 0, 8e-3, 0.317, 0.238, 0.119, 0.122);
        } else if (bird) {
          orb(cream, i * 0.146, 0.144, 0.277, 0.166, 0.161, 0.096);
        }
        const eyeZ = bird || type === "panda" ? 0.382 : 0.355;
        orb(ink3, i * 0.149, 0.153, eyeZ, owl ? 0.086 : 0.054, owl ? 0.103 : 0.07, 0.044);
        orb(16777215, i * 0.149 - 0.013, 0.179, eyeZ + 0.037, 0.017);
        if (type !== "panda") orb(16419957, i * 0.252, 0.062, 0.295, 0.056, 0.03, 0.04);
        if (!bird && type !== "sprite") orb(coat, i * 0.295, -0.177, 0.093, 0.083, 0.161, 0.095, i * 0.43);
        orb(bird ? gold3 : coat, i * 0.146, -0.426, 0.1, 0.106, 0.072, 0.119);
      }
      if (bird) {
        rod(gold3, [0, 0.119, 0.353], [0, 0.013, type === "crane" ? 0.726 : 0.531], 0.094, 0.019);
        if (type === "crane") orb(red2, 0, 0.441, -0.028, 0.166, 0.088, 0.151);
        if (type === "parrot") for (const i of [-1, 0, 1]) orb(i ? 2656151 : jade2, 0.1 * i, -0.29, -0.27, 0.077, 0.295, 0.081, i * 0.25, 0.44);
      } else if (type === "sprite") {
        box(ink3, 0, -0.19, 0.313, 0.272, 0.052, 0.04, 0.02);
        for (const i of [-1, 1]) box(ink3, i * 0.067, -0.253, 0.303, 0.039, 0.153, 0.035, 0.014);
        orb(cream, 0, 0.062, 0.373, 0.043, 0.023, 0.012);
      } else orb(ink3, 0, 0.033, type === "qilin" ? 0.431 : 0.376, 0.063, 0.042, 0.039);
      if (type === "fox") {
        orb(coat, 0.275, -0.117, -0.3, 0.16, 0.35, 0.161, -0.6, -0.51);
        orb(cream, 0.451, 0.122, -0.414, 0.118, 0.146, 0.125, -0.57);
      }
    });
    group2.add(body2);
    if (bird || type === "sprite") for (const i of [-1, 1]) {
      const wing = sculpt("wing-" + type + i, ({ orb }) => {
        const color = type === "parrot" ? jade2 : type === "sprite" ? cream : coat;
        orb(color, 0.143 * i, 0, 0, 0.216, 0.103, 0.148, 0.22 * i);
        orb(type === "crane" ? ink3 : type === "parrot" ? 2316697 : color, 0.284 * i, 0.025, -0.028, 0.158, 0.071, 0.116, 0.32 * i);
      });
      wing.position.set(i * 0.233, -0.109, -0.045);
      wings.push(wing);
      group2.add(wing);
    }
    if (hat) {
      const deco = sculpt("deco" + hat, ({ orb, rod, lathe }) => {
        if (hat === 2) {
          lathe(gold3, [[0.01, 0], [0.166, 0], [0.19, 0.132], [0.03, 0.141], [0, 0.14]], 0, 0, 0, 10);
          for (let j = 0; j < 5; j++) {
            const x = Math.sin(j * 1.257) * 0.136, z = Math.cos(j * 1.257) * 0.136;
            rod(gold3, [x, 0.093, z], [x * 1.44, 0.259, z * 1.44], 0.085, 0.015);
            orb(gold3, x * 1.44, 0.255, z * 1.44, 0.034);
          }
          orb(red2, 0, 0.124, 0.183, 0.05);
        } else if (hat === 1) {
          for (let j = 0; j < 5; j++) {
            const a = j * 1.257;
            rod(gold3, [0, 0, 0], [0.162 * Math.sin(a), 0.162 * Math.cos(a), 0], 0.071, 0.01);
          }
          orb(cream, 0, 0, 0.043, 0.044);
        } else {
          for (let j = 0; j < 12; j++) {
            const a = 1.45 + j * 0.34;
            orb(gold3, 0.108 * Math.cos(a), 0.108 * Math.sin(a), 0, 0.018 + 0.038 * Math.sin(j * Math.PI / 11));
          }
          orb(cream, 0.048, 0.028, 0, 0.049);
        }
      });
      deco.position.set(hat === 2 ? 0 : 0.246, hat === 2 ? type === "star" ? 0.536 : 0.43 : 0.34, hat === 2 ? 0.024 : 0.266);
      group2.add(deco);
    }
    group2.userData = { wings, type, hat };
    return group2;
  }
  function animateFriend(obj, yaw, t, trick, level2) {
    const { type, wings } = obj.userData;
    obj.rotation.set(-0.095 + Math.sin(t * 2) * 0.086, yaw + Math.sin(t * 1.7) * 0.21 + (type === "dolphin" ? 0.76 : 0), level2 >= 12 ? trick * Math.PI * 2 : Math.sin(trick * Math.PI * 4) * 0.29, "YXZ");
    wings.forEach((wing, i) => wing.rotation.z = (i ? 1 : -1) * (0.12 + Math.sin(t * 7.5) * 0.47));
  }

  // expeditions.js
  var deltas = { n: [0, -1, "上"], s: [0, 1, "下"], w: [-1, 0, "左"], e: [1, 0, "右"] };
  var layouts = [
    { intro: "宝图上的两个叉：蓝船去 B2，橙船去 E3。两处都要停一只船。", points: [6, 14], rocks: [2, 7, 12, 16], start: [15, 4] },
    { intro: "让蓝船接到迷路的伙伴，再带它到右下的家。橙船要停在灯塔旁照明。", points: [19, 3], rocks: [7, 8, 11, 13, 16], start: [15, 9], rescue: 1 },
    { intro: "各收集一份木材，蓝船去左桥头，橙船去右桥头。", points: [11, 13], rocks: [2, 7, 12, 17], start: [15, 19], supply: [0, 4] },
    { intro: "双生石门要同时点亮。蓝船去蓝色石台，橙船去橙色石台。", points: [9, 5], rocks: [2, 6, 8, 17], start: [15, 19] },
    { intro: "穿过洞窟：两船各取一颗星，再到正中的两处宝座集合。", points: [7, 12], rocks: [1, 3, 11, 13, 15, 19], start: [5, 9], supply: [4, 0] }
  ];
  function voyage(map, duo2) {
    const data = layouts[map];
    let pos = data.start.slice(), picked = [false, false];
    const history = [];
    const target = (i) => data.supply && !picked[i] ? data.supply[i] : i === 0 && data.rescue !== void 0 && !picked[0] ? data.rescue : data.points[i];
    function step(cell, dir) {
      const [dx, dy] = deltas[dir];
      const x = cell % 5 + dx, y = Math.floor(cell / 5) + dy, to = y * 5 + x;
      return x >= 0 && x < 5 && y >= 0 && y < 4 && !data.rocks.includes(to) ? to : null;
    }
    const coordinate = (n) => "ABCDE"[n % 5] + (Math.floor(n / 5) + 1);
    function guide(i) {
      const dest = target(i), q = [[pos[i], ""]], seen = /* @__PURE__ */ new Set();
      for (const [n, first] of q) {
        if (n === dest) return first ? `${i + 1}P 向${deltas[first][2]}走一格，目标 ${coordinate(dest)}。` : "已到位";
        if (seen.has(n)) continue;
        seen.add(n);
        for (const dir of Object.keys(deltas)) {
          const next = step(n, dir);
          if (next !== null && !seen.has(next)) q.push([next, first || dir]);
        }
      }
    }
    return {
      roles: ["蓝船", "橙船"],
      goal: data.intro + (!duo2 ? " 单人可分别指挥两船。" : ""),
      hint() {
        const who = pos[0] === target(0) ? 1 : 0;
        return guide(who);
      },
      view() {
        const sea = Array.from({ length: 20 }, (_, n) => {
          const t = data.points.indexOf(n), src = data.supply?.indexOf(n) ?? -1;
          const ships = pos.map((p, i) => p === n ? `<b class="ip-boat ip-b${i + 1}">${i + 1}P</b>` : "").join("");
          const prop = data.rocks.includes(n) ? "hill" : data.rescue === n && !picked[0] ? "paw" : src >= 0 && !picked[src] ? map === 4 ? "star" : "dock" : t >= 0 ? map === 1 ? t ? "light" : "house" : map === 2 ? "bridge" : map === 0 ? "chest" : "gate" : "";
          return `<div class="ip-sea-cell ${t >= 0 ? "ip-goal" + (t + 1) : ""}" aria-label="${coordinate(n)}"><small>${coordinate(n)}</small>${prop ? illustration(prop) : ""}${ships}</div>`;
        }).join("");
        return `<div class="ip-scene ip-chart"><div class="ip-archipelago">${sea}</div><div class="ip-row">${pos.map((p, i) => `<b class="ip-label-${i + 1}">${i + 1}P · ${coordinate(p)} → ${coordinate(target(i))}${p === target(i) ? " ✓" : ""}</b>`).join("")}</div></div>`;
      },
      actions() {
        return [0, 1].flatMap((i) => Object.entries(deltas).map(([dir, [, , label]]) => ({ id: i + dir, p: i + 1, label: `${i ? "橙" : "蓝"}船 · ${label}`, disabled: step(pos[i], dir) === null })));
      },
      act(id) {
        const i = +id[0], next = step(pos[i], id[1]);
        if (next === null) return "前方有礁石。";
        history.push([pos.slice(), picked.slice()]);
        pos[i] = next;
        if (next === data.supply?.[i] || !i && next === data.rescue) picked[i] = true;
        if (pos.every((n, i2) => n === target(i2))) return { win: true, message: ["宝图里的两只宝箱都找到了！", "伙伴已安全回家。", "两边的木板合拢，码头恢复了通行。", "石门已打开，秘境地图出现在奇遇页。", "两颗星照亮了洞窟，纪念星徽归队！"][map] };
        return `${i + 1}P 在 ${coordinate(next)}，${next === target(i) ? "已经到位，等另一位。" : "下一站 " + coordinate(target(i)) + "。"}`;
      },
      undo() {
        if (history.length) [pos, picked] = history.pop();
      }
    };
  }
  function miniMap(id) {
    const k = { 0: 0, 1: 1, 2: 2, 5: 3, 6: 4 }[id];
    if (k === void 0) return null;
    return { id: "sea" + k, name: ["瓶中的坐标", "小岛救援", "修复栈道", "双生石门", "星光洞窟"][k], area: "奇遇海图", create: (_, duo2) => voyage(k, duo2) };
  }
  function expeditionWorld(host2, state, notify) {
    const T4 = window.THREE, buddies = [], textures = /* @__PURE__ */ new Map();
    let post, radar, visit = "", current = null, lastTime = 0, duration = 0, nearby = false, lastStep = null, travel = 0, trickTime = 0;
    function trick() {
      if (!host2.players().some((_, i) => state.pets[i] != null)) return host2.toast("打开伙伴页，选一位伙伴跟随你。");
      trickTime = 1;
      host2.sound?.("step");
    }
    function sprite(size) {
      const obj = new T4.Sprite(new T4.SpriteMaterial({ transparent: true, depthWrite: false }));
      obj.scale.set(size, size, 1);
      obj.visible = false;
      host2.scene().add(obj);
      return obj;
    }
    function picture(obj, type, hat = 0) {
      const id = type + hat;
      if (obj.name === id) return;
      obj.name = id;
      if (!textures.has(id)) {
        const img = new Image(), texture = new T4.Texture(img);
        if (T4.SRGBColorSpace) texture.colorSpace = T4.SRGBColorSpace;
        else texture.encoding = T4.sRGBEncoding;
        texture.minFilter = T4.LinearFilter;
        texture.generateMipmaps = false;
        img.onload = () => {
          texture.needsUpdate = true;
        };
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(illustration(type, hat));
        textures.set(id, texture);
      }
      obj.material.map = textures.get(id);
      obj.material.needsUpdate = true;
    }
    function hide() {
      if (post) post.visible = false;
      if (radar) radar.visible = false;
      for (const b of buddies) if (b) b.visible = false;
    }
    function tick(dt) {
      if (!host2.ready()) {
        hide();
        return;
      }
      const crew = host2.players(), p = crew[0];
      if (!p) return;
      lastTime += dt;
      duration += dt;
      trickTime = Math.max(0, trickTime - dt * 0.8);
      for (let i = 0; i < crew.length; i++) {
        const pet2 = state.pets[i], pos = crew[i];
        if (pet2 == null || !site2.pets[pet2]) {
          if (buddies[i]) buddies[i].visible = false;
          continue;
        }
        const type = site2.pets[pet2];
        let obj = buddies[i];
        if (!obj || obj.userData.type !== type || obj.userData.hat !== state.hat) {
          if (obj) host2.scene().remove(obj);
          obj = buddies[i] = companion(type, state.hat);
          obj.visible = false;
          host2.scene().add(obj);
        }
        const yaw = host2.yaw(), rightX = Math.cos(yaw), rightZ = -Math.sin(yaw);
        const other = crew[1 - i];
        const side = other ? Math.sign((pos.x - other.x) * rightX + (pos.z - other.z) * rightZ) || (i ? 1 : -1) : -1;
        const narrow = innerWidth < 520, offset = side * (narrow ? 1.03 : 1.42);
        obj.scale.setScalar(narrow ? 0.8 : 1.07);
        const x = pos.x + rightX * offset, z = pos.z + rightZ * offset;
        const lerp = !obj.visible || Math.hypot(obj.position.x - x, obj.position.z - z) > 6 ? 1 : 1 - Math.exp(-dt * 5);
        obj.position.x += (x - obj.position.x) * lerp;
        obj.position.z += (z - obj.position.z) * lerp;
        obj.position.y = pos.y + 1.45 + Math.sin(lastTime * 3 + i) * 0.18 + Math.sin(trickTime * Math.PI) * (state.xp >= 6 ? 1.4 : 0.24);
        animateFriend(obj, yaw, lastTime + i, trickTime, state.xp);
        obj.visible = true;
      }
      if (lastStep) {
        const delta = Math.hypot(p.x - lastStep.x, p.z - lastStep.z);
        if (delta < 3) travel += delta;
      }
      lastStep = { x: p.x, z: p.z };
      const zone = host2.zone();
      if (zone && visit !== zone) {
        visit = zone;
        current = null;
        duration = 0;
        travel = 0;
        nearby = false;
        notify(null, false);
      }
      if (current && state.wonEvents[current.id]) {
        current = null;
        duration = 0;
        travel = 0;
        nearby = false;
        notify(null, false);
      }
      if (!current && zone && duration > 6 && travel > 4) {
        const ids = [0, 1, 2, 3, 4, 5].filter((id) => !state.wonEvents[id]);
        if (ids.length) {
          const point = host2.spot(p);
          if (point) {
            current = { id: ids[Math.floor(Math.random() * ids.length)], ...point };
            notify(current, false);
          }
        }
        duration = 0;
        travel = 0;
      }
      if (post) post.visible = !!current;
      if (current) {
        post || (post = sprite(1.9));
        picture(post, "bottle");
        post.visible = true;
        post.position.set(current.x, current.y + 1.2 + Math.sin(lastTime * 2) * 0.14, current.z);
        const close2 = crew.some((pos) => Math.hypot(pos.x - current.x, pos.z - current.z) < 3.1);
        if (nearby !== close2) {
          nearby = close2;
          notify(current, close2);
        }
        if (!nearby && (duration > 90 || travel > 90)) {
          current = null;
          duration = 0;
          travel = 0;
          post.visible = false;
          notify(null, false);
        }
      }
      if (radar) radar.visible = false;
      if (state.xp >= 6 && crew.some((_, i) => state.pets[i] != null)) {
        const target = host2.treasure(p) || current;
        if (target && Math.hypot(target.x - p.x, target.z - p.z) < 32) {
          radar || (radar = sprite(0.84));
          picture(radar, "star");
          radar.visible = true;
          radar.position.set(target.x, target.y + 2.6 + Math.sin(lastTime * 4) * 0.16, target.z);
        }
      }
    }
    return { tick, hide, trick, get near() {
      return nearby ? current : null;
    } };
  }

  // club.js
  window.IslandModels = { ...sculpt_exports, ...scenery_exports };
  var escape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var tag = (n) => `<span class="ip-pill ip-b${n}">${n}P</span>`;
  var choices = ["小游戏", "伙伴", "家园", "奇遇", "终章"];
  var command = (key, label, cls = "", disabled = false) => `<button type="button" class="${cls}" data-cmd="${escape(key)}" ${disabled ? "disabled" : ""}>${label}</button>`;
  var indicator = (value, total) => `<span class="ip-progress">${value} / ${total}</span>`;
  var allowed = (node, who, duo2) => !node.disabled && (!duo2 || !node.dataset.owner || +node.dataset.owner === who);
  window.createIslandClub = function(host2) {
    window.islandTablet.attach({ ...host2, ...host2.tablet });
    const games = window.IslandGames;
    const launcher = document.getElementById("ip-open");
    if (!games?.length || !launcher) return null;
    const all = new Map(games.map((g) => [g.id, g]));
    const data = progressOf(host2.data);
    const panel = document.createElement("dialog");
    panel.id = "ip-dialog";
    panel.setAttribute("aria-label", site2.title);
    panel.style.cssText = "position:fixed;inset:0;border:0;margin:auto;padding:0;overflow:hidden;color-scheme:light;background:transparent;width:min(1090px,96vw);max-width:96vw;max-height:94vh;max-height:94dvh;box-shadow:0 18px 65px #00182f4d;border-radius:22px;touch-action:pan-y;";
    const shell = document.createElement("div");
    panel.append(shell);
    document.body.append(panel);
    const root = shell.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${play_default}</style><div class="ip-shell ${"chinese"}"><div class="ip-body"></div></div>`;
    const $2 = (s) => root.querySelector(s), $$ = (s) => Array.from(root.querySelectorAll(s));
    const body2 = $2(".ip-body");
    let tab = 0, round = null, banner = "", duel = false, invitation = null;
    const tools = ["house", "garden"];
    let architect = 1, viewHome = false, azimuth = 0.56;
    const cursors = [null, null], sticks = [null, null], repeat = [0, 0];
    let inputUntil = 0, persisted = true;
    const duo2 = () => host2.duo();
    const inPair = () => duo2() && !round?.contest;
    const teamCount = () => duo2() ? 2 : 1;
    const best = (id, n) => data.best[visitedKey(id, n)];
    const save2 = () => {
      persisted = host2.persist() !== false;
    };
    const voice = () => typeof round?.state.voice === "function" ? round.state.voice() : round?.state.voice;
    const locker = () => {
      inputUntil = performance.now() + 195;
      sticks.fill(null);
    };
    const stop = () => {
      host2.stop?.();
    };
    const say = (text) => {
      if (!text) return;
      stop();
      host2.say?.(String(text));
    };
    const world = expeditionWorld(host2, data, (post, near) => {
      invitation = post;
      launcher.classList.toggle("ip-news", !!post);
      launcher.title = near ? "接取奇遇 · G" : post ? "有新奇遇 · G" : "小游戏与家园 · G";
      if (post) host2.toast(near ? `发现「${events[post.id][0]}」· 按 G 接取` : "附近漂来一个瓶子，靠近后按 G 接取奇遇");
    });
    function open2(target) {
      if (panel.open || window.islandTablet.active || !host2.ready()) return;
      host2.pause(true);
      stop();
      world.hide();
      tab = 0;
      round = null;
      duel = false;
      banner = "";
      architect = 1;
      viewHome = false;
      $2(".ip-shell").classList.toggle("tablet", window.islandTablet.enabled);
      panel.showModal();
      locker();
      if (target && all.has(target)) start2(target, firstLevel(target));
      else if (world.near) showEvent(world.near.id);
      else render();
    }
    function leave() {
      if (!panel.open) return;
      stop();
      round = null;
      banner = "";
      panel.close();
      host2.pause(false);
      locker();
      document.activeElement?.blur();
    }
    function go(tabId, message = "") {
      stop();
      tab = tabId;
      round = null;
      viewHome = false;
      banner = message;
      locker();
      render();
    }
    function back() {
      if (viewHome) go(2);
      else if (round) go(tab);
      else if (tab !== 0) go(0);
      else leave();
    }
    function firstLevel(id) {
      return [1, 2, 3].find((n) => !best(id, n)) || 1;
    }
    function completed(id) {
      return [1, 2, 3].filter((k) => best(id, k)).length;
    }
    function credit() {
      return `<div class="ip-bank">${illustration("star")}<b>${data.wood}</b> ${site2.unit}</div>`;
    }
    function bar() {
      return `<div class="ip-bar">${round ? command("back", "‹ 返回", "ip-btn") : illustration("ship")}<div class="ip-brand">${site2.title}</div><div class="ip-spacer"></div>${credit()}${command("close", '×<span class="sr">返回探险</span>', "ip-close")}</div>
    ${!persisted ? '<div class="ip-warn">浏览器无法写入存档，本次成果暂留在页面中。</div>' : ""}
    ${round ? "" : `<nav aria-label="岛内活动">${choices.map((v, i) => command("tab:" + i, v, (tab === i ? "ip-selected " : "") + (i === 3 && invitation ? "ip-new" : ""))).join("")}</nav>`}`;
    }
    function tile(g) {
      const img = illustration(site2.art[games.indexOf(g)]), count = completed(g);
      const current = site2.areas[host2.zone()] === g.id;
      return command(`game:${g.id}`, `<span class="ip-cover">${img}</span><span class="ip-desc"><span class="ip-kicker">${current ? "本区推荐" : escape(g.area)}</span><b>${escape(g.name)}</b><small>${escape(g.intro)}</small><span class="ip-level-dots">${[1, 2, 3].map((i) => `<i class="${best(g.id, i) ? "lit" : ""}"></i>`).join("")} ${count}/3</span></span>`, "ip-tilegame" + (current ? " ip-recommended" : ""));
    }
    function hub() {
      const count = games.reduce((sum, g) => sum + completed(g.id), 0);
      const sorted = games.slice().sort((a, b) => Number(site2.areas[host2.zone()] === b.id) - Number(site2.areas[host2.zone()] === a.id));
      return `<div class="ip-heading"><div><h2>${duel ? "双人接力赛" : duo2() ? "两个人，一起解开机关" : "挑一个喜欢的挑战"} ${indicator(count, games.length * 3)}</h2>
      <p>${duel ? "同一关各玩一遍，比较操作步数。首通材料只发一次。" : `首过每关 +3 ${site2.unit}，用来布置家园。每局都能提示、重试或退出。`}</p></div>
      ${duo2() ? command("versus", duel ? "切回合作" : "试试双人赛", "ip-btn") : ""}</div>
      <div class="ip-grid ip-games">${sorted.map(tile).join("")}</div>
      <div class="ip-footnote">${site2.lesson}和答题也能收集${site2.unit}。支线不会替代主线解锁，退出后回到原地。</div>`;
    }
    function pets() {
      const level2 = rank(data), hatNames = ["原色", "星星发夹", "小皇冠", "月牙发饰"];
      const needed = ["", "Lv.3 或星光洞窟", "Lv.4", "月下集市"];
      return `<div class="ip-heading"><div><h2>同行伙伴 ${indicator("Lv. " + level2, 4)}</h2><p>成长 ${data.xp} · 首次收集材料就能成长，建造不会扣成长值。</p></div></div>
      <div class="ip-grid">${site2.petNames.map((name, j) => `<div class="ip-companion"><span class="ip-portrait">${illustration(site2.pets[j], data.hat)}</span><h3>${name}</h3><div class="ip-flex">${Array.from({ length: teamCount() }, (_, i) => command(`pet:${i}:${j}`, `${duo2() ? tag(i + 1) : ""} ${data.pets[i] === j ? "休息" : "跟随"}`, data.pets[i] === j ? "ip-btn ip-active" : "ip-btn")).join("")}</div></div>`).join("")}</div>
      <h3>成长礼物</h3><div class="ip-flex">${hatNames.map((title, i) => {
        const locked = !canEquip(data, i);
        return command("hat:" + i, title + (locked ? " · " + needed[i] : ""), data.hat === i ? "ip-btn ip-active" : "ip-btn", locked);
      }).join("")}</div>
      <p>Lv.1 · 小游戏提示　 /　Lv.2（6）· 在附近的${false ? "未完成机关" : "未开宝箱"}上方标星　 /　Lv.3（12）· 发夹　 /　Lv.4（24）· 皇冠</p>
      <p>选择跟随后，伙伴会在 3D 世界里陪你走。${true ? "不替换商铺购买的宠物。" : ""}不需要签到，也不会掉级。</p>
      <div class="ip-flex ip-results">${command("trick", level2 >= 3 ? "回到岛上 · 表演翻滚" : level2 === 2 ? "回到岛上 · 表演跳跃" : "回到岛上 · 伙伴点头", "ip-btn ip-primary", !data.pets.slice(0, teamCount()).some((v) => v != null))}<small>探索时按 Z 或按下手柄右摇杆</small></div>`;
    }
    function home() {
      if (viewHome) return `<div class="ip-heading"><h2>我的家园 · 立体沙盘</h2><div class="ip-flex">${command("rotate:-1", "↶ 向左", "ip-btn")}${command("rotate:1", "向右 ↷", "ip-btn")}${command("edit", "继续建造", "ip-btn ip-primary")}</div></div>
      <canvas class="ip-diorama" aria-label="根据已建造的地块绘制的三维家园" width="840" height="608"></canvas>`;
      const places = Array.from({ length: 20 }, (_, i) => {
        const item = data.lot[i];
        return command("cell:" + i, `<span class="sr">第 ${Math.floor(i / 5) + 1} 行第 ${i % 5 + 1} 格，${item ? materials[item].name : "空地"}</span>${item ? illustration(item) : '<span aria-hidden="true">＋</span>'}`, "ip-cell" + (i >= 15 ? " shore" : ""));
      }).join("");
      return `<div class="ip-heading"><div><h2>海边的家</h2><p>选好建材，再点空地建造。替换或收起都会全额退回材料。码头放在海边。</p></div>${command("preview", "查看 3D 家园", "ip-btn ip-primary")}</div>
    <div class="ip-play"><div class="ip-board"><div class="ip-village"><div class="ip-sky"><span>${site2.title} · ${Object.keys(data.lot).length} / 20</span>${illustration("ship")}</div><div class="ip-lot">${places}</div><div class="ip-shore">﹏　﹏　海 岸　﹏　﹏</div></div></div>
      <div class="ip-panel"><div class="ip-flex">${Array.from({ length: teamCount() }, (_, i) => command("architect:" + i, `${tag(i + 1)} ${materials[tools[i]]?.name || "收起"}`, "ip-btn" + (architect === i + 1 ? " ip-active" : ""))).join("")}</div>
      <div class="ip-builders">${objects.map(([id, name, cost]) => command("tool:" + id, `${illustration(id)}<span>${name}<small>${cost ? cost + " " + site2.unit : "纪念品"}</small></span>`, tools[architect - 1] === id ? "ip-btn ip-active" : "ip-btn")).join("")}
      ${command("tool:erase", "收起建筑", tools[architect - 1] === "erase" ? "ip-btn ip-active" : "ip-btn")}</div></div></div>
      <p>${duo2() ? "两人可以各自选建材，按自己对应的确认键建造。触屏请先点选 1P 或 2P。" : ""}首次过关可摆放纪念杯，月下集市解锁月灯，终章解锁${site2.prize}。</p>`;
    }
    function eventPanel() {
      const ids = [0, 1, 2, 3, 4, 5];
      if (data.wonEvents[5]) ids.push(6);
      if (invitation) ids.sort((a, b) => Number(b === invitation.id) - Number(a === invitation.id));
      return `<div class="ip-heading"><div><h2>漂流瓶委托</h2><p>漫游时会遇见随机邀请。这里也能直接接取，首次完成每份委托 +2 ${site2.unit}。</p></div></div>
      <div class="ip-grid">${ids.map((i) => {
        const [title, blurb, icon2] = events[i] || ["星光洞窟", "带两颗星星到洞窟中心，领取隐藏的纪念星徽。", "star"];
        return command("event:" + i, `<span class="ip-cover">${illustration(icon2)}</span><span class="ip-desc"><span class="ip-kicker">${data.wonEvents[i] ? "✓ 已完成" : invitation?.id === i ? "附近的新委托" : i === 6 ? "隐藏地图" : "等待帮忙"}</span><b>${title}</b><small>${blurb}</small></span>`, "ip-tilegame");
      }).join("")}</div>
      <p>${data.wonEvents[5] ? "双生石门已经打开。去星光洞窟探索吧！" : "传说两艘船一起打开双生石门，就能找到隐藏地图。"}</p>`;
    }
    function finale() {
      return `<div class="ip-story"><div><span class="ip-kicker">${data.finished ? "✓ 终章已完成" : "三幕连环挑战"}</span><h2>${site2.titleQuest}</h2><p>${data.finished ? site2.ending : site2.opening}</p></div>${illustration(false ? "light" : true ? "pagoda" : "plane")}</div>
      <div class="ip-grid">${site2.route.map(([id, label], i) => command("boss:" + i, `<span class="ip-cover">${illustration(site2.art[games.indexOf(all.get(id))])}</span><span class="ip-desc"><span class="ip-kicker">第 ${i + 1} 幕 · ${i < data.chapter ? "已点亮" : i === data.chapter ? "进行中" : "待解锁"}</span><b>${label}</b><small>${all.get(id).name} · 第 ${i + 1} 关</small></span>`, "ip-tilegame", i > data.chapter)).join("")}</div>
      <p>每幕通关都会保存进度。完成三幕后，获得 6 ${site2.unit}，可在家园中摆放「${site2.prize}」。</p>`;
    }
    function showEvent(id) {
      if (id === 6 && !data.wonEvents[5]) return;
      tab = 3;
      duel = false;
      if (id === 4) {
        if (data.moon) return start2(site2.errand, 1, { event: id });
        go(3, `月下集市 · 掌柜请你挑战「${all.get(site2.errand).name}」。完成委托就送月灯图纸和月牙发饰。`);
        const row = document.createElement("div");
        row.className = "ip-flex ip-market";
        row.innerHTML = illustration(site2.pets[0], 3) + command("errand", "接受委托", "ip-btn ip-primary") + command("buy", `直接兑换 · 2 ${site2.unit}`, "ip-btn", data.wood < 2);
        $2(".ip-flash").after(row);
        highlight("errand");
        return;
      }
      const map = miniMap(id);
      if (map) start2(map, 1, { event: id });
      else if (id === 3) start2(site2.tournament, 2, { event: id });
    }
    function boss(i) {
      if (i < 0 || i > data.chapter || i >= site2.route.length) return;
      tab = 4;
      start2(site2.route[i][0], i + 1, { boss: i });
    }
    function start2(id, n, options = {}) {
      stop();
      const g = typeof id === "string" ? all.get(id) : id;
      const contest = tab === 0 && duel && duo2();
      round = { g, n, options, contest, state: g.create(n, duo2() && !contest), moves: 0, hints: 0, done: false };
      banner = "";
      locker();
      render();
      say(voice());
    }
    function end(message) {
      const r = round;
      if (!r || r.done) return;
      r.done = true;
      r.result = message || "完成任务！";
      if (r.contest && !r.options.first) {
        host2.sound?.("win");
        return;
      }
      const { event, boss: boss2 } = r.options;
      let bonus = 0;
      if (event !== void 0) {
        if (recordEvent(data, event, r.moves)) bonus += 2;
        if (invitation?.id === event) invitation = null;
      } else {
        if (r.contest) r.records = recordRace(data, r.g.id, r.n, [r.options.first, r.moves]);
        if (win(data, r.g.id, r.n, r.contest ? Math.min(r.moves, r.options.first) : r.moves)) bonus += 3;
        if (boss2 !== void 0 && boss2 === data.chapter) {
          data.chapter++;
          if (data.chapter === site2.route.length && !data.finished) {
            data.finished = true;
            bonus += 6;
            earn(data, 6);
          }
        }
      }
      r.bonus = bonus;
      save2();
      host2.sound?.("win");
    }
    function result() {
      const r = round, { event, boss: boss2, first } = r.options;
      const switching = r.contest && !first, last = boss2 === 2;
      const next = switching ? "换 2P 挑战" : last ? "去家园摆放地标" : boss2 !== void 0 ? "下一幕 →" : event === 5 ? "进入星光洞窟" : event !== void 0 ? "返回奇遇" : r.n === 3 ? "换个游戏" : "下一关 →";
      const reason = r.contest ? first ? first === r.moves ? "两人打成平手！" : `${first < r.moves ? "1P" : "2P"} 用的步数更少！` : "轮到 2P 了" : last ? site2.titleQuest + " · 完成" : "挑战成功！";
      return `<div class="ip-result"><div class="ip-medal">${illustration("cup")}</div><div><h2>${escape(reason)}</h2><p>${escape(last ? site2.ending : r.result)}</p>
      <p>${first ? `1P ${first} 步 · 2P ` : ""}${r.moves} 步 · 本轮提示 ${r.hints} 次${switching ? "" : r.bonus ? ` · 首次奖励 +${r.bonus} ${site2.unit}` : " · 已记录，不重复发奖"}</p>
      ${r.records ? `<p>个人最佳 · 1P ${r.records[0]} 步 · 2P ${r.records[1]} 步</p>` : ""}
      ${event !== void 0 ? `<p>委托最佳 ${data.eventBest[event]} 步${event === 4 ? " · 已解锁月灯图纸和月牙发饰" : event === 6 ? " · 已解锁星星发夹" : ""}</p>` : ""}</div></div>
      <div class="ip-flex ip-results">${command("next", next, "ip-btn ip-primary")}${!switching ? command("retry", "再来一次", "ip-btn") : ""}${!switching && topicFor(r) ? command("study", "换道教材题试试", "ip-btn") : ""}${command("back", "返回", "ip-btn")}</div>`;
    }
    function topicFor(r) {
      const id = Array.isArray(r.g.topic) ? r.g.topic[r.n - 1] : r.g.topic;
      return host2.study && window.textbookTopics?.[id] ? id : null;
    }
    function step(id, player) {
      const r = round;
      if (!r || r.done) return;
      const a = r.state.actions().find((a2) => a2.id === id);
      if (!a || a.disabled) return;
      if (inPair() && player && a.p && player !== a.p) return;
      if (r.contest && player && player !== (r.options.first ? 2 : 1)) return;
      const who = inPair() ? player || a.p || 0 : 1;
      const response = r.state.act(id, who);
      r.moves++;
      banner = typeof response === "string" ? response : response?.message || "";
      if (response?.win) {
        end(banner);
        banner = "";
        locker();
      } else host2.sound?.("step");
      render(true);
      if (response?.say) say(response.say);
    }
    function board() {
      const r = round, s = r.state, { event, boss: boss2 } = r.options;
      const actions = s.actions();
      const label = boss2 !== void 0 ? `终章 · 第 ${boss2 + 1} 幕 / ${site2.route[boss2][1]}` : event !== void 0 ? `奇遇 · ${events[event]?.[0] || "星光洞窟"}` : r.contest ? `双人赛 · ${r.options.first ? "2P" : "1P"} 操作` : r.g.area;
      const roles = inPair() && s.roles?.length ? `<div class="ip-flex ip-roles">${s.roles.map((role, i) => `<span>${tag(i + 1)} ${escape(role)}</span>`).join("")}</div>` : "";
      const topic = window.textbookTopics?.[topicFor(r)];
      const record = event !== void 0 ? data.eventBest[event] : r.contest ? data.personal[r.options.first ? 1 : 0][visitedKey(r.g.id, r.n)] : best(r.g.id, r.n);
      return `<div class="ip-heading"><div><span class="ip-kicker">${escape(label)}</span><h2>${escape(r.g.name)}</h2></div>
      ${tab === 0 ? `<div class="ip-flex ip-levels">${[1, 2, 3].map((n) => command("level:" + n, `${best(r.g.id, n) ? "✓ " : ""}第 ${n} 关`, "ip-btn " + (r.n === n ? "ip-active" : ""), n === r.n)).join("")}</div>` : ""}</div>
      ${r.done ? result() : `<div class="ip-play"><div class="ip-board">${s.view()}</div><div class="ip-panel">
        ${roles}<div class="ip-task">${escape(s.goal)}</div>
        <div class="ip-actions">${actions.filter((a) => !a.board).map((a) => `<button class="ip-btn${a.wide ? " wide" : ""}" data-act="${escape(a.id)}" ${a.disabled ? "disabled" : ""}>${inPair() && a.p ? tag(a.p) + " " : ""}${escape(a.label)}</button>`).join("")}</div>
        <div class="ip-feedback" role="status">${escape(banner || "试一试，不限时间。需要帮助时可以叫伙伴。")}</div>
        <div class="ip-flex ip-extras">${voice() ? command("say", "重听", "ip-btn") : ""}${command("hint", `提示${r.hints ? " " + r.hints : ""}`, "ip-btn")}${s.undo ? command("undo", "撤回", "ip-btn", !r.moves) : ""}${command("retry", "重试", "ip-btn")}</div>
        <small>已操作 ${r.moves} 步${record ? ` · ${r.contest ? "个人最佳" : "最少"} ${record} 步` : ""}${topic ? ` · 相关练习「${escape(topic.name)}」` : ""}</small>
      </div></div>`}
      ${r.done ? `<div class="ip-board ip-complete">${s.view()}</div>` : ""}`;
    }
    function advance() {
      const r = round;
      if (!r?.done) return;
      const { boss: i, event } = r.options;
      if (r.contest && !r.options.first) return start2(r.g, r.n, { first: r.moves });
      if (i !== void 0) return i === 2 ? go(2, "新地标可用：" + site2.prize) : boss(i + 1);
      if (event !== void 0) return event === 5 ? showEvent(6) : go(3);
      if (r.n < 3) return start2(r.g, r.n + 1);
      go(0);
    }
    function op(str, person = 0) {
      const [action, k, v] = str.split(":"), n = Number(k), r = round;
      if (action === "close") return leave();
      if (action === "back") return back();
      if (action === "tab") return go(n);
      if (r) {
        if (action === "level") return start2(r.g, n);
        if (action === "next") return advance();
        if (action === "retry") return start2(r.g, r.n, r.contest && r.done ? {} : r.options);
        if (action === "study" && r.done && topicFor(r)) {
          const id = topicFor(r);
          leave();
          host2.study(id);
          return;
        }
        if (r.done) return;
        if (action === "hint") {
          r.hints++;
          const pet2 = site2.petNames[data.pets[(person || 1) - 1]] || "伙伴";
          banner = pet2 + "：" + r.state.hint();
          render(true);
          return;
        }
        if (action === "undo" && r.state.undo) {
          banner = r.state.undo() || "已撤回上一步。";
          render(true);
          return;
        }
        if (action === "say") say(voice());
        return;
      }
      if (action === "preview") {
        viewHome = true;
        banner = "";
        render();
        return;
      }
      if (action === "edit") return go(2);
      if (action === "rotate") {
        azimuth += n * Math.PI / 4;
        render(true);
        return;
      }
      if (action === "trick") {
        leave();
        world.trick();
        return;
      }
      if (action === "game") return start2(k, firstLevel(k));
      if (action === "boss") return boss(n);
      if (action === "event") return showEvent(n);
      if (action === "errand") return start2(site2.errand, 1, { event: 4 });
      if (action === "versus") {
        duel = !duel;
        return go(0);
      }
      if (action === "buy") {
        if (data.wood < 2 || data.moon) return;
        data.wood -= 2;
        data.moon = true;
        save2();
        return go(2, "获得了月灯图纸和伙伴的月牙发饰。还可以回集市接取委托。");
      }
      if (action === "pet") {
        data.pets[n] = data.pets[n] === +v ? null : +v;
        banner = data.pets[n] == null ? "伙伴回家休息了。" : `${site2.petNames[+v]} 会跟随 ${n + 1}P。`;
      } else if (action === "hat") {
        if (!canEquip(data, n)) return;
        data.hat = n;
        banner = "伙伴换好装扮了。";
      } else if (action === "architect") {
        architect = n + 1;
        banner = `正在为 ${architect}P 选建材。`;
      } else if (action === "tool") {
        architect = person || architect;
        tools[architect - 1] = k;
        banner = `${architect}P：点地块${k === "erase" ? "收起建筑" : "放置" + materials[k].name}。`;
      } else if (action === "cell") {
        architect = person || architect;
        banner = place(data, tools[architect - 1], n);
      } else return;
      if (!["tool", "architect"].includes(action)) save2();
      render(true);
    }
    function render(keep = false) {
      const top = body2.scrollTop, active = root.activeElement;
      const focusKey = active?.dataset.act || active?.dataset.cmd;
      const content = round ? board() : [hub, pets, home, eventPanel, finale][tab]();
      body2.innerHTML = bar() + `<main>${!round && banner ? `<div class="ip-flash" role="status">${escape(banner)}</div>` : ""}${content}</main>
    <footer>${duo2() ? `${tag(1)} A/D 选 · E 确认　${tag(2)} ←/→ 选 · Enter 确认` : "← → 选择 · Enter 确认"}　${round && !round.done ? "H 提示 · U 撤回 · T 重听 · " : ""}Esc 返回　<span>手柄：方向键选 · A 确认 · B 返回${round && !round.done ? " · X 重听/提示 · Y 撤回" : ""}</span></footer>`;
      if (window.islandTablet.enabled) $2("footer").innerHTML = (duo2() ? `${tag(1)} 蓝队　${tag(2)} 橙队　` : "") + "轻点场景或操作键，向上滑动查看更多。点右上角 × 回到岛上。";
      const canvas = $2(".ip-diorama");
      if (canvas) {
        try {
          preview(host2, data.lot, azimuth, canvas, "chinese");
        } catch (err) {
          const msg = document.createElement("p");
          msg.textContent = "沙盘暂时无法渲染，地块已保留。请返回建造界面。";
          canvas.replaceWith(msg);
          console.warn("Home preview", err);
        }
      }
      body2.scrollTop = keep && !round?.done ? top : 0;
      if (round) {
        const current = new Map(round.state.actions().map((a) => [a.id, a]));
        for (const node of $$("[data-act]")) {
          const def = current.get(node.dataset.act);
          if (!def || def.disabled || round.done) {
            node.setAttribute("disabled", "");
            continue;
          }
          if (def.p && inPair()) node.dataset.owner = def.p;
          if (round.contest) node.dataset.owner = round.options.first ? "2" : "1";
          if (!node.hasAttribute("aria-label")) node.setAttribute("aria-label", def.label);
        }
      }
      if (!keep || round?.done) cursors.fill(null);
      highlight();
      if (focusKey) {
        const node = $$("button:not(:disabled)").find((b) => (b.dataset.act || b.dataset.cmd) === focusKey);
        node?.focus({ preventScroll: true });
      }
    }
    const idOf = (node) => node.dataset.act != null ? "a:" + node.dataset.act : "c:" + node.dataset.cmd;
    function playable(who) {
      const list = $$("button[data-cmd],button[data-act],.ip-actions [data-act]").filter((b) => allowed(b, who, duo2()));
      const used = /* @__PURE__ */ new Set();
      return list.filter((b) => {
        const id = idOf(b);
        if (used.has(id)) return false;
        used.add(id);
        return true;
      });
    }
    function choose(nodes) {
      if (round && !round.done) return nodes.find((b) => b.dataset.act !== void 0);
      return nodes.find((b) => /^(game|next|event|boss|pet|cell|errand|rotate):?/.test(b.dataset.cmd)) || nodes[0];
    }
    function highlight(cmd) {
      for (const attr of ["data-p1", "data-p2"]) for (const b of $$(`[${attr}]`)) b.removeAttribute(attr);
      for (let i = 0; i < teamCount(); i++) {
        if (round?.contest && !round.done && i !== (round.options.first ? 1 : 0)) continue;
        const items = playable(i + 1), focus2 = items.find((b) => cmd ? b.dataset.cmd === cmd : idOf(b) === cursors[i]) || choose(items);
        cursors[i] = focus2 ? idOf(focus2) : null;
        if (focus2) focus2.setAttribute("data-p" + (i + 1), "");
      }
    }
    function move(who, dir) {
      if (round && !round.done && (!cursors[who - 1] || round.contest && who !== (round.options.first ? 2 : 1))) return;
      const nodes = playable(who);
      if (!nodes.length) return;
      const prev = nodes.findIndex((b) => idOf(b) === cursors[who - 1]);
      let next = nodes[(prev + nodes.length + Math.sign(dir)) % nodes.length];
      if (Math.abs(dir) === 2 && prev >= 0) {
        const origin = nodes[prev].getBoundingClientRect();
        let min = Infinity;
        for (const b of nodes) {
          const box = b.getBoundingClientRect();
          const y = (box.top + box.height / 2 - origin.top - origin.height / 2) * Math.sign(dir);
          const x = Math.abs(box.left + box.width / 2 - origin.left - origin.width / 2);
          if (y > 3 && y + 2 * x < min) {
            next = b;
            min = y + 2 * x;
          }
        }
      }
      cursors[who - 1] = idOf(next);
      highlight();
      next.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    function select(who) {
      if (round?.contest && !round.done && who !== (round.options.first ? 2 : 1)) return;
      const node = playable(who).find((b) => idOf(b) === cursors[who - 1]);
      if (!node) return;
      if (node.dataset.act != null) step(node.dataset.act, who);
      else op(node.dataset.cmd, who);
    }
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act],[data-cmd]");
      if (!b || b.hasAttribute("disabled") || !panel.open) return;
      if (b.dataset.act != null) step(b.dataset.act, 0);
      else op(b.dataset.cmd);
    });
    panel.addEventListener("cancel", (e) => {
      e.preventDefault();
      back();
    });
    launcher.onclick = () => open2();
    launcher.hidden = false;
    window.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.code;
      if (!panel.open) {
        if (k === "KeyZ" && !e.repeat && host2.ready() && !e.target.closest?.("textarea,input,[contenteditable]")) world.trick();
        if (k === "KeyG" && !e.repeat && host2.ready() && !e.target.closest?.("textarea,input,[contenteditable]")) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open2();
        }
        return;
      }
      e.stopImmediatePropagation();
      if (k === "Tab") return;
      e.preventDefault();
      const dir = { KeyA: -1, KeyD: 1, KeyW: -2, KeyS: 2, ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[k];
      const who = duo2() && (k.startsWith("Arrow") || k === "Enter" || k === "Slash") ? 2 : 1;
      if (dir) {
        move(who, dir);
        return;
      }
      if (e.repeat) return;
      if (k === "Escape") back();
      else if (k === "KeyG") leave();
      else if (k === "KeyH") op("hint", who);
      else if (k === "KeyU") op("undo", who);
      else if (k === "KeyT") op("say", who);
      else if (["KeyE", "Space", "Enter", "Slash"].includes(k) && performance.now() >= inputUntil) select(who);
    }, true);
    function handlePads(pads2, dt) {
      const shared = (i) => pads2.some((p) => p.tap(i)) && !pads2.some((p) => p.wasDown(i));
      if (!panel.open) {
        if (!host2.ready()) return false;
        if (shared(11)) world.trick();
        if (!shared(8)) return false;
        open2();
        return true;
      }
      const now = performance.now();
      if (shared(8)) {
        leave();
        return true;
      }
      if (shared(1)) {
        back();
        return true;
      }
      const pending = [];
      for (const p of pads2) {
        const i = p.id, who = i + 1;
        const d = Math.max(Math.abs(p.x), Math.abs(p.y)) < 0.46 ? 0 : Math.abs(p.x) > Math.abs(p.y) ? Math.sign(p.x) : Math.sign(p.y) * 2;
        if (sticks[i] === null && d) continue;
        if (d && (d !== sticks[i] || now >= repeat[i])) {
          move(who, d);
          repeat[i] = now + (d === sticks[i] ? 155 : 360);
        }
        sticks[i] = d;
        if (p.tap(4) || p.tap(5)) move(who, p.tap(4) ? -1 : 1);
        if (p.ry) body2.scrollTop += dt * p.ry * 490;
        if (now < inputUntil || round?.contest && !round.done && who !== (round.options.first ? 2 : 1)) continue;
        if (p.tap(2) && shared(2)) {
          op(voice() ? "say" : "hint", who);
          return true;
        }
        if (p.tap(3) && shared(3)) {
          op("undo", who);
          return true;
        }
        if (p.tap(0) && cursors[i]) pending.push({ who, key: cursors[i] });
      }
      const first = pending[0];
      if (first?.key.startsWith("a:")) {
        for (const move2 of pending) {
          if (!round || round.done || !move2.key.startsWith("a:")) break;
          if (move2 !== first && move2.key === first.key) continue;
          step(move2.key.slice(2), move2.who);
        }
      } else if (first && shared(0)) select(first.who);
      return true;
    }
    return {
      get active() {
        return panel.open;
      },
      open: open2,
      handlePads,
      recommend(zone, npc) {
        const quests = { jones: "mail", sam: "shop", joe: "farm", mia: "cafe", kim: "rescue", rita: "airport" };
        return all.get(quests[npc] || site2.areas[zone]);
      },
      tick(dt) {
        if (!panel.open) world.tick(dt);
      },
      studied(id) {
        if (!id || data.learned[id]) return;
        data.learned[id] = true;
        earn(data, 1);
        save2();
      }
    };
  };
})();
