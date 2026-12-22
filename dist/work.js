const filters=document.querySelector('#filters')
const groups=document.querySelectorAll('.collection')
for(const label of ['All work','Development','Automation & AI','UX/UI Design','Data & Analytics','Business Systems']){
 const button=document.createElement('button')
 button.textContent=label
 button.setAttribute('aria-pressed',label==='All work')
 button.onclick=()=>{
  for(const option of filters.children)option.setAttribute('aria-pressed',button===option)
  for(const group of groups){
   for(const card of group.querySelectorAll('[data-tags]')){
    card.hidden=label!=='All work'&&!card.dataset.tags.split('|').includes(label)
   }
   group.hidden=!group.querySelector('[data-tags]:not([hidden])')
  }
 }
 filters.append(button)
}

const select=s=>document.querySelector(s)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const scene=select('.hero figure')
for(const layer of scene.querySelectorAll('[data-layer]')){
 const link=select('.hero figcaption a[href="#'+layer.dataset.layer+'"]')
 layer.onclick=()=>link.click()
 for(const item of [layer,link]){
  for(const event of ['pointerenter','focus'])item.addEventListener(event,()=>scene.dataset.active=layer.dataset.layer)
  for(const event of ['pointerleave','blur'])item.addEventListener(event,()=>delete scene.dataset.active)
 }
}
scene.onpointermove=e=>{
 if(e.pointerType!=='mouse'||reduce.matches)return
 const b=scene.getBoundingClientRect()
 select('.hero svg').style.transform='perspective(850px) rotateY('+((e.clientX-b.left)/b.width-.5)*10+'deg) rotateX('+(0.5-(e.clientY-b.top)/b.height)*9+'deg)'
}
scene.onpointerleave=()=>select('.hero svg').style.transform=''

const request=select('#request'), run=request.querySelector('.primary')
const steps=[...document.querySelectorAll('.trace li')],statusText=select('.trace output')
const customer=select('#customer'),topic=select('#topic')
const names=steps.map(step=>step.textContent)
let timer
function resetDemo(){
 clearTimeout(timer)
 for(const control of [customer,topic,run])control.disabled=false
 run.textContent='Run workflow →'
 steps.forEach((step,i)=>{step.className='';step.textContent=names[i]})
 statusText.textContent='Ready to run'
}
request.onreset=request.onchange=resetDemo
request.onsubmit=e=>{
 e.preventDefault()
 resetDemo()
 const team=['Scheduling','Sales','Support'][topic.selectedIndex]
 const id='DEMO-'+(101+customer.selectedIndex*3+topic.selectedIndex)
 const address=customer.value.split(' ')[0].toLowerCase()+'@example.com'
 if(!team||!customer.value){statusText.textContent='Choose a customer and request.';return}
 const results=[
 customer.value+' · '+topic.value,
 id+' · '+address,
 'Hi '+customer.value.split(' ')[0]+', we received your request “'+topic.value+'”. Our '+team+' team will follow up.',
 team+' queue · Follow up with '+customer.value+' on '+id
 ]
 for(const control of [customer,topic,run])control.disabled=true
 run.textContent='Running…'
 let index=0
 function advance(){
  const step=steps[index]
  step.className='done'
  const detail=document.createElement('span')
  detail.textContent=results[index]
  step.append(detail)
  index++
  statusText.textContent=index+' of 4 steps complete'
  if(index<4)timer=setTimeout(advance,reduce.matches?0:720)
  else{
   statusText.textContent='Workflow complete · Assigned to '+team
   for(const control of [customer,topic,run])control.disabled=false
   run.textContent='Replay workflow ↻'
  }
 }
 advance()
}
