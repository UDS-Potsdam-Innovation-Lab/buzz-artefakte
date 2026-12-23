// uds.tickets: Editor aus CollabHub 9ca993b
var Z=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(r){throw t=[r],r}};var C=Z(()=>{});var Ce,nr,Ke,Go,Jo,Nt=Z(()=>{C();Ce=()=>new Map,nr=n=>{let e=Ce();return n.forEach((t,r)=>{e.set(r,t)}),e},Ke=(n,e,t)=>{let r=n.get(e);return r===void 0&&n.set(e,r=t()),r},Go=(n,e)=>{let t=[];for(let[r,i]of n)t.push(e(i,r));return t},Jo=(n,e)=>{for(let[t,r]of n)if(e(r,t))return!0;return!1}});var Xe,rr=Z(()=>{C();Xe=()=>new Set});var ir,Yo,Ze,or,xn,Xo,rt,Ot=Z(()=>{C();ir=n=>n[n.length-1],Yo=(n,e)=>{for(let t=0;t<e.length;t++)n.push(e[t])},Ze=Array.from,or=(n,e)=>{for(let t=0;t<n.length;t++)if(!e(n[t],t,n))return!1;return!0},xn=(n,e)=>{for(let t=0;t<n.length;t++)if(e(n[t],t,n))return!0;return!1},Xo=(n,e)=>{let t=new Array(n);for(let r=0;r<n;r++)t[r]=e(r,t);return t},rt=Array.isArray});var wn,ar,wi=Z(()=>{C();Nt();rr();Ot();wn=class{constructor(){this._observers=Ce()}on(e,t){return Ke(this._observers,e,Xe).add(t),t}once(e,t){let r=(...i)=>{this.off(e,r),t(...i)};this.on(e,r)}off(e,t){let r=this._observers.get(e);r!==void 0&&(r.delete(t),r.size===0&&this._observers.delete(e))}emit(e,t){return Ze((this._observers.get(e)||Ce()).values()).forEach(r=>r(...t))}destroy(){this._observers=Ce()}},ar=class{constructor(){this._observers=Ce()}on(e,t){Ke(this._observers,e,Xe).add(t)}once(e,t){let r=(...i)=>{this.off(e,r),t(...i)};this.on(e,r)}off(e,t){let r=this._observers.get(e);r!==void 0&&(r.delete(t),r.size===0&&this._observers.delete(e))}emit(e,t){return Ze((this._observers.get(e)||Ce()).values()).forEach(r=>r(...t))}destroy(){this._observers=Ce()}}});var _e,Lt,sr,it,Rp,lr,Ct=Z(()=>{C();_e=Math.floor,Lt=Math.abs,sr=(n,e)=>n<e?n:e,it=(n,e)=>n>e?n:e,Rp=Number.isNaN,lr=n=>n!==0?n<0:1/n<0});var Vt,vi,Pp,Qo,Hp,Kp,dr=Z(()=>{C();Ct();Vt=Number.MAX_SAFE_INTEGER,vi=Number.MIN_SAFE_INTEGER,Pp=1<<31,Qo=Number.isInteger||(n=>typeof n=="number"&&isFinite(n)&&_e(n)===n),Hp=Number.isNaN,Kp=Number.parseInt});var ki,_l,Wp,Ml,Tl,Dl,Il,zi,Ul,Ft,ql,ea,Rt,ta,Pt=Z(()=>{C();Ot();ki=String.fromCharCode,_l=String.fromCodePoint,Wp=ki(65535),Ml=n=>n.toLowerCase(),Tl=/^\s*/g,Dl=n=>n.replace(Tl,""),Il=/([A-Z])/g,zi=(n,e)=>Dl(n.replace(Il,t=>`${e}${Ml(t)}`)),Ul=n=>{let e=unescape(encodeURIComponent(n)),t=e.length,r=new Uint8Array(t);for(let i=0;i<t;i++)r[i]=e.codePointAt(i);return r},Ft=typeof TextEncoder<"u"?new TextEncoder:null,ql=n=>Ft.encode(n),ea=Ft?ql:Ul,Rt=typeof TextDecoder>"u"?null:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0});Rt&&Rt.decode(new Uint8Array).length===1&&(Rt=null);ta=(n,e)=>Xo(e,()=>n).join("")});var $t,Fe,Li,Ee,jl,$e,ur,R,fr,Si,Nl,Ol,Bl,ot,yn,me,Ci,Vl,Rl,Fl,ra,Pl,Kt,vn,ia,Et,oa,Zt,pr,kn=Z(()=>{C();Ct();dr();Pt();Ot();$t=class{constructor(){this.cpos=0,this.cbuf=new Uint8Array(100),this.bufs=[]}},Fe=()=>new $t,Li=n=>{let e=n.cpos;for(let t=0;t<n.bufs.length;t++)e+=n.bufs[t].length;return e},Ee=n=>{let e=new Uint8Array(Li(n)),t=0;for(let r=0;r<n.bufs.length;r++){let i=n.bufs[r];e.set(i,t),t+=i.length}return e.set(new Uint8Array(n.cbuf.buffer,0,n.cpos),t),e},jl=(n,e)=>{let t=n.cbuf.length;t-n.cpos<e&&(n.bufs.push(new Uint8Array(n.cbuf.buffer,0,n.cpos)),n.cbuf=new Uint8Array(it(t,e)*2),n.cpos=0)},$e=(n,e)=>{let t=n.cbuf.length;n.cpos===t&&(n.bufs.push(n.cbuf),n.cbuf=new Uint8Array(t*2),n.cpos=0),n.cbuf[n.cpos++]=e},ur=$e,R=(n,e)=>{for(;e>127;)$e(n,128|127&e),e=_e(e/128);$e(n,127&e)},fr=(n,e)=>{let t=lr(e);for(t&&(e=-e),$e(n,(e>63?128:0)|(t?64:0)|63&e),e=_e(e/64);e>0;)$e(n,(e>127?128:0)|127&e),e=_e(e/128)},Si=new Uint8Array(3e4),Nl=Si.length/3,Ol=(n,e)=>{if(e.length<Nl){let t=Ft.encodeInto(e,Si).written||0;R(n,t);for(let r=0;r<t;r++)$e(n,Si[r])}else me(n,ea(e))},Bl=(n,e)=>{let t=unescape(encodeURIComponent(e)),r=t.length;R(n,r);for(let i=0;i<r;i++)$e(n,t.codePointAt(i))},ot=Ft&&Ft.encodeInto?Ol:Bl,yn=(n,e)=>{let t=n.cbuf.length,r=n.cpos,i=sr(t-r,e.length),o=e.length-i;n.cbuf.set(e.subarray(0,i),r),n.cpos+=i,o>0&&(n.bufs.push(n.cbuf),n.cbuf=new Uint8Array(it(t*2,o)),n.cbuf.set(e.subarray(i)),n.cpos=o)},me=(n,e)=>{R(n,e.byteLength),yn(n,e)},Ci=(n,e)=>{jl(n,e);let t=new DataView(n.cbuf.buffer,n.cpos,e);return n.cpos+=e,t},Vl=(n,e)=>Ci(n,4).setFloat32(0,e,!1),Rl=(n,e)=>Ci(n,8).setFloat64(0,e,!1),Fl=(n,e)=>Ci(n,8).setBigInt64(0,e,!1),ra=new DataView(new ArrayBuffer(4)),Pl=n=>(ra.setFloat32(0,n),ra.getFloat32(0)===n),Kt=(n,e)=>{switch(typeof e){case"string":$e(n,119),ot(n,e);break;case"number":Qo(e)&&Lt(e)<=2147483647?($e(n,125),fr(n,e)):Pl(e)?($e(n,124),Vl(n,e)):($e(n,123),Rl(n,e));break;case"bigint":$e(n,122),Fl(n,e);break;case"object":if(e===null)$e(n,126);else if(rt(e)){$e(n,117),R(n,e.length);for(let t=0;t<e.length;t++)Kt(n,e[t])}else if(e instanceof Uint8Array)$e(n,116),me(n,e);else{$e(n,118);let t=Object.keys(e);R(n,t.length);for(let r=0;r<t.length;r++){let i=t[r];ot(n,i),Kt(n,e[i])}}break;case"boolean":$e(n,e?120:121);break;default:$e(n,127)}},vn=class extends $t{constructor(e){super(),this.w=e,this.s=null,this.count=0}write(e){this.s===e?this.count++:(this.count>0&&R(this,this.count-1),this.count=1,this.w(this,e),this.s=e)}},ia=n=>{n.count>0&&(fr(n.encoder,n.count===1?n.s:-n.s),n.count>1&&R(n.encoder,n.count-2))},Et=class{constructor(){this.encoder=new $t,this.s=0,this.count=0}write(e){this.s===e?this.count++:(ia(this),this.count=1,this.s=e)}toUint8Array(){return ia(this),Ee(this.encoder)}},oa=n=>{if(n.count>0){let e=n.diff*2+(n.count===1?0:1);fr(n.encoder,e),n.count>1&&R(n.encoder,n.count-2)}},Zt=class{constructor(){this.encoder=new $t,this.s=0,this.count=0,this.diff=0}write(e){this.diff===e-this.s?(this.s=e,this.count++):(oa(this),this.count=1,this.diff=e-this.s,this.s=e)}toUint8Array(){return oa(this),Ee(this.encoder)}},pr=class{constructor(){this.sarr=[],this.s="",this.lensE=new Et}write(e){this.s+=e,this.s.length>19&&(this.sarr.push(this.s),this.s=""),this.lensE.write(e.length)}toUint8Array(){let e=new $t;return this.sarr.push(this.s),this.s="",ot(e,this.sarr.join("")),yn(e,this.lensE.toUint8Array()),Ee(e)}}});var Be,Ve,Ue,gr=Z(()=>{C();Be=n=>new Error(n),Ve=()=>{throw Be("Method unimplemented")},Ue=()=>{throw Be("Unexpected case")}});var xr,aa,Hl,Kl,Wt,We,sa,Zl,we,At,F,br,Wl,Gl,at,Ei,Jl,Yl,Xl,Ql,Gt,zn,_t,Jt,mr,Sn=Z(()=>{C();Ct();dr();Pt();gr();xr=Be("Unexpected end of array"),aa=Be("Integer out of Range"),Hl=(n,e,t)=>{if(e<0||t<0||e+t>n.length)throw xr;return new Uint8Array(n.buffer,n.byteOffset+e,t)},Kl=(n,e,t)=>{if(e<0||t<0||e+t>n.length)throw xr;return new DataView(n.buffer,n.byteOffset+e,t)},Wt=class{constructor(e){this.arr=e,this.pos=0}},We=n=>new Wt(n),sa=n=>n.pos!==n.arr.length,Zl=(n,e)=>{let t=Hl(n.arr,n.pos,e);return n.pos+=e,t},we=n=>Zl(n,F(n)),At=n=>n.arr[n.pos++],F=n=>{let e=0,t=1,r=n.arr.length;for(;n.pos<r;){let i=n.arr[n.pos++];if(e=e+(i&127)*t,t*=128,i<128)return e;if(e>Vt)throw aa}throw xr},br=n=>{let e=n.arr[n.pos++],t=e&63,r=64,i=(e&64)>0?-1:1;if((e&128)===0)return i*t;let o=n.arr.length;for(;n.pos<o;){if(e=n.arr[n.pos++],t=t+(e&127)*r,r*=128,e<128)return i*t;if(t>Vt)throw aa}throw xr},Wl=n=>{let e=F(n);if(e===0)return"";{let t=String.fromCodePoint(At(n));if(--e<100)for(;e--;)t+=String.fromCodePoint(At(n));else for(;e>0;){let r=e<1e4?e:1e4,i=n.arr.subarray(n.pos,n.pos+r);n.pos+=r,t+=String.fromCodePoint.apply(null,i),e-=r}return decodeURIComponent(escape(t))}},Gl=n=>Rt.decode(we(n)),at=Rt?Gl:Wl,Ei=(n,e)=>{let t=Kl(n.arr,n.pos,e);return n.pos+=e,t},Jl=n=>Ei(n,4).getFloat32(0,!1),Yl=n=>Ei(n,8).getFloat64(0,!1),Xl=n=>Ei(n,8).getBigInt64(0,!1),Ql=[n=>{},n=>null,br,Jl,Yl,Xl,n=>!1,n=>!0,at,n=>{let e=F(n),t={};for(let r=0;r<e;r++){let i=at(n);t[i]=Gt(n)}return t},n=>{let e=F(n),t=[];for(let r=0;r<e;r++)t.push(Gt(n));return t},we],Gt=n=>Ql[127-At(n)](n),zn=class extends Wt{constructor(e,t){super(e),this.reader=t,this.s=null,this.count=0}read(){return this.count===0&&(this.s=this.reader(this),sa(this)?this.count=F(this)+1:this.count=-1),this.count--,this.s}},_t=class extends Wt{constructor(e){super(e),this.s=0,this.count=0}read(){if(this.count===0){this.s=br(this);let e=lr(this.s);this.count=1,e&&(this.s=-this.s,this.count=F(this)+2)}return this.count--,this.s}},Jt=class extends Wt{constructor(e){super(e),this.s=0,this.count=0,this.diff=0}read(){if(this.count===0){let e=br(this),t=e&1;this.diff=_e(e/2),this.count=1,t&&(this.count=F(this)+2)}return this.s+=this.diff,this.count--,this.s}},mr=class{constructor(e){this.decoder=new _t(e),this.str=at(this.decoder),this.spos=0}read(){let e=this.spos+this.decoder.read(),t=this.str.slice(this.spos,e);return this.spos=e,t}}});var tu,la,da=Z(()=>{C();tu=crypto.subtle,la=crypto.getRandomValues.bind(crypto)});var Ai,ed,ca,pa=Z(()=>{C();da();Ai=()=>la(new Uint32Array(1))[0],ed="10000000-1000-4000-8000"+-1e11,ca=()=>ed.replace(/[018]/g,n=>(n^Ai()&15>>n/4).toString(16))});var st,vr=Z(()=>{C();st=Date.now});var Mi,su,ua=Z(()=>{C();Mi=n=>new Promise(n),su=Promise.all.bind(Promise)});var Ti,fa=Z(()=>{C();Ti=n=>n===void 0?null:n});var Di,ha,id,ga,ma=Z(()=>{C();Di=class{constructor(){this.map=new Map}setItem(e,t){this.map.set(e,t)}getItem(e){return this.map.get(e)}},ha=new Di,id=!0;try{typeof window<"u"&&typeof localStorage<"u"&&localStorage&&(ha=localStorage,id=!1)}catch{}ga=ha});var Mt,yr,kr=Z(()=>{C();Mt=Symbol("Equality"),yr=(n,e)=>n===e||!!n?.[Mt]?.(e)||!1});var xa,ba,ad,wa,Ln,va,Yt,Cn,Ui,sd,qi,zr=Z(()=>{C();kr();xa=n=>typeof n=="object",ba=Object.assign,ad=Object.keys,wa=(n,e)=>{for(let t in n)e(n[t],t)},Ln=n=>ad(n).length,va=n=>{for(let e in n)return!1;return!0},Yt=(n,e)=>{for(let t in n)if(!e(n[t],t))return!1;return!0},Cn=(n,e)=>Object.prototype.hasOwnProperty.call(n,e),Ui=(n,e)=>n===e||Ln(n)===Ln(e)&&Yt(n,(t,r)=>(t!==void 0||Cn(e,r))&&yr(e[r],t)),sd=Object.freeze,qi=n=>{for(let e in n){let t=n[e];(typeof t=="object"||typeof t=="function")&&qi(n[e])}return sd(n)}});var $n,ya,mt,ka,Xt=Z(()=>{C();zr();kr();$n=(n,e,t=0)=>{try{for(;t<n.length;t++)n[t](...e)}finally{t<n.length&&$n(n,e,t+1)}},ya=n=>n,mt=(n,e)=>{if(n===e)return!0;if(n==null||e==null||n.constructor!==e.constructor&&(n.constructor||Object)!==(e.constructor||Object))return!1;if(n[Mt]!=null)return n[Mt](e);switch(n.constructor){case ArrayBuffer:n=new Uint8Array(n),e=new Uint8Array(e);case Uint8Array:{if(n.byteLength!==e.byteLength)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;break}case Set:{if(n.size!==e.size)return!1;for(let t of n)if(!e.has(t))return!1;break}case Map:{if(n.size!==e.size)return!1;for(let t of n.keys())if(!e.has(t)||!mt(n.get(t),e.get(t)))return!1;break}case void 0:case Object:if(Ln(n)!==Ln(e))return!1;for(let t in n)if(!Cn(n,t)||!mt(n[t],e[t]))return!1;break;case Array:if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!mt(n[t],e[t]))return!1;break;default:return!1}return!0},ka=(n,e)=>e.includes(n)});var En,hu,Qe,ld,dd,Ni,An,za,Sa,cd,La,Lr=Z(()=>{C();Nt();Pt();fa();ma();Xt();En=typeof process<"u"&&process.release&&/node|io\.js/.test(process.release.name)&&Object.prototype.toString.call(typeof process<"u"?process:0)==="[object process]",hu=typeof navigator<"u"?/Mac/.test(navigator.platform):!1,ld=[],dd=()=>{if(Qe===void 0)if(En){Qe=Ce();let n=process.argv,e=null;for(let t=0;t<n.length;t++){let r=n[t];r[0]==="-"?(e!==null&&Qe.set(e,""),e=r):e!==null?(Qe.set(e,r),e=null):ld.push(r)}e!==null&&Qe.set(e,"")}else typeof location=="object"?(Qe=Ce(),(location.search||"?").slice(1).split("&").forEach(n=>{if(n.length!==0){let[e,t]=n.split("=");Qe.set(`--${zi(e,"-")}`,t),Qe.set(`-${zi(e,"-")}`,t)}})):Qe=Ce();return Qe},Ni=n=>dd().has(n),An=n=>En?Ti(process.env[n.toUpperCase().replaceAll("-","_")]):Ti(ga.getItem(n)),za=n=>Ni("--"+n)||An(n)!==null,Sa=za("production"),cd=En&&ka(process.env.FORCE_COLOR,["true","1","2"]),La=cd||!Ni("--no-colors")&&!za("no-color")&&(!En||process.stdout.isTTY)&&(!En||Ni("--color")||An("COLORTERM")!==null||(An("TERM")||"").includes("color"))});var pd,Ca,$a=Z(()=>{C();pd=n=>new Uint8Array(n),Ca=n=>{let e=pd(n.byteLength);return e.set(n),e}});var Bi,et,Ea=Z(()=>{C();Bi=class{constructor(e,t){this.left=e,this.right=t}},et=(n,e)=>new Bi(n,e)});var Vi,Cr,Ri,Fi,hd,Aa,$r,_a=Z(()=>{C();Pt();Ct();Vi=n=>n.next()>=.5,Cr=(n,e,t)=>_e(n.next()*(t+1-e)+e),Ri=(n,e,t)=>_e(n.next()*(t+1-e)+e),Fi=(n,e,t)=>Ri(n,e,t),hd=n=>ki(Fi(n,97,122)),Aa=(n,e=0,t=20)=>{let r=Fi(n,e,t),i="";for(let o=0;o<r;o++)i+=hd(n);return i},$r=(n,e)=>e[Fi(n,0,e.length-1)]});var md,Pi,Hi,Me,_n,xe,vu,Mn,ve,yu,tn,jr,Ta,xd,Da,Ki,ku,bd,Er,wd,Ar,zu,Su,_r,vd,yd,kd,Mr,Ia,zd,Tr,Sd,Lu,Dr,Ua,Ld,Cd,Ir,$d,Cu,Ed,Zi,Ad,_d,Wi,$u,Tn,rn,Ur,qa,qr,Md,Ji,Td,ja,Eu,en,Na,nn,Oa,Nr,Dd,Ba,Au,_u,Or,Id,Mu,Tu,Ud,Du,Dn,Ma,Gi,qd,Va,Qt,Ra=Z(()=>{C();zr();Ot();gr();Lr();kr();Xt();Pt();_a();dr();md=Symbol("0schema"),Pi=class{constructor(){this._rerrs=[]}extend(e,t,r,i=null){this._rerrs.push({path:e,expected:t,has:r,message:i})}toString(){let e=[];for(let t=this._rerrs.length-1;t>0;t--){let r=this._rerrs[t];e.push(ta(" ",(this._rerrs.length-t)*2)+`${r.path!=null?`[${r.path}] `:""}${r.has} doesn't match ${r.expected}. ${r.message}`)}return e.join(`
`)}},Hi=(n,e)=>n===e?!0:n==null||e==null||n.constructor!==e.constructor?!1:n[Mt]?yr(n,e):rt(n)?or(n,t=>xn(e,r=>Hi(t,r))):xa(n)?Yt(n,(t,r)=>Hi(t,e[r])):!1,Me=class{static _dilutes=!1;extends(e){let[t,r]=[this.shape,e.shape];return this.constructor._dilutes&&([r,t]=[t,r]),Hi(t,r)}equals(e){return this.constructor===e.constructor&&mt(this.shape,e.shape)}[md](){return!0}[Mt](e){return this.equals(e)}validate(e){return this.check(e)}check(e,t){Ve()}get nullable(){return rn(this,Or)}get optional(){return new Er(this)}cast(e){return Ma(e,this),e}expect(e){return Ma(e,this),e}},_n=class extends Me{constructor(e,t){super(),this.shape=e,this._c=t}check(e,t=void 0){let r=e?.constructor===this.shape&&(this._c==null||this._c(e));return!r&&t?.extend(null,this.shape.name,e?.constructor.name,e?.constructor!==this.shape?"Constructor match failed":"Check failed"),r}},xe=(n,e=null)=>new _n(n,e),vu=xe(_n),Mn=class extends Me{constructor(e){super(),this.shape=e}check(e,t){let r=this.shape(e);return!r&&t?.extend(null,"custom prop",e?.constructor.name,"failed to check custom prop"),r}},ve=n=>new Mn(n),yu=xe(Mn),tn=class extends Me{constructor(e){super(),this.shape=e}check(e,t){let r=this.shape.some(i=>i===e);return!r&&t?.extend(null,this.shape.join(" | "),e.toString()),r}},jr=(...n)=>new tn(n),Ta=xe(tn),xd=RegExp.escape||(n=>n.replace(/[().|&,$^[\]]/g,e=>"\\"+e)),Da=n=>{if(nn.check(n))return[xd(n)];if(Ta.check(n))return n.shape.map(e=>e+"");if(Na.check(n))return["[+-]?\\d+.?\\d*"];if(Oa.check(n))return[".*"];if(Ur.check(n))return n.shape.map(Da).flat(1);Ue()},Ki=class extends Me{constructor(e){super(),this.shape=e,this._r=new RegExp("^"+e.map(Da).map(t=>`(${t.join("|")})`).join("")+"$")}check(e,t){let r=this._r.exec(e)!=null;return!r&&t?.extend(null,this._r.toString(),e.toString(),"String doesn't match string template."),r}},ku=xe(Ki),bd=Symbol("optional"),Er=class extends Me{constructor(e){super(),this.shape=e}check(e,t){let r=e===void 0||this.shape.check(e);return!r&&t?.extend(null,"undefined (optional)","()"),r}get[bd](){return!0}},wd=xe(Er),Ar=class extends Me{check(e,t){return t?.extend(null,"never",typeof e),!1}},zu=new Ar,Su=xe(Ar),_r=class n extends Me{constructor(e,t=!1){super(),this.shape=e,this._isPartial=t}static _dilutes=!0;get partial(){return new n(this.shape,!0)}check(e,t){return e==null?(t?.extend(null,"object","null"),!1):Yt(this.shape,(r,i)=>{let o=this._isPartial&&!Cn(e,i)||r.check(e[i],t);return!o&&t?.extend(i.toString(),r.toString(),typeof e[i],"Object property does not match"),o})}},vd=n=>new _r(n),yd=xe(_r),kd=ve(n=>n!=null&&(n.constructor===Object||n.constructor==null)),Mr=class extends Me{constructor(e,t){super(),this.shape={keys:e,values:t}}check(e,t){return e!=null&&Yt(e,(r,i)=>{let o=this.shape.keys.check(i,t);return!o&&t?.extend(i+"","Record",typeof e,o?"Key doesn't match schema":"Value doesn't match value"),o&&this.shape.values.check(r,t)})}},Ia=(n,e)=>new Mr(n,e),zd=xe(Mr),Tr=class extends Me{constructor(e){super(),this.shape=e}check(e,t){return e!=null&&Yt(this.shape,(r,i)=>{let o=r.check(e[i],t);return!o&&t?.extend(i.toString(),"Tuple",typeof r),o})}},Sd=(...n)=>new Tr(n),Lu=xe(Tr),Dr=class extends Me{constructor(e){super(),this.shape=e.length===1?e[0]:new Tn(e)}check(e,t){let r=rt(e)&&or(e,i=>this.shape.check(i));return!r&&t?.extend(null,"Array",""),r}},Ua=(...n)=>new Dr(n),Ld=xe(Dr),Cd=ve(n=>rt(n)),Ir=class extends Me{constructor(e,t){super(),this.shape=e,this._c=t}check(e,t){let r=e instanceof this.shape&&(this._c==null||this._c(e));return!r&&t?.extend(null,this.shape.name,e?.constructor.name),r}},$d=(n,e=null)=>new Ir(n,e),Cu=xe(Ir),Ed=$d(Me),Zi=class extends Me{constructor(e){super(),this.len=e.length-1,this.args=Sd(...e.slice(-1)),this.res=e[this.len]}check(e,t){let r=e.constructor===Function&&e.length<=this.len;return!r&&t?.extend(null,"function",typeof e),r}},Ad=xe(Zi),_d=ve(n=>typeof n=="function"),Wi=class extends Me{constructor(e){super(),this.shape=e}check(e,t){let r=or(this.shape,i=>i.check(e,t));return!r&&t?.extend(null,"Intersectinon",typeof e),r}},$u=xe(Wi,n=>n.shape.length>0),Tn=class extends Me{static _dilutes=!0;constructor(e){super(),this.shape=e}check(e,t){let r=xn(this.shape,i=>i.check(e,t));return t?.extend(null,"Union",typeof e),r}},rn=(...n)=>n.findIndex(e=>Ur.check(e))>=0?rn(...n.map(e=>Dn(e)).map(e=>Ur.check(e)?e.shape:[e]).flat(1)):n.length===1?n[0]:new Tn(n),Ur=xe(Tn),qa=()=>!0,qr=ve(qa),Md=xe(Mn,n=>n.shape===qa),Ji=ve(n=>typeof n=="bigint"),Td=ve(n=>n===Ji),ja=ve(n=>typeof n=="symbol"),Eu=ve(n=>n===ja),en=ve(n=>typeof n=="number"),Na=ve(n=>n===en),nn=ve(n=>typeof n=="string"),Oa=ve(n=>n===nn),Nr=ve(n=>typeof n=="boolean"),Dd=ve(n=>n===Nr),Ba=jr(void 0),Au=xe(tn,n=>n.shape.length===1&&n.shape[0]===void 0),_u=jr(void 0),Or=jr(null),Id=xe(tn,n=>n.shape.length===1&&n.shape[0]===null),Mu=xe(Uint8Array),Tu=xe(_n,n=>n.shape===Uint8Array),Ud=rn(en,nn,Or,Ba,Ji,Nr,ja),Du=(()=>{let n=Ua(qr),e=Ia(nn,qr),t=rn(en,nn,Or,Nr,n,e);return n.shape=t,e.shape.values=t,t})(),Dn=n=>{if(Ed.check(n))return n;if(kd.check(n)){let e={};for(let t in n)e[t]=Dn(n[t]);return vd(e)}else{if(Cd.check(n))return rn(...n.map(Dn));if(Ud.check(n))return jr(n);if(_d.check(n))return xe(n)}Ue()},Ma=Sa?()=>{}:(n,e)=>{let t=new Pi;if(!e.check(n,t))throw Be(`Expected value to be of type ${e.constructor.name}.
${t.toString()}`)},Gi=class{constructor(e){this.patterns=[],this.$state=e}if(e,t){return this.patterns.push({if:Dn(e),h:t}),this}else(e){return this.if(qr,e)}done(){return(e,t)=>{for(let r=0;r<this.patterns.length;r++){let i=this.patterns[r];if(i.if.check(e))return i.h(e,t)}throw Be("Unhandled pattern")}}},qd=n=>new Gi(n),Va=qd(qr).if(Na,(n,e)=>Cr(e,vi,Vt)).if(Oa,(n,e)=>Aa(e)).if(Dd,(n,e)=>Vi(e)).if(Td,(n,e)=>BigInt(Cr(e,vi,Vt))).if(Ur,(n,e)=>Qt(e,$r(e,n.shape))).if(yd,(n,e)=>{let t={};for(let r in n.shape){let i=n.shape[r];if(wd.check(i)){if(Vi(e))continue;i=i.shape}t[r]=Va(i,e)}return t}).if(Ld,(n,e)=>{let t=[],r=Ri(e,0,42);for(let i=0;i<r;i++)t.push(Qt(e,n.shape));return t}).if(Ta,(n,e)=>$r(e,n.shape)).if(Id,(n,e)=>null).if(Ad,(n,e)=>{let t=Qt(e,n.res);return()=>t}).if(Md,(n,e)=>Qt(e,$r(e,[en,nn,Or,Ba,Ji,Nr,Ua(en),Ia(rn("a","b","c"),en)]))).if(zd,(n,e)=>{let t={},r=Cr(e,0,3);for(let i=0;i<r;i++){let o=Qt(e,n.shape.keys),a=Qt(e,n.shape.values);t[o]=a}return t}).done(),Qt=(n,e)=>Va(Dn(e),n)});var Tt,Uu,qu,ju,Nu,Fa,Nd,Od,Ou,Bu,Bd,Vu,Vd,Ru,Pa=Z(()=>{C();Nt();Ra();Tt=typeof document<"u"?document:{},Uu=ve(n=>n.nodeType===Vd),qu=typeof DOMParser<"u"?new DOMParser:null,ju=ve(n=>n.nodeType===Nd),Nu=ve(n=>n.nodeType===Od),Fa=n=>Go(n,(e,t)=>`${t}:${e};`).join(""),Nd=Tt.ELEMENT_NODE,Od=Tt.TEXT_NODE,Ou=Tt.CDATA_SECTION_NODE,Bu=Tt.COMMENT_NODE,Bd=Tt.DOCUMENT_NODE,Vu=Tt.DOCUMENT_TYPE_NODE,Vd=Tt.DOCUMENT_FRAGMENT_NODE,Ru=ve(n=>n.nodeType===Bd)});var tt,Ha=Z(()=>{C();tt=Symbol});var In,Un,Yi,Xi,Qi,qn,eo,on,to,Ka,Hu,no=Z(()=>{C();Ha();vr();In=tt(),Un=tt(),Yi=tt(),Xi=tt(),Qi=tt(),qn=tt(),eo=tt(),on=tt(),to=tt(),Ka=n=>{n.length===1&&n[0]?.constructor===Function&&(n=n[0]());let e=[],t=[],r=0;for(;r<n.length;r++){let i=n[r];if(i===void 0)break;if(i.constructor===String||i.constructor===Number)e.push(i);else if(i.constructor===Object)break}for(r>0&&t.push(e.join(""));r<n.length;r++){let i=n[r];i instanceof Symbol||t.push(i)}return t},Hu=st()});var Hd,Kd,Za,Wa,ro,Ga,Ja=Z(()=>{C();Lr();rr();Ea();Pa();Nt();no();no();Hd={[In]:et("font-weight","bold"),[Un]:et("font-weight","normal"),[Yi]:et("color","blue"),[Qi]:et("color","green"),[Xi]:et("color","grey"),[qn]:et("color","red"),[eo]:et("color","purple"),[on]:et("color","orange"),[to]:et("color","black")},Kd=n=>{n.length===1&&n[0]?.constructor===Function&&(n=n[0]());let e=[],t=[],r=Ce(),i=[],o=0;for(;o<n.length;o++){let a=n[o],s=Hd[a];if(s!==void 0)r.set(s.left,s.right);else{if(a===void 0)break;if(a.constructor===String||a.constructor===Number){let l=Fa(r);o>0||l.length>0?(e.push("%c"+a),t.push(l)):e.push(a)}else break}}for(o>0&&(i=t,i.unshift(e.join("")));o<n.length;o++){let a=n[o];a instanceof Symbol||i.push(a)}return i},Za=La?Kd:Ka,Wa=(...n)=>{console.log(...Za(n)),Ga.forEach(e=>e.print(n))},ro=(...n)=>{console.warn(...Za(n)),n.unshift(on),Ga.forEach(e=>e.print(n))},Ga=Xe()});var Ya,Xa,Br,Qa=Z(()=>{C();Ya=n=>({[Symbol.iterator](){return this},next:n}),Xa=(n,e)=>Ya(()=>{let t;do t=n.next();while(!t.done&&!e(t.value));return t}),Br=(n,e)=>Ya(()=>{let{done:t,value:r}=n.next();return{done:t,value:t?void 0:e(r)}})});function*gc(n){let e=F(n.restDecoder);for(let t=0;t<e;t++){let r=F(n.restDecoder),i=n.readClient(),o=F(n.restDecoder);for(let a=0;a<r;a++){let s=n.readInfo();if(s===10){let l=F(n.restDecoder);yield new Ne(W(i,o),l),o+=l}else if((31&s)!==0){let l=(s&192)===0,f=new ie(W(i,o),null,(s&128)===128?n.readLeftID():null,null,(s&64)===64?n.readRightID():null,l?n.readParentInfo()?n.readString():n.readLeftID():null,l&&(s&32)===32?n.readString():null,Ks(n,s));yield f,o+=f.length}else{let l=n.readLen();yield new je(W(i,o),l),o+=l}}}}var sn,vt,ln,Yd,Gn,zo,oo,Nn,ms,Xd,un,So,ns,xs,yt,Zr,Wr,ao,kt,Gr,Dt,Jr,lt,Qd,Lo,ec,tc,nc,rc,bs,ws,ic,oc,vs,ac,ys,ks,sc,lc,zs,so,rs,is,os,Ss,wt,Vr,W,dc,Yr,lo,cc,af,an,co,Xr,ai,ye,Ls,nt,pc,Pr,po,qe,as,uc,Cs,uo,ss,ls,Hr,fc,hc,$s,re,fo,ds,cs,Qr,On,Bn,mc,xc,ei,bc,Es,xt,Co,wc,vc,ps,dn,yc,Te,As,$o,ho,kc,_s,zc,si,Vn,li,be,Ms,Ts,Rn,Ds,Sc,Is,ti,Us,qs,Lc,js,ni,Eo,Ao,Ns,Os,Cc,Rr,go,ri,$c,mo,dt,Ec,bt,Fn,us,Fr,Bs,fn,Vs,Rs,io,fs,Fs,Ac,_c,Mc,hs,xo,Pn,Tc,jn,cn,Dc,Hn,Ic,bo,wo,Uc,vo,qc,Kn,jc,je,Zn,Nc,ii,Oc,Ps,Wn,Bc,It,Vc,ke,Rc,yo,Fc,Pc,pn,Hc,ct,Kc,Zc,Wc,Gc,Jc,Yc,Xc,Qc,ep,pt,tp,np,_o,oi,gs,Hs,ie,Ks,rp,ip,Ne,Zs,Ws,Jn=Z(()=>{C();wi();Ot();Ct();Nt();kn();Sn();pa();ua();$a();gr();Xt();Xt();rr();Ja();vr();Qa();zr();Lr();sn=class{constructor(e,t){this.clock=e,this.len=t}},vt=class{constructor(){this.clients=new Map}},ln=(n,e,t)=>e.clients.forEach((r,i)=>{let o=n.doc.store.clients.get(i);if(o!=null){let a=o[o.length-1],s=a.id.clock+a.length;for(let l=0,f=r[l];l<r.length&&f.clock<s;f=r[++l])Cs(n,o,f.clock,f.len,t)}}),Yd=(n,e)=>{let t=0,r=n.length-1;for(;t<=r;){let i=_e((t+r)/2),o=n[i],a=o.clock;if(a<=e){if(e<a+o.len)return i;t=i+1}else r=i-1}return null},Gn=(n,e)=>{let t=n.clients.get(e.client);return t!==void 0&&Yd(t,e.clock)!==null},zo=n=>{n.clients.forEach(e=>{e.sort((i,o)=>i.clock-o.clock);let t,r;for(t=1,r=1;t<e.length;t++){let i=e[r-1],o=e[t];i.clock+i.len>=o.clock?e[r-1]=new sn(i.clock,it(i.len,o.clock+o.len-i.clock)):(r<t&&(e[r]=o),r++)}e.length=r})},oo=n=>{let e=new vt;for(let t=0;t<n.length;t++)n[t].clients.forEach((r,i)=>{if(!e.clients.has(i)){let o=r.slice();for(let a=t+1;a<n.length;a++)Yo(o,n[a].clients.get(i)||[]);e.clients.set(i,o)}});return zo(e),e},Nn=(n,e,t,r)=>{Ke(n.clients,e,()=>[]).push(new sn(t,r))},ms=()=>new vt,Xd=n=>{let e=ms();return n.clients.forEach((t,r)=>{let i=[];for(let o=0;o<t.length;o++){let a=t[o];if(a.deleted){let s=a.id.clock,l=a.length;if(o+1<t.length)for(let f=t[o+1];o+1<t.length&&f.deleted;f=t[++o+1])l+=f.length;i.push(new sn(s,l))}}i.length>0&&e.clients.set(r,i)}),e},un=(n,e)=>{R(n.restEncoder,e.clients.size),Ze(e.clients.entries()).sort((t,r)=>r[0]-t[0]).forEach(([t,r])=>{n.resetDsCurVal(),R(n.restEncoder,t);let i=r.length;R(n.restEncoder,i);for(let o=0;o<i;o++){let a=r[o];n.writeDsClock(a.clock),n.writeDsLen(a.len)}})},So=n=>{let e=new vt,t=F(n.restDecoder);for(let r=0;r<t;r++){n.resetDsCurVal();let i=F(n.restDecoder),o=F(n.restDecoder);if(o>0){let a=Ke(e.clients,i,()=>[]);for(let s=0;s<o;s++)a.push(new sn(n.readDsClock(),n.readDsLen()))}}return e},ns=(n,e,t)=>{let r=new vt,i=F(n.restDecoder);for(let o=0;o<i;o++){n.resetDsCurVal();let a=F(n.restDecoder),s=F(n.restDecoder),l=t.clients.get(a)||[],f=ye(t,a);for(let c=0;c<s;c++){let p=n.readDsClock(),h=p+n.readDsLen();if(p<f){f<h&&Nn(r,a,f,h-f);let u=nt(l,p),x=l[u];for(!x.deleted&&x.id.clock<p&&(l.splice(u+1,0,oi(e,x,p-x.id.clock)),u++);u<l.length&&(x=l[u++],x.id.clock<h);)x.deleted||(h<x.id.clock+x.length&&l.splice(u,0,oi(e,x,h-x.id.clock)),x.delete(e))}else Nn(r,a,p,h-p)}}if(r.clients.size>0){let o=new lt;return R(o.restEncoder,0),un(o,r),o.toUint8Array()}return null},xs=Ai,yt=class n extends wn{constructor({guid:e=ca(),collectionid:t=null,gc:r=!0,gcFilter:i=()=>!0,meta:o=null,autoLoad:a=!1,shouldLoad:s=!0}={}){super(),this.gc=r,this.gcFilter=i,this.clientID=xs(),this.guid=e,this.collectionid=t,this.share=new Map,this.store=new Xr,this._transaction=null,this._transactionCleanups=[],this.subdocs=new Set,this._item=null,this.shouldLoad=s,this.autoLoad=a,this.meta=o,this.isLoaded=!1,this.isSynced=!1,this.isDestroyed=!1,this.whenLoaded=Mi(f=>{this.on("load",()=>{this.isLoaded=!0,f(this)})});let l=()=>Mi(f=>{let c=p=>{(p===void 0||p===!0)&&(this.off("sync",c),f())};this.on("sync",c)});this.on("sync",f=>{f===!1&&this.isSynced&&(this.whenSynced=l()),this.isSynced=f===void 0||f===!0,this.isSynced&&!this.isLoaded&&this.emit("load",[this])}),this.whenSynced=l()}load(){let e=this._item;e!==null&&!this.shouldLoad&&re(e.parent.doc,t=>{t.subdocsLoaded.add(this)},null,!0),this.shouldLoad=!0}getSubdocs(){return this.subdocs}getSubdocGuids(){return new Set(Ze(this.subdocs).map(e=>e.guid))}transact(e,t=null){return re(this,e,t)}get(e,t=be){let r=Ke(this.share,e,()=>{let o=new t;return o._integrate(this,null),o}),i=r.constructor;if(t!==be&&i!==t)if(i===be){let o=new t;o._map=r._map,r._map.forEach(a=>{for(;a!==null;a=a.left)a.parent=o}),o._start=r._start;for(let a=o._start;a!==null;a=a.right)a.parent=o;return o._length=r._length,this.share.set(e,o),o._integrate(this,null),o}else throw new Error(`Type with the name ${e} has already been defined with a different constructor`);return r}getArray(e=""){return this.get(e,ri)}getText(e=""){return this.get(e,Pn)}getMap(e=""){return this.get(e,dt)}getXmlElement(e=""){return this.get(e,Hn)}getXmlFragment(e=""){return this.get(e,cn)}toJSON(){let e={};return this.share.forEach((t,r)=>{e[r]=t.toJSON()}),e}destroy(){this.isDestroyed=!0,Ze(this.subdocs).forEach(t=>t.destroy());let e=this._item;if(e!==null){this._item=null;let t=e.content;t.doc=new n({guid:this.guid,...t.opts,shouldLoad:!1}),t.doc._item=e,re(e.parent.doc,r=>{let i=t.doc;e.deleted||r.subdocsAdded.add(i),r.subdocsRemoved.add(this)},null,!0)}this.emit("destroyed",[!0]),this.emit("destroy",[this]),super.destroy()}},Zr=class{constructor(e){this.restDecoder=e}resetDsCurVal(){}readDsClock(){return F(this.restDecoder)}readDsLen(){return F(this.restDecoder)}},Wr=class extends Zr{readLeftID(){return W(F(this.restDecoder),F(this.restDecoder))}readRightID(){return W(F(this.restDecoder),F(this.restDecoder))}readClient(){return F(this.restDecoder)}readInfo(){return At(this.restDecoder)}readString(){return at(this.restDecoder)}readParentInfo(){return F(this.restDecoder)===1}readTypeRef(){return F(this.restDecoder)}readLen(){return F(this.restDecoder)}readAny(){return Gt(this.restDecoder)}readBuf(){return Ca(we(this.restDecoder))}readJSON(){return JSON.parse(at(this.restDecoder))}readKey(){return at(this.restDecoder)}},ao=class{constructor(e){this.dsCurrVal=0,this.restDecoder=e}resetDsCurVal(){this.dsCurrVal=0}readDsClock(){return this.dsCurrVal+=F(this.restDecoder),this.dsCurrVal}readDsLen(){let e=F(this.restDecoder)+1;return this.dsCurrVal+=e,e}},kt=class extends ao{constructor(e){super(e),this.keys=[],F(e),this.keyClockDecoder=new Jt(we(e)),this.clientDecoder=new _t(we(e)),this.leftClockDecoder=new Jt(we(e)),this.rightClockDecoder=new Jt(we(e)),this.infoDecoder=new zn(we(e),At),this.stringDecoder=new mr(we(e)),this.parentInfoDecoder=new zn(we(e),At),this.typeRefDecoder=new _t(we(e)),this.lenDecoder=new _t(we(e))}readLeftID(){return new wt(this.clientDecoder.read(),this.leftClockDecoder.read())}readRightID(){return new wt(this.clientDecoder.read(),this.rightClockDecoder.read())}readClient(){return this.clientDecoder.read()}readInfo(){return this.infoDecoder.read()}readString(){return this.stringDecoder.read()}readParentInfo(){return this.parentInfoDecoder.read()===1}readTypeRef(){return this.typeRefDecoder.read()}readLen(){return this.lenDecoder.read()}readAny(){return Gt(this.restDecoder)}readBuf(){return we(this.restDecoder)}readJSON(){return Gt(this.restDecoder)}readKey(){let e=this.keyClockDecoder.read();if(e<this.keys.length)return this.keys[e];{let t=this.stringDecoder.read();return this.keys.push(t),t}}},Gr=class{constructor(){this.restEncoder=Fe()}toUint8Array(){return Ee(this.restEncoder)}resetDsCurVal(){}writeDsClock(e){R(this.restEncoder,e)}writeDsLen(e){R(this.restEncoder,e)}},Dt=class extends Gr{writeLeftID(e){R(this.restEncoder,e.client),R(this.restEncoder,e.clock)}writeRightID(e){R(this.restEncoder,e.client),R(this.restEncoder,e.clock)}writeClient(e){R(this.restEncoder,e)}writeInfo(e){ur(this.restEncoder,e)}writeString(e){ot(this.restEncoder,e)}writeParentInfo(e){R(this.restEncoder,e?1:0)}writeTypeRef(e){R(this.restEncoder,e)}writeLen(e){R(this.restEncoder,e)}writeAny(e){Kt(this.restEncoder,e)}writeBuf(e){me(this.restEncoder,e)}writeJSON(e){ot(this.restEncoder,JSON.stringify(e))}writeKey(e){ot(this.restEncoder,e)}},Jr=class{constructor(){this.restEncoder=Fe(),this.dsCurrVal=0}toUint8Array(){return Ee(this.restEncoder)}resetDsCurVal(){this.dsCurrVal=0}writeDsClock(e){let t=e-this.dsCurrVal;this.dsCurrVal=e,R(this.restEncoder,t)}writeDsLen(e){e===0&&Ue(),R(this.restEncoder,e-1),this.dsCurrVal+=e}},lt=class extends Jr{constructor(){super(),this.keyMap=new Map,this.keyClock=0,this.keyClockEncoder=new Zt,this.clientEncoder=new Et,this.leftClockEncoder=new Zt,this.rightClockEncoder=new Zt,this.infoEncoder=new vn(ur),this.stringEncoder=new pr,this.parentInfoEncoder=new vn(ur),this.typeRefEncoder=new Et,this.lenEncoder=new Et}toUint8Array(){let e=Fe();return R(e,0),me(e,this.keyClockEncoder.toUint8Array()),me(e,this.clientEncoder.toUint8Array()),me(e,this.leftClockEncoder.toUint8Array()),me(e,this.rightClockEncoder.toUint8Array()),me(e,Ee(this.infoEncoder)),me(e,this.stringEncoder.toUint8Array()),me(e,Ee(this.parentInfoEncoder)),me(e,this.typeRefEncoder.toUint8Array()),me(e,this.lenEncoder.toUint8Array()),yn(e,Ee(this.restEncoder)),Ee(e)}writeLeftID(e){this.clientEncoder.write(e.client),this.leftClockEncoder.write(e.clock)}writeRightID(e){this.clientEncoder.write(e.client),this.rightClockEncoder.write(e.clock)}writeClient(e){this.clientEncoder.write(e)}writeInfo(e){this.infoEncoder.write(e)}writeString(e){this.stringEncoder.write(e)}writeParentInfo(e){this.parentInfoEncoder.write(e?1:0)}writeTypeRef(e){this.typeRefEncoder.write(e)}writeLen(e){this.lenEncoder.write(e)}writeAny(e){Kt(this.restEncoder,e)}writeBuf(e){me(this.restEncoder,e)}writeJSON(e){Kt(this.restEncoder,e)}writeKey(e){let t=this.keyMap.get(e);t===void 0?(this.keyClockEncoder.write(this.keyClock++),this.stringEncoder.write(e)):this.keyClockEncoder.write(t)}},Qd=(n,e,t,r)=>{r=it(r,e[0].id.clock);let i=nt(e,r);R(n.restEncoder,e.length-i),n.writeClient(t),R(n.restEncoder,r);let o=e[i];o.write(n,r-o.id.clock);for(let a=i+1;a<e.length;a++)e[a].write(n,0)},Lo=(n,e,t)=>{let r=new Map;t.forEach((i,o)=>{ye(e,o)>i&&r.set(o,i)}),ai(e).forEach((i,o)=>{t.has(o)||r.set(o,0)}),R(n.restEncoder,r.size),Ze(r.entries()).sort((i,o)=>o[0]-i[0]).forEach(([i,o])=>{Qd(n,e.clients.get(i),i,o)})},ec=(n,e)=>{let t=Ce(),r=F(n.restDecoder);for(let i=0;i<r;i++){let o=F(n.restDecoder),a=new Array(o),s=n.readClient(),l=F(n.restDecoder);t.set(s,{i:0,refs:a});for(let f=0;f<o;f++){let c=n.readInfo();switch(31&c){case 0:{let p=n.readLen();a[f]=new je(W(s,l),p),l+=p;break}case 10:{let p=F(n.restDecoder);a[f]=new Ne(W(s,l),p),l+=p;break}default:{let p=(c&192)===0,h=new ie(W(s,l),null,(c&128)===128?n.readLeftID():null,null,(c&64)===64?n.readRightID():null,p?n.readParentInfo()?e.get(n.readString()):n.readLeftID():null,p&&(c&32)===32?n.readString():null,Ks(n,c));a[f]=h,l+=h.length}}}}return t},tc=(n,e,t)=>{let r=[],i=Ze(t.keys()).sort((u,x)=>u-x);if(i.length===0)return null;let o=()=>{if(i.length===0)return null;let u=t.get(i[i.length-1]);for(;u.refs.length===u.i;)if(i.pop(),i.length>0)u=t.get(i[i.length-1]);else return null;return u},a=o();if(a===null)return null;let s=new Xr,l=new Map,f=(u,x)=>{let A=l.get(u);(A==null||A>x)&&l.set(u,x)},c=a.refs[a.i++],p=new Map,h=()=>{for(let u of r){let x=u.id.client,A=t.get(x);A?(A.i--,s.clients.set(x,A.refs.slice(A.i)),t.delete(x),A.i=0,A.refs=[]):s.clients.set(x,[u]),i=i.filter(b=>b!==x)}r.length=0};for(;;){if(c.constructor!==Ne){let x=Ke(p,c.id.client,()=>ye(e,c.id.client))-c.id.clock;if(x<0)r.push(c),f(c.id.client,c.id.clock-1),h();else{let A=c.getMissing(n,e);if(A!==null){r.push(c);let b=t.get(A)||{refs:[],i:0};if(b.refs.length===b.i)f(A,ye(e,A)),h();else{c=b.refs[b.i++];continue}}else(x===0||x<c.length)&&(c.integrate(n,x),p.set(c.id.client,c.id.clock+c.length))}}if(r.length>0)c=r.pop();else if(a!==null&&a.i<a.refs.length)c=a.refs[a.i++];else{if(a=o(),a===null)break;c=a.refs[a.i++]}}if(s.clients.size>0){let u=new lt;return Lo(u,s,new Map),R(u.restEncoder,0),{missing:l,update:u.toUint8Array()}}return null},nc=(n,e)=>Lo(n,e.doc.store,e.beforeState),rc=(n,e,t,r=new kt(n))=>re(e,i=>{i.local=!1;let o=!1,a=i.doc,s=a.store,l=ec(r,a),f=tc(i,s,l),c=s.pendingStructs;if(c){for(let[h,u]of c.missing)if(u<ye(s,h)){o=!0;break}if(f){for(let[h,u]of f.missing){let x=c.missing.get(h);(x==null||x>u)&&c.missing.set(h,u)}c.update=ei([c.update,f.update])}}else s.pendingStructs=f;let p=ns(r,i,s);if(s.pendingDs){let h=new kt(We(s.pendingDs));F(h.restDecoder);let u=ns(h,i,s);p&&u?s.pendingDs=ei([p,u]):s.pendingDs=p||u}else s.pendingDs=p;if(o){let h=s.pendingStructs.update;s.pendingStructs=null,bs(i.doc,h)}},t,!1),bs=(n,e,t,r=kt)=>{let i=We(e);rc(i,n,t,new r(i))},ws=(n,e,t)=>bs(n,e,t,Wr),ic=(n,e,t=new Map)=>{Lo(n,e.store,t),un(n,Xd(e.store))},oc=(n,e=new Uint8Array([0]),t=new lt)=>{let r=ys(e);ic(t,n,r);let i=[t.toUint8Array()];if(n.store.pendingDs&&i.push(n.store.pendingDs),n.store.pendingStructs&&i.push(bc(n.store.pendingStructs.update,e)),i.length>1){if(t.constructor===Dt)return mc(i.map((o,a)=>a===0?o:vc(o)));if(t.constructor===lt)return ei(i)}return i[0]},vs=(n,e)=>oc(n,e,new Dt),ac=n=>{let e=new Map,t=F(n.restDecoder);for(let r=0;r<t;r++){let i=F(n.restDecoder),o=F(n.restDecoder);e.set(i,o)}return e},ys=n=>ac(new Zr(We(n))),ks=(n,e)=>(R(n.restEncoder,e.size),Ze(e.entries()).sort((t,r)=>r[0]-t[0]).forEach(([t,r])=>{R(n.restEncoder,t),R(n.restEncoder,r)}),n),sc=(n,e)=>ks(n,ai(e.store)),lc=(n,e=new Jr)=>(n instanceof Map?ks(e,n):sc(e,n),e.toUint8Array()),zs=n=>lc(n,new Gr),so=class{constructor(){this.l=[]}},rs=()=>new so,is=(n,e)=>n.l.push(e),os=(n,e)=>{let t=n.l,r=t.length;n.l=t.filter(i=>e!==i),r===n.l.length&&console.error("[yjs] Tried to remove event handler that doesn't exist.")},Ss=(n,e,t)=>$n(n.l,[e,t]),wt=class{constructor(e,t){this.client=e,this.clock=t}},Vr=(n,e)=>n===e||n!==null&&e!==null&&n.client===e.client&&n.clock===e.clock,W=(n,e)=>new wt(n,e),dc=n=>{for(let[e,t]of n.doc.share.entries())if(t===n)return e;throw Ue()},Yr=(n,e)=>{for(;e!==null;){if(e.parent===n)return!0;e=e.parent._item}return!1},lo=class{constructor(e,t){this.ds=e,this.sv=t}},cc=(n,e)=>new lo(n,e),af=cc(ms(),new Map),an=(n,e)=>e===void 0?!n.deleted:e.sv.has(n.id.client)&&(e.sv.get(n.id.client)||0)>n.id.clock&&!Gn(e.ds,n.id),co=(n,e)=>{let t=Ke(n.meta,co,Xe),r=n.doc.store;t.has(e)||(e.sv.forEach((i,o)=>{i<ye(r,o)&&qe(n,W(o,i))}),ln(n,e.ds,i=>{}),t.add(e))},Xr=class{constructor(){this.clients=new Map,this.pendingStructs=null,this.pendingDs=null}},ai=n=>{let e=new Map;return n.clients.forEach((t,r)=>{let i=t[t.length-1];e.set(r,i.id.clock+i.length)}),e},ye=(n,e)=>{let t=n.clients.get(e);if(t===void 0)return 0;let r=t[t.length-1];return r.id.clock+r.length},Ls=(n,e)=>{let t=n.clients.get(e.id.client);if(t===void 0)t=[],n.clients.set(e.id.client,t);else{let r=t[t.length-1];if(r.id.clock+r.length!==e.id.clock)throw Ue()}t.push(e)},nt=(n,e)=>{let t=0,r=n.length-1,i=n[r],o=i.id.clock;if(o===e)return r;let a=_e(e/(o+i.length-1)*r);for(;t<=r;){if(i=n[a],o=i.id.clock,o<=e){if(e<o+i.length)return a;t=a+1}else r=a-1;a=_e((t+r)/2)}throw Ue()},pc=(n,e)=>{let t=n.clients.get(e.client);return t[nt(t,e.clock)]},Pr=pc,po=(n,e,t)=>{let r=nt(e,t),i=e[r];return i.id.clock<t&&i instanceof ie?(e.splice(r+1,0,oi(n,i,t-i.id.clock)),r+1):r},qe=(n,e)=>{let t=n.doc.store.clients.get(e.client);return t[po(n,t,e.clock)]},as=(n,e,t)=>{let r=e.clients.get(t.client),i=nt(r,t.clock),o=r[i];return t.clock!==o.id.clock+o.length-1&&o.constructor!==je&&r.splice(i+1,0,oi(n,o,t.clock-o.id.clock+1)),o},uc=(n,e,t)=>{let r=n.clients.get(e.id.client);r[nt(r,e.id.clock)]=t},Cs=(n,e,t,r,i)=>{if(r===0)return;let o=t+r,a=po(n,e,t),s;do s=e[a++],o<s.id.clock+s.length&&po(n,e,o),i(s);while(a<e.length&&e[a].id.clock<o)},uo=class{constructor(e,t,r){this.doc=e,this.deleteSet=new vt,this.beforeState=ai(e.store),this.afterState=new Map,this.changed=new Map,this.changedParentTypes=new Map,this._mergeStructs=[],this.origin=t,this.meta=new Map,this.local=r,this.subdocsAdded=new Set,this.subdocsRemoved=new Set,this.subdocsLoaded=new Set,this._needFormattingCleanup=!1}},ss=(n,e)=>e.deleteSet.clients.size===0&&!Jo(e.afterState,(t,r)=>e.beforeState.get(r)!==t)?!1:(zo(e.deleteSet),nc(n,e),un(n,e.deleteSet),!0),ls=(n,e,t)=>{let r=e._item;(r===null||r.id.clock<(n.beforeState.get(r.id.client)||0)&&!r.deleted)&&Ke(n.changed,e,Xe).add(t)},Hr=(n,e)=>{let t=n[e],r=n[e-1],i=e;for(;i>0;t=r,r=n[--i-1]){if(r.deleted===t.deleted&&r.constructor===t.constructor&&r.mergeWith(t)){t instanceof ie&&t.parentSub!==null&&t.parent._map.get(t.parentSub)===t&&t.parent._map.set(t.parentSub,r);continue}break}let o=e-i;return o&&n.splice(e+1-o,o),o},fc=(n,e,t)=>{for(let[r,i]of n.clients.entries()){let o=e.clients.get(r);for(let a=i.length-1;a>=0;a--){let s=i[a],l=s.clock+s.len;for(let f=nt(o,s.clock),c=o[f];f<o.length&&c.id.clock<l;c=o[++f]){let p=o[f];if(s.clock+s.len<=p.id.clock)break;p instanceof ie&&p.deleted&&!p.keep&&t(p)&&p.gc(e,!1)}}}},hc=(n,e)=>{n.clients.forEach((t,r)=>{let i=e.clients.get(r);for(let o=t.length-1;o>=0;o--){let a=t[o],s=sr(i.length-1,1+nt(i,a.clock+a.len-1));for(let l=s,f=i[l];l>0&&f.id.clock>=a.clock;f=i[l])l-=1+Hr(i,l)}})},$s=(n,e)=>{if(e<n.length){let t=n[e],r=t.doc,i=r.store,o=t.deleteSet,a=t._mergeStructs;try{zo(o),t.afterState=ai(t.doc.store),r.emit("beforeObserverCalls",[t,r]);let s=[];t.changed.forEach((l,f)=>s.push(()=>{(f._item===null||!f._item.deleted)&&f._callObserver(t,l)})),s.push(()=>{t.changedParentTypes.forEach((l,f)=>{f._dEH.l.length>0&&(f._item===null||!f._item.deleted)&&s.push(()=>{l=l.filter(c=>c.target._item===null||!c.target._item.deleted),l.forEach(c=>{c.currentTarget=f,c._path=null}),l.sort((c,p)=>c.path.length-p.path.length),Ss(f._dEH,l,t)})}),s.push(()=>r.emit("afterTransaction",[t,r])),s.push(()=>{t._needFormattingCleanup&&Mc(t)})}),$n(s,[])}finally{r.gc&&fc(o,i,r.gcFilter),hc(o,i),t.afterState.forEach((c,p)=>{let h=t.beforeState.get(p)||0;if(h!==c){let u=i.clients.get(p),x=it(nt(u,h),1);for(let A=u.length-1;A>=x;)A-=1+Hr(u,A)}});for(let c=a.length-1;c>=0;c--){let{client:p,clock:h}=a[c].id,u=i.clients.get(p),x=nt(u,h);x+1<u.length&&Hr(u,x+1)>1||x>0&&Hr(u,x)}if(!t.local&&t.afterState.get(r.clientID)!==t.beforeState.get(r.clientID)&&(Wa(on,In,"[yjs] ",Un,qn,"Changed the client-id because another client seems to be using it."),r.clientID=xs()),r.emit("afterTransactionCleanup",[t,r]),r._observers.has("update")){let c=new Dt;ss(c,t)&&r.emit("update",[c.toUint8Array(),t.origin,r,t])}if(r._observers.has("updateV2")){let c=new lt;ss(c,t)&&r.emit("updateV2",[c.toUint8Array(),t.origin,r,t])}let{subdocsAdded:s,subdocsLoaded:l,subdocsRemoved:f}=t;(s.size>0||f.size>0||l.size>0)&&(s.forEach(c=>{c.clientID=r.clientID,c.collectionid==null&&(c.collectionid=r.collectionid),r.subdocs.add(c)}),f.forEach(c=>r.subdocs.delete(c)),r.emit("subdocs",[{loaded:l,added:s,removed:f},r,t]),f.forEach(c=>c.destroy())),n.length<=e+1?(r._transactionCleanups=[],r.emit("afterAllTransactions",[r,n])):$s(n,e+1)}}},re=(n,e,t=null,r=!0)=>{let i=n._transactionCleanups,o=!1,a=null;n._transaction===null&&(o=!0,n._transaction=new uo(n,t,r),i.push(n._transaction),i.length===1&&n.emit("beforeAllTransactions",[n]),n.emit("beforeTransaction",[n._transaction,n]));try{a=e(n._transaction)}finally{if(o){let s=n._transaction===i[0];n._transaction=null,s&&$s(i,0)}}return a},fo=class{constructor(e,t){this.insertions=t,this.deletions=e,this.meta=new Map}},ds=(n,e,t)=>{ln(n,t.deletions,r=>{r instanceof ie&&e.scope.some(i=>i===n.doc||Yr(i,r))&&_o(r,!1)})},cs=(n,e,t)=>{let r=null,i=n.doc,o=n.scope;re(i,s=>{for(;e.length>0&&n.currStackItem===null;){let l=i.store,f=e.pop(),c=new Set,p=[],h=!1;ln(s,f.insertions,u=>{if(u instanceof ie){if(u.redone!==null){let{item:x,diff:A}=np(l,u.id);A>0&&(x=qe(s,W(x.id.client,x.id.clock+A))),u=x}!u.deleted&&o.some(x=>x===s.doc||Yr(x,u))&&p.push(u)}}),ln(s,f.deletions,u=>{u instanceof ie&&o.some(x=>x===s.doc||Yr(x,u))&&!Gn(f.insertions,u.id)&&c.add(u)}),c.forEach(u=>{h=Hs(s,u,c,f.insertions,n.ignoreRemoteMapChanges,n)!==null||h});for(let u=p.length-1;u>=0;u--){let x=p[u];n.deleteFilter(x)&&(x.delete(s),h=!0)}n.currStackItem=h?f:null}s.changed.forEach((l,f)=>{l.has(null)&&f._searchMarker&&(f._searchMarker.length=0)}),r=s},n);let a=n.currStackItem;if(a!=null){let s=r.changedParentTypes;n.emit("stack-item-popped",[{stackItem:a,type:t,changedParentTypes:s,origin:n},n]),n.currStackItem=null}return a},Qr=class extends wn{constructor(e,{captureTimeout:t=500,captureTransaction:r=l=>!0,deleteFilter:i=()=>!0,trackedOrigins:o=new Set([null]),ignoreRemoteMapChanges:a=!1,doc:s=rt(e)?e[0].doc:e instanceof yt?e:e.doc}={}){super(),this.scope=[],this.doc=s,this.addToScope(e),this.deleteFilter=i,o.add(this),this.trackedOrigins=o,this.captureTransaction=r,this.undoStack=[],this.redoStack=[],this.undoing=!1,this.redoing=!1,this.currStackItem=null,this.lastChange=0,this.ignoreRemoteMapChanges=a,this.captureTimeout=t,this.afterTransactionHandler=l=>{if(!this.captureTransaction(l)||!this.scope.some(b=>l.changedParentTypes.has(b)||b===this.doc)||!this.trackedOrigins.has(l.origin)&&(!l.origin||!this.trackedOrigins.has(l.origin.constructor)))return;let f=this.undoing,c=this.redoing,p=f?this.redoStack:this.undoStack;f?this.stopCapturing():c||this.clear(!1,!0);let h=new vt;l.afterState.forEach((b,w)=>{let y=l.beforeState.get(w)||0,z=b-y;z>0&&Nn(h,w,y,z)});let u=st(),x=!1;if(this.lastChange>0&&u-this.lastChange<this.captureTimeout&&p.length>0&&!f&&!c){let b=p[p.length-1];b.deletions=oo([b.deletions,l.deleteSet]),b.insertions=oo([b.insertions,h])}else p.push(new fo(l.deleteSet,h)),x=!0;!f&&!c&&(this.lastChange=u),ln(l,l.deleteSet,b=>{b instanceof ie&&this.scope.some(w=>w===l.doc||Yr(w,b))&&_o(b,!0)});let A=[{stackItem:p[p.length-1],origin:l.origin,type:f?"redo":"undo",changedParentTypes:l.changedParentTypes},this];x?this.emit("stack-item-added",A):this.emit("stack-item-updated",A)},this.destroy=this.destroy.bind(this),this.doc.on("afterTransaction",this.afterTransactionHandler),this.doc.on("destroy",this.destroy)}addToScope(e){let t=new Set(this.scope);e=rt(e)?e:[e],e.forEach(r=>{t.has(r)||(t.add(r),(r instanceof be?r.doc!==this.doc:r!==this.doc)&&ro("[yjs#509] Not same Y.Doc"),this.scope.push(r))})}addTrackedOrigin(e){this.trackedOrigins.add(e)}removeTrackedOrigin(e){this.trackedOrigins.delete(e)}clear(e=!0,t=!0){(e&&this.canUndo()||t&&this.canRedo())&&this.doc.transact(r=>{e&&(this.undoStack.forEach(i=>ds(r,this,i)),this.undoStack=[]),t&&(this.redoStack.forEach(i=>ds(r,this,i)),this.redoStack=[]),this.emit("stack-cleared",[{undoStackCleared:e,redoStackCleared:t}])})}stopCapturing(){this.lastChange=0}undo(){this.undoing=!0;let e;try{e=cs(this,this.undoStack,"undo")}finally{this.undoing=!1}return e}redo(){this.redoing=!0;let e;try{e=cs(this,this.redoStack,"redo")}finally{this.redoing=!1}return e}canUndo(){return this.undoStack.length>0}canRedo(){return this.redoStack.length>0}destroy(){this.trackedOrigins.delete(this),this.doc.off("afterTransaction",this.afterTransactionHandler),this.doc.off("destroy",this.destroy),super.destroy()}};On=class{constructor(e,t){this.gen=gc(e),this.curr=null,this.done=!1,this.filterSkips=t,this.next()}next(){do this.curr=this.gen.next().value||null;while(this.filterSkips&&this.curr!==null&&this.curr.constructor===Ne);return this.curr}},Bn=class{constructor(e){this.currClient=0,this.startClock=0,this.written=0,this.encoder=e,this.clientStructs=[]}},mc=n=>ei(n,Wr,Dt),xc=(n,e)=>{if(n.constructor===je){let{client:t,clock:r}=n.id;return new je(W(t,r+e),n.length-e)}else if(n.constructor===Ne){let{client:t,clock:r}=n.id;return new Ne(W(t,r+e),n.length-e)}else{let t=n,{client:r,clock:i}=t.id;return new ie(W(r,i+e),null,W(r,i+e-1),null,t.rightOrigin,t.parent,t.parentSub,t.content.splice(e))}},ei=(n,e=kt,t=lt)=>{if(n.length===1)return n[0];let r=n.map(c=>new e(We(c))),i=r.map(c=>new On(c,!0)),o=null,a=new t,s=new Bn(a);for(;i=i.filter(h=>h.curr!==null),i.sort((h,u)=>{if(h.curr.id.client===u.curr.id.client){let x=h.curr.id.clock-u.curr.id.clock;return x===0?h.curr.constructor===u.curr.constructor?0:h.curr.constructor===Ne?1:-1:x}else return u.curr.id.client-h.curr.id.client}),i.length!==0;){let c=i[0],p=c.curr.id.client;if(o!==null){let h=c.curr,u=!1;for(;h!==null&&h.id.clock+h.length<=o.struct.id.clock+o.struct.length&&h.id.client>=o.struct.id.client;)h=c.next(),u=!0;if(h===null||h.id.client!==p||u&&h.id.clock>o.struct.id.clock+o.struct.length)continue;if(p!==o.struct.id.client)xt(s,o.struct,o.offset),o={struct:h,offset:0},c.next();else if(o.struct.id.clock+o.struct.length<h.id.clock)if(o.struct.constructor===Ne)o.struct.length=h.id.clock+h.length-o.struct.id.clock;else{xt(s,o.struct,o.offset);let x=h.id.clock-o.struct.id.clock-o.struct.length;o={struct:new Ne(W(p,o.struct.id.clock+o.struct.length),x),offset:0}}else{let x=o.struct.id.clock+o.struct.length-h.id.clock;x>0&&(o.struct.constructor===Ne?o.struct.length-=x:h=xc(h,x)),o.struct.mergeWith(h)||(xt(s,o.struct,o.offset),o={struct:h,offset:0},c.next())}}else o={struct:c.curr,offset:0},c.next();for(let h=c.curr;h!==null&&h.id.client===p&&h.id.clock===o.struct.id.clock+o.struct.length&&h.constructor!==Ne;h=c.next())xt(s,o.struct,o.offset),o={struct:h,offset:0}}o!==null&&(xt(s,o.struct,o.offset),o=null),Co(s);let l=r.map(c=>So(c)),f=oo(l);return un(a,f),a.toUint8Array()},bc=(n,e,t=kt,r=lt)=>{let i=ys(e),o=new r,a=new Bn(o),s=new t(We(n)),l=new On(s,!1);for(;l.curr;){let c=l.curr,p=c.id.client,h=i.get(p)||0;if(l.curr.constructor===Ne){l.next();continue}if(c.id.clock+c.length>h)for(xt(a,c,it(h-c.id.clock,0)),l.next();l.curr&&l.curr.id.client===p;)xt(a,l.curr,0),l.next();else for(;l.curr&&l.curr.id.client===p&&l.curr.id.clock+l.curr.length<=h;)l.next()}Co(a);let f=So(s);return un(o,f),o.toUint8Array()},Es=n=>{n.written>0&&(n.clientStructs.push({written:n.written,restEncoder:Ee(n.encoder.restEncoder)}),n.encoder.restEncoder=Fe(),n.written=0)},xt=(n,e,t)=>{n.written>0&&n.currClient!==e.id.client&&Es(n),n.written===0&&(n.currClient=e.id.client,n.encoder.writeClient(e.id.client),R(n.encoder.restEncoder,e.id.clock+t)),e.write(n.encoder,t),n.written++},Co=n=>{Es(n);let e=n.encoder.restEncoder;R(e,n.clientStructs.length);for(let t=0;t<n.clientStructs.length;t++){let r=n.clientStructs[t];R(e,r.written),yn(e,r.restEncoder)}},wc=(n,e,t,r)=>{let i=new t(We(n)),o=new On(i,!1),a=new r,s=new Bn(a);for(let f=o.curr;f!==null;f=o.next())xt(s,e(f),0);Co(s);let l=So(i);return un(a,l),a.toUint8Array()},vc=n=>wc(n,ya,kt,Dt),ps="You must not compute changes after the event-handler fired.",dn=class{constructor(e,t){this.target=e,this.currentTarget=e,this.transaction=t,this._changes=null,this._keys=null,this._delta=null,this._path=null}get path(){return this._path||(this._path=yc(this.currentTarget,this.target))}deletes(e){return Gn(this.transaction.deleteSet,e.id)}get keys(){if(this._keys===null){if(this.transaction.doc._transactionCleanups.length===0)throw Be(ps);let e=new Map,t=this.target;this.transaction.changed.get(t).forEach(i=>{if(i!==null){let o=t._map.get(i),a,s;if(this.adds(o)){let l=o.left;for(;l!==null&&this.adds(l);)l=l.left;if(this.deletes(o))if(l!==null&&this.deletes(l))a="delete",s=ir(l.content.getContent());else return;else l!==null&&this.deletes(l)?(a="update",s=ir(l.content.getContent())):(a="add",s=void 0)}else if(this.deletes(o))a="delete",s=ir(o.content.getContent());else return;e.set(i,{action:a,oldValue:s})}}),this._keys=e}return this._keys}get delta(){return this.changes.delta}adds(e){return e.id.clock>=(this.transaction.beforeState.get(e.id.client)||0)}get changes(){let e=this._changes;if(e===null){if(this.transaction.doc._transactionCleanups.length===0)throw Be(ps);let t=this.target,r=Xe(),i=Xe(),o=[];if(e={added:r,deleted:i,delta:o,keys:this.keys},this.transaction.changed.get(t).has(null)){let s=null,l=()=>{s&&o.push(s)};for(let f=t._start;f!==null;f=f.right)f.deleted?this.deletes(f)&&!this.adds(f)&&((s===null||s.delete===void 0)&&(l(),s={delete:0}),s.delete+=f.length,i.add(f)):this.adds(f)?((s===null||s.insert===void 0)&&(l(),s={insert:[]}),s.insert=s.insert.concat(f.content.getContent()),r.add(f)):((s===null||s.retain===void 0)&&(l(),s={retain:0}),s.retain+=f.length);s!==null&&s.retain===void 0&&l()}this._changes=e}return e}},yc=(n,e)=>{let t=[];for(;e._item!==null&&e!==n;){if(e._item.parentSub!==null)t.unshift(e._item.parentSub);else{let r=0,i=e._item.parent._start;for(;i!==e._item&&i!==null;)!i.deleted&&i.countable&&(r+=i.length),i=i.right;t.unshift(r)}e=e._item.parent}return t},Te=()=>{ro("Invalid access: Add Yjs type to a document before reading data.")},As=80,$o=0,ho=class{constructor(e,t){e.marker=!0,this.p=e,this.index=t,this.timestamp=$o++}},kc=n=>{n.timestamp=$o++},_s=(n,e,t)=>{n.p.marker=!1,n.p=e,e.marker=!0,n.index=t,n.timestamp=$o++},zc=(n,e,t)=>{if(n.length>=As){let r=n.reduce((i,o)=>i.timestamp<o.timestamp?i:o);return _s(r,e,t),r}else{let r=new ho(e,t);return n.push(r),r}},si=(n,e)=>{if(n._start===null||e===0||n._searchMarker===null)return null;let t=n._searchMarker.length===0?null:n._searchMarker.reduce((o,a)=>Lt(e-o.index)<Lt(e-a.index)?o:a),r=n._start,i=0;for(t!==null&&(r=t.p,i=t.index,kc(t));r.right!==null&&i<e;){if(!r.deleted&&r.countable){if(e<i+r.length)break;i+=r.length}r=r.right}for(;r.left!==null&&i>e;)r=r.left,!r.deleted&&r.countable&&(i-=r.length);for(;r.left!==null&&r.left.id.client===r.id.client&&r.left.id.clock+r.left.length===r.id.clock;)r=r.left,!r.deleted&&r.countable&&(i-=r.length);return t!==null&&Lt(t.index-i)<r.parent.length/As?(_s(t,r,i),t):zc(n._searchMarker,r,i)},Vn=(n,e,t)=>{for(let r=n.length-1;r>=0;r--){let i=n[r];if(t>0){let o=i.p;for(o.marker=!1;o&&(o.deleted||!o.countable);)o=o.left,o&&!o.deleted&&o.countable&&(i.index-=o.length);if(o===null||o.marker===!0){n.splice(r,1);continue}i.p=o,o.marker=!0}(e<i.index||t>0&&e===i.index)&&(i.index=it(e,i.index+t))}},li=(n,e,t)=>{let r=n,i=e.changedParentTypes;for(;Ke(i,n,()=>[]).push(t),n._item!==null;)n=n._item.parent;Ss(r._eH,t,e)},be=class{constructor(){this._item=null,this._map=new Map,this._start=null,this.doc=null,this._length=0,this._eH=rs(),this._dEH=rs(),this._searchMarker=null}get parent(){return this._item?this._item.parent:null}_integrate(e,t){this.doc=e,this._item=t}_copy(){throw Ve()}clone(){throw Ve()}_write(e){}get _first(){let e=this._start;for(;e!==null&&e.deleted;)e=e.right;return e}_callObserver(e,t){!e.local&&this._searchMarker&&(this._searchMarker.length=0)}observe(e){is(this._eH,e)}observeDeep(e){is(this._dEH,e)}unobserve(e){os(this._eH,e)}unobserveDeep(e){os(this._dEH,e)}toJSON(){}},Ms=(n,e,t)=>{n.doc??Te(),e<0&&(e=n._length+e),t<0&&(t=n._length+t);let r=t-e,i=[],o=n._start;for(;o!==null&&r>0;){if(o.countable&&!o.deleted){let a=o.content.getContent();if(a.length<=e)e-=a.length;else{for(let s=e;s<a.length&&r>0;s++)i.push(a[s]),r--;e=0}}o=o.right}return i},Ts=n=>{n.doc??Te();let e=[],t=n._start;for(;t!==null;){if(t.countable&&!t.deleted){let r=t.content.getContent();for(let i=0;i<r.length;i++)e.push(r[i])}t=t.right}return e},Rn=(n,e)=>{let t=0,r=n._start;for(n.doc??Te();r!==null;){if(r.countable&&!r.deleted){let i=r.content.getContent();for(let o=0;o<i.length;o++)e(i[o],t++,n)}r=r.right}},Ds=(n,e)=>{let t=[];return Rn(n,(r,i)=>{t.push(e(r,i,n))}),t},Sc=n=>{let e=n._start,t=null,r=0;return{[Symbol.iterator](){return this},next:()=>{if(t===null){for(;e!==null&&e.deleted;)e=e.right;if(e===null)return{done:!0,value:void 0};t=e.content.getContent(),r=0,e=e.right}let i=t[r++];return t.length<=r&&(t=null),{done:!1,value:i}}}},Is=(n,e)=>{n.doc??Te();let t=si(n,e),r=n._start;for(t!==null&&(r=t.p,e-=t.index);r!==null;r=r.right)if(!r.deleted&&r.countable){if(e<r.length)return r.content.getContent()[e];e-=r.length}},ti=(n,e,t,r)=>{let i=t,o=n.doc,a=o.clientID,s=o.store,l=t===null?e._start:t.right,f=[],c=()=>{f.length>0&&(i=new ie(W(a,ye(s,a)),i,i&&i.lastId,l,l&&l.id,e,null,new pn(f)),i.integrate(n,0),f=[])};r.forEach(p=>{if(p===null)f.push(p);else switch(p.constructor){case Number:case Object:case Boolean:case Array:case String:f.push(p);break;default:switch(c(),p.constructor){case Uint8Array:case ArrayBuffer:i=new ie(W(a,ye(s,a)),i,i&&i.lastId,l,l&&l.id,e,null,new Zn(new Uint8Array(p))),i.integrate(n,0);break;case yt:i=new ie(W(a,ye(s,a)),i,i&&i.lastId,l,l&&l.id,e,null,new Wn(p)),i.integrate(n,0);break;default:if(p instanceof be)i=new ie(W(a,ye(s,a)),i,i&&i.lastId,l,l&&l.id,e,null,new pt(p)),i.integrate(n,0);else throw new Error("Unexpected content type in insert operation")}}}),c()},Us=()=>Be("Length exceeded!"),qs=(n,e,t,r)=>{if(t>e._length)throw Us();if(t===0)return e._searchMarker&&Vn(e._searchMarker,t,r.length),ti(n,e,null,r);let i=t,o=si(e,t),a=e._start;for(o!==null&&(a=o.p,t-=o.index,t===0&&(a=a.prev,t+=a&&a.countable&&!a.deleted?a.length:0));a!==null;a=a.right)if(!a.deleted&&a.countable){if(t<=a.length){t<a.length&&qe(n,W(a.id.client,a.id.clock+t));break}t-=a.length}return e._searchMarker&&Vn(e._searchMarker,i,r.length),ti(n,e,a,r)},Lc=(n,e,t)=>{let i=(e._searchMarker||[]).reduce((o,a)=>a.index>o.index?a:o,{index:0,p:e._start}).p;if(i)for(;i.right;)i=i.right;return ti(n,e,i,t)},js=(n,e,t,r)=>{if(r===0)return;let i=t,o=r,a=si(e,t),s=e._start;for(a!==null&&(s=a.p,t-=a.index);s!==null&&t>0;s=s.right)!s.deleted&&s.countable&&(t<s.length&&qe(n,W(s.id.client,s.id.clock+t)),t-=s.length);for(;r>0&&s!==null;)s.deleted||(r<s.length&&qe(n,W(s.id.client,s.id.clock+r)),s.delete(n),r-=s.length),s=s.right;if(r>0)throw Us();e._searchMarker&&Vn(e._searchMarker,i,-o+r)},ni=(n,e,t)=>{let r=e._map.get(t);r!==void 0&&r.delete(n)},Eo=(n,e,t,r)=>{let i=e._map.get(t)||null,o=n.doc,a=o.clientID,s;if(r==null)s=new pn([r]);else switch(r.constructor){case Number:case Object:case Boolean:case Array:case String:case Date:case BigInt:s=new pn([r]);break;case Uint8Array:s=new Zn(r);break;case yt:s=new Wn(r);break;default:if(r instanceof be)s=new pt(r);else throw new Error("Unexpected content type")}new ie(W(a,ye(o.store,a)),i,i&&i.lastId,null,null,e,t,s).integrate(n,0)},Ao=(n,e)=>{n.doc??Te();let t=n._map.get(e);return t!==void 0&&!t.deleted?t.content.getContent()[t.length-1]:void 0},Ns=n=>{let e={};return n.doc??Te(),n._map.forEach((t,r)=>{t.deleted||(e[r]=t.content.getContent()[t.length-1])}),e},Os=(n,e)=>{n.doc??Te();let t=n._map.get(e);return t!==void 0&&!t.deleted},Cc=(n,e)=>{let t={};return n._map.forEach((r,i)=>{let o=r;for(;o!==null&&(!e.sv.has(o.id.client)||o.id.clock>=(e.sv.get(o.id.client)||0));)o=o.left;o!==null&&an(o,e)&&(t[i]=o.content.getContent()[o.length-1])}),t},Rr=n=>(n.doc??Te(),Xa(n._map.entries(),e=>!e[1].deleted)),go=class extends dn{},ri=class n extends be{constructor(){super(),this._prelimContent=[],this._searchMarker=[]}static from(e){let t=new n;return t.push(e),t}_integrate(e,t){super._integrate(e,t),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new n}clone(){let e=new n;return e.insert(0,this.toArray().map(t=>t instanceof be?t.clone():t)),e}get length(){return this.doc??Te(),this._length}_callObserver(e,t){super._callObserver(e,t),li(this,e,new go(this,e))}insert(e,t){this.doc!==null?re(this.doc,r=>{qs(r,this,e,t)}):this._prelimContent.splice(e,0,...t)}push(e){this.doc!==null?re(this.doc,t=>{Lc(t,this,e)}):this._prelimContent.push(...e)}unshift(e){this.insert(0,e)}delete(e,t=1){this.doc!==null?re(this.doc,r=>{js(r,this,e,t)}):this._prelimContent.splice(e,t)}get(e){return Is(this,e)}toArray(){return Ts(this)}slice(e=0,t=this.length){return Ms(this,e,t)}toJSON(){return this.map(e=>e instanceof be?e.toJSON():e)}map(e){return Ds(this,e)}forEach(e){Rn(this,e)}[Symbol.iterator](){return Sc(this)}_write(e){e.writeTypeRef(Wc)}},$c=n=>new ri,mo=class extends dn{constructor(e,t,r){super(e,t),this.keysChanged=r}},dt=class n extends be{constructor(e){super(),this._prelimContent=null,e===void 0?this._prelimContent=new Map:this._prelimContent=new Map(e)}_integrate(e,t){super._integrate(e,t),this._prelimContent.forEach((r,i)=>{this.set(i,r)}),this._prelimContent=null}_copy(){return new n}clone(){let e=new n;return this.forEach((t,r)=>{e.set(r,t instanceof be?t.clone():t)}),e}_callObserver(e,t){li(this,e,new mo(this,e,t))}toJSON(){this.doc??Te();let e={};return this._map.forEach((t,r)=>{if(!t.deleted){let i=t.content.getContent()[t.length-1];e[r]=i instanceof be?i.toJSON():i}}),e}get size(){return[...Rr(this)].length}keys(){return Br(Rr(this),e=>e[0])}values(){return Br(Rr(this),e=>e[1].content.getContent()[e[1].length-1])}entries(){return Br(Rr(this),e=>[e[0],e[1].content.getContent()[e[1].length-1]])}forEach(e){this.doc??Te(),this._map.forEach((t,r)=>{t.deleted||e(t.content.getContent()[t.length-1],r,this)})}[Symbol.iterator](){return this.entries()}delete(e){this.doc!==null?re(this.doc,t=>{ni(t,this,e)}):this._prelimContent.delete(e)}set(e,t){return this.doc!==null?re(this.doc,r=>{Eo(r,this,e,t)}):this._prelimContent.set(e,t),t}get(e){return Ao(this,e)}has(e){return Os(this,e)}clear(){this.doc!==null?re(this.doc,e=>{this.forEach(function(t,r,i){ni(e,i,r)})}):this._prelimContent.clear()}_write(e){e.writeTypeRef(Gc)}},Ec=n=>new dt,bt=(n,e)=>n===e||typeof n=="object"&&typeof e=="object"&&n&&e&&Ui(n,e),Fn=class{constructor(e,t,r,i){this.left=e,this.right=t,this.index=r,this.currentAttributes=i}forward(){this.right===null&&Ue(),this.right.content.constructor===ke?this.right.deleted||fn(this.currentAttributes,this.right.content):this.right.deleted||(this.index+=this.right.length),this.left=this.right,this.right=this.right.right}},us=(n,e,t)=>{for(;e.right!==null&&t>0;)e.right.content.constructor===ke?e.right.deleted||fn(e.currentAttributes,e.right.content):e.right.deleted||(t<e.right.length&&qe(n,W(e.right.id.client,e.right.id.clock+t)),e.index+=e.right.length,t-=e.right.length),e.left=e.right,e.right=e.right.right;return e},Fr=(n,e,t,r)=>{let i=new Map,o=r?si(e,t):null;if(o){let a=new Fn(o.p.left,o.p,o.index,i);return us(n,a,t-o.index)}else{let a=new Fn(null,e._start,0,i);return us(n,a,t)}},Bs=(n,e,t,r)=>{for(;t.right!==null&&(t.right.deleted===!0||t.right.content.constructor===ke&&bt(r.get(t.right.content.key),t.right.content.value));)t.right.deleted||r.delete(t.right.content.key),t.forward();let i=n.doc,o=i.clientID;r.forEach((a,s)=>{let l=t.left,f=t.right,c=new ie(W(o,ye(i.store,o)),l,l&&l.lastId,f,f&&f.id,e,null,new ke(s,a));c.integrate(n,0),t.right=c,t.forward()})},fn=(n,e)=>{let{key:t,value:r}=e;r===null?n.delete(t):n.set(t,r)},Vs=(n,e)=>{for(;n.right!==null;){if(!(n.right.deleted||n.right.content.constructor===ke&&bt(e[n.right.content.key]??null,n.right.content.value)))break;n.forward()}},Rs=(n,e,t,r)=>{let i=n.doc,o=i.clientID,a=new Map;for(let s in r){let l=r[s],f=t.currentAttributes.get(s)??null;if(!bt(f,l)){a.set(s,f);let{left:c,right:p}=t;t.right=new ie(W(o,ye(i.store,o)),c,c&&c.lastId,p,p&&p.id,e,null,new ke(s,l)),t.right.integrate(n,0),t.forward()}}return a},io=(n,e,t,r,i)=>{t.currentAttributes.forEach((h,u)=>{i[u]===void 0&&(i[u]=null)});let o=n.doc,a=o.clientID;Vs(t,i);let s=Rs(n,e,t,i),l=r.constructor===String?new ct(r):r instanceof be?new pt(r):new It(r),{left:f,right:c,index:p}=t;e._searchMarker&&Vn(e._searchMarker,t.index,l.getLength()),c=new ie(W(a,ye(o.store,a)),f,f&&f.lastId,c,c&&c.id,e,null,l),c.integrate(n,0),t.right=c,t.index=p,t.forward(),Bs(n,e,t,s)},fs=(n,e,t,r,i)=>{let o=n.doc,a=o.clientID;Vs(t,i);let s=Rs(n,e,t,i);e:for(;t.right!==null&&(r>0||s.size>0&&(t.right.deleted||t.right.content.constructor===ke));){if(!t.right.deleted)switch(t.right.content.constructor){case ke:{let{key:l,value:f}=t.right.content,c=i[l];if(c!==void 0){if(bt(c,f))s.delete(l);else{if(r===0)break e;s.set(l,f)}t.right.delete(n)}else t.currentAttributes.set(l,f);break}default:r<t.right.length&&qe(n,W(t.right.id.client,t.right.id.clock+r)),r-=t.right.length;break}t.forward()}if(r>0){let l="";for(;r>0;r--)l+=`
`;t.right=new ie(W(a,ye(o.store,a)),t.left,t.left&&t.left.lastId,t.right,t.right&&t.right.id,e,null,new ct(l)),t.right.integrate(n,0),t.forward()}Bs(n,e,t,s)},Fs=(n,e,t,r,i)=>{let o=e,a=Ce();for(;o&&(!o.countable||o.deleted);){if(!o.deleted&&o.content.constructor===ke){let f=o.content;a.set(f.key,f)}o=o.right}let s=0,l=!1;for(;e!==o;){if(t===e&&(l=!0),!e.deleted){let f=e.content;if(f.constructor===ke){let{key:c,value:p}=f,h=r.get(c)??null;(a.get(c)!==f||h===p)&&(e.delete(n),s++,!l&&(i.get(c)??null)===p&&h!==p&&(h===null?i.delete(c):i.set(c,h))),!l&&!e.deleted&&fn(i,f)}}e=e.right}return s},Ac=(n,e)=>{for(;e&&e.right&&(e.right.deleted||!e.right.countable);)e=e.right;let t=new Set;for(;e&&(e.deleted||!e.countable);){if(!e.deleted&&e.content.constructor===ke){let r=e.content.key;t.has(r)?e.delete(n):t.add(r)}e=e.left}},_c=n=>{let e=0;return re(n.doc,t=>{let r=n._start,i=n._start,o=Ce(),a=nr(o);for(;i;)i.deleted===!1&&(i.content.constructor===ke?fn(a,i.content):(e+=Fs(t,r,i,o,a),o=nr(a),r=i)),i=i.right}),e},Mc=n=>{let e=new Set,t=n.doc;for(let[r,i]of n.afterState.entries()){let o=n.beforeState.get(r)||0;i!==o&&Cs(n,t.store.clients.get(r),o,i,a=>{!a.deleted&&a.content.constructor===ke&&a.constructor!==je&&e.add(a.parent)})}re(t,r=>{ln(n,n.deleteSet,i=>{if(i instanceof je||!i.parent._hasFormatting||e.has(i.parent))return;let o=i.parent;i.content.constructor===ke?e.add(o):Ac(r,i)});for(let i of e)_c(i)})},hs=(n,e,t)=>{let r=t,i=nr(e.currentAttributes),o=e.right;for(;t>0&&e.right!==null;){if(e.right.deleted===!1)switch(e.right.content.constructor){case pt:case It:case ct:t<e.right.length&&qe(n,W(e.right.id.client,e.right.id.clock+t)),t-=e.right.length,e.right.delete(n);break}e.forward()}o&&Fs(n,o,e.right,i,e.currentAttributes);let a=(e.left||e.right).parent;return a._searchMarker&&Vn(a._searchMarker,e.index,-r+t),e},xo=class extends dn{constructor(e,t,r){super(e,t),this.childListChanged=!1,this.keysChanged=new Set,r.forEach(i=>{i===null?this.childListChanged=!0:this.keysChanged.add(i)})}get changes(){if(this._changes===null){let e={keys:this.keys,delta:this.delta,added:new Set,deleted:new Set};this._changes=e}return this._changes}get delta(){if(this._delta===null){let e=this.target.doc,t=[];re(e,r=>{let i=new Map,o=new Map,a=this.target._start,s=null,l={},f="",c=0,p=0,h=()=>{if(s!==null){let u=null;switch(s){case"delete":p>0&&(u={delete:p}),p=0;break;case"insert":(typeof f=="object"||f.length>0)&&(u={insert:f},i.size>0&&(u.attributes={},i.forEach((x,A)=>{x!==null&&(u.attributes[A]=x)}))),f="";break;case"retain":c>0&&(u={retain:c},va(l)||(u.attributes=ba({},l))),c=0;break}u&&t.push(u),s=null}};for(;a!==null;){switch(a.content.constructor){case pt:case It:this.adds(a)?this.deletes(a)||(h(),s="insert",f=a.content.getContent()[0],h()):this.deletes(a)?(s!=="delete"&&(h(),s="delete"),p+=1):a.deleted||(s!=="retain"&&(h(),s="retain"),c+=1);break;case ct:this.adds(a)?this.deletes(a)||(s!=="insert"&&(h(),s="insert"),f+=a.content.str):this.deletes(a)?(s!=="delete"&&(h(),s="delete"),p+=a.length):a.deleted||(s!=="retain"&&(h(),s="retain"),c+=a.length);break;case ke:{let{key:u,value:x}=a.content;if(this.adds(a)){if(!this.deletes(a)){let A=i.get(u)??null;bt(A,x)?x!==null&&a.delete(r):(s==="retain"&&h(),bt(x,o.get(u)??null)?delete l[u]:l[u]=x)}}else if(this.deletes(a)){o.set(u,x);let A=i.get(u)??null;bt(A,x)||(s==="retain"&&h(),l[u]=A)}else if(!a.deleted){o.set(u,x);let A=l[u];A!==void 0&&(bt(A,x)?A!==null&&a.delete(r):(s==="retain"&&h(),x===null?delete l[u]:l[u]=x))}a.deleted||(s==="insert"&&h(),fn(i,a.content));break}}a=a.right}for(h();t.length>0;){let u=t[t.length-1];if(u.retain!==void 0&&u.attributes===void 0)t.pop();else break}}),this._delta=t}return this._delta}},Pn=class n extends be{constructor(e){super(),this._pending=e!==void 0?[()=>this.insert(0,e)]:[],this._searchMarker=[],this._hasFormatting=!1}get length(){return this.doc??Te(),this._length}_integrate(e,t){super._integrate(e,t);try{this._pending.forEach(r=>r())}catch(r){console.error(r)}this._pending=null}_copy(){return new n}clone(){let e=new n;return e.applyDelta(this.toDelta()),e}_callObserver(e,t){super._callObserver(e,t);let r=new xo(this,e,t);li(this,e,r),!e.local&&this._hasFormatting&&(e._needFormattingCleanup=!0)}toString(){this.doc??Te();let e="",t=this._start;for(;t!==null;)!t.deleted&&t.countable&&t.content.constructor===ct&&(e+=t.content.str),t=t.right;return e}toJSON(){return this.toString()}applyDelta(e,{sanitize:t=!0}={}){this.doc!==null?re(this.doc,r=>{let i=new Fn(null,this._start,0,new Map);for(let o=0;o<e.length;o++){let a=e[o];if(a.insert!==void 0){let s=!t&&typeof a.insert=="string"&&o===e.length-1&&i.right===null&&a.insert.slice(-1)===`
`?a.insert.slice(0,-1):a.insert;(typeof s!="string"||s.length>0)&&io(r,this,i,s,a.attributes||{})}else a.retain!==void 0?fs(r,this,i,a.retain,a.attributes||{}):a.delete!==void 0&&hs(r,i,a.delete)}}):this._pending.push(()=>this.applyDelta(e))}toDelta(e,t,r){this.doc??Te();let i=[],o=new Map,a=this.doc,s="",l=this._start;function f(){if(s.length>0){let p={},h=!1;o.forEach((x,A)=>{h=!0,p[A]=x});let u={insert:s};h&&(u.attributes=p),i.push(u),s=""}}let c=()=>{for(;l!==null;){if(an(l,e)||t!==void 0&&an(l,t))switch(l.content.constructor){case ct:{let p=o.get("ychange");e!==void 0&&!an(l,e)?(p===void 0||p.user!==l.id.client||p.type!=="removed")&&(f(),o.set("ychange",r?r("removed",l.id):{type:"removed"})):t!==void 0&&!an(l,t)?(p===void 0||p.user!==l.id.client||p.type!=="added")&&(f(),o.set("ychange",r?r("added",l.id):{type:"added"})):p!==void 0&&(f(),o.delete("ychange")),s+=l.content.str;break}case pt:case It:{f();let p={insert:l.content.getContent()[0]};if(o.size>0){let h={};p.attributes=h,o.forEach((u,x)=>{h[x]=u})}i.push(p);break}case ke:an(l,e)&&(f(),fn(o,l.content));break}l=l.right}f()};return e||t?re(a,p=>{e&&co(p,e),t&&co(p,t),c()},"cleanup"):c(),i}insert(e,t,r){if(t.length<=0)return;let i=this.doc;i!==null?re(i,o=>{let a=Fr(o,this,e,!r);r||(r={},a.currentAttributes.forEach((s,l)=>{r[l]=s})),io(o,this,a,t,r)}):this._pending.push(()=>this.insert(e,t,r))}insertEmbed(e,t,r){let i=this.doc;i!==null?re(i,o=>{let a=Fr(o,this,e,!r);io(o,this,a,t,r||{})}):this._pending.push(()=>this.insertEmbed(e,t,r||{}))}delete(e,t){if(t===0)return;let r=this.doc;r!==null?re(r,i=>{hs(i,Fr(i,this,e,!0),t)}):this._pending.push(()=>this.delete(e,t))}format(e,t,r){if(t===0)return;let i=this.doc;i!==null?re(i,o=>{let a=Fr(o,this,e,!1);a.right!==null&&fs(o,this,a,t,r)}):this._pending.push(()=>this.format(e,t,r))}removeAttribute(e){this.doc!==null?re(this.doc,t=>{ni(t,this,e)}):this._pending.push(()=>this.removeAttribute(e))}setAttribute(e,t){this.doc!==null?re(this.doc,r=>{Eo(r,this,e,t)}):this._pending.push(()=>this.setAttribute(e,t))}getAttribute(e){return Ao(this,e)}getAttributes(){return Ns(this)}_write(e){e.writeTypeRef(Jc)}},Tc=n=>new Pn,jn=class{constructor(e,t=()=>!0){this._filter=t,this._root=e,this._currentNode=e._start,this._firstCall=!0,e.doc??Te()}[Symbol.iterator](){return this}next(){let e=this._currentNode,t=e&&e.content&&e.content.type;if(e!==null&&(!this._firstCall||e.deleted||!this._filter(t)))do if(t=e.content.type,!e.deleted&&(t.constructor===Hn||t.constructor===cn)&&t._start!==null)e=t._start;else for(;e!==null;){let r=e.next;if(r!==null){e=r;break}else e.parent===this._root?e=null:e=e.parent._item}while(e!==null&&(e.deleted||!this._filter(e.content.type)));return this._firstCall=!1,e===null?{value:void 0,done:!0}:(this._currentNode=e,{value:e.content.type,done:!1})}},cn=class n extends be{constructor(){super(),this._prelimContent=[]}get firstChild(){let e=this._first;return e?e.content.getContent()[0]:null}_integrate(e,t){super._integrate(e,t),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new n}clone(){let e=new n;return e.insert(0,this.toArray().map(t=>t instanceof be?t.clone():t)),e}get length(){return this.doc??Te(),this._prelimContent===null?this._length:this._prelimContent.length}createTreeWalker(e){return new jn(this,e)}querySelector(e){e=e.toUpperCase();let r=new jn(this,i=>i.nodeName&&i.nodeName.toUpperCase()===e).next();return r.done?null:r.value}querySelectorAll(e){return e=e.toUpperCase(),Ze(new jn(this,t=>t.nodeName&&t.nodeName.toUpperCase()===e))}_callObserver(e,t){li(this,e,new bo(this,t,e))}toString(){return Ds(this,e=>e.toString()).join("")}toJSON(){return this.toString()}toDOM(e=document,t={},r){let i=e.createDocumentFragment();return r!==void 0&&r._createAssociation(i,this),Rn(this,o=>{i.insertBefore(o.toDOM(e,t,r),null)}),i}insert(e,t){this.doc!==null?re(this.doc,r=>{qs(r,this,e,t)}):this._prelimContent.splice(e,0,...t)}insertAfter(e,t){if(this.doc!==null)re(this.doc,r=>{let i=e&&e instanceof be?e._item:e;ti(r,this,i,t)});else{let r=this._prelimContent,i=e===null?0:r.findIndex(o=>o===e)+1;if(i===0&&e!==null)throw Be("Reference item not found");r.splice(i,0,...t)}}delete(e,t=1){this.doc!==null?re(this.doc,r=>{js(r,this,e,t)}):this._prelimContent.splice(e,t)}toArray(){return Ts(this)}push(e){this.insert(this.length,e)}unshift(e){this.insert(0,e)}get(e){return Is(this,e)}slice(e=0,t=this.length){return Ms(this,e,t)}forEach(e){Rn(this,e)}_write(e){e.writeTypeRef(Xc)}},Dc=n=>new cn,Hn=class n extends cn{constructor(e="UNDEFINED"){super(),this.nodeName=e,this._prelimAttrs=new Map}get nextSibling(){let e=this._item?this._item.next:null;return e?e.content.type:null}get prevSibling(){let e=this._item?this._item.prev:null;return e?e.content.type:null}_integrate(e,t){super._integrate(e,t),this._prelimAttrs.forEach((r,i)=>{this.setAttribute(i,r)}),this._prelimAttrs=null}_copy(){return new n(this.nodeName)}clone(){let e=new n(this.nodeName),t=this.getAttributes();return wa(t,(r,i)=>{e.setAttribute(i,r)}),e.insert(0,this.toArray().map(r=>r instanceof be?r.clone():r)),e}toString(){let e=this.getAttributes(),t=[],r=[];for(let s in e)r.push(s);r.sort();let i=r.length;for(let s=0;s<i;s++){let l=r[s];t.push(l+'="'+e[l]+'"')}let o=this.nodeName.toLocaleLowerCase(),a=t.length>0?" "+t.join(" "):"";return`<${o}${a}>${super.toString()}</${o}>`}removeAttribute(e){this.doc!==null?re(this.doc,t=>{ni(t,this,e)}):this._prelimAttrs.delete(e)}setAttribute(e,t){this.doc!==null?re(this.doc,r=>{Eo(r,this,e,t)}):this._prelimAttrs.set(e,t)}getAttribute(e){return Ao(this,e)}hasAttribute(e){return Os(this,e)}getAttributes(e){return e?Cc(this,e):Ns(this)}toDOM(e=document,t={},r){let i=e.createElement(this.nodeName),o=this.getAttributes();for(let a in o){let s=o[a];typeof s=="string"&&i.setAttribute(a,s)}return Rn(this,a=>{i.appendChild(a.toDOM(e,t,r))}),r!==void 0&&r._createAssociation(i,this),i}_write(e){e.writeTypeRef(Yc),e.writeKey(this.nodeName)}},Ic=n=>new Hn(n.readKey()),bo=class extends dn{constructor(e,t,r){super(e,r),this.childListChanged=!1,this.attributesChanged=new Set,t.forEach(i=>{i===null?this.childListChanged=!0:this.attributesChanged.add(i)})}},wo=class n extends dt{constructor(e){super(),this.hookName=e}_copy(){return new n(this.hookName)}clone(){let e=new n(this.hookName);return this.forEach((t,r)=>{e.set(r,t)}),e}toDOM(e=document,t={},r){let i=t[this.hookName],o;return i!==void 0?o=i.createDom(this):o=document.createElement(this.hookName),o.setAttribute("data-yjs-hook",this.hookName),r!==void 0&&r._createAssociation(o,this),o}_write(e){e.writeTypeRef(Qc),e.writeKey(this.hookName)}},Uc=n=>new wo(n.readKey()),vo=class n extends Pn{get nextSibling(){let e=this._item?this._item.next:null;return e?e.content.type:null}get prevSibling(){let e=this._item?this._item.prev:null;return e?e.content.type:null}_copy(){return new n}clone(){let e=new n;return e.applyDelta(this.toDelta()),e}toDOM(e=document,t,r){let i=e.createTextNode(this.toString());return r!==void 0&&r._createAssociation(i,this),i}toString(){return this.toDelta().map(e=>{let t=[];for(let i in e.attributes){let o=[];for(let a in e.attributes[i])o.push({key:a,value:e.attributes[i][a]});o.sort((a,s)=>a.key<s.key?-1:1),t.push({nodeName:i,attrs:o})}t.sort((i,o)=>i.nodeName<o.nodeName?-1:1);let r="";for(let i=0;i<t.length;i++){let o=t[i];r+=`<${o.nodeName}`;for(let a=0;a<o.attrs.length;a++){let s=o.attrs[a];r+=` ${s.key}="${s.value}"`}r+=">"}r+=e.insert;for(let i=t.length-1;i>=0;i--)r+=`</${t[i].nodeName}>`;return r}).join("")}toJSON(){return this.toString()}_write(e){e.writeTypeRef(ep)}},qc=n=>new vo,Kn=class{constructor(e,t){this.id=e,this.length=t}get deleted(){throw Ve()}mergeWith(e){return!1}write(e,t,r){throw Ve()}integrate(e,t){throw Ve()}},jc=0,je=class extends Kn{get deleted(){return!0}delete(){}mergeWith(e){return this.constructor!==e.constructor?!1:(this.length+=e.length,!0)}integrate(e,t){t>0&&(this.id.clock+=t,this.length-=t),Ls(e.doc.store,this)}write(e,t){e.writeInfo(jc),e.writeLen(this.length-t)}getMissing(e,t){return null}},Zn=class n{constructor(e){this.content=e}getLength(){return 1}getContent(){return[this.content]}isCountable(){return!0}copy(){return new n(this.content)}splice(e){throw Ve()}mergeWith(e){return!1}integrate(e,t){}delete(e){}gc(e){}write(e,t){e.writeBuf(this.content)}getRef(){return 3}},Nc=n=>new Zn(n.readBuf()),ii=class n{constructor(e){this.len=e}getLength(){return this.len}getContent(){return[]}isCountable(){return!1}copy(){return new n(this.len)}splice(e){let t=new n(this.len-e);return this.len=e,t}mergeWith(e){return this.len+=e.len,!0}integrate(e,t){Nn(e.deleteSet,t.id.client,t.id.clock,this.len),t.markDeleted()}delete(e){}gc(e){}write(e,t){e.writeLen(this.len-t)}getRef(){return 1}},Oc=n=>new ii(n.readLen()),Ps=(n,e)=>new yt({guid:n,...e,shouldLoad:e.shouldLoad||e.autoLoad||!1}),Wn=class n{constructor(e){e._item&&console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."),this.doc=e;let t={};this.opts=t,e.gc||(t.gc=!1),e.autoLoad&&(t.autoLoad=!0),e.meta!==null&&(t.meta=e.meta)}getLength(){return 1}getContent(){return[this.doc]}isCountable(){return!0}copy(){return new n(Ps(this.doc.guid,this.opts))}splice(e){throw Ve()}mergeWith(e){return!1}integrate(e,t){this.doc._item=t,e.subdocsAdded.add(this.doc),this.doc.shouldLoad&&e.subdocsLoaded.add(this.doc)}delete(e){e.subdocsAdded.has(this.doc)?e.subdocsAdded.delete(this.doc):e.subdocsRemoved.add(this.doc)}gc(e){}write(e,t){e.writeString(this.doc.guid),e.writeAny(this.opts)}getRef(){return 9}},Bc=n=>new Wn(Ps(n.readString(),n.readAny())),It=class n{constructor(e){this.embed=e}getLength(){return 1}getContent(){return[this.embed]}isCountable(){return!0}copy(){return new n(this.embed)}splice(e){throw Ve()}mergeWith(e){return!1}integrate(e,t){}delete(e){}gc(e){}write(e,t){e.writeJSON(this.embed)}getRef(){return 5}},Vc=n=>new It(n.readJSON()),ke=class n{constructor(e,t){this.key=e,this.value=t}getLength(){return 1}getContent(){return[]}isCountable(){return!1}copy(){return new n(this.key,this.value)}splice(e){throw Ve()}mergeWith(e){return!1}integrate(e,t){let r=t.parent;r._searchMarker=null,r._hasFormatting=!0}delete(e){}gc(e){}write(e,t){e.writeKey(this.key),e.writeJSON(this.value)}getRef(){return 6}},Rc=n=>new ke(n.readKey(),n.readJSON()),yo=class n{constructor(e){this.arr=e}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new n(this.arr)}splice(e){let t=new n(this.arr.slice(e));return this.arr=this.arr.slice(0,e),t}mergeWith(e){return this.arr=this.arr.concat(e.arr),!0}integrate(e,t){}delete(e){}gc(e){}write(e,t){let r=this.arr.length;e.writeLen(r-t);for(let i=t;i<r;i++){let o=this.arr[i];e.writeString(o===void 0?"undefined":JSON.stringify(o))}}getRef(){return 2}},Fc=n=>{let e=n.readLen(),t=[];for(let r=0;r<e;r++){let i=n.readString();i==="undefined"?t.push(void 0):t.push(JSON.parse(i))}return new yo(t)},Pc=An("node_env")==="development",pn=class n{constructor(e){this.arr=e,Pc&&qi(e)}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new n(this.arr)}splice(e){let t=new n(this.arr.slice(e));return this.arr=this.arr.slice(0,e),t}mergeWith(e){return this.arr=this.arr.concat(e.arr),!0}integrate(e,t){}delete(e){}gc(e){}write(e,t){let r=this.arr.length;e.writeLen(r-t);for(let i=t;i<r;i++){let o=this.arr[i];e.writeAny(o)}}getRef(){return 8}},Hc=n=>{let e=n.readLen(),t=[];for(let r=0;r<e;r++)t.push(n.readAny());return new pn(t)},ct=class n{constructor(e){this.str=e}getLength(){return this.str.length}getContent(){return this.str.split("")}isCountable(){return!0}copy(){return new n(this.str)}splice(e){let t=new n(this.str.slice(e));this.str=this.str.slice(0,e);let r=this.str.charCodeAt(e-1);return r>=55296&&r<=56319&&(this.str=this.str.slice(0,e-1)+"\uFFFD",t.str="\uFFFD"+t.str.slice(1)),t}mergeWith(e){return this.str+=e.str,!0}integrate(e,t){}delete(e){}gc(e){}write(e,t){e.writeString(t===0?this.str:this.str.slice(t))}getRef(){return 4}},Kc=n=>new ct(n.readString()),Zc=[$c,Ec,Tc,Ic,Dc,Uc,qc],Wc=0,Gc=1,Jc=2,Yc=3,Xc=4,Qc=5,ep=6,pt=class n{constructor(e){this.type=e}getLength(){return 1}getContent(){return[this.type]}isCountable(){return!0}copy(){return new n(this.type._copy())}splice(e){throw Ve()}mergeWith(e){return!1}integrate(e,t){this.type._integrate(e.doc,t)}delete(e){let t=this.type._start;for(;t!==null;)t.deleted?t.id.clock<(e.beforeState.get(t.id.client)||0)&&e._mergeStructs.push(t):t.delete(e),t=t.right;this.type._map.forEach(r=>{r.deleted?r.id.clock<(e.beforeState.get(r.id.client)||0)&&e._mergeStructs.push(r):r.delete(e)}),e.changed.delete(this.type)}gc(e){let t=this.type._start;for(;t!==null;)t.gc(e,!0),t=t.right;this.type._start=null,this.type._map.forEach(r=>{for(;r!==null;)r.gc(e,!0),r=r.left}),this.type._map=new Map}write(e,t){this.type._write(e)}getRef(){return 7}},tp=n=>new pt(Zc[n.readTypeRef()](n)),np=(n,e)=>{let t=e,r=0,i;do r>0&&(t=W(t.client,t.clock+r)),i=Pr(n,t),r=t.clock-i.id.clock,t=i.redone;while(t!==null&&i instanceof ie);return{item:i,diff:r}},_o=(n,e)=>{for(;n!==null&&n.keep!==e;)n.keep=e,n=n.parent._item},oi=(n,e,t)=>{let{client:r,clock:i}=e.id,o=new ie(W(r,i+t),e,W(r,i+t-1),e.right,e.rightOrigin,e.parent,e.parentSub,e.content.splice(t));return e.deleted&&o.markDeleted(),e.keep&&(o.keep=!0),e.redone!==null&&(o.redone=W(e.redone.client,e.redone.clock+t)),e.right=o,o.right!==null&&(o.right.left=o),n._mergeStructs.push(o),o.parentSub!==null&&o.right===null&&o.parent._map.set(o.parentSub,o),e.length=t,o},gs=(n,e)=>xn(n,t=>Gn(t.deletions,e)),Hs=(n,e,t,r,i,o)=>{let a=n.doc,s=a.store,l=a.clientID,f=e.redone;if(f!==null)return qe(n,f);let c=e.parent._item,p=null,h;if(c!==null&&c.deleted===!0){if(c.redone===null&&(!t.has(c)||Hs(n,c,t,r,i,o)===null))return null;for(;c.redone!==null;)c=qe(n,c.redone)}let u=c===null?e.parent:c.content.type;if(e.parentSub===null){for(p=e.left,h=e;p!==null;){let w=p;for(;w!==null&&w.parent._item!==c;)w=w.redone===null?null:qe(n,w.redone);if(w!==null&&w.parent._item===c){p=w;break}p=p.left}for(;h!==null;){let w=h;for(;w!==null&&w.parent._item!==c;)w=w.redone===null?null:qe(n,w.redone);if(w!==null&&w.parent._item===c){h=w;break}h=h.right}}else{if(h=null,e.right&&!i){for(p=e;p!==null&&p.right!==null&&(p.right.redone||Gn(r,p.right.id)||gs(o.undoStack,p.right.id)||gs(o.redoStack,p.right.id));)for(p=p.right;p.redone;)p=qe(n,p.redone);if(p&&p.right!==null)return null}else p=u._map.get(e.parentSub)||null;p!==null&&p.parent._item!==c&&(p=u._map.get(e.parentSub)||null)}let x=ye(s,l),A=W(l,x),b=new ie(A,p,p&&p.lastId,h,h&&h.id,u,e.parentSub,e.content.copy());return e.redone=A,_o(b,!0),b.integrate(n,0),b},ie=class n extends Kn{constructor(e,t,r,i,o,a,s,l){super(e,l.getLength()),this.origin=r,this.left=t,this.right=i,this.rightOrigin=o,this.parent=a,this.parentSub=s,this.redone=null,this.content=l,this.info=this.content.isCountable()?2:0}set marker(e){(this.info&8)>0!==e&&(this.info^=8)}get marker(){return(this.info&8)>0}get keep(){return(this.info&1)>0}set keep(e){this.keep!==e&&(this.info^=1)}get countable(){return(this.info&2)>0}get deleted(){return(this.info&4)>0}set deleted(e){this.deleted!==e&&(this.info^=4)}markDeleted(){this.info|=4}getMissing(e,t){if(this.origin&&this.origin.client!==this.id.client&&this.origin.clock>=ye(t,this.origin.client))return this.origin.client;if(this.rightOrigin&&this.rightOrigin.client!==this.id.client&&this.rightOrigin.clock>=ye(t,this.rightOrigin.client))return this.rightOrigin.client;if(this.parent&&this.parent.constructor===wt&&this.id.client!==this.parent.client&&this.parent.clock>=ye(t,this.parent.client))return this.parent.client;if(this.origin&&(this.left=as(e,t,this.origin),this.origin=this.left.lastId),this.rightOrigin&&(this.right=qe(e,this.rightOrigin),this.rightOrigin=this.right.id),this.left&&this.left.constructor===je||this.right&&this.right.constructor===je)this.parent=null;else if(!this.parent)this.left&&this.left.constructor===n?(this.parent=this.left.parent,this.parentSub=this.left.parentSub):this.right&&this.right.constructor===n&&(this.parent=this.right.parent,this.parentSub=this.right.parentSub);else if(this.parent.constructor===wt){let r=Pr(t,this.parent);r.constructor===je?this.parent=null:this.parent=r.content.type}return null}integrate(e,t){if(t>0&&(this.id.clock+=t,this.left=as(e,e.doc.store,W(this.id.client,this.id.clock-1)),this.origin=this.left.lastId,this.content=this.content.splice(t),this.length-=t),this.parent){if(!this.left&&(!this.right||this.right.left!==null)||this.left&&this.left.right!==this.right){let r=this.left,i;if(r!==null)i=r.right;else if(this.parentSub!==null)for(i=this.parent._map.get(this.parentSub)||null;i!==null&&i.left!==null;)i=i.left;else i=this.parent._start;let o=new Set,a=new Set;for(;i!==null&&i!==this.right;){if(a.add(i),o.add(i),Vr(this.origin,i.origin)){if(i.id.client<this.id.client)r=i,o.clear();else if(Vr(this.rightOrigin,i.rightOrigin))break}else if(i.origin!==null&&a.has(Pr(e.doc.store,i.origin)))o.has(Pr(e.doc.store,i.origin))||(r=i,o.clear());else break;i=i.right}this.left=r}if(this.left!==null){let r=this.left.right;this.right=r,this.left.right=this}else{let r;if(this.parentSub!==null)for(r=this.parent._map.get(this.parentSub)||null;r!==null&&r.left!==null;)r=r.left;else r=this.parent._start,this.parent._start=this;this.right=r}this.right!==null?this.right.left=this:this.parentSub!==null&&(this.parent._map.set(this.parentSub,this),this.left!==null&&this.left.delete(e)),this.parentSub===null&&this.countable&&!this.deleted&&(this.parent._length+=this.length),Ls(e.doc.store,this),this.content.integrate(e,this),ls(e,this.parent,this.parentSub),(this.parent._item!==null&&this.parent._item.deleted||this.parentSub!==null&&this.right!==null)&&this.delete(e)}else new je(this.id,this.length).integrate(e,0)}get next(){let e=this.right;for(;e!==null&&e.deleted;)e=e.right;return e}get prev(){let e=this.left;for(;e!==null&&e.deleted;)e=e.left;return e}get lastId(){return this.length===1?this.id:W(this.id.client,this.id.clock+this.length-1)}mergeWith(e){if(this.constructor===e.constructor&&Vr(e.origin,this.lastId)&&this.right===e&&Vr(this.rightOrigin,e.rightOrigin)&&this.id.client===e.id.client&&this.id.clock+this.length===e.id.clock&&this.deleted===e.deleted&&this.redone===null&&e.redone===null&&this.content.constructor===e.content.constructor&&this.content.mergeWith(e.content)){let t=this.parent._searchMarker;return t&&t.forEach(r=>{r.p===e&&(r.p=this,!this.deleted&&this.countable&&(r.index-=this.length))}),e.keep&&(this.keep=!0),this.right=e.right,this.right!==null&&(this.right.left=this),this.length+=e.length,!0}return!1}delete(e){if(!this.deleted){let t=this.parent;this.countable&&this.parentSub===null&&(t._length-=this.length),this.markDeleted(),Nn(e.deleteSet,this.id.client,this.id.clock,this.length),ls(e,t,this.parentSub),this.content.delete(e)}}gc(e,t){if(!this.deleted)throw Ue();this.content.gc(e),t?uc(e,this,new je(this.id,this.length)):this.content=new ii(this.length)}write(e,t){let r=t>0?W(this.id.client,this.id.clock+t-1):this.origin,i=this.rightOrigin,o=this.parentSub,a=this.content.getRef()&31|(r===null?0:128)|(i===null?0:64)|(o===null?0:32);if(e.writeInfo(a),r!==null&&e.writeLeftID(r),i!==null&&e.writeRightID(i),r===null&&i===null){let s=this.parent;if(s._item!==void 0){let l=s._item;if(l===null){let f=dc(s);e.writeParentInfo(!0),e.writeString(f)}else e.writeParentInfo(!1),e.writeLeftID(l.id)}else s.constructor===String?(e.writeParentInfo(!0),e.writeString(s)):s.constructor===wt?(e.writeParentInfo(!1),e.writeLeftID(s)):Ue();o!==null&&e.writeString(o)}this.content.write(e,t)}},Ks=(n,e)=>rp[e&31](n),rp=[()=>{Ue()},Oc,Fc,Nc,Kc,Vc,Rc,tp,Hc,Bc,()=>{Ue()}],ip=10,Ne=class extends Kn{get deleted(){return!0}delete(){}mergeWith(e){return this.constructor!==e.constructor?!1:(this.length+=e.length,!0)}integrate(e,t){Ue()}write(e,t){e.writeInfo(ip),R(e.restEncoder,this.length-t)}getMissing(e,t){return null}},Zs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:{},Ws="__ $YJS$ __";Zs[Ws]===!0&&console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438");Zs[Ws]=!0});var Gs,ci,Js,Ys,op,ap,Xs,Qs,sp,el,tl=Z(()=>{C();kn();Sn();Jn();Gs=0,ci=1,Js=2,Ys=(n,e)=>{R(n,Gs);let t=zs(e);me(n,t)},op=(n,e,t)=>{R(n,ci),me(n,vs(e,t))},ap=(n,e,t)=>op(e,t,we(n)),Xs=(n,e,t,r)=>{try{ws(e,we(n),t)}catch(i){r?.(i),console.error("Caught error while handling a Yjs update",i)}},Qs=(n,e)=>{R(n,Js),me(n,e)},sp=Xs,el=(n,e,t,r,i)=>{let o=F(n);switch(o){case Gs:ap(n,e,t);break;case ci:Xs(n,t,r,i);break;case Js:sp(n,t,r,i);break;default:throw new Error("Unknown message type")}return o}});var Mo,pi,To,nl,rl,il=Z(()=>{C();kn();Sn();vr();Ct();wi();Xt();Mo=3e4,pi=class extends ar{constructor(e){super(),this.doc=e,this.clientID=e.clientID,this.states=new Map,this.meta=new Map,this._checkInterval=setInterval(()=>{let t=st();this.getLocalState()!==null&&Mo/2<=t-this.meta.get(this.clientID).lastUpdated&&this.setLocalState(this.getLocalState());let r=[];this.meta.forEach((i,o)=>{o!==this.clientID&&Mo<=t-i.lastUpdated&&this.states.has(o)&&r.push(o)}),r.length>0&&To(this,r,"timeout")},_e(Mo/10)),e.on("destroy",()=>{this.destroy()}),this.setLocalState({})}destroy(){this.emit("destroy",[this]),this.setLocalState(null),super.destroy(),clearInterval(this._checkInterval)}getLocalState(){return this.states.get(this.clientID)||null}setLocalState(e){let t=this.clientID,r=this.meta.get(t),i=r===void 0?0:r.clock+1,o=this.states.get(t);e===null?this.states.delete(t):this.states.set(t,e),this.meta.set(t,{clock:i,lastUpdated:st()});let a=[],s=[],l=[],f=[];e===null?f.push(t):o==null?e!=null&&a.push(t):(s.push(t),mt(o,e)||l.push(t)),(a.length>0||l.length>0||f.length>0)&&this.emit("change",[{added:a,updated:l,removed:f},"local"]),this.emit("update",[{added:a,updated:s,removed:f},"local"])}setLocalStateField(e,t){let r=this.getLocalState();r!==null&&this.setLocalState({...r,[e]:t})}getStates(){return this.states}},To=(n,e,t)=>{let r=[];for(let i=0;i<e.length;i++){let o=e[i];if(n.states.has(o)){if(n.states.delete(o),o===n.clientID){let a=n.meta.get(o);n.meta.set(o,{clock:a.clock+1,lastUpdated:st()})}r.push(o)}}r.length>0&&(n.emit("change",[{added:[],updated:[],removed:r},t]),n.emit("update",[{added:[],updated:[],removed:r},t]))},nl=(n,e,t=n.states)=>{let r=e.length,i=Fe();R(i,r);for(let o=0;o<r;o++){let a=e[o],s=t.get(a)||null,l=n.meta.get(a).clock;R(i,a),R(i,l),ot(i,JSON.stringify(s))}return Ee(i)},rl=(n,e,t)=>{let r=We(e),i=st(),o=[],a=[],s=[],l=[],f=F(r);for(let c=0;c<f;c++){let p=F(r),h=F(r),u=JSON.parse(at(r)),x=n.meta.get(p),A=n.states.get(p),b=x===void 0?0:x.clock;(b<h||b===h&&u===null&&n.states.has(p))&&(u===null?p===n.clientID&&n.getLocalState()!=null?h++:n.states.delete(p):n.states.set(p,u),n.meta.set(p,{clock:h,lastUpdated:i}),x===void 0&&u!==null?o.push(p):x!==void 0&&u===null?l.push(p):u!==null&&(mt(u,A)||s.push(p),a.push(p)))}(o.length>0||s.length>0||l.length>0)&&n.emit("change",[{added:o,updated:s,removed:l},t]),(o.length>0||a.length>0||l.length>0)&&n.emit("update",[{added:o,updated:a,removed:l},t])}});function cl(n){let e=Yn(n.base).replace(/\/+$/,""),t=Yn(n.docId),r=ll[n.kind]||ll.text,i=Yn(n.task),o=Yn(n.quote).replace(/\s+/g," ");return o.length>dl&&(o=o.slice(0,dl-1)+"\u2026"),[...i?[i,""]:[],`Artefakt in CollabHub: \u201E${Yn(n.title)||"Ohne Titel"}\u201C (${r})`,`${e}/d/${t}`,...o?[`Es geht um diese Stelle: \u201E${o}\u201C`]:[],`Lies es mit dem CollabHub-Werkzeug read (id ${t}) und \xE4ndere es direkt dort, ich sehe deine \xC4nderungen live.${n.comment?" Der Auftrag steht dort als Kommentar: Antworte bitte auch mit dem Werkzeug comment.":""} Noch nicht verbunden? Anleitung: ${e}/einrichten.md`].join(`
`)}var ll,dl,Yn,pl=Z(()=>{C();ll={text:"Text",sheet:"Tabelle",slides:"Folien",app:"App",db:"Datenbank",einheit:"Lerneinheit",board:"Whiteboard",presenton:"Pr\xE4sentation"},dl=400,Yn=n=>String(n??"").replace(/\r\n?/g,`
`).trim()});function hp(n){let e=new Map;for(let t of n.toArray()){let r=t.get("anchor");r&&!t.get("resolved")&&e.set(r,(e.get(r)||0)+1)}return e}function Io(n,e,t={}){let{cfg:r,conn:i}=e,o=b=>n.querySelector(b),a=i.ydoc.getArray("comments"),s=o("#clist");e.quote=e.quote||"",e.anchor=e.anchor||null;let l=b=>b.anchor&&e.anchorLabel?e.anchorLabel(b.anchor,b.quote):b.quote,f=()=>t.onCount?.(a.toArray().filter(b=>!b.get("resolved")).length,e.zusatz?.()||0);e.zaehle=f,e.side=n;function c(){let b=a.toArray().map((w,y)=>({...w.toJSON(),i:y}));f(),!(t.isOpen&&!t.isOpen())&&(s.innerHTML=b.reverse().map(w=>`<div class="comment${w.resolved?" resolved":""}">
      <div class="row small"><span class="av${w.kind==="agent"?" agent":""}" style="--c:${zt(w.color)}">${w.kind==="agent"?"\u2726":zt(up(w.name))}</span><b>${zt(w.name)}</b><span class="muted">${pp(w.at)}</span></div>
      ${w.anchor&&e.anchorLabel?`<button type="button" class="quote small" data-anchor="${zt(w.anchor)}">${zt(e.anchorLabel(w.anchor,w.quote))}</button>`:w.quote?`<button type="button" class="quote small" data-find="${zt(w.quote)}">\u201E${zt(w.quote.slice(0,140))}\u201C</button>`:""}
      <div class="ctext">${zt(w.text)}</div>
      ${w.resolved?'<div class="muted small">erledigt</div>':`<div class="row"><button type="button" class="btn ghost small" data-resolve="${w.i}">Erledigt</button><button type="button" class="btn ghost small" data-ask="${w.i}" title="Diesen Kommentar als Auftrag an einen Agenten geben">\u2726 An Agent</button></div>`}
    </div>`).join("")||'<p class="muted small">Noch keine Kommentare.</p>')}e.openComments=()=>hp(a),a.observeDeep(()=>e.onComments?.()),a.observeDeep(c),e.refreshComments=c,i.provider.on?.("sync",c),s.addEventListener("click",b=>{let w=b.target.closest("[data-resolve]");if(w){a.get(Number(w.dataset.resolve))?.set("resolved",!0);return}let y=b.target.closest("[data-ask]");if(y){let E=a.get(Number(y.dataset.ask))?.toJSON();E&&x(E.text,l(E),y);return}let z=b.target.closest("[data-anchor]");if(z){e.revealAnchor?.(z.dataset.anchor);return}let _=b.target.closest("[data-find]");_&&e.reveal?.(_.dataset.find)});async function p(b,w,y="Kopiert \u2713 Beim Agenten einf\xFCgen"){let z=!1;try{await navigator.clipboard.writeText(b),z=!0}catch{}return z?(h(w,y),!0):(o("#aprompt").value=b,t.open?.("agent"),o("#aprompt").select(),!1)}function h(b,w){if(b){let y=b.querySelector("[data-label]")||b,z=b._was??(b._was=y.textContent);y.textContent=w,b.classList.add("on"),clearTimeout(b._t),b._t=setTimeout(()=>{y.textContent=z,b._was=void 0,b.classList.remove("on")},2500)}}e.copyText=async(b,w,y)=>{try{await navigator.clipboard.writeText(b),h(w,y)}catch{h(w,"Kopieren nicht m\xF6glich")}};let u=(b,w,y)=>cl({base:r.base||location.origin,docId:r.docId,kind:r.kind,title:r.title,task:b,quote:w,comment:y}),x=(b,w,y)=>p(u(b,w,!0),y,"Kopiert \u2713");e.askAgent=x,e.copyForAgent=p,e.promptFor=u,e.currentRef=()=>(e.anchor&&e.anchorLabel?e.anchorLabel(e.anchor,e.quote):e.quote)||"";function A(){let b=o("#cquote");b.hidden=!(e.quote||e.anchor),b.textContent=e.anchor&&e.anchorLabel?`Zu: ${e.anchorLabel(e.anchor,e.quote)}`:e.quote?`Zu: \u201E${e.quote.slice(0,140)}\u201C`:""}return e.refreshQuote=A,e.setQuote=(b,w=null)=>{e.quote=b||"",e.anchor=w,A()},o("#cform").onsubmit=b=>{b.preventDefault();let w=o("#ctext"),y=w.value.trim();if(!y)return;let z=r.me||{},_=new dt,E={id:Math.random().toString(16).slice(2),author:z.id||"",name:z.name||"Unbekannt",kind:"human",color:z.color||"#0e7a57",quote:e.quote,...e.anchor?{anchor:e.anchor}:{},text:y,at:Date.now(),resolved:!1};i.ydoc.transact(()=>{for(let[B,te]of Object.entries(E))_.set(B,te);a.push([_])}),w.value="",r.buzz&&fp.test(y)&&x(y,l(E)).then(B=>{let te=o("#cnote");B&&te&&(te.hidden=!1,te.textContent="Kommentar mit Link kopiert \u2713 Im Buzz-Kanal einf\xFCgen, damit der Agent ihn sieht.",clearTimeout(te._t),te._t=setTimeout(()=>{te.hidden=!0},6e3))}),e.setQuote(""),e.onCommented?.()},{render:c,updateQuote:A,copyForAgent:p,askAgent:x}}var zt,pp,up,fp,Do,Uo=Z(()=>{C();Jn();pl();zt=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),pp=n=>new Date(n).toLocaleString("de-DE",{dateStyle:"short",timeStyle:"short"}),up=n=>String(n||"?").split(/\s+/).map(e=>e[0]).join("").slice(0,2).toUpperCase(),fp=/(^|\s)@[\p{L}\p{N}_.-]{2,}/u,Do=()=>`<section data-p="comments" hidden>
    <div class="vs" data-vorschlaege hidden></div>
    <h3>Kommentare</h3>
    <form id="cform" class="stack"><div class="quote small muted" id="cquote" hidden></div>
      <textarea id="ctext" rows="3" placeholder="Kommentar schreiben" aria-label="Kommentar"></textarea>
      <button class="btn primary small">Kommentieren</button>
      <p class="notice ok small" id="cnote" role="status" hidden></p></form>
    <div id="clist" class="stack"></div>
  </section>
  <section data-p="agent" hidden>
    <h3>F\xFCr Agent kopieren</h3>
    <p class="muted small">Kopieren ging nicht automatisch. Der Text ist markiert: mit \u2318C bzw. Strg+C kopieren und bei deinem Agenten einf\xFCgen.</p>
    <label class="stack small" for="aprompt">Text f\xFCr den Agenten<textarea id="aprompt" rows="9" readonly></textarea></label>
  </section>`});var ul=Z(()=>{C()});var D,yf,kf,fl=Z(()=>{C();D=(n,e)=>`<polygon class="pf-${n}" points="${e}"/>`,yf={text:D("p1","14,8 40,8 52,20 52,58 14,58")+D("p2","14,58 52,58 52,36")+D("p3","14,8 14,58 24,48 24,18")+D("m2","40,8 40,20 52,20")+D("m3","40,8 52,20 46,14")+'<rect class="pf-ink" x="26" y="28" width="18" height="2.6" rx="1.3"/><rect class="pf-ink" x="26" y="35" width="14" height="2.6" rx="1.3"/><rect class="pf-ink" x="26" y="42" width="16" height="2.6" rx="1.3"/>',sheet:D("p1","10,12 54,12 54,54 10,54")+D("p2","10,54 54,54 54,30")+D("m1","14,16 30,16 14,30")+D("m2","30,16 30,30 14,30")+D("m3","34,16 50,16 34,30")+D("m1","50,16 50,30 34,30")+D("p3","14,34 30,34 14,50")+D("p2","30,34 30,50 14,50")+D("m2","34,34 50,34 34,50")+D("m4","50,34 50,50 34,50"),slides:D("p1","8,12 56,12 56,42 8,42")+D("p2","8,42 56,42 56,12")+D("m1","26,19 42,27 26,35")+D("m3","26,27 42,27 26,35")+D("p3","30,42 34,42 30,58 26,58")+D("p3","34,42 38,58 34,58 30,42")+D("m4","8,10 56,10 56,13 8,13"),presenton:D("p1","8,12 56,12 56,46 8,46")+D("p2","8,46 56,46 56,12")+D("m1","8,12 22,12 22,46 8,46")+D("m3","8,12 22,12 8,30")+'<rect class="pf-ink" x="27" y="18" width="20" height="3" rx="1.5"/><rect class="pf-ink" x="27" y="25" width="14" height="2.6" rx="1.3"/>'+D("m2","27,32 35,32 35,41 27,41")+D("m4","38,32 46,32 46,41 38,41")+D("m2","49,32 52,32 52,41 49,41")+D("p3","30,46 34,46 30,58 26,58")+D("p3","34,46 38,58 34,58 30,46"),app:D("m1","32,8 54,20 32,32 10,20")+D("m2","10,20 32,32 32,58 10,46")+D("m3","54,20 54,46 32,58 32,32")+D("m4","32,32 54,20 54,30")+D("p1","10,20 32,8 32,16")+'<circle class="pf-ink" cx="20" cy="38" r="2.4"/><circle class="pf-ink" cx="25" cy="41" r="2.4"/>',db:D("p1","8,10 30,10 30,54 8,54")+D("p2","8,54 30,54 30,30")+D("p1","34,10 56,10 56,40 34,40")+D("p2","34,40 56,40 56,24")+D("m1","11,14 27,14 27,22 11,22")+D("m3","11,26 27,26 27,34 11,34")+D("m2","37,14 53,14 53,22 37,22")+'<rect class="pf-ink" x="11" y="40" width="12" height="2.6" rx="1.3"/><rect class="pf-ink" x="37" y="28" width="12" height="2.6" rx="1.3"/>',einheit:D("p1","8,14 32,18 32,56 8,52")+D("p2","32,18 56,14 56,52 32,56")+D("m4","30,17 34,17 34,57 30,57")+'<rect class="pf-ink" x="12" y="24" width="15" height="2.6" rx="1.3"/><rect class="pf-ink" x="12" y="31" width="13" height="2.6" rx="1.3"/><rect class="pf-ink" x="12" y="38" width="15" height="2.6" rx="1.3"/>'+D("m1","38,24 51,22 51,34 38,36")+'<path class="pf-ink" d="M41 30 l3 3 l5 -7" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',board:D("p1","8,10 56,10 56,44 8,44")+D("p2","8,44 56,44 56,26")+D("p3","8,10 8,44 12,40 12,14")+D("m4","18,44 22,44 16,58 12,58")+D("m4","42,44 46,44 52,58 48,58")+D("m1","38,15 51,15 51,28 38,28")+D("m3","45,28 51,22 51,28")+'<rect class="pf-ink" x="15" y="19" width="14" height="2.6" rx="1.3"/><polygon class="pf-ink" points="29,16 34,20.3 29,24.6"/><rect class="pf-ink" x="15" y="28" width="18" height="2.6" rx="1.3"/><rect class="pf-ink" x="15" y="35" width="11" height="2.6" rx="1.3"/>',skill:D("p1","12,10 44,10 52,18 52,56 12,56")+D("p2","12,56 52,56 52,34")+D("p3","12,10 12,56 20,48 20,18")+D("m2","44,10 44,18 52,18")+D("m1","36,22 39,31 48,34 39,37 36,46 33,37 24,34 33,31")+D("m3","36,22 39,31 36,34 33,31")+D("m4","36,46 39,37 36,34 33,37")+'<rect class="pf-ink" x="24" y="49" width="20" height="2.6" rx="1.3"/>'},kf=D("p1","-40,16 42,-18 0,20")+D("p3","0,20 42,-18 8,38")+D("p2","0,20 8,38 -4,28")});var gp,hn,qo=Z(()=>{C();gp={userplus:'<circle cx="10" cy="8" r="3.8"/><path d="M3 20 C3 16.2 6.1 13.6 10 13.6 C12 13.6 13.8 14.3 15 15.4 M18.5 15.5 L18.5 21.5 M15.5 18.5 L21.5 18.5"/>',userminus:'<circle cx="10" cy="8" r="3.8"/><path d="M3 20 C3 16.2 6.1 13.6 10 13.6 C12 13.6 13.8 14.3 15 15.4 M15.5 18.5 L21.5 18.5"/>',shield:'<path d="M12 3.5 L19 6 L19 11.5 C19 16 16 19 12 20.5 C8 19 5 16 5 11.5 L5 6 Z"/>',logout:'<path d="M13.5 4.5 L5 4.5 L5 19.5 L13.5 19.5 M10 12 L20.5 12 M17 8.5 L20.5 12 L17 15.5"/>',melden:'<path d="M4 5 L20 5 L20 16.5 L11 16.5 L7 20 L7 16.5 L4 16.5 Z M12 8 L12 11"/><circle cx="12" cy="13.6" r="1" fill="currentColor" stroke="none"/>',warnung:'<path d="M12 4.5 L21 19.5 L3 19.5 Z M12 10 L12 14"/><circle cx="12" cy="16.7" r="1" fill="currentColor" stroke="none"/>',filter:'<path d="M4 5 L20 5 L14 12.5 L14 19 L10 17 L10 12.5 Z"/>',chart:'<path d="M4 20 L20 20 M7 16.5 L7 12 M12 16.5 L12 5 M17 16.5 L17 9"/>',pivot:'<path d="M4 4.5 L20 4.5 L20 19.5 L4 19.5 Z M4 9.5 L20 9.5 M9.5 4.5 L9.5 19.5 M13 14.5 L16.5 14.5"/>',scale:'<path d="M4 6.5 L20 6.5 M4 12 L15 12 M4 17.5 L10 17.5"/>',bedingt:'<path d="M4 4.5 L20 4.5 L20 19.5 L4 19.5 Z M4 9.5 L20 9.5 M4 14.5 L20 14.5"/><path d="M4 9.5 L20 9.5 L20 14.5 L4 14.5 Z" fill="currentColor" fill-opacity=".35"/>',select:'<path d="M4 7.5 L20 7.5 L20 16.5 L4 16.5 Z M13.5 10.8 L15.5 13 L17.5 10.8 M7 12 L10.5 12"/>',play:'<path d="M7.5 5 L18.5 12 L7.5 19 Z"/>',text:'<path d="M5 7.5 L5 5 L19 5 L19 7.5 M12 5 L12 19.5 M9 19.5 L15 19.5"/>',image:'<path d="M4 5 L20 5 L20 19 L4 19 Z M4 16.5 L9 11.5 L13 15.5 L15.5 13 L20 17"/><circle cx="15.5" cy="9" r="1.5"/>',shape:'<path d="M10.5 10.5 L20 10.5 L20 20 L10.5 20 Z M8 14.8 C5.7 14.2 4 12.1 4 9.6 C4 6.5 6.5 4 9.6 4 C12.1 4 14.2 5.7 14.8 8"/>',layout:'<path d="M4 5 L20 5 L20 19 L4 19 Z M4 9.5 L20 9.5 M10 9.5 L10 19"/>',eyeoff:'<path d="M9.5 6.2 C10.3 5.9 11.1 5.8 12 5.8 C16 5.8 19.4 8 21.5 12 C20.7 13.5 19.7 14.8 18.5 15.8 M15.2 17.6 C14.2 18 13.1 18.2 12 18.2 C8 18.2 4.6 16 2.5 12 C3.5 10.1 4.8 8.6 6.4 7.5 M4.5 4.5 L19.5 19.5"/>',minus:'<path d="M5 12 L19 12"/>',eye:'<path d="M2.5 12 C4.6 8 8 5.8 12 5.8 C16 5.8 19.4 8 21.5 12 C19.4 16 16 18.2 12 18.2 C8 18.2 4.6 16 2.5 12 Z"/><circle cx="12" cy="12" r="2.8"/>',plus:'<path d="M12 5 L12 19 M5 12 L19 12"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M20.5 20.5 L15.8 15.8"/>',folder:'<path d="M3.5 6.5 C3.5 5.7 4.2 5 5 5 L9.2 5 L11.2 7 L19 7 C19.8 7 20.5 7.7 20.5 8.5 L20.5 17.5 C20.5 18.3 19.8 19 19 19 L5 19 C4.2 19 3.5 18.3 3.5 17.5 Z"/>',file:'<path d="M6 3 L14 3 L19 8 L19 20 C19 20.6 18.6 21 18 21 L6 21 C5.4 21 5 20.6 5 20 L5 4 C5 3.4 5.4 3 6 3 Z M14 3 L14 8 L19 8 M8.5 13 L15.5 13 M8.5 16.5 L13.5 16.5"/>',sheet:'<path d="M5 4 L19 4 L19 20 L5 20 Z M5 9 L19 9 M5 14.5 L19 14.5 M10.5 9 L10.5 20"/>',chat:'<path d="M4.5 5.5 C4.5 4.7 5.2 4 6 4 L18 4 C18.8 4 19.5 4.7 19.5 5.5 L19.5 14.5 C19.5 15.3 18.8 16 18 16 L9.5 16 L5.5 20 L5.5 16 C5 16 4.5 15.4 4.5 14.8 Z"/>',sliders:'<path d="M4 7 L13 7 M19 7 L20 7 M4 17 L6 17 M12 17 L20 17"/><circle cx="16" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',chev:'<path d="M6.5 9.5 L12 15 L17.5 9.5"/>',folderplus:'<path d="M3.5 6.5 C3.5 5.7 4.2 5 5 5 L9.2 5 L11.2 7 L19 7 C19.8 7 20.5 7.7 20.5 8.5 L20.5 17.5 C20.5 18.3 19.8 19 19 19 L5 19 C4.2 19 3.5 18.3 3.5 17.5 Z M12 10.2 L12 15.8 M9.2 13 L14.8 13"/>',formel:'<path d="M4 13.5 L6.5 13.5 L9.5 19 L13 5 L20 5 M13.5 11 L19.5 18 M19.5 11 L13.5 18"/>',diagramm:'<path d="M4 4.5 L10 4.5 L10 9.5 L4 9.5 Z M14 14.5 L20 14.5 L20 19.5 L14 19.5 Z M7 9.5 L7 17 L14 17 M10 7 L17 7 L17 14.5"/>',fussnote:'<path d="M4 8 L13 8 M4 13 L14 13 M4 18 L18 18 M17 4.5 L18.8 3.5 L18.8 10"/>',chevr:'<path d="M9.5 6.5 L15 12 L9.5 17.5"/>',copy:'<path d="M9 9 L19 9 C19.6 9 20 9.4 20 10 L20 19 C20 19.6 19.6 20 19 20 L10 20 C9.4 20 9 19.6 9 19 Z M5.5 15 L5 15 C4.4 15 4 14.6 4 14 L4 5 C4 4.4 4.4 4 5 4 L14 4 C14.6 4 15 4.4 15 5 L15 5.5"/>',sparkle:'<path d="M11 4 L12.6 9.4 L18 11 L12.6 12.6 L11 18 L9.4 12.6 L4 11 L9.4 9.4 Z M18.5 3 L18.5 7 M16.5 5 L20.5 5 M18 17 L18 20 M16.5 18.5 L19.5 18.5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12 L20.5 12 M12 3.5 C14.3 5.8 15.5 8.8 15.5 12 C15.5 15.2 14.3 18.2 12 20.5 C9.7 18.2 8.5 15.2 8.5 12 C8.5 8.8 9.7 5.8 12 3.5"/>',x:'<path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5"/>',history:'<path d="M4 12 C4 16.4 7.6 20 12 20 C16.4 20 20 16.4 20 12 C20 7.6 16.4 4 12 4 C9.2 4 6.8 5.4 5.4 7.6 M5 3.4 L5 7.8 L9.4 7.8 M12 8 L12 12 L14.8 13.8"/>',download:'<path d="M12 4 L12 15 M7 10.5 L12 15.5 L17 10.5 M5 19.5 L19 19.5"/>',share:'<path d="M12 15 L12 4 M7.5 8 L12 3.5 L16.5 8 M6 12 L5 12 L5 20 L19 20 L19 12 L18 12"/>',more:'<circle cx="6" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.6" fill="currentColor" stroke="none"/>',pen:'<path d="M4 20 L4.8 16.2 L15.8 5.2 C16.6 4.4 17.8 4.4 18.6 5.2 C19.4 6 19.4 7.2 18.6 8 L7.6 19 Z M14 7 L17 10"/>',book:'<path d="M3.5 5.5 C5.8 4.5 9 4.5 12 6.5 C15 4.5 18.2 4.5 20.5 5.5 L20.5 19 C18.2 18 15 18 12 20 C9 18 5.8 18 3.5 19 Z M12 6.5 L12 20"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5 C4.5 16.4 7.9 13.5 12 13.5 C16.1 13.5 19.5 16.4 19.5 20.5"/>',vorschlag:'<path d="M4 18 L4.8 14.2 L14.8 4.2 C15.6 3.4 16.8 3.4 17.6 4.2 C18.4 5 18.4 6.2 17.6 7 L7.6 17 Z M13 6 L16 9 M12.5 19.5 L19.5 19.5"/>',check:'<path d="M5 12.5 L10 17.5 L19 7"/>',lock:'<path d="M5.5 11 L18.5 11 L18.5 20.5 L5.5 20.5 Z M8.5 11 L8.5 7.5 C8.5 5.6 10.1 4 12 4 C13.9 4 15.5 5.6 15.5 7.5 L15.5 11"/>',help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6 C9.6 8.2 10.7 7.2 12.1 7.2 C13.5 7.2 14.5 8.2 14.5 9.5 C14.5 11.4 12 11.6 12 13.6"/><circle cx="12" cy="16.6" r="1.1" fill="currentColor" stroke="none"/>',home:'<path d="M4 11 L12 4 L20 11 L20 20 L14.5 20 L14.5 14.5 L9.5 14.5 L9.5 20 L4 20 Z"/>',users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.8 19.5 C2.8 16 5.5 14 9 14 C12.5 14 15.2 16 15.2 19.5 M15.5 5.3 C17.2 5.6 18.4 6.9 18.4 8.6 C18.4 10.2 17.3 11.5 15.8 11.9 M17.6 14.4 C19.8 15.1 21.2 16.9 21.2 19.5"/>',kanban:'<path d="M4 4.5 L9 4.5 L9 19.5 L4 19.5 Z M9 4.5 L14.7 4.5 L14.7 14 L9 14 Z M14.7 4.5 L20 4.5 L20 17 L14.7 17 Z"/>',slides:'<path d="M3.5 4.5 L20.5 4.5 L20.5 15.5 L3.5 15.5 Z M12 15.5 L12 18 M8 20.5 L12 18 L16 20.5"/>',deck:'<path d="M3.5 8 L17 8 L17 19 L3.5 19 Z M7 5 L20.5 5 L20.5 16"/>',board:'<path d="M4 20 L4.8 16.2 L15.8 5.2 C16.6 4.4 17.8 4.4 18.6 5.2 C19.4 6 19.4 7.2 18.6 8 L7.6 19 Z M13 20 L20.5 20"/>',app:'<path d="M4 5 L20 5 L20 19 L4 19 Z M4 9.5 L20 9.5"/><circle cx="6.8" cy="7.3" r="0.9" fill="currentColor" stroke="none"/><circle cx="9.6" cy="7.3" r="0.9" fill="currentColor" stroke="none"/>',pin:'<path d="M9 4 L15 4 L14.4 10 L17.5 13.5 L6.5 13.5 L9.6 10 Z M12 13.5 L12 20.5"/>',olist:'<path d="M10 6.5 L20 6.5 M10 12 L20 12 M10 17.5 L20 17.5 M4 5 L5.5 4.2 L5.5 8.6 M3.8 13.4 C4 12.4 6.6 12.3 6.6 13.8 C6.6 14.8 4.6 15.8 3.9 17.3 L6.8 17.3"/>',task:'<path d="M5 4.5 L19 4.5 L19 19.5 L5 19.5 Z M8.5 12 L11 14.5 L15.5 9.5"/>',h1:'<path d="M4 5.5 L4 18.5 M12.5 5.5 L12.5 18.5 M4 12 L12.5 12 M16.5 11.8 L19 10.2 L19 18.5"/>',h2:'<path d="M4 5.5 L4 18.5 M12.5 5.5 L12.5 18.5 M4 12 L12.5 12 M16 12.2 C16.3 10 20.6 9.8 20.6 12.5 C20.6 14.5 17 16 16 18.5 L20.8 18.5"/>',strike:'<path d="M4 12 L20 12 M16.5 7.5 C15.8 5.8 14.2 5 12 5 C9.4 5 7.6 6.2 7.6 8.3 C7.6 9.8 8.6 10.8 10.2 11.4 M7 16.2 C7.8 18.1 9.6 19 12 19 C14.8 19 16.6 17.8 16.6 15.6 C16.6 14.6 16.2 13.8 15.4 13.2"/>',code:'<path d="M8.5 7 L3.5 12 L8.5 17 M15.5 7 L20.5 12 L15.5 17"/>',quote:'<path d="M4.5 5 L4.5 19 M9.5 7 L20 7 M9.5 12 L20 12 M9.5 17 L16 17"/>',list:'<path d="M8.5 6.5 L20 6.5 M8.5 12 L20 12 M8.5 17.5 L20 17.5"/><circle cx="4.8" cy="6.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.8" cy="17.5" r="1.1" fill="currentColor" stroke="none"/>',grid:'<path d="M4 4 L10.5 4 L10.5 10.5 L4 10.5 Z M13.5 4 L20 4 L20 10.5 L13.5 10.5 Z M4 13.5 L10.5 13.5 L10.5 20 L4 20 Z M13.5 13.5 L20 13.5 L20 20 L13.5 20 Z"/>',drag:'<circle cx="9" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.4" fill="currentColor" stroke="none"/>',back:'<path d="M19 12 L5.5 12 M11.5 6 L5.5 12 L11.5 18"/>',trash:'<path d="M4.5 7 L19.5 7 M9 7 L9 4.5 L15 4.5 L15 7 M6.5 7 L7.3 20 L16.7 20 L17.5 7"/>',import:'<path d="M12 15.5 L12 4.5 M7 9 L12 4 L17 9 M5 19.5 L19 19.5"/>',link:'<path d="M10 14 C11.5 15.5 13.5 15.5 15 14 L18.8 10.2 C20.3 8.7 20.3 6.7 18.8 5.2 C17.3 3.7 15.3 3.7 13.8 5.2 L12 7 M14 10 C12.5 8.5 10.5 8.5 9 10 L5.2 13.8 C3.7 15.3 3.7 17.3 5.2 18.8 C6.7 20.3 8.7 20.3 10.2 18.8 L12 17"/>',undo:'<path d="M9 14.5 L4.5 10 L9 5.5 M4.5 10 L14.5 10 C17.8 10 20.5 12.7 20.5 16 C20.5 18.2 19.3 19.5 18 20"/>',redo:'<path d="M15 14.5 L19.5 10 L15 5.5 M19.5 10 L9.5 10 C6.2 10 3.5 12.7 3.5 16 C3.5 18.2 4.7 19.5 6 20"/>',bold:'<path d="M7.5 5 L13 5 C15 5 16.3 6.3 16.3 8.2 C16.3 10.2 15 11.5 13 11.5 L7.5 11.5 Z M7.5 11.5 L14 11.5 C16.2 11.5 17.5 13 17.5 15.2 C17.5 17.5 16.2 19 14 19 L7.5 19 Z"/>',ital:'<path d="M10 5 L17 5 M7 19 L14 19 M14 5 L10 19"/>',frame:'<path d="M4 8 L4 4 L8 4 M16 4 L20 4 L20 8 M20 16 L20 20 L16 20 M8 20 L4 20 L4 16"/><circle cx="12" cy="12" r="3"/>',arrow:'<path d="M5 19 L19 5 M10 5 L19 5 L19 14"/>',cloud:'<path d="M7 18.5 L17 18.5 C19.2 18.5 21 16.7 21 14.5 C21 12.3 19.3 10.6 17.2 10.5 C16.8 7.5 14.4 5.5 11.5 5.5 C8.6 5.5 6.3 7.7 6 10.5 C4.3 10.9 3 12.5 3 14.4 C3 16.7 4.8 18.5 7 18.5 Z"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11 L12 16.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>',phones:'<path d="M4.5 15 L4.5 12 C4.5 7.9 7.9 4.5 12 4.5 C16.1 4.5 19.5 7.9 19.5 12 L19.5 15 M4.5 14 L8 14 L8 20 L4.5 20 Z M16 14 L19.5 14 L19.5 20 L16 20 Z"/>',refresh:'<path d="M20 12 C20 16.4 16.4 20 12 20 C7.6 20 4 16.4 4 12 C4 7.6 7.6 4 12 4 C14.6 4 16.9 5.2 18.4 7.2 M18.8 3.2 L18.8 7.6 L14.4 7.6"/>'},hn=(n,e=20)=>`<svg class="ic" viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${gp[n]||""}</svg>`});var hl=Z(()=>{C()});function mp(n,e){let t=new URL(n.base+e);return n.token&&t.searchParams.set("t",n.token),t}function jo(n,e,t={}){return fetch(mp(n,e),{credentials:n.token?"omit":"same-origin",...t})}function No(n,e){let t=new Map;for(let[r,i]of n.getStates()){if(!i.user)continue;let o=i.user.name+(i.user.kind||"");t.has(o)?i.focus&&!t.get(o).focus&&(t.get(o).focus=i.focus):t.set(o,{...i.user,self:r===e,focus:i.focus,clientId:r})}return[...t.values()]}var q,fi,Oo=Z(()=>{C();ul();fl();qo();Uo();hl();q=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),fi={text:{label:"Text",icon:"\xB6"},sheet:{label:"Tabelle",icon:"\u25A6"},slides:{label:"Folien",icon:"\u25AD"},app:{label:"App",icon:"\u29C9"},db:{label:"Datenbank",icon:"\u2637"},einheit:{label:"Lerneinheit",icon:"\u270E"},board:{label:"Whiteboard",icon:"\u2710"},presenton:{label:"Pr\xE4sentation",icon:"\u25E9"},skill:{label:"Skill",icon:"\u2727"}}});C();C();C();function Cl(n,e){if(typeof document>"u")return;let t=document.getElementById(n);t||(t=document.createElement("style"),t.id=n,document.head.appendChild(t)),t.textContent!==e&&(t.textContent=e)}function Ko(n){let e=n.react,t=e.createElement,r=n.reflect?.get?.("ui"),i=g=>r?.Button?t(r.Button,g):t("button",{type:g.type??"button",disabled:g.disabled||g.loading,onClick:g.onClick,title:g.title,"aria-label":g["aria-label"]},g.children),o=g=>r?.Input?t(r.Input,g):t("input",{value:g.value,placeholder:g.placeholder,maxLength:g.maxLength,onChange:S=>g.onValueChange?.(S.target.value),"aria-label":g["aria-label"]}),a=({label:g,children:S})=>r?.Field?t(r.Field,{label:g},S):t("label",{style:{display:"grid",gap:"4px"}},g,S),s={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},l={color:"var(--text-secondary, inherit)"};async function f(){let g=n.relay.snapshot()?.session,S=g?.channels;if(!S?.list||!S.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");S.ensureList();let M=S.list();for(let T=0;T<50&&M.status!=="ready"&&M.status!=="error";T++)await new Promise(ae=>setTimeout(ae,100)),M=S.list();let N=M.channels??[],U=new Map;for(let T of N){if(T.archived||T.huddle||T.pending||T.metadataPending||T.channelType==="system"||T.viewerMembership&&!T.viewerMembership.joined||T.readOnly)continue;let ae=U.get(T.id);(!ae||(T.lastActivityAt??0)>(ae.lastActivityAt??0))&&U.set(T.id,T)}let V=[...U.values()],Y=[...new Set(V.flatMap(T=>T.channelType==="dm"?T.participants??[]:[]))];if(Y.length&&g.profiles?.ensure)try{await g.profiles.ensure(Y)}catch{}let Q=g.profiles?.snapshot?.()??new Map,ee=T=>Q.get(T)?.name||T.slice(0,8),pe=new Map(N.map(T=>[T.id,T.name])),Ae=V.map(T=>{let ae=T.channelType==="dm";return{id:T.id,dm:ae,name:ae?T.participants?.length?T.participants.map(ee).join(", "):"Notizen an mich":T.name,type:T.channelType??"stream",private:!!(T.private||T.visibility==="private"),members:T.members?.length,last:T.lastActivityAt??T.updatedAt??T.createdAt??0,parent:T.parentChannelId?pe.get(T.parentChannelId):void 0}}),he=new Map,oe=T=>c(T)+"\0"+T.type;for(let T of Ae)he.set(oe(T),(he.get(oe(T))??0)+1);for(let T of Ae)T.twin=he.get(oe(T))>1;return Ae.sort((T,ae)=>T.dm-ae.dm||T.name.localeCompare(ae.name,"de"))}let c=g=>g?(g.dm||g.special?"":"#")+g.name:"",p={stream:"Kanal",forum:"Forum",dm:"Direktnachricht",solo:"Solo-Chat"};function h(g){if(!g)return"";let S=Math.floor((Date.now()/1e3-g)/86400);return S<1?"heute aktiv":S<2?"gestern aktiv":S<30?`vor ${S} Tagen aktiv`:"aktiv "+new Date(g*1e3).toLocaleDateString("de-DE")}let u=g=>g.special?g.hint??"":[p[g.type]??g.type,g.private&&!g.dm?"privat":"",g.parent?"in #"+g.parent:"",g.members&&!g.dm?`${g.members} Mitglieder`:"",h(g.last),g.twin?"ID "+g.id.slice(0,8):""].filter(Boolean).join(" \xB7 "),x={recent:"Zuletzt aktiv",name:"Name A\u2013Z"};function A({channels:g,value:S,onChange:M,onChoose:N}){let[U,V]=e.useState(""),[Y,Q]=e.useState("recent"),[ee,pe]=e.useState(0),Ae=U.toLowerCase().split(/\s+/).filter(Boolean),he=g.filter(O=>Ae.every(J=>(O.name+" "+u(O)).toLowerCase().includes(J))).sort(Y==="recent"?(O,J)=>J.last-O.last||O.name.localeCompare(J.name,"de"):(O,J)=>O.dm-J.dm||O.name.localeCompare(J.name,"de")).sort((O,J)=>!!J.special-!!O.special);e.useEffect(()=>{pe(0)},[U,Y]);let oe=O=>{M(O.id),N?.(O)},T=O=>{O.key==="ArrowDown"?(O.preventDefault(),pe(J=>Math.min(J+1,he.length-1))):O.key==="ArrowUp"?(O.preventDefault(),pe(J=>Math.max(J-1,0))):O.key==="Enter"&&he[ee]&&(O.preventDefault(),oe(he[ee]))},ae=(O,J)=>t("button",{key:O.id,type:"button",role:"option","aria-selected":O.id===S,onClick:()=>oe(O),onMouseEnter:()=>pe(J),className:"uds-option","data-active":J===ee||void 0},t("span",{className:"text-body-sm",style:{fontWeight:O.id===S?600:500}},c(O)+(O.id===S?"  \u2713":"")),t("span",{className:"text-caption text-subtle"},u(O)));return t("div",{style:{display:"grid",gap:"var(--space-3, 12px)"},onKeyDown:T},t("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"}},t("div",{style:{flex:1}},t(B,{value:U,onValueChange:V,placeholder:"Kanal suchen",label:"Kanal suchen"})),r?.Menu?t(r.Menu,{label:x[Y],align:"end",items:Object.entries(x).map(([O,J])=>({label:J,onSelect:()=>Q(O)}))}):t("select",{value:Y,onChange:O=>Q(O.target.value),"aria-label":"Sortierung"},...Object.entries(x).map(([O,J])=>t("option",{key:O,value:O},J)))),t("div",{role:"listbox","aria-label":"Kan\xE4le",className:"uds-options"},...he.map(ae),he.length?null:t("p",{className:"text-body-sm text-subtle",style:{margin:"var(--space-2, 8px)"}},"Kein Kanal passt zur Suche.")),t("span",{className:"text-caption text-subtle"},`${he.filter(O=>!O.special).length} von ${g.filter(O=>!O.special).length} Kan\xE4len`))}function b({channels:g,value:S,onChange:M,size:N="md"}){let[U,V]=e.useState(!1),Y=g.find(ee=>ee.id===S),Q=t(i,{variant:"subtle",size:N,disabled:!g.length,onClick:()=>V(!0),"aria-label":"Kanal w\xE4hlen",title:"Kanal w\xE4hlen"},Y?c(Y):"Kanal w\xE4hlen \u2026");return r?.Dialog?t(e.Fragment,null,Q,t(r.Dialog,{open:U,onOpenChange:V,title:"Kanal w\xE4hlen",description:"Nur Kan\xE4le, in denen du Mitglied bist. Archivierte erscheinen nicht.",dismissOnOutsideClick:!0},U?t(A,{channels:g,value:S,onChange:M,onChoose:()=>V(!1)}):null)):t("select",{value:S??"",onChange:ee=>M(ee.target.value),"aria-label":"Kanal"},t("option",{value:""},"Kanal w\xE4hlen \u2026"),...g.map(ee=>t("option",{key:ee.id,value:ee.id},c(ee)+(ee.twin?" ("+u(ee)+")":""))))}Cl("uds-kit-css",`
.uds-page{display:flex;flex-direction:column;height:100%;min-height:0}
.uds-page[data-full]{position:fixed;inset:0;z-index:2147483000;border-radius:0;background:var(--surface-panel);color:var(--text-standard)}
.uds-body{flex:1;min-height:0;overflow:auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4)}
.uds-fill{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
.uds-header-status{color:var(--text-metadata);white-space:nowrap;padding-inline:var(--space-2)}
.uds-icon{display:inline-block;flex:0 0 auto;background:currentColor;-webkit-mask:var(--uds-icon) center/contain no-repeat;mask:var(--uds-icon) center/contain no-repeat}
.uds-search{box-sizing:border-box;display:flex;width:100%;min-height:var(--size-control);align-items:center;gap:var(--space-row-gap);border:1px solid var(--border-prominent);border-radius:var(--radius-pill);padding:0 var(--space-control-inset);background:var(--surface-panel);color:var(--text-metadata);font-size:var(--text-body-sm);line-height:var(--text-body-sm--line-height)}
.uds-search:has(.uds-search-actions){padding-inline-end:var(--space-1)}
.uds-search>svg{flex-shrink:0}
.uds-search input{flex:1;width:0;min-width:0;margin:0;padding:0;border:0;outline:none;box-shadow:none;background:transparent;color:var(--text-standard);font:inherit;appearance:none}
.uds-search input::placeholder{color:var(--text-metadata);opacity:1}
.uds-search input::-webkit-search-cancel-button{display:none}
.uds-search-actions{display:flex;align-items:center;gap:var(--space-1)}
.uds-grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(8rem,(100% - var(--space-4)) / 2,11rem)),1fr));gap:var(--space-4)}
.uds-tile{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-1);border-radius:var(--radius-row);color:var(--text-standard);text-align:start;width:100%}
.uds-thumb,.uds-new{display:block;width:100%;aspect-ratio:8/5;overflow:hidden;border-radius:var(--radius-row);background:var(--affordance-subtle)}
.uds-thumb{margin-block-end:var(--space-1)}
.uds-new{display:grid;place-content:center;color:var(--text-standard)}
.uds-tile:is(:hover,:focus-visible) .uds-thumb,.uds-tile:is(:hover,:focus-visible).uds-new{background:var(--affordance-subtle-hover)}
.uds-tile:focus-visible{outline:2px solid var(--text-standard);outline-offset:2px}
.uds-paper{fill:var(--surface-preview-paper);filter:drop-shadow(var(--shadow-xs))}
.uds-thumb-text{display:grid;row-gap:var(--space-1);justify-items:start;color:var(--text-metadata);overflow-wrap:anywhere}
.uds-tile-title{overflow-wrap:anywhere}
.uds-meta{display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-1);min-width:0}
.uds-options{display:grid;gap:2px;max-height:min(52vh,420px);overflow-y:auto;margin:0 calc(-1 * var(--space-2));padding:0 var(--space-2)}
[role=dialog] form .uds-options{max-height:min(34vh,300px)}
.uds-option{all:unset;box-sizing:border-box;cursor:pointer;display:grid;gap:1px;width:100%;padding:var(--space-2) var(--space-3);border-radius:var(--radius-row);color:var(--text-standard)}
.uds-option[data-active]{background:var(--affordance-subtle-hover)}
.uds-error{margin:0;color:var(--text-danger)}
.uds-body.uds-body>*{flex-shrink:0;width:min(100%,52rem);margin-inline:auto}
.uds-body.uds-body[data-wide]>*{width:100%}
.uds-body.uds-body>p{margin-block:0}
.uds-tile.uds-new{grid-template-columns:auto}
`);let y={refresh:["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4","M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],back:["M15 6l-6 6l6 6"],plus:["M12 5l0 14","M5 12l14 0"],search:["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0","M21 21l-6 -6"],x:["M18 6l-12 12","M6 6l12 12"],maximize:["M4 8v-2a2 2 0 0 1 2 -2h2","M4 16v2a2 2 0 0 0 2 2h2","M16 4h2a2 2 0 0 1 2 2v2","M16 20h2a2 2 0 0 0 2 -2v-2"],minimize:["M15 19v-2a2 2 0 0 1 2 -2h2","M15 5v2a2 2 0 0 0 2 2h2","M5 15h2a2 2 0 0 1 2 2v2","M5 9h2a2 2 0 0 0 2 -2v-2"],calendar:["M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z","M16 3v4","M8 3v4","M4 11h16","M8 15h2v2h-2z"],columns:["M9 4v16","M15 4v16","M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"]},z=({name:g,size:S=16})=>t("svg",{width:S,height:S,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},...(y[g]??[]).map((M,N)=>t("path",{key:N,d:M}))),_=({src:g,size:S=16})=>t("span",{className:"uds-icon","aria-hidden":"true",style:{width:S,height:S,"--uds-icon":`url("${g}")`}});function E({icon:g,label:S,onClick:M,disabled:N,busy:U,pressed:V}){return t("button",{type:"button","data-buzz-ui":"",className:"buzz-button","data-variant":"ghost","data-size":"sm","data-icon-variant":"ghost","data-icon-size":"sm","data-icon-shape":"control","aria-label":S,title:S,onClick:M,disabled:N||U,"aria-busy":U||void 0,"aria-pressed":V},t("span",{className:"buzz-button-label"},typeof g=="string"?t(z,{name:g}):g))}function B({value:g,onValueChange:S,placeholder:M="Suchen",label:N="Suchen",trailing:U}){let V=e.useRef(null);return t("div",{className:"search-field uds-search","data-buzz-ui":"","data-variant":"capsule"},t(z,{name:"search"}),t("input",{ref:V,type:"search",value:g,placeholder:M,"aria-label":N,autoCorrect:"off",autoCapitalize:"none",spellCheck:!1,onChange:Y=>S(Y.target.value)}),g||U?t("span",{className:"search-field-actions uds-search-actions"},g?t(E,{icon:"x",label:N+" leeren",onClick:()=>{S(""),V.current?.focus()}}):null,U??null):null)}let te=({children:g,title:S,tone:M})=>t("span",{className:"buzz-badge","data-buzz-ui":"","data-tone":M,title:S},g),de=({count:g,label:S})=>t("span",{className:"buzz-count-badge","data-buzz-ui":"","aria-label":S},String(g));function P({icon:g,title:S,description:M,action:N,frame:U="none"}){return t("div",{"data-buzz-ui":"",className:"buzz-empty-state","data-frame":U==="none"?"none":void 0},t("div",{className:"buzz-empty-state-content"},g?t("span",{className:"buzz-empty-state-icon","aria-hidden":"true"},typeof g=="string"&&g.startsWith("data:")?t(_,{src:g,size:32}):g):null,t("div",{className:"buzz-empty-state-copy"},t("h3",{className:"buzz-empty-state-title"},S),M?t("p",{className:"buzz-empty-state-description"},M):null),N?t("div",{className:"buzz-empty-state-action"},N):null))}let X=e.forwardRef(function({label:S,full:M,children:N},U){return t("section",{ref:U,"aria-label":S,"data-buzz-surface":"","data-shape":"panel",className:"panel uds-page","data-full":M||void 0},N)}),ce=e.forwardRef(function({label:S,full:M,children:N},U){return t("div",{ref:U,"aria-label":S,className:"uds-page","data-full":M||void 0},N)});function fe({title:g,icon:S,onBack:M,backLabel:N="Zur\xFCck",status:U,actions:V}){return t("header",{"data-buzz-ui":"",className:"panel-header","data-variant":"default"},M?t(E,{icon:"back",label:N,onClick:M}):null,t("div",{className:"panel-header-title"},t("div",{className:"panel-header-label",style:M?{paddingInlineStart:0}:void 0},S?t("span",{className:"panel-header-label-icon","aria-hidden":"true"},typeof S=="string"&&S.startsWith("data:")?t(_,{src:S}):S):null,t("h2",{title:typeof g=="string"?g:void 0},g))),U||V?t("div",{className:"panel-header-actions"},U?t("span",{className:"uds-header-status text-caption",role:"status"},U):null,V??null):null)}function ut({wide:g,children:S}){return t("div",{className:"uds-body","data-wide":g||void 0},S)}function Pe(g,S){let[M,N]=e.useState(!1);e.useEffect(()=>{if(!M)return;let Q=pe=>{pe.key==="Escape"&&!document.fullscreenElement&&!S.current?.contains(pe.target)&&N(!1)},ee=()=>{document.fullscreenElement||N(!1)};return document.addEventListener("keydown",Q),document.addEventListener("fullscreenchange",ee),()=>{document.removeEventListener("keydown",Q),document.removeEventListener("fullscreenchange",ee)}},[M]);let U=()=>{if(M){N(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}N(!0),g.current?.requestFullscreen?.().catch(()=>{})},V=M?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-panel, Canvas)",color:"var(--text-standard, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:0},Y=t(E,{icon:M?"minimize":"maximize",label:M?"Vollbild beenden (Esc)":"Vollbild",onClick:U});return{full:M,style:V,button:Y,toggle:U}}let Ge=g=>{let S=new Date(g*1e3);return S.toDateString()===new Date().toDateString()?S.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}):S.toLocaleDateString("de-DE",{day:"numeric",month:"short",year:S.getFullYear()===new Date().getFullYear()?void 0:"numeric"})};function Ut({title:g,meta:S,icon:M,onOpen:N,thumb:U}){return t("li",null,t("button",{type:"button",className:"uds-tile","aria-label":g,"aria-description":S,onClick:N},U?t("span",{className:"uds-thumb","aria-hidden":"true"},U):t("svg",{className:"uds-thumb",viewBox:"0 0 240 150","aria-hidden":"true"},t("path",{className:"uds-paper",d:"M22 149V48a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v101Z"}),t("foreignObject",{x:40,y:50,width:160,height:99,overflow:"hidden"},t("div",{className:"uds-thumb-text"},M?t(_,{src:M,size:20}):null,t("div",{className:"line-clamp-2 text-caption",dir:"auto"},g)))),t("span",{className:"uds-tile-title line-clamp-2 text-card-title",dir:"auto",title:g},g),t("span",{className:"uds-meta text-caption text-subtle"},S)))}function $(g){return function(){let[M,N]=e.useState([]),[U,V]=e.useState([]),[Y,Q]=e.useState(null),[ee,pe]=e.useState(""),[Ae,he]=e.useState(!0),[oe,T]=e.useState(""),[ae,O]=e.useState(!1),J=e.useCallback(async()=>{pe(""),he(!0);try{let K=await f();N(K),V(await g.list(K.map(ze=>ze.id)))}catch(K){pe(String(K?.message??K))}finally{he(!1)}},[]);if(e.useEffect(()=>{J()},[J]),Y)return t(g.Open,{...Y,icon:g.icon,onBack:()=>{Q(null),J()}});let De=K=>M.find(ze=>ze.id===K),Je=oe.toLowerCase().split(/\s+/).filter(Boolean),ue=U.filter(K=>Je.every(ze=>(K.title+" "+c(De(K.channel))).toLowerCase().includes(ze))).sort((K,ze)=>ze.updatedAt-K.updatedAt);return t(X,{label:g.title},t(fe,{title:g.title,icon:g.icon,actions:t(E,{icon:"refresh",label:"Aktualisieren",onClick:J,busy:Ae})}),t(ut,null,t(B,{value:oe,onValueChange:T,label:g.title+" durchsuchen",placeholder:"Suchen"}),ee?t("div",{style:{display:"flex",gap:"var(--space-2)",alignItems:"center",flexWrap:"wrap"}},t("p",{role:"alert",className:"uds-error"},ee),t(i,{size:"sm",variant:"subtle",onClick:J},"Erneut versuchen")):null,t("ul",{className:"uds-grid","aria-label":g.title,"aria-busy":Ae||void 0},oe?null:t("li",null,t("button",{type:"button",className:"uds-tile uds-new","aria-label":g.placeholder,title:g.placeholder,onClick:()=>O(!0)},t(z,{name:"plus",size:20}))),...ue.map(K=>t(Ut,{key:K.channel+"/"+K.id,title:K.title,icon:g.icon,thumb:g.thumb?.(K),meta:[c(De(K.channel))||"#"+K.channel.slice(0,8),Ge(K.updatedAt)].join(" \xB7 "),onOpen:()=>Q({channel:K.channel,id:K.id})}))),!Ae&&oe&&!ue.length?t("p",{role:"status",className:"text-body-sm text-subtle"},`Keine passenden ${g.plural??g.title}.`):null,!Ae&&!oe&&!U.length&&!ee?t(P,{icon:g.icon,title:`Noch keine ${g.plural??g.title}`,description:g.intro,action:t(i,{variant:"prominent",size:"sm",onClick:()=>O(!0)},g.placeholder)}):null),t(I,{open:ae,opts:g,chans:M,onClose:()=>O(!1),onCreated:K=>{O(!1),Q({channel:K.channel,id:K.id})}}))}}function I({open:g,opts:S,chans:M,onClose:N,onCreated:U}){let[V,Y]=e.useState(""),[Q,ee]=e.useState(""),[pe,Ae]=e.useState(!1),[he,oe]=e.useState(""),T=e.useId();e.useEffect(()=>{g&&(Y(""),oe(""))},[g]);async function ae(De){if(De?.preventDefault?.(),!Q)return oe("Bitte einen Kanal w\xE4hlen.");Ae(!0),oe("");try{U(await S.create(Q,V.trim()||S.placeholder))}catch(Je){oe(String(Je?.message??Je))}finally{Ae(!1)}}let O=t("form",{id:T,onSubmit:ae,style:{display:"grid",gap:"var(--space-4, 16px)"}},t(a,{label:"Titel"},t(o,{value:V,placeholder:S.placeholder,onValueChange:Y,maxLength:120})),t("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},t("span",{className:"text-label"},"Kanal"),t(A,{channels:M,value:Q,onChange:De=>{ee(De),oe("")}})),he?t("p",{role:"alert",className:"uds-error text-body-sm"},he):null),J=t(e.Fragment,null,t(i,{variant:"subtle",onClick:N,disabled:pe},"Abbrechen"),t(i,{variant:"prominent",type:"submit",form:T,loading:pe,disabled:!Q},"Anlegen"));return r?.Dialog?t(r.Dialog,{open:g,onOpenChange:De=>{De||N()},title:S.placeholder,description:S.intro,actions:J,dismissOnOutsideClick:!1,preventClose:pe},g?O:null):g?t("div",{role:"dialog","aria-label":S.placeholder,style:{...s,cursor:"default",margin:"var(--space-4)"}},O,t("div",{style:{display:"flex",gap:8}},J)):null}return{h:t,ui:r,Btn:i,TextInput:o,FieldBox:a,card:s,muted:l,channels:f,label:c,hint:u,when:Ge,ChannelList:A,ChannelPicker:b,useFullscreen:Pe,ArtifactPage:$,Panel:X,Plain:ce,Header:fe,Body:ut,IconBtn:E,Icon:_,Svg:z,Search:B,Tile:Ut,Badge:te,CountBadge:de,EmptyState:P}}C();var $l="https://collabhub.pansophia.de",tr="Gespeichert in CollabHub";var El="collabhub.login",Al=n=>`wss://${new URL(String(n||"")).host}`.toLowerCase(),ht=class extends Error{constructor(e){super("Nostr-Schl\xFCssel noch nicht mit CollabHub verbunden"),this.link=e}};function Zo(n){let e=n?.configArtifactWriter;return e?.sign?t=>e.sign(t,AbortSignal.timeout(2e4)):null}function Wo(n,e){return n?.publish?t=>n.publish({...t,tags:[...t.tags,["h",e]]}):null}function xi({host:n,getSession:e,base:t=$l}){let r=null,i=null;async function o(c,{method:p="GET",body:h,auth:u=!0,timeoutMs:x=2e4}={}){let A={accept:"application/json"};h!==void 0&&(A["content-type"]="application/json"),u&&r&&(A.authorization="Bearer "+r);let b=await n.request({url:t+c,method:p,headers:A,body:h===void 0?void 0:JSON.stringify(h),timeoutMs:x}),w=null;try{w=JSON.parse(b.body)}catch{}return{status:b.status,json:w}}async function a(c){if(!c)throw new Error("Diese Buzz-Sitzung kann nicht signieren.");let p=(await o("/api/nostr/challenge",{auth:!1})).json;if(!p?.challenge)throw new Error("CollabHub ist nicht erreichbar.");let h=await c({kind:45010,created_at:Math.floor(Date.now()/1e3),content:JSON.stringify({challenge:p.challenge,origin:p.origin}),tags:[["ar","1"],["d",crypto.randomUUID()],["type",El],["title","CollabHub-Anmeldung"],["op","create"]]}),u=await o("/api/nostr/login",{method:"POST",body:{event:h,secret:p.secret},auth:!1});if(u.status===403&&u.json?.link)throw new ht(u.json.link);if(u.status!==200||!u.json?.token)throw new Error(u.json?.error||`Anmeldung fehlgeschlagen (${u.status})`);return r=u.json.token,u.json.person}async function s(c){r||(i??=a(c).finally(()=>{i=null}),await i)}async function l(c,p,h){await s(c);let u=await o(p,h);if(u.status===401&&(r=null,await s(c),u=await o(p,h)),u.status>=400)throw new Error(u.json?.error||`CollabHub antwortet mit ${u.status}`);return u.json}let f=c=>({relay:Al(e()?.origin),channel:c});return{base:t,get signedIn(){return!!r},signOut(){r=null},login:c=>(r=null,s(c)),api:(c,p,h)=>l(c,p,h),me:c=>l(c,"/api/buzz/me"),list(c,p,h){let u=f(p??"");return l(c,`/api/buzz/docs?relay=${encodeURIComponent(u.relay)}${u.channel?"&channel="+encodeURIComponent(u.channel):""}${h?"&kind="+h:""}`)},async thumb(c,p){await s(c);let h=await n.request({url:`${t}/d/${p}/thumb.svg`,headers:{authorization:"Bearer "+r},timeoutMs:15e3});return h.status===200?"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h.body):null},async pdf(c,p){let h=await l(c,`/api/buzz/docs/${p}/export.pdf`,{timeoutMs:175e3});if(typeof h?.data!="string")throw new Error("CollabHub hat kein PDF geliefert.");return{name:h.name||"Export.pdf",blob:new Blob([Uint8Array.from(atob(h.data),u=>u.charCodeAt(0))],{type:"application/pdf"})}},async tool(c,p,h){return(await this.toolResult(c,p,h)).text},async toolResult(c,p,h){await s(c);let u=()=>n.request({url:t+"/mcp",method:"POST",timeoutMs:6e4,headers:{authorization:"Bearer "+r,"content-type":"application/json",accept:"application/json, text/event-stream"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:p,arguments:h}})}),x=await u();if(x.status===401&&(r=null,await s(c),x=await u()),x.status===401||x.status===403)throw new Error("CollabHub nimmt den Zugang f\xFCr Werkzeuge nicht an. Wahrscheinlich ist dieser Nostr-Schl\xFCssel als Person statt als Agent verbunden: unter /agenten trennen und neu als Agent verbinden.");let A=String(x.body??""),b=A.split(`
`).find(E=>E.startsWith("data: "))??A,w;try{w=JSON.parse(b.replace(/^data: /,""))}catch{throw new Error(`CollabHub antwortet unerwartet (${x.status}).`)}if(w.error)throw new Error(w.error.message||w.error_description||String(w.error)||`CollabHub-Fehler (${x.status})`);let y=w.result?.content??[],z=y.filter(E=>E.type!=="image").map(E=>E.text??"").join(`
`);if(w.result?.isError)throw new Error(z||"Werkzeug fehlgeschlagen");let _=y.find(E=>E.type==="image"&&typeof E.data=="string");return _?{text:z,image:{data:_.data,type:_.mimeType||"image/png"}}:{text:z}},project(c,p){let h=f(p);return l(c,`/api/buzz/project?relay=${encodeURIComponent(h.relay)}&channel=${encodeURIComponent(h.channel)}`)},linkProject:(c,p,{title:h,project:u}={})=>l(c,"/api/buzz/project",{method:"POST",body:{...f(p),...h?{title:h}:{},...u?{project:u}:{}}}),create:(c,p,h,u,x={})=>l(c,"/api/buzz/docs",{method:"POST",body:{...x,...f(p),kind:h,title:u}}),async syncMembers(c,p){let h=e()?.session;if(!h?.snapshotRead||!h.relayAuthor)return null;let x=[...await h.snapshotRead([{kinds:[39002],authors:[h.relayAuthor],"#d":[p],limit:1}],{})??[]].sort((b,w)=>w.created_at-b.created_at)[0];if(!x)return null;let A=x.tags.filter(b=>b[0]==="p"&&/^[0-9a-f]{64}$/.test(b[1]??"")).map(b=>b[1]);return l(c,"/api/buzz/members",{method:"POST",body:{...f(p),pubkeys:A}})},async live(c,p,{onFrame:h,onState:u}){if(!n.spawn)throw new Error("Live-Bearbeitung braucht die Desktop-App.");await s(c);let x="",A=await n.spawn("collabhub-bridge",{args:[t,p],env:{COLLABHUB_TOKEN:r},onStdout(b){x+=b;let w;for(;(w=x.indexOf(`
`))>=0;){let y=x.slice(0,w);if(x=x.slice(w+1),!y)continue;if(y[0]==="#"){let[E,...B]=y.slice(1).split(" ");u?.(E==="open"?"open":"closed",B.join(" "));continue}let z=atob(y),_=new Uint8Array(z.length);for(let E=0;E<z.length;E++)_[E]=z.charCodeAt(E);h(_)}}});return A.exited.then(()=>u?.("closed","Br\xFCcke beendet")),{send(b){let w="";for(let y=0;y<b.length;y++)w+=String.fromCharCode(b[y]);A.write(btoa(w)+`
`)},close(){A.end(`#end
`)}}}}}C();Jn();tl();il();kn();Sn();var ui=0,ol=1;function al(n,e,t,r,i){let o=new yt,a=new pi(o);a.setLocalStateField("user",{name:r.name,color:r.color,colorLight:r.color+"33",kind:"human",id:r.id});let s=new Map,l={synced:!1,awareness:a,on(w,y){(s.get(w)??s.set(w,new Set).get(w)).add(y)},off(w,y){s.get(w)?.delete(y)},emit(w,...y){for(let z of s.get(w)??[])z(...y)},destroy(){}},f=null,c=!1,p=[],h=w=>f?f.send(w):p.push(w),u=(w,y)=>{if(y===l)return;let z=Fe();R(z,ui),Qs(z,w),h(Ee(z))},x=({added:w,updated:y,removed:z},_)=>{if(_===l)return;let E=Fe();R(E,ol),me(E,nl(a,[...w,...y,...z])),h(Ee(E))};o.on("update",u),a.on("update",x);function A(w){let y=We(w),z=F(y);if(z===ui){let _=Fe();R(_,ui);let E=el(y,_,o,l);Li(_)>1&&h(Ee(_)),E===ci&&!l.synced&&(l.synced=!0,l.emit("sync",!0),i?.("synced"))}else z===ol&&rl(a,we(y),l)}let b=n.live(e,t,{onFrame:A,onState(w,y){if(w==="open"){let z=Fe();R(z,ui),Ys(z,o),h(Ee(z)),x({added:[o.clientID],updated:[],removed:[]}),i?.("open")}else c||i?.("closed",y)}}).then(w=>{f=w;for(let y of p.splice(0))w.send(y);return c&&w.close(),w});return l.destroy=()=>{c=!0,To(a,[o.clientID],"local"),o.off("update",u),a.off("update",x),f?.close()},{ydoc:o,awareness:a,provider:l,ready:b}}var sl=`@font-face { font-family: "Geist"; src: url(fonts/Geist-Variable.woff2?v=2) format("woff2"); font-weight: 100 900; font-display: swap; }
@font-face { font-family: "Rethink Sans"; src: url(fonts/RethinkSans-Variable.woff2?v=1) format("woff2"); font-weight: 400 800; font-display: swap; }
@font-face { font-family: "JetBrains Mono"; src: url(fonts/JetBrainsMono-Bold.woff2?v=1) format("woff2"); font-weight: 700; font-display: swap; }
@font-face { font-family: "Geist Mono"; src: url(fonts/GeistMono-Variable.woff2?v=2) format("woff2"); font-weight: 100 900; font-display: swap; }
/* Gestaltung angelehnt an nod.n8n.io: helle/dunkle Fl\xE4chen, Grau-Pills, Mono-Gro\xDFbuchstaben, eine Hauptfarbe. */
:root {
  color-scheme: light dark;
  /* Farben und Ma\xDFe aus dem Entwurf (design/redesign-v1/tokens.css) */
  --main: #7ddcbc; --main-hover: #62d1ab; --main-10: #e2f7ef; --on-main: #191919;
  --bg: #fafafa; --seite: #f3f5f4; --panel: #ffffff; --text: #191919; --muted: #5c6260; --border: #e4e7e5; --border-strong: #868d89;
  --gray: #e9ecea; --gray-hover: #dde1df; --danger: #b42318; --danger-text: #b42318; --danger-soft: #fdecea; --soft: var(--main-10);
  --warn-text: #7a4b00; --warn-soft: #fdf1da; --agent: #0e6f8a; --on-agent: #ffffff; --agent-soft: #ddf0f5;
  --accent: var(--main); --accent-text: #0b6b4c; --on-accent: var(--on-main); --schleier: rgba(25,25,25,.4);
  --radius: 14px; --radius-lg: 20px; --radius-klein: 8px; --radius-feld: 10px; --shadow: 0 1px 2px rgba(0,0,0,.04), 0 8px 24px rgba(0,0,0,.05);
  --sans: "Geist", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  font-family: var(--sans);
}
@media (prefers-color-scheme: dark) {
:root { --bg: #0b151a; --seite: #0f1c22; --panel: #15252d; --text: #eef4f6; --muted: #a2b3ba; --border: #243942; --border-strong: #6a808a;
    --gray: #20343d; --gray-hover: #2a424d; --danger: #ff8a80; --danger-text: #ff8a80; --danger-soft: #3a1a17; --main-10: #133a35; --accent-text: #7ddcbc; --main-hover: #96e5ca;
    --warn-text: #f5c977; --warn-soft: #38290f; --agent-soft: #12394a; --schleier: rgba(0,0,0,.627);
    --shadow: 0 1px 2px rgba(0,0,0,.3), 0 8px 24px rgba(0,0,0,.35); }
}
* { box-sizing: border-box; }
[hidden] { display: none !important; }
body { margin: 0; background: var(--bg); color: var(--text); -webkit-font-smoothing: antialiased; }
body.full { height: 100vh; overflow: hidden; }
a { color: var(--accent-text); text-decoration: none; }
h1 { font-size: 28px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 8px; }
h2 { font-size: 17px; font-weight: 600; letter-spacing: -0.01em; margin: 0; } h3 { font-size: 14px; font-weight: 600; margin: 0 0 8px; }
.muted { color: var(--muted); } .small { font-size: 13px; } .error { color: var(--danger); }
.spacer { flex: 1; }
.row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.stack { display: flex; flex-direction: column; gap: 8px; }
code, pre { font-family: var(--mono); font-size: 12.5px; }
pre { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; overflow-x: auto; white-space: pre-wrap; word-break: break-all; }
.label, .badge { font-family: var(--sans); }
.badge { display: inline-flex; align-items: center; font-size: 11px; padding: 2px 8px; border: 1px solid var(--border-strong); border-radius: 999px; color: var(--muted); font-weight: 500; }

.top { display: flex; align-items: center; gap: 10px; padding: 10px 20px; background: var(--bg); border-bottom: 1px solid var(--border); min-height: 58px; }
.top form { margin: 0; }
/* Kopfzeile bleibt auf \xDCbersicht, /neu und /hilfe beim Scrollen stehen (Dokumente haben ihr eigenes Layout) */
.top:not(.doc) { position: sticky; top: 0; z-index: 30; }
/* leicht durchscheinend, wo der Browser Unsch\xE4rfe kann */
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .top:not(.doc) { background: color-mix(in srgb, var(--bg) 72%, transparent); -webkit-backdrop-filter: saturate(1.6) blur(14px); backdrop-filter: saturate(1.6) blur(14px); }
}
@media (prefers-reduced-transparency: reduce) { .top:not(.doc) { background: var(--bg); -webkit-backdrop-filter: none; backdrop-filter: none; } }
.foot { display: flex; gap: 12px; align-items: center; justify-content: space-between; flex-wrap: wrap; max-width: 1080px; margin: 0 20px; padding: 18px 0 28px; border-top: 1px solid var(--border); }
@media (min-width: 1120px) { .foot { margin: 0 auto; } }
.foot .legal { display: flex; gap: 14px; flex-wrap: wrap; }
.foot .legal a { color: var(--muted); }
.more-neu { display: flex; gap: 12px; align-items: center; justify-content: center; margin: 8px 0 32px; }
html { scroll-padding-top: 72px; }
.brand { display: flex; align-items: center; gap: 10px; white-space: nowrap; font-weight: 600; font-size: 17px; letter-spacing: -0.01em; color: var(--text); }
.logo { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 999px; background: var(--main); color: var(--on-main); font: 600 14px var(--mono); }
.me { display: flex; align-items: center; gap: 6px; font-size: 14px; }

main { max-width: 1120px; margin: 0 auto; padding: 32px 20px 72px; display: flex; flex-direction: column; gap: 36px; }
main.narrow { max-width: 520px; padding-top: 72px; }
main.legal-page { max-width: 760px; }
main.legal-page .card { margin: 16px 0; }
main.legal-page li { margin: 6px 0; }
.hero { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 24px 0 8px; }
.hero h1 { font-size: clamp(34px, 6vw, 52px); margin: 0; }
.hero p { font-size: 18px; margin: 0; max-width: 560px; }
section { display: flex; flex-direction: column; gap: 14px; }
.section-head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: space-between; }
.card { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; display: flex; flex-direction: column; gap: 12px; box-shadow: var(--shadow); }
.card p, .card pre { margin: 0; }
.card.center { text-align: center; align-items: center; }
.plain { display: flex; justify-content: center; }
.card.center > * { max-width: 100%; }
.cols { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; }
.notice { background: var(--soft); border-radius: 12px; padding: 10px 12px; font-size: 13px; }
.notice[id] { scroll-margin-top: 90px; }
.copy-row { display: flex; gap: 8px; align-items: center; margin: 6px 0; }
.copy-row pre { flex: 1; min-width: 0; margin: 0; overflow-x: auto; }
.copy-row .copy-btn { flex: none; }
table { width: 100%; border-collapse: collapse; font-size: 14px; } td { padding: 8px 4px; border-top: 1px solid var(--border); vertical-align: middle; }
td form { margin: 0; text-align: right; }

.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 14px; }
.tile { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; color: var(--text); display: flex; flex-direction: column; gap: 8px; min-height: 110px; transition: border-color .15s, transform .15s, box-shadow .15s; }
.tile:hover { border-color: var(--border-strong); transform: translateY(-1px); box-shadow: var(--shadow); }
.tile-title { font-weight: 500; font-size: 16px; letter-spacing: -0.01em; }

label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--muted); }
label.check { flex-direction: row; align-items: center; color: var(--text); }
input, select, textarea { font: inherit; font-size: 14px; color: var(--text); background: var(--panel); border: 1px solid var(--border-strong); border-radius: 10px; padding: 9px 12px; }
input:focus, select:focus, textarea:focus { outline: 2px solid var(--accent-text); outline-offset: -1px; border-color: transparent; }
form.inline { display: flex; gap: 8px; flex-wrap: wrap; margin: 0; } form.inline input { flex: 1; min-width: 160px; }

.btn { font: 500 14px var(--sans); display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 18px; border-radius: 999px; border: 0; background: var(--gray); color: var(--text); cursor: pointer; white-space: nowrap; transition: background .15s; }
.btn:hover { background: var(--gray-hover); }
.btn:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.btn.primary { background: var(--main); color: var(--on-main); }
.btn.primary:hover { background: var(--main-hover); }
.btn.ghost { background: transparent; } .btn.ghost:hover { background: var(--gray); }
.btn.small { font-size: 13px; padding: 6px 12px; }
.btn.danger { color: var(--danger); background: transparent; box-shadow: inset 0 0 0 1px var(--danger); }
.btn.wide { width: 100%; }
.btn.big { font-size: 15px; padding: 13px 28px; }
.btn.on { background: var(--main-10); color: var(--accent-text); }
.seg { display: flex; gap: 2px; padding: 3px; background: var(--gray); border-radius: 999px; }
.seg .btn { background: transparent; } .seg .btn.on { background: var(--panel); color: var(--text); box-shadow: 0 1px 2px rgba(0,0,0,.1); }

.av { --c: #64748b; display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--c); color: #fff; font-size: 11px; font-weight: 600; flex: none; border: 2px solid var(--panel); }
.av.agent { border-radius: 8px; }
.av.typing { animation: pulse 1.2s infinite; }
@keyframes pulse { 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--c) 35%, transparent); } }
.avs { display: flex; align-items: center; gap: 2px; min-height: 26px; }
.typing-label { --c: #64748b; font-size: 12px; color: var(--c); margin-left: 6px; white-space: nowrap; }
.status { font-size: 12px; color: #f59e0b; } .status[data-s="connected"] { color: #10b981; }

/* Editor-Seite */
.root, .app { height: 100vh; display: flex; flex-direction: column; }
.app { position: relative; }
.app > .side { position: absolute; right: 0; top: 58px; bottom: 0; z-index: 4; box-shadow: -8px 0 24px rgba(0,0,0,.08); }
.top.doc { gap: 6px; flex-wrap: wrap; }
.title-form { flex: 0 1 360px; min-width: 120px; }
.title { font-size: 17px; font-weight: 500; letter-spacing: -0.01em; background: transparent; border: 1px solid transparent; width: 100%; padding: 4px 8px; }
.title:hover { border-color: var(--border); }
.work { flex: 1; display: flex; min-height: 0; }
.pane { flex: 1; min-width: 0; overflow: auto; }
.editor-pane { padding: 0 24px; }
.editor-pane .cm-editor { height: 100%; }
.preview-pane { padding: 24px 32px; border-left: 1px solid var(--border); background: var(--panel); }
.work:is([data-view="edit"], [data-view="vorschlag"], [data-view="source"]) .preview-pane, .work[data-view="code"] .run-pane { display: none; }
.work[data-view="preview"] .editor-pane, .work[data-view="run"] .editor-pane { display: none; }
.work[data-view="preview"] .preview-pane, .work[data-view="run"] .run-pane { border-left: 0; }
.side { width: 320px; flex: none; border-left: 1px solid var(--border); background: var(--panel); overflow: auto; padding: 16px; }
.comment, .version { border: 1px solid var(--border); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 6px; }
.comment.resolved { opacity: .6; }
.quote { text-align: left; font: inherit; font-size: 12px; background: var(--soft); border: 0; border-radius: 4px; padding: 4px 8px; color: var(--text); cursor: pointer; }
.ctext { white-space: pre-wrap; font-size: 14px; }
.vtext { max-height: 240px; overflow: auto; }

.md { line-height: 1.65; font-size: 16px; }
.md h1, .md h2 { font-weight: 500; letter-spacing: -0.02em; }
.md > * { max-width: 760px; margin-left: auto; margin-right: auto; }
.md h1, .md h2, .md h3 { margin-top: 1.4em; } .md h1 { font-size: 32px; } .md h2 { font-size: 20px; }
.md table td, .md table th { border: 1px solid var(--border); padding: 4px 8px; }
.md blockquote { border-left: 3px solid var(--border); margin-inline: 0; padding-left: 12px; color: var(--muted); }
.md > blockquote { margin-inline: auto; box-sizing: border-box; }
.md img { max-width: 100%; height: auto; } .md img.bild-klein { width: 35%; min-width: 140px; } .md img.bild-mittel { width: 65%; } .md th:not([align]) { text-align: left; } .preview-pane.md > :first-child { margin-top: 0; }
.md .fn-ref { line-height: 0; } .md .fn-ref a { padding: 0 2px; }
.md .fussnoten { display: block; font-size: 14px; margin-top: 32px; } .md .fussnoten hr { border: 0; border-top: 1px solid var(--border); width: 120px; margin: 0 0 12px; } .md .fussnoten li p { margin: 0 0 6px; } .md .fussnoten .fn-back { text-decoration: none; }
.md .md-task:not(:disabled) { cursor: pointer; } .md .md-task { width: 16px; height: 16px; margin: 0 6px 0 0; vertical-align: -2px; accent-color: var(--accent-text); }

@media (max-width: 760px) {
  .hide-narrow { display: none; }
  .side { position: fixed; inset: 58px 0 0 auto; width: min(100vw, 360px); box-shadow: -8px 0 24px rgba(0,0,0,.15); z-index: 5; }
  .editor-pane { padding: 0 12px; }
  .seg [data-view="split"] { display: none; }
}

/* Arten */
.kind-badge { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 999px; background: var(--main-10); color: var(--accent-text); font-size: 15px; flex: none; }
.tile-top { display: flex; align-items: center; gap: 8px; }
.chips { display: flex; gap: 6px; flex-wrap: wrap; }
.chip { font: 500 13px var(--sans); padding: 6px 14px; border-radius: 999px; border: 0; background: var(--gray); color: var(--text); cursor: pointer; }
.chip:hover { background: var(--gray-hover); }
.chip.on { background: var(--text); color: var(--bg); }
.chip .n { opacity: .75; margin-left: 2px; }
.pager { margin-top: 18px; display: flex; gap: 6px; align-items: center; justify-content: center; flex-wrap: wrap; }
.pager:empty { display: none; }
.pg { font: 500 13px var(--mono); min-width: 34px; height: 34px; padding: 0 10px; display: inline-grid; place-items: center; border-radius: 999px; background: var(--gray); color: var(--text); text-decoration: none; }
.pg:hover { background: var(--gray-hover); }
.pg.on { background: var(--text); color: var(--bg); }
.pg.off { opacity: .4; pointer-events: none; }
.pager .gap { padding: 0 4px; opacity: .6; }
.pager-status { text-align: center; min-height: 1em; }
.tools { display: flex; gap: 6px; }
.tile[hidden] { display: none; }

/* Tabelle */
.sheet-work { flex-direction: column; container-type: inline-size; }
.formula-bar { display: flex; gap: 8px; align-items: center; padding: 8px 12px; border-bottom: 1px solid var(--border); background: var(--panel); }
.cell-name { font: 600 13px var(--mono); min-width: 48px; text-align: center; padding: 6px; border: 1px solid var(--border); border-radius: 6px; }
.formula-bar input { flex: 1; font-family: var(--mono); }
.sheet-body { flex: 1; display: flex; min-height: 0; }
.grid-wrap { flex: 1; overflow: auto; outline: none; min-width: 0; }
.grid td.inrange { background: var(--main-10); }
.views { width: min(460px, 42%); flex: none; overflow: auto; border-left: 1px solid var(--border); background: var(--bg); padding: 12px; display: flex; flex-direction: column; gap: 12px; }
@container (max-width: 760px) { .sheet-body { flex-direction: column; } .views { width: auto; max-height: 50%; border-left: 0; border-top: 1px solid var(--border); } }
.view-card { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 12px; display: flex; flex-direction: column; gap: 10px; margin: 0; }
.view-card.editing { border-color: var(--accent-text); }
.view-head { display: flex; align-items: center; gap: 8px; min-width: 0; }
.view-head b { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.view-head .btn { padding: 2px 8px; }
.chart-box svg { width: 100%; height: auto; display: block; color: var(--text); }
.chart text { font: 11px var(--sans); fill: currentColor; } .chart .tick { fill: var(--muted); } .chart .lg { font-size: 11.5px; } .chart .muted { fill: var(--muted); font-size: 13px; }
.chart .grid { stroke: var(--border); stroke-width: 1; } .chart .grid.zero { stroke: var(--border-strong); }
.chart .line { fill: none !important; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.chart .slice { stroke: var(--panel); stroke-width: 2; }
.chart .s0 { fill: #2a9d78; stroke: #2a9d78; } .chart .s1 { fill: #4f7cff; stroke: #4f7cff; } .chart .s2 { fill: #f08c3a; stroke: #f08c3a; } .chart .s3 { fill: #b5179e; stroke: #b5179e; }
.chart .s4 { fill: #8a8a8a; stroke: #8a8a8a; } .chart .s5 { fill: #d4a72c; stroke: #d4a72c; } .chart .s6 { fill: #17a2b8; stroke: #17a2b8; } .chart .s7 { fill: #e5484d; stroke: #e5484d; }
.chart .line.s0, .chart .line.s1, .chart .line.s2, .chart .line.s3, .chart .line.s4, .chart .line.s5, .chart .line.s6, .chart .line.s7 { fill: none; }
.pivot-box { overflow: auto; max-height: 420px; }
.pivot { border-collapse: collapse; font-size: 13px; width: 100%; }
.pivot th, .pivot td { padding: 5px 8px; border-bottom: 1px solid var(--border); text-align: left; white-space: nowrap; }
.pivot thead th { font: 500 11px var(--mono); text-transform: uppercase; letter-spacing: .02em; color: var(--muted); }
.pivot td.num { text-align: right; font-variant-numeric: tabular-nums; }
.pivot tr.total th, .pivot tr.total td { font-weight: 600; border-top: 1px solid var(--border-strong); border-bottom: 0; }
.grid { border-collapse: separate; border-spacing: 0; font-size: 14px; }
.grid th { position: sticky; top: 0; background: var(--panel); color: var(--muted); font-weight: 500; font-size: 12px; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 4px; min-width: 40px; z-index: 1; }
.grid tbody th { position: sticky; left: 0; z-index: 1; }
.grid .corner { left: 0; z-index: 2; }
.grid td { min-width: 110px; max-width: 280px; height: 28px; padding: 0 8px; border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: cell; background: var(--bg); position: relative; }
.grid td.num { text-align: right; font-variant-numeric: tabular-nums; }
.grid td.err { color: var(--danger); }
.grid td.spill { color: var(--muted); font-style: italic; }
.grid td.sel { outline: 2px solid var(--accent-text); outline-offset: -2px; background: var(--panel); }
.grid td.peer { box-shadow: inset 0 0 0 2px var(--c); }
.grid td.peer::after { content: attr(data-who); position: absolute; right: 0; top: 0; font-size: 9px; line-height: 1; padding: 1px 3px; background: var(--c); color: #fff; border-bottom-left-radius: 4px; }
.cell-input { width: 100%; border: 0; padding: 0; background: transparent; font-family: var(--mono); font-size: 14px; outline: none; }

/* Folien */
.slides-work { display: grid; grid-template-columns: 200px minmax(0, 1fr) 290px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.rail { overflow: auto; padding: 10px 10px 16px; display: flex; flex-direction: column; gap: 12px; border-right: 1px solid var(--border); background: var(--panel); }
.tslot { position: relative; }
.thumb { all: unset; cursor: pointer; display: flex; gap: 6px; align-items: flex-start; position: relative; width: 100%; box-sizing: border-box; }
.thumb:focus-visible .mini { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.thumb .nr { font-size: 11px; color: var(--muted); width: 16px; text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.thumb .hidmark { font-size: 12px; line-height: 1; }
.thumb.hid .mini { opacity: .45; } .thumb.hid .nr { text-decoration: line-through; }
.thumb .cbadge { position: absolute; right: 4px; top: 4px; z-index: 2; font-size: 11px; line-height: 1; padding: 3px 5px; border-radius: 999px; background: var(--accent); color: var(--on-accent); pointer-events: none; }
.thumb .mini { flex: 1; min-width: 0; border: 2px solid var(--border); border-radius: 6px; overflow: hidden; container-type: inline-size; transition: border-color .12s; }
:where(.tslot:hover) .thumb .mini { border-color: color-mix(in srgb, var(--accent-text) 45%, var(--border)); }
.thumb.picked .mini { border-color: color-mix(in srgb, var(--accent-text) 60%, var(--border)); background: var(--main-10); }
.thumb.on .mini { border-color: var(--accent-text); box-shadow: 0 0 0 1px var(--accent-text); }
.thumb.peer .mini { border-color: var(--c); }
.thumb.peer::after { content: attr(data-who) " arbeitet"; position: absolute; right: 4px; bottom: 4px; font-size: 10px; padding: 1px 5px; border-radius: 4px; background: var(--c); color: #fff; }
.thumb.drop-before::before, .thumb.drop-after::before { content: ""; position: absolute; left: 20px; right: 0; height: 3px; border-radius: 2px; background: var(--accent-text); }
.thumb.drop-before::before { top: -8px; } .thumb.drop-after::before { bottom: -8px; }
/* \u201E+\u201C zwischen den Folien: erscheint beim Dar\xFCberfahren */
.rail-ins { position: absolute; left: calc(50% + 11px); bottom: -11px; transform: translateX(-50%); z-index: 3; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--border); background: var(--panel); color: var(--accent-text); font: 600 15px/1 var(--sans); display: grid; place-items: center; cursor: pointer; opacity: 0; transition: opacity .12s; padding: 0; }
.tslot:hover .rail-ins, .rail-ins:focus-visible { opacity: 1; }
.rail-ins:hover { background: var(--main); color: var(--on-main); border-color: var(--main); }
.rail-add { margin-left: 22px; display: flex; align-items: center; justify-content: center; gap: 6px; aspect-ratio: 16 / 9; border: 2px dashed var(--border); border-radius: 6px; background: transparent; color: var(--muted); font: 500 12px var(--mono); text-transform: uppercase; letter-spacing: .02em; cursor: pointer; flex: none; }
.rail-add:hover, .rail-add:focus-visible { border-color: var(--accent-text); color: var(--accent-text); background: var(--main-10); outline: none; }
.stage-col { display: flex; flex-direction: column; min-width: 0; min-height: 0; background: var(--bg); }
/* Leiste wie in PowerPoint */
.ribbon { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 2px; padding: 6px 8px; border-bottom: 1px solid var(--border); background: var(--panel); }
.ribbon .rg { display: flex; align-items: center; gap: 2px; }
.ribbon .rsep { width: 1px; align-self: stretch; margin: 3px 4px; background: var(--border); }
.rb { all: unset; box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 28px; height: 30px; padding: 0 5px; border-radius: 6px; color: var(--text); font: 500 13px var(--sans); cursor: pointer; white-space: nowrap; }
.rb span { font-size: 12px; }
.rb:hover:not(:disabled) { background: var(--gray); }
.rb:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 1px; }
.rb[aria-pressed="true"] { background: var(--main-10); color: var(--accent-text); }
.rb:disabled, .rb.off { opacity: .38; cursor: default; }
.rb b, .rb i, .rb u, .rb s { font-size: 15px; font-family: Georgia, serif; }
.rb .aa { font: 600 14px var(--sans); } .rb .aa small { font-size: 10px; }
.rb .tcol { display: inline-flex; flex-direction: column; align-items: center; font: 600 14px/1 var(--sans); }
.rb .tcol i { display: block; width: 16px; height: 4px; margin-top: 2px; border-radius: 1px; background: currentColor; font-style: normal; }
.ribbon .dropdown-menu:not(.excalidraw *) { right: auto; left: 0; }
.ribbon .btn.small svg, .rail-add svg { flex: none; }
.layout-menu { width: 420px; }
.lgrid, .lgal { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.lgal { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.lay { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 3px; padding: 3px; border-radius: 6px; cursor: pointer; font-size: 11px; color: var(--text); text-align: center; }
.lay:hover { background: var(--gray); } .lay:focus-visible { outline: 2px solid var(--accent-text); }
.lay.on { outline: 2px solid var(--accent-text); outline-offset: -1px; background: var(--main-10); }
.lay-mini { display: block; border: 1px solid var(--border); border-radius: 4px; overflow: hidden; container-type: inline-size; pointer-events: none; }
.lay-l { overflow-wrap: anywhere; hyphens: auto; line-height: 1.2; }
.shapes .btn { gap: 8px; }
.pres-ordnen { min-width: 250px; } .pres-ordnen .btn { justify-content: flex-start !important; } .pres-ordnen .btn:disabled { opacity: .4; cursor: default; } .pres-ordnen p { margin: 0 10px 4px; max-width: 230px; } .pres-ordnen kbd { margin-left: auto; padding-left: 12px; font: 12px var(--sans); color: var(--muted); }
.colors-menu { width: 214px; }
.swatches { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; padding: 2px; }
.swatch { all: unset; width: 24px; height: 24px; border-radius: 5px; border: 1px solid color-mix(in srgb, var(--text) 25%, transparent); cursor: pointer; }
.swatch:hover, .swatch:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 1px; }
.colorpick { flex-direction: row; align-items: center; justify-content: space-between; padding: 4px 6px; }
.colorpick input { width: 32px; height: 24px; padding: 0; border: 1px solid var(--border); border-radius: 5px; background: none; }
.stage-wrap { flex: 1; min-height: 0; overflow: auto; padding: 24px; display: grid; place-items: center; align-content: center; background: var(--bg); }
.stage-wrap.dropping { outline: 3px dashed var(--accent-text); outline-offset: -10px; }
.stage { position: relative; width: 100%; max-width: 1100px; container-type: inline-size; }
.stage > .slide { box-shadow: var(--shadow); border: 1px solid var(--border); border-radius: 6px; }
.stage-empty { display: grid; place-items: center; gap: 12px; aspect-ratio: 16 / 9; border: 2px dashed var(--border); border-radius: 8px; }
.notes-pane { border-top: 1px solid var(--border); background: var(--panel); padding: 6px 10px; }
.notes-pane textarea { width: 100%; box-sizing: border-box; min-height: 56px; max-height: 30vh; resize: vertical; border: 0; background: transparent; color: var(--text); font: 14px/1.45 var(--sans); padding: 4px 2px; }
.notes-pane textarea:focus { outline: none; }
.notes-pane:focus-within { box-shadow: inset 0 2px 0 var(--main); }
/* Freie Elemente */
.slide .els { position: absolute; inset: 0; pointer-events: none; }
.slide .el { position: absolute; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; pointer-events: auto; }
.slide .el-text { width: 100%; box-sizing: border-box; padding: .4em .5em; line-height: 1.3; overflow-wrap: anywhere; min-height: 1em; }
.slide .el-text p { margin: 0 0 .35em; } .slide .el-text p:last-child { margin-bottom: 0; } .slide .el-text ul, .slide .el-text ol { margin: 0; padding-left: 1.2em; } .slide .el-text li { margin: .15em 0; }
.slide .el-image img { width: 100%; height: 100%; display: block; }
.slide .el-image .noimg { width: 100%; height: 100%; }
.slide .el-line, .slide .el-arrow { overflow: visible; pointer-events: none; }
.slide .el-line svg, .slide .el-arrow svg { width: 100%; height: 100%; display: block; overflow: visible; }
.slide .el-line line, .slide .el-arrow line, .slide .el-arrow polygon { pointer-events: visibleStroke; }
.stage .el { cursor: move; }
.stage .el:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.stage .el.editing { cursor: text; }
.stage .el-text[contenteditable] { outline: none; cursor: text; }
.stage .el-line line, .stage .el-arrow line { stroke-linecap: round; }
.selbox { position: absolute; z-index: 5; outline: 1.5px solid #2f80ed; pointer-events: none; }
.selbox.editing { outline-style: dashed; }
.selbox i { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; background: #fff; border: 1.5px solid #2f80ed; border-radius: 2px; pointer-events: auto; box-sizing: border-box; }
.selbox i[data-h="nw"] { left: 0; top: 0; cursor: nwse-resize; } .selbox i[data-h="n"] { left: 50%; top: 0; cursor: ns-resize; } .selbox i[data-h="ne"] { left: 100%; top: 0; cursor: nesw-resize; }
.selbox i[data-h="e"] { left: 100%; top: 50%; cursor: ew-resize; } .selbox i[data-h="se"] { left: 100%; top: 100%; cursor: nwse-resize; } .selbox i[data-h="s"] { left: 50%; top: 100%; cursor: ns-resize; }
.selbox i[data-h="sw"] { left: 0; top: 100%; cursor: nesw-resize; } .selbox i[data-h="w"] { left: 0; top: 50%; cursor: ew-resize; }
.selbox.selline { outline: 0; inset: 0; }
.selbox.selline i { border-radius: 50%; cursor: crosshair; }
.guide { position: absolute; z-index: 4; pointer-events: none; background: #e5484d; }
.guide.gv { width: 1px; } .guide.gh { height: 1px; }
/* Tabelle direkt bearbeiten */
.slide .data-table.editing { overflow: visible; display: flex; flex-direction: column; gap: 1cqw; }
.slide .tedit th[contenteditable], .slide .tedit td[contenteditable] { outline: none; cursor: text; }
.slide .tedit th:focus, .slide .tedit td:focus { box-shadow: inset 0 0 0 .2cqw var(--t-accent, var(--main)); }
.slide .tbar { display: flex; gap: 6px; align-items: center; font-size: 12px; }
.slide .tbar .btn { font-size: 11px; padding: 4px 10px; }
.slide .tbar .spacer { flex: 1; }
/* Kontextmen\xFC */
.ctxmenu { position: fixed; z-index: 200; min-width: 230px; padding: 5px; background: var(--panel); color: var(--text); border: 1px solid var(--border); border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,.22); display: flex; flex-direction: column; }
.ctxmenu button { all: unset; display: flex; justify-content: space-between; gap: 16px; padding: 6px 10px; border-radius: 6px; font: 13px var(--sans); cursor: pointer; }
.ctxmenu button:hover:not([disabled]), .ctxmenu button:focus-visible { background: var(--main-10); color: var(--accent-text); }
.ctxmenu button[disabled] { opacity: .4; cursor: default; }
.ctxmenu kbd { font: 11px var(--mono); color: var(--muted); }
.ctxmenu hr { border: 0; border-top: 1px solid var(--border); margin: 4px 2px; }
.sl-toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 150; display: flex; align-items: center; gap: 10px; padding: 8px 10px 8px 16px; background: var(--text); color: var(--bg); border-radius: 999px; font-size: 13px; box-shadow: 0 8px 24px rgba(0,0,0,.25); }
.sl-toast[hidden] { display: none; }
.sl-toast .btn { color: var(--bg); background: transparent; } .sl-toast .btn:hover { background: color-mix(in srgb, var(--bg) 18%, transparent); }
/* Seitenbereich: Element */
.elpanel { display: flex; flex-direction: column; gap: 8px; padding: 10px; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); }
.elpanel h3 { margin: 0; font: 600 12px var(--mono); text-transform: uppercase; letter-spacing: .04em; color: var(--muted); }
.elpanel .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 8px; }
.elpanel .numf { font-size: 12px; gap: 2px; min-width: 0; } .elpanel .numf input, .elpanel .numf select { padding: 5px 7px; font-size: 13px; width: 100%; min-width: 0; box-sizing: border-box; }
.elpanel .colrow { display: flex; align-items: center; gap: 10px; }
.elpanel .colrow .btn { padding: 3px 8px; font-size: 11px; margin-left: auto; }
.elpanel .pos summary { cursor: pointer; } .elpanel .pos .grid2 { margin-top: 6px; }
.elpanel .row.wrap { flex-wrap: wrap; gap: 4px; }
.inspector { overflow: auto; padding: 14px; border-left: 1px solid var(--border); background: var(--panel); display: flex; flex-direction: column; gap: 10px; }
.inspector textarea { font-family: var(--mono); font-size: 13px; }
.slide { aspect-ratio: 16 / 9; background: var(--t-bg, #fafafa); color: var(--t-fg, #191919); position: relative; font-family: var(--t-font, var(--sans)); container-type: inline-size; overflow: hidden; }
.slide-in { position: absolute; inset: 7cqw 8cqw 9cqw; display: flex; flex-direction: column; gap: 2.4cqw; }
.slide h1 { font-size: calc(6cqw * var(--fs, 1)); margin: 0; line-height: 1.05; font-weight: 500; letter-spacing: -0.02em; color: inherit; font-family: inherit; }
.slide h2 { font-size: calc(3.8cqw * var(--fs, 1)); margin: 0; font-weight: 500; letter-spacing: -0.015em; color: inherit; font-family: inherit; }
.slide .body, .slide .cols2 > div, .slide .sub, .slide figcaption { font-size: calc(2.3cqw * var(--fs, 1)); line-height: 1.45; }
.slide [data-field] [data-field] { --fs: 1; }
.slide ul { margin: 0; padding-left: 1.2em; } .slide li { margin: .3em 0; } .slide p { margin: 0 0 .5em; }
.slide .cols2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4cqw; }
.slide.l-title .slide-in, .slide.l-section .slide-in, .slide.l-number .slide-in, .slide.l-quote .slide-in { justify-content: center; }
.slide.l-end .slide-in { justify-content: center; }
.slide.l-end { background: var(--t-title-bg, #191919); color: var(--t-title-fg, #fafafa); } .slide.l-end h1 { font-size: calc(7cqw * var(--fs, 1)); }
.slide.l-title { background: var(--t-title-bg, #191919); color: var(--t-title-fg, #fafafa); } .slide.l-title h1, .slide.l-title .sub { color: inherit; } .slide.l-title h1 { font-size: calc(7cqw * var(--fs, 1)); }
.slide.l-section { background: var(--t-section-bg, var(--main)); color: var(--t-section-fg, #191919); } .slide.l-section h1 { color: inherit; } .slide .kicker { color: inherit; font: 500 1.8cqw var(--mono); text-transform: uppercase; letter-spacing: .04em; border: .15cqw solid currentColor; border-radius: 999px; padding: .3cqw 1.4cqw; align-self: flex-start; }
.slide .big.long { font-size: calc(7cqw * var(--fs, 1)); }
.slide .big { font-size: calc(13cqw * var(--fs, 1)); font-weight: 500; letter-spacing: -0.04em; color: var(--t-accent, #191919); line-height: 1; }
.slide blockquote { font-size: calc(3.6cqw * var(--fs, 1)); margin: 0; border-left: .6cqw solid var(--t-accent, var(--main)); padding-left: 3cqw; font-style: italic; } .slide .src { font-size: calc(2cqw * var(--fs, 1)); color: inherit; opacity: .7; padding-left: 3.6cqw; }
.slide figure { margin: 0; flex: 1; display: flex; flex-direction: column; gap: 1cqw; min-height: 0; } .slide figure img { flex: 1; min-height: 0; object-fit: contain; width: 100%; } .slide .noimg { flex: 1; display: grid; place-items: center; background: #eef2f7; color: #5b6b82; font-size: 2cqw; }
/* Layouts aus dem FWU-Master, allgemeine Fassung (falls ein anderes Design gew\xE4hlt wird) */
.slide.l-titlenude { background: var(--t-title-fg, #fafafa); color: var(--t-accent, #191919); } .slide.l-titlenude h1 { font-size: calc(7cqw * var(--fs, 1)); }
.slide.l-titlenude .slide-in { justify-content: center; }
.slide.l-sectionimg { background: var(--t-section-bg, var(--main)); color: var(--t-section-fg, #191919); }
.slide.l-sectionnude { background: var(--t-title-fg, #fafafa); color: var(--t-fg, #191919); }
.slide .pic { flex: 1; min-height: 0; } .slide .pic img { object-fit: cover; height: 100%; }
.slide .toc { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; font-size: 2cqw; }
.slide .toc li { display: grid; grid-template-columns: 6cqw 1fr auto; align-items: baseline; gap: 2cqw; padding: .8cqw 0; border-bottom: .1cqw dotted currentColor; }
.slide .toc b { font-size: 3.4cqw; font-weight: 500; color: var(--t-accent, inherit); } .slide .toc i { font-style: normal; }
.slide .srcwrap { flex: 1; display: grid; grid-template-columns: 1fr 22cqw; gap: 4cqw; min-height: 0; }
.slide .srcs { font-size: calc(1.3cqw * var(--fs, 1)); line-height: 1.35; align-self: end; } .slide .srcs ol, .slide .srcs ul { padding-left: 1.4em; } .slide .srcs li { margin: 0 0 1em; }
.slide .stmt { font-size: calc(3.2cqw * var(--fs, 1)); line-height: 1.3; }
.slide .gal { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 1fr; gap: 2.4cqw; }
.slide .gtile { position: relative; overflow: hidden; border-radius: 1cqw; background: color-mix(in srgb, var(--t-accent, #7ddcbc) 14%, var(--t-bg, #fff)); padding: 1.2cqw; font-size: 1.6cqw; line-height: 1.3; display: flex; flex-direction: column; justify-content: flex-end; }
.slide .gtile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.slide .gtile.has-img span { position: relative; background: color-mix(in srgb, var(--t-bg, #fff) 85%, transparent); padding: .3cqw .6cqw; border-radius: .4cqw; align-self: flex-start; }
.slide .imgtext { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.3fr 1fr; gap: 4cqw; } .slide .imgtext .itx { display: flex; flex-direction: column; gap: 2cqw; }
.slide.l-imagebox .slide-in { inset: 0; }
.slide .pic.bleed { position: absolute; inset: 0; } .slide .pic.bleed .noimg { height: 100%; }
.slide .ibox { position: absolute; right: 6cqw; top: 6cqw; width: 34cqw; max-height: 44cqw; overflow: hidden; background: var(--t-bg, #fff); color: var(--t-fg, #191919); border-radius: 1.2cqw; padding: 2.6cqw; display: flex; flex-direction: column; gap: 1.6cqw; }
/* Daten-Folien: Tabelle, Diagramm, Karten, Zeitstrahl (Farben aus dem Design) */
.slide .data-table, .slide .chart-wrap, .slide .cards, .slide .timeline { flex: 1; min-height: 0; }
.slide .data-table { overflow: hidden; }
.slide .data-table table { width: 100%; border-collapse: collapse; font-size: 2cqw; line-height: 1.3; }
.slide .data-table th { text-align: left; font-weight: 600; background: color-mix(in srgb, var(--t-accent, #7ddcbc) 22%, var(--t-bg, #fff)); border-bottom: .25cqw solid var(--t-accent, #7ddcbc); }
.slide .data-table th, .slide .data-table td { padding: .9cqw 1.4cqw; border-bottom: .1cqw solid color-mix(in srgb, var(--t-fg, #191919) 15%, transparent); vertical-align: top; }
.slide .chart-wrap { display: flex; align-items: center; justify-content: center; }
.slide .chart-wrap svg { width: 100%; height: 100%; max-height: 100%; }
.slide .cards { display: grid; gap: 2cqw; grid-template-columns: repeat(var(--cols, 3), 1fr); align-content: center; }
.slide .cards.n1 { --cols: 1; } .slide .cards.n2, .slide .cards.n4 { --cols: 2; } .slide .cards.n7, .slide .cards.n8 { --cols: 4; }
.slide .scard { background: color-mix(in srgb, var(--t-accent, #7ddcbc) 14%, var(--t-bg, #fff)); border-top: .5cqw solid var(--t-accent, #7ddcbc); border-radius: 1.2cqw; padding: 2cqw 2.2cqw; display: flex; flex-direction: column; gap: .8cqw; min-width: 0; }
.slide .scard b { font-size: 2.5cqw; font-weight: 600; line-height: 1.15; }
.slide .scard span { font-size: 1.9cqw; line-height: 1.4; opacity: .85; }
.slide .cards.n7 .scard b, .slide .cards.n8 .scard b { font-size: 2cqw; } .slide .cards.n7 .scard span, .slide .cards.n8 .scard span { font-size: 1.6cqw; }
.slide .timeline { list-style: none; margin: 0; padding: 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 2cqw; align-content: center; position: relative; }
.slide .timeline::before { content: ""; position: absolute; left: 0; right: 0; top: calc(50% - .2cqw); height: .4cqw; background: var(--t-accent, #7ddcbc); border-radius: 1cqw; }
.slide .timeline li { margin: 0; position: relative; display: grid; grid-template-rows: 1fr auto 1fr; justify-items: start; min-height: 26cqw; }
.slide .timeline li::before { content: ""; grid-row: 2; width: 2.2cqw; height: 2.2cqw; border-radius: 50%; background: var(--t-bg, #fff); border: .5cqw solid var(--t-accent, #7ddcbc); box-sizing: border-box; position: relative; z-index: 1; }
.slide .timeline li b { grid-row: 1; align-self: end; margin-bottom: 1.4cqw; font-size: 2.6cqw; font-weight: 600; }
.slide .timeline li span { grid-row: 3; margin-top: 1.4cqw; font-size: 1.9cqw; line-height: 1.35; }
.slide .hint { font-size: 1.8cqw; opacity: .6; }
.inspector .mono-area { font-family: var(--mono); font-size: 12.5px; }
.inspector .hint-line { margin: -4px 0 4px; }
.inspector .from-sheet { border: 1px solid var(--border); border-radius: 10px; padding: 8px 10px; }
.inspector .from-sheet summary { cursor: pointer; font-weight: 500; }
.inspector .from-sheet .stack { margin-top: 8px; }
.slide-foot { position: absolute; left: 8cqw; right: 8cqw; bottom: 3cqw; display: flex; justify-content: space-between; gap: 2cqw; font: 500 1.3cqw var(--mono); text-transform: uppercase; letter-spacing: .04em; color: inherit; opacity: .55; }
.slide-logo { position: absolute; height: 6cqw; max-width: 18cqw; object-fit: contain; } .slide-logo.pos-tr { top: 3cqw; right: 3.5cqw; } .slide-logo.pos-tl { top: 3cqw; left: 3.5cqw; } .slide-logo.pos-br { bottom: 3cqw; right: 3.5cqw; } .slide-logo.pos-bl { bottom: 3cqw; left: 3.5cqw; }
.slide-logo.pos-bl ~ .slide-foot { left: 24cqw; } .slide-logo.pos-br ~ .slide-foot { right: 24cqw; }
/* FWU-Master (shared/theme.js master: 'fwu'): Ma\xDFe aus der Vorlage, 1\u2033 = 7,5cqw, 1 pt \u2248 0,104cqw */
.slide.m-fwu { --fm-line: var(--t-accent, #fe7235); --fm-dot: max(1px, .11cqw); --fm-gap: .42cqw; font-weight: 400; }
.slide.m-fwu .fm { position: absolute; inset: 0; pointer-events: none; }
.slide.m-fwu .fm i { position: absolute; display: block; }
/* Punktlinien wie \u201EsysDot\u201C in PowerPoint: kurze Punkte mit Abstand */
.slide.m-fwu .fm-v, .slide.m-fwu .fm-n { width: var(--fm-dot); background: repeating-linear-gradient(to bottom, var(--fm-line) 0 var(--fm-dot), transparent var(--fm-dot) var(--fm-gap)); }
.slide.m-fwu .fm-h { height: var(--fm-dot); background: repeating-linear-gradient(to right, var(--fm-line) 0 var(--fm-dot), transparent var(--fm-dot) var(--fm-gap)); }
.slide.m-fwu .fm-v { left: 12.375cqw; top: 0; bottom: 0; }
.slide.m-fwu .fm-h { left: 0; right: 0; top: 50.85cqw; }
.slide.m-fwu .fm-n { left: 94.43cqw; top: 51cqw; bottom: 0; }
.slide.m-fwu .fm-logo { position: absolute; left: 93.4cqw; top: 2.4cqw; width: 3.83cqw; height: 3.83cqw; object-fit: contain; }
.slide.m-fwu .fm-ch { position: absolute; left: 1.43cqw; top: 1.95cqw; width: 9cqw; color: var(--t-accent, #fe7235); display: flex; flex-direction: column; }
/* Wie im Master: Nummern in JetBrains Mono fett, kleine Angaben in Rethink Sans Medium */
.slide.m-fwu .fm-ch b, .slide.m-fwu .fm-bignr, .slide.m-fwu .fm-nr, .slide.m-fwu .toc b { font-family: "JetBrains Mono", var(--mono); font-weight: 700; letter-spacing: 0; }
.slide.m-fwu .fm-ch span, .slide.m-fwu .fm-over, .slide.m-fwu .fm-date, .slide.m-fwu:is(.l-section, .l-sectionimg, .l-sectionnude) .fm-desc { font-weight: 500; }
.slide.m-fwu .fm-ch b { font-size: 4.375cqw; line-height: 1.15; }
.slide.m-fwu .fm-ch span { margin-top: .4cqw; padding-left: .37cqw; width: 7.5cqw; font-size: .83cqw; line-height: 1.2; overflow-wrap: anywhere; }
.slide.m-fwu .fm-foot, .slide.m-fwu .fm-nr { position: absolute; top: 52.2cqw; height: 3cqw; display: flex; align-items: center; font-size: .94cqw; color: var(--t-accent, #fe7235); white-space: nowrap; overflow: hidden; }
.slide.m-fwu .fm-foot { font-weight: 500; }
.slide.m-fwu .fm-foot { left: 16.8cqw; width: 67cqw; } .slide.m-fwu .fm-nr { left: 94.8cqw; width: 4.6cqw; justify-content: center; }
/* Inhaltsfolien: Titel 33 pt fett bei 2,24\u2033/0,76\u2033, Inhalt ab 1,92\u2033 bis 6,62\u2033 */
.slide.m-fwu .slide-in { inset: 5.7cqw 16cqw 6.6cqw 16.8cqw; gap: 1.6cqw; }
.slide.m-fwu h2 { font-size: calc(3.44cqw * var(--fs, 1)); font-weight: 700; line-height: 1.1; letter-spacing: 0; min-height: 6.6cqw; }
.slide.m-fwu .body, .slide.m-fwu .cols2 > div, .slide.m-fwu figcaption { font-size: calc(1.875cqw * var(--fs, 1)); line-height: 1.35; }
.slide.m-fwu .body h3, .slide.m-fwu .cols2 h3 { font-size: 1.1em; font-weight: 700; margin: 0 0 .4em; }
.slide.m-fwu .cols2 { gap: 4.3cqw; }
.slide.m-fwu ul { padding-left: 1.1em; } .slide.m-fwu li { margin: .15em 0; } .slide.m-fwu li::marker { color: currentColor; }
.slide.m-fwu blockquote { border-left-color: var(--t-accent); font-style: normal; font-size: calc(3cqw * var(--fs, 1)); }
.slide.m-fwu .big { color: var(--t-accent); font-weight: 700; }
.slide.m-fwu .data-table table { font-size: 1.25cqw; }
.slide.m-fwu .data-table th { background: none; border-bottom: var(--fm-dot) solid var(--t-fg, #000); font-weight: 700; }
.slide.m-fwu .data-table th, .slide.m-fwu .data-table td { border-bottom: var(--fm-dot) dotted var(--t-fg, #000); padding: .8cqw 1cqw; }
.slide.m-fwu .data-table td:first-child { font-weight: 700; }
.slide.m-fwu .cards { align-content: start; }
.slide.m-fwu .scard { background: #fef3e9; border-top: 0; border-radius: .9cqw; }
.slide.m-fwu .scard b { font-size: 1.9cqw; } .slide.m-fwu .scard span { font-size: 1.46cqw; opacity: 1; }
.slide.m-fwu .timeline::before { height: var(--fm-dot); background: none; border-top: .25cqw dotted var(--t-accent); }
/* Titelfolie: orange, Raster in Nude bei 2,38\u2033/2,11\u2033, Overhead 18 pt, Titel 44 pt */
.slide.m-fwu.l-title, .slide.m-fwu.l-section, .slide.m-fwu.l-end { --fm-line: var(--t-title-fg, #fef3e9); }
.slide.m-fwu.l-section { --fm-line: var(--t-section-fg, #fef3e9); }
.slide.m-fwu:is(.l-title, .l-titlenude) .fm-v { left: 17.85cqw; } .slide.m-fwu:is(.l-title, .l-titlenude) .fm-h { top: 15.83cqw; }
.slide.m-fwu .fm-claim { position: absolute; left: 3.3cqw; top: 4.43cqw; width: 12cqw; font-size: 1.46cqw; line-height: 1.2; color: var(--fm-line); }
.slide.m-fwu:is(.l-title, .l-titlenude, .l-section, .l-sectionimg, .l-sectionnude) .fm-logo { left: 87.9cqw; top: 2.93cqw; width: 8.85cqw; height: 8.85cqw; }
.slide.m-fwu .fm-logo2 { position: absolute; left: 4.05cqw; top: 47.5cqw; width: 8cqw; height: 6cqw; object-fit: contain; object-position: left bottom; }
.slide.m-fwu .fm-date { position: absolute; right: 3.2cqw; top: 52.4cqw; font-size: .94cqw; color: var(--fm-line); }
.slide.m-fwu:is(.l-title, .l-titlenude) .slide-in { inset: 21.15cqw 19cqw 9cqw 22.9cqw; justify-content: flex-start; gap: 1cqw; }
.slide.m-fwu:is(.l-title, .l-titlenude) h1 { font-size: calc(4.58cqw * var(--fs, 1)); font-weight: 700; letter-spacing: 0; line-height: 1.1; }
.slide.m-fwu .fm-over { font-size: calc(1.875cqw * var(--fs, 1)); line-height: 1.3; min-height: 2.4cqw; } .slide.m-fwu .fm-over p { margin: 0; }
/* Kapitel: orange, Raster bei 4,06\u2033/2,54\u2033, Nummer 110 pt wei\xDF, Titel 32 pt, Beschreibung 12 pt */
.slide.m-fwu:is(.l-section, .l-sectionimg, .l-sectionnude) .fm-v { left: 30.45cqw; } .slide.m-fwu:is(.l-section, .l-sectionimg, .l-sectionnude) .fm-h { top: 19.05cqw; }
.slide.m-fwu .fm-bignr { position: absolute; left: 5.7cqw; top: 3.2cqw; font-size: 11.46cqw; line-height: 1; color: #ffffff; }
.slide.m-fwu:is(.l-section, .l-sectionimg, .l-sectionnude) .slide-in { inset: 34.6cqw 5cqw 5cqw 5.7cqw; display: grid; grid-template-columns: 23.7cqw 29.7cqw; column-gap: 7.8cqw; align-items: start; justify-content: start; }
.slide.m-fwu:is(.l-section, .l-sectionimg, .l-sectionnude) h1 { font-size: calc(3.33cqw * var(--fs, 1)); font-weight: 700; letter-spacing: 0; line-height: 1.1; overflow-wrap: break-word; }
.slide.m-fwu .fm-desc { font-size: calc(1.25cqw * var(--fs, 1)); line-height: 1.35; }
.slide.m-fwu.l-section .fm-desc { margin-top: -3cqw; }
/* Abschlussfolie: Raster bei 10,18\u2033/2,29\u2033, \u201EDanke\u201C 60 pt, Text 12 pt, Anschrift unten rechts 10 pt */
.slide.m-fwu.l-end { background: var(--t-title-bg, #f07538); color: var(--t-title-fg, #fef3e9); }
.slide.m-fwu.l-end .fm-v { left: 76.35cqw; } .slide.m-fwu.l-end .fm-h { top: 17.2cqw; }
.slide.m-fwu.l-end .fm-logo { left: 82.9cqw; top: 4.8cqw; width: 9.15cqw; height: 9.15cqw; }
.slide.m-fwu.l-end .slide-in { inset: 8.1cqw 26cqw 4cqw 8.7cqw; display: block; }
.slide.m-fwu.l-end h1 { font-size: calc(6.25cqw * var(--fs, 1)); font-weight: 700; letter-spacing: 0; line-height: 1; min-height: 11.5cqw; }
.slide.m-fwu.l-end .fm-desc { margin-top: 6cqw; width: 18.5cqw; }
.slide.m-fwu .fm-addr { position: absolute; left: 70.2cqw; top: 34.4cqw; width: 21cqw; font-size: calc(1.04cqw * var(--fs, 1)); line-height: 1.6; } .slide.m-fwu .fm-addr p { margin: 0 0 .6em; }
/* FWU-Master: weitere Layouts aus template.pptx (Ma\xDFe in Zoll \xD7 7,5 = cqw) */
.slide.m-fwu.l-sectionimg { --fm-line: var(--t-section-fg, #fef3e9); }
.slide.m-fwu.l-titlenude { background: var(--t-title-fg, #fef3e9); color: var(--t-accent, #fe7235); --fm-line: var(--t-accent, #fe7235); }
.slide.m-fwu.l-sectionnude { background: var(--t-title-fg, #fef3e9); color: var(--t-fg, #000); --fm-line: var(--t-accent, #fe7235); }
.slide.m-fwu.l-sectionnude .fm-bignr { color: var(--t-fg, #000); }
/* Kapitel mit Bild: Bild 4,95\u2033/1,61\u2033, 5,53\u2033 \xD7 3,66\u2033; Beschreibung darunter bei 5,27\u2033 */
.slide.m-fwu:is(.l-sectionimg, .l-sectionnude) .fm-desc { margin-top: 4.95cqw; }
.slide.m-fwu .fm-pic { position: absolute; left: 31.4cqw; top: -22.5cqw; width: 41.5cqw; height: 27.45cqw; flex: none; }
.slide.m-fwu .fm-pic img { width: 100%; height: 100%; object-fit: cover; }
.slide.m-fwu .fm-pic .noimg { background: color-mix(in srgb, currentColor 12%, transparent); color: inherit; font-size: 1.25cqw; }
/* Inhaltsverzeichnis: Nummern 40 pt bei 2,24\u2033, Titel 19 pt bei 5,69\u2033, Zeilen alle 0,87\u2033 */
.slide.m-fwu .toc { font-size: 1.98cqw; flex: none; margin-top: -1.2cqw; }
.slide.m-fwu .toc li { grid-template-columns: 25.9cqw 1fr auto; height: 6.55cqw; padding: 0; gap: 0; align-items: center; border-bottom: var(--fm-dot) dotted var(--t-fg, #000); width: 67.2cqw; }
.slide.m-fwu .toc b { font-size: 4.17cqw; color: var(--t-fg, #000); line-height: 1; }
.slide.m-fwu .toc span { font-weight: 400; } .slide.m-fwu .toc i { font-size: 1.25cqw; color: var(--t-accent, #fe7235); padding-left: 2cqw; }
/* Text mit Quellen: Text 14 pt, 5,75\u2033 breit; Quellen 8 pt bei 11,63\u2033 ab 3,09\u2033, je 1,07\u2033 */
.slide.m-fwu.l-sources .srcwrap { display: block; }
.slide.m-fwu.l-sources .body { font-size: calc(1.46cqw * var(--fs, 1)); width: 43.1cqw; }
.slide.m-fwu .srcs { position: absolute; left: 70.4cqw; top: 17.5cqw; width: 10.9cqw; font-size: calc(.83cqw * var(--fs, 1)); line-height: 1.25; }
.slide.m-fwu .srcs li { min-height: 6.5cqw; margin: 0 0 1.5cqw; } .slide.m-fwu .srcs li::marker { color: var(--t-accent, #fe7235); font-weight: 700; }
/* Plakativer Text: 20 pt, 7,49\u2033 breit */
.slide.m-fwu .stmt { font-size: calc(2.08cqw * var(--fs, 1)); line-height: 1.35; width: 56.2cqw; }
/* Text und Galerie: Kacheln 2,56\u2033 \xD7 1,77\u2033 in Nude, Abstand 0,52\u2033/0,49\u2033 */
.slide.m-fwu .gal { flex: none; grid-template-columns: repeat(3, 19.2cqw); grid-auto-rows: 13.3cqw; column-gap: 3.9cqw; row-gap: 3.7cqw; margin-top: -.4cqw; }
.slide.m-fwu .gtile { background: #fef3e9; border-radius: .9cqw; font-size: 1.46cqw; justify-content: flex-start; padding: .9cqw 1cqw; }
.slide.m-fwu .gtile b, .slide.m-fwu .gtile strong { display: block; font-size: 1.9cqw; }
.slide.m-fwu .gtile.has-img { justify-content: flex-end; }
/* Bild und Text (im Original \u201EBenutzerdefiniert\u201C): Bild 2,24\u2033/1,14\u2033, 5,2\u2033 \xD7 4,86\u2033; Text 8,04\u2033, 3,85\u2033 breit, 12 pt */
.slide.m-fwu.l-imagetext .slide-in { inset: 8.55cqw 10.8cqw 11.25cqw 16.8cqw; }
.slide.m-fwu .imgtext { grid-template-columns: 39cqw 28.9cqw; gap: 4.5cqw; }
.slide.m-fwu .imgtext .itx { gap: 1.2cqw; } .slide.m-fwu .imgtext h2 { min-height: 0; font-size: calc(2.5cqw * var(--fs, 1)); }
.slide.m-fwu .imgtext .body { font-size: calc(1.25cqw * var(--fs, 1)); }
/* Bildseite mit Textbox: Bild \xFCber die ganze Folie, wei\xDFer Kasten 7,94\u2033/1,11\u2033, 4,25\u2033 \xD7 4,87\u2033 */
.slide.m-fwu.l-imagebox .slide-in { inset: 0; }
.slide.m-fwu.l-imagebox .fm { z-index: 1; }
.slide.m-fwu.l-imagebox .fm-ch { color: var(--t-fg, #000); }
.slide.m-fwu.l-imagebox .fm-nr { color: var(--t-fg, #000); }
.slide.m-fwu .ibox { left: 59.55cqw; right: auto; top: 8.33cqw; width: 31.9cqw; height: 36.5cqw; max-height: none; padding: 2cqw 2.8cqw; border-radius: 1.4cqw; background: #ffffff; color: var(--t-fg, #000); gap: 1.4cqw; }
.slide.m-fwu .ibox h2 { min-height: 8.25cqw; font-size: calc(2.9cqw * var(--fs, 1)); }
.slide.m-fwu .ibox .body { font-size: calc(1.46cqw * var(--fs, 1)); }

.present { position: fixed; inset: 0; background: #000; z-index: 100; display: grid; place-items: center; cursor: pointer; }
.present .slide { width: min(100vw, calc(100vh * 16 / 9)); }
.present .pnr { position: fixed; right: 16px; bottom: 12px; color: #aaa; font-size: 13px; }
.present .pblank { position: fixed; inset: 0; z-index: 2; } .present .pblank.black { background: #000; } .present .pblank.white { background: #fff; }
.present .pend { color: #aaa; }
.present .slide.tr-fade { animation: tr-fade .45s ease both; } .present .slide.tr-slide { animation: tr-slide .45s cubic-bezier(.2,.7,.2,1) both; } .present .slide.tr-zoom { animation: tr-zoom .45s cubic-bezier(.2,.7,.2,1) both; }
@keyframes tr-fade { from { opacity: 0 } } @keyframes tr-slide { from { transform: translateX(8%); opacity: 0 } } @keyframes tr-zoom { from { transform: scale(.92); opacity: 0 } }
@media (prefers-reduced-motion: reduce) { .present .slide[class*="tr-"] { animation: none; } }
.dropdown { position: relative; } .dropdown > summary { list-style: none; cursor: pointer; } .dropdown > summary::-webkit-details-marker { display: none; }
/* Excalidraw hat ein eigenes .dropdown-menu (Hauptmen\xFC des Whiteboards) */
.dropdown-menu:not(.excalidraw *) { position: absolute; right: 0; top: calc(100% + 6px); z-index: 20; display: flex; flex-direction: column; align-items: stretch; gap: 2px; padding: 6px; min-width: 190px; background: var(--panel); border: 1px solid var(--border); border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.18); }
.dropdown-menu .btn { justify-content: flex-start; text-align: left; }
.seg { display: flex; gap: 4px; } .seg .btn.on { background: var(--text); color: var(--bg); }
.presets { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.preset { display: flex; flex-direction: column; gap: 4px; align-items: stretch; padding: 4px; border: 1px solid var(--border); border-radius: 8px; background: transparent; color: var(--text); font: inherit; font-size: 12px; cursor: pointer; }
.preset.on { outline: 2px solid var(--accent-text); outline-offset: 1px; }
.preset .sw { position: relative; display: flex; align-items: center; aspect-ratio: 16 / 9; border-radius: 4px; overflow: hidden; border: 1px solid var(--border); }
.preset .sw b { height: 100%; width: 45%; display: grid; place-items: center; font-weight: 500; } .preset .sw i { position: absolute; right: 10%; bottom: 18%; width: 30%; height: 10%; border-radius: 2px; }
.colors { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px; }
.inspector .color { display: flex; flex-direction: row; align-items: center; gap: 6px; font-size: 12px; } .color input { width: 28px; height: 24px; padding: 0; border: 1px solid var(--border); border-radius: 6px; background: none; flex: none; }
.check { display: flex; align-items: center; gap: 8px; flex-direction: row; }
.warn { background: #fff7e0; color: #6b4e00; border: 1px solid #f1d58a; border-radius: 8px; padding: 6px 8px; }
.logo-prev { max-height: 36px; max-width: 120px; vertical-align: middle; background: repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 0 0 / 10px 10px; border-radius: 4px; }
/* Direkt auf der Folie bearbeiten */
.stage [data-field] { cursor: text; border-radius: .4cqw; outline: 1px dashed transparent; outline-offset: .6cqw; transition: outline-color .15s; }
.stage [data-field]:hover, .stage [data-field]:focus-visible { outline-color: color-mix(in srgb, currentColor 35%, transparent); }
.stage [data-field][contenteditable], .stage [data-field].editing { outline: 2px solid var(--t-accent, var(--accent-text)); }
.stage [data-field][data-empty]:not(.editing):empty::before, .stage [data-field][data-empty]:not(.editing):has(> :empty:only-child)::before { content: attr(data-empty); opacity: .4; }
.stage .inline-md { display: block; width: 100%; resize: none; overflow: hidden; border: 0; padding: 0; margin: 0; background: transparent; color: inherit; font: inherit; line-height: inherit; font-family: inherit; outline: none; }
.inspector .upload { align-self: flex-start; cursor: pointer; }
/* Referentenansicht (zweites Fenster) */
body.presenter { margin: 0; height: 100vh; display: grid; grid-template-columns: 1fr 34%; grid-template-rows: 1fr auto; gap: 14px; padding: 14px; box-sizing: border-box; background: #111; color: #eee; font-family: var(--sans); }
.presenter .pv-main { display: flex; flex-direction: column; gap: 6px; min-height: 0; justify-content: center; }
.presenter .pv-side { display: flex; flex-direction: column; gap: 6px; min-height: 0; }
.presenter .pv-label { font: 500 11px var(--mono); text-transform: uppercase; letter-spacing: .06em; color: #999; }
.presenter .pv-next { opacity: .85; }
.presenter .pv-notes { flex: 1; overflow: auto; font-size: 20px; line-height: 1.45; background: #1b1b1b; border-radius: 8px; padding: 12px 14px; }
.presenter .pv-notes .muted, .presenter .pv-next .muted { color: #777; }
.presenter .pv-bar { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; }
.presenter .pv-pos { font: 500 14px var(--mono); color: #bbb; } .presenter .pv-time { font-size: 22px; } .presenter .pv-clock { font: 500 16px var(--mono); color: #999; }
.presenter .spacer { flex: 1; }

/* App */
.run-pane { position: relative; display: flex; flex-direction: column; border-left: 1px solid var(--border); background: #fff; }
.run-pane iframe { flex: 1; border: 0; width: 100%; background: #fff; }
.gate { background: var(--soft); color: var(--text); padding: 12px 14px; border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 8px; font-size: 14px; }
.gate pre { max-height: 160px; overflow: auto; margin: 0; }
.applog { background: #fef2f2; color: #991b1b; padding: 6px 10px; border-bottom: 1px solid #fecaca; }

/* Eingebettet (MCP App) */
body.embed .root, body.embed .app { height: 100vh; min-height: 560px; }
@media (max-width: 760px) {
  .slides-work { grid-template-columns: 1fr; grid-template-rows: auto auto auto; overflow: auto; }
  .rail { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--border); }
  .tslot { flex: none; width: 130px; } .thumb { width: 130px; } .rail-ins { display: none; } .rail-add { width: 110px; margin-left: 0; }
  .ribbon .rb span { display: none; }
  .inspector { border-left: 0; border-top: 1px solid var(--border); }
  .tools .btn { padding: 5px 8px; }
}
span.title { width: auto; flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.top.doc { row-gap: 6px; }
@media (max-width: 760px) {
  .top { padding: 8px 12px; }
  .top.doc .btn { font-size: 11px; padding: 6px 10px; }
  .hero h1 { font-size: 36px; }
}
.mt { margin-top: 18px; }
.act { padding: 6px 0; border-top: 1px solid var(--border); line-height: 1.5; }
.act code { font-size: 11.5px; }
/* Hilfe */
main.help { max-width: 860px; }
.toc { justify-content: center; }
a.chip { text-decoration: none; }
.pill-code { font: 500 14px var(--mono); background: var(--main-10); color: var(--accent-text); padding: 10px 18px; border-radius: 999px; word-break: break-all; }
.steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
.steps li { display: flex; gap: 12px; align-items: flex-start; line-height: 1.55; }
.steps .nr { flex: none; display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 999px; background: var(--main); color: var(--on-main); font: 600 12px var(--mono); }
.help section h2 { scroll-margin-top: 16px; }
.help ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; }
/* Hilfe je Modul (server/hilfe.js) */
.help .hgruppe { scroll-margin-top: 72px; } .help .hgruppe > h2 { margin-bottom: 2px; } .help .hgruppe > h2 + p { margin: 0 0 12px; }
.help .hkarten { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.hkarte { box-sizing: border-box; height: 100%; display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); color: var(--text); text-decoration: none; }
.hkarte:hover { background: var(--seite); border-color: var(--border-strong); } .hkarte:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -1px; }
.hkarte > span:last-child { display: flex; flex-direction: column; gap: 1px; min-width: 0; } .hkarte b { font-weight: 500; font-size: 15px; }
.hsym { flex: none; display: inline-grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: var(--main-10); color: var(--accent-text); }
.hkopf { display: flex; align-items: center; gap: 14px; } .hkopf h1 { margin: 0; }
.hwofuer { font-size: 17px; line-height: 1.55; } .hseite li { line-height: 1.55; }
.htasten { margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 8px 24px; } .htasten div { display: flex; gap: 12px; align-items: baseline; } .htasten dt { min-width: 130px; } .htasten dd { margin: 0; }
@media (max-width: 759px) {
  .htasten { grid-template-columns: 1fr; }
  #werkzeuge tr { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 8px; padding: 8px 0; border-top: 1px solid var(--border); }
  #werkzeuge td { padding: 0; border: 0; } #werkzeuge td:first-child { overflow-wrap: anywhere; } #werkzeuge td:nth-child(2) { grid-row: 2; grid-column: 1 / -1; }
}
/* Papierfalt-Illustrationen */
.pf { overflow: visible; }
.pf-p1 { fill: #ffffff; } .pf-p2 { fill: #ececec; } .pf-p3 { fill: #dcdcdc; }
.pf-m1 { fill: #a8ecd4; } .pf-m2 { fill: #7ddcbc; } .pf-m3 { fill: #55c39d; } .pf-m4 { fill: #3aa582; }
.pf-w1 { fill: #ffd8a8; } .pf-w2 { fill: #f6b878; } .pf-w3 { fill: #e99a55; }
.pf-ink { fill: #b9b9b9; } .pf-eye { fill: #191919; }
.pf-shadow { fill: rgba(0,0,0,.07); }
.pf-trail { fill: none; stroke: var(--border-strong); stroke-width: 2; stroke-dasharray: 2 7; stroke-linecap: round; }
.pf polygon { stroke: rgba(0,0,0,.05); stroke-width: .5; stroke-linejoin: round; }
@media (prefers-color-scheme: dark) {
  .pf-p1 { fill: #3a3a3a; } .pf-p2 { fill: #2f2f2f; } .pf-p3 { fill: #262626; }
  .pf-m1 { fill: #6fcfae; } .pf-m2 { fill: #4fb592; } .pf-m3 { fill: #3a9878; } .pf-m4 { fill: #2b7a5f; }
  .pf-w1 { fill: #e8b47a; } .pf-w2 { fill: #cf9358; } .pf-w3 { fill: #b27640; }
  .pf-ink { fill: #6a6a6a; } .pf-eye { fill: #0d0d0d; } .pf-shadow { fill: rgba(0,0,0,.35); }
  .pf polygon { stroke: rgba(255,255,255,.04); }
}
.hero-art { width: min(100%, 620px); height: auto; margin-bottom: 4px; }
.float-a { animation: pf-float 6s ease-in-out infinite; }
.float-b { animation: pf-float 4.5s ease-in-out infinite; }
.float-c { animation: pf-float 5.2s ease-in-out .8s infinite; }
@keyframes pf-float { 50% { translate: 0 -6px; } }
@media (prefers-reduced-motion: reduce) { .float-a, .float-b, .float-c { animation: none; } }
.tile-art { display: inline-flex; width: 40px; height: 40px; }
.tile:hover .tile-art svg { transform: rotate(-4deg) scale(1.05); }
.tile-art svg { transition: transform .2s; }
.tile-top { justify-content: space-between; }
.kind-art { display: inline-flex; width: 30px; height: 30px; flex: none; }
.empty { grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px; text-align: center; }
.card-art { align-self: flex-start; margin: -6px 0 -4px -8px; }
.who { vertical-align: middle; flex: none; }
.who-cell { width: 40px; }
.act { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.tool-checks { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 4px 10px; margin: 6px 0; }
.tool-checks label { font-size: 13px; gap: 6px; }
.rights .stack { gap: 4px; }
input[type=checkbox], input[type=radio] { accent-color: var(--accent-text); }
.side p { margin: 0; }
.wide-form { width: 100%; } .wide-form input[name=t] { flex: 1; }

/* \xC4nderungsprotokoll */
.changes { margin: 0 auto 16px; max-width: 760px; }
.changes h2 { display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; margin-top: 0; }
.changes ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
.changes li { display: flex; gap: 10px; align-items: baseline; line-height: 1.5; }
.changes .badge { flex: none; min-width: 72px; justify-content: center; text-align: center; }
.chg-neu { background: var(--main-10); border-color: var(--main); }
.chg-behoben { }

/* Audio-Huddle */
.huddle-btn .hcount { display: inline-grid; place-items: center; min-width: 18px; height: 18px; margin-left: 4px; border-radius: 9px; background: var(--on-main); color: var(--main); font-size: 11px; }
.huddle-btn.live { color: var(--on-main); background: var(--main); }
.huddle-btn.live::first-letter { color: #e5484d; }
.huddle-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; padding: 8px 16px; border-bottom: 1px solid var(--border); background: var(--main-10); }
.huddle-bar .hlabel { font: 500 11px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.huddle-bar .hpeople { display: flex; align-items: center; gap: 6px 8px; flex-wrap: wrap; }
.huddle-bar .hp { position: relative; display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--c); color: #fff; font-size: 11px; font-weight: 600; transition: box-shadow .12s; }
.huddle-bar .hp.talk { box-shadow: 0 0 0 3px var(--bg), 0 0 0 5px var(--main); }
.huddle-bar .hp.muted { opacity: .6; }
.huddle-bar .hp i { position: absolute; right: -4px; bottom: -4px; font-style: normal; font-size: 11px; background: var(--bg); color: var(--danger); border-radius: 50%; line-height: 1; padding: 1px; }
.huddle-bar .hn { font-size: 13px; margin-right: 6px; }
@media (prefers-reduced-motion: reduce) { .huddle-bar .hp { transition: none; } }

.chg-media { margin: 16px 0 0; }
.chg-media img, .chg-media video { display: block; width: 100%; height: auto; border: 1px solid var(--border); border-radius: 12px; background: var(--bg); }
.chg-media figcaption { margin-top: 6px; }
.only-dark { display: none !important; }
@media (prefers-color-scheme: dark) { .only-dark { display: block !important; } .only-light { display: none !important; } }

/* Formatierleiste im Text-Editor */
.editor-pane { display: flex; flex-direction: column; }
.editor-pane .cm-editor { flex: 1; min-height: 0; }
.fmtbar { position: sticky; top: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 0; max-width: 820px; width: 100%; margin: 10px auto 0; padding: 4px; background: var(--panel); border: 1px solid var(--border); border-radius: 12px; box-shadow: var(--shadow); }
.fmt { flex: none; min-width: 30px; height: 30px; padding: 0 4px; border: 0; border-radius: 8px; background: transparent; color: var(--text); font: 500 14px var(--sans); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.fmt.mono { font: 500 12px var(--mono); }
.fmt:hover { background: var(--gray); } .fmt[aria-pressed="true"]:not(.fmt-auge) { background: var(--main-10); color: var(--accent-text); } .fmt > span[aria-hidden] { display: contents; } .auge-text { display: none; }
.fmt:focus-visible, .fmt-h:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 1px; }
.fmt-h { flex: none; height: 30px; border: 0; border-radius: 8px; background: transparent; color: var(--text); font: 500 13px var(--sans); padding: 0 6px; cursor: pointer; }
.fmt-h:hover { background: var(--gray); }
.fmt-sep { flex: none; width: 1px; height: 18px; background: var(--border-strong); margin: 0 3px; }
@media (max-width: 760px) { .fmtbar { margin-top: 6px; gap: 0; } }
.md li:has(> input[type=checkbox]) { list-style: none; margin-left: -1.2em; }

/* Vorschaubild auf den Kacheln */
.tile-thumb { margin: -16px -16px 4px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: var(--radius) var(--radius) 0 0; border-bottom: 1px solid var(--border); background: var(--bg); }
.tile-thumb img { width: 100%; height: 100%; display: block; object-fit: cover; transition: transform .25s; }
.tile:hover .tile-thumb img { transform: scale(1.03); }
.tile:has(.tile-thumb) .tile-art { width: 28px; height: 28px; }
/* Tabelle: Kontextmen\xFC (Rechtsklick) und Men\xFC \u201EZeilen & Spalten\u201C */
.sheet-work { position: relative; }
.ctx-menu { position: absolute; right: auto; top: 0; min-width: 240px; }
.dropdown-menu:not(.excalidraw *) hr { border: 0; border-top: 1px solid var(--border); margin: 4px 2px; }
.grid th:not(.corner) { cursor: pointer; user-select: none; }
.grid th:not(.corner):hover { color: var(--text); }

/* \xD6ffentlicher Link (nur lesen) */
.pub-badge { color: var(--accent-text); border-color: var(--accent-text); }
.copy-row input { flex: 1; min-width: 0; font-family: var(--mono); font-size: 12px; }
.pub-form > summary { list-style: none; display: inline-flex; }
.pub-form > summary::-webkit-details-marker { display: none; }
.warn ul { margin: 6px 0 0; padding-left: 18px; }
.warn li + li { margin-top: 4px; }
.pub-top .brand { flex: none; }
.pub-title { font-size: 17px; font-weight: 500; margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pub-note { text-align: center; margin: 10px 16px 0; }
.pub { padding: 20px; display: flex; flex-direction: column; align-items: center; gap: 20px; }
.pub-md { width: 100%; max-width: 820px; background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px 32px; }
.pub-stage { max-width: 960px; }
.pub-folie { width: 100%; max-width: 960px; aspect-ratio: 16 / 9; display: grid; place-items: center; background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
.pub-folie img { display: block; width: 100%; height: 100%; }
.present .pub-vollbild { width: 100vw; height: 100vh; object-fit: contain; }
.present .pub-wartet { color: #aaa; }
.pub-grid { flex: none; max-width: 100%; max-height: 75vh; border: 1px solid var(--border); border-radius: var(--radius); }
.pub-grid td { cursor: default; }
.pub-views { width: 100%; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
.pub-view h2 { font-size: 16px; margin: 0; }
@media (max-width: 760px) { .pub { padding: 10px; } .pub-md { padding: 16px; } }
/* Hauptnavigation (#8) */
main > section > h1 { margin: 8px 0 18px; }
/* Suche (#1) */
.hits { display: flex; flex-direction: column; gap: 2px; }
.hit { display: flex; gap: 12px; align-items: flex-start; padding: 10px 12px; border-radius: 12px; color: var(--text); text-decoration: none; }
.hit:hover, .hit:focus-visible { background: var(--gray); }
.hit-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.hit-title { font-weight: 500; }
.hit-snip { overflow-wrap: anywhere; }
.hit-when { white-space: nowrap; }
.hit mark { background: color-mix(in srgb, #7ddcbc 45%, transparent); color: inherit; border-radius: 3px; padding: 0 1px; }
.top .me { white-space: nowrap; }
/* Tabelle: Spaltenfilter (#5) */
.grid td.has-f { position: relative; padding-right: 22px; }
.grid .fbtn { position: absolute; right: 2px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; border: 1px solid var(--border); border-radius: 4px; background: var(--panel); color: var(--muted); line-height: 0; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.grid .fbtn:hover { color: var(--text); }
.grid .fbtn.on { background: var(--accent, #7ddcbc); border-color: transparent; color: #191919; }
.grid tr.filter-head td { font-weight: 600; }
.grid th.gap-below { box-shadow: inset 0 -2px 0 var(--accent, #7ddcbc); }
#filterbtn.on { background: color-mix(in srgb, #7ddcbc 30%, var(--gray)); }
.filter-pop { left: 0; right: auto; top: 0; width: 260px; gap: 8px; padding: 10px; }
.filter-pop .fsort { gap: 4px; }
.filter-pop .fq { width: 100%; }
.filter-pop .fvals { max-height: 240px; overflow: auto; display: flex; flex-direction: column; gap: 4px; padding: 2px; }
.filter-pop .fvals label { justify-content: flex-start; gap: 8px; }
.filter-pop .fvals label span:first-of-type { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.filter-pop .row { flex-wrap: nowrap; align-items: center; }
/* Tabelle: Auswahl-Spalten */
.grid td.has-s { padding-right: 24px; }
.grid td .db-chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: middle; line-height: 18px; padding: 1px 9px; }
.grid .sbtn { position: absolute; right: 3px; top: 50%; transform: translateY(-50%); width: 18px; height: 18px; border: 0; border-radius: 4px; background: transparent; color: var(--muted); line-height: 0; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; opacity: 0; }
.grid td:hover .sbtn, .grid td.sel .sbtn { opacity: 1; }
.grid .sbtn:hover { background: var(--gray); color: var(--text); }
.grid td.misfit { text-decoration: underline wavy var(--danger); text-decoration-thickness: 1px; text-underline-offset: 3px; }
.dropdown-menu.select-pick, .dropdown-menu.select-form { left: 0; right: auto; top: 0; gap: 8px; padding: 12px; max-width: calc(100% - 16px); }
.select-pick { width: 240px; }
.select-pick .pq { width: 100%; }
.select-pick .plist { max-height: 240px; overflow: auto; display: flex; flex-direction: column; gap: 2px; }
.select-pick [role="option"] { padding: 5px 6px; border-radius: 8px; cursor: pointer; }
.select-pick [role="option"] .db-chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: middle; }
.select-pick [role="option"]:hover { background: var(--gray); }
.select-pick [aria-selected="true"] { background: var(--main-10); }
.select-pick .row, .select-form .row, .so-row { flex-wrap: nowrap; align-items: center; }
.select-form { width: 360px; }
.so-list { display: flex; flex-direction: column; gap: 6px; max-height: 260px; overflow: auto; padding: 2px; }
.so-row { display: flex; gap: 4px; }
.so-row .so-color { flex: none; width: 92px; min-width: 0; border: 0; padding: 5px 8px; font-size: 12.5px; }
.so-row .so-text { flex: 1; min-width: 0; }
.so-row .btn { padding: 4px 7px; flex: none; }
.select-form .so-from { flex-direction: row; align-items: center; gap: 6px; white-space: nowrap; }
.select-form .so-first { width: 72px; }
.select-form .error { margin: 0; } .select-form .error:empty { display: none; }
.sheet-note { position: absolute; z-index: 30; max-width: min(340px, calc(100% - 16px)); padding: 8px 12px; border-radius: 10px; background: var(--text); color: var(--bg); font-size: 13px; box-shadow: var(--shadow); }
/* Personen verwalten (#4) */
.badge.danger { color: var(--danger); border-color: var(--danger); }
.btn.danger-text { color: var(--danger-text); }
table.people td { vertical-align: middle; }
table.people tr.blocked td:first-child { opacity: .6; }
.row-actions { display: flex; gap: 4px; flex-wrap: wrap; justify-content: flex-end; align-items: center; }
.row-actions form { margin: 0; }
.row-actions select { padding: 4px 8px; width: auto; max-width: 160px; }
@media (prefers-color-scheme: dark) { .warn { background: #3a2f10; color: #f5d98a; border-color: #6b5520; } }
/* Weitere Diagramme (#3) */
.chart .area { fill-opacity: .22; stroke: none !important; }
.chart .dot { fill-opacity: .8; }
.chart .kpi-v { font-size: 64px; font-weight: 600; fill: currentColor; }
.chart .kpi-l { font-size: 14px; fill: var(--muted); }
.chart .kpi-r { font-size: 22px; font-weight: 600; fill: currentColor; }
.chart .kpi-d { font-size: 14px; fill: var(--muted); } .chart .kpi-d.up { fill: #2a9d78; } .chart .kpi-d.down { fill: #e5484d; }
.grid td.tinted { background-image: linear-gradient(var(--tint), var(--tint)); }
/* Bedingte Formatierung: Farben wie .db-chip */
.grid td.cf { background-image: linear-gradient(var(--cf), var(--cf)); color: var(--text); }
.grid td.cf-b, .db-chip.cf-b { font-weight: 700; }
.grid td[data-cf="0"] { --cf: color-mix(in srgb, #2a9d78 22%, transparent); } .grid td[data-cf="1"] { --cf: color-mix(in srgb, #4f7cff 22%, transparent); }
.grid td[data-cf="2"] { --cf: color-mix(in srgb, #f08c3a 25%, transparent); } .grid td[data-cf="3"] { --cf: color-mix(in srgb, #b5179e 20%, transparent); }
.grid td[data-cf="4"] { --cf: color-mix(in srgb, #8a8a8a 25%, transparent); } .grid td[data-cf="5"] { --cf: color-mix(in srgb, #d4a72c 28%, transparent); }
.grid td[data-cf="6"] { --cf: color-mix(in srgb, #17a2b8 22%, transparent); } .grid td[data-cf="7"] { --cf: color-mix(in srgb, #e5484d 22%, transparent); }
.vpart { display: contents; }
.fmt-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.fmt-list li { display: flex; align-items: center; gap: 2px; margin: 0; }
.fmt-list .btn { flex: none; padding: 4px 7px; }
.fmt-list .btn:disabled { opacity: .35; }
.fmt-rule { flex: 1; min-width: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; padding: 6px; border: 0; border-radius: 8px; background: transparent; color: var(--text); font: inherit; font-size: 14px; text-align: left; cursor: pointer; }
.fmt-rule:hover { background: var(--gray); }
.fmt-text { min-width: 0; overflow-wrap: anywhere; }
.fmt-look { align-items: center; gap: 16px; }
.fmt-look .fmt-color { flex-direction: row; align-items: center; gap: 8px; }
.fmt-look .fmt-color select { width: auto; border: 0; padding: 5px 10px; }
.fmt-form .error:empty, .fmt-form #fhits:empty { display: none; }
.scale-legend { display: flex; align-items: center; gap: 8px; }
.scale-bar { flex: 1; height: 12px; border-radius: 6px; border: 1px solid var(--border); }
.email-edit summary { list-style: none; cursor: pointer; }
.email-edit summary::-webkit-details-marker { display: none; }
.email-edit[open] form { margin-top: 4px; }
.email-edit input { padding: 4px 8px; width: 220px; }
/* Datenbank (#6) */
.db-work { position: relative; display: flex; min-height: 0; overflow: hidden; }
.db-main { flex: 1; min-width: 0; overflow: auto; }
.db-work[data-view="table"] .db-board, .db-work[data-view="board"] .db-table-wrap { display: none; }
.db-table-wrap { padding: 12px 16px 40px; }
.dbt { border-collapse: separate; border-spacing: 0; min-width: 100%; font-size: 14px; }
.dbt th, .dbt td { border-bottom: 1px solid var(--border); padding: 0 10px; height: 36px; text-align: left; white-space: nowrap; max-width: 320px; overflow: hidden; text-overflow: ellipsis; }
.dbt th { position: sticky; top: 0; background: var(--bg); z-index: 1; font-weight: 500; color: var(--muted); }
.dbt th.num, .dbt td.t-number { text-align: right; font-variant-numeric: tabular-nums; }
.dbt td { cursor: text; }
.dbt td:focus { outline: 2px solid var(--accent); outline-offset: -2px; }
.dbt td.t-checkbox { cursor: default; }
.dbt tr:hover td { background: color-mix(in srgb, var(--gray) 45%, transparent); }
.dbt tr.open td { background: var(--main-10); }
.dbt .rowh { width: 34px; padding: 0 4px; }
.dbt .addcol { width: 40px; }
.dbt .addrow td { border-bottom: 0; }
.db-fh { all: unset; cursor: pointer; display: inline-flex; gap: 6px; align-items: center; color: var(--muted); font: 500 13px var(--sans); }
.db-fh:hover { color: var(--text); }
.db-ti { font: 500 11px var(--mono); }
.db-open { all: unset; cursor: pointer; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; color: var(--muted); }
.db-open:hover { background: var(--gray); color: var(--text); }
.db-in { width: 100%; min-width: 120px; padding: 4px 6px; font: inherit; }
.db-chip { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 12.5px; background: var(--gray); color: var(--text); white-space: nowrap; }
.db-chip[data-c="0"] { background: color-mix(in srgb, #2a9d78 22%, transparent); } .db-chip[data-c="1"] { background: color-mix(in srgb, #4f7cff 22%, transparent); }
.db-chip[data-c="2"] { background: color-mix(in srgb, #f08c3a 25%, transparent); } .db-chip[data-c="3"] { background: color-mix(in srgb, #b5179e 20%, transparent); }
.db-chip[data-c="4"] { background: color-mix(in srgb, #8a8a8a 25%, transparent); } .db-chip[data-c="5"] { background: color-mix(in srgb, #d4a72c 28%, transparent); }
.db-chip[data-c="6"] { background: color-mix(in srgb, #17a2b8 22%, transparent); } .db-chip[data-c="7"] { background: color-mix(in srgb, #e5484d 22%, transparent); }
.db-chip[data-c="none"] { background: transparent; border: 1px dashed var(--border-strong); color: var(--muted); }
.db-person::before { content: '\u263A '; color: var(--muted); }
.db-empty { padding: 24px; text-align: center; }
.db-board { display: flex; gap: 14px; padding: 14px 16px 40px; align-items: flex-start; min-height: 100%; }
.db-col { flex: 0 0 272px; display: flex; flex-direction: column; gap: 8px; background: color-mix(in srgb, var(--gray) 45%, transparent); border-radius: 12px; padding: 10px; border: 2px solid transparent; }
.db-col.drop { border-color: var(--accent); }
.db-col header { display: flex; justify-content: space-between; align-items: center; padding: 2px 2px 4px; }
.db-cards { display: flex; flex-direction: column; gap: 8px; min-height: 8px; }
.db-card { background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; cursor: grab; box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.db-card:hover { border-color: var(--border-strong); }
.db-card.open { border-color: var(--accent); }
.db-card.dragging { opacity: .4; }
.db-card b { font-weight: 500; overflow-wrap: anywhere; }
.db-detail { width: min(420px, 100%); border-left: 1px solid var(--border); background: var(--panel); overflow: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px; }
.db-detail .db-dtitle { font-size: 17px; overflow-wrap: anywhere; }
.db-fields { display: flex; flex-direction: column; gap: 8px; }
.db-fields label { display: grid; grid-template-columns: 130px 1fr; align-items: center; gap: 8px; }
.db-fields label > span:first-child { color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.db-fields input[type=checkbox] { justify-self: start; width: auto; min-width: 0; }
.db-page textarea { width: 100%; font: 14px/1.5 var(--mono); resize: vertical; }
.db-pop { width: 280px; gap: 8px; padding: 12px; }
.db-pop .row { flex-wrap: wrap; gap: 4px; }
.db-group { flex-direction: row !important; align-items: center; gap: 6px !important; }
.db-group select { width: auto; padding: 4px 8px; }
@media (max-width: 760px) { .db-detail { position: absolute; inset: 0; width: auto; z-index: 5; } .db-col { flex-basis: 240px; } }
.pub-db{overflow-x:auto;padding:0;margin:16px auto;max-width:100%;width:max-content}.pub-db .dbt td,.pub-db .dbt th{padding:8px 12px}

/* ---------- Lerneinheit ---------- */
.lu-work { position: relative; display: flex; min-height: 0; overflow: hidden; }
.lu-cb { display: inline-flex !important; flex-direction: row !important; align-items: center; gap: 6px; font-size: 14px; cursor: pointer; }
.lu-cb.small { font-size: 12.5px; color: var(--muted); }
.lu-cb input { width: auto; margin: 0; }
.lu-zchip { display: inline-flex !important; flex-direction: row !important; align-items: center; gap: 0; font: 500 11.5px var(--mono); padding: 2px 8px; border-radius: 999px; border: 1px dashed var(--border-strong); color: var(--muted); cursor: pointer; margin-right: 2px; }
.lu-zchip input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.lu-zchip.on { background: var(--main-10); border: 1px solid var(--main); color: var(--text); }
.lu-zchip:focus-within { outline: 2px solid var(--accent); }
.lu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px; flex: 1; min-width: 0; }
.lu-f { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.lu-f.wide { grid-column: 1 / -1; }
.lu-f.bool { justify-content: flex-end; }
.lu-l { font-size: 12.5px; color: var(--muted); display: inline-flex !important; flex-direction: row !important; gap: 4px; align-items: center; }
.lu-req { color: var(--danger); }
.lu-f input, .lu-f select, .lu-f textarea, .lu-sec-title { width: 100%; font: 14px var(--sans); }
.lu-f textarea { resize: vertical; line-height: 1.45; }
.lu-f textarea.mono { font: 13px var(--mono); }
.lu-f .bad, textarea.bad { outline: 2px solid var(--danger); }
.lu-obj, .lu-objs { border: 1px solid var(--border); border-radius: 10px; padding: 8px 10px; margin: 0; min-width: 0; }
.lu-obj legend, .lu-objs legend { font-size: 12.5px; color: var(--muted); padding: 0 4px; }
.lu-row { display: flex; gap: 8px; align-items: flex-start; padding: 6px 0; border-bottom: 1px dashed var(--border); }
.lu-row:last-of-type { border-bottom: 0; }
.lu-rown { font: 600 12px var(--mono); color: var(--muted); padding-top: 26px; width: 16px; text-align: right; }
.lu-rowact { display: inline-flex; padding-top: 20px; }
.lu-more summary { cursor: pointer; color: var(--muted); font-size: 13px; padding: 4px 0; }
.lu-more[open] { display: flex; flex-direction: column; gap: 8px; }
.lu-num { display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--main-10); color: var(--accent-text); font: 700 13px var(--mono); flex: none; }
.lu-warn ul { margin: 6px 0 0; padding: 6px 10px 6px 26px; font-size: 12.5px; color: #8a5a00; background: #fff7e0; border-radius: 8px; }
.lu-warn:empty { display: none; }
.lu-chip { display: inline-block; padding: 1px 8px; border-radius: 999px; font-size: 11.5px; background: var(--gray); color: var(--text); white-space: nowrap; }
.lu-chip.ki { background: color-mix(in srgb, #8b5cf6 18%, transparent); }
.lu-chip.sol { background: color-mix(in srgb, #f4d35e 45%, transparent); }
.lu-chip.lv-basis { background: color-mix(in srgb, #2a9d78 22%, transparent); }
.lu-chip.lv-standard { background: color-mix(in srgb, #4f7cff 22%, transparent); }
.lu-chip.lv-erweitert { background: color-mix(in srgb, #b5179e 20%, transparent); }
/* Ansicht (Vorschau, \xF6ffentlicher Link) */
.lu-doc { max-width: 760px; margin: 0 auto; padding: 24px 24px 120px; font-size: 16px; line-height: 1.6; }
.lu-head h1 { font-size: 30px; line-height: 1.2; margin: 4px 0; }
.lu-kicker { font: 500 12.5px var(--mono); text-transform: uppercase; letter-spacing: .05em; color: var(--muted); margin: 0; }
.lu-sub { color: var(--muted); margin: 0 0 8px; font-size: 18px; }
.lu-ziele { background: var(--main-10); border-radius: 14px; padding: 10px 16px; margin: 14px 0; }
.lu-ziele h2 { font-size: 14px; margin: 4px 0; }
.lu-ziele ul { margin: 4px 0; padding-left: 20px; }
.lu-sec > h2 { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 32px 0 10px; }
.lu-tag { font: 600 11px var(--mono); text-transform: uppercase; background: var(--gray); padding: 2px 8px; border-radius: 999px; }
.lu-b { margin: 12px 0; }
.lu-b.box, .lu-b.task, .lu-b.merk, .lu-b.lk-note { border: 1px solid var(--border); border-radius: 14px; padding: 12px 16px; background: var(--panel); }
.lu-b.merk { background: var(--main-10); border-color: var(--main); font-weight: 500; }
.lu-b.lk-note, .lu-b.lu-lk { background: color-mix(in srgb, #f4d35e 14%, var(--panel)); border: 1px dashed #c9a227; border-radius: 14px; padding: 12px 16px; }
.lu-b.mat { border-left: 4px solid var(--border-strong); }
.lu-label { font: 600 11.5px var(--mono); text-transform: uppercase; letter-spacing: .05em; color: var(--accent-text); margin-bottom: 4px; }
.lu-b p:first-child, .lu-b .lu-label + p { margin-top: 0; }
.lu-b p:last-child { margin-bottom: 0; }
.lu-muted { color: var(--muted); font-size: 13.5px; margin: 6px 0 2px; }
.lu-task-h { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-bottom: 4px; }
.lu-wrong { text-decoration: line-through; text-decoration-color: var(--danger); }
.lu-right { font-weight: 500; }
.lu-fig { margin: 0; }
.lu-fig img, .lu-fig video { max-width: 100%; border-radius: 10px; display: block; }
.lu-fig figcaption { font-size: 13px; color: var(--muted); margin-top: 4px; }
.lu-lic { font-size: 11.5px; }
.lu-ph { border: 1px dashed var(--border-strong); border-radius: 10px; padding: 24px; text-align: center; color: var(--muted); }
.lu-doc pre { background: var(--gray); border-radius: 10px; padding: 10px 12px; overflow: auto; font-size: 13.5px; }
.lu-formula { font-size: 18px; text-align: center; padding: 8px; }
.lu-tw { overflow-x: auto; }
.lu-table, .lu-tf, .lu-match, .lu-self, .lu-eq { border-collapse: collapse; width: 100%; font-size: 15px; }
.lu-table th, .lu-table td, .lu-tf th, .lu-tf td, .lu-match td, .lu-self th, .lu-self td { border-bottom: 1px solid var(--border); padding: 6px 8px; text-align: left; vertical-align: top; }
.lu-tf th:not(:first-child), .lu-tf td:not(:first-child), .lu-self th:not(:first-child), .lu-self td:not(:first-child) { text-align: center; width: 70px; }
.lu-eq td { padding: 3px 6px; } .lu-eq td.r { text-align: right; }
.lu-time { list-style: none; padding: 0; border-left: 2px solid var(--main); margin-left: 6px; }
.lu-time li { padding: 0 0 10px 14px; }
.lu-when { display: block; font: 600 12.5px var(--mono); color: var(--accent-text); }
.lu-chat { display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }
.lu-say { border-radius: 14px; padding: 6px 12px; max-width: 85%; }
.lu-say.me { align-self: flex-end; background: var(--main-10); }
.lu-say.ai { align-self: flex-start; background: var(--gray); }
.lu-opts { list-style: none; padding: 0; margin: 8px 0; }
.lu-opts li { padding: 4px 0; }
.lu-opts li.ok { font-weight: 600; }
.lu-opts label { display: inline-flex !important; flex-direction: row !important; gap: 8px; align-items: baseline; cursor: pointer; font-size: 15px; }
.lu-opts input { width: auto; }
.lu-tf tr.ok td:first-child::after { content: ' (wahr)'; color: var(--accent-text); font-size: 12.5px; }
.lu-ofb { font-size: 13px; } .lu-ofb.good, .lu-fb.good { color: var(--accent-text); } .lu-ofb.bad, .lu-fb.bad { color: var(--danger); }
.lu-check { display: flex; align-items: center; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
.lu-fb { font-size: 14px; }
.lu-gaptext input { display: inline-block; width: auto; padding: 1px 6px; font-size: 15px; border-radius: 6px; }
.lu-gapin.good, .lu-short.good, .lu-num.good { outline: 2px solid var(--accent-text); }
.lu-gapin.bad, .lu-short.bad, .lu-num.bad { outline: 2px solid var(--danger); }
.lu-gap { background: color-mix(in srgb, #f4d35e 45%, transparent); border-radius: 4px; padding: 0 4px; color: inherit; }
.lu-short, .lu-num { max-width: 280px; }
.lu-words { display: flex; flex-wrap: wrap; gap: 6px; }
.lu-order { padding-left: 22px; }
.lu-order li { padding: 3px 0; }
.lu-order[data-order] li { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: var(--gray); border-radius: 8px; padding: 4px 4px 4px 10px; margin: 4px 0; }
.lu-mv { display: inline-flex; }
.lu-match select { width: auto; max-width: 100%; }
.lu-cats { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
.lu-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }
.lu-card { all: unset; cursor: pointer; min-height: 90px; border-radius: 14px; border: 1px solid var(--border); background: var(--panel); padding: 12px; display: grid; place-items: center; text-align: center; box-shadow: var(--shadow); }
.lu-card .b { display: none; } .lu-card.on .f { display: none; } .lu-card.on .b { display: block; } .lu-card.on { background: var(--main-10); }
.lu-card:focus-visible { outline: 2px solid var(--accent); }
.lu-labelimg { position: relative; display: inline-block; max-width: 100%; }
.lu-pin { position: absolute; transform: translate(-50%, -50%); width: 24px; height: 24px; border-radius: 50%; background: var(--main); color: var(--on-main); font: 700 12px var(--mono); display: grid; place-items: center; box-shadow: 0 0 0 2px #fff; }
.lu-safety { border: 1px solid var(--danger); padding: 8px 12px; margin: 8px 0; background: color-mix(in srgb, var(--danger) 6%, transparent); border-radius: 8px; }
.lu-answer { width: 100%; margin-top: 6px; }
.lu-hints details { margin-top: 6px; } .lu-hints summary { cursor: pointer; color: var(--accent-text); font-size: 14px; }
.lu-sol { background: color-mix(in srgb, #f4d35e 18%, transparent); border-radius: 8px; padding: 4px 10px; }
.lu-legend { list-style: none; padding: 0; font-size: 14px; }
@media (prefers-color-scheme: dark) {
  .lu-warn ul { background: #3a2f10; color: #f5d98a; } .lu-warnbtn { color: #f5d98a; }
  .lu-pin { box-shadow: 0 0 0 2px #000; }
}
@media (max-width: 760px) {
  .lu-doc { padding: 16px 14px 80px; }
}
.pub-einheit .lu-doc { padding-top: 8px; }
.lu-cb input[type="checkbox"] { width: 16px; height: 16px; flex: none; padding: 0; }
.lu-f.bool { align-items: flex-start; }
.lu-opts li.ok label::after { content: ' \u2713'; color: var(--accent-text); }

/* Lerneinheit: Arbeitsbereich (Gliederung | Einheit zum Ausprobieren | Inspektor) */
.lu-outline { width: 210px; flex: none; overflow: auto; padding: 14px 8px 40px 12px; border-right: 1px solid var(--border); font-size: 13px; display: flex; flex-direction: column; gap: 1px; }
.lu-outline a { display: flex; align-items: center; gap: 6px; color: var(--muted); text-decoration: none; padding: 4px 8px; border-radius: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lu-outline a:hover { background: var(--gray); color: var(--text); }
.lu-outline a.on { background: var(--main-10); color: var(--text); }
.lu-outline .lu-o-s, .lu-outline .lu-o-k { color: var(--text); font-weight: 600; margin-top: 8px; }
.lu-outline .lu-o-b { padding-left: 16px; }
.lu-outline .lu-o-b.lk { font-style: italic; }
.lu-o-n { display: inline-grid; place-items: center; min-width: 18px; height: 18px; border-radius: 50%; background: var(--main-10); color: var(--accent-text); font: 700 11px var(--mono); }
.lu-o-t { font: 600 11px var(--mono); color: var(--accent-text); }
.lu-odot { width: 7px; height: 7px; border-radius: 50%; background: #d69e00; margin-left: auto; flex: none; }
.lu-main { flex: 1; min-width: 0; overflow: auto; background: var(--bg); }
.lu-canvas { padding-top: 22px; }
.lu-x { position: relative; border-radius: 16px; padding: 6px 10px; margin: 0 -10px; outline: 1px solid transparent; transition: outline-color .12s, background .12s; cursor: pointer; }
.lu-x:hover { outline-color: var(--border-strong); }
.lu-x.sel { outline: 2px solid var(--accent-text); background: color-mix(in srgb, var(--main) 5%, transparent); }
.lu-x input, .lu-x select, .lu-x textarea, .lu-x button, .lu-x a, .lu-x summary, .lu-x label { cursor: auto; }
.lu-x button, .lu-x summary, .lu-x label { cursor: pointer; }
.lu-x .lu-b { margin: 6px 0; }
.lu-x.lk > .lu-b:not(.lk-note) { opacity: .85; }
.lu-xbar { position: absolute; top: -13px; left: 14px; right: 14px; display: flex; align-items: center; gap: 6px; pointer-events: none; opacity: 0; transition: opacity .12s; z-index: 2; }
.lu-x:hover > .lu-xbar, .lu-x:focus-within > .lu-xbar, .lu-x.sel > .lu-xbar, .lu-x:has(.lu-chip.warn) > .lu-xbar, .lu-x.lk > .lu-xbar { opacity: 1; }
.lu-xbar > * { pointer-events: auto; }
.lu-xtyp { font: 600 11px var(--mono); text-transform: uppercase; letter-spacing: .04em; background: var(--panel); border: 1px solid var(--border); border-radius: 999px; padding: 2px 9px; color: var(--muted); }
.lu-x.sel .lu-xtyp { background: var(--main); border-color: var(--main); color: var(--on-main); }
.lu-xbar .lu-chip { border: 1px solid var(--border); }
.lu-xacts { margin-left: auto; display: inline-flex; gap: 2px; background: var(--panel); border: 1px solid var(--border); border-radius: 999px; padding: 1px 3px; box-shadow: 0 2px 8px rgba(0,0,0,.08); }
.lu-xacts .btn, .lu-iacts .btn.ghost { padding: 2px 8px; height: 24px; min-width: 26px; }
.lu-xacts .btn.danger, .lu-iacts .btn.danger { color: var(--danger-text); }
.lu-x:not(:hover):not(:focus-within):not(.sel) > .lu-xbar .lu-xacts { opacity: 0; }
.lu-xkopf { padding-top: 24px; }
.lu-xsec { margin-top: 26px; }
.lu-sech { display: flex; align-items: center; gap: 10px; font-size: 22px; margin: 8px 0 4px; }
.lu-empty { color: var(--muted); font-style: italic; font-weight: 400; }
.lu-blank { border: 1px dashed var(--border-strong); border-radius: 14px; padding: 12px 16px; }
.lu-chip.warn { background: color-mix(in srgb, #f4b400 25%, var(--panel)); }
.lu-chip.lkc { background: color-mix(in srgb, #f4d35e 45%, var(--panel)); }
.lu-ins { height: 14px; display: flex; align-items: center; justify-content: center; position: relative; }
.lu-insbtn { all: unset; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; font: 600 15px var(--mono); color: var(--muted); background: var(--panel); border: 1px solid var(--border); opacity: 0; transition: opacity .12s; cursor: pointer; z-index: 3; }
.lu-ins:hover .lu-insbtn, .lu-insbtn:focus-visible { opacity: 1; }
.lu-ins:hover::before { content: ''; position: absolute; left: 0; right: 0; top: 50%; border-top: 2px solid var(--main); z-index: 0; }
.lu-insbtn:hover { color: var(--on-main); background: var(--main); border-color: var(--main); }
.lu-insbtn:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.lu-end { display: flex; gap: 8px; justify-content: center; margin: 28px 0 0; }
/* Ziehen und Ablegen */
.lu-grip { pointer-events: auto; cursor: grab; touch-action: none; user-select: none; font-size: 15px; line-height: 1; color: var(--muted); background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 2px 5px; }
.lu-grip:hover { color: var(--text); border-color: var(--border-strong); }
.lu-dragging, .lu-dragging * { cursor: grabbing !important; user-select: none; }
.lu-dragged { opacity: .45; }
.lu-drop-before, .lu-drop-after { position: relative; }
.lu-drop-before::before, .lu-drop-after::after { content: ''; position: absolute; left: 0; right: 0; height: 3px; border-radius: 3px; background: var(--main); z-index: 6; pointer-events: none; }
.lu-drop-before::before { top: -3px; } .lu-drop-after::after { bottom: -3px; }
.lu-outline .lu-drop-before::before, .lu-outline .lu-drop-after::after { display: none; }
.lu-outline .lu-drop-before { box-shadow: inset 0 3px 0 var(--main); } .lu-outline .lu-drop-after { box-shadow: inset 0 -3px 0 var(--main); }
/* Inspektor */
.lu-split { flex: none; width: 7px; margin-right: -4px; cursor: col-resize; position: relative; z-index: 5; touch-action: none; }
.lu-split::after { content: ''; position: absolute; top: 0; bottom: 0; left: 3px; width: 1px; background: var(--border); transition: background .12s, width .12s; }
.lu-split:hover::after, .lu-split:focus-visible::after, .lu-resizing .lu-split::after { background: var(--main); width: 3px; left: 2px; }
.lu-split:focus-visible { outline: none; }
.lu-resizing { cursor: col-resize; user-select: none; }
.lu-insp { width: 380px; flex: none; overflow: auto; border-left: 0; background: var(--panel); padding: 14px 16px 60px; display: flex; flex-direction: column; gap: 10px; }
.lu-ih { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; position: sticky; top: -14px; background: var(--panel); margin: -14px -16px 0; padding: 14px 16px 8px; z-index: 2; border-bottom: 1px solid var(--border); }
.lu-ih h2 { font-size: 16px; margin: 0; }
.lu-iclose { margin-left: auto; }
.lu-insp h3 { font-size: 14px; margin: 10px 0 0; display: flex; gap: 6px; align-items: center; }
.lu-iacts { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 6px; border-top: 1px solid var(--border); margin-top: 4px; }
.lu-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 0; }
.lu-stats div { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 6px 8px; }
.lu-stats dt { font-size: 11.5px; color: var(--muted); }
.lu-stats dd { margin: 0; font: 600 18px var(--sans); }
.lu-checklist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.lu-wl { all: unset; display: block; width: 100%; box-sizing: border-box; cursor: pointer; padding: 6px 10px; border-radius: 8px; font-size: 13.5px; background: color-mix(in srgb, #f4b400 12%, var(--panel)); }
.lu-wl:hover, .lu-wl:focus-visible { background: color-mix(in srgb, #f4b400 24%, var(--panel)); outline: none; }
.lu-ok { color: var(--accent-text); margin: 4px 0; }
.lu-body { display: flex; flex-direction: column; gap: 8px; }
.lu-insp .lu-grid { grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); }
.lu-insp .lu-row .lu-grid { grid-template-columns: 1fr; }
.lu-ziele-e { display: flex; flex-wrap: wrap; gap: 4px; }
.lu-warnbtn { color: #8a5a00; }
.lu-iwarn:empty { display: none; }
.lu-iwarn .lu-warn ul { margin: 0; }
/* Blockw\xE4hler */
.lu-pick { position: absolute; z-index: 30; width: min(600px, calc(100% - 16px)); max-height: min(70vh, 520px); overflow: auto; padding: 10px; flex-direction: column; gap: 8px; }
.lu-psearch { width: 100%; }
.lu-pgrid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 6px 14px; }
.lu-pg { display: flex; flex-direction: column; }
.lu-pg[hidden], .lu-pt[hidden] { display: none; }
.lu-pg p { margin: 4px 0; font-size: 12px; }
.lu-pt { all: unset; cursor: pointer; padding: 5px 8px; border-radius: 8px; font-size: 13.5px; }
.lu-pt:hover, .lu-pt:focus { background: var(--main-10); outline: none; }
.lu-exp { position: relative; display: inline-flex; }
.lu-exp .dropdown-menu { min-width: 210px; }
@media (prefers-color-scheme: dark) { .lu-warnbtn { color: #f5d98a; } }
@media (max-width: 1180px) { .lu-outline { display: none; } }
@media (max-width: 900px) {
  .lu-split { display: none; }
  .lu-insp { position: fixed; width: auto !important; left: 0; right: 0; bottom: 0; width: auto; max-height: 60vh; border-left: 0; border-top: 1px solid var(--border); border-radius: 16px 16px 0 0; box-shadow: 0 -8px 30px rgba(0,0,0,.18); z-index: 40; }
  .lu-work:not(.lu-has-sel) .lu-insp { display: none; }
  .lu-x { margin: 0 -4px; padding: 6px 4px; }
}

/* Barrierefreiheit: Links im Flie\xDFtext nicht nur an der Farbe erkennbar */
main p a:not(.btn):not(.chip), main li a:not(.btn):not(.chip):not(.tile-link):not(.pskill-text a):not(.arow-link):not(.hit):not(.los-agent):not(.hkarte):not(.pitem-main):not(.amenu-list > a), .md a, .lu-doc a:not(.btn) { text-decoration: underline; text-underline-offset: 2px; text-decoration-thickness: 1px; }
.dropdown-menu[hidden], .lu-pick[hidden] { display: none; }
@media (max-width: 760px) {
  .tools { flex-wrap: wrap; max-width: 100%; min-width: 0; }
  .dropdown-menu:not(.excalidraw *) { right: auto; left: 0; max-width: calc(100vw - 16px); }
}

/* Einstieg mit Assistent (/los) */
a.me { color: inherit; text-decoration: none; border-radius: 999px; padding: 2px 6px 2px 2px; }
a.me:hover { background: var(--gray); }
.los { display: flex; flex-direction: column; gap: 14px; }
.los-steps { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 13px; color: var(--muted); }
.los-steps li { display: flex; align-items: center; gap: 6px; }
.los-steps .nr { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--gray); color: var(--text); font-size: 12px; font-weight: 600; }
.los-steps li.on { color: var(--text); font-weight: 600; }
.los-steps li.on .nr { background: var(--text); color: var(--bg); }
.los-steps li.done .nr { background: var(--main-10, var(--soft)); }
.los-skip { align-self: flex-end; margin-top: -40px; }
.los-card h1 { font-size: clamp(26px, 4vw, 34px); margin: 0; }
.los-card section h2 { font-size: 18px; margin: 6px 0; }
.los-agents { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
.los-agent { display: flex; flex-direction: column; gap: 4px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 12px; color: inherit; text-decoration: none; background: var(--bg); }
.los-agent:hover, .los-agent:focus-visible { border-color: var(--text); }
.los-nav { margin-top: 8px; }
.los-wait .spin { display: inline-block; width: 12px; height: 12px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; vertical-align: -2px; margin-right: 6px; animation: los-spin 1s linear infinite; }
@keyframes los-spin { to { transform: rotate(360deg) } }
@media (prefers-reduced-motion: reduce) { .los-wait .spin { animation: none; } }
.notice.ok { background: var(--main-10, var(--soft)); }
.los-tour { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; }
.los-kind { box-shadow: none; padding: 14px; gap: 8px; }
.los-kind h2 { font-size: 18px; margin: 0; }
.los-prompt pre { white-space: normal; padding: 10px 12px; }
.los-prompt pre code { font-family: inherit; font-size: 14px; white-space: normal; word-break: normal; overflow-wrap: break-word; }
main a.los-agent, main a.los-agent * { text-decoration: none; }
main a.los-agent:hover b { text-decoration: underline; }
@media (max-width: 600px) { .los-skip { margin-top: 0; } }
main.narrow.los { max-width: 880px; padding-top: 28px; }

/* Login-Link f\xFCr mich selbst (Agenten und Ger\xE4te) */
.device-card { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px 28px; align-items: center; margin: 16px 0 28px; }
.device-card .device-text { min-width: 0; display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.device-card .device-text > * { margin: 0; }
.device-card .device-text .copy-row, .device-card .device-text > div { align-self: stretch; }
@media (max-width: 640px) { .device-card { grid-template-columns: minmax(0, 1fr); } .device-qr { justify-self: center; } }
.device-card h2 { margin-top: 0; }
.device-qr { margin: 0; text-align: center; }
.device-qr svg { width: 180px; height: 180px; display: block; border-radius: 8px; }
.inline-form { display: inline; }

/* Folien aus einer Gliederung */
dialog.outline-dlg { width: min(680px, calc(100vw - 32px)); max-height: calc(100vh - 32px); border: 1px solid var(--border-strong); border-radius: var(--radius); background: var(--panel); color: var(--text); padding: 20px; box-shadow: var(--shadow); }
dialog.outline-dlg::backdrop { background: rgba(0,0,0,.45); }
dialog.outline-dlg h2 { margin: 0; font-size: 18px; }
dialog.outline-dlg textarea { width: 100%; box-sizing: border-box; }
dialog.outline-dlg .outline-mode { border: 0; padding: 0; margin: 0; display: flex; gap: 16px; flex-wrap: wrap; }
dialog.outline-dlg .mono-area { font-family: var(--mono); font-size: 13px; }
dialog.outline-dlg .outline-mode label { display: inline-flex; flex-direction: row; align-items: center; gap: 6px; }
dialog.outline-dlg .outline-mode input { width: auto; margin: 0; }

/* Papierkorb */
.trash-link { text-align: right; margin-top: 8px; }
.trash-page { gap: 20px; }
.trash-page h2 { font-size: 15px; margin: 0 0 10px; color: var(--muted); font-weight: 500; }
.trash-note { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 10px 14px; border: 1px solid var(--border); background: var(--soft); border-radius: 8px; } .trash-note > .ic { flex: none; color: var(--accent-text); } .trash-note > span { flex: 1; }
.trash-note form { margin: 0; }
.trash-info { display: flex; gap: 8px; align-items: flex-start; margin: 0; max-width: 72ch; }
.tcards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 14px; }
.tcard { position: relative; background: var(--panel); border: 1px dashed var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.tcard-thumb { margin: -16px -16px 4px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: var(--radius) var(--radius) 0 0; border-bottom: 1px dashed var(--border); background: var(--bg); }
.tcard-thumb img { width: 100%; height: 100%; display: block; object-fit: cover; filter: grayscale(1); opacity: .55; transition: filter .2s, opacity .2s; }
.tcard:hover .tcard-thumb img, .tcard:focus-within .tcard-thumb img { filter: none; opacity: .9; }
.tcard-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.tcard .tile-title { color: var(--muted); }
.trash-clock { display: flex; align-items: center; gap: 10px; color: var(--muted); }
.trash-bar { flex: 1; height: 4px; border-radius: 999px; background: var(--gray); overflow: hidden; }
.trash-bar > span { display: block; height: 100%; background: var(--main); border-radius: inherit; }
.trash-clock.urgent { color: var(--danger-text); }
.trash-clock.urgent .trash-bar > span { background: var(--danger); }
.trash-actions { display: flex; align-items: flex-start; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 4px; }
.trash-actions form { margin: 0; }
.trash-kill { position: relative; }
.trash-kill > summary { list-style: none; }
.trash-kill > summary::-webkit-details-marker { display: none; }
.trash-confirm { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin-top: 8px; padding: 10px 12px; border-radius: 8px; background: var(--soft); border: 1px solid var(--border); }
.trash-confirm-all { position: absolute; right: 0; top: calc(100% + 4px); z-index: 10; width: 280px; background: var(--panel); box-shadow: 0 8px 24px rgba(0,0,0,.18); }
.trash-empty { padding: 48px 24px; }

/* Nostr-Schl\xFCssel verbinden */
.nostr-als { border: 1px solid var(--border); border-radius: 12px; padding: 10px 14px 14px; display: grid; gap: 10px; margin: 0 0 14px; }
.nostr-als > label:not(.nostr-agent) { display: inline-flex; flex-direction: row; align-items: center; gap: 8px; font-size: 15px; color: inherit; cursor: pointer; }
.nostr-als .nostr-agent { margin-left: 26px; }

/* Whiteboard (Excalidraw) */
.work.board-work { position: relative; }
.board-host { flex: 1; min-width: 0; position: relative; }
.board-host .excalidraw { --zIndex-layerUI: 3; }
/* Globale Element-Regeln dieser Seite (section als Spalte, label, input, \xDCberschriften \u2026) nicht in Excalidraw durchreichen.
   :where h\xE4lt die Spezifit\xE4t bei einem Element: schl\xE4gt die globalen Regeln, verliert gegen Excalidraws Klassen. */
:where(.board-host) :is(section, label, input, select, textarea, h1, h2, h3, a, table, td, code, pre) { all: revert; }
/* Dunkel: Farben rechnet web/board-farben.js beim Zeichnen um (Zettel bleiben gelb), deshalb kein Filter \xFCber der Fl\xE4che */
.board-host .excalidraw.theme--dark .excalidraw__canvas:not(.interactive) { filter: none; }
.board-host.schreibt-zettel .excalidraw.theme--dark .excalidraw-wysiwyg { filter: none !important; }
.board-host .excalidraw.theme--dark { --island-bg-color: var(--panel); --default-bg-color: var(--bg); --input-bg-color: var(--bg); --input-border-color: var(--border); --input-hover-bg-color: var(--gray); --popup-secondary-bg-color: var(--gray); --dialog-border-color: var(--border);
  --color-surface-lowest: var(--bg); --color-surface-low: var(--gray); --color-surface-mid: var(--bg); --color-surface-high: var(--gray-hover); --color-on-surface: var(--text); --color-border-outline: var(--border-strong); --color-border-outline-variant: var(--border);
  --color-surface-primary-container: var(--soft); --color-on-primary-container: var(--accent-text); --color-primary: var(--accent-text); --color-primary-darker: var(--main-hover); --color-primary-darkest: var(--main-hover); --color-primary-hover: var(--main-hover); --color-primary-light: var(--soft); --color-primary-light-darker: var(--soft);
  --color-brand-hover: var(--main-hover); --color-brand-active: var(--main); --color-logo-text: var(--text); --color-slider-track: var(--gray-hover); --button-hover-bg: var(--gray-hover); }
.board-msg { padding: 24px; }
.board-err { position: absolute; left: 50%; bottom: 72px; transform: translateX(-50%); z-index: 5; margin: 0; padding: 8px 12px; border-radius: 8px; background: #fff3f0; color: #a4231c; border: 1px solid #f3c6c0; }
@media (prefers-color-scheme: dark) { .board-err { background: #3a1714; color: #ffb4ab; border-color: #6b2a24; } }
.pub-board { padding: 12px; overflow: auto; background: #fff; }
.pub-board svg { width: 100%; height: auto; max-height: 85vh; display: block; }

/* ---------- Skills ---------- */
.work.skill-work { display: grid; grid-template-columns: 230px minmax(0, 1fr) 300px; min-height: 0; }
.skill-files { border-right: 1px solid var(--border); background: var(--panel); padding: 12px; overflow: auto; display: flex; flex-direction: column; gap: 8px; }
.skill-files ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.skill-file { width: 100%; text-align: left; border: 0; background: transparent; color: var(--text); padding: 6px 8px; border-radius: 6px; cursor: pointer; display: flex; flex-direction: column; gap: 1px; font: inherit; }
.skill-file:hover { background: var(--gray); }
.skill-file.on { background: var(--soft); } .skill-file.on .skill-file-name { font-weight: 600; }
.skill-file-name { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; word-break: break-all; }
.skill-files-actions { display: flex; gap: 6px; flex-wrap: wrap; }
.skill-files-actions label.btn { flex-direction: row; }
.skill-edit { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.skill-edit-head { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border-bottom: 1px solid var(--border); }
.skill-edit-head .spacer { flex: 1; }
.skill-path { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; }
.skill-editor { flex: 1; min-height: 0; overflow: auto; padding: 0 20px; }
.skill-editor .cm-editor { min-height: 100%; }
.skill-binary { padding: 24px 0; }
.skill-binary img { max-width: 100%; max-height: 60vh; border: 1px solid var(--border); border-radius: 8px; }
.skill-side { border-left: 1px solid var(--border); padding: 12px 16px; overflow: auto; }
.skill-side h3 { font-size: 14px; margin: 16px 0 6px; }
.skill-name { margin: 0 0 6px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
.skill-badge { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--muted); color: var(--muted); }
.skill-badge.ok { border-color: var(--main); background: var(--soft); color: var(--text); }
.skill-approve { display: flex; flex-direction: column; gap: 6px; margin: 8px 0; }
.skill-checks { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.skill-check { display: flex; gap: 8px; font-size: 13px; line-height: 1.4; }
.skill-check-icon { flex: none; width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; background: var(--gray); }
.skill-check.fehler .skill-check-icon { background: transparent; color: var(--danger-text); box-shadow: inset 0 0 0 1.5px var(--danger-text); }
.skill-check.ok .skill-check-icon { background: var(--main); color: var(--on-main); }
.skill-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.skill-row { border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; display: flex; flex-direction: column; gap: 4px; }
@media (max-width: 1000px) {
  .work.skill-work { grid-template-columns: 180px minmax(0, 1fr); }
  .skill-side { grid-column: 1 / -1; border-left: 0; border-top: 1px solid var(--border); }
}
@media (max-width: 760px) {
  .work.skill-work { grid-template-columns: 1fr; }
  .skill-files { border-right: 0; border-bottom: 1px solid var(--border); }
}
.skill-side p a:not(.btn) { text-decoration: underline; }
.skill-approve .btn { white-space: normal; height: auto; min-height: 30px; line-height: 1.3; text-align: center; }

/* ---------- Presenton-Foliens\xE4tze (web/kinds/presenton.js) ---------- */
.pres-work { display: grid; grid-template-columns: 190px minmax(0, 1fr); min-height: 0; }
.pres-rail { overflow: auto; padding: 10px 10px 16px; display: flex; flex-direction: column; gap: 10px; border-right: 1px solid var(--border); background: var(--panel); }
.pres-rail[hidden], .pres-stagewrap[hidden], .pres-grid[hidden] { display: none; }
.pres-work.pres-gridmode { grid-template-columns: minmax(0, 1fr); }
.pres-ri, .pres-gi { position: relative; display: flex; gap: 6px; align-items: flex-start; flex: none; }
.pres-nr { font: 500 11px var(--mono); color: var(--muted); width: 16px; text-align: right; padding-top: 2px; flex: none; }
.pres-thumb { all: unset; box-sizing: border-box; position: relative; flex: 1; aspect-ratio: 16 / 9; border: 2px solid var(--border); border-radius: 6px; background: #fff; overflow: hidden; cursor: pointer; display: block; }
.pres-thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pres-thumb img[hidden] { display: none; }
.pres-ph { position: absolute; inset: 0; display: grid; place-items: center; padding: 6px; font-size: 10px; color: #555; text-align: center; overflow: hidden; }
.pres-thumb img:not([hidden]) + .pres-ph { display: none; }
.pres-ri.on .pres-thumb, .pres-gi.on .pres-thumb { border-color: var(--main); box-shadow: 0 0 0 1px var(--main); }
.pres-ri.picked .pres-thumb, .pres-gi.picked .pres-thumb { border-color: var(--accent-text); }
.pres-thumb:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.pres-ri.hid .pres-thumb, .pres-gi.hid .pres-thumb { opacity: .45; }
.pres-ri.drop::before, .pres-gi.drop::before { content: ""; position: absolute; left: 22px; right: 0; top: -6px; height: 3px; border-radius: 2px; background: var(--main); }
.pres-gi.drop::before { left: -6px; right: auto; top: 0; bottom: 0; width: 3px; height: auto; }
.pres-cbadge { position: absolute; right: 4px; top: 4px; min-width: 18px; height: 18px; border-radius: 9px; background: var(--main); color: var(--on-main); font: 600 11px/18px var(--sans); text-align: center; padding: 0 5px; }
.pres-empty { padding: 8px; }
.pres-faces { position: absolute; right: 4px; bottom: 4px; display: flex; pointer-events: none; }
.pres-face .av { width: 22px; height: 22px; font-size: 10px; margin-left: -5px; }
.pres-face.edit .av { box-shadow: 0 0 0 2px var(--main); }
.pres-more { align-self: center; margin-left: 2px; padding: 0 5px; border-radius: 9px; background: var(--panel); color: var(--text); font: 600 10px/18px var(--sans); }
.pres-lock { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 8px 14px; border-bottom: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 14px; }
.pres-lock[hidden] { display: none; }
.pres-locktext { flex: 1 1 260px; }
.pres-col { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.pres-ribbon .pres-tpl { flex-direction: row; align-items: center; gap: 6px; color: var(--muted); }
.pres-ribbon .pres-tpl select { padding: 4px 8px; font-size: 13px; }
.pres-stagewrap { flex: 1; min-height: 320px; display: grid; place-items: center; overflow: hidden; background: var(--bg); position: relative; }
.pres-stage { position: relative; box-shadow: 0 1px 3px rgba(0,0,0,.12), 0 8px 24px rgba(0,0,0,.08); background: #fff; }
.pres-stage:not([data-ready]) { width: min(80%, 900px); aspect-ratio: 16 / 9; }
.pres-stage .pres-msg { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 10px; color: #555; }
.pres-grid { flex: 1; overflow: auto; padding: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; align-content: start; background: var(--bg); }
.pres-grid .pres-nr { padding-top: 4px; }
.pres-dlg { width: min(860px, calc(100vw - 32px)); }
.pres-gal { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; max-height: 60vh; overflow: auto; padding: 2px; margin: 12px 0; }
.pres-lay { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; cursor: pointer; font-size: 12px; color: var(--text); text-align: center; }
.pres-layimg { position: relative; display: block; width: 100%; aspect-ratio: 16 / 9; border: 1px solid var(--border-strong); border-radius: 6px; background: #fff; overflow: hidden; }
.pres-layimg img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pres-lay:hover .pres-layimg, .pres-lay:focus-visible .pres-layimg { border-color: var(--main); box-shadow: 0 0 0 2px var(--main); }
.pres-lay:focus-visible { outline: none; }
.pres-einf { display: flex; flex-direction: column; gap: 12px; height: min(680px, calc(100vh - 32px)); }
.pres-einf:not([open]) { display: none; }
.pres-einf-kopf { display: flex; align-items: center; justify-content: space-between; }
.pres-reiter { display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--border); flex: none; }
.pres-reiter button { all: unset; box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; padding: 10px 12px; font-size: 14px; color: var(--muted); cursor: pointer; border-bottom: 2px solid transparent; white-space: nowrap; }
.pres-reiter button:hover, .pres-reiter [aria-selected="true"] { color: var(--text); }
.pres-reiter [aria-selected="true"] { border-color: var(--main); font-weight: 600; }
.pres-reiter button:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -2px; border-radius: 6px; }
#einf-inhalt, .pres-einf [data-inhalt] { flex: 1; min-height: 0; overflow: auto; outline: none; }
.pres-einf .pres-gal { max-height: none; margin: 0; }
.pres-einf .pres-layimg img { transform: scale(1.5); } .pres-einf [aria-labelledby="einf-formel"] .pres-layimg img { transform: scale(3); }
.pres-iconsuche { display: flex; flex-direction: row; align-items: center; gap: 8px; border: 1px solid var(--border-strong); border-radius: 10px; padding: 0 12px; }
.pres-iconsuche input { flex: 1; border: 0; background: none; padding: 10px 0; min-width: 0; }
.pres-iconsuche input:focus { outline: none; } .pres-iconsuche:focus-within { outline: 2px solid var(--accent-text); outline-offset: -2px; }
.pres-bildquelle label { cursor: pointer; display: inline-flex; flex-direction: row; align-items: center; gap: 8px; } .pres-bildquelle label:focus-within { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.pres-mundo { display: flex; gap: 8px; } .pres-mundo .pres-iconsuche { flex: 1; min-width: 0; margin: 0; }
.pres-bilder { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; padding: 2px; }
.pres-bilder button { all: unset; box-sizing: border-box; min-width: 0; display: flex; flex-direction: column; gap: 4px; cursor: pointer; font-size: 13px; line-height: 1.35; overflow-wrap: anywhere; border-radius: 10px; }
.pres-bildimg { display: grid; place-items: center; aspect-ratio: 4 / 3; border: 1px solid var(--border); border-radius: 10px; background: #fff; overflow: hidden; }
.pres-bildimg img { width: 100%; height: 100%; object-fit: contain; } .pres-bildimg img:not([src]) { visibility: hidden; }
.pres-bildtitel { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-weight: 600; }
.pres-bilder button:hover .pres-bildimg { border-color: var(--main); } .pres-bilder button:focus-visible { outline: 2px solid var(--main); outline-offset: 2px; }
.pres-einf [data-mehr] { margin: 14px auto 4px; display: flex; } .pres-einf [data-mehr][hidden] { display: none; }
.pres-vorlagen { width: min(1000px, calc(100vw - 32px)); } .pres-vorlagen [data-ort] { flex: 1; min-height: 0; overflow: auto; padding: 2px; display: flex; flex-direction: column; gap: 14px; }
.pres-vl-kopf { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; } .pres-vl-kopf .btn { cursor: pointer; display: inline-flex; flex-direction: row; align-items: center; gap: 8px; } .pres-vl-kopf .btn:focus-within { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.pres-vl { list-style: none; margin: 0; padding: 0; } .pres-vl li { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 52px; border-bottom: 1px solid var(--border); } .pres-vl-name { flex: 1 1 130px; min-width: 0; overflow-wrap: anywhere; font-weight: 600; } .pres-vl form { display: flex; gap: 8px; flex: 1; } .pres-vl form input { flex: 1; min-width: 0; }
.pres-vorlagen .pres-layimg img { transform: none; } .pres-vorlagen p { margin: 0; } .pres-vorlagen p:empty { display: none; } .pres-vorlagen select { font: inherit; padding: 8px 10px; border: 1px solid var(--border-strong); border-radius: 8px; background: var(--panel); color: var(--text); } .pres-vorlagen:not(:has(.pres-vl-form)) { height: fit-content; max-height: calc(100vh - 32px); width: min(680px, calc(100vw - 32px)); }
.pres-vl-weg summary { cursor: pointer; padding: 8px 0; }
.pres-vl-form { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(260px, 1fr); gap: 20px; margin: 0; }
.pres-vl-bilder { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; align-content: start; } .pres-vl-bilder figure { margin: 0; } .pres-vl-bilder figcaption { padding-top: 4px; }
.pres-vl-felder { display: flex; flex-direction: column; gap: 14px; min-width: 0; } .pres-vl-felder fieldset { border: 0; margin: 0; padding: 0; min-width: 0; } .pres-vl-felder legend { padding: 0 0 6px; font-size: 14px; color: var(--muted); }
.pres-vl-farben { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .pres-vl-farben label { flex-direction: row; align-items: center; gap: 8px; color: var(--text); } .pres-vl-farben input { width: 40px; height: 32px; padding: 2px; flex: none; cursor: pointer; }
.pres-vl-schrift label + label { margin-top: 8px; }
.pres-vl-logos { display: flex; flex-wrap: wrap; gap: 8px; } .pres-vl-logos label { position: relative; display: grid; place-items: center; width: 84px; height: 52px; padding: 6px; border: 1px solid var(--border-strong); border-radius: 8px; background: #9aa0a6; color: #111; cursor: pointer; } .pres-vl-logos img { max-width: 100%; max-height: 100%; min-height: 0; object-fit: contain; }
.pres-vl-logos label:last-child { background: var(--panel); color: var(--text); } .pres-vl-logos label:has(:checked) { box-shadow: 0 0 0 2px var(--main); border-color: var(--main); } .pres-vl-logos label:has(:focus-visible) { outline: 2px solid var(--accent-text); outline-offset: 3px; }
.pres-vl-an { flex-direction: row !important; align-items: center; gap: 8px; color: var(--text) !important; }
.pres-vl-fuss { grid-column: 1 / -1; position: sticky; bottom: -2px; background: var(--panel); padding: 10px 0 4px; }
@media (max-width: 760px) { .pres-vl-form { grid-template-columns: minmax(0, 1fr); } }
.pres-icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(56px, 1fr)); gap: 8px; padding: 2px; }
.pres-icons button { all: unset; box-sizing: border-box; aspect-ratio: 1; display: grid; place-items: center; border: 1px solid var(--border); border-radius: 10px; background: #fff; cursor: pointer; }
.pres-icons button:hover { border-color: var(--main); }
.pres-icons button:focus-visible, .pres-icons [aria-pressed="true"] { outline: 2px solid var(--main); outline-offset: 1px; }
.pres-show { position: fixed; inset: 0; z-index: 1000; background: #000; display: grid; place-items: center; cursor: pointer; outline: none; }
.pres-show .pres-slideimg { max-width: 100vw; max-height: 100vh; width: 100vw; height: 56.25vw; object-fit: contain; }
.pres-show .pres-slideimg[hidden] { display: none; }
.pres-show .pres-wait, .pres-show .pres-end { color: #aaa; font: 15px var(--sans); }
.pres-show .pres-pnr { position: absolute; right: 16px; bottom: 12px; color: #888; font: 500 12px var(--mono); }
.pres-show .pres-blank { position: absolute; inset: 0; } .pres-show .pres-blank.black { background: #000; } .pres-show .pres-blank.white { background: #fff; }
.pres-presenter #cur img, .pres-presenter #next img { width: 100%; aspect-ratio: 16 / 9; object-fit: contain; background: #000; border-radius: 6px; }
@media (max-width: 760px) { .pres-work { grid-template-columns: 1fr; } .pres-rail { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--border); max-height: 110px; } .pres-ri { width: 130px; } }

/* ---------- Projekte ---------- */
.projects { margin-bottom: 8px; }
.ptile-desc { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.ptile-kinds { display: flex; gap: 4px; flex-wrap: wrap; }
.tile-art.mini { width: 24px; height: 24px; }
.pdesc { max-width: 70ch; white-space: pre-line; margin: 0; }
.padd { margin-top: 12px; }
.padopt { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.proj-crumb { color: var(--muted); max-width: 22ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.proj-crumb:hover { color: var(--text); }

/* \u201E\u2026\u201C-Men\xFC an jedem Asset (\xDCbersicht und Projektseite) */
.tile { position: relative; }
.tile-link { color: inherit; text-decoration: none; }
.tile-link::after { content: ''; position: absolute; inset: 0; border-radius: inherit; z-index: 1; }
.tile:has(.tile-link:focus-visible) { outline: 2px solid var(--accent, #2563eb); outline-offset: 2px; }
.tile-link:focus-visible { outline: none; }
.tile:has(.amenu[open]) { z-index: 30; transform: none; }
.amenu { position: relative; z-index: 2; }
.tile > .amenu { position: absolute; top: 8px; right: 8px; }
.amenu > summary { list-style: none; }
.amenu > summary::-webkit-details-marker { display: none; }
.amenu-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 999px; cursor: pointer; font-size: 18px; line-height: 1; letter-spacing: .04em; color: var(--text); background: var(--panel); border: 1px solid var(--border); box-shadow: var(--shadow); }
.amenu-btn > svg { display: block; fill: currentColor; }
.amenu-btn:hover, .amenu[open] > .amenu-btn { border-color: var(--border-strong); }
.amenu-btn:focus-visible { outline: 2px solid var(--accent, #2563eb); outline-offset: 2px; }
.amenu-list { position: absolute; right: 0; top: calc(100% + 6px); width: min(280px, 86vw); display: flex; flex-direction: column; padding: 6px; background: var(--panel); border: 1px solid var(--border-strong); border-radius: var(--radius); box-shadow: var(--shadow); text-align: left; }
.amenu-list > a, .amenu-list > button, .amenu-list > form > button, .amenu-sub > summary { display: block; width: 100%; padding: 7px 10px; border: 0; border-radius: 6px; background: none; color: var(--text); font: inherit; font-size: 14px; text-align: left; text-decoration: none; cursor: pointer; }
.amenu-list > a:hover, .amenu-list > button:hover, .amenu-list > button:focus-visible, .amenu-list > form > button:hover, .amenu-sub > summary:hover, .amenu-list > a:focus-visible, .amenu-list > form > button:focus-visible, .amenu-sub > summary:focus-visible { background: var(--bg); }
.amenu-list form { margin: 0; }
.amenu-list > button[hidden] { display: none; }
.amenu-list hr { border: 0; border-top: 1px solid var(--border); margin: 4px 2px; width: auto; }
.amenu-sub > summary { list-style: none; }
.amenu-sub > summary::-webkit-details-marker { display: none; }
.amenu-sub > summary::after { content: ' \u203A'; color: var(--muted, inherit); }
.amenu-sub[open] > summary::after { content: ' \u2304'; }
.amenu-form { display: flex; flex-direction: column; gap: 6px; padding: 4px 10px 8px; }
.amenu-form label { display: flex; flex-direction: column; gap: 4px; }
.amenu-form select, .amenu-form input { width: 100%; }
.amenu-form .btn { align-self: flex-start; }
.amenu-sub > summary.danger-text { color: var(--danger-text); }
/* Hauptnavigation: Men\xFC \u201EEinstellungen\u201C oben rechts (Agenten, Skills, Protokoll, Hilfe, Abmelden \u2026) */
.tile-proj { color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Start (Dashboard): zuletzt verwendet, angeheftete Projekte */
/* Zugriff auf der Kachel */
.tile-acc { color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.btn.on { background: var(--soft); }
/* Verkn\xFCpfte Assets an Datenbank-Eintr\xE4gen (Tickets) */
.db-refs { display: flex; flex-direction: column; gap: 6px; }
.db-reflist { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.db-reflist:empty { display: none; }
.db-ref { display: flex; align-items: center; gap: 4px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); padding: 2px 2px 2px 8px; }
.db-ref a { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; color: inherit; text-decoration: none; padding: 4px 0; }
.db-ref a:hover .db-ref-t, .db-ref a:focus-visible .db-ref-t { text-decoration: underline; }
.db-ref-i { width: 18px; text-align: center; color: var(--muted); }
.db-ref-t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.db-ref-x { padding: 2px 8px; }
.db-pick { display: flex; flex-direction: column; gap: 6px; border: 1px solid var(--border); border-radius: 8px; padding: 8px; background: var(--bg); }
.db-pick-list { list-style: none; margin: 0; padding: 0; max-height: 220px; overflow: auto; display: flex; flex-direction: column; gap: 2px; }
.db-pick-hit { all: unset; box-sizing: border-box; width: 100%; display: block; padding: 6px 8px; border-radius: 6px; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.db-pick-hit:hover, .db-pick-hit:focus-visible { background: var(--hover, rgba(127,127,127,.12)); outline: 2px solid var(--accent); outline-offset: -2px; }
.db-pick > .btn { align-self: flex-end; }
.db-sug { display: flex; flex-direction: row; flex-wrap: wrap; gap: 4px; }
.db-fields .db-sug { grid-column: 2; margin-top: -4px; }
.db-sugb { font: inherit; font-size: 12px; border: 1px solid var(--border); border-radius: 999px; background: var(--bg); color: var(--text); padding: 2px 10px; cursor: pointer; }
.db-sugb:hover { border-color: var(--accent); }
.db-sugb:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.db-sugb.on { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }

/* Rechte-Vorschau beim Verschieben und Zugriff \xFCber Projekt in der Teilen-Leiste */
.mvc h1 { font-size: 22px; line-height: 1.3; }
.mvc-box { border-radius: 10px; padding: 12px 14px; border: 1px solid var(--border); }
.mvc-box h2 { font-size: 15px; margin: 0 0 6px; }
.mvc-box p { margin: 4px 0; }
.mvc-gain { background: var(--soft); } .mvc-box h2 { display: flex; align-items: center; gap: 8px; } .mvc-gain h2 .ic { color: var(--accent-text); }
.mvc-lose h2 .ic { color: var(--danger); }
.share-via { margin: 8px 0 12px; padding: 10px 12px; border-radius: 10px; background: var(--soft); }
.share-via h4, .share-direct-h { margin: 0 0 6px; }
.share-people { display: flex; flex-wrap: wrap; gap: 6px 12px; }
.share-person { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; }
.mvc .badge { align-self: flex-start; }

/* Skills am Projekt */
.pskills .skill-row { display: grid; grid-template-columns: 1fr auto; column-gap: 12px; row-gap: 4px; align-items: center; }
.pskills .skill-row > form { grid-column: 2; grid-row: 1 / span 2; }
.pskill-head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

/* ---------- Rahmen (Entwurf design/redesign-v1): ab 1200 px Leiste, 760 bis 1199 px Symbolleiste, darunter Navigation unten ---------- */
.ic { flex: none; display: block; }
.ibtn { all: unset; box-sizing: border-box; display: inline-grid; place-items: center; width: 36px; height: 36px; border-radius: 999px; color: var(--text); cursor: pointer; }
.ibtn:hover { background: var(--gray-hover); }
.ibtn:focus-visible, .sbar a:focus-visible, .sbar button:focus-visible, .bnav a:focus-visible, .bnav button:focus-visible, .mtop button:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.ibtn.rund { width: 40px; height: 40px; }
.ibtn.on { background: var(--main-10); color: var(--accent-text); }
.iseg .ibtn { height: 32px; width: 38px; } .iseg .ibtn.on { background: var(--panel); color: var(--text); }
.ktile { display: inline-grid; place-items: center; flex: none; width: 36px; height: 36px; border-radius: var(--radius-feld); background: var(--main-10); color: var(--accent-text); }
.ktile.gross { width: 40px; height: 40px; }
.ktile.agent { background: var(--agent); color: var(--on-agent); }
.nur-handy, .bnav, .mtop { display: none !important; }
.sbar { position: fixed; inset: 0 auto 0 0; z-index: 35; width: 264px; box-sizing: border-box; padding: 18px 12px 12px; display: flex; flex-direction: column; overflow-y: auto; background: var(--seite); border-right: 1px solid var(--border); font-size: 15px; }
body:has(> .sbar) { padding-left: 264px; }
body:has(> .sbar) > main { padding: 34px 48px 72px; max-width: 1176px; gap: 30px; }
body:has(> .sbar) > main.narrow { max-width: 616px; padding-top: 56px; }
.sbar .brand { padding: 0 6px; margin-bottom: 18px; font-size: 16px; } .sbar .beta { font-size: 13px; font-weight: 400; color: var(--muted); }
.sbar-neu { width: 100%; height: 40px; flex: none; font-size: 15px; }
.sbar-suche { position: relative; margin: 12px 0 14px; }
.sbar-suche .ic, .such-feld .ic { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: var(--muted); pointer-events: none; }
.sbar-suche input, .such-feld input { width: 100%; height: 36px; padding: 0 38px; font-size: 15px; }
.sbar-suche input::placeholder { color: var(--muted); opacity: 1; }
.sbar-suche kbd { position: absolute; right: 10px; top: 7px; font: 500 12px/20px var(--sans); width: 20px; text-align: center; border: 1px solid var(--border); border-radius: 6px; color: var(--muted); }
.sbar-suche:focus-within kbd { display: none; }
.sbar-nav, .sbar-unten, .sbar-list { display: flex; flex-direction: column; gap: 2px; list-style: none; margin: 0; padding: 0; }
.sbar-nav a, .sbar-unten a, .sbar-list a { display: flex; align-items: center; gap: 10px; min-height: 36px; padding: 0 10px; border-radius: var(--radius-feld); color: var(--text); text-decoration: none; min-width: 0; }
.sbar-nav .ic, .sbar-unten .ic, .sbar-list .ic { color: var(--muted); }
.sbar-list span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sbar-nav a:hover, .sbar-unten a:hover, .sbar-list a:hover, .sbar-ich:hover { background: var(--gray-hover); }
.sbar a[aria-current="page"] { background: var(--gray); font-weight: 600; } .sbar a[aria-current="page"] .ic { color: var(--text); }
.sbar .kurz, .sbar .nur-rail { display: none; }
.sbar-proj { margin: 16px 0; }
.sbar-h { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px; } .sbar-h > a { padding: 4px 10px; border-radius: 8px; color: var(--muted); font-size: 14px; font-weight: 600; } .sbar-h > a:hover { color: var(--text); }
.sbar-more { display: inline-block; padding: 8px 10px 4px 40px; font-size: 14px; }
.sbar-leer { margin: 4px 10px; }
.sbar-unten { margin-top: auto; padding-top: 12px; }
.sbar-ich { all: unset; box-sizing: border-box; flex: none; display: flex; align-items: center; gap: 10px; margin-top: 11px; padding: 10px 6px; border-radius: var(--radius-feld); cursor: pointer; font-weight: 500; position: relative; }
.sbar-ich::before { content: ""; position: absolute; left: 0; right: 0; top: -6px; border-top: 1px solid var(--border); }
.sbar-ich > .lang:not(.sbar-regler) { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .sbar-regler { color: var(--muted); }
/* Konto-Men\xFC */
.konto { position: fixed; inset: auto auto 72px 12px; margin: 0; width: 260px; max-height: calc(100vh - 96px); box-sizing: border-box; overflow-y: auto; padding: 8px; background: var(--panel); color: var(--text); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: 0 10px 30px rgba(0,0,0,.18); font-size: 15px; }
.konto-wer { display: flex; align-items: center; gap: 8px; padding: 6px 10px 10px; }
.konto a, .konto form button { all: unset; box-sizing: border-box; display: block; width: 100%; padding: 8px 10px; border-radius: 8px; color: var(--text); cursor: pointer; }
.konto a:hover, .konto form button:hover { background: var(--gray); } .konto a[aria-current="page"] { background: var(--gray); font-weight: 600; }
.konto a:focus-visible, .konto form button:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -2px; }
.konto hr { border: 0; border-top: 1px solid var(--border); margin: 6px 4px; } .konto form { margin: 0; } .konto-v { margin: 6px 10px 4px; }
.konto .nicht-breit { display: none; }
/* Dialoge */
.dlg { width: min(640px, calc(100vw - 32px)); max-height: calc(100vh - 48px); box-sizing: border-box; overflow-y: auto; padding: 24px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); color: var(--text); box-shadow: 0 20px 60px rgba(0,0,0,.25); }
.dlg.schmal { width: min(460px, calc(100vw - 32px)); }
.dlg::backdrop { background: var(--schleier); }
.dlg-kopf { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; } .dlg-kopf h2 { font-size: 20px; }
.dlg form { margin: 0; }
.kwahlen { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0; }
.kwahl { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); color: var(--text); cursor: pointer; }
.kwahl > span:last-child { display: flex; flex-direction: column; gap: 1px; min-width: 0; } .kwahl b { font-weight: 500; font-size: 15px; }
.kwahl:hover { background: var(--seite); border-color: var(--border-strong); } .kwahl:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -1px; }
.ablegen { display: flex; align-items: center; gap: 12px; margin-top: 16px; } .ablegen label { font-size: 15px; font-weight: 500; color: var(--text); } .ablegen select { width: 260px; min-width: 0; height: 40px; }
.dlg-fuss { display: flex; gap: 8px; align-items: flex-start; flex-wrap: wrap; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
.vorhanden > summary { list-style: none; } .vorhanden > summary::-webkit-details-marker { display: none; } .vorhanden[open] { flex-basis: 100%; } .vorhanden form { margin-top: 10px; } .vorhanden select { flex: 1; min-width: 0; }
#neu-status:empty { display: none; } #neu-status { margin: 12px 0 0; }
.pform { display: flex; flex-direction: column; gap: 14px; max-width: 520px; margin: 0; } .pform label { color: var(--text); font-weight: 500; font-size: 14px; } .pform textarea { resize: vertical; } .pform input, .pform textarea { font-size: 15px; } .pform .btn { align-self: flex-start; }
/* Start */
.section-head > a:not(.btn) { font-weight: 500; font-size: 15px; }
.wcards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 16px; }
.wcard { display: flex; flex-direction: column; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); color: var(--text); overflow: hidden; min-width: 0; }
.wcard:hover, .pcard:hover { border-color: var(--border-strong); } .wcard:focus-visible, .pcard:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.wcard-bild { height: 116px; padding: 16px 0 0; box-sizing: border-box; background: var(--seite); display: flex; justify-content: center; overflow: hidden; }
.wcard-bild img { width: 176px; aspect-ratio: 16 / 9; object-fit: cover; object-position: top; border: 1px solid var(--border); border-radius: 8px 8px 0 0; background: var(--panel); }
.wcard-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; } .wcard > .wcard-text { padding: 13px 14px 14px; }
.wcard-text b { font-weight: 500; font-size: 15px; } .wcard-text > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pcards { display: grid; grid-template-columns: 1fr 1fr; gap: 14px 16px; } .pcard { flex-direction: row; align-items: center; color: var(--text); padding: 16px; box-shadow: none; min-width: 0; }
.dash-first .kwahl { padding: 16px; } .dash-first p { margin: 0; }
.agentbox { display: flex; align-items: center; gap: 16px; padding: 20px; border-radius: var(--radius); background: var(--agent-soft); } .agentbox > div { flex: 1; } .agentbox .btn { background: var(--panel); }
/* Asset-Liste */
.lfilter { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0; }
.wahl { flex-direction: row; align-items: center; gap: 4px; height: 40px; box-sizing: border-box; padding-left: 14px; border: 1px solid var(--border-strong); border-radius: var(--radius-feld); background: var(--panel); font-size: 14px; }
.wahl select { border: 0; background: transparent; height: 36px; padding: 0 8px 0 2px; font-weight: 500; max-width: 190px; } .wahl option { background: var(--panel); color: var(--text); } .wahl select:focus { outline: none; } .wahl:focus-within { outline: 2px solid var(--accent-text); outline-offset: -1px; }
.alist { list-style: none; margin: 0; padding: 0; }
.arow, .alist-kopf { display: grid; grid-template-columns: minmax(0, 2.1fr) minmax(0, 1.3fr) minmax(0, 1fr) 100px 36px; align-items: center; column-gap: 12px; }
.alist-kopf { padding: 0 10px 8px; border-bottom: 1px solid var(--border); }
.arow { position: relative; padding: 10px; min-height: 58px; box-sizing: border-box; border-bottom: 1px solid var(--border); font-size: 14px; }
.arow:hover { background: var(--gray); } .arow:has(.amenu[open]) { z-index: 30; }
.arow > .ktile { grid-column: 1; grid-row: 1; } .arow-name { grid-column: 1; grid-row: 1; padding-left: 48px; display: flex; flex-direction: column; min-width: 0; }
.arow-link { color: var(--text); font-weight: 500; font-size: 15px; } .arow-link::after { content: ""; position: absolute; inset: 0; } .arow-link:focus-visible { outline: none; } .arow-link:focus-visible::after { outline: 2px solid var(--accent-text); outline-offset: -2px; border-radius: 8px; }
.arow-name > *, .arow-proj { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.arow-acc { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.arow mark { background: var(--main-10); color: inherit; }
.arow .amenu-btn, .pitem .amenu-btn, .phead .amenu-btn { background: transparent; border-color: transparent; } .arow .amenu-btn:hover, .pitem .amenu-btn:hover, .phead .amenu-btn:hover { background: var(--gray-hover); }
.such-feld { display: none; position: relative; margin: 0; } .such-leer { color: var(--text); } .such-leer .ic { color: var(--muted); margin: 0 auto 8px; }
/* Projektseite */
.phead { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px 24px; flex-wrap: wrap; } .phead-text { flex: 1 1 380px; min-width: 0; } .phead h1 { margin: 0 0 6px; overflow-wrap: anywhere; } .phead .pdesc { margin: 0; white-space: pre-line; }
.phead-side { display: flex; align-items: center; gap: 10px; } .phead-side form { margin: 0; } .phead .amenu-btn { width: 40px; height: 40px; }
.reiter { display: flex; gap: 24px; border-bottom: 1px solid var(--border); overflow-x: auto; scrollbar-width: none; }
.reiter a { padding: 8px 0 12px; color: var(--muted); white-space: nowrap; font-size: 15px; } .reiter a:hover { color: var(--text); } .reiter a:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -2px; border-radius: 4px; } .reiter .n { font-size: 14px; margin-left: 2px; }
.reiter a[aria-current="page"] { color: var(--text); font-weight: 600; box-shadow: inset 0 -3px 0 var(--accent-text); } .reiter a[aria-current="page"] .n { font-weight: 400; }
.projekt .reiter { margin-bottom: -10px; }
.pitems { list-style: none; padding: 0; margin: 0; }
.pitem { display: flex; align-items: center; gap: 12px; padding: 11px 10px; border-bottom: 1px solid var(--border); background: var(--bg); } .pitem:has(.amenu[open]) { position: relative; z-index: 30; }
.pitem.zieht { position: relative; z-index: 5; box-shadow: var(--shadow); border-radius: var(--radius-feld); background: var(--panel); }
.pgriff { display: none; color: var(--muted); cursor: grab; touch-action: none; padding: 8px 2px; } .zieh .pgriff { display: block; } .zieht .pgriff { cursor: grabbing; }
.pitem-main { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; color: var(--text); } .pitem-main:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 4px; border-radius: 6px; }
.pitem-thumb { width: 88px; height: 54px; flex: none; border-radius: 8px; overflow: hidden; border: 1px solid var(--border); background: var(--panel); } .pitem-thumb img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
.pitem-text { display: flex; flex-direction: column; min-width: 0; } .pitem-text > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .pitem .tile-title { font-size: 15px; } .pitem > .amenu { flex: none; }
.padd { margin: 0; } .leer { box-shadow: none; padding: 24px; }
.plist { list-style: none; padding: 0; margin: 0; } .plist li { display: flex; align-items: center; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--border); } .plist .av { width: 36px; height: 36px; font-size: 13px; } .plist li form { margin: 0 0 0 auto; } .plist-wer { display: flex; flex-direction: column; } .plist-wer b, .schalter b { font-weight: 500; font-size: 15px; }
.schalter { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-top: 12px; } .schalter p, .schalter form { margin: 0; }
.switch { all: unset; box-sizing: border-box; width: 48px; height: 28px; padding: 4px; border-radius: 999px; background: var(--border-strong); cursor: pointer; display: block; } .switch::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; } .switch[aria-checked="true"] { background: var(--accent-text); } .switch[aria-checked="true"]::before { transform: translateX(20px); background: var(--panel); } .switch:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.eins { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 520px); gap: 16px 48px; padding: 24px 0; border-bottom: 1px solid var(--border); justify-content: start; } .eins:first-child { padding-top: 0; } .eins:last-child { border: 0; } .eins p { margin: 6px 0 0; max-width: 320px; }
.kanal { flex-direction: row; align-items: center; box-shadow: none; } .kanal > div { flex: 1; min-width: 0; } .kanal p { overflow-wrap: anywhere; } .kanal form { margin: 0; } .kanal > .ic { color: var(--accent-text); }

/* Schmale Symbolleiste */
@media (max-width: 1199px) {
  .sbar { width: 80px; padding: 14px 8px 10px; align-items: center; }
  body:has(> .sbar) { padding-left: 80px; }
  body:has(> .sbar) > main { padding: 32px 32px 64px; }
  .sbar .lang, .sbar-suche, .sbar-proj { display: none; } .sbar .brand { margin-bottom: 16px; }
  .sbar-neu { width: 48px; height: 44px; padding: 0; margin-bottom: 12px; }
  .sbar .nur-rail, .sbar-nav a, .sbar-unten a { all: unset; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; width: 64px; min-height: 54px; border-radius: var(--radius-feld); font-size: 12px; font-weight: 500; color: var(--text); cursor: pointer; }
  .sbar .nur-rail:hover, .sbar-nav a:hover { background: var(--gray-hover); }
  .sbar-nav a:not(.nur-rail) .lang, .sbar-nav .nur-rail .lang { display: block; } .sbar-nav a:has(.kurz) .lang { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .sbar .kurz { display: block; }
  .sbar-unten { display: none; } .sbar-ich { margin-top: auto; } .sbar-ich::before { display: none; }
  .konto { inset: auto auto 12px 88px; max-height: calc(100vh - 24px); } .konto .nicht-breit { display: block; }
  .such-feld { display: block; max-width: 520px; } .such-feld input { height: 40px; }
}
/* Handy */
@media (max-width: 759px) {
  .sbar { display: none; }
  body:has(> .sbar) { padding: 0 0 72px; }
  body:has(> .sbar) > main { padding: 12px 20px 40px; gap: 24px; }
  .nur-handy { display: revert !important; } .ktile.nur-handy { display: inline-grid !important; }
  .mtop { display: flex !important; align-items: center; gap: 8px; padding: 10px 20px; } .mtop-ich { all: unset; cursor: pointer; padding: 6px; } .mtop .ibtn { width: 44px; height: 44px; }
  .bnav { display: grid !important; grid-template-columns: 1fr 1fr 64px 1fr 1fr; align-items: center; position: fixed; inset: auto 0 0 0; z-index: 35; padding: 6px 8px max(6px, env(safe-area-inset-bottom)); background: var(--panel); border-top: 1px solid var(--border); }
  .bnav a, .bnav button { all: unset; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; min-height: 52px; font-size: 12px; color: var(--muted); cursor: pointer; border-radius: 10px; }
  .bnav a[aria-current="page"] { color: var(--text); font-weight: 600; } .bnav a[aria-current="page"] .ic { color: var(--accent-text); }
  /* Offenes Men\xFC: \u201EMehr\u201C sieht aktiv aus, aria-current bleibt auf der Seite dahinter */
  body:has(#konto:popover-open) .bnav a[aria-current="page"], body:has(#konto:popover-open) .bnav a[aria-current="page"] .ic { color: var(--muted); font-weight: 400; }
  body:has(#konto:popover-open) .bnav [popovertarget="konto"] { color: var(--text); font-weight: 600; } body:has(#konto:popover-open) .bnav [popovertarget="konto"] .ic { color: var(--accent-text); }
  .bnav .bnav-neu { background: var(--main); color: var(--on-main); min-height: 44px; border-radius: 999px; }
  .konto { inset: auto 12px 84px 12px; width: auto; max-height: calc(100vh - 110px); } .konto a, .konto form button { padding: 11px 10px; }
  .dlg#neu { margin: auto 0 0; width: 100vw; max-width: 100vw; border-radius: var(--radius-lg) var(--radius-lg) 0 0; border-width: 1px 0 0; padding: 20px; max-height: 88vh; }
  .kwahl .small { display: none; } .ablegen { flex-direction: column; align-items: stretch; gap: 6px; } .ablegen select { width: 100%; }
  .wcards, .pcards { grid-template-columns: minmax(0, 1fr); } .wcards { gap: 0; } .wcard { flex-direction: row; align-items: center; gap: 12px; border: 0; border-bottom: 1px solid var(--border); border-radius: 0; background: none; padding: 12px 0; } .wcard-bild { display: none; } .wcard > .wcard-text { padding: 0; }
  .dash-first .kwahlen { grid-template-columns: 1fr; } .dash-first .kwahl .small { display: block; } .agentbox { flex-wrap: wrap; }
  .alist-kopf, .arow-proj, .arow-acc { display: none; } .arow { grid-template-columns: minmax(0, 1fr) auto 40px; padding: 10px 0; column-gap: 8px; } .arow > .amenu { grid-column: 3; } .arow-when { font-size: 13px; }
  .lfilter { gap: 8px; } .wahl select { max-width: 130px; } .lfilter .spacer { display: none; }
  .phead-side { flex: 1 1 100%; } .phead-side .avs { flex: 1; } .pitem { padding: 12px 0; } .pitem-thumb, .pitem > .avs { display: none; } .reiter { gap: 20px; }
  .eins { grid-template-columns: minmax(0, 1fr); }
}
.arow .amenu-btn, .pitem .amenu-btn, .phead .amenu-btn { box-shadow: none; }
.wahl select, .ablegen select { appearance: none; -webkit-appearance: none; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23868d89' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6.5 9.5 12 15l5.5-5.5'/%3E%3C/svg%3E") no-repeat right 8px center / 18px; padding-right: 32px; text-overflow: ellipsis; }
.ablegen select { background-color: var(--panel); }
.padd { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; }
@media (max-width: 759px) { .konto .nur-handy { display: block !important; } .lfilter { flex-wrap: nowrap; overflow-x: auto; margin: 0 -20px; padding: 2px 20px; scrollbar-width: none; } .lfilter > * { flex: none; } }
.amenu-list > form > button.btn { width: auto; border-radius: 999px; padding: 6px 12px; font-weight: 500; font-size: 13px; background: var(--main); color: var(--on-main); }
.sbar-ich, .mtop-ich { position: relative; }
.skill-row > .skill-badge { align-self: flex-start; }
@media (min-width: 760px) and (max-width: 1199px) { .lfilter .wahl select { max-width: 120px; } }

/* Editor: Kopf, Werkzeugzeile und rechte Leiste (design/redesign-v1 und -v2) */
:root { --info-text: #1d4e89; --info-soft: #e6f0fb; }
.app.neu { overflow: hidden; }
.app.neu .ekopf { flex: none; flex-wrap: nowrap; height: 60px; min-height: 60px; box-sizing: border-box; padding: 0 16px; gap: 8px; }
.ekopf .btn { height: 40px; font-size: 15px; padding: 0 16px; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; flex: none; }
.ekopf .ibtn { width: 40px; height: 40px; flex: none; } .ek-art { flex: none; display: inline-flex; margin: 0 6px 0 2px; }
.ek-titel { display: flex; flex-direction: column; min-width: 0; flex: 0 1 420px; }
.ek-titel .title-form { flex: none; min-width: 0; margin: 0; }
.ek-titel .title { font-size: 15px; font-weight: 600; line-height: 22px; height: 24px; padding: 0 6px; margin: 0 0 0 -7px; border-radius: 6px; box-sizing: border-box; letter-spacing: 0; width: 100%; max-width: none; flex: none; text-overflow: ellipsis; }
.ek-unter { display: flex; align-items: center; gap: 8px; font-size: 13px; line-height: 18px; min-width: 0; white-space: nowrap; }
.ek-unter .proj-crumb { color: var(--accent-text); } .ek-unter .proj-crumb:hover { color: var(--accent-text); text-decoration: underline; }
.ek-stand { display: inline-flex; align-items: center; gap: 4px; color: var(--muted); font-size: 13px; white-space: nowrap; }
.ekopf .avs { gap: 0; } .ekopf .avs .av { width: 28px; height: 28px; margin-left: -3px; border-color: var(--bg); }
.ek-agentda { display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 4px; margin-right: 10px; border-radius: 999px; background: var(--agent-soft); font-size: 14px; white-space: nowrap; }
.ek-agentda > svg { box-sizing: border-box; width: 28px; height: 28px; padding: 5px; border-radius: 8px; background: var(--agent); color: var(--on-agent); } .ek-agentda > span { overflow: hidden; text-overflow: ellipsis; max-width: 22ch; }
.ek-komm.btn { padding: 0 12px; } .ek-komm.on { background: var(--main-10); } .ek-komm span:empty { display: none; } .ek-pub { display: inline-flex; }
.emenu { flex: none; z-index: 20; } .emenu > summary { list-style: none; } .emenu[open] > summary { background: var(--main-10); }
.emenu .amenu-list { width: min(300px, 90vw); max-height: calc(100vh - 80px); overflow: auto; border-radius: var(--radius); z-index: 40; }
.emenu .amenu-list > a, .emenu .amenu-list > button:not([hidden]), .emenu .amenu-list > form > button, .emenu .amenu-sub > summary { display: flex; align-items: center; gap: 12px; min-height: 40px; box-sizing: border-box; font-size: 15px; }
.emenu .amenu-list svg { flex: none; color: var(--muted); } .emenu .danger-text svg { color: inherit; } .emenu .amenu-sub > summary::after { margin-left: auto; }
.emenu .nur-schmal { display: none !important; }
.ebody { flex: 1; min-height: 0; display: flex; position: relative; } .emain { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.ezeile { flex: none; display: flex; align-items: center; gap: 12px; min-height: 48px; box-sizing: border-box; padding: 6px 16px; border-bottom: 1px solid var(--border); background: var(--bg); }
.ezeile .tools { flex: 1; min-width: 0; align-items: center; gap: 8px; flex-wrap: nowrap; }
.ezeile .seg { flex: none; } .app.neu .seg .btn { font-size: 14px; padding: 5px 13px; } .app.neu .seg .btn.on { background: var(--panel); color: var(--text); box-shadow: 0 1px 2px rgba(0,0,0,.12); }
.ezeile .btn { height: 36px; padding: 0 14px; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; flex: none; } .ezeile .seg .btn { height: auto; }
.ezeile .ibtn:disabled { opacity: .4; cursor: default; background: none; }
.ezeile .wahl { height: 36px; margin: 0; } .ezeile .wahl[hidden] { display: none; } .ezeile .wahl select { height: 32px; max-width: 170px; }
.ezeile .fmtbar { position: static; max-width: none; margin: 0; padding: 0; border: 0; box-shadow: none; background: none; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; backdrop-filter: none; }
.ezeile .fmt { min-width: 36px; height: 36px; } .ezeile .fmt-h { height: 36px; font-size: 14px; } .fmt-auge { display: none; }
.app.neu .ezeile.unten .seg { order: 2; }
/* Wird es eng, fallen seltene Formate weg, statt abgeschnitten zu sein (Tastenk\xFCrzel bleiben) */
.ezeile { container: ezeile / inline-size; }
@container ezeile (max-width: 930px) { .fmtbar :is([data-fmt="hr"], [data-fmt="quote"]) { display: none; } }
@container ezeile (max-width: 820px) { .fmtbar :is([data-fmt="strike"], [data-fmt="code"], [data-fmt="table"], .fmt-sep) { display: none; } }
@container ezeile (max-width: 660px) { .fmtbar :is([data-fmt="number"], [data-fmt="task"], .fmt-h) { display: none; } }
.app.neu:has(.work[data-view="preview"]) .ezeile .fmtbar { visibility: hidden; }
@media (max-width: 759px) { .app.neu:has(.work[data-view="preview"]) .ezeile.unten :is(.fmtbar, .tools) { display: none; } .ezeile.unten .fmt-auge[aria-pressed="true"] { margin: 0 auto; gap: 8px; padding: 0 16px; } .fmt-auge[aria-pressed="true"] .auge-text { display: inline-flex; align-items: center; gap: 8px; } .fmt-auge[aria-pressed="true"] .auge-zu { display: none; } .auge-zu { display: inline-flex; } }
.app.neu .side { position: static; width: 360px; padding: 0; box-shadow: none; display: flex; flex-direction: column; overflow: hidden; } .app.neu .side[hidden] { display: none; }
.side-reiter { flex: none; display: flex; align-items: center; justify-content: space-between; padding: 0 8px 0 20px; height: 52px; border-bottom: 1px solid var(--border); } .side-reiter > div { display: flex; gap: 18px; height: 100%; }
.side-reiter button:not(.ibtn) { all: unset; cursor: pointer; font-size: 15px; color: var(--muted); box-sizing: border-box; border-bottom: 2px solid transparent; height: 100%; } .side-reiter button[aria-pressed="true"]:not(.ibtn) { color: var(--text); font-weight: 600; border-bottom-color: var(--accent-text); }
.side-reiter button:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; border-radius: 4px; }
.side-inhalt { flex: 1; min-height: 0; overflow: auto; padding: 16px 20px 20px; } .side-inhalt > section > h3:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.app.neu [data-p="comments"]:not([hidden]) { display: flex; flex-direction: column; min-height: 100%; box-sizing: border-box; } .app.neu #clist { order: 1; flex: 1; gap: 0; } .app.neu #cform { order: 2; position: sticky; bottom: -20px; padding: 12px 0 20px; background: var(--panel); }
.app.neu .comment { border: 0; border-bottom: 1px solid var(--border); border-radius: 0; padding: 14px 0; } .app.neu .comment .quote { background: var(--warn-soft); border: 0; border-radius: 8px; padding: 4px 10px; font-size: 13px; align-self: flex-start; } .app.neu .ctext { font-size: 15px; }
.app.neu .editor-pane { overflow: auto; } .app.neu .editor-pane .cm-editor { height: auto; min-height: 100%; }
.db-chip[data-c="offen"] { background: var(--gray); } .db-chip[data-c="arbeit"] { background: var(--info-soft); color: var(--info-text); } .db-chip[data-c="fertig"] { background: var(--main-10); color: var(--accent-text); }
@media (max-width: 1100px) { .app.neu .side { position: absolute; right: 0; top: 0; bottom: 0; z-index: 15; box-shadow: -8px 0 24px rgba(0,0,0,.12); } .ek-agent [data-label] { display: none; } .ek-agent.btn { padding: 0 11px; } }
@media (max-width: 759px) {
  .app.neu, .root:has(.app.neu) { height: 100dvh; }
  .app.neu .ekopf { padding: 0 8px; gap: 2px; } .ek-art, .ekopf .ek-agent, .ekopf .avs > .av, .ek-unter .proj-crumb { display: none; } .ek-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .ekopf .ibtn, .ekopf .btn.ek-teilen, .ek-komm.btn { width: 44px; height: 44px; padding: 0; justify-content: center; } .ekopf .ek-komm:has(#ccount:not(:empty)) { width: auto; padding: 0 8px; } .ekopf .btn.ek-teilen { background: none; color: var(--text); }
  .ek-titel { flex: 1; } .ekopf .spacer { display: none; } .ek-titel .title { font-size: 16px; margin-left: 0; } .ek-unter { padding-left: 6px; }
  .emenu .nur-schmal { display: flex !important; } .emenu .amenu-list > a, .emenu .amenu-list > button:not([hidden]), .emenu .amenu-list > form > button, .emenu .amenu-sub > summary { min-height: 44px; }
  .ekopf .avs { position: absolute; top: 68px; left: 12px; z-index: 3; min-height: 0; } .ekopf .ek-agentda { margin: 0; }
  .app.neu:has(.ek-agentda) .emain { padding-top: 48px; }
  .app.neu .side { position: fixed; inset: 60px 0 0; width: auto; border: 0; z-index: 16; }
  .ezeile { padding: 4px 12px; gap: 6px; overflow-x: auto; scrollbar-width: none; } .ezeile.unten { order: 2; border: 0; border-top: 1px solid var(--border); padding-bottom: calc(4px + env(safe-area-inset-bottom)); } .ezeile.unten .seg { display: none; }
  .ezeile.unten .fmt-auge { display: inline-flex; margin-left: auto; } .fmt-auge[aria-pressed="true"] { background: var(--main-10); color: var(--accent-text); }
  .ezeile .fmt, .ezeile .ibtn { min-width: 44px; height: 44px; } .db-zeile #addrec { order: -1; width: 44px; height: 44px; padding: 0; justify-content: center; } .db-zeile .nur-breit, .db-zeile .wahl .muted { display: none; } .app.neu .editor-pane { padding: 0 16px; }
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --info-text: #9cc4f5; --info-soft: #16283d; } }

/* Werkzeugzeile je Art (design/redesign-v2) */
.ezeile:not(.eingebettet):not(:has(.seg, #kind-tools > *)) { display: none; }
.ezeile.menues { position: relative; z-index: 18; }
.app.neu:has(.ek-haupt:empty) .ek-haupt { display: none; }
.zsep { flex: none; width: 1px; height: 20px; margin: 0 4px; background: var(--border-strong); }
.ezeile .btn.ghost[aria-pressed="true"], .ezeile .ibtn[aria-pressed="true"], .ezeile .dropdown[open] > summary { background: var(--main-10); color: var(--accent-text); }
.ezeile .dropdown > .dropdown-menu { right: auto; left: 0; border-radius: var(--radius); max-height: min(70vh, 560px); overflow: auto; z-index: 40; }
.ezeile .dropdown-menu .btn { height: auto; min-height: 36px; font-weight: 400; }
.mzeilen > button { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 14px; min-width: 270px; min-height: 40px; padding: 8px 12px; border-radius: 10px; cursor: pointer; color: var(--text); }
.mzeilen > button:hover { background: var(--gray); } .mzeilen > button:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -2px; }
.mzeilen svg { flex: none; color: var(--muted); } .mzeilen b { display: block; font-size: 15px; font-weight: 500; line-height: 20px; } .mzeilen small { display: block; font-size: 13px; line-height: 18px; color: var(--muted); }
.split { display: inline-flex; flex: none; } .split > .btn { border-radius: 999px 0 0 999px; padding-right: 12px; } .split .dropdown > summary.btn { border-radius: 0 999px 999px 0; padding: 0 12px 0 9px; border-left: 1px solid color-mix(in srgb, var(--on-main) 35%, transparent); }
.split .dropdown > .dropdown-menu { right: 0; left: auto !important; border-radius: var(--radius); z-index: 40; }
.ekopf:has(.split .dropdown[open]) { z-index: 21; position: relative; }
/* Tabelle */
.fx-z { display: none; }
.app.neu .formula-bar { background: var(--bg); padding: 6px 12px 6px 8px; } .app.neu .cell-name { border: 0; font: 600 14px var(--sans); } .app.neu .fx-z { display: inline; font: italic 14px Georgia, serif; color: var(--muted); }
.grid td.peer { --l: var(--c); }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .grid td.peer, :root:not([data-theme="light"]) .thumb.peer .mini { --l: color-mix(in oklab, var(--c) 62%, white); } }
:root[data-theme="dark"] .grid td.peer, :root[data-theme="dark"] .thumb.peer .mini { --l: color-mix(in oklab, var(--c) 62%, white); }
.grid td.peer { box-shadow: inset 0 0 0 2px var(--l); } .thumb.peer .mini { border-color: var(--l, var(--c)); }
/* Folien und Pr\xE4sentation */
.ezeile .ribbon { flex: 1; min-width: 0; flex-wrap: nowrap; padding: 0; border: 0; background: none; gap: 4px; } .ezeile .ribbon .rsep { align-self: center; height: 20px; margin: 0 4px; background: var(--border-strong); }
.ezeile .rb { height: 36px; min-width: 36px; padding: 0 8px; gap: 6px; border-radius: 10px; font-size: 14px; } .ezeile .rb span:not(.aa, .tcol) { font-size: 14px; } .ezeile .rb svg { width: 19px; height: 19px; } .ezeile .rb > svg:last-child:not(:first-child) { width: 14px; height: 14px; }
.ezeile .ribbon .rg[hidden], .ezeile .ribbon .rsep:has(+ .rg[hidden]) { display: none; }
.ezeile .ribbon #newmenu > summary { padding: 0 8px; } .ezeile .pres-tpl { margin-left: auto; }
.slpt { min-width: 2.2ch; text-align: center; font-size: 14px; font-variant-numeric: tabular-nums; }
.dropdown-menu.quer { flex-direction: row; min-width: 0; }
.foliennr { display: none; margin: 0; }
.app.neu .slides-work { grid-template-columns: 190px minmax(0, 1fr) 320px; } .app.neu .pres-work { grid-template-columns: 190px minmax(0, 1fr); } .app.neu .pres-work.pres-gridmode { grid-template-columns: minmax(0, 1fr); }
.app.neu .slides-work.insp-zu, .app.neu:has(#side:not([hidden])) .slides-work { grid-template-columns: 190px minmax(0, 1fr); } .app.neu .slides-work.insp-zu .inspector, .app.neu:has(#side:not([hidden])) .slides-work .inspector { display: none; }
.app.neu .slides-work, .app.neu .pres-work, .app.neu .slides-work .rail, .app.neu .pres-rail, .app.neu .stage-wrap, .app.neu .pres-stagewrap, .app.neu .stage-col { background: var(--seite); }
.app.neu .notes-pane { background: var(--bg); padding: 10px 16px; }
.app.neu .inspector { position: relative; padding: 0 16px 16px; } .app.neu .inspector > .seg { position: sticky; top: 0; z-index: 2; margin: 0 -16px; padding: 0 16px; min-height: 48px; background: var(--panel); border-radius: 0; border-bottom: 1px solid var(--border); display: flex; gap: 18px; align-items: stretch; }
.app.neu .inspector > .seg .btn { background: none; box-shadow: none; border-radius: 0; padding: 0; color: var(--muted); font-weight: 400; border-bottom: 2px solid transparent; } .app.neu .inspector > .seg .btn.on { color: var(--text); font-weight: 600; border-bottom-color: var(--accent-text); }
.insp-x { position: absolute; right: 8px; top: 4px; z-index: 3; }
/* Wird die Zeile eng: erst Beschriftungen, dann seltene Werkzeuge weg */
@container ezeile (max-width: 1080px) { .ribbon .rb > span:not(.aa, .tcol) { display: none; } }
@container ezeile (max-width: 1290px) { .pres-tpl .muted { display: none; } .ezeile .pres-ribbon .pres-tpl { padding-left: 8px; } .ezeile .pres-ribbon .pres-tpl select { max-width: 150px; } }
@container ezeile (max-width: 1190px) { .pres-ribbon .rb > span { display: none; } }
@container ezeile (min-width: 720px) and (max-width: 880px) { .pres-ribbon .rsep { display: none; } .ezeile .pres-ribbon .rb { min-width: 32px; padding: 0 5px; } .ezeile .pres-ribbon .pres-tpl select { max-width: 84px; } }
@container ezeile (min-width: 720px) and (max-width: 820px) { .pres-ribbon #pres-add { font-size: 0; gap: 0; padding: 0 8px; } }
@media (max-width: 1100px) { .ekopf.praes .ek-teilen .ek-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .ekopf.praes .ek-teilen { padding: 0 11px; } }
@media (max-width: 759px) {
  .ezeile.unten.menues { overflow: visible; } .ezeile .nur-breit { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .ezeile.unten.menues:not(.eingebettet) .dropdown-menu { top: auto; bottom: calc(100% + 8px); }
  .ezeile.menues .tools { justify-content: space-between; gap: 0; } .ezeile.menues .btn.ghost { min-width: 44px; height: 44px; padding: 0 8px; justify-content: center; } .ezeile.menues .dropdown > summary svg:last-child:not(:first-child) { display: none; } .ezeile.menues .zsep { display: none; }
  .ezeile .dropdown:last-child > .dropdown-menu { left: auto; right: 0; }
  .ekopf.praes .ek-teilen { display: none; } .ekopf .split > .btn { width: 44px; height: 44px; padding: 0; border-radius: 50%; justify-content: center; } .ekopf .split .dropdown { display: none; }
  .app.neu .sheet-work .formula-bar { order: 2; border-bottom: 0; border-top: 1px solid var(--border); } .app.neu .formula-bar input { font-size: 16px; min-width: 0; }
  .ezeile.menues .ribbon { justify-content: space-between; gap: 0; } .ezeile .ribbon .rsep, .ribbon .folie-akt, .ribbon #newmenu, .ezeile .pres-tpl, .ezeile #pres-gridbtn { display: none; } .ezeile .rb { min-width: 40px; height: 44px; padding: 0; } .ezeile.menues .ribbon #addslide, .ezeile.menues .ribbon #pres-add { width: 40px; height: 44px; padding: 0; font-size: 0; gap: 0; background: none; justify-content: center; } .ezeile .ribbon .btn svg { width: 20px; height: 20px; }
  .ezeile .ribbon #textgruppe:not([hidden]) { position: absolute; left: 0; right: 0; bottom: 100%; padding: 4px 8px; justify-content: space-between; background: var(--bg); border-top: 1px solid var(--border); }
  .app.neu .slides-work, .app.neu .slides-work.insp-zu, .app.neu:has(#side:not([hidden])) .slides-work, .app.neu .pres-work { display: flex; flex-direction: column; overflow: hidden; }
  .app.neu .stage-col, .app.neu .pres-col { flex: 1; min-height: 0; overflow: auto; } .app.neu .slides-work .rail, .app.neu .pres-rail { order: 2; flex: none; flex-direction: row; max-height: 110px; border: 0; border-top: 1px solid var(--border); background: var(--bg); }
  .foliennr { display: block; padding: 24px 16px 0; font-size: 14px; } .app.neu .stage-wrap, .app.neu .pres-stagewrap { flex: none; min-height: 0; padding: 12px 16px; } .app.neu .pres-stagewrap { height: calc((100vw - 32px) * 9 / 16 + 32px); padding: 0; }
  .app.neu .notes-pane { margin: 8px 16px 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel); }
  .app.neu .slides-work .inspector { position: fixed; inset: auto 0 0; z-index: 30; max-height: 70dvh; border-top: 1px solid var(--border); border-radius: var(--radius-lg) var(--radius-lg) 0 0; box-shadow: 0 -8px 32px rgba(0,0,0,.18); }
  .pres-dlg { margin: auto 0 0; width: 100vw; max-width: 100vw; border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
}
@media (min-width: 760px) { .nur-schmal-zeile { display: none !important; } }
.app.neu .pres-ribbon .rsep:has(+ .pres-tpl) { display: none; } .ezeile .pres-ribbon .pres-tpl select { padding: 0 30px 0 4px; font-size: 14px; max-width: 200px; }
.app.neu .pres-ri.on .pres-thumb, .app.neu .pres-gi.on .pres-thumb { border-color: var(--accent-text); box-shadow: 0 0 0 1px var(--accent-text); }
.app.neu .rail-add { font: 500 14px var(--sans); text-transform: none; letter-spacing: 0; border: 0; aspect-ratio: auto; min-height: 40px; color: var(--text); border-radius: 10px; }
@media (max-width: 759px) { .ezeile .lu-warnbtn { padding: 0 10px; } .app.neu .rail-add { display: none; } }
.app.neu .formula-bar input { font-family: var(--sans); } .app.neu .grid th.an { background: var(--main-10); color: var(--accent-text); font-weight: 600; }
@media (max-width: 759px) { .ezeile.menues .ribbon > .rg:not(#textgruppe, .folie-akt) { display: contents; } .ezeile.menues .ribbon > .rg[hidden] { display: none; } }
/* Eingebettet teilen sich Werkzeuge, Pr\xE4sentieren und Men\xFC eine Zeile: Seltenes wandert ins Men\xFC bzw. in den Layout-Dialog */
@container ezeile (max-width: 1080px) {
  .ezeile.eingebettet .ribbon :is(.folie-akt, .pres-tpl, #pres-gridbtn, .rsep) { display: none; } .eingebettet .emenu [data-folie] { display: flex !important; }
}
@container ezeile (max-width: 760px) {
  .eingebettet > .ek-stand, .eingebettet > .avs { display: none; } .eingebettet .split .ek-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .eingebettet .ribbon :is(#addslide, #pres-add) { font-size: 0; gap: 0; padding: 0 8px; } .eingebettet .ribbon #newmenu { display: none; }
}
@container ezeile (max-width: 520px) { .eingebettet .split .dropdown, .ezeile.eingebettet.menues .ribbon > .rg:first-child:not(#textgruppe), .eingebettet #undo, .eingebettet #redo, .eingebettet .zsep { display: none; } .eingebettet .split > .btn { border-radius: 999px; padding: 0 10px; } }
@container ezeile (max-width: 520px) { .ezeile.eingebettet.menues .ribbon :is(.rb, #addslide, #pres-add, summary), .ezeile.eingebettet.menues > .tools ~ :is(.ek-haupt, .emenu) :is(.btn, summary), .ezeile.eingebettet.menues .ek-komm, .ezeile.eingebettet.menues .ibtn { min-width: 36px; width: 36px; padding: 0; justify-content: center; } .ezeile.eingebettet.menues { gap: 2px; padding: 0 6px; } }

/* \xDCbrige Ansichten (design/redesign-v2): Konto-Men\xFC, Projekte, Skills im Projekt, Kacheln, Versionen */
.konto { width: 296px; border-color: var(--border-strong); }
.konto-g { padding: 6px 0; border-top: 1px solid var(--border); } .konto-wer + .konto-g:not(.nicht-breit), .konto-g.nicht-breit { border-top: 0; }
.konto .konto-g a, .konto .konto-ende button { display: flex; align-items: center; gap: 12px; padding: 8px 10px; } .konto .konto-g a.nur-handy { display: none; }
.konto a > span:not(.konto-pfeil) { flex: 1; min-width: 0; } .konto small { display: block; font-size: 13px; line-height: 18px; color: var(--muted); font-weight: 400; } .konto .ic { flex: none; color: var(--muted); }
.konto-pfeil { display: none; } .konto-ende { border-top: 1px solid var(--border); padding-top: 6px; }
.dlg-ende { display: flex; justify-content: flex-end; gap: 8px; }
main.projekte .section-head { align-items: flex-start; } main.projekte .section-head p { margin: 4px 0 0; } .anlegen::first-letter { text-transform: uppercase; } .nur-breit-text + .anlegen::first-letter { text-transform: none; } .anlegen { display: inline-block; }
main.projekte h2 { font-size: 17px; margin: 0 0 12px; }
.ptiles { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); gap: 16px; }
.ptile { padding: 16px; min-height: 168px; box-sizing: border-box; gap: 10px; } .ptile-kopf { display: flex; align-items: center; gap: 12px; } .ptile-kopf h3 { flex: 1; min-width: 0; margin: 0; font-size: 17px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ptile-kopf form { position: relative; z-index: 2; margin: 0; flex: none; } .ptile-pfeil { display: none; color: var(--muted); } .ptile-desc { margin: 0; font-size: 14px; }
.ptile-fuss { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; } .ptile-fuss .avs { flex: none; }
.marke { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px 2px 7px; border-radius: 999px; font-size: 13px; line-height: 20px; font-weight: 500; white-space: nowrap; } .marke.gut { background: var(--main-10); color: var(--accent-text); } .marke.offen { background: var(--warn-soft); color: var(--warn-text); }
.pskill-kopf { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 12px; } .pskill-kopf p { margin: 0; flex: 1 1 320px; }
.pskills { list-style: none; margin: 0; padding: 0; } .pskill { display: flex; align-items: center; gap: 16px; padding: 14px 4px; border-bottom: 1px solid var(--border); } .pskill form { margin: 0; flex: none; }
.pskill-text { flex: 1; min-width: 0; display: flex; flex-direction: column; } .pskill-text a { color: inherit; } .pskill-stand { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; text-align: right; }
.leer-mitte { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding: 64px 16px; } .leer-mitte h2, .leer-mitte p { margin: 0; } .leer-mitte > .ic { color: var(--muted); } .leer-mitte > .btn, .leer-mitte > details { margin-top: 8px; }
.skill-dazu > .dropdown-menu { width: min(320px, 86vw); box-sizing: border-box; padding: 14px; gap: 10px; text-align: left; z-index: 20; } .skill-dazu select { width: 100%; } .skill-dazu p { margin: 0; }
.akachel { padding: 0; gap: 0; min-height: 0; } .akachel .tile-thumb { margin: 0; background: var(--seite); aspect-ratio: 2 / 1; } .akachel-text { padding: 12px 48px 12px 14px; min-width: 0; } .akachel .tile-title { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.akachel-art { display: flex; align-items: center; gap: 6px; margin-top: 2px; white-space: nowrap; } .akachel-art span { overflow: hidden; text-overflow: ellipsis; } .akachel > .avs { position: absolute; right: 10px; top: 10px; }
.tile.akachel > .amenu { top: auto; bottom: 14px; right: 8px; } .akachel .amenu-btn { background: none; border-color: transparent; box-shadow: none; } .akachel .amenu-btn:hover, .akachel .amenu[open] > .amenu-btn { background: var(--gray); }
/* Versionen */
.side-inhalt:has(> [data-p="versions"]:not([hidden])) { display: flex; flex-direction: column; } .side-inhalt > [data-p="versions"]:not([hidden]) { flex: 1; display: flex; flex-direction: column; }
#vmeldung:empty { display: none; } #vmeldung { background: var(--main-10); border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; }
#vlist h4 { margin: 14px 0 6px; font-size: 13px; font-weight: 600; color: var(--muted); } #vlist > h4:first-child { margin-top: 0; } .vliste { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.vzeile { all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: center; gap: 12px; padding: 9px 10px; border-radius: 12px; border: 1px solid transparent; cursor: pointer; } .vzeile:hover { background: var(--gray); } .vzeile:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 1px; }
.vzeile > span:nth-child(2) { flex: 1; min-width: 0; } .vzeile b { display: block; font-size: 15px; font-weight: 500; } .vzeile small { display: block; font-size: 13px; color: var(--muted); } .vzeile .av { flex: none; margin: 0; } .vzeile .marke { padding: 2px 10px; } .av.vjetzt { background: var(--gray); color: var(--text); }
.emain.zeigt-fassung ~ .side .vzeile[aria-pressed="true"] { background: var(--main-10); border-color: var(--accent-text); }
.aktionen { margin-top: auto; padding-top: 16px; } .aktionen > summary { list-style: none; display: flex; align-items: center; gap: 10px; padding: 14px 2px; border-top: 1px solid var(--border); cursor: pointer; font-weight: 500; font-size: 15px; } .aktionen > summary::-webkit-details-marker { display: none; } .aktionen > summary > span:first-of-type { flex: 1; } .aktionen[open] > summary > .ic:last-child { transform: rotate(90deg); }
.emain { position: relative; } .fassung { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; background: var(--bg); } .fassung[hidden] { display: none; }
.fassung-kopf { flex: none; display: flex; align-items: center; gap: 12px; padding: 10px 16px; background: var(--info-soft); color: var(--info-text); } .fassung-kopf > .ic { flex: none; } .fassung-kopf > div { flex: 1; min-width: 0; } .fassung-kopf b, .fassung-kopf .small { display: block; } .fassung-kopf .btn { flex: none; }
.fassung iframe { flex: 1; width: 100%; min-height: 0; border: 0; background: var(--bg); } .fassung-text { flex: 1; min-height: 0; overflow: auto; margin: 0; padding: 24px 32px; white-space: pre-wrap; font: 15px/1.6 var(--sans); }
.fassung-seite .pub { padding: 32px 24px; }
/* R\xFCckmeldungen aus dem Abgleich mit dem Entwurf */
.grid td.peer { z-index: 2; overflow: visible; } .grid td.peer .pz { display: block; overflow: hidden; text-overflow: ellipsis; } .grid td.peer::after { right: auto; left: 100%; top: -2px; font-size: 12px; line-height: 16px; padding: 1px 6px; white-space: nowrap; border-radius: 0 6px 6px 0; } .grid td.peer:last-child::after { left: auto; right: 100%; border-radius: 6px 0 0 6px; }
@media (min-width: 1200px) { .konto .konto-g.nicht-breit { display: none; } }
@media (max-width: 759px) {
  .konto { inset: 0 0 72px; width: auto; max-height: none; height: auto; border: 0; border-radius: 0; box-shadow: none; padding: 20px 20px 24px; background: var(--bg); } .konto-wer { padding: 0 0 16px; font-size: 20px; } .konto-wer .av { width: 40px; height: 40px; font-size: 15px; }
  .konto .konto-g { border: 1px solid var(--border) !important; border-radius: var(--radius); background: var(--panel); padding: 0 14px; margin-bottom: 10px; } .konto .konto-g a, .konto .konto-g a.nur-handy { display: flex !important; min-height: 48px; padding: 4px 0; border-radius: 0; } .konto .konto-g a + a { border-top: 1px solid var(--border); } .konto .konto-g a:hover { background: none; } .konto small { display: none; } .konto-pfeil { display: block; }
  .konto-ende { display: flex; align-items: center; justify-content: space-between; border: 0; padding: 0 14px; } .konto .konto-ende button { padding: 12px 0; font-weight: 500; }
  .nur-breit-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .nur-breit-text + .anlegen::first-letter { text-transform: uppercase; }
  .ptiles { gap: 10px; } .ptile { min-height: 0; padding: 14px; gap: 0; } .ptile-desc, .ptile-fuss .avs, .ptile-kopf form { display: none; } .ptile-pfeil { display: block; } .ptile-fuss { padding-left: 60px; margin-top: -14px; } .ptile-kopf h3 { padding-bottom: 14px; }
  .pskill { flex-wrap: wrap; gap: 8px 14px; } .pskill-text { flex-basis: calc(100% - 70px); } .pskill-stand { flex: 1; align-items: flex-start; text-align: left; padding-left: 54px; }
  .fassung { position: fixed; inset: 60px 0 0; z-index: 17; } .fassung-kopf { flex-wrap: wrap; } .fassung-kopf > div { flex-basis: calc(100% - 40px); } .fassung-kopf .btn { flex: 1; min-height: 44px; justify-content: center; } .fassung-seite .pub { padding: 20px 16px; }
  .app.neu .grid td, .app.neu .grid th { height: 36px; box-sizing: border-box; }
  .ezeile.menues .ribbon { display: contents; }
}
main .ptile-kopf .tile-link, main .pskill-text a { text-decoration: none; } main .pskill-text a:hover { text-decoration: underline; }
.akachel .tile-thumb { height: 112px; aspect-ratio: auto; padding: 14px 0 0; box-sizing: border-box; display: flex; justify-content: center; border-bottom: 0; } .akachel .tile-thumb img, .akachel:hover .tile-thumb img { width: 72%; height: auto; align-self: flex-start; aspect-ratio: 16 / 9; object-fit: cover; object-position: top; border: 1px solid var(--border); border-radius: 6px 6px 0 0; transform: none; }
@media (max-width: 759px) {
  main.projekte .section-head { flex-wrap: nowrap; align-items: center; } main.projekte .section-head p { display: none; } .ptile-fuss { padding-left: 52px; }
  .konto { bottom: calc(59px + max(6px, env(safe-area-inset-bottom))); } .konto-v span { display: none; }
}
.lu-x.lu-xkopf { padding-top: 24px; }

/* Klassifizierung (shared/klassifizierung.js, Ma\xDFe wie MARKE): Stufenskala und Wort. --k = 1 px der 1280er Folie */
.skala { display: inline-flex; gap: 4px; flex: none; } .skala i { display: block; width: 9px; height: 9px; box-sizing: border-box; border: 1.5px solid currentColor; } .skala i.an { background: currentColor; }
.klasse-marke { --k: .078125cqw; position: absolute; left: calc(var(--mx) * var(--k)); top: calc(var(--my) * var(--k)); z-index: 2; font: 700 calc(15 * var(--k))/calc(18 * var(--k)) "Rethink Sans", Arial, sans-serif; letter-spacing: 0; white-space: nowrap; pointer-events: none; }
.klasse-marke > span { display: block; } .klasse-marke > svg { display: block; width: calc(44 * var(--k)); height: calc(8 * var(--k)); margin-bottom: calc(5.5 * var(--k)); } .klasse-marke.feld { background: #fff; margin: calc(-6 * var(--k)) 0 0 calc(-8 * var(--k)); padding: calc(6 * var(--k)) calc(8 * var(--k)); }
.slide-foot.neben { left: var(--fl); }
.klasse-chip { display: inline-flex; align-items: center; gap: 8px; height: 36px; box-sizing: border-box; padding: 0 12px; border: 1px solid var(--border-strong); border-radius: 999px; background: transparent; color: var(--text); font: 500 14px/1 var(--sans); white-space: nowrap; flex: none; } button.klasse-chip { cursor: pointer; } button.klasse-chip:hover { background: var(--main-10); } .klasse-chip:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.klasse-chip svg { flex: none; color: var(--muted); } .ek-klasse { display: inline-flex; flex: none; margin-left: 8px; } .ek-klasse:empty { display: none; }
@supports (field-sizing: content) { @media (min-width: 760px) { .ekopf:has(.ek-klasse) .ek-titel { flex-basis: auto; max-width: 420px; } .ek-titel h1.title { white-space: nowrap; overflow: hidden; margin-right: 0; } .ekopf:has(.ek-klasse) .ek-titel input.title { field-sizing: content; width: auto; max-width: calc(100% + 7px); } } }
@media (min-width: 760px) and (max-width: 1100px) { .ekopf .klasse-chip > span:not(.skala) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
@container ezeile (max-width: 1080px) { .eingebettet .klasse-chip { padding: 0 10px; gap: 4px; } .eingebettet .klasse-chip > span:not(.skala) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
@container ezeile (max-width: 940px) { .eingebettet:has(.ek-klasse:not(:empty)) > .ek-stand, .eingebettet:has(.ek-klasse:not(:empty)) .split .ek-text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
dialog.klasse-dlg { width: min(566px, calc(100vw - 32px)); padding: 24px; box-sizing: border-box; } .klasse-dlg h2 { margin: 0; } .klasse-dlg form { gap: 0; } .klasse-dlg form > p { margin: 6px 0 14px; } .klasse-dlg .row { margin-top: 16px; }
.klasse-wahl { display: flex; flex-direction: row; align-items: center; gap: 12px; padding: 10px 14px 10px 10px; border: 2px solid transparent; border-radius: 10px; color: var(--text); cursor: pointer; } .klasse-wahl:hover { background: var(--seite); } .klasse-wahl:has(input:checked) { border-color: var(--accent-text); background: var(--main-10); }
.klasse-wahl > span:not(.skala) { display: grid; gap: 2px; flex: 1; min-width: 0; } .klasse-wahl b { font-weight: 600; } .klasse-wahl input { width: 20px; height: 20px; margin: 0; flex: none; accent-color: var(--accent-text); }
@media (max-width: 759px) {
  .folienzeile { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 16px 0; min-height: 44px; } .folienzeile .foliennr { padding: 0; } .folienzeile .ek-klasse { margin: 0; } .folienzeile .klasse-chip { height: 44px; padding: 0 16px; background: var(--panel); }
  dialog.klasse-dlg { margin: auto 0 0; width: 100vw; max-width: 100vw; max-height: 90dvh; border: 0; border-radius: var(--radius-lg) var(--radius-lg) 0 0; padding: 24px 16px calc(20px + env(safe-area-inset-bottom)); } .klasse-dlg .btn { min-height: 44px; }
}

/* Text drucken oder als PDF sichern (/d/:id/druck) */
body.druck-seite { color-scheme: light; background: #fff; color: #1f2328; --bg: #fff; --seite: #fff; --panel: #fff; --text: #1f2328; --muted: #57606a; --border: #d0d5d2; --gray: #e9ecea; --soft: #eef3f1; --accent-text: #0b6b4c; --main-10: #e2f7ef; }
.druck-leiste { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 12px; padding: 16px; }
@media print {
  @page { size: A4; margin: 20mm 20mm 18mm; }
  .druck-seite .druck-leiste { display: none; }
  .druck-seite, .druck-seite .pub { background: #fff; color: #1f2328; padding: 0; display: block; }
  .druck-seite .pub-md { max-width: none; border: 0; border-radius: 0; padding: 0; background: none; font-size: 11pt; line-height: 1.5; }
  .druck-seite .md > * { max-width: none; }
  .druck-seite .md h1 { font-size: 20pt; } .druck-seite .md h2 { font-size: 15pt; } .druck-seite .md :is(h1, h2, h3, h4) { break-after: avoid; } .druck-seite .md > :first-child { margin-top: 0; }
  .druck-seite .md :is(tr, img, pre, blockquote) { break-inside: avoid; } .druck-seite .md thead { display: table-header-group; }
  .druck-seite .md pre { white-space: pre-wrap; overflow-wrap: anywhere; } .druck-seite .md img { max-height: 230mm; } .druck-seite .fn-back { display: none; }
}

/* PDF-Dienst (server/pdf.js, web/share.js): nur im Druck, Papierformat setzt das Skript */
@media print {
  .pdf-seite, .pdf-seite * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body.pdf-seite { height: auto; overflow: visible; } .pdf-seite > main.pub { width: auto; max-width: none; margin: 0; padding: 0; overflow: visible; }
  .pdf-titel { margin: 0 0 6mm; font-size: 18pt; line-height: 1.2; } .pdf-zusatz { font-size: 12pt; color: var(--muted); } .pdf-leer { color: var(--muted); }
  .pdf-seite table.grid, .pdf-seite table.dbt { min-width: 0; border-collapse: collapse; font-size: 13px; border: 1px solid var(--border); }
  .pdf-seite :is(.grid, .dbt) :is(th, td) { position: static; min-width: 0; max-width: 340px; height: auto; padding: 5px 9px; border: 1px solid var(--border); text-align: left; vertical-align: top; white-space: normal; overflow: visible; overflow-wrap: anywhere; color: var(--text); font-size: inherit; cursor: auto; }
  .pdf-seite :is(.grid, .dbt) th { font-weight: 600; background-color: var(--soft); } .pdf-seite :is(.grid, .dbt) .num { text-align: right; white-space: nowrap; }
  .pdf-seite :is(.grid, .dbt) tr { break-inside: avoid; } .pdf-seite :is(.grid, .dbt) thead { display: table-header-group; }
  .pdf-block + .pdf-block { break-before: page; } .pdf-teil { margin: 0 0 2mm; font-size: 9pt; color: var(--muted); }
  .pdf-seite .pub-views { display: block; margin-top: 8mm; } .pdf-seite .pub-view { break-inside: avoid; margin: 0 0 8mm; max-width: 170mm; border: 0; padding: 0; box-shadow: none; }
  .pdf-seiten { margin-top: 10mm; } .pdf-seiten article { font-size: 11pt; } .pdf-seiten :is(h2, h3) { break-after: avoid; }
  .pdf-folie { position: relative; width: 1280px; height: 720px; overflow: hidden; break-after: page; break-inside: avoid; container-type: inline-size; } .pdf-folie:last-child { break-after: auto; }
  .pdf-folie > .slide { width: 100%; height: 100%; aspect-ratio: auto; } .pdf-folie > svg, .pdf-folie > img { position: absolute; inset: 0; width: 100%; height: 100%; }
  .pdf-deck h1 { margin: 30mm 0 4mm; font-size: 30pt; line-height: 1.15; } .pdf-deck h2 { margin: 14mm 0 3mm; font-size: 14pt; break-after: avoid; } .pdf-angaben { color: var(--muted); font-size: 10pt; }
  .pdf-deck table { width: 100%; border-collapse: collapse; font-size: 11pt; } .pdf-deck :is(td, th) { padding: 2mm 0; border-bottom: 1px solid var(--border); text-align: left; } .pdf-deck td small { margin-left: 3mm; color: var(--muted); font-size: 9pt; } .pdf-deck .num { text-align: right; width: 20mm; font-variant-numeric: tabular-nums; } .pdf-deck .ord th { padding-top: 6mm; font-size: 10pt; color: var(--muted); font-weight: 600; } .pdf-deck tr { break-inside: avoid; }
}

/* Handy: Blatt \u201EFormat\u201C im Text-Editor (design/text-ordner-v3) */
.fmt-mehr { display: none; }
.tx-einf { flex: none; } .tx-einf > summary { height: 36px; padding: 0 10px; } .tx-einf > .dropdown-menu { min-width: 300px; }
@media (min-width: 760px) { .ezeile .fmtbar { overflow: visible; } .ezeile:has(.tx-einf) { position: relative; z-index: 18; } }
@container ezeile (max-width: 960px) { .tx-einf > summary > span { display: none; } }
@container ezeile (max-width: 900px) { .ezeile .fmtbar .fmt, .fmtbar .fmt { min-width: 32px; } }
@media (max-width: 759px) { .tx-einf { display: none; } }
/* Formeln, Diagramme, Hinweise, Inhaltsverzeichnis */
.md .md-formel > code { background: none; padding: 0; font-family: var(--mono); font-size: .92em; } .md .md-formel math { font-family: "STIX Two Math", "Cambria Math", "Latin Modern Math", "Noto Sans Math", math; font-size: 1.12em; } .md .md-block { text-align: center; overflow-x: auto; overflow-y: hidden; padding: 6px 0; }
.md .md-fehler, .md .md-fehler > code { color: var(--danger-text); } .md .md-formel.md-fehler { text-decoration: underline wavy; text-underline-offset: 4px; }
.md .md-diagramm { text-align: center; } .md .md-diagramm img { max-width: 100%; height: auto; }
.md .md-hinweis { --h: #2f6fbf; box-sizing: border-box; padding: 12px 16px; margin-block: 18px; border-left: 4px solid var(--h); border-radius: 4px 10px 10px 4px; background: color-mix(in srgb, var(--h) 9%, transparent); } .md .md-hinweis > :last-child { margin-bottom: 0; } .md .md-hinweis > .md-hinweis-t { margin: 0 0 4px; font-weight: 600; } .md .md-hinweis > .md-hinweis-t + * { margin-top: 0; }
.md .md-h-tipp { --h: #1a7f4b; } .md .md-h-wichtig { --h: #7a4fbf; } .md .md-h-achtung { --h: #b7791f; } .md .md-h-vorsicht { --h: #c0362c; }
.md .md-inhalt { box-sizing: border-box; padding: 14px 18px; margin-block: 18px; border: 1px solid var(--border); border-radius: 12px; } .md .md-inhalt p { margin: 0; } .md .md-inhalt .md-inhalt-t { font-weight: 600; margin-bottom: 6px; } .md .md-inhalt ul { list-style: none; margin: 0; padding: 0; } .md .md-inhalt li { padding: 3px 0; } .md .md-e1 { padding-left: 20px !important; } .md .md-e2 { padding-left: 40px !important; }
@media print { .md .md-hinweis, .md .md-diagramm, .md .md-block { break-inside: avoid; } .md .md-hinweis { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
dialog.format-blatt { position: fixed; inset: auto 0 0; width: 100%; max-width: 560px; max-height: 88dvh; margin: 0 auto; box-sizing: border-box; overflow: auto; border: 0; border-radius: 20px 20px 0 0; background: var(--panel); color: var(--text); padding: 12px 16px calc(24px + env(safe-area-inset-bottom)); }
.format-blatt::backdrop { background: var(--schleier); }
.format-blatt .fb-kopf { display: flex; align-items: center; justify-content: space-between; } .format-blatt .ibtn { width: 44px; height: 44px; }
.format-blatt h2 { margin: 0; font-size: 18px; font-weight: 600; } .format-blatt h3 { margin: 12px 0 8px; font-size: 14px; font-weight: 500; color: var(--muted); }
.format-blatt [role=group] { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 8px; }
.format-blatt .fb-viele { grid-auto-flow: row; grid-template-columns: repeat(auto-fit, minmax(62px, 1fr)); }
.format-blatt [data-f] { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 64px; padding: 6px 2px; border: 0; border-radius: 12px; background: var(--gray); color: var(--text); font: 500 12px/1.2 var(--sans); cursor: pointer; }
.format-blatt [data-f][aria-pressed="true"] { background: var(--main-10); color: var(--accent-text); } .format-blatt [data-f]:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
@media (max-width: 759px) {
  .ezeile.unten .fmt-mehr { display: inline-flex; } .ezeile.unten { padding-inline: 8px; gap: 0; }
  .ezeile.unten .fmtbar :is([data-fmt="link"], [data-fmt="image"]) { display: none; } .ezeile.unten .fmtbar [data-fmt="task"] { display: inline-flex; }
}
@media (max-width: 374px) { .ezeile.unten .fmtbar [data-fmt="redo"] { display: none; } }

/* ---------- Ordner in Projekten ---------- */
.pordner .pitem-thumb, .pneu .pitem-thumb { display: grid; place-items: center; border-color: transparent; background: var(--main-10); color: var(--accent-text); }
.pordner-pfeil { margin-left: auto; flex: none; color: var(--muted); } .pordner-ziel { display: none; color: var(--accent-text); }
.pordner.ziel { background: var(--main-10); border-radius: var(--radius-feld); box-shadow: inset 0 0 0 2px var(--accent-text); } .pordner.ziel .pitem-thumb { background: var(--panel); } .pordner.ziel .pordner-info { display: none; } .pordner.ziel .pordner-ziel { display: block; }
.pitem.zieht { opacity: .45; box-shadow: none; }
.pgeist { position: fixed; z-index: 100; left: 0; top: 0; max-width: 280px; padding: 9px 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; pointer-events: none; border: 1px solid var(--border-strong); border-radius: var(--radius-feld); background: var(--panel); color: var(--text); box-shadow: var(--shadow); font-size: 14px; font-weight: 500; }
.pneu { display: flex; align-items: center; gap: 12px; margin: 0; padding: 11px 10px; border-bottom: 1px solid var(--border); } .pneu input { flex: 0 1 300px; min-width: 0; } .pneu[hidden] { display: none; }
.zieh ~ .pneu .pitem-thumb { margin-left: 34px; }
.ppfad { display: flex; align-items: center; gap: 6px; margin: 0 0 6px; min-height: 40px; } .ppfad nav { display: flex; align-items: center; gap: 6px; min-width: 0; color: var(--muted); } .ppfad nav a { color: var(--accent-text); text-decoration: none; padding: 5px 8px; margin-left: -8px; border-radius: 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .ppfad nav a:hover { text-decoration: underline; } .ppfad nav a.ziel { background: var(--main-10); box-shadow: inset 0 0 0 2px var(--accent-text); }
.ppfad h1 { flex: 1; min-width: 0; margin: 0; font-size: 16px; font-weight: 600; line-height: 1.4; letter-spacing: 0; overflow-wrap: anywhere; } .ppfad h1 .ic, .ppfad h1 svg { display: none; } .ppfad .amenu-btn { width: 40px; height: 40px; background: transparent; border-color: transparent; box-shadow: none; } .ppfad .amenu-btn:hover { background: var(--gray-hover); }
.pleer { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; padding: 48px 20px; box-shadow: none; } .pleer h2, .pleer p { margin: 0; } .pleer .row { justify-content: center; margin-top: 6px; }
.pmeldung { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 10px 14px; border-radius: var(--radius-feld); background: var(--main-10); } .pmeldung svg { flex: none; color: var(--accent-text); }
.pziele { list-style: none; margin: 0; padding: 0; } .pziele button, .pneuziel > summary { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 52px; box-sizing: border-box; padding: 8px 6px; border: 0; border-bottom: 1px solid var(--border); background: none; color: var(--text); font: inherit; font-size: 15px; text-align: left; cursor: pointer; list-style: none; }
.pziele button:hover:not(:disabled), .pneuziel > summary:hover { background: var(--gray-hover); } .pziele button:focus-visible, .pneuziel > summary:focus-visible { outline: 2px solid var(--accent-text); outline-offset: -2px; border-radius: 6px; } .pziele button:disabled { cursor: default; font-weight: 600; } .pziele span { flex: 1; min-width: 0; overflow-wrap: anywhere; } .pziele small, .pwahl small { display: block; font-size: 13px; font-weight: 400; color: var(--muted); } .pziele svg, .pneuziel > summary svg { flex: none; color: var(--accent-text); }
.pneuziel > summary::-webkit-details-marker { display: none; } .pneuziel form { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 0; } .pneuziel form input[name=title] { flex: 1 1 180px; min-width: 0; }
.pwahl { border: 0; margin: 0 0 16px; padding: 0; max-height: min(50vh, 420px); overflow-y: auto; } .pwahl legend { padding: 0 0 8px; } .pwahl label { display: flex; flex-direction: row; font-size: 15px; color: var(--text); align-items: center; gap: 12px; min-height: 52px; border-bottom: 1px solid var(--border); cursor: pointer; } .pwahl input { width: 20px; height: 20px; margin: 0 0 0 4px; flex: none; } .pwahl span:last-child { min-width: 0; overflow-wrap: anywhere; }
#pordnerweg h2 { margin: 0 0 10px; font-size: 19px; overflow-wrap: anywhere; } #pordnerweg p { margin: 0 0 20px; }
.ptitel { margin: 0 0 6px; font-size: 28px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; overflow-wrap: anywhere; }
.ek-unter .ord-crumb { max-width: 22ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--accent-text); } .ek-unter .ord-crumb::before { content: '\u203A '; color: var(--muted); } .ek-unter .ord-crumb:hover { text-decoration: underline; }
@media (max-width: 759px) {
  .pordner > .amenu, .pordner .pitem-thumb { display: none; } .pordner-pfeil { margin-right: 11px; } .pneu .pitem-thumb { display: none; } .pneu { flex-wrap: wrap; padding: 12px 0; } .pneu input { flex: 1 1 100%; } .pitems .pgriff { display: none; }
  .in-ordner .phead, .in-ordner .reiter, .ppfad nav { display: none; } .ppfad h1 { display: flex; align-items: center; gap: 10px; font-size: 26px; } .ppfad h1 .ic, .ppfad h1 svg { display: block; flex: none; color: var(--accent-text); } .ek-unter .ord-crumb { display: none; }
  dialog.dlg.blatt { margin: auto 0 0; width: 100vw; max-width: 100vw; max-height: 88dvh; border: 0; border-radius: 20px 20px 0 0; padding: 20px 16px calc(20px + env(safe-area-inset-bottom)); }
}

/* ---------- Direkt im fertigen Text schreiben (design/text-ordner-v3, Richtung A) ---------- */
.ezeile .modus { flex: none; order: 3; margin-left: auto; } .modus > summary { background: var(--gray); } .modus .dropdown-menu:not(.excalidraw *) { min-width: 300px; right: 0; left: auto; } .modus [data-view] i { display: none; margin-left: auto; color: var(--accent-text); } .modus [data-view][aria-pressed="true"] { background: var(--gray); } .modus [data-view][aria-pressed="true"] i { display: inline-flex; }
.ezeile:has(.modus) { position: relative; z-index: 18; }
.lv .cm-line { padding: 0; } .lv .cm-content { line-height: 1.6; }
.lv .lv-abstand { font-size: 10px; line-height: 12px; }
.lv .lv-h { font-weight: 600; letter-spacing: -.01em; } .lv .lv-h1 { font-size: 1.75em; line-height: 1.25; letter-spacing: -.02em; } .lv .lv-h2 { font-size: 1.24em; line-height: 1.4; padding-top: 10px; } .lv .lv-h3 { font-size: 1.08em; padding-top: 6px; } .lv .lv-h4 { font-size: 1em; padding-top: 4px; }
.lv .lv-punkt { display: inline-block; width: 1.7em; text-indent: 0; box-sizing: border-box; color: var(--muted); white-space: nowrap; } .lv .lv-haken { vertical-align: -2px; line-height: 1; } .lv .lv-haken .md-task { appearance: none; box-sizing: border-box; width: 18px; height: 18px; min-width: 0; min-height: 0; padding: 0; margin: 0; border: 1.5px solid var(--muted); border-radius: 5px; background: var(--panel) center / 14px no-repeat; cursor: pointer; } .lv .lv-haken .md-task:checked { border-color: var(--accent-text); background-color: var(--accent-text); background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5 L10 17.5 L19 7'/%3E%3C/svg%3E"); } @media (prefers-color-scheme: dark) { .lv .lv-haken .md-task:checked { filter: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23111' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5 L10 17.5 L19 7'/%3E%3C/svg%3E"); } } .lv .lv-haken .md-task:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px; }
.lv .lv-zitat { border-left: 3px solid var(--border-strong); padding-left: 14px; color: var(--muted); }
.lv .lv-hinweis { --h: #2f6fbf; padding-left: 16px; padding-right: 16px; border-left: 4px solid var(--h); background: color-mix(in srgb, var(--h) 9%, transparent); } .lv .lv-hin-tipp { --h: #1a7f4b; } .lv .lv-hin-wichtig { --h: #7a4fbf; } .lv .lv-hin-achtung { --h: #b7791f; } .lv .lv-hin-vorsicht { --h: #c0362c; }
.lv .lv-hin-a { padding-top: 10px; border-radius: 4px 10px 0 0; font-weight: 600; } .lv .lv-hin-z { padding-bottom: 10px; border-radius: 0 0 10px 4px; }
.lv .lv-code { font-family: var(--mono); font-size: .86em; background: color-mix(in srgb, var(--gray) 70%, transparent); padding-left: 16px; padding-right: 16px; } .lv .lv-code-a { border-radius: 10px 10px 0 0; padding-top: 6px; } .lv .lv-code-z { border-radius: 0 0 10px 10px; padding-bottom: 6px; } .lv .lv-sprache { font-family: var(--sans); font-size: 12px; color: var(--muted); }
.lv .lv-c { font-family: var(--mono); font-size: .9em; background: color-mix(in srgb, var(--gray) 70%, transparent); border-radius: 5px; padding: 1px 4px; } .lv .lv-roh { font-family: var(--mono); font-size: .86em; color: var(--muted); } .lv .lv-fn { font-size: .88em; }
.lv .lv-link { color: var(--accent-text); text-decoration: underline; text-underline-offset: 2px; text-decoration-thickness: 1px; } .lv .lv-fuss { color: var(--accent-text); font-size: .7em; line-height: 0; padding: 0 1px; }
.lv .lv-formel { display: inline; border: 0; background: none; padding: 0 1px; margin: 0; font: inherit; color: inherit; cursor: pointer; border-radius: 4px; } .lv .lv-formel:is(:hover, :focus-visible) { background: var(--main-10); outline: none; } .lv .lv-formel:focus-visible { box-shadow: 0 0 0 2px var(--accent-text); }
.lv .lv-imsatz { max-width: 100%; max-height: 320px; vertical-align: middle; }
.lv .lv-block { position: relative; white-space: normal; line-height: 1.5; font-size: 16px; } .lv .lv-block [data-fokus] { outline: none; border-radius: 10px; } .lv .lv-block [data-fokus]:focus { box-shadow: 0 0 0 2px var(--accent-text); }
.lv .lv-linie [data-fokus] { padding: 14px 0; cursor: pointer; } .lv .lv-linie hr { border: 0; border-top: 1px solid var(--border-strong); margin: 0; }
.lv :is(.lv-formel, .lv-diagramm) > [data-fokus] { cursor: pointer; } .lv .lv-block .md-formel.md-block, .lv .lv-block .md-diagramm, .lv .lv-block pre { margin: 0; } .lv .lv-block .md-diagramm { padding: 10px 0; } .lv .lv-block.lv-formel { display: block; } .lv .lv-block.lv-formel:hover { background: none; } .lv .lv-inhalt .md-inhalt { margin: 0; }
.lv .lv-hinweis-knopf { position: absolute; top: 8px; right: 8px; display: none; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 8px; background: var(--panel); border: 1px solid var(--border); font-size: 13px; pointer-events: none; } .lv .lv-diagramm:is(:hover, :focus-within) .lv-hinweis-knopf { display: inline-flex; }
.lv-leiste { position: absolute; left: 0; bottom: calc(100% + 6px); z-index: 6; display: none; align-items: center; gap: 2px; padding: 4px; border: 1px solid var(--border-strong); border-radius: 12px; background: var(--panel); box-shadow: var(--shadow); font-size: 14px; white-space: nowrap; }
.lv-block:focus-within > .lv-leiste { display: flex; } .lv-leiste i { width: 1px; height: 20px; margin: 0 4px; background: var(--border); }
.lv-leiste > button, .lv-gruppe > button, .lv-leiste .dropdown > summary { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 10px; border: 0; border-radius: 8px; background: none; color: var(--text); font: 500 14px var(--sans); cursor: pointer; } .lv-leiste button:hover, .lv-leiste summary:hover { background: var(--gray); } .lv-leiste [aria-pressed="true"] { background: var(--main-10); color: var(--accent-text); } .lv-leiste button:disabled { opacity: .45; cursor: default; } .lv-leiste :is(button, summary):focus-visible { outline: 2px solid var(--accent-text); outline-offset: 0; }
.lv-leiste .dropdown-menu { left: 0; right: auto; min-width: 170px; } .lv-gruppe { display: inline-flex; gap: 2px; } .lv-nur-handy { display: none !important; } .lv-leiste .sr-only-breit { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.lv .lv-block > * { margin-left: 0; margin-right: 0; } .lv .lv-bild .lv-rahmen { width: fit-content; max-width: 100%; cursor: pointer; } .lv .lv-bild .lv-rahmen:has(.bild-klein) { width: 35%; min-width: 140px; } .lv .lv-bild .lv-rahmen:has(.bild-mittel) { width: 65%; } .lv .lv-bild img { display: block; border-radius: 8px; min-height: 24px; } .lv .lv-bild img:is(.bild-klein, .bild-mittel) { width: 100%; min-width: 0; } .lv .lv-bildfehler .lv-rahmen::after { content: "Das Bild l\xE4sst sich nicht laden."; display: block; padding: 16px; color: var(--muted); }
.lv .lv-roll { overflow-x: auto; } .lv .lv-tabelle table { width: 100%; border-collapse: separate; border-spacing: 0; border: 1px solid var(--border-strong); border-radius: 10px; margin: 0; } .lv .lv-tabelle :is(th, td) { position: relative; min-width: 72px; padding: 0; border: 0; border-top: 1px solid var(--border); border-left: 1px solid var(--border); text-align: left; vertical-align: top; cursor: text; } .lv .lv-tabelle tr:first-child > * { border-top: 0; background: color-mix(in srgb, var(--gray) 70%, transparent); font-weight: 600; } .lv .lv-tabelle tr > :first-child { border-left: 0; } .lv .lv-tabelle tr:first-child > :first-child { border-top-left-radius: 9px; } .lv .lv-tabelle tr:first-child > :last-child { border-top-right-radius: 9px; }
.lv .lv-tabelle [data-richtung="m"] :is(.lv-zt, textarea) { text-align: center; } .lv .lv-tabelle [data-richtung="r"] :is(.lv-zt, textarea) { text-align: right; }
.lv .lv-zt { padding: 8px 10px; min-height: 24px; overflow-wrap: anywhere; } .lv .lv-tabelle textarea { position: absolute; inset: 0; width: 100%; height: 100%; box-sizing: border-box; padding: 8px 10px; border: 0; margin: 0; resize: none; overflow: hidden; background: transparent; color: var(--text); font: inherit; line-height: inherit; opacity: 0; } .lv .lv-tabelle textarea:focus { opacity: 1; outline: 2px solid var(--accent-text); outline-offset: -2px; border-radius: 3px; } .lv .lv-tabelle :is(td, th):focus-within .lv-zt { visibility: hidden; white-space: pre-wrap; }
.lv-linktipp { display: flex; align-items: center; gap: 2px; max-width: min(420px, 90vw); padding: 4px; border-radius: 10px; font: 14px var(--sans); } .lv-linktipp > span { padding: 0 8px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--muted); } .lv-linktipp button { display: inline-flex; align-items: center; gap: 6px; flex: none; height: 32px; padding: 0 8px; border: 0; border-radius: 7px; background: none; color: var(--text); font: 500 14px var(--sans); cursor: pointer; } .lv-linktipp button:hover { background: var(--gray); }
.cm-editor .cm-tooltip { border: 1px solid var(--border-strong); border-radius: 12px; background: var(--panel); color: var(--text); box-shadow: var(--shadow); z-index: 30; }
.cm-editor .cm-tooltip.lv-ac > ul { max-height: 340px; min-width: 250px; padding: 6px; font: 15px var(--sans); } .cm-editor .cm-tooltip.lv-ac > ul > li { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: 8px; } .cm-editor .cm-tooltip.lv-ac > ul > li[aria-selected] { background: var(--gray); color: var(--text); } .lv-ac .cm-completionMatchedText { text-decoration: none; font-weight: 600; } .lv-ac-icon { display: inline-flex; color: var(--muted); }
.lv-karte { margin: 10px 0; padding: 14px 16px; border: 1px solid var(--border); border-radius: 12px; background: var(--panel); font: 15px/1.4 var(--sans); white-space: normal; } .lv-karte-kopf { display: flex; align-items: center; gap: 10px; } .lv-karte-kopf b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .lv-karte-kopf > .btn { margin-left: auto; flex: none; } .lv-karte progress { display: block; width: 100%; height: 5px; margin-top: 10px; appearance: none; border: 0; border-radius: 3px; background: var(--gray); accent-color: var(--accent-text); overflow: hidden; } .lv-karte progress::-webkit-progress-bar { background: var(--gray); } .lv-karte progress::-webkit-progress-value { background: var(--accent-text); }
.lv-karte-f { border-color: transparent; background: color-mix(in srgb, var(--danger-text) 9%, var(--panel)); } .lv-karte-f b, .lv-karte-f svg:first-child { color: var(--danger-text); } .lv-karte-f p { margin: 6px 0 0; font-size: 14px; } .lv-karte-f b { white-space: normal; }
.dlg.frage { width: min(480px, calc(100vw - 32px)); } .frage .fb-kopf { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; } .frage h2 { margin: 0; font-size: 18px; } .frage label { display: block; margin: 12px 0 6px; font-size: 14px; font-weight: 500; } .frage :is(input, textarea) { width: 100%; box-sizing: border-box; } .frage .mono { font-family: var(--mono); font-size: 14px; } .frage p.small { margin: 6px 0 0; } .frage-schau { margin-top: 14px; padding: 12px; min-height: 24px; max-height: 260px; overflow: auto; border: 1px solid var(--border); border-radius: 10px; } .frage-schau > :first-child { margin-top: 0; } .frage-schau > * { margin-bottom: 0; } .frage-fuss { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
@media (max-width: 759px) {
  .ezeile.unten .modus { display: none; } .lv .cm-content { padding-top: 20px !important; }
  .lv-bild > .lv-leiste { position: fixed; inset: auto 0 0; z-index: 40; justify-content: space-around; padding: 6px 8px calc(6px + env(safe-area-inset-bottom)); border-width: 1px 0 0; border-color: var(--border); border-radius: 0; box-shadow: none; } .lv-bild > .lv-leiste > button { flex-direction: column; gap: 2px; height: 52px; min-width: 64px; font-size: 13px; } .lv-bild > .lv-leiste .lv-nur-handy { display: inline-flex !important; } .lv-bild > .lv-leiste .lv-breit, .lv-bild > .lv-leiste i { display: none; } .lv-bild > .lv-leiste [data-b="alt"] { text-transform: capitalize; } .lv-bild > .lv-leiste .sr-only-breit { position: static; width: auto; height: auto; clip-path: none; }
  .app.neu:has(.lv-bild:focus-within) .ezeile.unten { visibility: hidden; }
  .lv-bild .lv-gruppe { display: none; position: absolute; left: 0; right: 0; bottom: 100%; justify-content: center; padding: 8px; background: var(--panel); border-top: 1px solid var(--border); } .lv-groesse-auf .lv-gruppe { display: flex; } .lv-gruppe > button { height: 44px; padding: 0 16px; }
  .lv-tabelle > .lv-leiste { max-width: calc(100vw - 32px); } .lv-tabelle > .lv-leiste > button, .lv-tabelle > .lv-leiste summary { height: 44px; } .lv-linktipp button { height: 44px; min-width: 44px; justify-content: center; } .cm-editor .cm-tooltip.lv-ac > ul > li { min-height: 44px; box-sizing: border-box; }
  .lv .lv-haken .md-task { width: 20px; height: 20px; }
}

/* ---------- Vorschl\xE4ge im Text (design/text-ordner-v3, 307, 308, 405) ---------- */
.vs-ins, .vs-del { padding: 1px 0; border-radius: 3px; } .vs-ins { color: var(--accent-text); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1.5px; } .vs-del { color: var(--danger-text); text-decoration: line-through; text-decoration-thickness: 1.5px; }
.cm-editor :is(.vs-ins, .vs-del) { white-space: pre-wrap; } .cm-editor [data-vs] { cursor: pointer; } .cm-editor .vs-nach, .cm-editor .vs-del + ins.vs-ins { margin-left: .25em; } .cm-editor .vs-del :is(span, .lv-link) { color: inherit; text-decoration: inherit; } .cm-editor .vs-ins :is(span, .lv-link):not(.lv-punkt) { color: inherit; } .cm-editor .vs-ins p { display: inline; margin: 0; }
.cm-editor .vs-an:is(.vs-ins, .vs-del), .cm-editor .vs-an .vs-ins { background: var(--main-10); } .cm-editor .vs-an.vs-del { background: var(--danger-soft); }
.vs-mehrere { margin: 0 2px 0 6px; padding: 1px 8px; border: 1px solid var(--border-strong); border-radius: 99px; background: var(--panel); color: var(--text); font: 500 12px/1.5 var(--sans); vertical-align: 1px; white-space: nowrap; cursor: pointer; } .vs-mehrere:hover { background: var(--gray); } .vs-mehrere:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 1px; } @media (max-width: 759px) { .vs-mehrere { padding: 5px 12px; font-size: 13px; } }
.cm-editor .vs-zeilen { line-height: 1.6; } .vs-kasten { position: relative; } .cm-editor .vs-kasten::before { content: ''; display: inline-block; box-sizing: border-box; width: 18px; height: 18px; border: 1.5px solid var(--muted); border-radius: 5px; vertical-align: -3px; } .vs-kasten svg { position: absolute; left: 2px; top: 6px; color: var(--accent-text); }
.vs { display: flex; flex-direction: column; gap: 14px; margin: 0 0 18px; } .vs[hidden] { display: none; } .vs h3 { margin: 0; font-size: 17px; font-weight: 600; } .app.neu [data-p="comments"] .vs { order: 0; flex: none; }
.vs-karte { display: flex; flex-direction: column; gap: 10px; padding: 14px; border: 1px solid var(--border); border-radius: 14px; background: var(--panel); } .vs-karte.vs-an { padding: 13px; border: 2px solid var(--accent-text); background: color-mix(in srgb, var(--gray) 45%, var(--panel)); }
:is(.vs-karte, .vs-blatt) p { margin: 0; font-size: 15px; overflow-wrap: anywhere; } :is(.vs-karte, .vs-blatt) p.small { font-size: 13px; } .vs-wer { display: flex; align-items: center; gap: 8px; font-size: 15px; min-width: 0; } .vs-wer b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .vs-wer .muted { flex: none; } .vs-wer .av { border: 0; }
.vs-was { display: block; width: 100%; max-height: 220px; overflow: auto; margin: 0; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--text); font: inherit; font-size: 15px; line-height: 1.5; text-align: left; white-space: pre-wrap; overflow-wrap: anywhere; cursor: pointer; } .vs-was:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; }
.vs-kn { display: flex; flex-wrap: wrap; gap: 6px; } .vs-kn .btn, .vs-fertig .btn { gap: 6px; height: 36px; padding: 0 12px 0 10px; } .vs-ja { background: var(--gray); } .vs-ja:hover { background: var(--gray-hover); }
.vs-fertig { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 14px 16px; border-radius: 14px; background: var(--main-10); font-size: 15px; } .vs-fertig > div { display: flex; align-items: center; gap: 8px; } .vs-fertig > div svg { color: var(--accent-text); flex: none; } .vs-fertig b { font-weight: 600; } .vs-fertig p { font-size: 14px; }
.vs-blatt { position: absolute; inset: auto 0 0; z-index: 19; display: flex; flex-direction: column; gap: 12px; max-height: 55%; overflow: auto; box-sizing: border-box; padding: 12px 16px calc(16px + env(safe-area-inset-bottom)); border: 1px solid var(--border-strong); border-width: 1px 0 0; border-radius: 20px 20px 0 0; background: var(--panel); box-shadow: 0 -8px 24px rgba(0,0,0,.12); } .vs-blatt[hidden] { display: none; }
.vs-blatt > [data-id] { display: flex; flex-direction: column; gap: 10px; } .vs-kopf { display: flex; align-items: center; } .vs-kopf h2 { flex: 1; margin: 0; font-size: 17px; font-weight: 600; } .vs-kopf .ibtn { width: 44px; height: 44px; } .vs-hoch { display: inline-flex; transform: rotate(180deg); } .vs-blatt .vs-kn { gap: 8px; margin-top: 6px; } .vs-blatt .vs-kn .btn { flex: 1; height: 48px; justify-content: center; }
.vs-streifen { display: none; }
@media (max-width: 759px) {
  .app.neu:has(.vs-mit-blatt) .ezeile.unten { display: none; } .vs-mit-blatt .cm-content { padding-bottom: 55vh !important; } .vs-karte .btn, .vs .vs-kn .btn, .vs-fertig .btn { min-height: 44px; }
  .vs-streifen:not([hidden]) { position: absolute; inset: 0 0 auto; z-index: 3; display: flex; align-items: center; gap: 8px; padding: 2px 8px 2px 16px; background: var(--main-10); font-size: 14px; } .vs-streifen span { flex: 1; } .vs-streifen svg { flex: none; color: var(--accent-text); } .vs-streifen .btn { min-height: 44px; } .vs-streifen:not([hidden]) ~ .editor-pane { padding-top: 44px; }
}

/* Plugins (nur Admins) */
.plugins { list-style: none; margin: 16px 0 0; padding: 0; display: grid; gap: 12px; }
.card.plugin { display: flex; flex-direction: row; align-items: center; gap: 14px; scroll-margin-top: 80px; }
.plugin-text { flex: 1; text-align: left; min-width: 0; } .plugin-text p { margin: 2px 0 0; }
.plugin[data-an="0"] .ktile { opacity: .5; }
/* \xDCber Buzz gemeldet, wartet auf Best\xE4tigung der Besitzer:in (#79) */
.share-wartet { margin: 8px 0 12px; padding: 10px 12px; border-radius: 10px; background: var(--soft); }
.share-wartet h4 { margin: 0 0 4px; } .share-wartet ul { list-style: none; padding: 0; margin: 8px 0 0; } .share-wartet li form { margin: 0; }
.wartet-wer { display: inline-flex; flex-direction: column; min-width: 0; }
.ek-wartet, .wartet-n { display: inline-grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; background: var(--main); color: var(--on-main); font-size: 11px; font-weight: 600; }
.pwartet { margin: 0 0 20px; padding: 14px 16px; border-radius: 12px; background: var(--soft); } .pwartet h2 { margin: 0 0 4px; font-size: 16px; } .pwartet .plist li:last-child { border-bottom: 0; } .pwartet .plist li form { margin: 0; } .pwartet .plist li form:first-of-type { margin-left: auto; }
`;Uo();Oo();function xp(n){let e=/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{/g,t="",r=0,i;for(;i=e.exec(n);){let o=1,a=e.lastIndex;for(;a<n.length&&o;a++)o+=n[a]==="{"?1:n[a]==="}"?-1:0;let l=n.slice(e.lastIndex,a-1).replace(/([^{}]+)\{([^{}]*)\}/g,(f,c,p)=>c.split(",").map(h=>h.trim()).filter(Boolean).map(h=>h.startsWith(":host")?h.replace(":host",":host(.dark)"):":host(.dark) "+h).join(", ")+"{"+p+"}");t+=n.slice(r,i.index)+l,r=e.lastIndex=a}return t+n.slice(r)}var bp=xp(sl.replace(/@font-face\s*\{[^}]*\}/g,"").replace(/:root\b/g,":host").replace(/--sans:[^;]*;/,"--sans: inherit;"))+`
:host { display: flex; flex-direction: column; min-height: 0; flex: 1; background: var(--bg); color: var(--text); font-size: 14px; color-scheme: light; }
:host(.dark) { color-scheme: dark; }
.hub-tools { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; border-bottom: 1px solid var(--border); }
:where(.hub-work) { position: relative; min-height: 0; display: flex; overflow: hidden; }
.hub-work { flex: 1; }
.hub-body { flex: 1; min-height: 0; display: flex; position: relative; }
.hub-body > .hub-work { flex: 1; }
/* Kommentare legen sich im schmalen Buzz-Panel \xFCber die Ansicht (nie position: fixed im Schatten-DOM) */
.hub-body > .side.hub-side { position: absolute; inset: 0 0 0 auto; width: min(100%, 320px); z-index: 6; box-shadow: -8px 0 24px rgba(0,0,0,.12); }
/* Arten bringen ihr eigenes Layout mit (z. B. .db-work als Zeile mit Seitenansicht); :where l\xE4sst es gewinnen */`;function wp(){let n=document.documentElement,e=n.dataset.colorMode;return e?e==="dark":n.classList.contains("dark")}function vp(n){let e=()=>n.classList.toggle("dark",wp());e();let t=new MutationObserver(e);return t.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-color-mode"]}),()=>t.disconnect()}function gl(n,e){let t=n.react,r=Ko(n),{h:i,Btn:o,muted:a}=r,s=()=>n.relay.snapshot(),l=xi({host:n.host,getSession:s}),f=()=>Zo(s()?.session),c=new Map,p=$=>{let I=$?.pubkey??"?";return c.has(I)||c.set(I,xi({host:n.host,getSession:s})),c.get(I)},h={display:"inline-flex",alignItems:"center",gap:"4px",textDecoration:"none",cursor:"pointer",font:"inherit",lineHeight:1.2,whiteSpace:"nowrap"},u={prominent:{padding:"8px 14px",borderRadius:"999px",background:"var(--text-standard, #111)",color:"var(--surface-standard, #fff)",fontWeight:500},ghost:{padding:"4px 10px",borderRadius:"999px",color:"var(--text-standard, inherit)",fontWeight:500},text:{color:"inherit",textDecoration:"underline"}};function x({href:$,look:I="text",title:g,children:S}){return i("a",{href:$,target:"_blank",rel:"noreferrer",title:g,style:{...h,...u[I]}},S)}function A({url:$}){let[I,g]=t.useState(!1);return i(o,{variant:"ghost",onClick:async()=>{try{await navigator.clipboard.writeText($),g(!0),setTimeout(()=>g(!1),2e3)}catch{}}},I?"Kopiert":"Link kopieren")}function b({url:$}){return i("p",{className:"text-body-sm",style:{margin:0,display:"flex",gap:"6px",alignItems:"center",color:"var(--text-subtle, #666)"}},i("span",{"aria-hidden":!0},"\u2601"),tr,$?i(x,{href:$},"In CollabHub \xF6ffnen \u2197"):null)}function w({channel:$}){let[I,g]=t.useState({phase:"loading"}),[S,M]=t.useState(""),N=t.useCallback(async()=>{try{let Y=await l.project(f(),$);g({phase:"ok",project:Y?.project??null})}catch{g({phase:"hidden"})}},[$]);t.useEffect(()=>{N()},[N]);let U={margin:0,display:"flex",gap:"6px",alignItems:"center",flexWrap:"wrap",color:"var(--text-subtle, #666)"};if(I.phase==="loading"||I.phase==="hidden")return null;let V=I.project;return V?i("p",{className:"text-body-sm",style:U},i("span",{"aria-hidden":!0},"\u25A4"),`Projekt \u201E${V.title}\u201C \xB7 ${V.count} ${V.count===1?"Asset":"Assets"}`,i(x,{href:V.url},"Projekt \xF6ffnen \u2197")):I.phase==="form"?i("form",{className:"text-body-sm",style:U,onSubmit:async Y=>{Y.preventDefault(),g({phase:"form",busy:!0});try{let Q=await l.linkProject(f(),$,{title:S.trim()||"Projekt aus Buzz"});g({phase:"ok",project:Q}),l.syncMembers(f(),$).catch(()=>{})}catch(Q){g({phase:"form",error:Q?.message??String(Q)})}}},i("label",{style:{display:"flex",gap:"6px",alignItems:"center"}},"Projektname",i("input",{value:S,onChange:Y=>M(Y.target.value),required:!0,maxLength:200,placeholder:"z. B. Projektwoche Klima",style:{font:"inherit",padding:"2px 8px",borderRadius:"6px",border:"1px solid var(--border-standard, #ccc)",background:"transparent",color:"inherit"}})),i(o,{type:"submit",disabled:!!I.busy},I.busy?"Verbindet \u2026":"Verbinden"),i(o,{variant:"ghost",type:"button",onClick:()=>g({phase:"ok",project:null})},"Abbrechen"),I.error?i("span",{role:"alert"},I.error):null):i("p",{className:"text-body-sm",style:U},i("span",{"aria-hidden":!0},"\u25A4"),"Kein Projekt.",i(o,{variant:"ghost",onClick:()=>g({phase:"form"}),title:"Alle Artefakte dieses Kanals in CollabHub als ein Projekt zusammenfassen; die Kanalmitglieder werden Projektmitglieder."},"Kanal als Projekt verbinden"))}function y({link:$,onRetry:I}){return i("div",{style:{padding:"var(--space-6, 24px)",display:"grid",gap:"var(--space-3, 12px)",maxWidth:"36rem"}},i("h2",{style:{margin:0,fontSize:"1.25rem",fontWeight:600}},"Mit CollabHub verbinden"),i("p",{style:{margin:0}},`${e.title} liegen jetzt in CollabHub. Verbinde deinen Nostr-Schl\xFCssel einmal mit deinem CollabHub-Konto: Der Link \xF6ffnet sich im Browser, dort best\xE4tigst du mit einem Klick.`),i("div",{style:{display:"flex",gap:"var(--space-2, 8px)",flexWrap:"wrap"}},i(x,{href:$,look:"prominent"},"Im Browser verbinden \u2197"),i(o,{variant:"ghost",onClick:I},"Ich habe verbunden"),i(A,{url:$})),i("p",{className:"text-body-sm",style:a},"Noch kein Konto? Frag eine Person mit Admin-Rechten in CollabHub nach einer Einladung."))}function z(){let[$,I]=t.useState({phase:"checking"}),g=t.useCallback(async()=>{I({phase:"checking"});try{l.signOut(),await l.me(f()),I({phase:"ok"})}catch(S){I(S instanceof ht?{phase:"link",link:S.link}:{phase:"error",error:S?.message??String(S)})}},[]);return t.useEffect(()=>{g()},[g]),[$,g]}function _({list:$}){if(!$.length)return null;let I=g=>g.name+(g.kind==="agent"?" (Agent)":"");return i("span",{role:"img","aria-label":"Gerade hier: "+$.map(I).join(", "),title:"Gerade hier: "+$.map(I).join(", "),style:{display:"inline-flex",alignItems:"center",paddingLeft:"6px",marginRight:"4px"},"data-faces":$.length},$.slice(0,4).map((g,S)=>i("span",{key:S,"aria-hidden":!0,style:{display:"inline-grid",placeItems:"center",width:"24px",height:"24px",marginLeft:"-6px",borderRadius:g.kind==="agent"?"7px":"50%",background:/^#[0-9a-f]{6}$/i.test(g.color)?g.color:"#64748b",color:"#fff",fontSize:"10px",fontWeight:600,border:"2px solid var(--surface-base)"}},g.kind==="agent"?"\u2726":String(g.name).split(/\s+/).map(M=>M[0]).slice(0,2).join("").toUpperCase())),$.length>4?i("span",{"aria-hidden":!0,className:"text-body-sm",style:{marginLeft:"3px"}},"+"+($.length-4)):null)}function E({channel:$,id:I,onBack:g}){let S=t.useRef(null),M=t.useRef(null),[N,U]=t.useState("Verbindet \u2026"),[V,Y]=t.useState(null),[Q,ee]=t.useState(0),[pe,Ae]=t.useState(!1),[he,oe]=t.useState([]),T=t.useRef(null),ae=r.useFullscreen(S,M);t.useEffect(()=>{let ue=null,K=!0,ze=f(),Ie=vp(M.current);return(async()=>{try{let Oe=await l.me(ze),He=(await l.list(ze,$,e.kind)).docs.find(k=>k.id===I);if(!K)return;if(!He){U(`${e.noun} nicht gefunden oder noch kein Zugriff.`);return}Y(He),l.syncMembers(ze,$).catch(()=>{});let Se=M.current.shadowRoot??M.current.attachShadow({mode:"open"});Se.innerHTML=`<style>${bp}</style><div class="hub-tools" role="toolbar" aria-label="${e.noun}"></div><div class="hub-body"><div class="hub-work"></div><aside class="side hub-side" aria-label="Kommentare" hidden>${Do()}</aside></div>`;let qt={name:Oe.name,color:Oe.color||"#0e7a57",id:Oe.id||"buzz"};ue=al(l,ze,I,qt,(k,L)=>{K&&U(k==="synced"?"Live":k==="open"?"L\xE4dt \u2026":"Getrennt"+(L?": "+L:""))});let er=()=>{K&&oe(No(ue.awareness,ue.ydoc.clientID).filter(k=>!k.self&&k.id!==qt.id))};ue.awareness.on("change",er);let ft={conn:ue,work:Se.querySelector(".hub-work"),tools:Se.querySelector(".hub-tools"),cfg:{docId:I,kind:e.kind,title:He.title,base:l.base,embed:!0,buzz:!0,me:qt,...(typeof e.cfg=="function"?e.cfg({id:I,signer:ze,hub:l,channel:$}):e.cfg)??{}},onPresence(k){let L=()=>k(No(ue.awareness,ue.ydoc.clientID));ue.awareness.on("change",L),L()},initView(){e.view&&ft.onView?.(e.view)}},se=Se.querySelector(".hub-side"),d=null,m=k=>{d=d===k?null:k,se.hidden=!d;for(let L of se.querySelectorAll("[data-p]"))L.hidden=L.dataset.p!==d;d==="comments"&&(v.render(),se.querySelector("#ctext")?.focus()),Ae(d==="comments")};ft.openPanel=m;let v=Io(se,ft,{isOpen:()=>d==="comments",open:k=>{d!==k&&m(k)},onCount:k=>{K&&ee(k)}});se.addEventListener("keydown",k=>{k.key==="Escape"&&d&&(k.stopPropagation(),m(d))}),T.current=()=>m("comments"),e.mount(ft),e.afterMount?.({view:ft,conn:ue,root:Se,meta:He,channel:$})}catch(Oe){Oe instanceof ht||console.error(e.noun+":",Oe),K&&U(Oe instanceof ht?"Nicht verbunden":"Fehler: "+(Oe?.message??Oe))}})(),()=>{K=!1,Ie(),ue?.provider.destroy()}},[$,I]);let O=V?.title||e.noun,[J,De]=t.useState(!1),Je=async()=>{if(!J){De(!0),U("PDF wird erstellt \u2026");try{let{name:ue,blob:K}=await l.pdf(f(),I),ze=URL.createObjectURL(K),Ie=document.createElement("a");Ie.href=ze,Ie.download=ue,document.body.append(Ie),Ie.click(),Ie.remove(),setTimeout(()=>URL.revokeObjectURL(ze),1e4),U(`PDF gespeichert: ${ue}`)}catch(ue){U("PDF nicht erstellt: "+(ue?.message??ue))}finally{De(!1)}}};return i(g?r.Panel:r.Plain,{ref:S,label:O,full:ae.full},i(r.Header,{title:O,icon:g?e.icon:void 0,onBack:g&&!ae.full?g:void 0,backLabel:`Zur\xFCck zu ${e.title}`,status:N,actions:i("span",{style:{display:"flex",gap:"4px",alignItems:"center"}},i(_,{list:he}),V?i(o,{variant:pe?"subtle":"ghost",onClick:()=>T.current?.(),title:"Kommentare (auch als Auftrag an einen Agenten)","aria-pressed":pe},Q?`Kommentare (${Q})`:"Kommentare"):null,V&&e.pdf!==!1?i(o,{variant:"ghost",onClick:Je,disabled:J,title:"Als PDF herunterladen"},"PDF"):null,V?i(x,{href:V.url,look:"ghost",title:"In eigenem Fenster (CollabHub im Browser)"},"L\xF6sen \u2197"):null,ae.button)}),i("div",{style:{padding:"0 var(--space-4, 16px) var(--space-2, 8px)",display:"grid",gap:"4px"}},i(b,{url:V?.url}),V?i(w,{channel:$}):null),i("div",{ref:M,style:{position:"relative",flex:1,minHeight:ae.full?0:"360px",display:"flex",flexDirection:"column"}}))}let B=new Map;function te({id:$,v:I}){let g=$+":"+I,[S,M]=t.useState(B.get(g)??null);return t.useEffect(()=>{if(B.has(g))return;let N=!0;return l.thumb(f(),$).then(U=>{U&&B.set(g,U),N&&M(U)},()=>{}),()=>{N=!1}},[g]),S?i("img",{src:S,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}):null}let de=r.ArtifactPage({title:e.title,plural:e.title,icon:e.icon,intro:e.intro,noun:e.noun,placeholder:e.placeholder,thumb:$=>i(te,{id:$.id,v:$.updatedAt}),async list($){let I=new Set($);return(await l.list(f(),void 0,e.kind)).docs.filter(S=>I.has(S.channel)&&(!e.filter||e.filter(S))).map(S=>({id:S.id,title:S.title,channel:S.channel,updatedAt:Math.floor(Date.parse(S.updated)/1e3)}))},async create($,I){let g=await l.create(f(),$,e.kind,I);return l.syncMembers(f(),$).catch(()=>{}),{id:g.id,channel:$,title:g.title}},Open:E});function P($){let[I,g]=z();return I.phase==="link"?i(r.Panel,{label:e.title},i(r.Header,{title:e.title,icon:e.icon}),i(y,{link:I.link,onRetry:g})):I.phase==="error"?i(r.Panel,{label:e.title},i(r.Header,{title:e.title,icon:e.icon}),i("div",{style:{padding:"var(--space-6, 24px)"}},i("p",null,"CollabHub ist gerade nicht erreichbar: "+I.error),i(o,{onClick:g},"Erneut versuchen"))):I.phase==="checking"?i(r.Panel,{label:e.title},i(r.Header,{title:e.title,icon:e.icon,status:"Verbindet mit CollabHub \u2026"})):i(de,$)}n.pages.register({id:"main",title:e.title,primary:!0,layout:"workspace",placement:"dock",icon:e.icon,component:P});let X=new RegExp(`^collabhub-${e.kind}:([0-9a-f-]{8,64})\\/([0-9a-f]+)$`),ce=($,I)=>`collabhub-${e.kind}:${$}/${I}`;n.panels.register({id:e.kind,title:e.noun,inline:!1,keepOpen:!0,matches:$=>typeof $=="string"&&X.test($),component:({target:$})=>{let[,I,g]=X.exec($);return i(E,{channel:I,id:g})}});let fe=($,I)=>{let g=$?.[I];if(typeof g!="string"||!g.trim())throw new Error(`${I} fehlt`);return g.trim()},ut=($,I)=>{let g=typeof $?.channel=="string"&&$.channel.trim()||I?.channel;if(!g)throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");return g},Pe=async($,I,g,S)=>{let M=ut(g,I),N=p($);try{return await S(N,Wo($,M),M)}catch(U){throw U instanceof ht?new Error(`Dein Nostr-Schl\xFCssel ist noch nicht mit CollabHub verbunden. Bitte deine Person, diesen Link zu \xF6ffnen und dich als ihren Agenten zu best\xE4tigen: ${U.link}`):U}},Ge=$=>JSON.stringify($,null,2),Ut=($,I,g)=>{if(!$?.channel)throw new Error(`Keine Unterhaltung, neben der ${e.noun} aufgehen kann`);return n.panels.requestOpen({target:ce(ut(I,$),g),channelId:$.channel,...$.root?{rootId:$.root}:{}})?"Neben der Unterhaltung ge\xF6ffnet.":"Nicht ge\xF6ffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App."};return e.toolPrefix&&n.agents.addTool({name:`${e.toolPrefix}_project`,description:"Projekt des Kanals in CollabHub (Standard: diese Unterhaltung): Ein Projekt h\xE4lt alle Artefakte des Kanals zusammen (Tabellen, Folien, Whiteboards, Tickets, Texte \u2026), die Kanalmitglieder sind Projektmitglieder. Ohne link: Projekt mit allen Assets und Kurzinhalt (oder null). Mit link=true und title: Kanal mit einem neuen Projekt verbinden (nur wenn es noch keins gibt).",inputSchema:{type:"object",properties:{channel:{type:"string"},link:{type:"boolean"},title:{type:"string"}},additionalProperties:!1},call:($,I,g)=>Pe($,I,g,async(S,M,N)=>{if(g?.link){let V=await S.linkProject(M,N,{title:fe(g,"title")});return Ge({verbunden:!0,id:V.id,title:V.title,assets:V.count,url:V.url})}let{project:U}=await S.project(M,N);return U?S.tool(M,"project_get",{id:U.id}):Ge({project:null,hinweis:`Dieser Kanal geh\xF6rt zu keinem Projekt. Mit ${e.toolPrefix}_project link=true und title verbinden.`})})}),{kit:r,h:i,ownerHub:l,owner:f,agentHub:p,asAgent:Pe,need:fe,chan:ut,reply:Ge,targetOf:ce,open:Ut,HubView:E}}C();Jn();Oo();qo();C();var Vo={text:"Text",number:"Zahl",date:"Datum",select:"Auswahl",person:"Person",link:"Link",checkbox:"H\xE4kchen"},ml=40,xl=5e3,yp=30,Bo=()=>Math.random().toString(16).slice(2,10),kp=()=>"f"+Bo(),bl=()=>"r"+Bo()+Bo().slice(0,4);function Ro(n,e=[]){let t=String(n?.name??"").trim().slice(0,80);if(!t)return{error:"Feld braucht einen Namen."};if(e.some(o=>o.id!==n.id&&o.name.toLowerCase()===t.toLowerCase()))return{error:`Es gibt schon ein Feld \u201E${t}\u201C.`};let r=Vo[n.type]?n.type:"text",i={id:typeof n.id=="string"&&/^f[0-9a-z]{4,20}$/i.test(n.id)?n.id:kp(),name:t,type:r};return r==="select"&&(i.options=[...new Set((Array.isArray(n.options)?n.options:String(n.options||"").split(",")).map(o=>String(o).trim().slice(0,60)).filter(Boolean))].slice(0,yp)),{field:i}}function wl(n,e){if(e==null||e==="")return null;switch(n.type){case"number":{let t=typeof e=="number"?e:Number(String(e).replace(/\s/g,"").replace(",","."));return Number.isFinite(t)?t:null}case"checkbox":return e===!0||e==="true"||e===1||e==="1"||e==="ja"||e==="x";case"date":{let t=/^(\d{4})-(\d{2})-(\d{2})/.exec(String(e));if(t)return`${t[1]}-${t[2]}-${t[3]}`;let r=/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(e).trim());return r?`${r[3]}-${r[2].padStart(2,"0")}-${r[1].padStart(2,"0")}`:null}case"select":return String(e).trim().slice(0,60)||null;default:return String(e).slice(0,5e3)}}function Xn(n,e,t={}){if(e==null||e==="")return"";if(n.type==="checkbox")return e?"ja":"nein";if(n.type==="number")return typeof e=="number"?e.toLocaleString("de-DE",{maximumFractionDigits:6}):String(e);if(n.type==="date"){let r=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);return r?`${r[3]}.${r[2]}.${r[1]}`:String(e)}return n.type==="person"&&t[e]||String(e)}function vl(n){return Object.entries(n||{}).map(([e,t])=>({id:e,...t})).sort((e,t)=>(e._o??0)-(t._o??0)||(e.id<t.id?-1:1))}function Qn(n,e){let t=n.find(r=>r.type==="text")||n[0];return t&&e[t.id]!=null&&String(e[t.id]).trim()||"Ohne Titel"}var Fo=20,zp=n=>typeof n=="string"&&/^[0-9a-f]{16}$/.test(n);function yl(n,e=""){let t=Array.isArray(n)?n:n==null||n===""?[]:String(n).split(/[\s,]+/);return[...new Set(t.map(r=>String(r??"").trim().replace(/^.*\/d\/([0-9a-f]{16}).*$/,"$1")).filter(r=>zp(r)&&r!==e))].slice(0,Fo)}var hi={text:"Aa",number:"#",date:"\u25A6",select:"\u25C9",person:"\u263A",link:"\u2197",checkbox:"\u2611"},Sp=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||""),kl=Sp?"\u2318":"Strg+";function zl(n){let{conn:e,work:t,cfg:r}=n,i=e.ydoc.getArray("fields"),o=e.ydoc.getMap("records"),a=e.ydoc.getMap("dbpeople"),s=new Qr([i,o,a],{captureTimeout:500}),l={get:d=>{try{return localStorage.getItem(d)}catch{return null}},set:(d,m)=>{try{localStorage.setItem(d,m)}catch{}}},f=d=>`hub-db-${d}-${r.docId}`,c=()=>t.getRootNode().activeElement??document.activeElement;t.classList.add("db-work"),t.innerHTML=`<div class="db-main"><div class="db-table-wrap" id="dbtable"></div><div class="db-board" id="dbboard"></div></div>
    <aside class="db-detail" id="dbdetail" hidden aria-label="Eintrag"></aside><div class="dropdown-menu db-pop" id="dbpop" hidden role="dialog"></div>`;let p=t.querySelector("#dbtable"),h=t.querySelector("#dbboard"),u=t.querySelector("#dbdetail"),x=t.querySelector("#dbpop"),A=r.embed&&r.base||"";n.zeile?(n.tools.classList.add("db-zeile"),n.tools.innerHTML=`<label class="wahl" id="werwrap" hidden><span class="muted" id="werlabel"></span> <select id="wer" aria-labelledby="werlabel"></select></label>
    <label class="wahl db-group" id="groupwrap"><span class="muted">Spalten:</span> <select id="groupby" aria-label="Board gruppieren nach"></select></label><span class="spacer"></span>
    <button type="button" class="ibtn" id="undo" title="R\xFCckg\xE4ngig (${kl}Z)" aria-label="R\xFCckg\xE4ngig" disabled>${hn("undo")}</button><button type="button" class="ibtn" id="redo" title="Wiederholen" aria-label="Wiederholen" disabled>${hn("redo")}</button>
    <button type="button" class="btn ghost" id="addfield">${hn("plus",18)} Feld</button><button type="button" class="btn" id="addrec" aria-label="Eintrag">${hn("plus",18)}<span class="nur-breit">Eintrag</span></button>`):n.tools.innerHTML=`<button type="button" class="btn small primary" id="addrec">+ Eintrag</button><button type="button" class="btn small" id="addfield">+ Feld</button>
    <label class="db-group" id="groupwrap">Board nach <select id="groupby" aria-label="Board gruppieren nach"></select></label>
    <button type="button" class="btn ghost small" id="undo" title="R\xFCckg\xE4ngig (${kl}Z)" aria-label="R\xFCckg\xE4ngig" disabled>\u21B6</button><button type="button" class="btn ghost small" id="redo" title="Wiederholen" aria-label="Wiederholen" disabled>\u21B7</button>
    <a class="btn small" href="${A}/d/${encodeURIComponent(r.docId||"")}/export.csv" target="_blank" rel="noopener" title="Als CSV herunterladen">\u2193 csv</a>`;let b=d=>n.tools.querySelector(d),w="table",y=null;try{y=JSON.parse(l.get(f("sort"))||"null")}catch{}let z=null,_=null,E=!1,B=()=>i.toArray(),te=()=>{let d=new Map;for(let m of r.people||[])d.set(m.id,m.name);for(let[m,v]of a.entries())d.has(m)||d.set(m,v);return r.me?.id&&!d.has(r.me.id)&&d.set(r.me.id,r.me.name),d},de=()=>Object.fromEntries(te()),P="",X=()=>n.zeile?B().find(d=>d.type==="person"):null,ce=()=>{let d=P&&X(),m=vl(o.toJSON()).filter(j=>!d||(P==="-"?!j[d.id]:j[d.id]===P));if(!y)return m;let v=B().find(j=>j.id===y.field);if(!v)return m;let k=de(),L=j=>j[v.id]==null?null:v.type==="number"?j[v.id]:v.type==="checkbox"?j[v.id]?1:0:Xn(v,j[v.id],k).toLowerCase();return[...m].sort((j,G)=>{let ne=L(j),le=L(G);if(ne===le)return 0;if(ne==null)return 1;if(le==null)return-1;let ge=typeof ne=="number"&&typeof le=="number"?ne-le:String(ne).localeCompare(String(le),"de",{numeric:!0});return y.desc?-ge:ge})},fe=r.refApi||(r.embed&&!r.token?null:{resolve:async d=>{let m=await jo(r,`/d/${encodeURIComponent(r.docId)}/verweise?ids=${d.map(encodeURIComponent).join(",")}`);return m.ok?m.json():[]},search:r.token?null:async d=>{let m=await jo(r,`/d/${encodeURIComponent(r.docId)}/verweise/suche?q=${encodeURIComponent(d)}`);return m.ok?m.json():[]}}),ut=d=>r.refHref?r.refHref(d):`${A}/d/${encodeURIComponent(d)}`,Pe=new Map,Ge=!1;async function Ut(d){let m=d.filter(v=>!Pe.has(v));if(!(!m.length||!fe?.resolve||Ge)){Ge=!0;try{for(let v of await fe.resolve(m))v?.id&&Pe.set(v.id,{title:v.title??null,kind:v.kind||""})}catch{}for(let v of m)Pe.has(v)||Pe.set(v,{title:null});Ge=!1,Se()}}let $=d=>Array.isArray(d?._refs)?d._refs:[];function I(d,m){let v=o.get(d);if(!v)return;let k=yl(m,r.docId);k.length?v.set("_refs",k):v.delete("_refs")}function g(d){let m=Pe.get(d),v=fi[m?.kind]||(m?.art?{label:m.art,icon:"\u29C9"}:null),k=m?.title??(m?"Asset (kein Zugriff oder gel\xF6scht)":fe?.resolve?"Lade \u2026":"Asset \xF6ffnen");return`<li class="db-ref" data-ref="${q(d)}"><a href="${q(ut(d))}" target="_blank" rel="noopener"${v?` title="${q(v.label)}"`:""}><span class="db-ref-i" aria-hidden="true">${v?q(v.icon):"\u29C9"}</span><span class="db-ref-t${m?.title?"":" muted"}">${q(k)}</span></a><button type="button" class="btn ghost small db-ref-x" data-d="unref" data-ref="${q(d)}" aria-label="Verkn\xFCpfung zu ${q(m?.title||"Asset")} entfernen" title="Verkn\xFCpfung entfernen">\u2715</button></li>`}let S=!1,M=0,N=null;u.addEventListener("pointerdown",d=>{if(!d.target.closest(".db-pick-list"))return;let m;N=new Promise(k=>{m=k});let v=()=>{removeEventListener("pointerup",v,!0),removeEventListener("pointercancel",v,!0),setTimeout(()=>{N=null,m()},0)};addEventListener("pointerup",v,!0),addEventListener("pointercancel",v,!0)});async function U(d){let m=u.querySelector(".db-pick-list");if(!m||!fe?.search)return;let v=[];try{v=await fe.search(d)}catch{}if(N&&await N,!m.isConnected)return;let k=new Set($(o.get(z)?.toJSON()));v=v.filter(L=>!k.has(L.id));for(let L of v)Pe.set(L.id,{title:L.title,kind:L.kind});m.innerHTML=v.length?v.map(L=>`<li><button type="button" class="db-pick-hit" data-d="ref" data-ref="${q(L.id)}"><span aria-hidden="true">${q(fi[L.kind]?.icon||"\u29C9")}</span> ${q(L.title)} <span class="muted small">${q(fi[L.kind]?.label||L.art||"")}</span></button></li>`).join(""):`<li class="muted small">${d?"Nichts gefunden.":"Keine weiteren Assets."}</li>`}function V(d,m,v){let k=o.get(d);if(!k)return;let L=wl(m,v);e.ydoc.transact(()=>{if(L===null?k.delete(m.id):k.set(m.id,L),m.type==="person"&&L){let j=te().get(L);j&&a.get(L)!==j&&a.set(L,j)}})}function Y(d={}){if(o.size>=xl)return null;let m=P&&P!=="-"&&X();m&&d[m.id]==null&&(d={...d,[m.id]:P});let v=bl(),k=Math.max(-1,...[...o.values()].map(j=>j.get("_o")??0)),L=new dt;for(let[j,G]of Object.entries({...d,_o:k+1}))G!=null&&L.set(j,G);return o.set(v,L),v}let Q=d=>e.ydoc.transact(()=>{i.delete(0,i.length),i.push(d)});function ee(d,m,v){return d.type==="checkbox"?`<input type="checkbox" class="db-in" ${m?"checked":""} aria-label="${q(d.name)}">`:d.type==="select"?`<select class="db-in" aria-label="${q(d.name)}"><option value="">\u2013</option>${(d.options||[]).map(k=>`<option${k===m?" selected":""}>${q(k)}</option>`).join("")}${m&&!(d.options||[]).includes(m)?`<option selected>${q(m)}</option>`:""}</select>`:d.type==="person"?`<select class="db-in" aria-label="${q(d.name)}"><option value="">\u2013</option>${[...te()].map(([k,L])=>`<option value="${q(k)}"${k===m?" selected":""}>${q(L)}</option>`).join("")}</select>`:d.type==="date"?`<input type="date" class="db-in" value="${q(m||"")}" aria-label="${q(d.name)}">`:d.type==="number"?`<input type="text" inputmode="decimal" class="db-in" value="${q(m==null?"":String(m).replace(".",","))}" aria-label="${q(d.name)}">`:`<input type="text" class="db-in" value="${q(m??"")}" aria-label="${q(d.name)}"${d.type==="link"?' placeholder="https://\u2026 oder Text"':""}>`}let pe=d=>String(d??"").split(/\s*,\s*/).filter(Boolean);function Ae(d,m){if(d.type!=="text"||!r.suggest)return"";let v=[];try{v=(r.suggest(d.name)||[]).filter(L=>typeof L=="string"&&L.trim()).slice(0,30)}catch{}if(!v.length)return"";let k=new Set(pe(m).map(L=>L.toLowerCase()));return`<span class="db-sug" role="group" aria-label="Vorschl\xE4ge f\xFCr ${q(d.name)}">${v.map(L=>`<button type="button" class="db-sugb${k.has(L.toLowerCase())?" on":""}" data-d="sug" data-fid="${q(d.id)}" data-v="${q(L)}" aria-pressed="${k.has(L.toLowerCase())}">${q(L)}</button>`).join("")}</span>`}let he={offen:"offen","zu tun":"offen",todo:"offen",geplant:"offen","in arbeit":"arbeit",l\u00E4uft:"arbeit",erledigt:"fertig",fertig:"fertig",done:"fertig"},oe=(d,m)=>he[String(d).trim().toLowerCase()]||m%8,T=(d,m)=>d.type==="select"&&m?`<span class="db-chip" data-c="${oe(m,(d.options||[]).indexOf(m))}">${q(m)}</span>`:"";function ae(d,m,v){let k=m[d.id];return d.type==="checkbox"?`<input type="checkbox" class="db-check" ${k?"checked":""} aria-label="${q(d.name)}">`:d.type==="select"?T(d,k):d.type==="link"&&k&&/^https?:\/\//i.test(k)?`<a href="${q(k)}" target="_blank" rel="noopener noreferrer">${q(String(k).replace(/^https?:\/\//,""))}</a>`:d.type==="person"&&k?`<span class="db-person">${q(Xn(d,k,v))}</span>`:q(Xn(d,k,v))}function O(){let d=B(),m=de(),v=ce();p.innerHTML=`<table class="dbt"><thead><tr><th class="rowh" aria-label="\xD6ffnen"></th>${d.map(k=>`<th data-fid="${q(k.id)}" class="${k.type==="number"?"num":""}"><button type="button" class="db-fh" data-fid="${q(k.id)}" title="Feld bearbeiten"><span class="db-ti">${hi[k.type]||"Aa"}</span> ${q(k.name)}${y?.field===k.id?y.desc?" \u2193":" \u2191":""}</button></th>`).join("")}<th class="addcol"><button type="button" class="btn ghost small" data-act="addfield" title="Feld hinzuf\xFCgen">+</button></th></tr></thead>
      <tbody>${v.map(k=>`<tr data-rid="${q(k.id)}"${k.id===z?' class="open"':""}><td class="rowh"><button type="button" class="db-open" data-rid="${q(k.id)}" title="Eintrag \xF6ffnen${k._page?" (hat eine Seite)":""}">${k._page?"\u25A4":"\u2197"}</button></td>${d.map(L=>`<td data-fid="${q(L.id)}" class="t-${L.type}" tabindex="0">${ae(L,k,m)}</td>`).join("")}<td></td></tr>`).join("")}
      <tr class="addrow"><td></td><td colspan="${d.length+1}"><button type="button" class="btn ghost small" data-act="addrec">+ Neuer Eintrag</button></td></tr></tbody></table>
      ${v.length?"":'<p class="muted small db-empty">Noch keine Eintr\xE4ge. Lege einen an oder lass einen Agenten die Datenbank f\xFCllen.</p>'}`}function J(d){let m=d.closest("tr[data-rid]");if(!m)return;let v=B().find(G=>G.id===d.dataset.fid);if(!v||v.type==="checkbox")return;let k=o.get(m.dataset.rid)?.toJSON()||{};De(!0),d.innerHTML=ee(v,k[v.id],de());let L=d.querySelector(".db-in");if(_={rid:m.dataset.rid,f:v,el:L,td:d},L.focus(),L.tagName==="SELECT"&&L.showPicker)try{L.showPicker()}catch{}let j=()=>De(!0);L.addEventListener("change",()=>{(L.tagName==="SELECT"||L.type==="date")&&j()}),L.addEventListener("blur",j),L.addEventListener("keydown",G=>{if(G.key==="Enter"){G.preventDefault();let ne=d.closest("tr").nextElementSibling?.querySelector(`td[data-fid="${CSS.escape(v.id)}"]`);j(),ne?.focus()}if(G.key==="Escape"&&(G.preventDefault(),De(!1),d.focus()),G.key==="Tab"){G.preventDefault();let ne=G.shiftKey?d.previousElementSibling:d.nextElementSibling;j(),ne?.dataset.fid&&J(ne)}})}function De(d){if(!_)return;let{rid:m,f:v,el:k}=_;_=null,d&&V(m,v,k.value),se()}p.addEventListener("click",d=>{let m=d.target.closest("[data-act]");if(m?.dataset.act==="addrec"){let j=Y();se(),p.querySelector(`tr[data-rid="${j}"] td[data-fid]`)?.click();return}if(m?.dataset.act==="addfield")return Je(null,m);let v=d.target.closest(".db-fh");if(v)return Je(v.dataset.fid,v);let k=d.target.closest(".db-open");if(k)return He(k.dataset.rid);if(d.target.closest("a"))return;let L=d.target.closest("td[data-fid]");L&&!L.querySelector(".db-in")&&J(L)}),p.addEventListener("change",d=>{if(!d.target.classList.contains("db-check"))return;let m=d.target.closest("tr[data-rid]"),v=B().find(k=>k.id===d.target.closest("td").dataset.fid);m&&v&&V(m.dataset.rid,v,d.target.checked)}),p.addEventListener("keydown",d=>{let m=d.target.closest?.("td[data-fid]");if(!m||d.target!==m)return;if((d.key==="Enter"||d.key==="F2")&&(d.preventDefault(),J(m)),d.key==="Backspace"||d.key==="Delete"){let k=m.closest("tr[data-rid]"),L=B().find(j=>j.id===m.dataset.fid);k&&L&&(d.preventDefault(),V(k.dataset.rid,L,null))}let v={ArrowRight:"nextElementSibling",ArrowLeft:"previousElementSibling"}[d.key];if(v){let k=m[v];k?.dataset.fid&&(d.preventDefault(),k.focus())}if(d.key==="ArrowDown"||d.key==="ArrowUp"){let L=m.closest("tr")[d.key==="ArrowDown"?"nextElementSibling":"previousElementSibling"]?.querySelector(`td[data-fid="${CSS.escape(m.dataset.fid)}"]`);L&&(d.preventDefault(),L.focus())}});function Je(d,m){let v=B(),k=d?v.find(G=>G.id===d):null;if(!k&&v.length>=ml)return;x.innerHTML=`<b class="small">${k?"Feld bearbeiten":"Neues Feld"}</b>
      <label class="small">Name<input class="fname" value="${q(k?.name||"")}" maxlength="80" placeholder="z. B. Priorit\xE4t"></label>
      <label class="small">Typ<select class="ftype">${Object.entries(Vo).map(([G,ne])=>`<option value="${G}"${(k?.type||"text")===G?" selected":""}>${hi[G]} ${ne}</option>`).join("")}</select></label>
      <label class="small fopts"${(k?.type||"text")==="select"?"":" hidden"}>Optionen (mit Komma getrennt)<textarea class="foptions" rows="2">${q((k?.options||[]).join(", "))}</textarea></label>
      ${k?`<div class="row">${["asc","desc"].map(G=>`<button type="button" class="btn ghost small" data-pop="sort-${G}">${G==="asc"?"Sortieren A \u2192 Z":"Z \u2192 A"}</button>`).join("")}${y?'<button type="button" class="btn ghost small" data-pop="sort-off">Unsortiert</button>':""}</div>`:""}
      <p class="error small" id="ferr"></p>
      <div class="row">${k?'<button type="button" class="btn ghost small danger-text" data-pop="del">L\xF6schen</button>':""}<span class="spacer"></span><button type="button" class="btn ghost small" data-pop="close">Abbrechen</button><button type="button" class="btn primary small" data-pop="save">Speichern</button></div>`,x.dataset.fid=d||"",x.hidden=!1;let L=t.getBoundingClientRect(),j=m.getBoundingClientRect();x.style.left=Math.max(8,Math.min(j.left-L.left,L.width-x.offsetWidth-8))+"px",x.style.top=j.bottom-L.top+4+"px",x.querySelector(".fname").focus()}x.addEventListener("change",d=>{d.target.classList.contains("ftype")&&(x.querySelector(".fopts").hidden=d.target.value!=="select")}),x.addEventListener("keydown",d=>{d.key==="Escape"&&(x.hidden=!0),d.key==="Enter"&&d.target.tagName==="INPUT"&&(d.preventDefault(),x.querySelector("[data-pop=save]").click())}),x.addEventListener("click",d=>{let m=d.target.closest("[data-pop]");if(!m)return;let v=B(),k=x.dataset.fid,L=v.findIndex(G=>G.id===k),j=m.dataset.pop;if(j==="close"){x.hidden=!0;return}if(j.startsWith("sort-")){y=j==="sort-off"?null:{field:k,desc:j==="sort-desc"},l.set(f("sort"),JSON.stringify(y)),x.hidden=!0,se();return}if(j==="del"){if(m.dataset.armed!=="1"){m.dataset.armed="1",m.textContent="Wirklich l\xF6schen?";return}e.ydoc.transact(()=>{v.splice(L,1),Q(v);for(let G of o.values())G.delete(k)}),x.hidden=!0;return}if(j==="save"){let G=L>=0?v[L]:null,ne=Ro({id:G?.id,name:x.querySelector(".fname").value,type:x.querySelector(".ftype").value,options:x.querySelector(".foptions").value},v);if(ne.error){x.querySelector("#ferr").textContent=ne.error;return}G?v[L]=ne.field:v.push(ne.field),Q(v),x.hidden=!0}}),document.addEventListener("mousedown",d=>{let m=d.composedPath?.()[0]??d.target;!x.hidden&&!x.contains(m)&&!m.closest?.(".db-fh,[data-act=addfield],#addfield")&&(x.hidden=!0)});let ue=()=>B().filter(d=>d.type==="select");function K(){let d=ue(),m=l.get(f("group"));return d.find(v=>v.id===m)||d[0]||null}function ze(){let d=n.openComments?.()||new Map,m=ge=>{let jt=d.get("rec:"+ge);return jt?`<span class="small muted db-ccount" title="${jt===1?"1 offener Kommentar":jt+" offene Kommentare"}">\u{1F4AC} ${jt}</span>`:""},v=K(),k=B(),L=de();if(!v){h.innerHTML='<div class="db-empty"><p class="muted">F\xFCr das Board braucht die Datenbank ein Auswahlfeld, zum Beispiel Status.</p><button type="button" class="btn small" data-act="mkstatus">Feld \u201EStatus\u201C anlegen</button></div>';return}let j=ce(),G=[...v.options||[],""],ne=r.boardFields?k.filter(ge=>ge.id!==v.id&&r.boardFields.includes(ge.name)):k.filter(ge=>ge.id!==v.id&&ge.type!=="text").slice(0,3),le=ge=>r.cardTag?`<span class="small muted db-tag">${q(r.cardTag(ge.id))}</span>`:"";h.innerHTML=G.map((ge,jt)=>{let Ho=j.filter(Le=>(Le[v.id]||"")===ge||ge===""&&Le[v.id]&&!(v.options||[]).includes(Le[v.id]));return`<section class="db-col" data-opt="${q(ge)}"><header><span class="db-chip" data-c="${ge?oe(ge,jt):"none"}">${q(ge||`Ohne ${v.name}`)}</span><span class="muted small">${Ho.length}</span></header>
        <div class="db-cards">${Ho.map(Le=>`<article class="db-card${Le.id===z?" open":""}" draggable="true" data-rid="${q(Le.id)}" tabindex="0">${le(Le)}<b>${q(Qn(k,Le))}</b>${ne.map(Ye=>Le[Ye.id]!=null&&Le[Ye.id]!==""&&Le[Ye.id]!==!1?`<span class="small muted">${Ye.type==="select"?T(Ye,Le[Ye.id]):`${r.boardFields?q(Ye.name)+":":hi[Ye.type]} ${q(Xn(Ye,Le[Ye.id],L))}`}</span>`:"").join("")}${Le._page?'<span class="small muted">\u25A4 Seite</span>':""}${m(Le.id)}${$(Le).length?`<span class="small muted db-refcount">\u29C9 ${$(Le).length===1?"1 Asset":$(Le).length+" Assets"}</span>`:""}</article>`).join("")}</div>
        <button type="button" class="btn ghost small" data-act="addin" data-opt="${q(ge)}">+ Eintrag</button></section>`}).join("")}h.addEventListener("click",d=>{let m=d.target.closest("[data-act]");if(m?.dataset.act==="mkstatus"){let k=Ro({name:"Status",type:"select",options:["Offen","In Arbeit","Erledigt"]},B());k.error||Q([...B(),k.field]);return}if(m?.dataset.act==="addin"){let k=K(),L=Y(m.dataset.opt&&k?{[k.id]:m.dataset.opt}:{});L&&He(L,!0);return}let v=d.target.closest(".db-card");v&&He(v.dataset.rid)}),h.addEventListener("keydown",d=>{let m=d.target.closest(".db-card");m&&d.key==="Enter"&&He(m.dataset.rid)});let Ie=null;h.addEventListener("dragstart",d=>{let m=d.target.closest(".db-card");if(m){Ie=m.dataset.rid,d.dataTransfer.effectAllowed="move";try{d.dataTransfer.setData("text/plain",Ie)}catch{}m.classList.add("dragging")}}),h.addEventListener("dragend",()=>{Ie=null,h.querySelectorAll(".drop").forEach(d=>d.classList.remove("drop")),se()}),h.addEventListener("dragover",d=>{let m=d.target.closest(".db-col");!m||!Ie||(d.preventDefault(),h.querySelectorAll(".drop").forEach(v=>v!==m&&v.classList.remove("drop")),m.classList.add("drop"))}),h.addEventListener("drop",d=>{let m=d.target.closest(".db-col");if(!m||!Ie)return;d.preventDefault();let v=K();v&&V(Ie,v,m.dataset.opt||null),Ie=null});let Oe=b("#groupby");Oe.onchange=()=>{l.set(f("group"),Oe.value),se()};let mi=0;function He(d,m=!1){d!==z&&(S=!1),z=d,Se(),se();let v=o.get(d)?.toJSON();v&&n.setQuote(Qn(B(),v),"rec:"+d),m&&u.querySelector(".db-in")?.focus()}function Se(){let d=z&&o.get(z);if(!d){u.hidden=!0,t.classList.remove("has-detail"),z=null,String(n.anchor||"").startsWith("rec:")&&n.setQuote("");return}let m=d.toJSON(),v=B(),k=de(),L=c(),j=L&&u.contains(L)?L.dataset.fid:null;if(j&&j!=="_page")return;let G=j==="_page",ne=G?[L.selectionStart,L.selectionEnd]:null;if(u.hidden=!1,t.classList.add("has-detail"),u.innerHTML=`<div class="row"><b class="db-dtitle">${q(Qn(v,m))}</b><span class="spacer"></span><button type="button" class="btn ghost small" data-d="close" title="Schlie\xDFen (Esc)">\u2715</button></div>
      <div class="db-fields">${v.map(le=>`<label class="small"><span>${hi[le.type]} ${q(le.name)}</span><span class="db-fv" data-fid="${q(le.id)}">${ee(le,m[le.id],k).replace('class="db-in"',`class="db-in" data-fid="${q(le.id)}"`)}</span>${Ae(le,m[le.id])}</label>`).join("")}</div>
      <section class="db-refs" aria-label="Verkn\xFCpfte Assets"><span class="small">\u29C9 Verkn\xFCpfte Assets</span>
        <ul class="db-reflist">${$(m).map(g).join("")}</ul>
        ${fe?.search&&$(m).length<Fo?S?'<div class="db-pick"><input type="search" class="db-pick-q" data-fid="_pick" placeholder="Asset suchen \u2026" aria-label="Asset suchen" autocomplete="off"><ul class="db-pick-list"></ul><button type="button" class="btn ghost small" data-d="pickclose">Fertig</button></div>':'<button type="button" class="btn ghost small" data-d="pick">+ Asset verkn\xFCpfen</button>':""}
      </section>
      <label class="small db-page">Seite (Markdown)<textarea data-fid="_page" rows="12" placeholder="Notizen, Beschreibung, Protokoll \u2026">${q(m._page||"")}</textarea></label>
      <div class="row">${n.openPanel?`<button type="button" class="btn ghost small" data-d="comments">\u{1F4AC} ${(le=>le?le===1?"1 Kommentar":le+" Kommentare":"Kommentieren")(n.openComments?.().get("rec:"+z)||0)}</button>`:""}<span class="spacer"></span><button type="button" class="btn ghost small danger-text" data-d="del">Eintrag l\xF6schen</button></div>`,G){let le=u.querySelector("textarea");le.focus(),le.setSelectionRange(...ne)}Ut($(m))}u.addEventListener("change",d=>{let m=d.target.dataset.fid;if(!m||m==="_page"||m==="_pick"||!z)return;let v=B().find(k=>k.id===m);v&&(V(z,v,d.target.type==="checkbox"?d.target.checked:d.target.value),d.target.blur())}),u.addEventListener("input",d=>{if(d.target.dataset.fid==="_pick"){let k=d.target.value.trim();clearTimeout(M),M=setTimeout(()=>U(k),200);return}if(d.target.dataset.fid!=="_page"||!z)return;let m=z,v=d.target.value;clearTimeout(mi),mi=setTimeout(()=>{let k=o.get(m);k&&(v?k.set("_page",v.slice(0,5e4)):k.delete("_page"))},400)}),u.addEventListener("keydown",d=>{if(d.key==="Escape"&&d.target.dataset.fid==="_pick"){d.stopPropagation(),S=!1,d.target.blur(),Se(),u.querySelector("[data-d=pick]")?.focus();return}if(d.key==="Enter"&&d.target.dataset.fid==="_pick"){d.preventDefault(),u.querySelector(".db-pick-hit")?.click();return}d.key==="Escape"&&(z=null,Se(),se()),d.key==="Enter"&&d.target.tagName==="INPUT"&&d.target.type!=="checkbox"&&d.target.blur()}),u.addEventListener("focusout",d=>{if(d.target.tagName==="INPUT"&&d.target.type==="text"&&d.target.dataset.fid!=="_pick"&&z){let m=B().find(v=>v.id===d.target.dataset.fid);m&&V(z,m,d.target.value)}}),u.addEventListener("click",d=>{let m=d.target.closest("[data-d]");if(m){if(m.dataset.d==="close"&&(z=null,S=!1,Se(),se()),m.dataset.d==="comments"){n.openPanel("comments");return}if(m.dataset.d==="sug"){let v=B().find(ne=>ne.id===m.dataset.fid),k=o.get(z)?.toJSON();if(!v||!k)return;let L=pe(k[v.id]),j=m.dataset.v,G=L.some(ne=>ne.toLowerCase()===j.toLowerCase())?L.filter(ne=>ne.toLowerCase()!==j.toLowerCase()):[...L,j];V(z,v,G.join(", ")||null);return}if(m.dataset.d==="pick"){S=!0,Se(),u.querySelector(".db-pick-q")?.focus(),U("");return}if(m.dataset.d==="pickclose"){S=!1,Se(),u.querySelector("[data-d=pick]")?.focus();return}if(m.dataset.d==="ref"||m.dataset.d==="unref"){d.preventDefault();let v=o.get(z)?.toJSON();if(!v)return;let k=$(v),L=u.querySelector(".db-pick-q")?.value.trim()||"";if(I(z,m.dataset.d==="ref"?[...k,m.dataset.ref]:k.filter(j=>j!==m.dataset.ref)),u.querySelector(".db-pick-q")?.blur(),Se(),m.dataset.d==="ref"&&S){let j=u.querySelector(".db-pick-q");j&&(j.value=L,j.focus(),U(L))}else u.querySelector("[data-d=pick]")?.focus();return}if(m.dataset.d==="del"){if(m.dataset.armed!=="1"){m.dataset.armed="1",m.textContent="Wirklich l\xF6schen? Nochmal klicken";return}o.delete(z),z=null,Se(),se()}}}),b("#addrec").onclick=()=>{let d=w==="board"?K():null,m=Y(d?.options?.[0]?{[d.id]:d.options[0]}:{});m&&He(m,!0)},b("#addfield").onclick=d=>Je(null,d.currentTarget),b("#wer")&&(b("#wer").onchange=d=>{P=d.target.value,se()});let qt=b("#undo"),er=b("#redo"),ft=()=>{qt.disabled=!s.canUndo(),er.disabled=!s.canRedo()};s.on("stack-item-added",ft),s.on("stack-item-popped",ft),qt.onclick=()=>s.undo(),er.onclick=()=>s.redo(),t.addEventListener("keydown",d=>{(d.metaKey||d.ctrlKey)&&d.key.toLowerCase()==="z"&&!/INPUT|TEXTAREA|SELECT/.test(d.target.tagName)&&(d.preventDefault(),d.shiftKey?s.redo():s.undo())});function se(){if(_){E=!0;return}E=!1;let d=ue(),m=K();Oe.innerHTML=d.map(k=>`<option value="${q(k.id)}"${k.id===m?.id?" selected":""}>${q(k.name)}</option>`).join(""),b("#groupwrap").hidden=w!=="board"||d.length<2;let v=X();if(n.zeile)if(b("#werwrap").hidden=!v,v){b("#werlabel").textContent=v.name+":";let k=new Set([...o.values()].map(j=>j.get(v.id)).filter(Boolean));P&&P!=="-"&&k.add(P);let L=de();b("#wer").innerHTML=`<option value="">Alle</option>${[...k].map(j=>`<option value="${q(j)}">${q(L[j]||"Unbekannt")}</option>`).join("")}<option value="-">Niemand</option>`,b("#wer").value=P}else P="";w==="board"?ze():O()}n.anchorLabel=(d,m)=>{let v=String(d).startsWith("rec:")&&o.get(d.slice(4))?.toJSON();return v?"Eintrag: "+Qn(B(),v):m||"Eintrag (gel\xF6scht)"},n.revealAnchor=d=>{let m=String(d).replace(/^rec:/,"");o.get(m)&&He(m)},n.onComments=()=>{w==="board"&&se(),z&&Se()},n.onView=d=>{w=d==="board"?"board":"table",se()},i.observe(()=>{se(),Se()}),o.observeDeep(()=>{se(),z&&Se(),String(n.anchor||"").startsWith("rec:")&&(n.refreshQuote?.(),n.refreshComments?.())}),a.observe(()=>se()),n.initView(),se(),E&&se()}var dh=["react","pages","panels","agents","relay","host"],Po="db",gi="Tickets",Lp='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l6 0"/><path d="M14 4l6 0"/><path d="M4 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M14 10a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/></svg>',Cp="data:image/svg+xml,"+encodeURIComponent(Lp),gn={todo:"Offen",in_progress:"In Arbeit",done:"Erledigt",cancelled:"Abgebrochen"},Sl=Object.fromEntries(Object.entries(gn).map(([n,e])=>[e,n])),St=n=>String(n).replace(/^r/,"").slice(0,6);function Ll(n,e){let t=n.map(a=>({...a,...a.options?{options:[...a.options]}:{}})),r=!1,i=a=>t.find(s=>s.name.toLowerCase()===a.toLowerCase()),o=i("Status");if(!o)t.push({id:e(),name:"Status",type:"select",options:Object.values(gn)}),r=!0;else for(let a of Object.values(gn))o.options?.includes(a)||(o.options=[...o.options??[],a],r=!0);if(!i("Zust\xE4ndig")){let a=i("Verantwortlich");a?(a.name="Zust\xE4ndig",a.type="text"):t.push({id:e(),name:"Zust\xE4ndig",type:"text"}),r=!0}return i("\xDCbergeordnet")||(t.push({id:e(),name:"\xDCbergeordnet",type:"text"}),r=!0),r?t:null}function $p(n,e=globalThis.document){if(!/^https?:\/\//i.test(String(n)))return!1;let t=e.createElement("a");return t.href=n,t.target="_blank",t.rel="noreferrer",t.style.display="none",e.body.append(t),t.click(),t.remove(),!0}function Ep(n){let e=new Set;return n.filter(t=>typeof t?.name=="string"&&t.name.trim()).sort((t,r)=>+!!t.agent-+!!r.agent||t.name.trim().localeCompare(r.name.trim(),"de")).map(t=>t.name.trim()).filter(t=>!e.has(t.toLowerCase())&&e.add(t.toLowerCase()))}var Ap=()=>Math.random().toString(16).slice(2,10).padEnd(8,"0");function ch(n){async function e(b){let w=n.relay.snapshot()?.session,y=w?.channels?.list?.()?.channels?.find(E=>E.id===b),z=[...new Set(y?.members??[])];if(z.length&&w?.profiles?.ensure)try{await w.profiles.ensure(z)}catch{}let _=w?.profiles?.snapshot?.()??new Map;return Ep(z.map(E=>({name:_.get(E)?.name,agent:!!_.get(E)?.isAgent})))}let{asAgent:t,need:r,reply:i,targetOf:o,open:a}=gl(n,{toolPrefix:"tickets",kind:Po,title:"Tickets",noun:"Board",icon:Cp,placeholder:gi,intro:`Ein Ticket-Board geh\xF6rt zu einem Kanal: Wer im Kanal ist, kann es live bearbeiten, auch Agents. ${tr}.`,filter:b=>b.title?.startsWith(gi),mount:zl,view:"board",cfg:({id:b,signer:w,hub:y,channel:z})=>{let _=[];return e(z).then(E=>{_.push(...E)},()=>{}),{boardFields:["Zust\xE4ndig","F\xE4llig","\xDCbergeordnet"],cardTag:E=>"#"+St(E),suggest:E=>E==="Zust\xE4ndig"?_:[],refApi:{resolve:E=>y.api(w,`/d/${encodeURIComponent(b)}/verweise?ids=${E.map(encodeURIComponent).join(",")}`),search:E=>y.api(w,`/d/${encodeURIComponent(b)}/verweise/suche?q=${encodeURIComponent(E)}`)}}},afterMount({view:b,conn:w,root:y}){y.addEventListener("click",_=>{let E=_.composedPath().find(B=>B?.matches?.(".db-ref a[href]"));!E||_.defaultPrevented||(_.preventDefault(),$p(E.href))}),b.onView?.("board");let z=()=>{let _=w.ydoc.getArray("fields"),E=Ll(_.toArray(),()=>"f"+Ap());E&&w.ydoc.transact(()=>{_.delete(0,_.length),_.push(E)}),b.onView?.("board")};w.provider.synced?z():w.provider.on("sync",function _(){w.provider.off("sync",_),z()})}}),s={type:"array",items:{type:"string"},maxItems:20,description:"Verkn\xFCpfte Assets in CollabHub: Dokument-IDs (16 Hex) oder Links \u2026/d/<id>, z. B. aus sheets_list/slides_list"},l={type:"string",enum:Object.keys(gn),description:"todo (offen), in_progress, done, cancelled"},f=b=>{try{return JSON.parse(b)}catch{return null}};async function c(b,w,y,{create:z=!0}={}){let E=(await b.list(w,y,Po)).docs.filter(P=>P.title?.startsWith(gi))[0];if(!E){if(!z)return null;E=await b.create(w,y,Po,gi)}let te=f(await b.tool(w,"read",{id:E.id}))?.felder??[],de=Ll(te,()=>"");if(de){let P=[];for(let X of de){let ce=te.find(fe=>fe.id&&fe.id===X.id);ce?(ce.name!==X.name||ce.type!==X.type||JSON.stringify(ce.options??null)!==JSON.stringify(X.options??null))&&P.push({op:"update_field",field:ce.id,name:X.name,type:X.type,...X.options?{options:X.options}:{}}):P.push({op:"add_field",name:X.name,type:X.type,...X.options?{options:X.options}:{}})}P.length&&await b.tool(w,"db_edit",{id:E.id,ops:P})}return E}let p=async(b,w,y)=>f(await b.tool(w,"read",{id:y}))?.eintraege??[],h=(b,w)=>{let y=w.filter(z=>z.\u00DCbergeordnet==="#"+St(b.id));return{id:b.id,short_id:"#"+St(b.id),title:b.Name??"",status:Sl[b.Status]??"todo",assignees:b.Zust\u00E4ndig?String(b.Zust\u00E4ndig).split(/\s*,\s*/).filter(Boolean):[],...b.F\u00E4llig?{due:b.F\u00E4llig}:{},...b.\u00DCbergeordnet?{parent:b.\u00DCbergeordnet}:{},...b._seite?{description:b._seite}:{},...Array.isArray(b._assets)&&b._assets.length?{assets:b._assets}:{},...y.length?{subtickets:y.map(z=>({short_id:"#"+St(z.id),title:z.Name??"",status:Sl[z.Status]??"todo"}))}:{}}},u=(b,w)=>{let y=String(w??"").trim().replace(/^#/,""),z=b.filter(_=>_.id===y||_.id==="r"+y||St(_.id)===y.slice(0,6));if(!z.length)throw new Error(`Ticket ${w} nicht gefunden.`);if(z.length>1)throw new Error(`Kurz-ID ${w} ist nicht eindeutig; nimm die volle id.`);return z[0]},x=async(b,w,y)=>{if(!Array.isArray(y))return;let z=y.includes("me")?(await b.me(w)).name:null;return y.map(_=>_==="me"?z:String(_).trim()).filter(Boolean).join(", ")},A=(b,w,y,z)=>b.tool(w,"db_edit",{id:y,ops:z});n.agents.addInstructions({id:"usage",text:'Tickets (Kanban) geh\xF6ren zu einem Kanal und liegen in CollabHub (ein Board je Kanal). Werkzeuge tickets_*: auflisten, anlegen, Status/Zust\xE4ndige/Text \xE4ndern, Board neben dem Chat \xF6ffnen. \xDCbernimm Tickets, an denen du arbeitest (assignees ["me"], Status in_progress), und setze done mit Beleg-Link in der Beschreibung. Jedes Ticket hat eine Kurz-ID (#23df51, short_id), mit der du es in Nachrichten nennst und in tickets_update ansprichst. Gro\xDFe Aufgaben teilst du in Untertickets (tickets_create mit parent). Mit assets verkn\xFCpfst du ein Ticket mit Tabellen, Folien, Whiteboards oder Texten aus CollabHub (IDs oder Links). Beim ersten Mal kann ein Werkzeug einen Link zum Verbinden liefern: gib ihn deiner Person.'}),n.agents.addTool({name:"tickets_list",description:'Tickets eines Kanals (Standard: diese Unterhaltung). Optional status-Filter (Liste) und assignee (Name oder "me"). Ohne status: alle au\xDFer cancelled.',inputSchema:{type:"object",properties:{channel:{type:"string"},status:{type:"array",items:l},assignee:{type:"string"}},additionalProperties:!1},call:(b,w,y)=>t(b,w,y,async(z,_,E)=>{let B=await c(z,_,E,{create:!1});if(!B)return i({channel:E,tickets:[]});let te=await p(z,_,B.id),de=new Set(y?.status?.length?y.status:["todo","in_progress","done"]),P=y?.assignee==="me"?(await z.me(_)).name:y?.assignee,X=te.map(ce=>h(ce,te)).filter(ce=>de.has(ce.status)&&(!P||ce.assignees.some(fe=>fe.toLowerCase()===String(P).toLowerCase())));return i({channel:E,board:B.url,tickets:X})})}),n.agents.addTool({name:"tickets_create",description:'Lege ein Ticket im Kanal an (Standard: diese Unterhaltung). parent: Kurz-ID (#abc123) oder id des \xFCbergeordneten Tickets. assignees: Namen oder "me". assets: verkn\xFCpfte Assets aus CollabHub (Tabellen, Folien, Texte \u2026).',inputSchema:{type:"object",properties:{title:{type:"string"},description:{type:"string"},status:l,assignees:{type:"array",items:{type:"string"}},due:{type:"string",description:"YYYY-MM-DD"},channel:{type:"string"},parent:{type:"string"},assets:s},required:["title"],additionalProperties:!1},call:(b,w,y)=>t(b,w,y,async(z,_,E)=>{let B=await c(z,_,E),te=y.parent?await p(z,_,B.id):[],de=y.parent?u(te,y.parent):null,P={Name:r(y,"title"),Status:gn[y.status??"todo"]},X=await x(z,_,y.assignees);X&&(P.Zust\u00E4ndig=X),y.due&&(P.F\u00E4llig=y.due),de&&(P.\u00DCbergeordnet="#"+St(de.id)),y.description&&(P._seite=y.description),Array.isArray(y.assets)&&y.assets.length&&(P._assets=y.assets);let ce=await A(z,_,B.id,[{op:"add",values:P}]),fe=/Eintrag (r[0-9a-f]+) angelegt/.exec(ce??"")?.[1];return i({...fe?{id:fe,short_id:"#"+St(fe)}:{},title:P.Name,channel:E,board:B.url})})}),n.agents.addTool({name:"tickets_update",description:'\xC4ndere ein Ticket (id oder Kurz-ID #abc123): status, title, description, assignees (ersetzt die Liste; Namen oder "me"), due, parent ("" entfernt), assets (verkn\xFCpfte Assets, ersetzt die Liste; [] entfernt alle).',inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"},status:l,title:{type:"string"},description:{type:"string"},assignees:{type:"array",items:{type:"string"}},due:{type:"string"},parent:{type:"string"},assets:s},required:["id"],additionalProperties:!1},call:(b,w,y)=>t(b,w,y,async(z,_,E)=>{let B=await c(z,_,E,{create:!1});if(!B)throw new Error("In diesem Kanal gibt es noch kein Ticket-Board.");let te=await p(z,_,B.id),de=u(te,r(y,"id")),P={};if(y.status&&(P.Status=gn[y.status]),typeof y.title=="string"&&(P.Name=y.title),typeof y.description=="string"&&(P._seite=y.description),typeof y.due=="string"&&(P.F\u00E4llig=y.due),Array.isArray(y.assignees)&&(P.Zust\u00E4ndig=await x(z,_,y.assignees)||null),Array.isArray(y.assets)&&(P._assets=y.assets),typeof y.parent=="string"&&(P.\u00DCbergeordnet=y.parent?"#"+St(u(te,y.parent).id):null),!Object.keys(P).length)throw new Error("Nichts zu \xE4ndern.");await A(z,_,B.id,[{op:"update",record:de.id,values:P}]);let X=await p(z,_,B.id);return i(h(X.find(ce=>ce.id===de.id)??de,X))})}),n.agents.addTool({name:"tickets_open",description:"\xD6ffne das Ticket-Board des Kanals neben dieser Unterhaltung in Buzz.",inputSchema:{type:"object",properties:{channel:{type:"string"}},additionalProperties:!1},call:(b,w,y)=>t(b,w,y,async(z,_,E)=>{let B=await c(z,_,E);return a(w,y,B.id)+` (${o(E,B.id)})`})})}export{gn as STATUS,ch as apply,dh as inject,Ep as memberNames,$p as openExternal,St as shortId,Ll as ticketFields};
