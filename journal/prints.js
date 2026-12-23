const printView=document.createElement('dialog')
printView.id='wyPrint';printView.setAttribute('aria-label','村史底片放大图')
printView.innerHTML='<button type="button">关闭 ×</button><img alt="沈家庄园旧影" src="../stills/5.webp">'
document.body.append(printView)
printView.querySelector('button').onclick=()=>printView.close()
printView.onclose=Visit.stop
function inspectPrint(){
 printView.querySelector('p')?.remove();printView.querySelector('img').src='../stills/5.webp';printView.querySelector('img').alt='庄园旧影';printView.showModal()
 Visit.play(1,1850,()=>printView.open)
}
function offerPrint(){
 Visit.load(1)
 return '<button type="button" id="wyOld" onclick="inspectPrint()"><img src="../stills/5.webp" alt="村史底片：沈家庄园旧影">沈家庄园旧影　／　放大查看</button>'
}
