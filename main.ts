import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',F=Math.floor;
const[DV,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e!==undefined,w=v=>v===+v,z=v=>v===v+'',h=v=>typeof v==='boolean';
const ck=c=>{if(c)throw VL};
const fin=r=>{if(!isFinite(r))throw NU;return r};
const db=s=>{if(s<61||s>2958465)throw NU;return s};
const N=v=>{if(e(v))throw v;if(w(v))return v;if(h(v))return v?1:0;if(v===null)return 0;let m=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?$/.exec(v.trim());if(!m)throw VL;let n=+m[1];return m[2]?n/100:n};
const S=v=>{if(e(v))throw v;if(z(v))return v;if(v===null)return'';if(h(v))return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))};
const B=v=>{if(e(v))throw v;if(h(v))return v;if(w(v))return v!==0;if(v===null)return false;let u=v.toUpperCase();if(u==='TRUE'||u==='FALSE')return u==='TRUE';throw VL};
const J=v=>Math.trunc(N(v));
const M=(a,b)=>{if(a===null)a=w(b)?0:z(b)?'':false;if(b===null)b=w(a)?0:z(a)?'':false;let x=w(a)?0:z(a)?1:2,y=w(b)?0:z(b)?1:2;if(x!==y)return x<y?-1:1;if(w(a))return a<b?-1:a>b?1:0;if(z(a)){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return(a?1:0)-(b?1:0)};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(]))|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tk=s=>{let a=[];TR.lastIndex=0;while(TR.lastIndex<s.length){if(/^\s*$/.test(s.slice(TR.lastIndex)))break;let m=TR.exec(s);if(!m)throw 0;if(m[1])a.push(['n',+m[1]]);else if(m[2])a.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3])a.push(['r',m[3]]);else if(m[4])a.push(['w',m[4]]);else a.push(['o',m[5]])}return a};
let T,P,GR,CL,CR;
const io=o=>T[P]?.[0]==='o'&&T[P][1]===o;
const et=o=>io(o)?(P++,1):0;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const pl=i=>{if(i>4)return pu();let l=pl(i+1);while(T[P]?.[0]==='o'&&LV[i].includes(T[P][1]))l=['o',T[P++][1],l,pl(i+1)];return l};
const pu=()=>{if(et('-'))return['-',pu()];if(et('+'))return pu();let x=pr();while(et('%'))x=['%',x];return x};
const pr=()=>{let t=T[P++];if(!t)throw 0;if(t[0]==='n'||t[0]==='s')return[t[0],t[1]];if(t[0]==='r'){let p=t[1].replaceAll('$','').split(':').map(x=>[x.charCodeAt()-64,+x.slice(1)]),a=p[0],x=p.length===1?['r',a[0],a[1]]:['g',Math.min(a[0],p[1][0]),Math.min(a[1],p[1][1]),Math.max(a[0],p[1][0]),Math.max(a[1],p[1][1])];GR.push(x);return x}if(t[0]==='o'&&t[1]==='('){let y=pl(0);if(!et(')'))throw 0;return y}if(t[0]==='w'){let u=t[1].toUpperCase();if(et('(')){let a=[];if(!io(')')){a.push(pl(0));while(et(','))a.push(pl(0))}if(!et(')'))throw 0;return['f',u,a]}return u==='TRUE'?['b',1]:u==='FALSE'?['b',0]:['?']}throw 0};
const cv=(c,r)=>{let k=r*32+c;if(CR.has(k))return CI;let cell=CL.get(k);if(!cell?.f)return cell?.v??null;if(cell.d)return cell.m;let v;try{v=V(cell.a)}catch(x){if(!e(x))throw x;v=x}cell.d=1;cell.m=v;return v};
const cvt=(c,r)=>{let v=cv(c,r);if(e(v))throw v;return v};
const rt=x=>x[0]==='r'?[x[1],x[2],x[1],x[2]]:x[0]==='g'?[x[1],x[2],x[3],x[4]]:null;
const cs=x=>{let q=rt(x);if(!q)return null;let a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)a.push(cv(c,r));return a};
const ea=(a,cf,vf)=>{for(let g of a){let q=cs(g);if(q)for(let v of q)cf(v);else vf(g)}};
const lk=(val,list,ty)=>{let best=-1;for(let i=0;i<list.length;i++){let v=list[i];if(v===null||e(v)||typeof v!==typeof val)continue;let c=M(v,val);if(ty===0){if(c===0)return i}else{if(ty===1?c>0:c<0)break;best=i}}return best};
const V=x=>{let t=x[0];if(t==='n')return fin(x[1]);if(t==='s')return x[1];if(t==='b')return!!x[1];if(t==='?')throw NM;if(t==='r')return cvt(x[1],x[2]);if(t==='g')throw VL;if(t==='-')return fin(-N(V(x[1])));if(t==='%')return fin(N(V(x[1]))/100);if(t==='o'){let op=x[1];if(op==='&')return S(V(x[2]))+S(V(x[3]));if('<=>'.includes(op[0])){let c=M(V(x[2]),V(x[3]));return op==='='?c===0:op==='<>'?c!==0:op==='<'?c<0:op==='>'?c>0:op==='<='?c<=0:c>=0}let a=N(V(x[2])),b=N(V(x[3]));if(op==='/'&&b===0)throw DV;if(op==='^'&&a===0&&b<=0)throw b===0?NU:DV;return fin(op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:op==='/'?a/b:Math.pow(a,b))}if(t==='f')return Fn(x[1],x[2]);throw VL};
const Fn=(nm,a)=>{let L=a.length;
if(['SUM','AVERAGE','MIN','MAX'].includes(nm)){let nums=[];ea(a,v=>{if(e(v))throw v;if(w(v))nums.push(v)},g=>nums.push(N(V(g))));if(nm==='MIN'||nm==='MAX')return nums.length?nm==='MIN'?Math.min(...nums):Math.max(...nums):0;let s=0;for(let n of nums)s+=n;fin(s);if(nm==='SUM')return s;if(!nums.length)throw DV;return s/nums.length}
if(nm==='COUNT'){let c=0;ea(a,v=>{if(w(v))c++},g=>{let v;try{v=V(g)}catch(x){return}if(w(v)||h(v))c++;else if(z(v)){try{N(v);c++}catch(x){}}});return c}
if(nm==='IF'){ck(L<2||L>3);return B(V(a[0]))?V(a[1]):L===3?V(a[2]):false}
if(nm==='CONCAT'){let s='';ea(a,v=>{if(e(v))throw v;s+=S(v)},g=>s+=S(V(g)));return s}
if(nm==='LEFT'||nm==='RIGHT'){ck(L<1||L>2);let t=S(V(a[0])),n=L===2?J(V(a[1])):1;ck(n<0);return nm==='LEFT'?t.slice(0,n):n>=t.length?t:t.slice(t.length-n)}
if(nm==='LEN'){ck(L!==1);return S(V(a[0])).length}
if(nm==='DATE'){ck(L!==3);let y=J(V(a[0]));if(y<1900||y>9999)throw NU;return db(Date.UTC(y,J(V(a[1]))-1,J(V(a[2])))/86400000+25569)}
if(['YEAR','MONTH','DAY'].includes(nm)){ck(L!==1);let d=new Date((db(F(N(V(a[0]))))-25569)*86400000);return d['getUTC'+(nm==='YEAR'?'FullYear':nm==='MONTH'?'Month':'Date')]()+(nm==='MONTH')}
if(nm==='VLOOKUP'){ck(L<3||L>4);let val=V(a[0]);if(val===null)throw NA;let q=rt(a[1]);if(!q)throw VL;let col=J(V(a[2])),ap=L===4?B(V(a[3])):true;ck(col<1);if(col>q[2]-q[0]+1)throw RF;let idx=lk(val,cs(['g',q[0],q[1],q[0],q[3]]),ap?1:0);if(idx<0)throw NA;return cvt(q[0]+col-1,q[1]+idx)}
if(nm==='INDEX'){ck(L<2||L>3);let q=rt(a[0]);if(!q)throw VL;let r1=J(V(a[1])),y=q[3]-q[1]+1,g=q[2]-q[0]+1,row,col;if(L===2&&y===1&&g>1){row=1;col=r1}else{row=r1;col=L===2?1:J(V(a[2]))}ck(row<1||col<1);if(row>y||col>g)throw RF;return cvt(q[0]+col-1,q[1]+row-1)}
if(nm==='MATCH'){ck(L<2||L>3);let val=V(a[0]);if(val===null)throw NA;let q=rt(a[1]);if(!q)throw VL;let ty=L===3?Math.sign(J(V(a[2]))):1;if(q[3]>q[1]&&q[2]>q[0])throw NA;let idx=lk(val,cs(a[1]),ty);if(idx<0)throw NA;return idx+1}
throw NM};
const fm=v=>v===null?'0':e(v)?v.e:h(v)?(v?'TRUE':'FALSE'):JSON.stringify(v);
const sv=text=>{CL=new Map();let od=[];for(let line of text.split('\n'))if(line){let tab=line.indexOf('\t'),ref=line.slice(0,tab),content=line.slice(tab+1),k=+ref.slice(1)*32+ref.charCodeAt()-64;if(content[0]==='='){let ast;GR=[];try{T=tk(content.slice(1));P=0;ast=pl(0);if(P<T.length)throw 0}catch(x){ast=['g'];GR=[]}CL.set(k,{f:1,a:ast,g:GR});od.push([ref,k])}else{let v=content[0]==="'"?content.slice(1):content==='TRUE'?true:content==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(content)?+content:content;CL.set(k,{f:0,v})}}let ed=new Map();for(let [ref,k] of od){let s=new Set();for(let x of CL.get(k).g){let q=rt(x);for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let kk=r*32+c;if(CL.get(kk)?.f)s.add(kk)}}ed.set(k,s)}CR=new Set();for(let [ref,k] of od){let seen=new Set(),stack=[...ed.get(k)];while(stack.length){let u=stack.pop();if(u===k){CR.add(k);break}if(!seen.has(u)){seen.add(u);stack.push(...ed.get(u))}}}return od.map(([ref,k])=>ref+'\t'+fm(cv(k%32,F(k/32)))+'\n').join('')};
for(let id of rd(I)){mk(O+'/'+id,{recursive:true});wf(O+'/'+id+'/values.txt',sv(rf(I+'/'+id+'/workbook.txt','utf8')))}
