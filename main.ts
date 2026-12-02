import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:D='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[VE,DE,RE,NE,NA,NU,CI]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(s=>({e:s}));
const e=v=>v&&typeof v=='object',K=(c,r)=>r*32+c,I=Number.isFinite;
const Z=x=>I(x)?x:NU;
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function Q(s){
const t=[];let a=0;
while(a<s.length){
X.lastIndex=a;
const m=X.exec(s);
if(!m){if(s.slice(a).trim())throw 0;break}
a=X.lastIndex;
let h=1;while(m[h]==null)h++;
t.push([h-1,h==2?m[h].slice(1,-1).replace(/""/g,'"'):h==3?m[h].replace(/\$/g,''):h==4?m[h].toUpperCase():h==1?+m[h]:m[h]]);
}
let i=0;
const k=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const j=v=>{if(!k(v))throw 0;i++};
const B=(n,o)=>()=>{let a=n();while(t[i]&&t[i][0]==4&&o.includes(t[i][1])){a=[5,t[i++][1],a,n()]}return a};
const A=()=>{
const x=t[i++];
if(!x)throw 0;
if(x[0]<2)return[0,x[1]];
if(x[0]==2){
const z=x[1].split(':'),f=w=>[w.charCodeAt(0)&31,+w.slice(1)];
if(z.length==1){const[c,r]=f(z[0]);return[1,c,r]}
const[c1,r1]=f(z[0]),[c2,r2]=f(z[1]);
return[2,c1<c2?c1:c2,r1<r2?r1:r2,c1>c2?c1:c2,r1>r2?r1:r2];
}
if(x[0]==3){
if(k('(')){
i++;
const w=[];
for(;!k(')');i++){w.push(cm());if(!k(','))break}
j(')');
return[4,x[1],w];
}
if(x[1]=='TRUE'||x[1]=='FALSE')return[0,x[1]=='TRUE'];
return[3,x[1]];
}
if(x[1]=='('){const y=cm();j(')');return y}
throw 0;
};
const G=()=>{let a=k('-')?(i++,[6,G()]):k('+')?(i++,G()):A();for(;k('%');i++)a=[7,a];return a};
const cm=['^','*/','+-','&','=|<>|<|>|<=|>='].reduce((n,o)=>B(n,o),G);
const y=cm();
if(t[i])throw 0;
return y;
}
function b(t){return t.split('\n').filter(l=>l).map(l=>{const i=l.indexOf('\t'),f=l.slice(0,i);if(i<0)throw 0;return{ref:f,c:f.charCodeAt(0)&31,r:+f.slice(1),t:l.slice(i+1)}})}
function S(cl){
const A={},h=[];
for(const c of cl){
if(c.f=c.t[0]=='='){try{c.a=Q(c.t.slice(1))}catch{c.b=1}}
else c.v=C(c.t);
A[K(c.c,c.r)]=c;
if(c.f)h.push(c);
}
const dp=(n,o=[])=>{
const k=n[0];
if(k==1){const z=A[K(n[1],n[2])];if(z?.f)o.push(z)}
else if(k==2){for(const z of h)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])o.push(z)}
else if(k>3){const c=k==4?n[2]:k==5?[n[2],n[3]]:[n[1]];for(const a of c)dp(a,o)}
return o;
};
for(const x of h)x.d=x.b?[]:dp(x.a);
for(const x of h){
const s=[x],t=[...x.d];
while(t.length){
const w=t.pop();
if(w===x){x.i=1;break}
if(!s.includes(w)){s.push(w);t.push(...w.d)}
}
}
const V=(c,r,x)=>(x=A[K(c,r)])?x.f?x.b?NE:x.i?CI:(x.v??(x.v=v(x.a)??0)):x.v:null;
const Y=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=(v,m)=>k(v)==0?v:v==null?0:e(v)?v:k(v)==2?+v:(m=Y.exec(v))==null?VE:+m[1]/(m[2]?100:1);
const W=(x,n)=>(n=N(v(x)),e(n)?n:Math.trunc(n));
const T=v=>k(v)==1?v:v==null?'':e(v)?v:k(v)==2?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const Bo=(v,u)=>typeof v=='boolean'?v:e(v)?v:v==null?false:k(v)==0?v!=0:(u=v.toUpperCase(),{'TRUE':true,'FALSE':false}[u]??VE);
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const O=(a,b,c,w)=>{
if(a==null)a=[0,'',false][k(b)];else if(b==null)b=[0,'',false][k(a)];
c=k(a);w=k(b);
return c!=w?c<w?-1:1:(c==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0);
};
const R=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const L=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const J=(a,f)=>{const o=[];for(const x of a){const q=R(x);if(q!=null){for(const w of L(q)){if(e(w))return w;if(k(w)==0)o.push(w)}}else{const w=N(v(x));if(e(w))return w;o.push(w)}}return f(o)};
const E=x=>x.reduce((p,n)=>p+n,0);
const u=(v,l,t)=>{
let f=-1;
const q=k(v);
for(let n=0;n<l.length;n++){
const x=l[n];
if(x==null||e(x)||k(x)!=q)continue;
const o=O(x,v);
if(t==0){if(o==0)return n}else if(o*t<=0)f=n;else break;
}
return f;
};
const fn={
SUM:[1,99,a=>J(a,x=>Z(E(x)))],
AVERAGE:[1,99,a=>J(a,x=>x.length?Z(E(x)/x.length):DE)],
MIN:[1,99,a=>J(a,x=>x.length?Math.min(...x):0)],
MAX:[1,99,a=>J(a,x=>x.length?Math.max(...x):0)],
COUNT:[1,99,a=>{let n=0;for(const x of a){const q=R(x);if(q!=null){for(const w of L(q))if(typeof w=='number')n++;continue}const w=v(x);if(w!=null&&!e(N(w)))n++}return n}],
IF:[2,3,a=>{const c=Bo(v(a[0]));if(e(c))return c;return c?v(a[1]):a[2]?v(a[2]):false}],
VLOOKUP:[3,4,a=>{const x=v(a[0]);if(e(x))return x;if(x==null)return NA;const q=R(a[1]);if(q==null)return VE;const c=W(a[2]);if(e(c))return c;const p=a[3]?Bo(v(a[3])):true;if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?VE:RE;q[3]=q[1];const n=u(x,L(q),p?1:0);return n<0?NA:V(q[1]+c-1,q[2]+n)}],
INDEX:[2,3,a=>{const q=R(a[0]);if(q==null)return VE;let r=W(a[1]);if(e(r))return r;let c=1;if(a[2]){c=W(a[2]);if(e(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return V(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{const x=v(a[0]);if(e(x))return x;if(x==null)return NA;const q=R(a[1]);if(q==null)return VE;let t=1;if(a[2]){t=W(a[2]);if(e(t))return t;t=Math.sign(t)}if((q[4]-q[2])*(q[3]-q[1]))return NA;const n=u(x,L(q),t);return n<0?NA:n+1}],
CONCAT:[1,99,a=>{let s='';for(const x of a){const q=R(x);for(const w of q!=null?L(q):[v(x)]){const t=T(w);if(e(t))return t;s+=t}}return s}],
LEFT:[1,2,a=>s(a,1)],
RIGHT:[1,2,a=>s(a,0)],
LEN:[1,1,a=>{const t=T(v(a[0]));return e(t)?t:t.length}],
DATE:[3,3,a=>{const y=a.map(W);for(const n of y)if(e(n))return n;if(y[0]<1900||y[0]>9999)return NU;const t=Date.UTC(y[0],y[1]-1,1);if(!I(t))return NU;const s=t/864e5+y[2]-1+25569;return!I(s)||s<61||s>2958465?NU:s}],
YEAR:[1,1,a=>p(a,0)],
MONTH:[1,1,a=>p(a,1)],
DAY:[1,1,a=>p(a,2)],
};
const s=(a,l,t,n)=>(t=T(v(a[0])),e(t)?t:(n=a[1]?W(a[1]):1,e(n)?n:n<0?VE:l?t.slice(0,n):n==0?'':t.slice(-n)));
const p=(a,k,n,w)=>(n=W(a[0]),e(n)?n:!I(n)||n<61||n>2958465?NU:(w=new Date((n-25569)*864e5),[w.getUTCFullYear(),w.getUTCMonth()+1,w.getUTCDate()][k]));
const $=[n=>n[1],n=>V(n[1],n[2]),()=>VE,()=>NE,n=>{const x=fn[n[1]];if(!x)return NE;const a=n[2];if(a.length<x[0]||a.length>x[1])return VE;return x[2](a)},n=>y(n[1],v(n[2]),v(n[3])),n=>{const z=N(v(n[1]));return e(z)?z:-z||0},n=>{const x=N(v(n[1]));return e(x)?x:x/100}];
function v(n){return $[n[0]](n)}
const y=(o,a,b,s,t,c,x,z,w)=>o=='&'?(s=T(a),e(s)?s:(t=T(b),e(t)?t:s+t)):e(a)?a:e(b)?b:!'+-*/^'.includes(o)?(c=O(a,b),{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]):(x=N(a),e(x)?x:(z=N(b),e(z)?z:o!='^'?{'+':Z(x+z),'-':Z(x-z),'*':Z(x*z),'/':z==0?DE:Z(x/z)}[o]:x==0?(z==0?NU:z<0?DE:0):(w=Math.pow(x,z),w!==w?NU:Z(w))));
return[V,h];
}
const F=v=>e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
for(const id of readdirSync(D)){
const[s,h]=S(b(readFileSync(D+'/'+id+'/workbook.txt','utf8')));
mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',h.map(x=>x.ref+'\t'+F(s(x.c,x.r))+'\n').join(''));
}
