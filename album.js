const shots=[
 ['/shore.png','堤岸，三月'],[assets.ferry,'靠岸'],[assets.path,'北坡'],['/sea.png','海岸线'],[assets.light,'旧港灯塔'],[assets.villa,'庄园旧影'],['/shell.jpg','第九张'],[assets['00'],'沙滩']
]
function albumFront(){
return `<div class="wbar"><b>Wen Yan</b><button onclick="showPrints()">照相簿</button><button onclick="$('project').scrollIntoView()">征集信</button><button onclick="myPrint()">我的来稿</button></div>
<div class="orbit"><div class="orbitInner" id="pictures">${shots.map(([url,name],i)=>`<button class="snapshot s${i}" onclick="zoomPhoto(this)"><img alt="${name}" src="${url}"></button>`).join('')}</div>
<div class="wordmark"><small>温言摄影　 /　 合影征集</small><div>请到中间来<svg viewBox="0 0 490 140" aria-hidden="true"><path d="M5 122Q112 98 271 119T485 118" stroke="#ffbd25"/><path d="M281 107C220 160 172 87 229 27S333 33 273 80M428 6l14 -21M454 15l19 -8" stroke="#fa472f"/></svg></div>
<button onclick="myPrint(true)">＋　投一张照片</button></div></div>
<div class="wbelow"><button id="pauseW" onclick="pauseWall(this)">Ⅱ　暂停环绕</button><button onclick="$('project').scrollIntoView()">读温言的信　↓</button></div>`
}
function pauseWall(b){
 let el=$('pictures'),pause=getComputedStyle(el.firstElementChild).animationPlayState!=='paused'
 el.querySelectorAll('button').forEach(v=>v.style.animationPlayState=pause?'paused':'running')
 b.textContent=pause?'▷　继续环绕':'Ⅱ　暂停环绕'
}
function showPrints(){pop('温言的照相簿','<div class="wgrid">'+shots.map(([u,n])=>`<button onclick="zoomPhoto(this)"><img src="${u}" alt="${n}">${n}</button>`).join('')+'</div>')}
async function photoAPI(method,body){
 let id=localStorage.getItem('wenPhotoKey')
 if(!id){id=crypto.randomUUID();localStorage.setItem('wenPhotoKey',id)}
 const res=await fetch('/api/portrait',{method,body:body?JSON.stringify(body):undefined,headers:{'X-Album':id,'Content-Type':'application/json'},cache:'no-store'})
 if(!res.ok||!res.headers.get('content-type')?.includes('application/json'))throw Error('来稿箱暂时无法连接，请稍后重试。')
 return res.json()
}
function pinPhoto(p){
 let b=document.querySelector('.s0.snapshot img')
 if(b){b.src=p?p.img:shots[0][0];b.alt=p?'我的来稿':shots[0][1]}
}
async function albumInit(){
 const note=document.createElement('details');note.className='paper31'
 note.innerHTML='<summary>相纸背面　／　试印 16</summary><p>爸，洗出来那张我没删。你刚从相机后面跑过来，袖口还挂在椅背上，妈在笑，我也在笑。就你一个人在看倒计时。</p><p>下次我来跑。你坐中间。</p><small>温言　铅笔字 · 第十六页先空着</small>'
 document.querySelector('article .imprint')?.before(note)

 if(matchMedia('(prefers-reduced-motion: reduce)').matches)pauseWall($('pauseW'))
 try{let p=await photoAPI('GET');pinPhoto(p)}catch{}
}
async function myPrint(start=false){
 pop('我的来稿','<div id="uploadW">正在打开来稿箱…</div>')
 const panel=$('uploadW')
 let p=null
 try{p=await photoAPI('GET')}catch{panel.textContent='暂时无法打开来稿箱，请稍后重试。';return}
 if(p){
 panel.innerHTML='<img class="proof" alt="我的照片"><strong></strong><p></p><small>已收到 · 仅在本浏览器的照片墙展示，站点管理者可访问存储。</small><button class="red">撤回这张照片</button>'
 panel.querySelector('img').src=p.img;panel.querySelector('strong').textContent=p.by||'未署名';panel.querySelector('p').textContent=p.note
 panel.querySelector('button').onclick=async e=>{if(!confirm('撤回后会从来稿箱删除。确定撤回吗？'))return
 const btn=e.target;btn.disabled=true
 try{await photoAPI('DELETE');pinPhoto(null);panel.textContent='已撤回。';let a=document.createElement('button');a.textContent='重新投稿';a.onclick=()=>myPrint(true);panel.append(a)}catch{btn.disabled=false;alert('撤回未完成，请重试。')}}
 return}
 panel.innerHTML=`<form id="uploadForm"><label>选一张你喜欢的合影<input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" required></label><img class="proof" hidden alt="投稿预览"><label>谁按下了快门？<input name="by" placeholder="昵称即可，可留空" maxlength="24"></label><label>那天的故事<textarea name="note" rows="3" maxlength="240" placeholder="也可以从那天吃了什么说起。"></textarea></label>
 <small>每个浏览器保留一张。图片会压缩并去掉原始拍摄信息，提交后保存在站点服务器，管理者可访问，保存至主动撤回，不向其他玩家展示。可在「我的来稿」撤回。清除浏览器数据会丢失撤回凭据，请先撤回再清除。投稿与游戏进度无关。</small>
 <label class="cons"><input type="checkbox" required>我有权提交这张照片，已得到出镜者同意。</label><output role="status"></output><button class="red" disabled>寄出照片 ↗</button></form>`
 if(start)box.querySelector('h2').textContent='投一张照片'
 const form=panel.querySelector('form'),file=form.querySelector('input'),img=form.querySelector('img'),out=form.querySelector('output'),btn=form.querySelector('button')
 let encoded='',version=0
 file.onchange=async()=>{
 const v=++version,f=file.files[0];btn.disabled=true;img.hidden=true;encoded='';out.textContent=''
 if(!f)return
 if(f.size>20*1024*1024){out.textContent='请选 20 MB 以内的照片。';return}
 const tmp=URL.createObjectURL(f),photo=new Image()
 try{
 photo.src=tmp;await photo.decode();if(v!==version)return
 const c=document.createElement('canvas'),scale=Math.min(1,1500/Math.max(photo.naturalWidth,photo.naturalHeight))
 c.width=Math.max(1,Math.round(photo.naturalWidth*scale));c.height=Math.max(1,Math.round(photo.naturalHeight*scale))
 let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(photo,0,0,c.width,c.height)
 encoded=c.toDataURL('image/jpeg',.84);if(encoded.length>2700000)encoded=c.toDataURL('image/jpeg',.65)
 if(encoded.length>2700000||!encoded.startsWith('data:image/jpeg;base64,'))throw Error()
 img.src=encoded;img.hidden=false;btn.disabled=false
 }catch{if(v===version)out.textContent='无法读取这张图片，请换一张 JPG、PNG 或 WebP 照片。'}finally{URL.revokeObjectURL(tmp)}
 }
 form.onsubmit=async e=>{
 e.preventDefault();if(!encoded||btn.disabled)return
 btn.disabled=file.disabled=true;out.textContent='正在寄出…'
 try{let payload={by:form.elements.by.value.trim(),note:form.elements.note.value.trim(),img:encoded}
 await photoAPI('POST',payload);pinPhoto(payload);panel.textContent='已收到。你的照片已经放进照相簿，随时可以在「我的来稿」撤回。'
 }catch{out.textContent='未确认寄出，请检查网络和浏览器存储权限，重新打开「我的来稿」查看。';btn.disabled=file.disabled=false}
 }
}
