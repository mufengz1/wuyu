const journeyDB=[["26.41,119.07", "雾里搜索"], ["雾雨岛", "雾里搜索"], ["沈家庄园", "雾里搜索"], ["雾雨村", "雾里搜索"], ["海神传说", "雾里搜索"], ["废弃灯塔", "雾里搜索"], ["海神庙遗址", "雾里搜索"], ["旧渔港", "雾里搜索"], ["老屋巷", "雾里搜索"], ["文旅推介周", "雾里搜索"], ["陆昭", "雾里搜索"], ["温言", "雾里搜索"], ["高峻", "雾里搜索"], ["白鹭", "雾里搜索"], ["韩默", "雾里搜索"], ["唐梨", "雾里搜索"], ["程野", "雾里搜索"], ["叶蓁", "雾里搜索"], ["沈承泽", "雾里搜索"], ["罗青禾", "雾里搜索"], ["沈砚秋", "雾里搜索"], ["方德海", "雾里搜索"], ["旧报", "雾里搜索"], ["六年前", "雾里搜索"], ["2021年坠崖", "雾里搜索"], ["1968年雾雨村", "雾里搜索"], ["庄园公告", "庄园内部"], ["晚宴菜单", "庄园内部"], ["客人日志", "庄园内部"], ["值班记录", "庄园内部"], ["客房登记簿", "庄园内部"], ["仆人排班", "庄园内部"], ["失物招领", "庄园内部"], ["标记照片", "庄园内部"], ["盐圈", "庄园内部"], ["贝壳", "庄园内部"], ["标记", "庄园内部"], ["汤", "庄园内部"], ["安眠药", "庄园内部"], ["备份钥匙", "庄园内部"], ["配钥匙", "庄园内部"], ["五金铺", "庄园内部"], ["钥匙串", "庄园内部"], ["后门", "庄园内部"], ["迟到", "庄园内部"], ["船票", "庄园内部"], ["铜钱", "庄园内部"], ["平安钱", "庄园内部"], ["村史底片", "庄园内部"], ["被压的稿件", "庄园内部"], ["方守海", "庄园内部"], ["夜雾", "庄园内部"], ["停航", "庄园内部"], ["邀请函", "近况长文"], ["旧信", "近况长文"], ["太爷爷", "近况长文"], ["餐桌", "近况长文"], ["互疑", "近况长文"], ["守夜", "近况长文"], ["埋伏", "近况长文"], ["衣角", "近况长文"], ["六八年", "近况长文"], ["灯塔检修工", "近况长文"], ["又来了", "近况长文"]]
function readLocal(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function refreshJourney(){
 const current=readLocal('wuli27',state)
 state={stars:[],rot:1,...current}
 progress=Math.max(+readLocal('wuyu11',0)||0,state.inn?3:0)
 if(progress>0)state.follow=true
 if(progress>=3)state.inn=true
}
function homeLog(){
 const p=readLocal('rte11',{}), known=new Set([...(state.sent||[]),...(p.letters||[])])
 const done=Math.min(15,Math.max(progress,state.follow?(Visit.found('db0')?2:1):0))

 const rows=[]
 for(const n of [3,5,7])for(const a of Casebook.saved(n))rows.push([a[1]+' '+a[2],'近况原帖'])
 for(const [i,[word,source]] of journeyDB.entries()){
  if(Visit.found('db'+i)||p.trail?.includes(i))rows.push([word,source])
 }
 if(Visit.found('ticket31')||done>=3)rows.push(['转发原图 · WY-0412-07','展览与底片'])
 if(Visit.found('maskAligned')||done>=7)rows.push(['走廊印样 · 第三日','展览与底片'])
 if(Visit.found('folded')||done>=9)rows.push(['旧港冲印簿','展览与底片'])
 if(Visit.found('group43'))rows.push(['同行相册','开篇资料'])
 if(Visit.found('registered23'))rows.push(['207 · 陆昭　访客联','庄园内部'])
 if(Visit.found('shell31'))rows.push(['自然馆 · 庄园后门','开篇资料']);if(Visit.found('social'))rows.push(['近况','雾里搜索'])
 if(state.follow||done>0)rows.unshift(['雪夜0223','公众号'])
 for(const [k,label] of [['tourRoute29','春季推介周 · 摄影行程'],['tourMap29','北坡 · 随行单'],['host24','雾雨岛 · 联系我们'],['notice24','沈承泽 · 停业公告'],['code24',reportNo],['press24','海岑日报 · 西廊摄影展']])if(Visit.found(k))rows.push([label,'开篇资料'])
 let ended=done===15
 const completed=done>=3?done:Visit.found('notice24')||Visit.found('code24')||Visit.found('press24')||Visit.found('registered23')?2:Visit.found('db0')?1:0
 const opening=done===2&&!Visit.found('west07')&&Visit.found('db1')
 const action=opening?'resume24()':done===2&&Visit.found('west07')?'gate()':done===2&&!Visit.found('db1')?'search(journeyDB[0][0])':done>=3?'enterBook()':!state.read&&!done?'letter()':!state.follow?'account()':done===1?'addressDesk()':"document.getElementById('qbox').focus()"
 const name=opening?'重看最近资料':done===2&&Visit.found('registered23')?'重看钥匙套':done===2?Visit.found('west07')?'访客服务':Visit.found('db1')?'继续搜索':'重看登岛回执':done>=3?(ended?'回到结局':'继续调查'):!state.read&&!done?'读邀请函':!state.follow?'微信阅读方式':done===1?'查看推文目录':'继续搜索'
 const tail=ended?(readLocal('wy11played',0)?'片尾已看完':readLocal('wy11after',0)?'后日谈':'主线完成'):'主线进度'
 return '<section id="wyTrack" style="--wyRatio:'+completed/15*100+'%"><details><summary>'+tail+'　'+completed+' / 15<span>已收集资料 '+rows.length+'</span></summary>'+
 '<progress value="'+completed+'" max="15" aria-label="主线进度"></progress>'+
 (rows.length?['开篇资料','雾里搜索','庄园内部','近况长文','公众号','近况原帖','展览与底片','站外关键词'].map(s=>{let a=rows.filter(r=>r[1]===s);return a.length?'<p><small>'+s+'</small>'+a.map(r=>esc(r[0])).join('　·　')+'</p>':''}).join(''):'<p>尚未收集资料</p>')+
 '<p style="font-size:14px">换浏览器前请复制续玩码，进度只保存在当前浏览器。<br><a href="/journal/#save">复制或恢复续玩码</a></p></details>'+Casebook.story(done<3?0:done===15&&!Visit.found('evening36')&&!readLocal('wy11after',0)?14:done)+'<nav><button onclick="'+action+'">'+name+' →</button><button onclick="Visit.settings()" data-wy-setting>跳脸设置</button></nav></section>'
}
function updateHome(){
 const log=$('wyTrack')
 if(!log)return
 const expanded=log.querySelector('details').open
 log.outerHTML=homeLog()
 $('wyTrack').querySelector('details').open=expanded
 Visit.sync()
}
window.addEventListener('pageshow',e=>{if(e.persisted){refreshJourney();tools();updateHome()}})
window.addEventListener('storage',e=>{if(['wuyu11','rte11','wuli27','wy11played','wy11after'].includes(e.key)||e.key?.startsWith('wy.found.')){refreshJourney();tools();updateHome()}})

function resume24(){
 if(Visit.found('press24'))go('bulletin')
 else if(Visit.found('code24'))go('now/q:'+enc('雾雨岛'))
 else if(Visit.found('notice24'))go('now/11')
 else if(Visit.found('db1'))go('doc/1/0/'+enc('雾雨岛'))
 else search('雾雨岛')
}
