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

const out=next<0?LESSONS.length:next,from=Math.max(0,Math.min(out-3,LESSONS.length-8));
$('#days').innerHTML=LESSONS.slice(from,from+8).map(([t,v],k)=>{const i=from+k,done=i<out;
  return `<li${i===next?' class="now"':''}><b>${i+1}</b><span>${done?`<a href="${v?'https://youtu.be/'+v:PLAYLIST}">${esc(t)}</a>`:esc(t)}</span><small>${done?'Watch now':i===next?'Next':new Date(at[i]).toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'})}</small></li>`}).join('')+`<li class="all"><b></b><a href="${PLAYLIST}">See every lesson so far</a></li>`;
if(next>=0){$('#nt').textContent=`Day ${next+1}: ${LESSONS[next][0]}`;$('#nd').textContent=`${day(at[next])}, 2:05 PM India time`;
  const tick=()=>{const m=Math.max(0,Math.floor((at[next]-Date.now())/6e4));$('#count').innerHTML=[[Math.floor(m/1440),'days'],[Math.floor(m/60)%24,'hours'],[m%60,'minutes']].map(([n,u])=>`<span><b>${n}</b>${n===1?u.slice(0,-1):u}</span>`).join('')};
  tick();setInterval(tick,15e3)}
else{$('#nt').textContent='All 45 lessons are out';$('#nd').textContent='Watch them in any order'}

/* ---- The advert: twelve leaves and seven tiles that rearrange into each picture ----
   leaf = [x, y, width, length, angle, colour], tile = [x, y, width, height, corner, colour] */
const W=[255,255,255],I=[159,203,232],B=[74,137,186],O=[240,122,46],G=[246,207,62],V=[129,140,248],rad=Math.PI/180;
const spine=[130,300,470],leafX=[60,220,380,540];
const PIX=[
 {leaf:(i,t)=>{const x1=spine[i%3],x2=leafX[i>>2>2?0:Math.floor(i/3)],dx=x2-x1,dy=290;return[(x1+x2)/2,300,i%5===2?11:7,Math.hypot(dx,dy),-Math.atan2(dx,dy)/rad,i%5===2?O:i%2?I:B]},
  tile:i=>i<3?[spine[i],140,118,38,9,W]:[leafX[i-3],462,104,34,9,I]},
 {leaf:(i,t)=>{const a=i*30+t*7,l=i%2?150:255,r=l/2+16;return[300+Math.sin(a*rad)*r,300-Math.cos(a*rad)*r,i%2?34:58,l,a,i%2?O:i%4?W:G]},
  tile:(i,t)=>{const a=i*51.4-t*11,r=i%2?272:232,s=[30,18,40,16,26,20,34][i];return[300+Math.cos(a*rad)*r,300+Math.sin(a*rad)*r,s,s,s/2,[I,G,B,W,O,I,V][i]]}},
 {leaf:(i,t)=>{if(i>10)return[312,196,26,560,57,O];const h=70+i*31+Math.sin(t*1.3+i*.7)*10;return[62+i*47,500-h/2,30,h,0,i%3===2?W:i%3?I:B]},
  tile:(i,t)=>[62+i*78,532,58,10,5,i===Math.floor(t*1.2)%7?O:B]},
 {leaf:(i,t)=>i<2?[i?424:176,160,34,352,i?-52:52,W]:i<4?[i>2?410:190,212,18,290,i>2?-52:52,V]:i<6?[i>4?492:108,372,26,250,0,W]:i<7?[300,496,20,440,90,W]:[182+(i-7)*59,476-(i===9?100:i%2?62:78),32,(i===9?200:i%2?124:156)+Math.sin(t*1.4+i)*9,0,i===9?O:i%2?I:V],
  tile:(i,t)=>[108+i*64,546,40,30,8,i<=Math.floor(t*1.4)%8-1?O:B]}];
const P='M0-.5C.62-.2.62.2 0 .5C-.62.2-.62-.2 0-.5Z',H='M0-.5C.62-.2.62.2 0 .5Z';
$('#art').innerHTML='<g id="lv">'+`<g><path d="${P}"/><path d="${H}" fill="#04121f" opacity=".17"/></g>`.repeat(12)+'</g><g id="tl">'+'<rect/>'.repeat(7)+'</g><g id="pk">'+'<circle r="6" fill="#fff"/>'.repeat(8)+'</g>';
const lv=[...$('#lv').children],tl=[...$('#tl').children],pk=[...$('#pk').children];
const flat=a=>[...a.slice(0,5),...a[5]],lerp=(a,b,k)=>a+(b-a)*k;
const aim=(s,t)=>[...lv.map((_,i)=>flat(PIX[s].leaf(i,t))),...tl.map((_,i)=>flat(PIX[s].tile(i,t)))];
let cur=0,clock=0,last=0,raf=0,shown=1,px=0,py=0,mx=0,my=0,held=calm,since=0;
let pos=aim(0,0).map(a=>[300,300,2,2,a[4],...a.slice(5)]),vel=pos.map(a=>a.map(()=>0));
const paint=()=>{const c=p=>`rgb(${p[5]|0},${p[6]|0},${p[7]|0})`;
  pos.forEach((p,n)=>{if(n<12){const g=lv[n];g.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${p[4].toFixed(2)}) scale(${Math.max(.1,p[2]).toFixed(2)} ${Math.max(.1,p[3]).toFixed(1)})`);g.firstChild.setAttribute('fill',c(p))}
    else{const r=tl[n-12],w=Math.max(0,p[2]),h=Math.max(0,p[3]);for(const[k,v]of[['x',p[0]-w/2],['y',p[1]-h/2],['width',w],['height',h],['rx',Math.max(0,p[4])]])r.setAttribute(k,v.toFixed(1));r.setAttribute('fill',c(p))}});
  const o=cur===0?Math.min(1,Math.max(0,since-1.1)*2):0;
  pk.forEach((c,i)=>{const a=spine[i%3],b=leafX[(i*3+1)%4],k=(clock*(.34+i%3*.07)+i*.37)%1,f=i%2?k:1-k;c.setAttribute('cx',lerp(a,b,f));c.setAttribute('cy',lerp(160,445,f));c.setAttribute('opacity',o*Math.sin(k*Math.PI))});
  px=lerp(px,mx,.06);py=lerp(py,my,.06);$('#art').style.transform=`translate3d(${px}px,${py}px,0)`};
const settle=()=>{pos=aim(cur,clock);since=9;paint()};
const frame=now=>{raf=0;const dt=Math.min(.034,(now-last)/1000||.016);last=now;if(!held)clock+=dt;since+=dt;
  const to=aim(cur,clock);
  pos.forEach((p,n)=>{const lag=since<n*.022;if(lag)return;for(let k=0;k<8;k++){let d=to[n][k]-p[k];if(k===4&&n<12)d=((d+90)%180+180)%180-90;vel[n][k]+=(d*62-vel[n][k]*13.5)*dt;p[k]+=vel[n][k]*dt}});
  paint();run()};
const run=()=>{if(!raf&&shown&&!calm)raf=requestAnimationFrame(frame)};
const hero=$('.hero'),acts=$$('.scenes article'),names=['Network Guardian','Kai Tha','KaiBooks','VaNa'],STAY=7500;let timer;
$('#dots').innerHTML=names.map(n=>`<button type="button">${n}<i></i></button>`).join('');
const dots=$$('#dots button');
const wait=()=>{clearTimeout(timer);if(!held)timer=setTimeout(()=>show(cur+1),STAY)};
const show=n=>{const was=cur;cur=(n+4)%4;if(was!==cur)since=0;
  acts.forEach((a,i)=>{a.classList.toggle('on',i===cur);a.classList.toggle('off',i===was&&was!==cur)});
  dots.forEach((d,i)=>{d.classList.remove('on');void d.offsetWidth;d.classList.toggle('on',i===cur);d.setAttribute('aria-current',i===cur)});
  calm?settle():run();wait()};
const hold=h=>{held=h;hero.classList.toggle('held',h);$('#pause').setAttribute('aria-label',h?'Play the adverts':'Pause the adverts');show(cur)};
$('#pause').addEventListener('click',()=>hold(!held));
dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=(e.clientX/innerWidth-.5)*-26;my=(e.clientY/innerHeight-.5)*-18}});
const heroSeen=new IntersectionObserver(([e])=>{shown=e.isIntersecting;last=performance.now();run()});heroSeen.observe(hero);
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
