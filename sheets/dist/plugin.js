var po=Object.create;var Qt=Object.defineProperty;var ho=Object.getOwnPropertyDescriptor;var go=Object.getOwnPropertyNames;var mo=Object.getPrototypeOf,bo=Object.prototype.hasOwnProperty;var pn=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(f,r)=>(typeof require<"u"?require:f)[r]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var zt=(n,f,r)=>()=>{if(r)throw r[0];try{return n&&(f=n(n=0)),f}catch(c){throw r=[c],c}};var hn=(n,f)=>()=>{try{return f||n((f={exports:{}}).exports,f),f.exports}catch(r){throw f=0,r}},vo=(n,f)=>{for(var r in f)Qt(n,r,{get:f[r],enumerable:!0})},Dn=(n,f,r,c)=>{if(f&&typeof f=="object"||typeof f=="function")for(let E of go(f))!bo.call(n,E)&&E!==r&&Qt(n,E,{get:()=>f[E],enumerable:!(c=ho(f,E))||c.enumerable});return n};var yo=(n,f,r)=>(r=n!=null?po(mo(n)):{},Dn(f||!n||!n.__esModule?Qt(r,"default",{value:n,enumerable:!0}):r,n)),xo=n=>Dn(Qt({},"__esModule",{value:!0}),n);function wo(n){let f="";for(let r=0;r<n.length;r+=32768)f+=String.fromCharCode(...n.subarray(r,r+32768));return btoa(f)}function jo(n){let f=atob(n),r=new Uint8Array(f.length);for(let c=0;c<f.length;c++)r[c]=f.charCodeAt(c);return r}async function Bn(n,f){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(f)).arrayBuffer())}async function Sn(n){let f=await Bn(new TextEncoder().encode(JSON.stringify(n)),new CompressionStream("deflate-raw")),r=JSON.stringify({v:1,enc:"deflate-b64",data:wo(f)});if(r.length>56e3)throw new Error(`Tabelle zu gro\xDF zum Speichern (${Math.round(r.length/1024)} KB, max. ${Math.round(56e3/1024)} KB).`);return r}async function Co(n){if(!n)return Ft();let f=JSON.parse(n);return f.enc==="deflate-b64"?JSON.parse(new TextDecoder().decode(await Bn(jo(f.data),new DecompressionStream("deflate-raw")))):f.book??Ft()}function Eo(n){let f="";for(n+=1;n>0;n=Math.floor((n-1)/26))f=String.fromCharCode(65+(n-1)%26)+f;return f}function wt(n){let f=/^([A-Z]+)(\d+)$/.exec(String(n).toUpperCase().trim());if(!f)return null;let r=0;for(let c of f[1])r=r*26+(c.charCodeAt(0)-64);return[r-1,Number(f[2])-1]}function gn(n){return!n||n.kind!==45010||Ht(n,"type")!==$t||Ht(n,"op")==="delete"?null:{id:Ht(n,"d"),channel:Ht(n,"h"),title:Ht(n,"title")||"Tabelle",revision:n.id,author:n.pubkey,updatedAt:n.created_at,event:n}}function On(n){let f=new Map;for(let r of n){let c=gn(r);c&&(!f.has(c.id)||f.get(c.id).updatedAt<c.updatedAt)&&f.set(c.id,c)}return[...f.values()].sort((r,c)=>c.updatedAt-r.updatedAt)}function mn(n,f){let r=structuredClone(n);for(let c of f){let E=r.sheets.find(v=>v.name===c.sheet);E||(E={name:c.sheet,cells:{},styles:{},widths:{}},r.sheets.push(E));let _=c.kind==="style"?"styles":c.kind==="width"?"widths":"cells";E[_]??={},c.value===""||c.value==null?delete E[_][c.key]:E[_][c.key]=c.value}return r}function bn(n){let f=()=>{let m=n();if(!m?.snapshotRead)throw new Error("Nicht mit der Community verbunden.");return m},r=(m,A)=>f().snapshotRead(m,A?{signal:A}:{});async function c(m,A){let T=f().configArtifactWriter;if(!T)throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht m\xF6glich.");let l=A??new AbortController().signal,a=await T.sign({...m,created_at:Math.floor(Date.now()/1e3)},l);return await T.publish(a,l),a}async function E(m,A){return m.length?On(await r([{kinds:[45010],"#h":m,"#type":[$t],artifact:"current",limit:200}],A)):[]}async function _(m,A,T){let l=On(await r([{kinds:[45010],"#h":[m],"#d":[A],artifact:"current",limit:2}],T))[0];return l?{...l,book:await Co(l.event.content)}:null}async function v(m,A,T,l){let a=await c({kind:45010,tags:[["ar","1"],["d",crypto.randomUUID()],["h",m],["type",$t],["title",A],["op","create"]],content:await Sn(T??Ft())},l);return gn(a)}async function o(m,A,T,l,a){let h=m,u=A;for(let g=0;g<3;g++)try{let b=await c({kind:45010,tags:[["ar","1"],["d",h.id],["h",h.channel],["type",$t],["title",a??h.title],["op","update"],["prev",h.revision]],content:await Sn(u)},l);return{sheet:gn(b),book:u,merged:u!==A}}catch(b){let w=String(b?.message??b);if(!/conflict|prev|current revision|stale/i.test(w)||g===2)throw b;let j=await _(h.channel,h.id,l);if(!j)throw b;h=j,u=mn(j.book,T??[])}throw new Error("Speichern fehlgeschlagen")}return{list:E,get:_,create:v,save:o}}var $t,Ht,Ft,Pt,vn=zt(()=>{$t="uds.sheet",Ht=(n,f)=>n?.tags?.find(r=>r[0]===f)?.[1];Ft=()=>({sheets:[{name:"Tabelle1",cells:{},styles:{},widths:{}}]});Pt=(n,f)=>Eo(n)+(f+1)});var zn=hn((yn,xn)=>{(function(n,f){typeof yn=="object"&&typeof xn<"u"?xn.exports=f():typeof define=="function"&&define.amd?define(f):n.jSuites=f()})(yn,(function(){var n;return(function(){var f={195:(function(_){(function(v,o){_.exports=o()})(this,(function(){return(function(be){function o(ke,Ae){this.highOrder=ke,this.lowOrder=Ae}var m=[new o(1779033703,4089235720),new o(3144134277,2227873595),new o(1013904242,4271175723),new o(2773480762,1595750129),new o(1359893119,2917565137),new o(2600822924,725511199),new o(528734635,4215389547),new o(1541459225,327033209)],A=[new o(1116352408,3609767458),new o(1899447441,602891725),new o(3049323471,3964484399),new o(3921009573,2173295548),new o(961987163,4081628472),new o(1508970993,3053834265),new o(2453635748,2937671579),new o(2870763221,3664609560),new o(3624381080,2734883394),new o(310598401,1164996542),new o(607225278,1323610764),new o(1426881987,3590304994),new o(1925078388,4068182383),new o(2162078206,991336113),new o(2614888103,633803317),new o(3248222580,3479774868),new o(3835390401,2666613458),new o(4022224774,944711139),new o(264347078,2341262773),new o(604807628,2007800933),new o(770255983,1495990901),new o(1249150122,1856431235),new o(1555081692,3175218132),new o(1996064986,2198950837),new o(2554220882,3999719339),new o(2821834349,766784016),new o(2952996808,2566594879),new o(3210313671,3203337956),new o(3336571891,1034457026),new o(3584528711,2466948901),new o(113926993,3758326383),new o(338241895,168717936),new o(666307205,1188179964),new o(773529912,1546045734),new o(1294757372,1522805485),new o(1396182291,2643833823),new o(1695183700,2343527390),new o(1986661051,1014477480),new o(2177026350,1206759142),new o(2456956037,344077627),new o(2730485921,1290863460),new o(2820302411,3158454273),new o(3259730800,3505952657),new o(3345764771,106217008),new o(3516065817,3606008344),new o(3600352804,1432725776),new o(4094571909,1467031594),new o(275423344,851169720),new o(430227734,3100823752),new o(506948616,1363258195),new o(659060556,3750685593),new o(883997877,3785050280),new o(958139571,3318307427),new o(1322822218,3812723403),new o(1537002063,2003034995),new o(1747873779,3602036899),new o(1955562222,1575990012),new o(2024104815,1125592928),new o(2227730452,2716904306),new o(2361852424,442776044),new o(2428436474,593698344),new o(2756734187,3733110249),new o(3204031479,2999351573),new o(3329325298,3815920427),new o(3391569614,3928383900),new o(3515267271,566280711),new o(3940187606,3454069534),new o(4118630271,4000239992),new o(116418474,1914138554),new o(174292421,2731055270),new o(289380356,3203993006),new o(460393269,320620315),new o(685471733,587496836),new o(852142971,1086792851),new o(1017036298,365543100),new o(1126000580,2618297676),new o(1288033470,3409855158),new o(1501505948,4234509866),new o(1607167915,987167468),new o(1816402316,1246189591)],T=new Array(64),l,a,h,u,g,b,w,j,L,I,k,O,W=8;function P(ke){return unescape(encodeURIComponent(ke))}function oe(ke){for(var Ae=[],ze=(1<<W)-1,_e=ke.length*W,Re=0;Re<_e;Re+=W)Ae[Re>>5]|=(ke.charCodeAt(Re/W)&ze)<<32-W-Re%32;return Ae}function fe(ke){for(var Ae="0123456789abcdef",ze="",_e=ke.length*4,Re,We=0;We<_e;We+=1)Re=ke[We>>2]>>(3-We%4)*8,ze+=Ae.charAt(Re>>4&15)+Ae.charAt(Re&15);return ze}function te(ke,Ae){var ze,_e,Re,We;return ze=(ke.lowOrder&65535)+(Ae.lowOrder&65535),_e=(ke.lowOrder>>>16)+(Ae.lowOrder>>>16)+(ze>>>16),Re=(_e&65535)<<16|ze&65535,ze=(ke.highOrder&65535)+(Ae.highOrder&65535)+(_e>>>16),_e=(ke.highOrder>>>16)+(Ae.highOrder>>>16)+(ze>>>16),We=(_e&65535)<<16|ze&65535,new o(We,Re)}function pe(ke,Ae,ze,_e){var Re,We,Ve,Ze;return Re=(ke.lowOrder&65535)+(Ae.lowOrder&65535)+(ze.lowOrder&65535)+(_e.lowOrder&65535),We=(ke.lowOrder>>>16)+(Ae.lowOrder>>>16)+(ze.lowOrder>>>16)+(_e.lowOrder>>>16)+(Re>>>16),Ve=(We&65535)<<16|Re&65535,Re=(ke.highOrder&65535)+(Ae.highOrder&65535)+(ze.highOrder&65535)+(_e.highOrder&65535)+(We>>>16),We=(ke.highOrder>>>16)+(Ae.highOrder>>>16)+(ze.highOrder>>>16)+(_e.highOrder>>>16)+(Re>>>16),Ze=(We&65535)<<16|Re&65535,new o(Ze,Ve)}function ie(ke,Ae,ze,_e,Re){var We,Ve,Ze,et;return We=(ke.lowOrder&65535)+(Ae.lowOrder&65535)+(ze.lowOrder&65535)+(_e.lowOrder&65535)+(Re.lowOrder&65535),Ve=(ke.lowOrder>>>16)+(Ae.lowOrder>>>16)+(ze.lowOrder>>>16)+(_e.lowOrder>>>16)+(Re.lowOrder>>>16)+(We>>>16),Ze=(Ve&65535)<<16|We&65535,We=(ke.highOrder&65535)+(Ae.highOrder&65535)+(ze.highOrder&65535)+(_e.highOrder&65535)+(Re.highOrder&65535)+(Ve>>>16),Ve=(ke.highOrder>>>16)+(Ae.highOrder>>>16)+(ze.highOrder>>>16)+(_e.highOrder>>>16)+(Re.highOrder>>>16)+(We>>>16),et=(Ve&65535)<<16|We&65535,new o(et,Ze)}function ee(ke,Ae,ze){return new o(ke.highOrder&Ae.highOrder^ke.highOrder&ze.highOrder^Ae.highOrder&ze.highOrder,ke.lowOrder&Ae.lowOrder^ke.lowOrder&ze.lowOrder^Ae.lowOrder&ze.lowOrder)}function q(ke,Ae,ze){return new o(ke.highOrder&Ae.highOrder^~ke.highOrder&ze.highOrder,ke.lowOrder&Ae.lowOrder^~ke.lowOrder&ze.lowOrder)}function me(ke,Ae){return Ae<=32?new o(ke.highOrder>>>Ae|ke.lowOrder<<32-Ae,ke.lowOrder>>>Ae|ke.highOrder<<32-Ae):new o(ke.lowOrder>>>Ae|ke.highOrder<<32-Ae,ke.highOrder>>>Ae|ke.lowOrder<<32-Ae)}function De(ke){var Ae=me(ke,28),ze=me(ke,34),_e=me(ke,39);return new o(Ae.highOrder^ze.highOrder^_e.highOrder,Ae.lowOrder^ze.lowOrder^_e.lowOrder)}function ve(ke){var Ae=me(ke,14),ze=me(ke,18),_e=me(ke,41);return new o(Ae.highOrder^ze.highOrder^_e.highOrder,Ae.lowOrder^ze.lowOrder^_e.lowOrder)}function Me(ke){var Ae=me(ke,1),ze=me(ke,8),_e=F(ke,7);return new o(Ae.highOrder^ze.highOrder^_e.highOrder,Ae.lowOrder^ze.lowOrder^_e.lowOrder)}function Ue(ke){var Ae=me(ke,19),ze=me(ke,61),_e=F(ke,6);return new o(Ae.highOrder^ze.highOrder^_e.highOrder,Ae.lowOrder^ze.lowOrder^_e.lowOrder)}function F(ke,Ae){return Ae<=32?new o(ke.highOrder>>>Ae,ke.lowOrder>>>Ae|ke.highOrder<<32-Ae):new o(0,ke.highOrder<<32-Ae)}var be=P(be),Be=be.length*W;be=oe(be),be[Be>>5]|=128<<24-Be%32,be[(Be+128>>10<<5)+31]=Be;for(var L=0;L<be.length;L+=32){l=m[0],a=m[1],h=m[2],u=m[3],g=m[4],b=m[5],w=m[6],j=m[7];for(var I=0;I<80;I++)I<16?T[I]=new o(be[I*2+L],be[I*2+L+1]):T[I]=pe(Ue(T[I-2]),T[I-7],Me(T[I-15]),T[I-16]),k=ie(j,ve(g),q(g,b,w),A[I],T[I]),O=te(De(l),ee(l,a,h)),j=w,w=b,b=g,g=te(u,k),u=h,h=a,a=l,l=te(k,O);m[0]=te(l,m[0]),m[1]=te(a,m[1]),m[2]=te(h,m[2]),m[3]=te(u,m[3]),m[4]=te(g,m[4]),m[5]=te(b,m[5]),m[6]=te(w,m[6]),m[7]=te(j,m[7])}for(var $e=[],L=0;L<m.length;L++)$e.push(m[L].highOrder),$e.push(m[L].lowOrder);return fe($e)})}))})},r={};function c(_){var v=r[_];if(v!==void 0)return v.exports;var o=r[_]={exports:{}};return f[_].call(o.exports,o,o.exports,c),o.exports}(function(){c.n=function(_){var v=_&&_.__esModule?function(){return _.default}:function(){return _};return c.d(v,{a:v}),v}})(),(function(){c.d=function(_,v){for(var o in v)c.o(v,o)&&!c.o(_,o)&&Object.defineProperty(_,o,{enumerable:!0,get:v[o]})}})(),(function(){c.o=function(_,v){return Object.prototype.hasOwnProperty.call(_,v)}})();var E={};(function(){"use strict";c.d(E,{default:function(){return gt}});var _=function(M){document.dictionary||(document.dictionary={});var D=null,p=null,s=Object.keys(M);for(p=0;p<s.length;p++)document.dictionary[s[p]]=M[s[p]]},v=function(M){return typeof document<"u"&&document.dictionary&&document.dictionary[M]||M},o={setDictionary:_,translate:v},A=function(M,D){if(D===!0)window.jSuitesStateControl=window.jSuitesStateControl.filter(function(s){return s!==null}),setTimeout(function(){window.jSuitesStateControl.push(M)},0);else{var p=window.jSuitesStateControl.indexOf(M);p>=0&&window.jSuitesStateControl.splice(p,1)}},T={};T.two=function(M){return M=""+M,M.length==1&&(M="0"+M),M},T.focus=function(M){if(M.textContent.length){let D=document.createRange(),p=window.getSelection(),s=M;for(;s.lastChild;)s=s.lastChild;s.nodeType===Node.TEXT_NODE?D.setStart(s,s.length):D.setStart(s,s.childNodes.length),D.collapse(!0),p.removeAllRanges(),p.addRange(D),M.scrollLeft=M.scrollWidth}},T.isNumeric=(function(M){return typeof M=="string"&&(M=M.trim()),!isNaN(M)&&M!==null&&M!==""}),T.guid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(M){var D=Math.random()*16|0,p=M=="x"?D:D&3|8;return p.toString(16)})},T.getNode=function(){var M=document.getSelection().anchorNode;return M?M.nodeType==3?M.parentNode:M:null},T.hash=function(M){var D=0,p,s;if(M.length===0)return D;for(p=0;p<M.length;p++)s=M.charCodeAt(p),s>32&&(D=(D<<5)-D+s,D|=0);return D},T.randomColor=function(M){var D=-.25,p=("#"+Math.random().toString(16).slice(2,8).toUpperCase()).replace(/[^0-9a-f]/gi,"");p.length<6&&(p=p[0]+p[0]+p[1]+p[1]+p[2]+p[2]);var s=[],H,ne;for(ne=0;ne<3;ne++)H=parseInt(p.substr(ne*2,2),16),H=Math.round(Math.min(Math.max(0,H+H*D),255)).toString(16),s.push(("00"+H).substr(H.length));return M==!0?"#"+T.two(s[0].toString(16))+T.two(s[1].toString(16))+T.two(s[2].toString(16)):s},T.getWindowWidth=function(){var M=window,D=document,p=D.documentElement,s=D.getElementsByTagName("body")[0],H=M.innerWidth||p.clientWidth||s.clientWidth;return H},T.getWindowHeight=function(){var M=window,D=document,p=D.documentElement,s=D.getElementsByTagName("body")[0],H=M.innerHeight||p.clientHeight||s.clientHeight;return H},T.getPosition=function(M){if(M.changedTouches&&M.changedTouches[0])var D=M.changedTouches[0].pageX,p=M.changedTouches[0].pageY;else var D=window.Event?M.pageX:M.clientX+(document.documentElement.scrollLeft?document.documentElement.scrollLeft:document.body.scrollLeft),p=window.Event?M.pageY:M.clientY+(document.documentElement.scrollTop?document.documentElement.scrollTop:document.body.scrollTop);return[D,p]},T.click=function(M){if(M.click)M.click();else{var D=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window});M.dispatchEvent(D)}},T.findElement=function(M,D){var p=!1;function s(H){H&&!p&&(typeof D=="function"?p=D(H):typeof D=="string"&&H.classList&&H.classList.contains(D)&&(p=H)),H.parentNode&&!p&&s(H.parentNode)}return s(M),p};var l=T;let a=function(M){return typeof M=="object"||typeof M=="function"};function h(M,D,p){if(typeof M!="string"||M.length===0)return;let s=M.split(".");if(s.length===0)return;let H=this;if(typeof D>"u"&&typeof p>"u"){for(let re=0;re<s.length;re++){let z=s[re];if(H!=null&&a(H)&&Object.prototype.hasOwnProperty.call(H,z))H=H[z];else return}return H}for(let re=0;re<s.length-1;re++){let z=s[re];if(H==null||!a(H))return console.warn(`Cannot set value: path '${M}' blocked by invalid object at '${z}'`),!1;Object.prototype.hasOwnProperty.call(H,z)&&(H[z]==null||!a(H[z]))?H[z]={}:Object.prototype.hasOwnProperty.call(H,z)||(H[z]={}),H=H[z]}let ne=s[s.length-1];return H==null||!a(H)?!1:p===!0?Object.prototype.hasOwnProperty.call(H,ne)?(delete H[ne],!0):!1:(H[ne]=D,!0)}function u(M,D){var p={};p.options={};var s={pointer:null,direction:null,ondragstart:null,ondragend:null,ondrop:null},H=null;for(var ne in s)D&&D.hasOwnProperty(ne)?p.options[ne]=D[ne]:p.options[ne]=s[ne];M.classList.add("jsorting"),M.addEventListener("dragstart",function(R){let V=R.target;if(V.nodeType===3)if(V.parentNode.getAttribute("draggable")==="true")V=V.parentNode;else{R.preventDefault(),R.stopPropagation();return}if(V.getAttribute("draggable")==="true"){let G=Array.prototype.indexOf.call(V.parentNode.children,V);H={element:V,o:G,d:G},V.style.opacity="0.25",typeof p.options.ondragstart=="function"&&p.options.ondragstart(M,V,R),R.dataTransfer.setDragImage(V,0,0)}}),M.addEventListener("dragover",function(R){if(R.preventDefault(),H&&re(R.target)&&R.target.getAttribute("draggable")=="true"&&H.element!=R.target){if(p.options.direction)var V=R.target.clientWidth/2>R.offsetX;else var V=R.target.clientHeight/2>R.offsetY;V?R.target.parentNode.insertBefore(H.element,R.target):R.target.parentNode.insertBefore(H.element,R.target.nextSibling),H.d=Array.prototype.indexOf.call(R.target.parentNode.children,H.element)}}),M.addEventListener("dragleave",function(R){R.preventDefault()}),M.addEventListener("dragend",function(R){R.preventDefault(),H&&(typeof p.options.ondragend=="function"&&p.options.ondragend(M,H.element,R),H.o<H.d?R.target.parentNode.insertBefore(H.element,R.target.parentNode.children[H.o]):R.target.parentNode.insertBefore(H.element,R.target.parentNode.children[H.o].nextSibling),H.element.style.opacity="",H=null)}),M.addEventListener("drop",function(R){R.preventDefault(),H&&(H.o!==H.d&&typeof p.options.ondrop=="function"&&p.options.ondrop(M,H.o,H.d,H.element,R.target,R),H.element.style.opacity="",H=null)});for(var re=function(R){var V=!1;function G(le){le.className&&le.classList.contains("jsorting")&&(V=!0),V||G(le.parentNode)}return G(R),V},z=0;z<M.children.length;z++)M.children[z].hasAttribute("draggable")||M.children[z].setAttribute("draggable","true");return M.val=function(){for(var R=null,V=[],G=0;G<M.children.length;G++)(R=M.children[G].getAttribute("data-id"))&&V.push(R);return V},M}function g(M,D){var p={};(!D.loadUp||typeof D.loadUp!="function")&&(D.loadUp=function(){return!1}),(!D.loadDown||typeof D.loadDown!="function")&&(D.loadDown=function(){return!1}),D.timer||(D.timer=100);var s=null,H=function(ne){if(s==null){var re=!1,z=M.scrollTop;M.scrollTop+M.clientHeight*2>=M.scrollHeight?D.loadDown()&&(z==M.scrollTop&&(M.scrollTop=M.scrollTop-M.clientHeight),re=!0):M.scrollTop<=M.clientHeight&&D.loadUp()&&(z==M.scrollTop&&(M.scrollTop=M.scrollTop+M.clientHeight),re=!0),s=setTimeout(function(){s=null},D.timer),re&&typeof D.onupdate=="function"&&D.onupdate()}};return M.onscroll=function(ne){H(ne)},M.onwheel=function(ne){H(ne)},p}function b(){var M=(function(D,p){if(Array.isArray(D)){var s={instance:[],complete:p};if(D.length>0)for(var H=0;H<D.length;H++)D[H].multiple=s,s.instance.push(M(D[H]));return s}if(D.data||(D.data={}),D.type&&(D.method=D.type),D.method||(D.method="GET"),D.dataType||(D.dataType="json"),D.data){var ne=function(le,ge){var ue=[];if(le){var we=Object.keys(le);if(we.length)for(var Se=0;Se<we.length;Se++){if(ge)var Te=ge+"["+we[Se]+"]";else var Te=we[Se];if(le[Te]instanceof FileList)ue[Te]=le[we[Se]];else if(le[we[Se]]===null||le[we[Se]]===void 0)ue[Te]="";else if(typeof le[we[Se]]=="object")for(var Oe=ne(le[we[Se]],Te),Xe=Object.keys(Oe),Ye=0;Ye<Xe.length;Ye++)ue[Xe[Ye]]=Oe[Xe[Ye]];else ue[Te]=le[we[Se]]}}return ue},re=ne(D.data),z=Object.keys(re);if(D.method=="GET"){if(z.length){for(var R=[],H=0;H<z.length;H++)R.push(z[H]+"="+encodeURIComponent(re[z[H]]));D.url.indexOf("?")<0&&(D.url+="?"),D.url+=R.join("&")}}else for(var R=new FormData,H=0;H<z.length;H++)if(re[z[H]]instanceof FileList){if(re[z[H]].length)for(var V=0;V<re[z[H]].length;V++)R.append(z[H],re[z[H]][V],re[z[H]][V].name)}else R.append(z[H],re[z[H]])}var G=new XMLHttpRequest;return G.open(D.method,D.url,!0),D.requestedWith?G.setRequestHeader("X-Requested-With",D.requestedWith):D.requestedWith!==!1&&G.setRequestHeader("X-Requested-With","XMLHttpRequest"),D.contentType&&G.setRequestHeader("Content-Type",D.contentType),D.method==="POST"?G.setRequestHeader("Accept","application/json"):D.dataType==="blob"?G.responseType="blob":D.contentType||(D.dataType==="json"?G.setRequestHeader("Content-Type","text/json"):D.dataType==="html"&&G.setRequestHeader("Content-Type","text/html")),D.cache!==!0&&(G.setRequestHeader("pragma","no-cache"),G.setRequestHeader("cache-control","no-cache")),D.withCredentials===!0&&(G.withCredentials=!0),typeof D.beforeSend=="function"&&D.beforeSend(G),typeof M.beforeSend=="function"&&M.beforeSend(G),document.ajax&&typeof document.ajax.beforeSend=="function"&&document.ajax.beforeSend(G),G.onerror=function(){D.error&&typeof D.error=="function"&&D.error({message:"Network error: Unable to reach the server.",status:0})},G.ontimeout=function(){D.error&&typeof D.error=="function"&&D.error({message:"Request timed out after "+G.timeout+"ms.",status:0})},G.onload=function(){if(G.status>=200&&G.status<300)if(D.dataType==="json")try{var le=JSON.parse(G.responseText);D.success&&typeof D.success=="function"&&D.success(le)}catch(ue){D.error&&typeof D.error=="function"&&D.error(ue,le)}else{if(D.dataType==="blob")var le=G.response;else var le=G.responseText;D.success&&typeof D.success=="function"&&D.success(le)}else D.error&&typeof D.error=="function"&&D.error(G.responseText,G.status);if(M.queue&&M.queue.length>0&&M.send(M.queue.shift()),M.requests&&M.requests.length){var ge=M.requests.indexOf(G);if(M.requests.splice(ge,1),M.requests.length||D.complete&&typeof D.complete=="function"&&D.complete(le),D.group&&M.oncomplete&&typeof M.oncomplete[D.group]=="function"&&(M.pending(D.group)||(M.oncomplete[D.group](),M.oncomplete[D.group]=null)),D.multiple&&D.multiple.instance){var ge=D.multiple.instance.indexOf(G);D.multiple.instance.splice(ge,1),D.multiple.instance.length||D.multiple.complete&&typeof D.multiple.complete=="function"&&D.multiple.complete(le)}}},G.options=D,G.data=R,D.queue===!0&&M.requests.length>0?M.queue.push(G):M.send(G),G});return M.send=function(D){D.data?Array.isArray(D.data)?D.send(D.data.join("&")):D.send(D.data):D.send(),M.requests.push(D)},M.exists=function(D,p){var s=new XMLHttpRequest;s.open("HEAD",D,!1),s.send(),s.status&&p(s.status)},M.pending=function(D){var p=0,s=M.requests;if(s&&s.length)for(var H=0;H<s.length;H++)(!D||D==s[H].options.group)&&p++;return p},M.oncomplete={},M.requests=[],M.queue=[],M}var w=b();function j(){let M={loading:{}};return M.loading.show=function(D){M.loading.element||(M.loading.element=document.createElement("div"),M.loading.element.className="jloading"),document.body.appendChild(M.loading.element),D>0&&setTimeout(function(){M.loading.hide()},D*1e3)},M.loading.hide=function(){M.loading.element&&M.loading.element.parentNode&&document.body.removeChild(M.loading.element)},M.slideLeft=function(D,p,s){p==!0?(D.classList.add("jslide-left-in"),setTimeout(function(){D.classList.remove("jslide-left-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-left-out"),setTimeout(function(){D.classList.remove("jslide-left-out"),typeof s=="function"&&s()},400))},M.slideRight=function(D,p,s){p===!0?(D.classList.add("jslide-right-in"),setTimeout(function(){D.classList.remove("jslide-right-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-right-out"),setTimeout(function(){D.classList.remove("jslide-right-out"),typeof s=="function"&&s()},400))},M.slideTop=function(D,p,s){p===!0?(D.classList.add("jslide-top-in"),setTimeout(function(){D.classList.remove("jslide-top-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-top-out"),setTimeout(function(){D.classList.remove("jslide-top-out"),typeof s=="function"&&s()},400))},M.slideBottom=function(D,p,s){p===!0?(D.classList.add("jslide-bottom-in"),setTimeout(function(){D.classList.remove("jslide-bottom-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-bottom-out"),setTimeout(function(){D.classList.remove("jslide-bottom-out"),typeof s=="function"&&s()},100))},M.fadeIn=function(D,p){D.style.display="",D.classList.add("jfade-in"),setTimeout(function(){D.classList.remove("jfade-in"),typeof p=="function"&&p()},2e3)},M.fadeOut=function(D,p){D.classList.add("jfade-out"),setTimeout(function(){D.style.display="none",D.classList.remove("jfade-out"),typeof p=="function"&&p()},1e3)},M}var L=j();function I(){var M={};M.now=function(re,z){var R=null,V=null,G=null,le=null,ge=null,ue=null;return Array.isArray(re)?(R=re[0],V=re[1],G=re[2],le=re[3],ge=re[4],ue=re[5]):(re||(re=new Date),R=re.getFullYear(),V=re.getMonth()+1,G=re.getDate(),le=re.getHours(),ge=re.getMinutes(),ue=re.getSeconds()),z==!0?l.two(R)+"-"+l.two(V)+"-"+l.two(G):l.two(R)+"-"+l.two(V)+"-"+l.two(G)+" "+l.two(le)+":"+l.two(ge)+":"+l.two(ue)},M.toArray=function(re){var R=re.split(re.indexOf("T")!==-1?"T":" "),z=R[1],R=R[0].split("-"),V=parseInt(R[0]),G=parseInt(R[1]),le=parseInt(R[2]),ge=0,ue=0;return z&&(z=z.split(":"),ge=parseInt(z[0]),ue=parseInt(z[1])),[V,G,le,ge,ue,0]};var D=Date.UTC(1900,0,0),p=Date.UTC(1900,1,29),s=864e5;M.dateToNum=function(re){typeof re=="string"&&(re=new Date(re+"  GMT+0"));var z=re.getTime();return z>=p&&(z+=s),z-=D,z/s},M.numToDate=function(re){var z=D+re*s;z>=p&&(z-=s);let R=new Date(z);var V=[R.getUTCFullYear(),R.getUTCMonth()+1,R.getUTCDate(),R.getUTCHours(),R.getUTCMinutes(),R.getUTCSeconds()];return M.now(V)};let H=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ne=["January","February","March","April","May","June","July","August","September","October","November","December"];return Object.defineProperty(M,"weekdays",{get:function(){return H.map(function(re){return o.translate(re)})}}),Object.defineProperty(M,"weekdaysShort",{get:function(){return H.map(function(re){return o.translate(re).substring(0,3)})}}),Object.defineProperty(M,"months",{get:function(){return ne.map(function(re){return o.translate(re)})}}),Object.defineProperty(M,"monthsShort",{get:function(){return ne.map(function(re){return o.translate(re).substring(0,3)})}}),M}var k=I();function O(){var M={text:["@"],currency:["#(.{1})##0?(.{1}0+)?( ?;(.*)?)?","#"],scientific:["0{1}(.{1}0+)?E{1}\\+0+"],percentage:["0{1}(.{1}0+)?%"],numeric:["0{1}(.{1}0+)?"],datetime:["YYYY","YYY","YY","MMMMM","MMMM","MMM","MM","DDDDD","DDDD","DDD","DD","DY","DAY","WD","D","Q","MONTH","MON","HH24","HH12","HH","\\[H\\]","H","AM/PM","MI","SS","MS","Y","M"],general:["A","0","[0-9a-zA-Z$]+","."]},D=function(){if(this.mask.toLowerCase().indexOf("[h]")!==-1){var N=0;this.date[4]&&(N=parseFloat(this.date[4]/60));var B=parseInt(this.date[3])+N;B/=24}else!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])?B=l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5]):(this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1),B=l.two(this.date[0])+"-"+l.two(this.date[1])+"-"+l.two(this.date[2]),(this.date[3]||this.date[4]||this.date[5])&&(B+=" "+l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5])));return B},p=function(){var N="";if(!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])){if(this.mask.toLowerCase().indexOf("[h]")!==-1)N=parseInt(this.date[3]);else{let Z=parseInt(this.date[3]);Z<13&&this.values.indexOf("PM")!==-1?N=(Z+12)%24:N=Z%24}this.date[4]&&(N+=parseFloat(this.date[4]/60)),this.date[5]&&(N+=parseFloat(this.date[5]/3600)),N/=24}else if(this.date[0]||this.date[1]||this.date[2]||this.date[3]||this.date[4]||this.date[5]){this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1);var B=k.now(this.date);N=k.dateToNum(B)}return isNaN(N)&&(N=""),N},s=function(N){return N===null||N===""||N===void 0},H=function(N){var B=(""+N)[0];return B=="="},ne=function(N){return N==="currency"||N==="percentage"||N==="scientific"||N==="numeric"},re=function(N){if(N&&Number(N)==N)return".";if(this.options.decimal)return this.options.decimal;if(this.locale){var B=Intl.NumberFormat(this.locale).format(1.1);return this.options.decimal=B[1]}else{N||(N=this.mask);var Z=new RegExp("0{1}(.{1})0+","ig"),B=Z.exec(N);if(B&&B[1]&&B[1].length==1)return this.options.decimal=B[1],B[1];var Z=new RegExp("#{1}(.{1})#+","ig"),B=Z.exec(N);B&&B[1]&&B[1].length==1?B[1]===","?this.options.decimal=".":this.options.decimal=",":this.options.decimal="1.1".toLocaleString().substring(1,2)}return this.options.decimal?this.options.decimal:null},z=function(N,B){if(N=="")return"";B||(B=re.call(this)),N=(""+N).split(B);var Z=N[0].match(/[-]+/g);if(Z&&Z.length?Z=!0:Z=!1,N[0]=N[0].match(/[0-9]+/g),N[0]?(Z&&N[0].unshift("-"),N[0]=N[0].join("")):Z&&(N[0]="-"),N[0]||N[1])N[1]!==void 0&&(N[1]=N[1].match(/[0-9]+/g),N[1]?N[1]=N[1].join(""):N[1]="");else return"";return N},R=function(N,B){if(N==="")return"";var Z=re.call(this),he=this.options;if(N=z.call(this,N),N==="")return"";var se=null;if(N[0]&&(he.style==="percent"?se=parseFloat(N[0])/100:se=parseFloat(N[0]+".1")),(N[0]==="-"||N[0]==="-00")&&!N[1]&&B&&B.inputType=="deleteContentBackward")return"";var K=new Intl.NumberFormat(this.locale,he).format(se);if(K=K.split(Z),he.style==="percent"&&K[0].indexOf("%")!==-1&&(K[0]=K[0].replace("%",""),K[2]="%"),typeof K[1]<"u"){var Ee=K[1].replace(/[0-9]*/g,"");Ee&&(K[2]=Ee)}return N[1]!==void 0?K[1]=Z+N[1]:K[1]="",K.join("")},V=function(N,B){var Z=ge.call(N);if(Z){var he=R.call(this,Z,B),se=he.length-Z.length,K=le.call(N)+se;ge.call(N,he,K,!0)}},G=function(N){var B=z.call(this,N);return B?(B[0]==="-"&&(B[0]="-0"),parseFloat(B.join("."))):null},le=function(N,B){if(N===void 0)if(this.tagName=="DIV"){var Z=0,he=window.getSelection();if(he&&he.rangeCount!==0){var se=he.getRangeAt(0),K=se.cloneRange();K.selectNodeContents(this),K.setEnd(se.endContainer,se.endOffset),Z=K.toString().length}return Z}else return this.selectionStart;else{var Ee=ge.call(this);if(B){for(var K=null,Ie=0;Ie<Ee.length;Ie++)(Ee[Ie].match(/[\-0-9]/g)||Ee[Ie]==="."||Ee[Ie]===",")&&(K=Ie);K===null&&(K=Ee.indexOf(" ")),N>=K&&(N=K+1)}if(N>Ee.length&&(N=Ee.length),N)if(this.tagName=="DIV"){var he=window.getSelection(),se=document.createRange();this.childNodes[0]&&(se.setStart(this.childNodes[0],N),he.removeAllRanges(),he.addRange(se))}else this.selectionStart=N,this.selectionEnd=N}},ge=function(N,B,Z){if(this.tagName=="DIV")if(N===void 0){var N=this.innerText;return this.value&&this.value.length>N.length&&(N=this.value),N}else this.innerText!==N&&(this.innerText=N,B&&le.call(this,B,Z));else{if(N===void 0)return this.value;this.value!==N&&(this.value=N,B&&le.call(this,B,Z))}},ue=k.weekdays,we=k.weekdaysShort,Se=k.months,Te=k.monthsShort,Oe={YEAR:function(N,B){var Z=""+new Date().getFullYear();if(typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<=10&&this.values[this.index].length<B&&(this.values[this.index]+=N),this.values[this.index].length==B){if(B==2)var Z=Z.substr(0,2)+this.values[this.index];else if(B==3)var Z=Z.substr(0,1)+this.values[this.index];else if(B==4)var Z=this.values[this.index];this.date[0]=Z,this.index++}},YYYY:function(N){Oe.YEAR.call(this,N,4)},YYY:function(N){Oe.YEAR.call(this,N,3)},YY:function(N){Oe.YEAR.call(this,N,2)},FIND:function(N,B){if(s(this.values[this.index])&&(this.values[this.index]=""),this.event&&this.event.inputType&&this.event.inputType.indexOf("delete")>-1){this.values[this.index]+=N;return}for(var Z=0,he=0,se=(this.values[this.index]+N).toLowerCase(),K=0;K<B.length;K++)B[K].toLowerCase().indexOf(se)==0&&(Z=K,he++);if(he>1)this.values[this.index]+=N;else if(he==1){var Ee=B[Z].length-this.values[this.index].length-1;return this.position+=Ee,this.values[this.index]=B[Z],this.index++,Z}},MMM:function(N){var B=Oe.FIND.call(this,N,Te);B!==void 0&&(this.date[1]=B+1)},MON:function(N){Oe.MMM.call(this,N)},MMMM:function(N){var B=Oe.FIND.call(this,N,Se);B!==void 0&&(this.date[1]=B+1)},MONTH:function(N){Oe.MMMM.call(this,N)},MMMMM:function(N){s(this.values[this.index])&&(this.values[this.index]="");for(var B=0,Z=0,he=(this.values[this.index]+N).toLowerCase(),se=0;se<Se.length;se++)if(Se[se][0].toLowerCase().indexOf(he)==0){this.values[this.index]=Se[se][0],this.date[1]=se+1,this.index++;break}},MM:function(N){s(this.values[this.index])?parseInt(N)>1&&parseInt(N)<10?(this.date[1]=this.values[this.index]="0"+N,this.index++):parseInt(N)<2&&(this.values[this.index]=N):this.values[this.index]==1&&parseInt(N)<3?(this.date[1]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[1]=this.values[this.index]+=N,this.index++)},M:function(N){var B=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,N>1&&(this.date[1]=this.values[this.index],this.index++);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[1]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[1]=this.values[this.index]+=N,this.index++;else var B=!0;else var B=!0;if(B==!0){var Z=parseInt(this.values[this.index]);Z>0&&Z<12&&(this.date[1]=this.values[this.index],this.index++,this.position--)}},D:function(N){var B=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,parseInt(N)>3&&(this.date[2]=this.values[this.index],this.index++);else if(this.values[this.index]==3&&parseInt(N)<2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==1||this.values[this.index]==2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[2]=this.values[this.index]+=N,this.index++;else var B=!0;else var B=!0;if(B==!0){var Z=parseInt(this.values[this.index]);Z>0&&Z<32&&(this.date[2]=this.values[this.index],this.index++,this.position--)}},DD:function(N){s(this.values[this.index])?parseInt(N)>3&&parseInt(N)<10?(this.date[2]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):this.values[this.index]==3&&parseInt(N)<2?(this.date[2]=this.values[this.index]+=N,this.index++):(this.values[this.index]==1||this.values[this.index]==2)&&parseInt(N)<10?(this.date[2]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[2]=this.values[this.index]+=N,this.index++)},DDD:function(N){Oe.FIND.call(this,N,we)},DY:function(N){Oe.DDD.call(this,N)},DDDD:function(N){Oe.FIND.call(this,N,ue)},DAY:function(N){Oe.DDDD.call(this,N)},HH12:function(N,B){var Z=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))parseInt(N)>1&&parseInt(N)<10?(B&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<1&&parseInt(N)<10)this.date[3]=this.values[this.index]+=N,this.index++;else var Z=!0;else var Z=!0;if(Z==!0){var he=parseInt(this.values[this.index]);he>=0&&he<=12&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH24:function(N,B){var Z=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(this.values[this.index]==null||this.values[this.index]=="")parseInt(N)>2&&parseInt(N)<10?(B&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==2&&parseInt(N)<4)!B&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<2&&parseInt(N)<10)!B&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else var Z=!0;else var Z=!0;if(Z==!0){var he=parseInt(this.values[this.index]);he>=0&&he<24&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH:function(N){Oe.HH24.call(this,N,1)},H:function(N){Oe.HH24.call(this,N,0)},"\\[H\\]":function(N){this.values[this.index]==null&&(this.values[this.index]=""),N.match(/[0-9]/g)?this.date[3]=this.values[this.index]+=N:this.values[this.index].match(/[0-9]/g)&&(this.date[3]=this.values[this.index],this.index++,this.position--)},N60:function(N,B){this.values[this.index]==null||this.values[this.index]==""?parseInt(N)>5&&parseInt(N)<10?(this.date[B]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):parseInt(N)<10&&(this.date[B]=this.values[this.index]+=N,this.index++)},MI:function(N){Oe.N60.call(this,N,4)},SS:function(N){Oe.N60.call(this,N,5)},"AM/PM":function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),this.values[this.index]===""?N.match(/a/i)&&this.date[3]<13?this.values[this.index]+="A":N.match(/p/i)&&(this.values[this.index]+="P"):(this.values[this.index]==="A"||this.values[this.index]==="P")&&(this.values[this.index]+="M",this.index++)},WD:function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<7&&(this.values[this.index]=N),this.values[this.index].length==1&&this.index++},"0{1}(.{1}0+)?":function(N){var B=re.call(this),Z=!1;s(this.values[this.index])?this.values[this.index]="":this.values[this.index]=="-"&&(Z=!0);var he=z.call(this,this.values[this.index],B);he&&(this.values[this.index]=he.join(B)),parseInt(N)>=0&&parseInt(N)<10?(this.values[this.index]=="0"&&N>0?this.values[this.index]="":this.values[this.index]=="-0"&&N>0&&(this.values[this.index]="-"),(this.values[this.index]!="0"&&this.values[this.index]!="-0"||N==B)&&(this.values[this.index]+=N)):B&&N==B?this.values[this.index].indexOf(B)==-1&&(this.values[this.index]||(this.values[this.index]="0"),this.values[this.index]+=N):N=="-"&&(Z=!0),Z===!0&&this.values[this.index][0]!=="-"&&(this.values[this.index]="-"+this.values[this.index])},"0{1}(.{1}0+)?E{1}\\+0+":function(N){Oe["0{1}(.{1}0+)?"].call(this,N)},"0{1}(.{1}0+)?%":function(N){Oe["0{1}(.{1}0+)?"].call(this,N),this.values[this.index].match(/[\-0-9]/g)?this.values[this.index]&&this.values[this.index].indexOf("%")==-1&&(this.values[this.index]+="%"):this.values[this.index]=""},"#(.{1})##0?(.{1}0+)?( ?;(.*)?)?":function(N){Oe["0{1}(.{1}0+)?"].call(this,N);var B=re.call(this),Z=this.tokens[this.index].substr(1,1),he=this.values[this.index][0]==="-",se=z.call(this,this.values[this.index],B);if(se!==""){var K=se[0].match(/[0-9]/g);if(K){K=K.join("");for(var Ee=[],Ie=0,Q=K.length-1;Q>=0;Q--)Ee.push(K[Q]),Ie++,Ie%3||Ee.push(Z);Ee=Ee.reverse(),se[0]=Ee.join(""),se[0].substr(0,1)==Z&&(se[0]=se[0].substr(1))}else se[0]="";this.values[this.index]=se.join(B),he&&(this.values[this.index]="-"+this.values[this.index])}},0:function(N){N.match(/[0-9]/g)&&(this.values[this.index]=N,this.index++)},"[0-9a-zA-Z$]+":function(N){s(this.values[this.index])&&(this.values[this.index]="");var B=this.tokens[this.index],Z=this.values[this.index],he=Z.length;B[he]==N?(this.values[this.index]+=N,this.values[this.index]==B&&this.index++):(this.values[this.index]=B,this.index++,N.match(/[\-0-9]/g)&&this.position--)},A:function(N){N.match(/[a-zA-Z]/gi)&&(this.values[this.index]=N,this.index++)},".":function(N){Oe["[0-9a-zA-Z$]+"].call(this,N)},"@":function(N){s(this.values[this.index])&&(this.values[this.index]=""),this.values[this.index]+=N}},Xe=function(N){if(this.type=="general")var B=[].concat(M.general);else var B=[].concat(M.currency,M.datetime,M.percentage,M.scientific,M.numeric,M.text,M.general);var Z=new RegExp(B.join("|"),"gi");return N.match(Z)},Ye=function(N){if(this.type)if(this.type=="text")var B=["text"];else if(this.type=="general")var B=["general"];else if(this.type=="datetime")var B=["numeric","datetime","general"];else var B=["currency","percentage","scientific","numeric","general"];else var B=Object.keys(M);for(var Z=0;Z<B.length;Z++)for(var he=B[Z],se=0;se<M[he].length;se++){var K=new RegExp(M[he][se],"gi"),Ee=N.match(K);if(Ee)return{type:he,method:M[he][se]}}},ye=function(N){for(var B=[],Z=0;Z<N.length;Z++){var he=Ye.call(this,N[Z]);he?B.push(he.method):B.push(null)}for(var Z=0;Z<B.length;Z++)B[Z]=="MM"&&(B[Z-1]&&B[Z-1].indexOf("H")>=0||B[Z-2]&&B[Z-2].indexOf("H")>=0||B[Z+1]&&B[Z+1].indexOf("S")>=0||B[Z+2]&&B[Z+2].indexOf("S")>=0)&&(B[Z]="MI");return B},de=function(N){var B=Ye.call(this,N);if(B)var Z=B.type;if(Z){for(var he=0,se=Xe.call(this,N),K=0;K<se.length;K++)B=Ye.call(this,se[K]),B&&ne(B.type)&&he++;he>1&&(Z="general")}return Z},Ce=function(){typeof Oe[this.methods[this.index]]=="function"?(Oe[this.methods[this.index]].call(this,this.value[this.position]),this.position++):(this.values[this.index]=this.tokens[this.index],this.index++)},Y=function(N){return(""+ +N).replace(/(-?)(\d*)\.?(\d*)e([+-]\d+)/,function(B,Z,he,se,K){return K<0?Z+"0."+Array(1-K-he.length).join(0)+he+se:Z+he+se+Array(K-se.length+1).join(0)})},J=function(N,B,Z){var he=null,se=null,K={input:null,value:null,options:{},values:[],index:0,position:0,date:[0,0,0,0,0,0],number:0};if(typeof N=="object"){if(K.input=N.target,K.value=ge.call(N.target),K.caret=le.call(N.target),(se=N.target.getAttribute("data-mask"))&&(K.mask=se),(se=N.target.getAttribute("data-type"))&&(K.type=se),N.target.mask?(N.target.mask.options&&(K.options=N.target.mask.options),N.target.mask.locale&&(K.locale=N.target.mask.locale)):(se=N.target.getAttribute("data-locale"))&&(K.locale=se,K.mask&&(K.options.style=K.mask)),N.target.attributes&&N.target.attributes.length)for(var Ee=0;Ee<N.target.attributes.length;Ee++){var Ie=N.target.attributes[Ee].name,Q=N.target.attributes[Ee].value;Ie.substr(0,4)=="data"&&(K.options[Ie.substr(5)]=Q)}}else{if(typeof B=="string")K.mask=B;else for(var Ie=Object.keys(B),Ee=0;Ee<Ie.length;Ee++)K[Ie[Ee]]=B[Ie[Ee]];typeof N=="number"&&(re.call(K,K.mask),N=(""+N).replace(".",K.options.decimal)),K.value=N,K.input&&(ge.call(K.input,N),l.focus(K.input),K.caret=le.call(K.input))}if(!H(K.value)&&(K.mask||K.locale)){if(K.mask){if(K.mask=K.mask.replace(new RegExp(/\[h]/),"|h|"),K.mask=K.mask.replace(new RegExp(/\[.*?\]/),""),K.mask=K.mask.replace(new RegExp(/\|h\|/),"[h]"),K.mask.indexOf(";")!==-1){var se=K.mask.split(";");K.mask=se[0]}if(K.mask.indexOf("##")!==-1){var ce=K.mask.split(";");ce[0]&&(typeof N=="object"&&(ce[0]=ce[0].replace(new RegExp(/_\)/g),""),ce[0]=ce[0].replace(new RegExp(/_\(/g),"")),ce[0]=ce[0].replace("*","	"),ce[0]=ce[0].replace(new RegExp(/_-/g),""),ce[0]=ce[0].replace(new RegExp(/_/g),""),ce[0]=ce[0].replace(new RegExp(/"/g),""),ce[0]=ce[0].replace("##0.###","##0.000"),ce[0]=ce[0].replace("##0.##","##0.00"),ce[0]=ce[0].replace("##0.#","##0.0"),ce[0]=ce[0].replace("##0,###","##0,000"),ce[0]=ce[0].replace("##0,##","##0,00"),ce[0]=ce[0].replace("##0,#","##0,0")),K.mask=ce[0]}if(K.mask.indexOf("\\")!==-1){var ce=K.mask.split(";");ce[0]=ce[0].replace(new RegExp(/\\/g),""),K.mask=ce[0]}K.type||(K.type=de.call(K,K.mask)),K.tokens=Xe.call(K,K.mask)}if(typeof N!="object"||!N.inputType||!N.inputType.indexOf("insert")||!N.inputType.indexOf("delete"))if(K.locale)if(K.input)V.call(K,K.input,N);else var je=R.call(K,K.value);else{for(K.methods=ye.call(K,K.tokens),K.event=N;K.position<K.value.length&&typeof K.tokens[K.index]<"u";)Ce.call(K);var je=K.values.join("");if(ne(K.type)&&je!==""){for(;typeof K.tokens[K.index]<"u";){var se=Ye.call(K,K.tokens[K.index]);se&&se.type=="general"&&(K.values[K.index]=K.tokens[K.index]),K.index++}var Le=!0}else var Le=!1;if(je=K.values.join(""),K.input){if(se=je.length-K.value.length,se>0)var Je=K.caret+se;else var Je=K.caret;ge.call(K.input,je,Je,Le)}}if(K.input){var Ge=null;if(ne(K.type)){let Pe=ge.call(K.input);K.number=G.call(K,Pe),K.type=="percentage"&&(""+Pe).indexOf("%")!==-1?Ge=J.adjustPrecision(K.number/100):Ge=K.number}else K.type=="datetime"&&(Ge=D.call(K),K.date[0]&&K.date[1]&&K.date[2]&&K.input.setAttribute("data-completed",!0));Ge&&K.input.setAttribute("data-value",Ge)}if(je!==void 0)return Z?K:je}};return J.adjustPrecision=function(N){if(typeof N=="number"&&!Number.isInteger(N)){let B=N.toString().split(".");if(B[1]&&B[1].length>10){let Z=0,he=B[1][B[1].length-2];if(he==0||he==9){for(let se=B[1].length-2;se>0;se--)if(Z>=0&&B[1][se]==he){if(Z++,Z>6)break}else{Z=0;break}if(Z)return parseFloat(parseFloat(N).toFixed(B[1].length-1))}}}return N},J.getType=de,J.prepare=function(N,B){return B||(B={}),Xe.call(B,N)},J.apply=function(N){var B=ge.call(N.target);N.key.length==1&&(B+=N.key),ge.call(N.target,J(B,N.target.getAttribute("data-mask")))},J.run=function(N,B,Z){return J(N,{mask:B,decimal:Z})},J.extract=function(N,B,Z){if(s(N)||typeof B!="object")return N;if(B=Object.assign({},B),B.options||(B.options={}),!B.mask&&B.format&&(B.mask=B.format),B.mask){if(B.mask.indexOf(";")!==-1){var he=B.mask.split(";");B.mask=he[0]}B.mask=B.mask.replace(new RegExp(/\[h]/),"|h|"),B.mask=B.mask.replace(new RegExp(/\[.*?\]/),""),B.mask=B.mask.replace(new RegExp(/\|h\|/),"[h]")}re.call(B,B.mask);var se=null,K=null;if(B.type=="percent"||B.options.style=="percent"?se="percentage":B.mask&&(se=de.call(B,B.mask)),se==="text"){var Ee={};K=N}else if(se==="general"){var Ee=J(N,B,!0);K=N}else if(se==="datetime"){N instanceof Date&&(N=J.getDateString(N,B.mask));var Ee=J(N,B,!0);l.isNumeric(N)?K=N:K=p.call(Ee)}else if(se==="scientific"){K=N,typeof N=="string"&&(K=Number(K));var Ee=B}else{K=G.call(B,N),se==="percentage"&&(""+N).indexOf("%")!==-1&&(K/=100);var Ee=B}return Ee.value=K,!Ee.type&&se&&(Ee.type=se),Z?Ee:K},J.render=function(N,B,Z,he){if(s(N)||typeof B!="object")return N;if(B=Object.assign({},B),B.options||(B.options={}),!B.mask&&B.format&&(B.mask=B.format),B.mask){if(B.mask.indexOf(";")!==-1){var se=B.mask.split(";");Z||(se[0]=se[0].replace(new RegExp(/_\)/g),""),se[0]=se[0].replace(new RegExp(/_\(/g),"")),B.mask=se[0]}B.mask=B.mask.replace(new RegExp(/\[h]/),"|h|"),B.mask=B.mask.replace(new RegExp(/\[.*?\]/),""),B.mask=B.mask.replace(new RegExp(/\|h\|/),"[h]")}var K=null;B.type=="percent"||B.options.style=="percent"?K="percentage":B.mask?K=de.call(B,B.mask):N instanceof Date&&(K="datetime");var Ee=!1;if(K=="datetime"||B.type=="calendar"){var se=J.getDateString(N,B.mask);se&&(N=se),B.mask&&Z&&(Ee=!0)}else if(K==="text")typeof N=="number"&&(N=N.toString());else if(typeof N=="string"&&n.isNumeric(N)&&(N=Number(N)),K==="percentage"&&(N=J.adjustPrecision(N*100)),typeof N=="number"){var se=null;if(B.mask&&Z){var Ie=re.call(B,B.mask);if(K==="scientific")if(B.mask.indexOf(Ie)!==-1){let Pe=B.mask.split("E");Pe=Pe[0].split(Ie),Pe=""+Pe[1].match(/[0-9]+/g),Pe=Pe.length,se=N.toExponential(Pe)}else se=N.toExponential(0);else{if(B.mask.indexOf(Ie)!==-1){Ie=B.mask.split(Ie),Ie=""+Ie[1].match(/[0-9]+/g),Ie=Ie.length,se=N.toFixed(Ie);let Pe=N.toString().split("."),lt=Pe[1];lt&&lt.length>Ie&&lt[lt.length-1]==="5"&&(se=parseFloat(Pe[0]+"."+lt+"1").toFixed(Ie))}else se=N.toFixed(0);(""+se).indexOf("e")!==-1&&(se=Y(se))}}else if(B.locale&&Z){var Ie=(""+N).split(".");if(B.options){typeof Ie[1]>"u"&&(Ie[1]="");var ce=Ie[1].length;if(B.options.minimumFractionDigits>ce)for(var Q=0;Q<B.options.minimumFractionDigits-ce;Q++)Ie[1]+="0"}Ie[1].length?se=Ie.join("."):se=Ie[0];var ce=Ie[1].length;B.options&&B.options.maximumFractionDigits<ce&&(se=parseFloat(se).toFixed(B.options.maximumFractionDigits))}else se=Y(N);se!==null&&(N=se,re.call(B,B.mask),B.options.decimal&&(N=N.replace(".",B.options.decimal)))}else B.mask&&Z&&(Ee=!0);if(Ee){var je=B.mask.length-N.length;if(je>0)for(var Q=0;Q<je;Q++)N+=" "}if(K==="scientific")if(!Z)N=Y(N);else return N;if(K==="numeric"&&he===!1&&typeof N=="string")return N;if(N=J(N,B),Z&&K==="numeric"){var Le=B.mask.match(new RegExp(/^[0]+$/gm));if(Le&&Le.length===1){var Je=Le[0].length;if(Je>3)for(N=""+N;N.length<Je;)N="0"+N}}return N},J.set=function(N,B){if(B){N.setAttribute("data-mask",B);var Z=new Event("input",{bubbles:!0,cancelable:!0});N.dispatchEvent(Z)}},J.extractDateFromString=function(N,B){var Z=J(N,{mask:B},!0);if(N>0&&Number(N)==N&&(Z.values.join("")!==Z.value||Z.type=="numeric")){var he=new Date(Math.round((N-25569)*86400*1e3));return he.getFullYear()+"-"+l.two(he.getMonth())+"-"+l.two(he.getDate())+" 00:00:00"}var se=!1;return Z.values&&Z.values.length===Z.tokens.length&&Z.values[Z.values.length-1].length>=Z.tokens[Z.tokens.length-1].length&&(se=!0),Z.date[0]&&Z.date[1]&&(Z.date[2]||se)?(Z.date[2]||(Z.date[2]=1),Z.date[0]+"-"+l.two(Z.date[1])+"-"+l.two(Z.date[2])+" "+l.two(Z.date[3])+":"+l.two(Z.date[4])+":"+l.two(Z.date[5])):""},J.getDateString=function(N,B){if(!B)var B={};if(B&&typeof B=="object"){if(B.format)var Z=B.format;else if(B.mask)var Z=B.mask}else var Z=B;if(Z||(Z="YYYY-MM-DD"),Z.indexOf("[h]")>=0){var he=0;if(N&&l.isNumeric(N)&&(he=parseFloat(24*Number(N)),Z.indexOf("mm")>=0)){var se=(""+he).split(".");if(se[1]){var K=60*parseFloat("0."+se[1]);K=parseFloat(K.toFixed(2))}else var K=0;he=parseInt(se[0])+":"+l.two(K)}return he}N instanceof Date?N=k.now(N):N&&l.isNumeric(N)&&(N=k.numToDate(N));for(var Ee=["DAY","WD","DDDD","DDD","DD","D","Q","HH24","HH12","HH","H","AM/PM","MI","SS","MS","YYYY","YYY","YY","Y","MONTH","MON","MMMMM","MMMM","MMM","MM","M","."],Ie=new RegExp(Ee.join("|"),"gi"),Q=Z.match(Ie),ce=0;ce<Q.length;ce++)Q[ce].toUpperCase()=="MM"&&(Q[ce-1]&&Q[ce-1].toUpperCase().indexOf("H")>=0||Q[ce-2]&&Q[ce-2].toUpperCase().indexOf("H")>=0||Q[ce+1]&&Q[ce+1].toUpperCase().indexOf("S")>=0||Q[ce+2]&&Q[ce+2].toUpperCase().indexOf("S")>=0)&&(Q[ce]="mi");var je={tokens:Q};if(N){var K=""+N,Le=K.indexOf("T")!==-1?"T":" ";K=K.split(Le);var se=0,Je=0,Ge=0;K[1]&&(se=K[1].split(":"),Je=se[1]?se[1]:0,Ge=se[2]?se[2]:0,se=se[0]?se[0]:0),K=K[0].split("-");let mt=new Date(K[0],K[1],0).getDate();if(K[0]&&K[1]&&K[2]&&K[0]>0&&K[1]>0&&K[1]<13&&K[2]>0&&K[2]<=mt){je.data=[K[0],K[1],K[2],se,Je,Ge],je.value=[];for(var Pe=new Date(je.data[0],je.data[1]-1,je.data[2],je.data[3],je.data[4],je.data[5]),lt=function(bt){var vt=this.tokens[bt],it=vt.toUpperCase(),Qe=null;it==="YYYY"?Qe=this.data[0]:it==="YYY"?Qe=this.data[0].substring(1,4):it==="YY"?Qe=this.data[0].substring(2,4):it==="Y"?Qe=this.data[0].substring(3,4):vt==="MON"?Qe=k.months[Pe.getMonth()].substr(0,3).toUpperCase():vt==="mon"?Qe=k.months[Pe.getMonth()].substr(0,3).toLowerCase():vt==="MONTH"?Qe=k.months[Pe.getMonth()].toUpperCase():vt==="month"?Qe=k.months[Pe.getMonth()].toLowerCase():it==="MMMMM"?Qe=k.months[Pe.getMonth()].substr(0,1):it==="MMMM"||vt==="Month"?Qe=k.months[Pe.getMonth()]:it==="MMM"||vt=="Mon"?Qe=k.months[Pe.getMonth()].substr(0,3):it==="MM"?Qe=l.two(this.data[1]):it==="M"?Qe=Pe.getMonth()+1:vt==="DAY"?Qe=k.weekdays[Pe.getDay()].toUpperCase():vt==="day"?Qe=k.weekdays[Pe.getDay()].toLowerCase():it==="DDDD"||vt=="Day"?Qe=k.weekdays[Pe.getDay()]:it==="DDD"?Qe=k.weekdays[Pe.getDay()].substr(0,3):it==="DD"?Qe=l.two(this.data[2]):it==="D"?Qe=parseInt(this.data[2]):it==="Q"?Qe=Math.floor((Pe.getMonth()+3)/3):it==="HH24"||it==="HH"?(Qe=this.data[3],Qe>12&&this.tokens.indexOf("am/pm")!==-1&&(Qe-=12),Qe=l.two(Qe)):it==="HH12"?this.data[3]>12?Qe=l.two(this.data[3]-12):Qe=l.two(this.data[3]):it==="H"?(Qe=this.data[3],Qe>12&&this.tokens.indexOf("am/pm")!==-1&&(Qe-=12,Qe=l.two(Qe))):it==="MI"?Qe=l.two(this.data[4]):it==="SS"?Qe=l.two(this.data[5]):it==="MS"?Qe=Pe.getMilliseconds():it==="AM/PM"?this.data[3]>=12?Qe="PM":Qe="AM":it==="WD"&&(Qe=k.weekdays[Pe.getDay()]),Qe===null?this.value[bt]=this.tokens[bt]:this.value[bt]=Qe},ce=0;ce<je.tokens.length;ce++)lt.call(je,ce);N=je.value.join("")}else N=""}return N},J}var W=O();function P(){var M=(function(D,p){if(D.calendar)return D.calendar.setOptions(p,!0);var s={type:"calendar"};s.options={},s.date=null,s.setOptions=function(Y,J){var N={type:"default",validRange:null,startingDay:null,format:"DD/MM/YYYY",readonly:!0,today:!1,time:!1,resetButton:!0,placeholder:"",months:k.monthsShort,monthsFull:k.months,weekdays:k.weekdays,textDone:o.translate("Done"),textReset:o.translate("Reset"),textUpdate:o.translate("Update"),value:null,fullscreen:!1,opened:!1,onopen:null,onclose:null,onchange:null,onupdate:null,mode:null,position:null,dataType:null,controls:!0,autoSelect:!0};for(var B in N)Y&&Y.hasOwnProperty(B)?s.options[B]=Y[B]:(typeof s.options[B]>"u"||J===!0)&&(s.options[B]=N[B]);if(s.options.resetButton==!1?R.style.display="none":R.style.display="",s.options.readonly?D.setAttribute("readonly","readonly"):D.removeAttribute("readonly"),s.options.placeholder?D.setAttribute("placeholder",s.options.placeholder):D.removeAttribute("placeholder"),l.isNumeric(s.options.value)&&s.options.value>0&&(s.options.value=M.numToDate(s.options.value),s.options.dataType="numeric"),R.innerHTML=s.options.textReset,V.innerHTML=s.options.textDone,Ye.innerHTML=s.options.textUpdate,s.options.format&&D.setAttribute("data-mask",s.options.format.toLowerCase()),!s.options.value&&s.options.today)var Z=M.now();else var Z=s.options.value;return Z&&(s.options.value=null,s.setValue(Z)),s},s.open=function(Y){if(!z.classList.contains("jcalendar-focus")&&!z.classList.contains("jcalendar-inline")){if(M.current=s,A(s,!0),s.getDays(),s.options.type=="year-month-picker"&&s.getMonths(),s.options.time&&(ye.value=s.date[3],de.value=s.date[4]),z.classList.add("jcalendar-focus"),l.getWindowWidth()<800||s.options.fullscreen)z.classList.add("jcalendar-fullsize"),L.slideBottom(le,1);else{z.classList.remove("jcalendar-fullsize");var J=D.getBoundingClientRect(),N=le.getBoundingClientRect();if(s.options.position)G.style.position="fixed",window.innerHeight<J.bottom+N.height?G.style.top=J.top-(N.height+2)+"px":G.style.top=J.top+J.height+2+"px",G.style.left=J.left+"px";else{if(window.innerHeight<J.bottom+N.height){var B=-1*(J.height+N.height+2);B+J.top<0&&(B=-1*(J.top+J.height)),G.style.top=B+"px"}else G.style.top="2px";if(window.innerWidth<J.left+N.width){var B=window.innerWidth-(J.left+N.width+20);G.style.left=B+"px"}else G.style.left="0px"}}typeof s.options.onopen=="function"&&s.options.onopen(D)}},s.close=function(Y,J){if(s.options.autoSelect!==!0&&typeof J>"u"&&(J=!1),z.classList.contains("jcalendar-focus")){if(J!==!1){var N=z.querySelector(".jcalendar-selected");if(typeof J=="string")var B=J;else if(!N||N.classList.contains("jcalendar-disabled"))var B=s.options.value;else var B=s.getValue();s.setValue(B)}else{let Z=s.options.value||"";s.options.value=null,s.setValue(Z)}!Y&&typeof s.options.onclose=="function"&&s.options.onclose(D),z.classList.remove("jcalendar-focus"),A(s,!1),M.current=null}return s.options.value},s.prev=function(){s.options.mode=="years"?(s.date[0]=s.date[0]-12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])-1,s.getMonths()):(s.date[1]<2?(s.date[0]=s.date[0]-1,s.date[1]=12):s.date[1]=s.date[1]-1,s.getDays())},s.next=function(){s.options.mode=="years"?(s.date[0]=parseInt(s.date[0])+12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])+1,s.getMonths()):(s.date[1]>11?(s.date[0]=parseInt(s.date[0])+1,s.date[1]=1):s.date[1]=parseInt(s.date[1])+1,s.getDays())},s.setToday=function(){var Y=new Date().toISOString().substr(0,10);return s.setValue(Y),Y},s.setValue=function(Y){Y||(Y=""+Y);var J=Y,N=s.options.value;if(N!=J){if(J){var B=s.setLabel(J,s.options),he=J.split(" ");he[1]||(he[1]="00:00:00");var Z=he[1].split(":"),he=he[0].split("-"),se=parseInt(he[0]),K=parseInt(he[1]),Ee=parseInt(he[2]),Ie=parseInt(Z[0]),Q=parseInt(Z[1]);s.date=[se,K,Ee,Ie,Q,0];var Y=s.setLabel(J,s.options),ce=M.now(new Date(se,K-1,Ee),!0);if(s.options.validRange){if(!s.options.validRange[0]||ce>=s.options.validRange[0])var je=!0;else var je=!1;if(!s.options.validRange[1]||ce<=s.options.validRange[1])var Le=!0;else var Le=!1;je&&Le?(D.classList.remove("jcalendar_warning"),D.title=""):(D.classList.add("jcalendar_warning"),D.title=o.translate("Date outside the valid range"))}else D.classList.remove("jcalendar_warning"),D.title=""}else{s.date=null;var Y="";D.classList.remove("jcalendar_warning"),D.title=""}s.options.value=J,typeof s.options.onchange=="function"&&s.options.onchange(D,J,N),D.value!=Y&&(D.value=Y,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))}s.date&&(s.getDays(),s.options.type=="year-month-picker"&&s.getMonths())},s.getValue=function(){return s.date?s.options.time?l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(s.date[3])+":"+l.two(s.date[4])+":"+l.two(0):l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(0)+":"+l.two(0)+":"+l.two(0):""},s.update=function(Y,J){if(!Y.classList.contains("jcalendar-disabled")){var N=z.querySelector(".jcalendar-selected");N&&N.classList.remove("jcalendar-selected"),Y.classList.add("jcalendar-selected"),Y.classList.contains("jcalendar-set-month")?(s.date[1]=J,s.date[2]=1):s.date[2]=Y.innerText,s.options.time?(s.date[3]=ye.value,s.date[4]=de.value):s.close(null,!0)}re()},s.reset=function(){s.setValue(""),s.date=null,s.close(!1,!1)},s.getDays=function(){s.options.mode="days";var Ee=new Date,Y=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(Ee.getFullYear()),J=s.date&&l.isNumeric(s.date[1])?s.date[1]:parseInt(Ee.getMonth())+1,N=s.date&&l.isNumeric(s.date[2])?s.date[2]:parseInt(Ee.getDate()),B=s.date&&l.isNumeric(s.date[3])?s.date[3]:parseInt(Ee.getHours()),Z=s.date&&l.isNumeric(s.date[4])?s.date[4]:parseInt(Ee.getMinutes());s.date=[Y,J,N,B,Z,0],ge.innerHTML=Y,ue.innerHTML=s.options.months[J-1];var he=Ee.getMonth()==J-1&&Ee.getFullYear()==Y,se=Ee.getDate(),Ee=new Date(Y,J,0,0,0),K=Ee.getDate(),Ee=new Date(Y,J-1,0,0,0),Ie=Ee.getDay()+1,Le=s.options.startingDay||0;Ie=Ie-Le,Se.innerHTML="";var Q=document.createElement("tr");Q.setAttribute("align","center"),Se.appendChild(Q);for(var ce=0;ce<7;ce++){var je=document.createElement("td");je.classList.add("jcalendar-weekday"),je.innerHTML=s.options.weekdays[Le].substr(0,1),Q.appendChild(je),Le++,Le>6&&(Le=0)}for(var Le=0,Je=0,Ge=0;Ge<6;Ge++){var Q=document.createElement("tr");Q.setAttribute("align","center"),Q.style.height="34px";for(var ce=0;ce<7;ce++){var je=document.createElement("td");if(je.classList.add("jcalendar-set-day"),Le>=Ie&&Le<Ie+K){Je++,je.innerHTML=Je,Je==N&&je.classList.add("jcalendar-selected"),he&&se==Je&&(je.style.fontWeight="bold");var Pe=M.now(new Date(Y,J-1,Je),!0);if(s.options.validRange){if(!s.options.validRange[0]||Pe>=s.options.validRange[0])var lt=!0;else var lt=!1;if(!s.options.validRange[1]||Pe<=s.options.validRange[1])var dt=!0;else var dt=!1;lt&&dt||je.classList.add("jcalendar-disabled")}}Q.appendChild(je),Le++}Se.appendChild(Q)}s.options.time?Oe.style.display="":Oe.style.display="none",re()},s.getMonths=function(){s.options.mode="months";var Y=s.options.months,J=s.options.value,N=new Date,B=parseInt(N.getFullYear()),Z=parseInt(N.getMonth())+1,he=s.date&&l.isNumeric(s.date[0])?s.date[0]:B,se=s.date&&l.isNumeric(s.date[1])?s.date[1]:Z;ge.innerHTML=s.date[0],ue.innerHTML=Y[se-1];var K=document.createElement("table");K.setAttribute("width","100%");for(var Ee=null,Ie=0;Ie<12;Ie++){if(!(Ie%4)){var Ee=document.createElement("tr");Ee.setAttribute("align","center"),K.appendChild(Ee)}var Q=document.createElement("td");if(Q.classList.add("jcalendar-set-month"),Q.setAttribute("data-value",Ie+1),Q.innerText=Y[Ie],s.options.validRange){var ce=he+"-"+l.two(Ie+1);if(!s.options.validRange[0]||ce>=s.options.validRange[0].substr(0,7))var je=!0;else var je=!1;if(!s.options.validRange[1]||ce<=s.options.validRange[1].substr(0,7))var Le=!0;else var Le=!1;je&&Le||Q.classList.add("jcalendar-disabled")}Ie+1==se&&Q.classList.add("jcalendar-selected"),B==he&&Ie+1==Z&&(Q.style.fontWeight="bold"),Ee.appendChild(Q)}Se.innerHTML='<tr><td colspan="7"></td></tr>',Se.children[0].children[0].appendChild(K),re()},s.getYears=function(){s.options.mode="years";for(var Y=new Date,J=Y.getFullYear(),N=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(Y.getFullYear()),B=[],Z=0;Z<25;Z++)B[Z]=parseInt(s.date[0])+(Z-12);var he=document.createElement("table");he.setAttribute("width","100%");for(var Z=0;Z<25;Z++){if(!(Z%5)){var se=document.createElement("tr");se.setAttribute("align","center"),he.appendChild(se)}var K=document.createElement("td");K.classList.add("jcalendar-set-year"),K.innerText=B[Z],N==B[Z]&&K.classList.add("jcalendar-selected"),J==B[Z]&&(K.style.fontWeight="bold"),se.appendChild(K)}Se.innerHTML='<tr><td colspan="7"></td></tr>',Se.firstChild.firstChild.appendChild(he),re()},s.setLabel=function(Y,J){return M.getDateString(Y,J)},s.fromFormatted=function(Y,J){return M.extractDateFromString(Y,J)};var H=function(Y){var J=l.findElement(Y.target,"jcalendar-container");if(J){var N=Y.target.className;if(N=="jcalendar-prev")s.prev();else if(N=="jcalendar-next")s.next();else if(N=="jcalendar-month")s.getMonths();else if(N=="jcalendar-year")s.getYears();else if(N=="jcalendar-set-year")s.date[0]=Y.target.innerText,s.options.type=="year-month-picker"?s.getMonths():s.getDays();else if(Y.target.classList.contains("jcalendar-set-month")){var B=parseInt(Y.target.getAttribute("data-value"));s.options.type=="year-month-picker"?s.update(Y.target,B):(s.date[1]=B,s.getDays())}else N=="jcalendar-confirm"||N=="jcalendar-update"||N=="jcalendar-close"?s.close(null,!0):N=="jcalendar-backdrop"?s.close(!1,!1):N=="jcalendar-reset"?s.reset():Y.target.classList.contains("jcalendar-set-day")&&Y.target.innerText&&s.update(Y.target)}else s.close(!1,!1)},ne=function(Y){if(Y.target.value&&Y.target.value.length>3){var J=M.extractDateFromString(Y.target.value,s.options.format);J&&s.setValue(J)}},re=function(){var Y=z.querySelector(".jcalendar-selected");Y&&Y.classList.contains("jcalendar-disabled")?(Ye.setAttribute("disabled","disabled"),ye.setAttribute("disabled","disabled"),de.setAttribute("disabled","disabled")):(Ye.removeAttribute("disabled"),ye.removeAttribute("disabled"),de.removeAttribute("disabled")),typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())},z=null,R=null,V=null,G=null,le=null,ge=null,ue=null,we=null,Se=null,Te=null,Oe=null,Xe=null,Ye=null,ye=null,de=null,Ce=function(){D.tagName=="INPUT"&&D.value&&(p.value=D.value),R=document.createElement("div"),R.className="jcalendar-reset",V=document.createElement("div"),V.className="jcalendar-confirm",Te=document.createElement("div"),Te.className="jcalendar-controls",Te.style.borderBottom="1px solid #ddd",Te.appendChild(R),Te.appendChild(V),G=document.createElement("div"),G.className="jcalendar-container",le=document.createElement("div"),le.className="jcalendar-content",G.appendChild(le),D.tagName=="DIV"?(z=D,z.classList.add("jcalendar-inline")):(le.appendChild(Te),z=document.createElement("div"),z.className="jcalendar"),z.classList.add("jcalendar-container"),z.appendChild(G);var Y=document.createElement("div");Y.className="jcalendar-table",le.appendChild(Y);var J=document.createElement("td");J.setAttribute("colspan","2"),J.className="jcalendar-prev",ge=document.createElement("span"),ge.className="jcalendar-year",ue=document.createElement("span"),ue.className="jcalendar-month";var N=document.createElement("td");N.className="jcalendar-header",N.setAttribute("colspan","3"),N.appendChild(ue),N.appendChild(ge);var B=document.createElement("td");B.setAttribute("colspan","2"),B.className="jcalendar-next";var Z=document.createElement("thead"),he=document.createElement("tr");he.appendChild(J),he.appendChild(N),he.appendChild(B),Z.appendChild(he),we=document.createElement("table"),Se=document.createElement("tbody"),we.setAttribute("cellpadding","0"),we.setAttribute("cellspacing","0"),we.appendChild(Z),we.appendChild(Se),Y.appendChild(we),ye=document.createElement("select"),ye.className="jcalendar-select",ye.onchange=function(){s.date[3]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var se=0;se<24;se++){var K=document.createElement("option");K.value=se,K.innerHTML=l.two(se),ye.appendChild(K)}de=document.createElement("select"),de.className="jcalendar-select",de.onchange=function(){s.date[4]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var se=0;se<60;se++){var K=document.createElement("option");K.value=se,K.innerHTML=l.two(se),de.appendChild(K)}var Ee=document.createElement("div");Ee.className="jcalendar-controls",Oe=document.createElement("div"),Oe.className="jcalendar-time",Oe.style.maxWidth="140px",Oe.appendChild(ye),Oe.appendChild(de),Ye=document.createElement("button"),Ye.setAttribute("type","button"),Ye.className="jcalendar-update",Xe=document.createElement("div"),Xe.style.flexGrow="10",Xe.appendChild(Ye),Ee.appendChild(Oe),D.tagName=="INPUT"&&Ee.appendChild(Xe),le.appendChild(Ee);var Ie=document.createElement("div");Ie.className="jcalendar-backdrop",z.appendChild(Ie),D.addEventListener("keyup",ne),z.addEventListener("swipeleft",function(Q){L.slideLeft(we,0,function(){s.next(),L.slideRight(we,1)}),Q.preventDefault(),Q.stopPropagation()}),z.addEventListener("swiperight",function(Q){L.slideRight(we,0,function(){s.prev(),L.slideLeft(we,1)}),Q.preventDefault(),Q.stopPropagation()}),"ontouchend"in document.documentElement?(z.addEventListener("touchend",H),D.addEventListener("touchend",s.open)):(z.addEventListener("mouseup",H),D.addEventListener("mouseup",s.open)),M.hasEvents||(M.hasEvents=!0,document.addEventListener("keydown",M.keydown)),s.setOptions(p),D.tagName=="INPUT"?(D.parentNode.insertBefore(z,D.nextSibling),D.setAttribute("autocomplete","off"),D.classList.add("jcalendar-input"),D.value=s.setLabel(s.getValue(),s.options)):(s.getDays(),s.options.time&&(ye.value=s.date[3],de.value=s.date[4])),s.options.opened==!0&&s.open(),s.options.controls==!1&&G.classList.add("jcalendar-hide-controls"),D.change=s.setValue,D.val=function(Q){if(Q===void 0)return s.getValue();s.setValue(Q)},D.calendar=z.calendar=s};return Ce(),s});return M.keydown=function(D){var p=null;(p=M.current)&&(D.which==13?p.close(!1,!0):D.which==27&&p.close(!1,!1))},M.prettify=function(D,p){if(!p)var p={justNow:"Just now",xMinutesAgo:"{0}m ago",xHoursAgo:"{0}h ago",xDaysAgo:"{0}d ago",xWeeksAgo:"{0}w ago",xMonthsAgo:"{0} mon ago",xYearsAgo:"{0}y ago"};D.indexOf("GMT")===-1&&D.indexOf("Z")===-1&&(D+=" GMT");var s=new Date,H=new Date(D),ne=parseInt((s-H)/1e3/60);if(String.prototype.format=function(z){return this.replace("{0}",z)},ne==0)var re=p.justNow;else if(ne<90)var re=p.xMinutesAgo.format(ne);else if(ne<1440)var re=p.xHoursAgo.format(Math.round(ne/60));else if(ne<20160)var re=p.xDaysAgo.format(Math.round(ne/1440));else if(ne<43200)var re=p.xWeeksAgo.format(Math.round(ne/10080));else if(ne<1036800)var re=p.xMonthsAgo.format(Math.round(ne/43200));else var re=p.xYearsAgo.format(Math.round(ne/525600));return re},M.prettifyAll=function(){for(var D=document.querySelectorAll(".prettydate"),p=0;p<D.length;p++)D[p].getAttribute("data-date")?D[p].innerHTML=M.prettify(D[p].getAttribute("data-date")):D[p].innerHTML&&(D[p].setAttribute("title",D[p].innerHTML),D[p].setAttribute("data-date",D[p].innerHTML),D[p].innerHTML=M.prettify(D[p].innerHTML))},M.now=k.now,M.toArray=k.toArray,M.dateToNum=k.dateToNum,M.numToDate=k.numToDate,M.weekdays=k.weekdays,M.months=k.months,M.weekdaysShort=k.weekdaysShort,M.monthsShort=k.monthsShort,M.extractDateFromString=W.extractDateFromString,M.getDateString=W.getDateString,M}var oe=P();function fe(){var M={material:[["#ffebee","#fce4ec","#f3e5f5","#e8eaf6","#e3f2fd","#e0f7fa","#e0f2f1","#e8f5e9","#f1f8e9","#f9fbe7","#fffde7","#fff8e1","#fff3e0","#fbe9e7","#efebe9","#fafafa","#eceff1"],["#ffcdd2","#f8bbd0","#e1bee7","#c5cae9","#bbdefb","#b2ebf2","#b2dfdb","#c8e6c9","#dcedc8","#f0f4c3","#fff9c4","#ffecb3","#ffe0b2","#ffccbc","#d7ccc8","#f5f5f5","#cfd8dc"],["#ef9a9a","#f48fb1","#ce93d8","#9fa8da","#90caf9","#80deea","#80cbc4","#a5d6a7","#c5e1a5","#e6ee9c","#fff59d","#ffe082","#ffcc80","#ffab91","#bcaaa4","#eeeeee","#b0bec5"],["#e57373","#f06292","#ba68c8","#7986cb","#64b5f6","#4dd0e1","#4db6ac","#81c784","#aed581","#dce775","#fff176","#ffd54f","#ffb74d","#ff8a65","#a1887f","#e0e0e0","#90a4ae"],["#ef5350","#ec407a","#ab47bc","#5c6bc0","#42a5f5","#26c6da","#26a69a","#66bb6a","#9ccc65","#d4e157","#ffee58","#ffca28","#ffa726","#ff7043","#8d6e63","#bdbdbd","#78909c"],["#f44336","#e91e63","#9c27b0","#3f51b5","#2196f3","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#9e9e9e","#607d8b"],["#e53935","#d81b60","#8e24aa","#3949ab","#1e88e5","#00acc1","#00897b","#43a047","#7cb342","#c0ca33","#fdd835","#ffb300","#fb8c00","#f4511e","#6d4c41","#757575","#546e7a"],["#d32f2f","#c2185b","#7b1fa2","#303f9f","#1976d2","#0097a7","#00796b","#388e3c","#689f38","#afb42b","#fbc02d","#ffa000","#f57c00","#e64a19","#5d4037","#616161","#455a64"],["#c62828","#ad1457","#6a1b9a","#283593","#1565c0","#00838f","#00695c","#2e7d32","#558b2f","#9e9d24","#f9a825","#ff8f00","#ef6c00","#d84315","#4e342e","#424242","#37474f"],["#b71c1c","#880e4f","#4a148c","#1a237e","#0d47a1","#006064","#004d40","#1b5e20","#33691e","#827717","#f57f17","#ff6f00","#e65100","#bf360c","#3e2723","#212121","#263238"]],fire:[["0b1a6d","840f38","b60718","de030b","ff0c0c","fd491c","fc7521","faa331","fbb535","ffc73a"],["071147","5f0b28","930513","be0309","ef0000","fa3403","fb670b","f9991b","faad1e","ffc123"],["03071e","370617","6a040f","9d0208","d00000","dc2f02","e85d04","f48c06","faa307","ffba08"],["020619","320615","61040d","8c0207","bc0000","c82a02","d05203","db7f06","e19405","efab00"],["020515","2d0513","58040c","7f0206","aa0000","b62602","b94903","c57205","ca8504","d89b00"]],baby:[["eddcd2","fff1e6","fde2e4","fad2e1","c5dedd","dbe7e4","f0efeb","d6e2e9","bcd4e6","99c1de"],["e1c4b3","ffd5b5","fab6ba","f5a8c4","aacecd","bfd5cf","dbd9d0","baceda","9dc0db","7eb1d5"],["daa990","ffb787","f88e95","f282a9","8fc4c3","a3c8be","cec9b3","9dbcce","82acd2","649dcb"],["d69070","ff9c5e","f66770","f05f8f","74bbb9","87bfae","c5b993","83aac3","699bca","4d89c2"],["c97d5d","f58443","eb4d57","e54a7b","66a9a7","78ae9c","b5a67e","7599b1","5c88b7","4978aa"]],chart:[["#C1D37F","#4C5454","#FFD275","#66586F","#D05D5B","#C96480","#95BF8F","#6EA240","#0F0F0E","#EB8258","#95A3B3","#995D81"]]},D=function(p){return M[p]?M[p]:M.material};return D.get=function(p){return M[p]?M[p]:M},D.set=function(p,s){M[p]=s},D}var te=fe();function pe(M,D){var p={};p.options={};var s={data:[],position:null,allowCreate:!1,allowChangePosition:!1,onclick:null,onload:null,onchange:null,oncreate:null,ondelete:null,onbeforecreate:null,onchangeposition:null,animation:!1,hideHeaders:!1,padding:null,palette:null,maxWidth:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];M.classList.add("jtabs");var ne=null,re=null,z=null;let R=function(ue){p.options.animation&&setTimeout(function(){let we=p.headers.children[ue].getBoundingClientRect();p.options.palette==="modern"?(z.style.width=we.width-4+"px",z.style.left=p.headers.children[ue].offsetLeft+2+"px"):(z.style.width=we.width+"px",z.style.left=p.headers.children[ue].offsetLeft+"px"),p.options.position==="bottom"?z.style.top="0px":z.style.bottom="0px"},50)};var V=function(ue){typeof p.headers.scrollTo=="function"?p.headers.scrollTo({left:ue,behavior:"smooth"}):p.headers.scrollLeft=ue,ue<=1?ne.classList.add("disabled"):ne.classList.remove("disabled"),ue>=p.headers.scrollWidth-p.headers.offsetWidth?re.classList.add("disabled"):re.classList.remove("disabled"),p.headers.scrollWidth<=p.headers.offsetWidth?(ne.style.display="none",re.style.display="none"):(ne.style.display="",re.style.display="")};if(p.setBorder=R,p.open=function(ue){let we=Array.from(p.content.children);if(p.content.children[ue]){for(var Se=null,Te=0;Te<p.headers.children.length;Te++)p.headers.children[Te].classList.contains("jtabs-selected")&&(Se=Te),p.headers.children[Te].classList.remove("jtabs-selected"),p.headers.children[Te].removeAttribute("aria-selected"),p.content.children[Te]&&p.content.children[Te].classList.remove("jtabs-selected");if(p.headers.children[ue].classList.add("jtabs-selected"),p.headers.children[ue].setAttribute("aria-selected","true"),p.content.children[ue]&&p.content.children[ue].classList.add("jtabs-selected"),Se!=ue&&typeof p.options.onchange=="function"&&p.content.children[ue]&&p.options.onchange(M,p,ue,p.headers.children[ue],p.content.children[ue]),p.options.hideHeaders==!0&&p.headers.children.length<3&&p.options.allowCreate==!1)p.headers.parentNode.style.display="none";else{p.headers.parentNode.style.display="";var Oe=p.headers.children[ue].offsetLeft,Xe=Oe+p.headers.children[ue].offsetWidth,Ye=p.headers.scrollLeft,ye=Ye+p.headers.offsetWidth;Ye<=Oe&&ye>=Xe||V(Oe-1),R(ue)}}},p.selectIndex=function(ue){var we=Array.prototype.indexOf.call(p.headers.children,ue);return we>=0&&p.open(we),we},p.rename=function(ue,we){we||(we=prompt("New title",p.headers.children[ue].innerText)),p.headers.children[ue].innerText=we,R(p.getActive())},p.create=function(ue,we){if(typeof p.options.onbeforecreate=="function"){var Se=p.options.onbeforecreate(M,ue);if(Se===!1)return!1;ue=Se}var Te=p.appendElement(ue);return typeof p.options.oncreate=="function"&&p.options.oncreate(M,Te),R(p.getActive()),Te},p.remove=function(ue){return p.deleteElement(ue)},p.nextNumber=function(){for(var ue=0,we=0;we<p.headers.children.length;we++){var Se=p.headers.children[we].innerText.match(/[0-9].*/);Se>ue&&(ue=parseInt(Se))}return ue?ue++:ue=1,ue},p.deleteElement=function(ue){let we=p.getActive();if(p.headers.children[ue])p.headers.removeChild(p.headers.children[ue]),p.content.removeChild(p.content.children[ue]);else return!1;if(we===ue)p.open(0);else{let Se=p.getActive()||0;R(Se)}typeof p.options.ondelete=="function"&&p.options.ondelete(M,ue)},p.appendElement=function(ue,we,Se,Te){if(!ue)var ue=prompt("Title?","");if(ue){let Ye=l.guid(),ye=l.guid();var Oe=document.createElement("div");Oe.setAttribute("id",ye),Oe.setAttribute("role","tabpanel"),Oe.setAttribute("aria-labelledby",Ye);var Xe=document.createElement("div");if(Xe.setAttribute("id",Ye),Xe.setAttribute("role","tab"),Xe.setAttribute("aria-controls",ye),Xe.textContent=ue,Xe.content=Oe,typeof Te>"u")p.content.appendChild(Oe),p.headers.insertBefore(Xe,p.headers.lastChild);else{let de=p.content.children[Te];de?p.content.insertBefore(Oe,de):p.content.appendChild(Oe),de=p.headers.children[Te]||p.headers.lastChild,p.headers.insertBefore(Xe,de)}return p.options.allowChangePosition&&Xe.setAttribute("draggable","true"),Se!==!1&&p.selectIndex(Xe),typeof we=="function"&&we(Oe,Xe),Oe}},p.getActive=function(){for(var ue=0;ue<p.headers.children.length;ue++)if(p.headers.children[ue].classList.contains("jtabs-selected"))return ue;return!1},p.updateContent=function(ue,we){if(typeof we!="string")var Se=we;else{var Se=document.createElement("div");Se.innerHTML=we}p.content.children[ue].classList.contains("jtabs-selected")&&we.classList.add("jtabs-selected"),p.content.replaceChild(we,p.content.children[ue]),R()},p.updatePosition=function(ue,we,Se,Te){if(ue>we?p.content.insertBefore(p.content.children[ue],p.content.children[we]):p.content.insertBefore(p.content.children[ue],p.content.children[we].nextSibling),Te!==!1)p.open(we);else{let Oe=p.getActive();we<Oe&&p.setBorder(Oe)}!Se&&typeof p.options.onchangeposition=="function"&&p.options.onchangeposition(p.headers,ue,we)},p.move=function(ue,we,Se,Te){ue>we?p.headers.insertBefore(p.headers.children[ue],p.headers.children[we]):p.headers.insertBefore(p.headers.children[ue],p.headers.children[we].nextSibling),p.updatePosition(ue,we,Se,Te)},p.setBorder=R,p.init=function(){M.textContent="",p.headers=document.createElement("div"),p.content=document.createElement("div"),p.headers.classList.add("jtabs-headers"),p.headers.setAttribute("role","tablist"),p.content.classList.add("jtabs-content"),p.content.setAttribute("role","region"),p.content.setAttribute("aria-label","Tab Panels"),p.options.palette?M.classList.add("jtabs-modern"):M.classList.remove("jtabs-modern"),p.options.padding&&(p.content.style.padding=parseInt(p.options.padding)+"px");var ue=document.createElement("div");ue.className="jtabs-headers-container",ue.appendChild(p.headers),p.options.maxWidth&&(ue.style.maxWidth=parseInt(p.options.maxWidth)+"px");var we=document.createElement("div");if(we.className="jtabs-controls",we.setAttribute("draggable","false"),ue.appendChild(we),p.options.position=="bottom"?(M.appendChild(p.content),M.appendChild(ue)):(M.appendChild(ue),M.appendChild(p.content)),p.options.allowCreate==!0){var Se=document.createElement("div");Se.className="jtabs-add",Se.onclick=function(){p.create()},we.appendChild(Se)}ne=document.createElement("div"),ne.className="jtabs-prev",ne.onclick=function(){V(p.headers.scrollLeft-p.headers.offsetWidth)},we.appendChild(ne),re=document.createElement("div"),re.className="jtabs-next",re.onclick=function(){V(p.headers.scrollLeft+p.headers.offsetWidth)},we.appendChild(re);for(var Te=0;Te<p.options.data.length;Te++){if(p.options.data[Te].titleElement)var Oe=p.options.data[Te].titleElement;else var Oe=document.createElement("div");if(p.options.data[Te].icon){var Xe=document.createElement("div"),Ye=document.createElement("i");Ye.classList.add("material-icons"),Ye.textContent=p.options.data[Te].icon,Xe.appendChild(Ye),Oe.appendChild(Xe)}if(p.options.data[Te].title){var ye=document.createTextNode(p.options.data[Te].title);Oe.appendChild(ye)}if(p.options.data[Te].width&&(Oe.style.width=p.options.data[Te].width),p.options.data[Te].contentElement)var de=p.options.data[Te].contentElement;else{var de=document.createElement("div");de.innerHTML=p.options.data[Te].content}p.headers.appendChild(Oe),p.content.appendChild(de)}z=document.createElement("div"),z.className="jtabs-border",p.headers.appendChild(z),p.options.animation&&M.classList.add("jtabs-animation"),p.headers.addEventListener("click",function(Ce){if(Ce.target.parentNode.classList.contains("jtabs-headers"))var Y=Ce.target;else if(Ce.target.tagName=="I")var Y=Ce.target.parentNode.parentNode;else var Y=Ce.target.parentNode;var J=p.selectIndex(Y);typeof p.options.onclick=="function"&&p.options.onclick(M,p,J,p.headers.children[J],p.content.children[J])}),p.headers.addEventListener("contextmenu",function(Ce){p.selectIndex(Ce.target)}),p.headers.children.length&&p.open(0),V(0),p.options.allowChangePosition==!0&&u(p.headers,{direction:1,ondrop:function(Ce,Y,J){p.updatePosition(Y,J)}}),typeof p.options.onload=="function"&&p.options.onload(M,p)},M.children[0]&&M.children[0].children.length)for(var G=0;G<M.children[0].children.length;G++){var le=p.options.data&&p.options.data[G]?p.options.data[G]:{};M.children[1]&&M.children[1].children[G]?(le.titleElement=M.children[0].children[G],le.contentElement=M.children[1].children[G]):le.contentElement=M.children[0].children[G],p.options.data[G]=le}var ge=!1;if(p.options.data)for(var G=0;G<p.options.data.length;G++)p.options.data[G].url&&(w({url:p.options.data[G].url,type:"GET",dataType:"text/html",index:G,success:function(we){p.options.data[this.index].content=we},complete:function(){p.init()}}),ge=!0);return ge||p.init(),M.tabs=p,p}function ie(M,D){if(M.color)return M.color.setOptions(D,!0);var p={type:"color"};p.options={};var s=null,H=null,ne=null,re=null,z=null,R=null,V=null;p.setOptions=function(B,Z){var he={placeholder:"",value:null,onopen:null,onclose:null,onchange:null,closeOnChange:!0,palette:null,position:null,doneLabel:"Done",resetLabel:"Reset",fullscreen:!1,opened:!1};B||(B={}),B&&!B.palette&&(B.palette=te());for(var se in he)B&&B.hasOwnProperty(se)?p.options[se]=B[se]:(typeof p.options[se]>"u"||Z===!0)&&(p.options[se]=he[se]);return re&&(re.innerHTML=p.options.resetLabel),z&&(z.innerHTML=p.options.doneLabel),p.options.palette&&V&&V.updateContent(0,Se()),typeof p.options.value=="string"&&(M.value=p.options.value,M.tagName==="INPUT"&&(M.style.color=M.value,M.style.backgroundColor=M.value)),p.options.placeholder?M.setAttribute("placeholder",p.options.placeholder):M.getAttribute("placeholder")&&M.removeAttribute("placeholder"),p},p.select=function(B){var Z=s.querySelector(".jcolor-selected");Z&&Z.classList.remove("jcolor-selected"),p.values[B]&&p.values[B].classList.add("jcolor-selected"),p.options.value=B},p.open=function(){if(!s.classList.contains("jcolor-focus")){A(p,!0),s.classList.add("jcolor-focus"),p.options.value&&p.select(p.options.value),ne.style.marginTop="",ne.style.marginLeft="";var B=ne.getBoundingClientRect(),Z=l.getWindowWidth(),he=l.getWindowHeight();if(Z<800||p.options.fullscreen==!0?(ne.classList.add("jcolor-fullscreen"),L.slideBottom(ne,1),H.style.display="block"):(ne.classList.contains("jcolor-fullscreen")&&(ne.classList.remove("jcolor-fullscreen"),H.style.display=""),p.options.position?ne.style.position="fixed":ne.style.position="",B.left+B.width>Z&&(ne.style.marginLeft=-1*(B.left+B.width-(Z-20))+"px"),B.top+B.height>he&&(ne.style.marginTop=-1*(B.top+B.height-(he-20))+"px")),typeof p.options.onopen=="function"&&p.options.onopen(M,p),V.setBorder(V.getActive()),p.options.value){var se=we(p.options.value);Ce.forEach(function(K,Ee){K.value=se[Ee],K.dispatchEvent(new Event("input"))})}}},p.close=function(B){return s.classList.contains("jcolor-focus")&&(s.classList.remove("jcolor-focus"),H.style.display="",!B&&typeof p.options.onclose=="function"&&p.options.onclose(M,p),A(p,!1)),p.options.value},p.setValue=function(B){B||(B=""),B!=p.options.value&&(p.options.value=B,de=B,p.select(B),typeof p.options.onchange=="function"&&p.options.onchange(M,B,p),M.value!=p.options.value&&(M.value=p.options.value,M.tagName==="INPUT"&&(M.style.color=M.value,M.style.backgroundColor=M.value),typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value})),p.options.closeOnChange==!0&&p.close())},p.getValue=function(){return p.options.value};var G=!1,le=function(B){var Z=B.toString(16);return Z.length===1?"0"+Z:Z},ge=function(B,Z,he){return"#"+le(B)+le(Z)+le(he)},ue=function(B){return parseInt("0x"+B)},we=function(B){return[ue(B.substr(1,2)),ue(B.substr(3,2)),ue(B.substr(5,2))]},Se=function(){var B=document.createElement("div");B.className="jcolor-grid",p.values=[];var Z=document.createElement("table");Z.setAttribute("cellpadding","7"),Z.setAttribute("cellspacing","0");for(var he=0;he<p.options.palette.length;he++){for(var se=document.createElement("tr"),K=0;K<p.options.palette[he].length;K++){var Ee=document.createElement("td"),Ie=p.options.palette[he][K];Ie.length<7&&Ie.substr(0,1)!=="#"&&(Ie="#"+Ie),Ee.style.backgroundColor=Ie,Ee.setAttribute("data-value",Ie),Ee.innerHTML="",se.appendChild(Ee),p.options.value==Ie&&Ee.classList.add("jcolor-selected"),p.values[Ie]=Ee}Z.appendChild(se)}return B.appendChild(Z),B},Te=document.createElement("canvas");Te.width=200,Te.height=160;var Oe=Te.getContext("2d"),Xe=function(){var B=R.firstChild.getBoundingClientRect();Te.width=B.width-14,Ye()},Ye=function(){var B=Oe.createLinearGradient(0,0,Te.width,0);B.addColorStop(0,"rgb(255,0,0)"),B.addColorStop(.15,"rgb(255,0,255)"),B.addColorStop(.33,"rgb(0,0,255)"),B.addColorStop(.49,"rgb(0,255,255)"),B.addColorStop(.67,"rgb(0,255,0)"),B.addColorStop(.84,"rgb(255,255,0)"),B.addColorStop(1,"rgb(255,0,0)"),Oe.fillStyle=B,Oe.fillRect(0,0,Te.width,Te.height),B=Oe.createLinearGradient(0,0,0,Te.height),B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.5,"rgba(255,255,255,0)"),B.addColorStop(.5,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(0,0,0,1)"),Oe.fillStyle=B,Oe.fillRect(0,0,Te.width,Te.height)},ye=function(){var B=document.createElement("div");B.className="jcolor-hsl";var Z=document.createElement("div");Z.className="jcolor-point";var he=document.createElement("div");he.appendChild(Te),he.appendChild(Z),B.appendChild(he);var se=function(K,Ee,Ie){if(K===1){var Q=B.getBoundingClientRect(),ce=Ee-Q.left,je=Ie-Q.top;ce<0&&(ce=0),je<0&&(je=0),ce>Q.width&&(ce=Q.width),je>Q.height&&(je=Q.height),Z.style.left=ce+"px",Z.style.top=je+"px";var Le=Oe.getImageData(ce,je,1,1).data;de=ge(Le[0],Le[1],Le[2])}};return B.addEventListener("mousedown",function(K){se(K.buttons,K.clientX,K.clientY)}),B.addEventListener("mousemove",function(K){se(K.buttons,K.clientX,K.clientY)}),B.addEventListener("touchmove",function(K){se(1,K.changedTouches[0].clientX,K.changedTouches[0].clientY)}),B},de="",Ce=[],Y=function(){if(de!=="")for(var B=0;B<Ce.length;B++){var Z=we(de);Z[B]=0;var he="linear-gradient(90deg, rgb(";he+=Z.join(", "),he+="), rgb(",Z[B]=255,he+=Z.join(", "),he+="))",Ce[B].style.backgroundImage=he}},J=function(){var B=document.createElement("div");B.className="jcolor-sliders";var Z=document.createElement("div"),he=function(Ie){var Q=document.createElement("div");Q.className="jcolor-sliders-input-container";var ce=document.createElement("label");ce.innerText=Ie;var je=document.createElement("div");je.className="jcolor-sliders-input-subcontainer";var Le=document.createElement("input");Le.type="range",Le.min=0,Le.max=255,Le.value=0,Le.setAttribute("aria-label","Color value"),Le.setAttribute("aria-valuemin","0"),Le.setAttribute("aria-valuemax","255"),Le.setAttribute("aria-valuenow","0"),Q.appendChild(ce),je.appendChild(Le);var Je=document.createElement("div");return Je.innerText=Le.value,Le.addEventListener("input",function(){Je.innerText=Le.value}),je.appendChild(Je),Q.appendChild(je),Z.appendChild(Q),Le};Ce=[he("Red"),he("Green"),he("Blue")],B.appendChild(Z);var se=document.createElement("div");se.className="jcolor-sliders-final-color";var K=document.createElement("div");K.style.visibility="hidden",K.innerText="a",se.appendChild(K);var Ee=function(){var Ie=ge(parseInt(Ce[0].value),parseInt(Ce[1].value),parseInt(Ce[2].value));K.innerText=Ie,K.style.color=Ie,K.style.removeProperty("visibility"),de=Ie};return Ce.forEach(function(Ie){Ie.addEventListener("input",function(){Ee(),Y()})}),B.appendChild(se),B},N=function(){p.setOptions(D),M.tagName=="INPUT"&&(M.classList.add("jcolor-input"),M.readOnly=!0),s=document.createElement("div"),s.className="jcolor",H=document.createElement("div"),H.className="jcolor-backdrop",s.appendChild(H),ne=document.createElement("div"),ne.className="jcolor-content";var B=document.createElement("div");B.className="jcolor-controls",ne.appendChild(B),re=document.createElement("div"),re.className="jcolor-reset",re.innerHTML=p.options.resetLabel,B.appendChild(re),z=document.createElement("div"),z.className="jcolor-close",z.innerHTML=p.options.doneLabel,B.appendChild(z),R=document.createElement("div"),ne.appendChild(R),V=pe(R,{animation:!0,data:[{title:"Grid",contentElement:Se()},{title:"Spectrum",contentElement:ye()},{title:"Sliders",contentElement:J()}],onchange:function(Z,he,se){if(se===1)Xe();else{var K=de!==""?de:p.getValue();if(se===2&&K){var Ee=we(K);Ce.forEach(function(Ie,Q){Ie.value=Ee[Q],Ie.dispatchEvent(new Event("input"))})}}},palette:"modern"}),s.appendChild(ne),M.tagName=="INPUT"?M.parentNode.insertBefore(s,M.nextSibling):M.appendChild(s),s.addEventListener("click",function(Z){if(Z.target.tagName=="TD"){var he=Z.target.getAttribute("data-value");he&&p.setValue(he)}else Z.target.classList.contains("jcolor-reset")?(p.setValue(""),p.close()):Z.target.classList.contains("jcolor-close")?(V.getActive()>0&&p.setValue(de),p.close()):Z.target.classList.contains("jcolor-backdrop")?p.close():p.open()}),M.addEventListener("mouseup",function(Z){p.open()}),window.addEventListener("resize",function(){s.classList.contains("jcolor-focus")&&V.getActive()==1&&Xe()}),p.options.opened==!0&&p.open(),M.change=p.setValue,M.val=function(Z){if(Z===void 0)return p.getValue();p.setValue(Z)},M.color=p,s.color=p};return p.toHex=function(B){var Z=function(he){return("0"+parseInt(he).toString(16)).slice(-2)};if(B)return/^#[0-9A-F]{6}$/i.test(B)?B:(B=B.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/),B&&B.length?"#"+Z(B[1])+Z(B[2])+Z(B[3]):"")},N(),p}function ee(){var M=function(D,p){var s={type:"contextmenu"};s.options={};var H={items:null,onclick:null};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];D.classList.add("jcontextmenu"),s.open=function(R,V){if(V&&(s.options.items=V,s.create(V)),M.current&&M.current.close(),A(s,!0),D.classList.add("jcontextmenu-focus"),M.current=s,s.options.items&&s.options.items.length>0||D.children.length){if(R.target)if(R.changedTouches&&R.changedTouches[0])G=R.changedTouches[0].clientX,le=R.changedTouches[0].clientY;else var G=R.clientX,le=R.clientY;else var G=R.x,le=R.y;var ge=D.getBoundingClientRect();if(window.innerHeight<le+ge.height){var ue=le-ge.height;ue<0&&(ue=0),D.style.top=ue+"px"}else D.style.top=le+"px";window.innerWidth<G+ge.width?G-ge.width>0?D.style.left=G-ge.width+"px":D.style.left="10px":D.style.left=G+"px"}},s.isOpened=function(){return!!D.classList.contains("jcontextmenu-focus")},s.close=function(){D.classList.contains("jcontextmenu-focus")&&D.classList.remove("jcontextmenu-focus"),A(s,!1)},s.create=function(R){D.innerHTML="";var V=re();D.appendChild(V);for(var G=0;G<R.length;G++){var le=z(R[G]);D.appendChild(le)}};function re(){var R=document.createElement("div");R.classList.add("header"),R.addEventListener("click",function(le){le.preventDefault(),le.stopPropagation()});var V=document.createElement("a");V.classList.add("title"),V.innerHTML=o.translate("Menu"),R.appendChild(V);var G=document.createElement("a");return G.classList.add("close"),G.innerHTML=o.translate("close"),G.addEventListener("click",function(le){s.close()}),R.appendChild(G),R}function z(R){if(R.type&&(R.type=="line"||R.type=="divisor"))var V=document.createElement("hr");else{var V=document.createElement("div"),G=document.createElement("a");if(G.innerHTML=R.title,R.tooltip&&V.setAttribute("title",R.tooltip),R.icon&&V.setAttribute("data-icon",R.icon),R.id&&(V.id=R.id),R.disabled)V.className="jcontextmenu-disabled";else if(R.onclick){let Xe=R.onclick;V.addEventListener("mousedown",function(Ye){Ye.preventDefault()}),V.addEventListener("mouseup",function(Ye){Xe(this,Ye)})}if(V.appendChild(G),R.submenu){var le=document.createElement("span");le.innerHTML="&#9658;",V.appendChild(le),V.classList.add("jcontexthassubmenu");var ge=document.createElement("div");ge.classList.add("jcontextmenu"),ge.setAttribute("tabindex","900");for(var ue=R.submenu,we=0;we<ue.length;we++){var Se=z(ue[we]);ge.appendChild(Se)}V.appendChild(ge),V.addEventListener("mouseenter",function(){ge.style.left="",ge.style.right="",ge.style.minWidth=V.offsetWidth+"px",ge.style.display="block",ge.style.opacity="0",ge.style.pointerEvents="none";var Xe=V.getBoundingClientRect(),Ye=ge.getBoundingClientRect(),ye=window.innerWidth||document.documentElement.clientWidth,de=Xe.right+Ye.width,Ce=Xe.left-Ye.width;de>ye&&Ce>=0?(ge.style.left="auto",ge.style.right="99%"):de>ye&&Ce<0?(ge.style.left="32px",ge.style.right="auto",ge.style.top="100%"):(ge.style.left="99%",ge.style.right="auto"),ge.style.opacity="",ge.style.pointerEvents="",ge.style.display=""}),V.addEventListener("mouseleave",function(){ge.style.left="",ge.style.right="",ge.style.minWidth=""})}else if(R.shortcut){var Te=document.createElement("span");Te.innerHTML=R.shortcut,V.appendChild(Te)}}return V}return typeof s.options.onclick=="function"&&D.addEventListener("click",function(R){s.options.onclick(s,R)}),s.options.items&&s.create(s.options.items),window.addEventListener("mousewheel",function(){s.close()}),D.contextmenu=s,s};return M}var q=ee();function me(){var M=(function(D,p){if(D.dropdown)return D.dropdown.setOptions(p,!0);var s={type:"dropdown"};s.options={};var H=function(Y,J){Y&&Y.length&&(s.options.sortResults!==!1&&(typeof s.options.sortResults=="function"?Y.sort(s.options.sortResults):Y.sort(ne)),s.setData(Y)),typeof s.options.onload=="function"&&s.options.onload(D,s,Y,J),J&&z(J),J==null&&(s.options.value=""),D.value=s.options.value,s.options.opened==!0&&s.open()},ne=function(Y,J){var N,B;return typeof Y=="string"?N=Y:Y.text?N=Y.text:Y.name&&(N=Y.name),typeof J=="string"?B=J:J.text?B=J.text:J.name&&(B=J.name),typeof N=="string"||typeof B=="string"?(typeof N!="string"&&(N=""+N),typeof B!="string"&&(B=""+B),N.localeCompare(B)):N-B},re=function(){s.value={};for(var Y=0;Y<s.items.length;Y++)s.items[Y].selected==!0&&(s.items[Y].element&&s.items[Y].element.classList.remove("jdropdown-selected"),s.items[Y].selected=null);s.options.value="",D.value=""},z=function(Y){if(re(),Y!==null)if(!Y)typeof s.value[""]<"u"&&(s.value[""]="");else{Array.isArray(Y)||(Y=(""+Y).split(";"));for(var J=0;J<Y.length;J++)s.value[Y[J]]=""}for(var J=0;J<s.items.length;J++)typeof s.value[R(J)]<"u"&&(s.items[J].element&&s.items[J].element.classList.add("jdropdown-selected"),s.items[J].selected=!0,s.value[R(J)]=V(J));s.options.value=Object.keys(s.value).join(";"),s.header.value=s.getText()},R=function(Y,J){if(s.options.format)var N="id";else var N="value";return s.items[Y]?J!==void 0?s.items[Y].data[N]=J:s.items[Y].data[N]:""},V=function(Y,J){if(s.options.format)var N="name";else var N="text";return s.items[Y]?J!==void 0?s.items[Y].data[N]=J:s.items[Y].data[N]:""},G=function(){return Object.keys(s.value)},le=function(){for(var Y=[],J=Object.keys(s.value),N=0;N<J.length;N++)Y.push(s.value[J[N]]);return Y};s.setOptions=function(Y,J){Y||(Y={});var N={url:null,data:[],format:0,multiple:!1,autocomplete:!1,remoteSearch:!1,lazyLoading:!1,type:null,width:null,maxWidth:null,opened:!1,value:null,placeholder:"",newOptions:!1,position:!1,onchange:null,onload:null,onopen:null,onclose:null,onfocus:null,onblur:null,oninsert:null,onbeforeinsert:null,onsearch:null,onbeforesearch:null,sortResults:!1,autofocus:!1,prompt:null,allowEmpty:!0};for(var B in N)Y&&Y.hasOwnProperty(B)?s.options[B]=Y[B]:(typeof s.options[B]>"u"||J===!0)&&(s.options[B]=N[B]);return(s.options.remoteSearch==!0||s.options.type==="searchbar")&&(s.options.autocomplete=!0),s.options.newOptions==!0?s.header.classList.add("jdropdown-add"):s.header.classList.remove("jdropdown-add"),s.options.autocomplete==!0?s.header.removeAttribute("readonly"):s.header.setAttribute("readonly","readonly"),s.options.placeholder?s.header.setAttribute("placeholder",s.options.placeholder):s.header.removeAttribute("placeholder"),D.classList.remove("jdropdown-searchbar"),D.classList.remove("jdropdown-picker"),D.classList.remove("jdropdown-list"),s.options.type=="searchbar"?D.classList.add("jdropdown-searchbar"):s.options.type=="list"?D.classList.add("jdropdown-list"):s.options.type=="picker"?D.classList.add("jdropdown-picker"):l.getWindowWidth()<800?s.options.autocomplete?(D.classList.add("jdropdown-searchbar"),s.options.type="searchbar"):(D.classList.add("jdropdown-picker"),s.options.type="picker"):(s.options.width?(D.style.width=s.options.width,D.style.minWidth=s.options.width):(D.style.removeProperty("width"),D.style.removeProperty("min-width")),D.classList.add("jdropdown-default"),s.options.type="default"),s.options.type=="searchbar"?ge.appendChild(Se):ue.insertBefore(Se,ue.firstChild),s.options.url&&!Y.data?w({url:s.options.url,method:"GET",dataType:"json",success:function(Z){Z&&H(Z,s.options.value)}}):H(s.options.data,s.options.value),s};var ge=null,ue=null,we=null,Se=null,Te=null,Oe=null,Xe=null,Ye=function(){if(p||(p={}),D.tagName=="SELECT"){var Y=M.extractFromDom(D,p);D=Y.el,p=Y.options}!p.placeholder&&D.getAttribute("placeholder")&&(p.placeholder=D.getAttribute("placeholder")),s.value={},s.items=[],s.groups=[],s.search="",s.results=null,D.classList.add("jdropdown"),ge=document.createElement("div"),ge.className="jdropdown-container-header",s.header=document.createElement("input"),s.header.className="jdropdown-header jss_object",s.header.type="text",s.header.setAttribute("autocomplete","off"),s.header.onfocus=function(){typeof s.options.onfocus=="function"&&s.options.onfocus(D)},s.header.onblur=function(){typeof s.options.onblur=="function"&&s.options.onblur(D)},s.header.onkeyup=function(J){s.options.autocomplete==!0&&!Xe?(s.search!=s.header.value.trim()&&(Xe=setTimeout(function(){s.find(s.header.value.trim()),Xe=null},400)),D.classList.contains("jdropdown-focus")||s.open()):s.options.autocomplete||s.next(J.key)},M.hasEvents||(M.hasEvents=!0,document.addEventListener("keydown",M.keydown)),ue=document.createElement("div"),ue.className="jdropdown-container",we=document.createElement("div"),we.className="jdropdown-content",Se=document.createElement("div"),Se.className="jdropdown-close",Se.textContent="Done",Te=document.createElement("div"),Te.className="jdropdown-reset",Te.textContent="x",Te.onclick=function(){s.reset(),s.close()},Oe=document.createElement("div"),Oe.className="jdropdown-backdrop",ge.appendChild(s.header),ue.appendChild(we),D.appendChild(ge),D.appendChild(ue),D.appendChild(Oe),s.setOptions(p),"ontouchsend"in document.documentElement?D.addEventListener("touchsend",M.mouseup):D.addEventListener("mouseup",M.mouseup),s.options.lazyLoading==!0&&g(we,{loadUp:s.loadUp,loadDown:s.loadDown}),we.onwheel=function(J){J.stopPropagation()},D.change=s.setValue,D.val=function(J){if(J===void 0)return s.getValue(!!s.options.multiple);s.setValue(J)},D.dropdown=s};s.getUrl=function(){return s.options.url},s.setUrl=function(Y,J){s.options.url=Y,w({url:s.options.url,method:"GET",dataType:"json",success:function(N){s.setData(N),typeof J=="function"&&J(s)}})},s.setId=function(Y,J){if(s.options.format)var N="id";else var N="value";typeof Y=="object"?Y[N]=J:s.items[Y].data[N]=J};let ye=function(Y,J){if(!Y){let Z=s.options.autocomplete==!0?s.header.value:"";if(Y=prompt(o.translate("Add A New Option"),Z),!Y)return!1}if(J||(J=l.guid()),s.options.format)var N={id:J,name:Y};else var N={value:J,text:Y};if(typeof s.options.onbeforeinsert=="function"){let Z=s.options.onbeforeinsert(s,N);if(Z===!1)return!1;Z&&(N=Z)}s.options.data.push(N);var B=s.createItem(N);return we.appendChild(B.element),typeof s.options.oninsert=="function"&&s.options.oninsert(s,N,B),we.style.display=="none"&&(we.style.display=""),s.results&&s.results.push(B),N};s.add=function(Y,J){return typeof s.options.prompt=="function"?s.options.prompt.call(s,ye):ye(Y,J)},s.createItem=function(Y,J,N){s.options.format?(!Y.id&&Y.value!==void 0&&(Y.id=Y.value),!Y.name&&Y.text!==void 0&&(Y.name=Y.text)):(!Y.value&&Y.id!==void 0&&(Y.value=Y.id),!Y.text&&Y.name!==void 0&&(Y.text=Y.name));var B={};if(B.element=document.createElement("div"),B.element.className="jdropdown-item",B.element.indexValue=s.items.length,B.data=Y,J&&(B.group=J),Y.id&&B.element.setAttribute("id",Y.id),Y.disabled==!0&&B.element.setAttribute("data-disabled",!0),Y.tooltip&&B.element.setAttribute("title",Y.tooltip),Y.image){var Z=document.createElement("img");Z.className="jdropdown-image",Z.src=Y.image,Y.title||Z.classList.add("jdropdown-image-small"),B.element.appendChild(Z)}else if(Y.icon){var he=document.createElement("span");he.className="jdropdown-icon material-icons",he.innerText=Y.icon,Y.title||he.classList.add("jdropdown-icon-small"),Y.color&&(he.style.color=Y.color),B.element.appendChild(he)}else if(Y.color){var se=document.createElement("div");se.className="jdropdown-color",se.style.backgroundColor=Y.color,B.element.appendChild(se)}if(s.options.format)var K=Y.name;else var K=Y.text;var Ee=document.createElement("div");if(Ee.className="jdropdown-description",Ee.textContent=K||"&nbsp;",Y.title){var Ie=document.createElement("div");Ie.className="jdropdown-title",Ie.innerText=Y.title,Ee.appendChild(Ie)}if(s.options.format)var Q=Y.id;else var Q=Y.value;return s.value[Q]&&(B.element.classList.add("jdropdown-selected"),B.selected=!0),s.items.push(B),B.element.appendChild(Ee),B},s.appendData=function(Y){if(Y.length){for(var J=[],N=[],B=0;B<Y.length;B++)Y[B].group?(N[Y[B].group]||(N[Y[B].group]=[]),N[Y[B].group].push(B)):J.push(B);var Z=0,he=Object.keys(N);if(he.length>0)for(var B=0;B<he.length;B++){var se=document.createElement("div");se.className="jdropdown-group";var K=document.createElement("div");K.className="jdropdown-group-name",K.textContent=he[B];var Ee=document.createElement("i");Ee.className="jdropdown-group-arrow jdropdown-group-arrow-down",K.appendChild(Ee);var Ie=document.createElement("div");Ie.className="jdropdown-group-items";for(var Q=0;Q<N[he[B]].length;Q++){var ce=s.createItem(Y[N[he[B]][Q]],se,he[B]);(s.options.lazyLoading==!1||Z<200)&&(Ie.appendChild(ce.element),Z++)}se.appendChild(K),se.appendChild(Ie),s.groups.push(se),Ie.children.length>0&&we.appendChild(se)}if(J.length)for(var B=0;B<J.length;B++){var ce=s.createItem(Y[J[B]]);(s.options.lazyLoading==!1||Z<200)&&(we.appendChild(ce.element),Z++)}}},s.setData=function(Y){if(re(),we.textContent="",s.header.value="",s.items=[],Y&&Y.length){for(var J=0;J<Y.length;J++)typeof Y[J]!="object"&&(s.options.format?Y[J]={id:Y[J],name:Y[J]}:Y[J]={value:Y[J],text:Y[J]});s.appendData(Y),s.options.data=Y}else s.options.data=[];s.close()},s.getData=function(){return s.options.data},s.getPosition=function(Y){for(var J=0;J<s.items.length;J++)if(R(J)==Y)return J;return!1},s.getText=function(Y){var J=le();return Y?J:J.join("; ")},s.getValue=function(Y){var J=G();return Y?J:J.join(";")};var de=function(Y){D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value})),typeof s.options.onchange=="function"&&s.options.onchange(D,s,Y,s.options.value)};s.setValue=function(Y){var J=s.getValue();Array.isArray(Y)&&(Y=Y.join(";")),J!==Y&&(z(Y),de(J))},s.resetSelected=function(){s.setValue(null)},s.selectIndex=function(N,J){var N=parseInt(N);if(s.items&&s.items[N]&&(J===!0||s.items[N].data.disabled!==!0))if(s.setCursor(N,!1),!s.options.multiple)s.items[N].selected?s.options.allowEmpty!==!1&&s.setValue(null):s.setValue(R(N)),s.close();else{var B=s.options.value;s.items[N].selected?(s.items[N].element.classList.remove("jdropdown-selected"),s.items[N].selected=!1,delete s.value[R(N)]):(s.items[N].element.classList.add("jdropdown-selected"),s.items[N].selected=!0,s.value[R(N)]=V(N)),s.options.value=Object.keys(s.value).join(";"),s.options.autocomplete==!1&&(s.header.value=le().join("; ")),de(B)}},s.selectItem=function(Y){s.selectIndex(Y.indexValue)};var Ce=function(Y,J){for(var N=0;N<J.length;N++)if(s.options.format){if(J[N].id==Y)return!0}else if(J[N].value==Y)return!0;return!1};return s.find=function(Y){if(s.search==Y.trim())return!1;if(s.search=Y,s.setCursor(),s.groups.length)for(var J=0;J<s.groups.length;J++)s.groups[J].lastChild.textContent="";if(we.textContent="",s.options.remoteSearch==!0){s.results=null;var N=s.options.url;let Ie={url:N,method:"GET",data:{q:Y},dataType:"json",success:function(Q){s.items=[];var ce=Object.keys(s.value);if(ce.length)for(var je=0;je<ce.length;je++)Ce(ce[je],Q)||(s.options.format?Q.unshift({id:ce[je],name:s.value[ce[je]]}):Q.unshift({value:ce[je],text:s.value[ce[je]]}));s.appendData(Q),Q.length?we.style.display="":we.style.display="none",typeof s.options.onsearch=="function"&&s.options.onsearch(s,Q)}};if(typeof s.options.onbeforesearch=="function"){let Q=s.options.onbeforesearch(s,Ie);if(Q===!1)return;typeof Q=="object"&&(Ie=Q)}w(Ie)}else{Y=new RegExp(Y,"gi");for(var B=[],J=0;J<s.items.length;J++){var Z=V(J),he=s.items[J].data.title||"",se=s.items[J].data.group||"",K=s.items[J].data.synonym||"";K&&(K=K.join(" ")),(Y==null||s.items[J].selected==!0||Z.toString().match(Y)||he.match(Y)||se.match(Y)||K.match(Y))&&B.push(s.items[J])}if(!B.length)we.style.display="none",s.results=null;else{we.style.display="",s.results=B;var Ee=B.length||0;s.options.lazyLoading==!0&&Ee>200&&(Ee=200);for(var J=0;J<Ee;J++)s.results[J].group?(s.results[J].group.parentNode||we.appendChild(s.results[J].group),s.results[J].group.lastChild.appendChild(s.results[J].element)):we.appendChild(s.results[J].element)}}s.options.autofocus==!0&&s.first()},s.open=function(){if(!D.classList.contains("jdropdown-focus")){M.current=s,A(s,!0),D.classList.add("jdropdown-focus"),l.getWindowWidth()<800&&(s.options.type==null||s.options.type=="picker")&&L.slideBottom(ue,1),s.options.autocomplete==!0&&(s.header.value=s.search,s.header.focus());var Y=G();if(Y[0]){var J=s.getPosition(Y[0]);J!==!1&&s.setCursor(J)}if(!s.options.type||s.options.type=="default"){var N=D.getBoundingClientRect(),B=ue.getBoundingClientRect();s.options.position?(ue.style.position="fixed",window.innerHeight<N.bottom+B.height?(ue.style.top="",ue.style.bottom=window.innerHeight-N.top+1+"px"):(ue.style.top=N.bottom+"px",ue.style.bottom=""),ue.style.left=N.left+"px"):window.innerHeight<N.bottom+B.height?(ue.style.top="",ue.style.bottom=N.height+1+"px"):(ue.style.top="",ue.style.bottom=""),ue.style.minWidth=N.width+"px",s.options.maxWidth&&(ue.style.maxWidth=s.options.maxWidth),!s.items.length&&s.options.autocomplete==!0?we.style.display="none":we.style.display=""}}typeof s.options.onopen=="function"&&s.options.onopen(D)},s.close=function(Y){return D.classList.contains("jdropdown-focus")&&(s.header.value=s.getText(),s.setCursor(),!Y&&typeof s.options.onclose=="function"&&s.options.onclose(D),s.header.blur&&s.header.blur(),D.classList.remove("jdropdown-focus"),A(s,!1),M.current=null),s.getValue()},s.setCursor=function(Y,J){if(s.currentIndex!=null&&s.items&&s.items[s.currentIndex]&&s.items[s.currentIndex].element.classList.remove("jdropdown-cursor"),Y==null)s.currentIndex=null;else if(Y=parseInt(Y),s.items[Y].element.parentNode&&(s.items[Y].element.classList.add("jdropdown-cursor"),s.currentIndex=Y,J!==!1&&s.items[s.currentIndex].element)){var N=we.scrollTop,B=s.items[s.currentIndex].element;we.scrollTop=B.offsetTop-B.scrollTop+B.clientTop-95}},s.resetCursor=s.setCursor,s.updateCursor=s.setCursor,s.reset=function(){s.setCursor(),s.setValue(null)},s.first=function(){s.options.lazyLoading===!0&&s.loadFirst();var Y=we.querySelectorAll(".jdropdown-item");if(Y.length){var J=Y[0].indexValue;s.setCursor(J)}},s.last=function(){s.options.lazyLoading===!0&&s.loadLast();var Y=we.querySelectorAll(".jdropdown-item");if(Y.length){var J=Y[Y.length-1].indexValue;s.setCursor(J)}},s.next=function(Y){var J=null;if(Y){if(Y.length==1){var N=s.currentIndex||-1;Y=Y.toLowerCase();var B=null,Z=null,he=we.querySelectorAll(".jdropdown-item");if(he.length){for(var se=0;se<he.length;se++)if(he[se].indexValue>N&&(B=s.items[he[se].indexValue])&&(Z=B.element.innerText[0])&&(Z=Z.toLowerCase(),Y==Z)){J=he[se].indexValue;break}s.setCursor(J)}}}else if(s.currentIndex==null||s.currentIndex==null)s.first();else{var K=s.items[s.currentIndex].element,Ee=K.nextElementSibling;Ee?(Ee.classList.contains("jdropdown-group")&&(Ee=Ee.lastChild.firstChild),J=Ee.indexValue):K.parentNode.classList.contains("jdropdown-group-items")&&((Ee=K.parentNode.parentNode.nextElementSibling)&&(Ee.classList.contains("jdropdown-group")?Ee=Ee.lastChild.firstChild:Ee.classList.contains("jdropdown-item")?J=Ee.indexValue:Ee=null),Ee&&(J=Ee.indexValue)),J!==null&&s.setCursor(J)}},s.prev=function(){var Y=null;if(s.currentIndex===null)s.first();else{var J=s.items[s.currentIndex].element,N=J.previousElementSibling;N?(N.classList.contains("jdropdown-group")&&(N=N.lastChild.lastChild),Y=N.indexValue):J.parentNode.classList.contains("jdropdown-group-items")&&((N=J.parentNode.parentNode.previousElementSibling)&&(N.classList.contains("jdropdown-group")?N=N.lastChild.lastChild:N.classList.contains("jdropdown-item")?Y=N.indexValue:N=null),N&&(Y=N.indexValue))}Y!==null&&s.setCursor(Y)},s.loadFirst=function(){if(s.results)var Y=s.results;else var Y=s.items;var J=Y.length||0;s.options.lazyLoading==!0&&J>200&&(J=200),we.textContent="";for(var N=0;N<J;N++)Y[N].group?(Y[N].group.parentNode||we.appendChild(Y[N].group),Y[N].group.lastChild.appendChild(Y[N].element)):we.appendChild(Y[N].element);we.scrollTop=0},s.loadLast=function(){if(s.results)var Y=s.results;else var Y=s.items;var J=Y.length;if(J>200){J=J-200,we.textContent="";for(var N=J;N<Y.length;N++)Y[N].group?(Y[N].group.parentNode||we.appendChild(Y[N].group),Y[N].group.lastChild.appendChild(Y[N].element)):we.appendChild(Y[N].element);we.scrollTop=we.scrollHeight}},s.loadUp=function(){var Y=!1;if(s.results)var J=s.results;else var J=s.items;var N=we.querySelectorAll(".jdropdown-item"),B=N[0].indexValue;B=s.items[B];var Z=J.indexOf(B)-1;if(Z>0){for(var he=0;Z>0&&J[Z]&&he<200;)J[Z].group?(J[Z].group.parentNode||we.insertBefore(J[Z].group,we.firstChild),J[Z].group.lastChild.insertBefore(J[Z].element,J[Z].group.lastChild.firstChild)):we.insertBefore(J[Z].element,we.firstChild),Z--,he++;Y=!0}return Y},s.loadDown=function(){var Y=!1;if(s.results)var J=s.results;else var J=s.items;var N=we.querySelectorAll(".jdropdown-item"),B=N[N.length-1].indexValue;B=s.items[B];var Z=J.indexOf(B)+1;if(Z<J.length){for(var he=0;Z<J.length&&J[Z]&&he<200;)J[Z].group?(J[Z].group.parentNode||we.appendChild(J[Z].group),J[Z].group.lastChild.appendChild(J[Z].element)):we.appendChild(J[Z].element),Z++,he++;Y=!0}return Y},Ye(),s});return M.keydown=function(D){var p=null;if(p=M.current){if(D.which==13||D.which==9)p.header.value&&p.currentIndex==null&&p.options.newOptions?p.add():(p.currentIndex==null&&p.options.autocomplete==!0&&p.header.value!=""&&p.find(p.header.value),p.selectIndex(p.currentIndex));else if(D.which==38)p.currentIndex==null?p.first():p.currentIndex>0&&p.prev(),D.preventDefault();else if(D.which==40)p.currentIndex==null?p.first():p.currentIndex+1<p.items.length&&p.next(),D.preventDefault();else if(D.which==36)p.first(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==35)p.last(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==27)p.close();else if(D.which==33){if(p.currentIndex==null)p.first();else if(p.currentIndex>0)for(var s=0;s<7;s++)p.prev();D.preventDefault()}else if(D.which==34){if(p.currentIndex==null)p.first();else if(p.currentIndex+1<p.items.length)for(var s=0;s<7;s++)p.next();D.preventDefault()}}},M.mouseup=function(D){var p=l.findElement(D.target,"jdropdown");if(p){var s=p.dropdown;if(D.target.classList.contains("jdropdown-header"))if(p.classList.contains("jdropdown-focus")&&p.classList.contains("jdropdown-default")){var H=p.getBoundingClientRect();if(D.changedTouches&&D.changedTouches[0])var ne=D.changedTouches[0].clientX,re=D.changedTouches[0].clientY;else var ne=D.clientX,re=D.clientY;H.width-(ne-H.left)<30?D.target.classList.contains("jdropdown-add")?s.add():s.close():s.options.autocomplete==!1&&s.close()}else s.open();else if(D.target.classList.contains("jdropdown-group-name")){var z=D.target.nextSibling.children;if(D.target.nextSibling.style.display!="none")for(var R=0;R<z.length;R++)z[R].style.display!="none"&&s.selectItem(z[R])}else D.target.classList.contains("jdropdown-group-arrow")?D.target.classList.contains("jdropdown-group-arrow-down")?(D.target.classList.remove("jdropdown-group-arrow-down"),D.target.classList.add("jdropdown-group-arrow-up"),D.target.parentNode.nextSibling.style.display="none"):(D.target.classList.remove("jdropdown-group-arrow-up"),D.target.classList.add("jdropdown-group-arrow-down"),D.target.parentNode.nextSibling.style.display=""):D.target.classList.contains("jdropdown-item")?s.selectItem(D.target):D.target.classList.contains("jdropdown-image")||D.target.classList.contains("jdropdown-description")?s.selectItem(D.target.parentNode):D.target.classList.contains("jdropdown-title")?s.selectItem(D.target.parentNode.parentNode):(D.target.classList.contains("jdropdown-close")||D.target.classList.contains("jdropdown-backdrop"))&&s.close()}},M.extractFromDom=function(D,p){var s=D;if(p||(p={}),D.getAttribute("multiple")&&(!p||p.multiple==null)&&(p.multiple=!0),D.getAttribute("placeholder")&&(!p||p.placeholder==null)&&(p.placeholder=D.getAttribute("placeholder")),D.getAttribute("data-autocomplete")&&(!p||p.autocomplete==null)&&(p.autocomplete=!0),(!p||p.width==null)&&(p.width=D.offsetWidth),D.value&&(!p||p.value==null)&&(p.value=D.value),!p||p.data==null){p.data=[];for(var H=0;H<D.children.length;H++)if(D.children[H].tagName=="OPTGROUP")for(var ne=0;ne<D.children[H].children.length;ne++)p.data.push({value:D.children[H].children[ne].value,text:D.children[H].children[ne].textContent,group:D.children[H].getAttribute("label")});else p.data.push({value:D.children[H].value,text:D.children[H].textContent})}(!p||p.onchange==null)&&(p.onchange=function(z,R,V,G){p.multiple==!0?obj.items[R].classList.contains("jdropdown-selected")?s.options[R].setAttribute("selected","selected"):s.options[R].removeAttribute("selected"):s.value=G});var re=document.createElement("div");return D.parentNode.insertBefore(re,D),D.style.display="none",D=re,{el:D,options:p}},M}var De=me();function ve(M,D){if(M.picker)return M.picker.setOptions(D,!0);var p={type:"picker"};p.options={};var s=null,H=null,ne=function(R){return R instanceof Element||R instanceof HTMLDocument},re=function(){H.innerHTML="";for(var R=Object.keys(p.options.data),V=0;V<R.length;V++){var G=document.createElement("div");G.classList.add("jpicker-item"),G.setAttribute("role","option"),G.k=R[V],G.v=p.options.data[R[V]];var le=p.getLabel(R[V],G);ne(le)?G.appendChild(le):G.innerHTML=le,H.appendChild(G)}};p.setOptions=function(R,V){var G={value:0,data:null,render:null,onchange:null,onmouseover:null,onselect:null,onopen:null,onclose:null,onload:null,width:null,header:!0,right:!1,bottom:!1,content:!1,columns:null,grid:null,height:null};R&&R.options&&(R.data=R.options);for(var le in G)R&&R.hasOwnProperty(le)?p.options[le]=R[le]:(typeof p.options[le]>"u"||V===!0)&&(p.options[le]=G[le]);return p.options.header===!1?s.style.display="none":s.style.display="",p.options.width?s.style.width=parseInt(p.options.width)+"px":s.style.width="",p.options.height?(H.style.maxHeight=p.options.height+"px",H.style.overflow="scroll"):H.style.overflow="",p.options.columns>0&&(p.options.grid?(H.classList.add("jpicker-grid"),H.style.gridTemplateColumns="repeat("+p.options.grid+", 1fr)"):(H.classList.add("jpicker-columns"),H.style.width=p.options.width?p.options.width:36*p.options.columns+"px")),isNaN(parseInt(p.options.value))&&(p.options.value=0),re(),p.setValue(p.options.value),p},p.getValue=function(){return p.options.value},p.setValue=function(R,V){if(p.setLabel(R),p.options.value=String(R),M.value!=p.options.value&&(M.value=p.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value})),H.children[R]&&H.children[R].getAttribute("type")!=="generic"&&p.close(),V&&typeof p.options.onchange=="function"){var G=p.options.data[R];p.options.onchange(M,p,G,G,R,V)}},p.getLabel=function(R,V){var G=p.options.data[R]||null;return typeof p.options.render=="function"&&(G=p.options.render(G,V)),G},p.setLabel=function(R){var V;p.options.content?(V=document.createElement("i"),V.textContent=p.options.content,V.classList.add("material-icons")):V=p.getLabel(R,null),ne(V)?(s.textContent="",s.appendChild(V)):s.innerHTML=V},p.open=function(){if(!M.classList.contains("jpicker-focus")){A(p,!0),M.classList.add("jpicker-focus"),M.focus();var R=0,V=0;H.style.marginLeft="";var G=s.getBoundingClientRect(),le=H.getBoundingClientRect();window.innerHeight<G.bottom+le.height||p.options.bottom?R=-1*(le.height+4):R=G.height+4,p.options.right===!0&&(V=-1*le.width+G.width),le.left+V<0&&(V=V+le.left+10),le.left+le.width>window.innerWidth&&(V=-1*(10+le.left+le.width-window.innerWidth)),H.style.marginTop=parseInt(R)+"px",H.style.marginLeft=parseInt(V)+"px",typeof p.options.onopen=="function"&&p.options.onopen(M,p)}},p.close=function(){M.classList.contains("jpicker-focus")&&(M.classList.remove("jpicker-focus"),A(p,!1),typeof p.options.onclose=="function"&&p.options.onclose(M,p))};var z=function(){let R=l.guid();M.classList.add("jpicker"),M.setAttribute("role","combobox"),M.setAttribute("aria-haspopup","listbox"),M.setAttribute("aria-expanded","false"),M.setAttribute("aria-controls",R),M.setAttribute("tabindex","0"),M.onmousedown=function(V){M.classList.contains("jpicker-focus")||p.open()},s=document.createElement("div"),s.classList.add("jpicker-header"),H=document.createElement("div"),H.setAttribute("id",R),H.setAttribute("role","listbox"),H.classList.add("jpicker-content"),H.onclick=function(V){var G=l.findElement(V.target,"jpicker-item");G&&G.parentNode===H&&p.setValue(G.k,V)},M.appendChild(s),M.appendChild(H),M.value=D.value||0,p.setOptions(D),typeof p.options.onload=="function"&&p.options.onload(M,p),M.change=p.setValue,M.val=function(V){if(V===void 0)return p.getValue();p.setValue(V)},M.picker=p};return z(),p}function Me(M,D){var p={type:"toolbar"};p.options={};var s={app:null,container:!1,badge:!1,title:!1,responsive:!1,maxWidth:null,bottom:!0,items:[]};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];!M&&D.app&&D.app.el&&(M=document.createElement("div"),D.app.el.appendChild(M));var ne=document.createElement("div");ne.classList.add("jtoolbar-item"),ne.classList.add("jtoolbar-arrow");var re=document.createElement("div");re.classList.add("jtoolbar-floating"),ne.appendChild(re),p.selectItem=function(R){for(var V=z.children,G=0;G<V.length;G++)R!=V[G]&&V[G].classList.remove("jtoolbar-selected");R.classList.add("jtoolbar-selected")},p.hide=function(){L.slideBottom(M,0,function(){M.style.display="none"})},p.show=function(){M.style.display="",L.slideBottom(M,1)},p.get=function(){return M},p.setBadge=function(R,V){z.children[R].children[1].firstChild.innerHTML=V},p.destroy=function(){toolbar.remove(),M.innerHTML=""},p.update=function(R,V){for(var G=0;G<z.children.length;G++){var le=z.children[G];typeof le.updateState=="function"&&le.updateState(M,p,le,R,V)}for(var G=0;G<re.children.length;G++){var le=re.children[G];typeof le.updateState=="function"&&le.updateState(M,p,le,R,V)}},p.create=function(R){z.innerHTML="";for(var V=0;V<R.length;V++){var G=document.createElement("div");if(G.classList.add("jtoolbar-item"),R[V].width&&(G.style.width=parseInt(R[V].width)+"px"),R[V].k&&(G.k=R[V].k),R[V].tooltip&&(G.setAttribute("title",R[V].tooltip),G.setAttribute("aria-label",R[V].tooltip)),R[V].id&&G.setAttribute("id",R[V].id),R[V].updateState&&(G.updateState=R[V].updateState),R[V].active&&G.classList.add("jtoolbar-active"),R[V].disabled&&G.classList.add("jtoolbar-disabled"),R[V].type=="select"||R[V].type=="dropdown")ve(G,R[V]);else if(R[V].type=="divisor")G.classList.add("jtoolbar-divisor");else if(R[V].type=="label")G.classList.add("jtoolbar-label"),G.innerHTML=R[V].content;else{var le=document.createElement("i");if(typeof R[V].class>"u")le.classList.add("material-icons");else for(var ge=R[V].class.split(" "),ue=0;ue<ge.length;ue++)le.classList.add(ge[ue]);if(le.innerHTML=R[V].content?R[V].content:"",G.setAttribute("role","button"),G.appendChild(le),p.options.badge==!0){var we=document.createElement("div");we.classList.add("jbadge");var Se=document.createElement("div");Se.innerHTML=R[V].badge?R[V].badge:"",we.appendChild(Se),G.appendChild(we)}if(R[V].title)if(p.options.title==!0){var Te=document.createElement("span");Te.innerHTML=R[V].title,G.appendChild(Te)}else G.setAttribute("title",R[V].title);p.options.app&&R[V].route&&(G.route=R[V].route,G.onclick=function(){p.options.app.pages(this.route)},p.options.app.pages(R[V].route,{toolbarItem:G,closed:!0})),typeof R[V].render=="function"&&R[V].render(G,R[V])}R[V].onclick&&(G.onclick=R[V].onclick.bind(R[V],M,p,G)),z.appendChild(G)}setTimeout(function(){p.refresh()},0)},p.open=function(){ne.classList.add("jtoolbar-arrow-selected");var R=M.getBoundingClientRect(),V=re.getBoundingClientRect();V.bottom>window.innerHeight||p.options.bottom?re.style.bottom="0":re.style.removeProperty("bottom"),re.style.right="0",ne.children[0].focus(),A(p,!0)},p.close=function(){ne.classList.remove("jtoolbar-arrow-selected"),A(p,!1)},p.refresh=function(){if(p.options.responsive==!0){var R=M.parentNode.getBoundingClientRect();p.options.maxWidth||(p.options.maxWidth=R.width);var V=parseInt(p.options.maxWidth);for(ne.parentNode&&ne.parentNode.removeChild(ne);re.firstChild;)z.appendChild(re.firstChild);if(V<z.offsetWidth)for(V-=50;z.lastChild&&V<z.offsetWidth;)re.insertBefore(z.lastChild,re.firstChild);re.children.length>0&&z.appendChild(ne)}},p.setReadonly=function(R){R=R?"add":"remove",M.classList[R]("jtoolbar-disabled")},M.onclick=function(R){var V=l.findElement(R.target,"jtoolbar-item");V&&p.selectItem(V),R.target.classList.contains("jtoolbar-arrow")&&p.open()},window.addEventListener("resize",function(){p.refresh()}),M.classList.add("jtoolbar"),M.innerHTML="",p.options.container==!0&&M.classList.add("jtoolbar-container");var z=document.createElement("div");return M.appendChild(z),p.options.app&&M.classList.add("jtoolbar-mobile"),p.create(p.options.items),M.toolbar=p,p}let Ue=["html","body","address","span","div","h1","h2","h3","h4","h5","h6","p","b","i","blockquote","strong","em","ul","ol","li","a","code","pre","hr","br","img","figure","picture","figcaption","iframe","table","thead","tbody","tfoot","tr","th","td","caption","u","del","ins","sub","sup","small","mark","input","textarea","select","option","button","label","fieldset","legend","audio","video","abbr","cite","kbd","section","article","nav","aside","header","footer","main","details","summary","svg","line","source"],F=["width","height","align","border","src","tabindex"],be=["color","font-weight","font-size","background","background-color","margin"],Be=function(M,D){if(M.tagName&&Ue.indexOf(M.tagName.toLowerCase())===-1&&M.innerText&&(M.innerHTML=M.innerText),M.attributes&&M.attributes.length){let p=null,s=M.getAttribute("style");if(s){p=[];let ne=s.split(";");for(let re=0;re<ne.length;re++){let z=ne[re].trim().split(":");if(be.indexOf(z[0].trim())>=0){let R=z.shift();z=z.join(":"),p.push(R+":"+z)}}}M.tagName.toUpperCase()==="IMG"&&(M.src?(M.setAttribute("tabindex","900"),D.push(M.src)):M.parentNode.removeChild(M));let H=[];for(let ne=0;ne<M.attributes.length;ne++)H.push(M.attributes[ne].name);H.length&&H.forEach(function(ne){if(F.indexOf(ne)===-1)M.removeAttribute(ne);else{let re=M.getAttribute(ne);re.indexOf("<")!==-1&&M.setAttribute(ne,re.replace("<","&#60;"))}}),M.style="",p&&p.length&&M.setAttribute("style",p.join(";"))}if(M.children.length)for(let p=M.children.length;p>0;p--)Be(M.children[p-1],D)};var ke=function(M,D){M&&(M=M.replace(new RegExp("<!--(.*?)-->","gsi"),""));let s=new DOMParser().parseFromString(M,"text/html");Be(s,D);let H=document.createElement("div");return H.innerHTML=s.firstChild.innerHTML,H};function Ae(){var M=(function(D,p){var s={type:"editor"};s.options={};var H={url:null,value:"",snippet:null,toolbar:!0,toolbarOnTop:!1,remoteParser:null,placeholder:null,filterPaste:!0,dropZone:!0,dropAsSnippet:!1,acceptImages:!0,acceptFiles:!1,maxFileSize:5e6,allowImageResize:!0,maxHeight:null,height:null,focus:!1,onclick:null,onfocus:null,onblur:null,onload:null,onkeyup:null,onkeydown:null,onchange:null,extensions:null,type:null};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];var re=null,z=null,R=[];s.el=D,typeof s.options.onclick=="function"&&(D.onclick=function(Q){s.options.onclick(D,s,Q)}),D.classList.add("jeditor-container");var V=document.createElement("div");V.className="jsnippet",V.setAttribute("contenteditable",!1);var G=document.createElement("div");if(G.className="jeditor-toolbar",s.editor=document.createElement("div"),s.editor.setAttribute("contenteditable",!0),s.editor.setAttribute("spellcheck",!1),s.editor.classList.add("jeditor"),s.options.placeholder&&s.editor.setAttribute("data-placeholder",s.options.placeholder),(s.options.maxHeight||s.options.height)&&(s.editor.style.overflowY="auto",s.options.maxHeight&&(s.editor.style.maxHeight=s.options.maxHeight),s.options.height&&(s.editor.style.height=s.options.height)),s.options.url)w({url:s.options.url,dataType:"html",success:function(Q){s.editor.innerHTML=Q,M.setCursor(s.editor,s.options.focus=="initial")}});else if(s.options.value)s.editor.innerHTML=s.options.value;else for(var le=0;le<D.children.length;le++)s.editor.appendChild(D.children[le]);D.innerHTML="";var ge=function(Q){typeof s.options.onchange=="function"&&s.options.onchange(D,s,Q),s.options.value=s.getData(),D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))},ue=function(Q){let ce=[];var je=document.createElement("div");if(ke(Q,ce),ce.length)for(var Le=0;Le<ce.length;Le++)s.addImage(ce[Le])},we=function(Q){var ce,je;if(window.getSelection&&(ce=window.getSelection(),ce.rangeCount)){je=ce.getRangeAt(0);var Le=je.toString();je.deleteContents(),je.insertNode(Q),je.setStartAfter(Q),je.setEndAfter(Q),ce.removeAllRanges(),ce.addRange(je)}},Se=function(){var Q=null;if(Q=V.children[0]){Q.classList.contains("jslider-grid")||Q.classList.add("jslider-grid");var ce=Q.children.length;Q.setAttribute("data-number",ce>4?4:ce),ce>4?Q.setAttribute("data-total",ce-4):Q.removeAttribute("data-total")}},Te=function(Q){V.innerHTML||s.appendSnippet({}),V.children[0].appendChild(Q),Se()};s.appendSnippet=function(Q){V.innerHTML="";for(var ce=["image","title","description","host","url"],je=0;je<ce.length;je++){var Le=document.createElement("div");if(Le.className="jsnippet-"+ce[je],Le.setAttribute("data-k",ce[je]),V.appendChild(Le),Q[ce[je]])if(ce[je]=="image"){Array.isArray(Q.image)||(Q.image=[Q.image]);for(var Je=0;Je<Q.image.length;Je++){var Ge=document.createElement("img");Ge.src=Q.image[Je],Le.appendChild(Ge)}}else Le.innerHTML=Q[ce[je]]}s.editor.appendChild(document.createElement("br")),s.editor.appendChild(V)},s.setData=function(Q){typeof Q=="object"?s.editor.innerHTML=Q.content:s.editor.innerHTML=Q,s.options.focus&&M.setCursor(s.editor,!0),R=[]},s.getFiles=function(){for(var Q=s.editor.querySelectorAll(".jfile"),ce=[],je=0;je<Q.length;je++)R[Q[je].src]&&ce.push(R[Q[je].src]);return ce},s.getText=function(){return s.editor.innerText},s.getData=function(Q){if(Q){var ce={content:""};if(V.innerHTML){var je=0;ce.snippet={};for(var Le=0;Le<V.children.length;Le++){var Je=V.children[Le].getAttribute("data-k");if(Je)if(Je=="image"){ce.snippet.image||(ce.snippet.image=[]);for(var Ge=0;Ge<V.children[Le].children.length;Ge++)ce.snippet.image.push(V.children[Le].children[Ge].getAttribute("src"))}else ce.snippet[Je]=V.children[Le].innerHTML}}var Pe=Object.keys(R);if(Pe.length){ce.files=[];for(var Le=0;Le<Pe.length;Le++)ce.files.push(R[Pe[Le]])}var lt=document.createElement("div");lt.innerHTML=s.editor.innerHTML;var dt=lt.querySelector(".jsnippet");dt&&dt.remove();var xt=lt.innerHTML;xt=xt.replace(/<br>/g,`
`),xt=xt.replace(/<\/div>/g,`</div>
`),xt=xt.replace(/<(?:.|\n)*?>/gm,""),ce.content=xt.trim(),K("getData",ce)}else var ce=s.editor.innerHTML;return ce},s.reset=function(){s.editor.innerHTML="",V.innerHTML="",R=[]},s.addPdf=function(Q){if(Q.result.substr(0,4)!="data")console.error("Invalid source");else{var ce=document.createElement("canvas");ce.width=60,ce.height=60;var je=new Image,Le=ce.getContext("2d");Le.drawImage(je,0,0,ce.width,ce.height),ce.toBlob(function(Je){var Ge=document.createElement("img");Ge.src=window.URL.createObjectURL(Je),Ge.title=Q.name,Ge.className="jfile pdf",R[Ge.src]={file:Ge.src,extension:"pdf",content:Q.result},document.execCommand("insertHtml",!1,Ge.outerHTML)})}},s.addImage=function(Q,ce){if(s.options.acceptImages)if(Q||(Q=""),Q.substr(0,4)!="data"&&!s.options.remoteParser)console.error("remoteParser not defined in your initialization");else{if(Q.substr(0,4)=="data"){var je=Q.split(";");je=je[0].split("/"),je=je[1]}else{var je=Q.substr(Q.lastIndexOf(".")+1);Q=s.options.remoteParser+Q}var Le=new Image;Le.onload=function(){var Ge=document.createElement("canvas");Ge.width=Le.width,Ge.height=Le.height;var Pe=Ge.getContext("2d");Pe.drawImage(Le,0,0,Ge.width,Ge.height),Ge.toBlob(function(lt){var dt=document.createElement("img");dt.src=window.URL.createObjectURL(lt),dt.classList.add("jfile"),dt.setAttribute("tabindex","900"),dt.setAttribute("width",Le.width),dt.setAttribute("height",Le.height),R[dt.src]={file:dt.src,extension:je,content:Ge.toDataURL()},s.options.dropAsSnippet||ce?(Te(dt),R[dt.src].snippet=!0):document.execCommand("insertHtml",!1,dt.outerHTML),ge()})},Le.src=Q}},s.addFile=function(Q){for(var ce=[],je=0;je<Q.length;je++)if(Q[je].size>s.options.maxFileSize)alert("The file is too big");else{var Le=Q[je].type.split("/");Le[0]=="image"?Le=1:Le[1]=="pdf"?Le=2:Le=0,Le?(ce[je]=new FileReader,ce[je].index=je,ce[je].type=Le,ce[je].name=Q[je].name,ce[je].date=Q[je].lastModified,ce[je].size=Q[je].size,ce[je].addEventListener("load",function(Je){Je.target.type==2?s.options.acceptFiles==!0&&s.addPdf(Je.target):s.addImage(Je.target.result)},!1),ce[je].readAsDataURL(Q[je])):alert("The extension is not allowed")}},s.destroy=function(){s.editor.removeEventListener("mouseup",Z),s.editor.removeEventListener("mousedown",he),s.editor.removeEventListener("mousemove",se),s.editor.removeEventListener("keyup",N),s.editor.removeEventListener("keydown",B),s.editor.removeEventListener("dragstart",Ye),s.editor.removeEventListener("dragenter",ye),s.editor.removeEventListener("dragover",de),s.editor.removeEventListener("drop",Ce),s.editor.removeEventListener("paste",Xe),s.editor.removeEventListener("blur",Y),s.editor.removeEventListener("focus",J),D.editor=null,D.classList.remove("jeditor-container"),G.remove(),V.remove(),s.editor.remove()},s.upload=function(){l.click(s.file)};var Oe=function(Q){var ce=window.getSelection(),je=document.createRange();je.selectNode(Q),ce.addRange(je)},Xe=function(Q){if(s.options.filterPaste==!0){if(Q.clipboardData||Q.originalEvent.clipboardData)var ce=(Q.originalEvent||Q).clipboardData.getData("text/html"),je=(Q.originalEvent||Q).clipboardData.getData("text/plain"),Le=(Q.originalEvent||Q).clipboardData.files;else if(window.clipboardData)var ce=window.clipboardData.getData("Html"),je=window.clipboardData.getData("Text"),Le=window.clipboardData.files;if(Le.length)s.addFile(Le);else if(!ce)ce=je.split(`\r
`),Q.target.innerText?(ce=ce.map(function(Pe){return"<div>"+Pe+"</div>"}),document.execCommand("insertText",!1,ce.join(""))):ce.map(function(Pe){var lt=document.createElement("div");lt.innerText=Pe,s.editor.appendChild(lt)});else{let Pe=[];var Je=ke(ce,Pe);if(Pe.length)for(var Ge=0;Ge<Pe.length;Ge++)s.addImage(Pe[Ge]);document.execCommand("insertHtml",!1,Je.innerHTML)}Q.preventDefault()}},Ye=function(Q){z&&z.e&&Q.preventDefault()},ye=function(Q){z||s.options.dropZone==!1||(D.classList.add("jeditor-dragging"),Q.preventDefault())},de=function(Q){z||s.options.dropZone==!1||(re&&clearTimeout(re),re=setTimeout(function(){D.classList.remove("jeditor-dragging")},100),Q.preventDefault())},Ce=function(Q){if(!(z||s.options.dropZone===!1)){let ce=null;document.caretRangeFromPoint?ce=document.caretRangeFromPoint(Q.clientX,Q.clientY):Q.rangeParent&&(ce=document.createRange(),ce.setStart(Q.rangeParent,Q.rangeOffset));let je=window.getSelection();je.removeAllRanges(),je.addRange(ce),je.anchorNode.parentNode.focus();let Le=(Q.originalEvent||Q).dataTransfer.getData("text/html"),Je=(Q.originalEvent||Q).dataTransfer.getData("text/plain"),Ge=(Q.originalEvent||Q).dataTransfer.files;Ge.length?s.addFile(Ge):Je&&ue(Le),D.classList.remove("jeditor-dragging"),Q.preventDefault()}},Y=function(Q){K("onevent",Q),ge(Q),typeof s.options.onblur=="function"&&s.options.onblur(D,s,Q)},J=function(Q){typeof s.options.onfocus=="function"&&s.options.onfocus(D,s,Q)},N=function(Q){s.editor.innerHTML||(s.editor.innerHTML="<div><br></div>"),typeof s.options.onkeyup=="function"&&s.options.onkeyup(D,s,Q)},B=function(Q){if(K("onevent",Q),Q.key=="Delete"&&Q.target.tagName=="IMG"){var ce=Q.target.parentNode;Oe(Q.target),ce.classList.contains("jsnippet-image")&&Se()}typeof s.options.onkeydown=="function"&&s.options.onkeydown(D,s,Q)},Z=function(Q){if(z&&z.e&&(z.e.classList.remove("resizing"),z.e.changed==!0)){var ce=z.e.cloneNode();ce.width=parseInt(z.e.style.width)||z.e.getAttribute("width"),ce.height=parseInt(z.e.style.height)||z.e.getAttribute("height"),z.e.style.width="",z.e.style.height="",Oe(z.e),document.execCommand("insertHtml",!1,ce.outerHTML)}z=!1},he=function(Q){var ce=function(Ge){var Pe=Ge.getBoundingClientRect();Pe.width-(Q.clientX-Pe.left)<40&&Q.clientY-Pe.top<40&&(Ge.innerHTML="",Ge.remove())};if(Q.target.tagName=="IMG")if(Q.target.style.cursor){var je=Q.target.getBoundingClientRect();z={e:Q.target,x:Q.clientX,y:Q.clientY,w:je.width,h:je.height,d:Q.target.style.cursor},Q.target.getAttribute("width")||Q.target.setAttribute("width",je.width),Q.target.getAttribute("height")||Q.target.setAttribute("height",je.height);var Le=window.getSelection();if(Le.rangeCount)for(var Je=0;Je<Le.rangeCount;Je++)Le.removeRange(Le.getRangeAt(Je));Q.target.classList.add("resizing")}else z=!0;else Q.target.classList.contains("jsnippet")?ce(Q.target):Q.target.parentNode.classList.contains("jsnippet")&&ce(Q.target.parentNode),z=!0},se=function(Q){if(Q.target.tagName=="IMG"&&!Q.target.parentNode.classList.contains("jsnippet-image")&&s.options.allowImageResize==!0&&Q.target.getAttribute("tabindex")){var ce=Q.target.getBoundingClientRect();Q.clientY-ce.top<5?ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="ne-resize":Q.clientX-ce.left<5?Q.target.style.cursor="nw-resize":Q.target.style.cursor="n-resize":ce.height-(Q.clientY-ce.top)<5?ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="se-resize":Q.clientX-ce.left<5?Q.target.style.cursor="sw-resize":Q.target.style.cursor="s-resize":ce.width-(Q.clientX-ce.left)<5?Q.target.style.cursor="e-resize":Q.clientX-ce.left<5?Q.target.style.cursor="w-resize":Q.target.style.cursor=""}if(Q.which==1&&z&&z.d){if(z.d=="e-resize"||z.d=="ne-resize"||z.d=="se-resize")if(z.e.style.width=z.w+(Q.clientX-z.x),Q.shiftKey){var je=(Q.clientX-z.x)*(z.h/z.w);z.e.style.height=z.h+je}else var je=null;je||(z.d=="s-resize"||z.d=="se-resize"||z.d=="sw-resize")&&(Q.shiftKey||(z.e.style.height=z.h+(Q.clientY-z.y))),z.e.changed=!0}},K=function(Q,ce){if(s.options.extensions){var je=Object.keys(s.options.extensions);if(je.length)for(var Le=0;Le<je.length;Le++)s.options.extensions[je[Le]]&&typeof s.options.extensions[je[Le]][Q]=="function"&&s.options.extensions[je[Le]][Q].call(s,ce)}},Ee=function(){if(s.options.extensions){var Q=Object.keys(s.options.extensions);if(Q.length)for(var ce=0;ce<Q.length;ce++)s.options.extensions[Q[ce]]&&typeof s.options.extensions[Q[ce]]=="function"&&(s.options.extensions[Q[ce]]=s.options.extensions[Q[ce]](D,s))}};if(document.addEventListener("mouseup",Z),document.addEventListener("mousemove",se),s.editor.addEventListener("mousedown",he),s.editor.addEventListener("keyup",N),s.editor.addEventListener("keydown",B),s.editor.addEventListener("dragstart",Ye),s.editor.addEventListener("dragenter",ye),s.editor.addEventListener("dragover",de),s.editor.addEventListener("drop",Ce),s.editor.addEventListener("paste",Xe),s.editor.addEventListener("focus",J),s.editor.addEventListener("blur",Y),D.appendChild(s.editor),s.options.snippet&&s.appendSnippet(s.options.snippet),s.options.toolbar){if(Array.isArray(s.options.toolbar))var Ie={container:!0,responsive:!0,items:s.options.toolbar};else if(s.options.toolbar===!0)var Ie={container:!0,responsive:!0,items:[]};else var Ie=s.options.toolbar;Ie.items&&Ie.items.length||(Ie.items=M.getDefaultToolbar(s)),s.options.toolbarOnTop?(D.classList.add("toolbar-on-top"),D.insertBefore(G,D.firstChild)):(s.editor.style.padding="15px",D.appendChild(G)),Me(G,Ie),G.addEventListener("click",function(){s.editor.focus()})}return s.file=document.createElement("input"),s.file.style.display="none",s.file.type="file",s.file.setAttribute("accept","image/*"),s.file.onchange=function(){s.addFile(this.files)},D.appendChild(s.file),s.options.focus&&M.setCursor(s.editor,s.options.focus=="initial"),D.change=s.setData,D.val=function(Q){if(Q===void 0){var ce=D.getAttribute("data-html")!=="true";return s.getData(ce)}else s.setData(Q)},Ee(),D.editor=s,typeof s.options.onload=="function"&&s.options.onload(D,s,s.editor),s});return M.setCursor=function(D,p){D.focus(),document.execCommand("selectAll");var s=window.getSelection(),H=s.getRangeAt(0);if(p==!0)var ne=H.startContainer,re=0;else var ne=H.endContainer,re=ne.length;H.setStart(ne,re),H.setEnd(ne,re),s.removeAllRanges(),s.addRange(H)},M.getDefaultToolbar=function(D){var p=function(H,ne,re){if(!re.color){var z=null,R=ie(re,{onchange:function(V,G){re.k==="color"?document.execCommand("foreColor",!1,G):document.execCommand("backColor",!1,G)}});re.color.open()}},s=[];return s.push({content:"undo",onclick:function(){document.execCommand("undo")}}),s.push({content:"redo",onclick:function(){document.execCommand("redo")}}),s.push({type:"divisor"}),D.options.toolbarOnTop&&(s.push({type:"select",width:"140px",options:["Default","Verdana","Arial","Courier New"],render:function(H){return'<span style="font-family:'+H+'">'+H+"</span>"},onchange:function(H,ne,re,z,R){document.execCommand("fontName",!1,z)}}),s.push({type:"select",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(H){return'<span style="font-size:'+H+'">'+H+"</span>"},onchange:function(H,ne,re,z,R){document.execCommand("fontSize",!1,parseInt(R)+1)}}),s.push({type:"select",options:["format_align_left","format_align_center","format_align_right","format_align_justify"],render:function(H){return'<i class="material-icons">'+H+"</i>"},onchange:function(H,ne,re,z,R){var V=["JustifyLeft","justifyCenter","justifyRight","justifyFull"];document.execCommand(V[R])}}),s.push({type:"divisor"}),s.push({content:"format_color_text",k:"color",onclick:p}),s.push({content:"format_color_fill",k:"background-color",onclick:p})),s.push({content:"format_bold",onclick:function(H,ne,re){document.execCommand("bold"),document.queryCommandState("bold")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_italic",onclick:function(H,ne,re){document.execCommand("italic"),document.queryCommandState("italic")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_underline",onclick:function(H,ne,re){document.execCommand("underline"),document.queryCommandState("underline")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({type:"divisor"}),s.push({content:"format_list_bulleted",onclick:function(H,ne,re){document.execCommand("insertUnorderedList"),document.queryCommandState("insertUnorderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_list_numbered",onclick:function(H,ne,re){document.execCommand("insertOrderedList"),document.queryCommandState("insertOrderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_indent_increase",onclick:function(H,ne,re){document.execCommand("indent",!0,null),document.queryCommandState("indent")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_indent_decrease",onclick:function(H,ne,re){document.execCommand("outdent"),document.queryCommandState("outdent")?re.classList.add("selected"):re.classList.remove("selected")}}),D.options.toolbarOnTop&&(s.push({type:"divisor"}),s.push({content:"photo",onclick:function(){D.upload()}}),s.push({type:"select",content:"table_view",columns:8,grid:8,right:!0,options:["0x0","1x0","2x0","3x0","4x0","5x0","6x0","7x0","0x1","1x1","2x1","3x1","4x1","5x1","6x1","7x1","0x2","1x2","2x2","3x2","4x2","5x2","6x2","7x2","0x3","1x3","2x3","3x3","4x3","5x3","6x3","7x3","0x4","1x4","2x4","3x4","4x4","5x4","6x4","7x4","0x5","1x5","2x5","3x5","4x5","5x5","6x5","7x5","0x6","1x6","2x6","3x6","4x6","5x6","6x6","7x6","0x7","1x7","2x7","3x7","4x7","5x7","6x7","7x7"],render:function(H,ne){ne&&(ne.onmouseover=this.onmouseover,H=H.split("x"),ne.setAttribute("data-x",H[0]),ne.setAttribute("data-y",H[1]));var re=document.createElement("div");return ne.style.margin="1px",ne.style.border="1px solid #ddd",re},onmouseover:function(H){for(var ne=parseInt(H.target.getAttribute("data-x")),re=parseInt(H.target.getAttribute("data-y")),z=0;z<H.target.parentNode.children.length;z++){var R=H.target.parentNode.children[z],V=parseInt(R.getAttribute("data-x")),G=parseInt(R.getAttribute("data-y"));V<=ne&&G<=re?(R.style.backgroundColor="#cae1fc",R.style.borderColor="#2977ff"):(R.style.backgroundColor="",R.style.borderColor="#ddd")}},onchange:function(H,ne,re){re=re.split("x");for(var z=document.createElement("table"),R=document.createElement("tbody"),V=0;V<=re[1];V++){for(var G=document.createElement("tr"),le=0;le<=re[0];le++){var ge=document.createElement("td");ge.innerHTML="",G.appendChild(ge)}R.appendChild(G)}z.appendChild(R),z.setAttribute("width","100%"),z.setAttribute("cellpadding","6"),z.setAttribute("cellspacing","0"),document.execCommand("insertHTML",!1,z.outerHTML)}})),s},M}var ze=Ae();function _e(){var M=(function(D,p){var s={};s.options={};var H={type:"big",title:"Untitled",width:510,height:472};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];var re=function(){for(var V=document.createElement("div");D.children[0];)V.appendChild(D.children[0]);for(s.content=document.createElement("div"),s.content.className="jfloating_content",s.content.innerHTML=D.innerHTML;V.children[0];)s.content.appendChild(V.children[0]);s.container=document.createElement("div"),s.container.className="jfloating",s.container.appendChild(s.content),s.options.title?s.container.setAttribute("title",s.options.title):s.container.classList.add("no-title"),s.options.width&&(s.container.style.width=parseInt(s.options.width)+"px"),s.options.height&&(s.container.style.height=parseInt(s.options.height)+"px"),D.innerHTML="",D.appendChild(s.container)},z=function(){s.container&&s.container.addEventListener("click",function(V){var G=V.target.getBoundingClientRect();if(V.target.classList.contains("jfloating")){if(V.changedTouches&&V.changedTouches[0])var le=V.changedTouches[0].clientX,ge=V.changedTouches[0].clientY;else var le=V.clientX,ge=V.clientY;G.width-(le-G.left)<50&&ge-G.top<50?setTimeout(function(){s.close()},100):s.setState()}})},R=function(){s.container.classList.add("jfloating-"+s.options.type)};return s.state={isMinized:!1},s.setState=function(){s.state.isMinized?s.container.classList.remove("jfloating-minimized"):s.container.classList.add("jfloating-minimized"),s.state.isMinized=!s.state.isMinized},s.close=function(){Components.elements.splice(M.elements.indexOf(s.container),1),s.updatePosition(),D.remove()},s.updatePosition=function(){for(var V=0;V<M.elements.length;V++){var G=M.elements[V],le=M.elements[V-1];G.style.right=V*(le?le.offsetWidth:G.offsetWidth)*1.01+"px"}},s.init=function(){re(),z(),R(),M.elements.push(s.container),s.updatePosition(),D.floating=s},s.init(),s});return M.elements=[],M}var Re=_e();function We(){let M=function(z){return!isNaN(z)&&z!==null&&(typeof z!="string"||z.trim()!=="")},D={between:function(z,R){return z>=R[0]&&z<=R[1]},"not between":function(z,R){return z<R[0]||z>R[1]},"<":function(z,R){return z<R[0]},"<=":function(z,R){return z<=R[0]},">":function(z,R){return z>R[0]},">=":function(z,R){return z>=R[0]},"=":function(z,R){return z==R[0]},"!=":function(z,R){return z!=R[0]}},p={"valid date":function(){return!0},"=":function(z,R){return z===R[0]},"!=":function(z,R){return z!==R[0]},"<":function(z,R){return z<R[0]},"<=":function(z,R){return z<=R[0]},">":function(z,R){return z>R[0]},">=":function(z,R){return z>=R[0]},between:function(z,R){return z>=R[0]&&z<=R[1]},"not between":function(z,R){return z<R[0]||z>R[1]}},s={contains:function(z,R){return z.includes(R[0])},"not contains":function(z,R){return!z.includes(R[0])},"begins with":function(z,R){return z.startsWith(R[0])},"ends with":function(z,R){return z.endsWith(R[0])},"=":function(z,R){return z===R[0]},"!=":function(z,R){return z!==R[0]},"valid email":function(z){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return R.test(z)},"valid url":function(z){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return R.test(z)}},H=function(z,R){return typeof H[R.type]=="function"?R.allowBlank&&(typeof z>"u"||z===""||z===null)?!0:H[R.type].call(this,z,R):null};H.url=function(z){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return!!R.test(z)},H.email=function(z){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return!!(z&&R.test(z))},H.required=function(z){return!!(z&&z.trim())},H.empty=function(z){return typeof z>"u"||z===null||typeof z=="string"&&!z.toString().trim()},H["not exist"]=H.empty,H.notEmpty=function(z){return!H.empty(z)},H.exist=H.notEmpty,H.number=function(z,R){if(!M(z))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let V=R.value.map(function(G){return parseFloat(G)});return D[R.criteria](z,V)},H.login=function(z){let R=new RegExp(/^[a-zA-Z0-9._-]+$/);return!!(z&&R.test(z))},H.list=function(z,R){let V=typeof z;if(V!=="string"&&V!=="number")return!1;let G;return typeof R.value[0]=="string"?R.source?G=R.source:G=R.value[0].split(","):G=R.value[0],Array.isArray(G)?G.findIndex(function(ge){return ge==z})>-1:!1};let ne=function(){let z=new Date;return z.setHours(0,0,0,0),z},re={"one year ago":function(){let z=ne();return z.setFullYear(z.getFullYear()-1),z},"one month ago":function(){let z=ne();return z.setMonth(z.getMonth()-1),z},"one week ago":function(){let z=ne();return z.setDate(z.getDate()-7),z},yesterday:function(){let z=ne();return z.setDate(z.getDate()-1),z},today:ne,tomorrow:function(){let z=ne();return z.setDate(z.getDate()+1),z}};return H.date=function(z,R){if(M(z)&&z>0&&z<1e6&&(z=k.numToDate(z)),new Date(z)=="Invalid Date")return!1;if(!R||!R.criteria)return!0;if(!p[R.criteria])return!1;let V=R.value.map(function(G){return typeof G=="string"&&re[G]?re[G]().getTime():new Date(G).getTime()});return p[R.criteria](new Date(z).getTime(),V)},H.text=function(z,R){if(typeof z>"u"||z===null)z="";else if(typeof z!="string")return!1;return!R||!R.criteria?!0:s[R.criteria]?s[R.criteria](z,R.value):!1},H.textLength=function(z,R){let V;return typeof z=="string"?V=z.length:typeof z<"u"&&z!==null&&typeof z.toString=="function"?V=z.toString().length:V=0,H.number(V,R)},H.time=function(z,R){if(!M(z))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let V=R.value.map(function(G){return parseInt(parseFloat(G)*10**17)/10**17});return D[R.criteria](parseInt(parseFloat(z)*10**17)/10**17,V)},H}var Ve=We();function Ze(){var M=(function(D,p){var s={};s.options={};var H={url:null,message:"Are you sure? There are unsaved information in your form",ignore:!1,currentHash:null,submitButton:null,validations:null,onbeforeload:null,onload:null,onbeforesave:null,onsave:null,onbeforeremove:null,onremove:null,onerror:function(R,V){alert(V)}};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];s.options.validations||(s.options.validations={}),s.options.submitButton||(s.options.submitButton=D.querySelector("input[type=submit]")),s.options.submitButton&&s.options.url&&(s.options.submitButton.onclick=function(){s.save()}),s.options.validations.email||(s.options.validations.email=Ve.email),s.options.validations.length||(s.options.validations.length=Ve.length),s.options.validations.required||(s.options.validations.required=Ve.required),s.setUrl=function(R){s.options.url=R},s.load=function(){w({url:s.options.url,method:"GET",dataType:"json",queue:!0,success:function(R){if(typeof s.options.onbeforeload=="function"){var V=s.options.onbeforeload(D,R);V&&(R=V)}M.setElements(D,R),typeof s.options.onload=="function"&&s.options.onload(D,R)}})},s.save=function(){var R=s.validate();if(R)s.options.onerror(D,R);else{var V=M.getElements(D,!0);if(typeof s.options.onbeforesave=="function"){var V=s.options.onbeforesave(D,V);if(V===!1)return}w({url:s.options.url,method:"POST",dataType:"json",data:V,success:function(G){typeof s.options.onsave=="function"&&s.options.onsave(D,V,G)}})}},s.remove=function(){if(typeof s.options.onbeforeremove=="function"){var R=s.options.onbeforeremove(D,s);if(R===!1)return!1}w({url:s.options.url,method:"DELETE",dataType:"json",success:function(V){typeof s.options.onremove=="function"&&s.options.onremove(D,s,V),s.reset()}})};var re=function(R){R.classList.add("error"),s.options.submitButton&&s.options.submitButton.setAttribute("disabled",!0);var V=R.getAttribute("data-error")||"There is an error in the form";return R.setAttribute("title",V),V},z=function(R){var V=!1;R.classList.remove("error"),R.removeAttribute("title");for(var G=D.querySelectorAll("input, select, textarea, div[name]"),le=0;le<G.length;le++)G[le].getAttribute("data-validation")&&G[le].classList.contains("error")&&(V=!0);s.options.submitButton&&(V?s.options.submitButton.setAttribute("disabled",!0):s.options.submitButton.removeAttribute("disabled"))};return s.validateElement=function(R){var V=!1,G=M.getValue(R),le=R.getAttribute("data-validation");return typeof s.options.validations[le]=="function"&&!s.options.validations[le](G,R)?V=re(R):R.classList.contains("error")&&z(R),V},s.reset=function(){for(var R=null,V=D.querySelectorAll("input, select, textarea, div[name]"),G=0;G<V.length;G++)(R=V[G].getAttribute("name"))&&(V[G].type=="checkbox"||V[G].type=="radio"?V[G].checked=!1:typeof V[G].val=="function"?V[G].val(""):V[G].value="")},s.validate=function(){for(var R=[],V=D.querySelectorAll("input, select, textarea, div[name]"),G=0;G<V.length;G++)if(V[G].getAttribute("data-validation")){var le=s.validateElement(V[G]);le&&R.push(le)}return R.length>0?R.join("<br>"):!1},s.getError=function(){return!!s.validation()},s.setHash=function(){return s.getHash(M.getElements(D))},s.getHash=function(R){var V=0,G,le;if(R.length===0)return V;for(G=0;G<R.length;G++)le=R.charCodeAt(G),V=(V<<5)-V+le,V|=0;return V},s.isChanged=function(){var R=s.setHash();return s.options.currentHash!=R},s.resetTracker=function(){s.options.currentHash=s.setHash(),s.options.ignore=!1},s.setIgnore=function(R){s.options.ignore=!!R},setTimeout(function(){s.options.currentHash=s.setHash()},1e3),D.addEventListener("keyup",function(R){R.target.getAttribute("data-validation")&&s.validateElement(R.target)}),M.hasEvents||(window.addEventListener("beforeunload",function(R){if(s.isChanged()&&s.options.ignore==!1){var V=s.options.message?s.options.message:"o/";return V?(typeof R>"u"&&(R=window.event),R&&(R.returnValue=V),V):void 0}}),M.hasEvents=!0),D.form=s,s});return M.getValue=function(D){var p=null;if(D.type=="checkbox")D.checked==!0&&(p=D.value||!0);else if(D.type=="radio")D.checked==!0&&(p=D.value);else if(D.type=="file")p=D.files;else if(D.tagName=="select"&&D.multiple==!0){p=[];for(var s=D.querySelectorAll("options[selected]"),H=0;H<s.length;H++)p.push(s[H].value)}else typeof D.val=="function"?p=D.val():p=D.value||"";return p},M.getElements=function(D,p){for(var s={},H=null,ne=D.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++)(H=ne[re].getAttribute("name"))&&(s[H]=M.getValue(ne[re])||"");return p==!0?s:JSON.stringify(s)},M.setElements=function(D,p){for(var s=null,H=null,ne=D.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++){var z=ne[re].getAttribute("type");if(s=ne[re].getAttribute("name")){if(s=s.replace(new RegExp(/\[(.*?)\]/ig),".$1"),H=null,s.match(/\./)){var R=h.call(p,s)||"";typeof R<"u"&&(H=R)}else typeof p[s]<"u"&&(H=p[s]);H!==null&&(z=="checkbox"||z=="radio"?ne[re].checked=!!H:z=="file"||(typeof ne[re].val=="function"?ne[re].val(H):ne[re].value=H))}}},M}var et=Ze();function ct(){var M=function(){var p=null,s=function(z){if(z.which==27)for(var R=document.querySelectorAll(".jmodal"),V=0;V<R.length;V++)R[V].parentNode.modal.close()},H=function(z){let R=z.composedPath();var V=l.findElement(R[0],"jmodal");if(V){var G=V.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var le=z.changedTouches[0].clientX,ge=z.changedTouches[0].clientY;else var le=z.clientX,ge=z.clientY;G.width-(le-G.left)<50&&ge-G.top<50&&V.parentNode.modal.close()}p&&(p.element.style.cursor="auto",p=null)},ne=function(z){let R=z.composedPath();var V=l.findElement(R[0],"jmodal");if(V){var G=V.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var le=z.changedTouches[0].clientX,ge=z.changedTouches[0].clientY;else var le=z.clientX,ge=z.clientY;G.width-(le-G.left)<50&&ge-G.top<50||ge-G.top<50&&(document.selection?document.selection.empty():window.getSelection&&window.getSelection().removeAllRanges(),p={left:G.left,top:G.top,x:z.clientX,y:z.clientY,width:G.width,height:G.height,element:V})}},re=function(z){if(p){if(z=z||window.event,z.buttons)var R=z.buttons;else if(z.button)var R=z.button;else var R=z.which;R?(p.element.style.top=p.top+(z.clientY-p.y)+p.height/2+"px",p.element.style.left=p.left+(z.clientX-p.x)+p.width/2+"px",p.element.style.cursor="move"):p.element.style.cursor="auto"}};document.addEventListener("keydown",s),document.addEventListener("mouseup",H),document.addEventListener("mousedown",ne),document.addEventListener("mousemove",re)},D=(function(p,s){var H={};H.options={};var ne={url:null,onopen:null,onclose:null,onload:null,closed:!1,width:null,height:null,title:null,padding:null,backdrop:!0,icon:null};for(var re in ne)s&&s.hasOwnProperty(re)?H.options[re]=s[re]:H.options[re]=ne[re];!H.options.title&&p.getAttribute("title")&&(H.options.title=p.getAttribute("title"));for(var z=document.createElement("div");p.children[0];)z.appendChild(p.children[0]);for(H.title=document.createElement("div"),H.title.className="jmodal_title",H.options.icon&&H.title.setAttribute("data-icon",H.options.icon),H.content=document.createElement("div"),H.content.className="jmodal_content",H.content.innerHTML=p.innerHTML;z.children[0];)H.content.appendChild(z.children[0]);if(H.container=document.createElement("div"),H.container.className="jmodal",H.container.appendChild(H.title),H.container.appendChild(H.content),H.options.padding&&(H.content.style.padding=H.options.padding),H.options.width&&(H.container.style.width=H.options.width),H.options.height&&(H.container.style.height=H.options.height),H.options.title){var R=document.createElement("h4");R.innerText=H.options.title,H.title.appendChild(R)}if(p.innerHTML="",p.style.display="none",p.appendChild(H.container),H.options.backdrop){var V=document.createElement("div");V.className="jmodal_backdrop",V.onclick=function(){H.close()},p.appendChild(V)}return H.open=function(){p.style.display="block";var G=H.container.getBoundingClientRect();l.getWindowWidth()<G.width?(H.container.style.top="",H.container.style.left="",H.container.classList.add("jmodal_fullscreen"),L.slideBottom(H.container,1)):H.options.backdrop&&(V.style.display="block"),typeof H.options.onopen=="function"&&H.options.onopen(p,H)},H.resetPosition=function(){H.container.style.top="",H.container.style.left=""},H.isOpen=function(){return p.style.display!="none"},H.close=function(){H.isOpen()&&(p.style.display="none",H.options.backdrop&&(V.style.display=""),H.container.classList.remove("jmodal_fullscreen"),typeof H.options.onclose=="function"&&H.options.onclose(p,H))},H.options.url?w({url:H.options.url,method:"GET",dataType:"text/html",success:function(G){H.content.innerHTML=G,H.options.closed||H.open(),typeof H.options.onload=="function"&&H.options.onload(H)}}):(H.options.closed||H.open(),typeof H.options.onload=="function"&&H.options.onload(H)),p.modal=H,M(),M=function(){},H});return D}var at=ct();function kt(){var M=function(D){var p={};p.options={};var s={icon:null,name:"Notification",date:null,error:null,title:null,message:null,timeout:4e3,autoHide:!0,closeable:!0};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];var ne=document.createElement("div");ne.className="jnotification",p.options.error&&ne.classList.add("jnotification-error");var re=document.createElement("div");re.className="jnotification-container",ne.appendChild(re);var z=document.createElement("div");z.className="jnotification-header",re.appendChild(z);var R=document.createElement("div");if(R.className="jnotification-image",z.appendChild(R),p.options.icon){var V=document.createElement("img");V.src=p.options.icon,R.appendChild(V)}var G=document.createElement("div");if(G.className="jnotification-name",G.innerHTML=p.options.name,z.appendChild(G),p.options.closeable==!0){var le=document.createElement("div");le.className="jnotification-close",le.onclick=function(){p.hide()},z.appendChild(le)}var ge=document.createElement("div");ge.className="jnotification-date",z.appendChild(ge);var ue=document.createElement("div");if(ue.className="jnotification-content",re.appendChild(ue),p.options.title){var we=document.createElement("div");we.className="jnotification-title",we.innerHTML=p.options.title,ue.appendChild(we)}var Se=document.createElement("div");if(Se.className="jnotification-message",Se.innerHTML=p.options.message,ue.appendChild(Se),p.show=function(){document.body.appendChild(ne),l.getWindowWidth()>800?L.fadeIn(ne):L.slideTop(ne,1)},p.hide=function(){l.getWindowWidth()>800?L.fadeOut(ne,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),Te&&clearTimeout(Te))}):L.slideTop(ne,0,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),Te&&clearTimeout(Te))})},p.show(),p.options.autoHide==!0)var Te=setTimeout(function(){p.hide()},p.options.timeout);return l.getWindowWidth()<800&&ne.addEventListener("swipeup",function(Oe){p.hide(),Oe.preventDefault(),Oe.stopPropagation()}),p};return M.isVisible=function(){var D=document.querySelector(".jnotification");return!!(D&&D.parentNode)},M}var Vt=kt();function _t(M,D){var p={};p.options={};var s={value:0,onchange:null,width:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];M.classList.add("jprogressbar"),M.setAttribute("tabindex",1),M.setAttribute("data-value",p.options.value);var ne=document.createElement("div");ne.style.width=p.options.value+"%",ne.style.color="#fff",M.appendChild(ne),p.options.width&&(M.style.width=p.options.width),p.setValue=function(z){z=parseInt(z),p.options.value=z,ne.style.width=z+"%",M.setAttribute("data-value",z+"%"),z<6?M.style.color="#000":M.style.color="#fff",p.options.value=z,typeof p.options.onchange=="function"&&p.options.onchange(M,z),M.value!=p.options.value&&(M.value=p.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))},p.getValue=function(){return p.options.value};var re=function(z){if(z.which){var R=M.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var V=z.changedTouches[0].clientX,G=z.changedTouches[0].clientY;else var V=z.clientX,G=z.clientY;p.setValue(Math.round((V-R.left)/R.width*100))}};return"touchstart"in document.documentElement?(M.addEventListener("touchstart",re),M.addEventListener("touchend",re)):(M.addEventListener("mousedown",re),M.addEventListener("mousemove",re)),M.change=p.setValue,M.val=function(z){if(z===void 0)return p.getValue();p.setValue(z)},M.progressbar=p,p}function Ut(M,D){if(M.rating)return M.rating.setOptions(D,!0);var p={};p.options={},p.setOptions=function(H,ne){var re={number:5,value:0,tooltip:["Very bad","Bad","Average","Good","Very good"],onchange:null};for(var z in re)H&&H.hasOwnProperty(z)?p.options[z]=H[z]:(typeof p.options[z]>"u"||ne===!0)&&(p.options[z]=re[z]);M.innerHTML="";for(var R=0;R<p.options.number;R++){var V=document.createElement("div");V.setAttribute("data-index",R+1),V.setAttribute("title",p.options.tooltip[R]),M.appendChild(V)}if(p.options.value)for(var R=0;R<p.options.number;R++)R<p.options.value&&M.children[R].classList.add("jrating-selected");return p},p.setValue=function(H){for(var ne=0;ne<p.options.number;ne++)ne<H?M.children[ne].classList.add("jrating-selected"):(M.children[ne].classList.remove("jrating-over"),M.children[ne].classList.remove("jrating-selected"));p.options.value=H,typeof p.options.onchange=="function"&&p.options.onchange(M,H),M.value!=p.options.value&&(M.value=p.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))},p.getValue=function(){return p.options.value};var s=function(){p.setOptions(D),M.classList.add("jrating"),M.addEventListener("click",function(H){var ne=H.target.getAttribute("data-index");ne!=null&&(ne==p.options.value?p.setValue(0):p.setValue(ne))}),M.addEventListener("mouseover",function(H){for(var ne=H.target.getAttribute("data-index"),re=0;re<p.options.number;re++)re<ne?M.children[re].classList.add("jrating-over"):M.children[re].classList.remove("jrating-over")}),M.addEventListener("mouseout",function(H){for(var ne=0;ne<p.options.number;ne++)M.children[ne].classList.remove("jrating-over")}),M.change=p.setValue,M.val=function(H){if(H===void 0)return p.getValue();p.setValue(H)},M.rating=p};return s(),p}function Mt(M,D){if(M.search)return M.search;var p=null,s=function(V){if(V.target.classList.contains("jsearch_item"))var G=V.target;else var G=V.target.parentNode;z.selectIndex(G),V.preventDefault()},H=function(V){if(typeof z.options.onsearch=="function"){var G=z.options.onsearch(z,V);G&&(V=G)}if(R.innerHTML="",!V.length)M.style.display="";else{M.style.display="block";for(var le=V.length<11?V.length:10,ge=0;ge<le;ge++){if(typeof V[ge]=="string")var ue=V[ge],we=V[ge];else{var ue=V[ge].text;!ue&&V[ge].name&&(ue=V[ge].name);var we=V[ge].value;!we&&V[ge].id&&(we=V[ge].id)}var Se=document.createElement("div");Se.setAttribute("data-value",we),Se.setAttribute("data-text",ue),Se.className="jsearch_item",V[ge].id&&Se.setAttribute("id",V[ge].id),z.options.forceSelect&&ge==0&&Se.classList.add("selected");var Te=document.createElement("img");V[ge].image?Te.src=V[ge].image:Te.style.display="none",Se.appendChild(Te);var Oe=document.createElement("div");Oe.innerHTML=ue,Se.appendChild(Oe),R.appendChild(Se)}}},ne=function(V){if(V!=z.terms)if(z.terms=V,z.options.forceSelect?p=0:p=null,Array.isArray(z.options.data)){var G=function(ge){if(typeof ge=="string"){if((""+ge).toLowerCase().search(V.toLowerCase())>=0)return!0}else for(var ue in ge){var we=ge[ue];if((""+we).toLowerCase().search(V.toLowerCase())>=0)return!0}return!1},le=z.options.data.filter(function(ge){return G(ge)});H(le)}else w({url:z.options.data+V,method:"GET",dataType:"json",success:function(ge){H(ge)}})},re=null,z=function(V){re&&clearTimeout(re),re=setTimeout(function(){ne(V)},500)};D.forceSelect===null&&(D.forceSelect=!0),z.options={data:D.data||null,input:D.input||null,searchByNode:D.searchByNode||null,onselect:D.onselect||null,forceSelect:D.forceSelect,onsearch:D.onsearch||null,onbeforesearch:D.onbeforesearch||null},z.selectIndex=function(V){var G=V.getAttribute("id"),le=V.getAttribute("data-text"),ge=V.getAttribute("data-value"),ue=V.children[0].src||"";typeof z.options.onselect=="function"&&z.options.onselect(z,le,ge,G,ue),z.close()},z.open=function(){M.style.display="block"},z.close=function(){re&&clearTimeout(re),z.terms="",R.innerHTML="",M.style.display=""},z.isOpened=function(){return!!M.style.display},z.keydown=function(V){z.isOpened()&&(V.key=="Enter"?p!==null&&R.children[p]?(z.selectIndex(R.children[p]),V.preventDefault()):z.close():V.key==="ArrowUp"?(p!==null&&R.children[0]&&(R.children[p].classList.remove("selected"),!z.options.forceSelect&&p===0?p=null:(p=Math.max(0,p-1),R.children[p].classList.add("selected"))),V.preventDefault()):V.key==="ArrowDown"&&(p==null?p=-1:R.children[p].classList.remove("selected"),p<9&&R.children[p+1]&&p++,R.children[p].classList.add("selected"),V.preventDefault()))},z.keyup=function(V){if(!z.options.searchByNode&&z.options.input)if(z.options.input.tagName==="DIV")var G=z.options.input.innerText;else var G=z.options.input.value;else{var le=l.getNode();if(le)var G=le.innerText}if(typeof z.options.onbeforesearch=="function"){var ge=z.options.onbeforesearch(z,G);if(ge)G=ge;else if(ge===!1)return}z(G)},z.blur=function(V){z.close()},z.options.input&&(z.options.input.addEventListener("keyup",z.keyup),z.options.input.addEventListener("keydown",z.keydown),z.options.input.addEventListener("blur",z.blur));var R=document.createElement("div");return R.classList.add("jsearch_container"),R.onmousedown=s,M.appendChild(R),M.classList.add("jsearch"),M.search=z,z}function Wt(M,D){var p={};if(p.options={},p.currentImage=null,D&&(p.options=D),M.setAttribute("tabindex","900"),p.options.items=[],!M.classList.contains("jslider")){if(M.classList.add("jslider"),M.classList.add("unselectable"),p.options.height&&(M.style.minHeight=parseInt(p.options.height)+"px"),p.options.width&&(M.style.width=parseInt(p.options.width)+"px"),p.options.grid){M.classList.add("jslider-grid");var s=M.children.length;s>4&&M.setAttribute("data-total",s-4),M.setAttribute("data-number",s>4?4:s)}var H=document.createElement("div");if(H.classList.add("jslider-counter"),M.children.length>0)for(var ne=0;ne<M.children.length;ne++){p.options.items.push(M.children[ne]);var re=document.createElement("div");re.onclick=function(){var le=Array.prototype.slice.call(H.children).indexOf(this);p.show(p.currentImage=p.options.items[le])},H.appendChild(re)}var z=document.createElement("div");z.className="jslider-caption";var R=document.createElement("div"),V=document.createElement("div");V.className="jslider-close",V.innerHTML="",V.onclick=function(){p.close()},R.appendChild(z),R.appendChild(V)}p.updateCounter=function(le){for(var ge=0;ge<H.children.length;ge++)if(H.children[ge].classList.contains("jslider-counter-focus")){H.children[ge].classList.remove("jslider-counter-focus");break}H.children[le].classList.add("jslider-counter-focus")},p.show=function(le){if(!le)var le=M.children[0];M.classList.add("jslider-focus"),M.classList.remove("jslider-grid"),M.appendChild(R),M.appendChild(H);var ge=p.options.items.indexOf(le);p.updateCounter(ge);for(var ue=0;ue<M.children.length;ue++)M.children[ue].style.display="";le.style.display="block",le.previousElementSibling?M.classList.add("jslider-left"):M.classList.remove("jslider-left"),le.nextElementSibling&&le.nextElementSibling.tagName=="IMG"?M.classList.add("jslider-right"):M.classList.remove("jslider-right"),p.currentImage=le,p.currentImage.offsetHeight>p.currentImage.offsetWidth&&p.currentImage.classList.add("jslider-vertical"),R.children[0].innerText=p.currentImage.getAttribute("title")},p.open=function(){p.show(),typeof p.options.onopen=="function"&&p.options.onopen(M)},p.close=function(){M.classList.remove("jslider-focus"),M.classList.remove("jslider-left"),M.classList.remove("jslider-right"),p.options.grid&&M.classList.add("jslider-grid");for(var le=0;le<M.children.length;le++)M.children[le].style.display="";H.remove(),R.remove(),p.currentImage=null,typeof p.options.onclose=="function"&&p.options.onclose(M)},p.reset=function(){M.innerHTML=""},p.next=function(){var le=p.currentImage.nextElementSibling;le&&le.tagName==="IMG"&&p.show(p.currentImage.nextElementSibling)},p.prev=function(){p.currentImage.previousElementSibling&&p.show(p.currentImage.previousElementSibling)};var G=function(le){if(le.target.tagName=="IMG")p.show(le.target);else if(!le.target.classList.contains("jslider-close")&&!(le.target.parentNode.classList.contains("jslider-counter")||le.target.classList.contains("jslider-counter"))){var ge=le.offsetX||le.changedTouches[0].clientX;le.target.clientWidth-ge<40?p.next():ge<40&&p.prev()}};return"ontouchend"in document.documentElement?M.addEventListener("touchend",G):M.addEventListener("mouseup",G),M.addEventListener("swipeleft",function(le){p.next(),le.preventDefault(),le.stopPropagation()}),M.addEventListener("swiperight",function(le){p.prev(),le.preventDefault(),le.stopPropagation()}),M.addEventListener("keydown",function(le){le.which==27&&p.close()}),M.slider=p,p}function Dt(M,D){if(M.tags)return M.tags.setOptions(D,!0);var p={type:"tags"};p.options={};var s=function(){return!!(p.options.limit&&M.children.length>=p.options.limit)},H=null,ne=null;p.setOptions=function(ye,de){var Ce={value:"",limit:null,search:null,placeholder:null,validation:null,onbeforepaste:null,onbeforechange:null,onremoveitem:null,onlimit:null,onchange:null,onfocus:null,onblur:null,onload:null};for(var Y in Ce)ye&&ye.hasOwnProperty(Y)?p.options[Y]=ye[Y]:(typeof p.options[Y]>"u"||de===!0)&&(p.options[Y]=Ce[Y]);return p.options.placeholder?M.setAttribute("data-placeholder",p.options.placeholder):M.removeAttribute("data-placeholder"),M.placeholder=p.options.placeholder,p.setValue(p.options.value),V(),p.options.search?ne||(ne=document.createElement("div"),M.parentNode.insertBefore(ne,M.nextSibling),H=Mt(ne,{data:p.options.search,onselect:function(J,N,B){p.selectIndex(N,B)}})):ne&&(H=null,ne.remove(),ne=null),p},p.add=function(ye,de){if(typeof p.options.onbeforechange=="function"){var Ce=p.options.onbeforechange(M,p,p.options.value,ye);if(Ce===!1)return!1;Ce!=null&&(ye=Ce)}if(H&&H.close(),s())typeof p.options.onlimit=="function"?p.options.onlimit(p,p.options.limit):alert(o.translate("You reach the limit number of entries")+" "+p.options.limit);else{var Y=l.getNode();if(Y&&Y.parentNode&&Y.parentNode.classList.contains("jtags")&&Y.nextSibling&&!(Y.nextSibling.innerText&&Y.nextSibling.innerText.trim()))J=Y.nextSibling;else{if(M.lastChild&&(M.lastChild.innerText.trim()||M.removeChild(M.lastChild)),!ye||typeof ye=="string")var J=z(ye,ye,Y);else for(var N=0;N<=ye.length;N++)if(!s()){if(!ye[N]||typeof ye[N]=="string")var B=ye[N]||"",Z=null;else var B=ye[N].text,Z=ye[N].value;var J=z(B,Z)}R()}de&&re(J)}},p.setLimit=function(ye){p.options.limit=ye;for(var de=M.children.length-ye;M.children.length>ye;)M.removeChild(M.lastChild)},p.remove=function(ye){ye.parentNode.removeChild(ye),M.children.length?R():p.add("",!0),typeof p.options.onremoveitem=="function"&&p.options.onremoveitem(M,p,ye)},p.getData=function(){for(var ye=[],de=0;de<M.children.length;de++){var Ce=M.children[de].innerText.replace(`
`,""),Y=M.children[de].getAttribute("data-value");Y||(Y=Ce),(Ce||Y)&&ye.push({text:Ce,value:Y})}return ye},p.getValue=function(ye){var de=null;if(ye!=null)de=M.children[ye].getAttribute("data-value"),de||(de=M.children[ye].innerText.replace(`
`,""));else{for(var Ce=[],Y=0;Y<M.children.length;Y++)de=M.children[Y].innerText.replace(`
`,""),de&&Ce.push(p.getValue(Y));de=Ce.join(",")}return de},p.setValue=function(ye){if(!ye)p.reset();else if(M.value!=ye)if(Array.isArray(ye))p.add(ye);else{var de=(""+ye).trim(),Ce=le(de);M.innerHTML="",p.add(Ce)}},p.reset=function(){M.classList.add("jtags-empty"),M.innerHTML="<div></div>",R()},p.isValid=function(){for(var ye=0,de=0;de<M.children.length;de++)M.children[de].classList.contains("jtags_error")&&ye++;return ye==0},p.selectIndex=function(ye,de){var Ce=l.getNode();Ce&&(Ce.innerText=ye,de&&Ce.setAttribute("data-value",de),Ce.classList.remove("jtags_error"),s()||p.add("",!0))},p.search=function(ye){var de=ye.innerText},p.destroy=function(){M.removeEventListener("mouseup",Te),M.removeEventListener("keydown",ue),M.removeEventListener("keyup",we),M.removeEventListener("paste",Se),M.removeEventListener("focus",Oe),M.removeEventListener("blur",Xe),M.parentNode.removeChild(M)};var re=function(ye){if(M.children.length){var de=document.createRange(),Ce=window.getSelection();if(!ye)var ye=M.childNodes[M.childNodes.length-1];de.setStart(ye,ye.length),de.collapse(!0),Ce.removeAllRanges(),Ce.addRange(de),M.scrollLeft=M.scrollWidth}},z=function(ye,de,Ce){var Y=document.createElement("div");return Y.textContent=ye||"",de&&Y.setAttribute("data-value",de),Ce&&Ce.parentNode.classList.contains("jtags")?M.insertBefore(Y,Ce.nextSibling):M.appendChild(Y),Y},R=function(){var ye=p.getValue();ye!=p.options.value&&(p.options.value=ye,typeof p.options.onchange=="function"&&p.options.onchange(M,p,p.options.value),M.value!=p.options.value&&(M.value=p.options.value,typeof M.oninput=="function"&&M.oninput({type:"input",target:M,value:M.value}))),V()},V=function(){for(var ye=0;ye<M.children.length;ye++)M.children[ye].tagName==="DIV"&&(p.getValue(ye)?(M.children[ye].classList.add("jtags_label"),typeof p.options.validation=="function"&&p.getValue(ye)?p.options.validation(M.children[ye],M.children[ye].innerText,M.children[ye].getAttribute("data-value"))?M.children[ye].classList.remove("jtags_error"):M.children[ye].classList.add("jtags_error"):M.children[ye].classList.remove("jtags_error")):M.children[ye].classList.remove("jtags_label"));G()},G=function(){M.innerText.trim()?M.classList.remove("jtags-empty"):(!M.children.length||M.children[0].tagName==="BR")&&(M.innerHTML="",re(z()))},le=function(ye){var de=[],Ce="";if(ye=ye.trim(),ye){for(var Y=0;Y<ye.length;Y++)ye[Y]==","||ye[Y]==";"||ye[Y]==`
`?Ce&&(de.push(Ce.trim()),Ce=""):Ce+=ye[Y];Ce&&de.push(Ce)}return de},ge=0,ue=function(ye){if(ge=window.getSelection().anchorOffset,G(),ye.key==="Tab"||ye.key===";"||ye.key===","){var de=window.getSelection().anchorOffset;de>1&&(s()?typeof p.options.onlimit=="function"&&p.options.onlimit(p,p.options.limit):p.add("",!0)),ye.preventDefault()}else if(ye.key=="Enter"){if(!H||!H.isOpened()){var de=window.getSelection().anchorOffset;de>1&&(s()||p.add("",!0)),ye.preventDefault()}}else ye.key=="Backspace"&&M.children.length==1&&window.getSelection().anchorOffset<1&&ye.preventDefault();H&&H.keydown(ye),G()},we=function(ye){if(ye.which==39){var de=window.getSelection().anchorOffset;de>1&&de==ge&&p.add("",!0)}else ye.which==13||ye.which==38||ye.which==40?ye.preventDefault():H&&H.keyup(ye);V()},Se=function(ye){if(ye.clipboardData||ye.originalEvent.clipboardData)var de=(ye.originalEvent||ye).clipboardData.getData("text/plain");else if(window.clipboardData)var de=window.clipboardData.getData("Text");var Ce=le(de);if(typeof p.options.onbeforepaste=="function"){var Y=p.options.onbeforepaste(M,p,Ce);if(Y===!1)return ye.preventDefault(),!1;Y&&(Ce=Y)}Ce.length>1?(p.add(Ce,!0),ye.preventDefault()):Ce[0]&&(document.execCommand("insertText",!1,Ce[0]),ye.preventDefault())},Te=function(ye){if(ye.target.parentNode&&ye.target.parentNode.classList.contains("jtags")&&(ye.target.classList.contains("jtags_label")||ye.target.classList.contains("jtags_error"))){var de=ye.target.getBoundingClientRect();de.width-(ye.clientX-de.left)<16&&p.remove(ye.target)}ye.target==M&&re()},Oe=function(){M.classList.contains("jtags-focus")||((!M.children.length||p.getValue(M.children.length-1))&&(s()||z("")),typeof p.options.onfocus=="function"&&p.options.onfocus(M,p,p.getValue()),M.classList.add("jtags-focus"))},Xe=function(){if(M.classList.contains("jtags-focus")){H&&H.close();for(var ye=0;ye<M.children.length-1;ye++)p.getValue(ye)||M.removeChild(M.children[ye]);R(),M.classList.remove("jtags-focus"),typeof p.options.onblur=="function"&&p.options.onblur(M,p,p.getValue())}},Ye=function(){"touchend"in document.documentElement?M.addEventListener("touchend",Te):M.addEventListener("mouseup",Te),M.addEventListener("keydown",ue),M.addEventListener("keyup",we),M.addEventListener("paste",Se),M.addEventListener("focus",Oe),M.addEventListener("blur",Xe),M.setAttribute("contenteditable",!0),M.classList.add("jtags"),p.setOptions(D),typeof p.options.onload=="function"&&p.options.onload(M,p),M.change=p.setValue,M.val=function(ye){if(ye===void 0)return p.getValue();p.setValue(ye)},M.tags=p};return Ye(),p}function St(M,D){var p={};p.options={};var s={type:"image",extension:"*",input:!1,minWidth:!1,maxWidth:null,maxHeight:null,maxJpegSizeBytes:null,onchange:null,multiple:!1,remoteParser:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];p.options.multiple==!0&&M.setAttribute("data-multiple",!0),M.content=[],M.classList.add("jupload"),p.options.input==!0&&M.classList.add("input"),p.add=function(V){if(p.options.multiple==!1&&(M.content=[],M.innerText=""),p.options.type=="image"){var G=document.createElement("img");G.setAttribute("src",V.file),G.setAttribute("tabindex",-1),M.getAttribute("name")||(G.className="jfile",G.content=V),M.appendChild(G)}else{if(V.name)var le=V.name;else var le=V.file;var ge=document.createElement("div");ge.innerText=le||p.options.type,ge.classList.add("jupload-item"),ge.setAttribute("tabindex",-1),M.appendChild(ge)}V.content&&(V.file=l.guid()),M.content.push(V),typeof p.options.onchange=="function"&&p.options.onchange(M,V)},p.addFromFile=function(V){var G=V.type.split("/");if(G[0]==p.options.type){var le=new FileReader;le.addEventListener("load",function(ge){var ue={file:ge.srcElement.result,extension:V.name.substr(V.name.lastIndexOf(".")+1),name:V.name,size:V.size,lastmodified:V.lastModified,content:ge.srcElement.result};p.add(ue)}),le.readAsDataURL(V)}else alert(o.translate("This extension is not allowed"))},p.addFromUrl=function(V){if(V.substr(0,4)!="data"&&!p.options.remoteParser)console.error("remoteParser not defined in your initialization");else if(V.substr(0,4)=="data"){var G=V.split(";");G=G[0].split("/");var le=G[0].replace("data:","");if(le==p.options.type){var ge={file:V,name:"",extension:G[1],content:V};p.add(ge)}else alert(p.options.text.extensionNotAllowed)}else{var G=V.substr(V.lastIndexOf(".")+1);V=p.options.remoteParser+V,w({url:V,type:"GET",dataType:"blob",success:function(we){}})}};var ne=function(V,G){for(var le=.92,ge=null,ue=V.toDataURL(G,le);p.options.maxJpegSizeBytes&&G==="image/jpeg"&&ue.length>p.options.maxJpegSizeBytes&&ue.length!==ge;)le*=.9,ge=ue.length,ue=V.toDataURL(G,le);return ue},re=p.options.type+"/"+p.options.extension,z=document.createElement("input");z.type="file",z.setAttribute("accept",re),z.onchange=function(){for(var V=0;V<this.files.length;V++)p.addFromFile(this.files[V])},p.options.multiple==!0&&z.setAttribute("multiple",!0);var R=null;return M.addEventListener("click",function(V){R=null,!M.children.length||V.target===M?l.click(z):V.target.parentNode==M&&(R=V.target)}),M.addEventListener("dblclick",function(V){l.click(z)}),M.addEventListener("dragenter",function(V){M.style.border="1px dashed #000"}),M.addEventListener("dragleave",function(V){M.style.border="1px solid #eee"}),M.addEventListener("dragstop",function(V){M.style.border="1px solid #eee"}),M.addEventListener("dragover",function(V){V.preventDefault()}),M.addEventListener("keydown",function(V){if(R&&V.which==46){var G=Array.prototype.indexOf.call(M.children,R);G>=0&&(M.content.splice(G,1),R.remove(),R=null)}}),M.addEventListener("drop",function(V){V.preventDefault(),V.stopPropagation();var G=(V.originalEvent||V).dataTransfer.getData("text/html"),le=(V.originalEvent||V).dataTransfer.files;if(le.length)for(var ge=0;ge<V.dataTransfer.files.length;ge++)p.addFromFile(V.dataTransfer.files[ge]);else if(G){p.options.multiple==!1&&(M.innerText="");let ue=[];if(ke(G,ue),ue.length)for(var ge=0;ge<ue.length;ge++)p.addFromUrl(ue[ge])}return M.style.border="1px solid #eee",!1}),M.val=function(V){if(V===void 0)return M.content&&M.content.length?M.content:null;if(M.innerText="",M.content=[],V)if(Array.isArray(V))for(var G=0;G<V.length;G++)typeof V[G]=="string"?p.add({file:V[G]}):p.add(V[G]);else typeof V=="string"&&p.add({file:V})},M.upload=M.image=p,p}var jt=c(195),Ot=c.n(jt),ut={...o,...l,version:"5.13.3",setExtensions:function(M){if(typeof M=="object")for(var D=Object.keys(M),p=0;p<D.length;p++)ut[D[p]]=M[D[p]]},tracking:A,path:h,sorting:u,lazyLoading:g,ajax:w,animation:L,calendar:oe,color:ie,contextmenu:q,dropdown:De,editor:ze,floating:Re,form:et,mask:W,modal:at,notification:Vt,palette:te,picker:ve,progressbar:_t,rating:Ut,search:Mt,slider:Wt,tabs:pe,tags:Dt,toolbar:Me,upload:St,validations:Ve};ut.image=St,ut.image.create=function(M){var D=document.createElement("img");return D.setAttribute("src",M.file),D.className="jfile",D.setAttribute("tabindex",-1),D.content=M,D},ut.tracker=et,ut.loading=L.loading,ut.sha512=Ot(),typeof document<"u"&&function(){if(typeof window.jSuitesStateControl>"u")window.jSuitesStateControl=[];else return;let M=function(de,Ce){return de[Ce.type]&&de[Ce.type]==Ce||de.component&&de.component==Ce?!0:de.parentNode?M(de.parentNode,Ce):!1},D=function(de){let Ce=window.jSuitesStateControl;if(Ce&&Ce.length>0)for(let Y=0;Y<Ce.length;Y++)Ce[Y]&&!M(de,Ce[Y])&&Ce[Y].close()},p=15,s=null,H=!1,ne={x:null,y:null},re=document.createElement("div");re.classList.add("jtooltip");let z=function(de){return de&&(de.shadowRoot||de.tagName&&de.tagName.includes("-"))},R=function(de){let Ce,Y,J=de.path||de.composedPath&&de.composedPath();return J?(Y=J[0],Y&&z(Y)&&!Y.shadowRoot&&de.toElement&&(Y=de.toElement)):(de.target&&z(de.target)?Ce=de.target.shadowRoot:Ce=document,Y=Ce.elementFromPoint(x,y)),Y},V=function(de){if(de.changedTouches&&de.changedTouches[0])var Ce=de.changedTouches[0].clientX,Y=de.changedTouches[0].clientY;else var Ce=de.clientX,Y=de.clientY;let J=R(de),N=J&&J.tagName==="DIV"&&J.getAttribute("contentEditable"),B=ut.findElement(J,"jpanel");if(B&&!B.classList.contains("readonly")&&!N){let Z=B.getBoundingClientRect(),he=0;B.style.rotate&&(he=parseFloat(B.style.rotate));let se="move";J.getAttribute("data-action")?se=J.getAttribute("data-action"):B.style.cursor?se="resize":B.style.cursor="move",H={action:se,a:he,e:B,x:Ce,y:Y,l:Z.left,t:Z.top,b:Z.bottom,r:Z.right,w:Z.width,h:Z.height,d:B.style.cursor,actioned:!1},B.style.width||(B.style.width=Z.width+"px"),B.style.height||(B.style.height=Z.height+"px")}else H=!1;D(J),Se(de)},G=function(de,Ce,Y,J,N,B){let Z=Y-de,he=J-Ce,se=N-de,K=B-Ce,Ee=Math.atan2(he,Z),Q=Math.atan2(K,se)-Ee;return Q=Q*(180/Math.PI),Q<0&&(Q+=360),Q},le=function(de){H&&H.e&&(typeof H.e.refresh=="function"&&ne.actioned&&H.e.refresh(),H.e.style.cursor=""),ne={x:null,y:null},H=!1},ge=function(de){if(H){let B=de.clientX||de.pageX,Z=de.clientY||de.pageY;if(ne.x==null&&ne.y==null&&(ne.x=B,ne.y=Z),H.action==="move"){var Ce=B-ne.x,Y=Z-ne.y,J=H.e.offsetTop+Y,N=H.e.offsetLeft+Ce;H.e.style.top=J+"px",H.e.style.left=N+"px",typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("position",J,N))}else if(H.action==="rotate"){let he=H.l+H.w/2,se=H.t+H.h/2,K=G(he,se,H.x,H.y,B,Z);K=K+H.a%360,K=Math.round(K/2)*2,H.e.style.rotate=`${K}deg`,typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("rotate",K))}else if(H.action==="resize"){let he=null,se=null,K=null,Ee=null;H.d=="e-resize"||H.d=="ne-resize"||H.d=="se-resize"?(K=H.e.offsetWidth+(B-ne.x),de.shiftKey&&(Ee=H.e.offsetHeight+(B-ne.x)*(H.e.offsetHeight/H.e.offsetWidth))):(H.d==="w-resize"||H.d=="nw-resize"||H.d=="sw-resize")&&(se=H.e.offsetLeft+(B-ne.x),K=H.e.offsetLeft+H.e.offsetWidth-se,de.shiftKey&&(Ee=H.e.offsetHeight-(B-ne.x)*(H.e.offsetHeight/H.e.offsetWidth))),H.d=="s-resize"||H.d=="se-resize"||H.d=="sw-resize"?Ee||(Ee=H.e.offsetHeight+(Z-ne.y)):(H.d==="n-resize"||H.d=="ne-resize"||H.d=="nw-resize")&&(he=H.e.offsetTop+(Z-ne.y),Ee=H.e.offsetTop+H.e.offsetHeight-he),he&&(H.e.style.top=he+"px"),se&&(H.e.style.left=se+"px"),K&&(H.e.style.width=K+"px"),Ee&&(H.e.style.height=Ee+"px"),typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("dimensions",K,Ee))}ne.x=B,ne.y=Z}else{let B=R(de),Z=ut.findElement(B,"jpanel");if(Z){if(Z.classList.contains("jpanel-controls")){let se=B.getAttribute("data-position");se?Z.style.cursor=se:Z.style.cursor=""}else if(Z.getAttribute("tabindex")){let se=Z.getBoundingClientRect();de.clientY-se.top<p?se.width-(de.clientX-se.left)<p?Z.style.cursor="ne-resize":de.clientX-se.left<p?Z.style.cursor="nw-resize":Z.style.cursor="n-resize":se.height-(de.clientY-se.top)<p?se.width-(de.clientX-se.left)<p?Z.style.cursor="se-resize":de.clientX-se.left<p?Z.style.cursor="sw-resize":Z.style.cursor="s-resize":se.width-(de.clientX-se.left)<p?Z.style.cursor="e-resize":de.clientX-se.left<p?Z.style.cursor="w-resize":Z.style.cursor=""}}}},ue=["n","ne","e","se","s","sw","w","nw","rotate"];ue.forEach(function(de,Ce){ue[Ce]=document.createElement("div"),ue[Ce].classList.add("jpanel-action"),de==="rotate"?ue[Ce].setAttribute("data-action","rotate"):(ue[Ce].setAttribute("data-action","resize"),ue[Ce].setAttribute("data-position",de+"-resize"))});let we,Se=function(de){let Ce=R(de),Y=ut.findElement(Ce,"jpanel");Y&&!Y.classList.contains("readonly")&&Y.classList.contains("jpanel-controls")?(Y.append(...ue),Y.classList.contains("jpanel-rotate")||ue[ue.length-1].remove(),we=Y):Te(de)},Te=function(de){we&&(ue.forEach(function(Ce){Ce.remove()}),we=null)},Oe=function(de){var Y=R(de).getAttribute("data-tooltip");if(Y){if(re.innerText=Y,de.changedTouches&&de.changedTouches[0])var J=de.changedTouches[0].clientX,N=de.changedTouches[0].clientY;else var J=de.clientX,N=de.clientY;re.style.top=N+"px",re.style.left=J+"px",document.body.appendChild(re)}else re.innerText&&(re.innerText="",document.body.removeChild(re))},Xe=function(de){var Ce=document.activeElement;if(Ce&&typeof Ce.contextmenu=="function")Ce.contextmenu(de),de.preventDefault(),de.stopImmediatePropagation();else if(Ce=ut.findElement(de.target,function(J){return J.tagName&&J.getAttribute("aria-contextmenu-id")}),Ce){var Y=document.querySelector("#"+Ce);Y?(Y.contextmenu.open(de),de.preventDefault(),de.stopImmediatePropagation()):console.error("JSUITES: contextmenu id not found: "+Ce)}},Ye=function(de){let Ce=document.activeElement;Ce&&de.key==="Delete"&&typeof Ce.delete=="function"&&(Ce.delete(),de.preventDefault(),de.stopImmediatePropagation());let Y=window.jSuitesStateControl;Y&&Y.length>0&&(Ce=Y[Y.length-1],Ce&&de.key==="Escape"&&typeof Ce.isOpened=="function"&&typeof Ce.close=="function"&&Ce.isOpened()&&(Ce.close(),de.preventDefault(),de.stopImmediatePropagation()))},ye=function(de){(de.target.getAttribute("data-mask")||de.target.mask)&&ut.mask(de)};document.addEventListener("focusin",Se),document.addEventListener("mouseup",le),document.addEventListener("mousedown",V),document.addEventListener("mousemove",ge),document.addEventListener("mouseover",Oe),document.addEventListener("keydown",Ye),document.addEventListener("contextmenu",Xe),document.addEventListener("input",ye)}();var gt=ut})(),n=E.default})(),n}))});var Hn=hn((wn,jn)=>{(function(n,f){typeof wn=="object"&&typeof jn<"u"?jn.exports=f():typeof define=="function"&&define.amd?define(f):n.formula=f()})(wn,(function(){var n;return(function(){var f={765:function(_,v){var o;o=function(m){m.version="1.0.2";var A=Math;function T(ee,q){for(var me=0,De=0;me<ee.length;++me)De=q*De+ee[me];return De}function l(ee,q,me,De,ve){if(q===0)return me;if(q===1)return De;for(var Me=2/ee,Ue=De,F=1;F<q;++F)Ue=De*F*Me+ve*me,me=De,De=Ue;return Ue}function a(ee,q,me,De,ve){return function(Me,Ue){if(De){if(Me===0)return De==1?-1/0:1/0;if(Me<0)return NaN}return Ue===0?ee(Me):Ue===1?q(Me):Ue<0?NaN:l(Me,Ue|=0,ee(Me),q(Me),ve)}}var h,u,g,b,w,j,L,I,k,O,W,P,oe,fe=(function(){var ee=.636619772,q=[57568490574,-13362590354,6516196407e-1,-1121442418e-2,77392.33017,-184.9052456].reverse(),me=[57568490411,1029532985,9494680718e-3,59272.64853,267.8532712,1].reverse(),De=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),ve=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934935152e-16].reverse();function Me(ke){var Ae=0,ze=0,_e=0,Re=ke*ke;if(ke<8)Ae=(ze=T(q,Re))/(_e=T(me,Re));else{var We=ke-.785398164;ze=T(De,Re=64/Re),_e=T(ve,Re),Ae=A.sqrt(ee/ke)*(A.cos(We)*ze-A.sin(We)*_e*8/ke)}return Ae}var Ue=[72362614232,-7895059235,2423968531e-1,-2972611439e-3,15704.4826,-30.16036606].reverse(),F=[144725228442,2300535178,1858330474e-2,99447.43394,376.9991397,1].reverse(),be=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),Be=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse();function $e(ke){var Ae=0,ze=0,_e=0,Re=ke*ke,We=A.abs(ke)-2.356194491;return Math.abs(ke)<8?Ae=(ze=ke*T(Ue,Re))/(_e=T(F,Re)):(ze=T(be,Re=64/Re),_e=T(Be,Re),Ae=A.sqrt(ee/A.abs(ke))*(A.cos(We)*ze-A.sin(We)*_e*8/A.abs(ke)),ke<0&&(Ae=-Ae)),Ae}return function ke(Ae,ze){if(ze=Math.round(ze),!isFinite(Ae))return isNaN(Ae)?Ae:0;if(ze<0)return(ze%2?-1:1)*ke(Ae,-ze);if(Ae<0)return(ze%2?-1:1)*ke(-Ae,ze);if(ze===0)return Me(Ae);if(ze===1)return $e(Ae);if(Ae===0)return 0;var _e=0;if(Ae>ze)_e=l(Ae,ze,Me(Ae),$e(Ae),-1);else{for(var Re=!1,We=0,Ve=0,Ze=1,et=0,ct=2/Ae,at=2*A.floor((ze+A.floor(A.sqrt(40*ze)))/2);at>0;at--)et=at*ct*Ze-We,We=Ze,Ze=et,A.abs(Ze)>1e10&&(Ze*=1e-10,We*=1e-10,_e*=1e-10,Ve*=1e-10),Re&&(Ve+=Ze),Re=!Re,at==ze&&(_e=We);_e/=Ve=2*Ve-Ze}return _e}})(),te=(h=.636619772,u=[-2957821389,7062834065,-5123598036e-1,1087988129e-2,-86327.92757,228.4622733].reverse(),g=[40076544269,7452499648e-1,7189466438e-3,47447.2647,226.1030244,1].reverse(),b=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),w=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934945152e-16].reverse(),j=[-4900604943e3,127527439e4,-51534381390,7349264551e-1,-4237922726e-3,8511.937935].reverse(),L=[249958057e5,424441966400,3733650367,2245904002e-2,102042.605,354.9632885,1].reverse(),I=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),k=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse(),a((function(ee){var q=0,me=0,De=0,ve=ee*ee,Me=ee-.785398164;return ee<8?q=(me=T(u,ve))/(De=T(g,ve))+h*fe(ee,0)*A.log(ee):(me=T(b,ve=64/ve),De=T(w,ve),q=A.sqrt(h/ee)*(A.sin(Me)*me+A.cos(Me)*De*8/ee)),q}),(function(ee){var q=0,me=0,De=0,ve=ee*ee,Me=ee-2.356194491;return ee<8?q=(me=ee*T(j,ve))/(De=T(L,ve))+h*(fe(ee,1)*A.log(ee)-1/ee):(me=T(I,ve=64/ve),De=T(k,ve),q=A.sqrt(h/ee)*(A.sin(Me)*me+A.cos(Me)*De*8/ee)),q}),0,1,-1)),pe=(O=[1,3.5156229,3.0899424,1.2067492,.2659732,.0360768,.0045813].reverse(),W=[.39894228,.01328592,.00225319,-.00157565,.00916281,-.02057706,.02635537,-.01647633,.00392377].reverse(),P=[.5,.87890594,.51498869,.15084934,.02658733,.00301532,32411e-8].reverse(),oe=[.39894228,-.03988024,-.00362018,.00163801,-.01031555,.02282967,-.02895312,.01787654,-.00420059].reverse(),function ee(q,me){if((me=Math.round(me))===0)return(function(Be){return Be<=3.75?T(O,Be*Be/14.0625):A.exp(A.abs(Be))/A.sqrt(A.abs(Be))*T(W,3.75/A.abs(Be))})(q);if(me===1)return(function(Be){return Be<3.75?Be*T(P,Be*Be/14.0625):(Be<0?-1:1)*A.exp(A.abs(Be))/A.sqrt(A.abs(Be))*T(oe,3.75/A.abs(Be))})(q);if(me<0)return NaN;if(A.abs(q)===0)return 0;if(q==1/0)return 1/0;var De,ve=0,Me=2/A.abs(q),Ue=0,F=1,be=0;for(De=2*A.round((me+A.round(A.sqrt(40*me)))/2);De>0;De--)be=De*Me*F+Ue,Ue=F,F=be,A.abs(F)>1e10&&(F*=1e-10,Ue*=1e-10,ve*=1e-10),De==me&&(ve=Ue);return ve*=ee(q,0)/F,q<0&&me%2?-ve:ve}),ie=(function(){var ee=[-.57721566,.4227842,.23069756,.0348859,.00262698,1075e-7,74e-7].reverse(),q=[1.25331414,-.07832358,.02189568,-.01062446,.00587872,-.0025154,53208e-8].reverse(),me=[1,.15443144,-.67278579,-.18156897,-.01919402,-.00110404,-4686e-8].reverse(),De=[1.25331414,.23498619,-.0365562,.01504268,-.00780353,.00325614,-68245e-8].reverse();return a((function(ve){return ve<=2?-A.log(ve/2)*pe(ve,0)+T(ee,ve*ve/4):A.exp(-ve)/A.sqrt(ve)*T(q,2/ve)}),(function(ve){return ve<=2?A.log(ve/2)*pe(ve,1)+1/ve*T(me,ve*ve/4):A.exp(-ve)/A.sqrt(ve)*T(De,2/ve)}),0,2,1)})();m.besselj=fe,m.bessely=te,m.besseli=pe,m.besselk=ie},o(typeof DO_NOT_EXPORT_BESSEL>"u"?v:{})},162:function(_){var v;_.exports=(v=(function(o,m){var A=Array.prototype.concat,T=Array.prototype.slice,l=Object.prototype.toString;function a(k,O){var W=k>O?k:O;return o.pow(10,17-~~(o.log(W>0?W:-W)*o.LOG10E))}var h=Array.isArray||function(k){return l.call(k)==="[object Array]"};function u(k){return l.call(k)==="[object Function]"}function g(k){return typeof k=="number"&&k-k==0}function b(){return new b._init(arguments)}function w(){return 0}function j(){return 1}function L(k,O){return k===O?1:0}b.fn=b.prototype,b._init=function(k){if(h(k[0]))if(h(k[0][0])){u(k[1])&&(k[0]=b.map(k[0],k[1]));for(var O=0;O<k[0].length;O++)this[O]=k[0][O];this.length=k[0].length}else this[0]=u(k[1])?b.map(k[0],k[1]):k[0],this.length=1;else if(g(k[0]))this[0]=b.seq.apply(null,k),this.length=1;else{if(k[0]instanceof b)return b(k[0].toArray());this[0]=[],this.length=1}return this},b._init.prototype=b.prototype,b._init.constructor=b,b.utils={calcRdx:a,isArray:h,isFunction:u,isNumber:g,toVector:function(k){return A.apply([],k)}},b._random_fn=o.random,b.setRandom=function(k){if(typeof k!="function")throw new TypeError("fn is not a function");b._random_fn=k},b.extend=function(k){var O,W;if(arguments.length===1){for(W in k)b[W]=k[W];return this}for(O=1;O<arguments.length;O++)for(W in arguments[O])k[W]=arguments[O][W];return k},b.rows=function(k){return k.length||1},b.cols=function(k){return k[0].length||1},b.dimensions=function(k){return{rows:b.rows(k),cols:b.cols(k)}},b.row=function(k,O){return h(O)?O.map((function(W){return b.row(k,W)})):k[O]},b.rowa=function(k,O){return b.row(k,O)},b.col=function(k,O){if(h(O)){var W=b.arange(k.length).map((function(){return new Array(O.length)}));return O.forEach((function(fe,te){b.arange(k.length).forEach((function(pe){W[pe][te]=k[pe][fe]}))})),W}for(var P=new Array(k.length),oe=0;oe<k.length;oe++)P[oe]=[k[oe][O]];return P},b.cola=function(k,O){return b.col(k,O).map((function(W){return W[0]}))},b.diag=function(k){for(var O=b.rows(k),W=new Array(O),P=0;P<O;P++)W[P]=[k[P][P]];return W},b.antidiag=function(k){for(var O=b.rows(k)-1,W=new Array(O),P=0;O>=0;O--,P++)W[P]=[k[P][O]];return W},b.transpose=function(k){var O,W,P,oe,fe,te=[];for(h(k[0])||(k=[k]),W=k.length,P=k[0].length,fe=0;fe<P;fe++){for(O=new Array(W),oe=0;oe<W;oe++)O[oe]=k[oe][fe];te.push(O)}return te.length===1?te[0]:te},b.map=function(k,O,W){var P,oe,fe,te,pe;for(h(k[0])||(k=[k]),oe=k.length,fe=k[0].length,te=W?k:new Array(oe),P=0;P<oe;P++)for(te[P]||(te[P]=new Array(fe)),pe=0;pe<fe;pe++)te[P][pe]=O(k[P][pe],P,pe);return te.length===1?te[0]:te},b.cumreduce=function(k,O,W){var P,oe,fe,te,pe;for(h(k[0])||(k=[k]),oe=k.length,fe=k[0].length,te=W?k:new Array(oe),P=0;P<oe;P++)for(te[P]||(te[P]=new Array(fe)),fe>0&&(te[P][0]=k[P][0]),pe=1;pe<fe;pe++)te[P][pe]=O(te[P][pe-1],k[P][pe]);return te.length===1?te[0]:te},b.alter=function(k,O){return b.map(k,O,!0)},b.create=function(k,O,W){var P,oe,fe=new Array(k);for(u(O)&&(W=O,O=k),P=0;P<k;P++)for(fe[P]=new Array(O),oe=0;oe<O;oe++)fe[P][oe]=W(P,oe);return fe},b.zeros=function(k,O){return g(O)||(O=k),b.create(k,O,w)},b.ones=function(k,O){return g(O)||(O=k),b.create(k,O,j)},b.rand=function(k,O){return g(O)||(O=k),b.create(k,O,b._random_fn)},b.identity=function(k,O){return g(O)||(O=k),b.create(k,O,L)},b.symmetric=function(k){var O,W,P=k.length;if(k.length!==k[0].length)return!1;for(O=0;O<P;O++)for(W=0;W<P;W++)if(k[W][O]!==k[O][W])return!1;return!0},b.clear=function(k){return b.alter(k,w)},b.seq=function(k,O,W,P){u(P)||(P=!1);var oe,fe=[],te=a(k,O),pe=(O*te-k*te)/((W-1)*te),ie=k;for(oe=0;ie<=O&&oe<W;ie=(k*te+pe*te*++oe)/te)fe.push(P?P(ie,oe):ie);return fe},b.arange=function(k,O,W){var P,oe=[];if(W=W||1,O===m&&(O=k,k=0),k===O||W===0)return[];if(k<O&&W<0)return[];if(k>O&&W>0)return[];if(W>0)for(P=k;P<O;P+=W)oe.push(P);else for(P=k;P>O;P+=W)oe.push(P);return oe},b.slice=(function(){function k(O,W,P,oe){var fe,te=[],pe=O.length;if(W===m&&P===m&&oe===m)return b.copy(O);if(oe=oe||1,(W=(W=W||0)>=0?W:pe+W)===(P=(P=P||O.length)>=0?P:pe+P)||oe===0)return[];if(W<P&&oe<0)return[];if(W>P&&oe>0)return[];if(oe>0)for(fe=W;fe<P;fe+=oe)te.push(O[fe]);else for(fe=W;fe>P;fe+=oe)te.push(O[fe]);return te}return function(O,W){var P,oe;return g((W=W||{}).row)?g(W.col)?O[W.row][W.col]:k(b.rowa(O,W.row),(P=W.col||{}).start,P.end,P.step):g(W.col)?k(b.cola(O,W.col),(oe=W.row||{}).start,oe.end,oe.step):(oe=W.row||{},P=W.col||{},k(O,oe.start,oe.end,oe.step).map((function(fe){return k(fe,P.start,P.end,P.step)})))}})(),b.sliceAssign=function(k,O,W){var P,oe;if(g(O.row)){if(g(O.col))return k[O.row][O.col]=W;O.col=O.col||{},O.col.start=O.col.start||0,O.col.end=O.col.end||k[0].length,O.col.step=O.col.step||1,P=b.arange(O.col.start,o.min(k.length,O.col.end),O.col.step);var fe=O.row;return P.forEach((function(pe,ie){k[fe][pe]=W[ie]})),k}if(g(O.col)){O.row=O.row||{},O.row.start=O.row.start||0,O.row.end=O.row.end||k.length,O.row.step=O.row.step||1,oe=b.arange(O.row.start,o.min(k[0].length,O.row.end),O.row.step);var te=O.col;return oe.forEach((function(pe,ie){k[pe][te]=W[ie]})),k}return W[0].length===m&&(W=[W]),O.row.start=O.row.start||0,O.row.end=O.row.end||k.length,O.row.step=O.row.step||1,O.col.start=O.col.start||0,O.col.end=O.col.end||k[0].length,O.col.step=O.col.step||1,oe=b.arange(O.row.start,o.min(k.length,O.row.end),O.row.step),P=b.arange(O.col.start,o.min(k[0].length,O.col.end),O.col.step),oe.forEach((function(pe,ie){P.forEach((function(ee,q){k[pe][ee]=W[ie][q]}))})),k},b.diagonal=function(k){var O=b.zeros(k.length,k.length);return k.forEach((function(W,P){O[P][P]=W})),O},b.copy=function(k){return k.map((function(O){return g(O)?O:O.map((function(W){return W}))}))};var I=b.prototype;return I.length=0,I.push=Array.prototype.push,I.sort=Array.prototype.sort,I.splice=Array.prototype.splice,I.slice=Array.prototype.slice,I.toArray=function(){return this.length>1?T.call(this):T.call(this)[0]},I.map=function(k,O){return b(b.map(this,k,O))},I.cumreduce=function(k,O){return b(b.cumreduce(this,k,O))},I.alter=function(k){return b.alter(this,k),this},(function(k){for(var O=0;O<k.length;O++)(function(W){I[W]=function(P){var oe,fe=this;return P?(setTimeout((function(){P.call(fe,I[W].call(fe))})),this):(oe=b[W](this),h(oe)?b(oe):oe)}})(k[O])})("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")),(function(k){for(var O=0;O<k.length;O++)(function(W){I[W]=function(P,oe){var fe=this;return oe?(setTimeout((function(){oe.call(fe,I[W].call(fe,P))})),this):b(b[W](this,P))}})(k[O])})("row col".split(" ")),(function(k){for(var O=0;O<k.length;O++)(function(W){I[W]=function(){return b(b[W].apply(null,arguments))}})(k[O])})("create zeros ones rand identity".split(" ")),b})(Math),(function(o,m){var A=o.utils.isFunction;function T(h,u){return h-u}function l(h,u,g){return m.max(u,m.min(h,g))}o.sum=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g];return u},o.sumsqrd=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g]*h[g];return u},o.sumsqerr=function(h){for(var u,g=o.mean(h),b=0,w=h.length;--w>=0;)b+=(u=h[w]-g)*u;return b},o.sumrow=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g];return u},o.product=function(h){for(var u=1,g=h.length;--g>=0;)u*=h[g];return u},o.min=function(h){for(var u=h[0],g=0;++g<h.length;)h[g]<u&&(u=h[g]);return u},o.max=function(h){for(var u=h[0],g=0;++g<h.length;)h[g]>u&&(u=h[g]);return u},o.unique=function(h){for(var u={},g=[],b=0;b<h.length;b++)u[h[b]]||(u[h[b]]=!0,g.push(h[b]));return g},o.mean=function(h){return o.sum(h)/h.length},o.meansqerr=function(h){return o.sumsqerr(h)/h.length},o.geomean=function(h){var u=h.map(m.log),g=o.mean(u);return m.exp(g)},o.median=function(h){var u=h.length,g=h.slice().sort(T);return 1&u?g[u/2|0]:(g[u/2-1]+g[u/2])/2},o.cumsum=function(h){return o.cumreduce(h,(function(u,g){return u+g}))},o.cumprod=function(h){return o.cumreduce(h,(function(u,g){return u*g}))},o.diff=function(h){var u,g=[],b=h.length;for(u=1;u<b;u++)g.push(h[u]-h[u-1]);return g},o.rank=function(h){var u,g=[],b={};for(u=0;u<h.length;u++)b[I=h[u]]?b[I]++:(b[I]=1,g.push(I));var w=g.sort(T),j={},L=1;for(u=0;u<w.length;u++){var I,k=b[I=w[u]],O=(L+(L+k-1))/2;j[I]=O,L+=k}return h.map((function(W){return j[W]}))},o.mode=function(h){var u,g=h.length,b=h.slice().sort(T),w=1,j=0,L=0,I=[];for(u=0;u<g;u++)b[u]===b[u+1]?w++:(w>j?(I=[b[u]],j=w,L=0):w===j&&(I.push(b[u]),L++),w=1);return L===0?I[0]:I},o.range=function(h){return o.max(h)-o.min(h)},o.variance=function(h,u){return o.sumsqerr(h)/(h.length-(u?1:0))},o.pooledvariance=function(h){return h.reduce((function(u,g){return u+o.sumsqerr(g)}),0)/(h.reduce((function(u,g){return u+g.length}),0)-h.length)},o.deviation=function(h){for(var u=o.mean(h),g=h.length,b=new Array(g),w=0;w<g;w++)b[w]=h[w]-u;return b},o.stdev=function(h,u){return m.sqrt(o.variance(h,u))},o.pooledstdev=function(h){return m.sqrt(o.pooledvariance(h))},o.meandev=function(h){for(var u=o.mean(h),g=[],b=h.length-1;b>=0;b--)g.push(m.abs(h[b]-u));return o.mean(g)},o.meddev=function(h){for(var u=o.median(h),g=[],b=h.length-1;b>=0;b--)g.push(m.abs(h[b]-u));return o.median(g)},o.coeffvar=function(h){return o.stdev(h)/o.mean(h)},o.quartiles=function(h){var u=h.length,g=h.slice().sort(T);return[g[m.round(u/4)-1],g[m.round(u/2)-1],g[m.round(3*u/4)-1]]},o.quantiles=function(h,u,g,b){var w,j,L,I,k,O=h.slice().sort(T),W=[u.length],P=h.length;for(g===void 0&&(g=.375),b===void 0&&(b=.375),w=0;w<u.length;w++)L=P*(j=u[w])+(g+j*(1-g-b)),I=m.floor(l(L,1,P-1)),k=l(L-I,0,1),W[w]=(1-k)*O[I-1]+k*O[I];return W},o.percentile=function(h,u,g){var b=h.slice().sort(T),w=u*(b.length+(g?1:-1))+(g?0:1),j=parseInt(w),L=w-j;return j+1<b.length?b[j-1]+L*(b[j]-b[j-1]):b[j-1]},o.percentileOfScore=function(h,u,g){var b,w,j=0,L=h.length,I=!1;for(g==="strict"&&(I=!0),w=0;w<L;w++)b=h[w],(I&&b<u||!I&&b<=u)&&j++;return j/L},o.histogram=function(h,u){u=u||4;var g,b=o.min(h),w=(o.max(h)-b)/u,j=h.length,L=[];for(g=0;g<u;g++)L[g]=0;for(g=0;g<j;g++)L[m.min(m.floor((h[g]-b)/w),u-1)]+=1;return L},o.covariance=function(h,u){var g,b=o.mean(h),w=o.mean(u),j=h.length,L=new Array(j);for(g=0;g<j;g++)L[g]=(h[g]-b)*(u[g]-w);return o.sum(L)/(j-1)},o.corrcoeff=function(h,u){return o.covariance(h,u)/o.stdev(h,1)/o.stdev(u,1)},o.spearmancoeff=function(h,u){return h=o.rank(h),u=o.rank(u),o.corrcoeff(h,u)},o.stanMoment=function(h,u){for(var g=o.mean(h),b=o.stdev(h),w=h.length,j=0,L=0;L<w;L++)j+=m.pow((h[L]-g)/b,u);return j/h.length},o.skewness=function(h){return o.stanMoment(h,3)},o.kurtosis=function(h){return o.stanMoment(h,4)-3};var a=o.prototype;(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(b,w){var j=[],L=0,I=this;if(A(b)&&(w=b,b=!1),w)return setTimeout((function(){w.call(I,a[g].call(I,b))})),this;if(this.length>1){for(I=b===!0?this:this.transpose();L<I.length;L++)j[L]=o[g](I[L]);return j}return o[g](this[0],b)}})(h[u])})("cumsum cumprod".split(" ")),(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(b,w){var j=[],L=0,I=this;if(A(b)&&(w=b,b=!1),w)return setTimeout((function(){w.call(I,a[g].call(I,b))})),this;if(this.length>1){for(g!=="sumrow"&&(I=b===!0?this:this.transpose());L<I.length;L++)j[L]=o[g](I[L]);return b===!0?o[g](o.utils.toVector(j)):j}return o[g](this[0],b)}})(h[u])})("sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(" ")),(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(){var b,w=[],j=0,L=this,I=Array.prototype.slice.call(arguments);if(A(I[I.length-1])){b=I[I.length-1];var k=I.slice(0,I.length-1);return setTimeout((function(){b.call(L,a[g].apply(L,k))})),this}b=void 0;var O=function(W){return o[g].apply(L,[W].concat(I))};if(this.length>1){for(L=L.transpose();j<L.length;j++)w[j]=O(L[j]);return w}return O(this[0])}})(h[u])})("quantiles percentileOfScore".split(" "))})(v,Math),(function(o,m){o.gammaln=function(A){var T,l,a,h=0,u=[76.18009172947146,-86.50532032941678,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18],g=1.000000000190015;for(a=(l=T=A)+5.5,a-=(T+.5)*m.log(a);h<6;h++)g+=u[h]/++l;return m.log(2.5066282746310007*g/T)-a},o.loggam=function(A){var T,l,a,h,u,g,b,w=[.08333333333333333,-.002777777777777778,.0007936507936507937,-.0005952380952380952,.0008417508417508418,-.001917526917526918,.00641025641025641,-.02955065359477124,.1796443723688307,-1.3924322169059];if(T=A,b=0,A==1||A==2)return 0;for(A<=7&&(T=A+(b=m.floor(7-A))),l=1/(T*T),a=2*m.PI,u=w[9],g=8;g>=0;g--)u*=l,u+=w[g];if(h=u/T+.5*m.log(a)+(T-.5)*m.log(T)-T,A<=7)for(g=1;g<=b;g++)h-=m.log(T-1),T-=1;return h},o.gammafn=function(A){var T,l,a,h,u=[-1.716185138865495,24.76565080557592,-379.80425647094563,629.3311553128184,866.9662027904133,-31451.272968848367,-36144.413418691176,66456.14382024054],g=[-30.8402300119739,315.35062697960416,-1015.1563674902192,-3107.771671572311,22538.11842098015,4755.846277527881,-134659.9598649693,-115132.2596755535],b=!1,w=0,j=0,L=0,I=A;if(A>171.6243769536076)return 1/0;if(I<=0){if(!(h=I%1+36e-17))return 1/0;b=(1&I?-1:1)*m.PI/m.sin(m.PI*h),I=1-I}for(a=I,l=I<1?I++:(I-=w=(0|I)-1)-1,T=0;T<8;++T)L=(L+u[T])*l,j=j*l+g[T];if(h=L/j+1,a<I)h/=a;else if(a>I)for(T=0;T<w;++T)h*=I,I++;return b&&(h=b/h),h},o.gammap=function(A,T){return o.lowRegGamma(A,T)*o.gammafn(A)},o.lowRegGamma=function(A,T){var l,a=o.gammaln(A),h=A,u=1/A,g=u,b=T+1-A,w=1/1e-30,j=1/b,L=j,I=1,k=-~(8.5*m.log(A>=1?A:1/A)+.4*A+17);if(T<0||A<=0)return NaN;if(T<A+1){for(;I<=k;I++)u+=g*=T/++h;return u*m.exp(-T+A*m.log(T)-a)}for(;I<=k;I++)L*=(j=1/(j=(l=-I*(I-A))*j+(b+=2)))*(w=b+l/w);return 1-L*m.exp(-T+A*m.log(T)-a)},o.factorialln=function(A){return A<0?NaN:o.gammaln(A+1)},o.factorial=function(A){return A<0?NaN:o.gammafn(A+1)},o.combination=function(A,T){return A>170||T>170?m.exp(o.combinationln(A,T)):o.factorial(A)/o.factorial(T)/o.factorial(A-T)},o.combinationln=function(A,T){return o.factorialln(A)-o.factorialln(T)-o.factorialln(A-T)},o.permutation=function(A,T){return o.factorial(A)/o.factorial(A-T)},o.betafn=function(A,T){if(!(A<=0||T<=0))return A+T>170?m.exp(o.betaln(A,T)):o.gammafn(A)*o.gammafn(T)/o.gammafn(A+T)},o.betaln=function(A,T){return o.gammaln(A)+o.gammaln(T)-o.gammaln(A+T)},o.betacf=function(A,T,l){var a,h,u,g,b=1e-30,w=1,j=T+l,L=T+1,I=T-1,k=1,O=1-j*A/L;for(m.abs(O)<b&&(O=b),g=O=1/O;w<=100&&(O=1+(h=w*(l-w)*A/((I+(a=2*w))*(T+a)))*O,m.abs(O)<b&&(O=b),k=1+h/k,m.abs(k)<b&&(k=b),g*=(O=1/O)*k,O=1+(h=-(T+w)*(j+w)*A/((T+a)*(L+a)))*O,m.abs(O)<b&&(O=b),k=1+h/k,m.abs(k)<b&&(k=b),g*=u=(O=1/O)*k,!(m.abs(u-1)<3e-7));w++);return g},o.gammapinv=function(A,T){var l,a,h,u,g,b,w=0,j=T-1,L=o.gammaln(T);if(A>=1)return m.max(100,T+100*m.sqrt(T));if(A<=0)return 0;for(T>1?(g=m.log(j),b=m.exp(j*(g-1)-L),u=A<.5?A:1-A,l=(2.30753+.27061*(a=m.sqrt(-2*m.log(u))))/(1+a*(.99229+.04481*a))-a,A<.5&&(l=-l),l=m.max(.001,T*m.pow(1-1/(9*T)-l/(3*m.sqrt(T)),3))):l=A<(a=1-T*(.253+.12*T))?m.pow(A/a,1/T):1-m.log(1-(A-a)/(1-a));w<12;w++){if(l<=0)return 0;if((l-=a=(h=(o.lowRegGamma(T,l)-A)/(a=T>1?b*m.exp(-(l-j)+j*(m.log(l)-g)):m.exp(-l+j*m.log(l)-L)))/(1-.5*m.min(1,h*((T-1)/l-1))))<=0&&(l=.5*(l+a)),m.abs(a)<1e-8*l)break}return l},o.erf=function(A){var T,l,a,h,u=[-1.3026537197817094,.6419697923564902,.019476473204185836,-.00956151478680863,-.000946595344482036,.000366839497852761,42523324806907e-18,-20278578112534e-18,-1624290004647e-18,130365583558e-17,15626441722e-18,-85238095915e-18,6529054439e-18,5059343495e-18,-991364156e-18,-227365122e-18,96467911e-18,2394038e-18,-6886027e-18,894487e-18,313092e-18,-112708e-18,381e-18,7106e-18,-1523e-18,-94e-18,121e-18,-28e-18],g=u.length-1,b=!1,w=0,j=0;for(A<0&&(A=-A,b=!0),l=4*(T=2/(2+A))-2;g>0;g--)a=w,w=l*w-j+u[g],j=a;return h=T*m.exp(-A*A+.5*(u[0]+l*w)-j),b?h-1:1-h},o.erfc=function(A){return 1-o.erf(A)},o.erfcinv=function(A){var T,l,a,h,u=0;if(A>=2)return-100;if(A<=0)return 100;for(h=A<1?A:2-A,T=-.70711*((2.30753+.27061*(a=m.sqrt(-2*m.log(h/2))))/(1+a*(.99229+.04481*a))-a);u<2;u++)T+=(l=o.erfc(T)-h)/(1.1283791670955126*m.exp(-T*T)-T*l);return A<1?T:-T},o.ibetainv=function(A,T,l){var a,h,u,g,b,w,j,L,I,k,O=T-1,W=l-1,P=0;if(A<=0)return 0;if(A>=1)return 1;for(T>=1&&l>=1?(u=A<.5?A:1-A,w=(2.30753+.27061*(g=m.sqrt(-2*m.log(u))))/(1+g*(.99229+.04481*g))-g,A<.5&&(w=-w),j=(w*w-3)/6,L=2/(1/(2*T-1)+1/(2*l-1)),I=w*m.sqrt(j+L)/L-(1/(2*l-1)-1/(2*T-1))*(j+.8333333333333334-2/(3*L)),w=T/(T+l*m.exp(2*I))):(a=m.log(T/(T+l)),h=m.log(l/(T+l)),w=A<(g=m.exp(T*a)/T)/(I=g+(b=m.exp(l*h)/l))?m.pow(T*I*A,1/T):1-m.pow(l*I*(1-A),1/l)),k=-o.gammaln(T)-o.gammaln(l)+o.gammaln(T+l);P<10;P++){if(w===0||w===1)return w;if((w-=g=(b=(o.ibeta(w,T,l)-A)/(g=m.exp(O*m.log(w)+W*m.log(1-w)+k)))/(1-.5*m.min(1,b*(O/w-W/(1-w)))))<=0&&(w=.5*(w+g)),w>=1&&(w=.5*(w+g+1)),m.abs(g)<1e-8*w&&P>0)break}return w},o.ibeta=function(A,T,l){var a=A===0||A===1?0:m.exp(o.gammaln(T+l)-o.gammaln(T)-o.gammaln(l)+T*m.log(A)+l*m.log(1-A));return!(A<0||A>1)&&(A<(T+1)/(T+l+2)?a*o.betacf(A,T,l)/T:1-a*o.betacf(1-A,l,T)/l)},o.randn=function(A,T){var l,a,h,u,g;if(T||(T=A),A)return o.create(A,T,(function(){return o.randn()}));do l=o._random_fn(),a=1.7156*(o._random_fn()-.5),g=(h=l-.449871)*h+(u=m.abs(a)+.386595)*(.196*u-.25472*h);while(g>.27597&&(g>.27846||a*a>-4*m.log(l)*l*l));return a/l},o.randg=function(A,T,l){var a,h,u,g,b,w,j=A;if(l||(l=T),A||(A=1),T)return(w=o.zeros(T,l)).alter((function(){return o.randg(A)})),w;A<1&&(A+=1),a=A-.3333333333333333,h=1/m.sqrt(9*a);do{do g=1+h*(b=o.randn());while(g<=0);g*=g*g,u=o._random_fn()}while(u>1-.331*m.pow(b,4)&&m.log(u)>.5*b*b+a*(1-g+m.log(g)));if(A==j)return a*g;do u=o._random_fn();while(u===0);return m.pow(u,1/j)*a*g},(function(A){for(var T=0;T<A.length;T++)(function(l){o.fn[l]=function(){return o(o.map(this,(function(a){return o[l](a)})))}})(A[T])})("gammaln gammafn factorial factorialln".split(" ")),(function(A){for(var T=0;T<A.length;T++)(function(l){o.fn[l]=function(){return o(o[l].apply(null,arguments))}})(A[T])})("randn".split(" "))})(v,Math),(function(o,m){function A(l,a,h,u){for(var g,b=0,w=1,j=1,L=1,I=0,k=0;m.abs((j-k)/j)>u;)k=j,w=L+(g=-(a+I)*(a+h+I)*l/(a+2*I)/(a+2*I+1))*w,j=(b=j+g*b)+(g=(I+=1)*(h-I)*l/(a+2*I-1)/(a+2*I))*j,b/=L=w+g*L,w/=L,j/=L,L=1;return j/a}function T(l,a,h){var u=[.9815606342467192,.9041172563704749,.7699026741943047,.5873179542866175,.3678314989981802,.1252334085114689],g=[.04717533638651183,.10693932599531843,.16007832854334622,.20316742672306592,.2334925365383548,.24914704581340277],b=.5*l;if(b>=8)return 1;var w,j=2*o.normal.cdf(b,0,1,1,0)-1;j=j>=m.exp(-50/h)?m.pow(j,h):0;for(var L=b,I=(8-b)/(w=l>3?2:3),k=L+I,O=0,W=h-1,P=1;P<=w;P++){for(var oe=0,fe=.5*(k+L),te=.5*(k-L),pe=1;pe<=12;pe++){var ie,ee=fe+te*(6<pe?u[(ie=12-pe+1)-1]:-u[(ie=pe)-1]),q=ee*ee;if(q>60)break;var me=2*o.normal.cdf(ee,0,1,1,0)*.5-2*o.normal.cdf(ee,l,1,1,0)*.5;me>=m.exp(-30/W)&&(oe+=me=g[ie-1]*m.exp(-.5*q)*m.pow(me,W))}O+=oe*=2*te*h/m.sqrt(2*m.PI),L=k,k+=I}return(j+=O)<=m.exp(-30/a)?0:(j=m.pow(j,a))>=1?1:j}(function(l){for(var a=0;a<l.length;a++)(function(h){o[h]=function u(g,b,w){return this instanceof u?(this._a=g,this._b=b,this._c=w,this):new u(g,b,w)},o.fn[h]=function(u,g,b){var w=o[h](u,g,b);return w.data=this,w},o[h].prototype.sample=function(u){var g=this._a,b=this._b,w=this._c;return u?o.alter(u,(function(){return o[h].sample(g,b,w)})):o[h].sample(g,b,w)},(function(u){for(var g=0;g<u.length;g++)(function(b){o[h].prototype[b]=function(w){var j=this._a,L=this._b,I=this._c;return w||w===0||(w=this.data),typeof w!="number"?o.fn.map.call(w,(function(k){return o[h][b](k,j,L,I)})):o[h][b](w,j,L,I)}})(u[g])})("pdf cdf inv".split(" ")),(function(u){for(var g=0;g<u.length;g++)(function(b){o[h].prototype[b]=function(){return o[h][b](this._a,this._b,this._c)}})(u[g])})("mean median mode variance".split(" "))})(l[a])})("beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(" ")),o.extend(o.beta,{pdf:function(l,a,h){return l>1||l<0?0:a==1&&h==1?1:a<512&&h<512?m.pow(l,a-1)*m.pow(1-l,h-1)/o.betafn(a,h):m.exp((a-1)*m.log(l)+(h-1)*m.log(1-l)-o.betaln(a,h))},cdf:function(l,a,h){return l>1||l<0?1*(l>1):o.ibeta(l,a,h)},inv:function(l,a,h){return o.ibetainv(l,a,h)},mean:function(l,a){return l/(l+a)},median:function(l,a){return o.ibetainv(.5,l,a)},mode:function(l,a){return(l-1)/(l+a-2)},sample:function(l,a){var h=o.randg(l);return h/(h+o.randg(a))},variance:function(l,a){return l*a/(m.pow(l+a,2)*(l+a+1))}}),o.extend(o.centralF,{pdf:function(l,a,h){var u;return l<0?0:a<=2?l===0&&a<2?1/0:l===0&&a===2?1:1/o.betafn(a/2,h/2)*m.pow(a/h,a/2)*m.pow(l,a/2-1)*m.pow(1+a/h*l,-(a+h)/2):(u=a*l/(h+l*a),a*(h/(h+l*a))/2*o.binomial.pdf((a-2)/2,(a+h-2)/2,u))},cdf:function(l,a,h){return l<0?0:o.ibeta(a*l/(a*l+h),a/2,h/2)},inv:function(l,a,h){return h/(a*(1/o.ibetainv(l,a/2,h/2)-1))},mean:function(l,a){return a>2?a/(a-2):void 0},mode:function(l,a){return l>2?a*(l-2)/(l*(a+2)):void 0},sample:function(l,a){return 2*o.randg(l/2)/l/(2*o.randg(a/2)/a)},variance:function(l,a){if(!(a<=4))return 2*a*a*(l+a-2)/(l*(a-2)*(a-2)*(a-4))}}),o.extend(o.cauchy,{pdf:function(l,a,h){return h<0?0:h/(m.pow(l-a,2)+m.pow(h,2))/m.PI},cdf:function(l,a,h){return m.atan((l-a)/h)/m.PI+.5},inv:function(l,a,h){return a+h*m.tan(m.PI*(l-.5))},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*m.sqrt(1/(2*o.randg(.5)))*a+l}}),o.extend(o.chisquare,{pdf:function(l,a){return l<0?0:l===0&&a===2?.5:m.exp((a/2-1)*m.log(l)-l/2-a/2*m.log(2)-o.gammaln(a/2))},cdf:function(l,a){return l<0?0:o.lowRegGamma(a/2,l/2)},inv:function(l,a){return 2*o.gammapinv(l,.5*a)},mean:function(l){return l},median:function(l){return l*m.pow(1-2/(9*l),3)},mode:function(l){return l-2>0?l-2:0},sample:function(l){return 2*o.randg(l/2)},variance:function(l){return 2*l}}),o.extend(o.exponential,{pdf:function(l,a){return l<0?0:a*m.exp(-a*l)},cdf:function(l,a){return l<0?0:1-m.exp(-a*l)},inv:function(l,a){return-m.log(1-l)/a},mean:function(l){return 1/l},median:function(l){return 1/l*m.log(2)},mode:function(){return 0},sample:function(l){return-1/l*m.log(o._random_fn())},variance:function(l){return m.pow(l,-2)}}),o.extend(o.gamma,{pdf:function(l,a,h){return l<0?0:l===0&&a===1?1/h:m.exp((a-1)*m.log(l)-l/h-o.gammaln(a)-a*m.log(h))},cdf:function(l,a,h){return l<0?0:o.lowRegGamma(a,l/h)},inv:function(l,a,h){return o.gammapinv(l,a)*h},mean:function(l,a){return l*a},mode:function(l,a){if(l>1)return(l-1)*a},sample:function(l,a){return o.randg(l)*a},variance:function(l,a){return l*a*a}}),o.extend(o.invgamma,{pdf:function(l,a,h){return l<=0?0:m.exp(-(a+1)*m.log(l)-h/l-o.gammaln(a)+a*m.log(h))},cdf:function(l,a,h){return l<=0?0:1-o.lowRegGamma(a,h/l)},inv:function(l,a,h){return h/o.gammapinv(1-l,a)},mean:function(l,a){return l>1?a/(l-1):void 0},mode:function(l,a){return a/(l+1)},sample:function(l,a){return a/o.randg(l)},variance:function(l,a){if(!(l<=2))return a*a/((l-1)*(l-1)*(l-2))}}),o.extend(o.kumaraswamy,{pdf:function(l,a,h){return l===0&&a===1?h:l===1&&h===1?a:m.exp(m.log(a)+m.log(h)+(a-1)*m.log(l)+(h-1)*m.log(1-m.pow(l,a)))},cdf:function(l,a,h){return l<0?0:l>1?1:1-m.pow(1-m.pow(l,a),h)},inv:function(l,a,h){return m.pow(1-m.pow(1-l,1/h),1/a)},mean:function(l,a){return a*o.gammafn(1+1/l)*o.gammafn(a)/o.gammafn(1+1/l+a)},median:function(l,a){return m.pow(1-m.pow(2,-1/a),1/l)},mode:function(l,a){if(l>=1&&a>=1&&l!==1&&a!==1)return m.pow((l-1)/(l*a-1),1/l)},variance:function(){throw new Error("variance not yet implemented")}}),o.extend(o.lognormal,{pdf:function(l,a,h){return l<=0?0:m.exp(-m.log(l)-.5*m.log(2*m.PI)-m.log(h)-m.pow(m.log(l)-a,2)/(2*h*h))},cdf:function(l,a,h){return l<0?0:.5+.5*o.erf((m.log(l)-a)/m.sqrt(2*h*h))},inv:function(l,a,h){return m.exp(-1.4142135623730951*h*o.erfcinv(2*l)+a)},mean:function(l,a){return m.exp(l+a*a/2)},median:function(l){return m.exp(l)},mode:function(l,a){return m.exp(l-a*a)},sample:function(l,a){return m.exp(o.randn()*a+l)},variance:function(l,a){return(m.exp(a*a)-1)*m.exp(2*l+a*a)}}),o.extend(o.noncentralt,{pdf:function(l,a,h){return m.abs(h)<1e-14?o.studentt.pdf(l,a):m.abs(l)<1e-14?m.exp(o.gammaln((a+1)/2)-h*h/2-.5*m.log(m.PI*a)-o.gammaln(a/2)):a/l*(o.noncentralt.cdf(l*m.sqrt(1+2/a),a+2,h)-o.noncentralt.cdf(l,a,h))},cdf:function(l,a,h){var u=1e-14;if(m.abs(h)<u)return o.studentt.cdf(l,a);var g=!1;l<0&&(g=!0,h=-h);for(var b=o.normal.cdf(-h,0,1),w=u+1,j=w,L=l*l/(l*l+a),I=0,k=m.exp(-h*h/2),O=m.exp(-h*h/2-.5*m.log(2)-o.gammaln(1.5))*h;I<200||j>u||w>u;)j=w,I>0&&(k*=h*h/(2*I),O*=h*h/(2*(I+.5))),b+=.5*(w=k*o.beta.cdf(L,I+.5,a/2)+O*o.beta.cdf(L,I+1,a/2)),I++;return g?1-b:b}}),o.extend(o.normal,{pdf:function(l,a,h){return m.exp(-.5*m.log(2*m.PI)-m.log(h)-m.pow(l-a,2)/(2*h*h))},cdf:function(l,a,h){return .5*(1+o.erf((l-a)/m.sqrt(2*h*h)))},inv:function(l,a,h){return-1.4142135623730951*h*o.erfcinv(2*l)+a},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*a+l},variance:function(l,a){return a*a}}),o.extend(o.pareto,{pdf:function(l,a,h){return l<a?0:h*m.pow(a,h)/m.pow(l,h+1)},cdf:function(l,a,h){return l<a?0:1-m.pow(a/l,h)},inv:function(l,a,h){return a/m.pow(1-l,1/h)},mean:function(l,a){if(!(a<=1))return a*m.pow(l,a)/(a-1)},median:function(l,a){return l*(a*m.SQRT2)},mode:function(l){return l},variance:function(l,a){if(!(a<=2))return l*l*a/(m.pow(a-1,2)*(a-2))}}),o.extend(o.studentt,{pdf:function(l,a){return a=a>1e100?1e100:a,1/(m.sqrt(a)*o.betafn(.5,a/2))*m.pow(1+l*l/a,-(a+1)/2)},cdf:function(l,a){var h=a/2;return o.ibeta((l+m.sqrt(l*l+a))/(2*m.sqrt(l*l+a)),h,h)},inv:function(l,a){var h=o.ibetainv(2*m.min(l,1-l),.5*a,.5);return h=m.sqrt(a*(1-h)/h),l>.5?h:-h},mean:function(l){return l>1?0:void 0},median:function(){return 0},mode:function(){return 0},sample:function(l){return o.randn()*m.sqrt(l/(2*o.randg(l/2)))},variance:function(l){return l>2?l/(l-2):l>1?1/0:void 0}}),o.extend(o.weibull,{pdf:function(l,a,h){return l<0||a<0||h<0?0:h/a*m.pow(l/a,h-1)*m.exp(-m.pow(l/a,h))},cdf:function(l,a,h){return l<0?0:1-m.exp(-m.pow(l/a,h))},inv:function(l,a,h){return a*m.pow(-m.log(1-l),1/h)},mean:function(l,a){return l*o.gammafn(1+1/a)},median:function(l,a){return l*m.pow(m.log(2),1/a)},mode:function(l,a){return a<=1?0:l*m.pow((a-1)/a,1/a)},sample:function(l,a){return l*m.pow(-m.log(o._random_fn()),1/a)},variance:function(l,a){return l*l*o.gammafn(1+2/a)-m.pow(o.weibull.mean(l,a),2)}}),o.extend(o.uniform,{pdf:function(l,a,h){return l<a||l>h?0:1/(h-a)},cdf:function(l,a,h){return l<a?0:l<h?(l-a)/(h-a):1},inv:function(l,a,h){return a+l*(h-a)},mean:function(l,a){return .5*(l+a)},median:function(l,a){return o.mean(l,a)},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return l/2+a/2+(a/2-l/2)*(2*o._random_fn()-1)},variance:function(l,a){return m.pow(a-l,2)/12}}),o.extend(o.binomial,{pdf:function(l,a,h){return h===0||h===1?a*h===l?1:0:o.combination(a,l)*m.pow(h,l)*m.pow(1-h,a-l)},cdf:function(l,a,h){var u,g=1e-10;if(l<0)return 0;if(l>=a)return 1;if(h<0||h>1||a<=0)return NaN;var b=h,w=(l=m.floor(l))+1,j=a-l,L=w+j,I=m.exp(o.gammaln(L)-o.gammaln(j)-o.gammaln(w)+w*m.log(b)+j*m.log(1-b));return u=b<(w+1)/(L+2)?I*A(b,w,j,g):1-I*A(1-b,j,w,g),m.round(1/g*(1-u))/(1/g)}}),o.extend(o.negbin,{pdf:function(l,a,h){return l===l>>>0&&(l<0?0:o.combination(l+a-1,a-1)*m.pow(1-h,l)*m.pow(h,a))},cdf:function(l,a,h){var u=0,g=0;if(l<0)return 0;for(;g<=l;g++)u+=o.negbin.pdf(g,a,h);return u}}),o.extend(o.hypgeom,{pdf:function(l,a,h,u){if(l!=l|0)return!1;if(l<0||l<h-(a-u)||l>u||l>h)return 0;if(2*h>a)return 2*u>a?o.hypgeom.pdf(a-h-u+l,a,a-h,a-u):o.hypgeom.pdf(u-l,a,a-h,u);if(2*u>a)return o.hypgeom.pdf(h-l,a,h,a-u);if(h<u)return o.hypgeom.pdf(l,a,u,h);for(var g=1,b=0,w=0;w<l;w++){for(;g>1&&b<u;)g*=1-h/(a-b),b++;g*=(u-w)*(h-w)/((w+1)*(a-h-u+w+1))}for(;b<u;b++)g*=1-h/(a-b);return m.min(1,m.max(0,g))},cdf:function(l,a,h,u){if(l<0||l<h-(a-u))return 0;if(l>=u||l>=h)return 1;if(2*h>a)return 2*u>a?o.hypgeom.cdf(a-h-u+l,a,a-h,a-u):1-o.hypgeom.cdf(u-l-1,a,a-h,u);if(2*u>a)return 1-o.hypgeom.cdf(h-l-1,a,h,a-u);if(h<u)return o.hypgeom.cdf(l,a,u,h);for(var g=1,b=1,w=0,j=0;j<l;j++){for(;g>1&&w<u;){var L=1-h/(a-w);b*=L,g*=L,w++}g+=b*=(u-j)*(h-j)/((j+1)*(a-h-u+j+1))}for(;w<u;w++)g*=1-h/(a-w);return m.min(1,m.max(0,g))}}),o.extend(o.poisson,{pdf:function(l,a){return a<0||l%1!=0||l<0?0:m.pow(a,l)*m.exp(-a)/o.factorial(l)},cdf:function(l,a){var h=[],u=0;if(l<0)return 0;for(;u<=l;u++)h.push(o.poisson.pdf(u,a));return o.sum(h)},mean:function(l){return l},variance:function(l){return l},sampleSmall:function(l){var a=1,h=0,u=m.exp(-l);do h++,a*=o._random_fn();while(a>u);return h-1},sampleLarge:function(l){var a,h,u,g,b,w,j,L,I,k,O=l;for(g=m.sqrt(O),b=m.log(O),w=.02483*(j=.931+2.53*g)-.059,L=1.1239+1.1328/(j-3.4),I=.9277-3.6224/(j-2);;)if(h=m.random()-.5,u=m.random(),k=.5-m.abs(h),a=m.floor((2*w/k+j)*h+O+.43),k>=.07&&u<=I||!(a<0||k<.013&&u>k)&&m.log(u)+m.log(L)-m.log(w/(k*k)+j)<=a*b-O-o.loggam(a+1))return a},sample:function(l){return l<10?this.sampleSmall(l):this.sampleLarge(l)}}),o.extend(o.triangular,{pdf:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<a||l>h?0:l<u?2*(l-a)/((h-a)*(u-a)):l===u?2/(h-a):2*(h-l)/((h-a)*(h-u))},cdf:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<=a?0:l>=h?1:l<=u?m.pow(l-a,2)/((h-a)*(u-a)):1-m.pow(h-l,2)/((h-a)*(h-u))},inv:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<=(u-a)/(h-a)?a+(h-a)*m.sqrt(l*((u-a)/(h-a))):a+(h-a)*(1-m.sqrt((1-l)*(1-(u-a)/(h-a))))},mean:function(l,a,h){return(l+a+h)/3},median:function(l,a,h){return h<=(l+a)/2?a-m.sqrt((a-l)*(a-h))/m.sqrt(2):h>(l+a)/2?l+m.sqrt((a-l)*(h-l))/m.sqrt(2):void 0},mode:function(l,a,h){return h},sample:function(l,a,h){var u=o._random_fn();return u<(h-l)/(a-l)?l+m.sqrt(u*(a-l)*(h-l)):a-m.sqrt((1-u)*(a-l)*(a-h))},variance:function(l,a,h){return(l*l+a*a+h*h-l*a-l*h-a*h)/18}}),o.extend(o.arcsine,{pdf:function(l,a,h){return h<=a?NaN:l<=a||l>=h?0:2/m.PI*m.pow(m.pow(h-a,2)-m.pow(2*l-a-h,2),-.5)},cdf:function(l,a,h){return l<a?0:l<h?2/m.PI*m.asin(m.sqrt((l-a)/(h-a))):1},inv:function(l,a,h){return a+(.5-.5*m.cos(m.PI*l))*(h-a)},mean:function(l,a){return a<=l?NaN:(l+a)/2},median:function(l,a){return a<=l?NaN:(l+a)/2},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return(l+a)/2+(a-l)/2*m.sin(2*m.PI*o.uniform.sample(0,1))},variance:function(l,a){return a<=l?NaN:m.pow(a-l,2)/8}}),o.extend(o.laplace,{pdf:function(l,a,h){return h<=0?0:m.exp(-m.abs(l-a)/h)/(2*h)},cdf:function(l,a,h){return h<=0?0:l<a?.5*m.exp((l-a)/h):1-.5*m.exp(-(l-a)/h)},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},variance:function(l,a){return 2*a*a},sample:function(l,a){var h,u=o._random_fn()-.5;return l-a*((h=u)/m.abs(h))*m.log(1-2*m.abs(u))}}),o.extend(o.tukey,{cdf:function(l,a,h){var u=a,g=[.9894009349916499,.9445750230732326,.8656312023878318,.755404408355003,.6178762444026438,.45801677765722737,.2816035507792589,.09501250983763744],b=[.027152459411754096,.062253523938647894,.09515851168249279,.12462897125553388,.14959598881657674,.16915651939500254,.18260341504492358,.1894506104550685];if(l<=0)return 0;if(h<2||u<2)return NaN;if(!Number.isFinite(l))return 1;if(h>25e3)return T(l,1,u);var w,j=.5*h,L=j*m.log(h)-h*m.log(2)-o.gammaln(j),I=j-1,k=.25*h;w=h<=100?1:h<=800?.5:h<=5e3?.25:.125,L+=m.log(w);for(var O=0,W=1;W<=50;W++){for(var P=0,oe=(2*W-1)*w,fe=1;fe<=16;fe++){var te,pe;8<fe?(te=fe-8-1,pe=L+I*m.log(oe+g[te]*w)-(g[te]*w+oe)*k):(te=fe-1,pe=L+I*m.log(oe-g[te]*w)+(g[te]*w-oe)*k),pe>=-30&&(P+=T(8<fe?l*m.sqrt(.5*(g[te]*w+oe)):l*m.sqrt(.5*(-g[te]*w+oe)),1,u)*b[te]*m.exp(pe))}if(W*w>=1&&P<=1e-14)break;O+=P}if(P>1e-14)throw new Error("tukey.cdf failed to converge");return O>1&&(O=1),O},inv:function(l,a,h){if(h<2||a<2)return NaN;if(l<0||l>1)return NaN;if(l===0)return 0;if(l===1)return 1/0;var u,g=(function(I,k,O){var W=.5-.5*I,P=m.sqrt(m.log(1/(W*W))),oe=P+((((-453642210148e-16*P-.204231210125)*P-.342242088547)*P-1)*P+.322232421088)/((((.0038560700634*P+.10353775285)*P+.531103462366)*P+.588581570495)*P+.099348462606);O<120&&(oe+=(oe*oe*oe+oe)/O/4);var fe=.8832-.2368*oe;return O<120&&(fe+=-1.214/O+1.208*oe/O),oe*(fe*m.log(k-1)+1.4142)})(l,a,h),b=o.tukey.cdf(g,a,h)-l;u=b>0?m.max(0,g-1):g+1;for(var w,j=o.tukey.cdf(u,a,h)-l,L=1;L<50;L++)if(w=u-j*(u-g)/(j-b),b=j,g=u,w<0&&(w=0,j=-l),j=o.tukey.cdf(w,a,h)-l,u=w,m.abs(u-g)<1e-4)return w;throw new Error("tukey.inv failed to converge")}})})(v,Math),(function(o,m){var A,T,l=Array.prototype.push,a=o.utils.isArray;function h(u){return a(u)||u instanceof o}o.extend({add:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.map(u,(function(b,w,j){return b+g[w][j]}))):o.map(u,(function(b){return b+g}))},subtract:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.map(u,(function(b,w,j){return b-g[w][j]||0}))):o.map(u,(function(b){return b-g}))},divide:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.multiply(u,o.inv(g))):o.map(u,(function(b){return b/g}))},multiply:function(u,g){var b,w,j,L,I,k,O,W;if(u.length===void 0&&g.length===void 0)return u*g;if(I=u.length,k=u[0].length,O=o.zeros(I,j=h(g)?g[0].length:k),W=0,h(g)){for(;W<j;W++)for(b=0;b<I;b++){for(L=0,w=0;w<k;w++)L+=u[b][w]*g[w][W];O[b][W]=L}return I===1&&W===1?O[0][0]:O}return o.map(u,(function(P){return P*g}))},outer:function(u,g){return o.multiply(u.map((function(b){return[b]})),[g])},dot:function(u,g){h(u[0])||(u=[u]),h(g[0])||(g=[g]);for(var b,w,j=u[0].length===1&&u.length!==1?o.transpose(u):u,L=g[0].length===1&&g.length!==1?o.transpose(g):g,I=[],k=0,O=j.length,W=j[0].length;k<O;k++){for(I[k]=[],b=0,w=0;w<W;w++)b+=j[k][w]*L[k][w];I[k]=b}return I.length===1?I[0]:I},pow:function(u,g){return o.map(u,(function(b){return m.pow(b,g)}))},exp:function(u){return o.map(u,(function(g){return m.exp(g)}))},log:function(u){return o.map(u,(function(g){return m.log(g)}))},abs:function(u){return o.map(u,(function(g){return m.abs(g)}))},norm:function(u,g){var b=0,w=0;for(isNaN(g)&&(g=2),h(u[0])&&(u=u[0]);w<u.length;w++)b+=m.pow(m.abs(u[w]),g);return m.pow(b,1/g)},angle:function(u,g){return m.acos(o.dot(u,g)/(o.norm(u)*o.norm(g)))},aug:function(u,g){var b,w=[];for(b=0;b<u.length;b++)w.push(u[b].slice());for(b=0;b<w.length;b++)l.apply(w[b],g[b]);return w},inv:function(u){for(var g,b=u.length,w=u[0].length,j=o.identity(b,w),L=o.gauss_jordan(u,j),I=[],k=0;k<b;k++)for(I[k]=[],g=w;g<L[0].length;g++)I[k][g-w]=L[k][g];return I},det:function u(g){if(g.length===2)return g[0][0]*g[1][1]-g[0][1]*g[1][0];for(var b=0,w=0;w<g.length;w++){for(var j=[],L=1;L<g.length;L++){j[L-1]=[];for(var I=0;I<g.length;I++)I<w?j[L-1][I]=g[L][I]:I>w&&(j[L-1][I-1]=g[L][I])}var k=w%2?-1:1;b+=u(j)*g[0][w]*k}return b},gauss_elimination:function(u,g){var b,w,j,L,I=0,k=0,O=u.length,W=u[0].length,P=1,oe=0,fe=[];for(b=(u=o.aug(u,g))[0].length,I=0;I<O;I++){for(w=u[I][I],k=I,L=I+1;L<W;L++)w<m.abs(u[L][I])&&(w=u[L][I],k=L);if(k!=I)for(L=0;L<b;L++)j=u[I][L],u[I][L]=u[k][L],u[k][L]=j;for(k=I+1;k<O;k++)for(P=u[k][I]/u[I][I],L=I;L<b;L++)u[k][L]=u[k][L]-P*u[I][L]}for(I=O-1;I>=0;I--){for(oe=0,k=I+1;k<=O-1;k++)oe+=fe[k]*u[I][k];fe[I]=(u[I][b-1]-oe)/u[I][I]}return fe},gauss_jordan:function(u,g){var b,w,j,L=o.aug(u,g),I=L.length,k=L[0].length,O=0;for(w=0;w<I;w++){var W=w;for(j=w+1;j<I;j++)m.abs(L[j][w])>m.abs(L[W][w])&&(W=j);var P=L[w];for(L[w]=L[W],L[W]=P,j=w+1;j<I;j++)for(O=L[j][w]/L[w][w],b=w;b<k;b++)L[j][b]-=L[w][b]*O}for(w=I-1;w>=0;w--){for(O=L[w][w],j=0;j<w;j++)for(b=k-1;b>w-1;b--)L[j][b]-=L[w][b]*L[j][w]/O;for(L[w][w]/=O,b=I;b<k;b++)L[w][b]/=O}return L},triaUpSolve:function(u,g){var b,w=u[0].length,j=o.zeros(1,w)[0],L=!1;return g[0].length!=null&&(g=g.map((function(I){return I[0]})),L=!0),o.arange(w-1,-1,-1).forEach((function(I){b=o.arange(I+1,w).map((function(k){return j[k]*u[I][k]})),j[I]=(g[I]-o.sum(b))/u[I][I]})),L?j.map((function(I){return[I]})):j},triaLowSolve:function(u,g){var b,w=u[0].length,j=o.zeros(1,w)[0],L=!1;return g[0].length!=null&&(g=g.map((function(I){return I[0]})),L=!0),o.arange(w).forEach((function(I){b=o.arange(I).map((function(k){return u[I][k]*j[k]})),j[I]=(g[I]-o.sum(b))/u[I][I]})),L?j.map((function(I){return[I]})):j},lu:function(u){var g,b=u.length,w=o.identity(b),j=o.zeros(u.length,u[0].length);return o.arange(b).forEach((function(L){j[0][L]=u[0][L]})),o.arange(1,b).forEach((function(L){o.arange(L).forEach((function(I){g=o.arange(I).map((function(k){return w[L][k]*j[k][I]})),w[L][I]=(u[L][I]-o.sum(g))/j[I][I]})),o.arange(L,b).forEach((function(I){g=o.arange(L).map((function(k){return w[L][k]*j[k][I]})),j[L][I]=u[g.length][I]-o.sum(g)}))})),[w,j]},cholesky:function(u){var g,b=u.length,w=o.zeros(u.length,u[0].length);return o.arange(b).forEach((function(j){g=o.arange(j).map((function(L){return m.pow(w[j][L],2)})),w[j][j]=m.sqrt(u[j][j]-o.sum(g)),o.arange(j+1,b).forEach((function(L){g=o.arange(j).map((function(I){return w[j][I]*w[L][I]})),w[L][j]=(u[j][L]-o.sum(g))/w[j][j]}))})),w},gauss_jacobi:function(u,g,b,w){for(var j,L,I,k,O=0,W=0,P=u.length,oe=[],fe=[],te=[];O<P;O++)for(oe[O]=[],fe[O]=[],te[O]=[],W=0;W<P;W++)O>W?(oe[O][W]=u[O][W],fe[O][W]=te[O][W]=0):O<W?(fe[O][W]=u[O][W],oe[O][W]=te[O][W]=0):(te[O][W]=u[O][W],oe[O][W]=fe[O][W]=0);for(I=o.multiply(o.multiply(o.inv(te),o.add(oe,fe)),-1),L=o.multiply(o.inv(te),g),j=b,k=o.add(o.multiply(I,b),L),O=2;m.abs(o.norm(o.subtract(k,j)))>w;)j=k,k=o.add(o.multiply(I,j),L),O++;return k},gauss_seidel:function(u,g,b,w){for(var j,L,I,k,O,W=0,P=u.length,oe=[],fe=[],te=[];W<P;W++)for(oe[W]=[],fe[W]=[],te[W]=[],j=0;j<P;j++)W>j?(oe[W][j]=u[W][j],fe[W][j]=te[W][j]=0):W<j?(fe[W][j]=u[W][j],oe[W][j]=te[W][j]=0):(te[W][j]=u[W][j],oe[W][j]=fe[W][j]=0);for(k=o.multiply(o.multiply(o.inv(o.add(te,oe)),fe),-1),I=o.multiply(o.inv(o.add(te,oe)),g),L=b,O=o.add(o.multiply(k,b),I),W=2;m.abs(o.norm(o.subtract(O,L)))>w;)L=O,O=o.add(o.multiply(k,L),I),W+=1;return O},SOR:function(u,g,b,w,j){for(var L,I,k,O,W,P=0,oe=u.length,fe=[],te=[],pe=[];P<oe;P++)for(fe[P]=[],te[P]=[],pe[P]=[],L=0;L<oe;L++)P>L?(fe[P][L]=u[P][L],te[P][L]=pe[P][L]=0):P<L?(te[P][L]=u[P][L],fe[P][L]=pe[P][L]=0):(pe[P][L]=u[P][L],fe[P][L]=te[P][L]=0);for(O=o.multiply(o.inv(o.add(pe,o.multiply(fe,j))),o.subtract(o.multiply(pe,1-j),o.multiply(te,j))),k=o.multiply(o.multiply(o.inv(o.add(pe,o.multiply(fe,j))),g),j),I=b,W=o.add(o.multiply(O,b),k),P=2;m.abs(o.norm(o.subtract(W,I)))>w;)I=W,W=o.add(o.multiply(O,I),k),P++;return W},householder:function(u){for(var g,b,w,j,L=u.length,I=u[0].length,k=0,O=[],W=[];k<L-1;k++){for(g=0,j=k+1;j<I;j++)g+=u[j][k]*u[j][k];for(g=(u[k+1][k]>0?-1:1)*m.sqrt(g),b=m.sqrt((g*g-u[k+1][k]*g)/2),(O=o.zeros(L,1))[k+1][0]=(u[k+1][k]-g)/(2*b),w=k+2;w<L;w++)O[w][0]=u[w][k]/(2*b);W=o.subtract(o.identity(L,I),o.multiply(o.multiply(O,o.transpose(O)),2)),u=o.multiply(W,o.multiply(u,W))}return u},QR:(A=o.sum,T=o.arange,function(u){var g,b,w,j=u.length,L=u[0].length,I=o.zeros(L,L);for(u=o.copy(u),b=0;b<L;b++){for(I[b][b]=m.sqrt(A(T(j).map((function(k){return u[k][b]*u[k][b]})))),g=0;g<j;g++)u[g][b]=u[g][b]/I[b][b];for(w=b+1;w<L;w++)for(I[b][w]=A(T(j).map((function(k){return u[k][b]*u[k][w]}))),g=0;g<j;g++)u[g][w]=u[g][w]-u[g][b]*I[b][w]}return[u,I]}),lstsq:function(u,g){var b=!1;g[0].length===void 0&&(g=g.map((function(oe){return[oe]})),b=!0);var w=o.QR(u),j=w[0],L=w[1],I=u[0].length,k=o.slice(j,{col:{end:I}}),O=(function(oe){var fe=(oe=o.copy(oe)).length,te=o.identity(fe);return o.arange(fe-1,-1,-1).forEach((function(pe){o.sliceAssign(te,{row:pe},o.divide(o.slice(te,{row:pe}),oe[pe][pe])),o.sliceAssign(oe,{row:pe},o.divide(o.slice(oe,{row:pe}),oe[pe][pe])),o.arange(pe).forEach((function(ie){var ee=o.multiply(oe[ie][pe],-1),q=o.slice(oe,{row:ie}),me=o.multiply(o.slice(oe,{row:pe}),ee);o.sliceAssign(oe,{row:ie},o.add(q,me));var De=o.slice(te,{row:ie}),ve=o.multiply(o.slice(te,{row:pe}),ee);o.sliceAssign(te,{row:ie},o.add(De,ve))}))})),te})(o.slice(L,{row:{end:I}})),W=o.transpose(k);W[0].length===void 0&&(W=[W]);var P=o.multiply(o.multiply(O,W),g);return P.length===void 0&&(P=[[P]]),b?P.map((function(oe){return oe[0]})):P},jacobi:function(u){for(var g,b,w,j,L,I,k,O=1,W=u.length,P=o.identity(W,W),oe=[];O===1;){for(L=u[0][1],w=0,j=1,g=0;g<W;g++)for(b=0;b<W;b++)g!=b&&L<m.abs(u[g][b])&&(L=m.abs(u[g][b]),w=g,j=b);for(I=u[w][w]===u[j][j]?u[w][j]>0?m.PI/4:-m.PI/4:m.atan(2*u[w][j]/(u[w][w]-u[j][j]))/2,(k=o.identity(W,W))[w][w]=m.cos(I),k[w][j]=-m.sin(I),k[j][w]=m.sin(I),k[j][j]=m.cos(I),P=o.multiply(P,k),u=o.multiply(o.multiply(o.inv(k),u),k),O=0,g=1;g<W;g++)for(b=1;b<W;b++)g!=b&&m.abs(u[g][b])>.001&&(O=1)}for(g=0;g<W;g++)oe.push(u[g][g]);return[P,oe]},rungekutta:function(u,g,b,w,j,L){var I,k,O;if(L===2)for(;w<=b;)j+=((I=g*u(w,j))+(k=g*u(w+g,j+I)))/2,w+=g;if(L===4)for(;w<=b;)j+=((I=g*u(w,j))+2*(k=g*u(w+g/2,j+I/2))+2*(O=g*u(w+g/2,j+k/2))+g*u(w+g,j+O))/6,w+=g;return j},romberg:function(u,g,b,w){for(var j,L,I,k,O,W=0,P=(b-g)/2,oe=[],fe=[],te=[];W<w/2;){for(O=u(g),I=g,k=0;I<=b;I+=P,k++)oe[k]=I;for(j=oe.length,I=1;I<j-1;I++)O+=(I%2!=0?4:2)*u(oe[I]);O=P/3*(O+u(b)),te[W]=O,P/=2,W++}for(L=te.length,j=1;L!==1;){for(I=0;I<L-1;I++)fe[I]=(m.pow(4,j)*te[I+1]-te[I])/(m.pow(4,j)-1);L=fe.length,te=fe,fe=[],j++}return te},richardson:function(u,g,b,w){function j(pe,ie){for(var ee,q=0,me=pe.length;q<me;q++)pe[q]===ie&&(ee=q);return ee}for(var L,I,k,O,W,P=m.abs(b-u[j(u,b)+1]),oe=0,fe=[],te=[];w>=P;)L=j(u,b+w),I=j(u,b),fe[oe]=(g[L]-2*g[I]+g[2*I-L])/(w*w),w/=2,oe++;for(O=fe.length,k=1;O!=1;){for(W=0;W<O-1;W++)te[W]=(m.pow(4,k)*fe[W+1]-fe[W])/(m.pow(4,k)-1);O=te.length,fe=te,te=[],k++}return fe},simpson:function(u,g,b,w){for(var j,L=(b-g)/w,I=u(g),k=[],O=g,W=0,P=1;O<=b;O+=L,W++)k[W]=O;for(j=k.length;P<j-1;P++)I+=(P%2!=0?4:2)*u(k[P]);return L/3*(I+u(b))},hermite:function(u,g,b,w){for(var j,L=u.length,I=0,k=0,O=[],W=[],P=[],oe=[];k<L;k++){for(O[k]=1,j=0;j<L;j++)k!=j&&(O[k]*=(w-u[j])/(u[k]-u[j]));for(W[k]=0,j=0;j<L;j++)k!=j&&(W[k]+=1/(u[k]-u[j]));P[k]=(1-2*(w-u[k])*W[k])*(O[k]*O[k]),oe[k]=(w-u[k])*(O[k]*O[k]),I+=P[k]*g[k]+oe[k]*b[k]}return I},lagrange:function(u,g,b){for(var w,j,L=0,I=0,k=u.length;I<k;I++){for(j=g[I],w=0;w<k;w++)I!=w&&(j*=(b-u[w])/(u[I]-u[w]));L+=j}return L},cubic_spline:function(u,g,b){for(var w,j,L=u.length,I=0,k=[],O=[],W=[],P=[],oe=[],fe=[];I<L-1;I++)P[I]=u[I+1]-u[I];for(W[0]=0,I=1;I<L-1;I++)W[I]=3/P[I]*(g[I+1]-g[I])-3/P[I-1]*(g[I]-g[I-1]);for(I=1;I<L-1;I++)k[I]=[],O[I]=[],k[I][I-1]=P[I-1],k[I][I]=2*(P[I-1]+P[I]),k[I][I+1]=P[I],O[I][0]=W[I];for(j=o.multiply(o.inv(k),O),w=0;w<L-1;w++)oe[w]=(g[w+1]-g[w])/P[w]-P[w]*(j[w+1][0]+2*j[w][0])/3,fe[w]=(j[w+1][0]-j[w][0])/(3*P[w]);for(w=0;w<L&&!(u[w]>b);w++);return g[w-=1]+(b-u[w])*oe[w]+o.sq(b-u[w])*j[w]+(b-u[w])*o.sq(b-u[w])*fe[w]},gauss_quadrature:function(){throw new Error("gauss_quadrature not yet implemented")},PCA:function(u){var g,b,w,j,L,I=u.length,k=u[0].length,O=0,W=[],P=[],oe=[],fe=[],te=[],pe=[],ie=[];for(O=0;O<I;O++)W[O]=o.sum(u[O])/k;for(O=0;O<k;O++)for(te[O]=[],g=0;g<I;g++)te[O][g]=u[g][O]-W[g];for(te=o.transpose(te),O=0;O<I;O++)for(pe[O]=[],g=0;g<I;g++)pe[O][g]=o.dot([te[O]],[te[g]])/(k-1);for(L=(w=o.jacobi(pe))[0],P=w[1],ie=o.transpose(L),O=0;O<P.length;O++)for(g=O;g<P.length;g++)P[O]<P[g]&&(b=P[O],P[O]=P[g],P[g]=b,oe=ie[O],ie[O]=ie[g],ie[g]=oe);for(j=o.transpose(te),O=0;O<I;O++)for(fe[O]=[],g=0;g<j.length;g++)fe[O][g]=o.dot([ie[O]],[j[g]]);return[u,P,ie,fe]}}),(function(u){for(var g=0;g<u.length;g++)(function(b){o.fn[b]=function(w,j){var L=this;return j?(setTimeout((function(){j.call(L,o.fn[b].call(L,w))}),15),this):typeof o[b](this,w)=="number"?o[b](this,w):o(o[b](this,w))}})(u[g])})("add divide multiply subtract dot pow exp log abs norm angle".split(" "))})(v,Math),(function(o,m){var A=[].slice,T=o.utils.isNumber,l=o.utils.isArray;function a(h,u,g,b){if(h>1||g>1||h<=0||g<=0)throw new Error("Proportions should be greater than 0 and less than 1");var w=(h*u+g*b)/(u+b);return(h-g)/m.sqrt(w*(1-w)*(1/u+1/b))}o.extend({zscore:function(){var h=A.call(arguments);return T(h[1])?(h[0]-h[1])/h[2]:(h[0]-o.mean(h[1]))/o.stdev(h[1],h[2])},ztest:function(){var h,u=A.call(arguments);return l(u[1])?(h=o.zscore(u[0],u[1],u[3]),u[2]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1)):u.length>2?(h=o.zscore(u[0],u[1],u[2]),u[3]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1)):(h=u[0],u[1]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1))}}),o.extend(o.fn,{zscore:function(h,u){return(h-this.mean())/this.stdev(u)},ztest:function(h,u,g){var b=m.abs(this.zscore(h,g));return u===1?o.normal.cdf(-b,0,1):2*o.normal.cdf(-b,0,1)}}),o.extend({tscore:function(){var h=A.call(arguments);return h.length===4?(h[0]-h[1])/(h[2]/m.sqrt(h[3])):(h[0]-o.mean(h[1]))/(o.stdev(h[1],!0)/m.sqrt(h[1].length))},ttest:function(){var h,u=A.call(arguments);return u.length===5?(h=m.abs(o.tscore(u[0],u[1],u[2],u[3])),u[4]===1?o.studentt.cdf(-h,u[3]-1):2*o.studentt.cdf(-h,u[3]-1)):T(u[1])?(h=m.abs(u[0]),u[2]==1?o.studentt.cdf(-h,u[1]-1):2*o.studentt.cdf(-h,u[1]-1)):(h=m.abs(o.tscore(u[0],u[1])),u[2]==1?o.studentt.cdf(-h,u[1].length-1):2*o.studentt.cdf(-h,u[1].length-1))}}),o.extend(o.fn,{tscore:function(h){return(h-this.mean())/(this.stdev(!0)/m.sqrt(this.cols()))},ttest:function(h,u){return u===1?1-o.studentt.cdf(m.abs(this.tscore(h)),this.cols()-1):2*o.studentt.cdf(-m.abs(this.tscore(h)),this.cols()-1)}}),o.extend({anovafscore:function(){var h,u,g,b,w,j,L,I,k=A.call(arguments);if(k.length===1){for(w=new Array(k[0].length),L=0;L<k[0].length;L++)w[L]=k[0][L];k=w}for(u=new Array,L=0;L<k.length;L++)u=u.concat(k[L]);for(g=o.mean(u),h=0,L=0;L<k.length;L++)h+=k[L].length*m.pow(o.mean(k[L])-g,2);for(h/=k.length-1,j=0,L=0;L<k.length;L++)for(b=o.mean(k[L]),I=0;I<k[L].length;I++)j+=m.pow(k[L][I]-b,2);return h/(j/(u.length-k.length))},anovaftest:function(){var h,u,g,b,w=A.call(arguments);if(T(w[0]))return 1-o.centralF.cdf(w[0],w[1],w[2]);var j=o.anovafscore(w);for(h=w.length-1,g=0,b=0;b<w.length;b++)g+=w[b].length;return u=g-h-1,1-o.centralF.cdf(j,h,u)},ftest:function(h,u,g){return 1-o.centralF.cdf(h,u,g)}}),o.extend(o.fn,{anovafscore:function(){return o.anovafscore(this.toArray())},anovaftes:function(){var h,u=0;for(h=0;h<this.length;h++)u+=this[h].length;return o.ftest(this.anovafscore(),this.length-1,u-this.length)}}),o.extend({qscore:function(){var h,u,g,b,w,j=A.call(arguments);return T(j[0])?(h=j[0],u=j[1],g=j[2],b=j[3],w=j[4]):(h=o.mean(j[0]),u=o.mean(j[1]),g=j[0].length,b=j[1].length,w=j[2]),m.abs(h-u)/(w*m.sqrt((1/g+1/b)/2))},qtest:function(){var h,u=A.call(arguments);u.length===3?(h=u[0],u=u.slice(1)):u.length===7?(h=o.qscore(u[0],u[1],u[2],u[3],u[4]),u=u.slice(5)):(h=o.qscore(u[0],u[1],u[2]),u=u.slice(3));var g=u[0],b=u[1];return 1-o.tukey.cdf(h,b,g-b)},tukeyhsd:function(h){for(var u=o.pooledstdev(h),g=h.map((function(k){return o.mean(k)})),b=h.reduce((function(k,O){return k+O.length}),0),w=[],j=0;j<h.length;++j)for(var L=j+1;L<h.length;++L){var I=o.qtest(g[j],g[L],h[j].length,h[L].length,u,b,h.length);w.push([[j,L],I])}return w}}),o.extend({normalci:function(){var h,u=A.call(arguments),g=new Array(2);return h=u.length===4?m.abs(o.normal.inv(u[1]/2,0,1)*u[2]/m.sqrt(u[3])):m.abs(o.normal.inv(u[1]/2,0,1)*o.stdev(u[2])/m.sqrt(u[2].length)),g[0]=u[0]-h,g[1]=u[0]+h,g},tci:function(){var h,u=A.call(arguments),g=new Array(2);return h=u.length===4?m.abs(o.studentt.inv(u[1]/2,u[3]-1)*u[2]/m.sqrt(u[3])):m.abs(o.studentt.inv(u[1]/2,u[2].length-1)*o.stdev(u[2],!0)/m.sqrt(u[2].length)),g[0]=u[0]-h,g[1]=u[0]+h,g},significant:function(h,u){return h<u}}),o.extend(o.fn,{normalci:function(h,u){return o.normalci(h,u,this.toArray())},tci:function(h,u){return o.tci(h,u,this.toArray())}}),o.extend(o.fn,{oneSidedDifferenceOfProportions:function(h,u,g,b){var w=a(h,u,g,b);return o.ztest(w,1)},twoSidedDifferenceOfProportions:function(h,u,g,b){var w=a(h,u,g,b);return o.ztest(w,2)}})})(v,Math),v.models=(function(){function o(A,T){var l=A.length,a=T[0].length-1,h=l-a-1,u=v.lstsq(T,A),g=v.multiply(T,u.map((function(k){return[k]}))).map((function(k){return k[0]})),b=v.subtract(A,g),w=v.mean(A),j=v.sum(g.map((function(k){return Math.pow(k-w,2)}))),L=v.sum(A.map((function(k,O){return Math.pow(k-g[O],2)}))),I=j+L;return{exog:T,endog:A,nobs:l,df_model:a,df_resid:h,coef:u,predict:g,resid:b,ybar:w,SST:I,SSE:j,SSR:L,R2:j/I}}function m(A){var T,l,a=(T=A.exog,l=T[0].length,v.arange(l).map((function(L){var I=v.arange(l).filter((function(k){return k!==L}));return o(v.col(T,L).map((function(k){return k[0]})),v.col(T,I))}))),h=Math.sqrt(A.SSR/A.df_resid),u=a.map((function(L){var I=L.SST,k=L.R2;return h/Math.sqrt(I*(1-k))})),g=A.coef.map((function(L,I){return(L-0)/u[I]})),b=g.map((function(L){var I=v.studentt.cdf(L,A.df_resid);return 2*(I>.5?1-I:I)})),w=v.studentt.inv(.975,A.df_resid),j=A.coef.map((function(L,I){var k=w*u[I];return[L-k,L+k]}));return{se:u,t:g,p:b,sigmaHat:h,interval95:j}}return{ols:function(A,T){var l=o(A,T),a=m(l),h=(function(g){var b,w,j,L=g.R2/g.df_model/((1-g.R2)/g.df_resid);return{F_statistic:L,pvalue:1-(b=L,w=g.df_model,j=g.df_resid,v.beta.cdf(b/(j/w+b),w/2,j/2))}})(l),u=1-(1-l.R2)*((l.nobs-1)/l.df_resid);return l.t=a,l.f=h,l.adjust_R2=u,l}}})(),v.extend({buildxmatrix:function(){for(var o=new Array(arguments.length),m=0;m<arguments.length;m++)o[m]=[1].concat(arguments[m]);return v(o)},builddxmatrix:function(){for(var o=new Array(arguments[0].length),m=0;m<arguments[0].length;m++)o[m]=[1].concat(arguments[0][m]);return v(o)},buildjxmatrix:function(o){for(var m=new Array(o.length),A=0;A<o.length;A++)m[A]=o[A];return v.builddxmatrix(m)},buildymatrix:function(o){return v(o).transpose()},buildjymatrix:function(o){return o.transpose()},matrixmult:function(o,m){var A,T,l,a,h;if(o.cols()==m.rows()){if(m.rows()>1){for(a=[],A=0;A<o.rows();A++)for(a[A]=[],T=0;T<m.cols();T++){for(h=0,l=0;l<o.cols();l++)h+=o.toArray()[A][l]*m.toArray()[l][T];a[A][T]=h}return v(a)}for(a=[],A=0;A<o.rows();A++)for(a[A]=[],T=0;T<m.cols();T++){for(h=0,l=0;l<o.cols();l++)h+=o.toArray()[A][l]*m.toArray()[T];a[A][T]=h}return v(a)}},regress:function(o,m){var A=v.xtranspxinv(o),T=o.transpose(),l=v.matrixmult(v(A),T);return v.matrixmult(l,m)},regresst:function(o,m,A){var T=v.regress(o,m),l={anova:{}},a=v.jMatYBar(o,T);l.yBar=a;var h=m.mean();l.anova.residuals=v.residuals(m,a),l.anova.ssr=v.ssr(a,h),l.anova.msr=l.anova.ssr/(o[0].length-1),l.anova.sse=v.sse(m,a),l.anova.mse=l.anova.sse/(m.length-(o[0].length-1)-1),l.anova.sst=v.sst(m,h),l.anova.mst=l.anova.sst/(m.length-1),l.anova.r2=1-l.anova.sse/l.anova.sst,l.anova.r2<0&&(l.anova.r2=0),l.anova.fratio=l.anova.msr/l.anova.mse,l.anova.pvalue=v.anovaftest(l.anova.fratio,o[0].length-1,m.length-(o[0].length-1)-1),l.anova.rmse=Math.sqrt(l.anova.mse),l.anova.r2adj=1-l.anova.mse/l.anova.mst,l.anova.r2adj<0&&(l.anova.r2adj=0),l.stats=new Array(o[0].length);for(var u,g,b,w=v.xtranspxinv(o),j=0;j<T.length;j++)u=Math.sqrt(l.anova.mse*Math.abs(w[j][j])),g=Math.abs(T[j]/u),b=v.ttest(g,m.length-o[0].length-1,A),l.stats[j]=[T[j],u,g,b];return l.regress=T,l},xtranspx:function(o){return v.matrixmult(o.transpose(),o)},xtranspxinv:function(o){var m=v.matrixmult(o.transpose(),o);return v.inv(m)},jMatYBar:function(o,m){var A=v.matrixmult(o,m);return new v(A)},residuals:function(o,m){return v.matrixsubtract(o,m)},ssr:function(o,m){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-m,2);return A},sse:function(o,m){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-m[T],2);return A},sst:function(o,m){for(var A=0,T=0;T<o.length;T++)A+=Math.pow(o[T]-m,2);return A},matrixsubtract:function(o,m){for(var A=new Array(o.length),T=0;T<o.length;T++){A[T]=new Array(o[T].length);for(var l=0;l<o[T].length;l++)A[T][l]=o[T][l]-m[T][l]}return v(A)}}),v.jStat=v,v)},960:function(_,v,o){let m=o(592);_.exports=(function(A){function T(j,L){let I=L.split("."),k=j;for(let O of I){if(k==null)return;k=k[O]}return k}for(let j=0;j<Object.keys(m).length;j++){let L,I=Object.keys(m)[j],k=[];if(typeof m[I]=="object"){k=Object.keys(m[I]),L=Object.values(m[I]);for(let O=0;O<L.length;O++)if(typeof L[O]=="object"){let W=k[O];m[I][W]&&(k=[...k,...Object.keys(m[I][W]).map((P=>W+"."+P))],k.splice(k.indexOf(W),1))}}if(k.length<1)A[I]=m[I];else for(let O=0;O<k.length;O++)typeof T(m[I],k[O])=="function"&&(A[I]=T(m[I],k[O]))}let l=function(j){return typeof j=="number"&&(j=parseInt(j)),j},a=null,h=null,u=null;A.TABLE=function(){return u},A.COLUMN=A.COL=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(h))),l(a)+1},A.ROW=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(h))),l(h)+1},A.CELL=function(){return w.getColumnNameFromCoords(a,h)},A.VALUE=function(j,L,I){return u.getValueFromCoords(l(j)-1,l(L)-1,I)},A.THISROWCELL=function(j){return u.getValueFromCoords(l(j)-1,l(h))};let g=function(j,L){for(let I=0;I<j.length;I++){let k=w.getTokensFromRange(j[I]);L=L.replace(j[I],"["+k.join(",")+"]")}return L},b=function(j){return typeof j=="string"&&(j=j.trim()),!isNaN(j)&&j!==null&&j!==""},w=function(j,L,I,k,O){u=O,a=I,h=k;let W="",P={};if(L)if(L.size){let te,pe=null;L.forEach((function(ie,ee){te=ee.replace(/!/g,"."),te.indexOf(".")!==-1&&(te=te.split("."),P[te[0]]=!0)})),te=Object.keys(P);for(let ie=0;ie<te.length;ie++)W+="var "+te[ie]+" = {};";L.forEach((function(ie,ee){te=ee.replace(/!/g,"."),ie===null||b(ie)||(pe=ie.match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g),pe&&pe.length&&(ie=updateRanges(pe,ie))),te.indexOf(".")>0?W+=te+" = "+L.get(ee)+`;
`:W+="var "+te+" = "+ie+`;
`}))}else{let te=Object.keys(L);if(te.length){let pe,ie={};for(let ee=0;ee<te.length;ee++)if(pe=te[ee].replace(/\!/g,"."),pe.indexOf(".")>0){let q=q.split(".");ie[q[0]]={}}pe=Object.keys(ie);for(let ee=0;ee<pe.length;ee++)W+="var "+pe[ee]+" = {};";for(let ee=0;ee<te.length;ee++){if(pe=te[ee].replace(/!/g,"."),L[te[ee]]!==null&&!b(L[te[ee]])){let q=L[te[ee]].match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);q&&q.length&&(L[te[ee]]=g(q,L[te[ee]]))}pe.indexOf(".")>0?W+=pe+" = "+L[te[ee]]+`;
`:W+="var "+pe+" = "+L[te[ee]]+`;
`}}}let oe=(j=(function(te,pe){let ie="",ee=0,q=["=","!",">","<"];for(let me=0;me<te.length;me++)te[me]==='"'&&(ee=ee===0?1:0),ee===1?ie+=te[me]:(ie+=te[me].toUpperCase(),pe===!0&&me>0&&te[me]==="="&&q.indexOf(te[me-1])===-1&&q.indexOf(te[me+1])===-1&&(ie+="="));return ie=ie.replace(/\^/g,"**"),ie=ie.replace(/<>/g,"!="),ie=ie.replace(/&/g,"+"),ie=ie.replace(/\$/g,""),ie})(j=(j=j.replace(/\$/g,"")).replace(/!/g,"."),!0)).match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);oe&&oe.length&&(j=g(oe,j));let fe=new Function(W+"; return "+j)();return fe===null&&(fe=0),fe};return w.getColumnNameFromCoords=function(j,L){return I=parseInt(j),k="",I>701?(k+=String.fromCharCode(64+parseInt(I/676)),k+=String.fromCharCode(64+parseInt(I%676/26))):I>25&&(k+=String.fromCharCode(64+parseInt(I/26))),k+String.fromCharCode(65+I%26)+(parseInt(L)+1);var I,k},w.getCoordsFromColumnName=function(j){var L=/^[a-zA-Z]+/.exec(j);if(L){for(var I=0,k=0;k<L[0].length;k++)I+=parseInt(L[0].charCodeAt(k)-64)*Math.pow(26,L[0].length-1-k);--I<0&&(I=0);var O=parseInt(/[0-9]+$/.exec(j))||null;return O>0&&O--,[I,O]}},w.getRangeFromTokens=function(j){j=j.filter((function(O){return O!="#REF!"}));for(var L="",I="",k=0;k<j.length;k++)j[k].indexOf(".")>=0?L=".":j[k].indexOf("!")>=0&&(L="!"),L&&(I=j[k].split(L),j[k]=I[1],I=I[0]+L);return j.sort((function(O,W){var P=Helpers.getCoordsFromColumnName(O),oe=Helpers.getCoordsFromColumnName(W);return P[1]>oe[1]?1:P[1]<oe[1]?-1:P[0]>oe[0]?1:P[0]<oe[0]?-1:0})),j.length?I+(j[0]+":")+j[j.length-1]:"#REF!"},w.getTokensFromRange=function(j){if(j.indexOf(".")>0){var L=j.split(".");j=L[1],L=L[0]+"."}else j.indexOf("!")>0?(L=j.split("!"),j=L[1],L=L[0]+"!"):L="";j=j.split(":");var I=w.getCoordsFromColumnName(j[0]),k=w.getCoordsFromColumnName(j[1]);if(I[0]<=k[0])var O=I[0],W=k[0];else O=k[0],W=I[0];if(I[1]===null&&k[1]==null)for(var P=null,oe=null,fe=Object.keys(vars),te=0;te<fe.length;te++){var pe=w.getCoordsFromColumnName(fe[te]);pe[0]===I[0]&&(P===null||pe[1]<P)&&(P=pe[1]),pe[0]===k[0]&&(oe===null||pe[1]>oe)&&(oe=pe[1])}else I[1]<=k[1]?(P=I[1],oe=k[1]):(P=k[1],oe=I[1]);for(var ie=[],ee=P;ee<=oe;ee++){var q=[];for(te=O;te<=W;te++)q.push(L+w.getColumnNameFromCoords(te,ee));ie.push(q)}return ie},w.setFormula=function(j){let L=Object.keys(j);for(let I=0;I<L.length;I++)typeof j[L[I]]=="function"&&(A[L[I]]=j[L[I]])},w.basic=!0,w})(typeof window>"u"?o.g:window)},592:function(_,v,o){"use strict";var m=o(162),A=o(765);let T=new Error("#NULL!"),l=new Error("#DIV/0!"),a=new Error("#VALUE!"),h=new Error("#REF!"),u=new Error("#NAME?"),g=new Error("#NUM!"),b=new Error("#N/A"),w=new Error("#ERROR!"),j=new Error("#GETTING_DATA");var L=Object.freeze({__proto__:null,data:j,div0:l,error:w,na:b,name:u,nil:T,num:g,ref:h,value:a});function I(e){let t=[];return k(e,(d=>{t.push(d)})),t}function k(e,t){let d=-1,C=e.length;for(;++d<C&&t(e[d],d,e)!==!1;);return e}function O(e){let t,d=e.length;for(;d--;)if(t=e[d],typeof t!="number")if(t!==!0)if(t!==!1){if(typeof t=="string"){let C=F(t);e[d]=C instanceof Error?0:C}}else e[d]=0;else e[d]=1;return e}function W(e,t){if(!e)return a;e.every((S=>Array.isArray(S)))&&e.length!==0||(e=[[...e]]),e.map(((S,U)=>{S.map(((X,ae)=>{X||(e[U][ae]=0)}))}));let d=e.reduce(((S,U,X)=>U.length>e[S].length?X:S),0),C=e[d].length;return e.map((S=>[...S,...Array(C-S.length).fill(t||0)]))}function P(){let e;if(arguments.length===1){let d=arguments[0];e=(t=d)!=null&&typeof t.length=="number"&&typeof t!="string"?I.apply(null,arguments):[d]}else e=Array.from(arguments);for(var t;!fe(e);)e=oe(e);return e}function oe(e){return e&&e.reduce?e.reduce(((t,d)=>{let C=Array.isArray(t),S=Array.isArray(d);return C&&S?t.concat(d):C?(t.push(d),t):S?[t].concat(d):[t,d]})):[e]}function fe(e){if(!e)return!1;for(let t=0;t<e.length;++t)if(Array.isArray(e[t]))return!1;return!0}function te(e,t){return t=t||1,e&&typeof e.slice=="function"?e.slice(t):e}function pe(e){return e?e[0].map(((t,d)=>e.map((C=>C[d])))):a}function ie(e,t){let d=null;return k(e,((C,S)=>{if(C[0]===t)return d=S,!1})),d??a}function ee(){for(let e=0;e<arguments.length;e++)if(arguments[e]instanceof Error)return arguments[e]}function q(){let e=arguments.length;for(;e--;)if(arguments[e]instanceof Error)return!0;return!1}function me(e){return Math.round(e*1e14)/1e14}function De(){return P.apply(null,arguments).filter((e=>typeof e=="number"))}function ve(e){if(typeof e=="boolean"||e instanceof Error)return e;if(typeof e=="number")return e!==0;if(typeof e=="string"){let t=e.toUpperCase();if(t==="TRUE")return!0;if(t==="FALSE")return!1}return e instanceof Date&&!isNaN(e)||a}function Me(e){if(!isNaN(e)){if(e instanceof Date)return new Date(e);let t=parseFloat(e);return t<0||t>=2958466?g:(function(d){d<60&&(d+=1);let C=Math.floor(d-25569),S=new Date(86400*C*1e3),U=d-Math.floor(d)+1e-7,X=Math.floor(86400*U),ae=X%60;X-=ae;let xe=Math.floor(X/3600),Ne=Math.floor(X/60)%60,He=S.getUTCDate(),qe=S.getUTCMonth();return d>=60&&d<61&&(He=29,qe=1),new Date(S.getUTCFullYear(),qe,He,xe,Ne,ae)})(t)}return typeof e!="string"||(e=/(\d{4})-(\d\d?)-(\d\d?)$/.test(e)?new Date(e+"T00:00:00.000"):new Date(e),isNaN(e))?a:e}function Ue(e){let t,d=e.length;for(;d--;){if(t=Me(e[d]),t===a)return t;e[d]=t}return e}function F(e){return e instanceof Error?e:e==null?0:(typeof e=="boolean"&&(e=+e),isNaN(e)||e===""?a:parseFloat(e))}function be(e){let t,d;if(!e||(t=e.length)===0)return a;for(;t--;){if(e[t]instanceof Error)return e[t];if(d=F(e[t]),d instanceof Error)return d;e[t]=d}return e}function Be(e){return e instanceof Error?e:e==null?"":e.toString()}function $e(){let e=arguments.length;for(;e--;)if(typeof arguments[e]=="string")return!0;return!1}function ke(e){return e!=null}let Ae="=",ze=[">",">=","<","<=","=","<>"],_e="operator",Re="literal",We=[_e,Re],Ve=_e,Ze=Re;function et(e,t){if(We.indexOf(t)===-1)throw new Error("Unsupported token type: "+t);return{value:e,type:t}}function ct(e){return(function(t){let d="",C=[];for(let S=0;S<t.length;S++){let U=t[S];S===0&&ze.indexOf(U)>=0?C.push(et(U,Ve)):d+=U}return d.length>0&&C.push(et((function(S){return typeof S!="string"||/^\d+(\.\d+)?$/.test(S)&&(S=S.indexOf(".")===-1?parseInt(S,10):parseFloat(S)),S})(d),Ze)),C.length>0&&C[0].type!==Ve&&C.unshift(et(Ae,Ve)),C})((function(t){let d=t.length,C=[],S=0,U="",X="";for(;S<d;){let ae=t.charAt(S);switch(ae){case">":case"<":case"=":X+=ae,U.length>0&&(C.push(U),U="");break;default:X.length>0&&(C.push(X),X=""),U+=ae}S++}return U.length>0&&C.push(U),X.length>0&&C.push(X),C})(e))}let at=function(e){let t=[],d;for(let C=0;C<e.length;C++){let S=e[C];switch(S.type){case Ve:d=S.value;break;case Ze:t.push(S.value)}}return(function(C,S){let U=!1;switch(S){case">":U=C[0]>C[1];break;case">=":U=C[0]>=C[1];break;case"<":U=C[0]<C[1];break;case"<=":U=C[0]<=C[1];break;case"=":U=C[0]==C[1];break;case"<>":U=C[0]!=C[1]}return U})(t,d)},kt={};function Vt(e){return[a,h,l,g,u,T].indexOf(e)>=0||typeof e=="number"&&(isNaN(e)||!isFinite(e))}function _t(e){return Vt(e)||e===b}function Ut(e){return e===!0||e===!1}function Mt(e){return typeof e=="number"&&!isNaN(e)&&isFinite(e)}function Wt(e){return typeof e=="string"}function Dt(){let e=[];for(let t=0;t<arguments.length;++t){let d=!1,C=arguments[t];for(let S=0;S<e.length&&(d=e[S]===C,!d);++S);d||e.push(C)}return e}function St(e,t,d,C){if(!t||!d)return b;C=!(C===0||C===!1);let S=b,U=typeof e=="number",X=!1;for(let ae=0;ae<t.length;ae++){let xe=t[ae];if(xe[0]===e){S=d<xe.length+1?xe[d-1]:h;break}!X&&(U&&C&&xe[0]<=e||C&&typeof xe[0]=="string"&&xe[0].localeCompare(e)<0)&&(S=d<xe.length+1?xe[d-1]:h),U&&xe[0]>e&&(X=!0)}return S}function jt(){let e=P(arguments).filter(ke);if(e.length===0)return l;let t=ee.apply(void 0,e);if(t)return t;let d=De(e),C=d.length,S,U=0,X=0;for(let ae=0;ae<C;ae++)U+=d[ae],X+=1;return S=U/X,isNaN(S)&&(S=g),S}function Ot(){let e=P(arguments).filter(ke);if(e.length===0)return l;let t=ee.apply(void 0,e);if(t)return t;let d=e,C=d.length,S,U=0,X=0;for(let ae=0;ae<C;ae++){let xe=d[ae];typeof xe=="number"&&(U+=xe),xe===!0&&U++,xe!==null&&X++}return S=U/X,isNaN(S)&&(S=g),S}kt.TYPE=e=>{switch(e){case T:return 1;case l:return 2;case a:return 3;case h:return 4;case u:return 5;case g:return 6;case b:return 7;case j:return 8}return b};let ut={DIST:function(e,t,d,C,S,U){return arguments.length<4?a:(S=S===void 0?0:S,U=U===void 0?1:U,q(e=F(e),t=F(t),d=F(d),S=F(S),U=F(U))?a:(e=(e-S)/(U-S),C?m.beta.cdf(e,t,d):m.beta.pdf(e,t,d)))},INV:(e,t,d,C,S)=>(C=C===void 0?0:C,S=S===void 0?1:S,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S))?a:m.beta.inv(e,t,d)*(S-C)+C)},Tt={DIST:(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d),C=F(C))?a:C?m.binomial.cdf(e,t,d):m.binomial.pdf(e,t,d)};Tt.DIST.RANGE=(e,t,d,C)=>{if(C=C===void 0?d:C,q(e=F(e),t=F(t),d=F(d),C=F(C)))return a;let S=0;for(let U=d;U<=C;U++)S+=Le(e,U)*Math.pow(t,U)*Math.pow(1-t,e-U);return S},Tt.INV=(e,t,d)=>{if(q(e=F(e),t=F(t),d=F(d)))return a;let C=0;for(;C<=e;){if(m.binomial.cdf(C,e,t)>=d)return C;C++}};let gt={DIST:(e,t,d)=>q(e=F(e),t=F(t))?a:d?m.chisquare.cdf(e,t):m.chisquare.pdf(e,t)};gt.DIST.RT=(e,t)=>!e|!t?b:e<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:1-m.chisquare.cdf(e,t),gt.INV=(e,t)=>q(e=F(e),t=F(t))?a:m.chisquare.inv(e,t),gt.INV.RT=(e,t)=>!e|!t?b:e<0||e>1||t<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:m.chisquare.inv(1-e,t),gt.TEST=function(e,t){if(arguments.length!==2)return b;if(!(e instanceof Array&&t instanceof Array)||e.length!==t.length||e[0]&&t[0]&&e[0].length!==t[0].length)return a;let d=e.length,C,S,U;for(S=0;S<d;S++)e[S]instanceof Array||(C=e[S],e[S]=[],e[S].push(C)),t[S]instanceof Array||(C=t[S],t[S]=[],t[S].push(C));let X=e[0].length,ae=X===1?d-1:(d-1)*(X-1),xe=0,Ne=Math.PI;for(S=0;S<d;S++)for(U=0;U<X;U++)xe+=Math.pow(e[S][U]-t[S][U],2)/t[S][U];return Math.round(1e6*(function(He,qe){let Fe=Math.exp(-.5*He);qe%2==1&&(Fe*=Math.sqrt(2*He/Ne));let Ke=qe;for(;Ke>=2;)Fe=Fe*He/Ke,Ke-=2;let tt=Fe,nt=qe;for(;tt>1e-10*Fe;)nt+=2,tt=tt*He/nt,Fe+=tt;return 1-Fe})(xe,ae))/1e6};let M={};function D(){return De(P(arguments)).length}function p(){let e=P(arguments);return e.length-s(e)}function s(){let e=P(arguments),t,d=0;for(let C=0;C<e.length;C++)t=e[C],t!=null&&t!==""||d++;return d}M.NORM=(e,t,d)=>q(e=F(e),t=F(t),d=F(d))?a:m.normalci(1,e,t,d)[1]-1,M.T=(e,t,d)=>q(e=F(e),t=F(t),d=F(d))?a:m.tci(1,e,t,d)[1]-1;let H={P:(e,t)=>{if(q(e=be(P(e)),t=be(P(t))))return a;let d=m.mean(e),C=m.mean(t),S=0,U=e.length;for(let X=0;X<U;X++)S+=(e[X]-d)*(t[X]-C);return S/U},S:(e,t)=>q(e=be(P(e)),t=be(P(t)))?a:m.covariance(e,t)},ne={DIST:(e,t,d)=>q(e=F(e),t=F(t))?a:d?m.exponential.cdf(e,t):m.exponential.pdf(e,t)},re={};function z(e,t,d){if(q(e=F(e),t=be(P(t)),d=be(P(d))))return a;let C=m.mean(d),S=m.mean(t),U=d.length,X=0,ae=0;for(let Ne=0;Ne<U;Ne++)X+=(d[Ne]-C)*(t[Ne]-S),ae+=Math.pow(d[Ne]-C,2);let xe=X/ae;return S-xe*C+xe*e}function R(e){return(e=F(e))instanceof Error?e:e===0||parseInt(e,10)===e&&e<0?g:m.gammafn(e)}function V(e){return(e=F(e))instanceof Error?e:m.gammaln(e)}re.DIST=(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d))?a:C?m.centralF.cdf(e,t,d):m.centralF.pdf(e,t,d),re.DIST.RT=function(e,t,d){return arguments.length!==3?b:e<0||t<1||d<1?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:1-m.centralF.cdf(e,t,d)},re.INV=(e,t,d)=>q(e=F(e),t=F(t),d=F(d))?a:e<=0||e>1?g:m.centralF.inv(e,t,d),re.INV.RT=function(e,t,d){return arguments.length!==3?b:e<0||e>1||t<1||t>Math.pow(10,10)||d<1||d>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:m.centralF.inv(1-e,t,d)},re.TEST=(e,t)=>{if(!e||!t||!(e instanceof Array&&t instanceof Array))return b;if(e.length<2||t.length<2)return l;let d=(U,X)=>{let ae=0;for(let xe=0;xe<U.length;xe++)ae+=Math.pow(U[xe]-X,2);return ae},C=bt(e)/e.length,S=bt(t)/t.length;return d(e,C)/(e.length-1)/(d(t,S)/(t.length-1))},R.DIST=function(e,t,d,C){return arguments.length!==4?b:e<0||t<=0||d<=0||typeof e!="number"||typeof t!="number"||typeof d!="number"?a:C?m.gamma.cdf(e,t,d,!0):m.gamma.pdf(e,t,d,!1)},R.INV=function(e,t,d){return arguments.length!==3?b:e<0||e>1||t<=0||d<=0?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:m.gamma.inv(e,t,d)},V.PRECISE=function(e){return arguments.length!==1?b:e<=0?g:typeof e!="number"?a:m.gammaln(e)};let G={};function le(e,t){return q(e=be(P(e)),t=F(t))?e:t<0||e.length<t?a:e.sort(((d,C)=>C-d))[t-1]}function ge(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=m.mean(e),C=m.mean(t),S=t.length,U=0,X=0;for(let xe=0;xe<S;xe++)U+=(t[xe]-C)*(e[xe]-d),X+=Math.pow(t[xe]-C,2);let ae=U/X;return[ae,d-ae*C]}G.DIST=(e,t,d,C,S)=>{if(q(e=F(e),t=F(t),d=F(d),C=F(C)))return a;function U(X,ae,xe,Ne){return Le(xe,X)*Le(Ne-xe,ae-X)/Le(Ne,ae)}return S?(function(X,ae,xe,Ne){let He=0;for(let qe=0;qe<=X;qe++)He+=U(qe,ae,xe,Ne);return He})(e,t,d,C):U(e,t,d,C)};let ue={};function we(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=De(e);return d.length===0?0:Math.max.apply(Math,d)}function Se(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=O(e),C=m.median(d);return isNaN(C)&&(C=g),C}function Te(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=De(e);return d.length===0?0:Math.min.apply(Math,d)}ue.DIST=(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d))?a:C?m.lognormal.cdf(e,t,d):m.lognormal.pdf(e,t,d),ue.INV=(e,t,d)=>q(e=F(e),t=F(t),d=F(d))?a:m.lognormal.inv(e,t,d);let Oe={MULT:function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=e.length,d={},C,S=[],U=0;for(let X=0;X<t;X++)C=e[X],d[C]=d[C]?d[C]+1:1,d[C]>U&&(U=d[C],S=[]),d[C]===U&&(S[S.length]=C);return S},SNGL:function(){let e=be(P(arguments));return e instanceof Error?e:Oe.MULT(e).sort(((t,d)=>t-d))[0]}},Xe={DIST:(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d))?a:C?m.negbin.cdf(e,t,d):m.negbin.pdf(e,t,d)},Ye={};function ye(e,t){if(q(t=be(P(t)),e=be(P(e))))return a;let d=m.mean(e),C=m.mean(t),S=e.length,U=0,X=0,ae=0;for(let xe=0;xe<S;xe++)U+=(e[xe]-d)*(t[xe]-C),X+=Math.pow(e[xe]-d,2),ae+=Math.pow(t[xe]-C,2);return U/Math.sqrt(X*ae)}Ye.DIST=(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d))?a:d<=0?g:C?m.normal.cdf(e,t,d):m.normal.pdf(e,t,d),Ye.INV=(e,t,d)=>q(e=F(e),t=F(t),d=F(d))?a:m.normal.inv(e,t,d),Ye.S={},Ye.S.DIST=(e,t)=>(e=F(e))instanceof Error?a:t?m.normal.cdf(e,0,1):m.normal.pdf(e,0,1),Ye.S.INV=e=>(e=F(e))instanceof Error?a:m.normal.inv(e,0,1);let de={EXC:(e,t)=>{if(q(e=be(P(e)),t=F(t)))return a;let d=(e=e.sort(((U,X)=>U-X))).length;if(t<1/(d+1)||t>1-1/(d+1))return g;let C=t*(d+1)-1,S=Math.floor(C);return me(C===S?e[C]:e[S]+(C-S)*(e[S+1]-e[S]))},INC:(e,t)=>{if(q(e=be(P(e)),t=F(t)))return a;let d=t*((e=e.sort(((S,U)=>S-U))).length-1),C=Math.floor(d);return me(d===C?e[d]:e[C]+(d-C)*(e[C+1]-e[C]))}},Ce={EXC:(e,t,d)=>{if(d=d===void 0?3:d,q(e=be(P(e)),t=F(t),d=F(d)))return a;e=e.sort(((He,qe)=>He-qe));let C=Dt.apply(null,e),S=e.length,U=C.length,X=Math.pow(10,d),ae=0,xe=!1,Ne=0;for(;!xe&&Ne<U;)t===C[Ne]?(ae=(e.indexOf(C[Ne])+1)/(S+1),xe=!0):t>=C[Ne]&&(t<C[Ne+1]||Ne===U-1)&&(ae=(e.indexOf(C[Ne])+1+(t-C[Ne])/(C[Ne+1]-C[Ne]))/(S+1),xe=!0),Ne++;return Math.floor(ae*X)/X},INC:(e,t,d)=>{if(d=d===void 0?3:d,q(e=be(P(e)),t=F(t),d=F(d)))return a;e=e.sort(((He,qe)=>He-qe));let C=Dt.apply(null,e),S=e.length,U=C.length,X=Math.pow(10,d),ae=0,xe=!1,Ne=0;for(;!xe&&Ne<U;)t===C[Ne]?(ae=e.indexOf(C[Ne])/(S-1),xe=!0):t>=C[Ne]&&(t<C[Ne+1]||Ne===U-1)&&(ae=(e.indexOf(C[Ne])+(t-C[Ne])/(C[Ne+1]-C[Ne]))/(S-1),xe=!0),Ne++;return Math.floor(ae*X)/X}},Y={DIST:(e,t,d)=>q(e=F(e),t=F(t))?a:d?m.poisson.cdf(e,t):m.poisson.pdf(e,t)},J={EXC:(e,t)=>{if(q(e=be(P(e)),t=F(t)))return a;switch(t){case 1:return de.EXC(e,.25);case 2:return de.EXC(e,.5);case 3:return de.EXC(e,.75);default:return g}},INC:(e,t)=>{if(q(e=be(P(e)),t=F(t)))return a;switch(t){case 1:return de.INC(e,.25);case 2:return de.INC(e,.5);case 3:return de.INC(e,.75);default:return g}}},N={};function B(){let e=be(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,C=0;for(let S=0;S<d;S++)C+=Math.pow(e[S]-t,3);return d*C/((d-1)*(d-2)*Math.pow(m.stdev(e,!0),3))}function Z(e,t){return q(e=be(P(e)),t=F(t))?e:e.sort(((d,C)=>d-C))[t-1]}N.AVG=(e,t,d)=>{if(q(e=F(e),t=be(P(t))))return a;let C=(d=d||!1)?(X,ae)=>X-ae:(X,ae)=>ae-X,S=(t=(t=P(t)).sort(C)).length,U=0;for(let X=0;X<S;X++)t[X]===e&&U++;return U>1?(2*t.indexOf(e)+U+1)/2:t.indexOf(e)+1},N.EQ=(e,t,d)=>{if(q(e=F(e),t=be(P(t))))return a;let C=(d=d||!1)?(S,U)=>S-U:(S,U)=>U-S;return(t=t.sort(C)).indexOf(e)+1},B.P=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,C=0,S=0;for(let U=0;U<d;U++)S+=Math.pow(e[U]-t,3),C+=Math.pow(e[U]-t,2);return S/=d,C/=d,S/Math.pow(C,1.5)};let he={P:function(){let e=K.P.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},S:function(){let e=K.S.apply(this,arguments);return Math.sqrt(e)}},se={DIST:(e,t,d)=>d!==1&&d!==2?g:d===1?se.DIST.RT(e,t):se.DIST["2T"](e,t)};se.DIST["2T"]=function(e,t){return arguments.length!==2?b:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:2*(1-m.studentt.cdf(e,t))},se.DIST.RT=function(e,t){return arguments.length!==2?b:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:1-m.studentt.cdf(e,t)},se.INV=(e,t)=>q(e=F(e),t=F(t))?a:m.studentt.inv(e,t),se.INV["2T"]=(e,t)=>(e=F(e),t=F(t),e<=0||e>1||t<1?g:q(e,t)?a:Math.abs(m.studentt.inv(e/2,t))),se.TEST=(e,t)=>{if(q(e=be(P(e)),t=be(P(t))))return a;let d=m.mean(e),C=m.mean(t),S,U=0,X=0;for(S=0;S<e.length;S++)U+=Math.pow(e[S]-d,2);for(S=0;S<t.length;S++)X+=Math.pow(t[S]-C,2);U/=e.length-1,X/=t.length-1;let ae=Math.abs(d-C)/Math.sqrt(U/e.length+X/t.length);return se.DIST["2T"](ae,e.length+t.length-2)};let K={};function Ee(){let e=P(arguments),t=e.length,d=0,C=0,S=Ot(e);for(let U=0;U<t;U++){let X=e[U];d+=Math.pow(typeof X=="number"?X-S:X===!0?1-S:0-S,2),X!==null&&C++}return d/(C-1)}function Ie(){let e=P(arguments),t=e.length,d=0,C=0,S=Ot(e),U;for(let X=0;X<t;X++){let ae=e[X];d+=Math.pow(typeof ae=="number"?ae-S:ae===!0?1-S:0-S,2),ae!==null&&C++}return U=d/C,isNaN(U)&&(U=g),U}K.P=function(){let e=De(P(arguments)),t=e.length,d=0,C=jt(e),S;for(let U=0;U<t;U++)d+=Math.pow(e[U]-C,2);return S=d/t,isNaN(S)&&(S=g),S},K.S=function(){let e=De(P(arguments)),t=e.length,d=0,C=jt(e);for(let S=0;S<t;S++)d+=Math.pow(e[S]-C,2);return d/(t-1)};let Q={DIST:(e,t,d,C)=>q(e=F(e),t=F(t),d=F(d))?a:C?1-Math.exp(-Math.pow(e/d,t)):Math.pow(e,t-1)*Math.exp(-Math.pow(e/d,t))*t/Math.pow(d,t)},ce={};function je(e,t,d){let C=ee(e=F(e),t=F(t),d=F(d));if(C)return C;if(t===0)return 0;t=Math.abs(t);let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.ceil(e/t)*t,S):d===0?-mt(Math.floor(Math.abs(e)/t)*t,S):-mt(Math.ceil(Math.abs(e)/t)*t,S)}function Le(e,t){return ee(e=F(e),t=F(t))||(e<t?g:Ge(e)/(Ge(t)*Ge(e-t)))}ce.TEST=(e,t,d)=>{if(q(e=be(P(e)),t=F(t)))return a;d=d||he.S(e);let C=e.length;return 1-Ye.S.DIST((jt(e)-t)/(d/Math.sqrt(C)),!0)},je.MATH=je,je.PRECISE=je;let Je=[];function Ge(e){if((e=F(e))instanceof Error)return e;let t=Math.floor(e);return t===0||t===1?1:(Je[t]>0||(Je[t]=Ge(t-1)*t),Je[t])}function Pe(e,t){let d=ee(e=F(e),t=F(t));if(d)return d;if(t===0)return 0;if(!(e>=0&&t>0||e<=0&&t<0))return g;t=Math.abs(t);let C=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.floor(e/t)*t,C):-mt(Math.ceil(Math.abs(e)/t),C)}Pe.MATH=(e,t,d)=>{if(t instanceof Error)return t;t=t===void 0?0:t;let C=ee(e=F(e),t=F(t),d=F(d));if(C)return C;if(t===0)return 0;t=t?Math.abs(t):1;let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?mt(Math.floor(e/t)*t,S):d===0||d===void 0?-mt(Math.ceil(Math.abs(e)/t)*t,S):-mt(Math.floor(Math.abs(e)/t)*t,S)},Pe.PRECISE=Pe.MATH;let lt={CEILING:je};function dt(e,t){let d=ee(e=F(e),t=F(t));if(d)return d;if(e===0&&t===0)return g;let C=Math.pow(e,t);return isNaN(C)?g:C}function xt(){let e=P(arguments).filter((C=>C!=null));if(e.length===0)return 0;let t=be(e);if(t instanceof Error)return t;let d=1;for(let C=0;C<t.length;C++)d*=t[C];return d}function mt(e,t){return ee(e=F(e),t=F(t))||+(Math.round(+(e+"e"+t))+"e"+-1*t)}function bt(){let e=0;return k(I(arguments),(t=>{if(e instanceof Error)return!1;if(t instanceof Error)e=t;else if(typeof t=="number")e+=t;else if(typeof t=="string"){let d=parseFloat(t);!isNaN(d)&&(e+=d)}else if(Array.isArray(t)){let d=bt.apply(null,t);d instanceof Error?e=d:e+=d}})),e}var vt=Object.freeze({__proto__:null,ADD:function(e,t){return arguments.length!==2?b:ee(e=F(e),t=F(t))||e+t},DIVIDE:function(e,t){return arguments.length!==2?b:ee(e=F(e),t=F(t))||(t===0?l:e/t)},EQ:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e===t)},GT:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:($e(e,t)?(e=Be(e),t=Be(t)):(e=F(e),t=F(t)),ee(e,t)||e>t)},GTE:function(e,t){return arguments.length!==2?b:($e(e,t)?(e=Be(e),t=Be(t)):(e=F(e),t=F(t)),ee(e,t)||e>=t)},LT:function(e,t){return arguments.length!==2?b:($e(e,t)?(e=Be(e),t=Be(t)):(e=F(e),t=F(t)),ee(e,t)||e<t)},LTE:function(e,t){return arguments.length!==2?b:($e(e,t)?(e=Be(e),t=Be(t)):(e=F(e),t=F(t)),ee(e,t)||e<=t)},MINUS:function(e,t){return arguments.length!==2?b:ee(e=F(e),t=F(t))||e-t},MULTIPLY:function(e,t){return arguments.length!==2?b:ee(e=F(e),t=F(t))||e*t},NE:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e!==t)},POW:function(e,t){return arguments.length!==2?b:dt(e,t)}});let it=new Date(Date.UTC(1900,0,1)),Qe=[void 0,0,1,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,1,2,3,4,5,6,0],tr=[[],[1,2,3,4,5,6,7],[7,1,2,3,4,5,6],[6,0,1,2,3,4,5],[],[],[],[],[],[],[],[7,1,2,3,4,5,6],[6,7,1,2,3,4,5],[5,6,7,1,2,3,4],[4,5,6,7,1,2,3],[3,4,5,6,7,1,2],[2,3,4,5,6,7,1],[1,2,3,4,5,6,7]],Yt=[[],[6,0],[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],void 0,void 0,void 0,[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6]];function Bt(e,t,d){d=d.toUpperCase(),e=Me(e),t=Me(t);let C=e.getFullYear(),S=e.getMonth(),U=e.getDate(),X=t.getFullYear(),ae=t.getMonth(),xe=t.getDate(),Ne;switch(d){case"Y":Ne=Math.floor(nn(e,t));break;case"D":Ne=At(t,e);break;case"M":Ne=ae-S+12*(X-C),xe<U&&Ne--;break;case"MD":U<=xe?Ne=xe-U:(ae===0?(e.setFullYear(X-1),e.setMonth(12)):(e.setFullYear(X),e.setMonth(ae-1)),Ne=At(t,e));break;case"YM":Ne=ae-S+12*(X-C),xe<U&&Ne--,Ne%=12;break;case"YD":ae>S||ae===S&&xe<U?e.setFullYear(X):e.setFullYear(X-1),Ne=At(t,e)}return Ne}function qt(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function At(e,t){return e=Me(e),t=Me(t),e instanceof Error?e:t instanceof Error?t:kn(qt(e))-kn(qt(t))}function Ct(e,t,d){if(d=ve(d||"false"),e=Me(e),t=Me(t),e instanceof Error)return e;if(t instanceof Error)return t;if(d instanceof Error)return d;let C=e.getMonth(),S,U,X=t.getMonth();if(d)S=e.getDate()===31?30:e.getDate(),U=t.getDate()===31?30:t.getDate();else{let ae=new Date(e.getFullYear(),C+1,0).getDate(),xe=new Date(t.getFullYear(),X+1,0).getDate();S=e.getDate()===ae?30:e.getDate(),t.getDate()===xe?S<30?(X++,U=1):U=30:U=t.getDate()}return 360*(t.getFullYear()-e.getFullYear())+30*(X-C)+(U-S)}function En(e){if((e=Me(e))instanceof Error)return e;(e=qt(e)).setDate(e.getDate()+4-(e.getDay()||7));let t=new Date(e.getFullYear(),0,1);return Math.ceil(((e-t)/864e5+1)/7)}function Gt(e,t,d){return Gt.INTL(e,t,1,d)}function Zt(e,t,d){return Zt.INTL(e,t,1,d)}function tn(e){return new Date(e,1,29).getMonth()===1}function Xt(e,t){return Math.ceil((t-e)/1e3/60/60/24)}function nn(e,t,d){if((e=Me(e))instanceof Error)return e;if((t=Me(t))instanceof Error)return t;d=d||0;let C=e.getDate(),S=e.getMonth()+1,U=e.getFullYear(),X=t.getDate(),ae=t.getMonth()+1,xe=t.getFullYear();switch(d){case 0:return C===31&&X===31?(C=30,X=30):C===31?C=30:C===30&&X===31&&(X=30),(X+30*ae+360*xe-(C+30*S+360*U))/360;case 1:{let Ne=(Ke,tt)=>{let nt=Ke.getFullYear(),pt=new Date(nt,2,1);if(tn(nt)&&Ke<pt&&tt>=pt)return!0;let st=tt.getFullYear(),Et=new Date(st,2,1);return tn(st)&&tt>=Et&&Ke<Et},He=365;if(U===xe||U+1===xe&&(S>ae||S===ae&&C>=X))return(U===xe&&tn(U)||Ne(e,t)||ae===1&&X===29)&&(He=366),Xt(e,t)/He;let qe=xe-U+1,Fe=(new Date(xe+1,0,1)-new Date(U,0,1))/1e3/60/60/24/qe;return Xt(e,t)/Fe}case 2:return Xt(e,t)/360;case 3:return Xt(e,t)/365;case 4:return(X+30*ae+360*xe-(C+30*S+360*U))/360}}function kn(e){let t=e>-22038912e5?2:1;return Math.ceil((e-it)/864e5)+t}function Mn(e){return(e=F(e))===0?a:e instanceof Error?e:String.fromCharCode(e)}function An(e){if(q(e))return e;let t=(e=e||"").charCodeAt(0);return isNaN(t)&&(t=a),t}function Ln(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=0;for(;(d=e.indexOf(!0))>-1;)e[d]="TRUE";let C=0;for(;(C=e.indexOf(!1))>-1;)e[C]="FALSE";return e.join("")}Gt.INTL=(e,t,d,C)=>{if((e=Me(e))instanceof Error)return e;if((t=Me(t))instanceof Error)return t;let S=!1,U=[],X=[1,2,3,4,5,6,0],ae=new RegExp("^[0|1]{7}$");if(d===void 0)d=Yt[1];else if(typeof d=="string"&&ae.test(d)){S=!0,d=d.split("");for(let qe=0;qe<d.length;qe++)d[qe]==="1"&&U.push(X[qe])}else d=Yt[d];if(!(d instanceof Array))return a;C===void 0?C=[]:C instanceof Array||(C=[C]);for(let qe=0;qe<C.length;qe++){let Fe=Me(C[qe]);if(Fe instanceof Error)return Fe;C[qe]=Fe}let xe=Math.round((t-e)/864e5)+1,Ne=xe,He=e;for(let qe=0;qe<xe;qe++){let Fe=new Date().getTimezoneOffset()>0?He.getUTCDay():He.getDay(),Ke=S?U.includes(Fe):Fe===d[0]||Fe===d[1];for(let tt=0;tt<C.length;tt++){let nt=C[tt];if(nt.getDate()===He.getDate()&&nt.getMonth()===He.getMonth()&&nt.getFullYear()===He.getFullYear()){Ke=!0;break}}Ke&&Ne--,He.setDate(He.getDate()+1)}return Ne},Zt.INTL=(e,t,d,C)=>{if((e=Me(e))instanceof Error)return e;if((t=F(t))instanceof Error)return t;if(t<0)return g;if(!((d=d===void 0?Yt[1]:Yt[d])instanceof Array))return a;C===void 0?C=[]:C instanceof Array||(C=[C]);for(let U=0;U<C.length;U++){let X=Me(C[U]);if(X instanceof Error)return X;C[U]=X}let S=0;for(;S<t;){e.setDate(e.getDate()+1);let U=e.getDay();if(U!==d[0]&&U!==d[1]){for(let X=0;X<C.length;X++){let ae=C[X];if(ae.getDate()===e.getDate()&&ae.getMonth()===e.getMonth()&&ae.getFullYear()===e.getFullYear()){S--;break}}S++}}return e};let nr=Ln;function In(e,t=2,d=!1){if(e=F(e),isNaN(e)||(t=F(t),isNaN(t)))return a;if(t<0){let C=Math.pow(10,-t);e=Math.round(e/C)*C}else e=e.toFixed(t);if(d)e=e.toString().replace(/,/g,"");else{let C=e.toString().split(".");C[0]=C[0].replace(/\B(?=(\d{3})+$)/g,","),e=C.join(".")}return e}function ht(e,t){return ee(e,t)||(e=Be(e),(t=F(t))instanceof Error?t:new Array(t+1).join(e))}let rr=Mn,or=An;function rn(e){return/^[01]{1,10}$/.test(e)}function ft(e,t,d){if(q(e=F(e),t=F(t)))return e;if((d=d===void 0?"i":d)!=="i"&&d!=="j")return a;if(e===0&&t===0)return 0;if(e===0)return t===1?d:t.toString()+d;if(t===0)return e.toString();{let C=t>0?"+":"";return e.toString()+C+(t===1?d:t.toString()+d)}}function on(e,t){return t=t===void 0?0:t,q(e=F(e),t=F(t))?a:m.erf(e)}function sn(e){return isNaN(e)?a:m.erfc(e)}function an(e){let t=ot(e),d=rt(e);return q(t,d)?a:Math.sqrt(Math.pow(t,2)+Math.pow(d,2))}function rt(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0")return 0;if(["i","j"].indexOf(e)>=0)return 1;let t=(e=(e+="").replace("+i","+1i").replace("-i","-1i").replace("+j","+1j").replace("-j","-1j")).indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let C=e.substring(e.length-1,e.length),S=C==="i"||C==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(t+1,e.length-1)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:-Number(e.substring(d+1,e.length-1)):g:S?isNaN(e.substring(0,e.length-1))?g:e.substring(0,e.length-1):isNaN(e)?g:0}function ln(e){let t=ot(e),d=rt(e);return q(t,d)?a:t===0&&d===0?l:t===0&&d>0?Math.PI/2:t===0&&d<0?-Math.PI/2:d===0&&t>0?0:d===0&&t<0?-Math.PI:t>0?Math.atan(d/t):t<0&&d>=0?Math.atan(d/t)+Math.PI:Math.atan(d/t)-Math.PI}function Kt(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.cos(t)*(Math.exp(d)+Math.exp(-d))/2,-Math.sin(t)*(Math.exp(d)-Math.exp(-d))/2,C)}function Nn(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.cos(d)*(Math.exp(t)+Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)-Math.exp(-t))/2,C)}function Lt(e,t){let d=ot(e),C=rt(e),S=ot(t),U=rt(t);if(q(d,C,S,U))return a;let X=e.substring(e.length-1),ae=t.substring(t.length-1),xe="i";if((X==="j"||ae==="j")&&(xe="j"),S===0&&U===0)return g;let Ne=S*S+U*U;return ft((d*S+C*U)/Ne,(C*S-d*U)/Ne,xe)}function ot(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0"||["i","+i","1i","+1i","-i","-1i","j","+j","1j","+1j","-j","-1j"].indexOf(e)>=0)return 0;let t=(e+="").indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let C=e.substring(e.length-1,e.length),S=C==="i"||C==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(0,t)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:Number(e.substring(0,d)):g:S?isNaN(e.substring(0,e.length-1))?g:0:isNaN(e)?g:e}function Jt(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.sin(t)*(Math.exp(d)+Math.exp(-d))/2,Math.cos(t)*(Math.exp(d)-Math.exp(-d))/2,C)}function _n(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.cos(d)*(Math.exp(t)-Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)+Math.exp(-t))/2,C)}on.PRECISE=()=>{throw new Error("ERF.PRECISE is not implemented")},sn.PRECISE=()=>{throw new Error("ERFC.PRECISE is not implemented")};let ir=ut.DIST,sr=ut.INV,ar=Tt.DIST,lr=je.MATH,cr=je.PRECISE,dr=gt.DIST,ur=gt.DIST.RT,fr=gt.INV,pr=gt.INV.RT,hr=gt.TEST,gr=H.P,mr=H.P,br=H.S,vr=Tt.INV,yr=sn.PRECISE,xr=on.PRECISE,wr=ne.DIST,jr=re.DIST,Cr=re.DIST.RT,Er=re.INV,kr=re.INV.RT,Mr=Pe.MATH,Ar=Pe.PRECISE,Lr=re.TEST,Ir=R.DIST,Nr=R.INV,_r=V.PRECISE,Tr=G.DIST,Dr=ue.INV,Sr=ue.DIST,Or=ue.INV,Br=Oe.MULT,Rr=Oe.SNGL,zr=Xe.DIST,Hr=Gt.INTL,Fr=Ye.DIST,Pr=Ye.INV,Vr=Ye.S.DIST,Ur=Ye.S.INV,Wr=de.EXC,Yr=de.INC,qr=Ce.EXC,Gr=Ce.INC,Zr=Y.DIST,Xr=J.EXC,Kr=J.INC,Jr=N.AVG,Qr=N.EQ,$r=B.P,eo=he.P,to=he.S,no=se.DIST,ro=se.DIST.RT,oo=se.INV,io=se.TEST,so=K.P,ao=K.S,lo=Q.DIST,co=Zt.INTL,uo=ce.TEST;function cn(e){let t=[];return k(e,(d=>{d&&t.push(d)})),t}function yt(e,t){let d={};for(let U=1;U<e[0].length;++U)d[U]=!0;let C=t[0].length;for(let U=1;U<t.length;++U)t[U].length>C&&(C=t[U].length);for(let U=1;U<e.length;++U)for(let X=1;X<e[U].length;++X){let ae=!1,xe=!1;for(let Ne=0;Ne<t.length;++Ne){let He=t[Ne];if(He.length<C)continue;let qe=He[0];if(e[U][0]===qe){xe=!0;for(let Fe=1;Fe<He.length;++Fe)if(!ae)if(He[Fe]===void 0||He[Fe]==="*")ae=!0;else{let Ke=ct(He[Fe]+""),tt=[et(e[U][X],Ze)].concat(Ke);ae=at(tt)}}}xe&&(d[X]=d[X]&&ae)}let S=[];for(let U=0;U<e[0].length;++U)d[U]&&S.push(U-1);return S}function dn(e){return e&&e.getTime&&!isNaN(e.getTime())}function un(e){return e instanceof Date?e:new Date(e)}function It(e,t,d,C,S){if(C=C||0,S=S||0,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S)))return a;let U;if(e===0)U=C+d*t;else{let X=Math.pow(1+e,t);U=S===1?C*X+d*(1+e)*(X-1)/e:C*X+d*(X-1)/e}return-U}function Tn(e,t,d,C,S,U){if(S=S||0,U=U||0,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S),U=F(U)))return a;let X=Rt(e,d,C,S,U);return(t===1?U===1?0:-C:U===1?It(e,t-2,X,C,1)-X:It(e,t-1,X,C,0))*e}function fn(){let e=be(P(arguments));if(e instanceof Error)return e;let t=e[0],d=0;for(let C=1;C<e.length;C++)d+=e[C]/Math.pow(1+t,C);return d}function Rt(e,t,d,C,S){if(C=C||0,S=S||0,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S)))return a;let U;if(e===0)U=(d+C)/t;else{let X=Math.pow(1+e,t);U=S===1?(C*e/(X-1)+d*e/(1-1/X))/(1+e):C*e/(X-1)+d*e/(1-1/X)}return-U}let fo={errors:L,symbols:vt};v.ABS=function(e){return(e=F(e))instanceof Error?e:Math.abs(e)},v.ACCRINT=function(e,t,d,C,S,U,X){return e=un(e),t=un(t),d=un(d),dn(e)&&dn(t)&&dn(d)?C<=0||S<=0||[1,2,4].indexOf(U)===-1||[0,1,2,3,4].indexOf(X)===-1||d<=e?g:(S=S||0)*C*nn(e,d,X=X||0):a},v.ACCRINTM=function(){throw new Error("ACCRINTM is not implemented")},v.ACOS=function(e){if((e=F(e))instanceof Error)return e;let t=Math.acos(e);return isNaN(t)&&(t=g),t},v.ACOSH=function(e){if((e=F(e))instanceof Error)return e;let t=Math.log(e+Math.sqrt(e*e-1));return isNaN(t)&&(t=g),t},v.ACOT=function(e){return(e=F(e))instanceof Error?e:Math.atan(1/e)},v.ACOTH=function(e){if((e=F(e))instanceof Error)return e;let t=.5*Math.log((e+1)/(e-1));return isNaN(t)&&(t=g),t},v.AGGREGATE=function(e,t,d,C){if(q(e=F(e),F(e)))return a;switch(e){case 1:return jt(d);case 2:return D(d);case 3:return p(d);case 4:return we(d);case 5:return Te(d);case 6:return xt(d);case 7:return he.S(d);case 8:return he.P(d);case 9:return bt(d);case 10:return K.S(d);case 11:return K.P(d);case 12:return Se(d);case 13:return Oe.SNGL(d);case 14:return le(d,C);case 15:return Z(d,C);case 16:return de.INC(d,C);case 17:return J.INC(d,C);case 18:return de.EXC(d,C);case 19:return J.EXC(d,C)}},v.AMORDEGRC=function(){throw new Error("AMORDEGRC is not implemented")},v.AMORLINC=function(){throw new Error("AMORLINC is not implemented")},v.AND=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!0),e[d]||(t=!1))}return t},v.ARABIC=function(e){if(e==null)return 0;if(e instanceof Error)return e;if(!/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(e))return a;let t=0;return e.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g,(d=>{t+={M:1e3,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1}[d]})),t},v.ASC=function(){throw new Error("ASC is not implemented")},v.ASIN=function(e){if((e=F(e))instanceof Error)return e;let t=Math.asin(e);return isNaN(t)&&(t=g),t},v.ASINH=function(e){return(e=F(e))instanceof Error?e:Math.log(e+Math.sqrt(e*e+1))},v.ATAN=function(e){return(e=F(e))instanceof Error?e:Math.atan(e)},v.ATAN2=function(e,t){return ee(e=F(e),t=F(t))||Math.atan2(e,t)},v.ATANH=function(e){if((e=F(e))instanceof Error)return e;let t=Math.log((1+e)/(1-e))/2;return isNaN(t)&&(t=g),t},v.AVEDEV=function(){let e=P(arguments).filter(ke);if(e.length===0)return g;let t=be(e);return t instanceof Error?t:m.sum(m(t).subtract(m.mean(t)).abs()[0])/t.length},v.AVERAGE=jt,v.AVERAGEA=Ot,v.AVERAGEIF=function(e,t,d){if(arguments.length<=1)return b;if(d=be(P(d=d||e).filter(ke)),e=P(e),d instanceof Error)return d;let C=0,S=0,U=t===void 0||t==="*",X=U?null:ct(t+"");for(let ae=0;ae<e.length;ae++){let xe=e[ae];if(U)S+=d[ae],C++;else{let Ne=[et(xe,Ze)].concat(X);at(Ne)&&(S+=d[ae],C++)}}return S/C},v.AVERAGEIFS=function(){let e=I(arguments),t=(e.length-1)/2,d=P(e[0]),C=0,S=0;for(let X=0;X<d.length;X++){let ae=!1;for(let xe=0;xe<t;xe++){let Ne=e[2*xe+1][X],He=e[2*xe+2],qe=!1;if(He===void 0||He==="*")qe=!0;else{let Fe=ct(He+""),Ke=[et(Ne,Ze)].concat(Fe);qe=at(Ke)}if(!qe){ae=!1;break}ae=!0}ae&&(S+=d[X],C++)}let U=S/C;return isNaN(U)?0:U},v.BAHTTEXT=function(){throw new Error("BAHTTEXT is not implemented")},v.BASE=function(e,t,d){let C=ee(e=F(e),t=F(t),d=F(d));if(C)return C;if(t===0)return g;let S=e.toString(t);return new Array(Math.max(d+1-S.length,0)).join("0")+S},v.BESSELI=function(e,t){return q(e=F(e),t=F(t))?a:A.besseli(e,t)},v.BESSELJ=function(e,t){return q(e=F(e),t=F(t))?a:A.besselj(e,t)},v.BESSELK=function(e,t){return q(e=F(e),t=F(t))?a:A.besselk(e,t)},v.BESSELY=function(e,t){return q(e=F(e),t=F(t))?a:A.bessely(e,t)},v.BETA=ut,v.BETADIST=ir,v.BETAINV=sr,v.BIN2DEC=function(e){if(!rn(e))return g;let t=parseInt(e,2),d=e.toString();return d.length===10&&d.substring(0,1)==="1"?parseInt(d.substring(1),2)-512:t},v.BIN2HEX=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(0xfffffffe00+parseInt(d.substring(1),2)).toString(16);let C=parseInt(e,2).toString(16);return t===void 0?C:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=C.length?ht("0",t-C.length)+C:g},v.BIN2OCT=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(1073741312+parseInt(d.substring(1),2)).toString(8);let C=parseInt(e,2).toString(8);return t===void 0?C:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=C.length?ht("0",t-C.length)+C:g},v.BINOM=Tt,v.BINOMDIST=ar,v.BITAND=function(e,t){return q(e=F(e),t=F(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e&t},v.BITLSHIFT=function(e,t){return q(e=F(e),t=F(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e<<t:e>>-t},v.BITOR=function(e,t){return q(e=F(e),t=F(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e|t},v.BITRSHIFT=function(e,t){return q(e=F(e),t=F(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e>>t:e<<-t},v.BITXOR=function(e,t){return q(e=F(e),t=F(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e^t},v.CEILING=je,v.CEILINGMATH=lr,v.CEILINGPRECISE=cr,v.CELL=function(){throw new Error("CELL is not implemented")},v.CHAR=Mn,v.CHIDIST=dr,v.CHIDISTRT=ur,v.CHIINV=fr,v.CHIINVRT=pr,v.CHISQ=gt,v.CHITEST=hr,v.CHOOSE=function(){if(arguments.length<2)return b;let e=arguments[0];return e<1||e>254||arguments.length<e+1?a:arguments[e]},v.CLEAN=function(e){return q(e)?e:(e=e||"").replace(/[\0-\x1F]/g,"")},v.CODE=An,v.COLUMN=function(e,t){return arguments.length!==2?b:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?m.col(e,t):void 0:a},v.COLUMNS=function(e){return arguments.length!==1?b:e instanceof Array?e.length===0?0:m.cols(e):a},v.COMBIN=Le,v.COMBINA=function(e,t){return ee(e=F(e),t=F(t))||(e<t?g:e===0&&t===0?1:Le(e+t-1,e-1))},v.COMPLEX=ft,v.CONCAT=nr,v.CONCATENATE=Ln,v.CONFIDENCE=M,v.CONVERT=function(e,t,d){if((e=F(e))instanceof Error)return e;let C=[["a.u. of action","?",null,"action",!1,!1,105457168181818e-48],["a.u. of charge","e",null,"electric_charge",!1,!1,160217653141414e-33],["a.u. of energy","Eh",null,"energy",!1,!1,435974417757576e-32],["a.u. of length","a?",null,"length",!1,!1,529177210818182e-25],["a.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["a.u. of time","?/Eh",null,"time",!1,!1,241888432650516e-31],["admiralty knot","admkn",null,"speed",!1,!0,.514773333],["ampere","A",null,"electric_current",!0,!1,1],["ampere per meter","A/m",null,"magnetic_field_intensity",!0,!1,1],["\xE5ngstr\xF6m","\xC5",["ang"],"length",!1,!0,1e-10],["are","ar",null,"area",!1,!0,100],["astronomical unit","ua",null,"length",!1,!1,149597870691667e-25],["bar","bar",null,"pressure",!1,!1,1e5],["barn","b",null,"area",!1,!1,1e-28],["becquerel","Bq",null,"radioactivity",!0,!1,1],["bit","bit",["b"],"information",!1,!0,1],["btu","BTU",["btu"],"energy",!1,!0,1055.05585262],["byte","byte",null,"information",!1,!0,8],["candela","cd",null,"luminous_intensity",!0,!1,1],["candela per square metre","cd/m?",null,"luminance",!0,!1,1],["coulomb","C",null,"electric_charge",!0,!1,1],["cubic \xE5ngstr\xF6m","ang3",["ang^3"],"volume",!1,!0,1e-30],["cubic foot","ft3",["ft^3"],"volume",!1,!0,.028316846592],["cubic inch","in3",["in^3"],"volume",!1,!0,16387064e-12],["cubic light-year","ly3",["ly^3"],"volume",!1,!0,846786664623715e-61],["cubic metre","m?",null,"volume",!0,!0,1],["cubic mile","mi3",["mi^3"],"volume",!1,!0,416818182544058e-5],["cubic nautical mile","Nmi3",["Nmi^3"],"volume",!1,!0,6352182208],["cubic Pica","Pica3",["Picapt3","Pica^3","Picapt^3"],"volume",!1,!0,758660370370369e-22],["cubic yard","yd3",["yd^3"],"volume",!1,!0,.764554857984],["cup","cup",null,"volume",!1,!0,.0002365882365],["dalton","Da",["u"],"mass",!1,!1,166053886282828e-41],["day","d",["day"],"time",!1,!0,86400],["degree","\xB0",null,"angle",!1,!1,.0174532925199433],["degrees Rankine","Rank",null,"temperature",!1,!0,.555555555555556],["dyne","dyn",["dy"],"force",!1,!0,1e-5],["electronvolt","eV",["ev"],"energy",!1,!0,1.60217656514141],["ell","ell",null,"length",!1,!0,1.143],["erg","erg",["e"],"energy",!1,!0,1e-7],["farad","F",null,"electric_capacitance",!0,!1,1],["fluid ounce","oz",null,"volume",!1,!0,295735295625e-16],["foot","ft",null,"length",!1,!0,.3048],["foot-pound","flb",null,"energy",!1,!0,1.3558179483314],["gal","Gal",null,"acceleration",!1,!1,.01],["gallon","gal",null,"volume",!1,!0,.003785411784],["gauss","G",["ga"],"magnetic_flux_density",!1,!0,1],["grain","grain",null,"mass",!1,!0,647989e-10],["gram","g",null,"mass",!1,!0,.001],["gray","Gy",null,"absorbed_dose",!0,!1,1],["gross registered ton","GRT",["regton"],"volume",!1,!0,2.8316846592],["hectare","ha",null,"area",!1,!0,1e4],["henry","H",null,"inductance",!0,!1,1],["hertz","Hz",null,"frequency",!0,!1,1],["horsepower","HP",["h"],"power",!1,!0,745.69987158227],["horsepower-hour","HPh",["hh","hph"],"energy",!1,!0,2684519538e-3],["hour","h",["hr"],"time",!1,!0,3600],["imperial gallon (U.K.)","uk_gal",null,"volume",!1,!0,.00454609],["imperial hundredweight","lcwt",["uk_cwt","hweight"],"mass",!1,!0,50.802345],["imperial quart (U.K)","uk_qt",null,"volume",!1,!0,.0011365225],["imperial ton","brton",["uk_ton","LTON"],"mass",!1,!0,1016.046909],["inch","in",null,"length",!1,!0,.0254],["international acre","uk_acre",null,"area",!1,!0,4046.8564224],["IT calorie","cal",null,"energy",!1,!0,4.1868],["joule","J",null,"energy",!0,!0,1],["katal","kat",null,"catalytic_activity",!0,!1,1],["kelvin","K",["kel"],"temperature",!0,!0,1],["kilogram","kg",null,"mass",!0,!0,1],["knot","kn",null,"speed",!1,!0,.514444444444444],["light-year","ly",null,"length",!1,!0,9460730472580800],["litre","L",["l","lt"],"volume",!1,!0,.001],["lumen","lm",null,"luminous_flux",!0,!1,1],["lux","lx",null,"illuminance",!0,!1,1],["maxwell","Mx",null,"magnetic_flux",!1,!1,1e-18],["measurement ton","MTON",null,"volume",!1,!0,1.13267386368],["meter per hour","m/h",["m/hr"],"speed",!1,!0,.00027777777777778],["meter per second","m/s",["m/sec"],"speed",!0,!0,1],["meter per second squared","m?s??",null,"acceleration",!0,!1,1],["parsec","pc",["parsec"],"length",!1,!0,0x6da012f958ee1c],["meter squared per second","m?/s",null,"kinematic_viscosity",!0,!1,1],["metre","m",null,"length",!0,!0,1],["miles per hour","mph",null,"speed",!1,!0,.44704],["millimetre of mercury","mmHg",null,"pressure",!1,!1,133.322],["minute","?",null,"angle",!1,!1,.000290888208665722],["minute","min",["mn"],"time",!1,!0,60],["modern teaspoon","tspm",null,"volume",!1,!0,5e-6],["mole","mol",null,"amount_of_substance",!0,!1,1],["morgen","Morgen",null,"area",!1,!0,2500],["n.u. of action","?",null,"action",!1,!1,105457168181818e-48],["n.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["n.u. of speed","c?",null,"speed",!1,!1,299792458],["n.u. of time","?/(me?c??)",null,"time",!1,!1,128808866778687e-35],["nautical mile","M",["Nmi"],"length",!1,!0,1852],["newton","N",null,"force",!0,!0,1],["\u0153rsted","Oe ",null,"magnetic_field_intensity",!1,!1,79.5774715459477],["ohm","\u03A9",null,"electric_resistance",!0,!1,1],["ounce mass","ozm",null,"mass",!1,!0,.028349523125],["pascal","Pa",null,"pressure",!0,!1,1],["pascal second","Pa?s",null,"dynamic_viscosity",!0,!1,1],["pferdest\xE4rke","PS",null,"power",!1,!0,735.49875],["phot","ph",null,"illuminance",!1,!1,1e-4],["pica (1/6 inch)","pica",null,"length",!1,!0,.00035277777777778],["pica (1/72 inch)","Pica",["Picapt"],"length",!1,!0,.00423333333333333],["poise","P",null,"dynamic_viscosity",!1,!1,.1],["pond","pond",null,"force",!1,!0,.00980665],["pound force","lbf",null,"force",!1,!0,4.4482216152605],["pound mass","lbm",null,"mass",!1,!0,.45359237],["quart","qt",null,"volume",!1,!0,.000946352946],["radian","rad",null,"angle",!0,!1,1],["second","?",null,"angle",!1,!1,484813681109536e-20],["second","s",["sec"],"time",!0,!0,1],["short hundredweight","cwt",["shweight"],"mass",!1,!0,45.359237],["siemens","S",null,"electrical_conductance",!0,!1,1],["sievert","Sv",null,"equivalent_dose",!0,!1,1],["slug","sg",null,"mass",!1,!0,14.59390294],["square \xE5ngstr\xF6m","ang2",["ang^2"],"area",!1,!0,1e-20],["square foot","ft2",["ft^2"],"area",!1,!0,.09290304],["square inch","in2",["in^2"],"area",!1,!0,64516e-8],["square light-year","ly2",["ly^2"],"area",!1,!0,895054210748189e17],["square meter","m?",null,"area",!0,!0,1],["square mile","mi2",["mi^2"],"area",!1,!0,2589988110336e-6],["square nautical mile","Nmi2",["Nmi^2"],"area",!1,!0,3429904],["square Pica","Pica2",["Picapt2","Pica^2","Picapt^2"],"area",!1,!0,1792111111111e-17],["square yard","yd2",["yd^2"],"area",!1,!0,.83612736],["statute mile","mi",null,"length",!1,!0,1609.344],["steradian","sr",null,"solid_angle",!0,!1,1],["stilb","sb",null,"luminance",!1,!1,1e-4],["stokes","St",null,"kinematic_viscosity",!1,!1,1e-4],["stone","stone",null,"mass",!1,!0,6.35029318],["tablespoon","tbs",null,"volume",!1,!0,147868e-10],["teaspoon","tsp",null,"volume",!1,!0,492892e-11],["tesla","T",null,"magnetic_flux_density",!0,!0,1],["thermodynamic calorie","c",null,"energy",!1,!0,4.184],["ton","ton",null,"mass",!1,!0,907.18474],["tonne","t",null,"mass",!1,!1,1e3],["U.K. pint","uk_pt",null,"volume",!1,!0,.00056826125],["U.S. bushel","bushel",null,"volume",!1,!0,.03523907],["U.S. oil barrel","barrel",null,"volume",!1,!0,.158987295],["U.S. pint","pt",["us_pt"],"volume",!1,!0,.000473176473],["U.S. survey mile","survey_mi",null,"length",!1,!0,1609.347219],["U.S. survey/statute acre","us_acre",null,"area",!1,!0,4046.87261],["volt","V",null,"voltage",!0,!1,1],["watt","W",null,"power",!0,!0,1],["watt-hour","Wh",["wh"],"energy",!1,!0,3600],["weber","Wb",null,"magnetic_flux",!0,!1,1],["yard","yd",null,"length",!1,!0,.9144],["year","yr",null,"time",!1,!0,31557600]],S={Yi:["yobi",80,12089258196146292e8,"Yi","yotta"],Zi:["zebi",70,11805916207174113e5,"Zi","zetta"],Ei:["exbi",60,1152921504606847e3,"Ei","exa"],Pi:["pebi",50,0x4000000000000,"Pi","peta"],Ti:["tebi",40,1099511627776,"Ti","tera"],Gi:["gibi",30,1073741824,"Gi","giga"],Mi:["mebi",20,1048576,"Mi","mega"],ki:["kibi",10,1024,"ki","kilo"]},U={Y:["yotta",1e24,"Y"],Z:["zetta",1e21,"Z"],E:["exa",1e18,"E"],P:["peta",1e15,"P"],T:["tera",1e12,"T"],G:["giga",1e9,"G"],M:["mega",1e6,"M"],k:["kilo",1e3,"k"],h:["hecto",100,"h"],e:["dekao",10,"e"],d:["deci",.1,"d"],c:["centi",.01,"c"],m:["milli",.001,"m"],u:["micro",1e-6,"u"],n:["nano",1e-9,"n"],p:["pico",1e-12,"p"],f:["femto",1e-15,"f"],a:["atto",1e-18,"a"],z:["zepto",1e-21,"z"],y:["yocto",1e-24,"y"]},X,ae=null,xe=null,Ne=t,He=d,qe=1,Fe=1;for(let Ke=0;Ke<C.length;Ke++)X=C[Ke][2]===null?[]:C[Ke][2],(C[Ke][1]===Ne||X.indexOf(Ne)>=0)&&(ae=C[Ke]),(C[Ke][1]===He||X.indexOf(He)>=0)&&(xe=C[Ke]);if(ae===null){let Ke=S[t.substring(0,2)],tt=U[t.substring(0,1)];t.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Ke?(qe=Ke[2],Ne=t.substring(2)):tt&&(qe=tt[1],Ne=t.substring(tt[2].length));for(let nt=0;nt<C.length;nt++)X=C[nt][2]===null?[]:C[nt][2],(C[nt][1]===Ne||X.indexOf(Ne)>=0)&&(ae=C[nt])}if(xe===null){let Ke=S[d.substring(0,2)],tt=U[d.substring(0,1)];d.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Ke?(Fe=Ke[2],He=d.substring(2)):tt&&(Fe=tt[1],He=d.substring(tt[2].length));for(let nt=0;nt<C.length;nt++)X=C[nt][2]===null?[]:C[nt][2],(C[nt][1]===He||X.indexOf(He)>=0)&&(xe=C[nt])}return ae===null||xe===null||ae[3]!==xe[3]?b:e*ae[6]*qe/(xe[6]*Fe)},v.CORREL=function(e,t){return q(e=be(P(e)),t=be(P(t)))?a:m.corrcoeff(e,t)},v.COS=function(e){return(e=F(e))instanceof Error?e:Math.cos(e)},v.COSH=function(e){return(e=F(e))instanceof Error?e:(Math.exp(e)+Math.exp(-e))/2},v.COT=function(e){return(e=F(e))instanceof Error?e:e===0?l:1/Math.tan(e)},v.COTH=function(e){if((e=F(e))instanceof Error)return e;if(e===0)return l;let t=Math.exp(2*e);return(t+1)/(t-1)},v.COUNT=D,v.COUNTA=p,v.COUNTBLANK=s,v.COUNTIF=function(e,t){if(e=P(e),t===void 0||t==="*")return e.length;let d=0,C=ct(t+"");for(let S=0;S<e.length;S++){let U=[et(e[S],Ze)].concat(C);at(U)&&d++}return d},v.COUNTIFS=function(){let e=I(arguments),t=new Array(P(e[0]).length);for(let C=0;C<t.length;C++)t[C]=!0;for(let C=0;C<e.length;C+=2){let S=P(e[C]),U=e[C+1];if(U!==void 0&&U!=="*"){let X=ct(U+"");for(let ae=0;ae<S.length;ae++){let xe=[et(S[ae],Ze)].concat(X);t[ae]=t[ae]&&at(xe)}}}let d=0;for(let C=0;C<t.length;C++)t[C]&&d++;return d},v.COUPDAYBS=function(){throw new Error("COUPDAYBS is not implemented")},v.COUPDAYS=function(){throw new Error("COUPDAYS is not implemented")},v.COUPDAYSNC=function(){throw new Error("COUPDAYSNC is not implemented")},v.COUPNCD=function(){throw new Error("COUPNCD is not implemented")},v.COUPNUM=function(){throw new Error("COUPNUM is not implemented")},v.COUPPCD=function(){throw new Error("COUPPCD is not implemented")},v.COVAR=gr,v.COVARIANCE=H,v.COVARIANCEP=mr,v.COVARIANCES=br,v.CRITBINOM=vr,v.CSC=function(e){return(e=F(e))instanceof Error?e:e===0?l:1/Math.sin(e)},v.CSCH=function(e){return(e=F(e))instanceof Error?e:e===0?l:2/(Math.exp(e)-Math.exp(-e))},v.CUMIPMT=function(e,t,d,C,S,U){if(q(e=F(e),t=F(t),d=F(d)))return a;if(e<=0||t<=0||d<=0||C<1||S<1||C>S||U!==0&&U!==1)return g;let X=Rt(e,t,d,0,U),ae=0;C===1&&(U===0&&(ae=-d),C++);for(let xe=C;xe<=S;xe++)ae+=U===1?It(e,xe-2,X,d,1)-X:It(e,xe-1,X,d,0);return ae*=e,ae},v.CUMPRINC=function(e,t,d,C,S,U){if(q(e=F(e),t=F(t),d=F(d)))return a;if(e<=0||t<=0||d<=0||C<1||S<1||C>S||U!==0&&U!==1)return g;let X=Rt(e,t,d,0,U),ae=0;C===1&&(ae=U===0?X+d*e:X,C++);for(let xe=C;xe<=S;xe++)ae+=U>0?X-(It(e,xe-2,X,d,1)-X)*e:X-It(e,xe-1,X,d,0)*e;return ae},v.DATE=function(e,t,d){let C;return q(e=F(e),t=F(t),d=F(d))?C=a:(C=new Date(e,t-1,d),C.getFullYear()<0&&(C=g)),C},v.DATEDIF=Bt,v.DATEVALUE=function(e){if(typeof e!="string")return a;let t=Date.parse(e);return isNaN(t)?a:new Date(e)},v.DAVERAGE=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=0;return k(C,(X=>{U+=S[X]})),C.length===0?l:U/C.length},v.DAY=function(e){let t=Me(e);return t instanceof Error?t:t.getDate()},v.DAYS=At,v.DAYS360=Ct,v.DB=function(e,t,d,C,S){if(S=S===void 0?12:S,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S)))return a;if(e<0||t<0||d<0||C<0||[1,2,3,4,5,6,7,8,9,10,11,12].indexOf(S)===-1||C>d)return g;if(t>=e)return 0;let U=(1-Math.pow(t/e,1/d)).toFixed(3),X=e*U*S/12,ae=X,xe=0,Ne=C===d?d-1:C;for(let He=2;He<=Ne;He++)xe=(e-ae)*U,ae+=xe;return C===1?X:C===d?(e-ae)*U:xe},v.DBCS=function(){throw new Error("DBCS is not implemented")},v.DCOUNT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),D(U)},v.DCOUNTA=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),p(U)},v.DDB=function(e,t,d,C,S){if(S=S===void 0?2:S,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S)))return a;if(e<0||t<0||d<0||C<0||S<=0||C>d)return g;if(t>=e)return 0;let U=0,X=0;for(let ae=1;ae<=C;ae++)X=Math.min(S/d*(e-U),e-t-U),U+=X;return X},v.DEC2BIN=function(e,t){if((e=F(e))instanceof Error)return e;if(!/^-?[0-9]{1,3}$/.test(e)||e<-512||e>511)return g;if(e<0)return"1"+ht("0",9-(512+e).toString(2).length)+(512+e).toString(2);let d=parseInt(e,10).toString(2);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DEC2HEX=function(e,t){if((e=F(e))instanceof Error)return e;if(!/^-?[0-9]{1,12}$/.test(e)||e<-549755813888||e>549755813887)return g;if(e<0)return(1099511627776+e).toString(16);let d=parseInt(e,10).toString(16);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DEC2OCT=function(e,t){if((e=F(e))instanceof Error)return e;if(!/^-?[0-9]{1,9}$/.test(e)||e<-536870912||e>536870911)return g;if(e<0)return(1073741824+e).toString(8);let d=parseInt(e,10).toString(8);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?ht("0",t-d.length)+d:g},v.DECIMAL=function(e,t){return arguments.length<1?a:ee(e=F(e),t=F(t))||(t===0?g:parseInt(e,t))},v.DEGREES=function(e){return(e=F(e))instanceof Error?e:180*e/Math.PI},v.DELTA=function(e,t){return t=t===void 0?0:t,q(e=F(e),t=F(t))?a:e===t?1:0},v.DEVSQ=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=0;for(let C=0;C<e.length;C++)d+=Math.pow(e[C]-t,2);return d},v.DGET=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];return S=te(typeof t=="string"?e[ie(e,t)]:e[t]),C.length===0?a:C.length>1?g:S[C[0]]},v.DISC=function(e,t,d,C,S){if(q(e=Me(e),t=Me(t),d=F(d),C=F(C),S=(S=F(S))||0))return a;if(d<=0||C<=0)return g;if(e>=t)return a;let U,X;switch(S){case 0:U=360,X=Ct(e,t,!1);break;case 1:case 3:U=365,X=Bt(e,t,"D");break;case 2:U=360,X=Bt(e,t,"D");break;case 4:U=360,X=Ct(e,t,!0);break;default:return g}return(C-d)/C*U/X},v.DMAX=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=S[C[0]];return k(C,(X=>{U<S[X]&&(U=S[X])})),U},v.DMIN=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=S[C[0]];return k(C,(X=>{U>S[X]&&(U=S[X])})),U},v.DOLLAR=function(e,t=2){if(e=F(e),isNaN(e))return a;let d={style:"currency",currency:"USD",minimumFractionDigits:t>=0?t:0,maximumFractionDigits:t>=0?t:0},C=(e=mt(e,t)).toLocaleString("en-US",d);return e<0?"$("+C.slice(2)+")":C},v.DOLLARDE=function(e,t){if(q(e=F(e),t=F(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);d+=e%1*Math.pow(10,Math.ceil(Math.log(t)/Math.LN10))/t;let C=Math.pow(10,Math.ceil(Math.log(t)/Math.LN2)+1);return d=Math.round(d*C)/C,d},v.DOLLARFR=function(e,t){if(q(e=F(e),t=F(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);return d+=e%1*Math.pow(10,-Math.ceil(Math.log(t)/Math.LN10))*t,d},v.DPRODUCT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let ae=ie(e,t);S=te(e[ae])}else S=te(e[t]);let U=[];k(C,(ae=>{U.push(S[ae])})),U=cn(U);let X=1;return k(U,(ae=>{X*=ae})),X},v.DSTDEV=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),U=cn(U),he.S(U)},v.DSTDEVP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),U=cn(U),he.P(U)},v.DSUM=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),bt(U)},v.DURATION=function(){throw new Error("DURATION is not implemented")},v.DVAR=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),K.S(U)},v.DVARP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let C=yt(e,d),S=[];if(typeof t=="string"){let X=ie(e,t);S=te(e[X])}else S=te(e[t]);let U=[];return k(C,(X=>{U.push(S[X])})),K.P(U)},v.EDATE=function(e,t){return(e=Me(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),e.setMonth(e.getMonth()+t),e)},v.EFFECT=function(e,t){return q(e=F(e),t=F(t))?a:e<=0||t<1?g:(t=parseInt(t,10),Math.pow(1+e/t,t)-1)},v.EOMONTH=function(e,t){return(e=Me(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),new Date(e.getFullYear(),e.getMonth()+t+1,0))},v.ERF=on,v.ERFC=sn,v.ERFCPRECISE=yr,v.ERFPRECISE=xr,v.ERROR=kt,v.EVEN=function(e){return(e=F(e))instanceof Error?e:je(e,-2,-1)},v.EXACT=function(e,t){return arguments.length!==2?b:ee(e,t)||(e=Be(e))===Be(t)},v.EXP=function(e){return arguments.length<1?b:arguments.length>1?w:(e=F(e))instanceof Error?e:e=Math.exp(e)},v.EXPON=ne,v.EXPONDIST=wr,v.F=re,v.FACT=Ge,v.FACTDOUBLE=function e(t){if((t=F(t))instanceof Error)return t;let d=Math.floor(t);return d<=0?1:d*e(d-2)},v.FALSE=function(){return!1},v.FDIST=jr,v.FDISTRT=Cr,v.FIND=function(e,t,d){if(arguments.length<2)return b;e=Be(e),d=d===void 0?0:d;let C=(t=Be(t)).indexOf(e,d-1);return C===-1?a:C+1},v.FINV=Er,v.FINVRT=kr,v.FISHER=function(e){return(e=F(e))instanceof Error?e:Math.log((1+e)/(1-e))/2},v.FISHERINV=function(e){if((e=F(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.FIXED=In,v.FLOOR=Pe,v.FLOORMATH=Mr,v.FLOORPRECISE=Ar,v.FORECAST=z,v.FREQUENCY=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=e.length,C=t.length,S=[];for(let U=0;U<=C;U++){S[U]=0;for(let X=0;X<d;X++)U===0?e[X]<=t[0]&&(S[0]+=1):U<C?e[X]>t[U-1]&&e[X]<=t[U]&&(S[U]+=1):U===C&&e[X]>t[C-1]&&(S[C]+=1)}return S},v.FTEST=Lr,v.FV=It,v.FVSCHEDULE=function(e,t){if(q(e=F(e),t=be(P(t))))return a;let d=t.length,C=e;for(let S=0;S<d;S++)C*=1+t[S];return C},v.GAMMA=R,v.GAMMADIST=Ir,v.GAMMAINV=Nr,v.GAMMALN=V,v.GAMMALNPRECISE=_r,v.GAUSS=function(e){return(e=F(e))instanceof Error?e:m.normal.cdf(e,0,1)-.5},v.GCD=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=e.length,d=e[0],C=d<0?-d:d;for(let S=1;S<t;S++){let U=e[S],X=U<0?-U:U;for(;C&&X;)C>X?C%=X:X%=C;C+=X}return C},v.GEOMEAN=function(){let e=be(P(arguments));return e instanceof Error?e:m.geomean(e)},v.GESTEP=function(e,t){return q(t=t||0,e=F(e))?e:e>=t?1:0},v.GROWTH=function(e,t,d,C){if((e=be(e))instanceof Error)return e;let S;if(t===void 0)for(t=[],S=1;S<=e.length;S++)t.push(S);if(d===void 0)for(d=[],S=1;S<=e.length;S++)d.push(S);if(q(t=be(t),d=be(d)))return a;C===void 0&&(C=!0);let U=e.length,X,ae,xe=0,Ne=0,He=0,qe=0;for(S=0;S<U;S++){let Ke=t[S],tt=Math.log(e[S]);xe+=Ke,Ne+=tt,He+=Ke*tt,qe+=Ke*Ke}xe/=U,Ne/=U,He/=U,qe/=U,C?(X=(He-xe*Ne)/(qe-xe*xe),ae=Ne-X*xe):(X=He/qe,ae=0);let Fe=[];for(S=0;S<d.length;S++)Fe.push(Math.exp(ae+X*d[S]));return Fe},v.HARMEAN=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=e.length,d=0;for(let C=0;C<t;C++)d+=1/e[C];return t/d},v.HEX2BIN=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1).toLowerCase()!=="f"),C=d?parseInt(e,16)-1099511627776:parseInt(e,16);if(C<-512||C>511)return g;if(d)return"1"+ht("0",9-(512+C).toString(2).length)+(512+C).toString(2);let S=C.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?ht("0",t-S.length)+S:g},v.HEX2DEC=function(e){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let t=parseInt(e,16);return t>=549755813888?t-1099511627776:t},v.HEX2OCT=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=parseInt(e,16);if(d>536870911&&d<0xffe0000000)return g;if(d>=0xffe0000000)return(d-0xffc0000000).toString(8);let C=d.toString(8);return t===void 0?C:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=C.length?ht("0",t-C.length)+C:g},v.HLOOKUP=function(e,t,d,C){return St(e,pe(t),d,C)},v.HOUR=function(e){return(e=Me(e))instanceof Error?e:e.getHours()},v.HYPGEOM=G,v.HYPGEOMDIST=Tr,v.IF=function(e,t,d){return e instanceof Error?e:((t=!(arguments.length>=2)||t)==null&&(t=0),(d=arguments.length===3&&d)==null&&(d=0),e?t:d)},v.IFERROR=function(e,t){return _t(e)?t:e},v.IFNA=function(e,t){return e===b?t:e},v.IFS=function(){for(let e=0;e<arguments.length/2;e++)if(arguments[2*e])return arguments[2*e+1];return b},v.IMABS=an,v.IMAGINARY=rt,v.IMARGUMENT=ln,v.IMCONJUGATE=function(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",d!==0?ft(t,-d,C):e},v.IMCOS=Kt,v.IMCOSH=Nn,v.IMCOT=function(e){return q(ot(e),rt(e))?a:Lt(Kt(e),Jt(e))},v.IMCSC=function(e){return e===!0||e===!1?a:q(ot(e),rt(e))?g:Lt("1",Jt(e))},v.IMCSCH=function(e){return e===!0||e===!1?a:q(ot(e),rt(e))?g:Lt("1",_n(e))},v.IMDIV=Lt,v.IMEXP=function(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);C=C==="i"||C==="j"?C:"i";let S=Math.exp(t);return ft(S*Math.cos(d),S*Math.sin(d),C)},v.IMLN=function(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.log(Math.sqrt(t*t+d*d)),Math.atan(d/t),C)},v.IMLOG10=function(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.log(Math.sqrt(t*t+d*d))/Math.log(10),Math.atan(d/t)/Math.log(10),C)},v.IMLOG2=function(e){let t=ot(e),d=rt(e);if(q(t,d))return a;let C=e.substring(e.length-1);return C=C==="i"||C==="j"?C:"i",ft(Math.log(Math.sqrt(t*t+d*d))/Math.log(2),Math.atan(d/t)/Math.log(2),C)},v.IMPOWER=function(e,t){if(q(t=F(t),ot(e),rt(e)))return a;let d=e.substring(e.length-1);d=d==="i"||d==="j"?d:"i";let C=Math.pow(an(e),t),S=ln(e);return ft(C*Math.cos(t*S),C*Math.sin(t*S),d)},v.IMPRODUCT=function(){let e=arguments[0];if(!arguments.length)return a;for(let t=1;t<arguments.length;t++){let d=ot(e),C=rt(e),S=ot(arguments[t]),U=rt(arguments[t]);if(q(d,C,S,U))return a;e=ft(d*S-C*U,d*U+C*S)}return e},v.IMREAL=ot,v.IMSEC=function(e){return e===!0||e===!1||q(ot(e),rt(e))?a:Lt("1",Kt(e))},v.IMSECH=function(e){return q(ot(e),rt(e))?a:Lt("1",Nn(e))},v.IMSIN=Jt,v.IMSINH=_n,v.IMSQRT=function(e){if(q(ot(e),rt(e)))return a;let t=e.substring(e.length-1);t=t==="i"||t==="j"?t:"i";let d=Math.sqrt(an(e)),C=ln(e);return ft(d*Math.cos(C/2),d*Math.sin(C/2),t)},v.IMSUB=function(e,t){let d=ot(e),C=rt(e),S=ot(t),U=rt(t);if(q(d,C,S,U))return a;let X=e.substring(e.length-1),ae=t.substring(t.length-1),xe="i";return(X==="j"||ae==="j")&&(xe="j"),ft(d-S,C-U,xe)},v.IMSUM=function(){if(!arguments.length)return a;let e=P(arguments),t=e[0];for(let d=1;d<e.length;d++){let C=ot(t),S=rt(t),U=ot(e[d]),X=rt(e[d]);if(q(C,S,U,X))return a;t=ft(C+U,S+X)}return t},v.IMTAN=function(e){return e===!0||e===!1||q(ot(e),rt(e))?a:Lt(Jt(e),Kt(e))},v.INDEX=function(e,t,d){let C=ee(e,t,d);if(C)return C;if(!Array.isArray(e))return a;let S=e.length>0&&!Array.isArray(e[0]);return S&&!d?(d=t,t=1):(d=d||1,t=t||1),d<0||t<0?a:S&&t===1&&d<=e.length?e[d-1]:t<=e.length&&d<=e[t-1].length?e[t-1][d-1]:h},v.INFO=function(){throw new Error("INFO is not implemented")},v.INT=function(e){return(e=F(e))instanceof Error?e:Math.floor(e)},v.INTERCEPT=function(e,t){return q(e=be(e),t=be(t))?a:e.length!==t.length?b:z(0,e,t)},v.INTRATE=function(){throw new Error("INTRATE is not implemented")},v.IPMT=Tn,v.IRR=function(e,t){if(t=t||0,q(e=be(P(e)),t=F(t)))return a;let d=(Fe,Ke,tt)=>{let nt=tt+1,pt=Fe[0];for(let st=1;st<Fe.length;st++)pt+=Fe[st]/Math.pow(nt,(Ke[st]-Ke[0])/365);return pt},C=(Fe,Ke,tt)=>{let nt=tt+1,pt=0;for(let st=1;st<Fe.length;st++){let Et=(Ke[st]-Ke[0])/365;pt-=Et*Fe[st]/Math.pow(nt,Et+1)}return pt},S=[],U=!1,X=!1;for(let Fe=0;Fe<e.length;Fe++)S[Fe]=Fe===0?0:S[Fe-1]+365,e[Fe]>0&&(U=!0),e[Fe]<0&&(X=!0);if(!U||!X)return g;let ae,xe,Ne,He=t=t===void 0?.1:t,qe=!0;do Ne=d(e,S,He),ae=He-Ne/C(e,S,He),xe=Math.abs(ae-He),He=ae,qe=xe>1e-10&&Math.abs(Ne)>1e-10;while(qe);return He},v.ISBLANK=function(e){return e===null},v.ISERR=Vt,v.ISERROR=_t,v.ISEVEN=function(e){return!(1&Math.floor(Math.abs(e)))},v.ISFORMULA=function(){throw new Error("ISFORMULA is not implemented")},v.ISLOGICAL=Ut,v.ISNA=function(e){return e===b},v.ISNONTEXT=function(e){return typeof e!="string"},v.ISNUMBER=Mt,v.ISO=lt,v.ISODD=function(e){return!!(1&Math.floor(Math.abs(e)))},v.ISOWEEKNUM=En,v.ISPMT=function(e,t,d,C){return q(e=F(e),t=F(t),d=F(d),C=F(C))?a:C*e*(t/d-1)},v.ISREF=function(){throw new Error("ISREF is not implemented")},v.ISTEXT=Wt,v.KURT=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,C=0;for(let S=0;S<d;S++)C+=Math.pow(e[S]-t,4);return C/=Math.pow(m.stdev(e,!0),4),d*(d+1)/((d-1)*(d-2)*(d-3))*C-3*(d-1)*(d-1)/((d-2)*(d-3))},v.LARGE=le,v.LCM=function(){let e=be(P(arguments));if(e instanceof Error)return e;for(var t,d,C,S,U=1;(C=e.pop())!==void 0;){if(C===0)return 0;for(;C>1;){if(C%2){for(t=3,d=Math.floor(Math.sqrt(C));t<=d&&C%t;t+=2);S=t<=d?t:C}else S=2;for(C/=S,U*=S,t=e.length;t;e[--t]%S==0&&(e[t]/=S)==1&&e.splice(t,1));}}return U},v.LEFT=function(e,t){return ee(e,t)||(e=Be(e),(t=F(t=t===void 0?1:t))instanceof Error||typeof e!="string"?a:e.substring(0,t))},v.LEN=function(e){return arguments.length===0?w:e instanceof Error?e:Array.isArray(e)?a:Be(e).length},v.LINEST=ge,v.LN=function(e){return(e=F(e))instanceof Error?e:e===0?g:Math.log(e)},v.LOG=function(e,t){return ee(e=F(e),t=F(t))||(e===0||t===0?g:Math.log(e)/Math.log(t))},v.LOG10=function(e){return(e=F(e))instanceof Error?e:e===0?g:Math.log(e)/Math.log(10)},v.LOGEST=function(e,t){if(q(e=be(P(e)),t=be(P(t)))||e.length!==t.length)return a;for(let C=0;C<e.length;C++)e[C]=Math.log(e[C]);let d=ge(e,t);return d[0]=Math.round(1e6*Math.exp(d[0]))/1e6,d[1]=Math.round(1e6*Math.exp(d[1]))/1e6,d},v.LOGINV=Dr,v.LOGNORM=ue,v.LOGNORMDIST=Sr,v.LOGNORMINV=Or,v.LOOKUP=function(e,t,d){t=P(t),d=d?P(d):t;let C=typeof e=="number",S=b;for(let U=0;U<t.length;U++){if(t[U]===e)return d[U];if(C&&t[U]<=e||typeof t[U]=="string"&&t[U].localeCompare(e)<0)S=d[U];else if(C&&t[U]>e)return S}return S},v.LOWER=function(e){return arguments.length!==1?a:q(e=Be(e))?e:e.toLowerCase()},v.MATCH=function(e,t,d){if(!e||!t||(arguments.length===2&&(d=1),!((t=P(t))instanceof Array))||d!==-1&&d!==0&&d!==1)return b;let C,S;for(let U=0;U<t.length;U++)if(d===1){if(t[U]===e)return U+1;t[U]<e&&(S?t[U]>S&&(C=U+1,S=t[U]):(C=U+1,S=t[U]))}else if(d===0){if(typeof e=="string"&&typeof t[U]=="string"){let X=e.toLowerCase().replace(/\?/g,".").replace(/\*/g,".*").replace(/~/g,"\\");if(new RegExp("^"+X+"$").test(t[U].toLowerCase()))return U+1}else if(t[U]===e)return U+1}else if(d===-1){if(t[U]===e)return U+1;t[U]>e&&(S?t[U]<S&&(C=U+1,S=t[U]):(C=U+1,S=t[U]))}return C||b},v.MAX=we,v.MAXA=function(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=O(e);return d=d.map((C=>C??0)),d.length===0?0:Math.max.apply(Math,d)},v.MDURATION=function(){throw new Error("MDURATION is not implemented")},v.MEDIAN=Se,v.MID=function(e,t,d){if(t==null)return a;if(q(t=F(t),d=F(d))||typeof e!="string")return d;let C=t-1,S=C+d;return e.substring(C,S)},v.MIN=Te,v.MINA=function(){let e=P(arguments),t=ee.apply(void 0,e);if(t)return t;let d=O(e);return d=d.map((C=>C??0)),d.length===0?0:Math.min.apply(Math,d)},v.MINUTE=function(e){return(e=Me(e))instanceof Error?e:e.getMinutes()},v.MIRR=function(e,t,d){if(q(e=be(P(e)),t=F(t),d=F(d)))return a;let C=e.length,S=[],U=[];for(let xe=0;xe<C;xe++)e[xe]<0?S.push(e[xe]):U.push(e[xe]);let X=-fn(d,U)*Math.pow(1+d,C-1),ae=fn(t,S)*(1+t);return Math.pow(X/ae,1/(C-1))-1},v.MMULT=function(e,t){return!Array.isArray(e)||!Array.isArray(t)||e.some((d=>!d.length))||t.some((d=>!d.length))||oe(e).some((d=>typeof d!="number"))||oe(t).some((d=>typeof d!="number"))||e[0].length!==t.length?a:Array(e.length).fill(0).map((()=>Array(t[0].length).fill(0))).map(((d,C)=>d.map(((S,U)=>e[C].reduce(((X,ae,xe)=>X+ae*t[xe][U]),0)))))},v.MOD=function(e,t){let d=ee(e=F(e),t=F(t));if(d)return d;if(t===0)return l;let C=Math.abs(e%t);return C=e<0?t-C:C,t>0?C:-C},v.MODE=Oe,v.MODEMULT=Br,v.MODESNGL=Rr,v.MONTH=function(e){return(e=Me(e))instanceof Error?e:e.getMonth()+1},v.MROUND=function(e,t){return ee(e=F(e),t=F(t))||(e*t==0?0:e*t<0?g:Math.round(e/t)*t)},v.MULTINOMIAL=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=0,d=1;for(let C=0;C<e.length;C++)t+=e[C],d*=Ge(e[C]);return Ge(t)/d},v.MUNIT=function(e){return arguments.length>1?b:!(e=parseInt(e))||e<=0?a:Array(e).fill(0).map((()=>Array(e).fill(0))).map(((t,d)=>(t[d]=1,t)))},v.N=function(e){return Mt(e)?e:e instanceof Date?e.getTime():e===!0?1:e===!1?0:_t(e)?e:0},v.NA=function(){return b},v.NEGBINOM=Xe,v.NEGBINOMDIST=zr,v.NETWORKDAYS=Gt,v.NETWORKDAYSINTL=Hr,v.NOMINAL=function(e,t){return q(e=F(e),t=F(t))?a:e<=0||t<1?g:(t=parseInt(t,10),(Math.pow(e+1,1/t)-1)*t)},v.NORM=Ye,v.NORMDIST=Fr,v.NORMINV=Pr,v.NORMSDIST=Vr,v.NORMSINV=Ur,v.NOT=function(e){return typeof e=="string"?a:e instanceof Error?e:!e},v.NOW=function(){return new Date},v.NPER=function(e,t,d,C,S){if(S=S===void 0?0:S,C=C===void 0?0:C,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S)))return a;if(e===0)return-(d+C)/t;{let U=t*(1+e*S)-C*e,X=d*e+t*(1+e*S);return Math.log(U/X)/Math.log(1+e)}},v.NPV=fn,v.NUMBERVALUE=function(e,t,d){return typeof(e=ke(e)?e:"")=="number"?e:typeof e!="string"?b:(t=t===void 0?".":t,d=d===void 0?",":d,Number(e.replace(t,".").replace(d,"")))},v.OCT2BIN=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1)!=="7"),C=d?parseInt(e,8)-1073741824:parseInt(e,8);if(C<-512||C>511)return g;if(d)return"1"+ht("0",9-(512+C).toString(2).length)+(512+C).toString(2);let S=C.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?ht("0",t-S.length)+S:g},v.OCT2DEC=function(e){if(!/^[0-7]{1,10}$/.test(e))return g;let t=parseInt(e,8);return t>=536870912?t-1073741824:t},v.OCT2HEX=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=parseInt(e,8);if(d>=536870912)return"ff"+(d+3221225472).toString(16);let C=d.toString(16);return t===void 0?C:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=C.length?ht("0",t-C.length)+C:g},v.ODD=function(e){if((e=F(e))instanceof Error)return e;let t=Math.ceil(Math.abs(e));return t=1&t?t:t+1,e>=0?t:-t},v.ODDFPRICE=function(){throw new Error("ODDFPRICE is not implemented")},v.ODDFYIELD=function(){throw new Error("ODDFYIELD is not implemented")},v.ODDLPRICE=function(){throw new Error("ODDLPRICE is not implemented")},v.ODDLYIELD=function(){throw new Error("ODDLYIELD is not implemented")},v.OR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!1),e[d]&&(t=!0))}return t},v.PDURATION=function(e,t,d){return q(e=F(e),t=F(t),d=F(d))?a:e<=0?g:(Math.log(d)-Math.log(t))/Math.log(1+e)},v.PEARSON=ye,v.PERCENTILE=de,v.PERCENTILEEXC=Wr,v.PERCENTILEINC=Yr,v.PERCENTRANK=Ce,v.PERCENTRANKEXC=qr,v.PERCENTRANKINC=Gr,v.PERMUT=function(e,t){return q(e=F(e),t=F(t))?a:Ge(e)/Ge(e-t)},v.PERMUTATIONA=function(e,t){return q(e=F(e),t=F(t))?a:Math.pow(e,t)},v.PHI=function(e){return(e=F(e))instanceof Error?a:Math.exp(-.5*e*e)/2.5066282746310002},v.PI=function(){return Math.PI},v.PMT=Rt,v.POISSON=Y,v.POISSONDIST=Zr,v.POWER=dt,v.PPMT=function(e,t,d,C,S,U){return S=S||0,U=U||0,q(e=F(e),d=F(d),C=F(C),S=F(S),U=F(U))?a:Rt(e,d,C,S,U)-Tn(e,t,d,C,S,U)},v.PRICE=function(){throw new Error("PRICE is not implemented")},v.PRICEDISC=function(e,t,d,C,S){if(q(e=Me(e),t=Me(t),d=F(d),C=F(C),S=(S=F(S))||0))return a;if(d<=0||C<=0)return g;if(e>=t)return a;let U,X;switch(S){case 0:U=360,X=Ct(e,t,!1);break;case 1:case 3:U=365,X=Bt(e,t,"D");break;case 2:U=360,X=Bt(e,t,"D");break;case 4:U=360,X=Ct(e,t,!0);break;default:return g}return C-d*C*X/U},v.PRICEMAT=function(){throw new Error("PRICEMAT is not implemented")},v.PROB=function(e,t,d,C){if(d===void 0)return 0;if(C=C===void 0?d:C,q(e=be(P(e)),t=be(P(t)),d=F(d),C=F(C)))return a;if(d===C)return e.indexOf(d)>=0?t[e.indexOf(d)]:0;let S=e.sort(((ae,xe)=>ae-xe)),U=S.length,X=0;for(let ae=0;ae<U;ae++)S[ae]>=d&&S[ae]<=C&&(X+=t[e.indexOf(S[ae])]);return X},v.PRODUCT=xt,v.PRONETIC=function(){throw new Error("PRONETIC is not implemented")},v.PROPER=function(e){return q(e)?e:isNaN(e)&&typeof e=="number"?a:(e=Be(e)).replace(/\w\S*/g,(t=>t.charAt(0).toUpperCase()+t.substr(1).toLowerCase()))},v.PV=function(e,t,d,C,S){return C=C||0,S=S||0,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S))?a:e===0?-d*t-C:((1-Math.pow(1+e,t))/e*d*(1+e*S)-C)/Math.pow(1+e,t)},v.QUARTILE=J,v.QUARTILEEXC=Xr,v.QUARTILEINC=Kr,v.QUOTIENT=function(e,t){return ee(e=F(e),t=F(t))||parseInt(e/t,10)},v.RADIANS=function(e){return(e=F(e))instanceof Error?e:e*Math.PI/180},v.RAND=function(){return Math.random()},v.RANDBETWEEN=function(e,t){return ee(e=F(e),t=F(t))||e+Math.ceil((t-e+1)*Math.random())-1},v.RANK=N,v.RANKAVG=Jr,v.RANKEQ=Qr,v.RATE=function(e,t,d,C,S,U){if(U=U===void 0?.01:U,C=C===void 0?0:C,S=S===void 0?0:S,q(e=F(e),t=F(t),d=F(d),C=F(C),S=F(S),U=F(U)))return a;let X=1e-10,ae=U;S=S?1:0;for(let xe=0;xe<20;xe++){if(ae<=-1)return g;let Ne,He,qe;if(Math.abs(ae)<X?Ne=d*(1+e*ae)+t*(1+ae*S)*e+C:(He=Math.pow(1+ae,e),Ne=d*He+t*(1/ae+S)*(He-1)+C),Math.abs(Ne)<X)return ae;if(Math.abs(ae)<X)qe=d*e+t*S*e;else{He=Math.pow(1+ae,e);let Fe=e*Math.pow(1+ae,e-1);qe=d*Fe+t*(1/ae+S)*Fe+t*(-1/(ae*ae))*(He-1)}ae-=Ne/qe}return ae},v.RECEIVED=function(){throw new Error("RECEIVED is not implemented")},v.REPLACE=function(e,t,d,C){return q(t=F(t),d=F(d))||typeof e!="string"||typeof C!="string"?a:e.substr(0,t-1)+C+e.substr(t-1+d)},v.REPT=ht,v.RIGHT=function(e,t){return ee(e,t)||(e=Be(e),(t=F(t=t===void 0?1:t))instanceof Error?t:e.substring(e.length-t))},v.ROMAN=function(e){if((e=F(e))instanceof Error)return e;let t=String(e).split(""),d=["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM","","X","XX","XXX","XL","L","LX","LXX","LXXX","XC","","I","II","III","IV","V","VI","VII","VIII","IX"],C="",S=3;for(;S--;)C=(d[+t.pop()+10*S]||"")+C;return new Array(+t.join("")+1).join("M")+C},v.ROUND=mt,v.ROUNDDOWN=function(e,t){return ee(e=F(e),t=F(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROUNDUP=function(e,t){return ee(e=F(e),t=F(t))||(e>0?1:-1)*Math.ceil(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROW=function(e,t){return arguments.length!==2?b:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?m.row(e,t):void 0:a},v.ROWS=function(e){return arguments.length!==1?b:e instanceof Array?e.length===0?0:m.rows(e):a},v.RRI=function(e,t,d){return q(e=F(e),t=F(t),d=F(d))?a:e===0||t===0?g:Math.pow(d/t,1/e)-1},v.RSQ=function(e,t){return q(e=be(P(e)),t=be(P(t)))?a:Math.pow(ye(e,t),2)},v.SEARCH=function(e,t,d){let C;return typeof e!="string"||typeof t!="string"?a:(d=d===void 0?0:d,C=t.toLowerCase().indexOf(e.toLowerCase(),d-1)+1,C===0?a:C)},v.SEC=function(e){return(e=F(e))instanceof Error?e:1/Math.cos(e)},v.SECH=function(e){return(e=F(e))instanceof Error?e:2/(Math.exp(e)+Math.exp(-e))},v.SECOND=function(e){return(e=Me(e))instanceof Error?e:e.getSeconds()},v.SERIESSUM=function(e,t,d,C){if(q(e=F(e),t=F(t),d=F(d),C=be(C)))return a;let S=C[0]*Math.pow(e,t);for(let U=1;U<C.length;U++)S+=C[U]*Math.pow(e,t+U*d);return S},v.SHEET=function(){throw new Error("SHEET is not implemented")},v.SHEETS=function(){throw new Error("SHEETS is not implemented")},v.SIGN=function(e){return(e=F(e))instanceof Error?e:e<0?-1:e===0?0:1},v.SIN=function(e){return(e=F(e))instanceof Error?e:Math.sin(e)},v.SINH=function(e){return(e=F(e))instanceof Error?e:(Math.exp(e)-Math.exp(-e))/2},v.SKEW=B,v.SKEWP=$r,v.SLN=function(e,t,d){return q(e=F(e),t=F(t),d=F(d))?a:d===0?g:(e-t)/d},v.SLOPE=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=m.mean(t),C=m.mean(e),S=t.length,U=0,X=0;for(let ae=0;ae<S;ae++)U+=(t[ae]-d)*(e[ae]-C),X+=Math.pow(t[ae]-d,2);return U/X},v.SMALL=Z,v.SORT=function(e,t=1,d=1,C=!1){if(!e||!Array.isArray(e))return b;if(e.length===0)return 0;if(!(t=F(t))||t<1||(d=F(d))!==1&&d!==-1)return a;if(typeof(C=ve(C))!="boolean")return u;let S=ae=>ae.sort(((xe,Ne)=>(xe=Be(xe[t-1]),Ne=Be(Ne[t-1]),d===1?xe<Ne?-1*d:d:xe>Ne?d:-1*d))),U=W(e),X=C?pe(U):U;return t>=1&&t<=X[0].length?C?pe(S(X)):S(X):a},v.SQRT=function(e){return(e=F(e))instanceof Error?e:e<0?g:Math.sqrt(e)},v.SQRTPI=function(e){return(e=F(e))instanceof Error?e:Math.sqrt(e*Math.PI)},v.STANDARDIZE=function(e,t,d){return q(e=F(e),t=F(t),d=F(d))?a:(e-t)/d},v.STDEV=he,v.STDEVA=function(){let e=Ee.apply(this,arguments);return Math.sqrt(e)},v.STDEVP=eo,v.STDEVPA=function(){let e=Ie.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},v.STDEVS=to,v.STEYX=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=m.mean(t),C=m.mean(e),S=t.length,U=0,X=0,ae=0;for(let xe=0;xe<S;xe++)U+=Math.pow(e[xe]-C,2),X+=(t[xe]-d)*(e[xe]-C),ae+=Math.pow(t[xe]-d,2);return Math.sqrt((U-X*X/ae)/(S-2))},v.SUBSTITUTE=function(e,t,d,C){if(arguments.length<3)return b;if(e&&t){if(C===void 0)return e.split(t).join(d);{if(C=Math.floor(Number(C)),Number.isNaN(C)||C<=0)return a;let S=0,U=0;for(;S>-1&&e.indexOf(t,S)>-1;)if(S=e.indexOf(t,S+1),U++,S>-1&&U===C)return e.substring(0,S)+d+e.substring(S+t.length);return e}}return e},v.SUBTOTAL=function(e,t){if((e=F(e))instanceof Error)return e;switch(e){case 1:case 101:return jt(t);case 2:case 102:return D(t);case 3:case 103:return p(t);case 4:case 104:return we(t);case 5:case 105:return Te(t);case 6:case 106:return xt(t);case 7:case 107:return he.S(t);case 8:case 108:return he.P(t);case 9:case 109:return bt(t);case 10:case 110:return K.S(t);case 11:case 111:return K.P(t)}},v.SUM=bt,v.SUMIF=function(e,t,d){if(e=P(e),d=d?P(d):e,e instanceof Error)return e;if(t==null||t instanceof Error)return 0;let C=0,S=t==="*",U=S?null:ct(t+"");for(let X=0;X<e.length;X++){let ae=e[X],xe=d[X];if(S)C+=ae;else{let Ne=[et(ae,Ze)].concat(U);C+=at(Ne)?xe:0}}return C},v.SUMIFS=function(){let e=I(arguments),t=be(P(e.shift()));if(t instanceof Error)return t;let d=e,C=d.length/2;for(let U=0;U<C;U++)d[2*U]=P(d[2*U]);let S=0;for(let U=0;U<t.length;U++){let X=!1;for(let ae=0;ae<C;ae++){let xe=d[2*ae][U],Ne=d[2*ae+1],He=!1;if(Ne===void 0||Ne==="*")He=!0;else{let qe=ct(Ne+""),Fe=[et(xe,Ze)].concat(qe);He=at(Fe)}if(!He){X=!1;break}X=!0}X&&(S+=t[U])}return S},v.SUMPRODUCT=function(){if(!arguments||arguments.length===0)return a;let e=arguments.length+1,t,d,C,S,U=0;for(let X=0;X<arguments[0].length;X++)if(arguments[0][X]instanceof Array)for(let ae=0;ae<arguments[0][X].length;ae++){for(t=1,d=1;d<e;d++){let xe=arguments[d-1][X][ae];if(xe instanceof Error)return xe;if(S=F(xe),S instanceof Error)return S;t*=S}U+=t}else{for(t=1,d=1;d<e;d++){let ae=arguments[d-1][X];if(ae instanceof Error)return ae;if(C=F(ae),C instanceof Error)return C;t*=C}U+=t}return U},v.SUMSQ=function(){let e=be(P(arguments));if(e instanceof Error)return e;let t=0,d=e.length;for(let C=0;C<d;C++)t+=Mt(e[C])?e[C]*e[C]:0;return t},v.SUMX2MY2=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=0;for(let C=0;C<e.length;C++)d+=e[C]*e[C]-t[C]*t[C];return d},v.SUMX2PY2=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=0;e=be(P(e)),t=be(P(t));for(let C=0;C<e.length;C++)d+=e[C]*e[C]+t[C]*t[C];return d},v.SUMXMY2=function(e,t){if(q(e=be(P(e)),t=be(P(t))))return a;let d=0;e=P(e),t=P(t);for(let C=0;C<e.length;C++)d+=Math.pow(e[C]-t[C],2);return d},v.SWITCH=function(){let e;if(arguments.length>0){let t=arguments[0],d=arguments.length-1,C=Math.floor(d/2),S=!1,U=d%2!=0,X=d%2==0?null:arguments[arguments.length-1];if(C){for(let ae=0;ae<C;ae++)if(t===arguments[2*ae+1]){e=arguments[2*ae+2],S=!0;break}}S||(e=U?X:b)}else e=a;return e},v.SYD=function(e,t,d,C){return q(e=F(e),t=F(t),d=F(d),C=F(C))?a:d===0||C<1||C>d?g:(e-t)*(d-(C=parseInt(C,10))+1)*2/(d*(d+1))},v.T=function(e){return e instanceof Error||typeof e=="string"?e:""},v.TAN=function(e){return(e=F(e))instanceof Error?e:Math.tan(e)},v.TANH=function(e){if((e=F(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.TBILLEQ=function(e,t,d){return q(e=Me(e),t=Me(t),d=F(d))?a:d<=0||e>t||t-e>31536e6?g:365*d/(360-d*Ct(e,t,!1))},v.TBILLPRICE=function(e,t,d){return q(e=Me(e),t=Me(t),d=F(d))?a:d<=0||e>t||t-e>31536e6?g:100*(1-d*Ct(e,t,!1)/360)},v.TBILLYIELD=function(e,t,d){return q(e=Me(e),t=Me(t),d=F(d))?a:d<=0||e>t||t-e>31536e6?g:360*(100-d)/(d*Ct(e,t,!1))},v.TDIST=no,v.TDISTRT=ro,v.TEXT=function(e,t){if(e===void 0||e instanceof Error||t instanceof Error)return b;if(t==null)return"";if(typeof t=="number")return String(t);if(typeof t!="string")return a;let d=t.startsWith("$")?"$":"",C=t.endsWith("%");return C&&(e*=100),e=(e=In(e,(t=t.replace(/%/g,"").replace(/\$/g,"")).split(".")[1].match(/0/g).length,!t.includes(","))).startsWith("-")?"-"+d+(e=e.replace("-","")):d+e,C&&(e+="%"),e},v.TEXTJOIN=function(e,t,...d){if(typeof t!="boolean"&&(t=ve(t)),arguments.length<3)return b;e=e??"";let C=P(d),S=t?C.filter((U=>U)):C;if(Array.isArray(e)){e=P(e);let U=S.map((ae=>[ae])),X=0;for(let ae=0;ae<U.length-1;ae++)U[ae].push(e[X]),X++,X===e.length&&(X=0);return S=P(U),S.join("")}return S.join(e)},v.TIME=function(e,t,d){return q(e=F(e),t=F(t),d=F(d))?a:e<0||t<0||d<0?g:(3600*e+60*t+d)/86400},v.TIMEVALUE=function(e){return(e=Me(e))instanceof Error?e:(3600*e.getHours()+60*e.getMinutes()+e.getSeconds())/86400},v.TINV=oo,v.TODAY=function(){return qt(new Date)},v.TRANSPOSE=function(e){return e?pe(W(e)):b},v.TREND=function(e,t,d){if(q(e=be(P(e)),t=be(P(t)),d=be(P(d))))return a;let C=ge(e,t),S=C[0],U=C[1],X=[];return d.forEach((ae=>{X.push(S*ae+U)})),X},v.TRIM=function(e){return(e=Be(e))instanceof Error?e:e.replace(/\s+/g," ").trim()},v.TRIMMEAN=function(e,t){if(q(e=be(P(e)),t=F(t)))return a;let d=Pe(e.length*t,2)/2;return m.mean((S=(S=d)||1,(C=te(e.sort(((U,X)=>U-X)),d))&&typeof C.slice=="function"?C.slice(0,C.length-S):C));var C,S},v.TRUE=function(){return!0},v.TRUNC=function(e,t){return ee(e=F(e),t=F(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.TTEST=io,v.TYPE=function(e){return Mt(e)?1:Wt(e)?2:Ut(e)?4:_t(e)?16:Array.isArray(e)?64:void 0},v.UNICHAR=rr,v.UNICODE=or,v.UNIQUE=Dt,v.UPPER=function(e){return(e=Be(e))instanceof Error?e:e.toUpperCase()},v.VALUE=function(e){let t=ee(e);if(t)return t;if(typeof e=="number")return e;if(ke(e)||(e=""),typeof e!="string")return a;let d=/(%)$/.test(e)||/^(%)/.test(e);if((e=(e=(e=e.replace(/^[^0-9-]{0,3}/,"")).replace(/[^0-9]{0,3}$/,"")).replace(/[ ,]/g,""))==="")return 0;let C=Number(e);return isNaN(C)?a:(C=C||0,d&&(C*=.01),C)},v.VAR=K,v.VARA=Ee,v.VARP=so,v.VARPA=Ie,v.VARS=ao,v.VDB=function(){throw new Error("VDB is not implemented")},v.VLOOKUP=St,v.WEEKDAY=function(e,t){if((e=Me(e))instanceof Error)return e;t===void 0&&(t=1);let d=e.getDay();return tr[t][d]},v.WEEKNUM=function(e,t){if((e=Me(e))instanceof Error)return e;if(t===void 0&&(t=1),t===21)return En(e);let d=Qe[t],C=new Date(e.getFullYear(),0,1),S=C.getDay()<d?1:0;return C-=24*Math.abs(C.getDay()-d)*60*60*1e3,Math.floor((e-C)/864e5/7+1)+S},v.WEIBULL=Q,v.WEIBULLDIST=lo,v.WORKDAY=Zt,v.WORKDAYINTL=co,v.XIRR=function(e,t,d){if(q(e=be(P(e)),t=Ue(P(t)),d=F(d)))return a;let C=(Fe,Ke,tt)=>{let nt=tt+1,pt=Fe[0];for(let st=1;st<Fe.length;st++)pt+=Fe[st]/Math.pow(nt,At(Ke[st],Ke[0])/365);return pt},S=(Fe,Ke,tt)=>{let nt=tt+1,pt=0;for(let st=1;st<Fe.length;st++){let Et=At(Ke[st],Ke[0])/365;pt-=Et*Fe[st]/Math.pow(nt,Et+1)}return pt},U=!1,X=!1;for(let Fe=0;Fe<e.length;Fe++)e[Fe]>0&&(U=!0),e[Fe]<0&&(X=!0);if(!U||!X)return g;let ae,xe,Ne,He=d=d||.1,qe=!0;do Ne=C(e,t,He),ae=He-Ne/S(e,t,He),xe=Math.abs(ae-He),He=ae,qe=xe>1e-10&&Math.abs(Ne)>1e-10;while(qe);return He},v.XNPV=function(e,t,d){if(q(e=F(e),t=be(P(t)),d=Ue(P(d))))return a;let C=0;for(let S=0;S<t.length;S++)C+=t[S]/Math.pow(1+e,At(d[S],d[0])/365);return C},v.XOR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=0),e[d]&&t++)}return t===a?t:!!(1&Math.floor(Math.abs(t)))},v.YEAR=function(e){return(e=Me(e))instanceof Error?e:e.getFullYear()},v.YEARFRAC=nn,v.YIELD=function(){throw new Error("YIELD is not implemented")},v.YIELDDISC=function(){throw new Error("YIELDDISC is not implemented")},v.YIELDMAT=function(){throw new Error("YIELDMAT is not implemented")},v.Z=ce,v.ZTEST=uo,v.utils=fo}},r={};function c(_){var v=r[_];if(v!==void 0)return v.exports;var o=r[_]={exports:{}};return f[_].call(o.exports,o,o.exports,c),o.exports}c.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})();var E=c(960);n=E})(),n}))});var Fn=hn((exports,module)=>{!jSuites&&typeof pn=="function"&&(jSuites=zn());var jSuites;!formula&&typeof pn=="function"&&(formula=Hn());var formula;(function(n,f){typeof exports=="object"&&typeof module<"u"?module.exports=f():typeof define=="function"&&define.amd?define(f):n.jspreadsheet=f()})(exports,(function(){var jspreadsheet;return(function(){"use strict";var __webpack_modules__={805:function(n,f){let r=function(_){let v=this,o=[];for(let m=0;m<_.length;m++){let A=_[m].x,T=_[m].y,l=v.options.columns[A].name?v.options.columns[A].name:A;o[T]||(o[T]={row:T,data:{}}),o[T].data[l]=_[m].value}return o.filter((function(m){return m!=null}))},c=function(_,v){let o=this,m=E.call(o.parent,"onbeforesave",o.parent,o,v);if(m)v=m;else if(m===!1)return!1;jSuites.ajax({url:_,method:"POST",dataType:"json",data:{data:JSON.stringify(v)},success:function(A){E.call(o,"onsave",o.parent,o,v)}})},E=function(_){let v=this,o=null,m=v.parent?v.parent:v;if(!m.ignoreEvents&&(typeof m.config.onevent=="function"&&(o=m.config.onevent.apply(this,arguments)),typeof m.config[_]=="function"&&(o=m.config[_].apply(this,Array.prototype.slice.call(arguments,1))),typeof m.plugins=="object")){let A=Object.keys(m.plugins);for(let T=0;T<A.length;T++){let l=A[T],a=m.plugins[l];typeof a.onevent=="function"&&(o=a.onevent.apply(this,arguments))}}if(_=="onafterchanges"){let A=arguments;if(typeof m.plugins=="object"&&Object.entries(m.plugins).forEach((function([,T]){typeof T.persistence=="function"&&T.persistence(v,"setValue",{data:A[2]})})),v.options.persistence){let T=v.options.persistence==1?v.options.url:v.options.persistence,l=r.call(v,arguments[2]);c.call(v,T,l)}}return o};f.A=E},829:function(n,f,r){r.d(f,{F8:function(){return v},N$:function(){return _},dr:function(){return o}});var c=r(530),E=r(657);let _=function(m){let A=this;if(A.options.filters){m=parseInt(m),A.resetSelection();let T=[];if(A.options.columns[m].type=="checkbox")T.push({id:"true",name:"True"}),T.push({id:"false",name:"False"});else{let h=[],u=!1;for(let b=0;b<A.options.data.length;b++){let w=A.options.data[b][m],j=A.records[b][m].element.innerHTML;w&&j?h[w]=j:u=!0}let g=Object.keys(h);T=[];for(let b=0;b<g.length;b++)T.push({id:g[b],name:h[g[b]]});u&&T.push({value:"",id:"",name:"(Blanks)"})}let l=document.createElement("div");A.filter.children[m+1].innerHTML="",A.filter.children[m+1].appendChild(l),A.filter.children[m+1].style.paddingLeft="0px",A.filter.children[m+1].style.paddingRight="0px",A.filter.children[m+1].style.overflow="initial";let a={data:T,multiple:!0,autocomplete:!0,opened:!0,value:A.filters[m]!==void 0?A.filters[m]:null,width:"100%",position:A.options.tableOverflow==1||A.parent.config.fullscreen==1,onclose:function(h){o.call(A),A.filters[m]=h.dropdown.getValue(!0),A.filter.children[m+1].innerHTML=h.dropdown.getText(),A.filter.children[m+1].style.paddingLeft="",A.filter.children[m+1].style.paddingRight="",A.filter.children[m+1].style.overflow="",v.call(A,m),E.G9.call(A)}};jSuites.dropdown(l,a)}else console.log("Jspreadsheet: filters not enabled.")},v=function(m){let A=this;if(!m)for(let a=0;a<A.filter.children.length;a++)A.filters[a]&&(m=a);let T=function(a,h,u){for(let g=0;g<a.length;g++){let b=""+A.options.data[u][h],w=""+A.records[u][h].element.innerHTML;if(a[g]==b||a[g]==w)return!0}return!1},l=A.filters[m];A.results=[];for(let a=0;a<A.options.data.length;a++)T(l,m,a)&&A.results.push(a);A.results.length||(A.results=null),c.hG.call(A)},o=function(){let m=this;if(m.options.filters)for(let A=0;A<m.filter.children.length;A++)m.filter.children[A].innerHTML="&nbsp;",m.filters[A]=null;m.results=null,c.hG.call(m)}},160:function(n,f,r){r.d(f,{e:function(){return E}});var c=r(530);let E=function(_){let v=this;if(_&&(v.options.footers=_),v.options.footers){v.tfoot||(v.tfoot=document.createElement("tfoot"),v.table.appendChild(v.tfoot));for(let o=0;o<v.options.footers.length;o++){let m;if(v.tfoot.children[o])m=v.tfoot.children[o];else{m=document.createElement("tr");let A=document.createElement("td");m.appendChild(A),v.tfoot.appendChild(m)}for(let A=0;A<v.headers.length;A++){let T;if(v.options.footers[o][A]||(v.options.footers[o][A]=""),v.tfoot.children[o].children[A+1])T=v.tfoot.children[o].children[A+1];else{T=document.createElement("td"),m.appendChild(T);let l=v.options.columns[A].align||v.options.defaultColAlign||"center";T.style.textAlign=l}T.textContent=c.$x.call(v,+v.records.length+A,o,v.options.footers[o][A]),T.style.display=v.cols[A].colElement.style.display}}}}},296:function(n,f,r){r.d(f,{w:function(){return c}});let c=function(){let E=this,_=0;if(E.options.freezeColumns>0)for(let v=0;v<E.options.freezeColumns;v++){let o;o=E.options.columns&&E.options.columns[v]&&E.options.columns[v].width!==void 0?parseInt(E.options.columns[v].width):E.options.defaultColWidth!==void 0?parseInt(E.options.defaultColWidth):100,_+=o}return _}},978:function(n,f,r){r.r(f),r.d(f,{createFromTable:function(){return l},getCaretIndex:function(){return E},getCellNameFromCoords:function(){return o},getColumnName:function(){return v},getCoordsFromCellName:function(){return m},getCoordsFromRange:function(){return A},invert:function(){return _},parseCSV:function(){return T}});var c=r(689);let E=function(a){let h;h=this.config.root?this.config.root:window;let u=0,g=h.getSelection();if(g&&g.rangeCount!==0){let b=g.getRangeAt(0),w=b.cloneRange();w.selectNodeContents(a),w.setEnd(b.endContainer,b.endOffset),u=w.toString().length}return u},_=function(a){let h=[],u=Object.keys(a);for(let g=0;g<u.length;g++)h[a[u[g]]]=u[g];return h},v=function(a){let h,u=a+1,g="";for(;u>0;)h=(u-1)%26,g=String.fromCharCode(65+h).toString()+g,u=parseInt((u-h)/26);return g},o=function(a,h){return v(parseInt(a))+(parseInt(h)+1)},m=function(a){let h=/^[a-zA-Z]+/.exec(a);if(h){let u=0;for(let b=0;b<h[0].length;b++)u+=parseInt(h[0].charCodeAt(b)-64)*Math.pow(26,h[0].length-1-b);u--,u<0&&(u=0);let g=parseInt(/[0-9]+$/.exec(a))||null;return g>0&&g--,[u,g]}},A=function(a){let[h,u]=a.split(":");return[...m(h),...m(u)]},T=function(a,h){h=h||",",a=a.replace(/\r?\n$|\r$|\n$/g,"");let u=[],g=!1,b=0,w=0,j=0;for(let L=0;L<a.length;L++){let I=a[L],k=a[L+1];u[w]=u[w]||[],u[w][j]=u[w][j]||"",I=='"'&&g&&k=='"'?(u[w][j]+=I,++L):I!='"'?I!=h||g?I!="\r"||k!=`
`||g?I==`
`&&!g||I=="\r"&&!g?(++w,b=Math.max(b,j),j=0):u[w][j]+=I:(++w,b=Math.max(b,j),j=0,++L):++j:g=!g}return u.forEach(((L,I)=>{for(let k=L.length;k<=b;k++)L.push("")})),u},l=function(a,h){if(a.tagName=="TABLE"){h||(h={}),h.columns=[],h.data=[];let u=a.querySelectorAll("colgroup > col");if(u.length)for(let P=0;P<u.length;P++){let oe=u[P].style.width;oe||(oe=u[P].getAttribute("width")),oe&&(h.columns[P]||(h.columns[P]={}),h.columns[P].width=oe)}let g=function(P,oe){let fe=P.getBoundingClientRect(),te=fe.width>50?fe.width:50;h.columns[oe]||(h.columns[oe]={}),P.getAttribute("data-celltype")?h.columns[oe].type=P.getAttribute("data-celltype"):h.columns[oe].type="text",h.columns[oe].width=te+"px",h.columns[oe].title=P.innerHTML,P.style.textAlign&&(h.columns[oe].align=P.style.textAlign),(fe=P.getAttribute("name"))&&(h.columns[oe].name=fe),(fe=P.getAttribute("id"))&&(h.columns[oe].id=fe),(fe=P.getAttribute("data-mask"))&&(h.columns[oe].mask=fe)},b=[],w=a.querySelectorAll(":scope > thead > tr");if(w.length){for(let P=0;P<w.length-1;P++){let oe=[];for(let fe=0;fe<w[P].children.length;fe++){let te={title:w[P].children[fe].textContent,colspan:w[P].children[fe].getAttribute("colspan")||1};oe.push(te)}b.push(oe)}w=w[w.length-1].children;for(let P=0;P<w.length;P++)g(w[P],P)}let j=0,L={},I={},k={},O={},W=a.querySelectorAll(":scope > tr, :scope > tbody > tr");for(let P=0;P<W.length;P++)if(h.data[j]=[],h.parseTableFirstRowAsHeader!=1||w.length||P!=0){for(let oe=0;oe<W[P].children.length;oe++){let fe=W[P].children[oe].getAttribute("data-formula");fe?fe.substr(0,1)!="="&&(fe="="+fe):fe=W[P].children[oe].innerHTML,h.data[j].push(fe);let te=(0,c.t3)([oe,P]),pe=W[P].children[oe].getAttribute("class");pe&&(O[te]=pe);let ie=parseInt(W[P].children[oe].getAttribute("colspan"))||0,ee=parseInt(W[P].children[oe].getAttribute("rowspan"))||0;(ie||ee)&&(L[te]=[ie||1,ee||1]),W[P].children[oe].style&&W[P].children[oe].style.display=="none"&&(W[P].children[oe].style.display="");let q=W[P].children[oe].getAttribute("style");q&&(k[te]=q),W[P].children[oe].classList.contains("styleBold")&&(k[te]?k[te]+="; font-weight:bold;":k[te]="font-weight:bold;")}W[P].style&&W[P].style.height&&(I[P]={height:W[P].style.height}),j++}else for(let oe=0;oe<W[P].children.length;oe++)g(W[P].children[oe],oe);if(Object.keys(b).length>0&&(h.nestedHeaders=b),Object.keys(k).length>0&&(h.style=k),Object.keys(L).length>0&&(h.mergeCells=L),Object.keys(I).length>0&&(h.rows=I),Object.keys(O).length>0&&(h.classes=O),W=a.querySelectorAll("tfoot tr"),W.length){let P=[];for(let oe=0;oe<W.length;oe++){let fe=[];for(let te=0;te<W[oe].children.length;te++)fe.push(W[oe].children[te].textContent);P.push(fe)}Object.keys(P).length>0&&(h.footers=P)}if(h.parseTableAutoCellType==1){let P=[];for(let oe=0;oe<h.columns.length;oe++){let fe=!0,te=!0;P[oe]=[];for(let ie=0;ie<h.data.length;ie++){let ee=h.data[ie][oe];P[oe][ee]||(P[oe][ee]=0),P[oe][ee]++,ee.length>25&&(fe=!1),ee.length==10&&ee.substr(4,1)=="-"&&ee.substr(7,1)=="-"||(te=!1)}let pe=Object.keys(P[oe]).length;te?h.columns[oe].type="calendar":fe==1&&pe>1&&pe<=parseInt(.1*h.data.length)&&(h.columns[oe].type="dropdown",h.columns[oe].source=Object.keys(P[oe]))}}return h}console.log("Element is not a table")}},911:function(n,f,r){r.d(f,{Dh:function(){return A},ZS:function(){return h},tN:function(){return a}});var c=r(805),E=r(689),_=r(530),v=r(910),o=r(94),m=r(657);let A=function(u){let g=this;if(g.ignoreHistory!=1){let b=++g.historyIndex;g.history=g.history=g.history.slice(0,b+1),g.history[b]=u}},T=function(u,g){let b=this,w=g.insertBefore?+g.rowNumber:g.rowNumber+1;if(b.options.search==1&&b.results&&b.results.length!=b.rows.length&&b.resetSearch(),u==1){let j=g.numOfRows;for(let L=w;L<j+w;L++)b.rows[L].element.parentNode.removeChild(b.rows[L].element);b.records.splice(w,j),b.options.data.splice(w,j),b.rows.splice(w,j),m.at.call(b,1,w,j+w-1)}else{let j=g.rowRecords.map((k=>[...k]));b.records=(0,E.Hh)(b.records,w,j);let L=g.rowData.map((k=>[...k]));b.options.data=(0,E.Hh)(b.options.data,w,L),b.rows=(0,E.Hh)(b.rows,w,g.rowNode);let I=0;for(let k=w;k<g.numOfRows+w;k++)b.tbody.insertBefore(g.rowNode[I].element,b.tbody.children[k]),I++}for(let j=w;j<b.rows.length;j++)b.rows[j].y=j;for(let j=w;j<b.records.length;j++)for(let L=0;L<b.records[j].length;L++)b.records[j][L].y=j;b.options.pagination>0&&b.page(b.pageNumber),_.o8.call(b)},l=function(u,g){let b=this,w=g.insertBefore?g.columnNumber:g.columnNumber+1;if(u==1){let j=g.numOfColumns;b.options.columns.splice(w,j);for(let L=w;L<j+w;L++)b.headers[L].parentNode.removeChild(b.headers[L]),b.cols[L].colElement.parentNode.removeChild(b.cols[L].colElement);b.headers.splice(w,j),b.cols.splice(w,j);for(let L=0;L<g.data.length;L++){for(let I=w;I<j+w;I++)b.records[L][I].element.parentNode.removeChild(b.records[L][I].element);b.records[L].splice(w,j),b.options.data[L].splice(w,j)}if(b.options.footers)for(let L=0;L<b.options.footers.length;L++)b.options.footers[L].splice(w,j)}else{b.options.columns=(0,E.Hh)(b.options.columns,w,g.columns),b.headers=(0,E.Hh)(b.headers,w,g.headers),b.cols=(0,E.Hh)(b.cols,w,g.cols);let j=0;for(let L=w;L<g.numOfColumns+w;L++)b.headerContainer.insertBefore(g.headers[j],b.headerContainer.children[L+1]),b.colgroupContainer.insertBefore(g.cols[j].colElement,b.colgroupContainer.children[L+1]),j++;for(let L=0;L<g.data.length;L++){b.options.data[L]=(0,E.Hh)(b.options.data[L],w,g.data[L]),b.records[L]=(0,E.Hh)(b.records[L],w,g.records[L]);let I=0;for(let k=w;k<g.numOfColumns+w;k++)b.rows[L].element.insertBefore(g.records[L][I].element,b.rows[L].element.children[k+1]),I++}if(b.options.footers)for(let L=0;L<b.options.footers.length;L++)b.options.footers[L]=(0,E.Hh)(b.options.footers[L],w,g.footers[L])}for(let j=w;j<b.cols.length;j++)b.cols[j].x=j;for(let j=0;j<b.records.length;j++)for(let L=w;L<b.records[j].length;L++)b.records[j][L].x=L;if(b.options.nestedHeaders&&b.options.nestedHeaders.length>0&&b.options.nestedHeaders[0]&&b.options.nestedHeaders[0][0])for(let j=0;j<b.options.nestedHeaders.length;j++){let L;L=u==1?parseInt(b.options.nestedHeaders[j][b.options.nestedHeaders[j].length-1].colspan)-g.numOfColumns:parseInt(b.options.nestedHeaders[j][b.options.nestedHeaders[j].length-1].colspan)+g.numOfColumns,b.options.nestedHeaders[j][b.options.nestedHeaders[j].length-1].colspan=L,b.thead.children[j].children[b.thead.children[j].children.length-1].setAttribute("colspan",L)}_.o8.call(b)},a=function(){let u=this,g=!!u.parent.ignoreEvents,b=!!u.ignoreHistory;u.parent.ignoreEvents=!0,u.ignoreHistory=!0;let w=[],j;if(u.historyIndex>=0){if(j=u.history[u.historyIndex--],j.action=="insertRow")T.call(u,1,j);else if(j.action=="deleteRow")T.call(u,0,j);else if(j.action=="insertColumn")l.call(u,1,j);else if(j.action=="deleteColumn")l.call(u,0,j);else if(j.action=="moveRow")u.moveRow(j.newValue,j.oldValue);else if(j.action=="moveColumn")u.moveColumn(j.newValue,j.oldValue);else if(j.action=="setMerge")u.removeMerge(j.column,j.data);else if(j.action=="setStyle")u.setStyle(j.oldValue,null,null,1);else if(j.action=="setWidth")u.setWidth(j.column,j.oldValue);else if(j.action=="setHeight")u.setHeight(j.row,j.oldValue);else if(j.action=="setHeader")u.setHeader(j.column,j.oldValue);else if(j.action=="setComments")u.setComments(j.oldValue);else if(j.action=="orderBy"){let L=[];for(let I=0;I<j.rows.length;I++)L[j.rows[I]]=I;o.Th.call(u,j.column,j.order?0:1),o.iY.call(u,L)}else if(j.action=="setValue"){for(let L=0;L<j.records.length;L++)w.push({x:j.records[L].x,y:j.records[L].y,value:j.records[L].oldValue}),j.oldStyle&&u.resetStyle(j.oldStyle);u.setValue(w),j.selection&&u.updateSelectionFromCoords(j.selection[0],j.selection[1],j.selection[2],j.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=b,c.A.call(u,"onundo",u,j)},h=function(){let u=this,g=!!u.parent.ignoreEvents,b=!!u.ignoreHistory,w;if(u.parent.ignoreEvents=!0,u.ignoreHistory=!0,u.historyIndex<u.history.length-1){if(w=u.history[++u.historyIndex],w.action=="insertRow")T.call(u,0,w);else if(w.action=="deleteRow")T.call(u,1,w);else if(w.action=="insertColumn")l.call(u,0,w);else if(w.action=="deleteColumn")l.call(u,1,w);else if(w.action=="moveRow")u.moveRow(w.oldValue,w.newValue);else if(w.action=="moveColumn")u.moveColumn(w.oldValue,w.newValue);else if(w.action=="setMerge")v.FU.call(u,w.column,w.colspan,w.rowspan,1);else if(w.action=="setStyle")u.setStyle(w.newValue,null,null,1);else if(w.action=="setWidth")u.setWidth(w.column,w.newValue);else if(w.action=="setHeight")u.setHeight(w.row,w.newValue);else if(w.action=="setHeader")u.setHeader(w.column,w.newValue);else if(w.action=="setComments")u.setComments(w.newValue);else if(w.action=="orderBy")o.Th.call(u,w.column,w.order),o.iY.call(u,w.rows);else if(w.action=="setValue"){u.setValue(w.records);for(let j=0;j<w.records.length;j++)w.oldStyle&&u.resetStyle(w.newStyle);w.selection&&u.updateSelectionFromCoords(w.selection[0],w.selection[1],w.selection[2],w.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=b,c.A.call(u,"onredo",u,w)}},530:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{$O:function(){return getWorksheetActive},$x:function(){return parseValue},C6:function(){return showIndex},Em:function(){return executeFormula},P9:function(){return createCell},Rs:function(){return updateScroll},TI:function(){return hideIndex},Xr:function(){return getCellFromCoords},Y5:function(){return fullscreen},am:function(){return updateTable},dw:function(){return isFormula},eN:function(){return getWorksheetInstance},hG:function(){return updateResult},ju:function(){return createNestedHeader},k9:function(){return updateCell},o8:function(){return updateTableReferences},p9:function(){return getLabel},rS:function(){return getMask},tT:function(){return getCell},xF:function(){return updateFormulaChain},yB:function(){return updateFormula}});var _dispatch_js__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__(805),_selection_js__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__(657),_helpers_js__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__(978),_meta_js__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__(654),_freeze_js__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__(296),_pagination_js__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__(167),_footer_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__(160),_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__(689);let updateTable=function(){let n=this;if(n.options.minSpareRows>0){let f=0;for(let r=n.rows.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.headers.length;E++)n.options.data[r][E]&&(c=!0);if(c)break;f++}n.options.minSpareRows-f>0&&n.insertRow(n.options.minSpareRows-f)}if(n.options.minSpareCols>0){let f=0;for(let r=n.headers.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.rows.length;E++)n.options.data[E][r]&&(c=!0);if(c)break;f++}n.options.minSpareCols-f>0&&n.insertColumn(n.options.minSpareCols-f)}n.options.footers&&_footer_js__WEBPACK_IMPORTED_MODULE_0__.e.call(n),setTimeout((function(){_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n)}),0)},parseNumber=function(n,f){let r=f&&this.options.columns[f].decimal?this.options.columns[f].decimal:".",c=""+n;return c=c.split(r),c[0]=c[0].match(/[+-]?[0-9]/g),c[0]&&(c[0]=c[0].join("")),c[1]&&(c[1]=c[1].match(/[0-9]*/g).join("")),c[0]&&Number.isInteger(Number(c[0]))?c[1]?+(c[0]+"."+c[1]):+(c[0]+".00"):null},executeFormula=function(expression,x,y){let obj=this,formulaResults=[],formulaLoopProtection=[],execute=function(expression,x,y){let parentId=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([x,y]);if(formulaLoopProtection[parentId])return console.error("Reference loop detected"),"#ERROR";formulaLoopProtection[parentId]=!0;let tokensUpdate=function(n){for(let f=0;f<n.length;f++){let r=[],c=n[f].split(":"),E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[0],!0),_=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[1],!0),v,o,m,A;E[0]<=_[0]?(v=E[0],o=_[0]):(v=_[0],o=E[0]),E[1]<=_[1]?(m=E[1],A=_[1]):(m=_[1],A=E[1]);for(let T=m;T<=A;T++)for(let l=v;l<=o;l++)r.push((0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([l,T]));expression=expression.replace(n[f],r.join(","))}};expression=expression.replace(/\$?([A-Z]+)\$?([0-9]+)/g,"$1$2");let tokens=expression.match(/([A-Z]+[0-9]+)\:([A-Z]+[0-9]+)/g);if(tokens&&tokens.length&&tokensUpdate(tokens),tokens=expression.match(/([A-Z]+[0-9]+)/g),tokens&&tokens.indexOf(parentId)>-1)return console.error("Self Reference detected"),"#ERROR";{let formulaExpressions={};if(tokens){for(let i=0;i<tokens.length;i++)if(obj.formula[tokens[i]]||(obj.formula[tokens[i]]=[]),obj.formula[tokens[i]].indexOf(parentId)<0&&obj.formula[tokens[i]].push(parentId),eval("typeof("+tokens[i]+') == "undefined"')){let n=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(tokens[i],1),f;if(f=obj.options.data[n[1]]!==void 0&&obj.options.data[n[1]][n[0]]!==void 0?obj.options.data[n[1]][n[0]]:"",(""+f).substr(0,1)=="="&&(formulaResults[tokens[i]]!==void 0?f=formulaResults[tokens[i]]:(f=execute(f,n[0],n[1]),formulaResults[tokens[i]]=f)),(""+f).trim()=="")formulaExpressions[tokens[i]]=null;else if(f==Number(f)&&obj.parent.config.autoCasting!=0)formulaExpressions[tokens[i]]=Number(f);else{let r=parseNumber.call(obj,f,n[0]);obj.parent.config.autoCasting!=0&&r?formulaExpressions[tokens[i]]=r:formulaExpressions[tokens[i]]='"'+f+'"'}}}let ret=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(obj,"onbeforeformula",obj,expression,x,y);if(ret===!1)return expression;let res;ret&&(expression=ret);try{res=formula(expression.substr(1),formulaExpressions,x,y,obj),typeof res=="function"&&(res="#ERROR")}catch(n){res="#ERROR",obj.parent.config.debugFormulas===!0&&console.log(expression.substr(1),formulaExpressions,n)}return res}};return execute(expression,x,y)},parseValue=function(n,f,r,c){let E=this;(""+r).substr(0,1)=="="&&E.parent.config.parseFormulas!=0&&(r=executeFormula.call(E,r,n,f));let _=E.options.columns&&E.options.columns[n];if(_&&!isFormula(r)){let v=null;if(v=getMask(_)){r&&r==Number(r)&&(r=Number(r));let o=jSuites.mask.render(r,v,!0);if(c&&v.mask){let m=v.mask.split(";");m[1]&&(m[1].match(new RegExp("\\[Red\\]","gi"))&&(r<0?c.classList.add("red"):c.classList.remove("red")),m[1].match(new RegExp("\\(","gi"))&&r<0&&(o="("+o+")"))}o&&(r=o)}}return r},getDropDownValue=function(n,f){let r=this,c=[];if(r.options.columns&&r.options.columns[n]&&r.options.columns[n].source){let E=[],_=r.options.columns[n].source;for(let o=0;o<_.length;o++)typeof _[o]=="object"?E[_[o].id]=_[o].name:E[_[o]]=_[o];let v=Array.isArray(f)?f:(""+f).split(";");for(let o=0;o<v.length;o++)typeof v[o]=="object"?c.push(E[v[o].id]):E[v[o]]&&c.push(E[v[o]])}else console.error("Invalid column");return c.length>0?c.join("; "):""},validDate=function(n){return(n=""+n).substr(4,1)=="-"&&n.substr(7,1)=="-"||(n=n.split("-"))[0].length==4&&n[0]==Number(n[0])&&n[1].length==2&&n[1]==Number(n[1])},stripScript=function(n){let f=new Option;f.innerHTML=n;let r=null;for(n=f.getElementsByTagName("script");r=n[0];)r.parentNode.removeChild(r);return f.innerHTML},createCell=function(n,f,r){let c=this,E=document.createElement("td");if(E.setAttribute("data-x",n),E.setAttribute("data-y",f),c.headers[n].style.display==="none"&&(E.style.display="none"),(""+r).substr(0,1)=="="&&c.options.secureFormulas==1){let v=secureFormula(r);v!=r&&(r=v)}if(c.options.columns&&c.options.columns[n]&&typeof c.options.columns[n].type=="object")c.parent.config.parseHTML===!0?E.innerHTML=r:E.textContent=r,typeof c.options.columns[n].type.createCell=="function"&&c.options.columns[n].type.createCell(E,r,parseInt(n),parseInt(f),c,c.options.columns[n]);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="hidden")E.style.display="none",E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&(c.options.columns[n].type=="checkbox"||c.options.columns[n].type=="radio")){let v=document.createElement("input");v.type=c.options.columns[n].type,v.name="c"+n,v.checked=r==1||r==1||r=="true",v.onclick=function(){c.setValue(E,this.checked)},c.options.columns[n].readOnly!=1&&c.options.editable!=0||v.setAttribute("disabled","disabled"),E.appendChild(v),c.options.data[f][n]=v.checked}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="calendar"){let v=null;if(!validDate(r)){let o=jSuites.calendar.extractDateFromString(r,c.options.columns[n].options&&c.options.columns[n].options.format||"YYYY-MM-DD");o&&(v=o)}E.textContent=jSuites.calendar.getDateString(v||r,c.options.columns[n].options&&c.options.columns[n].options.format)}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="dropdown")E.classList.add("jss_dropdown"),E.textContent=getDropDownValue.call(c,n,r);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="color")if(c.options.columns[n].render=="square"){let v=document.createElement("div");v.className="color",v.style.backgroundColor=r,E.appendChild(v)}else E.style.color=r,E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="image"){if(r&&r.substr(0,10)=="data:image"){let v=document.createElement("img");v.src=r,E.appendChild(v)}}else c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="html"||c.parent.config.parseHTML===!0?E.innerHTML=stripScript(parseValue.call(this,n,f,r,E)):E.textContent=parseValue.call(this,n,f,r,E);c.options.columns&&c.options.columns[n]&&c.options.columns[n].readOnly==1&&(E.className="readonly");let _=c.options.columns&&c.options.columns[n]&&c.options.columns[n].align||c.options.defaultColAlign||"center";return E.style.textAlign=_,c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==1||E.innerHTML.length>200)||(E.style.whiteSpace="pre-wrap"),n>0&&this.options.textOverflow==1&&(r||E.innerHTML?c.records[f][n-1].element.style.overflow="hidden":n==c.options.columns.length-1&&(E.style.overflow="hidden")),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(c,"oncreatecell",c,E,n,f,r),E},updateCell=function(n,f,r,c){let E=this,_;if(E.records[f][n].element.classList.contains("readonly")!=1||c){if((""+r).substr(0,1)=="="&&E.options.secureFormulas==1){let m=secureFormula(r);m!=r&&(r=m)}let v=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onbeforechange",E,E.records[f][n].element,n,f,r);if(v!=null&&(r=v),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"&&typeof E.options.columns[n].type.updateCell=="function"){let m=E.options.columns[n].type.updateCell(E.records[f][n].element,r,parseInt(n),parseInt(f),E,E.options.columns[n]);m!==void 0&&(r=m)}_={x:n,y:f,col:n,row:f,value:r,oldValue:E.options.data[f][n]};let o=E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"?E.options.columns[n].type:null;if(o)E.options.data[f][n]=r,typeof o.setValue=="function"&&o.setValue(E.records[f][n].element,r);else if(E.options.columns&&E.options.columns[n]&&(E.options.columns[n].type=="checkbox"||E.options.columns[n].type=="radio")){if(E.options.columns[n].type=="radio")for(let m=0;m<E.options.data.length;m++)E.options.data[m][n]=!1;E.records[f][n].element.children[0].checked=r==1||r==1||r=="true"||r=="TRUE",E.options.data[f][n]=E.records[f][n].element.children[0].checked}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="dropdown")E.options.data[f][n]=r,E.records[f][n].element.textContent=getDropDownValue.call(E,n,r);else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="calendar"){let m=null;if(!validDate(r)){let A=jSuites.calendar.extractDateFromString(r,E.options.columns[n].options&&E.options.columns[n].options.format||"YYYY-MM-DD");A&&(m=A)}E.options.data[f][n]=r,E.records[f][n].element.textContent=jSuites.calendar.getDateString(m||r,E.options.columns[n].options&&E.options.columns[n].options.format)}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="color")if(E.options.data[f][n]=r,E.options.columns[n].render=="square"){let m=document.createElement("div");m.className="color",m.style.backgroundColor=r,E.records[f][n].element.textContent="",E.records[f][n].element.appendChild(m)}else E.records[f][n].element.style.color=r,E.records[f][n].element.textContent=r;else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="image"){if(r=""+r,E.options.data[f][n]=r,E.records[f][n].element.innerHTML="",r&&r.substr(0,10)=="data:image"){let m=document.createElement("img");m.src=r,E.records[f][n].element.appendChild(m)}}else E.options.data[f][n]=r,E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="html"?E.records[f][n].element.innerHTML=stripScript(parseValue.call(E,n,f,r)):E.parent.config.parseHTML===!0?E.records[f][n].element.innerHTML=stripScript(parseValue.call(E,n,f,r,E.records[f][n].element)):E.records[f][n].element.textContent=parseValue.call(E,n,f,r,E.records[f][n].element),E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==0||!(E.options.wordWrap==1||E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==1||E.records[f][n].element.innerHTML.length>200)?E.records[f][n].element.style.whiteSpace="":E.records[f][n].element.style.whiteSpace="pre-wrap";n>0&&(E.records[f][n-1].element.style.overflow=r?"hidden":""),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].render=="function"&&E.options.columns[n].render(E.records[f]&&E.records[f][n]?E.records[f][n].element:null,r,parseInt(n),parseInt(f),E,E.options.columns[n]),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onchange",E,E.records[f]&&E.records[f][n]?E.records[f][n].element:null,n,f,r,_.oldValue)}else _={x:n,y:f,col:n,row:f};return _},isFormula=function(n){let f=(""+n)[0];return f=="="||f=="#"},getMask=function(n){if(n.format||n.mask||n.locale){let f={};return n.mask?f.mask=n.mask:n.format?f.mask=n.format:(f.locale=n.locale,f.options=n.options),n.decimal&&(f.options||(f.options={}),f.options={decimal:n.decimal}),f}return null},secureFormula=function(n){let f="",r=0;for(let c=0;c<n.length;c++)n[c]=='"'&&(r=r==0?1:0),f+=r==1?n[c]:n[c].toUpperCase();return f},chainLoopProtection=[],updateFormulaChain=function(n,f,r){let c=this,E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([n,f]);if(c.formula[E]&&c.formula[E].length>0)if(chainLoopProtection[E])c.records[f][n].element.innerHTML="#ERROR",c.formula[E]="";else{chainLoopProtection[E]=!0;for(let _=0;_<c.formula[E].length;_++){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c.formula[E][_],!0),o=""+c.options.data[v[1]][v[0]];o.substr(0,1)=="="?r.push(updateCell.call(c,v[0],v[1],o,!0)):Object.keys(c.formula)[_]=null,updateFormulaChain.call(c,v[0],v[1],r)}}chainLoopProtection=[]},updateFormula=function(n,f){let r=/[A-Z]/,c=/[0-9]/,E="",_=null,v=null,o="";for(let m=0;m<n.length;m++)r.exec(n[m])?(_=1,v=0,o+=n[m]):c.exec(n[m])?(v=_?1:0,o+=n[m]):(_&&v&&(o=f[o]?f[o]:o),E+=o,E+=n[m],_=0,v=0,o="");return o&&(_&&v&&(o=f[o]?f[o]:o),E+=o),E},updateFormulas=function(n){let f=this;for(let E=0;E<f.options.data.length;E++)for(let _=0;_<f.options.data[0].length;_++){let v=""+f.options.data[E][_];if(v.substr(0,1)=="="){let o=updateFormula(v,n);o!=v&&(f.options.data[E][_]=o)}}let r=[],c=Object.keys(f.formula);for(let E=0;E<c.length;E++){let _=c[E],v=f.formula[_];n[_]&&(_=n[_]),r[_]=[];for(let o=0;o<v.length;o++){let m=v[o];n[m]&&(m=n[m]),r[_].push(m)}}f.formula=r},updateTableReferences=function(){let n=this;if(n.skipUpdateTableReferences)return;for(let _=0;_<n.headers.length;_++)n.headers[_].getAttribute("data-x")!=_&&(n.headers[_].setAttribute("data-x",_),n.headers[_].getAttribute("title")||(n.headers[_].innerHTML=(0,_helpers_js__WEBPACK_IMPORTED_MODULE_4__.getColumnName)(_)));for(let _=0;_<n.rows.length;_++)n.rows[_]&&n.rows[_].element.getAttribute("data-y")!=_&&(n.rows[_].element.setAttribute("data-y",_),n.rows[_].element.children[0].setAttribute("data-y",_),n.rows[_].element.children[0].innerHTML=_+1);let f=[],r=[],c=function(_,v,o,m){if(_!=o&&n.records[m][o].element.setAttribute("data-x",o),v!=m&&n.records[m][o].element.setAttribute("data-y",m),_!=o||v!=m){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([_,v]),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,m]);f[A]=T}};for(let _=0;_<n.records.length;_++)for(let v=0;v<n.records[0].length;v++)if(n.records[_][v]){let o=n.records[_][v].element.getAttribute("data-x"),m=n.records[_][v].element.getAttribute("data-y");if(n.records[_][v].element.getAttribute("data-merged")){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,m]),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([v,_]);if(r[A]==null)if(A==T)r[A]=!1;else{let l=parseInt(v-o),a=parseInt(_-m);r[A]=[T,l,a]}}else c(o,m,v,_)}let E=Object.keys(r);if(E.length){for(let _=0;_<E.length;_++)if(r[E[_]]){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(E[_],!0),o=v[0],m=v[1];c(o,m,o+r[E[_]][1],m+r[E[_]][2]);let A=E[_],T=r[E[_]][0];for(let l=0;l<n.options.mergeCells[A][2].length;l++)o=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-x")),m=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-y")),n.options.mergeCells[A][2][l].setAttribute("data-x",o+r[E[_]][1]),n.options.mergeCells[A][2][l].setAttribute("data-y",m+r[E[_]][2]);n.options.mergeCells[T]=n.options.mergeCells[A],delete n.options.mergeCells[A]}}updateFormulas.call(n,f),_meta_js__WEBPACK_IMPORTED_MODULE_5__.hs.call(n,f),_selection_js__WEBPACK_IMPORTED_MODULE_1__.G9.call(n),updateTable.call(n)},updateScroll=function(n){let f=this,r=f.content.getBoundingClientRect(),c=r.left,E=r.top,_=r.width,v=r.height,o=f.records[f.selectedCell[3]][f.selectedCell[2]].element.getBoundingClientRect(),m=o.left,A=o.top,T=o.width,l=o.height,a,h;n==0||n==1?(a=m-c+f.content.scrollLeft,h=A-E+f.content.scrollTop-2):(a=m-c+f.content.scrollLeft+T,h=A-E+f.content.scrollTop+l),h>f.content.scrollTop+30&&h<f.content.scrollTop+v||(h<f.content.scrollTop+30?f.content.scrollTop=h-l:f.content.scrollTop=h-(v-2));let u=_freeze_js__WEBPACK_IMPORTED_MODULE_6__.w.call(f);a>f.content.scrollLeft+u&&a<f.content.scrollLeft+_||(a<f.content.scrollLeft+30?(f.content.scrollLeft=a,f.content.scrollLeft<50&&(f.content.scrollLeft=0)):a<f.content.scrollLeft+u?f.content.scrollLeft=a-u-1:f.content.scrollLeft=a-(_-20))},updateResult=function(){let n=this,f=0,r=0;for(f=n.options.lazyLoading==1?100:n.options.pagination>0?n.options.pagination:n.results?n.results.length:n.rows.length;n.tbody.firstChild;)n.tbody.removeChild(n.tbody.firstChild);for(let c=0;c<n.rows.length;c++)!n.results||n.results.indexOf(c)>-1?(r<f&&(n.tbody.appendChild(n.rows[c].element),r++),n.rows[c].element.style.display=""):n.rows[c].element.style.display="none";return n.options.pagination>0&&_pagination_js__WEBPACK_IMPORTED_MODULE_7__.IV.call(n),_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n),f},getCell=function(n,f){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],f=r[1]}return this.records[f][n].element},getCellFromCoords=function(n,f){return this.records[f][n].element},getLabel=function(n,f){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],f=r[1]}return this.records[f][n].element.innerHTML},fullscreen=function(n){let f=this;n==null&&(n=!f.config.fullscreen),f.config.fullscreen!=n&&(f.config.fullscreen=n,n==1?f.element.classList.add("fullscreen"):f.element.classList.remove("fullscreen"))},showIndex=function(){this.table.classList.remove("jss_hidden_index")},hideIndex=function(){this.table.classList.add("jss_hidden_index")},createNestedHeader=function(n){let f=this,r=document.createElement("tr");r.classList.add("jss_nested");let c=document.createElement("td");c.classList.add("jss_selectall"),r.appendChild(c),n.element=r;let E=0;for(let _=0;_<n.length;_++){n[_].colspan||(n[_].colspan=1),n[_].title||(n[_].title=""),n[_].id||(n[_].id="");let v=n[_].colspan,o=[];for(let A=0;A<v;A++)f.options.columns[E]&&f.options.columns[E].type=="hidden"&&v++,o.push(E),E++;let m=document.createElement("td");m.setAttribute("data-column",o.join(",")),m.setAttribute("colspan",n[_].colspan),m.setAttribute("align",n[_].align||"center"),m.setAttribute("id",n[_].id),m.textContent=n[_].title,r.appendChild(m)}return r},getWorksheetActive=function(){let n=this.parent?this.parent:this;return n.element.tabs?n.element.tabs.getActive():0},getWorksheetInstance=function(n){let f=n!==void 0?n:getWorksheetActive.call(this);return this.worksheets[f]}},689:function(n,f,r){r.d(f,{Hh:function(){return E},t3:function(){return v},vu:function(){return _}});var c=r(978);let E=function(o,m,A){if(m<=o.length)return o.slice(0,m).concat(A).concat(o.slice(m));let T=o.slice(0,o.length);for(;m>T.length;)T.push(void 0);return T.concat(A)},_=function(o,m){let A=/^[a-zA-Z]+/.exec(o);if(A){let T=0;for(let a=0;a<A[0].length;a++)T+=parseInt(A[0].charCodeAt(a)-64)*Math.pow(26,A[0].length-1-a);T--,T<0&&(T=0);let l=parseInt(/[0-9]+$/.exec(o));l>0&&l--,o=m==1?[T,l]:T+"-"+l}return o},v=function(o){return Array.isArray(o)||(o=o.split("-")),(0,c.getColumnName)(parseInt(o[0]))+(parseInt(o[1])+1)}},497:function(n,f,r){r.d(f,{AG:function(){return E},G_:function(){return _},p6:function(){return v},wu:function(){return c}});let c=function(o){let m=this,A;A=m.options.search!=1&&m.options.filters!=1||!m.results?m.rows:m.results;let T=100;o!=null&&o!=-1||(o=Math.ceil(A.length/T)-1);let l=o*T,a=o*T+T;a>A.length&&(a=A.length),l=a-100,l<0&&(l=0);for(let h=l;h<a;h++)m.options.search!=1&&m.options.filters!=1||!m.results?m.tbody.appendChild(m.rows[h].element):m.tbody.appendChild(m.rows[A[h]].element),m.tbody.children.length>T&&m.tbody.removeChild(m.tbody.firstChild)},E=function(){let o=this;if(o.selectedCell){let m=parseInt(o.tbody.firstChild.getAttribute("data-y"))/100,A=parseInt(o.selectedCell[3]/100),T=parseInt(o.rows.length/100);if(m!=A&&A<=T&&!Array.prototype.indexOf.call(o.tbody.children,o.rows[o.selectedCell[3]].element))return o.loadPage(A),!0}return!1},_=function(){let o=this,m;m=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(m.length>100){let T=parseInt(o.tbody.firstChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(T=m.indexOf(T)),T>0)for(let l=0;l<30;l++)T-=1,T>-1&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.insertBefore(o.rows[T].element,o.tbody.firstChild):o.tbody.insertBefore(o.rows[m[T]].element,o.tbody.firstChild),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.lastChild),A=1))}return A},v=function(){let o=this,m;m=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(m.length>100){let T=parseInt(o.tbody.lastChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(T=m.indexOf(T)),T<o.rows.length-1)for(let l=0;l<=30;l++)T<m.length&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.appendChild(o.rows[T].element):o.tbody.appendChild(o.rows[m[T]].element),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.firstChild),A=1)),T+=1}return A}},910:function(n,f,r){r.d(f,{D0:function(){return A},FU:function(){return l},Lt:function(){return m},VP:function(){return h},Zp:function(){return a},fd:function(){return T}});var c=r(689),E=r(530),_=r(911),v=r(805),o=r(657);let m=function(u,g){let b=this,w=[];if(b.options.mergeCells){let j=Object.keys(b.options.mergeCells);for(let L=0;L<j.length;L++){let I=(0,c.vu)(j[L],!0),k=b.options.mergeCells[j[L]][0],O=I[0],W=I[0]+(k>1?k-1:0);g==null?O<=u&&W>=u&&w.push(j[L]):g?O<u&&W>=u&&w.push(j[L]):O<=u&&W>u&&w.push(j[L])}}return w},A=function(u,g){let b=this,w=[];if(b.options.mergeCells){let j=Object.keys(b.options.mergeCells);for(let L=0;L<j.length;L++){let I=(0,c.vu)(j[L],!0),k=b.options.mergeCells[j[L]][1],O=I[1],W=I[1]+(k>1?k-1:0);g==null?O<=u&&W>=u&&w.push(j[L]):g?O<u&&W>=u&&w.push(j[L]):O<=u&&W>u&&w.push(j[L])}}return w},T=function(u){let g=this,b={};if(u)b=g.options.mergeCells&&g.options.mergeCells[u]?[g.options.mergeCells[u][0],g.options.mergeCells[u][1]]:null;else if(g.options.mergeCells){g.options.mergeCells;let w=Object.keys(g.options.mergeCells);for(let j=0;j<w.length;j++)b[w[j]]=[g.options.mergeCells[w[j]][0],g.options.mergeCells[w[j]][1]]}return b},l=function(u,g,b,w){let j=this,L=!1;if(u){if(typeof u!="string")return null}else{if(!j.highlighted.length)return alert(jSuites.translate("No cells selected")),null;{let k=parseInt(j.highlighted[0].getAttribute("data-x")),O=parseInt(j.highlighted[0].getAttribute("data-y")),W=parseInt(j.highlighted[j.highlighted.length-1].getAttribute("data-x")),P=parseInt(j.highlighted[j.highlighted.length-1].getAttribute("data-y"));u=(0,c.t3)([k,O]),g=W-k+1,b=P-O+1}}let I=(0,c.vu)(u,!0);if(j.options.mergeCells&&j.options.mergeCells[u])j.records[I[1]][I[0]].element.getAttribute("data-merged")&&(L="Cell already merged");else if((!g||g<2)&&(!b||b<2))L="Invalid merged properties";else for(let k=I[1];k<I[1]+b;k++)for(let O=I[0];O<I[0]+g;O++)(0,c.t3)([O,k]),j.records[k][O].element.getAttribute("data-merged")&&(L="There is a conflict with another merged cell");if(L)alert(jSuites.translate(L));else{g>1?j.records[I[1]][I[0]].element.setAttribute("colspan",g):g=1,b>1?j.records[I[1]][I[0]].element.setAttribute("rowspan",b):b=1,j.options.mergeCells||(j.options.mergeCells={}),j.options.mergeCells[u]=[g,b,[]],j.records[I[1]][I[0]].element.setAttribute("data-merged","true"),j.records[I[1]][I[0]].element.style.overflow="hidden";let k=[];for(let O=I[1];O<I[1]+b;O++)for(let W=I[0];W<I[0]+g;W++)I[0]==W&&I[1]==O||(k.push(j.options.data[O][W]),E.k9.call(j,W,O,"",!0),j.options.mergeCells[u][2].push(j.records[O][W].element),j.records[O][W].element.style.display="none",j.records[O][W].element=j.records[I[1]][I[0]].element);o.c6.call(j,j.records[I[1]][I[0]].element),w||(_.Dh.call(j,{action:"setMerge",column:u,colspan:g,rowspan:b,data:k}),v.A.call(j,"onmerge",j,{[u]:[g,b]}))}},a=function(u,g,b){let w=this;if(w.options.mergeCells&&w.options.mergeCells[u]){let j=(0,c.vu)(u,!0);w.records[j[1]][j[0]].element.removeAttribute("colspan"),w.records[j[1]][j[0]].element.removeAttribute("rowspan"),w.records[j[1]][j[0]].element.removeAttribute("data-merged");let L=w.options.mergeCells[u],I,k,O=0;for(I=0;I<L[1];I++)for(k=0;k<L[0];k++)(I>0||k>0)&&(w.records[j[1]+I][j[0]+k].element=L[2][O],w.records[j[1]+I][j[0]+k].element.style.display="",g&&g[O]&&E.k9.call(w,j[0]+k,j[1]+I,g[O]),O++);o.c6.call(w,w.records[j[1]][j[0]].element,w.records[j[1]+I-1][j[0]+k-1].element),b||delete w.options.mergeCells[u]}},h=function(u){let g=this;if(g.options.mergeCells){g.options.mergeCells;let b=Object.keys(g.options.mergeCells);for(let w=0;w<b.length;w++)a.call(g,b[w],null,u)}}},654:function(n,f,r){r.d(f,{IQ:function(){return E},hs:function(){return _},iZ:function(){return v}});var c=r(805);let E=function(o,m){let A=this;return o?m?A.options.meta&&A.options.meta[o]&&A.options.meta[o][m]?A.options.meta[o][m]:null:A.options.meta&&A.options.meta[o]?A.options.meta[o]:null:A.options.meta},_=function(o){let m=this;if(m.options.meta){let A={},T=Object.keys(m.options.meta);for(let l=0;l<T.length;l++)o[T[l]]?A[o[T[l]]]=m.options.meta[T[l]]:A[T[l]]=m.options.meta[T[l]];m.options.meta=A}},v=function(o,m,A){let T=this;if(T.options.meta||(T.options.meta={}),m&&A)T.options.meta[o]||(T.options.meta[o]={}),T.options.meta[o][m]=A,c.A.call(T,"onchangemeta",T,{[o]:{[m]:A}});else{let l=Object.keys(o);for(let a=0;a<l.length;a++){T.options.meta[l[a]]||(T.options.meta[l[a]]={});let h=Object.keys(o[l[a]]);for(let u=0;u<h.length;u++)T.options.meta[l[a]][h[u]]=o[l[a]][h[u]]}c.A.call(T,"onchangemeta",T,o)}}},94:function(n,f,r){r.d(f,{My:function(){return T},Th:function(){return m},iY:function(){return A}});var c=r(911),E=r(805),_=r(530),v=r(497),o=r(829);let m=function(l,a){let h=this;for(let u=0;u<h.headers.length;u++)h.headers[u].classList.remove("arrow-up"),h.headers[u].classList.remove("arrow-down");a?h.headers[l].classList.add("arrow-up"):h.headers[l].classList.add("arrow-down")},A=function(l){let a=this,h=[];for(let u=0;u<l.length;u++)h[u]=a.options.data[l[u]];a.options.data=h,h=[];for(let u=0;u<l.length;u++){h[u]=a.records[l[u]];for(let g=0;g<h[u].length;g++)h[u][g].y=u}a.records=h,h=[];for(let u=0;u<l.length;u++)h[u]=a.rows[l[u]],h[u].y=u;if(a.rows=h,_.o8.call(a),a.results&&a.results.length)a.searchInput.value?a.search(a.searchInput.value):o.F8.call(a);else if(a.results=null,a.pageNumber=0,a.options.pagination>0)a.page(0);else if(a.options.lazyLoading==1)v.wu.call(a,0);else for(let u=0;u<a.rows.length;u++)a.tbody.appendChild(a.rows[u].element)},T=function(l,a){let h=this;if(l>=0){if(h.options.mergeCells&&Object.keys(h.options.mergeCells).length>0){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;h.destroyMerge()}a=a==null?h.headers[l].classList.contains("arrow-down")?1:0:a?1:0;let u=[];if(h.options.columns&&h.options.columns[l]&&(h.options.columns[l].type=="number"||h.options.columns[l].type=="numeric"||h.options.columns[l].type=="percentage"||h.options.columns[l].type=="autonumber"||h.options.columns[l].type=="color"))for(let b=0;b<h.options.data.length;b++)u[b]=[b,Number(h.options.data[b][l])];else if(h.options.columns&&h.options.columns[l]&&(h.options.columns[l].type=="calendar"||h.options.columns[l].type=="checkbox"||h.options.columns[l].type=="radio"))for(let b=0;b<h.options.data.length;b++)u[b]=[b,h.options.data[b][l]];else for(let b=0;b<h.options.data.length;b++)u[b]=[b,h.records[b][l].element.textContent.toLowerCase()];typeof h.parent.config.sorting!="function"&&(h.parent.config.sorting=function(b){return function(w,j){let L=w[1],I=j[1];return b?L===""&&I!==""?1:L!==""&&I===""||L>I?-1:L<I?1:0:L===""&&I!==""?1:L!==""&&I===""?-1:L>I?1:L<I?-1:0}}),u=u.sort(h.parent.config.sorting(a));let g=[];for(let b=0;b<u.length;b++)g[b]=u[b][0];return c.Dh.call(h,{action:"orderBy",rows:g,column:l,order:a}),m.call(h,l,a),A.call(h,g),E.A.call(h,"onsort",h,l,a,g.map((b=>b))),!0}}},167:function(n,f,r){r.d(f,{$f:function(){return m},IV:function(){return v},MY:function(){return o},ho:function(){return _}});var c=r(805),E=r(657);let _=function(A){let T=this;return T.options.search!=1&&T.options.filters!=1||!T.results||(A=T.results.indexOf(A)),Math.ceil((parseInt(A)+1)/parseInt(T.options.pagination))-1},v=function(){let A=this;if(A.pagination.children[0].innerHTML="",A.pagination.children[1].innerHTML="",A.options.pagination){let T;if(T=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,T){let l=Math.ceil(T/A.options.pagination),a,h;if(A.pageNumber<6?(a=1,h=l<10?l:10):l-A.pageNumber<5?(a=l-9,h=l,a<1&&(a=1)):(a=A.pageNumber-4,h=A.pageNumber+5),a>1){let g=document.createElement("div");g.className="jss_page",g.innerHTML="<",g.title=1,A.pagination.children[1].appendChild(g)}for(let g=a;g<=h;g++){let b=document.createElement("div");b.className="jss_page",b.innerHTML=g,A.pagination.children[1].appendChild(b),A.pageNumber==g-1&&b.classList.add("jss_page_selected")}if(h<l){let g=document.createElement("div");g.className="jss_page",g.innerHTML=">",g.title=l,A.pagination.children[1].appendChild(g)}let u=function(g){let b=Array.prototype.slice.call(arguments,1);return g.replace(/{(\d+)}/g,(function(w,j){return b[j]!==void 0?b[j]:w}))};A.pagination.children[0].innerHTML=u(jSuites.translate("Showing page {0} of {1} entries"),A.pageNumber+1,l)}else A.pagination.children[0].innerHTML=jSuites.translate("No records found")}},o=function(A){let T=this,l=T.pageNumber,a;a=T.options.search!=1&&T.options.filters!=1||!T.results?T.rows:T.results;let h=parseInt(T.options.pagination);A!=null&&A!=-1||(A=Math.ceil(a.length/h)-1),T.pageNumber=A;let u=A*h,g=A*h+h;for(g>a.length&&(g=a.length),u<0&&(u=0);T.tbody.firstChild;)T.tbody.removeChild(T.tbody.firstChild);for(let b=u;b<g;b++)T.options.search!=1&&T.options.filters!=1||!T.results?T.tbody.appendChild(T.rows[b].element):T.tbody.appendChild(T.rows[a[b]].element);T.options.pagination>0&&v.call(T),E.Aq.call(T),c.A.call(T,"onchangepage",T,A,l,T.options.pagination)},m=function(){let A=this,T;return T=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,Math.ceil(T/A.options.pagination)}},657:function(n,f,r){r.d(f,{AH:function(){return u},Aq:function(){return T},G9:function(){return b},Jg:function(){return g},Lo:function(){return P},R5:function(){return O},Ub:function(){return W},at:function(){return k},c6:function(){return a},eO:function(){return fe},ef:function(){return oe},gE:function(){return l},gG:function(){return w},kA:function(){return h},kF:function(){return L},kV:function(){return pe},sp:function(){return te},tW:function(){return I}});var c=r(805),E=r(296),_=r(978),v=r(911),o=r(530),m=r(689),A=r(392);let T=function(){let ie=this;if(ie.highlighted&&ie.highlighted.length){let ee=ie.highlighted[ie.highlighted.length-1].element,q=ee.getAttribute("data-x"),me=ie.content.getBoundingClientRect(),De=me.left,ve=me.top,Me=ee.getBoundingClientRect(),Ue=Me.left,F=Me.top,be=Me.width,Be=Me.height,$e=Ue-De+ie.content.scrollLeft+be-4,ke=F-ve+ie.content.scrollTop+Be-4;if(ie.corner.style.top=ke+"px",ie.corner.style.left=$e+"px",ie.options.freezeColumns){let Ae=E.w.call(ie);q>ie.options.freezeColumns-1&&Ue-De+be<Ae?ie.corner.style.display="none":ie.options.selectionCopy!=0&&(ie.corner.style.display="")}else ie.options.selectionCopy!=0&&(ie.corner.style.display="")}else ie.corner.style.top="-2000px",ie.corner.style.left="-2000px";(0,A.nK)(ie)},l=function(ie){let ee=this,q;if(ee.highlighted&&ee.highlighted.length){q=1;for(let me=0;me<ee.highlighted.length;me++){ee.highlighted[me].element.classList.remove("highlight"),ee.highlighted[me].element.classList.remove("highlight-left"),ee.highlighted[me].element.classList.remove("highlight-right"),ee.highlighted[me].element.classList.remove("highlight-top"),ee.highlighted[me].element.classList.remove("highlight-bottom"),ee.highlighted[me].element.classList.remove("highlight-selected");let De=parseInt(ee.highlighted[me].element.getAttribute("data-x")),ve=parseInt(ee.highlighted[me].element.getAttribute("data-y")),Me,Ue;if(ee.highlighted[me].element.getAttribute("data-merged")){let F=parseInt(ee.highlighted[me].element.getAttribute("colspan")),be=parseInt(ee.highlighted[me].element.getAttribute("rowspan"));Me=F>0?De+(F-1):De,Ue=be>0?ve+(be-1):ve}else Me=De,Ue=ve;for(let F=De;F<=Me;F++)ee.headers[F]&&ee.headers[F].classList.remove("selected");for(let F=ve;F<=Ue;F++)ee.rows[F]&&ee.rows[F].element.classList.remove("selected")}}else q=0;return ee.highlighted=[],ee.selectedCell=null,ee.corner.style.top="-2000px",ee.corner.style.left="-2000px",ie==1&&q==1&&c.A.call(ee,"onblur",ee),q},a=function(ie,ee,q){let me=ie.getAttribute("data-x"),De=ie.getAttribute("data-y"),ve,Me;ee?(ve=ee.getAttribute("data-x"),Me=ee.getAttribute("data-y")):(ve=me,Me=De),u.call(this,me,De,ve,Me,q)},h=function(){let ie=document.querySelectorAll(".jss_worksheet .copying");for(let ee=0;ee<ie.length;ee++)ie[ee].classList.remove("copying"),ie[ee].classList.remove("copying-left"),ie[ee].classList.remove("copying-right"),ie[ee].classList.remove("copying-top"),ie[ee].classList.remove("copying-bottom")},u=function(ie,ee,q,me,De){let ve=this;if(ee==null){if(ee=0,me=ve.rows.length-1,ie==null)return}else ie==null&&(ie=0,q=ve.options.data[0].length-1);q==null&&(q=ie),me==null&&(me=ee),ie>=ve.headers.length&&(ie=ve.headers.length-1),ee>=ve.rows.length&&(ee=ve.rows.length-1),q>=ve.headers.length&&(q=ve.headers.length-1),me>=ve.rows.length&&(me=ve.rows.length-1);let Me,Ue,F,be,Be=null,$e=null,ke=null,Ae=null;parseInt(ie)<parseInt(q)?(Me=parseInt(ie),Ue=parseInt(q)):(Me=parseInt(q),Ue=parseInt(ie)),parseInt(ee)<parseInt(me)?(F=parseInt(ee),be=parseInt(me)):(F=parseInt(me),be=parseInt(ee));for(let _e=Me;_e<=Ue;_e++)for(let Re=F;Re<=be;Re++)if(ve.records[Re][_e]&&ve.records[Re][_e].element.getAttribute("data-merged")){let We=parseInt(ve.records[Re][_e].element.getAttribute("data-x")),Ve=parseInt(ve.records[Re][_e].element.getAttribute("data-y")),Ze=parseInt(ve.records[Re][_e].element.getAttribute("colspan")),et=parseInt(ve.records[Re][_e].element.getAttribute("rowspan"));Ze>1&&(We<Me&&(Me=We),We+Ze>Ue&&(Ue=We+Ze-1)),et&&(Ve<F&&(F=Ve),Ve+et>be&&(be=Ve+et-1))}for(let _e=F;_e<=be;_e++)ve.rows[_e].element.style.display!="none"&&(ke==null&&(ke=_e),Ae=_e);for(let _e=Me;_e<=Ue;_e++)for(let Re=F;Re<=be;Re++)ve.options.columns&&ve.options.columns[_e]&&ve.options.columns[_e].type=="hidden"||(Be==null&&(Be=_e),$e=_e);if(Be||(Be=0),$e||($e=0),c.A.call(ve,"onbeforeselection",ve,Be,ke,$e,Ae,De)===!1)return!1;let ze=ve.resetSelection();ve.selectedCell=[ie,ee,q,me],ve.records[ee][ie]&&ve.records[ee][ie].element.classList.add("highlight-selected");for(let _e=Me;_e<=Ue;_e++)for(let Re=F;Re<=be;Re++)ve.rows[Re].element.style.display!="none"&&ve.records[Re][_e].element.style.display!="none"&&(ve.records[Re][_e].element.classList.add("highlight"),ve.highlighted.push(ve.records[Re][_e]));for(let _e=Be;_e<=$e;_e++)ve.options.columns&&ve.options.columns[_e]&&ve.options.columns[_e].type=="hidden"||!ve.cols[_e].colElement.style||ve.cols[_e].colElement.style.display=="none"||(ve.records[ke]&&ve.records[ke][_e]&&ve.records[ke][_e].element.classList.add("highlight-top"),ve.records[Ae]&&ve.records[Ae][_e]&&ve.records[Ae][_e].element.classList.add("highlight-bottom"),ve.headers[_e].classList.add("selected"));for(let _e=ke;_e<=Ae;_e++)ve.rows[_e]&&ve.rows[_e].element.style.display!="none"&&(ve.records[_e][Be].element.classList.add("highlight-left"),ve.records[_e][$e].element.classList.add("highlight-right"),ve.rows[_e].element.classList.add("selected"));ve.selectedContainer=[Be,ke,$e,Ae],ze==0&&(c.A.call(ve,"onfocus",ve),h()),c.A.call(ve,"onselection",ve,Be,ke,$e,Ae,De),T.call(ve)},g=function(ie){let ee=this;if(!ee.selectedCell)return[];let q=[];for(let me=Math.min(ee.selectedCell[0],ee.selectedCell[2]);me<=Math.max(ee.selectedCell[0],ee.selectedCell[2]);me++)ie&&ee.headers[me].style.display=="none"||q.push(me);return q},b=function(){let ie=this;ie.selectedCell&&ie.updateSelectionFromCoords(ie.selectedCell[0],ie.selectedCell[1],ie.selectedCell[2],ie.selectedCell[3])},w=function(){let ie=this;for(let ee=0;ee<ie.selection.length;ee++)ie.selection[ee].classList.remove("selection"),ie.selection[ee].classList.remove("selection-left"),ie.selection[ee].classList.remove("selection-right"),ie.selection[ee].classList.remove("selection-top"),ie.selection[ee].classList.remove("selection-bottom");ie.selection=[]},j=function(ie){return(ie=""+ie).length==1&&(ie="0"+ie),ie},L=function(ie,ee){let q=this,me=q.getData(!0,!1),De=q.selectedContainer,ve=parseInt(ie.getAttribute("data-x")),Me=parseInt(ie.getAttribute("data-y")),Ue=parseInt(ee.getAttribute("data-x")),F=parseInt(ee.getAttribute("data-y")),be=[],Be,$e,ke=!1;De[0]==ve?(Be=Me<De[1]?Me-De[1]:1,$e=0):($e=ve<De[0]?ve-De[0]:1,Be=0);let Ae=0,ze=0;for(let Re=Me;Re<=F;Re++)if(!q.rows[Re]||q.rows[Re].element.style.display!="none"){me[ze]==null&&(ze=0),Ae=0,De[0]!=ve&&($e=ve<De[0]?ve-De[0]:1);for(let We=ve;We<=Ue;We++){if(q.records[Re][We]&&!q.records[Re][We].element.classList.contains("readonly")&&q.records[Re][We].element.style.display!="none"&&ke==0){if(!q.selection.length&&q.options.data[Re][We]!=""){ke=!0;continue}(me[ze]==null||me[ze][Ae]==null)&&(Ae=0);let Ve=me[ze][Ae];if(Ve&&!me[1]&&q.parent.config.autoIncrement!=0)if(!q.options.columns||!q.options.columns[We]||q.options.columns[We].type&&q.options.columns[We].type!="text"&&q.options.columns[We].type!="number"){if(q.options.columns&&q.options.columns[We]&&q.options.columns[We].type=="calendar"){let Ze=new Date(Ve);Ze.setDate(Ze.getDate()+Be),Ve=Ze.getFullYear()+"-"+j(parseInt(Ze.getMonth()+1))+"-"+j(Ze.getDate())+" 00:00:00"}}else if((""+Ve).substr(0,1)=="="){let Ze=Ve.match(/([A-Z]+[0-9]+)/g);if(Ze){let et=[];for(let ct=0;ct<Ze.length;ct++){let at=(0,m.vu)(Ze[ct],1);at[0]+=$e,at[1]+=Be,at[1]<0&&(at[1]=0);let kt=(0,m.t3)([at[0],at[1]]);kt!=Ze[ct]&&(et[Ze[ct]]=kt)}et&&(Ve=(0,o.yB)(Ve,et))}}else Ve==Number(Ve)&&(Ve=Number(Ve)+Be);be.push(o.k9.call(q,We,Re,Ve)),o.xF.call(q,We,Re,be)}Ae++,De[0]!=ve&&$e++}ze++,Be++}v.Dh.call(q,{action:"setValue",records:be,selection:q.selectedCell}),o.am.call(q);let _e=be.map((function(Re){return{x:Re.x,y:Re.y,value:Re.value,oldValue:Re.oldValue}}));c.A.call(q,"onafterchanges",q,_e)},I=function(ie){let ee,q,me=0;if(!ie||ie.length===0)return me;for(ee=0;ee<ie.length;ee++)q=ie.charCodeAt(ee),me=(me<<5)-me+q,me|=0;return me},k=function(ie,ee,q){let me=this;if(ie==1){if(me.selectedCell&&(ee>=me.selectedCell[1]&&ee<=me.selectedCell[3]||q>=me.selectedCell[1]&&q<=me.selectedCell[3]))return void me.resetSelection()}else if(me.selectedCell&&(ee>=me.selectedCell[0]&&ee<=me.selectedCell[2]||q>=me.selectedCell[0]&&q<=me.selectedCell[2]))return void me.resetSelection()},O=function(ie){let ee=this;if(!ee.selectedCell)return[];let q=[];for(let me=Math.min(ee.selectedCell[1],ee.selectedCell[3]);me<=Math.max(ee.selectedCell[1],ee.selectedCell[3]);me++)ie&&ee.rows[me].element.style.display=="none"||q.push(me);return q},W=function(){let ie=this;ie.selectedCell||(ie.selectedCell=[]),ie.selectedCell[0]=0,ie.selectedCell[1]=0,ie.selectedCell[2]=ie.headers.length-1,ie.selectedCell[3]=ie.records.length-1,ie.updateSelectionFromCoords(ie.selectedCell[0],ie.selectedCell[1],ie.selectedCell[2],ie.selectedCell[3])},P=function(){let ie=this;return ie.selectedCell?[Math.min(ie.selectedCell[0],ie.selectedCell[2]),Math.min(ie.selectedCell[1],ie.selectedCell[3]),Math.max(ie.selectedCell[0],ie.selectedCell[2]),Math.max(ie.selectedCell[1],ie.selectedCell[3])]:null},oe=function(ie){let ee=this,q=P.call(ee);if(!q)return[];let me=[];for(let De=q[1];De<=q[3];De++)for(let ve=q[0];ve<=q[2];ve++)ie?me.push((0,_.getCellNameFromCoords)(ve,De)):me.push(ee.records[De][ve]);return me},fe=function(){let ie=this,ee=P.call(ie);if(!ee)return"";let q=(0,_.getCellNameFromCoords)(ee[0],ee[1]),me=(0,_.getCellNameFromCoords)(ee[2],ee[3]);return q===me?ie.options.worksheetName+"!"+q:ie.options.worksheetName+"!"+q+":"+me},te=function(ie,ee){let q=P.call(this);return ie>=q[0]&&ie<=q[2]&&ee>=q[1]&&ee<=q[3]},pe=function(){let ie=P.call(this);return ie?[ie]:[]}},392:function(n,f,r){r.d(f,{Ar:function(){return l},ll:function(){return T},nK:function(){return A}});var c=r(978),E=r(530);let _=function(a,h){h.options.editable!=0?a.classList.remove("jtoolbar-disabled"):a.classList.add("jtoolbar-disabled")},v=function(){let a=[],h=this,u=function(){return E.eN.call(h)};a.push({content:"undo",onclick:function(){u().undo()}}),a.push({content:"redo",onclick:function(){u().redo()}}),a.push({content:"save",onclick:function(){let b=u();b&&b.download()}}),a.push({type:"divisor"}),a.push({type:"select",width:"120px",options:["Default","Verdana","Arial","Courier New"],render:function(b){return'<span style="font-family:'+b+'">'+b+"</span>"},onchange:function(b,w,j,L,I){let k=u(),O=k.getSelected(!0);if(O){let W=I?L:"";k.setStyle(Object.fromEntries(O.map((function(P){return[P,"font-family: "+W]}))))}},updateState:function(b,w,j){_(j,u())}}),a.push({type:"select",width:"48px",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(b){return'<span style="font-size:'+b+'">'+b+"</span>"},onchange:function(b,w,j,L){let I=u(),k=I.getSelected(!0);k&&I.setStyle(Object.fromEntries(k.map((function(O){return[O,"font-size: "+L]}))))},updateState:function(b,w,j){_(j,u())}}),a.push({type:"select",options:["left","center","right","justify"],render:function(b){return'<i class="material-icons">format_align_'+b+"</i>"},onchange:function(b,w,j,L){let I=u(),k=I.getSelected(!0);k&&I.setStyle(Object.fromEntries(k.map((function(O){return[O,"text-align: "+L]}))))},updateState:function(b,w,j){_(j,u())}}),a.push({content:"format_bold",onclick:function(b,w,j){let L=u(),I=L.getSelected(!0);I&&L.setStyle(Object.fromEntries(I.map((function(k){return[k,"font-weight:bold"]}))))},updateState:function(b,w,j){_(j,u())}}),a.push({type:"color",content:"format_color_text",k:"color",updateState:function(b,w,j){_(j,u())}}),a.push({type:"color",content:"format_color_fill",k:"background-color",updateState:function(b,w,j,L){_(j,u())}});let g=["top","middle","bottom"];return a.push({type:"select",options:["vertical_align_top","vertical_align_center","vertical_align_bottom"],render:function(b){return'<i class="material-icons">'+b+"</i>"},value:1,onchange:function(b,w,j,L,I){let k=u(),O=k.getSelected(!0);O&&k.setStyle(Object.fromEntries(O.map((function(W){return[W,"vertical-align: "+g[I]]}))))},updateState:function(b,w,j){_(j,u())}}),a.push({content:"web",tooltip:jSuites.translate("Merge the selected cells"),onclick:function(){let b=u();if(b.selectedCell&&confirm(jSuites.translate("The merged cells will retain the value of the top-left cell only. Are you sure?"))){let w=[Math.min(b.selectedCell[0],b.selectedCell[2]),Math.min(b.selectedCell[1],b.selectedCell[3]),Math.max(b.selectedCell[0],b.selectedCell[2]),Math.max(b.selectedCell[1],b.selectedCell[3])],j=(0,c.getCellNameFromCoords)(w[0],w[1]);if(b.records[w[1]][w[0]].element.getAttribute("data-merged"))b.removeMerge(j);else{let L=w[2]-w[0]+1,I=w[3]-w[1]+1;L===1&&I===1||b.setMerge(j,L,I)}}},updateState:function(b,w,j){_(j,u())}}),a.push({type:"select",options:["border_all","border_outer","border_inner","border_horizontal","border_vertical","border_left","border_top","border_right","border_bottom","border_clear"],columns:5,render:function(b){return'<i class="material-icons">'+b+"</i>"},right:!0,onchange:function(b,w,j,L){let I=u();if(I.selectedCell){let k=[Math.min(I.selectedCell[0],I.selectedCell[2]),Math.min(I.selectedCell[1],I.selectedCell[3]),Math.max(I.selectedCell[0],I.selectedCell[2]),Math.max(I.selectedCell[1],I.selectedCell[3])],O=L;if(k){let W=w.thickness||1,P=w.color||"black",oe=w.style||"solid";oe==="double"&&(W+=2);let fe={},te=k[0],pe=k[1],ie=k[2],ee=k[3],q=function(me,De,ve){let Me=["","","",""];Me[0]=(O==="border_top"||O==="border_outer")&&ve===pe||(O==="border_inner"||O==="border_horizontal")&&ve>pe||O==="border_all"?"border-top: "+W+"px "+oe+" "+P:"border-top: ",Me[1]=O!=="border_all"&&O!=="border_right"&&O!=="border_outer"||De!==ie?"border-right: ":"border-right: "+W+"px "+oe+" "+P,Me[2]=O!=="border_all"&&O!=="border_bottom"&&O!=="border_outer"||ve!==ee?"border-bottom: ":"border-bottom: "+W+"px "+oe+" "+P,Me[3]=(O==="border_left"||O==="border_outer")&&De===te||(O==="border_inner"||O==="border_vertical")&&De>te||O==="border_all"?"border-left: "+W+"px "+oe+" "+P:"border-left: ",fe[me]=Me.join(";")};for(let me=k[1];me<=k[3];me++)for(let De=k[0];De<=k[2];De++)q((0,c.getCellNameFromCoords)(De,me),De,me),I.records[me][De].element.getAttribute("data-merged")&&q((0,c.getCellNameFromCoords)(k[0],k[1]),De,me);Object.keys(fe)&&I.setStyle(fe)}}},onload:function(b,w){let j=document.createElement("div"),L=document.createElement("div");j.appendChild(L);let I=jSuites.color(L,{closeOnChange:!1,onchange:function(W,P){W.parentNode.children[1].style.color=P,w.color=P}}),k=document.createElement("i");k.classList.add("material-icons"),k.innerHTML="color_lens",k.onclick=function(){I.open()},j.appendChild(k),b.children[1].appendChild(j),L=document.createElement("div"),jSuites.picker(L,{type:"select",data:[1,2,3,4,5],render:function(W){return'<div style="height: '+W+'px; width: 30px; background-color: black;"></div>'},onchange:function(W,P,oe,fe){w.thickness=fe},width:"50px"}),b.children[1].appendChild(L);let O=document.createElement("div");jSuites.picker(O,{type:"select",data:["solid","dotted","dashed","double"],render:function(W){return W==="double"?'<div style="width: 30px; border-top: 3px '+W+' black;"></div>':'<div style="width: 30px; border-top: 2px '+W+' black;"></div>'},onchange:function(W,P,oe,fe){w.style=fe},width:"50px"}),b.children[1].appendChild(O),L=document.createElement("div"),L.style.flex="1",b.children[1].appendChild(L)},updateState:function(b,w,j){_(j,u())}}),a.push({type:"divisor"}),a.push({content:"fullscreen",tooltip:"Toggle Fullscreen",onclick:function(b,w,j){j.children[0].textContent==="fullscreen"?(h.fullscreen(!0),j.children[0].textContent="fullscreen_exit"):(h.fullscreen(!1),j.children[0].textContent="fullscreen")},updateState:function(b,w,j,L){L.parent.config.fullscreen===!0?j.children[0].textContent="fullscreen_exit":j.children[0].textContent="fullscreen"}}),a},o=function(a){let h=this,u=a.items;for(let g=0;g<u.length;g++)u[g].tooltip&&(u[g].title=u[g].tooltip,delete u[g].tooltip),u[g].type=="select"?u[g].options?(u[g].data=u[g].options,delete u[g].options):(u[g].data=u[g].v,delete u[g].v,u[g].k&&!u[g].onchange&&(u[g].onchange=function(b,w,j){let L=E.eN.call(h),I=L.getSelected(!0);L.setStyle(Object.fromEntries(I.map((function(k){return[k,u[g].k+": "+j]}))))})):u[g].type=="color"&&(u[g].type="i",u[g].onclick=function(b,w,j){j.color||(jSuites.color(j,{onchange:function(L,I){let k=E.eN.call(h),O=k.getSelected(!0);k.setStyle(Object.fromEntries(O.map((function(W){return[W,u[g].k+": "+I]}))))},onopen:function(L){L.color.select("")}}),j.color.open())})},m=function(a){let h=this,u=document.createElement("div");return u.classList.add("jss_toolbar"),o.call(h,a),typeof h.plugins=="object"&&Object.entries(h.plugins).forEach((function([,g]){if(typeof g.toolbar=="function"){let b=g.toolbar(a);b&&(a=b)}})),jSuites.toolbar(u,a),u},A=function(a){a.parent.toolbar&&a.parent.toolbar.toolbar.update(a)},T=function(){let a=this;if(a.config.toolbar&&!a.toolbar){let h;Array.isArray(a.config.toolbar)?h={items:a.config.toolbar}:typeof a.config.toolbar=="object"?h=a.config.toolbar:(h={items:v.call(a)},typeof a.config.toolbar=="function"&&(h=a.config.toolbar(h))),a.toolbar=a.element.insertBefore(m.call(a,h),a.element.children[1])}},l=function(){let a=this;a.toolbar&&(a.toolbar.parentNode.removeChild(a.toolbar),delete a.toolbar)}}},__webpack_module_cache__={};function __webpack_require__(n){var f=__webpack_module_cache__[n];if(f!==void 0)return f.exports;var r=__webpack_module_cache__[n]={exports:{}};return __webpack_modules__[n](r,r.exports,__webpack_require__),r.exports}__webpack_require__.d=function(n,f){for(var r in f)__webpack_require__.o(f,r)&&!__webpack_require__.o(n,r)&&Object.defineProperty(n,r,{enumerable:!0,get:f[r]})},__webpack_require__.o=function(n,f){return Object.prototype.hasOwnProperty.call(n,f)},__webpack_require__.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})};var __webpack_exports__={};__webpack_require__.d(__webpack_exports__,{default:function(){return src}});let lib={jspreadsheet:{}};var libraryBase=lib,dispatch=__webpack_require__(805),internal=__webpack_require__(530),utils_history=__webpack_require__(911);let openEditor=function(n,f,r){let c=this,E=n.getAttribute("data-y"),_=n.getAttribute("data-x");dispatch.A.call(c,"oneditionstart",c,n,parseInt(_),parseInt(E)),_>0&&(c.records[E][_-1].element.style.overflow="hidden");let v=function(o){let m=n.getBoundingClientRect(),A=document.createElement(o);return A.style.width=m.width+"px",A.style.height=m.height-2+"px",A.style.minHeight=m.height-2+"px",n.classList.add("editor"),n.innerHTML="",n.appendChild(A),A};if(n.classList.contains("readonly")!=1){if(c.edition=[c.records[E][_].element,c.records[E][_].element.innerHTML,_,E],c.options.columns&&c.options.columns[_]&&typeof c.options.columns[_].type=="object")c.options.columns[_].type.openEditor(n,c.options.data[E][_],parseInt(_),parseInt(E),c,c.options.columns[_],r),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]);else if(!(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="hidden"))if(c.options.columns&&c.options.columns[_]&&(c.options.columns[_].type=="checkbox"||c.options.columns[_].type=="radio")){let o=!n.children[0].checked;c.setValue(n,o),c.edition=null}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="dropdown"){let o,m=c.options.data[E][_];c.options.columns[_].multiple&&!Array.isArray(m)&&(m=m.split(";")),o=typeof c.options.columns[_].filter=="function"?c.options.columns[_].filter(c.element,n,_,E,c.options.columns[_].source):c.options.columns[_].source;let A=[];if(o)for(let a=0;a<o.length;a++)A.push(o[a]);let T=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]);let l={data:A,multiple:!!c.options.columns[_].multiple,autocomplete:!!c.options.columns[_].autocomplete,opened:!0,value:m,width:"100%",height:T.style.minHeight,position:c.options.tableOverflow==1||c.parent.config.fullscreen==1,onclose:function(){closeEditor.call(c,n,!0)}};c.options.columns[_].options&&c.options.columns[_].options.type&&(l.type=c.options.columns[_].options.type),jSuites.dropdown(T,l)}else if(c.options.columns&&c.options.columns[_]&&(c.options.columns[_].type=="calendar"||c.options.columns[_].type=="color")){let o=c.options.data[E][_],m=v("input");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),m.value=o;let A=c.options.columns[_].options?{...c.options.columns[_].options}:{};if(c.options.tableOverflow!=1&&c.parent.config.fullscreen!=1||(A.position=!0),A.value=c.options.data[E][_],A.opened=!0,A.onclose=function(T,l){closeEditor.call(c,n,!0)},c.options.columns[_].type=="color"){jSuites.color(m,A);let T=n.getBoundingClientRect();A.position&&(m.nextSibling.children[1].style.top=T.top+T.height+"px",m.nextSibling.children[1].style.left=T.left+"px")}else A.format||(A.format="YYYY-MM-DD"),jSuites.calendar(m,A);m.focus()}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="html"){let o=c.options.data[E][_],m=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),m.style.position="relative";let A=document.createElement("div");A.classList.add("jss_richtext"),m.appendChild(A),jSuites.editor(A,{focus:!0,value:o});let T=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<T.bottom+l.height?A.style.top=T.bottom-(l.height+2)+"px":A.style.top=T.top+"px",window.innerWidth<T.left+l.width?A.style.left=T.right-(l.width+2)+"px":A.style.left=T.left+"px"}else if(c.options.columns&&c.options.columns[_]&&c.options.columns[_].type=="image"){let o=n.children[0],m=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),m.style.position="relative";let A=document.createElement("div");A.classList.add("jclose"),o&&o.src&&A.appendChild(o),m.appendChild(A),jSuites.image(A,c.options.columns[_]);let T=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<T.bottom+l.height?A.style.top=T.top-(l.height+2)+"px":A.style.top=T.top+"px",A.style.left=T.left+"px"}else{let o=f==1?"":c.options.data[E][_],m;m=c.options.columns&&c.options.columns[_]&&c.options.columns[_].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[_]&&c.options.columns[_].wordWrap==1)?v("input"):v("textarea"),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(_),parseInt(E),null,c.options.columns[_]),m.focus(),m.value=o;let A=c.options.columns&&c.options.columns[_];if(!(0,internal.dw)(o)&&A){let T=(0,internal.rS)(A);if(T){if(!A.disabledMaskOnEdition)if(A.mask){let l=A.mask.split(";");m.setAttribute("data-mask",l[0])}else A.locale&&m.setAttribute("data-locale",A.locale);T.input=m,m.mask=T,jSuites.mask.render(o,T,!1)}}m.onblur=function(){closeEditor.call(c,n,!0)},m.scrollLeft=m.scrollWidth}}},closeEditor=function(n,f){let r=this,c=parseInt(n.getAttribute("data-x")),E=parseInt(n.getAttribute("data-y")),_;if(f==1){if(r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object")_=r.options.columns[c].type.closeEditor(n,f,parseInt(c),parseInt(E),r,r.options.columns[c]);else if(!(r.options.columns&&r.options.columns[c]&&(r.options.columns[c].type=="checkbox"||r.options.columns[c].type=="radio"||r.options.columns[c].type=="hidden")))if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown")_=n.children[0].dropdown.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar")_=n.children[0].calendar.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color")_=n.children[0].color.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="html")_=n.children[0].children[0].editor.getData();else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="image"){let v=n.children[0].children[0].children[0];_=v&&v.tagName=="IMG"?v.src:""}else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="numeric")_=n.children[0].value,(""+_).substr(0,1)!="="&&_==""&&(_=r.options.columns[c].allowEmpty?"":0),n.children[0].onblur=null;else{_=n.children[0].value,n.children[0].onblur=null;let v=r.options.columns&&r.options.columns[c];if(v){let o=(0,internal.rS)(v);if(o&&_!==""&&!(0,internal.dw)(_)&&typeof _!="number"){let m=jSuites.mask.extract(_,o,!0);m&&m.value!==""&&(_=m.value)}}}r.options.data[E][c]==_?n.innerHTML=r.edition[1]:r.setValue(n,_)}else r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object"?r.options.columns[c].type.closeEditor(n,f,parseInt(c),parseInt(E),r,r.options.columns[c]):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown"?n.children[0].dropdown.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar"?n.children[0].calendar.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color"?n.children[0].color.close(!0):n.children[0].onblur=null,n.innerHTML=r.edition&&r.edition[1]?r.edition[1]:"";dispatch.A.call(r,"oneditionend",r,n,c,E,_,f),n.classList.remove("editor"),r.edition=null},setCheckRadioValue=function(){let n=this,f=[],r=Object.keys(n.highlighted);for(let c=0;c<r.length;c++){let E=n.highlighted[c].element.getAttribute("data-x"),_=n.highlighted[c].element.getAttribute("data-y");n.options.columns[E].type!="checkbox"&&n.options.columns[E].type!="radio"||f.push(internal.k9.call(n,E,_,!n.options.data[_][E]))}if(f.length){utils_history.Dh.call(n,{action:"setValue",records:f,selection:n.selectedCell});let c=f.map((function(E){return{x:E.x,y:E.y,value:E.value,oldValue:E.oldValue}}));dispatch.A.call(n,"onafterchanges",n,c)}};var lazyLoading=__webpack_require__(497);let upGet=function(n,f){let r=this;n=parseInt(n);for(let c=(f=parseInt(f))-1;c>=0;c--)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[f][n].element)continue;f=c;break}return f},upVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let _=0;_<E;_++)if(r.records[_][c].element.style.display!="none"&&r.rows[_].element.style.display!="none"){E=_;break}}else E=upGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},up=function(n,f){let r=this;if(n?r.selectedCell[3]>0&&upVisible.call(r,1,f?0:1):(r.selectedCell[1]>0&&upVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)if(r.selectedCell[1]==0||r.selectedCell[3]==0)lazyLoading.wu.call(r,0),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else if(lazyLoading.AG.call(r))r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else{let c=parseInt(r.tbody.firstChild.getAttribute("data-y"));r.selectedCell[1]-c<30&&(lazyLoading.G_.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]))}else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,1)},rightGet=function(n,f){let r=this;n=parseInt(n),f=parseInt(f);for(let c=n+1;c<r.headers.length;c++)if(r.records[f][c].element.style.display!="none"){if(r.records[f][c].element.getAttribute("data-merged")&&r.records[f][c].element==r.records[f][n].element)continue;n=c;break}return n},rightVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let _=r.headers.length-1;_>c;_--)if(r.records[E][_].element.style.display!="none"){c=_;break}}else c=rightGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},right=function(n,f){let r=this;n?r.selectedCell[2]<r.headers.length-1&&rightVisible.call(r,1,f?0:1):(r.selectedCell[0]<r.headers.length-1&&rightVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,2)},downGet=function(n,f){let r=this;n=parseInt(n);for(let c=(f=parseInt(f))+1;c<r.rows.length;c++)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[f][n].element)continue;f=c;break}return f},downVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let _=r.rows.length-1;_>E;_--)if(r.records[_][c].element.style.display!="none"&&r.rows[_].element.style.display!="none"){E=_;break}}else E=downGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},down=function(n,f){let r=this;if(n?r.selectedCell[3]<r.records.length-1&&downVisible.call(r,1,f?0:1):(r.selectedCell[1]<r.records.length-1&&downVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)r.selectedCell[1]==r.records.length-1||r.selectedCell[3]==r.records.length-1?(lazyLoading.wu.call(r,-1),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3])):lazyLoading.AG.call(r)?r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]):parseInt(r.tbody.lastChild.getAttribute("data-y"))-r.selectedCell[3]<30&&(lazyLoading.p6.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]));else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,3)},leftGet=function(n,f){let r=this;n=parseInt(n),f=parseInt(f);for(let c=n-1;c>=0;c--)if(r.records[f][c].element.style.display!="none"){if(r.records[f][c].element.getAttribute("data-merged")&&r.records[f][c].element==r.records[f][n].element)continue;n=c;break}return n},leftVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let _=0;_<c;_++)if(r.records[E][_].element.style.display!="none"){c=_;break}}else c=leftGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},left=function(n,f){let r=this;n?r.selectedCell[2]>0&&leftVisible.call(r,1,f?0:1):(r.selectedCell[0]>0&&leftVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,0)},first=function(n,f){let r=this;if(n?f?r.selectedCell[3]=0:leftVisible.call(r,1,0):(f?r.selectedCell[1]=0:leftVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=0&&r.selectedCell[3]!=0){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,0);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,1)},last=function(n,f){let r=this;if(n?f?r.selectedCell[3]=r.records.length-1:rightVisible.call(r,1,0):(f?r.selectedCell[1]=r.records.length-1:rightVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=r.records.length-1&&r.selectedCell[3]!=r.records.length-1){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,-1);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,3)};var merges=__webpack_require__(910),selection=__webpack_require__(657),helpers=__webpack_require__(978),internalHelpers=__webpack_require__(689);let copy=function(n,f,r,c,E,_,v){let o=this;f||(f="	");let m=new RegExp(f,"ig"),A=[],T=[],l=[],a=[],h=[],u=o.options.data[0].length,g=o.options.data.length,b="",w=!1,j="",L="",I=0,k=0,O=0,W=0,P=!0;for(let te=0;te<g;te++)for(let pe=0;pe<u;pe++)n&&!o.records[te][pe].element.classList.contains("highlight")||(O<=pe&&(O=pe),W<=te&&(W=te));if(u===O+1&&W+1,E&&(o.parent.config.includeHeadersOnDownload==1||c)){if(o.options.nestedHeaders&&o.options.nestedHeaders.length>0){b=o.options.nestedHeaders;for(let te=0;te<b.length;te++){let pe=[];for(let ie=0;ie<b[te].length;ie++){let ee=parseInt(b[te][ie].colspan);pe.push(b[te][ie].title);for(let q=0;q<ee-1;q++)pe.push("")}L+=pe.join(f)+`\r
`}}w=!0}o.style=[];for(let te=0;te<g;te++){T=[],l=[];for(let pe=0;pe<u;pe++)if(!n||o.records[te][pe].element.classList.contains("highlight")){w==1&&A.push(o.headers[pe].textContent);let ie,ee=o.options.data[te][pe];ee.match&&(ee.match(m)||ee.match(/,/g)||ee.match(/\n/)||ee.match(/\"/))&&(ee=ee.replace(new RegExp('"',"g"),'""'),ee='"'+ee+'"'),T.push(ee),o.options.columns&&o.options.columns[pe]&&(o.options.columns[pe].type=="checkbox"||o.options.columns[pe].type=="radio")?ie=ee:(ie=o.records[te][pe].element.innerHTML,ie.match&&(ie.match(m)||ie.match(/,/g)||ie.match(/\n/)||ie.match(/\"/))&&(ie=ie.replace(new RegExp('"',"g"),'""'),ie='"'+ie+'"')),l.push(ie),b=o.records[te][pe].element.getAttribute("style"),b=b.replace("display: none;",""),o.style.push(b||"")}T.length&&(w&&(I=T.length,a.push(A.join(f))),a.push(T.join(f))),l.length&&(k++,w&&(h.push(A.join(f)),w=!1),h.push(l.join(f)))}u==I&&g==k&&(j=L);let oe=j+a.join(`\r
`),fe=j+h.join(`\r
`);if(!r){let te=[Math.min(o.selectedCell[0],o.selectedCell[2]),Math.min(o.selectedCell[1],o.selectedCell[3]),Math.max(o.selectedCell[0],o.selectedCell[2]),Math.max(o.selectedCell[1],o.selectedCell[3])],pe=dispatch.A.call(o,"oncopy",o,te,fe,_);if(pe)fe=pe;else if(pe===!1)return!1;o.textarea.value=fe,o.textarea.select(),document.execCommand("copy")}if(o.data=v==1?fe:oe,o.hashString=selection.tW.call(o,o.data),!r&&(selection.kA.call(o),o.highlighted))for(let te=0;te<o.highlighted.length;te++)o.highlighted[te].element.classList.add("copying"),o.highlighted[te].element.classList.contains("highlight-left")&&o.highlighted[te].element.classList.add("copying-left"),o.highlighted[te].element.classList.contains("highlight-right")&&o.highlighted[te].element.classList.add("copying-right"),o.highlighted[te].element.classList.contains("highlight-top")&&o.highlighted[te].element.classList.add("copying-top"),o.highlighted[te].element.classList.contains("highlight-bottom")&&o.highlighted[te].element.classList.add("copying-bottom");return o.data},paste=function(n,f,r){let c=this,E=(0,selection.tW)(r),_=E==c.hashString?c.style:null;E==c.hashString&&(r=c.data),r=(0,helpers.parseCSV)(r,"	");let v=c.selectedCell[2]-n+1,o=c.selectedCell[3]-f+1,m=r[0].length;if(v>1&Number.isInteger(v/m)){let l=v/m;if(_){let h=[];for(let u=0;u<_.length;u+=m){let g=_.slice(u,u+m);for(let b=0;b<l;b++)h.push(...g)}_=h}r=r.map((function(h,u){return Array.apply(null,{length:l*h.length}).map((function(b,w){return h[w%h.length]}))}))}let A=r.length;if(o>1&Number.isInteger(o/A)){let l=o/A;if(_){let h=[];for(let u=0;u<l;u++)h.push(..._);_=h}r=Array.apply(null,{length:l*A}).map((function(h,u){return r[u%A]}))}let T=dispatch.A.call(c,"onbeforepaste",c,r.map((function(l){return l.map((function(a){return{value:a}}))})),n,f);if(T===!1)return!1;if(T&&(r=T),n!=null&&f!=null&&r){let l=0,a=0,h=[],u={},g={},b=0,w=parseInt(n),j=parseInt(f),L=null,I=c.headers.slice(w).filter((pe=>pe.style.display==="none")).length,k=w+I+r[0].length,O=c.headers.length;k>O&&(c.skipUpdateTableReferences=!0,c.insertColumn(k-O));let W=c.rows.slice(j).filter((pe=>pe.element.style.display==="none")).length,P=j+W+r.length,oe=c.rows.length;for(P>oe&&(c.skipUpdateTableReferences=!0,c.insertRow(P-oe)),c.skipUpdateTableReferences&&(c.skipUpdateTableReferences=!1,internal.o8.call(c));L=r[a];){for(l=0,w=parseInt(n);L[l]!=null;){let pe=L[l];c.options.columns&&c.options.columns[l]&&c.options.columns[l].type=="calendar"&&(pe=jSuites.calendar.extractDateFromString(pe,c.options.columns[l].options&&c.options.columns[l].options.format||"YYYY-MM-DD"));let ie=internal.k9.call(c,w,j,pe);if(h.push(ie),internal.xF.call(c,w,j,h),_&&_[b]){let ee=(0,internalHelpers.t3)([w,j]);u[ee]=_[b],g[ee]=c.getStyle(ee),c.records[j][w].element.setAttribute("style",_[b]),b++}if(l++,L[l]!=null){if(w>=c.headers.length-1){if(c.options.allowInsertColumn==0)break;c.insertColumn()}w=rightGet.call(c,w,j)}}if(a++,r[a]){if(j>=c.rows.length-1){if(c.options.allowInsertRow==0)break;c.insertRow()}j=downGet.call(c,n,j)}}selection.AH.call(c,n,f,w,j),utils_history.Dh.call(c,{action:"setValue",records:h,selection:c.selectedCell,newStyle:u,oldStyle:g}),internal.am.call(c);let fe=[];for(let pe=0;pe<r.length;pe++)for(let ie=0;ie<r[pe].length;ie++)fe.push({x:ie+n,y:pe+f,value:r[pe][ie]});dispatch.A.call(c,"onpaste",c,fe);let te=h.map((function(pe){return{x:pe.x,y:pe.y,value:pe.value,oldValue:pe.oldValue}}));dispatch.A.call(c,"onafterchanges",c,te)}(0,selection.kA)()};var filter=__webpack_require__(829),footer=__webpack_require__(160);let getNumberOfColumns=function(){let n=this,f=n.options.columns&&n.options.columns.length||0;if(n.options.data&&n.options.data[0]!==void 0){let r=Object.keys(n.options.data[0]);r.length>f&&(f=r.length)}return n.options.minDimensions&&n.options.minDimensions[0]>f&&(f=n.options.minDimensions[0]),f},createCellHeader=function(n){let f=this,r=f.options.columns&&f.options.columns[n]&&f.options.columns[n].width||f.options.defaultColWidth||100,c=f.options.columns&&f.options.columns[n]&&f.options.columns[n].align||f.options.defaultColAlign||"center";f.headers[n]=document.createElement("td"),f.headers[n].textContent=f.options.columns&&f.options.columns[n]&&f.options.columns[n].title||(0,helpers.getColumnName)(n),f.headers[n].setAttribute("data-x",n),f.headers[n].style.textAlign=c,f.options.columns&&f.options.columns[n]&&f.options.columns[n].title&&f.headers[n].setAttribute("title",f.headers[n].innerText),f.options.columns&&f.options.columns[n]&&f.options.columns[n].id&&f.headers[n].setAttribute("id",f.options.columns[n].id);let E=document.createElement("col");E.setAttribute("width",r),f.cols[n]={colElement:E,x:n},f.options.columns&&f.options.columns[n]&&f.options.columns[n].type=="hidden"&&(f.headers[n].style.display="none",E.style.display="none")},insertColumn=function(n,f,r,c){let E=this;if(E.options.allowInsertColumn!=0){let _,v=[];Array.isArray(n)?(_=1,n&&(v=n)):_=typeof n=="number"?n:1,r=!!r;let o=Math.max(E.options.columns.length,...E.options.data.map((function(w){return w.length})))-1;(f==null||f>=parseInt(o)||f<0)&&(f=o),c||(c=[]);for(let w=0;w<_;w++)c[w]||(c[w]={});let m=[];if(Array.isArray(n)){let w=[];for(let L=0;L<E.options.data.length;L++)w.push(L<n.length?n[L]:"");let j={column:f+(r?0:1),options:Object.assign({},c[0]),data:w};m.push(j)}else for(let w=0;w<n;w++){let j={column:f+w+(r?0:1),options:Object.assign({},c[w])};m.push(j)}if(dispatch.A.call(E,"onbeforeinsertcolumn",E,m)===!1)return!1;if(E.options.mergeCells&&Object.keys(E.options.mergeCells).length>0&&merges.Lt.call(E,f,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;E.destroyMerge()}let A=r?f:f+1;E.options.columns=(0,internalHelpers.Hh)(E.options.columns,A,c);let T=E.headers.splice(A),l=E.cols.splice(A),a=[],h=[],u=[],g=[],b=[];for(let w=A;w<_+A;w++)createCellHeader.call(E,w),E.headerContainer.insertBefore(E.headers[w],E.headerContainer.children[w+1]),E.colgroupContainer.insertBefore(E.cols[w].colElement,E.colgroupContainer.children[w+1]),a.push(E.headers[w]),h.push(E.cols[w]);if(E.options.footers)for(let w=0;w<E.options.footers.length;w++){b[w]=[];for(let j=0;j<_;j++)b[w].push("");E.options.footers[w].splice(A,0,b[w])}for(let w=0;w<E.options.data.length;w++){let j=E.options.data[w].splice(A),L=E.records[w].splice(A);g[w]=[],u[w]=[];for(let I=A;I<_+A;I++){let k=v[w]?v[w]:"";E.options.data[w][I]=k;let O=internal.P9.call(E,I,w,E.options.data[w][I]);E.records[w][I]={element:O,y:w},E.rows[w]&&E.rows[w].element.insertBefore(O,E.rows[w].element.children[I+1]),E.options.columns&&E.options.columns[I]&&typeof E.options.columns[I].render=="function"&&E.options.columns[I].render(O,k,parseInt(I),parseInt(w),E,E.options.columns[I]),g[w].push(k),u[w].push({element:O,x:I,y:w})}Array.prototype.push.apply(E.options.data[w],j),Array.prototype.push.apply(E.records[w],L)}Array.prototype.push.apply(E.headers,T),Array.prototype.push.apply(E.cols,l);for(let w=A;w<E.cols.length;w++)E.cols[w].x=w;for(let w=0;w<E.records.length;w++)for(let j=0;j<E.records[w].length;j++)E.records[w][j].x=j;if(E.options.nestedHeaders&&E.options.nestedHeaders.length>0&&E.options.nestedHeaders[0]&&E.options.nestedHeaders[0][0])for(let w=0;w<E.options.nestedHeaders.length;w++){let j=parseInt(E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan)+_;E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan=j,E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("colspan",j);let L=E.thead.children[w].children[E.thead.children[w].children.length-1].getAttribute("data-column");L=L.split(",");for(let I=A;I<_+A;I++)L.push(I);E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("data-column",L)}utils_history.Dh.call(E,{action:"insertColumn",columnNumber:f,numOfColumns:_,insertBefore:r,columns:c,headers:a,cols:h,records:u,footers:b,data:g}),internal.o8.call(E),dispatch.A.call(E,"oninsertcolumn",E,m)}},moveColumn=function(n,f){let r=this;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0){let _;if(_=n>f?1:0,merges.Lt.call(r,n).length||merges.Lt.call(r,f,_).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}}if((n=parseInt(n))>(f=parseInt(f))){r.headerContainer.insertBefore(r.headers[n],r.headers[f]),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[f].colElement);for(let _=0;_<r.rows.length;_++)r.rows[_].element.insertBefore(r.records[_][n].element,r.records[_][f].element)}else{r.headerContainer.insertBefore(r.headers[n],r.headers[f].nextSibling),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[f].colElement.nextSibling);for(let _=0;_<r.rows.length;_++)r.rows[_].element.insertBefore(r.records[_][n].element,r.records[_][f].element.nextSibling)}r.options.columns.splice(f,0,r.options.columns.splice(n,1)[0]),r.headers.splice(f,0,r.headers.splice(n,1)[0]),r.cols.splice(f,0,r.cols.splice(n,1)[0]);let c=Math.min(n,f),E=Math.max(n,f);for(let _=0;_<r.rows.length;_++)r.options.data[_].splice(f,0,r.options.data[_].splice(n,1)[0]),r.records[_].splice(f,0,r.records[_].splice(n,1)[0]);for(let _=c;_<=E;_++)r.cols[_].x=_;for(let _=0;_<r.records.length;_++)for(let v=c;v<=E;v++)r.records[_][v].x=v;if(r.options.footers)for(let _=0;_<r.options.footers.length;_++)r.options.footers[_].splice(f,0,r.options.footers[_].splice(n,1)[0]);utils_history.Dh.call(r,{action:"moveColumn",oldValue:n,newValue:f}),internal.o8.call(r),dispatch.A.call(r,"onmovecolumn",r,n,f,1)},deleteColumn=function(n,f){let r=this;if(r.options.allowDeleteColumn!=0)if(r.headers.length>1){if(n==null){let _=r.getSelectedColumns(!0);_.length?(n=parseInt(_[0]),f=parseInt(_.length)):(n=r.headers.length-1,f=1)}let c=r.options.data[0].length-1;(n==null||n>c||n<0)&&(n=c),f||(f=1),f>r.options.data[0].length-n&&(f=r.options.data[0].length-n);let E=[];for(let _=0;_<f;_++)E.push(_+n);if(dispatch.A.call(r,"onbeforedeletecolumn",r,E)===!1)return!1;if(parseInt(n)>-1){let _=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let a=n;a<n+f;a++)merges.Lt.call(r,a,null).length&&(_=!0);if(_){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}let v=r.options.columns?r.options.columns.splice(n,f):void 0;for(let a=n;a<n+f;a++)r.cols[a].colElement.className="",r.headers[a].className="",r.cols[a].colElement.parentNode.removeChild(r.cols[a].colElement),r.headers[a].parentNode.removeChild(r.headers[a]);let o=r.headers.splice(n,f),m=r.cols.splice(n,f),A=[],T=[],l=[];for(let a=0;a<r.options.data.length;a++)for(let h=n;h<n+f;h++)r.records[a][h].element.className="",r.records[a][h].element.parentNode.removeChild(r.records[a][h].element);for(let a=0;a<r.options.data.length;a++)T[a]=r.options.data[a].splice(n,f),A[a]=r.records[a].splice(n,f);for(let a=n;a<r.cols.length;a++)r.cols[a].x=a;for(let a=0;a<r.records.length;a++)for(let h=n;h<r.records[a].length;h++)r.records[a][h].x=h;if(r.options.footers)for(let a=0;a<r.options.footers.length;a++)l[a]=r.options.footers[a].splice(n,f);if(selection.at.call(r,0,n,n+f-1),r.options.nestedHeaders&&r.options.nestedHeaders.length>0&&r.options.nestedHeaders[0]&&r.options.nestedHeaders[0][0])for(let a=0;a<r.options.nestedHeaders.length;a++){let h=parseInt(r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan)-f;r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan=h,r.thead.children[a].children[r.thead.children[a].children.length-1].setAttribute("colspan",h)}utils_history.Dh.call(r,{action:"deleteColumn",columnNumber:n,numOfColumns:f,insertBefore:1,columns:v,headers:o,cols:m,records:A,footers:l,data:T}),internal.o8.call(r),dispatch.A.call(r,"ondeletecolumn",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last column")},getWidth=function(n){let f=this,r;if(n===void 0){r=[];for(let c=0;c<f.headers.length;c++)r.push(f.options.columns&&f.options.columns[c]&&f.options.columns[c].width||f.options.defaultColWidth||100)}else r=parseInt(f.cols[n].colElement.getAttribute("width"));return r},setWidth=function(n,f,r){let c=this;if(f){if(Array.isArray(n)){r||(r=[]);for(let E=0;E<n.length;E++){r[E]||(r[E]=parseInt(c.cols[n[E]].colElement.getAttribute("width")));let _=Array.isArray(f)&&f[E]?f[E]:f;c.cols[n[E]].colElement.setAttribute("width",_),c.options.columns||(c.options.columns=[]),c.options.columns[n[E]]||(c.options.columns[n[E]]={}),c.options.columns[n[E]].width=_}}else r||(r=parseInt(c.cols[n].colElement.getAttribute("width"))),c.cols[n].colElement.setAttribute("width",f),c.options.columns||(c.options.columns=[]),c.options.columns[n]||(c.options.columns[n]={}),c.options.columns[n].width=f;utils_history.Dh.call(c,{action:"setWidth",column:n,oldValue:r,newValue:f}),dispatch.A.call(c,"onresizecolumn",c,n,f,r),selection.Aq.call(c)}},showColumn=function(n){let f=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];f.headers[c].style.display="",f.cols[c].colElement.style.display="",f.filter&&f.filter.children.length>c+1&&(f.filter.children[c+1].style.display="");for(let E=0;E<f.options.data.length;E++)f.records[E][c].element.style.display=""}f.options.footers&&footer.e.call(f),f.resetSelection()},hideColumn=function(n){let f=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];f.headers[c].style.display="none",f.cols[c].colElement.style.display="none",f.filter&&f.filter.children.length>c+1&&(f.filter.children[c+1].style.display="none");for(let E=0;E<f.options.data.length;E++)f.records[E][c].element.style.display="none"}f.options.footers&&footer.e.call(f),f.resetSelection()},getColumnData=function(n,f){let r=this,c=[];for(let E=0;E<r.options.data.length;E++)f?c.push(r.records[E][n].element.innerHTML):c.push(r.options.data[E][n]);return c},setColumnData=function(n,f,r){let c=this;for(let E=0;E<c.rows.length;E++){let _=(0,internalHelpers.t3)([n,E]);f[E]!=null&&c.setValue(_,f[E],r)}},createRow=function(n,f){let r=this;r.records[n]||(r.records[n]=[]),f||(f=r.options.data[n]);let c={element:document.createElement("tr"),y:n};r.rows[n]=c,c.element.setAttribute("data-y",n);let E=null;r.options.defaultRowHeight&&(c.element.style.height=r.options.defaultRowHeight+"px"),r.options.rows&&r.options.rows[n]&&(r.options.rows[n].height&&(c.element.style.height=r.options.rows[n].height),r.options.rows[n].title&&(E=r.options.rows[n].title)),E||(E=parseInt(n+1));let _=document.createElement("td");_.innerHTML=E,_.setAttribute("data-y",n),_.className="jss_row",c.element.appendChild(_);let v=getNumberOfColumns.call(r);for(let o=0;o<v;o++)r.records[n][o]={element:internal.P9.call(this,o,n,f[o]),x:o,y:n},c.element.appendChild(r.records[n][o].element),r.options.columns&&r.options.columns[o]&&typeof r.options.columns[o].render=="function"&&r.options.columns[o].render(r.records[n][o].element,f[o],parseInt(o),parseInt(n),r,r.options.columns[o]);return c},insertRow=function(n,f,r){let c=this;if(c.options.allowInsertRow!=0){let E,_=[];Array.isArray(n)?(E=1,n&&(_=n)):E=n!==void 0?n:1,r=!!r;let v=c.options.data.length-1;(f==null||f>=parseInt(v)||f<0)&&(f=v);let o=[];for(let g=0;g<E;g++){let b=[];for(let w=0;w<c.options.columns.length;w++)b[w]=_[w]?_[w]:"";o.push({row:g+f+(r?0:1),data:b})}if(dispatch.A.call(c,"onbeforeinsertrow",c,o)===!1)return!1;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0&&merges.D0.call(c,f,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}let m=r?f:f+1,A=c.records.splice(m),T=c.options.data.splice(m),l=c.rows.splice(m),a=[],h=[],u=[];for(let g=m;g<E+m;g++){c.options.data[g]=[];for(let w=0;w<c.options.columns.length;w++)c.options.data[g][w]=_[w]?_[w]:"";let b=createRow.call(c,g,c.options.data[g]);l[0]?Array.prototype.indexOf.call(c.tbody.children,l[0].element)>=0&&c.tbody.insertBefore(b.element,l[0].element):Array.prototype.indexOf.call(c.tbody.children,c.rows[f].element)>=0&&c.tbody.appendChild(b.element),a.push([...c.records[g]]),h.push([...c.options.data[g]]),u.push(b)}Array.prototype.push.apply(c.records,A),Array.prototype.push.apply(c.options.data,T),Array.prototype.push.apply(c.rows,l);for(let g=m;g<c.rows.length;g++)c.rows[g].y=g;for(let g=m;g<c.records.length;g++)for(let b=0;b<c.records[g].length;b++)c.records[g][b].y=g;c.options.pagination>0&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"insertRow",rowNumber:f,numOfRows:E,insertBefore:r,rowRecords:a,rowData:h,rowNode:u}),internal.o8.call(c),dispatch.A.call(c,"oninsertrow",c,o)}},moveRow=function(n,f,r){let c=this;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0){let v;if(v=n>f?1:0,merges.D0.call(c,n).length||merges.D0.call(c,f,v).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}r||(Array.prototype.indexOf.call(c.tbody.children,c.rows[f].element)>=0?n>f?c.tbody.insertBefore(c.rows[n].element,c.rows[f].element):c.tbody.insertBefore(c.rows[n].element,c.rows[f].element.nextSibling):c.tbody.removeChild(c.rows[n].element)),c.rows.splice(f,0,c.rows.splice(n,1)[0]),c.records.splice(f,0,c.records.splice(n,1)[0]),c.options.data.splice(f,0,c.options.data.splice(n,1)[0]);let E=Math.min(n,f),_=Math.max(n,f);for(let v=E;v<=_;v++)c.rows[v].y=v;for(let v=E;v<=_;v++)for(let o=0;o<c.records[v].length;o++)c.records[v][o].y=v;c.options.pagination>0&&c.tbody.children.length!=c.options.pagination&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"moveRow",oldValue:n,newValue:f}),internal.o8.call(c),dispatch.A.call(c,"onmoverow",c,parseInt(n),parseInt(f),1)},deleteRow=function(n,f){let r=this;if(r.options.allowDeleteRow!=0)if(r.options.allowDeletingAllRows==1||r.options.data.length>1){if(n==null){let _=selection.R5.call(r);_.length===0?(n=r.options.data.length-1,f=1):(n=_[0],f=_.length)}let c=r.options.data.length-1;(n==null||n>c||n<0)&&(n=c),f||(f=1),n+f>=r.options.data.length&&(f=r.options.data.length-n);let E=[];for(let _=0;_<f;_++)E.push(_+n);if(dispatch.A.call(r,"onbeforedeleterow",r,E)===!1)return!1;if(parseInt(n)>-1){let _=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let A=n;A<n+f;A++)merges.D0.call(r,A,!1).length&&(_=!0);if(_){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}if(r.options.search==1){if(r.results&&r.results.length!=r.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;r.resetSearch()}r.results=null}r.options.allowDeletingAllRows!=1&&c+1===f&&(f--,console.error("Jspreadsheet: It is not possible to delete the last row"));for(let A=n;A<n+f;A++)Array.prototype.indexOf.call(r.tbody.children,r.rows[A].element)>=0&&(r.rows[A].element.className="",r.rows[A].element.parentNode.removeChild(r.rows[A].element));let v=r.records.splice(n,f),o=r.options.data.splice(n,f),m=r.rows.splice(n,f);for(let A=n;A<r.rows.length;A++)r.rows[A].y=A;for(let A=n;A<r.records.length;A++)for(let T=0;T<r.records[A].length;T++)r.records[A][T].y=A;r.options.pagination>0&&r.tbody.children.length!=r.options.pagination&&r.page(r.pageNumber),selection.at.call(r,1,n,n+f-1),utils_history.Dh.call(r,{action:"deleteRow",rowNumber:n,numOfRows:f,insertBefore:1,rowRecords:v,rowData:o,rowNode:m}),internal.o8.call(r),dispatch.A.call(r,"ondeleterow",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last row")},getHeight=function(n){let f=this,r;if(n===void 0){r=[];for(let c=0;c<f.rows.length;c++){let E=f.rows[c].element.style.height;E&&(r[c]=E)}}else typeof n=="object"&&(n=$(n).getAttribute("data-y")),r=f.rows[n].element.style.height;return r},setHeight=function(n,f,r){let c=this;f>0&&(r||(r=c.rows[n].element.getAttribute("height"))||(r=c.rows[n].element.getBoundingClientRect().height),f=parseInt(f),c.rows[n].element.style.height=f+"px",c.options.rows||(c.options.rows=[]),c.options.rows[n]||(c.options.rows[n]={}),c.options.rows[n].height=f,utils_history.Dh.call(c,{action:"setHeight",row:n,oldValue:r,newValue:f}),dispatch.A.call(c,"onresizerow",c,n,f,r),selection.Aq.call(c))},showRow=function(n){let f=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){f.rows[r].element.style.display=""}))},hideRow=function(n){let f=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){f.rows[r].element.style.display="none"}))},getRowData=function(n,f){return f?this.records[n].map((function(r){return r.element.innerHTML})):this.options.data[n]},setRowData=function(n,f,r){let c=this;for(let E=0;E<c.headers.length;E++){let _=(0,internalHelpers.t3)([E,n]);f[E]!=null&&c.setValue(_,f[E],r)}};var version={version:"5.0.0",host:"https://bossanova.uk/jspreadsheet",license:"MIT",print:function(){return[["Jspreadsheet CE",this.version,this.host,this.license].join(`\r
`)]}};let getElement=function(n){let f=0,r=0;return(function c(E){E.className&&(E.classList.contains("jss_container")&&(r=E),E.classList.contains("jss_spreadsheet")&&(r=E.querySelector(":scope > .jtabs-content > .jtabs-selected"))),E.tagName=="THEAD"?f=1:E.tagName=="TBODY"&&(f=2),E.parentNode&&(r||c(E.parentNode))})(n),[r,f]},mouseUpControls=function(n){if(libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.current.resizing){if(libraryBase.jspreadsheet.current.resizing.column){let f=parseInt(libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.getAttribute("width")),r=libraryBase.jspreadsheet.current.getSelectedColumns();if(r.length>1){let c=[];for(let E=0;E<r.length;E++)c.push(parseInt(libraryBase.jspreadsheet.current.cols[r[E]].colElement.getAttribute("width")));c[r.indexOf(parseInt(libraryBase.jspreadsheet.current.resizing.column))]=libraryBase.jspreadsheet.current.resizing.width,setWidth.call(libraryBase.jspreadsheet.current,r,f,c)}else setWidth.call(libraryBase.jspreadsheet.current,parseInt(libraryBase.jspreadsheet.current.resizing.column),f,libraryBase.jspreadsheet.current.resizing.width);libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.resizing.column].classList.remove("resizing");for(let c=0;c<libraryBase.jspreadsheet.current.records.length;c++)libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column]&&libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column].element.classList.remove("resizing")}else{libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.children[0].classList.remove("resizing");let f=libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.getAttribute("height");setHeight.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.resizing.row,f,libraryBase.jspreadsheet.current.resizing.height),libraryBase.jspreadsheet.current.resizing.element.classList.remove("resizing")}libraryBase.jspreadsheet.current.resizing=null}else if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging.column){let f=n.target.getAttribute("data-x");libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.dragging.column].classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.rows.length;r++)libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column]&&libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column].element.classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.headers.length;r++)libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-right");f&&libraryBase.jspreadsheet.current.dragging.column!=libraryBase.jspreadsheet.current.dragging.destination&&libraryBase.jspreadsheet.current.moveColumn(libraryBase.jspreadsheet.current.dragging.column,libraryBase.jspreadsheet.current.dragging.destination)}else{let f;libraryBase.jspreadsheet.current.dragging.element.nextSibling?(f=parseInt(libraryBase.jspreadsheet.current.dragging.element.nextSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row<f&&(f-=1)):f=parseInt(libraryBase.jspreadsheet.current.dragging.element.previousSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row!=libraryBase.jspreadsheet.current.dragging.destination&&moveRow.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.dragging.row,f,!0),libraryBase.jspreadsheet.current.dragging.element.classList.remove("dragging")}libraryBase.jspreadsheet.current.dragging=null}}else libraryBase.jspreadsheet.current.selectedCorner&&(libraryBase.jspreadsheet.current.selectedCorner=!1,libraryBase.jspreadsheet.current.selection.length>0&&(selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selection[0],libraryBase.jspreadsheet.current.selection[libraryBase.jspreadsheet.current.selection.length-1]),selection.gG.call(libraryBase.jspreadsheet.current)));libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null),libraryBase.jspreadsheet.isMouseAction=!1},mouseDownControls=function(n){let f;f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which;let r=getElement(n.target);if(r[0]?libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),libraryBase.jspreadsheet.current.resetSelection()),libraryBase.jspreadsheet.current=r[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),n.target.classList.contains("jss_object")||(selection.gE.call(libraryBase.jspreadsheet.current,!0),libraryBase.jspreadsheet.current=null)),libraryBase.jspreadsheet.current&&f==1){if(n.target.classList.contains("jss_selectall"))libraryBase.jspreadsheet.current&&selection.Ub.call(libraryBase.jspreadsheet.current);else if(n.target.classList.contains("jss_corner"))libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedCorner=!0);else{if(r[1]==1){let c=n.target.getAttribute("data-x");if(c){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.columnResize!=0&&E.width-n.offsetX<6){libraryBase.jspreadsheet.current.resizing={mousePosition:n.pageX,column:c,width:E.width},libraryBase.jspreadsheet.current.headers[c].classList.add("resizing");for(let _=0;_<libraryBase.jspreadsheet.current.records.length;_++)libraryBase.jspreadsheet.current.records[_][c]&&libraryBase.jspreadsheet.current.records[_][c].element.classList.add("resizing")}else if(libraryBase.jspreadsheet.current.options.columnDrag!=0&&E.height-n.offsetY<6)if(merges.Lt.call(libraryBase.jspreadsheet.current,c).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target,column:c,destination:c},libraryBase.jspreadsheet.current.headers[c].classList.add("dragging");for(let _=0;_<libraryBase.jspreadsheet.current.records.length;_++)libraryBase.jspreadsheet.current.records[_][c]&&libraryBase.jspreadsheet.current.records[_][c].element.classList.add("dragging")}else{let _,v;libraryBase.jspreadsheet.current.selectedHeader&&(n.shiftKey||n.ctrlKey)?(_=libraryBase.jspreadsheet.current.selectedHeader,v=c):(libraryBase.jspreadsheet.current.selectedHeader==c&&libraryBase.jspreadsheet.current.options.allowRenameColumn!=0&&(libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.setHeader(c)}),800)),libraryBase.jspreadsheet.current.selectedHeader=c,_=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,_,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else if(n.target.parentNode.classList.contains("jss_nested")){let E,_;if(n.target.getAttribute("data-column")){let v=n.target.getAttribute("data-column").split(",");E=parseInt(v[0]),_=parseInt(v[v.length-1])}else E=0,_=libraryBase.jspreadsheet.current.options.columns.length-1;selection.AH.call(libraryBase.jspreadsheet.current,E,0,_,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else libraryBase.jspreadsheet.current.selectedHeader=!1;if(r[1]==2){let c=parseInt(n.target.getAttribute("data-y"));if(n.target.classList.contains("jss_row")){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.rowResize!=0&&E.height-n.offsetY<6)libraryBase.jspreadsheet.current.resizing={element:n.target.parentNode,mousePosition:n.pageY,row:c,height:E.height},n.target.parentNode.classList.add("resizing");else if(libraryBase.jspreadsheet.current.options.rowDrag!=0&&E.width-n.offsetX<6)merges.D0.call(libraryBase.jspreadsheet.current,c).length?console.error("Jspreadsheet: This row is part of a merged cell"):libraryBase.jspreadsheet.current.options.search==1&&libraryBase.jspreadsheet.current.results?console.error("Jspreadsheet: Please clear your search before perform this action"):(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target.parentNode,row:c,destination:c},n.target.parentNode.classList.add("dragging"));else{let _,v;libraryBase.jspreadsheet.current.selectedRow!=null&&(n.shiftKey||n.ctrlKey)?(_=libraryBase.jspreadsheet.current.selectedRow,v=c):(libraryBase.jspreadsheet.current.selectedRow=c,_=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,null,_,null,v,n)}}else if(n.target.classList.contains("jclose")&&n.target.clientWidth-n.offsetX<50&&n.offsetY<50)closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else{let E=function(v){let o=v.getAttribute("data-x"),m=v.getAttribute("data-y");return o&&m?[o,m]:v.parentNode?E(v.parentNode):void 0},_=E(n.target);if(_){let v=_[0],o=_[1];libraryBase.jspreadsheet.current.edition&&(libraryBase.jspreadsheet.current.edition[2]==v&&libraryBase.jspreadsheet.current.edition[3]==o||closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0)),libraryBase.jspreadsheet.current.edition||(n.shiftKey?selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],v,o,n):selection.AH.call(libraryBase.jspreadsheet.current,v,o,void 0,void 0,n)),libraryBase.jspreadsheet.current.selectedHeader=null,libraryBase.jspreadsheet.current.selectedRow=null}}}else libraryBase.jspreadsheet.current.selectedRow=!1;n.target.classList.contains("jss_page")&&(n.target.textContent=="<"?libraryBase.jspreadsheet.current.page(0):n.target.textContent==">"?libraryBase.jspreadsheet.current.page(n.target.getAttribute("title")-1):libraryBase.jspreadsheet.current.page(n.target.textContent-1))}libraryBase.jspreadsheet.current.edition?libraryBase.jspreadsheet.isMouseAction=!1:libraryBase.jspreadsheet.isMouseAction=!0}else libraryBase.jspreadsheet.isMouseAction=!1},mouseMoveControls=function(n){let f;if(f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,f||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.isMouseAction==1){if(libraryBase.jspreadsheet.current.resizing)if(libraryBase.jspreadsheet.current.resizing.column){let r=n.pageX-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.width+r>0){let c=libraryBase.jspreadsheet.current.resizing.width+r;libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.setAttribute("width",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else{let r=n.pageY-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.height+r>0){let c=libraryBase.jspreadsheet.current.resizing.height+r;libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.setAttribute("height",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else if(libraryBase.jspreadsheet.current.dragging)if(libraryBase.jspreadsheet.current.dragging.column){let r=n.target.getAttribute("data-x");if(r)if(merges.Lt.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{for(let c=0;c<libraryBase.jspreadsheet.current.headers.length;c++)libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-right");libraryBase.jspreadsheet.current.dragging.column==r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):n.target.clientWidth/2>n.offsetX?(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)-1:libraryBase.jspreadsheet.current.dragging.destination=parseInt(r),libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-left")):(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)+1,libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-right"))}}else{let r=n.target.getAttribute("data-y");if(r)if(merges.D0.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This row is part of a merged cell.");else{let c=n.target.clientHeight/2>n.offsetY?n.target.parentNode.nextSibling:n.target.parentNode;libraryBase.jspreadsheet.current.dragging.element!=c&&(n.target.parentNode.parentNode.insertBefore(libraryBase.jspreadsheet.current.dragging.element,c),libraryBase.jspreadsheet.current.dragging.destination=Array.prototype.indexOf.call(libraryBase.jspreadsheet.current.dragging.element.parentNode.children,libraryBase.jspreadsheet.current.dragging.element))}}}else{let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y"),E=n.target.getBoundingClientRect();libraryBase.jspreadsheet.current.cursor&&(libraryBase.jspreadsheet.current.cursor.style.cursor="",libraryBase.jspreadsheet.current.cursor=null),n.target.parentNode.parentNode&&n.target.parentNode.parentNode.className&&(n.target.parentNode.parentNode.classList.contains("resizable")&&(n.target&&r&&!c&&E.width-(n.clientX-E.left)<6?(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="col-resize"):n.target&&!r&&c&&E.height-(n.clientY-E.top)<6&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="row-resize")),n.target.parentNode.parentNode.classList.contains("draggable")&&(n.target&&!r&&c&&E.width-(n.clientX-E.left)<6||n.target&&r&&!c&&E.height-(n.clientY-E.top)<6)&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="move"))}},updateCopySelection=function(n,f){let r=this;selection.gG.call(r);let c=r.selectedContainer[0],E=r.selectedContainer[1],_=r.selectedContainer[2],v=r.selectedContainer[3];if(n!=null&&f!=null){let o,m,A,T;n-_>0?(o=parseInt(_)+1,m=parseInt(n)):(o=parseInt(n),m=parseInt(c)-1),f-v>0?(A=parseInt(v)+1,T=parseInt(f)):(A=parseInt(f),T=parseInt(E)-1),m-o<=T-A?(o=parseInt(c),m=parseInt(_)):(A=parseInt(E),T=parseInt(v));for(let l=A;l<=T;l++)for(let a=o;a<=m;a++)r.records[l][a]&&r.rows[l].element.style.display!="none"&&r.records[l][a].element.style.display!="none"&&(r.records[l][a].element.classList.add("selection"),r.records[A][a].element.classList.add("selection-top"),r.records[T][a].element.classList.add("selection-bottom"),r.records[l][o].element.classList.add("selection-left"),r.records[l][m].element.classList.add("selection-right"),r.selection.push(r.records[l][a].element))}},mouseOverControls=function(n){let f;if(f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,f||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.isMouseAction==1){let r=getElement(n.target);if(r[0]){if(libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&libraryBase.jspreadsheet.current)return!1;let c=n.target.getAttribute("data-x"),E=n.target.getAttribute("data-y");if(!(libraryBase.jspreadsheet.current.resizing||libraryBase.jspreadsheet.current.dragging)){if(r[1]==1&&libraryBase.jspreadsheet.current.selectedHeader){c=n.target.getAttribute("data-x");let _=libraryBase.jspreadsheet.current.selectedHeader,v=c;selection.AH.call(libraryBase.jspreadsheet.current,_,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}if(r[1]==2)if(n.target.classList.contains("jss_row")){if(libraryBase.jspreadsheet.current.selectedRow!=null){let _=libraryBase.jspreadsheet.current.selectedRow,v=E;selection.AH.call(libraryBase.jspreadsheet.current,0,_,libraryBase.jspreadsheet.current.options.data[0].length-1,v,n)}}else libraryBase.jspreadsheet.current.edition||c&&E&&(libraryBase.jspreadsheet.current.selectedCorner?updateCopySelection.call(libraryBase.jspreadsheet.current,c,E):libraryBase.jspreadsheet.current.selectedCell&&selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],c,E,n))}}}libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null)},doubleClickControls=function(n){if(libraryBase.jspreadsheet.current)if(n.target.classList.contains("jss_corner")){if(libraryBase.jspreadsheet.current.highlighted.length>0){let f=libraryBase.jspreadsheet.current.highlighted[0].element.getAttribute("data-x"),r=parseInt(libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-y"))+1,c=libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-x"),E=libraryBase.jspreadsheet.current.records.length-1;selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[r][f].element,libraryBase.jspreadsheet.current.records[E][c].element)}}else if(n.target.classList.contains("jss_column_filter")){let f=n.target.getAttribute("data-x");filter.N$.call(libraryBase.jspreadsheet.current,f)}else{let f=getElement(n.target);if(f[1]==1&&libraryBase.jspreadsheet.current.options.columnSorting!=0){let r=n.target.getAttribute("data-x");r&&libraryBase.jspreadsheet.current.orderBy(parseInt(r))}if(f[1]==2&&libraryBase.jspreadsheet.current.options.editable!=0&&!libraryBase.jspreadsheet.current.edition){let r=function(E){if(E.parentNode){let _=E.getAttribute("data-x"),v=E.getAttribute("data-y");return _&&v?E:r(E.parentNode)}},c=r(n.target);c&&c.classList.contains("highlight")&&openEditor.call(libraryBase.jspreadsheet.current,c,void 0,n)}}},pasteControls=function(n){libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.selectedCell&&(libraryBase.jspreadsheet.current.edition||libraryBase.jspreadsheet.current.options.editable!=0&&(n&&n.clipboardData?(paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],n.clipboardData.getData("text")),n.preventDefault()):window.clipboardData&&paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],window.clipboardData.getData("text"))))},getRole=function(n){if(n.classList.contains("jss_selectall"))return"select-all";if(n.classList.contains("jss_corner"))return"fill-handle";let f=n;for(;!f.classList.contains("jss_spreadsheet");){if(f.classList.contains("jss_row"))return"row";if(f.classList.contains("jss_nested"))return"nested";if(f.classList.contains("jtabs-headers"))return"tabs";if(f.classList.contains("jtoolbar"))return"toolbar";if(f.classList.contains("jss_pagination"))return"pagination";if(f.tagName==="TBODY")return"cell";if(f.tagName==="TFOOT")return getElementIndex(n)===0?"grid":"footer";if(f.tagName==="THEAD")return"header";f=f.parentElement}return"applications"},defaultContextMenu=function(n,f,r,c){let E=[];if(c==="header"&&(n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column before"),onclick:function(){n.insertColumn(1,parseInt(f),1)}}),n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column after"),onclick:function(){n.insertColumn(1,parseInt(f),0)}}),n.options.allowDeleteColumn!=0&&E.push({title:jSuites.translate("Delete selected columns"),onclick:function(){n.deleteColumn(n.getSelectedColumns().length?void 0:parseInt(f))}}),n.options.allowRenameColumn!=0&&E.push({title:jSuites.translate("Rename this column"),onclick:function(){let _=n.getHeader(f),v=prompt(jSuites.translate("Column name"),_);n.setHeader(f,v)}}),n.options.columnSorting!=0&&(E.push({type:"line"}),E.push({title:jSuites.translate("Order ascending"),onclick:function(){n.orderBy(f,0)}}),E.push({title:jSuites.translate("Order descending"),onclick:function(){n.orderBy(f,1)}}))),c!=="row"&&c!=="cell"||(n.options.allowInsertRow!=0&&(E.push({title:jSuites.translate("Insert a new row before"),onclick:function(){n.insertRow(1,parseInt(r),1)}}),E.push({title:jSuites.translate("Insert a new row after"),onclick:function(){n.insertRow(1,parseInt(r))}})),n.options.allowDeleteRow!=0&&E.push({title:jSuites.translate("Delete selected rows"),onclick:function(){n.deleteRow(n.getSelectedRows().length?void 0:parseInt(r))}})),c==="cell"&&n.options.allowComments!=0){E.push({type:"line"});let _=n.records[r][f].element.getAttribute("title")||"";E.push({title:jSuites.translate(_?"Edit comments":"Add comments"),onclick:function(){let v=prompt(jSuites.translate("Comments"),_);v&&n.setComments((0,helpers.getCellNameFromCoords)(f,r),v)}}),_&&E.push({title:jSuites.translate("Clear comments"),onclick:function(){n.setComments((0,helpers.getCellNameFromCoords)(f,r),"")}})}return E.length!==0&&E.push({type:"line"}),c!=="header"&&c!=="row"&&c!=="cell"||(E.push({title:jSuites.translate("Copy")+"...",shortcut:"Ctrl + C",onclick:function(){copy.call(n,!0)}}),navigator&&navigator.clipboard&&E.push({title:jSuites.translate("Paste")+"...",shortcut:"Ctrl + V",onclick:function(){n.selectedCell&&navigator.clipboard.readText().then((function(_){_&&paste.call(n,n.selectedCell[0],n.selectedCell[1],_)}))}})),n.parent.config.allowExport!=0&&E.push({title:jSuites.translate("Save as")+"...",shortcut:"Ctrl + S",onclick:function(){n.download()}}),n.parent.config.about!=0&&E.push({title:jSuites.translate("About"),onclick:function(){n.parent.config.about===void 0||n.parent.config.about===!0?alert(version.print()):alert(n.parent.config.about)}}),E},getElementIndex=function(n){let f=n.parentElement.children;for(let r=0;r<f.length;r++)if(n===f[r])return r;return-1},contextMenuControls=function(n){if("buttons"in(n=n||window.event)?n.buttons:n.which||n.button,libraryBase.jspreadsheet.current){let f=libraryBase.jspreadsheet.current.parent;if(libraryBase.jspreadsheet.current.edition)n.preventDefault();else if(f.contextMenu.contextmenu.close(),libraryBase.jspreadsheet.current){let r=getRole(n.target),c=null,E=null;if(r==="cell"){let v=n.target;for(;v.tagName!=="TD";)v=v.parentNode;E=v.getAttribute("data-y"),c=v.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n)}else if(r==="row"||r==="header")r==="row"?E=n.target.getAttribute("data-y"):c=n.target.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n);else if(r==="nested"){let v=n.target.getAttribute("data-column").split(",");c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement),libraryBase.jspreadsheet.current.selectedCell&&v[0]==parseInt(libraryBase.jspreadsheet.current.selectedCell[0])&&v[v.length-1]==parseInt(libraryBase.jspreadsheet.current.selectedCell[2])&&libraryBase.jspreadsheet.current.selectedCell[1]==null&&libraryBase.jspreadsheet.current.selectedCell[3]==null||selection.AH.call(libraryBase.jspreadsheet.current,v[0],null,v[v.length-1],null,n)}else r==="select-all"?selection.Ub.call(libraryBase.jspreadsheet.current):r==="tabs"?c=getElementIndex(n.target):r==="footer"&&(c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement));let _=defaultContextMenu(libraryBase.jspreadsheet.current,parseInt(c),parseInt(E),r);if(typeof f.config.contextMenu=="function"){let v=f.config.contextMenu(libraryBase.jspreadsheet.current,c,E,n,_,r,c,E);if(v)_=v;else if(v===!1)return}typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,v]){if(typeof v.contextMenu=="function"){let o=v.contextMenu(libraryBase.jspreadsheet.current,c!==null?parseInt(c):null,E!==null?parseInt(E):null,n,_,r,c!==null?parseInt(c):null,E!==null?parseInt(E):null);o&&(_=o)}})),f.contextMenu.contextmenu.open(n,_),n.preventDefault()}}},touchStartControls=function(n){let f=getElement(n.target);if(f[0]?libraryBase.jspreadsheet.current!=f[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=f[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=null),libraryBase.jspreadsheet.current&&!libraryBase.jspreadsheet.current.edition){let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y");r&&c&&(selection.AH.call(libraryBase.jspreadsheet.current,r,c,void 0,void 0,n),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.options.columns[r].type=="color"?libraryBase.jspreadsheet.tmpElement=null:libraryBase.jspreadsheet.tmpElement=n.target,openEditor.call(libraryBase.jspreadsheet.current,n.target,!1,n)}),500))}},touchEndControls=function(n){libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null,libraryBase.jspreadsheet.tmpElement&&libraryBase.jspreadsheet.tmpElement.children[0].tagName=="INPUT"&&libraryBase.jspreadsheet.tmpElement.children[0].focus(),libraryBase.jspreadsheet.tmpElement=null)},cutControls=function(n){libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition||(copy.call(libraryBase.jspreadsheet.current,!0,void 0,void 0,void 0,void 0,!0),libraryBase.jspreadsheet.current.options.editable!=0&&libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(f){return f.element})),"")))},copyControls=function(n){libraryBase.jspreadsheet.current&&copyControls.enabled&&(libraryBase.jspreadsheet.current.edition||copy.call(libraryBase.jspreadsheet.current,!0))},isMac=function(){return navigator.platform.toUpperCase().indexOf("MAC")>=0},isCtrl=function(n){return isMac()?n.metaKey:n.ctrlKey},keyDownControls=function(n){if(libraryBase.jspreadsheet.current){if(libraryBase.jspreadsheet.current.edition)if(n.which==27)libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!1),n.preventDefault();else if(n.which==13){if(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="calendar")closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else if(!(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="dropdown"))if((libraryBase.jspreadsheet.current.options.wordWrap==1||libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].wordWrap==1||libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]].length>200)&&n.altKey){let f=libraryBase.jspreadsheet.current.edition[0].children[0],r=libraryBase.jspreadsheet.current.edition[0].children[0].value,c=f.selectionStart;r=r.slice(0,c)+`
`+r.slice(c),f.value=r,f.focus(),f.selectionStart=c+1,f.selectionEnd=c+1}else libraryBase.jspreadsheet.current.edition[0].children[0].blur()}else n.which==9&&(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&["calendar","html"].includes(libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type)?closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0):libraryBase.jspreadsheet.current.edition[0].children[0].blur());if(!libraryBase.jspreadsheet.current.edition&&libraryBase.jspreadsheet.current.selectedCell)if(n.which==37)left.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==39)right.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==38)up.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==40)down.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==36)first.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==35)last.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==46||n.which==8)libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedRow!=null?libraryBase.jspreadsheet.current.options.allowDeleteRow!=0&&confirm(jSuites.translate("Are you sure to delete the selected rows?"))&&libraryBase.jspreadsheet.current.deleteRow():libraryBase.jspreadsheet.current.selectedHeader?libraryBase.jspreadsheet.current.options.allowDeleteColumn!=0&&confirm(jSuites.translate("Are you sure to delete the selected columns?"))&&libraryBase.jspreadsheet.current.deleteColumn():libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(f){return f.element})),""));else if(n.which==13)n.shiftKey?up.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertRow!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertRow!=0&&libraryBase.jspreadsheet.current.selectedCell[1]==libraryBase.jspreadsheet.current.options.data.length-1&&libraryBase.jspreadsheet.current.insertRow(),down.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(n.which==9)n.shiftKey?left.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertColumn!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertColumn!=0&&libraryBase.jspreadsheet.current.selectedCell[0]==libraryBase.jspreadsheet.current.options.data[0].length-1&&libraryBase.jspreadsheet.current.insertColumn(),right.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(!n.ctrlKey&&!n.metaKey||n.shiftKey){if(libraryBase.jspreadsheet.current.selectedCell&&libraryBase.jspreadsheet.current.options.editable!=0){let f=libraryBase.jspreadsheet.current.selectedCell[1],r=libraryBase.jspreadsheet.current.selectedCell[0];n.keyCode==32?(n.preventDefault(),libraryBase.jspreadsheet.current.options.columns[r].type=="checkbox"||libraryBase.jspreadsheet.current.options.columns[r].type=="radio"?setCheckRadioValue.call(libraryBase.jspreadsheet.current):openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!0,n)):n.keyCode==113?openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!1,n):n.key.length!==1&&n.key!=="Process"||n.altKey||isCtrl(n)||(openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!0,n),libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[r]&&libraryBase.jspreadsheet.current.options.columns[r].type=="calendar"&&n.preventDefault())}}else n.which==65?(selection.Ub.call(libraryBase.jspreadsheet.current),n.preventDefault()):n.which==83?(libraryBase.jspreadsheet.current.download(),n.preventDefault()):n.which==89?(libraryBase.jspreadsheet.current.redo(),n.preventDefault()):n.which==90?(libraryBase.jspreadsheet.current.undo(),n.preventDefault()):n.which==67?(copy.call(libraryBase.jspreadsheet.current,!0),n.preventDefault()):n.which==88?(libraryBase.jspreadsheet.current.options.editable!=0?cutControls():copyControls(),n.preventDefault()):n.which==86&&pasteControls();else n.target.classList.contains("jss_search")&&(libraryBase.jspreadsheet.timeControl&&clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.search(n.target.value)}),200))}},wheelControls=function(n){let f=this;f.options.lazyLoading==1&&libraryBase.jspreadsheet.timeControlLoading==null&&(libraryBase.jspreadsheet.timeControlLoading=setTimeout((function(){f.content.scrollTop+f.content.clientHeight>=f.content.scrollHeight-10?lazyLoading.p6.call(f)&&(f.content.scrollTop+f.content.clientHeight>f.content.scrollHeight-10&&(f.content.scrollTop=f.content.scrollTop-f.content.clientHeight),selection.Aq.call(f)):f.content.scrollTop<=f.content.clientHeight&&lazyLoading.G_.call(f)&&(f.content.scrollTop<10&&(f.content.scrollTop=f.content.scrollTop+f.content.clientHeight),selection.Aq.call(f)),libraryBase.jspreadsheet.timeControlLoading=null}),100))},scrollLeft=0,updateFreezePosition=function(){let n=this;scrollLeft=n.content.scrollLeft;let f=0;if(scrollLeft>50)for(let r=0;r<n.options.freezeColumns;r++){if(r>0&&(!n.options.columns||!n.options.columns[r-1]||n.options.columns[r-1].type!=="hidden")){let c;c=n.options.columns&&n.options.columns[r-1]&&n.options.columns[r-1].width!==void 0?parseInt(n.options.columns[r-1].width):n.options.defaultColWidth!==void 0?parseInt(n.options.defaultColWidth):100,f+=parseInt(c)}n.headers[r].classList.add("jss_freezed"),n.headers[r].style.left=f+"px";for(let c=0;c<n.rows.length;c++)if(n.rows[c]&&n.records[c][r]){let E=scrollLeft+(r>0?n.records[c][r-1].element.style.width:0)-51+"px";n.records[c][r].element.classList.add("jss_freezed"),n.records[c][r].element.style.left=E}}else for(let r=0;r<n.options.freezeColumns;r++){n.headers[r].classList.remove("jss_freezed"),n.headers[r].style.left="";for(let c=0;c<n.rows.length;c++)n.records[c][r]&&(n.records[c][r].element.classList.remove("jss_freezed"),n.records[c][r].element.style.left="")}selection.Aq.call(n)},scrollControls=function(n){let f=this;wheelControls.call(f),f.options.freezeColumns>0&&f.content.scrollLeft!=scrollLeft&&updateFreezePosition.call(f),f.options.lazyLoading!=1&&f.options.tableOverflow!=1||f.edition&&n.target.className.substr(0,9)!="jdropdown"&&closeEditor.call(f,f.edition[0],!0)},setEvents=function(n){destroyEvents(n),n.addEventListener("mouseup",mouseUpControls),n.addEventListener("mousedown",mouseDownControls),n.addEventListener("mousemove",mouseMoveControls),n.addEventListener("mouseover",mouseOverControls),n.addEventListener("dblclick",doubleClickControls),n.addEventListener("paste",pasteControls),n.addEventListener("contextmenu",contextMenuControls),n.addEventListener("touchstart",touchStartControls),n.addEventListener("touchend",touchEndControls),n.addEventListener("touchcancel",touchEndControls),n.addEventListener("touchmove",touchEndControls),document.addEventListener("keydown",keyDownControls)},destroyEvents=function(n){n.removeEventListener("mouseup",mouseUpControls),n.removeEventListener("mousedown",mouseDownControls),n.removeEventListener("mousemove",mouseMoveControls),n.removeEventListener("mouseover",mouseOverControls),n.removeEventListener("dblclick",doubleClickControls),n.removeEventListener("paste",pasteControls),n.removeEventListener("contextmenu",contextMenuControls),n.removeEventListener("touchstart",touchStartControls),n.removeEventListener("touchend",touchEndControls),n.removeEventListener("touchcancel",touchEndControls),document.removeEventListener("keydown",keyDownControls)};var toolbar=__webpack_require__(392),pagination=__webpack_require__(167);let setData=function(n){let f=this;if(n&&(f.options.data=n),f.options.data||(f.options.data=[]),f.options.data&&f.options.data[0]&&!Array.isArray(f.options.data[0])){n=[];for(let a=0;a<f.options.data.length;a++){let h=[];for(let u=0;u<f.options.columns.length;u++)h[u]=f.options.data[a][f.options.columns[u].name];n.push(h)}f.options.data=n}let r=0,c=0,E=f.options.columns&&f.options.columns.length||0,_=f.options.data.length,v=f.options.minDimensions[0],o=f.options.minDimensions[1],m=v>E?v:E,A=o>_?o:_;for(r=0;r<A;r++)for(c=0;c<m;c++)f.options.data[r]==null&&(f.options.data[r]=[]),f.options.data[r][c]==null&&(f.options.data[r][c]="");let T,l;for(f.rows=[],f.results=null,f.records=[],f.history=[],f.historyIndex=-1,f.tbody.innerHTML="",f.options.lazyLoading==1?(T=0,l=f.options.data.length<100?f.options.data.length:100,f.options.pagination&&(f.options.pagination=!1,console.error("Jspreadsheet: Pagination will be disable due the lazyLoading"))):f.options.pagination?(f.pageNumber||(f.pageNumber=0),f.options.pagination,T=f.options.pagination*f.pageNumber,l=f.options.pagination*f.pageNumber+f.options.pagination,f.options.data.length<l&&(l=f.options.data.length)):(T=0,l=f.options.data.length),r=0;r<f.options.data.length;r++){let a=createRow.call(f,r,f.options.data[r]);r>=T&&r<l&&f.tbody.appendChild(a.element)}if(f.options.lazyLoading==1||f.options.pagination&&pagination.IV.call(f),f.options.mergeCells){let a=Object.keys(f.options.mergeCells);for(let h=0;h<a.length;h++){let u=f.options.mergeCells[a[h]];merges.FU.call(f,a[h],u[0],u[1],1)}}internal.am.call(f)},getValue=function(n,f){let r=this,c,E;if(typeof n!="string")return null;c=(n=(0,internalHelpers.vu)(n,!0))[0],E=n[1];let _=null;return c!=null&&E!=null&&(r.records[E]&&r.records[E][c]&&f?_=r.records[E][c].element.innerHTML:r.options.data[E]&&r.options.data[E][c]!="undefined"&&(_=r.options.data[E][c])),_},getValueFromCoords=function(n,f,r){let c=this,E=null;return n!=null&&f!=null&&(c.records[f]&&c.records[f][n]&&r?E=c.records[f][n].element.innerHTML:c.options.data[f]&&c.options.data[f][n]!="undefined"&&(E=c.options.data[f][n])),E},setValue=function(n,f,r){let c=this,E=[];if(typeof n=="string"){let v=(0,internalHelpers.vu)(n,!0),o=v[0],m=v[1];E.push(internal.k9.call(c,o,m,f,r)),internal.xF.call(c,o,m,E)}else{let v=null,o=null;if(n&&n.getAttribute&&(v=n.getAttribute("data-x"),o=n.getAttribute("data-y")),v!=null&&o!=null)E.push(internal.k9.call(c,v,o,f,r)),internal.xF.call(c,v,o,E);else{let m=Object.keys(n);if(m.length>0)for(let A=0;A<m.length;A++){let T,l;if(typeof n[A]=="string"){let a=(0,internalHelpers.vu)(n[A],!0);T=a[0],l=a[1]}else n[A].x!=null&&n[A].y!=null?(T=n[A].x,l=n[A].y,n[A].value!=null&&(f=n[A].value)):(T=n[A].getAttribute("data-x"),l=n[A].getAttribute("data-y"));T!=null&&l!=null&&(E.push(internal.k9.call(c,T,l,f,r)),internal.xF.call(c,T,l,E))}}}utils_history.Dh.call(c,{action:"setValue",records:E,selection:c.selectedCell}),internal.am.call(c);let _=E.map((function(v){return{x:v.x,y:v.y,value:v.value,oldValue:v.oldValue}}));dispatch.A.call(c,"onafterchanges",c,_)},setValueFromCoords=function(n,f,r,c){let E=this,_=[];_.push(internal.k9.call(E,n,f,r,c)),internal.xF.call(E,n,f,_),utils_history.Dh.call(E,{action:"setValue",records:_,selection:E.selectedCell}),internal.am.call(E);let v=_.map((function(o){return{x:o.x,y:o.y,value:o.value,oldValue:o.oldValue}}));dispatch.A.call(E,"onafterchanges",E,v)},getData=function(n,f,r,c){let E=this,_=[],v=0,o=0,m=Math.max(...E.options.data.map((function(T){return T.length}))),A=E.options.data.length;for(let T=0;T<A;T++){v=0;for(let l=0;l<m;l++)n&&!E.records[T][l].element.classList.contains("highlight")||(_[o]||(_[o]=[]),_[o][v]=f?E.records[T][l].element.innerHTML:E.options.data[T][l],v++);v>0&&o++}return r?_.map((function(T){return T.join(r)})).join(`\r
`)+`\r
`:c?_.map((function(T){let l={};return T.forEach((function(a,h){l[h]=a})),l})):_},getDataFromRange=function(n,f){let r=this,c=(0,helpers.getCoordsFromRange)(n),E=[];for(let _=c[1];_<=c[3];_++){E.push([]);for(let v=c[0];v<=c[2];v++)f?E[E.length-1].push(r.records[_][v].element.innerHTML):E[E.length-1].push(r.options.data[_][v])}return E},search=function(n){let f=this;if(f.options.filters&&filter.dr.call(f),f.resetSelection(),f.pageNumber=0,f.results=[],n){f.searchInput.value!==n&&(f.searchInput.value=n);let r=function(_,v,o){for(let m=0;m<_.length;m++)if((""+_[m]).toLowerCase().search(v)>=0||(""+f.records[o][m].element.innerHTML).toLowerCase().search(v)>=0)return!0;return!1},c=function(_){f.results.indexOf(_)==-1&&f.results.push(_)},E=n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,"\\$&");E=new RegExp(E,"i"),f.options.data.forEach((function(_,v){if(r(_,E,v)){let o=merges.D0.call(f,v);if(o.length)for(let m=0;m<o.length;m++){let A=(0,internalHelpers.vu)(o[m],!0);for(let T=0;T<f.options.mergeCells[o[m]][1];T++)c(A[1]+T)}else c(v)}}))}else f.results=null;internal.hG.call(f)},resetSearch=function(){let n=this;n.searchInput.value="",n.search(""),n.results=null},getHeader=function(n){return this.headers[n].textContent},getHeaders=function(n){let f=this,r=[];for(let c=0;c<f.headers.length;c++)r.push(f.getHeader(c));return n?r:r.join(f.options.csvDelimiter)},setHeader=function(n,f){let r=this;if(r.headers[n]){let c=r.headers[n].textContent,E=r.options.columns&&r.options.columns[n]&&r.options.columns[n].title||"";f||(f=(0,helpers.getColumnName)(n)),r.headers[n].textContent=f,r.headers[n].setAttribute("title",f),r.options.columns||(r.options.columns=[]),r.options.columns[n]||(r.options.columns[n]={}),r.options.columns[n].title=f,utils_history.Dh.call(r,{action:"setHeader",column:n,oldValue:c,newValue:f}),dispatch.A.call(r,"onchangeheader",r,parseInt(n),f,E)}},getStyle=function(n,f){let r=this;if(n)return n=(0,internalHelpers.vu)(n,!0),f?r.records[n[1]][n[0]].element.style[f]:r.records[n[1]][n[0]].element.getAttribute("style");{let c={},E=r.options.data[0].length,_=r.options.data.length;for(let v=0;v<_;v++)for(let o=0;o<E;o++){let m=f?r.records[v][o].element.style[f]:r.records[v][o].element.getAttribute("style");m&&(c[(0,internalHelpers.t3)([o,v])]=m)}return c}},setStyle=function(n,f,r,c,E){let _=this,v={},o={},m=function(T,l,a){let h=(0,internalHelpers.vu)(T,!0);if(_.records[h[1]]&&_.records[h[1]][h[0]]&&(_.records[h[1]][h[0]].element.classList.contains("readonly")==0||c)){let u=_.records[h[1]][h[0]].element.style[l];u!=a||c?_.records[h[1]][h[0]].element.style[l]=a:(a="",_.records[h[1]][h[0]].element.style[l]=""),o[T]||(o[T]=[]),v[T]||(v[T]=[]),o[T].push([l+":"+u]),v[T].push([l+":"+a])}};if(f&&r)typeof n=="string"&&m(n,f,r);else{let T=Object.keys(n);for(let l=0;l<T.length;l++){let a=n[T[l]];typeof a=="string"&&(a=a.split(";"));for(let h=0;h<a.length;h++)typeof a[h]=="string"&&(a[h]=a[h].split(":")),a[h][0].trim()&&m(T[l],a[h][0].trim(),a[h][1])}}let A=Object.keys(o);for(let T=0;T<A.length;T++)o[A[T]]=o[A[T]].join(";");A=Object.keys(v);for(let T=0;T<A.length;T++)v[A[T]]=v[A[T]].join(";");E||utils_history.Dh.call(_,{action:"setStyle",oldValue:o,newValue:v}),dispatch.A.call(_,"onchangestyle",_,v)},resetStyle=function(n,f){let r=this,c=Object.keys(n);for(let E=0;E<c.length;E++){let _=(0,internalHelpers.vu)(c[E],!0);r.records[_[1]]&&r.records[_[1]][_[0]]&&r.records[_[1]][_[0]].element.setAttribute("style","")}r.setStyle(n,null,null,null,f)},download=function(n,f){let r=this;if(r.parent.config.allowExport==0)console.error("Export not allowed");else{let c="";c+=copy.call(r,!1,r.options.csvDelimiter,!0,n,!0,void 0,f);let E=new Blob(["\uFEFF"+c],{type:"text/csv;charset=utf-8;"});if(window.navigator&&window.navigator.msSaveOrOpenBlob)window.navigator.msSaveOrOpenBlob(E,(r.options.csvFileName||r.options.worksheetName)+".csv");else{let _=document.createElement("a");_.setAttribute("target","_top");let v=URL.createObjectURL(E);_.href=v,_.setAttribute("download",(r.options.csvFileName||r.options.worksheetName)+".csv"),document.body.appendChild(_),_.click(),_.parentNode.removeChild(_)}}},getComments=function(n){let f=this;if(n)return typeof n!="string"?getComments.call(f):(n=(0,internalHelpers.vu)(n,!0),f.records[n[1]][n[0]].element.getAttribute("title")||"");{let r={};for(let c=0;c<f.options.data.length;c++)for(let E=0;E<f.options.columns.length;E++){let _=f.records[c][E].element.getAttribute("title");_&&(r[(0,internalHelpers.t3)([E,c])]=_)}return r}},setComments=function(n,f){let r=this,c;c=typeof n=="string"?{[n]:f}:n;let E={};Object.entries(c).forEach((function([_,v]){let o=(0,helpers.getCoordsFromCellName)(_);E[_]=r.records[o[1]][o[0]].element.getAttribute("title"),r.records[o[1]][o[0]].element.setAttribute("title",v||""),v?(r.records[o[1]][o[0]].element.classList.add("jss_comments"),r.options.comments||(r.options.comments={}),r.options.comments[_]=v):(r.records[o[1]][o[0]].element.classList.remove("jss_comments"),r.options.comments&&r.options.comments[_]&&delete r.options.comments[_])})),utils_history.Dh.call(r,{action:"setComments",newValue:c,oldValue:E}),dispatch.A.call(r,"oncomments",r,c,E)};var orderBy=__webpack_require__(94);let getWorksheetConfig=function(){return this.options},getSpreadsheetConfig=function(){return this.config},setConfig=function(n,f){let r=this,c=Object.keys(n),E;r.parent?E=r.parent:(f=!0,E=r),c.forEach((function(_){f?(E.config[_]=n[_],_==="toolbar"&&(n[_]===!0?E.showToolbar():n[_]===!1&&E.hideToolbar())):r.options[_]=n[_]}))};var meta=__webpack_require__(654);let setReadOnly=function(n,f){let r=this,c;if(typeof n=="string"){let E=(0,helpers.getCoordsFromCellName)(n);c=r.records[E[1]][E[0]]}else{let E=parseInt(n.getAttribute("data-x")),_=parseInt(n.getAttribute("data-y"));c=r.records[_][E]}f?c.element.classList.add("readonly"):c.element.classList.remove("readonly")},isReadOnly=function(n,f){return typeof n=="string"&&f===void 0&&([n,f]=(0,helpers.getCoordsFromCellName)(n)),this.records[f][n].element.classList.contains("readonly")},setWorksheetFunctions=function(n){for(let f=0;f<worksheetPublicMethodsLength;f++){let[r,c]=worksheetPublicMethods[f];n[r]=c.bind(n)}},createTable=function(){let n=this;setWorksheetFunctions(n),n.table=document.createElement("table"),n.thead=document.createElement("thead"),n.tbody=document.createElement("tbody"),n.headers=[],n.cols=[],n.content=document.createElement("div"),n.content.classList.add("jss_content"),n.content.onscroll=function(l){scrollControls.call(n,l)},n.content.onwheel=function(l){wheelControls.call(n,l)};let f=document.createElement("div"),r=document.createElement("label");r.innerHTML=jSuites.translate("Search")+": ",f.appendChild(r),n.searchInput=document.createElement("input"),n.searchInput.classList.add("jss_search"),r.appendChild(n.searchInput),n.searchInput.onfocus=function(){n.resetSelection()};let c=document.createElement("div");if(n.options.pagination>0&&n.options.paginationOptions&&n.options.paginationOptions.length>0){n.paginationDropdown=document.createElement("select"),n.paginationDropdown.classList.add("jss_pagination_dropdown"),n.paginationDropdown.onchange=function(){n.options.pagination=parseInt(this.value),n.page(0)};for(let l=0;l<n.options.paginationOptions.length;l++){let a=document.createElement("option");a.value=n.options.paginationOptions[l],a.innerHTML=n.options.paginationOptions[l],n.paginationDropdown.appendChild(a)}n.paginationDropdown.value=n.options.pagination,c.appendChild(document.createTextNode(jSuites.translate("Show "))),c.appendChild(n.paginationDropdown),c.appendChild(document.createTextNode(jSuites.translate("entries")))}let E=document.createElement("div");E.classList.add("jss_filter"),E.appendChild(c),E.appendChild(f),n.colgroupContainer=document.createElement("colgroup");let _=document.createElement("col");if(_.setAttribute("width","50"),n.colgroupContainer.appendChild(_),n.options.nestedHeaders&&n.options.nestedHeaders.length>0&&n.options.nestedHeaders[0]&&n.options.nestedHeaders[0][0])for(let l=0;l<n.options.nestedHeaders.length;l++)n.thead.appendChild(internal.ju.call(n,n.options.nestedHeaders[l]));n.headerContainer=document.createElement("tr"),_=document.createElement("td"),_.classList.add("jss_selectall"),n.headerContainer.appendChild(_);let v=getNumberOfColumns.call(n);for(let l=0;l<v;l++)createCellHeader.call(n,l),n.headerContainer.appendChild(n.headers[l]),n.colgroupContainer.appendChild(n.cols[l].colElement);if(n.thead.appendChild(n.headerContainer),n.options.filters==1){n.filter=document.createElement("tr");let l=document.createElement("td");n.filter.appendChild(l);for(let a=0;a<n.options.columns.length;a++){let h=document.createElement("td");h.innerHTML="&nbsp;",h.setAttribute("data-x",a),h.className="jss_column_filter",n.options.columns[a].type=="hidden"&&(h.style.display="none"),n.filter.appendChild(h)}n.thead.appendChild(n.filter)}n.table=document.createElement("table"),n.table.classList.add("jss_worksheet"),n.table.setAttribute("cellpadding","0"),n.table.setAttribute("cellspacing","0"),n.table.setAttribute("unselectable","yes"),n.table.appendChild(n.colgroupContainer),n.table.appendChild(n.thead),n.table.appendChild(n.tbody),n.options.textOverflow||n.table.classList.add("jss_overflow"),n.corner=document.createElement("div"),n.corner.className="jss_corner",n.corner.setAttribute("unselectable","on"),n.corner.setAttribute("onselectstart","return false"),n.options.selectionCopy==0&&(n.corner.style.display="none"),n.textarea=document.createElement("textarea"),n.textarea.className="jss_textarea",n.textarea.id="jss_textarea",n.textarea.tabIndex="-1",n.textarea.ariaHidden="true";let o=document.createElement("a");o.setAttribute("href","https://bossanova.uk/jspreadsheet/"),n.ads=document.createElement("div"),n.ads.className="jss_about";let m=document.createElement("span");m.innerHTML="Jspreadsheet CE",o.appendChild(m),n.ads.appendChild(o),document.createElement("div").classList.add("jss_table"),n.pagination=document.createElement("div"),n.pagination.classList.add("jss_pagination");let A=document.createElement("div"),T=document.createElement("div");if(n.pagination.appendChild(A),n.pagination.appendChild(T),n.options.pagination||(n.pagination.style.display="none"),n.options.search==1&&n.element.appendChild(E),n.content.appendChild(n.table),n.content.appendChild(n.corner),n.content.appendChild(n.textarea),n.element.appendChild(n.content),n.element.appendChild(n.pagination),n.element.appendChild(n.ads),n.element.classList.add("jss_container"),n.element.jssWorksheet=n,n.element.jspreadsheet=n,n.options.tableOverflow==1&&(n.options.tableHeight&&(n.content.style["overflow-y"]="auto",n.content.style["box-shadow"]="rgb(221 221 221) 2px 2px 5px 0.1px",n.content.style.maxHeight=typeof n.options.tableHeight=="string"?n.options.tableHeight:n.options.tableHeight+"px"),n.options.tableWidth&&(n.content.style["overflow-x"]="auto",n.content.style.width=typeof n.options.tableWidth=="string"?n.options.tableWidth:n.options.tableWidth+"px")),n.options.tableOverflow!=1&&n.parent.config.toolbar&&n.element.classList.add("with-toolbar"),n.options.columnDrag!=0&&n.thead.classList.add("draggable"),n.options.columnResize!=0&&n.thead.classList.add("resizable"),n.options.rowDrag!=0&&n.tbody.classList.add("draggable"),n.options.rowResize!=0&&n.tbody.classList.add("resizable"),n.setData.call(n),n.options.style&&(n.setStyle(n.options.style,null,null,1,1),delete n.options.style),Object.defineProperty(n.options,"style",{enumerable:!0,configurable:!0,get(){return n.getStyle()}}),n.options.comments&&n.setComments(n.options.comments),n.options.classes){let l=Object.keys(n.options.classes);for(let a=0;a<l.length;a++){let h=(0,internalHelpers.vu)(l[a],!0);n.records[h[1]][h[0]].element.classList.add(n.options.classes[l[a]])}}},prepareTable=function(){let n=this;n.options.lazyLoading==1&&n.options.tableOverflow!=1&&n.parent.config.fullscreen!=1&&(console.error("Jspreadsheet: The lazyloading only works when tableOverflow = yes or fullscreen = yes"),n.options.lazyLoading=!1),n.options.columns||(n.options.columns=[]);let f,r=n.options.columns.length;if(n.options.data&&n.options.data[0]!==void 0)if(Array.isArray(n.options.data[0])){let E=n.options.data[0].length;E>r&&(r=E)}else f=Object.keys(n.options.data[0]),f.length>r&&(r=f.length);n.options.minDimensions||(n.options.minDimensions=[0,0]),n.options.minDimensions[0]>r&&(r=n.options.minDimensions[0]);let c=[];for(let E=0;E<r;E++)n.options.columns[E]||(n.options.columns[E]={}),!n.options.columns[E].name&&f&&f[E]&&(n.options.columns[E].name=f[E]),n.options.columns[E].type=="dropdown"&&n.options.columns[E].url&&c.push({url:n.options.columns[E].url,index:E,method:"GET",dataType:"json",success:function(_){n.options.columns[this.index].source||(n.options.columns[this.index].source=[]);for(let v=0;v<_.length;v++)n.options.columns[this.index].source.push(_[v])}});c.length?jSuites.ajax(c,(function(){createTable.call(n)})):createTable.call(n)},getNextDefaultWorksheetName=function(n){let f=/^Sheet(\d+)$/,r=0;return n.worksheets.forEach((function(c){let E=f.exec(c.options.worksheetName);E&&(r=Math.max(r,parseInt(E[1])))})),"Sheet"+(r+1)},buildWorksheet=async function(){let n=this,f=(n.element,n.parent);typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,c]){typeof c.beforeinit=="function"&&c.beforeinit(n)})),libraryBase.jspreadsheet.current=n;let r=[];if(n.options.csv){let c=new Promise((E=>{jSuites.ajax({url:n.options.csv,method:"GET",dataType:"text",success:function(_){let v=(0,helpers.parseCSV)(_,n.options.csvDelimiter);if(n.options.csvHeaders==1&&v.length>0){let o=v.shift();if(o.length>0){n.options.columns||(n.options.columns=[]);for(let m=0;m<o.length;m++)n.options.columns[m]||(n.options.columns[m]={}),n.options.columns[m].title===void 0&&(n.options.columns[m].title=o[m])}}n.options.data=v,prepareTable.call(n),E()}})}));r.push(c)}else if(n.options.url){let c=new Promise((E=>{jSuites.ajax({url:n.options.url,method:"GET",dataType:"json",success:function(_){n.options.data=_.data?_.data:_,prepareTable.call(n),E()}})}));r.push(c)}else prepareTable.call(n);await Promise.all(r),typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,c]){typeof c.init=="function"&&c.init(n)}))},createWorksheetObj=function(n){let f=this.parent;n.worksheetName||(n.worksheetName=getNextDefaultWorksheetName(this.parent));let r={parent:f,options:n,filters:[],formula:[],history:[],selection:[],historyIndex:-1};return f.config.worksheets.push(r.options),f.worksheets.push(r),r},createWorksheet=function(n){let f=this.parent;f.creationThroughJss=!0,createWorksheetObj.call(this,n),f.element.tabs.create(n.worksheetName)},openWorksheet=function(n){this.parent.element.tabs.open(n)},deleteWorksheet=function(n){let f=this;f.parent.element.tabs.remove(n);let r=f.parent.worksheets.splice(n,1)[0];dispatch.A.call(f.parent,"ondeleteworksheet",r,n)},worksheetPublicMethods=[["selectAll",selection.Ub],["updateSelectionFromCoords",function(n,f,r,c){return selection.AH.call(this,n,f,r,c)}],["resetSelection",function(){return selection.gE.call(this)}],["getSelection",selection.Lo],["getSelected",selection.ef],["getSelectedColumns",selection.Jg],["getSelectedRows",selection.R5],["getData",getData],["setData",setData],["getValue",getValue],["getValueFromCoords",getValueFromCoords],["setValue",setValue],["setValueFromCoords",setValueFromCoords],["getWidth",getWidth],["setWidth",function(n,f){return setWidth.call(this,n,f)}],["insertRow",insertRow],["moveRow",function(n,f){return moveRow.call(this,n,f)}],["deleteRow",deleteRow],["hideRow",hideRow],["showRow",showRow],["getRowData",getRowData],["setRowData",setRowData],["getHeight",getHeight],["setHeight",function(n,f){return setHeight.call(this,n,f)}],["getMerge",merges.fd],["setMerge",function(n,f,r){return merges.FU.call(this,n,f,r)}],["destroyMerge",function(){return merges.VP.call(this)}],["removeMerge",function(n,f){return merges.Zp.call(this,n,f)}],["search",search],["resetSearch",resetSearch],["getHeader",getHeader],["getHeaders",getHeaders],["setHeader",setHeader],["getStyle",getStyle],["setStyle",function(n,f,r,c){return setStyle.call(this,n,f,r,c)}],["resetStyle",resetStyle],["insertColumn",insertColumn],["moveColumn",moveColumn],["deleteColumn",deleteColumn],["getColumnData",getColumnData],["setColumnData",setColumnData],["whichPage",pagination.ho],["page",pagination.MY],["download",download],["getComments",getComments],["setComments",setComments],["orderBy",orderBy.My],["undo",utils_history.tN],["redo",utils_history.ZS],["getCell",internal.tT],["getCellFromCoords",internal.Xr],["getLabel",internal.p9],["getConfig",getWorksheetConfig],["setConfig",setConfig],["getMeta",function(n){return meta.IQ.call(this,n)}],["setMeta",meta.iZ],["showColumn",showColumn],["hideColumn",hideColumn],["showIndex",internal.C6],["hideIndex",internal.TI],["getWorksheetActive",internal.$O],["openEditor",openEditor],["closeEditor",closeEditor],["createWorksheet",createWorksheet],["openWorksheet",openWorksheet],["deleteWorksheet",deleteWorksheet],["copy",function(n){n?cutControls():copy.call(this,!0)}],["paste",paste],["executeFormula",internal.Em],["getDataFromRange",getDataFromRange],["quantiyOfPages",pagination.$f],["getRange",selection.eO],["isSelected",selection.sp],["setReadOnly",setReadOnly],["isReadOnly",isReadOnly],["getHighlighted",selection.kV],["dispatch",dispatch.A],["down",down],["first",first],["last",last],["left",left],["right",right],["up",up],["openFilter",filter.N$],["resetFilters",filter.dr]],worksheetPublicMethodsLength=worksheetPublicMethods.length,factory=function(){},createWorksheets=async function(n,f,r){let c=f.worksheets;if(!c)throw new Error("JSS: worksheets are not defined");{let E={animation:!0,onbeforecreate:function(m,A){return A||getNextDefaultWorksheetName(n)},oncreate:function(m,A){if(n.creationThroughJss)n.creationThroughJss=!1;else{let l=m.tabs.headers.children[m.tabs.headers.children.length-2].innerHTML;createWorksheetObj.call(n.worksheets[0],{minDimensions:[10,15],worksheetName:l})}let T=n.worksheets[n.worksheets.length-1];T.element=A,buildWorksheet.call(T).then((function(){(0,toolbar.nK)(T),dispatch.A.call(T,"oncreateworksheet",T,f,n.worksheets.length-1)}))},onchange:function(m,A,T){n.worksheets.length!=0&&n.worksheets[T]&&(0,toolbar.nK)(n.worksheets[T])}};f.tabs==1?E.allowCreate=!0:E.hideHeaders=!0,E.data=[];let _=1;for(let m=0;m<c.length;m++)c[m].worksheetName||(c[m].worksheetName="Sheet"+_++),E.data.push({title:c[m].worksheetName,content:""});r.classList.add("jss_spreadsheet"),r.tabIndex=0;let v=jSuites.tabs(r,E),o=f.style;delete f.style;for(let m=0;m<c.length;m++)c[m].style&&Object.entries(c[m].style).forEach((function([A,T]){typeof T=="number"&&(c[m].style[A]=o[T])})),n.worksheets.push({parent:n,element:v.content.children[m],options:c[m],filters:[],formula:[],history:[],selection:[],historyIndex:-1}),await buildWorksheet.call(n.worksheets[m])}};factory.spreadsheet=async function(n,f,r){if(n.tagName=="TABLE"){f||(f={}),f.worksheets||(f.worksheets=[]);let E=(0,helpers.createFromTable)(n,f.worksheets[0]);f.worksheets[0]=E;let _=document.createElement("div");n.parentNode.insertBefore(_,n),n.remove(),n=_}let c={worksheets:r,config:f,element:n,el:n};return c.contextMenu=document.createElement("div"),c.contextMenu.className="jss_contextmenu",c.getWorksheetActive=internal.$O.bind(c),c.fullscreen=internal.Y5.bind(c),c.showToolbar=toolbar.ll.bind(c),c.hideToolbar=toolbar.Ar.bind(c),c.getConfig=getSpreadsheetConfig.bind(c),c.setConfig=setConfig.bind(c),c.setPlugins=function(E){c.plugins||(c.plugins={}),typeof E=="object"&&Object.entries(E).forEach((function([_,v]){c.plugins[_]=v.call(libraryBase.jspreadsheet,c,{},c.config)}))},c.setPlugins(f.plugins),await createWorksheets(c,f,n),c.element.appendChild(c.contextMenu),jSuites.contextmenu(c.contextMenu,{onclick:function(){c.contextMenu.contextmenu.close(!1)}}),c.config.fullscreen==1&&c.element.classList.add("fullscreen"),toolbar.ll.call(c),f.root?setEvents(f.root):setEvents(document),n.spreadsheet=c,c},factory.worksheet=function(n,f,r){let c={parent:n,options:{}};return r===void 0?n.worksheets.push(c):n.worksheets.splice(r,0,c),Object.assign(c.options,f),c};var utils_factory=factory;libraryBase.jspreadsheet=function(n,f){try{let r=[];return utils_factory.spreadsheet(n,f,r).then((c=>{libraryBase.jspreadsheet.spreadsheet.push(c),dispatch.A.call(c,"onload",c)})),r}catch(r){console.error(r)}},libraryBase.jspreadsheet.getWorksheetInstanceByName=function(n,f){let r=libraryBase.jspreadsheet.spreadsheet.find((c=>c.config.namespace===f));if(r)return{};if(n==null){let c=r.worksheets.map((E=>[E.options.worksheetName,E]));return Object.fromEntries(c)}return r.worksheets.find((c=>c.options.worksheetName===n))},libraryBase.jspreadsheet.setDictionary=function(n){jSuites.setDictionary(n)},libraryBase.jspreadsheet.destroy=function(n,f){if(n.spreadsheet){let r=libraryBase.jspreadsheet.spreadsheet.indexOf(n.spreadsheet);libraryBase.jspreadsheet.spreadsheet.splice(r,1);let c=n.spreadsheet.config.root||document;n.spreadsheet=null,n.innerHTML="",f&&destroyEvents(c)}},libraryBase.jspreadsheet.destroyAll=function(){for(let n=0;n<libraryBase.jspreadsheet.spreadsheet.length;n++){let f=libraryBase.jspreadsheet.spreadsheet[n];libraryBase.jspreadsheet.destroy(f.element)}},libraryBase.jspreadsheet.current=null,libraryBase.jspreadsheet.spreadsheet=[],libraryBase.jspreadsheet.helpers={},libraryBase.jspreadsheet.version=function(){return version},Object.entries(helpers).forEach((([n,f])=>{libraryBase.jspreadsheet.helpers[n]=f}));var src=libraryBase.jspreadsheet;jspreadsheet=__webpack_exports__.default})(),jspreadsheet}))});var Vn,Pn=zt(()=>{Vn=`:root {\r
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
}`});var Wn,Un=zt(()=>{Wn=`.jss_worksheet > thead > tr > td\r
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
}`});var qn,Yn=zt(()=>{qn=`:root {\r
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
`+Lo,document.head.appendChild(Nt))}function No(){--Kn===0&&Nt&&(Nt.remove(),Nt=null)}function _o(){Gn||(Gn=!0,en.default.setDictionary(Xn))}function To(n){let f=30,r=10;for(let E of Object.keys(n.cells??{})){let _=wt(E);_&&(r=Math.max(r,_[0]+2),f=Math.max(f,_[1]+5))}let c=Array.from({length:f},()=>Array(r).fill(""));for(let[E,_]of Object.entries(n.cells??{})){let v=wt(E);v&&(c[v[1]][v[0]]=_)}return{data:c,cols:r}}function Zn(n){let{data:f,cols:r}=To(n);return{worksheetName:n.name,data:f,minDimensions:[r,f.length],columns:Array.from({length:r},(c,E)=>({width:Number(n.widths?.[E])||110,align:"left"})),style:{...n.styles??{}},allowComments:!1}}function Do(n){let f=[];for(let r of n.spreadsheet?.worksheets??[]){let c={};(r.getData(!1,!1)??[]).forEach((m,A)=>m.forEach((T,l)=>{T!==""&&T!=null&&(c[Pt(l,A)]=String(T))}));let _={};for(let[m,A]of Object.entries(r.getStyle()??{}))A&&A.trim()&&(_[m]=A);let v={},o=r.getWidth();(Array.isArray(o)?o:[]).forEach((m,A)=>{Number(m)&&Number(m)!==110&&(v[A]=Number(m))}),f.push({name:r.options.worksheetName,cells:c,styles:_,widths:v})}return{sheets:f}}function Cn(n,f){let r=[],c=new Set([...(n?.sheets??[]).map(E=>E.name),...(f?.sheets??[]).map(E=>E.name)]);for(let E of c){let _=n?.sheets?.find(o=>o.name===E),v=f?.sheets?.find(o=>o.name===E);if(!v){r.push({kind:"dropsheet",sheet:E});continue}for(let o of["cells","styles","widths"]){let m=o==="cells"?"cell":o==="styles"?"style":"width",A=_?.[o]??{},T=v[o]??{};for(let l of new Set([...Object.keys(A),...Object.keys(T)]))A[l]!==T[l]&&r.push({kind:m,sheet:E,key:l,value:T[l]??""})}_||r.push({kind:"cell",sheet:E,key:"__new",value:""})}return r}function So(n,{book:f,onChange:r}){_o(),Io();let c=document.createElement("div");c.className="uds-sheet";let E=document.createElement("div");c.appendChild(E),n.appendChild(c);let _=!1,v=f,o=0,m=null,A=()=>{_||(clearTimeout(o),o=setTimeout(()=>{let u=Do(E),g=Cn(v,u).filter(b=>b.key!=="__new");!g.length&&u.sheets.length===v.sheets.length||(v=u,r?.(u,g))},150))},T=new Set(["onafterchanges","onchangestyle","onresizecolumn","oninsertrow","ondeleterow","oninsertcolumn","ondeletecolumn","oncreateworksheet","ondeleteworksheet","onrenameworksheet","onmoverow","onmovecolumn","onsort","onundo","onredo","onpaste"]);function l(u){E.innerHTML="",(0,en.default)(E,{tabs:!0,toolbar:!1,worksheets:(u.sheets?.length?u.sheets:[{name:"Tabelle1",cells:{}}]).map(Zn),contextMenu:(g,b,w,j,L,I)=>{let k=W=>Xn[W]??W;if(I==="tabs")return[];let O=[];return(w!=null||I==="cell"||I==="row")&&(O.push({title:k("Insert a new row before"),onclick:()=>g.insertRow(1,Number(w??0),!0)}),O.push({title:k("Insert a new row after"),onclick:()=>g.insertRow(1,Number(w??0))})),b!=null&&(O.push({title:k("Insert a new column before"),onclick:()=>g.insertColumn(1,Number(b),!0)}),O.push({title:k("Insert a new column after"),onclick:()=>g.insertColumn(1,Number(b))})),O.length&&O.push({type:"line"}),w!=null&&O.push({title:k("Delete selected rows"),onclick:()=>{let W=g.getSelectedRows();g.deleteRow(Math.min(...W.length?W:[Number(w)]),Math.max(1,W.length))}}),b!=null&&O.push({title:k("Delete selected columns"),onclick:()=>{let W=g.getSelectedColumns();g.deleteColumn(Math.min(...W.length?W:[Number(b)]),Math.max(1,W.length))}}),b!=null&&I==="header"&&(O.push({type:"line"}),O.push({title:k("Order ascending"),onclick:()=>g.orderBy(Number(b),0)}),O.push({title:k("Order descending"),onclick:()=>g.orderBy(Number(b),1)})),O},onevent:(g,b,w,j,L,I)=>{g==="onselection"&&(m={ws:b,x1:Math.min(w,L),y1:Math.min(j,I),x2:Math.max(w,L),y2:Math.max(j,I)}),T.has(g)&&A()}})}l(f);let a=()=>{let u=E.spreadsheet?.worksheets??[],g=E.spreadsheet?.getWorksheetActive?.()??0;return u[g]??u[0]};function h(u,g,b){let w=m;if(!w||!E.spreadsheet?.worksheets?.includes(w.ws))return;let j=w.ws,L=j.getStyle([w.x1,w.y1],u),I=b&&L===g?"":g,k={};for(let O=w.y1;O<=w.y2;O++)for(let W=w.x1;W<=w.x2;W++){let P=Pt(W,O),oe=String(j.getStyle(P)??"").split(";").map(fe=>fe.trim()).filter(fe=>fe&&!fe.startsWith(u+":"));I&&oe.push(`${u}: ${I}`),k[P]=oe.join("; ")}j.resetStyle(Object.fromEntries(Object.keys(k).map(O=>[O,""])),!0),j.setStyle(k,null,null,!0),j.updateSelectionFromCoords?.(w.x1,w.y1,w.x2,w.y2),A()}return{exec(u,g){let b=a();if(b)if(u==="bold")h("font-weight","bold",!0);else if(u==="italic")h("font-style","italic",!0);else if(u==="align")h("text-align",g);else if(u==="addRow")b.insertRow(1);else if(u==="addColumn")b.insertColumn(1);else if(u==="addSheet"){let w=new Set((E.spreadsheet.worksheets??[]).map(L=>L.options.worksheetName)),j=w.size+1;for(;w.has("Tabelle"+j);)j++;b.createWorksheet(Zn({name:"Tabelle"+j,cells:{}})),A()}else if(u==="renameSheet"&&g){let w=E.spreadsheet.getWorksheetActive();if((E.spreadsheet.worksheets??[]).some((I,k)=>k!==w&&I.options.worksheetName===g))return!1;b.options.worksheetName=g;let L=E.querySelector(".jtabs-headers")?.children?.[w];L&&(L.textContent=g),A()}else u==="deleteSheet"&&(E.spreadsheet.worksheets??[]).length>1&&(b.deleteWorksheet(E.spreadsheet.getWorksheetActive()),A())},activeSheetName:()=>a()?.options?.worksheetName??"",sheetCount:()=>(E.spreadsheet?.worksheets??[]).length,update(u){let g=E.spreadsheet?.worksheets??[],b=g.length===u.sheets.length&&u.sheets.every((w,j)=>g[j]?.options.worksheetName===w.name);_=!0;try{if(b)for(let w of Cn(v,u)){let j=g[u.sheets.findIndex(L=>L.name===w.sheet)];if(j)if(w.kind==="cell"){let L=wt(w.key);if(!L)continue;for(;j.options.data.length<=L[1];)j.insertRow(1);for(;(j.options.data[0]?.length??0)<=L[0];)j.insertColumn(1);j.setValueFromCoords(L[0],L[1],w.value??"",!0)}else w.kind==="style"?(j.resetStyle({[w.key]:""},!0),w.value&&j.setStyle({[w.key]:w.value},null,null,!0)):w.kind==="width"&&j.setWidth(Number(w.key),Number(w.value)||110)}else{let w=E.spreadsheet?.getWorksheetActive?.()??0;l(u),E.spreadsheet?.openWorksheet?.(Math.min(w,u.sheets.length-1))}}finally{_=!1}v=u},destroy(){clearTimeout(o);try{en.default.destroy(E)}catch{}c.remove(),No()}}}var en,Xn,Lo,Kn,Nt,Gn,Qn=zt(()=>{en=yo(Fn());Pn();Un();Yn();vn();Xn={Copy:"Kopieren",Paste:"Einf\xFCgen","Insert a new column before":"Spalte links einf\xFCgen","Insert a new column after":"Spalte rechts einf\xFCgen","Insert a new row before":"Zeile oberhalb einf\xFCgen","Insert a new row after":"Zeile unterhalb einf\xFCgen","Delete selected columns":"Ausgew\xE4hlte Spalten l\xF6schen","Delete selected rows":"Ausgew\xE4hlte Zeilen l\xF6schen","Order ascending":"Aufsteigend sortieren","Order descending":"Absteigend sortieren","No records found":"Keine Eintr\xE4ge",Search:"Suchen"},Lo=`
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
`,Kn=0,Nt=null;Gn=!1});vn();function Rn(n){let f=n.react,r=f.createElement,c=n.reflect?.get?.("ui"),E=j=>c?.Button?r(c.Button,j):r("button",{type:j.type??"button",disabled:j.disabled||j.loading,onClick:j.onClick,title:j.title,"aria-label":j["aria-label"]},j.children),_=j=>c?.Input?r(c.Input,j):r("input",{value:j.value,placeholder:j.placeholder,maxLength:j.maxLength,onChange:L=>j.onValueChange?.(L.target.value),"aria-label":j["aria-label"]}),v=({label:j,children:L})=>c?.Field?r(c.Field,{label:j},L):r("label",{style:{display:"grid",gap:"4px"}},j,L),o={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},m={color:"var(--text-secondary, inherit)"};async function A(){let j=n.relay.snapshot()?.session,L=j?.channels;if(!L?.list||!L.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");L.ensureList();let I=L.list();for(let q=0;q<50&&I.status!=="ready"&&I.status!=="error";q++)await new Promise(me=>setTimeout(me,100)),I=L.list();let k=I.channels??[],O=new Map;for(let q of k){if(q.archived||q.huddle||q.pending||q.metadataPending||q.channelType==="system"||q.viewerMembership&&!q.viewerMembership.joined||q.readOnly)continue;let me=O.get(q.id);(!me||(q.lastActivityAt??0)>(me.lastActivityAt??0))&&O.set(q.id,q)}let W=[...O.values()],P=[...new Set(W.flatMap(q=>q.channelType==="dm"?q.participants??[]:[]))];if(P.length&&j.profiles?.ensure)try{await j.profiles.ensure(P)}catch{}let oe=j.profiles?.snapshot?.()??new Map,fe=q=>oe.get(q)?.name||q.slice(0,8),te=new Map(k.map(q=>[q.id,q.name])),pe=W.map(q=>{let me=q.channelType==="dm";return{id:q.id,dm:me,name:me?q.participants?.length?q.participants.map(fe).join(", "):"Notizen an mich":q.name,type:q.channelType??"stream",private:!!(q.private||q.visibility==="private"),members:q.members?.length,last:q.lastActivityAt??q.updatedAt??q.createdAt??0,parent:q.parentChannelId?te.get(q.parentChannelId):void 0}}),ie=new Map,ee=q=>T(q)+"\0"+q.type;for(let q of pe)ie.set(ee(q),(ie.get(ee(q))??0)+1);for(let q of pe)q.twin=ie.get(ee(q))>1;return pe.sort((q,me)=>q.dm-me.dm||q.name.localeCompare(me.name,"de"))}let T=j=>j?(j.dm||j.special?"":"#")+j.name:"",l={stream:"Kanal",forum:"Forum",dm:"Direktnachricht",solo:"Solo-Chat"};function a(j){if(!j)return"";let L=Math.floor((Date.now()/1e3-j)/86400);return L<1?"heute aktiv":L<2?"gestern aktiv":L<30?`vor ${L} Tagen aktiv`:"aktiv "+new Date(j*1e3).toLocaleDateString("de-DE")}let h=j=>j.special?j.hint??"":[l[j.type]??j.type,j.private&&!j.dm?"privat":"",j.parent?"in #"+j.parent:"",j.members&&!j.dm?`${j.members} Mitglieder`:"",a(j.last),j.twin?"ID "+j.id.slice(0,8):""].filter(Boolean).join(" \xB7 "),u={recent:"Zuletzt aktiv",name:"Name A\u2013Z"};function g({channels:j,value:L,onChange:I}){let[k,O]=f.useState(!1),[W,P]=f.useState(""),[oe,fe]=f.useState("recent"),[te,pe]=f.useState(0),ie=j.find(F=>F.id===L),ee=W.toLowerCase().split(/\s+/).filter(Boolean),q=j.filter(F=>ee.every(be=>(F.name+" "+h(F)).toLowerCase().includes(be))).sort(oe==="recent"?(F,be)=>be.last-F.last||F.name.localeCompare(be.name,"de"):(F,be)=>F.dm-be.dm||F.name.localeCompare(be.name,"de")).sort((F,be)=>!!be.special-!!F.special);f.useEffect(()=>{pe(0)},[W,oe,k]);let me=F=>{I(F.id),O(!1),P("")},De=F=>{F.key==="ArrowDown"?(F.preventDefault(),pe(be=>Math.min(be+1,q.length-1))):F.key==="ArrowUp"?(F.preventDefault(),pe(be=>Math.max(be-1,0))):F.key==="Enter"&&q[te]&&(F.preventDefault(),me(q[te]))},ve=(F,be)=>r("button",{key:F.id,type:"button",role:"option","aria-selected":F.id===L,onClick:()=>me(F),onMouseEnter:()=>pe(be),style:{textAlign:"left",display:"grid",gap:"1px",width:"100%",padding:"var(--space-2, 8px) var(--space-3, 12px)",border:0,borderRadius:"var(--radius-control, 8px)",font:"inherit",color:"inherit",cursor:"pointer",background:be===te?"var(--surface-hover, rgba(127,127,127,.14))":"transparent"}},r("span",{style:{fontWeight:F.id===L?600:500}},T(F)+(F.id===L?"  \u2713":"")),r("span",{style:{...m,fontSize:"var(--text-body-sm, 13px)"}},h(F))),Me=r("div",{style:{display:"grid",gap:"var(--space-3, 12px)"},onKeyDown:De},r("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"}},r("div",{style:{flex:1}},r(_,{value:W,onValueChange:P,placeholder:"Kanal suchen \u2026","aria-label":"Kanal suchen"})),c?.Menu?r(c.Menu,{label:u[oe],align:"end",items:Object.entries(u).map(([F,be])=>({label:be,onSelect:()=>fe(F)}))}):r("select",{value:oe,onChange:F=>fe(F.target.value),"aria-label":"Sortierung"},...Object.entries(u).map(([F,be])=>r("option",{key:F,value:F},be)))),r("div",{role:"listbox","aria-label":"Kan\xE4le",style:{display:"grid",gap:"2px",maxHeight:"min(52vh, 420px)",overflowY:"auto",margin:"0 calc(-1 * var(--space-2, 8px))",padding:"0 var(--space-2, 8px)"}},...q.map(ve),q.length?null:r("p",{style:{margin:"var(--space-2, 8px) 0",...m}},"Kein Kanal passt zur Suche.")),r("span",{style:{...m,fontSize:"var(--text-body-sm, 13px)"}},`${q.filter(F=>!F.special).length} von ${j.filter(F=>!F.special).length} Kan\xE4len`)),Ue=r(E,{variant:"subtle",disabled:!j.length,onClick:()=>O(!0),"aria-label":"Kanal w\xE4hlen"},ie?T(ie):"Kanal w\xE4hlen \u2026");return c?.Dialog?r(f.Fragment,null,Ue,r(c.Dialog,{open:k,onOpenChange:F=>{O(F),F||P("")},title:"Kanal w\xE4hlen",description:"Nur Kan\xE4le, in denen du Mitglied bist. Archivierte erscheinen nicht.",dismissOnOutsideClick:!0},Me)):r("select",{value:L??"",onChange:F=>I(F.target.value),"aria-label":"Kanal"},r("option",{value:""},"Kanal w\xE4hlen \u2026"),...j.map(F=>r("option",{key:F.id,value:F.id},T(F)+(F.twin?" ("+h(F)+")":""))))}function b(j,L){let[I,k]=f.useState(!1);f.useEffect(()=>{if(!I)return;let oe=te=>{te.key==="Escape"&&!document.fullscreenElement&&!L.current?.contains(te.target)&&k(!1)},fe=()=>{document.fullscreenElement||k(!1)};return document.addEventListener("keydown",oe),document.addEventListener("fullscreenchange",fe),()=>{document.removeEventListener("keydown",oe),document.removeEventListener("fullscreenchange",fe)}},[I]);let O=()=>{if(I){k(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}k(!0),j.current?.requestFullscreen?.().catch(()=>{})},W=I?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-base, Canvas)",color:"var(--text-primary, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:"70vh"},P=r(E,{variant:"ghost",size:"sm",onClick:O,title:I?"Vollbild beenden (Esc)":"Vollbild"},I?"Vollbild beenden":"Vollbild");return{full:I,style:W,button:P}}function w(j){return function(){let[I,k]=f.useState([]),[O,W]=f.useState(""),[P,oe]=f.useState([]),[fe,te]=f.useState(null),[pe,ie]=f.useState(""),[ee,q]=f.useState(!1),[me,De]=f.useState(""),ve=f.useCallback(async()=>{ie(""),q(!0);try{let be=await A();k(be),oe(await j.list(be.map(Be=>Be.id)))}catch(be){ie(String(be?.message??be))}finally{q(!1)}},[]);f.useEffect(()=>{ve()},[ve]);async function Me(be){if(be?.preventDefault?.(),ie(""),!O)return ie("Bitte zuerst einen Kanal w\xE4hlen.");q(!0);try{let Be=await j.create(O,me.trim()||j.placeholder);De(""),te({channel:Be.channel,id:Be.id})}catch(Be){ie(String(Be?.message??Be))}finally{q(!1)}}if(fe)return r(j.Open,{...fe,onBack:()=>{te(null),ve()}});let Ue=be=>I.find(Be=>Be.id===be),F=r(g,{channels:I,value:O,onChange:W});return r("section",{style:{padding:"var(--space-panel-inset, 24px)",display:"grid",gap:"var(--space-4, 16px)",maxWidth:"760px"}},r("div",{style:{display:"grid",gap:"var(--space-1, 4px)"}},r("h1",{style:{margin:0,fontSize:"var(--text-title, 24px)",lineHeight:"var(--text-title--line-height, 1.3)",fontWeight:"var(--text-title--font-weight, 600)"}},j.title),r("p",{style:{margin:0,...m}},j.intro)),r("form",{onSubmit:Me,style:{...o,cursor:"default",gap:"var(--space-3, 12px)"}},r("strong",null,"Neu: "+j.noun),r("div",{style:{display:"flex",gap:"var(--space-2, 8px)",flexWrap:"wrap",alignItems:"center"}},r("span",{style:m},"in"),F),r(v,{label:"Titel"},r(_,{value:me,placeholder:j.placeholder,onValueChange:De,maxLength:120})),r("div",null,r(E,{type:"submit",variant:"prominent",disabled:!O,loading:ee},"Anlegen"))),pe?r("p",{role:"alert",style:{margin:0,color:"var(--text-danger, #c00)"}},pe):null,r("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"}},r("h2",{style:{margin:0,fontSize:"var(--text-heading, 18px)",lineHeight:"var(--text-heading--line-height, 1.3)",fontWeight:"var(--text-heading--font-weight, 600)"}},"Vorhanden"),r(E,{variant:"ghost",size:"sm",onClick:ve,loading:ee},"Aktualisieren")),!ee&&!P.length?r("p",{style:{margin:0,...m}},"Noch nichts angelegt."):null,r("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},...P.map(be=>r("button",{key:be.id,type:"button",style:o,onClick:()=>te({channel:be.channel,id:be.id})},r("strong",null,be.title),r("span",{style:{...m,fontSize:"var(--text-body-sm, 13px)"}},`${T(Ue(be.channel))||be.channel.slice(0,8)} \xB7 ${new Date(be.updatedAt*1e3).toLocaleString("de-DE")}`)))))}}return{h:r,ui:c,Btn:E,TextInput:_,FieldBox:v,card:o,muted:m,channels:A,label:T,hint:h,ChannelPicker:g,useFullscreen:b,ArtifactPage:w}}var Jo=["react","pages","panels","agents","relay"],$n=/^uds-sheet:([0-9a-f-]{36})\/([0-9a-f-]{36})$/,er=(n,f)=>`uds-sheet:${n}/${f}`,Oo="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E",Bo=null,Ro=()=>Bo??=(Qn(),xo(Jn));function Qo(n){let f=n.react,r=Rn(n),{h:c,Btn:E,TextInput:_,muted:v}=r,o=bn(()=>n.relay.snapshot()?.session),m=b=>bn(()=>(n.agents.relay?.(b?.key)?.snapshot()??n.relay.snapshot())?.session);function A({channel:b,id:w,onBack:j}){let L=f.useRef(null),I=f.useRef(null),k=f.useRef(null),[O,W]=f.useState("L\xE4dt \u2026"),[P,oe]=f.useState(""),[fe,te]=f.useState(null),[,pe]=f.useState(0),ie=r.useFullscreen(I,L);f.useEffect(()=>{let ve=!0,Me=null,Ue=null,F=null,be=null,Be=[],$e=!1,ke=0,Ae=new AbortController;async function ze(){if(!be||$e||!Ue)return;$e=!0;let Ve=be,Ze=Be;be=null,Be=[],W("Speichert \u2026");try{let et=await o.save(Ue,Ve,Ze,Ae.signal);Ue=et.sheet,F=et.book,et.merged&&Me?.update(F),ve&&W("Gespeichert")}catch(et){ve&&W("Fehler beim Speichern: "+(et?.message??et)),be=be??Ve,Be=[...Ze,...Be]}finally{$e=!1,be&&_e()}}function _e(){clearTimeout(ke),ke=setTimeout(ze,1e3)}async function Re(){if(!(!ve||be||$e||!Ue))try{let Ve=await o.get(b,w,Ae.signal);Ve&&Ve.revision!==Ue.revision&&!be&&!$e&&(Ue=Ve,F=Ve.book,Me?.update(F),oe(Ve.title),pe(Ze=>Ze+1))}catch{}}(async()=>{try{let Ve=await o.get(b,w,Ae.signal);if(!ve)return;if(!Ve){W("Tabelle nicht gefunden oder kein Zugriff.");return}Ue=Ve,F=Ve.book,oe(Ve.title),Me=Ro().mount(L.current,{book:F,onChange:(Ze,et)=>{F=Ze,be=Ze,Be.push(...et),W("Ungespeichert \u2026"),_e(),pe(ct=>ct+1)}}),k.current=Me,W("Gespeichert"),pe(Ze=>Ze+1)}catch(Ve){ve&&W("Fehler: "+(Ve?.message??Ve))}})();let We=setInterval(Re,5e3);return()=>{ve=!1,clearInterval(We),clearTimeout(ke),be&&Ue&&!$e&&o.save(Ue,be,Be).catch(()=>{}),Ae.abort(),Me?.destroy(),k.current=null}},[b,w]);let ee=(ve,Me)=>()=>{k.current?.exec(ve,Me),pe(Ue=>Ue+1)},q=(ve,Me,Ue,F)=>c(E,{variant:"ghost",size:"sm",onClick:ee(Me,Ue),disabled:!k.current,...F},ve),me=()=>c("span",{"aria-hidden":!0,style:{width:1,alignSelf:"stretch",background:"var(--border-standard, #ccc)",margin:"4px 2px"}}),De=fe!==null?c("form",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"},onSubmit:ve=>{ve.preventDefault();let Me=fe.trim();Me&&k.current?.exec("renameSheet",Me)!==!1&&te(null)}},c(_,{value:fe,onValueChange:te,"aria-label":"Name des Blatts",maxLength:40}),c(E,{type:"submit",size:"sm",variant:"prominent"},"Umbenennen"),c(E,{size:"sm",variant:"ghost",onClick:()=>te(null)},"Abbrechen")):null;return c("div",{ref:I,style:ie.style},c("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center",padding:"var(--space-2) var(--space-4, 16px)"}},j&&!ie.full?c(E,{variant:"ghost",size:"sm",onClick:j},"\u2190 Zur\xFCck"):null,c("strong",null,P||"Tabelle"),c("span",{style:{marginLeft:"auto",...v}},O),ie.button),c("div",{role:"toolbar","aria-label":"Tabelle bearbeiten",style:{display:"flex",gap:"2px",alignItems:"center",flexWrap:"wrap",padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},q(c("b",null,"F"),"bold",null,{title:"Fett","aria-label":"Fett"}),q(c("i",null,"K"),"italic",null,{title:"Kursiv","aria-label":"Kursiv"}),me(),q("Links","align","left",{title:"Linksb\xFCndig"}),q("Mitte","align","center",{title:"Zentriert"}),q("Rechts","align","right",{title:"Rechtsb\xFCndig"}),me(),q("+ Zeile","addRow"),q("+ Spalte","addColumn"),me(),q("+ Blatt","addSheet"),c(E,{variant:"ghost",size:"sm",disabled:!k.current,onClick:()=>te(k.current?.activeSheetName()??"")},"Blatt umbenennen"),q("Blatt l\xF6schen","deleteSheet",null,{disabled:!k.current||(k.current?.sheetCount?.()??1)<2})),De?c("div",{style:{padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},De):null,c("div",{ref:L,style:{position:"relative",flex:1,minHeight:ie.full?0:"60vh",overflow:"auto",padding:"0 var(--space-4, 16px) var(--space-4, 16px)"}}))}let T=r.ArtifactPage({title:"Tabellen",intro:"Tabellen geh\xF6ren zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents. Formeln wie =SUM(A1:A5) funktionieren.",noun:"Tabelle",placeholder:"Neue Tabelle",list:b=>o.list(b),create:(b,w)=>o.create(b,w),Open:A});n.pages.register({id:"main",title:"Tabellen",primary:!0,placement:"dock",icon:Oo,component:T}),n.panels.register({id:"sheet",title:"Tabelle",inline:!1,keepOpen:!0,matches:b=>typeof b=="string"&&$n.test(b),component:({target:b})=>{let[,w,j]=$n.exec(b);return c(A,{channel:w,id:j})}});let l=b=>JSON.stringify(b,null,2),a=(b,w)=>{let j=b?.[w];if(typeof j!="string"||!j.trim())throw new Error(`${w} fehlt`);return j.trim()},h=(b,w)=>{let j=typeof b?.channel=="string"&&b.channel.trim()||w?.channel;if(!j)throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");return j},u=(b,w="A1")=>{let[j,L]=wt(w)??[0,0],I={};return(b??[]).forEach((k,O)=>(Array.isArray(k)?k:[k]).forEach((W,P)=>{W!==""&&W!=null&&(I[Pt(j+P,L+O)]=String(W))})),I},g=b=>{let w=0,j=0;for(let I of Object.keys(b.cells??{})){let k=wt(I);k&&(j=Math.max(j,k[0]+1),w=Math.max(w,k[1]+1))}let L=Array.from({length:w},()=>Array(j).fill(""));for(let[I,k]of Object.entries(b.cells??{})){let O=wt(I);O&&(L[O[1]][O[0]]=k)}return L};n.agents.addInstructions({id:"usage",text:"Tabellen (wie Excel) geh\xF6ren zu einem Kanal. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUM(A1:A5)), neben dem Chat \xF6ffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen."}),n.agents.addTool({name:"sheet_list",description:"Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel und letzter \xC4nderung.",inputSchema:{type:"object",properties:{channel:{type:"string"}},additionalProperties:!1},async call(b,w,j){let L=await m(b).list([h(j,w)],b?.signal);return l(L.map(I=>({id:I.id,title:I.title,updated:new Date(I.updatedAt*1e3).toISOString()})))}}),n.agents.addTool({name:"sheet_create",description:'Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [["Name","Betrag"],["Miete","900"],["Summe","=SUM(B2:B2)"]]. Liefert die id.',inputSchema:{type:"object",properties:{title:{type:"string"},channel:{type:"string"},sheet:{type:"string",description:"Name des ersten Blatts, Standard Tabelle1."},rows:{type:"array",items:{type:"array",items:{}}}},required:["title"],additionalProperties:!1},async call(b,w,j){let L=Ft();j.sheet&&(L.sheets[0].name=String(j.sheet).slice(0,40)),L.sheets[0].cells=u(j.rows);let I=await m(b).create(h(j,w),a(j,"title"),L,b?.signal);return l({id:I.id,title:I.title,channel:I.channel,target:er(I.channel,I.id)})}}),n.agents.addTool({name:"sheet_get",description:"Lies eine Tabelle: pro Blatt die Zeilen als Liste (Formeln als =\u2026, nicht berechnet).",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,j){let L=await m(b).get(h(j,w),a(j,"id"),b?.signal);if(!L)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");return l({id:L.id,title:L.title,sheets:L.book.sheets.map(I=>({name:I.name,rows:g(I)}))})}}),n.agents.addTool({name:"sheet_set_cells",description:'Setze Zellen einer Tabelle. Entweder cells {"A1":"Wert","B3":"=A1*2"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert l\xF6scht die Zelle. sheet: Blattname (Standard erstes Blatt; neues Blatt wird angelegt).',inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"},sheet:{type:"string"},cells:{type:"object",additionalProperties:{type:"string"}},rows:{type:"array",items:{type:"array",items:{}}},start:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,j){let L=m(b),I=await L.get(h(j,w),a(j,"id"),b?.signal);if(!I)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");let k=typeof j.sheet=="string"&&j.sheet.trim()||I.book.sheets[0]?.name||"Tabelle1",O={...u(j.rows,j.start||"A1"),...j.cells??{}},W=Object.keys(O).filter(fe=>!wt(fe));if(W.length)throw new Error("Ung\xFCltige Zelladressen: "+W.join(", "));let P=Object.entries(O).map(([fe,te])=>({kind:"cell",sheet:k,key:fe.toUpperCase(),value:String(te??"")}));if(!P.length)throw new Error("Keine Zellen angegeben.");let oe=await L.save(I,mn(I.book,P),P,b?.signal);return l({id:I.id,sheet:k,changed:P.length,revision:oe.sheet.revision})}}),n.agents.addTool({name:"sheet_open",description:"\xD6ffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,j){if(!w?.channel)throw new Error("Keine Unterhaltung, neben der die Tabelle aufgehen kann");return n.panels.requestOpen({target:er(h(j,w),a(j,"id")),channelId:w.channel,...w.root?{rootId:w.root}:{}})?"Neben der Unterhaltung ge\xF6ffnet.":"Nicht ge\xF6ffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App."}})}export{Qo as apply,Jo as inject};
