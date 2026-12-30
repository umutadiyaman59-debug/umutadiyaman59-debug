import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const user='umutadiyaman59-debug'
const query=`query {user(login:"${user}") {
 contributionsCollection {totalCommitContributions totalPullRequestContributions contributionCalendar {weeks {contributionDays {date contributionCount weekday}}}}
 repositories(first:100,ownerAffiliations:[OWNER],privacy:PUBLIC,isFork:false){pageInfo{hasNextPage} nodes{languages(first:12,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}}
}}`
const {data:{user:u}}=JSON.parse(execFileSync('gh',['api','graphql','-f','query='+query],{encoding:'utf8'}))
if(!u||!u.repositories.nodes.length||u.repositories.pageInfo.hasNextPage)throw Error('Unexpected public repository sample')
const c=u.contributionsCollection, weeks=c.contributionCalendar.weeks, days=weeks.flatMap(w=>w.contributionDays)
if(!days.length||weeks.length>54)throw Error('Invalid activity window')
const langs=new Map()
for(const repo of u.repositories.nodes)for(const {size,node:{name}} of repo.languages.edges)langs.set(name,(langs.get(name)||0)+size)
const list=[...langs].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([name])=>name.replaceAll('&','&amp;').replaceAll('<','&lt;')).join('   ·   ')
const counts=[days.reduce((s,d)=>s+d.contributionCount,0),c.totalCommitContributions,c.totalPullRequestContributions,days.filter(d=>d.contributionCount).length]
for(const tr of [false,true]){
let labels=tr?['Katkı','Commit','PR','Aktif gün']:['Contributions','Commits','PRs','Active days']
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 408" font-family="Segoe UI,Arial,sans-serif"><rect width="1100" height="408" rx="28" fill="#0d1924"/>'
function txt(x,y,size,s,fill='#b9cedb'){svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'">'+s+'</text>'}
txt(42,49,25,tr?'GitHub  /  Katkı takvimi':'GitHub  /  Contribution calendar','#69eee0')
txt(710,49,22,days[0].date+'  —  '+days.at(-1).date)
counts.forEach((v,i)=>{txt(42+260*i,115,52,v,'#fff9ef');txt(42+260*i,148,24,labels[i])})
weeks.forEach((w,i)=>w.contributionDays.forEach(d=>{let n=d.contributionCount;svg+='<rect x="'+(43+i*19)+'" y="'+(181+d.weekday*19)+'" width="15" height="15" rx="4" fill="'+(!n?'#203444':n<3?'#258581':n<6?'#61e3ce':'#ffc06b')+'"/>'}))
txt(43,356,26,list,'#fff9ef');txt(43,387,20,tr?'Açık depolarda kod boyutuna göre diller · Çatallar hariç':'Languages by code size in public repositories · Forks excluded')
writeFileSync('atlas/activity'+(tr?'-tr':'')+'.svg',svg+'</svg>\n')
}
console.log(counts,list)
