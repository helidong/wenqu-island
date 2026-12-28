/* Island Play · generated from the shared island-play modules. Edit minigames.js for local activities. */
(() => {
  // play.css
  var play_default = ":host{display:block;width:100%;min-width:0;text-align:left;letter-spacing:normal;touch-action:pan-y;color-scheme:light;--ink:#123449;--sea:#096d71;--mist:#e3f3ee;--paper:#fffefa;--gold:#ffca54;--muted:#496676;--p1:#155eb6;--p2:#b0451c;--line:#cbdfdf;--base:system-ui,'PingFang SC','Microsoft YaHei',sans-serif;--heading:'Fredoka','ZCOOL KuaiLe','PingFang SC',sans-serif}\n*{box-sizing:border-box}button{font:inherit;cursor:pointer;touch-action:manipulation;color:inherit;border:0;background:none;padding:0;border-radius:10px;position:relative}button:disabled{cursor:default;opacity:.52}button:focus-visible{outline:3px solid var(--sea);outline-offset:3px}button:hover:not(:disabled){filter:brightness(.96)}button:active:not(:disabled){transform:translateY(1px)}\n.ip-shell{background:var(--paper);font:15px/1.55 var(--base);color:var(--ink);border:3px solid var(--ink);border-radius:22px;overflow:hidden;isolation:isolate;user-select:none;-webkit-user-select:none}\n.ip-shell.chinese{--ink:#302e28;--sea:#17614e;--mist:#ebefe1;--line:#d8cdb7;--paper:#fffbf1;--gold:#f2c572;--heading:'Ma Shan Zheng','Kaiti SC',serif}\n.ip-shell.english{--ink:#0c3541;--sea:#086e6d;--mist:#def4ee;--paper:#fbf9f0;--gold:#ffc845}\n.ip-body{max-height:calc(94vh - 6px);max-height:calc(94dvh - 6px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;scroll-padding:76px 12px 20px;scrollbar-width:thin}\nh2,h3,h4,p{margin:0}h2,h3{font:700 clamp(21px,3vw,29px)/1.32 var(--heading);overflow-wrap:anywhere}.chinese :is(h2,h3){font-weight:400}h3{font-size:21px;margin-block:12px 7px}p{color:var(--muted);line-height:1.7;margin-top:5px}small{font-size:13px;color:var(--muted)}.sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}\n.ip-flex,.ip-row,.ip-bar,.ip-heading,.ip-bank,.ip-level-dots,.ip-story,.ip-result,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ip-row{justify-content:center;gap:8px}.ip-heading{justify-content:space-between;margin-bottom:18px}.ip-bar{padding:12px 20px;gap:12px;background:var(--ink);color:white;position:sticky;top:0;z-index:8;flex-wrap:nowrap}.ip-brand{font:700 clamp(18px,3vw,24px)/1.3 var(--heading);letter-spacing:.02em}.ip-spacer{flex:1}.ip-bar>svg{width:40px;height:38px}.ip-close{width:36px;height:36px;font-size:23px;line-height:1;border:1px solid #ffffff50;flex:none}.ip-bank{gap:6px;font-size:14px;white-space:nowrap;flex-wrap:nowrap}.ip-bank svg{width:28px;height:28px}.ip-bank b{font-size:20px;color:var(--gold)}\nnav{padding:10px 21px;gap:8px;justify-content:flex-start;border-bottom:1px solid var(--line)}nav button{padding:8px 18px;font-weight:700}nav .ip-selected{background:var(--ink);color:var(--paper)}.ip-new:after{content:'';position:absolute;right:4px;top:4px;width:8px;height:8px;background:#e95c39;border:1px solid white;border-radius:50%}\nmain{padding:20px 24px 22px;background:var(--paper);min-width:0;overflow-wrap:anywhere}.ip-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:14px 0}.ip-tilegame{background:white;border:1.5px solid var(--line);text-align:left;border-radius:16px;padding:14px 14px 14px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 3px var(--line);transition:border-color .16s,transform .16s}.ip-tilegame:hover:not(:disabled){border-color:var(--sea);transform:translateY(-2px)}.ip-desc{display:grid;gap:4px;min-width:0;flex:1}.ip-desc b{font-size:17px;line-height:1.25}.ip-desc small{line-height:1.5}.ip-kicker{font-size:12px;color:var(--sea);font-weight:750}.ip-cover,.ip-portrait,.ip-medal{display:grid;place-items:center;border-radius:50%;background:#def3ec;flex:none}.ip-cover{width:clamp(54px,7.3vw,80px);aspect-ratio:1}.ip-cover svg{height:auto;width:83%}.ip-tilegame:nth-child(3n+2) .ip-cover{background:#ffedcf}.ip-tilegame:nth-child(3n) .ip-cover{background:#e2f0ff}.ip-recommended{background:linear-gradient(135deg,#eafaf5,#fffefa);border-color:var(--sea)}.ip-level-dots{gap:4px;color:var(--muted);font-size:12px}.ip-level-dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.ip-level-dots i.lit{background:#f4b02c;border:1px solid #dc9217}.ip-level-dots i:last-child{margin-right:4px}.ip-progress{font:600 14px var(--base);color:var(--sea);vertical-align:middle;white-space:nowrap}.ip-btn,.ip-tile{border:1.5px solid var(--line);background:white;color:var(--ink);border-radius:11px;padding:9px 13px;font-weight:650;line-height:1.4;min-height:42px;box-shadow:0 2px var(--line);min-width:0;overflow-wrap:anywhere}.ip-btn:not(:disabled):hover,.ip-tile:hover{border-color:var(--sea)}.ip-primary,.ip-tile.on{background:var(--gold);border-color:var(--ink);box-shadow:0 3px var(--ink)}.ip-active,.ip-tile.ok{background:var(--mist);color:var(--sea);border-color:var(--sea);opacity:1!important}.ip-bar .ip-btn{background:#ffffff14;color:white;border:1px solid #ffffff57;box-shadow:none;min-height:34px;padding:5px 11px}\n.ip-play{display:grid;grid-template-columns:minmax(0,2.3fr) minmax(242px,1fr);align-items:start;gap:20px}.ip-panel{display:grid;gap:14px;min-width:0}.ip-task{font-size:16px;line-height:1.65;font-weight:650;white-space:pre-line}.ip-roles>span{display:inline-flex;gap:5px;align-items:center;font-weight:650;font-size:13px}.ip-pill{display:inline-flex;align-items:center;justify-content:center;font:700 12px/1.45 var(--base);border-radius:6px;padding:1px 6px;vertical-align:middle;white-space:nowrap;flex:none}.ip-b1{background:var(--p1);color:white}.ip-b2{background:var(--p2);color:white}.ip-actions,.ip-builders{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ip-actions:empty{display:none}.ip-actions .ip-btn{padding:9px 7px;min-height:46px}.ip-actions .wide{grid-column:1/-1}.ip-feedback,.ip-flash{background:var(--mist);padding:11px 13px;border-radius:12px;font-size:14px;line-height:1.65;color:var(--ink);white-space:pre-line}.ip-flash{margin-bottom:13px;font-weight:650}.ip-warn{background:#ffe8cb;color:#732d0b;padding:9px 16px}.ip-extras{gap:7px}.ip-extras .ip-btn{font-size:13px;flex:1;min-width:55px;padding:7px 5px;min-height:36px}.ip-board{width:100%;min-width:0;display:grid;align-items:center;position:relative;align-self:center;container-type:inline-size}.ip-board svg{max-width:100%;height:auto}.ip-scene{position:relative;width:100%;min-width:0;display:block;overflow:hidden;background:var(--mist);color:var(--ink);padding:clamp(10px,2vw,20px);border-radius:16px;text-align:center}.ip-note{font-size:14px;line-height:1.6;color:var(--muted)}.ip-complete{pointer-events:none;margin:20px auto 0;max-width:630px}.ip-result,.ip-story{padding:clamp(16px,3vw,28px);background:var(--mist);border-radius:18px;gap:20px;flex-wrap:nowrap}.ip-story>div,.ip-result>div{flex:1;min-width:0}.ip-medal{max-width:105px;background:#fff8cb;aspect-ratio:1;animation:pop .38s ease}.ip-medal svg,.ip-portrait svg{width:85%;height:auto}.ip-story>svg{max-width:24%;height:auto}.ip-results{justify-content:center;margin:20px 0 4px}\n.ip-companion{background:var(--mist);border-radius:16px;text-align:center;padding:20px 10px}.ip-companion .ip-flex{justify-content:center}.ip-portrait{margin:auto;background:var(--paper);width:108px;height:108px}.ip-village{border-radius:18px;padding:0 5% 2%;background:linear-gradient(#94dcee 0%,#f6f7d9 30%,#58c7d1 30%,#2489a8 100%);text-align:center;overflow:hidden}.ip-sky{display:flex;align-items:center;justify-content:space-between;padding-left:4%;height:clamp(55px,12cqw,90px);font-size:clamp(13px,3cqw,19px);font-weight:800}.ip-sky svg{width:14%}.ip-lot{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border-radius:14% / 17%;border:7px solid #ffde93;overflow:hidden;background:#9ed879;box-shadow:0 7px #b77c50,0 15px #9aede869}.ip-cell{display:grid;place-items:center;width:100%;min-width:0;aspect-ratio:1.35;border:1px dashed #4a995683;color:#27614395;border-radius:0;font-size:20px}.ip-cell.shore{background:#ffe2a5}.ip-cell:hover{background:#fff5b1}.ip-cell svg{height:100%;width:100%;position:absolute;inset:0;filter:drop-shadow(1px 3px 1px #14384b42)}.ip-shore{font-size:13px;color:white;padding:17px 0 3px}.ip-builders .ip-btn{font-size:14px;display:flex;align-items:center;justify-content:center;gap:4px;padding:6px}.ip-builders .ip-btn svg{width:34px;height:34px;flex:none}.ip-builders small{display:block;font-size:12px;font-weight:500}\n.ip-chart{background:#76d3dd;position:relative}.ip-archipelago{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:2px solid var(--ink);border-radius:12px;overflow:hidden;margin-bottom:9px}.ip-sea-cell{position:relative;display:flex;align-items:center;justify-content:center;border:1px dashed #20778b77;background:#a5e2e3;aspect-ratio:1.3}.ip-sea-cell small{position:absolute;left:3px;top:0;font:700 11px/1.4 var(--base)}.ip-sea-cell svg{position:absolute;max-width:75%;height:85%;top:11%;left:13%}.ip-goal1{box-shadow:inset 0 0 0 4px var(--p1);background:#bbdaff}.ip-goal2{box-shadow:inset 0 0 0 4px var(--p2);background:#ffcc9b}.ip-boat{z-index:1;color:white;border:2px solid white;border-radius:50%;padding:4px;font-size:clamp(11px,3cqw,17px);box-shadow:0 2px var(--ink)}.ip-label-1,.ip-label-2{background:var(--paper);border-radius:12px;padding:4px 11px;font-size:14px}.ip-label-1{color:var(--p1)}.ip-label-2{color:var(--p2)}.ip-market{margin-bottom:15px}\n.ip-footnote,footer{font-size:13px;color:var(--muted);line-height:1.75}footer{border-top:1px solid var(--line);background:var(--paper);padding:12px 22px}footer span{display:inline-block}.ip-body [data-p1],.ip-body [data-p2]{outline:3px solid var(--p1)!important;outline-offset:1px}.ip-body [data-p2]{outline-color:var(--p2)!important}.ip-body [data-p1][data-p2]{outline-color:var(--p1)!important;box-shadow:inset 0 0 0 3px var(--p2)!important}.ip-body .ip-cell:is([data-p1],[data-p2]){outline-offset:-4px}\n.ip-market{padding:10px 16px;border-radius:16px;background:#173d52;gap:12px}.ip-market svg{width:65px;height:65px}.ip-market button:disabled{opacity:.76}\n.ip-diorama{display:block;width:min(100%,840px);height:auto;max-height:58vh;object-fit:contain;border-radius:18px;margin:auto;background:#82d9e4}\n.ip-board [data-act]{cursor:pointer;touch-action:manipulation}.ip-board [data-act][disabled]{cursor:default}\n@keyframes pop{from{opacity:.4;transform:scale(.66) rotate(-15deg)}to{opacity:1;transform:none}}\n@media(max-width:900px){.ip-grid{grid-template-columns:repeat(2,minmax(0,1fr))}main{padding:15px}.ip-play{gap:14px;grid-template-columns:minmax(0,1.7fr) minmax(218px,1fr)}.ip-panel{gap:10px}.ip-brand{font-size:19px}.ip-task{font-size:15px}.ip-bar{padding:10px 14px}.ip-portrait{width:76px;height:76px}.ip-tilegame{padding:12px}}\n@media(max-width:700px){.ip-play{display:flex;flex-direction:column;gap:12px}.ip-panel{width:100%}.ip-board{align-self:auto}.ip-bar{padding:9px;gap:6px}.ip-bank{font-size:12px;gap:3px}.ip-bank b{font-size:16px}.ip-bank svg,.ip-bar>svg{width:22px;height:22px}.ip-brand{font-size:16px}.ip-btn{font-size:14px}.ip-heading{margin-bottom:11px;gap:8px}.ip-heading h2{font-size:21px}.ip-heading p{font-size:14px}.ip-levels .ip-btn{min-height:34px;padding:6px 9px;font-size:13px}main{padding:12px}.ip-grid{gap:11px}.ip-extras .ip-btn{min-height:39px}.ip-tilegame{gap:10px}.ip-actions .ip-btn{min-height:42px}.ip-builders{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ip-builders .ip-btn{font-size:12px;flex-wrap:wrap}.ip-builders .ip-btn svg{width:26px;height:26px}.ip-desc b{font-size:16px}.ip-desc small{font-size:12px}nav{gap:3px;padding:9px 8px}nav button{padding:8px 3px;flex:1;font-size:14px;white-space:nowrap}nav button:first-child{flex:1.32}.ip-level-dots{font-size:11px}.ip-results{gap:7px;margin-top:12px}.ip-result{gap:10px;padding:14px}.ip-medal{max-width:58px}footer{padding:10px 12px;font-size:12px}.ip-story{gap:8px}.ip-story p,.ip-result p{font-size:14px}}\n@media(max-width:545px){.ip-grid{grid-template-columns:minmax(0,1fr)}.ip-cover{width:64px}.ip-tilegame{padding:10px}.ip-companion{display:grid;grid-template-columns:72px 1fr;align-items:center;gap:9px;text-align:left;padding:12px}.ip-companion .ip-flex{justify-content:flex-start}.ip-companion h3{margin:0}.ip-portrait{grid-row:span 2;width:68px;height:68px}.ip-companion .ip-btn{padding:7px 9px}.ip-sea-cell small{font-size:9px}.ip-boat{padding:3px}.ip-label-1,.ip-label-2{font-size:12px}}\n@media(max-width:380px){.ip-bar>svg,.ip-bank svg{display:none}.ip-brand{font-size:14px}.ip-bar .ip-btn{font-size:12px;padding-inline:7px}.ip-actions .ip-btn{font-size:13px}.ip-scene{padding:9px}.ip-pill{font-size:11px;padding:1px 4px}}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n";

  // home.js
  function preview(host, lot, angle, canvas, site2) {
    const T = window.THREE, renderer = host.renderer();
    const scene = new T.Scene(), camera = new T.OrthographicCamera(-7.4, 7.4, 5.35, -5.35, 0.1, 90);
    scene.background = new T.Color(8575460);
    camera.position.set(Math.sin(angle) * 14, 12, Math.cos(angle) * 14);
    camera.lookAt(0, 0, 0);
    const sun = new T.DirectionalLight(16773839, 1.3);
    sun.position.set(5, 12, 7);
    scene.add(sun, new T.HemisphereLight(16776436, 9486028, 1.9));
    const materials2 = /* @__PURE__ */ new Map();
    const shapes = { box: new T.BoxGeometry(), ball: new T.SphereGeometry(0.5, 12, 10), cylinder: new T.CylinderGeometry(0.5, 0.5, 1, 12), roof: new T.ConeGeometry(0.72, 1, 4), spire: new T.ConeGeometry(0.5, 1, 8) };
    const cream = 16772031, wood2 = 9592892, blue2 = 2255244, teal = 1472873, red2 = 14902596, gold2 = 16762190, leaf = 4426582;
    function put(type, col, x, y, z, w, h, d, parent = scene) {
      if (!materials2.has(col)) materials2.set(col, new T.MeshLambertMaterial({ color: col }));
      const mesh = new T.Mesh(shapes[type], materials2.get(col));
      mesh.position.set(x, y, z);
      mesh.scale.set(w, h, d);
      parent.add(mesh);
      return mesh;
    }
    put("ball", 11333350, 0, -0.55, 0, 14, 0.28, 11.4);
    put("box", 15977345, 0, -0.39, 0, 10.5, 0.65, 8.3);
    put("box", 9817705, 0, -0.08, -0.86, 10.2, 0.18, 6.25);
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12;
      put("box", i % 3 ? 14286838 : 5816015, Math.cos(a) * 7.6, -0.26, Math.sin(a) * 6, 0.48, 0.035, 0.08).rotation.y = 0.3;
    }
    for (let n = 0; n < 20; n++) {
      const x = (n % 5 - 2) * 2, z = (Math.floor(n / 5) - 1.5) * 2;
      const g = new T.Group();
      g.position.set(x, n >= 15 ? -0.055 : 0, z);
      scene.add(g);
      const box = (col, x2, y, z2, w, h, d) => put("box", col, x2, y, z2, w, h, d, g);
      const orb = (col, x2, y, z2, size) => put("ball", col, x2, y, z2, size, size, size, g);
      const stick = (col, x2, y, z2, w, h) => put("cylinder", col, x2, y, z2, w, h, w, g);
      const roof = (col, y, w, h) => {
        put("roof", col, 0, y, 0, w, h, w, g).rotation.y = Math.PI / 4;
      };
      const kind = lot[n];
      if (!kind) {
        orb(n >= 15 ? 16769696 : 7781209, 0.3, 0, 0.24, 0.19);
        continue;
      }
      put("ball", n >= 15 ? 14265957 : 7711829, -0.1, 0.025, -0.07, 1.72, 0.075, 1.55, g);
      switch (kind) {
        case "house":
        case "hut": {
          if (kind === "hut") g.scale.setScalar(0.72);
          box(cream, 0, 0.6, 0, 1.44, 1.2, 1.32);
          roof(kind === "hut" ? teal : red2, 1.65, 1.77, 0.96);
          box(wood2, 0, 0.43, 0.68, 0.4, 0.8, 0.1);
          orb(gold2, 0.12, 0.42, 0.76, 0.07);
          for (const s of [-1, 1]) {
            box(blue2, s * 0.475, 0.65, 0.675, 0.26, 0.36, 0.06);
            box(blue2, s * 0.73, 0.61, 0, 0.05, 0.43, 0.5);
          }
          if (kind === "hut") orb(gold2, 0, 1.35, 0.72, 0.19);
          else box(wood2, 0.42, 1.78, -0.37, 0.28, 0.65, 0.28);
          break;
        }
        case "tree":
          stick(wood2, 0, 0.65, 0, 0.25, 1.3);
          orb(leaf, 0, 1.35, 0, 1.43);
          orb(8833351, 0.2, 1.82, 0.16, 0.99);
          for (let j = 0; j < 7; j++) orb(red2, 0.64 * Math.sin(j * 2.4), 1.2 + j * 0.08, 0.64 * Math.cos(j * 2.4), 0.23);
          break;
        case "garden":
          box(wood2, 0, 0.14, 0, 1.57, 0.22, 1.35);
          for (let j = 0; j < 6; j++) {
            const a = (j % 3 - 1) * 0.47, b = Math.floor(j / 3) * 0.6 - 0.3, h = 0.6 + 0.14 * (j % 2);
            stick(teal, a, h / 2, b, 0.055, h);
            orb([red2, gold2, cream][j % 3], a, h, b, 0.38);
            orb(gold2, a, h + 0.15, b, 0.16);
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
          stick(gold2, 0, 1.6, 0, 0.81, 0.1);
          roof(red2, 2.04, 0.85, 0.4);
          break;
        case "cup":
          box(wood2, 0, 0.18, 0, 1, 0.36, 0.85);
          stick(gold2, 0, 0.59, 0, 0.19, 0.52);
          orb(gold2, 0, 1, 0, 0.94);
          for (const i of [-1, 1]) orb(gold2, i * 0.48, 1.13, 0, 0.35);
          break;
        case "beacon":
          if (site2 === "chinese") {
            for (let j = 0; j < 3; j++) {
              const w = 1.5 - j * 0.26;
              box(red2, 0, 0.5 + j * 0.8, 0, w, 0.9, w);
              box(cream, 0, 0.53 + j * 0.8, w / 2, 0.45, 0.43, 0.04);
              roof(teal, 1 + j * 0.8, w + 0.44, 0.7);
            }
            orb(gold2, 0, 3, 0, 0.35);
          } else if (site2 === "english") {
            box(cream, 0, 0.5, 0, 1.8, 1, 1.4);
            box(blue2, 0, 0.59, 0.72, 1.55, 0.45, 0.04);
            stick(cream, 0, 1.57, 0, 0.42, 1.15);
            stick(blue2, 0, 2.02, 0, 1.28, 0.52);
            stick(gold2, 0, 2.34, 0, 1.42, 0.14);
            stick(red2, 0, 2.59, 0, 0.08, 0.55);
            orb(red2, 0, 2.94, 0, 0.19);
          } else {
            for (let j = 0; j < 4; j++) stick(j % 2 ? red2 : cream, 0, 0.28 + j * 0.55, 0, 1.24 - 0.13 * j, 0.56);
            stick(blue2, 0, 2.24, 0, 1.22, 0.16);
            stick(gold2, 0, 2.62, 0, 0.76, 0.62);
            roof(red2, 3.12, 1.01, 0.48);
          }
          break;
      }
    }
    const target = new T.WebGLRenderTarget(canvas.width, canvas.height);
    const prev = renderer.getRenderTarget(), px = new Uint8Array(canvas.width * canvas.height * 4);
    try {
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.readRenderTargetPixels(target, 0, 0, canvas.width, canvas.height, px);
      const ctx = canvas.getContext("2d"), image = ctx.createImageData(canvas.width, canvas.height);
      for (let y = 0; y < canvas.height; y++) {
        const start = (canvas.height - 1 - y) * canvas.width * 4;
        image.data.set(px.subarray(start, start + canvas.width * 4), y * canvas.width * 4);
      }
      if (T.SRGBColorSpace) {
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
  var ink = "#173d52";
  var gold = "#ffca54";
  var paper = "#fff6dc";
  var red = "#ef6849";
  var green = "#68cc97";
  var blue = "#6bbaef";
  var wood = "#ba7247";
  var path = (d, f = "none", s = ink, w = 3) => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"/>`;
  var dot = (x, y, r, f, s = ink, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  var rect = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${ink}" stroke-width="3"/>`;
  var group = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  var star = (x, y, r, f = gold) => group(x, y, r / 22, path("M0 -22L7 -8 22 -6 11 5 14 21 0 14 -14 21 -11 5 -22 -6 -7 -8Z", f));
  var wave = path("M5 78q10 -9 22 0t22 0t22 0t22 0", "#50bdcc", ink, 3);
  var sail = path("M49 17V64M44 25L13 58H44ZM55 31L84 58H55Z", paper) + path("M49 17L70 22 49 27Z", red) + path("M10 64H90L78 79H24Z", red) + wave;
  var envelope = rect(11, 26, 78, 51, 7, paper) + path("M14 30L50 57 86 30M14 72L39 49M86 72L61 49") + dot(50, 54, 9, red);
  function building(roof, wall = paper) {
    return rect(20, 40, 60, 44, 2, wall) + path("M10 45L49 13 90 45Z", roof) + rect(43, 56, 15, 28, 2, wood) + rect(26, 54, 10, 11, 2, blue) + rect(64, 54, 10, 11, 2, blue);
  }
  var tower = path("M34 79L41 27H59L67 79Z", paper) + path("M39 40H61L63 52H37Z", red) + rect(35, 16, 30, 14, 3, gold) + path("M28 16L50 4 72 16Z", red) + rect(44, 64, 12, 16, 3, ink) + wave;
  function tree(x, y) {
    return group(x, y, 0.86, rect(43, 50, 14, 35, 4, wood) + dot(33, 44, 18, green) + dot(67, 44, 18, green) + dot(50, 27, 22, "#a7db75") + dot(42, 27, 5, red) + dot(65, 46, 5, red));
  }
  function bloom(x, y, r) {
    return group(x, y, r / 16, path("M0 3V37L15 23L0 28 -13 22") + dot(-9, 0, 7, paper) + dot(9, 0, 7, paper) + dot(0, -9, 7, paper) + dot(0, 9, 7, paper) + dot(0, 0, 6, gold));
  }
  function pet(type) {
    const eyes = dot(38, 52, 3, ink, ink, 1) + dot(62, 52, 3, ink, ink, 1);
    const smile = path("M45 63Q50 68 55 63");
    if (type === "fox") return path("M18 48L14 11 40 29Q50 25 60 29L86 11 82 48Q94 65 50 84Q6 65 18 48Z", "#f89745") + path("M19 55Q38 52 50 67Q62 52 81 55Q76 69 50 82Q24 69 19 55Z", paper, paper) + eyes + dot(50, 65, 4, ink);
    if (type === "panda") return dot(23, 26, 15, ink) + dot(77, 26, 15, ink) + dot(50, 51, 34, "#fff9e2") + dot(35, 49, 10, ink) + dot(65, 49, 10, ink) + dot(37, 46, 3, paper, paper) + dot(63, 46, 3, paper, paper) + smile;
    if (type === "crane") return path("M68 69Q22 91 11 55Q33 65 48 61L44 30Q44 10 65 17L69 33 58 38Z", paper) + dot(54, 18, 8, red) + dot(59, 29, 2, ink) + path("M68 29L93 36 68 38Z", gold) + path("M51 76L47 92M62 74L70 88M15 58L41 65 32 76Z", ink);
    if (type === "qilin") return path("M29 34L20 7 36 20 39 9 45 32M71 34L80 7 64 20 61 9 55 32", gold) + dot(50, 53, 33, "#61caa2") + rect(30, 59, 40, 22, 11, paper) + eyes + smile + star(50, 32, 10);
    if (type === "dolphin") return path("M12 58Q2 22 55 26Q68 30 82 56L90 67 73 66Q65 87 38 78Q18 73 12 58Z", blue) + path("M21 65Q51 54 76 65Q56 90 25 70Z", paper, paper) + path("M37 25Q38 10 57 9L52 25M22 61L7 74Q20 80 35 68", blue) + dot(60, 46, 4, ink) + path("M67 61Q74 65 79 61");
    if (type === "parrot") return path("M28 64L18 91 47 77", blue) + dot(50, 48, 33, red) + dot(63, 45, 17, paper) + dot(64, 44, 4, ink) + path("M77 45Q98 48 84 65L72 60Z", gold) + path("M40 48Q12 43 11 78Q43 82 40 48Z", green);
    if (type === "owl") return path("M18 47L16 13 32 24Q50 17 68 24L84 13 82 49Q84 83 50 85Q16 82 18 47Z", wood) + dot(34, 45, 16, paper) + dot(66, 45, 16, paper) + dot(36, 44, 6, ink) + dot(64, 44, 6, ink) + path("M43 57L57 57 50 67Z", gold) + path("M39 70L50 76 61 70", paper);
    if (type === "star") return star(50, 49, 40) + eyes + smile;
    return dot(50, 50, 31, blue) + path("M24 42Q4 26 6 48L22 60M76 42Q96 26 94 48L78 60", paper) + path("M32 40H68M40 40V61M60 40V61Q60 68 67 61", "none", ink, 5) + star(64, 15, 11);
  }
  var marks = {
    ship: sail,
    mail: envelope,
    beacon: tower,
    light: tower,
    wheel: dot(50, 52, 37, red) + path("M50 52V15A37 37 0 0 1 87 52ZM50 52V89A37 37 0 0 1 13 52Z", blue) + dot(50, 52, 8, gold) + path("M39 5H61L50 24Z", gold),
    crate: rect(12, 28, 76, 58, 6, wood) + path("M12 29L26 15H90L88 29Z", "#f8cd86") + rect(43, 29, 14, 26, 2, gold) + path("M23 66H44M23 75H39", "none", paper, 4),
    tree: tree(7, 10),
    garden: bloom(27, 48, 14) + bloom(68, 47, 13) + bloom(48, 32, 20),
    house: building(red),
    hut: building("#26a599", "#f8d398") + dot(50, 31, 6, paper),
    dock: path("M20 37H78L90 77H10Z", wood) + path("M18 48H82M14 61H85M20 31V83M80 31V83") + wave,
    chair: rect(14, 23, 72, 32, 6, wood) + rect(9, 55, 82, 12, 4, "#ffc378") + path("M22 67V82M76 67V82M17 40H83"),
    pond: path("M8 56Q12 36 34 38T68 32Q97 34 89 58T51 77Q4 79 8 56Z", blue) + dot(60, 46, 12, green) + dot(35, 51, 9, green) + bloom(65, 33, 8),
    bridge: rect(12, 18, 11, 62, 5, wood) + rect(77, 18, 11, 62, 5, wood) + path("M18 26Q50 56 82 26M18 63Q50 83 82 63") + Array.from({ length: 6 }, (_, i) => rect(8 + i * 14, 40 + Math.sin(i * Math.PI / 5) * 10, 14, 14, 3, "#ffa847")).join("") + wave,
    fish: path("M65 46L91 29 85 53 92 73 65 62Z", "#e88c35") + path("M8 55Q35 9 74 53Q38 98 8 55Z", gold) + dot(27, 50, 4, ink) + path("M42 34Q32 54 42 72M53 52L66 48 60 59Z", red) + dot(17, 26, 6, blue) + dot(29, 13, 4, paper),
    blocks: rect(11, 49, 37, 36, 4, blue) + rect(50, 49, 37, 36, 4, red) + rect(31, 12, 37, 36, 4, gold) + star(50, 30, 10, paper),
    scale: path("M49 13V77M22 82H78M10 31L90 20M21 30L7 60H35L21 30M78 22L64 52H92L78 22", paper) + dot(49, 26, 7, gold) + path("M6 60Q21 85 36 60ZM63 52Q78 77 93 52Z", red),
    snow: path("M6 80L37 15 56 51 69 24 95 80Z", blue) + path("M24 42L37 15 51 42 36 35ZM58 47L69 24 81 47 69 40Z", paper) + star(81, 13, 7),
    cut: path("M13 14H84V85L13 14Z", gold) + path("M8 29L64 85H8Z", green) + path("M12 19L77 86"),
    ball: dot(50, 50, 37, "#f68941") + path("M21 28L80 72M26 78L73 22M15 50Q50 51 53 14M47 86Q45 50 86 52"),
    chest: rect(11, 27, 78, 56, 9, wood) + rect(9, 39, 82, 13, 3, gold) + rect(41, 42, 18, 22, 3, gold) + dot(50, 52, 3, ink) + star(68, 18, 11),
    stamp: rect(20, 11, 60, 78, 7, "#ed7559") + rect(28, 20, 44, 60, 3, paper) + path("M48 29V34M35 42V35H65V42M40 47H58L50 54V70H45M35 57H64", "none", "#a23523", 4),
    tiles: rect(12, 20, 38, 62, 5, paper) + rect(50, 20, 38, 62, 5, paper) + path("M18 42H43M30 30V71M18 62L30 43 43 62M57 42H81M69 30V71M56 64L69 43 82 64", "none", "#126c62", 4),
    stage: rect(10, 17, 80, 65, 5, paper) + path("M11 19H43Q42 41 25 50Q32 59 35 81H11ZM89 19H57Q58 41 75 50Q68 59 65 81H89Z", red) + star(50, 53, 12),
    hill: dot(68, 27, 17, red) + path("M6 81L46 15 81 81Z", green) + path("M34 81L72 36 95 81Z", "#248f86") + wave,
    bow: path("M23 10Q91 50 23 90L44 50Z", paper) + path("M23 10Q91 50 23 90", "none", wood, 7) + path("M17 50H91M75 39L91 50 75 61M18 41L31 50 18 59", "none", red, 5),
    pagoda: rect(28, 27, 44, 58, 4, red) + path("M50 5L89 33H11ZM27 45L9 59H91L73 45Z", green) + rect(40, 64, 20, 21, 4, gold),
    brush: path("M25 60L71 9 86 22 35 71Z", wood) + path("M24 58Q9 59 10 91Q44 81 40 71Z", ink) + path("M27 53L45 68", "none", gold, 7) + path("M45 85H86", "none", red, 6),
    lens: dot(39, 38, 29, "#b6e9e9", ink, 6) + path("M61 61L85 85", "none", ink, 14) + path("M61 61L85 85", "none", wood, 7) + star(40, 37, 14),
    book: path("M50 29Q36 17 9 20V75Q33 70 50 83Q67 70 91 75V20Q64 17 50 29Z", paper) + path("M50 29V83M19 37L37 41M19 49L37 53M61 41L79 37M61 53L79 49"),
    cafe: path("M12 37H74Q77 85 42 85Q8 85 12 37Z", red) + path("M75 42Q104 49 71 68M33 27Q23 18 35 9M51 27Q40 19 51 9") + star(42, 57, 11, paper),
    run: path("M14 34L43 42Q50 60 82 54L94 74H27Q9 61 14 34Z", blue) + path("M22 65H90M10 21L33 28M4 36H8M45 49L34 57M57 54L46 62") + star(72, 26, 12),
    cart: path("M6 17H20L36 71H81M25 33H93L81 62H35Z", gold) + dot(42, 81, 7, ink) + dot(78, 81, 7, ink) + path("M47 38V58M65 38V58"),
    paw: dot(20, 43, 10, wood) + dot(40, 25, 10, wood) + dot(63, 25, 10, wood) + dot(82, 45, 10, wood) + path("M23 74Q20 66 36 50Q48 36 60 48L78 67Q88 89 62 82Q48 76 37 82Q26 84 23 74Z", gold),
    plane: path("M35 47L9 27 20 19 55 33 77 13Q94 4 88 24L68 46 79 80 70 89 51 62 31 78 29 92 18 83 8 73 22 68Z", paper) + path("M57 30L69 43M36 49L50 62", "none", blue, 6),
    sprout: path("M50 77V44Q9 53 10 13Q46 9 50 44Q58 15 89 18Q85 53 50 48", green) + path("M10 84Q50 56 90 84Z", wood),
    map: path("M9 29L35 17 63 28 90 17V74L63 85 35 74 9 85Z", paper) + path("M35 17V74M63 28V85M18 61Q41 19 74 48") + path("M69 42L83 56M83 42L69 56", "none", red, 5),
    bottle: path("M56 10L79 24 69 39 75 54 50 88 12 63 35 30 48 29Z", "#94e1dc") + path("M49 28L70 41M57 12L78 25", "none", wood, 5) + star(46, 58, 14),
    cup: path("M18 27H8Q8 55 32 51M82 27H92Q92 55 68 51M50 59V82M29 84H71", "none", ink, 5) + path("M19 15H81Q79 64 50 64Q21 64 19 15Z", gold) + star(50, 37, 13, paper),
    lamp: rect(32, 13, 36, 71, 5, gold) + dot(50, 48, 32, red) + path("M50 15Q13 49 50 81Q85 49 50 15M50 84V96", "none", gold, 4),
    gate: path("M10 85V36Q50 -11 90 36V85Z", green) + path("M28 85V45Q50 19 72 45V85Z", ink) + star(50, 57, 16)
  };
  function illustration(name, hat = 0) {
    if (name === "beacon") name = true ? "pagoda" : false ? "plane" : "light";
    const topper = hat === 1 ? star(76, 21, 13) : hat === 2 ? path("M24 24L19 3 40 14 50 2 62 14 80 3 74 24Z", gold) : hat === 3 ? path("M80 4A18 18 0 1 0 95 29Q70 33 80 4Z", gold) + star(90, 13, 6, paper) : "";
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
  var site = sites["chinese"];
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
    ["beacon", site.prize, 0]
  ];
  var materials = Object.fromEntries(objects.map(([id, name, cost]) => [id, { name, cost }]));
  var visitedKey = (id, n) => `${id}:${n}`;
  function progressOf(save) {
    const p = save.islandClub || {};
    return save.islandClub = {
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
  function recordRace(p, id, level, steps) {
    const key = visitedKey(id, level);
    return steps.map((n, i) => p.personal[i][key] = Math.min(p.personal[i][key] || Infinity, n));
  }
  function win(p, id, level, steps) {
    const key = visitedKey(id, level), old = p.best[key];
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
    if (p.wood + delta < 0) return `还差 ${-p.wood - delta} ${site.unit}。首次过关可获得材料。`;
    p.wood += delta;
    if (tool === "erase") delete p.lot[index];
    else p.lot[index] = tool;
    return tool === "erase" ? `已收起${materials[old].name}，材料全部退回。` : `${materials[tool].name}建好了！${old ? "原建筑材料已退回。" : ""}`;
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
  function voyage(map, duo) {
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
      goal: data.intro + (!duo ? " 单人可分别指挥两船。" : ""),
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
    return { id: "sea" + k, name: ["瓶中的坐标", "小岛救援", "修复栈道", "双生石门", "星光洞窟"][k], area: "奇遇海图", create: (_, duo) => voyage(k, duo) };
  }
  function expeditionWorld(host, state, notify) {
    const T = window.THREE, buddies = [], textures = /* @__PURE__ */ new Map();
    let post, radar, visit = "", current = null, lastTime = 0, duration = 0, nearby = false, lastStep = null, travel = 0, trickTime = 0;
    function trick() {
      if (!host.players().some((_, i) => state.pets[i] != null)) return host.toast("打开伙伴页，选一位伙伴跟随你。");
      trickTime = 1;
      host.sound?.("step");
    }
    function sprite(size) {
      const obj = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false }));
      obj.scale.set(size, size, 1);
      obj.visible = false;
      host.scene().add(obj);
      return obj;
    }
    function picture(obj, type, hat = 0) {
      const id = type + hat;
      if (obj.name === id) return;
      obj.name = id;
      if (!textures.has(id)) {
        const img = new Image(), texture = new T.Texture(img);
        if (T.SRGBColorSpace) texture.colorSpace = T.SRGBColorSpace;
        else texture.encoding = T.sRGBEncoding;
        texture.minFilter = T.LinearFilter;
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
      if (!host.ready()) {
        hide();
        return;
      }
      const crew = host.players(), p = crew[0];
      if (!p) return;
      lastTime += dt;
      duration += dt;
      trickTime = Math.max(0, trickTime - dt * 0.8);
      for (let i = 0; i < crew.length; i++) {
        const pet2 = state.pets[i], pos = crew[i];
        if (pet2 == null || !site.pets[pet2]) {
          if (buddies[i]) buddies[i].visible = false;
          continue;
        }
        const obj = buddies[i] || (buddies[i] = sprite(1.12));
        picture(obj, site.pets[pet2], state.hat);
        const yaw = host.yaw(), rightX = Math.cos(yaw), rightZ = -Math.sin(yaw);
        const other = crew[1 - i];
        const side = other ? Math.sign((pos.x - other.x) * rightX + (pos.z - other.z) * rightZ) || (i ? 1 : -1) : -1;
        const narrow = innerWidth < 520, offset = side * (narrow ? 0.92 : 1.28);
        obj.scale.setScalar(narrow ? 0.85 : 1.12);
        const x = pos.x + rightX * offset, z = pos.z + rightZ * offset;
        const lerp = !obj.visible || Math.hypot(obj.position.x - x, obj.position.z - z) > 6 ? 1 : 1 - Math.exp(-dt * 5);
        obj.position.x += (x - obj.position.x) * lerp;
        obj.position.z += (z - obj.position.z) * lerp;
        obj.position.y = pos.y + 1.45 + Math.sin(lastTime * 3 + i) * 0.18 + Math.sin(trickTime * Math.PI) * (state.xp >= 6 ? 1.4 : 0.24);
        obj.material.rotation = state.xp >= 12 ? trickTime * Math.PI * 2 : Math.sin(trickTime * Math.PI * 4) * 0.29;
        obj.visible = true;
      }
      if (lastStep) {
        const delta = Math.hypot(p.x - lastStep.x, p.z - lastStep.z);
        if (delta < 3) travel += delta;
      }
      lastStep = { x: p.x, z: p.z };
      const zone = host.zone();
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
          const point = host.spot(p);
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
        const close = crew.some((pos) => Math.hypot(pos.x - current.x, pos.z - current.z) < 3.1);
        if (nearby !== close) {
          nearby = close;
          notify(current, close);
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
        const target = host.treasure(p) || current;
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
  var escape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var tag = (n) => `<span class="ip-pill ip-b${n}">${n}P</span>`;
  var choices = ["小游戏", "伙伴", "家园", "奇遇", "终章"];
  var command = (key, label, cls = "", disabled = false) => `<button type="button" class="${cls}" data-cmd="${escape(key)}" ${disabled ? "disabled" : ""}>${label}</button>`;
  var indicator = (value, total) => `<span class="ip-progress">${value} / ${total}</span>`;
  var allowed = (node, who, duo) => !node.disabled && (!duo || !node.dataset.owner || +node.dataset.owner === who);
  window.createIslandClub = function(host) {
    const games = window.IslandGames;
    const launcher = document.getElementById("ip-open");
    if (!games?.length || !launcher) return null;
    const all = new Map(games.map((g) => [g.id, g]));
    const data = progressOf(host.data);
    const panel = document.createElement("dialog");
    panel.id = "ip-dialog";
    panel.setAttribute("aria-label", site.title);
    panel.style.cssText = "position:fixed;inset:0;border:0;margin:auto;padding:0;overflow:hidden;color-scheme:light;background:transparent;width:min(1090px,96vw);max-width:96vw;max-height:94vh;max-height:94dvh;box-shadow:0 18px 65px #00182f4d;border-radius:22px;touch-action:pan-y;";
    const shell = document.createElement("div");
    panel.append(shell);
    document.body.append(panel);
    const root = shell.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${play_default}</style><div class="ip-shell ${"chinese"}"><div class="ip-body"></div></div>`;
    const $ = (s) => root.querySelector(s), $$ = (s) => Array.from(root.querySelectorAll(s));
    const body = $(".ip-body");
    let tab = 0, round = null, banner = "", duel = false, invitation = null;
    const tools = ["house", "garden"];
    let architect = 1, viewHome = false, azimuth = 0.56;
    const cursors = [null, null], sticks = [null, null], repeat = [0, 0];
    let inputUntil = 0, persisted = true;
    const duo = () => host.duo();
    const inPair = () => duo() && !round?.contest;
    const teamCount = () => duo() ? 2 : 1;
    const best = (id, n) => data.best[visitedKey(id, n)];
    const save = () => {
      persisted = host.persist() !== false;
    };
    const voice = () => typeof round?.state.voice === "function" ? round.state.voice() : round?.state.voice;
    const locker = () => {
      inputUntil = performance.now() + 195;
      sticks.fill(null);
    };
    const stop = () => {
      host.stop?.();
    };
    const say = (text) => {
      if (!text) return;
      stop();
      host.say?.(String(text));
    };
    const world = expeditionWorld(host, data, (post, near) => {
      invitation = post;
      launcher.classList.toggle("ip-news", !!post);
      launcher.title = near ? "接取奇遇 · G" : post ? "有新奇遇 · G" : "小游戏与家园 · G";
      if (post) host.toast(near ? `发现「${events[post.id][0]}」· 按 G 接取` : "附近漂来一个瓶子，靠近后按 G 接取奇遇");
    });
    function open(target) {
      if (panel.open || !host.ready()) return;
      host.pause(true);
      stop();
      world.hide();
      tab = 0;
      round = null;
      duel = false;
      banner = "";
      architect = 1;
      viewHome = false;
      panel.showModal();
      locker();
      if (target && all.has(target)) start(target, firstLevel(target));
      else if (world.near) showEvent(world.near.id);
      else render();
    }
    function leave() {
      if (!panel.open) return;
      stop();
      round = null;
      banner = "";
      panel.close();
      host.pause(false);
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
      return `<div class="ip-bank">${illustration("star")}<b>${data.wood}</b> ${site.unit}</div>`;
    }
    function bar() {
      return `<div class="ip-bar">${round ? command("back", "‹ 返回", "ip-btn") : illustration("ship")}<div class="ip-brand">${site.title}</div><div class="ip-spacer"></div>${credit()}${command("close", '×<span class="sr">返回探险</span>', "ip-close")}</div>
    ${!persisted ? '<div class="ip-warn">浏览器无法写入存档，本次成果暂留在页面中。</div>' : ""}
    ${round ? "" : `<nav aria-label="岛内活动">${choices.map((v, i) => command("tab:" + i, v, (tab === i ? "ip-selected " : "") + (i === 3 && invitation ? "ip-new" : ""))).join("")}</nav>`}`;
    }
    function tile(g) {
      const img = illustration(site.art[games.indexOf(g)]), count = completed(g);
      const current = site.areas[host.zone()] === g.id;
      return command(`game:${g.id}`, `<span class="ip-cover">${img}</span><span class="ip-desc"><span class="ip-kicker">${current ? "本区推荐" : escape(g.area)}</span><b>${escape(g.name)}</b><small>${escape(g.intro)}</small><span class="ip-level-dots">${[1, 2, 3].map((i) => `<i class="${best(g.id, i) ? "lit" : ""}"></i>`).join("")} ${count}/3</span></span>`, "ip-tilegame" + (current ? " ip-recommended" : ""));
    }
    function hub() {
      const count = games.reduce((sum, g) => sum + completed(g.id), 0);
      const sorted = games.slice().sort((a, b) => Number(site.areas[host.zone()] === b.id) - Number(site.areas[host.zone()] === a.id));
      return `<div class="ip-heading"><div><h2>${duel ? "双人接力赛" : duo() ? "两个人，一起解开机关" : "挑一个喜欢的挑战"} ${indicator(count, games.length * 3)}</h2>
      <p>${duel ? "同一关各玩一遍，比较操作步数。首通材料只发一次。" : `首过每关 +3 ${site.unit}，用来布置家园。每局都能提示、重试或退出。`}</p></div>
      ${duo() ? command("versus", duel ? "切回合作" : "试试双人赛", "ip-btn") : ""}</div>
      <div class="ip-grid ip-games">${sorted.map(tile).join("")}</div>
      <div class="ip-footnote">${site.lesson}和答题也能收集${site.unit}。支线不会替代主线解锁，退出后回到原地。</div>`;
    }
    function pets() {
      const level = rank(data), hatNames = ["原色", "星星发夹", "小皇冠", "月牙发饰"];
      const needed = ["", "Lv.3 或星光洞窟", "Lv.4", "月下集市"];
      return `<div class="ip-heading"><div><h2>同行伙伴 ${indicator("Lv. " + level, 4)}</h2><p>成长 ${data.xp} · 首次收集材料就能成长，建造不会扣成长值。</p></div></div>
      <div class="ip-grid">${site.petNames.map((name, j) => `<div class="ip-companion"><span class="ip-portrait">${illustration(site.pets[j], data.hat)}</span><h3>${name}</h3><div class="ip-flex">${Array.from({ length: teamCount() }, (_, i) => command(`pet:${i}:${j}`, `${duo() ? tag(i + 1) : ""} ${data.pets[i] === j ? "休息" : "跟随"}`, data.pets[i] === j ? "ip-btn ip-active" : "ip-btn")).join("")}</div></div>`).join("")}</div>
      <h3>成长礼物</h3><div class="ip-flex">${hatNames.map((title, i) => {
        const locked = !canEquip(data, i);
        return command("hat:" + i, title + (locked ? " · " + needed[i] : ""), data.hat === i ? "ip-btn ip-active" : "ip-btn", locked);
      }).join("")}</div>
      <p>Lv.1 · 小游戏提示　 /　Lv.2（6）· 在附近的${false ? "未完成机关" : "未开宝箱"}上方标星　 /　Lv.3（12）· 发夹　 /　Lv.4（24）· 皇冠</p>
      <p>选择跟随后，伙伴会在 3D 世界里陪你走。${true ? "不替换商铺购买的宠物。" : ""}不需要签到，也不会掉级。</p>
      <div class="ip-flex ip-results">${command("trick", level >= 3 ? "回到岛上 · 表演翻滚" : level === 2 ? "回到岛上 · 表演跳跃" : "回到岛上 · 伙伴点头", "ip-btn ip-primary", !data.pets.slice(0, teamCount()).some((v) => v != null))}<small>探索时按 Z 或按下手柄右摇杆</small></div>`;
    }
    function home() {
      if (viewHome) return `<div class="ip-heading"><h2>我的家园 · 立体沙盘</h2><div class="ip-flex">${command("rotate:-1", "↶ 向左", "ip-btn")}${command("rotate:1", "向右 ↷", "ip-btn")}${command("edit", "继续建造", "ip-btn ip-primary")}</div></div>
      <canvas class="ip-diorama" aria-label="根据已建造的地块绘制的三维家园" width="840" height="608"></canvas>`;
      const places = Array.from({ length: 20 }, (_, i) => {
        const item = data.lot[i];
        return command("cell:" + i, `<span class="sr">第 ${Math.floor(i / 5) + 1} 行第 ${i % 5 + 1} 格，${item ? materials[item].name : "空地"}</span>${item ? illustration(item) : '<span aria-hidden="true">＋</span>'}`, "ip-cell" + (i >= 15 ? " shore" : ""));
      }).join("");
      return `<div class="ip-heading"><div><h2>海边的家</h2><p>选好建材，再点空地建造。替换或收起都会全额退回材料。码头放在海边。</p></div>${command("preview", "查看 3D 家园", "ip-btn ip-primary")}</div>
    <div class="ip-play"><div class="ip-board"><div class="ip-village"><div class="ip-sky"><span>${site.title} · ${Object.keys(data.lot).length} / 20</span>${illustration("ship")}</div><div class="ip-lot">${places}</div><div class="ip-shore">﹏　﹏　海 岸　﹏　﹏</div></div></div>
      <div class="ip-panel"><div class="ip-flex">${Array.from({ length: teamCount() }, (_, i) => command("architect:" + i, `${tag(i + 1)} ${materials[tools[i]]?.name || "收起"}`, "ip-btn" + (architect === i + 1 ? " ip-active" : ""))).join("")}</div>
      <div class="ip-builders">${objects.map(([id, name, cost]) => command("tool:" + id, `${illustration(id)}<span>${name}<small>${cost ? cost + " " + site.unit : "纪念品"}</small></span>`, tools[architect - 1] === id ? "ip-btn ip-active" : "ip-btn")).join("")}
      ${command("tool:erase", "收起建筑", tools[architect - 1] === "erase" ? "ip-btn ip-active" : "ip-btn")}</div></div></div>
      <p>${duo() ? "两人可以各自选建材，按自己对应的确认键建造。触屏请先点选 1P 或 2P。" : ""}首次过关可摆放纪念杯，月下集市解锁月灯，终章解锁${site.prize}。</p>`;
    }
    function eventPanel() {
      const ids = [0, 1, 2, 3, 4, 5];
      if (data.wonEvents[5]) ids.push(6);
      if (invitation) ids.sort((a, b) => Number(b === invitation.id) - Number(a === invitation.id));
      return `<div class="ip-heading"><div><h2>漂流瓶委托</h2><p>漫游时会遇见随机邀请。这里也能直接接取，首次完成每份委托 +2 ${site.unit}。</p></div></div>
      <div class="ip-grid">${ids.map((i) => {
        const [title, blurb, icon] = events[i] || ["星光洞窟", "带两颗星星到洞窟中心，领取隐藏的纪念星徽。", "star"];
        return command("event:" + i, `<span class="ip-cover">${illustration(icon)}</span><span class="ip-desc"><span class="ip-kicker">${data.wonEvents[i] ? "✓ 已完成" : invitation?.id === i ? "附近的新委托" : i === 6 ? "隐藏地图" : "等待帮忙"}</span><b>${title}</b><small>${blurb}</small></span>`, "ip-tilegame");
      }).join("")}</div>
      <p>${data.wonEvents[5] ? "双生石门已经打开。去星光洞窟探索吧！" : "传说两艘船一起打开双生石门，就能找到隐藏地图。"}</p>`;
    }
    function finale() {
      return `<div class="ip-story"><div><span class="ip-kicker">${data.finished ? "✓ 终章已完成" : "三幕连环挑战"}</span><h2>${site.titleQuest}</h2><p>${data.finished ? site.ending : site.opening}</p></div>${illustration(false ? "light" : true ? "pagoda" : "plane")}</div>
      <div class="ip-grid">${site.route.map(([id, label], i) => command("boss:" + i, `<span class="ip-cover">${illustration(site.art[games.indexOf(all.get(id))])}</span><span class="ip-desc"><span class="ip-kicker">第 ${i + 1} 幕 · ${i < data.chapter ? "已点亮" : i === data.chapter ? "进行中" : "待解锁"}</span><b>${label}</b><small>${all.get(id).name} · 第 ${i + 1} 关</small></span>`, "ip-tilegame", i > data.chapter)).join("")}</div>
      <p>每幕通关都会保存进度。完成三幕后，获得 6 ${site.unit}，可在家园中摆放「${site.prize}」。</p>`;
    }
    function showEvent(id) {
      if (id === 6 && !data.wonEvents[5]) return;
      tab = 3;
      duel = false;
      if (id === 4) {
        if (data.moon) return start(site.errand, 1, { event: id });
        go(3, `月下集市 · 掌柜请你挑战「${all.get(site.errand).name}」。完成委托就送月灯图纸和月牙发饰。`);
        const row = document.createElement("div");
        row.className = "ip-flex ip-market";
        row.innerHTML = illustration(site.pets[0], 3) + command("errand", "接受委托", "ip-btn ip-primary") + command("buy", `直接兑换 · 2 ${site.unit}`, "ip-btn", data.wood < 2);
        $(".ip-flash").after(row);
        highlight("errand");
        return;
      }
      const map = miniMap(id);
      if (map) start(map, 1, { event: id });
      else if (id === 3) start(site.tournament, 2, { event: id });
    }
    function boss(i) {
      if (i < 0 || i > data.chapter || i >= site.route.length) return;
      tab = 4;
      start(site.route[i][0], i + 1, { boss: i });
    }
    function start(id, n, options = {}) {
      stop();
      const g = typeof id === "string" ? all.get(id) : id;
      const contest = tab === 0 && duel && duo();
      round = { g, n, options, contest, state: g.create(n, duo() && !contest), moves: 0, hints: 0, done: false };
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
        host.sound?.("win");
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
          if (data.chapter === site.route.length && !data.finished) {
            data.finished = true;
            bonus += 6;
            earn(data, 6);
          }
        }
      }
      r.bonus = bonus;
      save();
      host.sound?.("win");
    }
    function result() {
      const r = round, { event, boss: boss2, first } = r.options;
      const switching = r.contest && !first, last = boss2 === 2;
      const next = switching ? "换 2P 挑战" : last ? "去家园摆放地标" : boss2 !== void 0 ? "下一幕 →" : event === 5 ? "进入星光洞窟" : event !== void 0 ? "返回奇遇" : r.n === 3 ? "换个游戏" : "下一关 →";
      const reason = r.contest ? first ? first === r.moves ? "两人打成平手！" : `${first < r.moves ? "1P" : "2P"} 用的步数更少！` : "轮到 2P 了" : last ? site.titleQuest + " · 完成" : "挑战成功！";
      return `<div class="ip-result"><div class="ip-medal">${illustration("cup")}</div><div><h2>${escape(reason)}</h2><p>${escape(last ? site.ending : r.result)}</p>
      <p>${first ? `1P ${first} 步 · 2P ` : ""}${r.moves} 步 · 本轮提示 ${r.hints} 次${switching ? "" : r.bonus ? ` · 首次奖励 +${r.bonus} ${site.unit}` : " · 已记录，不重复发奖"}</p>
      ${r.records ? `<p>个人最佳 · 1P ${r.records[0]} 步 · 2P ${r.records[1]} 步</p>` : ""}
      ${event !== void 0 ? `<p>委托最佳 ${data.eventBest[event]} 步${event === 4 ? " · 已解锁月灯图纸和月牙发饰" : event === 6 ? " · 已解锁星星发夹" : ""}</p>` : ""}</div></div>
      <div class="ip-flex ip-results">${command("next", next, "ip-btn ip-primary")}${!switching ? command("retry", "再来一次", "ip-btn") : ""}${!switching && topicFor(r) ? command("study", "换道教材题试试", "ip-btn") : ""}${command("back", "返回", "ip-btn")}</div>`;
    }
    function topicFor(r) {
      const id = Array.isArray(r.g.topic) ? r.g.topic[r.n - 1] : r.g.topic;
      return host.study && window.textbookTopics?.[id] ? id : null;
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
      } else host.sound?.("step");
      render(true);
      if (response?.say) say(response.say);
    }
    function board() {
      const r = round, s = r.state, { event, boss: boss2 } = r.options;
      const actions = s.actions();
      const label = boss2 !== void 0 ? `终章 · 第 ${boss2 + 1} 幕 / ${site.route[boss2][1]}` : event !== void 0 ? `奇遇 · ${events[event]?.[0] || "星光洞窟"}` : r.contest ? `双人赛 · ${r.options.first ? "2P" : "1P"} 操作` : r.g.area;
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
      if (r.contest && !r.options.first) return start(r.g, r.n, { first: r.moves });
      if (i !== void 0) return i === 2 ? go(2, "新地标可用：" + site.prize) : boss(i + 1);
      if (event !== void 0) return event === 5 ? showEvent(6) : go(3);
      if (r.n < 3) return start(r.g, r.n + 1);
      go(0);
    }
    function op(str, person = 0) {
      const [action, k, v] = str.split(":"), n = Number(k), r = round;
      if (action === "close") return leave();
      if (action === "back") return back();
      if (action === "tab") return go(n);
      if (r) {
        if (action === "level") return start(r.g, n);
        if (action === "next") return advance();
        if (action === "retry") return start(r.g, r.n, r.contest && r.done ? {} : r.options);
        if (action === "study" && r.done && topicFor(r)) {
          const id = topicFor(r);
          leave();
          host.study(id);
          return;
        }
        if (r.done) return;
        if (action === "hint") {
          r.hints++;
          const pet2 = site.petNames[data.pets[(person || 1) - 1]] || "伙伴";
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
      if (action === "game") return start(k, firstLevel(k));
      if (action === "boss") return boss(n);
      if (action === "event") return showEvent(n);
      if (action === "errand") return start(site.errand, 1, { event: 4 });
      if (action === "versus") {
        duel = !duel;
        return go(0);
      }
      if (action === "buy") {
        if (data.wood < 2 || data.moon) return;
        data.wood -= 2;
        data.moon = true;
        save();
        return go(2, "获得了月灯图纸和伙伴的月牙发饰。还可以回集市接取委托。");
      }
      if (action === "pet") {
        data.pets[n] = data.pets[n] === +v ? null : +v;
        banner = data.pets[n] == null ? "伙伴回家休息了。" : `${site.petNames[+v]} 会跟随 ${n + 1}P。`;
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
      if (!["tool", "architect"].includes(action)) save();
      render(true);
    }
    function render(keep = false) {
      const top = body.scrollTop, active = root.activeElement;
      const focusKey = active?.dataset.act || active?.dataset.cmd;
      const content = round ? board() : [hub, pets, home, eventPanel, finale][tab]();
      body.innerHTML = bar() + `<main>${!round && banner ? `<div class="ip-flash" role="status">${escape(banner)}</div>` : ""}${content}</main>
    <footer>${duo() ? `${tag(1)} A/D 选 · E 确认　${tag(2)} ←/→ 选 · Enter 确认` : "← → 选择 · Enter 确认"}　${round && !round.done ? "H 提示 · U 撤回 · T 重听 · " : ""}Esc 返回　<span>手柄：方向键选 · A 确认 · B 返回${round && !round.done ? " · X 重听/提示 · Y 撤回" : ""}</span></footer>`;
      const canvas = $(".ip-diorama");
      if (canvas) {
        try {
          preview(host, data.lot, azimuth, canvas, "chinese");
        } catch (err) {
          const msg = document.createElement("p");
          msg.textContent = "沙盘暂时无法渲染，地块已保留。请返回建造界面。";
          canvas.replaceWith(msg);
          console.warn("Home preview", err);
        }
      }
      body.scrollTop = keep && !round?.done ? top : 0;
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
      const list = $$("button[data-cmd],button[data-act],.ip-actions [data-act]").filter((b) => allowed(b, who, duo()));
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
        const items = playable(i + 1), focus = items.find((b) => cmd ? b.dataset.cmd === cmd : idOf(b) === cursors[i]) || choose(items);
        cursors[i] = focus ? idOf(focus) : null;
        if (focus) focus.setAttribute("data-p" + (i + 1), "");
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
    launcher.onclick = () => open();
    launcher.hidden = false;
    window.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.code;
      if (!panel.open) {
        if (k === "KeyZ" && !e.repeat && host.ready() && !e.target.closest?.("textarea,input,[contenteditable]")) world.trick();
        if (k === "KeyG" && !e.repeat && host.ready() && !e.target.closest?.("textarea,input,[contenteditable]")) {
          e.preventDefault();
          e.stopImmediatePropagation();
          open();
        }
        return;
      }
      e.stopImmediatePropagation();
      if (k === "Tab") return;
      e.preventDefault();
      const dir = { KeyA: -1, KeyD: 1, KeyW: -2, KeyS: 2, ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[k];
      const who = duo() && (k.startsWith("Arrow") || k === "Enter" || k === "Slash") ? 2 : 1;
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
    function handlePads(pads, dt) {
      const shared = (i) => pads.some((p) => p.tap(i)) && !pads.some((p) => p.wasDown(i));
      if (!panel.open) {
        if (!host.ready()) return false;
        if (shared(11)) world.trick();
        if (!shared(8)) return false;
        open();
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
      for (const p of pads) {
        const i = p.id, who = i + 1;
        const d = Math.max(Math.abs(p.x), Math.abs(p.y)) < 0.46 ? 0 : Math.abs(p.x) > Math.abs(p.y) ? Math.sign(p.x) : Math.sign(p.y) * 2;
        if (sticks[i] === null && d) continue;
        if (d && (d !== sticks[i] || now >= repeat[i])) {
          move(who, d);
          repeat[i] = now + (d === sticks[i] ? 155 : 360);
        }
        sticks[i] = d;
        if (p.tap(4) || p.tap(5)) move(who, p.tap(4) ? -1 : 1);
        if (p.ry) body.scrollTop += dt * p.ry * 490;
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
      open,
      handlePads,
      recommend(zone, npc) {
        const quests = { jones: "mail", sam: "shop", joe: "farm", mia: "cafe", kim: "rescue", rita: "airport" };
        return all.get(quests[npc] || site.areas[zone]);
      },
      tick(dt) {
        if (!panel.open) world.tick(dt);
      },
      studied(id) {
        if (!id || data.learned[id]) return;
        data.learned[id] = true;
        earn(data, 1);
        save();
      }
    };
  };
})();
