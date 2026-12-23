function lastEdition(host,finish,trial=false){
 const view=host.attachShadow({mode:'open'}),key='wy.found.press34.'+(trial?'try':'story')
 let d={}
 try{d=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(d))}catch{}}
 const el=id=>view.getElementById(id)
 const clean=v=>v.normalize('NFKC').replace(/[\s「」。、，,号日年]/g,'')
 const page=(eyebrow,title,body)=>'<section><div class="k">'+eyebrow+'</div><h2>'+title+'</h2>'+body+'</section>'
 const news=`<figure><div class="photo35"><img src="/journal/proofs1934.png" width="1536" height="1024" alt="六月十七日午后讣告盖有撤字，十八日卯时重排"><button aria-label="放大十七日校样" data-side="0"></button><button aria-label="放大十八日校样" data-side="1"></button></div><figcaption>西廊留存校样　·　轻触任一张放大</figcaption></figure>
 <details><summary>简体释文</summary>六月十七日　／　撤稿<br>沈砚秋先生因病于今日午后辞世。<hr>六月十八日　／　重排<br>沈砚秋先生因病于今日卯时辞世。</details>
 <details><summary>翻看十七日校样背面</summary>申时，沈宅来报丧。酉初急撤，说沈先生醒来讨水喝。次晨七时，家医确认病故，照今晨卯时重排。</details>
 <h3>排字工日记</h3><time>六月十八日　夜</time>
 <p>今天又排了一遍沈先生的讣告。</p><p>傍晚，方家的女人抱着个孩子来登寻人。她说她男人昨晚叫人喊去摇船，再没回来。孩子叫守海，一直盯着我手上的铅字。</p><p>她走后我看了眼钟，六点一刻。伙计问这张单子入哪天的簿子，我说还是照老规矩。她带了几个铜板。我说今天不收钱。</p>
 <time>六月十九日　残页</time><p>昨夜抬轿的阿福来找我。十七日沈先生醒了，家里还怕他熬不过夜。神婆说，找人替了，天亮就好。</p><p>「那人以为叫他去摇船。我看着他们把他按进水里。他穿的蓝布短褂，<strong>左袖</strong>补了一块，沾了水，比别处深。」</p><p>我问，沈先生不也没熬过那一夜吗？阿福说，神婆怪那人心里不肯。</p>`
 const archive={
 17:'沈宅讣告于当日下午撤回，未付印。寻人栏无来稿。',
 18:'沈砚秋讣告重排，刊在二版。寻人栏无来稿。',
 19:'二版刊登寻人一则，东湾失散母女。未见旧港来稿。',
 20:'第三版下半版改登航运公示。原排小广告全部退稿，手稿留在收件簿内。'
 }
 const ledger={
 17:'十六日收 · 商行招工两件。',18:'十七日收 · 沈宅急件，后撤。',19:'十八日午前收 · 东湾寻亲一件。下午五时封版。',
 20:`<small>六月十八日晚至十九日　未刊原稿</small>
 <h3>尋人　·　旧港第二间屋</h3>方德海，十七日晚出门，穿蓝布短褂，左袖新补了一块，布色稍深。知其下落者，烦到旧港第二间屋说一声。家中有人，几时敲门都行。<p>代笔　妻携幼子守海来。免收。</p>
 <hr><h3>尋人　·　南街米行</h3>方德全，十七日离家，蓝布衣，右袖有补丁。见者请告南街米行。<p>代笔　兄长来。已收。</p>
 <hr><h3>尋人　·　旧港西埠</h3>陈阿顺，十八日晨随船未归。左袖缀深蓝布。<p>代笔　长女来。已收。</p>`
 }
 let active=d.checked?3:d.found?2:0
 const tabs=['校样与日记','报馆旧档','编辑来信','补刊清样']
 view.innerHTML=`<link rel="stylesheet" href="/journal/last34.css?v=35"><main><header><b>海岑日报</b><span>地方版　／　特稿</span></header>
 <div class="cover"><small>旧 港 追 记　　1934 — 2027</small><h1>没有刊出的<br>那个人</h1><div>文　罗青禾　　｜　　<span id="state34">校对中</span></div></div>
 <nav>${tabs.map((s,k)=>'<button type="button" data-n="'+k+'">'+s+'</button>').join('')}</nav>
 <div id="desk"></div><footer>海岑日报社　·　数字报刊部${trial?'<button id="reset">重新试读</button>':''}</footer></main>`
 const say=t=>{el('msg').textContent=t}
 function field(id){const e=el(id);e.value=d[id]||'';e.oninput=()=>{d[id]=e.value;save()}}
 function open(n,move=true){
 active=n
 view.querySelectorAll('nav button').forEach((b,k)=>{b.disabled=k===3&&!d.checked;b.setAttribute('aria-current',k===n?'page':'false')})
 if(n===0)el('desk').innerHTML=page('西廊旧字盘　／　报馆留存','同一个人，两张讣告',news+'<button class="go" id="next">查阅当月报纸与收件簿　→</button>')
 if(n===1){
 el('desk').innerHTML=page('报馆旧档　／　民国二十三年','六月合订本',`<p>每日傍晚五时截收次晨来稿。印前撤下的稿子随收件簿保存，按<strong>原定见报日</strong>归档。</p><form id="find"><label>1934 年 6 月 <input id="day" inputmode="numeric" maxlength="12" aria-label="见报日"> 日</label><button>调卷</button></form><div role="status" id="msg"></div><div id="copy"></div>`)
 field('day')
 const lookup=e=>{e?.preventDefault()
 const day=Number(clean(el('day').value).replace(/^(1934[./-]?)?0?6[./月-]/,'').replace(/^六月/,'').replace(/^二十$/,'20').replace(/^十九$/,'19'))
 el('copy').replaceChildren()
 if(!Number.isInteger(day)||day<1||day>30)return say('请填六月的日期。')
 say('')
 el('copy').innerHTML='<h3>六月'+day+'日　报纸缩印本</h3><p>'+(archive[day]||'本期未见相关启事。')+'</p><details id="book"><summary>本期收件簿　／　原件</summary>'+(ledger[day]||'本期没有留存手稿。')+'</details>'
 el('book').ontoggle=()=>{if(day===20&&el('book')?.open){d.found=true;save();if(!trial)Visit.mark('archive43');if(!el('continue34')){const b=document.createElement('button');b.id='continue34';b.className='go';b.textContent='读罗青禾的来信　→';b.onclick=()=>open(2);el('book').append(b)}}}
 }
 el('find').onsubmit=lookup;if(d.day)lookup()
 }
 if(n===2){
 el('desk').innerHTML=page('来信　／　罗青禾　　10:35','我去了一趟旧港。',`<p>陆昭：</p><p>我问了好些人，谁还记得十七日晚上死的那个人。他们都说，沈先生嘛。</p><p>可是沈先生那天醒了。他还要了水喝。</p><p>我想把那则没登成的寻人启事印出来。阿福只记得那件衣裳。帮我对一对排字工的日记，把家属当年留的报信地址也抄给我，好吗？</p><p>未刊件跟着原定见报那一期的收件簿走。那时排字间有条规矩，过了下午五点，就赶不上第二天的早报。</p><form id="edit"><label>寻人启事中的姓名<input id="who" autocomplete="off"></label><label>原稿里的报信地址<input id="addr" autocomplete="off"></label><button class="go">查看补刊清样　→</button></form><div role="status" id="msg"></div>`)
 field('who');field('addr')
 el('edit').onsubmit=e=>{e.preventDefault()
 if(!d.found)return say('报馆尚未调出这份寻人原稿，不能凭口述付印。请先查阅收件簿。')
 if(clean(el('who').value)!=='方德海')return say('请再核对阿福看见的衣袖和来报馆的孩子。')
 if(!/^(?:雾雨村)?旧港(?:的)?第?[二两2]间(?:屋子?|房子?)$/.test(clean(el('addr').value)))return say('姓名对上了。还差家属在未刊原稿里留的报信地址。')
 d.checked=true;save();if(!trial)Visit.mark('checked43');open(3)}
 }
 if(n===3){
 el('desk').innerHTML=page('海岑日报　／　旧港追记','没有刊出的那个人',`<time>罗青禾　　雾雨村</time><p>一九三四年六月十七日，沈砚秋的讣告被撤下。他醒过来了，讨了一口水。次日清晨，他仍因病离世。</p><p>十七日夜里，被叫去摇船的方德海却被按进了水里。第二天，他的妻子抱着儿子守海，到报馆登过一则寻人启事。</p><p>三十四年后，方守海为了救女儿，杀害了两名修灯工。他在家书里，把女儿后来能下床归功于那两条人命。</p><hr><p>那张寻人启事，最后没能见报。</p><p>九十三年后，我们补登他的名字。</p><button class="go" id="print">确认补刊　→</button>`)
 el('print').onclick=()=>{d.published=true;save();if(!trial)Visit.mark('print43');receipt()}
 if(d.published)receipt()
 }
 if(n===0){
 const modal=document.createElement('dialog')
 modal.setAttribute('aria-label','放大校样')
 modal.innerHTML='<div><button id="switch35"></button><button id="close35">关闭 ×</button></div><div class="sheet35"><img src="/journal/proofs1934.png" alt="放大校样"></div><a href="/journal/proofs1934.png" target="_blank" rel="noopener">查看完整原图 ↗</a>'
 el('desk').append(modal)
 let side=0
 const show=k=>{side=k;modal.querySelector('img').style.transform=k?'translateX(-50%)':'none';el('switch35').textContent=k?'← 十七日':'十八日 →';if(!modal.open)modal.showModal()}
 el('switch35').onclick=()=>show(1-side)
 el('close35').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 view.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>show(+b.dataset.side))
 }
 if(el('next'))el('next').onclick=()=>open(1)
 if(move)view.querySelector('nav').scrollIntoView({block:'start'})
 }
 function receipt(){
 el("state34").textContent=trial?"见报预览":"已签发"
 el('desk').innerHTML=page('海岑日报　／　补刊','方德海','<p>旧港渔户。一九三四年六月十七日晚遇害。</p><blockquote>知其下落者，烦到旧港第二间屋说一声。<br>家中有人，几时敲门都行。</blockquote><small>摘自妻子当年未能刊出的寻人启事</small>'+'<button class="go" id="end">打开温言留下的工作底稿　→</button>')
 el('end').onclick=()=>{d.manor=true;save();if(!trial)Visit.mark('hall43');manor36(view,finish,trial)}
 el('desk').scrollIntoView({block:'start'})
 }
 view.querySelectorAll('nav button').forEach((b,k)=>b.onclick=()=>open(k))
 if(trial)el('reset').onclick=()=>{d={};el('state34').textContent='校对中';save();open(0)}
 if(!trial&&d.manor&&d.published)manor36(view,finish,trial)
 else if(d.published)receipt()
 else open(active,false)
 return ()=>!!d.published&&!!d.manor
}
