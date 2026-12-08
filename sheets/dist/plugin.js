var ho=Object.create;var Qt=Object.defineProperty;var go=Object.getOwnPropertyDescriptor;var mo=Object.getOwnPropertyNames;var bo=Object.getPrototypeOf,vo=Object.prototype.hasOwnProperty;var pn=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(f,r)=>(typeof require<"u"?require:f)[r]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Ht=(n,f,r)=>()=>{if(r)throw r[0];try{return n&&(f=n(n=0)),f}catch(c){throw r=[c],c}};var hn=(n,f)=>()=>{try{return f||n((f={exports:{}}).exports,f),f.exports}catch(r){throw f=0,r}},yo=(n,f)=>{for(var r in f)Qt(n,r,{get:f[r],enumerable:!0})},Sn=(n,f,r,c)=>{if(f&&typeof f=="object"||typeof f=="function")for(let E of mo(f))!vo.call(n,E)&&E!==r&&Qt(n,E,{get:()=>f[E],enumerable:!(c=go(f,E))||c.enumerable});return n};var xo=(n,f,r)=>(r=n!=null?ho(bo(n)):{},Sn(f||!n||!n.__esModule?Qt(r,"default",{value:n,enumerable:!0}):r,n)),wo=n=>Sn(Qt({},"__esModule",{value:!0}),n);function jo(n){let f="";for(let r=0;r<n.length;r+=32768)f+=String.fromCharCode(...n.subarray(r,r+32768));return btoa(f)}function Co(n){let f=atob(n),r=new Uint8Array(f.length);for(let c=0;c<f.length;c++)r[c]=f.charCodeAt(c);return r}async function Rn(n,f){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(f)).arrayBuffer())}async function On(n){let f=await Rn(new TextEncoder().encode(JSON.stringify(n)),new CompressionStream("deflate-raw")),r=JSON.stringify({v:1,enc:"deflate-b64",data:jo(f)});if(r.length>56e3)throw new Error(`Tabelle zu gro\xDF zum Speichern (${Math.round(r.length/1024)} KB, max. ${Math.round(56e3/1024)} KB).`);return r}async function Eo(n){if(!n)return Pt();let f=JSON.parse(n);return f.enc==="deflate-b64"?JSON.parse(new TextDecoder().decode(await Rn(Co(f.data),new DecompressionStream("deflate-raw")))):f.book??Pt()}function ko(n){let f="";for(n+=1;n>0;n=Math.floor((n-1)/26))f=String.fromCharCode(65+(n-1)%26)+f;return f}function Ct(n){let f=/^([A-Z]+)(\d+)$/.exec(String(n).toUpperCase().trim());if(!f)return null;let r=0;for(let c of f[1])r=r*26+(c.charCodeAt(0)-64);return[r-1,Number(f[2])-1]}function gn(n){return!n||n.kind!==45010||Ft(n,"type")!==$t||Ft(n,"op")==="delete"?null:{id:Ft(n,"d"),channel:Ft(n,"h"),title:Ft(n,"title")||"Tabelle",revision:n.id,author:n.pubkey,updatedAt:n.created_at,event:n}}function Bn(n){let f=new Map;for(let r of n){let c=gn(r);c&&(!f.has(c.id)||f.get(c.id).updatedAt<c.updatedAt)&&f.set(c.id,c)}return[...f.values()].sort((r,c)=>c.updatedAt-r.updatedAt)}function mn(n,f){let r=structuredClone(n);for(let c of f){let E=r.sheets.find(v=>v.name===c.sheet);E||(E={name:c.sheet,cells:{},styles:{},widths:{}},r.sheets.push(E));let T=c.kind==="style"?"styles":c.kind==="width"?"widths":"cells";E[T]??={},c.value===""||c.value==null?delete E[T][c.key]:E[T][c.key]=c.value}return r}function bn(n){let f=()=>{let m=n();if(!m?.snapshotRead)throw new Error("Nicht mit der Community verbunden.");return m},r=(m,A)=>f().snapshotRead(m,A?{signal:A}:{});async function c(m,A){let _=f().configArtifactWriter;if(!_)throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht m\xF6glich.");let l=A??new AbortController().signal,a=await _.sign({...m,created_at:Math.floor(Date.now()/1e3)},l);return await _.publish(a,l),a}async function E(m,A){return m.length?Bn(await r([{kinds:[45010],"#h":m,"#type":[$t],artifact:"current",limit:200}],A)):[]}async function T(m,A,_){let l=Bn(await r([{kinds:[45010],"#h":[m],"#d":[A],artifact:"current",limit:2}],_))[0];return l?{...l,book:await Eo(l.event.content)}:null}async function v(m,A,_,l){let a=await c({kind:45010,tags:[["ar","1"],["d",crypto.randomUUID()],["h",m],["type",$t],["title",A],["op","create"]],content:await On(_??Pt())},l);return gn(a)}async function o(m,A,_,l,a){let h=m,u=A;for(let g=0;g<3;g++)try{let b=await c({kind:45010,tags:[["ar","1"],["d",h.id],["h",h.channel],["type",$t],["title",a??h.title],["op","update"],["prev",h.revision]],content:await On(u)},l);return{sheet:gn(b),book:u,merged:u!==A}}catch(b){let w=String(b?.message??b);if(!/conflict|prev|current revision|stale/i.test(w)||g===2)throw b;let C=await T(h.channel,h.id,l);if(!C)throw b;h=C,u=mn(C.book,_??[])}throw new Error("Speichern fehlgeschlagen")}return{list:E,get:T,create:v,save:o}}var $t,Ft,Pt,Vt,vn=Ht(()=>{$t="uds.sheet",Ft=(n,f)=>n?.tags?.find(r=>r[0]===f)?.[1];Pt=()=>({sheets:[{name:"Tabelle1",cells:{},styles:{},widths:{}}]});Vt=(n,f)=>ko(n)+(f+1)});var Hn=hn((yn,xn)=>{(function(n,f){typeof yn=="object"&&typeof xn<"u"?xn.exports=f():typeof define=="function"&&define.amd?define(f):n.jSuites=f()})(yn,(function(){var n;return(function(){var f={195:(function(T){(function(v,o){T.exports=o()})(this,(function(){return(function(je){function o(Me,Ie){this.highOrder=Me,this.lowOrder=Ie}var m=[new o(1779033703,4089235720),new o(3144134277,2227873595),new o(1013904242,4271175723),new o(2773480762,1595750129),new o(1359893119,2917565137),new o(2600822924,725511199),new o(528734635,4215389547),new o(1541459225,327033209)],A=[new o(1116352408,3609767458),new o(1899447441,602891725),new o(3049323471,3964484399),new o(3921009573,2173295548),new o(961987163,4081628472),new o(1508970993,3053834265),new o(2453635748,2937671579),new o(2870763221,3664609560),new o(3624381080,2734883394),new o(310598401,1164996542),new o(607225278,1323610764),new o(1426881987,3590304994),new o(1925078388,4068182383),new o(2162078206,991336113),new o(2614888103,633803317),new o(3248222580,3479774868),new o(3835390401,2666613458),new o(4022224774,944711139),new o(264347078,2341262773),new o(604807628,2007800933),new o(770255983,1495990901),new o(1249150122,1856431235),new o(1555081692,3175218132),new o(1996064986,2198950837),new o(2554220882,3999719339),new o(2821834349,766784016),new o(2952996808,2566594879),new o(3210313671,3203337956),new o(3336571891,1034457026),new o(3584528711,2466948901),new o(113926993,3758326383),new o(338241895,168717936),new o(666307205,1188179964),new o(773529912,1546045734),new o(1294757372,1522805485),new o(1396182291,2643833823),new o(1695183700,2343527390),new o(1986661051,1014477480),new o(2177026350,1206759142),new o(2456956037,344077627),new o(2730485921,1290863460),new o(2820302411,3158454273),new o(3259730800,3505952657),new o(3345764771,106217008),new o(3516065817,3606008344),new o(3600352804,1432725776),new o(4094571909,1467031594),new o(275423344,851169720),new o(430227734,3100823752),new o(506948616,1363258195),new o(659060556,3750685593),new o(883997877,3785050280),new o(958139571,3318307427),new o(1322822218,3812723403),new o(1537002063,2003034995),new o(1747873779,3602036899),new o(1955562222,1575990012),new o(2024104815,1125592928),new o(2227730452,2716904306),new o(2361852424,442776044),new o(2428436474,593698344),new o(2756734187,3733110249),new o(3204031479,2999351573),new o(3329325298,3815920427),new o(3391569614,3928383900),new o(3515267271,566280711),new o(3940187606,3454069534),new o(4118630271,4000239992),new o(116418474,1914138554),new o(174292421,2731055270),new o(289380356,3203993006),new o(460393269,320620315),new o(685471733,587496836),new o(852142971,1086792851),new o(1017036298,365543100),new o(1126000580,2618297676),new o(1288033470,3409855158),new o(1501505948,4234509866),new o(1607167915,987167468),new o(1816402316,1246189591)],_=new Array(64),l,a,h,u,g,b,w,C,L,I,M,B,Y=8;function P(Me){return unescape(encodeURIComponent(Me))}function ie(Me){for(var Ie=[],Se=(1<<Y)-1,Ne=Me.length*Y,Ee=0;Ee<Ne;Ee+=Y)Ie[Ee>>5]|=(Me.charCodeAt(Ee/Y)&Se)<<32-Y-Ee%32;return Ie}function he(Me){for(var Ie="0123456789abcdef",Se="",Ne=Me.length*4,Ee,Ue=0;Ue<Ne;Ue+=1)Ee=Me[Ue>>2]>>(3-Ue%4)*8,Se+=Ie.charAt(Ee>>4&15)+Ie.charAt(Ee&15);return Se}function oe(Me,Ie){var Se,Ne,Ee,Ue;return Se=(Me.lowOrder&65535)+(Ie.lowOrder&65535),Ne=(Me.lowOrder>>>16)+(Ie.lowOrder>>>16)+(Se>>>16),Ee=(Ne&65535)<<16|Se&65535,Se=(Me.highOrder&65535)+(Ie.highOrder&65535)+(Ne>>>16),Ne=(Me.highOrder>>>16)+(Ie.highOrder>>>16)+(Se>>>16),Ue=(Ne&65535)<<16|Se&65535,new o(Ue,Ee)}function be(Me,Ie,Se,Ne){var Ee,Ue,Re,ze;return Ee=(Me.lowOrder&65535)+(Ie.lowOrder&65535)+(Se.lowOrder&65535)+(Ne.lowOrder&65535),Ue=(Me.lowOrder>>>16)+(Ie.lowOrder>>>16)+(Se.lowOrder>>>16)+(Ne.lowOrder>>>16)+(Ee>>>16),Re=(Ue&65535)<<16|Ee&65535,Ee=(Me.highOrder&65535)+(Ie.highOrder&65535)+(Se.highOrder&65535)+(Ne.highOrder&65535)+(Ue>>>16),Ue=(Me.highOrder>>>16)+(Ie.highOrder>>>16)+(Se.highOrder>>>16)+(Ne.highOrder>>>16)+(Ee>>>16),ze=(Ue&65535)<<16|Ee&65535,new o(ze,Re)}function se(Me,Ie,Se,Ne,Ee){var Ue,Re,ze,Je;return Ue=(Me.lowOrder&65535)+(Ie.lowOrder&65535)+(Se.lowOrder&65535)+(Ne.lowOrder&65535)+(Ee.lowOrder&65535),Re=(Me.lowOrder>>>16)+(Ie.lowOrder>>>16)+(Se.lowOrder>>>16)+(Ne.lowOrder>>>16)+(Ee.lowOrder>>>16)+(Ue>>>16),ze=(Re&65535)<<16|Ue&65535,Ue=(Me.highOrder&65535)+(Ie.highOrder&65535)+(Se.highOrder&65535)+(Ne.highOrder&65535)+(Ee.highOrder&65535)+(Re>>>16),Re=(Me.highOrder>>>16)+(Ie.highOrder>>>16)+(Se.highOrder>>>16)+(Ne.highOrder>>>16)+(Ee.highOrder>>>16)+(Ue>>>16),Je=(Re&65535)<<16|Ue&65535,new o(Je,ze)}function te(Me,Ie,Se){return new o(Me.highOrder&Ie.highOrder^Me.highOrder&Se.highOrder^Ie.highOrder&Se.highOrder,Me.lowOrder&Ie.lowOrder^Me.lowOrder&Se.lowOrder^Ie.lowOrder&Se.lowOrder)}function J(Me,Ie,Se){return new o(Me.highOrder&Ie.highOrder^~Me.highOrder&Se.highOrder,Me.lowOrder&Ie.lowOrder^~Me.lowOrder&Se.lowOrder)}function ee(Me,Ie){return Ie<=32?new o(Me.highOrder>>>Ie|Me.lowOrder<<32-Ie,Me.lowOrder>>>Ie|Me.highOrder<<32-Ie):new o(Me.lowOrder>>>Ie|Me.highOrder<<32-Ie,Me.highOrder>>>Ie|Me.lowOrder<<32-Ie)}function xe(Me){var Ie=ee(Me,28),Se=ee(Me,34),Ne=ee(Me,39);return new o(Ie.highOrder^Se.highOrder^Ne.highOrder,Ie.lowOrder^Se.lowOrder^Ne.lowOrder)}function pe(Me){var Ie=ee(Me,14),Se=ee(Me,18),Ne=ee(Me,41);return new o(Ie.highOrder^Se.highOrder^Ne.highOrder,Ie.lowOrder^Se.lowOrder^Ne.lowOrder)}function ke(Me){var Ie=ee(Me,1),Se=ee(Me,8),Ne=V(Me,7);return new o(Ie.highOrder^Se.highOrder^Ne.highOrder,Ie.lowOrder^Se.lowOrder^Ne.lowOrder)}function Pe(Me){var Ie=ee(Me,19),Se=ee(Me,61),Ne=V(Me,6);return new o(Ie.highOrder^Se.highOrder^Ne.highOrder,Ie.lowOrder^Se.lowOrder^Ne.lowOrder)}function V(Me,Ie){return Ie<=32?new o(Me.highOrder>>>Ie,Me.lowOrder>>>Ie|Me.highOrder<<32-Ie):new o(0,Me.highOrder<<32-Ie)}var je=P(je),Oe=je.length*Y;je=ie(je),je[Oe>>5]|=128<<24-Oe%32,je[(Oe+128>>10<<5)+31]=Oe;for(var L=0;L<je.length;L+=32){l=m[0],a=m[1],h=m[2],u=m[3],g=m[4],b=m[5],w=m[6],C=m[7];for(var I=0;I<80;I++)I<16?_[I]=new o(je[I*2+L],je[I*2+L+1]):_[I]=be(Pe(_[I-2]),_[I-7],ke(_[I-15]),_[I-16]),M=se(C,pe(g),J(g,b,w),A[I],_[I]),B=oe(xe(l),te(l,a,h)),C=w,w=b,b=g,g=oe(u,M),u=h,h=a,a=l,l=oe(M,B);m[0]=oe(l,m[0]),m[1]=oe(a,m[1]),m[2]=oe(h,m[2]),m[3]=oe(u,m[3]),m[4]=oe(g,m[4]),m[5]=oe(b,m[5]),m[6]=oe(w,m[6]),m[7]=oe(C,m[7])}for(var Ye=[],L=0;L<m.length;L++)Ye.push(m[L].highOrder),Ye.push(m[L].lowOrder);return he(Ye)})}))})},r={};function c(T){var v=r[T];if(v!==void 0)return v.exports;var o=r[T]={exports:{}};return f[T].call(o.exports,o,o.exports,c),o.exports}(function(){c.n=function(T){var v=T&&T.__esModule?function(){return T.default}:function(){return T};return c.d(v,{a:v}),v}})(),(function(){c.d=function(T,v){for(var o in v)c.o(v,o)&&!c.o(T,o)&&Object.defineProperty(T,o,{enumerable:!0,get:v[o]})}})(),(function(){c.o=function(T,v){return Object.prototype.hasOwnProperty.call(T,v)}})();var E={};(function(){"use strict";c.d(E,{default:function(){return bt}});var T=function(k){document.dictionary||(document.dictionary={});var D=null,p=null,s=Object.keys(k);for(p=0;p<s.length;p++)document.dictionary[s[p]]=k[s[p]]},v=function(k){return typeof document<"u"&&document.dictionary&&document.dictionary[k]||k},o={setDictionary:T,translate:v},A=function(k,D){if(D===!0)window.jSuitesStateControl=window.jSuitesStateControl.filter(function(s){return s!==null}),setTimeout(function(){window.jSuitesStateControl.push(k)},0);else{var p=window.jSuitesStateControl.indexOf(k);p>=0&&window.jSuitesStateControl.splice(p,1)}},_={};_.two=function(k){return k=""+k,k.length==1&&(k="0"+k),k},_.focus=function(k){if(k.textContent.length){let D=document.createRange(),p=window.getSelection(),s=k;for(;s.lastChild;)s=s.lastChild;s.nodeType===Node.TEXT_NODE?D.setStart(s,s.length):D.setStart(s,s.childNodes.length),D.collapse(!0),p.removeAllRanges(),p.addRange(D),k.scrollLeft=k.scrollWidth}},_.isNumeric=(function(k){return typeof k=="string"&&(k=k.trim()),!isNaN(k)&&k!==null&&k!==""}),_.guid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(k){var D=Math.random()*16|0,p=k=="x"?D:D&3|8;return p.toString(16)})},_.getNode=function(){var k=document.getSelection().anchorNode;return k?k.nodeType==3?k.parentNode:k:null},_.hash=function(k){var D=0,p,s;if(k.length===0)return D;for(p=0;p<k.length;p++)s=k.charCodeAt(p),s>32&&(D=(D<<5)-D+s,D|=0);return D},_.randomColor=function(k){var D=-.25,p=("#"+Math.random().toString(16).slice(2,8).toUpperCase()).replace(/[^0-9a-f]/gi,"");p.length<6&&(p=p[0]+p[0]+p[1]+p[1]+p[2]+p[2]);var s=[],H,ne;for(ne=0;ne<3;ne++)H=parseInt(p.substr(ne*2,2),16),H=Math.round(Math.min(Math.max(0,H+H*D),255)).toString(16),s.push(("00"+H).substr(H.length));return k==!0?"#"+_.two(s[0].toString(16))+_.two(s[1].toString(16))+_.two(s[2].toString(16)):s},_.getWindowWidth=function(){var k=window,D=document,p=D.documentElement,s=D.getElementsByTagName("body")[0],H=k.innerWidth||p.clientWidth||s.clientWidth;return H},_.getWindowHeight=function(){var k=window,D=document,p=D.documentElement,s=D.getElementsByTagName("body")[0],H=k.innerHeight||p.clientHeight||s.clientHeight;return H},_.getPosition=function(k){if(k.changedTouches&&k.changedTouches[0])var D=k.changedTouches[0].pageX,p=k.changedTouches[0].pageY;else var D=window.Event?k.pageX:k.clientX+(document.documentElement.scrollLeft?document.documentElement.scrollLeft:document.body.scrollLeft),p=window.Event?k.pageY:k.clientY+(document.documentElement.scrollTop?document.documentElement.scrollTop:document.body.scrollTop);return[D,p]},_.click=function(k){if(k.click)k.click();else{var D=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window});k.dispatchEvent(D)}},_.findElement=function(k,D){var p=!1;function s(H){H&&!p&&(typeof D=="function"?p=D(H):typeof D=="string"&&H.classList&&H.classList.contains(D)&&(p=H)),H.parentNode&&!p&&s(H.parentNode)}return s(k),p};var l=_;let a=function(k){return typeof k=="object"||typeof k=="function"};function h(k,D,p){if(typeof k!="string"||k.length===0)return;let s=k.split(".");if(s.length===0)return;let H=this;if(typeof D>"u"&&typeof p>"u"){for(let re=0;re<s.length;re++){let z=s[re];if(H!=null&&a(H)&&Object.prototype.hasOwnProperty.call(H,z))H=H[z];else return}return H}for(let re=0;re<s.length-1;re++){let z=s[re];if(H==null||!a(H))return console.warn(`Cannot set value: path '${k}' blocked by invalid object at '${z}'`),!1;Object.prototype.hasOwnProperty.call(H,z)&&(H[z]==null||!a(H[z]))?H[z]={}:Object.prototype.hasOwnProperty.call(H,z)||(H[z]={}),H=H[z]}let ne=s[s.length-1];return H==null||!a(H)?!1:p===!0?Object.prototype.hasOwnProperty.call(H,ne)?(delete H[ne],!0):!1:(H[ne]=D,!0)}function u(k,D){var p={};p.options={};var s={pointer:null,direction:null,ondragstart:null,ondragend:null,ondrop:null},H=null;for(var ne in s)D&&D.hasOwnProperty(ne)?p.options[ne]=D[ne]:p.options[ne]=s[ne];k.classList.add("jsorting"),k.addEventListener("dragstart",function(R){let F=R.target;if(F.nodeType===3)if(F.parentNode.getAttribute("draggable")==="true")F=F.parentNode;else{R.preventDefault(),R.stopPropagation();return}if(F.getAttribute("draggable")==="true"){let q=Array.prototype.indexOf.call(F.parentNode.children,F);H={element:F,o:q,d:q},F.style.opacity="0.25",typeof p.options.ondragstart=="function"&&p.options.ondragstart(k,F,R),R.dataTransfer.setDragImage(F,0,0)}}),k.addEventListener("dragover",function(R){if(R.preventDefault(),H&&re(R.target)&&R.target.getAttribute("draggable")=="true"&&H.element!=R.target){if(p.options.direction)var F=R.target.clientWidth/2>R.offsetX;else var F=R.target.clientHeight/2>R.offsetY;F?R.target.parentNode.insertBefore(H.element,R.target):R.target.parentNode.insertBefore(H.element,R.target.nextSibling),H.d=Array.prototype.indexOf.call(R.target.parentNode.children,H.element)}}),k.addEventListener("dragleave",function(R){R.preventDefault()}),k.addEventListener("dragend",function(R){R.preventDefault(),H&&(typeof p.options.ondragend=="function"&&p.options.ondragend(k,H.element,R),H.o<H.d?R.target.parentNode.insertBefore(H.element,R.target.parentNode.children[H.o]):R.target.parentNode.insertBefore(H.element,R.target.parentNode.children[H.o].nextSibling),H.element.style.opacity="",H=null)}),k.addEventListener("drop",function(R){R.preventDefault(),H&&(H.o!==H.d&&typeof p.options.ondrop=="function"&&p.options.ondrop(k,H.o,H.d,H.element,R.target,R),H.element.style.opacity="",H=null)});for(var re=function(R){var F=!1;function q(ce){ce.className&&ce.classList.contains("jsorting")&&(F=!0),F||q(ce.parentNode)}return q(R),F},z=0;z<k.children.length;z++)k.children[z].hasAttribute("draggable")||k.children[z].setAttribute("draggable","true");return k.val=function(){for(var R=null,F=[],q=0;q<k.children.length;q++)(R=k.children[q].getAttribute("data-id"))&&F.push(R);return F},k}function g(k,D){var p={};(!D.loadUp||typeof D.loadUp!="function")&&(D.loadUp=function(){return!1}),(!D.loadDown||typeof D.loadDown!="function")&&(D.loadDown=function(){return!1}),D.timer||(D.timer=100);var s=null,H=function(ne){if(s==null){var re=!1,z=k.scrollTop;k.scrollTop+k.clientHeight*2>=k.scrollHeight?D.loadDown()&&(z==k.scrollTop&&(k.scrollTop=k.scrollTop-k.clientHeight),re=!0):k.scrollTop<=k.clientHeight&&D.loadUp()&&(z==k.scrollTop&&(k.scrollTop=k.scrollTop+k.clientHeight),re=!0),s=setTimeout(function(){s=null},D.timer),re&&typeof D.onupdate=="function"&&D.onupdate()}};return k.onscroll=function(ne){H(ne)},k.onwheel=function(ne){H(ne)},p}function b(){var k=(function(D,p){if(Array.isArray(D)){var s={instance:[],complete:p};if(D.length>0)for(var H=0;H<D.length;H++)D[H].multiple=s,s.instance.push(k(D[H]));return s}if(D.data||(D.data={}),D.type&&(D.method=D.type),D.method||(D.method="GET"),D.dataType||(D.dataType="json"),D.data){var ne=function(ce,me){var fe=[];if(ce){var we=Object.keys(ce);if(we.length)for(var He=0;He<we.length;He++){if(me)var Be=me+"["+we[He]+"]";else var Be=we[He];if(ce[Be]instanceof FileList)fe[Be]=ce[we[He]];else if(ce[we[He]]===null||ce[we[He]]===void 0)fe[Be]="";else if(typeof ce[we[He]]=="object")for(var Fe=ne(ce[we[He]],Be),Ke=Object.keys(Fe),Ge=0;Ge<Ke.length;Ge++)fe[Ke[Ge]]=Fe[Ke[Ge]];else fe[Be]=ce[we[He]]}}return fe},re=ne(D.data),z=Object.keys(re);if(D.method=="GET"){if(z.length){for(var R=[],H=0;H<z.length;H++)R.push(z[H]+"="+encodeURIComponent(re[z[H]]));D.url.indexOf("?")<0&&(D.url+="?"),D.url+=R.join("&")}}else for(var R=new FormData,H=0;H<z.length;H++)if(re[z[H]]instanceof FileList){if(re[z[H]].length)for(var F=0;F<re[z[H]].length;F++)R.append(z[H],re[z[H]][F],re[z[H]][F].name)}else R.append(z[H],re[z[H]])}var q=new XMLHttpRequest;return q.open(D.method,D.url,!0),D.requestedWith?q.setRequestHeader("X-Requested-With",D.requestedWith):D.requestedWith!==!1&&q.setRequestHeader("X-Requested-With","XMLHttpRequest"),D.contentType&&q.setRequestHeader("Content-Type",D.contentType),D.method==="POST"?q.setRequestHeader("Accept","application/json"):D.dataType==="blob"?q.responseType="blob":D.contentType||(D.dataType==="json"?q.setRequestHeader("Content-Type","text/json"):D.dataType==="html"&&q.setRequestHeader("Content-Type","text/html")),D.cache!==!0&&(q.setRequestHeader("pragma","no-cache"),q.setRequestHeader("cache-control","no-cache")),D.withCredentials===!0&&(q.withCredentials=!0),typeof D.beforeSend=="function"&&D.beforeSend(q),typeof k.beforeSend=="function"&&k.beforeSend(q),document.ajax&&typeof document.ajax.beforeSend=="function"&&document.ajax.beforeSend(q),q.onerror=function(){D.error&&typeof D.error=="function"&&D.error({message:"Network error: Unable to reach the server.",status:0})},q.ontimeout=function(){D.error&&typeof D.error=="function"&&D.error({message:"Request timed out after "+q.timeout+"ms.",status:0})},q.onload=function(){if(q.status>=200&&q.status<300)if(D.dataType==="json")try{var ce=JSON.parse(q.responseText);D.success&&typeof D.success=="function"&&D.success(ce)}catch(fe){D.error&&typeof D.error=="function"&&D.error(fe,ce)}else{if(D.dataType==="blob")var ce=q.response;else var ce=q.responseText;D.success&&typeof D.success=="function"&&D.success(ce)}else D.error&&typeof D.error=="function"&&D.error(q.responseText,q.status);if(k.queue&&k.queue.length>0&&k.send(k.queue.shift()),k.requests&&k.requests.length){var me=k.requests.indexOf(q);if(k.requests.splice(me,1),k.requests.length||D.complete&&typeof D.complete=="function"&&D.complete(ce),D.group&&k.oncomplete&&typeof k.oncomplete[D.group]=="function"&&(k.pending(D.group)||(k.oncomplete[D.group](),k.oncomplete[D.group]=null)),D.multiple&&D.multiple.instance){var me=D.multiple.instance.indexOf(q);D.multiple.instance.splice(me,1),D.multiple.instance.length||D.multiple.complete&&typeof D.multiple.complete=="function"&&D.multiple.complete(ce)}}},q.options=D,q.data=R,D.queue===!0&&k.requests.length>0?k.queue.push(q):k.send(q),q});return k.send=function(D){D.data?Array.isArray(D.data)?D.send(D.data.join("&")):D.send(D.data):D.send(),k.requests.push(D)},k.exists=function(D,p){var s=new XMLHttpRequest;s.open("HEAD",D,!1),s.send(),s.status&&p(s.status)},k.pending=function(D){var p=0,s=k.requests;if(s&&s.length)for(var H=0;H<s.length;H++)(!D||D==s[H].options.group)&&p++;return p},k.oncomplete={},k.requests=[],k.queue=[],k}var w=b();function C(){let k={loading:{}};return k.loading.show=function(D){k.loading.element||(k.loading.element=document.createElement("div"),k.loading.element.className="jloading"),document.body.appendChild(k.loading.element),D>0&&setTimeout(function(){k.loading.hide()},D*1e3)},k.loading.hide=function(){k.loading.element&&k.loading.element.parentNode&&document.body.removeChild(k.loading.element)},k.slideLeft=function(D,p,s){p==!0?(D.classList.add("jslide-left-in"),setTimeout(function(){D.classList.remove("jslide-left-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-left-out"),setTimeout(function(){D.classList.remove("jslide-left-out"),typeof s=="function"&&s()},400))},k.slideRight=function(D,p,s){p===!0?(D.classList.add("jslide-right-in"),setTimeout(function(){D.classList.remove("jslide-right-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-right-out"),setTimeout(function(){D.classList.remove("jslide-right-out"),typeof s=="function"&&s()},400))},k.slideTop=function(D,p,s){p===!0?(D.classList.add("jslide-top-in"),setTimeout(function(){D.classList.remove("jslide-top-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-top-out"),setTimeout(function(){D.classList.remove("jslide-top-out"),typeof s=="function"&&s()},400))},k.slideBottom=function(D,p,s){p===!0?(D.classList.add("jslide-bottom-in"),setTimeout(function(){D.classList.remove("jslide-bottom-in"),typeof s=="function"&&s()},400)):(D.classList.add("jslide-bottom-out"),setTimeout(function(){D.classList.remove("jslide-bottom-out"),typeof s=="function"&&s()},100))},k.fadeIn=function(D,p){D.style.display="",D.classList.add("jfade-in"),setTimeout(function(){D.classList.remove("jfade-in"),typeof p=="function"&&p()},2e3)},k.fadeOut=function(D,p){D.classList.add("jfade-out"),setTimeout(function(){D.style.display="none",D.classList.remove("jfade-out"),typeof p=="function"&&p()},1e3)},k}var L=C();function I(){var k={};k.now=function(re,z){var R=null,F=null,q=null,ce=null,me=null,fe=null;return Array.isArray(re)?(R=re[0],F=re[1],q=re[2],ce=re[3],me=re[4],fe=re[5]):(re||(re=new Date),R=re.getFullYear(),F=re.getMonth()+1,q=re.getDate(),ce=re.getHours(),me=re.getMinutes(),fe=re.getSeconds()),z==!0?l.two(R)+"-"+l.two(F)+"-"+l.two(q):l.two(R)+"-"+l.two(F)+"-"+l.two(q)+" "+l.two(ce)+":"+l.two(me)+":"+l.two(fe)},k.toArray=function(re){var R=re.split(re.indexOf("T")!==-1?"T":" "),z=R[1],R=R[0].split("-"),F=parseInt(R[0]),q=parseInt(R[1]),ce=parseInt(R[2]),me=0,fe=0;return z&&(z=z.split(":"),me=parseInt(z[0]),fe=parseInt(z[1])),[F,q,ce,me,fe,0]};var D=Date.UTC(1900,0,0),p=Date.UTC(1900,1,29),s=864e5;k.dateToNum=function(re){typeof re=="string"&&(re=new Date(re+"  GMT+0"));var z=re.getTime();return z>=p&&(z+=s),z-=D,z/s},k.numToDate=function(re){var z=D+re*s;z>=p&&(z-=s);let R=new Date(z);var F=[R.getUTCFullYear(),R.getUTCMonth()+1,R.getUTCDate(),R.getUTCHours(),R.getUTCMinutes(),R.getUTCSeconds()];return k.now(F)};let H=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ne=["January","February","March","April","May","June","July","August","September","October","November","December"];return Object.defineProperty(k,"weekdays",{get:function(){return H.map(function(re){return o.translate(re)})}}),Object.defineProperty(k,"weekdaysShort",{get:function(){return H.map(function(re){return o.translate(re).substring(0,3)})}}),Object.defineProperty(k,"months",{get:function(){return ne.map(function(re){return o.translate(re)})}}),Object.defineProperty(k,"monthsShort",{get:function(){return ne.map(function(re){return o.translate(re).substring(0,3)})}}),k}var M=I();function B(){var k={text:["@"],currency:["#(.{1})##0?(.{1}0+)?( ?;(.*)?)?","#"],scientific:["0{1}(.{1}0+)?E{1}\\+0+"],percentage:["0{1}(.{1}0+)?%"],numeric:["0{1}(.{1}0+)?"],datetime:["YYYY","YYY","YY","MMMMM","MMMM","MMM","MM","DDDDD","DDDD","DDD","DD","DY","DAY","WD","D","Q","MONTH","MON","HH24","HH12","HH","\\[H\\]","H","AM/PM","MI","SS","MS","Y","M"],general:["A","0","[0-9a-zA-Z$]+","."]},D=function(){if(this.mask.toLowerCase().indexOf("[h]")!==-1){var N=0;this.date[4]&&(N=parseFloat(this.date[4]/60));var O=parseInt(this.date[3])+N;O/=24}else!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])?O=l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5]):(this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1),O=l.two(this.date[0])+"-"+l.two(this.date[1])+"-"+l.two(this.date[2]),(this.date[3]||this.date[4]||this.date[5])&&(O+=" "+l.two(this.date[3])+":"+l.two(this.date[4])+":"+l.two(this.date[5])));return O},p=function(){var N="";if(!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])){if(this.mask.toLowerCase().indexOf("[h]")!==-1)N=parseInt(this.date[3]);else{let G=parseInt(this.date[3]);G<13&&this.values.indexOf("PM")!==-1?N=(G+12)%24:N=G%24}this.date[4]&&(N+=parseFloat(this.date[4]/60)),this.date[5]&&(N+=parseFloat(this.date[5]/3600)),N/=24}else if(this.date[0]||this.date[1]||this.date[2]||this.date[3]||this.date[4]||this.date[5]){this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1);var O=M.now(this.date);N=M.dateToNum(O)}return isNaN(N)&&(N=""),N},s=function(N){return N===null||N===""||N===void 0},H=function(N){var O=(""+N)[0];return O=="="},ne=function(N){return N==="currency"||N==="percentage"||N==="scientific"||N==="numeric"},re=function(N){if(N&&Number(N)==N)return".";if(this.options.decimal)return this.options.decimal;if(this.locale){var O=Intl.NumberFormat(this.locale).format(1.1);return this.options.decimal=O[1]}else{N||(N=this.mask);var G=new RegExp("0{1}(.{1})0+","ig"),O=G.exec(N);if(O&&O[1]&&O[1].length==1)return this.options.decimal=O[1],O[1];var G=new RegExp("#{1}(.{1})#+","ig"),O=G.exec(N);O&&O[1]&&O[1].length==1?O[1]===","?this.options.decimal=".":this.options.decimal=",":this.options.decimal="1.1".toLocaleString().substring(1,2)}return this.options.decimal?this.options.decimal:null},z=function(N,O){if(N=="")return"";O||(O=re.call(this)),N=(""+N).split(O);var G=N[0].match(/[-]+/g);if(G&&G.length?G=!0:G=!1,N[0]=N[0].match(/[0-9]+/g),N[0]?(G&&N[0].unshift("-"),N[0]=N[0].join("")):G&&(N[0]="-"),N[0]||N[1])N[1]!==void 0&&(N[1]=N[1].match(/[0-9]+/g),N[1]?N[1]=N[1].join(""):N[1]="");else return"";return N},R=function(N,O){if(N==="")return"";var G=re.call(this),ge=this.options;if(N=z.call(this,N),N==="")return"";var ae=null;if(N[0]&&(ge.style==="percent"?ae=parseFloat(N[0])/100:ae=parseFloat(N[0]+".1")),(N[0]==="-"||N[0]==="-00")&&!N[1]&&O&&O.inputType=="deleteContentBackward")return"";var X=new Intl.NumberFormat(this.locale,ge).format(ae);if(X=X.split(G),ge.style==="percent"&&X[0].indexOf("%")!==-1&&(X[0]=X[0].replace("%",""),X[2]="%"),typeof X[1]<"u"){var Le=X[1].replace(/[0-9]*/g,"");Le&&(X[2]=Le)}return N[1]!==void 0?X[1]=G+N[1]:X[1]="",X.join("")},F=function(N,O){var G=me.call(N);if(G){var ge=R.call(this,G,O),ae=ge.length-G.length,X=ce.call(N)+ae;me.call(N,ge,X,!0)}},q=function(N){var O=z.call(this,N);return O?(O[0]==="-"&&(O[0]="-0"),parseFloat(O.join("."))):null},ce=function(N,O){if(N===void 0)if(this.tagName=="DIV"){var G=0,ge=window.getSelection();if(ge&&ge.rangeCount!==0){var ae=ge.getRangeAt(0),X=ae.cloneRange();X.selectNodeContents(this),X.setEnd(ae.endContainer,ae.endOffset),G=X.toString().length}return G}else return this.selectionStart;else{var Le=me.call(this);if(O){for(var X=null,_e=0;_e<Le.length;_e++)(Le[_e].match(/[\-0-9]/g)||Le[_e]==="."||Le[_e]===",")&&(X=_e);X===null&&(X=Le.indexOf(" ")),N>=X&&(N=X+1)}if(N>Le.length&&(N=Le.length),N)if(this.tagName=="DIV"){var ge=window.getSelection(),ae=document.createRange();this.childNodes[0]&&(ae.setStart(this.childNodes[0],N),ge.removeAllRanges(),ge.addRange(ae))}else this.selectionStart=N,this.selectionEnd=N}},me=function(N,O,G){if(this.tagName=="DIV")if(N===void 0){var N=this.innerText;return this.value&&this.value.length>N.length&&(N=this.value),N}else this.innerText!==N&&(this.innerText=N,O&&ce.call(this,O,G));else{if(N===void 0)return this.value;this.value!==N&&(this.value=N,O&&ce.call(this,O,G))}},fe=M.weekdays,we=M.weekdaysShort,He=M.months,Be=M.monthsShort,Fe={YEAR:function(N,O){var G=""+new Date().getFullYear();if(typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<=10&&this.values[this.index].length<O&&(this.values[this.index]+=N),this.values[this.index].length==O){if(O==2)var G=G.substr(0,2)+this.values[this.index];else if(O==3)var G=G.substr(0,1)+this.values[this.index];else if(O==4)var G=this.values[this.index];this.date[0]=G,this.index++}},YYYY:function(N){Fe.YEAR.call(this,N,4)},YYY:function(N){Fe.YEAR.call(this,N,3)},YY:function(N){Fe.YEAR.call(this,N,2)},FIND:function(N,O){if(s(this.values[this.index])&&(this.values[this.index]=""),this.event&&this.event.inputType&&this.event.inputType.indexOf("delete")>-1){this.values[this.index]+=N;return}for(var G=0,ge=0,ae=(this.values[this.index]+N).toLowerCase(),X=0;X<O.length;X++)O[X].toLowerCase().indexOf(ae)==0&&(G=X,ge++);if(ge>1)this.values[this.index]+=N;else if(ge==1){var Le=O[G].length-this.values[this.index].length-1;return this.position+=Le,this.values[this.index]=O[G],this.index++,G}},MMM:function(N){var O=Fe.FIND.call(this,N,Be);O!==void 0&&(this.date[1]=O+1)},MON:function(N){Fe.MMM.call(this,N)},MMMM:function(N){var O=Fe.FIND.call(this,N,He);O!==void 0&&(this.date[1]=O+1)},MONTH:function(N){Fe.MMMM.call(this,N)},MMMMM:function(N){s(this.values[this.index])&&(this.values[this.index]="");for(var O=0,G=0,ge=(this.values[this.index]+N).toLowerCase(),ae=0;ae<He.length;ae++)if(He[ae][0].toLowerCase().indexOf(ge)==0){this.values[this.index]=He[ae][0],this.date[1]=ae+1,this.index++;break}},MM:function(N){s(this.values[this.index])?parseInt(N)>1&&parseInt(N)<10?(this.date[1]=this.values[this.index]="0"+N,this.index++):parseInt(N)<2&&(this.values[this.index]=N):this.values[this.index]==1&&parseInt(N)<3?(this.date[1]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[1]=this.values[this.index]+=N,this.index++)},M:function(N){var O=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,N>1&&(this.date[1]=this.values[this.index],this.index++);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[1]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[1]=this.values[this.index]+=N,this.index++;else var O=!0;else var O=!0;if(O==!0){var G=parseInt(this.values[this.index]);G>0&&G<12&&(this.date[1]=this.values[this.index],this.index++,this.position--)}},D:function(N){var O=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))this.values[this.index]=N,parseInt(N)>3&&(this.date[2]=this.values[this.index],this.index++);else if(this.values[this.index]==3&&parseInt(N)<2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==1||this.values[this.index]==2)this.date[2]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]==0&&parseInt(N)>0)this.date[2]=this.values[this.index]+=N,this.index++;else var O=!0;else var O=!0;if(O==!0){var G=parseInt(this.values[this.index]);G>0&&G<32&&(this.date[2]=this.values[this.index],this.index++,this.position--)}},DD:function(N){s(this.values[this.index])?parseInt(N)>3&&parseInt(N)<10?(this.date[2]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):this.values[this.index]==3&&parseInt(N)<2?(this.date[2]=this.values[this.index]+=N,this.index++):(this.values[this.index]==1||this.values[this.index]==2)&&parseInt(N)<10?(this.date[2]=this.values[this.index]+=N,this.index++):this.values[this.index]==0&&parseInt(N)>0&&parseInt(N)<10&&(this.date[2]=this.values[this.index]+=N,this.index++)},DDD:function(N){Fe.FIND.call(this,N,we)},DY:function(N){Fe.DDD.call(this,N)},DDDD:function(N){Fe.FIND.call(this,N,fe)},DAY:function(N){Fe.DDDD.call(this,N)},HH12:function(N,O){var G=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(s(this.values[this.index]))parseInt(N)>1&&parseInt(N)<10?(O&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==1&&parseInt(N)<3)this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<1&&parseInt(N)<10)this.date[3]=this.values[this.index]+=N,this.index++;else var G=!0;else var G=!0;if(G==!0){var ge=parseInt(this.values[this.index]);ge>=0&&ge<=12&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH24:function(N,O){var G=!1;if(parseInt(N)>=0&&parseInt(N)<10)if(this.values[this.index]==null||this.values[this.index]=="")parseInt(N)>2&&parseInt(N)<10?(O&&(N=0+N),this.date[3]=this.values[this.index]=N,this.index++):parseInt(N)<10&&(this.values[this.index]=N);else if(this.values[this.index]==2&&parseInt(N)<4)!O&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else if(this.values[this.index]<2&&parseInt(N)<10)!O&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=N,this.index++;else var G=!0;else var G=!0;if(G==!0){var ge=parseInt(this.values[this.index]);ge>=0&&ge<24&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH:function(N){Fe.HH24.call(this,N,1)},H:function(N){Fe.HH24.call(this,N,0)},"\\[H\\]":function(N){this.values[this.index]==null&&(this.values[this.index]=""),N.match(/[0-9]/g)?this.date[3]=this.values[this.index]+=N:this.values[this.index].match(/[0-9]/g)&&(this.date[3]=this.values[this.index],this.index++,this.position--)},N60:function(N,O){this.values[this.index]==null||this.values[this.index]==""?parseInt(N)>5&&parseInt(N)<10?(this.date[O]=this.values[this.index]="0"+N,this.index++):parseInt(N)<10&&(this.values[this.index]=N):parseInt(N)<10&&(this.date[O]=this.values[this.index]+=N,this.index++)},MI:function(N){Fe.N60.call(this,N,4)},SS:function(N){Fe.N60.call(this,N,5)},"AM/PM":function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),this.values[this.index]===""?N.match(/a/i)&&this.date[3]<13?this.values[this.index]+="A":N.match(/p/i)&&(this.values[this.index]+="P"):(this.values[this.index]==="A"||this.values[this.index]==="P")&&(this.values[this.index]+="M",this.index++)},WD:function(N){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(N)>=0&&parseInt(N)<7&&(this.values[this.index]=N),this.values[this.index].length==1&&this.index++},"0{1}(.{1}0+)?":function(N){var O=re.call(this),G=!1;s(this.values[this.index])?this.values[this.index]="":this.values[this.index]=="-"&&(G=!0);var ge=z.call(this,this.values[this.index],O);ge&&(this.values[this.index]=ge.join(O)),parseInt(N)>=0&&parseInt(N)<10?(this.values[this.index]=="0"&&N>0?this.values[this.index]="":this.values[this.index]=="-0"&&N>0&&(this.values[this.index]="-"),(this.values[this.index]!="0"&&this.values[this.index]!="-0"||N==O)&&(this.values[this.index]+=N)):O&&N==O?this.values[this.index].indexOf(O)==-1&&(this.values[this.index]||(this.values[this.index]="0"),this.values[this.index]+=N):N=="-"&&(G=!0),G===!0&&this.values[this.index][0]!=="-"&&(this.values[this.index]="-"+this.values[this.index])},"0{1}(.{1}0+)?E{1}\\+0+":function(N){Fe["0{1}(.{1}0+)?"].call(this,N)},"0{1}(.{1}0+)?%":function(N){Fe["0{1}(.{1}0+)?"].call(this,N),this.values[this.index].match(/[\-0-9]/g)?this.values[this.index]&&this.values[this.index].indexOf("%")==-1&&(this.values[this.index]+="%"):this.values[this.index]=""},"#(.{1})##0?(.{1}0+)?( ?;(.*)?)?":function(N){Fe["0{1}(.{1}0+)?"].call(this,N);var O=re.call(this),G=this.tokens[this.index].substr(1,1),ge=this.values[this.index][0]==="-",ae=z.call(this,this.values[this.index],O);if(ae!==""){var X=ae[0].match(/[0-9]/g);if(X){X=X.join("");for(var Le=[],_e=0,Q=X.length-1;Q>=0;Q--)Le.push(X[Q]),_e++,_e%3||Le.push(G);Le=Le.reverse(),ae[0]=Le.join(""),ae[0].substr(0,1)==G&&(ae[0]=ae[0].substr(1))}else ae[0]="";this.values[this.index]=ae.join(O),ge&&(this.values[this.index]="-"+this.values[this.index])}},0:function(N){N.match(/[0-9]/g)&&(this.values[this.index]=N,this.index++)},"[0-9a-zA-Z$]+":function(N){s(this.values[this.index])&&(this.values[this.index]="");var O=this.tokens[this.index],G=this.values[this.index],ge=G.length;O[ge]==N?(this.values[this.index]+=N,this.values[this.index]==O&&this.index++):(this.values[this.index]=O,this.index++,N.match(/[\-0-9]/g)&&this.position--)},A:function(N){N.match(/[a-zA-Z]/gi)&&(this.values[this.index]=N,this.index++)},".":function(N){Fe["[0-9a-zA-Z$]+"].call(this,N)},"@":function(N){s(this.values[this.index])&&(this.values[this.index]=""),this.values[this.index]+=N}},Ke=function(N){if(this.type=="general")var O=[].concat(k.general);else var O=[].concat(k.currency,k.datetime,k.percentage,k.scientific,k.numeric,k.text,k.general);var G=new RegExp(O.join("|"),"gi");return N.match(G)},Ge=function(N){if(this.type)if(this.type=="text")var O=["text"];else if(this.type=="general")var O=["general"];else if(this.type=="datetime")var O=["numeric","datetime","general"];else var O=["currency","percentage","scientific","numeric","general"];else var O=Object.keys(k);for(var G=0;G<O.length;G++)for(var ge=O[G],ae=0;ae<k[ge].length;ae++){var X=new RegExp(k[ge][ae],"gi"),Le=N.match(X);if(Le)return{type:ge,method:k[ge][ae]}}},ve=function(N){for(var O=[],G=0;G<N.length;G++){var ge=Ge.call(this,N[G]);ge?O.push(ge.method):O.push(null)}for(var G=0;G<O.length;G++)O[G]=="MM"&&(O[G-1]&&O[G-1].indexOf("H")>=0||O[G-2]&&O[G-2].indexOf("H")>=0||O[G+1]&&O[G+1].indexOf("S")>=0||O[G+2]&&O[G+2].indexOf("S")>=0)&&(O[G]="MI");return O},ue=function(N){var O=Ge.call(this,N);if(O)var G=O.type;if(G){for(var ge=0,ae=Ke.call(this,N),X=0;X<ae.length;X++)O=Ge.call(this,ae[X]),O&&ne(O.type)&&ge++;ge>1&&(G="general")}return G},Ae=function(){typeof Fe[this.methods[this.index]]=="function"?(Fe[this.methods[this.index]].call(this,this.value[this.position]),this.position++):(this.values[this.index]=this.tokens[this.index],this.index++)},W=function(N){return(""+ +N).replace(/(-?)(\d*)\.?(\d*)e([+-]\d+)/,function(O,G,ge,ae,X){return X<0?G+"0."+Array(1-X-ge.length).join(0)+ge+ae:G+ge+ae+Array(X-ae.length+1).join(0)})},K=function(N,O,G){var ge=null,ae=null,X={input:null,value:null,options:{},values:[],index:0,position:0,date:[0,0,0,0,0,0],number:0};if(typeof N=="object"){if(X.input=N.target,X.value=me.call(N.target),X.caret=ce.call(N.target),(ae=N.target.getAttribute("data-mask"))&&(X.mask=ae),(ae=N.target.getAttribute("data-type"))&&(X.type=ae),N.target.mask?(N.target.mask.options&&(X.options=N.target.mask.options),N.target.mask.locale&&(X.locale=N.target.mask.locale)):(ae=N.target.getAttribute("data-locale"))&&(X.locale=ae,X.mask&&(X.options.style=X.mask)),N.target.attributes&&N.target.attributes.length)for(var Le=0;Le<N.target.attributes.length;Le++){var _e=N.target.attributes[Le].name,Q=N.target.attributes[Le].value;_e.substr(0,4)=="data"&&(X.options[_e.substr(5)]=Q)}}else{if(typeof O=="string")X.mask=O;else for(var _e=Object.keys(O),Le=0;Le<_e.length;Le++)X[_e[Le]]=O[_e[Le]];typeof N=="number"&&(re.call(X,X.mask),N=(""+N).replace(".",X.options.decimal)),X.value=N,X.input&&(me.call(X.input,N),l.focus(X.input),X.caret=ce.call(X.input))}if(!H(X.value)&&(X.mask||X.locale)){if(X.mask){if(X.mask=X.mask.replace(new RegExp(/\[h]/),"|h|"),X.mask=X.mask.replace(new RegExp(/\[.*?\]/),""),X.mask=X.mask.replace(new RegExp(/\|h\|/),"[h]"),X.mask.indexOf(";")!==-1){var ae=X.mask.split(";");X.mask=ae[0]}if(X.mask.indexOf("##")!==-1){var de=X.mask.split(";");de[0]&&(typeof N=="object"&&(de[0]=de[0].replace(new RegExp(/_\)/g),""),de[0]=de[0].replace(new RegExp(/_\(/g),"")),de[0]=de[0].replace("*","	"),de[0]=de[0].replace(new RegExp(/_-/g),""),de[0]=de[0].replace(new RegExp(/_/g),""),de[0]=de[0].replace(new RegExp(/"/g),""),de[0]=de[0].replace("##0.###","##0.000"),de[0]=de[0].replace("##0.##","##0.00"),de[0]=de[0].replace("##0.#","##0.0"),de[0]=de[0].replace("##0,###","##0,000"),de[0]=de[0].replace("##0,##","##0,00"),de[0]=de[0].replace("##0,#","##0,0")),X.mask=de[0]}if(X.mask.indexOf("\\")!==-1){var de=X.mask.split(";");de[0]=de[0].replace(new RegExp(/\\/g),""),X.mask=de[0]}X.type||(X.type=ue.call(X,X.mask)),X.tokens=Ke.call(X,X.mask)}if(typeof N!="object"||!N.inputType||!N.inputType.indexOf("insert")||!N.inputType.indexOf("delete"))if(X.locale)if(X.input)F.call(X,X.input,N);else var Ce=R.call(X,X.value);else{for(X.methods=ve.call(X,X.tokens),X.event=N;X.position<X.value.length&&typeof X.tokens[X.index]<"u";)Ae.call(X);var Ce=X.values.join("");if(ne(X.type)&&Ce!==""){for(;typeof X.tokens[X.index]<"u";){var ae=Ge.call(X,X.tokens[X.index]);ae&&ae.type=="general"&&(X.values[X.index]=X.tokens[X.index]),X.index++}var Te=!0}else var Te=!1;if(Ce=X.values.join(""),X.input){if(ae=Ce.length-X.value.length,ae>0)var $e=X.caret+ae;else var $e=X.caret;me.call(X.input,Ce,$e,Te)}}if(X.input){var Xe=null;if(ne(X.type)){let qe=me.call(X.input);X.number=q.call(X,qe),X.type=="percentage"&&(""+qe).indexOf("%")!==-1?Xe=K.adjustPrecision(X.number/100):Xe=X.number}else X.type=="datetime"&&(Xe=D.call(X),X.date[0]&&X.date[1]&&X.date[2]&&X.input.setAttribute("data-completed",!0));Xe&&X.input.setAttribute("data-value",Xe)}if(Ce!==void 0)return G?X:Ce}};return K.adjustPrecision=function(N){if(typeof N=="number"&&!Number.isInteger(N)){let O=N.toString().split(".");if(O[1]&&O[1].length>10){let G=0,ge=O[1][O[1].length-2];if(ge==0||ge==9){for(let ae=O[1].length-2;ae>0;ae--)if(G>=0&&O[1][ae]==ge){if(G++,G>6)break}else{G=0;break}if(G)return parseFloat(parseFloat(N).toFixed(O[1].length-1))}}}return N},K.getType=ue,K.prepare=function(N,O){return O||(O={}),Ke.call(O,N)},K.apply=function(N){var O=me.call(N.target);N.key.length==1&&(O+=N.key),me.call(N.target,K(O,N.target.getAttribute("data-mask")))},K.run=function(N,O,G){return K(N,{mask:O,decimal:G})},K.extract=function(N,O,G){if(s(N)||typeof O!="object")return N;if(O=Object.assign({},O),O.options||(O.options={}),!O.mask&&O.format&&(O.mask=O.format),O.mask){if(O.mask.indexOf(";")!==-1){var ge=O.mask.split(";");O.mask=ge[0]}O.mask=O.mask.replace(new RegExp(/\[h]/),"|h|"),O.mask=O.mask.replace(new RegExp(/\[.*?\]/),""),O.mask=O.mask.replace(new RegExp(/\|h\|/),"[h]")}re.call(O,O.mask);var ae=null,X=null;if(O.type=="percent"||O.options.style=="percent"?ae="percentage":O.mask&&(ae=ue.call(O,O.mask)),ae==="text"){var Le={};X=N}else if(ae==="general"){var Le=K(N,O,!0);X=N}else if(ae==="datetime"){N instanceof Date&&(N=K.getDateString(N,O.mask));var Le=K(N,O,!0);l.isNumeric(N)?X=N:X=p.call(Le)}else if(ae==="scientific"){X=N,typeof N=="string"&&(X=Number(X));var Le=O}else{X=q.call(O,N),ae==="percentage"&&(""+N).indexOf("%")!==-1&&(X/=100);var Le=O}return Le.value=X,!Le.type&&ae&&(Le.type=ae),G?Le:X},K.render=function(N,O,G,ge){if(s(N)||typeof O!="object")return N;if(O=Object.assign({},O),O.options||(O.options={}),!O.mask&&O.format&&(O.mask=O.format),O.mask){if(O.mask.indexOf(";")!==-1){var ae=O.mask.split(";");G||(ae[0]=ae[0].replace(new RegExp(/_\)/g),""),ae[0]=ae[0].replace(new RegExp(/_\(/g),"")),O.mask=ae[0]}O.mask=O.mask.replace(new RegExp(/\[h]/),"|h|"),O.mask=O.mask.replace(new RegExp(/\[.*?\]/),""),O.mask=O.mask.replace(new RegExp(/\|h\|/),"[h]")}var X=null;O.type=="percent"||O.options.style=="percent"?X="percentage":O.mask?X=ue.call(O,O.mask):N instanceof Date&&(X="datetime");var Le=!1;if(X=="datetime"||O.type=="calendar"){var ae=K.getDateString(N,O.mask);ae&&(N=ae),O.mask&&G&&(Le=!0)}else if(X==="text")typeof N=="number"&&(N=N.toString());else if(typeof N=="string"&&n.isNumeric(N)&&(N=Number(N)),X==="percentage"&&(N=K.adjustPrecision(N*100)),typeof N=="number"){var ae=null;if(O.mask&&G){var _e=re.call(O,O.mask);if(X==="scientific")if(O.mask.indexOf(_e)!==-1){let qe=O.mask.split("E");qe=qe[0].split(_e),qe=""+qe[1].match(/[0-9]+/g),qe=qe.length,ae=N.toExponential(qe)}else ae=N.toExponential(0);else{if(O.mask.indexOf(_e)!==-1){_e=O.mask.split(_e),_e=""+_e[1].match(/[0-9]+/g),_e=_e.length,ae=N.toFixed(_e);let qe=N.toString().split("."),dt=qe[1];dt&&dt.length>_e&&dt[dt.length-1]==="5"&&(ae=parseFloat(qe[0]+"."+dt+"1").toFixed(_e))}else ae=N.toFixed(0);(""+ae).indexOf("e")!==-1&&(ae=W(ae))}}else if(O.locale&&G){var _e=(""+N).split(".");if(O.options){typeof _e[1]>"u"&&(_e[1]="");var de=_e[1].length;if(O.options.minimumFractionDigits>de)for(var Q=0;Q<O.options.minimumFractionDigits-de;Q++)_e[1]+="0"}_e[1].length?ae=_e.join("."):ae=_e[0];var de=_e[1].length;O.options&&O.options.maximumFractionDigits<de&&(ae=parseFloat(ae).toFixed(O.options.maximumFractionDigits))}else ae=W(N);ae!==null&&(N=ae,re.call(O,O.mask),O.options.decimal&&(N=N.replace(".",O.options.decimal)))}else O.mask&&G&&(Le=!0);if(Le){var Ce=O.mask.length-N.length;if(Ce>0)for(var Q=0;Q<Ce;Q++)N+=" "}if(X==="scientific")if(!G)N=W(N);else return N;if(X==="numeric"&&ge===!1&&typeof N=="string")return N;if(N=K(N,O),G&&X==="numeric"){var Te=O.mask.match(new RegExp(/^[0]+$/gm));if(Te&&Te.length===1){var $e=Te[0].length;if($e>3)for(N=""+N;N.length<$e;)N="0"+N}}return N},K.set=function(N,O){if(O){N.setAttribute("data-mask",O);var G=new Event("input",{bubbles:!0,cancelable:!0});N.dispatchEvent(G)}},K.extractDateFromString=function(N,O){var G=K(N,{mask:O},!0);if(N>0&&Number(N)==N&&(G.values.join("")!==G.value||G.type=="numeric")){var ge=new Date(Math.round((N-25569)*86400*1e3));return ge.getFullYear()+"-"+l.two(ge.getMonth())+"-"+l.two(ge.getDate())+" 00:00:00"}var ae=!1;return G.values&&G.values.length===G.tokens.length&&G.values[G.values.length-1].length>=G.tokens[G.tokens.length-1].length&&(ae=!0),G.date[0]&&G.date[1]&&(G.date[2]||ae)?(G.date[2]||(G.date[2]=1),G.date[0]+"-"+l.two(G.date[1])+"-"+l.two(G.date[2])+" "+l.two(G.date[3])+":"+l.two(G.date[4])+":"+l.two(G.date[5])):""},K.getDateString=function(N,O){if(!O)var O={};if(O&&typeof O=="object"){if(O.format)var G=O.format;else if(O.mask)var G=O.mask}else var G=O;if(G||(G="YYYY-MM-DD"),G.indexOf("[h]")>=0){var ge=0;if(N&&l.isNumeric(N)&&(ge=parseFloat(24*Number(N)),G.indexOf("mm")>=0)){var ae=(""+ge).split(".");if(ae[1]){var X=60*parseFloat("0."+ae[1]);X=parseFloat(X.toFixed(2))}else var X=0;ge=parseInt(ae[0])+":"+l.two(X)}return ge}N instanceof Date?N=M.now(N):N&&l.isNumeric(N)&&(N=M.numToDate(N));for(var Le=["DAY","WD","DDDD","DDD","DD","D","Q","HH24","HH12","HH","H","AM/PM","MI","SS","MS","YYYY","YYY","YY","Y","MONTH","MON","MMMMM","MMMM","MMM","MM","M","."],_e=new RegExp(Le.join("|"),"gi"),Q=G.match(_e),de=0;de<Q.length;de++)Q[de].toUpperCase()=="MM"&&(Q[de-1]&&Q[de-1].toUpperCase().indexOf("H")>=0||Q[de-2]&&Q[de-2].toUpperCase().indexOf("H")>=0||Q[de+1]&&Q[de+1].toUpperCase().indexOf("S")>=0||Q[de+2]&&Q[de+2].toUpperCase().indexOf("S")>=0)&&(Q[de]="mi");var Ce={tokens:Q};if(N){var X=""+N,Te=X.indexOf("T")!==-1?"T":" ";X=X.split(Te);var ae=0,$e=0,Xe=0;X[1]&&(ae=X[1].split(":"),$e=ae[1]?ae[1]:0,Xe=ae[2]?ae[2]:0,ae=ae[0]?ae[0]:0),X=X[0].split("-");let vt=new Date(X[0],X[1],0).getDate();if(X[0]&&X[1]&&X[2]&&X[0]>0&&X[1]>0&&X[1]<13&&X[2]>0&&X[2]<=vt){Ce.data=[X[0],X[1],X[2],ae,$e,Xe],Ce.value=[];for(var qe=new Date(Ce.data[0],Ce.data[1]-1,Ce.data[2],Ce.data[3],Ce.data[4],Ce.data[5]),dt=function(yt){var xt=this.tokens[yt],lt=xt.toUpperCase(),et=null;lt==="YYYY"?et=this.data[0]:lt==="YYY"?et=this.data[0].substring(1,4):lt==="YY"?et=this.data[0].substring(2,4):lt==="Y"?et=this.data[0].substring(3,4):xt==="MON"?et=M.months[qe.getMonth()].substr(0,3).toUpperCase():xt==="mon"?et=M.months[qe.getMonth()].substr(0,3).toLowerCase():xt==="MONTH"?et=M.months[qe.getMonth()].toUpperCase():xt==="month"?et=M.months[qe.getMonth()].toLowerCase():lt==="MMMMM"?et=M.months[qe.getMonth()].substr(0,1):lt==="MMMM"||xt==="Month"?et=M.months[qe.getMonth()]:lt==="MMM"||xt=="Mon"?et=M.months[qe.getMonth()].substr(0,3):lt==="MM"?et=l.two(this.data[1]):lt==="M"?et=qe.getMonth()+1:xt==="DAY"?et=M.weekdays[qe.getDay()].toUpperCase():xt==="day"?et=M.weekdays[qe.getDay()].toLowerCase():lt==="DDDD"||xt=="Day"?et=M.weekdays[qe.getDay()]:lt==="DDD"?et=M.weekdays[qe.getDay()].substr(0,3):lt==="DD"?et=l.two(this.data[2]):lt==="D"?et=parseInt(this.data[2]):lt==="Q"?et=Math.floor((qe.getMonth()+3)/3):lt==="HH24"||lt==="HH"?(et=this.data[3],et>12&&this.tokens.indexOf("am/pm")!==-1&&(et-=12),et=l.two(et)):lt==="HH12"?this.data[3]>12?et=l.two(this.data[3]-12):et=l.two(this.data[3]):lt==="H"?(et=this.data[3],et>12&&this.tokens.indexOf("am/pm")!==-1&&(et-=12,et=l.two(et))):lt==="MI"?et=l.two(this.data[4]):lt==="SS"?et=l.two(this.data[5]):lt==="MS"?et=qe.getMilliseconds():lt==="AM/PM"?this.data[3]>=12?et="PM":et="AM":lt==="WD"&&(et=M.weekdays[qe.getDay()]),et===null?this.value[yt]=this.tokens[yt]:this.value[yt]=et},de=0;de<Ce.tokens.length;de++)dt.call(Ce,de);N=Ce.value.join("")}else N=""}return N},K}var Y=B();function P(){var k=(function(D,p){if(D.calendar)return D.calendar.setOptions(p,!0);var s={type:"calendar"};s.options={},s.date=null,s.setOptions=function(W,K){var N={type:"default",validRange:null,startingDay:null,format:"DD/MM/YYYY",readonly:!0,today:!1,time:!1,resetButton:!0,placeholder:"",months:M.monthsShort,monthsFull:M.months,weekdays:M.weekdays,textDone:o.translate("Done"),textReset:o.translate("Reset"),textUpdate:o.translate("Update"),value:null,fullscreen:!1,opened:!1,onopen:null,onclose:null,onchange:null,onupdate:null,mode:null,position:null,dataType:null,controls:!0,autoSelect:!0};for(var O in N)W&&W.hasOwnProperty(O)?s.options[O]=W[O]:(typeof s.options[O]>"u"||K===!0)&&(s.options[O]=N[O]);if(s.options.resetButton==!1?R.style.display="none":R.style.display="",s.options.readonly?D.setAttribute("readonly","readonly"):D.removeAttribute("readonly"),s.options.placeholder?D.setAttribute("placeholder",s.options.placeholder):D.removeAttribute("placeholder"),l.isNumeric(s.options.value)&&s.options.value>0&&(s.options.value=k.numToDate(s.options.value),s.options.dataType="numeric"),R.innerHTML=s.options.textReset,F.innerHTML=s.options.textDone,Ge.innerHTML=s.options.textUpdate,s.options.format&&D.setAttribute("data-mask",s.options.format.toLowerCase()),!s.options.value&&s.options.today)var G=k.now();else var G=s.options.value;return G&&(s.options.value=null,s.setValue(G)),s},s.open=function(W){if(!z.classList.contains("jcalendar-focus")&&!z.classList.contains("jcalendar-inline")){if(k.current=s,A(s,!0),s.getDays(),s.options.type=="year-month-picker"&&s.getMonths(),s.options.time&&(ve.value=s.date[3],ue.value=s.date[4]),z.classList.add("jcalendar-focus"),l.getWindowWidth()<800||s.options.fullscreen)z.classList.add("jcalendar-fullsize"),L.slideBottom(ce,1);else{z.classList.remove("jcalendar-fullsize");var K=D.getBoundingClientRect(),N=ce.getBoundingClientRect();if(s.options.position)q.style.position="fixed",window.innerHeight<K.bottom+N.height?q.style.top=K.top-(N.height+2)+"px":q.style.top=K.top+K.height+2+"px",q.style.left=K.left+"px";else{if(window.innerHeight<K.bottom+N.height){var O=-1*(K.height+N.height+2);O+K.top<0&&(O=-1*(K.top+K.height)),q.style.top=O+"px"}else q.style.top="2px";if(window.innerWidth<K.left+N.width){var O=window.innerWidth-(K.left+N.width+20);q.style.left=O+"px"}else q.style.left="0px"}}typeof s.options.onopen=="function"&&s.options.onopen(D)}},s.close=function(W,K){if(s.options.autoSelect!==!0&&typeof K>"u"&&(K=!1),z.classList.contains("jcalendar-focus")){if(K!==!1){var N=z.querySelector(".jcalendar-selected");if(typeof K=="string")var O=K;else if(!N||N.classList.contains("jcalendar-disabled"))var O=s.options.value;else var O=s.getValue();s.setValue(O)}else{let G=s.options.value||"";s.options.value=null,s.setValue(G)}!W&&typeof s.options.onclose=="function"&&s.options.onclose(D),z.classList.remove("jcalendar-focus"),A(s,!1),k.current=null}return s.options.value},s.prev=function(){s.options.mode=="years"?(s.date[0]=s.date[0]-12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])-1,s.getMonths()):(s.date[1]<2?(s.date[0]=s.date[0]-1,s.date[1]=12):s.date[1]=s.date[1]-1,s.getDays())},s.next=function(){s.options.mode=="years"?(s.date[0]=parseInt(s.date[0])+12,s.getYears()):s.options.mode=="months"?(s.date[0]=parseInt(s.date[0])+1,s.getMonths()):(s.date[1]>11?(s.date[0]=parseInt(s.date[0])+1,s.date[1]=1):s.date[1]=parseInt(s.date[1])+1,s.getDays())},s.setToday=function(){var W=new Date().toISOString().substr(0,10);return s.setValue(W),W},s.setValue=function(W){W||(W=""+W);var K=W,N=s.options.value;if(N!=K){if(K){var O=s.setLabel(K,s.options),ge=K.split(" ");ge[1]||(ge[1]="00:00:00");var G=ge[1].split(":"),ge=ge[0].split("-"),ae=parseInt(ge[0]),X=parseInt(ge[1]),Le=parseInt(ge[2]),_e=parseInt(G[0]),Q=parseInt(G[1]);s.date=[ae,X,Le,_e,Q,0];var W=s.setLabel(K,s.options),de=k.now(new Date(ae,X-1,Le),!0);if(s.options.validRange){if(!s.options.validRange[0]||de>=s.options.validRange[0])var Ce=!0;else var Ce=!1;if(!s.options.validRange[1]||de<=s.options.validRange[1])var Te=!0;else var Te=!1;Ce&&Te?(D.classList.remove("jcalendar_warning"),D.title=""):(D.classList.add("jcalendar_warning"),D.title=o.translate("Date outside the valid range"))}else D.classList.remove("jcalendar_warning"),D.title=""}else{s.date=null;var W="";D.classList.remove("jcalendar_warning"),D.title=""}s.options.value=K,typeof s.options.onchange=="function"&&s.options.onchange(D,K,N),D.value!=W&&(D.value=W,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))}s.date&&(s.getDays(),s.options.type=="year-month-picker"&&s.getMonths())},s.getValue=function(){return s.date?s.options.time?l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(s.date[3])+":"+l.two(s.date[4])+":"+l.two(0):l.two(s.date[0])+"-"+l.two(s.date[1])+"-"+l.two(s.date[2])+" "+l.two(0)+":"+l.two(0)+":"+l.two(0):""},s.update=function(W,K){if(!W.classList.contains("jcalendar-disabled")){var N=z.querySelector(".jcalendar-selected");N&&N.classList.remove("jcalendar-selected"),W.classList.add("jcalendar-selected"),W.classList.contains("jcalendar-set-month")?(s.date[1]=K,s.date[2]=1):s.date[2]=W.innerText,s.options.time?(s.date[3]=ve.value,s.date[4]=ue.value):s.close(null,!0)}re()},s.reset=function(){s.setValue(""),s.date=null,s.close(!1,!1)},s.getDays=function(){s.options.mode="days";var Le=new Date,W=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(Le.getFullYear()),K=s.date&&l.isNumeric(s.date[1])?s.date[1]:parseInt(Le.getMonth())+1,N=s.date&&l.isNumeric(s.date[2])?s.date[2]:parseInt(Le.getDate()),O=s.date&&l.isNumeric(s.date[3])?s.date[3]:parseInt(Le.getHours()),G=s.date&&l.isNumeric(s.date[4])?s.date[4]:parseInt(Le.getMinutes());s.date=[W,K,N,O,G,0],me.innerHTML=W,fe.innerHTML=s.options.months[K-1];var ge=Le.getMonth()==K-1&&Le.getFullYear()==W,ae=Le.getDate(),Le=new Date(W,K,0,0,0),X=Le.getDate(),Le=new Date(W,K-1,0,0,0),_e=Le.getDay()+1,Te=s.options.startingDay||0;_e=_e-Te,He.innerHTML="";var Q=document.createElement("tr");Q.setAttribute("align","center"),He.appendChild(Q);for(var de=0;de<7;de++){var Ce=document.createElement("td");Ce.classList.add("jcalendar-weekday"),Ce.innerHTML=s.options.weekdays[Te].substr(0,1),Q.appendChild(Ce),Te++,Te>6&&(Te=0)}for(var Te=0,$e=0,Xe=0;Xe<6;Xe++){var Q=document.createElement("tr");Q.setAttribute("align","center"),Q.style.height="34px";for(var de=0;de<7;de++){var Ce=document.createElement("td");if(Ce.classList.add("jcalendar-set-day"),Te>=_e&&Te<_e+X){$e++,Ce.innerHTML=$e,$e==N&&Ce.classList.add("jcalendar-selected"),ge&&ae==$e&&(Ce.style.fontWeight="bold");var qe=k.now(new Date(W,K-1,$e),!0);if(s.options.validRange){if(!s.options.validRange[0]||qe>=s.options.validRange[0])var dt=!0;else var dt=!1;if(!s.options.validRange[1]||qe<=s.options.validRange[1])var ut=!0;else var ut=!1;dt&&ut||Ce.classList.add("jcalendar-disabled")}}Q.appendChild(Ce),Te++}He.appendChild(Q)}s.options.time?Fe.style.display="":Fe.style.display="none",re()},s.getMonths=function(){s.options.mode="months";var W=s.options.months,K=s.options.value,N=new Date,O=parseInt(N.getFullYear()),G=parseInt(N.getMonth())+1,ge=s.date&&l.isNumeric(s.date[0])?s.date[0]:O,ae=s.date&&l.isNumeric(s.date[1])?s.date[1]:G;me.innerHTML=s.date[0],fe.innerHTML=W[ae-1];var X=document.createElement("table");X.setAttribute("width","100%");for(var Le=null,_e=0;_e<12;_e++){if(!(_e%4)){var Le=document.createElement("tr");Le.setAttribute("align","center"),X.appendChild(Le)}var Q=document.createElement("td");if(Q.classList.add("jcalendar-set-month"),Q.setAttribute("data-value",_e+1),Q.innerText=W[_e],s.options.validRange){var de=ge+"-"+l.two(_e+1);if(!s.options.validRange[0]||de>=s.options.validRange[0].substr(0,7))var Ce=!0;else var Ce=!1;if(!s.options.validRange[1]||de<=s.options.validRange[1].substr(0,7))var Te=!0;else var Te=!1;Ce&&Te||Q.classList.add("jcalendar-disabled")}_e+1==ae&&Q.classList.add("jcalendar-selected"),O==ge&&_e+1==G&&(Q.style.fontWeight="bold"),Le.appendChild(Q)}He.innerHTML='<tr><td colspan="7"></td></tr>',He.children[0].children[0].appendChild(X),re()},s.getYears=function(){s.options.mode="years";for(var W=new Date,K=W.getFullYear(),N=s.date&&l.isNumeric(s.date[0])?s.date[0]:parseInt(W.getFullYear()),O=[],G=0;G<25;G++)O[G]=parseInt(s.date[0])+(G-12);var ge=document.createElement("table");ge.setAttribute("width","100%");for(var G=0;G<25;G++){if(!(G%5)){var ae=document.createElement("tr");ae.setAttribute("align","center"),ge.appendChild(ae)}var X=document.createElement("td");X.classList.add("jcalendar-set-year"),X.innerText=O[G],N==O[G]&&X.classList.add("jcalendar-selected"),K==O[G]&&(X.style.fontWeight="bold"),ae.appendChild(X)}He.innerHTML='<tr><td colspan="7"></td></tr>',He.firstChild.firstChild.appendChild(ge),re()},s.setLabel=function(W,K){return k.getDateString(W,K)},s.fromFormatted=function(W,K){return k.extractDateFromString(W,K)};var H=function(W){var K=l.findElement(W.target,"jcalendar-container");if(K){var N=W.target.className;if(N=="jcalendar-prev")s.prev();else if(N=="jcalendar-next")s.next();else if(N=="jcalendar-month")s.getMonths();else if(N=="jcalendar-year")s.getYears();else if(N=="jcalendar-set-year")s.date[0]=W.target.innerText,s.options.type=="year-month-picker"?s.getMonths():s.getDays();else if(W.target.classList.contains("jcalendar-set-month")){var O=parseInt(W.target.getAttribute("data-value"));s.options.type=="year-month-picker"?s.update(W.target,O):(s.date[1]=O,s.getDays())}else N=="jcalendar-confirm"||N=="jcalendar-update"||N=="jcalendar-close"?s.close(null,!0):N=="jcalendar-backdrop"?s.close(!1,!1):N=="jcalendar-reset"?s.reset():W.target.classList.contains("jcalendar-set-day")&&W.target.innerText&&s.update(W.target)}else s.close(!1,!1)},ne=function(W){if(W.target.value&&W.target.value.length>3){var K=k.extractDateFromString(W.target.value,s.options.format);K&&s.setValue(K)}},re=function(){var W=z.querySelector(".jcalendar-selected");W&&W.classList.contains("jcalendar-disabled")?(Ge.setAttribute("disabled","disabled"),ve.setAttribute("disabled","disabled"),ue.setAttribute("disabled","disabled")):(Ge.removeAttribute("disabled"),ve.removeAttribute("disabled"),ue.removeAttribute("disabled")),typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())},z=null,R=null,F=null,q=null,ce=null,me=null,fe=null,we=null,He=null,Be=null,Fe=null,Ke=null,Ge=null,ve=null,ue=null,Ae=function(){D.tagName=="INPUT"&&D.value&&(p.value=D.value),R=document.createElement("div"),R.className="jcalendar-reset",F=document.createElement("div"),F.className="jcalendar-confirm",Be=document.createElement("div"),Be.className="jcalendar-controls",Be.style.borderBottom="1px solid #ddd",Be.appendChild(R),Be.appendChild(F),q=document.createElement("div"),q.className="jcalendar-container",ce=document.createElement("div"),ce.className="jcalendar-content",q.appendChild(ce),D.tagName=="DIV"?(z=D,z.classList.add("jcalendar-inline")):(ce.appendChild(Be),z=document.createElement("div"),z.className="jcalendar"),z.classList.add("jcalendar-container"),z.appendChild(q);var W=document.createElement("div");W.className="jcalendar-table",ce.appendChild(W);var K=document.createElement("td");K.setAttribute("colspan","2"),K.className="jcalendar-prev",me=document.createElement("span"),me.className="jcalendar-year",fe=document.createElement("span"),fe.className="jcalendar-month";var N=document.createElement("td");N.className="jcalendar-header",N.setAttribute("colspan","3"),N.appendChild(fe),N.appendChild(me);var O=document.createElement("td");O.setAttribute("colspan","2"),O.className="jcalendar-next";var G=document.createElement("thead"),ge=document.createElement("tr");ge.appendChild(K),ge.appendChild(N),ge.appendChild(O),G.appendChild(ge),we=document.createElement("table"),He=document.createElement("tbody"),we.setAttribute("cellpadding","0"),we.setAttribute("cellspacing","0"),we.appendChild(G),we.appendChild(He),W.appendChild(we),ve=document.createElement("select"),ve.className="jcalendar-select",ve.onchange=function(){s.date[3]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var ae=0;ae<24;ae++){var X=document.createElement("option");X.value=ae,X.innerHTML=l.two(ae),ve.appendChild(X)}ue=document.createElement("select"),ue.className="jcalendar-select",ue.onchange=function(){s.date[4]=this.value,typeof s.options.onupdate=="function"&&s.options.onupdate(D,s.getValue())};for(var ae=0;ae<60;ae++){var X=document.createElement("option");X.value=ae,X.innerHTML=l.two(ae),ue.appendChild(X)}var Le=document.createElement("div");Le.className="jcalendar-controls",Fe=document.createElement("div"),Fe.className="jcalendar-time",Fe.style.maxWidth="140px",Fe.appendChild(ve),Fe.appendChild(ue),Ge=document.createElement("button"),Ge.setAttribute("type","button"),Ge.className="jcalendar-update",Ke=document.createElement("div"),Ke.style.flexGrow="10",Ke.appendChild(Ge),Le.appendChild(Fe),D.tagName=="INPUT"&&Le.appendChild(Ke),ce.appendChild(Le);var _e=document.createElement("div");_e.className="jcalendar-backdrop",z.appendChild(_e),D.addEventListener("keyup",ne),z.addEventListener("swipeleft",function(Q){L.slideLeft(we,0,function(){s.next(),L.slideRight(we,1)}),Q.preventDefault(),Q.stopPropagation()}),z.addEventListener("swiperight",function(Q){L.slideRight(we,0,function(){s.prev(),L.slideLeft(we,1)}),Q.preventDefault(),Q.stopPropagation()}),"ontouchend"in document.documentElement?(z.addEventListener("touchend",H),D.addEventListener("touchend",s.open)):(z.addEventListener("mouseup",H),D.addEventListener("mouseup",s.open)),k.hasEvents||(k.hasEvents=!0,document.addEventListener("keydown",k.keydown)),s.setOptions(p),D.tagName=="INPUT"?(D.parentNode.insertBefore(z,D.nextSibling),D.setAttribute("autocomplete","off"),D.classList.add("jcalendar-input"),D.value=s.setLabel(s.getValue(),s.options)):(s.getDays(),s.options.time&&(ve.value=s.date[3],ue.value=s.date[4])),s.options.opened==!0&&s.open(),s.options.controls==!1&&q.classList.add("jcalendar-hide-controls"),D.change=s.setValue,D.val=function(Q){if(Q===void 0)return s.getValue();s.setValue(Q)},D.calendar=z.calendar=s};return Ae(),s});return k.keydown=function(D){var p=null;(p=k.current)&&(D.which==13?p.close(!1,!0):D.which==27&&p.close(!1,!1))},k.prettify=function(D,p){if(!p)var p={justNow:"Just now",xMinutesAgo:"{0}m ago",xHoursAgo:"{0}h ago",xDaysAgo:"{0}d ago",xWeeksAgo:"{0}w ago",xMonthsAgo:"{0} mon ago",xYearsAgo:"{0}y ago"};D.indexOf("GMT")===-1&&D.indexOf("Z")===-1&&(D+=" GMT");var s=new Date,H=new Date(D),ne=parseInt((s-H)/1e3/60);if(String.prototype.format=function(z){return this.replace("{0}",z)},ne==0)var re=p.justNow;else if(ne<90)var re=p.xMinutesAgo.format(ne);else if(ne<1440)var re=p.xHoursAgo.format(Math.round(ne/60));else if(ne<20160)var re=p.xDaysAgo.format(Math.round(ne/1440));else if(ne<43200)var re=p.xWeeksAgo.format(Math.round(ne/10080));else if(ne<1036800)var re=p.xMonthsAgo.format(Math.round(ne/43200));else var re=p.xYearsAgo.format(Math.round(ne/525600));return re},k.prettifyAll=function(){for(var D=document.querySelectorAll(".prettydate"),p=0;p<D.length;p++)D[p].getAttribute("data-date")?D[p].innerHTML=k.prettify(D[p].getAttribute("data-date")):D[p].innerHTML&&(D[p].setAttribute("title",D[p].innerHTML),D[p].setAttribute("data-date",D[p].innerHTML),D[p].innerHTML=k.prettify(D[p].innerHTML))},k.now=M.now,k.toArray=M.toArray,k.dateToNum=M.dateToNum,k.numToDate=M.numToDate,k.weekdays=M.weekdays,k.months=M.months,k.weekdaysShort=M.weekdaysShort,k.monthsShort=M.monthsShort,k.extractDateFromString=Y.extractDateFromString,k.getDateString=Y.getDateString,k}var ie=P();function he(){var k={material:[["#ffebee","#fce4ec","#f3e5f5","#e8eaf6","#e3f2fd","#e0f7fa","#e0f2f1","#e8f5e9","#f1f8e9","#f9fbe7","#fffde7","#fff8e1","#fff3e0","#fbe9e7","#efebe9","#fafafa","#eceff1"],["#ffcdd2","#f8bbd0","#e1bee7","#c5cae9","#bbdefb","#b2ebf2","#b2dfdb","#c8e6c9","#dcedc8","#f0f4c3","#fff9c4","#ffecb3","#ffe0b2","#ffccbc","#d7ccc8","#f5f5f5","#cfd8dc"],["#ef9a9a","#f48fb1","#ce93d8","#9fa8da","#90caf9","#80deea","#80cbc4","#a5d6a7","#c5e1a5","#e6ee9c","#fff59d","#ffe082","#ffcc80","#ffab91","#bcaaa4","#eeeeee","#b0bec5"],["#e57373","#f06292","#ba68c8","#7986cb","#64b5f6","#4dd0e1","#4db6ac","#81c784","#aed581","#dce775","#fff176","#ffd54f","#ffb74d","#ff8a65","#a1887f","#e0e0e0","#90a4ae"],["#ef5350","#ec407a","#ab47bc","#5c6bc0","#42a5f5","#26c6da","#26a69a","#66bb6a","#9ccc65","#d4e157","#ffee58","#ffca28","#ffa726","#ff7043","#8d6e63","#bdbdbd","#78909c"],["#f44336","#e91e63","#9c27b0","#3f51b5","#2196f3","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#9e9e9e","#607d8b"],["#e53935","#d81b60","#8e24aa","#3949ab","#1e88e5","#00acc1","#00897b","#43a047","#7cb342","#c0ca33","#fdd835","#ffb300","#fb8c00","#f4511e","#6d4c41","#757575","#546e7a"],["#d32f2f","#c2185b","#7b1fa2","#303f9f","#1976d2","#0097a7","#00796b","#388e3c","#689f38","#afb42b","#fbc02d","#ffa000","#f57c00","#e64a19","#5d4037","#616161","#455a64"],["#c62828","#ad1457","#6a1b9a","#283593","#1565c0","#00838f","#00695c","#2e7d32","#558b2f","#9e9d24","#f9a825","#ff8f00","#ef6c00","#d84315","#4e342e","#424242","#37474f"],["#b71c1c","#880e4f","#4a148c","#1a237e","#0d47a1","#006064","#004d40","#1b5e20","#33691e","#827717","#f57f17","#ff6f00","#e65100","#bf360c","#3e2723","#212121","#263238"]],fire:[["0b1a6d","840f38","b60718","de030b","ff0c0c","fd491c","fc7521","faa331","fbb535","ffc73a"],["071147","5f0b28","930513","be0309","ef0000","fa3403","fb670b","f9991b","faad1e","ffc123"],["03071e","370617","6a040f","9d0208","d00000","dc2f02","e85d04","f48c06","faa307","ffba08"],["020619","320615","61040d","8c0207","bc0000","c82a02","d05203","db7f06","e19405","efab00"],["020515","2d0513","58040c","7f0206","aa0000","b62602","b94903","c57205","ca8504","d89b00"]],baby:[["eddcd2","fff1e6","fde2e4","fad2e1","c5dedd","dbe7e4","f0efeb","d6e2e9","bcd4e6","99c1de"],["e1c4b3","ffd5b5","fab6ba","f5a8c4","aacecd","bfd5cf","dbd9d0","baceda","9dc0db","7eb1d5"],["daa990","ffb787","f88e95","f282a9","8fc4c3","a3c8be","cec9b3","9dbcce","82acd2","649dcb"],["d69070","ff9c5e","f66770","f05f8f","74bbb9","87bfae","c5b993","83aac3","699bca","4d89c2"],["c97d5d","f58443","eb4d57","e54a7b","66a9a7","78ae9c","b5a67e","7599b1","5c88b7","4978aa"]],chart:[["#C1D37F","#4C5454","#FFD275","#66586F","#D05D5B","#C96480","#95BF8F","#6EA240","#0F0F0E","#EB8258","#95A3B3","#995D81"]]},D=function(p){return k[p]?k[p]:k.material};return D.get=function(p){return k[p]?k[p]:k},D.set=function(p,s){k[p]=s},D}var oe=he();function be(k,D){var p={};p.options={};var s={data:[],position:null,allowCreate:!1,allowChangePosition:!1,onclick:null,onload:null,onchange:null,oncreate:null,ondelete:null,onbeforecreate:null,onchangeposition:null,animation:!1,hideHeaders:!1,padding:null,palette:null,maxWidth:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];k.classList.add("jtabs");var ne=null,re=null,z=null;let R=function(fe){p.options.animation&&setTimeout(function(){let we=p.headers.children[fe].getBoundingClientRect();p.options.palette==="modern"?(z.style.width=we.width-4+"px",z.style.left=p.headers.children[fe].offsetLeft+2+"px"):(z.style.width=we.width+"px",z.style.left=p.headers.children[fe].offsetLeft+"px"),p.options.position==="bottom"?z.style.top="0px":z.style.bottom="0px"},50)};var F=function(fe){typeof p.headers.scrollTo=="function"?p.headers.scrollTo({left:fe,behavior:"smooth"}):p.headers.scrollLeft=fe,fe<=1?ne.classList.add("disabled"):ne.classList.remove("disabled"),fe>=p.headers.scrollWidth-p.headers.offsetWidth?re.classList.add("disabled"):re.classList.remove("disabled"),p.headers.scrollWidth<=p.headers.offsetWidth?(ne.style.display="none",re.style.display="none"):(ne.style.display="",re.style.display="")};if(p.setBorder=R,p.open=function(fe){let we=Array.from(p.content.children);if(p.content.children[fe]){for(var He=null,Be=0;Be<p.headers.children.length;Be++)p.headers.children[Be].classList.contains("jtabs-selected")&&(He=Be),p.headers.children[Be].classList.remove("jtabs-selected"),p.headers.children[Be].removeAttribute("aria-selected"),p.content.children[Be]&&p.content.children[Be].classList.remove("jtabs-selected");if(p.headers.children[fe].classList.add("jtabs-selected"),p.headers.children[fe].setAttribute("aria-selected","true"),p.content.children[fe]&&p.content.children[fe].classList.add("jtabs-selected"),He!=fe&&typeof p.options.onchange=="function"&&p.content.children[fe]&&p.options.onchange(k,p,fe,p.headers.children[fe],p.content.children[fe]),p.options.hideHeaders==!0&&p.headers.children.length<3&&p.options.allowCreate==!1)p.headers.parentNode.style.display="none";else{p.headers.parentNode.style.display="";var Fe=p.headers.children[fe].offsetLeft,Ke=Fe+p.headers.children[fe].offsetWidth,Ge=p.headers.scrollLeft,ve=Ge+p.headers.offsetWidth;Ge<=Fe&&ve>=Ke||F(Fe-1),R(fe)}}},p.selectIndex=function(fe){var we=Array.prototype.indexOf.call(p.headers.children,fe);return we>=0&&p.open(we),we},p.rename=function(fe,we){we||(we=prompt("New title",p.headers.children[fe].innerText)),p.headers.children[fe].innerText=we,R(p.getActive())},p.create=function(fe,we){if(typeof p.options.onbeforecreate=="function"){var He=p.options.onbeforecreate(k,fe);if(He===!1)return!1;fe=He}var Be=p.appendElement(fe);return typeof p.options.oncreate=="function"&&p.options.oncreate(k,Be),R(p.getActive()),Be},p.remove=function(fe){return p.deleteElement(fe)},p.nextNumber=function(){for(var fe=0,we=0;we<p.headers.children.length;we++){var He=p.headers.children[we].innerText.match(/[0-9].*/);He>fe&&(fe=parseInt(He))}return fe?fe++:fe=1,fe},p.deleteElement=function(fe){let we=p.getActive();if(p.headers.children[fe])p.headers.removeChild(p.headers.children[fe]),p.content.removeChild(p.content.children[fe]);else return!1;if(we===fe)p.open(0);else{let He=p.getActive()||0;R(He)}typeof p.options.ondelete=="function"&&p.options.ondelete(k,fe)},p.appendElement=function(fe,we,He,Be){if(!fe)var fe=prompt("Title?","");if(fe){let Ge=l.guid(),ve=l.guid();var Fe=document.createElement("div");Fe.setAttribute("id",ve),Fe.setAttribute("role","tabpanel"),Fe.setAttribute("aria-labelledby",Ge);var Ke=document.createElement("div");if(Ke.setAttribute("id",Ge),Ke.setAttribute("role","tab"),Ke.setAttribute("aria-controls",ve),Ke.textContent=fe,Ke.content=Fe,typeof Be>"u")p.content.appendChild(Fe),p.headers.insertBefore(Ke,p.headers.lastChild);else{let ue=p.content.children[Be];ue?p.content.insertBefore(Fe,ue):p.content.appendChild(Fe),ue=p.headers.children[Be]||p.headers.lastChild,p.headers.insertBefore(Ke,ue)}return p.options.allowChangePosition&&Ke.setAttribute("draggable","true"),He!==!1&&p.selectIndex(Ke),typeof we=="function"&&we(Fe,Ke),Fe}},p.getActive=function(){for(var fe=0;fe<p.headers.children.length;fe++)if(p.headers.children[fe].classList.contains("jtabs-selected"))return fe;return!1},p.updateContent=function(fe,we){if(typeof we!="string")var He=we;else{var He=document.createElement("div");He.innerHTML=we}p.content.children[fe].classList.contains("jtabs-selected")&&we.classList.add("jtabs-selected"),p.content.replaceChild(we,p.content.children[fe]),R()},p.updatePosition=function(fe,we,He,Be){if(fe>we?p.content.insertBefore(p.content.children[fe],p.content.children[we]):p.content.insertBefore(p.content.children[fe],p.content.children[we].nextSibling),Be!==!1)p.open(we);else{let Fe=p.getActive();we<Fe&&p.setBorder(Fe)}!He&&typeof p.options.onchangeposition=="function"&&p.options.onchangeposition(p.headers,fe,we)},p.move=function(fe,we,He,Be){fe>we?p.headers.insertBefore(p.headers.children[fe],p.headers.children[we]):p.headers.insertBefore(p.headers.children[fe],p.headers.children[we].nextSibling),p.updatePosition(fe,we,He,Be)},p.setBorder=R,p.init=function(){k.textContent="",p.headers=document.createElement("div"),p.content=document.createElement("div"),p.headers.classList.add("jtabs-headers"),p.headers.setAttribute("role","tablist"),p.content.classList.add("jtabs-content"),p.content.setAttribute("role","region"),p.content.setAttribute("aria-label","Tab Panels"),p.options.palette?k.classList.add("jtabs-modern"):k.classList.remove("jtabs-modern"),p.options.padding&&(p.content.style.padding=parseInt(p.options.padding)+"px");var fe=document.createElement("div");fe.className="jtabs-headers-container",fe.appendChild(p.headers),p.options.maxWidth&&(fe.style.maxWidth=parseInt(p.options.maxWidth)+"px");var we=document.createElement("div");if(we.className="jtabs-controls",we.setAttribute("draggable","false"),fe.appendChild(we),p.options.position=="bottom"?(k.appendChild(p.content),k.appendChild(fe)):(k.appendChild(fe),k.appendChild(p.content)),p.options.allowCreate==!0){var He=document.createElement("div");He.className="jtabs-add",He.onclick=function(){p.create()},we.appendChild(He)}ne=document.createElement("div"),ne.className="jtabs-prev",ne.onclick=function(){F(p.headers.scrollLeft-p.headers.offsetWidth)},we.appendChild(ne),re=document.createElement("div"),re.className="jtabs-next",re.onclick=function(){F(p.headers.scrollLeft+p.headers.offsetWidth)},we.appendChild(re);for(var Be=0;Be<p.options.data.length;Be++){if(p.options.data[Be].titleElement)var Fe=p.options.data[Be].titleElement;else var Fe=document.createElement("div");if(p.options.data[Be].icon){var Ke=document.createElement("div"),Ge=document.createElement("i");Ge.classList.add("material-icons"),Ge.textContent=p.options.data[Be].icon,Ke.appendChild(Ge),Fe.appendChild(Ke)}if(p.options.data[Be].title){var ve=document.createTextNode(p.options.data[Be].title);Fe.appendChild(ve)}if(p.options.data[Be].width&&(Fe.style.width=p.options.data[Be].width),p.options.data[Be].contentElement)var ue=p.options.data[Be].contentElement;else{var ue=document.createElement("div");ue.innerHTML=p.options.data[Be].content}p.headers.appendChild(Fe),p.content.appendChild(ue)}z=document.createElement("div"),z.className="jtabs-border",p.headers.appendChild(z),p.options.animation&&k.classList.add("jtabs-animation"),p.headers.addEventListener("click",function(Ae){if(Ae.target.parentNode.classList.contains("jtabs-headers"))var W=Ae.target;else if(Ae.target.tagName=="I")var W=Ae.target.parentNode.parentNode;else var W=Ae.target.parentNode;var K=p.selectIndex(W);typeof p.options.onclick=="function"&&p.options.onclick(k,p,K,p.headers.children[K],p.content.children[K])}),p.headers.addEventListener("contextmenu",function(Ae){p.selectIndex(Ae.target)}),p.headers.children.length&&p.open(0),F(0),p.options.allowChangePosition==!0&&u(p.headers,{direction:1,ondrop:function(Ae,W,K){p.updatePosition(W,K)}}),typeof p.options.onload=="function"&&p.options.onload(k,p)},k.children[0]&&k.children[0].children.length)for(var q=0;q<k.children[0].children.length;q++){var ce=p.options.data&&p.options.data[q]?p.options.data[q]:{};k.children[1]&&k.children[1].children[q]?(ce.titleElement=k.children[0].children[q],ce.contentElement=k.children[1].children[q]):ce.contentElement=k.children[0].children[q],p.options.data[q]=ce}var me=!1;if(p.options.data)for(var q=0;q<p.options.data.length;q++)p.options.data[q].url&&(w({url:p.options.data[q].url,type:"GET",dataType:"text/html",index:q,success:function(we){p.options.data[this.index].content=we},complete:function(){p.init()}}),me=!0);return me||p.init(),k.tabs=p,p}function se(k,D){if(k.color)return k.color.setOptions(D,!0);var p={type:"color"};p.options={};var s=null,H=null,ne=null,re=null,z=null,R=null,F=null;p.setOptions=function(O,G){var ge={placeholder:"",value:null,onopen:null,onclose:null,onchange:null,closeOnChange:!0,palette:null,position:null,doneLabel:"Done",resetLabel:"Reset",fullscreen:!1,opened:!1};O||(O={}),O&&!O.palette&&(O.palette=oe());for(var ae in ge)O&&O.hasOwnProperty(ae)?p.options[ae]=O[ae]:(typeof p.options[ae]>"u"||G===!0)&&(p.options[ae]=ge[ae]);return re&&(re.innerHTML=p.options.resetLabel),z&&(z.innerHTML=p.options.doneLabel),p.options.palette&&F&&F.updateContent(0,He()),typeof p.options.value=="string"&&(k.value=p.options.value,k.tagName==="INPUT"&&(k.style.color=k.value,k.style.backgroundColor=k.value)),p.options.placeholder?k.setAttribute("placeholder",p.options.placeholder):k.getAttribute("placeholder")&&k.removeAttribute("placeholder"),p},p.select=function(O){var G=s.querySelector(".jcolor-selected");G&&G.classList.remove("jcolor-selected"),p.values[O]&&p.values[O].classList.add("jcolor-selected"),p.options.value=O},p.open=function(){if(!s.classList.contains("jcolor-focus")){A(p,!0),s.classList.add("jcolor-focus"),p.options.value&&p.select(p.options.value),ne.style.marginTop="",ne.style.marginLeft="";var O=ne.getBoundingClientRect(),G=l.getWindowWidth(),ge=l.getWindowHeight();if(G<800||p.options.fullscreen==!0?(ne.classList.add("jcolor-fullscreen"),L.slideBottom(ne,1),H.style.display="block"):(ne.classList.contains("jcolor-fullscreen")&&(ne.classList.remove("jcolor-fullscreen"),H.style.display=""),p.options.position?ne.style.position="fixed":ne.style.position="",O.left+O.width>G&&(ne.style.marginLeft=-1*(O.left+O.width-(G-20))+"px"),O.top+O.height>ge&&(ne.style.marginTop=-1*(O.top+O.height-(ge-20))+"px")),typeof p.options.onopen=="function"&&p.options.onopen(k,p),F.setBorder(F.getActive()),p.options.value){var ae=we(p.options.value);Ae.forEach(function(X,Le){X.value=ae[Le],X.dispatchEvent(new Event("input"))})}}},p.close=function(O){return s.classList.contains("jcolor-focus")&&(s.classList.remove("jcolor-focus"),H.style.display="",!O&&typeof p.options.onclose=="function"&&p.options.onclose(k,p),A(p,!1)),p.options.value},p.setValue=function(O){O||(O=""),O!=p.options.value&&(p.options.value=O,ue=O,p.select(O),typeof p.options.onchange=="function"&&p.options.onchange(k,O,p),k.value!=p.options.value&&(k.value=p.options.value,k.tagName==="INPUT"&&(k.style.color=k.value,k.style.backgroundColor=k.value),typeof k.oninput=="function"&&k.oninput({type:"input",target:k,value:k.value})),p.options.closeOnChange==!0&&p.close())},p.getValue=function(){return p.options.value};var q=!1,ce=function(O){var G=O.toString(16);return G.length===1?"0"+G:G},me=function(O,G,ge){return"#"+ce(O)+ce(G)+ce(ge)},fe=function(O){return parseInt("0x"+O)},we=function(O){return[fe(O.substr(1,2)),fe(O.substr(3,2)),fe(O.substr(5,2))]},He=function(){var O=document.createElement("div");O.className="jcolor-grid",p.values=[];var G=document.createElement("table");G.setAttribute("cellpadding","7"),G.setAttribute("cellspacing","0");for(var ge=0;ge<p.options.palette.length;ge++){for(var ae=document.createElement("tr"),X=0;X<p.options.palette[ge].length;X++){var Le=document.createElement("td"),_e=p.options.palette[ge][X];_e.length<7&&_e.substr(0,1)!=="#"&&(_e="#"+_e),Le.style.backgroundColor=_e,Le.setAttribute("data-value",_e),Le.innerHTML="",ae.appendChild(Le),p.options.value==_e&&Le.classList.add("jcolor-selected"),p.values[_e]=Le}G.appendChild(ae)}return O.appendChild(G),O},Be=document.createElement("canvas");Be.width=200,Be.height=160;var Fe=Be.getContext("2d"),Ke=function(){var O=R.firstChild.getBoundingClientRect();Be.width=O.width-14,Ge()},Ge=function(){var O=Fe.createLinearGradient(0,0,Be.width,0);O.addColorStop(0,"rgb(255,0,0)"),O.addColorStop(.15,"rgb(255,0,255)"),O.addColorStop(.33,"rgb(0,0,255)"),O.addColorStop(.49,"rgb(0,255,255)"),O.addColorStop(.67,"rgb(0,255,0)"),O.addColorStop(.84,"rgb(255,255,0)"),O.addColorStop(1,"rgb(255,0,0)"),Fe.fillStyle=O,Fe.fillRect(0,0,Be.width,Be.height),O=Fe.createLinearGradient(0,0,0,Be.height),O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.5,"rgba(255,255,255,0)"),O.addColorStop(.5,"rgba(0,0,0,0)"),O.addColorStop(1,"rgba(0,0,0,1)"),Fe.fillStyle=O,Fe.fillRect(0,0,Be.width,Be.height)},ve=function(){var O=document.createElement("div");O.className="jcolor-hsl";var G=document.createElement("div");G.className="jcolor-point";var ge=document.createElement("div");ge.appendChild(Be),ge.appendChild(G),O.appendChild(ge);var ae=function(X,Le,_e){if(X===1){var Q=O.getBoundingClientRect(),de=Le-Q.left,Ce=_e-Q.top;de<0&&(de=0),Ce<0&&(Ce=0),de>Q.width&&(de=Q.width),Ce>Q.height&&(Ce=Q.height),G.style.left=de+"px",G.style.top=Ce+"px";var Te=Fe.getImageData(de,Ce,1,1).data;ue=me(Te[0],Te[1],Te[2])}};return O.addEventListener("mousedown",function(X){ae(X.buttons,X.clientX,X.clientY)}),O.addEventListener("mousemove",function(X){ae(X.buttons,X.clientX,X.clientY)}),O.addEventListener("touchmove",function(X){ae(1,X.changedTouches[0].clientX,X.changedTouches[0].clientY)}),O},ue="",Ae=[],W=function(){if(ue!=="")for(var O=0;O<Ae.length;O++){var G=we(ue);G[O]=0;var ge="linear-gradient(90deg, rgb(";ge+=G.join(", "),ge+="), rgb(",G[O]=255,ge+=G.join(", "),ge+="))",Ae[O].style.backgroundImage=ge}},K=function(){var O=document.createElement("div");O.className="jcolor-sliders";var G=document.createElement("div"),ge=function(_e){var Q=document.createElement("div");Q.className="jcolor-sliders-input-container";var de=document.createElement("label");de.innerText=_e;var Ce=document.createElement("div");Ce.className="jcolor-sliders-input-subcontainer";var Te=document.createElement("input");Te.type="range",Te.min=0,Te.max=255,Te.value=0,Te.setAttribute("aria-label","Color value"),Te.setAttribute("aria-valuemin","0"),Te.setAttribute("aria-valuemax","255"),Te.setAttribute("aria-valuenow","0"),Q.appendChild(de),Ce.appendChild(Te);var $e=document.createElement("div");return $e.innerText=Te.value,Te.addEventListener("input",function(){$e.innerText=Te.value}),Ce.appendChild($e),Q.appendChild(Ce),G.appendChild(Q),Te};Ae=[ge("Red"),ge("Green"),ge("Blue")],O.appendChild(G);var ae=document.createElement("div");ae.className="jcolor-sliders-final-color";var X=document.createElement("div");X.style.visibility="hidden",X.innerText="a",ae.appendChild(X);var Le=function(){var _e=me(parseInt(Ae[0].value),parseInt(Ae[1].value),parseInt(Ae[2].value));X.innerText=_e,X.style.color=_e,X.style.removeProperty("visibility"),ue=_e};return Ae.forEach(function(_e){_e.addEventListener("input",function(){Le(),W()})}),O.appendChild(ae),O},N=function(){p.setOptions(D),k.tagName=="INPUT"&&(k.classList.add("jcolor-input"),k.readOnly=!0),s=document.createElement("div"),s.className="jcolor",H=document.createElement("div"),H.className="jcolor-backdrop",s.appendChild(H),ne=document.createElement("div"),ne.className="jcolor-content";var O=document.createElement("div");O.className="jcolor-controls",ne.appendChild(O),re=document.createElement("div"),re.className="jcolor-reset",re.innerHTML=p.options.resetLabel,O.appendChild(re),z=document.createElement("div"),z.className="jcolor-close",z.innerHTML=p.options.doneLabel,O.appendChild(z),R=document.createElement("div"),ne.appendChild(R),F=be(R,{animation:!0,data:[{title:"Grid",contentElement:He()},{title:"Spectrum",contentElement:ve()},{title:"Sliders",contentElement:K()}],onchange:function(G,ge,ae){if(ae===1)Ke();else{var X=ue!==""?ue:p.getValue();if(ae===2&&X){var Le=we(X);Ae.forEach(function(_e,Q){_e.value=Le[Q],_e.dispatchEvent(new Event("input"))})}}},palette:"modern"}),s.appendChild(ne),k.tagName=="INPUT"?k.parentNode.insertBefore(s,k.nextSibling):k.appendChild(s),s.addEventListener("click",function(G){if(G.target.tagName=="TD"){var ge=G.target.getAttribute("data-value");ge&&p.setValue(ge)}else G.target.classList.contains("jcolor-reset")?(p.setValue(""),p.close()):G.target.classList.contains("jcolor-close")?(F.getActive()>0&&p.setValue(ue),p.close()):G.target.classList.contains("jcolor-backdrop")?p.close():p.open()}),k.addEventListener("mouseup",function(G){p.open()}),window.addEventListener("resize",function(){s.classList.contains("jcolor-focus")&&F.getActive()==1&&Ke()}),p.options.opened==!0&&p.open(),k.change=p.setValue,k.val=function(G){if(G===void 0)return p.getValue();p.setValue(G)},k.color=p,s.color=p};return p.toHex=function(O){var G=function(ge){return("0"+parseInt(ge).toString(16)).slice(-2)};if(O)return/^#[0-9A-F]{6}$/i.test(O)?O:(O=O.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/),O&&O.length?"#"+G(O[1])+G(O[2])+G(O[3]):"")},N(),p}function te(){var k=function(D,p){var s={type:"contextmenu"};s.options={};var H={items:null,onclick:null};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];D.classList.add("jcontextmenu"),s.open=function(R,F){if(F&&(s.options.items=F,s.create(F)),k.current&&k.current.close(),A(s,!0),D.classList.add("jcontextmenu-focus"),k.current=s,s.options.items&&s.options.items.length>0||D.children.length){if(R.target)if(R.changedTouches&&R.changedTouches[0])q=R.changedTouches[0].clientX,ce=R.changedTouches[0].clientY;else var q=R.clientX,ce=R.clientY;else var q=R.x,ce=R.y;var me=D.getBoundingClientRect();if(window.innerHeight<ce+me.height){var fe=ce-me.height;fe<0&&(fe=0),D.style.top=fe+"px"}else D.style.top=ce+"px";window.innerWidth<q+me.width?q-me.width>0?D.style.left=q-me.width+"px":D.style.left="10px":D.style.left=q+"px"}},s.isOpened=function(){return!!D.classList.contains("jcontextmenu-focus")},s.close=function(){D.classList.contains("jcontextmenu-focus")&&D.classList.remove("jcontextmenu-focus"),A(s,!1)},s.create=function(R){D.innerHTML="";var F=re();D.appendChild(F);for(var q=0;q<R.length;q++){var ce=z(R[q]);D.appendChild(ce)}};function re(){var R=document.createElement("div");R.classList.add("header"),R.addEventListener("click",function(ce){ce.preventDefault(),ce.stopPropagation()});var F=document.createElement("a");F.classList.add("title"),F.innerHTML=o.translate("Menu"),R.appendChild(F);var q=document.createElement("a");return q.classList.add("close"),q.innerHTML=o.translate("close"),q.addEventListener("click",function(ce){s.close()}),R.appendChild(q),R}function z(R){if(R.type&&(R.type=="line"||R.type=="divisor"))var F=document.createElement("hr");else{var F=document.createElement("div"),q=document.createElement("a");if(q.innerHTML=R.title,R.tooltip&&F.setAttribute("title",R.tooltip),R.icon&&F.setAttribute("data-icon",R.icon),R.id&&(F.id=R.id),R.disabled)F.className="jcontextmenu-disabled";else if(R.onclick){let Ke=R.onclick;F.addEventListener("mousedown",function(Ge){Ge.preventDefault()}),F.addEventListener("mouseup",function(Ge){Ke(this,Ge)})}if(F.appendChild(q),R.submenu){var ce=document.createElement("span");ce.innerHTML="&#9658;",F.appendChild(ce),F.classList.add("jcontexthassubmenu");var me=document.createElement("div");me.classList.add("jcontextmenu"),me.setAttribute("tabindex","900");for(var fe=R.submenu,we=0;we<fe.length;we++){var He=z(fe[we]);me.appendChild(He)}F.appendChild(me),F.addEventListener("mouseenter",function(){me.style.left="",me.style.right="",me.style.minWidth=F.offsetWidth+"px",me.style.display="block",me.style.opacity="0",me.style.pointerEvents="none";var Ke=F.getBoundingClientRect(),Ge=me.getBoundingClientRect(),ve=window.innerWidth||document.documentElement.clientWidth,ue=Ke.right+Ge.width,Ae=Ke.left-Ge.width;ue>ve&&Ae>=0?(me.style.left="auto",me.style.right="99%"):ue>ve&&Ae<0?(me.style.left="32px",me.style.right="auto",me.style.top="100%"):(me.style.left="99%",me.style.right="auto"),me.style.opacity="",me.style.pointerEvents="",me.style.display=""}),F.addEventListener("mouseleave",function(){me.style.left="",me.style.right="",me.style.minWidth=""})}else if(R.shortcut){var Be=document.createElement("span");Be.innerHTML=R.shortcut,F.appendChild(Be)}}return F}return typeof s.options.onclick=="function"&&D.addEventListener("click",function(R){s.options.onclick(s,R)}),s.options.items&&s.create(s.options.items),window.addEventListener("mousewheel",function(){s.close()}),D.contextmenu=s,s};return k}var J=te();function ee(){var k=(function(D,p){if(D.dropdown)return D.dropdown.setOptions(p,!0);var s={type:"dropdown"};s.options={};var H=function(W,K){W&&W.length&&(s.options.sortResults!==!1&&(typeof s.options.sortResults=="function"?W.sort(s.options.sortResults):W.sort(ne)),s.setData(W)),typeof s.options.onload=="function"&&s.options.onload(D,s,W,K),K&&z(K),K==null&&(s.options.value=""),D.value=s.options.value,s.options.opened==!0&&s.open()},ne=function(W,K){var N,O;return typeof W=="string"?N=W:W.text?N=W.text:W.name&&(N=W.name),typeof K=="string"?O=K:K.text?O=K.text:K.name&&(O=K.name),typeof N=="string"||typeof O=="string"?(typeof N!="string"&&(N=""+N),typeof O!="string"&&(O=""+O),N.localeCompare(O)):N-O},re=function(){s.value={};for(var W=0;W<s.items.length;W++)s.items[W].selected==!0&&(s.items[W].element&&s.items[W].element.classList.remove("jdropdown-selected"),s.items[W].selected=null);s.options.value="",D.value=""},z=function(W){if(re(),W!==null)if(!W)typeof s.value[""]<"u"&&(s.value[""]="");else{Array.isArray(W)||(W=(""+W).split(";"));for(var K=0;K<W.length;K++)s.value[W[K]]=""}for(var K=0;K<s.items.length;K++)typeof s.value[R(K)]<"u"&&(s.items[K].element&&s.items[K].element.classList.add("jdropdown-selected"),s.items[K].selected=!0,s.value[R(K)]=F(K));s.options.value=Object.keys(s.value).join(";"),s.header.value=s.getText()},R=function(W,K){if(s.options.format)var N="id";else var N="value";return s.items[W]?K!==void 0?s.items[W].data[N]=K:s.items[W].data[N]:""},F=function(W,K){if(s.options.format)var N="name";else var N="text";return s.items[W]?K!==void 0?s.items[W].data[N]=K:s.items[W].data[N]:""},q=function(){return Object.keys(s.value)},ce=function(){for(var W=[],K=Object.keys(s.value),N=0;N<K.length;N++)W.push(s.value[K[N]]);return W};s.setOptions=function(W,K){W||(W={});var N={url:null,data:[],format:0,multiple:!1,autocomplete:!1,remoteSearch:!1,lazyLoading:!1,type:null,width:null,maxWidth:null,opened:!1,value:null,placeholder:"",newOptions:!1,position:!1,onchange:null,onload:null,onopen:null,onclose:null,onfocus:null,onblur:null,oninsert:null,onbeforeinsert:null,onsearch:null,onbeforesearch:null,sortResults:!1,autofocus:!1,prompt:null,allowEmpty:!0};for(var O in N)W&&W.hasOwnProperty(O)?s.options[O]=W[O]:(typeof s.options[O]>"u"||K===!0)&&(s.options[O]=N[O]);return(s.options.remoteSearch==!0||s.options.type==="searchbar")&&(s.options.autocomplete=!0),s.options.newOptions==!0?s.header.classList.add("jdropdown-add"):s.header.classList.remove("jdropdown-add"),s.options.autocomplete==!0?s.header.removeAttribute("readonly"):s.header.setAttribute("readonly","readonly"),s.options.placeholder?s.header.setAttribute("placeholder",s.options.placeholder):s.header.removeAttribute("placeholder"),D.classList.remove("jdropdown-searchbar"),D.classList.remove("jdropdown-picker"),D.classList.remove("jdropdown-list"),s.options.type=="searchbar"?D.classList.add("jdropdown-searchbar"):s.options.type=="list"?D.classList.add("jdropdown-list"):s.options.type=="picker"?D.classList.add("jdropdown-picker"):l.getWindowWidth()<800?s.options.autocomplete?(D.classList.add("jdropdown-searchbar"),s.options.type="searchbar"):(D.classList.add("jdropdown-picker"),s.options.type="picker"):(s.options.width?(D.style.width=s.options.width,D.style.minWidth=s.options.width):(D.style.removeProperty("width"),D.style.removeProperty("min-width")),D.classList.add("jdropdown-default"),s.options.type="default"),s.options.type=="searchbar"?me.appendChild(He):fe.insertBefore(He,fe.firstChild),s.options.url&&!W.data?w({url:s.options.url,method:"GET",dataType:"json",success:function(G){G&&H(G,s.options.value)}}):H(s.options.data,s.options.value),s};var me=null,fe=null,we=null,He=null,Be=null,Fe=null,Ke=null,Ge=function(){if(p||(p={}),D.tagName=="SELECT"){var W=k.extractFromDom(D,p);D=W.el,p=W.options}!p.placeholder&&D.getAttribute("placeholder")&&(p.placeholder=D.getAttribute("placeholder")),s.value={},s.items=[],s.groups=[],s.search="",s.results=null,D.classList.add("jdropdown"),me=document.createElement("div"),me.className="jdropdown-container-header",s.header=document.createElement("input"),s.header.className="jdropdown-header jss_object",s.header.type="text",s.header.setAttribute("autocomplete","off"),s.header.onfocus=function(){typeof s.options.onfocus=="function"&&s.options.onfocus(D)},s.header.onblur=function(){typeof s.options.onblur=="function"&&s.options.onblur(D)},s.header.onkeyup=function(K){s.options.autocomplete==!0&&!Ke?(s.search!=s.header.value.trim()&&(Ke=setTimeout(function(){s.find(s.header.value.trim()),Ke=null},400)),D.classList.contains("jdropdown-focus")||s.open()):s.options.autocomplete||s.next(K.key)},k.hasEvents||(k.hasEvents=!0,document.addEventListener("keydown",k.keydown)),fe=document.createElement("div"),fe.className="jdropdown-container",we=document.createElement("div"),we.className="jdropdown-content",He=document.createElement("div"),He.className="jdropdown-close",He.textContent="Done",Be=document.createElement("div"),Be.className="jdropdown-reset",Be.textContent="x",Be.onclick=function(){s.reset(),s.close()},Fe=document.createElement("div"),Fe.className="jdropdown-backdrop",me.appendChild(s.header),fe.appendChild(we),D.appendChild(me),D.appendChild(fe),D.appendChild(Fe),s.setOptions(p),"ontouchsend"in document.documentElement?D.addEventListener("touchsend",k.mouseup):D.addEventListener("mouseup",k.mouseup),s.options.lazyLoading==!0&&g(we,{loadUp:s.loadUp,loadDown:s.loadDown}),we.onwheel=function(K){K.stopPropagation()},D.change=s.setValue,D.val=function(K){if(K===void 0)return s.getValue(!!s.options.multiple);s.setValue(K)},D.dropdown=s};s.getUrl=function(){return s.options.url},s.setUrl=function(W,K){s.options.url=W,w({url:s.options.url,method:"GET",dataType:"json",success:function(N){s.setData(N),typeof K=="function"&&K(s)}})},s.setId=function(W,K){if(s.options.format)var N="id";else var N="value";typeof W=="object"?W[N]=K:s.items[W].data[N]=K};let ve=function(W,K){if(!W){let G=s.options.autocomplete==!0?s.header.value:"";if(W=prompt(o.translate("Add A New Option"),G),!W)return!1}if(K||(K=l.guid()),s.options.format)var N={id:K,name:W};else var N={value:K,text:W};if(typeof s.options.onbeforeinsert=="function"){let G=s.options.onbeforeinsert(s,N);if(G===!1)return!1;G&&(N=G)}s.options.data.push(N);var O=s.createItem(N);return we.appendChild(O.element),typeof s.options.oninsert=="function"&&s.options.oninsert(s,N,O),we.style.display=="none"&&(we.style.display=""),s.results&&s.results.push(O),N};s.add=function(W,K){return typeof s.options.prompt=="function"?s.options.prompt.call(s,ve):ve(W,K)},s.createItem=function(W,K,N){s.options.format?(!W.id&&W.value!==void 0&&(W.id=W.value),!W.name&&W.text!==void 0&&(W.name=W.text)):(!W.value&&W.id!==void 0&&(W.value=W.id),!W.text&&W.name!==void 0&&(W.text=W.name));var O={};if(O.element=document.createElement("div"),O.element.className="jdropdown-item",O.element.indexValue=s.items.length,O.data=W,K&&(O.group=K),W.id&&O.element.setAttribute("id",W.id),W.disabled==!0&&O.element.setAttribute("data-disabled",!0),W.tooltip&&O.element.setAttribute("title",W.tooltip),W.image){var G=document.createElement("img");G.className="jdropdown-image",G.src=W.image,W.title||G.classList.add("jdropdown-image-small"),O.element.appendChild(G)}else if(W.icon){var ge=document.createElement("span");ge.className="jdropdown-icon material-icons",ge.innerText=W.icon,W.title||ge.classList.add("jdropdown-icon-small"),W.color&&(ge.style.color=W.color),O.element.appendChild(ge)}else if(W.color){var ae=document.createElement("div");ae.className="jdropdown-color",ae.style.backgroundColor=W.color,O.element.appendChild(ae)}if(s.options.format)var X=W.name;else var X=W.text;var Le=document.createElement("div");if(Le.className="jdropdown-description",Le.textContent=X||"&nbsp;",W.title){var _e=document.createElement("div");_e.className="jdropdown-title",_e.innerText=W.title,Le.appendChild(_e)}if(s.options.format)var Q=W.id;else var Q=W.value;return s.value[Q]&&(O.element.classList.add("jdropdown-selected"),O.selected=!0),s.items.push(O),O.element.appendChild(Le),O},s.appendData=function(W){if(W.length){for(var K=[],N=[],O=0;O<W.length;O++)W[O].group?(N[W[O].group]||(N[W[O].group]=[]),N[W[O].group].push(O)):K.push(O);var G=0,ge=Object.keys(N);if(ge.length>0)for(var O=0;O<ge.length;O++){var ae=document.createElement("div");ae.className="jdropdown-group";var X=document.createElement("div");X.className="jdropdown-group-name",X.textContent=ge[O];var Le=document.createElement("i");Le.className="jdropdown-group-arrow jdropdown-group-arrow-down",X.appendChild(Le);var _e=document.createElement("div");_e.className="jdropdown-group-items";for(var Q=0;Q<N[ge[O]].length;Q++){var de=s.createItem(W[N[ge[O]][Q]],ae,ge[O]);(s.options.lazyLoading==!1||G<200)&&(_e.appendChild(de.element),G++)}ae.appendChild(X),ae.appendChild(_e),s.groups.push(ae),_e.children.length>0&&we.appendChild(ae)}if(K.length)for(var O=0;O<K.length;O++){var de=s.createItem(W[K[O]]);(s.options.lazyLoading==!1||G<200)&&(we.appendChild(de.element),G++)}}},s.setData=function(W){if(re(),we.textContent="",s.header.value="",s.items=[],W&&W.length){for(var K=0;K<W.length;K++)typeof W[K]!="object"&&(s.options.format?W[K]={id:W[K],name:W[K]}:W[K]={value:W[K],text:W[K]});s.appendData(W),s.options.data=W}else s.options.data=[];s.close()},s.getData=function(){return s.options.data},s.getPosition=function(W){for(var K=0;K<s.items.length;K++)if(R(K)==W)return K;return!1},s.getText=function(W){var K=ce();return W?K:K.join("; ")},s.getValue=function(W){var K=q();return W?K:K.join(";")};var ue=function(W){D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value})),typeof s.options.onchange=="function"&&s.options.onchange(D,s,W,s.options.value)};s.setValue=function(W){var K=s.getValue();Array.isArray(W)&&(W=W.join(";")),K!==W&&(z(W),ue(K))},s.resetSelected=function(){s.setValue(null)},s.selectIndex=function(N,K){var N=parseInt(N);if(s.items&&s.items[N]&&(K===!0||s.items[N].data.disabled!==!0))if(s.setCursor(N,!1),!s.options.multiple)s.items[N].selected?s.options.allowEmpty!==!1&&s.setValue(null):s.setValue(R(N)),s.close();else{var O=s.options.value;s.items[N].selected?(s.items[N].element.classList.remove("jdropdown-selected"),s.items[N].selected=!1,delete s.value[R(N)]):(s.items[N].element.classList.add("jdropdown-selected"),s.items[N].selected=!0,s.value[R(N)]=F(N)),s.options.value=Object.keys(s.value).join(";"),s.options.autocomplete==!1&&(s.header.value=ce().join("; ")),ue(O)}},s.selectItem=function(W){s.selectIndex(W.indexValue)};var Ae=function(W,K){for(var N=0;N<K.length;N++)if(s.options.format){if(K[N].id==W)return!0}else if(K[N].value==W)return!0;return!1};return s.find=function(W){if(s.search==W.trim())return!1;if(s.search=W,s.setCursor(),s.groups.length)for(var K=0;K<s.groups.length;K++)s.groups[K].lastChild.textContent="";if(we.textContent="",s.options.remoteSearch==!0){s.results=null;var N=s.options.url;let _e={url:N,method:"GET",data:{q:W},dataType:"json",success:function(Q){s.items=[];var de=Object.keys(s.value);if(de.length)for(var Ce=0;Ce<de.length;Ce++)Ae(de[Ce],Q)||(s.options.format?Q.unshift({id:de[Ce],name:s.value[de[Ce]]}):Q.unshift({value:de[Ce],text:s.value[de[Ce]]}));s.appendData(Q),Q.length?we.style.display="":we.style.display="none",typeof s.options.onsearch=="function"&&s.options.onsearch(s,Q)}};if(typeof s.options.onbeforesearch=="function"){let Q=s.options.onbeforesearch(s,_e);if(Q===!1)return;typeof Q=="object"&&(_e=Q)}w(_e)}else{W=new RegExp(W,"gi");for(var O=[],K=0;K<s.items.length;K++){var G=F(K),ge=s.items[K].data.title||"",ae=s.items[K].data.group||"",X=s.items[K].data.synonym||"";X&&(X=X.join(" ")),(W==null||s.items[K].selected==!0||G.toString().match(W)||ge.match(W)||ae.match(W)||X.match(W))&&O.push(s.items[K])}if(!O.length)we.style.display="none",s.results=null;else{we.style.display="",s.results=O;var Le=O.length||0;s.options.lazyLoading==!0&&Le>200&&(Le=200);for(var K=0;K<Le;K++)s.results[K].group?(s.results[K].group.parentNode||we.appendChild(s.results[K].group),s.results[K].group.lastChild.appendChild(s.results[K].element)):we.appendChild(s.results[K].element)}}s.options.autofocus==!0&&s.first()},s.open=function(){if(!D.classList.contains("jdropdown-focus")){k.current=s,A(s,!0),D.classList.add("jdropdown-focus"),l.getWindowWidth()<800&&(s.options.type==null||s.options.type=="picker")&&L.slideBottom(fe,1),s.options.autocomplete==!0&&(s.header.value=s.search,s.header.focus());var W=q();if(W[0]){var K=s.getPosition(W[0]);K!==!1&&s.setCursor(K)}if(!s.options.type||s.options.type=="default"){var N=D.getBoundingClientRect(),O=fe.getBoundingClientRect();s.options.position?(fe.style.position="fixed",window.innerHeight<N.bottom+O.height?(fe.style.top="",fe.style.bottom=window.innerHeight-N.top+1+"px"):(fe.style.top=N.bottom+"px",fe.style.bottom=""),fe.style.left=N.left+"px"):window.innerHeight<N.bottom+O.height?(fe.style.top="",fe.style.bottom=N.height+1+"px"):(fe.style.top="",fe.style.bottom=""),fe.style.minWidth=N.width+"px",s.options.maxWidth&&(fe.style.maxWidth=s.options.maxWidth),!s.items.length&&s.options.autocomplete==!0?we.style.display="none":we.style.display=""}}typeof s.options.onopen=="function"&&s.options.onopen(D)},s.close=function(W){return D.classList.contains("jdropdown-focus")&&(s.header.value=s.getText(),s.setCursor(),!W&&typeof s.options.onclose=="function"&&s.options.onclose(D),s.header.blur&&s.header.blur(),D.classList.remove("jdropdown-focus"),A(s,!1),k.current=null),s.getValue()},s.setCursor=function(W,K){if(s.currentIndex!=null&&s.items&&s.items[s.currentIndex]&&s.items[s.currentIndex].element.classList.remove("jdropdown-cursor"),W==null)s.currentIndex=null;else if(W=parseInt(W),s.items[W].element.parentNode&&(s.items[W].element.classList.add("jdropdown-cursor"),s.currentIndex=W,K!==!1&&s.items[s.currentIndex].element)){var N=we.scrollTop,O=s.items[s.currentIndex].element;we.scrollTop=O.offsetTop-O.scrollTop+O.clientTop-95}},s.resetCursor=s.setCursor,s.updateCursor=s.setCursor,s.reset=function(){s.setCursor(),s.setValue(null)},s.first=function(){s.options.lazyLoading===!0&&s.loadFirst();var W=we.querySelectorAll(".jdropdown-item");if(W.length){var K=W[0].indexValue;s.setCursor(K)}},s.last=function(){s.options.lazyLoading===!0&&s.loadLast();var W=we.querySelectorAll(".jdropdown-item");if(W.length){var K=W[W.length-1].indexValue;s.setCursor(K)}},s.next=function(W){var K=null;if(W){if(W.length==1){var N=s.currentIndex||-1;W=W.toLowerCase();var O=null,G=null,ge=we.querySelectorAll(".jdropdown-item");if(ge.length){for(var ae=0;ae<ge.length;ae++)if(ge[ae].indexValue>N&&(O=s.items[ge[ae].indexValue])&&(G=O.element.innerText[0])&&(G=G.toLowerCase(),W==G)){K=ge[ae].indexValue;break}s.setCursor(K)}}}else if(s.currentIndex==null||s.currentIndex==null)s.first();else{var X=s.items[s.currentIndex].element,Le=X.nextElementSibling;Le?(Le.classList.contains("jdropdown-group")&&(Le=Le.lastChild.firstChild),K=Le.indexValue):X.parentNode.classList.contains("jdropdown-group-items")&&((Le=X.parentNode.parentNode.nextElementSibling)&&(Le.classList.contains("jdropdown-group")?Le=Le.lastChild.firstChild:Le.classList.contains("jdropdown-item")?K=Le.indexValue:Le=null),Le&&(K=Le.indexValue)),K!==null&&s.setCursor(K)}},s.prev=function(){var W=null;if(s.currentIndex===null)s.first();else{var K=s.items[s.currentIndex].element,N=K.previousElementSibling;N?(N.classList.contains("jdropdown-group")&&(N=N.lastChild.lastChild),W=N.indexValue):K.parentNode.classList.contains("jdropdown-group-items")&&((N=K.parentNode.parentNode.previousElementSibling)&&(N.classList.contains("jdropdown-group")?N=N.lastChild.lastChild:N.classList.contains("jdropdown-item")?W=N.indexValue:N=null),N&&(W=N.indexValue))}W!==null&&s.setCursor(W)},s.loadFirst=function(){if(s.results)var W=s.results;else var W=s.items;var K=W.length||0;s.options.lazyLoading==!0&&K>200&&(K=200),we.textContent="";for(var N=0;N<K;N++)W[N].group?(W[N].group.parentNode||we.appendChild(W[N].group),W[N].group.lastChild.appendChild(W[N].element)):we.appendChild(W[N].element);we.scrollTop=0},s.loadLast=function(){if(s.results)var W=s.results;else var W=s.items;var K=W.length;if(K>200){K=K-200,we.textContent="";for(var N=K;N<W.length;N++)W[N].group?(W[N].group.parentNode||we.appendChild(W[N].group),W[N].group.lastChild.appendChild(W[N].element)):we.appendChild(W[N].element);we.scrollTop=we.scrollHeight}},s.loadUp=function(){var W=!1;if(s.results)var K=s.results;else var K=s.items;var N=we.querySelectorAll(".jdropdown-item"),O=N[0].indexValue;O=s.items[O];var G=K.indexOf(O)-1;if(G>0){for(var ge=0;G>0&&K[G]&&ge<200;)K[G].group?(K[G].group.parentNode||we.insertBefore(K[G].group,we.firstChild),K[G].group.lastChild.insertBefore(K[G].element,K[G].group.lastChild.firstChild)):we.insertBefore(K[G].element,we.firstChild),G--,ge++;W=!0}return W},s.loadDown=function(){var W=!1;if(s.results)var K=s.results;else var K=s.items;var N=we.querySelectorAll(".jdropdown-item"),O=N[N.length-1].indexValue;O=s.items[O];var G=K.indexOf(O)+1;if(G<K.length){for(var ge=0;G<K.length&&K[G]&&ge<200;)K[G].group?(K[G].group.parentNode||we.appendChild(K[G].group),K[G].group.lastChild.appendChild(K[G].element)):we.appendChild(K[G].element),G++,ge++;W=!0}return W},Ge(),s});return k.keydown=function(D){var p=null;if(p=k.current){if(D.which==13||D.which==9)p.header.value&&p.currentIndex==null&&p.options.newOptions?p.add():(p.currentIndex==null&&p.options.autocomplete==!0&&p.header.value!=""&&p.find(p.header.value),p.selectIndex(p.currentIndex));else if(D.which==38)p.currentIndex==null?p.first():p.currentIndex>0&&p.prev(),D.preventDefault();else if(D.which==40)p.currentIndex==null?p.first():p.currentIndex+1<p.items.length&&p.next(),D.preventDefault();else if(D.which==36)p.first(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==35)p.last(),D.target.classList.contains("jdropdown-header")||D.preventDefault();else if(D.which==27)p.close();else if(D.which==33){if(p.currentIndex==null)p.first();else if(p.currentIndex>0)for(var s=0;s<7;s++)p.prev();D.preventDefault()}else if(D.which==34){if(p.currentIndex==null)p.first();else if(p.currentIndex+1<p.items.length)for(var s=0;s<7;s++)p.next();D.preventDefault()}}},k.mouseup=function(D){var p=l.findElement(D.target,"jdropdown");if(p){var s=p.dropdown;if(D.target.classList.contains("jdropdown-header"))if(p.classList.contains("jdropdown-focus")&&p.classList.contains("jdropdown-default")){var H=p.getBoundingClientRect();if(D.changedTouches&&D.changedTouches[0])var ne=D.changedTouches[0].clientX,re=D.changedTouches[0].clientY;else var ne=D.clientX,re=D.clientY;H.width-(ne-H.left)<30?D.target.classList.contains("jdropdown-add")?s.add():s.close():s.options.autocomplete==!1&&s.close()}else s.open();else if(D.target.classList.contains("jdropdown-group-name")){var z=D.target.nextSibling.children;if(D.target.nextSibling.style.display!="none")for(var R=0;R<z.length;R++)z[R].style.display!="none"&&s.selectItem(z[R])}else D.target.classList.contains("jdropdown-group-arrow")?D.target.classList.contains("jdropdown-group-arrow-down")?(D.target.classList.remove("jdropdown-group-arrow-down"),D.target.classList.add("jdropdown-group-arrow-up"),D.target.parentNode.nextSibling.style.display="none"):(D.target.classList.remove("jdropdown-group-arrow-up"),D.target.classList.add("jdropdown-group-arrow-down"),D.target.parentNode.nextSibling.style.display=""):D.target.classList.contains("jdropdown-item")?s.selectItem(D.target):D.target.classList.contains("jdropdown-image")||D.target.classList.contains("jdropdown-description")?s.selectItem(D.target.parentNode):D.target.classList.contains("jdropdown-title")?s.selectItem(D.target.parentNode.parentNode):(D.target.classList.contains("jdropdown-close")||D.target.classList.contains("jdropdown-backdrop"))&&s.close()}},k.extractFromDom=function(D,p){var s=D;if(p||(p={}),D.getAttribute("multiple")&&(!p||p.multiple==null)&&(p.multiple=!0),D.getAttribute("placeholder")&&(!p||p.placeholder==null)&&(p.placeholder=D.getAttribute("placeholder")),D.getAttribute("data-autocomplete")&&(!p||p.autocomplete==null)&&(p.autocomplete=!0),(!p||p.width==null)&&(p.width=D.offsetWidth),D.value&&(!p||p.value==null)&&(p.value=D.value),!p||p.data==null){p.data=[];for(var H=0;H<D.children.length;H++)if(D.children[H].tagName=="OPTGROUP")for(var ne=0;ne<D.children[H].children.length;ne++)p.data.push({value:D.children[H].children[ne].value,text:D.children[H].children[ne].textContent,group:D.children[H].getAttribute("label")});else p.data.push({value:D.children[H].value,text:D.children[H].textContent})}(!p||p.onchange==null)&&(p.onchange=function(z,R,F,q){p.multiple==!0?obj.items[R].classList.contains("jdropdown-selected")?s.options[R].setAttribute("selected","selected"):s.options[R].removeAttribute("selected"):s.value=q});var re=document.createElement("div");return D.parentNode.insertBefore(re,D),D.style.display="none",D=re,{el:D,options:p}},k}var xe=ee();function pe(k,D){if(k.picker)return k.picker.setOptions(D,!0);var p={type:"picker"};p.options={};var s=null,H=null,ne=function(R){return R instanceof Element||R instanceof HTMLDocument},re=function(){H.innerHTML="";for(var R=Object.keys(p.options.data),F=0;F<R.length;F++){var q=document.createElement("div");q.classList.add("jpicker-item"),q.setAttribute("role","option"),q.k=R[F],q.v=p.options.data[R[F]];var ce=p.getLabel(R[F],q);ne(ce)?q.appendChild(ce):q.innerHTML=ce,H.appendChild(q)}};p.setOptions=function(R,F){var q={value:0,data:null,render:null,onchange:null,onmouseover:null,onselect:null,onopen:null,onclose:null,onload:null,width:null,header:!0,right:!1,bottom:!1,content:!1,columns:null,grid:null,height:null};R&&R.options&&(R.data=R.options);for(var ce in q)R&&R.hasOwnProperty(ce)?p.options[ce]=R[ce]:(typeof p.options[ce]>"u"||F===!0)&&(p.options[ce]=q[ce]);return p.options.header===!1?s.style.display="none":s.style.display="",p.options.width?s.style.width=parseInt(p.options.width)+"px":s.style.width="",p.options.height?(H.style.maxHeight=p.options.height+"px",H.style.overflow="scroll"):H.style.overflow="",p.options.columns>0&&(p.options.grid?(H.classList.add("jpicker-grid"),H.style.gridTemplateColumns="repeat("+p.options.grid+", 1fr)"):(H.classList.add("jpicker-columns"),H.style.width=p.options.width?p.options.width:36*p.options.columns+"px")),isNaN(parseInt(p.options.value))&&(p.options.value=0),re(),p.setValue(p.options.value),p},p.getValue=function(){return p.options.value},p.setValue=function(R,F){if(p.setLabel(R),p.options.value=String(R),k.value!=p.options.value&&(k.value=p.options.value,typeof k.oninput=="function"&&k.oninput({type:"input",target:k,value:k.value})),H.children[R]&&H.children[R].getAttribute("type")!=="generic"&&p.close(),F&&typeof p.options.onchange=="function"){var q=p.options.data[R];p.options.onchange(k,p,q,q,R,F)}},p.getLabel=function(R,F){var q=p.options.data[R]||null;return typeof p.options.render=="function"&&(q=p.options.render(q,F)),q},p.setLabel=function(R){var F;p.options.content?(F=document.createElement("i"),F.textContent=p.options.content,F.classList.add("material-icons")):F=p.getLabel(R,null),ne(F)?(s.textContent="",s.appendChild(F)):s.innerHTML=F},p.open=function(){if(!k.classList.contains("jpicker-focus")){A(p,!0),k.classList.add("jpicker-focus"),k.focus();var R=0,F=0;H.style.marginLeft="";var q=s.getBoundingClientRect(),ce=H.getBoundingClientRect();window.innerHeight<q.bottom+ce.height||p.options.bottom?R=-1*(ce.height+4):R=q.height+4,p.options.right===!0&&(F=-1*ce.width+q.width),ce.left+F<0&&(F=F+ce.left+10),ce.left+ce.width>window.innerWidth&&(F=-1*(10+ce.left+ce.width-window.innerWidth)),H.style.marginTop=parseInt(R)+"px",H.style.marginLeft=parseInt(F)+"px",typeof p.options.onopen=="function"&&p.options.onopen(k,p)}},p.close=function(){k.classList.contains("jpicker-focus")&&(k.classList.remove("jpicker-focus"),A(p,!1),typeof p.options.onclose=="function"&&p.options.onclose(k,p))};var z=function(){let R=l.guid();k.classList.add("jpicker"),k.setAttribute("role","combobox"),k.setAttribute("aria-haspopup","listbox"),k.setAttribute("aria-expanded","false"),k.setAttribute("aria-controls",R),k.setAttribute("tabindex","0"),k.onmousedown=function(F){k.classList.contains("jpicker-focus")||p.open()},s=document.createElement("div"),s.classList.add("jpicker-header"),H=document.createElement("div"),H.setAttribute("id",R),H.setAttribute("role","listbox"),H.classList.add("jpicker-content"),H.onclick=function(F){var q=l.findElement(F.target,"jpicker-item");q&&q.parentNode===H&&p.setValue(q.k,F)},k.appendChild(s),k.appendChild(H),k.value=D.value||0,p.setOptions(D),typeof p.options.onload=="function"&&p.options.onload(k,p),k.change=p.setValue,k.val=function(F){if(F===void 0)return p.getValue();p.setValue(F)},k.picker=p};return z(),p}function ke(k,D){var p={type:"toolbar"};p.options={};var s={app:null,container:!1,badge:!1,title:!1,responsive:!1,maxWidth:null,bottom:!0,items:[]};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];!k&&D.app&&D.app.el&&(k=document.createElement("div"),D.app.el.appendChild(k));var ne=document.createElement("div");ne.classList.add("jtoolbar-item"),ne.classList.add("jtoolbar-arrow");var re=document.createElement("div");re.classList.add("jtoolbar-floating"),ne.appendChild(re),p.selectItem=function(R){for(var F=z.children,q=0;q<F.length;q++)R!=F[q]&&F[q].classList.remove("jtoolbar-selected");R.classList.add("jtoolbar-selected")},p.hide=function(){L.slideBottom(k,0,function(){k.style.display="none"})},p.show=function(){k.style.display="",L.slideBottom(k,1)},p.get=function(){return k},p.setBadge=function(R,F){z.children[R].children[1].firstChild.innerHTML=F},p.destroy=function(){toolbar.remove(),k.innerHTML=""},p.update=function(R,F){for(var q=0;q<z.children.length;q++){var ce=z.children[q];typeof ce.updateState=="function"&&ce.updateState(k,p,ce,R,F)}for(var q=0;q<re.children.length;q++){var ce=re.children[q];typeof ce.updateState=="function"&&ce.updateState(k,p,ce,R,F)}},p.create=function(R){z.innerHTML="";for(var F=0;F<R.length;F++){var q=document.createElement("div");if(q.classList.add("jtoolbar-item"),R[F].width&&(q.style.width=parseInt(R[F].width)+"px"),R[F].k&&(q.k=R[F].k),R[F].tooltip&&(q.setAttribute("title",R[F].tooltip),q.setAttribute("aria-label",R[F].tooltip)),R[F].id&&q.setAttribute("id",R[F].id),R[F].updateState&&(q.updateState=R[F].updateState),R[F].active&&q.classList.add("jtoolbar-active"),R[F].disabled&&q.classList.add("jtoolbar-disabled"),R[F].type=="select"||R[F].type=="dropdown")pe(q,R[F]);else if(R[F].type=="divisor")q.classList.add("jtoolbar-divisor");else if(R[F].type=="label")q.classList.add("jtoolbar-label"),q.innerHTML=R[F].content;else{var ce=document.createElement("i");if(typeof R[F].class>"u")ce.classList.add("material-icons");else for(var me=R[F].class.split(" "),fe=0;fe<me.length;fe++)ce.classList.add(me[fe]);if(ce.innerHTML=R[F].content?R[F].content:"",q.setAttribute("role","button"),q.appendChild(ce),p.options.badge==!0){var we=document.createElement("div");we.classList.add("jbadge");var He=document.createElement("div");He.innerHTML=R[F].badge?R[F].badge:"",we.appendChild(He),q.appendChild(we)}if(R[F].title)if(p.options.title==!0){var Be=document.createElement("span");Be.innerHTML=R[F].title,q.appendChild(Be)}else q.setAttribute("title",R[F].title);p.options.app&&R[F].route&&(q.route=R[F].route,q.onclick=function(){p.options.app.pages(this.route)},p.options.app.pages(R[F].route,{toolbarItem:q,closed:!0})),typeof R[F].render=="function"&&R[F].render(q,R[F])}R[F].onclick&&(q.onclick=R[F].onclick.bind(R[F],k,p,q)),z.appendChild(q)}setTimeout(function(){p.refresh()},0)},p.open=function(){ne.classList.add("jtoolbar-arrow-selected");var R=k.getBoundingClientRect(),F=re.getBoundingClientRect();F.bottom>window.innerHeight||p.options.bottom?re.style.bottom="0":re.style.removeProperty("bottom"),re.style.right="0",ne.children[0].focus(),A(p,!0)},p.close=function(){ne.classList.remove("jtoolbar-arrow-selected"),A(p,!1)},p.refresh=function(){if(p.options.responsive==!0){var R=k.parentNode.getBoundingClientRect();p.options.maxWidth||(p.options.maxWidth=R.width);var F=parseInt(p.options.maxWidth);for(ne.parentNode&&ne.parentNode.removeChild(ne);re.firstChild;)z.appendChild(re.firstChild);if(F<z.offsetWidth)for(F-=50;z.lastChild&&F<z.offsetWidth;)re.insertBefore(z.lastChild,re.firstChild);re.children.length>0&&z.appendChild(ne)}},p.setReadonly=function(R){R=R?"add":"remove",k.classList[R]("jtoolbar-disabled")},k.onclick=function(R){var F=l.findElement(R.target,"jtoolbar-item");F&&p.selectItem(F),R.target.classList.contains("jtoolbar-arrow")&&p.open()},window.addEventListener("resize",function(){p.refresh()}),k.classList.add("jtoolbar"),k.innerHTML="",p.options.container==!0&&k.classList.add("jtoolbar-container");var z=document.createElement("div");return k.appendChild(z),p.options.app&&k.classList.add("jtoolbar-mobile"),p.create(p.options.items),k.toolbar=p,p}let Pe=["html","body","address","span","div","h1","h2","h3","h4","h5","h6","p","b","i","blockquote","strong","em","ul","ol","li","a","code","pre","hr","br","img","figure","picture","figcaption","iframe","table","thead","tbody","tfoot","tr","th","td","caption","u","del","ins","sub","sup","small","mark","input","textarea","select","option","button","label","fieldset","legend","audio","video","abbr","cite","kbd","section","article","nav","aside","header","footer","main","details","summary","svg","line","source"],V=["width","height","align","border","src","tabindex"],je=["color","font-weight","font-size","background","background-color","margin"],Oe=function(k,D){if(k.tagName&&Pe.indexOf(k.tagName.toLowerCase())===-1&&k.innerText&&(k.innerHTML=k.innerText),k.attributes&&k.attributes.length){let p=null,s=k.getAttribute("style");if(s){p=[];let ne=s.split(";");for(let re=0;re<ne.length;re++){let z=ne[re].trim().split(":");if(je.indexOf(z[0].trim())>=0){let R=z.shift();z=z.join(":"),p.push(R+":"+z)}}}k.tagName.toUpperCase()==="IMG"&&(k.src?(k.setAttribute("tabindex","900"),D.push(k.src)):k.parentNode.removeChild(k));let H=[];for(let ne=0;ne<k.attributes.length;ne++)H.push(k.attributes[ne].name);H.length&&H.forEach(function(ne){if(V.indexOf(ne)===-1)k.removeAttribute(ne);else{let re=k.getAttribute(ne);re.indexOf("<")!==-1&&k.setAttribute(ne,re.replace("<","&#60;"))}}),k.style="",p&&p.length&&k.setAttribute("style",p.join(";"))}if(k.children.length)for(let p=k.children.length;p>0;p--)Oe(k.children[p-1],D)};var Me=function(k,D){k&&(k=k.replace(new RegExp("<!--(.*?)-->","gsi"),""));let s=new DOMParser().parseFromString(k,"text/html");Oe(s,D);let H=document.createElement("div");return H.innerHTML=s.firstChild.innerHTML,H};function Ie(){var k=(function(D,p){var s={type:"editor"};s.options={};var H={url:null,value:"",snippet:null,toolbar:!0,toolbarOnTop:!1,remoteParser:null,placeholder:null,filterPaste:!0,dropZone:!0,dropAsSnippet:!1,acceptImages:!0,acceptFiles:!1,maxFileSize:5e6,allowImageResize:!0,maxHeight:null,height:null,focus:!1,onclick:null,onfocus:null,onblur:null,onload:null,onkeyup:null,onkeydown:null,onchange:null,extensions:null,type:null};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];var re=null,z=null,R=[];s.el=D,typeof s.options.onclick=="function"&&(D.onclick=function(Q){s.options.onclick(D,s,Q)}),D.classList.add("jeditor-container");var F=document.createElement("div");F.className="jsnippet",F.setAttribute("contenteditable",!1);var q=document.createElement("div");if(q.className="jeditor-toolbar",s.editor=document.createElement("div"),s.editor.setAttribute("contenteditable",!0),s.editor.setAttribute("spellcheck",!1),s.editor.classList.add("jeditor"),s.options.placeholder&&s.editor.setAttribute("data-placeholder",s.options.placeholder),(s.options.maxHeight||s.options.height)&&(s.editor.style.overflowY="auto",s.options.maxHeight&&(s.editor.style.maxHeight=s.options.maxHeight),s.options.height&&(s.editor.style.height=s.options.height)),s.options.url)w({url:s.options.url,dataType:"html",success:function(Q){s.editor.innerHTML=Q,k.setCursor(s.editor,s.options.focus=="initial")}});else if(s.options.value)s.editor.innerHTML=s.options.value;else for(var ce=0;ce<D.children.length;ce++)s.editor.appendChild(D.children[ce]);D.innerHTML="";var me=function(Q){typeof s.options.onchange=="function"&&s.options.onchange(D,s,Q),s.options.value=s.getData(),D.value!=s.options.value&&(D.value=s.options.value,typeof D.oninput=="function"&&D.oninput({type:"input",target:D,value:D.value}))},fe=function(Q){let de=[];var Ce=document.createElement("div");if(Me(Q,de),de.length)for(var Te=0;Te<de.length;Te++)s.addImage(de[Te])},we=function(Q){var de,Ce;if(window.getSelection&&(de=window.getSelection(),de.rangeCount)){Ce=de.getRangeAt(0);var Te=Ce.toString();Ce.deleteContents(),Ce.insertNode(Q),Ce.setStartAfter(Q),Ce.setEndAfter(Q),de.removeAllRanges(),de.addRange(Ce)}},He=function(){var Q=null;if(Q=F.children[0]){Q.classList.contains("jslider-grid")||Q.classList.add("jslider-grid");var de=Q.children.length;Q.setAttribute("data-number",de>4?4:de),de>4?Q.setAttribute("data-total",de-4):Q.removeAttribute("data-total")}},Be=function(Q){F.innerHTML||s.appendSnippet({}),F.children[0].appendChild(Q),He()};s.appendSnippet=function(Q){F.innerHTML="";for(var de=["image","title","description","host","url"],Ce=0;Ce<de.length;Ce++){var Te=document.createElement("div");if(Te.className="jsnippet-"+de[Ce],Te.setAttribute("data-k",de[Ce]),F.appendChild(Te),Q[de[Ce]])if(de[Ce]=="image"){Array.isArray(Q.image)||(Q.image=[Q.image]);for(var $e=0;$e<Q.image.length;$e++){var Xe=document.createElement("img");Xe.src=Q.image[$e],Te.appendChild(Xe)}}else Te.innerHTML=Q[de[Ce]]}s.editor.appendChild(document.createElement("br")),s.editor.appendChild(F)},s.setData=function(Q){typeof Q=="object"?s.editor.innerHTML=Q.content:s.editor.innerHTML=Q,s.options.focus&&k.setCursor(s.editor,!0),R=[]},s.getFiles=function(){for(var Q=s.editor.querySelectorAll(".jfile"),de=[],Ce=0;Ce<Q.length;Ce++)R[Q[Ce].src]&&de.push(R[Q[Ce].src]);return de},s.getText=function(){return s.editor.innerText},s.getData=function(Q){if(Q){var de={content:""};if(F.innerHTML){var Ce=0;de.snippet={};for(var Te=0;Te<F.children.length;Te++){var $e=F.children[Te].getAttribute("data-k");if($e)if($e=="image"){de.snippet.image||(de.snippet.image=[]);for(var Xe=0;Xe<F.children[Te].children.length;Xe++)de.snippet.image.push(F.children[Te].children[Xe].getAttribute("src"))}else de.snippet[$e]=F.children[Te].innerHTML}}var qe=Object.keys(R);if(qe.length){de.files=[];for(var Te=0;Te<qe.length;Te++)de.files.push(R[qe[Te]])}var dt=document.createElement("div");dt.innerHTML=s.editor.innerHTML;var ut=dt.querySelector(".jsnippet");ut&&ut.remove();var jt=dt.innerHTML;jt=jt.replace(/<br>/g,`
`),jt=jt.replace(/<\/div>/g,`</div>
`),jt=jt.replace(/<(?:.|\n)*?>/gm,""),de.content=jt.trim(),X("getData",de)}else var de=s.editor.innerHTML;return de},s.reset=function(){s.editor.innerHTML="",F.innerHTML="",R=[]},s.addPdf=function(Q){if(Q.result.substr(0,4)!="data")console.error("Invalid source");else{var de=document.createElement("canvas");de.width=60,de.height=60;var Ce=new Image,Te=de.getContext("2d");Te.drawImage(Ce,0,0,de.width,de.height),de.toBlob(function($e){var Xe=document.createElement("img");Xe.src=window.URL.createObjectURL($e),Xe.title=Q.name,Xe.className="jfile pdf",R[Xe.src]={file:Xe.src,extension:"pdf",content:Q.result},document.execCommand("insertHtml",!1,Xe.outerHTML)})}},s.addImage=function(Q,de){if(s.options.acceptImages)if(Q||(Q=""),Q.substr(0,4)!="data"&&!s.options.remoteParser)console.error("remoteParser not defined in your initialization");else{if(Q.substr(0,4)=="data"){var Ce=Q.split(";");Ce=Ce[0].split("/"),Ce=Ce[1]}else{var Ce=Q.substr(Q.lastIndexOf(".")+1);Q=s.options.remoteParser+Q}var Te=new Image;Te.onload=function(){var Xe=document.createElement("canvas");Xe.width=Te.width,Xe.height=Te.height;var qe=Xe.getContext("2d");qe.drawImage(Te,0,0,Xe.width,Xe.height),Xe.toBlob(function(dt){var ut=document.createElement("img");ut.src=window.URL.createObjectURL(dt),ut.classList.add("jfile"),ut.setAttribute("tabindex","900"),ut.setAttribute("width",Te.width),ut.setAttribute("height",Te.height),R[ut.src]={file:ut.src,extension:Ce,content:Xe.toDataURL()},s.options.dropAsSnippet||de?(Be(ut),R[ut.src].snippet=!0):document.execCommand("insertHtml",!1,ut.outerHTML),me()})},Te.src=Q}},s.addFile=function(Q){for(var de=[],Ce=0;Ce<Q.length;Ce++)if(Q[Ce].size>s.options.maxFileSize)alert("The file is too big");else{var Te=Q[Ce].type.split("/");Te[0]=="image"?Te=1:Te[1]=="pdf"?Te=2:Te=0,Te?(de[Ce]=new FileReader,de[Ce].index=Ce,de[Ce].type=Te,de[Ce].name=Q[Ce].name,de[Ce].date=Q[Ce].lastModified,de[Ce].size=Q[Ce].size,de[Ce].addEventListener("load",function($e){$e.target.type==2?s.options.acceptFiles==!0&&s.addPdf($e.target):s.addImage($e.target.result)},!1),de[Ce].readAsDataURL(Q[Ce])):alert("The extension is not allowed")}},s.destroy=function(){s.editor.removeEventListener("mouseup",G),s.editor.removeEventListener("mousedown",ge),s.editor.removeEventListener("mousemove",ae),s.editor.removeEventListener("keyup",N),s.editor.removeEventListener("keydown",O),s.editor.removeEventListener("dragstart",Ge),s.editor.removeEventListener("dragenter",ve),s.editor.removeEventListener("dragover",ue),s.editor.removeEventListener("drop",Ae),s.editor.removeEventListener("paste",Ke),s.editor.removeEventListener("blur",W),s.editor.removeEventListener("focus",K),D.editor=null,D.classList.remove("jeditor-container"),q.remove(),F.remove(),s.editor.remove()},s.upload=function(){l.click(s.file)};var Fe=function(Q){var de=window.getSelection(),Ce=document.createRange();Ce.selectNode(Q),de.addRange(Ce)},Ke=function(Q){if(s.options.filterPaste==!0){if(Q.clipboardData||Q.originalEvent.clipboardData)var de=(Q.originalEvent||Q).clipboardData.getData("text/html"),Ce=(Q.originalEvent||Q).clipboardData.getData("text/plain"),Te=(Q.originalEvent||Q).clipboardData.files;else if(window.clipboardData)var de=window.clipboardData.getData("Html"),Ce=window.clipboardData.getData("Text"),Te=window.clipboardData.files;if(Te.length)s.addFile(Te);else if(!de)de=Ce.split(`\r
`),Q.target.innerText?(de=de.map(function(qe){return"<div>"+qe+"</div>"}),document.execCommand("insertText",!1,de.join(""))):de.map(function(qe){var dt=document.createElement("div");dt.innerText=qe,s.editor.appendChild(dt)});else{let qe=[];var $e=Me(de,qe);if(qe.length)for(var Xe=0;Xe<qe.length;Xe++)s.addImage(qe[Xe]);document.execCommand("insertHtml",!1,$e.innerHTML)}Q.preventDefault()}},Ge=function(Q){z&&z.e&&Q.preventDefault()},ve=function(Q){z||s.options.dropZone==!1||(D.classList.add("jeditor-dragging"),Q.preventDefault())},ue=function(Q){z||s.options.dropZone==!1||(re&&clearTimeout(re),re=setTimeout(function(){D.classList.remove("jeditor-dragging")},100),Q.preventDefault())},Ae=function(Q){if(!(z||s.options.dropZone===!1)){let de=null;document.caretRangeFromPoint?de=document.caretRangeFromPoint(Q.clientX,Q.clientY):Q.rangeParent&&(de=document.createRange(),de.setStart(Q.rangeParent,Q.rangeOffset));let Ce=window.getSelection();Ce.removeAllRanges(),Ce.addRange(de),Ce.anchorNode.parentNode.focus();let Te=(Q.originalEvent||Q).dataTransfer.getData("text/html"),$e=(Q.originalEvent||Q).dataTransfer.getData("text/plain"),Xe=(Q.originalEvent||Q).dataTransfer.files;Xe.length?s.addFile(Xe):$e&&fe(Te),D.classList.remove("jeditor-dragging"),Q.preventDefault()}},W=function(Q){X("onevent",Q),me(Q),typeof s.options.onblur=="function"&&s.options.onblur(D,s,Q)},K=function(Q){typeof s.options.onfocus=="function"&&s.options.onfocus(D,s,Q)},N=function(Q){s.editor.innerHTML||(s.editor.innerHTML="<div><br></div>"),typeof s.options.onkeyup=="function"&&s.options.onkeyup(D,s,Q)},O=function(Q){if(X("onevent",Q),Q.key=="Delete"&&Q.target.tagName=="IMG"){var de=Q.target.parentNode;Fe(Q.target),de.classList.contains("jsnippet-image")&&He()}typeof s.options.onkeydown=="function"&&s.options.onkeydown(D,s,Q)},G=function(Q){if(z&&z.e&&(z.e.classList.remove("resizing"),z.e.changed==!0)){var de=z.e.cloneNode();de.width=parseInt(z.e.style.width)||z.e.getAttribute("width"),de.height=parseInt(z.e.style.height)||z.e.getAttribute("height"),z.e.style.width="",z.e.style.height="",Fe(z.e),document.execCommand("insertHtml",!1,de.outerHTML)}z=!1},ge=function(Q){var de=function(Xe){var qe=Xe.getBoundingClientRect();qe.width-(Q.clientX-qe.left)<40&&Q.clientY-qe.top<40&&(Xe.innerHTML="",Xe.remove())};if(Q.target.tagName=="IMG")if(Q.target.style.cursor){var Ce=Q.target.getBoundingClientRect();z={e:Q.target,x:Q.clientX,y:Q.clientY,w:Ce.width,h:Ce.height,d:Q.target.style.cursor},Q.target.getAttribute("width")||Q.target.setAttribute("width",Ce.width),Q.target.getAttribute("height")||Q.target.setAttribute("height",Ce.height);var Te=window.getSelection();if(Te.rangeCount)for(var $e=0;$e<Te.rangeCount;$e++)Te.removeRange(Te.getRangeAt($e));Q.target.classList.add("resizing")}else z=!0;else Q.target.classList.contains("jsnippet")?de(Q.target):Q.target.parentNode.classList.contains("jsnippet")&&de(Q.target.parentNode),z=!0},ae=function(Q){if(Q.target.tagName=="IMG"&&!Q.target.parentNode.classList.contains("jsnippet-image")&&s.options.allowImageResize==!0&&Q.target.getAttribute("tabindex")){var de=Q.target.getBoundingClientRect();Q.clientY-de.top<5?de.width-(Q.clientX-de.left)<5?Q.target.style.cursor="ne-resize":Q.clientX-de.left<5?Q.target.style.cursor="nw-resize":Q.target.style.cursor="n-resize":de.height-(Q.clientY-de.top)<5?de.width-(Q.clientX-de.left)<5?Q.target.style.cursor="se-resize":Q.clientX-de.left<5?Q.target.style.cursor="sw-resize":Q.target.style.cursor="s-resize":de.width-(Q.clientX-de.left)<5?Q.target.style.cursor="e-resize":Q.clientX-de.left<5?Q.target.style.cursor="w-resize":Q.target.style.cursor=""}if(Q.which==1&&z&&z.d){if(z.d=="e-resize"||z.d=="ne-resize"||z.d=="se-resize")if(z.e.style.width=z.w+(Q.clientX-z.x),Q.shiftKey){var Ce=(Q.clientX-z.x)*(z.h/z.w);z.e.style.height=z.h+Ce}else var Ce=null;Ce||(z.d=="s-resize"||z.d=="se-resize"||z.d=="sw-resize")&&(Q.shiftKey||(z.e.style.height=z.h+(Q.clientY-z.y))),z.e.changed=!0}},X=function(Q,de){if(s.options.extensions){var Ce=Object.keys(s.options.extensions);if(Ce.length)for(var Te=0;Te<Ce.length;Te++)s.options.extensions[Ce[Te]]&&typeof s.options.extensions[Ce[Te]][Q]=="function"&&s.options.extensions[Ce[Te]][Q].call(s,de)}},Le=function(){if(s.options.extensions){var Q=Object.keys(s.options.extensions);if(Q.length)for(var de=0;de<Q.length;de++)s.options.extensions[Q[de]]&&typeof s.options.extensions[Q[de]]=="function"&&(s.options.extensions[Q[de]]=s.options.extensions[Q[de]](D,s))}};if(document.addEventListener("mouseup",G),document.addEventListener("mousemove",ae),s.editor.addEventListener("mousedown",ge),s.editor.addEventListener("keyup",N),s.editor.addEventListener("keydown",O),s.editor.addEventListener("dragstart",Ge),s.editor.addEventListener("dragenter",ve),s.editor.addEventListener("dragover",ue),s.editor.addEventListener("drop",Ae),s.editor.addEventListener("paste",Ke),s.editor.addEventListener("focus",K),s.editor.addEventListener("blur",W),D.appendChild(s.editor),s.options.snippet&&s.appendSnippet(s.options.snippet),s.options.toolbar){if(Array.isArray(s.options.toolbar))var _e={container:!0,responsive:!0,items:s.options.toolbar};else if(s.options.toolbar===!0)var _e={container:!0,responsive:!0,items:[]};else var _e=s.options.toolbar;_e.items&&_e.items.length||(_e.items=k.getDefaultToolbar(s)),s.options.toolbarOnTop?(D.classList.add("toolbar-on-top"),D.insertBefore(q,D.firstChild)):(s.editor.style.padding="15px",D.appendChild(q)),ke(q,_e),q.addEventListener("click",function(){s.editor.focus()})}return s.file=document.createElement("input"),s.file.style.display="none",s.file.type="file",s.file.setAttribute("accept","image/*"),s.file.onchange=function(){s.addFile(this.files)},D.appendChild(s.file),s.options.focus&&k.setCursor(s.editor,s.options.focus=="initial"),D.change=s.setData,D.val=function(Q){if(Q===void 0){var de=D.getAttribute("data-html")!=="true";return s.getData(de)}else s.setData(Q)},Le(),D.editor=s,typeof s.options.onload=="function"&&s.options.onload(D,s,s.editor),s});return k.setCursor=function(D,p){D.focus(),document.execCommand("selectAll");var s=window.getSelection(),H=s.getRangeAt(0);if(p==!0)var ne=H.startContainer,re=0;else var ne=H.endContainer,re=ne.length;H.setStart(ne,re),H.setEnd(ne,re),s.removeAllRanges(),s.addRange(H)},k.getDefaultToolbar=function(D){var p=function(H,ne,re){if(!re.color){var z=null,R=se(re,{onchange:function(F,q){re.k==="color"?document.execCommand("foreColor",!1,q):document.execCommand("backColor",!1,q)}});re.color.open()}},s=[];return s.push({content:"undo",onclick:function(){document.execCommand("undo")}}),s.push({content:"redo",onclick:function(){document.execCommand("redo")}}),s.push({type:"divisor"}),D.options.toolbarOnTop&&(s.push({type:"select",width:"140px",options:["Default","Verdana","Arial","Courier New"],render:function(H){return'<span style="font-family:'+H+'">'+H+"</span>"},onchange:function(H,ne,re,z,R){document.execCommand("fontName",!1,z)}}),s.push({type:"select",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(H){return'<span style="font-size:'+H+'">'+H+"</span>"},onchange:function(H,ne,re,z,R){document.execCommand("fontSize",!1,parseInt(R)+1)}}),s.push({type:"select",options:["format_align_left","format_align_center","format_align_right","format_align_justify"],render:function(H){return'<i class="material-icons">'+H+"</i>"},onchange:function(H,ne,re,z,R){var F=["JustifyLeft","justifyCenter","justifyRight","justifyFull"];document.execCommand(F[R])}}),s.push({type:"divisor"}),s.push({content:"format_color_text",k:"color",onclick:p}),s.push({content:"format_color_fill",k:"background-color",onclick:p})),s.push({content:"format_bold",onclick:function(H,ne,re){document.execCommand("bold"),document.queryCommandState("bold")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_italic",onclick:function(H,ne,re){document.execCommand("italic"),document.queryCommandState("italic")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_underline",onclick:function(H,ne,re){document.execCommand("underline"),document.queryCommandState("underline")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({type:"divisor"}),s.push({content:"format_list_bulleted",onclick:function(H,ne,re){document.execCommand("insertUnorderedList"),document.queryCommandState("insertUnorderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_list_numbered",onclick:function(H,ne,re){document.execCommand("insertOrderedList"),document.queryCommandState("insertOrderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_indent_increase",onclick:function(H,ne,re){document.execCommand("indent",!0,null),document.queryCommandState("indent")?re.classList.add("selected"):re.classList.remove("selected")}}),s.push({content:"format_indent_decrease",onclick:function(H,ne,re){document.execCommand("outdent"),document.queryCommandState("outdent")?re.classList.add("selected"):re.classList.remove("selected")}}),D.options.toolbarOnTop&&(s.push({type:"divisor"}),s.push({content:"photo",onclick:function(){D.upload()}}),s.push({type:"select",content:"table_view",columns:8,grid:8,right:!0,options:["0x0","1x0","2x0","3x0","4x0","5x0","6x0","7x0","0x1","1x1","2x1","3x1","4x1","5x1","6x1","7x1","0x2","1x2","2x2","3x2","4x2","5x2","6x2","7x2","0x3","1x3","2x3","3x3","4x3","5x3","6x3","7x3","0x4","1x4","2x4","3x4","4x4","5x4","6x4","7x4","0x5","1x5","2x5","3x5","4x5","5x5","6x5","7x5","0x6","1x6","2x6","3x6","4x6","5x6","6x6","7x6","0x7","1x7","2x7","3x7","4x7","5x7","6x7","7x7"],render:function(H,ne){ne&&(ne.onmouseover=this.onmouseover,H=H.split("x"),ne.setAttribute("data-x",H[0]),ne.setAttribute("data-y",H[1]));var re=document.createElement("div");return ne.style.margin="1px",ne.style.border="1px solid #ddd",re},onmouseover:function(H){for(var ne=parseInt(H.target.getAttribute("data-x")),re=parseInt(H.target.getAttribute("data-y")),z=0;z<H.target.parentNode.children.length;z++){var R=H.target.parentNode.children[z],F=parseInt(R.getAttribute("data-x")),q=parseInt(R.getAttribute("data-y"));F<=ne&&q<=re?(R.style.backgroundColor="#cae1fc",R.style.borderColor="#2977ff"):(R.style.backgroundColor="",R.style.borderColor="#ddd")}},onchange:function(H,ne,re){re=re.split("x");for(var z=document.createElement("table"),R=document.createElement("tbody"),F=0;F<=re[1];F++){for(var q=document.createElement("tr"),ce=0;ce<=re[0];ce++){var me=document.createElement("td");me.innerHTML="",q.appendChild(me)}R.appendChild(q)}z.appendChild(R),z.setAttribute("width","100%"),z.setAttribute("cellpadding","6"),z.setAttribute("cellspacing","0"),document.execCommand("insertHTML",!1,z.outerHTML)}})),s},k}var Se=Ie();function Ne(){var k=(function(D,p){var s={};s.options={};var H={type:"big",title:"Untitled",width:510,height:472};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];var re=function(){for(var F=document.createElement("div");D.children[0];)F.appendChild(D.children[0]);for(s.content=document.createElement("div"),s.content.className="jfloating_content",s.content.innerHTML=D.innerHTML;F.children[0];)s.content.appendChild(F.children[0]);s.container=document.createElement("div"),s.container.className="jfloating",s.container.appendChild(s.content),s.options.title?s.container.setAttribute("title",s.options.title):s.container.classList.add("no-title"),s.options.width&&(s.container.style.width=parseInt(s.options.width)+"px"),s.options.height&&(s.container.style.height=parseInt(s.options.height)+"px"),D.innerHTML="",D.appendChild(s.container)},z=function(){s.container&&s.container.addEventListener("click",function(F){var q=F.target.getBoundingClientRect();if(F.target.classList.contains("jfloating")){if(F.changedTouches&&F.changedTouches[0])var ce=F.changedTouches[0].clientX,me=F.changedTouches[0].clientY;else var ce=F.clientX,me=F.clientY;q.width-(ce-q.left)<50&&me-q.top<50?setTimeout(function(){s.close()},100):s.setState()}})},R=function(){s.container.classList.add("jfloating-"+s.options.type)};return s.state={isMinized:!1},s.setState=function(){s.state.isMinized?s.container.classList.remove("jfloating-minimized"):s.container.classList.add("jfloating-minimized"),s.state.isMinized=!s.state.isMinized},s.close=function(){Components.elements.splice(k.elements.indexOf(s.container),1),s.updatePosition(),D.remove()},s.updatePosition=function(){for(var F=0;F<k.elements.length;F++){var q=k.elements[F],ce=k.elements[F-1];q.style.right=F*(ce?ce.offsetWidth:q.offsetWidth)*1.01+"px"}},s.init=function(){re(),z(),R(),k.elements.push(s.container),s.updatePosition(),D.floating=s},s.init(),s});return k.elements=[],k}var Ee=Ne();function Ue(){let k=function(z){return!isNaN(z)&&z!==null&&(typeof z!="string"||z.trim()!=="")},D={between:function(z,R){return z>=R[0]&&z<=R[1]},"not between":function(z,R){return z<R[0]||z>R[1]},"<":function(z,R){return z<R[0]},"<=":function(z,R){return z<=R[0]},">":function(z,R){return z>R[0]},">=":function(z,R){return z>=R[0]},"=":function(z,R){return z==R[0]},"!=":function(z,R){return z!=R[0]}},p={"valid date":function(){return!0},"=":function(z,R){return z===R[0]},"!=":function(z,R){return z!==R[0]},"<":function(z,R){return z<R[0]},"<=":function(z,R){return z<=R[0]},">":function(z,R){return z>R[0]},">=":function(z,R){return z>=R[0]},between:function(z,R){return z>=R[0]&&z<=R[1]},"not between":function(z,R){return z<R[0]||z>R[1]}},s={contains:function(z,R){return z.includes(R[0])},"not contains":function(z,R){return!z.includes(R[0])},"begins with":function(z,R){return z.startsWith(R[0])},"ends with":function(z,R){return z.endsWith(R[0])},"=":function(z,R){return z===R[0]},"!=":function(z,R){return z!==R[0]},"valid email":function(z){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return R.test(z)},"valid url":function(z){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return R.test(z)}},H=function(z,R){return typeof H[R.type]=="function"?R.allowBlank&&(typeof z>"u"||z===""||z===null)?!0:H[R.type].call(this,z,R):null};H.url=function(z){var R=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return!!R.test(z)},H.email=function(z){var R=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return!!(z&&R.test(z))},H.required=function(z){return!!(z&&z.trim())},H.empty=function(z){return typeof z>"u"||z===null||typeof z=="string"&&!z.toString().trim()},H["not exist"]=H.empty,H.notEmpty=function(z){return!H.empty(z)},H.exist=H.notEmpty,H.number=function(z,R){if(!k(z))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let F=R.value.map(function(q){return parseFloat(q)});return D[R.criteria](z,F)},H.login=function(z){let R=new RegExp(/^[a-zA-Z0-9._-]+$/);return!!(z&&R.test(z))},H.list=function(z,R){let F=typeof z;if(F!=="string"&&F!=="number")return!1;let q;return typeof R.value[0]=="string"?R.source?q=R.source:q=R.value[0].split(","):q=R.value[0],Array.isArray(q)?q.findIndex(function(me){return me==z})>-1:!1};let ne=function(){let z=new Date;return z.setHours(0,0,0,0),z},re={"one year ago":function(){let z=ne();return z.setFullYear(z.getFullYear()-1),z},"one month ago":function(){let z=ne();return z.setMonth(z.getMonth()-1),z},"one week ago":function(){let z=ne();return z.setDate(z.getDate()-7),z},yesterday:function(){let z=ne();return z.setDate(z.getDate()-1),z},today:ne,tomorrow:function(){let z=ne();return z.setDate(z.getDate()+1),z}};return H.date=function(z,R){if(k(z)&&z>0&&z<1e6&&(z=M.numToDate(z)),new Date(z)=="Invalid Date")return!1;if(!R||!R.criteria)return!0;if(!p[R.criteria])return!1;let F=R.value.map(function(q){return typeof q=="string"&&re[q]?re[q]().getTime():new Date(q).getTime()});return p[R.criteria](new Date(z).getTime(),F)},H.text=function(z,R){if(typeof z>"u"||z===null)z="";else if(typeof z!="string")return!1;return!R||!R.criteria?!0:s[R.criteria]?s[R.criteria](z,R.value):!1},H.textLength=function(z,R){let F;return typeof z=="string"?F=z.length:typeof z<"u"&&z!==null&&typeof z.toString=="function"?F=z.toString().length:F=0,H.number(F,R)},H.time=function(z,R){if(!k(z))return!1;if(!R||!R.criteria)return!0;if(!D[R.criteria])return!1;let F=R.value.map(function(q){return parseInt(parseFloat(q)*10**17)/10**17});return D[R.criteria](parseInt(parseFloat(z)*10**17)/10**17,F)},H}var Re=Ue();function ze(){var k=(function(D,p){var s={};s.options={};var H={url:null,message:"Are you sure? There are unsaved information in your form",ignore:!1,currentHash:null,submitButton:null,validations:null,onbeforeload:null,onload:null,onbeforesave:null,onsave:null,onbeforeremove:null,onremove:null,onerror:function(R,F){alert(F)}};for(var ne in H)p&&p.hasOwnProperty(ne)?s.options[ne]=p[ne]:s.options[ne]=H[ne];s.options.validations||(s.options.validations={}),s.options.submitButton||(s.options.submitButton=D.querySelector("input[type=submit]")),s.options.submitButton&&s.options.url&&(s.options.submitButton.onclick=function(){s.save()}),s.options.validations.email||(s.options.validations.email=Re.email),s.options.validations.length||(s.options.validations.length=Re.length),s.options.validations.required||(s.options.validations.required=Re.required),s.setUrl=function(R){s.options.url=R},s.load=function(){w({url:s.options.url,method:"GET",dataType:"json",queue:!0,success:function(R){if(typeof s.options.onbeforeload=="function"){var F=s.options.onbeforeload(D,R);F&&(R=F)}k.setElements(D,R),typeof s.options.onload=="function"&&s.options.onload(D,R)}})},s.save=function(){var R=s.validate();if(R)s.options.onerror(D,R);else{var F=k.getElements(D,!0);if(typeof s.options.onbeforesave=="function"){var F=s.options.onbeforesave(D,F);if(F===!1)return}w({url:s.options.url,method:"POST",dataType:"json",data:F,success:function(q){typeof s.options.onsave=="function"&&s.options.onsave(D,F,q)}})}},s.remove=function(){if(typeof s.options.onbeforeremove=="function"){var R=s.options.onbeforeremove(D,s);if(R===!1)return!1}w({url:s.options.url,method:"DELETE",dataType:"json",success:function(F){typeof s.options.onremove=="function"&&s.options.onremove(D,s,F),s.reset()}})};var re=function(R){R.classList.add("error"),s.options.submitButton&&s.options.submitButton.setAttribute("disabled",!0);var F=R.getAttribute("data-error")||"There is an error in the form";return R.setAttribute("title",F),F},z=function(R){var F=!1;R.classList.remove("error"),R.removeAttribute("title");for(var q=D.querySelectorAll("input, select, textarea, div[name]"),ce=0;ce<q.length;ce++)q[ce].getAttribute("data-validation")&&q[ce].classList.contains("error")&&(F=!0);s.options.submitButton&&(F?s.options.submitButton.setAttribute("disabled",!0):s.options.submitButton.removeAttribute("disabled"))};return s.validateElement=function(R){var F=!1,q=k.getValue(R),ce=R.getAttribute("data-validation");return typeof s.options.validations[ce]=="function"&&!s.options.validations[ce](q,R)?F=re(R):R.classList.contains("error")&&z(R),F},s.reset=function(){for(var R=null,F=D.querySelectorAll("input, select, textarea, div[name]"),q=0;q<F.length;q++)(R=F[q].getAttribute("name"))&&(F[q].type=="checkbox"||F[q].type=="radio"?F[q].checked=!1:typeof F[q].val=="function"?F[q].val(""):F[q].value="")},s.validate=function(){for(var R=[],F=D.querySelectorAll("input, select, textarea, div[name]"),q=0;q<F.length;q++)if(F[q].getAttribute("data-validation")){var ce=s.validateElement(F[q]);ce&&R.push(ce)}return R.length>0?R.join("<br>"):!1},s.getError=function(){return!!s.validation()},s.setHash=function(){return s.getHash(k.getElements(D))},s.getHash=function(R){var F=0,q,ce;if(R.length===0)return F;for(q=0;q<R.length;q++)ce=R.charCodeAt(q),F=(F<<5)-F+ce,F|=0;return F},s.isChanged=function(){var R=s.setHash();return s.options.currentHash!=R},s.resetTracker=function(){s.options.currentHash=s.setHash(),s.options.ignore=!1},s.setIgnore=function(R){s.options.ignore=!!R},setTimeout(function(){s.options.currentHash=s.setHash()},1e3),D.addEventListener("keyup",function(R){R.target.getAttribute("data-validation")&&s.validateElement(R.target)}),k.hasEvents||(window.addEventListener("beforeunload",function(R){if(s.isChanged()&&s.options.ignore==!1){var F=s.options.message?s.options.message:"o/";return F?(typeof R>"u"&&(R=window.event),R&&(R.returnValue=F),F):void 0}}),k.hasEvents=!0),D.form=s,s});return k.getValue=function(D){var p=null;if(D.type=="checkbox")D.checked==!0&&(p=D.value||!0);else if(D.type=="radio")D.checked==!0&&(p=D.value);else if(D.type=="file")p=D.files;else if(D.tagName=="select"&&D.multiple==!0){p=[];for(var s=D.querySelectorAll("options[selected]"),H=0;H<s.length;H++)p.push(s[H].value)}else typeof D.val=="function"?p=D.val():p=D.value||"";return p},k.getElements=function(D,p){for(var s={},H=null,ne=D.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++)(H=ne[re].getAttribute("name"))&&(s[H]=k.getValue(ne[re])||"");return p==!0?s:JSON.stringify(s)},k.setElements=function(D,p){for(var s=null,H=null,ne=D.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++){var z=ne[re].getAttribute("type");if(s=ne[re].getAttribute("name")){if(s=s.replace(new RegExp(/\[(.*?)\]/ig),".$1"),H=null,s.match(/\./)){var R=h.call(p,s)||"";typeof R<"u"&&(H=R)}else typeof p[s]<"u"&&(H=p[s]);H!==null&&(z=="checkbox"||z=="radio"?ne[re].checked=!!H:z=="file"||(typeof ne[re].val=="function"?ne[re].val(H):ne[re].value=H))}}},k}var Je=ze();function rt(){var k=function(){var p=null,s=function(z){if(z.which==27)for(var R=document.querySelectorAll(".jmodal"),F=0;F<R.length;F++)R[F].parentNode.modal.close()},H=function(z){let R=z.composedPath();var F=l.findElement(R[0],"jmodal");if(F){var q=F.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var ce=z.changedTouches[0].clientX,me=z.changedTouches[0].clientY;else var ce=z.clientX,me=z.clientY;q.width-(ce-q.left)<50&&me-q.top<50&&F.parentNode.modal.close()}p&&(p.element.style.cursor="auto",p=null)},ne=function(z){let R=z.composedPath();var F=l.findElement(R[0],"jmodal");if(F){var q=F.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var ce=z.changedTouches[0].clientX,me=z.changedTouches[0].clientY;else var ce=z.clientX,me=z.clientY;q.width-(ce-q.left)<50&&me-q.top<50||me-q.top<50&&(document.selection?document.selection.empty():window.getSelection&&window.getSelection().removeAllRanges(),p={left:q.left,top:q.top,x:z.clientX,y:z.clientY,width:q.width,height:q.height,element:F})}},re=function(z){if(p){if(z=z||window.event,z.buttons)var R=z.buttons;else if(z.button)var R=z.button;else var R=z.which;R?(p.element.style.top=p.top+(z.clientY-p.y)+p.height/2+"px",p.element.style.left=p.left+(z.clientX-p.x)+p.width/2+"px",p.element.style.cursor="move"):p.element.style.cursor="auto"}};document.addEventListener("keydown",s),document.addEventListener("mouseup",H),document.addEventListener("mousedown",ne),document.addEventListener("mousemove",re)},D=(function(p,s){var H={};H.options={};var ne={url:null,onopen:null,onclose:null,onload:null,closed:!1,width:null,height:null,title:null,padding:null,backdrop:!0,icon:null};for(var re in ne)s&&s.hasOwnProperty(re)?H.options[re]=s[re]:H.options[re]=ne[re];!H.options.title&&p.getAttribute("title")&&(H.options.title=p.getAttribute("title"));for(var z=document.createElement("div");p.children[0];)z.appendChild(p.children[0]);for(H.title=document.createElement("div"),H.title.className="jmodal_title",H.options.icon&&H.title.setAttribute("data-icon",H.options.icon),H.content=document.createElement("div"),H.content.className="jmodal_content",H.content.innerHTML=p.innerHTML;z.children[0];)H.content.appendChild(z.children[0]);if(H.container=document.createElement("div"),H.container.className="jmodal",H.container.appendChild(H.title),H.container.appendChild(H.content),H.options.padding&&(H.content.style.padding=H.options.padding),H.options.width&&(H.container.style.width=H.options.width),H.options.height&&(H.container.style.height=H.options.height),H.options.title){var R=document.createElement("h4");R.innerText=H.options.title,H.title.appendChild(R)}if(p.innerHTML="",p.style.display="none",p.appendChild(H.container),H.options.backdrop){var F=document.createElement("div");F.className="jmodal_backdrop",F.onclick=function(){H.close()},p.appendChild(F)}return H.open=function(){p.style.display="block";var q=H.container.getBoundingClientRect();l.getWindowWidth()<q.width?(H.container.style.top="",H.container.style.left="",H.container.classList.add("jmodal_fullscreen"),L.slideBottom(H.container,1)):H.options.backdrop&&(F.style.display="block"),typeof H.options.onopen=="function"&&H.options.onopen(p,H)},H.resetPosition=function(){H.container.style.top="",H.container.style.left=""},H.isOpen=function(){return p.style.display!="none"},H.close=function(){H.isOpen()&&(p.style.display="none",H.options.backdrop&&(F.style.display=""),H.container.classList.remove("jmodal_fullscreen"),typeof H.options.onclose=="function"&&H.options.onclose(p,H))},H.options.url?w({url:H.options.url,method:"GET",dataType:"text/html",success:function(q){H.content.innerHTML=q,H.options.closed||H.open(),typeof H.options.onload=="function"&&H.options.onload(H)}}):(H.options.closed||H.open(),typeof H.options.onload=="function"&&H.options.onload(H)),p.modal=H,k(),k=function(){},H});return D}var at=rt();function nt(){var k=function(D){var p={};p.options={};var s={icon:null,name:"Notification",date:null,error:null,title:null,message:null,timeout:4e3,autoHide:!0,closeable:!0};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];var ne=document.createElement("div");ne.className="jnotification",p.options.error&&ne.classList.add("jnotification-error");var re=document.createElement("div");re.className="jnotification-container",ne.appendChild(re);var z=document.createElement("div");z.className="jnotification-header",re.appendChild(z);var R=document.createElement("div");if(R.className="jnotification-image",z.appendChild(R),p.options.icon){var F=document.createElement("img");F.src=p.options.icon,R.appendChild(F)}var q=document.createElement("div");if(q.className="jnotification-name",q.innerHTML=p.options.name,z.appendChild(q),p.options.closeable==!0){var ce=document.createElement("div");ce.className="jnotification-close",ce.onclick=function(){p.hide()},z.appendChild(ce)}var me=document.createElement("div");me.className="jnotification-date",z.appendChild(me);var fe=document.createElement("div");if(fe.className="jnotification-content",re.appendChild(fe),p.options.title){var we=document.createElement("div");we.className="jnotification-title",we.innerHTML=p.options.title,fe.appendChild(we)}var He=document.createElement("div");if(He.className="jnotification-message",He.innerHTML=p.options.message,fe.appendChild(He),p.show=function(){document.body.appendChild(ne),l.getWindowWidth()>800?L.fadeIn(ne):L.slideTop(ne,1)},p.hide=function(){l.getWindowWidth()>800?L.fadeOut(ne,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),Be&&clearTimeout(Be))}):L.slideTop(ne,0,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),Be&&clearTimeout(Be))})},p.show(),p.options.autoHide==!0)var Be=setTimeout(function(){p.hide()},p.options.timeout);return l.getWindowWidth()<800&&ne.addEventListener("swipeup",function(Fe){p.hide(),Fe.preventDefault(),Fe.stopPropagation()}),p};return k.isVisible=function(){var D=document.querySelector(".jnotification");return!!(D&&D.parentNode)},k}var mt=nt();function _t(k,D){var p={};p.options={};var s={value:0,onchange:null,width:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];k.classList.add("jprogressbar"),k.setAttribute("tabindex",1),k.setAttribute("data-value",p.options.value);var ne=document.createElement("div");ne.style.width=p.options.value+"%",ne.style.color="#fff",k.appendChild(ne),p.options.width&&(k.style.width=p.options.width),p.setValue=function(z){z=parseInt(z),p.options.value=z,ne.style.width=z+"%",k.setAttribute("data-value",z+"%"),z<6?k.style.color="#000":k.style.color="#fff",p.options.value=z,typeof p.options.onchange=="function"&&p.options.onchange(k,z),k.value!=p.options.value&&(k.value=p.options.value,typeof k.oninput=="function"&&k.oninput({type:"input",target:k,value:k.value}))},p.getValue=function(){return p.options.value};var re=function(z){if(z.which){var R=k.getBoundingClientRect();if(z.changedTouches&&z.changedTouches[0])var F=z.changedTouches[0].clientX,q=z.changedTouches[0].clientY;else var F=z.clientX,q=z.clientY;p.setValue(Math.round((F-R.left)/R.width*100))}};return"touchstart"in document.documentElement?(k.addEventListener("touchstart",re),k.addEventListener("touchend",re)):(k.addEventListener("mousedown",re),k.addEventListener("mousemove",re)),k.change=p.setValue,k.val=function(z){if(z===void 0)return p.getValue();p.setValue(z)},k.progressbar=p,p}function Ut(k,D){if(k.rating)return k.rating.setOptions(D,!0);var p={};p.options={},p.setOptions=function(H,ne){var re={number:5,value:0,tooltip:["Very bad","Bad","Average","Good","Very good"],onchange:null};for(var z in re)H&&H.hasOwnProperty(z)?p.options[z]=H[z]:(typeof p.options[z]>"u"||ne===!0)&&(p.options[z]=re[z]);k.innerHTML="";for(var R=0;R<p.options.number;R++){var F=document.createElement("div");F.setAttribute("data-index",R+1),F.setAttribute("title",p.options.tooltip[R]),k.appendChild(F)}if(p.options.value)for(var R=0;R<p.options.number;R++)R<p.options.value&&k.children[R].classList.add("jrating-selected");return p},p.setValue=function(H){for(var ne=0;ne<p.options.number;ne++)ne<H?k.children[ne].classList.add("jrating-selected"):(k.children[ne].classList.remove("jrating-over"),k.children[ne].classList.remove("jrating-selected"));p.options.value=H,typeof p.options.onchange=="function"&&p.options.onchange(k,H),k.value!=p.options.value&&(k.value=p.options.value,typeof k.oninput=="function"&&k.oninput({type:"input",target:k,value:k.value}))},p.getValue=function(){return p.options.value};var s=function(){p.setOptions(D),k.classList.add("jrating"),k.addEventListener("click",function(H){var ne=H.target.getAttribute("data-index");ne!=null&&(ne==p.options.value?p.setValue(0):p.setValue(ne))}),k.addEventListener("mouseover",function(H){for(var ne=H.target.getAttribute("data-index"),re=0;re<p.options.number;re++)re<ne?k.children[re].classList.add("jrating-over"):k.children[re].classList.remove("jrating-over")}),k.addEventListener("mouseout",function(H){for(var ne=0;ne<p.options.number;ne++)k.children[ne].classList.remove("jrating-over")}),k.change=p.setValue,k.val=function(H){if(H===void 0)return p.getValue();p.setValue(H)},k.rating=p};return s(),p}function At(k,D){if(k.search)return k.search;var p=null,s=function(F){if(F.target.classList.contains("jsearch_item"))var q=F.target;else var q=F.target.parentNode;z.selectIndex(q),F.preventDefault()},H=function(F){if(typeof z.options.onsearch=="function"){var q=z.options.onsearch(z,F);q&&(F=q)}if(R.innerHTML="",!F.length)k.style.display="";else{k.style.display="block";for(var ce=F.length<11?F.length:10,me=0;me<ce;me++){if(typeof F[me]=="string")var fe=F[me],we=F[me];else{var fe=F[me].text;!fe&&F[me].name&&(fe=F[me].name);var we=F[me].value;!we&&F[me].id&&(we=F[me].id)}var He=document.createElement("div");He.setAttribute("data-value",we),He.setAttribute("data-text",fe),He.className="jsearch_item",F[me].id&&He.setAttribute("id",F[me].id),z.options.forceSelect&&me==0&&He.classList.add("selected");var Be=document.createElement("img");F[me].image?Be.src=F[me].image:Be.style.display="none",He.appendChild(Be);var Fe=document.createElement("div");Fe.innerHTML=fe,He.appendChild(Fe),R.appendChild(He)}}},ne=function(F){if(F!=z.terms)if(z.terms=F,z.options.forceSelect?p=0:p=null,Array.isArray(z.options.data)){var q=function(me){if(typeof me=="string"){if((""+me).toLowerCase().search(F.toLowerCase())>=0)return!0}else for(var fe in me){var we=me[fe];if((""+we).toLowerCase().search(F.toLowerCase())>=0)return!0}return!1},ce=z.options.data.filter(function(me){return q(me)});H(ce)}else w({url:z.options.data+F,method:"GET",dataType:"json",success:function(me){H(me)}})},re=null,z=function(F){re&&clearTimeout(re),re=setTimeout(function(){ne(F)},500)};D.forceSelect===null&&(D.forceSelect=!0),z.options={data:D.data||null,input:D.input||null,searchByNode:D.searchByNode||null,onselect:D.onselect||null,forceSelect:D.forceSelect,onsearch:D.onsearch||null,onbeforesearch:D.onbeforesearch||null},z.selectIndex=function(F){var q=F.getAttribute("id"),ce=F.getAttribute("data-text"),me=F.getAttribute("data-value"),fe=F.children[0].src||"";typeof z.options.onselect=="function"&&z.options.onselect(z,ce,me,q,fe),z.close()},z.open=function(){k.style.display="block"},z.close=function(){re&&clearTimeout(re),z.terms="",R.innerHTML="",k.style.display=""},z.isOpened=function(){return!!k.style.display},z.keydown=function(F){z.isOpened()&&(F.key=="Enter"?p!==null&&R.children[p]?(z.selectIndex(R.children[p]),F.preventDefault()):z.close():F.key==="ArrowUp"?(p!==null&&R.children[0]&&(R.children[p].classList.remove("selected"),!z.options.forceSelect&&p===0?p=null:(p=Math.max(0,p-1),R.children[p].classList.add("selected"))),F.preventDefault()):F.key==="ArrowDown"&&(p==null?p=-1:R.children[p].classList.remove("selected"),p<9&&R.children[p+1]&&p++,R.children[p].classList.add("selected"),F.preventDefault()))},z.keyup=function(F){if(!z.options.searchByNode&&z.options.input)if(z.options.input.tagName==="DIV")var q=z.options.input.innerText;else var q=z.options.input.value;else{var ce=l.getNode();if(ce)var q=ce.innerText}if(typeof z.options.onbeforesearch=="function"){var me=z.options.onbeforesearch(z,q);if(me)q=me;else if(me===!1)return}z(q)},z.blur=function(F){z.close()},z.options.input&&(z.options.input.addEventListener("keyup",z.keyup),z.options.input.addEventListener("keydown",z.keydown),z.options.input.addEventListener("blur",z.blur));var R=document.createElement("div");return R.classList.add("jsearch_container"),R.onmousedown=s,k.appendChild(R),k.classList.add("jsearch"),k.search=z,z}function Wt(k,D){var p={};if(p.options={},p.currentImage=null,D&&(p.options=D),k.setAttribute("tabindex","900"),p.options.items=[],!k.classList.contains("jslider")){if(k.classList.add("jslider"),k.classList.add("unselectable"),p.options.height&&(k.style.minHeight=parseInt(p.options.height)+"px"),p.options.width&&(k.style.width=parseInt(p.options.width)+"px"),p.options.grid){k.classList.add("jslider-grid");var s=k.children.length;s>4&&k.setAttribute("data-total",s-4),k.setAttribute("data-number",s>4?4:s)}var H=document.createElement("div");if(H.classList.add("jslider-counter"),k.children.length>0)for(var ne=0;ne<k.children.length;ne++){p.options.items.push(k.children[ne]);var re=document.createElement("div");re.onclick=function(){var ce=Array.prototype.slice.call(H.children).indexOf(this);p.show(p.currentImage=p.options.items[ce])},H.appendChild(re)}var z=document.createElement("div");z.className="jslider-caption";var R=document.createElement("div"),F=document.createElement("div");F.className="jslider-close",F.innerHTML="",F.onclick=function(){p.close()},R.appendChild(z),R.appendChild(F)}p.updateCounter=function(ce){for(var me=0;me<H.children.length;me++)if(H.children[me].classList.contains("jslider-counter-focus")){H.children[me].classList.remove("jslider-counter-focus");break}H.children[ce].classList.add("jslider-counter-focus")},p.show=function(ce){if(!ce)var ce=k.children[0];k.classList.add("jslider-focus"),k.classList.remove("jslider-grid"),k.appendChild(R),k.appendChild(H);var me=p.options.items.indexOf(ce);p.updateCounter(me);for(var fe=0;fe<k.children.length;fe++)k.children[fe].style.display="";ce.style.display="block",ce.previousElementSibling?k.classList.add("jslider-left"):k.classList.remove("jslider-left"),ce.nextElementSibling&&ce.nextElementSibling.tagName=="IMG"?k.classList.add("jslider-right"):k.classList.remove("jslider-right"),p.currentImage=ce,p.currentImage.offsetHeight>p.currentImage.offsetWidth&&p.currentImage.classList.add("jslider-vertical"),R.children[0].innerText=p.currentImage.getAttribute("title")},p.open=function(){p.show(),typeof p.options.onopen=="function"&&p.options.onopen(k)},p.close=function(){k.classList.remove("jslider-focus"),k.classList.remove("jslider-left"),k.classList.remove("jslider-right"),p.options.grid&&k.classList.add("jslider-grid");for(var ce=0;ce<k.children.length;ce++)k.children[ce].style.display="";H.remove(),R.remove(),p.currentImage=null,typeof p.options.onclose=="function"&&p.options.onclose(k)},p.reset=function(){k.innerHTML=""},p.next=function(){var ce=p.currentImage.nextElementSibling;ce&&ce.tagName==="IMG"&&p.show(p.currentImage.nextElementSibling)},p.prev=function(){p.currentImage.previousElementSibling&&p.show(p.currentImage.previousElementSibling)};var q=function(ce){if(ce.target.tagName=="IMG")p.show(ce.target);else if(!ce.target.classList.contains("jslider-close")&&!(ce.target.parentNode.classList.contains("jslider-counter")||ce.target.classList.contains("jslider-counter"))){var me=ce.offsetX||ce.changedTouches[0].clientX;ce.target.clientWidth-me<40?p.next():me<40&&p.prev()}};return"ontouchend"in document.documentElement?k.addEventListener("touchend",q):k.addEventListener("mouseup",q),k.addEventListener("swipeleft",function(ce){p.next(),ce.preventDefault(),ce.stopPropagation()}),k.addEventListener("swiperight",function(ce){p.prev(),ce.preventDefault(),ce.stopPropagation()}),k.addEventListener("keydown",function(ce){ce.which==27&&p.close()}),k.slider=p,p}function St(k,D){if(k.tags)return k.tags.setOptions(D,!0);var p={type:"tags"};p.options={};var s=function(){return!!(p.options.limit&&k.children.length>=p.options.limit)},H=null,ne=null;p.setOptions=function(ve,ue){var Ae={value:"",limit:null,search:null,placeholder:null,validation:null,onbeforepaste:null,onbeforechange:null,onremoveitem:null,onlimit:null,onchange:null,onfocus:null,onblur:null,onload:null};for(var W in Ae)ve&&ve.hasOwnProperty(W)?p.options[W]=ve[W]:(typeof p.options[W]>"u"||ue===!0)&&(p.options[W]=Ae[W]);return p.options.placeholder?k.setAttribute("data-placeholder",p.options.placeholder):k.removeAttribute("data-placeholder"),k.placeholder=p.options.placeholder,p.setValue(p.options.value),F(),p.options.search?ne||(ne=document.createElement("div"),k.parentNode.insertBefore(ne,k.nextSibling),H=At(ne,{data:p.options.search,onselect:function(K,N,O){p.selectIndex(N,O)}})):ne&&(H=null,ne.remove(),ne=null),p},p.add=function(ve,ue){if(typeof p.options.onbeforechange=="function"){var Ae=p.options.onbeforechange(k,p,p.options.value,ve);if(Ae===!1)return!1;Ae!=null&&(ve=Ae)}if(H&&H.close(),s())typeof p.options.onlimit=="function"?p.options.onlimit(p,p.options.limit):alert(o.translate("You reach the limit number of entries")+" "+p.options.limit);else{var W=l.getNode();if(W&&W.parentNode&&W.parentNode.classList.contains("jtags")&&W.nextSibling&&!(W.nextSibling.innerText&&W.nextSibling.innerText.trim()))K=W.nextSibling;else{if(k.lastChild&&(k.lastChild.innerText.trim()||k.removeChild(k.lastChild)),!ve||typeof ve=="string")var K=z(ve,ve,W);else for(var N=0;N<=ve.length;N++)if(!s()){if(!ve[N]||typeof ve[N]=="string")var O=ve[N]||"",G=null;else var O=ve[N].text,G=ve[N].value;var K=z(O,G)}R()}ue&&re(K)}},p.setLimit=function(ve){p.options.limit=ve;for(var ue=k.children.length-ve;k.children.length>ve;)k.removeChild(k.lastChild)},p.remove=function(ve){ve.parentNode.removeChild(ve),k.children.length?R():p.add("",!0),typeof p.options.onremoveitem=="function"&&p.options.onremoveitem(k,p,ve)},p.getData=function(){for(var ve=[],ue=0;ue<k.children.length;ue++){var Ae=k.children[ue].innerText.replace(`
`,""),W=k.children[ue].getAttribute("data-value");W||(W=Ae),(Ae||W)&&ve.push({text:Ae,value:W})}return ve},p.getValue=function(ve){var ue=null;if(ve!=null)ue=k.children[ve].getAttribute("data-value"),ue||(ue=k.children[ve].innerText.replace(`
`,""));else{for(var Ae=[],W=0;W<k.children.length;W++)ue=k.children[W].innerText.replace(`
`,""),ue&&Ae.push(p.getValue(W));ue=Ae.join(",")}return ue},p.setValue=function(ve){if(!ve)p.reset();else if(k.value!=ve)if(Array.isArray(ve))p.add(ve);else{var ue=(""+ve).trim(),Ae=ce(ue);k.innerHTML="",p.add(Ae)}},p.reset=function(){k.classList.add("jtags-empty"),k.innerHTML="<div></div>",R()},p.isValid=function(){for(var ve=0,ue=0;ue<k.children.length;ue++)k.children[ue].classList.contains("jtags_error")&&ve++;return ve==0},p.selectIndex=function(ve,ue){var Ae=l.getNode();Ae&&(Ae.innerText=ve,ue&&Ae.setAttribute("data-value",ue),Ae.classList.remove("jtags_error"),s()||p.add("",!0))},p.search=function(ve){var ue=ve.innerText},p.destroy=function(){k.removeEventListener("mouseup",Be),k.removeEventListener("keydown",fe),k.removeEventListener("keyup",we),k.removeEventListener("paste",He),k.removeEventListener("focus",Fe),k.removeEventListener("blur",Ke),k.parentNode.removeChild(k)};var re=function(ve){if(k.children.length){var ue=document.createRange(),Ae=window.getSelection();if(!ve)var ve=k.childNodes[k.childNodes.length-1];ue.setStart(ve,ve.length),ue.collapse(!0),Ae.removeAllRanges(),Ae.addRange(ue),k.scrollLeft=k.scrollWidth}},z=function(ve,ue,Ae){var W=document.createElement("div");return W.textContent=ve||"",ue&&W.setAttribute("data-value",ue),Ae&&Ae.parentNode.classList.contains("jtags")?k.insertBefore(W,Ae.nextSibling):k.appendChild(W),W},R=function(){var ve=p.getValue();ve!=p.options.value&&(p.options.value=ve,typeof p.options.onchange=="function"&&p.options.onchange(k,p,p.options.value),k.value!=p.options.value&&(k.value=p.options.value,typeof k.oninput=="function"&&k.oninput({type:"input",target:k,value:k.value}))),F()},F=function(){for(var ve=0;ve<k.children.length;ve++)k.children[ve].tagName==="DIV"&&(p.getValue(ve)?(k.children[ve].classList.add("jtags_label"),typeof p.options.validation=="function"&&p.getValue(ve)?p.options.validation(k.children[ve],k.children[ve].innerText,k.children[ve].getAttribute("data-value"))?k.children[ve].classList.remove("jtags_error"):k.children[ve].classList.add("jtags_error"):k.children[ve].classList.remove("jtags_error")):k.children[ve].classList.remove("jtags_label"));q()},q=function(){k.innerText.trim()?k.classList.remove("jtags-empty"):(!k.children.length||k.children[0].tagName==="BR")&&(k.innerHTML="",re(z()))},ce=function(ve){var ue=[],Ae="";if(ve=ve.trim(),ve){for(var W=0;W<ve.length;W++)ve[W]==","||ve[W]==";"||ve[W]==`
`?Ae&&(ue.push(Ae.trim()),Ae=""):Ae+=ve[W];Ae&&ue.push(Ae)}return ue},me=0,fe=function(ve){if(me=window.getSelection().anchorOffset,q(),ve.key==="Tab"||ve.key===";"||ve.key===","){var ue=window.getSelection().anchorOffset;ue>1&&(s()?typeof p.options.onlimit=="function"&&p.options.onlimit(p,p.options.limit):p.add("",!0)),ve.preventDefault()}else if(ve.key=="Enter"){if(!H||!H.isOpened()){var ue=window.getSelection().anchorOffset;ue>1&&(s()||p.add("",!0)),ve.preventDefault()}}else ve.key=="Backspace"&&k.children.length==1&&window.getSelection().anchorOffset<1&&ve.preventDefault();H&&H.keydown(ve),q()},we=function(ve){if(ve.which==39){var ue=window.getSelection().anchorOffset;ue>1&&ue==me&&p.add("",!0)}else ve.which==13||ve.which==38||ve.which==40?ve.preventDefault():H&&H.keyup(ve);F()},He=function(ve){if(ve.clipboardData||ve.originalEvent.clipboardData)var ue=(ve.originalEvent||ve).clipboardData.getData("text/plain");else if(window.clipboardData)var ue=window.clipboardData.getData("Text");var Ae=ce(ue);if(typeof p.options.onbeforepaste=="function"){var W=p.options.onbeforepaste(k,p,Ae);if(W===!1)return ve.preventDefault(),!1;W&&(Ae=W)}Ae.length>1?(p.add(Ae,!0),ve.preventDefault()):Ae[0]&&(document.execCommand("insertText",!1,Ae[0]),ve.preventDefault())},Be=function(ve){if(ve.target.parentNode&&ve.target.parentNode.classList.contains("jtags")&&(ve.target.classList.contains("jtags_label")||ve.target.classList.contains("jtags_error"))){var ue=ve.target.getBoundingClientRect();ue.width-(ve.clientX-ue.left)<16&&p.remove(ve.target)}ve.target==k&&re()},Fe=function(){k.classList.contains("jtags-focus")||((!k.children.length||p.getValue(k.children.length-1))&&(s()||z("")),typeof p.options.onfocus=="function"&&p.options.onfocus(k,p,p.getValue()),k.classList.add("jtags-focus"))},Ke=function(){if(k.classList.contains("jtags-focus")){H&&H.close();for(var ve=0;ve<k.children.length-1;ve++)p.getValue(ve)||k.removeChild(k.children[ve]);R(),k.classList.remove("jtags-focus"),typeof p.options.onblur=="function"&&p.options.onblur(k,p,p.getValue())}},Ge=function(){"touchend"in document.documentElement?k.addEventListener("touchend",Be):k.addEventListener("mouseup",Be),k.addEventListener("keydown",fe),k.addEventListener("keyup",we),k.addEventListener("paste",He),k.addEventListener("focus",Fe),k.addEventListener("blur",Ke),k.setAttribute("contenteditable",!0),k.classList.add("jtags"),p.setOptions(D),typeof p.options.onload=="function"&&p.options.onload(k,p),k.change=p.setValue,k.val=function(ve){if(ve===void 0)return p.getValue();p.setValue(ve)},k.tags=p};return Ge(),p}function Ot(k,D){var p={};p.options={};var s={type:"image",extension:"*",input:!1,minWidth:!1,maxWidth:null,maxHeight:null,maxJpegSizeBytes:null,onchange:null,multiple:!1,remoteParser:null};for(var H in s)D&&D.hasOwnProperty(H)?p.options[H]=D[H]:p.options[H]=s[H];p.options.multiple==!0&&k.setAttribute("data-multiple",!0),k.content=[],k.classList.add("jupload"),p.options.input==!0&&k.classList.add("input"),p.add=function(F){if(p.options.multiple==!1&&(k.content=[],k.innerText=""),p.options.type=="image"){var q=document.createElement("img");q.setAttribute("src",F.file),q.setAttribute("tabindex",-1),k.getAttribute("name")||(q.className="jfile",q.content=F),k.appendChild(q)}else{if(F.name)var ce=F.name;else var ce=F.file;var me=document.createElement("div");me.innerText=ce||p.options.type,me.classList.add("jupload-item"),me.setAttribute("tabindex",-1),k.appendChild(me)}F.content&&(F.file=l.guid()),k.content.push(F),typeof p.options.onchange=="function"&&p.options.onchange(k,F)},p.addFromFile=function(F){var q=F.type.split("/");if(q[0]==p.options.type){var ce=new FileReader;ce.addEventListener("load",function(me){var fe={file:me.srcElement.result,extension:F.name.substr(F.name.lastIndexOf(".")+1),name:F.name,size:F.size,lastmodified:F.lastModified,content:me.srcElement.result};p.add(fe)}),ce.readAsDataURL(F)}else alert(o.translate("This extension is not allowed"))},p.addFromUrl=function(F){if(F.substr(0,4)!="data"&&!p.options.remoteParser)console.error("remoteParser not defined in your initialization");else if(F.substr(0,4)=="data"){var q=F.split(";");q=q[0].split("/");var ce=q[0].replace("data:","");if(ce==p.options.type){var me={file:F,name:"",extension:q[1],content:F};p.add(me)}else alert(p.options.text.extensionNotAllowed)}else{var q=F.substr(F.lastIndexOf(".")+1);F=p.options.remoteParser+F,w({url:F,type:"GET",dataType:"blob",success:function(we){}})}};var ne=function(F,q){for(var ce=.92,me=null,fe=F.toDataURL(q,ce);p.options.maxJpegSizeBytes&&q==="image/jpeg"&&fe.length>p.options.maxJpegSizeBytes&&fe.length!==me;)ce*=.9,me=fe.length,fe=F.toDataURL(q,ce);return fe},re=p.options.type+"/"+p.options.extension,z=document.createElement("input");z.type="file",z.setAttribute("accept",re),z.onchange=function(){for(var F=0;F<this.files.length;F++)p.addFromFile(this.files[F])},p.options.multiple==!0&&z.setAttribute("multiple",!0);var R=null;return k.addEventListener("click",function(F){R=null,!k.children.length||F.target===k?l.click(z):F.target.parentNode==k&&(R=F.target)}),k.addEventListener("dblclick",function(F){l.click(z)}),k.addEventListener("dragenter",function(F){k.style.border="1px dashed #000"}),k.addEventListener("dragleave",function(F){k.style.border="1px solid #eee"}),k.addEventListener("dragstop",function(F){k.style.border="1px solid #eee"}),k.addEventListener("dragover",function(F){F.preventDefault()}),k.addEventListener("keydown",function(F){if(R&&F.which==46){var q=Array.prototype.indexOf.call(k.children,R);q>=0&&(k.content.splice(q,1),R.remove(),R=null)}}),k.addEventListener("drop",function(F){F.preventDefault(),F.stopPropagation();var q=(F.originalEvent||F).dataTransfer.getData("text/html"),ce=(F.originalEvent||F).dataTransfer.files;if(ce.length)for(var me=0;me<F.dataTransfer.files.length;me++)p.addFromFile(F.dataTransfer.files[me]);else if(q){p.options.multiple==!1&&(k.innerText="");let fe=[];if(Me(q,fe),fe.length)for(var me=0;me<fe.length;me++)p.addFromUrl(fe[me])}return k.style.border="1px solid #eee",!1}),k.val=function(F){if(F===void 0)return k.content&&k.content.length?k.content:null;if(k.innerText="",k.content=[],F)if(Array.isArray(F))for(var q=0;q<F.length;q++)typeof F[q]=="string"?p.add({file:F[q]}):p.add(F[q]);else typeof F=="string"&&p.add({file:F})},k.upload=k.image=p,p}var Et=c(195),Bt=c.n(Et),ft={...o,...l,version:"5.13.3",setExtensions:function(k){if(typeof k=="object")for(var D=Object.keys(k),p=0;p<D.length;p++)ft[D[p]]=k[D[p]]},tracking:A,path:h,sorting:u,lazyLoading:g,ajax:w,animation:L,calendar:ie,color:se,contextmenu:J,dropdown:xe,editor:Se,floating:Ee,form:Je,mask:Y,modal:at,notification:mt,palette:oe,picker:pe,progressbar:_t,rating:Ut,search:At,slider:Wt,tabs:be,tags:St,toolbar:ke,upload:Ot,validations:Re};ft.image=Ot,ft.image.create=function(k){var D=document.createElement("img");return D.setAttribute("src",k.file),D.className="jfile",D.setAttribute("tabindex",-1),D.content=k,D},ft.tracker=Je,ft.loading=L.loading,ft.sha512=Bt(),typeof document<"u"&&function(){if(typeof window.jSuitesStateControl>"u")window.jSuitesStateControl=[];else return;let k=function(ue,Ae){return ue[Ae.type]&&ue[Ae.type]==Ae||ue.component&&ue.component==Ae?!0:ue.parentNode?k(ue.parentNode,Ae):!1},D=function(ue){let Ae=window.jSuitesStateControl;if(Ae&&Ae.length>0)for(let W=0;W<Ae.length;W++)Ae[W]&&!k(ue,Ae[W])&&Ae[W].close()},p=15,s=null,H=!1,ne={x:null,y:null},re=document.createElement("div");re.classList.add("jtooltip");let z=function(ue){return ue&&(ue.shadowRoot||ue.tagName&&ue.tagName.includes("-"))},R=function(ue){let Ae,W,K=ue.path||ue.composedPath&&ue.composedPath();return K?(W=K[0],W&&z(W)&&!W.shadowRoot&&ue.toElement&&(W=ue.toElement)):(ue.target&&z(ue.target)?Ae=ue.target.shadowRoot:Ae=document,W=Ae.elementFromPoint(x,y)),W},F=function(ue){if(ue.changedTouches&&ue.changedTouches[0])var Ae=ue.changedTouches[0].clientX,W=ue.changedTouches[0].clientY;else var Ae=ue.clientX,W=ue.clientY;let K=R(ue),N=K&&K.tagName==="DIV"&&K.getAttribute("contentEditable"),O=ft.findElement(K,"jpanel");if(O&&!O.classList.contains("readonly")&&!N){let G=O.getBoundingClientRect(),ge=0;O.style.rotate&&(ge=parseFloat(O.style.rotate));let ae="move";K.getAttribute("data-action")?ae=K.getAttribute("data-action"):O.style.cursor?ae="resize":O.style.cursor="move",H={action:ae,a:ge,e:O,x:Ae,y:W,l:G.left,t:G.top,b:G.bottom,r:G.right,w:G.width,h:G.height,d:O.style.cursor,actioned:!1},O.style.width||(O.style.width=G.width+"px"),O.style.height||(O.style.height=G.height+"px")}else H=!1;D(K),He(ue)},q=function(ue,Ae,W,K,N,O){let G=W-ue,ge=K-Ae,ae=N-ue,X=O-Ae,Le=Math.atan2(ge,G),Q=Math.atan2(X,ae)-Le;return Q=Q*(180/Math.PI),Q<0&&(Q+=360),Q},ce=function(ue){H&&H.e&&(typeof H.e.refresh=="function"&&ne.actioned&&H.e.refresh(),H.e.style.cursor=""),ne={x:null,y:null},H=!1},me=function(ue){if(H){let O=ue.clientX||ue.pageX,G=ue.clientY||ue.pageY;if(ne.x==null&&ne.y==null&&(ne.x=O,ne.y=G),H.action==="move"){var Ae=O-ne.x,W=G-ne.y,K=H.e.offsetTop+W,N=H.e.offsetLeft+Ae;H.e.style.top=K+"px",H.e.style.left=N+"px",typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("position",K,N))}else if(H.action==="rotate"){let ge=H.l+H.w/2,ae=H.t+H.h/2,X=q(ge,ae,H.x,H.y,O,G);X=X+H.a%360,X=Math.round(X/2)*2,H.e.style.rotate=`${X}deg`,typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("rotate",X))}else if(H.action==="resize"){let ge=null,ae=null,X=null,Le=null;H.d=="e-resize"||H.d=="ne-resize"||H.d=="se-resize"?(X=H.e.offsetWidth+(O-ne.x),ue.shiftKey&&(Le=H.e.offsetHeight+(O-ne.x)*(H.e.offsetHeight/H.e.offsetWidth))):(H.d==="w-resize"||H.d=="nw-resize"||H.d=="sw-resize")&&(ae=H.e.offsetLeft+(O-ne.x),X=H.e.offsetLeft+H.e.offsetWidth-ae,ue.shiftKey&&(Le=H.e.offsetHeight-(O-ne.x)*(H.e.offsetHeight/H.e.offsetWidth))),H.d=="s-resize"||H.d=="se-resize"||H.d=="sw-resize"?Le||(Le=H.e.offsetHeight+(G-ne.y)):(H.d==="n-resize"||H.d=="ne-resize"||H.d=="nw-resize")&&(ge=H.e.offsetTop+(G-ne.y),Le=H.e.offsetTop+H.e.offsetHeight-ge),ge&&(H.e.style.top=ge+"px"),ae&&(H.e.style.left=ae+"px"),X&&(H.e.style.width=X+"px"),Le&&(H.e.style.height=Le+"px"),typeof H.e.refresh=="function"&&(ne.actioned=!0,H.e.refresh("dimensions",X,Le))}ne.x=O,ne.y=G}else{let O=R(ue),G=ft.findElement(O,"jpanel");if(G){if(G.classList.contains("jpanel-controls")){let ae=O.getAttribute("data-position");ae?G.style.cursor=ae:G.style.cursor=""}else if(G.getAttribute("tabindex")){let ae=G.getBoundingClientRect();ue.clientY-ae.top<p?ae.width-(ue.clientX-ae.left)<p?G.style.cursor="ne-resize":ue.clientX-ae.left<p?G.style.cursor="nw-resize":G.style.cursor="n-resize":ae.height-(ue.clientY-ae.top)<p?ae.width-(ue.clientX-ae.left)<p?G.style.cursor="se-resize":ue.clientX-ae.left<p?G.style.cursor="sw-resize":G.style.cursor="s-resize":ae.width-(ue.clientX-ae.left)<p?G.style.cursor="e-resize":ue.clientX-ae.left<p?G.style.cursor="w-resize":G.style.cursor=""}}}},fe=["n","ne","e","se","s","sw","w","nw","rotate"];fe.forEach(function(ue,Ae){fe[Ae]=document.createElement("div"),fe[Ae].classList.add("jpanel-action"),ue==="rotate"?fe[Ae].setAttribute("data-action","rotate"):(fe[Ae].setAttribute("data-action","resize"),fe[Ae].setAttribute("data-position",ue+"-resize"))});let we,He=function(ue){let Ae=R(ue),W=ft.findElement(Ae,"jpanel");W&&!W.classList.contains("readonly")&&W.classList.contains("jpanel-controls")?(W.append(...fe),W.classList.contains("jpanel-rotate")||fe[fe.length-1].remove(),we=W):Be(ue)},Be=function(ue){we&&(fe.forEach(function(Ae){Ae.remove()}),we=null)},Fe=function(ue){var W=R(ue).getAttribute("data-tooltip");if(W){if(re.innerText=W,ue.changedTouches&&ue.changedTouches[0])var K=ue.changedTouches[0].clientX,N=ue.changedTouches[0].clientY;else var K=ue.clientX,N=ue.clientY;re.style.top=N+"px",re.style.left=K+"px",document.body.appendChild(re)}else re.innerText&&(re.innerText="",document.body.removeChild(re))},Ke=function(ue){var Ae=document.activeElement;if(Ae&&typeof Ae.contextmenu=="function")Ae.contextmenu(ue),ue.preventDefault(),ue.stopImmediatePropagation();else if(Ae=ft.findElement(ue.target,function(K){return K.tagName&&K.getAttribute("aria-contextmenu-id")}),Ae){var W=document.querySelector("#"+Ae);W?(W.contextmenu.open(ue),ue.preventDefault(),ue.stopImmediatePropagation()):console.error("JSUITES: contextmenu id not found: "+Ae)}},Ge=function(ue){let Ae=document.activeElement;Ae&&ue.key==="Delete"&&typeof Ae.delete=="function"&&(Ae.delete(),ue.preventDefault(),ue.stopImmediatePropagation());let W=window.jSuitesStateControl;W&&W.length>0&&(Ae=W[W.length-1],Ae&&ue.key==="Escape"&&typeof Ae.isOpened=="function"&&typeof Ae.close=="function"&&Ae.isOpened()&&(Ae.close(),ue.preventDefault(),ue.stopImmediatePropagation()))},ve=function(ue){(ue.target.getAttribute("data-mask")||ue.target.mask)&&ft.mask(ue)};document.addEventListener("focusin",He),document.addEventListener("mouseup",ce),document.addEventListener("mousedown",F),document.addEventListener("mousemove",me),document.addEventListener("mouseover",Fe),document.addEventListener("keydown",Ge),document.addEventListener("contextmenu",Ke),document.addEventListener("input",ve)}();var bt=ft})(),n=E.default})(),n}))});var Fn=hn((wn,jn)=>{(function(n,f){typeof wn=="object"&&typeof jn<"u"?jn.exports=f():typeof define=="function"&&define.amd?define(f):n.formula=f()})(wn,(function(){var n;return(function(){var f={765:function(T,v){var o;o=function(m){m.version="1.0.2";var A=Math;function _(te,J){for(var ee=0,xe=0;ee<te.length;++ee)xe=J*xe+te[ee];return xe}function l(te,J,ee,xe,pe){if(J===0)return ee;if(J===1)return xe;for(var ke=2/te,Pe=xe,V=1;V<J;++V)Pe=xe*V*ke+pe*ee,ee=xe,xe=Pe;return Pe}function a(te,J,ee,xe,pe){return function(ke,Pe){if(xe){if(ke===0)return xe==1?-1/0:1/0;if(ke<0)return NaN}return Pe===0?te(ke):Pe===1?J(ke):Pe<0?NaN:l(ke,Pe|=0,te(ke),J(ke),pe)}}var h,u,g,b,w,C,L,I,M,B,Y,P,ie,he=(function(){var te=.636619772,J=[57568490574,-13362590354,6516196407e-1,-1121442418e-2,77392.33017,-184.9052456].reverse(),ee=[57568490411,1029532985,9494680718e-3,59272.64853,267.8532712,1].reverse(),xe=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),pe=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934935152e-16].reverse();function ke(Me){var Ie=0,Se=0,Ne=0,Ee=Me*Me;if(Me<8)Ie=(Se=_(J,Ee))/(Ne=_(ee,Ee));else{var Ue=Me-.785398164;Se=_(xe,Ee=64/Ee),Ne=_(pe,Ee),Ie=A.sqrt(te/Me)*(A.cos(Ue)*Se-A.sin(Ue)*Ne*8/Me)}return Ie}var Pe=[72362614232,-7895059235,2423968531e-1,-2972611439e-3,15704.4826,-30.16036606].reverse(),V=[144725228442,2300535178,1858330474e-2,99447.43394,376.9991397,1].reverse(),je=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),Oe=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse();function Ye(Me){var Ie=0,Se=0,Ne=0,Ee=Me*Me,Ue=A.abs(Me)-2.356194491;return Math.abs(Me)<8?Ie=(Se=Me*_(Pe,Ee))/(Ne=_(V,Ee)):(Se=_(je,Ee=64/Ee),Ne=_(Oe,Ee),Ie=A.sqrt(te/A.abs(Me))*(A.cos(Ue)*Se-A.sin(Ue)*Ne*8/A.abs(Me)),Me<0&&(Ie=-Ie)),Ie}return function Me(Ie,Se){if(Se=Math.round(Se),!isFinite(Ie))return isNaN(Ie)?Ie:0;if(Se<0)return(Se%2?-1:1)*Me(Ie,-Se);if(Ie<0)return(Se%2?-1:1)*Me(-Ie,Se);if(Se===0)return ke(Ie);if(Se===1)return Ye(Ie);if(Ie===0)return 0;var Ne=0;if(Ie>Se)Ne=l(Ie,Se,ke(Ie),Ye(Ie),-1);else{for(var Ee=!1,Ue=0,Re=0,ze=1,Je=0,rt=2/Ie,at=2*A.floor((Se+A.floor(A.sqrt(40*Se)))/2);at>0;at--)Je=at*rt*ze-Ue,Ue=ze,ze=Je,A.abs(ze)>1e10&&(ze*=1e-10,Ue*=1e-10,Ne*=1e-10,Re*=1e-10),Ee&&(Re+=ze),Ee=!Ee,at==Se&&(Ne=Ue);Ne/=Re=2*Re-ze}return Ne}})(),oe=(h=.636619772,u=[-2957821389,7062834065,-5123598036e-1,1087988129e-2,-86327.92757,228.4622733].reverse(),g=[40076544269,7452499648e-1,7189466438e-3,47447.2647,226.1030244,1].reverse(),b=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),w=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934945152e-16].reverse(),C=[-4900604943e3,127527439e4,-51534381390,7349264551e-1,-4237922726e-3,8511.937935].reverse(),L=[249958057e5,424441966400,3733650367,2245904002e-2,102042.605,354.9632885,1].reverse(),I=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),M=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse(),a((function(te){var J=0,ee=0,xe=0,pe=te*te,ke=te-.785398164;return te<8?J=(ee=_(u,pe))/(xe=_(g,pe))+h*he(te,0)*A.log(te):(ee=_(b,pe=64/pe),xe=_(w,pe),J=A.sqrt(h/te)*(A.sin(ke)*ee+A.cos(ke)*xe*8/te)),J}),(function(te){var J=0,ee=0,xe=0,pe=te*te,ke=te-2.356194491;return te<8?J=(ee=te*_(C,pe))/(xe=_(L,pe))+h*(he(te,1)*A.log(te)-1/te):(ee=_(I,pe=64/pe),xe=_(M,pe),J=A.sqrt(h/te)*(A.sin(ke)*ee+A.cos(ke)*xe*8/te)),J}),0,1,-1)),be=(B=[1,3.5156229,3.0899424,1.2067492,.2659732,.0360768,.0045813].reverse(),Y=[.39894228,.01328592,.00225319,-.00157565,.00916281,-.02057706,.02635537,-.01647633,.00392377].reverse(),P=[.5,.87890594,.51498869,.15084934,.02658733,.00301532,32411e-8].reverse(),ie=[.39894228,-.03988024,-.00362018,.00163801,-.01031555,.02282967,-.02895312,.01787654,-.00420059].reverse(),function te(J,ee){if((ee=Math.round(ee))===0)return(function(Oe){return Oe<=3.75?_(B,Oe*Oe/14.0625):A.exp(A.abs(Oe))/A.sqrt(A.abs(Oe))*_(Y,3.75/A.abs(Oe))})(J);if(ee===1)return(function(Oe){return Oe<3.75?Oe*_(P,Oe*Oe/14.0625):(Oe<0?-1:1)*A.exp(A.abs(Oe))/A.sqrt(A.abs(Oe))*_(ie,3.75/A.abs(Oe))})(J);if(ee<0)return NaN;if(A.abs(J)===0)return 0;if(J==1/0)return 1/0;var xe,pe=0,ke=2/A.abs(J),Pe=0,V=1,je=0;for(xe=2*A.round((ee+A.round(A.sqrt(40*ee)))/2);xe>0;xe--)je=xe*ke*V+Pe,Pe=V,V=je,A.abs(V)>1e10&&(V*=1e-10,Pe*=1e-10,pe*=1e-10),xe==ee&&(pe=Pe);return pe*=te(J,0)/V,J<0&&ee%2?-pe:pe}),se=(function(){var te=[-.57721566,.4227842,.23069756,.0348859,.00262698,1075e-7,74e-7].reverse(),J=[1.25331414,-.07832358,.02189568,-.01062446,.00587872,-.0025154,53208e-8].reverse(),ee=[1,.15443144,-.67278579,-.18156897,-.01919402,-.00110404,-4686e-8].reverse(),xe=[1.25331414,.23498619,-.0365562,.01504268,-.00780353,.00325614,-68245e-8].reverse();return a((function(pe){return pe<=2?-A.log(pe/2)*be(pe,0)+_(te,pe*pe/4):A.exp(-pe)/A.sqrt(pe)*_(J,2/pe)}),(function(pe){return pe<=2?A.log(pe/2)*be(pe,1)+1/pe*_(ee,pe*pe/4):A.exp(-pe)/A.sqrt(pe)*_(xe,2/pe)}),0,2,1)})();m.besselj=he,m.bessely=oe,m.besseli=be,m.besselk=se},o(typeof DO_NOT_EXPORT_BESSEL>"u"?v:{})},162:function(T){var v;T.exports=(v=(function(o,m){var A=Array.prototype.concat,_=Array.prototype.slice,l=Object.prototype.toString;function a(M,B){var Y=M>B?M:B;return o.pow(10,17-~~(o.log(Y>0?Y:-Y)*o.LOG10E))}var h=Array.isArray||function(M){return l.call(M)==="[object Array]"};function u(M){return l.call(M)==="[object Function]"}function g(M){return typeof M=="number"&&M-M==0}function b(){return new b._init(arguments)}function w(){return 0}function C(){return 1}function L(M,B){return M===B?1:0}b.fn=b.prototype,b._init=function(M){if(h(M[0]))if(h(M[0][0])){u(M[1])&&(M[0]=b.map(M[0],M[1]));for(var B=0;B<M[0].length;B++)this[B]=M[0][B];this.length=M[0].length}else this[0]=u(M[1])?b.map(M[0],M[1]):M[0],this.length=1;else if(g(M[0]))this[0]=b.seq.apply(null,M),this.length=1;else{if(M[0]instanceof b)return b(M[0].toArray());this[0]=[],this.length=1}return this},b._init.prototype=b.prototype,b._init.constructor=b,b.utils={calcRdx:a,isArray:h,isFunction:u,isNumber:g,toVector:function(M){return A.apply([],M)}},b._random_fn=o.random,b.setRandom=function(M){if(typeof M!="function")throw new TypeError("fn is not a function");b._random_fn=M},b.extend=function(M){var B,Y;if(arguments.length===1){for(Y in M)b[Y]=M[Y];return this}for(B=1;B<arguments.length;B++)for(Y in arguments[B])M[Y]=arguments[B][Y];return M},b.rows=function(M){return M.length||1},b.cols=function(M){return M[0].length||1},b.dimensions=function(M){return{rows:b.rows(M),cols:b.cols(M)}},b.row=function(M,B){return h(B)?B.map((function(Y){return b.row(M,Y)})):M[B]},b.rowa=function(M,B){return b.row(M,B)},b.col=function(M,B){if(h(B)){var Y=b.arange(M.length).map((function(){return new Array(B.length)}));return B.forEach((function(he,oe){b.arange(M.length).forEach((function(be){Y[be][oe]=M[be][he]}))})),Y}for(var P=new Array(M.length),ie=0;ie<M.length;ie++)P[ie]=[M[ie][B]];return P},b.cola=function(M,B){return b.col(M,B).map((function(Y){return Y[0]}))},b.diag=function(M){for(var B=b.rows(M),Y=new Array(B),P=0;P<B;P++)Y[P]=[M[P][P]];return Y},b.antidiag=function(M){for(var B=b.rows(M)-1,Y=new Array(B),P=0;B>=0;B--,P++)Y[P]=[M[P][B]];return Y},b.transpose=function(M){var B,Y,P,ie,he,oe=[];for(h(M[0])||(M=[M]),Y=M.length,P=M[0].length,he=0;he<P;he++){for(B=new Array(Y),ie=0;ie<Y;ie++)B[ie]=M[ie][he];oe.push(B)}return oe.length===1?oe[0]:oe},b.map=function(M,B,Y){var P,ie,he,oe,be;for(h(M[0])||(M=[M]),ie=M.length,he=M[0].length,oe=Y?M:new Array(ie),P=0;P<ie;P++)for(oe[P]||(oe[P]=new Array(he)),be=0;be<he;be++)oe[P][be]=B(M[P][be],P,be);return oe.length===1?oe[0]:oe},b.cumreduce=function(M,B,Y){var P,ie,he,oe,be;for(h(M[0])||(M=[M]),ie=M.length,he=M[0].length,oe=Y?M:new Array(ie),P=0;P<ie;P++)for(oe[P]||(oe[P]=new Array(he)),he>0&&(oe[P][0]=M[P][0]),be=1;be<he;be++)oe[P][be]=B(oe[P][be-1],M[P][be]);return oe.length===1?oe[0]:oe},b.alter=function(M,B){return b.map(M,B,!0)},b.create=function(M,B,Y){var P,ie,he=new Array(M);for(u(B)&&(Y=B,B=M),P=0;P<M;P++)for(he[P]=new Array(B),ie=0;ie<B;ie++)he[P][ie]=Y(P,ie);return he},b.zeros=function(M,B){return g(B)||(B=M),b.create(M,B,w)},b.ones=function(M,B){return g(B)||(B=M),b.create(M,B,C)},b.rand=function(M,B){return g(B)||(B=M),b.create(M,B,b._random_fn)},b.identity=function(M,B){return g(B)||(B=M),b.create(M,B,L)},b.symmetric=function(M){var B,Y,P=M.length;if(M.length!==M[0].length)return!1;for(B=0;B<P;B++)for(Y=0;Y<P;Y++)if(M[Y][B]!==M[B][Y])return!1;return!0},b.clear=function(M){return b.alter(M,w)},b.seq=function(M,B,Y,P){u(P)||(P=!1);var ie,he=[],oe=a(M,B),be=(B*oe-M*oe)/((Y-1)*oe),se=M;for(ie=0;se<=B&&ie<Y;se=(M*oe+be*oe*++ie)/oe)he.push(P?P(se,ie):se);return he},b.arange=function(M,B,Y){var P,ie=[];if(Y=Y||1,B===m&&(B=M,M=0),M===B||Y===0)return[];if(M<B&&Y<0)return[];if(M>B&&Y>0)return[];if(Y>0)for(P=M;P<B;P+=Y)ie.push(P);else for(P=M;P>B;P+=Y)ie.push(P);return ie},b.slice=(function(){function M(B,Y,P,ie){var he,oe=[],be=B.length;if(Y===m&&P===m&&ie===m)return b.copy(B);if(ie=ie||1,(Y=(Y=Y||0)>=0?Y:be+Y)===(P=(P=P||B.length)>=0?P:be+P)||ie===0)return[];if(Y<P&&ie<0)return[];if(Y>P&&ie>0)return[];if(ie>0)for(he=Y;he<P;he+=ie)oe.push(B[he]);else for(he=Y;he>P;he+=ie)oe.push(B[he]);return oe}return function(B,Y){var P,ie;return g((Y=Y||{}).row)?g(Y.col)?B[Y.row][Y.col]:M(b.rowa(B,Y.row),(P=Y.col||{}).start,P.end,P.step):g(Y.col)?M(b.cola(B,Y.col),(ie=Y.row||{}).start,ie.end,ie.step):(ie=Y.row||{},P=Y.col||{},M(B,ie.start,ie.end,ie.step).map((function(he){return M(he,P.start,P.end,P.step)})))}})(),b.sliceAssign=function(M,B,Y){var P,ie;if(g(B.row)){if(g(B.col))return M[B.row][B.col]=Y;B.col=B.col||{},B.col.start=B.col.start||0,B.col.end=B.col.end||M[0].length,B.col.step=B.col.step||1,P=b.arange(B.col.start,o.min(M.length,B.col.end),B.col.step);var he=B.row;return P.forEach((function(be,se){M[he][be]=Y[se]})),M}if(g(B.col)){B.row=B.row||{},B.row.start=B.row.start||0,B.row.end=B.row.end||M.length,B.row.step=B.row.step||1,ie=b.arange(B.row.start,o.min(M[0].length,B.row.end),B.row.step);var oe=B.col;return ie.forEach((function(be,se){M[be][oe]=Y[se]})),M}return Y[0].length===m&&(Y=[Y]),B.row.start=B.row.start||0,B.row.end=B.row.end||M.length,B.row.step=B.row.step||1,B.col.start=B.col.start||0,B.col.end=B.col.end||M[0].length,B.col.step=B.col.step||1,ie=b.arange(B.row.start,o.min(M.length,B.row.end),B.row.step),P=b.arange(B.col.start,o.min(M[0].length,B.col.end),B.col.step),ie.forEach((function(be,se){P.forEach((function(te,J){M[be][te]=Y[se][J]}))})),M},b.diagonal=function(M){var B=b.zeros(M.length,M.length);return M.forEach((function(Y,P){B[P][P]=Y})),B},b.copy=function(M){return M.map((function(B){return g(B)?B:B.map((function(Y){return Y}))}))};var I=b.prototype;return I.length=0,I.push=Array.prototype.push,I.sort=Array.prototype.sort,I.splice=Array.prototype.splice,I.slice=Array.prototype.slice,I.toArray=function(){return this.length>1?_.call(this):_.call(this)[0]},I.map=function(M,B){return b(b.map(this,M,B))},I.cumreduce=function(M,B){return b(b.cumreduce(this,M,B))},I.alter=function(M){return b.alter(this,M),this},(function(M){for(var B=0;B<M.length;B++)(function(Y){I[Y]=function(P){var ie,he=this;return P?(setTimeout((function(){P.call(he,I[Y].call(he))})),this):(ie=b[Y](this),h(ie)?b(ie):ie)}})(M[B])})("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")),(function(M){for(var B=0;B<M.length;B++)(function(Y){I[Y]=function(P,ie){var he=this;return ie?(setTimeout((function(){ie.call(he,I[Y].call(he,P))})),this):b(b[Y](this,P))}})(M[B])})("row col".split(" ")),(function(M){for(var B=0;B<M.length;B++)(function(Y){I[Y]=function(){return b(b[Y].apply(null,arguments))}})(M[B])})("create zeros ones rand identity".split(" ")),b})(Math),(function(o,m){var A=o.utils.isFunction;function _(h,u){return h-u}function l(h,u,g){return m.max(u,m.min(h,g))}o.sum=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g];return u},o.sumsqrd=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g]*h[g];return u},o.sumsqerr=function(h){for(var u,g=o.mean(h),b=0,w=h.length;--w>=0;)b+=(u=h[w]-g)*u;return b},o.sumrow=function(h){for(var u=0,g=h.length;--g>=0;)u+=h[g];return u},o.product=function(h){for(var u=1,g=h.length;--g>=0;)u*=h[g];return u},o.min=function(h){for(var u=h[0],g=0;++g<h.length;)h[g]<u&&(u=h[g]);return u},o.max=function(h){for(var u=h[0],g=0;++g<h.length;)h[g]>u&&(u=h[g]);return u},o.unique=function(h){for(var u={},g=[],b=0;b<h.length;b++)u[h[b]]||(u[h[b]]=!0,g.push(h[b]));return g},o.mean=function(h){return o.sum(h)/h.length},o.meansqerr=function(h){return o.sumsqerr(h)/h.length},o.geomean=function(h){var u=h.map(m.log),g=o.mean(u);return m.exp(g)},o.median=function(h){var u=h.length,g=h.slice().sort(_);return 1&u?g[u/2|0]:(g[u/2-1]+g[u/2])/2},o.cumsum=function(h){return o.cumreduce(h,(function(u,g){return u+g}))},o.cumprod=function(h){return o.cumreduce(h,(function(u,g){return u*g}))},o.diff=function(h){var u,g=[],b=h.length;for(u=1;u<b;u++)g.push(h[u]-h[u-1]);return g},o.rank=function(h){var u,g=[],b={};for(u=0;u<h.length;u++)b[I=h[u]]?b[I]++:(b[I]=1,g.push(I));var w=g.sort(_),C={},L=1;for(u=0;u<w.length;u++){var I,M=b[I=w[u]],B=(L+(L+M-1))/2;C[I]=B,L+=M}return h.map((function(Y){return C[Y]}))},o.mode=function(h){var u,g=h.length,b=h.slice().sort(_),w=1,C=0,L=0,I=[];for(u=0;u<g;u++)b[u]===b[u+1]?w++:(w>C?(I=[b[u]],C=w,L=0):w===C&&(I.push(b[u]),L++),w=1);return L===0?I[0]:I},o.range=function(h){return o.max(h)-o.min(h)},o.variance=function(h,u){return o.sumsqerr(h)/(h.length-(u?1:0))},o.pooledvariance=function(h){return h.reduce((function(u,g){return u+o.sumsqerr(g)}),0)/(h.reduce((function(u,g){return u+g.length}),0)-h.length)},o.deviation=function(h){for(var u=o.mean(h),g=h.length,b=new Array(g),w=0;w<g;w++)b[w]=h[w]-u;return b},o.stdev=function(h,u){return m.sqrt(o.variance(h,u))},o.pooledstdev=function(h){return m.sqrt(o.pooledvariance(h))},o.meandev=function(h){for(var u=o.mean(h),g=[],b=h.length-1;b>=0;b--)g.push(m.abs(h[b]-u));return o.mean(g)},o.meddev=function(h){for(var u=o.median(h),g=[],b=h.length-1;b>=0;b--)g.push(m.abs(h[b]-u));return o.median(g)},o.coeffvar=function(h){return o.stdev(h)/o.mean(h)},o.quartiles=function(h){var u=h.length,g=h.slice().sort(_);return[g[m.round(u/4)-1],g[m.round(u/2)-1],g[m.round(3*u/4)-1]]},o.quantiles=function(h,u,g,b){var w,C,L,I,M,B=h.slice().sort(_),Y=[u.length],P=h.length;for(g===void 0&&(g=.375),b===void 0&&(b=.375),w=0;w<u.length;w++)L=P*(C=u[w])+(g+C*(1-g-b)),I=m.floor(l(L,1,P-1)),M=l(L-I,0,1),Y[w]=(1-M)*B[I-1]+M*B[I];return Y},o.percentile=function(h,u,g){var b=h.slice().sort(_),w=u*(b.length+(g?1:-1))+(g?0:1),C=parseInt(w),L=w-C;return C+1<b.length?b[C-1]+L*(b[C]-b[C-1]):b[C-1]},o.percentileOfScore=function(h,u,g){var b,w,C=0,L=h.length,I=!1;for(g==="strict"&&(I=!0),w=0;w<L;w++)b=h[w],(I&&b<u||!I&&b<=u)&&C++;return C/L},o.histogram=function(h,u){u=u||4;var g,b=o.min(h),w=(o.max(h)-b)/u,C=h.length,L=[];for(g=0;g<u;g++)L[g]=0;for(g=0;g<C;g++)L[m.min(m.floor((h[g]-b)/w),u-1)]+=1;return L},o.covariance=function(h,u){var g,b=o.mean(h),w=o.mean(u),C=h.length,L=new Array(C);for(g=0;g<C;g++)L[g]=(h[g]-b)*(u[g]-w);return o.sum(L)/(C-1)},o.corrcoeff=function(h,u){return o.covariance(h,u)/o.stdev(h,1)/o.stdev(u,1)},o.spearmancoeff=function(h,u){return h=o.rank(h),u=o.rank(u),o.corrcoeff(h,u)},o.stanMoment=function(h,u){for(var g=o.mean(h),b=o.stdev(h),w=h.length,C=0,L=0;L<w;L++)C+=m.pow((h[L]-g)/b,u);return C/h.length},o.skewness=function(h){return o.stanMoment(h,3)},o.kurtosis=function(h){return o.stanMoment(h,4)-3};var a=o.prototype;(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(b,w){var C=[],L=0,I=this;if(A(b)&&(w=b,b=!1),w)return setTimeout((function(){w.call(I,a[g].call(I,b))})),this;if(this.length>1){for(I=b===!0?this:this.transpose();L<I.length;L++)C[L]=o[g](I[L]);return C}return o[g](this[0],b)}})(h[u])})("cumsum cumprod".split(" ")),(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(b,w){var C=[],L=0,I=this;if(A(b)&&(w=b,b=!1),w)return setTimeout((function(){w.call(I,a[g].call(I,b))})),this;if(this.length>1){for(g!=="sumrow"&&(I=b===!0?this:this.transpose());L<I.length;L++)C[L]=o[g](I[L]);return b===!0?o[g](o.utils.toVector(C)):C}return o[g](this[0],b)}})(h[u])})("sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(" ")),(function(h){for(var u=0;u<h.length;u++)(function(g){a[g]=function(){var b,w=[],C=0,L=this,I=Array.prototype.slice.call(arguments);if(A(I[I.length-1])){b=I[I.length-1];var M=I.slice(0,I.length-1);return setTimeout((function(){b.call(L,a[g].apply(L,M))})),this}b=void 0;var B=function(Y){return o[g].apply(L,[Y].concat(I))};if(this.length>1){for(L=L.transpose();C<L.length;C++)w[C]=B(L[C]);return w}return B(this[0])}})(h[u])})("quantiles percentileOfScore".split(" "))})(v,Math),(function(o,m){o.gammaln=function(A){var _,l,a,h=0,u=[76.18009172947146,-86.50532032941678,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18],g=1.000000000190015;for(a=(l=_=A)+5.5,a-=(_+.5)*m.log(a);h<6;h++)g+=u[h]/++l;return m.log(2.5066282746310007*g/_)-a},o.loggam=function(A){var _,l,a,h,u,g,b,w=[.08333333333333333,-.002777777777777778,.0007936507936507937,-.0005952380952380952,.0008417508417508418,-.001917526917526918,.00641025641025641,-.02955065359477124,.1796443723688307,-1.3924322169059];if(_=A,b=0,A==1||A==2)return 0;for(A<=7&&(_=A+(b=m.floor(7-A))),l=1/(_*_),a=2*m.PI,u=w[9],g=8;g>=0;g--)u*=l,u+=w[g];if(h=u/_+.5*m.log(a)+(_-.5)*m.log(_)-_,A<=7)for(g=1;g<=b;g++)h-=m.log(_-1),_-=1;return h},o.gammafn=function(A){var _,l,a,h,u=[-1.716185138865495,24.76565080557592,-379.80425647094563,629.3311553128184,866.9662027904133,-31451.272968848367,-36144.413418691176,66456.14382024054],g=[-30.8402300119739,315.35062697960416,-1015.1563674902192,-3107.771671572311,22538.11842098015,4755.846277527881,-134659.9598649693,-115132.2596755535],b=!1,w=0,C=0,L=0,I=A;if(A>171.6243769536076)return 1/0;if(I<=0){if(!(h=I%1+36e-17))return 1/0;b=(1&I?-1:1)*m.PI/m.sin(m.PI*h),I=1-I}for(a=I,l=I<1?I++:(I-=w=(0|I)-1)-1,_=0;_<8;++_)L=(L+u[_])*l,C=C*l+g[_];if(h=L/C+1,a<I)h/=a;else if(a>I)for(_=0;_<w;++_)h*=I,I++;return b&&(h=b/h),h},o.gammap=function(A,_){return o.lowRegGamma(A,_)*o.gammafn(A)},o.lowRegGamma=function(A,_){var l,a=o.gammaln(A),h=A,u=1/A,g=u,b=_+1-A,w=1/1e-30,C=1/b,L=C,I=1,M=-~(8.5*m.log(A>=1?A:1/A)+.4*A+17);if(_<0||A<=0)return NaN;if(_<A+1){for(;I<=M;I++)u+=g*=_/++h;return u*m.exp(-_+A*m.log(_)-a)}for(;I<=M;I++)L*=(C=1/(C=(l=-I*(I-A))*C+(b+=2)))*(w=b+l/w);return 1-L*m.exp(-_+A*m.log(_)-a)},o.factorialln=function(A){return A<0?NaN:o.gammaln(A+1)},o.factorial=function(A){return A<0?NaN:o.gammafn(A+1)},o.combination=function(A,_){return A>170||_>170?m.exp(o.combinationln(A,_)):o.factorial(A)/o.factorial(_)/o.factorial(A-_)},o.combinationln=function(A,_){return o.factorialln(A)-o.factorialln(_)-o.factorialln(A-_)},o.permutation=function(A,_){return o.factorial(A)/o.factorial(A-_)},o.betafn=function(A,_){if(!(A<=0||_<=0))return A+_>170?m.exp(o.betaln(A,_)):o.gammafn(A)*o.gammafn(_)/o.gammafn(A+_)},o.betaln=function(A,_){return o.gammaln(A)+o.gammaln(_)-o.gammaln(A+_)},o.betacf=function(A,_,l){var a,h,u,g,b=1e-30,w=1,C=_+l,L=_+1,I=_-1,M=1,B=1-C*A/L;for(m.abs(B)<b&&(B=b),g=B=1/B;w<=100&&(B=1+(h=w*(l-w)*A/((I+(a=2*w))*(_+a)))*B,m.abs(B)<b&&(B=b),M=1+h/M,m.abs(M)<b&&(M=b),g*=(B=1/B)*M,B=1+(h=-(_+w)*(C+w)*A/((_+a)*(L+a)))*B,m.abs(B)<b&&(B=b),M=1+h/M,m.abs(M)<b&&(M=b),g*=u=(B=1/B)*M,!(m.abs(u-1)<3e-7));w++);return g},o.gammapinv=function(A,_){var l,a,h,u,g,b,w=0,C=_-1,L=o.gammaln(_);if(A>=1)return m.max(100,_+100*m.sqrt(_));if(A<=0)return 0;for(_>1?(g=m.log(C),b=m.exp(C*(g-1)-L),u=A<.5?A:1-A,l=(2.30753+.27061*(a=m.sqrt(-2*m.log(u))))/(1+a*(.99229+.04481*a))-a,A<.5&&(l=-l),l=m.max(.001,_*m.pow(1-1/(9*_)-l/(3*m.sqrt(_)),3))):l=A<(a=1-_*(.253+.12*_))?m.pow(A/a,1/_):1-m.log(1-(A-a)/(1-a));w<12;w++){if(l<=0)return 0;if((l-=a=(h=(o.lowRegGamma(_,l)-A)/(a=_>1?b*m.exp(-(l-C)+C*(m.log(l)-g)):m.exp(-l+C*m.log(l)-L)))/(1-.5*m.min(1,h*((_-1)/l-1))))<=0&&(l=.5*(l+a)),m.abs(a)<1e-8*l)break}return l},o.erf=function(A){var _,l,a,h,u=[-1.3026537197817094,.6419697923564902,.019476473204185836,-.00956151478680863,-.000946595344482036,.000366839497852761,42523324806907e-18,-20278578112534e-18,-1624290004647e-18,130365583558e-17,15626441722e-18,-85238095915e-18,6529054439e-18,5059343495e-18,-991364156e-18,-227365122e-18,96467911e-18,2394038e-18,-6886027e-18,894487e-18,313092e-18,-112708e-18,381e-18,7106e-18,-1523e-18,-94e-18,121e-18,-28e-18],g=u.length-1,b=!1,w=0,C=0;for(A<0&&(A=-A,b=!0),l=4*(_=2/(2+A))-2;g>0;g--)a=w,w=l*w-C+u[g],C=a;return h=_*m.exp(-A*A+.5*(u[0]+l*w)-C),b?h-1:1-h},o.erfc=function(A){return 1-o.erf(A)},o.erfcinv=function(A){var _,l,a,h,u=0;if(A>=2)return-100;if(A<=0)return 100;for(h=A<1?A:2-A,_=-.70711*((2.30753+.27061*(a=m.sqrt(-2*m.log(h/2))))/(1+a*(.99229+.04481*a))-a);u<2;u++)_+=(l=o.erfc(_)-h)/(1.1283791670955126*m.exp(-_*_)-_*l);return A<1?_:-_},o.ibetainv=function(A,_,l){var a,h,u,g,b,w,C,L,I,M,B=_-1,Y=l-1,P=0;if(A<=0)return 0;if(A>=1)return 1;for(_>=1&&l>=1?(u=A<.5?A:1-A,w=(2.30753+.27061*(g=m.sqrt(-2*m.log(u))))/(1+g*(.99229+.04481*g))-g,A<.5&&(w=-w),C=(w*w-3)/6,L=2/(1/(2*_-1)+1/(2*l-1)),I=w*m.sqrt(C+L)/L-(1/(2*l-1)-1/(2*_-1))*(C+.8333333333333334-2/(3*L)),w=_/(_+l*m.exp(2*I))):(a=m.log(_/(_+l)),h=m.log(l/(_+l)),w=A<(g=m.exp(_*a)/_)/(I=g+(b=m.exp(l*h)/l))?m.pow(_*I*A,1/_):1-m.pow(l*I*(1-A),1/l)),M=-o.gammaln(_)-o.gammaln(l)+o.gammaln(_+l);P<10;P++){if(w===0||w===1)return w;if((w-=g=(b=(o.ibeta(w,_,l)-A)/(g=m.exp(B*m.log(w)+Y*m.log(1-w)+M)))/(1-.5*m.min(1,b*(B/w-Y/(1-w)))))<=0&&(w=.5*(w+g)),w>=1&&(w=.5*(w+g+1)),m.abs(g)<1e-8*w&&P>0)break}return w},o.ibeta=function(A,_,l){var a=A===0||A===1?0:m.exp(o.gammaln(_+l)-o.gammaln(_)-o.gammaln(l)+_*m.log(A)+l*m.log(1-A));return!(A<0||A>1)&&(A<(_+1)/(_+l+2)?a*o.betacf(A,_,l)/_:1-a*o.betacf(1-A,l,_)/l)},o.randn=function(A,_){var l,a,h,u,g;if(_||(_=A),A)return o.create(A,_,(function(){return o.randn()}));do l=o._random_fn(),a=1.7156*(o._random_fn()-.5),g=(h=l-.449871)*h+(u=m.abs(a)+.386595)*(.196*u-.25472*h);while(g>.27597&&(g>.27846||a*a>-4*m.log(l)*l*l));return a/l},o.randg=function(A,_,l){var a,h,u,g,b,w,C=A;if(l||(l=_),A||(A=1),_)return(w=o.zeros(_,l)).alter((function(){return o.randg(A)})),w;A<1&&(A+=1),a=A-.3333333333333333,h=1/m.sqrt(9*a);do{do g=1+h*(b=o.randn());while(g<=0);g*=g*g,u=o._random_fn()}while(u>1-.331*m.pow(b,4)&&m.log(u)>.5*b*b+a*(1-g+m.log(g)));if(A==C)return a*g;do u=o._random_fn();while(u===0);return m.pow(u,1/C)*a*g},(function(A){for(var _=0;_<A.length;_++)(function(l){o.fn[l]=function(){return o(o.map(this,(function(a){return o[l](a)})))}})(A[_])})("gammaln gammafn factorial factorialln".split(" ")),(function(A){for(var _=0;_<A.length;_++)(function(l){o.fn[l]=function(){return o(o[l].apply(null,arguments))}})(A[_])})("randn".split(" "))})(v,Math),(function(o,m){function A(l,a,h,u){for(var g,b=0,w=1,C=1,L=1,I=0,M=0;m.abs((C-M)/C)>u;)M=C,w=L+(g=-(a+I)*(a+h+I)*l/(a+2*I)/(a+2*I+1))*w,C=(b=C+g*b)+(g=(I+=1)*(h-I)*l/(a+2*I-1)/(a+2*I))*C,b/=L=w+g*L,w/=L,C/=L,L=1;return C/a}function _(l,a,h){var u=[.9815606342467192,.9041172563704749,.7699026741943047,.5873179542866175,.3678314989981802,.1252334085114689],g=[.04717533638651183,.10693932599531843,.16007832854334622,.20316742672306592,.2334925365383548,.24914704581340277],b=.5*l;if(b>=8)return 1;var w,C=2*o.normal.cdf(b,0,1,1,0)-1;C=C>=m.exp(-50/h)?m.pow(C,h):0;for(var L=b,I=(8-b)/(w=l>3?2:3),M=L+I,B=0,Y=h-1,P=1;P<=w;P++){for(var ie=0,he=.5*(M+L),oe=.5*(M-L),be=1;be<=12;be++){var se,te=he+oe*(6<be?u[(se=12-be+1)-1]:-u[(se=be)-1]),J=te*te;if(J>60)break;var ee=2*o.normal.cdf(te,0,1,1,0)*.5-2*o.normal.cdf(te,l,1,1,0)*.5;ee>=m.exp(-30/Y)&&(ie+=ee=g[se-1]*m.exp(-.5*J)*m.pow(ee,Y))}B+=ie*=2*oe*h/m.sqrt(2*m.PI),L=M,M+=I}return(C+=B)<=m.exp(-30/a)?0:(C=m.pow(C,a))>=1?1:C}(function(l){for(var a=0;a<l.length;a++)(function(h){o[h]=function u(g,b,w){return this instanceof u?(this._a=g,this._b=b,this._c=w,this):new u(g,b,w)},o.fn[h]=function(u,g,b){var w=o[h](u,g,b);return w.data=this,w},o[h].prototype.sample=function(u){var g=this._a,b=this._b,w=this._c;return u?o.alter(u,(function(){return o[h].sample(g,b,w)})):o[h].sample(g,b,w)},(function(u){for(var g=0;g<u.length;g++)(function(b){o[h].prototype[b]=function(w){var C=this._a,L=this._b,I=this._c;return w||w===0||(w=this.data),typeof w!="number"?o.fn.map.call(w,(function(M){return o[h][b](M,C,L,I)})):o[h][b](w,C,L,I)}})(u[g])})("pdf cdf inv".split(" ")),(function(u){for(var g=0;g<u.length;g++)(function(b){o[h].prototype[b]=function(){return o[h][b](this._a,this._b,this._c)}})(u[g])})("mean median mode variance".split(" "))})(l[a])})("beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(" ")),o.extend(o.beta,{pdf:function(l,a,h){return l>1||l<0?0:a==1&&h==1?1:a<512&&h<512?m.pow(l,a-1)*m.pow(1-l,h-1)/o.betafn(a,h):m.exp((a-1)*m.log(l)+(h-1)*m.log(1-l)-o.betaln(a,h))},cdf:function(l,a,h){return l>1||l<0?1*(l>1):o.ibeta(l,a,h)},inv:function(l,a,h){return o.ibetainv(l,a,h)},mean:function(l,a){return l/(l+a)},median:function(l,a){return o.ibetainv(.5,l,a)},mode:function(l,a){return(l-1)/(l+a-2)},sample:function(l,a){var h=o.randg(l);return h/(h+o.randg(a))},variance:function(l,a){return l*a/(m.pow(l+a,2)*(l+a+1))}}),o.extend(o.centralF,{pdf:function(l,a,h){var u;return l<0?0:a<=2?l===0&&a<2?1/0:l===0&&a===2?1:1/o.betafn(a/2,h/2)*m.pow(a/h,a/2)*m.pow(l,a/2-1)*m.pow(1+a/h*l,-(a+h)/2):(u=a*l/(h+l*a),a*(h/(h+l*a))/2*o.binomial.pdf((a-2)/2,(a+h-2)/2,u))},cdf:function(l,a,h){return l<0?0:o.ibeta(a*l/(a*l+h),a/2,h/2)},inv:function(l,a,h){return h/(a*(1/o.ibetainv(l,a/2,h/2)-1))},mean:function(l,a){return a>2?a/(a-2):void 0},mode:function(l,a){return l>2?a*(l-2)/(l*(a+2)):void 0},sample:function(l,a){return 2*o.randg(l/2)/l/(2*o.randg(a/2)/a)},variance:function(l,a){if(!(a<=4))return 2*a*a*(l+a-2)/(l*(a-2)*(a-2)*(a-4))}}),o.extend(o.cauchy,{pdf:function(l,a,h){return h<0?0:h/(m.pow(l-a,2)+m.pow(h,2))/m.PI},cdf:function(l,a,h){return m.atan((l-a)/h)/m.PI+.5},inv:function(l,a,h){return a+h*m.tan(m.PI*(l-.5))},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*m.sqrt(1/(2*o.randg(.5)))*a+l}}),o.extend(o.chisquare,{pdf:function(l,a){return l<0?0:l===0&&a===2?.5:m.exp((a/2-1)*m.log(l)-l/2-a/2*m.log(2)-o.gammaln(a/2))},cdf:function(l,a){return l<0?0:o.lowRegGamma(a/2,l/2)},inv:function(l,a){return 2*o.gammapinv(l,.5*a)},mean:function(l){return l},median:function(l){return l*m.pow(1-2/(9*l),3)},mode:function(l){return l-2>0?l-2:0},sample:function(l){return 2*o.randg(l/2)},variance:function(l){return 2*l}}),o.extend(o.exponential,{pdf:function(l,a){return l<0?0:a*m.exp(-a*l)},cdf:function(l,a){return l<0?0:1-m.exp(-a*l)},inv:function(l,a){return-m.log(1-l)/a},mean:function(l){return 1/l},median:function(l){return 1/l*m.log(2)},mode:function(){return 0},sample:function(l){return-1/l*m.log(o._random_fn())},variance:function(l){return m.pow(l,-2)}}),o.extend(o.gamma,{pdf:function(l,a,h){return l<0?0:l===0&&a===1?1/h:m.exp((a-1)*m.log(l)-l/h-o.gammaln(a)-a*m.log(h))},cdf:function(l,a,h){return l<0?0:o.lowRegGamma(a,l/h)},inv:function(l,a,h){return o.gammapinv(l,a)*h},mean:function(l,a){return l*a},mode:function(l,a){if(l>1)return(l-1)*a},sample:function(l,a){return o.randg(l)*a},variance:function(l,a){return l*a*a}}),o.extend(o.invgamma,{pdf:function(l,a,h){return l<=0?0:m.exp(-(a+1)*m.log(l)-h/l-o.gammaln(a)+a*m.log(h))},cdf:function(l,a,h){return l<=0?0:1-o.lowRegGamma(a,h/l)},inv:function(l,a,h){return h/o.gammapinv(1-l,a)},mean:function(l,a){return l>1?a/(l-1):void 0},mode:function(l,a){return a/(l+1)},sample:function(l,a){return a/o.randg(l)},variance:function(l,a){if(!(l<=2))return a*a/((l-1)*(l-1)*(l-2))}}),o.extend(o.kumaraswamy,{pdf:function(l,a,h){return l===0&&a===1?h:l===1&&h===1?a:m.exp(m.log(a)+m.log(h)+(a-1)*m.log(l)+(h-1)*m.log(1-m.pow(l,a)))},cdf:function(l,a,h){return l<0?0:l>1?1:1-m.pow(1-m.pow(l,a),h)},inv:function(l,a,h){return m.pow(1-m.pow(1-l,1/h),1/a)},mean:function(l,a){return a*o.gammafn(1+1/l)*o.gammafn(a)/o.gammafn(1+1/l+a)},median:function(l,a){return m.pow(1-m.pow(2,-1/a),1/l)},mode:function(l,a){if(l>=1&&a>=1&&l!==1&&a!==1)return m.pow((l-1)/(l*a-1),1/l)},variance:function(){throw new Error("variance not yet implemented")}}),o.extend(o.lognormal,{pdf:function(l,a,h){return l<=0?0:m.exp(-m.log(l)-.5*m.log(2*m.PI)-m.log(h)-m.pow(m.log(l)-a,2)/(2*h*h))},cdf:function(l,a,h){return l<0?0:.5+.5*o.erf((m.log(l)-a)/m.sqrt(2*h*h))},inv:function(l,a,h){return m.exp(-1.4142135623730951*h*o.erfcinv(2*l)+a)},mean:function(l,a){return m.exp(l+a*a/2)},median:function(l){return m.exp(l)},mode:function(l,a){return m.exp(l-a*a)},sample:function(l,a){return m.exp(o.randn()*a+l)},variance:function(l,a){return(m.exp(a*a)-1)*m.exp(2*l+a*a)}}),o.extend(o.noncentralt,{pdf:function(l,a,h){return m.abs(h)<1e-14?o.studentt.pdf(l,a):m.abs(l)<1e-14?m.exp(o.gammaln((a+1)/2)-h*h/2-.5*m.log(m.PI*a)-o.gammaln(a/2)):a/l*(o.noncentralt.cdf(l*m.sqrt(1+2/a),a+2,h)-o.noncentralt.cdf(l,a,h))},cdf:function(l,a,h){var u=1e-14;if(m.abs(h)<u)return o.studentt.cdf(l,a);var g=!1;l<0&&(g=!0,h=-h);for(var b=o.normal.cdf(-h,0,1),w=u+1,C=w,L=l*l/(l*l+a),I=0,M=m.exp(-h*h/2),B=m.exp(-h*h/2-.5*m.log(2)-o.gammaln(1.5))*h;I<200||C>u||w>u;)C=w,I>0&&(M*=h*h/(2*I),B*=h*h/(2*(I+.5))),b+=.5*(w=M*o.beta.cdf(L,I+.5,a/2)+B*o.beta.cdf(L,I+1,a/2)),I++;return g?1-b:b}}),o.extend(o.normal,{pdf:function(l,a,h){return m.exp(-.5*m.log(2*m.PI)-m.log(h)-m.pow(l-a,2)/(2*h*h))},cdf:function(l,a,h){return .5*(1+o.erf((l-a)/m.sqrt(2*h*h)))},inv:function(l,a,h){return-1.4142135623730951*h*o.erfcinv(2*l)+a},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},sample:function(l,a){return o.randn()*a+l},variance:function(l,a){return a*a}}),o.extend(o.pareto,{pdf:function(l,a,h){return l<a?0:h*m.pow(a,h)/m.pow(l,h+1)},cdf:function(l,a,h){return l<a?0:1-m.pow(a/l,h)},inv:function(l,a,h){return a/m.pow(1-l,1/h)},mean:function(l,a){if(!(a<=1))return a*m.pow(l,a)/(a-1)},median:function(l,a){return l*(a*m.SQRT2)},mode:function(l){return l},variance:function(l,a){if(!(a<=2))return l*l*a/(m.pow(a-1,2)*(a-2))}}),o.extend(o.studentt,{pdf:function(l,a){return a=a>1e100?1e100:a,1/(m.sqrt(a)*o.betafn(.5,a/2))*m.pow(1+l*l/a,-(a+1)/2)},cdf:function(l,a){var h=a/2;return o.ibeta((l+m.sqrt(l*l+a))/(2*m.sqrt(l*l+a)),h,h)},inv:function(l,a){var h=o.ibetainv(2*m.min(l,1-l),.5*a,.5);return h=m.sqrt(a*(1-h)/h),l>.5?h:-h},mean:function(l){return l>1?0:void 0},median:function(){return 0},mode:function(){return 0},sample:function(l){return o.randn()*m.sqrt(l/(2*o.randg(l/2)))},variance:function(l){return l>2?l/(l-2):l>1?1/0:void 0}}),o.extend(o.weibull,{pdf:function(l,a,h){return l<0||a<0||h<0?0:h/a*m.pow(l/a,h-1)*m.exp(-m.pow(l/a,h))},cdf:function(l,a,h){return l<0?0:1-m.exp(-m.pow(l/a,h))},inv:function(l,a,h){return a*m.pow(-m.log(1-l),1/h)},mean:function(l,a){return l*o.gammafn(1+1/a)},median:function(l,a){return l*m.pow(m.log(2),1/a)},mode:function(l,a){return a<=1?0:l*m.pow((a-1)/a,1/a)},sample:function(l,a){return l*m.pow(-m.log(o._random_fn()),1/a)},variance:function(l,a){return l*l*o.gammafn(1+2/a)-m.pow(o.weibull.mean(l,a),2)}}),o.extend(o.uniform,{pdf:function(l,a,h){return l<a||l>h?0:1/(h-a)},cdf:function(l,a,h){return l<a?0:l<h?(l-a)/(h-a):1},inv:function(l,a,h){return a+l*(h-a)},mean:function(l,a){return .5*(l+a)},median:function(l,a){return o.mean(l,a)},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return l/2+a/2+(a/2-l/2)*(2*o._random_fn()-1)},variance:function(l,a){return m.pow(a-l,2)/12}}),o.extend(o.binomial,{pdf:function(l,a,h){return h===0||h===1?a*h===l?1:0:o.combination(a,l)*m.pow(h,l)*m.pow(1-h,a-l)},cdf:function(l,a,h){var u,g=1e-10;if(l<0)return 0;if(l>=a)return 1;if(h<0||h>1||a<=0)return NaN;var b=h,w=(l=m.floor(l))+1,C=a-l,L=w+C,I=m.exp(o.gammaln(L)-o.gammaln(C)-o.gammaln(w)+w*m.log(b)+C*m.log(1-b));return u=b<(w+1)/(L+2)?I*A(b,w,C,g):1-I*A(1-b,C,w,g),m.round(1/g*(1-u))/(1/g)}}),o.extend(o.negbin,{pdf:function(l,a,h){return l===l>>>0&&(l<0?0:o.combination(l+a-1,a-1)*m.pow(1-h,l)*m.pow(h,a))},cdf:function(l,a,h){var u=0,g=0;if(l<0)return 0;for(;g<=l;g++)u+=o.negbin.pdf(g,a,h);return u}}),o.extend(o.hypgeom,{pdf:function(l,a,h,u){if(l!=l|0)return!1;if(l<0||l<h-(a-u)||l>u||l>h)return 0;if(2*h>a)return 2*u>a?o.hypgeom.pdf(a-h-u+l,a,a-h,a-u):o.hypgeom.pdf(u-l,a,a-h,u);if(2*u>a)return o.hypgeom.pdf(h-l,a,h,a-u);if(h<u)return o.hypgeom.pdf(l,a,u,h);for(var g=1,b=0,w=0;w<l;w++){for(;g>1&&b<u;)g*=1-h/(a-b),b++;g*=(u-w)*(h-w)/((w+1)*(a-h-u+w+1))}for(;b<u;b++)g*=1-h/(a-b);return m.min(1,m.max(0,g))},cdf:function(l,a,h,u){if(l<0||l<h-(a-u))return 0;if(l>=u||l>=h)return 1;if(2*h>a)return 2*u>a?o.hypgeom.cdf(a-h-u+l,a,a-h,a-u):1-o.hypgeom.cdf(u-l-1,a,a-h,u);if(2*u>a)return 1-o.hypgeom.cdf(h-l-1,a,h,a-u);if(h<u)return o.hypgeom.cdf(l,a,u,h);for(var g=1,b=1,w=0,C=0;C<l;C++){for(;g>1&&w<u;){var L=1-h/(a-w);b*=L,g*=L,w++}g+=b*=(u-C)*(h-C)/((C+1)*(a-h-u+C+1))}for(;w<u;w++)g*=1-h/(a-w);return m.min(1,m.max(0,g))}}),o.extend(o.poisson,{pdf:function(l,a){return a<0||l%1!=0||l<0?0:m.pow(a,l)*m.exp(-a)/o.factorial(l)},cdf:function(l,a){var h=[],u=0;if(l<0)return 0;for(;u<=l;u++)h.push(o.poisson.pdf(u,a));return o.sum(h)},mean:function(l){return l},variance:function(l){return l},sampleSmall:function(l){var a=1,h=0,u=m.exp(-l);do h++,a*=o._random_fn();while(a>u);return h-1},sampleLarge:function(l){var a,h,u,g,b,w,C,L,I,M,B=l;for(g=m.sqrt(B),b=m.log(B),w=.02483*(C=.931+2.53*g)-.059,L=1.1239+1.1328/(C-3.4),I=.9277-3.6224/(C-2);;)if(h=m.random()-.5,u=m.random(),M=.5-m.abs(h),a=m.floor((2*w/M+C)*h+B+.43),M>=.07&&u<=I||!(a<0||M<.013&&u>M)&&m.log(u)+m.log(L)-m.log(w/(M*M)+C)<=a*b-B-o.loggam(a+1))return a},sample:function(l){return l<10?this.sampleSmall(l):this.sampleLarge(l)}}),o.extend(o.triangular,{pdf:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<a||l>h?0:l<u?2*(l-a)/((h-a)*(u-a)):l===u?2/(h-a):2*(h-l)/((h-a)*(h-u))},cdf:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<=a?0:l>=h?1:l<=u?m.pow(l-a,2)/((h-a)*(u-a)):1-m.pow(h-l,2)/((h-a)*(h-u))},inv:function(l,a,h,u){return h<=a||u<a||u>h?NaN:l<=(u-a)/(h-a)?a+(h-a)*m.sqrt(l*((u-a)/(h-a))):a+(h-a)*(1-m.sqrt((1-l)*(1-(u-a)/(h-a))))},mean:function(l,a,h){return(l+a+h)/3},median:function(l,a,h){return h<=(l+a)/2?a-m.sqrt((a-l)*(a-h))/m.sqrt(2):h>(l+a)/2?l+m.sqrt((a-l)*(h-l))/m.sqrt(2):void 0},mode:function(l,a,h){return h},sample:function(l,a,h){var u=o._random_fn();return u<(h-l)/(a-l)?l+m.sqrt(u*(a-l)*(h-l)):a-m.sqrt((1-u)*(a-l)*(a-h))},variance:function(l,a,h){return(l*l+a*a+h*h-l*a-l*h-a*h)/18}}),o.extend(o.arcsine,{pdf:function(l,a,h){return h<=a?NaN:l<=a||l>=h?0:2/m.PI*m.pow(m.pow(h-a,2)-m.pow(2*l-a-h,2),-.5)},cdf:function(l,a,h){return l<a?0:l<h?2/m.PI*m.asin(m.sqrt((l-a)/(h-a))):1},inv:function(l,a,h){return a+(.5-.5*m.cos(m.PI*l))*(h-a)},mean:function(l,a){return a<=l?NaN:(l+a)/2},median:function(l,a){return a<=l?NaN:(l+a)/2},mode:function(){throw new Error("mode is not yet implemented")},sample:function(l,a){return(l+a)/2+(a-l)/2*m.sin(2*m.PI*o.uniform.sample(0,1))},variance:function(l,a){return a<=l?NaN:m.pow(a-l,2)/8}}),o.extend(o.laplace,{pdf:function(l,a,h){return h<=0?0:m.exp(-m.abs(l-a)/h)/(2*h)},cdf:function(l,a,h){return h<=0?0:l<a?.5*m.exp((l-a)/h):1-.5*m.exp(-(l-a)/h)},mean:function(l){return l},median:function(l){return l},mode:function(l){return l},variance:function(l,a){return 2*a*a},sample:function(l,a){var h,u=o._random_fn()-.5;return l-a*((h=u)/m.abs(h))*m.log(1-2*m.abs(u))}}),o.extend(o.tukey,{cdf:function(l,a,h){var u=a,g=[.9894009349916499,.9445750230732326,.8656312023878318,.755404408355003,.6178762444026438,.45801677765722737,.2816035507792589,.09501250983763744],b=[.027152459411754096,.062253523938647894,.09515851168249279,.12462897125553388,.14959598881657674,.16915651939500254,.18260341504492358,.1894506104550685];if(l<=0)return 0;if(h<2||u<2)return NaN;if(!Number.isFinite(l))return 1;if(h>25e3)return _(l,1,u);var w,C=.5*h,L=C*m.log(h)-h*m.log(2)-o.gammaln(C),I=C-1,M=.25*h;w=h<=100?1:h<=800?.5:h<=5e3?.25:.125,L+=m.log(w);for(var B=0,Y=1;Y<=50;Y++){for(var P=0,ie=(2*Y-1)*w,he=1;he<=16;he++){var oe,be;8<he?(oe=he-8-1,be=L+I*m.log(ie+g[oe]*w)-(g[oe]*w+ie)*M):(oe=he-1,be=L+I*m.log(ie-g[oe]*w)+(g[oe]*w-ie)*M),be>=-30&&(P+=_(8<he?l*m.sqrt(.5*(g[oe]*w+ie)):l*m.sqrt(.5*(-g[oe]*w+ie)),1,u)*b[oe]*m.exp(be))}if(Y*w>=1&&P<=1e-14)break;B+=P}if(P>1e-14)throw new Error("tukey.cdf failed to converge");return B>1&&(B=1),B},inv:function(l,a,h){if(h<2||a<2)return NaN;if(l<0||l>1)return NaN;if(l===0)return 0;if(l===1)return 1/0;var u,g=(function(I,M,B){var Y=.5-.5*I,P=m.sqrt(m.log(1/(Y*Y))),ie=P+((((-453642210148e-16*P-.204231210125)*P-.342242088547)*P-1)*P+.322232421088)/((((.0038560700634*P+.10353775285)*P+.531103462366)*P+.588581570495)*P+.099348462606);B<120&&(ie+=(ie*ie*ie+ie)/B/4);var he=.8832-.2368*ie;return B<120&&(he+=-1.214/B+1.208*ie/B),ie*(he*m.log(M-1)+1.4142)})(l,a,h),b=o.tukey.cdf(g,a,h)-l;u=b>0?m.max(0,g-1):g+1;for(var w,C=o.tukey.cdf(u,a,h)-l,L=1;L<50;L++)if(w=u-C*(u-g)/(C-b),b=C,g=u,w<0&&(w=0,C=-l),C=o.tukey.cdf(w,a,h)-l,u=w,m.abs(u-g)<1e-4)return w;throw new Error("tukey.inv failed to converge")}})})(v,Math),(function(o,m){var A,_,l=Array.prototype.push,a=o.utils.isArray;function h(u){return a(u)||u instanceof o}o.extend({add:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.map(u,(function(b,w,C){return b+g[w][C]}))):o.map(u,(function(b){return b+g}))},subtract:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.map(u,(function(b,w,C){return b-g[w][C]||0}))):o.map(u,(function(b){return b-g}))},divide:function(u,g){return h(g)?(h(g[0])||(g=[g]),o.multiply(u,o.inv(g))):o.map(u,(function(b){return b/g}))},multiply:function(u,g){var b,w,C,L,I,M,B,Y;if(u.length===void 0&&g.length===void 0)return u*g;if(I=u.length,M=u[0].length,B=o.zeros(I,C=h(g)?g[0].length:M),Y=0,h(g)){for(;Y<C;Y++)for(b=0;b<I;b++){for(L=0,w=0;w<M;w++)L+=u[b][w]*g[w][Y];B[b][Y]=L}return I===1&&Y===1?B[0][0]:B}return o.map(u,(function(P){return P*g}))},outer:function(u,g){return o.multiply(u.map((function(b){return[b]})),[g])},dot:function(u,g){h(u[0])||(u=[u]),h(g[0])||(g=[g]);for(var b,w,C=u[0].length===1&&u.length!==1?o.transpose(u):u,L=g[0].length===1&&g.length!==1?o.transpose(g):g,I=[],M=0,B=C.length,Y=C[0].length;M<B;M++){for(I[M]=[],b=0,w=0;w<Y;w++)b+=C[M][w]*L[M][w];I[M]=b}return I.length===1?I[0]:I},pow:function(u,g){return o.map(u,(function(b){return m.pow(b,g)}))},exp:function(u){return o.map(u,(function(g){return m.exp(g)}))},log:function(u){return o.map(u,(function(g){return m.log(g)}))},abs:function(u){return o.map(u,(function(g){return m.abs(g)}))},norm:function(u,g){var b=0,w=0;for(isNaN(g)&&(g=2),h(u[0])&&(u=u[0]);w<u.length;w++)b+=m.pow(m.abs(u[w]),g);return m.pow(b,1/g)},angle:function(u,g){return m.acos(o.dot(u,g)/(o.norm(u)*o.norm(g)))},aug:function(u,g){var b,w=[];for(b=0;b<u.length;b++)w.push(u[b].slice());for(b=0;b<w.length;b++)l.apply(w[b],g[b]);return w},inv:function(u){for(var g,b=u.length,w=u[0].length,C=o.identity(b,w),L=o.gauss_jordan(u,C),I=[],M=0;M<b;M++)for(I[M]=[],g=w;g<L[0].length;g++)I[M][g-w]=L[M][g];return I},det:function u(g){if(g.length===2)return g[0][0]*g[1][1]-g[0][1]*g[1][0];for(var b=0,w=0;w<g.length;w++){for(var C=[],L=1;L<g.length;L++){C[L-1]=[];for(var I=0;I<g.length;I++)I<w?C[L-1][I]=g[L][I]:I>w&&(C[L-1][I-1]=g[L][I])}var M=w%2?-1:1;b+=u(C)*g[0][w]*M}return b},gauss_elimination:function(u,g){var b,w,C,L,I=0,M=0,B=u.length,Y=u[0].length,P=1,ie=0,he=[];for(b=(u=o.aug(u,g))[0].length,I=0;I<B;I++){for(w=u[I][I],M=I,L=I+1;L<Y;L++)w<m.abs(u[L][I])&&(w=u[L][I],M=L);if(M!=I)for(L=0;L<b;L++)C=u[I][L],u[I][L]=u[M][L],u[M][L]=C;for(M=I+1;M<B;M++)for(P=u[M][I]/u[I][I],L=I;L<b;L++)u[M][L]=u[M][L]-P*u[I][L]}for(I=B-1;I>=0;I--){for(ie=0,M=I+1;M<=B-1;M++)ie+=he[M]*u[I][M];he[I]=(u[I][b-1]-ie)/u[I][I]}return he},gauss_jordan:function(u,g){var b,w,C,L=o.aug(u,g),I=L.length,M=L[0].length,B=0;for(w=0;w<I;w++){var Y=w;for(C=w+1;C<I;C++)m.abs(L[C][w])>m.abs(L[Y][w])&&(Y=C);var P=L[w];for(L[w]=L[Y],L[Y]=P,C=w+1;C<I;C++)for(B=L[C][w]/L[w][w],b=w;b<M;b++)L[C][b]-=L[w][b]*B}for(w=I-1;w>=0;w--){for(B=L[w][w],C=0;C<w;C++)for(b=M-1;b>w-1;b--)L[C][b]-=L[w][b]*L[C][w]/B;for(L[w][w]/=B,b=I;b<M;b++)L[w][b]/=B}return L},triaUpSolve:function(u,g){var b,w=u[0].length,C=o.zeros(1,w)[0],L=!1;return g[0].length!=null&&(g=g.map((function(I){return I[0]})),L=!0),o.arange(w-1,-1,-1).forEach((function(I){b=o.arange(I+1,w).map((function(M){return C[M]*u[I][M]})),C[I]=(g[I]-o.sum(b))/u[I][I]})),L?C.map((function(I){return[I]})):C},triaLowSolve:function(u,g){var b,w=u[0].length,C=o.zeros(1,w)[0],L=!1;return g[0].length!=null&&(g=g.map((function(I){return I[0]})),L=!0),o.arange(w).forEach((function(I){b=o.arange(I).map((function(M){return u[I][M]*C[M]})),C[I]=(g[I]-o.sum(b))/u[I][I]})),L?C.map((function(I){return[I]})):C},lu:function(u){var g,b=u.length,w=o.identity(b),C=o.zeros(u.length,u[0].length);return o.arange(b).forEach((function(L){C[0][L]=u[0][L]})),o.arange(1,b).forEach((function(L){o.arange(L).forEach((function(I){g=o.arange(I).map((function(M){return w[L][M]*C[M][I]})),w[L][I]=(u[L][I]-o.sum(g))/C[I][I]})),o.arange(L,b).forEach((function(I){g=o.arange(L).map((function(M){return w[L][M]*C[M][I]})),C[L][I]=u[g.length][I]-o.sum(g)}))})),[w,C]},cholesky:function(u){var g,b=u.length,w=o.zeros(u.length,u[0].length);return o.arange(b).forEach((function(C){g=o.arange(C).map((function(L){return m.pow(w[C][L],2)})),w[C][C]=m.sqrt(u[C][C]-o.sum(g)),o.arange(C+1,b).forEach((function(L){g=o.arange(C).map((function(I){return w[C][I]*w[L][I]})),w[L][C]=(u[C][L]-o.sum(g))/w[C][C]}))})),w},gauss_jacobi:function(u,g,b,w){for(var C,L,I,M,B=0,Y=0,P=u.length,ie=[],he=[],oe=[];B<P;B++)for(ie[B]=[],he[B]=[],oe[B]=[],Y=0;Y<P;Y++)B>Y?(ie[B][Y]=u[B][Y],he[B][Y]=oe[B][Y]=0):B<Y?(he[B][Y]=u[B][Y],ie[B][Y]=oe[B][Y]=0):(oe[B][Y]=u[B][Y],ie[B][Y]=he[B][Y]=0);for(I=o.multiply(o.multiply(o.inv(oe),o.add(ie,he)),-1),L=o.multiply(o.inv(oe),g),C=b,M=o.add(o.multiply(I,b),L),B=2;m.abs(o.norm(o.subtract(M,C)))>w;)C=M,M=o.add(o.multiply(I,C),L),B++;return M},gauss_seidel:function(u,g,b,w){for(var C,L,I,M,B,Y=0,P=u.length,ie=[],he=[],oe=[];Y<P;Y++)for(ie[Y]=[],he[Y]=[],oe[Y]=[],C=0;C<P;C++)Y>C?(ie[Y][C]=u[Y][C],he[Y][C]=oe[Y][C]=0):Y<C?(he[Y][C]=u[Y][C],ie[Y][C]=oe[Y][C]=0):(oe[Y][C]=u[Y][C],ie[Y][C]=he[Y][C]=0);for(M=o.multiply(o.multiply(o.inv(o.add(oe,ie)),he),-1),I=o.multiply(o.inv(o.add(oe,ie)),g),L=b,B=o.add(o.multiply(M,b),I),Y=2;m.abs(o.norm(o.subtract(B,L)))>w;)L=B,B=o.add(o.multiply(M,L),I),Y+=1;return B},SOR:function(u,g,b,w,C){for(var L,I,M,B,Y,P=0,ie=u.length,he=[],oe=[],be=[];P<ie;P++)for(he[P]=[],oe[P]=[],be[P]=[],L=0;L<ie;L++)P>L?(he[P][L]=u[P][L],oe[P][L]=be[P][L]=0):P<L?(oe[P][L]=u[P][L],he[P][L]=be[P][L]=0):(be[P][L]=u[P][L],he[P][L]=oe[P][L]=0);for(B=o.multiply(o.inv(o.add(be,o.multiply(he,C))),o.subtract(o.multiply(be,1-C),o.multiply(oe,C))),M=o.multiply(o.multiply(o.inv(o.add(be,o.multiply(he,C))),g),C),I=b,Y=o.add(o.multiply(B,b),M),P=2;m.abs(o.norm(o.subtract(Y,I)))>w;)I=Y,Y=o.add(o.multiply(B,I),M),P++;return Y},householder:function(u){for(var g,b,w,C,L=u.length,I=u[0].length,M=0,B=[],Y=[];M<L-1;M++){for(g=0,C=M+1;C<I;C++)g+=u[C][M]*u[C][M];for(g=(u[M+1][M]>0?-1:1)*m.sqrt(g),b=m.sqrt((g*g-u[M+1][M]*g)/2),(B=o.zeros(L,1))[M+1][0]=(u[M+1][M]-g)/(2*b),w=M+2;w<L;w++)B[w][0]=u[w][M]/(2*b);Y=o.subtract(o.identity(L,I),o.multiply(o.multiply(B,o.transpose(B)),2)),u=o.multiply(Y,o.multiply(u,Y))}return u},QR:(A=o.sum,_=o.arange,function(u){var g,b,w,C=u.length,L=u[0].length,I=o.zeros(L,L);for(u=o.copy(u),b=0;b<L;b++){for(I[b][b]=m.sqrt(A(_(C).map((function(M){return u[M][b]*u[M][b]})))),g=0;g<C;g++)u[g][b]=u[g][b]/I[b][b];for(w=b+1;w<L;w++)for(I[b][w]=A(_(C).map((function(M){return u[M][b]*u[M][w]}))),g=0;g<C;g++)u[g][w]=u[g][w]-u[g][b]*I[b][w]}return[u,I]}),lstsq:function(u,g){var b=!1;g[0].length===void 0&&(g=g.map((function(ie){return[ie]})),b=!0);var w=o.QR(u),C=w[0],L=w[1],I=u[0].length,M=o.slice(C,{col:{end:I}}),B=(function(ie){var he=(ie=o.copy(ie)).length,oe=o.identity(he);return o.arange(he-1,-1,-1).forEach((function(be){o.sliceAssign(oe,{row:be},o.divide(o.slice(oe,{row:be}),ie[be][be])),o.sliceAssign(ie,{row:be},o.divide(o.slice(ie,{row:be}),ie[be][be])),o.arange(be).forEach((function(se){var te=o.multiply(ie[se][be],-1),J=o.slice(ie,{row:se}),ee=o.multiply(o.slice(ie,{row:be}),te);o.sliceAssign(ie,{row:se},o.add(J,ee));var xe=o.slice(oe,{row:se}),pe=o.multiply(o.slice(oe,{row:be}),te);o.sliceAssign(oe,{row:se},o.add(xe,pe))}))})),oe})(o.slice(L,{row:{end:I}})),Y=o.transpose(M);Y[0].length===void 0&&(Y=[Y]);var P=o.multiply(o.multiply(B,Y),g);return P.length===void 0&&(P=[[P]]),b?P.map((function(ie){return ie[0]})):P},jacobi:function(u){for(var g,b,w,C,L,I,M,B=1,Y=u.length,P=o.identity(Y,Y),ie=[];B===1;){for(L=u[0][1],w=0,C=1,g=0;g<Y;g++)for(b=0;b<Y;b++)g!=b&&L<m.abs(u[g][b])&&(L=m.abs(u[g][b]),w=g,C=b);for(I=u[w][w]===u[C][C]?u[w][C]>0?m.PI/4:-m.PI/4:m.atan(2*u[w][C]/(u[w][w]-u[C][C]))/2,(M=o.identity(Y,Y))[w][w]=m.cos(I),M[w][C]=-m.sin(I),M[C][w]=m.sin(I),M[C][C]=m.cos(I),P=o.multiply(P,M),u=o.multiply(o.multiply(o.inv(M),u),M),B=0,g=1;g<Y;g++)for(b=1;b<Y;b++)g!=b&&m.abs(u[g][b])>.001&&(B=1)}for(g=0;g<Y;g++)ie.push(u[g][g]);return[P,ie]},rungekutta:function(u,g,b,w,C,L){var I,M,B;if(L===2)for(;w<=b;)C+=((I=g*u(w,C))+(M=g*u(w+g,C+I)))/2,w+=g;if(L===4)for(;w<=b;)C+=((I=g*u(w,C))+2*(M=g*u(w+g/2,C+I/2))+2*(B=g*u(w+g/2,C+M/2))+g*u(w+g,C+B))/6,w+=g;return C},romberg:function(u,g,b,w){for(var C,L,I,M,B,Y=0,P=(b-g)/2,ie=[],he=[],oe=[];Y<w/2;){for(B=u(g),I=g,M=0;I<=b;I+=P,M++)ie[M]=I;for(C=ie.length,I=1;I<C-1;I++)B+=(I%2!=0?4:2)*u(ie[I]);B=P/3*(B+u(b)),oe[Y]=B,P/=2,Y++}for(L=oe.length,C=1;L!==1;){for(I=0;I<L-1;I++)he[I]=(m.pow(4,C)*oe[I+1]-oe[I])/(m.pow(4,C)-1);L=he.length,oe=he,he=[],C++}return oe},richardson:function(u,g,b,w){function C(be,se){for(var te,J=0,ee=be.length;J<ee;J++)be[J]===se&&(te=J);return te}for(var L,I,M,B,Y,P=m.abs(b-u[C(u,b)+1]),ie=0,he=[],oe=[];w>=P;)L=C(u,b+w),I=C(u,b),he[ie]=(g[L]-2*g[I]+g[2*I-L])/(w*w),w/=2,ie++;for(B=he.length,M=1;B!=1;){for(Y=0;Y<B-1;Y++)oe[Y]=(m.pow(4,M)*he[Y+1]-he[Y])/(m.pow(4,M)-1);B=oe.length,he=oe,oe=[],M++}return he},simpson:function(u,g,b,w){for(var C,L=(b-g)/w,I=u(g),M=[],B=g,Y=0,P=1;B<=b;B+=L,Y++)M[Y]=B;for(C=M.length;P<C-1;P++)I+=(P%2!=0?4:2)*u(M[P]);return L/3*(I+u(b))},hermite:function(u,g,b,w){for(var C,L=u.length,I=0,M=0,B=[],Y=[],P=[],ie=[];M<L;M++){for(B[M]=1,C=0;C<L;C++)M!=C&&(B[M]*=(w-u[C])/(u[M]-u[C]));for(Y[M]=0,C=0;C<L;C++)M!=C&&(Y[M]+=1/(u[M]-u[C]));P[M]=(1-2*(w-u[M])*Y[M])*(B[M]*B[M]),ie[M]=(w-u[M])*(B[M]*B[M]),I+=P[M]*g[M]+ie[M]*b[M]}return I},lagrange:function(u,g,b){for(var w,C,L=0,I=0,M=u.length;I<M;I++){for(C=g[I],w=0;w<M;w++)I!=w&&(C*=(b-u[w])/(u[I]-u[w]));L+=C}return L},cubic_spline:function(u,g,b){for(var w,C,L=u.length,I=0,M=[],B=[],Y=[],P=[],ie=[],he=[];I<L-1;I++)P[I]=u[I+1]-u[I];for(Y[0]=0,I=1;I<L-1;I++)Y[I]=3/P[I]*(g[I+1]-g[I])-3/P[I-1]*(g[I]-g[I-1]);for(I=1;I<L-1;I++)M[I]=[],B[I]=[],M[I][I-1]=P[I-1],M[I][I]=2*(P[I-1]+P[I]),M[I][I+1]=P[I],B[I][0]=Y[I];for(C=o.multiply(o.inv(M),B),w=0;w<L-1;w++)ie[w]=(g[w+1]-g[w])/P[w]-P[w]*(C[w+1][0]+2*C[w][0])/3,he[w]=(C[w+1][0]-C[w][0])/(3*P[w]);for(w=0;w<L&&!(u[w]>b);w++);return g[w-=1]+(b-u[w])*ie[w]+o.sq(b-u[w])*C[w]+(b-u[w])*o.sq(b-u[w])*he[w]},gauss_quadrature:function(){throw new Error("gauss_quadrature not yet implemented")},PCA:function(u){var g,b,w,C,L,I=u.length,M=u[0].length,B=0,Y=[],P=[],ie=[],he=[],oe=[],be=[],se=[];for(B=0;B<I;B++)Y[B]=o.sum(u[B])/M;for(B=0;B<M;B++)for(oe[B]=[],g=0;g<I;g++)oe[B][g]=u[g][B]-Y[g];for(oe=o.transpose(oe),B=0;B<I;B++)for(be[B]=[],g=0;g<I;g++)be[B][g]=o.dot([oe[B]],[oe[g]])/(M-1);for(L=(w=o.jacobi(be))[0],P=w[1],se=o.transpose(L),B=0;B<P.length;B++)for(g=B;g<P.length;g++)P[B]<P[g]&&(b=P[B],P[B]=P[g],P[g]=b,ie=se[B],se[B]=se[g],se[g]=ie);for(C=o.transpose(oe),B=0;B<I;B++)for(he[B]=[],g=0;g<C.length;g++)he[B][g]=o.dot([se[B]],[C[g]]);return[u,P,se,he]}}),(function(u){for(var g=0;g<u.length;g++)(function(b){o.fn[b]=function(w,C){var L=this;return C?(setTimeout((function(){C.call(L,o.fn[b].call(L,w))}),15),this):typeof o[b](this,w)=="number"?o[b](this,w):o(o[b](this,w))}})(u[g])})("add divide multiply subtract dot pow exp log abs norm angle".split(" "))})(v,Math),(function(o,m){var A=[].slice,_=o.utils.isNumber,l=o.utils.isArray;function a(h,u,g,b){if(h>1||g>1||h<=0||g<=0)throw new Error("Proportions should be greater than 0 and less than 1");var w=(h*u+g*b)/(u+b);return(h-g)/m.sqrt(w*(1-w)*(1/u+1/b))}o.extend({zscore:function(){var h=A.call(arguments);return _(h[1])?(h[0]-h[1])/h[2]:(h[0]-o.mean(h[1]))/o.stdev(h[1],h[2])},ztest:function(){var h,u=A.call(arguments);return l(u[1])?(h=o.zscore(u[0],u[1],u[3]),u[2]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1)):u.length>2?(h=o.zscore(u[0],u[1],u[2]),u[3]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1)):(h=u[0],u[1]===1?o.normal.cdf(-m.abs(h),0,1):2*o.normal.cdf(-m.abs(h),0,1))}}),o.extend(o.fn,{zscore:function(h,u){return(h-this.mean())/this.stdev(u)},ztest:function(h,u,g){var b=m.abs(this.zscore(h,g));return u===1?o.normal.cdf(-b,0,1):2*o.normal.cdf(-b,0,1)}}),o.extend({tscore:function(){var h=A.call(arguments);return h.length===4?(h[0]-h[1])/(h[2]/m.sqrt(h[3])):(h[0]-o.mean(h[1]))/(o.stdev(h[1],!0)/m.sqrt(h[1].length))},ttest:function(){var h,u=A.call(arguments);return u.length===5?(h=m.abs(o.tscore(u[0],u[1],u[2],u[3])),u[4]===1?o.studentt.cdf(-h,u[3]-1):2*o.studentt.cdf(-h,u[3]-1)):_(u[1])?(h=m.abs(u[0]),u[2]==1?o.studentt.cdf(-h,u[1]-1):2*o.studentt.cdf(-h,u[1]-1)):(h=m.abs(o.tscore(u[0],u[1])),u[2]==1?o.studentt.cdf(-h,u[1].length-1):2*o.studentt.cdf(-h,u[1].length-1))}}),o.extend(o.fn,{tscore:function(h){return(h-this.mean())/(this.stdev(!0)/m.sqrt(this.cols()))},ttest:function(h,u){return u===1?1-o.studentt.cdf(m.abs(this.tscore(h)),this.cols()-1):2*o.studentt.cdf(-m.abs(this.tscore(h)),this.cols()-1)}}),o.extend({anovafscore:function(){var h,u,g,b,w,C,L,I,M=A.call(arguments);if(M.length===1){for(w=new Array(M[0].length),L=0;L<M[0].length;L++)w[L]=M[0][L];M=w}for(u=new Array,L=0;L<M.length;L++)u=u.concat(M[L]);for(g=o.mean(u),h=0,L=0;L<M.length;L++)h+=M[L].length*m.pow(o.mean(M[L])-g,2);for(h/=M.length-1,C=0,L=0;L<M.length;L++)for(b=o.mean(M[L]),I=0;I<M[L].length;I++)C+=m.pow(M[L][I]-b,2);return h/(C/(u.length-M.length))},anovaftest:function(){var h,u,g,b,w=A.call(arguments);if(_(w[0]))return 1-o.centralF.cdf(w[0],w[1],w[2]);var C=o.anovafscore(w);for(h=w.length-1,g=0,b=0;b<w.length;b++)g+=w[b].length;return u=g-h-1,1-o.centralF.cdf(C,h,u)},ftest:function(h,u,g){return 1-o.centralF.cdf(h,u,g)}}),o.extend(o.fn,{anovafscore:function(){return o.anovafscore(this.toArray())},anovaftes:function(){var h,u=0;for(h=0;h<this.length;h++)u+=this[h].length;return o.ftest(this.anovafscore(),this.length-1,u-this.length)}}),o.extend({qscore:function(){var h,u,g,b,w,C=A.call(arguments);return _(C[0])?(h=C[0],u=C[1],g=C[2],b=C[3],w=C[4]):(h=o.mean(C[0]),u=o.mean(C[1]),g=C[0].length,b=C[1].length,w=C[2]),m.abs(h-u)/(w*m.sqrt((1/g+1/b)/2))},qtest:function(){var h,u=A.call(arguments);u.length===3?(h=u[0],u=u.slice(1)):u.length===7?(h=o.qscore(u[0],u[1],u[2],u[3],u[4]),u=u.slice(5)):(h=o.qscore(u[0],u[1],u[2]),u=u.slice(3));var g=u[0],b=u[1];return 1-o.tukey.cdf(h,b,g-b)},tukeyhsd:function(h){for(var u=o.pooledstdev(h),g=h.map((function(M){return o.mean(M)})),b=h.reduce((function(M,B){return M+B.length}),0),w=[],C=0;C<h.length;++C)for(var L=C+1;L<h.length;++L){var I=o.qtest(g[C],g[L],h[C].length,h[L].length,u,b,h.length);w.push([[C,L],I])}return w}}),o.extend({normalci:function(){var h,u=A.call(arguments),g=new Array(2);return h=u.length===4?m.abs(o.normal.inv(u[1]/2,0,1)*u[2]/m.sqrt(u[3])):m.abs(o.normal.inv(u[1]/2,0,1)*o.stdev(u[2])/m.sqrt(u[2].length)),g[0]=u[0]-h,g[1]=u[0]+h,g},tci:function(){var h,u=A.call(arguments),g=new Array(2);return h=u.length===4?m.abs(o.studentt.inv(u[1]/2,u[3]-1)*u[2]/m.sqrt(u[3])):m.abs(o.studentt.inv(u[1]/2,u[2].length-1)*o.stdev(u[2],!0)/m.sqrt(u[2].length)),g[0]=u[0]-h,g[1]=u[0]+h,g},significant:function(h,u){return h<u}}),o.extend(o.fn,{normalci:function(h,u){return o.normalci(h,u,this.toArray())},tci:function(h,u){return o.tci(h,u,this.toArray())}}),o.extend(o.fn,{oneSidedDifferenceOfProportions:function(h,u,g,b){var w=a(h,u,g,b);return o.ztest(w,1)},twoSidedDifferenceOfProportions:function(h,u,g,b){var w=a(h,u,g,b);return o.ztest(w,2)}})})(v,Math),v.models=(function(){function o(A,_){var l=A.length,a=_[0].length-1,h=l-a-1,u=v.lstsq(_,A),g=v.multiply(_,u.map((function(M){return[M]}))).map((function(M){return M[0]})),b=v.subtract(A,g),w=v.mean(A),C=v.sum(g.map((function(M){return Math.pow(M-w,2)}))),L=v.sum(A.map((function(M,B){return Math.pow(M-g[B],2)}))),I=C+L;return{exog:_,endog:A,nobs:l,df_model:a,df_resid:h,coef:u,predict:g,resid:b,ybar:w,SST:I,SSE:C,SSR:L,R2:C/I}}function m(A){var _,l,a=(_=A.exog,l=_[0].length,v.arange(l).map((function(L){var I=v.arange(l).filter((function(M){return M!==L}));return o(v.col(_,L).map((function(M){return M[0]})),v.col(_,I))}))),h=Math.sqrt(A.SSR/A.df_resid),u=a.map((function(L){var I=L.SST,M=L.R2;return h/Math.sqrt(I*(1-M))})),g=A.coef.map((function(L,I){return(L-0)/u[I]})),b=g.map((function(L){var I=v.studentt.cdf(L,A.df_resid);return 2*(I>.5?1-I:I)})),w=v.studentt.inv(.975,A.df_resid),C=A.coef.map((function(L,I){var M=w*u[I];return[L-M,L+M]}));return{se:u,t:g,p:b,sigmaHat:h,interval95:C}}return{ols:function(A,_){var l=o(A,_),a=m(l),h=(function(g){var b,w,C,L=g.R2/g.df_model/((1-g.R2)/g.df_resid);return{F_statistic:L,pvalue:1-(b=L,w=g.df_model,C=g.df_resid,v.beta.cdf(b/(C/w+b),w/2,C/2))}})(l),u=1-(1-l.R2)*((l.nobs-1)/l.df_resid);return l.t=a,l.f=h,l.adjust_R2=u,l}}})(),v.extend({buildxmatrix:function(){for(var o=new Array(arguments.length),m=0;m<arguments.length;m++)o[m]=[1].concat(arguments[m]);return v(o)},builddxmatrix:function(){for(var o=new Array(arguments[0].length),m=0;m<arguments[0].length;m++)o[m]=[1].concat(arguments[0][m]);return v(o)},buildjxmatrix:function(o){for(var m=new Array(o.length),A=0;A<o.length;A++)m[A]=o[A];return v.builddxmatrix(m)},buildymatrix:function(o){return v(o).transpose()},buildjymatrix:function(o){return o.transpose()},matrixmult:function(o,m){var A,_,l,a,h;if(o.cols()==m.rows()){if(m.rows()>1){for(a=[],A=0;A<o.rows();A++)for(a[A]=[],_=0;_<m.cols();_++){for(h=0,l=0;l<o.cols();l++)h+=o.toArray()[A][l]*m.toArray()[l][_];a[A][_]=h}return v(a)}for(a=[],A=0;A<o.rows();A++)for(a[A]=[],_=0;_<m.cols();_++){for(h=0,l=0;l<o.cols();l++)h+=o.toArray()[A][l]*m.toArray()[_];a[A][_]=h}return v(a)}},regress:function(o,m){var A=v.xtranspxinv(o),_=o.transpose(),l=v.matrixmult(v(A),_);return v.matrixmult(l,m)},regresst:function(o,m,A){var _=v.regress(o,m),l={anova:{}},a=v.jMatYBar(o,_);l.yBar=a;var h=m.mean();l.anova.residuals=v.residuals(m,a),l.anova.ssr=v.ssr(a,h),l.anova.msr=l.anova.ssr/(o[0].length-1),l.anova.sse=v.sse(m,a),l.anova.mse=l.anova.sse/(m.length-(o[0].length-1)-1),l.anova.sst=v.sst(m,h),l.anova.mst=l.anova.sst/(m.length-1),l.anova.r2=1-l.anova.sse/l.anova.sst,l.anova.r2<0&&(l.anova.r2=0),l.anova.fratio=l.anova.msr/l.anova.mse,l.anova.pvalue=v.anovaftest(l.anova.fratio,o[0].length-1,m.length-(o[0].length-1)-1),l.anova.rmse=Math.sqrt(l.anova.mse),l.anova.r2adj=1-l.anova.mse/l.anova.mst,l.anova.r2adj<0&&(l.anova.r2adj=0),l.stats=new Array(o[0].length);for(var u,g,b,w=v.xtranspxinv(o),C=0;C<_.length;C++)u=Math.sqrt(l.anova.mse*Math.abs(w[C][C])),g=Math.abs(_[C]/u),b=v.ttest(g,m.length-o[0].length-1,A),l.stats[C]=[_[C],u,g,b];return l.regress=_,l},xtranspx:function(o){return v.matrixmult(o.transpose(),o)},xtranspxinv:function(o){var m=v.matrixmult(o.transpose(),o);return v.inv(m)},jMatYBar:function(o,m){var A=v.matrixmult(o,m);return new v(A)},residuals:function(o,m){return v.matrixsubtract(o,m)},ssr:function(o,m){for(var A=0,_=0;_<o.length;_++)A+=Math.pow(o[_]-m,2);return A},sse:function(o,m){for(var A=0,_=0;_<o.length;_++)A+=Math.pow(o[_]-m[_],2);return A},sst:function(o,m){for(var A=0,_=0;_<o.length;_++)A+=Math.pow(o[_]-m,2);return A},matrixsubtract:function(o,m){for(var A=new Array(o.length),_=0;_<o.length;_++){A[_]=new Array(o[_].length);for(var l=0;l<o[_].length;l++)A[_][l]=o[_][l]-m[_][l]}return v(A)}}),v.jStat=v,v)},960:function(T,v,o){let m=o(592);T.exports=(function(A){function _(C,L){let I=L.split("."),M=C;for(let B of I){if(M==null)return;M=M[B]}return M}for(let C=0;C<Object.keys(m).length;C++){let L,I=Object.keys(m)[C],M=[];if(typeof m[I]=="object"){M=Object.keys(m[I]),L=Object.values(m[I]);for(let B=0;B<L.length;B++)if(typeof L[B]=="object"){let Y=M[B];m[I][Y]&&(M=[...M,...Object.keys(m[I][Y]).map((P=>Y+"."+P))],M.splice(M.indexOf(Y),1))}}if(M.length<1)A[I]=m[I];else for(let B=0;B<M.length;B++)typeof _(m[I],M[B])=="function"&&(A[I]=_(m[I],M[B]))}let l=function(C){return typeof C=="number"&&(C=parseInt(C)),C},a=null,h=null,u=null;A.TABLE=function(){return u},A.COLUMN=A.COL=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(h))),l(a)+1},A.ROW=function(){return u.tracking&&u.tracking.push(w.getColumnNameFromCoords(l(a),l(h))),l(h)+1},A.CELL=function(){return w.getColumnNameFromCoords(a,h)},A.VALUE=function(C,L,I){return u.getValueFromCoords(l(C)-1,l(L)-1,I)},A.THISROWCELL=function(C){return u.getValueFromCoords(l(C)-1,l(h))};let g=function(C,L){for(let I=0;I<C.length;I++){let M=w.getTokensFromRange(C[I]);L=L.replace(C[I],"["+M.join(",")+"]")}return L},b=function(C){return typeof C=="string"&&(C=C.trim()),!isNaN(C)&&C!==null&&C!==""},w=function(C,L,I,M,B){u=B,a=I,h=M;let Y="",P={};if(L)if(L.size){let oe,be=null;L.forEach((function(se,te){oe=te.replace(/!/g,"."),oe.indexOf(".")!==-1&&(oe=oe.split("."),P[oe[0]]=!0)})),oe=Object.keys(P);for(let se=0;se<oe.length;se++)Y+="var "+oe[se]+" = {};";L.forEach((function(se,te){oe=te.replace(/!/g,"."),se===null||b(se)||(be=se.match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g),be&&be.length&&(se=updateRanges(be,se))),oe.indexOf(".")>0?Y+=oe+" = "+L.get(te)+`;
`:Y+="var "+oe+" = "+se+`;
`}))}else{let oe=Object.keys(L);if(oe.length){let be,se={};for(let te=0;te<oe.length;te++)if(be=oe[te].replace(/\!/g,"."),be.indexOf(".")>0){let J=J.split(".");se[J[0]]={}}be=Object.keys(se);for(let te=0;te<be.length;te++)Y+="var "+be[te]+" = {};";for(let te=0;te<oe.length;te++){if(be=oe[te].replace(/!/g,"."),L[oe[te]]!==null&&!b(L[oe[te]])){let J=L[oe[te]].match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);J&&J.length&&(L[oe[te]]=g(J,L[oe[te]]))}be.indexOf(".")>0?Y+=be+" = "+L[oe[te]]+`;
`:Y+="var "+be+" = "+L[oe[te]]+`;
`}}}let ie=(C=(function(oe,be){let se="",te=0,J=["=","!",">","<"];for(let ee=0;ee<oe.length;ee++)oe[ee]==='"'&&(te=te===0?1:0),te===1?se+=oe[ee]:(se+=oe[ee].toUpperCase(),be===!0&&ee>0&&oe[ee]==="="&&J.indexOf(oe[ee-1])===-1&&J.indexOf(oe[ee+1])===-1&&(se+="="));return se=se.replace(/\^/g,"**"),se=se.replace(/<>/g,"!="),se=se.replace(/&/g,"+"),se=se.replace(/\$/g,""),se})(C=(C=C.replace(/\$/g,"")).replace(/!/g,"."),!0)).match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);ie&&ie.length&&(C=g(ie,C));let he=new Function(Y+"; return "+C)();return he===null&&(he=0),he};return w.getColumnNameFromCoords=function(C,L){return I=parseInt(C),M="",I>701?(M+=String.fromCharCode(64+parseInt(I/676)),M+=String.fromCharCode(64+parseInt(I%676/26))):I>25&&(M+=String.fromCharCode(64+parseInt(I/26))),M+String.fromCharCode(65+I%26)+(parseInt(L)+1);var I,M},w.getCoordsFromColumnName=function(C){var L=/^[a-zA-Z]+/.exec(C);if(L){for(var I=0,M=0;M<L[0].length;M++)I+=parseInt(L[0].charCodeAt(M)-64)*Math.pow(26,L[0].length-1-M);--I<0&&(I=0);var B=parseInt(/[0-9]+$/.exec(C))||null;return B>0&&B--,[I,B]}},w.getRangeFromTokens=function(C){C=C.filter((function(B){return B!="#REF!"}));for(var L="",I="",M=0;M<C.length;M++)C[M].indexOf(".")>=0?L=".":C[M].indexOf("!")>=0&&(L="!"),L&&(I=C[M].split(L),C[M]=I[1],I=I[0]+L);return C.sort((function(B,Y){var P=Helpers.getCoordsFromColumnName(B),ie=Helpers.getCoordsFromColumnName(Y);return P[1]>ie[1]?1:P[1]<ie[1]?-1:P[0]>ie[0]?1:P[0]<ie[0]?-1:0})),C.length?I+(C[0]+":")+C[C.length-1]:"#REF!"},w.getTokensFromRange=function(C){if(C.indexOf(".")>0){var L=C.split(".");C=L[1],L=L[0]+"."}else C.indexOf("!")>0?(L=C.split("!"),C=L[1],L=L[0]+"!"):L="";C=C.split(":");var I=w.getCoordsFromColumnName(C[0]),M=w.getCoordsFromColumnName(C[1]);if(I[0]<=M[0])var B=I[0],Y=M[0];else B=M[0],Y=I[0];if(I[1]===null&&M[1]==null)for(var P=null,ie=null,he=Object.keys(vars),oe=0;oe<he.length;oe++){var be=w.getCoordsFromColumnName(he[oe]);be[0]===I[0]&&(P===null||be[1]<P)&&(P=be[1]),be[0]===M[0]&&(ie===null||be[1]>ie)&&(ie=be[1])}else I[1]<=M[1]?(P=I[1],ie=M[1]):(P=M[1],ie=I[1]);for(var se=[],te=P;te<=ie;te++){var J=[];for(oe=B;oe<=Y;oe++)J.push(L+w.getColumnNameFromCoords(oe,te));se.push(J)}return se},w.setFormula=function(C){let L=Object.keys(C);for(let I=0;I<L.length;I++)typeof C[L[I]]=="function"&&(A[L[I]]=C[L[I]])},w.basic=!0,w})(typeof window>"u"?o.g:window)},592:function(T,v,o){"use strict";var m=o(162),A=o(765);let _=new Error("#NULL!"),l=new Error("#DIV/0!"),a=new Error("#VALUE!"),h=new Error("#REF!"),u=new Error("#NAME?"),g=new Error("#NUM!"),b=new Error("#N/A"),w=new Error("#ERROR!"),C=new Error("#GETTING_DATA");var L=Object.freeze({__proto__:null,data:C,div0:l,error:w,na:b,name:u,nil:_,num:g,ref:h,value:a});function I(e){let t=[];return M(e,(d=>{t.push(d)})),t}function M(e,t){let d=-1,j=e.length;for(;++d<j&&t(e[d],d,e)!==!1;);return e}function B(e){let t,d=e.length;for(;d--;)if(t=e[d],typeof t!="number")if(t!==!0)if(t!==!1){if(typeof t=="string"){let j=V(t);e[d]=j instanceof Error?0:j}}else e[d]=0;else e[d]=1;return e}function Y(e,t){if(!e)return a;e.every((S=>Array.isArray(S)))&&e.length!==0||(e=[[...e]]),e.map(((S,U)=>{S.map(((Z,le)=>{Z||(e[U][le]=0)}))}));let d=e.reduce(((S,U,Z)=>U.length>e[S].length?Z:S),0),j=e[d].length;return e.map((S=>[...S,...Array(j-S.length).fill(t||0)]))}function P(){let e;if(arguments.length===1){let d=arguments[0];e=(t=d)!=null&&typeof t.length=="number"&&typeof t!="string"?I.apply(null,arguments):[d]}else e=Array.from(arguments);for(var t;!he(e);)e=ie(e);return e}function ie(e){return e&&e.reduce?e.reduce(((t,d)=>{let j=Array.isArray(t),S=Array.isArray(d);return j&&S?t.concat(d):j?(t.push(d),t):S?[t].concat(d):[t,d]})):[e]}function he(e){if(!e)return!1;for(let t=0;t<e.length;++t)if(Array.isArray(e[t]))return!1;return!0}function oe(e,t){return t=t||1,e&&typeof e.slice=="function"?e.slice(t):e}function be(e){return e?e[0].map(((t,d)=>e.map((j=>j[d])))):a}function se(e,t){let d=null;return M(e,((j,S)=>{if(j[0]===t)return d=S,!1})),d??a}function te(){for(let e=0;e<arguments.length;e++)if(arguments[e]instanceof Error)return arguments[e]}function J(){let e=arguments.length;for(;e--;)if(arguments[e]instanceof Error)return!0;return!1}function ee(e){return Math.round(e*1e14)/1e14}function xe(){return P.apply(null,arguments).filter((e=>typeof e=="number"))}function pe(e){if(typeof e=="boolean"||e instanceof Error)return e;if(typeof e=="number")return e!==0;if(typeof e=="string"){let t=e.toUpperCase();if(t==="TRUE")return!0;if(t==="FALSE")return!1}return e instanceof Date&&!isNaN(e)||a}function ke(e){if(!isNaN(e)){if(e instanceof Date)return new Date(e);let t=parseFloat(e);return t<0||t>=2958466?g:(function(d){d<60&&(d+=1);let j=Math.floor(d-25569),S=new Date(86400*j*1e3),U=d-Math.floor(d)+1e-7,Z=Math.floor(86400*U),le=Z%60;Z-=le;let ye=Math.floor(Z/3600),De=Math.floor(Z/60)%60,Ve=S.getUTCDate(),Ze=S.getUTCMonth();return d>=60&&d<61&&(Ve=29,Ze=1),new Date(S.getUTCFullYear(),Ze,Ve,ye,De,le)})(t)}return typeof e!="string"||(e=/(\d{4})-(\d\d?)-(\d\d?)$/.test(e)?new Date(e+"T00:00:00.000"):new Date(e),isNaN(e))?a:e}function Pe(e){let t,d=e.length;for(;d--;){if(t=ke(e[d]),t===a)return t;e[d]=t}return e}function V(e){return e instanceof Error?e:e==null?0:(typeof e=="boolean"&&(e=+e),isNaN(e)||e===""?a:parseFloat(e))}function je(e){let t,d;if(!e||(t=e.length)===0)return a;for(;t--;){if(e[t]instanceof Error)return e[t];if(d=V(e[t]),d instanceof Error)return d;e[t]=d}return e}function Oe(e){return e instanceof Error?e:e==null?"":e.toString()}function Ye(){let e=arguments.length;for(;e--;)if(typeof arguments[e]=="string")return!0;return!1}function Me(e){return e!=null}let Ie="=",Se=[">",">=","<","<=","=","<>"],Ne="operator",Ee="literal",Ue=[Ne,Ee],Re=Ne,ze=Ee;function Je(e,t){if(Ue.indexOf(t)===-1)throw new Error("Unsupported token type: "+t);return{value:e,type:t}}function rt(e){return(function(t){let d="",j=[];for(let S=0;S<t.length;S++){let U=t[S];S===0&&Se.indexOf(U)>=0?j.push(Je(U,Re)):d+=U}return d.length>0&&j.push(Je((function(S){return typeof S!="string"||/^\d+(\.\d+)?$/.test(S)&&(S=S.indexOf(".")===-1?parseInt(S,10):parseFloat(S)),S})(d),ze)),j.length>0&&j[0].type!==Re&&j.unshift(Je(Ie,Re)),j})((function(t){let d=t.length,j=[],S=0,U="",Z="";for(;S<d;){let le=t.charAt(S);switch(le){case">":case"<":case"=":Z+=le,U.length>0&&(j.push(U),U="");break;default:Z.length>0&&(j.push(Z),Z=""),U+=le}S++}return U.length>0&&j.push(U),Z.length>0&&j.push(Z),j})(e))}let at=function(e){let t=[],d;for(let j=0;j<e.length;j++){let S=e[j];switch(S.type){case Re:d=S.value;break;case ze:t.push(S.value)}}return(function(j,S){let U=!1;switch(S){case">":U=j[0]>j[1];break;case">=":U=j[0]>=j[1];break;case"<":U=j[0]<j[1];break;case"<=":U=j[0]<=j[1];break;case"=":U=j[0]==j[1];break;case"<>":U=j[0]!=j[1]}return U})(t,d)},nt={};function mt(e){return[a,h,l,g,u,_].indexOf(e)>=0||typeof e=="number"&&(isNaN(e)||!isFinite(e))}function _t(e){return mt(e)||e===b}function Ut(e){return e===!0||e===!1}function At(e){return typeof e=="number"&&!isNaN(e)&&isFinite(e)}function Wt(e){return typeof e=="string"}function St(){let e=[];for(let t=0;t<arguments.length;++t){let d=!1,j=arguments[t];for(let S=0;S<e.length&&(d=e[S]===j,!d);++S);d||e.push(j)}return e}function Ot(e,t,d,j){if(!t||!d)return b;j=!(j===0||j===!1);let S=b,U=typeof e=="number",Z=!1;for(let le=0;le<t.length;le++){let ye=t[le];if(ye[0]===e){S=d<ye.length+1?ye[d-1]:h;break}!Z&&(U&&j&&ye[0]<=e||j&&typeof ye[0]=="string"&&ye[0].localeCompare(e)<0)&&(S=d<ye.length+1?ye[d-1]:h),U&&ye[0]>e&&(Z=!0)}return S}function Et(){let e=P(arguments).filter(Me);if(e.length===0)return l;let t=te.apply(void 0,e);if(t)return t;let d=xe(e),j=d.length,S,U=0,Z=0;for(let le=0;le<j;le++)U+=d[le],Z+=1;return S=U/Z,isNaN(S)&&(S=g),S}function Bt(){let e=P(arguments).filter(Me);if(e.length===0)return l;let t=te.apply(void 0,e);if(t)return t;let d=e,j=d.length,S,U=0,Z=0;for(let le=0;le<j;le++){let ye=d[le];typeof ye=="number"&&(U+=ye),ye===!0&&U++,ye!==null&&Z++}return S=U/Z,isNaN(S)&&(S=g),S}nt.TYPE=e=>{switch(e){case _:return 1;case l:return 2;case a:return 3;case h:return 4;case u:return 5;case g:return 6;case b:return 7;case C:return 8}return b};let ft={DIST:function(e,t,d,j,S,U){return arguments.length<4?a:(S=S===void 0?0:S,U=U===void 0?1:U,J(e=V(e),t=V(t),d=V(d),S=V(S),U=V(U))?a:(e=(e-S)/(U-S),j?m.beta.cdf(e,t,d):m.beta.pdf(e,t,d)))},INV:(e,t,d,j,S)=>(j=j===void 0?0:j,S=S===void 0?1:S,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S))?a:m.beta.inv(e,t,d)*(S-j)+j)},Dt={DIST:(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d),j=V(j))?a:j?m.binomial.cdf(e,t,d):m.binomial.pdf(e,t,d)};Dt.DIST.RANGE=(e,t,d,j)=>{if(j=j===void 0?d:j,J(e=V(e),t=V(t),d=V(d),j=V(j)))return a;let S=0;for(let U=d;U<=j;U++)S+=Te(e,U)*Math.pow(t,U)*Math.pow(1-t,e-U);return S},Dt.INV=(e,t,d)=>{if(J(e=V(e),t=V(t),d=V(d)))return a;let j=0;for(;j<=e;){if(m.binomial.cdf(j,e,t)>=d)return j;j++}};let bt={DIST:(e,t,d)=>J(e=V(e),t=V(t))?a:d?m.chisquare.cdf(e,t):m.chisquare.pdf(e,t)};bt.DIST.RT=(e,t)=>!e|!t?b:e<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:1-m.chisquare.cdf(e,t),bt.INV=(e,t)=>J(e=V(e),t=V(t))?a:m.chisquare.inv(e,t),bt.INV.RT=(e,t)=>!e|!t?b:e<0||e>1||t<1||t>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"?a:m.chisquare.inv(1-e,t),bt.TEST=function(e,t){if(arguments.length!==2)return b;if(!(e instanceof Array&&t instanceof Array)||e.length!==t.length||e[0]&&t[0]&&e[0].length!==t[0].length)return a;let d=e.length,j,S,U;for(S=0;S<d;S++)e[S]instanceof Array||(j=e[S],e[S]=[],e[S].push(j)),t[S]instanceof Array||(j=t[S],t[S]=[],t[S].push(j));let Z=e[0].length,le=Z===1?d-1:(d-1)*(Z-1),ye=0,De=Math.PI;for(S=0;S<d;S++)for(U=0;U<Z;U++)ye+=Math.pow(e[S][U]-t[S][U],2)/t[S][U];return Math.round(1e6*(function(Ve,Ze){let We=Math.exp(-.5*Ve);Ze%2==1&&(We*=Math.sqrt(2*Ve/De));let Qe=Ze;for(;Qe>=2;)We=We*Ve/Qe,Qe-=2;let tt=We,ot=Ze;for(;tt>1e-10*We;)ot+=2,tt=tt*Ve/ot,We+=tt;return 1-We})(ye,le))/1e6};let k={};function D(){return xe(P(arguments)).length}function p(){let e=P(arguments);return e.length-s(e)}function s(){let e=P(arguments),t,d=0;for(let j=0;j<e.length;j++)t=e[j],t!=null&&t!==""||d++;return d}k.NORM=(e,t,d)=>J(e=V(e),t=V(t),d=V(d))?a:m.normalci(1,e,t,d)[1]-1,k.T=(e,t,d)=>J(e=V(e),t=V(t),d=V(d))?a:m.tci(1,e,t,d)[1]-1;let H={P:(e,t)=>{if(J(e=je(P(e)),t=je(P(t))))return a;let d=m.mean(e),j=m.mean(t),S=0,U=e.length;for(let Z=0;Z<U;Z++)S+=(e[Z]-d)*(t[Z]-j);return S/U},S:(e,t)=>J(e=je(P(e)),t=je(P(t)))?a:m.covariance(e,t)},ne={DIST:(e,t,d)=>J(e=V(e),t=V(t))?a:d?m.exponential.cdf(e,t):m.exponential.pdf(e,t)},re={};function z(e,t,d){if(J(e=V(e),t=je(P(t)),d=je(P(d))))return a;let j=m.mean(d),S=m.mean(t),U=d.length,Z=0,le=0;for(let De=0;De<U;De++)Z+=(d[De]-j)*(t[De]-S),le+=Math.pow(d[De]-j,2);let ye=Z/le;return S-ye*j+ye*e}function R(e){return(e=V(e))instanceof Error?e:e===0||parseInt(e,10)===e&&e<0?g:m.gammafn(e)}function F(e){return(e=V(e))instanceof Error?e:m.gammaln(e)}re.DIST=(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d))?a:j?m.centralF.cdf(e,t,d):m.centralF.pdf(e,t,d),re.DIST.RT=function(e,t,d){return arguments.length!==3?b:e<0||t<1||d<1?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:1-m.centralF.cdf(e,t,d)},re.INV=(e,t,d)=>J(e=V(e),t=V(t),d=V(d))?a:e<=0||e>1?g:m.centralF.inv(e,t,d),re.INV.RT=function(e,t,d){return arguments.length!==3?b:e<0||e>1||t<1||t>Math.pow(10,10)||d<1||d>Math.pow(10,10)?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:m.centralF.inv(1-e,t,d)},re.TEST=(e,t)=>{if(!e||!t||!(e instanceof Array&&t instanceof Array))return b;if(e.length<2||t.length<2)return l;let d=(U,Z)=>{let le=0;for(let ye=0;ye<U.length;ye++)le+=Math.pow(U[ye]-Z,2);return le},j=yt(e)/e.length,S=yt(t)/t.length;return d(e,j)/(e.length-1)/(d(t,S)/(t.length-1))},R.DIST=function(e,t,d,j){return arguments.length!==4?b:e<0||t<=0||d<=0||typeof e!="number"||typeof t!="number"||typeof d!="number"?a:j?m.gamma.cdf(e,t,d,!0):m.gamma.pdf(e,t,d,!1)},R.INV=function(e,t,d){return arguments.length!==3?b:e<0||e>1||t<=0||d<=0?g:typeof e!="number"||typeof t!="number"||typeof d!="number"?a:m.gamma.inv(e,t,d)},F.PRECISE=function(e){return arguments.length!==1?b:e<=0?g:typeof e!="number"?a:m.gammaln(e)};let q={};function ce(e,t){return J(e=je(P(e)),t=V(t))?e:t<0||e.length<t?a:e.sort(((d,j)=>j-d))[t-1]}function me(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=m.mean(e),j=m.mean(t),S=t.length,U=0,Z=0;for(let ye=0;ye<S;ye++)U+=(t[ye]-j)*(e[ye]-d),Z+=Math.pow(t[ye]-j,2);let le=U/Z;return[le,d-le*j]}q.DIST=(e,t,d,j,S)=>{if(J(e=V(e),t=V(t),d=V(d),j=V(j)))return a;function U(Z,le,ye,De){return Te(ye,Z)*Te(De-ye,le-Z)/Te(De,le)}return S?(function(Z,le,ye,De){let Ve=0;for(let Ze=0;Ze<=Z;Ze++)Ve+=U(Ze,le,ye,De);return Ve})(e,t,d,j):U(e,t,d,j)};let fe={};function we(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=xe(e);return d.length===0?0:Math.max.apply(Math,d)}function He(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=B(e),j=m.median(d);return isNaN(j)&&(j=g),j}function Be(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=xe(e);return d.length===0?0:Math.min.apply(Math,d)}fe.DIST=(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d))?a:j?m.lognormal.cdf(e,t,d):m.lognormal.pdf(e,t,d),fe.INV=(e,t,d)=>J(e=V(e),t=V(t),d=V(d))?a:m.lognormal.inv(e,t,d);let Fe={MULT:function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=e.length,d={},j,S=[],U=0;for(let Z=0;Z<t;Z++)j=e[Z],d[j]=d[j]?d[j]+1:1,d[j]>U&&(U=d[j],S=[]),d[j]===U&&(S[S.length]=j);return S},SNGL:function(){let e=je(P(arguments));return e instanceof Error?e:Fe.MULT(e).sort(((t,d)=>t-d))[0]}},Ke={DIST:(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d))?a:j?m.negbin.cdf(e,t,d):m.negbin.pdf(e,t,d)},Ge={};function ve(e,t){if(J(t=je(P(t)),e=je(P(e))))return a;let d=m.mean(e),j=m.mean(t),S=e.length,U=0,Z=0,le=0;for(let ye=0;ye<S;ye++)U+=(e[ye]-d)*(t[ye]-j),Z+=Math.pow(e[ye]-d,2),le+=Math.pow(t[ye]-j,2);return U/Math.sqrt(Z*le)}Ge.DIST=(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d))?a:d<=0?g:j?m.normal.cdf(e,t,d):m.normal.pdf(e,t,d),Ge.INV=(e,t,d)=>J(e=V(e),t=V(t),d=V(d))?a:m.normal.inv(e,t,d),Ge.S={},Ge.S.DIST=(e,t)=>(e=V(e))instanceof Error?a:t?m.normal.cdf(e,0,1):m.normal.pdf(e,0,1),Ge.S.INV=e=>(e=V(e))instanceof Error?a:m.normal.inv(e,0,1);let ue={EXC:(e,t)=>{if(J(e=je(P(e)),t=V(t)))return a;let d=(e=e.sort(((U,Z)=>U-Z))).length;if(t<1/(d+1)||t>1-1/(d+1))return g;let j=t*(d+1)-1,S=Math.floor(j);return ee(j===S?e[j]:e[S]+(j-S)*(e[S+1]-e[S]))},INC:(e,t)=>{if(J(e=je(P(e)),t=V(t)))return a;let d=t*((e=e.sort(((S,U)=>S-U))).length-1),j=Math.floor(d);return ee(d===j?e[d]:e[j]+(d-j)*(e[j+1]-e[j]))}},Ae={EXC:(e,t,d)=>{if(d=d===void 0?3:d,J(e=je(P(e)),t=V(t),d=V(d)))return a;e=e.sort(((Ve,Ze)=>Ve-Ze));let j=St.apply(null,e),S=e.length,U=j.length,Z=Math.pow(10,d),le=0,ye=!1,De=0;for(;!ye&&De<U;)t===j[De]?(le=(e.indexOf(j[De])+1)/(S+1),ye=!0):t>=j[De]&&(t<j[De+1]||De===U-1)&&(le=(e.indexOf(j[De])+1+(t-j[De])/(j[De+1]-j[De]))/(S+1),ye=!0),De++;return Math.floor(le*Z)/Z},INC:(e,t,d)=>{if(d=d===void 0?3:d,J(e=je(P(e)),t=V(t),d=V(d)))return a;e=e.sort(((Ve,Ze)=>Ve-Ze));let j=St.apply(null,e),S=e.length,U=j.length,Z=Math.pow(10,d),le=0,ye=!1,De=0;for(;!ye&&De<U;)t===j[De]?(le=e.indexOf(j[De])/(S-1),ye=!0):t>=j[De]&&(t<j[De+1]||De===U-1)&&(le=(e.indexOf(j[De])+(t-j[De])/(j[De+1]-j[De]))/(S-1),ye=!0),De++;return Math.floor(le*Z)/Z}},W={DIST:(e,t,d)=>J(e=V(e),t=V(t))?a:d?m.poisson.cdf(e,t):m.poisson.pdf(e,t)},K={EXC:(e,t)=>{if(J(e=je(P(e)),t=V(t)))return a;switch(t){case 1:return ue.EXC(e,.25);case 2:return ue.EXC(e,.5);case 3:return ue.EXC(e,.75);default:return g}},INC:(e,t)=>{if(J(e=je(P(e)),t=V(t)))return a;switch(t){case 1:return ue.INC(e,.25);case 2:return ue.INC(e,.5);case 3:return ue.INC(e,.75);default:return g}}},N={};function O(){let e=je(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,j=0;for(let S=0;S<d;S++)j+=Math.pow(e[S]-t,3);return d*j/((d-1)*(d-2)*Math.pow(m.stdev(e,!0),3))}function G(e,t){return J(e=je(P(e)),t=V(t))?e:e.sort(((d,j)=>d-j))[t-1]}N.AVG=(e,t,d)=>{if(J(e=V(e),t=je(P(t))))return a;let j=(d=d||!1)?(Z,le)=>Z-le:(Z,le)=>le-Z,S=(t=(t=P(t)).sort(j)).length,U=0;for(let Z=0;Z<S;Z++)t[Z]===e&&U++;return U>1?(2*t.indexOf(e)+U+1)/2:t.indexOf(e)+1},N.EQ=(e,t,d)=>{if(J(e=V(e),t=je(P(t))))return a;let j=(d=d||!1)?(S,U)=>S-U:(S,U)=>U-S;return(t=t.sort(j)).indexOf(e)+1},O.P=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,j=0,S=0;for(let U=0;U<d;U++)S+=Math.pow(e[U]-t,3),j+=Math.pow(e[U]-t,2);return S/=d,j/=d,S/Math.pow(j,1.5)};let ge={P:function(){let e=X.P.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},S:function(){let e=X.S.apply(this,arguments);return Math.sqrt(e)}},ae={DIST:(e,t,d)=>d!==1&&d!==2?g:d===1?ae.DIST.RT(e,t):ae.DIST["2T"](e,t)};ae.DIST["2T"]=function(e,t){return arguments.length!==2?b:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:2*(1-m.studentt.cdf(e,t))},ae.DIST.RT=function(e,t){return arguments.length!==2?b:e<0||t<1?g:typeof e!="number"||typeof t!="number"?a:1-m.studentt.cdf(e,t)},ae.INV=(e,t)=>J(e=V(e),t=V(t))?a:m.studentt.inv(e,t),ae.INV["2T"]=(e,t)=>(e=V(e),t=V(t),e<=0||e>1||t<1?g:J(e,t)?a:Math.abs(m.studentt.inv(e/2,t))),ae.TEST=(e,t)=>{if(J(e=je(P(e)),t=je(P(t))))return a;let d=m.mean(e),j=m.mean(t),S,U=0,Z=0;for(S=0;S<e.length;S++)U+=Math.pow(e[S]-d,2);for(S=0;S<t.length;S++)Z+=Math.pow(t[S]-j,2);U/=e.length-1,Z/=t.length-1;let le=Math.abs(d-j)/Math.sqrt(U/e.length+Z/t.length);return ae.DIST["2T"](le,e.length+t.length-2)};let X={};function Le(){let e=P(arguments),t=e.length,d=0,j=0,S=Bt(e);for(let U=0;U<t;U++){let Z=e[U];d+=Math.pow(typeof Z=="number"?Z-S:Z===!0?1-S:0-S,2),Z!==null&&j++}return d/(j-1)}function _e(){let e=P(arguments),t=e.length,d=0,j=0,S=Bt(e),U;for(let Z=0;Z<t;Z++){let le=e[Z];d+=Math.pow(typeof le=="number"?le-S:le===!0?1-S:0-S,2),le!==null&&j++}return U=d/j,isNaN(U)&&(U=g),U}X.P=function(){let e=xe(P(arguments)),t=e.length,d=0,j=Et(e),S;for(let U=0;U<t;U++)d+=Math.pow(e[U]-j,2);return S=d/t,isNaN(S)&&(S=g),S},X.S=function(){let e=xe(P(arguments)),t=e.length,d=0,j=Et(e);for(let S=0;S<t;S++)d+=Math.pow(e[S]-j,2);return d/(t-1)};let Q={DIST:(e,t,d,j)=>J(e=V(e),t=V(t),d=V(d))?a:j?1-Math.exp(-Math.pow(e/d,t)):Math.pow(e,t-1)*Math.exp(-Math.pow(e/d,t))*t/Math.pow(d,t)},de={};function Ce(e,t,d){let j=te(e=V(e),t=V(t),d=V(d));if(j)return j;if(t===0)return 0;t=Math.abs(t);let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?vt(Math.ceil(e/t)*t,S):d===0?-vt(Math.floor(Math.abs(e)/t)*t,S):-vt(Math.ceil(Math.abs(e)/t)*t,S)}function Te(e,t){return te(e=V(e),t=V(t))||(e<t?g:Xe(e)/(Xe(t)*Xe(e-t)))}de.TEST=(e,t,d)=>{if(J(e=je(P(e)),t=V(t)))return a;d=d||ge.S(e);let j=e.length;return 1-Ge.S.DIST((Et(e)-t)/(d/Math.sqrt(j)),!0)},Ce.MATH=Ce,Ce.PRECISE=Ce;let $e=[];function Xe(e){if((e=V(e))instanceof Error)return e;let t=Math.floor(e);return t===0||t===1?1:($e[t]>0||($e[t]=Xe(t-1)*t),$e[t])}function qe(e,t){let d=te(e=V(e),t=V(t));if(d)return d;if(t===0)return 0;if(!(e>=0&&t>0||e<=0&&t<0))return g;t=Math.abs(t);let j=-Math.floor(Math.log(t)/Math.log(10));return e>=0?vt(Math.floor(e/t)*t,j):-vt(Math.ceil(Math.abs(e)/t),j)}qe.MATH=(e,t,d)=>{if(t instanceof Error)return t;t=t===void 0?0:t;let j=te(e=V(e),t=V(t),d=V(d));if(j)return j;if(t===0)return 0;t=t?Math.abs(t):1;let S=-Math.floor(Math.log(t)/Math.log(10));return e>=0?vt(Math.floor(e/t)*t,S):d===0||d===void 0?-vt(Math.ceil(Math.abs(e)/t)*t,S):-vt(Math.floor(Math.abs(e)/t)*t,S)},qe.PRECISE=qe.MATH;let dt={CEILING:Ce};function ut(e,t){let d=te(e=V(e),t=V(t));if(d)return d;if(e===0&&t===0)return g;let j=Math.pow(e,t);return isNaN(j)?g:j}function jt(){let e=P(arguments).filter((j=>j!=null));if(e.length===0)return 0;let t=je(e);if(t instanceof Error)return t;let d=1;for(let j=0;j<t.length;j++)d*=t[j];return d}function vt(e,t){return te(e=V(e),t=V(t))||+(Math.round(+(e+"e"+t))+"e"+-1*t)}function yt(){let e=0;return M(I(arguments),(t=>{if(e instanceof Error)return!1;if(t instanceof Error)e=t;else if(typeof t=="number")e+=t;else if(typeof t=="string"){let d=parseFloat(t);!isNaN(d)&&(e+=d)}else if(Array.isArray(t)){let d=yt.apply(null,t);d instanceof Error?e=d:e+=d}})),e}var xt=Object.freeze({__proto__:null,ADD:function(e,t){return arguments.length!==2?b:te(e=V(e),t=V(t))||e+t},DIVIDE:function(e,t){return arguments.length!==2?b:te(e=V(e),t=V(t))||(t===0?l:e/t)},EQ:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e===t)},GT:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:(Ye(e,t)?(e=Oe(e),t=Oe(t)):(e=V(e),t=V(t)),te(e,t)||e>t)},GTE:function(e,t){return arguments.length!==2?b:(Ye(e,t)?(e=Oe(e),t=Oe(t)):(e=V(e),t=V(t)),te(e,t)||e>=t)},LT:function(e,t){return arguments.length!==2?b:(Ye(e,t)?(e=Oe(e),t=Oe(t)):(e=V(e),t=V(t)),te(e,t)||e<t)},LTE:function(e,t){return arguments.length!==2?b:(Ye(e,t)?(e=Oe(e),t=Oe(t)):(e=V(e),t=V(t)),te(e,t)||e<=t)},MINUS:function(e,t){return arguments.length!==2?b:te(e=V(e),t=V(t))||e-t},MULTIPLY:function(e,t){return arguments.length!==2?b:te(e=V(e),t=V(t))||e*t},NE:function(e,t){return arguments.length!==2?b:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e!==t)},POW:function(e,t){return arguments.length!==2?b:ut(e,t)}});let lt=new Date(Date.UTC(1900,0,1)),et=[void 0,0,1,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,1,2,3,4,5,6,0],nr=[[],[1,2,3,4,5,6,7],[7,1,2,3,4,5,6],[6,0,1,2,3,4,5],[],[],[],[],[],[],[],[7,1,2,3,4,5,6],[6,7,1,2,3,4,5],[5,6,7,1,2,3,4],[4,5,6,7,1,2,3],[3,4,5,6,7,1,2],[2,3,4,5,6,7,1],[1,2,3,4,5,6,7]],Yt=[[],[6,0],[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],void 0,void 0,void 0,[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6]];function Rt(e,t,d){d=d.toUpperCase(),e=ke(e),t=ke(t);let j=e.getFullYear(),S=e.getMonth(),U=e.getDate(),Z=t.getFullYear(),le=t.getMonth(),ye=t.getDate(),De;switch(d){case"Y":De=Math.floor(nn(e,t));break;case"D":De=Lt(t,e);break;case"M":De=le-S+12*(Z-j),ye<U&&De--;break;case"MD":U<=ye?De=ye-U:(le===0?(e.setFullYear(Z-1),e.setMonth(12)):(e.setFullYear(Z),e.setMonth(le-1)),De=Lt(t,e));break;case"YM":De=le-S+12*(Z-j),ye<U&&De--,De%=12;break;case"YD":le>S||le===S&&ye<U?e.setFullYear(Z):e.setFullYear(Z-1),De=Lt(t,e)}return De}function qt(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function Lt(e,t){return e=ke(e),t=ke(t),e instanceof Error?e:t instanceof Error?t:Mn(qt(e))-Mn(qt(t))}function kt(e,t,d){if(d=pe(d||"false"),e=ke(e),t=ke(t),e instanceof Error)return e;if(t instanceof Error)return t;if(d instanceof Error)return d;let j=e.getMonth(),S,U,Z=t.getMonth();if(d)S=e.getDate()===31?30:e.getDate(),U=t.getDate()===31?30:t.getDate();else{let le=new Date(e.getFullYear(),j+1,0).getDate(),ye=new Date(t.getFullYear(),Z+1,0).getDate();S=e.getDate()===le?30:e.getDate(),t.getDate()===ye?S<30?(Z++,U=1):U=30:U=t.getDate()}return 360*(t.getFullYear()-e.getFullYear())+30*(Z-j)+(U-S)}function kn(e){if((e=ke(e))instanceof Error)return e;(e=qt(e)).setDate(e.getDate()+4-(e.getDay()||7));let t=new Date(e.getFullYear(),0,1);return Math.ceil(((e-t)/864e5+1)/7)}function Gt(e,t,d){return Gt.INTL(e,t,1,d)}function Zt(e,t,d){return Zt.INTL(e,t,1,d)}function tn(e){return new Date(e,1,29).getMonth()===1}function Xt(e,t){return Math.ceil((t-e)/1e3/60/60/24)}function nn(e,t,d){if((e=ke(e))instanceof Error)return e;if((t=ke(t))instanceof Error)return t;d=d||0;let j=e.getDate(),S=e.getMonth()+1,U=e.getFullYear(),Z=t.getDate(),le=t.getMonth()+1,ye=t.getFullYear();switch(d){case 0:return j===31&&Z===31?(j=30,Z=30):j===31?j=30:j===30&&Z===31&&(Z=30),(Z+30*le+360*ye-(j+30*S+360*U))/360;case 1:{let De=(Qe,tt)=>{let ot=Qe.getFullYear(),ht=new Date(ot,2,1);if(tn(ot)&&Qe<ht&&tt>=ht)return!0;let ct=tt.getFullYear(),Mt=new Date(ct,2,1);return tn(ct)&&tt>=Mt&&Qe<Mt},Ve=365;if(U===ye||U+1===ye&&(S>le||S===le&&j>=Z))return(U===ye&&tn(U)||De(e,t)||le===1&&Z===29)&&(Ve=366),Xt(e,t)/Ve;let Ze=ye-U+1,We=(new Date(ye+1,0,1)-new Date(U,0,1))/1e3/60/60/24/Ze;return Xt(e,t)/We}case 2:return Xt(e,t)/360;case 3:return Xt(e,t)/365;case 4:return(Z+30*le+360*ye-(j+30*S+360*U))/360}}function Mn(e){let t=e>-22038912e5?2:1;return Math.ceil((e-lt)/864e5)+t}function An(e){return(e=V(e))===0?a:e instanceof Error?e:String.fromCharCode(e)}function Ln(e){if(J(e))return e;let t=(e=e||"").charCodeAt(0);return isNaN(t)&&(t=a),t}function In(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=0;for(;(d=e.indexOf(!0))>-1;)e[d]="TRUE";let j=0;for(;(j=e.indexOf(!1))>-1;)e[j]="FALSE";return e.join("")}Gt.INTL=(e,t,d,j)=>{if((e=ke(e))instanceof Error)return e;if((t=ke(t))instanceof Error)return t;let S=!1,U=[],Z=[1,2,3,4,5,6,0],le=new RegExp("^[0|1]{7}$");if(d===void 0)d=Yt[1];else if(typeof d=="string"&&le.test(d)){S=!0,d=d.split("");for(let Ze=0;Ze<d.length;Ze++)d[Ze]==="1"&&U.push(Z[Ze])}else d=Yt[d];if(!(d instanceof Array))return a;j===void 0?j=[]:j instanceof Array||(j=[j]);for(let Ze=0;Ze<j.length;Ze++){let We=ke(j[Ze]);if(We instanceof Error)return We;j[Ze]=We}let ye=Math.round((t-e)/864e5)+1,De=ye,Ve=e;for(let Ze=0;Ze<ye;Ze++){let We=new Date().getTimezoneOffset()>0?Ve.getUTCDay():Ve.getDay(),Qe=S?U.includes(We):We===d[0]||We===d[1];for(let tt=0;tt<j.length;tt++){let ot=j[tt];if(ot.getDate()===Ve.getDate()&&ot.getMonth()===Ve.getMonth()&&ot.getFullYear()===Ve.getFullYear()){Qe=!0;break}}Qe&&De--,Ve.setDate(Ve.getDate()+1)}return De},Zt.INTL=(e,t,d,j)=>{if((e=ke(e))instanceof Error)return e;if((t=V(t))instanceof Error)return t;if(t<0)return g;if(!((d=d===void 0?Yt[1]:Yt[d])instanceof Array))return a;j===void 0?j=[]:j instanceof Array||(j=[j]);for(let U=0;U<j.length;U++){let Z=ke(j[U]);if(Z instanceof Error)return Z;j[U]=Z}let S=0;for(;S<t;){e.setDate(e.getDate()+1);let U=e.getDay();if(U!==d[0]&&U!==d[1]){for(let Z=0;Z<j.length;Z++){let le=j[Z];if(le.getDate()===e.getDate()&&le.getMonth()===e.getMonth()&&le.getFullYear()===e.getFullYear()){S--;break}}S++}}return e};let rr=In;function Nn(e,t=2,d=!1){if(e=V(e),isNaN(e)||(t=V(t),isNaN(t)))return a;if(t<0){let j=Math.pow(10,-t);e=Math.round(e/j)*j}else e=e.toFixed(t);if(d)e=e.toString().replace(/,/g,"");else{let j=e.toString().split(".");j[0]=j[0].replace(/\B(?=(\d{3})+$)/g,","),e=j.join(".")}return e}function gt(e,t){return te(e,t)||(e=Oe(e),(t=V(t))instanceof Error?t:new Array(t+1).join(e))}let or=An,ir=Ln;function rn(e){return/^[01]{1,10}$/.test(e)}function pt(e,t,d){if(J(e=V(e),t=V(t)))return e;if((d=d===void 0?"i":d)!=="i"&&d!=="j")return a;if(e===0&&t===0)return 0;if(e===0)return t===1?d:t.toString()+d;if(t===0)return e.toString();{let j=t>0?"+":"";return e.toString()+j+(t===1?d:t.toString()+d)}}function on(e,t){return t=t===void 0?0:t,J(e=V(e),t=V(t))?a:m.erf(e)}function sn(e){return isNaN(e)?a:m.erfc(e)}function an(e){let t=st(e),d=it(e);return J(t,d)?a:Math.sqrt(Math.pow(t,2)+Math.pow(d,2))}function it(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0")return 0;if(["i","j"].indexOf(e)>=0)return 1;let t=(e=(e+="").replace("+i","+1i").replace("-i","-1i").replace("+j","+1j").replace("-j","-1j")).indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let j=e.substring(e.length-1,e.length),S=j==="i"||j==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(t+1,e.length-1)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:-Number(e.substring(d+1,e.length-1)):g:S?isNaN(e.substring(0,e.length-1))?g:e.substring(0,e.length-1):isNaN(e)?g:0}function ln(e){let t=st(e),d=it(e);return J(t,d)?a:t===0&&d===0?l:t===0&&d>0?Math.PI/2:t===0&&d<0?-Math.PI/2:d===0&&t>0?0:d===0&&t<0?-Math.PI:t>0?Math.atan(d/t):t<0&&d>=0?Math.atan(d/t)+Math.PI:Math.atan(d/t)-Math.PI}function Kt(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.cos(t)*(Math.exp(d)+Math.exp(-d))/2,-Math.sin(t)*(Math.exp(d)-Math.exp(-d))/2,j)}function Tn(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.cos(d)*(Math.exp(t)+Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)-Math.exp(-t))/2,j)}function It(e,t){let d=st(e),j=it(e),S=st(t),U=it(t);if(J(d,j,S,U))return a;let Z=e.substring(e.length-1),le=t.substring(t.length-1),ye="i";if((Z==="j"||le==="j")&&(ye="j"),S===0&&U===0)return g;let De=S*S+U*U;return pt((d*S+j*U)/De,(j*S-d*U)/De,ye)}function st(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0"||["i","+i","1i","+1i","-i","-1i","j","+j","1j","+1j","-j","-1j"].indexOf(e)>=0)return 0;let t=(e+="").indexOf("+"),d=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),d===0&&(d=e.indexOf("-",1));let j=e.substring(e.length-1,e.length),S=j==="i"||j==="j";return t>=0||d>=0?S?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?g:Number(e.substring(0,t)):isNaN(e.substring(0,d))||isNaN(e.substring(d+1,e.length-1))?g:Number(e.substring(0,d)):g:S?isNaN(e.substring(0,e.length-1))?g:0:isNaN(e)?g:e}function Jt(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.sin(t)*(Math.exp(d)+Math.exp(-d))/2,Math.cos(t)*(Math.exp(d)-Math.exp(-d))/2,j)}function _n(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.cos(d)*(Math.exp(t)-Math.exp(-t))/2,Math.sin(d)*(Math.exp(t)+Math.exp(-t))/2,j)}on.PRECISE=()=>{throw new Error("ERF.PRECISE is not implemented")},sn.PRECISE=()=>{throw new Error("ERFC.PRECISE is not implemented")};let sr=ft.DIST,ar=ft.INV,lr=Dt.DIST,cr=Ce.MATH,dr=Ce.PRECISE,ur=bt.DIST,fr=bt.DIST.RT,pr=bt.INV,hr=bt.INV.RT,gr=bt.TEST,mr=H.P,br=H.P,vr=H.S,yr=Dt.INV,xr=sn.PRECISE,wr=on.PRECISE,jr=ne.DIST,Cr=re.DIST,Er=re.DIST.RT,kr=re.INV,Mr=re.INV.RT,Ar=qe.MATH,Lr=qe.PRECISE,Ir=re.TEST,Nr=R.DIST,Tr=R.INV,_r=F.PRECISE,Dr=q.DIST,Sr=fe.INV,Or=fe.DIST,Br=fe.INV,Rr=Fe.MULT,zr=Fe.SNGL,Hr=Ke.DIST,Fr=Gt.INTL,Pr=Ge.DIST,Vr=Ge.INV,Ur=Ge.S.DIST,Wr=Ge.S.INV,Yr=ue.EXC,qr=ue.INC,Gr=Ae.EXC,Zr=Ae.INC,Xr=W.DIST,Kr=K.EXC,Jr=K.INC,Qr=N.AVG,$r=N.EQ,eo=O.P,to=ge.P,no=ge.S,ro=ae.DIST,oo=ae.DIST.RT,io=ae.INV,so=ae.TEST,ao=X.P,lo=X.S,co=Q.DIST,uo=Zt.INTL,fo=de.TEST;function cn(e){let t=[];return M(e,(d=>{d&&t.push(d)})),t}function wt(e,t){let d={};for(let U=1;U<e[0].length;++U)d[U]=!0;let j=t[0].length;for(let U=1;U<t.length;++U)t[U].length>j&&(j=t[U].length);for(let U=1;U<e.length;++U)for(let Z=1;Z<e[U].length;++Z){let le=!1,ye=!1;for(let De=0;De<t.length;++De){let Ve=t[De];if(Ve.length<j)continue;let Ze=Ve[0];if(e[U][0]===Ze){ye=!0;for(let We=1;We<Ve.length;++We)if(!le)if(Ve[We]===void 0||Ve[We]==="*")le=!0;else{let Qe=rt(Ve[We]+""),tt=[Je(e[U][Z],ze)].concat(Qe);le=at(tt)}}}ye&&(d[Z]=d[Z]&&le)}let S=[];for(let U=0;U<e[0].length;++U)d[U]&&S.push(U-1);return S}function dn(e){return e&&e.getTime&&!isNaN(e.getTime())}function un(e){return e instanceof Date?e:new Date(e)}function Nt(e,t,d,j,S){if(j=j||0,S=S||0,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S)))return a;let U;if(e===0)U=j+d*t;else{let Z=Math.pow(1+e,t);U=S===1?j*Z+d*(1+e)*(Z-1)/e:j*Z+d*(Z-1)/e}return-U}function Dn(e,t,d,j,S,U){if(S=S||0,U=U||0,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S),U=V(U)))return a;let Z=zt(e,d,j,S,U);return(t===1?U===1?0:-j:U===1?Nt(e,t-2,Z,j,1)-Z:Nt(e,t-1,Z,j,0))*e}function fn(){let e=je(P(arguments));if(e instanceof Error)return e;let t=e[0],d=0;for(let j=1;j<e.length;j++)d+=e[j]/Math.pow(1+t,j);return d}function zt(e,t,d,j,S){if(j=j||0,S=S||0,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S)))return a;let U;if(e===0)U=(d+j)/t;else{let Z=Math.pow(1+e,t);U=S===1?(j*e/(Z-1)+d*e/(1-1/Z))/(1+e):j*e/(Z-1)+d*e/(1-1/Z)}return-U}let po={errors:L,symbols:xt};v.ABS=function(e){return(e=V(e))instanceof Error?e:Math.abs(e)},v.ACCRINT=function(e,t,d,j,S,U,Z){return e=un(e),t=un(t),d=un(d),dn(e)&&dn(t)&&dn(d)?j<=0||S<=0||[1,2,4].indexOf(U)===-1||[0,1,2,3,4].indexOf(Z)===-1||d<=e?g:(S=S||0)*j*nn(e,d,Z=Z||0):a},v.ACCRINTM=function(){throw new Error("ACCRINTM is not implemented")},v.ACOS=function(e){if((e=V(e))instanceof Error)return e;let t=Math.acos(e);return isNaN(t)&&(t=g),t},v.ACOSH=function(e){if((e=V(e))instanceof Error)return e;let t=Math.log(e+Math.sqrt(e*e-1));return isNaN(t)&&(t=g),t},v.ACOT=function(e){return(e=V(e))instanceof Error?e:Math.atan(1/e)},v.ACOTH=function(e){if((e=V(e))instanceof Error)return e;let t=.5*Math.log((e+1)/(e-1));return isNaN(t)&&(t=g),t},v.AGGREGATE=function(e,t,d,j){if(J(e=V(e),V(e)))return a;switch(e){case 1:return Et(d);case 2:return D(d);case 3:return p(d);case 4:return we(d);case 5:return Be(d);case 6:return jt(d);case 7:return ge.S(d);case 8:return ge.P(d);case 9:return yt(d);case 10:return X.S(d);case 11:return X.P(d);case 12:return He(d);case 13:return Fe.SNGL(d);case 14:return ce(d,j);case 15:return G(d,j);case 16:return ue.INC(d,j);case 17:return K.INC(d,j);case 18:return ue.EXC(d,j);case 19:return K.EXC(d,j)}},v.AMORDEGRC=function(){throw new Error("AMORDEGRC is not implemented")},v.AMORLINC=function(){throw new Error("AMORLINC is not implemented")},v.AND=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!0),e[d]||(t=!1))}return t},v.ARABIC=function(e){if(e==null)return 0;if(e instanceof Error)return e;if(!/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(e))return a;let t=0;return e.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g,(d=>{t+={M:1e3,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1}[d]})),t},v.ASC=function(){throw new Error("ASC is not implemented")},v.ASIN=function(e){if((e=V(e))instanceof Error)return e;let t=Math.asin(e);return isNaN(t)&&(t=g),t},v.ASINH=function(e){return(e=V(e))instanceof Error?e:Math.log(e+Math.sqrt(e*e+1))},v.ATAN=function(e){return(e=V(e))instanceof Error?e:Math.atan(e)},v.ATAN2=function(e,t){return te(e=V(e),t=V(t))||Math.atan2(e,t)},v.ATANH=function(e){if((e=V(e))instanceof Error)return e;let t=Math.log((1+e)/(1-e))/2;return isNaN(t)&&(t=g),t},v.AVEDEV=function(){let e=P(arguments).filter(Me);if(e.length===0)return g;let t=je(e);return t instanceof Error?t:m.sum(m(t).subtract(m.mean(t)).abs()[0])/t.length},v.AVERAGE=Et,v.AVERAGEA=Bt,v.AVERAGEIF=function(e,t,d){if(arguments.length<=1)return b;if(d=je(P(d=d||e).filter(Me)),e=P(e),d instanceof Error)return d;let j=0,S=0,U=t===void 0||t==="*",Z=U?null:rt(t+"");for(let le=0;le<e.length;le++){let ye=e[le];if(U)S+=d[le],j++;else{let De=[Je(ye,ze)].concat(Z);at(De)&&(S+=d[le],j++)}}return S/j},v.AVERAGEIFS=function(){let e=I(arguments),t=(e.length-1)/2,d=P(e[0]),j=0,S=0;for(let Z=0;Z<d.length;Z++){let le=!1;for(let ye=0;ye<t;ye++){let De=e[2*ye+1][Z],Ve=e[2*ye+2],Ze=!1;if(Ve===void 0||Ve==="*")Ze=!0;else{let We=rt(Ve+""),Qe=[Je(De,ze)].concat(We);Ze=at(Qe)}if(!Ze){le=!1;break}le=!0}le&&(S+=d[Z],j++)}let U=S/j;return isNaN(U)?0:U},v.BAHTTEXT=function(){throw new Error("BAHTTEXT is not implemented")},v.BASE=function(e,t,d){let j=te(e=V(e),t=V(t),d=V(d));if(j)return j;if(t===0)return g;let S=e.toString(t);return new Array(Math.max(d+1-S.length,0)).join("0")+S},v.BESSELI=function(e,t){return J(e=V(e),t=V(t))?a:A.besseli(e,t)},v.BESSELJ=function(e,t){return J(e=V(e),t=V(t))?a:A.besselj(e,t)},v.BESSELK=function(e,t){return J(e=V(e),t=V(t))?a:A.besselk(e,t)},v.BESSELY=function(e,t){return J(e=V(e),t=V(t))?a:A.bessely(e,t)},v.BETA=ft,v.BETADIST=sr,v.BETAINV=ar,v.BIN2DEC=function(e){if(!rn(e))return g;let t=parseInt(e,2),d=e.toString();return d.length===10&&d.substring(0,1)==="1"?parseInt(d.substring(1),2)-512:t},v.BIN2HEX=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(0xfffffffe00+parseInt(d.substring(1),2)).toString(16);let j=parseInt(e,2).toString(16);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?gt("0",t-j.length)+j:g},v.BIN2OCT=function(e,t){if(!rn(e))return g;let d=e.toString();if(d.length===10&&d.substring(0,1)==="1")return(1073741312+parseInt(d.substring(1),2)).toString(8);let j=parseInt(e,2).toString(8);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?gt("0",t-j.length)+j:g},v.BINOM=Dt,v.BINOMDIST=lr,v.BITAND=function(e,t){return J(e=V(e),t=V(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e&t},v.BITLSHIFT=function(e,t){return J(e=V(e),t=V(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e<<t:e>>-t},v.BITOR=function(e,t){return J(e=V(e),t=V(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e|t},v.BITRSHIFT=function(e,t){return J(e=V(e),t=V(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?g:t>=0?e>>t:e<<-t},v.BITXOR=function(e,t){return J(e=V(e),t=V(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?g:e^t},v.CEILING=Ce,v.CEILINGMATH=cr,v.CEILINGPRECISE=dr,v.CELL=function(){throw new Error("CELL is not implemented")},v.CHAR=An,v.CHIDIST=ur,v.CHIDISTRT=fr,v.CHIINV=pr,v.CHIINVRT=hr,v.CHISQ=bt,v.CHITEST=gr,v.CHOOSE=function(){if(arguments.length<2)return b;let e=arguments[0];return e<1||e>254||arguments.length<e+1?a:arguments[e]},v.CLEAN=function(e){return J(e)?e:(e=e||"").replace(/[\0-\x1F]/g,"")},v.CODE=Ln,v.COLUMN=function(e,t){return arguments.length!==2?b:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?m.col(e,t):void 0:a},v.COLUMNS=function(e){return arguments.length!==1?b:e instanceof Array?e.length===0?0:m.cols(e):a},v.COMBIN=Te,v.COMBINA=function(e,t){return te(e=V(e),t=V(t))||(e<t?g:e===0&&t===0?1:Te(e+t-1,e-1))},v.COMPLEX=pt,v.CONCAT=rr,v.CONCATENATE=In,v.CONFIDENCE=k,v.CONVERT=function(e,t,d){if((e=V(e))instanceof Error)return e;let j=[["a.u. of action","?",null,"action",!1,!1,105457168181818e-48],["a.u. of charge","e",null,"electric_charge",!1,!1,160217653141414e-33],["a.u. of energy","Eh",null,"energy",!1,!1,435974417757576e-32],["a.u. of length","a?",null,"length",!1,!1,529177210818182e-25],["a.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["a.u. of time","?/Eh",null,"time",!1,!1,241888432650516e-31],["admiralty knot","admkn",null,"speed",!1,!0,.514773333],["ampere","A",null,"electric_current",!0,!1,1],["ampere per meter","A/m",null,"magnetic_field_intensity",!0,!1,1],["\xE5ngstr\xF6m","\xC5",["ang"],"length",!1,!0,1e-10],["are","ar",null,"area",!1,!0,100],["astronomical unit","ua",null,"length",!1,!1,149597870691667e-25],["bar","bar",null,"pressure",!1,!1,1e5],["barn","b",null,"area",!1,!1,1e-28],["becquerel","Bq",null,"radioactivity",!0,!1,1],["bit","bit",["b"],"information",!1,!0,1],["btu","BTU",["btu"],"energy",!1,!0,1055.05585262],["byte","byte",null,"information",!1,!0,8],["candela","cd",null,"luminous_intensity",!0,!1,1],["candela per square metre","cd/m?",null,"luminance",!0,!1,1],["coulomb","C",null,"electric_charge",!0,!1,1],["cubic \xE5ngstr\xF6m","ang3",["ang^3"],"volume",!1,!0,1e-30],["cubic foot","ft3",["ft^3"],"volume",!1,!0,.028316846592],["cubic inch","in3",["in^3"],"volume",!1,!0,16387064e-12],["cubic light-year","ly3",["ly^3"],"volume",!1,!0,846786664623715e-61],["cubic metre","m?",null,"volume",!0,!0,1],["cubic mile","mi3",["mi^3"],"volume",!1,!0,416818182544058e-5],["cubic nautical mile","Nmi3",["Nmi^3"],"volume",!1,!0,6352182208],["cubic Pica","Pica3",["Picapt3","Pica^3","Picapt^3"],"volume",!1,!0,758660370370369e-22],["cubic yard","yd3",["yd^3"],"volume",!1,!0,.764554857984],["cup","cup",null,"volume",!1,!0,.0002365882365],["dalton","Da",["u"],"mass",!1,!1,166053886282828e-41],["day","d",["day"],"time",!1,!0,86400],["degree","\xB0",null,"angle",!1,!1,.0174532925199433],["degrees Rankine","Rank",null,"temperature",!1,!0,.555555555555556],["dyne","dyn",["dy"],"force",!1,!0,1e-5],["electronvolt","eV",["ev"],"energy",!1,!0,1.60217656514141],["ell","ell",null,"length",!1,!0,1.143],["erg","erg",["e"],"energy",!1,!0,1e-7],["farad","F",null,"electric_capacitance",!0,!1,1],["fluid ounce","oz",null,"volume",!1,!0,295735295625e-16],["foot","ft",null,"length",!1,!0,.3048],["foot-pound","flb",null,"energy",!1,!0,1.3558179483314],["gal","Gal",null,"acceleration",!1,!1,.01],["gallon","gal",null,"volume",!1,!0,.003785411784],["gauss","G",["ga"],"magnetic_flux_density",!1,!0,1],["grain","grain",null,"mass",!1,!0,647989e-10],["gram","g",null,"mass",!1,!0,.001],["gray","Gy",null,"absorbed_dose",!0,!1,1],["gross registered ton","GRT",["regton"],"volume",!1,!0,2.8316846592],["hectare","ha",null,"area",!1,!0,1e4],["henry","H",null,"inductance",!0,!1,1],["hertz","Hz",null,"frequency",!0,!1,1],["horsepower","HP",["h"],"power",!1,!0,745.69987158227],["horsepower-hour","HPh",["hh","hph"],"energy",!1,!0,2684519538e-3],["hour","h",["hr"],"time",!1,!0,3600],["imperial gallon (U.K.)","uk_gal",null,"volume",!1,!0,.00454609],["imperial hundredweight","lcwt",["uk_cwt","hweight"],"mass",!1,!0,50.802345],["imperial quart (U.K)","uk_qt",null,"volume",!1,!0,.0011365225],["imperial ton","brton",["uk_ton","LTON"],"mass",!1,!0,1016.046909],["inch","in",null,"length",!1,!0,.0254],["international acre","uk_acre",null,"area",!1,!0,4046.8564224],["IT calorie","cal",null,"energy",!1,!0,4.1868],["joule","J",null,"energy",!0,!0,1],["katal","kat",null,"catalytic_activity",!0,!1,1],["kelvin","K",["kel"],"temperature",!0,!0,1],["kilogram","kg",null,"mass",!0,!0,1],["knot","kn",null,"speed",!1,!0,.514444444444444],["light-year","ly",null,"length",!1,!0,9460730472580800],["litre","L",["l","lt"],"volume",!1,!0,.001],["lumen","lm",null,"luminous_flux",!0,!1,1],["lux","lx",null,"illuminance",!0,!1,1],["maxwell","Mx",null,"magnetic_flux",!1,!1,1e-18],["measurement ton","MTON",null,"volume",!1,!0,1.13267386368],["meter per hour","m/h",["m/hr"],"speed",!1,!0,.00027777777777778],["meter per second","m/s",["m/sec"],"speed",!0,!0,1],["meter per second squared","m?s??",null,"acceleration",!0,!1,1],["parsec","pc",["parsec"],"length",!1,!0,0x6da012f958ee1c],["meter squared per second","m?/s",null,"kinematic_viscosity",!0,!1,1],["metre","m",null,"length",!0,!0,1],["miles per hour","mph",null,"speed",!1,!0,.44704],["millimetre of mercury","mmHg",null,"pressure",!1,!1,133.322],["minute","?",null,"angle",!1,!1,.000290888208665722],["minute","min",["mn"],"time",!1,!0,60],["modern teaspoon","tspm",null,"volume",!1,!0,5e-6],["mole","mol",null,"amount_of_substance",!0,!1,1],["morgen","Morgen",null,"area",!1,!0,2500],["n.u. of action","?",null,"action",!1,!1,105457168181818e-48],["n.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["n.u. of speed","c?",null,"speed",!1,!1,299792458],["n.u. of time","?/(me?c??)",null,"time",!1,!1,128808866778687e-35],["nautical mile","M",["Nmi"],"length",!1,!0,1852],["newton","N",null,"force",!0,!0,1],["\u0153rsted","Oe ",null,"magnetic_field_intensity",!1,!1,79.5774715459477],["ohm","\u03A9",null,"electric_resistance",!0,!1,1],["ounce mass","ozm",null,"mass",!1,!0,.028349523125],["pascal","Pa",null,"pressure",!0,!1,1],["pascal second","Pa?s",null,"dynamic_viscosity",!0,!1,1],["pferdest\xE4rke","PS",null,"power",!1,!0,735.49875],["phot","ph",null,"illuminance",!1,!1,1e-4],["pica (1/6 inch)","pica",null,"length",!1,!0,.00035277777777778],["pica (1/72 inch)","Pica",["Picapt"],"length",!1,!0,.00423333333333333],["poise","P",null,"dynamic_viscosity",!1,!1,.1],["pond","pond",null,"force",!1,!0,.00980665],["pound force","lbf",null,"force",!1,!0,4.4482216152605],["pound mass","lbm",null,"mass",!1,!0,.45359237],["quart","qt",null,"volume",!1,!0,.000946352946],["radian","rad",null,"angle",!0,!1,1],["second","?",null,"angle",!1,!1,484813681109536e-20],["second","s",["sec"],"time",!0,!0,1],["short hundredweight","cwt",["shweight"],"mass",!1,!0,45.359237],["siemens","S",null,"electrical_conductance",!0,!1,1],["sievert","Sv",null,"equivalent_dose",!0,!1,1],["slug","sg",null,"mass",!1,!0,14.59390294],["square \xE5ngstr\xF6m","ang2",["ang^2"],"area",!1,!0,1e-20],["square foot","ft2",["ft^2"],"area",!1,!0,.09290304],["square inch","in2",["in^2"],"area",!1,!0,64516e-8],["square light-year","ly2",["ly^2"],"area",!1,!0,895054210748189e17],["square meter","m?",null,"area",!0,!0,1],["square mile","mi2",["mi^2"],"area",!1,!0,2589988110336e-6],["square nautical mile","Nmi2",["Nmi^2"],"area",!1,!0,3429904],["square Pica","Pica2",["Picapt2","Pica^2","Picapt^2"],"area",!1,!0,1792111111111e-17],["square yard","yd2",["yd^2"],"area",!1,!0,.83612736],["statute mile","mi",null,"length",!1,!0,1609.344],["steradian","sr",null,"solid_angle",!0,!1,1],["stilb","sb",null,"luminance",!1,!1,1e-4],["stokes","St",null,"kinematic_viscosity",!1,!1,1e-4],["stone","stone",null,"mass",!1,!0,6.35029318],["tablespoon","tbs",null,"volume",!1,!0,147868e-10],["teaspoon","tsp",null,"volume",!1,!0,492892e-11],["tesla","T",null,"magnetic_flux_density",!0,!0,1],["thermodynamic calorie","c",null,"energy",!1,!0,4.184],["ton","ton",null,"mass",!1,!0,907.18474],["tonne","t",null,"mass",!1,!1,1e3],["U.K. pint","uk_pt",null,"volume",!1,!0,.00056826125],["U.S. bushel","bushel",null,"volume",!1,!0,.03523907],["U.S. oil barrel","barrel",null,"volume",!1,!0,.158987295],["U.S. pint","pt",["us_pt"],"volume",!1,!0,.000473176473],["U.S. survey mile","survey_mi",null,"length",!1,!0,1609.347219],["U.S. survey/statute acre","us_acre",null,"area",!1,!0,4046.87261],["volt","V",null,"voltage",!0,!1,1],["watt","W",null,"power",!0,!0,1],["watt-hour","Wh",["wh"],"energy",!1,!0,3600],["weber","Wb",null,"magnetic_flux",!0,!1,1],["yard","yd",null,"length",!1,!0,.9144],["year","yr",null,"time",!1,!0,31557600]],S={Yi:["yobi",80,12089258196146292e8,"Yi","yotta"],Zi:["zebi",70,11805916207174113e5,"Zi","zetta"],Ei:["exbi",60,1152921504606847e3,"Ei","exa"],Pi:["pebi",50,0x4000000000000,"Pi","peta"],Ti:["tebi",40,1099511627776,"Ti","tera"],Gi:["gibi",30,1073741824,"Gi","giga"],Mi:["mebi",20,1048576,"Mi","mega"],ki:["kibi",10,1024,"ki","kilo"]},U={Y:["yotta",1e24,"Y"],Z:["zetta",1e21,"Z"],E:["exa",1e18,"E"],P:["peta",1e15,"P"],T:["tera",1e12,"T"],G:["giga",1e9,"G"],M:["mega",1e6,"M"],k:["kilo",1e3,"k"],h:["hecto",100,"h"],e:["dekao",10,"e"],d:["deci",.1,"d"],c:["centi",.01,"c"],m:["milli",.001,"m"],u:["micro",1e-6,"u"],n:["nano",1e-9,"n"],p:["pico",1e-12,"p"],f:["femto",1e-15,"f"],a:["atto",1e-18,"a"],z:["zepto",1e-21,"z"],y:["yocto",1e-24,"y"]},Z,le=null,ye=null,De=t,Ve=d,Ze=1,We=1;for(let Qe=0;Qe<j.length;Qe++)Z=j[Qe][2]===null?[]:j[Qe][2],(j[Qe][1]===De||Z.indexOf(De)>=0)&&(le=j[Qe]),(j[Qe][1]===Ve||Z.indexOf(Ve)>=0)&&(ye=j[Qe]);if(le===null){let Qe=S[t.substring(0,2)],tt=U[t.substring(0,1)];t.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Qe?(Ze=Qe[2],De=t.substring(2)):tt&&(Ze=tt[1],De=t.substring(tt[2].length));for(let ot=0;ot<j.length;ot++)Z=j[ot][2]===null?[]:j[ot][2],(j[ot][1]===De||Z.indexOf(De)>=0)&&(le=j[ot])}if(ye===null){let Qe=S[d.substring(0,2)],tt=U[d.substring(0,1)];d.substring(0,2)==="da"&&(tt=["dekao",10,"da"]),Qe?(We=Qe[2],Ve=d.substring(2)):tt&&(We=tt[1],Ve=d.substring(tt[2].length));for(let ot=0;ot<j.length;ot++)Z=j[ot][2]===null?[]:j[ot][2],(j[ot][1]===Ve||Z.indexOf(Ve)>=0)&&(ye=j[ot])}return le===null||ye===null||le[3]!==ye[3]?b:e*le[6]*Ze/(ye[6]*We)},v.CORREL=function(e,t){return J(e=je(P(e)),t=je(P(t)))?a:m.corrcoeff(e,t)},v.COS=function(e){return(e=V(e))instanceof Error?e:Math.cos(e)},v.COSH=function(e){return(e=V(e))instanceof Error?e:(Math.exp(e)+Math.exp(-e))/2},v.COT=function(e){return(e=V(e))instanceof Error?e:e===0?l:1/Math.tan(e)},v.COTH=function(e){if((e=V(e))instanceof Error)return e;if(e===0)return l;let t=Math.exp(2*e);return(t+1)/(t-1)},v.COUNT=D,v.COUNTA=p,v.COUNTBLANK=s,v.COUNTIF=function(e,t){if(e=P(e),t===void 0||t==="*")return e.length;let d=0,j=rt(t+"");for(let S=0;S<e.length;S++){let U=[Je(e[S],ze)].concat(j);at(U)&&d++}return d},v.COUNTIFS=function(){let e=I(arguments),t=new Array(P(e[0]).length);for(let j=0;j<t.length;j++)t[j]=!0;for(let j=0;j<e.length;j+=2){let S=P(e[j]),U=e[j+1];if(U!==void 0&&U!=="*"){let Z=rt(U+"");for(let le=0;le<S.length;le++){let ye=[Je(S[le],ze)].concat(Z);t[le]=t[le]&&at(ye)}}}let d=0;for(let j=0;j<t.length;j++)t[j]&&d++;return d},v.COUPDAYBS=function(){throw new Error("COUPDAYBS is not implemented")},v.COUPDAYS=function(){throw new Error("COUPDAYS is not implemented")},v.COUPDAYSNC=function(){throw new Error("COUPDAYSNC is not implemented")},v.COUPNCD=function(){throw new Error("COUPNCD is not implemented")},v.COUPNUM=function(){throw new Error("COUPNUM is not implemented")},v.COUPPCD=function(){throw new Error("COUPPCD is not implemented")},v.COVAR=mr,v.COVARIANCE=H,v.COVARIANCEP=br,v.COVARIANCES=vr,v.CRITBINOM=yr,v.CSC=function(e){return(e=V(e))instanceof Error?e:e===0?l:1/Math.sin(e)},v.CSCH=function(e){return(e=V(e))instanceof Error?e:e===0?l:2/(Math.exp(e)-Math.exp(-e))},v.CUMIPMT=function(e,t,d,j,S,U){if(J(e=V(e),t=V(t),d=V(d)))return a;if(e<=0||t<=0||d<=0||j<1||S<1||j>S||U!==0&&U!==1)return g;let Z=zt(e,t,d,0,U),le=0;j===1&&(U===0&&(le=-d),j++);for(let ye=j;ye<=S;ye++)le+=U===1?Nt(e,ye-2,Z,d,1)-Z:Nt(e,ye-1,Z,d,0);return le*=e,le},v.CUMPRINC=function(e,t,d,j,S,U){if(J(e=V(e),t=V(t),d=V(d)))return a;if(e<=0||t<=0||d<=0||j<1||S<1||j>S||U!==0&&U!==1)return g;let Z=zt(e,t,d,0,U),le=0;j===1&&(le=U===0?Z+d*e:Z,j++);for(let ye=j;ye<=S;ye++)le+=U>0?Z-(Nt(e,ye-2,Z,d,1)-Z)*e:Z-Nt(e,ye-1,Z,d,0)*e;return le},v.DATE=function(e,t,d){let j;return J(e=V(e),t=V(t),d=V(d))?j=a:(j=new Date(e,t-1,d),j.getFullYear()<0&&(j=g)),j},v.DATEDIF=Rt,v.DATEVALUE=function(e){if(typeof e!="string")return a;let t=Date.parse(e);return isNaN(t)?a:new Date(e)},v.DAVERAGE=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=0;return M(j,(Z=>{U+=S[Z]})),j.length===0?l:U/j.length},v.DAY=function(e){let t=ke(e);return t instanceof Error?t:t.getDate()},v.DAYS=Lt,v.DAYS360=kt,v.DB=function(e,t,d,j,S){if(S=S===void 0?12:S,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S)))return a;if(e<0||t<0||d<0||j<0||[1,2,3,4,5,6,7,8,9,10,11,12].indexOf(S)===-1||j>d)return g;if(t>=e)return 0;let U=(1-Math.pow(t/e,1/d)).toFixed(3),Z=e*U*S/12,le=Z,ye=0,De=j===d?d-1:j;for(let Ve=2;Ve<=De;Ve++)ye=(e-le)*U,le+=ye;return j===1?Z:j===d?(e-le)*U:ye},v.DBCS=function(){throw new Error("DBCS is not implemented")},v.DCOUNT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),D(U)},v.DCOUNTA=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),p(U)},v.DDB=function(e,t,d,j,S){if(S=S===void 0?2:S,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S)))return a;if(e<0||t<0||d<0||j<0||S<=0||j>d)return g;if(t>=e)return 0;let U=0,Z=0;for(let le=1;le<=j;le++)Z=Math.min(S/d*(e-U),e-t-U),U+=Z;return Z},v.DEC2BIN=function(e,t){if((e=V(e))instanceof Error)return e;if(!/^-?[0-9]{1,3}$/.test(e)||e<-512||e>511)return g;if(e<0)return"1"+gt("0",9-(512+e).toString(2).length)+(512+e).toString(2);let d=parseInt(e,10).toString(2);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?gt("0",t-d.length)+d:g},v.DEC2HEX=function(e,t){if((e=V(e))instanceof Error)return e;if(!/^-?[0-9]{1,12}$/.test(e)||e<-549755813888||e>549755813887)return g;if(e<0)return(1099511627776+e).toString(16);let d=parseInt(e,10).toString(16);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?gt("0",t-d.length)+d:g},v.DEC2OCT=function(e,t){if((e=V(e))instanceof Error)return e;if(!/^-?[0-9]{1,9}$/.test(e)||e<-536870912||e>536870911)return g;if(e<0)return(1073741824+e).toString(8);let d=parseInt(e,10).toString(8);return t===void 0?d:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=d.length?gt("0",t-d.length)+d:g},v.DECIMAL=function(e,t){return arguments.length<1?a:te(e=V(e),t=V(t))||(t===0?g:parseInt(e,t))},v.DEGREES=function(e){return(e=V(e))instanceof Error?e:180*e/Math.PI},v.DELTA=function(e,t){return t=t===void 0?0:t,J(e=V(e),t=V(t))?a:e===t?1:0},v.DEVSQ=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=0;for(let j=0;j<e.length;j++)d+=Math.pow(e[j]-t,2);return d},v.DGET=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];return S=oe(typeof t=="string"?e[se(e,t)]:e[t]),j.length===0?a:j.length>1?g:S[j[0]]},v.DISC=function(e,t,d,j,S){if(J(e=ke(e),t=ke(t),d=V(d),j=V(j),S=(S=V(S))||0))return a;if(d<=0||j<=0)return g;if(e>=t)return a;let U,Z;switch(S){case 0:U=360,Z=kt(e,t,!1);break;case 1:case 3:U=365,Z=Rt(e,t,"D");break;case 2:U=360,Z=Rt(e,t,"D");break;case 4:U=360,Z=kt(e,t,!0);break;default:return g}return(j-d)/j*U/Z},v.DMAX=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=S[j[0]];return M(j,(Z=>{U<S[Z]&&(U=S[Z])})),U},v.DMIN=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=S[j[0]];return M(j,(Z=>{U>S[Z]&&(U=S[Z])})),U},v.DOLLAR=function(e,t=2){if(e=V(e),isNaN(e))return a;let d={style:"currency",currency:"USD",minimumFractionDigits:t>=0?t:0,maximumFractionDigits:t>=0?t:0},j=(e=vt(e,t)).toLocaleString("en-US",d);return e<0?"$("+j.slice(2)+")":j},v.DOLLARDE=function(e,t){if(J(e=V(e),t=V(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);d+=e%1*Math.pow(10,Math.ceil(Math.log(t)/Math.LN10))/t;let j=Math.pow(10,Math.ceil(Math.log(t)/Math.LN2)+1);return d=Math.round(d*j)/j,d},v.DOLLARFR=function(e,t){if(J(e=V(e),t=V(t)))return a;if(t<0)return g;if(t>=0&&t<1)return l;t=parseInt(t,10);let d=parseInt(e,10);return d+=e%1*Math.pow(10,-Math.ceil(Math.log(t)/Math.LN10))*t,d},v.DPRODUCT=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let le=se(e,t);S=oe(e[le])}else S=oe(e[t]);let U=[];M(j,(le=>{U.push(S[le])})),U=cn(U);let Z=1;return M(U,(le=>{Z*=le})),Z},v.DSTDEV=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),U=cn(U),ge.S(U)},v.DSTDEVP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),U=cn(U),ge.P(U)},v.DSUM=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),yt(U)},v.DURATION=function(){throw new Error("DURATION is not implemented")},v.DVAR=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),X.S(U)},v.DVARP=function(e,t,d){if(isNaN(t)&&typeof t!="string")return a;let j=wt(e,d),S=[];if(typeof t=="string"){let Z=se(e,t);S=oe(e[Z])}else S=oe(e[t]);let U=[];return M(j,(Z=>{U.push(S[Z])})),X.P(U)},v.EDATE=function(e,t){return(e=ke(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),e.setMonth(e.getMonth()+t),e)},v.EFFECT=function(e,t){return J(e=V(e),t=V(t))?a:e<=0||t<1?g:(t=parseInt(t,10),Math.pow(1+e/t,t)-1)},v.EOMONTH=function(e,t){return(e=ke(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),new Date(e.getFullYear(),e.getMonth()+t+1,0))},v.ERF=on,v.ERFC=sn,v.ERFCPRECISE=xr,v.ERFPRECISE=wr,v.ERROR=nt,v.EVEN=function(e){return(e=V(e))instanceof Error?e:Ce(e,-2,-1)},v.EXACT=function(e,t){return arguments.length!==2?b:te(e,t)||(e=Oe(e))===Oe(t)},v.EXP=function(e){return arguments.length<1?b:arguments.length>1?w:(e=V(e))instanceof Error?e:e=Math.exp(e)},v.EXPON=ne,v.EXPONDIST=jr,v.F=re,v.FACT=Xe,v.FACTDOUBLE=function e(t){if((t=V(t))instanceof Error)return t;let d=Math.floor(t);return d<=0?1:d*e(d-2)},v.FALSE=function(){return!1},v.FDIST=Cr,v.FDISTRT=Er,v.FIND=function(e,t,d){if(arguments.length<2)return b;e=Oe(e),d=d===void 0?0:d;let j=(t=Oe(t)).indexOf(e,d-1);return j===-1?a:j+1},v.FINV=kr,v.FINVRT=Mr,v.FISHER=function(e){return(e=V(e))instanceof Error?e:Math.log((1+e)/(1-e))/2},v.FISHERINV=function(e){if((e=V(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.FIXED=Nn,v.FLOOR=qe,v.FLOORMATH=Ar,v.FLOORPRECISE=Lr,v.FORECAST=z,v.FREQUENCY=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=e.length,j=t.length,S=[];for(let U=0;U<=j;U++){S[U]=0;for(let Z=0;Z<d;Z++)U===0?e[Z]<=t[0]&&(S[0]+=1):U<j?e[Z]>t[U-1]&&e[Z]<=t[U]&&(S[U]+=1):U===j&&e[Z]>t[j-1]&&(S[j]+=1)}return S},v.FTEST=Ir,v.FV=Nt,v.FVSCHEDULE=function(e,t){if(J(e=V(e),t=je(P(t))))return a;let d=t.length,j=e;for(let S=0;S<d;S++)j*=1+t[S];return j},v.GAMMA=R,v.GAMMADIST=Nr,v.GAMMAINV=Tr,v.GAMMALN=F,v.GAMMALNPRECISE=_r,v.GAUSS=function(e){return(e=V(e))instanceof Error?e:m.normal.cdf(e,0,1)-.5},v.GCD=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=e.length,d=e[0],j=d<0?-d:d;for(let S=1;S<t;S++){let U=e[S],Z=U<0?-U:U;for(;j&&Z;)j>Z?j%=Z:Z%=j;j+=Z}return j},v.GEOMEAN=function(){let e=je(P(arguments));return e instanceof Error?e:m.geomean(e)},v.GESTEP=function(e,t){return J(t=t||0,e=V(e))?e:e>=t?1:0},v.GROWTH=function(e,t,d,j){if((e=je(e))instanceof Error)return e;let S;if(t===void 0)for(t=[],S=1;S<=e.length;S++)t.push(S);if(d===void 0)for(d=[],S=1;S<=e.length;S++)d.push(S);if(J(t=je(t),d=je(d)))return a;j===void 0&&(j=!0);let U=e.length,Z,le,ye=0,De=0,Ve=0,Ze=0;for(S=0;S<U;S++){let Qe=t[S],tt=Math.log(e[S]);ye+=Qe,De+=tt,Ve+=Qe*tt,Ze+=Qe*Qe}ye/=U,De/=U,Ve/=U,Ze/=U,j?(Z=(Ve-ye*De)/(Ze-ye*ye),le=De-Z*ye):(Z=Ve/Ze,le=0);let We=[];for(S=0;S<d.length;S++)We.push(Math.exp(le+Z*d[S]));return We},v.HARMEAN=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=e.length,d=0;for(let j=0;j<t;j++)d+=1/e[j];return t/d},v.HEX2BIN=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1).toLowerCase()!=="f"),j=d?parseInt(e,16)-1099511627776:parseInt(e,16);if(j<-512||j>511)return g;if(d)return"1"+gt("0",9-(512+j).toString(2).length)+(512+j).toString(2);let S=j.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?gt("0",t-S.length)+S:g},v.HEX2DEC=function(e){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let t=parseInt(e,16);return t>=549755813888?t-1099511627776:t},v.HEX2OCT=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return g;let d=parseInt(e,16);if(d>536870911&&d<0xffe0000000)return g;if(d>=0xffe0000000)return(d-0xffc0000000).toString(8);let j=d.toString(8);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?gt("0",t-j.length)+j:g},v.HLOOKUP=function(e,t,d,j){return Ot(e,be(t),d,j)},v.HOUR=function(e){return(e=ke(e))instanceof Error?e:e.getHours()},v.HYPGEOM=q,v.HYPGEOMDIST=Dr,v.IF=function(e,t,d){return e instanceof Error?e:((t=!(arguments.length>=2)||t)==null&&(t=0),(d=arguments.length===3&&d)==null&&(d=0),e?t:d)},v.IFERROR=function(e,t){return _t(e)?t:e},v.IFNA=function(e,t){return e===b?t:e},v.IFS=function(){for(let e=0;e<arguments.length/2;e++)if(arguments[2*e])return arguments[2*e+1];return b},v.IMABS=an,v.IMAGINARY=it,v.IMARGUMENT=ln,v.IMCONJUGATE=function(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",d!==0?pt(t,-d,j):e},v.IMCOS=Kt,v.IMCOSH=Tn,v.IMCOT=function(e){return J(st(e),it(e))?a:It(Kt(e),Jt(e))},v.IMCSC=function(e){return e===!0||e===!1?a:J(st(e),it(e))?g:It("1",Jt(e))},v.IMCSCH=function(e){return e===!0||e===!1?a:J(st(e),it(e))?g:It("1",_n(e))},v.IMDIV=It,v.IMEXP=function(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);j=j==="i"||j==="j"?j:"i";let S=Math.exp(t);return pt(S*Math.cos(d),S*Math.sin(d),j)},v.IMLN=function(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.log(Math.sqrt(t*t+d*d)),Math.atan(d/t),j)},v.IMLOG10=function(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.log(Math.sqrt(t*t+d*d))/Math.log(10),Math.atan(d/t)/Math.log(10),j)},v.IMLOG2=function(e){let t=st(e),d=it(e);if(J(t,d))return a;let j=e.substring(e.length-1);return j=j==="i"||j==="j"?j:"i",pt(Math.log(Math.sqrt(t*t+d*d))/Math.log(2),Math.atan(d/t)/Math.log(2),j)},v.IMPOWER=function(e,t){if(J(t=V(t),st(e),it(e)))return a;let d=e.substring(e.length-1);d=d==="i"||d==="j"?d:"i";let j=Math.pow(an(e),t),S=ln(e);return pt(j*Math.cos(t*S),j*Math.sin(t*S),d)},v.IMPRODUCT=function(){let e=arguments[0];if(!arguments.length)return a;for(let t=1;t<arguments.length;t++){let d=st(e),j=it(e),S=st(arguments[t]),U=it(arguments[t]);if(J(d,j,S,U))return a;e=pt(d*S-j*U,d*U+j*S)}return e},v.IMREAL=st,v.IMSEC=function(e){return e===!0||e===!1||J(st(e),it(e))?a:It("1",Kt(e))},v.IMSECH=function(e){return J(st(e),it(e))?a:It("1",Tn(e))},v.IMSIN=Jt,v.IMSINH=_n,v.IMSQRT=function(e){if(J(st(e),it(e)))return a;let t=e.substring(e.length-1);t=t==="i"||t==="j"?t:"i";let d=Math.sqrt(an(e)),j=ln(e);return pt(d*Math.cos(j/2),d*Math.sin(j/2),t)},v.IMSUB=function(e,t){let d=st(e),j=it(e),S=st(t),U=it(t);if(J(d,j,S,U))return a;let Z=e.substring(e.length-1),le=t.substring(t.length-1),ye="i";return(Z==="j"||le==="j")&&(ye="j"),pt(d-S,j-U,ye)},v.IMSUM=function(){if(!arguments.length)return a;let e=P(arguments),t=e[0];for(let d=1;d<e.length;d++){let j=st(t),S=it(t),U=st(e[d]),Z=it(e[d]);if(J(j,S,U,Z))return a;t=pt(j+U,S+Z)}return t},v.IMTAN=function(e){return e===!0||e===!1||J(st(e),it(e))?a:It(Jt(e),Kt(e))},v.INDEX=function(e,t,d){let j=te(e,t,d);if(j)return j;if(!Array.isArray(e))return a;let S=e.length>0&&!Array.isArray(e[0]);return S&&!d?(d=t,t=1):(d=d||1,t=t||1),d<0||t<0?a:S&&t===1&&d<=e.length?e[d-1]:t<=e.length&&d<=e[t-1].length?e[t-1][d-1]:h},v.INFO=function(){throw new Error("INFO is not implemented")},v.INT=function(e){return(e=V(e))instanceof Error?e:Math.floor(e)},v.INTERCEPT=function(e,t){return J(e=je(e),t=je(t))?a:e.length!==t.length?b:z(0,e,t)},v.INTRATE=function(){throw new Error("INTRATE is not implemented")},v.IPMT=Dn,v.IRR=function(e,t){if(t=t||0,J(e=je(P(e)),t=V(t)))return a;let d=(We,Qe,tt)=>{let ot=tt+1,ht=We[0];for(let ct=1;ct<We.length;ct++)ht+=We[ct]/Math.pow(ot,(Qe[ct]-Qe[0])/365);return ht},j=(We,Qe,tt)=>{let ot=tt+1,ht=0;for(let ct=1;ct<We.length;ct++){let Mt=(Qe[ct]-Qe[0])/365;ht-=Mt*We[ct]/Math.pow(ot,Mt+1)}return ht},S=[],U=!1,Z=!1;for(let We=0;We<e.length;We++)S[We]=We===0?0:S[We-1]+365,e[We]>0&&(U=!0),e[We]<0&&(Z=!0);if(!U||!Z)return g;let le,ye,De,Ve=t=t===void 0?.1:t,Ze=!0;do De=d(e,S,Ve),le=Ve-De/j(e,S,Ve),ye=Math.abs(le-Ve),Ve=le,Ze=ye>1e-10&&Math.abs(De)>1e-10;while(Ze);return Ve},v.ISBLANK=function(e){return e===null},v.ISERR=mt,v.ISERROR=_t,v.ISEVEN=function(e){return!(1&Math.floor(Math.abs(e)))},v.ISFORMULA=function(){throw new Error("ISFORMULA is not implemented")},v.ISLOGICAL=Ut,v.ISNA=function(e){return e===b},v.ISNONTEXT=function(e){return typeof e!="string"},v.ISNUMBER=At,v.ISO=dt,v.ISODD=function(e){return!!(1&Math.floor(Math.abs(e)))},v.ISOWEEKNUM=kn,v.ISPMT=function(e,t,d,j){return J(e=V(e),t=V(t),d=V(d),j=V(j))?a:j*e*(t/d-1)},v.ISREF=function(){throw new Error("ISREF is not implemented")},v.ISTEXT=Wt,v.KURT=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=m.mean(e),d=e.length,j=0;for(let S=0;S<d;S++)j+=Math.pow(e[S]-t,4);return j/=Math.pow(m.stdev(e,!0),4),d*(d+1)/((d-1)*(d-2)*(d-3))*j-3*(d-1)*(d-1)/((d-2)*(d-3))},v.LARGE=ce,v.LCM=function(){let e=je(P(arguments));if(e instanceof Error)return e;for(var t,d,j,S,U=1;(j=e.pop())!==void 0;){if(j===0)return 0;for(;j>1;){if(j%2){for(t=3,d=Math.floor(Math.sqrt(j));t<=d&&j%t;t+=2);S=t<=d?t:j}else S=2;for(j/=S,U*=S,t=e.length;t;e[--t]%S==0&&(e[t]/=S)==1&&e.splice(t,1));}}return U},v.LEFT=function(e,t){return te(e,t)||(e=Oe(e),(t=V(t=t===void 0?1:t))instanceof Error||typeof e!="string"?a:e.substring(0,t))},v.LEN=function(e){return arguments.length===0?w:e instanceof Error?e:Array.isArray(e)?a:Oe(e).length},v.LINEST=me,v.LN=function(e){return(e=V(e))instanceof Error?e:e===0?g:Math.log(e)},v.LOG=function(e,t){return te(e=V(e),t=V(t))||(e===0||t===0?g:Math.log(e)/Math.log(t))},v.LOG10=function(e){return(e=V(e))instanceof Error?e:e===0?g:Math.log(e)/Math.log(10)},v.LOGEST=function(e,t){if(J(e=je(P(e)),t=je(P(t)))||e.length!==t.length)return a;for(let j=0;j<e.length;j++)e[j]=Math.log(e[j]);let d=me(e,t);return d[0]=Math.round(1e6*Math.exp(d[0]))/1e6,d[1]=Math.round(1e6*Math.exp(d[1]))/1e6,d},v.LOGINV=Sr,v.LOGNORM=fe,v.LOGNORMDIST=Or,v.LOGNORMINV=Br,v.LOOKUP=function(e,t,d){t=P(t),d=d?P(d):t;let j=typeof e=="number",S=b;for(let U=0;U<t.length;U++){if(t[U]===e)return d[U];if(j&&t[U]<=e||typeof t[U]=="string"&&t[U].localeCompare(e)<0)S=d[U];else if(j&&t[U]>e)return S}return S},v.LOWER=function(e){return arguments.length!==1?a:J(e=Oe(e))?e:e.toLowerCase()},v.MATCH=function(e,t,d){if(!e||!t||(arguments.length===2&&(d=1),!((t=P(t))instanceof Array))||d!==-1&&d!==0&&d!==1)return b;let j,S;for(let U=0;U<t.length;U++)if(d===1){if(t[U]===e)return U+1;t[U]<e&&(S?t[U]>S&&(j=U+1,S=t[U]):(j=U+1,S=t[U]))}else if(d===0){if(typeof e=="string"&&typeof t[U]=="string"){let Z=e.toLowerCase().replace(/\?/g,".").replace(/\*/g,".*").replace(/~/g,"\\");if(new RegExp("^"+Z+"$").test(t[U].toLowerCase()))return U+1}else if(t[U]===e)return U+1}else if(d===-1){if(t[U]===e)return U+1;t[U]>e&&(S?t[U]<S&&(j=U+1,S=t[U]):(j=U+1,S=t[U]))}return j||b},v.MAX=we,v.MAXA=function(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=B(e);return d=d.map((j=>j??0)),d.length===0?0:Math.max.apply(Math,d)},v.MDURATION=function(){throw new Error("MDURATION is not implemented")},v.MEDIAN=He,v.MID=function(e,t,d){if(t==null)return a;if(J(t=V(t),d=V(d))||typeof e!="string")return d;let j=t-1,S=j+d;return e.substring(j,S)},v.MIN=Be,v.MINA=function(){let e=P(arguments),t=te.apply(void 0,e);if(t)return t;let d=B(e);return d=d.map((j=>j??0)),d.length===0?0:Math.min.apply(Math,d)},v.MINUTE=function(e){return(e=ke(e))instanceof Error?e:e.getMinutes()},v.MIRR=function(e,t,d){if(J(e=je(P(e)),t=V(t),d=V(d)))return a;let j=e.length,S=[],U=[];for(let ye=0;ye<j;ye++)e[ye]<0?S.push(e[ye]):U.push(e[ye]);let Z=-fn(d,U)*Math.pow(1+d,j-1),le=fn(t,S)*(1+t);return Math.pow(Z/le,1/(j-1))-1},v.MMULT=function(e,t){return!Array.isArray(e)||!Array.isArray(t)||e.some((d=>!d.length))||t.some((d=>!d.length))||ie(e).some((d=>typeof d!="number"))||ie(t).some((d=>typeof d!="number"))||e[0].length!==t.length?a:Array(e.length).fill(0).map((()=>Array(t[0].length).fill(0))).map(((d,j)=>d.map(((S,U)=>e[j].reduce(((Z,le,ye)=>Z+le*t[ye][U]),0)))))},v.MOD=function(e,t){let d=te(e=V(e),t=V(t));if(d)return d;if(t===0)return l;let j=Math.abs(e%t);return j=e<0?t-j:j,t>0?j:-j},v.MODE=Fe,v.MODEMULT=Rr,v.MODESNGL=zr,v.MONTH=function(e){return(e=ke(e))instanceof Error?e:e.getMonth()+1},v.MROUND=function(e,t){return te(e=V(e),t=V(t))||(e*t==0?0:e*t<0?g:Math.round(e/t)*t)},v.MULTINOMIAL=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=0,d=1;for(let j=0;j<e.length;j++)t+=e[j],d*=Xe(e[j]);return Xe(t)/d},v.MUNIT=function(e){return arguments.length>1?b:!(e=parseInt(e))||e<=0?a:Array(e).fill(0).map((()=>Array(e).fill(0))).map(((t,d)=>(t[d]=1,t)))},v.N=function(e){return At(e)?e:e instanceof Date?e.getTime():e===!0?1:e===!1?0:_t(e)?e:0},v.NA=function(){return b},v.NEGBINOM=Ke,v.NEGBINOMDIST=Hr,v.NETWORKDAYS=Gt,v.NETWORKDAYSINTL=Fr,v.NOMINAL=function(e,t){return J(e=V(e),t=V(t))?a:e<=0||t<1?g:(t=parseInt(t,10),(Math.pow(e+1,1/t)-1)*t)},v.NORM=Ge,v.NORMDIST=Pr,v.NORMINV=Vr,v.NORMSDIST=Ur,v.NORMSINV=Wr,v.NOT=function(e){return typeof e=="string"?a:e instanceof Error?e:!e},v.NOW=function(){return new Date},v.NPER=function(e,t,d,j,S){if(S=S===void 0?0:S,j=j===void 0?0:j,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S)))return a;if(e===0)return-(d+j)/t;{let U=t*(1+e*S)-j*e,Z=d*e+t*(1+e*S);return Math.log(U/Z)/Math.log(1+e)}},v.NPV=fn,v.NUMBERVALUE=function(e,t,d){return typeof(e=Me(e)?e:"")=="number"?e:typeof e!="string"?b:(t=t===void 0?".":t,d=d===void 0?",":d,Number(e.replace(t,".").replace(d,"")))},v.OCT2BIN=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=!(e.length!==10||e.substring(0,1)!=="7"),j=d?parseInt(e,8)-1073741824:parseInt(e,8);if(j<-512||j>511)return g;if(d)return"1"+gt("0",9-(512+j).toString(2).length)+(512+j).toString(2);let S=j.toString(2);return t===void 0?S:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=S.length?gt("0",t-S.length)+S:g},v.OCT2DEC=function(e){if(!/^[0-7]{1,10}$/.test(e))return g;let t=parseInt(e,8);return t>=536870912?t-1073741824:t},v.OCT2HEX=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return g;let d=parseInt(e,8);if(d>=536870912)return"ff"+(d+3221225472).toString(16);let j=d.toString(16);return t===void 0?j:isNaN(t)?a:t<0?g:(t=Math.floor(t))>=j.length?gt("0",t-j.length)+j:g},v.ODD=function(e){if((e=V(e))instanceof Error)return e;let t=Math.ceil(Math.abs(e));return t=1&t?t:t+1,e>=0?t:-t},v.ODDFPRICE=function(){throw new Error("ODDFPRICE is not implemented")},v.ODDFYIELD=function(){throw new Error("ODDFYIELD is not implemented")},v.ODDLPRICE=function(){throw new Error("ODDLPRICE is not implemented")},v.ODDLYIELD=function(){throw new Error("ODDLYIELD is not implemented")},v.OR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=!1),e[d]&&(t=!0))}return t},v.PDURATION=function(e,t,d){return J(e=V(e),t=V(t),d=V(d))?a:e<=0?g:(Math.log(d)-Math.log(t))/Math.log(1+e)},v.PEARSON=ve,v.PERCENTILE=ue,v.PERCENTILEEXC=Yr,v.PERCENTILEINC=qr,v.PERCENTRANK=Ae,v.PERCENTRANKEXC=Gr,v.PERCENTRANKINC=Zr,v.PERMUT=function(e,t){return J(e=V(e),t=V(t))?a:Xe(e)/Xe(e-t)},v.PERMUTATIONA=function(e,t){return J(e=V(e),t=V(t))?a:Math.pow(e,t)},v.PHI=function(e){return(e=V(e))instanceof Error?a:Math.exp(-.5*e*e)/2.5066282746310002},v.PI=function(){return Math.PI},v.PMT=zt,v.POISSON=W,v.POISSONDIST=Xr,v.POWER=ut,v.PPMT=function(e,t,d,j,S,U){return S=S||0,U=U||0,J(e=V(e),d=V(d),j=V(j),S=V(S),U=V(U))?a:zt(e,d,j,S,U)-Dn(e,t,d,j,S,U)},v.PRICE=function(){throw new Error("PRICE is not implemented")},v.PRICEDISC=function(e,t,d,j,S){if(J(e=ke(e),t=ke(t),d=V(d),j=V(j),S=(S=V(S))||0))return a;if(d<=0||j<=0)return g;if(e>=t)return a;let U,Z;switch(S){case 0:U=360,Z=kt(e,t,!1);break;case 1:case 3:U=365,Z=Rt(e,t,"D");break;case 2:U=360,Z=Rt(e,t,"D");break;case 4:U=360,Z=kt(e,t,!0);break;default:return g}return j-d*j*Z/U},v.PRICEMAT=function(){throw new Error("PRICEMAT is not implemented")},v.PROB=function(e,t,d,j){if(d===void 0)return 0;if(j=j===void 0?d:j,J(e=je(P(e)),t=je(P(t)),d=V(d),j=V(j)))return a;if(d===j)return e.indexOf(d)>=0?t[e.indexOf(d)]:0;let S=e.sort(((le,ye)=>le-ye)),U=S.length,Z=0;for(let le=0;le<U;le++)S[le]>=d&&S[le]<=j&&(Z+=t[e.indexOf(S[le])]);return Z},v.PRODUCT=jt,v.PRONETIC=function(){throw new Error("PRONETIC is not implemented")},v.PROPER=function(e){return J(e)?e:isNaN(e)&&typeof e=="number"?a:(e=Oe(e)).replace(/\w\S*/g,(t=>t.charAt(0).toUpperCase()+t.substr(1).toLowerCase()))},v.PV=function(e,t,d,j,S){return j=j||0,S=S||0,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S))?a:e===0?-d*t-j:((1-Math.pow(1+e,t))/e*d*(1+e*S)-j)/Math.pow(1+e,t)},v.QUARTILE=K,v.QUARTILEEXC=Kr,v.QUARTILEINC=Jr,v.QUOTIENT=function(e,t){return te(e=V(e),t=V(t))||parseInt(e/t,10)},v.RADIANS=function(e){return(e=V(e))instanceof Error?e:e*Math.PI/180},v.RAND=function(){return Math.random()},v.RANDBETWEEN=function(e,t){return te(e=V(e),t=V(t))||e+Math.ceil((t-e+1)*Math.random())-1},v.RANK=N,v.RANKAVG=Qr,v.RANKEQ=$r,v.RATE=function(e,t,d,j,S,U){if(U=U===void 0?.01:U,j=j===void 0?0:j,S=S===void 0?0:S,J(e=V(e),t=V(t),d=V(d),j=V(j),S=V(S),U=V(U)))return a;let Z=1e-10,le=U;S=S?1:0;for(let ye=0;ye<20;ye++){if(le<=-1)return g;let De,Ve,Ze;if(Math.abs(le)<Z?De=d*(1+e*le)+t*(1+le*S)*e+j:(Ve=Math.pow(1+le,e),De=d*Ve+t*(1/le+S)*(Ve-1)+j),Math.abs(De)<Z)return le;if(Math.abs(le)<Z)Ze=d*e+t*S*e;else{Ve=Math.pow(1+le,e);let We=e*Math.pow(1+le,e-1);Ze=d*We+t*(1/le+S)*We+t*(-1/(le*le))*(Ve-1)}le-=De/Ze}return le},v.RECEIVED=function(){throw new Error("RECEIVED is not implemented")},v.REPLACE=function(e,t,d,j){return J(t=V(t),d=V(d))||typeof e!="string"||typeof j!="string"?a:e.substr(0,t-1)+j+e.substr(t-1+d)},v.REPT=gt,v.RIGHT=function(e,t){return te(e,t)||(e=Oe(e),(t=V(t=t===void 0?1:t))instanceof Error?t:e.substring(e.length-t))},v.ROMAN=function(e){if((e=V(e))instanceof Error)return e;let t=String(e).split(""),d=["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM","","X","XX","XXX","XL","L","LX","LXX","LXXX","XC","","I","II","III","IV","V","VI","VII","VIII","IX"],j="",S=3;for(;S--;)j=(d[+t.pop()+10*S]||"")+j;return new Array(+t.join("")+1).join("M")+j},v.ROUND=vt,v.ROUNDDOWN=function(e,t){return te(e=V(e),t=V(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROUNDUP=function(e,t){return te(e=V(e),t=V(t))||(e>0?1:-1)*Math.ceil(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.ROW=function(e,t){return arguments.length!==2?b:t<0?g:e instanceof Array&&typeof t=="number"?e.length!==0?m.row(e,t):void 0:a},v.ROWS=function(e){return arguments.length!==1?b:e instanceof Array?e.length===0?0:m.rows(e):a},v.RRI=function(e,t,d){return J(e=V(e),t=V(t),d=V(d))?a:e===0||t===0?g:Math.pow(d/t,1/e)-1},v.RSQ=function(e,t){return J(e=je(P(e)),t=je(P(t)))?a:Math.pow(ve(e,t),2)},v.SEARCH=function(e,t,d){let j;return typeof e!="string"||typeof t!="string"?a:(d=d===void 0?0:d,j=t.toLowerCase().indexOf(e.toLowerCase(),d-1)+1,j===0?a:j)},v.SEC=function(e){return(e=V(e))instanceof Error?e:1/Math.cos(e)},v.SECH=function(e){return(e=V(e))instanceof Error?e:2/(Math.exp(e)+Math.exp(-e))},v.SECOND=function(e){return(e=ke(e))instanceof Error?e:e.getSeconds()},v.SERIESSUM=function(e,t,d,j){if(J(e=V(e),t=V(t),d=V(d),j=je(j)))return a;let S=j[0]*Math.pow(e,t);for(let U=1;U<j.length;U++)S+=j[U]*Math.pow(e,t+U*d);return S},v.SHEET=function(){throw new Error("SHEET is not implemented")},v.SHEETS=function(){throw new Error("SHEETS is not implemented")},v.SIGN=function(e){return(e=V(e))instanceof Error?e:e<0?-1:e===0?0:1},v.SIN=function(e){return(e=V(e))instanceof Error?e:Math.sin(e)},v.SINH=function(e){return(e=V(e))instanceof Error?e:(Math.exp(e)-Math.exp(-e))/2},v.SKEW=O,v.SKEWP=eo,v.SLN=function(e,t,d){return J(e=V(e),t=V(t),d=V(d))?a:d===0?g:(e-t)/d},v.SLOPE=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=m.mean(t),j=m.mean(e),S=t.length,U=0,Z=0;for(let le=0;le<S;le++)U+=(t[le]-d)*(e[le]-j),Z+=Math.pow(t[le]-d,2);return U/Z},v.SMALL=G,v.SORT=function(e,t=1,d=1,j=!1){if(!e||!Array.isArray(e))return b;if(e.length===0)return 0;if(!(t=V(t))||t<1||(d=V(d))!==1&&d!==-1)return a;if(typeof(j=pe(j))!="boolean")return u;let S=le=>le.sort(((ye,De)=>(ye=Oe(ye[t-1]),De=Oe(De[t-1]),d===1?ye<De?-1*d:d:ye>De?d:-1*d))),U=Y(e),Z=j?be(U):U;return t>=1&&t<=Z[0].length?j?be(S(Z)):S(Z):a},v.SQRT=function(e){return(e=V(e))instanceof Error?e:e<0?g:Math.sqrt(e)},v.SQRTPI=function(e){return(e=V(e))instanceof Error?e:Math.sqrt(e*Math.PI)},v.STANDARDIZE=function(e,t,d){return J(e=V(e),t=V(t),d=V(d))?a:(e-t)/d},v.STDEV=ge,v.STDEVA=function(){let e=Le.apply(this,arguments);return Math.sqrt(e)},v.STDEVP=to,v.STDEVPA=function(){let e=_e.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=g),t},v.STDEVS=no,v.STEYX=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=m.mean(t),j=m.mean(e),S=t.length,U=0,Z=0,le=0;for(let ye=0;ye<S;ye++)U+=Math.pow(e[ye]-j,2),Z+=(t[ye]-d)*(e[ye]-j),le+=Math.pow(t[ye]-d,2);return Math.sqrt((U-Z*Z/le)/(S-2))},v.SUBSTITUTE=function(e,t,d,j){if(arguments.length<3)return b;if(e&&t){if(j===void 0)return e.split(t).join(d);{if(j=Math.floor(Number(j)),Number.isNaN(j)||j<=0)return a;let S=0,U=0;for(;S>-1&&e.indexOf(t,S)>-1;)if(S=e.indexOf(t,S+1),U++,S>-1&&U===j)return e.substring(0,S)+d+e.substring(S+t.length);return e}}return e},v.SUBTOTAL=function(e,t){if((e=V(e))instanceof Error)return e;switch(e){case 1:case 101:return Et(t);case 2:case 102:return D(t);case 3:case 103:return p(t);case 4:case 104:return we(t);case 5:case 105:return Be(t);case 6:case 106:return jt(t);case 7:case 107:return ge.S(t);case 8:case 108:return ge.P(t);case 9:case 109:return yt(t);case 10:case 110:return X.S(t);case 11:case 111:return X.P(t)}},v.SUM=yt,v.SUMIF=function(e,t,d){if(e=P(e),d=d?P(d):e,e instanceof Error)return e;if(t==null||t instanceof Error)return 0;let j=0,S=t==="*",U=S?null:rt(t+"");for(let Z=0;Z<e.length;Z++){let le=e[Z],ye=d[Z];if(S)j+=le;else{let De=[Je(le,ze)].concat(U);j+=at(De)?ye:0}}return j},v.SUMIFS=function(){let e=I(arguments),t=je(P(e.shift()));if(t instanceof Error)return t;let d=e,j=d.length/2;for(let U=0;U<j;U++)d[2*U]=P(d[2*U]);let S=0;for(let U=0;U<t.length;U++){let Z=!1;for(let le=0;le<j;le++){let ye=d[2*le][U],De=d[2*le+1],Ve=!1;if(De===void 0||De==="*")Ve=!0;else{let Ze=rt(De+""),We=[Je(ye,ze)].concat(Ze);Ve=at(We)}if(!Ve){Z=!1;break}Z=!0}Z&&(S+=t[U])}return S},v.SUMPRODUCT=function(){if(!arguments||arguments.length===0)return a;let e=arguments.length+1,t,d,j,S,U=0;for(let Z=0;Z<arguments[0].length;Z++)if(arguments[0][Z]instanceof Array)for(let le=0;le<arguments[0][Z].length;le++){for(t=1,d=1;d<e;d++){let ye=arguments[d-1][Z][le];if(ye instanceof Error)return ye;if(S=V(ye),S instanceof Error)return S;t*=S}U+=t}else{for(t=1,d=1;d<e;d++){let le=arguments[d-1][Z];if(le instanceof Error)return le;if(j=V(le),j instanceof Error)return j;t*=j}U+=t}return U},v.SUMSQ=function(){let e=je(P(arguments));if(e instanceof Error)return e;let t=0,d=e.length;for(let j=0;j<d;j++)t+=At(e[j])?e[j]*e[j]:0;return t},v.SUMX2MY2=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=0;for(let j=0;j<e.length;j++)d+=e[j]*e[j]-t[j]*t[j];return d},v.SUMX2PY2=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=0;e=je(P(e)),t=je(P(t));for(let j=0;j<e.length;j++)d+=e[j]*e[j]+t[j]*t[j];return d},v.SUMXMY2=function(e,t){if(J(e=je(P(e)),t=je(P(t))))return a;let d=0;e=P(e),t=P(t);for(let j=0;j<e.length;j++)d+=Math.pow(e[j]-t[j],2);return d},v.SWITCH=function(){let e;if(arguments.length>0){let t=arguments[0],d=arguments.length-1,j=Math.floor(d/2),S=!1,U=d%2!=0,Z=d%2==0?null:arguments[arguments.length-1];if(j){for(let le=0;le<j;le++)if(t===arguments[2*le+1]){e=arguments[2*le+2],S=!0;break}}S||(e=U?Z:b)}else e=a;return e},v.SYD=function(e,t,d,j){return J(e=V(e),t=V(t),d=V(d),j=V(j))?a:d===0||j<1||j>d?g:(e-t)*(d-(j=parseInt(j,10))+1)*2/(d*(d+1))},v.T=function(e){return e instanceof Error||typeof e=="string"?e:""},v.TAN=function(e){return(e=V(e))instanceof Error?e:Math.tan(e)},v.TANH=function(e){if((e=V(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},v.TBILLEQ=function(e,t,d){return J(e=ke(e),t=ke(t),d=V(d))?a:d<=0||e>t||t-e>31536e6?g:365*d/(360-d*kt(e,t,!1))},v.TBILLPRICE=function(e,t,d){return J(e=ke(e),t=ke(t),d=V(d))?a:d<=0||e>t||t-e>31536e6?g:100*(1-d*kt(e,t,!1)/360)},v.TBILLYIELD=function(e,t,d){return J(e=ke(e),t=ke(t),d=V(d))?a:d<=0||e>t||t-e>31536e6?g:360*(100-d)/(d*kt(e,t,!1))},v.TDIST=ro,v.TDISTRT=oo,v.TEXT=function(e,t){if(e===void 0||e instanceof Error||t instanceof Error)return b;if(t==null)return"";if(typeof t=="number")return String(t);if(typeof t!="string")return a;let d=t.startsWith("$")?"$":"",j=t.endsWith("%");return j&&(e*=100),e=(e=Nn(e,(t=t.replace(/%/g,"").replace(/\$/g,"")).split(".")[1].match(/0/g).length,!t.includes(","))).startsWith("-")?"-"+d+(e=e.replace("-","")):d+e,j&&(e+="%"),e},v.TEXTJOIN=function(e,t,...d){if(typeof t!="boolean"&&(t=pe(t)),arguments.length<3)return b;e=e??"";let j=P(d),S=t?j.filter((U=>U)):j;if(Array.isArray(e)){e=P(e);let U=S.map((le=>[le])),Z=0;for(let le=0;le<U.length-1;le++)U[le].push(e[Z]),Z++,Z===e.length&&(Z=0);return S=P(U),S.join("")}return S.join(e)},v.TIME=function(e,t,d){return J(e=V(e),t=V(t),d=V(d))?a:e<0||t<0||d<0?g:(3600*e+60*t+d)/86400},v.TIMEVALUE=function(e){return(e=ke(e))instanceof Error?e:(3600*e.getHours()+60*e.getMinutes()+e.getSeconds())/86400},v.TINV=io,v.TODAY=function(){return qt(new Date)},v.TRANSPOSE=function(e){return e?be(Y(e)):b},v.TREND=function(e,t,d){if(J(e=je(P(e)),t=je(P(t)),d=je(P(d))))return a;let j=me(e,t),S=j[0],U=j[1],Z=[];return d.forEach((le=>{Z.push(S*le+U)})),Z},v.TRIM=function(e){return(e=Oe(e))instanceof Error?e:e.replace(/\s+/g," ").trim()},v.TRIMMEAN=function(e,t){if(J(e=je(P(e)),t=V(t)))return a;let d=qe(e.length*t,2)/2;return m.mean((S=(S=d)||1,(j=oe(e.sort(((U,Z)=>U-Z)),d))&&typeof j.slice=="function"?j.slice(0,j.length-S):j));var j,S},v.TRUE=function(){return!0},v.TRUNC=function(e,t){return te(e=V(e),t=V(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},v.TTEST=so,v.TYPE=function(e){return At(e)?1:Wt(e)?2:Ut(e)?4:_t(e)?16:Array.isArray(e)?64:void 0},v.UNICHAR=or,v.UNICODE=ir,v.UNIQUE=St,v.UPPER=function(e){return(e=Oe(e))instanceof Error?e:e.toUpperCase()},v.VALUE=function(e){let t=te(e);if(t)return t;if(typeof e=="number")return e;if(Me(e)||(e=""),typeof e!="string")return a;let d=/(%)$/.test(e)||/^(%)/.test(e);if((e=(e=(e=e.replace(/^[^0-9-]{0,3}/,"")).replace(/[^0-9]{0,3}$/,"")).replace(/[ ,]/g,""))==="")return 0;let j=Number(e);return isNaN(j)?a:(j=j||0,d&&(j*=.01),j)},v.VAR=X,v.VARA=Le,v.VARP=ao,v.VARPA=_e,v.VARS=lo,v.VDB=function(){throw new Error("VDB is not implemented")},v.VLOOKUP=Ot,v.WEEKDAY=function(e,t){if((e=ke(e))instanceof Error)return e;t===void 0&&(t=1);let d=e.getDay();return nr[t][d]},v.WEEKNUM=function(e,t){if((e=ke(e))instanceof Error)return e;if(t===void 0&&(t=1),t===21)return kn(e);let d=et[t],j=new Date(e.getFullYear(),0,1),S=j.getDay()<d?1:0;return j-=24*Math.abs(j.getDay()-d)*60*60*1e3,Math.floor((e-j)/864e5/7+1)+S},v.WEIBULL=Q,v.WEIBULLDIST=co,v.WORKDAY=Zt,v.WORKDAYINTL=uo,v.XIRR=function(e,t,d){if(J(e=je(P(e)),t=Pe(P(t)),d=V(d)))return a;let j=(We,Qe,tt)=>{let ot=tt+1,ht=We[0];for(let ct=1;ct<We.length;ct++)ht+=We[ct]/Math.pow(ot,Lt(Qe[ct],Qe[0])/365);return ht},S=(We,Qe,tt)=>{let ot=tt+1,ht=0;for(let ct=1;ct<We.length;ct++){let Mt=Lt(Qe[ct],Qe[0])/365;ht-=Mt*We[ct]/Math.pow(ot,Mt+1)}return ht},U=!1,Z=!1;for(let We=0;We<e.length;We++)e[We]>0&&(U=!0),e[We]<0&&(Z=!0);if(!U||!Z)return g;let le,ye,De,Ve=d=d||.1,Ze=!0;do De=j(e,t,Ve),le=Ve-De/S(e,t,Ve),ye=Math.abs(le-Ve),Ve=le,Ze=ye>1e-10&&Math.abs(De)>1e-10;while(Ze);return Ve},v.XNPV=function(e,t,d){if(J(e=V(e),t=je(P(t)),d=Pe(P(d))))return a;let j=0;for(let S=0;S<t.length;S++)j+=t[S]/Math.pow(1+e,Lt(d[S],d[0])/365);return j},v.XOR=function(){let e=P(arguments),t=a;for(let d=0;d<e.length;d++){if(e[d]instanceof Error)return e[d];e[d]!==void 0&&e[d]!==null&&typeof e[d]!="string"&&(t===a&&(t=0),e[d]&&t++)}return t===a?t:!!(1&Math.floor(Math.abs(t)))},v.YEAR=function(e){return(e=ke(e))instanceof Error?e:e.getFullYear()},v.YEARFRAC=nn,v.YIELD=function(){throw new Error("YIELD is not implemented")},v.YIELDDISC=function(){throw new Error("YIELDDISC is not implemented")},v.YIELDMAT=function(){throw new Error("YIELDMAT is not implemented")},v.Z=de,v.ZTEST=fo,v.utils=po}},r={};function c(T){var v=r[T];if(v!==void 0)return v.exports;var o=r[T]={exports:{}};return f[T].call(o.exports,o,o.exports,c),o.exports}c.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})();var E=c(960);n=E})(),n}))});var Pn=hn((exports,module)=>{!jSuites&&typeof pn=="function"&&(jSuites=Hn());var jSuites;!formula&&typeof pn=="function"&&(formula=Fn());var formula;(function(n,f){typeof exports=="object"&&typeof module<"u"?module.exports=f():typeof define=="function"&&define.amd?define(f):n.jspreadsheet=f()})(exports,(function(){var jspreadsheet;return(function(){"use strict";var __webpack_modules__={805:function(n,f){let r=function(T){let v=this,o=[];for(let m=0;m<T.length;m++){let A=T[m].x,_=T[m].y,l=v.options.columns[A].name?v.options.columns[A].name:A;o[_]||(o[_]={row:_,data:{}}),o[_].data[l]=T[m].value}return o.filter((function(m){return m!=null}))},c=function(T,v){let o=this,m=E.call(o.parent,"onbeforesave",o.parent,o,v);if(m)v=m;else if(m===!1)return!1;jSuites.ajax({url:T,method:"POST",dataType:"json",data:{data:JSON.stringify(v)},success:function(A){E.call(o,"onsave",o.parent,o,v)}})},E=function(T){let v=this,o=null,m=v.parent?v.parent:v;if(!m.ignoreEvents&&(typeof m.config.onevent=="function"&&(o=m.config.onevent.apply(this,arguments)),typeof m.config[T]=="function"&&(o=m.config[T].apply(this,Array.prototype.slice.call(arguments,1))),typeof m.plugins=="object")){let A=Object.keys(m.plugins);for(let _=0;_<A.length;_++){let l=A[_],a=m.plugins[l];typeof a.onevent=="function"&&(o=a.onevent.apply(this,arguments))}}if(T=="onafterchanges"){let A=arguments;if(typeof m.plugins=="object"&&Object.entries(m.plugins).forEach((function([,_]){typeof _.persistence=="function"&&_.persistence(v,"setValue",{data:A[2]})})),v.options.persistence){let _=v.options.persistence==1?v.options.url:v.options.persistence,l=r.call(v,arguments[2]);c.call(v,_,l)}}return o};f.A=E},829:function(n,f,r){r.d(f,{F8:function(){return v},N$:function(){return T},dr:function(){return o}});var c=r(530),E=r(657);let T=function(m){let A=this;if(A.options.filters){m=parseInt(m),A.resetSelection();let _=[];if(A.options.columns[m].type=="checkbox")_.push({id:"true",name:"True"}),_.push({id:"false",name:"False"});else{let h=[],u=!1;for(let b=0;b<A.options.data.length;b++){let w=A.options.data[b][m],C=A.records[b][m].element.innerHTML;w&&C?h[w]=C:u=!0}let g=Object.keys(h);_=[];for(let b=0;b<g.length;b++)_.push({id:g[b],name:h[g[b]]});u&&_.push({value:"",id:"",name:"(Blanks)"})}let l=document.createElement("div");A.filter.children[m+1].innerHTML="",A.filter.children[m+1].appendChild(l),A.filter.children[m+1].style.paddingLeft="0px",A.filter.children[m+1].style.paddingRight="0px",A.filter.children[m+1].style.overflow="initial";let a={data:_,multiple:!0,autocomplete:!0,opened:!0,value:A.filters[m]!==void 0?A.filters[m]:null,width:"100%",position:A.options.tableOverflow==1||A.parent.config.fullscreen==1,onclose:function(h){o.call(A),A.filters[m]=h.dropdown.getValue(!0),A.filter.children[m+1].innerHTML=h.dropdown.getText(),A.filter.children[m+1].style.paddingLeft="",A.filter.children[m+1].style.paddingRight="",A.filter.children[m+1].style.overflow="",v.call(A,m),E.G9.call(A)}};jSuites.dropdown(l,a)}else console.log("Jspreadsheet: filters not enabled.")},v=function(m){let A=this;if(!m)for(let a=0;a<A.filter.children.length;a++)A.filters[a]&&(m=a);let _=function(a,h,u){for(let g=0;g<a.length;g++){let b=""+A.options.data[u][h],w=""+A.records[u][h].element.innerHTML;if(a[g]==b||a[g]==w)return!0}return!1},l=A.filters[m];A.results=[];for(let a=0;a<A.options.data.length;a++)_(l,m,a)&&A.results.push(a);A.results.length||(A.results=null),c.hG.call(A)},o=function(){let m=this;if(m.options.filters)for(let A=0;A<m.filter.children.length;A++)m.filter.children[A].innerHTML="&nbsp;",m.filters[A]=null;m.results=null,c.hG.call(m)}},160:function(n,f,r){r.d(f,{e:function(){return E}});var c=r(530);let E=function(T){let v=this;if(T&&(v.options.footers=T),v.options.footers){v.tfoot||(v.tfoot=document.createElement("tfoot"),v.table.appendChild(v.tfoot));for(let o=0;o<v.options.footers.length;o++){let m;if(v.tfoot.children[o])m=v.tfoot.children[o];else{m=document.createElement("tr");let A=document.createElement("td");m.appendChild(A),v.tfoot.appendChild(m)}for(let A=0;A<v.headers.length;A++){let _;if(v.options.footers[o][A]||(v.options.footers[o][A]=""),v.tfoot.children[o].children[A+1])_=v.tfoot.children[o].children[A+1];else{_=document.createElement("td"),m.appendChild(_);let l=v.options.columns[A].align||v.options.defaultColAlign||"center";_.style.textAlign=l}_.textContent=c.$x.call(v,+v.records.length+A,o,v.options.footers[o][A]),_.style.display=v.cols[A].colElement.style.display}}}}},296:function(n,f,r){r.d(f,{w:function(){return c}});let c=function(){let E=this,T=0;if(E.options.freezeColumns>0)for(let v=0;v<E.options.freezeColumns;v++){let o;o=E.options.columns&&E.options.columns[v]&&E.options.columns[v].width!==void 0?parseInt(E.options.columns[v].width):E.options.defaultColWidth!==void 0?parseInt(E.options.defaultColWidth):100,T+=o}return T}},978:function(n,f,r){r.r(f),r.d(f,{createFromTable:function(){return l},getCaretIndex:function(){return E},getCellNameFromCoords:function(){return o},getColumnName:function(){return v},getCoordsFromCellName:function(){return m},getCoordsFromRange:function(){return A},invert:function(){return T},parseCSV:function(){return _}});var c=r(689);let E=function(a){let h;h=this.config.root?this.config.root:window;let u=0,g=h.getSelection();if(g&&g.rangeCount!==0){let b=g.getRangeAt(0),w=b.cloneRange();w.selectNodeContents(a),w.setEnd(b.endContainer,b.endOffset),u=w.toString().length}return u},T=function(a){let h=[],u=Object.keys(a);for(let g=0;g<u.length;g++)h[a[u[g]]]=u[g];return h},v=function(a){let h,u=a+1,g="";for(;u>0;)h=(u-1)%26,g=String.fromCharCode(65+h).toString()+g,u=parseInt((u-h)/26);return g},o=function(a,h){return v(parseInt(a))+(parseInt(h)+1)},m=function(a){let h=/^[a-zA-Z]+/.exec(a);if(h){let u=0;for(let b=0;b<h[0].length;b++)u+=parseInt(h[0].charCodeAt(b)-64)*Math.pow(26,h[0].length-1-b);u--,u<0&&(u=0);let g=parseInt(/[0-9]+$/.exec(a))||null;return g>0&&g--,[u,g]}},A=function(a){let[h,u]=a.split(":");return[...m(h),...m(u)]},_=function(a,h){h=h||",",a=a.replace(/\r?\n$|\r$|\n$/g,"");let u=[],g=!1,b=0,w=0,C=0;for(let L=0;L<a.length;L++){let I=a[L],M=a[L+1];u[w]=u[w]||[],u[w][C]=u[w][C]||"",I=='"'&&g&&M=='"'?(u[w][C]+=I,++L):I!='"'?I!=h||g?I!="\r"||M!=`
`||g?I==`
`&&!g||I=="\r"&&!g?(++w,b=Math.max(b,C),C=0):u[w][C]+=I:(++w,b=Math.max(b,C),C=0,++L):++C:g=!g}return u.forEach(((L,I)=>{for(let M=L.length;M<=b;M++)L.push("")})),u},l=function(a,h){if(a.tagName=="TABLE"){h||(h={}),h.columns=[],h.data=[];let u=a.querySelectorAll("colgroup > col");if(u.length)for(let P=0;P<u.length;P++){let ie=u[P].style.width;ie||(ie=u[P].getAttribute("width")),ie&&(h.columns[P]||(h.columns[P]={}),h.columns[P].width=ie)}let g=function(P,ie){let he=P.getBoundingClientRect(),oe=he.width>50?he.width:50;h.columns[ie]||(h.columns[ie]={}),P.getAttribute("data-celltype")?h.columns[ie].type=P.getAttribute("data-celltype"):h.columns[ie].type="text",h.columns[ie].width=oe+"px",h.columns[ie].title=P.innerHTML,P.style.textAlign&&(h.columns[ie].align=P.style.textAlign),(he=P.getAttribute("name"))&&(h.columns[ie].name=he),(he=P.getAttribute("id"))&&(h.columns[ie].id=he),(he=P.getAttribute("data-mask"))&&(h.columns[ie].mask=he)},b=[],w=a.querySelectorAll(":scope > thead > tr");if(w.length){for(let P=0;P<w.length-1;P++){let ie=[];for(let he=0;he<w[P].children.length;he++){let oe={title:w[P].children[he].textContent,colspan:w[P].children[he].getAttribute("colspan")||1};ie.push(oe)}b.push(ie)}w=w[w.length-1].children;for(let P=0;P<w.length;P++)g(w[P],P)}let C=0,L={},I={},M={},B={},Y=a.querySelectorAll(":scope > tr, :scope > tbody > tr");for(let P=0;P<Y.length;P++)if(h.data[C]=[],h.parseTableFirstRowAsHeader!=1||w.length||P!=0){for(let ie=0;ie<Y[P].children.length;ie++){let he=Y[P].children[ie].getAttribute("data-formula");he?he.substr(0,1)!="="&&(he="="+he):he=Y[P].children[ie].innerHTML,h.data[C].push(he);let oe=(0,c.t3)([ie,P]),be=Y[P].children[ie].getAttribute("class");be&&(B[oe]=be);let se=parseInt(Y[P].children[ie].getAttribute("colspan"))||0,te=parseInt(Y[P].children[ie].getAttribute("rowspan"))||0;(se||te)&&(L[oe]=[se||1,te||1]),Y[P].children[ie].style&&Y[P].children[ie].style.display=="none"&&(Y[P].children[ie].style.display="");let J=Y[P].children[ie].getAttribute("style");J&&(M[oe]=J),Y[P].children[ie].classList.contains("styleBold")&&(M[oe]?M[oe]+="; font-weight:bold;":M[oe]="font-weight:bold;")}Y[P].style&&Y[P].style.height&&(I[P]={height:Y[P].style.height}),C++}else for(let ie=0;ie<Y[P].children.length;ie++)g(Y[P].children[ie],ie);if(Object.keys(b).length>0&&(h.nestedHeaders=b),Object.keys(M).length>0&&(h.style=M),Object.keys(L).length>0&&(h.mergeCells=L),Object.keys(I).length>0&&(h.rows=I),Object.keys(B).length>0&&(h.classes=B),Y=a.querySelectorAll("tfoot tr"),Y.length){let P=[];for(let ie=0;ie<Y.length;ie++){let he=[];for(let oe=0;oe<Y[ie].children.length;oe++)he.push(Y[ie].children[oe].textContent);P.push(he)}Object.keys(P).length>0&&(h.footers=P)}if(h.parseTableAutoCellType==1){let P=[];for(let ie=0;ie<h.columns.length;ie++){let he=!0,oe=!0;P[ie]=[];for(let se=0;se<h.data.length;se++){let te=h.data[se][ie];P[ie][te]||(P[ie][te]=0),P[ie][te]++,te.length>25&&(he=!1),te.length==10&&te.substr(4,1)=="-"&&te.substr(7,1)=="-"||(oe=!1)}let be=Object.keys(P[ie]).length;oe?h.columns[ie].type="calendar":he==1&&be>1&&be<=parseInt(.1*h.data.length)&&(h.columns[ie].type="dropdown",h.columns[ie].source=Object.keys(P[ie]))}}return h}console.log("Element is not a table")}},911:function(n,f,r){r.d(f,{Dh:function(){return A},ZS:function(){return h},tN:function(){return a}});var c=r(805),E=r(689),T=r(530),v=r(910),o=r(94),m=r(657);let A=function(u){let g=this;if(g.ignoreHistory!=1){let b=++g.historyIndex;g.history=g.history=g.history.slice(0,b+1),g.history[b]=u}},_=function(u,g){let b=this,w=g.insertBefore?+g.rowNumber:g.rowNumber+1;if(b.options.search==1&&b.results&&b.results.length!=b.rows.length&&b.resetSearch(),u==1){let C=g.numOfRows;for(let L=w;L<C+w;L++)b.rows[L].element.parentNode.removeChild(b.rows[L].element);b.records.splice(w,C),b.options.data.splice(w,C),b.rows.splice(w,C),m.at.call(b,1,w,C+w-1)}else{let C=g.rowRecords.map((M=>[...M]));b.records=(0,E.Hh)(b.records,w,C);let L=g.rowData.map((M=>[...M]));b.options.data=(0,E.Hh)(b.options.data,w,L),b.rows=(0,E.Hh)(b.rows,w,g.rowNode);let I=0;for(let M=w;M<g.numOfRows+w;M++)b.tbody.insertBefore(g.rowNode[I].element,b.tbody.children[M]),I++}for(let C=w;C<b.rows.length;C++)b.rows[C].y=C;for(let C=w;C<b.records.length;C++)for(let L=0;L<b.records[C].length;L++)b.records[C][L].y=C;b.options.pagination>0&&b.page(b.pageNumber),T.o8.call(b)},l=function(u,g){let b=this,w=g.insertBefore?g.columnNumber:g.columnNumber+1;if(u==1){let C=g.numOfColumns;b.options.columns.splice(w,C);for(let L=w;L<C+w;L++)b.headers[L].parentNode.removeChild(b.headers[L]),b.cols[L].colElement.parentNode.removeChild(b.cols[L].colElement);b.headers.splice(w,C),b.cols.splice(w,C);for(let L=0;L<g.data.length;L++){for(let I=w;I<C+w;I++)b.records[L][I].element.parentNode.removeChild(b.records[L][I].element);b.records[L].splice(w,C),b.options.data[L].splice(w,C)}if(b.options.footers)for(let L=0;L<b.options.footers.length;L++)b.options.footers[L].splice(w,C)}else{b.options.columns=(0,E.Hh)(b.options.columns,w,g.columns),b.headers=(0,E.Hh)(b.headers,w,g.headers),b.cols=(0,E.Hh)(b.cols,w,g.cols);let C=0;for(let L=w;L<g.numOfColumns+w;L++)b.headerContainer.insertBefore(g.headers[C],b.headerContainer.children[L+1]),b.colgroupContainer.insertBefore(g.cols[C].colElement,b.colgroupContainer.children[L+1]),C++;for(let L=0;L<g.data.length;L++){b.options.data[L]=(0,E.Hh)(b.options.data[L],w,g.data[L]),b.records[L]=(0,E.Hh)(b.records[L],w,g.records[L]);let I=0;for(let M=w;M<g.numOfColumns+w;M++)b.rows[L].element.insertBefore(g.records[L][I].element,b.rows[L].element.children[M+1]),I++}if(b.options.footers)for(let L=0;L<b.options.footers.length;L++)b.options.footers[L]=(0,E.Hh)(b.options.footers[L],w,g.footers[L])}for(let C=w;C<b.cols.length;C++)b.cols[C].x=C;for(let C=0;C<b.records.length;C++)for(let L=w;L<b.records[C].length;L++)b.records[C][L].x=L;if(b.options.nestedHeaders&&b.options.nestedHeaders.length>0&&b.options.nestedHeaders[0]&&b.options.nestedHeaders[0][0])for(let C=0;C<b.options.nestedHeaders.length;C++){let L;L=u==1?parseInt(b.options.nestedHeaders[C][b.options.nestedHeaders[C].length-1].colspan)-g.numOfColumns:parseInt(b.options.nestedHeaders[C][b.options.nestedHeaders[C].length-1].colspan)+g.numOfColumns,b.options.nestedHeaders[C][b.options.nestedHeaders[C].length-1].colspan=L,b.thead.children[C].children[b.thead.children[C].children.length-1].setAttribute("colspan",L)}T.o8.call(b)},a=function(){let u=this,g=!!u.parent.ignoreEvents,b=!!u.ignoreHistory;u.parent.ignoreEvents=!0,u.ignoreHistory=!0;let w=[],C;if(u.historyIndex>=0){if(C=u.history[u.historyIndex--],C.action=="insertRow")_.call(u,1,C);else if(C.action=="deleteRow")_.call(u,0,C);else if(C.action=="insertColumn")l.call(u,1,C);else if(C.action=="deleteColumn")l.call(u,0,C);else if(C.action=="moveRow")u.moveRow(C.newValue,C.oldValue);else if(C.action=="moveColumn")u.moveColumn(C.newValue,C.oldValue);else if(C.action=="setMerge")u.removeMerge(C.column,C.data);else if(C.action=="setStyle")u.setStyle(C.oldValue,null,null,1);else if(C.action=="setWidth")u.setWidth(C.column,C.oldValue);else if(C.action=="setHeight")u.setHeight(C.row,C.oldValue);else if(C.action=="setHeader")u.setHeader(C.column,C.oldValue);else if(C.action=="setComments")u.setComments(C.oldValue);else if(C.action=="orderBy"){let L=[];for(let I=0;I<C.rows.length;I++)L[C.rows[I]]=I;o.Th.call(u,C.column,C.order?0:1),o.iY.call(u,L)}else if(C.action=="setValue"){for(let L=0;L<C.records.length;L++)w.push({x:C.records[L].x,y:C.records[L].y,value:C.records[L].oldValue}),C.oldStyle&&u.resetStyle(C.oldStyle);u.setValue(w),C.selection&&u.updateSelectionFromCoords(C.selection[0],C.selection[1],C.selection[2],C.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=b,c.A.call(u,"onundo",u,C)},h=function(){let u=this,g=!!u.parent.ignoreEvents,b=!!u.ignoreHistory,w;if(u.parent.ignoreEvents=!0,u.ignoreHistory=!0,u.historyIndex<u.history.length-1){if(w=u.history[++u.historyIndex],w.action=="insertRow")_.call(u,0,w);else if(w.action=="deleteRow")_.call(u,1,w);else if(w.action=="insertColumn")l.call(u,0,w);else if(w.action=="deleteColumn")l.call(u,1,w);else if(w.action=="moveRow")u.moveRow(w.oldValue,w.newValue);else if(w.action=="moveColumn")u.moveColumn(w.oldValue,w.newValue);else if(w.action=="setMerge")v.FU.call(u,w.column,w.colspan,w.rowspan,1);else if(w.action=="setStyle")u.setStyle(w.newValue,null,null,1);else if(w.action=="setWidth")u.setWidth(w.column,w.newValue);else if(w.action=="setHeight")u.setHeight(w.row,w.newValue);else if(w.action=="setHeader")u.setHeader(w.column,w.newValue);else if(w.action=="setComments")u.setComments(w.newValue);else if(w.action=="orderBy")o.Th.call(u,w.column,w.order),o.iY.call(u,w.rows);else if(w.action=="setValue"){u.setValue(w.records);for(let C=0;C<w.records.length;C++)w.oldStyle&&u.resetStyle(w.newStyle);w.selection&&u.updateSelectionFromCoords(w.selection[0],w.selection[1],w.selection[2],w.selection[3])}}u.parent.ignoreEvents=g,u.ignoreHistory=b,c.A.call(u,"onredo",u,w)}},530:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{$O:function(){return getWorksheetActive},$x:function(){return parseValue},C6:function(){return showIndex},Em:function(){return executeFormula},P9:function(){return createCell},Rs:function(){return updateScroll},TI:function(){return hideIndex},Xr:function(){return getCellFromCoords},Y5:function(){return fullscreen},am:function(){return updateTable},dw:function(){return isFormula},eN:function(){return getWorksheetInstance},hG:function(){return updateResult},ju:function(){return createNestedHeader},k9:function(){return updateCell},o8:function(){return updateTableReferences},p9:function(){return getLabel},rS:function(){return getMask},tT:function(){return getCell},xF:function(){return updateFormulaChain},yB:function(){return updateFormula}});var _dispatch_js__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__(805),_selection_js__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__(657),_helpers_js__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__(978),_meta_js__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__(654),_freeze_js__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__(296),_pagination_js__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__(167),_footer_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__(160),_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__(689);let updateTable=function(){let n=this;if(n.options.minSpareRows>0){let f=0;for(let r=n.rows.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.headers.length;E++)n.options.data[r][E]&&(c=!0);if(c)break;f++}n.options.minSpareRows-f>0&&n.insertRow(n.options.minSpareRows-f)}if(n.options.minSpareCols>0){let f=0;for(let r=n.headers.length-1;r>=0;r--){let c=!1;for(let E=0;E<n.rows.length;E++)n.options.data[E][r]&&(c=!0);if(c)break;f++}n.options.minSpareCols-f>0&&n.insertColumn(n.options.minSpareCols-f)}n.options.footers&&_footer_js__WEBPACK_IMPORTED_MODULE_0__.e.call(n),setTimeout((function(){_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n)}),0)},parseNumber=function(n,f){let r=f&&this.options.columns[f].decimal?this.options.columns[f].decimal:".",c=""+n;return c=c.split(r),c[0]=c[0].match(/[+-]?[0-9]/g),c[0]&&(c[0]=c[0].join("")),c[1]&&(c[1]=c[1].match(/[0-9]*/g).join("")),c[0]&&Number.isInteger(Number(c[0]))?c[1]?+(c[0]+"."+c[1]):+(c[0]+".00"):null},executeFormula=function(expression,x,y){let obj=this,formulaResults=[],formulaLoopProtection=[],execute=function(expression,x,y){let parentId=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([x,y]);if(formulaLoopProtection[parentId])return console.error("Reference loop detected"),"#ERROR";formulaLoopProtection[parentId]=!0;let tokensUpdate=function(n){for(let f=0;f<n.length;f++){let r=[],c=n[f].split(":"),E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[0],!0),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[1],!0),v,o,m,A;E[0]<=T[0]?(v=E[0],o=T[0]):(v=T[0],o=E[0]),E[1]<=T[1]?(m=E[1],A=T[1]):(m=T[1],A=E[1]);for(let _=m;_<=A;_++)for(let l=v;l<=o;l++)r.push((0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([l,_]));expression=expression.replace(n[f],r.join(","))}};expression=expression.replace(/\$?([A-Z]+)\$?([0-9]+)/g,"$1$2");let tokens=expression.match(/([A-Z]+[0-9]+)\:([A-Z]+[0-9]+)/g);if(tokens&&tokens.length&&tokensUpdate(tokens),tokens=expression.match(/([A-Z]+[0-9]+)/g),tokens&&tokens.indexOf(parentId)>-1)return console.error("Self Reference detected"),"#ERROR";{let formulaExpressions={};if(tokens){for(let i=0;i<tokens.length;i++)if(obj.formula[tokens[i]]||(obj.formula[tokens[i]]=[]),obj.formula[tokens[i]].indexOf(parentId)<0&&obj.formula[tokens[i]].push(parentId),eval("typeof("+tokens[i]+') == "undefined"')){let n=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(tokens[i],1),f;if(f=obj.options.data[n[1]]!==void 0&&obj.options.data[n[1]][n[0]]!==void 0?obj.options.data[n[1]][n[0]]:"",(""+f).substr(0,1)=="="&&(formulaResults[tokens[i]]!==void 0?f=formulaResults[tokens[i]]:(f=execute(f,n[0],n[1]),formulaResults[tokens[i]]=f)),(""+f).trim()=="")formulaExpressions[tokens[i]]=null;else if(f==Number(f)&&obj.parent.config.autoCasting!=0)formulaExpressions[tokens[i]]=Number(f);else{let r=parseNumber.call(obj,f,n[0]);obj.parent.config.autoCasting!=0&&r?formulaExpressions[tokens[i]]=r:formulaExpressions[tokens[i]]='"'+f+'"'}}}let ret=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(obj,"onbeforeformula",obj,expression,x,y);if(ret===!1)return expression;let res;ret&&(expression=ret);try{res=formula(expression.substr(1),formulaExpressions,x,y,obj),typeof res=="function"&&(res="#ERROR")}catch(n){res="#ERROR",obj.parent.config.debugFormulas===!0&&console.log(expression.substr(1),formulaExpressions,n)}return res}};return execute(expression,x,y)},parseValue=function(n,f,r,c){let E=this;(""+r).substr(0,1)=="="&&E.parent.config.parseFormulas!=0&&(r=executeFormula.call(E,r,n,f));let T=E.options.columns&&E.options.columns[n];if(T&&!isFormula(r)){let v=null;if(v=getMask(T)){r&&r==Number(r)&&(r=Number(r));let o=jSuites.mask.render(r,v,!0);if(c&&v.mask){let m=v.mask.split(";");m[1]&&(m[1].match(new RegExp("\\[Red\\]","gi"))&&(r<0?c.classList.add("red"):c.classList.remove("red")),m[1].match(new RegExp("\\(","gi"))&&r<0&&(o="("+o+")"))}o&&(r=o)}}return r},getDropDownValue=function(n,f){let r=this,c=[];if(r.options.columns&&r.options.columns[n]&&r.options.columns[n].source){let E=[],T=r.options.columns[n].source;for(let o=0;o<T.length;o++)typeof T[o]=="object"?E[T[o].id]=T[o].name:E[T[o]]=T[o];let v=Array.isArray(f)?f:(""+f).split(";");for(let o=0;o<v.length;o++)typeof v[o]=="object"?c.push(E[v[o].id]):E[v[o]]&&c.push(E[v[o]])}else console.error("Invalid column");return c.length>0?c.join("; "):""},validDate=function(n){return(n=""+n).substr(4,1)=="-"&&n.substr(7,1)=="-"||(n=n.split("-"))[0].length==4&&n[0]==Number(n[0])&&n[1].length==2&&n[1]==Number(n[1])},stripScript=function(n){let f=new Option;f.innerHTML=n;let r=null;for(n=f.getElementsByTagName("script");r=n[0];)r.parentNode.removeChild(r);return f.innerHTML},createCell=function(n,f,r){let c=this,E=document.createElement("td");if(E.setAttribute("data-x",n),E.setAttribute("data-y",f),c.headers[n].style.display==="none"&&(E.style.display="none"),(""+r).substr(0,1)=="="&&c.options.secureFormulas==1){let v=secureFormula(r);v!=r&&(r=v)}if(c.options.columns&&c.options.columns[n]&&typeof c.options.columns[n].type=="object")c.parent.config.parseHTML===!0?E.innerHTML=r:E.textContent=r,typeof c.options.columns[n].type.createCell=="function"&&c.options.columns[n].type.createCell(E,r,parseInt(n),parseInt(f),c,c.options.columns[n]);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="hidden")E.style.display="none",E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&(c.options.columns[n].type=="checkbox"||c.options.columns[n].type=="radio")){let v=document.createElement("input");v.type=c.options.columns[n].type,v.name="c"+n,v.checked=r==1||r==1||r=="true",v.onclick=function(){c.setValue(E,this.checked)},c.options.columns[n].readOnly!=1&&c.options.editable!=0||v.setAttribute("disabled","disabled"),E.appendChild(v),c.options.data[f][n]=v.checked}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="calendar"){let v=null;if(!validDate(r)){let o=jSuites.calendar.extractDateFromString(r,c.options.columns[n].options&&c.options.columns[n].options.format||"YYYY-MM-DD");o&&(v=o)}E.textContent=jSuites.calendar.getDateString(v||r,c.options.columns[n].options&&c.options.columns[n].options.format)}else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="dropdown")E.classList.add("jss_dropdown"),E.textContent=getDropDownValue.call(c,n,r);else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="color")if(c.options.columns[n].render=="square"){let v=document.createElement("div");v.className="color",v.style.backgroundColor=r,E.appendChild(v)}else E.style.color=r,E.textContent=r;else if(c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="image"){if(r&&r.substr(0,10)=="data:image"){let v=document.createElement("img");v.src=r,E.appendChild(v)}}else c.options.columns&&c.options.columns[n]&&c.options.columns[n].type=="html"||c.parent.config.parseHTML===!0?E.innerHTML=stripScript(parseValue.call(this,n,f,r,E)):E.textContent=parseValue.call(this,n,f,r,E);c.options.columns&&c.options.columns[n]&&c.options.columns[n].readOnly==1&&(E.className="readonly");let T=c.options.columns&&c.options.columns[n]&&c.options.columns[n].align||c.options.defaultColAlign||"center";return E.style.textAlign=T,c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[n]&&c.options.columns[n].wordWrap==1||E.innerHTML.length>200)||(E.style.whiteSpace="pre-wrap"),n>0&&this.options.textOverflow==1&&(r||E.innerHTML?c.records[f][n-1].element.style.overflow="hidden":n==c.options.columns.length-1&&(E.style.overflow="hidden")),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(c,"oncreatecell",c,E,n,f,r),E},updateCell=function(n,f,r,c){let E=this,T;if(E.records[f][n].element.classList.contains("readonly")!=1||c){if((""+r).substr(0,1)=="="&&E.options.secureFormulas==1){let m=secureFormula(r);m!=r&&(r=m)}let v=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onbeforechange",E,E.records[f][n].element,n,f,r);if(v!=null&&(r=v),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"&&typeof E.options.columns[n].type.updateCell=="function"){let m=E.options.columns[n].type.updateCell(E.records[f][n].element,r,parseInt(n),parseInt(f),E,E.options.columns[n]);m!==void 0&&(r=m)}T={x:n,y:f,col:n,row:f,value:r,oldValue:E.options.data[f][n]};let o=E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].type=="object"?E.options.columns[n].type:null;if(o)E.options.data[f][n]=r,typeof o.setValue=="function"&&o.setValue(E.records[f][n].element,r);else if(E.options.columns&&E.options.columns[n]&&(E.options.columns[n].type=="checkbox"||E.options.columns[n].type=="radio")){if(E.options.columns[n].type=="radio")for(let m=0;m<E.options.data.length;m++)E.options.data[m][n]=!1;E.records[f][n].element.children[0].checked=r==1||r==1||r=="true"||r=="TRUE",E.options.data[f][n]=E.records[f][n].element.children[0].checked}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="dropdown")E.options.data[f][n]=r,E.records[f][n].element.textContent=getDropDownValue.call(E,n,r);else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="calendar"){let m=null;if(!validDate(r)){let A=jSuites.calendar.extractDateFromString(r,E.options.columns[n].options&&E.options.columns[n].options.format||"YYYY-MM-DD");A&&(m=A)}E.options.data[f][n]=r,E.records[f][n].element.textContent=jSuites.calendar.getDateString(m||r,E.options.columns[n].options&&E.options.columns[n].options.format)}else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="color")if(E.options.data[f][n]=r,E.options.columns[n].render=="square"){let m=document.createElement("div");m.className="color",m.style.backgroundColor=r,E.records[f][n].element.textContent="",E.records[f][n].element.appendChild(m)}else E.records[f][n].element.style.color=r,E.records[f][n].element.textContent=r;else if(E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="image"){if(r=""+r,E.options.data[f][n]=r,E.records[f][n].element.innerHTML="",r&&r.substr(0,10)=="data:image"){let m=document.createElement("img");m.src=r,E.records[f][n].element.appendChild(m)}}else E.options.data[f][n]=r,E.options.columns&&E.options.columns[n]&&E.options.columns[n].type=="html"?E.records[f][n].element.innerHTML=stripScript(parseValue.call(E,n,f,r)):E.parent.config.parseHTML===!0?E.records[f][n].element.innerHTML=stripScript(parseValue.call(E,n,f,r,E.records[f][n].element)):E.records[f][n].element.textContent=parseValue.call(E,n,f,r,E.records[f][n].element),E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==0||!(E.options.wordWrap==1||E.options.columns&&E.options.columns[n]&&E.options.columns[n].wordWrap==1||E.records[f][n].element.innerHTML.length>200)?E.records[f][n].element.style.whiteSpace="":E.records[f][n].element.style.whiteSpace="pre-wrap";n>0&&(E.records[f][n-1].element.style.overflow=r?"hidden":""),E.options.columns&&E.options.columns[n]&&typeof E.options.columns[n].render=="function"&&E.options.columns[n].render(E.records[f]&&E.records[f][n]?E.records[f][n].element:null,r,parseInt(n),parseInt(f),E,E.options.columns[n]),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(E,"onchange",E,E.records[f]&&E.records[f][n]?E.records[f][n].element:null,n,f,r,T.oldValue)}else T={x:n,y:f,col:n,row:f};return T},isFormula=function(n){let f=(""+n)[0];return f=="="||f=="#"},getMask=function(n){if(n.format||n.mask||n.locale){let f={};return n.mask?f.mask=n.mask:n.format?f.mask=n.format:(f.locale=n.locale,f.options=n.options),n.decimal&&(f.options||(f.options={}),f.options={decimal:n.decimal}),f}return null},secureFormula=function(n){let f="",r=0;for(let c=0;c<n.length;c++)n[c]=='"'&&(r=r==0?1:0),f+=r==1?n[c]:n[c].toUpperCase();return f},chainLoopProtection=[],updateFormulaChain=function(n,f,r){let c=this,E=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([n,f]);if(c.formula[E]&&c.formula[E].length>0)if(chainLoopProtection[E])c.records[f][n].element.innerHTML="#ERROR",c.formula[E]="";else{chainLoopProtection[E]=!0;for(let T=0;T<c.formula[E].length;T++){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c.formula[E][T],!0),o=""+c.options.data[v[1]][v[0]];o.substr(0,1)=="="?r.push(updateCell.call(c,v[0],v[1],o,!0)):Object.keys(c.formula)[T]=null,updateFormulaChain.call(c,v[0],v[1],r)}}chainLoopProtection=[]},updateFormula=function(n,f){let r=/[A-Z]/,c=/[0-9]/,E="",T=null,v=null,o="";for(let m=0;m<n.length;m++)r.exec(n[m])?(T=1,v=0,o+=n[m]):c.exec(n[m])?(v=T?1:0,o+=n[m]):(T&&v&&(o=f[o]?f[o]:o),E+=o,E+=n[m],T=0,v=0,o="");return o&&(T&&v&&(o=f[o]?f[o]:o),E+=o),E},updateFormulas=function(n){let f=this;for(let E=0;E<f.options.data.length;E++)for(let T=0;T<f.options.data[0].length;T++){let v=""+f.options.data[E][T];if(v.substr(0,1)=="="){let o=updateFormula(v,n);o!=v&&(f.options.data[E][T]=o)}}let r=[],c=Object.keys(f.formula);for(let E=0;E<c.length;E++){let T=c[E],v=f.formula[T];n[T]&&(T=n[T]),r[T]=[];for(let o=0;o<v.length;o++){let m=v[o];n[m]&&(m=n[m]),r[T].push(m)}}f.formula=r},updateTableReferences=function(){let n=this;if(n.skipUpdateTableReferences)return;for(let T=0;T<n.headers.length;T++)n.headers[T].getAttribute("data-x")!=T&&(n.headers[T].setAttribute("data-x",T),n.headers[T].getAttribute("title")||(n.headers[T].innerHTML=(0,_helpers_js__WEBPACK_IMPORTED_MODULE_4__.getColumnName)(T)));for(let T=0;T<n.rows.length;T++)n.rows[T]&&n.rows[T].element.getAttribute("data-y")!=T&&(n.rows[T].element.setAttribute("data-y",T),n.rows[T].element.children[0].setAttribute("data-y",T),n.rows[T].element.children[0].innerHTML=T+1);let f=[],r=[],c=function(T,v,o,m){if(T!=o&&n.records[m][o].element.setAttribute("data-x",o),v!=m&&n.records[m][o].element.setAttribute("data-y",m),T!=o||v!=m){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([T,v]),_=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,m]);f[A]=_}};for(let T=0;T<n.records.length;T++)for(let v=0;v<n.records[0].length;v++)if(n.records[T][v]){let o=n.records[T][v].element.getAttribute("data-x"),m=n.records[T][v].element.getAttribute("data-y");if(n.records[T][v].element.getAttribute("data-merged")){let A=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([o,m]),_=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([v,T]);if(r[A]==null)if(A==_)r[A]=!1;else{let l=parseInt(v-o),a=parseInt(T-m);r[A]=[_,l,a]}}else c(o,m,v,T)}let E=Object.keys(r);if(E.length){for(let T=0;T<E.length;T++)if(r[E[T]]){let v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(E[T],!0),o=v[0],m=v[1];c(o,m,o+r[E[T]][1],m+r[E[T]][2]);let A=E[T],_=r[E[T]][0];for(let l=0;l<n.options.mergeCells[A][2].length;l++)o=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-x")),m=parseInt(n.options.mergeCells[A][2][l].getAttribute("data-y")),n.options.mergeCells[A][2][l].setAttribute("data-x",o+r[E[T]][1]),n.options.mergeCells[A][2][l].setAttribute("data-y",m+r[E[T]][2]);n.options.mergeCells[_]=n.options.mergeCells[A],delete n.options.mergeCells[A]}}updateFormulas.call(n,f),_meta_js__WEBPACK_IMPORTED_MODULE_5__.hs.call(n,f),_selection_js__WEBPACK_IMPORTED_MODULE_1__.G9.call(n),updateTable.call(n)},updateScroll=function(n){let f=this,r=f.content.getBoundingClientRect(),c=r.left,E=r.top,T=r.width,v=r.height,o=f.records[f.selectedCell[3]][f.selectedCell[2]].element.getBoundingClientRect(),m=o.left,A=o.top,_=o.width,l=o.height,a,h;n==0||n==1?(a=m-c+f.content.scrollLeft,h=A-E+f.content.scrollTop-2):(a=m-c+f.content.scrollLeft+_,h=A-E+f.content.scrollTop+l),h>f.content.scrollTop+30&&h<f.content.scrollTop+v||(h<f.content.scrollTop+30?f.content.scrollTop=h-l:f.content.scrollTop=h-(v-2));let u=_freeze_js__WEBPACK_IMPORTED_MODULE_6__.w.call(f);a>f.content.scrollLeft+u&&a<f.content.scrollLeft+T||(a<f.content.scrollLeft+30?(f.content.scrollLeft=a,f.content.scrollLeft<50&&(f.content.scrollLeft=0)):a<f.content.scrollLeft+u?f.content.scrollLeft=a-u-1:f.content.scrollLeft=a-(T-20))},updateResult=function(){let n=this,f=0,r=0;for(f=n.options.lazyLoading==1?100:n.options.pagination>0?n.options.pagination:n.results?n.results.length:n.rows.length;n.tbody.firstChild;)n.tbody.removeChild(n.tbody.firstChild);for(let c=0;c<n.rows.length;c++)!n.results||n.results.indexOf(c)>-1?(r<f&&(n.tbody.appendChild(n.rows[c].element),r++),n.rows[c].element.style.display=""):n.rows[c].element.style.display="none";return n.options.pagination>0&&_pagination_js__WEBPACK_IMPORTED_MODULE_7__.IV.call(n),_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(n),f},getCell=function(n,f){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],f=r[1]}return this.records[f][n].element},getCellFromCoords=function(n,f){return this.records[f][n].element},getLabel=function(n,f){if(typeof n=="string"){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(n,!0);n=r[0],f=r[1]}return this.records[f][n].element.innerHTML},fullscreen=function(n){let f=this;n==null&&(n=!f.config.fullscreen),f.config.fullscreen!=n&&(f.config.fullscreen=n,n==1?f.element.classList.add("fullscreen"):f.element.classList.remove("fullscreen"))},showIndex=function(){this.table.classList.remove("jss_hidden_index")},hideIndex=function(){this.table.classList.add("jss_hidden_index")},createNestedHeader=function(n){let f=this,r=document.createElement("tr");r.classList.add("jss_nested");let c=document.createElement("td");c.classList.add("jss_selectall"),r.appendChild(c),n.element=r;let E=0;for(let T=0;T<n.length;T++){n[T].colspan||(n[T].colspan=1),n[T].title||(n[T].title=""),n[T].id||(n[T].id="");let v=n[T].colspan,o=[];for(let A=0;A<v;A++)f.options.columns[E]&&f.options.columns[E].type=="hidden"&&v++,o.push(E),E++;let m=document.createElement("td");m.setAttribute("data-column",o.join(",")),m.setAttribute("colspan",n[T].colspan),m.setAttribute("align",n[T].align||"center"),m.setAttribute("id",n[T].id),m.textContent=n[T].title,r.appendChild(m)}return r},getWorksheetActive=function(){let n=this.parent?this.parent:this;return n.element.tabs?n.element.tabs.getActive():0},getWorksheetInstance=function(n){let f=n!==void 0?n:getWorksheetActive.call(this);return this.worksheets[f]}},689:function(n,f,r){r.d(f,{Hh:function(){return E},t3:function(){return v},vu:function(){return T}});var c=r(978);let E=function(o,m,A){if(m<=o.length)return o.slice(0,m).concat(A).concat(o.slice(m));let _=o.slice(0,o.length);for(;m>_.length;)_.push(void 0);return _.concat(A)},T=function(o,m){let A=/^[a-zA-Z]+/.exec(o);if(A){let _=0;for(let a=0;a<A[0].length;a++)_+=parseInt(A[0].charCodeAt(a)-64)*Math.pow(26,A[0].length-1-a);_--,_<0&&(_=0);let l=parseInt(/[0-9]+$/.exec(o));l>0&&l--,o=m==1?[_,l]:_+"-"+l}return o},v=function(o){return Array.isArray(o)||(o=o.split("-")),(0,c.getColumnName)(parseInt(o[0]))+(parseInt(o[1])+1)}},497:function(n,f,r){r.d(f,{AG:function(){return E},G_:function(){return T},p6:function(){return v},wu:function(){return c}});let c=function(o){let m=this,A;A=m.options.search!=1&&m.options.filters!=1||!m.results?m.rows:m.results;let _=100;o!=null&&o!=-1||(o=Math.ceil(A.length/_)-1);let l=o*_,a=o*_+_;a>A.length&&(a=A.length),l=a-100,l<0&&(l=0);for(let h=l;h<a;h++)m.options.search!=1&&m.options.filters!=1||!m.results?m.tbody.appendChild(m.rows[h].element):m.tbody.appendChild(m.rows[A[h]].element),m.tbody.children.length>_&&m.tbody.removeChild(m.tbody.firstChild)},E=function(){let o=this;if(o.selectedCell){let m=parseInt(o.tbody.firstChild.getAttribute("data-y"))/100,A=parseInt(o.selectedCell[3]/100),_=parseInt(o.rows.length/100);if(m!=A&&A<=_&&!Array.prototype.indexOf.call(o.tbody.children,o.rows[o.selectedCell[3]].element))return o.loadPage(A),!0}return!1},T=function(){let o=this,m;m=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(m.length>100){let _=parseInt(o.tbody.firstChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(_=m.indexOf(_)),_>0)for(let l=0;l<30;l++)_-=1,_>-1&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.insertBefore(o.rows[_].element,o.tbody.firstChild):o.tbody.insertBefore(o.rows[m[_]].element,o.tbody.firstChild),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.lastChild),A=1))}return A},v=function(){let o=this,m;m=o.options.search!=1&&o.options.filters!=1||!o.results?o.rows:o.results;let A=0;if(m.length>100){let _=parseInt(o.tbody.lastChild.getAttribute("data-y"));if(o.options.search!=1&&o.options.filters!=1||!o.results||(_=m.indexOf(_)),_<o.rows.length-1)for(let l=0;l<=30;l++)_<m.length&&(o.options.search!=1&&o.options.filters!=1||!o.results?o.tbody.appendChild(o.rows[_].element):o.tbody.appendChild(o.rows[m[_]].element),o.tbody.children.length>100&&(o.tbody.removeChild(o.tbody.firstChild),A=1)),_+=1}return A}},910:function(n,f,r){r.d(f,{D0:function(){return A},FU:function(){return l},Lt:function(){return m},VP:function(){return h},Zp:function(){return a},fd:function(){return _}});var c=r(689),E=r(530),T=r(911),v=r(805),o=r(657);let m=function(u,g){let b=this,w=[];if(b.options.mergeCells){let C=Object.keys(b.options.mergeCells);for(let L=0;L<C.length;L++){let I=(0,c.vu)(C[L],!0),M=b.options.mergeCells[C[L]][0],B=I[0],Y=I[0]+(M>1?M-1:0);g==null?B<=u&&Y>=u&&w.push(C[L]):g?B<u&&Y>=u&&w.push(C[L]):B<=u&&Y>u&&w.push(C[L])}}return w},A=function(u,g){let b=this,w=[];if(b.options.mergeCells){let C=Object.keys(b.options.mergeCells);for(let L=0;L<C.length;L++){let I=(0,c.vu)(C[L],!0),M=b.options.mergeCells[C[L]][1],B=I[1],Y=I[1]+(M>1?M-1:0);g==null?B<=u&&Y>=u&&w.push(C[L]):g?B<u&&Y>=u&&w.push(C[L]):B<=u&&Y>u&&w.push(C[L])}}return w},_=function(u){let g=this,b={};if(u)b=g.options.mergeCells&&g.options.mergeCells[u]?[g.options.mergeCells[u][0],g.options.mergeCells[u][1]]:null;else if(g.options.mergeCells){g.options.mergeCells;let w=Object.keys(g.options.mergeCells);for(let C=0;C<w.length;C++)b[w[C]]=[g.options.mergeCells[w[C]][0],g.options.mergeCells[w[C]][1]]}return b},l=function(u,g,b,w){let C=this,L=!1;if(u){if(typeof u!="string")return null}else{if(!C.highlighted.length)return alert(jSuites.translate("No cells selected")),null;{let M=parseInt(C.highlighted[0].getAttribute("data-x")),B=parseInt(C.highlighted[0].getAttribute("data-y")),Y=parseInt(C.highlighted[C.highlighted.length-1].getAttribute("data-x")),P=parseInt(C.highlighted[C.highlighted.length-1].getAttribute("data-y"));u=(0,c.t3)([M,B]),g=Y-M+1,b=P-B+1}}let I=(0,c.vu)(u,!0);if(C.options.mergeCells&&C.options.mergeCells[u])C.records[I[1]][I[0]].element.getAttribute("data-merged")&&(L="Cell already merged");else if((!g||g<2)&&(!b||b<2))L="Invalid merged properties";else for(let M=I[1];M<I[1]+b;M++)for(let B=I[0];B<I[0]+g;B++)(0,c.t3)([B,M]),C.records[M][B].element.getAttribute("data-merged")&&(L="There is a conflict with another merged cell");if(L)alert(jSuites.translate(L));else{g>1?C.records[I[1]][I[0]].element.setAttribute("colspan",g):g=1,b>1?C.records[I[1]][I[0]].element.setAttribute("rowspan",b):b=1,C.options.mergeCells||(C.options.mergeCells={}),C.options.mergeCells[u]=[g,b,[]],C.records[I[1]][I[0]].element.setAttribute("data-merged","true"),C.records[I[1]][I[0]].element.style.overflow="hidden";let M=[];for(let B=I[1];B<I[1]+b;B++)for(let Y=I[0];Y<I[0]+g;Y++)I[0]==Y&&I[1]==B||(M.push(C.options.data[B][Y]),E.k9.call(C,Y,B,"",!0),C.options.mergeCells[u][2].push(C.records[B][Y].element),C.records[B][Y].element.style.display="none",C.records[B][Y].element=C.records[I[1]][I[0]].element);o.c6.call(C,C.records[I[1]][I[0]].element),w||(T.Dh.call(C,{action:"setMerge",column:u,colspan:g,rowspan:b,data:M}),v.A.call(C,"onmerge",C,{[u]:[g,b]}))}},a=function(u,g,b){let w=this;if(w.options.mergeCells&&w.options.mergeCells[u]){let C=(0,c.vu)(u,!0);w.records[C[1]][C[0]].element.removeAttribute("colspan"),w.records[C[1]][C[0]].element.removeAttribute("rowspan"),w.records[C[1]][C[0]].element.removeAttribute("data-merged");let L=w.options.mergeCells[u],I,M,B=0;for(I=0;I<L[1];I++)for(M=0;M<L[0];M++)(I>0||M>0)&&(w.records[C[1]+I][C[0]+M].element=L[2][B],w.records[C[1]+I][C[0]+M].element.style.display="",g&&g[B]&&E.k9.call(w,C[0]+M,C[1]+I,g[B]),B++);o.c6.call(w,w.records[C[1]][C[0]].element,w.records[C[1]+I-1][C[0]+M-1].element),b||delete w.options.mergeCells[u]}},h=function(u){let g=this;if(g.options.mergeCells){g.options.mergeCells;let b=Object.keys(g.options.mergeCells);for(let w=0;w<b.length;w++)a.call(g,b[w],null,u)}}},654:function(n,f,r){r.d(f,{IQ:function(){return E},hs:function(){return T},iZ:function(){return v}});var c=r(805);let E=function(o,m){let A=this;return o?m?A.options.meta&&A.options.meta[o]&&A.options.meta[o][m]?A.options.meta[o][m]:null:A.options.meta&&A.options.meta[o]?A.options.meta[o]:null:A.options.meta},T=function(o){let m=this;if(m.options.meta){let A={},_=Object.keys(m.options.meta);for(let l=0;l<_.length;l++)o[_[l]]?A[o[_[l]]]=m.options.meta[_[l]]:A[_[l]]=m.options.meta[_[l]];m.options.meta=A}},v=function(o,m,A){let _=this;if(_.options.meta||(_.options.meta={}),m&&A)_.options.meta[o]||(_.options.meta[o]={}),_.options.meta[o][m]=A,c.A.call(_,"onchangemeta",_,{[o]:{[m]:A}});else{let l=Object.keys(o);for(let a=0;a<l.length;a++){_.options.meta[l[a]]||(_.options.meta[l[a]]={});let h=Object.keys(o[l[a]]);for(let u=0;u<h.length;u++)_.options.meta[l[a]][h[u]]=o[l[a]][h[u]]}c.A.call(_,"onchangemeta",_,o)}}},94:function(n,f,r){r.d(f,{My:function(){return _},Th:function(){return m},iY:function(){return A}});var c=r(911),E=r(805),T=r(530),v=r(497),o=r(829);let m=function(l,a){let h=this;for(let u=0;u<h.headers.length;u++)h.headers[u].classList.remove("arrow-up"),h.headers[u].classList.remove("arrow-down");a?h.headers[l].classList.add("arrow-up"):h.headers[l].classList.add("arrow-down")},A=function(l){let a=this,h=[];for(let u=0;u<l.length;u++)h[u]=a.options.data[l[u]];a.options.data=h,h=[];for(let u=0;u<l.length;u++){h[u]=a.records[l[u]];for(let g=0;g<h[u].length;g++)h[u][g].y=u}a.records=h,h=[];for(let u=0;u<l.length;u++)h[u]=a.rows[l[u]],h[u].y=u;if(a.rows=h,T.o8.call(a),a.results&&a.results.length)a.searchInput.value?a.search(a.searchInput.value):o.F8.call(a);else if(a.results=null,a.pageNumber=0,a.options.pagination>0)a.page(0);else if(a.options.lazyLoading==1)v.wu.call(a,0);else for(let u=0;u<a.rows.length;u++)a.tbody.appendChild(a.rows[u].element)},_=function(l,a){let h=this;if(l>=0){if(h.options.mergeCells&&Object.keys(h.options.mergeCells).length>0){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;h.destroyMerge()}a=a==null?h.headers[l].classList.contains("arrow-down")?1:0:a?1:0;let u=[];if(h.options.columns&&h.options.columns[l]&&(h.options.columns[l].type=="number"||h.options.columns[l].type=="numeric"||h.options.columns[l].type=="percentage"||h.options.columns[l].type=="autonumber"||h.options.columns[l].type=="color"))for(let b=0;b<h.options.data.length;b++)u[b]=[b,Number(h.options.data[b][l])];else if(h.options.columns&&h.options.columns[l]&&(h.options.columns[l].type=="calendar"||h.options.columns[l].type=="checkbox"||h.options.columns[l].type=="radio"))for(let b=0;b<h.options.data.length;b++)u[b]=[b,h.options.data[b][l]];else for(let b=0;b<h.options.data.length;b++)u[b]=[b,h.records[b][l].element.textContent.toLowerCase()];typeof h.parent.config.sorting!="function"&&(h.parent.config.sorting=function(b){return function(w,C){let L=w[1],I=C[1];return b?L===""&&I!==""?1:L!==""&&I===""||L>I?-1:L<I?1:0:L===""&&I!==""?1:L!==""&&I===""?-1:L>I?1:L<I?-1:0}}),u=u.sort(h.parent.config.sorting(a));let g=[];for(let b=0;b<u.length;b++)g[b]=u[b][0];return c.Dh.call(h,{action:"orderBy",rows:g,column:l,order:a}),m.call(h,l,a),A.call(h,g),E.A.call(h,"onsort",h,l,a,g.map((b=>b))),!0}}},167:function(n,f,r){r.d(f,{$f:function(){return m},IV:function(){return v},MY:function(){return o},ho:function(){return T}});var c=r(805),E=r(657);let T=function(A){let _=this;return _.options.search!=1&&_.options.filters!=1||!_.results||(A=_.results.indexOf(A)),Math.ceil((parseInt(A)+1)/parseInt(_.options.pagination))-1},v=function(){let A=this;if(A.pagination.children[0].innerHTML="",A.pagination.children[1].innerHTML="",A.options.pagination){let _;if(_=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,_){let l=Math.ceil(_/A.options.pagination),a,h;if(A.pageNumber<6?(a=1,h=l<10?l:10):l-A.pageNumber<5?(a=l-9,h=l,a<1&&(a=1)):(a=A.pageNumber-4,h=A.pageNumber+5),a>1){let g=document.createElement("div");g.className="jss_page",g.innerHTML="<",g.title=1,A.pagination.children[1].appendChild(g)}for(let g=a;g<=h;g++){let b=document.createElement("div");b.className="jss_page",b.innerHTML=g,A.pagination.children[1].appendChild(b),A.pageNumber==g-1&&b.classList.add("jss_page_selected")}if(h<l){let g=document.createElement("div");g.className="jss_page",g.innerHTML=">",g.title=l,A.pagination.children[1].appendChild(g)}let u=function(g){let b=Array.prototype.slice.call(arguments,1);return g.replace(/{(\d+)}/g,(function(w,C){return b[C]!==void 0?b[C]:w}))};A.pagination.children[0].innerHTML=u(jSuites.translate("Showing page {0} of {1} entries"),A.pageNumber+1,l)}else A.pagination.children[0].innerHTML=jSuites.translate("No records found")}},o=function(A){let _=this,l=_.pageNumber,a;a=_.options.search!=1&&_.options.filters!=1||!_.results?_.rows:_.results;let h=parseInt(_.options.pagination);A!=null&&A!=-1||(A=Math.ceil(a.length/h)-1),_.pageNumber=A;let u=A*h,g=A*h+h;for(g>a.length&&(g=a.length),u<0&&(u=0);_.tbody.firstChild;)_.tbody.removeChild(_.tbody.firstChild);for(let b=u;b<g;b++)_.options.search!=1&&_.options.filters!=1||!_.results?_.tbody.appendChild(_.rows[b].element):_.tbody.appendChild(_.rows[a[b]].element);_.options.pagination>0&&v.call(_),E.Aq.call(_),c.A.call(_,"onchangepage",_,A,l,_.options.pagination)},m=function(){let A=this,_;return _=A.options.search!=1&&A.options.filters!=1||!A.results?A.rows.length:A.results.length,Math.ceil(_/A.options.pagination)}},657:function(n,f,r){r.d(f,{AH:function(){return u},Aq:function(){return _},G9:function(){return b},Jg:function(){return g},Lo:function(){return P},R5:function(){return B},Ub:function(){return Y},at:function(){return M},c6:function(){return a},eO:function(){return he},ef:function(){return ie},gE:function(){return l},gG:function(){return w},kA:function(){return h},kF:function(){return L},kV:function(){return be},sp:function(){return oe},tW:function(){return I}});var c=r(805),E=r(296),T=r(978),v=r(911),o=r(530),m=r(689),A=r(392);let _=function(){let se=this;if(se.highlighted&&se.highlighted.length){let te=se.highlighted[se.highlighted.length-1].element,J=te.getAttribute("data-x"),ee=se.content.getBoundingClientRect(),xe=ee.left,pe=ee.top,ke=te.getBoundingClientRect(),Pe=ke.left,V=ke.top,je=ke.width,Oe=ke.height,Ye=Pe-xe+se.content.scrollLeft+je-4,Me=V-pe+se.content.scrollTop+Oe-4;if(se.corner.style.top=Me+"px",se.corner.style.left=Ye+"px",se.options.freezeColumns){let Ie=E.w.call(se);J>se.options.freezeColumns-1&&Pe-xe+je<Ie?se.corner.style.display="none":se.options.selectionCopy!=0&&(se.corner.style.display="")}else se.options.selectionCopy!=0&&(se.corner.style.display="")}else se.corner.style.top="-2000px",se.corner.style.left="-2000px";(0,A.nK)(se)},l=function(se){let te=this,J;if(te.highlighted&&te.highlighted.length){J=1;for(let ee=0;ee<te.highlighted.length;ee++){te.highlighted[ee].element.classList.remove("highlight"),te.highlighted[ee].element.classList.remove("highlight-left"),te.highlighted[ee].element.classList.remove("highlight-right"),te.highlighted[ee].element.classList.remove("highlight-top"),te.highlighted[ee].element.classList.remove("highlight-bottom"),te.highlighted[ee].element.classList.remove("highlight-selected");let xe=parseInt(te.highlighted[ee].element.getAttribute("data-x")),pe=parseInt(te.highlighted[ee].element.getAttribute("data-y")),ke,Pe;if(te.highlighted[ee].element.getAttribute("data-merged")){let V=parseInt(te.highlighted[ee].element.getAttribute("colspan")),je=parseInt(te.highlighted[ee].element.getAttribute("rowspan"));ke=V>0?xe+(V-1):xe,Pe=je>0?pe+(je-1):pe}else ke=xe,Pe=pe;for(let V=xe;V<=ke;V++)te.headers[V]&&te.headers[V].classList.remove("selected");for(let V=pe;V<=Pe;V++)te.rows[V]&&te.rows[V].element.classList.remove("selected")}}else J=0;return te.highlighted=[],te.selectedCell=null,te.corner.style.top="-2000px",te.corner.style.left="-2000px",se==1&&J==1&&c.A.call(te,"onblur",te),J},a=function(se,te,J){let ee=se.getAttribute("data-x"),xe=se.getAttribute("data-y"),pe,ke;te?(pe=te.getAttribute("data-x"),ke=te.getAttribute("data-y")):(pe=ee,ke=xe),u.call(this,ee,xe,pe,ke,J)},h=function(){let se=document.querySelectorAll(".jss_worksheet .copying");for(let te=0;te<se.length;te++)se[te].classList.remove("copying"),se[te].classList.remove("copying-left"),se[te].classList.remove("copying-right"),se[te].classList.remove("copying-top"),se[te].classList.remove("copying-bottom")},u=function(se,te,J,ee,xe){let pe=this;if(te==null){if(te=0,ee=pe.rows.length-1,se==null)return}else se==null&&(se=0,J=pe.options.data[0].length-1);J==null&&(J=se),ee==null&&(ee=te),se>=pe.headers.length&&(se=pe.headers.length-1),te>=pe.rows.length&&(te=pe.rows.length-1),J>=pe.headers.length&&(J=pe.headers.length-1),ee>=pe.rows.length&&(ee=pe.rows.length-1);let ke,Pe,V,je,Oe=null,Ye=null,Me=null,Ie=null;parseInt(se)<parseInt(J)?(ke=parseInt(se),Pe=parseInt(J)):(ke=parseInt(J),Pe=parseInt(se)),parseInt(te)<parseInt(ee)?(V=parseInt(te),je=parseInt(ee)):(V=parseInt(ee),je=parseInt(te));for(let Ne=ke;Ne<=Pe;Ne++)for(let Ee=V;Ee<=je;Ee++)if(pe.records[Ee][Ne]&&pe.records[Ee][Ne].element.getAttribute("data-merged")){let Ue=parseInt(pe.records[Ee][Ne].element.getAttribute("data-x")),Re=parseInt(pe.records[Ee][Ne].element.getAttribute("data-y")),ze=parseInt(pe.records[Ee][Ne].element.getAttribute("colspan")),Je=parseInt(pe.records[Ee][Ne].element.getAttribute("rowspan"));ze>1&&(Ue<ke&&(ke=Ue),Ue+ze>Pe&&(Pe=Ue+ze-1)),Je&&(Re<V&&(V=Re),Re+Je>je&&(je=Re+Je-1))}for(let Ne=V;Ne<=je;Ne++)pe.rows[Ne].element.style.display!="none"&&(Me==null&&(Me=Ne),Ie=Ne);for(let Ne=ke;Ne<=Pe;Ne++)for(let Ee=V;Ee<=je;Ee++)pe.options.columns&&pe.options.columns[Ne]&&pe.options.columns[Ne].type=="hidden"||(Oe==null&&(Oe=Ne),Ye=Ne);if(Oe||(Oe=0),Ye||(Ye=0),c.A.call(pe,"onbeforeselection",pe,Oe,Me,Ye,Ie,xe)===!1)return!1;let Se=pe.resetSelection();pe.selectedCell=[se,te,J,ee],pe.records[te][se]&&pe.records[te][se].element.classList.add("highlight-selected");for(let Ne=ke;Ne<=Pe;Ne++)for(let Ee=V;Ee<=je;Ee++)pe.rows[Ee].element.style.display!="none"&&pe.records[Ee][Ne].element.style.display!="none"&&(pe.records[Ee][Ne].element.classList.add("highlight"),pe.highlighted.push(pe.records[Ee][Ne]));for(let Ne=Oe;Ne<=Ye;Ne++)pe.options.columns&&pe.options.columns[Ne]&&pe.options.columns[Ne].type=="hidden"||!pe.cols[Ne].colElement.style||pe.cols[Ne].colElement.style.display=="none"||(pe.records[Me]&&pe.records[Me][Ne]&&pe.records[Me][Ne].element.classList.add("highlight-top"),pe.records[Ie]&&pe.records[Ie][Ne]&&pe.records[Ie][Ne].element.classList.add("highlight-bottom"),pe.headers[Ne].classList.add("selected"));for(let Ne=Me;Ne<=Ie;Ne++)pe.rows[Ne]&&pe.rows[Ne].element.style.display!="none"&&(pe.records[Ne][Oe].element.classList.add("highlight-left"),pe.records[Ne][Ye].element.classList.add("highlight-right"),pe.rows[Ne].element.classList.add("selected"));pe.selectedContainer=[Oe,Me,Ye,Ie],Se==0&&(c.A.call(pe,"onfocus",pe),h()),c.A.call(pe,"onselection",pe,Oe,Me,Ye,Ie,xe),_.call(pe)},g=function(se){let te=this;if(!te.selectedCell)return[];let J=[];for(let ee=Math.min(te.selectedCell[0],te.selectedCell[2]);ee<=Math.max(te.selectedCell[0],te.selectedCell[2]);ee++)se&&te.headers[ee].style.display=="none"||J.push(ee);return J},b=function(){let se=this;se.selectedCell&&se.updateSelectionFromCoords(se.selectedCell[0],se.selectedCell[1],se.selectedCell[2],se.selectedCell[3])},w=function(){let se=this;for(let te=0;te<se.selection.length;te++)se.selection[te].classList.remove("selection"),se.selection[te].classList.remove("selection-left"),se.selection[te].classList.remove("selection-right"),se.selection[te].classList.remove("selection-top"),se.selection[te].classList.remove("selection-bottom");se.selection=[]},C=function(se){return(se=""+se).length==1&&(se="0"+se),se},L=function(se,te){let J=this,ee=J.getData(!0,!1),xe=J.selectedContainer,pe=parseInt(se.getAttribute("data-x")),ke=parseInt(se.getAttribute("data-y")),Pe=parseInt(te.getAttribute("data-x")),V=parseInt(te.getAttribute("data-y")),je=[],Oe,Ye,Me=!1;xe[0]==pe?(Oe=ke<xe[1]?ke-xe[1]:1,Ye=0):(Ye=pe<xe[0]?pe-xe[0]:1,Oe=0);let Ie=0,Se=0;for(let Ee=ke;Ee<=V;Ee++)if(!J.rows[Ee]||J.rows[Ee].element.style.display!="none"){ee[Se]==null&&(Se=0),Ie=0,xe[0]!=pe&&(Ye=pe<xe[0]?pe-xe[0]:1);for(let Ue=pe;Ue<=Pe;Ue++){if(J.records[Ee][Ue]&&!J.records[Ee][Ue].element.classList.contains("readonly")&&J.records[Ee][Ue].element.style.display!="none"&&Me==0){if(!J.selection.length&&J.options.data[Ee][Ue]!=""){Me=!0;continue}(ee[Se]==null||ee[Se][Ie]==null)&&(Ie=0);let Re=ee[Se][Ie];if(Re&&!ee[1]&&J.parent.config.autoIncrement!=0)if(!J.options.columns||!J.options.columns[Ue]||J.options.columns[Ue].type&&J.options.columns[Ue].type!="text"&&J.options.columns[Ue].type!="number"){if(J.options.columns&&J.options.columns[Ue]&&J.options.columns[Ue].type=="calendar"){let ze=new Date(Re);ze.setDate(ze.getDate()+Oe),Re=ze.getFullYear()+"-"+C(parseInt(ze.getMonth()+1))+"-"+C(ze.getDate())+" 00:00:00"}}else if((""+Re).substr(0,1)=="="){let ze=Re.match(/([A-Z]+[0-9]+)/g);if(ze){let Je=[];for(let rt=0;rt<ze.length;rt++){let at=(0,m.vu)(ze[rt],1);at[0]+=Ye,at[1]+=Oe,at[1]<0&&(at[1]=0);let nt=(0,m.t3)([at[0],at[1]]);nt!=ze[rt]&&(Je[ze[rt]]=nt)}Je&&(Re=(0,o.yB)(Re,Je))}}else Re==Number(Re)&&(Re=Number(Re)+Oe);je.push(o.k9.call(J,Ue,Ee,Re)),o.xF.call(J,Ue,Ee,je)}Ie++,xe[0]!=pe&&Ye++}Se++,Oe++}v.Dh.call(J,{action:"setValue",records:je,selection:J.selectedCell}),o.am.call(J);let Ne=je.map((function(Ee){return{x:Ee.x,y:Ee.y,value:Ee.value,oldValue:Ee.oldValue}}));c.A.call(J,"onafterchanges",J,Ne)},I=function(se){let te,J,ee=0;if(!se||se.length===0)return ee;for(te=0;te<se.length;te++)J=se.charCodeAt(te),ee=(ee<<5)-ee+J,ee|=0;return ee},M=function(se,te,J){let ee=this;if(se==1){if(ee.selectedCell&&(te>=ee.selectedCell[1]&&te<=ee.selectedCell[3]||J>=ee.selectedCell[1]&&J<=ee.selectedCell[3]))return void ee.resetSelection()}else if(ee.selectedCell&&(te>=ee.selectedCell[0]&&te<=ee.selectedCell[2]||J>=ee.selectedCell[0]&&J<=ee.selectedCell[2]))return void ee.resetSelection()},B=function(se){let te=this;if(!te.selectedCell)return[];let J=[];for(let ee=Math.min(te.selectedCell[1],te.selectedCell[3]);ee<=Math.max(te.selectedCell[1],te.selectedCell[3]);ee++)se&&te.rows[ee].element.style.display=="none"||J.push(ee);return J},Y=function(){let se=this;se.selectedCell||(se.selectedCell=[]),se.selectedCell[0]=0,se.selectedCell[1]=0,se.selectedCell[2]=se.headers.length-1,se.selectedCell[3]=se.records.length-1,se.updateSelectionFromCoords(se.selectedCell[0],se.selectedCell[1],se.selectedCell[2],se.selectedCell[3])},P=function(){let se=this;return se.selectedCell?[Math.min(se.selectedCell[0],se.selectedCell[2]),Math.min(se.selectedCell[1],se.selectedCell[3]),Math.max(se.selectedCell[0],se.selectedCell[2]),Math.max(se.selectedCell[1],se.selectedCell[3])]:null},ie=function(se){let te=this,J=P.call(te);if(!J)return[];let ee=[];for(let xe=J[1];xe<=J[3];xe++)for(let pe=J[0];pe<=J[2];pe++)se?ee.push((0,T.getCellNameFromCoords)(pe,xe)):ee.push(te.records[xe][pe]);return ee},he=function(){let se=this,te=P.call(se);if(!te)return"";let J=(0,T.getCellNameFromCoords)(te[0],te[1]),ee=(0,T.getCellNameFromCoords)(te[2],te[3]);return J===ee?se.options.worksheetName+"!"+J:se.options.worksheetName+"!"+J+":"+ee},oe=function(se,te){let J=P.call(this);return se>=J[0]&&se<=J[2]&&te>=J[1]&&te<=J[3]},be=function(){let se=P.call(this);return se?[se]:[]}},392:function(n,f,r){r.d(f,{Ar:function(){return l},ll:function(){return _},nK:function(){return A}});var c=r(978),E=r(530);let T=function(a,h){h.options.editable!=0?a.classList.remove("jtoolbar-disabled"):a.classList.add("jtoolbar-disabled")},v=function(){let a=[],h=this,u=function(){return E.eN.call(h)};a.push({content:"undo",onclick:function(){u().undo()}}),a.push({content:"redo",onclick:function(){u().redo()}}),a.push({content:"save",onclick:function(){let b=u();b&&b.download()}}),a.push({type:"divisor"}),a.push({type:"select",width:"120px",options:["Default","Verdana","Arial","Courier New"],render:function(b){return'<span style="font-family:'+b+'">'+b+"</span>"},onchange:function(b,w,C,L,I){let M=u(),B=M.getSelected(!0);if(B){let Y=I?L:"";M.setStyle(Object.fromEntries(B.map((function(P){return[P,"font-family: "+Y]}))))}},updateState:function(b,w,C){T(C,u())}}),a.push({type:"select",width:"48px",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(b){return'<span style="font-size:'+b+'">'+b+"</span>"},onchange:function(b,w,C,L){let I=u(),M=I.getSelected(!0);M&&I.setStyle(Object.fromEntries(M.map((function(B){return[B,"font-size: "+L]}))))},updateState:function(b,w,C){T(C,u())}}),a.push({type:"select",options:["left","center","right","justify"],render:function(b){return'<i class="material-icons">format_align_'+b+"</i>"},onchange:function(b,w,C,L){let I=u(),M=I.getSelected(!0);M&&I.setStyle(Object.fromEntries(M.map((function(B){return[B,"text-align: "+L]}))))},updateState:function(b,w,C){T(C,u())}}),a.push({content:"format_bold",onclick:function(b,w,C){let L=u(),I=L.getSelected(!0);I&&L.setStyle(Object.fromEntries(I.map((function(M){return[M,"font-weight:bold"]}))))},updateState:function(b,w,C){T(C,u())}}),a.push({type:"color",content:"format_color_text",k:"color",updateState:function(b,w,C){T(C,u())}}),a.push({type:"color",content:"format_color_fill",k:"background-color",updateState:function(b,w,C,L){T(C,u())}});let g=["top","middle","bottom"];return a.push({type:"select",options:["vertical_align_top","vertical_align_center","vertical_align_bottom"],render:function(b){return'<i class="material-icons">'+b+"</i>"},value:1,onchange:function(b,w,C,L,I){let M=u(),B=M.getSelected(!0);B&&M.setStyle(Object.fromEntries(B.map((function(Y){return[Y,"vertical-align: "+g[I]]}))))},updateState:function(b,w,C){T(C,u())}}),a.push({content:"web",tooltip:jSuites.translate("Merge the selected cells"),onclick:function(){let b=u();if(b.selectedCell&&confirm(jSuites.translate("The merged cells will retain the value of the top-left cell only. Are you sure?"))){let w=[Math.min(b.selectedCell[0],b.selectedCell[2]),Math.min(b.selectedCell[1],b.selectedCell[3]),Math.max(b.selectedCell[0],b.selectedCell[2]),Math.max(b.selectedCell[1],b.selectedCell[3])],C=(0,c.getCellNameFromCoords)(w[0],w[1]);if(b.records[w[1]][w[0]].element.getAttribute("data-merged"))b.removeMerge(C);else{let L=w[2]-w[0]+1,I=w[3]-w[1]+1;L===1&&I===1||b.setMerge(C,L,I)}}},updateState:function(b,w,C){T(C,u())}}),a.push({type:"select",options:["border_all","border_outer","border_inner","border_horizontal","border_vertical","border_left","border_top","border_right","border_bottom","border_clear"],columns:5,render:function(b){return'<i class="material-icons">'+b+"</i>"},right:!0,onchange:function(b,w,C,L){let I=u();if(I.selectedCell){let M=[Math.min(I.selectedCell[0],I.selectedCell[2]),Math.min(I.selectedCell[1],I.selectedCell[3]),Math.max(I.selectedCell[0],I.selectedCell[2]),Math.max(I.selectedCell[1],I.selectedCell[3])],B=L;if(M){let Y=w.thickness||1,P=w.color||"black",ie=w.style||"solid";ie==="double"&&(Y+=2);let he={},oe=M[0],be=M[1],se=M[2],te=M[3],J=function(ee,xe,pe){let ke=["","","",""];ke[0]=(B==="border_top"||B==="border_outer")&&pe===be||(B==="border_inner"||B==="border_horizontal")&&pe>be||B==="border_all"?"border-top: "+Y+"px "+ie+" "+P:"border-top: ",ke[1]=B!=="border_all"&&B!=="border_right"&&B!=="border_outer"||xe!==se?"border-right: ":"border-right: "+Y+"px "+ie+" "+P,ke[2]=B!=="border_all"&&B!=="border_bottom"&&B!=="border_outer"||pe!==te?"border-bottom: ":"border-bottom: "+Y+"px "+ie+" "+P,ke[3]=(B==="border_left"||B==="border_outer")&&xe===oe||(B==="border_inner"||B==="border_vertical")&&xe>oe||B==="border_all"?"border-left: "+Y+"px "+ie+" "+P:"border-left: ",he[ee]=ke.join(";")};for(let ee=M[1];ee<=M[3];ee++)for(let xe=M[0];xe<=M[2];xe++)J((0,c.getCellNameFromCoords)(xe,ee),xe,ee),I.records[ee][xe].element.getAttribute("data-merged")&&J((0,c.getCellNameFromCoords)(M[0],M[1]),xe,ee);Object.keys(he)&&I.setStyle(he)}}},onload:function(b,w){let C=document.createElement("div"),L=document.createElement("div");C.appendChild(L);let I=jSuites.color(L,{closeOnChange:!1,onchange:function(Y,P){Y.parentNode.children[1].style.color=P,w.color=P}}),M=document.createElement("i");M.classList.add("material-icons"),M.innerHTML="color_lens",M.onclick=function(){I.open()},C.appendChild(M),b.children[1].appendChild(C),L=document.createElement("div"),jSuites.picker(L,{type:"select",data:[1,2,3,4,5],render:function(Y){return'<div style="height: '+Y+'px; width: 30px; background-color: black;"></div>'},onchange:function(Y,P,ie,he){w.thickness=he},width:"50px"}),b.children[1].appendChild(L);let B=document.createElement("div");jSuites.picker(B,{type:"select",data:["solid","dotted","dashed","double"],render:function(Y){return Y==="double"?'<div style="width: 30px; border-top: 3px '+Y+' black;"></div>':'<div style="width: 30px; border-top: 2px '+Y+' black;"></div>'},onchange:function(Y,P,ie,he){w.style=he},width:"50px"}),b.children[1].appendChild(B),L=document.createElement("div"),L.style.flex="1",b.children[1].appendChild(L)},updateState:function(b,w,C){T(C,u())}}),a.push({type:"divisor"}),a.push({content:"fullscreen",tooltip:"Toggle Fullscreen",onclick:function(b,w,C){C.children[0].textContent==="fullscreen"?(h.fullscreen(!0),C.children[0].textContent="fullscreen_exit"):(h.fullscreen(!1),C.children[0].textContent="fullscreen")},updateState:function(b,w,C,L){L.parent.config.fullscreen===!0?C.children[0].textContent="fullscreen_exit":C.children[0].textContent="fullscreen"}}),a},o=function(a){let h=this,u=a.items;for(let g=0;g<u.length;g++)u[g].tooltip&&(u[g].title=u[g].tooltip,delete u[g].tooltip),u[g].type=="select"?u[g].options?(u[g].data=u[g].options,delete u[g].options):(u[g].data=u[g].v,delete u[g].v,u[g].k&&!u[g].onchange&&(u[g].onchange=function(b,w,C){let L=E.eN.call(h),I=L.getSelected(!0);L.setStyle(Object.fromEntries(I.map((function(M){return[M,u[g].k+": "+C]}))))})):u[g].type=="color"&&(u[g].type="i",u[g].onclick=function(b,w,C){C.color||(jSuites.color(C,{onchange:function(L,I){let M=E.eN.call(h),B=M.getSelected(!0);M.setStyle(Object.fromEntries(B.map((function(Y){return[Y,u[g].k+": "+I]}))))},onopen:function(L){L.color.select("")}}),C.color.open())})},m=function(a){let h=this,u=document.createElement("div");return u.classList.add("jss_toolbar"),o.call(h,a),typeof h.plugins=="object"&&Object.entries(h.plugins).forEach((function([,g]){if(typeof g.toolbar=="function"){let b=g.toolbar(a);b&&(a=b)}})),jSuites.toolbar(u,a),u},A=function(a){a.parent.toolbar&&a.parent.toolbar.toolbar.update(a)},_=function(){let a=this;if(a.config.toolbar&&!a.toolbar){let h;Array.isArray(a.config.toolbar)?h={items:a.config.toolbar}:typeof a.config.toolbar=="object"?h=a.config.toolbar:(h={items:v.call(a)},typeof a.config.toolbar=="function"&&(h=a.config.toolbar(h))),a.toolbar=a.element.insertBefore(m.call(a,h),a.element.children[1])}},l=function(){let a=this;a.toolbar&&(a.toolbar.parentNode.removeChild(a.toolbar),delete a.toolbar)}}},__webpack_module_cache__={};function __webpack_require__(n){var f=__webpack_module_cache__[n];if(f!==void 0)return f.exports;var r=__webpack_module_cache__[n]={exports:{}};return __webpack_modules__[n](r,r.exports,__webpack_require__),r.exports}__webpack_require__.d=function(n,f){for(var r in f)__webpack_require__.o(f,r)&&!__webpack_require__.o(n,r)&&Object.defineProperty(n,r,{enumerable:!0,get:f[r]})},__webpack_require__.o=function(n,f){return Object.prototype.hasOwnProperty.call(n,f)},__webpack_require__.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})};var __webpack_exports__={};__webpack_require__.d(__webpack_exports__,{default:function(){return src}});let lib={jspreadsheet:{}};var libraryBase=lib,dispatch=__webpack_require__(805),internal=__webpack_require__(530),utils_history=__webpack_require__(911);let openEditor=function(n,f,r){let c=this,E=n.getAttribute("data-y"),T=n.getAttribute("data-x");dispatch.A.call(c,"oneditionstart",c,n,parseInt(T),parseInt(E)),T>0&&(c.records[E][T-1].element.style.overflow="hidden");let v=function(o){let m=n.getBoundingClientRect(),A=document.createElement(o);return A.style.width=m.width+"px",A.style.height=m.height-2+"px",A.style.minHeight=m.height-2+"px",n.classList.add("editor"),n.innerHTML="",n.appendChild(A),A};if(n.classList.contains("readonly")!=1){if(c.edition=[c.records[E][T].element,c.records[E][T].element.innerHTML,T,E],c.options.columns&&c.options.columns[T]&&typeof c.options.columns[T].type=="object")c.options.columns[T].type.openEditor(n,c.options.data[E][T],parseInt(T),parseInt(E),c,c.options.columns[T],r),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]);else if(!(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="hidden"))if(c.options.columns&&c.options.columns[T]&&(c.options.columns[T].type=="checkbox"||c.options.columns[T].type=="radio")){let o=!n.children[0].checked;c.setValue(n,o),c.edition=null}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="dropdown"){let o,m=c.options.data[E][T];c.options.columns[T].multiple&&!Array.isArray(m)&&(m=m.split(";")),o=typeof c.options.columns[T].filter=="function"?c.options.columns[T].filter(c.element,n,T,E,c.options.columns[T].source):c.options.columns[T].source;let A=[];if(o)for(let a=0;a<o.length;a++)A.push(o[a]);let _=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]);let l={data:A,multiple:!!c.options.columns[T].multiple,autocomplete:!!c.options.columns[T].autocomplete,opened:!0,value:m,width:"100%",height:_.style.minHeight,position:c.options.tableOverflow==1||c.parent.config.fullscreen==1,onclose:function(){closeEditor.call(c,n,!0)}};c.options.columns[T].options&&c.options.columns[T].options.type&&(l.type=c.options.columns[T].options.type),jSuites.dropdown(_,l)}else if(c.options.columns&&c.options.columns[T]&&(c.options.columns[T].type=="calendar"||c.options.columns[T].type=="color")){let o=c.options.data[E][T],m=v("input");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]),m.value=o;let A=c.options.columns[T].options?{...c.options.columns[T].options}:{};if(c.options.tableOverflow!=1&&c.parent.config.fullscreen!=1||(A.position=!0),A.value=c.options.data[E][T],A.opened=!0,A.onclose=function(_,l){closeEditor.call(c,n,!0)},c.options.columns[T].type=="color"){jSuites.color(m,A);let _=n.getBoundingClientRect();A.position&&(m.nextSibling.children[1].style.top=_.top+_.height+"px",m.nextSibling.children[1].style.left=_.left+"px")}else A.format||(A.format="YYYY-MM-DD"),jSuites.calendar(m,A);m.focus()}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="html"){let o=c.options.data[E][T],m=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]),m.style.position="relative";let A=document.createElement("div");A.classList.add("jss_richtext"),m.appendChild(A),jSuites.editor(A,{focus:!0,value:o});let _=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<_.bottom+l.height?A.style.top=_.bottom-(l.height+2)+"px":A.style.top=_.top+"px",window.innerWidth<_.left+l.width?A.style.left=_.right-(l.width+2)+"px":A.style.left=_.left+"px"}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="image"){let o=n.children[0],m=v("div");dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]),m.style.position="relative";let A=document.createElement("div");A.classList.add("jclose"),o&&o.src&&A.appendChild(o),m.appendChild(A),jSuites.image(A,c.options.columns[T]);let _=n.getBoundingClientRect(),l=A.getBoundingClientRect();window.innerHeight<_.bottom+l.height?A.style.top=_.top-(l.height+2)+"px":A.style.top=_.top+"px",A.style.left=_.left+"px"}else{let o=f==1?"":c.options.data[E][T],m;m=c.options.columns&&c.options.columns[T]&&c.options.columns[T].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[T]&&c.options.columns[T].wordWrap==1)?v("input"):v("textarea"),dispatch.A.call(c,"oncreateeditor",c,n,parseInt(T),parseInt(E),null,c.options.columns[T]),m.focus(),m.value=o;let A=c.options.columns&&c.options.columns[T];if(!(0,internal.dw)(o)&&A){let _=(0,internal.rS)(A);if(_){if(!A.disabledMaskOnEdition)if(A.mask){let l=A.mask.split(";");m.setAttribute("data-mask",l[0])}else A.locale&&m.setAttribute("data-locale",A.locale);_.input=m,m.mask=_,jSuites.mask.render(o,_,!1)}}m.onblur=function(){closeEditor.call(c,n,!0)},m.scrollLeft=m.scrollWidth}}},closeEditor=function(n,f){let r=this,c=parseInt(n.getAttribute("data-x")),E=parseInt(n.getAttribute("data-y")),T;if(f==1){if(r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object")T=r.options.columns[c].type.closeEditor(n,f,parseInt(c),parseInt(E),r,r.options.columns[c]);else if(!(r.options.columns&&r.options.columns[c]&&(r.options.columns[c].type=="checkbox"||r.options.columns[c].type=="radio"||r.options.columns[c].type=="hidden")))if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown")T=n.children[0].dropdown.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar")T=n.children[0].calendar.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color")T=n.children[0].color.close(!0);else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="html")T=n.children[0].children[0].editor.getData();else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="image"){let v=n.children[0].children[0].children[0];T=v&&v.tagName=="IMG"?v.src:""}else if(r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="numeric")T=n.children[0].value,(""+T).substr(0,1)!="="&&T==""&&(T=r.options.columns[c].allowEmpty?"":0),n.children[0].onblur=null;else{T=n.children[0].value,n.children[0].onblur=null;let v=r.options.columns&&r.options.columns[c];if(v){let o=(0,internal.rS)(v);if(o&&T!==""&&!(0,internal.dw)(T)&&typeof T!="number"){let m=jSuites.mask.extract(T,o,!0);m&&m.value!==""&&(T=m.value)}}}r.options.data[E][c]==T?n.innerHTML=r.edition[1]:r.setValue(n,T)}else r.options.columns&&r.options.columns[c]&&typeof r.options.columns[c].type=="object"?r.options.columns[c].type.closeEditor(n,f,parseInt(c),parseInt(E),r,r.options.columns[c]):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="dropdown"?n.children[0].dropdown.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="calendar"?n.children[0].calendar.close(!0):r.options.columns&&r.options.columns[c]&&r.options.columns[c].type=="color"?n.children[0].color.close(!0):n.children[0].onblur=null,n.innerHTML=r.edition&&r.edition[1]?r.edition[1]:"";dispatch.A.call(r,"oneditionend",r,n,c,E,T,f),n.classList.remove("editor"),r.edition=null},setCheckRadioValue=function(){let n=this,f=[],r=Object.keys(n.highlighted);for(let c=0;c<r.length;c++){let E=n.highlighted[c].element.getAttribute("data-x"),T=n.highlighted[c].element.getAttribute("data-y");n.options.columns[E].type!="checkbox"&&n.options.columns[E].type!="radio"||f.push(internal.k9.call(n,E,T,!n.options.data[T][E]))}if(f.length){utils_history.Dh.call(n,{action:"setValue",records:f,selection:n.selectedCell});let c=f.map((function(E){return{x:E.x,y:E.y,value:E.value,oldValue:E.oldValue}}));dispatch.A.call(n,"onafterchanges",n,c)}};var lazyLoading=__webpack_require__(497);let upGet=function(n,f){let r=this;n=parseInt(n);for(let c=(f=parseInt(f))-1;c>=0;c--)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[f][n].element)continue;f=c;break}return f},upVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let T=0;T<E;T++)if(r.records[T][c].element.style.display!="none"&&r.rows[T].element.style.display!="none"){E=T;break}}else E=upGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},up=function(n,f){let r=this;if(n?r.selectedCell[3]>0&&upVisible.call(r,1,f?0:1):(r.selectedCell[1]>0&&upVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)if(r.selectedCell[1]==0||r.selectedCell[3]==0)lazyLoading.wu.call(r,0),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else if(lazyLoading.AG.call(r))r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]);else{let c=parseInt(r.tbody.firstChild.getAttribute("data-y"));r.selectedCell[1]-c<30&&(lazyLoading.G_.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]))}else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,1)},rightGet=function(n,f){let r=this;n=parseInt(n),f=parseInt(f);for(let c=n+1;c<r.headers.length;c++)if(r.records[f][c].element.style.display!="none"){if(r.records[f][c].element.getAttribute("data-merged")&&r.records[f][c].element==r.records[f][n].element)continue;n=c;break}return n},rightVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let T=r.headers.length-1;T>c;T--)if(r.records[E][T].element.style.display!="none"){c=T;break}}else c=rightGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},right=function(n,f){let r=this;n?r.selectedCell[2]<r.headers.length-1&&rightVisible.call(r,1,f?0:1):(r.selectedCell[0]<r.headers.length-1&&rightVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,2)},downGet=function(n,f){let r=this;n=parseInt(n);for(let c=(f=parseInt(f))+1;c<r.rows.length;c++)if(r.records[c][n].element.style.display!="none"&&r.rows[c].element.style.display!="none"){if(r.records[c][n].element.getAttribute("data-merged")&&r.records[c][n].element==r.records[f][n].element)continue;f=c;break}return f},downVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let T=r.rows.length-1;T>E;T--)if(r.records[T][c].element.style.display!="none"&&r.rows[T].element.style.display!="none"){E=T;break}}else E=downGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},down=function(n,f){let r=this;if(n?r.selectedCell[3]<r.records.length-1&&downVisible.call(r,1,f?0:1):(r.selectedCell[1]<r.records.length-1&&downVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),r.options.lazyLoading==1)r.selectedCell[1]==r.records.length-1||r.selectedCell[3]==r.records.length-1?(lazyLoading.wu.call(r,-1),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3])):lazyLoading.AG.call(r)?r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]):parseInt(r.tbody.lastChild.getAttribute("data-y"))-r.selectedCell[3]<30&&(lazyLoading.p6.call(r),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]));else if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}internal.Rs.call(r,3)},leftGet=function(n,f){let r=this;n=parseInt(n),f=parseInt(f);for(let c=n-1;c>=0;c--)if(r.records[f][c].element.style.display!="none"){if(r.records[f][c].element.getAttribute("data-merged")&&r.records[f][c].element==r.records[f][n].element)continue;n=c;break}return n},leftVisible=function(n,f){let r=this,c,E;if(n==0?(c=parseInt(r.selectedCell[0]),E=parseInt(r.selectedCell[1])):(c=parseInt(r.selectedCell[2]),E=parseInt(r.selectedCell[3])),f==0){for(let T=0;T<c;T++)if(r.records[E][T].element.style.display!="none"){c=T;break}}else c=leftGet.call(r,c,E);n==0?(r.selectedCell[0]=c,r.selectedCell[1]=E):(r.selectedCell[2]=c,r.selectedCell[3]=E)},left=function(n,f){let r=this;n?r.selectedCell[2]>0&&leftVisible.call(r,1,f?0:1):(r.selectedCell[0]>0&&leftVisible.call(r,0,f?0:1),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,0)},first=function(n,f){let r=this;if(n?f?r.selectedCell[3]=0:leftVisible.call(r,1,0):(f?r.selectedCell[1]=0:leftVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=0&&r.selectedCell[3]!=0){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,0);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,1)},last=function(n,f){let r=this;if(n?f?r.selectedCell[3]=r.records.length-1:rightVisible.call(r,1,0):(f?r.selectedCell[1]=r.records.length-1:rightVisible.call(r,0,0),r.selectedCell[2]=r.selectedCell[0],r.selectedCell[3]=r.selectedCell[1]),r.options.lazyLoading!=1||r.selectedCell[1]!=r.records.length-1&&r.selectedCell[3]!=r.records.length-1){if(r.options.pagination>0){let c=r.whichPage(r.selectedCell[3]);c!=r.pageNumber&&r.page(c)}}else lazyLoading.wu.call(r,-1);r.updateSelectionFromCoords(r.selectedCell[0],r.selectedCell[1],r.selectedCell[2],r.selectedCell[3]),internal.Rs.call(r,3)};var merges=__webpack_require__(910),selection=__webpack_require__(657),helpers=__webpack_require__(978),internalHelpers=__webpack_require__(689);let copy=function(n,f,r,c,E,T,v){let o=this;f||(f="	");let m=new RegExp(f,"ig"),A=[],_=[],l=[],a=[],h=[],u=o.options.data[0].length,g=o.options.data.length,b="",w=!1,C="",L="",I=0,M=0,B=0,Y=0,P=!0;for(let oe=0;oe<g;oe++)for(let be=0;be<u;be++)n&&!o.records[oe][be].element.classList.contains("highlight")||(B<=be&&(B=be),Y<=oe&&(Y=oe));if(u===B+1&&Y+1,E&&(o.parent.config.includeHeadersOnDownload==1||c)){if(o.options.nestedHeaders&&o.options.nestedHeaders.length>0){b=o.options.nestedHeaders;for(let oe=0;oe<b.length;oe++){let be=[];for(let se=0;se<b[oe].length;se++){let te=parseInt(b[oe][se].colspan);be.push(b[oe][se].title);for(let J=0;J<te-1;J++)be.push("")}L+=be.join(f)+`\r
`}}w=!0}o.style=[];for(let oe=0;oe<g;oe++){_=[],l=[];for(let be=0;be<u;be++)if(!n||o.records[oe][be].element.classList.contains("highlight")){w==1&&A.push(o.headers[be].textContent);let se,te=o.options.data[oe][be];te.match&&(te.match(m)||te.match(/,/g)||te.match(/\n/)||te.match(/\"/))&&(te=te.replace(new RegExp('"',"g"),'""'),te='"'+te+'"'),_.push(te),o.options.columns&&o.options.columns[be]&&(o.options.columns[be].type=="checkbox"||o.options.columns[be].type=="radio")?se=te:(se=o.records[oe][be].element.innerHTML,se.match&&(se.match(m)||se.match(/,/g)||se.match(/\n/)||se.match(/\"/))&&(se=se.replace(new RegExp('"',"g"),'""'),se='"'+se+'"')),l.push(se),b=o.records[oe][be].element.getAttribute("style"),b=b.replace("display: none;",""),o.style.push(b||"")}_.length&&(w&&(I=_.length,a.push(A.join(f))),a.push(_.join(f))),l.length&&(M++,w&&(h.push(A.join(f)),w=!1),h.push(l.join(f)))}u==I&&g==M&&(C=L);let ie=C+a.join(`\r
`),he=C+h.join(`\r
`);if(!r){let oe=[Math.min(o.selectedCell[0],o.selectedCell[2]),Math.min(o.selectedCell[1],o.selectedCell[3]),Math.max(o.selectedCell[0],o.selectedCell[2]),Math.max(o.selectedCell[1],o.selectedCell[3])],be=dispatch.A.call(o,"oncopy",o,oe,he,T);if(be)he=be;else if(be===!1)return!1;o.textarea.value=he,o.textarea.select(),document.execCommand("copy")}if(o.data=v==1?he:ie,o.hashString=selection.tW.call(o,o.data),!r&&(selection.kA.call(o),o.highlighted))for(let oe=0;oe<o.highlighted.length;oe++)o.highlighted[oe].element.classList.add("copying"),o.highlighted[oe].element.classList.contains("highlight-left")&&o.highlighted[oe].element.classList.add("copying-left"),o.highlighted[oe].element.classList.contains("highlight-right")&&o.highlighted[oe].element.classList.add("copying-right"),o.highlighted[oe].element.classList.contains("highlight-top")&&o.highlighted[oe].element.classList.add("copying-top"),o.highlighted[oe].element.classList.contains("highlight-bottom")&&o.highlighted[oe].element.classList.add("copying-bottom");return o.data},paste=function(n,f,r){let c=this,E=(0,selection.tW)(r),T=E==c.hashString?c.style:null;E==c.hashString&&(r=c.data),r=(0,helpers.parseCSV)(r,"	");let v=c.selectedCell[2]-n+1,o=c.selectedCell[3]-f+1,m=r[0].length;if(v>1&Number.isInteger(v/m)){let l=v/m;if(T){let h=[];for(let u=0;u<T.length;u+=m){let g=T.slice(u,u+m);for(let b=0;b<l;b++)h.push(...g)}T=h}r=r.map((function(h,u){return Array.apply(null,{length:l*h.length}).map((function(b,w){return h[w%h.length]}))}))}let A=r.length;if(o>1&Number.isInteger(o/A)){let l=o/A;if(T){let h=[];for(let u=0;u<l;u++)h.push(...T);T=h}r=Array.apply(null,{length:l*A}).map((function(h,u){return r[u%A]}))}let _=dispatch.A.call(c,"onbeforepaste",c,r.map((function(l){return l.map((function(a){return{value:a}}))})),n,f);if(_===!1)return!1;if(_&&(r=_),n!=null&&f!=null&&r){let l=0,a=0,h=[],u={},g={},b=0,w=parseInt(n),C=parseInt(f),L=null,I=c.headers.slice(w).filter((be=>be.style.display==="none")).length,M=w+I+r[0].length,B=c.headers.length;M>B&&(c.skipUpdateTableReferences=!0,c.insertColumn(M-B));let Y=c.rows.slice(C).filter((be=>be.element.style.display==="none")).length,P=C+Y+r.length,ie=c.rows.length;for(P>ie&&(c.skipUpdateTableReferences=!0,c.insertRow(P-ie)),c.skipUpdateTableReferences&&(c.skipUpdateTableReferences=!1,internal.o8.call(c));L=r[a];){for(l=0,w=parseInt(n);L[l]!=null;){let be=L[l];c.options.columns&&c.options.columns[l]&&c.options.columns[l].type=="calendar"&&(be=jSuites.calendar.extractDateFromString(be,c.options.columns[l].options&&c.options.columns[l].options.format||"YYYY-MM-DD"));let se=internal.k9.call(c,w,C,be);if(h.push(se),internal.xF.call(c,w,C,h),T&&T[b]){let te=(0,internalHelpers.t3)([w,C]);u[te]=T[b],g[te]=c.getStyle(te),c.records[C][w].element.setAttribute("style",T[b]),b++}if(l++,L[l]!=null){if(w>=c.headers.length-1){if(c.options.allowInsertColumn==0)break;c.insertColumn()}w=rightGet.call(c,w,C)}}if(a++,r[a]){if(C>=c.rows.length-1){if(c.options.allowInsertRow==0)break;c.insertRow()}C=downGet.call(c,n,C)}}selection.AH.call(c,n,f,w,C),utils_history.Dh.call(c,{action:"setValue",records:h,selection:c.selectedCell,newStyle:u,oldStyle:g}),internal.am.call(c);let he=[];for(let be=0;be<r.length;be++)for(let se=0;se<r[be].length;se++)he.push({x:se+n,y:be+f,value:r[be][se]});dispatch.A.call(c,"onpaste",c,he);let oe=h.map((function(be){return{x:be.x,y:be.y,value:be.value,oldValue:be.oldValue}}));dispatch.A.call(c,"onafterchanges",c,oe)}(0,selection.kA)()};var filter=__webpack_require__(829),footer=__webpack_require__(160);let getNumberOfColumns=function(){let n=this,f=n.options.columns&&n.options.columns.length||0;if(n.options.data&&n.options.data[0]!==void 0){let r=Object.keys(n.options.data[0]);r.length>f&&(f=r.length)}return n.options.minDimensions&&n.options.minDimensions[0]>f&&(f=n.options.minDimensions[0]),f},createCellHeader=function(n){let f=this,r=f.options.columns&&f.options.columns[n]&&f.options.columns[n].width||f.options.defaultColWidth||100,c=f.options.columns&&f.options.columns[n]&&f.options.columns[n].align||f.options.defaultColAlign||"center";f.headers[n]=document.createElement("td"),f.headers[n].textContent=f.options.columns&&f.options.columns[n]&&f.options.columns[n].title||(0,helpers.getColumnName)(n),f.headers[n].setAttribute("data-x",n),f.headers[n].style.textAlign=c,f.options.columns&&f.options.columns[n]&&f.options.columns[n].title&&f.headers[n].setAttribute("title",f.headers[n].innerText),f.options.columns&&f.options.columns[n]&&f.options.columns[n].id&&f.headers[n].setAttribute("id",f.options.columns[n].id);let E=document.createElement("col");E.setAttribute("width",r),f.cols[n]={colElement:E,x:n},f.options.columns&&f.options.columns[n]&&f.options.columns[n].type=="hidden"&&(f.headers[n].style.display="none",E.style.display="none")},insertColumn=function(n,f,r,c){let E=this;if(E.options.allowInsertColumn!=0){let T,v=[];Array.isArray(n)?(T=1,n&&(v=n)):T=typeof n=="number"?n:1,r=!!r;let o=Math.max(E.options.columns.length,...E.options.data.map((function(w){return w.length})))-1;(f==null||f>=parseInt(o)||f<0)&&(f=o),c||(c=[]);for(let w=0;w<T;w++)c[w]||(c[w]={});let m=[];if(Array.isArray(n)){let w=[];for(let L=0;L<E.options.data.length;L++)w.push(L<n.length?n[L]:"");let C={column:f+(r?0:1),options:Object.assign({},c[0]),data:w};m.push(C)}else for(let w=0;w<n;w++){let C={column:f+w+(r?0:1),options:Object.assign({},c[w])};m.push(C)}if(dispatch.A.call(E,"onbeforeinsertcolumn",E,m)===!1)return!1;if(E.options.mergeCells&&Object.keys(E.options.mergeCells).length>0&&merges.Lt.call(E,f,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;E.destroyMerge()}let A=r?f:f+1;E.options.columns=(0,internalHelpers.Hh)(E.options.columns,A,c);let _=E.headers.splice(A),l=E.cols.splice(A),a=[],h=[],u=[],g=[],b=[];for(let w=A;w<T+A;w++)createCellHeader.call(E,w),E.headerContainer.insertBefore(E.headers[w],E.headerContainer.children[w+1]),E.colgroupContainer.insertBefore(E.cols[w].colElement,E.colgroupContainer.children[w+1]),a.push(E.headers[w]),h.push(E.cols[w]);if(E.options.footers)for(let w=0;w<E.options.footers.length;w++){b[w]=[];for(let C=0;C<T;C++)b[w].push("");E.options.footers[w].splice(A,0,b[w])}for(let w=0;w<E.options.data.length;w++){let C=E.options.data[w].splice(A),L=E.records[w].splice(A);g[w]=[],u[w]=[];for(let I=A;I<T+A;I++){let M=v[w]?v[w]:"";E.options.data[w][I]=M;let B=internal.P9.call(E,I,w,E.options.data[w][I]);E.records[w][I]={element:B,y:w},E.rows[w]&&E.rows[w].element.insertBefore(B,E.rows[w].element.children[I+1]),E.options.columns&&E.options.columns[I]&&typeof E.options.columns[I].render=="function"&&E.options.columns[I].render(B,M,parseInt(I),parseInt(w),E,E.options.columns[I]),g[w].push(M),u[w].push({element:B,x:I,y:w})}Array.prototype.push.apply(E.options.data[w],C),Array.prototype.push.apply(E.records[w],L)}Array.prototype.push.apply(E.headers,_),Array.prototype.push.apply(E.cols,l);for(let w=A;w<E.cols.length;w++)E.cols[w].x=w;for(let w=0;w<E.records.length;w++)for(let C=0;C<E.records[w].length;C++)E.records[w][C].x=C;if(E.options.nestedHeaders&&E.options.nestedHeaders.length>0&&E.options.nestedHeaders[0]&&E.options.nestedHeaders[0][0])for(let w=0;w<E.options.nestedHeaders.length;w++){let C=parseInt(E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan)+T;E.options.nestedHeaders[w][E.options.nestedHeaders[w].length-1].colspan=C,E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("colspan",C);let L=E.thead.children[w].children[E.thead.children[w].children.length-1].getAttribute("data-column");L=L.split(",");for(let I=A;I<T+A;I++)L.push(I);E.thead.children[w].children[E.thead.children[w].children.length-1].setAttribute("data-column",L)}utils_history.Dh.call(E,{action:"insertColumn",columnNumber:f,numOfColumns:T,insertBefore:r,columns:c,headers:a,cols:h,records:u,footers:b,data:g}),internal.o8.call(E),dispatch.A.call(E,"oninsertcolumn",E,m)}},moveColumn=function(n,f){let r=this;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0){let T;if(T=n>f?1:0,merges.Lt.call(r,n).length||merges.Lt.call(r,f,T).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}}if((n=parseInt(n))>(f=parseInt(f))){r.headerContainer.insertBefore(r.headers[n],r.headers[f]),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[f].colElement);for(let T=0;T<r.rows.length;T++)r.rows[T].element.insertBefore(r.records[T][n].element,r.records[T][f].element)}else{r.headerContainer.insertBefore(r.headers[n],r.headers[f].nextSibling),r.colgroupContainer.insertBefore(r.cols[n].colElement,r.cols[f].colElement.nextSibling);for(let T=0;T<r.rows.length;T++)r.rows[T].element.insertBefore(r.records[T][n].element,r.records[T][f].element.nextSibling)}r.options.columns.splice(f,0,r.options.columns.splice(n,1)[0]),r.headers.splice(f,0,r.headers.splice(n,1)[0]),r.cols.splice(f,0,r.cols.splice(n,1)[0]);let c=Math.min(n,f),E=Math.max(n,f);for(let T=0;T<r.rows.length;T++)r.options.data[T].splice(f,0,r.options.data[T].splice(n,1)[0]),r.records[T].splice(f,0,r.records[T].splice(n,1)[0]);for(let T=c;T<=E;T++)r.cols[T].x=T;for(let T=0;T<r.records.length;T++)for(let v=c;v<=E;v++)r.records[T][v].x=v;if(r.options.footers)for(let T=0;T<r.options.footers.length;T++)r.options.footers[T].splice(f,0,r.options.footers[T].splice(n,1)[0]);utils_history.Dh.call(r,{action:"moveColumn",oldValue:n,newValue:f}),internal.o8.call(r),dispatch.A.call(r,"onmovecolumn",r,n,f,1)},deleteColumn=function(n,f){let r=this;if(r.options.allowDeleteColumn!=0)if(r.headers.length>1){if(n==null){let T=r.getSelectedColumns(!0);T.length?(n=parseInt(T[0]),f=parseInt(T.length)):(n=r.headers.length-1,f=1)}let c=r.options.data[0].length-1;(n==null||n>c||n<0)&&(n=c),f||(f=1),f>r.options.data[0].length-n&&(f=r.options.data[0].length-n);let E=[];for(let T=0;T<f;T++)E.push(T+n);if(dispatch.A.call(r,"onbeforedeletecolumn",r,E)===!1)return!1;if(parseInt(n)>-1){let T=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let a=n;a<n+f;a++)merges.Lt.call(r,a,null).length&&(T=!0);if(T){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}let v=r.options.columns?r.options.columns.splice(n,f):void 0;for(let a=n;a<n+f;a++)r.cols[a].colElement.className="",r.headers[a].className="",r.cols[a].colElement.parentNode.removeChild(r.cols[a].colElement),r.headers[a].parentNode.removeChild(r.headers[a]);let o=r.headers.splice(n,f),m=r.cols.splice(n,f),A=[],_=[],l=[];for(let a=0;a<r.options.data.length;a++)for(let h=n;h<n+f;h++)r.records[a][h].element.className="",r.records[a][h].element.parentNode.removeChild(r.records[a][h].element);for(let a=0;a<r.options.data.length;a++)_[a]=r.options.data[a].splice(n,f),A[a]=r.records[a].splice(n,f);for(let a=n;a<r.cols.length;a++)r.cols[a].x=a;for(let a=0;a<r.records.length;a++)for(let h=n;h<r.records[a].length;h++)r.records[a][h].x=h;if(r.options.footers)for(let a=0;a<r.options.footers.length;a++)l[a]=r.options.footers[a].splice(n,f);if(selection.at.call(r,0,n,n+f-1),r.options.nestedHeaders&&r.options.nestedHeaders.length>0&&r.options.nestedHeaders[0]&&r.options.nestedHeaders[0][0])for(let a=0;a<r.options.nestedHeaders.length;a++){let h=parseInt(r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan)-f;r.options.nestedHeaders[a][r.options.nestedHeaders[a].length-1].colspan=h,r.thead.children[a].children[r.thead.children[a].children.length-1].setAttribute("colspan",h)}utils_history.Dh.call(r,{action:"deleteColumn",columnNumber:n,numOfColumns:f,insertBefore:1,columns:v,headers:o,cols:m,records:A,footers:l,data:_}),internal.o8.call(r),dispatch.A.call(r,"ondeletecolumn",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last column")},getWidth=function(n){let f=this,r;if(n===void 0){r=[];for(let c=0;c<f.headers.length;c++)r.push(f.options.columns&&f.options.columns[c]&&f.options.columns[c].width||f.options.defaultColWidth||100)}else r=parseInt(f.cols[n].colElement.getAttribute("width"));return r},setWidth=function(n,f,r){let c=this;if(f){if(Array.isArray(n)){r||(r=[]);for(let E=0;E<n.length;E++){r[E]||(r[E]=parseInt(c.cols[n[E]].colElement.getAttribute("width")));let T=Array.isArray(f)&&f[E]?f[E]:f;c.cols[n[E]].colElement.setAttribute("width",T),c.options.columns||(c.options.columns=[]),c.options.columns[n[E]]||(c.options.columns[n[E]]={}),c.options.columns[n[E]].width=T}}else r||(r=parseInt(c.cols[n].colElement.getAttribute("width"))),c.cols[n].colElement.setAttribute("width",f),c.options.columns||(c.options.columns=[]),c.options.columns[n]||(c.options.columns[n]={}),c.options.columns[n].width=f;utils_history.Dh.call(c,{action:"setWidth",column:n,oldValue:r,newValue:f}),dispatch.A.call(c,"onresizecolumn",c,n,f,r),selection.Aq.call(c)}},showColumn=function(n){let f=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];f.headers[c].style.display="",f.cols[c].colElement.style.display="",f.filter&&f.filter.children.length>c+1&&(f.filter.children[c+1].style.display="");for(let E=0;E<f.options.data.length;E++)f.records[E][c].element.style.display=""}f.options.footers&&footer.e.call(f),f.resetSelection()},hideColumn=function(n){let f=this;Array.isArray(n)||(n=[n]);for(let r=0;r<n.length;r++){let c=n[r];f.headers[c].style.display="none",f.cols[c].colElement.style.display="none",f.filter&&f.filter.children.length>c+1&&(f.filter.children[c+1].style.display="none");for(let E=0;E<f.options.data.length;E++)f.records[E][c].element.style.display="none"}f.options.footers&&footer.e.call(f),f.resetSelection()},getColumnData=function(n,f){let r=this,c=[];for(let E=0;E<r.options.data.length;E++)f?c.push(r.records[E][n].element.innerHTML):c.push(r.options.data[E][n]);return c},setColumnData=function(n,f,r){let c=this;for(let E=0;E<c.rows.length;E++){let T=(0,internalHelpers.t3)([n,E]);f[E]!=null&&c.setValue(T,f[E],r)}},createRow=function(n,f){let r=this;r.records[n]||(r.records[n]=[]),f||(f=r.options.data[n]);let c={element:document.createElement("tr"),y:n};r.rows[n]=c,c.element.setAttribute("data-y",n);let E=null;r.options.defaultRowHeight&&(c.element.style.height=r.options.defaultRowHeight+"px"),r.options.rows&&r.options.rows[n]&&(r.options.rows[n].height&&(c.element.style.height=r.options.rows[n].height),r.options.rows[n].title&&(E=r.options.rows[n].title)),E||(E=parseInt(n+1));let T=document.createElement("td");T.innerHTML=E,T.setAttribute("data-y",n),T.className="jss_row",c.element.appendChild(T);let v=getNumberOfColumns.call(r);for(let o=0;o<v;o++)r.records[n][o]={element:internal.P9.call(this,o,n,f[o]),x:o,y:n},c.element.appendChild(r.records[n][o].element),r.options.columns&&r.options.columns[o]&&typeof r.options.columns[o].render=="function"&&r.options.columns[o].render(r.records[n][o].element,f[o],parseInt(o),parseInt(n),r,r.options.columns[o]);return c},insertRow=function(n,f,r){let c=this;if(c.options.allowInsertRow!=0){let E,T=[];Array.isArray(n)?(E=1,n&&(T=n)):E=n!==void 0?n:1,r=!!r;let v=c.options.data.length-1;(f==null||f>=parseInt(v)||f<0)&&(f=v);let o=[];for(let g=0;g<E;g++){let b=[];for(let w=0;w<c.options.columns.length;w++)b[w]=T[w]?T[w]:"";o.push({row:g+f+(r?0:1),data:b})}if(dispatch.A.call(c,"onbeforeinsertrow",c,o)===!1)return!1;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0&&merges.D0.call(c,f,r).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}let m=r?f:f+1,A=c.records.splice(m),_=c.options.data.splice(m),l=c.rows.splice(m),a=[],h=[],u=[];for(let g=m;g<E+m;g++){c.options.data[g]=[];for(let w=0;w<c.options.columns.length;w++)c.options.data[g][w]=T[w]?T[w]:"";let b=createRow.call(c,g,c.options.data[g]);l[0]?Array.prototype.indexOf.call(c.tbody.children,l[0].element)>=0&&c.tbody.insertBefore(b.element,l[0].element):Array.prototype.indexOf.call(c.tbody.children,c.rows[f].element)>=0&&c.tbody.appendChild(b.element),a.push([...c.records[g]]),h.push([...c.options.data[g]]),u.push(b)}Array.prototype.push.apply(c.records,A),Array.prototype.push.apply(c.options.data,_),Array.prototype.push.apply(c.rows,l);for(let g=m;g<c.rows.length;g++)c.rows[g].y=g;for(let g=m;g<c.records.length;g++)for(let b=0;b<c.records[g].length;b++)c.records[g][b].y=g;c.options.pagination>0&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"insertRow",rowNumber:f,numOfRows:E,insertBefore:r,rowRecords:a,rowData:h,rowNode:u}),internal.o8.call(c),dispatch.A.call(c,"oninsertrow",c,o)}},moveRow=function(n,f,r){let c=this;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0){let v;if(v=n>f?1:0,merges.D0.call(c,n).length||merges.D0.call(c,f,v).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}r||(Array.prototype.indexOf.call(c.tbody.children,c.rows[f].element)>=0?n>f?c.tbody.insertBefore(c.rows[n].element,c.rows[f].element):c.tbody.insertBefore(c.rows[n].element,c.rows[f].element.nextSibling):c.tbody.removeChild(c.rows[n].element)),c.rows.splice(f,0,c.rows.splice(n,1)[0]),c.records.splice(f,0,c.records.splice(n,1)[0]),c.options.data.splice(f,0,c.options.data.splice(n,1)[0]);let E=Math.min(n,f),T=Math.max(n,f);for(let v=E;v<=T;v++)c.rows[v].y=v;for(let v=E;v<=T;v++)for(let o=0;o<c.records[v].length;o++)c.records[v][o].y=v;c.options.pagination>0&&c.tbody.children.length!=c.options.pagination&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"moveRow",oldValue:n,newValue:f}),internal.o8.call(c),dispatch.A.call(c,"onmoverow",c,parseInt(n),parseInt(f),1)},deleteRow=function(n,f){let r=this;if(r.options.allowDeleteRow!=0)if(r.options.allowDeletingAllRows==1||r.options.data.length>1){if(n==null){let T=selection.R5.call(r);T.length===0?(n=r.options.data.length-1,f=1):(n=T[0],f=T.length)}let c=r.options.data.length-1;(n==null||n>c||n<0)&&(n=c),f||(f=1),n+f>=r.options.data.length&&(f=r.options.data.length-n);let E=[];for(let T=0;T<f;T++)E.push(T+n);if(dispatch.A.call(r,"onbeforedeleterow",r,E)===!1)return!1;if(parseInt(n)>-1){let T=!1;if(r.options.mergeCells&&Object.keys(r.options.mergeCells).length>0)for(let A=n;A<n+f;A++)merges.D0.call(r,A,!1).length&&(T=!0);if(T){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;r.destroyMerge()}if(r.options.search==1){if(r.results&&r.results.length!=r.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;r.resetSearch()}r.results=null}r.options.allowDeletingAllRows!=1&&c+1===f&&(f--,console.error("Jspreadsheet: It is not possible to delete the last row"));for(let A=n;A<n+f;A++)Array.prototype.indexOf.call(r.tbody.children,r.rows[A].element)>=0&&(r.rows[A].element.className="",r.rows[A].element.parentNode.removeChild(r.rows[A].element));let v=r.records.splice(n,f),o=r.options.data.splice(n,f),m=r.rows.splice(n,f);for(let A=n;A<r.rows.length;A++)r.rows[A].y=A;for(let A=n;A<r.records.length;A++)for(let _=0;_<r.records[A].length;_++)r.records[A][_].y=A;r.options.pagination>0&&r.tbody.children.length!=r.options.pagination&&r.page(r.pageNumber),selection.at.call(r,1,n,n+f-1),utils_history.Dh.call(r,{action:"deleteRow",rowNumber:n,numOfRows:f,insertBefore:1,rowRecords:v,rowData:o,rowNode:m}),internal.o8.call(r),dispatch.A.call(r,"ondeleterow",r,E)}}else console.error("Jspreadsheet: It is not possible to delete the last row")},getHeight=function(n){let f=this,r;if(n===void 0){r=[];for(let c=0;c<f.rows.length;c++){let E=f.rows[c].element.style.height;E&&(r[c]=E)}}else typeof n=="object"&&(n=$(n).getAttribute("data-y")),r=f.rows[n].element.style.height;return r},setHeight=function(n,f,r){let c=this;f>0&&(r||(r=c.rows[n].element.getAttribute("height"))||(r=c.rows[n].element.getBoundingClientRect().height),f=parseInt(f),c.rows[n].element.style.height=f+"px",c.options.rows||(c.options.rows=[]),c.options.rows[n]||(c.options.rows[n]={}),c.options.rows[n].height=f,utils_history.Dh.call(c,{action:"setHeight",row:n,oldValue:r,newValue:f}),dispatch.A.call(c,"onresizerow",c,n,f,r),selection.Aq.call(c))},showRow=function(n){let f=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){f.rows[r].element.style.display=""}))},hideRow=function(n){let f=this;Array.isArray(n)||(n=[n]),n.forEach((function(r){f.rows[r].element.style.display="none"}))},getRowData=function(n,f){return f?this.records[n].map((function(r){return r.element.innerHTML})):this.options.data[n]},setRowData=function(n,f,r){let c=this;for(let E=0;E<c.headers.length;E++){let T=(0,internalHelpers.t3)([E,n]);f[E]!=null&&c.setValue(T,f[E],r)}};var version={version:"5.0.0",host:"https://bossanova.uk/jspreadsheet",license:"MIT",print:function(){return[["Jspreadsheet CE",this.version,this.host,this.license].join(`\r
`)]}};let getElement=function(n){let f=0,r=0;return(function c(E){E.className&&(E.classList.contains("jss_container")&&(r=E),E.classList.contains("jss_spreadsheet")&&(r=E.querySelector(":scope > .jtabs-content > .jtabs-selected"))),E.tagName=="THEAD"?f=1:E.tagName=="TBODY"&&(f=2),E.parentNode&&(r||c(E.parentNode))})(n),[r,f]},mouseUpControls=function(n){if(libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.current.resizing){if(libraryBase.jspreadsheet.current.resizing.column){let f=parseInt(libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.getAttribute("width")),r=libraryBase.jspreadsheet.current.getSelectedColumns();if(r.length>1){let c=[];for(let E=0;E<r.length;E++)c.push(parseInt(libraryBase.jspreadsheet.current.cols[r[E]].colElement.getAttribute("width")));c[r.indexOf(parseInt(libraryBase.jspreadsheet.current.resizing.column))]=libraryBase.jspreadsheet.current.resizing.width,setWidth.call(libraryBase.jspreadsheet.current,r,f,c)}else setWidth.call(libraryBase.jspreadsheet.current,parseInt(libraryBase.jspreadsheet.current.resizing.column),f,libraryBase.jspreadsheet.current.resizing.width);libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.resizing.column].classList.remove("resizing");for(let c=0;c<libraryBase.jspreadsheet.current.records.length;c++)libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column]&&libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column].element.classList.remove("resizing")}else{libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.children[0].classList.remove("resizing");let f=libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.getAttribute("height");setHeight.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.resizing.row,f,libraryBase.jspreadsheet.current.resizing.height),libraryBase.jspreadsheet.current.resizing.element.classList.remove("resizing")}libraryBase.jspreadsheet.current.resizing=null}else if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging.column){let f=n.target.getAttribute("data-x");libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.dragging.column].classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.rows.length;r++)libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column]&&libraryBase.jspreadsheet.current.records[r][libraryBase.jspreadsheet.current.dragging.column].element.classList.remove("dragging");for(let r=0;r<libraryBase.jspreadsheet.current.headers.length;r++)libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[r].classList.remove("dragging-right");f&&libraryBase.jspreadsheet.current.dragging.column!=libraryBase.jspreadsheet.current.dragging.destination&&libraryBase.jspreadsheet.current.moveColumn(libraryBase.jspreadsheet.current.dragging.column,libraryBase.jspreadsheet.current.dragging.destination)}else{let f;libraryBase.jspreadsheet.current.dragging.element.nextSibling?(f=parseInt(libraryBase.jspreadsheet.current.dragging.element.nextSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row<f&&(f-=1)):f=parseInt(libraryBase.jspreadsheet.current.dragging.element.previousSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row!=libraryBase.jspreadsheet.current.dragging.destination&&moveRow.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.dragging.row,f,!0),libraryBase.jspreadsheet.current.dragging.element.classList.remove("dragging")}libraryBase.jspreadsheet.current.dragging=null}}else libraryBase.jspreadsheet.current.selectedCorner&&(libraryBase.jspreadsheet.current.selectedCorner=!1,libraryBase.jspreadsheet.current.selection.length>0&&(selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selection[0],libraryBase.jspreadsheet.current.selection[libraryBase.jspreadsheet.current.selection.length-1]),selection.gG.call(libraryBase.jspreadsheet.current)));libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null),libraryBase.jspreadsheet.isMouseAction=!1},mouseDownControls=function(n){let f;f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which;let r=getElement(n.target);if(r[0]?libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),libraryBase.jspreadsheet.current.resetSelection()),libraryBase.jspreadsheet.current=r[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),n.target.classList.contains("jss_object")||(selection.gE.call(libraryBase.jspreadsheet.current,!0),libraryBase.jspreadsheet.current=null)),libraryBase.jspreadsheet.current&&f==1){if(n.target.classList.contains("jss_selectall"))libraryBase.jspreadsheet.current&&selection.Ub.call(libraryBase.jspreadsheet.current);else if(n.target.classList.contains("jss_corner"))libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedCorner=!0);else{if(r[1]==1){let c=n.target.getAttribute("data-x");if(c){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.columnResize!=0&&E.width-n.offsetX<6){libraryBase.jspreadsheet.current.resizing={mousePosition:n.pageX,column:c,width:E.width},libraryBase.jspreadsheet.current.headers[c].classList.add("resizing");for(let T=0;T<libraryBase.jspreadsheet.current.records.length;T++)libraryBase.jspreadsheet.current.records[T][c]&&libraryBase.jspreadsheet.current.records[T][c].element.classList.add("resizing")}else if(libraryBase.jspreadsheet.current.options.columnDrag!=0&&E.height-n.offsetY<6)if(merges.Lt.call(libraryBase.jspreadsheet.current,c).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target,column:c,destination:c},libraryBase.jspreadsheet.current.headers[c].classList.add("dragging");for(let T=0;T<libraryBase.jspreadsheet.current.records.length;T++)libraryBase.jspreadsheet.current.records[T][c]&&libraryBase.jspreadsheet.current.records[T][c].element.classList.add("dragging")}else{let T,v;libraryBase.jspreadsheet.current.selectedHeader&&(n.shiftKey||n.ctrlKey)?(T=libraryBase.jspreadsheet.current.selectedHeader,v=c):(libraryBase.jspreadsheet.current.selectedHeader==c&&libraryBase.jspreadsheet.current.options.allowRenameColumn!=0&&(libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.setHeader(c)}),800)),libraryBase.jspreadsheet.current.selectedHeader=c,T=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,T,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else if(n.target.parentNode.classList.contains("jss_nested")){let E,T;if(n.target.getAttribute("data-column")){let v=n.target.getAttribute("data-column").split(",");E=parseInt(v[0]),T=parseInt(v[v.length-1])}else E=0,T=libraryBase.jspreadsheet.current.options.columns.length-1;selection.AH.call(libraryBase.jspreadsheet.current,E,0,T,libraryBase.jspreadsheet.current.options.data.length-1,n)}}else libraryBase.jspreadsheet.current.selectedHeader=!1;if(r[1]==2){let c=parseInt(n.target.getAttribute("data-y"));if(n.target.classList.contains("jss_row")){let E=n.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.rowResize!=0&&E.height-n.offsetY<6)libraryBase.jspreadsheet.current.resizing={element:n.target.parentNode,mousePosition:n.pageY,row:c,height:E.height},n.target.parentNode.classList.add("resizing");else if(libraryBase.jspreadsheet.current.options.rowDrag!=0&&E.width-n.offsetX<6)merges.D0.call(libraryBase.jspreadsheet.current,c).length?console.error("Jspreadsheet: This row is part of a merged cell"):libraryBase.jspreadsheet.current.options.search==1&&libraryBase.jspreadsheet.current.results?console.error("Jspreadsheet: Please clear your search before perform this action"):(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:n.target.parentNode,row:c,destination:c},n.target.parentNode.classList.add("dragging"));else{let T,v;libraryBase.jspreadsheet.current.selectedRow!=null&&(n.shiftKey||n.ctrlKey)?(T=libraryBase.jspreadsheet.current.selectedRow,v=c):(libraryBase.jspreadsheet.current.selectedRow=c,T=c,v=c),selection.AH.call(libraryBase.jspreadsheet.current,null,T,null,v,n)}}else if(n.target.classList.contains("jclose")&&n.target.clientWidth-n.offsetX<50&&n.offsetY<50)closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else{let E=function(v){let o=v.getAttribute("data-x"),m=v.getAttribute("data-y");return o&&m?[o,m]:v.parentNode?E(v.parentNode):void 0},T=E(n.target);if(T){let v=T[0],o=T[1];libraryBase.jspreadsheet.current.edition&&(libraryBase.jspreadsheet.current.edition[2]==v&&libraryBase.jspreadsheet.current.edition[3]==o||closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0)),libraryBase.jspreadsheet.current.edition||(n.shiftKey?selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],v,o,n):selection.AH.call(libraryBase.jspreadsheet.current,v,o,void 0,void 0,n)),libraryBase.jspreadsheet.current.selectedHeader=null,libraryBase.jspreadsheet.current.selectedRow=null}}}else libraryBase.jspreadsheet.current.selectedRow=!1;n.target.classList.contains("jss_page")&&(n.target.textContent=="<"?libraryBase.jspreadsheet.current.page(0):n.target.textContent==">"?libraryBase.jspreadsheet.current.page(n.target.getAttribute("title")-1):libraryBase.jspreadsheet.current.page(n.target.textContent-1))}libraryBase.jspreadsheet.current.edition?libraryBase.jspreadsheet.isMouseAction=!1:libraryBase.jspreadsheet.isMouseAction=!0}else libraryBase.jspreadsheet.isMouseAction=!1},mouseMoveControls=function(n){let f;if(f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,f||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.isMouseAction==1){if(libraryBase.jspreadsheet.current.resizing)if(libraryBase.jspreadsheet.current.resizing.column){let r=n.pageX-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.width+r>0){let c=libraryBase.jspreadsheet.current.resizing.width+r;libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.setAttribute("width",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else{let r=n.pageY-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.height+r>0){let c=libraryBase.jspreadsheet.current.resizing.height+r;libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.setAttribute("height",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else if(libraryBase.jspreadsheet.current.dragging)if(libraryBase.jspreadsheet.current.dragging.column){let r=n.target.getAttribute("data-x");if(r)if(merges.Lt.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{for(let c=0;c<libraryBase.jspreadsheet.current.headers.length;c++)libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-right");libraryBase.jspreadsheet.current.dragging.column==r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):n.target.clientWidth/2>n.offsetX?(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)-1:libraryBase.jspreadsheet.current.dragging.destination=parseInt(r),libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-left")):(libraryBase.jspreadsheet.current.dragging.column<r?libraryBase.jspreadsheet.current.dragging.destination=parseInt(r):libraryBase.jspreadsheet.current.dragging.destination=parseInt(r)+1,libraryBase.jspreadsheet.current.headers[r].classList.add("dragging-right"))}}else{let r=n.target.getAttribute("data-y");if(r)if(merges.D0.call(libraryBase.jspreadsheet.current,r).length)console.error("Jspreadsheet: This row is part of a merged cell.");else{let c=n.target.clientHeight/2>n.offsetY?n.target.parentNode.nextSibling:n.target.parentNode;libraryBase.jspreadsheet.current.dragging.element!=c&&(n.target.parentNode.parentNode.insertBefore(libraryBase.jspreadsheet.current.dragging.element,c),libraryBase.jspreadsheet.current.dragging.destination=Array.prototype.indexOf.call(libraryBase.jspreadsheet.current.dragging.element.parentNode.children,libraryBase.jspreadsheet.current.dragging.element))}}}else{let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y"),E=n.target.getBoundingClientRect();libraryBase.jspreadsheet.current.cursor&&(libraryBase.jspreadsheet.current.cursor.style.cursor="",libraryBase.jspreadsheet.current.cursor=null),n.target.parentNode.parentNode&&n.target.parentNode.parentNode.className&&(n.target.parentNode.parentNode.classList.contains("resizable")&&(n.target&&r&&!c&&E.width-(n.clientX-E.left)<6?(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="col-resize"):n.target&&!r&&c&&E.height-(n.clientY-E.top)<6&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="row-resize")),n.target.parentNode.parentNode.classList.contains("draggable")&&(n.target&&!r&&c&&E.width-(n.clientX-E.left)<6||n.target&&r&&!c&&E.height-(n.clientY-E.top)<6)&&(libraryBase.jspreadsheet.current.cursor=n.target,libraryBase.jspreadsheet.current.cursor.style.cursor="move"))}},updateCopySelection=function(n,f){let r=this;selection.gG.call(r);let c=r.selectedContainer[0],E=r.selectedContainer[1],T=r.selectedContainer[2],v=r.selectedContainer[3];if(n!=null&&f!=null){let o,m,A,_;n-T>0?(o=parseInt(T)+1,m=parseInt(n)):(o=parseInt(n),m=parseInt(c)-1),f-v>0?(A=parseInt(v)+1,_=parseInt(f)):(A=parseInt(f),_=parseInt(E)-1),m-o<=_-A?(o=parseInt(c),m=parseInt(T)):(A=parseInt(E),_=parseInt(v));for(let l=A;l<=_;l++)for(let a=o;a<=m;a++)r.records[l][a]&&r.rows[l].element.style.display!="none"&&r.records[l][a].element.style.display!="none"&&(r.records[l][a].element.classList.add("selection"),r.records[A][a].element.classList.add("selection-top"),r.records[_][a].element.classList.add("selection-bottom"),r.records[l][o].element.classList.add("selection-left"),r.records[l][m].element.classList.add("selection-right"),r.selection.push(r.records[l][a].element))}},mouseOverControls=function(n){let f;if(f=(n=n||window.event).buttons?n.buttons:n.button?n.button:n.which,f||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.isMouseAction==1){let r=getElement(n.target);if(r[0]){if(libraryBase.jspreadsheet.current!=r[0].jssWorksheet&&libraryBase.jspreadsheet.current)return!1;let c=n.target.getAttribute("data-x"),E=n.target.getAttribute("data-y");if(!(libraryBase.jspreadsheet.current.resizing||libraryBase.jspreadsheet.current.dragging)){if(r[1]==1&&libraryBase.jspreadsheet.current.selectedHeader){c=n.target.getAttribute("data-x");let T=libraryBase.jspreadsheet.current.selectedHeader,v=c;selection.AH.call(libraryBase.jspreadsheet.current,T,0,v,libraryBase.jspreadsheet.current.options.data.length-1,n)}if(r[1]==2)if(n.target.classList.contains("jss_row")){if(libraryBase.jspreadsheet.current.selectedRow!=null){let T=libraryBase.jspreadsheet.current.selectedRow,v=E;selection.AH.call(libraryBase.jspreadsheet.current,0,T,libraryBase.jspreadsheet.current.options.data[0].length-1,v,n)}}else libraryBase.jspreadsheet.current.edition||c&&E&&(libraryBase.jspreadsheet.current.selectedCorner?updateCopySelection.call(libraryBase.jspreadsheet.current,c,E):libraryBase.jspreadsheet.current.selectedCell&&selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],c,E,n))}}}libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null)},doubleClickControls=function(n){if(libraryBase.jspreadsheet.current)if(n.target.classList.contains("jss_corner")){if(libraryBase.jspreadsheet.current.highlighted.length>0){let f=libraryBase.jspreadsheet.current.highlighted[0].element.getAttribute("data-x"),r=parseInt(libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-y"))+1,c=libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-x"),E=libraryBase.jspreadsheet.current.records.length-1;selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[r][f].element,libraryBase.jspreadsheet.current.records[E][c].element)}}else if(n.target.classList.contains("jss_column_filter")){let f=n.target.getAttribute("data-x");filter.N$.call(libraryBase.jspreadsheet.current,f)}else{let f=getElement(n.target);if(f[1]==1&&libraryBase.jspreadsheet.current.options.columnSorting!=0){let r=n.target.getAttribute("data-x");r&&libraryBase.jspreadsheet.current.orderBy(parseInt(r))}if(f[1]==2&&libraryBase.jspreadsheet.current.options.editable!=0&&!libraryBase.jspreadsheet.current.edition){let r=function(E){if(E.parentNode){let T=E.getAttribute("data-x"),v=E.getAttribute("data-y");return T&&v?E:r(E.parentNode)}},c=r(n.target);c&&c.classList.contains("highlight")&&openEditor.call(libraryBase.jspreadsheet.current,c,void 0,n)}}},pasteControls=function(n){libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.selectedCell&&(libraryBase.jspreadsheet.current.edition||libraryBase.jspreadsheet.current.options.editable!=0&&(n&&n.clipboardData?(paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],n.clipboardData.getData("text")),n.preventDefault()):window.clipboardData&&paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],window.clipboardData.getData("text"))))},getRole=function(n){if(n.classList.contains("jss_selectall"))return"select-all";if(n.classList.contains("jss_corner"))return"fill-handle";let f=n;for(;!f.classList.contains("jss_spreadsheet");){if(f.classList.contains("jss_row"))return"row";if(f.classList.contains("jss_nested"))return"nested";if(f.classList.contains("jtabs-headers"))return"tabs";if(f.classList.contains("jtoolbar"))return"toolbar";if(f.classList.contains("jss_pagination"))return"pagination";if(f.tagName==="TBODY")return"cell";if(f.tagName==="TFOOT")return getElementIndex(n)===0?"grid":"footer";if(f.tagName==="THEAD")return"header";f=f.parentElement}return"applications"},defaultContextMenu=function(n,f,r,c){let E=[];if(c==="header"&&(n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column before"),onclick:function(){n.insertColumn(1,parseInt(f),1)}}),n.options.allowInsertColumn!=0&&E.push({title:jSuites.translate("Insert a new column after"),onclick:function(){n.insertColumn(1,parseInt(f),0)}}),n.options.allowDeleteColumn!=0&&E.push({title:jSuites.translate("Delete selected columns"),onclick:function(){n.deleteColumn(n.getSelectedColumns().length?void 0:parseInt(f))}}),n.options.allowRenameColumn!=0&&E.push({title:jSuites.translate("Rename this column"),onclick:function(){let T=n.getHeader(f),v=prompt(jSuites.translate("Column name"),T);n.setHeader(f,v)}}),n.options.columnSorting!=0&&(E.push({type:"line"}),E.push({title:jSuites.translate("Order ascending"),onclick:function(){n.orderBy(f,0)}}),E.push({title:jSuites.translate("Order descending"),onclick:function(){n.orderBy(f,1)}}))),c!=="row"&&c!=="cell"||(n.options.allowInsertRow!=0&&(E.push({title:jSuites.translate("Insert a new row before"),onclick:function(){n.insertRow(1,parseInt(r),1)}}),E.push({title:jSuites.translate("Insert a new row after"),onclick:function(){n.insertRow(1,parseInt(r))}})),n.options.allowDeleteRow!=0&&E.push({title:jSuites.translate("Delete selected rows"),onclick:function(){n.deleteRow(n.getSelectedRows().length?void 0:parseInt(r))}})),c==="cell"&&n.options.allowComments!=0){E.push({type:"line"});let T=n.records[r][f].element.getAttribute("title")||"";E.push({title:jSuites.translate(T?"Edit comments":"Add comments"),onclick:function(){let v=prompt(jSuites.translate("Comments"),T);v&&n.setComments((0,helpers.getCellNameFromCoords)(f,r),v)}}),T&&E.push({title:jSuites.translate("Clear comments"),onclick:function(){n.setComments((0,helpers.getCellNameFromCoords)(f,r),"")}})}return E.length!==0&&E.push({type:"line"}),c!=="header"&&c!=="row"&&c!=="cell"||(E.push({title:jSuites.translate("Copy")+"...",shortcut:"Ctrl + C",onclick:function(){copy.call(n,!0)}}),navigator&&navigator.clipboard&&E.push({title:jSuites.translate("Paste")+"...",shortcut:"Ctrl + V",onclick:function(){n.selectedCell&&navigator.clipboard.readText().then((function(T){T&&paste.call(n,n.selectedCell[0],n.selectedCell[1],T)}))}})),n.parent.config.allowExport!=0&&E.push({title:jSuites.translate("Save as")+"...",shortcut:"Ctrl + S",onclick:function(){n.download()}}),n.parent.config.about!=0&&E.push({title:jSuites.translate("About"),onclick:function(){n.parent.config.about===void 0||n.parent.config.about===!0?alert(version.print()):alert(n.parent.config.about)}}),E},getElementIndex=function(n){let f=n.parentElement.children;for(let r=0;r<f.length;r++)if(n===f[r])return r;return-1},contextMenuControls=function(n){if("buttons"in(n=n||window.event)?n.buttons:n.which||n.button,libraryBase.jspreadsheet.current){let f=libraryBase.jspreadsheet.current.parent;if(libraryBase.jspreadsheet.current.edition)n.preventDefault();else if(f.contextMenu.contextmenu.close(),libraryBase.jspreadsheet.current){let r=getRole(n.target),c=null,E=null;if(r==="cell"){let v=n.target;for(;v.tagName!=="TD";)v=v.parentNode;E=v.getAttribute("data-y"),c=v.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n)}else if(r==="row"||r==="header")r==="row"?E=n.target.getAttribute("data-y"):c=n.target.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||E<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||E>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,E,c,E,n);else if(r==="nested"){let v=n.target.getAttribute("data-column").split(",");c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement),libraryBase.jspreadsheet.current.selectedCell&&v[0]==parseInt(libraryBase.jspreadsheet.current.selectedCell[0])&&v[v.length-1]==parseInt(libraryBase.jspreadsheet.current.selectedCell[2])&&libraryBase.jspreadsheet.current.selectedCell[1]==null&&libraryBase.jspreadsheet.current.selectedCell[3]==null||selection.AH.call(libraryBase.jspreadsheet.current,v[0],null,v[v.length-1],null,n)}else r==="select-all"?selection.Ub.call(libraryBase.jspreadsheet.current):r==="tabs"?c=getElementIndex(n.target):r==="footer"&&(c=getElementIndex(n.target)-1,E=getElementIndex(n.target.parentElement));let T=defaultContextMenu(libraryBase.jspreadsheet.current,parseInt(c),parseInt(E),r);if(typeof f.config.contextMenu=="function"){let v=f.config.contextMenu(libraryBase.jspreadsheet.current,c,E,n,T,r,c,E);if(v)T=v;else if(v===!1)return}typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,v]){if(typeof v.contextMenu=="function"){let o=v.contextMenu(libraryBase.jspreadsheet.current,c!==null?parseInt(c):null,E!==null?parseInt(E):null,n,T,r,c!==null?parseInt(c):null,E!==null?parseInt(E):null);o&&(T=o)}})),f.contextMenu.contextmenu.open(n,T),n.preventDefault()}}},touchStartControls=function(n){let f=getElement(n.target);if(f[0]?libraryBase.jspreadsheet.current!=f[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=f[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=null),libraryBase.jspreadsheet.current&&!libraryBase.jspreadsheet.current.edition){let r=n.target.getAttribute("data-x"),c=n.target.getAttribute("data-y");r&&c&&(selection.AH.call(libraryBase.jspreadsheet.current,r,c,void 0,void 0,n),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.options.columns[r].type=="color"?libraryBase.jspreadsheet.tmpElement=null:libraryBase.jspreadsheet.tmpElement=n.target,openEditor.call(libraryBase.jspreadsheet.current,n.target,!1,n)}),500))}},touchEndControls=function(n){libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null,libraryBase.jspreadsheet.tmpElement&&libraryBase.jspreadsheet.tmpElement.children[0].tagName=="INPUT"&&libraryBase.jspreadsheet.tmpElement.children[0].focus(),libraryBase.jspreadsheet.tmpElement=null)},cutControls=function(n){libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition||(copy.call(libraryBase.jspreadsheet.current,!0,void 0,void 0,void 0,void 0,!0),libraryBase.jspreadsheet.current.options.editable!=0&&libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(f){return f.element})),"")))},copyControls=function(n){libraryBase.jspreadsheet.current&&copyControls.enabled&&(libraryBase.jspreadsheet.current.edition||copy.call(libraryBase.jspreadsheet.current,!0))},isMac=function(){return navigator.platform.toUpperCase().indexOf("MAC")>=0},isCtrl=function(n){return isMac()?n.metaKey:n.ctrlKey},keyDownControls=function(n){if(libraryBase.jspreadsheet.current){if(libraryBase.jspreadsheet.current.edition)if(n.which==27)libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!1),n.preventDefault();else if(n.which==13){if(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="calendar")closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else if(!(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="dropdown"))if((libraryBase.jspreadsheet.current.options.wordWrap==1||libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].wordWrap==1||libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]].length>200)&&n.altKey){let f=libraryBase.jspreadsheet.current.edition[0].children[0],r=libraryBase.jspreadsheet.current.edition[0].children[0].value,c=f.selectionStart;r=r.slice(0,c)+`
`+r.slice(c),f.value=r,f.focus(),f.selectionStart=c+1,f.selectionEnd=c+1}else libraryBase.jspreadsheet.current.edition[0].children[0].blur()}else n.which==9&&(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&["calendar","html"].includes(libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type)?closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0):libraryBase.jspreadsheet.current.edition[0].children[0].blur());if(!libraryBase.jspreadsheet.current.edition&&libraryBase.jspreadsheet.current.selectedCell)if(n.which==37)left.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==39)right.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==38)up.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==40)down.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==36)first.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==35)last.call(libraryBase.jspreadsheet.current,n.shiftKey,n.ctrlKey),n.preventDefault();else if(n.which==46||n.which==8)libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedRow!=null?libraryBase.jspreadsheet.current.options.allowDeleteRow!=0&&confirm(jSuites.translate("Are you sure to delete the selected rows?"))&&libraryBase.jspreadsheet.current.deleteRow():libraryBase.jspreadsheet.current.selectedHeader?libraryBase.jspreadsheet.current.options.allowDeleteColumn!=0&&confirm(jSuites.translate("Are you sure to delete the selected columns?"))&&libraryBase.jspreadsheet.current.deleteColumn():libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(f){return f.element})),""));else if(n.which==13)n.shiftKey?up.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertRow!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertRow!=0&&libraryBase.jspreadsheet.current.selectedCell[1]==libraryBase.jspreadsheet.current.options.data.length-1&&libraryBase.jspreadsheet.current.insertRow(),down.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(n.which==9)n.shiftKey?left.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertColumn!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertColumn!=0&&libraryBase.jspreadsheet.current.selectedCell[0]==libraryBase.jspreadsheet.current.options.data[0].length-1&&libraryBase.jspreadsheet.current.insertColumn(),right.call(libraryBase.jspreadsheet.current)),n.preventDefault();else if(!n.ctrlKey&&!n.metaKey||n.shiftKey){if(libraryBase.jspreadsheet.current.selectedCell&&libraryBase.jspreadsheet.current.options.editable!=0){let f=libraryBase.jspreadsheet.current.selectedCell[1],r=libraryBase.jspreadsheet.current.selectedCell[0];n.keyCode==32?(n.preventDefault(),libraryBase.jspreadsheet.current.options.columns[r].type=="checkbox"||libraryBase.jspreadsheet.current.options.columns[r].type=="radio"?setCheckRadioValue.call(libraryBase.jspreadsheet.current):openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!0,n)):n.keyCode==113?openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!1,n):n.key.length!==1&&n.key!=="Process"||n.altKey||isCtrl(n)||(openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[f][r].element,!0,n),libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[r]&&libraryBase.jspreadsheet.current.options.columns[r].type=="calendar"&&n.preventDefault())}}else n.which==65?(selection.Ub.call(libraryBase.jspreadsheet.current),n.preventDefault()):n.which==83?(libraryBase.jspreadsheet.current.download(),n.preventDefault()):n.which==89?(libraryBase.jspreadsheet.current.redo(),n.preventDefault()):n.which==90?(libraryBase.jspreadsheet.current.undo(),n.preventDefault()):n.which==67?(copy.call(libraryBase.jspreadsheet.current,!0),n.preventDefault()):n.which==88?(libraryBase.jspreadsheet.current.options.editable!=0?cutControls():copyControls(),n.preventDefault()):n.which==86&&pasteControls();else n.target.classList.contains("jss_search")&&(libraryBase.jspreadsheet.timeControl&&clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.search(n.target.value)}),200))}},wheelControls=function(n){let f=this;f.options.lazyLoading==1&&libraryBase.jspreadsheet.timeControlLoading==null&&(libraryBase.jspreadsheet.timeControlLoading=setTimeout((function(){f.content.scrollTop+f.content.clientHeight>=f.content.scrollHeight-10?lazyLoading.p6.call(f)&&(f.content.scrollTop+f.content.clientHeight>f.content.scrollHeight-10&&(f.content.scrollTop=f.content.scrollTop-f.content.clientHeight),selection.Aq.call(f)):f.content.scrollTop<=f.content.clientHeight&&lazyLoading.G_.call(f)&&(f.content.scrollTop<10&&(f.content.scrollTop=f.content.scrollTop+f.content.clientHeight),selection.Aq.call(f)),libraryBase.jspreadsheet.timeControlLoading=null}),100))},scrollLeft=0,updateFreezePosition=function(){let n=this;scrollLeft=n.content.scrollLeft;let f=0;if(scrollLeft>50)for(let r=0;r<n.options.freezeColumns;r++){if(r>0&&(!n.options.columns||!n.options.columns[r-1]||n.options.columns[r-1].type!=="hidden")){let c;c=n.options.columns&&n.options.columns[r-1]&&n.options.columns[r-1].width!==void 0?parseInt(n.options.columns[r-1].width):n.options.defaultColWidth!==void 0?parseInt(n.options.defaultColWidth):100,f+=parseInt(c)}n.headers[r].classList.add("jss_freezed"),n.headers[r].style.left=f+"px";for(let c=0;c<n.rows.length;c++)if(n.rows[c]&&n.records[c][r]){let E=scrollLeft+(r>0?n.records[c][r-1].element.style.width:0)-51+"px";n.records[c][r].element.classList.add("jss_freezed"),n.records[c][r].element.style.left=E}}else for(let r=0;r<n.options.freezeColumns;r++){n.headers[r].classList.remove("jss_freezed"),n.headers[r].style.left="";for(let c=0;c<n.rows.length;c++)n.records[c][r]&&(n.records[c][r].element.classList.remove("jss_freezed"),n.records[c][r].element.style.left="")}selection.Aq.call(n)},scrollControls=function(n){let f=this;wheelControls.call(f),f.options.freezeColumns>0&&f.content.scrollLeft!=scrollLeft&&updateFreezePosition.call(f),f.options.lazyLoading!=1&&f.options.tableOverflow!=1||f.edition&&n.target.className.substr(0,9)!="jdropdown"&&closeEditor.call(f,f.edition[0],!0)},setEvents=function(n){destroyEvents(n),n.addEventListener("mouseup",mouseUpControls),n.addEventListener("mousedown",mouseDownControls),n.addEventListener("mousemove",mouseMoveControls),n.addEventListener("mouseover",mouseOverControls),n.addEventListener("dblclick",doubleClickControls),n.addEventListener("paste",pasteControls),n.addEventListener("contextmenu",contextMenuControls),n.addEventListener("touchstart",touchStartControls),n.addEventListener("touchend",touchEndControls),n.addEventListener("touchcancel",touchEndControls),n.addEventListener("touchmove",touchEndControls),document.addEventListener("keydown",keyDownControls)},destroyEvents=function(n){n.removeEventListener("mouseup",mouseUpControls),n.removeEventListener("mousedown",mouseDownControls),n.removeEventListener("mousemove",mouseMoveControls),n.removeEventListener("mouseover",mouseOverControls),n.removeEventListener("dblclick",doubleClickControls),n.removeEventListener("paste",pasteControls),n.removeEventListener("contextmenu",contextMenuControls),n.removeEventListener("touchstart",touchStartControls),n.removeEventListener("touchend",touchEndControls),n.removeEventListener("touchcancel",touchEndControls),document.removeEventListener("keydown",keyDownControls)};var toolbar=__webpack_require__(392),pagination=__webpack_require__(167);let setData=function(n){let f=this;if(n&&(f.options.data=n),f.options.data||(f.options.data=[]),f.options.data&&f.options.data[0]&&!Array.isArray(f.options.data[0])){n=[];for(let a=0;a<f.options.data.length;a++){let h=[];for(let u=0;u<f.options.columns.length;u++)h[u]=f.options.data[a][f.options.columns[u].name];n.push(h)}f.options.data=n}let r=0,c=0,E=f.options.columns&&f.options.columns.length||0,T=f.options.data.length,v=f.options.minDimensions[0],o=f.options.minDimensions[1],m=v>E?v:E,A=o>T?o:T;for(r=0;r<A;r++)for(c=0;c<m;c++)f.options.data[r]==null&&(f.options.data[r]=[]),f.options.data[r][c]==null&&(f.options.data[r][c]="");let _,l;for(f.rows=[],f.results=null,f.records=[],f.history=[],f.historyIndex=-1,f.tbody.innerHTML="",f.options.lazyLoading==1?(_=0,l=f.options.data.length<100?f.options.data.length:100,f.options.pagination&&(f.options.pagination=!1,console.error("Jspreadsheet: Pagination will be disable due the lazyLoading"))):f.options.pagination?(f.pageNumber||(f.pageNumber=0),f.options.pagination,_=f.options.pagination*f.pageNumber,l=f.options.pagination*f.pageNumber+f.options.pagination,f.options.data.length<l&&(l=f.options.data.length)):(_=0,l=f.options.data.length),r=0;r<f.options.data.length;r++){let a=createRow.call(f,r,f.options.data[r]);r>=_&&r<l&&f.tbody.appendChild(a.element)}if(f.options.lazyLoading==1||f.options.pagination&&pagination.IV.call(f),f.options.mergeCells){let a=Object.keys(f.options.mergeCells);for(let h=0;h<a.length;h++){let u=f.options.mergeCells[a[h]];merges.FU.call(f,a[h],u[0],u[1],1)}}internal.am.call(f)},getValue=function(n,f){let r=this,c,E;if(typeof n!="string")return null;c=(n=(0,internalHelpers.vu)(n,!0))[0],E=n[1];let T=null;return c!=null&&E!=null&&(r.records[E]&&r.records[E][c]&&f?T=r.records[E][c].element.innerHTML:r.options.data[E]&&r.options.data[E][c]!="undefined"&&(T=r.options.data[E][c])),T},getValueFromCoords=function(n,f,r){let c=this,E=null;return n!=null&&f!=null&&(c.records[f]&&c.records[f][n]&&r?E=c.records[f][n].element.innerHTML:c.options.data[f]&&c.options.data[f][n]!="undefined"&&(E=c.options.data[f][n])),E},setValue=function(n,f,r){let c=this,E=[];if(typeof n=="string"){let v=(0,internalHelpers.vu)(n,!0),o=v[0],m=v[1];E.push(internal.k9.call(c,o,m,f,r)),internal.xF.call(c,o,m,E)}else{let v=null,o=null;if(n&&n.getAttribute&&(v=n.getAttribute("data-x"),o=n.getAttribute("data-y")),v!=null&&o!=null)E.push(internal.k9.call(c,v,o,f,r)),internal.xF.call(c,v,o,E);else{let m=Object.keys(n);if(m.length>0)for(let A=0;A<m.length;A++){let _,l;if(typeof n[A]=="string"){let a=(0,internalHelpers.vu)(n[A],!0);_=a[0],l=a[1]}else n[A].x!=null&&n[A].y!=null?(_=n[A].x,l=n[A].y,n[A].value!=null&&(f=n[A].value)):(_=n[A].getAttribute("data-x"),l=n[A].getAttribute("data-y"));_!=null&&l!=null&&(E.push(internal.k9.call(c,_,l,f,r)),internal.xF.call(c,_,l,E))}}}utils_history.Dh.call(c,{action:"setValue",records:E,selection:c.selectedCell}),internal.am.call(c);let T=E.map((function(v){return{x:v.x,y:v.y,value:v.value,oldValue:v.oldValue}}));dispatch.A.call(c,"onafterchanges",c,T)},setValueFromCoords=function(n,f,r,c){let E=this,T=[];T.push(internal.k9.call(E,n,f,r,c)),internal.xF.call(E,n,f,T),utils_history.Dh.call(E,{action:"setValue",records:T,selection:E.selectedCell}),internal.am.call(E);let v=T.map((function(o){return{x:o.x,y:o.y,value:o.value,oldValue:o.oldValue}}));dispatch.A.call(E,"onafterchanges",E,v)},getData=function(n,f,r,c){let E=this,T=[],v=0,o=0,m=Math.max(...E.options.data.map((function(_){return _.length}))),A=E.options.data.length;for(let _=0;_<A;_++){v=0;for(let l=0;l<m;l++)n&&!E.records[_][l].element.classList.contains("highlight")||(T[o]||(T[o]=[]),T[o][v]=f?E.records[_][l].element.innerHTML:E.options.data[_][l],v++);v>0&&o++}return r?T.map((function(_){return _.join(r)})).join(`\r
`)+`\r
`:c?T.map((function(_){let l={};return _.forEach((function(a,h){l[h]=a})),l})):T},getDataFromRange=function(n,f){let r=this,c=(0,helpers.getCoordsFromRange)(n),E=[];for(let T=c[1];T<=c[3];T++){E.push([]);for(let v=c[0];v<=c[2];v++)f?E[E.length-1].push(r.records[T][v].element.innerHTML):E[E.length-1].push(r.options.data[T][v])}return E},search=function(n){let f=this;if(f.options.filters&&filter.dr.call(f),f.resetSelection(),f.pageNumber=0,f.results=[],n){f.searchInput.value!==n&&(f.searchInput.value=n);let r=function(T,v,o){for(let m=0;m<T.length;m++)if((""+T[m]).toLowerCase().search(v)>=0||(""+f.records[o][m].element.innerHTML).toLowerCase().search(v)>=0)return!0;return!1},c=function(T){f.results.indexOf(T)==-1&&f.results.push(T)},E=n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,"\\$&");E=new RegExp(E,"i"),f.options.data.forEach((function(T,v){if(r(T,E,v)){let o=merges.D0.call(f,v);if(o.length)for(let m=0;m<o.length;m++){let A=(0,internalHelpers.vu)(o[m],!0);for(let _=0;_<f.options.mergeCells[o[m]][1];_++)c(A[1]+_)}else c(v)}}))}else f.results=null;internal.hG.call(f)},resetSearch=function(){let n=this;n.searchInput.value="",n.search(""),n.results=null},getHeader=function(n){return this.headers[n].textContent},getHeaders=function(n){let f=this,r=[];for(let c=0;c<f.headers.length;c++)r.push(f.getHeader(c));return n?r:r.join(f.options.csvDelimiter)},setHeader=function(n,f){let r=this;if(r.headers[n]){let c=r.headers[n].textContent,E=r.options.columns&&r.options.columns[n]&&r.options.columns[n].title||"";f||(f=(0,helpers.getColumnName)(n)),r.headers[n].textContent=f,r.headers[n].setAttribute("title",f),r.options.columns||(r.options.columns=[]),r.options.columns[n]||(r.options.columns[n]={}),r.options.columns[n].title=f,utils_history.Dh.call(r,{action:"setHeader",column:n,oldValue:c,newValue:f}),dispatch.A.call(r,"onchangeheader",r,parseInt(n),f,E)}},getStyle=function(n,f){let r=this;if(n)return n=(0,internalHelpers.vu)(n,!0),f?r.records[n[1]][n[0]].element.style[f]:r.records[n[1]][n[0]].element.getAttribute("style");{let c={},E=r.options.data[0].length,T=r.options.data.length;for(let v=0;v<T;v++)for(let o=0;o<E;o++){let m=f?r.records[v][o].element.style[f]:r.records[v][o].element.getAttribute("style");m&&(c[(0,internalHelpers.t3)([o,v])]=m)}return c}},setStyle=function(n,f,r,c,E){let T=this,v={},o={},m=function(_,l,a){let h=(0,internalHelpers.vu)(_,!0);if(T.records[h[1]]&&T.records[h[1]][h[0]]&&(T.records[h[1]][h[0]].element.classList.contains("readonly")==0||c)){let u=T.records[h[1]][h[0]].element.style[l];u!=a||c?T.records[h[1]][h[0]].element.style[l]=a:(a="",T.records[h[1]][h[0]].element.style[l]=""),o[_]||(o[_]=[]),v[_]||(v[_]=[]),o[_].push([l+":"+u]),v[_].push([l+":"+a])}};if(f&&r)typeof n=="string"&&m(n,f,r);else{let _=Object.keys(n);for(let l=0;l<_.length;l++){let a=n[_[l]];typeof a=="string"&&(a=a.split(";"));for(let h=0;h<a.length;h++)typeof a[h]=="string"&&(a[h]=a[h].split(":")),a[h][0].trim()&&m(_[l],a[h][0].trim(),a[h][1])}}let A=Object.keys(o);for(let _=0;_<A.length;_++)o[A[_]]=o[A[_]].join(";");A=Object.keys(v);for(let _=0;_<A.length;_++)v[A[_]]=v[A[_]].join(";");E||utils_history.Dh.call(T,{action:"setStyle",oldValue:o,newValue:v}),dispatch.A.call(T,"onchangestyle",T,v)},resetStyle=function(n,f){let r=this,c=Object.keys(n);for(let E=0;E<c.length;E++){let T=(0,internalHelpers.vu)(c[E],!0);r.records[T[1]]&&r.records[T[1]][T[0]]&&r.records[T[1]][T[0]].element.setAttribute("style","")}r.setStyle(n,null,null,null,f)},download=function(n,f){let r=this;if(r.parent.config.allowExport==0)console.error("Export not allowed");else{let c="";c+=copy.call(r,!1,r.options.csvDelimiter,!0,n,!0,void 0,f);let E=new Blob(["\uFEFF"+c],{type:"text/csv;charset=utf-8;"});if(window.navigator&&window.navigator.msSaveOrOpenBlob)window.navigator.msSaveOrOpenBlob(E,(r.options.csvFileName||r.options.worksheetName)+".csv");else{let T=document.createElement("a");T.setAttribute("target","_top");let v=URL.createObjectURL(E);T.href=v,T.setAttribute("download",(r.options.csvFileName||r.options.worksheetName)+".csv"),document.body.appendChild(T),T.click(),T.parentNode.removeChild(T)}}},getComments=function(n){let f=this;if(n)return typeof n!="string"?getComments.call(f):(n=(0,internalHelpers.vu)(n,!0),f.records[n[1]][n[0]].element.getAttribute("title")||"");{let r={};for(let c=0;c<f.options.data.length;c++)for(let E=0;E<f.options.columns.length;E++){let T=f.records[c][E].element.getAttribute("title");T&&(r[(0,internalHelpers.t3)([E,c])]=T)}return r}},setComments=function(n,f){let r=this,c;c=typeof n=="string"?{[n]:f}:n;let E={};Object.entries(c).forEach((function([T,v]){let o=(0,helpers.getCoordsFromCellName)(T);E[T]=r.records[o[1]][o[0]].element.getAttribute("title"),r.records[o[1]][o[0]].element.setAttribute("title",v||""),v?(r.records[o[1]][o[0]].element.classList.add("jss_comments"),r.options.comments||(r.options.comments={}),r.options.comments[T]=v):(r.records[o[1]][o[0]].element.classList.remove("jss_comments"),r.options.comments&&r.options.comments[T]&&delete r.options.comments[T])})),utils_history.Dh.call(r,{action:"setComments",newValue:c,oldValue:E}),dispatch.A.call(r,"oncomments",r,c,E)};var orderBy=__webpack_require__(94);let getWorksheetConfig=function(){return this.options},getSpreadsheetConfig=function(){return this.config},setConfig=function(n,f){let r=this,c=Object.keys(n),E;r.parent?E=r.parent:(f=!0,E=r),c.forEach((function(T){f?(E.config[T]=n[T],T==="toolbar"&&(n[T]===!0?E.showToolbar():n[T]===!1&&E.hideToolbar())):r.options[T]=n[T]}))};var meta=__webpack_require__(654);let setReadOnly=function(n,f){let r=this,c;if(typeof n=="string"){let E=(0,helpers.getCoordsFromCellName)(n);c=r.records[E[1]][E[0]]}else{let E=parseInt(n.getAttribute("data-x")),T=parseInt(n.getAttribute("data-y"));c=r.records[T][E]}f?c.element.classList.add("readonly"):c.element.classList.remove("readonly")},isReadOnly=function(n,f){return typeof n=="string"&&f===void 0&&([n,f]=(0,helpers.getCoordsFromCellName)(n)),this.records[f][n].element.classList.contains("readonly")},setWorksheetFunctions=function(n){for(let f=0;f<worksheetPublicMethodsLength;f++){let[r,c]=worksheetPublicMethods[f];n[r]=c.bind(n)}},createTable=function(){let n=this;setWorksheetFunctions(n),n.table=document.createElement("table"),n.thead=document.createElement("thead"),n.tbody=document.createElement("tbody"),n.headers=[],n.cols=[],n.content=document.createElement("div"),n.content.classList.add("jss_content"),n.content.onscroll=function(l){scrollControls.call(n,l)},n.content.onwheel=function(l){wheelControls.call(n,l)};let f=document.createElement("div"),r=document.createElement("label");r.innerHTML=jSuites.translate("Search")+": ",f.appendChild(r),n.searchInput=document.createElement("input"),n.searchInput.classList.add("jss_search"),r.appendChild(n.searchInput),n.searchInput.onfocus=function(){n.resetSelection()};let c=document.createElement("div");if(n.options.pagination>0&&n.options.paginationOptions&&n.options.paginationOptions.length>0){n.paginationDropdown=document.createElement("select"),n.paginationDropdown.classList.add("jss_pagination_dropdown"),n.paginationDropdown.onchange=function(){n.options.pagination=parseInt(this.value),n.page(0)};for(let l=0;l<n.options.paginationOptions.length;l++){let a=document.createElement("option");a.value=n.options.paginationOptions[l],a.innerHTML=n.options.paginationOptions[l],n.paginationDropdown.appendChild(a)}n.paginationDropdown.value=n.options.pagination,c.appendChild(document.createTextNode(jSuites.translate("Show "))),c.appendChild(n.paginationDropdown),c.appendChild(document.createTextNode(jSuites.translate("entries")))}let E=document.createElement("div");E.classList.add("jss_filter"),E.appendChild(c),E.appendChild(f),n.colgroupContainer=document.createElement("colgroup");let T=document.createElement("col");if(T.setAttribute("width","50"),n.colgroupContainer.appendChild(T),n.options.nestedHeaders&&n.options.nestedHeaders.length>0&&n.options.nestedHeaders[0]&&n.options.nestedHeaders[0][0])for(let l=0;l<n.options.nestedHeaders.length;l++)n.thead.appendChild(internal.ju.call(n,n.options.nestedHeaders[l]));n.headerContainer=document.createElement("tr"),T=document.createElement("td"),T.classList.add("jss_selectall"),n.headerContainer.appendChild(T);let v=getNumberOfColumns.call(n);for(let l=0;l<v;l++)createCellHeader.call(n,l),n.headerContainer.appendChild(n.headers[l]),n.colgroupContainer.appendChild(n.cols[l].colElement);if(n.thead.appendChild(n.headerContainer),n.options.filters==1){n.filter=document.createElement("tr");let l=document.createElement("td");n.filter.appendChild(l);for(let a=0;a<n.options.columns.length;a++){let h=document.createElement("td");h.innerHTML="&nbsp;",h.setAttribute("data-x",a),h.className="jss_column_filter",n.options.columns[a].type=="hidden"&&(h.style.display="none"),n.filter.appendChild(h)}n.thead.appendChild(n.filter)}n.table=document.createElement("table"),n.table.classList.add("jss_worksheet"),n.table.setAttribute("cellpadding","0"),n.table.setAttribute("cellspacing","0"),n.table.setAttribute("unselectable","yes"),n.table.appendChild(n.colgroupContainer),n.table.appendChild(n.thead),n.table.appendChild(n.tbody),n.options.textOverflow||n.table.classList.add("jss_overflow"),n.corner=document.createElement("div"),n.corner.className="jss_corner",n.corner.setAttribute("unselectable","on"),n.corner.setAttribute("onselectstart","return false"),n.options.selectionCopy==0&&(n.corner.style.display="none"),n.textarea=document.createElement("textarea"),n.textarea.className="jss_textarea",n.textarea.id="jss_textarea",n.textarea.tabIndex="-1",n.textarea.ariaHidden="true";let o=document.createElement("a");o.setAttribute("href","https://bossanova.uk/jspreadsheet/"),n.ads=document.createElement("div"),n.ads.className="jss_about";let m=document.createElement("span");m.innerHTML="Jspreadsheet CE",o.appendChild(m),n.ads.appendChild(o),document.createElement("div").classList.add("jss_table"),n.pagination=document.createElement("div"),n.pagination.classList.add("jss_pagination");let A=document.createElement("div"),_=document.createElement("div");if(n.pagination.appendChild(A),n.pagination.appendChild(_),n.options.pagination||(n.pagination.style.display="none"),n.options.search==1&&n.element.appendChild(E),n.content.appendChild(n.table),n.content.appendChild(n.corner),n.content.appendChild(n.textarea),n.element.appendChild(n.content),n.element.appendChild(n.pagination),n.element.appendChild(n.ads),n.element.classList.add("jss_container"),n.element.jssWorksheet=n,n.element.jspreadsheet=n,n.options.tableOverflow==1&&(n.options.tableHeight&&(n.content.style["overflow-y"]="auto",n.content.style["box-shadow"]="rgb(221 221 221) 2px 2px 5px 0.1px",n.content.style.maxHeight=typeof n.options.tableHeight=="string"?n.options.tableHeight:n.options.tableHeight+"px"),n.options.tableWidth&&(n.content.style["overflow-x"]="auto",n.content.style.width=typeof n.options.tableWidth=="string"?n.options.tableWidth:n.options.tableWidth+"px")),n.options.tableOverflow!=1&&n.parent.config.toolbar&&n.element.classList.add("with-toolbar"),n.options.columnDrag!=0&&n.thead.classList.add("draggable"),n.options.columnResize!=0&&n.thead.classList.add("resizable"),n.options.rowDrag!=0&&n.tbody.classList.add("draggable"),n.options.rowResize!=0&&n.tbody.classList.add("resizable"),n.setData.call(n),n.options.style&&(n.setStyle(n.options.style,null,null,1,1),delete n.options.style),Object.defineProperty(n.options,"style",{enumerable:!0,configurable:!0,get(){return n.getStyle()}}),n.options.comments&&n.setComments(n.options.comments),n.options.classes){let l=Object.keys(n.options.classes);for(let a=0;a<l.length;a++){let h=(0,internalHelpers.vu)(l[a],!0);n.records[h[1]][h[0]].element.classList.add(n.options.classes[l[a]])}}},prepareTable=function(){let n=this;n.options.lazyLoading==1&&n.options.tableOverflow!=1&&n.parent.config.fullscreen!=1&&(console.error("Jspreadsheet: The lazyloading only works when tableOverflow = yes or fullscreen = yes"),n.options.lazyLoading=!1),n.options.columns||(n.options.columns=[]);let f,r=n.options.columns.length;if(n.options.data&&n.options.data[0]!==void 0)if(Array.isArray(n.options.data[0])){let E=n.options.data[0].length;E>r&&(r=E)}else f=Object.keys(n.options.data[0]),f.length>r&&(r=f.length);n.options.minDimensions||(n.options.minDimensions=[0,0]),n.options.minDimensions[0]>r&&(r=n.options.minDimensions[0]);let c=[];for(let E=0;E<r;E++)n.options.columns[E]||(n.options.columns[E]={}),!n.options.columns[E].name&&f&&f[E]&&(n.options.columns[E].name=f[E]),n.options.columns[E].type=="dropdown"&&n.options.columns[E].url&&c.push({url:n.options.columns[E].url,index:E,method:"GET",dataType:"json",success:function(T){n.options.columns[this.index].source||(n.options.columns[this.index].source=[]);for(let v=0;v<T.length;v++)n.options.columns[this.index].source.push(T[v])}});c.length?jSuites.ajax(c,(function(){createTable.call(n)})):createTable.call(n)},getNextDefaultWorksheetName=function(n){let f=/^Sheet(\d+)$/,r=0;return n.worksheets.forEach((function(c){let E=f.exec(c.options.worksheetName);E&&(r=Math.max(r,parseInt(E[1])))})),"Sheet"+(r+1)},buildWorksheet=async function(){let n=this,f=(n.element,n.parent);typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,c]){typeof c.beforeinit=="function"&&c.beforeinit(n)})),libraryBase.jspreadsheet.current=n;let r=[];if(n.options.csv){let c=new Promise((E=>{jSuites.ajax({url:n.options.csv,method:"GET",dataType:"text",success:function(T){let v=(0,helpers.parseCSV)(T,n.options.csvDelimiter);if(n.options.csvHeaders==1&&v.length>0){let o=v.shift();if(o.length>0){n.options.columns||(n.options.columns=[]);for(let m=0;m<o.length;m++)n.options.columns[m]||(n.options.columns[m]={}),n.options.columns[m].title===void 0&&(n.options.columns[m].title=o[m])}}n.options.data=v,prepareTable.call(n),E()}})}));r.push(c)}else if(n.options.url){let c=new Promise((E=>{jSuites.ajax({url:n.options.url,method:"GET",dataType:"json",success:function(T){n.options.data=T.data?T.data:T,prepareTable.call(n),E()}})}));r.push(c)}else prepareTable.call(n);await Promise.all(r),typeof f.plugins=="object"&&Object.entries(f.plugins).forEach((function([,c]){typeof c.init=="function"&&c.init(n)}))},createWorksheetObj=function(n){let f=this.parent;n.worksheetName||(n.worksheetName=getNextDefaultWorksheetName(this.parent));let r={parent:f,options:n,filters:[],formula:[],history:[],selection:[],historyIndex:-1};return f.config.worksheets.push(r.options),f.worksheets.push(r),r},createWorksheet=function(n){let f=this.parent;f.creationThroughJss=!0,createWorksheetObj.call(this,n),f.element.tabs.create(n.worksheetName)},openWorksheet=function(n){this.parent.element.tabs.open(n)},deleteWorksheet=function(n){let f=this;f.parent.element.tabs.remove(n);let r=f.parent.worksheets.splice(n,1)[0];dispatch.A.call(f.parent,"ondeleteworksheet",r,n)},worksheetPublicMethods=[["selectAll",selection.Ub],["updateSelectionFromCoords",function(n,f,r,c){return selection.AH.call(this,n,f,r,c)}],["resetSelection",function(){return selection.gE.call(this)}],["getSelection",selection.Lo],["getSelected",selection.ef],["getSelectedColumns",selection.Jg],["getSelectedRows",selection.R5],["getData",getData],["setData",setData],["getValue",getValue],["getValueFromCoords",getValueFromCoords],["setValue",setValue],["setValueFromCoords",setValueFromCoords],["getWidth",getWidth],["setWidth",function(n,f){return setWidth.call(this,n,f)}],["insertRow",insertRow],["moveRow",function(n,f){return moveRow.call(this,n,f)}],["deleteRow",deleteRow],["hideRow",hideRow],["showRow",showRow],["getRowData",getRowData],["setRowData",setRowData],["getHeight",getHeight],["setHeight",function(n,f){return setHeight.call(this,n,f)}],["getMerge",merges.fd],["setMerge",function(n,f,r){return merges.FU.call(this,n,f,r)}],["destroyMerge",function(){return merges.VP.call(this)}],["removeMerge",function(n,f){return merges.Zp.call(this,n,f)}],["search",search],["resetSearch",resetSearch],["getHeader",getHeader],["getHeaders",getHeaders],["setHeader",setHeader],["getStyle",getStyle],["setStyle",function(n,f,r,c){return setStyle.call(this,n,f,r,c)}],["resetStyle",resetStyle],["insertColumn",insertColumn],["moveColumn",moveColumn],["deleteColumn",deleteColumn],["getColumnData",getColumnData],["setColumnData",setColumnData],["whichPage",pagination.ho],["page",pagination.MY],["download",download],["getComments",getComments],["setComments",setComments],["orderBy",orderBy.My],["undo",utils_history.tN],["redo",utils_history.ZS],["getCell",internal.tT],["getCellFromCoords",internal.Xr],["getLabel",internal.p9],["getConfig",getWorksheetConfig],["setConfig",setConfig],["getMeta",function(n){return meta.IQ.call(this,n)}],["setMeta",meta.iZ],["showColumn",showColumn],["hideColumn",hideColumn],["showIndex",internal.C6],["hideIndex",internal.TI],["getWorksheetActive",internal.$O],["openEditor",openEditor],["closeEditor",closeEditor],["createWorksheet",createWorksheet],["openWorksheet",openWorksheet],["deleteWorksheet",deleteWorksheet],["copy",function(n){n?cutControls():copy.call(this,!0)}],["paste",paste],["executeFormula",internal.Em],["getDataFromRange",getDataFromRange],["quantiyOfPages",pagination.$f],["getRange",selection.eO],["isSelected",selection.sp],["setReadOnly",setReadOnly],["isReadOnly",isReadOnly],["getHighlighted",selection.kV],["dispatch",dispatch.A],["down",down],["first",first],["last",last],["left",left],["right",right],["up",up],["openFilter",filter.N$],["resetFilters",filter.dr]],worksheetPublicMethodsLength=worksheetPublicMethods.length,factory=function(){},createWorksheets=async function(n,f,r){let c=f.worksheets;if(!c)throw new Error("JSS: worksheets are not defined");{let E={animation:!0,onbeforecreate:function(m,A){return A||getNextDefaultWorksheetName(n)},oncreate:function(m,A){if(n.creationThroughJss)n.creationThroughJss=!1;else{let l=m.tabs.headers.children[m.tabs.headers.children.length-2].innerHTML;createWorksheetObj.call(n.worksheets[0],{minDimensions:[10,15],worksheetName:l})}let _=n.worksheets[n.worksheets.length-1];_.element=A,buildWorksheet.call(_).then((function(){(0,toolbar.nK)(_),dispatch.A.call(_,"oncreateworksheet",_,f,n.worksheets.length-1)}))},onchange:function(m,A,_){n.worksheets.length!=0&&n.worksheets[_]&&(0,toolbar.nK)(n.worksheets[_])}};f.tabs==1?E.allowCreate=!0:E.hideHeaders=!0,E.data=[];let T=1;for(let m=0;m<c.length;m++)c[m].worksheetName||(c[m].worksheetName="Sheet"+T++),E.data.push({title:c[m].worksheetName,content:""});r.classList.add("jss_spreadsheet"),r.tabIndex=0;let v=jSuites.tabs(r,E),o=f.style;delete f.style;for(let m=0;m<c.length;m++)c[m].style&&Object.entries(c[m].style).forEach((function([A,_]){typeof _=="number"&&(c[m].style[A]=o[_])})),n.worksheets.push({parent:n,element:v.content.children[m],options:c[m],filters:[],formula:[],history:[],selection:[],historyIndex:-1}),await buildWorksheet.call(n.worksheets[m])}};factory.spreadsheet=async function(n,f,r){if(n.tagName=="TABLE"){f||(f={}),f.worksheets||(f.worksheets=[]);let E=(0,helpers.createFromTable)(n,f.worksheets[0]);f.worksheets[0]=E;let T=document.createElement("div");n.parentNode.insertBefore(T,n),n.remove(),n=T}let c={worksheets:r,config:f,element:n,el:n};return c.contextMenu=document.createElement("div"),c.contextMenu.className="jss_contextmenu",c.getWorksheetActive=internal.$O.bind(c),c.fullscreen=internal.Y5.bind(c),c.showToolbar=toolbar.ll.bind(c),c.hideToolbar=toolbar.Ar.bind(c),c.getConfig=getSpreadsheetConfig.bind(c),c.setConfig=setConfig.bind(c),c.setPlugins=function(E){c.plugins||(c.plugins={}),typeof E=="object"&&Object.entries(E).forEach((function([T,v]){c.plugins[T]=v.call(libraryBase.jspreadsheet,c,{},c.config)}))},c.setPlugins(f.plugins),await createWorksheets(c,f,n),c.element.appendChild(c.contextMenu),jSuites.contextmenu(c.contextMenu,{onclick:function(){c.contextMenu.contextmenu.close(!1)}}),c.config.fullscreen==1&&c.element.classList.add("fullscreen"),toolbar.ll.call(c),f.root?setEvents(f.root):setEvents(document),n.spreadsheet=c,c},factory.worksheet=function(n,f,r){let c={parent:n,options:{}};return r===void 0?n.worksheets.push(c):n.worksheets.splice(r,0,c),Object.assign(c.options,f),c};var utils_factory=factory;libraryBase.jspreadsheet=function(n,f){try{let r=[];return utils_factory.spreadsheet(n,f,r).then((c=>{libraryBase.jspreadsheet.spreadsheet.push(c),dispatch.A.call(c,"onload",c)})),r}catch(r){console.error(r)}},libraryBase.jspreadsheet.getWorksheetInstanceByName=function(n,f){let r=libraryBase.jspreadsheet.spreadsheet.find((c=>c.config.namespace===f));if(r)return{};if(n==null){let c=r.worksheets.map((E=>[E.options.worksheetName,E]));return Object.fromEntries(c)}return r.worksheets.find((c=>c.options.worksheetName===n))},libraryBase.jspreadsheet.setDictionary=function(n){jSuites.setDictionary(n)},libraryBase.jspreadsheet.destroy=function(n,f){if(n.spreadsheet){let r=libraryBase.jspreadsheet.spreadsheet.indexOf(n.spreadsheet);libraryBase.jspreadsheet.spreadsheet.splice(r,1);let c=n.spreadsheet.config.root||document;n.spreadsheet=null,n.innerHTML="",f&&destroyEvents(c)}},libraryBase.jspreadsheet.destroyAll=function(){for(let n=0;n<libraryBase.jspreadsheet.spreadsheet.length;n++){let f=libraryBase.jspreadsheet.spreadsheet[n];libraryBase.jspreadsheet.destroy(f.element)}},libraryBase.jspreadsheet.current=null,libraryBase.jspreadsheet.spreadsheet=[],libraryBase.jspreadsheet.helpers={},libraryBase.jspreadsheet.version=function(){return version},Object.entries(helpers).forEach((([n,f])=>{libraryBase.jspreadsheet.helpers[n]=f}));var src=libraryBase.jspreadsheet;jspreadsheet=__webpack_exports__.default})(),jspreadsheet}))});var Un,Vn=Ht(()=>{Un=`:root {\r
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
}`});var Yn,Wn=Ht(()=>{Yn=`.jss_worksheet > thead > tr > td\r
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
}`});var Gn,qn=Ht(()=>{Gn=`:root {\r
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

`});var Qn={};yo(Qn,{diffBooks:()=>Cn,mount:()=>Oo});function No(){Jn++===0&&(Tt=document.createElement("style"),Tt.dataset.plugin="uds.sheets",Tt.textContent=Gn+`
`+Un+`
`+Yn+`
`+Io,document.head.appendChild(Tt))}function To(){--Jn===0&&Tt&&(Tt.remove(),Tt=null)}function _o(){Zn||(Zn=!0,en.default.setDictionary(Kn))}function Do(n){let f=30,r=10;for(let E of Object.keys(n.cells??{})){let T=Ct(E);T&&(r=Math.max(r,T[0]+2),f=Math.max(f,T[1]+5))}let c=Array.from({length:f},()=>Array(r).fill(""));for(let[E,T]of Object.entries(n.cells??{})){let v=Ct(E);v&&(c[v[1]][v[0]]=T)}return{data:c,cols:r}}function Xn(n){let{data:f,cols:r}=Do(n);return{worksheetName:n.name,data:f,minDimensions:[r,f.length],columns:Array.from({length:r},(c,E)=>({width:Number(n.widths?.[E])||110,align:"left"})),style:{...n.styles??{}},allowComments:!1}}function So(n){let f=[];for(let r of n.spreadsheet?.worksheets??[]){let c={};(r.getData(!1,!1)??[]).forEach((m,A)=>m.forEach((_,l)=>{_!==""&&_!=null&&(c[Vt(l,A)]=String(_))}));let T={};for(let[m,A]of Object.entries(r.getStyle()??{}))A&&A.trim()&&(T[m]=A);let v={},o=r.getWidth();(Array.isArray(o)?o:[]).forEach((m,A)=>{Number(m)&&Number(m)!==110&&(v[A]=Number(m))}),f.push({name:r.options.worksheetName,cells:c,styles:T,widths:v})}return{sheets:f}}function Cn(n,f){let r=[],c=new Set([...(n?.sheets??[]).map(E=>E.name),...(f?.sheets??[]).map(E=>E.name)]);for(let E of c){let T=n?.sheets?.find(o=>o.name===E),v=f?.sheets?.find(o=>o.name===E);if(!v){r.push({kind:"dropsheet",sheet:E});continue}for(let o of["cells","styles","widths"]){let m=o==="cells"?"cell":o==="styles"?"style":"width",A=T?.[o]??{},_=v[o]??{};for(let l of new Set([...Object.keys(A),...Object.keys(_)]))A[l]!==_[l]&&r.push({kind:m,sheet:E,key:l,value:_[l]??""})}T||r.push({kind:"cell",sheet:E,key:"__new",value:""})}return r}function Oo(n,{book:f,onChange:r}){_o(),No();let c=document.createElement("div");c.className="uds-sheet";let E=document.createElement("div");c.appendChild(E),n.appendChild(c);let T=!1,v=f,o=0,m=null,A=()=>{T||(clearTimeout(o),o=setTimeout(()=>{let u=So(E),g=Cn(v,u).filter(b=>b.key!=="__new");!g.length&&u.sheets.length===v.sheets.length||(v=u,r?.(u,g))},150))},_=new Set(["onafterchanges","onchangestyle","onresizecolumn","oninsertrow","ondeleterow","oninsertcolumn","ondeletecolumn","oncreateworksheet","ondeleteworksheet","onrenameworksheet","onmoverow","onmovecolumn","onsort","onundo","onredo","onpaste"]);function l(u){E.innerHTML="",(0,en.default)(E,{tabs:!0,toolbar:!1,worksheets:(u.sheets?.length?u.sheets:[{name:"Tabelle1",cells:{}}]).map(Xn),contextMenu:(g,b,w,C,L,I)=>{let M=Y=>Kn[Y]??Y;if(I==="tabs")return[];let B=[];return(w!=null||I==="cell"||I==="row")&&(B.push({title:M("Insert a new row before"),onclick:()=>g.insertRow(1,Number(w??0),!0)}),B.push({title:M("Insert a new row after"),onclick:()=>g.insertRow(1,Number(w??0))})),b!=null&&(B.push({title:M("Insert a new column before"),onclick:()=>g.insertColumn(1,Number(b),!0)}),B.push({title:M("Insert a new column after"),onclick:()=>g.insertColumn(1,Number(b))})),B.length&&B.push({type:"line"}),w!=null&&B.push({title:M("Delete selected rows"),onclick:()=>{let Y=g.getSelectedRows();g.deleteRow(Math.min(...Y.length?Y:[Number(w)]),Math.max(1,Y.length))}}),b!=null&&B.push({title:M("Delete selected columns"),onclick:()=>{let Y=g.getSelectedColumns();g.deleteColumn(Math.min(...Y.length?Y:[Number(b)]),Math.max(1,Y.length))}}),b!=null&&I==="header"&&(B.push({type:"line"}),B.push({title:M("Order ascending"),onclick:()=>g.orderBy(Number(b),0)}),B.push({title:M("Order descending"),onclick:()=>g.orderBy(Number(b),1)})),B},onevent:(g,b,w,C,L,I)=>{g==="onselection"&&(m={ws:b,x1:Math.min(w,L),y1:Math.min(C,I),x2:Math.max(w,L),y2:Math.max(C,I)}),_.has(g)&&A()}})}l(f);let a=()=>{let u=E.spreadsheet?.worksheets??[],g=E.spreadsheet?.getWorksheetActive?.()??0;return u[g]??u[0]};function h(u,g,b){let w=m;if(!w||!E.spreadsheet?.worksheets?.includes(w.ws))return;let C=w.ws,L=C.getStyle([w.x1,w.y1],u),I=b&&L===g?"":g,M={};for(let B=w.y1;B<=w.y2;B++)for(let Y=w.x1;Y<=w.x2;Y++){let P=Vt(Y,B),ie=String(C.getStyle(P)??"").split(";").map(he=>he.trim()).filter(he=>he&&!he.startsWith(u+":"));I&&ie.push(`${u}: ${I}`),M[P]=ie.join("; ")}C.resetStyle(Object.fromEntries(Object.keys(M).map(B=>[B,""])),!0),C.setStyle(M,null,null,!0),C.updateSelectionFromCoords?.(w.x1,w.y1,w.x2,w.y2),A()}return{exec(u,g){let b=a();if(b)if(u==="bold")h("font-weight","bold",!0);else if(u==="italic")h("font-style","italic",!0);else if(u==="align")h("text-align",g);else if(u==="addRow")b.insertRow(1);else if(u==="addColumn")b.insertColumn(1);else if(u==="addSheet"){let w=new Set((E.spreadsheet.worksheets??[]).map(L=>L.options.worksheetName)),C=w.size+1;for(;w.has("Tabelle"+C);)C++;b.createWorksheet(Xn({name:"Tabelle"+C,cells:{}})),A()}else if(u==="renameSheet"&&g){let w=E.spreadsheet.getWorksheetActive();if((E.spreadsheet.worksheets??[]).some((I,M)=>M!==w&&I.options.worksheetName===g))return!1;b.options.worksheetName=g;let L=E.querySelector(".jtabs-headers")?.children?.[w];L&&(L.textContent=g),A()}else u==="deleteSheet"&&(E.spreadsheet.worksheets??[]).length>1&&(b.deleteWorksheet(E.spreadsheet.getWorksheetActive()),A())},activeSheetName:()=>a()?.options?.worksheetName??"",sheetCount:()=>(E.spreadsheet?.worksheets??[]).length,update(u){let g=E.spreadsheet?.worksheets??[],b=g.length===u.sheets.length&&u.sheets.every((w,C)=>g[C]?.options.worksheetName===w.name);T=!0;try{if(b)for(let w of Cn(v,u)){let C=g[u.sheets.findIndex(L=>L.name===w.sheet)];if(C)if(w.kind==="cell"){let L=Ct(w.key);if(!L)continue;for(;C.options.data.length<=L[1];)C.insertRow(1);for(;(C.options.data[0]?.length??0)<=L[0];)C.insertColumn(1);C.setValueFromCoords(L[0],L[1],w.value??"",!0)}else w.kind==="style"?(C.resetStyle({[w.key]:""},!0),w.value&&C.setStyle({[w.key]:w.value},null,null,!0)):w.kind==="width"&&C.setWidth(Number(w.key),Number(w.value)||110)}else{let w=E.spreadsheet?.getWorksheetActive?.()??0;l(u),E.spreadsheet?.openWorksheet?.(Math.min(w,u.sheets.length-1))}}finally{T=!1}v=u},destroy(){clearTimeout(o);try{en.default.destroy(E)}catch{}c.remove(),To()}}}var en,Kn,Io,Jn,Tt,Zn,$n=Ht(()=>{en=xo(Pn());Vn();Wn();qn();vn();Kn={Copy:"Kopieren",Paste:"Einf\xFCgen","Insert a new column before":"Spalte links einf\xFCgen","Insert a new column after":"Spalte rechts einf\xFCgen","Insert a new row before":"Zeile oberhalb einf\xFCgen","Insert a new row after":"Zeile unterhalb einf\xFCgen","Delete selected columns":"Ausgew\xE4hlte Spalten l\xF6schen","Delete selected rows":"Ausgew\xE4hlte Zeilen l\xF6schen","Order ascending":"Aufsteigend sortieren","Order descending":"Absteigend sortieren","No records found":"Keine Eintr\xE4ge",Search:"Suchen"},Io=`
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
`,Jn=0,Tt=null;Zn=!1});vn();function zn(n){let f=n.react,r=f.createElement,c=n.reflect?.get?.("ui"),E=ee=>c?.Button?r(c.Button,ee):r("button",{type:ee.type??"button",disabled:ee.disabled||ee.loading,onClick:ee.onClick,title:ee.title,"aria-label":ee["aria-label"]},ee.children),T=ee=>c?.Input?r(c.Input,ee):r("input",{value:ee.value,placeholder:ee.placeholder,maxLength:ee.maxLength,onChange:xe=>ee.onValueChange?.(xe.target.value),"aria-label":ee["aria-label"]}),v=({label:ee,children:xe})=>c?.Field?r(c.Field,{label:ee},xe):r("label",{style:{display:"grid",gap:"4px"}},ee,xe),o={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},m={color:"var(--text-secondary, inherit)"};async function A(){let ee=n.relay.snapshot()?.session,xe=ee?.channels;if(!xe?.list||!xe.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");xe.ensureList();let pe=xe.list();for(let Ee=0;Ee<50&&pe.status!=="ready"&&pe.status!=="error";Ee++)await new Promise(Ue=>setTimeout(Ue,100)),pe=xe.list();let ke=pe.channels??[],Pe=new Map;for(let Ee of ke){if(Ee.archived||Ee.huddle||Ee.pending||Ee.metadataPending||Ee.channelType==="system"||Ee.viewerMembership&&!Ee.viewerMembership.joined||Ee.readOnly)continue;let Ue=Pe.get(Ee.id);(!Ue||(Ee.lastActivityAt??0)>(Ue.lastActivityAt??0))&&Pe.set(Ee.id,Ee)}let V=[...Pe.values()],je=[...new Set(V.flatMap(Ee=>Ee.channelType==="dm"?Ee.participants??[]:[]))];if(je.length&&ee.profiles?.ensure)try{await ee.profiles.ensure(je)}catch{}let Oe=ee.profiles?.snapshot?.()??new Map,Ye=Ee=>Oe.get(Ee)?.name||Ee.slice(0,8),Me=new Map(ke.map(Ee=>[Ee.id,Ee.name])),Ie=V.map(Ee=>{let Ue=Ee.channelType==="dm";return{id:Ee.id,dm:Ue,name:Ue?Ee.participants?.length?Ee.participants.map(Ye).join(", "):"Notizen an mich":Ee.name,type:Ee.channelType??"stream",private:!!(Ee.private||Ee.visibility==="private"),members:Ee.members?.length,last:Ee.lastActivityAt??Ee.updatedAt??Ee.createdAt??0,parent:Ee.parentChannelId?Me.get(Ee.parentChannelId):void 0}}),Se=new Map,Ne=Ee=>_(Ee)+"\0"+Ee.type;for(let Ee of Ie)Se.set(Ne(Ee),(Se.get(Ne(Ee))??0)+1);for(let Ee of Ie)Ee.twin=Se.get(Ne(Ee))>1;return Ie.sort((Ee,Ue)=>Ee.dm-Ue.dm||Ee.name.localeCompare(Ue.name,"de"))}let _=ee=>ee?(ee.dm||ee.special?"":"#")+ee.name:"",l={stream:"Kanal",forum:"Forum",dm:"Direktnachricht",solo:"Solo-Chat"};function a(ee){if(!ee)return"";let xe=Math.floor((Date.now()/1e3-ee)/86400);return xe<1?"heute aktiv":xe<2?"gestern aktiv":xe<30?`vor ${xe} Tagen aktiv`:"aktiv "+new Date(ee*1e3).toLocaleDateString("de-DE")}let h=ee=>ee.special?ee.hint??"":[l[ee.type]??ee.type,ee.private&&!ee.dm?"privat":"",ee.parent?"in #"+ee.parent:"",ee.members&&!ee.dm?`${ee.members} Mitglieder`:"",a(ee.last),ee.twin?"ID "+ee.id.slice(0,8):""].filter(Boolean).join(" \xB7 "),u={recent:"Zuletzt aktiv",name:"Name A\u2013Z"};function g({channels:ee,value:xe,onChange:pe,onChoose:ke}){let[Pe,V]=f.useState(""),[je,Oe]=f.useState("recent"),[Ye,Me]=f.useState(0),Ie=Pe.toLowerCase().split(/\s+/).filter(Boolean),Se=ee.filter(Re=>Ie.every(ze=>(Re.name+" "+h(Re)).toLowerCase().includes(ze))).sort(je==="recent"?(Re,ze)=>ze.last-Re.last||Re.name.localeCompare(ze.name,"de"):(Re,ze)=>Re.dm-ze.dm||Re.name.localeCompare(ze.name,"de")).sort((Re,ze)=>!!ze.special-!!Re.special);f.useEffect(()=>{Me(0)},[Pe,je]);let Ne=Re=>{pe(Re.id),ke?.(Re)},Ee=Re=>{Re.key==="ArrowDown"?(Re.preventDefault(),Me(ze=>Math.min(ze+1,Se.length-1))):Re.key==="ArrowUp"?(Re.preventDefault(),Me(ze=>Math.max(ze-1,0))):Re.key==="Enter"&&Se[Ye]&&(Re.preventDefault(),Ne(Se[Ye]))},Ue=(Re,ze)=>r("button",{key:Re.id,type:"button",role:"option","aria-selected":Re.id===xe,onClick:()=>Ne(Re),onMouseEnter:()=>Me(ze),className:"uds-option","data-active":ze===Ye||void 0},r("span",{className:"text-body-sm",style:{fontWeight:Re.id===xe?600:500}},_(Re)+(Re.id===xe?"  \u2713":"")),r("span",{className:"text-caption text-subtle"},h(Re)));return r("div",{style:{display:"grid",gap:"var(--space-3, 12px)"},onKeyDown:Ee},r("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"}},r("div",{style:{flex:1}},r(B,{value:Pe,onValueChange:V,placeholder:"Kanal suchen",label:"Kanal suchen"})),c?.Menu?r(c.Menu,{label:u[je],align:"end",items:Object.entries(u).map(([Re,ze])=>({label:ze,onSelect:()=>Oe(Re)}))}):r("select",{value:je,onChange:Re=>Oe(Re.target.value),"aria-label":"Sortierung"},...Object.entries(u).map(([Re,ze])=>r("option",{key:Re,value:Re},ze)))),r("div",{role:"listbox","aria-label":"Kan\xE4le",className:"uds-options"},...Se.map(Ue),Se.length?null:r("p",{className:"text-body-sm text-subtle",style:{margin:"var(--space-2, 8px)"}},"Kein Kanal passt zur Suche.")),r("span",{className:"text-caption text-subtle"},`${Se.filter(Re=>!Re.special).length} von ${ee.filter(Re=>!Re.special).length} Kan\xE4len`))}function b({channels:ee,value:xe,onChange:pe,size:ke="md"}){let[Pe,V]=f.useState(!1),je=ee.find(Ye=>Ye.id===xe),Oe=r(E,{variant:"subtle",size:ke,disabled:!ee.length,onClick:()=>V(!0),"aria-label":"Kanal w\xE4hlen",title:"Kanal w\xE4hlen"},je?_(je):"Kanal w\xE4hlen \u2026");return c?.Dialog?r(f.Fragment,null,Oe,r(c.Dialog,{open:Pe,onOpenChange:V,title:"Kanal w\xE4hlen",description:"Nur Kan\xE4le, in denen du Mitglied bist. Archivierte erscheinen nicht.",dismissOnOutsideClick:!0},Pe?r(g,{channels:ee,value:xe,onChange:pe,onChoose:()=>V(!1)}):null)):r("select",{value:xe??"",onChange:Ye=>pe(Ye.target.value),"aria-label":"Kanal"},r("option",{value:""},"Kanal w\xE4hlen \u2026"),...ee.map(Ye=>r("option",{key:Ye.id,value:Ye.id},_(Ye)+(Ye.twin?" ("+h(Ye)+")":""))))}let w=`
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
`;if(typeof document<"u"&&!document.getElementById("uds-kit-css")){let ee=document.createElement("style");ee.id="uds-kit-css",ee.textContent=w,document.head.appendChild(ee)}let C={refresh:["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4","M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],back:["M15 6l-6 6l6 6"],plus:["M12 5l0 14","M5 12l14 0"],search:["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0","M21 21l-6 -6"],x:["M18 6l-12 12","M6 6l12 12"],maximize:["M4 8v-2a2 2 0 0 1 2 -2h2","M4 16v2a2 2 0 0 0 2 2h2","M16 4h2a2 2 0 0 1 2 2v2","M16 20h2a2 2 0 0 0 2 -2v-2"],minimize:["M15 19v-2a2 2 0 0 1 2 -2h2","M15 5v2a2 2 0 0 0 2 2h2","M5 15h2a2 2 0 0 1 2 2v2","M5 9h2a2 2 0 0 0 2 -2v-2"],columns:["M9 4v16","M15 4v16","M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"]},L=({name:ee,size:xe=16})=>r("svg",{width:xe,height:xe,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},...(C[ee]??[]).map((pe,ke)=>r("path",{key:ke,d:pe}))),I=({src:ee,size:xe=16})=>r("span",{className:"uds-icon","aria-hidden":"true",style:{width:xe,height:xe,"--uds-icon":`url("${ee}")`}});function M({icon:ee,label:xe,onClick:pe,disabled:ke,busy:Pe,pressed:V}){return r("button",{type:"button","data-buzz-ui":"",className:"buzz-button","data-variant":"ghost","data-size":"sm","data-icon-variant":"ghost","data-icon-size":"sm","data-icon-shape":"control","aria-label":xe,title:xe,onClick:pe,disabled:ke||Pe,"aria-busy":Pe||void 0,"aria-pressed":V},r("span",{className:"buzz-button-label"},typeof ee=="string"?r(L,{name:ee}):ee))}function B({value:ee,onValueChange:xe,placeholder:pe="Suchen",label:ke="Suchen",trailing:Pe}){let V=f.useRef(null);return r("div",{className:"uds-search"},r(L,{name:"search"}),r("input",{ref:V,type:"search",value:ee,placeholder:pe,"aria-label":ke,autoCorrect:"off",autoCapitalize:"none",spellCheck:!1,onChange:je=>xe(je.target.value)}),ee||Pe?r("span",{className:"uds-search-actions"},ee?r(M,{icon:"x",label:ke+" leeren",onClick:()=>{xe(""),V.current?.focus()}}):null,Pe??null):null)}let Y=f.forwardRef(function({label:xe,full:pe,children:ke},Pe){return r("section",{ref:Pe,"aria-label":xe,"data-buzz-surface":"","data-shape":"panel",className:"panel uds-page","data-full":pe||void 0},ke)}),P=f.forwardRef(function({label:xe,full:pe,children:ke},Pe){return r("div",{ref:Pe,"aria-label":xe,className:"uds-page","data-full":pe||void 0},ke)});function ie({title:ee,icon:xe,onBack:pe,backLabel:ke="Zur\xFCck",status:Pe,actions:V}){return r("header",{"data-buzz-ui":"",className:"panel-header","data-variant":"default"},pe?r(M,{icon:"back",label:ke,onClick:pe}):null,r("div",{className:"panel-header-title"},r("div",{className:"panel-header-label",style:pe?{paddingInlineStart:0}:void 0},xe?r("span",{className:"panel-header-label-icon","aria-hidden":"true"},typeof xe=="string"&&xe.startsWith("data:")?r(I,{src:xe}):xe):null,r("h2",{title:typeof ee=="string"?ee:void 0},ee))),Pe||V?r("div",{className:"panel-header-actions"},Pe?r("span",{className:"uds-header-status text-caption",role:"status"},Pe):null,V??null):null)}function he({wide:ee,children:xe}){return r("div",{className:"uds-body","data-wide":ee||void 0},xe)}function oe(ee,xe){let[pe,ke]=f.useState(!1);f.useEffect(()=>{if(!pe)return;let Oe=Me=>{Me.key==="Escape"&&!document.fullscreenElement&&!xe.current?.contains(Me.target)&&ke(!1)},Ye=()=>{document.fullscreenElement||ke(!1)};return document.addEventListener("keydown",Oe),document.addEventListener("fullscreenchange",Ye),()=>{document.removeEventListener("keydown",Oe),document.removeEventListener("fullscreenchange",Ye)}},[pe]);let Pe=()=>{if(pe){ke(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}ke(!0),ee.current?.requestFullscreen?.().catch(()=>{})},V=pe?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-panel, Canvas)",color:"var(--text-standard, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:0},je=r(M,{icon:pe?"minimize":"maximize",label:pe?"Vollbild beenden (Esc)":"Vollbild",onClick:Pe});return{full:pe,style:V,button:je,toggle:Pe}}let be=ee=>{let xe=new Date(ee*1e3);return xe.toDateString()===new Date().toDateString()?xe.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}):xe.toLocaleDateString("de-DE",{day:"numeric",month:"short",year:xe.getFullYear()===new Date().getFullYear()?void 0:"numeric"})};function se({title:ee,meta:xe,icon:pe,onOpen:ke}){return r("li",null,r("button",{type:"button",className:"uds-tile","aria-label":ee,"aria-description":xe,onClick:ke},r("svg",{className:"uds-thumb",viewBox:"0 0 240 150","aria-hidden":"true"},r("path",{className:"uds-paper",d:"M22 149V48a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v101Z"}),r("foreignObject",{x:40,y:50,width:160,height:99,overflow:"hidden"},r("div",{className:"uds-thumb-text"},pe?r(I,{src:pe,size:20}):null,r("div",{className:"line-clamp-2 text-caption",dir:"auto"},ee)))),r("span",{className:"uds-tile-title line-clamp-2 text-card-title",dir:"auto",title:ee},ee),r("span",{className:"uds-meta text-caption text-subtle"},xe)))}function te(ee){return function(){let[pe,ke]=f.useState([]),[Pe,V]=f.useState([]),[je,Oe]=f.useState(null),[Ye,Me]=f.useState(""),[Ie,Se]=f.useState(!0),[Ne,Ee]=f.useState(""),[Ue,Re]=f.useState(!1),ze=f.useCallback(async()=>{Me(""),Se(!0);try{let nt=await A();ke(nt),V(await ee.list(nt.map(mt=>mt.id)))}catch(nt){Me(String(nt?.message??nt))}finally{Se(!1)}},[]);if(f.useEffect(()=>{ze()},[ze]),je)return r(ee.Open,{...je,icon:ee.icon,onBack:()=>{Oe(null),ze()}});let Je=nt=>pe.find(mt=>mt.id===nt),rt=Ne.toLowerCase().split(/\s+/).filter(Boolean),at=Pe.filter(nt=>rt.every(mt=>(nt.title+" "+_(Je(nt.channel))).toLowerCase().includes(mt))).sort((nt,mt)=>mt.updatedAt-nt.updatedAt);return r(Y,{label:ee.title},r(ie,{title:ee.title,icon:ee.icon,actions:r(M,{icon:"refresh",label:"Aktualisieren",onClick:ze,busy:Ie})}),r(he,null,r(B,{value:Ne,onValueChange:Ee,label:ee.title+" durchsuchen",placeholder:"Suchen"}),Ye?r("div",{style:{display:"flex",gap:"var(--space-2)",alignItems:"center",flexWrap:"wrap"}},r("p",{role:"alert",className:"uds-error"},Ye),r(E,{size:"sm",variant:"subtle",onClick:ze},"Erneut versuchen")):null,r("ul",{className:"uds-grid","aria-label":ee.title,"aria-busy":Ie||void 0},Ne?null:r("li",null,r("button",{type:"button",className:"uds-tile uds-new","aria-label":ee.placeholder,title:ee.placeholder,onClick:()=>Re(!0)},r(L,{name:"plus",size:20}))),...at.map(nt=>r(se,{key:nt.channel+"/"+nt.id,title:nt.title,icon:ee.icon,meta:[_(Je(nt.channel))||"#"+nt.channel.slice(0,8),be(nt.updatedAt)].join(" \xB7 "),onOpen:()=>Oe({channel:nt.channel,id:nt.id})}))),!Ie&&Ne&&!at.length?r("p",{role:"status",className:"text-body-sm text-subtle"},`Keine passenden ${ee.plural??ee.title}.`):null,!Ie&&!Ne&&!Pe.length&&!Ye?r("p",{className:"text-body-sm text-subtle"},ee.intro):null),r(J,{open:Ue,opts:ee,chans:pe,onClose:()=>Re(!1),onCreated:nt=>{Re(!1),Oe({channel:nt.channel,id:nt.id})}}))}}function J({open:ee,opts:xe,chans:pe,onClose:ke,onCreated:Pe}){let[V,je]=f.useState(""),[Oe,Ye]=f.useState(""),[Me,Ie]=f.useState(!1),[Se,Ne]=f.useState(""),Ee=f.useId();f.useEffect(()=>{ee&&(je(""),Ne(""))},[ee]);async function Ue(Je){if(Je?.preventDefault?.(),!Oe)return Ne("Bitte einen Kanal w\xE4hlen.");Ie(!0),Ne("");try{Pe(await xe.create(Oe,V.trim()||xe.placeholder))}catch(rt){Ne(String(rt?.message??rt))}finally{Ie(!1)}}let Re=r("form",{id:Ee,onSubmit:Ue,style:{display:"grid",gap:"var(--space-4, 16px)"}},r(v,{label:"Titel"},r(T,{value:V,placeholder:xe.placeholder,onValueChange:je,maxLength:120})),r("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},r("span",{className:"text-label"},"Kanal"),r(g,{channels:pe,value:Oe,onChange:Je=>{Ye(Je),Ne("")}})),Se?r("p",{role:"alert",className:"uds-error text-body-sm"},Se):null),ze=r(f.Fragment,null,r(E,{variant:"subtle",onClick:ke,disabled:Me},"Abbrechen"),r(E,{variant:"prominent",type:"submit",form:Ee,loading:Me,disabled:!Oe},"Anlegen"));return c?.Dialog?r(c.Dialog,{open:ee,onOpenChange:Je=>{Je||ke()},title:xe.placeholder,description:xe.intro,actions:ze,dismissOnOutsideClick:!1,preventClose:Me},ee?Re:null):ee?r("div",{role:"dialog","aria-label":xe.placeholder,style:{...o,cursor:"default",margin:"var(--space-4)"}},Re,r("div",{style:{display:"flex",gap:8}},ze)):null}return{h:r,ui:c,Btn:E,TextInput:T,FieldBox:v,card:o,muted:m,channels:A,label:_,hint:h,when:be,ChannelList:g,ChannelPicker:b,useFullscreen:oe,ArtifactPage:te,Panel:Y,Plain:P,Header:ie,Body:he,IconBtn:M,Icon:I,Svg:L,Search:B,Tile:se}}var Jo=["react","pages","panels","agents","relay"],er=/^uds-sheet:([0-9a-f-]{36})\/([0-9a-f-]{36})$/,tr=(n,f)=>`uds-sheet:${n}/${f}`,En="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E",Bo=null,Ro=()=>Bo??=($n(),wo(Qn));function Qo(n){let f=n.react,r=zn(n),{h:c,Btn:E,TextInput:T,muted:v}=r,o=bn(()=>n.relay.snapshot()?.session),m=b=>bn(()=>(n.agents.relay?.(b?.key)?.snapshot()??n.relay.snapshot())?.session);function A({channel:b,id:w,onBack:C}){let L=f.useRef(null),I=f.useRef(null),M=f.useRef(null),[B,Y]=f.useState("L\xE4dt \u2026"),[P,ie]=f.useState(""),[he,oe]=f.useState(null),[,be]=f.useState(0),se=r.useFullscreen(I,L);f.useEffect(()=>{let ke=!0,Pe=null,V=null,je=null,Oe=null,Ye=[],Me=!1,Ie=0,Se=new AbortController;async function Ne(){if(!Oe||Me||!V)return;Me=!0;let ze=Oe,Je=Ye;Oe=null,Ye=[],Y("Speichert \u2026");try{let rt=await o.save(V,ze,Je,Se.signal);V=rt.sheet,je=rt.book,rt.merged&&Pe?.update(je),ke&&Y("Gespeichert")}catch(rt){ke&&Y("Fehler beim Speichern: "+(rt?.message??rt)),Oe=Oe??ze,Ye=[...Je,...Ye]}finally{Me=!1,Oe&&Ee()}}function Ee(){clearTimeout(Ie),Ie=setTimeout(Ne,1e3)}async function Ue(){if(!(!ke||Oe||Me||!V))try{let ze=await o.get(b,w,Se.signal);ze&&ze.revision!==V.revision&&!Oe&&!Me&&(V=ze,je=ze.book,Pe?.update(je),ie(ze.title),be(Je=>Je+1))}catch{}}(async()=>{try{let ze=await o.get(b,w,Se.signal);if(!ke)return;if(!ze){Y("Tabelle nicht gefunden oder kein Zugriff.");return}V=ze,je=ze.book,ie(ze.title),Pe=Ro().mount(L.current,{book:je,onChange:(Je,rt)=>{je=Je,Oe=Je,Ye.push(...rt),Y("Ungespeichert \u2026"),Ee(),be(at=>at+1)}}),M.current=Pe,Y("Gespeichert"),be(Je=>Je+1)}catch(ze){ke&&Y("Fehler: "+(ze?.message??ze))}})();let Re=setInterval(Ue,5e3);return()=>{ke=!1,clearInterval(Re),clearTimeout(Ie),Oe&&V&&!Me&&o.save(V,Oe,Ye).catch(()=>{}),Se.abort(),Pe?.destroy(),M.current=null}},[b,w]);let te=(ke,Pe)=>()=>{M.current?.exec(ke,Pe),be(V=>V+1)},J=(ke,Pe,V,je)=>c(E,{variant:"ghost",size:"sm",onClick:te(Pe,V),disabled:!M.current,...je},ke),ee=()=>c("span",{"aria-hidden":!0,style:{width:1,alignSelf:"stretch",background:"var(--border-standard, #ccc)",margin:"4px 2px"}}),xe=he!==null?c("form",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"},onSubmit:ke=>{ke.preventDefault();let Pe=he.trim();Pe&&M.current?.exec("renameSheet",Pe)!==!1&&oe(null)}},c(T,{value:he,onValueChange:oe,"aria-label":"Name des Blatts",maxLength:40}),c(E,{type:"submit",size:"sm",variant:"prominent"},"Umbenennen"),c(E,{size:"sm",variant:"ghost",onClick:()=>oe(null)},"Abbrechen")):null,pe=P||"Tabelle";return c(C?r.Panel:r.Plain,{ref:I,label:pe,full:se.full},c(r.Header,{title:pe,icon:C?En:void 0,onBack:C&&!se.full?C:void 0,backLabel:"Zur\xFCck zu Tabellen",status:B,actions:se.button}),c("div",{role:"toolbar","aria-label":"Tabelle bearbeiten",style:{display:"flex",gap:"2px",alignItems:"center",flexWrap:"wrap",padding:"var(--space-2, 8px) var(--space-4, 16px)"}},J(c("b",null,"F"),"bold",null,{title:"Fett","aria-label":"Fett"}),J(c("i",null,"K"),"italic",null,{title:"Kursiv","aria-label":"Kursiv"}),ee(),J("Links","align","left",{title:"Linksb\xFCndig"}),J("Mitte","align","center",{title:"Zentriert"}),J("Rechts","align","right",{title:"Rechtsb\xFCndig"}),ee(),J("+ Zeile","addRow"),J("+ Spalte","addColumn"),ee(),J("+ Blatt","addSheet"),c(E,{variant:"ghost",size:"sm",disabled:!M.current,onClick:()=>oe(M.current?.activeSheetName()??"")},"Blatt umbenennen"),J("Blatt l\xF6schen","deleteSheet",null,{disabled:!M.current||(M.current?.sheetCount?.()??1)<2})),xe?c("div",{style:{padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},xe):null,c("div",{ref:L,style:{position:"relative",flex:1,minHeight:se.full?0:"320px",overflow:"auto",padding:"0 var(--space-4, 16px) var(--space-4, 16px)"}}))}let _=r.ArtifactPage({title:"Tabellen",plural:"Tabellen",icon:En,intro:"Tabellen geh\xF6ren zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents. Formeln wie =SUM(A1:A5) funktionieren.",noun:"Tabelle",placeholder:"Neue Tabelle",list:b=>o.list(b),create:(b,w)=>o.create(b,w),Open:A});n.pages.register({id:"main",title:"Tabellen",primary:!0,placement:"dock",icon:En,component:_}),n.panels.register({id:"sheet",title:"Tabelle",inline:!1,keepOpen:!0,matches:b=>typeof b=="string"&&er.test(b),component:({target:b})=>{let[,w,C]=er.exec(b);return c(A,{channel:w,id:C})}});let l=b=>JSON.stringify(b,null,2),a=(b,w)=>{let C=b?.[w];if(typeof C!="string"||!C.trim())throw new Error(`${w} fehlt`);return C.trim()},h=(b,w)=>{let C=typeof b?.channel=="string"&&b.channel.trim()||w?.channel;if(!C)throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");return C},u=(b,w="A1")=>{let[C,L]=Ct(w)??[0,0],I={};return(b??[]).forEach((M,B)=>(Array.isArray(M)?M:[M]).forEach((Y,P)=>{Y!==""&&Y!=null&&(I[Vt(C+P,L+B)]=String(Y))})),I},g=b=>{let w=0,C=0;for(let I of Object.keys(b.cells??{})){let M=Ct(I);M&&(C=Math.max(C,M[0]+1),w=Math.max(w,M[1]+1))}let L=Array.from({length:w},()=>Array(C).fill(""));for(let[I,M]of Object.entries(b.cells??{})){let B=Ct(I);B&&(L[B[1]][B[0]]=M)}return L};n.agents.addInstructions({id:"usage",text:"Tabellen (wie Excel) geh\xF6ren zu einem Kanal. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUM(A1:A5)), neben dem Chat \xF6ffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen."}),n.agents.addTool({name:"sheet_list",description:"Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel und letzter \xC4nderung.",inputSchema:{type:"object",properties:{channel:{type:"string"}},additionalProperties:!1},async call(b,w,C){let L=await m(b).list([h(C,w)],b?.signal);return l(L.map(I=>({id:I.id,title:I.title,updated:new Date(I.updatedAt*1e3).toISOString()})))}}),n.agents.addTool({name:"sheet_create",description:'Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [["Name","Betrag"],["Miete","900"],["Summe","=SUM(B2:B2)"]]. Liefert die id.',inputSchema:{type:"object",properties:{title:{type:"string"},channel:{type:"string"},sheet:{type:"string",description:"Name des ersten Blatts, Standard Tabelle1."},rows:{type:"array",items:{type:"array",items:{}}}},required:["title"],additionalProperties:!1},async call(b,w,C){let L=Pt();C.sheet&&(L.sheets[0].name=String(C.sheet).slice(0,40)),L.sheets[0].cells=u(C.rows);let I=await m(b).create(h(C,w),a(C,"title"),L,b?.signal);return l({id:I.id,title:I.title,channel:I.channel,target:tr(I.channel,I.id)})}}),n.agents.addTool({name:"sheet_get",description:"Lies eine Tabelle: pro Blatt die Zeilen als Liste (Formeln als =\u2026, nicht berechnet).",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,C){let L=await m(b).get(h(C,w),a(C,"id"),b?.signal);if(!L)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");return l({id:L.id,title:L.title,sheets:L.book.sheets.map(I=>({name:I.name,rows:g(I)}))})}}),n.agents.addTool({name:"sheet_set_cells",description:'Setze Zellen einer Tabelle. Entweder cells {"A1":"Wert","B3":"=A1*2"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert l\xF6scht die Zelle. sheet: Blattname (Standard erstes Blatt; neues Blatt wird angelegt).',inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"},sheet:{type:"string"},cells:{type:"object",additionalProperties:{type:"string"}},rows:{type:"array",items:{type:"array",items:{}}},start:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,C){let L=m(b),I=await L.get(h(C,w),a(C,"id"),b?.signal);if(!I)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");let M=typeof C.sheet=="string"&&C.sheet.trim()||I.book.sheets[0]?.name||"Tabelle1",B={...u(C.rows,C.start||"A1"),...C.cells??{}},Y=Object.keys(B).filter(he=>!Ct(he));if(Y.length)throw new Error("Ung\xFCltige Zelladressen: "+Y.join(", "));let P=Object.entries(B).map(([he,oe])=>({kind:"cell",sheet:M,key:he.toUpperCase(),value:String(oe??"")}));if(!P.length)throw new Error("Keine Zellen angegeben.");let ie=await L.save(I,mn(I.book,P),P,b?.signal);return l({id:I.id,sheet:M,changed:P.length,revision:ie.sheet.revision})}}),n.agents.addTool({name:"sheet_open",description:"\xD6ffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(b,w,C){if(!w?.channel)throw new Error("Keine Unterhaltung, neben der die Tabelle aufgehen kann");return n.panels.requestOpen({target:tr(h(C,w),a(C,"id")),channelId:w.channel,...w.root?{rootId:w.root}:{}})?"Neben der Unterhaltung ge\xF6ffnet.":"Nicht ge\xF6ffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App."}})}export{Qo as apply,Jo as inject};
