import {writeFileSync,readFileSync} from 'node:fs'
const [total]=process.argv.slice(2).map(Number)
if(![total].every(n=>Number.isSafeInteger(n)&&n>0&&n<1e8))throw Error('Invalid totals')
const old=Number(readFileSync('atlas/activity.svg','utf8').match(/data-total="(\d+)"/)?.[1]||0)
if(total<old)throw Error('History shrank. Check access before updating.')
const date=new Date().toISOString().slice(0,10)
for(const tr of [false,true]){
const url='atlas/activity'+(tr?'-tr':'')+'.svg'
const f=readFileSync(url,'utf8')
if(f.includes('data-total="'+total+'"'))continue
const t=(a,b)=>tr?b:a
writeFileSync(url,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 294" width="1000" height="294" data-total="${total}" font-family="Segoe UI,Arial,sans-serif">
<title>${total} ${t('unique commits across public and private repositories','açık ve özel depolarda benzersiz commit')}</title>
<defs><linearGradient id="sea"><stop stop-color="#0d1924"/><stop offset="1" stop-color="#103344"/></linearGradient></defs>
<rect width="1000" height="294" rx="28" fill="url(#sea)"/>
<g fill="#70efdc" font-size="21" font-family="monospace" letter-spacing="2"><text x="45" y="50">UMUT ADIYAMAN  /  GIT</text></g>
<g fill="#fcf3df"><text x="40" y="169" font-family="Georgia,serif" font-weight="bold" font-size="${total>9999?76:114}">${total}</text>
<text x="47" y="211" font-size="29">${t('Unique commits','Benzersiz commit')}</text></g>
<path stroke="#406270" d="M380 46V214"/>
<g transform="translate(432 95)" fill="none" stroke-width="4"><path d="M0 50H520" stroke="#62edda"/><path d="M44 50C100 50 80 -18 139 -18H250Q285 -18 315 18T392 50" stroke="#ffc06b"/><path d="M172 50C195 50 198 95 240 95H355C401 95 406 50 461 50" stroke="#8da8ff"/>
${[[0,50],[44,50],[139,-18],[250,-18],[172,50],[240,95],[355,95],[392,50],[461,50],[520,50]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="9" stroke="'+(y<0?'#ffc06b':y>50?'#8da8ff':'#62edda')+'" fill="#0d2431"/>').join('')}</g>
<g fill="#cedee3" font-size="22"><text x="47" y="263">${t('Public and private history · All branches','Açık ve özel geçmiş · Tüm dallar')}</text><text text-anchor="end" x="952" y="263">${t('Snapshot','Sayım')}  ${date}</text></g>
</svg>\n`)
}
