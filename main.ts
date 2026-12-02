import{readdirSync as l,readFileSync as r,mkdirSync as m,writeFileSync as w}from'node:fs';
const[A,E,H,W,Z,h,u]='#DIV/0!|#VALUE!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|').map(e=>({e}));
const Y=v=>typeof v==='number'?0:typeof v==='string'?1:typeof v==='boolean'?2:3,B=v=>v&&v.e;
const M=Math,D=Date,F=Number.isFinite,J=JSON.stringify,S=String,L=s=>s.toLowerCase();
const nr=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
 N=v=>Y(v)===0?v:v===null?0:B(v)?v:Y(v)===2?+v:Y(v)===1?(m=>m?+m[1]/(m[2]?100:1):E)(nr.exec(v)):E,
 T=v=>Y(v)===1?v:v===null?'':B(v)?v:Y(v)===2?v?'TRUE':'FALSE':S(+v.toPrecision(15)),
 U=v=>Y(v)===2?v:B(v)?v:v===null?false:Y(v)===0?v!==0:Y(v)===1&&/^(true|false)$/i.test(v)?L(v)==='true':E,
 K=v=>Y(v)>1?2:Y(v);
function O(a,b){
if(a===null)a=Y(b)===0?0:Y(b)===1?'':false;
if(b===null)b=Y(a)===0?0:Y(a)===1?'':false;
let d=K(a)-K(b);if(d)return d;if(Y(a)===1){a=L(a);b=L(b)}return a<b?-1:a>b?1:0}
const fn='SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),
 re=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy,
 pr={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let C=new Map(),get,st=[],fs=[];
const id=s=>{s=s.replaceAll('$','');return+s.slice(1)*32+s.charCodeAt(0)-64};
function P(src){
let ds=[],ts=[];re.lastIndex=0;
for(let m;m=re.exec(src);)ts.push(m[1]?['v',+m[1]]:m[2]?['v',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3]]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
let i=0,op=s=>ts[i]?.[1]===s;
function p(min=0){
let t=ts[i++],n;
if(t[0]==='v')n=t;
else if(t[0]==='r'){let[a,b]=t[1].split(':'),x=id(a),y=id(b||a),c=x%32,r=x>>5,d=y%32,s=y>>5;n=b?['r',M.min(c,d),M.min(r,s),M.max(c,d),M.max(r,s)]:['c',x];ds.push(n)}
else if(t[0]==='w'&&op('(')){i++;let a=[];if(!op(')')){a.push(p());while(op(',')){i++;a.push(p())}}i++;n=['f',fn.indexOf(t[1]),a]}
else if(t[1]==='('){n=p();i++}
else if(t[0]==='w')n=t[1]==='TRUE'||t[1]==='FALSE'?['v',t[1]==='TRUE']:['n'];
else n=['u',t[1],p(7)];
while(i<ts.length){let o=ts[i][1];if(o==='%'&&min<=6){i++;n=['%',n];continue}let k=pr[o];if(!k||k<min)break;i++;n=['b',o,n,p(k+1)]}
return n
}
return[p(),ds]}
function V(x){
x.s=1;st.push(x);
for(let n of x.ds)for(let y of fs)if(n[0]==='c'?y===C.get(n[1]):y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4]){
if(!y.s)V(y);else if(y.s===1)for(let i=st.indexOf(y);i<st.length;i++)st[i].cyc=1}
st.pop();x.s=2}
const dt=(y,m,d)=>{let x=new D(0);x.setUTCFullYear(y,m-1,d);return x.getTime()/864e5+25569},
pt=x=>{let d=new D((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
const Q=n=>n[0]==='r'?{c:n[1],r:n[2],d:n[3],s:n[4]}:n[0]==='c'?{c:n[1]%32,r:n[1]>>5,d:n[1]%32,s:n[1]>>5}:null,
 X=q=>{let a=[];for(let r=q.r;r<=q.s;r++)for(let c=q.c;c<=q.d;c++)a.push(get(r*32+c));return a},
 I=v=>B(v)?v:M.trunc(v),G=x=>F(x)?x:h,R=x=>x>=61&&x<=2958465;
 function e(n){
let k=n[0];if(k==='v')return n[1];if(k==='c')return get(n[1]);if(k==='r')return E;if(k==='n')return W;
if(k==='u'){let v=e(n[2]);if(n[1]==='+')return v;let x=N(v);return B(x)?x:x===0?0:-x}
if(k==='%'){let x=N(e(n[1]));return B(x)?x:x/100}
if(k==='f')return f(n[1],n[2]);
return b(n[1],e(n[2]),e(n[3]))}
function b(o,a,b){
if(B(a))return a;if(B(b))return b;
if(o==='&'){a=T(a);if(B(a))return a;b=T(b);return B(b)?b:a+b}
if(' = <> < > <= >= '.includes(' '+o+' ')){let x=O(a,b);return o==='='?x===0:o[1]==='='?o[0]==='<'?x<=0:x>=0:o==='<'?x<0:o==='>'?x>0:x!==0}
let x=N(a);if(B(x))return x;let y=N(b);if(B(y))return y;
if(o==='/')return y?G(x/y):A;
if(o==='^'){if(!x&&!y)return h;if(!x&&y<0)return A;let z=M.pow(x,y);return isNaN(z)?h:G(z)}
return G(o==='+'?x+y:o==='-'?x-y:x*y)}
 function g(ag,md){
 let o=[],ct=0;
for(let a of ag){let q=Q(a);
for(let v of q?X(q):[e(a)]){
if(md===4){if(Y(v)===0||!q&&(Y(v)===2||Y(v)===1&&!B(N(v))))ct++;continue}
if(B(v))return v;
if(q&&md!==5){if(Y(v)===0)o.push(v)}
else{v=md===5?T(v):N(v);if(B(v))return v;o.push(v)}
}
}
 return md===4?ct:o}
function f(n,a){
 let cnt=(l,h=l)=>a.length>=l&&a.length<=h,val=i=>e(a[i]),int=i=>I(N(val(i))),q,r,c;
if(n<0)return W;
if(n<5){let x=g(a,n===4?4:0);if(B(x)||n===4)return x;let s=x.reduce((p,v)=>p+v,0);return n===0?G(s):n===1?x.length?G(s/x.length):A:x.length?Math[n===2?'min':'max'](...x):0}
if(n===5){if(!cnt(2,3))return E;let c=U(val(0));return B(c)?c:e(c?a[1]:a[2]||['v',false])}
if(n===9){let x=g(a,5);return B(x)?x:x.join('')}
if(n>=10&&n<=12){if(!cnt(1,n===12?1:2))return E;let s=T(val(0));if(B(s)||n===12)return B(s)?s:s.length;let z=cnt(2)?int(1):1;return B(z)?z:z<0?E:n===10?s.slice(0,z):z?s.slice(-z):''}
if(n===13){if(!cnt(3))return E;let x=[];for(let i=0;i<3;i++){let z=int(i);if(B(z))return z;x.push(z)}let[y,m,d]=x,z=dt(y,m,d);return y<1900||y>9999||!R(z)?h:z}
if(n>=14){if(!cnt(1))return E;let x=N(val(0));if(B(x))return x;x=M.floor(x);if(!R(x))return h;return pt(x)[n-14]}
if(n===7){if(!cnt(2,3))return E;q=Q(a[0]);if(!q)return E;r=int(1);if(B(r))return r;c=1;if(cnt(3)){c=int(2);if(B(c))return c}else if(q.r===q.s&&q.d>q.c){c=r;r=1}}
if(n===6||n===8){
if(n===6?!cnt(3,4):!cnt(2,3))return E;
let v=val(0);if(B(v))return v;if(v===null)return Z;q=Q(a[1]);if(!q)return E;c=1;let t=1;
if(n===6){c=int(2);if(B(c))return c;let ap=cnt(4)?U(val(3)):true;if(B(ap))return ap;t=ap?1:0;if(c<1)return E;if(c>q.d-q.c+1)return H}
else{if(cnt(3)){t=int(2);if(B(t))return t;t=Math.sign(t)}if(q.r!==q.s&&q.c!==q.d)return Z}
let xs=n===6?X({c:q.c,r:q.r,d:q.c,s:q.s}):X(q),j=-1;
for(let i=0;i<xs.length;i++){let z=xs[i];if(z===null||B(z)||K(z)!==K(v))continue;let d=O(z,v);if(t===0){if(!d){j=i;break}}else if(t===1?d<=0:d>=0)j=i;else break}
if(j<0)return Z;if(n===8)return j+1;r=j+1
}
if(n===7||n===6)return r<1||c<1?E:r>q.s-q.r+1||c>q.d-q.c+1?H:get((q.r+r-1)*32+q.c+c-1);
return W}
function run(){
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let d of l(i)){
let b=i+'/'+d+'/',p=o+'/'+d,s=r(b+'workbook.txt','utf8');C.clear();fs=[];
for(let l of s.split('\n'))if(l){let[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,y=+r.slice(1),x={c,r:y,ref:r};C.set(y*32+c,x);if(s[0]==='='){[x.a,x.ds]=P(s.slice(1));fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(?:\.\d+)?$/.test(s)?+s:s}
st=[];for(let x of fs)if(!x.s)V(x);
get=k=>{let x=C.get(k);return !x?null:!x.a?x.v:x.cyc?u:x.v===undefined?(x.v=e(x.a)):x.v};
let z=[];for(let[k,x]of C)if(x.a){let v=get(k);z.push(x.ref+'\t'+(B(v)?v.e:Y(v)===1?J(v):Y(v)===2?v?'TRUE':'FALSE':S(v||0)))}
m(p,{recursive:true});w(p+'/values.txt',z.join('\n')+'\n')
 }
}
run();
