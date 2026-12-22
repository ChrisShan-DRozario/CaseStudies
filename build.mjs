import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {rmSync} from 'node:fs'
import projects from './projects.mjs'
const home=readFileSync('home.html','utf8')
const num=i=>String(i+1).padStart(2,'0')
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const flows=[
 ['UX audit','Codex','Next.js','Antigravity','Review','Figma MCP','Deploy','Vercel'],
 ['Discover','Service map','Design','User flow','Build','React','Release','Vercel'],
 ['Request','Web form','Process','Application','Deliver','Email server','Notify','Customer + team'],
 [],
 ['Design','Figma','Connect','MCP','Implement','Code','Review','Figma'],
 ['Code','Changes','Check','Linting','Test','Screen reader','Release','QA review'],
 ['Define','Behaviour','Prototype','Interactions','Document','Patterns','Reuse','Components'],
 [],[],['Observe','Journey','Map','Handoffs','Specify','User stories','Verify','Acceptance']
]
function artwork(i){
 if(i===3)return '<div class="art fire"><img alt="Redesigned Firefly Express booking homepage" src="images/travel12.png"></div>'
 if(i===1)return `<div class="art web"><div class="browser"><div class="bar">● ● ●</div><div class="mock"><b>Interface</b><span>01</span></div><div class="mock"><b>Services</b><span>02</span></div><div class="mock"><b>Deployment</b><span>03</span></div></div><div class="code">&lt;/&gt;</div></div>`
 if(i===2)return `<div class="art mail"><div class="letter">✉</div><div class="branch"></div><div class="ends"><span>Customer</span><span>Operations</span></div></div>`
 return `<div class="art engine"><div class="orbit"></div><b>✳</b><span>01 &nbsp; Audit</span><span>02 &nbsp; Build</span><span>03 &nbsp; Review</span><span>04 &nbsp; Deploy</span></div>`
}
const entries=projects.map(([slug,title,tags,context,summary,tools,problem,approach,outcome,images=[],links=[]],i)=>{
 const next=projects[(i+1)%projects.length]
 const dir='dist/work/'+slug
 mkdirSync(dir,{recursive:true})
 const gallery=images.map(([id,caption])=>`<figure><a href="../../images/${id}.png"><img loading="lazy" src="../../images/${id}.png" alt="${caption}"></a><figcaption>${caption}</figcaption></figure>`).join('')
 const flow=flows[i]?.length?`<ol class="flow">${flows[i].map((v,j)=>j%2?'':`<li><small>${num(j/2)}</small><b>${v}</b>${flows[i][j+1]}</li>`).join('')}</ol>`:''
 const file='studies/'+slug+'.html'
 const original=existsSync(file)?readFileSync(file,'utf8'):''
 const header=home.split('<main>')[0].replace(/<title>.*?<\/title>/,'<title>'+escape(title)+' | Chris Shan D’Rozario</title>').replace(/name="description" content="[^"]+"/,'name="description" content="'+escape(summary)+'"').replaceAll('href="#','href="../../#').replace('href="style.css"','href="../../style.css"')
 writeFileSync(dir+'/index.html',header+`<main class="study"><a class="back" href="../../#project-${num(i)}">← Selected work</a>
 <small>${num(i)} / ${context}</small><h1>${original?original.match(/<h2>(.*?)<\/h2>/)?.[1]||escape(title):escape(title)}</h1><p class="lead">${summary}</p><p class="stack">${tools}</p>
 ${flow}
 ${original||`<section><h2>The problem</h2><p>${problem}</p></section>
 <section><h2>My approach</h2><p>${approach}</p></section>
 ${gallery?'<div class="gallery">'+gallery+'</div>':''}
 <section><h2>${[2,4,8,9,11].includes(i)?'How it works in practice':'What changed'}</h2><p>${outcome}</p>
 ${links.map(([text,url])=>`<a class="resource" href="${escape(url)}">${text} ↗</a>`).join('')}</section>`}
 ${i===2?'<a class="primary" href="../../#demo">Run the workflow demo →</a>':''}
 <div class="invite"><h3>Working on a similar problem?</h3><a href="mailto:chrisshand27@gmail.com?subject=${encodeURIComponent(title)}">Discuss a project ↗</a> · <a href="../../#contact">Contact Chris</a></div>
 <footer><a href="../../#work">← All work</a><a href="../${next[0]}/">Next · ${escape(next[1])} →</a></footer></main></body></html>`)
 const attrs=`id="project-${num(i)}" data-tags="${escape(tags)}" href="work/${slug}/"`
 return i<4?`<a class="card" ${attrs}>${artwork(i)}<small>${num(i)} / ${escape(context)}</small><h3>${escape(title)}</h3><p>${summary}</p><strong>View case study →</strong></a>`:`<a class="row" ${attrs}><small>${num(i)}</small><strong>${escape(title)}</strong><span>${escape(tags.split('|')[0])}</span><b>↗</b></a>`
})
rmSync('dist/work/figma-mcp',{recursive:true,force:true})
writeFileSync('dist/index.html',home.replace('<!--projects-->',`<div class="collection"><h3>Featured projects</h3><div class="cards">${entries.slice(0,4).join('')}</div></div><div class="collection"><h3>More projects</h3>${entries.slice(4).join('')}</div>`))
