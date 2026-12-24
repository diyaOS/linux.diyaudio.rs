(() => {
  'use strict';
  const root=document.getElementById('dva-merenja');
  if(!root)return;
  const en=document.documentElement.lang.startsWith('en');
  const tr=(sr,eng)=>en?eng:sr;
  const fmt=(n,d=0)=>new Intl.NumberFormat(en?'en-US':'de-DE',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
  const left=root.querySelector('.us-nis'), right=root.querySelector('.us-dell');
  const q=(element,key)=>element.querySelector('[data-v="'+key+'"]');
  const group=(p,fn)=>{
    const choice=p.querySelector('.us-choice'), buttons=Array.from(choice.querySelectorAll('button'));
    buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
      fn(i);
    }));
    choice.hidden=false;
  };
  const md=n=>fmt(n/1000,3)+' ms';
  const m=root.dataset.means.split(',').map(Number);
  group(left,on=>{
    const x=m[on*2],y=m[on*2+1],gap=y-x;
    q(left,'metric').textContent=on?fmt(gap/1000,3):fmt(gap);
    q(left,'unit').textContent=on?'ms':'µs';
    [x,y].forEach((n,i)=>{
      q(left,'bar'+i).style.width=(n/500)+'%';
      q(left,'label'+i).textContent=md(n);
    });
    q(left,'math').textContent=fmt(y/1000,3)+' − '+fmt(x/1000,3)+' = '+md(gap);
    q(left,'hint').textContent=on?tr('Sa desktopa je pokrenuta skripta. Proseci se razlikuju za '+fmt(gap)+' µs.','The script ran from the desktop. The means differ by '+fmt(gap)+' µs.'):tr('Skripta je pokrenuta preko SSH veze. Razlika proseka je 59 µs.','The script ran over SSH. The two means differ by 59 µs.');
  });
  const plot=right.querySelector('.us-hist'), cursor=plot.querySelector('.us-cursor');
  const series=['a','b'].map(k=>root.dataset[k].split(',').map(Number));
  let current=0, pos=59;
  const show=(i)=>{
    pos=Math.max(0,Math.min(60,Math.round(i)));
    const n=series[current][pos],total=series[current].reduce((a,b)=>a+b,0);
    const text=pos+' µs  ·  '+fmt(n)+(en?' of ':' od ')+fmt(total);
    q(right,'math').textContent=text;
    plot.setAttribute('aria-valuenow',pos);
    plot.setAttribute('aria-valuetext',text);
    const x=(pos+.5)*10, y=110-(110* n/1100);
    cursor.querySelector('line').setAttribute('x1',x);
    cursor.querySelector('line').setAttribute('x2',x);
    cursor.querySelector('circle').setAttribute('cx',x);
    cursor.querySelector('circle').setAttribute('cy',y);
  };
  const render=i=>{
    current=i;
    const counts=series[i],n=counts.reduce((a,b)=>a+b,0);
    const pct=p=>{let c=0;return counts.findIndex(v=>(c+=v)>=Math.ceil(p*n))};
    const peak=pct(1);
    q(right,'metric').textContent=peak;
    q(right,'total').textContent=fmt(n);
    q(right,'p50').textContent=pct(.5)+' µs';
    q(right,'p99').textContent=pct(.99)+' µs';
    q(right,'peak').textContent=peak+' µs';
    plot.querySelectorAll('rect').forEach((rect,idx)=>{
      let h=counts[idx]/10;
      rect.setAttribute('height',h);
      rect.setAttribute('y',110-h);
    });
    show(peak);
  };
  group(right,render);
  const move=e=>{const r=plot.getBoundingClientRect();show(Math.floor((e.clientX-r.left)/r.width*61))};
  plot.addEventListener('pointerdown',e=>{move(e);plot.focus({preventScroll:true})});
  plot.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)move(e)});
  plot.addEventListener('keydown',e=>{
    const dest={ArrowLeft:pos-1,ArrowDown:pos-1,ArrowRight:pos+1,ArrowUp:pos+1,Home:0,End:60,PageUp:pos+5,PageDown:pos-5}[e.key];
    if(dest!==undefined){e.preventDefault();show(dest)}
  });
  plot.setAttribute('tabindex','0');plot.setAttribute('role','slider');plot.setAttribute('aria-valuemin','0');plot.setAttribute('aria-valuemax','60');
  render(0);
})();
