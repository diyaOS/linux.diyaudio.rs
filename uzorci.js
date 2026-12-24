(() => {
 const lab=document.getElementById('word-lab');
 if(!lab)return;
 const en=document.documentElement.lang==='en', pick=(sr,uk)=>en?uk:sr;
 const input=lab.querySelector('select'),figure=lab.querySelector('.words'),out=lab.querySelector('output');
 const example={16:0x1234,18:0x48d1,24:0x123450};
 const show=()=>{
  const bits=Number(input.value),drop=Math.max(0,bits-18),pad=Math.max(0,18-bits);
  const base=example[bits],hex=(v,k)=>'0x'+v.toString(16).toUpperCase().padStart(Math.ceil(k/4),'0');
  const words=[base,base+1],codes=words.map(v=>Math.floor(v/(2**drop))*(2**pad));
  figure.replaceChildren();
  words.forEach((v,i)=>{
   const line=document.createElement('div'),lbl=document.createElement('span');
   lbl.className='hex';lbl.textContent=(i?'B   ':'A   ')+hex(v,bits)+' → '+hex(codes[i],18);
   line.className='ruler';line.style.setProperty('--bits',Math.max(bits,18));line.setAttribute('aria-hidden','true');
   const binary=v.toString(2).padStart(bits,'0')+'0'.repeat(pad);
   [...binary].forEach((value,j)=>{
    const bit=document.createElement('b');bit.textContent=value;
    bit.className=j>=18?'dropped':j>=bits?'zero':'kept';line.append(bit);
   });
   figure.append(lbl,line);
  });
  const msg=drop?pick('Šest precrtanih bitova se odbacuje.','The six crossed-out bits are discarded.'):pad?pick('Dve sive nule dopunjavaju svaku reč sa desne strane.','Two grey zeros pad each word on the right.'):pick('Svih 18 bita ulazi u primer bez izmene.','All 18 bits pass through unchanged.');
  const result=codes[0]===codes[1]?pick('Isti izlazni kod.','Same output code.'):pick('Dva različita izlazna koda.','Two distinct output codes.');
  out.textContent=result+' '+msg;
 };
 lab.querySelector('.control').hidden=false;
 input.addEventListener('change',show);show();
})();
