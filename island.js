const timeline=posts.map((_,k)=>k).sort((a,b)=>posts[b][1].localeCompare(posts[a][1]))
function avatar(i){
 if(i>=16)return '<img alt="" class="avatar" src="'+assets[['crab','ferry','books','path','00','villa'][i-16]]+'">'
 return '<span aria-hidden="true" class="avatar" style="background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></span>'
}
function profileLink(i,txt){return '<a href="#now/'+i+'">'+txt+'</a>'}
const visits='<div class="times"><div><small>主楼及西廊</small>09:00 – 16:00</div><div><small>旧暗房开放</small>周六下午</div></div><div class="latest"><h2>庄园消息</h2><details><summary><time>04.10</time>春季摄影展延长开放</summary><p>原定本周撤展的《出发之前》将展至四月底。已寄来回邮信封的朋友，我们会在撤展后依次寄还原件。</p></details><details><summary><time>04.06</time>雨天请从西门入园</summary><p>北坡石阶长了青苔，保洁师傅正在分段清理。推婴儿车的游客请沿西侧缓坡上行。</p></details><details id="route"><summary><time>03.28</time>从南港到庄园的走法</summary><p>海岑南码头乘船至雾雨岛旧港。出渡口左转，沿石阶过两道矮墙，在大树下向西。步行约十五分钟。雾天请先向船务处确认航班。</p></details></div>'
const houseMark='<svg viewBox="0 0 100 52" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 49h98M6 47V21h88v26M3 19l20-9h12L50 2l15 8h12l20 9zM31 48V17L50 6l19 11v31M35 18h30M12 47V31a6 6 0 0 1 12 0v16m14 0V31a5 5 0 0 1 10 0v16m4 0V31a5 5 0 0 1 10 0v16m14 0V31a6 6 0 0 1 12 0v16M6 35h23m42 0h23"/><circle cx="50" cy="13" r="2"/></svg>'
function manor(part=''){
 const href=p=>'#doc/2/'+mode+'/'+enc(query)+'/'+p
 const link=(p,t)=>'<a href="'+href(p)+'">'+t+'</a>'
 const on=part==='visit', ex=part==='west'
 const head='<div class="mh">'+link('',houseMark+'沈家庄园')+'<button aria-label="庄园菜单" aria-expanded="false" onclick="this.nextElementSibling.hidden=!this.nextElementSibling.hidden;this.setAttribute(\'aria-expanded\',!this.nextElementSibling.hidden)"><svg viewBox="0 0 30 24" stroke="currentColor" stroke-width="1.5"><path d="M1 3h28M1 12h28M1 21h28"/></svg></button><div hidden class="mm">'+link('','庄园首页')+link('house','建筑导览')+link('west','西廊摄影展')+link('visit','参观指南')+'<button onclick="gate()">访客登记</button></div></div>'
 const register='<button onclick="gate()">访客服务　↗</button>'
 const hours='<div class="mhours">'+link('visit','开放时间　09:00 — 16:00')+register+'</div>'
 if(ex&&!pressReady())return head+'<div class="exname"><h1>西廊摄影展</h1><p>暂停开放</p></div><div style="padding:24px">档案暂不公开。管理人已在近况发出公告，具体安排请参阅海岑日报的报道。<p><a href="#home">返回雾里搜索</a></p></div>'
 if(ex)return '<div class="exhibit">'+head+'<div class="building walk" role="img" aria-label="通往海边的西廊"></div><div class="exname"><h1>西廊摄影展</h1><button onclick="sectionW(\'work\')">出发之前　→</button></div>'+hours+'<div id="work"><h2>出发之前</h2><p>春季摄影征集展　·　来稿 07</p><div id="print"></div><p class="muted">原件已退回</p><p>庄园修缮主楼时留下了西廊尽头的暗房，周六下午开放参观。</p>'+link('visit','参观须知　→')+'</div></div>'
 if(on)return '<div class="plan">'+head+'<div class="building stair" role="img" aria-label="主楼西侧的楼梯"></div><div class="planner"><h1>到访庄园</h1><details><summary><span>开放时间</span><strong>09:00 — 16:00</strong></summary><p>西廊摄影展免费参观，主楼仅接待预约访客。旧暗房在周六下午开放，室内请勿使用闪光灯。</p></details><button class="mrow" onclick="gate()">'+mini("cal")+'参观预约与访客登记</button><details '+(location.hash.endsWith("/visit/route")?'open':'')+'><summary class="mrow">'+mini('pin')+'交通指南</summary><p>海岑南港乘船至雾雨岛南岸码头，出渡口左转，沿石阶过两道矮墙，在大树下向西。步行约十五分钟，雨天请走西侧缓坡。</p></details>'+link('west',icon('pic')+'近期展览')+'<p>受邀访客请到山下接待处出示邀请函。住宿登记需核对房号与登岛批号，随函附纸已存放于接待台。</p><button class="go" onclick="gate()">受邀访客服务</button></div></div>'
 return estate27(part,head,link,register,visits)
}
function slideHouse(){
 const pic=$('panorama'),i=(Number(pic.dataset.index||0)+1)%3
 pic.dataset.index=i;pic.className='building '+['','walk','stair'][i];pic.setAttribute('aria-label',['主楼花园','西廊','楼梯'][i])
 $('slide').textContent='0'+(i+1)+' / 03　›'
 const caption=document.querySelector('.mcopy')
 caption.querySelector('h1').textContent=['春季开放日','西廊摄影展','到访庄园'][i]
 const a=caption.querySelector('a');a.textContent=['参观预约　→','出发之前　→','参观指南　→'][i];a.href='#doc/2/'+mode+'/'+enc(query)+'/'+(i===1?'west':'visit')
}
function mini(n){
 const d={cal:'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18',pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',love:'M12 21 3 12C-2 4 7 0 12 7 17 0 26 4 21 12Z',comment:'M5 19 3 22l.8-6A9 9 0 1 1 9 20Z',share:'M4 11v10h16V11M12 15V2M7 7l5-5 5 5'}
 return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="'+d[n]+'"/></svg>'
}
function likeLabel(k){return mini('love')+(3+k*13%37+Number(!!state.hearts?.[k]))}
function heart(b,k){state.hearts=state.hearts||{};state.hearts[k]=!state.hearts[k];save();b.setAttribute('aria-pressed',state.hearts[k]);b.innerHTML=likeLabel(k)}
function followUser(i){state.follows=state.follows||{};state.follows[i]=!state.follows[i];save();feed(String(i))}
function sharePost(k){pop('分享动态','<p id="postLink">'+esc(location.origin+location.pathname+'#now/p:'+k)+'</p><button class="go" onclick="copy(\'postLink\')">复制链接</button>')}
function feed(key){
 const prompt=Casebook.prompt(Math.max(progress,state.inn?3:0))
 document.body.className='social';document.title='近况';window.scrollTo(0,0)
 const i=/^\d+$/.test(key)&&people[+key]?+key:-1,q=key.startsWith('q:')?key.slice(2):'',following=key==='friends',postId=/^p:\d+$/.test(key)?+key.slice(2):-1
 if(open24('host24')&&norm(q)===norm(people[11][0])&&!Visit.found('notice24'))Visit.mark('notice24')
 const unlocked=open24('notice24')||Visit.found('code24')||Visit.found('press24')
 const visible=k=>unlocked||posts[k][0]!==11&&!posts[k].some(s=>typeof s==='string'&&s.includes(people[11][0]))
 const found=people.map((p,j)=>j).filter(j=>(j!==11||unlocked)&&norm(q)&&people[j].slice(0,2).some(v=>norm(v).includes(norm(q))))
 const searchForm='<form onsubmit="let v=this.elements.namedItem(&quot;socialquery&quot;).value.trim();go(v?\'now/q:\'+enc(v):\'now\');return false"><button aria-label="搜索用户与动态">'+icon('search')+'</button><input id="socialquery" autocomplete="off" type="search" aria-label="搜索用户与动态" placeholder="姓名、昵称或动态" maxlength="30" value="'+esc(q)+'"></form>'
 let out='<div class="stream"><div class="socialtop"><a href="#now" class="nowlogo"><svg viewBox="0 0 36 32" aria-hidden="true"><path fill="currentColor" d="M4 24A16 14 0 1 1 13 29L1 31Z"/><g fill="white"><circle cx="11" cy="16" r="2"/><circle cx="18" cy="16" r="2"/><circle cx="25" cy="16" r="2"/></g></svg>近况</a>'+searchForm+'</div>'
 if(i===11&&!unlocked){
  app.innerHTML=out+'<div class="sn">该用户仅允许通过完整姓名查找。</div><div class="sn"><a href="#now">返回广场</a></div></div>'
  return
 }
 if(q&&found.length===1&&people[found[0]].slice(0,2).some(v=>norm(v)===norm(q)))return feed(String(found[0]))
 if(q){
  out+='<div class="sn">用户　'+found.length+'<a href="#now">返回广场</a></div>'+found.map(j=>profileLink(j,avatar(j)+'<span><b>'+people[j][1]+'</b><br><small>'+people[j][2]+'</small></span>')).join('')+'<div class="sn">动态</div>'
  const special=posts24(i,q)
  const hits=timeline.filter(k=>visible(k)&&norm(q)&&norm(posts[k][2]).includes(norm(q)))
  out+=special+hits.map(k=>{const [j,time,body]=posts[k];return '<div class="moment">'+profileLink(j,avatar(j)+people[j][0])+'<time>'+time+'</time><p>'+esc(body)+'</p><a href="#now/p:'+k+'">查看原帖 ↗</a></div>'}).join('')
  if(!special&&!hits.length)out+='<p class="sn">没有匹配的动态</p>'
  out+='<div class="sn"><a href="#home">返回雾里搜索</a></div>'
 }else{
 if(i>=0){
 const [n,u,b]=people[i];document.title=u+' · 近况'
 out+='<div class="banner9"><a href="#now">‹　近况</a><button aria-label="查找用户" onclick="go(\'now/find\')">'+icon('search')+'</button></div><div class="bio9">'+avatar(i)+'<button onclick="followUser('+i+')">'+(state.follows?.[i]?'已关注':'＋ 关注')+'</button><strong>'+u+'</strong>'+(n===u?'':'　'+n)+(profileInfo[i]?'<small class=who9>'+profileInfo[i]+'</small>':'')+'<p>'+b+'</p></div>'
 }else if(postId>=0)out+='<div class="sn">动态详情<a href="#now">返回广场</a></div>'
 else out+='<div class="switch9"><a href="#now" aria-current="'+!following+'">广场</a><a href="#now/friends" aria-current="'+following+'">关注</a></div>'
 out+=prompt+posts24(i,q)+profile31(i,Math.max(progress,state.inn?3:0))
 if(i===0&&Visit.found('west07'))out+='<section class="moment"><strong>温言</strong><time>04-12　07:58</time><p>又拍歪了。底下那截我给你裁了，赶紧删一下原帖。</p><blockquote>陆昭　·　原动态已删除</blockquote><button onclick="original33()" style="padding:0;width:100%"><img src="/snaps/9.webp" style="width:100%;max-height:155px;object-fit:cover" alt="登船照"><br>查看原图</button></section>'
 if(i===2)out+=pinned23()
 let count=0
 timeline.forEach(k=>{
 if(!visible(k))return
 const [j,date,body,who,reply,pic]=posts[k]
 if(i>=0&&i!==j||following&&!state.follows?.[j]||postId>=0&&k!==postId||i<0&&!following&&postId<0&&!plaza.includes(k))return
 count++
 const a=people.findIndex(p=>p[0]===who)
 const comments33=j===19&&date==='04-14 16:36'&&prompt?'<details><summary>评论 · 含已删除回复</summary><p>苏晴　那也是我听别人说的。</p><details ontoggle="if(this.open)Visit.mark(&quot;reply33&quot;)"><summary>展开引用的原评论</summary><p>原评论已删除　「村长来接走的吧？」</p><p>林小舟　我只看见蓝雨衣，别把村长两个字记在我这儿。</p></details></details>':''
 out+='<div class="moment">'+profileLink(j,avatar(j)+people[j][1])+'<time>2027-'+date+'</time><p>'+body+'</p>'+(pic?'<button class="image9" onclick="zoomPhoto(this)"><img src="'+(String(pic)==='2'?'/snaps/rain42.webp':pic==='shell'?'/shell.jpg':assets[pic]||'/snaps/'+pic+'.webp')+'" alt="'+(photoNames[pic]||'随手拍')+'"></button>':'')+(who?'<div class="reply" id="reply'+k+'">'+profileLink(a,people[a][1])+'：'+reply+'</div>':'')+comments33+(prompt?'<button class="wyFile" onclick="Casebook.attach('+k+')">收录原帖 ↗</button>':'')+'<div class="actions9"><button class="like" aria-label="喜欢" aria-pressed="'+!!state.hearts?.[k]+'" onclick="heart(this,'+k+')">'+likeLabel(k)+'</button>'+(who?'<button aria-label="展开或收起评论" onclick="let r=$(\'reply'+k+'\');r.hidden=!r.hidden">'+mini('comment')+'1</button>':'')+'<button aria-label="分享动态" onclick="sharePost('+k+')">'+mini('share')+'</button></div></div>'
 })
 if(!count&&!(i===11&&unlocked))out+='<p class="sn">'+(following?'关注的人发布的动态会出现在这里。':'动态不存在。')+'</p>'
 }
 app.innerHTML=out+'<div class="sn"><a href="#s/0/近况">返回搜索结果</a><button onclick="credits()">图片来源</button></div></div>'
 if(i===2&&$('unlock23'))$('unlock23').onsubmit=verify23
 if(i>=0&&i!==11&&!prompt)app.querySelector('.socialtop').hidden=true
 if(key==='find'&&!prompt)$('socialquery').focus()
}
window.addEventListener('storage',event=>{
 if(event.key!=='wuli27')return
 try{
  const next=JSON.parse(event.newValue||'{}')
  const changed=JSON.stringify(state.follows)!==JSON.stringify(next.follows)
  state={stars:[],rot:1,...next}
  if(changed&&/^#now\/(friends|\d+)$/.test(location.hash)){
   const y=window.scrollY
   feed(location.hash.slice(5))
   window.scrollTo(0,y)
  }
 }catch{}
})

const photoNames={shell:"第九张，沙盘里的贝壳",books:"候船室的旧书架",light:"旧港灯塔",path:"北坡",villa:"山间老宅",crab:"寄居蟹",ferry:"靠岸", "00":"沙滩",...["陆昭的生日","甲板上的六个人","谢幕以后","沙发上的两双袜子","车筐里的猫","浅滩上的白鹭","淋雨的小狗","过街","折","末班","并排","雾雨岛","退潮以后"]}

function pinned23(){
 const head='<section class="locked23"><small>置顶　·　陆昭　　04-20 22:17</small><strong>'+(state.inn||Visit.found('registered23')?'雾雨岛，五日':'仅限受邀读者')+'</strong>'
 if(state.inn||progress>=3)return head+'<p>我把那几天写的东西按日期收好了。原件都夹在相应的页里。涉及家属的部分，请不要转发。</p><button onclick="enterBook()">展开系列长文</button></section>'
 const locked=head+'<small>仅持访客联的读者可凭密码查看</small>'
 if(!Visit.found('registered23'))return locked+'<p>未找到本人的庄园访客联。</p></section>'
 return locked+'<p>取件顺序写在历史预约里。请看雪夜0223第三篇的暗房存根，凭回信里的六位取件码打开。</p><button onclick="welcome()">查看我的预约</button><form id="unlock23"><input name="pass" aria-label="长文密码" type="password" autocomplete="off" placeholder="六位数字" inputmode="numeric" required><button>查看</button></form><output role="status"></output></section>'
}
function verify23(e){
 e.preventDefault()
 const form=e.currentTarget,out=form.nextElementSibling
 if(!Visit.found('registered23')||!Visit.found('west07')||!Visit.found('db0')||!Visit.found('db1')){out.textContent='未找到完整的访客联。';return}
 const digits=form.elements.pass.value.normalize('NFKC').replace(/\s/g,'')
 if(digits!=='462915'){out.textContent='密码不符，动态仍为锁定状态。';return}
 state.inn=true;save(false);refreshJourney();tools();feed('2')
}
