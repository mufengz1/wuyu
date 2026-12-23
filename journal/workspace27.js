function shelf27(){
 const pane=$('library27'),sel=$('nav').querySelector('select')
 pane.replaceChildren()
 const add=(t,s,host=pane)=>{const n=document.createElement(t);n.textContent=s;host.append(n);return n}
 add('small','近况　 /　 同行人')
 add('h2','重返雾雨岛')
 const current=add('details','');current.open=true
 add('summary','系列长文　'+sel.options.length,current)
 for(const [j,opt] of [...sel.options].entries()){
  const b=add('button',opt.textContent,current)
  b.setAttribute('aria-current',String(i===j))
  b.onclick=()=>{if(i!==j){sel.value=opt.value;sel.dispatchEvent(new Event('change'))}$('title').scrollIntoView({block:'center'})}
 }
 const pictures=[...$('body').querySelectorAll('.leaf img')]
 if(pictures.length){
  const folder=add('details','');folder.open=true;add('summary','本篇照片　'+pictures.length,folder)
  const row=add('div','',folder)
  for(const img of pictures){
   const a=add('button','',row);a.append(img.cloneNode());a.onclick=()=>img.scrollIntoView({block:'center'})
  }
 }
 if(done){
  const clips=add('button','剪报与附件　↗')
  clips.onclick=()=>{$('shelf').parentElement.open=true;$('filterShelf').scrollIntoView({block:'center'})}
 }
 add('small','正文　'+$('body').textContent.replace(/\s/g,'').length+' 字')
}
function ledgers27(panel,table,sheets){
 panel.classList.add('kitchen27')
 const header=document.createElement('header')
 header.innerHTML='<strong>沈家庄园　|　内务管理</strong><small>餐饮部　 /　 交接记录</small>'
 panel.prepend(header)
 const filter=document.createElement('div')
 filter.innerHTML='<select aria-label="送餐日期"><option value="">全部日期</option><option value="12">04-12</option><option value="13">04-13</option></select><select aria-label="送餐车"><option value="">全部车辆</option><option value="甲">甲车</option><option value="乙">乙车</option></select><button type="button">重置</button><small aria-live="polite"></small>'
 const [date,cart]=filter.querySelectorAll('select')
 function update(){
  let count=0
  ;[...table.children].forEach((row,j)=>{
   const [d,c]=sheets[j];row.hidden=!!((date.value&&date.value!==d)||(cart.value&&cart.value!==c))
   if(!row.hidden)count++
  })
  filter.querySelector('small').textContent='厨房原签　 /　 '+count+' 条　　墙钟时间 · 菜品 · 送达桌'
 }
 date.onchange=cart.onchange=update
 filter.querySelector('button').onclick=()=>{date.value=cart.value='';update()}
 table.before(filter);update()
}
function files27(){
 const old=$('inbox27');if(old)old.remove()
 if($('site').selectedIndex!==1||done<3)return
 const list=document.createElement('details');list.id='inbox27'
 const title=document.createElement('summary');title.textContent='内务管理　 /　 已调阅文件';list.append(title)
 for(const n of trail.filter(n=>db[n]?.[3]===1)){
  const detail=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p')
  s.textContent=db[n][0];p.textContent=db[n][2];detail.append(s,p);list.append(detail)
 }
 if(list.children.length===1)list.append('暂无调阅记录')
 $('result').before(list)
}
