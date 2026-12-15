const $=id=>document.getElementById(id);
/* paper planes: click the sky */
const hero=$('home');
const planeSVG='<svg viewBox="0 0 24 24" fill="#fffdf6" stroke="#1c3566" stroke-width="1.6" stroke-linejoin="round"><path d="M22 2 2 9l7 3 3 7z"/><path d="M22 2 9 12"/></svg>';
function launch(x,y){
  const p=document.createElement('div');p.className='plane';p.innerHTML=planeSVG;
  p.style.left=x+'px';p.style.top=y+'px';hero.appendChild(p);
  setTimeout(()=>p.remove(),2700);
}
hero.addEventListener('pointerup',e=>{
  if(e.target.closest('.hero-in'))return;
  const r=hero.getBoundingClientRect();launch(e.clientX-r.left,e.clientY-r.top);
});
/* paper colours */
const cols={cream:'#fffdf6',pink:'#ffd9e2',mint:'#d4f3e3',sun:'#fff0b8'};
document.querySelectorAll('.sw button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.sw button').forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed','true');
  $('paper').style.background=cols[b.dataset.c];$('colour').value=b.dataset.c;
}));
/* first-line dice */
const lines=["I've been meaning to tell you...","The thing I never said out loud is...","If you were here right now, I'd say...","Today I'm carrying...","I'm proud of myself for...","What I wish someone had told me is...","I forgive you for...","I miss..."];
let li=-1;
$('dice').addEventListener('click',()=>{
  li=(li+1+Math.floor(Math.random()*(lines.length-1)))%lines.length;
  const t=$('body');t.placeholder=lines[li];
  if(!t.value){t.value=lines[li]+' ';}
  t.focus();t.dispatchEvent(new Event('input'));
});
$('body').addEventListener('input',e=>{$('count').textContent=e.target.value.length+' / 5000'});
/* send to Netlify */
const W3F_KEY=window.W3F_KEY||'PASTE_YOUR_KEY'; /* set in js/config.js (git-ignored) */
$('form').addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=$('send'),err=$('err');err.textContent='';btn.disabled=true;btn.textContent='Folding...';
  try{
    const fd=new FormData($('form'));
    const g=k=>(fd.get(k)||'').toString().trim();
    const enc=Array.from(fd.entries()).map(([k,v])=>encodeURIComponent(k)+'='+encodeURIComponent(v)).join('&');
    const jobs=[];
    if(W3F_KEY.indexOf('PASTE')!==0){
      const data={access_key:W3F_KEY,subject:'New letter from Dear Stranger',from_name:'Dear Stranger',
        message:'Dear '+(g('dear')||'Stranger')+',\n\n'+g('letter')+'\n\nSigned: '+(g('name')||'Anonymous')+'\nPaper colour: '+g('paper-colour'),
        botcheck:g('bot-field')?'1':''};
      if(g('email'))data.email=g('email');
      jobs.push(fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)}).then(async r=>{const j=await r.json().catch(()=>({}));if(!r.ok||j.success===false)throw r.status;return 1}));
    }
    jobs.push(fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:enc}).then(r=>{if(!r.ok)throw r.status;return 1}));
    const res=await Promise.allSettled(jobs);
    if(!res.some(x=>x.status==='fulfilled'))throw res[0].reason;
    $('paper').classList.add('away');
    setTimeout(()=>{
      $('form').reset();$('form').style.display='none';$('thanks').style.display='block';
      $('count').textContent='0 / 5000';
      $('paper').classList.remove('away');$('paper').style.background=cols.cream;
    },750);
  }catch(x){
    err.textContent="That didn't send"+(typeof x==='number'?' (code '+x+')':'')+". Your letter is still here. Please try again in a moment.";
  }
  btn.disabled=false;btn.textContent='Fold and send';
});
$('again').addEventListener('click',()=>{$('thanks').style.display='none';$('form').style.display='block'});
