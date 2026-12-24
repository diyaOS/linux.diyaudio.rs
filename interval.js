(()=>{const root=document.querySelector('.equal');if(!root)return;
const groups=JSON.parse(root.dataset.times), en=document.documentElement.lang.startsWith('en');
const fmt=(x,d=0)=>new Intl.NumberFormat(en?'en-US':'de-DE',{minimumFractionDigits:d,maximumFractionDigits:d}).format(x);
const buttons=root.querySelectorAll('button'),rows=root.querySelectorAll('.erow');
function choose(n){
 const totals=[];
 groups.forEach((g,i)=>{
 const row=rows[i],freq=Array(62).fill(0);let duration=0;
 g.slice(0,n).forEach(([len,map])=>{duration+=len;Object.entries(map).forEach(([u,c])=>freq[+u]+=c)});
 const count=freq.reduce((a,b)=>a+b,0);totals.push(count);
 let j=0;const p=freq.findIndex(c=>(j+=c)>=Math.ceil(count*.99));
 row.querySelector('b').textContent=fmt(count);
 row.querySelector('.edesc').textContent=fmt(duration/1e6,6)+' s · '+fmt(1e6*count/duration,3)+'/s · P99 '+p+' µs';
 row.querySelector('.ebars span:last-child').classList.toggle('omit',n===9);
 });
 root.querySelector('.ediff b').textContent=String(totals[0]-totals[1]);
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===10-i)));
 root.querySelector('.enote').textContent=n===9?(en?'Only the first nine full seconds are counted. The striped column is excluded.':'Računamo samo prvih devet punih sekundi. Šrafirani stubac je izostavljen.'):(en?'Each bar counts resubmissions in one second. The last covers the remaining fraction.':'Stubac pokazuje broj predaja u sekundi. Poslednji pokriva samo ostatak intervala.');
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(10-i)));root.querySelector('.ew-switch').hidden=false;choose(10)})();
