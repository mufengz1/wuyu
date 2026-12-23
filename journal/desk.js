function weavePages(chapter){
 const body=$('body')
 function insert(before,entries,note){
  const text=body.lastChild
  if(!text||text.nodeType!==3)return
  const at=before?text.data.indexOf(before):text.length
  if(at<0)return
  const rest=text.splitText(at)
  const page=document.createElement('aside')
  page.className='leaf'
  page.setAttribute('aria-label','陆昭的夹页')
  function line(tag,value,host=page){
   const node=document.createElement(tag);node.textContent=value;host.append(node);return node
  }
  let last
  for(const [name,date] of entries){
   const id=posts.findIndex(([j,t])=>people[j][0]===name&&date===t)
   if(id<0)continue
   const [,when,copy,who,reply,pic]=posts[id]
   const post=line('div','')
   const link=line('a',name+'　'+when+'　↗',post)
   link.href='../#now/p:'+id;link.setAttribute('aria-label','在近况看'+name+'的原帖 '+date)
   if(pic&&pic!==last){
    const img=document.createElement('img')
    img.src=String(pic)==='2'?'../snaps/rain42.webp':pic==='shell'?'../shell.jpg':'../snaps/'+(pic==='light'?'lighthouse':pic)+'.webp'
    img.alt=({light:'旧港灯塔',shell:'高峻发给女儿的贝壳',0:'陆昭的生日合照',2:'散场后的牵手照'})[pic]||'动态配图'
    post.prepend(img);last=pic
   }
   line('span',copy,post)
   if(reply)line('small',who+'　'+reply,post)
  }
  line('em',note)
  body.insertBefore(page,rest)
 }
 switch(chapter){
 case 3:
  insert('长文一',[['高峻','04-07 19:12'],['高峻','04-12 18:26']],'高峻把手机递给我看。屏幕上方一直是「对方正在输入」。他怕碰掉，手指头只敢捏着手机壳的边。')
  insert('那句「谁扫谁出事」',[['白鹭','04-09 16:28']],'白鹭教我把手机倒过来，镜头贴着地，连脚边的一粒盐也能拍清。她蹲下来给我比画了一遍。我忽然想起昨晚那把扫帚。')
  break
 case 4:
  insert('',[['唐梨','03-11 22:18']],'韩默说他已经试过了。伞一收，咔哒一声，坐在最后一排都听得见。唐梨说那正好，灯就跟着这声灭。')
  break
 case 6:
  insert('短帖 09',[['唐梨','04-05 22:09'],['韩默','04-05 22:13']],'上午，韩默让我把他俩的名字写对。我指着这两条问，那到底是谁先伸的手？两个人同时指了对方。')
  break
 case 8:
  insert('短帖 12',[],'昨晚我还在想，等他们回来，得把那张提词卡还给唐梨。我把它从口袋里掏出来，背面是韩默的字。一个房号，写得比正面还大。')
  break
 case 10:
  insert('旧港分册',[['林秀英','03-03 06:10']],'我问她，小时候拆开过那个布包吗？她说没有。隔了一会儿，她又说，线是她自己缝的，父亲眼神不好。')
  break
 case 11:
  insert('温言把招领处',[['温言','01-28 12:13'],['温言','02-03 00:26']],'她把相册的样稿摊在我膝盖上，嫌我翻得太快。翻到空白那页，她拿手挡了一下。「这页有人了。」')
  break
 case 12:
  insert('信纸背面',[['方海生','03-28 21:13']],'我把那封信翻来覆去看了两遍。六年前，孩子三岁。那张写着「意外」的剪报，也是六年前。两张纸摆在一起，我才看懂林秀英为什么问我孩子今年几岁。')
  break
 case 14:
  if(done===15)insert('',[],'寻人启事上，方守海还是个等爸爸回家的孩子。到了那封手书里，他已经是父亲了。那两个修灯的人，家里也有人等。')
  break
 case 13:
  insert('长文四',[['温言','03-17 23:51'],['陆昭','03-17 23:58']],'那天的合影我有两张。第一张她还在往回跑，椅子空着。她要我删掉。我说我又没拍糊，凭什么。')
  break
 }
 if(chapter===5&&!$('released').hidden){
  $('released').textContent+='\n\n我把「发帖的时间」和「上岛的时间」各写在一行。上一回，我把「没让扫」听成了「不能扫」。这回我想先看看船票。'
 }
}

function missing31(n){
 if(series31[n]&&!Visit.found('read31_'+n))return 'post'
 if(n===6&&!Visit.found('shell31'))return 'shell'
 return ''
}
function card31(n,why){
 const f=$('fx'),gate=$('wyGate')
 $('form').hidden=gate.hidden=true;f.replaceChildren()
 const box=document.createElement('div');box.className='paper31';f.append(box)
 const [j,who,time,title,copy,ps]=series31[n]
 if(why==='post'){
 $('body').textContent='陆昭转发了'+who+'的近况。'
 box.innerHTML='<small>'+time+'　·　仅同行人可见</small><h3>'+title+'</h3><a href="../#now/'+j+'">在'+who+'的主页展开原帖附件</a>';return
 }
 if(why==='shell'){
 box.innerHTML='<h3>'+title+'</h3><p>'+copy+'</p><p>'+ps+'</p><a href="../#home">前往雾里搜索</a>';return
 }
}
