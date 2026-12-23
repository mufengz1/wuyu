function manor36(view,finish,trial=false){
 const key='wy.found.hall36.'+(trial?'preview':'main')
 let draft={}
 try{draft=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(draft))}catch{}}
 const $=id=>view.getElementById(id)
 const tidy=s=>s.normalize('NFKC').replace(/[「」『』\s，。、·]/g,'').toUpperCase()
 const files=[
 ['交接签名','送礼登记、联络点和主厅都用这一页签名留底。','A2　周伯衡　　B3　马天宇\nC7　方海生　　D4　林秀英','送礼　A2、C7、D4\n接应　C7、B3\n主厅　D4、C7\n\n林小舟在联络点只见到蓝雨衣，没看清脸。'],
 ['失物招领','四月 · 平安钱领回联','东柜　外缘完整，穿绿线。\n中柜　两处相邻缺口，白瓷珠一颗，暗红绳。\n西柜　两处缺口分居两侧，白瓷珠一颗。','中柜物件由方海生本人领回。东、西柜仍存。\n\n周伯衡补记　有人会把平安钱送给别人。只凭这枚钱，不能说当时是谁戴着。'],
 ['副匙收据','北坡锁铺　／　四月五日','增配客房副匙一套。签领人　林秀英。\n门锁没有内插销。周伯衡未曾报销此单。','交班簿夹着收据的另一联。背面记着「客房备用，领回后交 C7」，签收栏留的是同一个签号。'],
 ['送餐底单','四月十二、十三日 · 退换菜后','客桌两夜都多了汤和梨。周伯衡在工桌吃饭，两晚都不困。','十二日　甲车送客桌，交餐 D4。\n十三日　乙车送客桌，交餐 D4。\n\n厨房只留了这两联。没有留样化验报告。'],
 ['目击记录','四月十五日 · 主厅','马天宇　「我站在门外，他从我身边挤过去。那件蓝雨衣右边被撕了个口子。程野站里面，拍的是另一边。」','程野的连拍从来人进门一直拍到钱滚进桌下。第一张拍到正脸。吴长根和罗青禾分别看过照片，认出的都是在联络点签 C7 的船工。']
 ]
 view.innerHTML=`<link rel="stylesheet" href="/journal/hall36.css?v=36"><main>
 <header><b>沈家庄园</b><span>内务档案　/　临时调阅</span></header>
 <section><small>温言　　04.15　21:46　　未发出</small><h1>陆昭，帮我核一下。</h1><p>我把三本簿子摊在床上，刚对到最后一行。门外有人说，接人的回来了。</p><p>你帮我看一眼，来接韩默他们的那个人，钥匙是哪儿来的？</p>
 <div class="photo"><button id="zoom" aria-label="放大主厅原图"><img src="/journal/hall36.png" alt="主厅桌下，一截蓝布和一枚系暗红绳的缺口铜钱，绳结穿着白珠。"></button></div>
 <small>程野后来补入　／　主厅连拍 · 末张</small>
 <p class="note">陆昭　「我扯住那一截衣角时，钱就掉在桌子底下。温言的红笔还搁在上面。」</p>
 <h2>同袋原件</h2><div id="rows"></div>
 <form id="check"><h2>交接复核</h2><p>把两个名字写回原来的交接联。村里拿着印样袋，等这张联单找人。</p>
 <label>联络点接应人 · 主厅袭击者<input id="runner" autocomplete="off" maxlength="20"></label>
 <label>领出副匙并经手两晚客餐的人<input id="helper" autocomplete="off" maxlength="20"></label>
 <button class="primary">核对登记并交回底稿　→</button><output id="status" role="status"></output></form>
 <footer>${trial?'<a href="/journal/proof.html">从报馆开始试读</a>　<button id="reset">清空本次试填</button>':'庄园管理处　／　留存副本'}</footer></section>
 <dialog id="big"><button id="close">关闭　×</button><div><img src="/journal/hall36.png" alt="主厅现场原图"></div><a href="/journal/hall36.png" target="_blank" rel="noopener">查看原文件 ↗</a></dialog></main>`
 $('rows').innerHTML=files.map(([name,desc,a,b])=>'<details><summary>'+name+'</summary><small>'+desc+'</small><p>'+a+'</p><p>'+b+'</p></details>').join('')
 $('zoom').onclick=()=>{$('big').showModal();let pane=$('big').querySelector('div');pane.scrollLeft=(pane.scrollWidth-pane.clientWidth)*.59;pane.scrollTop=pane.scrollHeight}
 $('close').onclick=()=>$('big').close()
 for(let k of ['runner','helper']){
  $(k).value=draft[k]||''
  $(k).oninput=()=>{draft[k]=$(k).value;save();$('status').textContent=''}
 }
 if(trial)$('reset').onclick=()=>{draft={};save();manor36(view,finish,true)}
 $('check').onsubmit=e=>{
  e.preventDefault()
  const runner=tidy($('runner').value),helper=tidy($('helper').value)
  const error=s=>{$('status').textContent=s;$('status').scrollIntoView({block:'center'})}
  if(!runner||!helper)return error('交接联少了一位签收人的姓名。')
  if(runner===helper)return error('接应签号和交餐签号不同。')
  if(runner!=='方海生'||helper!=='林秀英')return error('这份交接联与签名留底不符。接应人和交餐人分列在两处。')
  if(!trial){finish();return}
  $('check').innerHTML='<small>试读结束　／　未写入主线进度</small><h2>底稿已交回。</h2><p>正式版接下来会收到沈承泽转交的供述和庄园公告，再读到陆昭当晚的更新。</p>'
  $('check').scrollIntoView({block:'center'})
 }
 view.host.scrollIntoView({block:'start'})
}
let book36=false
function bookReady36(){return book36||Visit.found('leaf36')||played}
function bindBook36(host,notes,frames,images,closing,watched){
 const view=host.shadowRoot||host.attachShadow({mode:'open'})
 let pos=bookReady36()?4:0
 function turn(){
 const last=pos===4
 view.innerHTML=`<link rel="stylesheet" href="/journal/hall36.css?v=36"><div class="album"><div class="paper">${last?'<div class="empty" aria-label="温言留下的空白页"></div>':'<img alt="'+frames[pos][1]+'" src="'+images[frames[pos][0]]+'"><p>'+notes[pos]+'</p>'}<small>${last?'16':String(12+pos)}</small></div>
 <div class="turn"><button id="prev" ${pos===0?'disabled':''}>← 上一页</button><span>请到中间来</span><button id="next" ${last?'disabled':''}>下一页 →</button></div>
 ${last?'<aside><small>温言　·　3 月 28 日的近况</small><p>第十六页给我留着啊，等样书到了，我抱着书拍一张。这次让陆昭拍。</p></aside><p class="closing"></p>':''}</div>`
 if(last){
  view.querySelector('.closing').textContent=closing
  if(!bookReady36()){book36=true;Visit.mark('leaf36')}
 }
 $('seal').hidden=$('readEnd').hidden=!last
 view.getElementById('prev').onclick=()=>{if(pos>0){pos--;turn()}}
 view.getElementById('next').onclick=()=>{if(pos<4){pos++;turn()}}
 }
 turn()
}
