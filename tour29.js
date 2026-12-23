function travel24(){
 document.body.className='tour24'
 const known=open24('host24')||open24('notice24')||open24('press24')
 let stage=known?3:Visit.found('tourRoute29')?(Visit.found('tourMap29')?2:1):0
 let batch=stage>0||Visit.found('batch30')
 const trips=[
 ['西岸','海边摄影','半日','沿着西岸去看灯塔','/view27-0.webp','从码头沿海堤向西，登观景步道看白塔。回程到村口，吃一碗现打的鱼丸汤。',[0,4,1]],
 ['东湾','海边摄影','一日','潮水退到石堤外','/snaps/12.webp','午后从沙滩出发，等渔船归港。记得给相机留一格，天快黑的时候海面会变红。',[6,3,1]],
 ['西岸','建筑漫步','半日','北坡的庭院与老屋','/view27-1.webp','在榕树下喝完早茶，沿旧巷找一找老庙的燕尾脊。最后一段石阶通往庄园。',[1,5,2]]
 ]
 const nav=[['tours','推荐路线'],['atlas','环岛地图'],['boats','渡轮交通'],['faq','出行须知'],['contact','联系我们']]
 const jump=(id,t,c='')=>'<button class="'+c+'" data-to="'+id+'">'+t+'</button>'
 const brand='<svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 35L13 29L20 30L27 22L40 34L50 35M24 25L25 12H31L32 27M22 12H34L28 6ZM3 40Q12 36 21 40T39 40L50 39M9 45Q15 43 23 45T42 45M18 10L6 7M37 10L48 7"/></svg><span>雾雨岛<small>WUYU ISLAND</small></span>'
 const opts=[['去哪一带？','不限区域','西岸','东湾'],['想做什么？','全部体验','海边摄影','建筑漫步'],['留多久？','不限时长','半日','一日']]
 const story='春季推介周　/　团体接待'
 const note='这批客人午饭前就收工。借出的三脚架请在拍完海景后收好，别挡着看日落那一侧的步道。'
 app.innerHTML='<div id="travel29"><div class="tw topbar">'+jump('travel29',brand,'sign')+'<nav>'+nav.map(([id,t])=>jump(id,t)).join('')+'</nav>'+jump('plan','规划行程　→','sun topCTA')+'<button id="hamb" aria-expanded="false" aria-controls="drop">菜单　＋</button><div hidden id="drop">'+nav.map(([id,t])=>jump(id,t)).join('')+'<button data-home>返回雾里搜索 ↗</button></div></div>'+
 '<div class="headland"><div class="tw"><div><small>海 岑 南 港　 /　 春 季 航 线</small><h1>沿着海岸，<br>去雾雨岛走走。</h1><p>走过渔港和石板巷，<br>到西岸看一座白色灯塔。</p>'+jump('tours','看看岛上路线　→','sun')+'</div><span>雾雨岛西岸　·　旧港灯塔</span></div></div>'+
 '<div id="plan"><form class="tw" id="finder">'+opts.map(([label,all,...ls])=>'<label>'+label+'<select><option value="">'+all+'</option>'+ls.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')+'<button class="sun">查找行程　→</button></form></div>'+
 '<div class="tw group29"><span>春季推介周　·　团体访客</span>'+jump('dispatch','查阅随行单　↓')+'</div><div class="tw block" id="tours"><small>春季推荐　 /　 步行与摄影</small><div class="row29"><h2>从哪里出发？</h2><button id="all29">查看全部路线　→</button></div><div id="match29" role="status"></div><div class="cards">'+trips.map(([area,type,dur,name,img,desc],i)=>'<article><img src="'+img+'" alt="'+name+'"><b>'+area+'</b><div><small>'+dur+'　/　'+type+'</small><h3>'+name+'</h3><p>'+desc+'</p><button data-trip="'+i+'">查看路线　→</button></div></article>').join('')+'</div><div id="route29"></div></div>'+
 '<div class="cool"><div id="dispatch" class="tw block feature"><img src="/snaps/9.webp" alt="晨光照进客轮船舱"><div><small>'+story+'</small><h2>从南港寄来的<br>一张随行单</h2><div id="lookup30"><p>请使用登岛回执上印制的接待批号调阅。</p><form id="batchForm"><input aria-label="接待批号" placeholder="接待批号" inputmode="numeric" autocomplete="off" required><button class="sun">调阅　→</button></form><output id="batchError"></output><button id="stub30" class="under">查看旅客留存联　↗</button></div><div id="memo30" hidden><strong>31 批　 /　 领队留言</strong><p>'+note+'</p><p>随行单按区域、活动和时长归档。团体访客请在行程查询中选齐三项，调取当日的接待安排。</p>'+jump('plan','查询春季行程　↑','under')+'</div></div></div></div>'+
 '<div id="atlas" class="tw block feature"><div class="paper29"><img src="/atlas26.png" alt="雾雨岛地图，北上南下">'+port26.map(([name,x,y],i)=>'<button style="left:'+x+'%;top:'+y+'%" data-port="'+i+'" aria-label="'+name+'">'+(i+1)+'</button>').join('')+'</div><div><small>南岸码头　 /　 游客服务中心</small><h2>环岛地图</h2><output id="pins30"></output><div class="pins">'+port26.map(([name],i)=>'<button data-port="'+i+'">0'+(i+1)+'　'+name+'</button>').join('')+'</div><div id="spot29" aria-live="polite"></div><div id="trace"></div></div></div>'+
 '<div class="cool"><div class="tw block" id="boats"><small>海岑船务处　 /　 春季推介周</small><h2>海岑南港 → 南岸码头</h2><div class="boats29"><div><p>南港窗口每日 07:00 开售。以下为推介周上午的出港时刻，航程已包含靠泊时间。</p><strong>4 月 12 日调度通知</strong><p>晨雾影响，08:10 的快船推迟二十分钟开航。其余班次照常。</p></div><div><table><thead><tr><th>船名</th><th>原定开航</th><th>航程</th></tr></thead><tbody>'+[['白帆','07:30',45],['双屿','07:55',35],['海鸥','08:10',25],['南星','08:25',30]].map(([n,t,m])=>'<tr><td>'+n+'</td><td>'+t+'</td><td>'+m+' 分钟</td></tr>').join('')+'</tbody></table></div></div><div id="pick29"></div></div></div>'+
 '<div class="tw block" id="faq"><small>行前准备</small><h2>上岛之前</h2><div class="tips29"><div><h3>01　带好登岛回执</h3><p>旅客留存联请随身携带。参加春季推介周的游客，可以凭票面接待批号查阅随行单。</p>'+jump('dispatch','推介周随行单　↑','under')+'</div><div><h3>02　吃住在村里</h3><p>早船靠岸时，老屋巷的米糕刚煎好。民宿多由老屋改建，有大件行李请事先联系店家接送。</p></div><div><h3>03　西坡步道开放</h3><p>四月八日起，旧港灯塔观景步道恢复通行。灯塔内部不开放，雨天请绕行缓坡。</p></div></div></div>'+
 '<div class="band29"><div class="tw row29"><h2>受邀到访北坡庄园？</h2><div id="resume29"></div></div></div><div id="contact"><div class="tw"><div class="foot29"><div>'+jump('travel29',brand,'sign')+'<p>雾雨岛文旅服务中心</p></div><div><strong>联系我们</strong><p>南岸码头候船厅一层<br>每日 07:00 — 17:00</p></div><div id="host29"></div></div><div class="row29"><button onclick="credits()">图片来源</button>'+jump('travel29','回到顶部 ↑')+'<button data-home>返回雾里搜索 ↗</button></div></div></div></div>'
 const root=$('travel29'),form=$('finder'),fields=[...form.querySelectorAll('select')]
 function scroll(id){$('drop').hidden=true;$('hamb').setAttribute('aria-expanded','false');$('hamb').textContent='菜单　＋';$(id).scrollIntoView({block:'start'})}
 $('hamb').onclick=()=>{const open=$('drop').hidden;$('drop').hidden=!open;$('hamb').setAttribute('aria-expanded',open);$('hamb').textContent=open?'关闭　−':'菜单　＋'}
 $('stub30').onclick=()=>pop('登岛回执','<p>海岑船务处　 /　 旅客留存</p><h3>海岑南港　→　雾雨岛</h3><p>接待批号　<b>31</b>　　印制年份　2027</p><p>靠岸点　26.41, 119.07</p>')
 $('batchForm').onsubmit=e=>{
  e.preventDefault()
  if(e.target.elements[0].value.normalize('NFKC').replace(/\s/g,'')!=='31'){$('batchError').textContent='该批号没有春季团体记录。';return}
  batch=true;Visit.mark('batch30');update();scroll('dispatch')
 }
 const receipt='<strong>4 月 12 日　·　31 批摄影团</strong><p>团体照片的定位记录：早餐在雾雨村，下一张在西岸白塔下。器材托运联留在白塔所在的站点，点击导览图查看。</p>'
 function showTrip(i){
  $('route29').innerHTML='<h3>'+trips[i][3]+'</h3><p>'+trips[i][6].map(j=>port26[j][0]).join('　→　')+'</p>'+jump('atlas','打开导览地图　↓','under')
  scroll('route29')
 }
 function filter(){
  const values=fields.map(x=>x.value),hits=[]
  root.querySelectorAll('.cards article').forEach((el,i)=>{el.hidden=!values.every((x,k)=>!x||trips[i][k]===x);if(!el.hidden)hits.push(i)})
  $('route29').replaceChildren()
  const ok=batch&&values.every(Boolean)&&hits[0]===0
  if(ok&&stage===0){stage=1;Visit.mark('tourRoute29');update()}
  $('match29').innerHTML=ok?receipt+jump('atlas','查看摄影地点　↓','under'):(hits.length?'找到 '+hits.length+' 条路线。':'没有符合这些条件的行程。')+' '+jump('plan','调整条件','under')+' '+jump('dispatch','查看推介周安排','under')
  if(batch&&!stage)$('match29').insertAdjacentHTML('afterbegin','<p>'+(values.every(Boolean)?'与该批次的行程不符。':'团体查询需选齐三项。')+'</p>')
  scroll('tours')
 }
 form.onsubmit=e=>{e.preventDefault();filter()}
 $('all29').onclick=()=>{form.reset();filter()}
 const stamps=[]
 function spot(i){
  root.querySelectorAll('[data-port]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.port===i))
  $('spot29').innerHTML='<strong>'+port26[i][0]+'</strong><p>'+port26[i][3]+'</p>'
 }
 function trace(){
  const note=$('trace')
  $('pins30').textContent=''
  note.innerHTML=stage===1?receipt:stage?jump('boats','查看船班　↓','sun'):jump('dispatch','团体随行单','under')
 }
 function stamp(i){
  spot(i)
  if(stage===1&&i===4){
   $('spot29').insertAdjacentHTML('beforeend','<button id="bag33" class="sun">摄影团 · 器材托运联</button>')
   $('bag33').onclick=()=>{stage=2;Visit.mark('tourMap29');update();scroll('boats')}
  }
  if(stage===1)scroll('spot29')
 }
 function update(){
  trace()
  $('lookup30').hidden=batch;$('memo30').hidden=!batch
  const next=['dispatch','atlas','boats','contact'][stage],label=['查看推介周随行单','查看摄影地点','核对去程船班','查看接待联络'][stage]
  $('tours').previousElementSibling.innerHTML='<span>春季推介周　·　团体访客</span>'+jump(next,label+'　→')
  $('resume29').innerHTML=jump(next,label+'　→','sun')
  $('host29').innerHTML='<strong>沈家庄园　/　参观预约</strong>'+(stage===3?'<p>接待负责人　·　旧通讯录导出件</p><code id="hostCode">\\u6C88\\u627F\\u6CFD</code> <button onclick="copy(\'hostCode\')">复制</button><p>开放安排请查负责人的个人公告。同行相册登记在雪夜0223《出发》里。器材去程：双屿号 07:55。</p>':'<p>团体接待联系人随核定船次列出。</p>'+jump(next,label+'　→','under'))
  $('pick29').innerHTML=stage<2?jump(next,label+'　→','under'):stage===3?'<p>31 批　/　双屿号　·　已核对</p>'+jump('contact','查看接待联络　→','sun'):'<h3>摄影团随行单　/　4 月 12 日</h3><p>器材托运回执　海岑南港 07:55 出港，08:30 抵岛。请按实际承运船名调取接待单。</p><form id="vessel33"><input style="padding:14px;font-size:16px;width:55%" placeholder="承运船名" aria-label="承运船名" required><button class="sun">查接待单</button></form><output id="boatMsg"></output>'
  if(stage===2)$('vessel33').onsubmit=e=>{e.preventDefault();if(e.target.elements[0].value.replace(/[号號\s]/g,'')!=='双屿'){$('boatMsg').textContent='该船未承运此批器材。';return}stage=3;Visit.mark('host24');update();scroll('contact')}
 }
 root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset
  if(d.to)scroll(d.to)
  if('home'in d)go('home')
  if(d.trip!==undefined)showTrip(+d.trip)
  if(d.port!==undefined)stamp(+d.port)
 })
 spot(stamps.at(-1)??0);update();window.scrollTo(0,0)
}
