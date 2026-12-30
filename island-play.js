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
  function footpath(from, to, passable2) {
    const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const stride = 0.68, distance = gap(from, to);
    if (!Number.isFinite(distance) || distance > 28 || distance < 0.25) return [];
    function clear(a, b) {
      const steps = Math.ceil(gap(a, b) / 0.32);
      for (let i = 1; i <= steps; i++) {
        const f = i / steps;
        if (!passable2(a.x + (b.x - a.x) * f, a.z + (b.z - a.z) * f)) return false;
      }
      return true;
    }
    if (clear(from, to)) return [to];
    const start2 = { i: 0, j: 0, x: from.x, z: from.z, cost: 0, f: distance };
    const frontier = [start2], costs2 = /* @__PURE__ */ new Map([[0, 0]]), tested = /* @__PURE__ */ new Map();
    let next = start2;
    for (let visited = 0; frontier.length && visited < 750; visited++) {
      let k = 0;
      for (let i = 1; i < frontier.length; i++) if (frontier[i].f < frontier[k].f) k = i;
      const p = frontier[k], last = frontier.pop();
      if (k < frontier.length) frontier[k] = last;
      if (costs2.get(p.i * 256 + p.j) < p.cost) continue;
      if (gap(p, to) < gap(next, to)) next = p;
      if (gap(p, to) < 0.52) break;
      for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
        if (!di && !dj) continue;
        const i = p.i + di, j = p.j + dj, key = i * 256 + j, cost = p.cost + stride * (di && dj ? Math.SQRT2 : 1);
        if (cost > distance + 11 || (costs2.get(key) ?? Infinity) <= cost) continue;
        const x = from.x + i * stride, z = from.z + j * stride;
        if (!tested.has(key)) tested.set(key, passable2(x, z));
        if (!tested.get(key) || !passable2((p.x + x) / 2, (p.z + z) / 2)) continue;
        costs2.set(key, cost);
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
    const spec = sheets[site3], math3 = site3 === "math", cn3 = site3 === "chinese";
    const tools = math3 ? ["pen", "line", "box", "circle", "eraser"] : ["pen", "eraser"];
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
      if (math3) {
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
      } else if (cn3) {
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
    function paint2(s, from = 0) {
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
      strokes.forEach((s) => paint2(s));
      if (stroke) paint2(stroke);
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
      <div class="tb-samples"><select aria-label="练习模板">${spec.samples.map((t) => `<option>${t}</option>`).join("")}</select>${math3 ? "" : `<input class="tb-copy" placeholder="${cn3 ? "输入汉字" : "输入英文"}" aria-label="自选临摹内容" maxlength="${cn3 ? 4 : 22}" autocomplete="off"><button class="tb-use">临摹</button>`}<label><input type="checkbox" id="tb-stylus" ${settings2.pen ? "checked" : ""}> 仅用笔书写</label></div>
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
        if (!math3 && strokes.length && strokes.at(-1).tool !== "clean") {
          strokes.push({ tool: "clean" });
          future.length = 0;
          redraw();
          controls();
        }
      };
      select.onchange = () => change(select.value);
      if (!math3) {
        const input = find(".tb-copy");
        find(".tb-use").onclick = () => {
          const v = input.value.trim();
          if (!v) return;
          change(cn3 ? [...v][0] : v);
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
      function point2(e) {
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
        stroke = { tool: e.button === 5 ? "eraser" : tool, color, pen: e.pointerType === "pen", id: e.pointerId, pts: [point2(e)] };
        paint2(stroke);
      };
      const extend = (e) => {
        if (!stroke || e.pointerId !== stroke.id) return;
        const list = e.getCoalescedEvents?.() || [];
        if (tool === "pen" || stroke.tool === "eraser") {
          const pts = list.length ? list.map(point2) : [point2(e)], from = stroke.pts.length;
          stroke.pts.push(...pts);
          paint2(stroke, from);
        } else {
          stroke.pts[1] = point2(e);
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
  var baseHost;
  var duo = false;
  var visible = false;
  var modal = false;
  var level = 1;
  var oldLevel = -1;
  var ratio = 1;
  var hasShadow = true;
  var showControls = () => enabled || host !== baseHost && matchMedia("(any-pointer:coarse)").matches;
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
    const active = showControls() && on && !modal;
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
    if (window.chapterAtlas?.active) return window.chapterAtlas.question || "";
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
    const T7 = window.THREE, ray = new T7.Raycaster(), rect2 = host.canvas.getBoundingClientRect();
    ray.setFromCamera(new T7.Vector2(2 * (x - rect2.left) / rect2.width - 1, 1 - 2 * (y - rect2.top) / rect2.height), host.camera);
    let goal;
    if (host.terrain) goal = ray.intersectObject(host.terrain, false)[0]?.point;
    else {
      const plane = new T7.Plane(new T7.Vector3(0, 1, 0), 0);
      goal = ray.ray.intersectPlane(plane, new T7.Vector3());
      if (goal) {
        const height = host.ground(goal.x, goal.z);
        if (height != null) {
          plane.constant = -height;
          goal = ray.ray.intersectPlane(plane, new T7.Vector3());
        }
      }
    }
    const from = host.players()[which];
    if (!goal || !from || host.ground(goal.x, goal.z) == null || Math.hypot(from.x - goal.x, from.z - goal.z) > 28) return note("请点附近可通行的地面");
    if (Math.hypot(from.x - goal.x, from.z - goal.z) < 0.25) return;
    hand.route = footpath(from, goal, host.passable);
    if (!hand.route.length) return note("这条路走不通，换个落点试试");
    if (!hand.marker) {
      hand.marker = new T7.Mesh(new T7.RingGeometry(0.29, 0.42, 28).rotateX(-Math.PI / 2), new T7.MeshBasicMaterial({ color: which ? 16745261 : 2128639, transparent: true, opacity: 0.9, side: T7.DoubleSide, depthWrite: false }));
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
    if (!host || !showControls()) {
      if (visible) show(false);
      return false;
    }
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
      baseHost = host = adapter;
      ratio = host.renderer().getPixelRatio();
      hasShadow = host.renderer().shadowMap.enabled;
      gestures(host.canvas);
      quality();
      frame(0);
    },
    useWorld(adapter) {
      show(false);
      reset();
      for (const h of hands) if (h.marker) {
        h.marker.parent?.remove(h.marker);
        h.marker.geometry.dispose();
        h.marker.material.dispose();
        h.marker = null;
      }
      host = adapter ? { ...baseHost, ...adapter } : baseHost;
      start = 0;
      frame(0);
    },
    write() {
      open("pen");
    },
    get touch() {
      return showControls();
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

  // atlas.css
  var atlas_default = `/* Keep the 3D canvas and touch controls shared between both worlds. */
body.at-active :is(#hud,#hud-top,#actions,#minimap-wrap,#hint-keys,#prompts,.prompts,#joy,#btn-jump,#zone-banner,#toasts,#toast,.player-tag){display:none!important}
body.at-title #title :is(.road,.ladder,.tzones){display:none}
.tb-english.at-title #title .tFoot{font-size:0}
.tb-english.at-title #title .tFoot:before{content:'点世界地图去任意关卡，穿过传送门前往下一片海域。';font-size:13px;line-height:1.5;display:block}
.tb-english.at-title #newBtn{margin-top:9px}
.tb-math.at-title.touch #controls-help span:nth-child(2){font-size:0}
.tb-math.at-title.touch #controls-help span:nth-child(2):after{content:'双人共用一块屏幕，左侧控制 1P，右侧控制 2P';font-size:13px}
:is(#at-choice,#at-panel,#at-hud){--sea:#096e70;--navy:#13364b;--paper:#fffdf6;--line:#bbd6da;--muted:#406276;--gold:#ffcf58;--mint:#e4f5ef;--accent:#0c7d75;--font:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft Yahei",sans-serif;--heading:"Fredoka","ZCOOL KuaiLe",var(--font);font:600 15px/1.45 var(--font);color:var(--navy);text-align:left;box-sizing:border-box;letter-spacing:0;text-shadow:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.tb-chinese :is(#at-choice,#at-panel,#at-hud){--sea:#1d655a;--navy:#283c37;--muted:#645844;--paper:#fff9eb;--line:#dbc8aa;--mint:#f3ebd9;--gold:#ffce73;--accent:#a83627;--heading:"Ma Shan Zheng","Kaiti SC",KaiTi,serif}
.tb-english :is(#at-choice,#at-panel,#at-hud){--navy:#103442;--sea:#08786c;--paper:#fffcf2;--gold:#ffcd56;--heading:"Fredoka",var(--font)}
:is(#at-choice,#at-panel,#at-hud) *{box-sizing:border-box;letter-spacing:normal;text-shadow:none}
:is(#at-choice,#at-panel,#at-hud) [hidden],#at-hud[hidden],#at-panel:not([open]){display:none!important}
:is(#at-choice,#at-panel,#at-hud) :is(button,select,input){font:inherit;cursor:pointer;touch-action:manipulation;border:1.5px solid var(--line);border-radius:13px;background:var(--paper);color:var(--navy);padding:9px 14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:0;line-height:1.4;margin:0;white-space:normal;box-shadow:0 2px var(--line);transition:background-color .15s}
:is(#at-choice,#at-panel,#at-hud) button:not(:disabled):active{scale:.975}
:is(#at-choice,#at-panel,#at-hud) button:disabled{opacity:.56;cursor:default}
:is(#at-choice,#at-panel,#at-hud) :is(button,select,input):focus-visible{outline:3px solid #308be2;outline-offset:2px}
#at-choice{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px 14px;margin:13px auto;max-width:min(600px,100%);width:fit-content;flex:none;padding:9px 12px;color:#fff;border:1px solid #ffffff60;background:var(--navy);border-radius:22px;box-shadow:0 6px 20px #102e4530}
#at-choice #at-start-map{border:1px solid #ffffff4a;box-shadow:none;color:white;gap:10px;max-width:100%;background:#ffffff12;justify-content:flex-start;text-align:left;padding:5px 12px}
#at-choice #at-start-map:hover{background:#ffffff26}
#at-choice #at-start-map span{display:block;min-width:0}
#at-choice #at-start-map small{display:block;color:#c4efea;font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:min(226px,56vw)}
#at-choice #at-start-map b{color:#ffda7f;margin-left:auto;font-size:20px}
#at-choice svg{width:38px;height:38px;flex:none}
#at-choice .at-amount{width:100%;color:#c8efe8;text-align:center;font-size:14px;padding:0 3px 3px}
.tb-english #at-choice{margin:12px auto 18px;width:100%}
.tb-english #at-choice #at-start-map{flex:1;min-width:min(100%,220px)}
.tb-chinese #at-choice{margin-block:0;max-width:min(548px,100%)}
#at-launch{min-height:42px;white-space:nowrap;cursor:pointer;pointer-events:auto}
.tb-chinese #at-launch{color:#fff5ce;background:#235e58}
.tb-english #at-launch{background:#087568;color:#fff7e2}
.tb-english #hud.busy #at-launch,.tb-math.in-ch #at-launch{display:none}
#at-hud{position:fixed;inset:0;pointer-events:none;z-index:12;--top:max(14px,env(safe-area-inset-top));--r:max(16px,env(safe-area-inset-right));--l:max(16px,env(safe-area-inset-left))}
#at-hud button{pointer-events:auto;box-shadow:0 3px 0 #0c304bb5,0 4px 13px #1437491e;border:2px solid var(--navy)}
#at-hud svg{height:24px;width:24px;flex:none}
#at-hud .at-status{position:absolute;top:var(--top);left:var(--l);right:var(--r);display:flex;align-items:flex-start;gap:15px;justify-content:space-between;z-index:4}
#at-hud #at-progress{display:flex;text-align:left;justify-content:flex-start;padding:10px 15px 10px 10px;min-width:0;width:fit-content;max-width:min(44vw,432px);border-radius:18px;gap:11px}
#at-progress>span{display:grid;gap:3px;min-width:0}
#at-progress strong{font:600 clamp(17px,2vw,23px)/1.3 var(--heading);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#at-progress small{font-size:13px;color:var(--sea);font-weight:700}
#at-progress .at-bar{display:block;border-radius:5px;background:#c8dfdd;overflow:hidden;height:5px;margin:3px 0}
#at-progress .at-bar i{background:var(--accent);display:block;height:100%}
#at-hud #at-progress svg{width:55px;height:55px;padding:4px;background:#e4f1ec;border-radius:50%}
#at-hud .at-nav,#at-hud .at-actions,#at-panel .at-row{display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:10px}
#at-hud .at-nav{justify-content:flex-end;gap:8px}
#at-hud .at-nav button{min-height:46px;padding:8px 13px;font-size:15px;font-weight:750}
:is(#at-hud,#at-panel) button.at-gold{background:var(--gold);border-color:var(--navy);color:var(--navy);font-weight:800}
#at-mini{position:absolute;right:var(--r);top:calc(var(--top) + 62px);z-index:3}
#at-hud #at-mini{background:#0b667bcc;border:2px solid white;padding:5px;overflow:hidden;border-radius:20px}
#at-hud #at-mini svg{display:block;width:clamp(132px,16vw,210px);height:auto;max-height:18vh}
#at-hud .at-crossing{position:absolute;top:0;left:0;padding:6px 11px;background:#0f524dee;border:1px solid #fff9;border-radius:10px;font-size:13px;line-height:1.4;color:white;white-space:nowrap;box-shadow:0 3px 6px #09292b26}
#at-hud .at-crossing:before{content:'⚑';color:#ffce53;margin-right:5px}
#at-hud.at-over .at-crossing{display:none}
#at-tags{position:absolute;inset:0;pointer-events:none;overflow:hidden}
#at-hud .at-outpost{position:absolute;top:0;left:0;pointer-events:auto;min-height:32px;font-size:13px;font-weight:bold;padding:5px 10px;border-radius:20px;color:white;background:#086564;border:2px solid #d1ffed;box-shadow:0 3px 6px #12394a55}
#at-hud .at-outpost.cache{background:#873d23;border-color:#ffe797;color:#fff4b2}
#at-hud.at-over .at-outpost{display:none}
#at-hud.at-reading{visibility:hidden}
#at-panel.at-docked::backdrop{background:linear-gradient(90deg,transparent,#0f203a44);backdrop-filter:none}
@media(min-width:800px){
 #at-panel.at-docked{width:47vw;margin:auto 2vw auto auto}
}
@media(max-width:799px){
 #at-panel.at-docked{margin:auto auto 2vh;max-height:61dvh}
}
#at-panel.at-docked .at-answers{grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}
#at-panel.at-docked .at-answers button{justify-content:center;min-height:59px}
#at-panel.at-docked .at-answers button:nth-child(even):enabled{background:#fdf2cc}
#at-panel.at-docked .at-answers button:nth-child(odd):enabled{background:#d9f5ee}
#at-panel .at-ask h3{white-space:pre-line}
#at-panel.at-explore .at-list svg{width:52px;height:52px;flex:none}
#at-hud .at-pin,#at-hud .at-person{position:absolute;left:0;top:0;will-change:transform;z-index:1}
#at-hud .at-pin{font-size:13px;background:#11334aea;color:white;line-height:1.28;max-width:178px;padding:6px 10px 6px 7px;min-height:38px;border:1.5px solid #fff9;border-radius:13px;box-shadow:0 3px 7px #15344f30}
#at-hud .at-pin span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#at-hud.at-touch .at-pin{min-height:44px}
#at-hud .at-pin b{font:800 14px/24px var(--font);color:var(--navy);background:white;min-width:25px;flex:none;border-radius:8px}
#at-hud .at-pin:after{content:'';position:absolute;bottom:-8px;border:4px solid transparent;border-top:5px solid white;left:calc(50% - 4px)}
#at-hud .at-pin.at-selected{background:var(--gold);color:var(--navy);z-index:2;border-color:var(--navy)}
#at-hud .at-pin.at-lit{background:#076e5e;color:white}
#at-hud.at-over #at-mini,#at-hud.at-over #at-target{display:none}
#at-hud.at-over .at-nav [data-at=view]{color:white;background:var(--accent)}
#at-hud.at-over #at-progress{max-height:76px;overflow:hidden}
#at-hud.at-over #at-progress strong,#at-hud.at-over #at-progress .at-bar{display:none}
#at-over-info{display:none}
.at-over #at-over-info{position:absolute;bottom:calc(12px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);display:block;width:max-content;max-width:93vw;color:white;font-size:14px;text-align:center;background:#0d3a4de8;border-radius:16px;padding:9px 18px;border:1px solid #fff7;line-height:1.55}
#at-over-info strong{display:block;color:var(--gold);font-size:17px}
@media(max-height:560px){.at-over #at-over-info{display:none}}
#at-hud .at-island{position:absolute;top:0;left:0;display:flex;flex-direction:column;gap:1px;border-radius:14px;border:2px solid white;min-height:42px;max-width:min(148px,20vw);padding:6px 12px;background:#11374bef;color:white;font-size:13px;box-shadow:0 3px 8px #16364458}
#at-hud .at-island strong{width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#at-hud .at-island small{font-weight:600;color:#aff1dc;font-size:11px}
#at-hud .at-island.at-current{background:#ffcf58;color:#11374b;border-color:#11374b}
#at-hud .at-island.at-current small{color:#11374b}
.at-island>b{display:none}
@media(max-width:570px),(max-height:520px){
 #at-hud.at-over .at-island{min-height:0;padding:0;width:clamp(26px,calc(65vw / var(--cols)),42px);height:clamp(26px,calc(65vw / var(--cols)),42px);border-radius:50%;font-size:14px}
 #at-hud .at-island :is(strong,small){display:none}.at-island>b{display:block}
}
#at-hud .at-person,#at-hud .at-actions b{color:white;font-weight:800;padding:2px 7px;border-radius:9px;border:2px solid white;box-shadow:0 2px 4px #001f3a35;font-size:14px}
#at-hud .at-team0{background:#1163c7}#at-hud .at-team1{background:#c54c17}
#at-target{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom,0px));display:grid;justify-items:center;gap:13px;width:min(860px,96vw)}
#at-target kbd{color:var(--navy);background:#fff9df;border:1px solid var(--navy);font:700 13px/1.5 var(--font);padding:1px 5px;height:auto;border-radius:6px}
#at-target>small,#at-pop{color:white;background:#133448da;border-radius:20px;padding:8px 14px;font-size:13px}
#at-hud .at-actions{gap:8px}#at-hud .at-actions button{max-width:min(340px,42vw);min-height:47px}
#at-hud .at-actions button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#at-hud.at-touch #at-target{bottom:calc(95px + env(safe-area-inset-bottom,0px));width:calc(100vw - 565px)}
#at-hud.at-touch .at-actions button{max-width:100%}
#at-hud.at-touch .at-actions{max-width:100%;min-width:0}
#at-hud.at-touch .at-actions button span{min-width:0}
#at-hud .at-actions .at-warp{background:#e1fff6;color:#075663;border-color:#14605a}
@media(max-width:995px) and (min-width:751px){#at-hud.at-duo.at-touch #at-target{width:calc(100vw - 590px);min-width:185px}}
@media(max-width:750px){#at-hud.at-touch .at-actions .at-warp span{max-width:65vw;white-space:normal}}
@media(max-height:570px){#at-hud.at-touch .at-actions .at-warp span{max-width:100%}}
#at-pop{position:absolute;left:50%;transform:translateX(-50%);bottom:31%;font-size:16px;text-align:center;max-width:90vw;z-index:4}
#at-panel{padding:0;margin:auto;position:fixed;inset:0;width:min(764px,95vw);max-width:96vw;max-height:92vh;max-height:92dvh;display:flex;flex-direction:column;overflow:hidden;color-scheme:light;border:2px solid var(--navy);border-radius:23px;background:var(--paper);box-shadow:0 18px 75px #041f4054;touch-action:pan-y}
#at-hud .at-nav .at-gates-link{color:white;background:#136979;border-color:#f8eac0;box-shadow:0 3px #17334d,0 0 0 2px #2f8792}
#at-hud .at-gate-label{position:absolute;left:0;top:0;max-width:min(240px,51vw);color:white;background:#103e50f5;border:2px solid #9cf4ea;font-size:14px;min-height:39px;padding:6px 11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#at-hud .at-gate-label.at-reverse{background:#483977;border-color:#eae3ff}
#at-hud.at-over .at-gate-label{display:none}
#at-hud.at-arrived:after{content:'';position:absolute;inset:0;pointer-events:none;animation:at-transit .65s ease-out forwards}
@keyframes at-transit{from{box-shadow:inset 0 0 160px 70px #61f6dc;opacity:.92}to{box-shadow:inset 0 0 0 0 #54fffe;opacity:0}}
@media(prefers-reduced-motion:reduce){#at-hud.at-arrived:after{animation:none}}
#at-panel.at-gates{width:min(590px,95vw)}
#at-panel .at-gate-card{margin:11px 0;display:flex;align-items:center;gap:15px;background:var(--mint);border-radius:18px;padding:18px}
#at-panel .at-gate-card svg{flex:none;width:73px;height:73px}
#at-panel .at-gate-card h3,#at-panel .at-gate-card p{margin:0}
#at-panel .at-gate-card small{color:var(--sea)}
#at-panel .at-gate-card .at-row{margin-top:10px;justify-content:flex-start}
@media(max-width:510px){#at-panel .at-gate-card{padding:12px;gap:8px}#at-panel .at-gate-card svg{width:39px;height:42px}#at-panel .at-gate-card .at-row button{font-size:13px;padding:6px 9px}}
@media(min-width:751px) and (max-width:1040px){#at-hud .at-nav button{font-size:13px;padding-inline:8px}#at-hud .at-nav{gap:5px}#at-hud .at-nav svg{display:none}#at-hud #at-progress{max-width:40vw}}
@media(max-width:750px),(max-height:570px){#at-hud .at-nav [data-at=explore]{grid-column:1/-1;min-height:33px}#at-hud #at-mini{top:calc(var(--top) + 139px)}}
#at-panel::backdrop{background:#092842a3;backdrop-filter:blur(3px)}
#at-panel header{display:flex;gap:15px;align-items:center;background:var(--navy);color:#fff;padding:13px 19px;flex:none}
#at-panel header>div{flex:1;min-width:0;overflow-wrap:anywhere}
#at-panel :is(h2,h3,p){margin:0;text-align:left;overflow-wrap:anywhere}
#at-panel h2{font:600 clamp(20px,2.3vw,28px)/1.3 var(--heading);color:white}
#at-panel h3{font-size:19px;line-height:1.55;margin-block:8px 13px;color:var(--navy);white-space:pre-line}
#at-panel header small{color:#bfe5df;display:block;font-size:13px;margin-bottom:3px}
#at-panel header button{background:#ffffff12;border:1px solid #fff8;color:white;box-shadow:none}
#at-panel .at-x{width:44px;padding:0;font-size:24px;flex:none}
#at-panel header .at-back{flex:none}
#at-panel button:focus{outline:3px solid #2777c6;outline-offset:2px}
#at-panel main{overflow:auto;padding:19px 22px 24px;touch-action:pan-y;overscroll-behavior:contain;min-width:0}
#at-panel p,#at-panel li{font-size:15px;color:var(--muted);line-height:1.68;font-weight:500;margin-block:9px}
#at-panel .at-list{display:grid;gap:9px;align-content:start;padding:5px;min-width:0}
#at-panel .at-list button>span{min-width:0}
#at-panel .at-list button{justify-content:start;text-align:left;width:100%;background:white;padding:12px;gap:12px;overflow-wrap:anywhere}
#at-panel .at-list button b{font-size:13px;min-width:36px;text-align:center;padding:6px 7px;background:var(--mint);border-radius:8px;color:var(--sea);flex:none}
#at-panel .at-list button.at-chosen{background:var(--mint);border:2px solid var(--sea)}
#at-panel .at-list button.at-chosen b{color:white;background:var(--sea)}
#at-panel .at-list em{margin-left:auto;flex:none;color:var(--sea);font-style:normal}
#at-panel button small{display:block;color:var(--muted);font-size:13px;margin-top:3px}
#at-panel .at-source{font-size:12px;margin:12px 0 0;text-align:center}
#at-panel .at-info,#at-panel .at-explain{display:flex;align-items:center;gap:16px;padding:16px;background:var(--mint);border-radius:16px;overflow-wrap:anywhere}
#at-panel .at-info b{font-size:18px}
#at-panel .at-info p{margin:4px 0 0}
#at-panel .at-info svg{width:72px;height:72px;flex:none}
#at-panel .at-row{margin-top:18px}
#at-panel .at-row .at-gold{max-width:100%;overflow-wrap:anywhere}
#at-panel .at-figure{display:block;width:auto;max-width:100%;max-height:29vh;object-fit:contain;margin:10px auto}
#at-panel .at-answers{display:grid;gap:10px}
#at-panel .at-answers button{background:white;justify-content:flex-start;font-size:17px;padding:12px 15px;text-align:left;overflow-wrap:anywhere;white-space:pre-line}
#at-panel .at-answers b{border:1px solid var(--line);width:29px;height:29px;flex:none;text-align:center;line-height:27px;border-radius:8px;font-size:14px}
#at-panel .at-answers .at-right{background:#d6f3db;border-color:#279a65;color:#18593c;opacity:1}
#at-panel .at-answers .at-wrong{background:#ffe2d3;border-color:#b74f25;color:#86270c;opacity:1}
#at-panel .at-explain{display:block;margin:15px 0 12px}
#at-panel .at-explain p{margin:4px 0 0;white-space:pre-line}
#at-feedback{margin-top:14px;color:var(--sea);font-size:16px}
#at-panel .at-alert{color:#942d17;background:#ffebc8;padding:8px 13px;border-radius:12px}
@media(max-width:995px){
 #at-hud.at-touch #at-target{width:calc(100vw - 473px)}
 #at-hud .at-actions{gap:5px}#at-hud .at-actions button{padding:7px 10px;font-size:14px;min-height:44px}
 .tb-enabled.tb-chinese #actions #at-launch{white-space:nowrap;min-width:49px;padding:0}
 .tb-enabled.tb-chinese #hud-top{max-width:calc(50vw - 186px)}
}
@media(max-width:750px){
 #at-panel header{padding:10px;gap:9px}#at-panel main{padding:12px 13px 19px}
 #at-panel .at-info{gap:10px;padding:12px}#at-panel .at-info svg{width:49px;height:49px}
 #at-panel .at-info b{font-size:16px}#at-panel .at-answers button{padding:8px 9px;font-size:16px}
 #at-panel header .at-back{padding:6px 10px}
 #at-choice{padding:7px;gap:5px;margin:7px auto}#at-choice .at-amount{font-size:12px}
 #at-choice svg{width:32px;height:32px}#at-choice #at-start-map{min-height:42px;font-size:15px}
 #at-hud{--l:10px;--r:10px;--top:max(9px,env(safe-area-inset-top))}
 #at-hud .at-nav{gap:5px;max-width:45%}#at-hud .at-nav button{font-size:13px;padding:6px 9px;min-height:42px}
 #at-hud #at-progress{padding:8px;max-width:54vw}#at-hud #at-progress svg,#at-hud .at-nav svg{display:none}
 #at-hud .at-status{gap:5px}#at-progress small{font-size:11px}#at-progress strong{font-size:16px}
 #at-mini{top:calc(var(--top) + 99px)}#at-hud #at-mini svg{width:100px;max-height:89px}
 #at-hud .at-pin{max-width:126px;font-size:12px}#at-hud.at-touch #at-target{width:95vw;bottom:calc(198px + env(safe-area-inset-bottom,0px))}
 #at-hud.at-touch .at-actions button{max-width:54vw}#at-hud .at-actions{gap:6px}
 .tb-english #at-launch{padding:6px;min-height:37px;font-size:12px}
}
@media(max-width:750px),(max-height:570px){
 #at-hud .at-island{font-size:11px;min-height:35px;padding:3px 5px;max-width:15vw;line-height:1.15;gap:2px}
 #at-hud .at-island small{font-size:10px}
 #at-hud .at-nav button{min-height:40px;min-width:0;flex:1;padding:6px 5px;font-size:12px;white-space:nowrap}
 #at-hud .at-nav{display:grid;grid-template-columns:1fr 1fr;width:46%;column-gap:5px;row-gap:6px}
 #at-hud.at-touch .at-actions button span{max-width:37vw}
}
@media(max-height:570px){
 #at-hud #at-mini{display:none}#at-hud.at-touch #at-target{width:calc(100vw - 399px);bottom:calc(56px + env(safe-area-inset-bottom,0px))}
 #at-hud.at-touch .at-actions button{max-width:100%}#at-hud .at-actions button{min-height:38px}
 #at-hud #at-progress svg{display:none}#at-hud #at-progress{padding:5px 11px}
 #at-hud .at-pin:not(.at-selected){display:none}#at-panel header{padding-block:6px}
}
`;

  // hero.js
  var skills = [
    { key: "flare", name: "流星斩", icon: "✦", detail: (n) => "造成 " + (16 + 7 * n) + " 点伤害，消耗 2 能量" },
    { key: "bloom", name: "春风术", icon: "✿", detail: (n) => "回复 " + (10 + 8 * n) + " 点生命，消耗 1 能量" },
    { key: "ward", name: "星盾", icon: "⬡", detail: (n) => "每回合自动抵挡 " + n * 2 + " 点伤害" },
    { key: "edge", name: "雷刃", icon: "ϟ", detail: (n) => "普攻永久增加 " + n * 3 + " 点伤害" }
  ];
  var costs = [2, 4, 6];
  var HERO_KEY = "star-isles.hero.v1";
  function heroStore(storage) {
    let memory;
    function read() {
      try {
        const raw = storage()?.getItem(HERO_KEY);
        if (raw && !memory?.temporary) return JSON.parse(raw);
      } catch {
      }
      return memory || { xp: 0, points: 0, levels: {}, victories: 0 };
    }
    function write(data) {
      memory = data;
      try {
        storage().setItem(HERO_KEY, JSON.stringify(data));
      } catch {
        memory.temporary = true;
      }
      return data;
    }
    function reward(n, battle = false) {
      const d = read();
      d.points += n;
      d.xp += n;
      if (battle) d.victories++;
      return write(d);
    }
    function learn(k) {
      const d = read(), current = d.levels[k] || 0;
      if (!skills.some((s) => s.key === k) || current >= costs.length || d.points < costs[current]) return false;
      d.points -= costs[current];
      d.levels[k] = current + 1;
      write(d);
      return true;
    }
    return { read, reward, learn };
  }
  var hero = heroStore(() => globalThis.localStorage);
  function encounter(index, levels, subject) {
    const rank2 = 1 + index % 5, max = 64 + (rank2 - 1) * 6;
    const pattern = { math: [7, 8, 21], chinese: [8, 19, 8], english: [6, 6, 9, 24] }[subject];
    const enemy = () => pattern[state.turn % pattern.length] + rank2 - 1;
    const state = { turn: 0, hp: 70, max, foe: max, energy: 1, result: "", log: "注意敌方预告，重击前使用格挡。" };
    const attack = () => 11 + 3 * (levels.edge || 0);
    function play(action) {
      if (state.result) return false;
      let hit = 0, heal = 0, guard = false;
      if (action === "hit") {
        hit = attack();
        state.energy = Math.min(4, state.energy + 1);
      } else if (action === "guard") {
        guard = true;
        hit = 5;
        state.energy = Math.min(4, state.energy + 2);
      } else if (action === "flare" && levels.flare && state.energy >= 2) {
        hit = 16 + levels.flare * 7;
        state.energy -= 2;
      } else if (action === "bloom" && levels.bloom && state.energy >= 1 && state.hp < 70) {
        heal = Math.min(70 - state.hp, 10 + levels.bloom * 8);
        state.energy--;
      } else return false;
      state.foe = Math.max(0, state.foe - hit);
      const loss = state.foe ? Math.max(0, (guard ? Math.floor(enemy() / 5) : enemy()) - 2 * (levels.ward || 0)) : 0;
      state.hp = Math.max(0, state.hp + heal - loss);
      state.turn++;
      state.log = (heal ? "恢复 " + heal + " 点生命" : "造成 " + hit + " 点伤害") + "，受到 " + loss + " 点伤害。";
      if (!state.foe) state.result = "won";
      else if (!state.hp) state.result = "lost";
      return true;
    }
    return { state, rank: rank2, enemy, attack, play, levels };
  }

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
      const mat = new T.Matrix4(), nm = new T.Matrix3(), paint2 = new T.Color();
      function add(g, c, x = 0, y = 0, z = 0, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0) {
        const base = xyz.length / 3, p = g.attributes.position, n = g.attributes.normal;
        if (!rx?.isQuaternion) rot.setFromEuler(angles.set(rx, ry, rz, "YXZ"));
        else rot.copy(rx);
        mat.compose(pivot.set(x, y, z), rot, size.set(w, h, d));
        nm.getNormalMatrix(mat);
        paint2.set(c);
        for (let i = 0; i < p.count; i++) {
          pos.fromBufferAttribute(p, i).applyMatrix4(mat);
          normal.fromBufferAttribute(n, i).applyNormalMatrix(nm);
          const f = 0.94 + 0.06 * normal.y;
          xyz.push(pos.x, pos.y, pos.z);
          norm.push(normal.x, normal.y, normal.z);
          rgb.push(paint2.r * f, paint2.g * f, paint2.b * f);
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
  function turf(geo, radius, style2) {
    const tex = cached(forms, `meadow-${style2}`, () => {
      const c = document.createElement("canvas");
      c.width = c.height = 1024;
      const g = c.getContext("2d");
      let seed = 17;
      const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
      g.fillStyle = style2 === "sand" ? "#fdf8ee" : "#f2f9ed";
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
        g.fillStyle = i % 3 === 0 ? "rgba(255,255,225,.75)" : style2 === "sand" ? "rgba(169,123,83,.25)" : "rgba(48,125,99,.21)";
        for (let j = 0; j < 3; j++) {
          g.beginPath();
          g.ellipse(x + j * 4 * s, y + random() * 5, 2.7 * s, 1.25 * s, j - 0.9, 0, Math.PI * 2);
          g.fill();
        }
      }
      const map = new T.CanvasTexture(c);
      map.anisotropy = 4;
      if (style2 === "valley") {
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
  function face(skin, hair, style2 = "short", four = false) {
    return sculpt(`face-${skin}-${hair}-${style2}-${four}`, ({ orb, rod, add }) => {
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
        if (style2 !== "monk") orb(hair, i * 0.179, 0.133, 0.393, 0.065, 0.019, 0.019, -i * 0.11);
      }
      rod(8404025, [-0.062, -0.11, 0.444], [0, -0.139, 0.437], 0.012);
      rod(8404025, [0, -0.139, 0.437], [0.062, -0.11, 0.444], 0.012);
      if (style2 === "monk" || style2 === "bald") return;
      orb(hair, 0, 0.028, -0.145, 0.515, 0.478, 0.404);
      orb(hair, 0, 0.264, 0.018, 0.506, 0.275, 0.456);
      orb(hair, -0.155, 0.302, 0.312, 0.302, 0.128, 0.137, 0.27);
      orb(hair, 0.26, 0.276, 0.288, 0.202, 0.116, 0.12, -0.48);
      for (const i of [-1, 1]) orb(hair, i * 0.422, 0.113, 0.145, 0.074, 0.183, 0.117, i * 0.12);
      if (style2 === "long") orb(hair, 0, -0.279, -0.28, 0.452, 0.47, 0.24);
      if (style2 === "pig") for (const i of [-1, 1]) orb(hair, i * 0.51, -0.154, -0.2, 0.162, 0.235, 0.165, i * 0.28);
      if (style2 === "bun") orb(hair, 0, 0.442, -0.19, 0.198);
    });
  }
  function trailHat(sea, team = 0) {
    return sculpt(`hat-${sea}-${team}`, ({ lathe, ring, orb, rod }) => {
      const col = sea ? [2377838, 2260714, 16741924][team] : 15646843;
      const band = sea ? [16299847, 1392520, 12074258][team] : 7881779;
      lathe(col, [[0, 0.245], [0.54, 0.235], [0.68, 0.248], [0.708, 0.275], [0.7, 0.305], [0.52, 0.323], [0.476, 0.345], [0.436, 0.59], [0.39, 0.649], [0.29, 0.672], [0, 0.664]], 0, 0, 0, 24);
      ring(sea ? [1256520, 737418, 9580818][team] : 11169852, 0, 0.278, 0, 0.69, 0.021, false, 28);
      if (team) ring(ivory, 0, 0.649, 0, 0.37, 0.017, false, 28);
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

  // arena.js
  var T2 = globalThis.THREE;
  var worlds = [
    ["math", "数岛奇航", "齿轮巨兽", 1671118],
    ["chinese", "文曲岛奇遇", "墨影灵狐", 11682139],
    ["english", "Word Isles", "风暴翼龙", 34678]
  ];
  function arena(s, g, animated) {
    const v = worlds.findIndex((w) => w[0] === "chinese"), col = worlds[v][3];
    const node = new T2.Group();
    node.position.set(s.x - s.ch.x, 0, s.z - s.ch.z);
    node.rotation.y = Math.PI - s.angle;
    g.add(node);
    const gold7 = 16764758, night = 2105679, ivory3 = 16774100;
    const gate = s.i === 8;
    node.add(sculpt("arena-" + gate, ({ rod, ring, orb, box }) => {
      rod(night, [0, 0.01, 0], [0, 0.16, 0], 2.45, 2.35, 24);
      ring(gold7, 0, 0.17, 0, 2.19, 0.052);
      ring(col, 0, 0.16, 0, 1.83, 0.07);
      if (gate) {
        ring(night, 0, 2.3, 0, 2.26, 0.29, true, 36);
        ring(6616575, 0, 2.3, 0.21, 2.13, 0.09, true, 36);
        ring(gold7, 0, 2.3, 0.16, 2.48, 0.07, true, 36);
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6;
          box(ivory3, 2.33 * Math.sin(a), 2.3 + 2.33 * Math.cos(a), 0.28, 0.15, 0.24, 0.14, 0.04, -a);
        }
      }
    }));
    const model = sculpt("actor-" + gate, ({ orb, rod, ring, box }) => {
      if (gate) {
        orb(3220852, 0, 0, 0, 1.98, 1.98, 0.13);
        for (let i = 0; i < 33; i++) {
          const a = i * 2.4, r = 0.34 + 1.53 * i / 33;
          orb(i % 2 ? ivory3 : 6748402, Math.sin(a) * r, Math.cos(a) * r, 0.19, 0.03 + i % 4 * 0.015);
        }
        for (let i = 0; i < 3; i++) {
          const a = i * Math.PI * 2 / 3;
          orb(worlds[i][3], Math.cos(a) * 1.21, Math.sin(a) * 1.21, 0.26, 0.36);
        }
        orb(gold7, 0, 0, 0.2, 0.46);
        return;
      }
      orb(col, 0, 0, 0, 1.31, 1.14, 1.13);
      for (const sign of [-1, 1]) {
        if (v === 0) {
          box(night, sign * 1.26, -0.17, 0, 0.68, 0.94, 0.84, 0.16);
          ring(gold7, sign * 1.26, -0.18, 0.43, 0.26, 0.09, true);
        } else if (v === 1) {
          rod(col, [sign * 0.69, 0.57, 0], [sign * 1.15, 1.81, 0], 0.59, 0.02);
          orb(ivory3, sign * 0.57, -0.33, 0.83, 0.57, 0.35, 0.24);
        } else {
          for (let j = 0; j < 3; j++) rod(j % 2 ? gold7 : col, [sign * 1, 0, 0], [sign * (2.52 - j * 0.18), 1.04 - j * 0.53, 0], 0.39, 5e-3);
        }
        orb(night, sign * 0.43, 0.16, 1, 0.21, 0.3, 0.15);
        orb(ivory3, sign * 0.44, 0.27, 1.13, 0.075);
        box(night, sign * 0.46, 0.49, 1, 0.64, 0.115, 0.14, 0.025, sign * 0.36);
        orb(night, sign * 0.73, -0.88, 0.16, 0.43, 0.29, 0.57);
      }
      orb(night, 0, -0.26, 1.1, 0.19, 0.12, 0.13);
      for (let k = -1; k < 2; k++) rod(gold7, [k * 0.37, 0.87, 0], [k * 0.5, 1.5 - Math.abs(k) * 0.18, 0], 0.25, 0.02);
    });
    node.add(model);
    animated.push({ s, node, model, gate });
  }

  // adventure.js
  var here = worlds.find((w) => w[0] === "chinese");
  var rootNames = { math: "math-game", chinese: "wenqu-island", english: "word-isles" };
  function warp(to, duo2) {
    if (!worlds.some((w) => w[0] === to)) return;
    if (window.starRoute) return window.starRoute(to, duo2);
    const folder = to === "math" && location.hostname === "helidong.github.io" ? "math-isles" : rootNames[to];
    location.href = new URL("../" + folder + "/index.html?warp=" + (duo2 ? "2" : "1"), location.href);
  }
  function land() {
    const mode = new URL(location.href).searchParams.get("warp");
    if (!mode && !window.starRoute) return;
    const pair = window.starRoute ? window.starDuo : mode === "2";
    const buttons = { math: ["btn-start", "btn-duo"], chinese: ["start", "start-duo"], english: ["startBtn", "duoBtn"] };
    const button = document.getElementById(buttons["chinese"][Number(pair)]);
    requestAnimationFrame(() => {
      if (button && !button.disabled && !window.chapterAtlas?.active) {
        button.click();
        if (window.chapterAtlas?.active) window.starReady?.();
      }
    });
  }
  function adventure({ dialog: dialog2, cmd: cmd2, host: host2, redraw, coast, chapter, duo: duo2, persist }) {
    let battle;
    function grow(n = 2, win2 = false) {
      const d = hero.reward(n, win2);
      redraw(d);
      return d;
    }
    function portals() {
      const d = hero.read();
      dialog2(
        "universes",
        "宇宙星门",
        "共同成长 · " + d.points + " 点可用 · 已击败 " + d.victories + " 位守卫",
        '<div class="sky-worlds">' + worlds.map(([id, name, boss], i) => cmd2(
          "warp:" + id,
          "<b>" + ["π", "文", "Aa"][i] + "</b><span>" + name + "<small>" + boss + " · " + [165, 132, 114][i] + " 岛</small></span><em>" + (id === "chinese" ? "当前" : "传送 ›") + "</em>",
          "sky-" + id,
          id === "chinese"
        )).join("") + '</div><div class="at-row">' + cmd2("skills", "技能树") + cmd2("visit:7", "挑战守卫", "at-gold") + (window.starHome ? cmd2("home", "返回星图") : "") + "</div>"
      );
    }
    function tree2(message = "") {
      const d = hero.read();
      dialog2(
        "skills",
        "星航技能树",
        "成长点 " + d.points + " · 累计获得 " + d.xp,
        '<p role="status">' + (message || "完成知识站或训练得 2 点，小游戏得 1 点，打败守卫得 3 点。重复通关也有奖励。") + "</p>" + (d.temporary ? "<p>浏览器无法写入存档，当前成长仅本次有效。</p>" : "") + '<div class="sky-skills">' + skills.map((s, i) => {
          const lv = d.levels[s.key] || 0, cost = costs[lv];
          return cmd2(
            "learn:" + s.key,
            "<b>" + s.icon + "</b><span>" + s.name + " " + (lv ? "Lv." + lv : "未解锁") + "<small>" + (lv ? s.detail(lv) : s.detail(1)) + (lv && cost ? "<br>升级后 · " + s.detail(lv + 1) : "") + "</small></span><em>" + (cost ? (lv ? "升级" : "解锁") + " · " + cost + " 点" : "已满级") + "</em>",
            "skill" + i,
            !cost || d.points < cost
          );
        }).join("") + '</div><div class="at-row">' + cmd2("visit:7", "挑战守卫", "at-gold") + cmd2("universe", "宇宙星门") + "</div>"
      );
    }
    function fight() {
      battle = encounter(chapter().order, hero.read().levels, "chinese");
      draw();
    }
    function draw() {
      const { state: s, rank: rank2, enemy, attack, levels } = battle;
      const gauge = (name, n, total, cls) => '<div class="hp ' + cls + '"><strong>' + name + "</strong><span>" + n + " / " + total + '</span><i><b style="width:' + 100 * n / total + '%"></b></i></div>';
      const over = s.result, won = over === "won";
      const panel = gauge(here[2], s.foe, s.max, "foe") + gauge(duo2() ? "双人小队" : "星航员", s.hp, 70, "crew") + '<p role="status">' + s.log + "</p>";
      const moves = '<div class="telegraph">敌方下回合 · ' + (enemy() >= 18 ? "重击" : "突袭") + " " + enemy() + "　能量 " + s.energy + '/4</div><div class="moves">' + cmd2("move:hit", "普攻 · " + attack() + "<small>能量 +1</small>", "at-gold") + cmd2("move:guard", "格挡 · 5<small>减伤至少 80% · 能量 +2</small>") + cmd2("move:flare", "流星斩<small>" + (levels.flare ? 16 + levels.flare * 7 + " 伤害 · 2 能量" : "待解锁") + "</small>", "", !levels.flare || s.energy < 2) + cmd2("move:bloom", "春风术<small>" + (levels.bloom ? "治疗 " + (10 + levels.bloom * 8) + " · 1 能量" : "待解锁") + "</small>", "", !levels.bloom || !s.energy || s.hp === 70) + '</div><div class="at-row">' + cmd2("skills", "撤退并查看技能") + "</div>";
      const result = '<div class="at-row">' + cmd2("visit:7", "再战") + cmd2("skills", "技能树 · " + hero.read().points + " 点", "at-gold") + cmd2("close", "回到岛上") + "</div>";
      dialog2(
        "arena",
        over ? won ? "守卫已降服 · +3 成长点" : "撤回营地，整装再战" : here[2] + "　Lv." + rank2,
        chapter().name + " · 第 " + (s.turn + (over ? 0 : 1)) + " 回合",
        panel + (over ? result : moves)
      );
    }
    function action(op, arg) {
      if (op === "universe") portals();
      else if (op === "home") {
        persist();
        window.starHome?.();
      } else if (op === "warp") {
        persist();
        warp(arg, duo2());
      } else if (op === "skills") tree2();
      else if (op === "learn") {
        if (hero.learn(arg)) {
          redraw(hero.read());
          host2.sound?.("win");
          tree2(skills.find((s) => s.key === arg).name + " 已提升至 Lv." + hero.read().levels[arg]);
        } else tree2("成长点不足或技能已满级。");
      } else if (op === "move" && battle?.play(arg)) {
        coast().strike(arg);
        if (battle.state.result === "won") {
          grow(3, true);
          host2.sound?.("win");
        } else host2.sound?.("step");
        draw();
      } else return false;
      return true;
    }
    return { grow, portals, fight, action };
  }

  // sky.css
  var sky_default = '#sky-menu{position:absolute;display:flex;left:var(--l);top:calc(var(--top) + 118px);gap:5px;z-index:5}\n#at-hud #sky-menu button{background:#21244c;color:#fff;font-weight:bold;font-size:14px;border-color:#d6e2ff;box-shadow:0 3px #182140;padding:6px 12px;min-height:39px}\n#at-hud #sky-menu [data-at=skills]{color:#ffe897}\n#at-hud.at-over #sky-menu{display:none}\n#at-hud .at-outpost[data-at="visit:7"]{background:#ab2943}\n#at-hud .at-outpost[data-at="visit:8"]{background:#403398}\n#at-panel :is(.sky-worlds,.sky-skills){display:grid;gap:10px}\n#at-panel :is(.sky-worlds,.sky-skills) button{text-align:left;display:flex;justify-content:flex-start;gap:15px;background:white;padding:14px;font-weight:800}\n#at-panel :is(.sky-worlds,.sky-skills) b{color:white;background:#5147a4;width:48px;height:48px;border-radius:18px;display:grid;place-items:center;font-size:24px;flex:none}\n#at-panel :is(.sky-math,.skill0) b{background:#1867b4}\n#at-panel :is(.sky-chinese,.skill3) b{background:#af3548}\n#at-panel :is(.sky-english,.skill1) b{background:#137b67}\n#at-panel :is(.sky-worlds,.sky-skills) em{margin-left:auto;color:#463590;font-style:normal;flex:none}\n#at-panel :is(.sky-worlds,.sky-skills) small,#at-panel .moves small{font-size:13px;display:block;font-weight:500;margin-top:3px}\n#at-panel .sky-skills button:disabled{opacity:.8}\n#at-panel.at-arena header,#at-panel.at-universes header,#at-panel.at-skills header{background:linear-gradient(112deg,#121739,#4d3c8b)}\n#at-panel .hp{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;margin:0 0 14px}\n#at-panel .hp i{height:12px;border-radius:6px;background:#dfe7ef;overflow:hidden;width:100%}\n#at-panel .hp b{display:block;background:#099777;height:100%;border-radius:6px}\n#at-panel .foe b{background:#e45358}\n#at-panel .telegraph{background:#f6e3ce;color:#853622;padding:10px;border-radius:10px;margin:10px 0}\n#at-panel .moves{display:grid;grid-template-columns:1fr 1fr;gap:9px}\n#at-panel .moves button{flex-direction:column;gap:1px;font-weight:bold}\n@media(max-width:750px),(max-height:570px){\n #sky-menu{display:grid;grid-template-columns:1fr 1fr;top:calc(var(--top) + 104px);max-width:47vw}\n #at-hud #sky-menu button{font-size:12px;padding:4px 9px;min-height:33px}\n #at-hud #sky-menu [data-at=skills]{grid-column:1/-1}\n #at-panel :is(.sky-worlds,.sky-skills) button{padding:9px;gap:7px}\n #at-panel :is(.sky-worlds,.sky-skills) b{width:35px;height:35px;font-size:19px}\n}\n@media(max-width:799px) and (orientation:portrait){\n #at-panel.at-arena main{padding:10px 14px}\n #at-panel.at-arena header{padding:8px 12px}\n #at-panel.at-arena h2{font-size:18px}\n #at-panel .hp{margin-bottom:7px;gap:2px}\n #at-panel .moves button{padding:5px;font-size:14px}\n #at-panel .moves small{font-size:11px}\n #at-panel .telegraph{padding:6px;margin:5px 0;font-size:14px}\n}\n@media(max-height:530px){#sky-menu{top:calc(var(--top) + 82px);display:flex}}\n';

  // chapters.js
  var SPACING = 122;
  function chapterType(label) {
    if (label.startsWith("旧版课时")) return "旧版";
    if (label.startsWith("预备单元")) return "预备";
    if (label.startsWith("复习")) return "复习";
    if (label.startsWith("综合与实践")) return "实践";
    if (label.startsWith("数学建模")) return "建模";
    if (label.startsWith("数学探究")) return "探究";
    return "正课";
  }
  function organize(topics, questions2) {
    const byId = /* @__PURE__ */ new Map(), volumes = /* @__PURE__ */ new Map(), units = /* @__PURE__ */ new Map();
    for (const [id, t] of Object.entries(topics)) {
      const key = t.grade + "·" + t.volume;
      if (!volumes.has(key)) volumes.set(key, { key, grade: t.grade, volume: t.volume, name: t.grade + (t.grade === "高中" ? " · " : "") + t.volume, chapters: [] });
      const book = volumes.get(key), code = key + "·" + t.chapter;
      if (!units.has(code)) {
        const ch2 = { book, name: t.chapter, key: code, type: chapterType(t.chapter), stations: [] };
        book.chapters.push(ch2);
        units.set(code, ch2);
      }
      const ch = units.get(code), station2 = { id, ...t, ch, questions: [], number: ch.stations.length + 1 };
      ch.stations.push(station2);
      byId.set(id, station2);
    }
    for (const q of questions2) if (q.topicId) {
      const station2 = byId.get(q.topicId);
      if (!station2) throw Error("Unknown textbook topic " + q.topicId);
      station2.questions.push(q);
    }
    const books = [...volumes.values()], chapters = [];
    for (const [i, book] of books.entries()) {
      book.index = i;
      const order = (ch) => {
        const n = ch.name.match(/^第(\d+)单元/);
        if (n) return +n[1];
        if (ch.type === "预备") return -100 + Number(ch.name.match(/\d+/)?.[0] || 0);
        if (ch.type === "正课") return 0;
        return ch.type === "旧版" ? 200 : 100;
      };
      book.chapters.sort((a, b) => order(a) - order(b));
      for (const [idx, ch] of book.chapters.entries()) {
        ch.index = idx;
        ch.order = chapters.length;
        chapters.push(ch);
        ch.caption = ch.name.match(/^第.{1,6}?(?:单元|章)$/) ? ch.stations.slice(0, 2).map((t) => t.name).join(" · ") : ch.name.replace(/^(第\S+?(?:章|单元)|综合与实践|数学探究|数学建模|旧版课时|复习|预备单元\d+)\s+/, "");
        ch.badge = ch.name.match(/^(第\S+?(?:单元|章)|预备单元\d+)/)?.[0] || ch.type;
        if (ch.type !== "正课" && ch.type !== "预备") ch.badge += book.chapters.slice(0, idx + 1).filter((c) => c.type === ch.type).length;
        for (const st of ch.stations) if (!st.questions.length) throw Error("No exercise for " + st.id);
      }
      book.stations = book.chapters.flatMap((c) => c.stations);
      book.legacy = book.chapters.filter((ch) => ch.type === "旧版").length;
      book.extra = book.chapters.filter((ch) => ch.type !== "正课").length;
      layout(book);
    }
    for (const [i, book] of books.entries()) {
      book.gates = [];
      if (i > 0) placeGate(book, -1, books[i - 1].chapters.at(-1));
      if (i + 1 < books.length) placeGate(book, 1, books[i + 1].chapters[0]);
    }
    return { books, chapters, byId };
  }
  function placeGate(book, dir, destination) {
    const ch = dir < 0 ? book.chapters[0] : book.chapters.at(-1);
    const r = ch.radius - 3.6;
    let best;
    for (let k = 0; k < 96; k++) {
      const a = k * Math.PI / 48, dx = Math.sin(a), dz = -Math.cos(a), x = ch.x + r * dx, z = ch.z + r * dz;
      if (ch.neighbours.some((n) => Math.hypot(ch.x - n.x, ch.z - n.z) * 0.8 < (n.x - ch.x) * dx + (n.z - ch.z) * dz)) continue;
      const clearance = Math.min(...ch.stations.map((s) => Math.min(Math.hypot(s.x - x, s.z - z), Math.hypot(s.x + 4.3 * Math.sin(s.angle) - x, s.z - 4.3 * Math.cos(s.angle) - z))));
      const score = Math.min(9, clearance) - Math.hypot(a > Math.PI ? a - 2 * Math.PI : a) * 0.9;
      if (!best || score > best.score) best = { ch, dir, destination, x, z, dx, dz, angle: a, score };
    }
    const gate = best;
    ch.props = ch.props.filter((o) => Math.hypot(o.x - gate.x, o.z - gate.z) > 5.6);
    book.gates.push(gate);
  }
  function gateLanding(gate, player, duo2) {
    const side = duo2 ? player ? -1.22 : 1.22 : 0;
    return { x: gate.x + gate.dz * side - gate.dx * 2.96, z: gate.z - gate.dx * side - gate.dz * 2.96 };
  }
  function link(a, b) {
    const len = Math.hypot(b.x - a.x, b.z - a.z), dx = (b.x - a.x) / len, dz = (b.z - a.z) / len;
    return { a, b, dx, dz, length: len - a.radius - b.radius + 3, x: a.x + dx * (a.radius - 1.5), z: a.z + dz * (a.radius - 1.5) };
  }
  function layout(book) {
    const n = book.chapters.length, cols = Math.ceil(Math.sqrt(n * 1.38));
    book.bridges = [];
    book.columns = cols;
    book.rows = Math.ceil(n / cols);
    for (const [k, c] of book.chapters.entries()) {
      const row = Math.floor(k / cols), col = row % 2 ? cols - 1 - k % cols : k % cols;
      const seed = (book.index + 1) * 13 + k * 3.25;
      c.radius = (22 + Math.min(13, c.stations.length * 0.74)) * 1.45;
      c.x = col * SPACING + Math.sin(seed) * 4;
      c.z = -row * SPACING + Math.cos(2 * seed) * 5;
      c.variant = (book.index * 3 + k) % 6;
      if (k) book.bridges.push(link(book.chapters[k - 1], c));
      c.props = [];
      for (const [i, st] of c.stations.entries()) {
        const a = 2 * Math.PI * i / c.stations.length, d = c.radius * (0.61 + 0.054 * Math.sin(i * 3.4));
        st.x = c.x + d * Math.sin(a);
        st.z = c.z - d * Math.cos(a);
        st.angle = a;
      }
      c.neighbours = [book.chapters[k - 1], book.chapters[k + 1]].filter(Boolean);
    }
    for (const c of book.chapters) {
      for (let i = 0; i < 44; i++) {
        const a = (i + c.order * 0.37) * 2.4, r = c.radius * (0.76 + 0.098 * Math.sin(i * 17) ** 2);
        const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r;
        if (c.neighbours.some((b) => Math.abs((x - c.x) * (b.z - c.z) - (z - c.z) * (b.x - c.x)) / Math.hypot(b.x - c.x, b.z - c.z) < 4.9)) continue;
        if (c.stations.some((s) => Math.hypot(s.x - x, s.z - z) < 4.2 || Math.hypot(s.x + 4.3 * Math.sin(s.angle) - x, s.z - 4.3 * Math.cos(s.angle) - z) < 3.8) || c.props.some((p) => Math.hypot(p.x - x, p.z - z) < 3.2)) continue;
        c.props.push({ x, z, size: 0.77 + 0.45 * Math.abs(Math.sin(a * 6)), kind: i % 5 });
      }
    }
  }
  function islandAt(book, x, z, margin = 0) {
    return book.chapters.find((c) => (x - c.x) ** 2 + (z - c.z) ** 2 <= (c.radius + margin) ** 2);
  }
  function passable(book, x, z) {
    const c = islandAt(book, x, z, -0.32);
    if (c) return (x - c.x) ** 2 + (z - c.z) ** 2 > 2.56 ** 2 && !c.stations.some((s) => (s.x - x) ** 2 + (s.z - z) ** 2 < 1.22 ** 2) && !c.props.some((p) => (p.x - x) ** 2 + (p.z - z) ** 2 < (0.56 * p.size + 0.33) ** 2);
    return book.bridges.some((b) => {
      const u = (x - b.x) * b.dx + (z - b.z) * b.dz, v = (x - b.x) * b.dz - (z - b.z) * b.dx;
      return u >= 0 && u <= b.length && Math.abs(v) < 2.18;
    });
  }
  function journey(data, syllabus2) {
    const p = data.atlas ?? (data.atlas = { solved: {}, flags: {} });
    p.solved ?? (p.solved = {});
    p.flags ?? (p.flags = {});
    const count = (st) => st.questions.reduce((n, q) => n + Number(p.solved[q.id] === 1), 0);
    const done = (st) => count(st) === st.questions.length;
    const lit = (ch) => ch.stations.filter(done).length;
    const passed = (ch) => ch.stations.every(done);
    const progress = (book) => book.chapters.filter(passed).length;
    const first = (ch) => ch.stations.find((s) => !done(s)) || ch.stations[0];
    function answer(q) {
      const st = syllabus2.byId.get(q.topicId);
      if (!st || !st.questions.includes(q) || p.solved[q.id]) return null;
      p.solved[q.id] = 1;
      const flag = passed(st.ch) && !p.flags[st.ch.key];
      if (flag) p.flags[st.ch.key] = 1;
      return { st, flag };
    }
    return { p, count, lit, done, passed, first, progress, answer };
  }

  // biomes.js
  var wood = 8471340;
  var white = 16774879;
  var leaf = 1669465;
  var gold2 = 16759349;
  function grove(v) {
    return sculpt("grove-" + v, ({ orb, rod, box, ring, puff }) => {
      if (v === 0) {
        for (let i = -1; i <= 1; i++) {
          const x = i * 0.69, z = i ? 0.35 : 0, h = i ? 1.19 : 2.25;
          rod(white, [x, 0, z], [x, h, z], 0.34, 0.18);
          puff(i ? 16746542 : 14368830, x, h, z, 0.87, 0.54, 0.87);
          for (let j = 0; j < 5; j++) orb(white, x + 0.53 * Math.sin(j * 1.26), h + 0.4, z + 0.53 * Math.cos(j * 1.26), 0.112, 0.08, 0.115);
        }
      } else if (v === 1) {
        for (let i = -1; i <= 1; i++) {
          const h = i === 0 ? 7 : i === 1 ? 4 : 5;
          for (let j = 0; j < h; j++) {
            const x = i * (0.36 + j * 0.096);
            rod(i ? 7384382 : leaf, [x, j, 0], [x + i * 0.096, j + 1, 0], 0.175, 0.16);
            ring(13098864, x, j, 0, 0.173, 0.034);
            if (j > 1) puff(leaf, x + 0.51 * (j % 2 ? -1 : 1), j + 0.23, 0, 0.72, 0.15, 0.25, j * 1.9);
          }
        }
      } else if (v === 2) {
        rod(leaf, [0, 0, 0], [0, 3.23, 0], 0.43, 0.38);
        for (const i of [-1, 1]) {
          const y = 1.4 + i * 0.37;
          rod(leaf, [0, y, 0], [i * 0.9, y, 0], 0.22);
          rod(leaf, [i * 0.9, y, 0], [i * 0.9, y + 0.94, 0], 0.22);
          orb(16143432, i * 0.9, y + 1, 0, 0.24);
        }
        orb(gold2, 0, 3.28, 0, 0.4, 0.21, 0.4);
      } else if (v === 3) {
        orb(white, 0, 0.76, 0, 0.92);
        orb(white, 0, 1.88, 0, 0.64);
        for (const i of [-1, 1]) {
          orb(1516345, i * 0.235, 2, 0.56, 0.07);
          rod(wood, [0, 0.94, 0], [1.24 * i, 1.59, 0], 0.064);
        }
        rod(16741419, [0, 1.86, 0.56], [0, 1.86, 1.12], 0.14, 0.01);
        ring(13971267, 0, 1.43, 0, 0.52, 0.125);
        rod(2443635, [0, 2.35, 0], [0, 2.89, 0], 0.43);
        rod(2443635, [0, 2.34, 0], [0, 2.44, 0], 0.74);
      } else if (v === 4) {
        rod(wood, [0, 0, 0], [0, 4.3, 0], 0.14);
        box(wood, 0, 4.18, 0, 2.7, 0.17, 0.2);
        for (const x of [-1, 1]) {
          rod(gold2, [x, 4.18, 0], [x, 1.8, 0], 0.036);
          orb(14960440, x, 3, 0, 0.51, 0.71, 0.51);
          ring(gold2, x, 3, 0, 0.514, 0.035);
          for (const y of [2.38, 3.62]) ring(gold2, x, y, 0, 0.25, 0.052);
        }
      } else {
        for (let i = -1; i <= 1; i++) {
          const h = i ? 2.1 : 4.2, x = 0.79 * i;
          rod(i ? 7751628 : 2531271, [x, 0, 0], [x, h, 0], 0.53, 0.52, 5);
          rod(i ? 14061823 : 9698047, [x, h, 0], [x, h + 1, 0], 0.52, 1e-3, 5);
          ring(white, x, h - 0.12, 0, 0.53, 0.045);
        }
      }
    });
  }
  function cloud() {
    return sculpt("cloud-bank", ({ puff }) => {
      for (const x of [-3, 0, 3]) puff(16775930, x, x ? 0 : 1, 0, 3, x ? 1.52 : 2.34, 2.7);
    });
  }

  // festival.js
  var T3 = globalThis.THREE;
  var cream = 16773579;
  var wood2 = 8865078;
  var navy = 2176336;
  var gold3 = 16760114;
  var red = 14895425;
  var paint = [15291974, 1281412, 16749102, 5985198, 11682673, 360081, 2737343];
  function festival(c, parent, animated) {
    const r = c.radius * 0.345;
    for (const s of c.stops) {
      if (s.i >= 7) {
        arena(s, parent, animated);
        continue;
      }
      const node = new T3.Group(), a = s.angle, color = paint[s.i];
      node.position.set(s.x - c.x, 0, s.z - c.z);
      node.rotation.y = Math.PI - a;
      node.name = s.label;
      parent.add(node);
      const item = { s, node };
      animated.push(item);
      node.add(sculpt("stop-" + s.i, ({ box, rod, ring, orb, lathe }) => {
        lathe(wood2, [[0, 0], [1.53, 0], [1.44, 0.14], [0, 0.14]]);
        ring(cream, 0, 0.15, 0, 1.38, 0.046);
        if (s.chest) {
          box(navy, 0, 0.58, 0, 1.95, 0.91, 1.29, 0.1);
          box(color, 0, 0.62, 0, 1.83, 0.68, 1.31, 0.05);
          for (const x of [-0.75, 0.75]) box(gold3, x, 0.59, 0, 0.14, 0.88, 1.36, 0.04);
          box(gold3, 0, 0.84, 0.71, 0.4, 0.44, 0.09, 0.05);
          orb(navy, 0, 0.84, 0.77, 0.07);
          for (let i = 0; i < 6; i++) orb(gold3, Math.cos(i * 2.1) * 0.48, 1.04, 0.3 * Math.sin(i), 0.23, 0.12, 0.22);
        } else if (s.i === 6) {
          lathe(color, [[0, 0.15], [0.65, 0.15], [0.76, 0.42], [0.76, 1.56], [0.33, 2], [0.33, 2.31], [0.42, 2.31], [0.42, 2.46], [0, 2.46]]);
          rod(wood2, [0, 2.45, 0], [0, 2.71, 0], 0.3, 0.34);
          ring(gold3, 0, 2.22, 0, 0.34, 0.07);
          box(cream, 0, 1.13, 0.74, 0.94, 0.67, 0.09, 0.04);
          for (const x of [-1, 1]) rod(red, [x * 0.44, 1.4, 0.81], [0, 1.06, 0.81], 0.033);
        } else {
          for (const x of [-1, 1]) for (const z of [-0.68, 0.68]) rod(wood2, [x, 0, z], [x, 2.56, z], 0.095);
          box(color, 0, 0.68, 0, 2.33, 1, 1.58, 0.08);
          box(cream, 0, 1.22, 0, 2.54, 0.16, 1.77, 0.05);
          for (let k = -3; k <= 3; k++) {
            const hue = k % 2 ? cream : color;
            box(hue, k * 0.4, 2.67, 0, 0.406, 0.19, 2.32, 0.04, 0, 0.16);
            orb(hue, k * 0.4, 2.41, 1.11, 0.206, 0.22, 0.11);
            if (s.i === 3) box(paint[k + 3], k * 0.25, 1.62, 0.42, 0.22, 0.65 + 0.16 * Math.cos(k), 0.41, 0.02);
          }
          if (s.i === 5) for (let k = -1; k < 2; k++) {
            orb([gold3, red, color][k + 1], k * 0.53, 1.61, 0, 0.34);
            for (const x of [-1, 1]) orb(navy, k * 0.53 + x * 0.11, 1.63, 0.31, 0.05);
          }
          if (s.i === 3) for (const x of [-1, 1]) orb(gold3, x, 1.96, 0.79, 0.19, 0.29, 0.19);
        }
      }));
      if (s.chest) {
        const hinge = new T3.Group();
        node.add(hinge);
        hinge.position.set(0, 1.04, -0.64);
        item.lid = hinge;
        hinge.add(sculpt("lid-" + s.i, ({ box }) => {
          box(color, 0, 0.17, 0.64, 2, 0.45, 1.38, 0.18);
          for (const x of [-0.75, 0.75]) box(gold3, x, 0.18, 0.64, 0.16, 0.5, 1.42, 0.065);
        }));
      }
      if (s.i === 1) {
        item.rotor = sculpt("windmill", ({ box, orb }) => {
          for (let i = 0; i < 4; i++) {
            const a2 = i * Math.PI / 2;
            box(i % 2 ? gold3 : red, 0.53 * Math.cos(a2), 0.53 * Math.sin(a2), 0, 1, 0.24, 0.12, 0.05, a2);
          }
          orb(navy, 0, 0, 0.06, 0.19);
        });
        item.rotor.position.set(0, 2.57, 1.36);
        node.add(item.rotor);
      }
      if (s.chest || s.i === 5) {
        item.float = sculpt("kite-" + s.i, ({ orb, box, rod }) => {
          if (s.chest) {
            for (const a2 of [0, Math.PI / 2]) orb(gold3, 0, 0, 0, 0.09, 0.33, 0.09, a2);
          } else {
            for (let k = -1; k <= 1; k++) {
              rod(cream, [0, -1.5, 0], [k * 0.64, -Math.abs(k) * 0.51, 0], 0.018);
              orb([red, gold3, color][k + 1], k * 0.64, -Math.abs(k) * 0.51, 0, 0.4, 0.56, 0.41);
            }
          }
        });
        node.add(item.float);
      }
    }
    parent.add(sculpt("trail-" + r, ({ orb, rod, box }) => {
      for (let i = 0; i < 56; i++) {
        const a = i * Math.PI / 28, x = Math.sin(a), z = Math.cos(a);
        orb(i % 2 ? cream : 14919271, x * r, 0.01, z * r, 0.44, 0.022, 0.44);
        if (i % 8 === 0) {
          rod(wood2, [x * (r + 1.6), 0, z * (r + 1.6)], [x * (r + 1.6), 2.3, z * (r + 1.6)], 0.042);
          box(paint[i / 8], x * (r + 1.6) + 0.36, 2, z * (r + 1.6), 0.74, 0.52, 0.045, 0.02);
        }
      }
    }));
  }
  function skyship(v) {
    return sculpt("airship-" + v, ({ orb, box, rod, ring }) => {
      const col = paint[v];
      orb(cream, 0, 0, 0, 2.04, 2.7, 2.04);
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * i / 3;
        orb(col, Math.cos(a) * 1.01, 0, Math.sin(a) * 1.01, 1.18, 2.64, 1.18);
        rod(wood2, [Math.cos(a), -2, Math.sin(a)], [Math.cos(a) * 0.52, -3.31, Math.sin(a) * 0.52], 0.037);
      }
      box(wood2, 0, -3.51, 0, 1.17, 0.72, 1.17, 0.1);
      ring(gold3, 0, -2, 0, 1.45, 0.1);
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
  var T4 = globalThis.THREE;
  var tau = Math.PI * 2;
  var ivory2 = 16773067;
  var brass = 16363597;
  var oak = 10049586;
  var navy2 = 2180699;
  var jade = 3176816;
  function sheet(add, col, n, m, point2, both = false) {
    const pos = [], indices = [];
    for (let v = 0; v <= m; v++) for (let u = 0; u <= n; u++) {
      pos.push(...point2(u / n, v / m));
      if (v < m && u < n) {
        const a = u + v * (n + 1), b = a + n + 1;
        indices.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
    const g = new T4.BufferGeometry();
    g.setAttribute("position", new T4.Float32BufferAttribute(pos, 3));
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
      const rect2 = sectors === 4, tint = new T4.Color(color), edge = tint.clone().multiplyScalar(0.58), highlight = tint.clone().multiplyScalar(1.18);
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
        const leaf2 = new T4.OctahedronGeometry(1, 0);
        for (let j = 0; j < 4; j++) {
          const a = j * 2.38, x = Math.sin(a), z = Math.cos(a), y = -2.08 + j * 0.62;
          rod(9684300, [0, y, 0], [x * 0.73, y + 0.56, z * 0.73], 0.051, 0.021, 3);
          for (let k = -1; k <= 1; k++) {
            const bearing = a + k * 0.67;
            add(leaf2, k ? 5673290 : 7517780, x * 0.58 + Math.sin(bearing) * 0.327, y + 0.3 + k * 0.051, z * 0.58 + Math.cos(bearing) * 0.327, 0.107, 0.033, 0.439, 0.491 - k * 0.16, bearing);
          }
        }
        leaf2.dispose();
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
      lathe(navy2, [[0.955, 0.194], [0.958, 0.271], [0.908, 0.32]], 0, 0, 0, 12);
      lathe(color, [[0.817, 0.715], [0.868, 0.752], [0.843, 0.899], [0.809, 0.93]], 0, 0, 0, 12);
      ring(ivory2, 0, 0.952, 0, 0.832, 0.064, false, 16);
      for (let i = 0; i < 6; i++) {
        const a = i * tau / 6;
        box(navy2, Math.sin(a) * 0.856, 0.52, Math.cos(a) * 0.856, 0.132, 0.131, 0.047, 0, 0.785, 0, a);
      }
    });
  }
  function station(accent) {
    return sculpt("dock-" + accent, ({ box, rod, orb }) => {
      box(navy2, 0, 2.297, 0, 3.609, 4.177, 0.597, 0.172);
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
      const gable = new T4.Shape();
      gable.moveTo(-a, 0);
      gable.lineTo(a, 0);
      gable.lineTo(0, rise);
      gable.closePath();
      const infill = new T4.ExtrudeGeometry(gable, { depth: d, bevelEnabled: false, steps: 1 });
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

  // companions.js
  var T5 = globalThis.THREE;
  var cream2 = 16774356;
  var ink2 = 2108484;
  var gold4 = 16759608;
  var red2 = 15159353;
  var jade2 = 2599816;
  function companion(type, hat) {
    const group2 = new T5.Group(), wings = [];
    const owl = type === "owl", bird = owl || type === "parrot" || type === "crane";
    const coat = { panda: ink2, crane: cream2, qilin: jade2, owl: 9851693, parrot: 14960179, fox: 15300913, dolphin: 3779810, star: gold4, sprite: 4573409 }[type];
    const body2 = sculpt("friend-" + type, ({ add, orb, rod, box }) => {
      if (type === "star") {
        const outline = new T5.Shape();
        for (let j = 0; j < 10; j++) {
          const a = j * Math.PI / 5, r = j % 2 ? 0.29 : 0.55;
          const x = Math.sin(a) * r, y = Math.cos(a) * r;
          if (!j) outline.moveTo(x, y);
          else outline.lineTo(x, y);
        }
        outline.closePath();
        const shape = new T5.ExtrudeGeometry(outline, { depth: 0.13, bevelEnabled: true, bevelSize: 0.054, bevelThickness: 0.08, bevelSegments: 3, steps: 1 });
        add(shape.translate(0, 0, -0.065), gold4);
        shape.dispose();
        for (const i of [-1, 1]) {
          orb(ink2, i * 0.12, 0.036, 0.163, 0.032, 0.055, 0.034);
          orb(red2, i * 0.19, -0.045, 0.16, 0.037, 0.02, 0.018);
        }
        orb(ink2, 0, -0.066, 0.161, 0.054, 0.022, 0.018);
        return;
      }
      if (type === "dolphin") {
        orb(coat, 0, 0.02, 0, 0.37, 0.345, 0.546, 0, -0.15);
        orb(cream2, 0, -0.093, 0.133, 0.323, 0.232, 0.413);
        orb(coat, 0, 0.03, 0.487, 0.202, 0.116, 0.285);
        orb(cream2, 0, -0.022, 0.5, 0.18, 0.074, 0.276);
        rod(coat, [0, 0.225, 0.04], [0, 0.524, -0.185], 0.134, 0.024);
        rod(coat, [0, 0.028, -0.15], [0, -0.18, -0.655], 0.283, 0.08);
        for (const i of [-1, 1]) {
          orb(coat, i * 0.157, -0.166, -0.656, 0.241, 0.049, 0.13, 0, 0, i * 0.39);
          orb(coat, i * 0.37, -0.13, -0.05, 0.212, 0.065, 0.123, -i * 0.65);
          orb(ink2, i * 0.254, 0.099, 0.38, 0.044);
          orb(cream2, i * 0.262, 0.124, 0.405, 0.012);
        }
        return;
      }
      const head = type === "panda" ? cream2 : coat;
      orb(coat, 0, -0.167, 0, 0.325, 0.313, 0.291);
      orb(cream2, 0, -0.19, 0.085, 0.291, 0.234, 0.225);
      orb(head, 0, 0.124, 0, 0.42, 0.357, 0.369);
      for (const i of [-1, 1]) {
        if (type === "panda") {
          orb(ink2, i * 0.304, 0.385, -0.043, 0.149, 0.152, 0.103);
          orb(ink2, i * 0.142, 0.156, 0.319, 0.103, 0.124, 0.063, -i * 0.42);
        } else if (type === "fox" || owl) {
          rod(coat, [i * 0.238, 0.315, 0], [i * 0.387, 0.61, -0.06], 0.168, 0.023);
          if (!owl) rod(16760716, [i * 0.277, 0.391, 0.09], [i * 0.364, 0.54, 0.031], 0.084, 0.014);
          orb(cream2, i * 0.197, owl ? 0.125 : 0.02, 0.275, owl ? 0.192 : 0.171, owl ? 0.198 : 0.122, 0.095, i * 0.22);
        } else if (type === "qilin") {
          rod(gold4, [i * 0.216, 0.306, -0.062], [i * 0.31, 0.63, -0.165], 0.081, 0.014);
          rod(gold4, [i * 0.261, 0.48, -0.11], [i * 0.43, 0.556, -0.071], 0.048, 0.01);
          orb(jade2, i * 0.377, 0.275, -0.019, 0.165, 0.076, 0.08, i * 0.52);
          orb(cream2, 0, 8e-3, 0.317, 0.238, 0.119, 0.122);
        } else if (bird) {
          orb(cream2, i * 0.146, 0.144, 0.277, 0.166, 0.161, 0.096);
        }
        const eyeZ = bird || type === "panda" ? 0.382 : 0.355;
        orb(ink2, i * 0.149, 0.153, eyeZ, owl ? 0.086 : 0.054, owl ? 0.103 : 0.07, 0.044);
        orb(16777215, i * 0.149 - 0.013, 0.179, eyeZ + 0.037, 0.017);
        if (type !== "panda") orb(16419957, i * 0.252, 0.062, 0.295, 0.056, 0.03, 0.04);
        if (!bird && type !== "sprite") orb(coat, i * 0.295, -0.177, 0.093, 0.083, 0.161, 0.095, i * 0.43);
        orb(bird ? gold4 : coat, i * 0.146, -0.426, 0.1, 0.106, 0.072, 0.119);
      }
      if (bird) {
        rod(gold4, [0, 0.119, 0.353], [0, 0.013, type === "crane" ? 0.726 : 0.531], 0.094, 0.019);
        if (type === "crane") orb(red2, 0, 0.441, -0.028, 0.166, 0.088, 0.151);
        if (type === "parrot") for (const i of [-1, 0, 1]) orb(i ? 2656151 : jade2, 0.1 * i, -0.29, -0.27, 0.077, 0.295, 0.081, i * 0.25, 0.44);
      } else if (type === "sprite") {
        box(ink2, 0, -0.19, 0.313, 0.272, 0.052, 0.04, 0.02);
        for (const i of [-1, 1]) box(ink2, i * 0.067, -0.253, 0.303, 0.039, 0.153, 0.035, 0.014);
        orb(cream2, 0, 0.062, 0.373, 0.043, 0.023, 0.012);
      } else orb(ink2, 0, 0.033, type === "qilin" ? 0.431 : 0.376, 0.063, 0.042, 0.039);
      if (type === "fox") {
        orb(coat, 0.275, -0.117, -0.3, 0.16, 0.35, 0.161, -0.6, -0.51);
        orb(cream2, 0.451, 0.122, -0.414, 0.118, 0.146, 0.125, -0.57);
      }
    });
    group2.add(body2);
    if (bird || type === "sprite") for (const i of [-1, 1]) {
      const wing = sculpt("wing-" + type + i, ({ orb }) => {
        const color = type === "parrot" ? jade2 : type === "sprite" ? cream2 : coat;
        orb(color, 0.143 * i, 0, 0, 0.216, 0.103, 0.148, 0.22 * i);
        orb(type === "crane" ? ink2 : type === "parrot" ? 2316697 : color, 0.284 * i, 0.025, -0.028, 0.158, 0.071, 0.116, 0.32 * i);
      });
      wing.position.set(i * 0.233, -0.109, -0.045);
      wings.push(wing);
      group2.add(wing);
    }
    if (hat) {
      const deco = sculpt("deco" + hat, ({ orb, rod, lathe }) => {
        if (hat === 2) {
          lathe(gold4, [[0.01, 0], [0.166, 0], [0.19, 0.132], [0.03, 0.141], [0, 0.14]], 0, 0, 0, 10);
          for (let j = 0; j < 5; j++) {
            const x = Math.sin(j * 1.257) * 0.136, z = Math.cos(j * 1.257) * 0.136;
            rod(gold4, [x, 0.093, z], [x * 1.44, 0.259, z * 1.44], 0.085, 0.015);
            orb(gold4, x * 1.44, 0.255, z * 1.44, 0.034);
          }
          orb(red2, 0, 0.124, 0.183, 0.05);
        } else if (hat === 1) {
          for (let j = 0; j < 5; j++) {
            const a = j * 1.257;
            rod(gold4, [0, 0, 0], [0.162 * Math.sin(a), 0.162 * Math.cos(a), 0], 0.071, 0.01);
          }
          orb(cream2, 0, 0, 0.043, 0.044);
        } else {
          for (let j = 0; j < 12; j++) {
            const a = 1.45 + j * 0.34;
            orb(gold4, 0.108 * Math.cos(a), 0.108 * Math.sin(a), 0, 0.018 + 0.038 * Math.sin(j * Math.PI / 11));
          }
          orb(cream2, 0.048, 0.028, 0, 0.049);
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

  // coast.js
  var T6 = globalThis.THREE;
  var tau2 = 2 * Math.PI;
  var chinese = true;
  var english = false;
  var grass = [10476407, 6212517, 15910247, 13101558, 14985673, 9610203];
  var wood3 = 11297850;
  var cream3 = 16773066;
  var blue = 2377061;
  var red3 = 13649972;
  var gold5 = 16760630;
  var jade3 = 1080950;
  var accents = [red3, jade3, 4286648, 11684986, 13592112, 3372424];
  var clamp = (x, a, b) => Math.max(a, Math.min(x, b));
  function beacon(variant) {
    const color = accents[variant];
    const g = new T6.Group();
    g.add(sculpt("atlas-tower-" + variant, ({ box, lathe, rod, ring, orb }) => {
      lathe(9141611, [[0, 0], [2.3, 0], [2.2, 0.25], [1.98, 0.46], [0, 0.46]], 0, 0, 0, 16);
      if (chinese) {
        for (let k = 0; k < 3; k++) {
          const w = 3.4 - 0.5 * k, y = 0.44 + k * 2.04;
          box(cream3, 0, y + 0.96, 0, w, 2, w);
          for (const s of [-1, 1]) for (const t of [-1, 1]) {
            rod(red3, [s * w / 2, y, t * w / 2], [s * w / 2, y + 2, t * w / 2], 0.14);
            box(blue, s * w * 0.221, y + 1, t * w * 0.507, w * 0.227, 0.92, 0.12);
            box(blue, t * w * 0.507, y + 1, s * w * 0.221, 0.12, 0.92, w * 0.227);
          }
        }
      } else if (english) {
        box(cream3, 0, 1.91, 0, 4.15, 3.14, 3.6);
      } else {
        for (let k = 0; k < 4; k++) lathe(k % 2 ? color : cream3, [[1.77 - k * 0.145, 0.46 + k * 1.51], [1.625 - k * 0.145, 0.46 + (k + 1) * 1.51]]);
        lathe(blue, [[1.14, 6.48], [1.69, 6.6], [1.69, 6.95], [0, 6.95]]);
        lathe(gold5, [[0.95, 6.95], [0.95, 8.45]]);
        for (let i = 0; i < 8; i++) {
          const x = Math.cos(i * tau2 / 8), z = Math.sin(i * tau2 / 8);
          rod(blue, [x, 6.95, z], [x, 8.5, z], 0.074);
          rod(blue, [x * 1.57, 6.95, z * 1.57], [x * 1.57, 7.53, z * 1.57], 0.047);
        }
        ring(blue, 0, 7.49, 0, 1.58, 0.047);
        lathe(color, [[0, 8.48], [1.42, 8.48], [1.38, 8.6], [0, 9.72]]);
        orb(gold5, 0, 9.73, 0, 0.177);
        for (const i of [-1, 1]) {
          box(wood3, 0, 1.41, i * 1.68, 1.02, 1.98, 0.176, 0.081);
          orb(blue, 0, 4.197, i * 1.397, 0.396, 0.398, 0.117);
        }
      }
      const top = chinese ? 7.88 : english ? 5.76 : 9.72;
      rod(wood3, [0, top - 0.32, 0], [0, top + 2.04, 0], 0.057);
      orb(gold5, 0, top + 2.06, 0, 0.126);
    }));
    const flag = sculpt("chapter-pennant", ({ box, rod, orb }) => {
      box(gold5, 1, 0.525, 0, 2.044, 1.016, 0.084, 0.041);
      for (const z of [-0.07, 0.07]) {
        rod(blue, [0.56, 0.534, z], [0.87, 0.26, z], 0.073);
        rod(blue, [0.87, 0.26, z], [1.47, 0.83, z], 0.073);
      }
      orb(gold5, 0, 1.24, 0, 0.14);
    });
    flag.name = "chapter-flag";
    flag.position.y = (chinese ? 7.88 : english ? 5.76 : 9.72) + 0.751;
    g.add(flag);
    if (chinese) {
      for (let k = 0; k < 3; k++) {
        const w = 4.936 - k * 0.623, roof = eaves(w, w, k === 2 ? 1.55 : 1.1, variant % 2 ? 2517604 : 2574427);
        roof.position.y = 2.344 + k * 2.04;
        g.add(roof);
      }
    } else if (english) {
      const house = cottage(4.15, 3.6, 3.14, color);
      house.position.y = 0.34;
      g.add(house);
    }
    return g;
  }
  function waypoint(type, domain) {
    const c = [blue, jade3, gold5][type];
    return sculpt("atlas-waypoint-" + type + "-" + domain, ({ box, orb, lathe, ring, rod }) => {
      lathe(9987136, [[0, 0], [1.46, 0], [1.43, 0.107], [1.3, 0.18], [0, 0.18]], 0, 0, 0, 24);
      lathe(c, [[1.316, 0.12], [1.316, 0.24], [1.23, 0.321], [0, 0.321]], 0, 0, 0, 24);
      ring(cream3, 0, 0.313, 0, 1.17, 0.043, false, 26);
      lathe(cream3, [[0.61, 0.32], [0.484, 0.979], [0.643, 1.09], [0, 1.09]]);
      ring(c, 0, 0.887, 0, 0.536, 0.04);
      if (domain === "图形与几何") {
        orb(red3, -0.344, 1.39, 0, 0.299);
        box(blue, 0.25, 1.39, 0, 0.538, 0.538, 0.538, 0.024);
        lathe(gold5, [[0.313, 0], [0.012, 0.663]], 0.25, 1.66, 0, 10);
      } else if (domain === "统计与概率") {
        for (const [i, h] of [0.38, 0.757, 1.09].entries()) box([red3, gold5, jade3][i], (i - 1) * 0.441, 1.085 + h / 2, 0, 0.363, h, 0.51, 0.054);
      } else if (domain === "综合与实践") {
        ring(red3, 0, 1.68, 0, 0.56, 0.091, true);
        for (let j = 0; j < 6; j++) {
          const a = j * Math.PI / 3;
          rod(cream3, [0, 1.68, 0], [Math.cos(a) * 0.54, 1.68 + Math.sin(a) * 0.54, 0], 0.039);
        }
        orb(blue, 0, 1.68, 0, 0.141);
      } else if (domain === "拼音" || domain === "语音") {
        lathe(jade3, [[0, 1.11], [0.562, 1.11], [0.58, 1.222], [0.396, 1.49], [0.32, 1.8], [0.21, 1.895], [0, 1.95]]);
        ring(gold5, 0, 1.238, 0, 0.539, 0.05);
        orb(gold5, 0, 1.99, 0, 0.113);
      } else if (domain === "习作基础" || domain === "读写" || domain === "古诗文积累" || domain === "文言文阅读") {
        rod(cream3, [-0.52, 1.22, 0], [0.52, 1.22, 0], 0.169);
        rod(red3, [-0.605, 1.22, 0], [-0.493, 1.22, 0], 0.184);
        rod(red3, [0.493, 1.22, 0], [0.605, 1.22, 0], 0.184);
        rod(wood3, [-0.394, 1.4, 0], [0.425, 2.139, 0], 0.054, 0.075);
        rod(blue, [-0.394, 1.4, 0], [-0.625, 1.258, 0], 0.082, 5e-3);
      } else if (domain === "日常表达" || domain === "句子") {
        box(jade3, 0, 1.625, 0, 1.324, 0.833, 0.419, 0.18);
        rod(jade3, [-0.211, 1.398, 0], [-0.584, 1.08, 0], 0.198, 0.022);
        for (let i = -1; i < 2; i++) for (const z of [-0.21, 0.21]) orb(cream3, 0.33 * i, 1.62, z, 0.084);
      } else if (chinese) {
        box(red3, 0, 1.388, 0, 1.107, 0.688, 0.487, 0.057);
        for (const s of [-1, 1]) {
          rod(gold5, [0.47 * s, 1.096, 0], [0.47 * s, 1.786, 0], 0.092);
          box(cream3, 0, 1.47, s * 0.253, 0.601, 0.108, 0.04);
        }
      } else if (english) {
        box(12543277, 0, 1.407, 0, 1.324, 0.684, 0.71, 0.085);
        box(c, 0, 1.53, 0, 1.349, 0.084, 0.73);
        box(gold5, 0, 1.433, 0.373, 0.239, 0.241, 0.051, 0.021);
        for (const i of [-1, 1]) box(cream3, i * 0.401, 1.407, 0, 0.084, 0.704, 0.738);
      } else {
        for (let i = 0; i < 3; i++) box([1408667, gold5, red3][i], i === 0 ? -0.301 : i === 1 ? 0.301 : 0, i === 2 ? 1.913 : 1.358, 0, 0.56, 0.56, 0.555, 0.063);
      }
      if (type === 2) {
        for (const s of [-1, 1]) orb(gold5, s * 0.751, 1.98, 0, 0.082);
      }
    });
  }
  function traveler(rig, index, scene) {
    const nodes = /* @__PURE__ */ new Map();
    function copy(src) {
      if (src.isSprite || src.isPoints || !src.visible && src !== rig.model) return;
      const node = src.isMesh ? new T6.Mesh(src.geometry, src.material) : new T6.Group();
      nodes.set(src, node);
      node.position.copy(src.position);
      node.quaternion.copy(src.quaternion);
      node.scale.copy(src.scale);
      node.castShadow = src.castShadow;
      node.receiveShadow = src.receiveShadow;
      for (const child of src.children) {
        const part = copy(child);
        if (part) node.add(part);
      }
      return node;
    }
    const model = copy(rig.model);
    model.rotation.set(0, 0, 0);
    model.name = "chapter-player-" + (index + 1);
    const shadow = contact(0.97, 0.43);
    scene.add(model, shadow);
    const arms = rig.arms.map((m) => nodes.get(m)), legs = rig.legs.map((m) => nodes.get(m));
    if (rig.tilt) nodes.get(rig.tilt).rotation.x = 0;
    const torso = nodes.get(rig.torso), base = torso.position.y;
    return { model, shadow, pos: model.position, vy: 0, yaw: 0, step: 0, near: null, animate(speed, dt) {
      this.step += dt * speed * 1.51;
      const stride = Math.sin(this.step) * Math.min(1, speed / 4);
      model.rotation.y = this.yaw;
      torso.position.y = base + Math.abs(stride) * 0.065;
      for (let i = 0; i < 2; i++) {
        const sign = i ? -1 : 1;
        arms[i].rotation.x = -stride * sign * 0.65;
        arms[i].rotation.z = -sign * (this.pos.y > 0.04 ? 0.92 : chinese ? 0.33 : 0.14);
        if (chinese) legs[i].position.z = 0.05 + stride * sign * 0.235;
        else legs[i].rotation.x = stride * sign * 0.719;
      }
      shadow.position.set(this.pos.x, 0.05, this.pos.z);
      shadow.scale.setScalar(1 - this.pos.y * 0.125);
    } };
  }
  function buildSea(scene) {
    const material = new T6.ShaderMaterial({
      uniforms: { clock: { value: 0 }, overview: { value: 0 } },
      vertexShader: `varying vec3 wp;void main(){vec4 p=modelMatrix*vec4(position,1.);wp=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `uniform float clock,overview;varying vec3 wp;
    void main(){vec2 q=wp.xz;float d=length(cameraPosition.xz-q);
    float w=sin(.5*q.x+.18*q.y+clock)*cos(q.y*2.25+sin(q.x*.53+clock*.8)+clock*.56);
    float glint=smoothstep(.89,1.,w)*(1.-smoothstep(18.,102.,d));
    vec3 sea=mix(vec3(.085,.678,.747),vec3(.057,.523,.697),smoothstep(8.,105.,d));
    sea+=.032*w+.22*glint;
    float tide=.5+.25*sin(q.x*.018+q.y*.027)+.25*cos(q.y*.014-.009*q.x);
    float ripples=sin(.23*q.x+.18*q.y+clock*.4)*cos(q.y*.93+sin(q.x*.23+clock*.38));
    vec3 bay=mix(vec3(.033,.39,.59),vec3(.097,.715,.741),tide)+.018*ripples+.135*smoothstep(.92,1.,ripples);
    gl_FragColor=vec4(mix(mix(sea,vec3(.799,.929,.934),smoothstep(89.,218.,d)),bay,overview),1.);}`
    });
    const water = new T6.Mesh(new T6.PlaneGeometry(4600, 4600).rotateX(-Math.PI / 2), material);
    water.position.y = -0.66;
    scene.add(water);
    return material.uniforms;
  }
  function portal(gate) {
    const group2 = new T6.Group(), next = gate.dir > 0;
    group2.name = next ? "gate-forward" : "gate-back";
    group2.position.set(gate.x, 0.012, gate.z);
    group2.rotation.y = -gate.angle;
    const tint = next ? 3733212 : 13875711, frame2 = next ? 1208195 : 5851289;
    const stone = sculpt("gate-" + gate.dir, ({ lathe, ring, orb, box, rod }) => {
      lathe(blue, [[0, 0], [2.63, 0], [2.49, 0.22], [2.38, 0.32], [0, 0.32]], 0, 0, 0, 36);
      ring(gold5, 0, 0.26, 0, 2.42, 0.07, false, 36);
      ring(tint, 0, 0.34, 0, 1.93, 0.047, false, 36);
      ring(frame2, 0, 2.78, 0, 2.39, 0.329, true, 48);
      ring(cream3, 0, 2.78, 0, 2.152, 0.103, true, 48);
      for (const s of [-1, 1]) {
        box(blue, 2.08 * s, 0.6, 0, 0.959, 0.92, 1.24, 0.107);
        box(gold5, 2.08 * s, 1.05, 0, 1.023, 0.15, 1.292, 0.06);
        for (const t of [-1, 1]) {
          ring(gold5, 0, 2.78, t * 0.224, 2.527, 0.048, true, 48);
          for (let j = 0; j < 6; j++) {
            const a = (j + 0.5) * Math.PI / 7;
            orb(tint, 2.366 * s * Math.sin(a), 2.78 + 2.366 * Math.cos(a), t * 0.316, 0.102);
          }
          rod(cream3, [s * 0.26, 5.21, t * 0.315], [0, 5.66, t * 0.315], 0.092, 0.06);
        }
      }
      box(gold5, 0, 5.304, 0, 0.56, 0.56, 0.54, 0.04, 0.785);
    });
    group2.add(stone);
    const disc = new T6.Mesh(new T6.CircleGeometry(2.12, 48), new T6.ShaderMaterial({
      uniforms: { t: { value: 0 }, hue: { value: new T6.Vector3(...next ? [0.05, 0.88, 0.91] : [0.65, 0.45, 1]) } },
      transparent: true,
      depthWrite: false,
      side: T6.DoubleSide,
      vertexShader: "varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 p;uniform float t;uniform vec3 hue;
    void main(){float r=length(p),a=atan(p.y,p.x);float wave=sin(23.*r-2.*a+t*2.2+sin(3.*a+t)*.86);
    float light=.15+.19*wave+.58*smoothstep(.74,1.,r);vec3 col=mix(hue*.36,hue,.78+.18*wave);col=mix(col,vec3(.95,1.,.99),clamp(light,0.,1.));
    gl_FragColor=vec4(col,.59+.32*r);}`
    }));
    disc.position.y = 2.78;
    group2.add(disc);
    const spark = sculpt("gate-spark-" + gate.dir, ({ orb }) => {
      for (let i = 0; i < 13; i++) {
        const a = tau2 * i / 13;
        orb(i % 2 ? cream3 : tint, Math.sin(a) * 1.868, Math.cos(a) * 1.868, 0.114 * (i % 3 - 1), i % 3 === 0 ? 0.079 : 0.045);
      }
    });
    spark.position.y = 2.78;
    group2.add(spark);
    return { group: group2, disc, spark };
  }
  function drawLand(book) {
    const group2 = new T6.Group(), markers = /* @__PURE__ */ new Map(), flags = /* @__PURE__ */ new Map(), chunks = [], details = [], privateMaterials = /* @__PURE__ */ new Set(), privateGeometry = /* @__PURE__ */ new Set();
    const standard = (color, opts) => {
      const mat = new T6.MeshStandardMaterial({ color, roughness: 0.94, ...opts });
      privateMaterials.add(mat);
      return mat;
    };
    const geometry = (g) => {
      privateGeometry.add(g);
      return g;
    };
    const foam = standard(12974061), sand = standard(16373142), pathMat = standard(15253379);
    const cube = geometry(new T6.BoxGeometry()), pad = geometry(new T6.CylinderGeometry(1, 1, 1, 16));
    const box = (parent, mat, x, y, z, w, h, d, angle = 0) => {
      const m = new T6.Mesh(cube, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      m.rotation.y = angle;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const batches = /* @__PURE__ */ new Map(), animated = [], balloons = [];
    function stamp(parent, prototype, x, y, z, ry, s = 1) {
      if (!batches.has(parent)) batches.set(parent, /* @__PURE__ */ new Map());
      const list = batches.get(parent);
      if (!list.has(prototype.geometry)) list.set(prototype.geometry, { prototype, poses: [] });
      prototype.position.set(x, y, z);
      prototype.scale.setScalar(s);
      prototype.rotation.y = ry;
      prototype.updateMatrix();
      list.get(prototype.geometry).poses.push(prototype.matrix.clone());
    }
    const base = geometry(new T6.CylinderGeometry(1, 1.09, 0.74, 56)), coast = geometry(new T6.CylinderGeometry(1, 1.039, 0.42, 56)), halo = geometry(new T6.CylinderGeometry(1, 1, 0.079, 56));
    const leaves = geometry(new T6.CylinderGeometry(1, 1.008, 0.17, 56)), texture = turf(leaves, 1, "grass");
    const meadows = grass.map((c) => standard(c, { map: texture }));
    const labelGeo = geometry(new T6.RingGeometry(1.6, 1.78, 32).rotateX(-Math.PI / 2)), haloMat = standard(gold5, { emissive: 16751911, emissiveIntensity: 0.57 });
    const guide = new T6.Mesh(labelGeo, haloMat);
    group2.add(guide);
    const addLand = (g, geo, mat, y, r) => {
      const land2 = new T6.Mesh(geo, mat);
      land2.scale.set(r, 1, r);
      land2.position.y = y;
      land2.receiveShadow = true;
      g.add(land2);
    };
    const trunk = sculpt("atlas-trunk", ({ rod }) => rod(wood3, [0, 0, 0], [0.03, 2.71, 0], 0.32, 0.202));
    const palm = sculpt("atlas-palm", ({ rod }) => {
      for (let j = 0; j < 6; j++) rod(j % 2 ? 9855285 : 11958083, [0, j * 0.723, 0], [0, (j + 1) * 0.723, 0], 0.306 - j * 0.018, 0.26 - j * 0.018);
    });
    const flower = sculpt("atlas-patch", ({ orb, rod }) => {
      for (let i = 0; i < 3; i++) {
        const x = Math.cos(i * 2.12) * 0.32, z = Math.sin(i * 2.12) * 0.35;
        rod(3309391, [x, 0, z], [x, 0.26, z], 0.035);
        orb([red3, gold5, cream3][i], x, 0.307, z, 0.173, 0.126, 0.154);
      }
    });
    for (const c of book.chapters) {
      const g = new T6.Group();
      g.position.set(c.x, 0, c.z);
      group2.add(g);
      chunks.push(g);
      g.name = c.name;
      const r = c.radius;
      addLand(g, halo, foam, -0.596, r + 2.86);
      addLand(g, base, sand, -0.415, r + 1.38);
      addLand(g, coast, sand, -0.22, r + 0.5);
      addLand(g, leaves, meadows[c.variant], -0.085, r - 1.68);
      festival(c, g, animated);
      const camp = animated.find((o) => o.s.ch === c && o.s.i === 7);
      const glow = new T6.MeshBasicMaterial({ color: gold5, transparent: true, opacity: 0.92, side: T6.DoubleSide });
      privateMaterials.add(glow);
      camp.fx = new T6.Mesh(geometry(new T6.RingGeometry(0.91, 1.03, 36)), glow);
      camp.fx.visible = false;
      camp.node.add(camp.fx);
      const balloon = skyship(c.variant);
      balloon.position.set(r + 7, 16, -r);
      g.add(balloon);
      balloons.push(balloon);
      const building2 = beacon(c.variant);
      building2.rotation.y = Math.PI;
      g.add(building2);
      flags.set(c, building2.getObjectByName("chapter-flag"));
      for (const other of c.neighbours) {
        const a = Math.atan2(other.x - c.x, other.z - c.z);
        const road = box(g, pathMat, Math.sin(a) * (r / 2 + 1), 1e-3, Math.cos(a) * (r / 2 + 1), 3.66, 0.012, r - 3, a);
        road.name = "bridge approach";
      }
      const plaza = new T6.Mesh(pad, pathMat);
      plaza.position.y = -0.033;
      plaza.scale.set(4.31, 0.09, 4.31);
      plaza.receiveShadow = true;
      g.add(plaza);
      for (const st of c.stations) {
        const x = st.x - c.x, z = st.z - c.z, dist = Math.hypot(x, z), size = dist - 3.7;
        box(g, pathMat, x * (dist + 3.7) / dist * 0.5, 2e-3, z * (dist + 3.7) / dist * 0.5, 1.97, 8e-3, size, -st.angle);
        const marker = new T6.Group();
        marker.position.set(x, 0, z);
        marker.rotation.y = Math.PI - st.angle;
        marker.name = st.id;
        g.add(marker);
        markers.set(st, marker);
      }
      for (let i = 0; i < 3; i++) {
        const a = i * 2.09 + c.order;
        stamp(g, cloud(), Math.cos(a) * 42, 12 + i * 3.5, Math.sin(a) * 42, a, 1.18 + i * 0.23);
      }
      for (const p of c.props) {
        const x = p.x - c.x, z = p.z - c.z, s = p.size;
        if (p.kind === 0 || p.kind === 3) {
          stamp(g, grove(c.variant), x, 0, z, Math.atan2(-x, -z), s);
          stamp(g, flower, x * 0.89, 0.01, z * 0.89, z, s);
          continue;
        }
        const kind = c.variant === 3 ? "pine" : chinese ? ["peach", "maple", "pine", "willow", "round"][c.variant % 5] : ["round", "pine", "round", "maple", "round", "pine"][c.variant];
        const isPalm = !chinese && c.variant !== 3 && (english || c.variant % 2) && p.kind % 2;
        stamp(g, isPalm ? palm : trunk, x, 0, z, x, s);
        stamp(g, isPalm ? palmCrown() : foliage(kind), x, (isPalm ? 4.34 : 2.835) * s, z, x + z, s);
        stamp(g, flower, x * 0.87, 0.01, z * 0.87, z, s);
      }
    }
    for (const [g, sets2] of batches) for (const { prototype, poses } of sets2.values()) {
      const mesh = new T6.InstancedMesh(prototype.geometry, prototype.material, poses.length);
      poses.forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      g.add(mesh);
      details.push(mesh);
    }
    for (const b of book.bridges) {
      const g = new T6.Group();
      group2.add(g);
      g.position.set(b.x + b.dx * b.length * 0.5, 0, b.z + b.dz * b.length * 0.5);
      g.rotation.y = Math.atan2(b.dx, b.dz);
      chunks.push(g);
      const count = Math.ceil(b.length / 1.07), step = b.length / count;
      const bridge = sculpt("atlas-deck-" + count, ({ box: box2, rod, orb }) => {
        for (let k = 0; k < count; k++) box2(k % 3 === 0 ? 12878156 : 14128987, 0, -0.095, k + 0.5 - count / 2, 4.94, 0.19, 0.976);
        for (const s of [-1, 1]) {
          box2(wood3, s * 2.27, -0.282, 0, 0.37, 0.33, count);
          for (let i = 0; i <= count; i += 4) {
            const z = i - count / 2;
            rod(wood3, [2.41 * s, -0.773, z], [2.41 * s, 0.98, z], 0.143);
            orb(cream3, 2.41 * s, 1.007, z, 0.168, 0.087, 0.161);
            if (i + 4 <= count) {
              rod(cream3, [s * 2.41, 0.793, z], [s * 2.41, 0.421, z + 2], 0.047);
              rod(cream3, [s * 2.41, 0.421, z + 2], [s * 2.41, 0.793, z + 4], 0.047);
            }
          }
        }
      });
      bridge.scale.z = step;
      g.add(bridge);
    }
    const portals = book.gates.map((g) => {
      const model = portal(g);
      group2.add(model.group);
      chunks.push(model.group);
      privateMaterials.add(model.disc.material);
      privateGeometry.add(model.disc.geometry);
      const d = Math.hypot(g.x - g.ch.x, g.z - g.ch.z);
      box(group2, pathMat, g.ch.x + g.dx * d * 0.5, 2e-3, g.ch.z + g.dz * d * 0.5, 2.85, 7e-3, d, -g.angle);
      return model;
    });
    return { animated, balloons, group: group2, markers, flags, chunks, details, guide, portals, dispose() {
      group2.traverse((m) => {
        if (m.isInstancedMesh) m.dispose?.();
      });
      for (const m of privateMaterials) m.dispose();
      for (const g of privateGeometry) g.dispose();
    } };
  }
  function makeCoast(host2, data, progress) {
    const scene = new T6.Scene(), camera = new T6.PerspectiveCamera(51, innerWidth / innerHeight, 0.12, 360);
    const modern = !!T6.SRGBColorSpace;
    const sky = chinese ? 11852510 : 11656949;
    scene.background = new T6.Color(sky);
    scene.fog = new T6.Fog(sky, 68, 173);
    const sun = new T6.DirectionalLight(16772561, modern ? 2.34 : 0.65);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -37, right: 37, top: 37, bottom: -37, near: 1, far: 153 });
    sun.shadow.normalBias = 0.035;
    sun.shadow.bias = -55e-5;
    scene.add(new T6.HemisphereLight(15201791, 13214623, modern ? 1.65 : 0.674), sun, sun.target);
    const waterUniforms = buildSea(scene), crew = host2.actors().map((rig, i) => traveler(rig, i, scene));
    const target = new T6.Vector3(), v = new T6.Vector3();
    let yaw = Math.PI, pitch = 0.56, distance = 16, book, land2, current, guide, time = 0, trickTime = 0;
    let overview = false, docked = false, stage = null, pulse = 0, impact = "";
    function survey(on) {
      overview = on;
      waterUniforms.overview.value = on ? 1 : 0;
      camera.far = on ? 4500 : 360;
      camera.updateProjectionMatrix();
      scene.fog.near = on ? 1600 : 68;
      scene.fog.far = on ? 2100 : 173;
      sun.castShadow = !on;
    }
    function load(b) {
      if (b === book) return;
      if (land2) {
        scene.remove(land2.group);
        land2.dispose();
      }
      book = b;
      land2 = drawLand(book);
      scene.add(land2.group);
    }
    function refresh(st) {
      guide = st;
      for (const o of land2.animated) if (o.lid) {
        const open2 = !!progress.p.finds[o.s.id];
        o.lid.rotation.x = open2 ? -1.34 : 0;
        o.float.visible = !open2;
      }
      for (const [c, flag] of land2.flags) flag.visible = progress.passed(c);
      land2.guide.position.set(st.x, 0.064, st.z);
      for (const [s, m] of land2.markers) {
        const style2 = progress.done(s) ? 2 : s === st ? 1 : 0;
        if (m.userData.style === style2) continue;
        m.userData.style = style2;
        m.clear();
        m.add(waypoint(style2, s.domain));
      }
    }
    function landAt(st) {
      load(st.ch.book);
      current = st.ch;
      yaw = Math.PI - st.angle;
      pitch = 0.49;
      distance = 22.4;
      for (const [i, p] of crew.entries()) {
        const x = st.x + 4.3 * Math.sin(st.angle), z = st.z - 4.3 * Math.cos(st.angle), offset = crew.length > 1 ? i ? 1.28 : -1.28 : 0;
        p.pos.set(x + offset * Math.cos(yaw), 0, z - offset * Math.sin(yaw));
        p.vy = 0;
        p.yaw = yaw + Math.PI;
        p.near = st;
        p.gate = null;
        p.stop = null;
        p.animate(0, 0);
      }
      refresh(st);
      target.copy(crew[0].pos);
      if (crew[1]) target.lerp(crew[1].pos, 0.5);
      target.y = 1.42;
      view(1);
    }
    function approach(gate) {
      current = gate.ch;
      yaw = -gate.angle;
      pitch = 0.32;
      distance = 13;
      crew.forEach((p, i) => {
        const spot = gateLanding(gate, i, crew.length > 1);
        p.pos.set(spot.x, 0, spot.z);
        p.vy = 0;
        p.yaw = yaw + Math.PI;
        p.gate = gate;
        p.near = null;
        p.stop = null;
        p.animate(0, 0);
      });
      target.set(gate.x - gate.dx * 2.96, 1.42, gate.z - gate.dz * 2.96);
      view(1);
    }
    function visit(s) {
      stage = s;
      yaw = Math.PI - s.angle + (s.i === 7 ? 0.96 : 0);
      pitch = s.i === 7 ? 0.33 : 0.39;
      distance = s.i === 7 ? 11 : 10.8;
      const radius = Math.hypot(s.x - s.ch.x, s.z - s.ch.z) + 2.65;
      for (const [i, p] of crew.entries()) {
        const a = s.angle + (crew.length > 1 ? (i ? 1 : -1) * 1.16 / radius : 0);
        const r = radius;
        p.pos.set(s.ch.x + r * Math.sin(a), 0, s.ch.z - r * Math.cos(a));
        p.stop = s;
        p.gate = p.near = null;
        p.yaw = Math.atan2(s.x - p.pos.x, s.z - p.pos.z);
        p.vy = 0;
        p.animate(0, 0);
      }
      target.set(s.x, 1.38, s.z);
      view(0);
    }
    function jump(i) {
      const p = crew[i];
      if (p && p.pos.y < 1e-3) p.vy = 7.37;
    }
    function recall() {
      if (!crew[1]) return;
      const p = crew[0].pos;
      for (let k = 0; k < 16; k++) {
        const a = yaw + tau2 * k / 16, x = p.x + Math.cos(a) * 2.42, z = p.z - Math.sin(a) * 2.42;
        if (passable(book, x, z)) {
          crew[1].pos.set(x, 0, z);
          crew[1].vy = 0;
          return;
        }
      }
    }
    function travel(i, ax, ay, run, dt) {
      const p = crew[i], mate = crew[1 - i], mag = Math.min(1, Math.hypot(ax, ay));
      const speed = mag * (run ? 12.4 : 7.8), angle = yaw + Math.atan2(ax, -ay), x = p.pos.x, z = p.pos.z;
      const nextX = x + Math.sin(angle) * speed * dt, nextZ = z + Math.cos(angle) * speed * dt;
      const valid = (xx, zz) => {
        if (current.stops.some((s) => Math.hypot(xx - s.x, zz - s.z) < 1.27)) return false;
        if (mate) {
          const gap = Math.hypot(xx - mate.pos.x, zz - mate.pos.z);
          if (gap < 1.02 || gap > 18) return false;
        }
        return passable(book, xx, zz);
      };
      if (mag > 0.03) {
        if (valid(nextX, nextZ)) {
          p.pos.x = nextX;
          p.pos.z = nextZ;
        } else if (Math.abs(nextX - x) > 1e-3 && valid(nextX, z)) p.pos.x = nextX;
        else if (valid(x, nextZ)) p.pos.z = nextZ;
        p.yaw += Math.atan2(Math.sin(angle - p.yaw), Math.cos(angle - p.yaw)) * Math.min(1, dt * 16);
      }
      p.vy -= 21 * dt;
      p.pos.y = Math.max(0, p.pos.y + p.vy * dt);
      if (!p.pos.y) p.vy = 0;
      p.animate(speed, dt);
      const gate = book.gates.find((g) => Math.hypot(p.pos.x - g.x, p.pos.z - g.z) < 4.4);
      let d = 5.1;
      p.near = null;
      for (const s of book.stations) {
        const range = Math.hypot(p.pos.x - s.x, p.pos.z - s.z);
        if (range < d) {
          d = range;
          p.near = s;
        }
      }
      p.gate = gate && (!p.near || Math.hypot(p.pos.x - gate.x, p.pos.z - gate.z) < d) ? gate : null;
      p.stop = null;
      for (const s of current.stops) {
        const range = Math.hypot(p.pos.x - s.x, p.pos.z - s.z);
        if (range < Math.min(3.35, d)) {
          p.stop = s;
          d = range;
        }
      }
      const id = data.pets[i], type = site2.pets[id];
      if (p.pet && (p.pet.userData.type !== type || p.pet.userData.hat !== data.hat)) {
        scene.remove(p.pet);
        p.pet = null;
      }
      if (type) {
        if (!p.pet) {
          p.pet = companion(type, data.hat);
          scene.add(p.pet);
        }
        const off = (i ? 1 : -1) * (innerWidth < 600 ? 1.05 : 1.4);
        p.pet.position.set(p.pos.x + Math.cos(yaw) * off, 1.56 + p.pos.y + Math.sin(time * 3 + i) * 0.14 + Math.sin(trickTime * Math.PI) * (data.xp >= 6 ? 1.4 : 0.22), p.pos.z - Math.sin(yaw) * off);
        animateFriend(p.pet, yaw, time + i, trickTime, data.xp);
      }
    }
    function view(dt) {
      const p = crew[0].pos, q = crew[1]?.pos || p;
      const duel = docked && stage?.i === 7, centerX = (p.x + q.x) * 0.5, centerZ = (p.z + q.z) * 0.5;
      target.x += ((duel ? (centerX + stage.x) / 2 : centerX) - target.x) * Math.min(1, dt * 9);
      target.z += ((duel ? (centerZ + stage.z) / 2 : centerZ) - target.z) * Math.min(1, dt * 9);
      const aspect = innerWidth / innerHeight;
      if (camera.aspect !== aspect) {
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
      }
      const dist = Math.max(distance, (Math.hypot(p.x - q.x, p.z - q.z) * 0.5 + 2.35) / Math.sin(Math.min(0.36, Math.atan(aspect * 0.41))));
      if (overview) {
        const middleX = (book.columns - 1) * SPACING / 2, middleZ = -(book.rows - 1) * SPACING / 2;
        const span = Math.max((book.columns * SPACING + 25) / aspect, book.rows * SPACING + 46), height = span * 1.19;
        const center = middleZ - span * (innerWidth < 600 ? 0.085 : 0.058);
        camera.position.set(middleX, height, center + height * 0.43);
        camera.lookAt(middleX, 0, center);
      } else {
        camera.position.set(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
        camera.lookAt(target);
      }
      if (docked && innerWidth >= 800) {
        camera.setViewOffset(innerWidth, innerHeight, innerWidth * 0.245, 0, innerWidth, innerHeight);
      } else if (docked && innerHeight > innerWidth) {
        camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.32, innerWidth, innerHeight);
      } else if (camera.view?.enabled) camera.clearViewOffset();
      camera.updateMatrixWorld();
      sun.target.position.copy(target);
      sun.position.copy(target).add(v.set(-26, 51, -21));
      for (const g of land2.chunks) g.visible = overview || Math.hypot(target.x - g.position.x, target.z - g.position.z) < 178;
      for (const mesh of land2.details) {
        const p2 = mesh.parent.position;
        mesh.visible = overview || Math.hypot(p2.x - target.x, p2.z - target.z) < 116;
      }
      land2.guide.scale.setScalar(1.04 + 0.06 * Math.sin(time * 3.5));
    }
    function render(dt) {
      time += dt;
      trickTime = Math.max(0, trickTime - dt * 0.8);
      waterUniforms.clock.value = time;
      view(dt);
      for (const { group: group2, disc, spark } of land2.portals) if (group2.visible) {
        disc.material.uniforms.t.value = time;
        spark.rotation.z = time * 0.51;
      }
      current = islandAt(book, crew[0].pos.x, crew[0].pos.z) || current;
      for (const o of land2.animated) {
        if (o.model) {
          if (o.fx) {
            const show2 = pulse > 0 && o.s.ch === current;
            o.fx.visible = show2;
            if (show2) {
              const t = 1 - pulse;
              o.fx.position.set(0, 1.25 + Math.sin(t * Math.PI) * 0.55, impact === "bloom" || impact === "guard" ? 2.65 : 2.65 * (1 - t));
              o.fx.rotation.set(impact === "bloom" ? Math.PI / 2 : 0, 0, t * Math.PI * 1.5);
              o.fx.scale.setScalar((impact === "flare" ? 1.55 : 1) * Math.sin(t * Math.PI));
              o.fx.material.color.setHex({ bloom: 6619063, flare: 16763452, hit: 16448255, guard: 5622527 }[impact]);
            }
          }
          const hit = o.s.ch === current ? Math.sin(Math.PI * pulse) : 0;
          o.model.position.y = o.gate ? 2.3 : 1.57 + 0.12 * Math.sin(time * 2.2) + hit * 0.47;
          if (o.gate) o.model.rotation.z = time * 0.52;
          else {
            o.model.rotation.z = 0.08 * Math.sin(time * 1.7) + hit * 0.29;
            o.model.position.z = hit * (impact === "guard" ? 0.97 : -0.83);
            o.model.scale.setScalar(1 + hit * 0.17);
          }
        }
        if (o.rotor) o.rotor.rotation.z = time * 1.45 + trickTime * Math.PI * 4;
        if (o.s.i === 3) o.node.position.y = Math.sin(trickTime * Math.PI) * 0.32;
        if (o.float) o.float.position.y = (o.lid ? 1.92 : 4.58) + 0.15 * Math.sin(3 * time + o.s.i);
      }
      land2.balloons.forEach((b, i) => {
        b.position.y = 16 + 2 * Math.sin(time * 0.42 + i);
        b.rotation.y = time * 0.18;
      });
      pulse = Math.max(0, pulse - dt * 2.3);
      const tint = [sky, 10610662, 16766881, 13492215, 16758970, 5527185][current.variant];
      scene.background.setHex(tint);
      scene.fog.color.copy(scene.background);
      host2.renderer().render(scene, camera);
      return current;
    }
    function project(p, height) {
      v.set(p.x, p.y + height, p.z).project(camera);
      return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (0.5 - v.y * 0.5) * innerHeight, visible: Math.abs(v.z) < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 };
    }
    return {
      scene,
      camera,
      crew,
      strike(action) {
        pulse = 1;
        impact = action;
        trickTime = 1;
      },
      dock(on) {
        docked = on;
      },
      visit,
      landAt,
      approach,
      survey,
      refresh,
      jump,
      recall,
      travel,
      render,
      project,
      trick() {
        trickTime = 1;
      },
      get yaw() {
        return yaw;
      },
      get guide() {
        return guide;
      },
      look(dx, dy) {
        yaw -= dx * 6e-3;
        pitch = clamp(pitch + dy * 4e-3, 0.26, 1.21);
      },
      zoom(k) {
        distance = clamp(distance * k, 8, 34);
      },
      ground: (x, z) => passable(book, x, z) ? 0 : null,
      passable: (x, z) => passable(book, x, z),
      dispose() {
        land2?.dispose();
        for (const a of crew) a.shadow.material.dispose();
        const sea = scene.children.find((o) => o.material?.uniforms === waterUniforms);
        if (sea) {
          sea.geometry.dispose();
          sea.material.dispose();
        }
        sun.shadow.dispose?.();
        scene.clear();
      }
    };
  }

  // world-map.css
  var world_map_default = "#at-world{--deep:#10394b;--leaf:#077867;--sun:#ffcb55;--page:#fffdf4;--edge:#b1c8c5;--pale:#c8ecec;--muted:#3b6576;position:fixed;inset:0;display:flex;flex-direction:column;box-sizing:border-box;margin:auto;padding:0;color:var(--deep);background:var(--page);border:3px solid var(--deep);width:min(1460px,96vw);height:94vh;height:94dvh;max-height:96vh;max-height:96dvh;max-width:98vw;border-radius:24px;overflow:hidden;box-shadow:0 24px 80px #07263363;letter-spacing:0;font:650 15px/1.4 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft Yahei',sans-serif;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:pan-y;color-scheme:light;text-align:left}\n#at-world[hidden],#at-world:not([open]),#at-world [hidden]{display:none!important}\n#at-world::backdrop{background:#061c30be;backdrop-filter:blur(5px)}\n.tb-chinese #at-world{--deep:#233e39;--leaf:#a43c29;--page:#fff6e6;--pale:#f3dcaa;--sun:#ffd37b;--muted:#695639}\n.tb-english #at-world{--deep:#0d3442;--leaf:#17695f;--sun:#ffcd54}\n#at-world *{box-sizing:border-box;letter-spacing:normal;text-shadow:none}\n#at-world :is(button,input){border:1.5px solid var(--edge);padding:8px 15px;min-height:44px;min-width:44px;margin:0;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;line-height:1.35;color:var(--deep);background:var(--page);border-radius:13px;cursor:pointer;touch-action:manipulation;white-space:nowrap;-webkit-tap-highlight-color:transparent;box-shadow:0 2px var(--edge)}\n#at-world button:disabled{opacity:.45;cursor:default}\n#at-world button:not(:disabled):hover{background:#ffedbb}\n#at-world button:focus-visible,#at-world input:focus-visible{outline:3px solid #fb9f1f;outline-offset:2px}\n#at-world :is(header,footer){display:flex;flex:none;gap:15px;align-items:center;padding:13px 22px;position:relative;z-index:3;margin:0}\n#at-world header{background:var(--deep);color:white;box-shadow:0 4px 14px #062d4938}\n#at-world header svg{width:48px;height:48px}\n#at-world header>div{flex:1}\n#at-world header h2{font:700 26px/1.24 'Fredoka','ZCOOL KuaiLe','PingFang SC',sans-serif;color:white;margin:0;text-align:left}\n.tb-chinese #at-world header h2{font:400 28px/1.18 'Ma Shan Zheng','Kaiti SC',serif}\n#at-world header small{color:var(--pale);font-size:13px;font-weight:600}\n#at-world #at-search{width:min(38%,370px);background:#ffffff13;border-color:#ffffff70;box-shadow:none;font-size:16px;color:white;cursor:text;-webkit-user-select:text;user-select:text;appearance:auto}\n#at-world #at-search::placeholder{color:#ecfffcba}\n#at-world header button{color:white;background:transparent;border-color:#ffffff61;box-shadow:none;font-size:24px;padding:0;line-height:1}\n#at-world header button:hover{background:#ffffff29}\n#at-world .wm-stage{position:relative;flex:1;min-height:0;background-color:#107f9c;isolation:isolate;background-image:radial-gradient(ellipse at 18% 91%,#0ba4ad,transparent 60%),radial-gradient(ellipse at 83% 9%,#39bccc,transparent 54%),linear-gradient(140deg,#0d6789,#06718c)}\n#at-world .wm-window{position:absolute;inset:0 0 61px;overflow:hidden;touch-action:none;cursor:grab;outline:0;background-image:radial-gradient(#eafcfe33 .9px,transparent 1px);background-size:23px 23px}\n#at-world .wm-window:active{cursor:grabbing}\n#at-world .wm-paper{position:absolute;top:0;left:0;transform-origin:0 0;will-change:transform;touch-action:none}\n#at-world .wm-paper>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n#at-world .wm-shelf{fill:#98ffdf22;stroke:#bcfff73b;stroke-width:2}\n#at-world .wm-paper .wm-isle{transition:none}\n#at-world .wm-paper .wm-isle i:after{content:'';position:absolute;bottom:-11px;left:4px;right:4px;border-bottom:2px solid #b9f7ed88;border-radius:60%}\n#at-world .wm-cross{stroke:#ffe080;stroke-width:5;stroke-dasharray:3 9;stroke-linecap:round;fill:none}\n#at-world .wm-bridge{stroke:#fcdfab;stroke-width:5;stroke-linejoin:round;fill:none}\n#at-world .wm-paper button{position:absolute;transform:translate(-50%,-50%);font-size:18px;touch-action:none;cursor:pointer;outline-offset:0}\n#at-world .wm-region{height:39px;min-height:39px;gap:12px;border-radius:24px;padding:3px 5px 3px 17px;background:#10394bec;color:white;box-shadow:0 4px 0 #024a5b75;border:2px solid #d3fffa7d;line-height:1}\n#at-world .wm-region strong{font-size:20px}\n#at-world .wm-region small{background:#e0fbff1f;padding:5px 10px;border-radius:18px;color:#dbfff9;line-height:1;font:700 16px/1.1 'Fredoka',sans-serif}\n#at-world .wm-region.wm-home,#at-world .wm-region:hover{background:#fbd165;border-color:#fff3bf;color:#11374a}\n#at-world .wm-region:is(.wm-home,:hover) small{background:#123b4b;color:white}\n#at-world .wm-isle{width:47px;min-width:0;height:45px;min-height:0;background:none!important;padding:0;border:0;box-shadow:none;overflow:visible;border-radius:50%;--grass:#97d678;--bank:#418961}\n#at-world .wm-tone1{--grass:#78debb;--bank:#289c7d}#at-world .wm-tone2{--grass:#ffbe8a;--bank:#d28c52}#at-world .wm-tone3{--grass:#cfbbff;--bank:#8d77b6}#at-world .wm-tone4{--grass:#ffe79e;--bank:#de9844}#at-world .wm-tone5{--grass:#88dbed;--bank:#358ba8}\n#at-world .wm-isle i{width:39px;height:33px;line-height:28px;font-size:18px;font-weight:850;color:#122f42;display:block;position:relative;font-style:normal;border-radius:48% 46% 44% 51%;background:var(--grass);border:2px solid var(--bank);box-shadow:0 3px var(--bank),0 3px 0 4px #ffdf9e,0 7px 0 3px #065c7294,0 4px 0 6px #d0fff847;pointer-events:none}\n#at-world .wm-isle:nth-child(3n) i{border-radius:50% 39% 51% 43%}\n#at-world .wm-isle.wm-done i{color:#fff;background:#0a7661;border-color:#07594b}\n#at-world .wm-isle.wm-here i:before{content:'';position:absolute;top:-11px;left:calc(50% - 7px);width:14px;height:14px;border-radius:50%;background:#ef4d39;border:3px solid #fff;box-shadow:0 2px 3px #04354f88}\n#at-world .wm-isle.wm-chosen i,#at-world .wm-isle:hover i,#at-world .wm-isle:focus-visible i{outline:3px solid white;outline-offset:6px;background:#ffcd4f;color:#14384a;border-color:#dc8023}\n#at-world .wm-isle span{display:none;pointer-events:none}\n#at-world .wm-far .wm-region{font-size:23px;min-height:42px}\n#at-world .wm-far .wm-region strong{font-size:23px}\n#at-world .wm-close .wm-isle i{font-size:14px;line-height:22px;height:26px;width:34px}\n#at-world .wm-close .wm-isle span{display:block;position:absolute;bottom:-3px;font:700 10px/1.25 sans-serif;color:white;background:#10394be8;border-radius:7px;padding:1px 4px}\n#at-world .wm-tools,#at-world .wm-legend{position:absolute;z-index:2;display:flex;gap:6px;align-items:center;border-radius:15px;pointer-events:auto;box-shadow:0 3px 14px #07324a29}\n#at-world .wm-tools{right:12px;bottom:6px;background:#11364ae8;padding:5px}\n#at-world .wm-tools button{padding:6px 11px;border:none;border-radius:11px;min-height:42px;min-width:42px;font-size:14px;background:#ffffff15;box-shadow:none;color:white}\n#at-world .wm-tools button:hover{background:#ffffff3d}\n#at-world .wm-tools button:nth-last-child(-n+2){font-size:22px;background:#fff6da;color:#18374c}\n#at-world .wm-legend{bottom:14px;left:15px;pointer-events:none;gap:6px;background:#07364bdd;padding:8px 15px;color:white;font-size:13px}\n#at-world .wm-legend i{width:12px;height:12px;border-radius:50%;background:#ef4d39;border:2px solid white}\n#at-world .wm-legend b{color:#8df7d2;font-size:17px}#at-world .wm-legend span{margin-left:9px;color:#d2f4ff}\n#at-world footer{background:var(--page);box-shadow:0 -4px 12px #084b6321;justify-content:space-between}\n#at-world .wm-where{min-width:0;flex:1}\n#at-world .wm-where small{font-size:13px;color:var(--muted)}\n#at-world .wm-where strong{font-size:19px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}\n#at-world .wm-actions{display:flex;align-items:center;gap:7px}\n#at-world :is([data-world=left],[data-world=right]){padding:0;font-size:26px}\n#at-world button.wm-go{background:var(--sun);border-color:var(--deep);box-shadow:0 3px var(--deep);height:46px;padding-inline:23px;font-weight:800}\n#at-world #at-results{position:absolute;inset:0;background:var(--page);z-index:4;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:15px 20px 20px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));grid-auto-rows:max-content;gap:10px;align-content:start}\n#at-world #at-results button>*{overflow-wrap:anywhere;max-width:100%}\n#at-world .wm-search-note{display:flex;align-items:center;justify-content:space-between;gap:10px}\n#at-world #at-results .wm-search-note button{flex:none;min-height:38px;padding:7px 14px;white-space:nowrap}\n#at-world.wm-searching .wm-actions{display:none}\n#at-world.wm-searching footer{padding-block:10px;color:var(--muted);font-size:13px}\n#at-world #at-results>div{grid-column:1/-1;color:var(--muted);font-size:14px}\n#at-world #at-results button{white-space:normal;align-items:start;text-align:left;min-width:0;flex-direction:column;overflow-wrap:anywhere;gap:4px;padding:13px}\n#at-world #at-results small{color:var(--muted);font-weight:550}\n@media(max-width:860px){#at-world :is(header,footer){gap:9px;padding:12px 13px}#at-world .wm-legend span{display:none}#at-world header svg{width:36px;height:36px}#at-world header h2{font-size:22px}#at-world .wm-where strong{font-size:17px}#at-world .wm-actions button{padding:6px 10px}}\n@media(max-width:660px){#at-world{border-radius:18px}#at-world header{flex-wrap:wrap;padding:10px 13px}#at-world header small{font-size:12px}#at-world #at-search{order:3;flex-basis:100%;min-height:40px;padding-block:6px}#at-world .wm-legend{display:none}#at-world .wm-tools{right:8px;bottom:8px}#at-world .wm-tools button{min-height:40px;min-width:41px;padding:5px 9px}#at-world footer{flex-direction:column;align-items:stretch}#at-world .wm-where{flex:auto}#at-world .wm-actions{justify-content:center}#at-world .wm-go{flex:1}#at-world .wm-actions button{min-width:40px;padding-inline:9px}#at-world .wm-where strong{font-size:16px}}\n@media(max-height:510px){#at-world :is(header,footer){flex-direction:row;flex-wrap:nowrap;padding:6px 10px}#at-world header svg,#at-world .wm-legend,#at-world header small{display:none}#at-world #at-search{order:0;flex-basis:40%}#at-world .wm-tools{padding:3px;gap:2px}#at-world .wm-tools button{min-height:34px;min-width:36px}#at-world .wm-where strong{font-size:14px;-webkit-line-clamp:1}#at-world .wm-where small{font-size:11px}}\n";

  // art.js
  var ink3 = "#173d52";
  var gold6 = "#ffca54";
  var paper2 = "#fff6dc";
  var red4 = "#ef6849";
  var green = "#68cc97";
  var blue2 = "#6bbaef";
  var wood4 = "#ba7247";
  var path = (d, f = "none", s = ink3, w = 3) => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  var dot = (x, y, r, f, s = ink3, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  var rect = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink3}" stroke-width="3"/>`;
  var group = (x, y, s, body2) => `<g transform="translate(${x} ${y}) scale(${s})">${body2}</g>`;
  var star = (x, y, r, f = gold6) => group(x, y, r / 22, path("M0 -22L7 -8 22 -6 11 5 14 21 0 14 -14 21 -11 5 -22 -6 -7 -8Z", f));
  var wave = path("M5 78q10 -9 22 0t22 0t22 0t22 0", "#50bdcc", ink3, 3);
  var sail = path("M49 17V64M44 25L13 58H44ZM55 31L84 58H55Z", paper2) + path("M49 17L70 22 49 27Z", red4) + path("M10 64H90L78 79H24Z", red4) + wave;
  var envelope = rect(11, 26, 78, 51, 7, paper2) + path("M14 30L50 57 86 30M14 72L39 49M86 72L61 49") + dot(50, 54, 9, red4);
  function building(roof, wall = paper2) {
    return rect(20, 40, 60, 44, 2, wall) + path("M10 45L49 13 90 45Z", roof) + rect(43, 56, 15, 28, 2, wood4) + rect(26, 54, 10, 11, 2, blue2) + rect(64, 54, 10, 11, 2, blue2);
  }
  var tower = path("M34 79L41 27H59L67 79Z", paper2) + path("M39 40H61L63 52H37Z", red4) + rect(35, 16, 30, 14, 3, gold6) + path("M28 16L50 4 72 16Z", red4) + rect(44, 64, 12, 16, 3, ink3) + wave;
  function tree(x, y) {
    return group(x, y, 0.86, rect(43, 50, 14, 35, 4, wood4) + dot(33, 44, 18, green) + dot(67, 44, 18, green) + dot(50, 27, 22, "#a7db75") + dot(42, 27, 5, red4) + dot(65, 46, 5, red4));
  }
  function bloom(x, y, r) {
    return group(x, y, r / 16, path("M0 3V37L15 23L0 28 -13 22") + dot(-9, 0, 7, paper2) + dot(9, 0, 7, paper2) + dot(0, -9, 7, paper2) + dot(0, 9, 7, paper2) + dot(0, 0, 6, gold6));
  }
  function pet(type) {
    const eyes = dot(38, 52, 3, ink3, ink3, 1) + dot(62, 52, 3, ink3, ink3, 1);
    const smile = path("M45 63Q50 68 55 63");
    if (type === "fox") return path("M18 48L14 11 40 29Q50 25 60 29L86 11 82 48Q94 65 50 84Q6 65 18 48Z", "#f89745") + path("M19 55Q38 52 50 67Q62 52 81 55Q76 69 50 82Q24 69 19 55Z", paper2, paper2) + eyes + dot(50, 65, 4, ink3);
    if (type === "panda") return dot(23, 26, 15, ink3) + dot(77, 26, 15, ink3) + dot(50, 51, 34, "#fff9e2") + dot(35, 49, 10, ink3) + dot(65, 49, 10, ink3) + dot(37, 46, 3, paper2, paper2) + dot(63, 46, 3, paper2, paper2) + smile;
    if (type === "crane") return path("M68 69Q22 91 11 55Q33 65 48 61L44 30Q44 10 65 17L69 33 58 38Z", paper2) + dot(54, 18, 8, red4) + dot(59, 29, 2, ink3) + path("M68 29L93 36 68 38Z", gold6) + path("M51 76L47 92M62 74L70 88M15 58L41 65 32 76Z", ink3);
    if (type === "qilin") return path("M29 34L20 7 36 20 39 9 45 32M71 34L80 7 64 20 61 9 55 32", gold6) + dot(50, 53, 33, "#61caa2") + rect(30, 59, 40, 22, 11, paper2) + eyes + smile + star(50, 32, 10);
    if (type === "dolphin") return path("M12 58Q2 22 55 26Q68 30 82 56L90 67 73 66Q65 87 38 78Q18 73 12 58Z", blue2) + path("M21 65Q51 54 76 65Q56 90 25 70Z", paper2, paper2) + path("M37 25Q38 10 57 9L52 25M22 61L7 74Q20 80 35 68", blue2) + dot(60, 46, 4, ink3) + path("M67 61Q74 65 79 61");
    if (type === "parrot") return path("M28 64L18 91 47 77", blue2) + dot(50, 48, 33, red4) + dot(63, 45, 17, paper2) + dot(64, 44, 4, ink3) + path("M77 45Q98 48 84 65L72 60Z", gold6) + path("M40 48Q12 43 11 78Q43 82 40 48Z", green);
    if (type === "owl") return path("M18 47L16 13 32 24Q50 17 68 24L84 13 82 49Q84 83 50 85Q16 82 18 47Z", wood4) + dot(34, 45, 16, paper2) + dot(66, 45, 16, paper2) + dot(36, 44, 6, ink3) + dot(64, 44, 6, ink3) + path("M43 57L57 57 50 67Z", gold6) + path("M39 70L50 76 61 70", paper2);
    if (type === "star") return star(50, 49, 40) + eyes + smile;
    return dot(50, 50, 31, blue2) + path("M24 42Q4 26 6 48L22 60M76 42Q96 26 94 48L78 60", paper2) + path("M32 40H68M40 40V61M60 40V61Q60 68 67 61", "none", ink3, 5) + star(64, 15, 11);
  }
  var marks = {
    ship: sail,
    mail: envelope,
    beacon: tower,
    light: tower,
    wheel: dot(50, 52, 37, red4) + path("M50 52V15A37 37 0 0 1 87 52ZM50 52V89A37 37 0 0 1 13 52Z", blue2) + dot(50, 52, 8, gold6) + path("M39 5H61L50 24Z", gold6),
    crate: rect(12, 28, 76, 58, 6, wood4) + path("M12 29L26 15H90L88 29Z", "#f8cd86") + rect(43, 29, 14, 26, 2, gold6) + path("M23 66H44M23 75H39", "none", paper2, 4),
    tree: tree(7, 10),
    garden: bloom(27, 48, 14) + bloom(68, 47, 13) + bloom(48, 32, 20),
    house: building(red4),
    hut: building("#26a599", "#f8d398") + dot(50, 31, 6, paper2),
    dock: path("M20 37H78L90 77H10Z", wood4) + path("M18 48H82M14 61H85M20 31V83M80 31V83") + wave,
    chair: rect(14, 23, 72, 32, 6, wood4) + rect(9, 55, 82, 12, 4, "#ffc378") + path("M22 67V82M76 67V82M17 40H83"),
    pond: path("M8 56Q12 36 34 38T68 32Q97 34 89 58T51 77Q4 79 8 56Z", blue2) + dot(60, 46, 12, green) + dot(35, 51, 9, green) + bloom(65, 33, 8),
    bridge: rect(12, 18, 11, 62, 5, wood4) + rect(77, 18, 11, 62, 5, wood4) + path("M18 26Q50 56 82 26M18 63Q50 83 82 63") + Array.from({ length: 6 }, (_, i) => rect(8 + i * 14, 40 + Math.sin(i * Math.PI / 5) * 10, 14, 14, 3, "#ffa847")).join("") + wave,
    fish: path("M65 46L91 29 85 53 92 73 65 62Z", "#e88c35") + path("M8 55Q35 9 74 53Q38 98 8 55Z", gold6) + dot(27, 50, 4, ink3) + path("M42 34Q32 54 42 72M53 52L66 48 60 59Z", red4) + dot(17, 26, 6, blue2) + dot(29, 13, 4, paper2),
    blocks: rect(11, 49, 37, 36, 4, blue2) + rect(50, 49, 37, 36, 4, red4) + rect(31, 12, 37, 36, 4, gold6) + star(50, 30, 10, paper2),
    scale: path("M49 13V77M22 82H78M10 31L90 20M21 30L7 60H35L21 30M78 22L64 52H92L78 22", paper2) + dot(49, 26, 7, gold6) + path("M6 60Q21 85 36 60ZM63 52Q78 77 93 52Z", red4),
    snow: path("M6 80L37 15 56 51 69 24 95 80Z", blue2) + path("M24 42L37 15 51 42 36 35ZM58 47L69 24 81 47 69 40Z", paper2) + star(81, 13, 7),
    cut: path("M13 14H84V85L13 14Z", gold6) + path("M8 29L64 85H8Z", green) + path("M12 19L77 86"),
    ball: dot(50, 50, 37, "#f68941") + path("M21 28L80 72M26 78L73 22M15 50Q50 51 53 14M47 86Q45 50 86 52"),
    chest: rect(11, 27, 78, 56, 9, wood4) + rect(9, 39, 82, 13, 3, gold6) + rect(41, 42, 18, 22, 3, gold6) + dot(50, 52, 3, ink3) + star(68, 18, 11),
    stamp: rect(20, 11, 60, 78, 7, "#ed7559") + rect(28, 20, 44, 60, 3, paper2) + path("M48 29V34M35 42V35H65V42M40 47H58L50 54V70H45M35 57H64", "none", "#a23523", 4),
    tiles: rect(12, 20, 38, 62, 5, paper2) + rect(50, 20, 38, 62, 5, paper2) + path("M18 42H43M30 30V71M18 62L30 43 43 62M57 42H81M69 30V71M56 64L69 43 82 64", "none", "#126c62", 4),
    stage: rect(10, 17, 80, 65, 5, paper2) + path("M11 19H43Q42 41 25 50Q32 59 35 81H11ZM89 19H57Q58 41 75 50Q68 59 65 81H89Z", red4) + star(50, 53, 12),
    hill: dot(68, 27, 17, red4) + path("M6 81L46 15 81 81Z", green) + path("M34 81L72 36 95 81Z", "#248f86") + wave,
    bow: path("M23 10Q91 50 23 90L44 50Z", paper2) + path("M23 10Q91 50 23 90", "none", wood4, 7) + path("M17 50H91M75 39L91 50 75 61M18 41L31 50 18 59", "none", red4, 5),
    pagoda: rect(28, 27, 44, 58, 4, red4) + path("M50 5L89 33H11ZM27 45L9 59H91L73 45Z", green) + rect(40, 64, 20, 21, 4, gold6),
    brush: path("M25 60L71 9 86 22 35 71Z", wood4) + path("M24 58Q9 59 10 91Q44 81 40 71Z", ink3) + path("M27 53L45 68", "none", gold6, 7) + path("M45 85H86", "none", red4, 6),
    lens: dot(39, 38, 29, "#b6e9e9", ink3, 6) + path("M61 61L85 85", "none", ink3, 14) + path("M61 61L85 85", "none", wood4, 7) + star(40, 37, 14),
    book: path("M50 29Q36 17 9 20V75Q33 70 50 83Q67 70 91 75V20Q64 17 50 29Z", paper2) + path("M50 29V83M19 37L37 41M19 49L37 53M61 41L79 37M61 53L79 49"),
    cafe: path("M12 37H74Q77 85 42 85Q8 85 12 37Z", red4) + path("M75 42Q104 49 71 68M33 27Q23 18 35 9M51 27Q40 19 51 9") + star(42, 57, 11, paper2),
    run: path("M14 34L43 42Q50 60 82 54L94 74H27Q9 61 14 34Z", blue2) + path("M22 65H90M10 21L33 28M4 36H8M45 49L34 57M57 54L46 62") + star(72, 26, 12),
    cart: path("M6 17H20L36 71H81M25 33H93L81 62H35Z", gold6) + dot(42, 81, 7, ink3) + dot(78, 81, 7, ink3) + path("M47 38V58M65 38V58"),
    paw: dot(20, 43, 10, wood4) + dot(40, 25, 10, wood4) + dot(63, 25, 10, wood4) + dot(82, 45, 10, wood4) + path("M23 74Q20 66 36 50Q48 36 60 48L78 67Q88 89 62 82Q48 76 37 82Q26 84 23 74Z", gold6),
    plane: path("M35 47L9 27 20 19 55 33 77 13Q94 4 88 24L68 46 79 80 70 89 51 62 31 78 29 92 18 83 8 73 22 68Z", paper2) + path("M57 30L69 43M36 49L50 62", "none", blue2, 6),
    sprout: path("M50 77V44Q9 53 10 13Q46 9 50 44Q58 15 89 18Q85 53 50 48", green) + path("M10 84Q50 56 90 84Z", wood4),
    map: path("M9 29L35 17 63 28 90 17V74L63 85 35 74 9 85Z", paper2) + path("M35 17V74M63 28V85M18 61Q41 19 74 48") + path("M69 42L83 56M83 42L69 56", "none", red4, 5),
    bottle: path("M56 10L79 24 69 39 75 54 50 88 12 63 35 30 48 29Z", "#94e1dc") + path("M49 28L70 41M57 12L78 25", "none", wood4, 5) + star(46, 58, 14),
    cup: path("M18 27H8Q8 55 32 51M82 27H92Q92 55 68 51M50 59V82M29 84H71", "none", ink3, 5) + path("M19 15H81Q79 64 50 64Q21 64 19 15Z", gold6) + star(50, 37, 13, paper2),
    lamp: rect(32, 13, 36, 71, 5, gold6) + dot(50, 48, 32, red4) + path("M50 15Q13 49 50 81Q85 49 50 15M50 84V96", "none", gold6, 4),
    gate: path("M10 85V36Q50 -11 90 36V85Z", green) + path("M28 85V45Q50 19 72 45V85Z", ink3) + star(50, 57, 16)
  };
  function illustration(name, hat = 0) {
    if (name === "beacon") name = true ? "pagoda" : false ? "plane" : "light";
    const topper = hat === 1 ? star(76, 21, 13) : hat === 2 ? path("M24 24L19 3 40 14 50 2 62 14 80 3 74 24Z", gold6) : hat === 3 ? path("M80 4A18 18 0 1 0 95 29Q70 33 80 4Z", gold6) + star(90, 13, 6, paper2) : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${marks[name] || pet(name)}${topper}</svg>`;
  }

  // world-map.js
  var css2 = document.createElement("style");
  css2.textContent = world_map_default;
  document.head.append(css2);
  var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var clamp2 = (v, min, max) => Math.max(min, Math.min(max, v));
  var point = (x, y) => ({ x, y });
  var boxW = 308;
  var boxH = 228;
  function coordinates(books, aspect) {
    const cols = Math.max(3, Math.min(7, Math.round(Math.sqrt(books.length * aspect * boxH / boxW)))), rows = Math.ceil(books.length / cols), dots = [], regions = [];
    for (const b of books) {
      const row = Math.floor(b.index / cols), col = row % 2 ? cols - 1 - b.index % cols : b.index % cols;
      const x = boxW * (col + 0.5) + 20, y = boxH * (row + 0.5) + 16;
      const n = b.chapters.length, w = n > 12 ? 5 : n > 6 ? 4 : 3, h = Math.ceil(n / w);
      const dx = Math.min(74, 220 / (w - 1)), dy = Math.min(54, 138 / Math.max(1, h - 1));
      const region = { x, y, book: b, dots: [] };
      regions.push(region);
      for (const ch of b.chapters) {
        const i = ch.index, r = Math.floor(i / w), k = r % 2 ? w - 1 - i % w : i % w;
        const px = x + (k - (w - 1) / 2) * dx + Math.sin(ch.order * 1.9) * 3;
        const py = y + 21 + (r - (h - 1) / 2) * dy + Math.cos(ch.order * 1.7) * 3;
        const dot2 = { ch, x: px, y: py };
        dots.push(dot2);
        region.dots.push(dot2);
      }
    }
    return { dots, regions, width: cols * boxW + 40, height: rows * boxH + 32, cols };
  }
  function seaChart(geo, progress, here2, selected) {
    const waters2 = [], lines = [], zones = [], nodes = [];
    for (const { x, y, book: b, dots } of geo.regions) {
      const n = progress.progress(b), key = `region:${b.index}`;
      const points = dots.map((o) => `${o.x},${o.y}`).join(" ");
      const prev = geo.regions[b.index - 1];
      if (prev) {
        const a2 = prev.x === x ? 0 : Math.sign(x - prev.x), dy = a2 ? 0 : 1;
        lines.push(`<path class="wm-cross" d="M${prev.x + 119 * a2} ${prev.y + 89 * dy}l${a2 * 70} ${dy * 60}"/>`);
      }
      const a = x - 144, t = y - 72;
      waters2.push(`<path d="M${a + 5} ${t + 19}q25 -36 100 -31t115 -2q60 -6 67 49t-6 100q-12 50 -79 48t-141 0q-68 3 -64 -60t8 -104Z"/>`);
      lines.push(`<polyline class="wm-bridge" points="${points}"/>`);
      zones.push(`<button type="button" class="wm-region${b === here2.book ? " wm-home" : ""}" data-world="${key}" style="left:${x}px;top:${y - 85}px" aria-label="${esc(b.name)}，已过 ${n} / ${dots.length} 关"><strong>${esc(b.name)}</strong><small>${n}/${dots.length}</small></button>`);
      for (const { ch, x: px, y: py } of dots) {
        const done = progress.passed(ch), name = `${b.name} · ${ch.name}`, short = ch.badge;
        nodes.push(`<button type="button" class="wm-isle wm-tone${ch.variant}${ch === here2 ? " wm-here" : ""}${done ? " wm-done" : ""}${ch === selected ? " wm-chosen" : ""}" data-world="island:${ch.order}" style="left:${px}px;top:${py}px" aria-label="${esc(name)}${done ? "，已过关" : ""}" title="${esc(name)}"><i>${done ? "✓" : ch.index + 1}</i><span>${esc(short)}</span></button>`);
      }
    }
    return `<svg aria-hidden="true" viewBox="0 0 ${geo.width} ${geo.height}"><g class="wm-shelf">${waters2.join("")}</g>${lines.join("")}</svg>${zones.join("")}${nodes.join("")}`;
  }
  function worldMap({ syllabus: syllabus2, progress, here: here2, selected, onTravel, onList, onClose }) {
    const { books, chapters, byId } = syllabus2;
    let geo;
    const dialog2 = document.createElement("dialog");
    dialog2.id = "at-world";
    dialog2.setAttribute("aria-label", "世界地图");
    let pick = selected || here2, scale = 1, fit = 1, tx = 0, ty = 0, closed = false, first = true;
    let moved = false, active = /* @__PURE__ */ new Map(), navAt = 0, previous = 0, nextRepeat = 0;
    const sub = false ? "数岛奇航" : true ? "文曲岛奇遇" : "Word Isles";
    dialog2.innerHTML = `<header>${illustration("map")}<div><h2>世界地图</h2><small>${sub} · ${books.length} 片海域 · 已过 ${chapters.filter(progress.passed).length} / ${chapters.length} 关</small></div>
    <input id="at-search" type="search" placeholder="搜索海域、岛名、知识点" aria-label="搜索全科关卡" autocomplete="off">
    <button type="button" data-world="close" aria-label="关闭世界地图">×</button></header>
    <div class="wm-stage"><div class="wm-window" tabindex="0" aria-label="拖动地图，滚轮或双指缩放，方向键切换关卡">
      <div class="wm-paper"></div></div>
      <div class="wm-tools"><button data-world="all">全图</button><button data-world="home">当前位置</button><button data-world="minus" aria-label="缩小">−</button><button data-world="plus" aria-label="放大">＋</button></div>
      <div class="wm-legend"><i></i> 当前位置　<b>✓</b> 已通关　<span>拖动地图 · 双指或滚轮缩放</span></div>
      <div id="at-results" hidden></div></div>
    <footer><div class="wm-where" aria-live="polite"></div><div class="wm-actions"><button data-world="left" aria-label="上一关">‹</button><button data-world="right" aria-label="下一关">›</button>${onList ? '<button data-world="list">知识点</button>' : ""}<button class="wm-go" data-world="go">${onList ? "传送到这里" : "从这里出发"}</button></div></footer>`;
    document.body.append(dialog2);
    const q = (s) => dialog2.querySelector(s), view = q(".wm-window"), paper3 = q(".wm-paper"), results = q("#at-results"), input = q("#at-search");
    const lookup = (k) => q(`[data-world="${k}"]`);
    const button = (c) => lookup("island:" + c.order);
    function end() {
      if (closed) return;
      closed = true;
      ro.disconnect();
      active.clear();
      dialog2.close();
      dialog2.remove();
      onClose();
    }
    function go(st = progress.first(pick)) {
      end();
      onTravel(st);
    }
    function info() {
      const b = pick.book;
      q(".wm-where").innerHTML = `<small>${esc(b.name)}　·　第 ${pick.order + 1} / ${chapters.length} 关　·　${progress.lit(pick)}/${pick.stations.length} 站</small><strong>${esc(pick.name)}${pick.name === pick.badge ? " · " + esc(pick.caption) : ""}</strong>`;
      lookup("left").disabled = pick.order === 0;
      lookup("right").disabled = pick.order === chapters.length - 1;
      q(".wm-go").textContent = onList ? "传送到这里" : "从这里出发";
      q(".wm-go").title = progress.first(pick).name;
    }
    function draw() {
      const clampAxis = (p, w, limit) => w <= limit ? (limit - w) / 2 : clamp2(p, limit - w - 22, 22);
      tx = clampAxis(tx, geo.width * scale, view.clientWidth);
      ty = clampAxis(ty, geo.height * scale, view.clientHeight);
      paper3.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${scale})`;
      paper3.classList.toggle("wm-far", scale < 0.69);
      paper3.classList.toggle("wm-close", scale >= 1.24);
      lookup("minus").disabled = scale <= fit + 1e-3;
      lookup("plus").disabled = scale >= 2.6;
    }
    function center(where, z) {
      scale = clamp2(z, fit, 2.6);
      tx = view.clientWidth * 0.5 - where.x * scale;
      ty = view.clientHeight * 0.5 - where.y * scale;
      draw();
    }
    function zoom(k, x = view.clientWidth * 0.5, y = view.clientHeight * 0.5) {
      const next = clamp2(scale * k, fit, 2.6);
      tx = x - (x - tx) * next / scale;
      ty = y - (y - ty) * next / scale;
      scale = next;
      draw();
    }
    function resize2() {
      if (!view.clientWidth || !view.clientHeight) return;
      const layout2 = coordinates(books, view.clientWidth / view.clientHeight);
      if (!geo || geo.cols !== layout2.cols) {
        geo = layout2;
        active.clear();
        paper3.style.width = geo.width + "px";
        paper3.style.height = geo.height + "px";
        paper3.innerHTML = seaChart(geo, progress, here2, pick);
      }
      const old = fit;
      fit = Math.min(view.clientWidth / geo.width, view.clientHeight / geo.height);
      if (first || scale <= old + 1e-3) {
        const showAll = view.clientWidth >= 720 && view.clientHeight >= 410;
        center(geo.dots[pick.order], first && !showAll ? Math.max(fit, 0.95) : fit);
      } else center(geo.dots[pick.order], Math.max(scale, fit));
      first = false;
    }
    function choose(ch, how) {
      if (!ch) return;
      button(pick).classList.remove("wm-chosen");
      pick = ch;
      button(ch).classList.add("wm-chosen");
      info();
      if (how === "book") center(geo.regions[ch.book.index], Math.min(1.8, view.clientWidth / 324, view.clientHeight / 245));
      if (how === "focus" || scale < 0.8 && how === "tap") center(geo.dots[ch.order], Math.max(scale, 1.1));
      if (how === "tap" && onList) {
        end();
        onList(ch);
      }
    }
    function shift(dir, byBook = false) {
      if (byBook) {
        const b = books[pick.book.index + dir];
        if (b) choose(b.chapters.find((c) => !progress.passed(c)) || b.chapters[0], "book");
      } else choose(chapters[pick.order + dir], "focus");
    }
    function execute(key) {
      const [op, v] = key.split(":");
      if (op === "close") return end();
      if (op === "clear") return back();
      if (op === "go") return go();
      if (op === "list" && onList) {
        end();
        return onList(pick);
      }
      if (op === "hit") return go(byId.get(v));
      if (!results.hidden) clearSearch();
      if (op === "result") {
        choose(chapters[+v], "focus");
        if (onList) {
          end();
          onList(pick);
        }
        return;
      }
      if (op === "island") choose(chapters[+v], "tap");
      if (op === "region") {
        const b = books[+v];
        choose(b.chapters.find((c) => !progress.passed(c)) || b.chapters[0], "book");
      }
      if (op === "left" || op === "right") shift(op === "left" ? -1 : 1);
      if (op === "home") choose(here2, "focus");
      if (op === "all") center(geo.dots[pick.order], fit);
      if (op === "plus" || op === "minus") zoom(op === "plus" ? 1.45 : 1 / 1.45);
    }
    function clearSearch() {
      results.hidden = true;
      input.value = "";
      dialog2.classList.remove("wm-searching");
      info();
    }
    function back() {
      if (!results.hidden) {
        clearSearch();
        view.focus({ preventScroll: true });
      } else end();
    }
    function find() {
      const text = input.value.trim().toLowerCase();
      navAt = 0;
      if (!text) return clearSearch();
      results.hidden = false;
      dialog2.classList.add("wm-searching");
      const contains = (s) => s.toLowerCase().includes(text);
      const matches = chapters.filter((c) => contains(c.book.name + " " + c.name + " " + c.caption));
      const hits = [...byId.values()].filter((s) => contains([s.id, s.name, s.section, s.domain, s.goal].join(" ")));
      const note2 = `${matches.length} 个章节 · ${hits.length} 个知识点`;
      q(".wm-where").textContent = matches.length + hits.length ? "点章节查看位置，点知识点直接前往。" : "没有匹配的内容，试试其他海域、课名或知识点编号。";
      results.innerHTML = `<div class="wm-search-note"><span>${note2} ${matches.length > 50 || hits.length > 80 ? " · 请细化关键词以查看更多" : ""}</span><button data-world="clear">返回地图</button></div>` + matches.slice(0, 50).map((c) => `<button data-world="result:${c.order}"><strong>${esc(c.book.name)} · ${esc(c.name)}</strong><small>${progress.lit(c)} / ${c.stations.length} 站</small></button>`).join("") + hits.slice(0, 80).map((st) => `<button data-world="hit:${esc(st.id)}"><strong>${progress.done(st) ? "✓ " : ""}${esc(st.name)}</strong><small>${esc(st.ch.book.name)} · ${esc(st.ch.name)} · ${esc(st.id)}</small></button>`).join("");
      results.scrollTop = 0;
    }
    input.oninput = find;
    dialog2.addEventListener("click", (e) => {
      const b = e.target.closest("[data-world]");
      if (b && !b.disabled && !(moved && view.contains(b) && e.detail)) execute(b.dataset.world);
    });
    const span = () => {
      const [a, b] = active.values();
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(12, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    const local = (e) => {
      const r = view.getBoundingClientRect();
      return point(e.clientX - r.left, e.clientY - r.top);
    };
    view.addEventListener("pointerdown", (e) => {
      if (e.button > 0 || active.size >= 2) return;
      if (!active.size) moved = false;
      const p = local(e);
      active.set(e.pointerId, { ...p, start: p });
      if (active.size === 2) moved = true;
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
      }
    });
    view.addEventListener("pointermove", (e) => {
      const a = active.get(e.pointerId);
      if (!a) return;
      const p = local(e), old = active.size === 2 ? span() : null;
      if (!moved && Math.hypot(p.x - a.start.x, p.y - a.start.y) < 6) return;
      moved = true;
      active.set(e.pointerId, { ...p, start: a.start });
      if (old) {
        const next = span();
        tx += next.x - old.x;
        ty += next.y - old.y;
        zoom(next.d / old.d, next.x, next.y);
      } else {
        tx += p.x - a.x;
        ty += p.y - a.y;
        draw();
      }
    });
    for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) view.addEventListener(ev, (e) => active.delete(e.pointerId));
    view.addEventListener("wheel", (e) => {
      e.preventDefault();
      const p = local(e);
      zoom(Math.exp(-clamp2(e.deltaY, -180, 180) * 35e-4), p.x, p.y);
    }, { passive: false });
    dialog2.oncancel = (e) => {
      e.preventDefault();
      back();
    };
    function move(dir) {
      if (results.hidden) {
        shift(dir);
        return;
      }
      const list = results.querySelectorAll("button:not([data-world=clear])");
      if (!list.length) return;
      navAt = clamp2(navAt + dir, 0, list.length - 1);
      list[navAt].focus({ preventScroll: true });
      list[navAt].scrollIntoView({ block: "nearest" });
    }
    function press(e) {
      const k = e.key;
      e.stopImmediatePropagation();
      if (e.isComposing) return;
      if (k === "Escape") {
        e.preventDefault();
        if (!e.repeat) back();
        return;
      }
      if (e.target === input && k !== "Enter" && k !== "ArrowDown") return;
      if (k === "Tab") return;
      if (k === "Enter" || k === " ") {
        e.preventDefault();
        if (e.repeat) return;
        if (e.target.matches?.("button[data-world]")) e.target.click();
        else if (!results.hidden) results.querySelectorAll("button:not([data-world=clear])")[navAt]?.click();
        else go();
        return;
      }
      if (k.startsWith("Arrow")) {
        e.preventDefault();
        if (!results.hidden || k === "ArrowLeft" || k === "ArrowRight") move(["ArrowLeft", "ArrowUp"].includes(k) ? -1 : 1);
        else shift(k === "ArrowUp" ? -1 : 1, true);
        view.focus({ preventScroll: true });
      } else if (k === "+" || k === "=") zoom(1.45);
      else if (k === "-") zoom(1 / 1.45);
      else if (k === "0") execute("all");
      else if (k === "m" || k === "M") end();
    }
    function handlePads(pads2, dt) {
      const tap = (i) => pads2.some((p) => p.tap(i)) && !pads2.some((p) => p.wasDown(i));
      if (tap(1) || tap(9)) back();
      else if (tap(0)) {
        if (!results.hidden) results.querySelectorAll("button:not([data-world=clear])")[navAt]?.click();
        else go();
      } else if (tap(2) && onList && results.hidden) execute("list");
      else if (tap(3)) execute("home");
      else if (tap(4) || tap(5)) {
        if (!results.hidden) clearSearch();
        shift(tap(4) ? -1 : 1, true);
      } else {
        const pad = pads2.find((p) => Math.max(Math.abs(p.x), Math.abs(p.y)) > 0.45), dir = pad ? Math.sign(Math.abs(pad.x) > Math.abs(pad.y) ? pad.x : pad.y) : 0;
        const now = performance.now();
        if (dir && (previous !== dir || now > nextRepeat)) {
          move(dir);
          nextRepeat = now + (dir === previous ? 165 : 365);
        }
        previous = dir;
        const ry = pads2.find((p) => Math.abs(p.ry) > 0.25)?.ry;
        if (ry) zoom(Math.exp(-ry * dt * 1.9));
      }
      return true;
    }
    paper3.addEventListener("focusin", (e) => {
      if (active.size || !e.target.matches("button:focus-visible")) return;
      const [op, v] = e.target.dataset.world.split(":");
      view.scrollTop = view.scrollLeft = 0;
      if (op === "island") choose(chapters[+v], "focus");
      else if (op === "region") center(geo.regions[+v], scale);
    });
    const ro = new ResizeObserver(resize2);
    dialog2.showModal();
    view.focus({ preventScroll: true });
    info();
    resize2();
    ro.observe(view);
    return { press, handlePads, close: end };
  }

  // fieldwork.js
  var sets = {
    cne_p009: "红色 red|蓝色 blue|黄色 yellow|绿色 green",
    cne_p012: "🟡 yellow|🔵 blue|🟢 green|🔴 red",
    cne_p017: "猫 cat|狗 dog|兔子 rabbit|熊猫 panda",
    cne_p035: "爸爸 father|妈妈 mother|兄弟 brother|姐妹 sister",
    cne_p050: "苹果 apple|香蕉 banana|梨 pear|橙子 orange",
    cne_p024: "三 three|五 five|八 eight|十 ten",
    cne_p080: "教师 teacher|医生 doctor|护士 nurse|司机 driver",
    cne_p171: "飞行员 pilot|科学家 scientist|渔民 fisherman|教练 coach",
    cne_p092: "晴朗的 sunny|多云的 cloudy|有风的 windy|下雨的 rainy",
    cne_j071: "有雾的 foggy|下雪的 snowy|炎热的 hot|寒冷的 cold",
    cne_p113: "星期一 Monday|星期二 Tuesday|星期六 Saturday|星期日 Sunday",
    cne_p137: "春天 spring|夏天 summer|秋天 autumn|冬天 winter",
    cne_p140: "一月 January|二月 February|三月 March|四月 April",
    cne_p263: "九月 September|十月 October|十一月 November|十二月 December",
    cnc_p089: "远 近|高 矮|快 慢|冷 热",
    cnc_p033: "一＿牛 头|一＿树 棵|一＿鱼 条|一＿书 本"
  };
  function custom(id, i) {
    const idx = i % 4;
    const question = (q, value, choices2, e) => ({ q, o: choices2.map(String), a: choices2.indexOf(value), e });
    const numeric = (q, n2, e) => question(q, n2, [n2, n2 + 1, n2 - 1, n2 + 2], e);
    if (sets[id]) {
      const list = sets[id].split("|").map((s) => s.split(" ")), [hint, value] = list[idx];
      const ask = id === "cnc_p089" ? "选出反义词" : id === "cnc_p033" ? "给集市清单填量词" : "为展品选择英文标签";
      return question(ask + "：" + hint, value, list.map((x) => x[1]), hint.includes("＿") ? hint.replace("＿", value) : hint + " ↔ " + value);
    }
    if (id === "cne_p003") {
      const v = "AEIO"[idx];
      return question("哪张邮票上是元音字母？", v, [v, "BCDF"[idx], "GHJK"[idx], "LMNP"[idx]], "A、E、I、O、U 是五个常见的元音字母。");
    }
    if (id === "cne_p006") {
      const name = ["Ben", "Mia", "Leo", "Kim"][idx];
      return question("补全船员的自我介绍：I ___ " + name + ".", "am", ["am", "are", "is"], "I 和 am 搭配。I am " + name + ".");
    }
    if (["cnm_p039", "cnm_p042", "cnm_p044", "cnm_p046"].includes(id)) {
      const n2 = Number(id.slice(-2)), a = n2 === 39 || n2 === 46 ? [3, 4, 5, 6, 6][i] : [7, 8, 9, 9, 8][i], b = i + 2;
      return n2 < 44 ? numeric("果园有 " + a + " 行树，每行 " + b + " 棵。一共有多少棵树？", a * b, a + " × " + b + " = " + a * b) : numeric(a * b + " 颗宝石平均装进 " + a + " 只箱子，每箱几颗？", b, a * b + " ÷ " + a + " = " + b);
    }
    const n = i + 2;
    if (id === "cnm_p078") return numeric("给边长 " + n + " 米的正方形花园围一圈篱笆，需要多少米？", 4 * n, "四条边等长，周长是 4 × " + n + " = " + 4 * n + " 米。");
    if (["cnm_p190", "cnm_p191", "cnm_p192"].includes(id)) {
      const area = id === "cnm_p192", v = area ? n * n : 2 * n;
      return question("圆形喷泉半径 " + n + " 米。求" + (area ? "水面面积（平方米）" : "边沿一圈的长度（米）") + "，保留 π。", v + "π", [v, v + 1, v - 1, v + 2].map((k) => k + "π"), (area ? "πr²" : "2πr") + " = " + v + "π。");
    }
    if (id === "cnm_p157") {
      const v = [7, 11, 13, 17, 19][i];
      return question("只有质数钥匙能开锁。应该选择哪一把？", v, [v, v - 1, v + 1, 9], "在正整数中，" + v + " 只有 1 和它本身两个因数。");
    }
    if (id === "cnm_002") return question("规定海平面为 0 米，向上为正。潜水艇在海面下 " + n + " 米，位置记作几米？", -n, [-n, n, 0, -n - 1], "海面下 " + n + " 米记作 −" + n + " 米。");
    if (id === "cnm_007" || id === "cnm_008") return numeric("数轴上的点 −" + n + " 到原点的距离是多少？", n, "|−" + n + "| = " + n + "。");
    if (id === "cnm_p246" || id === "cnm_016") return question("哪张卡片上的数与 " + n + " 互为倒数？", "1/" + n, ["1/" + n, "1/" + (n + 1), "-" + n, "0"], n + " × (1/" + n + ") = 1。");
    if (id === "cnm_074" || id === "cnm_075") return numeric("面积为 " + n * n + " 平方米的正方形甲板，边长是多少米？", n, "取算术平方根，√" + n * n + " = " + n + "。");
    if (id === "cnm_174" || id === "cnm_176") {
      const a = n * 3, b = n * 4, c = n * 5;
      return numeric("从营地向东走 " + a + " 米，再向北走 " + b + " 米，现在离营地的直线距离是多少米？", c, "两段路互相垂直，直线距离为 √(" + a + "² + " + b + "²) = " + c + " 米。");
    }
  }

  // voyages.js
  var waters = {
    math: "数粒浅滩 图形拼港 分类集市 余数矿湾 视角山谷 旋转风车 万数天河 四则工厂 积木城邦 透视迷宫 坐标航道 圆锥火山 有理冰川 平行双峡 三角星礁 根式秘林 方程古堡 相似镜湖 集合星云 向量飞港 空间穹顶 数列天梯 计数银河",
    chinese: "天地字林 四季花笺 蝌蚪溪谷 咏柳堤岸 青树学园 绝句春山 观潮海角 田园诗渡 桂雨小巷 童趣桑园 草原风铃 京华灯市 四季画廊 群星列岛 新闻瞭望台 民俗长街 诗歌回廊 现代诗港",
    english: "交友海湾 初遇码头 家务小镇 规则学园 好友营地 日程钟楼 奇景群山 身高云梯 问候驿站 动物乐园 假日列车 休闲沙滩 变迁之城"
  };
  var stops = ["珊瑚宝箱", "风车工坊", "琥珀宝箱", "星灯书屋", "月光宝箱", "巡游剧场", "漂流瓶"];
  function populate(s, subject, games, areas) {
    const names = waters[subject].split(" ");
    const titles = ["花谷", "竹湾", "金丘", "雪原", "霞林", "星礁"];
    for (const b of s.books) {
      b.name = names[b.index] || b.chapters[0].caption;
      for (const c of b.chapters) {
        const theme = titles[c.variant];
        c.name = c.caption.replace(/^(识字：|阅读|语文园地[一二三四五六七八九十]+·)/, "").split(" · ")[0] + " · " + theme;
        const key = c.name.split(" · ")[0].replace(/[《》：“”]/g, "");
        c.badge = key.length <= 5 ? key : theme + " " + (c.index + 1);
        const welcome = { math: "fish", chinese: "repair", english: "run" };
        const game = games.find((g) => !c.order && g.id === welcome[subject]) || games.find((g) => c.stations.some((st) => [g.topic].flat().includes(st.id))) || games.find((g) => g.id === areas[c.stations[0].k.split("-")[0]] && c.order % 2) || games[c.order % games.length];
        c.stops = stops.map((label, i) => {
          const angle = (i + 0.58 + c.order * 0.13) * Math.PI * 2 / 7, r = c.radius * 0.345;
          return {
            id: c.key + "#" + i,
            ch: c,
            i,
            angle,
            x: c.x + r * Math.sin(angle),
            z: c.z - r * Math.cos(angle),
            label: i === 5 ? game.name : label,
            game: game.id,
            chest: i < 5 && i % 2 === 0
          };
        });
        for (const i of [7, 8]) {
          let best;
          for (let k = 0; k < 96; k++) {
            const angle = k * Math.PI / 48, r = c.radius * 0.84, x = c.x + r * Math.sin(angle), z = c.z - r * Math.cos(angle);
            const occupancy = [...c.stations, ...c.stations.map((s2) => ({ x: s2.x + 4.3 * Math.sin(s2.angle), z: s2.z - 4.3 * Math.cos(s2.angle) })), ...c.stops, ...b.gates, ...c.neighbours.map((n) => {
              const d = r / Math.hypot(n.x - c.x, n.z - c.z);
              return { x: c.x + (n.x - c.x) * d, z: c.z + (n.z - c.z) * d };
            })];
            const score = Math.min(...occupancy.map((o) => Math.hypot(o.x - x, o.z - z))) - 0.7 * Math.abs(Math.sin(angle + c.order));
            if (!best || score > best.score) best = { id: c.key + "#" + i, ch: c, i, x, z, angle, score, game: game.id, label: i === 7 ? "守卫挑战" : "宇宙星门" };
          }
          c.props = c.props.filter((o) => Math.hypot(o.x - best.x, o.z - best.z) > 5.8);
          c.stops.push(best);
        }
      }
    }
  }
  var segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
  function missingWord(line, answer) {
    const words = segmenter ? [...segmenter.segment(line)].filter((x) => x.isWordLike).map((x) => x.segment) : line.match(/[a-zA-Z]+|[0-9.]+|[\u3400-\u9fff]/g) || [];
    const unique = [...new Set(words)];
    const weight = (w) => w === answer ? 12 : /^[a-z0-9]/i.test(w) ? 8 : Math.min(6, w.length);
    unique.sort((a, b) => weight(b) - weight(a));
    if (unique.length >= 2) return unique.slice(0, 4);
    return [...new Set(Array.from(line).filter((w) => w.trim()))].slice(0, 3);
  }
  function practice(st, lane) {
    return st.questions.map((src, i) => {
      const base = { id: "voyage/" + lane + "/" + src.id, topicId: st.id, fig: src.fig, e: src.e };
      const answer = String(src.o[src.a]);
      if (lane === 1) {
        const fresh = fieldwork(st.id, i) || custom(st.id, i);
        if (fresh) return { ...base, fig: null, ...fresh };
        const wrong = src.o.filter((x, k) => k !== src.a && String(x) !== answer);
        const yes = (i + st.number + st.ch.order) % 2 === 0;
        const choice = yes ? answer : wrong[(i + st.number) % wrong.length];
        const menu = src.o.map((x, k) => "〔" + (k + 1) + "〕" + x).join("  ");
        return {
          ...base,
          q: src.q + "\n" + menu + "\n船长提交了「" + choice + "」。这份答案能通过吗？",
          o: ["通过", "退回修改"],
          a: yes ? 0 : 1,
          e: "正确选项为「" + answer + "」。" + src.e
        };
      }
      const line = src.e.trim(), opts = missingWord(line, answer);
      const pos = line.lastIndexOf(opts[0]);
      const note2 = line.slice(0, pos) + "【？】" + line.slice(pos + opts[0].length);
      return { ...base, q: src.q + "\n参考答案「" + answer + "」\n补全解题笔记：" + note2, o: opts, a: 0 };
    });
  }
  function fieldwork(id, i) {
    const pick = (q, value, options, e) => ({ q, o: options.map(String), a: options.indexOf(value), e });
    if (id === "cnm_p001") {
      const n = [2, 5, 1, 4, 3][i];
      return pick("码头挂了几盏灯？  " + "🏮".repeat(n), n, [1, 2, 3, 4, 5], "一盏一盏地数，一共有 " + n + " 盏。");
    }
    if (/^cnm_p0(06|07|10|11)$/.test(id)) {
      const plus = ["cnm_p006", "cnm_p010"].includes(id), max = id === "cnm_p006" || id === "cnm_p007" ? 5 : 10;
      const n = max - i % 3, m = 1 + i % 2, v = plus ? n : n - m;
      return pick("船上有 " + (plus ? n - m : n) + " 只海鸥，" + (plus ? "又飞来" : "飞走了") + m + " 只。现在有几只？", v, [v, v - 1, v === max ? v - 2 : v + 1], (plus ? n - m + " + " : n + " − ") + m + " = " + v);
    }
    const words = { cnc_p001: ["天", "地", "人", "你", "我"], cnc_p002: ["金", "木", "水", "火", "土"], cnc_p003: ["口", "耳", "目", "手", "足"], cnc_p004: ["日", "月", "山", "川", "日"] };
    if (words[id]) {
      const w = words[id][i], phrase = { 天: "蓝天", 地: "大地", 人: "人们", 你: "你好", 我: "我们", 金: "金色", 木: "木头", 水: "河水", 火: "火苗", 土: "泥土", 口: "门口", 耳: "耳朵", 目: "目光", 手: "双手", 足: "足球", 日: "日出", 月: "月亮", 山: "高山", 川: "山川" }[w];
      return pick("从「" + phrase + "」中找出第" + (phrase.startsWith(w) ? "一" : "二") + "个字。", w, [...new Set(words[id])], "「" + phrase + "」里要找的是「" + w + "」。");
    }
    if (id === "cne_p001" || id === "cne_p002") {
      const k = [2, 7, 12, 18, 23][i], letters = [k - 1, k, k + 1].map((n) => String.fromCharCode(65 + n));
      if (id === "cne_p002") return pick("哪一个是 " + letters[1] + " 的小写字母？", letters[1].toLowerCase(), letters.map((x) => x.toLowerCase()), letters[1] + " 对应 " + letters[1].toLowerCase() + "。");
      return pick("补上邮袋的字母编号：" + letters[0] + "，___，" + letters[2], letters[1], [...letters, String.fromCharCode(67 + k)], "按字母表排列为 " + letters.join("、") + "。");
    }
  }

  // atlas.js
  var math2 = false;
  var cn2 = true;
  var en = false;
  var $2 = (s) => document.querySelector(s);
  var by2 = (id) => document.getElementById(id);
  var esc2 = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var style = document.createElement("style");
  style.textContent = atlas_default + sky_default;
  document.head.append(style);
  var places = math2 ? "数学机关" : cn2 ? "学堂" : "学习站";
  var artwork = math2 ? "light" : cn2 ? "pagoda" : "ship";
  var cmd = (key, label, cls = "", disabled = false) => `<button type="button" data-at="${esc2(key)}" class="${cls}"${disabled ? " disabled" : ""}>${label}</button>`;
  var syllabus;
  var questions;
  function getBooks() {
    const bank = math2 ? window.MI?.curriculum : cn2 ? window.GD?.curriculum : window.CURRIC;
    if (!window.textbookTopics || !bank?.length) return null;
    if (!syllabus) {
      syllabus = organize(window.textbookTopics, bank);
      populate(syllabus, "chinese", window.IslandGames, site2.areas);
      questions = new Map(bank.filter((q) => q.topicId).map((q) => [q.id, q]));
    }
    return syllabus;
  }
  var departure;
  var chart;
  function openChart(opts) {
    if (chart) return;
    chart = worldMap({ ...opts, syllabus, onClose: () => {
      chart = null;
      opts.onClose?.();
    } });
  }
  window.worldMapPads = (pads2, dt) => chart?.handlePads(pads2, dt);
  window.addEventListener("keydown", (e) => {
    if (chart) chart.press(e);
  }, true);
  window.prepareAtlas = function(saved) {
    if (!getBooks()) {
      if (document.readyState !== "complete") window.addEventListener("load", () => window.prepareAtlas(saved), { once: true });
      return;
    }
    if (by2("at-choice")) return;
    const { books, chapters, byId } = syllabus;
    const el2 = document.createElement("div");
    el2.id = "at-choice";
    const state = saved.islandClub?.atlas, progress = journey({ atlas: state }, syllabus);
    departure = byId.get(state?.last) || progress.first(chapters[0]);
    el2.innerHTML = `<button type="button" id="at-start-map">${illustration("map")}<span>世界地图<small></small></span><b>→</b></button>
    <div class="at-amount">${books.length} 片海域 · ${chapters.length} 座章节岛 · ${byId.size.toLocaleString("en-US")} 个知识点</div>`;
    $2(math2 ? ".title-actions" : cn2 ? ".start-row" : ".nameRow").before(el2);
    document.body.classList.add("at-title");
    function choose() {
      el2.querySelector("#at-start-map small").textContent = departure.ch.book.name + " · " + departure.ch.badge;
      by2("at-start-map").title = departure.ch.name + " · " + departure.name;
    }
    by2("at-start-map").onclick = () => openChart({ progress, here: departure.ch, selected: departure.ch, onTravel(st) {
      departure = st;
      choose(true);
    } });
    choose();
    land();
  };
  function shuffle(a) {
    const out = a.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  function createAtlas(host2, data) {
    if (!getBooks()) return null;
    const { books, chapters, byId } = syllabus, progress = journey(data, syllabus);
    const { p, done, count, lit, passed, first } = progress, tablet = window.islandTablet;
    p.finds ?? (p.finds = {});
    p.extra ?? (p.extra = {});
    const hud = document.createElement("div");
    hud.id = "at-hud";
    hud.hidden = true;
    document.body.append(hud);
    hud.innerHTML = `<div class="at-status"><button data-at="map" id="at-progress"></button>
    <div class="at-nav">${cmd("map", illustration("map") + "<span>世界地图</span>", "at-gold")}${cmd("gates", "传送门", "at-gates-link")}${cmd("view", "鸟瞰")}${cmd("club", cn2 ? "游艺坊" : "游乐港")}${cmd("explore", "寻宝")}</div></div>
    <div id="sky-menu">${cmd("universe", "✦ 宇宙")}${cmd("visit:7", "战斗")}${cmd("skills", "技能")}</div><div id="at-tags"></div><div id="at-over-info"></div><button data-at="map" id="at-mini" aria-label="打开世界地图"></button>
    <div id="at-pop" role="status" hidden></div><div id="at-target"></div>`;
    const panel = document.createElement("dialog");
    panel.id = "at-panel";
    panel.setAttribute("aria-label", "教材群岛");
    document.body.append(panel);
    let enabled2 = false, coast, book, chapter, focus2, reading, round, screen2 = "", hold = 0, lastStick = 0, toastTimer;
    let panelBook, mapChapter, saved = true, lockTime = 0, labelNodes = [], tagNodes = [], actors = [], padAxes = [], scenario = "", drag = null;
    function redraw(d) {
      hud.querySelector("[data-at=skills]").textContent = "技能 · " + d.points + " 点";
    }
    const journeyUI = adventure({ dialog: dialog2, cmd, host: host2, redraw, coast: () => coast, chapter: () => chapter, duo: () => host2.duo(), persist: () => persist() });
    redraw(hero.read());
    window.addEventListener("storage", () => redraw(hero.read()));
    function trick() {
      if (!actors.some((_, i) => data.pets[i] != null)) return note2("先去伙伴页选择跟随伙伴");
      coast.trick();
      host2.sound?.("step");
    }
    const keys = /* @__PURE__ */ new Set(), canvas = host2.tablet.canvas;
    let surveying = false, overPins = [], overviewWidth = 0, overviewHeight = 0;
    const busy = () => !!host2.inActivity?.();
    const galleryName = math2 ? "机械实验室" : cn2 ? "国风学堂" : "听音拼词屋";
    const ready = () => !busy() && enabled2 && !chart && !surveying && !panel.open && !window.islandPlay?.active && !tablet.active;
    function survey(on) {
      if (surveying === on) return;
      surveying = on;
      reset2();
      coast.survey(on);
      hud.classList.toggle("at-over", on);
      hud.querySelector("[data-at=view]").textContent = on ? "回到地面" : "鸟瞰";
      by2("at-pop").hidden = true;
      for (const el2 of overPins) el2.remove();
      overPins = [];
      if (!on) {
        labels();
        return;
      }
      for (const el2 of [...tagNodes, ...labelNodes]) el2.hidden = true;
      by2("at-over-info").innerHTML = `<strong>${esc2(book.name)} · ${book.chapters.length} 座章节岛</strong>点岛屿查看知识点 · 金色为所在岛，✓ 为已通关`;
      hud.style.setProperty("--cols", String(book.columns));
      overPins = book.chapters.map((c) => {
        const b = document.createElement("button");
        b.className = "at-island" + (c === chapter ? " at-current" : "");
        b.dataset.at = "pick:" + c.index;
        b.title = c.name;
        b.setAttribute("aria-label", c.name);
        b.innerHTML = `<strong>${passed(c) ? "✓ " : ""}${esc2(c.badge)}</strong><small>${lit(c)}/${c.stations.length} 站</small><b>${passed(c) ? "✓" : c.index + 1}</b>`;
        by2("at-tags").append(b);
        return b;
      });
      panelBook = book;
      overviewFrame(0);
    }
    function overviewFrame(dt) {
      if (dt && overviewWidth === innerWidth && overviewHeight === innerHeight) return;
      overviewWidth = innerWidth;
      overviewHeight = innerHeight;
      coast.render(dt);
      for (const [i, c] of book.chapters.entries()) {
        const pt = coast.project({ x: c.x, y: 0, z: c.z }, 0.32);
        overPins[i].style.transform = `translate(${Math.round(pt.x)}px,${Math.round(pt.y)}px) translate(-50%,-50%)`;
      }
    }
    const duo2 = () => host2.duo();
    const persist = () => {
      saved = host2.persist() !== false;
    };
    function reset2() {
      drag = null;
      keys.clear();
      padAxes = [];
      tablet.reset();
      lastStick = 0;
      hold = 0;
      lockTime = performance.now() + 175;
    }
    function note2(text) {
      const el2 = by2("at-pop");
      el2.textContent = text;
      el2.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el2.hidden = true, 2200);
    }
    function dock(on) {
      panel.classList.toggle("at-docked", !!on);
      hud.classList.toggle("at-reading", !!on);
      coast?.dock(!!on);
    }
    function close2() {
      dock(false);
      host2.stop?.();
      if (panel.open) panel.close();
      screen2 = "";
      round = null;
      reading = null;
      reset2();
      if (enabled2) canvas.focus({ preventScroll: true });
    }
    function launch(st) {
      if (!enabled2) {
        if (!host2.ready() || tablet.active || window.islandPlay?.active) return;
        host2.pause(true);
        host2.stop?.();
        host2.tablet.reset();
        enabled2 = true;
        coast = makeCoast(host2, data, progress);
        actors = coast.crew;
        document.body.classList.add("at-active");
        hud.hidden = false;
        tagNodes = actors.map((_, i) => {
          const tag2 = document.createElement("b");
          tag2.className = "at-person at-team" + i;
          tag2.textContent = i + 1 + "P";
          by2("at-tags").append(tag2);
          return tag2;
        });
      }
      survey(false);
      close2();
      book = st.ch.book;
      chapter = st.ch;
      focus2 = st;
      p.mode = "atlas";
      p.last = st.id;
      persist();
      coast.landAt(st);
      coast.render(0);
      status();
      labels();
      tablet.useWorld({
        ready,
        scene: () => coast.scene,
        camera: coast.camera,
        players: () => actors.map((a) => a.pos),
        ground: coast.ground,
        passable: coast.passable,
        terrain: null,
        tapObject: null,
        look: coast.look,
        zoom: coast.zoom,
        jump: coast.jump,
        interact,
        near: (i) => !!(actors[i]?.stop || actors[i]?.near || actors[i]?.gate),
        recall,
        reset: reset2
      });
      hud.classList.toggle("at-touch", tablet.touch);
      hud.classList.toggle("at-duo", duo2());
    }
    function start2() {
      if (!by2("at-choice")) window.prepareAtlas(host2.data);
      launch(departure || byId.get(p.last) || first(chapters[0]));
    }
    function enterSaved() {
      if (host2.ready()) launch(byId.get(p.last) || books[0].stations[0]);
    }
    function recall() {
      reset2();
      coast.recall();
      note2("2P 已集合");
    }
    function link2(parent, id, single) {
      const st = byId.get(id);
      if (!st) return;
      const b = document.createElement("button");
      b.className = "course-item";
      b.dataset.course = "archipelago";
      b.textContent = single ? "在 3D 地图中定位这个知识点" : `进入本章地图 · 已点亮 ${lit(st.ch)} / ${st.ch.stations.length}`;
      b.onclick = () => {
        host2.closeBook();
        launch(single ? st : first(st.ch));
      };
      parent.appendChild(b);
    }
    function credit(id) {
      const q = questions.get(id);
      if (!q) return;
      const result = progress.answer(q);
      if (!result) return;
      if (result.flag) earn(data, 3);
      if (enabled2 && result.st.ch === chapter && done(result.st)) {
        coast.refresh(focus2);
        status();
        if (!passed(chapter)) p.last = first(chapter).id;
        else if (chapters[chapter.order + 1]) p.last = first(chapters[chapter.order + 1]).id;
      }
      persist();
      return result;
    }
    const short = (st) => st.name.replace(/^语文园地[一二三四五六七八九十]+·/, "");
    const mark = (st) => done(st) ? "✓" : String(st.number).padStart(2, "0");
    const finished = (b) => b.chapters.filter(passed).length;
    function mapGraphic(b, pick, mini = false) {
      const dx = 92, dy = 81, w = dx * b.columns, h = dy * b.rows;
      const coords = (c) => [(c.x / SPACING + 0.5) * dx, (b.rows - 0.5 + c.z / SPACING) * dy];
      const points = b.chapters.map((c) => coords(c).join(",")).join(" ");
      return `<svg viewBox="0 0 ${w} ${h}" aria-label="${esc2(b.name)}航线" role="img" class="at-chart">
      <path d="M0 0H${w}V${h}H0Z" fill="none"/>
      <polyline points="${points}" fill="none" stroke="#fbebbc" stroke-width="6" stroke-linejoin="round"/>
      <polyline points="${points}" fill="none" stroke="#925730" stroke-width="2" stroke-dasharray="4 3"/>
      ${b.chapters.map((c) => {
        const [x, y] = coords(c), on = c === pick, win2 = passed(c);
        return `<g transform="translate(${x} ${y})" ${mini ? "" : `data-at="pick:${c.index}"`}>
        ${on ? '<circle r="30" fill="none" stroke="white" stroke-dasharray="4 3" stroke-width="2.8"/>' : ""}
        <ellipse cy="4" rx="26" ry="20" fill="#236d7d"/><ellipse rx="26" ry="20" fill="#f7d294"/>
        <ellipse cy="-3" rx="23" ry="18" fill="${win2 ? "#ffce55" : on ? "#fff4d5" : c.type === "旧版" ? "#b7cbe2" : "#91dcad"}" stroke="#206770" stroke-width="1.5"/>
        <text y="3" text-anchor="middle" fill="#123f50" font-size="${mini ? 21 : 16}" font-weight="900">${win2 ? "✓" : c.index + 1}</text>
        ${mini ? "" : `<text y="34" text-anchor="middle" fill="#fff" stroke="#136675" stroke-width="3" paint-order="stroke" font-size="10.5" font-weight="700">${esc2(c.badge)}</text>`}</g>`;
      }).join("")}
      ${mini ? actors.map((_, i) => `<circle id="at-dot${i}" r="6" stroke="#fff" stroke-width="2.5" fill="${i ? "#ed6e27" : "#1462e5"}"/>`).join("") : ""}</svg>`;
    }
    function status() {
      by2("at-progress").innerHTML = `${illustration(artwork)}<span><small>${esc2(book.name)} · 已过 ${finished(book)}/${book.chapters.length} 关</small><strong>${esc2(chapter.name)}</strong><span class="at-bar"><i style="width:${100 * lit(chapter) / chapter.stations.length}%"></i></span><small>${places} ${lit(chapter)} / ${chapter.stations.length}　·　宝箱 ${found()}/3</small></span>`;
      by2("at-mini").innerHTML = mapGraphic(book, chapter, true);
      for (const b of labelNodes) b.remove();
      for (const b of hud.querySelectorAll(".at-outpost")) b.remove();
      for (const s of chapter.stops) {
        const b = document.createElement("button");
        b.className = "at-outpost";
        b.anchor = s;
        b.dataset.at = "visit:" + s.i;
        b.textContent = s.chest && p.finds[s.id] ? "✓ 已开启" : s.label;
        b.classList.toggle("cache", s.chest);
        by2("at-tags").append(b);
      }
      for (const b of hud.querySelectorAll(".at-crossing,.at-gate-label")) b.remove();
      for (const g of book.gates.filter((g2) => g2.ch === chapter)) {
        const b = document.createElement("button");
        b.className = "at-gate-label" + (g.dir < 0 ? " at-reverse" : "");
        b.dataset.at = "gates:" + g.dir;
        b.textContent = "传送门 · " + g.destination.book.name;
        b.anchor = g;
        by2("at-tags").append(b);
      }
      for (const c of chapter.neighbours) {
        const b = document.createElement("span");
        b.className = "at-crossing";
        b.textContent = `${c.index > chapter.index ? "下一岛" : "上一岛"} · ${c.badge}`;
        const fraction = (chapter.radius + 0.6) / Math.hypot(c.x - chapter.x, c.z - chapter.z);
        b.anchor = { x: chapter.x + (c.x - chapter.x) * fraction, y: 0, z: chapter.z + (c.z - chapter.z) * fraction };
        by2("at-tags").append(b);
      }
      labelNodes = chapter.stations.map((st) => {
        const b = document.createElement("button");
        b.className = "at-pin" + (st === focus2 ? " at-selected" : "") + (done(st) ? " at-lit" : "");
        b.dataset.at = "topic:" + st.id;
        b.innerHTML = `<b>${mark(st)}</b><span>${esc2(short(st))}</span>`;
        b.title = st.name;
        by2("at-tags").append(b);
        return b;
      });
      scenario = "";
    }
    function labels() {
      hud.classList.toggle("at-touch", tablet.touch);
      const hits = actors.map((a) => a.stop || a.gate || a.near), shared = duo2() && hits[0] && hits[0] === hits[1], key = hits.map((s) => s?.id || s?.dir || "-").join("/") + focus2.id + tablet.touch;
      if (scenario !== key) {
        scenario = key;
        const nearby = shared ? hits.slice(0, 1) : hits;
        const label = (st) => st.label ? esc2(st.label) : st.destination ? "穿过传送门 · " + esc2(st.destination.book.name) : `${done(st) ? "复习" : shared ? "一起挑战" : "挑战"} · ${esc2(short(st))}`;
        by2("at-target").innerHTML = `<div class="at-actions">${nearby.map((st, i) => st ? cmd("interact:" + i, `${duo2() && !shared ? `<b class="at-team${i}">${i + 1}P</b>` : ""}<span>${label(st)}</span>${tablet.touch ? "" : `<kbd>${shared ? "E / Enter" : i ? "Enter" : "E"}</kbd>`}`, st.destination ? "at-warp" : "at-gold") : "").join("")}
        ${cmd("chapter", `本章 ${chapter.stations.length} 站`)}${!hits.includes(focus2) && !actors.some((a) => a.gate) ? cmd("locate", "定位目标") : ""}${duo2() && !tablet.touch ? cmd("recall", "集合") : ""}</div>
        ${tablet.touch ? "" : `<small>移动 ${duo2() ? "WASD / 方向键" : "WASD 或方向键"}　跳跃 ${duo2() ? "空格 / 斜杠" : "空格"}　M 地图　G ${cn2 ? "游艺坊" : "游乐港"}</small>`}`;
      }
      const reserved = [], positions = actors.map((a) => coast.project(a.pos, en ? 3.12 : cn2 ? 2.17 : 2.52));
      const skyBox = by2("sky-menu").getBoundingClientRect();
      const statusBox = by2("at-progress").getBoundingClientRect(), miniBox = by2("at-mini").getBoundingClientRect(), actions = by2("at-target").getBoundingClientRect();
      const blocked = (x, y, half) => y < 85 || y > actions.top - 10 || x - half < skyBox.right + 5 && y < skyBox.bottom + 40 || x - half < statusBox.right + 6 && y < statusBox.bottom + 54 || x + half > miniBox.left - 6 && y < miniBox.bottom + 54;
      const overlap = duo2() && Math.abs(positions[0].y - positions[1].y) < 34 && Math.abs(positions[0].x - positions[1].x) < 44;
      const separation = duo2() ? Math.hypot(actors[0].pos.x - actors[1].pos.x, actors[0].pos.z - actors[1].pos.z) : 0;
      for (const [i, a] of actors.entries()) {
        const cx = 92 * (0.5 + a.pos.x / SPACING), cy = 81 * (book.rows - 0.5 + a.pos.z / SPACING);
        const dot2 = by2("at-dot" + i);
        dot2.setAttribute("cx", cx + (duo2() && separation < 11 ? i ? 6 : -6 : 0));
        dot2.setAttribute("cy", cy);
        const pos = positions[i], tag2 = tagNodes[i];
        const x = overlap ? (positions[0].x + positions[1].x) * 0.5 + (i ? 22 : -22) : pos.x;
        tag2.hidden = !duo2() || !pos.visible;
        tag2.style.transform = `translate(${Math.round(x)}px,${Math.round(pos.y) - 6}px) translate(-50%,-100%)`;
        reserved.push([x, pos.y + 25]);
      }
      for (const b of hud.querySelectorAll(".at-crossing,.at-gate-label")) {
        const p2 = coast.project({ ...b.anchor, y: 0 }, b.anchor.destination ? 6.1 : 2.3);
        b.hidden = !p2.visible || p2.x < 80 || p2.x > innerWidth - 80 || blocked(p2.x, p2.y, 80) || reserved.some(([x, y]) => Math.abs(x - p2.x) < 112 && Math.abs(y - p2.y) < 80);
        if (!b.hidden) {
          b.style.transform = `translate(${Math.round(p2.x)}px,${Math.round(p2.y)}px) translate(-50%,-100%)`;
          reserved.push([p2.x, p2.y]);
        }
      }
      for (const b of hud.querySelectorAll(".at-outpost")) {
        const s = b.anchor, pt = coast.project({ ...s, y: 0 }, s.i === 8 ? 5.3 : s.chest ? 1.9 : 3.7);
        b.hidden = !pt.visible || pt.x < 58 || pt.x > innerWidth - 58 || blocked(pt.x, pt.y, 58) || reserved.some(([x, y]) => Math.abs(x - pt.x) < 120 && Math.abs(y - pt.y) < 46);
        if (!b.hidden) {
          b.style.transform = "translate(" + Math.round(pt.x) + "px," + Math.round(pt.y) + "px) translate(-50%,-100%)";
          reserved.push([pt.x, pt.y]);
        }
      }
      const candidates = chapter.stations.map((s, i) => ({ s, i, d: Math.hypot(s.x - actors[0].pos.x, s.z - actors[0].pos.z) })).sort((a, b) => (b.s === focus2) - (a.s === focus2) || a.d - b.d);
      for (const { s, i, d } of candidates) {
        const pos = coast.project({ x: s.x, y: 0, z: s.z }, 2.62), el2 = labelNodes[i];
        const width = innerWidth < 650 ? 126 : 184;
        const hide = d > 36 || !pos.visible || pos.x < width * 0.5 || pos.x > innerWidth - width * 0.5 || blocked(pos.x, pos.y, width * 0.5) || reserved.some(([x, y]) => Math.abs(x - pos.x) < width && Math.abs(y - pos.y) < 57);
        el2.hidden = hide;
        if (hide) continue;
        el2.style.transform = `translate(${Math.round(pos.x)}px,${Math.round(pos.y)}px) translate(-50%,-100%)`;
        reserved.push([pos.x, pos.y]);
      }
    }
    function focusChapter(c) {
      chapter = c;
      focus2 = first(c);
      coast.refresh(focus2);
      p.last = focus2.id;
      persist();
      status();
      note2(c.name);
    }
    function frame2(dt) {
      if (!enabled2) return false;
      if (busy()) {
        hud.hidden = true;
        return !math2;
      }
      if (hud.hidden) {
        host2.pause(true);
        hud.hidden = false;
        reset2();
      }
      if (surveying && !panel.open) {
        overviewFrame(dt);
        return true;
      }
      if (panel.open && panel.classList.contains("at-docked")) {
        coast.render(dt);
        return true;
      }
      if (!ready()) return true;
      for (const [i, a] of actors.entries()) {
        const pad = padAxes[i];
        let x = pad?.x || 0, y = -(pad?.y || 0);
        const wasd = i === 0, arrows = i === 1 || !duo2();
        if (wasd) {
          x += Number(keys.has("KeyD")) - Number(keys.has("KeyA"));
          y += Number(keys.has("KeyW")) - Number(keys.has("KeyS"));
        }
        if (arrows) {
          x += Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft"));
          y += Number(keys.has("ArrowUp")) - Number(keys.has("ArrowDown"));
        }
        const touch = tablet.movement(i, a.pos, coast.yaw, x || y, dt);
        coast.travel(i, x + (touch?.x || 0), y + (touch?.y || 0), touch?.run || pad?.run || keys.has(i ? "ShiftRight" : "ShiftLeft"), dt);
      }
      padAxes = [];
      const now = coast.render(dt);
      if (now !== chapter) focusChapter(now);
      labels();
      return true;
    }
    function interact(i) {
      if (!ready()) return;
      const a = actors[i];
      if (a?.stop) visit(a.stop.i);
      else if (a?.gate) cross(a.gate);
      else if (a?.near) topic(a.near.id);
    }
    const found = () => chapter.stops.filter((s) => s.chest && p.finds[s.id]).length;
    function gallery() {
      const items = host2.activities();
      dialog2(
        "gallery",
        galleryName,
        chapter.name,
        '<div class="at-list">' + items.map((a, i) => ({ a, i, match: a.key === focus2.k })).sort((a, b) => Number(b.match) - Number(a.match)).map(({ a, i, match }) => cmd("play:" + i, "<b>" + (match ? "推荐" : i + 1) + "</b><span>" + esc2(a.name) + "<small>" + esc2(a.desc) + "</small></span><em>开始 ›</em>")).join("") + "</div>",
        "explore"
      );
    }
    function explore() {
      dialog2(
        "explore",
        "岛上寻宝",
        chapter.name + " · 宝箱 " + found() + "/3",
        "<p>沿彩旗走近后互动，或点地点前往。集齐宝箱额外获得 2 " + site2.unit + '。</p><div class="at-list">' + cmd("gallery", illustration(artwork) + "<span>" + galleryName + "<small>自由挑战</small></span><em>进入 ›</em>") + chapter.stops.map((s) => cmd("visit:" + s.i, illustration(["chest", "wheel", "chest", "book", "chest", site2.art[window.IslandGames.findIndex((g) => g.id === s.game)], "bottle", "cup", "gate"][s.i]) + "<span>" + esc2(s.label) + "<small>" + (s.chest ? p.finds[s.id] ? "已开启" : "寻找宝藏" : s.i === 1 ? "现场判题" : s.i === 3 ? "补全笔记" : s.i === 5 ? "互动游戏" : s.i === 6 ? "岛民奇遇" : s.i === 7 ? "回合战斗" : "跨宇宙传送") + "</small></span><em>前往 ›</em>")).join("") + "</div>"
      );
    }
    function visit(i) {
      const s = chapter.stops[i];
      if (!s) return;
      close2();
      coast.visit(s);
      coast.render(0);
      labels();
      if (s.chest) {
        if (p.finds[s.id]) return note2("这只宝箱已经开启");
        p.finds[s.id] = 1;
        const n = found() === 3 ? 3 : 1;
        earn(data, n);
        persist();
        host2.sound?.("win");
        coast.refresh(focus2);
        status();
        labels();
        note2((found() === 3 ? "全岛宝箱集齐！" : s.label + " · " + found() + "/3") + "  +" + n + " " + site2.unit);
        return;
      }
      if (i === 7) return journeyUI.fight();
      if (i === 8) return journeyUI.portals();
      if (i === 5) return window.islandPlay.open(s.game);
      if (i === 6) return window.islandPlay.open({ event: chapter.order % 6 });
      reading = focus2;
      const lane = i === 1 ? 1 : 2, items = practice(focus2, lane);
      dialog2(
        "topic",
        s.label,
        chapter.name,
        '<div class="at-info">' + illustration(i === 1 ? "wheel" : "book") + "<div><b>" + esc2(focus2.name) + "</b><p>" + esc2(focus2.goal) + '</p></div></div><div class="at-row">' + cmd("drill:" + lane, "开始训练 · " + items.filter((q) => p.extra[q.id]).length + "/" + items.length, "at-gold") + cmd("chapter", "换个知识点") + "</div>",
        "explore"
      );
    }
    function dialog2(kind, title, subtitle, content, back2 = "close", selected = "") {
      reset2();
      screen2 = kind;
      host2.stop?.();
      if (kind !== "quiz") round = null;
      if (kind !== "topic") reading = null;
      panel.className = kind === "list" ? "at-stations" : "at-" + kind;
      panel.setAttribute("aria-label", title);
      panel.innerHTML = `<header>${back2 !== "close" ? cmd(back2, "‹ 返回", "at-back") : ""}<div><small>${esc2(subtitle)}</small><h2>${esc2(title)}</h2></div>${cmd("close", "×", "at-x")}</header><main>${saved ? "" : '<p class="at-alert">暂时无法写入本地存档。</p>'}${content}</main>`;
      dock(kind === "arena" || kind === "quiz" && round?.lane || kind === "topic" && title !== reading?.name);
      if (!panel.open) panel.showModal();
      const el2 = selected && panel.querySelector(selected) || panel.querySelector("main button:not(:disabled)") || panel.querySelector("button");
      el2?.focus({ preventScroll: true });
    }
    function map(selected = chapter) {
      close2();
      openChart({ progress, here: chapter, selected, onTravel: launch, onList: chapterList, onClose: reset2 });
    }
    function gates(preferred = 1) {
      const ordered = book.gates.slice().sort((a, b) => Number(b.dir === preferred) - Number(a.dir === preferred));
      dialog2(
        "gates",
        "跨海传送门",
        `${book.name} · ${finished(book)} / ${book.chapters.length} 关`,
        `<p>海域两端设有传送门。${duo2() ? "两个人会一起出发。" : ""}随时可以回来，已答对的题会保留。</p>` + ordered.map((g) => `<section class="at-gate-card">${illustration("gate")}<div><small>${g.dir > 0 ? "下一片海域" : "上一片海域"}</small><h3>${esc2(g.destination.book.name)}</h3><p>${esc2(g.destination.name)}</p><div class="at-row">${cmd("cross:" + g.dir, "穿过传送门", "at-gold")}${cmd("approach:" + g.dir, "前往门边")}</div></div></section>`).join("") + `<div class="at-row">${cmd("map", "打开世界地图")}</div>`,
        "close",
        '[data-at^="cross:"]'
      );
    }
    function cross(g) {
      if (!g) return;
      launch(first(g.destination));
      host2.sound?.("step");
      note2(`已抵达 ${g.destination.book.name} · ${g.destination.badge}`);
      hud.classList.remove("at-arrived");
      requestAnimationFrame(() => hud.classList.add("at-arrived"));
    }
    function approach(g) {
      if (!g) return;
      if (g.ch !== chapter) launch(first(g.ch));
      else close2();
      coast.approach(g);
      coast.render(0);
      labels();
      note2("按互动键穿过传送门");
    }
    function chapterList(c = chapter) {
      mapChapter = c;
      panelBook = c.book;
      dialog2(
        "list",
        c.name,
        `${c.book.name} · ${lit(c)} / ${c.stations.length} 站 · ${c.type}`,
        `<div class="at-info">${illustration(artwork)}<div><b>${passed(c) ? "本章已通关" : "点亮全岛，升起章旗"}</b><p>每站都可独立挑战，离开时保留已答对的题。第一次完成本章额外获得 3 ${site2.unit}。</p></div></div>
      <div class="at-list">${c.stations.map((st) => cmd("land:" + st.id, `<b>${mark(st)}</b><span>${esc2(st.name)}<small>${esc2(st.domain)} · ${count(st)}/${st.questions.length} 题 · 拓展 ${[1, 2].reduce((n, l) => n + st.questions.filter((q) => p.extra["voyage/" + l + "/" + q.id]).length, 0)}/${2 * st.questions.length}${data.learned["topic:" + st.id] && !count(st) ? " · 曾练习" : ""}</small></span><em>定位 ›</em>`, st === focus2 ? "at-chosen" : "")).join("")}</div>
      <div class="at-row">${cmd("land:" + first(c).id, "前往本章", "at-gold")}${cmd("topic:" + first(c).id, passed(c) ? "再练本章" : "继续挑战")}</div>
      <p class="at-source">教材目录改编自肖杨 · cn-math-taxonomy · CC BY-NC 4.0</p>`,
        "mapbook",
        ".at-row button"
      );
    }
    function topic(id) {
      const st = byId.get(id);
      if (!st) return;
      if (!enabled2 || st.ch !== chapter || !actors.some((a) => a.near === st)) launch(st);
      if (!enabled2) return;
      focus2 = st;
      p.last = id;
      coast.refresh(st);
      status();
      persist();
      reading = st;
      dialog2(
        "topic",
        st.name,
        `${book.name} · ${chapter.name} · 第 ${st.number} 站`,
        `<div class="at-info">${illustration(done(st) ? "cup" : "book")}<div><b>${esc2(st.domain)} · ${count(st)} / ${st.questions.length} 题</b><p>${esc2(st.goal)}</p></div></div>
      <ul>${st.skills.map((t) => `<li>${esc2(t)}</li>`).join("")}</ul>
      ${st.needs.length ? `<h3>先修知识</h3><div class="at-row">${st.needs.map((n) => cmd("topic:" + n, esc2(byId.get(n).name))).join("")}</div>` : ""}
      <div class="at-row">${cmd("begin", done(st) ? "再练一次" : `开始挑战 · ${st.questions.length - count(st)} 题`, "at-gold")}${cmd("chapter", "全章站点")}</div><div class="at-row">${cmd("visit:1", "风车工坊 · " + st.questions.length + " 题")}${cmd("visit:3", "星灯书屋 · " + st.questions.length + " 题")}${cmd("visit:5", esc2(chapter.stops[5].label))}${cmd("gallery", galleryName)}</div>`,
        "chapter",
        "[data-at=begin]"
      );
    }
    function begin(lane = 0) {
      const st = reading;
      if (!st) return;
      const set = lane ? practice(st, lane) : st.questions;
      const todo = set.filter((q) => !(lane ? p.extra : p.solved)[q.id]);
      round = { st, lane, items: shuffle(todo.length ? todo : set), practice: !todo.length, index: 0, locked: false, errors: 0, flag: false };
      ask();
    }
    function ask() {
      const r = round, q = r.items[r.index], st = r.st;
      r.locked = false;
      r.opts = shuffle(q.o.map((_, i) => i));
      const img = q.fig ? `<img class="at-figure" alt="题目配图" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(q.fig)}">` : "";
      dialog2(
        "quiz",
        r.lane ? chapter.stops[r.lane === 1 ? 1 : 3].label + " · " + st.name : st.name,
        `${book.name} · ${chapter.badge} · 第 ${r.index + 1} / ${r.items.length} 题`,
        `<div class="at-ask"><h3>${esc2(q.q)}</h3>${img}</div><div class="at-answers">${r.opts.map((idx, i) => cmd("answer:" + i, `<b>${i + 1}</b><span>${esc2(q.o[idx])}</span>`)).join("")}</div>
      <div id="at-feedback" role="status"></div><div class="at-row">${cmd("paper", "手写板")}${host2.say ? cmd("say", "重听") : ""}${cmd("hint", r.lane === 2 ? "翻看原笔记" : "提示")}</div>`,
        "chapter",
        ".at-answers button"
      );
      if (en) speak(q);
    }
    function speak(q) {
      const text = en ? (q.q + " " + q.o.join(". ")).match(/[a-zA-Z][a-zA-Z0-9 .,?!’'-]*/g)?.join(" ") : q.q;
      if (text) host2.say?.(text);
    }
    function answer(i) {
      const r = round;
      if (!r || r.locked || !Number.isInteger(r.opts[i])) return;
      const q = r.items[r.index], ok = r.opts[i] === q.a;
      r.locked = true;
      r.correct = ok;
      lockTime = performance.now() + 220;
      const inputs = panel.querySelectorAll(".at-answers button");
      inputs.forEach((b, k) => {
        b.disabled = true;
        if (r.opts[k] === q.a) b.classList.add("at-right");
        else if (i === k) b.classList.add("at-wrong");
      });
      if (ok) {
        if (r.index === r.items.length - 1) journeyUI.grow();
        if (r.lane) coast.trick();
        if (r.lane && !p.extra[q.id]) {
          p.extra[q.id] = 1;
          if (r.items.every((x) => p.extra[x.id])) earn(data, 1);
          persist();
        }
        const outcome = r.lane ? null : credit(q.id);
        if (outcome?.flag) r.flag = true;
        window.islandPlay.studied("topic:" + r.st.id);
        host2.sound?.("win");
      } else r.errors++;
      const feedback = by2("at-feedback");
      feedback.innerHTML = `<div class="at-explain"><b>${ok ? r.index === r.items.length - 1 ? "过关！+2 成长点" : "答对了！" : "再想一想 · 正确答案是 " + esc2(q.o[q.a])}</b><p>${esc2(q.e)}</p></div>${cmd("continue", ok ? r.index + 1 === r.items.length ? "查看成果" : "下一题 →" : "重试这道题", "at-gold")}`;
      feedback.querySelector("button").focus({ preventScroll: true });
      feedback.scrollIntoView({ block: "nearest" });
    }
    function advance() {
      const r = round;
      if (!r?.locked) return;
      if (!r.correct) return ask();
      if (++r.index < r.items.length) return ask();
      const st = r.st, ch = st.ch;
      round = null;
      if (r.lane) return dialog2(
        "success",
        "训练完成 · +2 成长点",
        st.name,
        '<div class="at-info">' + illustration("star") + "<div>完成 " + r.items.length + " 题 · 重试 " + r.errors + " 次" + (r.practice ? "" : " · +1 " + site2.unit) + '</div></div><div class="at-row">' + cmd(r.lane === 1 ? "visit:3" : "visit:1", r.lane === 1 ? "前往星灯书屋" : "前往风车工坊", "at-gold") + cmd("topic:" + st.id, "回到知识站") + cmd("close", "继续探索") + "</div>"
      );
      const cleared = passed(ch), other = chapters[ch.order + 1], next = cleared ? other && first(other) : first(ch);
      const target = next || st;
      const crossing = target.ch.book !== book;
      const onward = crossing ? cmd("cross:1", "穿过传送门 · " + esc2(target.ch.book.name), "at-gold") : next ? cmd("land:" + target.id, (cleared ? "下一关" : "下一站") + " · " + esc2(target.name), "at-gold") : cmd("map", "世界地图", "at-gold");
      focus2 = cleared ? st : target;
      p.last = target.id;
      persist();
      coast.refresh(focus2);
      status();
      dialog2(
        "success",
        (cleared ? "章旗已升起！" : "知识站已点亮") + " · +2 成长点",
        `${ch.book.name} · ${ch.name}`,
        `<div class="at-info">${illustration(cleared ? "cup" : "star")}<div><b>${esc2(st.name)}</b><p>${count(st)} / ${st.questions.length} 题 · 本章 ${lit(ch)}/${ch.stations.length} 站${r.flag ? ` · 章旗奖励 +3 ${site2.unit}` : ""}</p></div></div>
      ${next ? `<p>${cleared ? "下一关" : "下一站"} · ${esc2(target.ch.book.name)}　${esc2(target.ch.name)}</p>` : "<p>已到达最后一座岛。打开世界地图可以回顾其他章节。</p>"}
      <div class="at-row">${onward}${cmd("close", "继续探索")}${cmd("topic:" + st.id, "重练")}</div>`,
        "chapter",
        ".at-gold"
      );
    }
    function action(key) {
      if (!enabled2 || tablet.active || window.islandPlay?.active) return;
      const [op, arg] = key.split(":");
      if (!panel.open && hud.contains(document.activeElement)) document.activeElement.blur();
      if (op === "view") return survey(!surveying);
      if (surveying) survey(false);
      if (journeyUI.action(op, arg)) return;
      if (op === "explore") explore();
      else if (op === "visit") visit(+arg);
      else if (op === "gallery") gallery();
      else if (op === "play") {
        close2();
        host2.activities()[+arg].run();
        hud.hidden = busy();
      } else if (op === "drill") begin(+arg);
      else if (op === "map") map();
      else if (op === "mapbook") map(mapChapter);
      else if (op === "chapter") chapterList();
      else if (op === "pick") chapterList(panelBook.chapters[+arg]);
      else if (op === "gates") gates(Number(arg) || 1);
      else if (op === "cross" || op === "approach") {
        const g = book.gates.find((g2) => g2.dir === Number(arg));
        if (op === "cross") cross(g);
        else approach(g);
      } else if (op === "land") launch(byId.get(arg));
      else if (op === "locate") launch(focus2);
      else if (op === "topic") topic(arg);
      else if (op === "close") close2();
      else if (op === "begin") begin();
      else if (op === "answer") answer(+arg);
      else if (op === "continue") advance();
      else if (op === "recall") recall();
      else if (op === "interact") interact(+arg);
      else if (op === "paper") tablet.write();
      else if (op === "say" && round) speak(round.items[round.index]);
      else if (op === "hint" && round && !round.locked) by2("at-feedback").textContent = round.lane === 2 ? round.items[round.index].e : round.st.goal;
      else if (op === "club") window.islandPlay.open();
    }
    for (const root of [panel, hud]) root.addEventListener("click", (e) => {
      const button = e.target.closest("[data-at]");
      if (chart || !button || button.disabled) return;
      action(button.dataset.at);
    });
    function back() {
      if (["arena", "skills", "universes"].includes(screen2)) close2();
      else if (screen2 === "list") map(mapChapter);
      else if (screen2 === "gates" || screen2 === "explore") close2();
      else if (screen2) chapterList();
      else map();
    }
    panel.addEventListener("cancel", (e) => {
      e.preventDefault();
      back();
    });
    function navigate(direction) {
      const buttons = [...panel.querySelectorAll("button:not(:disabled)")].filter((b) => b.getClientRects().length);
      if (!buttons.length) return;
      const navIndex = (buttons.indexOf(document.activeElement) + direction + buttons.length) % buttons.length;
      buttons[navIndex].focus({ preventScroll: true });
      buttons[navIndex].scrollIntoView({ block: "nearest" });
    }
    function handlePads(pads2, dt) {
      if (!enabled2 || busy() || window.islandPlay?.active || tablet.active) return false;
      padAxes = [];
      const tap = (k) => pads2.some((x) => x.tap(k)) && !pads2.some((x) => x.wasDown(k));
      if (surveying) {
        if (tap(1) || tap(10) || tap(0)) survey(false);
        else if (tap(9) || tap(5)) {
          survey(false);
          map();
        }
        return true;
      }
      if (!panel.open && tap(10)) {
        survey(true);
        return true;
      }
      if (tap(1)) {
        back();
        return true;
      }
      if (tap(8)) {
        if (ready()) window.islandPlay.open();
        return true;
      }
      if (tap(9)) {
        map();
        return true;
      }
      if (panel.open) {
        if (performance.now() < lockTime) return true;
        if (tap(0) && panel.contains(document.activeElement)) {
          document.activeElement.click();
          return true;
        }
        const stick = pads2.find((p2) => Math.max(Math.abs(p2.x), Math.abs(p2.y)) > 0.48);
        const dir = stick ? Math.sign(Math.abs(stick.x) > Math.abs(stick.y) ? stick.x : stick.y) : 0;
        if (dir && (dir !== lastStick || performance.now() > hold)) {
          navigate(dir);
          hold = performance.now() + (dir === lastStick ? 155 : 350);
        }
        lastStick = dir;
        return true;
      }
      if (tap(4)) {
        chapterList();
        return true;
      }
      if (tap(5)) {
        map();
        return true;
      }
      if (tap(3) && duo2()) {
        recall();
        return true;
      }
      if (tap(6)) {
        gates();
        return true;
      }
      if (tap(11)) trick();
      for (const pad of pads2) {
        if (pad.tap(2)) {
          interact(pad.id);
          if (panel.open) break;
        }
        if (pad.tap(0)) coast.jump(pad.id);
        if (pad.rx || pad.ry) coast.look(pad.rx * dt * 360, pad.ry * dt * 342);
        padAxes[pad.id] = pad;
      }
      return true;
    }
    window.addEventListener("keydown", (e) => {
      if (busy() || tablet.active || window.islandPlay?.active || e.altKey || e.ctrlKey || e.metaKey) return;
      if (!enabled2) {
        if (e.code === "KeyJ" && !e.repeat && host2.ready()) enterSaved();
        return;
      }
      const k = e.code;
      e.stopImmediatePropagation();
      if (panel.open) {
        if (k === "Escape") {
          e.preventDefault();
          if (!e.repeat) back();
          return;
        }
        if (e.target.closest?.("select,input") || k === "Tab") return;
        if (k.startsWith("Arrow")) {
          e.preventDefault();
          navigate(["ArrowLeft", "ArrowUp"].includes(k) ? -1 : 1);
          return;
        }
        if (e.repeat || performance.now() < lockTime) {
          e.preventDefault();
          return;
        }
        if (round && /^Digit[1-9]$/.test(k)) answer(+k.at(-1) - 1);
        else if (k === "KeyM") map();
        else if (k === "KeyE") document.activeElement?.click();
        return;
      }
      if (k === "Tab") return;
      if ((k === "Enter" || k === "Space") && e.target.closest?.("#at-hud button") && e.target.matches(":focus-visible")) return;
      e.preventDefault();
      if (e.repeat) return;
      if (k === "KeyV") {
        survey(!surveying);
        return;
      }
      if (surveying) {
        survey(false);
        if (k === "KeyM") map();
        return;
      }
      if (k === "KeyU") journeyUI.portals();
      else if (k === "KeyK") action("skills");
      else if (k === "KeyF") visit(7);
      else if (k === "Escape" || k === "KeyM") map();
      else if (k === "KeyP") gates();
      else if (k === "KeyB") chapterList();
      else if (k === "KeyG") window.islandPlay.open();
      else if (k === "KeyZ") trick();
      else if (k === "KeyR" && duo2()) recall();
      else if (k === "Space") coast.jump(0);
      else if (k === "Slash" && duo2()) coast.jump(1);
      else if (k === "KeyE" || k === "Enter") interact(duo2() && k === "Enter" ? 1 : 0);
      else keys.add(k);
    }, true);
    window.addEventListener("keyup", (e) => keys.delete(e.code), true);
    window.addEventListener("blur", () => {
      if (enabled2) reset2();
    });
    window.addEventListener("resize", () => {
      overviewWidth = 0;
      if (enabled2) reset2();
    });
    document.addEventListener("visibilitychange", () => {
      overviewWidth = 0;
      if (enabled2) reset2();
    });
    canvas.addEventListener("pointerdown", (e) => {
      if (!ready() || tablet.touch) return;
      e.stopImmediatePropagation();
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
      }
    }, true);
    canvas.addEventListener("pointermove", (e) => {
      if (!ready() || tablet.touch || e.pointerId !== drag?.id) return;
      e.stopImmediatePropagation();
      coast.look(e.clientX - drag.x, e.clientY - drag.y);
      drag.x = e.clientX;
      drag.y = e.clientY;
    }, true);
    for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(k, (e) => {
      if (e.pointerId === drag?.id) drag = null;
    }, true);
    canvas.addEventListener("wheel", (e) => {
      if (!ready()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      coast.zoom(Math.exp(e.deltaY * 1e-3));
    }, { capture: true, passive: false });
    return { get active() {
      return enabled2;
    }, get question() {
      return round?.items[round.index]?.q;
    }, grow: journeyUI.grow, ready, start: start2, enter: enterSaved, frame: frame2, reset: reset2, link: link2, topic, credit, handlePads, trick };
  }

  // play.css
  var play_default = ":host{display:block;width:100%;min-width:0;text-align:left;letter-spacing:normal;touch-action:pan-y;color-scheme:light;--ink:#123449;--sea:#096d71;--mist:#e3f3ee;--paper:#fffefa;--gold:#ffca54;--muted:#496676;--p1:#155eb6;--p2:#b0451c;--line:#cbdfdf;--base:system-ui,'PingFang SC','Microsoft YaHei',sans-serif;--heading:'Fredoka','ZCOOL KuaiLe','PingFang SC',sans-serif}\n*{box-sizing:border-box}button{font:inherit;cursor:pointer;touch-action:manipulation;color:inherit;border:0;background:none;padding:0;border-radius:10px;position:relative}button:disabled{cursor:default;opacity:.52}button:focus-visible{outline:3px solid var(--sea);outline-offset:3px}button:hover:not(:disabled){filter:brightness(.96)}button:active:not(:disabled){transform:translateY(1px)}\n.ip-shell{background:var(--paper);font:15px/1.55 var(--base);color:var(--ink);border:3px solid var(--ink);border-radius:22px;overflow:hidden;isolation:isolate;user-select:none;-webkit-user-select:none}\n.ip-shell.chinese{--ink:#302e28;--sea:#17614e;--mist:#ebefe1;--line:#d8cdb7;--paper:#fffbf1;--gold:#f2c572;--heading:'Ma Shan Zheng','Kaiti SC',serif}\n.ip-shell.english{--ink:#0c3541;--sea:#086e6d;--mist:#def4ee;--paper:#fbf9f0;--gold:#ffc845}\n.ip-body{max-height:calc(94vh - 6px);max-height:calc(94dvh - 6px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scroll-padding:76px 12px 20px;scrollbar-width:thin}\nh2,h3,h4,p{margin:0}h2,h3{font:700 clamp(21px,3vw,29px)/1.32 var(--heading);overflow-wrap:anywhere}.chinese :is(h2,h3){font-weight:400}h3{font-size:21px;margin-block:12px 7px}p{color:var(--muted);line-height:1.7;margin-top:5px}small{font-size:13px;color:var(--muted)}.sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}\n.ip-flex,.ip-row,.ip-bar,.ip-heading,.ip-bank,.ip-level-dots,.ip-story,.ip-result,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ip-row{justify-content:center;gap:8px}.ip-heading{justify-content:space-between;margin-bottom:18px}.ip-bar{padding:12px 20px;gap:12px;background:var(--ink);color:white;position:sticky;top:0;z-index:8;flex-wrap:nowrap}.ip-brand{font:700 clamp(18px,3vw,24px)/1.3 var(--heading);letter-spacing:.02em}.ip-spacer{flex:1}.ip-bar>svg{width:40px;height:38px}.ip-close{width:36px;height:36px;font-size:23px;line-height:1;border:1px solid #ffffff50;flex:none}.ip-bank{gap:6px;font-size:14px;white-space:nowrap;flex-wrap:nowrap}.ip-bank svg{width:28px;height:28px}.ip-bank b{font-size:20px;color:var(--gold)}\nnav{padding:10px 21px;gap:8px;justify-content:flex-start;border-bottom:1px solid var(--line)}nav button{padding:8px 18px;font-weight:700}nav .ip-selected{background:var(--ink);color:var(--paper)}.ip-new:after{content:'';position:absolute;right:4px;top:4px;width:8px;height:8px;background:#e95c39;border:1px solid white;border-radius:50%}\nmain{padding:20px 24px 22px;background:var(--paper);min-width:0;overflow-wrap:anywhere}.ip-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:14px 0}.ip-tilegame{background:white;border:1.5px solid var(--line);text-align:left;border-radius:16px;padding:14px 14px 14px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 3px var(--line);transition:border-color .16s,transform .16s}.ip-tilegame:hover:not(:disabled){border-color:var(--sea);transform:translateY(-2px)}.ip-desc{display:grid;gap:4px;min-width:0;flex:1}.ip-desc b{font-size:17px;line-height:1.25}.ip-desc small{line-height:1.5}.ip-kicker{font-size:12px;color:var(--sea);font-weight:750}.ip-cover,.ip-portrait,.ip-medal{display:grid;place-items:center;border-radius:50%;background:#def3ec;flex:none}.ip-cover{width:clamp(54px,7.3vw,80px);aspect-ratio:1}.ip-cover svg{height:auto;width:83%}.ip-tilegame:nth-child(3n+2) .ip-cover{background:#ffedcf}.ip-tilegame:nth-child(3n) .ip-cover{background:#e2f0ff}.ip-recommended{background:linear-gradient(135deg,#eafaf5,#fffefa);border-color:var(--sea)}.ip-level-dots{gap:4px;color:var(--muted);font-size:12px}.ip-level-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.ip-level-dots i.lit{background:#f4b02c;border:1px solid #dc9217}.ip-level-dots i:last-child{margin-right:4px}.ip-progress{font:600 14px var(--base);color:var(--sea);vertical-align:middle;white-space:nowrap}.ip-btn,.ip-tile{border:1.5px solid var(--line);background:white;color:var(--ink);border-radius:11px;padding:9px 13px;font-weight:650;line-height:1.4;min-height:42px;box-shadow:0 2px var(--line);min-width:0;overflow-wrap:anywhere}.ip-btn:not(:disabled):hover,.ip-tile:hover{border-color:var(--sea)}.ip-primary,.ip-tile.on{background:var(--gold);border-color:var(--ink);box-shadow:0 3px var(--ink)}.ip-active,.ip-tile.ok{background:var(--mist);color:var(--sea);border-color:var(--sea);opacity:1!important}.ip-bar .ip-btn{background:#ffffff14;color:white;border:1px solid #ffffff57;box-shadow:none;min-height:34px;padding:5px 11px}\n.ip-play{display:grid;grid-template-columns:minmax(0,2.3fr) minmax(242px,1fr);align-items:start;gap:20px}.ip-panel{display:grid;gap:14px;min-width:0}.ip-task{font-size:16px;line-height:1.65;font-weight:650;white-space:pre-line}.ip-roles>span{display:inline-flex;gap:5px;align-items:center;font-weight:650;font-size:13px}.ip-pill{display:inline-flex;align-items:center;justify-content:center;font:700 12px/1.45 var(--base);border-radius:6px;padding:1px 6px;vertical-align:middle;white-space:nowrap;flex:none}.ip-b1{background:var(--p1);color:white}.ip-b2{background:var(--p2);color:white}.ip-actions,.ip-builders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ip-actions:empty{display:none}.ip-actions .ip-btn{padding:9px 7px;min-height:46px}.ip-actions .wide{grid-column:1/-1}.ip-feedback,.ip-flash{background:var(--mist);padding:11px 13px;border-radius:12px;font-size:14px;line-height:1.65;color:var(--ink);white-space:pre-line}.ip-flash{margin-bottom:13px;font-weight:650}.ip-warn{background:#ffe8cb;color:#732d0b;padding:9px 16px}.ip-extras{gap:7px}.ip-extras .ip-btn{font-size:13px;flex:1;min-width:55px;padding:7px 5px;min-height:36px}.ip-board{width:100%;min-width:0;display:grid;align-items:center;position:relative;align-self:center;container-type:inline-size}.ip-board svg{max-width:100%;height:auto}.ip-scene{position:relative;width:100%;min-width:0;display:block;overflow:hidden;background:var(--mist);color:var(--ink);padding:clamp(10px,2vw,20px);border-radius:16px;text-align:center}.ip-note{font-size:14px;line-height:1.6;color:var(--muted)}.ip-complete{pointer-events:none;margin:20px auto 0;max-width:630px}.ip-result,.ip-story{padding:clamp(16px,3vw,28px);background:var(--mist);border-radius:18px;gap:20px;flex-wrap:nowrap}.ip-story>div,.ip-result>div{flex:1;min-width:0}.ip-medal{max-width:105px;background:#fff8cb;aspect-ratio:1;animation:pop .38s ease}.ip-medal svg,.ip-portrait svg{width:85%;height:auto}.ip-story>svg{max-width:24%;height:auto}.ip-results{justify-content:center;margin:20px 0 4px}\n.ip-companion{background:var(--mist);border-radius:16px;text-align:center;padding:20px 10px}.ip-companion .ip-flex{justify-content:center}.ip-portrait{margin:auto;background:var(--paper);width:108px;height:108px}.ip-village{border-radius:18px;padding:0 5% 2%;background:linear-gradient(#94dcee 0%,#f6f7d9 30%,#58c7d1 30%,#2489a8 100%);text-align:center;overflow:hidden}.ip-sky{display:flex;align-items:center;justify-content:space-between;padding-left:4%;height:clamp(55px,12cqw,90px);font-size:clamp(13px,3cqw,19px);font-weight:800}.ip-sky svg{width:14%}.ip-lot{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-radius:14% / 17%;border:7px solid #ffde93;overflow:hidden;background:#9ed879;box-shadow:0 7px #b77c50,0 15px #9aede869}.ip-cell{display:grid;place-items:center;width:100%;min-width:0;aspect-ratio:1.35;border:1px dashed #4a995683;color:#27614395;border-radius:0;font-size:20px}.ip-cell.shore{background:#ffe2a5}.ip-cell:hover{background:#fff5b1}.ip-cell svg{height:100%;width:100%;position:absolute;inset:0;filter:drop-shadow(1px 3px 1px #14384b42)}.ip-shore{font-size:13px;color:white;padding:17px 0 3px}.ip-builders .ip-btn{font-size:14px;display:flex;align-items:center;justify-content:center;gap:4px;padding:6px}.ip-builders .ip-btn svg{width:34px;height:34px;flex:none}.ip-builders small{display:block;font-size:12px;font-weight:500}\n.ip-chart{background:#76d3dd;position:relative}.ip-archipelago{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:2px solid var(--ink);border-radius:12px;overflow:hidden;margin-bottom:9px}.ip-sea-cell{position:relative;display:flex;align-items:center;justify-content:center;border:1px dashed #20778b77;background:#a5e2e3;aspect-ratio:1.3}.ip-sea-cell small{position:absolute;left:3px;top:0;font:700 11px/1.4 var(--base)}.ip-sea-cell svg{position:absolute;max-width:75%;height:85%;top:11%;left:13%}.ip-goal1{box-shadow:inset 0 0 0 4px var(--p1);background:#bbdaff}.ip-goal2{box-shadow:inset 0 0 0 4px var(--p2);background:#ffcc9b}.ip-boat{z-index:1;color:white;border:2px solid white;border-radius:50%;padding:4px;font-size:clamp(11px,3cqw,17px);box-shadow:0 2px var(--ink)}.ip-label-1,.ip-label-2{background:var(--paper);border-radius:12px;padding:4px 11px;font-size:14px}.ip-label-1{color:var(--p1)}.ip-label-2{color:var(--p2)}.ip-market{margin-bottom:15px}\n.ip-footnote,footer{font-size:13px;color:var(--muted);line-height:1.75}footer{border-top:1px solid var(--line);background:var(--paper);padding:12px 22px}footer span{display:inline-block}.ip-body [data-p1],.ip-body [data-p2]{outline:3px solid var(--p1)!important;outline-offset:1px}.ip-body [data-p2]{outline-color:var(--p2)!important}.ip-body [data-p1][data-p2]{outline-color:var(--p1)!important;box-shadow:inset 0 0 0 3px var(--p2)!important}.ip-body .ip-cell:is([data-p1],[data-p2]){outline-offset:-4px}\n.ip-market{padding:10px 16px;border-radius:16px;background:#173d52;gap:12px}.ip-market svg{width:65px;height:65px}.ip-market button:disabled{opacity:.76}\n.ip-diorama{display:block;width:min(100%,840px);height:auto;max-height:58vh;object-fit:contain;border-radius:18px;margin:auto;background:#82d9e4}\n.ip-board [data-act]{cursor:pointer;touch-action:manipulation}.ip-board [data-act][disabled]{cursor:default}\n@keyframes pop{from{opacity:.4;transform:scale(.66) rotate(-15deg)}to{opacity:1;transform:none}}\n@media(max-width:900px){.ip-grid{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:15px}.ip-play{gap:14px;grid-template-columns:minmax(0,1.7fr) minmax(218px,1fr)}.ip-panel{gap:10px}.ip-brand{font-size:19px}.ip-task{font-size:15px}.ip-bar{padding:10px 14px}.ip-portrait{width:76px;height:76px}.ip-tilegame{padding:12px}}\n@media(max-width:700px){.ip-play{display:flex;flex-direction:column;gap:12px}.ip-panel{width:100%}.ip-board{align-self:auto}.ip-bar{padding:9px;gap:6px}.ip-bank{font-size:12px;gap:3px}.ip-bank b{font-size:16px}.ip-bank svg,.ip-bar>svg{width:22px;height:22px}.ip-brand{font-size:16px}.ip-btn{font-size:14px}.ip-heading{margin-bottom:11px;gap:8px}.ip-heading h2{font-size:21px}.ip-heading p{font-size:14px}.ip-levels .ip-btn{min-height:34px;padding:6px 9px;font-size:13px}main{padding:12px}.ip-grid{gap:11px}.ip-extras .ip-btn{min-height:39px}.ip-tilegame{gap:10px}.ip-actions .ip-btn{min-height:42px}.ip-builders{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ip-builders .ip-btn{font-size:12px;flex-wrap:wrap}.ip-builders .ip-btn svg{width:26px;height:26px}.ip-desc b{font-size:16px}.ip-desc small{font-size:12px}nav{gap:3px;padding:9px 8px}nav button{padding:8px 3px;flex:1;font-size:14px;white-space:nowrap}nav button:first-child{flex:1.32}.ip-level-dots{font-size:11px}.ip-results{gap:7px;margin-top:12px}.ip-result{gap:10px;padding:14px}.ip-medal{max-width:58px}footer{padding:10px 12px;font-size:12px}.ip-story{gap:8px}.ip-story p,.ip-result p{font-size:14px}}\n@media(max-width:545px){.ip-grid{grid-template-columns:minmax(0,1fr)}.ip-cover{width:64px}.ip-tilegame{padding:10px}.ip-companion{display:grid;grid-template-columns:72px 1fr;align-items:center;gap:9px;text-align:left;padding:12px}.ip-companion .ip-flex{justify-content:flex-start}.ip-companion h3{margin:0}.ip-portrait{grid-row:span 2;width:68px;height:68px}.ip-companion .ip-btn{padding:7px 9px}.ip-sea-cell small{font-size:9px}.ip-boat{padding:3px}.ip-label-1,.ip-label-2{font-size:12px}}\n@media(max-width:380px){.ip-bar>svg,.ip-bank svg{display:none}.ip-brand{font-size:14px}.ip-bar .ip-btn{font-size:12px;padding-inline:7px}.ip-actions .ip-btn{font-size:13px}.ip-scene{padding:9px}.ip-pill{font-size:11px;padding:1px 4px}}\n.tablet :is(nav button,.ip-btn,.ip-close,.ip-extras .ip-btn,.ip-levels .ip-btn){min-height:44px;min-width:44px;touch-action:manipulation}\n.tablet .ip-actions .ip-btn{min-height:53px}.tablet .ip-roles{gap:12px}.tablet .ip-pill{font-size:14px;min-height:23px}\n@media(orientation:portrait) and (min-width:701px){.tablet .ip-play{display:flex;flex-direction:column}.tablet .ip-board,.tablet .ip-panel{width:100%;max-width:650px;align-self:center}.tablet .ip-actions,.tablet .ip-builders{grid-template-columns:repeat(3,minmax(0,1fr))}.tablet .ip-play{gap:14px}.tablet .ip-panel{gap:12px}.tablet .ip-flex.ip-roles{justify-content:center}.tablet .ip-board .ip-scene>svg{max-height:39vh}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n";

  // home.js
  function preview(host2, lot, angle, canvas, site3) {
    const T7 = window.THREE, renderer = host2.renderer();
    const scene = new T7.Scene(), camera = new T7.OrthographicCamera(-8, 8, 5.79, -5.79, 0.1, 90);
    scene.background = new T7.Color(8575460);
    camera.position.set(Math.sin(angle) * 14, 12, Math.cos(angle) * 14);
    camera.lookAt(0, 0, 0);
    const modern = !!T7.SRGBColorSpace;
    const sun = new T7.DirectionalLight(16773590, modern ? 1.69 : 0.57);
    sun.position.set(5, 12, 7);
    scene.add(sun, new T7.HemisphereLight(16054783, 11771040, modern ? 1.72 : 0.61));
    const materials2 = /* @__PURE__ */ new Map();
    const shapes = { box: new T7.BoxGeometry(), ball: new T7.SphereGeometry(0.5, 12, 10), cylinder: new T7.CylinderGeometry(0.5, 0.5, 1, 12), roof: new T7.ConeGeometry(0.72, 1, 4), spire: new T7.ConeGeometry(0.5, 1, 8) };
    const cream4 = 16772031, wood5 = 9592892, blue3 = 2255244, teal = 1472873, red5 = 14902596, gold7 = 16762190, leaf2 = 4426582;
    function put(type, col, x, y, z, w, h, d, parent = scene) {
      if (!materials2.has(col)) materials2.set(col, new T7.MeshLambertMaterial({ color: col }));
      const mesh = new T7.Mesh(shapes[type], materials2.get(col));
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
      const g = new T7.Group();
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
          box(cream4, 0, 0.6, 0, 1.44, 1.2, 1.32);
          roof(kind === "hut" ? teal : site3 === "chinese" ? 2641761 : red5, 1.65, 1.77, 0.96);
          box(wood5, 0, 0.43, 0.68, 0.4, 0.8, 0.1);
          orb(gold7, 0.12, 0.42, 0.76, 0.07);
          box(wood5, 0, 0.125, 0, 1.51, 0.17, 1.37);
          box(cream4, 0, 0.091, 0.762, 0.62, 0.16, 0.31);
          box(teal, 0, 0.936, 0.735, 0.63, 0.107, 0.295);
          for (const s of [-1, 1]) {
            box(blue3, s * 0.475, 0.65, 0.675, 0.26, 0.36, 0.06);
            box(blue3, s * 0.73, 0.61, 0, 0.05, 0.43, 0.5);
            box(cream4, s * 0.475, 0.65, 0.712, 0.034, 0.358, 0.021);
            box(wood5, s * 0.475, 0.452, 0.704, 0.349, 0.048, 0.126);
            box(cream4, s * 0.759, 0.61, 0, 0.025, 0.43, 0.046);
            box(cream4, s * 0.76, 0.61, 0, 0.025, 0.049, 0.49);
            box(site3 === "chinese" ? red5 : wood5, s * 0.694, 0.621, 0.65, 0.081, 1.149, 0.075);
          }
          if (kind === "hut") orb(gold7, 0, 1.35, 0.72, 0.19);
          else box(wood5, 0.42, 1.78, -0.37, 0.28, 0.65, 0.28);
          break;
        }
        case "tree":
          stick(wood5, 0, 0.65, 0, 0.25, 1.3);
          orb(leaf2, 0, 1.35, 0, 1.43);
          orb(8833351, 0.2, 1.82, 0.16, 0.99);
          for (let j = 0; j < 7; j++) orb(red5, 0.64 * Math.sin(j * 2.4), 1.2 + j * 0.08, 0.64 * Math.cos(j * 2.4), 0.23);
          break;
        case "garden":
          box(wood5, 0, 0.14, 0, 1.57, 0.22, 1.35);
          for (let j = 0; j < 6; j++) {
            const a = (j % 3 - 1) * 0.47, b = Math.floor(j / 3) * 0.6 - 0.3, h = 0.6 + 0.14 * (j % 2);
            stick(teal, a, h / 2, b, 0.055, h);
            const bloom2 = wildflowers([red5, 16748175, cream4][j % 3]);
            bloom2.position.set(a, h, b);
            bloom2.scale.setScalar(1.3);
            g.add(bloom2);
          }
          break;
        case "chair":
          for (const i of [-1, 1]) {
            box(wood5, i * 0.6, 0.29, 0, 0.12, 0.56, 0.64);
            box(wood5, i * 0.6, 0.56, -0.3, 0.1, 0.9, 0.1);
          }
          box(12088130, 0, 0.55, 0, 1.65, 0.14, 0.7);
          box(14916442, 0, 0.95, -0.3, 1.65, 0.3, 0.13);
          break;
        case "pond":
          put("ball", blue3, 0, 0.08, 0, 1.72, 0.22, 1.45, g);
          put("ball", 4441295, 0.05, 0.15, 0, 1.5, 0.14, 1.2, g);
          for (let j = 0; j < 8; j++) orb(9346195, 0.81 * Math.sin(j * 0.785), 0.13, 0.65 * Math.cos(j * 0.785), 0.27);
          orb(16748926, 0.3, 0.22, 0.1, 0.22);
          break;
        case "dock":
          for (let j = 0; j < 6; j++) box(j % 2 ? wood5 : 13469264, 0, 0.17, j * 0.37 - 0.85, 1.36, 0.16, 0.33);
          for (const i of [-1, 1]) for (const j of [-1, 1]) stick(wood5, i * 0.62, 0.26, j * 0.91, 0.18, 1.12);
          break;
        case "lamp":
          stick(wood5, 0, 0.9, 0, 0.11, 1.8);
          orb(16751684, 0, 1.6, 0, 0.8);
          stick(gold7, 0, 1.6, 0, 0.81, 0.1);
          roof(red5, 2.04, 0.85, 0.4);
          break;
        case "cup":
          box(wood5, 0, 0.18, 0, 1, 0.36, 0.85);
          stick(gold7, 0, 0.59, 0, 0.19, 0.52);
          orb(gold7, 0, 1, 0, 0.94);
          for (const i of [-1, 1]) orb(gold7, i * 0.48, 1.13, 0, 0.35);
          break;
        case "beacon":
          if (site3 === "chinese") {
            for (let j = 0; j < 3; j++) {
              const w = 1.5 - j * 0.26;
              box(red5, 0, 0.5 + j * 0.8, 0, w, 0.9, w);
              box(cream4, 0, 0.53 + j * 0.8, w / 2, 0.45, 0.43, 0.04);
              roof(teal, 1 + j * 0.8, w + 0.44, 0.7);
            }
            orb(gold7, 0, 3, 0, 0.35);
          } else if (site3 === "english") {
            box(cream4, 0, 0.5, 0, 1.8, 1, 1.4);
            box(blue3, 0, 0.59, 0.72, 1.55, 0.45, 0.04);
            stick(cream4, 0, 1.57, 0, 0.42, 1.15);
            stick(blue3, 0, 2.02, 0, 1.28, 0.52);
            stick(gold7, 0, 2.34, 0, 1.42, 0.14);
            stick(red5, 0, 2.59, 0, 0.08, 0.55);
            orb(red5, 0, 2.94, 0, 0.19);
          } else {
            for (let j = 0; j < 4; j++) stick(j % 2 ? red5 : cream4, 0, 0.28 + j * 0.55, 0, 1.24 - 0.13 * j, 0.56);
            stick(blue3, 0, 2.24, 0, 1.22, 0.16);
            stick(gold7, 0, 2.62, 0, 0.76, 0.62);
            roof(red5, 3.12, 1.01, 0.48);
          }
          break;
      }
    }
    const target = new T7.WebGLRenderTarget(canvas.width, canvas.height);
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
    const T7 = window.THREE, buddies = [], textures = /* @__PURE__ */ new Map();
    let post, radar, visit = "", current = null, lastTime = 0, duration = 0, nearby = false, lastStep = null, travel = 0, trickTime = 0;
    function trick() {
      if (!host2.players().some((_, i) => state.pets[i] != null)) return host2.toast("打开伙伴页，选一位伙伴跟随你。");
      trickTime = 1;
      host2.sound?.("step");
    }
    function sprite(size) {
      const obj = new T7.Sprite(new T7.SpriteMaterial({ transparent: true, depthWrite: false }));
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
        const img = new Image(), texture = new T7.Texture(img);
        if (T7.SRGBColorSpace) texture.colorSpace = T7.SRGBColorSpace;
        else texture.encoding = T7.sRGBEncoding;
        texture.minFilter = T7.LinearFilter;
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
          const point2 = host2.spot(p);
          if (point2) {
            current = { id: ids[Math.floor(Math.random() * ids.length)], ...point2 };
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
    const atlas = window.chapterAtlas = createAtlas(host2, data);
    const canOpen = () => atlas?.active ? atlas.ready() : host2.ready();
    const panel = document.createElement("dialog");
    panel.id = "ip-dialog";
    panel.setAttribute("aria-label", site2.title);
    panel.style.cssText = "position:fixed;inset:0;border:0;margin:auto;padding:0;overflow:hidden;color-scheme:light;background:transparent;width:min(1090px,96vw);max-width:96vw;max-height:94vh;max-height:94dvh;box-shadow:0 18px 65px #00182f4d;border-radius:22px;touch-action:pan-y;";
    const shell = document.createElement("div");
    panel.append(shell);
    document.body.append(panel);
    const root = shell.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${play_default}</style><div class="ip-shell ${"chinese"}"><div class="ip-body"></div></div>`;
    const $3 = (s) => root.querySelector(s), $$ = (s) => Array.from(root.querySelectorAll(s));
    const body2 = $3(".ip-body");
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
      if (panel.open || window.islandTablet.active || !canOpen()) return;
      if (atlas?.active) atlas.reset();
      else host2.pause(true);
      stop();
      world.hide();
      tab = 0;
      round = null;
      duel = false;
      banner = "";
      architect = 1;
      viewHome = false;
      $3(".ip-shell").classList.toggle("tablet", window.islandTablet.enabled);
      panel.showModal();
      locker();
      if (Number.isInteger(target?.event)) showEvent(target.event);
      else if (target && all.has(target)) start2(target, firstLevel(target));
      else if (world.near) showEvent(world.near.id);
      else render();
    }
    function leave() {
      if (!panel.open) return;
      stop();
      round = null;
      banner = "";
      panel.close();
      if (atlas?.active) atlas.reset();
      else host2.pause(false);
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
      const places2 = Array.from({ length: 20 }, (_, i) => {
        const item = data.lot[i];
        return command("cell:" + i, `<span class="sr">第 ${Math.floor(i / 5) + 1} 行第 ${i % 5 + 1} 格，${item ? materials[item].name : "空地"}</span>${item ? illustration(item) : '<span aria-hidden="true">＋</span>'}`, "ip-cell" + (i >= 15 ? " shore" : ""));
      }).join("");
      return `<div class="ip-heading"><div><h2>海边的家</h2><p>选好建材，再点空地建造。替换或收起都会全额退回材料。码头放在海边。</p></div>${command("preview", "查看 3D 家园", "ip-btn ip-primary")}</div>
    <div class="ip-play"><div class="ip-board"><div class="ip-village"><div class="ip-sky"><span>${site2.title} · ${Object.keys(data.lot).length} / 20</span>${illustration("ship")}</div><div class="ip-lot">${places2}</div><div class="ip-shore">﹏　﹏　海 岸　﹏　﹏</div></div></div>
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
        $3(".ip-flash").after(row);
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
      atlas?.grow(1);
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
      <p>${first ? `1P ${first} 步 · 2P ` : ""}${r.moves} 步${switching ? "" : " · +1 成长点"} · 本轮提示 ${r.hints} 次${switching ? "" : r.bonus ? ` · 首次奖励 +${r.bonus} ${site2.unit}` : " · 已记录，首通材料已领取"}</p>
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
          if (atlas?.active) atlas.topic(id);
          else host2.study(id);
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
        if (atlas?.active) atlas.trick();
        else world.trick();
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
      if (window.islandTablet.enabled) $3("footer").innerHTML = (duo2() ? `${tag(1)} 蓝队　${tag(2)} 橙队　` : "") + "轻点场景或操作键，向上滑动查看更多。点右上角 × 回到岛上。";
      const canvas = $3(".ip-diorama");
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
    function highlight(cmd2) {
      for (const attr of ["data-p1", "data-p2"]) for (const b of $$(`[${attr}]`)) b.removeAttribute(attr);
      for (let i = 0; i < teamCount(); i++) {
        if (round?.contest && !round.done && i !== (round.options.first ? 1 : 0)) continue;
        const items = playable(i + 1), focus2 = items.find((b) => cmd2 ? b.dataset.cmd === cmd2 : idOf(b) === cursors[i]) || choose(items);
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
        if (atlas?.active || !host2.ready()) return false;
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
