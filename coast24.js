const reportNo='HC-20270416-037'
const open24=k=>state.inn||Visit.found(k)
const pressReady=()=>open24('press24')||Visit.found('west07')||Visit.found('registered23')
const port26=[
 ['南岸码头',36,85,'穿过栈桥就是白色候船厅。左手边的服务台可以寄存行李，沿石阶往上走，第一棵大榕树下就是村口。'],
 ['雾雨村',42,52,'老屋巷的石板路绕着榕树拐了两道弯。上午来，在树下买碗鱼丸汤，等渔船回港。'],
 ['沈家庄园',33,16,'登上北坡的长阶，拱廊尽头是旧暗房。花园和主楼按预约开放，开放时间见页末联络信息。'],
 ['旧渔港',87,55,'从村里的联络点往东走，能看见石堤上晒着的渔网。看船请留在岸边，给卸货的小车让路。'],
 ['旧港灯塔',8,32,'沿西坡石阶登上观景台，晴天能望见海岑南港。灯塔已经停用，塔内不开放。'],
 ['海神庙遗址',65,31,'村北的山道旁还留着半截燕尾脊。从石栏外看，屋脊两头向上翘，是这一带老庙常见的样子。'],
 ['海滨沙滩',68,68,'顺着东南面的木栈道下到沙滩。涨潮时北端的礁石会被淹没，回村请原路返回。']
]
function bulletin24(){
 if(!open24('code24'))return go('home')
 Visit.mark('press24')
 document.body.className='tour24';document.title='雾雨岛发生重大刑事案件 · 海岑日报'
 app.innerHTML=`<div class="news24"><div class="bar24"><b>海岑日报</b><button onclick="go('home')">返回雾里</button></div>
 <small>社会　／　本地　　2027年4月16日 21:30</small>
 <h1>雾雨岛发生重大刑事案件</h1>
 <small>本报记者　罗青禾　　${reportNo}</small>
 <p>海岑日报讯　记者今日晚间获悉，4月12日至16日，雾雨岛沈家庄园及旧渔港一带发生重大刑事案件，造成五人死亡。警方已控制一名犯罪嫌疑人，另有一人正在接受调查。</p>
 <p>截至发稿时，岛上滞留的游客已陆续离岛。案件仍在进一步侦办中。</p>
 <figure><div><img src="/manor.png" alt="案发前庄园外景"><span>沈家庄园　／　西廊<br>春季摄影征集展<br>《出发之前》</span></div><figcaption>资料图　四月上旬，庄园门口的展牌。</figcaption></figure>
 <p>记者向主办方核实，展览已暂停接待。参展者可通过沈家庄园官网的西廊摄影展查阅存档。</p>
 <small>海岑日报数字报刊部　·　虚构作品内刊</small><br><button onclick="go('home')">返回雾里搜索 ↗</button></div>`
 window.scrollTo(0,0)
}
function posts24(i,q){
 const person=(n,day,copy)=>'<div class="moment">'+profileLink(n,avatar(n)+people[n][0])+'<time>2027-04-'+day+'</time><p>'+copy+'</p></div>'
 const target=norm(q)
 const notice='这几天的消息我没能一一回复，抱歉。庄园暂停开放，预约过的游客会收到退款。雾雨岛上发生的事，请以警方通报为准。也请别再给遇难者家属打电话了。'
 const report='关于雾雨岛，能公开的部分昨天已经见报。别再传那张所谓的现场照片了，那是去年的民俗节。海岑日报电子版在雾里按稿件编号检索。'
 if(i===11&&(open24('notice24')||Visit.found('code24')||Visit.found('press24'))){
  Visit.mark('notice24')
  return person(11,'18 09:12',notice+'<br><br>老邱　报纸哪儿看？<br>沈承泽　您在近况搜「雾雨岛」，找罗青禾昨天那条。')
 }
 if(i===9&&open24('code24'))return person(9,'17 18:20',report+'<br>'+reportNo)
 if(!target)return ''
 let out=''
 if(open24('notice24')&&(target==='雾雨岛'||open24('code24')&&norm(report+reportNo).includes(target))){
  Visit.mark('code24')
  out+=person(9,'17 18:20',report+'<br><b>'+reportNo+'</b>')
 }
 if(open24('notice24')&&norm(notice).includes(target))out+=person(11,'18 09:12',notice)
 return out
}
