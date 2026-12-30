audio=2; suono.porta=suono.cassa=()=>{};
window.gioca=(o)=>{ const dt=.05; let az=1.5,t=0; const quando={luce:1};
 while(stato==='gioco'&&t<900){ t+=dt; avanza(dt); if(stato!=='gioco')break; az-=dt; if(az>0)continue;
  if(resto){ if(resto.fatto){az=.3;continue;} const m=resto.paga-resto.conto-resto.dato; dai([20,10,5,2,1].find(v=>v<=m)); az=o.A*.7; continue; }
  if(disagio&&disagio.t>o.R&&(!o.furbo||disagio.tipo==='luce')){ risolvi(); az=.4; continue; }
  if(disagio&&(disagio.tipo==='luce'||disagio.tipo==='cenere'))continue;
  const f=scorte.findIndex(s=>s.n<=CHIAMA_DA&&!s.frigge); if(f>=0&&Math.random()<o.F){ chiama(f); az=o.A*.5; continue; }
  const ord=clienti.map((c,i)=>[c,i]).filter(a=>a[0]).sort((a,b)=>a[0].t-b[0].t);
  for(const [c,i] of ord){ const k=c.posti.findIndex((v,j)=>!c.pieno[j]&&scorte[v].n>0&&!(disagio&&(INFESTA(disagio.tipo)||disagio.tipo==='bruciati')&&disagio.g===v)); if(k>=0){ az=o.A; if(typeof perChi==='function'){ if(perChi(c.posti[k])!==i) scelto=i; } else if(scelto!==i){scelto=i;az+=.6;}
    if(Math.random()<o.E){ const w=[0,1,2,3,4,5,6,7].find(g=>!(typeof perChi==='function'?clienti.some(x=>x&&x.posti.includes(g)):c.posti.includes(g))&&scorte[g].n>0); if(w!==undefined)metti(w,i); } else metti(c.posti[k],i); break; } }
 }
 return stato==='gioco'?null:t; };
let ult; fine=()=>{stato='fine';ult=chiudiConti();};
window.carriera=(o,G,N,compra)=>{ const righe=[...Array(G)].map(()=>({st:0,tre:0,una:0,persi:0,cassa:0,mance:0,dur:0,rit:0,bl:0}));
 for(let n=0;n<N;n++){ localStorage.clear(); soldi=0; arr=[]; for(const k in liv)liv[k]=0;
  for(let g=0;g<G;g++){ inizia(); const r0=ritmo,t=gioca(o),q=righe[g]; if(t===null){q.bl++;stato='fine';break;} q.st+=ult.s;q.tre+=ult.s===3;q.una+=ult.s===1;q.persi+=persi;q.cassa+=ult.cassa;q.mance+=mance;q.dur+=t;q.rit+=r0;
   if(compra){ let m; while((m=merci().sort((a,b)=>a.p-b.p)[0])&&m.p<=soldi){soldi-=m.p;m.fai();} if(!merci().length&&!righe.tutto)righe.tutto=g+1; } } }
 return {tutto:righe.tutto,r:righe.map((q,g)=>[g+1,...['rit','st','tre','una','persi','cassa','mance','dur'].map(k=>+(q[k]/N).toFixed(2)),q.bl])}; };
window.gara=(o)=>{inizia(true);const p=JSON.stringify(piano);gioca(o);return [p,ult.s,ult.cassa,persi];};
