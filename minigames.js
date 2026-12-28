(function () {
  'use strict';

  // All text and drawings belong to this script. The host owns input and speech.
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const times = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
  const move = (id,label,p,extra) => ({id,label,p,...extra});
  const win = message => ({win:true,message});
  const number = '一二三四五六七八九';
  const tile = (id,body,cls='',label='') => `<button type="button" class="wq-card ${cls}" data-act="${esc(id)}"${label ? ` aria-label="${esc(label)}"` : ''}>${body}</button>`;
  const note = text => `<div class="wq-note">${esc(text)}</div>`;
  const heading = (title,detail) => `<div class="wq-head"><b>${esc(title)}</b><span>${esc(detail)}</span></div>`;
  const scene = body => `<section class="ip-scene wq"><style>
    .ip-scene.wq{--red:#a53725;--jade:#17625b;--line:#cdb687;--rice:#fffaf0;--kai:STKaiti,KaiTi,'Songti SC',serif;background:radial-gradient(ellipse at 18% 0,#fffdf3,transparent 76%),repeating-linear-gradient(114deg,#c9ac7308 0 1px,transparent 1px 5px),#f5ebd2;color:#263f3c;border:1px solid #decda9;line-height:1.5;isolation:isolate}
    .wq .wq-head,.wq .wq-row{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 10px}
    .wq .wq-head{margin:0 0 9px;justify-content:space-between;font-size:14px;color:#655038}
    .wq .wq-head b{font:700 clamp(18px,3vw,23px)/1.35 var(--kai);color:#243f40;border-left:5px solid var(--red);padding-left:8px}
    .wq .wq-note{font-size:14px;margin-top:8px;color:#485552;line-height:1.55}
    .wq .wq-card,.wq .wq-paper{display:block;background:var(--rice);border:1px solid var(--line);border-radius:7px;color:#263938;padding:7px 5px;min-width:0;font:inherit;overflow-wrap:anywhere;text-align:center}
    .wq button.wq-card{cursor:pointer;box-shadow:0 3px 0 #7d51222a;min-height:42px}
    .wq [data-act]{cursor:pointer;touch-action:manipulation}
    .wq button.wq-card:hover,.wq button.wq-card:focus-visible{border-color:var(--red);background:#fff1cc}
    .wq .wq-card.on,.wq .wq-paper.on{background:#ffe3a1;border-color:var(--red);box-shadow:inset 0 0 0 2px var(--red)}
    .wq .wq-card.done,.wq .wq-paper.done{background:#deeee0;color:#174e4a;border-color:#719884;box-shadow:none}
    .wq .wq-grid{display:grid;grid-template-columns:repeat(var(--cols,3),minmax(0,1fr));gap:7px;align-items:stretch;margin:8px 0 3px}
    .wq .wq-mark{display:inline-block;padding:1px 5px;background:var(--red);color:#fff9dc;border:1px double #fff9dc;box-shadow:0 0 0 1px var(--red);border-radius:3px;font:700 14px/1.4 var(--kai)}
    .wq .wq-char{font:700 clamp(28px,5vw,43px)/1.25 var(--kai);display:block}
    .wq .wq-quote{font:700 clamp(18px,3.4vw,24px)/1.55 var(--kai);margin:6px 0}
    .wq small{font-size:13px}.wq em{font-style:normal;color:var(--red);font-weight:700}
    .wq .wq-art{display:block;margin:auto;width:100%;height:auto;border-radius:9px;max-width:620px}
    .wq .wq-art text{font-family:var(--kai);font-weight:bold;text-anchor:middle}
    .wq .wq-art [data-act]:hover .wq-hit{stroke:#ad3d29;stroke-width:3}
    .wq .wq-scroll{background:repeating-linear-gradient(0deg,#8b623409 0 1px,transparent 1px 7px),#fffaf0;border-inline:5px double #956331;padding:8px;text-align:left;line-height:1.65;border-radius:3px}
    .wq .wq-line{padding:4px 1px;border-bottom:1px dashed #ceba95}.wq .wq-line:last-child{border:0}
    .wq .wq-list{display:grid;gap:6px;margin:6px 0}.wq .wq-list button{width:100%}
    .wq .wq-rubbing{display:inline-flex;align-items:center;gap:4px;color:var(--jade);font:700 16px var(--kai)}
  </style>${body}</section>`;
  const mark = text => `<span class="wq-mark">${esc(text)}</span>`;
  const art = (h,body,alt) => `<svg class="wq-art" viewBox="0 0 480 ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(alt)}">${body}</svg>`;
  const group = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const text = (x,y,size,words,color='#263f3c') => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}">${esc(words)}</text>`;
  const oval = (x,y,w,h,fill) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}"/>`;
  const path = (d,fill,stroke='none',width=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d,color,width=2) => path(d,'none',color,width);
  const lantern = (x,y,s=1) => group(x,y,s, line('M0 -45V-18M0 20V36','#e2a856',3)+oval(0,1,18,20,'#a63123')+oval(0,1,13,20,'#e3512c')+oval(0,1,6,20,'#ff9340')+line('M-9 -18H9M-9 20H9','#63372a',5)+line('M-5 25V34M5 25V34','#c74324',2));
  const hills = (h,sky='#f9eed5',sun=true) => `<rect width="480" height="${h}" fill="${sky}"/>`+
    (sun ? oval(365,43,25,25,'#df7855') : '')+
    path('M0 68Q45 37 65 42L103 17 144 49 157 43 217 79 297 34 330 58 392 21 425 57 447 47 480 63V124H0Z','#7aa69c55')+
    path('M0 93L54 56 63 62 107 46 135 77 150 68 214 100 265 73 299 81 383 50 416 72 455 48 480 65V128H0Z','#477c7866')+
    line('M4 65Q88 59 176 65M118 69H235M280 87H420','#fffdf2a6',5)+
    path(`M0 90Q110 112 211 105T480 87V${h}H0Z`,'#a6c8b6');
  const water = (y,h) => path(`M0 ${y}H480V${h}H0Z`,'#94c9bd')+times(18,i=>line(`M${(i*71)%472} ${y+5+i*13%(h-y-6)}q18 -2 36 0`,i%3?'#ebf5dcaa':'#38756c77',2));
  const cottage = (x,y,s) => group(x,y,s,path('M-32 0H32V40H-32Z','#ffefd0')+path('M-46 3Q-29 0 -23 -14H23Q29 0 46 3L39 7H-39Z','#304b4c')+path('M-8 40V15H6V40M14 14H25V25H14Z','#845338')+lantern(-23,19,.42));

  // Only successful changes take an undo slot. Every scene gets its own history.
  function play(duo, state, spec) {
    const past = [];
    const actions = () => state.won ? [] : spec.options(state).map(a => {
      const copy = {...a};
      if (!duo) delete copy.p;
      return copy;
    });
    return {
      goal:spec.goal, roles:spec.roles, actions,
      view() {
        const body=spec.draw(state);
        return scene(state.won ? body.replace(/ data-act="[^"]+"/g,'').replace(/<button /g,'<button disabled ') : body);
      },
      hint:() => state.won ? '这一卷已完成，可以再试一次。' : spec.clue(state),
      ...(spec.voice ? {voice:() => spec.voice(state)} : {}),
      act(id,player) {
        const action = actions().find(a => a.id === id && !a.disabled);
        if (!action) return '这一步现在不能做，看看场上还亮着的地方。';
        if (duo && action.p && player && action.p !== player) return `这一步交给${action.p}号${spec.roles[action.p-1]}。`;
        const before = JSON.stringify(state);
        const result = spec.step(state,id);
        if (result.win) state.won = true;
        if (before !== JSON.stringify(state)) {
          past.push(before);
          if (past.length > 100) past.shift();
        }
        return result;
      },
      undo() {
        if (!past.length) return '已经回到开头。';
        state = JSON.parse(past.pop());
        return '已撤回上一步。';
      }
    };
  }

  // 一 · The sound component stays put as the printing blocks trade radicals.
  const blocks = [
    {base:'马', order:[1,2,0], rows:[
      ['妈','女','爸□','mā','称呼母亲，用女字旁'],['吗','口','好□？','ma','开口问一问，用口字旁'],['码','石','号□','mǎ','号码的码带石字旁']]},
    {base:'包', order:[2,0,3,1], rows:[
      ['抱','扌','拥□','bào','用手搂住'],['泡','氵','肥皂□','pào','水里吹出小泡泡'],['饱','饣','吃□','bǎo','吃够了饭'],['跑','足','□步','pǎo','迈开双脚']]},
    {base:'青', order:[4,2,0,1,3], rows:[
      ['晴','日','□天','qíng','太阳出来了'],['请','讠','□坐','qǐng','说一句礼貌的话'],['情','忄','心□','qíng','心里的感受'],['清','氵','□泉','qīng','泉水澄澈'],['睛','目','眼□','jīng','用眼睛看']]}
  ];
  function press(level,duo) {
    const {base,order,rows} = blocks[level-1];
    const word = i => rows[i][2].replace('□',rows[i][0]);
    const label = (s,i) => `${rows[s.order[i]][0]} · ${rows[i][2]}`;
    return play(duo,{order:[...order],pick:-1},{
      goal:`「${base}」不动，依次选两块字牌交换形旁，让每个字都能填进牌下的词。`,roles:['选印','换旁'],
      options:s => s.order.flatMap((v,i) => v===i ? [] : [move('seal'+i,label(s,i),s.pick<0||s.pick===i?1:2)]),
      draw(s) {
        const count = s.order.filter((v,i)=>i===v).length;
        const shop = art(86,`<rect width="480" height="86" fill="#203f48"/>`+
          times(8,i=>cottage(12+66*i,66-i%2*8,.9))+line('M0 0Q240 57 480 0','#d39a59')+
          times(9,i=>lantern(24+54*i,20+22*Math.sin(i*Math.PI/8),i%2?.7:.85))+
          path('M0 81H480V86H0Z','#8d4630'),'灯下的木刻印坊');
        return heading(`${base}字印谱`, `已盖印 ${count} / ${rows.length}`)+shop+
          `<div class="wq-grid" style="--cols:${rows.length===4?2:3}">`+s.order.map((v,i)=>{
            const [ch,r,,py] = rows[v];
            const body = `<small>${r} ＋ ${base}</small><strong class="wq-char">${ch}</strong>`;
            if (i===v) return `<div class="wq-paper done">${body}${mark(word(i))}<br><small>${py}</small></div>`;
            return tile('seal'+i,body+`<b>${rows[i][2]}</b><br><small>${s.pick===i?'已选 · 取消':py}</small>`,s.pick===i?'on':'',label(s,i));
          }).join('')+'</div>'+note(s.won?'词笺齐了，朱印落纸。':s.pick<0?'看词义，找一块放错位置的字牌。':`已取「${rows[s.order[s.pick]][1]}」，再点另一块互换。`);
      },
      step(s,id) {
        const i = +id.slice(4), j = s.pick;
        if (i===j) { s.pick=-1; return '已放回原处。'; }
        if (j<0) { s.pick=i; return `「${rows[i][2]}」缺什么字？找一块形旁合适的字牌来换。`; }
        [s.order[i],s.order[j]]=[s.order[j],s.order[i]];
        s.pick=-1;
        if (s.order.every((v,k)=>k===v)) return win(`声旁都是「${base}」，形旁帮忙辨义。${rows.map((r,k)=>word(k)+'（'+r[3]+'）').join('、')}。`);
        return [i,j].filter(k=>s.order[k]===k).map(k=>`${word(k)}，${rows[k][4]}。`).join('') || '两字都没对上词义，换一对试试。';
      },
      clue(s) {
        const i = s.pick<0 ? s.order.findIndex((v,k)=>v!==k) : s.pick;
        return `「${rows[i][2]}」要想${rows[i][4]}。把第${i+1}块和第${s.order.indexOf(i)+1}块互换，试试「${rows[i][1]}」。`;
      }
    });
  }

  // 二 · Match either bank first. Only a word on the scroll consumes a pair.
  const banks = [
    [['氵','可','河','□流'],['木','公','松','□树'],['饣','反','饭','米□']],
    [['扌','白','拍','□手'],['口','昌','唱','□歌'],['木','乔','桥','石□'],['氵','羊','洋','海□']],
    [['氵','每','海','□浪'],['木','交','校','学□'],['扌','丁','打','□鼓'],['讠','兑','说','□话'],['口','巴','吧','走□！']]
  ];
  function match(level,duo) {
    const pairs=banks[level-1], n=pairs.length;
    const right = [[2,0,1],[1,3,0,2],[3,2,4,0,1]][level-1];
    const full = i => pairs[i][3].replace('□',pairs[i][2]);
    const available = (s,k) => (k?right:pairs.map((_,i)=>i)).filter(i=>!s.used.includes(i));
    const names=['左','右'];
    return play(duo,{used:[],pick:[-1,-1]},{
      goal:'河两岸各点一个部件，左右合成词笺上缺的字就能消除。',roles:['左部件','右部件'],
      options:s => [0,1].flatMap(k=>available(s,k).map(i=>move((k?'r':'l')+i,names[k]+' · '+pairs[i][k],k+1,{board:true}))),
      draw(s) {
        const row = k => `<div class="wq-grid" style="--cols:${n}">`+(k?right:pairs.map((_,i)=>i)).map(i=>s.used.includes(i)?
          `<div class="wq-paper done" style="align-content:center">${pairs[i][2]}</div>`:
          tile((k?'r':'l')+i,`<span class="wq-char">${pairs[i][k]}</span>`,s.pick[k]===i?'on':'',names[k]+'部件 '+pairs[i][k])).join('')+'</div>';
        const panel = art(90,hills(90)+water(58,90)+line('M0 77Q240 -21 480 77','#745c3f',8)+
          times(n,i=>lantern((i+.5)*480/n,36+22*Math.abs(i-(n-1)/2),.54))+
          path('M157 13H323V77H157Z','#fff9e9','#98763e',2)+text(240,58,37,s.pick.map((v,k)=>v<0?'□':pairs[v][k]).join(' ＋ ')),'拱桥上正在合字');
        return heading('合字桥',`消去 ${s.used.length} / ${n} 对`)+`<div class="wq-row">${pairs.map((r,i)=>s.used.includes(i)?mark(full(i)):`<b>${r[3]}</b>`).join('')}</div>`+
          note('上岸 · 左部件')+row(0)+panel+row(1)+note('下岸 · 右部件');
      },
      step(s,id) {
        const k=id[0]==='l'?0:1, i=+id.slice(1);
        s.pick[k]=s.pick[k]===i?-1:i;
        const [a,b]=s.pick;
        if (a<0||b<0) return s.pick[k]===-1?'部件放回了岸边。':`已取「${pairs[i][k]}」，到对岸找${names[1-k]}部件。`;
        s.pick=[-1,-1];
        if (a!==b) return `「${pairs[a][0]}」和「${pairs[b][1]}」没拼出词笺上的字。两个部件都已归位。`;
        s.used.push(i);
        if (s.used.length===n) return win('两岸相通！读一读合成的词语。'+s.used.map(full).join('、')+'。');
        return `${pairs[i][0]} 和 ${pairs[i][1]} 合成「${pairs[i][2]}」，填入「${full(i)}」。`;
      },
      clue(s) {
        const i=s.pick.find(v=>v!==-1) ?? available(s,0)[0];
        return `想想「${full(i)}」的「${pairs[i][2]}」，左边是「${pairs[i][0]}」，右边是「${pairs[i][1]}」。`;
      }
    });
  }

  // 三 · Three little plays. Time advances only at the player's cue.
  const sheep = (x,y) => group(x,y,1,line('M-12 7V22M8 8V22','#513c2b',5)+oval(0,0,23,16,'#fffbee')+oval(19,-5,10,13,'#644d40')+oval(21,-9,2,2,'white')+oval(12,-16,8,4,'#a28162'));
  const sprout = (x,y,h) => group(x,y,1,line(`M0 0Q4 -${h/2} 0 -${h}`,'#347153',4)+path(`M1 -${h*.38}q-24 -3 -25 -25q19 3 25 25M1 -${h*.64}q21 0 25 -21q-18 1 -25 21`,'#4e8c41'));
  const stage = body => art(202,hills(202)+cottage(415,70,.83)+path('M0 139Q156 111 480 125V202H0Z','#c6b172')+body+
    path('M0 0H480Q438 42 255 12Q111 46 0 0M0 0Q64 55 23 112L35 202H0ZM480 0Q416 55 457 112L445 202H480Z','#9b3026')+
    line('M4 2Q95 48 252 15Q400 40 476 2M6 111H24M457 111H475','#ebba63',4)+lantern(55,40,.74)+lantern(425,40,.74),'戏台上的场景随操作变化');
  function theatre(level,duo) {
    if (level===1) return play(duo,{wood:false,nailed:false,gate:false,night:0},{
      goal:'羊圈破了，已经丢了一只羊。修好破洞、关门，再过夜。',roles:['木匠','牧人'],
      options:s=>[...(!s.wood?[move('board','搬来木板',1)]:[]),...(!s.nailed?[move('nail','钉牢破洞',1)]:[]),move('gate',s.gate?'开圈门':'关圈门',2),move('sleep','过一夜',2)],
      draw:s=>heading('第一折 · 亡羊补牢',s.won?'平安天亮':`第 ${s.night+1} 天`)+stage(
        sheep(112,107)+sheep(153,102)+sheep(308,104)+
        times(13,i=>{
          const gate=i===8||i===9,gap=i===3||i===4;
          if ((gate&&!s.gate)||(gap&&!s.wood)) return '';
          return group(58+30*i,gap&&!s.nailed?8:0,1,path('M0 172V121L12 110 24 121V172Z',gate?'#944a2b':gap?'#f5d293':'#ab7548','#71462a',2)+(gap&&s.nailed?oval(12,138,4,4,'#4f3d32'):''));
        })+text(175,196,20,s.nailed?'已钉牢':s.wood?'板松动':'破洞')+text(325,196,20,s.gate?'门已关':'门开着'))+
        note(s.won?'天亮了，羊群安然无恙。':'邻居提醒你，松动的木板一推就倒。'),
      step(s,id) {
        if(id==='board'){s.wood=true;return '木板靠上了破洞，还不够牢。';}
        if(id==='nail'){if(!s.wood)return '钉子不能悬在空中，先搬块木板来。';s.nailed=true;return '木板钉牢了，检查一下圈门。';}
        if(id==='gate'){s.gate=!s.gate;return s.gate?'羊都进圈了，门闩已扣好。':'圈门又打开了。';}
        if(s.gate&&s.nailed)return win('羊群平安！「牢」指牲畜的圈。出了差错及时补救，还不算晚。');
        s.night++;if(!s.nailed)s.wood=false;
        return s.nailed?'夜风吹开了圈门，牧人赶回小羊。记得关门。':'夜里小羊又从破洞钻出去了。追回来后，得把洞补牢。';
      },
      clue:s=>!s.wood?'给破洞搬来木板。':!s.nailed?'把木板钉在围栏上。':!s.gate?'破洞好了，别忘了关圈门。':'现在过一夜，看看羊还在不在。'
    });
    if(level===2) return play(duo,{field:0,water:false,day:1,waiting:false},{
      goal:'兔子偶然撞上树桩。让农夫重新种田，养出两行苗。',roles:['农夫','引水人'],
      options:s=>[move('hoe','锄地',1),move('seed','播种',1),move('wait','守树桩',1),move('water','引水入田',2),move('dawn','天亮了',2)],
      draw:s=>heading('第二折 · 守株待兔',`第 ${s.day} 天`)+stage(
        path('M78 142L136 105H360L330 173H68Z',s.field?'#926144':'#91a557')+
        times(2,j=>line(`M${116-j*22} ${126+j*27}h214`,s.water?'#88d4e3':'#624a33',s.water?8:3))+
        times(8,i=>s.field>=3?sprout(130+i%4*56,127+Math.floor(i/4)*28,s.field===3?14:39):s.field===2?oval(130+i%4*56,127+Math.floor(i/4)*28,5,3,'#ffdf78'):'')+
        path('M357 159L367 110H402L415 159Z','#845134')+oval(384,110,18,7,'#dfb97b')+
        (s.waiting?text(385,96,24,'等…'):''))+
        note(`田里${['长满杂草','刚刚松过土','埋着种子','长出幼苗','长出两行壮苗'][s.field]} · ${s.water?'土壤湿润':'土壤干燥'}`),
      step(s,id){
        if(id==='wait'){s.waiting=true;s.day++;s.water=false;return '又守了一天，兔子没来，水也蒸发了。';}
        if(id==='hoe'){if(s.field)return '地已经锄过，别碰坏种子和根。';s.field=1;s.waiting=false;return '杂草清走了，泥土松软。';}
        if(id==='seed'){if(s.field!==1)return s.field?'已经播过种了。':'地里都是杂草，要先锄地。';s.field=2;s.waiting=false;return '两行种子入土，发芽还需要水和时间。';}
        if(id==='water'){s.water=true;s.waiting=false;return '水顺着沟流进了田里。';}
        s.day++;s.waiting=false;
        const grow=s.field>=2&&s.water;s.water=false;
        if(!grow)return s.field<2?'天亮了，田里没有种子。':'土太干了，小苗还在等水。';
        s.field++;
        return s.field===4?win('种出了两行壮苗！「株」是树桩，偶然捡到兔子，不能指望天天如此。'):'种子发芽了！再照料一天，幼苗就能长壮。';
      },
      clue:s=>s.field===0?'离开树桩，先锄掉杂草。':s.field===1?'在松好的地上播种。':!s.water?'每次生长前都要引水入田。':'让湿润的种子或幼苗过一夜，等天亮。'
    });
    return play(duo,{growth:[0,1,0],wet:[false,false,false],weed:[true,false,true],plot:1,day:1},{
      goal:'点选一垄再除草或浇水。让三垄苗都自然长到三节，试试拔高会怎样。',roles:['选垄除草','浇水换日'],
      options:()=>[...['左','中','右'].map((v,i)=>move('plot'+i,v+'垄',1)),move('weed','除草',1),move('pull','拔高一节',1),move('water','浇水',2),move('dawn','过一天',2)],
      draw:s=>heading('第三折 · 揠苗助长',`第 ${s.day} 天`)+stage(times(3,i=>{
        const x=112+i*128;
        return `<g data-act="plot${i}"><rect class="wq-hit" x="${x-54}" y="38" width="108" height="157" rx="12" fill="${s.plot===i?'#ffedac88':'transparent'}" stroke="${s.plot===i?'#a83725':'none'}" stroke-width="3"/>`+
          oval(x,148,48,13,s.wet[i]?'#56838a':'#936846')+sprout(x,146,26+s.growth[i]*22)+
          (s.weed[i]?line(`M${x+28} 148l-10 -24 12 12 3 -22 2 27 10 -11`,'#687629',5):'')+
          text(x,185,19,`${s.growth[i]}节·${s.weed[i]?'草':s.wet[i]?'湿':'干'}`)+'</g>';
      }))+note('无草又湿润的苗，每过一天长一节。水分每天都会蒸发。'),
      step(s,id){
        const i=s.plot;
        if(id.startsWith('plot')){s.plot=+id.slice(4);return `选中${'左中右'[s.plot]}垄。看看根边和土色。`;}
        if(id==='weed'){if(!s.weed[i])return '这垄没有杂草。';s.weed[i]=false;return '杂草清除了，幼苗有了生长的空间。';}
        if(id==='pull'){s.growth[i]=0;s.wet[i]=false;return '拔高伤了根！这垄已换回幼苗，要从头养起。';}
        if(id==='water'){s.wet[i]=true;return s.weed[i]?'草也在抢水，过夜前先除草。':'浇透了，可以换垄或过一天。';}
        s.day++;
        let grew=0;
        s.growth.forEach((v,k)=>{if(v<3&&s.wet[k]&&!s.weed[k]){s.growth[k]++;grew++;}s.wet[k]=false;});
        return s.growth.every(v=>v===3)?win('三垄都长成了！「揠」是拔，急于求成反而会坏事。'):`过了一天，${grew} 垄苗长高了。干土或有草的垄不会生长。`;
      },
      clue(s){
        const i=s.growth.findIndex((v,k)=>v<3&&(s.weed[k]||!s.wet[k]));
        return i<0?'三垄都照料好了，可以过一天。':`选${'左中右'[i]}垄，${s.weed[i]?'先除草':'再浇水'}。同时照料几垄能少等几天。`;
      }
    });
  }

  // 四 · The same poem can linger on a line for several details.
  const boat = (x,y,s) => group(x,y,s,path('M-69 -15Q-24 -4 69 -15L46 5H-43Z','#72452d')+line('M-65 -16Q0 -7 66 -16','#422e23',4));
  const bird = (x,y,s,fill) => group(x,y,s,path('M-23 -10Q-7 -10 0 -2Q11 -18 25 -14Q12 -9 5 3Q-1 9 -6 2Z',fill)+line('M1 2L15 1',fill,3));
  const poems = [
    {title:'小池',by:'宋 · 杨万里', lines:['泉眼无声惜细流','树阴照水爱晴柔','小荷才露尖尖角','早有蜻蜓立上头'],
      spots:[['荷尖',278,197],['泉眼',75,126],['小鱼',124,214],['蜻蜓',300,121],['树阴',408,158]],
      steps:[[0,1,'石缝里冒水的地方','“惜”把泉眼写得像舍不得流水一样。'],[1,4,'水面上那片浓绿的倒影','树阴映在水里，晴光格外柔和。'],[2,0,'池水里刚刚探出的尖角','“才”写出嫩荷刚刚露头。'],[3,3,'落在嫩荷上的小客人','“早”字一转，蜻蜓比人还先发现新荷。']],
      paint() {
        return hills(260,'#faf1d2',false)+water(108,260)+
          path('M0 37L48 52 87 102 129 124 107 145 0 142Z','#647e72')+path('M0 51L44 61 64 106 27 88Z','#405c58')+
          oval(73,113,19,8,'#264b4b')+line('M69 112Q85 125 74 138T137 155','#f6fff1',8)+line('M70 114Q91 130 83 137T137 156','#74bfd1',3)+
          path('M480 112Q372 110 353 137T423 180L462 172 480 189Z','#32655699')+line('M365 143h46m-5 18h57','#d2ecce',3)+
          line('M476 118Q443 82 450 11M455 80L394 36','#593d2f',14)+times(9,i=>oval(337+i*41%156,24+i*31%45,49,24,i%3?'#316c54ea':'#659548'))+
          times(3,i=>oval([184,380,56][i],[183,221,244][i],64,18,'#4c9870'))+
          group(124,214,1,oval(0,0,20,8,'#ba4a2e')+path('M-14 0L-32 -10V10Z','#d37d45')+oval(12,-2,2,2,'#1c3637'))+
          line('M263 253Q289 211 276 162','#216648',5)+path('M278 215Q252 183 277 151Q281 184 298 189Z','#2f8557','#226049',2)+
          group(286,135,1,line('M-10 14L-5 4M3 7L7 15','#49342e')+path('M0 0Q-64 -51 -60 -19L-1 4Q38 -59 51 -35Z','#f4faf2bb','#457a78',2)+line('M-10 3L47 11','#b23321',6)+oval(-12,3,8,7,'#813525'));
      }},
    {title:'江雪',by:'唐 · 柳宗元',lines:['千山鸟飞绝','万径人踪灭','孤舟蓑笠翁','独钓寒江雪'],
      spots:[['雪中钓线',381,213],['茅屋',207,130],['空山',94,53],['孤舟老翁',291,176],['小径',80,172],['枯树',429,97]],
      steps:[[0,2,'没有飞鸟的群峰','“绝”是消失。山越多，越衬出寂静。'],[1,4,'积雪上无人走过的路','“径”是小路，连人的足迹也消失了。'],[2,3,'戴着斗笠的人和他的小船','“蓑笠”指蓑衣和斗笠。'],[3,0,'伸向江面的细线','天地间只剩独自垂钓的身影。']],
      paint() {
        return hills(260,'#d8e9ed',false)+path('M0 94L87 8 134 60 163 38 241 119H0Z','#3d666c')+
          path('M13 81L87 8 134 60 163 38 199 79 156 59 124 81 89 37 61 56Z','#f4f7ef')+
          water(145,260)+path('M0 101Q154 92 265 144L23 226H0Z','#ecf1e7')+cottage(207,110,.7)+
          line('M204 144Q12 126 86 162T10 204','#acbdb6',10)+line('M453 153L433 101 428 50M434 104L393 73 381 38M441 128L469 89','#4d5049',7)+
          boat(292,209,1)+path('M266 193L285 155 311 194Z','#765439')+oval(286,151,9,10,'#805f49')+path('M260 148L285 133 311 148Z','#ab8452')+
          line('M291 181Q345 118 381 158','#583c2e',4)+line('M381 158V225','#2c4a50',2)+oval(381,226,7,3,'#325662')+
          times(78,i=>oval(i*79%480,i*43%253,2+i%2,2+i%2,'#ffffffbc'));
      }},
    {title:'绝句',by:'唐 · 杜甫',lines:['两个黄鹂鸣翠柳','一行白鹭上青天','窗含西岭千秋雪','门泊东吴万里船'],
      spots:[['白鹭',293,47],['帆船',371,211],['黄鹂',90,106],['雪岭',382,103],['翠柳',95,186],['窗棂',27,51],['江水',227,219]],
      steps:[[0,2,'先找近处一对鸣叫的小鸟','“两个”写出成双的黄鹂。'],[0,4,'再找黄鹂栖身的树','一黄一绿，颜色相映。'],[1,0,'从树梢往高处看','白鹭排成一行，视线跟着飞上蓝天。'],[2,5,'哪件东西框住了远景','“含”把窗框写成了画框。'],[2,3,'画框里终年不化的白色','千秋写时间之久。'],[3,1,'找停泊在门外的远客','“泊”在这里是停船，万里写航程之远。']],
      paint() {
        return hills(260,'#a5d2d7',false)+path('M146 150L272 88 298 108 374 63 449 114 480 93V162Z','#527982')+
          path('M306 105L374 63 449 114 391 94 379 108 357 89Z','#fffef3')+water(159,260)+
          times(4,i=>bird(204+43*i,74-i*13,.76,'#fffdf2'))+boat(369,227,1.05)+line('M360 125V218','#724b32',4)+path('M364 127Q390 141 414 198H366Z','#ffedc6')+
          line('M64 230Q81 152 63 108T135 14M60 89Q98 55 181 70','#493e2d',15)+
          times(11,i=>line(`M${58+i*11} 61q${i%2?19:-14} 62 5 ${81+i*19%86}`,i%2?'#488557':'#699445',5))+
          times(2,i=>group(80+i*46,104+i*10,.91,oval(0,0,18,12,'#ffc526')+oval(11,-9,9,9,'#ffd631')+path('M-1 1L-29 11 -9 -8Z','#654420')+oval(12,-11,3,3,'#283432')+path('M18 -10L29 -6 18 -4Z','#ac4434')))+
          line('M6 6H474V254H6ZM29 0V260M451 0V260M0 25H480M0 235H480','#6b4029',12)+line('M0 70H29M0 188H29M451 70H480M451 188H480','#8b5733',7);
      }}
  ];
  function poem(level,duo) {
    const page=poems[level-1], total=page.steps.length;
    const found=(s,i)=>page.steps.slice(0,s.at).some(step=>step[1]===i);
    const owner=s=>s.at%2+1;
    return play(duo,{at:0},{
      goal:'依诗句中的先后顺序，点画里的景物圆圈。每找到一处就落一枚印。',roles:['寻景','接景'],
      options:s=>page.spots.flatMap(([name],i)=>found(s,i)?[]:[move('spot'+i,name,owner(s))]),
      draw(s){
        const index=page.steps[Math.min(s.at,total-1)][0];
        const picture=page.paint()+page.spots.map(([name,x,y],i)=>{
          if(found(s,i))return group(x,y,1,path('M-14 -14H14V14H-14Z','#ae3727','#fff4d5',2)+text(0,8,21,'印','#fffaf0'));
          return `<g ${s.won?'':`data-act="spot${i}"`}><title>${esc(name)}</title><circle cx="${x}" cy="${y}" r="32" fill="transparent"/><circle class="wq-hit" cx="${x}" cy="${y}" r="23" stroke="#fffdf0" stroke-width="5" fill="#fff9d805"/><circle cx="${x}" cy="${y}" r="23" stroke="#963a24" stroke-width="2" fill="none"/></g>`;
        }).join('');
        return heading('《'+page.title+'》',page.by+' · '+s.at+' / '+total)+art(260,picture,'按诗句寻景，'+page.spots.map(a=>a[0]).join('、'))+
          `<div class="wq-quote">${page.lines.map((v,i)=>`${!s.won&&i===index?`<em>${v}</em>`:v}${i%2?'。<br>':'，'}`).join('')}</div>`+
          note(s.won?'全诗入画。':`读朱色诗句，${page.steps[s.at-1]?.[0]===index?'再找下一处景物':'从句首开始找'}。${duo?'轮到 '+owner(s)+' 号。':''}`);
      },
      step(s,id){
        const [idx,i,,why]=page.steps[s.at];
        if(id!=='spot'+i)return `刚点了${page.spots[+id.slice(4)][0]}。读一读「${page.lines[idx]}」，${page.steps[s.at][2]}。`;
        s.at++;
        return s.at===total?win(`《${page.title}》入画。${why}`):why;
      },
      clue(s){const [,i,help]=page.steps[s.at];return `${help}，点「${page.spots[i][0]}」。`;}
    });
  }

  // 五 · Column sets direction. Draw length determines near or far range.
  const ranges = [
    {cols:3,rounds:[
      ['花朵',0,'huā',['huā','huá','huà'],'花开了，花读第一声。'],
      ['小马',1,'mǎ',['mā','mà','mǎ'],'小马的马读第三声。'],
      ['白兔',0,'bái',['bǎi','bái','bài'],'白兔的白读第二声。']]},
    {cols:2,rounds:[
      ['森林',0,'sēn',['sēng','shēn','sēn','shēng'],'森是平舌音，韵母是 en。'],
      ['长城',1,'chéng',['chéng','chén','céng','cén'],'城的声母是 ch，韵母是 eng。'],
      ['金鱼',0,'jīn',['jǐn','jīng','jǐng','jīn'],'金读第一声，收尾是前鼻音 n。'],
      ['竹笋',0,'zhú',['zú','zhú','zhǔ','zǔ'],'竹的声母是 zh，读第二声。']]},
    {cols:3,rounds:[
      ['朝霞',0,'zhāo',['cháo','zhǎo','zhāo','zǎo','chāo','zāo'],'早晨的霞光叫朝霞，朝读 zhāo。'],
      ['朝代',0,'cháo',['zhāo','chāo','cáo','zhǎo','cháo','chǎo'],'朝代指一个王朝统治的时期，朝读 cháo。'],
      ['涨潮',0,'zhǎng',['zhǎng','zhāng','zǎng','zhàng','cháng','chǎng'],'水位升高时，涨读 zhǎng。'],
      ['似乎',0,'sì',['shǐ','sǐ','shì','sī','shī','sì'],'似乎表示好像，似读 sì。'],
      ['归还',1,'huán',['hái','huán','hàn','huàn','hǎi','huān'],'把东西送回去，归还的还读 huán。']]}
  ];
  function archery(level,duo) {
    const {cols,rounds}=ranges[level-1], rows=level===1?1:2;
    const current=s=>rounds[Math.min(s.at,rounds.length-1)];
    const pos=s=>s.row*cols+s.col;
    const where=i=>`${rows>1?(i>=cols?'近排':'远排'):''}第${number[i%cols]}列`;
    const xy=i=>[240+(i%cols-(cols-1)/2)*154,rows===1?77:50+Math.floor(i/cols)*94];
    return play(duo,{at:0,col:cols-1,row:rows-1,miss:-1,hits:[]},{
      goal:`听词，给红字找拼音。点靶选列${rows>1?'，调弓力选远近':''}，看准朱圈再放箭。`,roles:['瞄准','弓手'],
      voice:s=>current(s)[0],
      options:s=>[...Array.from({length:cols},(_,i)=>move('aim'+i,'瞄第'+number[i]+'列',1)),
        ...(rows>1?[move('pull',s.row?'拉满 · 远排':'半弓 · 近排',2)]:[]),move('fire','放箭',2,{wide:true})],
      draw(s){
        const [word,red,,targets]=current(s), [tx,ty]=xy(pos(s));
        const bow=`<g transform="translate(240 240) rotate(${Math.atan2(tx-240,240-ty)*180/Math.PI})">`+
          line('M-60 4Q0 -51 60 4','#64351e',8)+line('M-57 3Q0 -45 57 3','#f8c864',3)+
          line(`M-60 4L0 ${s.row?14:24}L60 4`,'#334b47',2)+line('M0 18V-33','#4e3929',5)+path('M-7 -28L0 -45 7 -28Z','#263f3c')+'</g>';
        const field=hills(266)+path('M0 156L480 139V266H0Z','#9fb782')+
          targets.map((p,i)=>{
            const [x,y]=xy(i);
            return `<g data-act="aim${i%cols}">`+group(x,y,1,
              line('M-15 20L-24 52M15 20L24 52','#714b31',6)+oval(0,0,53,40,'#8b5238')+oval(0,-3,52,39,'#f9ebbf')+oval(0,-3,46,34,'#c05137')+oval(0,-3,42,30,'#fff9e2')+
              text(0,5,p.length>5?25:29,p,i===s.miss?'#aa3219':'#1f4341')+
              (i===s.miss?line('M22 -18L39 -6M24 -7L38 -20','#a52e1d',4):'')+
              `<ellipse class="wq-hit" rx="59" ry="44" cy="-2" fill="transparent" stroke="${i===pos(s)?'#9e261b':'none'}" stroke-width="4"/>`)+`</g>`;
          }).join('')+
          `<g pointer-events="none"><path d="M240 219L${tx} ${ty+36}" stroke="#fffce1" stroke-width="4" stroke-dasharray="7 5"/>`+
          group(tx,ty,1,line('M-65 -2H-43M43 -2H65M0 -48V-29M0 25V44','#982518',5))+bow+'</g>';
        return heading('听音箭场',`中靶 ${s.hits.length} / ${rounds.length}`)+
          `<div class="wq-quote" style="font-size:30px">${[...word].map((c,i)=>red===i?`<em style="border-bottom:3px solid">${c}</em>`:c).join('')}</div>`+
          art(266,field,'拼音靶场。当前瞄准'+where(pos(s))+targets[pos(s)])+
          note(`当前瞄准 ${where(pos(s))} · ${targets[pos(s)]}`)+`<div class="wq-row">${s.hits.map(mark).join('')}</div>`;
      },
      step(s,id){
        const [word,red,answer,targets,reason]=current(s);
        if(id!=='fire'){
          if(id==='pull')s.row=1-s.row;
          else s.col=+id.slice(3);
          return `朱圈对准了${where(pos(s))}的 ${targets[pos(s)]}。`;
        }
        if(targets[pos(s)]!==answer){s.miss=pos(s);return `箭落在 ${targets[s.miss]}。再听「${word}」，留意${['声调','平翘舌和前后鼻音','多音字在词里的意思'][level-1]}。`;}
        s.hits.push(word[red]+' '+answer);s.at++;s.miss=-1;
        if(s.at===rounds.length)return win(`${reason} 命中 ${s.hits.join('、')}。`);
        return {message:`正中！${reason} 下一词是「${current(s)[0]}」。`,say:current(s)[0]};
      },
      clue(s){const [,,answer,targets,reason]=current(s);return `${reason} 瞄准${where(targets.indexOf(answer))}，${rows===2?(targets.indexOf(answer)<cols?'拉满弓':'用半弓')+'，':''}再放箭。`;}
    });
  }

  // 六 · Three commissions, each with a different craft and a working model.
  const era = (n,title,job) => heading(['东汉','隋朝','北宋'][n-1]+' · '+title,'时空驿站 · '+number[n-1])+
    `<div class="wq-scroll">${mark('委托')} ${esc(job)}</div>`;
  function history(level,duo){
    if(level===1)return play(duo,{pulp:0,frame:0},{
      goal:'到东汉纸坊，配合制浆、抄纸和晾晒，交给书吏一张纸。',roles:['制浆','抄纸'],
      options:()=>[move('soak','浸洗麻布',1),move('pound','捣成纸浆',1),move('dip','帘子捞浆',2),move('dry','揭纸晾干',2)],
      draw(s){
        const vat=path('M47 100H212L192 165H65Z','#72482e')+oval(129,100,83,23,'#9e6942')+oval(129,99,74,18,s.pulp===2?'#f9e9c0':'#74b4bc')+
          (s.pulp===1?path('M88 103L125 68 149 100 177 84 187 107Z','#c69f6a'):s.pulp===0?path('M20 139L45 110 85 145 51 165Z','#e5c68f'):times(12,i=>line(`M${78+i*37%94} ${91+i*7%16}l8 2`,'#c3ad80')))+
          line('M147 92L183 26','#663923',14);
        return era(1,'蔡伦的纸坊','竹简太重，帛太贵。请用旧麻布造一张轻便的纸。')+art(186,hills(186)+vat+
          line('M268 162V39H433V162M251 41H453','#705336',7)+
          path('M288 47H412V145H288Z',s.frame===2?'#fffdf1':s.frame===1?'#d4daba':'#ae905b','#734928',4)+
          (s.frame<2?times(12,i=>line(`M294 ${53+8*i}h112`,s.frame?'#e7ecd0':'#f3dd9c',3)):text(350,108,32,'纸','#ae3525'))+lantern(247,69,.56),'左为制浆桶，右为捞纸的帘子')+
          note(`木桶 · ${['清水','浸透的麻布','细纸浆'][s.pulp]}　竹帘 · ${['空帘','湿纸','新纸'][s.frame]}`);
      },
      step(s,id){
        if(id==='soak'){if(s.pulp)return '麻布已经浸透了。';s.pulp=1;return '麻纤维变软了，可以捣散。';}
        if(id==='pound'){if(!s.pulp)return '干布捣不开，得先浸洗。';s.pulp=2;return '纤维散在水里，纸浆备好了。';}
        if(id==='dip'){if(s.pulp<2)return '帘子捞不到细纤维，还没制成浆。';s.frame=1;return '帘子滤去水分，留下薄薄一层湿纸。';}
        if(!s.frame)return '帘子上还没有湿纸。';
        s.frame=2;return win('书吏收到了新纸！东汉蔡伦改进了造纸术，利用树皮、麻头、破布和旧渔网等原料。');
      },
      clue:s=>['先浸洗旧麻布，让纤维变软。','把浸软的麻布捣成纸浆。','用竹帘捞浆，滤掉水分。','把湿纸揭下晾干。'][s.pulp+s.frame]
    });
    if(level===2)return play(duo,{arch:false,left:0,right:0,pier:false,tested:false},{
      goal:'帮李春搭赵州桥模型。修好桥拱后放水，观察桥洞能否分流。',roles:['大拱匠','小拱匠'],
      options:s=>[move('main','架大石拱',1),move('pier',s.pier?'撤去桥墩':'立水中墩',1),move('left','添左小拱',2),move('right','添右小拱',2),move('test','放水试桥',1,{wide:true})],
      draw(s){
        const y=s.tested?94:147;
        return era(2,'洨河架桥','让大拱一步跨河，河里不立墩。两肩各开一双小拱，让洪水有路走。')+
          art(212,hills(212)+water(y,212)+
            path('M0 67H56V212H0ZM424 67H480V212H424Z','#7a7960')+
            (s.pier?path('M220 82H260V201H220Z','#675643'):'')+
            (s.arch?path('M46 166V59Q240 23 434 59V166Q240 -40 46 166Z','#b19871','#61452d',4)+
              line('M46 51Q240 14 434 51','#69543e',6)+times(19,i=>line(`M${50+21*i} ${48-18*Math.sin(i*Math.PI/18)}v-13`,'#725942',5))+
              times(2,k=>times(s[k?'right':'left'],i=>group(k?398-i*41:82+i*41,0,1,
                path(i?'M-16 85V76A16 16 0 0 1 16 76V85Z':'M-17 114V85A17 17 0 0 1 17 85V114Z','#c3d7c3','#684934',3)+
                (s.tested?line(i?'M-13 82H13':'M-14 100H14','#319eab',7):'')))):'')+
            (s.tested?times(6,i=>line(`M${68+60*i} ${157+i%2*30}q15 -12 30 0t30 0`,'#ecffff',5)):''),'赵州桥模型与洨河水')+
          note(`左肩 ${s.left} 孔 · ${s.arch?'大拱已合龙':'尚未架拱'} · 右肩 ${s.right} 孔${s.pier?' · 河中有墩':''}`);
      },
      step(s,id){
        s.tested=id==='test';
        if(id==='pier'){s.pier=!s.pier;return s.pier?'桥墩立在河心，挡住了水路。':'河道通了，大拱可以一步跨河。';}
        if(id==='main'){s.arch=true;return '大拱合龙了，两肩还可以开小拱。';}
        if(!s.arch)return '大拱还没架好，桥肩无处安放。';
        if(id==='test'){
          if(s.pier)return '水撞上了河心的桥墩，想办法给水让路。';
          if(s.left+s.right<4)return '两肩还缺小拱，洪水不容易泄出去。';
          return win('洪水顺利通过！隋朝李春设计的赵州桥，大拱两肩各有两个小拱，既减轻桥重，又便于泄洪。');
        }
        if(s[id]===2)return '这边已经有一双小拱了。';
        s[id]++;return '小拱建好了，桥身轻了一些。';
      },
      clue:s=>!s.arch?'先让一座大石拱跨过河面。':s.pier?'撤去河里的桥墩。':s.left<2?'左肩添到两孔。':s.right<2?'右肩也需要两个小拱。':'可以放水试桥了。'
    });
    const sorts=[...'山尽曰白依日已'], target='白日依山尽';
    return play(duo,{type:[],hand:-1,proof:''},{
      goal:'从字盘取活字，放在已有字的左端或右端，凑足五字试印。印错可拆。',roles:['拣字','排版'],
      options:s=>[
        ...sorts.flatMap((c,i)=>s.type.includes(i)||s.type.length===5?[]:[move('type'+i,'取「'+c+'」',1,{board:true})]),
        ...(s.hand<0?[]:[move('left','排在左端',2),move('right','排在右端',2)]),
        ...(s.type.length?[move('removeL','拆下左端',2),move('removeR','拆下右端',2)]:[]),
        ...(s.type.length===5?[move('print','上墨试印',2,{wide:true})]:[])],
      draw:s=>era(3,'毕昇的字盘','重印王之涣《登鹳雀楼》的第一句。下句是“黄河入海流”。')+
        note('按印出的阅读顺序排字 · 左起横读')+
        `<div class="wq-row" style="min-height:65px;background:#564334;border:4px double #d4ae6e;padding:5px;margin-top:6px">${times(5,i=>`<b style="width:15%;font:700 clamp(22px,5vw,34px)/1.5 var(--kai);background:#ead5af">${sorts[s.type[i]]||'　'}</b>`)}</div>`+
        `<div class="wq-grid" style="--cols:4">${sorts.map((c,i)=>s.type.includes(i)||s.type.length===5?`<span class="wq-paper">${s.type.includes(i)?'空':c}</span>`:tile('type'+i,`<b class="wq-char">${c}</b>`,s.hand===i?'on':'')).join('')}</div>`+
        note(s.proof?'试印 · '+s.proof:s.hand>=0?`手中有「${sorts[s.hand]}」，请排版。`:s.type.length===5?'五字已齐，请试印。':'空白处是余下的字位。'),
      step(s,id){
        s.proof='';
        if(id.startsWith('type')){s.hand=+id.slice(4);return `拣出「${sorts[s.hand]}」，排在已有字的哪一端？`;}
        if(id==='print'){
          s.proof=s.type.map(i=>sorts[i]).join('');
          if(s.proof===target)return win('白日依山尽，黄河入海流。北宋毕昇发明的泥活字可以拆下再用。');
          const i=[...s.proof].findIndex((c,k)=>c!==target[k]);
          return `第${number[i]}字「${s.proof[i]}」和原诗不合，从较近的一端拆下来重排。`;
        }
        if(id.startsWith('remove')){const old=id==='removeL'?s.type.shift():s.type.pop();return `「${sorts[old]}」回到了字盘。`;}
        if(id==='left')s.type.unshift(s.hand);else s.type.push(s.hand);
        s.hand=-1;return s.type.length===5?'字排齐了，试印检查吧。':'活字入版，还差 '+(5-s.type.length)+' 字。';
      },
      clue(s){
        const str=s.type.map(i=>sorts[i]).join(''), at=target.indexOf(str);
        if(at<0)return '首句是“白日依山尽”。先从排错的那一端拆字，分清日和曰。';
        if(str===target)return '五字相合，试印成书。';
        return at>0?`取「${target[at-1]}」排到左端。`:`取「${target[str.length]}」排到右端。`;
      }
    });
  }

  // 七 · Stroke paths are drawn in a 160-unit practice square. The relative
  // paths are the actual missing ink, not masks covering a complete font glyph.
  const nibs={
    点:'m0 0q14 5 19 17',撇:'m0 0q-8 17 -27 25',短横:'m0 0l51 -3',长横:'m0 0l115 -5',
    竖:'m0 0v104',竖折:'m0 0v79l114 -5',横折:'m0 0l84 -4v103'
  };
  const scraps=[
    [
      {word:'美□',ch:'玉',ink:'M33 33L123 29M42 78L115 74M21 132L139 127M79 33V128',sites:[[81,8],[103,93]],stroke:'点',key:1,why:'点在王的右下方，玉石才现身。'},
      {word:'书□',ch:'本',ink:'M25 56L140 51M80 18V145M77 55Q61 97 16 128M84 55Q104 100 145 121',sites:[[55,112],[54,31]],stroke:'短横',key:0,why:'木的下部加短横，古人用它标出树根的位置。'}
    ],
    [
      {word:'泥□',ch:'土',ink:'M55 65L106 62M80 24V131',sites:[[22,35],[22,97],[22,133]],stroke:'长横',key:2,why:'土字上横短，下横长。'},
      {word:'勇□',ch:'士',ink:'M79 25V131M54 132L105 129',sites:[[22,65],[23,104],[22,16]],stroke:'长横',key:0,why:'士字上横长，下横短，正好和土相反。'},
      {word:'□来',ch:'未',ink:'M22 69L137 64M80 12V148M77 69Q52 112 16 134M84 68Q105 105 147 129',sites:[[53,105],[54,36],[88,141]],stroke:'短横',key:1,why:'未字上短下长，末字上长下短。'}
    ],
    [
      {word:'□日依山尽',ch:'白',ink:'M36 43V142M36 43L122 39V141M37 89L120 85M37 141L122 137',sites:[[105,12],[103,62],[81,15],[82,103]],stroke:'撇',key:2,why:'日的上方添一撇，日光照得天地发白。'},
      {word:'白□依山尽',ch:'日',ink:'M39 26V136M39 26L123 22V135M39 135L122 131',sites:[[39,80],[60,50],[68,112],[38,12]],stroke:'短横',key:0,why:'日字中间一横，不能少写成口。'},
      {word:'白日依□尽',ch:'山',ink:'M80 23V131M137 53V137',sites:[[22,25],[23,56],[55,84],[83,55]],stroke:'竖折',key:1,why:'山的左笔先竖后折，托住中间的一竖。'}
    ]
  ];
  const anchors='甲乙丙丁';
  function repair(level,duo){
    const pages=scraps[level-1], pens=[['点','短横','撇'],['竖','短横','长横','点'],['横折','撇','竖折','短横','点']][level-1];
    const current=s=>pages[Math.min(s.at,pages.length-1)];
    const stroke=(x,y,name,color,width=9)=>line(`M${x} ${y}`+nibs[name],color,width);
    return play(duo,{at:0,pen:-1,miss:-1,done:[]},{
      goal:'读残页，选缺失的笔画，再点田字格里的起笔标记补墨。',roles:['选笔','落墨'],
      options:s=>[...pens.map((name,i)=>move('pen'+i,name,1,{board:true})),...current(s).sites.map((_,i)=>move('ink'+i,'落笔 · '+anchors[i],2))],
      draw(s){
        const page=current(s), [x,y]=page.sites[page.key];
        const grid=path('M0 0H160V160H0Z','#fff9e9','#a74431',2)+`<path d="M0 80H160M80 0V160M0 0L160 160M0 160L160 0" stroke="#ad543f66" stroke-width="1" stroke-dasharray="4 3"/>`+
          line(page.ink,'#253633',9)+
          (s.won?stroke(x,y,page.stroke,'#a83620'):page.sites.map(([a,b],i)=>`<g data-act="ink${i}">`+group(a,b,1,oval(0,0,16,16,'transparent')+`<circle class="wq-hit" r="11" fill="${s.miss===i?'#ad3925':'#17635c'}" stroke="#fff4d5" stroke-width="1.5"/>`+text(0,5,14,anchors[i],'#fffbea'))+'</g>').join(''));
        const desk=path('M0 0H480V258H0Z','#d3bd91')+times(18,i=>line(`M0 ${12+14*i}q183 -6 480 0`,'#916d4729'))+
          path('M106 7H374V251H106Z','#f8ecca')+line('M106 4V254M374 4V254','#815230',12)+group(124,13,1.45,grid)+
          oval(52,180,38,55,'#46483c')+oval(52,183,28,41,'#1c2b2a')+oval(47,161,13,5,'#53605a')+
          line('M449 22L422 160','#81502b',14)+line('M428 132L421 165','#c8a253',16)+path('M413 158Q391 191 412 226Q439 193 429 161Z','#31392f');
        return heading(level===3?'诗卷修补':'残字修补',`已修 ${s.done.length} / ${pages.length}`)+
          `<div class="wq-quote">${s.won?page.word.replace('□',page.ch):page.word}</div>`+art(258,desk,'田字格残字，标有起笔位置')+
          `<div class="wq-grid" style="--cols:${pens.length}">${pens.map((name,i)=>tile('pen'+i,`<b>${name}</b>`,s.pen===i?'on':'')).join('')}</div>`+
          `<div class="wq-row" style="margin-top:9px">${s.done.map((ch,i)=>{
            const repaired=pages[i], [a,b]=repaired.sites[repaired.key];
            return `<span class="wq-rubbing"><svg width="39" viewBox="0 0 160 160" aria-label="已修复的${ch}">${line(repaired.ink,'#253633',10)+stroke(a,b,repaired.stroke,'#b33820',12)}</svg>${ch}</span>`;
          }).join('')}<span>${s.won?'已装订':s.pen<0?'请选择笔画':`用「${pens[s.pen]}」从哪里起笔？`}</span></div>`;
      },
      step(s,id){
        const page=current(s);
        if(id.startsWith('pen')){s.pen=+id.slice(3);s.miss=-1;return `蘸好墨了，点${anchors.slice(0,page.sites.length).split('').join('、')}中的一处起笔。`;}
        if(s.pen<0)return '先在笔架上取一种笔画。';
        const i=+id.slice(3);
        if(pens[s.pen]!==page.stroke){s.pen=-1;return '这一笔的形状不合，看看留下的笔画和词义，再换一支笔。';}
        if(i!==page.key){s.miss=i;return '笔形选对了，起点偏了。红记号是刚才的位置，换一处落笔。';}
        s.at++;s.done.push(page.ch);s.miss=-1;s.pen=-1;
        if(s.at===pages.length)return win(`${page.why} ${level===3?'复原诗句“白日依山尽”。':'修好 '+s.done.join('、')+'。'}`);
        return `修成「${page.word.replace('□',page.ch)}」。${page.why}`;
      },
      clue(s){const p=current(s);return `${p.why} 选「${p.stroke}」，从${anchors[p.key]}处起笔。`;}
    });
  }

  // 八 · File evidence against the register. A conclusion must be unique.
  // A witness with no predicate supplies background, never an identifying fact.
  const cases=[
    {title:'断线的风筝',question:'拾到的风筝该还给谁？对照三人的风筝登记。',
      people:[['阿禾','燕形','蓝尾'],['小砚','鱼形','红尾'],['小梨','燕形','红尾']],
      clues:[['茶棚','茶客说：“它飞过茶棚时，我看清了分叉的燕尾，像只燕子。”','燕形'],
        ['拱桥','守桥人说：“午后起了大风，我的帽子也差点飞走。”'],
        ['柳树','小童说：“我解下挂在树上的风筝，尾带跟灯笼一样红。”','红尾']],
      why:'风筝既像燕子，又拖着红尾带。风大可以解释断线，却不能确定失主。'},
    {title:'无名的赠书人',question:'谁给学堂送来了字帖？三条见闻说的都是同一人。',
      people:[['小柏','穿绿衣','背竹篓','步行'],['小夏','穿蓝衣','背竹篓','步行'],['小秋','穿绿衣','背布包','步行'],['小冬','穿绿衣','背竹篓','骑马']],
      clues:[['茶棚','掌柜说：“他把背上的东西放在桌上，硬硬的竹条划了桌面。”','背竹篓'],
        ['拱桥','守桥人说：“送书人停下来系好鞋带，一步步走过了桥，没骑马。”','步行'],
        ['柳树','园丁说：“书包得很严实，我看不清封面上的字。”'],
        ['渡船','船娘说：“他下船时，衣裳的颜色跟新柳一样。”','穿绿衣']],
      why:'新柳指绿色，竹条说明背的是竹篓，步行过桥又排除了骑马的人。'},
    {title:'追寻药箱',question:'药箱上了哪艘船？按码头、出发时刻、帆色、乘客人数查船簿。',
      people:[['云舟','东岸','午前','红帆','一客'],['燕舟','西岸','午前','白帆','一客'],['兰舟','东岸','午后','白帆','一客'],['桂舟','东岸','午前','白帆','一客'],['竹舟','东岸','午前','白帆','三客']],
      clues:[['茶棚','药童说：“我和药师在东岸分手，他就从那里带着药箱登船。”','东岸'],
        ['拱桥','守桥人说：“今天所有船只出港时都经过这座桥。”'],
        ['柳树','渔人说：“药师的船帆和雪一个颜色，风一吹就鼓起来了。”','白帆'],
        ['渡船','船夫说：“那趟船上，除了划船的我，就只有带箱的药师。”','一客'],
        ['钟楼','报时人说：“正午的钟一响，药师坐的船早就离岸了。”','午前']],
      why:'正午前已离岸，雪色是白色，船夫不算乘客。四条线索同时指向桂舟。'}
  ];
  function detective(level,duo){
    const {title,question,people,clues,why}=cases[level-1];
    const positions=[[63,100],[161,165],[260,95],[352,164],[423,70]];
    const left=s=>people.filter(p=>s.file.every(i=>p.includes(clues[i][2])));
    const useful=(s,i)=>clues[i][2]&&left(s).some(p=>!p.includes(clues[i][2]));
    const map=s=>art(195,hills(195,'#e2e4d1')+water(126,195)+cottage(62,51,1.1)+
      line('M98 151Q158 82 221 151','#896744',12)+line('M98 139Q158 70 221 139','#f4eacb',5)+
      line('M263 108Q250 78 264 35','#745536',10)+times(6,i=>line(`M263 33q${i*18-43} -10 ${i*15-38} ${35+i%3*9}`,'#578358',6))+
      boat(351,141,.73)+line('M333 122Q347 92 371 124','#7a4c33',10)+cottage(422,28,.95)+cottage(422,8,.73)+
      clues.map(([place],i)=>group(...positions[i],1,`<g ${s.seen.includes(i)?'':`data-act="find${i}"`}><rect class="wq-hit" x="-41" y="-22" width="82" height="43" rx="7" fill="${s.seen.includes(i)?'#226459':'#a23b29'}" stroke="#fff3d2" stroke-width="2"/>${text(0,7,21,place,'#fffbea')}</g>`)).join(''),'沿河搜证，朱色地点还没查过');
    return play(duo,{seen:[],file:[]},{
      goal:'搜查朱色地点，点证词入卷或移出。证据能唯一确定对象时，点名结案。',roles:['搜证','推理'],
      options:s=>[...clues.flatMap(([v],i)=>s.seen.includes(i)?[]:[move('find'+i,'查'+v,1)]),
        ...s.seen.map(i=>move('pin'+i,(s.file.includes(i)?'移出':'采纳')+clues[i][0],2,{board:true})),
        ...people.map(([name],i)=>move('case'+i,'认定'+name,2,{board:true}))],
      draw(s){
        const all=s.seen.length===clues.length;
        return heading(title,`已入卷 ${s.file.length} 条`)+`<b>${question}</b>`+
          (all?'':map(s))+
          `<div class="wq-list">${s.seen.map(i=>tile('pin'+i,`<span style="display:block;text-align:left;font-size:14px">${s.file.includes(i)?mark('已录'):'〔入卷〕'} ${clues[i][1]}</span>`,s.file.includes(i)?'done':'',clues[i][1]+(s.file.includes(i)?'移出案卷':'收入案卷'))).join('')}</div>`+
          note('登记簿 · 点名字提交推断')+
          `<div class="wq-grid" style="--cols:${level===1?3:2}">${people.map(([name,...facts],i)=>tile('case'+i,`<b>${name}</b><br><small>${facts.join(' · ')}</small>`,s.won&&left(s)[0][0]===name?'done':'' )).join('')}</div>`;
      },
      step(s,id){
        const i=+id.at(-1);
        if(id.startsWith('find')){s.seen.push(i);return `取得${clues[i][0]}的证词。读完再决定是否收入案卷。`;}
        if(id.startsWith('pin')){
          if(s.file.includes(i)){s.file=s.file.filter(k=>k!==i);return '已从案卷移出，证词仍可再读。';}
          if(!clues[i][2])return '这句话只交代了背景，不能帮你排除登记簿上的任何一项。';
          s.file.push(i);return left(s).length===1?'证据已经足够，对照登记簿，点名结案。':`还剩 ${left(s).length} 个可能，找一条能区分它们的证词。`;
        }
        if(!s.file.length)return '还没有证据。先搜查地点，再点证词把它收入案卷。';
        const conflict=s.file.find(k=>!people[i].includes(clues[k][2]));
        if(conflict!==undefined)return `${people[i][0]}的记录与${clues[conflict][0]}的证词不合。再读一遍那句话。`;
        if(left(s).length!==1)return '这个推断有可能，但其他记录也符合。还要找证据。';
        return win(`找到了，是${people[i][0]}！${why}`);
      },
      clue(s){
        const i=s.seen.find(k=>useful(s,k));
        if(i!==undefined)return `把${clues[i][0]}的证词收入案卷，它说明了“${clues[i][2]}”。`;
        const next=clues.findIndex((_,k)=>useful(s,k));
        if(next>=0)return `去${clues[next][0]}听听新证词，再和登记簿对照。`;
        return `把${s.file.map(k=>clues[k][2]).join('、')}放在一起看，只有${left(s)[0][0]}符合。`;
      }
    });
  }

  // 九 · Each page turns independently. Links check story continuity in pairs,
  // so a writer can revise either end of a broken connection.
  const books=[
    {title:'小兔送信',start:'小兔要给住在山腰的奶奶送一封信。',
      pages:[
        ['变故','半路上，雨点打得信封噼啪响。','夜幕降临，小兔看不清石阶了。'],
        ['办法','小兔摘了片大荷叶，撑在信封上方。','小兔点亮随身的小灯笼。'],
        ['收尾','一路上，雨珠滑下叶尖，信纸一滴也没湿。','一阶，两阶，灯光一直照到了奶奶家。']
      ],
      links:[[0,1,['信怕淋湿，灯笼能挡雨吗？','黑夜里需要光，荷叶照不亮石阶。']],
        [1,2,['前面撑起了荷叶，结尾的灯光从哪里来？','前面点亮了灯，结尾怎么出现了叶尖？']]],
      end:['荷叶挡住雨点，结尾的“叶尖”照应了办法。','石阶从看不清到被灯光照亮，困难有了解答。']},
    {title:'找回花灯',start:'灯会上，一盏兔子灯被大风卷走了。谁来帮忙？',
      pages:[
        ['本领','小松鼠最会爬树。','小水獭是游泳能手。','小鼹鼠挖洞又快又准。'],
        ['落点','灯挂在高高的树梢上。','灯在池心的荷叶上晃呀晃。','灯滚进了狭窄的土洞。'],
        ['行动','小松鼠攀上树干，尾巴一摆，勾住了灯柄。','小水獭游到荷叶边，把灯顶在头上往回游。','小鼹鼠刨开松土，把灯从洞口推了出来。'],
        ['细节','灯上还粘着一根松针呢！','灯上的水珠映出了半个月亮。','灯上的泥点像一串小脚印。']
      ],
      links:[[0,2,['开头的主角会爬树，行动时小松鼠去哪儿了？','游泳能手小水獭才是这段故事的主角。','别让会挖洞的小鼹鼠在行动时消失。']],
        [1,2,['灯挂在树梢，行动得够得着树枝。','灯在池心，要想办法过水。','灯滚进了洞里，得从土里找。']],
        [1,3,['在松树上找回的灯，会沾上什么？','想想从池水里回来，灯上可能留下什么。','哪种痕迹能让人想起刚刚钻过的土洞？']]],
      end:['松针留下了树梢的痕迹，小松鼠的本领也派上了用场。','让水珠映出月亮，读者就能想起池心的那一幕。','泥点写出了小鼹鼠钻洞的经过，也给花灯添了花纹。']},
    {title:'回家的暗号',start:'清早，小鹿去山谷采药。临走时，它和奶奶约好一个带它回家的暗号。',
      pages:[
        ['伏笔','奶奶把一串铜铃挂在门前。','奶奶在窗前备了一盏红灯。','奶奶把一筐桂花放在灶边。'],
        ['相助','小鹿扶起倒伏的芦苇，救出被困的小鱼。','小鹿解开细线，放飞了受伤的小雀。'],
        ['回报','傍晚，小鱼领它走过了河滩上的浅水道。','傍晚，小雀飞在前面，带它穿过了密林。'],
        ['转折','起雾了，什么也看不见。小鹿竖起耳朵。','山风呼啸，小鹿听不清声音，只好踮脚远望。','夜里又黑又吵，小鹿使劲嗅了嗅。'],
        ['照应','叮铃铃！它循着熟悉的铃声，一路奔回家。','一团红光亮了起来。小鹿朝着灯火跑回了家。','热腾腾的桂花糕飘来甜香，小鹿顺着香味找到了家。']
      ],
      links:[[1,2,['获救的是小鱼，让它在水边回报小鹿。','小鹿救的是小雀，让这位朋友再出现一次。']],
        [3,4,['雾里看不见，竖起耳朵是在等什么？','风声太响，踮脚远望是在找什么？','留意“嗅”这个动作，结尾要让鼻子派上用场。']],
        [0,4,['门口的铜铃还没响过，怎样让伏笔有着落？','窗前的红灯还没派上用场，试着把光写进结尾。','灶边那筐桂花后来做成了什么？']]],
      end:['铜铃的声音穿过浓雾，开头的约定在结尾兑现了。','风里听不清，红灯就成了路标。伏笔和转折都用上了。','从灶边的桂花到糕点的香气，气味把故事首尾连了起来。']}
  ];
  const pictureBook=(level,s)=>{
    const key=s.pages[0],dark=level===3||level===1&&key===1;
    return art(104,hills(104,dark?'#405e69':'#f6deb3',!dark)+
      (dark?oval(88,32,22,22,'#fff2bd')+times(20,i=>oval(i*41%478,i*17%48,1.2,1.2,'#ffebaf')):'')+
      path('M0 104Q135 58 319 89T480 63V104Z','#48735e')+cottage(391,46,1.1)+
      (level===1&&key===0?times(34,i=>line(`M${i*71%480} ${i*23%90}l-5 9`,'#eeeeda',2)):'')+
      (level===1?group(153,73,1,oval(-9,-24,6,21,'#fff9e9')+oval(7,-24,6,21,'#fff9e9')+oval(0,0,21,19,'#fff9e9')+oval(9,-3,3,3,'#273838')+
        (s.pages[1]===0?line('M15 8L45 -46','#28664f',4)+oval(14,-43,70,10,'#689946'):lantern(40,0,.66))):'')+
      (level===2?group(150,65,1,[line('M-5 38V-22','#6f472a',10)+oval(-18,-33,48,23,'#357251'),oval(0,19,94,13,'#78bfc2')+oval(13,11,36,5,'#267858'),oval(0,39,89,39,'#956e45')+oval(0,38,38,30,'#543a29')][s.pages[1]]+lantern(14,s.pages[1]===0?-7:s.pages[1]===1?-12:6,.7)):'')+
      (level===3?group(311,57,1,[line('M0 -36V-10M-10 0H10','#f5c254',4)+path('M-14 5L-10 -8Q0 -26 10 -8L14 5Z','#ecc164')+oval(0,8,4,4,'#fff1c1'),lantern(0,0,.95),times(18,i=>oval(i*13%45-27,i*23%33-22,5,5,'#f6c036'))][key]):''), '随书页变化的故事插图');
  };
  function story(level,duo){
    const book=books[level-1], n=book.pages.length;
    const check=s=>book.links.find(([a,b])=>s.pages[a]!==s.pages[b]);
    const changed=(s,i)=>s.pages[i]>=0;
    // Different first slips in each pocket keep related fragments apart.
    const starts=[[0,1,0],[1,2,0,1],[2,0,1,0,1]][level-1];
    const shown=(s,i)=>changed(s,i)?s.pages[i]:starts[i];
    const next=(s,i)=>(shown(s,i)+(changed(s,i)?1:0))%(book.pages[i].length-1);
    return play(duo,{pages:Array(n).fill(-1),warn:[]},{
      goal:'点每段把纸条装入书页，再点可换一句。合卷试读，按批注修改前后不通的地方。',roles:['起笔','续写'],
      options:s=>[...book.pages.map(([name],i)=>move('page'+i,(changed(s,i)?'换':'写')+name,i%2+1,{board:true})),move('bind','合卷试读',2,{wide:true})],
      draw(s){
        const illustration={pages:s.pages.map((_,i)=>shown(s,i))};
        return heading('《'+book.title+'》',`已装 ${s.pages.filter(v=>v>=0).length} / ${n} 段`)+pictureBook(level,illustration)+
          `<div class="wq-scroll wq-list"><div class="wq-line">${book.start}</div>`+
          book.pages.map((page,i)=>tile('page'+i,`<span style="display:block;text-align:left;font-size:14px;line-height:1.55">${changed(s,i)?mark(page[0]):`<em>＋${page[0]}</em>`} ${page[1+shown(s,i)]}${s.won?'':` <small>〔${changed(s,i)?'换句':'装入'}〕</small>`}</span>`,s.warn.includes(i)?'on':changed(s,i)?'done':'')).join('')+'</div>'+
          note(s.won?'故事已经装订成册。':s.warn.length?'从两处金色批注里挑一段改改。':'同一个开头，也能写出不同的结尾。');
      },
      step(s,id){
        if(id!=='bind'){
          const i=+id.slice(4);s.pages[i]=next(s,i);s.warn=[];
          return `写入${book.pages[i][0]}。${book.pages[i][1+s.pages[i]]} 再点这段可以换句。`;
        }
        const blank=s.pages.indexOf(-1);
        if(blank>=0)return `还有纸条没装入，从「${book.pages[blank][0]}」开始吧。`;
        const link=check(s);
        if(link){const [a,b,reasons]=link;s.warn=[a,b];return reasons[s.pages[a]];}
        s.warn=[];return win(`《${book.title}》装订好了。${book.end[s.pages[0]]}`);
      },
      clue(s){
        const i=s.pages.indexOf(-1);
        if(i>=0)return `先点「${book.pages[i][0]}」装入纸条。所有段落都能换句，读通再合卷。`;
        const link=check(s);
        if(!link)return '读一遍，人物、行动和结尾都能接上了。合卷试读吧。';
        const [a,b,reasons]=link;
        // When two passages both depend on the ending, revise the earlier one.
        const keep=(level===2&&a===1&&b===2)||(level===3&&a===0&&b===4)?b:a;
        const edit=keep===b?a:b;
        return `${reasons[s.pages[a]]} 把「${book.pages[edit][0]}」换成“${book.pages[edit][s.pages[keep]+1]}”`;
      }
    });
  }

  window.IslandGames = [
    {id:'press',name:'字灵印坊',area:'汉字林',topic:'cnc_p287',intro:'交换印版的形旁，让字回到合适的词里。',create:press},
    {id:'match',name:'汉字消消乐',area:'汉字林',topic:'cnc_p090',intro:'隔河拼部件，合成词笺上缺的汉字。',create:match},
    {id:'theatre',name:'成语小剧场',area:'成语城',topic:'cnc_p211',intro:'登台修羊圈、种田、育苗，看看行动怎样改变结局。',create:theatre},
    {id:'poem',name:'古诗画境',area:'诗词山',topic:['cnc_p066','cnc_p110','cnc_p143'],intro:'循着诗句，在三幅山水画里寻景落印。',create:poem},
    {id:'archery',name:'拼音射箭',area:'拼音村',topic:'cnc_p022',intro:'听词辨音，瞄准拼音靶，调好弓力再放箭。',create:archery},
    {id:'history',name:'历史穿越',area:'历史长廊',topic:['cnc_p220','cnc_p221','cnc_p095'],intro:'穿越东汉、隋朝和北宋，接下古代工匠的委托。',create:history},
    {id:'repair',name:'书法修复师',area:'汉字林',topic:'cnc_p002',intro:'从残存的墨迹辨认原字，在田字格中补上缺笔。',create:repair},
    {id:'detective',name:'小小侦探',area:'文曲星君',topic:'cnc_p288',intro:'走访证人，把有用的线索收入案卷，查出唯一答案。',create:detective},
    {id:'story',name:'故事工坊',area:'文曲星君',topic:'cnc_p178',intro:'给小动物编童话，改写情节，收获不同的结局。',create:story}
  ];
}());
