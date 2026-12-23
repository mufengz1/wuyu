// Remove only the previous in-game query list, preserving saves and bookmarks.
try {
 const saved=JSON.parse(localStorage.wuli27||'{}')
 if(Object.hasOwn(saved,'history')){delete saved.history;localStorage.wuli27=JSON.stringify(saved)}
}catch{}
const Visit=(()=>{
 const pref='wy.scare',seen='wy.once.',prefix='wy.found.'
 const memory=new Map()
 function read(k){try{return localStorage.getItem(k)}catch{return memory.get(k)}}
 function put(k,v){memory.set(k,v);try{localStorage.setItem(k,v)}catch{}}
 const enabled=()=>read(pref)==='yes'
 function modal(id,label){
  const d=document.createElement('dialog');d.id=id;d.setAttribute('aria-label',label);document.body.append(d);return d
 }
 const choice=modal('wyChoice','惊吓设置'),flash=modal('wyFlash','短暂惊吓画面')
 choice.innerHTML='<small>重返雾雨岛</small><h2>开启跳脸惊吓吗？</h2><p>打开部分网页或查看照片时，可能会突然出现占满屏幕的恐怖人脸，共三处。没有尖叫音效。</p><p>关闭后仍可获得全部线索，结局不受影响。随时可在首页更改。</p><div><button value="no" autofocus>关闭跳脸</button><button value="yes">开启跳脸</button></div>'
 const files=['804412bc','e801d974','91da8978'],cache=[]
 let ticket=0,hide
 function stop(){ticket++;clearTimeout(hide);if(flash.open)flash.close();flash.replaceChildren()}
 function sync(){
  if(!enabled())stop()
  const input=document.getElementById('shock')
  if(input)input.checked=enabled()
  document.querySelectorAll('[data-wy-setting]').forEach(el=>el.textContent='跳脸 · '+(enabled()?'开':'关'))
 }
 function set(on){stop();put(pref,on?'yes':'no');choice.close();sync()}
 choice.querySelectorAll('button').forEach(b=>b.onclick=()=>set(b.value==='yes'))
 choice.oncancel=e=>{e.preventDefault();set(enabled())}
 function settings(){stop();if(!choice.open)choice.showModal()}
 function start(){
  sync()
  const input=document.getElementById('shock')
  if(input)input.onchange=()=>{input.checked=enabled();settings()}
  if(!['yes','no'].includes(read(pref)))settings()
 }
 function load(n){
  if(!enabled()||read(seen+n))return
  if(!cache[n]){let img=new Image();img.alt='';img.src='stills/'+files[n]+'.webp';cache[n]=img}
  return cache[n]
 }
 async function play(n,delay,ok){
  stop()
  const img=load(n),id=ticket
  if(!img||choice.open||document.hidden)return
  const limit=performance.now()+delay+700
  try{await Promise.all([img.decode(),new Promise(r=>setTimeout(r,delay))])}catch{cache[n]=null;return}
  if(id!==ticket||!enabled()||document.hidden||choice.open||read(seen+n)||performance.now()>limit||!ok())return
  flash.replaceChildren(img);flash.showModal();put(seen+n,'1')
  hide=setTimeout(stop,[460,560,410][n])
 }
 flash.onclick=stop
 flash.oncancel=stop
 for(const k of ['pagehide','hashchange','popstate'])window.addEventListener(k,stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pageshow',sync)
 window.addEventListener('storage',e=>{if(e.key===pref)sync()})
 function mark(key){if(key){put(prefix+key,'1');window.dispatchEvent(new Event('wyUpdate'))}}
 function reset(){
  try{localStorage.removeItem('wy.meal28')}catch{}
  for(const k of [...memory.keys()])if(k.startsWith(prefix)||k.startsWith(seen))memory.delete(k)
  try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix)||k.startsWith(seen))localStorage.removeItem(k)}catch{}
  stop()
 }
 function remove32(k){memory.delete(prefix+k);try{localStorage.removeItem(prefix+k)}catch{}window.dispatchEvent(new Event('wyUpdate'))}
 return {play,load,stop,start,settings,sync,mark,reset,remove32,found:k=>!!read(prefix+k)}
})()

// Statements can be read earlier. Filing one requires a matching open question.
const Casebook=(()=>{
 const list=[
 [3,'小满','04-12 18:33','前台只记了来电，没记白鹭的原话。那把扫帚当时握在谁手里？','白鹭只想拍照。当晚，前台接到三个电话，都在问扫了盐会怎样。'],
 [5,'叶蓁','04-12 17:12','那张照片到底是哪天发的？','她那天下午就在村口。可动态会补发，还是得看船票到底核销了哪一张。'],
 [7,'马天宇','04-14 15:54','柜台那两支笔都没水。借出笔的人当天下午还在找人捎笔。','原帖附在更正单后。'],
 [7,'林小舟','04-14 16:36','签字有人作证。后来那件雨衣，究竟是谁亲眼看见的？','更正写在当天下午，和联络点值班簿是同一天。']
 ]
 const extracts={
 '小满':'“先别扫，我觉得挺好看的，先拍几张照片。”',
 '叶蓁':'“村口往下走，石头缝里好多寄居蟹。”',
 '马天宇':'“更正单他俩用我的笔签的。”',
 '林小舟':'“他俩跟穿蓝雨衣的人走了。我没看见脸。别把名字记在我那一栏。”'
 }
 const events=[
 ['登岛前','陆昭受沈先生之邀，调查两张日期相差一天的讣告。温言和他同行。'],
 ['信末','邀约指向海岑南港。回执上的目的地是雾雨岛。'],
 ['4 月 12 日 · 登岛','陆昭住进 207，温言住在隔壁。高峻、白鹭、韩默和唐梨与他们同船。'],
 ['4 月 12 日夜至次日','高峻死在反锁的 201。白鹭只说想拍照，传到前台，已经变成了不能扫盐。连续两晚，客桌都比工桌多了汤和梨。'],
 ['4 月 13 日夜至次晨','白鹭也遇害了。前两夜值班的周伯衡吃工桌，没有发困。登记副联把韩默和唐梨的房间写反，两人要下山核对。'],
 ['4 月 14 日 · 上午','程野、叶蓁第一天就到了。他们为了保护旧案采访对象，隐瞒了在村里过夜的事。'],
 ['4 月 14 日 · 下午','205 和 206 门前同时出现标记。韩默和唐梨已经下山，联络点说两人被接走了。'],
 ['4 月 15 日 · 清晨','韩默和唐梨在旧渔港被发现。没有目击者认出村长，吴长根当晚一直在找人。'],
 ['一张没有日期的底片','温言留下的年款，把调查引向 1968 年的雾雨村。'],
 ['两版报道','1968 年两名灯塔检修工遇难。2021 年旧渔港又死了一名调查者。删改痕迹指向船工方海生，还不能据此定罪。'],
 ['方家手书','方守海承认当年为救女儿林秀英害死了两个人。林秀英病情好转后，家人把好转归功于替命。方海生是她的侄子。'],
 ['4 月 15 日 · 下午','温言房前也出现了标记。方海生登记过的旧钱有两处缺口和一粒白瓷珠，普通平安钱并不具备这些特征。'],
 ['给孩子的信','六年前孩子接受手术，方海生却把好转归功于旧渔港的死亡。孩子复发后，他相信凑齐五双眼睛就能救孩子。'],
 ['4 月 16 日 · 清晨','温言在主厅遇袭。送礼、接应和主厅三处交接都留有 C7 的签号。'],
 ['4 月 16 日 · 傍晚','十七日的讣告是误报。那晚被害的是方德海，沈砚秋次晨病故。多年后，方德海的儿子方守海、曾孙方海生又信了同一种说法。方海生被捕。温言没能活下来。']
 ]
 const key=r=>'statement.'+r[1]
 const waiting=n=>list.filter(r=>r[0]===n&&!Visit.found(key(r)))
 const current=n=>waiting(n)[0]
 const questions=n=>waiting(n).map(a=>a[3]).join('<br>')
 const saved=n=>list.filter(r=>r[0]===n&&Visit.found(key(r)))
 function attach(k){
  const n=Math.max(+readLocal('wuyu11',0),state.inn?3:0),r=current(n)
  if(!r||!Visit.found('question'+n))return
  const [j,date]=posts[k]
  const hit=list.find(a=>a[0]===n&&a[1]===people[j][0]&&a[2]===date)
  if(!hit){msg('这条动态无法核对当前记录。');return}
  if(Visit.found(key(hit))){msg('原帖已经收好。');return}
  if(hit[1]==='林小舟'&&!Visit.found('reply33')){msg('原帖有一条更正，展开评论里的引用后可一并收录。');return}
  Visit.mark(key(hit));location.assign('journal/#statements')
 }
 function prompt(n){
  const r=current(n)
  return r&&Visit.found('question'+n)?'<aside class="wySource"><small>近况 · 同行记录</small><p>'+questions(n)+'</p><a href="journal/">返回长文</a></aside>':''
 }
 function render(n,block){
  const r=current(n),old=saved(n)
  block.hidden=!r&&!old.length
  if(r)Visit.mark('question'+n)
  block.innerHTML=old.map(a=>'<p><small>近况 · '+a[1]+'　'+a[2]+'</small>'+extracts[a[1]]+'<br>'+a[4]+'</p>').join('')+(r?'<p>'+questions(n)+'</p><a href="./#now/find">近况　／　查看动态 ↗</a>':'')
 }
 function story(n){
  return n?'<details class="wyStory"><summary>案情回顾　·　'+n+' 条</summary>'+events.slice(0,n).map(([date,t],j)=>'<p><small>'+date+'</small>'+t+'</p>').reverse().join('')+'</details>':''
 }
 return {current,saved,attach,prompt,render,story}
})()

// 限读动态和原始附件共用进度
const series31={
 6:[7,'程野','04-14 16:42','走廊那卷','底片寄给叶蓁了。她在海岑自然馆做借展，顺手让运展品的车捎了一趟。登记的展品就是高老师发给女儿看的那枚螺壳。','借展单没写门牌。去雾里搜「自然馆」，有采集记录和这趟车的回单。'],
 8:[9,'罗青禾','04-15 08:10','旧港冲印簿','老秦说底片跟庄园的那张洗在一块儿。我问他是哪年，他说照片背后有修灯师傅写的字。','送洗日期比拍摄晚了一个月。'],
 12:[9,'罗青禾','04-15 17:02','更正一处时间','我把医院的回执摊开，又给孩子父亲打了电话。他说，手术那天他就知道孩子能好了。可我翻到他第一次寄来的信，才发现那天他只知道旧港出了事。','手术在前，复诊在后。医院只记下了病情变化。信里那句「救了他」，是父亲自己的解释。'],
 13:[0,'温言','04-15 21:46','两张透明纸','陆昭，我把签号和圈记拆开存了，一张留在送礼登记簿，一张放回程野的印样袋。两边按同一套签号登的。','三行里都有的那个人，今晚也在主厅。记得先把原件给村里。']
}
function profile31(id,n){
 return Object.entries(series31).reverse().map(([k,[j,name,t,title,body,ps]])=>{
 if(j!==id||n<+k||(n===+k&&(+k===8&&!Visit.found('db48')&&!readLocal('rte11',{}).trail?.includes(48))))return ''
 return '<section class="moment"><strong>'+name+'</strong><time>2027-'+t+' · 仅同行人可见</time><h3>'+title+'</h3><p style="white-space:pre-line">'+body+'</p><p>'+ps+'</p><button class="outline" onclick="Visit.mark(\'read31_'+k+'\');location.assign(\'journal/?post='+k+'\')">'+(n>+k?'重读附件':'展开原帖附件')+'</button></section>'
 }).join('')
}
function exhibit31(){
 const host=document.querySelector('article .imprint')
 if(!host||Math.max(progress,state.inn?3:0)<6||!Visit.found('read31_6'))return
 const wrap=document.createElement('section')
 host.before(wrap)
 wrap.style.cssText='margin:24px 0;padding:20px;border:1px solid #c9d7e1;color:#17374f'
 wrap.innerHTML=`<small>海岑自然馆　／　馆藏借展</small><h2>海边捡来的房子</h2><img src="shell.jpg" alt="高峻拍下的借展螺壳" style="max-width:100%"><details><summary>采集记录 · 空螺壳</summary><p>旧渔港防波堤内侧。高峻借给春季自然课的教具，壳内留着蓝色的「小高」两字。归还前由叶蓁代收。</p><p>教学组借展单　海岸课堂</p></details><details><summary>四月巡展 · 查询运送回执</summary><form><input aria-label="借展单上的项目名称" style="padding:10px;max-width:100%" placeholder="借展项目名称" required><button>查回执</button></form><p role="status"></p></details>`
 wrap.querySelector('form').onsubmit=e=>{e.preventDefault();let ok=e.target.elements[0].value.replace(/[「」《》\s]/g,'').includes('海岸课堂')
 if(ok)Visit.mark('shell31')
 wrap.querySelector('[role=status]').innerHTML=ok?'4 月 14 日　16:40　北坡庄园 · 后门。随车附带程野底片一袋。庄园内部按交接地点查收。<br><a href="journal/?post=6">返回程野的原帖</a>':'未找到该项目，请核对采集记录。'}
}
