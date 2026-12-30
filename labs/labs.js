{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>s.replace(/&/g,'&amp;');

/* ---- Class schedule: edit here. Lessons with a video id link to that video. ---- */
const PLAYLIST='https://www.youtube.com/playlist?list=PLQhMqBXs3TE4';
const LESSONS=[
['Why data centers needed a new kind of network','Ix4mODF3qw0'],['Spine-leaf: the shape of every ACI fabric','lVv-Rxnf71E'],['SDN and the APIC: who is in charge?','Wdqw3qsMw-o'],['The APIC cluster, sharding and quorum','C6-L75Uk1YU'],
['Fabric discovery: how switches join','7fCPBk6xtH0'],['The underlay: IS-IS, COOP and MP-BGP','ocQHZmOcb2s'],['Management access: out-of-band and in-band','3HB23i10SDY'],['The object model: everything is an object','GiZhA8Vvi64'],
['Tenants: one fabric, many separate worlds'],['VRFs: two servers, one IP address, no conflict'],['Bridge domains and subnets'],['Endpoint groups: security by role, not by address'],['Application profiles: the floor plan of an app'],['Contracts, part 1: provider, consumer, filter'],['Contracts, part 2: scale without the sprawl'],['Hands-on lab: build a three-tier application'],
['The access policy chain'],['VLAN pools, domains and AAEPs in depth'],['Port channels and vPC without a peer link'],['Deploying EPGs to ports'],['Fabric policies: the services everyone forgets'],['Migrating a live network into ACI'],
['VXLAN in ACI: the envelope around your packet'],['Endpoint learning: how the fabric knows where you live'],['Packet walk: same subnet (Layer 2)'],['Packet walk: different subnets (Layer 3)'],['Policy enforcement: find the rule that dropped it'],['Protecting the fabric from loops, storms and strays'],
['Layer 2 outside: two ways to extend a VLAN'],['L3Out, part 1: the door to the outside world'],['L3Out, part 2: BGP and route control'],['External EPGs: sorting the outside world'],['Shared services, route leaking and transit routing'],
['VMM integration with VMware vCenter'],['Microsegmentation and Endpoint Security Groups'],['Service graphs: putting a firewall in the path'],['Policy-Based Redirect: only the traffic that matters'],
['RBAC and AAA: the right key for every person'],['The REST API and automation'],['Faults, events and health scores'],['The troubleshooting method'],['Upgrades, backups and maintenance'],
['Multi-Pod: one fabric, several buildings'],['Multi-Site, Orchestrator and Remote Leaf'],['Capstone: design it, break it, fix it']];
// Day 5 went up on Wed 23 Dec 2026, 14:05 India time (08:35 UTC); then every Mon, Wed and Sat.
const at=[0,0,0,0];
for(let t=Date.UTC(2026,11,23,8,35);at.length<LESSONS.length;t+=864e5)if([1,3,6].includes(new Date(t).getUTCDay()))at.push(t);
const now=Date.now(),next=at.findIndex(t=>t>now);
const day=t=>new Date(t).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Kolkata'});
const nextLine=next<0?'All 45 lessons are out now.':`Next class: Day ${next+1}, ${day(at[next])}, 2:05\u00a0PM\u00a0IST`;
$('[data-next]').textContent=nextLine;

const out=next<0?LESSONS.length:next,from=Math.max(0,Math.min(out-6,LESSONS.length-12));
$('#days').innerHTML=LESSONS.slice(from,from+12).map(([t,v],k)=>{const i=from+k,done=i<out;
  return `<li${i===next?' class="now"':''}><strong>${i+1}</strong><span>${done?`<a href="${v?'https://youtu.be/'+v:PLAYLIST}">${esc(t)}</a><small>Out now</small>`:`${esc(t)}<small>${i===next?'Next: ':''}${day(at[i])}</small>`}</span></li>`}).join('');

const line=['Free network class on Network Guardian',nextLine,'Monday, Wednesday and Saturday at 2:05 PM IST','Taught in Malayalam, with English audio'].map(x=>`<span>${x}</span>`).join('');
$('#tick').innerHTML=line.repeat(4);

/* Packets travelling along the links in the picture */
$('#packets').innerHTML=[[75,165,615,605],[400,225,1140,855],[910,210,1565,785],[520,225,945,570],[1330,195,1140,855],[390,225,95,805],[900,210,630,940]].map(([a,b,c,d],i)=>`<circle r="${i<4?11:8}" fill="#fff" opacity=".95"><animateMotion dur="${1.9+i*.35}s" begin="${-i*.6}s" repeatCount="indefinite" path="M${a} ${b}L${c} ${d}"/></circle>`).join('');

/* ---- The advert reel ---- */
const reel=$('.reel'),ads=$$('.ad'),names=['Classes','Kai Tha','KaiBooks','VaNa'];let cur=0,timer;
$('#dots').innerHTML=names.map(n=>`<button type="button" aria-label="Show ${n}"><i></i>${n}</button>`).join('');
const dots=$$('#dots button');
const show=n=>{cur=(n+ads.length)%ads.length;ads.forEach((a,i)=>a.classList.toggle('on',i===cur));
  dots.forEach((d,i)=>{d.classList.toggle('on',i===cur);d.classList.toggle('done',i<cur);d.setAttribute('aria-current',i===cur)});
  clearTimeout(timer);if(!reel.classList.contains('held'))timer=setTimeout(()=>show(cur+1),7000)};
const hold=h=>{reel.classList.toggle('held',h);document.body.classList.toggle('halt',h);$('#pause').setAttribute('aria-label',h?'Play the adverts':'Pause the adverts');const s=$('#packets');h?s.pauseAnimations():s.unpauseAnimations();show(cur)};
$('#pause').addEventListener('click',()=>hold(!reel.classList.contains('held')));
dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));
hold(calm);

/* ---- The video screen: starts by itself, muted ---- */
const latest=LESSONS.reduce((a,l,i)=>l[1]?i:a,0);
const SHOWS=[['dpQ0XcukM4E','KaiBooks promo','Run your whole shop from any device'],['2Vw-Y2JyFqo','Kai Tha demo','The family app'],[LESSONS[latest][1],`Free class, Day ${latest+1}`,LESSONS[latest][0]],['Ix4mODF3qw0','Free class, Day 1','Start the course here'],['HYFbIbNJ7vQ','Zero 2 Hero','VLANs explained simply']];
const tv=$('#tv');let sound=false,ready=false;
const say=(func,args=[])=>tv.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),'*');
const label=()=>{$('#sound').textContent=sound?'Turn sound off':'Turn sound on'};
const play=(id,auto=true)=>{ready=false;tv.src=`https://www.youtube.com/embed/${id}?autoplay=${auto?1:0}&mute=${sound?0:1}&loop=1&playlist=${id}&playsinline=1&rel=0&enablejsapi=1`;
  $$('#chan button').forEach((b,i)=>b.setAttribute('aria-pressed',SHOWS[i][0]===id))};
$('#chan').innerHTML=SHOWS.map(s=>`<button type="button"><b>${esc(s[1])}</b>${esc(s[2])}</button>`).join('');
$$('#chan button').forEach((b,i)=>b.addEventListener('click',()=>play(SHOWS[i][0])));
tv.addEventListener('load',()=>{ready=true});
$('#sound').addEventListener('click',()=>{sound=!sound;say(sound?'unMute':'mute');if(sound){say('setVolume',[100]);say('playVideo')}label()});
$$('[data-play]').forEach(a=>a.addEventListener('click',()=>play(a.dataset.play)));
play(SHOWS[0][0],!calm);
// Pause when scrolled away, carry on when it comes back.
let seen=false;
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(seen&&ready&&!calm)say('playVideo');seen=true}else if(seen&&ready)say('pauseVideo')},{threshold:.15}).observe(tv);
}
