function estate27(part,head,link,register,visits){
 const rooms=[['主楼','正门上方的拱券一层叠着一层。站在前庭抬头看，二楼的廊柱比底层细一些。','/view27-1.webp'],['西廊','从前庭向左，过花园便是西廊。雨天也能从这里走到主楼。','/stills/2.webp'],['旧暗房','西廊尽头。周六下午开放，入内请关掉闪光灯。','/stills/3.webp'],['花园','沿外墙返回前庭。台阶向南，通往山下的石板路。','/stills/4.webp']]
 const room=rooms[Number(part.slice(-1))]||rooms[0]
 if(/^house[0-3]?$/.test(part))return head+'<div class="house27"><small>建筑导览　 /　 参观动线示意</small><div class="floor27">'+rooms.map((x,i)=>link('house'+i,(x===room?'●　':'')+x[0])).join('')+'</div><img src="'+room[2]+'" alt="'+room[0]+'"><h1>'+room[0]+'</h1><p>'+room[1]+'</p>'+link('west','西廊摄影展　→')+'　　'+link('','庄园首页')+'</div>'
 return head+'<div class="estate27"><img src="/view27-1.webp" alt="北坡庄园拱廊与前庭"><div><small>SHEN RESIDENCE</small><h1>北坡的白房子</h1><p>穿过花园，沿着拱廊往里走。<br>西廊尽头，还留着一间旧暗房。</p>'+link('house','建筑导览　↗')+link('visit','参观指南　↗')+'</div></div><div class="today27"><div>'+link('visit','开放时间　09:00 — 16:00')+register+'</div>'+link('west','<img src="/stills/2.webp" alt=""><span>西廊摄影展<em>出发之前</em></span>↗')+visits+'</div>'
}
function catalog27(){
 const root=app.querySelector('article')
 const list=[['口述史','岛上人家怎样送平安','雾雨村访谈节选',''],['照片','北坡庄园正面','建筑摄影','/stills/5.webp'],['地图','雾雨岛游览图','海岑市 · 海岛地图','/atlas26.png'],['照片','旧港灯塔','沿海航标','/cape26.png']]
 const el=document.createElement('div');el.className='cat27'
 el.innerHTML='<form><input aria-label="馆藏检索" placeholder="检索题名或地点"><button>馆藏检索</button></form><div></div><output></output><section></section>'
 root.prepend(el)
 const q=el.querySelector('input'),listEl=el.querySelector('section')
 let filter='全部'
 function search27(){
  const found=list.filter(x=>(filter==='全部'||filter===x[0])&&norm('雾雨岛'+x.slice(0,3).join('')).includes(norm(q.value)))
  el.querySelector('output').textContent='馆藏目录　 /　 '+found.length+' 件'
  listEl.replaceChildren()
  found.forEach(([type,title,desc,pic])=>{
   const a=document.createElement('button');a.innerHTML=(pic?'<img src="'+pic+'" alt="">':'<b>访谈</b>')+'<span>'+title+'<small>'+type+'　·　'+desc+'</small></span>↗'
   a.onclick=()=>pic?pop(title,'<button style="display:block;width:100%" onclick="zoomPhoto(this)"><img style="width:100%" src="'+pic+'" alt="'+title+'"></button><p>'+desc+'</p>'):root.querySelector('.crumb').scrollIntoView({block:'start'})
   listEl.append(a)
  })
 }
 for(const t of ['全部','口述史','照片','地图']){
  const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',filter===t)
  b.onclick=()=>{filter=t;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x===b);search27()}
  el.querySelector('div').append(b)
 }
 el.querySelector('form').onsubmit=e=>{e.preventDefault();search27()};q.oninput=search27;search27()
}
