(()=>{
const scenes=[
[0,'样书到了。温言爸爸打电话来问我。','陆昭','相册编排｜温言\n临时工｜陆昭',null],
[7,'“这回，里头有我了吧？”'],
[14,'家里那张全家福是他拍的。就少他一个。'],
[21,'我生日那天，温言把自拍定了十秒。','陆昭','摄影｜温言\n摄影｜程野　叶蓁\n摄影｜马天宇',0],
[28,'跑回来，正好坐我手上。'],
[35,'我趁机要走了她那颗草莓。'],
[42,'唐梨在剧团招人，躲幕布后头收伞。','陆昭','村史整理｜林小舟　苏晴\n题签｜周伯衡\n校对｜罗青禾',2],
[49,'没台词，管一顿饭。'],
[56,'韩默在底下回了三个字。'],
[62,'“几点到”'],
[69,'白鹭教外婆拍灯塔，教了一下午。','陆昭','故事与制作｜雪夜0223\n网页协作｜ChatGPT','lighthouse'],
[76,'洗出来，塔还是缺了半截。'],
[83,'“我拍你呢。塔有什么好看的？”'],
[90,'小高工寄来的画，右下角有一块擦破了。','陆昭','谢幕曲｜Touching Moments Three – Deeper\n作曲与演奏｜Kevin MacLeod\n授权｜CC BY 4.0',null],
[98,'她给房子画了两双鞋，高峻给擦掉一双。'],
[105,'“那这双淋湿了，它换哪双呀？”'],
[112,'补回去那双，鞋底一看就是拿尺子画的。'],
[119,'程野寄来的照片，背面写着“叶蓁拍的”。','陆昭','《请到中间来》｜来稿致谢\n　｜小高工\n　｜白鹭的外婆\n　｜学生剧团\n　｜程野　叶蓁',9],
[127,'翻过来一看，程野自己站在镜头前。'],
[135,'温言，我也学会了。'],
[142,'现在每收到一张合照，我都问一句。','陆昭','特别鸣谢｜读到这里的你',1],
[150,'“那天，还有谁去了？”'],
[158,'今天去你家吃饭，你爸把相册拿出来了。','陆昭','',null],
[166,'我夹在第十六页的那张自拍，他看了半天。'],
[174,'“怎么站那么偏？”'],
[181,'我说，习惯了。'],
[188,'他把照片往左挪了挪。'],
[195,'“这样好。右边还能贴一张。”'],

[0,'后来，在另一座城市的医院里。'],
[6,'“妈，明早八点做手术。你怎么把东西都收了？”'],
[14,'“你舅找人算过了，明天日子不好。”'],
[21,'“你以前也不信这个呀。”'],
[27,'“我是不信。”'],
[33,'“可万一呢？”'],
[38,'以下为真实报道与法院公开案例。'],
[43,'河北盐山　·　新京报　2019.03.10','报道','',null,['yanch39','男子听“半仙”鞭打妻子致死续：半仙家庙被拆','https://news.sina.cn/sh/2019-03-10/detail-ihrfqzkc2654266.d.html']],
[53,'福建福清　·　澎湃新闻　2023.07.20','报道','',null,['fuqing39','港头镇阻拦送葬现象调查：称死人过村影响风水，已现多起冲突','https://www.thepaper.cn/newsDetail_forward_23872420?commTag=true']],
[63,'河北赵县　·　最高人民法院　2023.12.27','报道','',null,['casehebei38','于某非法行医案——利用封建迷信开具含有毒物成分的药方致人死亡','https://www.court.gov.cn/zixun/xiangqing/421692.html']],
[74,'故事结束了。这样的故事还在发生。','尾声'],
[82,'重返雾雨岛']
]
const cut=scenes.findIndex((s,i)=>i&&s[0]===0)
const license='<a href="https://incompetech.com/" target="_blank" rel="noopener">Touching Moments Three - Deeper Kevin MacLeod (incompetech.com)</a><br>Licensed under Creative Commons: By Attribution 4.0<br><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">https://creativecommons.org/licenses/by/4.0/</a>'
const host=document.getElementById('cinema'), root=host.attachShadow({mode:'open'}), get=id=>root.getElementById(id)
const transcript=document.getElementById('text37')
transcript.innerHTML='《请到中间来》　陆昭<br><br>'+scenes.map((s,i)=>(i===cut?'<br>另一座城市<br><br>':'')+s[1]).join('<br>')+'<br><br>'+scenes.filter(s=>s[3]).map(s=>s[3].replaceAll('｜','　').replaceAll('\n','<br>')).join('<br>')+'<br><br>新闻与案例原文<br>'+scenes.filter(s=>s[5]).map(s=>'<a href="'+s[5][2]+'" target="_blank" rel="noopener">'+s[1]+'　'+s[5][1]+'</a>').join('<br>')+'<br>截图仅节选标题，版权归原发布方。散场后的牵手照为虚构场景生成配图。<br><br>谢幕曲使用原曲乐段复奏及交叉淡化剪辑。<br>'+license+'<br><br>'
root.innerHTML=`<link rel="stylesheet" href="/journal/roll37.css?v=42"><audio preload="none" src="/journal/deeper38.mp3"></audio>
<main tabindex="-1"><section><div id="left"><div id="pic"></div><div id="words"></div></div><aside></aside></section>
<div id="note" role="status"></div>
<footer><input id="bar" type="range" min="0" max="261" step=".1" value="0" aria-label="谢幕进度">
<nav><button id="back">上一幕</button><button id="pause">暂停</button><button id="next">下一幕</button><button id="again">重播</button><button id="full">全屏</button><button id="exit">返回</button></nav></footer></main>`
const song=root.querySelector('audio'),stage=root.querySelector('main'),aside=root.querySelector('aside'),words=get('words'),pic=get('pic'),bar=get('bar')
let stamp=0,t=0,idx=-1,group=-1,paused=true,end=false,loop=0,hide,quiet=false,prior,finish
const tail=288.65,total=tail,clock=i=>i>=scenes.length?total:scenes[i][0]+(i>=cut?201:0)
bar.max=total
const fade=(v,d)=>matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.max(0,Math.min(1,v/1.25,(d-v)/1.25))
const assets41=new Map()
function warm41(){
 scenes.forEach((scene,g)=>{
  const report=scene[5],key=scene[4]
  if((!report&&key==null)||assets41.has(g))return
  const img=new Image()
  img.alt=report?report[1]:''
  img.decoding='sync'
  const asset={node:img,ready:false}
  assets41.set(g,asset)
  if(report){
   const a=document.createElement('a'),label=document.createElement('span')
   a.href=report[2];a.target='_blank';a.rel='noopener noreferrer';a.onclick=freeze
   label.textContent='阅读原文 ↗';a.append(img,label);asset.node=a
  }
  const loaded=new Promise(resolve=>{img.onload=img.onerror=resolve})
  img.src=report?'/journal/'+report[0]+'.jpg':'/snaps/'+(key===2?'rain42':key)+'.webp'
  asset.promise=Promise.race([loaded.then(async()=>{
   if(img.naturalWidth&&img.decode)await img.decode().catch(()=>{})
  }),new Promise(resolve=>setTimeout(resolve,12000))]).then(()=>{
   if(!img.naturalWidth)img.hidden=true
   asset.ready=true
  })
 })
}
function paint(){
 let i=scenes.length-1
 while(i&&clock(i)>t)i--
 let g=i
 while(g>0&&scenes[g][2]===undefined&&g!==cut)g--
 const scene=scenes[g]
 if(group!==g){
  group=g
  aside.innerHTML=(scene[3]||'').split('\n').filter(Boolean).map(l=>{const [role,name]=l.split('｜');return '<div><small>'+role+'</small>'+name+'</div>'}).join('')
  const media=assets41.get(g)
  pic.replaceChildren()
  stage.classList.toggle('press',!!scene[5])
  if(media){
   pic.append(media.node)
   if(!media.ready) media.promise.then(()=>{if(group===g&&!host.hidden)paint()})
  }
  stage.classList.toggle('solo',!scene[3])
 }
 const media41=assets41.get(g)
 const ready41=!media41||media41.ready
 get('left').style.visibility=ready41?'visible':'hidden'
 let n=g+1
 while(n<scenes.length&&n!==cut&&scenes[n][2]===undefined)n++
 aside.style.opacity=pic.style.opacity=fade(t-clock(g),clock(n)-clock(g))
 if(i!==idx){idx=i;words.textContent=scenes[i][1];words.className=i===scenes.length-1?'title':''}
 words.style.opacity=i===scenes.length-1?Math.max(0,Math.min(1,t-clock(i))):fade(t-clock(i),(i+1===scenes.length?total:clock(i+1))-clock(i))
 bar.value=t
}
function controls(){clearTimeout(hide);stage.classList.add('show');get('pause').hidden=end;get('pause').textContent=paused?'继续':'暂停'
if(!paused)hide=setTimeout(()=>stage.classList.remove('show'),2600)}
function freeze(){paused=true;song.pause();cancelAnimationFrame(loop);controls()}
function frame(now){
 if(paused)return
 if(!quiet&&t<tail)t=song.ended?tail:Math.min(tail,song.currentTime)
 else t=Math.min(total,t+Math.max(0,now-stamp)/1000)
 stamp=now;paint()
 if(t>=total){end=true;freeze();finish();return}
 loop=requestAnimationFrame(frame)
}
function play(at=t){
 cancelAnimationFrame(loop)
 if(at>=total)at=0
 t=at;end=false;paused=false;stamp=performance.now();get('note').textContent=''
 if(t<tail&&!quiet){
 try{song.currentTime=t}catch{}
 song.play().catch(e=>{
 if(paused||host.hidden||e.name==='AbortError'||t>=tail)return
 freeze();get('note').innerHTML='音乐未能播放。<button id="retry">重试</button><button id="silent">静音观看</button>'
 get('retry').onclick=()=>{song.load();play()};get('silent').onclick=()=>{quiet=true;play()}
 })
 }else song.pause()
 paint();controls();loop=requestAnimationFrame(frame)
}
function toggle(){paused?play():freeze()}
function leave(){freeze();if(document.fullscreenElement===host)document.exitFullscreen();host.hidden=true;document.body.style.overflow=prior||'';document.getElementById('seal').focus()}
get('pause').onclick=toggle
get('next').onclick=()=>play(clock(Math.min(idx+1,scenes.length-1))+.5)
get('back').onclick=()=>play(clock(Math.max(0,idx-1))+.5)
get('again').onclick=()=>{quiet=false;play(0)}
get('exit').onclick=leave
get('full').hidden=!host.requestFullscreen
get('full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():host.requestFullscreen()).catch(()=>get('full').hidden=true)}
bar.oninput=()=>{freeze();t=+bar.value;paint()}
bar.onchange=()=>play(Math.min(total-.1,+bar.value))
stage.onclick=e=>{if(!e.target.closest('button,input,footer,a'))controls()}
stage.onpointermove=controls
stage.addEventListener('focusin',controls)
stage.onkeydown=e=>{controls();if(e.key==='Escape')leave();if(e.key===' '&&e.target===stage){e.preventDefault();toggle()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!host.hidden&&!paused)freeze()})
window.showRoll37=cb=>{warm41();finish=cb;prior=document.body.style.overflow;document.body.style.overflow='hidden';host.hidden=false;stage.focus();quiet=false;play(0)}
})()