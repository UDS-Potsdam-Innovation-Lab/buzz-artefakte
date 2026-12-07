var po=Object.create;var Qt=Object.defineProperty;var ho=Object.getOwnPropertyDescriptor;var go=Object.getOwnPropertyNames;var mo=Object.getPrototypeOf,bo=Object.prototype.hasOwnProperty;var pn=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(p,r)=>(typeof require<"u"?require:p)[r]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Ht=(n,p,r)=>()=>{if(r)throw r[0];try{return n&&(p=n(n=0)),p}catch(c){throw r=[c],c}};var hn=(n,p)=>()=>{try{return p||n((p={exports:{}}).exports,p),p.exports}catch(r){throw p=0,r}},vo=(n,p)=>{for(var r in p)Qt(n,r,{get:p[r],enumerable:!0})},Dn=(n,p,r,c)=>{if(p&&typeof p=="object"||typeof p=="function")for(let E of go(p))!bo.call(n,E)&&E!==r&&Qt(n,E,{get:()=>p[E],enumerable:!(c=ho(p,E))||c.enumerable});return n};var yo=(n,p,r)=>(r=n!=null?po(mo(n)):{},Dn(p||!n||!n.__esModule?Qt(r,"default",{value:n,enumerable:!0}):r,n)),xo=n=>Dn(Qt({},"__esModule",{value:!0}),n);function wo(n){let p="";for(let r=0;r<n.length;r+=32768)p+=String.fromCharCode(...n.subarray(r,r+32768));return btoa(p)}function jo(n){let p=atob(n),r=new Uint8Array(p.length);for(let c=0;c<p.length;c++)r[c]=p.charCodeAt(c);return r}async function Bn(n,p){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(p)).arrayBuffer())}async function Sn(n){let p=await Bn(new TextEncoder().encode(JSON.stringify(n)),new CompressionStream("deflate-raw")),r=JSON.stringify({v:1,enc:"deflate-b64",data:wo(p)});if(r.length>56e3)throw new Error(`Tabelle zu gro\xDF zum Speichern (${Math.round(r.length/1024)} KB, max. ${Math.round(56e3/1024)} KB).`);return r}async function Co(n){if(!n)return Ft();let p=JSON.parse(n);return p.enc==="deflate-b64"?JSON.parse(new TextDecoder().decode(await Bn(jo(p.data),new DecompressionStream("deflate-raw")))):p.book??Ft()}function Eo(n){let p="";for(n+=1;n>0;n=Math.floor((n-1)/26))p=String.fromCharCode(65+(n-1)%26)+p;return p}function wt(n){let p=/^([A-Z]+)(\d+)$/.exec(String(n).toUpperCase().trim());if(!p)return null;let r=0;for(let c of p[1])r=r*26+(c.charCodeAt(0)-64);return[r-1,Number(p[2])-1]}function gn(n){return!n||n.kind!==45010||zt(n,"type")!==$t||zt(n,"op")==="delete"?null:{id:zt(n,"d"),channel:zt(n,"h"),title:zt(n,"title")||"Tabelle",revision:n.id,author:n.pubkey,updatedAt:n.created_at,event:n}}function On(n){let p=new Map;for(let r of n){let c=gn(r);c&&(!p.has(c.id)||p.get(c.id).updatedAt<c.updatedAt)&&p.set(c.id,c)}return[...p.values()].sort((r,c)=>c.updatedAt-r.updatedAt)}function mn(n,p){let r=structuredClone(n);for(let c of p){let E=r.sheets.find(v=>v.name===c.sheet);E||(E={name:c.sheet,cells:{},styles:{},widths:{}},r.sheets.push(E));let _=c.kind==="style"?"styles":c.kind==="width"?"widths":"cells";E[_]??={},c.value===""||c.value==null?delete E[_][c.key]:E[_][c.key]=c.value}return r}function bn(n){let p=()=>{let b=n();if(!b?.snapshotRead)throw new Error("Nicht mit der Community verbunden.");return b},r=(b,A)=>p().snapshotRead(b,A?{signal:A}:{});async function c(b,A){let T=p().configArtifactWriter;if(!T)throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht m\xF6glich.");let l=A??new AbortController().signal,a=await T.sign({...b,created_at:Math.floor(Date.now()/1e3)},l);return await T.publish(a,l),a}async function E(b,A){return b.length?On(await r([{kinds:[45010],"#h":b,"#type":[$t],artifact:"current",limit:200}],A)):[]}async function _(b,A,T){let l=On(await r([{kinds:[45010],"#h":[b],"#d":[A],artifact:"current",limit:2}],T))[0];return l?{...l,book:await Co(l.event.content)}:null}async function v(b,A,T,l){let a=await c({kind:45010,tags:[["ar","1"],["d",crypto.randomUUID()],["h",b],["type",$t],["title",A],["op","create"]],content:await Sn(T??Ft())},l);return gn(a)}async function o(b,A,T,l,a){let f=b,u=A;for(let g=0;g<3;g++)try{let m=await c({kind:45010,tags:[["ar","1"],["d",f.id],["h",f.channel],["type",$t],["title",a??f.title],["op","update"],["prev",f.revision]],content:await Sn(u)},l);return{sheet:gn(m),book:u,merged:u!==A}}catch(m){let w=String(m?.message??m);if(!/conflict|prev|current revision|stale/i.test(w)||g===2)throw m;let C=await _(f.channel,f.id,l);if(!C)throw m;f=C,u=mn(C.book,T??[])}throw new Error("Speichern fehlgeschlagen")}return{list:E,get:_,create:v,save:o}}var $t,zt,Ft,Pt,vn=Ht(()=>{$t="uds.sheet",zt=(n,p)=>n?.tags?.find(r=>r[0]===p)?.[1];Ft=()=>({sheets:[{name:"Tabelle1",cells:{},styles:{},widths:{}}]});Pt=(n,p)=>Eo(n)+(p+1)});var Hn=hn((yn,xn)=>{(function(n,p){typeof yn=="object"&&typeof xn<"u"?xn.exports=p():typeof define=="function"&&define.amd?define(p):n.jSuites=p()})(yn,(function(){var n;return(function(){var p={195:(function(_){(function(v,o){_.exports=o()})(this,(function(){return(function(Ee){function o(Me,Ae){this.highOrder=Me,this.lowOrder=Ae}var b=[new o(1779033703,4089235720),new o(3144134277,2227873595),new o(1013904242,4271175723),new o(2773480762,1595750129),new o(1359893119,2917565137),new o(2600822924,725511199),new o(528734635,4215389547),new o(1541459225,327033209)],A=[new o(1116352408,3609767458),new o(1899447441,602891725),new o(3049323471,3964484399),new o(3921009573,2173295548),new o(961987163,4081628472),new o(1508970993,3053834265),new o(2453635748,2937671579),new o(2870763221,3664609560),new o(3624381080,2734883394),new o(310598401,1164996542),new o(607225278,1323610764),new o(1426881987,3590304994),new o(1925078388,4068182383),new o(2162078206,991336113),new o(2614888103,633803317),new o(3248222580,3479774868),new o(3835390401,2666613458),new o(4022224774,944711139),new o(264347078,2341262773),new o(604807628,2007800933),new o(770255983,1495990901),new o(1249150122,1856431235),new o(1555081692,3175218132),new o(1996064986,2198950837),new o(2554220882,3999719339),new o(2821834349,766784016),new o(2952996808,2566594879),new o(3210313671,3203337956),new o(3336571891,1034457026),new o(3584528711,2466948901),new o(113926993,3758326383),new o(338241895,168717936),new o(666307205,1188179964),new o(773529912,1546045734),new o(1294757372,1522805485),new o(1396182291,2643833823),new o(1695183700,2343527390),new o(1986661051,1014477480),new o(2177026350,1206759142),new o(2456956037,344077627),new o(2730485921,1290863460),new o(2820302411,3158454273),new o(3259730800,3505952657),new o(3345764771,106217008),new o(3516065817,3606008344),new o(3600352804,1432725776),new o(4094571909,1467031594),new o(275423344,851169720),new o(430227734,3100823752),new o(506948616,1363258195),new o(659060556,3750685593),new o(883997877,3785050280),new o(958139571,3318307427),new o(1322822218,3812723403),new o(1537002063,2003034995),new o(1747873779,3602036899),new o(1955562222,1575990012),new o(2024104815,1125592928),new o(2227730452,2716904306),new o(2361852424,442776044),new o(2428436474,593698344),new o(2756734187,3733110249),new o(3204031479,2999351573),new o(3329325298,3815920427),new o(3391569614,3928383900),new o(3515267271,566280711),new o(3940187606,3454069534),new o(4118630271,4000239992),new o(116418474,1914138554),new o(174292421,2731055270),new o(289380356,3203993006),new o(460393269,320620315),new o(685471733,587496836),new o(852142971,1086792851),new o(1017036298,365543100),new o(1126000580,2618297676),new o(1288033470,3409855158),new o(1501505948,4234509866),new o(1607167915,987167468),new o(1816402316,1246189591)],T=new Array(64),l,a,f,u,g,m,w,C,I,L,k,B,Y=8;function P(Me){return unescape(encodeURIComponent(Me))}function oe(Me){for(var Ae=[],Re=(1<<Y)-1,Te=Me.length*Y,Be=0;Be<Te;Be+=Y)Ae[Be>>5]|=(Me.charCodeAt(Be/Y)&Re)<<32-Y-Be%32;return Ae}function fe(Me){for(var Ae="0123456789abcdef",Re="",Te=Me.length*4,Be,Ue=0;Ue<Te;Ue+=1)Be=Me[Ue>>2]>>(3-Ue%4)*8,Re+=Ae.charAt(Be>>4&15)+Ae.charAt(Be&15);return Re}function re(Me,Ae){var Re,Te,Be,Ue;return Re=(Me.lowOrder&65535)+(Ae.lowOrder&65535),Te=(Me.lowOrder>>>16)+(Ae.lowOrder>>>16)+(Re>>>16),Be=(Te&65535)<<16|Re&65535,Re=(Me.highOrder&65535)+(Ae.highOrder&65535)+(Te>>>16),Te=(Me.highOrder>>>16)+(Ae.highOrder>>>16)+(Re>>>16),Ue=(Te&65535)<<16|Re&65535,new o(Ue,Be)}function ge(Me,Ae,Re,Te){var Be,Ue,Ve,Ze;return Be=(Me.lowOrder&65535)+(Ae.lowOrder&65535)+(Re.lowOrder&65535)+(Te.lowOrder&65535),Ue=(Me.lowOrder>>>16)+(Ae.lowOrder>>>16)+(Re.lowOrder>>>16)+(Te.lowOrder>>>16)+(Be>>>16),Ve=(Ue&65535)<<16|Be&65535,Be=(Me.highOrder&65535)+(Ae.highOrder&65535)+(Re.highOrder&65535)+(Te.highOrder&65535)+(Ue>>>16),Ue=(Me.highOrder>>>16)+(Ae.highOrder>>>16)+(Re.highOrder>>>16)+(Te.highOrder>>>16)+(Be>>>16),Ze=(Ue&65535)<<16|Be&65535,new o(Ze,Ve)}function ie(Me,Ae,Re,Te,Be){var Ue,Ve,Ze,et;return Ue=(Me.lowOrder&65535)+(Ae.lowOrder&65535)+(Re.lowOrder&65535)+(Te.lowOrder&65535)+(Be.lowOrder&65535),Ve=(Me.lowOrder>>>16)+(Ae.lowOrder>>>16)+(Re.lowOrder>>>16)+(Te.lowOrder>>>16)+(Be.lowOrder>>>16)+(Ue>>>16),Ze=(Ve&65535)<<16|Ue&65535,Ue=(Me.highOrder&65535)+(Ae.highOrder&65535)+(Re.highOrder&65535)+(Te.highOrder&65535)+(Be.highOrder&65535)+(Ve>>>16),Ve=(Me.highOrder>>>16)+(Ae.highOrder>>>16)+(Re.highOrder>>>16)+(Te.highOrder>>>16)+(Be.highOrder>>>16)+(Ue>>>16),et=(Ve&65535)<<16|Ue&65535,new o(et,Ze)}function ee(Me,Ae,Re){return new o(Me.highOrder&Ae.highOrder^Me.highOrder&Re.highOrder^Ae.highOrder&Re.highOrder,Me.lowOrder&Ae.lowOrder^Me.lowOrder&Re.lowOrder^Ae.lowOrder&Re.lowOrder)}function J(Me,Ae,Re){return new o(Me.highOrder&Ae.highOrder^~Me.highOrder&Re.highOrder,Me.lowOrder&Ae.lowOrder^~Me.lowOrder&Re.lowOrder)}function ye(Me,Ae){return Ae<=32?new o(Me.highOrder>>>Ae|Me.lowOrder<<32-Ae,Me.lowOrder>>>Ae|Me.highOrder<<32-Ae):new o(Me.lowOrder>>>Ae|Me.highOrder<<32-Ae,Me.highOrder>>>Ae|Me.lowOrder<<32-Ae)}function ke(Me){var Ae=ye(Me,28),Re=ye(Me,34),Te=ye(Me,39);return new o(Ae.highOrder^Re.highOrder^Te.highOrder,Ae.lowOrder^Re.lowOrder^Te.lowOrder)}function me(Me){var Ae=ye(Me,14),Re=ye(Me,18),Te=ye(Me,41);return new o(Ae.highOrder^Re.highOrder^Te.highOrder,Ae.lowOrder^Re.lowOrder^Te.lowOrder)}function Le(Me){var Ae=ye(Me,1),Re=ye(Me,8),Te=U(Me,7);return new o(Ae.highOrder^Re.highOrder^Te.highOrder,Ae.lowOrder^Re.lowOrder^Te.lowOrder)}function Ge(Me){var Ae=ye(Me,19),Re=ye(Me,61),Te=U(Me,6);return new o(Ae.highOrder^Re.highOrder^Te.highOrder,Ae.lowOrder^Re.lowOrder^Te.lowOrder)}function U(Me,Ae){return Ae<=32?new o(Me.highOrder>>>Ae,Me.lowOrder>>>Ae|Me.highOrder<<32-Ae):new o(0,Me.highOrder<<32-Ae)}var Ee=P(Ee),ze=Ee.length*Y;Ee=oe(Ee),Ee[ze>>5]|=128<<24-ze%32,Ee[(ze+128>>10<<5)+31]=ze;for(var I=0;I<Ee.length;I+=32){l=b[0],a=b[1],f=b[2],u=b[3],g=b[4],m=b[5],w=b[6],C=b[7];for(var L=0;L<80;L++)L<16?T[L]=new o(Ee[L*2+I],Ee[L*2+I+1]):T[L]=ge(Ge(T[L-2]),T[L-7],Le(T[L-15]),T[L-16]),k=ie(C,me(g),J(g,m,w),A[L],T[L]),B=re(ke(l),ee(l,a,f)),C=w,w=m,m=g,g=re(u,k),u=f,f=a,a=l,l=re(k,B);b[0]=re(l,b[0]),b[1]=re(a,b[1]),b[2]=re(f,b[2]),b[3]=re(u,b[3]),b[4]=re(g,b[4]),b[5]=re(m,b[5]),b[6]=re(w,b[6]),b[7]=re(C,b[7])}for(var $e=[],I=0;I<b.length;I++)$e.push(b[I].highOrder),$e.push(b[I].lowOrder);return fe($e)})}))})},r={};function c(_){var v=r[_];if(v!==void 0)return v.exports;var o=r[_]={exports:{}};return p[_].call(o.exports,o,o.exports,c),o.exports}(function(){c.n=function(_){var v=_&&_.__esModule?function(){return _.default}:function(){return _};return c.d(v,{a:v}),v}})(),(function(){c.d=function(_,v){for(var o in v)c.o(v,o)&&!c.o(_,o)&&Object.defineProperty(_,o,{enumerable:!0,get:v[o]})}})(),(function(){c.o=function(_,v){return Object.prototype.hasOwnProperty.call(_,v)}})();var E={};(function(){"use strict";c.d(E,{default:function(){return gt}});var _=function(M){document.dictionary||(document.dictionary={});var D=null,h=null,s=Object.keys(M);for(h=0;h<s.length;h++)document.dictionary[s[h]]=M[s[h]]},v=function(M){return typeof document<"u"&&document.dictionary&&document.dictionary[M]||M},o={setDictionary:_,translate:v},A=function(M,D){if(D===!0)window.jSuitesStateControl=window.jSuitesStateControl.filter(function(s){return s!==null}),setTimeout(function(){window.jSuitesStateControl.push(M)},0);else{var h=window.jSuitesStateControl.indexOf(M);h>=0&&window.jSuitesStateControl.splice(h,1)}},T={};T.two=function(M){return M=""+M,M.length==1&&(M="0"+M),M},T.focus=function(M){if(M.textContent.length){let D=document.createRange(),h=window.getSelection(),s=M;for(;s.lastChild;)s=s.lastChild;s.nodeType===Node.TEXT_NODE?D.setStart(s,s.length):D.setStart(s,s.childNodes.length),D.collapse(!0),h.removeAllRanges(),h.addRange(D),M.scrollLeft=M.scrollWidth}},T.isNumeric=(function(M){return typeof M=="string"&&(M=M.trim()),!isNaN(M)&&M!==null&&M!==""}),T.guid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(M){var D=Math.random()*16|0,h=M=="x"?D:D&3|8;return h.toString(16)})},T.getNode=function(){var M=document.getSelection().anchorNode;return M?M.nodeType==3?M.parentNode:M:null},T.hash=function(M){var D=0,h,s;if(M.length===0)return D;for(h=0;h<M.length;h++)s=M.charCodeAt(h),s>32&&(D=(D<<5)-D+s,D|=0);return D},T.randomColor=function(M){var D=-.25,h=("#"+Math.random().toString(16).slice(2,8).toUpperCase()).replace(/[^0-9a-f]/gi,"");h.length<6&&(h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2]);var s=[],z,te;for(te=0;te<3;te++)z=parseInt(h.substr(te*2,2),16),z=Math.round(Math.min(Math.max(0,z+z*D),255)).toString(16),s.push(("00"+z).substr(z.length));return M==!0?"#"+T.two(s[0].toString(16))+T.two(s[1].toString(16))+T.two(s[2].toString(16)):s},T.getWindowWidth=function(){var M=window,D=document,h=D.documentElement,s=D.getElementsByTagName("body")[0],z=M.innerWidth||h.clientWidth||s.clientWidth;return z},T.getWindowHeight=function(){var M=window,D=document,h=D.documentElement,s=D.getElementsByTagName("body")[0],z=M.innerHeight||h.clientHeight||s.clientHeight;return z},T.getPosition=function(M){if(M.changedTouches&&M.changedTouches[0])var D=M.changedTouches[0].pageX,h=M.changedTouches[0].pageY;else var D=window.Event?M.pageX:M.clientX+(document.documentElement.scrollLeft?document.documentElement.scrollLeft:document.body.scrollLeft),h=window.Event?M.pageY:M.clientY+(document.documentElement.scrollTop?document.documentElement.scrollTop:document.body.scrollTop);return[D,h]},T.click=function(M){if(M.click)M.click();else{var D=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window});M.dispatchEvent(D)}},T.findElement=function(M,D){var h=!1;function s(z){z&&!h&&(typeof D=="function"?h=D(z):typeof D=="string"&&z.classList&&z.classList.contains(D)&&(h=z)),z.parentNode&&!h&&s(z.parentNode)}return s(M),h};var l=T;let a=function(M){return typeof M=="object"||typeof M=="function"};function f(M,D,h){if(typeof M!="string"||M.length===0)return;let s=M.split(".");if(s.length===0)return;let z=this;if(typeof D>"u"&&typeof h>"u"){for(let ne=0;ne<s.length;ne++){let H=s[ne];if(z!=null&&a(z)&&Object.prototype.hasOwnProperty.call(z,H))z=z[H];else return}return z}for(let ne=0;ne<s.length-1;ne++){let H=s[ne];if(z==null||!a(z))return console.warn(`Cannot set value: path '${M}' blocked by invalid object at '${H}'`),!1;Object.prototype.hasOwnProperty.call(z,H)&&(z[H]==null||!a(z[H]))?z[H]={}:Object.prototype.hasOwnProperty.call(z,H)||(z[H]={}),z=z[H]}let te=s[s.length-1];return z==null||!a(z)?!1:h===!0?Object.prototype.hasOwnProperty.call(z,te)?(delete z[te],!0):!1:(z[te]=D,!0)}function u(M,D){var h={};h.options={};var s={pointer:null,direction:null,ondragstart:null,ondragend:null,ondrop:null},z=null;for(var te in s)D&&D.hasOwnProperty(te)?h.options[te]=D[te]:h.options[te]=s[te];M.classList.add("jsorting"),M.addEventListener("dragstart",function(R){let F=R.target;if(F.nodeType===3)if(F.parentNode.getAttribute("draggable")==="true")F=F.parentNode;else{R.preventDefault(),R.stopPropagation();return}if(F.getAttribute("draggable")==="true"){let q=Array.prototype.indexOf.call(F.parentNode.children,F);z={element:F,o:q,d:q},F.style.opacity="0.25",typeof h.options.ondragstart=="function"&&h.options.ondragstart(M,F,R),R.dataTransfer.setDragImage(F,0,0)}}),M.addEventListener("dragover",function(R){if(R.preventDefault(),z&&ne(R.target)&&R.target.getAttribute("draggable")=="true"&&z.element!=R.target){if(h.options.direction)var F=R.target.clientWidth/2>R.offsetX;else var F=R.target.clientHeight/2>R.offsetY;F?R.target.parentNode.insertBefore(z.element,R.target):R.target.parentNode.insertBefore(z.element,R.target.nextSibling),z.d=Array.prototype.indexOf.call(R.target.parentNode.children,z.element)}}),M.addEventListener("dragleave",function(R){R.preventDefault()}),M.addEventListener("dragend",function(R){R.preventDefault(),z&&(typeof h.options.ondragend=="function"&&h.options.ondragend(M,z.element,R),z.o<z.d?R.target.parentNode.insertBefore(z.element,R.target.parentNode.children[z.o]):R.target.parentNode.insertBefore(z.element,R.target.parentNode.children[z.o].nextSibling),z.element.style.opacity="",z=null)}),M.addEventListener("drop",function(R){R.preventDefault(),z&&(z.o!==z.d&&typeof h.options.ondrop=="function"&&h.options.ondrop(M,z.o,z.d,z.element,R.target,R),z.element.style.opacity="",z=null)});for(var ne=function(R){var F=!1;function q(le){le.className&&le.classList.contains("jsorting")&&(F=!0),F||q(le.parentNode)}return q(R),F},H=0;H<M.children.length;H++)M.children[H].hasAttribute("draggable")||M.children[H].setAttribute("draggable","true");return M.val=function(){for(var R=null,F=[],q=0;q<M.children.length;q++)(R=M.children[q].getAttribute("data-id"))&&F.push(R);return F},M}function g(M,D){var h={};(!D.loadUp||typeof D.loadUp!="function")&&(D.loadUp=function(){return!1}),(!D.loadDown||typeof D.loadDown!="function")&&(D.loadDown=function(){return!1}),D.timer||(D.timer=100);var s=null,z=function(te){if(s==null){var ne=!1,H=M.scrollTop;M.scrollTop+M.clientHeight*2>=M.scrollHeight?D.loadDown()&&(H==M.scrollTop&&(M.scrollTop=M.scrollTop-M.clientHeight),ne=!0):M.scrollTop<=M.clientHeight&&D.loadUp()&&(H==M.scrollTop&&(M.scrollTop=M.scrollTop+M.clientHeight),ne=!0),s=setTimeout(function(){s=null},D.timer),ne&&typeof D.onupdate=="function"&&D.onupdate()}};return M.onscroll=function(te){z(te)},M.onwheel=function(te){z(te)},h}function m(){var M=(function(D,h){if(Array.isArray(D)){var s={instance:[],complete:h};if(D.length>0)for(var z=0;z<D.length;z++)D[z].multiple=s,s.instance.push(M(D[z]));return s}if(D.data||(D.data={}),D.type&&(D.method=D.type),D.method||(D.method="GET"),D.dataType||(D.dataType="json"),D.data){var te=function(le,he){var ue=[];if(le){var xe=Object.keys(le);if(xe.length)for(var Se=0;Se<xe.length;Se++){if(he)var De=he+"["+xe[Se]+"]";else var De=xe[Se];if(le[De]instanceof FileList)ue[De]=le[xe[Se]];else if(le[xe[Se]]===null||le[xe[Se]]===void 0)ue[De]="";else if(typeof le[xe[Se]]=="object")for(var Oe=te(le[xe[Se]],De),Xe=Object.keys(Oe),We=0;We<Xe.length;We++)ue[Xe[We]]=Oe[Xe[We]];else ue[De]=le[xe[Se]]}}return ue},ne=te(D.data),H=Object.keys(ne);if(D.method=="GET"){if(H.length){for(var R=[],z=0;z<H.length;z++)R.push(H[z]+"="+encodeURIComponent(ne[H[z]]));D.url.indexOf("?")<0&&(D.url+="?"),D.url+=R.join("&")}}else for(var R=new FormData,z=0;z<H.length;z++)if(ne[H[z]]instanceof FileList){if(ne[H[z]].length)for(var F=0;F<ne[H[z]].length;F++)R.append(H[z],ne[H[z]][F],ne[H[z]][F].name)}else R.append(H[z],ne[H[z]])}var q=new XMLHttpRequest;return q.open(D.method,D.url,!0),D.requestedWith?q.setRequestHeader("X-Requested-With",D.requestedWith):D.requestedWith!==!1&&q.setRequestHeader("X-Requested-With","XMLHttpRequest"),D.contentType&&q.setRequestHeader("Content-Type",D.contentType),D.method==="POST"?q.setRequestHeader("Accept","application/json"):D.dataType==="blob"?q.responseType="blob":D.contentType||(D.dataType==="json"?q.setRequestHeader("Content-Type","text/json"):D.dataType==="html"&&q.setRequestHeader("Content-Type","text/html")),D.cache!==!0&&(q.setRequestHeader("pragma","no-cache"),q.setRequestHeader("cache-control","no-cache")),D.withCredentials===!0&&(q.withCredentials=!0),typeof D.beforeSend=="function"&&D.beforeSend(q),typeof M.beforeSend=="function"&&M.beforeSend(q),document.ajax&&typeof document.ajax.beforeSend=="function"&&document.ajax.beforeSend(q),q.onerror=function(){D.error&&typeof D.error=="function"&&D.error({message:"Network error: Unable to reach the server.",status:0})},q.ontimeout=function(){D.error&&typeof D.error=="function"&&D.error({message:"Request timed out after "+q.timeout+"ms.",status:0})},q.onload=function(){if(q.status>=200&&q.status<300)if(D.dataType==="json")try{var le=JSON.parse(q.responseText);D.success&&typeof D.success=="function"&&D.success(le)}catch(ue){D.error&&typeof D.error=="function"&&D.error(ue,le)}else{if(D.dataType==="blob")var le=q.response;else var le=q.responseText;D.success&&typeof D.success=="function"&&D.success(le)}else D.error&&typeof D.error=="function"&&D.error(q.responseText,q.status);if(M.queue&&M.queue.length>0&&M.send(M.queue.shift()),M.requests&&M.requests.length){var he=M.requests.indexOf(q);if(M.requests.splice(he,1),M.requests.length||D.complete&&typeof D.complete=="function"&&D.complete(le),D.group&&M.oncomplete&&typeof M.oncomplete[D.group]=="function"&&(M.pending(D.group)||(M.oncomplete[D.group](),M.oncomplete[D.group]=null)),D.multiple&&D.multiple.instance){var he=D.multiple.instance.indexOf(q);D.multiple.instance.splice(he,1),D.multiple.instance.length||D.multiple.complete&&typeof D.multiple.complete=="function"&&D.multiple.complete(le)}}},q.options=D,q.data=R,D.queue===!0&&M.requests.length>0?M.queue.push(q):M.send(q),q});return M.send=function(D){D.data?Array.isArray(D.data)?D.send(D.data.join("&")):D.send(D.data):D.send(),M.requests.push(D)},M.exists=function(D,h){var s=new XMLHttpRequest;s.open("HEAD",D,!1),s.send(),s.status&&h(s.status)},M.pending=function(D){var h=0,s=M.requests;if(s&&s.length)for(var z=0;z<s.length;z++)(!D||D==s[z].options.group)&&h++;return h},M.oncomplete={},M.requests=[],M.queue=[],M}var w=m();function C(){let M={loading:{}};return M.loading.show=function(D){M.loading.element||(M.loading.element=document.createElement("div"),M.loading.element.className="jloading"),document.body.appendChild(M.loading.element),D>0&&setTimeout(function(){M.loading.hide()},D*1e3)},M.loading.hide=function(){M.loading.element&&M.loading.element.parentNode&&document.body.removeChild(M.loading.element)},M.slideLeft=function(D,h,s){h==!0?(D.classList.add("jslide-left-in"),setTimeout(function(){D.classList.remove("jslide-left-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-left-out"),setTimeout(function(){D.classList.remove("jslide-left-out"),typeof s=="function"&&s()},400))},M.slideRight=function(D,h,s){h===!0?(D.classList.add("jslide-right-in"),setTimeout(function(){D.classList.remove("jslide-right-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-right-out"),setTimeout(function(){D.classList.remove("jslide-right-out"),typeof s=="function"&&s()},400))},M.slideTop=function(D,h,s){h===!0?(D.classList.add("jslide-top-in"),setTimeout(function(){D.classList.remove("jslide-top-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-top-out"),setTimeout(function(){D.classList.remove("jslide-top-out"),typeof s=="function"&&s()},400))},M.slideBottom=function(D,h,s){h===!0?(D.classList.add("jslide-bottom-in"),setTimeout(function(){D.classList.remove("jslide-bottom-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-bottom-out"),setTimeout(function(){D.classList.remove("jslide-bottom-out"),typeof s=="function"&&s()},100))},M.fadeIn=function(D,h){D.style.display="",D.classList.add("jfade-in"),setTimeout(function(){D.classList.remove("jfade-in"),typeof h=="function"&&h()},2e3)},M.fadeOut=function(D,h){D.classList.add("jfade-out"),setTimeout(function(){D.style.display="none",D.classList.remove("jfade-out"),typeof h=="function"&&h()},1e3)},M}var I=C();function L(){var M={};M.now=function(ne,H){var R=null,F=null,q=null,le=null,he=null,ue=null;return Array.isArray(ne)?(R=ne[0],F=ne[1],q=ne[2],le=ne[3],he=ne[4],ue=ne[5]):(ne||(ne=new Date),R=ne.getFullYear(),F=ne.getMonth()+1,q=ne.getDate(),le=ne.getHours(),he=ne.getMinutes(),ue=ne.getSeconds()),H==!0?l.two(R)+"-"+l.two(F)+"-"+l.two(q):l.two(R)+"-"+l.two(F)+"-"+l.two(q)+" "+l.two(le)+":"+l.two(he)+":"+l.two(ue)},M.toArray=function(ne){var R=ne.split(ne.indexOf("T")!==-1?"T":" "),H=R[1],R=R[0].split("-"),F=parseInt(R[0]),q=parseInt(R[1]),le=parseInt(R[2]),he=0,ue=0;return H&&(H=H.split(":"),he=parseInt(H[0]),ue=parseInt(H[1])),[F,q,le,he,ue,0]};var D=Date.UTC(1900,0,0),h=Date.UTC(1900,1,29),s=864e5;M.dateToNum=function(ne){typeof ne=="string"&&(ne=new Date(ne+"  GMT+0"));var H=ne.getTime();return H>=h&&(H+=s),H-=D,H/s},M.numToDate=function(ne){var H=D+ne*s;H>=h&&(H-=s);let R=new Date(H);var F=[R.getUTCFullYear(),R.getUTCMonth()+1,R.getUTCDate(),R.getUTCHours(),R.getUTCMinutes(),R.getUTCSeconds()];return M.now(F)};let z=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],te=["January","February","March","April","May","June","July","August","September","October","November","December"];return Object.defineProperty(M,"weekdays",{get:function(){return z.map(function(ne){return o.translate(ne)})}}),Object.defineProperty(M,"weekdaysShort",{get:function(){return z.map(function(ne){return o.translate(ne).substring(0,3)})}}),Object.defineProperty(M,"months",{get:function(){return te.map(function(ne){return o.translate(ne)})}}),Object.defineProperty(M,"monthsShort",{get:function(){return te.map(function(ne){return o.translate(ne).substring(0,3)})}}),M}var k=L();function B(){var M={text:["@"],currency:["#(.{1})##0?(.{1}0+)?( ?;(.*)?)?","#"],scientific:["0{1}(.{1}0+)?E{1}\\+0+"],percentage:["0{1}(.{1}0+)?%"],numeric:["0{1}(.{1}0+)?"],datetime:["YYYY","YYY","YY","MMMMM","MMMM","MMM","MM","DDDDD","DDDD","DDD","DD","DY","DAY","WD","D","Q","MONTH","MON","HH24","HH12","HH","\\[H\\]","H","AM/PM","MI","SS","MS","Y","M"],general:["A","0","[0-9a-zA-Z$]+","."]},D=function(){if(this.mask.toLowerCase().indexOf("[h]")!==-1){var N=0;this.date[4]&&(N=parseFloat(this.date[4]/60));var O=parseInt(this.date[3])+N;O/=24}else!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])?O=l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5]):(this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1),O=l.two(this.date[0])+"-"+l.two(this.date[1])+"-"+l.two(this.date[2]),(this.date[3]||this.date[4]||this.date[5])&&(O+=" "+l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5])));return O},h=function(){var N="";if(!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])){if(this.mask.toLowerCase().indexOf("[h]")!==-1)N=parseInt(this.date[3]);else{let G=parseInt(this.date[3]);G<13&&this.values.indexOf("PM")!==-1?N=(G+12)%24:N=G%24}this.date[4]&&(N+=parseFloat(this.date[4]/60)),this.date[5]&&(N+=parseFloat(this.date[5]/3600)),N/=24}else if(this.date[0]||this.date[1]||this.date[2]||this.date[3]||this.date[4]||this.date[5]){this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1);var O=k.now(this.date);N=k.dateToNum(O)}return isNaN(N)&&(N=""),N},s=function(N){return N===null||N===""||N===void 0},z=function(N){var O=(""+N)[0];return O=="="},te=function(N){return N==="currency"||N==="percentage"||N==="scientific"||N==="numeric"},ne=function(N){if(N&&Number(N)==N)return".";if(this.options.decimal)return this.options.decimal;if(this.locale){var O=Intl.NumberFormat(this.locale).format(1.1);return this.options.decimal=O[1]}else{N||(N=this.mask);var G=new RegExp("0{1}(.{1})0+","ig"),O=G.exec(N);if(O&&O[1]&&O[1].length==1)return this.options.decimal=O[1],O[1];var G=new RegExp("#{1}(.{1})#+","ig"),O=G.exec(N);O&&O[1]&&O[1].length==1?O[1]===","?this.options.decimal=".":this.options.decimal=",":this.options.decimal="1.1".toLocaleString().substring(1,2)}return this.options.decimal?this.options.decimal:null},H=function(N,O){if(N=="")return"";O||(O=ne.call(this)),N=(""+N).split(O);var G=N[0].match(/[-]+/g);if(G&&G.length?G=!0:G=!1,N[0]=N[0].match(/[0-9]+/g),N[0]?(G&&N[0].unshift("-"),N[0]=N[0].join("")):G&&(N[0]="-"),N[0]||N[1])N[1]!==void 0&&(N[1]=N[1].match(/[0-9]+/g),N[1]?N[1]=N[1].join(""):N[1]="");else return"";return N},R=function(N,O){if(N==="")return"";var G=ne.call(this),pe=this.options;if(N=H.call(this,N),N==="")return"";var se=null;if(N[0]&&(pe.style==="percent"?se=parseFloat(N[0])/100:se=parseFloat(N[0]+".1")),(N[0]==="-"||N[0]==="-00")&&!N[1]&&O&&O.inputType=="deleteContentBackward")return"";var X=new Intl.NumberFormat(this.locale,pe).format(se);if(X=X.split(G),pe.style==="percent"&&X[0].indexOf("%")!==-1&&(X[0]=X[0].replace("%",""),X[2]="%"),typeof X[1]<"u"){var Ce=X[1].replace(/[0-9]*/g,"");Ce&&(X[2]=Ce)}return N[1]!==void 0?X[1]=G+N[1]:X[1]="",X.join("")},F=function(N,O){var G=he.call(N);if(G){var pe=R.call(this,G,O),se=pe.length-G.length,X=le.call(N)+se;he.call(N,pe,X,!0)}},q=function(N){var O=H.call(this,N);return O?(O[0]==="-"&&(O[0]="-0"),parseFloat(O.join("."))):null},le=function(N,O){if(N===void 0)if(this.tagName=="DIV"){var G=0,pe=window.getSelection();if(pe&&pe.rangeCount!==0){var se=pe.getRangeAt(0),X=se.cloneRange();X.selectNodeContents(this),X.setEnd(se.endContainer,se.endOffset),G=X.toString().length}return G}else return this.selectionStart;else{var Ce=he.call(this);if(O){for(var X=null,Ne=0;Ne<Ce.length;Ne++)(Ce[Ne].match(/[\-0-9]/g)||Ce[Ne]==="."||Ce[Ne]===",")&&(X=Ne);X===null&&(X=Ce.indexOf(" ")),N>=X&&(N=X+1)}if(N>Ce.length&&(N=Ce.length),N)if(this.tagName=="DIV"){var pe=window.getSelection(),se=document.createRange();this.childNodes[0]&&(se.setStart(this.childNodes[0],N),pe.removeAllRanges(),pe.addRange(se))}else this.selectionStart=N,this.selectionEnd=N}},he=function(N,O,G){if(this.tagName=="DIV")if(N===void 0){var N=this.innerText;return this.value&&this.value.length>N.length&&(N=this.value),N}else this.innerText!==N&&(this.innerText=N,O&&le.call(this,O,G));else{if(N===void 0)return this.value;this.value!==N&&(this.value=N,O&&le.call(this,O,G))}},ue=k.weekdays,xe=k.weekdaysShort,Se=k.months,De=k.monthsShort,Oe={YEAR:function(N,O){var G=""+new Date().getFullYear();if(typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<=10&&this.values[this.index].length<O&&(this.values[this.index]+=N),this.values[this.index].length==O){if(O==2)var G=G.substr(0,2)+this.values[this.index];else if(O==3)var G=G.substr(0,1)+this.values[this.index];else if(O==4)var G=this.values[this.index];this.date[0]=G,this.index++}},YYYY:function(N){Oe.YEAR.call(this,N,4)},YYY:function(N){Oe.YEAR.call(this,N,3)},YY:function(N){Oe.YEAR.call(this,N,2)},FIND:function(N,O){if(s(this.values[this.index])&&(this.values[this.index]=""),this.event&&this.event.inputType&&this.event.inputType.indexOf("delete")>-1){this.values[this.index]+=N;return}for(var G=0,pe=0,se=(this.values[this.index]+N).toLowerCase(),X=0;X<O.length;X++)O[X].toLowerCase().indexOf(se)==0&&(G=X,pe++);if(pe>1)this.values[this.index]+=N;else if(pe==1){var Ce=O[G].length-this.values[this.index].length-1;return this.position+=Ce,this.values[this.index]=O[G],this.index++,G}},MMM:function(N){var O=Oe.FIND.call(this,N,De);O!==void 0&&(this.date[1]=O+1)},MON:function(N){Oe.MMM.call(this,N)},MMMM:function(N){var O=Oe.FIND.call(this,N,Se);O!==void 0&&(this.date[1]=O+1)},MONTH:function(N){Oe.MMMM.call(this,N)},MMMMM:function(N){s(this.values[this.index])&&(this.values[this.index]="");for(var O=0,G=0,pe=(this.values[this.index]+N).toLowerCase(),se=0;se<Se.length;se++)if(Se[se][0].toLowerCase().indexOf(pe)==0){this.values[this.index]=Se[se][0],this.date[1]=se+1,this.index++;break}},MM:function(N){s(this.values[this.index])?parseInt(N)>1&&parseInt(N)<10?(this.date[1]=this.values[this.index]="0"+N,this.index++):parseInt(N)<2&&(this.values[this.index]=N):this.values[this.index]==1&&parseInt(N)<3?(this.date[1]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[1]=this.values[this.index]+=N,this.index++)},M:function(N){var O=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,N>1&&(this.date[1]=this.values[this.index],this.index++);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[1]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[1]=this.values[this.index]+=N,this.index++;else var O=!0;else var O=!0;if(O==!0){var G=parseInt(this.values[this.index]);G>0&&G<12&&(this.date[1]=this.values[this.index],this.index++,this.position--)}},D:function(N){var O=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,parseInt(N)>3&&(this.date[2]=this.values[this.index],this.index++);else if(this.values[this.index]==3&&parseInt(N)<2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==1||this.values[this.index]==2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[2]=this.values[this.index]+=N,this.index++;else var O=!0;else var O=!0;if(O==!0){var G=parseInt(this.values[this.index]);G>0&&G<32&&(this.date[2]=this.values[this.index],this.index++,this.position--)}},DD:function(N){s(this.values[this.index])?parseInt(N)>3&&parseInt(N)<10?(this.date[2]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):this.values[this.index]==3&&parseInt(N)<2?(this.date[2]=this.values[this.index]+=N,this.index++):(this.values[this.index]==1||this.values[this.index]==2)&&parseInt(N)<10?(this.date[2]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[2]=this.values[this.index]+=N,this.index++)},DDD:function(N){Oe.FIND.call(this,N,xe)},DY:function(N){Oe.DDD.call(this,N)},DDDD:function(N){Oe.FIND.call(this,N,ue)},DAY:function(N){Oe.DDDD.call(this,N)},HH12:function(N,O){var G=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))parseInt(N)>1&&parseInt(N)<10?(O&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<1&&parseInt(N)<10)this.date[3]=this.values[this.index]+=N,this.index++;else var G=!0;else var G=!0;if(G==!0){var pe=parseInt(this.values[this.index]);pe>=0&&pe<=12&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH24:function(N,O){var G=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(this.values[this.index]==null||this.values[this.index]=="")parseInt(N)>2&&parseInt(N)<10?(O&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==2&&parseInt(N)<4)!O&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<2&&parseInt(N)<10)!O&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else var G=!0;else var G=!0;if(G==!0){var pe=parseInt(this.values[this.index]);pe>=0&&pe<24&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH:function(N){Oe.HH24.call(this,N,1)},H:function(N){Oe.HH24.call(this,N,0)},"\\[H\\]":function(N){this.values[this.index]==null&&(this.values[this.index]=""),N.match(/[0-9]/g)?this.date[3]=this.values[this.index]+=N:this.values[this.index].match(/[0-9]/g)&&(this.date[3]=this.values[this.index],this.index++,this.position--)},N60:function(N,O){this.values[this.index]==null||this.values[this.index]==""?parseInt(N)>5&&parseInt(N)<10?(this.date[O]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):parseInt(N)<10&&(this.date[O]=this.values[this.index]+=N,this.index++)},MI:function(N){Oe.N60.call(this,N,4)},SS:function(N){Oe.N60.call(this,N,5)},"AM/PM":function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),this.values[this.index]===""?N.match(/a/i)&&this.date[3]<13?this.values[this.index]+="A":N.match(/p/i)&&(this.values[this.index]+="P"):(this.values[this.index]==="A"||this.values[this.index]==="P")&&(this.values[this.index]+="M",this.index++)},WD:function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<7&&(this.values[this.index]=N),this.values[this.index].length==1&&this.index++},"0{1}(.{1}0+)?":function(N){var O=ne.call(this),G=!1;s(this.values[this.index])?this.values[this.index]="":this.values[this.index]=="-"&&(G=!0);var pe=H.call(this,this.values[this.index],O);pe&&(this.values[this.index]=pe.join(O)),parseInt(N)>=0&&parseInt(N)<10?(this.values[this.index]=="0"&&N>0?this.values[this.index]="":this.values[this.index]=="-0"&&N>0&&(this.values[this.index]="-"),(this.values[this.index]!="0"&&this.values[this.index]!="-0"||N==O)&&(this.values[this.index]+=N)):O&&N==O?this.values[this.index].indexOf(O)==-1&&(this.values[this.index]||(this.values[this.index]="0"),this.values[this.index]+=N):N=="-"&&(G=!0),G===!0&&this.values[this.index][0]!=="-"&&(this.values[this.index]="-"+this.values[this.index])},"0{1}(.{1}0+)?E{1}\\+0+":function(N){Oe["0{1}(.{1}0+)?"].call(this,N)},"0{1}(.{1}0+)?%":function(N){Oe["0{1}(.{1}0+)?"].call(this,N),this.values[this.index].match(/[\-0-9]/g)?this.values[this.index]&&this.values[this.index].indexOf("%")==-1&&(this.values[this.index]+="%"):this.values[this.index]=""},"#(.{1})##0?(.{1}0+)?( ?;(.*)?)?":function(N){Oe["0{1}(.{1}0+)?"].call(this,N);var O=ne.call(this),G=this.tokens[this.index].substr(1,1),pe=this.values[this.index][0]==="-",se=H.call(this,this.values[this.index],O);if(se!==""){var X=se[0].match(/[0-9]/g);if(X){X=X.join("");for(var Ce=[],Ne=0,Q=X.length-1;Q>=0;Q--)Ce.push(X[Q]),Ne++,Ne%3||Ce.push(G);Ce=Ce.reverse(),se[0]=Ce.join(""),se[0].substr(0,1)==G&&(se[0]=se[0].substr(1))}else se[0]="";this.values[this.index]=se.join(O),pe&&(this.values[this.index]="-"+this.values[this.index])}},0:function(N){N.match(/[0-9]/g)&&(this.values[this.index]=N,this.index++)},"[0-9a-zA-Z$]+":function(N){s(this.values[this.index])&&(this.values[this.index]="");var O=this.tokens[this.index],G=this.values[this.index],pe=G.length;O[pe]==N?(this.values[this.index]+=N,this.values[this.index]==O&&this.index++):(this.values[this.index]=O,this.index++,N.match(/[\-0-9]/g)&&this.position--)},A:function(N){N.match(/[a-zA-Z]/gi)&&(this.values[this.index]=N,this.index++)},".":function(N){Oe["[0-9a-zA-Z$]+"].call(this,N)},"@":function(N){s(this.values[this.index])&&(this.values[this.index]=""),this.values[this.index]+=N}},Xe=function(N){if(this.type=="general")var O=[].concat(M.general);else var O=[].concat(M.currency,M.datetime,M.percentage,M.scientific,M.numeric,M.text,M.general);var G=new RegExp(O.join("|"),"gi");return N.match(G)},We=function(N){if(this.type)if(this.type=="text")var O=["text"];else if(this.type=="general")var O=["general"];else if(this.type=="datetime")var O=["numeric","datetime","general"];else var O=["currency","percentage","scientific","numeric","general"];else var O=Object.keys(M);for(var G=0;G<O.length;G++)for(var pe=O[G],se=0;se<M[pe].length;se++){var X=new RegExp(M[pe][se],"gi"),Ce=N.match(X);if(Ce)return{type:pe,method:M[pe][se]}}},be=function(N){for(var O=[],G=0;G<N.length;G++){var pe=We.call(this,N[G]);pe?O.push(pe.method):O.push(null)}for(var G=0;G<O.length;G++)O[G]=="MM"&&(O[G-1]&&O[G-1].indexOf("H")>=0||O[G-2]&&O[G-2].indexOf("H")>=0||O[G+1]&&O[G+1].indexOf("S")>=0||O[G+2]&&O[G+2].indexOf("S")>=0)&&(O[G]="MI");return O},de=function(N){var O=We.call(this,N);if(O)var G=O.type;if(G){for(var pe=0,se=Xe.call(this,N),X=0;X<se.length;X++)O=We.call(this,se[X]),O&&te(O.type)&&pe++;pe>1&&(G="general")}return G},je=function(){typeof Oe[this.methods[this.index]]=="function"?(Oe[this.methods[this.index]].call(this,this.value[this.position]),this.position++):(this.values[this.index]=this.tokens[this.index],this.index++)},W=function(N){return(""+ +N).replace(/(-?)(\d*)\.?(\d*)e([+-]\d+)/,function(O,G,pe,se,X){return X<0?G+"0."+Array(1-X-pe.length).join(0)+pe+se:G+pe+se+Array(X-se.length+1).join(0)})},K=function(N,O,G){var pe=null,se=null,X={input:null,value:null,options:{},values:[],index:0,position:0,date:[0,0,0,0,0,0],number:0};if(typeof N=="object"){if(X.input=N.target,X.value=he.call(N.target),X.caret=le.call(N.target),(se=N.target.getAttribute("data-mask"))&&(X.mask=se),(se=N.target.getAttribute("data-type"))&&(X.type=se),N.target.mask?(N.target.mask.options&&(X.options=N.target.mask.options),N.target.mask.locale&&(X.locale=N.target.mask.locale)):(se=N.target.getAttribute("data-locale"))&&(X.locale=se,X.mask&&(X.options.style=X.mask)),N.target.attributes&&N.target.attributes.length)for(var Ce=0;Ce<N.target.attributes.length;Ce++){var Ne=N.target.attributes[Ce].name,Q=N.target.attributes[Ce].value;Ne.substr(0,4)=="data"&&(X.options[Ne.substr(5)]=Q)}}else{if(typeof O=="string")X.mask=O;else for(var Ne=Object.keys(O),Ce=0;Ce<Ne.length;Ce++)X[Ne[Ce]]=O[Ne[Ce]];typeof N=="number"&&(ne.call(X,X.mask),N=(""+N).replace(".",X.options.decimal)),X.value=N,X.input&&(he.call(X.input,N),l.focus(X.input),X.caret=le.call(X.input))}if(!z(X.value)&&(X.mask||X.locale)){if(X.mask){if(X.mask=X.mask.replace(new RegExp(/\[h]/),"|h|"),X.mask=X.mask.replace(new RegExp(/\[.*?\]/),""),X.mask=X.mask.replace(new RegExp(/\|h\|/),"[h]"),X.mask.indexOf(";")!==-1){var se=X.mask.split(";");X.mask=se[0]}if(X.mask.indexOf("##")!==-1){var ce=X.mask.split(";");ce[0]&&(typeof N=="object"&&(ce[0]=ce[0].replace(new RegExp(/_\)/g),""),ce[0]=ce[0].replace(new RegExp(/_\(/g),"")),ce[0]=ce[0].replace("*","	"),ce[0]=ce[0].replace(new RegExp(/_-/g),""),ce[0]=ce[0].replace(new RegExp(/_/g),""),ce[0]=ce[0].replace(new RegExp(/"/g),""),ce[0]=ce[0].replace("##0.###","##0.000"),ce[0]=ce[0].replace("##0.##","##0.00"),ce[0]=ce[0].replace("##0.#","##0.0"),ce[0]=ce[0].replace("##0,###","##0,000"),ce[0]=ce[0].replace("##0,##","##0,00"),ce[0]=ce[0].replace("##0,#","##0,0")),X.mask=ce[0]}if(X.mask.indexOf("\\")!==-1){var ce=X.mask.split(";");ce[0]=ce[0].replace(new RegExp(/\\/g),""),X.mask=ce[0]}X.type||(X.type=de.call(X,X.mask)),X.tokens=Xe.call(X,X.mask)}if(typeof N!="object"||!N.inputType||!N.inputType.indexOf("insert")||!N.inputType.indexOf("delete"))if(X.locale)if(X.input)F.call(X,X.input,N);else var we=R.call(X,X.value);else{for(X.methods=be.call(X,X.tokens),X.event=N;X.position<X.value.length&&typeof X.tokens[X.index]<"u";)je.call(X);var we=X.values.join("");if(te(X.type)&&we!==""){for(;typeof X.tokens[X.index]<"u";){var se=We.call(X,X.tokens[X.index]);se&&se.type=="general"&&(X.values[X.index]=X.tokens[X.index]),X.index++}var Ie=!0}else var Ie=!1;if(we=X.values.join(""),X.input){if(se=we.length-X.value.length,se>0)var Je=X.caret+se;else var Je=X.caret;he.call(X.input,we,Je,Ie)}}if(X.input){var qe=null;if(te(X.type)){let Pe=he.call(X.input);X.number=q.call(X,Pe),X.type=="percentage"&&(""+Pe).indexOf("%")!==-1?qe=K.adjustPrecision(X.number/100):qe=X.number}else X.type=="datetime"&&(qe=D.call(X),X.date[0]&&X.date[1]&&X.date[2]&&X.input.setAttribute("data-completed",!0));qe&&X.input.setAttribute("data-value",qe)}if(we!==void 0)return G?X:we}};return K.adjustPrecision=function(N){if(typeof N=="number"&&!Number.isInteger(N)){let O=N.toString().split(".");if(O[1]&&O[1].length>10){let G=0,pe=O[1][O[1].length-2];if(pe==0||pe==9){for(let se=O[1].length-2;se>0;se--)if(G>=0&&O[1][se]==pe){if(G++,G>6)break}else{G=0;break}if(G)return parseFloat(parseFloat(N).toFixed(O[1].length-1))}}}return N},K.getType=de,K.prepare=function(N,O){return O||(O={}),Xe.call(O,N)},K.apply=function(N){var O=he.call(N.target);N.key.length==1&&(O+=N.key),he.call(N.target,K(O,N.target.getAttribute("data-mask")))},K.run=function(N,O,G){return K(N,{mask:O,decimal:G})},K.extract=function(N,O,G){if(s(N)||typeof O!="object")return N;if(O=Object.assign({},O),O.options||(O.options={}),!O.mask&&O.format&&(O.mask=O.format),O.mask){if(O.mask.indexOf(";")!==-1){var pe=O.mask.split(";");O.mask=pe[0]}O.mask=O.mask.replace(new RegExp(/\[h]/),"|h|"),O.mask=O.mask.replace(new RegExp(/\[.*?\]/),""),O.mask=O.mask.replace(new RegExp(/\|h\|/),"[h]")}ne.call(O,O.mask);var se=null,X=null;if(O.type=="percent"||O.options.style=="percent"?se="percentage":O.mask&&(se=de.call(O,O.mask)),se==="text"){var Ce={};X=N}else if(se==="general"){var Ce=K(N,O,!0);X=N}else if(se==="datetime"){N instanceof Date&&(N=K.getDateString(N,O.mask));var Ce=K(N,O,!0);l.isNumeric(N)?X=N:X=h.call(Ce)}else if(se==="scientific"){X=N,typeof N=="string"&&(X=Number(X));var Ce=O}else{X=q.call(O,N),se==="percentage"&&(""+N).indexOf("%")!==-1&&(X/=100);var Ce=O}return Ce.value=X,!Ce.type&&se&&(Ce.type=se),G?Ce:X},K.render=function(N,O,G,pe){if(s(N)||typeof O!="object")return N;if(O=Object.assign({},O),O.options||(O.options={}),!O.mask&&O.format&&(O.mask=O.format),O.mask){if(O.mask.indexOf(";")!==-1){var se=O.mask.split(";");G||(se[0]=se[0].replace(new RegExp(/_\)/g),""),se[0]=se[0].replace(new RegExp(/_\(/g),"")),O.mask=se[0]}O.mask=O.mask.replace(new RegExp(/\[h]/),"|h|"),O.mask=O.mask.replace(new RegExp(/\[.*?\]/),""),O.mask=O.mask.replace(new RegExp(/\|h\|/),"[h]")}var X=null;O.type=="percent"||O.options.style=="percent"?X="percentage":O.mask?X=de.call(O,O.mask):N instanceof Date&&(X="datetime");var Ce=!1;if(X=="datetime"||O.type=="calendar"){var se=K.getDateString(N,O.mask);se&&(N=se),O.mask&&G&&(Ce=!0)}else if(X==="text")typeof N=="number"&&(N=N.toString());else if(typeof N=="string"&&n.isNumeric(N)&&(N=Number(N)),X==="percentage"&&(N=K.adjustPrecision(N*100)),typeof N=="number"){var se=null;if(O.mask&&G){var Ne=ne.call(O,O.mask);if(X==="scientific")if(O.mask.indexOf(Ne)!==-1){let Pe=O.mask.split("E");Pe=Pe[0].split(Ne),Pe=""+Pe[1].match(/[0-9]+/g),Pe=Pe.length,se=N.toExponential(Pe)}else se=N.toExponential(0);else{if(O.mask.indexOf(Ne)!==-1){Ne=O.mask.split(Ne),Ne=""+Ne[1].match(/[0-9]+/g),Ne=Ne.length,se=N.toFixed(Ne);let Pe=N.toString().split("."),lt=Pe[1];lt&&lt.length>Ne&&lt[lt.length-1]==="5"&&(se=parseFloat(Pe[0]+"."+lt+"1").toFixed(Ne))}else se=N.toFixed(0);(""+se).indexOf("e")!==-1&&(se=W(se))}}else if(O.locale&&G){var Ne=(""+N).split(".");if(O.options){typeof Ne[1]>"u"&&(Ne[1]="");var ce=Ne[1].length;if(O.options.minimumFractionDigits>ce)for(var Q=0;Q<O.options.minimumFractionDigits-ce;Q++)Ne[1]+="0"}Ne[1].length?se=Ne.join("."):se=Ne[0];var ce=Ne[1].length;O.options&&O.options.maximumFractionDigits<ce&&(se=parseFloat(se).toFixed(O.options.maximumFractionDigits))}else se=W(N);se!==null&&(N=se,ne.call(O,O.mask),O.options.decimal&&(N=N.replace(".",O.options.decimal)))}else O.mask&&G&&(Ce=!0);if(Ce){var we=O.mask.length-N.length;if(we>0)for(var Q=0;Q<we;Q++)N+=" "}if(X==="scientific")if(!G)N=W(N);else return N;if(X==="numeric"&&pe===!1&&typeof N=="string")return N;if(N=K(N,O),G&&X==="numeric"){var Ie=O.mask.match(new RegExp(/^[0]+$/gm));if(Ie&&Ie.length===1){var Je=Ie[0].length;if(Je>3)for(N=""+N;N.length<Je;)N="0"+N}}return N},K.set=function(N,O){if(O){N.setAttribute("data-mask",O);var G=new Event("input",{bubbles:!0,cancelable:!0});N.dispatchEvent(G)}},K.extractDateFromString=function(N,O){var G=K(N,{mask:O},!0);if(N>0&&Number(N)==N&&(G.values.join("")!==G.value||G.type=="numeric")){var pe=new Date(Math.round((N-25569)*86400*1e3));return pe.getFullYear()+"-"+l.two(pe.getMonth())+"-"+l.two(pe.getDate())+" 00:00:00"}var se=!1;return G.values&&G.values.length===G.tokens.length&&G.values[G.values.length-1].length>=G.tokens[G.tokens.length-1].length&&(se=!0),G.date[0]&&G.date[1]&&(G.date[2]||se)?(G.date[2]||(G.date[2]=1),G.date[0]+"-"+l.two(G.date[1])+"-"+l.two(G.date[2])+" "+l.two(G.date[3])+":"+l.two(G.date[4])+":"+l.two(G.date[5])):""},K.getDateString=function(N,O){if(!O)var O={};if(O&&typeof O=="object"){if(O.format)var G=O.format;else if(O.mask)var G=O.mask}else var G=O;if(G||(G="YYYY-MM-DD"),G.indexOf("[h]")>=0){var pe=0;if(N&&l.isNumeric(N)&&(pe=parseFloat(24*Number(N)),G.indexOf("mm")>=0)){var se=(""+pe).split(".");if(se[1]){var X=60*parseFloat("0."+se[1]);X=parseFloat(X.toFixed(2))}else var X=0;pe=parseInt(se[0])+":"+l.two(X)}return pe}N instanceof Date?N=k.now(N):N&&l.isNumeric(N)&&(N=k.numToDate(N));for(var Ce=["DAY","WD","DDDD","DDD","DD","D","Q","HH24","HH12","HH","H","AM/PM","MI","SS","MS","YYYY","YYY","YY","Y","MONTH","MON","MMMMM","MMMM","MMM","MM","M","."],Ne=new RegExp(Ce.join("|"),"gi"),Q=G.match(Ne),ce=0;ce<Q.length;ce++)Q[ce].toUpperCase()=="MM"&&(Q[ce-1]&&Q[ce-1].toUpperCase().indexOf("H")>=0||Q[ce-2]&&Q[ce-2].toUpperCase().indexOf("H")>=0||Q[ce+1]&&Q[ce+1].toUpperCase().indexOf("S")>=0||Q[ce+2]&&Q[ce+2].toUpperCase().indexOf("S")>=0)&&(Q[ce]="mi");var we={tokens:Q};if(N){var X=""+N,Ie=X.indexOf("T")!==-1?"T":" ";X=X.split(Ie);var se=0,Je=0,qe=0;X[1]&&(se=X[1].split(":"),Je=se[1]?se[1]:0,qe=se[2]?se[2]:0,se=se[0]?se[0]:0),X=X[0].split("-");let mt=new Date(X[0],X[1],0).getDate();if(X[0]&&X[1]&&X[2]&&X[0]>0&&X[1]>0&&X[1]<13&&X[2]>0&&X[2]<=mt){we.data=[X[0],X[1],X[2],se,Je,qe],we.value=[];for(var Pe=new Date(we.data[0],we.data[1]-1,we.data[2],we.data[3],we.data[4],we.data[5]),lt=function(bt){var vt=this.tokens[bt],it=vt.toUpperCase(),Qe=null;it==="YYYY"?Qe=this.data[0]:it==="YYY"?Qe=this.data[0].substring(1,4):it==="YY"?Qe=this.data[0].substring(2,4):it==="Y"?Qe=this.data[0].substring(3,4):vt==="MON"?Qe=k.months[Pe.getMonth()].substr(0,3).toUpperCase():vt==="mon"?Qe=k.months[Pe.getMonth()].substr(0,3).toLowerCase():vt==="MONTH"?Qe=k.months[Pe.getMonth()].toUpperCase():vt==="month"?Qe=k.months[Pe.getMonth()].toLowerCase():it==="MMMMM"?Qe=k.months[Pe.getMonth()].substr(0,1):it==="MMMM"||vt==="Month"?Qe=k.months[Pe.getMonth()]:it==="MMM"||vt=="Mon"?Qe=k.months[Pe.getMonth()].substr(0,3):it==="MM"?Qe=l.two(this.data[1]):it==="M"?Qe=Pe.getMonth()+1:vt==="DAY"?Qe=k.weekdays[Pe.getDay()].toUpperCase():vt==="day"?Qe=k.weekdays[Pe.getDay()].toLowerCase():it==="DDDD"||vt=="Day"?Qe=k.weekdays[Pe.getDay()]:it==="DDD"?Qe=k.weekdays[Pe.getDay()].substr(0,3):it==="DD"?Qe=l.two(this.data[2]):it==="D"?Qe=parseInt(this.data[2]):it==="Q"?Qe=Math.floor((Pe.getMonth()+3)/3):it==="HH24"||it==="HH"?(Qe=this.data[3],Qe>12&&this.tokens.indexOf("am/pm")!==-1&&(Qe-=12),Qe=l.two(Qe)):it==="HH12"?this.data[3]>12?Qe=l.two(this.data[3]-12):Qe=l.two(this.data[3]):it==="H"?(Qe=this.data[3],Qe>12&&this.tokens.indexOf("am/pm")!==-1&&(Qe-=12,Qe=l.two(Qe))):it==="MI"?Qe=l.two(this.data[4]):it==="SS"?Qe=l.two(this.data[5]):it==="MS"?Qe=Pe.getMilliseconds():it==="AM/PM"?this.data[3]>=12?Qe="PM":Qe="AM":it==="WD"&&(Qe=k.weekdays[Pe.getDay()]),Qe===null?this.value[bt]=this.tokens[bt]:this.value[bt]=Qe},ce=0;ce<we.tokens.length;ce++)lt.call(we,ce);N=we.value.join("")}else N=""}return N},K}var Y=B();function P(){var M=(function(D,h){if(D.calendar)return D.calendar.setOptions(h,!0);var s={type:"calendar"};s.options={},s.date=null,s.setOptions=function(W,K){var N={type:"default",validRange:null,startingDay:null,format:"DD/MM/YYYY",readonly:!0,today:!1,time:!1,resetButton:!0,placeholder:"",months:k.monthsShort,monthsFull:k.months,weekdays:k.weekdays,textDone:o.translate("Done"),textReset:o.translate("Reset"),textUpdate:o.translate("Update"),value:null,fullscreen:!1,opened:!1,onopen:null,onclose:null,onchange:null,onupdate:null,mode:null,position:null,dataType:null,controls:!0,autoSelect:!0};for(var O in N)W&&W.hasOwnProperty(O)?s.options[O]=W[O]:(typeof s.options[O]>"u"||K===!0)&&(s.options[O]=N[O]);if(s.options.resetButton==!1?R.style.display="none":R.style.display="",s.options.readonly?D.setAttribute("readonly","readonly"):D.removeAttribute("readonly"),s.options.placeholder?D.setAttribute("placeholder",s.options.placeholder):D.removeAttribute("placeholder"),l.isNumeric(s.options.value)&&s.options.value>0&&(s.options.value=M.numToDate(s.options.value),s.options.dataType="numeric"),R.innerHTML=s.options.textReset,F.innerHTML=s.options.textDone,We.innerHTML=s.options.textUpdate,s.options.format&&D.setAttribute("data-mask",s.options.format.toLowerCase()),!s.options.value&&s.options.today)var G=M.now();else var G=s.options.value;return G&&(s.options.value=null,s.setValue(G)),s},s.open=function(W){if(!H.classList.contains("jcalendar-focus")&&!H.classList.contains("jcalendar-inline")){if(M.current=s,A(s,!0),s.getDays(),s.options.type=="year-month-picker"&&s.getMonths(),s.options.time&&(be.value=s.date[3],de.value=s.date[4]),H.classList.add("jcalendar-focus"),l.getWindowWidth()<800||s.options.fullscreen)H.classList.add("jcalendar-fullsize"),I.slideBottom(le,1);else{H.classList.remove("jcalendar-fullsize");var K=D.getBoundingClientRect(),N=le.getBoundingClientRect();if(s.options.position)q.style.position="fixed",window.innerHeight<K.bottom+N.height?q.style.top=K.top-(N.height+2)+"px":q.style.top=K.top+K.height+2+"px",q.style.left=K.left+"px";else{if(window.innerHeight<K.bottom+N.height){var O=-1*(K.height+N.height+2);O+K.top<0&&(O=-1*(K.top+K.height)),q.style.top=O+"px"}else q.style.top="2px";if(window.innerWidth<K.left+N.width){var O=window.innerWidth-(K.left+N.width+20);q.style.left=O+"px"}else q.style.left="0px"}}typeof s.options.onopen=="function"&&s.options.onopen(D)}},s.close=function(W,K){if(s.options.autoSelect!==!0&&typeof K>"u"&&(K=!1),H.classList.contains("jcalendar-focus")){if(K!==!1){var N=H.querySelector(".jcalendar-selected");if(typeof K=="string")var O=K;else if(!N||N.classList.contains("jcalendar-disabled"))var O=s.options.value;else var O=s.getValue();s.setValue(O)}else{let G=s.options.value||"";s.options.value=null,s.setValue(G)}!W&&typeof s.options.onclose=="function"&&s.options.onclose(D),H.classList.remove("jcalendar-focus"),A(s,!1),M.current=null}return s.options.value},s.prev=function(){s.options.mode=="years"?(s.date[0]=s.date[0]-12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])-1,s.getMonths()):(s.date[1]<2?(s.date[0]=s.date[0]-1,s.date[1]=12):s.date[1]=s.date[1]-1,s.getDays())},s.next=function(){s.options.mode=="years"?(s.date[0]=parseInt(s.date[0])+12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])+1,s.getMonths()):(s.date[1]>11?(s.date[0]=parseInt(s.date[0])+1,s.date[1]=1):s.date[1]=parseInt(s.date[1])+1,s.getDays())},s.setToday=function(){var W=new Date().toISOString().substr(0,10);return s.setValue(W),W},s.setValue=function(W){W||(W=""+W);var K=W,N=s.options.value;if(N!=K){if(K){var O=s.setLabel(K,s.options),pe=K.split(" ");pe[1]||(pe[1]="00:00:00");var G=pe[1].split(":"),pe=pe[0].split("-"),se=parseInt(pe[0]),X=parseInt(pe[1]),Ce=parseInt(pe[2]),Ne=parseInt(G[0]),Q=parseInt(G[1]);s.date=[se,X,Ce,Ne,Q,0];var W=s.setLabel(K,s.options),ce=M.now(new Date(se,X-1,Ce),!0);if(s.options.validRange){if(!s.options.validRange[0]||ce>=s.options.validRange[0])var we=!0;else var we=!1;if(!s.options.validRange[1]||ce<=s.options.validRange[1])var Ie=!0;else var Ie=!1;we&&Ie?(D.classList.remove("jcalendar_warning"),D.title=""):(D.classList.add("jcalendar_warning"),D.title=o.translate("Date outside the valid range"))}else D.classList.remove("jcalendar_warning"),D.title=""}else{s.date=null;var W="";D.classList.remove("jcalendar_warning"),D.title=""}s.options.value=K,typeof s.options.onchange=="function"&&s.options.onchange(D,K,N),D.value!=W&&(D.value=W,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))}s.date&&(s.getDays(),s.options.type=="year-month-picker"&&s.getMonths())},s.getValue=function(){return s.date?s.options.time?l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(s.date[3])+":"+l.two(s.date[4])+":"+l.two(0):l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(0)+":"+l.two(0)+":"+l.two(0):""},s.update=function(W,K){if(!W.classList.contains("jcalendar-disabled")){var N=H.querySelector(".jcalendar-selected");N&&N.classList.remove("jcalendar-selected"),W.classList.add("jcalendar-selected"),W.classList.contains("jcalendar-set-month")?(s.date[1]=K,s.date[2]=1):s.date[2]=W.innerText,s.options.time?(s.date[3]=be.value,s.date[4]=de.value):s.close(null,!0)}ne()},s.reset=function(){s.setValue(""),s.date=null,s.close(!1,!1)},s.getDays=function(){s.options.mode="days";var Ce=new Date,W=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(Ce.getFullYear()),K=s.date&&l.isNumeric(s.date[1])?s.date[1]:parseInt(Ce.getMonth())+1,N=s.date&&l.isNumeric(s.date[2])?s.date[2]:parseInt(Ce.getDate()),O=s.date&&l.isNumeric(s.date[3])?s.date[3]:parseInt(Ce.getHours()),G=s.date&&l.isNumeric(s.date[4])?s.date[4]:parseInt(Ce.getMinutes());s.date=[W,K,N,O,G,0],he.innerHTML=W,ue.innerHTML=s.options.months[K-1];var pe=Ce.getMonth()==K-1&&Ce.getFullYear()==W,se=Ce.getDate(),Ce=new Date(W,K,0,0,0),X=Ce.getDate(),Ce=new Date(W,K-1,0,0,0),Ne=Ce.getDay()+1,Ie=s.options.startingDay||0;Ne=Ne-Ie,Se.innerHTML="";var Q=document.createElement("tr");Q.setAttribute("align","center"),Se.appendChild(Q);for(var ce=0;ce<7;ce++){var we=document.createElement("td");we.classList.add("jcalendar-weekday"),we.innerHTML=s.options.weekdays[Ie].substr(0,1),Q.appendChild(we),Ie++,Ie>6&&(Ie=0)}for(var Ie=0,Je=0,qe=0;qe<6;qe++){var Q=document.createElement("tr");Q.setAttribute("align","center"),Q.style.height="34px";for(var ce=0;ce<7;ce++){var we=document.createElement("td");if(we.classList.add("jcalendar-set-day"),Ie>=Ne&&Ie<Ne+X){Je++,we.innerHTML=Je,Je==N&&we.classList.add("jcalendar-selected"),pe&&se==Je&&(we.style.fontWeight="bold");var Pe=M.now(new Date(W,K-1,Je),!0);if(s.options.validRange){if(!s.options.validRange[0]||Pe>=s.options.validRange[0])var lt=!0;else var lt=!1;if(!s.options.validRange[1]||Pe<=s.options.validRange[1])var dt=!0;else var dt=!1;lt&&dt||we.classList.add("jcalendar-disabled")}}Q.appendChild(we),Ie++}Se.appendChild(Q)}s.options.time?Oe.style.display="":Oe.style.display="none",ne()},s.getMonths=function(){s.options.mode="months";var W=s.options.months,K=s.options.value,N=new Date,O=parseInt(N.getFullYear()),G=parseInt(N.getMonth())+1,pe=s.date&&l.isNumeric(s.date[0])?s.date[0]:O,se=s.date&&l.isNumeric(s.date[1])?s.date[1]:G;he.innerHTML=s.date[0],ue.innerHTML=W[se-1];var X=document.createElement("table");X.setAttribute("width","100%");for(var Ce=null,Ne=0;Ne<12;Ne++){if(!(Ne%4)){var Ce=document.createElement("tr");Ce.setAttribute("align","center"),X.appendChild(Ce)}var Q=document.createElement("td");if(Q.classList.add("jcalendar-set-month"),Q.setAttribute("data-value",Ne+1),Q.innerText=W[Ne],s.options.validRange){var ce=pe+"-"+l.two(Ne+1);if(!s.options.validRange[0]||ce>=s.options.validRange[0].substr(0,7))var we=!0;else var we=!1;if(!s.options.validRange[1]||ce<=s.options.validRange[1].substr(0,7))var Ie=!0;else var Ie=!1;we&&Ie||Q.classList.add("jcalendar-disabled")}Ne+1==se&&Q.classList.add("jcalendar-selected"),O==pe&&Ne+1==G&&(Q.style.fontWeight="bold"),Ce.appendChild(Q)}Se.innerHTML='<tr><td colspan="7"></td></tr>',Se.children[0].children[0].appendChild(X),ne()},s.getYears=function(){s.options.mode="years";for(var W=new Date,K=W.getFullYear(),N=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(W.getFullYear()),O=[],G=0;G<25;G++)O[G]=parseInt(s.date[0])+(G-12);var pe=document.createElement("table");pe.setAttribute("width","100%");for(var G=0;G<25;G++){if(!(G%5)){var se=document.createElement("tr");se.setAttribute("align","center"),pe.appendChild(se)}var X=document.createElement("td");X.classList.add("jcalendar-set-year"),X.innerText=O[G],N==O[G]&&X.classList.add("jcalendar-selected"),K==O[G]&&(X.style.fontWeight="bold"),se.appendChild(X)}Se.innerHTML='<tr><td colspan="7"></td></tr>',Se.firstChild.firstChild.appendChild(pe),ne()},s.setLabel=function(W,K){return M.getDateString(W,K)},s.fromFormatted=function(W,K){return M.extractDateFromString(W,K)};var z=function(W){var K=l.findElement(W.target,"jcalendar-container");if(K){var N=W.target.className;if(N=="jcalendar-prev")s.prev();else if(N=="jcalendar-next")s.next();else if(N=="jcalendar-month")s.getMonths();else if(N=="jcalendar-year")s.getYears();else if(N=="jcalendar-set-year")s.date[0]=W.target.innerText,s.options.type=="year-month-picker"?s.getMonths():s.getDays();else if(W.target.classList.contains("jcalendar-set-month")){var O=parseInt(W.target.getAttribute("data-value"));s.options.type=="year-month-picker"?s.update(W.target,O):(s.date[1]=O,s.getDays())}else N=="jcalendar-confirm"||N=="jcalendar-update"||N=="jcalendar-close"?s.close(null,!0):N=="jcalendar-backdrop"?s.close(!1,!1):N=="jcalendar-reset"?s.reset():W.target.classList.contains("jcalendar-set-day")&&W.target.innerText&&s.update(W.target)}else s.close(!1,!1)},te=function(W){if(W.target.value&&W.target.value.length>3){var K=M.extractDateFromString(W.target.value,s.options.format);K&&s.setValue(K)}},ne=function(){var W=H.querySelector(".jcalendar-selected");W&&W.classList.contains("jcalendar-disabled")?(We.setAttribute("disabled","disabled"),be.setAttribute("disabled","disabled"),de.setAttribute("disabled","disabled")):(We.removeAttribute("disabled"),be.removeAttribute("disabled"),de.removeAttribute("disabled")),typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())},H=null,R=null,F=null,q=null,le=null,he=null,ue=null,xe=null,Se=null,De=null,Oe=null,Xe=null,We=null,be=null,de=null,je=function(){D.tagName=="INPUT"&&D.value&&(h.value=D.value),R=document.createElement("div"),R.className="jcalendar-reset",F=document.createElement("div"),F.className="jcalendar-confirm",De=document.createElement("div"),De.className="jcalendar-controls",De.style.borderBottom="1px solid #ddd",De.appendChild(R),De.appendChild(F),q=document.createElement("div"),q.className="jcalendar-container",le=document.createElement("div"),le.className="jcalendar-content",q.appendChild(le),D.tagName=="DIV"?(H=D,H.classList.add("jcalendar-inline")):(le.appendChild(De),H=document.createElement("div"),H.className="jcalendar"),H.classList.add("jcalendar-container"),H.appendChild(q);var W=document.createElement("div");W.className="jcalendar-table",le.appendChild(W);var K=document.createElement("td");K.setAttribute("colspan","2"),K.className="jcalendar-prev",he=document.createElement("span"),he.className="jcalendar-year",ue=document.createElement("span"),ue.className="jcalendar-month";var N=document.createElement("td");N.className="jcalendar-header",N.setAttribute("colspan","3"),N.appendChild(ue),N.appendChild(he);var O=document.createElement("td");O.setAttribute("colspan","2"),O.className="jcalendar-next";var G=document.createElement("thead"),pe=document.createElement("tr");pe.appendChild(K),pe.appendChild(N),pe.appendChild(O),G.appendChild(pe),xe=document.createElement("table"),Se=document.createElement("tbody"),xe.setAttribute("cellpadding","0"),xe.setAttribute("cellspacing","0"),xe.appendChild(G),xe.appendChild(Se),W.appendChild(xe),be=document.createElement("select"),be.className="jcalendar-select",be.onchange=function(){s.date[3]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var se=0;se<24;se++){var X=document.createElement("option");X.value=se,X.innerHTML=l.two(se),be.appendChild(X)}de=document.createElement("select"),de.className="jcalendar-select",de.onchange=function(){s.date[4]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var se=0;se<60;se++){var X=document.createElement("option");X.value=se,X.innerHTML=l.two(se),de.appendChild(X)}var Ce=document.createElement("div");Ce.className="jcalendar-controls",Oe=document.createElement("div"),Oe.className="jcalendar-time",Oe.style.maxWidth="140px",Oe.appendChild(be),Oe.appendChild(de),We=document.createElement("button"),We.setAttribute("type","button"),We.className="jcalendar-update",Xe=document.createElement("div"),Xe.style.flexGrow="10",Xe.appendChild(We),Ce.appendChild(Oe),D.tagName=="INPUT"&&Ce.appendChild(Xe),le.appendChild(Ce);var Ne=document.createElement("div");Ne.className="jcalendar-backdrop",H.appendChild(Ne),D.addEventListener("keyup",te),H.addEventListener("swipeleft",function(Q){I.slideLeft(xe,0,function(){s.next(),I.slideRight(xe,1)}),Q.preventDefault(),Q.stopPropagation()}),H.addEventListener("swiperight",function(Q){I.slideRight(xe,0,function(){s.prev(),I.slideLeft(xe,1)}),Q.preventDefault(),Q.stopPropagation()}),"ontouchend"in document.documentElement?(H.addEventListener("touchend",z),D.addEventListener("touchend",s.open)):(H.addEventListener("mouseup",z),D.addEventListener("mouseup",s.open)),M.hasEvents||(M.hasEvents=!0,document.addEventListener("keydown",M.keydown)),s.setOptions(h),D.tagName=="INPUT"?(D.parentNode.insertBefore(H,D.nextSibling),D.setAttribute("autocomplete","off"),D.classList.add("jcalendar-input"),D.value=s.setLabel(s.getValue(),s.options)):(s.getDays(),s.options.time&&(be.value=s.date[3],de.value=s.date[4])),s.options.opened==!0&&s.open(),s.options.controls==!1&&q.classList.add("jcalendar-hide-controls"),D.change=s.setValue,D.val=function(Q){if(Q===void 0)return s.getValue();s.setValue(Q)},D.calendar=H.calendar=s};return je(),s});return M.keydown=function(D){var h=null;(h=M.current)&&(D.which==13?h.close(!1,!0):D.which==27&&h.close(!1,!1))},M.prettify=function(D,h){if(!h)var h={justNow:"Just now",xMinutesAgo:"{0}m ago",xHoursAgo:"{0}h ago",xDaysAgo:"{0}d ago",xWeeksAgo:"{0}w ago",xMonthsAgo:"{0} mon ago",xYearsAgo:"{0}y ago"};D.indexOf("GMT")===-1&&D.indexOf("Z")===-1&&(D+=" GMT");var s=new Date,z=new Date(D),te=parseInt((s-z)/1e3/60);if(String.prototype.format=function(H){return this.replace("{0}",H)},te==0)var ne=h.justNow;else if(te<90)var ne=h.xMinutesAgo.format(te);else if(te<1440)var ne=h.xHoursAgo.format(Math.round(te/60));else if(te<20160)var ne=h.xDaysAgo.format(Math.round(te/1440));else if(te<43200)var ne=h.xWeeksAgo.format(Math.round(te/10080));else if(te<1036800)var ne=h.xMonthsAgo.format(Math.round(te/43200));else var ne=h.xYearsAgo.format(Math.round(te/525600));return ne},M.prettifyAll=function(){for(var D=document.querySelectorAll(".prettydate"),h=0;h<D.length;h++)D[h].getAttribute("data-date")?D[h].innerHTML=M.prettify(D[h].getAttribute("data-date")):D[h].innerHTML&&(D[h].setAttribute("title",D[h].innerHTML),D[h].setAttribute("data-date",D[h].innerHTML),D[h].innerHTML=M.prettify(D[h].innerHTML))},M.now=k.now,M.toArray=k.toArray,M.dateToNum=k.dateToNum,M.numToDate=k.numToDate,M.weekdays=k.weekdays,M.months=k.months,M.weekdaysShort=k.weekdaysShort,M.monthsShort=k.monthsShort,M.extractDateFromString=Y.extractDateFromString,M.getDateString=Y.getDateString,M}var oe=P();function fe(){var M={material:[["#ffebee","#fce4ec","#f3e5f5","#e8eaf6","#e3f2fd","#e0f7fa","#e0f2f1","#e8f5e9","#f1f8e9","#f9fbe7","#fffde7","#fff8e1","#fff3e0","#fbe9e7","#efebe9","#fafafa","#eceff1"],["#ffcdd2","#f8bbd0","#e1bee7","#c5cae9","#bbdefb","#b2ebf2","#b2dfdb","#c8e6c9","#dcedc8","#f0f4c3","#fff9c4","#ffecb3","#ffe0b2","#ffccbc","#d7ccc8","#f5f5f5","#cfd8dc"],["#ef9a9a","#f48fb1","#ce93d8","#9fa8da","#90caf9","#80deea","#80cbc4","#a5d6a7","#c5e1a5","#e6ee9c","#fff59d","#ffe082","#ffcc80","#ffab91","#bcaaa4","#eeeeee","#b0bec5"],["#e57373","#f06292","#ba68c8","#7986cb","#64b5f6","#4dd0e1","#4db6ac","#81c784","#aed581","#dce775","#fff176","#ffd54f","#ffb74d","#ff8a65","#a1887f","#e0e0e0","#90a4ae"],["#ef5350","#ec407a","#ab47bc","#5c6bc0","#42a5f5","#26c6da","#26a69a","#66bb6a","#9ccc65","#d4e157","#ffee58","#ffca28","#ffa726","#ff7043","#8d6e63","#bdbdbd","#78909c"],["#f44336","#e91e63","#9c27b0","#3f51b5","#2196f3","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#9e9e9e","#607d8b"],["#e53935","#d81b60","#8e24aa","#3949ab","#1e88e5","#00acc1","#00897b","#43a047","#7cb342","#c0ca33","#fdd835","#ffb300","#fb8c00","#f4511e","#6d4c41","#757575","#546e7a"],["#d32f2f","#c2185b","#7b1fa2","#303f9f","#1976d2","#0097a7","#00796b","#388e3c","#689f38","#afb42b","#fbc02d","#ffa000","#f57c00","#e64a19","#5d4037","#616161","#455a64"],["#c62828","#ad1457","#6a1b9a","#283593","#1565c0","#00838f","#00695c","#2e7d32","#558b2f","#9e9d24","#f9a825","#ff8f00","#ef6c00","#d84315","#4e342e","#424242","#37474f"],["#b71c1c","#880e4f","#4a148c","#1a237e","#0d47a1","#006064","#004d40","#1b5e20","#33691e","#827717","#f57f17","#ff6f00","#e65100","#bf360c","#3e2723","#212121","#263238"]],fire:[["0b1a6d","840f38","b60718","de030b","ff0c0c","fd491c","fc7521","faa331","fbb535","ffc73a"],["071147","5f0b28","930513","be0309","ef0000","fa3403","fb670b","f9991b","faad1e","ffc123"],["03071e","370617","6a040f","9d0208","d00000","dc2f02","e85d04","f48c06","faa307","ffba08"],["020619","320615","61040d","8c0207","bc0000","c82a02","d05203","db7f06","e19405","efab00"],["020515","2d0513","58040c","7f0206","aa0000","b62602","b94903","c57205","ca8504","d89b00"]],baby:[["eddcd2","fff1e6","fde2e4","fad2e1","c5dedd","dbe7e4","f0efeb","d6e2e9","bcd4e6","99c1de"],["e1c4b3","ffd5b5","fab6ba","f5a8c4","aacecd","bfd5cf","dbd9d0","baceda","9dc0db","7eb1d5"],["daa990","ffb787","f88e95","f282a9","8fc4c3","a3c8be","cec9b3","9dbcce","82acd2","649dcb"],["d69070","ff9c5e","f66770","f05f8f","74bbb9","87bfae","c5b993","83aac3","699bca","4d89c2"],["c97d5d","f58443","eb4d57","e54a7b","66a9a7","78ae9c","b5a67e","7599b1","5c88b7","4978aa"]],chart:[["#C1D37F","#4C5454","#FFD275","#66586F","#D05D5B","#C96480","#95BF8F","#6EA240","#0F0F0E","#EB8258","#95A3B3","#995D81"]]},D=function(h){return M[h]?M[h]:M.material};return D.get=function(h){return M[h]?M[h]:M},D.set=function(h,s){M[h]=s},D}var re=fe();function ge(M,D){var h={};h.options={};var s={data:[],position:null,allowCreate:!1,allowChangePosition:!1,onclick:null,onload:null,onchange:null,oncreate:null,ondelete:null,onbeforecreate:null,onchangeposition:null,animation:!1,hideHeaders:!1,padding:null,palette:null,maxWidth:null};for(var z in s)D&&D.hasOwnProperty(z)?h.options[z]=D[z]:h.options[z]=s[z];M.classList.add("jtabs");var te=null,ne=null,H=null;let R=function(ue){h.options.animation&&setTimeout(function(){let xe=h.headers.children[ue].getBoundingClientRect();h.options.palette==="modern"?(H.style.width=xe.width-4+"px",H.style.left=h.headers.children[ue].offsetLeft+2+"px"):(H.style.width=xe.width+"px",H.style.left=h.headers.children[ue].offsetLeft+"px"),h.options.position==="bottom"?H.style.top="0px":H.style.bottom="0px"},50)};var F=function(ue){typeof h.headers.scrollTo=="function"?h.headers.scrollTo({left:ue,behavior:"smooth"}):h.headers.scrollLeft=ue,ue<=1?te.classList.add("disabled"):te.classList.remove("disabled"),ue>=h.headers.scrollWidth-h.headers.offsetWidth?ne.classList.add("disabled"):ne.classList.remove("disabled"),h.headers.scrollWidth<=h.headers.offsetWidth?(te.style.display="none",ne.style.display="none"):(te.style.display="",ne.style.display="")};if(h.setBorder=R,h.open=function(ue){let xe=Array.from(h.content.children);if(h.content.children[ue]){for(var Se=null,De=0;De<h.headers.children.length;De++)h.headers.children[De].classList.contains("jtabs-selected")&&(Se=De),h.headers.children[De].classList.remove("jtabs-selected"),h.headers.children[De].removeAttribute("aria-selected"),h.content.children[De]&&h.content.children[De].classList.remove("jtabs-selected");if(h.headers.children[ue].classList.add("jtabs-selected"),h.headers.children[ue].setAttribute("aria-selected","true"),h.content.children[ue]&&h.content.children[ue].classList.add("jtabs-selected"),Se!=ue&&typeof h.options.onchange=="function"&&h.content.children[ue]&&h.options.onchange(M,h,ue,h.headers.children[ue],h.content.children[ue]),h.options.hideHeaders==!0&&h.headers.children.length<3&&h.options.allowCreate==!1)h.headers.parentNode.style.display="none";else{h.headers.parentNode.style.display="";var Oe=h.headers.children[ue].offsetLeft,Xe=Oe+h.headers.children[ue].offsetWidth,We=h.headers.scrollLeft,be=We+h.headers.offsetWidth;We<=Oe&&be>=Xe||F(Oe-1),R(ue)}}},h.selectIndex=function(ue){var xe=Array.prototype.indexOf.call(h.headers.children,ue);return xe>=0&&h.open(xe),xe},h.rename=function(ue,xe){xe||(xe=prompt("New title",h.headers.children[ue].innerText)),h.headers.children[ue].innerText=xe,R(h.getActive())},h.create=function(ue,xe){if(typeof h.options.onbeforecreate=="function"){var Se=h.options.onbeforecreate(M,ue);if(Se===!1)return!1;ue=Se}var De=h.appendElement(ue);return typeof h.options.oncreate=="function"&&h.options.oncreate(M,De),R(h.getActive()),De},h.remove=function(ue){return h.deleteElement(ue)},h.nextNumber=function(){for(var ue=0,xe=0;xe<h.headers.children.length;xe++){var Se=h.headers.children[xe].innerText.match(/[0-9].*/);Se>ue&&(ue=parseInt(Se))}return ue?ue++:ue=1,ue},h.deleteElement=function(ue){let xe=h.getActive();if(h.headers.children[ue])h.headers.removeChild(h.headers.children[ue]),h.content.removeChild(h.content.children[ue]);else return!1;if(xe===ue)h.open(0);else{let Se=h.getActive()||0;R(Se)}typeof h.options.ondelete=="function"&&h.options.ondelete(M,ue)},h.appendElement=function(ue,xe,Se,De){if(!ue)var ue=prompt("Title?","");if(ue){let We=l.guid(),be=l.guid();var Oe=document.createElement("div");Oe.setAttribute("id",be),Oe.setAttribute("role","tabpanel"),Oe.setAttribute("aria-labelledby",We);var Xe=document.createElement("div");if(Xe.setAttribute("id",We),Xe.setAttribute("role","tab"),Xe.setAttribute("aria-controls",be),Xe.textContent=ue,Xe.content=Oe,typeof De>"u")h.content.appendChild(Oe),h.headers.insertBefore(Xe,h.headers.lastChild);else{let de=h.content.children[De];de?h.content.insertBefore(Oe,de):h.content.appendChild(Oe),de=h.headers.children[De]||h.headers.lastChild,h.headers.insertBefore(Xe,de)}return h.options.allowChangePosition&&Xe.setAttribute("draggable","true"),Se!==!1&&h.selectIndex(Xe),typeof xe=="function"&&xe(Oe,Xe),Oe}},h.getActive=function(){for(var ue=0;ue<h.headers.children.length;ue++)if(h.headers.children[ue].classList.contains("jtabs-selected"))return ue;return!1},h.updateContent=function(ue,xe){if(typeof xe!="string")var Se=xe;else{var Se=document.createElement("div");Se.innerHTML=xe}h.content.children[ue].classList.contains("jtabs-selected")&&xe.classList.add("jtabs-selected"),h.content.replaceChild(xe,h.content.children[ue]),R()},h.updatePosition=function(ue,xe,Se,De){if(ue>xe?h.content.insertBefore(h.content.children[ue],h.content.children[xe]):h.content.insertBefore(h.content.children[ue],h.content.children[xe].nextSibling),De!==!1)h.open(xe);else{let Oe=h.getActive();xe<Oe&&h.setBorder(Oe)}!Se&&typeof h.options.onchangeposition=="function"&&h.options.onchangeposition(h.headers,ue,xe)},h.move=function(ue,xe,Se,De){ue>xe?h.headers.insertBefore(h.headers.children[ue],h.headers.children[xe]):h.headers.insertBefore(h.headers.children[ue],h.headers.children[xe].nextSibling),h.updatePosition(ue,xe,Se,De)},h.setBorder=R,h.init=function(){M.textContent="",h.headers=document.createElement("div"),h.content=document.createElement("div"),h.headers.classList.add("jtabs-headers"),h.headers.setAttribute("role","tablist"),h.content.classList.add("jtabs-content"),h.content.setAttribute("role","region"),h.content.setAttribute("aria-label","Tab Panels"),h.options.palette?M.classList.add("jtabs-modern"):M.classList.remove("jtabs-modern"),h.options.padding&&(h.content.style.padding=parseInt(h.options.padding)+"px");var ue=document.createElement("div");ue.className="jtabs-headers-container",ue.appendChild(h.headers),h.options.maxWidth&&(ue.style.maxWidth=parseInt(h.options.maxWidth)+"px");var xe=document.createElement("div");if(xe.className="jtabs-controls",xe.setAttribute("draggable","false"),ue.appendChild(xe),h.options.position=="bottom"?(M.appendChild(h.content),M.appendChild(ue)):(M.appendChild(ue),M.appendChild(h.content)),h.options.allowCreate==!0){var Se=document.createElement("div");Se.className="jtabs-add",Se.onclick=function(){h.create()},xe.appendChild(Se)}te=document.createElement("div"),te.className="jtabs-prev",te.onclick=function(){F(h.headers.scrollLeft-h.headers.offsetWidth)},xe.appendChild(te),ne=document.createElement("div"),ne.className="jtabs-next",ne.onclick=function(){F(h.headers.scrollLeft+h.headers.offsetWidth)},xe.appendChild(ne);for(var De=0;De<h.options.data.length;De++){if(h.options.data[De].titleElement)var Oe=h.options.data[De].titleElement;else var Oe=document.createElement("div");if(h.options.data[De].icon){var Xe=document.createElement("div"),We=document.createElement("i");We.classList.add("material-icons"),We.textContent=h.options.data[De].icon,Xe.appendChild(We),Oe.appendChild(Xe)}if(h.options.data[De].title){var be=document.createTextNode(h.options.data[De].title);Oe.appendChild(be)}if(h.options.data[De].width&&(Oe.style.width=h.options.data[De].width),h.options.data[De].contentElement)var de=h.options.data[De].contentElement;else{var de=document.createElement("div");de.innerHTML=h.options.data[De].content}h.headers.appendChild(Oe),h.content.appendChild(de)}H=document.createElement("div"),H.className="jtabs-border",h.headers.appendChild(H),h.options.animation&&M.classList.add("jtabs-animation"),h.headers.addEventListener("click",function(je){if(je.target.parentNode.classList.contains("jtabs-headers"))var W=je.target;else if(je.target.tagName=="I")var W=je.target.parentNode.parentNode;else var W=je.target.parentNode;var K=h.selectIndex(W);typeof h.options.onclick=="function"&&h.options.onclick(M,h,K,h.headers.children[K],h.content.children[K])}),h.headers.addEventListener("contextmenu",function(je){h.selectIndex(je.target)}),h.headers.children.length&&h.open(0),F(0),h.options.allowChangePosition==!0&&u(h.headers,{direction:1,ondrop:function(je,W,K){h.updatePosition(W,K)}}),typeof h.options.onload=="function"&&h.options.onload(M,h)},M.children[0]&&M.children[0].children.length)for(var q=0;q<M.children[0].children.length;q++){var le=h.options.data&&h.options.data[q]?h.options.data[q]:{};M.children[1]&&M.children[1].children[q]?(le.titleElement=M.children[0].children[q],le.contentElement=M.children[1].children[q]):le.contentElement=M.children[0].children[q],h.options.data[q]=le}var he=!1;if(h.options.data)for(var q=0;q<h.options.data.length;q++)h.options.data[q].url&&(w({url:h.options.data[q].url,type:"GET",dataType:"text/html",index:q,success:function(xe){h.options.data[this.index].content=xe},complete:function(){h.init()}}),he=!0);return he||h.init(),M.tabs=h,h}function ie(M,D){if(M.color)return M.color.setOptions(D,!0);var h={type:"color"};h.options={};var s=null,z=null,te=null,ne=null,H=null,R=null,F=null;h.setOptions=function(O,G){var pe={placeholder:"",value:null,onopen:null,onclose:null,onchange:null,closeOnChange:!0,palette:null,position:null,doneLabel:"Done",resetLabel:"Reset",fullscreen:!1,opened:!1};O||(O={}),O&&!O.palette&&(O.palette=re());for(var se in pe)O&&O.hasOwnProperty(se)?h.options[se]=O[se]:(typeof h.options[se]>"u"||G===!0)&&(h.options[se]=pe[se]);return ne&&(ne.innerHTML=h.options.resetLabel),H&&(H.innerHTML=h.options.doneLabel),h.options.palette&&F&&F.updateContent(0,Se()),typeof h.options.value=="string"&&(M.value=h.options.value,M.tagName==="INPUT"&&(M.style.color=M.value,M.style.backgroundColor=M.value)),h.options.placeholder?M.setAttribute("placeholder",h.options.placeholder):M.getAttribute("placeholder")&&M.removeAttribute("placeholder"),h},h.select=function(O){var G=s.querySelector(".jcolor-selected");G&&G.classList.remove("jcolor-selected"),h.values[O]&&h.values[O].classList.add("jcolor-selected"),h.options.value=O},h.open=function(){if(!s.classList.contains("jcolor-focus")){A(h,!0),s.classList.add("jcolor-focus"),h.options.value&&h.select(h.options.value),te.style.marginTop="",te.style.marginLeft="";var O=te.getBoundingClientRect(),G=l.getWindowWidth(),pe=l.getWindowHeight();if(G<800||h.options.fullscreen==!0?(te.classList.add("jcolor-fullscreen"),I.slideBottom(te,1),z.style.display="block"):(te.classList.contains("jcolor-fullscreen")&&(te.classList.remove("jcolor-fullscreen"),z.style.display=""),h.options.position?te.style.position="fixed":te.style.position="",O.left+O.width>G&&(te.style.marginLeft=-1*(O.left+O.width-(G-20))+"px"),O.top+O.height>pe&&(te.style.marginTop=-1*(O.top+O.height-(pe-20))+"px")),typeof h.options.onopen=="function"&&h.options.onopen(M,h),F.setBorder(F.getActive()),h.options.value){var se=xe(h.options.value);je.forEach(function(X,Ce){X.value=se[Ce],X.dispatchEvent(new Event("input"))})}}},h.close=function(O){return s.classList.contains("jcolor-focus")&&(s.classList.remove("jcolor-focus"),z.style.display="",!O&&typeof h.options.onclose=="function"&&h.options.onclose(M,h),A(h,!1)),h.options.value},h.setValue=function(O){O||(O=""),O!=h.options.value&&(h.options.value=O,de=O,h.select(O),typeof h.options.onchange=="function"&&h.options.onchange(M,O,h),M.value!=h.options.value&&(M.value=h.options.value,M.tagName==="INPUT"&&(M.style.color=M.value,M.style.backgroundColor=M.value),typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value})),h.options.closeOnChange==!0&&h.close())},h.getValue=function(){return h.options.value};var q=!1,le=function(O){var G=O.toString(16);return G.length===1?"0"+G:G},he=function(O,G,pe){return"#"+le(O)+le(G)+le(pe)},ue=function(O){return parseInt("0x"+O)},xe=function(O){return[ue(O.substr(1,2)),ue(O.substr(3,2)),ue(O.substr(5,2))]},Se=function(){var O=document.createElement("div");O.className="jcolor-grid",h.values=[];var G=document.createElement("table");G.setAttribute("cellpadding","7"),G.setAttribute("cellspacing","0");for(var pe=0;pe<h.options.palette.length;pe++){for(var se=document.createElement("tr"),X=0;X<h.options.palette[pe].length;X++){var Ce=document.createElement("td"),Ne=h.options.palette[pe][X];Ne.length<7&&Ne.substr(0,1)!=="#"&&(Ne="#"+Ne),Ce.style.backgroundColor=Ne,Ce.setAttribute("data-value",Ne),Ce.innerHTML="",se.appendChild(Ce),h.options.value==Ne&&Ce.classList.add("jcolor-selected"),h.values[Ne]=Ce}G.appendChild(se)}return O.appendChild(G),O},De=document.createElement("canvas");De.width=200,De.height=160;var Oe=De.getContext("2d"),Xe=function(){var O=R.firstChild.getBoundingClientRect();De.width=O.width-14,We()},We=function(){var O=Oe.createLinearGradient(0,0,De.width,0);O.addColorStop(0,"rgb(255,0,0)"),O.addColorStop(.15,"rgb(255,0,255)"),O.addColorStop(.33,"rgb(0,0,255)"),O.addColorStop(.49,"rgb(0,255,255)"),O.addColorStop(.67,"rgb(0,255,0)"),O.addColorStop(.84,"rgb(255,255,0)"),O.addColorStop(1,"rgb(255,0,0)"),Oe.fillStyle=O,Oe.fillRect(0,0,De.width,De.height),O=Oe.createLinearGradient(0,0,0,De.height),O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.5,"rgba(255,255,255,0)"),O.addColorStop(.5,"rgba(0,0,0,0)"),O.addColorStop(1,"rgba(0,0,0,1)"),Oe.fillStyle=O,Oe.fillRect(0,0,De.width,De.height)},be=function(){var O=document.createElement("div");O.className="jcolor-hsl";var G=document.createElement("div");G.className="jcolor-point";var pe=document.createElement("div");pe.appendChild(De),pe.appendChild(G),O.appendChild(pe);var se=function(X,Ce,Ne){if(X===1){var Q=O.getBoundingClientRect(),ce=Ce-Q.left,we=Ne-Q.top;ce<0&&(ce=0),we<0&&(we=0),ce>Q.width&&(ce=Q.width),we>Q.height&&(we=Q.height),G.style.left=ce+"px",G.style.top=we+"px";var Ie=Oe.getImageData(ce,we,1,1).data;de=he(Ie[0],Ie[1],Ie[2])}};return O.addEventListener("mousedown",function(X){se(X.buttons,X.clientX,X.clientY)}),O.addEventListener("mousemove",function(X){se(X.buttons,X.clientX,X.clientY)}),O.addEventListener("touchmove",function(X){se(1,X.changedTouches[0].clientX,X.changedTouches[0].clientY)}),O},de="",je=[],W=function(){if(de!=="")for(var O=0;O<je.length;O++){var G=xe(de);G[O]=0;var pe="linear-gradient(90deg, rgb(";pe+=G.join(", "),pe+="), rgb(",G[O]=255,pe+=G.join(", "),pe+="))",je[O].style.backgroundImage=pe}},K=function(){var O=document.createElement("div");O.className="jcolor-sliders";var G=document.createElement("div"),pe=function(Ne){var Q=document.createElement("div");Q.className="jcolor-sliders-input-container";var ce=document.createElement("label");ce.innerText=Ne;var we=document.createElement("div");we.className="jcolor-sliders-input-subcontainer";var Ie=document.createElement("input");Ie.type="range",Ie.min=0,Ie.max=255,Ie.value=0,Ie.setAttribute("aria-label","Color value"),Ie.setAttribute("aria-valuemin","0"),Ie.setAttribute("aria-valuemax","255"),Ie.setAttribute("aria-valuenow","0"),Q.appendChild(ce),we.appendChild(Ie);var Je=document.createElement("div");return Je.innerText=Ie.value,Ie.addEventListener("input",function(){Je.innerText=Ie.value}),we.appendChild(Je),Q.appendChild(we),G.appendChild(Q),Ie};je=[pe("Red"),pe("Green"),pe("Blue")],O.appendChild(G);var se=document.createElement("div");se.className="jcolor-sliders-final-color";var X=document.createElement("div");X.style.visibility="hidden",X.innerText="a",se.appendChild(X);var Ce=function(){var Ne=he(parseInt(je[0].value),parseInt(je[1].value),parseInt(je[2].value));X.innerText=Ne,X.style.color=Ne,X.style.removeProperty("visibility"),de=Ne};return je.forEach(function(Ne){Ne.addEventListener("input",function(){Ce(),W()})}),O.appendChild(se),O},N=function(){h.setOptions(D),M.tagName=="INPUT"&&(M.classList.add("jcolor-input"),M.readOnly=!0),s=document.createElement("div"),s.className="jcolor",z=document.createElement("div"),z.className="jcolor-backdrop",s.appendChild(z),te=document.createElement("div"),te.className="jcolor-content";var O=document.createElement("div");O.className="jcolor-controls",te.appendChild(O),ne=document.createElement("div"),ne.className="jcolor-reset",ne.innerHTML=h.options.resetLabel,O.appendChild(ne),H=document.createElement("div"),H.className="jcolor-close",H.innerHTML=h.options.doneLabel,O.appendChild(H),R=document.createElement("div"),te.appendChild(R),F=ge(R,{animation:!0,data:[{title:"Grid",contentElement:Se()},{title:"Spectrum",contentElement:be()},{title:"Sliders",contentElement:K()}],onchange:function(G,pe,se){if(se===1)Xe();else{var X=de!==""?de:h.getValue();if(se===2&&X){var Ce=xe(X);je.forEach(function(Ne,Q){Ne.value=Ce[Q],Ne.dispatchEvent(new Event("input"))})}}},palette:"modern"}),s.appendChild(te),M.tagName=="INPUT"?M.parentNode.insertBefore(s,M.nextSibling):M.appendChild(s),s.addEventListener("click",function(G){if(G.target.tagName=="TD"){var pe=G.target.getAttribute("data-value");pe&&h.setValue(pe)}else G.target.classList.contains("jcolor-reset")?(h.setValue(""),h.close()):G.target.classList.contains("jcolor-close")?(F.getActive()>0&&h.setValue(de),h.close()):G.target.classList.contains("jcolor-backdrop")?h.close():h.open()}),M.addEventListener("mouseup",function(G){h.open()}),window.addEventListener("resize",function(){s.classList.contains("jcolor-focus")&&F.getActive()==1&&Xe()}),h.options.opened==!0&&h.open(),M.change=h.setValue,M.val=function(G){if(G===void 0)return h.getValue();h.setValue(G)},M.color=h,s.color=h};return h.toHex=function(O){var G=function(pe){return("0"+parseInt(pe).toString(16)).slice(-2)};if(O)return/^#[0-9A-F]{6}$/i.test(O)?O:(O=O.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/),O&&O.length?"#"+G(O[1])+G(O[2])+G(O[3]):"")},N(),h}function ee(){var M=function(D,h){var s={type:"contextmenu"};s.options={};var z={items:null,onclick:null};for(var te in z)h&&h.hasOwnProperty(te)?s.options[te]=h[te]:s.options[te]=z[te];D.classList.add("jcontextmenu"),s.open=function(R,F){if(F&&(s.options.items=F,s.create(F)),M.current&&M.current.close(),A(s,!0),D.classList.add("jcontextmenu-focus"),M.current=s,s.options.items&&s.options.items.length>0||D.children.length){if(R.target)if(R.changedTouches&&R.changedTouches[0])q=R.changedTouches[0].clientX,le=R.changedTouches[0].clientY;else var q=R.clientX,le=R.clientY;else var q=R.x,le=R.y;var he=D.getBoundingClientRect();if(window.innerHeight<le+he.height){var ue=le-he.height;ue<0&&(ue=0),D.style.top=ue+"px"}else D.style.top=le+"px";window.innerWidth<q+he.width?q-he.width>0?D.style.left=q-he.width+"px":D.style.left="10px":D.style.left=q+"px"}},s.isOpened=function(){return!!D.classList.contains("jcontextmenu-focus")},s.close=function(){D.classList.contains("jcontextmenu-focus")&&D.classList.remove("jcontextmenu-focus"),A(s,!1)},s.create=function(R){D.innerHTML="";var F=ne();D.appendChild(F);for(var q=0;q<R.length;q++){var le=H(R[q]);D.appendChild(le)}};function ne(){var R=document.createElement("div");R.classList.add("header"),R.addEventListener("click",function(le){le.preventDefault(),le.stopPropagation()});var F=document.createElement("a");F.classList.add("title"),F.innerHTML=o.translate("Menu"),R.appendChild(F);var q=document.createElement("a");return q.classList.add("close"),q.innerHTML=o.translate("close"),q.addEventListener("click",function(le){s.close()}),R.appendChild(q),R}function H(R){if(R.type&&(R.type=="line"||R.type=="divisor"))var F=document.createElement("hr");else{var F=document.createElement("div"),q=document.createElement("a");if(q.innerHTML=R.title,R.tooltip&&F.setAttribute("title",R.tooltip),R.icon&&F.setAttribute("data-icon",R.icon),R.id&&(F.id=R.id),R.disabled)F.className="jcontextmenu-disabled";else if(R.onclick){let Xe=R.onclick;F.addEventListener("mousedown",function(We){We.preventDefault()}),F.addEventListener("mouseup",function(We){Xe(this,We)})}if(F.appendChild(q),R.submenu){var le=document.createElement("span");le.innerHTML="&#9658;",F.appendChild(le),F.classList.add("jcontexthassubmenu");var he=document.createElement("div");he.classList.add("jcontextmenu"),he.setAttribute("tabindex","900");for(var ue=R.submenu,xe=0;xe<ue.length;xe++){var Se=H(ue[xe]);he.appendChild(Se)}F.appendChild(he),F.addEventListener("mouseenter",function(){he.style.left="",he.style.right="",he.style.minWidth=F.offsetWidth+"px",he.style.display="block",he.style.opacity="0",he.style.pointerEvents="none";var Xe=F.getBoundingClientRect(),We=he.getBoundingClientRect(),be=window.innerWidth||document.documentElement.clientWidth,de=Xe.right+We.width,je=Xe.left-We.width;de>be&&je>=0?(he.style.left="auto",he.style.right="99%"):de>be&&je<0?(he.style.left="32px",he.style.right="auto",he.style.top="100%"):(he.style.left="99%",he.style.right="auto"),he.style.opacity="",he.style.pointerEvents="",he.style.display=""}),F.addEventListener("mouseleave",function(){he.style.left="",he.style.right="",he.style.minWidth=""})}else if(R.shortcut){var De=document.createElement("span");De.innerHTML=R.shortcut,F.appendChild(De)}}return F}return typeof s.options.onclick=="function"&&D.addEventListener("click",function(R){s.options.onclick(s,R)}),s.options.items&&s.create(s.options.items),window.addEventListener("mousewheel",function(){s.close()}),D.contextmenu=s,s};return M}var J=ee();function ye(){var M=(function(D,h){if(D.dropdown)return D.dropdown.setOptions(h,!0);var s={type:"dropdown"};s.options={};var z=function(W,K){W&&W.length&&(s.options.sortResults!==!1&&(typeof s.options.sortResults=="function"?W.sort(s.options.sortResults):W.sort(te)),s.setData(W)),typeof s.options.onload=="function"&&s.options.onload(D,s,W,K),K&&H(K),K==null&&(s.options.value=""),D.value=s.options.value,s.options.opened==!0&&s.open()},te=function(W,K){var N,O;return typeof W=="string"?N=W:W.text?N=W.text:W.name&&(N=W.name),typeof K=="string"?O=K:K.text?O=K.text:K.name&&(O=K.name),typeof N=="string"||typeof O=="string"?(typeof N!="string"&&(N=""+N),typeof O!="string"&&(O=""+O),N.localeCompare(O)):N-O},ne=function(){s.value={};for(var W=0;W<s.items.length;W++)s.items[W].selected==!0&&(s.items[W].element&&s.items[W].element.classList.remove("jdropdown-selected"),s.items[W].selected=null);s.options.value="",D.value=""},H=function(W){if(ne(),W!==null)if(!W)typeof s.value[""]<"u"&&(s.value[""]="");else{Array.isArray(W)||(W=(""+W).split(";"));for(var K=0;K<W.length;K++)s.value[W[K]]=""}for(var K=0;K<s.items.length;K++)typeof s.value[R(K)]<"u"&&(s.items[K].element&&s.items[K].element.classList.add("jdropdown-selected"),s.items[K].selected=!0,s.value[R(K)]=F(K));s.options.value=Object.keys(s.value).join(";"),s.header.value=s.getText()},R=function(W,K){if(s.options.format)var N="id";else var N="value";return s.items[W]?K!==void 0?s.items[W].data[N]=K:s.items[W].data[N]:""},F=function(W,K){if(s.options.format)var N="name";else var N="text";return s.items[W]?K!==void 0?s.items[W].data[N]=K:s.items[W].data[N]:""},q=function(){return Object.keys(s.value)},le=function(){for(var W=[],K=Object.keys(s.value),N=0;N<K.length;N++)W.push(s.value[K[N]]);return W};s.setOptions=function(W,K){W||(W={});var N={url:null,data:[],format:0,multiple:!1,autocomplete:!1,remoteSearch:!1,lazyLoading:!1,type:null,width:null,maxWidth:null,opened:!1,value:null,placeholder:"",newOptions:!1,position:!1,onchange:null,onload:null,onopen:null,onclose:null,onfocus:null,onblur:null,oninsert:null,onbeforeinsert:null,onsearch:null,onbeforesearch:null,sortResults:!1,autofocus:!1,prompt:null,allowEmpty:!0};for(var O in N)W&&W.hasOwnProperty(O)?s.options[O]=W[O]:(typeof s.options[O]>"u"||K===!0)&&(s.options[O]=N[O]);return(s.options.remoteSearch==!0||s.options.type==="searchbar")&&(s.options.autocomplete=!0),s.options.newOptions==!0?s.header.classList.add("jdropdown-add"):s.header.classList.remove("jdropdown-add"),s.options.autocomplete==!0?s.header.removeAttribute("readonly"):s.header.setAttribute("readonly","readonly"),s.options.placeholder?s.header.setAttribute("placeholder",s.options.placeholder):s.header.removeAttribute("placeholder"),D.classList.remove("jdropdown-searchbar"),D.classList.remove("jdropdown-picker"),D.classList.remove("jdropdown-list"),s.options.type=="searchbar"?D.classList.add("jdropdown-searchbar"):s.options.type=="list"?D.classList.add("jdropdown-list"):s.options.type=="picker"?D.classList.add("jdropdown-picker"):l.getWindowWidth()<800?s.options.autocomplete?(D.classList.add("jdropdown-searchbar"),s.options.type="searchbar"):(D.classList.add("jdropdown-picker"),s.options.type="picker"):(s.options.width?(D.style.width=s.options.width,D.style.minWidth=s.options.width):(D.style.removeProperty("width"),D.style.removeProperty("min-width")),D.classList.add("jdropdown-default"),s.options.type="default"),s.options.type=="searchbar"?he.appendChild(Se):ue.insertBefore(Se,ue.firstChild),s.options.url&&!W.data?w({url:s.options.url,method:"GET",dataType:"json",success:function(G){G&&z(G,s.options.value)}}):z(s.options.data,s.options.value),s};var he=null,ue=null,xe=null,Se=null,De=null,Oe=null,Xe=null,We=function(){if(h||(h={}),D.tagName=="SELECT"){var W=M.extractFromDom(D,h);D=W.el,h=W.options}!h.placeholder&&D.getAttribute("placeholder")&&(h.placeholder=D.getAttribute("placeholder")),s.value={},s.items=[],s.groups=[],s.search="",s.results=null,D.classList.add("jdropdown"),he=document.createElement("div"),he.className="jdropdown-container-header",s.header=document.createElement("input"),s.header.className="jdropdown-header jss_object",s.header.type="text",s.header.setAttribute("autocomplete","off"),s.header.onfocus=function(){typeof s.options.onfocus=="function"&&s.options.onfocus(D)},s.header.onblur=function(){typeof s.options.onblur=="function"&&s.options.onblur(D)},s.header.onkeyup=function(K){s.options.autocomplete==!0&&!Xe?(s.search!=s.header.value.trim()&&(Xe=setTimeout(function(){s.find(s.header.value.trim()),Xe=null},400)),D.classList.contains("jdropdown-focus")||s.open()):s.options.autocomplete||s.next(K.key)},M.hasEvents||(M.hasEvents=!0,document.addEventListener("keydown",M.keydown)),ue=document.createElement("div"),ue.className="jdropdown-container",xe=document.createElement("div"),xe.className="jdropdown-content",Se=document.createElement("div"),Se.className="jdropdown-close",Se.textContent="Done",De=document.createElement("div"),De.className="jdropdown-reset",De.textContent="x",De.onclick=function(){s.reset(),s.close()},Oe=document.createElement("div"),Oe.className="jdropdown-backdrop",he.appendChild(s.header),ue.appendChild(xe),D.appendChild(he),D.appendChild(ue),D.appendChild(Oe),s.setOptions(h),"ontouchsend"in document.documentElement?D.addEventListener("touchsend",M.mouseup):D.addEventListener("mouseup",M.mouseup),s.options.lazyLoading==!0&&g(xe,{loadUp:s.loadUp,loadDown:s.loadDown}),xe.onwheel=function(K){K.stopPropagation()},D.change=s.setValue,D.val=function(K){if(K===void 0)return s.getValue(!!s.options.multiple);s.setValue(K)},D.dropdown=s};s.getUrl=function(){return s.options.url},s.setUrl=function(W,K){s.options.url=W,w({url:s.options.url,method:"GET",dataType:"json",success:function(N){s.setData(N),typeof K=="function"&&K(s)}})},s.setId=function(W,K){if(s.options.format)var N="id";else var N="value";typeof W=="object"?W[N]=K:s.items[W].data[N]=K};let be=function(W,K){if(!W){let G=s.options.autocomplete==!0?s.header.value:"";if(W=prompt(o.translate("Add A New Option"),G),!W)return!1}if(K||(K=l.guid()),s.options.format)var N={id:K,name:W};else var N={value:K,text:W};if(typeof s.options.onbeforeinsert=="function"){let G=s.options.onbeforeinsert(s,N);if(G===!1)return!1;G&&(N=G)}s.options.data.push(N);var O=s.createItem(N);return xe.appendChild(O.element),typeof s.options.oninsert=="function"&&s.options.oninsert(s,N,O),xe.style.display=="none"&&(xe.style.display=""),s.results&&s.results.push(O),N};s.add=function(W,K){return typeof s.options.prompt=="function"?s.options.prompt.call(s,be):be(W,K)},s.createItem=function(W,K,N){s.options.format?(!W.id&&W.value!==void 0&&(W.id=W.value),!W.name&&W.text!==void 0&&(W.name=W.text)):(!W.value&&W.id!==void 0&&(W.value=W.id),!W.text&&W.name!==void 0&&(W.text=W.name));var O={};if(O.element=document.createElement("div"),O.element.className="jdropdown-item",O.element.indexValue=s.items.length,O.data=W,K&&(O.group=K),W.id&&O.element.setAttribute("id",W.id),W.disabled==!0&&O.element.setAttribute("data-disabled",!0),W.tooltip&&O.element.setAttribute("title",W.tooltip),W.image){var G=document.createElement("img");G.className="jdropdown-image",G.src=W.image,W.title||G.classList.add("jdropdown-image-small"),O.element.appendChild(G)}else if(W.icon){var pe=document.createElement("span");pe.className="jdropdown-icon material-icons",pe.innerText=W.icon,W.title||pe.classList.add("jdropdown-icon-small"),W.color&&(pe.style.color=W.color),O.element.appendChild(pe)}else if(W.color){var se=document.createElement("div");se.className="jdropdown-color",se.style.backgroundColor=W.color,O.element.appendChild(se)}if(s.options.format)var X=W.name;else var X=W.text;var Ce=document.createElement("div");if(Ce.className="jdropdown-description",Ce.textContent=X||"&nbsp;",W.title){var Ne=document.createElement("div");Ne.className="jdropdown-title",Ne.innerText=W.title,Ce.appendChild(Ne)}if(s.options.format)var Q=W.id;else var Q=W.value;return s.value[Q]&&(O.element.classList.add("jdropdown-selected"),O.selected=!0),s.items.push(O),O.element.appendChild(Ce),O},s.appendData=function(W){if(W.length){for(var K=[],N=[],O=0;O<W.length;O++)W[O].group?(N[W[O].group]||(N[W[O].group]=[]),N[W[O].group].push(O)):K.push(O);var G=0,pe=Object.keys(N);if(pe.length>0)for(var O=0;O<pe.length;O++){var se=document.createElement("div");se.className="jdropdown-group";var X=document.createElement("div");X.className="jdropdown-group-name",X.textContent=pe[O];var Ce=document.createElement("i");Ce.className="jdropdown-group-arrow jdropdown-group-arrow-down",X.appendChild(Ce);var Ne=document.createElement("div");Ne.className="jdropdown-group-items";for(var Q=0;Q<N[pe[O]].length;Q++){var ce=s.createItem(W[N[pe[O]][Q]],se,pe[O]);(s.options.lazyLoading==!1||G<200)&&(Ne.appendChild(ce.element),G++)}se.appendChild(X),se.appendChild(Ne),s.groups.push(se),Ne.children.length>0&&xe.appendChild(se)}if(K.length)for(var O=0;O<K.length;O++){var ce=s.createItem(W[K[O]]);(s.options.lazyLoading==!1||G<200)&&(xe.appendChild(ce.element),G++)}}},s.setData=function(W){if(ne(),xe.textContent="",s.header.value="",s.items=[],W&&W.length){for(var K=0;K<W.length;K++)typeof W[K]!="object"&&(s.options.format?W[K]={id:W[K],name:W[K]}:W[K]={value:W[K],text:W[K]});s.appendData(W),s.options.data=W}else s.options.data=[];s.close()},s.getData=function(){return s.options.data},s.getPosition=function(W){for(var K=0;K<s.items.length;K++)if(R(K)==W)return K;return!1},s.getText=function(W){var K=le();return W?K:K.join("; ")},s.getValue=function(W){var K=q();return W?K:K.join(";")};var de=function(W){D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value})),typeof s.options.onchange=="function"&&s.options.onchange(D,s,W,s.options.value)};s.setValue=function(W){var K=s.getValue();Array.isArray(W)&&(W=W.join(";")),K!==W&&(H(W),de(K))},s.resetSelected=function(){s.setValue(null)},s.selectIndex=function(N,K){var N=parseInt(N);if(s.items&&s.items[N]&&(K===!0||s.items[N].data.disabled!==!0))if(s.setCursor(N,!1),!s.options.multiple)s.items[N].selected?s.options.allowEmpty!==!1&&s.setValue(null):s.setValue(R(N)),s.close();else{var O=s.options.value;s.items[N].selected?(s.items[N].element.classList.remove("jdropdown-selected"),s.items[N].selected=!1,delete s.value[R(N)]):(s.items[N].element.classList.add("jdropdown-selected"),s.items[N].selected=!0,s.value[R(N)]=F(N)),s.options.value=Object.keys(s.value).join(";"),s.options.autocomplete==!1&&(s.header.value=le().join("; ")),de(O)}},s.selectItem=function(W){s.selectIndex(W.indexValue)};var je=function(W,K){for(var N=0;N<K.length;N++)if(s.options.format){if(K[N].id==W)return!0}else if(K[N].value==W)return!0;return!1};return s.find=function(W){if(s.search==W.trim())return!1;if(s.search=W,s.setCursor(),s.groups.length)for(var K=0;K<s.groups.length;K++)s.groups[K].lastChild.textContent="";if(xe.textContent="",s.options.remoteSearch==!0){s.results=null;var N=s.options.url;let Ne={url:N,method:"GET",data:{q:W},dataType:"json",success:function(Q){s.items=[];var ce=Object.keys(s.value);if(ce.length)for(var we=0;we<ce.length;we++)je(ce[we],Q)||(s.options.format?Q.unshift({id:ce[we],name:s.value[ce[we]]}):Q.unshift({value:ce[we],text:s.value[ce[we]]}));s.appendData(Q),Q.length?xe.style.display="":xe.style.display="none",typeof s.options.onsearch=="function"&&s.options.onsearch(s,Q)}};if(typeof s.options.onbeforesearch=="function"){let Q=s.options.onbeforesearch(s,Ne);if(Q===!1)return;typeof Q=="object"&&(Ne=Q)}w(Ne)}else{W=new RegExp(W,"gi");for(var O=[],K=0;K<s.items.length;K++){var G=F(K),pe=s.items[K].data.title||"",se=s.items[K].data.group||"",X=s.items[K].data.synonym||"";X&&(X=X.join(" ")),(W==null||s.items[K].selected==!0||G.toString().match(W)||pe.match(W)||se.match(W)||X.match(W))&&O.push(s.items[K])}if(!O.length)xe.style.display="none",s.results=null;else{xe.style.display="",s.results=O;var Ce=O.length||0;s.options.lazyLoading==!0&&Ce>200&&(Ce=200);for(var K=0;K<Ce;K++)s.results[K].group?(s.results[K].group.parentNode||xe.appendChild(s.results[K].group),s.results[K].group.lastChild.appendChild(s.results[K].element)):xe.appendChild(s.results[K].element)}}s.options.autofocus==!0&&s.first()},s.open=function(){if(!D.classList.contains("jdropdown-focus")){M.current=s,A(s,!0),D.classList.add("jdropdown-focus"),l.getWindowWidth()<800&&(s.options.type==null||s.options.type=="picker")&&I.slideBottom(ue,1),s.options.autocomplete==!0&&(s.header.value=s.search,s.header.focus());var W=q();if(W[0]){var K=s.getPosition(W[0]);K!==!1&&s.setCursor(K)}if(!s.options.type||s.options.type=="default"){var N=D.getBoundingClientRect(),O=ue.getBoundingClientRect();s.options.position?(ue.style.position="fixed",window.innerHeight<N.bottom+O.height?(ue.style.top="",ue.style.bottom=window.innerHeight-N.top+1+"px"):(ue.style.top=N.bottom+"px",ue.style.bottom=""),ue.style.left=N.left+"px"):window.innerHeight<N.bottom+O.height?(ue.style.top="",ue.style.bottom=N.height+1+"px"):(ue.style.top="",ue.style.bottom=""),ue.style.minWidth=N.width+"px",s.options.maxWidth&&(ue.style.maxWidth=s.options.maxWidth),!s.items.length&&s.options.autocomplete==!0?xe.style.display="none":xe.style.display=""}}typeof s.options.onopen=="function"&&s.options.onopen(D)},s.close=function(W){return D.classList.contains("jdropdown-focus")&&(s.header.value=s.getText(),s.setCursor(),!W&&typeof s.options.onclose=="function"&&s.options.onclose(D),s.header.blur&&s.header.blur(),D.classList.remove("jdropdown-focus"),A(s,!1),M.current=null),s.getValue()},s.setCursor=function(W,K){if(s.currentIndex!=null&&s.items&&s.items[s.currentIndex]&&s.items[s.currentIndex].element.classList.remove("jdropdown-cursor"),W==null)s.currentIndex=null;else if(W=parseInt(W),s.items[W].element.parentNode&&(s.items[W].element.classList.add("jdropdown-cursor"),s.currentIndex=W,K!==!1&&s.items[s.currentIndex].element)){var N=xe.scrollTop,O=s.items[s.currentIndex].element;xe.scrollTop=O.offsetTop-O.scrollTop+O.clientTop-95}},s.resetCursor=s.setCursor,s.updateCursor=s.setCursor,s.reset=function(){s.setCursor(),s.setValue(null)},s.first=function(){s.options.lazyLoading===!0&&s.loadFirst();var W=xe.querySelectorAll(".jdropdown-item");if(W.length){var K=W[0].indexValue;s.setCursor(K)}},s.last=function(){s.options.lazyLoading===!0&&s.loadLast();var W=xe.querySelectorAll(".jdropdown-item");if(W.length){var K=W[W.length-1].indexValue;s.setCursor(K)}},s.next=function(W){var K=null;if(W){if(W.length==1){var N=s.currentIndex||-1;W=W.toLowerCase();var O=null,G=null,pe=xe.querySelectorAll(".jdropdown-item");if(pe.length){for(var se=0;se<pe.length;se++)if(pe[se].indexValue>N&&(O=s.items[pe[se].indexValue])&&(G=O.element.innerText[0])&&(G=G.toLowerCase(),W==G)){K=pe[se].indexValue;break}s.setCursor(K)}}}else if(s.currentIndex==null||s.currentIndex==null)s.first();else{var X=s.items[s.currentIndex].element,Ce=X.nextElementSibling;Ce?(Ce.classList.contains("jdropdown-group")&&(Ce=Ce.lastChild.firstChild),K=Ce.indexValue):X.parentNode.classList.contains("jdropdown-group-items")&&((Ce=X.parentNode.parentNode.nextElementSibling)&&(Ce.classList.contains("jdropdown-group")?Ce=Ce.lastChild.firstChild:Ce.classList.contains("jdropdown-item")?K=Ce.indexValue:Ce=null),Ce&&(K=Ce.indexValue)),K!==null&&s.setCursor(K)}},s.prev=function(){var W=null;if(s.currentIndex===null)s.first();else{var K=s.items[s.currentIndex].element,N=K.previousElementSibling;N?(N.classList.contains("jdropdown-group")&&(N=N.lastChild.lastChild),W=N.indexValue):K.parentNode.classList.contains("jdropdown-group-items")&&((N=K.parentNode.parentNode.previousElementSibling)&&(N.classList.contains("jdropdown-group")?N=N.lastChild.lastChild:N.classList.contains("jdropdown-item")?W=N.indexValue:N=null),N&&(W=N.indexValue))}W!==null&&s.setCursor(W)},s.loadFirst=function(){if(s.results)var W=s.results;else var W=s.items;var K=W.length||0;s.options.lazyLoading==!0&&K>200&&(K=200),xe.textContent="";for(var N=0;N<K;N++)W[N].group?(W[N].group.parentNode||xe.appendChild(W[N].group),W[N].group.lastChild.appendChild(W[N].element)):xe.appendChild(W[N].element);xe.scrollTop=0},s.loadLast=function(){if(s.results)var W=s.results;else var W=s.items;var K=W.length;if(K>200){K=K-200,xe.textContent="";for(var N=K;N<W.length;N++)W[N].group?(W[N].group.parentNode||xe.appendChild(W[N].group),W[N].group.lastChild.appendChild(W[N].element)):xe.appendChild(W[N].element);xe.scrollTop=xe.scrollHeight}},s.loadUp=function(){var W=!1;if(s.results)var K=s.results;else var K=s.items;var N=xe.querySelectorAll(".jdropdown-item"),O=N[0].indexValue;O=s.items[O];var G=K.indexOf(O)-1;if(G>0){for(var pe=0;G>0&&K[G]&&pe<200;)K[G].group?(K[G].group.parentNode||xe.insertBefore(K[G].group,xe.firstChild),K[G].group.lastChild.insertBefore(K[G].element,K[G].group.lastChild.firstChild)):xe.insertBefore(K[G].element,xe.firstChild),G--,pe++;W=!0}return W},s.loadDown=function(){var W=!1;if(s.results)var K=s.results;else var K=s.items;var N=xe.querySelectorAll(".jdropdown-item"),O=N[N.length-1].indexValue;O=s.items[O];var G=K.indexOf(O)+1;if(G<K.length){for(var pe=0;G<K.length&&K[G]&&pe<200;)K[G].group?(K[G].group.parentNode||xe.appendChild(K[G].group),K[G].group.lastChild.appendChild(K[G].element)):xe.appendChild(K[G].element),G++,pe++;W=!0}return W},We(),s});return M.keydown=function(D){var h=null;if(h=M.current){if(D.which==13||D.which==9)h.header.value&&h.currentIndex==null&&h.options.newOptions?h.add():(h.currentIndex==null&&h.options.autocomplete==!0&&h.header.value!=""&&h.find(h.header.value),h.selectIndex(h.currentIndex));else if(D.which==38)h.currentIndex==null?h.first():h.currentIndex>0&&h.prev(),D.preventDefault();else if(D.which==40)h.currentIndex==null?h.first():h.currentIndex+1<h.items.length&&h.next(),D.preventDefault();else if(D.which==36)h.first(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==35)h.last(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==27)h.close();else if(D.which==33){if(h.currentIndex==null)h.first();else if(h.currentIndex>0)for(var s=0;s<7;s++)h.prev();D.preventDefault()}else if(D.which==34){if(h.currentIndex==null)h.first();else if(h.currentIndex+1<h.items.length)for(var s=0;s<7;s++)h.next();D.preventDefault()}}},M.mouseup=function(D){var h=l.findElement(D.target,"jdropdown");if(h){var s=h.dropdown;if(D.target.classList.contains("jdropdown-header"))if(h.classList.contains("jdropdown-focus")&&h.classList.contains("jdropdown-default")){var z=h.getBoundingClientRect();if(D.changedTouches&&D.changedTouches[0])var te=D.changedTouches[0].clientX,ne=D.changedTouches[0].clientY;else var te=D.clientX,ne=D.clientY;z.width-(te-z.left)<30?D.target.classList.contains("jdropdown-add")?s.add():s.close():s.options.autocomplete==!1&&s.close()}else s.open();else if(D.target.classList.contains("jdropdown-group-name")){var H=D.target.nextSibling.children;if(D.target.nextSibling.style.display!="none")for(var R=0;R<H.length;R++)H[R].style.display!="none"&&s.selectItem(H[R])}else D.target.classList.contains("jdropdown-group-arrow")?D.target.classList.contains("jdropdown-group-arrow-down")?(D.target.classList.remove("jdropdown-group-arrow-down"),D.target.classList.add("jdropdown-group-arrow-up"),D.target.parentNode.nextSibling.style.display="none"):(D.target.classList.remove("jdropdown-group-arrow-up"),D.target.classList.add("jdropdown-group-arrow-down"),D.target.parentNode.nextSibling.style.display=""):D.target.classList.contains("jdropdown-item")?s.selectItem(D.target):D.target.classList.contains("jdropdown-image")||D.target.classList.contains("jdropdown-description")?s.selectItem(D.target.parentNode):D.target.classList.contains("jdropdown-title")?s.selectItem(D.target.parentNode.parentNode):(D.target.classList.contains("jdropdown-close")||D.target.classList.contains("jdropdown-backdrop"))&&s.close()}},M.extractFromDom=function(D,h){var s=D;if(h||(h={}),D.getAttribute("multiple")&&(!h||h.multiple==null)&&(h.multiple=!0),D.getAttribute("placeholder")&&(!h||h.placeholder==null)&&(h.placeholder=D.getAttribute("placeholder")),D.getAttribute("data-autocomplete")&&(!h||h.autocomplete==null)&&(h.autocomplete=!0),(!h||h.width==null)&&(h.width=D.offsetWidth),D.value&&(!h||h.value==null)&&(h.value=D.value),!h||h.data==null){h.data=[];for(var z=0;z<D.children.length;z++)if(D.children[z].tagName=="OPTGROUP")for(var te=0;te<D.children[z].children.length;te++)h.data.push({value:D.children[z].children[te].value,text:D.children[z].children[te].textContent,group:D.children[z].getAttribute("label")});else h.data.push({value:D.children[z].value,text:D.children[z].textContent})}(!h||h.onchange==null)&&(h.onchange=function(H,R,F,q){h.multiple==!0?obj.items[R].classList.contains("jdropdown-selected")?s.options[R].setAttribute("selected","selected"):s.options[R].removeAttribute("selected"):s.value=q});var ne=document.createElement("div");return D.parentNode.insertBefore(ne,D),D.style.display="none",D=ne,{el:D,options:h}},M}var ke=ye();function me(M,D){if(M.picker)return M.picker.setOptions(D,!0);var h={type:"picker"};h.options={};var s=null,z=null,te=function(R){return R instanceof Element||R instanceof HTMLDocument},ne=function(){z.innerHTML="";for(var R=Object.keys(h.options.data),F=0;F<R.length;F++){var q=document.createElement("div");q.classList.add("jpicker-item"),q.setAttribute("role","option"),q.k=R[F],q.v=h.options.data[R[F]];var le=h.getLabel(R[F],q);te(le)?q.appendChild(le):q.innerHTML=le,z.appendChild(q)}};h.setOptions=function(R,F){var q={value:0,data:null,render:null,onchange:null,onmouseover:null,onselect:null,onopen:null,onclose:null,onload:null,width:null,header:!0,right:!1,bottom:!1,content:!1,columns:null,grid:null,height:null};R&&R.options&&(R.data=R.options);for(var le in q)R&&R.hasOwnProperty(le)?h.options[le]=R[le]:(typeof h.options[le]>"u"||F===!0)&&(h.options[le]=q[le]);return h.options.header===!1?s.style.display="none":s.style.display="",h.options.width?s.style.width=parseInt(h.options.width)+"px":s.style.width="",h.options.height?(z.style.maxHeight=h.options.height+"px",z.style.overflow="scroll"):z.style.overflow="",h.options.columns>0&&(h.options.grid?(z.classList.add("jpicker-grid"),z.style.gridTemplateColumns="repeat("+h.options.grid+", 1fr)"):(z.classList.add("jpicker-columns"),z.style.width=h.options.width?h.options.width:36*h.options.columns+"px")),isNaN(parseInt(h.options.value))&&(h.options.value=0),ne(),h.setValue(h.options.value),h},h.getValue=function(){return h.options.value},h.setValue=function(R,F){if(h.setLabel(R),h.options.value=String(R),M.value!=h.options.value&&(M.value=h.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value})),z.children[R]&&z.children[R].getAttribute("type")!=="generic"&&h.close(),F&&typeof h.options.onchange=="function"){var q=h.options.data[R];h.options.onchange(M,h,q,q,R,F)}},h.getLabel=function(R,F){var q=h.options.data[R]||null;return typeof h.options.render=="function"&&(q=h.options.render(q,F)),q},h.setLabel=function(R){var F;h.options.content?(F=document.createElement("i"),F.textContent=h.options.content,F.classList.add("material-icons")):F=h.getLabel(R,null),te(F)?(s.textContent="",s.appendChild(F)):s.innerHTML=F},h.open=function(){if(!M.classList.contains("jpicker-focus")){A(h,!0),M.classList.add("jpicker-focus"),M.focus();var R=0,F=0;z.style.marginLeft="";var q=s.getBoundingClientRect(),le=z.getBoundingClientRect();window.innerHeight<q.bottom+le.height||h.options.bottom?R=-1*(le.height+4):R=q.height+4,h.options.right===!0&&(F=-1*le.width+q.width),le.left+F<0&&(F=F+le.left+10),le.left+le.width>window.innerWidth&&(F=-1*(10+le.left+le.width-window.innerWidth)),z.style.marginTop=parseInt(R)+"px",z.style.marginLeft=parseInt(F)+"px",typeof h.options.onopen=="function"&&h.options.onopen(M,h)}},h.close=function(){M.classList.contains("jpicker-focus")&&(M.classList.remove("jpicker-focus"),A(h,!1),typeof h.options.onclose=="function"&&h.options.onclose(M,h))};var H=function(){let R=l.guid();M.classList.add("jpicker"),M.setAttribute("role","combobox"),M.setAttribute("aria-haspopup","listbox"),M.setAttribute("aria-expanded","false"),M.setAttribute("aria-controls",R),M.setAttribute("tabindex","0"),M.onmousedown=function(F){M.classList.contains("jpicker-focus")||h.open()},s=document.createElement("div"),s.classList.add("jpicker-header"),z=document.createElement("div"),z.setAttribute("id",R),z.setAttribute("role","listbox"),z.classList.add("jpicker-content"),z.onclick=function(F){var q=l.findElement(F.target,"jpicker-item");q&&q.parentNode===z&&h.setValue(q.k,F)},M.appendChild(s),M.appendChild(z),M.value=D.value||0,h.setOptions(D),typeof h.options.onload=="function"&&h.options.onload(M,h),M.change=h.setValue,M.val=function(F){if(F===void 0)return h.getValue();h.setValue(F)},M.picker=h};return H(),h}function Le(M,D){var h={type:"toolbar"};h.options={};var s={app:null,container:!1,badge:!1,title:!1,responsive:!1,maxWidth:null,bottom:!0,items:[]};for(var z in s)D&&D.hasOwnProperty(z)?h.options[z]=D[z]:h.options[z]=s[z];!M&&D.app&&D.app.el&&(M=document.createElement("div"),D.app.el.appendChild(M));var te=document.createElement("div");te.classList.add("jtoolbar-item"),te.classList.add("jtoolbar-arrow");var ne=document.createElement("div");ne.classList.add("jtoolbar-floating"),te.appendChild(ne),h.selectItem=function(R){for(var F=H.children,q=0;q<F.length;q++)R!=F[q]&&F[q].classList.remove("jtoolbar-selected");R.classList.add("jtoolbar-selected")},h.hide=function(){I.slideBottom(M,0,function(){M.style.display="none"})},h.show=function(){M.style.display="",I.slideBottom(M,1)},h.get=function(){return M},h.setBadge=function(R,F){H.children[R].children[1].firstChild.innerHTML=F},h.destroy=function(){toolbar.remove(),M.innerHTML=""},h.update=function(R,F){for(var q=0;q<H.children.length;q++){var le=H.children[q];typeof le.updateState=="function"&&le.updateState(M,h,le,R,F)}for(var q=0;q<ne.children.length;q++){var le=ne.children[q];typeof le.updateState=="function"&&le.updateState(M,h,le,R,F)}},h.create=function(R){H.innerHTML="";for(var F=0;F<R.length;F++){var q=document.createElement("div");if(q.classList.add("jtoolbar-item"),R[F].width&&(q.style.width=parseInt(R[F].width)+"px"),R[F].k&&(q.k=R[F].k),R[F].tooltip&&(q.setAttribute("title",R[F].tooltip),q.setAttribute("aria-label",R[F].tooltip)),R[F].id&&q.setAttribute("id",R[F].id),R[F].updateState&&(q.updateState=R[F].updateState),R[F].active&&q.classList.add("jtoolbar-active"),R[F].disabled&&q.classList.add("jtoolbar-disabled"),R[F].type=="select"||R[F].type=="dropdown")me(q,R[F]);else if(R[F].type=="divisor")q.classList.add("jtoolbar-divisor");else if(R[F].type=="label")q.classList.add("jtoolbar-label"),q.innerHTML=R[F].content;else{var le=document.createElement("i");if(typeof R[F].class>"u")le.classList.add("material-icons");else for(var he=R[F].class.split(" "),ue=0;ue<he.length;ue++)le.classList.add(he[ue]);if(le.innerHTML=R[F].content?R[F].content:"",q.setAttribute("role","button"),q.appendChild(le),h.options.badge==!0){var xe=document.createElement("div");xe.classList.add("jbadge");var Se=document.createElement("div");Se.innerHTML=R[F].badge?R[F].badge:"",xe.appendChild(Se),q.appendChild(xe)}if(R[F].title)if(h.options.title==!0){var De=document.createElement("span");De.innerHTML=R[F].title,q.appendChild(De)}else q.setAttribute("title",R[F].title);h.options.app&&R[F].route&&(q.route=R[F].route,q.onclick=function(){h.options.app.pages(this.route)},h.options.app.pages(R[F].route,{toolbarItem:q,closed:!0})),typeof R[F].render=="function"&&R[F].render(q,R[F])}R[F].onclick&&(q.onclick=R[F].onclick.bind(R[F],M,h,q)),H.appendChild(q)}setTimeout(function(){h.refresh()},0)},h.open=function(){te.classList.add("jtoolbar-arrow-selected");var R=M.getBoundingClientRect(),F=ne.getBoundingClientRect();F.bottom>window.innerHeight||h.options.bottom?ne.style.bottom="0":ne.style.removeProperty("bottom"),ne.style.right="0",te.children[0].focus(),A(h,!0)},h.close=function(){te.classList.remove("jtoolbar-arrow-selected"),A(h,!1)},h.refresh=function(){if(h.options.responsive==!0){var R=M.parentNode.getBoundingClientRect();h.options.maxWidth||(h.options.maxWidth=R.width);var F=parseInt(h.options.maxWidth);for(te.parentNode&&te.parentNode.removeChild(te);ne.firstChild;)H.appendChild(ne.firstChild);if(F<H.offsetWidth)for(F-=50;H.lastChild&&F<H.offsetWidth;)ne.insertBefore(H.lastChild,ne.firstChild);ne.children.length>0&&H.appendChild(te)}},h.setReadonly=function(R){R=R?"add":"remove",M.classList[R]("jtoolbar-disabled")},M.onclick=function(R){var F=l.findElement(R.target,"jtoolbar-item");F&&h.selectItem(F),R.target.classList.contains("jtoolbar-arrow")&&h.open()},window.addEventListener("resize",function(){h.refresh()}),M.classList.add("jtoolbar"),M.innerHTML="",h.options.container==!0&&M.classList.add("jtoolbar-container");var H=document.createElement("div");return M.appendChild(H),h.options.app&&M.classList.add("jtoolbar-mobile"),h.create(h.options.items),M.toolbar=h,h}let Ge=["html","body","address","span","div","h1","h2","h3","h4","h5","h6","p","b","i","blockquote","strong","em","ul","ol","li","a","code","pre","hr","br","img","figure","picture","figcaption","iframe","table","thead","tbody","tfoot","tr","th","td","caption","u","del","ins","sub","sup","small","mark","input","textarea","select","option","button","label","fieldset","legend","audio","video","abbr","cite","kbd","section","article","nav","aside","header","footer","main","details","summary","svg","line","source"],U=["width","height","align","border","src","tabindex"],Ee=["color","font-weight","font-size","background","background-color","margin"],ze=function(M,D){if(M.tagName&&Ge.indexOf(M.tagName.toLowerCase())===-1&&M.innerText&&(M.innerHTML=M.innerText),M.attributes&&M.attributes.length){let h=null,s=M.getAttribute("style");if(s){h=[];let te=s.split(";");for(let ne=0;ne<te.length;ne++){let H=te[ne].trim().split(":");if(Ee.indexOf(H[0].trim())>=0){let R=H.shift();H=H.join(":"),h.push(R+":"+H)}}}M.tagName.toUpperCase()==="IMG"&&(M.src?(M.setAttribute("tabindex","900"),D.push(M.src)):M.parentNode.removeChild(M));let z=[];for(let te=0;te<M.attributes.length;te++)z.push(M.attributes[te].name);z.length&&z.forEach(function(te){if(U.indexOf(te)===-1)M.removeAttribute(te);else{let ne=M.getAttribute(te);ne.indexOf("<")!==-1&&M.setAttribute(te,ne.replace("<","&#60;"))}}),M.style="",h&&h.length&&M.setAttribute("style",h.join(";"))}if(M.children.length)for(let h=M.children.length;h>0;h--)ze(M.children[h-1],D)};var Me=function(M,D){M&&(M=M.replace(new RegExp("<!--(.*?)-->","gsi"),""));let s=new DOMParser().parseFromString(M,"text/html");ze(s,D);let z=document.createElement("div");return z.innerHTML=s.firstChild.innerHTML,z};function Ae(){var M=(function(D,h){var s={type:"editor"};s.options={};var z={url:null,value:"",snippet:null,toolbar:!0,toolbarOnTop:!1,remoteParser:null,placeholder:null,filterPaste:!0,dropZone:!0,dropAsSnippet:!1,acceptImages:!0,acceptFiles:!1,maxFileSize:5e6,allowImageResize:!0,maxHeight:null,height:null,focus:!1,onclick:null,onfocus:null,onblur:null,onload:null,onkeyup:null,onkeydown:null,onchange:null,extensions:null,type:null};for(var te in z)h&&h.hasOwnProperty(te)?s.options[te]=h[te]:s.options[te]=z[te];var ne=null,H=null,R=[];s.el=D,typeof s.options.onclick=="function"&&(D.onclick=function(Q){s.options.onclick(D,s,Q)}),D.classList.add("jeditor-container");var F=document.createElement("div");F.className="jsnippet",F.setAttribute("contenteditable",!1);var q=document.createElement("div");if(q.className="jeditor-toolbar",s.editor=document.createElement("div"),s.editor.setAttribute("contenteditable",!0),s.editor.setAttribute("spellcheck",!1),s.editor.classList.add("jeditor"),s.options.placeholder&&s.editor.setAttribute("data-placeholder",s.options.placeholder),(s.options.maxHeight||s.options.height)&&(s.editor.style.overflowY="auto",s.options.maxHeight&&(s.editor.style.maxHeight=s.options.maxHeight),s.options.height&&(s.editor.style.height=s.options.height)),s.options.url)w({url:s.options.url,dataType:"html",success:function(Q){s.editor.innerHTML=Q,M.setCursor(s.editor,s.options.focus=="initial")}});else if(s.options.value)s.editor.innerHTML=s.options.value;else for(var le=0;le<D.children.length;le++)s.editor.appendChild(D.children[le]);D.innerHTML="";var he=function(Q){typeof s.options.onchange=="function"&&s.options.onchange(D,s,Q),s.options.value=s.getData(),D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))},ue=function(Q){let ce=[];var we=document.createElement("div");if(Me(Q,ce),ce.length)for(var Ie=0;Ie<ce.length;Ie++)s.addImage(ce[Ie])},xe=function(Q){var ce,we;if(window.getSelection&&(ce=window.getSelection(),ce.rangeCount)){we=ce.getRangeAt(0);var Ie=we.toString();we.deleteContents(),we.insertNode(Q),we.setStartAfter(Q),we.setEndAfter(Q),ce.removeAllRanges(),ce.addRange(we)}},Se=function(){var Q=null;if(Q=F.children[0]){Q.classList.contains("jslider-grid")||Q.classList.add("jslider-grid");var ce=Q.children.length;Q.setAttribute("data-number",ce>4?4:ce),ce>4?Q.setAttribute("data-total",ce-4):Q.removeAttribute("data-total")}},De=function(Q){F.innerHTML||s.appendSnippet({}),F.children[0].appendChild(Q),Se()};s.appendSnippet=function(Q){F.innerHTML="";for(var ce=["image","title","description","host","url"],we=0;we<ce.length;we++){var Ie=document.createElement("div");if(Ie.className="jsnippet-"+ce[we],Ie.setAttribute("data-k",ce[we]),F.appendChild(Ie),Q[ce[we]])if(ce[we]=="image"){Array.isArray(Q.image)||(Q.image=[Q.image]);for(var Je=0;Je<Q.image.length;Je++){var qe=document.createElement("img");qe.src=Q.image[Je],Ie.appendChild(qe)}}else Ie.innerHTML=Q[ce[we]]}s.editor.appendChild(document.createElement("br")),s.editor.appendChild(F)},s.setData=function(Q){typeof Q=="object"?s.editor.innerHTML=Q.content:s.editor.innerHTML=Q,s.options.focus&&M.setCursor(s.editor,!0),R=[]},s.getFiles=function(){for(var Q=s.editor.querySelectorAll(".jfile"),ce=[],we=0;we<Q.length;we++)R[Q[we].src]&&ce.push(R[Q[we].src]);return ce},s.getText=function(){return s.editor.innerText},s.getData=function(Q){if(Q){var ce={content:""};if(F.innerHTML){var we=0;ce.snippet={};for(var Ie=0;Ie<F.children.length;Ie++){var Je=F.children[Ie].getAttribute("data-k");if(Je)if(Je=="image"){ce.snippet.image||(ce.snippet.image=[]);for(var qe=0;qe<F.children[Ie].children.length;qe++)ce.snippet.image.push(F.children[Ie].children[qe].getAttribute("src"))}else ce.snippet[Je]=F.children[Ie].innerHTML}}var Pe=Object.keys(R);if(Pe.length){ce.files=[];for(var Ie=0;Ie<Pe.length;Ie++)ce.files.push(R[Pe[Ie]])}var lt=document.createElement("div");lt.innerHTML=s.editor.innerHTML;var dt=lt.querySelector(".jsnippet");dt&&dt.remove();var xt=lt.innerHTML;xt=xt.replace(/<br>/g,`
`),xt=xt.replace(/<\/div>/g,`</div>
`),xt=xt.replace(/<(?:.|\n)*?>/gm,""),ce.content=xt.trim(),X("getData",ce)}else var ce=s.editor.innerHTML;return ce},s.reset=function(){s.editor.innerHTML="",F.innerHTML="",R=[]},s.addPdf=function(Q){if(Q.result.substr(0,4)!="data")console.error("Invalid source");else{var ce=document.createElement("canvas");ce.width=60,ce.height=60;var we=new Image,Ie=ce.getContext("2d");Ie.drawImage(we,0,0,ce.width,ce.height),ce.toBlob(function(Je){var qe=document.createElement("img");qe.src=window.URL.createObjectURL(Je),qe.title=Q.name,qe.className="jfile pdf",R[qe.src]={file:qe.src,extension:"pdf",content:Q.result},document.execCommand("insertHtml",!1,qe.outerHTML)})}},s.addImage=function(Q,ce){if(s.options.acceptImages)if(Q||(Q=""),Q.substr(0,4)!="data"&&!s.options.remoteParser)console.error("remoteParser not defined in your initialization");else{if(Q.substr(0,4)=="data"){var we=Q.split(";");we=we[0].split("/"),we=we[1]}else{var we=Q.substr(Q.lastIndexOf(".")+1);Q=s.options.remoteParser+Q}var Ie=new Image;Ie.onload=function(){var qe=document.createElement("canvas");qe.width=Ie.width,qe.height=Ie.height;var Pe=qe.getContext("2d");Pe.drawImage(Ie,0,0,qe.width,qe.height),qe.toBlob(function(lt){var dt=document.createElement("img");dt.src=window.URL.createObjectURL(lt),dt.classList.add("jfile"),dt.setAttribute("tabindex","900"),dt.setAttribute("width",Ie.width),dt.setAttribute("height",Ie.height),R[dt.src]={file:dt.src,extension:we,content:qe.toDataURL()},s.options.dropAsSnippet||ce?(De(dt),R[dt.src].snippet=!0):document.execCommand("insertHtml",!1,dt.outerHTML),he()})},Ie.src=Q}},s.addFile=function(Q){for(var ce=[],we=0;we<Q.length;we++)if(Q[we].size>s.options.maxFileSize)alert("The file is too big");else{var Ie=Q[we].type.split("/");Ie[0]=="image"?Ie=1:Ie[1]=="pdf"?Ie=2:Ie=0,Ie?(ce[we]=new FileReader,ce[we].index=we,ce[we].type=Ie,ce[we].name=Q[we].name,ce[we].date=Q[we].lastModified,ce[we].size=Q[we].size,ce[we].addEventListener("load",function(Je){Je.target.type==2?s.options.acceptFiles==!0&&s.addPdf(Je.target):s.addImage(Je.target.result)},!1),ce[we].readAsDataURL(Q[we])):alert("The extension is not allowed")}},s.destroy=function(){s.editor.removeEventListener("mouseup",G),s.editor.removeEventListener("mousedown",pe),s.editor.removeEventListener("mousemove",se),s.editor.removeEventListener("keyup",N),s.editor.removeEventListener("keydown",O),s.editor.removeEventListener("dragstart",We),s.editor.removeEventListener("dragenter",be),s.editor.removeEventListener("dragover",de),s.editor.removeEventListener("drop",je),s.editor.removeEventListener("paste",Xe),s.editor.removeEventListener("blur",W),s.editor.removeEventListener("focus",K),D.editor=null,D.classList.remove("jeditor-container"),q.remove(),F.remove(),s.editor.remove()},s.upload=function(){l.click(s.file)};var Oe=function(Q){var ce=window.getSelection(),we=document.createRange();we.selectNode(Q),ce.addRange(we)},Xe=function(Q){if(s.options.filterPaste==!0){if(Q.clipboardData||Q.originalEvent.clipboardData)var ce=(Q.originalEvent||Q).clipboardData.getData("text/html"),we=(Q.originalEvent||Q).clipboardData.getData("text/plain"),Ie=(Q.originalEvent||Q).clipboardData.files;else if(window.clipboardData)var ce=window.clipboardData.getData("Html"),we=window.clipboardData.getData("Text"),Ie=window.clipboardData.files;if(Ie.length)s.addFile(Ie);else if(!ce)ce=we.split(`\r
`),Q.target.innerText?(ce=ce.map(function(Pe){return"<div>"+Pe+"</div>"}),document.execCommand("insertText",!1,ce.join(""))):ce.map(function(Pe){var lt=document.createElement("div");lt.innerText=Pe,s.editor.appendChild(lt)});else{let Pe=[];var Je=Me(ce,Pe);if(Pe.length)for(var qe=0;qe<Pe.length;qe++)s.addImage(Pe[qe]);document.execCommand("insertHtml",!1,Je.innerHTML)}Q.preventDefault()}},We=function(Q){H&&H.e&&Q.preventDefault()},be=function(Q){H||s.options.dropZone==!1||(D.classList.add("jeditor-dragging"),Q.preventDefault())},de=function(Q){H||s.options.dropZone==!1||(ne&&clearTimeout(ne),ne=setTimeout(function(){D.classList.remove("jeditor-dragging")},100),Q.preventDefault())},je=function(Q){if(!(H||s.options.dropZone===!1)){let ce=null;document.caretRangeFromPoint?ce=document.caretRangeFromPoint(Q.clientX,Q.clientY):Q.rangeParent&&(ce=document.createRange(),ce.setStart(Q.rangeParent,Q.rangeOffset));let we=window.getSelection();we.removeAllRanges(),we.addRange(ce),we.anchorNode.parentNode.focus();let Ie=(Q.originalEvent||Q).dataTransfer.getData("text/html"),Je=(Q.originalEvent||Q).dataTransfer.getData("text/plain"),qe=(Q.originalEvent||Q).dataTransfer.files;qe.length?s.addFile(qe):Je&&ue(Ie),D.classList.remove("jeditor-dragging"),Q.preventDefault()}},W=function(Q){X("onevent",Q),he(Q),typeof s.options.onblur=="function"&&s.options.onblur(D,s,Q)},K=function(Q){typeof s.options.onfocus=="function"&&s.options.onfocus(D,s,Q)},N=function(Q){s.editor.innerHTML||(s.editor.innerHTML="<div><br></div>"),typeof s.options.onkeyup=="function"&&s.options.onkeyup(D,s,Q)},O=function(Q){if(X("onevent",Q),Q.key=="Delete"&&Q.target.tagName=="IMG"){var ce=Q.target.parentNode;Oe(Q.target),ce.classList.contains("jsnippet-image")&&Se()}typeof s.options.onkeydown=="function"&&s.options.onkeydown(D,s,Q)},G=function(Q){if(H&&H.e&&(H.e.classList.remove("resizing"),H.e.changed==!0)){var ce=H.e.cloneNode();ce.width=parseInt(H.e.style.width)||H.e.getAttribute("width"),ce.height=parseInt(H.e.style.height)||H.e.getAttribute("height"),H.e.style.width="",H.e.style.height="",Oe(H.e),document.execCommand("insertHtml",!1,ce.outerHTML)}H=!1},pe=function(Q){var ce=function(qe){var Pe=qe.getBoundingClientRect();Pe.width-(Q.clientX-Pe.left)<40&&Q.clientY-Pe.top<40&&(qe.innerHTML="",qe.remove())};if(Q.target.tagName=="IMG")if(Q.target.style.cursor){var we=Q.target.getBoundingClientRect();H={e:Q.target,x:Q.clientX,y:Q.clientY,w:we.width,h:we.height,d:Q.target.style.cursor},Q.target.getAttribute("width")||Q.target.setAttribute("width",we.width),Q.target.getAttribute("height")||Q.target.setAttribute("height",we.height);var Ie=window.getSelection();if(Ie.rangeCount)for(var Je=0;Je<Ie.rangeCount;Je++)Ie.removeRange(Ie.getRangeAt(Je));Q.target.classList.add("resizing")}else H=!0;else Q.target.classList.contains("jsnippet")?ce(Q.target):Q.target.parentNode.classList.contains("jsnippet")&&ce(Q.target.parentNode),H=!0},se=function(Q){if(Q.target.tagName=="IMG"&&!Q.target.parentNode.classList.contains("jsnippet-image")&&s.options.allowImageResize==!0&&Q.target.getAttribute("tabindex")){var ce=Q.target.getBoundingClientRect();Q.clientY-ce.top<5?ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="ne-resize":Q.clientX-ce.left<5?Q.target.style.cursor="nw-resize":Q.target.style.cursor="n-resize":ce.height-(Q.clientY-ce.top)<5?ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="se-resize":Q.clientX-ce.left<5?Q.target.style.cursor="sw-resize":Q.target.style.cursor="s-resize":ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="e-resize":Q.clientX-ce.left<5?Q.target.style.cursor="w-resize":Q.target.style.cursor=""}if(Q.which==1&&H&&H.d){if(H.d=="e-resize"||H.d=="ne-resize"||H.d=="se-resize")if(H.e.style.width=H.w+(Q.clientX-H.x),Q.shiftKey){var we=(Q.clientX-H.x)*(H.h/H.w);H.e.style.height=H.h+we}else var we=null;we||(H.d=="s-resize"||H.d=="se-resize"||H.d=="sw-resize")&&(Q.shiftKey||(H.e.style.height=H.h+(Q.clientY-H.y))),H.e.changed=!0}},X=function(Q,ce){if(s.options.extensions){var we=Object.keys(s.options.extensions);if(we.length)for(var Ie=0;Ie<we.length;Ie++)s.options.extensions[we[Ie]]&&typeof s.options.extensions[we[Ie]][Q]=="function"&&s.options.extensions[we[Ie]][Q].call(s,ce)}},Ce=function(){if(s.options.extensions){var Q=Object.keys(s.options.extensions);if(Q.length)for(var ce=0;ce<Q.length;ce++)s.options.extensions[Q[ce]]&&typeof s.options.extensions[Q[ce]]=="function"&&(s.options.extensions[Q[ce]]=s.options.extensions[Q[ce]](D,s))}};if(document.addEventListener("mouseup",G),document.addEventListener("mousemove",se),s.editor.addEventListener("mousedown",pe),s.editor.addEventListener("keyup",N),s.editor.addEventListener("keydown",O),s.editor.addEventListener("dragstart",We),s.editor.addEventListener("dragenter",be),s.editor.addEventListener("dragover",de),s.editor.addEventListener("drop",je),s.editor.addEventListener("paste",Xe),s.editor.addEventListener("focus",K),s.editor.addEventListener("blur",W),D.appendChild(s.editor),s.options.snippet&&s.appendSnippet(s.options.snippet),s.options.toolbar){if(Array.isArray(s.options.toolbar))var Ne={container:!0,responsive:!0,items:s.options.toolbar};else if(s.options.toolbar===!0)var Ne={container:!0,responsive:!0,items:[]};else var Ne=s.options.toolbar;Ne.items&&Ne.items.length||(Ne.items=M.getDefaultToolbar(s)),s.options.toolbarOnTop?(D.classList.add("toolbar-on-top"),D.insertBefore(q,D.firstChild)):(s.editor.style.padding="15px",D.appendChild(q)),Le(q,Ne),q.addEventListener("click",function(){s.editor.focus()})}return s.file=document.createElement("input"),s.file.style.display="none",s.file.type="file",s.file.setAttribute("accept","image/*"),s.file.onchange=function(){s.addFile(this.files)},D.appendChild(s.file),s.options.focus&&M.setCursor(s.editor,s.options.focus=="initial"),D.change=s.setData,D.val=function(Q){if(Q===void 0){var ce=D.getAttribute("data-html")!=="true";return s.getData(ce)}else s.setData(Q)},Ce(),D.editor=s,typeof s.options.onload=="function"&&s.options.onload(D,s,s.editor),s});return M.setCursor=function(D,h){D.focus(),document.execCommand("selectAll");var s=window.getSelection(),z=s.getRangeAt(0);if(h==!0)var te=z.startContainer,ne=0;else var te=z.endContainer,ne=te.length;z.setStart(te,ne),z.setEnd(te,ne),s.removeAllRanges(),s.addRange(z)},M.getDefaultToolbar=function(D){var h=function(z,te,ne){if(!ne.color){var H=null,R=ie(ne,{onchange:function(F,q){ne.k==="color"?document.execCommand("foreColor",!1,q):document.execCommand("backColor",!1,q)}});ne.color.open()}},s=[];return s.push({content:"undo",onclick:function(){document.execCommand("undo")}}),s.push({content:"redo",onclick:function(){document.execCommand("redo")}}),s.push({type:"divisor"}),D.options.toolbarOnTop&&(s.push({type:"select",width:"140px",options:["Default","Verdana","Arial","Courier New"],render:function(z){return'<span style="font-family:'+z+'">'+z+"</span>"},onchange:function(z,te,ne,H,R){document.execCommand("fontName",!1,H)}}),s.push({type:"select",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(z){return'<span style="font-size:'+z+'">'+z+"</span>"},onchange:function(z,te,ne,H,R){document.execCommand("fontSize",!1,parseInt(R)+1)}}),s.push({type:"select",options:["format_align_left","format_align_center","format_align_right","format_align_justify"],render:function(z){return'<i class="material-icons">'+z+"</i>"},onchange:function(z,te,ne,H,R){var F=["JustifyLeft","justifyCenter","justifyRight","justifyFull"];document.execCommand(F[R])}}),s.push({type:"divisor"}),s.push({content:"format_color_text",k:"color",onclick:h}),s.push({content:"format_color_fill",k:"background-color",onclick:h})),s.push({content:"format_bold",onclick:function(z,te,ne){document.execCommand("bold"),document.queryCommandState("bold")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({content:"format_italic",onclick:function(z,te,ne){document.execCommand("italic"),document.queryCommandState("italic")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({content:"format_underline",onclick:function(z,te,ne){document.execCommand("underline"),document.queryCommandState("underline")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({type:"divisor"}),s.push({content:"format_list_bulleted",onclick:function(z,te,ne){document.execCommand("insertUnorderedList"),document.queryCommandState("insertUnorderedList")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({content:"format_list_numbered",onclick:function(z,te,ne){document.execCommand("insertOrderedList"),document.queryCommandState("insertOrderedList")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({content:"format_indent_increase",onclick:function(z,te,ne){document.execCommand("indent",!0,null),document.queryCommandState("indent")?ne.classList.add("selected"):ne.classList.remove("selected")}}),s.push({content:"format_indent_decrease",onclick:function(z,te,ne){document.execCommand("outdent"),document.queryCommandState("outdent")?ne.classList.add("selected"):ne.classList.remove("selected")}}),D.options.toolbarOnTop&&(s.push({type:"divisor"}),s.push({content:"photo",onclick:function(){D.upload()}}),s.push({type:"select",content:"table_view",columns:8,grid:8,right:!0,options:["0x0","1x0","2x0","3x0","4x0","5x0","6x0","7x0","0x1","1x1","2x1","3x1","4x1","5x1","6x1","7x1","0x2","1x2","2x2","3x2","4x2","5x2","6x2","7x2","0x3","1x3","2x3","3x3","4x3","5x3","6x3","7x3","0x4","1x4","2x4","3x4","4x4","5x4","6x4","7x4","0x5","1x5","2x5","3x5","4x5","5x5","6x5","7x5","0x6","1x6","2x6","3x6","4x6","5x6","6x6","7x6","0x7","1x7","2x7","3x7","4x7","5x7","6x7","7x7"],render:function(z,te){te&&(te.onmouseover=this.onmouseover,z=z.split("x"),te.setAttribute("data-x",z[0]),te.setAttribute("data-y",z[1]));var ne=document.createElement("div");return te.style.margin="1px",te.style.border="1px solid #ddd",ne},onmouseover:function(z){for(var te=parseInt(z.target.getAttribute("data-x")),ne=parseInt(z.target.getAttribute("data-y")),H=0;H<z.target.parentNode.children.length;H++){var R=z.target.parentNode.children[H],F=parseInt(R.getAttribute("data-x")),q=parseInt(R.getAttribute("data-y"));F<=te&&q<=ne?(R.style.backgroundColor="#cae1fc",R.style.borderColor="#2977ff"):(R.style.backgroundColor="",R.style.borderColor="#ddd")}},onchange:function(z,te,ne){ne=ne.split("x");for(var H=document.createElement("table"),R=document.createElement("tbody"),F=0;F<=ne[1];F++){for(var q=document.createElement("tr"),le=0;le<=ne[0];le++){var he=document.createElement("td");he.innerHTML="",q.appendChild(he)}R.appendChild(q)}H.appendChild(R),H.setAttribute("width","100%"),H.setAttribute("cellpadding","6"),H.setAttribute("cellspacing","0"),document.execCommand("insertHTML",!1,H.outerHTML)}})),s},M}var Re=Ae();function Te(){var M=(function(D,h){var s={};s.options={};var z={type:"big",title:"Untitled",width:510,height:472};for(var te in z)h&&h.hasOwnProperty(te)?s.options[te]=h[te]:s.options[te]=z[te];var ne=function(){for(var F=document.createElement("div");D.children[0];)F.appendChild(D.children[0]);for(s.content=document.createElement("div"),s.content.className="jfloating_content",s.content.innerHTML=D.innerHTML;F.children[0];)s.content.appendChild(F.children[0]);s.container=document.createElement("div"),s.container.className="jfloating",s.container.appendChild(s.content),s.options.title?s.container.setAttribute("title",s.options.title):s.container.classList.add("no-title"),s.options.width&&(s.container.style.width=parseInt(s.options.width)+"px"),s.options.height&&(s.container.style.height=parseInt(s.options.height)+"px"),D.innerHTML="",D.appendChild(s.container)},H=function(){s.container&&s.container.addEventListener("click",function(F){var q=F.target.getBoundingClientRect();if(F.target.classList.contains("jfloating")){if(F.changedTouches&&F.changedTouches[0])var le=F.changedTouches[0].clientX,he=F.changedTouches[0].clientY;else var le=F.clientX,he=F.clientY;q.width-(le-q.left)<50&&he-q.top<50?setTimeout(function(){s.close()},100):s.setState()}})},R=function(){s.container.classList.add("jfloating-"+s.options.type)};return s.state={isMinized:!1},s.setState=function(){s.state.isMinized?s.container.classList.remove("jfloating-minimized"):s.container.classList.add("jfloating-minimized"),s.state.isMinized=!s.state.isMinized},s.close=function(){Components.elements.splice(M.elements.indexOf(s.container),1),s.updatePosition(),D.remove()},s.updatePosition=function(){for(var F=0;F<M.elements.length;F++){var q=M.elements[F],le=M.elements[F-1];q.style.right=F*(le?le.offsetWidth:q.offsetWidth)*1.01+"px"}},s.init=function(){ne(),H(),R(),M.elements.push(s.container),s.updatePosition(),D.floating=s},s.init(),s});return M.elements=[],M}var Be=Te();function Ue(){let M=function(H){return!isNaN(H)&&H!==null&&(typeof H!="string"||H.trim()!=="")},D={between:function(H,R){return H>=R[0]&&H<=R[1]},"not between":function(H,R){return H<R[0]||H>R[1]},"<":function(H,R){return H<R[0]},"<=":function(H,R){return H<=R[0]},">":function(H,R){return H>R[0]},">=":function(H,R){return H>=R[0]},"=":function(H,R){return H==R[0]},"!=":function(H,R){return H!=R[0]}},h={"valid date":function(){return!0},"=":function(H,R){return H===R[0]},"!=":function(H,R){return H!==R[0]},"<":function(H,R){return H<R[0]},"<=":function(H,R){return H<=R[0]},">":function(H,R){return H>R[0]},">=":function(H,R){return H>=R[0]},between:function(H,R){return H>=R[0]&&H<=R[1]},"not between":function(H,R){return H<R[0]||H>R[1]}},s={contains:function(H,R){return H.includes(R[0])},"not contains":function(H,R){return!H.includes(R[0])},"begins with":function(H,R){return H.startsWith(R[0])},"ends with":function(H,R){return H.endsWith(R[0])},"=":function(H,R){return H===R[0]},"!=":function(H,R){return H!==R[0]},"valid email":function(H){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return R.test(H)},"valid url":function(H){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return R.test(H)}},z=function(H,R){return typeof z[R.type]=="function"?R.allowBlank&&(typeof H>"u"||H===""||H===null)?!0:z[R.type].call(this,H,R):null};z.url=function(H){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return!!R.test(H)},z.email=function(H){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return!!(H&&R.test(H))},z.required=function(H){return!!(H&&H.trim())},z.empty=function(H){return typeof H>"u"||H===null||typeof H=="string"&&!H.toString().trim()},z["not exist"]=z.empty,z.notEmpty=function(H){return!z.empty(H)},z.exist=z.notEmpty,z.number=function(H,R){if(!M(H))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let F=R.value.map(function(q){return parseFloat(q)});return D[R.criteria](H,F)},z.login=function(H){let R=new RegExp(/^[a-zA-Z0-9._-]+$/);return!!(H&&R.test(H))},z.list=function(H,R){let F=typeof H;if(F!=="string"&&F!=="number")return!1;let q;return typeof R.value[0]=="string"?R.source?q=R.source:q=R.value[0].split(","):q=R.value[0],Array.isArray(q)?q.findIndex(function(he){return he==H})>-1:!1};let te=function(){let H=new Date;return H.setHours(0,0,0,0),H},ne={"one year ago":function(){let H=te();return H.setFullYear(H.getFullYear()-1),H},"one month ago":function(){let H=te();return H.setMonth(H.getMonth()-1),H},"one week ago":function(){let H=te();return H.setDate(H.getDate()-7),H},yesterday:function(){let H=te();return H.setDate(H.getDate()-1),H},today:te,tomorrow:function(){let H=te();return H.setDate(H.getDate()+1),H}};return z.date=function(H,R){if(M(H)&&H>0&&H<1e6&&(H=k.numToDate(H)),new Date(H)=="Invalid Date")return!1;if(!R||!R.criteria)return!0;if(!h[R.criteria])return!1;let F=R.value.map(function(q){return typeof q=="string"&&ne[q]?ne[q]().getTime():new Date(q).getTime()});return h[R.criteria](new Date(H).getTime(),F)},z.text=function(H,R){if(typeof H>"u"||H===null)H="";else if(typeof H!="string")return!1;return!R||!R.criteria?!0:s[R.criteria]?s[R.criteria](H,R.value):!1},z.textLength=function(H,R){let F;return typeof H=="string"?F=H.length:typeof H<"u"&&H!==null&&typeof H.toString=="function"?F=H.toString().length:F=0,z.number(F,R)},z.time=function(H,R){if(!M(H))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let F=R.value.map(function(q){return parseInt(parseFloat(q)*10**17)/10**17});return D[R.criteria](parseInt(parseFloat(H)*10**17)/10**17,F)},z}var Ve=Ue();function Ze(){var M=(function(D,h){var s={};s.options={};var z={url:null,message:"Are you sure? There are unsaved information in your form",ignore:!1,currentHash:null,submitButton:null,validations:null,onbeforeload:null,onload:null,onbeforesave:null,onsave:null,onbeforeremove:null,onremove:null,onerror:function(R,F){alert(F)}};for(var te in z)h&&h.hasOwnProperty(te)?s.options[te]=h[te]:s.options[te]=z[te];s.options.validations||(s.options.validations={}),s.options.submitButton||(s.options.submitButton=D.querySelector("input[type=submit]")),s.options.submitButton&&s.options.url&&(s.options.submitButton.onclick=function(){s.save()}),s.options.validations.email||(s.options.validations.email=Ve.email),s.options.validations.length||(s.options.validations.length=Ve.length),s.options.validations.required||(s.options.validations.required=Ve.required),s.setUrl=function(R){s.options.url=R},s.load=function(){w({url:s.options.url,method:"GET",dataType:"json",queue:!0,success:function(R){if(typeof s.options.onbeforeload=="function"){var F=s.options.onbeforeload(D,R);F&&(R=F)}M.setElements(D,R),typeof s.options.onload=="function"&&s.options.onload(D,R)}})},s.save=function(){var R=s.validate();if(R)s.options.onerror(D,R);else{var F=M.getElements(D,!0);if(typeof s.options.onbeforesave=="function"){var F=s.options.onbeforesave(D,F);if(F===!1)return}w({url:s.options.url,method:"POST",dataType:"json",data:F,success:function(q){typeof s.options.onsave=="function"&&s.options.onsave(D,F,q)}})}},s.remove=function(){if(typeof s.options.onbeforeremove=="function"){var R=s.options.onbeforeremove(D,s);if(R===!1)return!1}w({url:s.options.url,method:"DELETE",dataType:"json",success:function(F){typeof s.options.onremove=="function"&&s.options.onremove(D,s,F),s.reset()}})};var ne=function(R){R.classList.add("error"),s.options.submitButton&&s.options.submitButton.setAttribute("disabled",!0);var F=R.getAttribute("data-error")||"There is an error in the form";return R.setAttribute("title",F),F},H=function(R){var F=!1;R.classList.remove("error"),R.removeAttribute("title");for(var q=D.querySelectorAll("input, select, textarea, div[name]"),le=0;le<q.length;le++)q[le].getAttribute("data-validation")&&q[le].classList.contains("error")&&(F=!0);s.options.submitButton&&(F?s.options.submitButton.setAttribute("disabled",!0):s.options.submitButton.removeAttribute("disabled"))};return s.validateElement=function(R){var F=!1,q=M.getValue(R),le=R.getAttribute("data-validation");return typeof s.options.validations[le]=="function"&&!s.options.validations[le](q,R)?F=ne(R):R.classList.contains("error")&&H(R),F},s.reset=function(){for(var R=null,F=D.querySelectorAll("input, select, textarea, div[name]"),q=0;q<F.length;q++)(R=F[q].getAttribute("name"))&&(F[q].type=="checkbox"||F[q].type=="radio"?F[q].checked=!1:typeof F[q].val=="function"?F[q].val(""):F[q].value="")},s.validate=function(){for(var R=[],F=D.querySelectorAll("input, select, textarea, div[name]"),q=0;q<F.length;q++)if(F[q].getAttribute("data-validation")){var le=s.validateElement(F[q]);le&&R.push(le)}return R.length>0?R.join("<br>"):!1},s.getError=function(){return!!s.validation()},s.setHash=function(){return s.getHash(M.getElements(D))},s.getHash=function(R){var F=0,q,le;if(R.length===0)return F;for(q=0;q<R.length;q++)le=R.charCodeAt(q),F=(F<<5)-F+le,F|=0;return F},s.isChanged=function(){var R=s.setHash();return s.options.currentHash!=R},s.resetTracker=function(){s.options.currentHash=s.setHash(),s.options.ignore=!1},s.setIgnore=function(R){s.options.ignore=!!R},setTimeout(function(){s.options.currentHash=s.setHash()},1e3),D.addEventListener("keyup",function(R){R.target.getAttribute("data-validation")&&s.validateElement(R.target)}),M.hasEvents||(window.addEventListener("beforeunload",function(R){if(s.isChanged()&&s.options.ignore==!1){var F=s.options.message?s.options.message:"o/";return F?(typeof R>"u"&&(R=window.event),R&&(R.returnValue=F),F):void 0}}),M.hasEvents=!0),D.form=s,s});return M.getValue=function(D){var h=null;if(D.type=="checkbox")D.checked==!0&&(h=D.value||!0);else if(D.type=="radio")D.checked==!0&&(h=D.value);else if(D.type=="file")h=D.files;else if(D.tagName=="select"&&D.multiple==!0){h=[];for(var s=D.querySelectorAll("options[selected]"),z=0;z<s.length;z++)h.push(s[z].value)}else typeof D.val=="function"?h=D.val():h=D.value||"";return h},M.getElements=function(D,h){for(var s={},z=null,te=D.querySelectorAll("input, select, textarea, div[name]"),ne=0;ne<te.length;ne++)(z=te[ne].getAttribute("name"))&&(s[z]=M.getValue(te[ne])||"");return h==!0?s:JSON.stringify(s)},M.setElements=function(D,h){for(var s=null,z=null,te=D.querySelectorAll("input, select, textarea, div[name]"),ne=0;ne<te.length;ne++){var H=te[ne].getAttribute("type");if(s=te[ne].getAttribute("name")){if(s=s.replace(new RegExp(/\[(.*?)\]/ig),".$1"),z=null,s.match(/\./)){var R=f.call(h,s)||"";typeof R<"u"&&(z=R)}else typeof h[s]<"u"&&(z=h[s]);z!==null&&(H=="checkbox"||H=="radio"?te[ne].checked=!!z:H=="file"||(typeof te[ne].val=="function"?te[ne].val(z):te[ne].value=z))}}},M}var et=Ze();function ct(){var M=function(){var h=null,s=function(H){if(H.which==27)for(var R=document.querySelectorAll(".jmodal"),F=0;F<R.length;F++)R[F].parentNode.modal.close()},z=function(H){let R=H.composedPath();var F=l.findElement(R[0],"jmodal");if(F){var q=F.getBoundingClientRect();if(H.changedTouches&&H.changedTouches[0])var le=H.changedTouches[0].clientX,he=H.changedTouches[0].clientY;else var le=H.clientX,he=H.clientY;q.width-(le-q.left)<50&&he-q.top<50&&F.parentNode.modal.close()}h&&(h.element.style.cursor="auto",h=null)},te=function(H){let R=H.composedPath();var F=l.findElement(R[0],"jmodal");if(F){var q=F.getBoundingClientRect();if(H.changedTouches&&H.changedTouches[0])var le=H.changedTouches[0].clientX,he=H.changedTouches[0].clientY;else var le=H.clientX,he=H.clientY;q.width-(le-q.left)<50&&he-q.top<50||he-q.top<50&&(document.selection?document.selection.empty():window.getSelection&&window.getSelection().removeAllRanges(),h={left:q.left,top:q.top,x:H.clientX,y:H.clientY,width:q.width,height:q.height,element:F})}},ne=function(H){if(h){if(H=H||window.event,H.buttons)var R=H.buttons;else if(H.button)var R=H.button;else var R=H.which;R?(h.element.style.top=h.top+(H.clientY-h.y)+h.height/2+"px",h.element.style.left=h.left+(H.clientX-h.x)+h.width/2+"px",h.element.style.cursor="move"):h.element.style.cursor="auto"}};document.addEventListener("keydown",s),document.addEventListener("mouseup",z),document.addEventListener("mousedown",te),document.addEventListener("mousemove",ne)},D=(function(h,s){var z={};z.options={};var te={url:null,onopen:null,onclose:null,onload:null,closed:!1,width:null,height:null,title:null,padding:null,backdrop:!0,icon:null};for(var ne in te)s&&s.hasOwnProperty(ne)?z.options[ne]=s[ne]:z.options[ne]=te[ne];!z.options.title&&h.getAttribute("title")&&(z.options.title=h.getAttribute("title"));for(var H=document.createElement("div");h.children[0];)H.appendChild(h.children[0]);for(z.title=document.createElement("div"),z.title.className="jmodal_title",z.options.icon&&z.title.setAttribute("data-icon",z.options.icon),z.content=document.createElement("div"),z.content.className="jmodal_content",z.content.innerHTML=h.innerHTML;H.children[0];)z.content.appendChild(H.children[0]);if(z.container=document.createElement("div"),z.container.className="jmodal",z.container.appendChild(z.title),z.container.appendChild(z.content),z.options.padding&&(z.content.style.padding=z.options.padding),z.options.width&&(z.container.style.width=z.options.width),z.options.height&&(z.container.style.height=z.options.height),z.options.title){var R=document.createElement("h4");R.innerText=z.options.title,z.title.appendChild(R)}if(h.innerHTML="",h.style.display="none",h.appendChild(z.container),z.options.backdrop){var F=document.createElement("div");F.className="jmodal_backdrop",F.onclick=function(){z.close()},h.appendChild(F)}return z.open=function(){h.style.display="block";var q=z.container.getBoundingClientRect();l.getWindowWidth()<q.width?(z.container.style.top="",z.container.style.left="",z.container.classList.add("jmodal_fullscreen"),I.slideBottom(z.container,1)):z.options.backdrop&&(F.style.display="block"),typeof z.options.onopen=="function"&&z.options.onopen(h,z)},z.resetPosition=function(){z.container.style.top="",z.container.style.left=""},z.isOpen=function(){return h.style.display!="none"},z.close=function(){z.isOpen()&&(h.style.display="none",z.options.backdrop&&(F.style.display=""),z.container.classList.remove("jmodal_fullscreen"),typeof z.options.onclose=="function"&&z.options.onclose(h,z))},z.options.url?w({url:z.options.url,method:"GET",dataType:"text/html",success:function(q){z.content.innerHTML=q,z.options.closed||z.open(),typeof z.options.onload=="function"&&z.options.onload(z)}}):(z.options.closed||z.open(),typeof z.options.onload=="function"&&z.options.onload(z)),h.modal=z,M(),M=function(){},z});return D}var at=ct();function kt(){var M=function(D){var h={};h.options={};var s={icon:null,name:"Notification",date:null,error:null,title:null,message:null,timeout:4e3,autoHide:!0,closeable:!0};for(var z in s)D&&D.hasOwnProperty(z)?h.options[z]=D[z]:h.options[z]=s[z];var te=document.createElement("div");te.className="jnotification",h.options.error&&te.classList.add("jnotification-error");var ne=document.createElement("div");ne.className="jnotification-container",te.appendChild(ne);var H=document.createElement("div");H.className="jnotification-header",ne.appendChild(H);var R=document.createElement("div");if(R.className="jnotification-image",H.appendChild(R),h.options.icon){var F=document.createElement("img");F.src=h.options.icon,R.appendChild(F)}var q=document.createElement("div");if(q.className="jnotification-name",q.innerHTML=h.options.name,H.appendChild(q),h.options.closeable==!0){var le=document.createElement("div");le.className="jnotification-close",le.onclick=function(){h.hide()},H.appendChild(le)}var he=document.createElement("div");he.className="jnotification-date",H.appendChild(he);var ue=document.createElement("div");if(ue.className="jnotification-content",ne.appendChild(ue),h.options.title){var xe=document.createElement("div");xe.className="jnotification-title",xe.innerHTML=h.options.title,ue.appendChild(xe)}var Se=document.createElement("div");if(Se.className="jnotification-message",Se.innerHTML=h.options.message,ue.appendChild(Se),h.show=function(){document.body.appendChild(te),l.getWindowWidth()>800?I.fadeIn(te):I.slideTop(te,1)},h.hide=function(){l.getWindowWidth()>800?I.fadeOut(te,function(){te.parentNode&&(te.parentNode.removeChild(te),De&&clearTimeout(De))}):I.slideTop(te,0,function(){te.parentNode&&(te.parentNode.removeChild(te),De&&clearTimeout(De))})},h.show(),h.options.autoHide==!0)var De=setTimeout(function(){h.hide()},h.options.timeout);return l.getWindowWidth()<800&&te.addEventListener("swipeup",function(Oe){h.hide(),Oe.preventDefault(),Oe.stopPropagation()}),h};return M.isVisible=function(){var D=document.querySelector(".jnotification");return!!(D&&D.parentNode)},M}var Vt=kt();function _t(M,D){var h={};h.options={};var s={value:0,onchange:null,width:null};for(var z in s)D&&D.hasOwnProperty(z)?h.options[z]=D[z]:h.options[z]=s[z];M.classList.add("jprogressbar"),M.setAttribute("tabindex",1),M.setAttribute("data-value",h.options.value);var te=document.createElement("div");te.style.width=h.options.value+"%",te.style.color="#fff",M.appendChild(te),h.options.width&&(M.style.width=h.options.width),h.setValue=function(H){H=parseInt(H),h.options.value=H,te.style.width=H+"%",M.setAttribute("data-value",H+"%"),H<6?M.style.color="#000":M.style.color="#fff",h.options.value=H,typeof h.options.onchange=="function"&&h.options.onchange(M,H),M.value!=h.options.value&&(M.value=h.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))},h.getValue=function(){return h.options.value};var ne=function(H){if(H.which){var R=M.getBoundingClientRect();if(H.changedTouches&&H.changedTouches[0])var F=H.changedTouches[0].clientX,q=H.changedTouches[0].clientY;else var F=H.clientX,q=H.clientY;h.setValue(Math.round((F-R.left)/R.width*100))}};return"touchstart"in document.documentElement?(M.addEventListener("touchstart",ne),M.addEventListener("touchend",ne)):(M.addEventListener("mousedown",ne),M.addEventListener("mousemove",ne)),M.change=h.setValue,M.val=function(H){if(H===void 0)return h.getValue();h.setValue(H)},M.progressbar=h,h}function Ut(M,D){if(M.rating)return M.rating.setOptions(D,!0);var h={};h.options={},h.setOptions=function(z,te){var ne={number:5,value:0,tooltip:["Very bad","Bad","Average","Good","Very good"],onchange:null};for(var H in ne)z&&z.hasOwnProperty(H)?h.options[H]=z[H]:(typeof h.options[H]>"u"||te===!0)&&(h.options[H]=ne[H]);M.innerHTML="";for(var R=0;R<h.options.number;R++){var F=document.createElement("div");F.setAttribute("data-index",R+1),F.setAttribute("title",h.options.tooltip[R]),M.appendChild(F)}if(h.options.value)for(var R=0;R<h.options.number;R++)R<h.options.value&&M.children[R].classList.add("jrating-selected");return h},h.setValue=function(z){for(var te=0;te<h.options.number;te++)te<z?M.children[te].classList.add("jrating-selected"):(M.children[te].classList.remove("jrating-over"),M.children[te].classList.remove("jrating-selected"));h.options.value=z,typeof h.options.onchange=="function"&&h.options.onchange(M,z),M.value!=h.options.value&&(M.value=h.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))},h.getValue=function(){return h.options.value};var s=function(){h.setOptions(D),M.classList.add("jrating"),M.addEventListener("click",function(z){var te=z.target.getAttribute("data-index");te!=null&&(te==h.options.value?h.setValue(0):h.setValue(te))}),M.addEventListener("mouseover",function(z){for(var te=z.target.getAttribute("data-index"),ne=0;ne<h.options.number;ne++)ne<te?M.children[ne].classList.add("jrating-over"):M.children[ne].classList.remove("jrating-over")}),M.addEventListener("mouseout",function(z){for(var te=0;te<h.options.number;te++)M.children[te].classList.remove("jrating-over")}),M.change=h.setValue,M.val=function(z){if(z===void 0)return h.getValue();h.setValue(z)},M.rating=h};return s(),h}function Mt(M,D){if(M.search)return M.search;var h=null,s=function(F){if(F.target.classList.contains("jsearch_item"))var q=F.target;else var q=F.target.parentNode;H.selectIndex(q),F.preventDefault()},z=function(F){if(typeof H.options.onsearch=="function"){var q=H.options.onsearch(H,F);q&&(F=q)}if(R.innerHTML="",!F.length)M.style.display="";else{M.style.display="block";for(var le=F.length<11?F.length:10,he=0;he<le;he++){if(typeof F[he]=="string")var ue=F[he],xe=F[he];else{var ue=F[he].text;!ue&&F[he].name&&(ue=F[he].name);var xe=F[he].value;!xe&&F[he].id&&(xe=F[he].id)}var Se=document.createElement("div");Se.setAttribute("data-value",xe),Se.setAttribute("data-text",ue),Se.className="jsearch_item",F[he].id&&Se.setAttribute("id",F[he].id),H.options.forceSelect&&he==0&&Se.classList.add("selected");var De=document.createElement("img");F[he].image?De.src=F[he].image:De.style.display="none",Se.appendChild(De);var Oe=document.createElement("div");Oe.innerHTML=ue,Se.appendChild(Oe),R.appendChild(Se)}}},te=function(F){if(F!=H.terms)if(H.terms=F,H.options.forceSelect?h=0:h=null,Array.isArray(H.options.data)){var q=function(he){if(typeof he=="string"){if((""+he).toLowerCase().search(F.toLowerCase())>=0)return!0}else for(var ue in he){var xe=he[ue];if((""+xe).toLowerCase().search(F.toLowerCase())>=0)return!0}return!1},le=H.options.data.filter(function(he){return q(he)});z(le)}else w({url:H.options.data+F,method:"GET",dataType:"json",success:function(he){z(he)}})},ne=null,H=function(F){ne&&clearTimeout(ne),ne=setTimeout(function(){te(F)},500)};D.forceSelect===null&&(D.forceSelect=!0),H.options={data:D.data||null,input:D.input||null,searchByNode:D.searchByNode||null,onselect:D.onselect||null,forceSelect:D.forceSelect,onsearch:D.onsearch||null,onbeforesearch:D.onbeforesearch||null},H.selectIndex=function(F){var q=F.getAttribute("id"),le=F.getAttribute("data-text"),he=F.getAttribute("data-value"),ue=F.children[0].src||"";typeof H.options.onselect=="function"&&H.options.onselect(H,le,he,q,ue),H.close()},H.open=function(){M.style.display="block"},H.close=function(){ne&&clearTimeout(ne),H.terms="",R.innerHTML="",M.style.display=""},H.isOpened=function(){return!!M.style.display},H.keydown=function(F){H.isOpened()&&(F.key=="Enter"?h!==null&&R.children[h]?(H.selectIndex(R.children[h]),F.preventDefault()):H.close():F.key==="ArrowUp"?(h!==null&&R.children[0]&&(R.children[h].classList.remove("selected"),!H.options.forceSelect&&h===0?h=null:(h=Math.max(0,h-1),R.children[h].classList.add("selected"))),F.preventDefault()):F.key==="ArrowDown"&&(h==null?h=-1:R.children[h].classList.remove("selected"),h<9&&R.children[h+1]&&h++,R.children[h].classList.add("selected"),F.preventDefault()))},H.keyup=function(F){if(!H.options.searchByNode&&H.options.input)if(H.options.input.tagName==="DIV")var q=H.options.input.innerText;else var q=H.options.input.value;else{var le=l.getNode();if(le)var q=le.innerText}if(typeof H.options.onbeforesearch=="function"){var he=H.options.onbeforesearch(H,q);if(he)q=he;else if(he===!1)return}H(q)},H.blur=function(F){H.close()},H.options.input&&(H.options.input.addEventListener("keyup",H.keyup),H.options.input.addEventListener("keydown",H.keydown),H.options.input.addEventListener("blur",H.blur));var R=document.createElement("div");return R.classList.add("jsearch_container"),R.onmousedown=s,M.appendChild(R),M.classList.add("jsearch"),M.search=H,H}function Wt(M,D){var h={};if(h.options={},h.currentImage=null,D&&(h.options=D),M.setAttribute("tabindex","900"),h.options.items=[],!M.classList.contains("jslider")){if(M.classList.add("jslider"),M.classList.add("unselectable"),h.options.height&&(M.style.minHeight=parseInt(h.options.height)+"px"),h.options.width&&(M.style.width=parseInt(h.options.width)+"px"),h.options.grid){M.classList.add("jslider-grid");var s=M.children.length;s>4&&M.setAttribute("data-total",s-4),M.setAttribute("data-number",s>4?4:s)}var z=document.createElement("div");if(z.classList.add("jslider-counter"),M.children.length>0)for(var te=0;te<M.children.length;te++){h.options.items.push(M.children[te]);var ne=document.createElement("div");ne.onclick=function(){var le=Array.prototype.slice.call(z.children).indexOf(this);h.show(h.currentImage=h.options.items[le])},z.appendChild(ne)}var H=document.createElement("div");H.className="jslider-caption";var R=document.createElement("div"),F=document.createElement("div");F.className="jslider-close",F.innerHTML="",F.onclick=function(){h.close()},R.appendChild(H),R.appendChild(F)}h.updateCounter=function(le){for(var he=0;he<z.children.length;he++)if(z.children[he].classList.contains("jslider-counter-focus")){z.children[he].classList.remove("jslider-counter-focus");break}z.children[le].classList.add("jslider-counter-focus")},h.show=function(le){if(!le)var le=M.children[0];M.classList.add("jslider-focus"),M.classList.remove("jslider-grid"),M.appendChild(R),M.appendChild(z);var he=h.options.items.indexOf(le);h.updateCounter(he);for(var ue=0;ue<M.children.length;ue++)M.children[ue].style.display="";le.style.display="block",le.previousElementSibling?M.classList.add("jslider-left"):M.classList.remove("jslider-left"),le.nextElementSibling&&le.nextElementSibling.tagName=="IMG"?M.classList.add("jslider-right"):M.classList.remove("jslider-right"),h.currentImage=le,h.currentImage.offsetHeight>h.currentImage.offsetWidth&&h.currentImage.classList.add("jslider-vertical"),R.children[0].innerText=h.currentImage.getAttribute("title")},h.open=function(){h.show(),typeof h.options.onopen=="function"&&h.options.onopen(M)},h.close=function(){M.classList.remove("jslider-focus"),M.classList.remove("jslider-left"),M.classList.remove("jslider-right"),h.options.grid&&M.classList.add("jslider-grid");for(var le=0;le<M.children.length;le++)M.children[le].style.display="";z.remove(),R.remove(),h.currentImage=null,typeof h.options.onclose=="function"&&h.options.onclose(M)},h.reset=function(){M.innerHTML=""},h.next=function(){var le=h.currentImage.nextElementSibling;le&&le.tagName==="IMG"&&h.show(h.currentImage.nextElementSibling)},h.prev=function(){h.currentImage.previousElementSibling&&h.show(h.currentImage.previousElementSibling)};var q=function(le){if(le.target.tagName=="IMG")h.show(le.target);else if(!le.target.classList.contains("jslider-close")&&!(le.target.parentNode.classList.contains("jslider-counter")||le.target.classList.contains("jslider-counter"))){var he=le.offsetX||le.changedTouches[0].clientX;le.target.clientWidth-he<40?h.next():he<40&&h.prev()}};return"ontouchend"in document.documentElement?M.addEventListener("touchend",q):M.addEventListener("mouseup",q),M.addEventListener("swipeleft",function(le){h.next(),le.preventDefault(),le.stopPropagation()}),M.addEventListener("swiperight",function(le){h.prev(),le.preventDefault(),le.stopPropagation()}),M.addEventListener("keydown",function(le){le.which==27&&h.close()}),M.slider=h,h}function Dt(M,D){if(M.tags)return M.tags.setOptions(D,!0);var h={type:"tags"};h.options={};var s=function(){return!!(h.options.limit&&M.children.length>=h.options.limit)},z=null,te=null;h.setOptions=function(be,de){var je={value:"",limit:null,search:null,placeholder:null,validation:null,onbeforepaste:null,onbeforechange:null,onremoveitem:null,onlimit:null,onchange:null,onfocus:null,onblur:null,onload:null};for(var W in je)be&&be.hasOwnProperty(W)?h.options[W]=be[W]:(typeof h.options[W]>"u"||de===!0)&&(h.options[W]=je[W]);return h.options.placeholder?M.setAttribute("data-placeholder",h.options.placeholder):M.removeAttribute("data-placeholder"),M.placeholder=h.options.placeholder,h.setValue(h.options.value),F(),h.options.search?te||(te=document.createElement("div"),M.parentNode.insertBefore(te,M.nextSibling),z=Mt(te,{data:h.options.search,onselect:function(K,N,O){h.selectIndex(N,O)}})):te&&(z=null,te.remove(),te=null),h},h.add=function(be,de){if(typeof h.options.onbeforechange=="function"){var je=h.options.onbeforechange(M,h,h.options.value,be);if(je===!1)return!1;je!=null&&(be=je)}if(z&&z.close(),s())typeof h.options.onlimit=="function"?h.options.onlimit(h,h.options.limit):alert(o.translate("You reach the limit number of entries")+" "+h.options.limit);else{var W=l.getNode();if(W&&W.parentNode&&W.parentNode.classList.contains("jtags")&&W.nextSibling&&!(W.nextSibling.innerText&&W.nextSibling.innerText.trim()))K=W.nextSibling;else{if(M.lastChild&&(M.lastChild.innerText.trim()||M.removeChild(M.lastChild)),!be||typeof be=="string")var K=H(be,be,W);else for(var N=0;N<=be.length;N++)if(!s()){if(!be[N]||typeof be[N]=="string")var O=be[N]||"",G=null;else var O=be[N].text,G=be[N].value;var K=H(O,G)}R()}de&&ne(K)}},h.setLimit=function(be){h.options.limit=be;for(var de=M.children.length-be;M.children.length>be;)M.removeChild(M.lastChild)},h.remove=function(be){be.parentNode.removeChild(be),M.children.length?R():h.add("",!0),typeof h.options.onremoveitem=="function"&&h.options.onremoveitem(M,h,be)},h.getData=function(){for(var be=[],de=0;de<M.children.length;de++){var je=M.children[de].innerText.replace(`
`,""),W=M.children[de].getAttribute("data-value");W||(W=je),(je||W)&&be.push({text:je,value:W})}return be},h.getValue=function(be){var de=null;if(be!=null)de=M.children[be].getAttribute("data-value"),de||(de=M.children[be].innerText.replace(`
`,""));else{for(var je=[],W=0;W<M.children.length;W++)de=M.children[W].innerText.replace(`
`,""),de&&je.push(h.getValue(W));de=je.join(",")}return de},h.setValue=function(be){if(!be)h.reset();else if(M.value!=be)if(Array.isArray(be))h.add(be);else{var de=(""+be).trim(),je=le(de);M.innerHTML="",h.add(je)}},h.reset=function(){M.classList.add("jtags-empty"),M.innerHTML="<div></div>",R()},h.isValid=function(){for(var be=0,de=0;de<M.children.length;de++)M.children[de].classList.contains("jtags_error")&&be++;return be==0},h.selectIndex=function(be,de){var je=l.getNode();je&&(je.innerText=be,de&&je.setAttribute("data-value",de),je.classList.remove("jtags_error"),s()||h.add("",!0))},h.search=function(be){var de=be.innerText},h.destroy=function(){M.removeEventListener("mouseup",De),M.removeEventListener("keydown",ue),M.removeEventListener("keyup",xe),M.removeEventListener("paste",Se),M.removeEventListener("focus",Oe),M.removeEventListener("blur",Xe),M.parentNode.removeChild(M)};var ne=function(be){if(M.children.length){var de=document.createRange(),je=window.getSelection();if(!be)var be=M.childNodes[M.childNodes.length-1];de.setStart(be,be.length),de.collapse(!0),je.removeAllRanges(),je.addRange(de),M.scrollLeft=M.scrollWidth}},H=function(be,de,je){var W=document.createElement("div");return W.textContent=be||"",de&&W.setAttribute("data-value",de),je&&je.parentNode.classList.contains("jtags")?M.insertBefore(W,je.nextSibling):M.appendChild(W),W},R=function(){var be=h.getValue();be!=h.options.value&&(h.options.value=be,typeof h.options.onchange=="function"&&h.options.onchange(M,h,h.options.value),M.value!=h.options.value&&(M.value=h.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))),F()},F=function(){for(var be=0;be<M.children.length;be++)M.children[be].tagName==="DIV"&&(h.getValue(be)?(M.children[be].classList.add("jtags_label"),typeof h.options.validation=="function"&&h.getValue(be)?h.options.validation(M.children[be],M.children[be].innerText,M.children[be].getAttribute("data-value"))?M.children[be].classList.remove("jtags_error"):M.children[be].classList.add("jtags_error"):M.children[be].classList.remove("jtags_error")):M.children[be].classList.remove("jtags_label"));q()},q=function(){M.innerText.trim()?M.classList.remove("jtags-empty"):(!M.children.length||M.children[0].tagName==="BR")&&(M.innerHTML="",ne(H()))},le=function(be){var de=[],je="";if(be=be.trim(),be){for(var W=0;W<be.length;W++)be[W]==","||be[W]==";"||be[W]==`
`?je&&(de.push(je.trim()),je=""):je+=be[W];je&&de.push(je)}return de},he=0,ue=function(be){if(he=window.getSelection().anchorOffset,q(),be.key==="Tab"||be.key===";"||be.key===","){var de=window.getSelection().anchorOffset;de>1&&(s()?typeof h.options.onlimit=="function"&&h.options.onlimit(h,h.options.limit):h.add("",!0)),be.preventDefault()}else if(be.key=="Enter"){if(!z||!z.isOpened()){var de=window.getSelection().anchorOffset;de>1&&(s()||h.add("",!0)),be.preventDefault()}}else be.key=="Backspace"&&M.children.length==1&&window.getSelection().anchorOffset<1&&be.preventDefault();z&&z.keydown(be),q()},xe=function(be){if(be.which==39){var de=window.getSelection().anchorOffset;de>1&&de==he&&h.add("",!0)}else be.which==13||be.which==38||be.which==40?be.preventDefault():z&&z.keyup(be);F()},Se=function(be){if(be.clipboardData||be.originalEvent.clipboardData)var de=(be.originalEvent||be).clipboardData.getData("text/plain");else if(window.clipboardData)var de=window.clipboardData.getData("Text");var je=le(de);if(typeof h.options.onbeforepaste=="function"){var W=h.options.onbeforepaste(M,h,je);if(W===!1)return be.preventDefault(),!1;W&&(je=W)}je.length>1?(h.add(je,!0),be.preventDefault()):je[0]&&(document.execCommand("insertText",!1,je[0]),be.preventDefault())},De=function(be){if(be.target.parentNode&&be.target.parentNode.classList.contains("jtags")&&(be.target.classList.contains("jtags_label")||be.target.classList.contains("jtags_error"))){var de=be.target.getBoundingClientRect();de.width-(be.clientX-de.left)<16&&h.remove(be.target)}be.target==M&&ne()},Oe=function(){M.classList.contains("jtags-focus")||((!M.children.length||h.getValue(M.children.length-1))&&(s()||H("")),typeof h.options.onfocus=="function"&&h.options.onfocus(M,h,h.getValue()),M.classList.add("jtags-focus"))},Xe=function(){if(M.classList.contains("jtags-focus")){z&&z.close();for(var be=0;be<M.children.length-1;be++)h.getValue(be)||M.removeChild(M.children[be]);R(),M.classList.remove("jtags-focus"),typeof h.options.onblur=="function"&&h.options.onblur(M,h,h.getValue())}},We=function(){"touchend"in document.documentElement?M.addEventListener("touchend",De):M.addEventListener("mouseup",De),M.addEventListener("keydown",ue),M.addEventListener("keyup",xe),M.addEventListener("paste",Se),M.addEventListener("focus",Oe),M.addEventListener("blur",Xe),M.setAttribute("contenteditable",!0),M.classList.add("jtags"),h.setOptions(D),typeof h.options.onload=="function"&&h.options.onload(M,h),M.change=h.setValue,M.val=function(be){if(be===void 0)return h.getValue();h.setValue(be)},M.tags=h};return We(),h}function St(M,D){var h={};h.options={};var s={type:"image",extension:"*",input:!1,minWidth:!1,maxWidth:null,maxHeight:null,maxJpegSizeBytes:null,onchange:null,multiple:!1,remoteParser:null};for(var z in s)D&&D.hasOwnProperty(z)?h.options[z]=D[z]:h.options[z]=s[z];h.options.multiple==!0&&M.setAttribute("data-multiple",!0),M.content=[],M.classList.add("jupload"),h.options.input==!0&&M.classList.add("input"),h.add=function(F){if(h.options.multiple==!1&&(M.content=[],M.innerText=""),h.options.type=="image"){var q=document.createElement("img");q.setAttribute("src",F.file),q.setAttribute("tabindex",-1),M.getAttribute("name")||(q.className="jfile",q.content=F),M.appendChild(q)}else{if(F.name)var le=F.name;else var le=F.file;var he=document.createElement("div");he.innerText=le||h.options.type,he.classList.add("jupload-item"),he.setAttribute("tabindex",-1),M.appendChild(he)}F.content&&(F.file=l.guid()),M.content.push(F),typeof h.options.onchange=="function"&&h.options.onchange(M,F)},h.addFromFile=function(F){var q=F.type.split("/");if(q[0]==h.options.type){var le=new FileReader;le.addEventListener("load",function(he){var ue={file:he.srcElement.result,extension:F.name.substr(F.name.lastIndexOf(".")+1),name:F.name,size:F.size,lastmodified:F.lastModified,content:he.srcElement.result};h.add(ue)}),le.readAsDataURL(F)}else alert(o.translate("This extension is not allowed"))},h.addFromUrl=function(F){if(F.substr(0,4)!="data"&&!h.options.remoteParser)console.error("remoteParser not defined in your initialization");else if(F.substr(0,4)=="data"){var q=F.split(";");q=q[0].split("/");var le=q[0].replace("data:","");if(le==h.options.type){var he={file:F,name:"",extension:q[1],content:F};h.add(he)}else alert(h.options.text.extensionNotAllowed)}else{var q=F.substr(F.lastIndexOf(".")+1);F=h.options.remoteParser+F,w({url:F,type:"GET",dataType:"blob",success:function(xe){}})}};var te=function(F,q){for(var le=.92,he=null,ue=F.toDataURL(q,le);h.options.maxJpegSizeBytes&&q==="image/jpeg"&&ue.length>h.options.maxJpegSizeBytes&&ue.length!==he;)le*=.9,he=ue.length,ue=F.toDataURL(q,le);return ue},ne=h.options.type+"/"+h.options.extension,H=document.createElement("input");H.type="file",H.setAttribute("accept",ne),H.onchange=function(){for(var F=0;F<this.files.length;F++)h.addFromFile(this.files[F])},h.options.multiple==!0&&H.setAttribute("multiple",!0);var R=null;return M.addEventListener("click",function(F){R=null,!M.children.length||F.target===M?l.click(H):F.target.parentNode==M&&(R=F.target)}),M.addEventListener("dblclick",function(F){l.click(H)}),M.addEventListener("dragenter",function(F){M.style.border="1px dashed #000"}),M.addEventListener("dragleave",function(F){M.style.border="1px solid #eee"}),M.addEventListener("dragstop",function(F){M.style.border="1px solid #eee"}),M.addEventListener("dragover",function(F){F.preventDefault()}),M.addEventListener("keydown",function(F){if(R&&F.which==46){var q=Array.prototype.indexOf.call(M.children,R);q>=0&&(M.content.splice(q,1),R.remove(),R=null)}}),M.addEventListener("drop",function(F){F.preventDefault(),F.stopPropagation();var q=(F.originalEvent||F).dataTransfer.getData("text/html"),le=(F.originalEvent||F).dataTransfer.files;if(le.length)for(var he=0;he<F.dataTransfer.files.length;he++)h.addFromFile(F.dataTransfer.files[he]);else if(q){h.options.multiple==!1&&(M.innerText="");let ue=[];if(Me(q,ue),ue.length)for(var he=0;he<ue.length;he++)h.addFromUrl(ue[he])}return M.style.border="1px solid #eee",!1}),M.val=function(F){if(F===void 0)return M.content&&M.content.length?M.content:null;if(M.innerText="",M.content=[],F)if(Array.isArray(F))for(var q=0;q<F.length;q++)typeof F[q]=="string"?h.add({file:F[q]}):h.add(F[q]);else typeof F=="string"&&h.add({file:F})},M.upload=M.image=h,h}var jt=c(195),Ot=c.n(jt),ut={...o,...l,version:"5.13.3",setExtensions:function(M){if(typeof M=="object")for(var D=Object.keys(M),h=0;h<D.length;h++)ut[D[h]]=M[D[h]]},tracking:A,path:f,sorting:u,lazyLoading:g,ajax:w,animation:I,calendar:oe,color:ie,contextmenu:J,dropdown:ke,editor:Re,floating:Be,form:et,mask:Y,modal:at,notification:Vt,palette:re,picker:me,progressbar:_t,rating:Ut,search:Mt,slider:Wt,tabs:ge,tags:Dt,toolbar:Le,upload:St,validations:Ve};ut.image=St,ut.image.create=function(M){var D=document.createElement("img");return D.setAttribute("src",M.file),D.className="jfile",D.setAttribute("tabindex",-1),D.content=M,D},ut.tracker=et,ut.loading=I.loading,ut.sha512=Ot(),typeof document<"u"&&function(){if(typeof window.jSuitesStateControl>"u")window.jSuitesStateControl=[];else return;let M=function(de,je){return de[je.type]&&de[je.type]==je||de.component&&de.component==je?!0:de.parentNode?M(de.parentNode,je):!1},D=function(de){let je=window.jSuitesStateControl;if(je&&je.length>0)for(let W=0;W<je.length;W++)je[W]&&!M(de,je[W])&&je[W].close()},h=15,s=null,z=!1,te={x:null,y:null},ne=document.createElement("div");ne.classList.add("jtooltip");let H=function(de){return de&&(de.shadowRoot||de.tagName&&de.tagName.includes("-"))},R=function(de){let je,W,K=de.path||de.composedPath&&de.composedPath();return K?(W=K[0],W&&H(W)&&!W.shadowRoot&&de.toElement&&(W=de.toElement)):(de.target&&H(de.target)?je=de.target.shadowRoot:je=document,W=je.elementFromPoint(x,y)),W},F=function(de){if(de.changedTouches&&de.changedTouches[0])var je=de.changedTouches[0].clientX,W=de.changedTouches[0].clientY;else var je=de.clientX,W=de.clientY;let K=R(de),N=K&&K.tagName==="DIV"&&K.getAttribute("contentEditable"),O=ut.findElement(K,"jpanel");if(O&&!O.classList.contains("readonly")&&!N){let G=O.getBoundingClientRect(),pe=0;O.style.rotate&&(pe=parseFloat(O.style.rotate));let se="move";K.getAttribute("data-action")?se=K.getAttribute("data-action"):O.style.cursor?se="resize":O.style.cursor="move",z={action:se,a:pe,e:O,x:je,y:W,l:G.left,t:G.top,b:G.bottom,r:G.right,w:G.width,h:G.height,d:O.style.cursor,actioned:!1},O.style.width||(O.style.width=G.width+"px"),O.style.height||(O.style.height=G.height+"px")}else z=!1;D(K),Se(de)},q=function(de,je,W,K,N,O){let G=W-de,pe=K-je,se=N-de,X=O-je,Ce=Math.atan2(pe,G),Q=Math.atan2(X,se)-Ce;return Q=Q*(180/Math.PI),Q<0&&(Q+=360),Q},le=function(de){z&&z.e&&(typeof z.e.refresh=="function"&&te.actioned&&z.e.refresh(),z.e.style.cursor=""),te={x:null,y:null},z=!1},he=function(de){if(z){let O=de.clientX||de.pageX,G=de.clientY||de.pageY;if(te.x==null&&te.y==null&&(te.x=O,te.y=G),z.action==="move"){var je=O-te.x,W=G-te.y,K=z.e.offsetTop+W,N=z.e.offsetLeft+je;z.e.style.top=K+"px",z.e.style.left=N+"px",typeof z.e.refresh=="function"&&(te.actioned=!0,z.e.refresh("position",K,N))}else if(z.action==="rotate"){let pe=z.l+z.w/2,se=z.t+z.h/2,X=q(pe,se,z.x,z.y,O,G);X=X+z.a%360,X=Math.round(X/2)*2,z.e.style.rotate=`${X}deg`,typeof z.e.refresh=="function"&&(te.actioned=!0,z.e.refresh("rotate",X))}else if(z.action==="resize"){let pe=null,se=null,X=null,Ce=null;z.d=="e-resize"||z.d=="ne-resize"||z.d=="se-resize"?(X=z.e.offsetWidth+(O-te.x),de.shiftKey&&(Ce=z.e.offsetHeight+(O-te.x)*(z.e.offsetHeight/z.e.offsetWidth))):(z.d==="w-resize"||z.d=="nw-resize"||z.d=="sw-resize")&&(se=z.e.offsetLeft+(O-te.x),X=z.e.offsetLeft+z.e.offsetWidth-se,de.shiftKey&&(Ce=z.e.offsetHeight-(O-te.x)*(z.e.offsetHeight/z.e.offsetWidth))),z.d=="s-resize"||z.d=="se-resize"||z.d=="sw-resize"?Ce||(Ce=z.e.offsetHeight+(G-te.y)):(z.d==="n-resize"||z.d=="ne-resize"||z.d=="nw-resize")&&(pe=z.e.offsetTop+(G-te.y),Ce=z.e.offsetTop+z.e.offsetHeight-pe),pe&&(z.e.style.top=pe+"px"),se&&(z.e.style.left=se+"px"),X&&(z.e.style.width=X+"px"),Ce&&(z.e.style.height=Ce+"px"),typeof z.e.refresh=="function"&&(te.actioned=!0,z.e.refresh("dimensions",X,Ce))}te.x=O,te.y=G}else{let O=R(de),G=ut.findElement(O,"jpanel");if(G){if(G.classList.contains("jpanel-controls")){let se=O.getAttribute("data-position");se?G.style.cursor=se:G.style.cursor=""}else if(G.getAttribute("tabindex")){let se=G.getBoundingClientRect();de.clientY-se.top<h?se.width-(de.clientX-se.left)<h?G.style.cursor="ne-resize":de.clientX-se.left<h?G.style.cursor="nw-resize":G.style.cursor="n-resize":se.height-(de.clientY-se.top)<h?se.width-(de.clientX-se.left)<h?G.style.cursor="se-resize":de.clientX-se.left<h?G.style.cursor="sw-resize":G.style.cursor="s-resize":se.width-(de.clientX-se.left)<h?G.style.cursor="e-resize":de.clientX-se.left<h?G.style.cursor="w-resize":G.style.cursor=""}}}},ue=["n","ne","e","se","s","sw","w","nw","rotate"];ue.forEach(function(de,je){ue[je]=document.createElement("div"),ue[je].classList.add("jpanel-action"),de==="rotate"?ue[je].setAttribute("data-action","rotate"):(ue[je].setAttribute("data-action","resize"),ue[je].setAttribute("data-position",de+"-resize"))});let xe,Se=function(de){let je=R(de),W=ut.findElement(je,"jpanel");W&&!W.classList.contains("readonly")&&W.classList.contains("jpanel-controls")?(W.append(...ue),W.classList.contains("jpanel-rotate")||ue[ue.length-1].remove(),xe=W):De(de)},De=function(de){xe&&(ue.forEach(function(je){je.remove()}),xe=null)},Oe=function(de){var W=R(de).getAttribute("data-tooltip");if(W){if(ne.innerText=W,de.changedTouches&&de.changedTouches[0])var K=de.changedTouches[0].clientX,N=de.changedTouches[0].clientY;else var K=de.clientX,N=de.clientY;ne.style.top=N+"px",ne.style.left=K+"px",document.body.appendChild(ne)}else ne.innerText&&(ne.innerText="",document.body.removeChild(ne))},Xe=function(de){var je=document.activeElement;if(je&&typeof je.contextmenu=="function")je.contextmenu(de),de.preventDefault(),de.stopImmediatePropagation();else if(je=ut.findElement(de.target,function(K){return K.tagName&&K.getAttribute("aria-contextmenu-id")}),je){var W=document.querySelector("#"+je);W?(W.contextmenu.open(de),de.preventDefault(),de.stopImmediatePropagation()):console.error("JSUITES: contextmenu id not found: "+je)}},We=function(de){let je=document.activeElement;je&&de.key==="Delete"&&typeof je.delete=="function"&&(je.delete(),de.preventDefault(),de.stopImmediatePropagation());let W=window.jSuitesStateControl;W&&W.length>0&&(je=W[W.length-1],je&&de.key==="Escape"&&typeof je.isOpened=="function"&&typeof je.close=="function"&&je.isOpened()&&(je.close(),de.preventDefault(),de.stopImmediatePropagation()))},be=function(de){(de.target.getAttribute("data-mask")||de.target.mask)&&ut.mask(de)};document.addEventListener("focusin",Se),document.addEventListener("mouseup",le),document.addEventListener("mousedown",F),document.addEventListener("mousemove",he),document.addEventListener("mouseover",Oe),document.addEventListener("keydown",We),document.addEventListener("contextmenu",Xe),document.addEventListener("input",be)}();var gt=ut})(),n=E.default})(),n}))});var zn=hn((wn,jn)=>{(function(n,p){typeof wn=="object"&&typeof jn<"u"?jn.exports=p():typeof define=="function"&&define.amd?define(p):n.formula=p()})(wn,(function(){var n;return(function(){var p={765:function(_,v){var o;o=function(b){b.version="1.0.2";var A=Math;function T(ee,J){for(var ye=0,ke=0;ye<ee.length;++ye)ke=J*ke+ee[ye];return ke}function l(ee,J,ye,ke,me){if(J===0)return ye;if(J===1)return ke;for(var Le=2/ee,Ge=ke,U=1;U<J;++U)Ge=ke*U*Le+me*ye,ye=ke,ke=Ge;return Ge}function a(ee,J,ye,ke,me){return function(Le,Ge){if(ke){if(Le===0)return ke==1?-1/0:1/0;if(Le<0)return NaN}return Ge===0?ee(Le):Ge===1?J(Le):Ge<0?NaN:l(Le,Ge|=0,ee(Le),J(Le),me)}}var f,u,g,m,w,C,I,L,k,B,Y,P,oe,fe=(function(){var ee=.636619772,J=[57568490574,-13362590354,6516196407e-1,-1121442418e-2,77392.33017,-184.9052456].reverse(),ye=[57568490411,1029532985,9494680718e-3,59272.64853,267.8532712,1].reverse(),ke=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),me=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934935152e-16].reverse();function Le(Me){var Ae=0,Re=0,Te=0,Be=Me*Me;if(Me<8)Ae=(Re=T(J,Be))/(Te=T(ye,Be));else{var Ue=Me-.785398164;Re=T(ke,Be=64/Be),Te=T(me,Be),Ae=A.sqrt(ee/Me)*(A.cos(Ue)*Re-A.sin(Ue)*Te*8/Me)}return Ae}var Ge=[72362614232,-7895059235,2423968531e-1,-2972611439e-3,15704.4826,-30.16036606].reverse(),U=[144725228442,2300535178,1858330474e-2,99447.43394,376.9991397,1].reverse(),Ee=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),ze=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse();function $e(Me){var Ae=0,Re=0,Te=0,Be=Me*Me,Ue=A.abs(Me)-2.356194491;return Math.abs(Me)<8?Ae=(Re=Me*T(Ge,Be))/(Te=T(U,Be)):(Re=T(Ee,Be=64/Be),Te=T(ze,Be),Ae=A.sqrt(ee/A.abs(Me))*(A.cos(Ue)*Re-A.sin(Ue)*Te*8/A.abs(Me)),Me<0&&(Ae=-Ae)),Ae}return function Me(Ae,Re){if(Re=Math.round(Re),!isFinite(Ae))return isNaN(Ae)?Ae:0;if(Re<0)return(Re%2?-1:1)*Me(Ae,-Re);if(Ae<0)return(Re%2?-1:1)*Me(-Ae,Re);if(Re===0)return Le(Ae);if(Re===1)return $e(Ae);if(Ae===0)return 0;var Te=0;if(Ae>Re)Te=l(Ae,Re,Le(Ae),$e(Ae),-1);else{for(var Be=!1,Ue=0,Ve=0,Ze=1,et=0,ct=2/Ae,at=2*A.floor((Re+A.floor(A.sqrt(40*Re)))/2);at>0;at--)et=at*ct*Ze-Ue,Ue=Ze,Ze=et,A.abs(Ze)>1e10&&(Ze*=1e-10,Ue*=1e-10,Te*=1e-10,Ve*=1e-10),Be&&(Ve+=Ze),Be=!Be,at==Re&&(Te=Ue);Te/=Ve=2*Ve-Ze}return Te}})(),re=(f=.636619772,u=[-2957821389,7062834065,-5123598036e-1,1087988129e-2,-86327.92757,228.4622733].reverse(),g=[40076544269,7452499648e-1,7189466438e-3,47447.2647,226.1030244,1].reverse(),m=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),w=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934945152e-16].reverse(),C=[-4900604943e3,127527439e4,-51534381390,7349264551e-1,-4237922726e-3,8511.937935].reverse(),I=[249958057e5,424441966400,3733650367,2245904002e-2,102042.605,354.9632885,1].reverse(),L=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),k=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse(),a((function(ee){var J=0,ye=0,ke=0,me=ee*ee,Le=ee-.785398164;return ee<8?J=(ye=T(u,me))/(ke=T(g,me))+f*fe(ee,0)*A.log(ee):(ye=T(m,me=64/me),ke=T(w,me),J=A.sqrt(f/ee)*(A.sin(Le)*ye+A.cos(Le)*ke*8/ee)),J}),(function(ee){var J=0,ye=0,ke=0,me=ee*ee,Le=ee-2.356194491;return ee<8?J=(ye=ee*T(C,me))/(ke=T(I,me))+f*(fe(ee,1)*A.log(ee)-1/ee):(ye=T(L,me=64/me),ke=T(k,me),J=A.sqrt(f/ee)*(A.sin(Le)*ye+A.cos(Le)*ke*8/ee)),J}),0,1,-1)),ge=(B=[1,3.5156229,3.0899424,1.2067492,.2659732,.0360768,.0045813].reverse(),Y=[.39894228,.01328592,.00225319,-.00157565,.00916281,-.02057706,.02635537,-.01647633,.00392377].reverse(),P=[.5,.87890594,.51498869,.15084934,.02658733,.00301532,32411e-8].reverse(),oe=[.39894228,-.03988024,-.00362018,.00163801,-.01031555,.02282967,-.02895312,.01787654,-.00420059].reverse(),function ee(J,ye){if((ye=Math.round(ye))===0)return(function(ze){return ze<=3.75?T(B,ze*ze/14.0625):A.exp(A.abs(ze))/A.sqrt(A.abs(ze))*T(Y,3.75/A.abs(ze))})(J);if(ye===1)return(function(ze){return ze<3.75?ze*T(P,ze*ze/14.0625):(ze<0?-1:1)*A.exp(A.abs(ze))/A.sqrt(A.abs(ze))*T(oe,3.75/A.abs(ze))})(J);if(ye<0)return NaN;if(A.abs(J)===0)return 0;if(J==1/0)return 1/0;var ke,me=0,Le=2/A.abs(J),Ge=0,U=1,Ee=0;for(ke=2*A.round((ye+A.round(A.sqrt(40*ye)))/2);ke>0;ke--)Ee=ke*Le*U+Ge,Ge=U,U=Ee,A.abs(U)>1e10&&(U*=1e-10,Ge*=1e-10,me*=1e-10),ke==ye&&(me=Ge);return me*=ee(J,0)/U,J<0&&ye%2?-me:me}),ie=(function(){var ee=[-.57721566,.4227842,.23069756,.0348859,.00262698,1075e-7,74e-7].reverse(),J=[1.25331414,-.07832358,.02189568,-.01062446,.00587872,-.0025154,53208e-8].reverse(),ye=[1,.15443144,-.67278579,-.18156897,-.01919402,-.00110404,-4686e-8].reverse(),ke=[1.25331414,.23498619,-.0365562,.01504268,-.00780353,.00325614,-68245e-8].reverse();return a((function(me){return me<=2?-A.log(me/2)*ge(me,0)+T(ee,me*me/4):A.exp(-me)/A.sqrt(me)*T(J,2/me)}),(function(me){return me<=2?A.log(me/2)*ge(me,1)+1/me*T(ye,me*me/4):A.exp(-me)/A.sqrt(me)*T(ke,2/me)}),0,2,1)})();b.besselj=fe,b.bessely=re,b.besseli=ge,b.besselk=ie},o(typeof DO_NOT_EXPORT_BESSEL>"u"?v:{})},162:function(_){var v;_.exports=(v=(function(o,b){var A=Array.prototype.concat,T=Array.prototype.slice,l=Object.prototype.toString;function a(k,B){var Y=k>B?k:B;return o.pow(10,17-~~(o.log(Y>0?Y:-Y)*o.LOG10E))}var f=Array.isArray||function(k){return l.call(k)==="[object Array]"};function u(k){return l.call(k)==="[object Function]"}function g(k){return typeof k=="number"&&k-k==0}function m(){return new m._init(arguments)}function w(){return 0}function C(){return 1}function I(k,B){return k===B?1:0}m.fn=m.prototype,m._init=function(k){if(f(k[0]))if(f(k[0][0])){u(k[1])&&(k[0]=m.map(k[0],k[1]));for(var B=0;B<k[0].length;B++)this[B]=k[0][B];this.length=k[0].length}else this[0]=u(k[1])?m.map(k[0],k[1]):k[0],this.length=1;else if(g(k[0]))this[0]=m.seq.apply(null,k),this.length=1;else{if(k[0]instanceof m)return m(k[0].toArray());this[0]=[],this.length=1}return this},m._init.prototype=m.prototype,m._init.constructor=m,m.utils={calcRdx:a,isArray:f,isFunction:u,isNumber:g,toVector:function(k){return A.apply([],k)}},m._random_fn=o.random,m.setRandom=function(k){if(typeof k!="function")throw new TypeError("fn is not a function");m._random_fn=k},m.extend=function(k){var B,Y;if(arguments.length===1){for(Y in k)m[Y]=k[Y];return this}for(B=1;B<arguments.length;B++)for(Y in arguments[B])k[Y]=arguments[B][Y];return k},m.rows=function(k){return k.length||1},m.cols=function(k){return k[0].length||1},m.dimensions=function(k){return{rows:m.rows(k),cols:m.cols(k)}},m.row=function(k,B){return f(B)?B.map((function(Y){return m.row(k,Y)})):k[B]},m.rowa=function(k,B){return m.row(k,B)},m.col=function(k,B){if(f(B)){var Y=m.arange(k.length).map((function(){return new Array(B.length)}));return B.forEach((function(fe,re){m.arange(k.length).forEach((function(ge){Y[ge][re]=k[ge][fe]}))})),Y}for(var P=new Array(k.length),oe=0;oe<k.length;oe++)P[oe]=[k[oe][B]];return P},m.cola=function(k,B){return m.col(k,B).map((function(Y){return Y[0]}))},m.diag=function(k){for(var B=m.rows(k),Y=new Array(B),P=0;P<B;P++)Y[P]=[k[P][P]];return Y},m.antidiag=function(k){for(var B=m.rows(k)-1,Y=new Array(B),P=0;B>=0;B--,P++)Y[P]=[k[P][B]];return Y},m.transpose=function(k){var B,Y,P,oe,fe,re=[];for(f(k[0])||(k=[k]),Y=k.length,P=k[0].length,fe=0;fe<P;fe++){for(B=new Array(Y),oe=0;oe<Y;oe++)B[oe]=k[oe][fe];re.push(B)}return re.length===1?re[0]:re},m.map=function(k,B,Y){var P,oe,fe,re,ge;for(f(k[0])||(k=[k]),oe=k.length,fe=k[0].length,re=Y?k:new Array(oe),P=0;P<oe;P++)for(re[P]||(re[P]=new Array(fe)),ge=0;ge<fe;ge++)re[P][ge]=B(k[P][ge],P,ge);return re.length===1?re[0]:re},m.cumreduce=function(k,B,Y){var P,oe,fe,re,ge;for(f(k[0])||(k=[k]),oe=k.length,fe=k[0].length,re=Y?k:new Array(oe),P=0;P<oe;P++)for(re[P]||(re[P]=new Array(fe)),fe>0&&(re[P][0]=k[P][0]),ge=1;ge<fe;ge++)re[P][ge]=B(re[P][ge-1],k[P][ge]);return re.length===1?re[0]:re},m.alter=function(k,B){return m.map(k,B,!0)},m.create=function(k,B,Y){var P,oe,fe=new Array(k);for(u(B)&&(Y=B,B=k),P=0;P<k;P++)for(fe[P]=new Array(B),oe=0;oe<B;oe++)fe[P][oe]=Y(P,oe);return fe},m.zeros=function(k,B){return g(B)||(B=k),m.create(k,B,w)},m.ones=function(k,B){return g(B)||(B=k),m.create(k,B,C)},m.rand=function(k,B){return g(B)||(B=k),m.create(k,B,m._random_fn)},m.identity=function(k,B){return g(B)||(B=k),m.create(k,B,I)},m.symmetric=function(k){var B,Y,P=k.length;if(k.length!==k[0].length)return!1;for(B=0;B<P;B++)for(Y=0;Y<P;Y++)if(k[Y][B]!==k[B][Y])return!1;return!0},m.clear=function(k){return m.alter(k,w)},m.seq=function(k,B,Y,P){u(P)||(P=!1);var oe,fe=[],re=a(k,B),ge=(B*re-k*re)/((Y-1)*re),ie=k;for(oe=0;ie<=B&&oe<Y;ie=(k*re+ge*re*++oe)/re)fe.push(P?P(ie,oe):ie);return fe},m.arange=function(k,B,Y){var P,oe=[];if(Y=Y||1,B===b&&(B=k,k=0),k===B||Y===0)return[];if(k<B&&Y<0)return[];if(k>B&&Y>0)return[];if(Y>0)for(P=k;P<B;P+=Y)oe.push(P);else for(P=k;P>B;P+=Y)oe.push(P);return oe},m.slice=(function(){function k(B,Y,P,oe){var fe,re=[],ge=B.length;if(Y===b&&P===b&&oe===b)return m.copy(B);if(oe=oe||1,(Y=(Y=Y||0)>=0?Y:ge+Y)===(P=(P=P||B.length)>=0?P:ge+P)||oe===0)return[];if(Y<P&&oe<0)return[];if(Y>P&&oe>0)return[];if(oe>0)for(fe=Y;fe<P;fe+=oe)re.push(B[fe]);else for(fe=Y;fe>P;fe+=oe)re.push(B[fe]);return re}return function(B,Y){var P,oe;return g((Y=Y||{}).row)?g(Y.col)?B[Y.row][Y.col]:k(m.rowa(B,Y.row),(P=Y.col||{}).start,P.end,P.step):g(Y.col)?k(m.cola(B,Y.col),(oe=Y.row||{}).start,oe.end,oe.step):(oe=Y.row||{},P=Y.col||{},k(B,oe.start,oe.end,oe.step).map((function(fe){return k(fe,P.start,P.end,P.step)})))}})(),m.sliceAssign=function(k,B,Y){var P,oe;if(g(B.row)){if(g(B.col))return k[B.row][B.col]=Y;B.col=B.col||{},B.col.start=B.col.start||0,B.col.end=B.col.end||k[0].length,B.col.step=B.col.step||1,P=m.arange(B.col.start,o.min(k.length,B.col.end),B.col.step);var fe=B.row;return P.forEach((function(ge,ie){k[fe][ge]=Y[ie]})),k}if(g(B.col)){B.row=B.row||{},B.row.start=B.row.start||0,B.row.end=B.row.end||k.length,B.row.step=B.row.step||1,oe=m.arange(B.row.start,o.min(k[0].length,B.row.end),B.row.step);var re=B.col;return oe.forEach((function(ge,ie){k[ge][re]=Y[ie]})),k}return Y[0].length===b&&(Y=[Y]),B.row.start=B.row.start||0,B.row.end=B.row.end||k.length,B.row.step=B.row.step||1,B.col.start=B.col.start||0,B.col.end=B.col.end||k[0].length,B.col.step=B.col.step||1,oe=m.arange(B.row.start,o.min(k.length,B.row.end),B.row.step),P=m.arange(B.col.start,o.min(k[0].length,B.col.end),B.col.step),oe.forEach((function(ge,ie){P.forEach((function(ee,J){k[ge][ee]=Y[ie][J]}))})),k},m.diagonal=function(k){var B=m.zeros(k.length,k.length);return k.forEach((function(Y,P){B[P][P]=Y})),B},m.copy=function(k){return k.map((function(B){return g(B)?B:B.map((function(Y){return Y}))}))};var L=m.prototype;return L.length=0,L.push=Array.prototype.push,L.sort=Array.prototype.sort,L.splice=Array.prototype.splice,L.slice=Array.prototype.slice,L.toArray=function(){return this.length>1?T.call(this):T.call(this)[0]},L.map=function(k,B){return m(m.map(this,k,B))},L.cumreduce=function(k,B){return m(m.cumreduce(this,k,B))},L.alter=function(k){return m.alter(this,k),this},(function(k){for(var B=0;B<k.length;B++)(function(Y){L[Y]=function(P){var oe,fe=this;return P?(setTimeout((function(){P.call(fe,L[Y].call(fe))})),this):(oe=m[Y](this),f(oe)?m(oe):oe)}})(k[B])})("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")),(function(k){for(var B=0;B<k.length;B++)(function(Y){L[Y]=function(P,oe){var fe=this;return oe?(setTimeout((function(){oe.call(fe,L[Y].call(fe,P))})),this):m(m[Y](this,P))}})(k[B])})("row col".split(" ")),(function(k){for(var B=0;B<k.length;B++)(function(Y){L[Y]=function(){return m(m[Y].apply(null,arguments))}})(k[B])})("create zeros ones rand identity".split(" ")),m})(Math),(function(o,b){var A=o.utils.isFunction;function T(f,u){return f-u}function l(f,u,g){return b.max(u,b.min(f,g))}o.sum=function(f){for(var u=0,g=f.length;--g>=0;)u+=f[g];return u},o.sumsqrd=function(f){for(var u=0,g=f.length;--g>=0;)u+=f[g]*f[g];return u},o.sumsqerr=function(f){for(var u,g=o.mean(f),m=0,w=f.length;--w>=0;)m+=(u=f[w]-g)*u;return m},o.sumrow=function(f){for(var u=0,g=f.length;--g>=0;)u+=f[g];return u},o.product=function(f){for(var u=1,g=f.length;--g>=0;)u*=f[g];return u},o.min=function(f){for(var u=f[0],g=0;++g<f.length;)f[g]<u&&(u=f[g]);return u},o.max=function(f){for(var u=f[0],g=0;++g<f.length;)f[g]>u&&(u=f[g]);return u},o.unique=function(f){for(var u={},g=[],m=0;m<f.length;m++)u[f[m]]||(u[f[m]]=!0,g.push(f[m]));return g},o.mean=function(f){return o.sum(f)/f.length},o.meansqerr=function(f){return o.sumsqerr(f)/f.length},o.geomean=function(f){var u=f.map(b.log),g=o.mean(u);return b.exp(g)},o.median=function(f){var u=f.length,g=f.slice().sort(T);return 1&u?g[u/2|0]:(g[u/2-1]+g[u/2])/2},o.cumsum=function(f){return o.cumreduce(f,(function(u,g){return u+g}))},o.cumprod=function(f){return o.cumreduce(f,(function(u,g){return u*g}))},o.diff=function(f){var u,g=[],m=f.length;for(u=1;u<m;u++)g.push(f[u]-f[u-1]);return g},o.rank=function(f){var u,g=[],m={};for(u=0;u<f.length;u++)m[L=f[u]]?m[L]++:(m[L]=1,g.push(L));var w=g.sort(T),C={},I=1;for(u=0;u<w.length;u++){var L,k=m[L=w[u]],B=(I+(I+k-1))/2;C[L]=B,I+=k}return f.map((function(Y){return C[Y]}))},o.mode=function(f){var u,g=f.length,m=f.slice().sort(T),w=1,C=0,I=0,L=[];for(u=0;u<g;u++)m[u]===m[u+1]?w++:(w>C?(L=[m[u]],C=w,I=0):w===C&&(L.push(m[u]),I++),w=1);return I===0?L[0]:L},o.range=function(f){return o.max(f)-o.min(f)},o.variance=function(f,u){return o.sumsqerr(f)/(f.length-(u?1:0))},o.pooledvariance=function(f){return f.reduce((function(u,g){return u+o.sumsqerr(g)}),0)/(f.reduce((function(u,g){return u+g.length}),0)-f.length)},o.deviation=function(f){for(var u=o.mean(f),g=f.length,m=new Array(g),w=0;w<g;w++)m[w]=f[w]-u;return m},o.stdev=function(f,u){return b.sqrt(o.variance(f,u))},o.pooledstdev=function(f){return b.sqrt(o.pooledvariance(f))},o.meandev=function(f){for(var u=o.mean(f),g=[],m=f.length-1;m>=0;m--)g.push(b.abs(f[m]-u));return o.mean(g)},o.meddev=function(f){for(var u=o.median(f),g=[],m=f.length-1;m>=0;m--)g.push(b.abs(f[m]-u));return o.median(g)},o.coeffvar=function(f){return o.stdev(f)/o.mean(f)},o.quartiles=function(f){var u=f.length,g=f.slice().sort(T);return[g[b.round(u/4)-1],g[b.round(u/2)-1],g[b.round(3*u/4)-1]]},o.quantiles=function(f,u,g,m){var w,C,I,L,k,B=f.slice().sort(T),Y=[u.length],P=f.length;for(g===void 0&&(g=.375),m===void 0&&(m=.375),w=0;w<u.length;w++)I=P*(C=u[w])+(g+C*(1-g-m)),L=b.floor(l(I,1,P-1)),k=l(I-L,0,1),Y[w]=(1-k)*B[L-1]+k*B[L];return Y},o.percentile=function(f,u,g){var m=f.slice().sort(T),w=u*(m.length+(g?1:-1))+(g?0:1),C=parseInt(w),I=w-C;return C+1<m.length?m[C-1]+I*(m[C]-m[C-1]):m[C-1]},o.percentileOfScore=function(f,u,g){var m,w,C=0,I=f.length,L=!1;for(g==="strict"&&(L=!0),w=0;w<I;w++)m=f[w],(L&&m<u||!L&&m<=u)&&C++;return C/I},o.histogram=function(f,u){u=u||4;var g,m=o.min(f),w=(o.max(f)-m)/u,C=f.length,I=[];for(g=0;g<u;g++)I[g]=0;for(g=0;g<C;g++)I[b.min(b.floor((f[g]-m)/w),u-1)]+=1;return I},o.covariance=function(f,u){var g,m=o.mean(f),w=o.mean(u),C=f.length,I=new Array(C);for(g=0;g<C;g++)I[g]=(f[g]-m)*(u[g]-w);return o.sum(I)/(C-1)},o.corrcoeff=function(f,u){return o.covariance(f,u)/o.stdev(f,1)/o.stdev(u,1)},o.spearmancoeff=function(f,u){return f=o.rank(f),u=o.rank(u),o.corrcoeff(f,u)},o.stanMoment=function(f,u){for(var g=o.mean(f),m=o.stdev(f),w=f.length,C=0,I=0;I<w;I++)C+=b.pow((f[I]-g)/m,u);return C/f.length},o.skewness=function(f){return o.stanMoment(f,3)},o.kurtosis=function(f){return o.stanMoment(f,4)-3};var a=o.prototype;(function(f){for(var u=0;u<f.length;u++)(function(g){a[g]=function(m,w){var C=[],I=0,L=this;if(A(m)&&(w=m,m=!1),w)return setTimeout((function(){w.call(L,a[g].call(L,m))})),this;if(this.length>1){for(L=m===!0?this:this.transpose();I<L.length;I++)C[I]=o[g](L[I]);return C}return o[g](this[0],m)}})(f[u])})("cumsum cumprod".split(" ")),(function(f){for(var u=0;u<f.length;u++)(function(g){a[g]=function(m,w){var C=[],I=0,L=this;if(A(m)&&(w=m,m=!1),w)return setTimeout((function(){w.call(L,a[g].call(L,m))})),this;if(this.length>1){for(g!=="sumrow"&&(L=m===!0?this:this.transpose());I<L.length;I++)C[I]=o[g](L[I]);return m===!0?o[g](o.utils.toVector(C)):C}return o[g](this[0],m)}})(f[u])})("sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(" ")),(function(f){for(var u=0;u<f.length;u++)(function(g){a[g]=function(){var m,w=[],C=0,I=this,L=Array.prototype.slice.call(arguments);if(A(L[L.length-1])){m=L[L.length-1];var k=L.slice(0,L.length-1);return setTimeout((function(){m.call(I,a[g].apply(I,k))})),this}m=void 0;var B=function(Y){return o[g].apply(I,[Y].concat(L))};if(this.length>1){for(I=I.transpose();C<I.length;C++)w[C]=B(I[C]);return w}return B(this[0])}})(f[u])})("quantiles percentileOfScore".split(" "))})(v,Math),(function(o,b){o.gammaln=function(A){var T,l,a,f=0,u=[76.18009172947146,-86.50532032941678,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18],g=1.000000000190015;for(a=(l=T=A)+5.5,a-=(T+.5)*b.log(a);f<6;f++)g+=u[f]/++l;return b.log(2.5066282746310007*g/T)-a},o.loggam=function(A){var T,l,a,f,u,g,m,w=[.08333333333333333,-.002777777777777778,.0007936507936507937,-.0005952380952380952,.0008417508417508418,-.001917526917526918,.00641025641025641,-.02955065359477124,.1796443723688307,-1.3924322169059];if(T=A,m=0,A==1||A==2)return 0;for(A<=7&&(T=A+(m=b.floor(7-A))),l=1/(T*T),a=2*b.PI,u=w[9],g=8;g>=0;g--)u*=l,u+=w[g];if(f=u/T+.5*b.log(a)+(T-.5)*b.log(T)-T,A<=7)for(g=1;g<=m;g++)f-=b.log(T-1),T-=1;return f},o.gammafn=function(A){var T,l,a,f,u=[-1.716185138865495,24.76565080557592,-379.80425647094563,629.3311553128184,866.9662027904133,-31451.272968848367,-36144.413418691176,66456.14382024054],g=[-30.8402300119739,315.35062697960416,-1015.1563674902192,-3107.771671572311,22538.11842098015,4755.846277527881,-134659.9598649693,-115132.2596755535],m=!1,w=0,C=0,I=0,L=A;if(A>171.6243769536076)return 1/0;if(L<=0){if(!(f=L%1+36e-17))return 1/0;m=(1&L?-1:1)*b.PI/b.sin(b.PI*f),L=1-L}for(a=L,l=L<1?L++:(L-=w=(0|L)-1)-1,T=0;T<8;++T)I=(I+u[T])*l,C=C*l+g[T];if(f=I/C+1,a<L)f/=a;else if(a>L)for(T=0;T<w;++T)f*=L,L++;return m&&(f=m/f),f},o.gammap=function(A,T){return o.lowRegGamma(A,T)*o.gammafn(A)},o.lowRegGamma=function(A,T){var l,a=o.gammaln(A),f=A,u=1/A,g=u,m=T+1-A,w=1/1e-30,C=1/m,I=C,L=1,k=-~(8.5*b.log(A>=1?A:1/A)+.4*A+17);if(T<0||A<=0)return NaN;if(T<A+1){for(;L<=k;L++)u+=g*=T/++f;return u*b.exp(-T+A*b.log(T)-a)}for(;L<=k;L++)I*=(C=1/(C=(l=-L*(L-A))*C+(m+=2)))*(w=m+l/w);return 1-I*b.exp(-T+A*b.log(T)-a)},o.factorialln=function(A){return A<0?NaN:o.gammaln(A+1)},o.factorial=function(A){return A<0?NaN:o.gammafn(A+1)},o.combination=function(A,T){return A>170||T>170?b.exp(o.combinationln(A,T)):o.factorial(A)/o.factorial(T)/o.factorial(A-T)},o.combinationln=function(A,T){return o.factorialln(A)-o.factorialln(T)-o.factorialln(A-T)},o.permutation=function(A,T){return o.factorial(A)/o.factorial(A-T)},o.betafn=function(A,T){if(!(A<=0||T<=0))return A+T>170?b.exp(o.betaln(A,T)):o.gammafn(A)*o.gammafn(T)/o.gammafn(A+T)},o.betaln=function(A,T){return o.gammaln(A)+o.gammaln(T)-o.gammaln(A+T)},o.betacf=function(A,T,l){var a,f,u,g,m=1e-30,w=1,C=T+l,I=T+1,L=T-1,k=1,B=1-C*A/I;for(b.abs(B)<m&&(B=m),g=B=1/B;w<=100&&(B=1+(f=w*(l-w)*A/((L+(a=2*w))*(T+a)))*B,b.abs(B)<m&&(B=m),k=1+f/k,b.abs(k)<m&&(k=m),g*=(B=1/B)*k,B=1+(f=-(T+w)*(C+w)*A/((T+a)*(I+a)))*B,b.abs(B)<m&&(B=m),k=1+f/k,b.abs(k)<m&&(k=m),g*=u=(B=1/B)*k,!(b.abs(u-1)<3e-7));w++);return g},o.gammapinv=function(A,T){var l,a,f,u,g,m,w=0,C=T-1,I=o.gammaln(T);if(A>=1)return b.max(100,T+100*b.sqrt(T));if(A<=0)return 0;for(T>1?(g=b.log(C),m=b.exp(C*(g-1)-I),u=A<.5?A:1-A,l=(2.30753+.27061*(a=b.sqrt(-2*b.log(u))))/(1+a*(.99229+.04481*a))-a,A<.5&&(l=-l),l=b.max(.001,T*b.pow(1-1/(9*T)-l/(3*b.sqrt(T)),3))):l=A<(a=1-T*(.253+.12*T))?b.pow(A/a,1/T):1-b.log(1-(A-a)/(1-a));w<12;w++){if(l<=0)return 0;if((l-=a=(f=(o.lowRegGamma(T,l)-A)/(a=T>1?m*b.exp(-(l-C)+C*(b.log(l)-g)):b.exp(-l+C*b.log(l)-I)))/(1-.5*b.min(1,f*((T-1)/l-1))))<=0&&(l=.5*(l+a)),b.abs(a)<1e-8*l)break}return l},o.erf=function(A){var T,l,a,f,u=[-1.3026537197817094,.6419697923564902,.019476473204185836,-.00956151478680863,-.000946595344482036,.000366839497852761,42523324806907e-18,-20278578112534e-18,-1624290004647e-18,130365583558e-17,15626441722e-18,-85238095915e-18,6529054439e-18,5059343495e-18,-991364156e-18,-227365122e-18,96467911e-18,2394038e-18,-6886027e-18,894487e-18,313092e-18,-112708e-18,381e-18,7106e-18,-1523e-18,-94e-18,121e-18,-28e-18],g=u.length-1,m=!1,w=0,C=0;for(A<0&&(A=-A,m=!0),l=4*(T=2/(2+A))-2;g>0;g--)a=w,w=l*w-C+u[g],C=a;return f=T*b.exp(-A*A+.5*(u[0]+l*w)-C),m?f-1:1-f},o.erfc=function(A){return 1-o.erf(A)},o.erfcinv=function(A){var T,l,a,f,u=0;if(A>=2)return-100;if(A<=0)return 100;for(f=A<1?A:2-A,T=-.70711*((2.30753+.27061*(a=b.sqrt(-2*b.log(f/2))))/(1+a*(.99229+.04481*a))-a);u<2;u++)T+=(l=o.erfc(T)-f)/(1.1283791670955126*b.exp(-T*T)-T*l);return A<1?T:-T},o.ibetainv=function(A,T,l){var a,f,u,g,m,w,C,I,L,k,B=T-1,Y=l-1,P=0;if(A<=0)return 0;if(A>=1)return 1;for(T>=1&&l>=1?(u=A<.5?A:1-A,w=(2.30753+.27061*(g=b.sqrt(-2*b.log(u))))/(1+g*(.99229+.04481*g))-g,A<.5&&(w=-w),C=(w*w-3)/6,I=2/(1/(2*T-1)+1/(2*l-1)),L=w*b.sqrt(C+I)/I-(1/(2*l-1)-1/(2*T-1))*(C+.8333333333333334-2/(3*I)),w=T/(T+l*b.exp(2*L))):(a=b.log(T/(T+l)),f=b.log(l/(T+l)),w=A<(g=b.exp(T*a)/T)/(L=g+(m=b.exp(l*f)/l))?b.pow(T*L*A,1/T):1-b.pow(l*L*(1-A),1/l)),k=-o.gammaln(T)-o.gammaln(l)+o.gammaln(T+l);P<10;P++){if(w===0||w===1)return w;if((w-=g=(m=(o.ibeta(w,T,l)-A)/(g=b.exp(B*b.log(w)+Y*b.log(1-w)+k)))/(1-.5*b.min(1,m*(B/w-Y/(1-w)))))<=0&&(w=.5*(w+g)),w>=1&&(w=.5*(w+g+1)),b.abs(g)<1e-8*w&&P>0)break}return w},o.ibeta=function(A,T,l){var a=A===0||A===1?0:b.exp(o.gammaln(T+l)-o.gammaln(T)-o.gammaln(l)+T*b.log(A)+l*b.log(1-A));return!(A<0||A>1)&&(A<(T+1)/(T+l+2)?a*o.betacf(A,T,l)/T:1-a*o.betacf(1-A,l,T)/l)},o.randn=function(A,T){var l,a,f,u,g;if(T||(T=A),A)return o.create(A,T,(function(){return o.randn()}));do l=o._random_fn(),a=1.7156*(o._random_fn()-.5),g=(f=l-.449871)*f+(u=b.abs(a)+.386595)*(.196*u-.25472*f);while(g>.27597&&(g>.27846||a*a>-4*b.log(l)*l*l));return a/l},o.randg=function(A,T,l){var a,f,u,g,m,w,C=A;if(l||(l=T),A||(A=1),T)return(w=o.zeros(T,l)).alter((function(){return o.randg(A)})),w;A<1&&(A+=1),a=A-.3333333333333333,f=1/b.sqrt(9*a);do{do g=1+f*(m=o.randn());while(g<=0);g*=g*g,u=o._random_fn()}while(u>1-.331*b.pow(m,4)&&b.log(u)>.5*m*m+a*(1-g+b.log(g)));if(A==C)return a*g;do u=o._random_fn();while(u===0);return b.pow(u,1/C)*a*g},(function(A){for(var T=0;T<A.length;T++)(function(l){o.fn[l]=function(){return o(o.map(this,(function(a){return o[l](a)})))}})(A[T])})("gammaln gammafn factorial factorialln".split(" ")),(function(A){for(var T=0;T<A.length;T++)(function(l){o.fn[l]=function(){return o(o[l].apply(null,arguments))}})(A[T])})("randn".split(" "))})(v,Math),(function(o,b){function A(l,a,f,u){for(var g,m=0,w=1,C=1,I=1,L=0,k=0;b.abs((C-k)/C)>u;)k=C,w=I+(g=-(a+L)*(a+f+L)*l/(a+2*L)/(a+2*L+1))*w,C=(m=C+g*m)+(g=(L+=1)*(f-L)*l/(a+2*L-1)/(a+2*L))*C,m/=I=w+g*I,w/=I,C/=I,I=1;return C/a}function T(l,a,f){var u=[.9815606342467192,.9041172563704749,.7699026741943047,.5873179542866175,.3678314989981802,.1252334085114689],g=[.04717533638651183,.10693932599531843,.16007832854334622,.20316742672306592,.2334925365383548,.24914704581340277],m=.5*l;if(m>=8)return 1;var w,C=2*o.normal.cdf(m,0,1,1,0)-1;C=C>=b.exp(-50/f)?b.pow(C,f):0;for(var I=m,L=(8-m)/(w=l>3?2:3),k=I+L,B=0,Y=f-1,P=1;P<=w;P++){for(var oe=0,fe=.5*(k+I),re=.5*(k-I),ge=1;ge<=12;ge++){var ie,ee=fe+re*(6<ge?u[(ie=12-ge+1)-1]:-u[(ie=ge)-1]),J=ee*ee;if(J>60)break;var ye=2*o.normal.cdf(ee,0,1,1,0)*.5-2*o.normal.cdf(ee,l,1,1,0)*.5;ye>=b.exp(-30/Y)&&(oe+=ye=g[ie-1]*b.exp(-.5*J)*b.pow(ye,Y))}B+=oe*=2*re*f/b.sqrt(2*b.PI),I=k,k+=L}return(C+=B)<=b.exp(-30/a)?0:(C=b.pow(C,a))>=1?1:C}(function(l){for(var a=0;a<l.length;a++)(function(f){o[f]=function u(g,m,w){return this instanceof u?(this._a=g,this._b=m,this._c=w,this):new u(g,m,w)},o.fn[f]=function(u,g,m){var w=o[f](u,g,m);return w.data=this,w},o[f].prototype.sample=function(u){var g=this._a,m=this._b,w=this._c;return u?o.alter(u,(function(){return o[f].sample(g,m,w)})):o[f].sample(g,m,w)},(function(u){for(var g=0;g<u.length;g++)(function(m){o[f].prototype[m]=function(w){var C=this._a,I=this._b,L=this._c;return w||w===0||(w=this.data),typeof w!="number"?o.fn.map.call(w,(function(k){return o[f][m](k,C,I,L)})):o[f][m](w,C,I,L)}})(u[g])})("pdf cdf inv".split(" ")),(function(u){for(var g=0;g<u.length;g++)(function(m){o[f].prototype[m]=function(){return o[f][m](this._a,this._b,this._c)}})(u[g])})("mean median mode variance".split(" "))})(l[a])})("beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(" ")),o.extend(o.beta,{pdf:function(l,a,f){return l>1||l<0?0:a==1&&f==1?1:a<512&&f<512?b.pow(l,a-1)*b.pow(1-l,f-1)/o.betafn(a,f):b.exp((a-1)*b.log(l)+(f-1)*b.log(1-l)-o.betaln(a,f))},cdf:function(l,a,f){return l>1||l<0?1*(l>1):o.ibeta(l,a,f)},inv:function(l,a,f){return o.ibetainv(l,a,f)},mean:function(l,a){return l/(l+a)},median:function(l,a){return o.ibetainv(.5,l,a)},mode:function(l,a){return(l-1)/(l+a-2)},sample:function(l,a){var f=o.randg(l);return f/(f+o.randg(a))},variance:function(l,a){return l*a/(b.pow(l+a,2)*(l+a+1))}}),o.extend(o.centralF,{pdf:function(l,a,f){var u;return l<0?0:a<=2?l===0&&a<2?1/0:l===0&&a===2?1:1/o.betafn(a/2,f/2)*b.pow(a/f,a/2)*b.pow(l,a/2-1)*b.pow(1+a/f*l,-(a+f)/2):(u=a*l/(f+l*a),a*(f/(f+l*a))/2*o.binomial.pdf((a-2)/2,(a+f-2)/2,u))},cdf:function(l,a,f){return l<0?0:o.ibeta(a*l/(a*l+f),a/2,f/2)},inv:function(l,a,f){return f/(a*(1/o.ibetainv(l,a/2,f/2)-1))},mean:function(l,a){return a>2?a/(a-2):void 0},mode:function(l,a){return l>2?a*(l-2)/(l*(a+2)):void 0},sample:function(l,a){return 2*o.randg(l/2)/l/(2*o.randg(a/2)/a)},variance:function(l,a){if(!(a<=4))return 2*a*a*(l+a-2)/(l*(a-2)*(a-2)*(a-4))}}),o.extend(o.cauchy,{pdf:function(l,a,f){return f<0?0:f/(b.pow(l-a,2)+b.pow(f,2))/b.PI},cdf:function(l,a,f){return b.atan((l-a)/f)/b.PI+.5},inv:function(l,a,f){return a+f*b.tan(b.PI*(l-.5))},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*b.sqrt(1/(2*o.randg(.5)))*a+l}}),o.extend(o.chisquare,{pdf:function(l,a){return l<0?0:l===0&&a===2?.5:b.exp((a/2-1)*b.log(l)-l/2-a/2*b.log(2)-o.gammaln(a/2))},cdf:function(l,a){return l<0?0:o.lowRegGamma(a/2,l/2)},inv:function(l,a){return 2*o.gammapinv(l,.5*a)},mean:function(l){return l},median:function(l){return l*b.pow(1-2/(9*l),3)},mode:function(l){return l-2>0?l-2:0},sample:function(l){return 2*o.randg(l/2)},variance:function(l){return 2*l}}),o.extend(o.exponential,{pdf:function(l,a){return l<0?0:a*b.exp(-a*l)},cdf:function(l,a){return l<0?0:1-b.exp(-a*l)},inv:function(l,a){return-b.log(1-l)/a},mean:function(l){return 1/l},median:function(l){return 1/l*b.log(2)},mode:function(){return 0},sample:function(l){return-1/l*b.log(o._random_fn())},variance:function(l){return b.pow(l,-2)}}),o.extend(o.gamma,{pdf:function(l,a,f){return l<0?0:l===0&&a===1?1/f:b.exp((a-1)*b.log(l)-l/f-o.gammaln(a)-a*b.log(f))},cdf:function(l,a,f){return l<0?0:o.lowRegGamma(a,l/f)},inv:function(l,a,f){return o.gammapinv(l,a)*f},mean:function(l,a){return l*a},mode:function(l,a){if(l>1)return(l-1)*a},sample:function(l,a){return o.randg(l)*a},variance:function(l,a){return l*a*a}}),o.extend(o.invgamma,{pdf:function(l,a,f){return l<=0?0:b.exp(-(a+1)*b.log(l)-f/l-o.gammaln(a)+a*b.log(f))},cdf:function(l,a,f){return l<=0?0:1-o.lowRegGamma(a,f/l)},inv:function(l,a,f){return f/o.gammapinv(1-l,a)},mean:function(l,a){return l>1?a/(l-1):void 0},mode:function(l,a){return a/(l+1)},sample:function(l,a){return a/o.randg(l)},variance:function(l,a){if(!(l<=2))return a*a/((l-1)*(l-1)*(l-2))}}),o.extend(o.kumaraswamy,{pdf:function(l,a,f){return l===0&&a===1?f:l===1&&f===1?a:b.exp(b.log(a)+b.log(f)+(a-1)*b.log(l)+(f-1)*b.log(1-b.pow(l,a)))},cdf:function(l,a,f){return l<0?0:l>1?1:1-b.pow(1-b.pow(l,a),f)},inv:function(l,a,f){return b.pow(1-b.pow(1-l,1/f),1/a)},mean:function(l,a){return a*o.gammafn(1+1/l)*o.gammafn(a)/o.gammafn(1+1/l+a)},median:function(l,a){return b.pow(1-b.pow(2,-1/a),1/l)},mode:function(l,a){if(l>=1&&a>=1&&l!==1&&a!==1)return b.pow((l-1)/(l*a-1),1/l)},variance:function(){throw new Error("variance not yet implemented")}}),o.extend(o.lognormal,{pdf:function(l,a,f){return l<=0?0:b.exp(-b.log(l)-.5*b.log(2*b.PI)-b.log(f)-b.pow(b.log(l)-a,2)/(2*f*f))},cdf:function(l,a,f){return l<0?0:.5+.5*o.erf((b.log(l)-a)/b.sqrt(2*f*f))},inv:function(l,a,f){return b.exp(-1.4142135623730951*f*o.erfcinv(2*l)+a)},mean:function(l,a){return b.exp(l+a*a/2)},median:function(l){return b.exp(l)},mode:function(l,a){return b.exp(l-a*a)},sample:function(l,a){return b.exp(o.randn()*a+l)},variance:function(l,a){return(b.exp(a*a)-1)*b.exp(2*l+a*a)}}),o.extend(o.noncentralt,{pdf:function(l,a,f){return b.abs(f)<1e-14?o.studentt.pdf(l,a):b.abs(l)<1e-14?b.exp(o.gammaln((a+1)/2)-f*f/2-.5*b.log(b.PI*a)-o.gammaln(a/2)):a/l*(o.noncentralt.cdf(l*b.sqrt(1+2/a),a+2,f)-o.noncentralt.cdf(l,a,f))},cdf:function(l,a,f){var u=1e-14;if(b.abs(f)<u)return o.studentt.cdf(l,a);var g=!1;l<0&&(g=!0,f=-f);for(var m=o.normal.cdf(-f,0,1),w=u+1,C=w,I=l*l/(l*l+a),L=0,k=b.exp(-f*f/2),B=b.exp(-f*f/2-.5*b.log(2)-o.gammaln(1.5))*f;L<200||C>u||w>u;)C=w,L>0&&(k*=f*f/(2*L),B*=f*f/(2*(L+.5))),m+=.5*(w=k*o.beta.cdf(I,L+.5,a/2)+B*o.beta.cdf(I,L+1,a/2)),L++;return g?1-m:m}}),o.extend(o.normal,{pdf:function(l,a,f){return b.exp(-.5*b.log(2*b.PI)-b.log(f)-b.pow(l-a,2)/(2*f*f))},cdf:function(l,a,f){return .5*(1+o.erf((l-a)/b.sqrt(2*f*f)))},inv:function(l,a,f){return-1.4142135623730951*f*o.erfcinv(2*l)+a},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*a+l},variance:function(l,a){return a*a}}),o.extend(o.pareto,{pdf:function(l,a,f){return l<a?0:f*b.pow(a,f)/b.pow(l,f+1)},cdf:function(l,a,f){return l<a?0:1-b.pow(a/l,f)},inv:function(l,a,f){return a/b.pow(1-l,1/f)},mean:function(l,a){if(!(a<=1))return a*b.pow(l,a)/(a-1)},median:function(l,a){return l*(a*b.SQRT2)},mode:function(l){return l},variance:function(l,a){if(!(a<=2))return l*l*a/(b.pow(a-1,2)*(a-2))}}),o.extend(o.studentt,{pdf:function(l,a){return a=a>1e100?1e100:a,1/(b.sqrt(a)*o.betafn(.5,a/2))*b.pow(1+l*l/a,-(a+1)/2)},cdf:function(l,a){var f=a/2;return o.ibeta((l+b.sqrt(l*l+a))/(2*b.sqrt(l*l+a)),f,f)},inv:function(l,a){var f=o.ibetainv(2*b.min(l,1-l),.5*a,.5);return f=b.sqrt(a*(1-f)/f),l>.5?f:-f},mean:function(l){return l>1?0:void 0},median:function(){return 0},mode:function(){return 0},sample:function(l){return o.randn()*b.sqrt(l/(2*o.randg(l/2)))},variance:function(l){return l>2?l/(l-2):l>1?1/0:void 0}}),o.extend(o.weibull,{pdf:function(l,a,f){return l<0||a<0||f<0?0:f/a*b.pow(l/a,f-1)*b.exp(-b.pow(l/a,f))},cdf:function(l,a,f){return l<0?0:1-b.exp(-b.pow(l/a,f))},inv:function(l,a,f){return a*b.pow(-b.log(1-l),1/f)},mean:function(l,a){return l*o.gammafn(1+1/a)},median:function(l,a){return l*b.pow(b.log(2),1/a)},mode:function(l,a){return a<=1?0:l*b.pow((a-1)/a,1/a)},sample:function(l,a){return l*b.pow(-b.log(o._random_fn()),1/a)},variance:function(l,a){return l*l*o.gammafn(1+2/a)-b.pow(o.weibull.mean(l,a),2)}}),o.extend(o.uniform,{pdf:function(l,a,f){return l<a||l>f?0:1/(f-a)},cdf:function(l,a,f){return l<a?0:l<f?(l-a)/(f-a):1},inv:function(l,a,f){return a+l*(f-a)},mean:function(l,a){return .5*(l+a)},median:function(l,a){return o.mean(l,a)},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return l/2+a/2+(a/2-l/2)*(2*o._random_fn()-1)},variance:function(l,a){return b.pow(a-l,2)/12}}),o.extend(o.binomial,{pdf:function(l,a,f){return f===0||f===1?a*f===l?1:0:o.combination(a,l)*b.pow(f,l)*b.pow(1-f,a-l)},cdf:function(l,a,f){var u,g=1e-10;if(l<0)return 0;if(l>=a)return 1;if(f<0||f>1||a<=0)return NaN;var m=f,w=(l=b.floor(l))+1,C=a-l,I=w+C,L=b.exp(o.gammaln(I)-o.gammaln(C)-o.gammaln(w)+w*b.log(m)+C*b.log(1-m));return u=m<(w+1)/(I+2)?L*A(m,w,C,g):1-L*A(1-m,C,w,g),b.round(1/g*(1-u))/(1/g)}}),o.extend(o.negbin,{pdf:function(l,a,f){return l===l>>>0&&(l<0?0:o.combination(l+a-1,a-1)*b.pow(1-f,l)*b.pow(f,a))},cdf:function(l,a,f){var u=0,g=0;if(l<0)return 0;for(;g<=l;g++)u+=o.negbin.pdf(g,a,f);return u}}),o.extend(o.hypgeom,{pdf:function(l,a,f,u){if(l!=l|0)return!1;if(l<0||l<f-(a-u)||l>u||l>f)return 0;if(2*f>a)return 2*u>a?o.hypgeom.pdf(a-f-u+l,a,a-f,a-u):o.hypgeom.pdf(u-l,a,a-f,u);if(2*u>a)return o.hypgeom.pdf(f-l,a,f,a-u);if(f<u)return o.hypgeom.pdf(l,a,u,f);for(var g=1,m=0,w=0;w<l;w++){for(;g>1&&m<u;)g*=1-f/(a-m),m++;g*=(u-w)*(f-w)/((w+1)*(a-f-u+w+1))}for(;m<u;m++)g*=1-f/(a-m);return b.min(1,b.max(0,g))},cdf:function(l,a,f,u){if(l<0||l<f-(a-u))return 0;if(l>=u||l>=f)return 1;if(2*f>a)return 2*u>a?o.hypgeom.cdf(a-f-u+l,a,a-f,a-u):1-o.hypgeom.cdf(u-l-1,a,a-f,u);if(2*u>a)return 1-o.hypgeom.cdf(f-l-1,a,f,a-u);if(f<u)return o.hypgeom.cdf(l,a,u,f);for(var g=1,m=1,w=0,C=0;C<l;C++){for(;g>1&&w<u;){var I=1-f/(a-w);m*=I,g*=I,w++}g+=m*=(u-C)*(f-C)/((C+1)*(a-f-u+C+1))}for(;w<u;w++)g*=1-f/(a-w);return b.min(1,b.max(0,g))}}),o.extend(o.poisson,{pdf:function(l,a){return a<0||l%1!=0||l<0?0:b.pow(a,l)*b.exp(-a)/o.factorial(l)},cdf:function(l,a){var f=[],u=0;if(l<0)return 0;for(;u<=l;u++)f.push(o.poisson.pdf(u,a));return o.sum(f)},mean:function(l){return l},variance:function(l){return l},sampleSmall:function(l){var a=1,f=0,u=b.exp(-l);do f++,a*=o._random_fn();while(a>u);return f-1},sampleLarge:function(l){var a,f,u,g,m,w,C,I,L,k,B=l;for(g=b.sqrt(B),m=b.log(B),w=.02483*(C=.931+2.53*g)-.059,I=1.1239+1.1328/(C-3.4),L=.9277-3.6224/(C-2);;)if(f=b.random()-.5,u=b.random(),k=.5-b.abs(f),a=b.floor((2*w/k+C)*f+B+.43),k>=.07&&u<=L||!(a<0||k<.013&&u>k)&&b.log(u)+b.log(I)-b.log(w/(k*k)+C)<=a*m-B-o.loggam(a+1))return a},sample:function(l){return l<10?this.sampleSmall(l):this.sampleLarge(l)}}),o.extend(o.triangular,{pdf:function(l,a,f,u){return f<=a||u<a||u>f?NaN:l<a||l>f?0:l<u?2*(l-a)/((f-a)*(u-a)):l===u?2/(f-a):2*(f-l)/((f-a)*(f-u))},cdf:function(l,a,f,u){return f<=a||u<a||u>f?NaN:l<=a?0:l>=f?1:l<=u?b.pow(l-a,2)/((f-a)*(u-a)):1-b.pow(f-l,2)/((f-a)*(f-u))},inv:function(l,a,f,u){return f<=a||u<a||u>f?NaN:l<=(u-a)/(f-a)?a+(f-a)*b.sqrt(l*((u-a)/(f-a))):a+(f-a)*(1-b.sqrt((1-l)*(1-(u-a)/(f-a))))},mean:function(l,a,f){return(l+a+f)/3},median:function(l,a,f){return f<=(l+a)/2?a-b.sqrt((a-l)*(a-f))/b.sqrt(2):f>(l+a)/2?l+b.sqrt((a-l)*(f-l))/b.sqrt(2):void 0},mode:function(l,a,f){return f},sample:function(l,a,f){var u=o._random_fn();return u<(f-l)/(a-l)?l+b.sqrt(u*(a-l)*(f-l)):a-b.sqrt((1-u)*(a-l)*(a-f))},variance:function(l,a,f){return(l*l+a*a+f*f-l*a-l*f-a*f)/18}}),o.extend(o.arcsine,{pdf:function(l,a,f){return f<=a?NaN:l<=a||l>=f?0:2/b.PI*b.pow(b.pow(f-a,2)-b.pow(2*l-a-f,2),-.5)},cdf:function(l,a,f){return l<a?0:l<f?2/b.PI*b.asin(b.sqrt((l-a)/(f-a))):1},inv:function(l,a,f){return a+(.5-.5*b.cos(b.PI*l))*(f-a)},mean:function(l,a){return a<=l?NaN:(l+a)/2},median:function(l,a){return a<=l?NaN:(l+a)/2},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return(l+a)/2+(a-l)/2*b.sin(2*b.PI*o.uniform.sample(0,1))},variance:function(l,a){return a<=l?NaN:b.pow(a-l,2)/8}}),o.extend(o.laplace,{pdf:function(l,a,f){return f<=0?0:b.exp(-b.abs(l-a)/f)/(2*f)},cdf:function(l,a,f){return f<=0?0:l<a?.5*b.exp((l-a)/f):1-.5*b.exp(-(l-a)/f)},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},variance:function(l,a){return 2*a*a},sample:function(l,a){var f,u=o._random_fn()-.5;return l-a*((f=u)/b.abs(f))*b.log(1-2*b.abs(u))}}),o.extend(o.tukey,{cdf:function(l,a,f){var u=a,g=[.9894009349916499,.9445750230732326,.8656312023878318,.755404408355003,.6178762444026438,.45801677765722737,.2816035507792589,.09501250983763744],m=[.027152459411754096,.062253523938647894,.09515851168249279,.12462897125553388,.14959598881657674,.16915651939500254,.18260341504492358,.1894506104550685];if(l<=0)return 0;if(f<2||u<2)return NaN;if(!Number.isFinite(l))return 1;if(f>25e3)return T(l,1,u);var w,C=.5*f,I=C*b.log(f)-f*b.log(2)-o.gammaln(C),L=C-1,k=.25*f;w=f<=100?1:f<=800?.5:f<=5e3?.25:.125,I+=b.log(w);for(var B=0,Y=1;Y<=50;Y++){for(var P=0,oe=(2*Y-1)*w,fe=1;fe<=16;fe++){var re,ge;8<fe?(re=fe-8-1,ge=I+L*b.log(oe+g[re]*w)-(g[re]*w+oe)*k):(re=fe-1,ge=I+L*b.log(oe-g[re]*w)+(g[re]*w-oe)*k),ge>=-30&&(P+=T(8<fe?l*b.sqrt(.5*(g[re]*w+oe)):l*b.sqrt(.5*(-g[re]*w+oe)),1,u)*m[re]*b.exp(ge))}if(Y*w>=1&&P<=1e-14)break;B+=P}if(P>1e-14)throw new Error("tukey.cdf failed to converge");return B>1&&(B=1),B},inv:function(l,a,f){if(f<2||a<2)return NaN;if(l<0||l>1)return NaN;if(l===0)return 0;if(l===1)return 1/0;var u,g=(function(L,k,B){var Y=.5-.5*L,P=b.sqrt(b.log(1/(Y*Y))),oe=P+((((-453642210148e-16*P-.204231210125)*P-.342242088547)*P-1)*P+.322232421088)/((((.0038560700634*P+.10353775285)*P+.531103462366)*P+.588581570495)*P+.099348462606);B<120&&(oe+=(oe*oe*oe+oe)/B/4);var fe=.8832-.2368*oe;return B<120&&(fe+=-1.214/B+1.208*oe/B),oe*(fe*b.log(k-1)+1.4142)})(l,a,f),m=o.tukey.cdf(g,a,f)-l;u=m>0?b.max(0,g-1):g+1;for(var w,C=o.tukey.cdf(u,a,f)-l,I=1;I<50;I++)if(w=u-C*(u-g)/(C-m),m=C,g=u,w<0&&(w=0,C=-l),C=o.tukey.cdf(w,a,f)-l,u=w,b.abs(u-g)<1e-4)return w;throw new Error("tukey.inv failed to converge")}})})(v,Math),(function(o,b){var A,T,l=Array.prototype.push,a=o.utils.isArray;function f(u){return a(u)||u instanceof o}o.extend({add:function(u,g){return f(g)?(f(g[0])||(g=[g]),o.map(u,(function(m,w,C){return m+g[w][C]}))):o.map(u,(function(m){return m+g}))},subtract:function(u,g){return f(g)?(f(g[0])||(g=[g]),o.map(u,(function(m,w,C){return m-g[w][C]||0}))):o.map(u,(function(m){return m-g}))},divide:function(u,g){return f(g)?(f(g[0])||(g=[g]),o.multiply(u,o.inv(g))):o.map(u,(function(m){return m/g}))},multiply:function(u,g){var m,w,C,I,L,k,B,Y;if(u.length===void 0&&g.length===void 0)return u*g;if(L=u.length,k=u[0].length,B=o.zeros(L,C=f(g)?g[0].length:k),Y=0,f(g)){for(;Y<C;Y++)for(m=0;m<L;m++){for(I=0,w=0;w<k;w++)I+=u[m][w]*g[w][Y];B[m][Y]=I}return L===1&&Y===1?B[0][0]:B}return o.map(u,(function(P){return P*g}))},outer:function(u,g){return o.multiply(u.map((function(m){return[m]})),[g])},dot:function(u,g){f(u[0])||(u=[u]),f(g[0])||(g=[g]);for(var m,w,C=u[0].length===1&&u.length!==1?o.transpose(u):u,I=g[0].length===1&&g.length!==1?o.transpose(g):g,L=[],k=0,B=C.length,Y=C[0].length;k<B;k++){for(L[k]=[],m=0,w=0;w<Y;w++)m+=C[k][w]*I[k][w];L[k]=m}return L.length===1?L[0]:L},pow:function(u,g){return o.map(u,(function(m){return b.pow(m,g)}))},exp:function(u){return o.map(u,(function(g){return b.exp(g)}))},log:function(u){return o.map(u,(function(g){return b.log(g)}))},abs:function(u){return o.map(u,(function(g){return b.abs(g)}))},norm:function(u,g){var m=0,w=0;for(isNaN(g)&&(g=2),f(u[0])&&(u=u[0]);w<u.length;w++)m+=b.pow(b.abs(u[w]),g);return b.pow(m,1/g)},angle:function(u,g){return b.acos(o.dot(u,g)/(o.norm(u)*o.norm(g)))},aug:function(u,g){var m,w=[];for(m=0;m<u.length;m++)w.push(u[m].slice());for(m=0;m<w.length;m++)l.apply(w[m],g[m]);return w},inv:function(u){for(var g,m=u.length,w=u[0].length,C=o.identity(m,w),I=o.gauss_jordan(u,C),L=[],k=0;k<m;k++)for(L[k]=[],g=w;g<I[0].length;g++)L[k][g-w]=I[k][g];return L},det:function u(g){if(g.length===2)return g[0][0]*g[1][1]-g[0][1]*g[1][0];for(var m=0,w=0;w<g.length;w++){for(var C=[],I=1;I<g.length;I++){C[I-1]=[];for(var L=0;L<g.length;L++)L<w?C[I-1][L]=g[I][L]:L>w&&(C[I-1][L-1]=g[I][L])}var k=w%2?-1:1;m+=u(C)*g[0][w]*k}return m},gauss_elimination:function(u,g){var m,w,C,I,L=0,k=0,B=u.length,Y=u[0].length,P=1,oe=0,fe=[];for(m=(u=o.aug(u,g))[0].length,L=0;L<B;L++){for(w=u[L][L],k=L,I=L+1;I<Y;I++)w<b.abs(u[I][L])&&(w=u[I][L],k=I);if(k!=L)for(I=0;I<m;I++)C=u[L][I],u[L][I]=u[k][I],u[k][I]=C;for(k=L+1;k<B;k++)for(P=u[k][L]/u[L][L],I=L;I<m;I++)u[k][I]=u[k][I]-P*u[L][I]}for(L=B-1;L>=0;L--){for(oe=0,k=L+1;k<=B-1;k++)oe+=fe[k]*u[L][k];fe[L]=(u[L][m-1]-oe)/u[L][L]}return fe},gauss_jordan:function(u,g){var m,w,C,I=o.aug(u,g),L=I.length,k=I[0].length,B=0;for(w=0;w<L;w++){var Y=w;for(C=w+1;C<L;C++)b.abs(I[C][w])>b.abs(I[Y][w])&&(Y=C);var P=I[w];for(I[w]=I[Y],I[Y]=P,C=w+1;C<L;C++)for(B=I[C][w]/I[w][w],m=w;m<k;m++)I[C][m]-=I[w][m]*B}for(w=L-1;w>=0;w--){for(B=I[w][w],C=0;C<w;C++)for(m=k-1;m>w-1;m--)I[C][m]-=I[w][m]*I[C][w]/B;for(I[w][w]/=B,m=L;m<k;m++)I[w][m]/=B}return I},triaUpSolve:function(u,g){var m,w=u[0].length,C=o.zeros(1,w)[0],I=!1;return g[0].length!=null&&(g=g.map((function(L){return L[0]})),I=!0),o.arange(w-1,-1,-1).forEach((function(L){m=o.arange(L+1,w).map((function(k){return C[k]*u[L][k]})),C[L]=(g[L]-o.sum(m))/u[L][L]})),I?C.map((function(L){return[L]})):C},triaLowSolve:function(u,g){var m,w=u[0].length,C=o.zeros(1,w)[0],I=!1;return g[0].length!=null&&(g=g.map((function(L){return L[0]})),I=!0),o.arange(w).forEach((function(L){m=o.arange(L).map((function(k){return u[L][k]*C[k]})),C[L]=(g[L]-o.sum(m))/u[L][L]})),I?C.map((function(L){return[L]})):C},lu:function(u){var g,m=u.length,w=o.identity(m),C=o.zeros(u.length,u[0].length);return o.arange(m).forEach((function(I){C[0][I]=u[0][I]})),o.arange(1,m).forEach((function(I){o.arange(I).forEach((function(L){g=o.arange(L).map((function(k){return w[I][k]*C[k][L]})),w[I][L]=(u[I][L]-o.sum(g))/C[L][L]})),o.arange(I,m).forEach((function(L){g=o.arange(I).map((function(k){return w[I][k]*C[k][L]})),C[I][L]=u[g.length][L]-o.sum(g)}))})),[w,C]},cholesky:function(u){var g,m=u.length,w=o.zeros(u.length,u[0].length);return o.arange(m).forEach((function(C){g=o.arange(C).map((function(I){return b.pow(w[C][I],2)})),w[C][C]=b.sqrt(u[C][C]-o.sum(g)),o.arange(C+1,m).forEach((function(I){g=o.arange(C).map((function(L){return w[C][L]*w[I][L]})),w[I][C]=(u[C][I]-o.sum(g))/w[C][C]}))})),w},gauss_jacobi:function(u,g,m,w){for(var C,I,L,k,B=0,Y=0,P=u.length,oe=[],fe=[],re=[];B<P;B++)for(oe[B]=[],fe[B]=[],re[B]=[],Y=0;Y<P;Y++)B>Y?(oe[B][Y]=u[B][Y],fe[B][Y]=re[B][Y]=0):B<Y?(fe[B][Y]=u[B][Y],oe[B][Y]=re[B][Y]=0):(re[B][Y]=u[B][Y],oe[B][Y]=fe[B][Y]=0);for(L=o.multiply(o.multiply(o.inv(re),o.add(oe,fe)),-1),I=o.multiply(o.inv(re),g),C=m,k=o.add(o.multiply(L,m),I),B=2;b.abs(o.norm(o.subtract(k,C)))>w;)C=k,k=o.add(o.multiply(L,C),I),B++;return k},gauss_seidel:function(u,g,m,w){for(var C,I,L,k,B,Y=0,P=u.length,oe=[],fe=[],re=[];Y<P;Y++)for(oe[Y]=[],fe[Y]=[],re[Y]=[],C=0;C<P;C++)Y>C?(oe[Y][C]=u[Y][C],fe[Y][C]=re[Y][C]=0):Y<C?(fe[Y][C]=u[Y][C],oe[Y][C]=re[Y][C]=0):(re[Y][C]=u[Y][C],oe[Y][C]=fe[Y][C]=0);for(k=o.multiply(o.multiply(o.inv(o.add(re,oe)),fe),-1),L=o.multiply(o.inv(o.add(re,oe)),g),I=m,B=o.add(o.multiply(k,m),L),Y=2;b.abs(o.norm(o.subtract(B,I)))>w;)I=B,B=o.add(o.multiply(k,I),L),Y+=1;return B},SOR:function(u,g,m,w,C){for(var I,L,k,B,Y,P=0,oe=u.length,fe=[],re=[],ge=[];P<oe;P++)for(fe[P]=[],re[P]=[],ge[P]=[],I=0;I<oe;I++)P>I?(fe[P][I]=u[P][I],re[P][I]=ge[P][I]=0):P<I?(re[P][I]=u[P][I],fe[P][I]=ge[P][I]=0):(ge[P][I]=u[P][I],fe[P][I]=re[P][I]=0);for(B=o.multiply(o.inv(o.add(ge,o.multiply(fe,C))),o.subtract(o.multiply(ge,1-C),o.multiply(re,C))),k=o.multiply(o.multiply(o.inv(o.add(ge,o.multiply(fe,C))),g),C),L=m,Y=o.add(o.multiply(B,m),k),P=2;b.abs(o.norm(o.subtract(Y,L)))>w;)L=Y,Y=o.add(o.multiply(B,L),k),P++;return Y},householder:function(u){for(var g,m,w,C,I=u.length,L=u[0].length,k=0,B=[],Y=[];k<I-1;k++){for(g=0,C=k+1;C<L;C++)g+=u[C][k]*u[C][k];for(g=(u[k+1][k]>0?-1:1)*b.sqrt(g),m=b.sqrt((g*g-u[k+1][k]*g)/2),(B=o.zeros(I,1))[k+1][0]=(u[k+1][k]-g)/(2*m),w=k+2;w<I;w++)B[w][0]=u[w][k]/(2*m);Y=o.subtract(o.identity(I,L),o.multiply(o.multiply(B,o.transpose(B)),2)),u=o.multiply(Y,o.multiply(u,Y))}return u},QR:(A=o.sum,T=o.arange,function(u){var g,m,w,C=u.length,I=u[0].length,L=o.zeros(I,I);for(u=o.copy(u),m=0;m<I;m++){for(L[m][m]=b.sqrt(A(T(C).map((function(k){return u[k][m]*u[k][m]})))),g=0;g<C;g++)u[g][m]=u[g][m]/L[m][m];for(w=m+1;w<I;w++)for(L[m][w]=A(T(C).map((function(k){return u[k][m]*u[k][w]}))),g=0;g<C;g++)u[g][w]=u[g][w]-u[g][m]*L[m][w]}return[u,L]}),lstsq:function(u,g){var m=!1;g[0].length===void 0&&(g=g.map((function(oe){return[oe]})),m=!0);var w=o.QR(u),C=w[0],I=w[1],L=u[0].length,k=o.slice(C,{col:{end:L}}),B=(function(oe){var fe=(oe=o.copy(oe)).length,re=o.identity(fe);return o.arange(fe-1,-1,-1).forEach((function(ge){o.sliceAssign(re,{row:ge},o.divide(o.slice(re,{row:ge}),oe[ge][ge])),o.sliceAssign(oe,{row:ge},o.divide(o.slice(oe,{row:ge}),oe[ge][ge])),o.arange(ge).forEach((function(ie){var ee=o.multiply(oe[ie][ge],-1),J=o.slice(oe,{row:ie}),ye=o.multiply(o.slice(oe,{row:ge}),ee);o.sliceAssign(oe,{row:ie},o.add(J,ye));var ke=o.slice(re,{row:ie}),me=o.multiply(o.slice(re,{row:ge}),ee);o.sliceAssign(re,{row:ie},o.add(ke,me))}))})),re})(o.slice(I,{row:{end:L}})),Y=o.transpose(k);Y[0].length===void 0&&(Y=[Y]);var P=o.multiply(o.multiply(B,Y),g);return P.length===void 0&&(P=[[P]]),m?P.map((function(oe){return oe[0]})):P},jacobi:function(u){for(var g,m,w,C,I,L,k,B=1,Y=u.length,P=o.identity(Y,Y),oe=[];B===1;){for(I=u[0][1],w=0,C=1,g=0;g<Y;g++)for(m=0;m<Y;m++)g!=m&&I<b.abs(u[g][m])&&(I=b.abs(u[g][m]),w=g,C=m);for(L=u[w][w]===u[C][C]?u[w][C]>0?b.PI/4:-b.PI/4:b.atan(2*u[w][C]/(u[w][w]-u[C][C]))/2,(k=o.identity(Y,Y))[w][w]=b.cos(L),k[w][C]=-b.sin(L),k[C][w]=b.sin(L),k[C][C]=b.cos(L),P=o.multiply(P,k),u=o.multiply(o.multiply(o.inv(k),u),k),B=0,g=1;g<Y;g++)for(m=1;m<Y;m++)g!=m&&b.abs(u[g][m])>.001&&(B=1)}for(g=0;g<Y;g++)oe.push(u[g][g]);return[P,oe]},rungekutta:function(u,g,m,w,C,I){var L,k,B;if(I===2)for(;w<=m;)C+=((L=g*u(w,C))+(k=g*u(w+g,C+L)))/2,w+=g;if(I===4)for(;w<=m;)C+=((L=g*u(w,C))+2*(k=g*u(w+g/2,C+L/2))+2*(B=g*u(w+g/2,C+k/2))+g*u(w+g,C+B))/6,w+=g;return C},romberg:function(u,g,m,w){for(var C,I,L,k,B,Y=0,P=(m-g)/2,oe=[],fe=[],re=[];Y<w/2;){for(B=u(g),L=g,k=0;L<=m;L+=P,k++)oe[k]=L;for(C=oe.length,L=1;L<C-1;L++)B+=(L%2!=0?4:2)*u(oe[L]);B=P/3*(B+u(m)),re[Y]=B,P/=2,Y++}for(I=re.length,C=1;I!==1;){for(L=0;L<I-1;L++)fe[L]=(b.pow(4,C)*re[L+1]-re[L])/(b.pow(4,C)-1);I=fe.length,re=fe,fe=[],C++}return re},richardson:function(u,g,m,w){function C(ge,ie){for(var ee,J=0,ye=ge.length;J<ye;J++)ge[J]===ie&&(ee=J);return ee}for(var I,L,k,B,Y,P=b.abs(m-u[C(u,m)+1]),oe=0,fe=[],re=[];w>=P;)I=C(u,m+w),L=C(u,m),fe[oe]=(g[I]-2*g[L]+g[2*L-I])/(w*w),w/=2,oe++;for(B=fe.length,k=1;B!=1;){for(Y=0;Y<B-1;Y++)re[Y]=(b.pow(4,k)*fe[Y+1]-fe[Y])/(b.pow(4,k)-1);B=re.length,fe=re,re=[],k++}return fe},simpson:function(u,g,m,w){for(var C,I=(m-g)/w,L=u(g),k=[],B=g,Y=0,P=1;B<=m;B+=I,Y++)k[Y]=B;for(C=k.length;P<C-1;P++)L+=(P%2!=0?4:2)*u(k[P]);return I/3*(L+u(m))},hermite:function(u,g,m,w){for(var C,I=u.length,L=0,k=0,B=[],Y=[],P=[],oe=[];k<I;k++){for(B[k]=1,C=0;C<I;C++)k!=C&&(B[k]*=(w-u[C])/(u[k]-u[C]));for(Y[k]=0,C=0;C<I;C++)k!=C&&(Y[k]+=1/(u[k]-u[C]));P[k]=(1-2*(w-u[k])*Y[k])*(B[k]*B[k]),oe[k]=(w-u[k])*(B[k]*B[k]),L+=P[k]*g[k]+oe[k]*m[k]}return L},lagrange:function(u,g,m){for(var w,C,I=0,L=0,k=u.length;L<k;L++){for(C=g[L],w=0;w<k;w++)L!=w&&(C*=(m-u[w])/(u[L]-u[w]));I+=C}return I},cubic_spline:function(u,g,m){for(var w,C,I=u.length,L=0,k=[],B=[],Y=[],P=[],oe=[],fe=[];L<I-1;L++)P[L]=u[L+1]-u[L];for(Y[0]=0,L=1;L<I-1;L++)Y[L]=3/P[L]*(g[L+1]-g[L])-3/P[L-1]*(g[L]-g[L-1]);for(L=1;L<I-1;L++)k[L]=[],B[L]=[],k[L][L-1]=P[L-1],k[L][L]=2*(P[L-1]+P[L]),k[L][L+1]=P[L],B[L][0]=Y[L];for(C=o.multiply(o.inv(k),B),w=0;w<I-1;w++)oe[w]=(g[w+1]-g[w])/P[w]-P[w]*(C[w+1][0]+2*C[w][0])/3,fe[w]=(C[w+1][0]-C[w][0])/(3*P[w]);for(w=0;w<I&&!(u[w]>m);w++);return g[w-=1]+(m-u[w])*oe[w]+o.sq(m-u[w])*C[w]+(m-u[w])*o.sq(m-u[w])*fe[w]},gauss_quadrature:function(){throw new Error("gauss_quadrature not yet implemented")},PCA:function(u){var g,m,w,C,I,L=u.length,k=u[0].length,B=0,Y=[],P=[],oe=[],fe=[],re=[],ge=[],ie=[];for(B=0;B<L;B++)Y[B]=o.sum(u[B])/k;for(B=0;B<k;B++)for(re[B]=[],g=0;g<L;g++)re[B][g]=u[g][B]-Y[g];for(re=o.transpose(re),B=0;B<L;B++)for(ge[B]=[],g=0;g<L;g++)ge[B][g]=o.dot([re[B]],[re[g]])/(k-1);for(I=(w=o.jacobi(ge))[0],P=w[1],ie=o.transpose(I),B=0;B<P.length;B++)for(g=B;g<P.length;g++)P[B]<P[g]&&(m=P[B],P[B]=P[g],P[g]=m,oe=ie[B],ie[B]=ie[g],ie[g]=oe);for(C=o.transpose(re),B=0;B<L;B++)for(fe[B]=[],g=0;g<C.length;g++)fe[B][g]=o.dot([ie[B]],[C[g]]);return[u,P,ie,fe]}}),(function(u){for(var g=0;g<u.length;g++)(function(m){o.fn[m]=function(w,C){var I=this;return C?(setTimeout((function(){C.call(I,o.fn[m].call(I,w))}),15),this):typeof o[m](this,w)=="number"?o[m](this,w):o(o[m](this,w))}})(u[g])})("add divide multiply subtract dot pow exp log abs norm angle".split(" "))})(v,Math),(function(o,b){var A=[].slice,T=o.utils.isNumber,l=o.utils.isArray;function a(f,u,g,m){if(f>1||g>1||f<=0||g<=0)throw new Error("Proportions should be greater than 0 and less than 1");var w=(f*u+g*m)/(u+m);return(f-g)/b.sqrt(w*(1-w)*(1/u+1/m))}o.extend({zscore:function(){var f=A.call(arguments);return T(f[1])?(f[0]-f[1])/f[2]:(f[0]-o.mean(f[1]))/o.stdev(f[1],f[2])},ztest:function(){var f,u=A.call(arguments);return l(u[1])?(f=o.zscore(u[0],u[1],u[3]),u[2]===1?o.normal.cdf(-b.abs(f),0,1):2*o.normal.cdf(-b.abs(f),0,1)):u.length>2?(f=o.zscore(u[0],u[1],u[2]),u[3]===1?o.normal.cdf(-b.abs(f),0,1):2*o.normal.cdf(-b.abs(f),0,1)):(f=u[0],u[1]===1?o.normal.cdf(-b.abs(f),0,1):2*o.normal.cdf(-b.abs(f),0,1))}}),o.extend(o.fn,{zscore:function(f,u){return(f-this.mean())/this.stdev(u)},ztest:function(f,u,g){var m=b.abs(this.zscore(f,g));return u===1?o.normal.cdf(-m,0,1):2*o.normal.cdf(-m,0,1)}}),o.extend({tscore:function(){var f=A.call(arguments);return f.length===4?(f[0]-f[1])/(f[2]/b.sqrt(f[3])):(f[0]-o.mean(f[1]))/(o.stdev(f[1],!0)/b.sqrt(f[1].length))},ttest:function(){var f,u=A.call(arguments);return u.length===5?(f=b.abs(o.tscore(u[0],u[1],u[2],u[3])),u[4]===1?o.studentt.cdf(-f,u[3]-1):2*o.studentt.cdf(-f,u[3]-1)):T(u[1])?(f=b.abs(u[0]),u[2]==1?o.studentt.cdf(-f,u[1]-1):2*o.studentt.cdf(-f,u[1]-1)):(f=b.abs(o.tscore(u[0],u[1])),u[2]==1?o.studentt.cdf(-f,u[1].length-1):2*o.studentt.cdf(-f,u[1].length-1))}}),o.extend(o.fn,{tscore:function(f){return(f-this.mean())/(this.stdev(!0)/b.sqrt(this.cols()))},ttest:function(f,u){return u===1?1-o.studentt.cdf(b.abs(this.tscore(f)),this.cols()-1):2*o.studentt.cdf(-b.abs(this.tscore(f)),this.cols()-1)}}),o.extend({anovafscore:function(){var f,u,g,m,w,C,I,L,k=A.call(arguments);if(k.length===1){for(w=new Array(k[0].length),I=0;I<k[0].length;I++)w[I]=k[0][I];k=w}for(u=new Array,I=0;I<k.length;I++)u=u.concat(k[I]);for(g=o.mean(u),f=0,I=0;I<k.length;I++)f+=k[I].length*b.pow(o.mean(k[I])-g,2);for(f/=k.length-1,C=0,I=0;I<k.length;I++)for(m=o.mean(k[I]),L=0;L<k[I].length;L++)C+=b.pow(k[I][L]-m,2);return f/(C/(u.length-k.length))},anovaftest:function(){var f,u,g,m,w=A.call(arguments);if(T(w[0]))return 1-o.centralF.cdf(w[0],w[1],w[2]);var C=o.anovafscore(w);for(f=w.length-1,g=0,m=0;m<w.length;m++)g+=w[m].length;return u=g-f-1,1-o.centralF.cdf(C,f,u)},ftest:function(f,u,g){return 1-o.centralF.cdf(f,u,g)}}),o.extend(o.fn,{anovafscore:function(){return o.anovafscore(this.toArray())},anovaftes:function(){var f,u=0;for(f=0;f<this.length;f++)u+=this[f].length;return o.ftest(this.anovafscore(),this.length-1,u-this.length)}}),o.extend({qscore:function(){var f,u,g,m,w,C=A.call(arguments);return T(C[0])?(f=C[0],u=C[1],g=C[2],m=C[3],w=C[4]):(f=o.mean(C[0]),u=o.mean(C[1]),g=C[0].length,m=C[1].length,w=C[2]),b.abs(f-u)/(w*b.sqrt((1/g+1/m)/2))},qtest:function(){var f,u=A.call(arguments);u.length===3?(f=u[0],u=u.slice(1)):u.length===7?(f=o.qscore(u[0],u[1],u[2],u[3],u[4]),u=u.slice(5)):(f=o.qscore(u[0],u[1],u[2]),u=u.slice(3));var g=u[0],m=u[1];return 1-o.tukey.cdf(f,m,g-m)},tukeyhsd:function(f){for(var u=o.pooledstdev(f),g=f.map((function(k){return o.mean(k)})),m=f.reduce((function(k,B){return k+B.length}),0),w=[],C=0;C<f.length;++C)for(var I=C+1;I<f.length;++I){var L=o.qtest(g[C],g[I],f[C].length,f[I].length,u,m,f.length);w.push([[C,I],L])}return w}}),o.extend({normalci:function(){var f,u=A.call(arguments),g=new Array(2);return f=u.length===4?b.abs(o.normal.inv(u[1]/2,0,1)*u[2]/b.sqrt(u[3])):b.abs(o.normal.inv(u[1]/2,0,1)*o.stdev(u[2])/b.sqrt(u[2].length)),g[0]=u[0]-f,g[1]=u[0]+f,g},tci:function(){var f,u=A.call(arguments),g=new Array(2);return f=u.length===4?b.abs(o.studentt.inv(u[1]/2,u[3]-1)*u[2]/b.sqrt(u[3])):b.abs(o.studentt.inv(u[1]/2,u[2].length-1)*o.stdev(u[2],!0)/b.sqrt(u[2].length)),g[0]=u[0]-f,g[1]=u[0]+f,g},significant:function(f,u){return f<u}}),o.extend(o.fn,{normalci:function(f,u){return o.normalci(f,u,this.toArray())},tci:function(f,u){return o.tci(f,u,this.toArray())}}),o.extend(o.fn,{oneSidedDifferenceOfProportions:function(f,u,g,m){var w=a(f,u,g,m);return o.ztest(w,1)},twoSidedDifferenceOfProportions:function(f,u,g,m){var w=a(f,u,g,m);return o.ztest(w,2)}})})(v,Math),v.models=(function(){function o(A,T){var l=A.length,a=T[0].length-1,f=l-a-1,u=v.lstsq(T,A),g=v.multiply(T,u.map((function(k){return[k]}))).map((function(k){return k[0]})),m=v.subtract(A,g),w=v.mean(A),C=v.sum(g.map((function(k){return Math.pow(k-w,2)}))),I=v.sum(A.map((function(k,B){return Math.pow(k-g[B],2)}))),L=C+I;return{exog:T,endog:A,nobs:l,df_model:a,df_resid:f,coef:u,predict:g,resid:m,ybar:w,SST:L,SSE:C,SSR:I,R2:C/L}}function b(A){var T,l,a=(T=A.exog,l=T[0].length,v.arange(l).map((function(I){var L=v.arange(l).filter((function(k){return k!==I}));return o(v.col(T,I).map((function(k){return k[0]})),v.col(T,L))}))),f=Math.sqrt(A.SSR/A.df_resid),u=a.map((function(I){var L=I.SST,k=I.R2;return f/Math.sqrt(L*(1-k))})),g=A.coef.map((function(I,L){return(I-0)/u[L]})),m=g.map((function(I){var L=v.studentt.cdf(I,A.df_resid);return 2*(L>.5?1-L:L)})),w=v.studentt.inv(.975,A.df_resid),C=A.coef.map((function(I,L){var k=w*u[L];return[I-k,I+k]}));return{se:u,t:g,p:m,sigmaHat:f,interval95:C}}return{ols:function(A,T){var l=o(A,T),a=b(l),f=(function(g){var m,w,C,I=g.R2/g.df_model/((1-g.R2)/g.df_resid);return{F_statistic:I,pvalue:1-(m=I,w=g.df_model,C=g.df_resid,v.beta.cdf(m/(C/w+m),w/2,C/2))}})(l),u=1-(1-l.R2)*((l.nobs-1)/l.df_resid);return l.t=a,l.f=f,l.adjust_R2=u,l}}})(),v.extend({buildxmatrix:function(){for(var o=new Array(arguments.length),b=0;b<arguments.length;b++)o[b]=[1].concat(arguments[b]);return v(o)},builddxmatrix:function(){for(var o=new Array(arguments[0].length),b=0;b<arguments[0].length;b++)o[b]=[1].concat(arguments[0][b]);return v(o)},buildjxmatrix:function(o){for(var b=new Array(o.length),A=0;A<o.length;A++)b[A]=o[A];return v.builddxmatrix(b)},buildymatrix:function(o){return v(o).transpose()},buildjymatrix:function(o){return o.transpose()},matrixmult:function(o,b){var A,T,l,a,f;if(o.cols()==b.rows()){if(b.rows()>1){for(a=[],A=0;A<o.rows();A++)for(a[A]=[],T=0;T<b.cols();T++){for(f=0,l=0;l<o.cols();l++)f+=o.toArray()[A][l]*b.toArray()[l][T];a[A][T]=f}return v(a)}for(a=[],A=0;A<o.rows();A++)for(a[A]=[],T=0;T<b.cols();T++){for(f=0,l=0;l<o.cols();l++)f+=o.toArray()[A][l]*b.toArray()[T];a[A][T]=f}return v(a)}},regress:function(o,b){var A=v.xtranspxinv(o),T=o.transpose(),l=v.matrixmult(v(A),T);return v.matrixmult(l,b)},regresst:function(o,b,A){var T=v.regress(o,b),l={anova:{}},a=v.jMatYBar(o,T);l.yBar=a;var f=b.mean();l.anova.residuals=v.residuals(b,a),l.anova.ssr=v.ssr(a,f),l.anova.msr=l.anova.ssr/(o[0].length-1),l.anova.sse=v.sse(b,a),l.anova.mse=l.anova.sse/(b.length-(o[0].length-1)-1),l.anova.sst=v.sst(b,f),l.anova.mst=l.anova.sst/(b.length-1),l.anova.r2=1-l.anova.sse/l.anova.sst,l.anova.r2<0&&(l.anova.r2=0),l.anova.fratio=l.anova.msr/l.anova.mse,l.anova.pvalue=v.anovaftest(l.anova.fratio,o[0].length-1,b.length-(o[0].length-1)-1),l.anova.rmse=Math.sqrt(l.anova.mse),l.anova.r2adj=1-l.anova.mse/l.anova.mst,l.anova.r2adj<0&&(l.anova.r2adj=0),l.stats=new Array(o[0].length);for(var u,g,m,w=v.xtranspxinv(o),C=0;C<T.length;C++)u=Math.sqrt(l.anova.mse*Math.abs(w[C][C])),g=Math.abs(T[C]/u),m=v.ttest(g,b.length-o[0].length-1,A),l.stats[C]=[T[C],u,g,m];return l.regress=T,l},xtranspx:function(o){return v.matrixmult(o.transpose(),o)},xtranspxinv:function(o){var b=v.matrixmult(o.transpose(),o);return v.inv(b)},jMatYBar:function(o,b){var A=v.matrixmult(o,b);return new v(A)},residuals:function(o,b){return v.matrixsubtract(o,b)},ssr:function(o,b){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-b,2);return A},sse:function(o,b){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-b[T],2);return A},sst:function(o,b){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-b,2);return A},matrixsubtract:function(o,b){for(var A=new Array(o.length),T=0;T<o.length;T++){A[T]=new Array(o[T].length);for(var l=0;l<o[T].length;l++)A[T][l]=o[T][l]-b[T][l]}return v(A)}}),v.jStat=v,v)},960:function(_,v,o){let b=o(592);_.exports=(function(A){function T(C,I){let L=I.split("."),k=C;for(let B of L){if(k==null)return;k=k[B]}return k}for(let C=0;C<Object.keys(b).length;C++){let I,L=Object.keys(b)[C],k=[];if(typeof b[L]=="object"){k=Object.keys(b[L]),I=Object.values(b[L]);for(let B=0;B<I.length;B++)if(typeof I[B]=="object"){let Y=k[B];b[L][Y]&&(k=[...k,...Object.keys(b[L][Y]).map((P=>Y+"."+P))],k.splice(k.indexOf(Y),1))}}if(k.length<1)A[L]=b[L];else for(let B=0;B<k.length;B++)typeof T(b[L],k[B])=="function"&&(A[L]=T(b[L],k[B]))}let l=function(C){return typeof C=="number"&&(C=parseInt(C)),C},a=null,f=null,u=null;A.TABLE=function(){return u},A.COLUMN=A.COL=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(f))),l(a)+1},A.ROW=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(f))),l(f)+1},A.CELL=function(){return w.getColumnNameFromCoords(a,f)},A.VALUE=function(C,I,L){return u.getValueFromCoords(l(C)-1,l(I)-1,L)},A.THISROWCELL=function(C){return u.getValueFromCoords(l(C)-1,l(f))};let g=function(C,I){for(let L=0;L<C.length;L++){let k=w.getTokensFromRange(C[L]);I=I.replace(C[L],"["+k.join(",")+"]")}return I},m=function(C){return typeof C=="string"&&(C=C.trim()),!isNaN(C)&&C!==null&&C!==""},w=function(C,I,L,k,B){u=B,a=L,f=k;let Y="",P={};if(I)if(I.size){let re,ge=null;I.forEach((function(ie,ee){re=ee.replace(/!/g,"."),re.indexOf(".")!==-1&&(re=re.split("."),P[re[0]]=!0)})),re=Object.keys(P);for(let ie=0;ie<re.length;ie++)Y+="var "+re[ie]+" = {};";I.forEach((function(ie,ee){re=ee.replace(/!/g,"."),ie===null||m(ie)||(ge=ie.match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g),ge&&ge.length&&(ie=updateRanges(ge,ie))),re.indexOf(".")>0?Y+=re+" = "+I.get(ee)+`;
`:Y+="var "+re+" = "+ie+`;
`}))}else{let re=Object.keys(I);if(re.length){let ge,ie={};for(let ee=0;ee<re.length;ee++)if(ge=re[ee].replace(/\!/g,"."),ge.indexOf(".")>0){let J=J.split(".");ie[J[0]]={}}ge=Object.keys(ie);for(let ee=0;ee<ge.length;ee++)Y+="var "+ge[ee]+" = {};";for(let ee=0;ee<re.length;ee++){if(ge=re[ee].replace(/!/g,"."),I[re[ee]]!==null&&!m(I[re[ee]])){let J=I[re[ee]].match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);J&&J.length&&(I[re[ee]]=g(J,I[re[ee]]))}ge.indexOf(".")>0?Y+=ge+" = "+I[re[ee]]+`;
`:Y+="var "+ge+" = "+I[re[ee]]+`;
`}}}let oe=(C=(function(re,ge){let ie="",ee=0,J=["=","!",">","<"];for(let ye=0;ye<re.length;ye++)re[ye]==='"'&&(ee=ee===0?1:0),ee===1?ie+=re[ye]:(ie+=re[ye].toUpperCase(),ge===!0&&ye>0&&re[ye]==="="&&J.indexOf(re[ye-1])===-1&&J.indexOf(re[ye+1])===-1&&(ie+="="));return ie=ie.replace(/\^/g,"**"),ie=ie.replace(/<>/g,"!="),ie=ie.replace(/&/g,"+"),ie=ie.replace(/\$/g,""),ie})(C=(C=C.replace(/\$/g,"")).replace(/!/g,"."),!0)).match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);oe&&oe.length&&(C=g(oe,C));let fe=new Function(Y+"; return "+C)();return fe===null&&(fe=0),fe};return w.getColumnNameFromCoords=function(C,I){return L=parseInt(C),k="",L>701?(k+=String.fromCharCode(64+parseInt(L/676)),k+=String.fromCharCode(64+parseInt(L%676/26))):L>25&&(k+=String.fromCharCode(64+parseInt(L/26))),k+String.fromCharCode(65+L%26)+(parseInt(I)+1);var L,k},w.getCoordsFromColumnName=function(C){var I=/^[a-zA-Z]+/.exec(C);if(I){for(var L=0,k=0;k<I[0].length;k++)L+=parseInt(I[0].charCodeAt(k)-64)*Math.pow(26,I[0].length-1-k);--L<0&&(L=0);var B=parseInt(/[0-9]+$/.exec(C))||null;return B>0&&B--,[L,B]}},w.getRangeFromTokens=function(C){C=C.filter((function(B){return B!="#REF!"}));for(var I="",L="",k=0;k<C.length;k++)C[k].indexOf(".")>=0?I=".":C[k].indexOf("!")>=0&&(I="!"),I&&(L=C[k].split(I),C[k]=L[1],L=L[0]+I);return C.sort((function(B,Y){var P=Helpers.getCoordsFromColumnName(B),oe=Helpers.getCoordsFromColumnName(Y);return P[1]>oe[1]?1:P[1]<oe[1]?-1:P[0]>oe[0]?1:P[0]<oe[0]?-1:0})),C.length?L+(C[0]+":")+C[C.length-1]:"#REF!"},w.getTokensFromRange=function(C){if(C.indexOf(".")>0){var I=C.split(".");C=I[1],I=I[0]+"."}else C.indexOf("!")>0?(I=C.split("!"),C=I[1],I=I[0]+"!"):I="";C=C.split(":");var L=w.getCoordsFromColumnName(C[0]),k=w.getCoordsFromColumnName(C[1]);if(L[0]<=k[0])var B=L[0],Y=k[0];else B=k[0],Y=L[0];if(L[1]===null&&k[1]==null)for(var P=null,oe=null,fe=Object.keys(vars),re=0;re<fe.length;re++){var ge=w.getCoordsFromColumnName(fe[re]);ge[0]===L[0]&&(P===null||ge[1]<P)&&(P=ge[1]),ge[0]===k[0]&&(oe===null||ge[1]>oe)&&(oe=ge[1])}else L[1]<=k[1]?(P=L[1],oe=k[1]):(P=k[1],oe=L[1]);for(var ie=[],ee=P;ee<=oe;ee++){var J=[];for(re=B;re<=Y;re++)J.push(I+w.getColumnNameFromCoords(re,ee));ie.push(J)}return ie},w.setFormula=function(C){let I=Object.keys(C);for(let L=0;L<I.length;L++)typeof C[I[L]]=="function"&&(A[I[L]]=C[I[L]])},w.basic=!0,w})(typeof window>"u"?o.g:window)},592:function(_,v,o){"use strict";var b=o(162),A=o(765);let T=new Error("#NULL!"),l=new Error("#DIV/0!"),a=new Error("#VALUE!"),f=new Error("#REF!"),u=new Error("#NAME?"),g=new Error("#NUM!"),m=new Error("#N/A"),w=new Error("#ERROR!"),C=new Error("#GETTING_DATA");var I=Object.freeze({__proto__:null,data:C,div0:l,error:w,na:m,name:u,nil:T,num:g,ref:f,value:a});function L(e){let t=[];return k(e,(d=>{t.push(d)})),t}function k(e,t){let d=-1,j=e.length;for(;++d<j&&t(e[d],d,e)!==!1;);return e}function B(e){let t,d=e.length;for(;d--;)if(t=e[d],typeof t!="number")if(t!==!0)if(t!==!1){if(typeof t=="string"){let j=U(t);e[d]=j instanceof Error?0:j}}else e[d]=0;else e[d]=1;return e}function Y(e,t){if(!e)return a;e.every((S=>Array.isArray(S)))&&e.length!==0||(e=[[...e]]),e.map(((S,V)=>{S.map(((Z,ae)=>{Z||(e[V][ae]=0)}))}));let d=e.reduce(((S,V,Z)=>V.length>e[S].length?Z:S),0),j=e[d].length;return e.map((S=>[...S,...Array(j-S.length).fill(t||0)]))}function P(){let e;if(arguments.length===1){let d=arguments[0];e=(t=d)!=null&&typeof t.length=="number"&&typeof t!="string"?L.apply(null,arguments):[d]}else e=Array.from(arguments);for(var t;!fe(e);)e=oe(e);return e}function oe(e){return e&&e.reduce?e.reduce(((t,d)=>{let j=Array.isArray(t),S=Array.isArray(d);return j&&S?t.concat(d):j?(t.push(d),t):S?[t].concat(d):[t,d]})):[e]}function fe(e){if(!e)return!1;for(let t=0;t<e.length;++t)if(Array.isArray(e[t]))return!1;return!0}function re(e,t){return t=t||1,e&&typeof e.slice=="function"?e.slice(t):e}function ge(e){return e?e[0].map(((t,d)=>e.map((j=>j[d])))):a}function ie(e,t){let d=null;return k(e,((j,S)=>{if(j[0]===t)return d=S,!1})),d??a}function ee(){for(let e=0;e<arguments.length;e++)if(arguments[e]instanceof Error)return arguments[e]}function J(){let e=arguments.length;for(;e--;)if(arguments[e]instanceof Error)return!0;return!1}function ye(e){return Math.round(e*1e14)/1e14}function ke(){return P.apply(null,arguments).filter((e=>typeof e=="number"))}function me(e){if(typeof e=="boolean"||e instanceof Error)return e;if(typeof e=="number")return e!==0;if(typeof e=="string"){let t=e.toUpperCase();if(t==="TRUE")return!0;if(t==="FALSE")return!1}return e instanceof Date&&!isNaN(e)||a}function Le(e){if(!isNaN(e)){if(e instanceof Date)return new Date(e);let t=parseFloat(e);return t<0||t>=2958466?g:(function(d){d<60&&(d+=1);let j=Math.floor(d-25569),S=new Date(86400*j*1e3),V=d-Math.floor(d)+1e-7,Z=Math.floor(86400*V),ae=Z%60;Z-=ae;let ve=Math.floor(Z/3600),_e=Math.floor(Z/60)%60,He=S.getUTCDate(),Ye=S.getUTCMonth();return d>=60&&d<61&&(He=29,Ye=1),new Date(S.getUTCFullYear(),Ye,He,ve,_e,ae)})(t)}return typeof e!="string"||(e=/(\d{4})-(\d\d?)-(\d\d?)$/.test(e)?new Date(e+"T00:00:00.000"):new Date(e),isNaN(e))?a:e}function Ge(e){let t,d=e.length;for(;d--;){if(t=Le(e[d]),t===a)return t;e[d]=t}return e}function U(e){return e instanceof Error?e:e==null?0:(typeof e=="boolean"&&(e=+e),isNaN(e)||e===""?a:parseFloat(e))}function Ee(e){let t,d;if(!e||(t=e.length)===0)return a;for(;t--;){if(e[t]instanceof Error)return e[t];if(d=U(e[t]),d instanceof Error)return d;e[t]=d}return e}function ze(e){return e instanceof Error?e:e==null?"":e.toString()}function $e(){let e=arguments.length;for(;e--;)if(typeof arguments[e]=="string")return!0;return!1}function Me(e){return e!=null}let Ae="=",Re=[">",">=","<","<=","=","<>"],Te="operator",Be="literal",Ue=[Te,Be],Ve=Te,Ze=Be;function et(e,t){if(Ue.indexOf(t)===-1)throw new Error("Unsupported token type: "+t);return{value:e,type:t}}function ct(e){return(function(t){let d="",j=[];for(let S=0;S<t.length;S++){let V=t[S];S===0&&Re.indexOf(V)>=0?j.push(et(V,Ve)):d+=V}return d.length>0&&j.push(et((function(S){return typeof S!="string"||/^\d+(\.\d+)?$/.test(S)&&(S=S.indexOf(".")===-1?parseInt(S,10):parseFloat(S)),S})(d),Ze)),j.length>0&&j[0].type!==Ve&&j.unshift(et(Ae,Ve)),j})((function(t){let d=t.length,j=[],S=0,V="",Z="";for(;S<d;){let ae=t.charAt(S);switch(ae){case">":case"<":case"=":Z+=ae,V.length>0&&(j.push(V),V="");break;default:Z.length>0&&(j.push(Z),Z=""),V+=ae}S++}return V.length>0&&j.push(V),Z.length>0&&j.push(Z),j})(e))}let at=function(e){let t=[],d;for(let j=0;j<e.length;j++){let S=e[j];switch(S.type){case Ve:d=S.value;break;case Ze:t.push(S.value)}}return(function(j,S){let V=!1;switch(S){case">":V=j[0]>j[1];break;case">=":V=j[0]>=j[1];break;case"<":V=j[0]<j[1];break;case"<=":V=j[0]<=j[1];break;case"=":V=j[0]==j[1];break;case"<>":V=j[0]!=j[1]}return V})(t,d)},kt={};function Vt(e){return[a,f,l,g,u,T].indexOf(e)>=0||typeof e=="number"&&(isNaN(e)||!isFinite(e))}function _t(e){return Vt(e)||e===m}function Ut(e){return e===!0||e===!1}function Mt(e){return typeof e=="number"&&!isNaN(e)&&isFinite(e)}function Wt(e){return typeof e=="string"}function Dt(){let e=[];for(let t=0;t<arguments.length;++t){let d=!1,j=arguments[t];for(let S=0;S<e.length&&(d=e[S]===j,!d);++S);d||e.push(j)}return e}function St(e,t,d,j){if(!t||!d)return m;j=!(j===0||j===!1);let S=m,V=typeof e=="number",Z=!1;for(let ae=0;ae<t.length;ae++){let ve=t[ae];if(ve[0]===e){S=d<ve.length+1?ve[d-1]:f;break}!Z&&(V&&j&&ve[0]<=e||j&&typeof ve[0]=="string"&&ve[0].localeCompare(e)<0)&&(S=d<ve.length+1?ve[d-1]:f),V&&ve[0]>e&&(Z=!0)}return S}function jt(){let e=P(arguments).filter(Me);if(e.length===0)return l;let t=ee.apply(void 0,e);if(t)return t;let d=ke(e),j=d.length,S,V=0,Z=0;for(let ae=0;ae<j;ae++)V+=d[ae],Z+=1;return S=V/Z,isNaN(S)&&(S=g),S}function Ot(){let e=P(arguments).filter(Me);if(e.length===0)return l;let t=ee.apply(void 0,e);if(t)return t;let d=e,j=d.length,S,V=0,Z=0;for(let ae=0;ae<j;ae++){let ve=d[ae];typeof ve=="number"&&(V+=ve),ve===!0&&V++,ve!==null&&Z++}return S=V/Z,isNaN(S)&&(S=g),S}kt.TYPE=e=>{switch(e){case T:return 1;case l:return 2;case a:return 3;case f:return 4;case u:return 5;case g:return 6;case m:return 7;case C:return 8}return m};let ut={DIST:function(e,t,d,j,S,V){return arguments.length<4?a:(S=S===void 0?0:S,V=V===void 0?1:V,J(e=U(e),t=U(t),d=U(d),S=U(S),V=U(V))?a:(e=(e-S)/(V-S),j?b.beta.cdf(e,t,d):b.beta.pdf(e,t,d)))},INV:(e,t,d,j,S)=>(j=j===void 0?0:j,S=S===void 0?1:S,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S))?a:b.beta.inv(e,t,d)*(S-j)+j)},Tt={DIST:(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d),j=U(j))?a:j?b.binomial.cdf(e,t,d):b.binomial.pdf(e,t,d)};Tt.DIST.RANGE=(e,t,d,j)=>{if(j=j===void 0?d:j,J(e=U(e),t=U(t),d=U(d),j=U(j)))return a;let S=0;for(let V=d;V<=j;V++)S+=Ie(e,V)*Math.pow(t,V)*Math.pow(1-t,e-V);return S},Tt.INV=(e,t,d)=>{if(J(e=U(e),t=U(t),d=U(d)))return a;let j=0;for(;j<=e;){if(b.binomial.cdf(j,e,t)>=d)return j;j++}};let gt={DIST:(e,t,d)=>J(e=U(e),t=U(t))?a:d?b.chisquare.cdf(e,t):b.chisquare.pdf(e,t)};gt.DIST.RT=(e,t)=>!e|!t?m:e<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:1-b.chisquare.cdf(e,t),gt.INV=(e,t)=>J(e=U(e),t=U(t))?a:b.chisquare.inv(e,t),gt.INV.RT=(e,t)=>!e|!t?m:e<0||e>1||t<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:b.chisquare.inv(1-e,t),gt.TEST=function(e,t){if(arguments.length!==2)return m;if(!(e instanceof Array&&t instanceof Array)||e.length!==t.length||e[0]&&t[0]&&e[0].length!==t[0].length)return a;let d=e.length,j,S,V;for(S=0;S<d;S++)e[S]instanceof Array||(j=e[S],e[S]=[],e[S].push(j)),t[S]instanceof Array||(j=t[S],t[S]=[],t[S].push(j));let Z=e[0].length,ae=Z===1?d-1:(d-1)*(Z-1),ve=0,_e=Math.PI;for(S=0;S<d;S++)for(V=0;V<Z;V++)ve+=Math.pow(e[S][V]-t[S][V],2)/t[S][V];return Math.round(1e6*(function(He,Ye){let Fe=Math.exp(-.5*He);Ye%2==1&&(Fe*=Math.sqrt(2*He/_e));let Ke=Ye;for(;Ke>=2;)Fe=Fe*He/Ke,Ke-=2;let tt=Fe,nt=Ye;for(;tt>1e-10*Fe;)nt+=2,tt=tt*He/nt,Fe+=tt;return 1-Fe})(ve,ae))/1e6};let M={};function D(){return ke(P(arguments)).length}function h(){let e=P(arguments);return e.length-s(e)}function s(){let e=P(arguments),t,d=0;for(let j=0;j<e.length;j++)t=e[j],t!=null&&t!==""||d++;return d}M.NORM=(e,t,d)=>J(e=U(e),t=U(t),d=U(d))?a:b.normalci(1,e,t,d)[1]-1,M.T=(e,t,d)=>J(e=U(e),t=U(t),d=U(d))?a:b.tci(1,e,t,d)[1]-1;let z={P:(e,t)=>{if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=b.mean(e),j=b.mean(t),S=0,V=e.length;for(let Z=0;Z<V;Z++)S+=(e[Z]-d)*(t[Z]-j);return S/V},S:(e,t)=>J(e=Ee(P(e)),t=Ee(P(t)))?a:b.covariance(e,t)},te={DIST:(e,t,d)=>J(e=U(e),t=U(t))?a:d?b.exponential.cdf(e,t):b.exponential.pdf(e,t)},ne={};function H(e,t,d){if(J(e=U(e),t=Ee(P(t)),d=Ee(P(d))))return a;let j=b.mean(d),S=b.mean(t),V=d.length,Z=0,ae=0;for(let _e=0;_e<V;_e++)Z+=(d[_e]-j)*(t[_e]-S),ae+=Math.pow(d[_e]-j,2);let ve=Z/ae;return S-ve*j+ve*e}function R(e){return(e=U(e))instanceof Error?e:e===0||parseInt(e,10)===e&&e<0?g:b.gammafn(e)}function F(e){return(e=U(e))instanceof Error?e:b.gammaln(e)}ne.DIST=(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d))?a:j?b.centralF.cdf(e,t,d):b.centralF.pdf(e,t,d),ne.DIST.RT=function(e,t,d){return arguments.length!==3?m:e<0||t<1||d<1?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:1-b.centralF.cdf(e,t,d)},ne.INV=(e,t,d)=>J(e=U(e),t=U(t),d=U(d))?a:e<=0||e>1?g:b.centralF.inv(e,t,d),ne.INV.RT=function(e,t,d){return arguments.length!==3?m:e<0||e>1||t<1||t>Math.pow(10,10)||d<1||d>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:b.centralF.inv(1-e,t,d)},ne.TEST=(e,t)=>{if(!e||!t||!(e instanceof Array&&t instanceof Array))return m;if(e.length<2||t.length<2)return l;let d=(V,Z)=>{let ae=0;for(let ve=0;ve<V.length;ve++)ae+=Math.pow(V[ve]-Z,2);return ae},j=bt(e)/e.length,S=bt(t)/t.length;return d(e,j)/(e.length-1)/(d(t,S)/(t.length-1))},R.DIST=function(e,t,d,j){return arguments.length!==4?m:e<0||t<=0||d<=0||typeof e!="number"||typeof t!="number"||typeof d!="number"?a:j?b.gamma.cdf(e,t,d,!0):b.gamma.pdf(e,t,d,!1)},R.INV=function(e,t,d){return arguments.length!==3?m:e<0||e>1||t<=0||d<=0?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:b.gamma.inv(e,t,d)},F.PRECISE=function(e){return arguments.length!==1?m:e<=0?g:typeof e!="number"?a:b.gammaln(e)};let q={};function le(e,t){return J(e=Ee(P(e)),t=U(t))?e:t<0||e.length<t?a:e.sort(((d,j)=>j-d))[t-1]}function he(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=b.mean(e),j=b.mean(t),S=t.length,V=0,Z=0;for(let ve=0;ve<S;ve++)V+=(t[ve]-j)*(e[ve]-d),Z+=Math.pow(t[ve]-j,2);let ae=V/Z;return[ae,d-ae*j]}q.DIST=(e,t,d,j,S)=>{if(J(e=U(e),t=U(t),d=U(d),j=U(j)))return a;function V(Z,ae,ve,_e){return Ie(ve,Z)*Ie(_e-ve,ae-Z)/Ie(_e,ae)}return S?(function(Z,ae,ve,_e){let He=0;for(let Ye=0;Ye<=Z;Ye++)He+=V(Ye,ae,ve,_e);return He})(e,t,d,j):V(e,t,d,j)};let ue={};function xe(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=ke(e);return d.length===0?0:Math.max.apply(Math,d)}function Se(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=B(e),j=b.median(d);return isNaN(j)&&(j=g),j}function De(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=ke(e);return d.length===0?0:Math.min.apply(Math,d)}ue.DIST=(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d))?a:j?b.lognormal.cdf(e,t,d):b.lognormal.pdf(e,t,d),ue.INV=(e,t,d)=>J(e=U(e),t=U(t),d=U(d))?a:b.lognormal.inv(e,t,d);let Oe={MULT:function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=e.length,d={},j,S=[],V=0;for(let Z=0;Z<t;Z++)j=e[Z],d[j]=d[j]?d[j]+1:1,d[j]>V&&(V=d[j],S=[]),d[j]===V&&(S[S.length]=j);return S},SNGL:function(){let e=Ee(P(arguments));return e instanceof Error?e:Oe.MULT(e).sort(((t,d)=>t-d))[0]}},Xe={DIST:(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d))?a:j?b.negbin.cdf(e,t,d):b.negbin.pdf(e,t,d)},We={};function be(e,t){if(J(t=Ee(P(t)),e=Ee(P(e))))return a;let d=b.mean(e),j=b.mean(t),S=e.length,V=0,Z=0,ae=0;for(let ve=0;ve<S;ve++)V+=(e[ve]-d)*(t[ve]-j),Z+=Math.pow(e[ve]-d,2),ae+=Math.pow(t[ve]-j,2);return V/Math.sqrt(Z*ae)}We.DIST=(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d))?a:d<=0?g:j?b.normal.cdf(e,t,d):b.normal.pdf(e,t,d),We.INV=(e,t,d)=>J(e=U(e),t=U(t),d=U(d))?a:b.normal.inv(e,t,d),We.S={},We.S.DIST=(e,t)=>(e=U(e))instanceof Error?a:t?b.normal.cdf(e,0,1):b.normal.pdf(e,0,1),We.S.INV=e=>(e=U(e))instanceof Error?a:b.normal.inv(e,0,1);let de={EXC:(e,t)=>{if(J(e=Ee(P(e)),t=U(t)))return a;let d=(e=e.sort(((V,Z)=>V-Z))).length;if(t<1/(d+1)||t>1-1/(d+1))return g;let j=t*(d+1)-1,S=Math.floor(j);return ye(j===S?e[j]:e[S]+(j-S)*(e[S+1]-e[S]))},INC:(e,t)=>{if(J(e=Ee(P(e)),t=U(t)))return a;let d=t*((e=e.sort(((S,V)=>S-V))).length-1),j=Math.floor(d);return ye(d===j?e[d]:e[j]+(d-j)*(e[j+1]-e[j]))}},je={EXC:(e,t,d)=>{if(d=d===void 0?3:d,J(e=Ee(P(e)),t=U(t),d=U(d)))return a;e=e.sort(((He,Ye)=>He-Ye));let j=Dt.apply(null,e),S=e.length,V=j.length,Z=Math.pow(10,d),ae=0,ve=!1,_e=0;for(;!ve&&_e<V;)t===j[_e]?(ae=(e.indexOf(j[_e])+1)/(S+1),ve=!0):t>=j[_e]&&(t<j[_e+1]||_e===V-1)&&(ae=(e.indexOf(j[_e])+1+(t-j[_e])/(j[_e+1]-j[_e]))/(S+1),ve=!0),_e++;return Math.floor(ae*Z)/Z},INC:(e,t,d)=>{if(d=d===void 0?3:d,J(e=Ee(P(e)),t=U(t),d=U(d)))return a;e=e.sort(((He,Ye)=>He-Ye));let j=Dt.apply(null,e),S=e.length,V=j.length,Z=Math.pow(10,d),ae=0,ve=!1,_e=0;for(;!ve&&_e<V;)t===j[_e]?(ae=e.indexOf(j[_e])/(S-1),ve=!0):t>=j[_e]&&(t<j[_e+1]||_e===V-1)&&(ae=(e.indexOf(j[_e])+(t-j[_e])/(j[_e+1]-j[_e]))/(S-1),ve=!0),_e++;return Math.floor(ae*Z)/Z}},W={DIST:(e,t,d)=>J(e=U(e),t=U(t))?a:d?b.poisson.cdf(e,t):b.poisson.pdf(e,t)},K={EXC:(e,t)=>{if(J(e=Ee(P(e)),t=U(t)))return a;switch(t){case 1:return de.EXC(e,.25);case 2:return de.EXC(e,.5);case 3:return de.EXC(e,.75);default:return g}},INC:(e,t)=>{if(J(e=Ee(P(e)),t=U(t)))return a;switch(t){case 1:return de.INC(e,.25);case 2:return de.INC(e,.5);case 3:return de.INC(e,.75);default:return g}}},N={};function O(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=b.mean(e),d=e.length,j=0;for(let S=0;S<d;S++)j+=Math.pow(e[S]-t,3);return d*j/((d-1)*(d-2)*Math.pow(b.stdev(e,!0),3))}function G(e,t){return J(e=Ee(P(e)),t=U(t))?e:e.sort(((d,j)=>d-j))[t-1]}N.AVG=(e,t,d)=>{if(J(e=U(e),t=Ee(P(t))))return a;let j=(d=d||!1)?(Z,ae)=>Z-ae:(Z,ae)=>ae-Z,S=(t=(t=P(t)).sort(j)).length,V=0;for(let Z=0;Z<S;Z++)t[Z]===e&&V++;return V>1?(2*t.indexOf(e)+V+1)/2:t.indexOf(e)+1},N.EQ=(e,t,d)=>{if(J(e=U(e),t=Ee(P(t))))return a;let j=(d=d||!1)?(S,V)=>S-V:(S,V)=>V-S;return(t=t.sort(j)).indexOf(e)+1},O.P=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=b.mean(e),d=e.length,j=0,S=0;for(let V=0;V<d;V++)S+=Math.pow(e[V]-t,3),j+=Math.pow(e[V]-t,2);return S/=d,j/=d,S/Math.pow(j,1.5)};let pe={P:function(){let e=X.P.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},S:function(){let e=X.S.apply(this,arguments);return Math.sqrt(e)}},se={DIST:(e,t,d)=>d!==1&&d!==2?g:d===1?se.DIST.RT(e,t):se.DIST["2T"](e,t)};se.DIST["2T"]=function(e,t){return arguments.length!==2?m:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:2*(1-b.studentt.cdf(e,t))},se.DIST.RT=function(e,t){return arguments.length!==2?m:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:1-b.studentt.cdf(e,t)},se.INV=(e,t)=>J(e=U(e),t=U(t))?a:b.studentt.inv(e,t),se.INV["2T"]=(e,t)=>(e=U(e),t=U(t),e<=0||e>1||t<1?g:J(e,t)?a:Math.abs(b.studentt.inv(e/2,t))),se.TEST=(e,t)=>{if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=b.mean(e),j=b.mean(t),S,V=0,Z=0;for(S=0;S<e.length;S++)V+=Math.pow(e[S]-d,2);for(S=0;S<t.length;S++)Z+=Math.pow(t[S]-j,2);V/=e.length-1,Z/=t.length-1;let ae=Math.abs(d-j)/Math.sqrt(V/e.length+Z/t.length);return se.DIST["2T"](ae,e.length+t.length-2)};let X={};function Ce(){let e=P(arguments),t=e.length,d=0,j=0,S=Ot(e);for(let V=0;V<t;V++){let Z=e[V];d+=Math.pow(typeof Z=="number"?Z-S:Z===!0?1-S:0-S,2),Z!==null&&j++}return d/(j-1)}function Ne(){let e=P(arguments),t=e.length,d=0,j=0,S=Ot(e),V;for(let Z=0;Z<t;Z++){let ae=e[Z];d+=Math.pow(typeof ae=="number"?ae-S:ae===!0?1-S:0-S,2),ae!==null&&j++}return V=d/j,isNaN(V)&&(V=g),V}X.P=function(){let e=ke(P(arguments)),t=e.length,d=0,j=jt(e),S;for(let V=0;V<t;V++)d+=Math.pow(e[V]-j,2);return S=d/t,isNaN(S)&&(S=g),S},X.S=function(){let e=ke(P(arguments)),t=e.length,d=0,j=jt(e);for(let S=0;S<t;S++)d+=Math.pow(e[S]-j,2);return d/(t-1)};let Q={DIST:(e,t,d,j)=>J(e=U(e),t=U(t),d=U(d))?a:j?1-Math.exp(-Math.pow(e/d,t)):Math.pow(e,t-1)*Math.exp(-Math.pow(e/d,t))*t/Math.pow(d,t)},ce={};function we(e,t,d){let j=ee(e=U(e),t=U(t),d=U(d));if(j)return j;if(t===0)return 0;t=Math.abs(t);let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.ceil(e/t)*t,S):d===0?-mt(Math.floor(Math.abs(e)/t)*t,S):-mt(Math.ceil(Math.abs(e)/t)*t,S)}function Ie(e,t){return ee(e=U(e),t=U(t))||(e<t?g:qe(e)/(qe(t)*qe(e-t)))}ce.TEST=(e,t,d)=>{if(J(e=Ee(P(e)),t=U(t)))return a;d=d||pe.S(e);let j=e.length;return 1-We.S.DIST((jt(e)-t)/(d/Math.sqrt(j)),!0)},we.MATH=we,we.PRECISE=we;let Je=[];function qe(e){if((e=U(e))instanceof Error)return e;let t=Math.floor(e);return t===0||t===1?1:(Je[t]>0||(Je[t]=qe(t-1)*t),Je[t])}function Pe(e,t){let d=ee(e=U(e),t=U(t));if(d)return d;if(t===0)return 0;if(!(e>=0&&t>0||e<=0&&t<0))return g;t=Math.abs(t);let j=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.floor(e/t)*t,j):-mt(Math.ceil(Math.abs(e)/t),j)}Pe.MATH=(e,t,d)=>{if(t instanceof Error)return t;t=t===void 0?0:t;let j=ee(e=U(e),t=U(t),d=U(d));if(j)return j;if(t===0)return 0;t=t?Math.abs(t):1;let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.floor(e/t)*t,S):d===0||d===void 0?-mt(Math.ceil(Math.abs(e)/t)*t,S):-mt(Math.floor(Math.abs(e)/t)*t,S)},Pe.PRECISE=Pe.MATH;let lt={CEILING:we};function dt(e,t){let d=ee(e=U(e),t=U(t));if(d)return d;if(e===0&&t===0)return g;let j=Math.pow(e,t);return isNaN(j)?g:j}function xt(){let e=P(arguments).filter((j=>j!=null));if(e.length===0)return 0;let t=Ee(e);if(t instanceof Error)return t;let d=1;for(let j=0;j<t.length;j++)d*=t[j];return d}function mt(e,t){return ee(e=U(e),t=U(t))||+(Math.round(+(e+"e"+t))+"e"+-1*t)}function bt(){let e=0;return k(L(arguments),(t=>{if(e instanceof Error)return!1;if(t instanceof Error)e=t;else if(typeof t=="number")e+=t;else if(typeof t=="string"){let d=parseFloat(t);!isNaN(d)&&(e+=d)}else if(Array.isArray(t)){let d=bt.apply(null,t);d instanceof Error?e=d:e+=d}})),e}var vt=Object.freeze({__proto__:null,ADD:function(e,t){return arguments.length!==2?m:ee(e=U(e),t=U(t))||e+t},DIVIDE:function(e,t){return arguments.length!==2?m:ee(e=U(e),t=U(t))||(t===0?l:e/t)},EQ:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e===t)},GT:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:($e(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),ee(e,t)||e>t)},GTE:function(e,t){return arguments.length!==2?m:($e(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),ee(e,t)||e>=t)},LT:function(e,t){return arguments.length!==2?m:($e(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),ee(e,t)||e<t)},LTE:function(e,t){return arguments.length!==2?m:($e(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),ee(e,t)||e<=t)},MINUS:function(e,t){return arguments.length!==2?m:ee(e=U(e),t=U(t))||e-t},MULTIPLY:function(e,t){return arguments.length!==2?m:ee(e=U(e),t=U(t))||e*t},NE:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e!==t)},POW:function(e,t){return arguments.length!==2?m:dt(e,t)}});let it=new Date(Date.UTC(1900,0,1)),Qe=[void 0,0,1,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,1,2,3,4,5,6,0],tr=[[],[1,2,3,4,5,6,7],[7,1,2,3,4,5,6],[6,0,1,2,3,4,5],[],[],[],[],[],[],[],[7,1,2,3,4,5,6],[6,7,1,2,3,4,5],[5,6,7,1,2,3,4],[4,5,6,7,1,2,3],[3,4,5,6,7,1,2],[2,3,4,5,6,7,1],[1,2,3,4,5,6,7]],Yt=[[],[6,0],[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],void 0,void 0,void 0,[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6]];function Bt(e,t,d){d=d.toUpperCase(),e=Le(e),t=Le(t);let j=e.getFullYear(),S=e.getMonth(),V=e.getDate(),Z=t.getFullYear(),ae=t.getMonth(),ve=t.getDate(),_e;switch(d){case"Y":_e=Math.floor(nn(e,t));break;case"D":_e=At(t,e);break;case"M":_e=ae-S+12*(Z-j),ve<V&&_e--;break;case"MD":V<=ve?_e=ve-V:(ae===0?(e.setFullYear(Z-1),e.setMonth(12)):(e.setFullYear(Z),e.setMonth(ae-1)),_e=At(t,e));break;case"YM":_e=ae-S+12*(Z-j),ve<V&&_e--,_e%=12;break;case"YD":ae>S||ae===S&&ve<V?e.setFullYear(Z):e.setFullYear(Z-1),_e=At(t,e)}return _e}function qt(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function At(e,t){return e=Le(e),t=Le(t),e instanceof Error?e:t instanceof Error?t:kn(qt(e))-kn(qt(t))}function Ct(e,t,d){if(d=me(d||"false"),e=Le(e),t=Le(t),e instanceof Error)return e;if(t instanceof Error)return t;if(d instanceof Error)return d;let j=e.getMonth(),S,V,Z=t.getMonth();if(d)S=e.getDate()===31?30:e.getDate(),V=t.getDate()===31?30:t.getDate();else{let ae=new Date(e.getFullYear(),j+1,0).getDate(),ve=new Date(t.getFullYear(),Z+1,0).getDate();S=e.getDate()===ae?30:e.getDate(),t.getDate()===ve?S<30?(Z++,V=1):V=30:V=t.getDate()}return 360*(t.getFullYear()-e.getFullYear())+30*(Z-j)+(V-S)}function En(e){if((e=Le(e))instanceof Error)return e;(e=qt(e)).setDate(e.getDate()+4-(e.getDay()||7));let t=new Date(e.getFullYear(),0,1);return Math.ceil(((e-t)/864e5+1)/7)}function Gt(e,t,d){return Gt.INTL(e,t,1,d)}function Zt(e,t,d){return Zt.INTL(e,t,1,d)}function tn(e){return new Date(e,1,29).getMonth()===1}function Xt(e,t){return Math.ceil((t-e)/1e3/60/60/24)}function nn(e,t,d){if((e=Le(e))instanceof Error)return e;if((t=Le(t))instanceof Error)return t;d=d||0;let j=e.getDate(),S=e.getMonth()+1,V=e.getFullYear(),Z=t.getDate(),ae=t.getMonth()+1,ve=t.getFullYear();switch(d){case 0:return j===31&&Z===31?(j=30,Z=30):j===31?j=30:j===30&&Z===31&&(Z=30),(Z+30*ae+360*ve-(j+30*S+360*V))/360;case 1:{let _e=(Ke,tt)=>{let nt=Ke.getFullYear(),pt=new Date(nt,2,1);if(tn(nt)&&Ke<pt&&tt>=pt)return!0;let st=tt.getFullYear(),Et=new Date(st,2,1);return tn(st)&&tt>=Et&&Ke<Et},He=365;if(V===ve||V+1===ve&&(S>ae||S===ae&&j>=Z))return(V===ve&&tn(V)||_e(e,t)||ae===1&&Z===29)&&(He=366),Xt(e,t)/He;let Ye=ve-V+1,Fe=(new Date(ve+1,0,1)-new Date(V,0,1))/1e3/60/60/24/Ye;return Xt(e,t)/Fe}case 2:return Xt(e,t)/360;case 3:return Xt(e,t)/365;case 4:return(Z+30*ae+360*ve-(j+30*S+360*V))/360}}function kn(e){let t=e>-22038912e5?2:1;return Math.ceil((e-it)/864e5)+t}function Mn(e){return(e=U(e))===0?a:e instanceof Error?e:String.fromCharCode(e)}function An(e){if(J(e))return e;let t=(e=e||"").charCodeAt(0);return isNaN(t)&&(t=a),t}function Ln(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=0;for(;(d=e.indexOf(!0))>-1;)e[d]="TRUE";let j=0;for(;(j=e.indexOf(!1))>-1;)e[j]="FALSE";return e.join("")}Gt.INTL=(e,t,d,j)=>{if((e=Le(e))instanceof Error)return e;if((t=Le(t))instanceof Error)return t;let S=!1,V=[],Z=[1,2,3,4,5,6,0],ae=new RegExp("^[0|1]{7}$");if(d===void 0)d=Yt[1];else if(typeof d=="string"&&ae.test(d)){S=!0,d=d.split("");for(let Ye=0;Ye<d.length;Ye++)d[Ye]==="1"&&V.push(Z[Ye])}else d=Yt[d];if(!(d instanceof Array))return a;j===void 0?j=[]:j instanceof Array||(j=[j]);for(let Ye=0;Ye<j.length;Ye++){let Fe=Le(j[Ye]);if(Fe instanceof Error)return Fe;j[Ye]=Fe}let ve=Math.round((t-e)/864e5)+1,_e=ve,He=e;for(let Ye=0;Ye<ve;Ye++){let Fe=new Date().getTimezoneOffset()>0?He.getUTCDay():He.getDay(),Ke=S?V.includes(Fe):Fe===d[0]||Fe===d[1];for(let tt=0;tt<j.length;tt++){let nt=j[tt];if(nt.getDate()===He.getDate()&&nt.getMonth()===He.getMonth()&&nt.getFullYear()===He.getFullYear()){Ke=!0;break}}Ke&&_e--,He.setDate(He.getDate()+1)}return _e},Zt.INTL=(e,t,d,j)=>{if((e=Le(e))instanceof Error)return e;if((t=U(t))instanceof Error)return t;if(t<0)return g;if(!((d=d===void 0?Yt[1]:Yt[d])instanceof Array))return a;j===void 0?j=[]:j instanceof Array||(j=[j]);for(let V=0;V<j.length;V++){let Z=Le(j[V]);if(Z instanceof Error)return Z;j[V]=Z}let S=0;for(;S<t;){e.setDate(e.getDate()+1);let V=e.getDay();if(V!==d[0]&&V!==d[1]){for(let Z=0;Z<j.length;Z++){let ae=j[Z];if(ae.getDate()===e.getDate()&&ae.getMonth()===e.getMonth()&&ae.getFullYear()===e.getFullYear()){S--;break}}S++}}return e};let nr=Ln;function In(e,t=2,d=!1){if(e=U(e),isNaN(e)||(t=U(t),isNaN(t)))return a;if(t<0){let j=Math.pow(10,-t);e=Math.round(e/j)*j}else e=e.toFixed(t);if(d)e=e.toString().replace(/,/g,"");else{let j=e.toString().split(".");j[0]=j[0].replace(/\B(?=(\d{3})+$)/g,","),e=j.join(".")}return e}function ht(e,t){return ee(e,t)||(e=ze(e),(t=U(t))instanceof Error?t:new Array(t+1).join(e))}let rr=Mn,or=An;function rn(e){return/^[01]{1,10}$/.test(e)}function ft(e,t,d){if(J(e=U(e),t=U(t)))return e;if((d=d===void 0?"i":d)!=="i"&&d!=="j")return a;if(e===0&&t===0)return 0;if(e===0)return t===1?d:t.toString()+d;if(t===0)return e.toString();{let j=t>0?"+":"";return e.toString()+j+(t===1?d:t.toString()+d)}}function on(e,t){return t=t===void 0?0:t,J(e=U(e),t=U(t))?a:b.erf(e)}function sn(e){return isNaN(e)?a:b.erfc(e)}function an(e){let t=ot(e),d=rt(e);return J(t,d)?a:Math.sqrt(Math.pow(t,2)+Math.pow(d,2))}function rt(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0")return 0;if(["i","j"].indexOf(e)>=0)return 1;let t=(e=(e+="").replace("+i","+1i").replace("-i","-1i").replace("+j","+1j").replace("-j","-1j")).indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let j=e.substring(e.length-1,e.length),S=j==="i"||j==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(t+1,e.length-1)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:-Number(e.substring(d+1,e.length-1)):g:S?isNaN(e.substring(0,e.length-1))?g:e.substring(0,e.length-1):isNaN(e)?g:0}function ln(e){let t=ot(e),d=rt(e);return J(t,d)?a:t===0&&d===0?l:t===0&&d>0?Math.PI/2:t===0&&d<0?-Math.PI/2:d===0&&t>0?0:d===0&&t<0?-Math.PI:t>0?Math.atan(d/t):t<0&&d>=0?Math.atan(d/t)+Math.PI:Math.atan(d/t)-Math.PI}function Kt(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.cos(t)*(Math.exp(d)+Math.exp(-d))/2,-Math.sin(t)*(Math.exp(d)-Math.exp(-d))/2,j)}function Nn(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.cos(d)*(Math.exp(t)+Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)-Math.exp(-t))/2,j)}function Lt(e,t){let d=ot(e),j=rt(e),S=ot(t),V=rt(t);if(J(d,j,S,V))return a;let Z=e.substring(e.length-1),ae=t.substring(t.length-1),ve="i";if((Z==="j"||ae==="j")&&(ve="j"),S===0&&V===0)return g;let _e=S*S+V*V;return ft((d*S+j*V)/_e,(j*S-d*V)/_e,ve)}function ot(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0"||["i","+i","1i","+1i","-i","-1i","j","+j","1j","+1j","-j","-1j"].indexOf(e)>=0)return 0;let t=(e+="").indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let j=e.substring(e.length-1,e.length),S=j==="i"||j==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(0,t)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:Number(e.substring(0,d)):g:S?isNaN(e.substring(0,e.length-1))?g:0:isNaN(e)?g:e}function Jt(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.sin(t)*(Math.exp(d)+Math.exp(-d))/2,Math.cos(t)*(Math.exp(d)-Math.exp(-d))/2,j)}function _n(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.cos(d)*(Math.exp(t)-Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)+Math.exp(-t))/2,j)}on.PRECISE=()=>{throw new Error("ERF.PRECISE is not implemented")},sn.PRECISE=()=>{throw new Error("ERFC.PRECISE is not implemented")};let ir=ut.DIST,sr=ut.INV,ar=Tt.DIST,lr=we.MATH,cr=we.PRECISE,dr=gt.DIST,ur=gt.DIST.RT,fr=gt.INV,pr=gt.INV.RT,hr=gt.TEST,gr=z.P,mr=z.P,br=z.S,vr=Tt.INV,yr=sn.PRECISE,xr=on.PRECISE,wr=te.DIST,jr=ne.DIST,Cr=ne.DIST.RT,Er=ne.INV,kr=ne.INV.RT,Mr=Pe.MATH,Ar=Pe.PRECISE,Lr=ne.TEST,Ir=R.DIST,Nr=R.INV,_r=F.PRECISE,Tr=q.DIST,Dr=ue.INV,Sr=ue.DIST,Or=ue.INV,Br=Oe.MULT,Rr=Oe.SNGL,Hr=Xe.DIST,zr=Gt.INTL,Fr=We.DIST,Pr=We.INV,Vr=We.S.DIST,Ur=We.S.INV,Wr=de.EXC,Yr=de.INC,qr=je.EXC,Gr=je.INC,Zr=W.DIST,Xr=K.EXC,Kr=K.INC,Jr=N.AVG,Qr=N.EQ,$r=O.P,eo=pe.P,to=pe.S,no=se.DIST,ro=se.DIST.RT,oo=se.INV,io=se.TEST,so=X.P,ao=X.S,lo=Q.DIST,co=Zt.INTL,uo=ce.TEST;function cn(e){let t=[];return k(e,(d=>{d&&t.push(d)})),t}function yt(e,t){let d={};for(let V=1;V<e[0].length;++V)d[V]=!0;let j=t[0].length;for(let V=1;V<t.length;++V)t[V].length>j&&(j=t[V].length);for(let V=1;V<e.length;++V)for(let Z=1;Z<e[V].length;++Z){let ae=!1,ve=!1;for(let _e=0;_e<t.length;++_e){let He=t[_e];if(He.length<j)continue;let Ye=He[0];if(e[V][0]===Ye){ve=!0;for(let Fe=1;Fe<He.length;++Fe)if(!ae)if(He[Fe]===void 0||He[Fe]==="*")ae=!0;else{let Ke=ct(He[Fe]+""),tt=[et(e[V][Z],Ze)].concat(Ke);ae=at(tt)}}}ve&&(d[Z]=d[Z]&&ae)}let S=[];for(let V=0;V<e[0].length;++V)d[V]&&S.push(V-1);return S}function dn(e){return e&&e.getTime&&!isNaN(e.getTime())}function un(e){return e instanceof Date?e:new Date(e)}function It(e,t,d,j,S){if(j=j||0,S=S||0,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S)))return a;let V;if(e===0)V=j+d*t;else{let Z=Math.pow(1+e,t);V=S===1?j*Z+d*(1+e)*(Z-1)/e:j*Z+d*(Z-1)/e}return-V}function Tn(e,t,d,j,S,V){if(S=S||0,V=V||0,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S),V=U(V)))return a;let Z=Rt(e,d,j,S,V);return(t===1?V===1?0:-j:V===1?It(e,t-2,Z,j,1)-Z:It(e,t-1,Z,j,0))*e}function fn(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=e[0],d=0;for(let j=1;j<e.length;j++)d+=e[j]/Math.pow(1+t,j);return d}function Rt(e,t,d,j,S){if(j=j||0,S=S||0,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S)))return a;let V;if(e===0)V=(d+j)/t;else{let Z=Math.pow(1+e,t);V=S===1?(j*e/(Z-1)+d*e/(1-1/Z))/(1+e):j*e/(Z-1)+d*e/(1-1/Z)}return-V}let fo={errors:I,symbols:vt};v.ABS=function(e){return(e=U(e))instanceof Error?e:Math.abs(e)},v.ACCRINT=function(e,t,d,j,S,V,Z){return e=un(e),t=un(t),d=un(d),dn(e)&&dn(t)&&dn(d)?j<=0||S<=0||[1,2,4].indexOf(V)===-1||[0,1,2,3,4].indexOf(Z)===-1||d<=e?g:(S=S||0)*j*nn(e,d,Z=Z||0):a},v.ACCRINTM=function(){throw new Error("ACCRINTM is not implemented")},v.ACOS=function(e){if((e=U(e))instanceof Error)return e;let t=Math.acos(e);return isNaN(t)&&(t=g),t},v.ACOSH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.log(e+Math.sqrt(e*e-1));return isNaN(t)&&(t=g),t},v.ACOT=function(e){return(e=U(e))instanceof Error?e:Math.atan(1/e)},v.ACOTH=function(e){if((e=U(e))instanceof Error)return e;let t=.5*Math.log((e+1)/(e-1));return isNaN(t)&&(t=g),t},v.AGGREGATE=function(e,t,d,j){if(J(e=U(e),U(e)))return a;switch(e){case 1:return jt(d);case 2:return D(d);case 3:return h(d);case 4:return xe(d);case 5:return De(d);case 6:return xt(d);case 7:return pe.S(d);case 8:return pe.P(d);case 9:return bt(d);case 10:return X.S(d);case 11:return X.P(d);case 12:return Se(d);case 13:return Oe.SNGL(d);case 14:return le(d,j);case 15:return G(d,j);case 16:return de.INC(d,j);case 17:return K.INC(d,j);case 18:return de.EXC(d,j);case 19:return K.EXC(d,j)}},v.AMORDEGRC=function(){throw new Error("AMORDEGRC is not implemented")},v.AMORLINC=function(){throw new Error("AMORLINC is not implemented")},v.AND=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!0),e[d]||(t=!1))}return t},v.ARABIC=function(e){if(e==null)return 0;if(e instanceof Error)return e;if(!/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(e))return a;let t=0;return e.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g,(d=>{t+={M:1e3,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1}[d]})),t},v.ASC=function(){throw new Error("ASC is not implemented")},v.ASIN=function(e){if((e=U(e))instanceof Error)return e;let t=Math.asin(e);return isNaN(t)&&(t=g),t},v.ASINH=function(e){return(e=U(e))instanceof Error?e:Math.log(e+Math.sqrt(e*e+1))},v.ATAN=function(e){return(e=U(e))instanceof Error?e:Math.atan(e)},v.ATAN2=function(e,t){return ee(e=U(e),t=U(t))||Math.atan2(e,t)},v.ATANH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.log((1+e)/(1-e))/2;return isNaN(t)&&(t=g),t},v.AVEDEV=function(){let e=P(arguments).filter(Me);if(e.length===0)return g;let t=Ee(e);return t instanceof Error?t:b.sum(b(t).subtract(b.mean(t)).abs()[0])/t.length},v.AVERAGE=jt,v.AVERAGEA=Ot,v.AVERAGEIF=function(e,t,d){if(arguments.length<=1)return m;if(d=Ee(P(d=d||e).filter(Me)),e=P(e),d instanceof Error)return d;let j=0,S=0,V=t===void 0||t==="*",Z=V?null:ct(t+"");for(let ae=0;ae<e.length;ae++){let ve=e[ae];if(V)S+=d[ae],j++;else{let _e=[et(ve,Ze)].concat(Z);at(_e)&&(S+=d[ae],j++)}}return S/j},v.AVERAGEIFS=function(){let e=L(arguments),t=(e.length-1)/2,d=P(e[0]),j=0,S=0;for(let Z=0;Z<d.length;Z++){let ae=!1;for(let ve=0;ve<t;ve++){let _e=e[2*ve+1][Z],He=e[2*ve+2],Ye=!1;if(He===void 0||He==="*")Ye=!0;else{let Fe=ct(He+""),Ke=[et(_e,Ze)].concat(Fe);Ye=at(Ke)}if(!Ye){ae=!1;break}ae=!0}ae&&(S+=d[Z],j++)}let V=S/j;return isNaN(V)?0:V},v.BAHTTEXT=function(){throw new Error("BAHTTEXT is not implemented")},v.BASE=function(e,t,d){let j=ee(e=U(e),t=U(t),d=U(d));if(j)return j;if(t===0)return g;let S=e.toString(t);return new Array(Math.max(d+1-S.length,0)).join("0")+S},v.BESSELI=function(e,t){return J(e=U(e),t=U(t))?a:A.besseli(e,t)},v.BESSELJ=function(e,t){return J(e=U(e),t=U(t))?a:A.besselj(e,t)},v.BESSELK=function(e,t){return J(e=U(e),t=U(t))?a:A.besselk(e,t)},v.BESSELY=function(e,t){return J(e=U(e),t=U(t))?a:A.bessely(e,t)},v.BETA=ut,v.BETADIST=ir,v.BETAINV=sr,v.BIN2DEC=function(e){if(!rn(e))return g;let t=parseInt(e,2),d=e.toString();return d.length===10&&d.substring(0,1)==="1"?parseInt(d.substring(1),2)-512:t},v.BIN2HEX=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(0xfffffffe00+parseInt(d.substring(1),2)).toString(16);let j=parseInt(e,2).toString(16);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?ht("0",t-j.length)+j:g},v.BIN2OCT=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(1073741312+parseInt(d.substring(1),2)).toString(8);let j=parseInt(e,2).toString(8);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?ht("0",t-j.length)+j:g},v.BINOM=Tt,v.BINOMDIST=ar,v.BITAND=function(e,t){return J(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e&t},v.BITLSHIFT=function(e,t){return J(e=U(e),t=U(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e<<t:e>>-t},v.BITOR=function(e,t){return J(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e|t},v.BITRSHIFT=function(e,t){return J(e=U(e),t=U(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e>>t:e<<-t},v.BITXOR=function(e,t){return J(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e^t},v.CEILING=we,v.CEILINGMATH=lr,v.CEILINGPRECISE=cr,v.CELL=function(){throw new Error("CELL is not implemented")},v.CHAR=Mn,v.CHIDIST=dr,v.CHIDISTRT=ur,v.CHIINV=fr,v.CHIINVRT=pr,v.CHISQ=gt,v.CHITEST=hr,v.CHOOSE=function(){if(arguments.length<2)return m;let e=arguments[0];return e<1||e>254||arguments.length<e+1?a:arguments[e]},v.CLEAN=function(e){return J(e)?e:(e=e||"").replace(/[\0-\x1F]/g,"")},v.CODE=An,v.COLUMN=function(e,t){return arguments.length!==2?m:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?b.col(e,t):void 0:a},v.COLUMNS=function(e){return arguments.length!==1?m:e instanceof Array?e.length===0?0:b.cols(e):a},v.COMBIN=Ie,v.COMBINA=function(e,t){return ee(e=U(e),t=U(t))||(e<t?g:e===0&&t===0?1:Ie(e+t-1,e-1))},v.COMPLEX=ft,v.CONCAT=nr,v.CONCATENATE=Ln,v.CONFIDENCE=M,v.CONVERT=function(e,t,d){if((e=U(e))instanceof Error)return e;let j=[["a.u. of action","?",null,"action",!1,!1,105457168181818e-48],["a.u. of charge","e",null,"electric_charge",!1,!1,160217653141414e-33],["a.u. of energy","Eh",null,"energy",!1,!1,435974417757576e-32],["a.u. of length","a?",null,"length",!1,!1,529177210818182e-25],["a.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["a.u. of time","?/Eh",null,"time",!1,!1,241888432650516e-31],["admiralty knot","admkn",null,"speed",!1,!0,.514773333],["ampere","A",null,"electric_current",!0,!1,1],["ampere per meter","A/m",null,"magnetic_field_intensity",!0,!1,1],["\xE5ngstr\xF6m","\xC5",["ang"],"length",!1,!0,1e-10],["are","ar",null,"area",!1,!0,100],["astronomical unit","ua",null,"length",!1,!1,149597870691667e-25],["bar","bar",null,"pressure",!1,!1,1e5],["barn","b",null,"area",!1,!1,1e-28],["becquerel","Bq",null,"radioactivity",!0,!1,1],["bit","bit",["b"],"information",!1,!0,1],["btu","BTU",["btu"],"energy",!1,!0,1055.05585262],["byte","byte",null,"information",!1,!0,8],["candela","cd",null,"luminous_intensity",!0,!1,1],["candela per square metre","cd/m?",null,"luminance",!0,!1,1],["coulomb","C",null,"electric_charge",!0,!1,1],["cubic \xE5ngstr\xF6m","ang3",["ang^3"],"volume",!1,!0,1e-30],["cubic foot","ft3",["ft^3"],"volume",!1,!0,.028316846592],["cubic inch","in3",["in^3"],"volume",!1,!0,16387064e-12],["cubic light-year","ly3",["ly^3"],"volume",!1,!0,846786664623715e-61],["cubic metre","m?",null,"volume",!0,!0,1],["cubic mile","mi3",["mi^3"],"volume",!1,!0,416818182544058e-5],["cubic nautical mile","Nmi3",["Nmi^3"],"volume",!1,!0,6352182208],["cubic Pica","Pica3",["Picapt3","Pica^3","Picapt^3"],"volume",!1,!0,758660370370369e-22],["cubic yard","yd3",["yd^3"],"volume",!1,!0,.764554857984],["cup","cup",null,"volume",!1,!0,.0002365882365],["dalton","Da",["u"],"mass",!1,!1,166053886282828e-41],["day","d",["day"],"time",!1,!0,86400],["degree","\xB0",null,"angle",!1,!1,.0174532925199433],["degrees Rankine","Rank",null,"temperature",!1,!0,.555555555555556],["dyne","dyn",["dy"],"force",!1,!0,1e-5],["electronvolt","eV",["ev"],"energy",!1,!0,1.60217656514141],["ell","ell",null,"length",!1,!0,1.143],["erg","erg",["e"],"energy",!1,!0,1e-7],["farad","F",null,"electric_capacitance",!0,!1,1],["fluid ounce","oz",null,"volume",!1,!0,295735295625e-16],["foot","ft",null,"length",!1,!0,.3048],["foot-pound","flb",null,"energy",!1,!0,1.3558179483314],["gal","Gal",null,"acceleration",!1,!1,.01],["gallon","gal",null,"volume",!1,!0,.003785411784],["gauss","G",["ga"],"magnetic_flux_density",!1,!0,1],["grain","grain",null,"mass",!1,!0,647989e-10],["gram","g",null,"mass",!1,!0,.001],["gray","Gy",null,"absorbed_dose",!0,!1,1],["gross registered ton","GRT",["regton"],"volume",!1,!0,2.8316846592],["hectare","ha",null,"area",!1,!0,1e4],["henry","H",null,"inductance",!0,!1,1],["hertz","Hz",null,"frequency",!0,!1,1],["horsepower","HP",["h"],"power",!1,!0,745.69987158227],["horsepower-hour","HPh",["hh","hph"],"energy",!1,!0,2684519538e-3],["hour","h",["hr"],"time",!1,!0,3600],["imperial gallon (U.K.)","uk_gal",null,"volume",!1,!0,.00454609],["imperial hundredweight","lcwt",["uk_cwt","hweight"],"mass",!1,!0,50.802345],["imperial quart (U.K)","uk_qt",null,"volume",!1,!0,.0011365225],["imperial ton","brton",["uk_ton","LTON"],"mass",!1,!0,1016.046909],["inch","in",null,"length",!1,!0,.0254],["international acre","uk_acre",null,"area",!1,!0,4046.8564224],["IT calorie","cal",null,"energy",!1,!0,4.1868],["joule","J",null,"energy",!0,!0,1],["katal","kat",null,"catalytic_activity",!0,!1,1],["kelvin","K",["kel"],"temperature",!0,!0,1],["kilogram","kg",null,"mass",!0,!0,1],["knot","kn",null,"speed",!1,!0,.514444444444444],["light-year","ly",null,"length",!1,!0,9460730472580800],["litre","L",["l","lt"],"volume",!1,!0,.001],["lumen","lm",null,"luminous_flux",!0,!1,1],["lux","lx",null,"illuminance",!0,!1,1],["maxwell","Mx",null,"magnetic_flux",!1,!1,1e-18],["measurement ton","MTON",null,"volume",!1,!0,1.13267386368],["meter per hour","m/h",["m/hr"],"speed",!1,!0,.00027777777777778],["meter per second","m/s",["m/sec"],"speed",!0,!0,1],["meter per second squared","m?s??",null,"acceleration",!0,!1,1],["parsec","pc",["parsec"],"length",!1,!0,0x6da012f958ee1c],["meter squared per second","m?/s",null,"kinematic_viscosity",!0,!1,1],["metre","m",null,"length",!0,!0,1],["miles per hour","mph",null,"speed",!1,!0,.44704],["millimetre of mercury","mmHg",null,"pressure",!1,!1,133.322],["minute","?",null,"angle",!1,!1,.000290888208665722],["minute","min",["mn"],"time",!1,!0,60],["modern teaspoon","tspm",null,"volume",!1,!0,5e-6],["mole","mol",null,"amount_of_substance",!0,!1,1],["morgen","Morgen",null,"area",!1,!0,2500],["n.u. of action","?",null,"action",!1,!1,105457168181818e-48],["n.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["n.u. of speed","c?",null,"speed",!1,!1,299792458],["n.u. of time","?/(me?c??)",null,"time",!1,!1,128808866778687e-35],["nautical mile","M",["Nmi"],"length",!1,!0,1852],["newton","N",null,"force",!0,!0,1],["\u0153rsted","Oe ",null,"magnetic_field_intensity",!1,!1,79.5774715459477],["ohm","\u03A9",null,"electric_resistance",!0,!1,1],["ounce mass","ozm",null,"mass",!1,!0,.028349523125],["pascal","Pa",null,"pressure",!0,!1,1],["pascal second","Pa?s",null,"dynamic_viscosity",!0,!1,1],["pferdest\xE4rke","PS",null,"power",!1,!0,735.49875],["phot","ph",null,"illuminance",!1,!1,1e-4],["pica (1/6 inch)","pica",null,"length",!1,!0,.00035277777777778],["pica (1/72 inch)","Pica",["Picapt"],"length",!1,!0,.00423333333333333],["poise","P",null,"dynamic_viscosity",!1,!1,.1],["pond","pond",null,"force",!1,!0,.00980665],["pound force","lbf",null,"force",!1,!0,4.4482216152605],["pound mass","lbm",null,"mass",!1,!0,.45359237],["quart","qt",null,"volume",!1,!0,.000946352946],["radian","rad",null,"angle",!0,!1,1],["second","?",null,"angle",!1,!1,484813681109536e-20],["second","s",["sec"],"time",!0,!0,1],["short hundredweight","cwt",["shweight"],"mass",!1,!0,45.359237],["siemens","S",null,"electrical_conductance",!0,!1,1],["sievert","Sv",null,"equivalent_dose",!0,!1,1],["slug","sg",null,"mass",!1,!0,14.59390294],["square \xE5ngstr\xF6m","ang2",["ang^2"],"area",!1,!0,1e-20],["square foot","ft2",["ft^2"],"area",!1,!0,.09290304],["square inch","in2",["in^2"],"area",!1,!0,64516e-8],["square light-year","ly2",["ly^2"],"area",!1,!0,895054210748189e17],["square meter","m?",null,"area",!0,!0,1],["square mile","mi2",["mi^2"],"area",!1,!0,2589988110336e-6],["square nautical mile","Nmi2",["Nmi^2"],"area",!1,!0,3429904],["square Pica","Pica2",["Picapt2","Pica^2","Picapt^2"],"area",!1,!0,1792111111111e-17],["square yard","yd2",["yd^2"],"area",!1,!0,.83612736],["statute mile","mi",null,"length",!1,!0,1609.344],["steradian","sr",null,"solid_angle",!0,!1,1],["stilb","sb",null,"luminance",!1,!1,1e-4],["stokes","St",null,"kinematic_viscosity",!1,!1,1e-4],["stone","stone",null,"mass",!1,!0,6.35029318],["tablespoon","tbs",null,"volume",!1,!0,147868e-10],["teaspoon","tsp",null,"volume",!1,!0,492892e-11],["tesla","T",null,"magnetic_flux_density",!0,!0,1],["thermodynamic calorie","c",null,"energy",!1,!0,4.184],["ton","ton",null,"mass",!1,!0,907.18474],["tonne","t",null,"mass",!1,!1,1e3],["U.K. pint","uk_pt",null,"volume",!1,!0,.00056826125],["U.S. bushel","bushel",null,"volume",!1,!0,.03523907],["U.S. oil barrel","barrel",null,"volume",!1,!0,.158987295],["U.S. pint","pt",["us_pt"],"volume",!1,!0,.000473176473],["U.S. survey mile","survey_mi",null,"length",!1,!0,1609.347219],["U.S. survey/statute acre","us_acre",null,"area",!1,!0,4046.87261],["volt","V",null,"voltage",!0,!1,1],["watt","W",null,"power",!0,!0,1],["watt-hour","Wh",["wh"],"energy",!1,!0,3600],["weber","Wb",null,"magnetic_flux",!0,!1,1],["yard","yd",null,"length",!1,!0,.9144],["year","yr",null,"time",!1,!0,31557600]],S={Yi:["yobi",80,12089258196146292e8,"Yi","yotta"],Zi:["zebi",70,11805916207174113e5,"Zi","zetta"],Ei:["exbi",60,1152921504606847e3,"Ei","exa"],Pi:["pebi",50,0x4000000000000,"Pi","peta"],Ti:["tebi",40,1099511627776,"Ti","tera"],Gi:["gibi",30,1073741824,"Gi","giga"],Mi:["mebi",20,1048576,"Mi","mega"],ki:["kibi",10,1024,"ki","kilo"]},V={Y:["yotta",1e24,"Y"],Z:["zetta",1e21,"Z"],E:["exa",1e18,"E"],P:["peta",1e15,"P"],T:["tera",1e12,"T"],G:["giga",1e9,"G"],M:["mega",1e6,"M"],k:["kilo",1e3,"k"],h:["hecto",100,"h"],e:["dekao",10,"e"],d:["deci",.1,"d"],c:["centi",.01,"c"],m:["milli",.001,"m"],u:["micro",1e-6,"u"],n:["nano",1e-9,"n"],p:["pico",1e-12,"p"],f:["femto",1e-15,"f"],a:["atto",1e-18,"a"],z:["zepto",1e-21,"z"],y:["yocto",1e-24,"y"]},Z,ae=null,ve=null,_e=t,He=d,Ye=1,Fe=1;for(let Ke=0;Ke<j.length;Ke++)Z=j[Ke][2]===null?[]:j[Ke][2],(j[Ke][1]===_e||Z.indexOf(_e)>=0)&&(ae=j[Ke]),(j[Ke][1]===He||Z.indexOf(He)>=0)&&(ve=j[Ke]);if(ae===null){let Ke=S[t.substring(0,2)],tt=V[t.substring(0,1)];t.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Ke?(Ye=Ke[2],_e=t.substring(2)):tt&&(Ye=tt[1],_e=t.substring(tt[2].length));for(let nt=0;nt<j.length;nt++)Z=j[nt][2]===null?[]:j[nt][2],(j[nt][1]===_e||Z.indexOf(_e)>=0)&&(ae=j[nt])}if(ve===null){let Ke=S[d.substring(0,2)],tt=V[d.substring(0,1)];d.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Ke?(Fe=Ke[2],He=d.substring(2)):tt&&(Fe=tt[1],He=d.substring(tt[2].length));for(let nt=0;nt<j.length;nt++)Z=j[nt][2]===null?[]:j[nt][2],(j[nt][1]===He||Z.indexOf(He)>=0)&&(ve=j[nt])}return ae===null||ve===null||ae[3]!==ve[3]?m:e*ae[6]*Ye/(ve[6]*Fe)},v.CORREL=function(e,t){return J(e=Ee(P(e)),t=Ee(P(t)))?a:b.corrcoeff(e,t)},v.COS=function(e){return(e=U(e))instanceof Error?e:Math.cos(e)},v.COSH=function(e){return(e=U(e))instanceof Error?e:(Math.exp(e)+Math.exp(-e))/2},v.COT=function(e){return(e=U(e))instanceof Error?e:e===0?l:1/Math.tan(e)},v.COTH=function(e){if((e=U(e))instanceof Error)return e;if(e===0)return l;let t=Math.exp(2*e);return(t+1)/(t-1)},v.COUNT=D,v.COUNTA=h,v.COUNTBLANK=s,v.COUNTIF=function(e,t){if(e=P(e),t===void 0||t==="*")return e.length;let d=0,j=ct(t+"");for(let S=0;S<e.length;S++){let V=[et(e[S],Ze)].concat(j);at(V)&&d++}return d},v.COUNTIFS=function(){let e=L(arguments),t=new Array(P(e[0]).length);for(let j=0;j<t.length;j++)t[j]=!0;for(let j=0;j<e.length;j+=2){let S=P(e[j]),V=e[j+1];if(V!==void 0&&V!=="*"){let Z=ct(V+"");for(let ae=0;ae<S.length;ae++){let ve=[et(S[ae],Ze)].concat(Z);t[ae]=t[ae]&&at(ve)}}}let d=0;for(let j=0;j<t.length;j++)t[j]&&d++;return d},v.COUPDAYBS=function(){throw new Error("COUPDAYBS is not implemented")},v.COUPDAYS=function(){throw new Error("COUPDAYS is not implemented")},v.COUPDAYSNC=function(){throw new Error("COUPDAYSNC is not implemented")},v.COUPNCD=function(){throw new Error("COUPNCD is not implemented")},v.COUPNUM=function(){throw new Error("COUPNUM is not implemented")},v.COUPPCD=function(){throw new Error("COUPPCD is not implemented")},v.COVAR=gr,v.COVARIANCE=z,v.COVARIANCEP=mr,v.COVARIANCES=br,v.CRITBINOM=vr,v.CSC=function(e){return(e=U(e))instanceof Error?e:e===0?l:1/Math.sin(e)},v.CSCH=function(e){return(e=U(e))instanceof Error?e:e===0?l:2/(Math.exp(e)-Math.exp(-e))},v.CUMIPMT=function(e,t,d,j,S,V){if(J(e=U(e),t=U(t),d=U(d)))return a;if(e<=0||t<=0||d<=0||j<1||S<1||j>S||V!==0&&V!==1)return g;let Z=Rt(e,t,d,0,V),ae=0;j===1&&(V===0&&(ae=-d),j++);for(let ve=j;ve<=S;ve++)ae+=V===1?It(e,ve-2,Z,d,1)-Z:It(e,ve-1,Z,d,0);return ae*=e,ae},v.CUMPRINC=function(e,t,d,j,S,V){if(J(e=U(e),t=U(t),d=U(d)))return a;if(e<=0||t<=0||d<=0||j<1||S<1||j>S||V!==0&&V!==1)return g;let Z=Rt(e,t,d,0,V),ae=0;j===1&&(ae=V===0?Z+d*e:Z,j++);for(let ve=j;ve<=S;ve++)ae+=V>0?Z-(It(e,ve-2,Z,d,1)-Z)*e:Z-It(e,ve-1,Z,d,0)*e;return ae},v.DATE=function(e,t,d){let j;return J(e=U(e),t=U(t),d=U(d))?j=a:(j=new Date(e,t-1,d),j.getFullYear()<0&&(j=g)),j},v.DATEDIF=Bt,v.DATEVALUE=function(e){if(typeof e!="string")return a;let t=Date.parse(e);return isNaN(t)?a:new Date(e)},v.DAVERAGE=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=0;return k(j,(Z=>{V+=S[Z]})),j.length===0?l:V/j.length},v.DAY=function(e){let t=Le(e);return t instanceof Error?t:t.getDate()},v.DAYS=At,v.DAYS360=Ct,v.DB=function(e,t,d,j,S){if(S=S===void 0?12:S,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S)))return a;if(e<0||t<0||d<0||j<0||[1,2,3,4,5,6,7,8,9,10,11,12].indexOf(S)===-1||j>d)return g;if(t>=e)return 0;let V=(1-Math.pow(t/e,1/d)).toFixed(3),Z=e*V*S/12,ae=Z,ve=0,_e=j===d?d-1:j;for(let He=2;He<=_e;He++)ve=(e-ae)*V,ae+=ve;return j===1?Z:j===d?(e-ae)*V:ve},v.DBCS=function(){throw new Error("DBCS is not implemented")},v.DCOUNT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),D(V)},v.DCOUNTA=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),h(V)},v.DDB=function(e,t,d,j,S){if(S=S===void 0?2:S,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S)))return a;if(e<0||t<0||d<0||j<0||S<=0||j>d)return g;if(t>=e)return 0;let V=0,Z=0;for(let ae=1;ae<=j;ae++)Z=Math.min(S/d*(e-V),e-t-V),V+=Z;return Z},v.DEC2BIN=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,3}$/.test(e)||e<-512||e>511)return g;if(e<0)return"1"+ht("0",9-(512+e).toString(2).length)+(512+e).toString(2);let d=parseInt(e,10).toString(2);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DEC2HEX=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,12}$/.test(e)||e<-549755813888||e>549755813887)return g;if(e<0)return(1099511627776+e).toString(16);let d=parseInt(e,10).toString(16);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DEC2OCT=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,9}$/.test(e)||e<-536870912||e>536870911)return g;if(e<0)return(1073741824+e).toString(8);let d=parseInt(e,10).toString(8);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DECIMAL=function(e,t){return arguments.length<1?a:ee(e=U(e),t=U(t))||(t===0?g:parseInt(e,t))},v.DEGREES=function(e){return(e=U(e))instanceof Error?e:180*e/Math.PI},v.DELTA=function(e,t){return t=t===void 0?0:t,J(e=U(e),t=U(t))?a:e===t?1:0},v.DEVSQ=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=b.mean(e),d=0;for(let j=0;j<e.length;j++)d+=Math.pow(e[j]-t,2);return d},v.DGET=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];return S=re(typeof t=="string"?e[ie(e,t)]:e[t]),j.length===0?a:j.length>1?g:S[j[0]]},v.DISC=function(e,t,d,j,S){if(J(e=Le(e),t=Le(t),d=U(d),j=U(j),S=(S=U(S))||0))return a;if(d<=0||j<=0)return g;if(e>=t)return a;let V,Z;switch(S){case 0:V=360,Z=Ct(e,t,!1);break;case 1:case 3:V=365,Z=Bt(e,t,"D");break;case 2:V=360,Z=Bt(e,t,"D");break;case 4:V=360,Z=Ct(e,t,!0);break;default:return g}return(j-d)/j*V/Z},v.DMAX=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=S[j[0]];return k(j,(Z=>{V<S[Z]&&(V=S[Z])})),V},v.DMIN=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=S[j[0]];return k(j,(Z=>{V>S[Z]&&(V=S[Z])})),V},v.DOLLAR=function(e,t=2){if(e=U(e),isNaN(e))return a;let d={style:"currency",currency:"USD",minimumFractionDigits:t>=0?t:0,maximumFractionDigits:t>=0?t:0},j=(e=mt(e,t)).toLocaleString("en-US",d);return e<0?"$("+j.slice(2)+")":j},v.DOLLARDE=function(e,t){if(J(e=U(e),t=U(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);d+=e%1*Math.pow(10,Math.ceil(Math.log(t)/Math.LN10))/t;let j=Math.pow(10,Math.ceil(Math.log(t)/Math.LN2)+1);return d=Math.round(d*j)/j,d},v.DOLLARFR=function(e,t){if(J(e=U(e),t=U(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);return d+=e%1*Math.pow(10,-Math.ceil(Math.log(t)/Math.LN10))*t,d},v.DPRODUCT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let ae=ie(e,t);S=re(e[ae])}else S=re(e[t]);let V=[];k(j,(ae=>{V.push(S[ae])})),V=cn(V);let Z=1;return k(V,(ae=>{Z*=ae})),Z},v.DSTDEV=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),V=cn(V),pe.S(V)},v.DSTDEVP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),V=cn(V),pe.P(V)},v.DSUM=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),bt(V)},v.DURATION=function(){throw new Error("DURATION is not implemented")},v.DVAR=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),X.S(V)},v.DVARP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=yt(e,d),S=[];if(typeof t=="string"){let Z=ie(e,t);S=re(e[Z])}else S=re(e[t]);let V=[];return k(j,(Z=>{V.push(S[Z])})),X.P(V)},v.EDATE=function(e,t){return(e=Le(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),e.setMonth(e.getMonth()+t),e)},v.EFFECT=function(e,t){return J(e=U(e),t=U(t))?a:e<=0||t<1?g:(t=parseInt(t,10),Math.pow(1+e/t,t)-1)},v.EOMONTH=function(e,t){return(e=Le(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),new Date(e.getFullYear(),e.getMonth()+t+1,0))},v.ERF=on,v.ERFC=sn,v.ERFCPRECISE=yr,v.ERFPRECISE=xr,v.ERROR=kt,v.EVEN=function(e){return(e=U(e))instanceof Error?e:we(e,-2,-1)},v.EXACT=function(e,t){return arguments.length!==2?m:ee(e,t)||(e=ze(e))===ze(t)},v.EXP=function(e){return arguments.length<1?m:arguments.length>1?w:(e=U(e))instanceof Error?e:e=Math.exp(e)},v.EXPON=te,v.EXPONDIST=wr,v.F=ne,v.FACT=qe,v.FACTDOUBLE=function e(t){if((t=U(t))instanceof Error)return t;let d=Math.floor(t);return d<=0?1:d*e(d-2)},v.FALSE=function(){return!1},v.FDIST=jr,v.FDISTRT=Cr,v.FIND=function(e,t,d){if(arguments.length<2)return m;e=ze(e),d=d===void 0?0:d;let j=(t=ze(t)).indexOf(e,d-1);return j===-1?a:j+1},v.FINV=Er,v.FINVRT=kr,v.FISHER=function(e){return(e=U(e))instanceof Error?e:Math.log((1+e)/(1-e))/2},v.FISHERINV=function(e){if((e=U(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.FIXED=In,v.FLOOR=Pe,v.FLOORMATH=Mr,v.FLOORPRECISE=Ar,v.FORECAST=H,v.FREQUENCY=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=e.length,j=t.length,S=[];for(let V=0;V<=j;V++){S[V]=0;for(let Z=0;Z<d;Z++)V===0?e[Z]<=t[0]&&(S[0]+=1):V<j?e[Z]>t[V-1]&&e[Z]<=t[V]&&(S[V]+=1):V===j&&e[Z]>t[j-1]&&(S[j]+=1)}return S},v.FTEST=Lr,v.FV=It,v.FVSCHEDULE=function(e,t){if(J(e=U(e),t=Ee(P(t))))return a;let d=t.length,j=e;for(let S=0;S<d;S++)j*=1+t[S];return j},v.GAMMA=R,v.GAMMADIST=Ir,v.GAMMAINV=Nr,v.GAMMALN=F,v.GAMMALNPRECISE=_r,v.GAUSS=function(e){return(e=U(e))instanceof Error?e:b.normal.cdf(e,0,1)-.5},v.GCD=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=e.length,d=e[0],j=d<0?-d:d;for(let S=1;S<t;S++){let V=e[S],Z=V<0?-V:V;for(;j&&Z;)j>Z?j%=Z:Z%=j;j+=Z}return j},v.GEOMEAN=function(){let e=Ee(P(arguments));return e instanceof Error?e:b.geomean(e)},v.GESTEP=function(e,t){return J(t=t||0,e=U(e))?e:e>=t?1:0},v.GROWTH=function(e,t,d,j){if((e=Ee(e))instanceof Error)return e;let S;if(t===void 0)for(t=[],S=1;S<=e.length;S++)t.push(S);if(d===void 0)for(d=[],S=1;S<=e.length;S++)d.push(S);if(J(t=Ee(t),d=Ee(d)))return a;j===void 0&&(j=!0);let V=e.length,Z,ae,ve=0,_e=0,He=0,Ye=0;for(S=0;S<V;S++){let Ke=t[S],tt=Math.log(e[S]);ve+=Ke,_e+=tt,He+=Ke*tt,Ye+=Ke*Ke}ve/=V,_e/=V,He/=V,Ye/=V,j?(Z=(He-ve*_e)/(Ye-ve*ve),ae=_e-Z*ve):(Z=He/Ye,ae=0);let Fe=[];for(S=0;S<d.length;S++)Fe.push(Math.exp(ae+Z*d[S]));return Fe},v.HARMEAN=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=e.length,d=0;for(let j=0;j<t;j++)d+=1/e[j];return t/d},v.HEX2BIN=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1).toLowerCase()!=="f"),j=d?parseInt(e,16)-1099511627776:parseInt(e,16);if(j<-512||j>511)return g;if(d)return"1"+ht("0",9-(512+j).toString(2).length)+(512+j).toString(2);let S=j.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?ht("0",t-S.length)+S:g},v.HEX2DEC=function(e){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let t=parseInt(e,16);return t>=549755813888?t-1099511627776:t},v.HEX2OCT=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=parseInt(e,16);if(d>536870911&&d<0xffe0000000)return g;if(d>=0xffe0000000)return(d-0xffc0000000).toString(8);let j=d.toString(8);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?ht("0",t-j.length)+j:g},v.HLOOKUP=function(e,t,d,j){return St(e,ge(t),d,j)},v.HOUR=function(e){return(e=Le(e))instanceof Error?e:e.getHours()},v.HYPGEOM=q,v.HYPGEOMDIST=Tr,v.IF=function(e,t,d){return e instanceof Error?e:((t=!(arguments.length>=2)||t)==null&&(t=0),(d=arguments.length===3&&d)==null&&(d=0),e?t:d)},v.IFERROR=function(e,t){return _t(e)?t:e},v.IFNA=function(e,t){return e===m?t:e},v.IFS=function(){for(let e=0;e<arguments.length/2;e++)if(arguments[2*e])return arguments[2*e+1];return m},v.IMABS=an,v.IMAGINARY=rt,v.IMARGUMENT=ln,v.IMCONJUGATE=function(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",d!==0?ft(t,-d,j):e},v.IMCOS=Kt,v.IMCOSH=Nn,v.IMCOT=function(e){return J(ot(e),rt(e))?a:Lt(Kt(e),Jt(e))},v.IMCSC=function(e){return e===!0||e===!1?a:J(ot(e),rt(e))?g:Lt("1",Jt(e))},v.IMCSCH=function(e){return e===!0||e===!1?a:J(ot(e),rt(e))?g:Lt("1",_n(e))},v.IMDIV=Lt,v.IMEXP=function(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);j=j==="i"||j==="j"?j:"i";let S=Math.exp(t);return ft(S*Math.cos(d),S*Math.sin(d),j)},v.IMLN=function(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.log(Math.sqrt(t*t+d*d)),Math.atan(d/t),j)},v.IMLOG10=function(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.log(Math.sqrt(t*t+d*d))/Math.log(10),Math.atan(d/t)/Math.log(10),j)},v.IMLOG2=function(e){let t=ot(e),d=rt(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",ft(Math.log(Math.sqrt(t*t+d*d))/Math.log(2),Math.atan(d/t)/Math.log(2),j)},v.IMPOWER=function(e,t){if(J(t=U(t),ot(e),rt(e)))return a;let d=e.substring(e.length-1);d=d==="i"||d==="j"?d:"i";let j=Math.pow(an(e),t),S=ln(e);return ft(j*Math.cos(t*S),j*Math.sin(t*S),d)},v.IMPRODUCT=function(){let e=arguments[0];if(!arguments.length)return a;for(let t=1;t<arguments.length;t++){let d=ot(e),j=rt(e),S=ot(arguments[t]),V=rt(arguments[t]);if(J(d,j,S,V))return a;e=ft(d*S-j*V,d*V+j*S)}return e},v.IMREAL=ot,v.IMSEC=function(e){return e===!0||e===!1||J(ot(e),rt(e))?a:Lt("1",Kt(e))},v.IMSECH=function(e){return J(ot(e),rt(e))?a:Lt("1",Nn(e))},v.IMSIN=Jt,v.IMSINH=_n,v.IMSQRT=function(e){if(J(ot(e),rt(e)))return a;let t=e.substring(e.length-1);t=t==="i"||t==="j"?t:"i";let d=Math.sqrt(an(e)),j=ln(e);return ft(d*Math.cos(j/2),d*Math.sin(j/2),t)},v.IMSUB=function(e,t){let d=ot(e),j=rt(e),S=ot(t),V=rt(t);if(J(d,j,S,V))return a;let Z=e.substring(e.length-1),ae=t.substring(t.length-1),ve="i";return(Z==="j"||ae==="j")&&(ve="j"),ft(d-S,j-V,ve)},v.IMSUM=function(){if(!arguments.length)return a;let e=P(arguments),t=e[0];for(let d=1;d<e.length;d++){let j=ot(t),S=rt(t),V=ot(e[d]),Z=rt(e[d]);if(J(j,S,V,Z))return a;t=ft(j+V,S+Z)}return t},v.IMTAN=function(e){return e===!0||e===!1||J(ot(e),rt(e))?a:Lt(Jt(e),Kt(e))},v.INDEX=function(e,t,d){let j=ee(e,t,d);if(j)return j;if(!Array.isArray(e))return a;let S=e.length>0&&!Array.isArray(e[0]);return S&&!d?(d=t,t=1):(d=d||1,t=t||1),d<0||t<0?a:S&&t===1&&d<=e.length?e[d-1]:t<=e.length&&d<=e[t-1].length?e[t-1][d-1]:f},v.INFO=function(){throw new Error("INFO is not implemented")},v.INT=function(e){return(e=U(e))instanceof Error?e:Math.floor(e)},v.INTERCEPT=function(e,t){return J(e=Ee(e),t=Ee(t))?a:e.length!==t.length?m:H(0,e,t)},v.INTRATE=function(){throw new Error("INTRATE is not implemented")},v.IPMT=Tn,v.IRR=function(e,t){if(t=t||0,J(e=Ee(P(e)),t=U(t)))return a;let d=(Fe,Ke,tt)=>{let nt=tt+1,pt=Fe[0];for(let st=1;st<Fe.length;st++)pt+=Fe[st]/Math.pow(nt,(Ke[st]-Ke[0])/365);return pt},j=(Fe,Ke,tt)=>{let nt=tt+1,pt=0;for(let st=1;st<Fe.length;st++){let Et=(Ke[st]-Ke[0])/365;pt-=Et*Fe[st]/Math.pow(nt,Et+1)}return pt},S=[],V=!1,Z=!1;for(let Fe=0;Fe<e.length;Fe++)S[Fe]=Fe===0?0:S[Fe-1]+365,e[Fe]>0&&(V=!0),e[Fe]<0&&(Z=!0);if(!V||!Z)return g;let ae,ve,_e,He=t=t===void 0?.1:t,Ye=!0;do _e=d(e,S,He),ae=He-_e/j(e,S,He),ve=Math.abs(ae-He),He=ae,Ye=ve>1e-10&&Math.abs(_e)>1e-10;while(Ye);return He},v.ISBLANK=function(e){return e===null},v.ISERR=Vt,v.ISERROR=_t,v.ISEVEN=function(e){return!(1&Math.floor(Math.abs(e)))},v.ISFORMULA=function(){throw new Error("ISFORMULA is not implemented")},v.ISLOGICAL=Ut,v.ISNA=function(e){return e===m},v.ISNONTEXT=function(e){return typeof e!="string"},v.ISNUMBER=Mt,v.ISO=lt,v.ISODD=function(e){return!!(1&Math.floor(Math.abs(e)))},v.ISOWEEKNUM=En,v.ISPMT=function(e,t,d,j){return J(e=U(e),t=U(t),d=U(d),j=U(j))?a:j*e*(t/d-1)},v.ISREF=function(){throw new Error("ISREF is not implemented")},v.ISTEXT=Wt,v.KURT=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=b.mean(e),d=e.length,j=0;for(let S=0;S<d;S++)j+=Math.pow(e[S]-t,4);return j/=Math.pow(b.stdev(e,!0),4),d*(d+1)/((d-1)*(d-2)*(d-3))*j-3*(d-1)*(d-1)/((d-2)*(d-3))},v.LARGE=le,v.LCM=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;for(var t,d,j,S,V=1;(j=e.pop())!==void 0;){if(j===0)return 0;for(;j>1;){if(j%2){for(t=3,d=Math.floor(Math.sqrt(j));t<=d&&j%t;t+=2);S=t<=d?t:j}else S=2;for(j/=S,V*=S,t=e.length;t;e[--t]%S==0&&(e[t]/=S)==1&&e.splice(t,1));}}return V},v.LEFT=function(e,t){return ee(e,t)||(e=ze(e),(t=U(t=t===void 0?1:t))instanceof Error||typeof e!="string"?a:e.substring(0,t))},v.LEN=function(e){return arguments.length===0?w:e instanceof Error?e:Array.isArray(e)?a:ze(e).length},v.LINEST=he,v.LN=function(e){return(e=U(e))instanceof Error?e:e===0?g:Math.log(e)},v.LOG=function(e,t){return ee(e=U(e),t=U(t))||(e===0||t===0?g:Math.log(e)/Math.log(t))},v.LOG10=function(e){return(e=U(e))instanceof Error?e:e===0?g:Math.log(e)/Math.log(10)},v.LOGEST=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t)))||e.length!==t.length)return a;for(let j=0;j<e.length;j++)e[j]=Math.log(e[j]);let d=he(e,t);return d[0]=Math.round(1e6*Math.exp(d[0]))/1e6,d[1]=Math.round(1e6*Math.exp(d[1]))/1e6,d},v.LOGINV=Dr,v.LOGNORM=ue,v.LOGNORMDIST=Sr,v.LOGNORMINV=Or,v.LOOKUP=function(e,t,d){t=P(t),d=d?P(d):t;let j=typeof e=="number",S=m;for(let V=0;V<t.length;V++){if(t[V]===e)return d[V];if(j&&t[V]<=e||typeof t[V]=="string"&&t[V].localeCompare(e)<0)S=d[V];else if(j&&t[V]>e)return S}return S},v.LOWER=function(e){return arguments.length!==1?a:J(e=ze(e))?e:e.toLowerCase()},v.MATCH=function(e,t,d){if(!e||!t||(arguments.length===2&&(d=1),!((t=P(t))instanceof Array))||d!==-1&&d!==0&&d!==1)return m;let j,S;for(let V=0;V<t.length;V++)if(d===1){if(t[V]===e)return V+1;t[V]<e&&(S?t[V]>S&&(j=V+1,S=t[V]):(j=V+1,S=t[V]))}else if(d===0){if(typeof e=="string"&&typeof t[V]=="string"){let Z=e.toLowerCase().replace(/\?/g,".").replace(/\*/g,".*").replace(/~/g,"\\");if(new RegExp("^"+Z+"$").test(t[V].toLowerCase()))return V+1}else if(t[V]===e)return V+1}else if(d===-1){if(t[V]===e)return V+1;t[V]>e&&(S?t[V]<S&&(j=V+1,S=t[V]):(j=V+1,S=t[V]))}return j||m},v.MAX=xe,v.MAXA=function(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=B(e);return d=d.map((j=>j??0)),d.length===0?0:Math.max.apply(Math,d)},v.MDURATION=function(){throw new Error("MDURATION is not implemented")},v.MEDIAN=Se,v.MID=function(e,t,d){if(t==null)return a;if(J(t=U(t),d=U(d))||typeof e!="string")return d;let j=t-1,S=j+d;return e.substring(j,S)},v.MIN=De,v.MINA=function(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=B(e);return d=d.map((j=>j??0)),d.length===0?0:Math.min.apply(Math,d)},v.MINUTE=function(e){return(e=Le(e))instanceof Error?e:e.getMinutes()},v.MIRR=function(e,t,d){if(J(e=Ee(P(e)),t=U(t),d=U(d)))return a;let j=e.length,S=[],V=[];for(let ve=0;ve<j;ve++)e[ve]<0?S.push(e[ve]):V.push(e[ve]);let Z=-fn(d,V)*Math.pow(1+d,j-1),ae=fn(t,S)*(1+t);return Math.pow(Z/ae,1/(j-1))-1},v.MMULT=function(e,t){return!Array.isArray(e)||!Array.isArray(t)||e.some((d=>!d.length))||t.some((d=>!d.length))||oe(e).some((d=>typeof d!="number"))||oe(t).some((d=>typeof d!="number"))||e[0].length!==t.length?a:Array(e.length).fill(0).map((()=>Array(t[0].length).fill(0))).map(((d,j)=>d.map(((S,V)=>e[j].reduce(((Z,ae,ve)=>Z+ae*t[ve][V]),0)))))},v.MOD=function(e,t){let d=ee(e=U(e),t=U(t));if(d)return d;if(t===0)return l;let j=Math.abs(e%t);return j=e<0?t-j:j,t>0?j:-j},v.MODE=Oe,v.MODEMULT=Br,v.MODESNGL=Rr,v.MONTH=function(e){return(e=Le(e))instanceof Error?e:e.getMonth()+1},v.MROUND=function(e,t){return ee(e=U(e),t=U(t))||(e*t==0?0:e*t<0?g:Math.round(e/t)*t)},v.MULTINOMIAL=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=0,d=1;for(let j=0;j<e.length;j++)t+=e[j],d*=qe(e[j]);return qe(t)/d},v.MUNIT=function(e){return arguments.length>1?m:!(e=parseInt(e))||e<=0?a:Array(e).fill(0).map((()=>Array(e).fill(0))).map(((t,d)=>(t[d]=1,t)))},v.N=function(e){return Mt(e)?e:e instanceof Date?e.getTime():e===!0?1:e===!1?0:_t(e)?e:0},v.NA=function(){return m},v.NEGBINOM=Xe,v.NEGBINOMDIST=Hr,v.NETWORKDAYS=Gt,v.NETWORKDAYSINTL=zr,v.NOMINAL=function(e,t){return J(e=U(e),t=U(t))?a:e<=0||t<1?g:(t=parseInt(t,10),(Math.pow(e+1,1/t)-1)*t)},v.NORM=We,v.NORMDIST=Fr,v.NORMINV=Pr,v.NORMSDIST=Vr,v.NORMSINV=Ur,v.NOT=function(e){return typeof e=="string"?a:e instanceof Error?e:!e},v.NOW=function(){return new Date},v.NPER=function(e,t,d,j,S){if(S=S===void 0?0:S,j=j===void 0?0:j,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S)))return a;if(e===0)return-(d+j)/t;{let V=t*(1+e*S)-j*e,Z=d*e+t*(1+e*S);return Math.log(V/Z)/Math.log(1+e)}},v.NPV=fn,v.NUMBERVALUE=function(e,t,d){return typeof(e=Me(e)?e:"")=="number"?e:typeof e!="string"?m:(t=t===void 0?".":t,d=d===void 0?",":d,Number(e.replace(t,".").replace(d,"")))},v.OCT2BIN=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1)!=="7"),j=d?parseInt(e,8)-1073741824:parseInt(e,8);if(j<-512||j>511)return g;if(d)return"1"+ht("0",9-(512+j).toString(2).length)+(512+j).toString(2);let S=j.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?ht("0",t-S.length)+S:g},v.OCT2DEC=function(e){if(!/^[0-7]{1,10}$/.test(e))return g;let t=parseInt(e,8);return t>=536870912?t-1073741824:t},v.OCT2HEX=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=parseInt(e,8);if(d>=536870912)return"ff"+(d+3221225472).toString(16);let j=d.toString(16);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?ht("0",t-j.length)+j:g},v.ODD=function(e){if((e=U(e))instanceof Error)return e;let t=Math.ceil(Math.abs(e));return t=1&t?t:t+1,e>=0?t:-t},v.ODDFPRICE=function(){throw new Error("ODDFPRICE is not implemented")},v.ODDFYIELD=function(){throw new Error("ODDFYIELD is not implemented")},v.ODDLPRICE=function(){throw new Error("ODDLPRICE is not implemented")},v.ODDLYIELD=function(){throw new Error("ODDLYIELD is not implemented")},v.OR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!1),e[d]&&(t=!0))}return t},v.PDURATION=function(e,t,d){return J(e=U(e),t=U(t),d=U(d))?a:e<=0?g:(Math.log(d)-Math.log(t))/Math.log(1+e)},v.PEARSON=be,v.PERCENTILE=de,v.PERCENTILEEXC=Wr,v.PERCENTILEINC=Yr,v.PERCENTRANK=je,v.PERCENTRANKEXC=qr,v.PERCENTRANKINC=Gr,v.PERMUT=function(e,t){return J(e=U(e),t=U(t))?a:qe(e)/qe(e-t)},v.PERMUTATIONA=function(e,t){return J(e=U(e),t=U(t))?a:Math.pow(e,t)},v.PHI=function(e){return(e=U(e))instanceof Error?a:Math.exp(-.5*e*e)/2.5066282746310002},v.PI=function(){return Math.PI},v.PMT=Rt,v.POISSON=W,v.POISSONDIST=Zr,v.POWER=dt,v.PPMT=function(e,t,d,j,S,V){return S=S||0,V=V||0,J(e=U(e),d=U(d),j=U(j),S=U(S),V=U(V))?a:Rt(e,d,j,S,V)-Tn(e,t,d,j,S,V)},v.PRICE=function(){throw new Error("PRICE is not implemented")},v.PRICEDISC=function(e,t,d,j,S){if(J(e=Le(e),t=Le(t),d=U(d),j=U(j),S=(S=U(S))||0))return a;if(d<=0||j<=0)return g;if(e>=t)return a;let V,Z;switch(S){case 0:V=360,Z=Ct(e,t,!1);break;case 1:case 3:V=365,Z=Bt(e,t,"D");break;case 2:V=360,Z=Bt(e,t,"D");break;case 4:V=360,Z=Ct(e,t,!0);break;default:return g}return j-d*j*Z/V},v.PRICEMAT=function(){throw new Error("PRICEMAT is not implemented")},v.PROB=function(e,t,d,j){if(d===void 0)return 0;if(j=j===void 0?d:j,J(e=Ee(P(e)),t=Ee(P(t)),d=U(d),j=U(j)))return a;if(d===j)return e.indexOf(d)>=0?t[e.indexOf(d)]:0;let S=e.sort(((ae,ve)=>ae-ve)),V=S.length,Z=0;for(let ae=0;ae<V;ae++)S[ae]>=d&&S[ae]<=j&&(Z+=t[e.indexOf(S[ae])]);return Z},v.PRODUCT=xt,v.PRONETIC=function(){throw new Error("PRONETIC is not implemented")},v.PROPER=function(e){return J(e)?e:isNaN(e)&&typeof e=="number"?a:(e=ze(e)).replace(/\w\S*/g,(t=>t.charAt(0).toUpperCase()+t.substr(1).toLowerCase()))},v.PV=function(e,t,d,j,S){return j=j||0,S=S||0,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S))?a:e===0?-d*t-j:((1-Math.pow(1+e,t))/e*d*(1+e*S)-j)/Math.pow(1+e,t)},v.QUARTILE=K,v.QUARTILEEXC=Xr,v.QUARTILEINC=Kr,v.QUOTIENT=function(e,t){return ee(e=U(e),t=U(t))||parseInt(e/t,10)},v.RADIANS=function(e){return(e=U(e))instanceof Error?e:e*Math.PI/180},v.RAND=function(){return Math.random()},v.RANDBETWEEN=function(e,t){return ee(e=U(e),t=U(t))||e+Math.ceil((t-e+1)*Math.random())-1},v.RANK=N,v.RANKAVG=Jr,v.RANKEQ=Qr,v.RATE=function(e,t,d,j,S,V){if(V=V===void 0?.01:V,j=j===void 0?0:j,S=S===void 0?0:S,J(e=U(e),t=U(t),d=U(d),j=U(j),S=U(S),V=U(V)))return a;let Z=1e-10,ae=V;S=S?1:0;for(let ve=0;ve<20;ve++){if(ae<=-1)return g;let _e,He,Ye;if(Math.abs(ae)<Z?_e=d*(1+e*ae)+t*(1+ae*S)*e+j:(He=Math.pow(1+ae,e),_e=d*He+t*(1/ae+S)*(He-1)+j),Math.abs(_e)<Z)return ae;if(Math.abs(ae)<Z)Ye=d*e+t*S*e;else{He=Math.pow(1+ae,e);let Fe=e*Math.pow(1+ae,e-1);Ye=d*Fe+t*(1/ae+S)*Fe+t*(-1/(ae*ae))*(He-1)}ae-=_e/Ye}return ae},v.RECEIVED=function(){throw new Error("RECEIVED is not implemented")},v.REPLACE=function(e,t,d,j){return J(t=U(t),d=U(d))||typeof e!="string"||typeof j!="string"?a:e.substr(0,t-1)+j+e.substr(t-1+d)},v.REPT=ht,v.RIGHT=function(e,t){return ee(e,t)||(e=ze(e),(t=U(t=t===void 0?1:t))instanceof Error?t:e.substring(e.length-t))},v.ROMAN=function(e){if((e=U(e))instanceof Error)return e;let t=String(e).split(""),d=["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM","","X","XX","XXX","XL","L","LX","LXX","LXXX","XC","","I","II","III","IV","V","VI","VII","VIII","IX"],j="",S=3;for(;S--;)j=(d[+t.pop()+10*S]||"")+j;return new Array(+t.join("")+1).join("M")+j},v.ROUND=mt,v.ROUNDDOWN=function(e,t){return ee(e=U(e),t=U(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROUNDUP=function(e,t){return ee(e=U(e),t=U(t))||(e>0?1:-1)*Math.ceil(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROW=function(e,t){return arguments.length!==2?m:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?b.row(e,t):void 0:a},v.ROWS=function(e){return arguments.length!==1?m:e instanceof Array?e.length===0?0:b.rows(e):a},v.RRI=function(e,t,d){return J(e=U(e),t=U(t),d=U(d))?a:e===0||t===0?g:Math.pow(d/t,1/e)-1},v.RSQ=function(e,t){return J(e=Ee(P(e)),t=Ee(P(t)))?a:Math.pow(be(e,t),2)},v.SEARCH=function(e,t,d){let j;return typeof e!="string"||typeof t!="string"?a:(d=d===void 0?0:d,j=t.toLowerCase().indexOf(e.toLowerCase(),d-1)+1,j===0?a:j)},v.SEC=function(e){return(e=U(e))instanceof Error?e:1/Math.cos(e)},v.SECH=function(e){return(e=U(e))instanceof Error?e:2/(Math.exp(e)+Math.exp(-e))},v.SECOND=function(e){return(e=Le(e))instanceof Error?e:e.getSeconds()},v.SERIESSUM=function(e,t,d,j){if(J(e=U(e),t=U(t),d=U(d),j=Ee(j)))return a;let S=j[0]*Math.pow(e,t);for(let V=1;V<j.length;V++)S+=j[V]*Math.pow(e,t+V*d);return S},v.SHEET=function(){throw new Error("SHEET is not implemented")},v.SHEETS=function(){throw new Error("SHEETS is not implemented")},v.SIGN=function(e){return(e=U(e))instanceof Error?e:e<0?-1:e===0?0:1},v.SIN=function(e){return(e=U(e))instanceof Error?e:Math.sin(e)},v.SINH=function(e){return(e=U(e))instanceof Error?e:(Math.exp(e)-Math.exp(-e))/2},v.SKEW=O,v.SKEWP=$r,v.SLN=function(e,t,d){return J(e=U(e),t=U(t),d=U(d))?a:d===0?g:(e-t)/d},v.SLOPE=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=b.mean(t),j=b.mean(e),S=t.length,V=0,Z=0;for(let ae=0;ae<S;ae++)V+=(t[ae]-d)*(e[ae]-j),Z+=Math.pow(t[ae]-d,2);return V/Z},v.SMALL=G,v.SORT=function(e,t=1,d=1,j=!1){if(!e||!Array.isArray(e))return m;if(e.length===0)return 0;if(!(t=U(t))||t<1||(d=U(d))!==1&&d!==-1)return a;if(typeof(j=me(j))!="boolean")return u;let S=ae=>ae.sort(((ve,_e)=>(ve=ze(ve[t-1]),_e=ze(_e[t-1]),d===1?ve<_e?-1*d:d:ve>_e?d:-1*d))),V=Y(e),Z=j?ge(V):V;return t>=1&&t<=Z[0].length?j?ge(S(Z)):S(Z):a},v.SQRT=function(e){return(e=U(e))instanceof Error?e:e<0?g:Math.sqrt(e)},v.SQRTPI=function(e){return(e=U(e))instanceof Error?e:Math.sqrt(e*Math.PI)},v.STANDARDIZE=function(e,t,d){return J(e=U(e),t=U(t),d=U(d))?a:(e-t)/d},v.STDEV=pe,v.STDEVA=function(){let e=Ce.apply(this,arguments);return Math.sqrt(e)},v.STDEVP=eo,v.STDEVPA=function(){let e=Ne.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},v.STDEVS=to,v.STEYX=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=b.mean(t),j=b.mean(e),S=t.length,V=0,Z=0,ae=0;for(let ve=0;ve<S;ve++)V+=Math.pow(e[ve]-j,2),Z+=(t[ve]-d)*(e[ve]-j),ae+=Math.pow(t[ve]-d,2);return Math.sqrt((V-Z*Z/ae)/(S-2))},v.SUBSTITUTE=function(e,t,d,j){if(arguments.length<3)return m;if(e&&t){if(j===void 0)return e.split(t).join(d);{if(j=Math.floor(Number(j)),Number.isNaN(j)||j<=0)return a;let S=0,V=0;for(;S>-1&&e.indexOf(t,S)>-1;)if(S=e.indexOf(t,S+1),V++,S>-1&&V===j)return e.substring(0,S)+d+e.substring(S+t.length);return e}}return e},v.SUBTOTAL=function(e,t){if((e=U(e))instanceof Error)return e;switch(e){case 1:case 101:return jt(t);case 2:case 102:return D(t);case 3:case 103:return h(t);case 4:case 104:return xe(t);case 5:case 105:return De(t);case 6:case 106:return xt(t);case 7:case 107:return pe.S(t);case 8:case 108:return pe.P(t);case 9:case 109:return bt(t);case 10:case 110:return X.S(t);case 11:case 111:return X.P(t)}},v.SUM=bt,v.SUMIF=function(e,t,d){if(e=P(e),d=d?P(d):e,e instanceof Error)return e;if(t==null||t instanceof Error)return 0;let j=0,S=t==="*",V=S?null:ct(t+"");for(let Z=0;Z<e.length;Z++){let ae=e[Z],ve=d[Z];if(S)j+=ae;else{let _e=[et(ae,Ze)].concat(V);j+=at(_e)?ve:0}}return j},v.SUMIFS=function(){let e=L(arguments),t=Ee(P(e.shift()));if(t instanceof Error)return t;let d=e,j=d.length/2;for(let V=0;V<j;V++)d[2*V]=P(d[2*V]);let S=0;for(let V=0;V<t.length;V++){let Z=!1;for(let ae=0;ae<j;ae++){let ve=d[2*ae][V],_e=d[2*ae+1],He=!1;if(_e===void 0||_e==="*")He=!0;else{let Ye=ct(_e+""),Fe=[et(ve,Ze)].concat(Ye);He=at(Fe)}if(!He){Z=!1;break}Z=!0}Z&&(S+=t[V])}return S},v.SUMPRODUCT=function(){if(!arguments||arguments.length===0)return a;let e=arguments.length+1,t,d,j,S,V=0;for(let Z=0;Z<arguments[0].length;Z++)if(arguments[0][Z]instanceof Array)for(let ae=0;ae<arguments[0][Z].length;ae++){for(t=1,d=1;d<e;d++){let ve=arguments[d-1][Z][ae];if(ve instanceof Error)return ve;if(S=U(ve),S instanceof Error)return S;t*=S}V+=t}else{for(t=1,d=1;d<e;d++){let ae=arguments[d-1][Z];if(ae instanceof Error)return ae;if(j=U(ae),j instanceof Error)return j;t*=j}V+=t}return V},v.SUMSQ=function(){let e=Ee(P(arguments));if(e instanceof Error)return e;let t=0,d=e.length;for(let j=0;j<d;j++)t+=Mt(e[j])?e[j]*e[j]:0;return t},v.SUMX2MY2=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=0;for(let j=0;j<e.length;j++)d+=e[j]*e[j]-t[j]*t[j];return d},v.SUMX2PY2=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=0;e=Ee(P(e)),t=Ee(P(t));for(let j=0;j<e.length;j++)d+=e[j]*e[j]+t[j]*t[j];return d},v.SUMXMY2=function(e,t){if(J(e=Ee(P(e)),t=Ee(P(t))))return a;let d=0;e=P(e),t=P(t);for(let j=0;j<e.length;j++)d+=Math.pow(e[j]-t[j],2);return d},v.SWITCH=function(){let e;if(arguments.length>0){let t=arguments[0],d=arguments.length-1,j=Math.floor(d/2),S=!1,V=d%2!=0,Z=d%2==0?null:arguments[arguments.length-1];if(j){for(let ae=0;ae<j;ae++)if(t===arguments[2*ae+1]){e=arguments[2*ae+2],S=!0;break}}S||(e=V?Z:m)}else e=a;return e},v.SYD=function(e,t,d,j){return J(e=U(e),t=U(t),d=U(d),j=U(j))?a:d===0||j<1||j>d?g:(e-t)*(d-(j=parseInt(j,10))+1)*2/(d*(d+1))},v.T=function(e){return e instanceof Error||typeof e=="string"?e:""},v.TAN=function(e){return(e=U(e))instanceof Error?e:Math.tan(e)},v.TANH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.TBILLEQ=function(e,t,d){return J(e=Le(e),t=Le(t),d=U(d))?a:d<=0||e>t||t-e>31536e6?g:365*d/(360-d*Ct(e,t,!1))},v.TBILLPRICE=function(e,t,d){return J(e=Le(e),t=Le(t),d=U(d))?a:d<=0||e>t||t-e>31536e6?g:100*(1-d*Ct(e,t,!1)/360)},v.TBILLYIELD=function(e,t,d){return J(e=Le(e),t=Le(t),d=U(d))?a:d<=0||e>t||t-e>31536e6?g:360*(100-d)/(d*Ct(e,t,!1))},v.TDIST=no,v.TDISTRT=ro,v.TEXT=function(e,t){if(e===void 0||e instanceof Error||t instanceof Error)return m;if(t==null)return"";if(typeof t=="number")return String(t);if(typeof t!="string")return a;let d=t.startsWith("$")?"$":"",j=t.endsWith("%");return j&&(e*=100),e=(e=In(e,(t=t.replace(/%/g,"").replace(/\$/g,"")).split(".")[1].match(/0/g).length,!t.includes(","))).startsWith("-")?"-"+d+(e=e.replace("-","")):d+e,j&&(e+="%"),e},v.TEXTJOIN=function(e,t,...d){if(typeof t!="boolean"&&(t=me(t)),arguments.length<3)return m;e=e??"";let j=P(d),S=t?j.filter((V=>V)):j;if(Array.isArray(e)){e=P(e);let V=S.map((ae=>[ae])),Z=0;for(let ae=0;ae<V.length-1;ae++)V[ae].push(e[Z]),Z++,Z===e.length&&(Z=0);return S=P(V),S.join("")}return S.join(e)},v.TIME=function(e,t,d){return J(e=U(e),t=U(t),d=U(d))?a:e<0||t<0||d<0?g:(3600*e+60*t+d)/86400},v.TIMEVALUE=function(e){return(e=Le(e))instanceof Error?e:(3600*e.getHours()+60*e.getMinutes()+e.getSeconds())/86400},v.TINV=oo,v.TODAY=function(){return qt(new Date)},v.TRANSPOSE=function(e){return e?ge(Y(e)):m},v.TREND=function(e,t,d){if(J(e=Ee(P(e)),t=Ee(P(t)),d=Ee(P(d))))return a;let j=he(e,t),S=j[0],V=j[1],Z=[];return d.forEach((ae=>{Z.push(S*ae+V)})),Z},v.TRIM=function(e){return(e=ze(e))instanceof Error?e:e.replace(/\s+/g," ").trim()},v.TRIMMEAN=function(e,t){if(J(e=Ee(P(e)),t=U(t)))return a;let d=Pe(e.length*t,2)/2;return b.mean((S=(S=d)||1,(j=re(e.sort(((V,Z)=>V-Z)),d))&&typeof j.slice=="function"?j.slice(0,j.length-S):j));var j,S},v.TRUE=function(){return!0},v.TRUNC=function(e,t){return ee(e=U(e),t=U(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.TTEST=io,v.TYPE=function(e){return Mt(e)?1:Wt(e)?2:Ut(e)?4:_t(e)?16:Array.isArray(e)?64:void 0},v.UNICHAR=rr,v.UNICODE=or,v.UNIQUE=Dt,v.UPPER=function(e){return(e=ze(e))instanceof Error?e:e.toUpperCase()},v.VALUE=function(e){let t=ee(e);if(t)return t;if(typeof e=="number")return e;if(Me(e)||(e=""),typeof e!="string")return a;let d=/(%)$/.test(e)||/^(%)/.test(e);if((e=(e=(e=e.replace(/^[^0-9-]{0,3}/,"")).replace(/[^0-9]{0,3}$/,"")).replace(/[ ,]/g,""))==="")return 0;let j=Number(e);return isNaN(j)?a:(j=j||0,d&&(j*=.01),j)},v.VAR=X,v.VARA=Ce,v.VARP=so,v.VARPA=Ne,v.VARS=ao,v.VDB=function(){throw new Error("VDB is not implemented")},v.VLOOKUP=St,v.WEEKDAY=function(e,t){if((e=Le(e))instanceof Error)return e;t===void 0&&(t=1);let d=e.getDay();return tr[t][d]},v.WEEKNUM=function(e,t){if((e=Le(e))instanceof Error)return e;if(t===void 0&&(t=1),t===21)return En(e);let d=Qe[t],j=new Date(e.getFullYear(),0,1),S=j.getDay()<d?1:0;return j-=24*Math.abs(j.getDay()-d)*60*60*1e3,Math.floor((e-j)/864e5/7+1)+S},v.WEIBULL=Q,v.WEIBULLDIST=lo,v.WORKDAY=Zt,v.WORKDAYINTL=co,v.XIRR=function(e,t,d){if(J(e=Ee(P(e)),t=Ge(P(t)),d=U(d)))return a;let j=(Fe,Ke,tt)=>{let nt=tt+1,pt=Fe[0];for(let st=1;st<Fe.length;st++)pt+=Fe[st]/Math.pow(nt,At(Ke[st],Ke[0])/365);return pt},S=(Fe,Ke,tt)=>{let nt=tt+1,pt=0;for(let st=1;st<Fe.length;st++){let Et=At(Ke[st],Ke[0])/365;pt-=Et*Fe[st]/Math.pow(nt,Et+1)}return pt},V=!1,Z=!1;for(let Fe=0;Fe<e.length;Fe++)e[Fe]>0&&(V=!0),e[Fe]<0&&(Z=!0);if(!V||!Z)return g;let ae,ve,_e,He=d=d||.1,Ye=!0;do _e=j(e,t,He),ae=He-_e/S(e,t,He),ve=Math.abs(ae-He),He=ae,Ye=ve>1e-10&&Math.abs(_e)>1e-10;while(Ye);return He},v.XNPV=function(e,t,d){if(J(e=U(e),t=Ee(P(t)),d=Ge(P(d))))return a;let j=0;for(let S=0;S<t.length;S++)j+=t[S]/Math.pow(1+e,At(d[S],d[0])/365);return j},v.XOR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=0),e[d]&&t++)}return t===a?t:!!(1&Math.floor(Math.abs(t)))},v.YEAR=function(e){return(e=Le(e))instanceof Error?e:e.getFullYear()},v.YEARFRAC=nn,v.YIELD=function(){throw new Error("YIELD is not implemented")},v.YIELDDISC=function(){throw new Error("YIELDDISC is not implemented")},v.YIELDMAT=function(){throw new Error("YIELDMAT is not implemented")},v.Z=ce,v.ZTEST=uo,v.utils=fo}},r={};function c(_){var v=r[_];if(v!==void 0)return v.exports;var o=r[_]={exports:{}};return p[_].call(o.exports,o,o.exports,c),o.exports}c.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})();var E=c(960);n=E})(),n}))});var Fn=hn((exports,module)=>{!jSuites&&typeof pn=="function"&&(jSuites=Hn());var jSuites;!formula&&typeof pn=="function"&&(formula=zn());var formula;(function(n,p){typeof exports=="object"&&typeof module<"u"?module.exports=p():typeof define=="function"&&define.amd?define(p):n.jspreadsheet=p()})(exports,(function(){var jspreadsheet;return(function(){"use strict";var __webpack_modules__={805:function(n,p){let r=function(_){let v=this,o=[];for(let b=0;b<_.length;b++){let A=_[b].x,T=_[b].y,l=v.options.columns[A].name?v.options.columns[A].name:A;o[T]||(o[T]={row:T,data:{}}),o[T].data[l]=_[b].value}return o.filter((function(b){return b!=null}))},c=function(_,v){let o=this,b=E.call(o.parent,"onbeforesave",o.parent,o,v);if(b)v=b;else if(b===!1)return!1;jSuites.ajax({url:_,method:"POST",dataType:"json",data:{data:JSON.stringify(v)},success:function(A){E.call(o,"onsave",o.parent,o,v)}})},E=function(_){let v=this,o=null,b=v.parent?v.parent:v;if(!b.ignoreEvents&&(typeof b.config.onevent=="function"&&(o=b.config.onevent.apply(this,arguments)),typeof b.config[_]=="function"&&(o=b.config[_].apply(this,Array.prototype.slice.call(arguments,1))),typeof b.plugins=="object")){let A=Object.keys(b.plugins);for(let T=0;T<A.length;T++){let l=A[T],a=b.plugins[l];typeof a.onevent=="function"&&(o=a.onevent.apply(this,arguments))}}if(_=="onafterchanges"){let A=arguments;if(typeof b.plugins=="object"&&Object.entries(b.plugins).forEach((function([,T]){typeof T.persistence=="function"&&T.persistence(v,"setValue",{data:A[2]})})),v.options.persistence){let T=v.options.persistence==1?v.options.url:v.options.persistence,l=r.call(v,arguments[2]);c.call(v,T,l)}}return o};p.A=E},829:function(n,p,r){r.d(p,{F8:function(){return v},N$:function(){return _},dr:function(){return o}});var c=r(530),E=r(657);let _=function(b){let A=this;if(A.options.filters){b=parseInt(b),A.resetSelection();let T=[];if(A.options.columns[b].type=="checkbox")T.push({id:"true",name:"True"}),T.push({id:"false",name:"False"});else{let f=[],u=!1;for(let m=0;m<A.options.data.length;m++){let w=A.options.data[m][b],C=A.records[m][b].element.innerHTML;w&&C?f[w]=C:u=!0}let g=Object.keys(f);T=[];for(let m=0;m<g.length;m++)T.push({id:g[m],name:f[g[m]]});u&&T.push({value:"",id:"",name:"(Blanks)"})}let l=document.createElement("div");A.filter.children[b+1].innerHTML="",A.filter.children[b+1].appendChild(l),A.filter.children[b+1].style.paddingLeft="0px",A.filter.children[b+1].style.paddingRight="0px",A.filter.children[b+1].style.overflow="initial";let a={data:T,multiple:!0,autocomplete:!0,opened:!0,value:A.filters[b]!==void 0?A.filters[b]:null,width:"100%",position:A.options.tableOverflow==1||A.parent.config.fullscreen==1,onclose:function(f){o.call(A),A.filters[b]=f.dropdown.getValue(!0),A.filter.children[b+1].innerHTML=f.dropdown.getText(),A.filter.children[b+1].style.paddingLeft="",A.filter.children[b+1].style.paddingRight="",A.filter.children[b+1].style.overflow="",v.call(A,b),E.G9.call(A)}};jSuites.dropdown(l,a)}else console.log("Jspreadsheet: filters not enabled.")},v=function(b){let A=this;if(!b)for(let a=0;a<A.filter.children.length;a++)A.filters[a]&&(b=a);let T=function(a,f,u){for(let g=0;g<a.length;g++){let m=""+A.options.data[u][f],w=""+A.records[u][f].element.innerHTML;if(a[g]==m||a[g]==w)return!0}return!1},l=A.filters[b];A.results=[];for(let a=0;a<A.options.data.length;a++)T(l,b,a)&&A.results.push(a);A.results.length||(A.results=null),c.hG.call(A)},o=function(){let b=this;if(b.options.filters)for(let A=0;A<b.filter.children.length;A++)b.filter.children[A].innerHTML="&nbsp;",b.filters[A]=null;b.results=null,c.hG.call(b)}},160:function(n,p,r){r.d(p,{e:function(){return E}});var c=r(530);let E=function(_){let v=this;if(_&&(v.options.footers=_),v.options.footers){v.tfoot||(v.tfoot=document.createElement("tfoot"),v.table.appendChild(v.tfoot));for(let o=0;o<v.options.footers.length;o++){let b;if(v.tfoot.children[o])b=v.tfoot.children[o];else{b=document.createElement("tr");let A=document.createElement("td");b.appendChild(A),v.tfoot.appendChild(b)}for(let A=0;A<v.headers.length;A++){let T;if(v.options.footers[o][A]||(v.options.footers[o][A]=""),v.tfoot.children[o].children[A+1])T=v.tfoot.children[o].children[A+1];else{T=document.createElement("td"),b.appendChild(T);let l=v.options.columns[A].align||v.options.defaultColAlign||"center";T.style.textAlign=l}T.textContent=c.$x.call(v,+v.records.length+A,o,v.options.footers[o][A]),T.style.display=v.cols[A].colElement.style.display}}}}},296:function(n,p,r){r.d(p,{w:function(){return c}});let c=function(){let E=this,_=0;if(E.options.freezeColumns>0)for(let v=0;v<E.options.freezeColumns;v++){let o;o=E.options.columns&&E.options.columns[v]&&E.options.columns[v].width!==void 0?parseInt(E.options.columns[v].width):E.options.defaultColWidth!==void 0?parseInt(E.options.defaultColWidth):100,_+=o}return _}},978:function(n,p,r){r.r(p),r.d(p,{createFromTable:function(){return l},getCaretIndex:function(){return E},getCellNameFromCoords:function(){return o},getColumnName:function(){return v},getCoordsFromCellName:function(){return b},getCoordsFromRange:function(){return A},invert:function(){return _},parseCSV:function(){return T}});var c=r(689);let E=function(a){let f;f=this.config.root?this.config.root:window;let u=0,g=f.getSelection();if(g&&g.rangeCount!==0){let m=g.getRangeAt(0),w=m.cloneRange();w.selectNodeContents(a),w.setEnd(m.endContainer,m.endOffset),u=w.toString().length}return u},_=function(a){let f=[],u=Object.keys(a);for(let g=0;g<u.length;g++)f[a[u[g]]]=u[g];return f},v=function(a){let f,u=a+1,g="";for(;u>0;)f=(u-1)%26,g=String.fromCharCode(65+f).toString()+g,u=parseInt((u-f)/26);return g},o=function(a,f){return v(parseInt(a))+(parseInt(f)+1)},b=function(a){let f=/^[a-zA-Z]+/.exec(a);if(f){let u=0;for(let m=0;m<f[0].length;m++)u+=parseInt(f[0].charCodeAt(m)-64)*Math.pow(26,f[0].length-1-m);u--,u<0&&(u=0);let g=parseInt(/[0-9]+$/.exec(a))||null;return g>0&&g--,[u,g]}},A=function(a){let[f,u]=a.split(":");return[...b(f),...b(u)]},T=function(a,f){f=f||",",a=a.replace(/\r?\n$|\r$|\n$/g,"");let u=[],g=!1,m=0,w=0,C=0;for(let I=0;I<a.length;I++){let L=a[I],k=a[I+1];u[w]=u[w]||[],u[w][C]=u[w][C]||"",L=='"'&&g&&k=='"'?(u[w][C]+=L,++I):L!='"'?L!=f||g?L!="\r"||k!=`
`||g?L==`
`&&!g||L=="\r"&&!g?(++w,m=Math.max(m,C),C=0):u[w][C]+=L:(++w,m=Math.max(m,C),C=0,++I):++C:g=!g}return u.forEach(((I,L)=>{for(let k=I.length;k<=m;k++)I.push("")})),u},l=function(a,f){if(a.tagName=="TABLE"){f||(f={}),f.columns=[],f.data=[];let u=a.querySelectorAll("colgroup > col");if(u.length)for(let P=0;P<u.length;P++){let oe=u[P].style.width;oe||(oe=u[P].getAttribute("width")),oe&&(f.columns[P]||(f.columns[P]={}),f.columns[P].width=oe)}let g=function(P,oe){let fe=P.getBoundingClientRect(),re=fe.width>50?fe.width:50;f.columns[oe]||(f.columns[oe]={}),P.getAttribute("data-celltype")?f.columns[oe].type=P.getAttribute("data-celltype"):f.columns[oe].type="text",f.columns[oe].width=re+"px",f.columns[oe].title=P.innerHTML,P.style.textAlign&&(f.columns[oe].align=P.style.textAlign),(fe=P.getAttribute("name"))&&(f.columns[oe].name=fe),(fe=P.getAttribute("id"))&&(f.columns[oe].id=fe),(fe=P.getAttribute("data-mask"))&&(f.columns[oe].mask=fe)},m=[],w=a.querySelectorAll(":scope > thead > tr");if(w.length){for(let P=0;P<w.length-1;P++){let oe=[];for(let fe=0;fe<w[P].children.length;fe++){let re={title:w[P].children[fe].textContent,colspan:w[P].children[fe].getAttribute("colspan")||1};oe.push(re)}m.push(oe)}w=w[w.length-1].children;for(let P=0;P<w.length;P++)g(w[P],P)}let C=0,I={},L={},k={},B={},Y=a.querySelectorAll(":scope > tr, :scope > tbody > tr");for(let P=0;P<Y.length;P++)if(f.data[C]=[],f.parseTableFirstRowAsHeader!=1||w.length||P!=0){for(let oe=0;oe<Y[P].children.length;oe++){let fe=Y[P].children[oe].getAttribute("data-formula");fe?fe.substr(0,1)!="="&&(fe="="+fe):fe=Y[P].children[oe].innerHTML,f.data[C].push(fe);let re=(0,c.t3)([oe,P]),ge=Y[P].children[oe].getAttribute("class");ge&&(B[re]=ge);let ie=parseInt(Y[P].children[oe].getAttribute("colspan"))||0,ee=parseInt(Y[P].children[oe].getAttribute("rowspan"))||0;(ie||ee)&&(I[re]=[ie||1,ee||1]),Y[P].children[oe].style&&Y[P].children[oe].style.display=="none"&&(Y[P].children[oe].style.display="");let J=Y[P].children[oe].getAttribute("style");J&&(k[re]=J),Y[P].children[oe].classList.contains("styleBold")&&(k[re]?k[re]+="; font-weight:bold;":k[re]="font-weight:bold;")}Y[P].style&&Y[P].style.height&&(L[P]={height:Y[P].style.height}),C++}else for(let oe=0;oe<Y[P].children.length;oe++)g(Y[P].children[oe],oe);if(Object.keys(m).length>0&&(f.nestedHeaders=m),Object.keys(k).length>0&&(f.style=k),Object.keys(I).length>0&&(f.mergeCells=I),Object.keys(L).length>0&&(f.rows=L),Object.keys(B).length>0&&(f.classes=B),Y=a.querySelectorAll("tfoot tr"),Y.length){let P=[];for(let oe=0;oe<Y.length;oe++){let fe=[];for(let re=0;re<Y[oe].children.length;re++)fe.push(Y[oe].children[re].textContent);P.push(fe)}Object.keys(P).length>0&&(f.footers=P)}if(f.parseTableAutoCellType==1){let P=[];for(let oe=0;oe<f.columns.length;oe++){let fe=!0,re=!0;P[oe]=[];for(let ie=0;ie<f.data.length;ie++){let ee=f.data[ie][oe];P[oe][ee]||(P[oe][ee]=0),P[oe][ee]++,ee.length>25&&(fe=!1),ee.length==10&&ee.substr(4,1)=="-"&&ee.substr(7,1)=="-"||(re=!1)}let ge=Object.keys(P[oe]).length;re?f.columns[oe].type="calendar":fe==1&&ge>1&&ge<=parseInt(.1*f.data.length)&&(f.columns[oe].type="dropdown",f.columns[oe].source=Object.keys(P[oe]))}}return f}console.log("Element is not a table")}},911:function(n,p,r){r.d(p,{Dh:function(){return A},ZS:function(){return f},tN:function(){return a}});var c=r(805),E=r(689),_=r(530),v=r(910),o=r(94),b=r(657);let A=function(u){let g=this;if(g.ignoreHistory!=1){let m=++g.historyIndex;g.history=g.history=g.history.slice(0,m+1),g.history[m]=u}},T=function(u,g){let m=this,w=g.insertBefore?+g.rowNumber:g.rowNumber+1;if(m.options.search==1&&m.results&&m.results.length!=m.rows.length&&m.resetSearch(),u==1){let C=g.numOfRows;for(let I=w;I<C+w;I++)m.rows[I].element.parentNode.removeChild(m.rows[I].element);m.records.splice(w,C),m.options.data.splice(w,C),m.rows.splice(w,C),b.at.call(m,1,w,C+w-1)}else{let C=g.rowRecords.map((k=>[...k]));m.records=(0,E.Hh)(m.records,w,C);let I=g.rowData.map((k=>[...k]));m.options.data=(0,E.Hh)(m.options.data,w,I),m.rows=(0,E.Hh)(m.rows,w,g.rowNode);let L=0;for(let k=w;k<g.numOfRows+w;k++)m.tbody.insertBefore(g.rowNode[L].element,m.tbody.children[k]),L++}for(let C=w;C<m.rows.length;C++)m.rows[C].y=C;for(let C=w;C<m.records.length;C++)for(let I=0;I<m.records[C].length;I++)m.records[C][I].y=C;m.options.pagination>0&&m.page(m.pageNumber),_.o8.call(m)},l=function(u,g){let m=this,w=g.insertBefore?g.columnNumber:g.columnNumber+1;if(u==1){let C=g.numOfColumns;m.options.columns.splice(w,C);for(let I=w;I<C+w;I++)m.headers[I].parentNode.removeChild(m.headers[I]),m.cols[I].colElement.parentNode.removeChild(m.cols[I].colElement);m.headers.splice(w,C),m.cols.splice(w,C);for(let I=0;I<g.data.length;I++){for(let L=w;L<C+w;L++)m.records[I][L].element.parentNode.removeChild(m.records[I][L].element);m.records[I].splice(w,C),m.options.data[I].splice(w,C)}if(m.options.footers)for(let I=0;I<m.options.footers.length;I++)m.options.footers[I].splice(w,C)}else{m.options.columns=(0,E.Hh)(m.options.columns,w,g.columns),m.headers=(0,E.Hh)(m.headers,w,g.headers),m.cols=(0,E.Hh)(m.cols,w,g.cols);let C=0;for(let I=w;I<g.numOfColumns+w;I++)m.headerContainer.insertBefore(g.headers[C],m.headerContainer.children[I+1]),m.colgroupContainer.insertBefore(g.cols[C].colElement,m.colgroupContainer.children[I+1]),C++;for(let I=0;I<g.data.length;I++){m.options.data[I]=(0,E.Hh)(m.options.data[I],w,g.data[I]),m.records[I]=(0,E.Hh)(m.records[I],w,g.records[I]);let L=0;for(let k=w;k<g.numOfColumns+w;k++)m.rows[I].element.insertBefore(g.records[I][L].element,m.rows[I].element.children[k+1]),L++}if(m.options.footers)for(let I=0;I<m.options.footers.length;I++)m.options.footers[I]=(0,E.Hh)(m.options.footers[I],w,g.footers[I])}for(let C=w;C<m.cols.length;C++)m.cols[C].x=C;for(let C=0;C<m.records.length;C++)for(let I=w;I<m.records[C].length;I++)m.records[C][I].x=I;if(m.options.nestedHeaders&&m.options.nestedHeaders.length>0&&m.options.nestedHeaders[0]&&m.options.nestedHeaders[0][0])for(let C=0;C<m.options.nestedHeaders.length;C++){let I;I=u==1?parseInt(m.options.nestedHeaders[C][m.options.nestedHeaders[C].length-1].colspan)-g.numOfColumns:parseInt(m.options.nestedHeaders[C][m.options.nestedHeaders[C].length-1].colspan)+g.numOfColumns,m.options.nestedHeaders[C][m.options.nestedHeaders[C].length-1].colspan=I,m.thead.children[C].children[m.thead.children[C].children.length-1].setAttribute("colspan",I)}_.o8.call(m)},a=function(){let u=this,g=!!u.parent.ignoreEvents,m=!!u.ignoreHistory;u.parent.ignoreEvents=!0,u.ignoreHistory=!0;let w=[],C;if(u.historyIndex>=0){if(C=u.history[u.historyIndex--],C.action=="insertRow")T.call(u,1,C);else if(C.action=="deleteRow")T.call(u,0,C);else if(C.action=="insertColumn")l.call(u,1,C);else if(C.action=="deleteColumn")l.call(u,0,C);else if(C.action=="moveRow")u.moveRow(C.newValue,C.oldValue);else if(C.action=="moveColumn")u.moveColumn(C.newValue,C.oldValue);else if(C.action=="setMerge")u.removeMerge(C.column,C.data);else if(C.action=="setStyle")u.setStyle(C.oldValue,null,null,1);else if(C.action=="setWidth")u.setWidth(C.column,C.oldValue);else if(C.action=="setHeight")u.setHeight(C.row,C.oldValue);else if(C.action=="setHeader")u.setHeader(C.column,C.oldValue);else if(C.action=="setComments")u.setComments(C.oldValue);else if(C.action=="orderBy"){let I=[];for(let L=0;L<C.rows.length;L++)I[C.rows[L]]=L;o.Th.call(u,C.column,C.order?0:1),o.iY.call(u,I)}else if(C.action=="setValue"){for(let I=0;I<C.records.length;I++)w.push({x:C.records[I].x,y:C.records[I].y,value:C.records[I].oldValue}),C.oldStyle&&u.resetStyle(C.oldStyle);u.setValue(w),C.selection&&u.updateSelectionFromCoords(C.selection[0],C.selection[1],C.selection[2],C.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=m,c.A.call(u,"onundo",u,C)},f=function(){let u=this,g=!!u.parent.ignoreEvents,m=!!u.ignoreHistory,w;if(u.parent.ignoreEvents=!0,u.ignoreHistory=!0,u.historyIndex<u.history.length-1){if(w=u.history[++u.historyIndex],w.action=="insertRow")T.call(u,0,w);else if(w.action=="deleteRow")T.call(u,1,w);else if(w.action=="insertColumn")l.call(u,0,w);else if(w.action=="deleteColumn")l.call(u,1,w);else if(w.action=="moveRow")u.moveRow(w.oldValue,w.newValue);else if(w.action=="moveColumn")u.moveColumn(w.oldValue,w.newValue);else if(w.action=="setMerge")v.FU.call(u,w.column,w.colspan,w.rowspan,1);else if(w.action=="setStyle")u.setStyle(w.newValue,null,null,1);else if(w.action=="setWidth")u.setWidth(w.column,w.newValue);else if(w.action=="setHeight")u.setHeight(w.row,w.newValue);else if(w.action=="setHeader")u.setHeader(w.column,w.newValue);else if(w.action=="setComments")u.setComments(w.newValue);else if(w.action=="orderBy")o.Th.call(u,w.column,w.order),o.iY.call(u,w.rows);else if(w.action=="setValue"){u.setValue(w.records);for(let C=0;C<w.records.length;C++)w.oldStyle&&u.resetStyle(w.newStyle);w.selection&&u.updateSelectionFromCoords(w.selection[0],w.selection[1],w.selection[2],w.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=m,c.A.call(u,"onredo",u,w)}},530:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{$O:function(){return getWorksheetActive},$x:function(){return parseValue},C6:function(){return showIndex},Em:function(){return executeFormula},P9:function(){return createCell},Rs:function(){return updateScroll},TI:function(){return hideIndex},Xr:function(){return getCellFromCoords},Y5:function(){return fullscreen},am:function(){return updateTable},dw:function(){return isFormula},eN:function(){return getWorksheetInstance},hG:function(){return updateResult},ju:function(){return createNestedHeader},k9:function(){return updateCell},o8:function(){return updateTableReferences},p9:function(){return getLabel},rS:function(){return getMask},tT:function(){return getCell},xF:function(){return updateFormulaChain},yB:function(){return updateFormula}});var _dispatch_js__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__(805),_selection_js__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__(657),_helpers_js__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__(978),_meta_js__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__(654),_freeze_js__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__(296),_pagination_js__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__(167),_footer_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__(160),_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__(689);let updateTable=function(){let n=this;if(n.options.minSpareRows>0){let p=0;for(let r=n.rows.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.headers.length;E++)n.options.data[r][E]&&(c=!0);if(c)break;p++}n.options.minSpareRows-p>0&&n.insertRow(n.options.minSpareRows-p)}if(n.options.minSpareCols>0){let p=0;for(let r=n.headers.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.rows.length;E++)n.options.data[E][r]&&(c=!0);if(c)break;p++}n.options.minSpareCols-p>0&&n.insertColumn(n.options.minSpareCols-p)}n.options.footers&&_footer_js__WEBPACK_IMPORTED_MODULE_0__.e.call(n),setTimeout((function(){_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n)}),0)},parseNumber=function(n,p){let r=p&&this.options.columns[p].decimal?this.options.columns[p].decimal:".",c=""+n;return c=c.split(r),c[0]=c[0].match(/[+-]?[0-9]/g),c[0]&&(c[0]=c[0].join("")),c[1]&&(c[1]=c[1].match(/[0-9]*/g).join("")),c[0]&&Number.isInteger(Number(c[0]))?c[1]?+(c[0]+"."+c[1]):+(c[0]+".00"):null},executeFormula=function(expression,x,y){let obj=this,formulaResults=[],formulaLoopProtection=[],execute=function(expression,x,y){let parentId=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([x,y]);if(formulaLoopProtection[parentId])return console.error("Reference loop detected"),"#ERROR";formulaLoopProtection[parentId]=!0;let tokensUpdate=function(n){for(let p=0;p<n.length;p++){let r=[],c=n[p].split(":"),E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[0],!0),_=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[1],!0),v,o,b,A;E[0]<=_[0]?(v=E[0],o=_[0]):(v=_[0],o=E[0]),E[1]<=_[1]?(b=E[1],A=_[1]):(b=_[1],A=E[1]);for(let T=b;T<=A;T++)for(let l=v;l<=o;l++)r.push((0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([l,T]));expression=expression.replace(n[p],r.join(","))}};expression=expression.replace(/\$?([A-Z]+)\$?([0-9]+)/g,"$1$2");let tokens=expression.match(/([A-Z]+[0-9]+)\:([A-Z]+[0-9]+)/g);if(tokens&&tokens.length&&tokensUpdate(tokens),tokens=expression.match(/([A-Z]+[0-9]+)/g),tokens&&tokens.indexOf(parentId)>-1)return console.error("Self Reference detected"),"#ERROR";{let formulaExpressions={};if(tokens){for(let i=0;i<tokens.length;i++)if(obj.formula[tokens[i]]||(obj.formula[tokens[i]]=[]),obj.formula[tokens[i]].indexOf(parentId)<0&&obj.formula[tokens[i]].push(parentId),eval("typeof("+tokens[i]+') == "undefined"')){let n=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(tokens[i],1),p;if(p=obj.options.data[n[1]]!==void 0&&obj.options.data[n[1]][n[0]]!==void 0?obj.options.data[n[1]][n[0]]:"",(""+p).substr(0,1)=="="&&(formulaResults[tokens[i]]!==void 0?p=formulaResults[tokens[i]]:(p=execute(p,n[0],n[1]),formulaResults[tokens[i]]=p)),(""+p).trim()=="")formulaExpressions[tokens[i]]=null;else if(p==Number(p)&&obj.parent.config.autoCasting!=0)formulaExpressions[tokens[i]]=Number(p);else{let r=parseNumber.call(obj,p,n[0]);obj.parent.config.autoCasting!=0&&r?formulaExpressions[tokens[i]]=r:formulaExpressions[tokens[i]]='"'+p+'"'}}}let ret=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(obj,"onbeforeformula",obj,expression,x,y);if(ret===!1)return expression;let res;ret&&(expression=ret);try{res=formula(expression.substr(1),formulaExpressions,x,y,obj),typeof res=="function"&&(res="#ERROR")}catch(n){res="#ERROR",obj.parent.config.debugFormulas===!0&&console.log(expression.substr(1),formulaExpressions,n)}return res}};return execute(expression,x,y)},parseValue=function(n,p,r,c){let E=this;(""+r).substr(0,1)=="="&&E.parent.config.parseFormulas!=0&&(r=executeFormula.call(E,r,n,p));let _=E.options.columns&&E.options.columns[n];if(_&&!isFormula(r)){let v=null;if(v=getMask(_)){r&&r==Number(r)&&(r=Number(r));let o=jSuites.mask.render(r,v,!0);if(c&&v.mask){let b=v.mask.split(";");b[1]&&(b[1].match(new RegExp("\\[Red\\]","gi"))&&(r<0?c.classList.add("red"):c.classList.remove("red")),b[1].match(new RegExp("\\(","gi"))&&r<0&&(o="("+o+")"))}o&&(r=o)}}return r},getDropDownValue=function(n,p){let r=this,c=[];if(r.options.columns&&r.options.columns[n]&&r.options.columns[n].source){let E=[],_=r.options.columns[n].source;for(let o=0;o<_.length;o++)typeof _[o]=="object"?E[_[o].id]=_[o].name:E[_[o]]=_[o];let v=Array.isArray(p)?p:(""+p).split(";");for(let o=0;o<v.length;o++)typeof v[o]=="object"?c.push(E[v[o].id]):E[v[o]]&&c.push(E[v[o]])}else console.error("Invalid column");return c.length>0?c.join("; "):""},validDate=function(n){return(n=""+n).substr(4,1)=="-"&&n.substr(7,1)=="-"||(n=n.split("-"))[0].length==4&&n[0]==Number(n[0])&&n[1].length==2&&n[1]==Number(n[1])},stripScript=function(n){let p=new Option;p.innerHTML=n;let r=null;for(n=p.getElementsByTagName("script");r=n[0];)r.parentNode.removeChild(r);return p.innerHTML},createCell=function(n,p,r){let c=this,E=document.createElement("td");if(E.setAttribute("data-x",n),E.setAttribute("data-y",p),c.headers[n].style.display==="none"&&(E.style.display="none"),(""+r).substr(0,1)=="="&&c.options.secureFormulas==1){let v=secureFormula(r);v!=r&&(r=v)}if(c.options.columns&&c.options.columns[n]&&typeof c.options.columns[n].type=="object")c.parent.config.parseHTML===!0?E.innerHTML=r:E.textContent=r,typeof c.options.columns[n].type.createCell=="function"&&c.options.columns[n].type.createCell(E,r,parseInt(n),parseInt(p),c,c.options.columns[n]);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="hidden")E.style.display="none",E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&(c.options.columns[n].type=="checkbox"||c.options.columns[n].type=="radio")){let v=document.createElement("input");v.type=c.options.columns[n].type,v.name="c"+n,v.checked=r==1||r==1||r=="true",v.onclick=function(){c.setValue(E,this.checked)},c.options.columns[n].readOnly!=1&&c.options.editable!=0||v.setAttribute("disabled","disabled"),E.appendChild(v),c.options.data[p][n]=v.checked}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="calendar"){let v=null;if(!validDate(r)){let o=jSuites.calendar.extractDateFromString(r,c.options.columns[n].options&&c.options.columns[n].options.format||"YYYY-MM-DD");o&&(v=o)}E.textContent=jSuites.calendar.getDateString(v||r,c.options.columns[n].options&&c.options.columns[n].options.format)}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="dropdown")E.classList.add("jss_dropdown"),E.textContent=getDropDownValue.call(c,n,r);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="color")if(c.options.columns[n].render=="square"){let v=document.createElement("div");v.className="color",v.style.backgroundColor=r,E.appendChild(v)}else E.style.color=r,E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="image"){if(r&&r.substr(0,10)=="data:image"){let v=document.createElement("img");v.src=r,E.appendChild(v)}}else c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="html"||c.parent.config.parseHTML===!0?E.innerHTML=stripScript(parseValue.call(this,n,p,r,E)):E.textContent=parseValue.call(this,n,p,r,E);c.options.columns&&c.options.columns[n]&&c.options.columns[n].readOnly==1&&(E.className="readonly");let _=c.options.columns&&c.options.columns[n]&&c.options.columns[n].align||c.options.defaultColAlign||"center";return E.style.textAlign=_,c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==1||E.innerHTML.length>200)||(E.style.whiteSpace="pre-wrap"),n>0&&this.options.textOverflow==1&&(r||E.innerHTML?c.records[p][n-1].element.style.overflow="hidden":n==c.options.columns.length-1&&(E.style.overflow="hidden")),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(c,"oncreatecell",c,E,n,p,r),E},updateCell=function(n,p,r,c){let E=this,_;if(E.records[p][n].element.classList.contains("readonly")!=1||c){if((""+r).substr(0,1)=="="&&E.options.secureFormulas==1){let b=secureFormula(r);b!=r&&(r=b)}let v=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onbeforechange",E,E.records[p][n].element,n,p,r);if(v!=null&&(r=v),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"&&typeof E.options.columns[n].type.updateCell=="function"){let b=E.options.columns[n].type.updateCell(E.records[p][n].element,r,parseInt(n),parseInt(p),E,E.options.columns[n]);b!==void 0&&(r=b)}_={x:n,y:p,col:n,row:p,value:r,oldValue:E.options.data[p][n]};let o=E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"?E.options.columns[n].type:null;if(o)E.options.data[p][n]=r,typeof o.setValue=="function"&&o.setValue(E.records[p][n].element,r);else if(E.options.columns&&E.options.columns[n]&&(E.options.columns[n].type=="checkbox"||E.options.columns[n].type=="radio")){if(E.options.columns[n].type=="radio")for(let b=0;b<E.options.data.length;b++)E.options.data[b][n]=!1;E.records[p][n].element.children[0].checked=r==1||r==1||r=="true"||r=="TRUE",E.options.data[p][n]=E.records[p][n].element.children[0].checked}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="dropdown")E.options.data[p][n]=r,E.records[p][n].element.textContent=getDropDownValue.call(E,n,r);else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="calendar"){let b=null;if(!validDate(r)){let A=jSuites.calendar.extractDateFromString(r,E.options.columns[n].options&&E.options.columns[n].options.format||"YYYY-MM-DD");A&&(b=A)}E.options.data[p][n]=r,E.records[p][n].element.textContent=jSuites.calendar.getDateString(b||r,E.options.columns[n].options&&E.options.columns[n].options.format)}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="color")if(E.options.data[p][n]=r,E.options.columns[n].render=="square"){let b=document.createElement("div");b.className="color",b.style.backgroundColor=r,E.records[p][n].element.textContent="",E.records[p][n].element.appendChild(b)}else E.records[p][n].element.style.color=r,E.records[p][n].element.textContent=r;else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="image"){if(r=""+r,E.options.data[p][n]=r,E.records[p][n].element.innerHTML="",r&&r.substr(0,10)=="data:image"){let b=document.createElement("img");b.src=r,E.records[p][n].element.appendChild(b)}}else E.options.data[p][n]=r,E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="html"?E.records[p][n].element.innerHTML=stripScript(parseValue.call(E,n,p,r)):E.parent.config.parseHTML===!0?E.records[p][n].element.innerHTML=stripScript(parseValue.call(E,n,p,r,E.records[p][n].element)):E.records[p][n].element.textContent=parseValue.call(E,n,p,r,E.records[p][n].element),E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==0||!(E.options.wordWrap==1||E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==1||E.records[p][n].element.innerHTML.length>200)?E.records[p][n].element.style.whiteSpace="":E.records[p][n].element.style.whiteSpace="pre-wrap";n>0&&(E.records[p][n-1].element.style.overflow=r?"hidden":""),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].render=="function"&&E.options.columns[n].render(E.records[p]&&E.records[p][n]?E.records[p][n].element:null,r,parseInt(n),parseInt(p),E,E.options.columns[n]),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onchange",E,E.records[p]&&E.records[p][n]?E.records[p][n].element:null,n,p,r,_.oldValue)}else _={x:n,y:p,col:n,row:p};return _},isFormula=function(n){let p=(""+n)[0];return p=="="||p=="#"},getMask=function(n){if(n.format||n.mask||n.locale){let p={};return n.mask?p.mask=n.mask:n.format?p.mask=n.format:(p.locale=n.locale,p.options=n.options),n.decimal&&(p.options||(p.options={}),p.options={decimal:n.decimal}),p}return null},secureFormula=function(n){let p="",r=0;for(let c=0;c<n.length;c++)n[c]=='"'&&(r=r==0?1:0),p+=r==1?n[c]:n[c].toUpperCase();return p},chainLoopProtection=[],updateFormulaChain=function(n,p,r){let c=this,E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([n,p]);if(c.formula[E]&&c.formula[E].length>0)if(chainLoopProtection[E])c.records[p][n].element.innerHTML="#ERROR",c.formula[E]="";else{chainLoopProtection[E]=!0;for(let _=0;_<c.formula[E].length;_++){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c.formula[E][_],!0),o=""+c.options.data[v[1]][v[0]];o.substr(0,1)=="="?r.push(updateCell.call(c,v[0],v[1],o,!0)):Object.keys(c.formula)[_]=null,updateFormulaChain.call(c,v[0],v[1],r)}}chainLoopProtection=[]},updateFormula=function(n,p){let r=/[A-Z]/,c=/[0-9]/,E="",_=null,v=null,o="";for(let b=0;b<n.length;b++)r.exec(n[b])?(_=1,v=0,o+=n[b]):c.exec(n[b])?(v=_?1:0,o+=n[b]):(_&&v&&(o=p[o]?p[o]:o),E+=o,E+=n[b],_=0,v=0,o="");return o&&(_&&v&&(o=p[o]?p[o]:o),E+=o),E},updateFormulas=function(n){let p=this;for(let E=0;E<p.options.data.length;E++)for(let _=0;_<p.options.data[0].length;_++){let v=""+p.options.data[E][_];if(v.substr(0,1)=="="){let o=updateFormula(v,n);o!=v&&(p.options.data[E][_]=o)}}let r=[],c=Object.keys(p.formula);for(let E=0;E<c.length;E++){let _=c[E],v=p.formula[_];n[_]&&(_=n[_]),r[_]=[];for(let o=0;o<v.length;o++){let b=v[o];n[b]&&(b=n[b]),r[_].push(b)}}p.formula=r},updateTableReferences=function(){let n=this;if(n.skipUpdateTableReferences)return;for(let _=0;_<n.headers.length;_++)n.headers[_].getAttribute("data-x")!=_&&(n.headers[_].setAttribute("data-x",_),n.headers[_].getAttribute("title")||(n.headers[_].innerHTML=(0,_helpers_js__WEBPACK_IMPORTED_MODULE_4__.getColumnName)(_)));for(let _=0;_<n.rows.length;_++)n.rows[_]&&n.rows[_].element.getAttribute("data-y")!=_&&(n.rows[_].element.setAttribute("data-y",_),n.rows[_].element.children[0].setAttribute("data-y",_),n.rows[_].element.children[0].innerHTML=_+1);let p=[],r=[],c=function(_,v,o,b){if(_!=o&&n.records[b][o].element.setAttribute("data-x",o),v!=b&&n.records[b][o].element.setAttribute("data-y",b),_!=o||v!=b){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([_,v]),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,b]);p[A]=T}};for(let _=0;_<n.records.length;_++)for(let v=0;v<n.records[0].length;v++)if(n.records[_][v]){let o=n.records[_][v].element.getAttribute("data-x"),b=n.records[_][v].element.getAttribute("data-y");if(n.records[_][v].element.getAttribute("data-merged")){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,b]),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([v,_]);if(r[A]==null)if(A==T)r[A]=!1;else{let l=parseInt(v-o),a=parseInt(_-b);r[A]=[T,l,a]}}else c(o,b,v,_)}let E=Object.keys(r);if(E.length){for(let _=0;_<E.length;_++)if(r[E[_]]){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(E[_],!0),o=v[0],b=v[1];c(o,b,o+r[E[_]][1],b+r[E[_]][2]);let A=E[_],T=r[E[_]][0];for(let l=0;l<n.options.mergeCells[A][2].length;l++)o=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-x")),b=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-y")),n.options.mergeCells[A][2][l].setAttribute("data-x",o+r[E[_]][1]),n.options.mergeCells[A][2][l].setAttribute("data-y",b+r[E[_]][2]);n.options.mergeCells[T]=n.options.mergeCells[A],delete n.options.mergeCells[A]}}updateFormulas.call(n,p),_meta_js__WEBPACK_IMPORTED_MODULE_5__.hs.call(n,p),_selection_js__WEBPACK_IMPORTED_MODULE_1__.G9.call(n),updateTable.call(n)},updateScroll=function(n){let p=this,r=p.content.getBoundingClientRect(),c=r.left,E=r.top,_=r.width,v=r.height,o=p.records[p.selectedCell[3]][p.selectedCell[2]].element.getBoundingClientRect(),b=o.left,A=o.top,T=o.width,l=o.height,a,f;n==0||n==1?(a=b-c+p.content.scrollLeft,f=A-E+p.content.scrollTop-2):(a=b-c+p.content.scrollLeft+T,f=A-E+p.content.scrollTop+l),f>p.content.scrollTop+30&&f<p.content.scrollTop+v||(f<p.content.scrollTop+30?p.content.scrollTop=f-l:p.content.scrollTop=f-(v-2));let u=_freeze_js__WEBPACK_IMPORTED_MODULE_6__.w.call(p);a>p.content.scrollLeft+u&&a<p.content.scrollLeft+_||(a<p.content.scrollLeft+30?(p.content.scrollLeft=a,p.content.scrollLeft<50&&(p.content.scrollLeft=0)):a<p.content.scrollLeft+u?p.content.scrollLeft=a-u-1:p.content.scrollLeft=a-(_-20))},updateResult=function(){let n=this,p=0,r=0;for(p=n.options.lazyLoading==1?100:n.options.pagination>0?n.options.pagination:n.results?n.results.length:n.rows.length;n.tbody.firstChild;)n.tbody.removeChild(n.tbody.firstChild);for(let c=0;c<n.rows.length;c++)!n.results||n.results.indexOf(c)>-1?(r<p&&(n.tbody.appendChild(n.rows[c].element),r++),n.rows[c].element.style.display=""):n.rows[c].element.style.display="none";return n.options.pagination>0&&_pagination_js__WEBPACK_IMPORTED_MODULE_7__.IV.call(n),_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n),p},getCell=function(n,p){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],p=r[1]}return this.records[p][n].element},getCellFromCoords=function(n,p){return this.records[p][n].element},getLabel=function(n,p){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],p=r[1]}return this.records[p][n].element.innerHTML},fullscreen=function(n){let p=this;n==null&&(n=!p.config.fullscreen),p.config.fullscreen!=n&&(p.config.fullscreen=n,n==1?p.element.classList.add("fullscreen"):p.element.classList.remove("fullscreen"))},showIndex=function(){this.table.classList.remove("jss_hidden_index")},hideIndex=function(){this.table.classList.add("jss_hidden_index")},createNestedHeader=function(n){let p=this,r=document.createElement("tr");r.classList.add("jss_nested");let c=document.createElement("td");c.classList.add("jss_selectall"),r.appendChild(c),n.element=r;let E=0;for(let _=0;_<n.length;_++){n[_].colspan||(n[_].colspan=1),n[_].title||(n[_].title=""),n[_].id||(n[_].id="");let v=n[_].colspan,o=[];for(let A=0;A<v;A++)p.options.columns[E]&&p.options.columns[E].type=="hidden"&&v++,o.push(E),E++;let b=document.createElement("td");b.setAttribute("data-column",o.join(",")),b.setAttribute("colspan",n[_].colspan),b.setAttribute("align",n[_].align||"center"),b.setAttribute("id",n[_].id),b.textContent=n[_].title,r.appendChild(b)}return r},getWorksheetActive=function(){let n=this.parent?this.parent:this;return n.element.tabs?n.element.tabs.getActive():0},getWorksheetInstance=function(n){let p=n!==void 0?n:getWorksheetActive.call(this);return this.worksheets[p]}},689:function(n,p,r){r.d(p,{Hh:function(){return E},t3:function(){return v},vu:function(){return _}});var c=r(978);let E=function(o,b,A){if(b<=o.length)return o.slice(0,b).concat(A).concat(o.slice(b));let T=o.slice(0,o.length);for(;b>T.length;)T.push(void 0);return T.concat(A)},_=function(o,b){let A=/^[a-zA-Z]+/.exec(o);if(A){let T=0;for(let a=0;a<A[0].length;a++)T+=parseInt(A[0].charCodeAt(a)-64)*Math.pow(26,A[0].length-1-a);T--,T<0&&(T=0);let l=parseInt(/[0-9]+$/.exec(o));l>0&&l--,o=b==1?[T,l]:T+"-"+l}return o},v=function(o){return Array.isArray(o)||(o=o.split("-")),(0,c.getColumnName)(parseInt(o[0]))+(parseInt(o[1])+1)}},497:function(n,p,r){r.d(p,{AG:function(){return E},G_:function(){return _},p6:function(){return v},wu:function(){return c}});let c=function(o){let b=this,A;A=b.options.search!=1&&b.options.filters!=1||!b.results?b.rows:b.results;let T=100;o!=null&&o!=-1||(o=Math.ceil(A.length/T)-1);let l=o*T,a=o*T+T;a>A.length&&(a=A.length),l=a-100,l<0&&(l=0);for(let f=l;f<a;f++)b.options.search!=1&&b.options.filters!=1||!b.results?b.tbody.appendChild(b.rows[f].element):b.tbody.appendChild(b.rows[A[f]].element),b.tbody.children.length>T&&b.tbody.removeChild(b.tbody.firstChild)},E=function(){let o=this;if(o.selectedCell){let b=parseInt(o.tbody.firstChild.getAttribute("data-y"))/100,A=parseInt(o.selectedCell[3]/100),T=parseInt(o.rows.length/100);if(b!=A&&A<=T&&!Array.prototype.indexOf.call(o.tbody.children,o.rows[o.selectedCell[3]].element))return o.loadPage(A),!0}return!1},_=function(){let o=this,b;b=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(b.length>100){let T=parseInt(o.tbody.firstChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(T=b.indexOf(T)),T>0)for(let l=0;l<30;l++)T-=1,T>-1&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.insertBefore(o.rows[T].element,o.tbody.firstChild):o.tbody.insertBefore(o.rows[b[T]].element,o.tbody.firstChild),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.lastChild),A=1))}return A},v=function(){let o=this,b;b=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(b.length>100){let T=parseInt(o.tbody.lastChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(T=b.indexOf(T)),T<o.rows.length-1)for(let l=0;l<=30;l++)T<b.length&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.appendChild(o.rows[T].element):o.tbody.appendChild(o.rows[b[T]].element),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.firstChild),A=1)),T+=1}return A}},910:function(n,p,r){r.d(p,{D0:function(){return A},FU:function(){return l},Lt:function(){return b},VP:function(){return f},Zp:function(){return a},fd:function(){return T}});var c=r(689),E=r(530),_=r(911),v=r(805),o=r(657);let b=function(u,g){let m=this,w=[];if(m.options.mergeCells){let C=Object.keys(m.options.mergeCells);for(let I=0;I<C.length;I++){let L=(0,c.vu)(C[I],!0),k=m.options.mergeCells[C[I]][0],B=L[0],Y=L[0]+(k>1?k-1:0);g==null?B<=u&&Y>=u&&w.push(C[I]):g?B<u&&Y>=u&&w.push(C[I]):B<=u&&Y>u&&w.push(C[I])}}return w},A=function(u,g){let m=this,w=[];if(m.options.mergeCells){let C=Object.keys(m.options.mergeCells);for(let I=0;I<C.length;I++){let L=(0,c.vu)(C[I],!0),k=m.options.mergeCells[C[I]][1],B=L[1],Y=L[1]+(k>1?k-1:0);g==null?B<=u&&Y>=u&&w.push(C[I]):g?B<u&&Y>=u&&w.push(C[I]):B<=u&&Y>u&&w.push(C[I])}}return w},T=function(u){let g=this,m={};if(u)m=g.options.mergeCells&&g.options.mergeCells[u]?[g.options.mergeCells[u][0],g.options.mergeCells[u][1]]:null;else if(g.options.mergeCells){g.options.mergeCells;let w=Object.keys(g.options.mergeCells);for(let C=0;C<w.length;C++)m[w[C]]=[g.options.mergeCells[w[C]][0],g.options.mergeCells[w[C]][1]]}return m},l=function(u,g,m,w){let C=this,I=!1;if(u){if(typeof u!="string")return null}else{if(!C.highlighted.length)return alert(jSuites.translate("No cells selected")),null;{let k=parseInt(C.highlighted[0].getAttribute("data-x")),B=parseInt(C.highlighted[0].getAttribute("data-y")),Y=parseInt(C.highlighted[C.highlighted.length-1].getAttribute("data-x")),P=parseInt(C.highlighted[C.highlighted.length-1].getAttribute("data-y"));u=(0,c.t3)([k,B]),g=Y-k+1,m=P-B+1}}let L=(0,c.vu)(u,!0);if(C.options.mergeCells&&C.options.mergeCells[u])C.records[L[1]][L[0]].element.getAttribute("data-merged")&&(I="Cell already merged");else if((!g||g<2)&&(!m||m<2))I="Invalid merged properties";else for(let k=L[1];k<L[1]+m;k++)for(let B=L[0];B<L[0]+g;B++)(0,c.t3)([B,k]),C.records[k][B].element.getAttribute("data-merged")&&(I="There is a conflict with another merged cell");if(I)alert(jSuites.translate(I));else{g>1?C.records[L[1]][L[0]].element.setAttribute("colspan",g):g=1,m>1?C.records[L[1]][L[0]].element.setAttribute("rowspan",m):m=1,C.options.mergeCells||(C.options.mergeCells={}),C.options.mergeCells[u]=[g,m,[]],C.records[L[1]][L[0]].element.setAttribute("data-merged","true"),C.records[L[1]][L[0]].element.style.overflow="hidden";let k=[];for(let B=L[1];B<L[1]+m;B++)for(let Y=L[0];Y<L[0]+g;Y++)L[0]==Y&&L[1]==B||(k.push(C.options.data[B][Y]),E.k9.call(C,Y,B,"",!0),C.options.mergeCells[u][2].push(C.records[B][Y].element),C.records[B][Y].element.style.display="none",C.records[B][Y].element=C.records[L[1]][L[0]].element);o.c6.call(C,C.records[L[1]][L[0]].element),w||(_.Dh.call(C,{action:"setMerge",column:u,colspan:g,rowspan:m,data:k}),v.A.call(C,"onmerge",C,{[u]:[g,m]}))}},a=function(u,g,m){let w=this;if(w.options.mergeCells&&w.options.mergeCells[u]){let C=(0,c.vu)(u,!0);w.records[C[1]][C[0]].element.removeAttribute("colspan"),w.records[C[1]][C[0]].element.removeAttribute("rowspan"),w.records[C[1]][C[0]].element.removeAttribute("data-merged");let I=w.options.mergeCells[u],L,k,B=0;for(L=0;L<I[1];L++)for(k=0;k<I[0];k++)(L>0||k>0)&&(w.records[C[1]+L][C[0]+k].element=I[2][B],w.records[C[1]+L][C[0]+k].element.style.display="",g&&g[B]&&E.k9.call(w,C[0]+k,C[1]+L,g[B]),B++);o.c6.call(w,w.records[C[1]][C[0]].element,w.records[C[1]+L-1][C[0]+k-1].element),m||delete w.options.mergeCells[u]}},f=function(u){let g=this;if(g.options.mergeCells){g.options.mergeCells;let m=Object.keys(g.options.mergeCells);for(let w=0;w<m.length;w++)a.call(g,m[w],null,u)}}},654:function(n,p,r){r.d(p,{IQ:function(){return E},hs:function(){return _},iZ:function(){return v}});var c=r(805);let E=function(o,b){let A=this;return o?b?A.options.meta&&A.options.meta[o]&&A.options.meta[o][b]?A.options.meta[o][b]:null:A.options.meta&&A.options.meta[o]?A.options.meta[o]:null:A.options.meta},_=function(o){let b=this;if(b.options.meta){let A={},T=Object.keys(b.options.meta);for(let l=0;l<T.length;l++)o[T[l]]?A[o[T[l]]]=b.options.meta[T[l]]:A[T[l]]=b.options.meta[T[l]];b.options.meta=A}},v=function(o,b,A){let T=this;if(T.options.meta||(T.options.meta={}),b&&A)T.options.meta[o]||(T.options.meta[o]={}),T.options.meta[o][b]=A,c.A.call(T,"onchangemeta",T,{[o]:{[b]:A}});else{let l=Object.keys(o);for(let a=0;a<l.length;a++){T.options.meta[l[a]]||(T.options.meta[l[a]]={});let f=Object.keys(o[l[a]]);for(let u=0;u<f.length;u++)T.options.meta[l[a]][f[u]]=o[l[a]][f[u]]}c.A.call(T,"onchangemeta",T,o)}}},94:function(n,p,r){r.d(p,{My:function(){return T},Th:function(){return b},iY:function(){return A}});var c=r(911),E=r(805),_=r(530),v=r(497),o=r(829);let b=function(l,a){let f=this;for(let u=0;u<f.headers.length;u++)f.headers[u].classList.remove("arrow-up"),f.headers[u].classList.remove("arrow-down");a?f.headers[l].classList.add("arrow-up"):f.headers[l].classList.add("arrow-down")},A=function(l){let a=this,f=[];for(let u=0;u<l.length;u++)f[u]=a.options.data[l[u]];a.options.data=f,f=[];for(let u=0;u<l.length;u++){f[u]=a.records[l[u]];for(let g=0;g<f[u].length;g++)f[u][g].y=u}a.records=f,f=[];for(let u=0;u<l.length;u++)f[u]=a.rows[l[u]],f[u].y=u;if(a.rows=f,_.o8.call(a),a.results&&a.results.length)a.searchInput.value?a.search(a.searchInput.value):o.F8.call(a);else if(a.results=null,a.pageNumber=0,a.options.pagination>0)a.page(0);else if(a.options.lazyLoading==1)v.wu.call(a,0);else for(let u=0;u<a.rows.length;u++)a.tbody.appendChild(a.rows[u].element)},T=function(l,a){let f=this;if(l>=0){if(f.options.mergeCells&&Object.keys(f.options.mergeCells).length>0){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;f.destroyMerge()}a=a==null?f.headers[l].classList.contains("arrow-down")?1:0:a?1:0;let u=[];if(f.options.columns&&f.options.columns[l]&&(f.options.columns[l].type=="number"||f.options.columns[l].type=="numeric"||f.options.columns[l].type=="percentage"||f.options.columns[l].type=="autonumber"||f.options.columns[l].type=="color"))for(let m=0;m<f.options.data.length;m++)u[m]=[m,Number(f.options.data[m][l])];else if(f.options.columns&&f.options.columns[l]&&(f.options.columns[l].type=="calendar"||f.options.columns[l].type=="checkbox"||f.options.columns[l].type=="radio"))for(let m=0;m<f.options.data.length;m++)u[m]=[m,f.options.data[m][l]];else for(let m=0;m<f.options.data.length;m++)u[m]=[m,f.records[m][l].element.textContent.toLowerCase()];typeof f.parent.config.sorting!="function"&&(f.parent.config.sorting=function(m){return function(w,C){let I=w[1],L=C[1];return m?I===""&&L!==""?1:I!==""&&L===""||I>L?-1:I<L?1:0:I===""&&L!==""?1:I!==""&&L===""?-1:I>L?1:I<L?-1:0}}),u=u.sort(f.parent.config.sorting(a));let g=[];for(let m=0;m<u.length;m++)g[m]=u[m][0];return c.Dh.call(f,{action:"orderBy",rows:g,column:l,order:a}),b.call(f,l,a),A.call(f,g),E.A.call(f,"onsort",f,l,a,g.map((m=>m))),!0}}},167:function(n,p,r){r.d(p,{$f:function(){return b},IV:function(){return v},MY:function(){return o},ho:function(){return _}});var c=r(805),E=r(657);let _=function(A){let T=this;return T.options.search!=1&&T.options.filters!=1||!T.results||(A=T.results.indexOf(A)),Math.ceil((parseInt(A)+1)/parseInt(T.options.pagination))-1},v=function(){let A=this;if(A.pagination.children[0].innerHTML="",A.pagination.children[1].innerHTML="",A.options.pagination){let T;if(T=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,T){let l=Math.ceil(T/A.options.pagination),a,f;if(A.pageNumber<6?(a=1,f=l<10?l:10):l-A.pageNumber<5?(a=l-9,f=l,a<1&&(a=1)):(a=A.pageNumber-4,f=A.pageNumber+5),a>1){let g=document.createElement("div");g.className="jss_page",g.innerHTML="<",g.title=1,A.pagination.children[1].appendChild(g)}for(let g=a;g<=f;g++){let m=document.createElement("div");m.className="jss_page",m.innerHTML=g,A.pagination.children[1].appendChild(m),A.pageNumber==g-1&&m.classList.add("jss_page_selected")}if(f<l){let g=document.createElement("div");g.className="jss_page",g.innerHTML=">",g.title=l,A.pagination.children[1].appendChild(g)}let u=function(g){let m=Array.prototype.slice.call(arguments,1);return g.replace(/{(\d+)}/g,(function(w,C){return m[C]!==void 0?m[C]:w}))};A.pagination.children[0].innerHTML=u(jSuites.translate("Showing page {0} of {1} entries"),A.pageNumber+1,l)}else A.pagination.children[0].innerHTML=jSuites.translate("No records found")}},o=function(A){let T=this,l=T.pageNumber,a;a=T.options.search!=1&&T.options.filters!=1||!T.results?T.rows:T.results;let f=parseInt(T.options.pagination);A!=null&&A!=-1||(A=Math.ceil(a.length/f)-1),T.pageNumber=A;let u=A*f,g=A*f+f;for(g>a.length&&(g=a.length),u<0&&(u=0);T.tbody.firstChild;)T.tbody.removeChild(T.tbody.firstChild);for(let m=u;m<g;m++)T.options.search!=1&&T.options.filters!=1||!T.results?T.tbody.appendChild(T.rows[m].element):T.tbody.appendChild(T.rows[a[m]].element);T.options.pagination>0&&v.call(T),E.Aq.call(T),c.A.call(T,"onchangepage",T,A,l,T.options.pagination)},b=function(){let A=this,T;return T=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,Math.ceil(T/A.options.pagination)}},657:function(n,p,r){r.d(p,{AH:function(){return u},Aq:function(){return T},G9:function(){return m},Jg:function(){return g},Lo:function(){return P},R5:function(){return B},Ub:function(){return Y},at:function(){return k},c6:function(){return a},eO:function(){return fe},ef:function(){return oe},gE:function(){return l},gG:function(){return w},kA:function(){return f},kF:function(){return I},kV:function(){return ge},sp:function(){return re},tW:function(){return L}});var c=r(805),E=r(296),_=r(978),v=r(911),o=r(530),b=r(689),A=r(392);let T=function(){let ie=this;if(ie.highlighted&&ie.highlighted.length){let ee=ie.highlighted[ie.highlighted.length-1].element,J=ee.getAttribute("data-x"),ye=ie.content.getBoundingClientRect(),ke=ye.left,me=ye.top,Le=ee.getBoundingClientRect(),Ge=Le.left,U=Le.top,Ee=Le.width,ze=Le.height,$e=Ge-ke+ie.content.scrollLeft+Ee-4,Me=U-me+ie.content.scrollTop+ze-4;if(ie.corner.style.top=Me+"px",ie.corner.style.left=$e+"px",ie.options.freezeColumns){let Ae=E.w.call(ie);J>ie.options.freezeColumns-1&&Ge-ke+Ee<Ae?ie.corner.style.display="none":ie.options.selectionCopy!=0&&(ie.corner.style.display="")}else ie.options.selectionCopy!=0&&(ie.corner.style.display="")}else ie.corner.style.top="-2000px",ie.corner.style.left="-2000px";(0,A.nK)(ie)},l=function(ie){let ee=this,J;if(ee.highlighted&&ee.highlighted.length){J=1;for(let ye=0;ye<ee.highlighted.length;ye++){ee.highlighted[ye].element.classList.remove("highlight"),ee.highlighted[ye].element.classList.remove("highlight-left"),ee.highlighted[ye].element.classList.remove("highlight-right"),ee.highlighted[ye].element.classList.remove("highlight-top"),ee.highlighted[ye].element.classList.remove("highlight-bottom"),ee.highlighted[ye].element.classList.remove("highlight-selected");let ke=parseInt(ee.highlighted[ye].element.getAttribute("data-x")),me=parseInt(ee.highlighted[ye].element.getAttribute("data-y")),Le,Ge;if(ee.highlighted[ye].element.getAttribute("data-merged")){let U=parseInt(ee.highlighted[ye].element.getAttribute("colspan")),Ee=parseInt(ee.highlighted[ye].element.getAttribute("rowspan"));Le=U>0?ke+(U-1):ke,Ge=Ee>0?me+(Ee-1):me}else Le=ke,Ge=me;for(let U=ke;U<=Le;U++)ee.headers[U]&&ee.headers[U].classList.remove("selected");for(let U=me;U<=Ge;U++)ee.rows[U]&&ee.rows[U].element.classList.remove("selected")}}else J=0;return ee.highlighted=[],ee.selectedCell=null,ee.corner.style.top="-2000px",ee.corner.style.left="-2000px",ie==1&&J==1&&c.A.call(ee,"onblur",ee),J},a=function(ie,ee,J){let ye=ie.getAttribute("data-x"),ke=ie.getAttribute("data-y"),me,Le;ee?(me=ee.getAttribute("data-x"),Le=ee.getAttribute("data-y")):(me=ye,Le=ke),u.call(this,ye,ke,me,Le,J)},f=function(){let ie=document.querySelectorAll(".jss_worksheet .copying");for(let ee=0;ee<ie.length;ee++)ie[ee].classList.remove("copying"),ie[ee].classList.remove("copying-left"),ie[ee].classList.remove("copying-right"),ie[ee].classList.remove("copying-top"),ie[ee].classList.remove("copying-bottom")},u=function(ie,ee,J,ye,ke){let me=this;if(ee==null){if(ee=0,ye=me.rows.length-1,ie==null)return}else ie==null&&(ie=0,J=me.options.data[0].length-1);J==null&&(J=ie),ye==null&&(ye=ee),ie>=me.headers.length&&(ie=me.headers.length-1),ee>=me.rows.length&&(ee=me.rows.length-1),J>=me.headers.length&&(J=me.headers.length-1),ye>=me.rows.length&&(ye=me.rows.length-1);let Le,Ge,U,Ee,ze=null,$e=null,Me=null,Ae=null;parseInt(ie)<parseInt(J)?(Le=parseInt(ie),Ge=parseInt(J)):(Le=parseInt(J),Ge=parseInt(ie)),parseInt(ee)<parseInt(ye)?(U=parseInt(ee),Ee=parseInt(ye)):(U=parseInt(ye),Ee=parseInt(ee));for(let Te=Le;Te<=Ge;Te++)for(let Be=U;Be<=Ee;Be++)if(me.records[Be][Te]&&me.records[Be][Te].element.getAttribute("data-merged")){let Ue=parseInt(me.records[Be][Te].element.getAttribute("data-x")),Ve=parseInt(me.records[Be][Te].element.getAttribute("data-y")),Ze=parseInt(me.records[Be][Te].element.getAttribute("colspan")),et=parseInt(me.records[Be][Te].element.getAttribute("rowspan"));Ze>1&&(Ue<Le&&(Le=Ue),Ue+Ze>Ge&&(Ge=Ue+Ze-1)),et&&(Ve<U&&(U=Ve),Ve+et>Ee&&(Ee=Ve+et-1))}for(let Te=U;Te<=Ee;Te++)me.rows[Te].element.style.display!="none"&&(Me==null&&(Me=Te),Ae=Te);for(let Te=Le;Te<=Ge;Te++)for(let Be=U;Be<=Ee;Be++)me.options.columns&&me.options.columns[Te]&&me.options.columns[Te].type=="hidden"||(ze==null&&(ze=Te),$e=Te);if(ze||(ze=0),$e||($e=0),c.A.call(me,"onbeforeselection",me,ze,Me,$e,Ae,ke)===!1)return!1;let Re=me.resetSelection();me.selectedCell=[ie,ee,J,ye],me.records[ee][ie]&&me.records[ee][ie].element.classList.add("highlight-selected");for(let Te=Le;Te<=Ge;Te++)for(let Be=U;Be<=Ee;Be++)me.rows[Be].element.style.display!="none"&&me.records[Be][Te].element.style.display!="none"&&(me.records[Be][Te].element.classList.add("highlight"),me.highlighted.push(me.records[Be][Te]));for(let Te=ze;Te<=$e;Te++)me.options.columns&&me.options.columns[Te]&&me.options.columns[Te].type=="hidden"||!me.cols[Te].colElement.style||me.cols[Te].colElement.style.display=="none"||(me.records[Me]&&me.records[Me][Te]&&me.records[Me][Te].element.classList.add("highlight-top"),me.records[Ae]&&me.records[Ae][Te]&&me.records[Ae][Te].element.classList.add("highlight-bottom"),me.headers[Te].classList.add("selected"));for(let Te=Me;Te<=Ae;Te++)me.rows[Te]&&me.rows[Te].element.style.display!="none"&&(me.records[Te][ze].element.classList.add("highlight-left"),me.records[Te][$e].element.classList.add("highlight-right"),me.rows[Te].element.classList.add("selected"));me.selectedContainer=[ze,Me,$e,Ae],Re==0&&(c.A.call(me,"onfocus",me),f()),c.A.call(me,"onselection",me,ze,Me,$e,Ae,ke),T.call(me)},g=function(ie){let ee=this;if(!ee.selectedCell)return[];let J=[];for(let ye=Math.min(ee.selectedCell[0],ee.selectedCell[2]);ye<=Math.max(ee.selectedCell[0],ee.selectedCell[2]);ye++)ie&&ee.headers[ye].style.display=="none"||J.push(ye);return J},m=function(){let ie=this;ie.selectedCell&&ie.updateSelectionFromCoords(ie.selectedCell[0],ie.selectedCell[1],ie.selectedCell[2],ie.selectedCell[3])},w=function(){let ie=this;for(let ee=0;ee<ie.selection.length;ee++)ie.selection[ee].classList.remove("selection"),ie.selection[ee].classList.remove("selection-left"),ie.selection[ee].classList.remove("selection-right"),ie.selection[ee].classList.remove("selection-top"),ie.selection[ee].classList.remove("selection-bottom");ie.selection=[]},C=function(ie){return(ie=""+ie).length==1&&(ie="0"+ie),ie},I=function(ie,ee){let J=this,ye=J.getData(!0,!1),ke=J.selectedContainer,me=parseInt(ie.getAttribute("data-x")),Le=parseInt(ie.getAttribute("data-y")),Ge=parseInt(ee.getAttribute("data-x")),U=parseInt(ee.getAttribute("data-y")),Ee=[],ze,$e,Me=!1;ke[0]==me?(ze=Le<ke[1]?Le-ke[1]:1,$e=0):($e=me<ke[0]?me-ke[0]:1,ze=0);let Ae=0,Re=0;for(let Be=Le;Be<=U;Be++)if(!J.rows[Be]||J.rows[Be].element.style.display!="none"){ye[Re]==null&&(Re=0),Ae=0,ke[0]!=me&&($e=me<ke[0]?me-ke[0]:1);for(let Ue=me;Ue<=Ge;Ue++){if(J.records[Be][Ue]&&!J.records[Be][Ue].element.classList.contains("readonly")&&J.records[Be][Ue].element.style.display!="none"&&Me==0){if(!J.selection.length&&J.options.data[Be][Ue]!=""){Me=!0;continue}(ye[Re]==null||ye[Re][Ae]==null)&&(Ae=0);let Ve=ye[Re][Ae];if(Ve&&!ye[1]&&J.parent.config.autoIncrement!=0)if(!J.options.columns||!J.options.columns[Ue]||J.options.columns[Ue].type&&J.options.columns[Ue].type!="text"&&J.options.columns[Ue].type!="number"){if(J.options.columns&&J.options.columns[Ue]&&J.options.columns[Ue].type=="calendar"){let Ze=new Date(Ve);Ze.setDate(Ze.getDate()+ze),Ve=Ze.getFullYear()+"-"+C(parseInt(Ze.getMonth()+1))+"-"+C(Ze.getDate())+" 00:00:00"}}else if((""+Ve).substr(0,1)=="="){let Ze=Ve.match(/([A-Z]+[0-9]+)/g);if(Ze){let et=[];for(let ct=0;ct<Ze.length;ct++){let at=(0,b.vu)(Ze[ct],1);at[0]+=$e,at[1]+=ze,at[1]<0&&(at[1]=0);let kt=(0,b.t3)([at[0],at[1]]);kt!=Ze[ct]&&(et[Ze[ct]]=kt)}et&&(Ve=(0,o.yB)(Ve,et))}}else Ve==Number(Ve)&&(Ve=Number(Ve)+ze);Ee.push(o.k9.call(J,Ue,Be,Ve)),o.xF.call(J,Ue,Be,Ee)}Ae++,ke[0]!=me&&$e++}Re++,ze++}v.Dh.call(J,{action:"setValue",records:Ee,selection:J.selectedCell}),o.am.call(J);let Te=Ee.map((function(Be){return{x:Be.x,y:Be.y,value:Be.value,oldValue:Be.oldValue}}));c.A.call(J,"onafterchanges",J,Te)},L=function(ie){let ee,J,ye=0;if(!ie||ie.length===0)return ye;for(ee=0;ee<ie.length;ee++)J=ie.charCodeAt(ee),ye=(ye<<5)-ye+J,ye|=0;return ye},k=function(ie,ee,J){let ye=this;if(ie==1){if(ye.selectedCell&&(ee>=ye.selectedCell[1]&&ee<=ye.selectedCell[3]||J>=ye.selectedCell[1]&&J<=ye.selectedCell[3]))return void ye.resetSelection()}else if(ye.selectedCell&&(ee>=ye.selectedCell[0]&&ee<=ye.selectedCell[2]||J>=ye.selectedCell[0]&&J<=ye.selectedCell[2]))return void ye.resetSelection()},B=function(ie){let ee=this;if(!ee.selectedCell)return[];let J=[];for(let ye=Math.min(ee.selectedCell[1],ee.selectedCell[3]);ye<=Math.max(ee.selectedCell[1],ee.selectedCell[3]);ye++)ie&&ee.rows[ye].element.style.display=="none"||J.push(ye);return J},Y=function(){let ie=this;ie.selectedCell||(ie.selectedCell=[]),ie.selectedCell[0]=0,ie.selectedCell[1]=0,ie.selectedCell[2]=ie.headers.length-1,ie.selectedCell[3]=ie.records.length-1,ie.updateSelectionFromCoords(ie.selectedCell[0],ie.selectedCell[1],ie.selectedCell[2],ie.selectedCell[3])},P=function(){let ie=this;return ie.selectedCell?[Math.min(ie.selectedCell[0],ie.selectedCell[2]),Math.min(ie.selectedCell[1],ie.selectedCell[3]),Math.max(ie.selectedCell[0],ie.selectedCell[2]),Math.max(ie.selectedCell[1],ie.selectedCell[3])]:null},oe=function(ie){let ee=this,J=P.call(ee);if(!J)return[];let ye=[];for(let ke=J[1];ke<=J[3];ke++)for(let me=J[0];me<=J[2];me++)ie?ye.push((0,_.getCellNameFromCoords)(me,ke)):ye.push(ee.records[ke][me]);return ye},fe=function(){let ie=this,ee=P.call(ie);if(!ee)return"";let J=(0,_.getCellNameFromCoords)(ee[0],ee[1]),ye=(0,_.getCellNameFromCoords)(ee[2],ee[3]);return J===ye?ie.options.worksheetName+"!"+J:ie.options.worksheetName+"!"+J+":"+ye},re=function(ie,ee){let J=P.call(this);return ie>=J[0]&&ie<=J[2]&&ee>=J[1]&&ee<=J[3]},ge=function(){let ie=P.call(this);return ie?[ie]:[]}},392:function(n,p,r){r.d(p,{Ar:function(){return l},ll:function(){return T},nK:function(){return A}});var c=r(978),E=r(530);let _=function(a,f){f.options.editable!=0?a.classList.remove("jtoolbar-disabled"):a.classList.add("jtoolbar-disabled")},v=function(){let a=[],f=this,u=function(){return E.eN.call(f)};a.push({content:"undo",onclick:function(){u().undo()}}),a.push({content:"redo",onclick:function(){u().redo()}}),a.push({content:"save",onclick:function(){let m=u();m&&m.download()}}),a.push({type:"divisor"}),a.push({type:"select",width:"120px",options:["Default","Verdana","Arial","Courier New"],render:function(m){return'<span style="font-family:'+m+'">'+m+"</span>"},onchange:function(m,w,C,I,L){let k=u(),B=k.getSelected(!0);if(B){let Y=L?I:"";k.setStyle(Object.fromEntries(B.map((function(P){return[P,"font-family: "+Y]}))))}},updateState:function(m,w,C){_(C,u())}}),a.push({type:"select",width:"48px",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(m){return'<span style="font-size:'+m+'">'+m+"</span>"},onchange:function(m,w,C,I){let L=u(),k=L.getSelected(!0);k&&L.setStyle(Object.fromEntries(k.map((function(B){return[B,"font-size: "+I]}))))},updateState:function(m,w,C){_(C,u())}}),a.push({type:"select",options:["left","center","right","justify"],render:function(m){return'<i class="material-icons">format_align_'+m+"</i>"},onchange:function(m,w,C,I){let L=u(),k=L.getSelected(!0);k&&L.setStyle(Object.fromEntries(k.map((function(B){return[B,"text-align: "+I]}))))},updateState:function(m,w,C){_(C,u())}}),a.push({content:"format_bold",onclick:function(m,w,C){let I=u(),L=I.getSelected(!0);L&&I.setStyle(Object.fromEntries(L.map((function(k){return[k,"font-weight:bold"]}))))},updateState:function(m,w,C){_(C,u())}}),a.push({type:"color",content:"format_color_text",k:"color",updateState:function(m,w,C){_(C,u())}}),a.push({type:"color",content:"format_color_fill",k:"background-color",updateState:function(m,w,C,I){_(C,u())}});let g=["top","middle","bottom"];return a.push({type:"select",options:["vertical_align_top","vertical_align_center","vertical_align_bottom"],render:function(m){return'<i class="material-icons">'+m+"</i>"},value:1,onchange:function(m,w,C,I,L){let k=u(),B=k.getSelected(!0);B&&k.setStyle(Object.fromEntries(B.map((function(Y){return[Y,"vertical-align: "+g[L]]}))))},updateState:function(m,w,C){_(C,u())}}),a.push({content:"web",tooltip:jSuites.translate("Merge the selected cells"),onclick:function(){let m=u();if(m.selectedCell&&confirm(jSuites.translate("The merged cells will retain the value of the top-left cell only. Are you sure?"))){let w=[Math.min(m.selectedCell[0],m.selectedCell[2]),Math.min(m.selectedCell[1],m.selectedCell[3]),Math.max(m.selectedCell[0],m.selectedCell[2]),Math.max(m.selectedCell[1],m.selectedCell[3])],C=(0,c.getCellNameFromCoords)(w[0],w[1]);if(m.records[w[1]][w[0]].element.getAttribute("data-merged"))m.removeMerge(C);else{let I=w[2]-w[0]+1,L=w[3]-w[1]+1;I===1&&L===1||m.setMerge(C,I,L)}}},updateState:function(m,w,C){_(C,u())}}),a.push({type:"select",options:["border_all","border_outer","border_inner","border_horizontal","border_vertical","border_left","border_top","border_right","border_bottom","border_clear"],columns:5,render:function(m){return'<i class="material-icons">'+m+"</i>"},right:!0,onchange:function(m,w,C,I){let L=u();if(L.selectedCell){let k=[Math.min(L.selectedCell[0],L.selectedCell[2]),Math.min(L.selectedCell[1],L.selectedCell[3]),Math.max(L.selectedCell[0],L.selectedCell[2]),Math.max(L.selectedCell[1],L.selectedCell[3])],B=I;if(k){let Y=w.thickness||1,P=w.color||"black",oe=w.style||"solid";oe==="double"&&(Y+=2);let fe={},re=k[0],ge=k[1],ie=k[2],ee=k[3],J=function(ye,ke,me){let Le=["","","",""];Le[0]=(B==="border_top"||B==="border_outer")&&me===ge||(B==="border_inner"||B==="border_horizontal")&&me>ge||B==="border_all"?"border-top: "+Y+"px "+oe+" "+P:"border-top: ",Le[1]=B!=="border_all"&&B!=="border_right"&&B!=="border_outer"||ke!==ie?"border-right: ":"border-right: "+Y+"px "+oe+" "+P,Le[2]=B!=="border_all"&&B!=="border_bottom"&&B!=="border_outer"||me!==ee?"border-bottom: ":"border-bottom: "+Y+"px "+oe+" "+P,Le[3]=(B==="border_left"||B==="border_outer")&&ke===re||(B==="border_inner"||B==="border_vertical")&&ke>re||B==="border_all"?"border-left: "+Y+"px "+oe+" "+P:"border-left: ",fe[ye]=Le.join(";")};for(let ye=k[1];ye<=k[3];ye++)for(let ke=k[0];ke<=k[2];ke++)J((0,c.getCellNameFromCoords)(ke,ye),ke,ye),L.records[ye][ke].element.getAttribute("data-merged")&&J((0,c.getCellNameFromCoords)(k[0],k[1]),ke,ye);Object.keys(fe)&&L.setStyle(fe)}}},onload:function(m,w){let C=document.createElement("div"),I=document.createElement("div");C.appendChild(I);let L=jSuites.color(I,{closeOnChange:!1,onchange:function(Y,P){Y.parentNode.children[1].style.color=P,w.color=P}}),k=document.createElement("i");k.classList.add("material-icons"),k.innerHTML="color_lens",k.onclick=function(){L.open()},C.appendChild(k),m.children[1].appendChild(C),I=document.createElement("div"),jSuites.picker(I,{type:"select",data:[1,2,3,4,5],render:function(Y){return'<div style="height: '+Y+'px; width: 30px; background-color: black;"></div>'},onchange:function(Y,P,oe,fe){w.thickness=fe},width:"50px"}),m.children[1].appendChild(I);let B=document.createElement("div");jSuites.picker(B,{type:"select",data:["solid","dotted","dashed","double"],render:function(Y){return Y==="double"?'<div style="width: 30px; border-top: 3px '+Y+' black;"></div>':'<div style="width: 30px; border-top: 2px '+Y+' black;"></div>'},onchange:function(Y,P,oe,fe){w.style=fe},width:"50px"}),m.children[1].appendChild(B),I=document.createElement("div"),I.style.flex="1",m.children[1].appendChild(I)},updateState:function(m,w,C){_(C,u())}}),a.push({type:"divisor"}),a.push({content:"fullscreen",tooltip:"Toggle Fullscreen",onclick:function(m,w,C){C.children[0].textContent==="fullscreen"?(f.fullscreen(!0),C.children[0].textContent="fullscreen_exit"):(f.fullscreen(!1),C.children[0].textContent="fullscreen")},updateState:function(m,w,C,I){I.parent.config.fullscreen===!0?C.children[0].textContent="fullscreen_exit":C.children[0].textContent="fullscreen"}}),a},o=function(a){let f=this,u=a.items;for(let g=0;g<u.length;g++)u[g].tooltip&&(u[g].title=u[g].tooltip,delete u[g].tooltip),u[g].type=="select"?u[g].options?(u[g].data=u[g].options,delete u[g].options):(u[g].data=u[g].v,delete u[g].v,u[g].k&&!u[g].onchange&&(u[g].onchange=function(m,w,C){let I=E.eN.call(f),L=I.getSelected(!0);I.setStyle(Object.fromEntries(L.map((function(k){return[k,u[g].k+": "+C]}))))})):u[g].type=="color"&&(u[g].type="i",u[g].onclick=function(m,w,C){C.color||(jSuites.color(C,{onchange:function(I,L){let k=E.eN.call(f),B=k.getSelected(!0);k.setStyle(Object.fromEntries(B.map((function(Y){return[Y,u[g].k+": "+L]}))))},onopen:function(I){I.color.select("")}}),C.color.open())})},b=function(a){let f=this,u=document.createElement("div");return u.classList.add("jss_toolbar"),o.call(f,a),typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,g]){if(typeof g.toolbar=="function"){let m=g.toolbar(a);m&&(a=m)}})),jSuites.toolbar(u,a),u},A=function(a){a.parent.toolbar&&a.parent.toolbar.toolbar.update(a)},T=function(){let a=this;if(a.config.toolbar&&!a.toolbar){let f;Array.isArray(a.config.toolbar)?f={items:a.config.toolbar}:typeof a.config.toolbar=="object"?f=a.config.toolbar:(f={items:v.call(a)},typeof a.config.toolbar=="function"&&(f=a.config.toolbar(f))),a.toolbar=a.element.insertBefore(b.call(a,f),a.element.children[1])}},l=function(){let a=this;a.toolbar&&(a.toolbar.parentNode.removeChild(a.toolbar),delete a.toolbar)}}},__webpack_module_cache__={};function __webpack_require__(n){var p=__webpack_module_cache__[n];if(p!==void 0)return p.exports;var r=__webpack_module_cache__[n]={exports:{}};return __webpack_modules__[n](r,r.exports,__webpack_require__),r.exports}__webpack_require__.d=function(n,p){for(var r in p)__webpack_require__.o(p,r)&&!__webpack_require__.o(n,r)&&Object.defineProperty(n,r,{enumerable:!0,get:p[r]})},__webpack_require__.o=function(n,p){return Object.prototype.hasOwnProperty.call(n,p)},__webpack_require__.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})};var __webpack_exports__={};__webpack_require__.d(__webpack_exports__,{default:function(){return src}});let lib={jspreadsheet:{}};var libraryBase=lib,dispatch=__webpack_require__(805),internal=__webpack_require__(530),utils_history=__webpack_require__(911);let openEditor=function(n,p,r){let c=this,E=n.getAttribute("data-y"),_=n.getAttribute("data-x");dispatch.A.call(c,"oneditionstart",c,n,parseInt(_),parseInt(E)),_>0&&(c.records[E][_-1].element.style.overflow="hidden");let v=function(o){let b=n.getBoundingClientRect(),A=document.createElement(o);return A.style.width=b.width+"px",A.style.height=b.height-2+"px",A.style.minHeight=b.height-2+"px",n.classList.add("editor"),n.innerHTML="",n.appendChild(A),A};if(n.classList.contains("readonly")!=1){if(c.edition=[c.records[E][_].element,c.records[E][_].element.innerHTML,_,E],c.options.columns&&c.options.columns[_]&&typeof c.options.columns[_].type=="object")c.options.columns[_].type.openEditor(n,c.options.data[E][_],parseInt(_),parseInt(E),c,c.options.columns[_],r),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]);else if(!(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="hidden"))if(c.options.columns&&c.options.columns[_]&&(c.options.columns[_].type=="checkbox"||c.options.columns[_].type=="radio")){let o=!n.children[0].checked;c.setValue(n,o),c.edition=null}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="dropdown"){let o,b=c.options.data[E][_];c.options.columns[_].multiple&&!Array.isArray(b)&&(b=b.split(";")),o=typeof c.options.columns[_].filter=="function"?c.options.columns[_].filter(c.element,n,_,E,c.options.columns[_].source):c.options.columns[_].source;let A=[];if(o)for(let a=0;a<o.length;a++)A.push(o[a]);let T=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]);let l={data:A,multiple:!!c.options.columns[_].multiple,autocomplete:!!c.options.columns[_].autocomplete,opened:!0,value:b,width:"100%",height:T.style.minHeight,position:c.options.tableOverflow==1||c.parent.config.fullscreen==1,onclose:function(){closeEditor.call(c,n,!0)}};c.options.columns[_].options&&c.options.columns[_].options.type&&(l.type=c.options.columns[_].options.type),jSuites.dropdown(T,l)}else if(c.options.columns&&c.options.columns[_]&&(c.options.columns[_].type=="calendar"||c.options.columns[_].type=="color")){let o=c.options.data[E][_],b=v("input");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),b.value=o;let A=c.options.columns[_].options?{...c.options.columns[_].options}:{};if(c.options.tableOverflow!=1&&c.parent.config.fullscreen!=1||(A.position=!0),A.value=c.options.data[E][_],A.opened=!0,A.onclose=function(T,l){closeEditor.call(c,n,!0)},c.options.columns[_].type=="color"){jSuites.color(b,A);let T=n.getBoundingClientRect();A.position&&(b.nextSibling.children[1].style.top=T.top+T.height+"px",b.nextSibling.children[1].style.left=T.left+"px")}else A.format||(A.format="YYYY-MM-DD"),jSuites.calendar(b,A);b.focus()}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="html"){let o=c.options.data[E][_],b=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),b.style.position="relative";let A=document.createElement("div");A.classList.add("jss_richtext"),b.appendChild(A),jSuites.editor(A,{focus:!0,value:o});let T=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<T.bottom+l.height?A.style.top=T.bottom-(l.height+2)+"px":A.style.top=T.top+"px",window.innerWidth<T.left+l.width?A.style.left=T.right-(l.width+2)+"px":A.style.left=T.left+"px"}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="image"){let o=n.children[0],b=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),b.style.position="relative";let A=document.createElement("div");A.classList.add("jclose"),o&&o.src&&A.appendChild(o),b.appendChild(A),jSuites.image(A,c.options.columns[_]);let T=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<T.bottom+l.height?A.style.top=T.top-(l.height+2)+"px":A.style.top=T.top+"px",A.style.left=T.left+"px"}else{let o=p==1?"":c.options.data[E][_],b;b=c.options.columns&&c.options.columns[_]&&c.options.columns[_].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[_]&&c.options.columns[_].wordWrap==1)?v("input"):v("textarea"),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),b.focus(),b.value=o;let A=c.options.columns&&c.options.columns[_];if(!(0,internal.dw)(o)&&A){let T=(0,internal.rS)(A);if(T){if(!A.disabledMaskOnEdition)if(A.mask){let l=A.mask.split(";");b.setAttribute("data-mask",l[0])}else A.locale&&b.setAttribute("data-locale",A.locale);T.input=b,b.mask=T,jSuites.mask.render(o,T,!1)}}b.onblur=function(){closeEditor.call(c,n,!0)},b.scrollLeft=b.scrollWidth}}},closeEditor=function(n,p){let r=this,c=parseInt(n.getAttribute("data-x")),E=parseInt(n.getAttribute("data-y")),_;if(p==1){if(r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object")_=r.options.columns[c].type.closeEditor(n,p,parseInt(c),parseInt(E),r,r.options.columns[c]);else if(!(r.options.columns&&r.options.columns[c]&&(r.options.columns[c].type=="checkbox"||r.options.columns[c].type=="radio"||r.options.columns[c].type=="hidden")))if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown")_=n.children[0].dropdown.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar")_=n.children[0].calendar.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color")_=n.children[0].color.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="html")_=n.children[0].children[0].editor.getData();else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="image"){let v=n.children[0].children[0].children[0];_=v&&v.tagName=="IMG"?v.src:""}else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="numeric")_=n.children[0].value,(""+_).substr(0,1)!="="&&_==""&&(_=r.options.columns[c].allowEmpty?"":0),n.children[0].onblur=null;else{_=n.children[0].value,n.children[0].onblur=null;let v=r.options.columns&&r.options.columns[c];if(v){let o=(0,internal.rS)(v);if(o&&_!==""&&!(0,internal.dw)(_)&&typeof _!="number"){let b=jSuites.mask.extract(_,o,!0);b&&b.value!==""&&(_=b.value)}}}r.options.data[E][c]==_?n.innerHTML=r.edition[1]:r.setValue(n,_)}else r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object"?r.options.columns[c].type.closeEditor(n,p,parseInt(c),parseInt(E),r,r.options.columns[c]):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown"?n.children[0].dropdown.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar"?n.children[0].calendar.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color"?n.children[0].color.close(!0):n.children[0].onblur=null,n.innerHTML=r.edition&&r.edition[1]?r.edition[1]:"";dispatch.A.call(r,"oneditionend",r,n,c,E,_,p),n.classList.remove("editor"),r.edition=null},setCheckRadioValue=function(){let n=this,p=[],r=Object.keys(n.highlighted);for(let c=0;c<r.length;c++){let E=n.highlighted[c].element.getAttribute("data-x"),_=n.highlighted[c].element.getAttribute("data-y");n.options.columns[E].type!="checkbox"&&n.options.columns[E].type!="radio"||p.push(internal.k9.call(n,E,_,!n.options.data[_][E]))}if(p.length){utils_history.Dh.call(n,{action:"setValue",records:p,selection:n.selectedCell});let c=p.map((function(E){return{x:E.x,y:E.y,value:E.value,oldValue:E.oldValue}}));dispatch.A.call(n,"onafterchanges",n,c)}};var lazyLoading=__webpack_require__(497);let upGet=function(n,p){let r=this;n=parseInt(n);for(let c=(p=parseInt(p))-1;c>=0;c--)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[p][n].element)continue;p=c;break}return p},upVisible=function(n,p){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),p==0){for(let _=0;_<E;_++)if(r.records[_][c].element.style.display!="none"&&r.rows[_].element.style.display!="none"){E=_;break}}else E=upGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},up=function(n,p){let r=this;if(n?r.selectedCell[3]>0&&upVisible.call(r,1,p?0:1):(r.selectedCell[1]>0&&upVisible.call(r,0,p?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)if(r.selectedCell[1]==0||r.selectedCell[3]==0)lazyLoading.wu.call(r,0),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else if(lazyLoading.AG.call(r))r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else{let c=parseInt(r.tbody.firstChild.getAttribute("data-y"));r.selectedCell[1]-c<30&&(lazyLoading.G_.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]))}else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,1)},rightGet=function(n,p){let r=this;n=parseInt(n),p=parseInt(p);for(let c=n+1;c<r.headers.length;c++)if(r.records[p][c].element.style.display!="none"){if(r.records[p][c].element.getAttribute("data-merged")&&r.records[p][c].element==r.records[p][n].element)continue;n=c;break}return n},rightVisible=function(n,p){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),p==0){for(let _=r.headers.length-1;_>c;_--)if(r.records[E][_].element.style.display!="none"){c=_;break}}else c=rightGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},right=function(n,p){let r=this;n?r.selectedCell[2]<r.headers.length-1&&rightVisible.call(r,1,p?0:1):(r.selectedCell[0]<r.headers.length-1&&rightVisible.call(r,0,p?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,2)},downGet=function(n,p){let r=this;n=parseInt(n);for(let c=(p=parseInt(p))+1;c<r.rows.length;c++)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[p][n].element)continue;p=c;break}return p},downVisible=function(n,p){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),p==0){for(let _=r.rows.length-1;_>E;_--)if(r.records[_][c].element.style.display!="none"&&r.rows[_].element.style.display!="none"){E=_;break}}else E=downGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},down=function(n,p){let r=this;if(n?r.selectedCell[3]<r.records.length-1&&downVisible.call(r,1,p?0:1):(r.selectedCell[1]<r.records.length-1&&downVisible.call(r,0,p?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)r.selectedCell[1]==r.records.length-1||r.selectedCell[3]==r.records.length-1?(lazyLoading.wu.call(r,-1),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3])):lazyLoading.AG.call(r)?r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]):parseInt(r.tbody.lastChild.getAttribute("data-y"))-r.selectedCell[3]<30&&(lazyLoading.p6.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]));else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,3)},leftGet=function(n,p){let r=this;n=parseInt(n),p=parseInt(p);for(let c=n-1;c>=0;c--)if(r.records[p][c].element.style.display!="none"){if(r.records[p][c].element.getAttribute("data-merged")&&r.records[p][c].element==r.records[p][n].element)continue;n=c;break}return n},leftVisible=function(n,p){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),p==0){for(let _=0;_<c;_++)if(r.records[E][_].element.style.display!="none"){c=_;break}}else c=leftGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},left=function(n,p){let r=this;n?r.selectedCell[2]>0&&leftVisible.call(r,1,p?0:1):(r.selectedCell[0]>0&&leftVisible.call(r,0,p?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,0)},first=function(n,p){let r=this;if(n?p?r.selectedCell[3]=0:leftVisible.call(r,1,0):(p?r.selectedCell[1]=0:leftVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=0&&r.selectedCell[3]!=0){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,0);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,1)},last=function(n,p){let r=this;if(n?p?r.selectedCell[3]=r.records.length-1:rightVisible.call(r,1,0):(p?r.selectedCell[1]=r.records.length-1:rightVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=r.records.length-1&&r.selectedCell[3]!=r.records.length-1){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,-1);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,3)};var merges=__webpack_require__(910),selection=__webpack_require__(657),helpers=__webpack_require__(978),internalHelpers=__webpack_require__(689);let copy=function(n,p,r,c,E,_,v){let o=this;p||(p="	");let b=new RegExp(p,"ig"),A=[],T=[],l=[],a=[],f=[],u=o.options.data[0].length,g=o.options.data.length,m="",w=!1,C="",I="",L=0,k=0,B=0,Y=0,P=!0;for(let re=0;re<g;re++)for(let ge=0;ge<u;ge++)n&&!o.records[re][ge].element.classList.contains("highlight")||(B<=ge&&(B=ge),Y<=re&&(Y=re));if(u===B+1&&Y+1,E&&(o.parent.config.includeHeadersOnDownload==1||c)){if(o.options.nestedHeaders&&o.options.nestedHeaders.length>0){m=o.options.nestedHeaders;for(let re=0;re<m.length;re++){let ge=[];for(let ie=0;ie<m[re].length;ie++){let ee=parseInt(m[re][ie].colspan);ge.push(m[re][ie].title);for(let J=0;J<ee-1;J++)ge.push("")}I+=ge.join(p)+`\r
`}}w=!0}o.style=[];for(let re=0;re<g;re++){T=[],l=[];for(let ge=0;ge<u;ge++)if(!n||o.records[re][ge].element.classList.contains("highlight")){w==1&&A.push(o.headers[ge].textContent);let ie,ee=o.options.data[re][ge];ee.match&&(ee.match(b)||ee.match(/,/g)||ee.match(/\n/)||ee.match(/\"/))&&(ee=ee.replace(new RegExp('"',"g"),'""'),ee='"'+ee+'"'),T.push(ee),o.options.columns&&o.options.columns[ge]&&(o.options.columns[ge].type=="checkbox"||o.options.columns[ge].type=="radio")?ie=ee:(ie=o.records[re][ge].element.innerHTML,ie.match&&(ie.match(b)||ie.match(/,/g)||ie.match(/\n/)||ie.match(/\"/))&&(ie=ie.replace(new RegExp('"',"g"),'""'),ie='"'+ie+'"')),l.push(ie),m=o.records[re][ge].element.getAttribute("style"),m=m.replace("display: none;",""),o.style.push(m||"")}T.length&&(w&&(L=T.length,a.push(A.join(p))),a.push(T.join(p))),l.length&&(k++,w&&(f.push(A.join(p)),w=!1),f.push(l.join(p)))}u==L&&g==k&&(C=I);let oe=C+a.join(`\r
`),fe=C+f.join(`\r
`);if(!r){let re=[Math.min(o.selectedCell[0],o.selectedCell[2]),Math.min(o.selectedCell[1],o.selectedCell[3]),Math.max(o.selectedCell[0],o.selectedCell[2]),Math.max(o.selectedCell[1],o.selectedCell[3])],ge=dispatch.A.call(o,"oncopy",o,re,fe,_);if(ge)fe=ge;else if(ge===!1)return!1;o.textarea.value=fe,o.textarea.select(),document.execCommand("copy")}if(o.data=v==1?fe:oe,o.hashString=selection.tW.call(o,o.data),!r&&(selection.kA.call(o),o.highlighted))for(let re=0;re<o.highlighted.length;re++)o.highlighted[re].element.classList.add("copying"),o.highlighted[re].element.classList.contains("highlight-left")&&o.highlighted[re].element.classList.add("copying-left"),o.highlighted[re].element.classList.contains("highlight-right")&&o.highlighted[re].element.classList.add("copying-right"),o.highlighted[re].element.classList.contains("highlight-top")&&o.highlighted[re].element.classList.add("copying-top"),o.highlighted[re].element.classList.contains("highlight-bottom")&&o.highlighted[re].element.classList.add("copying-bottom");return o.data},paste=function(n,p,r){let c=this,E=(0,selection.tW)(r),_=E==c.hashString?c.style:null;E==c.hashString&&(r=c.data),r=(0,helpers.parseCSV)(r,"	");let v=c.selectedCell[2]-n+1,o=c.selectedCell[3]-p+1,b=r[0].length;if(v>1&Number.isInteger(v/b)){let l=v/b;if(_){let f=[];for(let u=0;u<_.length;u+=b){let g=_.slice(u,u+b);for(let m=0;m<l;m++)f.push(...g)}_=f}r=r.map((function(f,u){return Array.apply(null,{length:l*f.length}).map((function(m,w){return f[w%f.length]}))}))}let A=r.length;if(o>1&Number.isInteger(o/A)){let l=o/A;if(_){let f=[];for(let u=0;u<l;u++)f.push(..._);_=f}r=Array.apply(null,{length:l*A}).map((function(f,u){return r[u%A]}))}let T=dispatch.A.call(c,"onbeforepaste",c,r.map((function(l){return l.map((function(a){return{value:a}}))})),n,p);if(T===!1)return!1;if(T&&(r=T),n!=null&&p!=null&&r){let l=0,a=0,f=[],u={},g={},m=0,w=parseInt(n),C=parseInt(p),I=null,L=c.headers.slice(w).filter((ge=>ge.style.display==="none")).length,k=w+L+r[0].length,B=c.headers.length;k>B&&(c.skipUpdateTableReferences=!0,c.insertColumn(k-B));let Y=c.rows.slice(C).filter((ge=>ge.element.style.display==="none")).length,P=C+Y+r.length,oe=c.rows.length;for(P>oe&&(c.skipUpdateTableReferences=!0,c.insertRow(P-oe)),c.skipUpdateTableReferences&&(c.skipUpdateTableReferences=!1,internal.o8.call(c));I=r[a];){for(l=0,w=parseInt(n);I[l]!=null;){let ge=I[l];c.options.columns&&c.options.columns[l]&&c.options.columns[l].type=="calendar"&&(ge=jSuites.calendar.extractDateFromString(ge,c.options.columns[l].options&&c.options.columns[l].options.format||"YYYY-MM-DD"));let ie=internal.k9.call(c,w,C,ge);if(f.push(ie),internal.xF.call(c,w,C,f),_&&_[m]){let ee=(0,internalHelpers.t3)([w,C]);u[ee]=_[m],g[ee]=c.getStyle(ee),c.records[C][w].element.setAttribute("style",_[m]),m++}if(l++,I[l]!=null){if(w>=c.headers.length-1){if(c.options.allowInsertColumn==0)break;c.insertColumn()}w=rightGet.call(c,w,C)}}if(a++,r[a]){if(C>=c.rows.length-1){if(c.options.allowInsertRow==0)break;c.insertRow()}C=downGet.call(c,n,C)}}selection.AH.call(c,n,p,w,C),utils_history.Dh.call(c,{action:"setValue",records:f,selection:c.selectedCell,newStyle:u,oldStyle:g}),internal.am.call(c);let fe=[];for(let ge=0;ge<r.length;ge++)for(let ie=0;ie<r[ge].length;ie++)fe.push({x:ie+n,y:ge+p,value:r[ge][ie]});dispatch.A.call(c,"onpaste",c,fe);let re=f.map((function(ge){return{x:ge.x,y:ge.y,value:ge.value,oldValue:ge.oldValue}}));dispatch.A.call(c,"onafterchanges",c,re)}(0,selection.kA)()};var filter=__webpack_require__(829),footer=__webpack_require__(160);let getNumberOfColumns=function(){let n=this,p=n.options.columns&&n.options.columns.length||0;if(n.options.data&&n.options.data[0]!==void 0){let r=Object.keys(n.options.data[0]);r.length>p&&(p=r.length)}return n.options.minDimensions&&n.options.minDimensions[0]>p&&(p=n.options.minDimensions[0]),p},createCellHeader=function(n){let p=this,r=p.options.columns&&p.options.columns[n]&&p.options.columns[n].width||p.options.defaultColWidth||100,c=p.options.columns&&p.options.columns[n]&&p.options.columns[n].align||p.options.defaultColAlign||"center";p.headers[n]=document.createElement("td"),p.headers[n].textContent=p.options.columns&&p.options.columns[n]&&p.options.columns[n].title||(0,helpers.getColumnName)(n),p.headers[n].setAttribute("data-x",n),p.headers[n].style.textAlign=c,p.options.columns&&p.options.columns[n]&&p.options.columns[n].title&&p.headers[n].setAttribute("title",p.headers[n].innerText),p.options.columns&&p.options.columns[n]&&p.options.columns[n].id&&p.headers[n].setAttribute("id",p.options.columns[n].id);let E=document.createElement("col");E.setAttribute("width",r),p.cols[n]={colElement:E,x:n},p.options.columns&&p.options.columns[n]&&p.options.columns[n].type=="hidden"&&(p.headers[n].style.display="none",E.style.display="none")},insertColumn=function(n,p,r,c){let E=this;if(E.options.allowInsertColumn!=0){let _,v=[];Array.isArray(n)?(_=1,n&&(v=n)):_=typeof n=="number"?n:1,r=!!r;let o=Math.max(E.options.columns.length,...E.options.data.map((function(w){return w.length})))-1;(p==null||p>=parseInt(o)||p<0)&&(p=o),c||(c=[]);for(let w=0;w<_;w++)c[w]||(c[w]={});let b=[];if(Array.isArray(n)){let w=[];for(let I=0;I<E.options.data.length;I++)w.push(I<n.length?n[I]:"");let C={column:p+(r?0:1),options:Object.assign({},c[0]),data:w};b.push(C)}else for(let w=0;w<n;w++){let C={column:p+w+(r?0:1),options:Object.assign({},c[w])};b.push(C)}if(dispatch.A.call(E,"onbeforeinsertcolumn",E,b)===!1)return!1;if(E.options.mergeCells&&Object.keys(E.options.mergeCells).length>0&&merges.Lt.call(E,p,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;E.destroyMerge()}let A=r?p:p+1;E.options.columns=(0,internalHelpers.Hh)(E.options.columns,A,c);let T=E.headers.splice(A),l=E.cols.splice(A),a=[],f=[],u=[],g=[],m=[];for(let w=A;w<_+A;w++)createCellHeader.call(E,w),E.headerContainer.insertBefore(E.headers[w],E.headerContainer.children[w+1]),E.colgroupContainer.insertBefore(E.cols[w].colElement,E.colgroupContainer.children[w+1]),a.push(E.headers[w]),f.push(E.cols[w]);if(E.options.footers)for(let w=0;w<E.options.footers.length;w++){m[w]=[];for(let C=0;C<_;C++)m[w].push("");E.options.footers[w].splice(A,0,m[w])}for(let w=0;w<E.options.data.length;w++){let C=E.options.data[w].splice(A),I=E.records[w].splice(A);g[w]=[],u[w]=[];for(let L=A;L<_+A;L++){let k=v[w]?v[w]:"";E.options.data[w][L]=k;let B=internal.P9.call(E,L,w,E.options.data[w][L]);E.records[w][L]={element:B,y:w},E.rows[w]&&E.rows[w].element.insertBefore(B,E.rows[w].element.children[L+1]),E.options.columns&&E.options.columns[L]&&typeof E.options.columns[L].render=="function"&&E.options.columns[L].render(B,k,parseInt(L),parseInt(w),E,E.options.columns[L]),g[w].push(k),u[w].push({element:B,x:L,y:w})}Array.prototype.push.apply(E.options.data[w],C),Array.prototype.push.apply(E.records[w],I)}Array.prototype.push.apply(E.headers,T),Array.prototype.push.apply(E.cols,l);for(let w=A;w<E.cols.length;w++)E.cols[w].x=w;for(let w=0;w<E.records.length;w++)for(let C=0;C<E.records[w].length;C++)E.records[w][C].x=C;if(E.options.nestedHeaders&&E.options.nestedHeaders.length>0&&E.options.nestedHeaders[0]&&E.options.nestedHeaders[0][0])for(let w=0;w<E.options.nestedHeaders.length;w++){let C=parseInt(E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan)+_;E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan=C,E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("colspan",C);let I=E.thead.children[w].children[E.thead.children[w].children.length-1].getAttribute("data-column");I=I.split(",");for(let L=A;L<_+A;L++)I.push(L);E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("data-column",I)}utils_history.Dh.call(E,{action:"insertColumn",columnNumber:p,numOfColumns:_,insertBefore:r,columns:c,headers:a,cols:f,records:u,footers:m,data:g}),internal.o8.call(E),dispatch.A.call(E,"oninsertcolumn",E,b)}},moveColumn=function(n,p){let r=this;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0){let _;if(_=n>p?1:0,merges.Lt.call(r,n).length||merges.Lt.call(r,p,_).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}}if((n=parseInt(n))>(p=parseInt(p))){r.headerContainer.insertBefore(r.headers[n],r.headers[p]),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[p].colElement);for(let _=0;_<r.rows.length;_++)r.rows[_].element.insertBefore(r.records[_][n].element,r.records[_][p].element)}else{r.headerContainer.insertBefore(r.headers[n],r.headers[p].nextSibling),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[p].colElement.nextSibling);for(let _=0;_<r.rows.length;_++)r.rows[_].element.insertBefore(r.records[_][n].element,r.records[_][p].element.nextSibling)}r.options.columns.splice(p,0,r.options.columns.splice(n,1)[0]),r.headers.splice(p,0,r.headers.splice(n,1)[0]),r.cols.splice(p,0,r.cols.splice(n,1)[0]);let c=Math.min(n,p),E=Math.max(n,p);for(let _=0;_<r.rows.length;_++)r.options.data[_].splice(p,0,r.options.data[_].splice(n,1)[0]),r.records[_].splice(p,0,r.records[_].splice(n,1)[0]);for(let _=c;_<=E;_++)r.cols[_].x=_;for(let _=0;_<r.records.length;_++)for(let v=c;v<=E;v++)r.records[_][v].x=v;if(r.options.footers)for(let _=0;_<r.options.footers.length;_++)r.options.footers[_].splice(p,0,r.options.footers[_].splice(n,1)[0]);utils_history.Dh.call(r,{action:"moveColumn",oldValue:n,newValue:p}),internal.o8.call(r),dispatch.A.call(r,"onmovecolumn",r,n,p,1)},deleteColumn=function(n,p){let r=this;if(r.options.allowDeleteColumn!=0)if(r.headers.length>1){if(n==null){let _=r.getSelectedColumns(!0);_.length?(n=parseInt(_[0]),p=parseInt(_.length)):(n=r.headers.length-1,p=1)}let c=r.options.data[0].length-1;(n==null||n>c||n<0)&&(n=c),p||(p=1),p>r.options.data[0].length-n&&(p=r.options.data[0].length-n);let E=[];for(let _=0;_<p;_++)E.push(_+n);if(dispatch.A.call(r,"onbeforedeletecolumn",r,E)===!1)return!1;if(parseInt(n)>-1){let _=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let a=n;a<n+p;a++)merges.Lt.call(r,a,null).length&&(_=!0);if(_){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}let v=r.options.columns?r.options.columns.splice(n,p):void 0;for(let a=n;a<n+p;a++)r.cols[a].colElement.className="",r.headers[a].className="",r.cols[a].colElement.parentNode.removeChild(r.cols[a].colElement),r.headers[a].parentNode.removeChild(r.headers[a]);let o=r.headers.splice(n,p),b=r.cols.splice(n,p),A=[],T=[],l=[];for(let a=0;a<r.options.data.length;a++)for(let f=n;f<n+p;f++)r.records[a][f].element.className="",r.records[a][f].element.parentNode.removeChild(r.records[a][f].element);for(let a=0;a<r.options.data.length;a++)T[a]=r.options.data[a].splice(n,p),A[a]=r.records[a].splice(n,p);for(let a=n;a<r.cols.length;a++)r.cols[a].x=a;for(let a=0;a<r.records.length;a++)for(let f=n;f<r.records[a].length;f++)r.records[a][f].x=f;if(r.options.footers)for(let a=0;a<r.options.footers.length;a++)l[a]=r.options.footers[a].splice(n,p);if(selection.at.call(r,0,n,n+p-1),r.options.nestedHeaders&&r.options.nestedHeaders.length>0&&r.options.nestedHeaders[0]&&r.options.nestedHeaders[0][0])for(let a=0;a<r.options.nestedHeaders.length;a++){let f=parseInt(r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan)-p;r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan=f,r.thead.children[a].children[r.thead.children[a].children.length-1].setAttribute("colspan",f)}utils_history.Dh.call(r,{action:"deleteColumn",columnNumber:n,numOfColumns:p,insertBefore:1,columns:v,headers:o,cols:b,records:A,footers:l,data:T}),internal.o8.call(r),dispatch.A.call(r,"ondeletecolumn",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last column")},getWidth=function(n){let p=this,r;if(n===void 0){r=[];for(let c=0;c<p.headers.length;c++)r.push(p.options.columns&&p.options.columns[c]&&p.options.columns[c].width||p.options.defaultColWidth||100)}else r=parseInt(p.cols[n].colElement.getAttribute("width"));return r},setWidth=function(n,p,r){let c=this;if(p){if(Array.isArray(n)){r||(r=[]);for(let E=0;E<n.length;E++){r[E]||(r[E]=parseInt(c.cols[n[E]].colElement.getAttribute("width")));let _=Array.isArray(p)&&p[E]?p[E]:p;c.cols[n[E]].colElement.setAttribute("width",_),c.options.columns||(c.options.columns=[]),c.options.columns[n[E]]||(c.options.columns[n[E]]={}),c.options.columns[n[E]].width=_}}else r||(r=parseInt(c.cols[n].colElement.getAttribute("width"))),c.cols[n].colElement.setAttribute("width",p),c.options.columns||(c.options.columns=[]),c.options.columns[n]||(c.options.columns[n]={}),c.options.columns[n].width=p;utils_history.Dh.call(c,{action:"setWidth",column:n,oldValue:r,newValue:p}),dispatch.A.call(c,"onresizecolumn",c,n,p,r),selection.Aq.call(c)}},showColumn=function(n){let p=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];p.headers[c].style.display="",p.cols[c].colElement.style.display="",p.filter&&p.filter.children.length>c+1&&(p.filter.children[c+1].style.display="");for(let E=0;E<p.options.data.length;E++)p.records[E][c].element.style.display=""}p.options.footers&&footer.e.call(p),p.resetSelection()},hideColumn=function(n){let p=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];p.headers[c].style.display="none",p.cols[c].colElement.style.display="none",p.filter&&p.filter.children.length>c+1&&(p.filter.children[c+1].style.display="none");for(let E=0;E<p.options.data.length;E++)p.records[E][c].element.style.display="none"}p.options.footers&&footer.e.call(p),p.resetSelection()},getColumnData=function(n,p){let r=this,c=[];for(let E=0;E<r.options.data.length;E++)p?c.push(r.records[E][n].element.innerHTML):c.push(r.options.data[E][n]);return c},setColumnData=function(n,p,r){let c=this;for(let E=0;E<c.rows.length;E++){let _=(0,internalHelpers.t3)([n,E]);p[E]!=null&&c.setValue(_,p[E],r)}},createRow=function(n,p){let r=this;r.records[n]||(r.records[n]=[]),p||(p=r.options.data[n]);let c={element:document.createElement("tr"),y:n};r.rows[n]=c,c.element.setAttribute("data-y",n);let E=null;r.options.defaultRowHeight&&(c.element.style.height=r.options.defaultRowHeight+"px"),r.options.rows&&r.options.rows[n]&&(r.options.rows[n].height&&(c.element.style.height=r.options.rows[n].height),r.options.rows[n].title&&(E=r.options.rows[n].title)),E||(E=parseInt(n+1));let _=document.createElement("td");_.innerHTML=E,_.setAttribute("data-y",n),_.className="jss_row",c.element.appendChild(_);let v=getNumberOfColumns.call(r);for(let o=0;o<v;o++)r.records[n][o]={element:internal.P9.call(this,o,n,p[o]),x:o,y:n},c.element.appendChild(r.records[n][o].element),r.options.columns&&r.options.columns[o]&&typeof r.options.columns[o].render=="function"&&r.options.columns[o].render(r.records[n][o].element,p[o],parseInt(o),parseInt(n),r,r.options.columns[o]);return c},insertRow=function(n,p,r){let c=this;if(c.options.allowInsertRow!=0){let E,_=[];Array.isArray(n)?(E=1,n&&(_=n)):E=n!==void 0?n:1,r=!!r;let v=c.options.data.length-1;(p==null||p>=parseInt(v)||p<0)&&(p=v);let o=[];for(let g=0;g<E;g++){let m=[];for(let w=0;w<c.options.columns.length;w++)m[w]=_[w]?_[w]:"";o.push({row:g+p+(r?0:1),data:m})}if(dispatch.A.call(c,"onbeforeinsertrow",c,o)===!1)return!1;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0&&merges.D0.call(c,p,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}let b=r?p:p+1,A=c.records.splice(b),T=c.options.data.splice(b),l=c.rows.splice(b),a=[],f=[],u=[];for(let g=b;g<E+b;g++){c.options.data[g]=[];for(let w=0;w<c.options.columns.length;w++)c.options.data[g][w]=_[w]?_[w]:"";let m=createRow.call(c,g,c.options.data[g]);l[0]?Array.prototype.indexOf.call(c.tbody.children,l[0].element)>=0&&c.tbody.insertBefore(m.element,l[0].element):Array.prototype.indexOf.call(c.tbody.children,c.rows[p].element)>=0&&c.tbody.appendChild(m.element),a.push([...c.records[g]]),f.push([...c.options.data[g]]),u.push(m)}Array.prototype.push.apply(c.records,A),Array.prototype.push.apply(c.options.data,T),Array.prototype.push.apply(c.rows,l);for(let g=b;g<c.rows.length;g++)c.rows[g].y=g;for(let g=b;g<c.records.length;g++)for(let m=0;m<c.records[g].length;m++)c.records[g][m].y=g;c.options.pagination>0&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"insertRow",rowNumber:p,numOfRows:E,insertBefore:r,rowRecords:a,rowData:f,rowNode:u}),internal.o8.call(c),dispatch.A.call(c,"oninsertrow",c,o)}},moveRow=function(n,p,r){let c=this;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0){let v;if(v=n>p?1:0,merges.D0.call(c,n).length||merges.D0.call(c,p,v).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}r||(Array.prototype.indexOf.call(c.tbody.children,c.rows[p].element)>=0?n>p?c.tbody.insertBefore(c.rows[n].element,c.rows[p].element):c.tbody.insertBefore(c.rows[n].element,c.rows[p].element.nextSibling):c.tbody.removeChild(c.rows[n].element)),c.rows.splice(p,0,c.rows.splice(n,1)[0]),c.records.splice(p,0,c.records.splice(n,1)[0]),c.options.data.splice(p,0,c.options.data.splice(n,1)[0]);let E=Math.min(n,p),_=Math.max(n,p);for(let v=E;v<=_;v++)c.rows[v].y=v;for(let v=E;v<=_;v++)for(let o=0;o<c.records[v].length;o++)c.records[v][o].y=v;c.options.pagination>0&&c.tbody.children.length!=c.options.pagination&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"moveRow",oldValue:n,newValue:p}),internal.o8.call(c),dispatch.A.call(c,"onmoverow",c,parseInt(n),parseInt(p),1)},deleteRow=function(n,p){let r=this;if(r.options.allowDeleteRow!=0)if(r.options.allowDeletingAllRows==1||r.options.data.length>1){if(n==null){let _=selection.R5.call(r);_.length===0?(n=r.options.data.length-1,p=1):(n=_[0],p=_.length)}let c=r.options.data.length-1;(n==null||n>c||n<0)&&(n=c),p||(p=1),n+p>=r.options.data.length&&(p=r.options.data.length-n);let E=[];for(let _=0;_<p;_++)E.push(_+n);if(dispatch.A.call(r,"onbeforedeleterow",r,E)===!1)return!1;if(parseInt(n)>-1){let _=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let A=n;A<n+p;A++)merges.D0.call(r,A,!1).length&&(_=!0);if(_){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}if(r.options.search==1){if(r.results&&r.results.length!=r.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;r.resetSearch()}r.results=null}r.options.allowDeletingAllRows!=1&&c+1===p&&(p--,console.error("Jspreadsheet: It is not possible to delete the last row"));for(let A=n;A<n+p;A++)Array.prototype.indexOf.call(r.tbody.children,r.rows[A].element)>=0&&(r.rows[A].element.className="",r.rows[A].element.parentNode.removeChild(r.rows[A].element));let v=r.records.splice(n,p),o=r.options.data.splice(n,p),b=r.rows.splice(n,p);for(let A=n;A<r.rows.length;A++)r.rows[A].y=A;for(let A=n;A<r.records.length;A++)for(let T=0;T<r.records[A].length;T++)r.records[A][T].y=A;r.options.pagination>0&&r.tbody.children.length!=r.options.pagination&&r.page(r.pageNumber),selection.at.call(r,1,n,n+p-1),utils_history.Dh.call(r,{action:"deleteRow",rowNumber:n,numOfRows:p,insertBefore:1,rowRecords:v,rowData:o,rowNode:b}),internal.o8.call(r),dispatch.A.call(r,"ondeleterow",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last row")},getHeight=function(n){let p=this,r;if(n===void 0){r=[];for(let c=0;c<p.rows.length;c++){let E=p.rows[c].element.style.height;E&&(r[c]=E)}}else typeof n=="object"&&(n=$(n).getAttribute("data-y")),r=p.rows[n].element.style.height;return r},setHeight=function(n,p,r){let c=this;p>0&&(r||(r=c.rows[n].element.getAttribute("height"))||(r=c.rows[n].element.getBoundingClientRect().height),p=parseInt(p),c.rows[n].element.style.height=p+"px",c.options.rows||(c.options.rows=[]),c.options.rows[n]||(c.options.rows[n]={}),c.options.rows[n].height=p,utils_history.Dh.call(c,{action:"setHeight",row:n,oldValue:r,newValue:p}),dispatch.A.call(c,"onresizerow",c,n,p,r),selection.Aq.call(c))},showRow=function(n){let p=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){p.rows[r].element.style.display=""}))},hideRow=function(n){let p=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){p.rows[r].element.style.display="none"}))},getRowData=function(n,p){return p?this.records[n].map((function(r){return r.element.innerHTML})):this.options.data[n]},setRowData=function(n,p,r){let c=this;for(let E=0;E<c.headers.length;E++){let _=(0,internalHelpers.t3)([E,n]);p[E]!=null&&c.setValue(_,p[E],r)}};var version={version:"5.0.0",host:"https://bossanova.uk/jspreadsheet",license:"MIT",print:function(){return[["Jspreadsheet CE",this.version,this.host,this.license].join(`\r
`)]}};let getElement=function(n){let p=0,r=0;return(function c(E){E.className&&(E.classList.contains("jss_container")&&(r=E),E.classList.contains("jss_spreadsheet")&&(r=E.querySelector(":scope > .jtabs-content > .jtabs-selected"))),E.tagName=="THEAD"?p=1:E.tagName=="TBODY"&&(p=2),E.parentNode&&(r||c(E.parentNode))})(n),[r,p]},mouseUpControls=function(n){if(libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.current.resizing){if(libraryBase.jspreadsheet.current.resizing.column){let p=parseInt(libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.getAttribute("width")),r=libraryBase.jspreadsheet.current.getSelectedColumns();if(r.length>1){let c=[];for(let E=0;E<r.length;E++)c.push(parseInt(libraryBase.jspreadsheet.current.cols[r[E]].colElement.getAttribute("width")));c[r.indexOf(parseInt(libraryBase.jspreadsheet.current.resizing.column))]=libraryBase.jspreadsheet.current.resizing.width,setWidth.call(libraryBase.jspreadsheet.current,r,p,c)}else setWidth.call(libraryBase.jspreadsheet.current,parseInt(libraryBase.jspreadsheet.current.resizing.column),p,libraryBase.jspreadsheet.current.resizing.width);libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.resizing.column].classList.remove("resizing");for(let c=0;c<libraryBase.jspreadsheet.current.records.length;c++)libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column]&&libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column].element.classList.remove("resizing")}else{libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.children[0].classList.remove("resizing");let p=libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.getAttribute("height");setHeight.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.resizing.row,p,libraryBase.jspreadsheet.current.resizing.height),libraryBase.jspreadsheet.current.resizing.element.classList.remove("resizing")}libraryBase.jspreadsheet.current.resizing=null}else if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging.column){let p=n.target.getAttribute("data-x");libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.dragging.column].classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.rows.length;r++)libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column]&&libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column].element.classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.headers.length;r++)libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-right");p&&libraryBase.jspreadsheet.current.dragging.column!=libraryBase.jspreadsheet.current.dragging.destination&&libraryBase.jspreadsheet.current.moveColumn(libraryBase.jspreadsheet.current.dragging.column,libraryBase.jspreadsheet.current.dragging.destination)}else{let p;libraryBase.jspreadsheet.current.dragging.element.nextSibling?(p=parseInt(libraryBase.jspreadsheet.current.dragging.element.nextSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row<p&&(p-=1)):p=parseInt(libraryBase.jspreadsheet.current.dragging.element.previousSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row!=libraryBase.jspreadsheet.current.dragging.destination&&moveRow.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.dragging.row,p,!0),libraryBase.jspreadsheet.current.dragging.element.classList.remove("dragging")}libraryBase.jspreadsheet.current.dragging=null}}else libraryBase.jspreadsheet.current.selectedCorner&&(libraryBase.jspreadsheet.current.selectedCorner=!1,libraryBase.jspreadsheet.current.selection.length>0&&(selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selection[0],libraryBase.jspreadsheet.current.selection[libraryBase.jspreadsheet.current.selection.length-1]),selection.gG.call(libraryBase.jspreadsheet.current)));libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null),libraryBase.jspreadsheet.isMouseAction=!1},mouseDownControls=function(n){let p;p=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which;let r=getElement(n.target);if(r[0]?libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),libraryBase.jspreadsheet.current.resetSelection()),libraryBase.jspreadsheet.current=r[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),n.target.classList.contains("jss_object")||(selection.gE.call(libraryBase.jspreadsheet.current,!0),libraryBase.jspreadsheet.current=null)),libraryBase.jspreadsheet.current&&p==1){if(n.target.classList.contains("jss_selectall"))libraryBase.jspreadsheet.current&&selection.Ub.call(libraryBase.jspreadsheet.current);else if(n.target.classList.contains("jss_corner"))libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedCorner=!0);else{if(r[1]==1){let c=n.target.getAttribute("data-x");if(c){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.columnResize!=0&&E.width-n.offsetX<6){libraryBase.jspreadsheet.current.resizing={mousePosition:n.pageX,column:c,width:E.width},libraryBase.jspreadsheet.current.headers[c].classList.add("resizing");for(let _=0;_<libraryBase.jspreadsheet.current.records.length;_++)libraryBase.jspreadsheet.current.records[_][c]&&libraryBase.jspreadsheet.current.records[_][c].element.classList.add("resizing")}else if(libraryBase.jspreadsheet.current.options.columnDrag!=0&&E.height-n.offsetY<6)if(merges.Lt.call(libraryBase.jspreadsheet.current,c).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target,column:c,destination:c},libraryBase.jspreadsheet.current.headers[c].classList.add("dragging");for(let _=0;_<libraryBase.jspreadsheet.current.records.length;_++)libraryBase.jspreadsheet.current.records[_][c]&&libraryBase.jspreadsheet.current.records[_][c].element.classList.add("dragging")}else{let _,v;libraryBase.jspreadsheet.current.selectedHeader&&(n.shiftKey||n.ctrlKey)?(_=libraryBase.jspreadsheet.current.selectedHeader,v=c):(libraryBase.jspreadsheet.current.selectedHeader==c&&libraryBase.jspreadsheet.current.options.allowRenameColumn!=0&&(libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.setHeader(c)}),800)),libraryBase.jspreadsheet.current.selectedHeader=c,_=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,_,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else if(n.target.parentNode.classList.contains("jss_nested")){let E,_;if(n.target.getAttribute("data-column")){let v=n.target.getAttribute("data-column").split(",");E=parseInt(v[0]),_=parseInt(v[v.length-1])}else E=0,_=libraryBase.jspreadsheet.current.options.columns.length-1;selection.AH.call(libraryBase.jspreadsheet.current,E,0,_,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else libraryBase.jspreadsheet.current.selectedHeader=!1;if(r[1]==2){let c=parseInt(n.target.getAttribute("data-y"));if(n.target.classList.contains("jss_row")){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.rowResize!=0&&E.height-n.offsetY<6)libraryBase.jspreadsheet.current.resizing={element:n.target.parentNode,mousePosition:n.pageY,row:c,height:E.height},n.target.parentNode.classList.add("resizing");else if(libraryBase.jspreadsheet.current.options.rowDrag!=0&&E.width-n.offsetX<6)merges.D0.call(libraryBase.jspreadsheet.current,c).length?console.error("Jspreadsheet: This row is part of a merged cell"):libraryBase.jspreadsheet.current.options.search==1&&libraryBase.jspreadsheet.current.results?console.error("Jspreadsheet: Please clear your search before perform this action"):(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target.parentNode,row:c,destination:c},n.target.parentNode.classList.add("dragging"));else{let _,v;libraryBase.jspreadsheet.current.selectedRow!=null&&(n.shiftKey||n.ctrlKey)?(_=libraryBase.jspreadsheet.current.selectedRow,v=c):(libraryBase.jspreadsheet.current.selectedRow=c,_=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,null,_,null,v,n)}}else if(n.target.classList.contains("jclose")&&n.target.clientWidth-n.offsetX<50&&n.offsetY<50)closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else{let E=function(v){let o=v.getAttribute("data-x"),b=v.getAttribute("data-y");return o&&b?[o,b]:v.parentNode?E(v.parentNode):void 0},_=E(n.target);if(_){let v=_[0],o=_[1];libraryBase.jspreadsheet.current.edition&&(libraryBase.jspreadsheet.current.edition[2]==v&&libraryBase.jspreadsheet.current.edition[3]==o||closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0)),libraryBase.jspreadsheet.current.edition||(n.shiftKey?selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],v,o,n):selection.AH.call(libraryBase.jspreadsheet.current,v,o,void 0,void 0,n)),libraryBase.jspreadsheet.current.selectedHeader=null,libraryBase.jspreadsheet.current.selectedRow=null}}}else libraryBase.jspreadsheet.current.selectedRow=!1;n.target.classList.contains("jss_page")&&(n.target.textContent=="<"?libraryBase.jspreadsheet.current.page(0):n.target.textContent==">"?libraryBase.jspreadsheet.current.page(n.target.getAttribute("title")-1):libraryBase.jspreadsheet.current.page(n.target.textContent-1))}libraryBase.jspreadsheet.current.edition?libraryBase.jspreadsheet.isMouseAction=!1:libraryBase.jspreadsheet.isMouseAction=!0}else libraryBase.jspreadsheet.isMouseAction=!1},mouseMoveControls=function(n){let p;if(p=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,p||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.isMouseAction==1){if(libraryBase.jspreadsheet.current.resizing)if(libraryBase.jspreadsheet.current.resizing.column){let r=n.pageX-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.width+r>0){let c=libraryBase.jspreadsheet.current.resizing.width+r;libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.setAttribute("width",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else{let r=n.pageY-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.height+r>0){let c=libraryBase.jspreadsheet.current.resizing.height+r;libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.setAttribute("height",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else if(libraryBase.jspreadsheet.current.dragging)if(libraryBase.jspreadsheet.current.dragging.column){let r=n.target.getAttribute("data-x");if(r)if(merges.Lt.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{for(let c=0;c<libraryBase.jspreadsheet.current.headers.length;c++)libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-right");libraryBase.jspreadsheet.current.dragging.column==r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):n.target.clientWidth/2>n.offsetX?(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)-1:libraryBase.jspreadsheet.current.dragging.destination=parseInt(r),libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-left")):(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)+1,libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-right"))}}else{let r=n.target.getAttribute("data-y");if(r)if(merges.D0.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This row is part of a merged cell.");else{let c=n.target.clientHeight/2>n.offsetY?n.target.parentNode.nextSibling:n.target.parentNode;libraryBase.jspreadsheet.current.dragging.element!=c&&(n.target.parentNode.parentNode.insertBefore(libraryBase.jspreadsheet.current.dragging.element,c),libraryBase.jspreadsheet.current.dragging.destination=Array.prototype.indexOf.call(libraryBase.jspreadsheet.current.dragging.element.parentNode.children,libraryBase.jspreadsheet.current.dragging.element))}}}else{let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y"),E=n.target.getBoundingClientRect();libraryBase.jspreadsheet.current.cursor&&(libraryBase.jspreadsheet.current.cursor.style.cursor="",libraryBase.jspreadsheet.current.cursor=null),n.target.parentNode.parentNode&&n.target.parentNode.parentNode.className&&(n.target.parentNode.parentNode.classList.contains("resizable")&&(n.target&&r&&!c&&E.width-(n.clientX-E.left)<6?(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="col-resize"):n.target&&!r&&c&&E.height-(n.clientY-E.top)<6&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="row-resize")),n.target.parentNode.parentNode.classList.contains("draggable")&&(n.target&&!r&&c&&E.width-(n.clientX-E.left)<6||n.target&&r&&!c&&E.height-(n.clientY-E.top)<6)&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="move"))}},updateCopySelection=function(n,p){let r=this;selection.gG.call(r);let c=r.selectedContainer[0],E=r.selectedContainer[1],_=r.selectedContainer[2],v=r.selectedContainer[3];if(n!=null&&p!=null){let o,b,A,T;n-_>0?(o=parseInt(_)+1,b=parseInt(n)):(o=parseInt(n),b=parseInt(c)-1),p-v>0?(A=parseInt(v)+1,T=parseInt(p)):(A=parseInt(p),T=parseInt(E)-1),b-o<=T-A?(o=parseInt(c),b=parseInt(_)):(A=parseInt(E),T=parseInt(v));for(let l=A;l<=T;l++)for(let a=o;a<=b;a++)r.records[l][a]&&r.rows[l].element.style.display!="none"&&r.records[l][a].element.style.display!="none"&&(r.records[l][a].element.classList.add("selection"),r.records[A][a].element.classList.add("selection-top"),r.records[T][a].element.classList.add("selection-bottom"),r.records[l][o].element.classList.add("selection-left"),r.records[l][b].element.classList.add("selection-right"),r.selection.push(r.records[l][a].element))}},mouseOverControls=function(n){let p;if(p=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,p||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.isMouseAction==1){let r=getElement(n.target);if(r[0]){if(libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&libraryBase.jspreadsheet.current)return!1;let c=n.target.getAttribute("data-x"),E=n.target.getAttribute("data-y");if(!(libraryBase.jspreadsheet.current.resizing||libraryBase.jspreadsheet.current.dragging)){if(r[1]==1&&libraryBase.jspreadsheet.current.selectedHeader){c=n.target.getAttribute("data-x");let _=libraryBase.jspreadsheet.current.selectedHeader,v=c;selection.AH.call(libraryBase.jspreadsheet.current,_,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}if(r[1]==2)if(n.target.classList.contains("jss_row")){if(libraryBase.jspreadsheet.current.selectedRow!=null){let _=libraryBase.jspreadsheet.current.selectedRow,v=E;selection.AH.call(libraryBase.jspreadsheet.current,0,_,libraryBase.jspreadsheet.current.options.data[0].length-1,v,n)}}else libraryBase.jspreadsheet.current.edition||c&&E&&(libraryBase.jspreadsheet.current.selectedCorner?updateCopySelection.call(libraryBase.jspreadsheet.current,c,E):libraryBase.jspreadsheet.current.selectedCell&&selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],c,E,n))}}}libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null)},doubleClickControls=function(n){if(libraryBase.jspreadsheet.current)if(n.target.classList.contains("jss_corner")){if(libraryBase.jspreadsheet.current.highlighted.length>0){let p=libraryBase.jspreadsheet.current.highlighted[0].element.getAttribute("data-x"),r=parseInt(libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-y"))+1,c=libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-x"),E=libraryBase.jspreadsheet.current.records.length-1;selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[r][p].element,libraryBase.jspreadsheet.current.records[E][c].element)}}else if(n.target.classList.contains("jss_column_filter")){let p=n.target.getAttribute("data-x");filter.N$.call(libraryBase.jspreadsheet.current,p)}else{let p=getElement(n.target);if(p[1]==1&&libraryBase.jspreadsheet.current.options.columnSorting!=0){let r=n.target.getAttribute("data-x");r&&libraryBase.jspreadsheet.current.orderBy(parseInt(r))}if(p[1]==2&&libraryBase.jspreadsheet.current.options.editable!=0&&!libraryBase.jspreadsheet.current.edition){let r=function(E){if(E.parentNode){let _=E.getAttribute("data-x"),v=E.getAttribute("data-y");return _&&v?E:r(E.parentNode)}},c=r(n.target);c&&c.classList.contains("highlight")&&openEditor.call(libraryBase.jspreadsheet.current,c,void 0,n)}}},pasteControls=function(n){libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.selectedCell&&(libraryBase.jspreadsheet.current.edition||libraryBase.jspreadsheet.current.options.editable!=0&&(n&&n.clipboardData?(paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],n.clipboardData.getData("text")),n.preventDefault()):window.clipboardData&&paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],window.clipboardData.getData("text"))))},getRole=function(n){if(n.classList.contains("jss_selectall"))return"select-all";if(n.classList.contains("jss_corner"))return"fill-handle";let p=n;for(;!p.classList.contains("jss_spreadsheet");){if(p.classList.contains("jss_row"))return"row";if(p.classList.contains("jss_nested"))return"nested";if(p.classList.contains("jtabs-headers"))return"tabs";if(p.classList.contains("jtoolbar"))return"toolbar";if(p.classList.contains("jss_pagination"))return"pagination";if(p.tagName==="TBODY")return"cell";if(p.tagName==="TFOOT")return getElementIndex(n)===0?"grid":"footer";if(p.tagName==="THEAD")return"header";p=p.parentElement}return"applications"},defaultContextMenu=function(n,p,r,c){let E=[];if(c==="header"&&(n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column before"),onclick:function(){n.insertColumn(1,parseInt(p),1)}}),n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column after"),onclick:function(){n.insertColumn(1,parseInt(p),0)}}),n.options.allowDeleteColumn!=0&&E.push({title:jSuites.translate("Delete selected columns"),onclick:function(){n.deleteColumn(n.getSelectedColumns().length?void 0:parseInt(p))}}),n.options.allowRenameColumn!=0&&E.push({title:jSuites.translate("Rename this column"),onclick:function(){let _=n.getHeader(p),v=prompt(jSuites.translate("Column name"),_);n.setHeader(p,v)}}),n.options.columnSorting!=0&&(E.push({type:"line"}),E.push({title:jSuites.translate("Order ascending"),onclick:function(){n.orderBy(p,0)}}),E.push({title:jSuites.translate("Order descending"),onclick:function(){n.orderBy(p,1)}}))),c!=="row"&&c!=="cell"||(n.options.allowInsertRow!=0&&(E.push({title:jSuites.translate("Insert a new row before"),onclick:function(){n.insertRow(1,parseInt(r),1)}}),E.push({title:jSuites.translate("Insert a new row after"),onclick:function(){n.insertRow(1,parseInt(r))}})),n.options.allowDeleteRow!=0&&E.push({title:jSuites.translate("Delete selected rows"),onclick:function(){n.deleteRow(n.getSelectedRows().length?void 0:parseInt(r))}})),c==="cell"&&n.options.allowComments!=0){E.push({type:"line"});let _=n.records[r][p].element.getAttribute("title")||"";E.push({title:jSuites.translate(_?"Edit comments":"Add comments"),onclick:function(){let v=prompt(jSuites.translate("Comments"),_);v&&n.setComments((0,helpers.getCellNameFromCoords)(p,r),v)}}),_&&E.push({title:jSuites.translate("Clear comments"),onclick:function(){n.setComments((0,helpers.getCellNameFromCoords)(p,r),"")}})}return E.length!==0&&E.push({type:"line"}),c!=="header"&&c!=="row"&&c!=="cell"||(E.push({title:jSuites.translate("Copy")+"...",shortcut:"Ctrl + C",onclick:function(){copy.call(n,!0)}}),navigator&&navigator.clipboard&&E.push({title:jSuites.translate("Paste")+"...",shortcut:"Ctrl + V",onclick:function(){n.selectedCell&&navigator.clipboard.readText().then((function(_){_&&paste.call(n,n.selectedCell[0],n.selectedCell[1],_)}))}})),n.parent.config.allowExport!=0&&E.push({title:jSuites.translate("Save as")+"...",shortcut:"Ctrl + S",onclick:function(){n.download()}}),n.parent.config.about!=0&&E.push({title:jSuites.translate("About"),onclick:function(){n.parent.config.about===void 0||n.parent.config.about===!0?alert(version.print()):alert(n.parent.config.about)}}),E},getElementIndex=function(n){let p=n.parentElement.children;for(let r=0;r<p.length;r++)if(n===p[r])return r;return-1},contextMenuControls=function(n){if("buttons"in(n=n||window.event)?n.buttons:n.which||n.button,libraryBase.jspreadsheet.current){let p=libraryBase.jspreadsheet.current.parent;if(libraryBase.jspreadsheet.current.edition)n.preventDefault();else if(p.contextMenu.contextmenu.close(),libraryBase.jspreadsheet.current){let r=getRole(n.target),c=null,E=null;if(r==="cell"){let v=n.target;for(;v.tagName!=="TD";)v=v.parentNode;E=v.getAttribute("data-y"),c=v.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n)}else if(r==="row"||r==="header")r==="row"?E=n.target.getAttribute("data-y"):c=n.target.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n);else if(r==="nested"){let v=n.target.getAttribute("data-column").split(",");c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement),libraryBase.jspreadsheet.current.selectedCell&&v[0]==parseInt(libraryBase.jspreadsheet.current.selectedCell[0])&&v[v.length-1]==parseInt(libraryBase.jspreadsheet.current.selectedCell[2])&&libraryBase.jspreadsheet.current.selectedCell[1]==null&&libraryBase.jspreadsheet.current.selectedCell[3]==null||selection.AH.call(libraryBase.jspreadsheet.current,v[0],null,v[v.length-1],null,n)}else r==="select-all"?selection.Ub.call(libraryBase.jspreadsheet.current):r==="tabs"?c=getElementIndex(n.target):r==="footer"&&(c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement));let _=defaultContextMenu(libraryBase.jspreadsheet.current,parseInt(c),parseInt(E),r);if(typeof p.config.contextMenu=="function"){let v=p.config.contextMenu(libraryBase.jspreadsheet.current,c,E,n,_,r,c,E);if(v)_=v;else if(v===!1)return}typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,v]){if(typeof v.contextMenu=="function"){let o=v.contextMenu(libraryBase.jspreadsheet.current,c!==null?parseInt(c):null,E!==null?parseInt(E):null,n,_,r,c!==null?parseInt(c):null,E!==null?parseInt(E):null);o&&(_=o)}})),p.contextMenu.contextmenu.open(n,_),n.preventDefault()}}},touchStartControls=function(n){let p=getElement(n.target);if(p[0]?libraryBase.jspreadsheet.current!=p[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=p[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=null),libraryBase.jspreadsheet.current&&!libraryBase.jspreadsheet.current.edition){let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y");r&&c&&(selection.AH.call(libraryBase.jspreadsheet.current,r,c,void 0,void 0,n),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.options.columns[r].type=="color"?libraryBase.jspreadsheet.tmpElement=null:libraryBase.jspreadsheet.tmpElement=n.target,openEditor.call(libraryBase.jspreadsheet.current,n.target,!1,n)}),500))}},touchEndControls=function(n){libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null,libraryBase.jspreadsheet.tmpElement&&libraryBase.jspreadsheet.tmpElement.children[0].tagName=="INPUT"&&libraryBase.jspreadsheet.tmpElement.children[0].focus(),libraryBase.jspreadsheet.tmpElement=null)},cutControls=function(n){libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition||(copy.call(libraryBase.jspreadsheet.current,!0,void 0,void 0,void 0,void 0,!0),libraryBase.jspreadsheet.current.options.editable!=0&&libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(p){return p.element})),"")))},copyControls=function(n){libraryBase.jspreadsheet.current&&copyControls.enabled&&(libraryBase.jspreadsheet.current.edition||copy.call(libraryBase.jspreadsheet.current,!0))},isMac=function(){return navigator.platform.toUpperCase().indexOf("MAC")>=0},isCtrl=function(n){return isMac()?n.metaKey:n.ctrlKey},keyDownControls=function(n){if(libraryBase.jspreadsheet.current){if(libraryBase.jspreadsheet.current.edition)if(n.which==27)libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!1),n.preventDefault();else if(n.which==13){if(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="calendar")closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else if(!(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="dropdown"))if((libraryBase.jspreadsheet.current.options.wordWrap==1||libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].wordWrap==1||libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]].length>200)&&n.altKey){let p=libraryBase.jspreadsheet.current.edition[0].children[0],r=libraryBase.jspreadsheet.current.edition[0].children[0].value,c=p.selectionStart;r=r.slice(0,c)+`
`+r.slice(c),p.value=r,p.focus(),p.selectionStart=c+1,p.selectionEnd=c+1}else libraryBase.jspreadsheet.current.edition[0].children[0].blur()}else n.which==9&&(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&["calendar","html"].includes(libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type)?closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0):libraryBase.jspreadsheet.current.edition[0].children[0].blur());if(!libraryBase.jspreadsheet.current.edition&&libraryBase.jspreadsheet.current.selectedCell)if(n.which==37)left.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==39)right.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==38)up.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==40)down.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==36)first.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==35)last.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==46||n.which==8)libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedRow!=null?libraryBase.jspreadsheet.current.options.allowDeleteRow!=0&&confirm(jSuites.translate("Are you sure to delete the selected rows?"))&&libraryBase.jspreadsheet.current.deleteRow():libraryBase.jspreadsheet.current.selectedHeader?libraryBase.jspreadsheet.current.options.allowDeleteColumn!=0&&confirm(jSuites.translate("Are you sure to delete the selected columns?"))&&libraryBase.jspreadsheet.current.deleteColumn():libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(p){return p.element})),""));else if(n.which==13)n.shiftKey?up.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertRow!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertRow!=0&&libraryBase.jspreadsheet.current.selectedCell[1]==libraryBase.jspreadsheet.current.options.data.length-1&&libraryBase.jspreadsheet.current.insertRow(),down.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(n.which==9)n.shiftKey?left.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertColumn!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertColumn!=0&&libraryBase.jspreadsheet.current.selectedCell[0]==libraryBase.jspreadsheet.current.options.data[0].length-1&&libraryBase.jspreadsheet.current.insertColumn(),right.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(!n.ctrlKey&&!n.metaKey||n.shiftKey){if(libraryBase.jspreadsheet.current.selectedCell&&libraryBase.jspreadsheet.current.options.editable!=0){let p=libraryBase.jspreadsheet.current.selectedCell[1],r=libraryBase.jspreadsheet.current.selectedCell[0];n.keyCode==32?(n.preventDefault(),libraryBase.jspreadsheet.current.options.columns[r].type=="checkbox"||libraryBase.jspreadsheet.current.options.columns[r].type=="radio"?setCheckRadioValue.call(libraryBase.jspreadsheet.current):openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][r].element,!0,n)):n.keyCode==113?openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][r].element,!1,n):n.key.length!==1&&n.key!=="Process"||n.altKey||isCtrl(n)||(openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][r].element,!0,n),libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[r]&&libraryBase.jspreadsheet.current.options.columns[r].type=="calendar"&&n.preventDefault())}}else n.which==65?(selection.Ub.call(libraryBase.jspreadsheet.current),n.preventDefault()):n.which==83?(libraryBase.jspreadsheet.current.download(),n.preventDefault()):n.which==89?(libraryBase.jspreadsheet.current.redo(),n.preventDefault()):n.which==90?(libraryBase.jspreadsheet.current.undo(),n.preventDefault()):n.which==67?(copy.call(libraryBase.jspreadsheet.current,!0),n.preventDefault()):n.which==88?(libraryBase.jspreadsheet.current.options.editable!=0?cutControls():copyControls(),n.preventDefault()):n.which==86&&pasteControls();else n.target.classList.contains("jss_search")&&(libraryBase.jspreadsheet.timeControl&&clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.search(n.target.value)}),200))}},wheelControls=function(n){let p=this;p.options.lazyLoading==1&&libraryBase.jspreadsheet.timeControlLoading==null&&(libraryBase.jspreadsheet.timeControlLoading=setTimeout((function(){p.content.scrollTop+p.content.clientHeight>=p.content.scrollHeight-10?lazyLoading.p6.call(p)&&(p.content.scrollTop+p.content.clientHeight>p.content.scrollHeight-10&&(p.content.scrollTop=p.content.scrollTop-p.content.clientHeight),selection.Aq.call(p)):p.content.scrollTop<=p.content.clientHeight&&lazyLoading.G_.call(p)&&(p.content.scrollTop<10&&(p.content.scrollTop=p.content.scrollTop+p.content.clientHeight),selection.Aq.call(p)),libraryBase.jspreadsheet.timeControlLoading=null}),100))},scrollLeft=0,updateFreezePosition=function(){let n=this;scrollLeft=n.content.scrollLeft;let p=0;if(scrollLeft>50)for(let r=0;r<n.options.freezeColumns;r++){if(r>0&&(!n.options.columns||!n.options.columns[r-1]||n.options.columns[r-1].type!=="hidden")){let c;c=n.options.columns&&n.options.columns[r-1]&&n.options.columns[r-1].width!==void 0?parseInt(n.options.columns[r-1].width):n.options.defaultColWidth!==void 0?parseInt(n.options.defaultColWidth):100,p+=parseInt(c)}n.headers[r].classList.add("jss_freezed"),n.headers[r].style.left=p+"px";for(let c=0;c<n.rows.length;c++)if(n.rows[c]&&n.records[c][r]){let E=scrollLeft+(r>0?n.records[c][r-1].element.style.width:0)-51+"px";n.records[c][r].element.classList.add("jss_freezed"),n.records[c][r].element.style.left=E}}else for(let r=0;r<n.options.freezeColumns;r++){n.headers[r].classList.remove("jss_freezed"),n.headers[r].style.left="";for(let c=0;c<n.rows.length;c++)n.records[c][r]&&(n.records[c][r].element.classList.remove("jss_freezed"),n.records[c][r].element.style.left="")}selection.Aq.call(n)},scrollControls=function(n){let p=this;wheelControls.call(p),p.options.freezeColumns>0&&p.content.scrollLeft!=scrollLeft&&updateFreezePosition.call(p),p.options.lazyLoading!=1&&p.options.tableOverflow!=1||p.edition&&n.target.className.substr(0,9)!="jdropdown"&&closeEditor.call(p,p.edition[0],!0)},setEvents=function(n){destroyEvents(n),n.addEventListener("mouseup",mouseUpControls),n.addEventListener("mousedown",mouseDownControls),n.addEventListener("mousemove",mouseMoveControls),n.addEventListener("mouseover",mouseOverControls),n.addEventListener("dblclick",doubleClickControls),n.addEventListener("paste",pasteControls),n.addEventListener("contextmenu",contextMenuControls),n.addEventListener("touchstart",touchStartControls),n.addEventListener("touchend",touchEndControls),n.addEventListener("touchcancel",touchEndControls),n.addEventListener("touchmove",touchEndControls),document.addEventListener("keydown",keyDownControls)},destroyEvents=function(n){n.removeEventListener("mouseup",mouseUpControls),n.removeEventListener("mousedown",mouseDownControls),n.removeEventListener("mousemove",mouseMoveControls),n.removeEventListener("mouseover",mouseOverControls),n.removeEventListener("dblclick",doubleClickControls),n.removeEventListener("paste",pasteControls),n.removeEventListener("contextmenu",contextMenuControls),n.removeEventListener("touchstart",touchStartControls),n.removeEventListener("touchend",touchEndControls),n.removeEventListener("touchcancel",touchEndControls),document.removeEventListener("keydown",keyDownControls)};var toolbar=__webpack_require__(392),pagination=__webpack_require__(167);let setData=function(n){let p=this;if(n&&(p.options.data=n),p.options.data||(p.options.data=[]),p.options.data&&p.options.data[0]&&!Array.isArray(p.options.data[0])){n=[];for(let a=0;a<p.options.data.length;a++){let f=[];for(let u=0;u<p.options.columns.length;u++)f[u]=p.options.data[a][p.options.columns[u].name];n.push(f)}p.options.data=n}let r=0,c=0,E=p.options.columns&&p.options.columns.length||0,_=p.options.data.length,v=p.options.minDimensions[0],o=p.options.minDimensions[1],b=v>E?v:E,A=o>_?o:_;for(r=0;r<A;r++)for(c=0;c<b;c++)p.options.data[r]==null&&(p.options.data[r]=[]),p.options.data[r][c]==null&&(p.options.data[r][c]="");let T,l;for(p.rows=[],p.results=null,p.records=[],p.history=[],p.historyIndex=-1,p.tbody.innerHTML="",p.options.lazyLoading==1?(T=0,l=p.options.data.length<100?p.options.data.length:100,p.options.pagination&&(p.options.pagination=!1,console.error("Jspreadsheet: Pagination will be disable due the lazyLoading"))):p.options.pagination?(p.pageNumber||(p.pageNumber=0),p.options.pagination,T=p.options.pagination*p.pageNumber,l=p.options.pagination*p.pageNumber+p.options.pagination,p.options.data.length<l&&(l=p.options.data.length)):(T=0,l=p.options.data.length),r=0;r<p.options.data.length;r++){let a=createRow.call(p,r,p.options.data[r]);r>=T&&r<l&&p.tbody.appendChild(a.element)}if(p.options.lazyLoading==1||p.options.pagination&&pagination.IV.call(p),p.options.mergeCells){let a=Object.keys(p.options.mergeCells);for(let f=0;f<a.length;f++){let u=p.options.mergeCells[a[f]];merges.FU.call(p,a[f],u[0],u[1],1)}}internal.am.call(p)},getValue=function(n,p){let r=this,c,E;if(typeof n!="string")return null;c=(n=(0,internalHelpers.vu)(n,!0))[0],E=n[1];let _=null;return c!=null&&E!=null&&(r.records[E]&&r.records[E][c]&&p?_=r.records[E][c].element.innerHTML:r.options.data[E]&&r.options.data[E][c]!="undefined"&&(_=r.options.data[E][c])),_},getValueFromCoords=function(n,p,r){let c=this,E=null;return n!=null&&p!=null&&(c.records[p]&&c.records[p][n]&&r?E=c.records[p][n].element.innerHTML:c.options.data[p]&&c.options.data[p][n]!="undefined"&&(E=c.options.data[p][n])),E},setValue=function(n,p,r){let c=this,E=[];if(typeof n=="string"){let v=(0,internalHelpers.vu)(n,!0),o=v[0],b=v[1];E.push(internal.k9.call(c,o,b,p,r)),internal.xF.call(c,o,b,E)}else{let v=null,o=null;if(n&&n.getAttribute&&(v=n.getAttribute("data-x"),o=n.getAttribute("data-y")),v!=null&&o!=null)E.push(internal.k9.call(c,v,o,p,r)),internal.xF.call(c,v,o,E);else{let b=Object.keys(n);if(b.length>0)for(let A=0;A<b.length;A++){let T,l;if(typeof n[A]=="string"){let a=(0,internalHelpers.vu)(n[A],!0);T=a[0],l=a[1]}else n[A].x!=null&&n[A].y!=null?(T=n[A].x,l=n[A].y,n[A].value!=null&&(p=n[A].value)):(T=n[A].getAttribute("data-x"),l=n[A].getAttribute("data-y"));T!=null&&l!=null&&(E.push(internal.k9.call(c,T,l,p,r)),internal.xF.call(c,T,l,E))}}}utils_history.Dh.call(c,{action:"setValue",records:E,selection:c.selectedCell}),internal.am.call(c);let _=E.map((function(v){return{x:v.x,y:v.y,value:v.value,oldValue:v.oldValue}}));dispatch.A.call(c,"onafterchanges",c,_)},setValueFromCoords=function(n,p,r,c){let E=this,_=[];_.push(internal.k9.call(E,n,p,r,c)),internal.xF.call(E,n,p,_),utils_history.Dh.call(E,{action:"setValue",records:_,selection:E.selectedCell}),internal.am.call(E);let v=_.map((function(o){return{x:o.x,y:o.y,value:o.value,oldValue:o.oldValue}}));dispatch.A.call(E,"onafterchanges",E,v)},getData=function(n,p,r,c){let E=this,_=[],v=0,o=0,b=Math.max(...E.options.data.map((function(T){return T.length}))),A=E.options.data.length;for(let T=0;T<A;T++){v=0;for(let l=0;l<b;l++)n&&!E.records[T][l].element.classList.contains("highlight")||(_[o]||(_[o]=[]),_[o][v]=p?E.records[T][l].element.innerHTML:E.options.data[T][l],v++);v>0&&o++}return r?_.map((function(T){return T.join(r)})).join(`\r
`)+`\r
`:c?_.map((function(T){let l={};return T.forEach((function(a,f){l[f]=a})),l})):_},getDataFromRange=function(n,p){let r=this,c=(0,helpers.getCoordsFromRange)(n),E=[];for(let _=c[1];_<=c[3];_++){E.push([]);for(let v=c[0];v<=c[2];v++)p?E[E.length-1].push(r.records[_][v].element.innerHTML):E[E.length-1].push(r.options.data[_][v])}return E},search=function(n){let p=this;if(p.options.filters&&filter.dr.call(p),p.resetSelection(),p.pageNumber=0,p.results=[],n){p.searchInput.value!==n&&(p.searchInput.value=n);let r=function(_,v,o){for(let b=0;b<_.length;b++)if((""+_[b]).toLowerCase().search(v)>=0||(""+p.records[o][b].element.innerHTML).toLowerCase().search(v)>=0)return!0;return!1},c=function(_){p.results.indexOf(_)==-1&&p.results.push(_)},E=n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,"\\$&");E=new RegExp(E,"i"),p.options.data.forEach((function(_,v){if(r(_,E,v)){let o=merges.D0.call(p,v);if(o.length)for(let b=0;b<o.length;b++){let A=(0,internalHelpers.vu)(o[b],!0);for(let T=0;T<p.options.mergeCells[o[b]][1];T++)c(A[1]+T)}else c(v)}}))}else p.results=null;internal.hG.call(p)},resetSearch=function(){let n=this;n.searchInput.value="",n.search(""),n.results=null},getHeader=function(n){return this.headers[n].textContent},getHeaders=function(n){let p=this,r=[];for(let c=0;c<p.headers.length;c++)r.push(p.getHeader(c));return n?r:r.join(p.options.csvDelimiter)},setHeader=function(n,p){let r=this;if(r.headers[n]){let c=r.headers[n].textContent,E=r.options.columns&&r.options.columns[n]&&r.options.columns[n].title||"";p||(p=(0,helpers.getColumnName)(n)),r.headers[n].textContent=p,r.headers[n].setAttribute("title",p),r.options.columns||(r.options.columns=[]),r.options.columns[n]||(r.options.columns[n]={}),r.options.columns[n].title=p,utils_history.Dh.call(r,{action:"setHeader",column:n,oldValue:c,newValue:p}),dispatch.A.call(r,"onchangeheader",r,parseInt(n),p,E)}},getStyle=function(n,p){let r=this;if(n)return n=(0,internalHelpers.vu)(n,!0),p?r.records[n[1]][n[0]].element.style[p]:r.records[n[1]][n[0]].element.getAttribute("style");{let c={},E=r.options.data[0].length,_=r.options.data.length;for(let v=0;v<_;v++)for(let o=0;o<E;o++){let b=p?r.records[v][o].element.style[p]:r.records[v][o].element.getAttribute("style");b&&(c[(0,internalHelpers.t3)([o,v])]=b)}return c}},setStyle=function(n,p,r,c,E){let _=this,v={},o={},b=function(T,l,a){let f=(0,internalHelpers.vu)(T,!0);if(_.records[f[1]]&&_.records[f[1]][f[0]]&&(_.records[f[1]][f[0]].element.classList.contains("readonly")==0||c)){let u=_.records[f[1]][f[0]].element.style[l];u!=a||c?_.records[f[1]][f[0]].element.style[l]=a:(a="",_.records[f[1]][f[0]].element.style[l]=""),o[T]||(o[T]=[]),v[T]||(v[T]=[]),o[T].push([l+":"+u]),v[T].push([l+":"+a])}};if(p&&r)typeof n=="string"&&b(n,p,r);else{let T=Object.keys(n);for(let l=0;l<T.length;l++){let a=n[T[l]];typeof a=="string"&&(a=a.split(";"));for(let f=0;f<a.length;f++)typeof a[f]=="string"&&(a[f]=a[f].split(":")),a[f][0].trim()&&b(T[l],a[f][0].trim(),a[f][1])}}let A=Object.keys(o);for(let T=0;T<A.length;T++)o[A[T]]=o[A[T]].join(";");A=Object.keys(v);for(let T=0;T<A.length;T++)v[A[T]]=v[A[T]].join(";");E||utils_history.Dh.call(_,{action:"setStyle",oldValue:o,newValue:v}),dispatch.A.call(_,"onchangestyle",_,v)},resetStyle=function(n,p){let r=this,c=Object.keys(n);for(let E=0;E<c.length;E++){let _=(0,internalHelpers.vu)(c[E],!0);r.records[_[1]]&&r.records[_[1]][_[0]]&&r.records[_[1]][_[0]].element.setAttribute("style","")}r.setStyle(n,null,null,null,p)},download=function(n,p){let r=this;if(r.parent.config.allowExport==0)console.error("Export not allowed");else{let c="";c+=copy.call(r,!1,r.options.csvDelimiter,!0,n,!0,void 0,p);let E=new Blob(["\uFEFF"+c],{type:"text/csv;charset=utf-8;"});if(window.navigator&&window.navigator.msSaveOrOpenBlob)window.navigator.msSaveOrOpenBlob(E,(r.options.csvFileName||r.options.worksheetName)+".csv");else{let _=document.createElement("a");_.setAttribute("target","_top");let v=URL.createObjectURL(E);_.href=v,_.setAttribute("download",(r.options.csvFileName||r.options.worksheetName)+".csv"),document.body.appendChild(_),_.click(),_.parentNode.removeChild(_)}}},getComments=function(n){let p=this;if(n)return typeof n!="string"?getComments.call(p):(n=(0,internalHelpers.vu)(n,!0),p.records[n[1]][n[0]].element.getAttribute("title")||"");{let r={};for(let c=0;c<p.options.data.length;c++)for(let E=0;E<p.options.columns.length;E++){let _=p.records[c][E].element.getAttribute("title");_&&(r[(0,internalHelpers.t3)([E,c])]=_)}return r}},setComments=function(n,p){let r=this,c;c=typeof n=="string"?{[n]:p}:n;let E={};Object.entries(c).forEach((function([_,v]){let o=(0,helpers.getCoordsFromCellName)(_);E[_]=r.records[o[1]][o[0]].element.getAttribute("title"),r.records[o[1]][o[0]].element.setAttribute("title",v||""),v?(r.records[o[1]][o[0]].element.classList.add("jss_comments"),r.options.comments||(r.options.comments={}),r.options.comments[_]=v):(r.records[o[1]][o[0]].element.classList.remove("jss_comments"),r.options.comments&&r.options.comments[_]&&delete r.options.comments[_])})),utils_history.Dh.call(r,{action:"setComments",newValue:c,oldValue:E}),dispatch.A.call(r,"oncomments",r,c,E)};var orderBy=__webpack_require__(94);let getWorksheetConfig=function(){return this.options},getSpreadsheetConfig=function(){return this.config},setConfig=function(n,p){let r=this,c=Object.keys(n),E;r.parent?E=r.parent:(p=!0,E=r),c.forEach((function(_){p?(E.config[_]=n[_],_==="toolbar"&&(n[_]===!0?E.showToolbar():n[_]===!1&&E.hideToolbar())):r.options[_]=n[_]}))};var meta=__webpack_require__(654);let setReadOnly=function(n,p){let r=this,c;if(typeof n=="string"){let E=(0,helpers.getCoordsFromCellName)(n);c=r.records[E[1]][E[0]]}else{let E=parseInt(n.getAttribute("data-x")),_=parseInt(n.getAttribute("data-y"));c=r.records[_][E]}p?c.element.classList.add("readonly"):c.element.classList.remove("readonly")},isReadOnly=function(n,p){return typeof n=="string"&&p===void 0&&([n,p]=(0,helpers.getCoordsFromCellName)(n)),this.records[p][n].element.classList.contains("readonly")},setWorksheetFunctions=function(n){for(let p=0;p<worksheetPublicMethodsLength;p++){let[r,c]=worksheetPublicMethods[p];n[r]=c.bind(n)}},createTable=function(){let n=this;setWorksheetFunctions(n),n.table=document.createElement("table"),n.thead=document.createElement("thead"),n.tbody=document.createElement("tbody"),n.headers=[],n.cols=[],n.content=document.createElement("div"),n.content.classList.add("jss_content"),n.content.onscroll=function(l){scrollControls.call(n,l)},n.content.onwheel=function(l){wheelControls.call(n,l)};let p=document.createElement("div"),r=document.createElement("label");r.innerHTML=jSuites.translate("Search")+": ",p.appendChild(r),n.searchInput=document.createElement("input"),n.searchInput.classList.add("jss_search"),r.appendChild(n.searchInput),n.searchInput.onfocus=function(){n.resetSelection()};let c=document.createElement("div");if(n.options.pagination>0&&n.options.paginationOptions&&n.options.paginationOptions.length>0){n.paginationDropdown=document.createElement("select"),n.paginationDropdown.classList.add("jss_pagination_dropdown"),n.paginationDropdown.onchange=function(){n.options.pagination=parseInt(this.value),n.page(0)};for(let l=0;l<n.options.paginationOptions.length;l++){let a=document.createElement("option");a.value=n.options.paginationOptions[l],a.innerHTML=n.options.paginationOptions[l],n.paginationDropdown.appendChild(a)}n.paginationDropdown.value=n.options.pagination,c.appendChild(document.createTextNode(jSuites.translate("Show "))),c.appendChild(n.paginationDropdown),c.appendChild(document.createTextNode(jSuites.translate("entries")))}let E=document.createElement("div");E.classList.add("jss_filter"),E.appendChild(c),E.appendChild(p),n.colgroupContainer=document.createElement("colgroup");let _=document.createElement("col");if(_.setAttribute("width","50"),n.colgroupContainer.appendChild(_),n.options.nestedHeaders&&n.options.nestedHeaders.length>0&&n.options.nestedHeaders[0]&&n.options.nestedHeaders[0][0])for(let l=0;l<n.options.nestedHeaders.length;l++)n.thead.appendChild(internal.ju.call(n,n.options.nestedHeaders[l]));n.headerContainer=document.createElement("tr"),_=document.createElement("td"),_.classList.add("jss_selectall"),n.headerContainer.appendChild(_);let v=getNumberOfColumns.call(n);for(let l=0;l<v;l++)createCellHeader.call(n,l),n.headerContainer.appendChild(n.headers[l]),n.colgroupContainer.appendChild(n.cols[l].colElement);if(n.thead.appendChild(n.headerContainer),n.options.filters==1){n.filter=document.createElement("tr");let l=document.createElement("td");n.filter.appendChild(l);for(let a=0;a<n.options.columns.length;a++){let f=document.createElement("td");f.innerHTML="&nbsp;",f.setAttribute("data-x",a),f.className="jss_column_filter",n.options.columns[a].type=="hidden"&&(f.style.display="none"),n.filter.appendChild(f)}n.thead.appendChild(n.filter)}n.table=document.createElement("table"),n.table.classList.add("jss_worksheet"),n.table.setAttribute("cellpadding","0"),n.table.setAttribute("cellspacing","0"),n.table.setAttribute("unselectable","yes"),n.table.appendChild(n.colgroupContainer),n.table.appendChild(n.thead),n.table.appendChild(n.tbody),n.options.textOverflow||n.table.classList.add("jss_overflow"),n.corner=document.createElement("div"),n.corner.className="jss_corner",n.corner.setAttribute("unselectable","on"),n.corner.setAttribute("onselectstart","return false"),n.options.selectionCopy==0&&(n.corner.style.display="none"),n.textarea=document.createElement("textarea"),n.textarea.className="jss_textarea",n.textarea.id="jss_textarea",n.textarea.tabIndex="-1",n.textarea.ariaHidden="true";let o=document.createElement("a");o.setAttribute("href","https://bossanova.uk/jspreadsheet/"),n.ads=document.createElement("div"),n.ads.className="jss_about";let b=document.createElement("span");b.innerHTML="Jspreadsheet CE",o.appendChild(b),n.ads.appendChild(o),document.createElement("div").classList.add("jss_table"),n.pagination=document.createElement("div"),n.pagination.classList.add("jss_pagination");let A=document.createElement("div"),T=document.createElement("div");if(n.pagination.appendChild(A),n.pagination.appendChild(T),n.options.pagination||(n.pagination.style.display="none"),n.options.search==1&&n.element.appendChild(E),n.content.appendChild(n.table),n.content.appendChild(n.corner),n.content.appendChild(n.textarea),n.element.appendChild(n.content),n.element.appendChild(n.pagination),n.element.appendChild(n.ads),n.element.classList.add("jss_container"),n.element.jssWorksheet=n,n.element.jspreadsheet=n,n.options.tableOverflow==1&&(n.options.tableHeight&&(n.content.style["overflow-y"]="auto",n.content.style["box-shadow"]="rgb(221 221 221) 2px 2px 5px 0.1px",n.content.style.maxHeight=typeof n.options.tableHeight=="string"?n.options.tableHeight:n.options.tableHeight+"px"),n.options.tableWidth&&(n.content.style["overflow-x"]="auto",n.content.style.width=typeof n.options.tableWidth=="string"?n.options.tableWidth:n.options.tableWidth+"px")),n.options.tableOverflow!=1&&n.parent.config.toolbar&&n.element.classList.add("with-toolbar"),n.options.columnDrag!=0&&n.thead.classList.add("draggable"),n.options.columnResize!=0&&n.thead.classList.add("resizable"),n.options.rowDrag!=0&&n.tbody.classList.add("draggable"),n.options.rowResize!=0&&n.tbody.classList.add("resizable"),n.setData.call(n),n.options.style&&(n.setStyle(n.options.style,null,null,1,1),delete n.options.style),Object.defineProperty(n.options,"style",{enumerable:!0,configurable:!0,get(){return n.getStyle()}}),n.options.comments&&n.setComments(n.options.comments),n.options.classes){let l=Object.keys(n.options.classes);for(let a=0;a<l.length;a++){let f=(0,internalHelpers.vu)(l[a],!0);n.records[f[1]][f[0]].element.classList.add(n.options.classes[l[a]])}}},prepareTable=function(){let n=this;n.options.lazyLoading==1&&n.options.tableOverflow!=1&&n.parent.config.fullscreen!=1&&(console.error("Jspreadsheet: The lazyloading only works when tableOverflow = yes or fullscreen = yes"),n.options.lazyLoading=!1),n.options.columns||(n.options.columns=[]);let p,r=n.options.columns.length;if(n.options.data&&n.options.data[0]!==void 0)if(Array.isArray(n.options.data[0])){let E=n.options.data[0].length;E>r&&(r=E)}else p=Object.keys(n.options.data[0]),p.length>r&&(r=p.length);n.options.minDimensions||(n.options.minDimensions=[0,0]),n.options.minDimensions[0]>r&&(r=n.options.minDimensions[0]);let c=[];for(let E=0;E<r;E++)n.options.columns[E]||(n.options.columns[E]={}),!n.options.columns[E].name&&p&&p[E]&&(n.options.columns[E].name=p[E]),n.options.columns[E].type=="dropdown"&&n.options.columns[E].url&&c.push({url:n.options.columns[E].url,index:E,method:"GET",dataType:"json",success:function(_){n.options.columns[this.index].source||(n.options.columns[this.index].source=[]);for(let v=0;v<_.length;v++)n.options.columns[this.index].source.push(_[v])}});c.length?jSuites.ajax(c,(function(){createTable.call(n)})):createTable.call(n)},getNextDefaultWorksheetName=function(n){let p=/^Sheet(\d+)$/,r=0;return n.worksheets.forEach((function(c){let E=p.exec(c.options.worksheetName);E&&(r=Math.max(r,parseInt(E[1])))})),"Sheet"+(r+1)},buildWorksheet=async function(){let n=this,p=(n.element,n.parent);typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,c]){typeof c.beforeinit=="function"&&c.beforeinit(n)})),libraryBase.jspreadsheet.current=n;let r=[];if(n.options.csv){let c=new Promise((E=>{jSuites.ajax({url:n.options.csv,method:"GET",dataType:"text",success:function(_){let v=(0,helpers.parseCSV)(_,n.options.csvDelimiter);if(n.options.csvHeaders==1&&v.length>0){let o=v.shift();if(o.length>0){n.options.columns||(n.options.columns=[]);for(let b=0;b<o.length;b++)n.options.columns[b]||(n.options.columns[b]={}),n.options.columns[b].title===void 0&&(n.options.columns[b].title=o[b])}}n.options.data=v,prepareTable.call(n),E()}})}));r.push(c)}else if(n.options.url){let c=new Promise((E=>{jSuites.ajax({url:n.options.url,method:"GET",dataType:"json",success:function(_){n.options.data=_.data?_.data:_,prepareTable.call(n),E()}})}));r.push(c)}else prepareTable.call(n);await Promise.all(r),typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,c]){typeof c.init=="function"&&c.init(n)}))},createWorksheetObj=function(n){let p=this.parent;n.worksheetName||(n.worksheetName=getNextDefaultWorksheetName(this.parent));let r={parent:p,options:n,filters:[],formula:[],history:[],selection:[],historyIndex:-1};return p.config.worksheets.push(r.options),p.worksheets.push(r),r},createWorksheet=function(n){let p=this.parent;p.creationThroughJss=!0,createWorksheetObj.call(this,n),p.element.tabs.create(n.worksheetName)},openWorksheet=function(n){this.parent.element.tabs.open(n)},deleteWorksheet=function(n){let p=this;p.parent.element.tabs.remove(n);let r=p.parent.worksheets.splice(n,1)[0];dispatch.A.call(p.parent,"ondeleteworksheet",r,n)},worksheetPublicMethods=[["selectAll",selection.Ub],["updateSelectionFromCoords",function(n,p,r,c){return selection.AH.call(this,n,p,r,c)}],["resetSelection",function(){return selection.gE.call(this)}],["getSelection",selection.Lo],["getSelected",selection.ef],["getSelectedColumns",selection.Jg],["getSelectedRows",selection.R5],["getData",getData],["setData",setData],["getValue",getValue],["getValueFromCoords",getValueFromCoords],["setValue",setValue],["setValueFromCoords",setValueFromCoords],["getWidth",getWidth],["setWidth",function(n,p){return setWidth.call(this,n,p)}],["insertRow",insertRow],["moveRow",function(n,p){return moveRow.call(this,n,p)}],["deleteRow",deleteRow],["hideRow",hideRow],["showRow",showRow],["getRowData",getRowData],["setRowData",setRowData],["getHeight",getHeight],["setHeight",function(n,p){return setHeight.call(this,n,p)}],["getMerge",merges.fd],["setMerge",function(n,p,r){return merges.FU.call(this,n,p,r)}],["destroyMerge",function(){return merges.VP.call(this)}],["removeMerge",function(n,p){return merges.Zp.call(this,n,p)}],["search",search],["resetSearch",resetSearch],["getHeader",getHeader],["getHeaders",getHeaders],["setHeader",setHeader],["getStyle",getStyle],["setStyle",function(n,p,r,c){return setStyle.call(this,n,p,r,c)}],["resetStyle",resetStyle],["insertColumn",insertColumn],["moveColumn",moveColumn],["deleteColumn",deleteColumn],["getColumnData",getColumnData],["setColumnData",setColumnData],["whichPage",pagination.ho],["page",pagination.MY],["download",download],["getComments",getComments],["setComments",setComments],["orderBy",orderBy.My],["undo",utils_history.tN],["redo",utils_history.ZS],["getCell",internal.tT],["getCellFromCoords",internal.Xr],["getLabel",internal.p9],["getConfig",getWorksheetConfig],["setConfig",setConfig],["getMeta",function(n){return meta.IQ.call(this,n)}],["setMeta",meta.iZ],["showColumn",showColumn],["hideColumn",hideColumn],["showIndex",internal.C6],["hideIndex",internal.TI],["getWorksheetActive",internal.$O],["openEditor",openEditor],["closeEditor",closeEditor],["createWorksheet",createWorksheet],["openWorksheet",openWorksheet],["deleteWorksheet",deleteWorksheet],["copy",function(n){n?cutControls():copy.call(this,!0)}],["paste",paste],["executeFormula",internal.Em],["getDataFromRange",getDataFromRange],["quantiyOfPages",pagination.$f],["getRange",selection.eO],["isSelected",selection.sp],["setReadOnly",setReadOnly],["isReadOnly",isReadOnly],["getHighlighted",selection.kV],["dispatch",dispatch.A],["down",down],["first",first],["last",last],["left",left],["right",right],["up",up],["openFilter",filter.N$],["resetFilters",filter.dr]],worksheetPublicMethodsLength=worksheetPublicMethods.length,factory=function(){},createWorksheets=async function(n,p,r){let c=p.worksheets;if(!c)throw new Error("JSS: worksheets are not defined");{let E={animation:!0,onbeforecreate:function(b,A){return A||getNextDefaultWorksheetName(n)},oncreate:function(b,A){if(n.creationThroughJss)n.creationThroughJss=!1;else{let l=b.tabs.headers.children[b.tabs.headers.children.length-2].innerHTML;createWorksheetObj.call(n.worksheets[0],{minDimensions:[10,15],worksheetName:l})}let T=n.worksheets[n.worksheets.length-1];T.element=A,buildWorksheet.call(T).then((function(){(0,toolbar.nK)(T),dispatch.A.call(T,"oncreateworksheet",T,p,n.worksheets.length-1)}))},onchange:function(b,A,T){n.worksheets.length!=0&&n.worksheets[T]&&(0,toolbar.nK)(n.worksheets[T])}};p.tabs==1?E.allowCreate=!0:E.hideHeaders=!0,E.data=[];let _=1;for(let b=0;b<c.length;b++)c[b].worksheetName||(c[b].worksheetName="Sheet"+_++),E.data.push({title:c[b].worksheetName,content:""});r.classList.add("jss_spreadsheet"),r.tabIndex=0;let v=jSuites.tabs(r,E),o=p.style;delete p.style;for(let b=0;b<c.length;b++)c[b].style&&Object.entries(c[b].style).forEach((function([A,T]){typeof T=="number"&&(c[b].style[A]=o[T])})),n.worksheets.push({parent:n,element:v.content.children[b],options:c[b],filters:[],formula:[],history:[],selection:[],historyIndex:-1}),await buildWorksheet.call(n.worksheets[b])}};factory.spreadsheet=async function(n,p,r){if(n.tagName=="TABLE"){p||(p={}),p.worksheets||(p.worksheets=[]);let E=(0,helpers.createFromTable)(n,p.worksheets[0]);p.worksheets[0]=E;let _=document.createElement("div");n.parentNode.insertBefore(_,n),n.remove(),n=_}let c={worksheets:r,config:p,element:n,el:n};return c.contextMenu=document.createElement("div"),c.contextMenu.className="jss_contextmenu",c.getWorksheetActive=internal.$O.bind(c),c.fullscreen=internal.Y5.bind(c),c.showToolbar=toolbar.ll.bind(c),c.hideToolbar=toolbar.Ar.bind(c),c.getConfig=getSpreadsheetConfig.bind(c),c.setConfig=setConfig.bind(c),c.setPlugins=function(E){c.plugins||(c.plugins={}),typeof E=="object"&&Object.entries(E).forEach((function([_,v]){c.plugins[_]=v.call(libraryBase.jspreadsheet,c,{},c.config)}))},c.setPlugins(p.plugins),await createWorksheets(c,p,n),c.element.appendChild(c.contextMenu),jSuites.contextmenu(c.contextMenu,{onclick:function(){c.contextMenu.contextmenu.close(!1)}}),c.config.fullscreen==1&&c.element.classList.add("fullscreen"),toolbar.ll.call(c),p.root?setEvents(p.root):setEvents(document),n.spreadsheet=c,c},factory.worksheet=function(n,p,r){let c={parent:n,options:{}};return r===void 0?n.worksheets.push(c):n.worksheets.splice(r,0,c),Object.assign(c.options,p),c};var utils_factory=factory;libraryBase.jspreadsheet=function(n,p){try{let r=[];return utils_factory.spreadsheet(n,p,r).then((c=>{libraryBase.jspreadsheet.spreadsheet.push(c),dispatch.A.call(c,"onload",c)})),r}catch(r){console.error(r)}},libraryBase.jspreadsheet.getWorksheetInstanceByName=function(n,p){let r=libraryBase.jspreadsheet.spreadsheet.find((c=>c.config.namespace===p));if(r)return{};if(n==null){let c=r.worksheets.map((E=>[E.options.worksheetName,E]));return Object.fromEntries(c)}return r.worksheets.find((c=>c.options.worksheetName===n))},libraryBase.jspreadsheet.setDictionary=function(n){jSuites.setDictionary(n)},libraryBase.jspreadsheet.destroy=function(n,p){if(n.spreadsheet){let r=libraryBase.jspreadsheet.spreadsheet.indexOf(n.spreadsheet);libraryBase.jspreadsheet.spreadsheet.splice(r,1);let c=n.spreadsheet.config.root||document;n.spreadsheet=null,n.innerHTML="",p&&destroyEvents(c)}},libraryBase.jspreadsheet.destroyAll=function(){for(let n=0;n<libraryBase.jspreadsheet.spreadsheet.length;n++){let p=libraryBase.jspreadsheet.spreadsheet[n];libraryBase.jspreadsheet.destroy(p.element)}},libraryBase.jspreadsheet.current=null,libraryBase.jspreadsheet.spreadsheet=[],libraryBase.jspreadsheet.helpers={},libraryBase.jspreadsheet.version=function(){return version},Object.entries(helpers).forEach((([n,p])=>{libraryBase.jspreadsheet.helpers[n]=p}));var src=libraryBase.jspreadsheet;jspreadsheet=__webpack_exports__.default})(),jspreadsheet}))});var Vn,Pn=Ht(()=>{Vn=`:root {\r
    --jss-border-color:#000;\r
}\r
\r
.jss_spreadsheet {\r
    outline: none;\r
}\r
\r
.jss_container {\r
    display:inline-block;\r
    padding-right:2px;\r
    box-sizing: border-box;\r
    overscroll-behavior: contain;\r
    outline: none;\r
}\r
\r
.fullscreen {\r
    position:fixed !important;\r
    top:0px;\r
    left:0px;\r
    width:100%;\r
    height:100%;\r
    z-index:21;\r
\r
    display: flex;\r
    flex-direction: column;\r
\r
    background-color:#ffffff;\r
}\r
\r
.fullscreen .jtabs-content {\r
    flex: 1;\r
    overflow: hidden;\r
}\r
\r
.fullscreen .jss_content {\r
    overflow:auto;\r
    width: 100% !important;\r
    height:100%;\r
    max-height: 100% !important;\r
}\r
\r
.fullscreen .jss_container {\r
    height:100%;\r
}\r
\r
.jss_content {\r
    display:inline-block;\r
    box-sizing: border-box;\r
    padding-right:3px;\r
    padding-bottom:3px;\r
    position:relative;\r
    scrollbar-width: thin;\r
    scrollbar-color: #666 transparent;\r
}\r
\r
@supports (-moz-appearance:none) {\r
    .jss_content { padding-right:10px; } \r
}\r
\r
.jss_content::-webkit-scrollbar {\r
    width: 8px;\r
    height: 8px;\r
}\r
\r
.jss_content::-webkit-scrollbar-track {\r
    background: #eee;\r
}\r
 \r
.jss_content::-webkit-scrollbar-thumb {\r
  background: #666; \r
}\r
\r
.jss_worksheet {\r
    border-collapse: separate;\r
    table-layout: fixed;\r
    white-space:  nowrap;\r
    empty-cells: show;\r
    border: 0px;\r
    background-color: #fff;\r
    width: 0;\r
\r
    border-top: 1px solid transparent;\r
    border-left: 1px solid transparent;\r
    border-right: 1px solid #ccc;\r
    border-bottom: 1px solid #ccc;\r
}\r
\r
.jss_worksheet > thead > tr > td\r
{\r
    border-top: 1px solid #ccc;\r
    border-left: 1px solid #ccc;\r
    border-right: 1px solid transparent;\r
    border-bottom: 1px solid transparent;\r
    background-color: #f3f3f3;\r
    padding: 2px;\r
    cursor: pointer;\r
    box-sizing: border-box;\r
    overflow: hidden;\r
    position: -webkit-sticky;\r
    position: sticky;\r
    top: 0;\r
    z-index:2;\r
}\r
\r
.jss_worksheet > thead > tr > td.dragging\r
{\r
    opacity:0.5;\r
}\r
\r
.jss_worksheet > thead > tr > td.selected\r
{\r
    background-color:#dcdcdc;\r
}\r
\r
.jss_worksheet > thead > tr > td.arrow-up\r
{\r
    background-repeat:no-repeat;\r
    background-position:center right 5px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='none' d='M0 0h24v24H0V0z'/%3E%3Cpath d='M7 14l5-5 5 5H7z' fill='gray'/%3E%3C/svg%3E");\r
    text-decoration:underline;\r
}\r
\r
.jss_worksheet > thead > tr > td.arrow-down\r
{\r
    background-repeat:no-repeat;\r
    background-position:center right 5px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='none' d='M0 0h24v24H0V0z'/%3E%3Cpath d='M7 10l5 5 5-5H7z' fill='gray'/%3E%3C/svg%3E");\r
    text-decoration:underline;\r
}\r
\r
.jss_worksheet > tbody > tr > td:first-child\r
{\r
    position:relative;\r
    background-color:#f3f3f3;\r
    text-align:center;\r
}\r
\r
.jss_worksheet > tbody.resizable > tr > td:first-child::before\r
{\r
    content:'\\00a0';\r
    width:100%;\r
    height:3px;\r
    position:absolute;\r
    bottom:0px;\r
    left:0px;\r
    cursor:row-resize;\r
}\r
\r
.jss_worksheet > tbody.draggable > tr > td:first-child::after\r
{\r
    content:'\\00a0';\r
    width:3px;\r
    height:100%;\r
    position:absolute;\r
    top:0px;\r
    right:0px;\r
    cursor:move;\r
}\r
\r
.jss_worksheet > tbody > tr.dragging > td\r
{\r
    background-color:#eee;\r
    opacity:0.5;\r
}\r
\r
.jss_worksheet > tbody > tr > td\r
{\r
    border-top:1px solid #ccc;\r
    border-left:1px solid #ccc;\r
    border-right:1px solid transparent;\r
    border-bottom:1px solid transparent;\r
    padding:4px;\r
    white-space: nowrap;\r
    box-sizing: border-box;\r
    line-height:1em;\r
}\r
\r
.jss_overflow > tbody > tr > td {\r
    overflow: hidden;\r
}\r
\r
.jss_worksheet > tbody > tr > td:last-child\r
{\r
    overflow: hidden;\r
}\r
\r
.jss_worksheet > tbody > tr > td > img\r
{\r
    display:inline-block;\r
    max-width:100px;\r
}\r
\r
.jss_worksheet > tbody > tr > td.readonly\r
{\r
    color:rgba(0,0,0,0.3)\r
}\r
.jss_worksheet > tbody > tr.selected > td:first-child\r
{\r
    background-color:#dcdcdc;\r
}\r
.jss_worksheet > tbody > tr > td > select,\r
.jss_worksheet > tbody > tr > td > input,\r
.jss_worksheet > tbody > tr > td > textarea\r
{\r
    border:0px;\r
    border-radius:0px;\r
    outline:0px;\r
    width:100%;\r
    margin:0px;\r
    padding:0px;\r
    padding-right:2px;\r
    background-color:transparent;\r
    box-sizing: border-box;\r
}\r
\r
.jss_worksheet > tbody > tr > td > textarea\r
{\r
    resize: none;\r
    padding-top:6px !important;\r
}\r
\r
.jss_worksheet > tbody > tr > td > input[type=checkbox]\r
{\r
    width:12px;\r
    margin-top:2px;\r
}\r
.jss_worksheet > tbody > tr > td > input[type=radio]\r
{\r
    width:12px;\r
    margin-top:2px;\r
}\r
\r
.jss_worksheet > tbody > tr > td > select\r
{\r
    -webkit-appearance: none;\r
    -moz-appearance: none;\r
    appearance: none;\r
    background-repeat: no-repeat;\r
    background-position-x: 100%;\r
    background-position-y: 40%;\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyBmaWxsPSdibGFjaycgaGVpZ2h0PScyNCcgdmlld0JveD0nMCAwIDI0IDI0JyB3aWR0aD0nMjQnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+PHBhdGggZD0nTTcgMTBsNSA1IDUtNXonLz48cGF0aCBkPSdNMCAwaDI0djI0SDB6JyBmaWxsPSdub25lJy8+PC9zdmc+);\r
}\r
\r
.jss_worksheet > tbody > tr > td.jss_dropdown\r
{\r
    background-repeat: no-repeat;\r
    background-position:top 50% right 5px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='none' d='M0 0h24v24H0V0z'/%3E%3Cpath d='M7 10l5 5 5-5H7z' fill='lightgray'/%3E%3C/svg%3E");\r
    text-overflow: ellipsis;\r
    overflow-x:hidden;\r
}\r
\r
.jss_worksheet > tbody > tr > td.jss_dropdown.jss_comments\r
{\r
    background:url("data:image/svg+xml,%0A%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='none' d='M0 0h24v24H0V0z'/%3E%3Cpath d='M7 10l5 5 5-5H7z' fill='lightgray'/%3E%3C/svg%3E") top 50% right 5px no-repeat, url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFuGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdEV2dD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlRXZlbnQjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDE5LTAxLTMxVDE4OjU1OjA4WiIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAxOS0wMS0zMVQxODo1NTowOFoiIHhtcDpNb2RpZnlEYXRlPSIyMDE5LTAxLTMxVDE4OjU1OjA4WiIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDphMTlhZDJmOC1kMDI2LTI1NDItODhjOS1iZTRkYjkyMmQ0MmQiIHhtcE1NOkRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDpkOGI5NDUyMS00ZjEwLWQ5NDktYjUwNC0wZmU1N2I3Nzk1MDEiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDplMzdjYmE1ZS1hYTMwLWNkNDUtYTAyNS1lOWYxZjk2MzUzOGUiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIj4gPHhtcE1NOkhpc3Rvcnk+IDxyZGY6U2VxPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY3JlYXRlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDplMzdjYmE1ZS1hYTMwLWNkNDUtYTAyNS1lOWYxZjk2MzUzOGUiIHN0RXZ0OndoZW49IjIwMTktMDEtMzFUMTg6NTU6MDhaIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmExOWFkMmY4LWQwMjYtMjU0Mi04OGM5LWJlNGRiOTIyZDQyZCIgc3RFdnQ6d2hlbj0iMjAxOS0wMS0zMVQxODo1NTowOFoiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE5IChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4En6MDAAAAX0lEQVQYlX3KOw6AIBBAwS32RpJADXfx0pTET+ERZJ8F8RODFtONsG0QAoh0CSDM82dqodaBdQXnfoLZQM7gPai+wjNNE8R4pTuAYNZSKZASqL7CMy0LxNgJp30fKYUDi3+vIqb/+rUAAAAASUVORK5CYII=') top right no-repeat;\r
}\r
\r
.jss_worksheet > tbody > tr > td > .color\r
{\r
    width:90%;\r
    height:10px;\r
    margin:auto;\r
}\r
\r
.jss_worksheet > tbody > tr > td > a {\r
    text-decoration: underline;\r
}\r
\r
.jss_worksheet > tbody > tr > td.highlight > a {\r
    color: blue;\r
    cursor: pointer;\r
}\r
\r
.jss_worksheet > tfoot > tr > td\r
{\r
    border-top: 1px solid #ccc;\r
    border-left: 1px solid #ccc;\r
    border-right: 1px solid transparent;\r
    border-bottom: 1px solid transparent;\r
    background-color: #f3f3f3;\r
    padding: 2px;\r
    cursor: pointer;\r
    box-sizing: border-box;\r
    overflow: hidden;\r
}\r
\r
.jss_worksheet .highlight {\r
    background-color:rgba(0,0,0,0.05);\r
}\r
\r
.jss_worksheet .highlight-top {\r
    border-top:1px solid #000;\r
    box-shadow: 0px -1px #ccc;\r
}\r
\r
.jss_worksheet .highlight-left {\r
    border-left:1px solid #000;\r
    box-shadow: -1px 0px #ccc;\r
}\r
\r
.jss_worksheet .highlight-right {\r
    border-right:1px solid #000;\r
}\r
\r
.jss_worksheet .highlight-bottom {\r
    border-bottom:1px solid #000;\r
}\r
\r
.jss_worksheet .highlight-top.highlight-left {\r
    box-shadow: -1px -1px #ccc;\r
    -webkit-box-shadow: -1px -1px #ccc;\r
    -moz-box-shadow: -1px -1px #ccc;\r
}\r
\r
.jss_worksheet .highlight-selected\r
{\r
    background-color:rgba(0,0,0,0.0);\r
}\r
.jss_worksheet .selection\r
{\r
    background-color:rgba(0,0,0,0.05);\r
}\r
.jss_worksheet .selection-left\r
{\r
    border-left:1px dotted #000;\r
}\r
.jss_worksheet .selection-right\r
{\r
    border-right:1px dotted #000;\r
}\r
.jss_worksheet .selection-top\r
{\r
    border-top:1px dotted #000;\r
}\r
.jss_worksheet .selection-bottom\r
{\r
    border-bottom:1px dotted #000;\r
}\r
.jss_corner\r
{\r
    position:absolute;\r
    background-color: rgb(0, 0, 0);\r
    height: 1px;\r
    width: 1px;\r
    border: 1px solid rgb(255, 255, 255);\r
    top:-2000px;\r
    left:-2000px;\r
    cursor:crosshair;\r
    box-sizing: initial;\r
    z-index:20;\r
    padding: 2px;\r
}\r
\r
.jss_worksheet .editor\r
{\r
    outline:0px solid transparent;\r
    overflow:visible;\r
    white-space: nowrap;\r
    text-align:left;\r
    padding:0px;\r
    box-sizing: border-box;\r
    overflow:visible !important;\r
}\r
\r
.jss_worksheet .editor > input\r
{\r
    padding-left:4px;\r
}\r
\r
.jss_worksheet .editor .jupload\r
{\r
    position:fixed;\r
    top:100%;\r
    z-index:40;\r
    user-select:none;\r
    -webkit-font-smoothing: antialiased;\r
    font-size: .875rem;\r
    letter-spacing: .2px;\r
    -webkit-border-radius: 4px;\r
    border-radius: 4px;\r
    -webkit-box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    padding:10px;\r
    background-color:#fff;\r
    width:300px;\r
    min-height:225px;\r
    margin-top:2px;\r
}\r
\r
.jss_worksheet .editor .jupload img\r
{\r
    width:100%;\r
    height:auto;\r
}\r
\r
.jss_worksheet .editor .jss_richtext\r
{\r
    position:fixed;\r
    top:100%;\r
    z-index:40;\r
    user-select:none;\r
    -webkit-font-smoothing: antialiased;\r
    font-size: .875rem;\r
    letter-spacing: .2px;\r
    -webkit-box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    padding:10px;\r
    background-color:#fff;\r
    width:358px;\r
    margin-top:2px;\r
    text-align:left;\r
    white-space: initial;\r
}\r
\r
.jss_worksheet .editor .jclose:after\r
{\r
    position:absolute;\r
    top:0;\r
    right:0;\r
    margin:10px;\r
    content:'close';\r
    font-family:'Material icons';\r
    font-size:24px;\r
    width:24px;\r
    height:24px;\r
    line-height:24px;\r
    cursor:pointer;\r
    text-shadow: 0px 0px 5px #fff;\r
}\r
\r
.jss_worksheet, .jss_worksheet td, .jss_corner\r
{\r
  -webkit-touch-callout: none;\r
  -webkit-user-select: none;\r
  -khtml-user-select: none;\r
  -moz-user-select: none;\r
  -ms-user-select: none;\r
  user-select: none;\r
  -webkit-user-drag: none;\r
  -khtml-user-drag: none;\r
  -moz-user-drag: none;\r
  -o-user-drag: none;\r
  user-drag: none;\r
}\r
\r
.jss_textarea\r
{\r
    position:absolute;\r
    top:-999px;\r
    left:-999px;\r
    width:1px;\r
    height:1px;\r
}\r
.jss_worksheet .dragline\r
{\r
    position:absolute;\r
}\r
.jss_worksheet .dragline div\r
{\r
    position:relative;\r
    top:-6px;\r
    height:5px;\r
    width:22px;\r
}\r
.jss_worksheet .dragline div:hover\r
{\r
    cursor:move;\r
}\r
\r
.jss_worksheet .onDrag\r
{\r
    background-color:rgba(0,0,0,0.6);\r
}\r
\r
.jss_worksheet .error\r
{\r
    border:1px solid red;\r
}\r
\r
.jss_worksheet thead td.resizing\r
{\r
    border-right-style:dotted !important;\r
    border-right-color:red !important;\r
}\r
\r
.jss_worksheet tbody tr.resizing > td\r
{\r
    border-bottom-style:dotted !important;\r
    border-bottom-color:red !important;\r
}\r
\r
.jss_worksheet tbody td.resizing\r
{\r
    border-right-style:dotted !important;\r
    border-right-color:red !important;\r
}\r
\r
.jss_worksheet .jdropdown-header\r
{\r
    border:0px !important;\r
    outline:none !important;\r
    width:100% !important;\r
    height:100% !important;\r
    padding:0px !important;\r
    padding-left:8px !important;\r
}\r
\r
.jss_worksheet .jdropdown-container\r
{\r
    margin-top:1px;\r
}\r
\r
.jss_worksheet .jdropdown-container-header {\r
    padding: 0px;\r
    margin: 0px;\r
    height: inherit;\r
}\r
\r
.jss_worksheet .jdropdown-picker\r
{\r
    border:0px !important;\r
    padding:0px !important;\r
    width:inherit;\r
    height:inherit;\r
}\r
\r
.jss_worksheet .jss_comments\r
{\r
    background:url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFuGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdEV2dD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlRXZlbnQjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDE5LTAxLTMxVDE4OjU1OjA4WiIgeG1wOk1ldGFkYXRhRGF0ZT0iMjAxOS0wMS0zMVQxODo1NTowOFoiIHhtcDpNb2RpZnlEYXRlPSIyMDE5LTAxLTMxVDE4OjU1OjA4WiIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDphMTlhZDJmOC1kMDI2LTI1NDItODhjOS1iZTRkYjkyMmQ0MmQiIHhtcE1NOkRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDpkOGI5NDUyMS00ZjEwLWQ5NDktYjUwNC0wZmU1N2I3Nzk1MDEiIHhtcE1NOk9yaWdpbmFsRG9jdW1lbnRJRD0ieG1wLmRpZDplMzdjYmE1ZS1hYTMwLWNkNDUtYTAyNS1lOWYxZjk2MzUzOGUiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIj4gPHhtcE1NOkhpc3Rvcnk+IDxyZGY6U2VxPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0iY3JlYXRlZCIgc3RFdnQ6aW5zdGFuY2VJRD0ieG1wLmlpZDplMzdjYmE1ZS1hYTMwLWNkNDUtYTAyNS1lOWYxZjk2MzUzOGUiIHN0RXZ0OndoZW49IjIwMTktMDEtMzFUMTg6NTU6MDhaIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249InNhdmVkIiBzdEV2dDppbnN0YW5jZUlEPSJ4bXAuaWlkOmExOWFkMmY4LWQwMjYtMjU0Mi04OGM5LWJlNGRiOTIyZDQyZCIgc3RFdnQ6d2hlbj0iMjAxOS0wMS0zMVQxODo1NTowOFoiIHN0RXZ0OnNvZnR3YXJlQWdlbnQ9IkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE5IChXaW5kb3dzKSIgc3RFdnQ6Y2hhbmdlZD0iLyIvPiA8L3JkZjpTZXE+IDwveG1wTU06SGlzdG9yeT4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4En6MDAAAAX0lEQVQYlX3KOw6AIBBAwS32RpJADXfx0pTET+ERZJ8F8RODFtONsG0QAoh0CSDM82dqodaBdQXnfoLZQM7gPai+wjNNE8R4pTuAYNZSKZASqL7CMy0LxNgJp30fKYUDi3+vIqb/+rUAAAAASUVORK5CYII=');\r
    background-repeat: no-repeat;\r
    background-position: top right;\r
}\r
\r
.jss_worksheet .sp-replacer\r
{\r
    margin: 2px;\r
    border:0px;\r
}\r
\r
.jss_worksheet > thead > tr.jss_filter > td > input\r
{\r
    border:0px;\r
    width:100%;\r
    outline:none;\r
}\r
\r
.jss_about {\r
    float: right;\r
    font-size: 0.7em;\r
    padding: 2px;\r
    text-transform: uppercase;\r
    letter-spacing: 1px;\r
    display: none;\r
}\r
.jss_about a {\r
    color: #ccc;\r
    text-decoration: none;\r
}\r
\r
.jss_about img {\r
    display: none;\r
}\r
\r
.jss_filter\r
{\r
    display:flex;\r
    justify-content:space-between;\r
    margin-bottom:4px;\r
}\r
\r
.jss_filter > div\r
{\r
    padding:8px;\r
    align-items:center;\r
}\r
\r
.jss_pagination\r
{\r
    display:flex;\r
    justify-content:space-between;\r
    align-items:center;\r
}\r
\r
.jss_pagination > div\r
{\r
    display:flex;\r
    padding:10px;\r
}\r
\r
.jss_pagination > div:last-child\r
{\r
    padding-right:10px;\r
    padding-top:10px;\r
}\r
\r
.jss_pagination > div > div\r
{\r
    text-align:center;\r
    width:36px;\r
    height:36px;\r
    line-height:34px;\r
    border:1px solid #ccc;\r
    box-sizing: border-box;\r
    margin-left:2px;\r
    cursor:pointer;\r
}\r
\r
.jss_page\r
{\r
    font-size:0.8em;\r
}\r
\r
.jss_page_selected\r
{\r
    font-weight:bold;\r
    background-color:#f3f3f3;\r
}\r
\r
.jss_toolbar\r
{\r
    display:flex;\r
    background-color:#f3f3f3;\r
    border:1px solid #ccc;\r
    padding:4px;\r
    margin:0px 2px 4px 1px;\r
}\r
\r
.jss_toolbar:empty\r
{\r
    display:none;\r
}\r
\r
.jss_worksheet .dragging-left\r
{\r
    background-repeat: no-repeat;\r
    background-position:top 50% left 0px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M14 7l-5 5 5 5V7z'/%3E%3Cpath fill='none' d='M24 0v24H0V0h24z'/%3E%3C/svg%3E");\r
}\r
\r
.jss_worksheet .dragging-right\r
{\r
    background-repeat: no-repeat;\r
    background-position:top 50% right 0px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath d='M10 17l5-5-5-5v10z'/%3E%3Cpath fill='none' d='M0 24V0h24v24H0z'/%3E%3C/svg%3E");\r
}\r
\r
.jss_hidden_index > tbody > tr > td:first-child,\r
.jss_hidden_index > thead > tr > td:first-child,\r
.jss_hidden_index > tfoot > tr > td:first-child,\r
.jss_hidden_index > colgroup > col:first-child\r
{\r
    display:none;\r
}\r
\r
\r
\r
.jss_worksheet .jrating {\r
    display: inline-flex;\r
}\r
.jss_worksheet .jrating > div {\r
    zoom: 0.55;\r
}\r
\r
.jss_worksheet .copying-top {\r
    border-top:1px dashed #000;\r
}\r
\r
.jss_worksheet .copying-left {\r
    border-left:1px dashed #000;\r
}\r
\r
.jss_worksheet .copying-right {\r
    border-right:1px dashed #000;\r
}\r
\r
.jss_worksheet .copying-bottom {\r
    border-bottom:1px dashed #000;\r
}\r
\r
.jss_worksheet .jss_column_filter {\r
    background-repeat: no-repeat;\r
    background-position: top 50% right 5px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='gray' width='18px' height='18px'%3E%3Cpath d='M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z'/%3E%3Cpath d='M0 0h24v24H0z' fill='none'/%3E%3C/svg%3E");\r
    text-overflow: ellipsis;\r
    overflow: hidden;\r
    padding: 0px;\r
    padding-left: 6px;\r
    padding-right: 20px;\r
}\r
\r
.jss_worksheet thead .jss_freezed, .jss_worksheet tfoot .jss_freezed {\r
    left: 0px;\r
    z-index: 3 !important;\r
    box-shadow: 2px 0px 2px 0.2px #ccc !important;\r
    -webkit-box-shadow: 2px 0px 2px 0.2px #ccc !important;\r
    -moz-box-shadow: 2px 0px 2px 0.2px #ccc !important;\r
}\r
\r
.jss_worksheet tbody .jss_freezed {\r
    position: relative;\r
    background-color: #fff;\r
    box-shadow: 1px 1px 1px 1px #ccc !important;\r
    -webkit-box-shadow: 2px 4px 4px 0.1px #ccc !important;\r
    -moz-box-shadow: 2px 4px 4px 0.1px #ccc !important;\r
}\r
\r
.red {\r
    color: red;\r
}\r
\r
.jss_worksheet > tbody > tr > td.readonly > input[type=checkbox],\r
.jss_worksheet > tbody > tr > td.readonly > input[type=radio] {\r
    pointer-events: none;\r
    opacity: 0.5;\r
}`});var Wn,Un=Ht(()=>{Wn=`.jss_worksheet > thead > tr > td\r
{\r
    border-top: 1px solid var(--border_color, #ccc);\r
    border-left: 1px solid var(--border_color, #ccc);\r
    background-color: var(--header_background, #f3f3f3);\r
    color: var(--header_color, #000);\r
}\r
\r
.jss_worksheet > thead > tr > td.selected\r
{\r
    background-color: var(--header_background_highlighted, #dcdcdc);\r
    color: var(--header_color_highlighted, #000);\r
}\r
\r
.jss_worksheet > tbody > tr > td:first-child\r
{\r
    background-color: var(--header_background, #f3f3f3);\r
    color: var(--header_color, #000);\r
}\r
\r
.jss_worksheet > tbody > tr > td\r
{\r
    background-color: var(--content_background, #fff);\r
    color: var(--content_color, #000);\r
    border-top: 1px solid var(--border_color, #ccc);\r
    border-left: 1px solid var(--border_color, #ccc);\r
}\r
\r
.jss_worksheet > tbody > tr.selected > td:first-child\r
{\r
    background-color: var(--header_background_highlighted, #dcdcdc);\r
    color: var(--header_color_highlighted, #000);\r
}\r
\r
.jss_worksheet .highlight {\r
    background-color: var(--selection, rgba(0,0,0,0.05));\r
}\r
\r
.jss_worksheet .highlight-top {\r
    border-top:1px solid var(--border_color_highlighted, #000);\r
}\r
\r
.jss_worksheet .highlight-left {\r
    border-left:1px solid var(--border_color_highlighted, #000);\r
}\r
\r
.jss_worksheet .highlight-right {\r
    border-right:1px solid var(--border_color_highlighted, #000);\r
}\r
\r
.jss_worksheet .highlight-bottom {\r
    border-bottom:1px solid var(--border_color_highlighted, #000);\r
}\r
\r
.jss_worksheet .highlight-selected\r
{\r
    background-color: var(--cursor, #eee);\r
}\r
\r
.jss_pagination > div > div\r
{\r
    color: var(--header_color, #000);\r
    background: var(--header_background, #f3f3f3);\r
    border: 1px solid var(--border_color, #ccc);\r
}\r
\r
.jss_toolbar\r
{\r
    background-color: var(--header_background, #f3f3f3);\r
    color: var(--header_color, #000);\r
    border: 1px solid var(--border_color, #ccc);\r
}\r
\r
.jss_toolbar .jtoolbar-item i {\r
    color: var(--content_color, #000);\r
}\r
\r
.jss_toolbar .jtoolbar-item:not(.jtoolbar-divisor):hover,\r
.jss_toolbar .jtoolbar-item.jpicker:hover > .jpicker-header {\r
    background-color: var(--content_background_highlighted, #f3f3f3);\r
    color: var(--content_color_highlighted, #000);\r
}\r
\r
.jss_toolbar .jtoolbar-divisor {\r
    background: var(--header_color, #ddd);\r
}\r
\r
.jss_contextmenu {\r
    border: 1px solid var(--border_color, #ccc);\r
    background: var(--menu_background, #fff);\r
    color: var(--menu_color, #555);\r
    box-shadow: var(--menu_box_shadow, 2px 2px 2px 0px rgba(143, 144, 145, 1));\r
    -webkit-box-shadow: var(--menu_box_shadow, 2px 2px 2px 0px rgba(143, 144, 145, 1));\r
    -moz-box-shadow: var(--menu_box_shadow, 2px 2px 2px 0px rgba(143, 144, 145, 1))\r
}\r
\r
.jss_contextmenu>div a {\r
    color: var(--menu_color, #555);\r
}\r
\r
.jss_contextmenu>div:not(.contextmenu-line):hover a {\r
    color: var(--menu_color_highlighted, #555);\r
}\r
\r
.jss_contextmenu>div:not(.contextmenu-line):hover {\r
    background: var(--menu_background_highlighted, #ebebeb);\r
}\r
\r
.jss_container input {\r
    color: var(--header_color, #000);\r
    background: var(--header_background, #f3f3f3);\r
}`});var qn,Yn=Ht(()=>{qn=`:root {\r
    --jbutton-color: #298BA8; \r
    --jactive-color: #007aff;\r
    --jsafe-area-top: env(safe-area-inset-top);\r
    --jsafe-area-bottom: env(safe-area-inset-bottom);\r
}\r
\r
[data-visible="false"], .row[data-visible="false"] {\r
    display: none;\r
}\r
\r
\r
div[data-before]:before {\r
    content: attr(data-before);\r
}\r
\r
.unselectable {\r
    -webkit-touch-callout: none;\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
}\r
\r
.jreadonly {\r
    pointer-events: none;\r
}\r
\r
.jdragging {\r
    opacity:0.2;\r
    filter: alpha(opacity=20);\r
}\r
\r
.jupload.input {\r
    position: relative;\r
    box-sizing: border-box;\r
    background-size: initial;\r
    height: 33px;\r
    min-height: initial;\r
    padding: 6px;\r
    padding-right: 30px;\r
}\r
\r
.jupload.input:before {\r
    content: "save";\r
    font-size: 18px;\r
    font-family: "Material Icons";\r
    color: #000;\r
    position: absolute;\r
    right: 5px;\r
}\r
\r
.jupload:empty:before {\r
    z-index: 0;\r
}\r
\r
.jupload img {\r
    width: 100%;\r
} \r
\r
.jupload.input img {\r
    width: initial;\r
    max-width: 100%;\r
    height: 100%;\r
}\r
\r
.jupload[data-multiple] {\r
    padding: 10px;\r
}\r
\r
.jupload[data-multiple] img {\r
    height: 70px;\r
    width: 100px;\r
    object-fit: cover;\r
    margin-right: 5px;\r
    margin-bottom: 5px;\r
}\r
\r
.jupload {\r
    position: relative;\r
    border: 1px dotted #eee;\r
    cursor: pointer;\r
    box-sizing: border-box;\r
    width: 100%;\r
    max-width: 100%;\r
    max-height: 100%;\r
    min-height: 180px;\r
}\r
\r
.jupload:not(.input):empty:before {\r
    content: "\\e2c3";\r
    font-family: "Material Icons";\r
    font-size: 90px;\r
    color: #eee;\r
    width: 100%;\r
    height: 100%;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
    position: absolute;\r
}\r
\r
.jupload-item {\r
    padding-right: 22px;\r
    border-radius: 1px;\r
    display: inline-block;\r
    position: relative;\r
}\r
\r
.jphoto {\r
    position: relative;\r
    border: 1px dotted #eee;\r
    cursor: pointer;\r
    box-sizing: border-box;\r
    width: 100%;\r
    display: flex;\r
    align-items: center;\r
    justify-content: center;\r
}\r
\r
.jphoto:empty:before {\r
    content: "\\e2c3";\r
    font-family: "Material Icons";\r
    font-size: 90px;\r
    color: #eee;\r
    width: 100%;\r
    height: 100%;\r
    text-align: center;\r
}\r
\r
.jremove {\r
    opacity: 0.2;\r
    filter: alpha(opacity=20);\r
}\r
\r
.round img {\r
    border-radius: 1000px;\r
}\r
\r
.jtooltip {\r
    position: fixed;\r
    top: 10px;\r
    left: 10px;\r
    z-index: 5;\r
\r
    font-family: initial;\r
    font-size: 12px;\r
    color: #000;\r
    background-color: #fff;\r
    border: 1px solid black;\r
    padding: 8px;\r
    margin: 10px;\r
\r
    display: block;\r
    animation: jfadeIn 0.5s;\r
    pointer-events: none;\r
}\r
\r
.jtooltip:empty {\r
    display: none;\r
}\r
\r
@keyframes jfadeIn {\r
     0% {\r
          opacity: 0;\r
     }\r
     100% {\r
          opacity: 1;\r
     }\r
}\r
\r
.jpanel {\r
    position: absolute;\r
    box-sizing: border-box;\r
    z-index: 10;\r
}\r
\r
.jpanel:focus {\r
    outline: 2px solid black;\r
    outline-offset: -1px;\r
    z-index: 1000 !important;\r
}\r
\r
.jpanel-action {\r
    position: absolute;\r
    width: 8px;\r
    height: 8px;\r
    background-color: white;\r
    border:1px solid black;\r
    box-sizing: border-box;\r
    pointer-events: auto;\r
    z-index: 1000;\r
}\r
\r
.jpanel-action[data-position="n-resize"] {\r
    top: -4px;\r
    left: calc(50% - 4px);\r
}\r
\r
.jpanel-action[data-position="ne-resize"] {\r
    top: -4px;\r
    left: calc(100% - 4px);\r
}\r
\r
.jpanel-action[data-position="e-resize"] {\r
    top: calc(50% - 4px);\r
    left: calc(100% - 4px);\r
}\r
\r
.jpanel-action[data-position="se-resize"] {\r
    top: calc(100% - 4px);\r
    left: calc(100% - 4px);\r
}\r
\r
.jpanel-action[data-position="s-resize"] {\r
    top: calc(100% - 4px);\r
    left: calc(50% - 4px);\r
}\r
\r
.jpanel-action[data-position="sw-resize"] {\r
    top: calc(100% - 4px);\r
    left: -4px;\r
}\r
\r
.jpanel-action[data-position="w-resize"] {\r
    top: calc(50% - 4px);\r
    left: -4px;\r
}\r
\r
.jpanel-action[data-position="nw-resize"] {\r
    top: -4px;\r
    left: -4px;\r
}\r
\r
.jpanel-action[data-position="nw-resize"] {\r
    top: -4px;\r
    left: -4px;\r
}\r
\r
.jpanel-action[data-action="rotate"] {\r
    top: -50px;\r
    left: calc(50% - 12px);\r
    width: 24px;\r
    height: 24px;\r
    border: 0;\r
    cursor: move;\r
    background-color: transparent;\r
}\r
\r
.jpanel-action[data-action="rotate"]:before {\r
    content: 'refresh';\r
    font-family: 'Material Icons';\r
    font-size: 24px;\r
}\r
\r
.jpanel-action[data-action="rotate"]:after {\r
    position: absolute;\r
    content: '';\r
    bottom: -22px;\r
    left: calc(50%);\r
    width: 1px;\r
    height: 28px;\r
    background-color: black;\r
}\r

/** Loading */\r
.jloading {\r
    position:fixed;\r
    z-index:10001;\r
    width:100%;\r
    left:0;\r
    right:0;\r
    top:0;\r
    bottom:0;\r
    background-color: rgba(0,0,0,0.7);\r
}\r
\r
.jloading::after {\r
    content:'';\r
    display:block;\r
    margin:0 auto;\r
    margin-top:50vh;\r
    width:40px;\r
    height:40px;\r
    border-style:solid;\r
    border-color:white;\r
    border-top-color:transparent;\r
    border-width:4px;\r
    border-radius:50%;\r
    -webkit-animation: jspin .8s linear infinite;\r
    animation: jspin .8s linear infinite;\r
}\r
\r
.jloading.jspin {\r
    background-color:transparent;\r
}\r
\r
.jloading.jspin::after {\r
    margin:0 auto;\r
    margin-top:80px;\r
    border-color:#aaa;\r
    border-top-color:transparent;\r
}\r
\r
/** Animations **/\r
.jfade-in {\r
    animation: jfade-in 2s forwards;\r
}\r
\r
.jfade-out {\r
    animation: jfade-out 1s forwards;\r
}\r
\r
.jslide-left-in {\r
    position: relative;\r
    animation: jslide-left-in 0.4s forwards;\r
}\r
\r
.jslide-left-out {\r
    position: relative;\r
    animation: jslide-left-out 0.4s forwards;\r
}\r
\r
.jslide-right-in {\r
    position: relative;\r
    animation: jslide-right-in 0.4s forwards;\r
}\r
\r
.jslide-right-out {\r
    position: relative;\r
    animation: jslide-right-out 0.4s forwards;\r
}\r
\r
.jslide-top-in {\r
    position: relative;\r
    animation: jslide-top-in 0.4s forwards;\r
}\r
\r
.jslide-top-out {\r
    position: relative;\r
    animation: jslide-top-out 0.2s forwards;\r
}\r
\r
.jslide-bottom-in {\r
    position: relative;\r
    animation: jslide-bottom-in 0.4s forwards;\r
}\r
\r
.jslide-bottom-out {\r
    position: relative;\r
    animation: jslide-bottom-out 0.1s forwards;\r
}\r
\r
.jslide-left-in > div {\r
    -webkit-transform: translateZ(0px);\r
    -webkit-transform: translate3d(0,0,0);\r
}\r
\r
.jslide-left-out > div {\r
    -webkit-transform: translateZ(0px);\r
    -webkit-transform: translate3d(0,0,0);\r
}\r
\r
.jslide-right-in > div {\r
    -webkit-transform: translateZ(0px);\r
    -webkit-transform: translate3d(0,0,0);\r
}\r
\r
.jslide-right-out > div {\r
    -webkit-transform: translateZ(0px);\r
    -webkit-transform: translate3d(0,0,0);\r
}\r
\r
.jspin {\r
    animation: jspin 2s infinite linear;\r
}\r
\r
/** Fadein and Fadeout **/\r
@keyframes jfade-in {\r
    0% { opacity: 0; }\r
    100% { opacity: 100; }\r
}\r
\r
@-webkit-keyframes jfade-in {\r
    0% { opacity: 0; }\r
    100% { opacity: 100; }\r
}\r
\r
@keyframes jfade-out {\r
    0% { opacity: 100; }\r
    100% { opacity: 0; }\r
}\r
\r
@-webkit-keyframes jfade-out {\r
    0% { opacity: 100; }\r
    100% { opacity: 0; }\r
}\r
\r
/** Keyframes Left to Right **/\r
@keyframes jslide-left-in {\r
    0% { left: -100%; }\r
    100% { left: 0%; }\r
}\r
\r
@-webkit-keyframes jslide-left-in {\r
    0% { left: -100%; }\r
    100% { left: 0%; }\r
}\r
    \r
@keyframes jslide-left-out {\r
    0% { left: 0%; }\r
    100% { left: -100%; }\r
}\r
\r
@-webkit-keyframes jslide-left-out {\r
    0% { left: 0%; }\r
    100% { left: -100%; }\r
}\r
\r
/** Keyframes Right to Left **/\r
@keyframes jslide-right-in {\r
    0% { left: 100%; }\r
    100% { left: 0%; }\r
}\r
\r
@-webkit-keyframes jslide-right-in\r
{\r
    0% { left: 100%; }\r
    100% { left: 0%; }\r
}\r
    \r
@keyframes jslide-right-out {\r
    0% { left: 0%; }\r
    100% { left: 100%; }\r
}\r
\r
@-webkit-keyframes jslide-right-out {\r
    0% { left: 0%; }\r
    100% { left: 100%; }\r
}\r
\r
/** Keyframes Top to Bottom **/\r
@keyframes jslide-top-in {\r
    0% { transform: translateY(-100%); }\r
    100% { transform: translateY(0%); }\r
}\r
\r
@-webkit-keyframes jslide-top-in {\r
    0% { transform: translateY(-100%); }\r
    100% { -webkit-transform: translateY(0%); }\r
}\r
    \r
@keyframes jslide-top-out {\r
    0% { transform: translateY(0%); }\r
    100% { transform: translateY(-100%); }\r
}\r
\r
@-webkit-keyframes jslide-top-out {\r
    0% { -webkit-transform: translateY(0%); }\r
    100% { -webkit-transform: translateY(-100%); }\r
}\r
\r
/** Keyframes Bottom to Top **/\r
@keyframes jslide-bottom-in {\r
    0% { transform: translateY(100%); }\r
    100% { transform: translateY(0%); }\r
}\r
\r
@-webkit-keyframes jslide-bottom-in {\r
    0% { transform: translateY(100%); }\r
    100% { -webkit-transform: translateY(0%); }\r
}\r
    \r
@keyframes jslide-bottom-out {\r
    0% { transform: translateY(0%); }\r
    100% { transform: translateY(100%); }\r
}\r
\r
@-webkit-keyframes jslide-bottom-out {\r
    0% { -webkit-transform: translateY(0%); }\r
    100% { -webkit-transform: translateY(100%); }\r
}\r
\r
@-webkit-keyframes jspin {\r
    from {\r
        -webkit-transform:rotate(0deg);\r
    }\r
    to {\r
        -webkit-transform:rotate(359deg);\r
    }\r
}\r
\r
@keyframes jspin {\r
    from {\r
        transform:rotate(0deg);\r
    }\r
    to {\r
        transform:rotate(359deg);\r
    }\r
}
.jcalendar {\r
    position:absolute;\r
    z-index:9000;\r
    display:none;\r
    box-sizing:border-box;\r
    -webkit-touch-callout: none;\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
    -webkit-tap-highlight-color: rgba(0,0,0,0);\r
    -webkit-tap-highlight-color: transparent;\r
    min-width:280px;\r
}\r
\r
.jcalendar.jcalendar-focus {\r
    display:block;\r
}\r
\r
.jcalendar .jcalendar-backdrop {\r
    position:fixed;\r
    top:0px;\r
    left:0px;\r
    z-index:9000;\r
    min-width:100%;\r
    min-height:100%;\r
    background-color:rgba(0,0,0,0.5);\r
    border:0px;\r
    padding:0px;\r
    display:none;\r
}\r
\r
.jcalendar .jcalendar-container {\r
    position:relative;\r
    box-sizing:border-box;\r
}\r
\r
.jcalendar .jcalendar-content {\r
    position:absolute;\r
    z-index:9001;\r
    -webkit-box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    -moz-box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    background-color:#fff;\r
}\r
\r
.jcalendar-header {\r
    text-align:center;\r
}\r
\r
.jcalendar-header span {\r
    margin-right:4px;\r
    font-size:1.1em;\r
    font-weight:bold;\r
}\r
\r
.jcalendar-prev {\r
    cursor:pointer;\r
    background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z%27 fill=%27%23000%27 /%3E%3Cpath fill=%27none%27 d=%27M0 0h24v24H0V0z%27/%3E%3C/svg%3E");\r
    background-position:center;\r
    background-repeat:no-repeat;\r
}\r
\r
.jcalendar-next {\r
    cursor:pointer;\r
    background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z%27 fill=%27%23000%27 /%3E%3Cpath fill=%27none%27 d=%27M0 0h24v24H0V0z%27/%3E%3C/svg%3E");\r
    background-position:center;\r
    background-repeat:no-repeat;\r
}\r
\r
.jcalendar-weekday {\r
    font-weight: 600;\r
    background-color: #fcfcfc;\r
    padding: 14px;\r
}\r
\r
.jcalendar-table {\r
    padding: 10px;\r
}\r
\r
.jcalendar-table > table {\r
    width:100%;\r
    background-color:#fff;\r
}\r
\r
.jcalendar-table > table > thead {\r
    cursor: pointer;\r
}\r
\r
.jcalendar-table thead td {\r
    padding: 10px;\r
    height: 40px;\r
}\r
\r
.jcalendar-table > table > tbody > tr {\r
    height: 34px;\r
}\r
\r
.jcalendar-table > table > tbody td {\r
    box-sizing:border-box;\r
    cursor:pointer;\r
    padding:9px;\r
    font-size:0.9em;\r
}\r
\r
.jcalendar-table tfoot td {\r
    padding:10px;\r
}\r
\r
.jcalendar-months td, .jcalendar-years td {\r
    height:24px;\r
} \r
\r
.jcalendar-input {\r
    padding-right:18px;\r
    background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27gray%27%3E%3Cpath d=%27M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z%27/%3E%3Cpath fill=%27none%27 d=%27M0 0h24v24H0z%27/%3E%3C/svg%3E");\r
    background-position:top 50% right 5px;\r
    background-repeat:no-repeat;\r
    box-sizing: border-box;\r
}\r
\r
.jcalendar-done {\r
    -webkit-box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    -moz-box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    box-shadow: 1px 1px 5px 0px rgba(0,0,0,0.39);\r
    background-color:#fff;\r
}\r
\r
.jcalendar-update {\r
    border:1px solid #ccc;\r
    background-color:#fff;\r
    border-radius:4px;\r
    padding:5px;\r
    width:100%;\r
}\r
\r
.jcalendar-container select {\r
    width:55px;\r
    display:inline-block;\r
    border:0px;\r
    padding:4px;\r
    text-align:center;\r
    font-size:1.1em;\r
    user-select:none;\r
    margin-right:10px;\r
}\r
\r
.jcalendar-container select:first-child {\r
    margin-right:2px;\r
}\r
\r
.jcalendar-selected {\r
    background-color:#eee;\r
}\r
\r
.jcalendar-reset, .jcalendar-confirm {\r
    text-transform:uppercase;\r
    cursor:pointer;\r
    color: var(--jactive-color);\r
}\r
\r
.jcalendar-controls {\r
    padding:15px;\r
\r
    -webkit-box-sizing: border-box;\r
    box-sizing: border-box;\r
    vertical-align:middle;\r
\r
    display: -webkit-box;\r
    display: -moz-box;\r
    display: -ms-flexbox;\r
    display: -webkit-flex;\r
    display: flex;\r
\r
    -webkit-flex-flow: row wrap;\r
    justify-content: space-between;\r
    align-items:center;\r
}\r
\r
.jcalendar-controls div {\r
    font-weight:bold;\r
}\r
\r
.jcalendar-fullsize  {\r
    position:fixed;\r
    width:100%;\r
    top:0px;\r
    left:0px;\r
}\r
\r
.jcalendar-fullsize .jcalendar-content\r
{\r
    position:fixed;\r
    width:100%;\r
    left:0px;\r
    bottom:0px;\r
}\r
\r
.jcalendar-focus.jcalendar-fullsize .jcalendar-backdrop {\r
    display:block;\r
}\r
\r
.jcalendar-sunday {\r
    color: red;\r
}\r
.jcalendar-disabled {\r
    color: #ccc;\r
}\r
\r
.jcalendar-time {\r
    display:flex;\r
}\r
\r
.jcalendar_warning {\r
    color: red;\r
}\r
\r
.jcalendar-hide-controls .jcalendar-controls {\r
    display: none;\r
}\r

.jcolor {\r
    display: none;\r
    outline: none;\r
    position: absolute;\r
}\r
\r
.jcolor-input {\r
    padding-right: 24px !important;\r
    background: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27black%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z%27/%3E%3C/svg%3E") top 50% right 4px no-repeat, content-box;\r
    box-sizing: border-box;\r
}\r
\r
.jcolor-content {\r
    position: absolute;\r
    z-index: 9000;\r
    user-select: none;\r
    -webkit-font-smoothing: antialiased;\r
    font-size: .875rem;\r
    letter-spacing: .2px;\r
    -webkit-border-radius: 4px;\r
    border-radius: 4px;\r
    -webkit-box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14), 0 3px 14px 2px rgba(0,0,0,0.12), 0 5px 5px -3px rgba(0,0,0,0.2);\r
    background-color:#fff;\r
    box-sizing: border-box;\r
    min-width: 260px;\r
}\r
\r
.jmodal .jcolor-content {\r
    position: fixed;\r
}\r
\r
.jcolor-controls {\r
    display: flex;\r
    padding: 10px;\r
    border-bottom: 1px solid #eee;\r
    margin-bottom: 5px;\r
}\r
\r
.jcolor-controls div {\r
    flex: 1;\r
    font-size: 1em;\r
    color: var(--jactive-color);\r
    text-transform: uppercase;\r
    font-weight: bold;\r
    box-sizing: border-box;\r
}\r
\r
.jcolor-content table {\r
    border-collapse: collapse;\r
    box-sizing: border-box;\r
}\r
\r
.jcolor-focus {\r
    display:block;\r
}\r
\r
.jcolor table {\r
    width:100%;\r
    height:100%;\r
    min-height: 160px;\r
}\r
\r
.jcolor td {\r
    padding: 7px;\r
}\r
\r
.jcolor-selected {\r
    background-repeat:no-repeat;\r
    background-size: 16px;\r
    background-position: center;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z%27 fill=%27white%27/%3E%3C/svg%3E");\r
}\r
\r
.jcolor-fullscreen {\r
    position: fixed;\r
    left: 0px;\r
    bottom: 0px;\r
    width:100%;\r
    max-height: 290px;\r
    border-radius: 0px;\r
    box-sizing: border-box;\r
}\r
\r
.jcolor-fullscreen .jcolor-controls {\r
    padding: 15px;\r
    -webkit-box-shadow: 1px 0px 1px 0px rgba(0,0,0,0.39);\r
    -moz-box-shadow: 1px 0px 1px 0px rgba(0,0,0,0.39);\r
    box-shadow: 1px 0px 1px 0px rgba(0,0,0,0.39);\r
}\r
\r
.jcolor-reset {\r
    text-align: left;\r
}\r
\r
.jcolor-close {\r
    text-align: right;\r
}\r
\r
.jcolor-backdrop {\r
    position: fixed;\r
    top: 0px;\r
    left: 0px;\r
    min-width: 100%;\r
    min-height: 100%;\r
    background-color: rgba(0,0,0,0.5);\r
    border: 0px;\r
    padding: 0px;\r
    z-index: 8000;\r
    display: none;\r
    \r
  -webkit-touch-callout: none; /* iOS Safari */\r
    -webkit-user-select: none; /* Safari */\r
     -khtml-user-select: none; /* Konqueror HTML */\r
       -moz-user-select: none; /* Firefox */\r
        -ms-user-select: none; /* Internet Explorer/Edge */\r
            user-select: none; /* Non-prefixed version, currently\r
                                  supported by Chrome and Opera */\r
}\r
\r
.jcolor-content .jtabs-content {\r
    padding: 7px;\r
}\r
\r
.jcolor-grid tr:first-child > td:first-child {\r
    border-top-left-radius: 3px;\r
}\r
\r
.jcolor-grid tr:first-child > td:last-child {\r
    border-top-right-radius: 3px;\r
}\r
\r
.jcolor-grid tr:last-child > td:first-child {\r
    border-bottom-left-radius: 3px;\r
}\r
\r
.jcolor-grid tr:last-child > td:last-child {\r
    border-bottom-right-radius: 3px;\r
}\r
\r
.jcolor-hsl {\r
    box-sizing: border-box;\r
}\r
\r
.jcolor-hsl > div {\r
    height: 100%;\r
    position: relative;\r
}\r
\r
.jcolor-hsl canvas {\r
    display: block;\r
    border-radius: 4px;\r
    -webkit-user-drag: none;\r
}\r
\r
.jcolor-point {\r
    height: 5px;\r
    width: 5px;\r
    background-color: #000;\r
    position: absolute;\r
    top: 50%;\r
    left: 50%;\r
    transform: translate(-50%, -50%);\r
    border-radius: 50%;\r
}\r
\r
.jcolor-sliders {\r
    padding: 10px 20px 10px 10px;\r
}\r
\r
.jcolor-sliders input {\r
    -webkit-appearance: none;\r
\r
    height: 12px;\r
    width: 80%;\r
\r
    background: #d3d3d3;\r
    opacity: 1;\r
\r
    border-radius: 30px;\r
    outline: none;\r
}\r
\r
.jcolor-sliders-input-subcontainer {\r
    display: flex;\r
    justify-content: space-between;\r
    align-items: center;\r
}\r
\r
.jcolor-sliders-input-container {\r
    margin-top: 4px;\r
    line-height: 0.8em;\r
    text-align: left;\r
}\r
\r
.jcolor-sliders-input-container > label {\r
    font-size: 10px;\r
    text-transform: uppercase;\r
    color: #bbbbbd;\r
}\r
\r
.jcolor-sliders-input-subcontainer > input {\r
    border: 0px;\r
    padding: 1px;\r
}\r
\r
.jcolor-sliders-input-container input::-webkit-slider-thumb {\r
    -webkit-appearance: none;\r
    height: 12px;\r
    width: 12px;\r
    border-radius: 50%;\r
    background: #000;\r
    border: 2px solid #fff;\r
    cursor: pointer;\r
}\r
\r
.jcolor-sliders-input-container input::-moz-range-thumb {\r
    -webkit-appearance: none;\r
    height: 12px;\r
    width: 12px;\r
    border-radius: 50%;\r
    background: #000;\r
    border: 2px solid #fff;\r
    cursor: pointer;\r
}\r
\r
.jcolor-sliders-final-color {\r
    padding: 6px;\r
    user-select: all;\r
    margin-top: 10px;\r
    text-align: center;\r
}\r
\r
.jcolor-sliders-final-color > div:nth-child(2) {\r
    width: 71px;\r
    text-transform: uppercase;\r
}\r
\r
.jcolor .jtabs .jtabs-headers-container .jtabs-controls {\r
    display: none !important;\r
}\r
\r
.jcolor .jtabs .jtabs-headers-container {\r
    display: flex !important;\r
    justify-content: center;\r
    padding: 4px;\r
}\r
\r
.jcolor .jtabs-headers > div:not(.jtabs-border) {\r
    padding: 2px !important;\r
    padding-left: 15px !important;\r
    padding-right: 15px !important;\r
    font-size: 0.8em;\r
}
.jcontextmenu {\r
    position:fixed;\r
    z-index:10000;\r
    background:#fff;\r
    color: #555;\r
    font-size: 11px;\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    user-select: none;\r
    -webkit-box-shadow: 2px 2px 2px 0px rgba(143, 144, 145, 1);\r
    -moz-box-shadow: 2px 2px 2px 0px rgba(143, 144, 145, 1);\r
    box-shadow: 2px 2px 2px 0px rgba(143, 144, 145, 1);\r
    border: 1px solid #C6C6C6;\r
    padding: 0px;\r
    padding-top:4px;\r
    padding-bottom:4px;\r
    margin:0px;\r
    outline:none;\r
    display:none;\r
}\r
\r
.jcontextmenu.jcontextmenu-focus {\r
    display:inline-block;\r
}\r
\r
.jcontextmenu > div {\r
    box-sizing: border-box;\r
    display: flex;\r
    padding: 8px 8px 8px 32px;\r
    width: 250px;\r
    position: relative;\r
    cursor: default;\r
    font-size: 11px;\r
    font-family:sans-serif;\r
    text-align: left;\r
    -webkit-box-align: center;\r
    align-items: center;\r
}\r
\r
.jcontextmenu > div::before {\r
    content: attr(data-icon);\r
    font-family: 'Material Icons' !important;\r
    font-size: 15px;\r
    position: absolute;\r
    left: 9px;\r
    line-height: 24px;\r
}\r
\r
.jcontextmenu.symbols > div::before {\r
    font-family: 'Material Symbols Outlined' !important;\r
}\r
\r
.jcontextmenu > div.header {\r
    display: none;\r
}\r
\r
.jcontextmenu > div a {\r
    color: #555;\r
    text-decoration: none;\r
    flex: 1;\r
    cursor: pointer;\r
}\r
\r
.jcontextmenu > div span {\r
    margin-right: 10px;\r
    font-size: 0.9em;\r
}\r
\r
.jcontextmenu .jcontextmenu-disabled a {\r
    color: #ccc;\r
}\r
\r
.jcontextmenu .jcontextmenu-disabled::before {\r
    color: #ccc;\r
}\r
\r
.jcontextmenu > div:hover {\r
    background: #ebebeb;\r
}\r
\r
.jcontextmenu hr {\r
    border: 1px solid #e9e9e9;\r
    border-bottom: 0;\r
    margin-top:5px;\r
    margin-bottom:5px;\r
}\r
\r
.jcontextmenu > hr:hover {\r
    background: transparent;\r
}\r
\r
.jcontextmenu .jcontextmenu {\r
    top: 4px;\r
    left: 99%;\r
    opacity: 0;\r
    position: absolute;\r
}\r
\r
.jcontextmenu > div:hover > .jcontextmenu {\r
    display: block;\r
    opacity: 1;\r
    -webkit-transform: translate(0, 0) scale(1);\r
    transform: translate(0, 0) scale(1);\r
    pointer-events: auto;\r
}\r
\r
@media only screen and (max-width: 420px) {\r
    .jcontextmenu {\r
        top: initial !important;\r
        left: 0px !important;\r
        bottom: 0px !important;\r
        width: 100vw;\r
        height: 260px;\r
        overflow: scroll;\r
        animation: jslide-bottom-in 0.4s forwards;\r
        padding-top: 0px;\r
    }\r
    .jcontextmenu div {\r
        width: 100%;\r
        text-align: center;\r
        border-bottom: 1px solid #ccc;\r
        padding: 15px;\r
    }\r
    .jcontextmenu > div.header {\r
        background-color: lightgray;\r
        padding: 5px;\r
        top: 0px;\r
        position: sticky;\r
        z-index: 2;\r
    }\r
    .jcontextmenu > div.header > a.title {\r
        text-align: left;\r
    }\r
\r
    .jcontextmenu > div.header > a.close {\r
        text-align: right;\r
    }\r
    .jcontextmenu a {\r
        font-size: 1.4em;\r
        text-transform: uppercase;\r
    }\r
    .jcontextmenu span {\r
        display: none;\r
    }\r
    .jcontextmenu span {\r
        display: none;\r
    }\r
    .jcontextmenu hr {\r
        display: none;\r
    }\r
}\r

.jdropdown {\r
    cursor:pointer;\r
    -webkit-touch-callout: none;\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
    box-sizing: border-box;\r
    background:#fff;\r
    -webkit-tap-highlight-color: transparent;\r
    display: inline-block;\r
}\r
\r
.jdropdown-backdrop {\r
    position:fixed;\r
    top:0px;\r
    left:0px;\r
    min-width:100%;\r
    min-height:100%;\r
    background-color:rgba(0,0,0,0.5);\r
    border:0px;\r
    padding:0px;\r
    z-index:8000;\r
    display:none;\r
}\r
\r
.jdropdown[disabled] {\r
    opacity: 0.5;\r
    pointer-events: none;\r
}\r
\r
.jdropdown-focus {\r
    position:relative;\r
}\r
\r
.jdropdown-focus .jdropdown-container {\r
    transform: translate3d(0,0,0);\r
}\r
\r
.jdropdown-default.jdropdown-focus .jdropdown-header {\r
    outline:auto 5px -webkit-focus-ring-color;\r
}\r
\r
.jdropdown-default.jdropdown-focus .jdropdown-header.jdropdown-add {\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27gray%27 width=%2724px%27 height=%2724px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z%27/%3E%3C/svg%3E");\r
}\r
\r
.jdropdown-container-header {\r
    padding:0px;\r
    margin:0px;\r
    position:relative;\r
    box-sizing: border-box;\r
}\r
\r
.jdropdown-header {\r
    width:100%;\r
    appearance: none;\r
    background-repeat: no-repeat;\r
    background-position:top 50% right 5px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath fill=%27none%27 d=%27M0 0h24v24H0V0z%27/%3E%3Cpath d=%27M7 10l5 5 5-5H7z%27 fill=%27gray%27/%3E%3C/svg%3E");\r
    text-overflow: ellipsis;\r
    cursor:pointer;\r
    box-sizing: border-box;\r
    -webkit-appearance: none;\r
    -moz-appearance: none;\r
    padding-right:30px !important;\r
}\r
\r
.jdropdown-insert-button {\r
    font-size: 1.4em;\r
    text-transform: uppercase;\r
    position:absolute;\r
    right: 30px;\r
    top: 4px;\r
    display:none;\r
}\r
\r
.jdropdown-container {\r
    min-width: inherit;\r
    transform: translate3d(-10000px,0,0);\r
    position:absolute;\r
    z-index:9001;\r
}\r
\r
.jdropdown-close {\r
    display:none;\r
    font-size:1em;\r
    color: var(--jactive-color);\r
    text-transform:uppercase;\r
    text-align:right;\r
    padding:12px;\r
    font-weight:bold;\r
}\r
\r
.jdropdown-content {\r
    min-width:inherit;\r
    margin:0px;\r
    box-sizing:border-box;\r
}\r
\r
.jdropdown-content:empty {\r
}\r
\r
.jdropdown-item {\r
    white-space: nowrap;\r
    text-align: left;\r
    text-overflow: ellipsis;\r
    overflow-x: hidden;\r
    color: #000;\r
    display: flex;\r
    align-items: center;\r
}\r
\r
.jdropdown-description {\r
    text-overflow: ellipsis;\r
    overflow: hidden;\r
    line-height: 1.5em;\r
}\r
\r
.jdropdown-image {\r
    margin-right:10px;\r
    width: 32px;\r
    height: 32px;\r
    border-radius:20px;\r
}\r
\r
.jdropdown-image-small {\r
    width:24px;\r
    height:24px;\r
}\r
\r
.jdropdown-icon {\r
    margin-right:10px;\r
    font-size: 30px;\r
    margin-left: -5px;\r
}\r
\r
.jdropdown-icon-small {\r
    font-size: 24px;\r
    margin-left: 0px;\r
}\r
\r
.jdropdown-title {\r
    font-size: 0.7em;\r
    text-overflow: ellipsis;\r
    overflow-x: hidden;\r
    display: block;\r
}\r
\r
/** Default visual **/\r
\r
.jdropdown-default .jdropdown-header {\r
    border:1px solid #ccc;\r
    padding:5px;\r
    padding-left:10px;\r
    padding-right:16px;\r
}\r
\r
.jdropdown-default .jdropdown-container {\r
    background-color:#fff;\r
}\r
\r
.jdropdown-default.jdropdown-focus.jdropdown-insert .jdropdown-header {\r
    padding-right:50px;\r
}\r
\r
.jdropdown-default.jdropdown-focus.jdropdown-insert .jdropdown-insert-button {\r
    display:block;\r
}\r
\r
.jdropdown-default .jdropdown-content\r
{\r
    min-width:inherit;\r
    border:1px solid #8fb1e3;\r
    margin:0px;\r
    background-color:#fff;\r
    box-sizing:border-box;\r
    min-height:10px;\r
    max-height:215px;\r
    overflow-y:auto;\r
}\r
\r
.jdropdown-default .jdropdown-item\r
{\r
    padding:4px;\r
    padding-left:8px;\r
    padding-right:40px;\r
}\r
\r
.jdropdown-default .jdropdown-item:hover\r
{\r
    background-color:#1f93ff;\r
    color:#fff;\r
}\r
\r
.jdropdown-default .jdropdown-cursor\r
{\r
    background-color:#eee;\r
}\r
\r
.jdropdown-default .jdropdown-selected\r
{\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIiAvPjxwYXRoIGQ9Ik05IDE2LjE3TDQuODMgMTJsLTEuNDIgMS40MUw5IDE5IDIxIDdsLTEuNDEtMS40MXoiIGZpbGw9IndoaXRlIiAvPjwvc3ZnPgo=);\r
    background-repeat:no-repeat;\r
    background-position:top 50% right 5px;\r
    background-color:#1f93ff;\r
    color:#fff;\r
}\r
\r
.jdropdown-default .jdropdown-group {\r
    margin-top:5px;\r
}\r
\r
.jdropdown-default .jdropdown-group .jdropdown-item {\r
    padding-left:16px;\r
}\r
\r
.jdropdown-default .jdropdown-group-name {\r
    padding-left: 8px;\r
    font-weight: bold;\r
    text-align: left;\r
}\r
\r
.jdropdown-default .jdropdown-reset_ {\r
    content:'x';\r
    position:absolute;\r
    top:0;\r
    right:0;\r
    margin:5px;\r
    margin-right:10px;\r
    font-size:12px;\r
    width:12px;\r
    cursor:pointer;\r
    text-shadow: 0px 0px 5px #fff;\r
    display:none;\r
    line-height: 1.8em;\r
}\r
\r
.jdropdown-default.jdropdown-focus .jdropdown-reset_ {\r
    display:block;\r
}\r
\r
/** Default render for mobile **/\r
\r
.jdropdown-picker.jdropdown-focus .jdropdown-backdrop {\r
    display:block;\r
}\r
\r
.jdropdown-picker .jdropdown-header {\r
    outline: none;\r
}\r
\r
.jdropdown-picker .jdropdown-container\r
{\r
    position:fixed;\r
    bottom:0px;\r
    left:0px;\r
    border-bottom:1px solid #e6e6e8;\r
    width:100%;\r
    background-color:#fff;\r
    box-sizing: border-box;\r
}\r
\r
.jdropdown-picker .jdropdown-close\r
{\r
    -webkit-box-shadow: 0px -1px 5px 0px rgba(0,0,0,0.39);\r
    -moz-box-shadow: 0px -1px 5px 0px rgba(0,0,0,0.39);\r
    box-shadow: 0px -1px 5px 0px rgba(0,0,0,0.39);\r
    background-color:#fff;\r
    display:block;\r
}\r
\r
.jdropdown-picker .jdropdown-content\r
{\r
    overflow-y:scroll;\r
    height:280px;\r
    background-color:#fafafa;\r
    border-top:1px solid #e6e6e8;\r
}\r
\r
.jdropdown-picker .jdropdown-group-name\r
{\r
    font-size: 1em;\r
    text-transform: uppercase;\r
    padding-top:10px;\r
    padding-bottom:10px;\r
    display: block;\r
    border-bottom: 1px solid #e6e6e8;\r
    padding-left:20px;\r
    padding-right:20px;\r
    text-align:center;\r
    font-weight:bold;\r
}\r
\r
.jdropdown-picker .jdropdown-item\r
{\r
    font-size: 1em;\r
    text-transform: uppercase;\r
    padding-top:10px;\r
    padding-bottom:10px;\r
    border-bottom: 1px solid #e6e6e8;\r
    padding-left:20px;\r
    padding-right:20px;\r
}\r
\r
.jdropdown-picker .jdropdown-selected\r
{\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIiAvPjxwYXRoIGQ9Ik05IDE2LjE3TDQuODMgMTJsLTEuNDIgMS40MUw5IDE5IDIxIDdsLTEuNDEtMS40MXoiIGZpbGw9IndoaXRlIiAvPjwvc3ZnPgo=);\r
    background-repeat:no-repeat;\r
    background-position:top 50% right 15px;\r
    background-color:#1f93ff;\r
    color:#fff;\r
}\r
\r
.jdropdown-picker .jdropdown-cursor\r
{\r
    background-color:#1f93ff;\r
    color:#fff;\r
}\r
\r
/** Default render for mobile searchbar **/\r
\r
.jdropdown-searchbar.jdropdown-focus\r
{\r
    position:fixed;\r
    top:0px !important;\r
    left:0px !important;\r
    width:100% !important;\r
    height:100% !important;\r
    background-color:#fafafa;\r
    padding:0px;\r
    z-index:9001;\r
    overflow-y:scroll;\r
    will-change: scroll-position;\r
    -webkit-overflow-scrolling: touch;\r
}\r
\r
.jdropdown-searchbar.jdropdown-focus .jdropdown-container-header\r
{\r
    position: fixed;\r
    top: 0px;\r
    left: 0px;\r
    z-index: 9002;\r
    padding: 6px;\r
    background-color:#fff;\r
    box-shadow: 0 1px 2px rgba(0,0,0,.1);\r
    width: 100%;\r
    height: 40px;\r
}\r
\r
.jdropdown-searchbar.jdropdown-focus .jdropdown-header\r
{\r
    border: 0px !important;\r
    background-position-x: 0% !important;\r
    background-position-y: 40% !important;\r
    background-repeat: no-repeat;\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuNSAxNGgtLjc5bC0uMjgtLjI3QzE1LjQxIDEyLjU5IDE2IDExLjExIDE2IDkuNSAxNiA1LjkxIDEzLjA5IDMgOS41IDNTMyA1LjkxIDMgOS41IDUuOTEgMTYgOS41IDE2YzEuNjEgMCAzLjA5LS41OSA0LjIzLTEuNTdsLjI3LjI4di43OWw1IDQuOTlMMjAuNDkgMTlsLTQuOTktNXptLTYgMEM3LjAxIDE0IDUgMTEuOTkgNSA5LjVTNy4wMSA1IDkuNSA1IDE0IDcuMDEgMTQgOS41IDExLjk5IDE0IDkuNSAxNHoiIGZpbGw9IiNlNmU2ZTgiLz48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIi8+PC9zdmc+);\r
    padding-left: 30px !important;\r
    padding-right: 60px !important;\r
}\r
\r
.jdropdown-searchbar.jdropdown-focus .jdropdown-close\r
{\r
    display:block;\r
}\r
\r
.jdropdown-searchbar .jdropdown-header {\r
    outline: none;\r
}\r
\r
.jdropdown-searchbar .jdropdown-container\r
{\r
    margin-top: 40px;\r
    width:100%;\r
}\r
\r
.jdropdown-searchbar .jdropdown-close\r
{\r
    position:fixed;\r
    top:0px;\r
    right:0px;\r
}\r
\r
.jdropdown-searchbar .jdropdown-content\r
{\r
    margin-top:10px;\r
}\r
\r
.jdropdown-searchbar .jdropdown-group\r
{\r
    margin-top:10px;\r
    margin-bottom:15px;\r
    background-color:#fff;\r
}\r
\r
.jdropdown-searchbar .jdropdown-group-name\r
{\r
    border-top: 1px solid #e6e6e8;\r
    border-bottom: 1px solid #e6e6e8;\r
    padding:10px;\r
    padding-left:12px;\r
    font-weight:bold;\r
}\r
\r
.jdropdown-searchbar .jdropdown-group-arrow\r
{\r
    float:right;\r
    width:24px;\r
    height:24px;\r
    background-repeat:no-repeat;\r
}\r
\r
.jdropdown-searchbar .jdropdown-group-arrow-down\r
{\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy40MSA4LjU5TDEyIDEzLjE3bDQuNTktNC41OEwxOCAxMGwtNiA2LTYtNiAxLjQxLTEuNDF6Ii8+PHBhdGggZmlsbD0ibm9uZSIgZD0iTTAgMGgyNHYyNEgwVjB6Ii8+PC9zdmc+);\r
}\r
\r
.jdropdown-searchbar .jdropdown-group-arrow-up\r
{\r
    background-image: url(data:image/svg+xml;base64,CjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuNDEgMTUuNDFMMTIgMTAuODNsNC41OSA0LjU4TDE4IDE0bC02LTYtNiA2eiIvPjxwYXRoIGQ9Ik0wIDBoMjR2MjRIMHoiIGZpbGw9Im5vbmUiLz48L3N2Zz4=);\r
}\r
\r
.jdropdown-searchbar .jdropdown-item\r
{\r
    padding-top:10px;\r
    padding-bottom:10px;\r
    border-bottom: 1px solid #e6e6e8;\r
    padding-left:15px;\r
    padding-right:40px;\r
    background-color:#fff;\r
    font-size:0.9em;\r
}\r
\r
.jdropdown-searchbar .jdropdown-description {\r
    text-overflow: ellipsis;\r
    overflow: hidden;\r
    max-width: calc(100% - 20px);\r
}\r
\r
.jdropdown-searchbar .jdropdown-content > .jdropdown-item:first-child\r
{\r
    border-top: 1px solid #e6e6e8;\r
}\r
\r
.jdropdown-searchbar .jdropdown-selected\r
{\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTkgMTYuMTdMNC44MyAxMmwtMS40MiAxLjQxTDkgMTkgMjEgN2wtMS40MS0xLjQxeiIgZmlsbD0iIzAwN2FmZiIvPjwvc3ZnPg==);\r
    background-repeat:no-repeat;\r
    background-position:top 50% right 15px;\r
}\r
\r
/** List render **/\r
\r
.jdropdown-list\r
{\r
}\r
\r
.jdropdown-list .jdropdown-container\r
{\r
    display:block;\r
}\r
\r
.jdropdown-list .jdropdown-header\r
{\r
    display:none;\r
}\r
\r
.jdropdown-list .jdropdown-group\r
{\r
    background-color:#fff;\r
}\r
\r
.jdropdown-list .jdropdown-group-name\r
{\r
    border-bottom: 1px solid #e6e6e8;\r
    padding-top:10px;\r
    padding-bottom:10px;\r
    font-weight:bold;\r
}\r
\r
.jdropdown-list .jdropdown-item\r
{\r
    padding-top:10px;\r
    padding-bottom:10px;\r
    border-bottom: 1px solid #e6e6e8;\r
    padding-left:10px;\r
    padding-right:40px;\r
    background-color:#fff;\r
}\r
\r
.jdropdown-list .jdropdown-selected\r
{\r
    background-image: url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAwaDI0djI0SDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTkgMTYuMTdMNC44MyAxMmwtMS40MiAxLjQxTDkgMTkgMjEgN2wtMS40MS0xLjQxeiIgZmlsbD0iIzAwN2FmZiIvPjwvc3ZnPg==);\r
    background-repeat:no-repeat;\r
    background-position:top 50% right 10px;\r
}\r
\r
@media only screen and (max-width : 800px)\r
{\r
    .jdropdown-list {\r
        width:100% !important;\r
        border:0px;\r
        padding:0px;\r
    }\r
\r
    .jdropdown-list .jdropdown-container {\r
        min-width:100%;\r
    }\r
\r
    .jdropdown-searchbar.jdropdown-focus .jdropdown-description {\r
        text-transform: uppercase;\r
    }\r
}\r
\r
.app .jdropdown-item {\r
    text-transform:uppercase;\r
}\r
\r
.jdropdown-create-container {\r
    margin: 10px;\r
    border: 1px solid #ccc;\r
    border-radius: 2px;\r
    padding: 6px;\r
}\r
\r
.jdropdown-color {\r
    background-color: #fff;\r
    border: 1px solid transparent;\r
    border-radius: 12px;\r
    width: 12px;\r
    height: 12px;\r
    margin-right: 6px;\r
}\r
\r
.jdropdown-item[data-disabled] {\r
    opacity: 0.5;\r
    pointer-events: none;\r
}
.jeditor-container {\r
    border:1px solid #ccc;\r
    box-sizing: border-box;\r
}\r
\r
.jeditor-container.with-margin {\r
    background-color: #f2f2f2;\r
    max-width: 1200px;\r
}\r
\r
.jeditor-dragging {\r
     border:1px dashed #000;\r
}\r
\r
.jeditor {\r
    outline:none;\r
    word-break: break-word;\r
}\r
\r
.jeditor-container.with-margin .jeditor {\r
    background-color: #fff;\r
    margin: 80px;\r
    min-height: 800px;\r
    padding: 80px;\r
    max-width: 800px;\r
}\r
\r
.jeditor[data-placeholder]:empty:before {\r
    content: attr(data-placeholder);\r
    color: lightgray;\r
}\r
\r
/** Snippet **/\r
\r
.jsnippet {\r
    margin-top:15px;\r
    cursor:pointer;\r
    border: 1px solid #ccc;\r
    position:relative;\r
}\r
\r
.jsnippet:focus {\r
    outline: none;\r
}\r
\r
.jsnippet img {\r
    width:100%;\r
}\r
\r
.jsnippet .jsnippet-title {\r
    padding:15px;\r
    font-size:1.4em;\r
}\r
\r
.jsnippet .jsnippet-description {\r
    padding-left:15px;\r
    padding-right:15px;\r
    font-size:1em;\r
}\r
\r
.jsnippet .jsnippet-host {\r
    padding:15px;\r
    text-transform:uppercase;\r
    font-size:0.8em;\r
    color:#777;\r
    text-align:right;\r
}\r
\r
.jsnippet .jsnippet-url {\r
    display:none;\r
}\r
\r
.jeditor .jsnippet:after {\r
    content: 'close';\r
    font-family: 'Material icons';\r
    font-size: 24px;\r
    width: 24px;\r
    height: 24px;\r
    line-height: 24px;\r
    cursor: pointer;\r
    text-shadow: 0px 0px 2px #fff;\r
    position: absolute;\r
    top: 12px;\r
    right: 12px;\r
}\r
\r
.jsnippet * {\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -o-user-select: none;\r
    user-select: none;\r
\r
    -webkit-user-drag: none;\r
    -khtml-user-drag: none;\r
    -moz-user-drag: none;\r
    -o-user-drag: none;\r
}\r
\r
.jeditor img {\r
    border:2px solid transparent;\r
    box-sizing: border-box;\r
}\r
\r
.jeditor img.resizing {\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -o-user-select: none;\r
    user-select: none;\r
\r
    -webkit-user-drag: none;\r
    -khtml-user-drag: none;\r
    -moz-user-drag: none;\r
    -o-user-drag: none;\r
}\r
\r
.jeditor img:focus {\r
    border: 2px solid #0096FD;\r
    outline: #0096FD;\r
}\r
\r
.jeditor .pdf {\r
    background-image: url("data:image/svg+xml,%3Csvg version=%271.1%27 id=%27Layer_1%27 xmlns=%27http://www.w3.org/2000/svg%27 xmlns:xlink=%27http://www.w3.org/1999/xlink%27 x=%270px%27 y=%270px%27 viewBox=%270 0 512 512%27 style=%27enable-background:new 0 0 512 512;%27 xml:space=%27preserve%27%3E%3Cpath style=%27fill:%23C30B15;%27 d=%27M511.344,274.266C511.77,268.231,512,262.143,512,256C512,114.615,397.385,0,256,0S0,114.615,0,256 c0,117.769,79.53,216.949,187.809,246.801L511.344,274.266z%27/%3E%3Cpath style=%27fill:%2385080E;%27 d=%27M511.344,274.266L314.991,77.913L119.096,434.087l68.714,68.714C209.522,508.787,232.385,512,256,512 C391.243,512,501.976,407.125,511.344,274.266z%27/%3E%3Cpolygon style=%27fill:%23FFFFFF;%27 points=%27278.328,333.913 255.711,77.913 119.096,77.913 119.096,311.652 %27/%3E%3Cpolygon style=%27fill:%23E8E6E6;%27 points=%27392.904,311.652 392.904,155.826 337.252,133.565 314.991,77.913 255.711,77.913 256.067,333.913 %27/%3E%3Cpolygon style=%27fill:%23FFFFFF;%27 points=%27314.991,155.826 314.991,77.913 392.904,155.826 %27/%3E%3Crect x=%27119.096%27 y=%27311.652%27 style=%27fill:%23FC0F1A;%27 width=%27273.809%27 height=%27122.435%27/%3E%3Cg%3E%3Cpath style=%27fill:%23FFFFFF;%27 d=%27M204.871,346.387c13.547,0,21.341,6.659,21.341,18.465c0,12.412-7.795,19.601-21.341,19.601h-9.611 v14.909h-13.471v-52.975L204.871,346.387L204.871,346.387z M195.26,373.858h8.93c5.904,0,9.308-2.952,9.308-8.552 c0-5.525-3.406-8.324-9.308-8.324h-8.93V373.858z%27/%3E%3Cpath style=%27fill:%23FFFFFF;%27 d=%27M257.928,346.387c16.649,0,28.152,10.746,28.152,26.487c0,15.666-11.655,26.488-28.683,26.488 h-22.25v-52.975H257.928z M248.619,388.615h9.611c8.249,0,14.151-6.357,14.151-15.665c0-9.384-6.205-15.817-14.757-15.817h-9.006 V388.615z%27/%3E%3Cpath style=%27fill:%23FFFFFF;%27 d=%27M308.563,356.982v12.26h23.763v10.596h-23.763v19.525h-13.471v-52.975h39.277v10.595h-25.806 V356.982z%27/%3E%3C/g%3E%3C/svg%3E%0A");\r
    background-repeat: no-repeat;\r
    background-size: cover;\r
    width:60px;\r
    height:60px;\r
}\r
\r
.jeditor-toolbar {\r
    width: fit-content;\r
    max-width: 100%;\r
    box-sizing: border-box;\r
    margin: 10px;\r
}\r
\r
.toolbar-on-top .jeditor-toolbar {\r
    width: initial;\r
    margin: 0px;\r
    box-shadow: 1px 1px 2px rgb(0 0 0 / 10%);\r
    display: block;\r
}\r
\r
.toolbar-on-top .jeditor {\r
    padding: 15px;\r
}\r
\r
.toolbar-on-top .jtoolbar .material-icons {\r
    font-size: 24px;\r
    transform: initial;\r
    margin: 4px;\r
}\r
\r
.toolbar-on-top .jtoolbar .jpicker-header {\r
    font-size: 1em;\r
    margin-top: 4px;\r
    margin-bottom: 4px;\r
}\r
\r
.jeditor table {\r
    border-collapse: collapse;\r
}\r
\r
.jeditor table td {\r
    border: 1px solid #bbb;\r
    height: 2em;\r
}\r
\r
.jeditor table td:focus {\r
    border: 1px solid blue;\r
}\r
\r
.jeditor .line-break {\r
    border-top: 1px dashed #ccc;\r
    display: flex;\r
    justify-content: center;\r
    pointer-events: none;\r
}\r
\r
.jeditor .line-break:before {\r
    content: 'New page';\r
    background-color: #fff;\r
    color: #ccc;\r
    margin: -1em;\r
    padding: 6px;\r
    position: absolute;\r
}
.jfloating {\r
    position:fixed;\r
    bottom:0px;\r
    right:0px;\r
    margin-right:5px;\r
\r
    -webkit-box-shadow: 0 2px 10px rgba(0,0,0,.2);\r
    -moz-box-shadow: 0 2px 10px rgba(0,0,0,.2);\r
    border:1px solid #ccc;\r
    background-color:#fff;\r
    box-sizing: border-box;\r
    padding-top:50px !important;\r
    z-index:9002;\r
    border-radius: 8px;\r
}\r
\r
.jfloating.jfloating-big {\r
    width: 510px !important;\r
    height: 472px !important;\r
}\r
\r
.jfloating.jfloating-small {\r
    width: 300px !important;\r
    height: 320px !important;\r
}\r
\r
.jfloating.jfloating-large {\r
    width: 600px !important;\r
    height: 600px !important;\r
}\r
\r
.jfloating:before {\r
    position:absolute;\r
    top:0;\r
    left:0;\r
    width:100%;\r
    content:attr(title);\r
    padding:15px;\r
    box-sizing: border-box;\r
    font-size:1.2em;\r
    box-shadow: 1px 1px 3px rgba(0,0,0,.2);\r
    background-color: #fff;\r
    border-radius: 8px 8px 0px 0px;\r
    background-color: #404040;\r
    font-size: .93rem;\r
    font-weight: 600;\r
    color: white;\r
    letter-spacing: .5px;\r
}\r
\r
.jfloating:after {\r
    content:'';\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath fill=%27%23FFF%27 d=%27M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    position:absolute;\r
    top:0;\r
    right:0;\r
    margin:14px;\r
    font-size:24px;\r
    width:24px;\r
    height:24px;\r
    cursor:pointer;\r
    text-shadow: 0px 0px 5px #fff;\r
}\r
\r
.jfloating_content {\r
    padding:20px;\r
    overflow-y:auto;\r
    max-height:100%;\r
    box-sizing: border-box;\r
    height: -webkit-fill-available;\r
}\r
\r
.jfloating.jfloating-minimized {\r
    height: 50px !important;\r
}\r
\r
.jfloating.jfloating-minimized .jfloating_content {\r
    display: none;\r
}\r

.jmodal {\r
    position:fixed;\r
    top:50%;\r
    left:50%;\r
    width:60%;\r
    height:60%;\r
    -webkit-box-shadow: 0 2px 12px rgba(0,0,0,.2);\r
    -moz-box-shadow: 0 2px 12px rgba(0,0,0,.2);\r
    border:1px solid #ccc;\r
    background-color:#fff;\r
    transform: translate(-50%, -50%);\r
    box-sizing: border-box;\r
    z-index:9002;\r
    border-radius: 4px;\r
    display: flex;\r
    flex-direction: column;\r
}\r
\r
.jmodal_title {\r
    padding: 20px;\r
    height: 70px;\r
    box-sizing: border-box;\r
    font-size: 1.4em;\r
    background-color: #fff;\r
    border-radius: 8px 8px 0px 0px;\r
    pointer-events: none;\r
    display: flex;\r
    -webkit-align-items: center;\r
    -webkit-box-align: center;\r
    align-items: center;\r
    border-bottom: 1px solid #eee;\r
}\r
\r
.jmodal_title > div {\r
    font-size: 1.4em;\r
}\r
\r
.jmodal_title[data-icon]:before {\r
    content: attr(data-icon);\r
    font-family: 'Material Icons' !important;\r
    width: 24px;\r
    height: 24px;\r
    font-size: 24px;\r
    margin-right: 10px;\r
    line-height: 24px;\r
}\r
\r
.jmodal_content {\r
    padding: 20px;\r
    overflow-y: auto;\r
    height: 100%;\r
    box-sizing: border-box;\r
    scrollbar-width: thin;\r
    scrollbar-color: #333 transparent;\r
}\r
\r
.jmodal_title:empty {\r
    display: none;\r
}\r
\r
.jmodal_title:empty + .jmodal_content {\r
    height: 100%;\r
}\r
\r
.jmodal_content::-webkit-scrollbar {\r
    height: 12px;\r
}\r
\r
.jmodal_content::-webkit-scrollbar {\r
    width: 12px;\r
}\r
\r
.jmodal_content::-webkit-scrollbar-track {\r
    border: 1px solid #fff;\r
    background: #eee;\r
}\r
\r
.jmodal_content::-webkit-scrollbar-thumb {\r
    border: 1px solid #fff;\r
    background: #888;\r
}\r
\r
.jmodal:after {\r
    content: '';\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    position: absolute;\r
    top: 0;\r
    right: 0;\r
    margin: 25px;\r
    font-size: 24px;\r
    width: 24px;\r
    height: 24px;\r
    cursor: pointer;\r
    text-shadow: 0px 0px 5px #fff;\r
}\r
\r
.jmodal_fullscreen {\r
    width: 100% !important;\r
    height: 100% !important;\r
    top: 0px;\r
    left: 0px;\r
    transform: none;\r
    border: 0px;\r
    border-radius: 0px;\r
}\r
\r
.jmodal_backdrop {\r
    position: fixed;\r
    top: 0px;\r
    left: 0px;\r
    min-width: 100%;\r
    min-height: 100%;\r
    background-color: rgba(0,0,0,0.2);\r
    border: 0px;\r
    padding: 0px;\r
    z-index: 8000;\r
    display: none;\r
\r
  -webkit-touch-callout: none; /* iOS Safari */\r
    -webkit-user-select: none; /* Safari */\r
     -khtml-user-select: none; /* Konqueror HTML */\r
       -moz-user-select: none; /* Firefox */\r
        -ms-user-select: none; /* Internet Explorer/Edge */\r
            user-select: none; /* Non-prefixed version, currently\r
                                  supported by Chrome and Opera */\r
}\r
\r
.jmodal_content .jcalendar .jcalendar-content,\r
.jmodal_content .jdropdown-container {\r
    position: fixed;\r
}\r

.jnotification {\r
    position: fixed;\r
    z-index: 10000;\r
    -webkit-box-sizing: border-box;\r
    box-sizing: border-box;\r
    padding: 10px;\r
    bottom: 0px;\r
}\r
\r
.jnotification-container {\r
    -webkit-box-shadow: 0px 2px 15px -5px rgba(0, 0, 0, 0.7);\r
    box-shadow: 0px 2px 15px -5px rgba(0, 0, 0, 0.7);\r
    padding: 12px;\r
    border-radius: 8px;\r
\r
    background-color: #000;\r
    background: rgba(92,92,92,1);\r
    background: linear-gradient(0deg, rgba(92,92,92,1) 0%, rgba(77,77,77,1) 100%);\r
    color: #fff;\r
    width: 320px;\r
    margin: 30px;\r
    padding: 20px;\r
}\r
\r
.jnotification-close {\r
    content: '';\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2720%27 height=%2720%27 viewBox=%270 0 24 24%27 fill=%27white%27%3E%3Cpath d=%27M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    font-size: 20px;\r
    width: 20px;\r
    height: 20px;\r
    cursor: pointer;\r
}\r
\r
.jnotification-title {\r
    font-weight: bold;\r
}\r
\r
.jnotification-header {\r
    display: flex;\r
    padding-bottom: 5px;\r
}\r
\r
.jnotification-header:empty {\r
    display: none;\r
}\r
\r
.jnotification-image {\r
    margin-right: 5px;\r
}\r
\r
.jnotification-image:empty {\r
    display: none;\r
}\r
\r
.jnotification-image img {\r
    width: 24px;\r
}\r
\r
.jnotification-name {\r
    text-transform: uppercase;\r
    font-size: 0.9em;\r
    flex: 1;\r
    letter-spacing: 0.1em;\r
}\r
\r
.jnotification-error .jnotification-container {\r
    background: rgb(182,38,6);\r
    background: linear-gradient(0deg, rgba(170,41,13,1) 0%, rgba(149,11,11,1) 100%);\r
}\r
\r
@media (max-width: 800px) {\r
    .jnotification {\r
        top: calc(0px + var(--jsafe-area-top));\r
        width: 100%;\r
    }\r
    .jnotification-container {\r
        background: rgba(255,255,255,0.95);\r
        border: 1px solid #eee;\r
        color: #444;\r
        margin: 0px;\r
        width: initial;\r
    }\r
    .jnotification-error .jnotification-container {\r
        background: rgba(255,255,255,0.95);\r
        color: #790909;\r
    }\r
    .jnotification-close {\r
        background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2720%27 height=%2720%27 viewBox=%270 0 24 24%27 fill=%27black%27%3E%3Cpath d=%27M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    }\r
}\r
\r
.jnotification-header {\r
    display: -webkit-box;\r
    display: -webkit-flex;\r
    display: -ms-flexbox;\r
    display: flex;\r
    -webkit-box-pack: start;\r
    -webkit-justify-content: flex-start;\r
    -ms-flex-pack: start;\r
    justify-content: flex-start;\r
    -webkit-box-align: center;\r
    -webkit-align-items: center;\r
    -ms-flex-align: center;\r
    align-items: center;\r
}
.jpicker {\r
    cursor: pointer;\r
    white-space: nowrap;\r
    display: inline-flex;\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
    outline: none;\r
    position: relative;\r
    min-height: 26px;\r
}\r
\r
.jpicker-header {\r
    background-repeat: no-repeat;\r
    background-position: top 50% right 5px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath fill=%27none%27 d=%27M0 0h24v24H0V0z%27/%3E%3Cpath d=%27M7 10l5 5 5-5H7z%27 fill=%27gray%27/%3E%3C/svg%3E");\r
    text-overflow: ellipsis;\r
    cursor: pointer;\r
    box-sizing: border-box;\r
    text-align: left;\r
    outline: none;\r
    line-height: 24px;\r
    padding: 2px 35px 2px 12px;\r
    border-radius: 4px;\r
}\r
\r
.jpicker-header:hover {\r
    background-color: #f2f2f2;\r
}\r
\r
.jpicker-content {\r
    position: absolute;\r
    top: 0;\r
    display: none;\r
    box-shadow: 0 4px 5px 0 rgba(0,0,0,0.14), 0 1px 10px 0 rgba(0,0,0,0.12), 0 2px 4px -1px rgba(0,0,0,0.2);\r
    border-radius: 4px;\r
    background-color: #fff;\r
    padding: 4px;\r
    z-index: 50;\r
    text-align: left;\r
    max-height: 250px;\r
    scrollbar-width: thin;\r
    scrollbar-color: #333 transparent;\r
}\r
\r
.jpicker-content::-webkit-scrollbar {\r
    width: 8px;\r
}\r
\r
.jpicker-content::-webkit-scrollbar-track {\r
    background: #eee;\r
}\r
 \r
.jpicker-content::-webkit-scrollbar-thumb {\r
    background: #888;\r
}\r
 \r
.jpicker-content > div {\r
    padding: 6px;\r
    padding-left: 15px;\r
    padding-right: 15px;\r
}\r
\r
.jpicker-focus > .jpicker-content {\r
    display: block;\r
}\r
\r
.jpicker-content > div:hover {\r
    background-color:#efefef;\r
}\r
\r
.jpicker-content > div:empty {\r
    opacity: 0;\r
}\r
\r
.jpicker-header > i, .jpicker-header > div {\r
    display: block;\r
}\r
\r
.jpicker-focus > .jpicker-content.jpicker-columns {\r
    display: flex !important ;\r
    justify-content: center;\r
    flex-wrap: wrap;\r
}\r
\r
.jpicker-focus .jpicker-content.jpicker-grid {\r
    display: inline-grid;\r
}\r
\r

\r
.jprogressbar\r
{\r
    cursor:pointer;\r
    -webkit-touch-callout: none;\r
    -webkit-user-select: none;\r
    -khtml-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
    box-sizing: border-box;\r
    background:#fff;\r
    -webkit-tap-highlight-color: transparent;\r
    display: inline-block;\r
    box-sizing: border-box;\r
    cursor:pointer;\r
    border:1px solid #ccc;\r
    position:relative;\r
}\r
\r
.jprogressbar::before {\r
    content:attr(data-value);\r
    position:absolute;\r
    margin:5px;\r
    margin-left:10px;\r
}\r
\r
.jprogressbar-header::placeholder\r
{\r
    color:#000;\r
}\r
\r
.jprogressbar:focus {\r
    outline: auto 5px -webkit-focus-ring-color;\r
}\r
\r
.jprogressbar > div {\r
    background-color: #eee;\r
    background-color: red;\r
    box-sizing: border-box;\r
    height:31px;\r
}
.jrating {\r
    display:flex;\r
}\r
.jrating > div {\r
    width:24px;\r
    height:24px;\r
    line-height:24px;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z%27 fill=%27gray%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
}\r
\r
.jrating .jrating-over {\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27 fill=%27black%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    opacity: 0.7;\r
}\r
\r
.jrating .jrating-selected {\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27 fill=%27red%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
}\r

.jsearch {\r
    position: relative;\r
    display: none;\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
}\r
\r
.jsearch_container {\r
    position: absolute;\r
    box-shadow: 0 1px 2px 0 rgba(60,64,67,0.302), 0 2px 6px 2px rgba(60,64,67,0.149);\r
    border: none;\r
    -webkit-border-radius: 4px;\r
    border-radius: 4px;\r
    width: 280px;\r
    padding: 8px 0;\r
    z-index: 1;\r
\r
    -webkit-box-shadow: 0 2px 4px rgba(0,0,0,0.2);\r
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);\r
    -webkit-transition: opacity .218s;\r
    transition: opacity .218s;\r
    background: #fff;\r
    border: 1px solid rgba(0,0,0,.2);\r
    cursor: pointer;\r
    margin: 0;\r
    min-width: 300px;\r
    outline: none;\r
    width: auto;\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
}\r
\r
.jsearch_container:empty:after {\r
    content: attr(data-placeholder);\r
}\r
\r
.jsearch_container > div {\r
    color: #333;\r
    cursor: pointer;\r
    display: -webkit-box;\r
    display: -webkit-flex;\r
    display: flex;\r
    padding: 5px 10px;\r
    user-select: none;\r
    -webkit-align-items: center;\r
    align-items: center;\r
    \r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
}\r
\r
.jsearch_container > div:hover {\r
    background-color: #e8eaed;\r
}\r
\r
.jsearch_container > div > img {\r
    width: 32px;\r
    height: 32px;\r
    user-select: none;\r
    border-radius: 16px;\r
    margin-right: 2px;\r
}\r
\r
.jsearch_container > div > div {\r
    overflow: hidden;\r
    text-overflow: ellipsis;\r
    margin-left: 2px;\r
    max-width: 300px;\r
    white-space: nowrap;\r
    user-select: none;\r
}\r
\r
.jsearch_container .selected {\r
    background-color: #e8eaed;\r
}
.jslider {\r
    outline: none;\r
}\r
\r
.jslider-focus {\r
    width: 100% !important;\r
    height: 100% !important;\r
}\r
\r
.jslider-focus img {\r
    display: none;\r
}\r
\r
.jslider img {\r
    width: 100px;\r
}\r
\r
.jslider-left::before {\r
    position: fixed;\r
    left: 15px;\r
    top: 50%;\r
    content:'arrow_back_ios';\r
    color: #fff;\r
    width: 30px;\r
    height: 30px;\r
    font-family: 'Material Icons';\r
    font-size: 30px;\r
    /* before it was 0px 0px 0px #000 */\r
    text-shadow: 0px 0px 6px rgb(56,56,56);\r
    text-align: center;\r
    cursor: pointer;\r
}\r
\r
.jslider-right::after {\r
    position: fixed;\r
    right: 15px;\r
    top: 50%;\r
    content: 'arrow_forward_ios';\r
    color: #fff;\r
    width: 30px;\r
    height: 30px;\r
    font-family: 'Material Icons';\r
    font-size: 30px;\r
    /* before it was 0px 0px 0px #000 */\r
    text-shadow: 0px 0px 6px rgb(56,56,56);\r
    text-align: center;\r
    cursor: pointer;\r
}\r
\r
.jslider-close {\r
    width:24px;\r
    height:24px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27 fill=%27white%27%3E%3Cpath d=%27M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
    position:fixed;\r
    top:15px;\r
    right:15px;\r
    cursor:pointer;\r
    z-index:3000;\r
\r
    display: block !important;\r
}\r
\r
.jslider-counter {\r
    height:24px;\r
    background-color: transparent;\r
    position:fixed;\r
    left: 50%;\r
    transform: translateX(-50%);\r
    bottom: 15px;\r
    cursor:pointer;\r
    z-index:3000;\r
\r
    display: flex;\r
    display: -webkit-flex;\r
    -webkit-justify-content: center;\r
    -webkit-align-items: center;   \r
    -webkit-flex-direction: row;\r
    justify-content: center;\r
    align-items: center;\r
    flex-direction: row;\r
}\r
\r
.jslider-caption {\r
    position: fixed;\r
    max-width: 90vw;\r
    text-overflow: ellipsis;\r
    white-space: nowrap;\r
    overflow: hidden;\r
    top:15px;\r
    left: 15px;\r
    z-index:3000;\r
    color: #FFF;\r
    font-size: 1rem;\r
\r
    display: block !important;\r
}\r
\r
.jslider-counter div {\r
    width: 10px;\r
    height: 10px;\r
    background: #fff;\r
    border-radius: 50%;\r
    margin: 0px 5px;\r
\r
    display: block !important;\r
}\r
\r
.jslider-counter .jslider-counter-focus {\r
    background-color: cornflowerblue;\r
    pointer-events: none;\r
}\r
\r
.jslider-focus {\r
    position:fixed;\r
    left:0;\r
    top:0;\r
    width: 100%;\r
    min-height:100%;\r
    max-height:100%;\r
    z-index:2000;\r
    margin:0px;\r
    box-sizing:border-box;\r
\r
    background-color:rgba(0,0,0,0.8);\r
    -webkit-transition-duration: .05s;\r
    transition-duration: .05s;\r
    display: flex;\r
    -ms-flex-align: center;\r
    -webkit-align-items: center;\r
    -webkit-box-align: center;\r
\r
    align-items: center;\r
}\r
\r
.jslider-focus img {\r
    width: 50vw;\r
    height: auto;\r
    box-sizing: border-box;\r
    margin:0 auto;\r
    vertical-align:middle;\r
    display:none;\r
}\r
\r
.jslider-focus img.jslider-vertical {\r
    width: auto;\r
    /* before it was 50vh */\r
    height: 80vh;\r
}\r
\r
@media only screen and (max-width: 576px) {\r
    .jslider-focus img.jslider-vertical {\r
        width: 99vw !important;\r
        height: auto !important;\r
    }\r
\r
    .jslider-focus img {\r
        width: 100vw !important;\r
        height: auto !important;\r
    }\r
}\r
\r
.jslider-grid {\r
    display: -ms-grid;\r
    display: grid;\r
    grid-gap: 1px;\r
    position: relative;\r
}\r
\r
.jslider-grid[data-number='2'] {\r
    -ms-grid-columns: 1fr 50%;\r
    grid-template-columns: 1fr 50%;\r
}\r
\r
.jslider-grid[data-number='3'] {\r
    -ms-grid-columns: 1fr 33%;\r
    grid-template-columns: 1fr 33%;\r
}\r
\r
.jslider-grid[data-number='4'] {\r
    -ms-grid-columns: 1fr 25%;\r
    grid-template-columns: 1fr 25%;\r
}\r
\r
.jslider-grid img {\r
    display: none;\r
    width: 100%;\r
    height: 100%;\r
    object-fit: cover;\r
}\r
\r
.jslider-grid[data-total]:after {\r
    content: attr(data-total) "+";\r
    font-size: 1.5em;\r
    position:absolute;\r
    color: #fff;\r
    right: 15px;\r
    bottom: 6px;\r
}\r
\r
.jslider-grid img:first-child {\r
    -ms-grid-column: 1;\r
    -ms-grid-row: 1;\r
    grid-column: 1;\r
    grid-row: 1;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='2'] img:nth-child(2) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 1;\r
    grid-column: 2;\r
    grid-row: 1;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='3'] img:first-child {\r
    -ms-grid-column: 1 / 2;\r
    -ms-grid-row: 1 / 4;\r
    grid-column: 1 / 2;\r
    grid-row: 1 / 4;\r
}\r
\r
.jslider-grid[data-number='3'] img:nth-child(2) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 1;\r
    grid-column: 2;\r
    grid-row: 1;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='3'] img:nth-child(3) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 2;\r
    grid-column: 2;\r
    grid-row: 2;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='4'] img:first-child {\r
    -ms-grid-column: 1 / 2;\r
    -ms-grid-row: 1 / 4;\r
    grid-column: 1 / 2;\r
    grid-row: 1 / 4;\r
}\r
\r
.jslider-grid[data-number='4'] img:nth-child(2) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 1;\r
    grid-column: 2;\r
    grid-row: 1;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='4'] img:nth-child(3) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 2;\r
    grid-column: 2;\r
    grid-row: 2;\r
    display: block;\r
}\r
\r
.jslider-grid[data-number='4'] img:nth-child(4) {\r
    -ms-grid-column: 2;\r
    -ms-grid-row: 3;\r
    grid-column: 2;\r
    grid-row: 3;\r
    display: block;\r
}\r

.jtabs {\r
    max-width: 100vw;\r
    position: relative;\r
}\r
\r
.jtabs .jtabs-headers-container {\r
    display: flex;\r
    align-items: center;\r
}\r
\r
.jtabs .jtabs-headers {\r
    display: flex;\r
    align-items: center;\r
    overflow: hidden;\r
    position: relative;\r
}\r
\r
.jtabs .jtabs-headers > div:not(.jtabs-border) {\r
    padding: 8px;\r
    padding-left: 20px;\r
    padding-right: 20px;\r
    margin-left: 1px;\r
    margin-right: 1px;\r
    background-color: #f1f1f1;\r
    cursor: pointer;\r
    white-space: nowrap;\r
    text-align: center;\r
}\r
\r
.jtabs .jtabs-headers > div.jtabs-selected {\r
    background-color: #e8e8e8;\r
    color: #000;\r
}\r
\r
.jtabs .jtabs-headers > div > div {\r
    color: #555;\r
    width: 100%;\r
    overflow: hidden;\r
}\r
\r
.jtabs .jtabs-headers i {\r
    display: block;\r
    margin: auto;\r
}\r
\r
.jtabs .jtabs-content {\r
    box-sizing: border-box;\r
}\r
\r
.jtabs .jtabs-content > div {\r
    display: none;\r
    box-sizing: border-box;\r
}\r
\r
.jtabs .jtabs-content > div.jtabs-selected {\r
    display: block;\r
}\r
\r
.jtabs .jtabs-border {\r
    position: absolute;\r
    height: 2px;\r
    background-color: #888;\r
    transform-origin: left;\r
    transition: all .2s cubic-bezier(0.4,0,0.2,1);\r
    transition-property: color,left,transform;\r
    display: none;\r
    pointer-events: none;\r
}\r
\r
.jtabs-animation .jtabs-border {\r
    display: initial;\r
}\r
\r
.jtabs .jtabs-controls {\r
    margin: 3px;\r
    margin-left: 10px;\r
    display: flex;\r
    min-width: 82px;\r
}\r
\r
.jtabs .jtabs-controls > div {\r
    cursor: pointer;\r
    background-position: center;\r
    background-repeat: no-repeat;\r
    width: 24px;\r
    height: 24px;\r
    line-height: 24px;\r
}\r
\r
.jtabs .jtabs-prev {\r
    margin-left: 10px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27gray%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z%27/%3E%3C/svg%3E");\r
}\r
\r
.jtabs .jtabs-prev.disabled {\r
    margin-left: 10px;\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27lightgray%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z%27/%3E%3C/svg%3E");\r
}\r
\r
.jtabs .jtabs-next {\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27gray%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z%27/%3E%3C/svg%3E");\r
}\r
\r
.jtabs .jtabs-next.disabled {\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27lightgray%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z%27/%3E%3C/svg%3E");\r
}\r
\r
.jtabs .jtabs-add {\r
    background-image: url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 height=%2724%27 viewBox=%270 0 24 24%27 width=%2724%27%3E%3Cpath d=%27M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z%27 fill=%27%23bbbbbb%27/%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3C/svg%3E");\r
}\r
\r
/** Modern skin **/\r
\r
.jtabs.jtabs-modern .jtabs-headers > div:not(.jtabs-border) {\r
    padding: 4px;\r
    padding-left: 10px;\r
    padding-right: 10px;\r
    background-color: #fff;\r
}\r
\r
.jtabs.jtabs-modern .jtabs-headers > .jtabs-selected  {\r
    color: #000;\r
}\r
\r
.jtabs.jtabs-modern .jtabs-headers > .jtabs-selected .material-icons {\r
    color: #000;\r
}\r
\r
.jtabs.jtabs-modern .jtabs-headers {\r
    background: #EEEEEF !important;\r
    padding: 2px;\r
    border-radius: 4px;\r
}\r
\r
.jtabs.jtabs-modern .jtabs-headers .jtabs-border {\r
    border-color: #EEEEEF !important;\r
}\r
\r
.jtabs.jtabs-modern .jtabs-border {\r
    background-color: rgba(194, 197, 188, 0.884);\r
}
.jtags {\r
    display: flex;\r
    flex-wrap: wrap;\r
    -ms-flex-direction: row;\r
    -webkit-flex-direction: row;\r
    flex-direction: row;\r
    -ms-flex-pack: flex-start;\r
    -webkit-justify-content: space-between;\r
    justify-content: flex-start;\r
    padding: 1px;\r
    border: 1px solid #ccc;\r
    position: relative;\r
} \r
\r
.jtags.jtags-empty:not(.jtags-focus)::before {\r
    position: absolute;\r
    margin: 3px;\r
    color: #ccc;\r
    content: attr(data-placeholder);\r
    top: 0;\r
    margin-left: 6px;\r
}\r
\r
.jtags > div {\r
    padding: 3px 22px 3px 10px;\r
    font-size: 0.9em;\r
    position: relative;\r
    border-radius: 1px;\r
    margin: 2px;\r
    display: block;\r
    outline: none;\r
}\r
\r
.jtags > div:empty:before {\r
    content: " ";\r
    white-space: pre;\r
}\r
\r
.jtags > div::after {\r
    content: 'x';\r
    position: absolute;\r
    right: 4px;\r
    width: 12px;\r
    height: 12px;\r
    cursor: pointer;\r
    font-size: 0.9em;\r
    display: none;\r
}\r
\r
.jtags_label {\r
    background-color: #e4e4e4 !important;\r
}\r
\r
.jtags_label::after {\r
    display: inline-block !important;\r
}\r
\r
.jtags_error::after {\r
    color: #fff  !important;\r
}\r
\r
.jtags_error {\r
    background-color: #d93025 !important;\r
    color: #fff;\r
}\r

.jtoolbar-container {\r
    border-radius: 2px;\r
    box-shadow: 0 4px 5px 0 rgba(0,0,0,0.14), 0 1px 10px 0 rgba(0,0,0,0.12), 0 2px 4px -1px rgba(0,0,0,0.2);\r
    display: inline-flex !important;\r
}\r
\r
.jtoolbar {\r
    cursor: pointer;\r
    white-space: nowrap;\r
    display: flex;\r
    padding:4px;\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
    font-size: 13px;\r
}\r
\r
.jtoolbar-disabled {\r
    pointer-events: none;\r
    opacity: 0.4;\r
}\r
\r
.jtoolbar-mobile {\r
    display: flex;\r
    position:fixed;\r
    bottom: 0;\r
    margin: 0;\r
    left: 0;\r
    width: 100%;\r
    background: #f7f7f8;\r
    z-index: 1;\r
    box-sizing: border-box;\r
    box-shadow: 0 -1px 2px rgba(0,0,0,.1);\r
    border-radius: 0px;\r
}\r
\r
.jtoolbar > div {\r
    display: inline-flex;\r
    align-items: center;\r
    box-sizing: border-box;\r
    vertical-align:middle;\r
    justify-content: space-evenly;\r
}\r
\r
.jtoolbar-mobile > div {\r
    display: flex;\r
    width: 100%;\r
}\r
\r
.jtoolbar .jtoolbar-item {\r
    text-align: center;\r
    margin: auto;\r
    padding: 2px;\r
    padding-left:4px;\r
    padding-right:4px;\r
}\r
\r
.jtoolbar-mobile .jtoolbar-item {\r
    position: relative;\r
    flex:1;\r
} \r
\r
.jtoolbar .jtoolbar-divisor {\r
    width: 2px;\r
    height: 18px;\r
    padding: 0px;\r
    margin-left: 4px;\r
    margin-right: 4px;\r
    background-color: #ddd;\r
}\r
\r
.jtoolbar .jtoolbar-label {\r
    padding-left: 8px;\r
    padding-right: 8px;\r
}\r
\r
\r
\r
.jtoolbar-mobile a\r
{\r
    text-decoration:none;\r
    display:inline-block;\r
}\r
\r
.jtoolbar-mobile i {\r
    display: inline-flex !important;\r
    color:#929292;\r
}\r
\r
.jtoolbar-mobile span {\r
    font-size:0.7em;\r
    display:block;\r
    color:#929292;\r
}\r
\r
.jtoolbar-mobile .jtoolbar-selected a, .jtoolbar-mobile .jtoolbar-selected i, .jtoolbar-mobile .jtoolbar-selected span {\r
    color:var(--jactive-color) !important;\r
    background-color:transparent;\r
}\r
\r
.jtoolbar-item {\r
    -webkit-user-select: none;\r
    -moz-user-select: none;\r
    -ms-user-select: none;\r
    user-select: none;\r
}\r
\r
.jtoolbar-item i {\r
    display: block;\r
    color:#333;\r
}\r
\r
.jtoolbar-item:hover {\r
    background-color:#f2f2f2;\r
}\r
\r
.jtoolbar .jpicker {\r
    padding-left: 0;\r
    padding-right: 0;\r
}\r
\r
.jtoolbar .jpicker-header {\r
    padding: 0 20px 0 8px;\r
    background-position: top 50% right 0;\r
    display: flex;\r
    align-items: center;\r
}\r
\r
.jtoolbar .jpicker-content > div {\r
    padding: 6px;\r
}\r
\r
.jtoolbar-active {\r
    background-color:#eee;\r
}\r
\r
.jtoolbar .fa {\r
    width: 18px;\r
    height: 18px;\r
    display: block;\r
    line-height: 18px;\r
    font-size: 14px;\r
}\r
\r
.jtoolbar .material-icons {\r
    font-size: 18px;\r
    width: 24px;\r
    height: 24px;\r
    display: block;\r
    line-height: 24px;\r
    transform: rotate(0.03deg);\r
    text-align: center;\r
}\r
\r
.jtoolbar .jtoolbar-arrow {\r
    background-repeat: no-repeat;\r
    background-position: center;\r
    background-image: url("data:image/svg+xml,%0A%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27black%27 width=%2718px%27 height=%2718px%27%3E%3Cpath d=%27M0 0h24v24H0z%27 fill=%27none%27/%3E%3Cpath d=%27M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z%27/%3E%3C/svg%3E");\r
    width: 24px;\r
    height: 16px;\r
    margin-left: 4px;\r
    border-left: 1px solid #f2f2f2;\r
}\r
\r
.jtoolbar-floating {\r
    position: absolute;\r
    display: none;\r
    box-shadow: 0 4px 5px 0 rgba(0,0,0,0.14), 0 1px 10px 0 rgba(0,0,0,0.12), 0 2px 4px -1px rgba(0,0,0,0.2);\r
    border-radius: 4px;\r
    background-color: #fff;\r
    padding: 4px;\r
    z-index: 50;\r
    text-align: left;\r
    margin-right: 20px;\r
}\r
\r
.jtoolbar-floating .jtoolbar-divisor {\r
    display: none;\r
}\r
\r
.jtoolbar-arrow-selected .jtoolbar-floating {\r
    display: flex;\r
    flex-wrap: wrap;\r
}\r

`});var Jn={};vo(Jn,{diffBooks:()=>Cn,mount:()=>So});function Io(){Kn++===0&&(Nt=document.createElement("style"),Nt.dataset.plugin="uds.sheets",Nt.textContent=qn+`
`+Vn+`
`+Wn+`
`+Lo,document.head.appendChild(Nt))}function No(){--Kn===0&&Nt&&(Nt.remove(),Nt=null)}function _o(){Gn||(Gn=!0,en.default.setDictionary(Xn))}function To(n){let p=30,r=10;for(let E of Object.keys(n.cells??{})){let _=wt(E);_&&(r=Math.max(r,_[0]+2),p=Math.max(p,_[1]+5))}let c=Array.from({length:p},()=>Array(r).fill(""));for(let[E,_]of Object.entries(n.cells??{})){let v=wt(E);v&&(c[v[1]][v[0]]=_)}return{data:c,cols:r}}function Zn(n){let{data:p,cols:r}=To(n);return{worksheetName:n.name,data:p,minDimensions:[r,p.length],columns:Array.from({length:r},(c,E)=>({width:Number(n.widths?.[E])||110,align:"left"})),style:{...n.styles??{}},allowComments:!1}}function Do(n){let p=[];for(let r of n.spreadsheet?.worksheets??[]){let c={};(r.getData(!1,!1)??[]).forEach((b,A)=>b.forEach((T,l)=>{T!==""&&T!=null&&(c[Pt(l,A)]=String(T))}));let _={};for(let[b,A]of Object.entries(r.getStyle()??{}))A&&A.trim()&&(_[b]=A);let v={},o=r.getWidth();(Array.isArray(o)?o:[]).forEach((b,A)=>{Number(b)&&Number(b)!==110&&(v[A]=Number(b))}),p.push({name:r.options.worksheetName,cells:c,styles:_,widths:v})}return{sheets:p}}function Cn(n,p){let r=[],c=new Set([...(n?.sheets??[]).map(E=>E.name),...(p?.sheets??[]).map(E=>E.name)]);for(let E of c){let _=n?.sheets?.find(o=>o.name===E),v=p?.sheets?.find(o=>o.name===E);if(!v){r.push({kind:"dropsheet",sheet:E});continue}for(let o of["cells","styles","widths"]){let b=o==="cells"?"cell":o==="styles"?"style":"width",A=_?.[o]??{},T=v[o]??{};for(let l of new Set([...Object.keys(A),...Object.keys(T)]))A[l]!==T[l]&&r.push({kind:b,sheet:E,key:l,value:T[l]??""})}_||r.push({kind:"cell",sheet:E,key:"__new",value:""})}return r}function So(n,{book:p,onChange:r}){_o(),Io();let c=document.createElement("div");c.className="uds-sheet";let E=document.createElement("div");c.appendChild(E),n.appendChild(c);let _=!1,v=p,o=0,b=null,A=()=>{_||(clearTimeout(o),o=setTimeout(()=>{let u=Do(E),g=Cn(v,u).filter(m=>m.key!=="__new");!g.length&&u.sheets.length===v.sheets.length||(v=u,r?.(u,g))},150))},T=new Set(["onafterchanges","onchangestyle","onresizecolumn","oninsertrow","ondeleterow","oninsertcolumn","ondeletecolumn","oncreateworksheet","ondeleteworksheet","onrenameworksheet","onmoverow","onmovecolumn","onsort","onundo","onredo","onpaste"]);function l(u){E.innerHTML="",(0,en.default)(E,{tabs:!0,toolbar:!1,worksheets:(u.sheets?.length?u.sheets:[{name:"Tabelle1",cells:{}}]).map(Zn),contextMenu:(g,m,w,C,I,L)=>{let k=Y=>Xn[Y]??Y;if(L==="tabs")return[];let B=[];return(w!=null||L==="cell"||L==="row")&&(B.push({title:k("Insert a new row before"),onclick:()=>g.insertRow(1,Number(w??0),!0)}),B.push({title:k("Insert a new row after"),onclick:()=>g.insertRow(1,Number(w??0))})),m!=null&&(B.push({title:k("Insert a new column before"),onclick:()=>g.insertColumn(1,Number(m),!0)}),B.push({title:k("Insert a new column after"),onclick:()=>g.insertColumn(1,Number(m))})),B.length&&B.push({type:"line"}),w!=null&&B.push({title:k("Delete selected rows"),onclick:()=>{let Y=g.getSelectedRows();g.deleteRow(Math.min(...Y.length?Y:[Number(w)]),Math.max(1,Y.length))}}),m!=null&&B.push({title:k("Delete selected columns"),onclick:()=>{let Y=g.getSelectedColumns();g.deleteColumn(Math.min(...Y.length?Y:[Number(m)]),Math.max(1,Y.length))}}),m!=null&&L==="header"&&(B.push({type:"line"}),B.push({title:k("Order ascending"),onclick:()=>g.orderBy(Number(m),0)}),B.push({title:k("Order descending"),onclick:()=>g.orderBy(Number(m),1)})),B},onevent:(g,m,w,C,I,L)=>{g==="onselection"&&(b={ws:m,x1:Math.min(w,I),y1:Math.min(C,L),x2:Math.max(w,I),y2:Math.max(C,L)}),T.has(g)&&A()}})}l(p);let a=()=>{let u=E.spreadsheet?.worksheets??[],g=E.spreadsheet?.getWorksheetActive?.()??0;return u[g]??u[0]};function f(u,g,m){let w=b;if(!w||!E.spreadsheet?.worksheets?.includes(w.ws))return;let C=w.ws,I=C.getStyle([w.x1,w.y1],u),L=m&&I===g?"":g,k={};for(let B=w.y1;B<=w.y2;B++)for(let Y=w.x1;Y<=w.x2;Y++){let P=Pt(Y,B),oe=String(C.getStyle(P)??"").split(";").map(fe=>fe.trim()).filter(fe=>fe&&!fe.startsWith(u+":"));L&&oe.push(`${u}: ${L}`),k[P]=oe.join("; ")}C.resetStyle(Object.fromEntries(Object.keys(k).map(B=>[B,""])),!0),C.setStyle(k,null,null,!0),C.updateSelectionFromCoords?.(w.x1,w.y1,w.x2,w.y2),A()}return{exec(u,g){let m=a();if(m)if(u==="bold")f("font-weight","bold",!0);else if(u==="italic")f("font-style","italic",!0);else if(u==="align")f("text-align",g);else if(u==="addRow")m.insertRow(1);else if(u==="addColumn")m.insertColumn(1);else if(u==="addSheet"){let w=new Set((E.spreadsheet.worksheets??[]).map(I=>I.options.worksheetName)),C=w.size+1;for(;w.has("Tabelle"+C);)C++;m.createWorksheet(Zn({name:"Tabelle"+C,cells:{}})),A()}else if(u==="renameSheet"&&g){let w=E.spreadsheet.getWorksheetActive();if((E.spreadsheet.worksheets??[]).some((L,k)=>k!==w&&L.options.worksheetName===g))return!1;m.options.worksheetName=g;let I=E.querySelector(".jtabs-headers")?.children?.[w];I&&(I.textContent=g),A()}else u==="deleteSheet"&&(E.spreadsheet.worksheets??[]).length>1&&(m.deleteWorksheet(E.spreadsheet.getWorksheetActive()),A())},activeSheetName:()=>a()?.options?.worksheetName??"",sheetCount:()=>(E.spreadsheet?.worksheets??[]).length,update(u){let g=E.spreadsheet?.worksheets??[],m=g.length===u.sheets.length&&u.sheets.every((w,C)=>g[C]?.options.worksheetName===w.name);_=!0;try{if(m)for(let w of Cn(v,u)){let C=g[u.sheets.findIndex(I=>I.name===w.sheet)];if(C)if(w.kind==="cell"){let I=wt(w.key);if(!I)continue;for(;C.options.data.length<=I[1];)C.insertRow(1);for(;(C.options.data[0]?.length??0)<=I[0];)C.insertColumn(1);C.setValueFromCoords(I[0],I[1],w.value??"",!0)}else w.kind==="style"?(C.resetStyle({[w.key]:""},!0),w.value&&C.setStyle({[w.key]:w.value},null,null,!0)):w.kind==="width"&&C.setWidth(Number(w.key),Number(w.value)||110)}else{let w=E.spreadsheet?.getWorksheetActive?.()??0;l(u),E.spreadsheet?.openWorksheet?.(Math.min(w,u.sheets.length-1))}}finally{_=!1}v=u},destroy(){clearTimeout(o);try{en.default.destroy(E)}catch{}c.remove(),No()}}}var en,Xn,Lo,Kn,Nt,Gn,Qn=Ht(()=>{en=yo(Fn());Pn();Un();Yn();vn();Xn={Copy:"Kopieren",Paste:"Einf\xFCgen","Insert a new column before":"Spalte links einf\xFCgen","Insert a new column after":"Spalte rechts einf\xFCgen","Insert a new row before":"Zeile oberhalb einf\xFCgen","Insert a new row after":"Zeile unterhalb einf\xFCgen","Delete selected columns":"Ausgew\xE4hlte Spalten l\xF6schen","Delete selected rows":"Ausgew\xE4hlte Zeilen l\xF6schen","Order ascending":"Aufsteigend sortieren","Order descending":"Absteigend sortieren","No records found":"Keine Eintr\xE4ge",Search:"Suchen"},Lo=`
.uds-sheet { --border_color: var(--border-standard, #d0d0d0); --border_color_highlighted: var(--border-focus, #3b82f6);
  --header_background: var(--surface-inset, #f3f3f3); --header_color: var(--text-secondary, #444);
  --header_background_highlighted: var(--surface-control-selected, #dcdcdc); --header_color_highlighted: var(--text-primary, #000);
  --content_background: var(--surface-panel, #fff); --content_color: var(--text-primary, #000);
  --content_background_highlighted: rgba(59,130,246,.14); --content_color_highlighted: var(--text-primary, #000);
  --menu_background: var(--surface-popover, #fff); --menu_color: var(--text-primary, #000);
  --menu_background_highlighted: var(--surface-control-selected, #eee); --menu_color_highlighted: var(--text-primary, #000);
  --menu_box_shadow: 0 4px 16px rgba(0,0,0,.18); --selection: rgba(59,130,246,.12); --cursor: rgba(59,130,246,.22);
  font: inherit; color: var(--text-primary, inherit); }
.uds-sheet { --jss-border-color: var(--border-focus, #3b82f6); }
.uds-sheet .jss_spreadsheet, .uds-sheet .jss_worksheet { background-color: transparent; }
.uds-sheet .jss_worksheet { border-right-color: var(--border-standard, #ccc); border-bottom-color: var(--border-standard, #ccc); }
.uds-sheet .jss_worksheet > thead > tr > td { text-align: center !important; }
.uds-sheet .jss_container { max-width: 100%; }
.uds-sheet .jss_content { max-height: none; }
.uds-sheet .jtabs .jtabs-headers > div:not(.jtabs-border) { background-color: transparent; color: var(--text-secondary, #555);
  border-radius: var(--radius-control, 8px) var(--radius-control, 8px) 0 0; padding: 6px 16px; }
.uds-sheet .jtabs .jtabs-headers > div.jtabs-selected { background-color: var(--surface-inset, #e8e8e8); color: var(--text-primary, #000); }
.uds-sheet .jtabs .jtabs-headers > div > div { color: inherit; }
.uds-sheet .jtabs-add { display: none !important; }
.jcontextmenu { background: var(--surface-popover, #fff) !important; color: var(--text-primary, #000) !important; border: 1px solid var(--border-standard, #ddd); border-radius: 10px; }
.jcontextmenu > div { font: inherit !important; font-size: 13px !important; }
.jcontextmenu > div:hover { background: var(--surface-control-selected, #eee) !important; }
`,Kn=0,Nt=null;Gn=!1});vn();function Rn(n){let p=n.react,r=p.createElement,c=n.reflect?.get?.("ui"),E=f=>c?.Button?r(c.Button,f):r("button",{type:f.type??"button",disabled:f.disabled||f.loading,onClick:f.onClick,title:f.title,"aria-label":f["aria-label"]},f.children),_=f=>c?.Input?r(c.Input,f):r("input",{value:f.value,placeholder:f.placeholder,maxLength:f.maxLength,onChange:u=>f.onValueChange?.(u.target.value),"aria-label":f["aria-label"]}),v=({label:f,children:u})=>c?.Field?r(c.Field,{label:f},u):r("label",{style:{display:"grid",gap:"4px"}},f,u),o={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},b={color:"var(--text-secondary, inherit)"};async function A(){let f=n.relay.snapshot()?.session,u=f?.channels;if(!u?.list||!u.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");u.ensureList();let g=u.list();for(let L=0;L<50&&g.status!=="ready"&&g.status!=="error";L++)await new Promise(k=>setTimeout(k,100)),g=u.list();let m=(g.channels??[]).filter(L=>!L.archived&&!L.huddle&&!L.pending&&L.channelType!=="system"&&(L.viewerMembership?L.viewerMembership.joined:!0)&&!L.readOnly),w=[...new Set(m.flatMap(L=>L.channelType==="dm"?L.participants??[]:[]))];if(w.length&&f.profiles?.ensure)try{await f.profiles.ensure(w)}catch{}let C=f.profiles?.snapshot?.()??new Map,I=L=>C.get(L)?.name||L.slice(0,8);return m.map(L=>{let k=L.channelType==="dm";return{id:L.id,dm:k,name:k?L.participants?.length?L.participants.map(I).join(", "):"Notizen an mich":L.name}}).sort((L,k)=>L.dm-k.dm||L.name.localeCompare(k.name,"de"))}let T=f=>f?(f.dm?"":"#")+f.name:"";function l(f,u){let[g,m]=p.useState(!1);p.useEffect(()=>{if(!g)return;let L=B=>{B.key==="Escape"&&!document.fullscreenElement&&!u.current?.contains(B.target)&&m(!1)},k=()=>{document.fullscreenElement||m(!1)};return document.addEventListener("keydown",L),document.addEventListener("fullscreenchange",k),()=>{document.removeEventListener("keydown",L),document.removeEventListener("fullscreenchange",k)}},[g]);let w=()=>{if(g){m(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}m(!0),f.current?.requestFullscreen?.().catch(()=>{})},C=g?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-base, Canvas)",color:"var(--text-primary, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:"70vh"},I=r(E,{variant:"ghost",size:"sm",onClick:w,title:g?"Vollbild beenden (Esc)":"Vollbild"},g?"Vollbild beenden":"Vollbild");return{full:g,style:C,button:I}}function a(f){return function(){let[g,m]=p.useState([]),[w,C]=p.useState(""),[I,L]=p.useState([]),[k,B]=p.useState(null),[Y,P]=p.useState(""),[oe,fe]=p.useState(!1),[re,ge]=p.useState(""),ie=p.useCallback(async()=>{P(""),fe(!0);try{let ke=await A();m(ke),L(await f.list(ke.map(me=>me.id)))}catch(ke){P(String(ke?.message??ke))}finally{fe(!1)}},[]);p.useEffect(()=>{ie()},[ie]);async function ee(ke){if(ke?.preventDefault?.(),P(""),!w)return P("Bitte zuerst einen Kanal w\xE4hlen.");fe(!0);try{let me=await f.create(w,re.trim()||f.placeholder);ge(""),B({channel:me.channel,id:me.id})}catch(me){P(String(me?.message??me))}finally{fe(!1)}}if(k)return r(f.Open,{...k,onBack:()=>{B(null),ie()}});let J=ke=>g.find(me=>me.id===ke),ye=c?.Menu?r(c.Menu,{label:w?T(J(w)):"Kanal w\xE4hlen",disabled:!g.length,items:g.map(ke=>({label:T(ke),onSelect:()=>C(ke.id)}))}):r("select",{value:w,onChange:ke=>C(ke.target.value),"aria-label":"Kanal"},r("option",{value:""},"Kanal w\xE4hlen \u2026"),...g.map(ke=>r("option",{key:ke.id,value:ke.id},T(ke))));return r("section",{style:{padding:"var(--space-panel-inset, 24px)",display:"grid",gap:"var(--space-4, 16px)",maxWidth:"760px"}},r("div",{style:{display:"grid",gap:"var(--space-1, 4px)"}},r("h1",{style:{margin:0,fontSize:"var(--text-title, 24px)",lineHeight:"var(--text-title--line-height, 1.3)",fontWeight:"var(--text-title--font-weight, 600)"}},f.title),r("p",{style:{margin:0,...b}},f.intro)),r("form",{onSubmit:ee,style:{...o,cursor:"default",gap:"var(--space-3, 12px)"}},r("strong",null,"Neu: "+f.noun),r("div",{style:{display:"flex",gap:"var(--space-2, 8px)",flexWrap:"wrap",alignItems:"center"}},r("span",{style:b},"in"),ye),r(v,{label:"Titel"},r(_,{value:re,placeholder:f.placeholder,onValueChange:ge,maxLength:120})),r("div",null,r(E,{type:"submit",variant:"prominent",disabled:!w,loading:oe},"Anlegen"))),Y?r("p",{role:"alert",style:{margin:0,color:"var(--text-danger, #c00)"}},Y):null,r("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},r("h2",{style:{margin:0,fontSize:"var(--text-heading, 18px)",lineHeight:"var(--text-heading--line-height, 1.3)",fontWeight:"var(--text-heading--font-weight, 600)"}},"Vorhanden"),r(E,{variant:"ghost",size:"sm",onClick:ie,loading:oe},"Aktualisieren")),!oe&&!I.length?r("p",{style:{margin:0,...b}},"Noch nichts angelegt."):null,r("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},...I.map(ke=>r("button",{key:ke.id,type:"button",style:o,onClick:()=>B({channel:ke.channel,id:ke.id})},r("strong",null,ke.title),r("span",{style:{...b,fontSize:"var(--text-body-sm, 13px)"}},`${T(J(ke.channel))||ke.channel.slice(0,8)} \xB7 ${new Date(ke.updatedAt*1e3).toLocaleString("de-DE")}`)))))}}return{h:r,ui:c,Btn:E,TextInput:_,FieldBox:v,card:o,muted:b,channels:A,label:T,useFullscreen:l,ArtifactPage:a}}var Jo=["react","pages","panels","agents","relay"],$n=/^uds-sheet:([0-9a-f-]{36})\/([0-9a-f-]{36})$/,er=(n,p)=>`uds-sheet:${n}/${p}`,Oo="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E",Bo=null,Ro=()=>Bo??=(Qn(),xo(Jn));function Qo(n){let p=n.react,r=Rn(n),{h:c,Btn:E,TextInput:_,muted:v}=r,o=bn(()=>n.relay.snapshot()?.session),b=m=>bn(()=>(n.agents.relay?.(m?.key)?.snapshot()??n.relay.snapshot())?.session);function A({channel:m,id:w,onBack:C}){let I=p.useRef(null),L=p.useRef(null),k=p.useRef(null),[B,Y]=p.useState("L\xE4dt \u2026"),[P,oe]=p.useState(""),[fe,re]=p.useState(null),[,ge]=p.useState(0),ie=r.useFullscreen(L,I);p.useEffect(()=>{let me=!0,Le=null,Ge=null,U=null,Ee=null,ze=[],$e=!1,Me=0,Ae=new AbortController;async function Re(){if(!Ee||$e||!Ge)return;$e=!0;let Ve=Ee,Ze=ze;Ee=null,ze=[],Y("Speichert \u2026");try{let et=await o.save(Ge,Ve,Ze,Ae.signal);Ge=et.sheet,U=et.book,et.merged&&Le?.update(U),me&&Y("Gespeichert")}catch(et){me&&Y("Fehler beim Speichern: "+(et?.message??et)),Ee=Ee??Ve,ze=[...Ze,...ze]}finally{$e=!1,Ee&&Te()}}function Te(){clearTimeout(Me),Me=setTimeout(Re,1e3)}async function Be(){if(!(!me||Ee||$e||!Ge))try{let Ve=await o.get(m,w,Ae.signal);Ve&&Ve.revision!==Ge.revision&&!Ee&&!$e&&(Ge=Ve,U=Ve.book,Le?.update(U),oe(Ve.title),ge(Ze=>Ze+1))}catch{}}(async()=>{try{let Ve=await o.get(m,w,Ae.signal);if(!me)return;if(!Ve){Y("Tabelle nicht gefunden oder kein Zugriff.");return}Ge=Ve,U=Ve.book,oe(Ve.title),Le=Ro().mount(I.current,{book:U,onChange:(Ze,et)=>{U=Ze,Ee=Ze,ze.push(...et),Y("Ungespeichert \u2026"),Te(),ge(ct=>ct+1)}}),k.current=Le,Y("Gespeichert"),ge(Ze=>Ze+1)}catch(Ve){me&&Y("Fehler: "+(Ve?.message??Ve))}})();let Ue=setInterval(Be,5e3);return()=>{me=!1,clearInterval(Ue),clearTimeout(Me),Ee&&Ge&&!$e&&o.save(Ge,Ee,ze).catch(()=>{}),Ae.abort(),Le?.destroy(),k.current=null}},[m,w]);let ee=(me,Le)=>()=>{k.current?.exec(me,Le),ge(Ge=>Ge+1)},J=(me,Le,Ge,U)=>c(E,{variant:"ghost",size:"sm",onClick:ee(Le,Ge),disabled:!k.current,...U},me),ye=()=>c("span",{"aria-hidden":!0,style:{width:1,alignSelf:"stretch",background:"var(--border-standard, #ccc)",margin:"4px 2px"}}),ke=fe!==null?c("form",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"},onSubmit:me=>{me.preventDefault();let Le=fe.trim();Le&&k.current?.exec("renameSheet",Le)!==!1&&re(null)}},c(_,{value:fe,onValueChange:re,"aria-label":"Name des Blatts",maxLength:40}),c(E,{type:"submit",size:"sm",variant:"prominent"},"Umbenennen"),c(E,{size:"sm",variant:"ghost",onClick:()=>re(null)},"Abbrechen")):null;return c("div",{ref:L,style:ie.style},c("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center",padding:"var(--space-2) var(--space-4, 16px)"}},C&&!ie.full?c(E,{variant:"ghost",size:"sm",onClick:C},"\u2190 Zur\xFCck"):null,c("strong",null,P||"Tabelle"),c("span",{style:{marginLeft:"auto",...v}},B),ie.button),c("div",{role:"toolbar","aria-label":"Tabelle bearbeiten",style:{display:"flex",gap:"2px",alignItems:"center",flexWrap:"wrap",padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},J(c("b",null,"F"),"bold",null,{title:"Fett","aria-label":"Fett"}),J(c("i",null,"K"),"italic",null,{title:"Kursiv","aria-label":"Kursiv"}),ye(),J("Links","align","left",{title:"Linksb\xFCndig"}),J("Mitte","align","center",{title:"Zentriert"}),J("Rechts","align","right",{title:"Rechtsb\xFCndig"}),ye(),J("+ Zeile","addRow"),J("+ Spalte","addColumn"),ye(),J("+ Blatt","addSheet"),c(E,{variant:"ghost",size:"sm",disabled:!k.current,onClick:()=>re(k.current?.activeSheetName()??"")},"Blatt umbenennen"),J("Blatt l\xF6schen","deleteSheet",null,{disabled:!k.current||(k.current?.sheetCount?.()??1)<2})),ke?c("div",{style:{padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},ke):null,c("div",{ref:I,style:{position:"relative",flex:1,minHeight:ie.full?0:"60vh",overflow:"auto",padding:"0 var(--space-4, 16px) var(--space-4, 16px)"}}))}let T=r.ArtifactPage({title:"Tabellen",intro:"Tabellen geh\xF6ren zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents. Formeln wie =SUM(A1:A5) funktionieren.",noun:"Tabelle",placeholder:"Neue Tabelle",list:m=>o.list(m),create:(m,w)=>o.create(m,w),Open:A});n.pages.register({id:"main",title:"Tabellen",primary:!0,placement:"dock",icon:Oo,component:T}),n.panels.register({id:"sheet",title:"Tabelle",inline:!1,keepOpen:!0,matches:m=>typeof m=="string"&&$n.test(m),component:({target:m})=>{let[,w,C]=$n.exec(m);return c(A,{channel:w,id:C})}});let l=m=>JSON.stringify(m,null,2),a=(m,w)=>{let C=m?.[w];if(typeof C!="string"||!C.trim())throw new Error(`${w} fehlt`);return C.trim()},f=(m,w)=>{let C=typeof m?.channel=="string"&&m.channel.trim()||w?.channel;if(!C)throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");return C},u=(m,w="A1")=>{let[C,I]=wt(w)??[0,0],L={};return(m??[]).forEach((k,B)=>(Array.isArray(k)?k:[k]).forEach((Y,P)=>{Y!==""&&Y!=null&&(L[Pt(C+P,I+B)]=String(Y))})),L},g=m=>{let w=0,C=0;for(let L of Object.keys(m.cells??{})){let k=wt(L);k&&(C=Math.max(C,k[0]+1),w=Math.max(w,k[1]+1))}let I=Array.from({length:w},()=>Array(C).fill(""));for(let[L,k]of Object.entries(m.cells??{})){let B=wt(L);B&&(I[B[1]][B[0]]=k)}return I};n.agents.addInstructions({id:"usage",text:"Tabellen (wie Excel) geh\xF6ren zu einem Kanal. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUM(A1:A5)), neben dem Chat \xF6ffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen."}),n.agents.addTool({name:"sheet_list",description:"Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel und letzter \xC4nderung.",inputSchema:{type:"object",properties:{channel:{type:"string"}},additionalProperties:!1},async call(m,w,C){let I=await b(m).list([f(C,w)],m?.signal);return l(I.map(L=>({id:L.id,title:L.title,updated:new Date(L.updatedAt*1e3).toISOString()})))}}),n.agents.addTool({name:"sheet_create",description:'Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [["Name","Betrag"],["Miete","900"],["Summe","=SUM(B2:B2)"]]. Liefert die id.',inputSchema:{type:"object",properties:{title:{type:"string"},channel:{type:"string"},sheet:{type:"string",description:"Name des ersten Blatts, Standard Tabelle1."},rows:{type:"array",items:{type:"array",items:{}}}},required:["title"],additionalProperties:!1},async call(m,w,C){let I=Ft();C.sheet&&(I.sheets[0].name=String(C.sheet).slice(0,40)),I.sheets[0].cells=u(C.rows);let L=await b(m).create(f(C,w),a(C,"title"),I,m?.signal);return l({id:L.id,title:L.title,channel:L.channel,target:er(L.channel,L.id)})}}),n.agents.addTool({name:"sheet_get",description:"Lies eine Tabelle: pro Blatt die Zeilen als Liste (Formeln als =\u2026, nicht berechnet).",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(m,w,C){let I=await b(m).get(f(C,w),a(C,"id"),m?.signal);if(!I)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");return l({id:I.id,title:I.title,sheets:I.book.sheets.map(L=>({name:L.name,rows:g(L)}))})}}),n.agents.addTool({name:"sheet_set_cells",description:'Setze Zellen einer Tabelle. Entweder cells {"A1":"Wert","B3":"=A1*2"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert l\xF6scht die Zelle. sheet: Blattname (Standard erstes Blatt; neues Blatt wird angelegt).',inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"},sheet:{type:"string"},cells:{type:"object",additionalProperties:{type:"string"}},rows:{type:"array",items:{type:"array",items:{}}},start:{type:"string"}},required:["id"],additionalProperties:!1},async call(m,w,C){let I=b(m),L=await I.get(f(C,w),a(C,"id"),m?.signal);if(!L)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");let k=typeof C.sheet=="string"&&C.sheet.trim()||L.book.sheets[0]?.name||"Tabelle1",B={...u(C.rows,C.start||"A1"),...C.cells??{}},Y=Object.keys(B).filter(fe=>!wt(fe));if(Y.length)throw new Error("Ung\xFCltige Zelladressen: "+Y.join(", "));let P=Object.entries(B).map(([fe,re])=>({kind:"cell",sheet:k,key:fe.toUpperCase(),value:String(re??"")}));if(!P.length)throw new Error("Keine Zellen angegeben.");let oe=await I.save(L,mn(L.book,P),P,m?.signal);return l({id:L.id,sheet:k,changed:P.length,revision:oe.sheet.revision})}}),n.agents.addTool({name:"sheet_open",description:"\xD6ffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(m,w,C){if(!w?.channel)throw new Error("Keine Unterhaltung, neben der die Tabelle aufgehen kann");return n.panels.requestOpen({target:er(f(C,w),a(C,"id")),channelId:w.channel,...w.root?{rootId:w.root}:{}})?"Neben der Unterhaltung ge\xF6ffnet.":"Nicht ge\xF6ffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App."}})}export{Qo as apply,Jo as inject};
