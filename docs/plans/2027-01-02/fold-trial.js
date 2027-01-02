const fs=require('fs'),path='/home/user/apk-quicksolid/app/assets/';
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),nrm=a=>a.map(v=>v/len(a));
const E=1e-7,tn=(m,t)=>nrm(cr(sub(m.p[t[1]],m.p[t[0]]),sub(m.p[t[2]],m.p[t[0]])));
function box(w,l,h){const p=[];for(const z of[0,h])for(const[x,y]of[[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]])p.push([x,y,z]);const t=[[0,2,1],[0,3,2],[4,5,6],[4,6,7]];for(let i=0;i<4;i++){const j=(i+1)%4;t.push([i,j,j+4],[i,j+4,i+4])}return{p,t}}
function prism(o,h){const n=o.length,m={p:[...o.map(q=>[...q,0]),...o.map(q=>[...q,h])],t:[]};const id=[...o.keys()];const r=cdt(o,id.map(i=>[i,(i+1)%n]),q=>inside(q,o));r.forEach(([a,b,c])=>m.t.push([a,c,b],[a+n,b+n,c+n]));for(let i=0;i<n;i++){const j=(i+1)%n;m.t.push([i,j,j+n],[i,j+n,i+n])}return m}
const inside=(q,o)=>{let c=false;for(let i=0,j=o.length-1;i<o.length;j=i++)if((o[i][1]>q[1])!==(o[j][1]>q[1])&&q[0]<(o[j][0]-o[i][0])*(q[1]-o[i][1])/(o[j][1]-o[i][1])+o[i][0])c=!c;return c};
const or=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
// greedy triangulation with given edges, then Delaunay flips; flat(a,b,c,d)=this quad stays flat after the move -> no matter
function cdt(P,edges,keep){const n=P.length,es=[],X=([a,b],[c,d])=>{if(a===c||a===d||b===c||b===d)return false;return or(P[a],P[b],P[c])*or(P[a],P[b],P[d])<-1e-14&&or(P[c],P[d],P[a])*or(P[c],P[d],P[b])<-1e-14};
 const on=(a,b)=>P.some((q,i)=>i!==a&&i!==b&&Math.abs(or(P[a],P[b],q))<1e-9&&dot(sub(q,P[a]),sub(q,P[b]))<0);
 edges.forEach(e=>es.push(e));const all=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)all.push([a,b]);all.sort((e,f)=>len(sub(P[e[0]],P[e[1]]))-len(sub(P[f[0]],P[f[1]])));
 const key=(a,b)=>a<b?a*9999+b:b*9999+a,has=new Set(es.map(e=>key(...e)));for(const e of all){if(has.has(key(...e))||on(...e)||es.some(f=>X(e,f)))continue;es.push(e);has.add(key(...e))}
 const T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(has.has(key(a,b)))for(let c=b+1;c<n;c++)if(has.has(key(a,c))&&has.has(key(b,c))){const o=or(P[a],P[b],P[c]);if(Math.abs(o)<1e-10)continue;const t=o>0?[a,b,c]:[a,c,b];if(P.some((q,i)=>i!==a&&i!==b&&i!==c&&or(P[t[0]],P[t[1]],q)>1e-9&&or(P[t[1]],P[t[2]],q)>1e-9&&or(P[t[2]],P[t[0]],q)>1e-9))continue;const m=[0,1].map(i=>(P[a][i]+P[b][i]+P[c][i])/3);if(keep(m))T.push(t)}return T}
// one fold: points on ONE flat side, lines between them, all moved by v
function fold(m,pts,lines,v){m={p:m.p.map(q=>[...q]),t:m.t.map(q=>[...q])};
 const ids=pts.map(q=>{let i=m.p.findIndex(r=>len(sub(r,q))<1e-6);if(i<0){m.p.push([...q]);i=m.p.length-1;
   // on an edge: both triangles at it are parted
   for(const t of[...m.t])for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],c=t[(k+2)%3],d=sub(m.p[b],m.p[a]),s=dot(sub(q,m.p[a]),d)/dot(d,d);if(s>E&&s<1-E&&len(sub(q,add(m.p[a],d.map(x=>x*s))))<1e-6){m.t.splice(m.t.indexOf(t),1,[a,i,c],[i,b,c]);break}}}return i});
 // the flat side that holds every point
 const holds=(t)=>{const n=tn(m,t),o=m.p[t[0]];return pts.every(q=>Math.abs(dot(sub(q,o),n))<1e-5)};const ins=(t,q)=>{const n=tn(m,t);return[0,1,2].every(k=>dot(cr(sub(m.p[t[(k+1)%3]],m.p[t[k]]),sub(q,m.p[t[k]])),n)>-1e-7)};
 const mid=pts.reduce(add).map(x=>x/pts.length),start=m.t.find(t=>holds(t)&&ins(t,mid))||m.t.find(t=>holds(t)&&pts.some(q=>ins(t,q)));if(!start)throw Error('the points are not on one flat side');
 const n0=tn(m,start),side=[start];for(let i=0;i<side.length;i++)for(const t of m.t)if(!side.includes(t)&&dot(tn(m,t),n0)>1-1e-9&&holds(t)&&t.filter(x=>side[i].includes(x)).length===2)side.push(t);
 const has=new Set(side.flatMap(t=>[0,1,2].map(k=>t[k]+'_'+t[(k+1)%3]))),rim=[...has].map(e=>e.split('_').map(Number)).filter(([a,b])=>!has.has(b+'_'+a));
 const use=[...new Set([...rim.flat(),...ids])],u=nrm(sub(m.p[rim[0][1]],m.p[rim[0][0]])),w=cr(n0,u),P=use.map(i=>[dot(m.p[i],u),dot(m.p[i],w)]),L=(i)=>use.indexOf(i);
 const old=side.map(t=>t.map(i=>[dot(m.p[i],u),dot(m.p[i],w)])),keep=q=>old.some(t=>[0,1,2].every(k=>or(t[k],t[(k+1)%3],q)>-1e-9));
 const E0=rim.map(([a,b])=>[L(a),L(b)]),E1=lines.map(([a,b])=>[L(ids[a]),L(ids[b])]).filter(([a,b])=>!E0.some(e=>e.includes(a)&&e.includes(b)));
 const nt=cdt(P,[...E0,...E1],keep).map(t=>t.map(i=>use[i]));m.t=m.t.filter(t=>!side.includes(t)).concat(nt);ids.forEach(i=>{m.p[i]=add(m.p[i],v)});return m}
const vol=m=>m.t.reduce((s,t)=>s+dot(m.p[t[0]],cr(m.p[t[1]],m.p[t[2]]))/6,0);
(async()=>{require(path+'vendor/manifold.wasm.js');const make=(await import(path+'vendor/manifold.js'), globalThis.ManifoldModule);globalThis.document={baseURI:'file:///'};const W=await make({wasmBinary:Buffer.from(globalThis.MANIFOLD_WASM,'base64')});W.setup();const out={};
 const solid=m=>new W.Manifold(new W.Mesh({numProp:3,vertProperties:Float32Array.from(m.p.flat()),triVerts:Uint32Array.from(m.t.flat())}));
 const say=(k,m,want)=>{let s='?',v=NaN;try{const q=solid(m);s=q.status();v=q.volume()}catch(e){s=String(e.message||e)}console.log(k.padEnd(34),s,'volume',v.toFixed(4),want===undefined?'':'by formula '+want.toFixed(4));out[k]=m};
 const w=6,l=10,h=3,r=2,b=box(w,l,h);
 const g=fold(b,[[0,-5,3],[0,5,3]],[[0,1]],[0,0,r]);say('1 gable',g,w*l*h+w*r*l/2);
 const a=3;say('2 hip (line ends inside)',fold(b,[[0,-5+a,3],[0,5-a,3]],[[0,1]],[0,0,r]),w*l*h+r*w*(2*l+(l-2*a))/6);
 say('3 pyramid (one point)',fold(b,[[0,0,3]],[],[0,0,r]),w*l*h+w*l*r/3);
 const q=[[-1.5,-2.5,3],[1.5,-2.5,3],[1.5,2.5,3],[-1.5,2.5,3]],ql=[[0,1],[1,2],[2,3],[3,0]],A1=w*l,A2=15,Am=(w+3)/2*(l+5)/2;say('4 shape, sloping sides',fold(b,q,ql,[0,0,r]),A1*h+r/6*(A1+4*Am+A2));
 const L=[[0,0],[10,0],[10,5],[5,5],[5,10],[0,10]];say('5 L-house, one bent line',fold(prism(L,3),[[10,2.5,3],[2.5,2.5,3],[2.5,10,3]],[[0,1],[1,2]],[0,0,r]));
 say('6 roof, then line on its slope',fold(g,[[3,-1.5,3],[1.5,0,4],[3,1.5,3]],[[0,1],[1,2]],[0,0,.0001]));
 say('7 shed (edge of the box)',fold(b,[[3,-5,3],[3,5,3]],[[0,1]],[0,0,r]),w*l*h+w*l*r/2);
 say('8 gable pushed down 1',fold(b,[[0,-5,3],[0,5,3]],[[0,1]],[0,0,-1]),w*l*h-w*l/2);
 say('9 pushed down 4, through bottom',fold(b,[[0,-5,3],[0,5,3]],[[0,1]],[0,0,-4]));
 say('10 line on a wall pulled out 1',fold(b,[[3,-5,1.5],[3,5,1.5]],[[0,1]],[1,0,0]),w*l*h+h*1*l/2);
 say('11 zigzag line',fold(b,[[0,-5,3],[1.5,-2,3],[-1.5,2,3],[0,5,3]],[[0,1],[1,2],[2,3]],[0,0,r]));
 {const s=solid(g),c=W.Manifold.cylinder(6,.5,.5,48).translate([1.5,0,0]),d=s.subtract(c);console.log('chimney hole through the gable:',d.status(),'genus',d.genus(),'cut',(s.volume()-d.volume()).toFixed(4),'by formula',(d&&48/2*Math.sin(2*Math.PI/48)*.25*4).toFixed(4))}
 {const t=performance.now();for(let i=0;i<200;i++)fold(b,q,ql,[0,0,1+i/100]);console.log('one fold',((performance.now()-t)/200).toFixed(3),'ms (PC)')}
 fs.writeFileSync(process.argv[2],JSON.stringify(out))})().catch(e=>{console.log(e);process.exit(1)})
