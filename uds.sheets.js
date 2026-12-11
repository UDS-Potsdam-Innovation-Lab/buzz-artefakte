var __buzzPluginExports=(()=>{var fr=Object.defineProperty;var lo=Object.getOwnPropertyDescriptor;var ao=Object.getOwnPropertyNames;var so=Object.prototype.hasOwnProperty;var Tt=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(p,n)=>(typeof require<"u"?require:p)[n]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var co=(r,p)=>{for(var n in p)fr(r,n,{get:p[n],enumerable:!0})},uo=(r,p,n,c)=>{if(p&&typeof p=="object"||typeof p=="function")for(let j of ao(p))!so.call(r,j)&&j!==n&&fr(r,j,{get:()=>p[j],enumerable:!(c=lo(p,j))||c.enumerable});return r};var po=r=>uo(fr({},"__esModule",{value:!0}),r);var Vo={};co(Vo,{apply:()=>Uo,inject:()=>Ho});var fo=Object.create,Qt=Object.defineProperty,ho=Object.getOwnPropertyDescriptor,go=Object.getOwnPropertyNames,mo=Object.getPrototypeOf,bo=Object.prototype.hasOwnProperty,Tr=(r=>typeof Tt<"u"?Tt:typeof Proxy<"u"?new Proxy(r,{get:(p,n)=>(typeof Tt<"u"?Tt:p)[n]}):r)(function(r){if(typeof Tt<"u")return Tt.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')}),Pt=(r,p,n)=>()=>{if(n)throw n[0];try{return r&&(p=r(r=0)),p}catch(c){throw n=[c],c}},yr=(r,p)=>()=>{try{return p||r((p={exports:{}}).exports,p),p.exports}catch(n){throw p=0,n}},yo=(r,p)=>{for(var n in p)Qt(r,n,{get:p[n],enumerable:!0})},zr=(r,p,n,c)=>{if(p&&typeof p=="object"||typeof p=="function")for(let j of go(p))!bo.call(r,j)&&j!==n&&Qt(r,j,{get:()=>p[j],enumerable:!(c=ho(p,j))||c.enumerable});return r},vo=(r,p,n)=>(n=r!=null?fo(mo(r)):{},zr(p||!r||!r.__esModule?Qt(n,"default",{value:r,enumerable:!0}):n,r)),xo=r=>zr(Qt({},"__esModule",{value:!0}),r);function wo(r){let p="";for(let n=0;n<r.length;n+=32768)p+=String.fromCharCode(...r.subarray(n,n+32768));return btoa(p)}function jo(r){let p=atob(r),n=new Uint8Array(p.length);for(let c=0;c<p.length;c++)n[c]=p.charCodeAt(c);return n}async function Rr(r,p){return new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(p)).arrayBuffer())}async function _r(r){let p=await Rr(new TextEncoder().encode(JSON.stringify(r)),new CompressionStream("deflate-raw")),n=JSON.stringify({v:1,enc:"deflate-b64",data:wo(p)});if(n.length>56e3)throw new Error(`Tabelle zu gro\xDF zum Speichern (${Math.round(n.length/1024)} KB, max. ${Math.round(56e3/1024)} KB).`);return n}async function Co(r){if(!r)return Ft();let p=JSON.parse(r);return p.enc==="deflate-b64"?JSON.parse(new TextDecoder().decode(await Rr(jo(p.data),new DecompressionStream("deflate-raw")))):p.book??Ft()}function Eo(r){let p="";for(r+=1;r>0;r=Math.floor((r-1)/26))p=String.fromCharCode(65+(r-1)%26)+p;return p}function _t(r){let p=/^([A-Z]+)(\d+)$/.exec(String(r).toUpperCase().trim());if(!p)return null;let n=0;for(let c of p[1])n=n*26+(c.charCodeAt(0)-64);return[n-1,Number(p[2])-1]}function gr(r){return!r||r.kind!==45010||Nt(r,"type")!==Ht||Nt(r,"op")==="delete"?null:{id:Nt(r,"d"),channel:Nt(r,"h"),title:Nt(r,"title")||"Tabelle",revision:r.id,author:r.pubkey,updatedAt:r.created_at,event:r}}function Sr(r){let p=new Map;for(let n of r){let c=gr(n);c&&(!p.has(c.id)||p.get(c.id).updatedAt<c.updatedAt)&&p.set(c.id,c)}return[...p.values()].sort((n,c)=>c.updatedAt-n.updatedAt)}function Hr(r,p){let n=structuredClone(r);for(let c of p){let j=n.sheets.find(G=>G.name===c.sheet);j||(j={name:c.sheet,cells:{},styles:{},widths:{}},n.sheets.push(j));let T=c.kind==="style"?"styles":c.kind==="width"?"widths":"cells";j[T]??={},c.value===""||c.value==null?delete j[T][c.key]:j[T][c.key]=c.value}return n}function Nr(r){let p=()=>{let b=r();if(!b?.snapshotRead)throw new Error("Nicht mit der Community verbunden.");return b},n=(b,l)=>p().snapshotRead(b,l?{signal:l}:{});async function c(b,l){let v=p().configArtifactWriter;if(!v)throw new Error("Speichern von Artefakten ist auf dieser Verbindung nicht m\xF6glich.");let S=l??new AbortController().signal,C=await v.sign({...b,created_at:Math.floor(Date.now()/1e3)},S);return await v.publish(C,S),C}async function j(b,l){return b.length?Sr(await n([{kinds:[45010],"#h":b,"#type":[Ht],artifact:"current",limit:200}],l)):[]}async function T(b,l,v){let S=Sr(await n([{kinds:[45010],"#h":[b],"#d":[l],artifact:"current",limit:2}],v))[0];return S?{...S,book:await Co(S.event.content)}:null}async function G(b,l,v,S){let C=await c({kind:45010,tags:[["ar","1"],["d",crypto.randomUUID()],["h",b],["type",Ht],["title",l],["op","create"]],content:await _r(v??Ft())},S);return gr(C)}async function H(b,l,v,S,C){let h=b,a=l;for(let g=0;g<3;g++)try{let d=await c({kind:45010,tags:[["ar","1"],["d",h.id],["h",h.channel],["type",Ht],["title",C??h.title],["op","update"],["prev",h.revision]],content:await _r(a)},S);return{sheet:gr(d),book:a,merged:a!==l}}catch(d){let s=String(d?.message??d);if(!/conflict|prev|current revision|stale/i.test(s)||g===2)throw d;let m=await T(h.channel,h.id,S);if(!m)throw d;h=m,a=Hr(m.book,v??[])}throw new Error("Speichern fehlgeschlagen")}return{list:j,get:T,create:G,save:H}}var Ht,Nt,Ft,er,Fr=Pt(()=>{Ht="uds.sheet",Nt=(r,p)=>r?.tags?.find(n=>n[0]===p)?.[1],Ft=()=>({sheets:[{name:"Tabelle1",cells:{},styles:{},widths:{}}]}),er=(r,p)=>Eo(r)+(p+1)}),Ao=yr((r,p)=>{(function(n,c){typeof r=="object"&&typeof p<"u"?p.exports=c():typeof define=="function"&&define.amd?define(c):n.jSuites=c()})(r,(function(){var n;return(function(){var c={195:(function(H){(function(b,l){H.exports=l()})(this,(function(){return(function(ke){function l(Te,xe){this.highOrder=Te,this.lowOrder=xe}var v=[new l(1779033703,4089235720),new l(3144134277,2227873595),new l(1013904242,4271175723),new l(2773480762,1595750129),new l(1359893119,2917565137),new l(2600822924,725511199),new l(528734635,4215389547),new l(1541459225,327033209)],S=[new l(1116352408,3609767458),new l(1899447441,602891725),new l(3049323471,3964484399),new l(3921009573,2173295548),new l(961987163,4081628472),new l(1508970993,3053834265),new l(2453635748,2937671579),new l(2870763221,3664609560),new l(3624381080,2734883394),new l(310598401,1164996542),new l(607225278,1323610764),new l(1426881987,3590304994),new l(1925078388,4068182383),new l(2162078206,991336113),new l(2614888103,633803317),new l(3248222580,3479774868),new l(3835390401,2666613458),new l(4022224774,944711139),new l(264347078,2341262773),new l(604807628,2007800933),new l(770255983,1495990901),new l(1249150122,1856431235),new l(1555081692,3175218132),new l(1996064986,2198950837),new l(2554220882,3999719339),new l(2821834349,766784016),new l(2952996808,2566594879),new l(3210313671,3203337956),new l(3336571891,1034457026),new l(3584528711,2466948901),new l(113926993,3758326383),new l(338241895,168717936),new l(666307205,1188179964),new l(773529912,1546045734),new l(1294757372,1522805485),new l(1396182291,2643833823),new l(1695183700,2343527390),new l(1986661051,1014477480),new l(2177026350,1206759142),new l(2456956037,344077627),new l(2730485921,1290863460),new l(2820302411,3158454273),new l(3259730800,3505952657),new l(3345764771,106217008),new l(3516065817,3606008344),new l(3600352804,1432725776),new l(4094571909,1467031594),new l(275423344,851169720),new l(430227734,3100823752),new l(506948616,1363258195),new l(659060556,3750685593),new l(883997877,3785050280),new l(958139571,3318307427),new l(1322822218,3812723403),new l(1537002063,2003034995),new l(1747873779,3602036899),new l(1955562222,1575990012),new l(2024104815,1125592928),new l(2227730452,2716904306),new l(2361852424,442776044),new l(2428436474,593698344),new l(2756734187,3733110249),new l(3204031479,2999351573),new l(3329325298,3815920427),new l(3391569614,3928383900),new l(3515267271,566280711),new l(3940187606,3454069534),new l(4118630271,4000239992),new l(116418474,1914138554),new l(174292421,2731055270),new l(289380356,3203993006),new l(460393269,320620315),new l(685471733,587496836),new l(852142971,1086792851),new l(1017036298,365543100),new l(1126000580,2618297676),new l(1288033470,3409855158),new l(1501505948,4234509866),new l(1607167915,987167468),new l(1816402316,1246189591)],C=new Array(64),h,a,g,d,s,m,A,L,O,M,I,D,W=8;function Z(Te){return unescape(encodeURIComponent(Te))}function le(Te){for(var xe=[],Ne=(1<<W)-1,Re=Te.length*W,Ue=0;Ue<Re;Ue+=W)xe[Ue>>5]|=(Te.charCodeAt(Ue/W)&Ne)<<32-W-Ue%32;return xe}function me(Te){for(var xe="0123456789abcdef",Ne="",Re=Te.length*4,Ue,_e=0;_e<Re;_e+=1)Ue=Te[_e>>2]>>(3-_e%4)*8,Ne+=xe.charAt(Ue>>4&15)+xe.charAt(Ue&15);return Ne}function q(Te,xe){var Ne,Re,Ue,_e;return Ne=(Te.lowOrder&65535)+(xe.lowOrder&65535),Re=(Te.lowOrder>>>16)+(xe.lowOrder>>>16)+(Ne>>>16),Ue=(Re&65535)<<16|Ne&65535,Ne=(Te.highOrder&65535)+(xe.highOrder&65535)+(Re>>>16),Re=(Te.highOrder>>>16)+(xe.highOrder>>>16)+(Ne>>>16),_e=(Re&65535)<<16|Ne&65535,new l(_e,Ue)}function oe(Te,xe,Ne,Re){var Ue,_e,Ge,He;return Ue=(Te.lowOrder&65535)+(xe.lowOrder&65535)+(Ne.lowOrder&65535)+(Re.lowOrder&65535),_e=(Te.lowOrder>>>16)+(xe.lowOrder>>>16)+(Ne.lowOrder>>>16)+(Re.lowOrder>>>16)+(Ue>>>16),Ge=(_e&65535)<<16|Ue&65535,Ue=(Te.highOrder&65535)+(xe.highOrder&65535)+(Ne.highOrder&65535)+(Re.highOrder&65535)+(_e>>>16),_e=(Te.highOrder>>>16)+(xe.highOrder>>>16)+(Ne.highOrder>>>16)+(Re.highOrder>>>16)+(Ue>>>16),He=(_e&65535)<<16|Ue&65535,new l(He,Ge)}function be(Te,xe,Ne,Re,Ue){var _e,Ge,He,Xe;return _e=(Te.lowOrder&65535)+(xe.lowOrder&65535)+(Ne.lowOrder&65535)+(Re.lowOrder&65535)+(Ue.lowOrder&65535),Ge=(Te.lowOrder>>>16)+(xe.lowOrder>>>16)+(Ne.lowOrder>>>16)+(Re.lowOrder>>>16)+(Ue.lowOrder>>>16)+(_e>>>16),He=(Ge&65535)<<16|_e&65535,_e=(Te.highOrder&65535)+(xe.highOrder&65535)+(Ne.highOrder&65535)+(Re.highOrder&65535)+(Ue.highOrder&65535)+(Ge>>>16),Ge=(Te.highOrder>>>16)+(xe.highOrder>>>16)+(Ne.highOrder>>>16)+(Re.highOrder>>>16)+(Ue.highOrder>>>16)+(_e>>>16),Xe=(Ge&65535)<<16|_e&65535,new l(Xe,He)}function se(Te,xe,Ne){return new l(Te.highOrder&xe.highOrder^Te.highOrder&Ne.highOrder^xe.highOrder&Ne.highOrder,Te.lowOrder&xe.lowOrder^Te.lowOrder&Ne.lowOrder^xe.lowOrder&Ne.lowOrder)}function ie(Te,xe,Ne){return new l(Te.highOrder&xe.highOrder^~Te.highOrder&Ne.highOrder,Te.lowOrder&xe.lowOrder^~Te.lowOrder&Ne.lowOrder)}function Ae(Te,xe){return xe<=32?new l(Te.highOrder>>>xe|Te.lowOrder<<32-xe,Te.lowOrder>>>xe|Te.highOrder<<32-xe):new l(Te.lowOrder>>>xe|Te.highOrder<<32-xe,Te.highOrder>>>xe|Te.lowOrder<<32-xe)}function ae(Te){var xe=Ae(Te,28),Ne=Ae(Te,34),Re=Ae(Te,39);return new l(xe.highOrder^Ne.highOrder^Re.highOrder,xe.lowOrder^Ne.lowOrder^Re.lowOrder)}function je(Te){var xe=Ae(Te,14),Ne=Ae(Te,18),Re=Ae(Te,41);return new l(xe.highOrder^Ne.highOrder^Re.highOrder,xe.lowOrder^Ne.lowOrder^Re.lowOrder)}function Ie(Te){var xe=Ae(Te,1),Ne=Ae(Te,8),Re=U(Te,7);return new l(xe.highOrder^Ne.highOrder^Re.highOrder,xe.lowOrder^Ne.lowOrder^Re.lowOrder)}function Pe(Te){var xe=Ae(Te,19),Ne=Ae(Te,61),Re=U(Te,6);return new l(xe.highOrder^Ne.highOrder^Re.highOrder,xe.lowOrder^Ne.lowOrder^Re.lowOrder)}function U(Te,xe){return xe<=32?new l(Te.highOrder>>>xe,Te.lowOrder>>>xe|Te.highOrder<<32-xe):new l(0,Te.highOrder<<32-xe)}var ke=Z(ke),ze=ke.length*W;ke=le(ke),ke[ze>>5]|=128<<24-ze%32,ke[(ze+128>>10<<5)+31]=ze;for(var O=0;O<ke.length;O+=32){h=v[0],a=v[1],g=v[2],d=v[3],s=v[4],m=v[5],A=v[6],L=v[7];for(var M=0;M<80;M++)M<16?C[M]=new l(ke[M*2+O],ke[M*2+O+1]):C[M]=oe(Pe(C[M-2]),C[M-7],Ie(C[M-15]),C[M-16]),I=be(L,je(s),ie(s,m,A),S[M],C[M]),D=q(ae(h),se(h,a,g)),L=A,A=m,m=s,s=q(d,I),d=g,g=a,a=h,h=q(I,D);v[0]=q(h,v[0]),v[1]=q(a,v[1]),v[2]=q(g,v[2]),v[3]=q(d,v[3]),v[4]=q(s,v[4]),v[5]=q(m,v[5]),v[6]=q(A,v[6]),v[7]=q(L,v[7])}for(var Je=[],O=0;O<v.length;O++)Je.push(v[O].highOrder),Je.push(v[O].lowOrder);return me(Je)})}))})},j={};function T(H){var b=j[H];if(b!==void 0)return b.exports;var l=j[H]={exports:{}};return c[H].call(l.exports,l,l.exports,T),l.exports}(function(){T.n=function(H){var b=H&&H.__esModule?function(){return H.default}:function(){return H};return T.d(b,{a:b}),b}})(),(function(){T.d=function(H,b){for(var l in b)T.o(b,l)&&!T.o(H,l)&&Object.defineProperty(H,l,{enumerable:!0,get:b[l]})}})(),(function(){T.o=function(H,b){return Object.prototype.hasOwnProperty.call(H,b)}})();var G={};(function(){"use strict";T.d(G,{default:function(){return Dt}});var H=function(E){document.dictionary||(document.dictionary={});var _=null,f=null,o=Object.keys(E);for(f=0;f<o.length;f++)document.dictionary[o[f]]=E[o[f]]},b=function(E){return typeof document<"u"&&document.dictionary&&document.dictionary[E]||E},l={setDictionary:H,translate:b},v=function(E,_){if(_===!0)window.jSuitesStateControl=window.jSuitesStateControl.filter(function(o){return o!==null}),setTimeout(function(){window.jSuitesStateControl.push(E)},0);else{var f=window.jSuitesStateControl.indexOf(E);f>=0&&window.jSuitesStateControl.splice(f,1)}},S={};S.two=function(E){return E=""+E,E.length==1&&(E="0"+E),E},S.focus=function(E){if(E.textContent.length){let _=document.createRange(),f=window.getSelection(),o=E;for(;o.lastChild;)o=o.lastChild;o.nodeType===Node.TEXT_NODE?_.setStart(o,o.length):_.setStart(o,o.childNodes.length),_.collapse(!0),f.removeAllRanges(),f.addRange(_),E.scrollLeft=E.scrollWidth}},S.isNumeric=(function(E){return typeof E=="string"&&(E=E.trim()),!isNaN(E)&&E!==null&&E!==""}),S.guid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(E){var _=Math.random()*16|0,f=E=="x"?_:_&3|8;return f.toString(16)})},S.getNode=function(){var E=document.getSelection().anchorNode;return E?E.nodeType==3?E.parentNode:E:null},S.hash=function(E){var _=0,f,o;if(E.length===0)return _;for(f=0;f<E.length;f++)o=E.charCodeAt(f),o>32&&(_=(_<<5)-_+o,_|=0);return _},S.randomColor=function(E){var _=-.25,f=("#"+Math.random().toString(16).slice(2,8).toUpperCase()).replace(/[^0-9a-f]/gi,"");f.length<6&&(f=f[0]+f[0]+f[1]+f[1]+f[2]+f[2]);var o=[],F,ne;for(ne=0;ne<3;ne++)F=parseInt(f.substr(ne*2,2),16),F=Math.round(Math.min(Math.max(0,F+F*_),255)).toString(16),o.push(("00"+F).substr(F.length));return E==!0?"#"+S.two(o[0].toString(16))+S.two(o[1].toString(16))+S.two(o[2].toString(16)):o},S.getWindowWidth=function(){var E=window,_=document,f=_.documentElement,o=_.getElementsByTagName("body")[0],F=E.innerWidth||f.clientWidth||o.clientWidth;return F},S.getWindowHeight=function(){var E=window,_=document,f=_.documentElement,o=_.getElementsByTagName("body")[0],F=E.innerHeight||f.clientHeight||o.clientHeight;return F},S.getPosition=function(E){if(E.changedTouches&&E.changedTouches[0])var _=E.changedTouches[0].pageX,f=E.changedTouches[0].pageY;else var _=window.Event?E.pageX:E.clientX+(document.documentElement.scrollLeft?document.documentElement.scrollLeft:document.body.scrollLeft),f=window.Event?E.pageY:E.clientY+(document.documentElement.scrollTop?document.documentElement.scrollTop:document.body.scrollTop);return[_,f]},S.click=function(E){if(E.click)E.click();else{var _=new MouseEvent("click",{bubbles:!0,cancelable:!0,view:window});E.dispatchEvent(_)}},S.findElement=function(E,_){var f=!1;function o(F){F&&!f&&(typeof _=="function"?f=_(F):typeof _=="string"&&F.classList&&F.classList.contains(_)&&(f=F)),F.parentNode&&!f&&o(F.parentNode)}return o(E),f};var C=S;let h=function(E){return typeof E=="object"||typeof E=="function"};function a(E,_,f){if(typeof E!="string"||E.length===0)return;let o=E.split(".");if(o.length===0)return;let F=this;if(typeof _>"u"&&typeof f>"u"){for(let re=0;re<o.length;re++){let R=o[re];if(F!=null&&h(F)&&Object.prototype.hasOwnProperty.call(F,R))F=F[R];else return}return F}for(let re=0;re<o.length-1;re++){let R=o[re];if(F==null||!h(F))return console.warn(`Cannot set value: path '${E}' blocked by invalid object at '${R}'`),!1;Object.prototype.hasOwnProperty.call(F,R)&&(F[R]==null||!h(F[R]))?F[R]={}:Object.prototype.hasOwnProperty.call(F,R)||(F[R]={}),F=F[R]}let ne=o[o.length-1];return F==null||!h(F)?!1:f===!0?Object.prototype.hasOwnProperty.call(F,ne)?(delete F[ne],!0):!1:(F[ne]=_,!0)}function g(E,_){var f={};f.options={};var o={pointer:null,direction:null,ondragstart:null,ondragend:null,ondrop:null},F=null;for(var ne in o)_&&_.hasOwnProperty(ne)?f.options[ne]=_[ne]:f.options[ne]=o[ne];E.classList.add("jsorting"),E.addEventListener("dragstart",function(z){let P=z.target;if(P.nodeType===3)if(P.parentNode.getAttribute("draggable")==="true")P=P.parentNode;else{z.preventDefault(),z.stopPropagation();return}if(P.getAttribute("draggable")==="true"){let X=Array.prototype.indexOf.call(P.parentNode.children,P);F={element:P,o:X,d:X},P.style.opacity="0.25",typeof f.options.ondragstart=="function"&&f.options.ondragstart(E,P,z),z.dataTransfer.setDragImage(P,0,0)}}),E.addEventListener("dragover",function(z){if(z.preventDefault(),F&&re(z.target)&&z.target.getAttribute("draggable")=="true"&&F.element!=z.target){if(f.options.direction)var P=z.target.clientWidth/2>z.offsetX;else var P=z.target.clientHeight/2>z.offsetY;P?z.target.parentNode.insertBefore(F.element,z.target):z.target.parentNode.insertBefore(F.element,z.target.nextSibling),F.d=Array.prototype.indexOf.call(z.target.parentNode.children,F.element)}}),E.addEventListener("dragleave",function(z){z.preventDefault()}),E.addEventListener("dragend",function(z){z.preventDefault(),F&&(typeof f.options.ondragend=="function"&&f.options.ondragend(E,F.element,z),F.o<F.d?z.target.parentNode.insertBefore(F.element,z.target.parentNode.children[F.o]):z.target.parentNode.insertBefore(F.element,z.target.parentNode.children[F.o].nextSibling),F.element.style.opacity="",F=null)}),E.addEventListener("drop",function(z){z.preventDefault(),F&&(F.o!==F.d&&typeof f.options.ondrop=="function"&&f.options.ondrop(E,F.o,F.d,F.element,z.target,z),F.element.style.opacity="",F=null)});for(var re=function(z){var P=!1;function X(de){de.className&&de.classList.contains("jsorting")&&(P=!0),P||X(de.parentNode)}return X(z),P},R=0;R<E.children.length;R++)E.children[R].hasAttribute("draggable")||E.children[R].setAttribute("draggable","true");return E.val=function(){for(var z=null,P=[],X=0;X<E.children.length;X++)(z=E.children[X].getAttribute("data-id"))&&P.push(z);return P},E}function d(E,_){var f={};(!_.loadUp||typeof _.loadUp!="function")&&(_.loadUp=function(){return!1}),(!_.loadDown||typeof _.loadDown!="function")&&(_.loadDown=function(){return!1}),_.timer||(_.timer=100);var o=null,F=function(ne){if(o==null){var re=!1,R=E.scrollTop;E.scrollTop+E.clientHeight*2>=E.scrollHeight?_.loadDown()&&(R==E.scrollTop&&(E.scrollTop=E.scrollTop-E.clientHeight),re=!0):E.scrollTop<=E.clientHeight&&_.loadUp()&&(R==E.scrollTop&&(E.scrollTop=E.scrollTop+E.clientHeight),re=!0),o=setTimeout(function(){o=null},_.timer),re&&typeof _.onupdate=="function"&&_.onupdate()}};return E.onscroll=function(ne){F(ne)},E.onwheel=function(ne){F(ne)},f}function s(){var E=(function(_,f){if(Array.isArray(_)){var o={instance:[],complete:f};if(_.length>0)for(var F=0;F<_.length;F++)_[F].multiple=o,o.instance.push(E(_[F]));return o}if(_.data||(_.data={}),_.type&&(_.method=_.type),_.method||(_.method="GET"),_.dataType||(_.dataType="json"),_.data){var ne=function(de,ye){var ge=[];if(de){var Ee=Object.keys(de);if(Ee.length)for(var Fe=0;Fe<Ee.length;Fe++){if(ye)var De=ye+"["+Ee[Fe]+"]";else var De=Ee[Fe];if(de[De]instanceof FileList)ge[De]=de[Ee[Fe]];else if(de[Ee[Fe]]===null||de[Ee[Fe]]===void 0)ge[De]="";else if(typeof de[Ee[Fe]]=="object")for(var Ve=ne(de[Ee[Fe]],De),$e=Object.keys(Ve),We=0;We<$e.length;We++)ge[$e[We]]=Ve[$e[We]];else ge[De]=de[Ee[Fe]]}}return ge},re=ne(_.data),R=Object.keys(re);if(_.method=="GET"){if(R.length){for(var z=[],F=0;F<R.length;F++)z.push(R[F]+"="+encodeURIComponent(re[R[F]]));_.url.indexOf("?")<0&&(_.url+="?"),_.url+=z.join("&")}}else for(var z=new FormData,F=0;F<R.length;F++)if(re[R[F]]instanceof FileList){if(re[R[F]].length)for(var P=0;P<re[R[F]].length;P++)z.append(R[F],re[R[F]][P],re[R[F]][P].name)}else z.append(R[F],re[R[F]])}var X=new XMLHttpRequest;return X.open(_.method,_.url,!0),_.requestedWith?X.setRequestHeader("X-Requested-With",_.requestedWith):_.requestedWith!==!1&&X.setRequestHeader("X-Requested-With","XMLHttpRequest"),_.contentType&&X.setRequestHeader("Content-Type",_.contentType),_.method==="POST"?X.setRequestHeader("Accept","application/json"):_.dataType==="blob"?X.responseType="blob":_.contentType||(_.dataType==="json"?X.setRequestHeader("Content-Type","text/json"):_.dataType==="html"&&X.setRequestHeader("Content-Type","text/html")),_.cache!==!0&&(X.setRequestHeader("pragma","no-cache"),X.setRequestHeader("cache-control","no-cache")),_.withCredentials===!0&&(X.withCredentials=!0),typeof _.beforeSend=="function"&&_.beforeSend(X),typeof E.beforeSend=="function"&&E.beforeSend(X),document.ajax&&typeof document.ajax.beforeSend=="function"&&document.ajax.beforeSend(X),X.onerror=function(){_.error&&typeof _.error=="function"&&_.error({message:"Network error: Unable to reach the server.",status:0})},X.ontimeout=function(){_.error&&typeof _.error=="function"&&_.error({message:"Request timed out after "+X.timeout+"ms.",status:0})},X.onload=function(){if(X.status>=200&&X.status<300)if(_.dataType==="json")try{var de=JSON.parse(X.responseText);_.success&&typeof _.success=="function"&&_.success(de)}catch(ge){_.error&&typeof _.error=="function"&&_.error(ge,de)}else{if(_.dataType==="blob")var de=X.response;else var de=X.responseText;_.success&&typeof _.success=="function"&&_.success(de)}else _.error&&typeof _.error=="function"&&_.error(X.responseText,X.status);if(E.queue&&E.queue.length>0&&E.send(E.queue.shift()),E.requests&&E.requests.length){var ye=E.requests.indexOf(X);if(E.requests.splice(ye,1),E.requests.length||_.complete&&typeof _.complete=="function"&&_.complete(de),_.group&&E.oncomplete&&typeof E.oncomplete[_.group]=="function"&&(E.pending(_.group)||(E.oncomplete[_.group](),E.oncomplete[_.group]=null)),_.multiple&&_.multiple.instance){var ye=_.multiple.instance.indexOf(X);_.multiple.instance.splice(ye,1),_.multiple.instance.length||_.multiple.complete&&typeof _.multiple.complete=="function"&&_.multiple.complete(de)}}},X.options=_,X.data=z,_.queue===!0&&E.requests.length>0?E.queue.push(X):E.send(X),X});return E.send=function(_){_.data?Array.isArray(_.data)?_.send(_.data.join("&")):_.send(_.data):_.send(),E.requests.push(_)},E.exists=function(_,f){var o=new XMLHttpRequest;o.open("HEAD",_,!1),o.send(),o.status&&f(o.status)},E.pending=function(_){var f=0,o=E.requests;if(o&&o.length)for(var F=0;F<o.length;F++)(!_||_==o[F].options.group)&&f++;return f},E.oncomplete={},E.requests=[],E.queue=[],E}var m=s();function A(){let E={loading:{}};return E.loading.show=function(_){E.loading.element||(E.loading.element=document.createElement("div"),E.loading.element.className="jloading"),document.body.appendChild(E.loading.element),_>0&&setTimeout(function(){E.loading.hide()},_*1e3)},E.loading.hide=function(){E.loading.element&&E.loading.element.parentNode&&document.body.removeChild(E.loading.element)},E.slideLeft=function(_,f,o){f==!0?(_.classList.add("jslide-left-in"),setTimeout(function(){_.classList.remove("jslide-left-in"),typeof o=="function"&&o()},400)):(_.classList.add("jslide-left-out"),setTimeout(function(){_.classList.remove("jslide-left-out"),typeof o=="function"&&o()},400))},E.slideRight=function(_,f,o){f===!0?(_.classList.add("jslide-right-in"),setTimeout(function(){_.classList.remove("jslide-right-in"),typeof o=="function"&&o()},400)):(_.classList.add("jslide-right-out"),setTimeout(function(){_.classList.remove("jslide-right-out"),typeof o=="function"&&o()},400))},E.slideTop=function(_,f,o){f===!0?(_.classList.add("jslide-top-in"),setTimeout(function(){_.classList.remove("jslide-top-in"),typeof o=="function"&&o()},400)):(_.classList.add("jslide-top-out"),setTimeout(function(){_.classList.remove("jslide-top-out"),typeof o=="function"&&o()},400))},E.slideBottom=function(_,f,o){f===!0?(_.classList.add("jslide-bottom-in"),setTimeout(function(){_.classList.remove("jslide-bottom-in"),typeof o=="function"&&o()},400)):(_.classList.add("jslide-bottom-out"),setTimeout(function(){_.classList.remove("jslide-bottom-out"),typeof o=="function"&&o()},100))},E.fadeIn=function(_,f){_.style.display="",_.classList.add("jfade-in"),setTimeout(function(){_.classList.remove("jfade-in"),typeof f=="function"&&f()},2e3)},E.fadeOut=function(_,f){_.classList.add("jfade-out"),setTimeout(function(){_.style.display="none",_.classList.remove("jfade-out"),typeof f=="function"&&f()},1e3)},E}var L=A();function O(){var E={};E.now=function(re,R){var z=null,P=null,X=null,de=null,ye=null,ge=null;return Array.isArray(re)?(z=re[0],P=re[1],X=re[2],de=re[3],ye=re[4],ge=re[5]):(re||(re=new Date),z=re.getFullYear(),P=re.getMonth()+1,X=re.getDate(),de=re.getHours(),ye=re.getMinutes(),ge=re.getSeconds()),R==!0?C.two(z)+"-"+C.two(P)+"-"+C.two(X):C.two(z)+"-"+C.two(P)+"-"+C.two(X)+" "+C.two(de)+":"+C.two(ye)+":"+C.two(ge)},E.toArray=function(re){var z=re.split(re.indexOf("T")!==-1?"T":" "),R=z[1],z=z[0].split("-"),P=parseInt(z[0]),X=parseInt(z[1]),de=parseInt(z[2]),ye=0,ge=0;return R&&(R=R.split(":"),ye=parseInt(R[0]),ge=parseInt(R[1])),[P,X,de,ye,ge,0]};var _=Date.UTC(1900,0,0),f=Date.UTC(1900,1,29),o=864e5;E.dateToNum=function(re){typeof re=="string"&&(re=new Date(re+"  GMT+0"));var R=re.getTime();return R>=f&&(R+=o),R-=_,R/o},E.numToDate=function(re){var R=_+re*o;R>=f&&(R-=o);let z=new Date(R);var P=[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate(),z.getUTCHours(),z.getUTCMinutes(),z.getUTCSeconds()];return E.now(P)};let F=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],ne=["January","February","March","April","May","June","July","August","September","October","November","December"];return Object.defineProperty(E,"weekdays",{get:function(){return F.map(function(re){return l.translate(re)})}}),Object.defineProperty(E,"weekdaysShort",{get:function(){return F.map(function(re){return l.translate(re).substring(0,3)})}}),Object.defineProperty(E,"months",{get:function(){return ne.map(function(re){return l.translate(re)})}}),Object.defineProperty(E,"monthsShort",{get:function(){return ne.map(function(re){return l.translate(re).substring(0,3)})}}),E}var M=O();function I(){var E={text:["@"],currency:["#(.{1})##0?(.{1}0+)?( ?;(.*)?)?","#"],scientific:["0{1}(.{1}0+)?E{1}\\+0+"],percentage:["0{1}(.{1}0+)?%"],numeric:["0{1}(.{1}0+)?"],datetime:["YYYY","YYY","YY","MMMMM","MMMM","MMM","MM","DDDDD","DDDD","DDD","DD","DY","DAY","WD","D","Q","MONTH","MON","HH24","HH12","HH","\\[H\\]","H","AM/PM","MI","SS","MS","Y","M"],general:["A","0","[0-9a-zA-Z$]+","."]},_=function(){if(this.mask.toLowerCase().indexOf("[h]")!==-1){var k=0;this.date[4]&&(k=parseFloat(this.date[4]/60));var B=parseInt(this.date[3])+k;B/=24}else!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])?B=C.two(this.date[3])+":"+C.two(this.date[4])+":"+C.two(this.date[5]):(this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1),B=C.two(this.date[0])+"-"+C.two(this.date[1])+"-"+C.two(this.date[2]),(this.date[3]||this.date[4]||this.date[5])&&(B+=" "+C.two(this.date[3])+":"+C.two(this.date[4])+":"+C.two(this.date[5])));return B},f=function(){var k="";if(!(this.date[0]&&this.date[1]&&this.date[2])&&(this.date[3]||this.date[4])){if(this.mask.toLowerCase().indexOf("[h]")!==-1)k=parseInt(this.date[3]);else{let J=parseInt(this.date[3]);J<13&&this.values.indexOf("PM")!==-1?k=(J+12)%24:k=J%24}this.date[4]&&(k+=parseFloat(this.date[4]/60)),this.date[5]&&(k+=parseFloat(this.date[5]/3600)),k/=24}else if(this.date[0]||this.date[1]||this.date[2]||this.date[3]||this.date[4]||this.date[5]){this.date[0]&&this.date[1]&&!this.date[2]&&(this.date[2]=1);var B=M.now(this.date);k=M.dateToNum(B)}return isNaN(k)&&(k=""),k},o=function(k){return k===null||k===""||k===void 0},F=function(k){var B=(""+k)[0];return B=="="},ne=function(k){return k==="currency"||k==="percentage"||k==="scientific"||k==="numeric"},re=function(k){if(k&&Number(k)==k)return".";if(this.options.decimal)return this.options.decimal;if(this.locale){var B=Intl.NumberFormat(this.locale).format(1.1);return this.options.decimal=B[1]}else{k||(k=this.mask);var J=new RegExp("0{1}(.{1})0+","ig"),B=J.exec(k);if(B&&B[1]&&B[1].length==1)return this.options.decimal=B[1],B[1];var J=new RegExp("#{1}(.{1})#+","ig"),B=J.exec(k);B&&B[1]&&B[1].length==1?B[1]===","?this.options.decimal=".":this.options.decimal=",":this.options.decimal="1.1".toLocaleString().substring(1,2)}return this.options.decimal?this.options.decimal:null},R=function(k,B){if(k=="")return"";B||(B=re.call(this)),k=(""+k).split(B);var J=k[0].match(/[-]+/g);if(J&&J.length?J=!0:J=!1,k[0]=k[0].match(/[0-9]+/g),k[0]?(J&&k[0].unshift("-"),k[0]=k[0].join("")):J&&(k[0]="-"),k[0]||k[1])k[1]!==void 0&&(k[1]=k[1].match(/[0-9]+/g),k[1]?k[1]=k[1].join(""):k[1]="");else return"";return k},z=function(k,B){if(k==="")return"";var J=re.call(this),ue=this.options;if(k=R.call(this,k),k==="")return"";var pe=null;if(k[0]&&(ue.style==="percent"?pe=parseFloat(k[0])/100:pe=parseFloat(k[0]+".1")),(k[0]==="-"||k[0]==="-00")&&!k[1]&&B&&B.inputType=="deleteContentBackward")return"";var ee=new Intl.NumberFormat(this.locale,ue).format(pe);if(ee=ee.split(J),ue.style==="percent"&&ee[0].indexOf("%")!==-1&&(ee[0]=ee[0].replace("%",""),ee[2]="%"),typeof ee[1]<"u"){var ve=ee[1].replace(/[0-9]*/g,"");ve&&(ee[2]=ve)}return k[1]!==void 0?ee[1]=J+k[1]:ee[1]="",ee.join("")},P=function(k,B){var J=ye.call(k);if(J){var ue=z.call(this,J,B),pe=ue.length-J.length,ee=de.call(k)+pe;ye.call(k,ue,ee,!0)}},X=function(k){var B=R.call(this,k);return B?(B[0]==="-"&&(B[0]="-0"),parseFloat(B.join("."))):null},de=function(k,B){if(k===void 0)if(this.tagName=="DIV"){var J=0,ue=window.getSelection();if(ue&&ue.rangeCount!==0){var pe=ue.getRangeAt(0),ee=pe.cloneRange();ee.selectNodeContents(this),ee.setEnd(pe.endContainer,pe.endOffset),J=ee.toString().length}return J}else return this.selectionStart;else{var ve=ye.call(this);if(B){for(var ee=null,Se=0;Se<ve.length;Se++)(ve[Se].match(/[\-0-9]/g)||ve[Se]==="."||ve[Se]===",")&&(ee=Se);ee===null&&(ee=ve.indexOf(" ")),k>=ee&&(k=ee+1)}if(k>ve.length&&(k=ve.length),k)if(this.tagName=="DIV"){var ue=window.getSelection(),pe=document.createRange();this.childNodes[0]&&(pe.setStart(this.childNodes[0],k),ue.removeAllRanges(),ue.addRange(pe))}else this.selectionStart=k,this.selectionEnd=k}},ye=function(k,B,J){if(this.tagName=="DIV")if(k===void 0){var k=this.innerText;return this.value&&this.value.length>k.length&&(k=this.value),k}else this.innerText!==k&&(this.innerText=k,B&&de.call(this,B,J));else{if(k===void 0)return this.value;this.value!==k&&(this.value=k,B&&de.call(this,B,J))}},ge=M.weekdays,Ee=M.weekdaysShort,Fe=M.months,De=M.monthsShort,Ve={YEAR:function(k,B){var J=""+new Date().getFullYear();if(typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(k)>=0&&parseInt(k)<=10&&this.values[this.index].length<B&&(this.values[this.index]+=k),this.values[this.index].length==B){if(B==2)var J=J.substr(0,2)+this.values[this.index];else if(B==3)var J=J.substr(0,1)+this.values[this.index];else if(B==4)var J=this.values[this.index];this.date[0]=J,this.index++}},YYYY:function(k){Ve.YEAR.call(this,k,4)},YYY:function(k){Ve.YEAR.call(this,k,3)},YY:function(k){Ve.YEAR.call(this,k,2)},FIND:function(k,B){if(o(this.values[this.index])&&(this.values[this.index]=""),this.event&&this.event.inputType&&this.event.inputType.indexOf("delete")>-1){this.values[this.index]+=k;return}for(var J=0,ue=0,pe=(this.values[this.index]+k).toLowerCase(),ee=0;ee<B.length;ee++)B[ee].toLowerCase().indexOf(pe)==0&&(J=ee,ue++);if(ue>1)this.values[this.index]+=k;else if(ue==1){var ve=B[J].length-this.values[this.index].length-1;return this.position+=ve,this.values[this.index]=B[J],this.index++,J}},MMM:function(k){var B=Ve.FIND.call(this,k,De);B!==void 0&&(this.date[1]=B+1)},MON:function(k){Ve.MMM.call(this,k)},MMMM:function(k){var B=Ve.FIND.call(this,k,Fe);B!==void 0&&(this.date[1]=B+1)},MONTH:function(k){Ve.MMMM.call(this,k)},MMMMM:function(k){o(this.values[this.index])&&(this.values[this.index]="");for(var B=0,J=0,ue=(this.values[this.index]+k).toLowerCase(),pe=0;pe<Fe.length;pe++)if(Fe[pe][0].toLowerCase().indexOf(ue)==0){this.values[this.index]=Fe[pe][0],this.date[1]=pe+1,this.index++;break}},MM:function(k){o(this.values[this.index])?parseInt(k)>1&&parseInt(k)<10?(this.date[1]=this.values[this.index]="0"+k,this.index++):parseInt(k)<2&&(this.values[this.index]=k):this.values[this.index]==1&&parseInt(k)<3?(this.date[1]=this.values[this.index]+=k,this.index++):this.values[this.index]==0&&parseInt(k)>0&&parseInt(k)<10&&(this.date[1]=this.values[this.index]+=k,this.index++)},M:function(k){var B=!1;if(parseInt(k)>=0&&parseInt(k)<10)if(o(this.values[this.index]))this.values[this.index]=k,k>1&&(this.date[1]=this.values[this.index],this.index++);else if(this.values[this.index]==1&&parseInt(k)<3)this.date[1]=this.values[this.index]+=k,this.index++;else if(this.values[this.index]==0&&parseInt(k)>0)this.date[1]=this.values[this.index]+=k,this.index++;else var B=!0;else var B=!0;if(B==!0){var J=parseInt(this.values[this.index]);J>0&&J<12&&(this.date[1]=this.values[this.index],this.index++,this.position--)}},D:function(k){var B=!1;if(parseInt(k)>=0&&parseInt(k)<10)if(o(this.values[this.index]))this.values[this.index]=k,parseInt(k)>3&&(this.date[2]=this.values[this.index],this.index++);else if(this.values[this.index]==3&&parseInt(k)<2)this.date[2]=this.values[this.index]+=k,this.index++;else if(this.values[this.index]==1||this.values[this.index]==2)this.date[2]=this.values[this.index]+=k,this.index++;else if(this.values[this.index]==0&&parseInt(k)>0)this.date[2]=this.values[this.index]+=k,this.index++;else var B=!0;else var B=!0;if(B==!0){var J=parseInt(this.values[this.index]);J>0&&J<32&&(this.date[2]=this.values[this.index],this.index++,this.position--)}},DD:function(k){o(this.values[this.index])?parseInt(k)>3&&parseInt(k)<10?(this.date[2]=this.values[this.index]="0"+k,this.index++):parseInt(k)<10&&(this.values[this.index]=k):this.values[this.index]==3&&parseInt(k)<2?(this.date[2]=this.values[this.index]+=k,this.index++):(this.values[this.index]==1||this.values[this.index]==2)&&parseInt(k)<10?(this.date[2]=this.values[this.index]+=k,this.index++):this.values[this.index]==0&&parseInt(k)>0&&parseInt(k)<10&&(this.date[2]=this.values[this.index]+=k,this.index++)},DDD:function(k){Ve.FIND.call(this,k,Ee)},DY:function(k){Ve.DDD.call(this,k)},DDDD:function(k){Ve.FIND.call(this,k,ge)},DAY:function(k){Ve.DDDD.call(this,k)},HH12:function(k,B){var J=!1;if(parseInt(k)>=0&&parseInt(k)<10)if(o(this.values[this.index]))parseInt(k)>1&&parseInt(k)<10?(B&&(k=0+k),this.date[3]=this.values[this.index]=k,this.index++):parseInt(k)<10&&(this.values[this.index]=k);else if(this.values[this.index]==1&&parseInt(k)<3)this.date[3]=this.values[this.index]+=k,this.index++;else if(this.values[this.index]<1&&parseInt(k)<10)this.date[3]=this.values[this.index]+=k,this.index++;else var J=!0;else var J=!0;if(J==!0){var ue=parseInt(this.values[this.index]);ue>=0&&ue<=12&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH24:function(k,B){var J=!1;if(parseInt(k)>=0&&parseInt(k)<10)if(this.values[this.index]==null||this.values[this.index]=="")parseInt(k)>2&&parseInt(k)<10?(B&&(k=0+k),this.date[3]=this.values[this.index]=k,this.index++):parseInt(k)<10&&(this.values[this.index]=k);else if(this.values[this.index]==2&&parseInt(k)<4)!B&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=k,this.index++;else if(this.values[this.index]<2&&parseInt(k)<10)!B&&this.values[this.index]==="0"&&(this.values[this.index]=""),this.date[3]=this.values[this.index]+=k,this.index++;else var J=!0;else var J=!0;if(J==!0){var ue=parseInt(this.values[this.index]);ue>=0&&ue<24&&(this.date[3]=this.values[this.index],this.index++,this.position--)}},HH:function(k){Ve.HH24.call(this,k,1)},H:function(k){Ve.HH24.call(this,k,0)},"\\[H\\]":function(k){this.values[this.index]==null&&(this.values[this.index]=""),k.match(/[0-9]/g)?this.date[3]=this.values[this.index]+=k:this.values[this.index].match(/[0-9]/g)&&(this.date[3]=this.values[this.index],this.index++,this.position--)},N60:function(k,B){this.values[this.index]==null||this.values[this.index]==""?parseInt(k)>5&&parseInt(k)<10?(this.date[B]=this.values[this.index]="0"+k,this.index++):parseInt(k)<10&&(this.values[this.index]=k):parseInt(k)<10&&(this.date[B]=this.values[this.index]+=k,this.index++)},MI:function(k){Ve.N60.call(this,k,4)},SS:function(k){Ve.N60.call(this,k,5)},"AM/PM":function(k){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),this.values[this.index]===""?k.match(/a/i)&&this.date[3]<13?this.values[this.index]+="A":k.match(/p/i)&&(this.values[this.index]+="P"):(this.values[this.index]==="A"||this.values[this.index]==="P")&&(this.values[this.index]+="M",this.index++)},WD:function(k){typeof this.values[this.index]>"u"&&(this.values[this.index]=""),parseInt(k)>=0&&parseInt(k)<7&&(this.values[this.index]=k),this.values[this.index].length==1&&this.index++},"0{1}(.{1}0+)?":function(k){var B=re.call(this),J=!1;o(this.values[this.index])?this.values[this.index]="":this.values[this.index]=="-"&&(J=!0);var ue=R.call(this,this.values[this.index],B);ue&&(this.values[this.index]=ue.join(B)),parseInt(k)>=0&&parseInt(k)<10?(this.values[this.index]=="0"&&k>0?this.values[this.index]="":this.values[this.index]=="-0"&&k>0&&(this.values[this.index]="-"),(this.values[this.index]!="0"&&this.values[this.index]!="-0"||k==B)&&(this.values[this.index]+=k)):B&&k==B?this.values[this.index].indexOf(B)==-1&&(this.values[this.index]||(this.values[this.index]="0"),this.values[this.index]+=k):k=="-"&&(J=!0),J===!0&&this.values[this.index][0]!=="-"&&(this.values[this.index]="-"+this.values[this.index])},"0{1}(.{1}0+)?E{1}\\+0+":function(k){Ve["0{1}(.{1}0+)?"].call(this,k)},"0{1}(.{1}0+)?%":function(k){Ve["0{1}(.{1}0+)?"].call(this,k),this.values[this.index].match(/[\-0-9]/g)?this.values[this.index]&&this.values[this.index].indexOf("%")==-1&&(this.values[this.index]+="%"):this.values[this.index]=""},"#(.{1})##0?(.{1}0+)?( ?;(.*)?)?":function(k){Ve["0{1}(.{1}0+)?"].call(this,k);var B=re.call(this),J=this.tokens[this.index].substr(1,1),ue=this.values[this.index][0]==="-",pe=R.call(this,this.values[this.index],B);if(pe!==""){var ee=pe[0].match(/[0-9]/g);if(ee){ee=ee.join("");for(var ve=[],Se=0,te=ee.length-1;te>=0;te--)ve.push(ee[te]),Se++,Se%3||ve.push(J);ve=ve.reverse(),pe[0]=ve.join(""),pe[0].substr(0,1)==J&&(pe[0]=pe[0].substr(1))}else pe[0]="";this.values[this.index]=pe.join(B),ue&&(this.values[this.index]="-"+this.values[this.index])}},0:function(k){k.match(/[0-9]/g)&&(this.values[this.index]=k,this.index++)},"[0-9a-zA-Z$]+":function(k){o(this.values[this.index])&&(this.values[this.index]="");var B=this.tokens[this.index],J=this.values[this.index],ue=J.length;B[ue]==k?(this.values[this.index]+=k,this.values[this.index]==B&&this.index++):(this.values[this.index]=B,this.index++,k.match(/[\-0-9]/g)&&this.position--)},A:function(k){k.match(/[a-zA-Z]/gi)&&(this.values[this.index]=k,this.index++)},".":function(k){Ve["[0-9a-zA-Z$]+"].call(this,k)},"@":function(k){o(this.values[this.index])&&(this.values[this.index]=""),this.values[this.index]+=k}},$e=function(k){if(this.type=="general")var B=[].concat(E.general);else var B=[].concat(E.currency,E.datetime,E.percentage,E.scientific,E.numeric,E.text,E.general);var J=new RegExp(B.join("|"),"gi");return k.match(J)},We=function(k){if(this.type)if(this.type=="text")var B=["text"];else if(this.type=="general")var B=["general"];else if(this.type=="datetime")var B=["numeric","datetime","general"];else var B=["currency","percentage","scientific","numeric","general"];else var B=Object.keys(E);for(var J=0;J<B.length;J++)for(var ue=B[J],pe=0;pe<E[ue].length;pe++){var ee=new RegExp(E[ue][pe],"gi"),ve=k.match(ee);if(ve)return{type:ue,method:E[ue][pe]}}},we=function(k){for(var B=[],J=0;J<k.length;J++){var ue=We.call(this,k[J]);ue?B.push(ue.method):B.push(null)}for(var J=0;J<B.length;J++)B[J]=="MM"&&(B[J-1]&&B[J-1].indexOf("H")>=0||B[J-2]&&B[J-2].indexOf("H")>=0||B[J+1]&&B[J+1].indexOf("S")>=0||B[J+2]&&B[J+2].indexOf("S")>=0)&&(B[J]="MI");return B},he=function(k){var B=We.call(this,k);if(B)var J=B.type;if(J){for(var ue=0,pe=$e.call(this,k),ee=0;ee<pe.length;ee++)B=We.call(this,pe[ee]),B&&ne(B.type)&&ue++;ue>1&&(J="general")}return J},Me=function(){typeof Ve[this.methods[this.index]]=="function"?(Ve[this.methods[this.index]].call(this,this.value[this.position]),this.position++):(this.values[this.index]=this.tokens[this.index],this.index++)},Y=function(k){return(""+ +k).replace(/(-?)(\d*)\.?(\d*)e([+-]\d+)/,function(B,J,ue,pe,ee){return ee<0?J+"0."+Array(1-ee-ue.length).join(0)+ue+pe:J+ue+pe+Array(ee-pe.length+1).join(0)})},Q=function(k,B,J){var ue=null,pe=null,ee={input:null,value:null,options:{},values:[],index:0,position:0,date:[0,0,0,0,0,0],number:0};if(typeof k=="object"){if(ee.input=k.target,ee.value=ye.call(k.target),ee.caret=de.call(k.target),(pe=k.target.getAttribute("data-mask"))&&(ee.mask=pe),(pe=k.target.getAttribute("data-type"))&&(ee.type=pe),k.target.mask?(k.target.mask.options&&(ee.options=k.target.mask.options),k.target.mask.locale&&(ee.locale=k.target.mask.locale)):(pe=k.target.getAttribute("data-locale"))&&(ee.locale=pe,ee.mask&&(ee.options.style=ee.mask)),k.target.attributes&&k.target.attributes.length)for(var ve=0;ve<k.target.attributes.length;ve++){var Se=k.target.attributes[ve].name,te=k.target.attributes[ve].value;Se.substr(0,4)=="data"&&(ee.options[Se.substr(5)]=te)}}else{if(typeof B=="string")ee.mask=B;else for(var Se=Object.keys(B),ve=0;ve<Se.length;ve++)ee[Se[ve]]=B[Se[ve]];typeof k=="number"&&(re.call(ee,ee.mask),k=(""+k).replace(".",ee.options.decimal)),ee.value=k,ee.input&&(ye.call(ee.input,k),C.focus(ee.input),ee.caret=de.call(ee.input))}if(!F(ee.value)&&(ee.mask||ee.locale)){if(ee.mask){if(ee.mask=ee.mask.replace(new RegExp(/\[h]/),"|h|"),ee.mask=ee.mask.replace(new RegExp(/\[.*?\]/),""),ee.mask=ee.mask.replace(new RegExp(/\|h\|/),"[h]"),ee.mask.indexOf(";")!==-1){var pe=ee.mask.split(";");ee.mask=pe[0]}if(ee.mask.indexOf("##")!==-1){var fe=ee.mask.split(";");fe[0]&&(typeof k=="object"&&(fe[0]=fe[0].replace(new RegExp(/_\)/g),""),fe[0]=fe[0].replace(new RegExp(/_\(/g),"")),fe[0]=fe[0].replace("*","	"),fe[0]=fe[0].replace(new RegExp(/_-/g),""),fe[0]=fe[0].replace(new RegExp(/_/g),""),fe[0]=fe[0].replace(new RegExp(/"/g),""),fe[0]=fe[0].replace("##0.###","##0.000"),fe[0]=fe[0].replace("##0.##","##0.00"),fe[0]=fe[0].replace("##0.#","##0.0"),fe[0]=fe[0].replace("##0,###","##0,000"),fe[0]=fe[0].replace("##0,##","##0,00"),fe[0]=fe[0].replace("##0,#","##0,0")),ee.mask=fe[0]}if(ee.mask.indexOf("\\")!==-1){var fe=ee.mask.split(";");fe[0]=fe[0].replace(new RegExp(/\\/g),""),ee.mask=fe[0]}ee.type||(ee.type=he.call(ee,ee.mask)),ee.tokens=$e.call(ee,ee.mask)}if(typeof k!="object"||!k.inputType||!k.inputType.indexOf("insert")||!k.inputType.indexOf("delete"))if(ee.locale)if(ee.input)P.call(ee,ee.input,k);else var Le=z.call(ee,ee.value);else{for(ee.methods=we.call(ee,ee.tokens),ee.event=k;ee.position<ee.value.length&&typeof ee.tokens[ee.index]<"u";)Me.call(ee);var Le=ee.values.join("");if(ne(ee.type)&&Le!==""){for(;typeof ee.tokens[ee.index]<"u";){var pe=We.call(ee,ee.tokens[ee.index]);pe&&pe.type=="general"&&(ee.values[ee.index]=ee.tokens[ee.index]),ee.index++}var Oe=!0}else var Oe=!1;if(Le=ee.values.join(""),ee.input){if(pe=Le.length-ee.value.length,pe>0)var Ke=ee.caret+pe;else var Ke=ee.caret;ye.call(ee.input,Le,Ke,Oe)}}if(ee.input){var Qe=null;if(ne(ee.type)){let tt=ye.call(ee.input);ee.number=X.call(ee,tt),ee.type=="percentage"&&(""+tt).indexOf("%")!==-1?Qe=Q.adjustPrecision(ee.number/100):Qe=ee.number}else ee.type=="datetime"&&(Qe=_.call(ee),ee.date[0]&&ee.date[1]&&ee.date[2]&&ee.input.setAttribute("data-completed",!0));Qe&&ee.input.setAttribute("data-value",Qe)}if(Le!==void 0)return J?ee:Le}};return Q.adjustPrecision=function(k){if(typeof k=="number"&&!Number.isInteger(k)){let B=k.toString().split(".");if(B[1]&&B[1].length>10){let J=0,ue=B[1][B[1].length-2];if(ue==0||ue==9){for(let pe=B[1].length-2;pe>0;pe--)if(J>=0&&B[1][pe]==ue){if(J++,J>6)break}else{J=0;break}if(J)return parseFloat(parseFloat(k).toFixed(B[1].length-1))}}}return k},Q.getType=he,Q.prepare=function(k,B){return B||(B={}),$e.call(B,k)},Q.apply=function(k){var B=ye.call(k.target);k.key.length==1&&(B+=k.key),ye.call(k.target,Q(B,k.target.getAttribute("data-mask")))},Q.run=function(k,B,J){return Q(k,{mask:B,decimal:J})},Q.extract=function(k,B,J){if(o(k)||typeof B!="object")return k;if(B=Object.assign({},B),B.options||(B.options={}),!B.mask&&B.format&&(B.mask=B.format),B.mask){if(B.mask.indexOf(";")!==-1){var ue=B.mask.split(";");B.mask=ue[0]}B.mask=B.mask.replace(new RegExp(/\[h]/),"|h|"),B.mask=B.mask.replace(new RegExp(/\[.*?\]/),""),B.mask=B.mask.replace(new RegExp(/\|h\|/),"[h]")}re.call(B,B.mask);var pe=null,ee=null;if(B.type=="percent"||B.options.style=="percent"?pe="percentage":B.mask&&(pe=he.call(B,B.mask)),pe==="text"){var ve={};ee=k}else if(pe==="general"){var ve=Q(k,B,!0);ee=k}else if(pe==="datetime"){k instanceof Date&&(k=Q.getDateString(k,B.mask));var ve=Q(k,B,!0);C.isNumeric(k)?ee=k:ee=f.call(ve)}else if(pe==="scientific"){ee=k,typeof k=="string"&&(ee=Number(ee));var ve=B}else{ee=X.call(B,k),pe==="percentage"&&(""+k).indexOf("%")!==-1&&(ee/=100);var ve=B}return ve.value=ee,!ve.type&&pe&&(ve.type=pe),J?ve:ee},Q.render=function(k,B,J,ue){if(o(k)||typeof B!="object")return k;if(B=Object.assign({},B),B.options||(B.options={}),!B.mask&&B.format&&(B.mask=B.format),B.mask){if(B.mask.indexOf(";")!==-1){var pe=B.mask.split(";");J||(pe[0]=pe[0].replace(new RegExp(/_\)/g),""),pe[0]=pe[0].replace(new RegExp(/_\(/g),"")),B.mask=pe[0]}B.mask=B.mask.replace(new RegExp(/\[h]/),"|h|"),B.mask=B.mask.replace(new RegExp(/\[.*?\]/),""),B.mask=B.mask.replace(new RegExp(/\|h\|/),"[h]")}var ee=null;B.type=="percent"||B.options.style=="percent"?ee="percentage":B.mask?ee=he.call(B,B.mask):k instanceof Date&&(ee="datetime");var ve=!1;if(ee=="datetime"||B.type=="calendar"){var pe=Q.getDateString(k,B.mask);pe&&(k=pe),B.mask&&J&&(ve=!0)}else if(ee==="text")typeof k=="number"&&(k=k.toString());else if(typeof k=="string"&&n.isNumeric(k)&&(k=Number(k)),ee==="percentage"&&(k=Q.adjustPrecision(k*100)),typeof k=="number"){var pe=null;if(B.mask&&J){var Se=re.call(B,B.mask);if(ee==="scientific")if(B.mask.indexOf(Se)!==-1){let tt=B.mask.split("E");tt=tt[0].split(Se),tt=""+tt[1].match(/[0-9]+/g),tt=tt.length,pe=k.toExponential(tt)}else pe=k.toExponential(0);else{if(B.mask.indexOf(Se)!==-1){Se=B.mask.split(Se),Se=""+Se[1].match(/[0-9]+/g),Se=Se.length,pe=k.toFixed(Se);let tt=k.toString().split("."),rt=tt[1];rt&&rt.length>Se&&rt[rt.length-1]==="5"&&(pe=parseFloat(tt[0]+"."+rt+"1").toFixed(Se))}else pe=k.toFixed(0);(""+pe).indexOf("e")!==-1&&(pe=Y(pe))}}else if(B.locale&&J){var Se=(""+k).split(".");if(B.options){typeof Se[1]>"u"&&(Se[1]="");var fe=Se[1].length;if(B.options.minimumFractionDigits>fe)for(var te=0;te<B.options.minimumFractionDigits-fe;te++)Se[1]+="0"}Se[1].length?pe=Se.join("."):pe=Se[0];var fe=Se[1].length;B.options&&B.options.maximumFractionDigits<fe&&(pe=parseFloat(pe).toFixed(B.options.maximumFractionDigits))}else pe=Y(k);pe!==null&&(k=pe,re.call(B,B.mask),B.options.decimal&&(k=k.replace(".",B.options.decimal)))}else B.mask&&J&&(ve=!0);if(ve){var Le=B.mask.length-k.length;if(Le>0)for(var te=0;te<Le;te++)k+=" "}if(ee==="scientific")if(!J)k=Y(k);else return k;if(ee==="numeric"&&ue===!1&&typeof k=="string")return k;if(k=Q(k,B),J&&ee==="numeric"){var Oe=B.mask.match(new RegExp(/^[0]+$/gm));if(Oe&&Oe.length===1){var Ke=Oe[0].length;if(Ke>3)for(k=""+k;k.length<Ke;)k="0"+k}}return k},Q.set=function(k,B){if(B){k.setAttribute("data-mask",B);var J=new Event("input",{bubbles:!0,cancelable:!0});k.dispatchEvent(J)}},Q.extractDateFromString=function(k,B){var J=Q(k,{mask:B},!0);if(k>0&&Number(k)==k&&(J.values.join("")!==J.value||J.type=="numeric")){var ue=new Date(Math.round((k-25569)*86400*1e3));return ue.getFullYear()+"-"+C.two(ue.getMonth())+"-"+C.two(ue.getDate())+" 00:00:00"}var pe=!1;return J.values&&J.values.length===J.tokens.length&&J.values[J.values.length-1].length>=J.tokens[J.tokens.length-1].length&&(pe=!0),J.date[0]&&J.date[1]&&(J.date[2]||pe)?(J.date[2]||(J.date[2]=1),J.date[0]+"-"+C.two(J.date[1])+"-"+C.two(J.date[2])+" "+C.two(J.date[3])+":"+C.two(J.date[4])+":"+C.two(J.date[5])):""},Q.getDateString=function(k,J){if(!J)var J={};if(J&&typeof J=="object"){if(J.format)var ue=J.format;else if(J.mask)var ue=J.mask}else var ue=J;if(ue||(ue="YYYY-MM-DD"),ue.indexOf("[h]")>=0){var pe=0;if(k&&C.isNumeric(k)&&(pe=parseFloat(24*Number(k)),ue.indexOf("mm")>=0)){var ee=(""+pe).split(".");if(ee[1]){var ve=60*parseFloat("0."+ee[1]);ve=parseFloat(ve.toFixed(2))}else var ve=0;pe=parseInt(ee[0])+":"+C.two(ve)}return pe}k instanceof Date?k=M.now(k):k&&C.isNumeric(k)&&(k=M.numToDate(k));for(var Se=["DAY","WD","DDDD","DDD","DD","D","Q","HH24","HH12","HH","H","AM/PM","MI","SS","MS","YYYY","YYY","YY","Y","MONTH","MON","MMMMM","MMMM","MMM","MM","M","."],te=new RegExp(Se.join("|"),"gi"),fe=ue.match(te),Le=0;Le<fe.length;Le++)fe[Le].toUpperCase()=="MM"&&(fe[Le-1]&&fe[Le-1].toUpperCase().indexOf("H")>=0||fe[Le-2]&&fe[Le-2].toUpperCase().indexOf("H")>=0||fe[Le+1]&&fe[Le+1].toUpperCase().indexOf("S")>=0||fe[Le+2]&&fe[Le+2].toUpperCase().indexOf("S")>=0)&&(fe[Le]="mi");var Oe={tokens:fe};if(k){var ve=""+k,Ke=ve.indexOf("T")!==-1?"T":" ";ve=ve.split(Ke);var ee=0,Qe=0,tt=0;ve[1]&&(ee=ve[1].split(":"),Qe=ee[1]?ee[1]:0,tt=ee[2]?ee[2]:0,ee=ee[0]?ee[0]:0),ve=ve[0].split("-");let Zt=new Date(ve[0],ve[1],0).getDate();if(ve[0]&&ve[1]&&ve[2]&&ve[0]>0&&ve[1]>0&&ve[1]<13&&ve[2]>0&&ve[2]<=Zt){Oe.data=[ve[0],ve[1],ve[2],ee,Qe,tt],Oe.value=[];for(var rt=new Date(Oe.data[0],Oe.data[1]-1,Oe.data[2],Oe.data[3],Oe.data[4],Oe.data[5]),ut=function(yt){var mt=this.tokens[yt],ct=mt.toUpperCase(),nt=null;ct==="YYYY"?nt=this.data[0]:ct==="YYY"?nt=this.data[0].substring(1,4):ct==="YY"?nt=this.data[0].substring(2,4):ct==="Y"?nt=this.data[0].substring(3,4):mt==="MON"?nt=M.months[rt.getMonth()].substr(0,3).toUpperCase():mt==="mon"?nt=M.months[rt.getMonth()].substr(0,3).toLowerCase():mt==="MONTH"?nt=M.months[rt.getMonth()].toUpperCase():mt==="month"?nt=M.months[rt.getMonth()].toLowerCase():ct==="MMMMM"?nt=M.months[rt.getMonth()].substr(0,1):ct==="MMMM"||mt==="Month"?nt=M.months[rt.getMonth()]:ct==="MMM"||mt=="Mon"?nt=M.months[rt.getMonth()].substr(0,3):ct==="MM"?nt=C.two(this.data[1]):ct==="M"?nt=rt.getMonth()+1:mt==="DAY"?nt=M.weekdays[rt.getDay()].toUpperCase():mt==="day"?nt=M.weekdays[rt.getDay()].toLowerCase():ct==="DDDD"||mt=="Day"?nt=M.weekdays[rt.getDay()]:ct==="DDD"?nt=M.weekdays[rt.getDay()].substr(0,3):ct==="DD"?nt=C.two(this.data[2]):ct==="D"?nt=parseInt(this.data[2]):ct==="Q"?nt=Math.floor((rt.getMonth()+3)/3):ct==="HH24"||ct==="HH"?(nt=this.data[3],nt>12&&this.tokens.indexOf("am/pm")!==-1&&(nt-=12),nt=C.two(nt)):ct==="HH12"?this.data[3]>12?nt=C.two(this.data[3]-12):nt=C.two(this.data[3]):ct==="H"?(nt=this.data[3],nt>12&&this.tokens.indexOf("am/pm")!==-1&&(nt-=12,nt=C.two(nt))):ct==="MI"?nt=C.two(this.data[4]):ct==="SS"?nt=C.two(this.data[5]):ct==="MS"?nt=rt.getMilliseconds():ct==="AM/PM"?this.data[3]>=12?nt="PM":nt="AM":ct==="WD"&&(nt=M.weekdays[rt.getDay()]),nt===null?this.value[yt]=this.tokens[yt]:this.value[yt]=nt},Le=0;Le<Oe.tokens.length;Le++)ut.call(Oe,Le);k=Oe.value.join("")}else k=""}return k},Q}var D=I();function W(){var E=(function(_,f){if(_.calendar)return _.calendar.setOptions(f,!0);var o={type:"calendar"};o.options={},o.date=null,o.setOptions=function(Y,Q){var k={type:"default",validRange:null,startingDay:null,format:"DD/MM/YYYY",readonly:!0,today:!1,time:!1,resetButton:!0,placeholder:"",months:M.monthsShort,monthsFull:M.months,weekdays:M.weekdays,textDone:l.translate("Done"),textReset:l.translate("Reset"),textUpdate:l.translate("Update"),value:null,fullscreen:!1,opened:!1,onopen:null,onclose:null,onchange:null,onupdate:null,mode:null,position:null,dataType:null,controls:!0,autoSelect:!0};for(var B in k)Y&&Y.hasOwnProperty(B)?o.options[B]=Y[B]:(typeof o.options[B]>"u"||Q===!0)&&(o.options[B]=k[B]);if(o.options.resetButton==!1?z.style.display="none":z.style.display="",o.options.readonly?_.setAttribute("readonly","readonly"):_.removeAttribute("readonly"),o.options.placeholder?_.setAttribute("placeholder",o.options.placeholder):_.removeAttribute("placeholder"),C.isNumeric(o.options.value)&&o.options.value>0&&(o.options.value=E.numToDate(o.options.value),o.options.dataType="numeric"),z.innerHTML=o.options.textReset,P.innerHTML=o.options.textDone,We.innerHTML=o.options.textUpdate,o.options.format&&_.setAttribute("data-mask",o.options.format.toLowerCase()),!o.options.value&&o.options.today)var J=E.now();else var J=o.options.value;return J&&(o.options.value=null,o.setValue(J)),o},o.open=function(Y){if(!R.classList.contains("jcalendar-focus")&&!R.classList.contains("jcalendar-inline")){if(E.current=o,v(o,!0),o.getDays(),o.options.type=="year-month-picker"&&o.getMonths(),o.options.time&&(we.value=o.date[3],he.value=o.date[4]),R.classList.add("jcalendar-focus"),C.getWindowWidth()<800||o.options.fullscreen)R.classList.add("jcalendar-fullsize"),L.slideBottom(de,1);else{R.classList.remove("jcalendar-fullsize");var Q=_.getBoundingClientRect(),k=de.getBoundingClientRect();if(o.options.position)X.style.position="fixed",window.innerHeight<Q.bottom+k.height?X.style.top=Q.top-(k.height+2)+"px":X.style.top=Q.top+Q.height+2+"px",X.style.left=Q.left+"px";else{if(window.innerHeight<Q.bottom+k.height){var B=-1*(Q.height+k.height+2);B+Q.top<0&&(B=-1*(Q.top+Q.height)),X.style.top=B+"px"}else X.style.top="2px";if(window.innerWidth<Q.left+k.width){var B=window.innerWidth-(Q.left+k.width+20);X.style.left=B+"px"}else X.style.left="0px"}}typeof o.options.onopen=="function"&&o.options.onopen(_)}},o.close=function(Y,Q){if(o.options.autoSelect!==!0&&typeof Q>"u"&&(Q=!1),R.classList.contains("jcalendar-focus")){if(Q!==!1){var k=R.querySelector(".jcalendar-selected");if(typeof Q=="string")var B=Q;else if(!k||k.classList.contains("jcalendar-disabled"))var B=o.options.value;else var B=o.getValue();o.setValue(B)}else{let J=o.options.value||"";o.options.value=null,o.setValue(J)}!Y&&typeof o.options.onclose=="function"&&o.options.onclose(_),R.classList.remove("jcalendar-focus"),v(o,!1),E.current=null}return o.options.value},o.prev=function(){o.options.mode=="years"?(o.date[0]=o.date[0]-12,o.getYears()):o.options.mode=="months"?(o.date[0]=parseInt(o.date[0])-1,o.getMonths()):(o.date[1]<2?(o.date[0]=o.date[0]-1,o.date[1]=12):o.date[1]=o.date[1]-1,o.getDays())},o.next=function(){o.options.mode=="years"?(o.date[0]=parseInt(o.date[0])+12,o.getYears()):o.options.mode=="months"?(o.date[0]=parseInt(o.date[0])+1,o.getMonths()):(o.date[1]>11?(o.date[0]=parseInt(o.date[0])+1,o.date[1]=1):o.date[1]=parseInt(o.date[1])+1,o.getDays())},o.setToday=function(){var Y=new Date().toISOString().substr(0,10);return o.setValue(Y),Y},o.setValue=function(Y){Y||(Y=""+Y);var Q=Y,k=o.options.value;if(k!=Q){if(Q){var B=o.setLabel(Q,o.options),ue=Q.split(" ");ue[1]||(ue[1]="00:00:00");var J=ue[1].split(":"),ue=ue[0].split("-"),pe=parseInt(ue[0]),ee=parseInt(ue[1]),ve=parseInt(ue[2]),Se=parseInt(J[0]),te=parseInt(J[1]);o.date=[pe,ee,ve,Se,te,0];var Y=o.setLabel(Q,o.options),fe=E.now(new Date(pe,ee-1,ve),!0);if(o.options.validRange){if(!o.options.validRange[0]||fe>=o.options.validRange[0])var Le=!0;else var Le=!1;if(!o.options.validRange[1]||fe<=o.options.validRange[1])var Oe=!0;else var Oe=!1;Le&&Oe?(_.classList.remove("jcalendar_warning"),_.title=""):(_.classList.add("jcalendar_warning"),_.title=l.translate("Date outside the valid range"))}else _.classList.remove("jcalendar_warning"),_.title=""}else{o.date=null;var Y="";_.classList.remove("jcalendar_warning"),_.title=""}o.options.value=Q,typeof o.options.onchange=="function"&&o.options.onchange(_,Q,k),_.value!=Y&&(_.value=Y,typeof _.oninput=="function"&&_.oninput({type:"input",target:_,value:_.value}))}o.date&&(o.getDays(),o.options.type=="year-month-picker"&&o.getMonths())},o.getValue=function(){return o.date?o.options.time?C.two(o.date[0])+"-"+C.two(o.date[1])+"-"+C.two(o.date[2])+" "+C.two(o.date[3])+":"+C.two(o.date[4])+":"+C.two(0):C.two(o.date[0])+"-"+C.two(o.date[1])+"-"+C.two(o.date[2])+" "+C.two(0)+":"+C.two(0)+":"+C.two(0):""},o.update=function(Y,Q){if(!Y.classList.contains("jcalendar-disabled")){var k=R.querySelector(".jcalendar-selected");k&&k.classList.remove("jcalendar-selected"),Y.classList.add("jcalendar-selected"),Y.classList.contains("jcalendar-set-month")?(o.date[1]=Q,o.date[2]=1):o.date[2]=Y.innerText,o.options.time?(o.date[3]=we.value,o.date[4]=he.value):o.close(null,!0)}re()},o.reset=function(){o.setValue(""),o.date=null,o.close(!1,!1)},o.getDays=function(){o.options.mode="days";var ve=new Date,Y=o.date&&C.isNumeric(o.date[0])?o.date[0]:parseInt(ve.getFullYear()),Q=o.date&&C.isNumeric(o.date[1])?o.date[1]:parseInt(ve.getMonth())+1,k=o.date&&C.isNumeric(o.date[2])?o.date[2]:parseInt(ve.getDate()),B=o.date&&C.isNumeric(o.date[3])?o.date[3]:parseInt(ve.getHours()),J=o.date&&C.isNumeric(o.date[4])?o.date[4]:parseInt(ve.getMinutes());o.date=[Y,Q,k,B,J,0],ye.innerHTML=Y,ge.innerHTML=o.options.months[Q-1];var ue=ve.getMonth()==Q-1&&ve.getFullYear()==Y,pe=ve.getDate(),ve=new Date(Y,Q,0,0,0),ee=ve.getDate(),ve=new Date(Y,Q-1,0,0,0),Se=ve.getDay()+1,te=o.options.startingDay||0;Se=Se-te,Fe.innerHTML="";var fe=document.createElement("tr");fe.setAttribute("align","center"),Fe.appendChild(fe);for(var Le=0;Le<7;Le++){var Oe=document.createElement("td");Oe.classList.add("jcalendar-weekday"),Oe.innerHTML=o.options.weekdays[te].substr(0,1),fe.appendChild(Oe),te++,te>6&&(te=0)}for(var te=0,Ke=0,Qe=0;Qe<6;Qe++){var fe=document.createElement("tr");fe.setAttribute("align","center"),fe.style.height="34px";for(var Le=0;Le<7;Le++){var Oe=document.createElement("td");if(Oe.classList.add("jcalendar-set-day"),te>=Se&&te<Se+ee){Ke++,Oe.innerHTML=Ke,Ke==k&&Oe.classList.add("jcalendar-selected"),ue&&pe==Ke&&(Oe.style.fontWeight="bold");var tt=E.now(new Date(Y,Q-1,Ke),!0);if(o.options.validRange){if(!o.options.validRange[0]||tt>=o.options.validRange[0])var rt=!0;else var rt=!1;if(!o.options.validRange[1]||tt<=o.options.validRange[1])var ut=!0;else var ut=!1;rt&&ut||Oe.classList.add("jcalendar-disabled")}}fe.appendChild(Oe),te++}Fe.appendChild(fe)}o.options.time?Ve.style.display="":Ve.style.display="none",re()},o.getMonths=function(){o.options.mode="months";var Y=o.options.months,Q=o.options.value,k=new Date,B=parseInt(k.getFullYear()),J=parseInt(k.getMonth())+1,ue=o.date&&C.isNumeric(o.date[0])?o.date[0]:B,pe=o.date&&C.isNumeric(o.date[1])?o.date[1]:J;ye.innerHTML=o.date[0],ge.innerHTML=Y[pe-1];var ee=document.createElement("table");ee.setAttribute("width","100%");for(var ve=null,Se=0;Se<12;Se++){if(!(Se%4)){var ve=document.createElement("tr");ve.setAttribute("align","center"),ee.appendChild(ve)}var te=document.createElement("td");if(te.classList.add("jcalendar-set-month"),te.setAttribute("data-value",Se+1),te.innerText=Y[Se],o.options.validRange){var fe=ue+"-"+C.two(Se+1);if(!o.options.validRange[0]||fe>=o.options.validRange[0].substr(0,7))var Le=!0;else var Le=!1;if(!o.options.validRange[1]||fe<=o.options.validRange[1].substr(0,7))var Oe=!0;else var Oe=!1;Le&&Oe||te.classList.add("jcalendar-disabled")}Se+1==pe&&te.classList.add("jcalendar-selected"),B==ue&&Se+1==J&&(te.style.fontWeight="bold"),ve.appendChild(te)}Fe.innerHTML='<tr><td colspan="7"></td></tr>',Fe.children[0].children[0].appendChild(ee),re()},o.getYears=function(){o.options.mode="years";for(var Y=new Date,Q=Y.getFullYear(),k=o.date&&C.isNumeric(o.date[0])?o.date[0]:parseInt(Y.getFullYear()),B=[],J=0;J<25;J++)B[J]=parseInt(o.date[0])+(J-12);var ue=document.createElement("table");ue.setAttribute("width","100%");for(var J=0;J<25;J++){if(!(J%5)){var pe=document.createElement("tr");pe.setAttribute("align","center"),ue.appendChild(pe)}var ee=document.createElement("td");ee.classList.add("jcalendar-set-year"),ee.innerText=B[J],k==B[J]&&ee.classList.add("jcalendar-selected"),Q==B[J]&&(ee.style.fontWeight="bold"),pe.appendChild(ee)}Fe.innerHTML='<tr><td colspan="7"></td></tr>',Fe.firstChild.firstChild.appendChild(ue),re()},o.setLabel=function(Y,Q){return E.getDateString(Y,Q)},o.fromFormatted=function(Y,Q){return E.extractDateFromString(Y,Q)};var F=function(Y){var Q=C.findElement(Y.target,"jcalendar-container");if(Q){var k=Y.target.className;if(k=="jcalendar-prev")o.prev();else if(k=="jcalendar-next")o.next();else if(k=="jcalendar-month")o.getMonths();else if(k=="jcalendar-year")o.getYears();else if(k=="jcalendar-set-year")o.date[0]=Y.target.innerText,o.options.type=="year-month-picker"?o.getMonths():o.getDays();else if(Y.target.classList.contains("jcalendar-set-month")){var B=parseInt(Y.target.getAttribute("data-value"));o.options.type=="year-month-picker"?o.update(Y.target,B):(o.date[1]=B,o.getDays())}else k=="jcalendar-confirm"||k=="jcalendar-update"||k=="jcalendar-close"?o.close(null,!0):k=="jcalendar-backdrop"?o.close(!1,!1):k=="jcalendar-reset"?o.reset():Y.target.classList.contains("jcalendar-set-day")&&Y.target.innerText&&o.update(Y.target)}else o.close(!1,!1)},ne=function(Y){if(Y.target.value&&Y.target.value.length>3){var Q=E.extractDateFromString(Y.target.value,o.options.format);Q&&o.setValue(Q)}},re=function(){var Y=R.querySelector(".jcalendar-selected");Y&&Y.classList.contains("jcalendar-disabled")?(We.setAttribute("disabled","disabled"),we.setAttribute("disabled","disabled"),he.setAttribute("disabled","disabled")):(We.removeAttribute("disabled"),we.removeAttribute("disabled"),he.removeAttribute("disabled")),typeof o.options.onupdate=="function"&&o.options.onupdate(_,o.getValue())},R=null,z=null,P=null,X=null,de=null,ye=null,ge=null,Ee=null,Fe=null,De=null,Ve=null,$e=null,We=null,we=null,he=null,Me=function(){_.tagName=="INPUT"&&_.value&&(f.value=_.value),z=document.createElement("div"),z.className="jcalendar-reset",P=document.createElement("div"),P.className="jcalendar-confirm",De=document.createElement("div"),De.className="jcalendar-controls",De.style.borderBottom="1px solid #ddd",De.appendChild(z),De.appendChild(P),X=document.createElement("div"),X.className="jcalendar-container",de=document.createElement("div"),de.className="jcalendar-content",X.appendChild(de),_.tagName=="DIV"?(R=_,R.classList.add("jcalendar-inline")):(de.appendChild(De),R=document.createElement("div"),R.className="jcalendar"),R.classList.add("jcalendar-container"),R.appendChild(X);var Y=document.createElement("div");Y.className="jcalendar-table",de.appendChild(Y);var Q=document.createElement("td");Q.setAttribute("colspan","2"),Q.className="jcalendar-prev",ye=document.createElement("span"),ye.className="jcalendar-year",ge=document.createElement("span"),ge.className="jcalendar-month";var k=document.createElement("td");k.className="jcalendar-header",k.setAttribute("colspan","3"),k.appendChild(ge),k.appendChild(ye);var B=document.createElement("td");B.setAttribute("colspan","2"),B.className="jcalendar-next";var J=document.createElement("thead"),ue=document.createElement("tr");ue.appendChild(Q),ue.appendChild(k),ue.appendChild(B),J.appendChild(ue),Ee=document.createElement("table"),Fe=document.createElement("tbody"),Ee.setAttribute("cellpadding","0"),Ee.setAttribute("cellspacing","0"),Ee.appendChild(J),Ee.appendChild(Fe),Y.appendChild(Ee),we=document.createElement("select"),we.className="jcalendar-select",we.onchange=function(){o.date[3]=this.value,typeof o.options.onupdate=="function"&&o.options.onupdate(_,o.getValue())};for(var pe=0;pe<24;pe++){var ee=document.createElement("option");ee.value=pe,ee.innerHTML=C.two(pe),we.appendChild(ee)}he=document.createElement("select"),he.className="jcalendar-select",he.onchange=function(){o.date[4]=this.value,typeof o.options.onupdate=="function"&&o.options.onupdate(_,o.getValue())};for(var pe=0;pe<60;pe++){var ee=document.createElement("option");ee.value=pe,ee.innerHTML=C.two(pe),he.appendChild(ee)}var ve=document.createElement("div");ve.className="jcalendar-controls",Ve=document.createElement("div"),Ve.className="jcalendar-time",Ve.style.maxWidth="140px",Ve.appendChild(we),Ve.appendChild(he),We=document.createElement("button"),We.setAttribute("type","button"),We.className="jcalendar-update",$e=document.createElement("div"),$e.style.flexGrow="10",$e.appendChild(We),ve.appendChild(Ve),_.tagName=="INPUT"&&ve.appendChild($e),de.appendChild(ve);var Se=document.createElement("div");Se.className="jcalendar-backdrop",R.appendChild(Se),_.addEventListener("keyup",ne),R.addEventListener("swipeleft",function(te){L.slideLeft(Ee,0,function(){o.next(),L.slideRight(Ee,1)}),te.preventDefault(),te.stopPropagation()}),R.addEventListener("swiperight",function(te){L.slideRight(Ee,0,function(){o.prev(),L.slideLeft(Ee,1)}),te.preventDefault(),te.stopPropagation()}),"ontouchend"in document.documentElement?(R.addEventListener("touchend",F),_.addEventListener("touchend",o.open)):(R.addEventListener("mouseup",F),_.addEventListener("mouseup",o.open)),E.hasEvents||(E.hasEvents=!0,document.addEventListener("keydown",E.keydown)),o.setOptions(f),_.tagName=="INPUT"?(_.parentNode.insertBefore(R,_.nextSibling),_.setAttribute("autocomplete","off"),_.classList.add("jcalendar-input"),_.value=o.setLabel(o.getValue(),o.options)):(o.getDays(),o.options.time&&(we.value=o.date[3],he.value=o.date[4])),o.options.opened==!0&&o.open(),o.options.controls==!1&&X.classList.add("jcalendar-hide-controls"),_.change=o.setValue,_.val=function(te){if(te===void 0)return o.getValue();o.setValue(te)},_.calendar=R.calendar=o};return Me(),o});return E.keydown=function(_){var f=null;(f=E.current)&&(_.which==13?f.close(!1,!0):_.which==27&&f.close(!1,!1))},E.prettify=function(_,o){if(!o)var o={justNow:"Just now",xMinutesAgo:"{0}m ago",xHoursAgo:"{0}h ago",xDaysAgo:"{0}d ago",xWeeksAgo:"{0}w ago",xMonthsAgo:"{0} mon ago",xYearsAgo:"{0}y ago"};_.indexOf("GMT")===-1&&_.indexOf("Z")===-1&&(_+=" GMT");var F=new Date,ne=new Date(_),re=parseInt((F-ne)/1e3/60);if(String.prototype.format=function(z){return this.replace("{0}",z)},re==0)var R=o.justNow;else if(re<90)var R=o.xMinutesAgo.format(re);else if(re<1440)var R=o.xHoursAgo.format(Math.round(re/60));else if(re<20160)var R=o.xDaysAgo.format(Math.round(re/1440));else if(re<43200)var R=o.xWeeksAgo.format(Math.round(re/10080));else if(re<1036800)var R=o.xMonthsAgo.format(Math.round(re/43200));else var R=o.xYearsAgo.format(Math.round(re/525600));return R},E.prettifyAll=function(){for(var _=document.querySelectorAll(".prettydate"),f=0;f<_.length;f++)_[f].getAttribute("data-date")?_[f].innerHTML=E.prettify(_[f].getAttribute("data-date")):_[f].innerHTML&&(_[f].setAttribute("title",_[f].innerHTML),_[f].setAttribute("data-date",_[f].innerHTML),_[f].innerHTML=E.prettify(_[f].innerHTML))},E.now=M.now,E.toArray=M.toArray,E.dateToNum=M.dateToNum,E.numToDate=M.numToDate,E.weekdays=M.weekdays,E.months=M.months,E.weekdaysShort=M.weekdaysShort,E.monthsShort=M.monthsShort,E.extractDateFromString=D.extractDateFromString,E.getDateString=D.getDateString,E}var Z=W();function le(){var E={material:[["#ffebee","#fce4ec","#f3e5f5","#e8eaf6","#e3f2fd","#e0f7fa","#e0f2f1","#e8f5e9","#f1f8e9","#f9fbe7","#fffde7","#fff8e1","#fff3e0","#fbe9e7","#efebe9","#fafafa","#eceff1"],["#ffcdd2","#f8bbd0","#e1bee7","#c5cae9","#bbdefb","#b2ebf2","#b2dfdb","#c8e6c9","#dcedc8","#f0f4c3","#fff9c4","#ffecb3","#ffe0b2","#ffccbc","#d7ccc8","#f5f5f5","#cfd8dc"],["#ef9a9a","#f48fb1","#ce93d8","#9fa8da","#90caf9","#80deea","#80cbc4","#a5d6a7","#c5e1a5","#e6ee9c","#fff59d","#ffe082","#ffcc80","#ffab91","#bcaaa4","#eeeeee","#b0bec5"],["#e57373","#f06292","#ba68c8","#7986cb","#64b5f6","#4dd0e1","#4db6ac","#81c784","#aed581","#dce775","#fff176","#ffd54f","#ffb74d","#ff8a65","#a1887f","#e0e0e0","#90a4ae"],["#ef5350","#ec407a","#ab47bc","#5c6bc0","#42a5f5","#26c6da","#26a69a","#66bb6a","#9ccc65","#d4e157","#ffee58","#ffca28","#ffa726","#ff7043","#8d6e63","#bdbdbd","#78909c"],["#f44336","#e91e63","#9c27b0","#3f51b5","#2196f3","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#9e9e9e","#607d8b"],["#e53935","#d81b60","#8e24aa","#3949ab","#1e88e5","#00acc1","#00897b","#43a047","#7cb342","#c0ca33","#fdd835","#ffb300","#fb8c00","#f4511e","#6d4c41","#757575","#546e7a"],["#d32f2f","#c2185b","#7b1fa2","#303f9f","#1976d2","#0097a7","#00796b","#388e3c","#689f38","#afb42b","#fbc02d","#ffa000","#f57c00","#e64a19","#5d4037","#616161","#455a64"],["#c62828","#ad1457","#6a1b9a","#283593","#1565c0","#00838f","#00695c","#2e7d32","#558b2f","#9e9d24","#f9a825","#ff8f00","#ef6c00","#d84315","#4e342e","#424242","#37474f"],["#b71c1c","#880e4f","#4a148c","#1a237e","#0d47a1","#006064","#004d40","#1b5e20","#33691e","#827717","#f57f17","#ff6f00","#e65100","#bf360c","#3e2723","#212121","#263238"]],fire:[["0b1a6d","840f38","b60718","de030b","ff0c0c","fd491c","fc7521","faa331","fbb535","ffc73a"],["071147","5f0b28","930513","be0309","ef0000","fa3403","fb670b","f9991b","faad1e","ffc123"],["03071e","370617","6a040f","9d0208","d00000","dc2f02","e85d04","f48c06","faa307","ffba08"],["020619","320615","61040d","8c0207","bc0000","c82a02","d05203","db7f06","e19405","efab00"],["020515","2d0513","58040c","7f0206","aa0000","b62602","b94903","c57205","ca8504","d89b00"]],baby:[["eddcd2","fff1e6","fde2e4","fad2e1","c5dedd","dbe7e4","f0efeb","d6e2e9","bcd4e6","99c1de"],["e1c4b3","ffd5b5","fab6ba","f5a8c4","aacecd","bfd5cf","dbd9d0","baceda","9dc0db","7eb1d5"],["daa990","ffb787","f88e95","f282a9","8fc4c3","a3c8be","cec9b3","9dbcce","82acd2","649dcb"],["d69070","ff9c5e","f66770","f05f8f","74bbb9","87bfae","c5b993","83aac3","699bca","4d89c2"],["c97d5d","f58443","eb4d57","e54a7b","66a9a7","78ae9c","b5a67e","7599b1","5c88b7","4978aa"]],chart:[["#C1D37F","#4C5454","#FFD275","#66586F","#D05D5B","#C96480","#95BF8F","#6EA240","#0F0F0E","#EB8258","#95A3B3","#995D81"]]},_=function(f){return E[f]?E[f]:E.material};return _.get=function(f){return E[f]?E[f]:E},_.set=function(f,o){E[f]=o},_}var me=le();function q(E,_){var f={};f.options={};var o={data:[],position:null,allowCreate:!1,allowChangePosition:!1,onclick:null,onload:null,onchange:null,oncreate:null,ondelete:null,onbeforecreate:null,onchangeposition:null,animation:!1,hideHeaders:!1,padding:null,palette:null,maxWidth:null};for(var F in o)_&&_.hasOwnProperty(F)?f.options[F]=_[F]:f.options[F]=o[F];E.classList.add("jtabs");var ne=null,re=null,R=null;let z=function(ge){f.options.animation&&setTimeout(function(){let Ee=f.headers.children[ge].getBoundingClientRect();f.options.palette==="modern"?(R.style.width=Ee.width-4+"px",R.style.left=f.headers.children[ge].offsetLeft+2+"px"):(R.style.width=Ee.width+"px",R.style.left=f.headers.children[ge].offsetLeft+"px"),f.options.position==="bottom"?R.style.top="0px":R.style.bottom="0px"},50)};var P=function(ge){typeof f.headers.scrollTo=="function"?f.headers.scrollTo({left:ge,behavior:"smooth"}):f.headers.scrollLeft=ge,ge<=1?ne.classList.add("disabled"):ne.classList.remove("disabled"),ge>=f.headers.scrollWidth-f.headers.offsetWidth?re.classList.add("disabled"):re.classList.remove("disabled"),f.headers.scrollWidth<=f.headers.offsetWidth?(ne.style.display="none",re.style.display="none"):(ne.style.display="",re.style.display="")};if(f.setBorder=z,f.open=function(ge){let Ee=Array.from(f.content.children);if(f.content.children[ge]){for(var Fe=null,De=0;De<f.headers.children.length;De++)f.headers.children[De].classList.contains("jtabs-selected")&&(Fe=De),f.headers.children[De].classList.remove("jtabs-selected"),f.headers.children[De].removeAttribute("aria-selected"),f.content.children[De]&&f.content.children[De].classList.remove("jtabs-selected");if(f.headers.children[ge].classList.add("jtabs-selected"),f.headers.children[ge].setAttribute("aria-selected","true"),f.content.children[ge]&&f.content.children[ge].classList.add("jtabs-selected"),Fe!=ge&&typeof f.options.onchange=="function"&&f.content.children[ge]&&f.options.onchange(E,f,ge,f.headers.children[ge],f.content.children[ge]),f.options.hideHeaders==!0&&f.headers.children.length<3&&f.options.allowCreate==!1)f.headers.parentNode.style.display="none";else{f.headers.parentNode.style.display="";var Ve=f.headers.children[ge].offsetLeft,$e=Ve+f.headers.children[ge].offsetWidth,We=f.headers.scrollLeft,we=We+f.headers.offsetWidth;We<=Ve&&we>=$e||P(Ve-1),z(ge)}}},f.selectIndex=function(ge){var Ee=Array.prototype.indexOf.call(f.headers.children,ge);return Ee>=0&&f.open(Ee),Ee},f.rename=function(ge,Ee){Ee||(Ee=prompt("New title",f.headers.children[ge].innerText)),f.headers.children[ge].innerText=Ee,z(f.getActive())},f.create=function(ge,Ee){if(typeof f.options.onbeforecreate=="function"){var Fe=f.options.onbeforecreate(E,ge);if(Fe===!1)return!1;ge=Fe}var De=f.appendElement(ge);return typeof f.options.oncreate=="function"&&f.options.oncreate(E,De),z(f.getActive()),De},f.remove=function(ge){return f.deleteElement(ge)},f.nextNumber=function(){for(var ge=0,Ee=0;Ee<f.headers.children.length;Ee++){var Fe=f.headers.children[Ee].innerText.match(/[0-9].*/);Fe>ge&&(ge=parseInt(Fe))}return ge?ge++:ge=1,ge},f.deleteElement=function(ge){let Ee=f.getActive();if(f.headers.children[ge])f.headers.removeChild(f.headers.children[ge]),f.content.removeChild(f.content.children[ge]);else return!1;if(Ee===ge)f.open(0);else{let Fe=f.getActive()||0;z(Fe)}typeof f.options.ondelete=="function"&&f.options.ondelete(E,ge)},f.appendElement=function(Ve,Ee,Fe,De){if(!Ve)var Ve=prompt("Title?","");if(Ve){let we=C.guid(),he=C.guid();var $e=document.createElement("div");$e.setAttribute("id",he),$e.setAttribute("role","tabpanel"),$e.setAttribute("aria-labelledby",we);var We=document.createElement("div");if(We.setAttribute("id",we),We.setAttribute("role","tab"),We.setAttribute("aria-controls",he),We.textContent=Ve,We.content=$e,typeof De>"u")f.content.appendChild($e),f.headers.insertBefore(We,f.headers.lastChild);else{let Me=f.content.children[De];Me?f.content.insertBefore($e,Me):f.content.appendChild($e),Me=f.headers.children[De]||f.headers.lastChild,f.headers.insertBefore(We,Me)}return f.options.allowChangePosition&&We.setAttribute("draggable","true"),Fe!==!1&&f.selectIndex(We),typeof Ee=="function"&&Ee($e,We),$e}},f.getActive=function(){for(var ge=0;ge<f.headers.children.length;ge++)if(f.headers.children[ge].classList.contains("jtabs-selected"))return ge;return!1},f.updateContent=function(ge,Ee){if(typeof Ee!="string")var Fe=Ee;else{var Fe=document.createElement("div");Fe.innerHTML=Ee}f.content.children[ge].classList.contains("jtabs-selected")&&Ee.classList.add("jtabs-selected"),f.content.replaceChild(Ee,f.content.children[ge]),z()},f.updatePosition=function(ge,Ee,Fe,De){if(ge>Ee?f.content.insertBefore(f.content.children[ge],f.content.children[Ee]):f.content.insertBefore(f.content.children[ge],f.content.children[Ee].nextSibling),De!==!1)f.open(Ee);else{let Ve=f.getActive();Ee<Ve&&f.setBorder(Ve)}!Fe&&typeof f.options.onchangeposition=="function"&&f.options.onchangeposition(f.headers,ge,Ee)},f.move=function(ge,Ee,Fe,De){ge>Ee?f.headers.insertBefore(f.headers.children[ge],f.headers.children[Ee]):f.headers.insertBefore(f.headers.children[ge],f.headers.children[Ee].nextSibling),f.updatePosition(ge,Ee,Fe,De)},f.setBorder=z,f.init=function(){E.textContent="",f.headers=document.createElement("div"),f.content=document.createElement("div"),f.headers.classList.add("jtabs-headers"),f.headers.setAttribute("role","tablist"),f.content.classList.add("jtabs-content"),f.content.setAttribute("role","region"),f.content.setAttribute("aria-label","Tab Panels"),f.options.palette?E.classList.add("jtabs-modern"):E.classList.remove("jtabs-modern"),f.options.padding&&(f.content.style.padding=parseInt(f.options.padding)+"px");var ge=document.createElement("div");ge.className="jtabs-headers-container",ge.appendChild(f.headers),f.options.maxWidth&&(ge.style.maxWidth=parseInt(f.options.maxWidth)+"px");var Ee=document.createElement("div");if(Ee.className="jtabs-controls",Ee.setAttribute("draggable","false"),ge.appendChild(Ee),f.options.position=="bottom"?(E.appendChild(f.content),E.appendChild(ge)):(E.appendChild(ge),E.appendChild(f.content)),f.options.allowCreate==!0){var Fe=document.createElement("div");Fe.className="jtabs-add",Fe.onclick=function(){f.create()},Ee.appendChild(Fe)}ne=document.createElement("div"),ne.className="jtabs-prev",ne.onclick=function(){P(f.headers.scrollLeft-f.headers.offsetWidth)},Ee.appendChild(ne),re=document.createElement("div"),re.className="jtabs-next",re.onclick=function(){P(f.headers.scrollLeft+f.headers.offsetWidth)},Ee.appendChild(re);for(var De=0;De<f.options.data.length;De++){if(f.options.data[De].titleElement)var Ve=f.options.data[De].titleElement;else var Ve=document.createElement("div");if(f.options.data[De].icon){var $e=document.createElement("div"),We=document.createElement("i");We.classList.add("material-icons"),We.textContent=f.options.data[De].icon,$e.appendChild(We),Ve.appendChild($e)}if(f.options.data[De].title){var we=document.createTextNode(f.options.data[De].title);Ve.appendChild(we)}if(f.options.data[De].width&&(Ve.style.width=f.options.data[De].width),f.options.data[De].contentElement)var he=f.options.data[De].contentElement;else{var he=document.createElement("div");he.innerHTML=f.options.data[De].content}f.headers.appendChild(Ve),f.content.appendChild(he)}R=document.createElement("div"),R.className="jtabs-border",f.headers.appendChild(R),f.options.animation&&E.classList.add("jtabs-animation"),f.headers.addEventListener("click",function(Me){if(Me.target.parentNode.classList.contains("jtabs-headers"))var Y=Me.target;else if(Me.target.tagName=="I")var Y=Me.target.parentNode.parentNode;else var Y=Me.target.parentNode;var Q=f.selectIndex(Y);typeof f.options.onclick=="function"&&f.options.onclick(E,f,Q,f.headers.children[Q],f.content.children[Q])}),f.headers.addEventListener("contextmenu",function(Me){f.selectIndex(Me.target)}),f.headers.children.length&&f.open(0),P(0),f.options.allowChangePosition==!0&&g(f.headers,{direction:1,ondrop:function(Me,Y,Q){f.updatePosition(Y,Q)}}),typeof f.options.onload=="function"&&f.options.onload(E,f)},E.children[0]&&E.children[0].children.length)for(var X=0;X<E.children[0].children.length;X++){var de=f.options.data&&f.options.data[X]?f.options.data[X]:{};E.children[1]&&E.children[1].children[X]?(de.titleElement=E.children[0].children[X],de.contentElement=E.children[1].children[X]):de.contentElement=E.children[0].children[X],f.options.data[X]=de}var ye=!1;if(f.options.data)for(var X=0;X<f.options.data.length;X++)f.options.data[X].url&&(m({url:f.options.data[X].url,type:"GET",dataType:"text/html",index:X,success:function(Ee){f.options.data[this.index].content=Ee},complete:function(){f.init()}}),ye=!0);return ye||f.init(),E.tabs=f,f}function oe(E,_){if(E.color)return E.color.setOptions(_,!0);var f={type:"color"};f.options={};var o=null,F=null,ne=null,re=null,R=null,z=null,P=null;f.setOptions=function(B,J){var ue={placeholder:"",value:null,onopen:null,onclose:null,onchange:null,closeOnChange:!0,palette:null,position:null,doneLabel:"Done",resetLabel:"Reset",fullscreen:!1,opened:!1};B||(B={}),B&&!B.palette&&(B.palette=me());for(var pe in ue)B&&B.hasOwnProperty(pe)?f.options[pe]=B[pe]:(typeof f.options[pe]>"u"||J===!0)&&(f.options[pe]=ue[pe]);return re&&(re.innerHTML=f.options.resetLabel),R&&(R.innerHTML=f.options.doneLabel),f.options.palette&&P&&P.updateContent(0,Fe()),typeof f.options.value=="string"&&(E.value=f.options.value,E.tagName==="INPUT"&&(E.style.color=E.value,E.style.backgroundColor=E.value)),f.options.placeholder?E.setAttribute("placeholder",f.options.placeholder):E.getAttribute("placeholder")&&E.removeAttribute("placeholder"),f},f.select=function(B){var J=o.querySelector(".jcolor-selected");J&&J.classList.remove("jcolor-selected"),f.values[B]&&f.values[B].classList.add("jcolor-selected"),f.options.value=B},f.open=function(){if(!o.classList.contains("jcolor-focus")){v(f,!0),o.classList.add("jcolor-focus"),f.options.value&&f.select(f.options.value),ne.style.marginTop="",ne.style.marginLeft="";var B=ne.getBoundingClientRect(),J=C.getWindowWidth(),ue=C.getWindowHeight();if(J<800||f.options.fullscreen==!0?(ne.classList.add("jcolor-fullscreen"),L.slideBottom(ne,1),F.style.display="block"):(ne.classList.contains("jcolor-fullscreen")&&(ne.classList.remove("jcolor-fullscreen"),F.style.display=""),f.options.position?ne.style.position="fixed":ne.style.position="",B.left+B.width>J&&(ne.style.marginLeft=-1*(B.left+B.width-(J-20))+"px"),B.top+B.height>ue&&(ne.style.marginTop=-1*(B.top+B.height-(ue-20))+"px")),typeof f.options.onopen=="function"&&f.options.onopen(E,f),P.setBorder(P.getActive()),f.options.value){var pe=Ee(f.options.value);Me.forEach(function(ee,ve){ee.value=pe[ve],ee.dispatchEvent(new Event("input"))})}}},f.close=function(B){return o.classList.contains("jcolor-focus")&&(o.classList.remove("jcolor-focus"),F.style.display="",!B&&typeof f.options.onclose=="function"&&f.options.onclose(E,f),v(f,!1)),f.options.value},f.setValue=function(B){B||(B=""),B!=f.options.value&&(f.options.value=B,he=B,f.select(B),typeof f.options.onchange=="function"&&f.options.onchange(E,B,f),E.value!=f.options.value&&(E.value=f.options.value,E.tagName==="INPUT"&&(E.style.color=E.value,E.style.backgroundColor=E.value),typeof E.oninput=="function"&&E.oninput({type:"input",target:E,value:E.value})),f.options.closeOnChange==!0&&f.close())},f.getValue=function(){return f.options.value};var X=!1,de=function(B){var J=B.toString(16);return J.length===1?"0"+J:J},ye=function(B,J,ue){return"#"+de(B)+de(J)+de(ue)},ge=function(B){return parseInt("0x"+B)},Ee=function(B){return[ge(B.substr(1,2)),ge(B.substr(3,2)),ge(B.substr(5,2))]},Fe=function(){var B=document.createElement("div");B.className="jcolor-grid",f.values=[];var J=document.createElement("table");J.setAttribute("cellpadding","7"),J.setAttribute("cellspacing","0");for(var ue=0;ue<f.options.palette.length;ue++){for(var pe=document.createElement("tr"),ee=0;ee<f.options.palette[ue].length;ee++){var ve=document.createElement("td"),Se=f.options.palette[ue][ee];Se.length<7&&Se.substr(0,1)!=="#"&&(Se="#"+Se),ve.style.backgroundColor=Se,ve.setAttribute("data-value",Se),ve.innerHTML="",pe.appendChild(ve),f.options.value==Se&&ve.classList.add("jcolor-selected"),f.values[Se]=ve}J.appendChild(pe)}return B.appendChild(J),B},De=document.createElement("canvas");De.width=200,De.height=160;var Ve=De.getContext("2d"),$e=function(){var B=z.firstChild.getBoundingClientRect();De.width=B.width-14,We()},We=function(){var B=Ve.createLinearGradient(0,0,De.width,0);B.addColorStop(0,"rgb(255,0,0)"),B.addColorStop(.15,"rgb(255,0,255)"),B.addColorStop(.33,"rgb(0,0,255)"),B.addColorStop(.49,"rgb(0,255,255)"),B.addColorStop(.67,"rgb(0,255,0)"),B.addColorStop(.84,"rgb(255,255,0)"),B.addColorStop(1,"rgb(255,0,0)"),Ve.fillStyle=B,Ve.fillRect(0,0,De.width,De.height),B=Ve.createLinearGradient(0,0,0,De.height),B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.5,"rgba(255,255,255,0)"),B.addColorStop(.5,"rgba(0,0,0,0)"),B.addColorStop(1,"rgba(0,0,0,1)"),Ve.fillStyle=B,Ve.fillRect(0,0,De.width,De.height)},we=function(){var B=document.createElement("div");B.className="jcolor-hsl";var J=document.createElement("div");J.className="jcolor-point";var ue=document.createElement("div");ue.appendChild(De),ue.appendChild(J),B.appendChild(ue);var pe=function(ee,ve,Se){if(ee===1){var te=B.getBoundingClientRect(),fe=ve-te.left,Le=Se-te.top;fe<0&&(fe=0),Le<0&&(Le=0),fe>te.width&&(fe=te.width),Le>te.height&&(Le=te.height),J.style.left=fe+"px",J.style.top=Le+"px";var Oe=Ve.getImageData(fe,Le,1,1).data;he=ye(Oe[0],Oe[1],Oe[2])}};return B.addEventListener("mousedown",function(ee){pe(ee.buttons,ee.clientX,ee.clientY)}),B.addEventListener("mousemove",function(ee){pe(ee.buttons,ee.clientX,ee.clientY)}),B.addEventListener("touchmove",function(ee){pe(1,ee.changedTouches[0].clientX,ee.changedTouches[0].clientY)}),B},he="",Me=[],Y=function(){if(he!=="")for(var B=0;B<Me.length;B++){var J=Ee(he);J[B]=0;var ue="linear-gradient(90deg, rgb(";ue+=J.join(", "),ue+="), rgb(",J[B]=255,ue+=J.join(", "),ue+="))",Me[B].style.backgroundImage=ue}},Q=function(){var B=document.createElement("div");B.className="jcolor-sliders";var J=document.createElement("div"),ue=function(Se){var te=document.createElement("div");te.className="jcolor-sliders-input-container";var fe=document.createElement("label");fe.innerText=Se;var Le=document.createElement("div");Le.className="jcolor-sliders-input-subcontainer";var Oe=document.createElement("input");Oe.type="range",Oe.min=0,Oe.max=255,Oe.value=0,Oe.setAttribute("aria-label","Color value"),Oe.setAttribute("aria-valuemin","0"),Oe.setAttribute("aria-valuemax","255"),Oe.setAttribute("aria-valuenow","0"),te.appendChild(fe),Le.appendChild(Oe);var Ke=document.createElement("div");return Ke.innerText=Oe.value,Oe.addEventListener("input",function(){Ke.innerText=Oe.value}),Le.appendChild(Ke),te.appendChild(Le),J.appendChild(te),Oe};Me=[ue("Red"),ue("Green"),ue("Blue")],B.appendChild(J);var pe=document.createElement("div");pe.className="jcolor-sliders-final-color";var ee=document.createElement("div");ee.style.visibility="hidden",ee.innerText="a",pe.appendChild(ee);var ve=function(){var Se=ye(parseInt(Me[0].value),parseInt(Me[1].value),parseInt(Me[2].value));ee.innerText=Se,ee.style.color=Se,ee.style.removeProperty("visibility"),he=Se};return Me.forEach(function(Se){Se.addEventListener("input",function(){ve(),Y()})}),B.appendChild(pe),B},k=function(){f.setOptions(_),E.tagName=="INPUT"&&(E.classList.add("jcolor-input"),E.readOnly=!0),o=document.createElement("div"),o.className="jcolor",F=document.createElement("div"),F.className="jcolor-backdrop",o.appendChild(F),ne=document.createElement("div"),ne.className="jcolor-content";var B=document.createElement("div");B.className="jcolor-controls",ne.appendChild(B),re=document.createElement("div"),re.className="jcolor-reset",re.innerHTML=f.options.resetLabel,B.appendChild(re),R=document.createElement("div"),R.className="jcolor-close",R.innerHTML=f.options.doneLabel,B.appendChild(R),z=document.createElement("div"),ne.appendChild(z),P=q(z,{animation:!0,data:[{title:"Grid",contentElement:Fe()},{title:"Spectrum",contentElement:we()},{title:"Sliders",contentElement:Q()}],onchange:function(J,ue,pe){if(pe===1)$e();else{var ee=he!==""?he:f.getValue();if(pe===2&&ee){var ve=Ee(ee);Me.forEach(function(Se,te){Se.value=ve[te],Se.dispatchEvent(new Event("input"))})}}},palette:"modern"}),o.appendChild(ne),E.tagName=="INPUT"?E.parentNode.insertBefore(o,E.nextSibling):E.appendChild(o),o.addEventListener("click",function(J){if(J.target.tagName=="TD"){var ue=J.target.getAttribute("data-value");ue&&f.setValue(ue)}else J.target.classList.contains("jcolor-reset")?(f.setValue(""),f.close()):J.target.classList.contains("jcolor-close")?(P.getActive()>0&&f.setValue(he),f.close()):J.target.classList.contains("jcolor-backdrop")?f.close():f.open()}),E.addEventListener("mouseup",function(J){f.open()}),window.addEventListener("resize",function(){o.classList.contains("jcolor-focus")&&P.getActive()==1&&$e()}),f.options.opened==!0&&f.open(),E.change=f.setValue,E.val=function(J){if(J===void 0)return f.getValue();f.setValue(J)},E.color=f,o.color=f};return f.toHex=function(B){var J=function(ue){return("0"+parseInt(ue).toString(16)).slice(-2)};if(B)return/^#[0-9A-F]{6}$/i.test(B)?B:(B=B.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/),B&&B.length?"#"+J(B[1])+J(B[2])+J(B[3]):"")},k(),f}function be(){var E=function(_,f){var o={type:"contextmenu"};o.options={};var F={items:null,onclick:null};for(var ne in F)f&&f.hasOwnProperty(ne)?o.options[ne]=f[ne]:o.options[ne]=F[ne];_.classList.add("jcontextmenu"),o.open=function(z,P){if(P&&(o.options.items=P,o.create(P)),E.current&&E.current.close(),v(o,!0),_.classList.add("jcontextmenu-focus"),E.current=o,o.options.items&&o.options.items.length>0||_.children.length){if(z.target)if(z.changedTouches&&z.changedTouches[0])X=z.changedTouches[0].clientX,de=z.changedTouches[0].clientY;else var X=z.clientX,de=z.clientY;else var X=z.x,de=z.y;var ye=_.getBoundingClientRect();if(window.innerHeight<de+ye.height){var ge=de-ye.height;ge<0&&(ge=0),_.style.top=ge+"px"}else _.style.top=de+"px";window.innerWidth<X+ye.width?X-ye.width>0?_.style.left=X-ye.width+"px":_.style.left="10px":_.style.left=X+"px"}},o.isOpened=function(){return!!_.classList.contains("jcontextmenu-focus")},o.close=function(){_.classList.contains("jcontextmenu-focus")&&_.classList.remove("jcontextmenu-focus"),v(o,!1)},o.create=function(z){_.innerHTML="";var P=re();_.appendChild(P);for(var X=0;X<z.length;X++){var de=R(z[X]);_.appendChild(de)}};function re(){var z=document.createElement("div");z.classList.add("header"),z.addEventListener("click",function(de){de.preventDefault(),de.stopPropagation()});var P=document.createElement("a");P.classList.add("title"),P.innerHTML=l.translate("Menu"),z.appendChild(P);var X=document.createElement("a");return X.classList.add("close"),X.innerHTML=l.translate("close"),X.addEventListener("click",function(de){o.close()}),z.appendChild(X),z}function R(z){if(z.type&&(z.type=="line"||z.type=="divisor"))var P=document.createElement("hr");else{var P=document.createElement("div"),X=document.createElement("a");if(X.innerHTML=z.title,z.tooltip&&P.setAttribute("title",z.tooltip),z.icon&&P.setAttribute("data-icon",z.icon),z.id&&(P.id=z.id),z.disabled)P.className="jcontextmenu-disabled";else if(z.onclick){let $e=z.onclick;P.addEventListener("mousedown",function(We){We.preventDefault()}),P.addEventListener("mouseup",function(We){$e(this,We)})}if(P.appendChild(X),z.submenu){var de=document.createElement("span");de.innerHTML="&#9658;",P.appendChild(de),P.classList.add("jcontexthassubmenu");var ye=document.createElement("div");ye.classList.add("jcontextmenu"),ye.setAttribute("tabindex","900");for(var ge=z.submenu,Ee=0;Ee<ge.length;Ee++){var Fe=R(ge[Ee]);ye.appendChild(Fe)}P.appendChild(ye),P.addEventListener("mouseenter",function(){ye.style.left="",ye.style.right="",ye.style.minWidth=P.offsetWidth+"px",ye.style.display="block",ye.style.opacity="0",ye.style.pointerEvents="none";var $e=P.getBoundingClientRect(),We=ye.getBoundingClientRect(),we=window.innerWidth||document.documentElement.clientWidth,he=$e.right+We.width,Me=$e.left-We.width;he>we&&Me>=0?(ye.style.left="auto",ye.style.right="99%"):he>we&&Me<0?(ye.style.left="32px",ye.style.right="auto",ye.style.top="100%"):(ye.style.left="99%",ye.style.right="auto"),ye.style.opacity="",ye.style.pointerEvents="",ye.style.display=""}),P.addEventListener("mouseleave",function(){ye.style.left="",ye.style.right="",ye.style.minWidth=""})}else if(z.shortcut){var De=document.createElement("span");De.innerHTML=z.shortcut,P.appendChild(De)}}return P}return typeof o.options.onclick=="function"&&_.addEventListener("click",function(z){o.options.onclick(o,z)}),o.options.items&&o.create(o.options.items),window.addEventListener("mousewheel",function(){o.close()}),_.contextmenu=o,o};return E}var se=be();function ie(){var E=(function(_,f){if(_.dropdown)return _.dropdown.setOptions(f,!0);var o={type:"dropdown"};o.options={};var F=function(Y,Q){Y&&Y.length&&(o.options.sortResults!==!1&&(typeof o.options.sortResults=="function"?Y.sort(o.options.sortResults):Y.sort(ne)),o.setData(Y)),typeof o.options.onload=="function"&&o.options.onload(_,o,Y,Q),Q&&R(Q),Q==null&&(o.options.value=""),_.value=o.options.value,o.options.opened==!0&&o.open()},ne=function(Y,Q){var k,B;return typeof Y=="string"?k=Y:Y.text?k=Y.text:Y.name&&(k=Y.name),typeof Q=="string"?B=Q:Q.text?B=Q.text:Q.name&&(B=Q.name),typeof k=="string"||typeof B=="string"?(typeof k!="string"&&(k=""+k),typeof B!="string"&&(B=""+B),k.localeCompare(B)):k-B},re=function(){o.value={};for(var Y=0;Y<o.items.length;Y++)o.items[Y].selected==!0&&(o.items[Y].element&&o.items[Y].element.classList.remove("jdropdown-selected"),o.items[Y].selected=null);o.options.value="",_.value=""},R=function(Y){if(re(),Y!==null)if(!Y)typeof o.value[""]<"u"&&(o.value[""]="");else{Array.isArray(Y)||(Y=(""+Y).split(";"));for(var Q=0;Q<Y.length;Q++)o.value[Y[Q]]=""}for(var Q=0;Q<o.items.length;Q++)typeof o.value[z(Q)]<"u"&&(o.items[Q].element&&o.items[Q].element.classList.add("jdropdown-selected"),o.items[Q].selected=!0,o.value[z(Q)]=P(Q));o.options.value=Object.keys(o.value).join(";"),o.header.value=o.getText()},z=function(Y,Q){if(o.options.format)var k="id";else var k="value";return o.items[Y]?Q!==void 0?o.items[Y].data[k]=Q:o.items[Y].data[k]:""},P=function(Y,Q){if(o.options.format)var k="name";else var k="text";return o.items[Y]?Q!==void 0?o.items[Y].data[k]=Q:o.items[Y].data[k]:""},X=function(){return Object.keys(o.value)},de=function(){for(var Y=[],Q=Object.keys(o.value),k=0;k<Q.length;k++)Y.push(o.value[Q[k]]);return Y};o.setOptions=function(Y,Q){Y||(Y={});var k={url:null,data:[],format:0,multiple:!1,autocomplete:!1,remoteSearch:!1,lazyLoading:!1,type:null,width:null,maxWidth:null,opened:!1,value:null,placeholder:"",newOptions:!1,position:!1,onchange:null,onload:null,onopen:null,onclose:null,onfocus:null,onblur:null,oninsert:null,onbeforeinsert:null,onsearch:null,onbeforesearch:null,sortResults:!1,autofocus:!1,prompt:null,allowEmpty:!0};for(var B in k)Y&&Y.hasOwnProperty(B)?o.options[B]=Y[B]:(typeof o.options[B]>"u"||Q===!0)&&(o.options[B]=k[B]);return(o.options.remoteSearch==!0||o.options.type==="searchbar")&&(o.options.autocomplete=!0),o.options.newOptions==!0?o.header.classList.add("jdropdown-add"):o.header.classList.remove("jdropdown-add"),o.options.autocomplete==!0?o.header.removeAttribute("readonly"):o.header.setAttribute("readonly","readonly"),o.options.placeholder?o.header.setAttribute("placeholder",o.options.placeholder):o.header.removeAttribute("placeholder"),_.classList.remove("jdropdown-searchbar"),_.classList.remove("jdropdown-picker"),_.classList.remove("jdropdown-list"),o.options.type=="searchbar"?_.classList.add("jdropdown-searchbar"):o.options.type=="list"?_.classList.add("jdropdown-list"):o.options.type=="picker"?_.classList.add("jdropdown-picker"):C.getWindowWidth()<800?o.options.autocomplete?(_.classList.add("jdropdown-searchbar"),o.options.type="searchbar"):(_.classList.add("jdropdown-picker"),o.options.type="picker"):(o.options.width?(_.style.width=o.options.width,_.style.minWidth=o.options.width):(_.style.removeProperty("width"),_.style.removeProperty("min-width")),_.classList.add("jdropdown-default"),o.options.type="default"),o.options.type=="searchbar"?ye.appendChild(Fe):ge.insertBefore(Fe,ge.firstChild),o.options.url&&!Y.data?m({url:o.options.url,method:"GET",dataType:"json",success:function(J){J&&F(J,o.options.value)}}):F(o.options.data,o.options.value),o};var ye=null,ge=null,Ee=null,Fe=null,De=null,Ve=null,$e=null,We=function(){if(f||(f={}),_.tagName=="SELECT"){var Y=E.extractFromDom(_,f);_=Y.el,f=Y.options}!f.placeholder&&_.getAttribute("placeholder")&&(f.placeholder=_.getAttribute("placeholder")),o.value={},o.items=[],o.groups=[],o.search="",o.results=null,_.classList.add("jdropdown"),ye=document.createElement("div"),ye.className="jdropdown-container-header",o.header=document.createElement("input"),o.header.className="jdropdown-header jss_object",o.header.type="text",o.header.setAttribute("autocomplete","off"),o.header.onfocus=function(){typeof o.options.onfocus=="function"&&o.options.onfocus(_)},o.header.onblur=function(){typeof o.options.onblur=="function"&&o.options.onblur(_)},o.header.onkeyup=function(Q){o.options.autocomplete==!0&&!$e?(o.search!=o.header.value.trim()&&($e=setTimeout(function(){o.find(o.header.value.trim()),$e=null},400)),_.classList.contains("jdropdown-focus")||o.open()):o.options.autocomplete||o.next(Q.key)},E.hasEvents||(E.hasEvents=!0,document.addEventListener("keydown",E.keydown)),ge=document.createElement("div"),ge.className="jdropdown-container",Ee=document.createElement("div"),Ee.className="jdropdown-content",Fe=document.createElement("div"),Fe.className="jdropdown-close",Fe.textContent="Done",De=document.createElement("div"),De.className="jdropdown-reset",De.textContent="x",De.onclick=function(){o.reset(),o.close()},Ve=document.createElement("div"),Ve.className="jdropdown-backdrop",ye.appendChild(o.header),ge.appendChild(Ee),_.appendChild(ye),_.appendChild(ge),_.appendChild(Ve),o.setOptions(f),"ontouchsend"in document.documentElement?_.addEventListener("touchsend",E.mouseup):_.addEventListener("mouseup",E.mouseup),o.options.lazyLoading==!0&&d(Ee,{loadUp:o.loadUp,loadDown:o.loadDown}),Ee.onwheel=function(Q){Q.stopPropagation()},_.change=o.setValue,_.val=function(Q){if(Q===void 0)return o.getValue(!!o.options.multiple);o.setValue(Q)},_.dropdown=o};o.getUrl=function(){return o.options.url},o.setUrl=function(Y,Q){o.options.url=Y,m({url:o.options.url,method:"GET",dataType:"json",success:function(k){o.setData(k),typeof Q=="function"&&Q(o)}})},o.setId=function(Y,Q){if(o.options.format)var k="id";else var k="value";typeof Y=="object"?Y[k]=Q:o.items[Y].data[k]=Q};let we=function(Y,Q){if(!Y){let J=o.options.autocomplete==!0?o.header.value:"";if(Y=prompt(l.translate("Add A New Option"),J),!Y)return!1}if(Q||(Q=C.guid()),o.options.format)var k={id:Q,name:Y};else var k={value:Q,text:Y};if(typeof o.options.onbeforeinsert=="function"){let J=o.options.onbeforeinsert(o,k);if(J===!1)return!1;J&&(k=J)}o.options.data.push(k);var B=o.createItem(k);return Ee.appendChild(B.element),typeof o.options.oninsert=="function"&&o.options.oninsert(o,k,B),Ee.style.display=="none"&&(Ee.style.display=""),o.results&&o.results.push(B),k};o.add=function(Y,Q){return typeof o.options.prompt=="function"?o.options.prompt.call(o,we):we(Y,Q)},o.createItem=function(Y,Q,k){o.options.format?(!Y.id&&Y.value!==void 0&&(Y.id=Y.value),!Y.name&&Y.text!==void 0&&(Y.name=Y.text)):(!Y.value&&Y.id!==void 0&&(Y.value=Y.id),!Y.text&&Y.name!==void 0&&(Y.text=Y.name));var B={};if(B.element=document.createElement("div"),B.element.className="jdropdown-item",B.element.indexValue=o.items.length,B.data=Y,Q&&(B.group=Q),Y.id&&B.element.setAttribute("id",Y.id),Y.disabled==!0&&B.element.setAttribute("data-disabled",!0),Y.tooltip&&B.element.setAttribute("title",Y.tooltip),Y.image){var J=document.createElement("img");J.className="jdropdown-image",J.src=Y.image,Y.title||J.classList.add("jdropdown-image-small"),B.element.appendChild(J)}else if(Y.icon){var ue=document.createElement("span");ue.className="jdropdown-icon material-icons",ue.innerText=Y.icon,Y.title||ue.classList.add("jdropdown-icon-small"),Y.color&&(ue.style.color=Y.color),B.element.appendChild(ue)}else if(Y.color){var pe=document.createElement("div");pe.className="jdropdown-color",pe.style.backgroundColor=Y.color,B.element.appendChild(pe)}if(o.options.format)var ee=Y.name;else var ee=Y.text;var ve=document.createElement("div");if(ve.className="jdropdown-description",ve.textContent=ee||"&nbsp;",Y.title){var Se=document.createElement("div");Se.className="jdropdown-title",Se.innerText=Y.title,ve.appendChild(Se)}if(o.options.format)var te=Y.id;else var te=Y.value;return o.value[te]&&(B.element.classList.add("jdropdown-selected"),B.selected=!0),o.items.push(B),B.element.appendChild(ve),B},o.appendData=function(Y){if(Y.length){for(var Q=[],k=[],B=0;B<Y.length;B++)Y[B].group?(k[Y[B].group]||(k[Y[B].group]=[]),k[Y[B].group].push(B)):Q.push(B);var J=0,ue=Object.keys(k);if(ue.length>0)for(var B=0;B<ue.length;B++){var pe=document.createElement("div");pe.className="jdropdown-group";var ee=document.createElement("div");ee.className="jdropdown-group-name",ee.textContent=ue[B];var ve=document.createElement("i");ve.className="jdropdown-group-arrow jdropdown-group-arrow-down",ee.appendChild(ve);var Se=document.createElement("div");Se.className="jdropdown-group-items";for(var te=0;te<k[ue[B]].length;te++){var fe=o.createItem(Y[k[ue[B]][te]],pe,ue[B]);(o.options.lazyLoading==!1||J<200)&&(Se.appendChild(fe.element),J++)}pe.appendChild(ee),pe.appendChild(Se),o.groups.push(pe),Se.children.length>0&&Ee.appendChild(pe)}if(Q.length)for(var B=0;B<Q.length;B++){var fe=o.createItem(Y[Q[B]]);(o.options.lazyLoading==!1||J<200)&&(Ee.appendChild(fe.element),J++)}}},o.setData=function(Y){if(re(),Ee.textContent="",o.header.value="",o.items=[],Y&&Y.length){for(var Q=0;Q<Y.length;Q++)typeof Y[Q]!="object"&&(o.options.format?Y[Q]={id:Y[Q],name:Y[Q]}:Y[Q]={value:Y[Q],text:Y[Q]});o.appendData(Y),o.options.data=Y}else o.options.data=[];o.close()},o.getData=function(){return o.options.data},o.getPosition=function(Y){for(var Q=0;Q<o.items.length;Q++)if(z(Q)==Y)return Q;return!1},o.getText=function(Y){var Q=de();return Y?Q:Q.join("; ")},o.getValue=function(Y){var Q=X();return Y?Q:Q.join(";")};var he=function(Y){_.value!=o.options.value&&(_.value=o.options.value,typeof _.oninput=="function"&&_.oninput({type:"input",target:_,value:_.value})),typeof o.options.onchange=="function"&&o.options.onchange(_,o,Y,o.options.value)};o.setValue=function(Y){var Q=o.getValue();Array.isArray(Y)&&(Y=Y.join(";")),Q!==Y&&(R(Y),he(Q))},o.resetSelected=function(){o.setValue(null)},o.selectIndex=function(k,Q){var k=parseInt(k);if(o.items&&o.items[k]&&(Q===!0||o.items[k].data.disabled!==!0))if(o.setCursor(k,!1),!o.options.multiple)o.items[k].selected?o.options.allowEmpty!==!1&&o.setValue(null):o.setValue(z(k)),o.close();else{var B=o.options.value;o.items[k].selected?(o.items[k].element.classList.remove("jdropdown-selected"),o.items[k].selected=!1,delete o.value[z(k)]):(o.items[k].element.classList.add("jdropdown-selected"),o.items[k].selected=!0,o.value[z(k)]=P(k)),o.options.value=Object.keys(o.value).join(";"),o.options.autocomplete==!1&&(o.header.value=de().join("; ")),he(B)}},o.selectItem=function(Y){o.selectIndex(Y.indexValue)};var Me=function(Y,Q){for(var k=0;k<Q.length;k++)if(o.options.format){if(Q[k].id==Y)return!0}else if(Q[k].value==Y)return!0;return!1};return o.find=function(Y){if(o.search==Y.trim())return!1;if(o.search=Y,o.setCursor(),o.groups.length)for(var Q=0;Q<o.groups.length;Q++)o.groups[Q].lastChild.textContent="";if(Ee.textContent="",o.options.remoteSearch==!0){o.results=null;var k=o.options.url;let Se={url:k,method:"GET",data:{q:Y},dataType:"json",success:function(te){o.items=[];var fe=Object.keys(o.value);if(fe.length)for(var Le=0;Le<fe.length;Le++)Me(fe[Le],te)||(o.options.format?te.unshift({id:fe[Le],name:o.value[fe[Le]]}):te.unshift({value:fe[Le],text:o.value[fe[Le]]}));o.appendData(te),te.length?Ee.style.display="":Ee.style.display="none",typeof o.options.onsearch=="function"&&o.options.onsearch(o,te)}};if(typeof o.options.onbeforesearch=="function"){let te=o.options.onbeforesearch(o,Se);if(te===!1)return;typeof te=="object"&&(Se=te)}m(Se)}else{Y=new RegExp(Y,"gi");for(var B=[],Q=0;Q<o.items.length;Q++){var J=P(Q),ue=o.items[Q].data.title||"",pe=o.items[Q].data.group||"",ee=o.items[Q].data.synonym||"";ee&&(ee=ee.join(" ")),(Y==null||o.items[Q].selected==!0||J.toString().match(Y)||ue.match(Y)||pe.match(Y)||ee.match(Y))&&B.push(o.items[Q])}if(!B.length)Ee.style.display="none",o.results=null;else{Ee.style.display="",o.results=B;var ve=B.length||0;o.options.lazyLoading==!0&&ve>200&&(ve=200);for(var Q=0;Q<ve;Q++)o.results[Q].group?(o.results[Q].group.parentNode||Ee.appendChild(o.results[Q].group),o.results[Q].group.lastChild.appendChild(o.results[Q].element)):Ee.appendChild(o.results[Q].element)}}o.options.autofocus==!0&&o.first()},o.open=function(){if(!_.classList.contains("jdropdown-focus")){E.current=o,v(o,!0),_.classList.add("jdropdown-focus"),C.getWindowWidth()<800&&(o.options.type==null||o.options.type=="picker")&&L.slideBottom(ge,1),o.options.autocomplete==!0&&(o.header.value=o.search,o.header.focus());var Y=X();if(Y[0]){var Q=o.getPosition(Y[0]);Q!==!1&&o.setCursor(Q)}if(!o.options.type||o.options.type=="default"){var k=_.getBoundingClientRect(),B=ge.getBoundingClientRect();o.options.position?(ge.style.position="fixed",window.innerHeight<k.bottom+B.height?(ge.style.top="",ge.style.bottom=window.innerHeight-k.top+1+"px"):(ge.style.top=k.bottom+"px",ge.style.bottom=""),ge.style.left=k.left+"px"):window.innerHeight<k.bottom+B.height?(ge.style.top="",ge.style.bottom=k.height+1+"px"):(ge.style.top="",ge.style.bottom=""),ge.style.minWidth=k.width+"px",o.options.maxWidth&&(ge.style.maxWidth=o.options.maxWidth),!o.items.length&&o.options.autocomplete==!0?Ee.style.display="none":Ee.style.display=""}}typeof o.options.onopen=="function"&&o.options.onopen(_)},o.close=function(Y){return _.classList.contains("jdropdown-focus")&&(o.header.value=o.getText(),o.setCursor(),!Y&&typeof o.options.onclose=="function"&&o.options.onclose(_),o.header.blur&&o.header.blur(),_.classList.remove("jdropdown-focus"),v(o,!1),E.current=null),o.getValue()},o.setCursor=function(Y,Q){if(o.currentIndex!=null&&o.items&&o.items[o.currentIndex]&&o.items[o.currentIndex].element.classList.remove("jdropdown-cursor"),Y==null)o.currentIndex=null;else if(Y=parseInt(Y),o.items[Y].element.parentNode&&(o.items[Y].element.classList.add("jdropdown-cursor"),o.currentIndex=Y,Q!==!1&&o.items[o.currentIndex].element)){var k=Ee.scrollTop,B=o.items[o.currentIndex].element;Ee.scrollTop=B.offsetTop-B.scrollTop+B.clientTop-95}},o.resetCursor=o.setCursor,o.updateCursor=o.setCursor,o.reset=function(){o.setCursor(),o.setValue(null)},o.first=function(){o.options.lazyLoading===!0&&o.loadFirst();var Y=Ee.querySelectorAll(".jdropdown-item");if(Y.length){var Q=Y[0].indexValue;o.setCursor(Q)}},o.last=function(){o.options.lazyLoading===!0&&o.loadLast();var Y=Ee.querySelectorAll(".jdropdown-item");if(Y.length){var Q=Y[Y.length-1].indexValue;o.setCursor(Q)}},o.next=function(Y){var Q=null;if(Y){if(Y.length==1){var k=o.currentIndex||-1;Y=Y.toLowerCase();var B=null,J=null,ue=Ee.querySelectorAll(".jdropdown-item");if(ue.length){for(var pe=0;pe<ue.length;pe++)if(ue[pe].indexValue>k&&(B=o.items[ue[pe].indexValue])&&(J=B.element.innerText[0])&&(J=J.toLowerCase(),Y==J)){Q=ue[pe].indexValue;break}o.setCursor(Q)}}}else if(o.currentIndex==null||o.currentIndex==null)o.first();else{var ee=o.items[o.currentIndex].element,ve=ee.nextElementSibling;ve?(ve.classList.contains("jdropdown-group")&&(ve=ve.lastChild.firstChild),Q=ve.indexValue):ee.parentNode.classList.contains("jdropdown-group-items")&&((ve=ee.parentNode.parentNode.nextElementSibling)&&(ve.classList.contains("jdropdown-group")?ve=ve.lastChild.firstChild:ve.classList.contains("jdropdown-item")?Q=ve.indexValue:ve=null),ve&&(Q=ve.indexValue)),Q!==null&&o.setCursor(Q)}},o.prev=function(){var Y=null;if(o.currentIndex===null)o.first();else{var Q=o.items[o.currentIndex].element,k=Q.previousElementSibling;k?(k.classList.contains("jdropdown-group")&&(k=k.lastChild.lastChild),Y=k.indexValue):Q.parentNode.classList.contains("jdropdown-group-items")&&((k=Q.parentNode.parentNode.previousElementSibling)&&(k.classList.contains("jdropdown-group")?k=k.lastChild.lastChild:k.classList.contains("jdropdown-item")?Y=k.indexValue:k=null),k&&(Y=k.indexValue))}Y!==null&&o.setCursor(Y)},o.loadFirst=function(){if(o.results)var Y=o.results;else var Y=o.items;var Q=Y.length||0;o.options.lazyLoading==!0&&Q>200&&(Q=200),Ee.textContent="";for(var k=0;k<Q;k++)Y[k].group?(Y[k].group.parentNode||Ee.appendChild(Y[k].group),Y[k].group.lastChild.appendChild(Y[k].element)):Ee.appendChild(Y[k].element);Ee.scrollTop=0},o.loadLast=function(){if(o.results)var Y=o.results;else var Y=o.items;var Q=Y.length;if(Q>200){Q=Q-200,Ee.textContent="";for(var k=Q;k<Y.length;k++)Y[k].group?(Y[k].group.parentNode||Ee.appendChild(Y[k].group),Y[k].group.lastChild.appendChild(Y[k].element)):Ee.appendChild(Y[k].element);Ee.scrollTop=Ee.scrollHeight}},o.loadUp=function(){var Y=!1;if(o.results)var Q=o.results;else var Q=o.items;var k=Ee.querySelectorAll(".jdropdown-item"),B=k[0].indexValue;B=o.items[B];var J=Q.indexOf(B)-1;if(J>0){for(var ue=0;J>0&&Q[J]&&ue<200;)Q[J].group?(Q[J].group.parentNode||Ee.insertBefore(Q[J].group,Ee.firstChild),Q[J].group.lastChild.insertBefore(Q[J].element,Q[J].group.lastChild.firstChild)):Ee.insertBefore(Q[J].element,Ee.firstChild),J--,ue++;Y=!0}return Y},o.loadDown=function(){var Y=!1;if(o.results)var Q=o.results;else var Q=o.items;var k=Ee.querySelectorAll(".jdropdown-item"),B=k[k.length-1].indexValue;B=o.items[B];var J=Q.indexOf(B)+1;if(J<Q.length){for(var ue=0;J<Q.length&&Q[J]&&ue<200;)Q[J].group?(Q[J].group.parentNode||Ee.appendChild(Q[J].group),Q[J].group.lastChild.appendChild(Q[J].element)):Ee.appendChild(Q[J].element),J++,ue++;Y=!0}return Y},We(),o});return E.keydown=function(_){var f=null;if(f=E.current){if(_.which==13||_.which==9)f.header.value&&f.currentIndex==null&&f.options.newOptions?f.add():(f.currentIndex==null&&f.options.autocomplete==!0&&f.header.value!=""&&f.find(f.header.value),f.selectIndex(f.currentIndex));else if(_.which==38)f.currentIndex==null?f.first():f.currentIndex>0&&f.prev(),_.preventDefault();else if(_.which==40)f.currentIndex==null?f.first():f.currentIndex+1<f.items.length&&f.next(),_.preventDefault();else if(_.which==36)f.first(),_.target.classList.contains("jdropdown-header")||_.preventDefault();else if(_.which==35)f.last(),_.target.classList.contains("jdropdown-header")||_.preventDefault();else if(_.which==27)f.close();else if(_.which==33){if(f.currentIndex==null)f.first();else if(f.currentIndex>0)for(var o=0;o<7;o++)f.prev();_.preventDefault()}else if(_.which==34){if(f.currentIndex==null)f.first();else if(f.currentIndex+1<f.items.length)for(var o=0;o<7;o++)f.next();_.preventDefault()}}},E.mouseup=function(_){var f=C.findElement(_.target,"jdropdown");if(f){var o=f.dropdown;if(_.target.classList.contains("jdropdown-header"))if(f.classList.contains("jdropdown-focus")&&f.classList.contains("jdropdown-default")){var F=f.getBoundingClientRect();if(_.changedTouches&&_.changedTouches[0])var ne=_.changedTouches[0].clientX,re=_.changedTouches[0].clientY;else var ne=_.clientX,re=_.clientY;F.width-(ne-F.left)<30?_.target.classList.contains("jdropdown-add")?o.add():o.close():o.options.autocomplete==!1&&o.close()}else o.open();else if(_.target.classList.contains("jdropdown-group-name")){var R=_.target.nextSibling.children;if(_.target.nextSibling.style.display!="none")for(var z=0;z<R.length;z++)R[z].style.display!="none"&&o.selectItem(R[z])}else _.target.classList.contains("jdropdown-group-arrow")?_.target.classList.contains("jdropdown-group-arrow-down")?(_.target.classList.remove("jdropdown-group-arrow-down"),_.target.classList.add("jdropdown-group-arrow-up"),_.target.parentNode.nextSibling.style.display="none"):(_.target.classList.remove("jdropdown-group-arrow-up"),_.target.classList.add("jdropdown-group-arrow-down"),_.target.parentNode.nextSibling.style.display=""):_.target.classList.contains("jdropdown-item")?o.selectItem(_.target):_.target.classList.contains("jdropdown-image")||_.target.classList.contains("jdropdown-description")?o.selectItem(_.target.parentNode):_.target.classList.contains("jdropdown-title")?o.selectItem(_.target.parentNode.parentNode):(_.target.classList.contains("jdropdown-close")||_.target.classList.contains("jdropdown-backdrop"))&&o.close()}},E.extractFromDom=function(_,f){var o=_;if(f||(f={}),_.getAttribute("multiple")&&(!f||f.multiple==null)&&(f.multiple=!0),_.getAttribute("placeholder")&&(!f||f.placeholder==null)&&(f.placeholder=_.getAttribute("placeholder")),_.getAttribute("data-autocomplete")&&(!f||f.autocomplete==null)&&(f.autocomplete=!0),(!f||f.width==null)&&(f.width=_.offsetWidth),_.value&&(!f||f.value==null)&&(f.value=_.value),!f||f.data==null){f.data=[];for(var F=0;F<_.children.length;F++)if(_.children[F].tagName=="OPTGROUP")for(var ne=0;ne<_.children[F].children.length;ne++)f.data.push({value:_.children[F].children[ne].value,text:_.children[F].children[ne].textContent,group:_.children[F].getAttribute("label")});else f.data.push({value:_.children[F].value,text:_.children[F].textContent})}(!f||f.onchange==null)&&(f.onchange=function(R,z,P,X){f.multiple==!0?obj.items[z].classList.contains("jdropdown-selected")?o.options[z].setAttribute("selected","selected"):o.options[z].removeAttribute("selected"):o.value=X});var re=document.createElement("div");return _.parentNode.insertBefore(re,_),_.style.display="none",_=re,{el:_,options:f}},E}var Ae=ie();function ae(E,_){if(E.picker)return E.picker.setOptions(_,!0);var f={type:"picker"};f.options={};var o=null,F=null,ne=function(z){return z instanceof Element||z instanceof HTMLDocument},re=function(){F.innerHTML="";for(var z=Object.keys(f.options.data),P=0;P<z.length;P++){var X=document.createElement("div");X.classList.add("jpicker-item"),X.setAttribute("role","option"),X.k=z[P],X.v=f.options.data[z[P]];var de=f.getLabel(z[P],X);ne(de)?X.appendChild(de):X.innerHTML=de,F.appendChild(X)}};f.setOptions=function(z,P){var X={value:0,data:null,render:null,onchange:null,onmouseover:null,onselect:null,onopen:null,onclose:null,onload:null,width:null,header:!0,right:!1,bottom:!1,content:!1,columns:null,grid:null,height:null};z&&z.options&&(z.data=z.options);for(var de in X)z&&z.hasOwnProperty(de)?f.options[de]=z[de]:(typeof f.options[de]>"u"||P===!0)&&(f.options[de]=X[de]);return f.options.header===!1?o.style.display="none":o.style.display="",f.options.width?o.style.width=parseInt(f.options.width)+"px":o.style.width="",f.options.height?(F.style.maxHeight=f.options.height+"px",F.style.overflow="scroll"):F.style.overflow="",f.options.columns>0&&(f.options.grid?(F.classList.add("jpicker-grid"),F.style.gridTemplateColumns="repeat("+f.options.grid+", 1fr)"):(F.classList.add("jpicker-columns"),F.style.width=f.options.width?f.options.width:36*f.options.columns+"px")),isNaN(parseInt(f.options.value))&&(f.options.value=0),re(),f.setValue(f.options.value),f},f.getValue=function(){return f.options.value},f.setValue=function(z,P){if(f.setLabel(z),f.options.value=String(z),E.value!=f.options.value&&(E.value=f.options.value,typeof E.oninput=="function"&&E.oninput({type:"input",target:E,value:E.value})),F.children[z]&&F.children[z].getAttribute("type")!=="generic"&&f.close(),P&&typeof f.options.onchange=="function"){var X=f.options.data[z];f.options.onchange(E,f,X,X,z,P)}},f.getLabel=function(z,P){var X=f.options.data[z]||null;return typeof f.options.render=="function"&&(X=f.options.render(X,P)),X},f.setLabel=function(z){var P;f.options.content?(P=document.createElement("i"),P.textContent=f.options.content,P.classList.add("material-icons")):P=f.getLabel(z,null),ne(P)?(o.textContent="",o.appendChild(P)):o.innerHTML=P},f.open=function(){if(!E.classList.contains("jpicker-focus")){v(f,!0),E.classList.add("jpicker-focus"),E.focus();var z=0,P=0;F.style.marginLeft="";var X=o.getBoundingClientRect(),de=F.getBoundingClientRect();window.innerHeight<X.bottom+de.height||f.options.bottom?z=-1*(de.height+4):z=X.height+4,f.options.right===!0&&(P=-1*de.width+X.width),de.left+P<0&&(P=P+de.left+10),de.left+de.width>window.innerWidth&&(P=-1*(10+de.left+de.width-window.innerWidth)),F.style.marginTop=parseInt(z)+"px",F.style.marginLeft=parseInt(P)+"px",typeof f.options.onopen=="function"&&f.options.onopen(E,f)}},f.close=function(){E.classList.contains("jpicker-focus")&&(E.classList.remove("jpicker-focus"),v(f,!1),typeof f.options.onclose=="function"&&f.options.onclose(E,f))};var R=function(){let z=C.guid();E.classList.add("jpicker"),E.setAttribute("role","combobox"),E.setAttribute("aria-haspopup","listbox"),E.setAttribute("aria-expanded","false"),E.setAttribute("aria-controls",z),E.setAttribute("tabindex","0"),E.onmousedown=function(P){E.classList.contains("jpicker-focus")||f.open()},o=document.createElement("div"),o.classList.add("jpicker-header"),F=document.createElement("div"),F.setAttribute("id",z),F.setAttribute("role","listbox"),F.classList.add("jpicker-content"),F.onclick=function(P){var X=C.findElement(P.target,"jpicker-item");X&&X.parentNode===F&&f.setValue(X.k,P)},E.appendChild(o),E.appendChild(F),E.value=_.value||0,f.setOptions(_),typeof f.options.onload=="function"&&f.options.onload(E,f),E.change=f.setValue,E.val=function(P){if(P===void 0)return f.getValue();f.setValue(P)},E.picker=f};return R(),f}function je(E,_){var f={type:"toolbar"};f.options={};var o={app:null,container:!1,badge:!1,title:!1,responsive:!1,maxWidth:null,bottom:!0,items:[]};for(var F in o)_&&_.hasOwnProperty(F)?f.options[F]=_[F]:f.options[F]=o[F];!E&&_.app&&_.app.el&&(E=document.createElement("div"),_.app.el.appendChild(E));var ne=document.createElement("div");ne.classList.add("jtoolbar-item"),ne.classList.add("jtoolbar-arrow");var re=document.createElement("div");re.classList.add("jtoolbar-floating"),ne.appendChild(re),f.selectItem=function(z){for(var P=R.children,X=0;X<P.length;X++)z!=P[X]&&P[X].classList.remove("jtoolbar-selected");z.classList.add("jtoolbar-selected")},f.hide=function(){L.slideBottom(E,0,function(){E.style.display="none"})},f.show=function(){E.style.display="",L.slideBottom(E,1)},f.get=function(){return E},f.setBadge=function(z,P){R.children[z].children[1].firstChild.innerHTML=P},f.destroy=function(){toolbar.remove(),E.innerHTML=""},f.update=function(z,P){for(var X=0;X<R.children.length;X++){var de=R.children[X];typeof de.updateState=="function"&&de.updateState(E,f,de,z,P)}for(var X=0;X<re.children.length;X++){var de=re.children[X];typeof de.updateState=="function"&&de.updateState(E,f,de,z,P)}},f.create=function(z){R.innerHTML="";for(var P=0;P<z.length;P++){var X=document.createElement("div");if(X.classList.add("jtoolbar-item"),z[P].width&&(X.style.width=parseInt(z[P].width)+"px"),z[P].k&&(X.k=z[P].k),z[P].tooltip&&(X.setAttribute("title",z[P].tooltip),X.setAttribute("aria-label",z[P].tooltip)),z[P].id&&X.setAttribute("id",z[P].id),z[P].updateState&&(X.updateState=z[P].updateState),z[P].active&&X.classList.add("jtoolbar-active"),z[P].disabled&&X.classList.add("jtoolbar-disabled"),z[P].type=="select"||z[P].type=="dropdown")ae(X,z[P]);else if(z[P].type=="divisor")X.classList.add("jtoolbar-divisor");else if(z[P].type=="label")X.classList.add("jtoolbar-label"),X.innerHTML=z[P].content;else{var de=document.createElement("i");if(typeof z[P].class>"u")de.classList.add("material-icons");else for(var ye=z[P].class.split(" "),ge=0;ge<ye.length;ge++)de.classList.add(ye[ge]);if(de.innerHTML=z[P].content?z[P].content:"",X.setAttribute("role","button"),X.appendChild(de),f.options.badge==!0){var Ee=document.createElement("div");Ee.classList.add("jbadge");var Fe=document.createElement("div");Fe.innerHTML=z[P].badge?z[P].badge:"",Ee.appendChild(Fe),X.appendChild(Ee)}if(z[P].title)if(f.options.title==!0){var De=document.createElement("span");De.innerHTML=z[P].title,X.appendChild(De)}else X.setAttribute("title",z[P].title);f.options.app&&z[P].route&&(X.route=z[P].route,X.onclick=function(){f.options.app.pages(this.route)},f.options.app.pages(z[P].route,{toolbarItem:X,closed:!0})),typeof z[P].render=="function"&&z[P].render(X,z[P])}z[P].onclick&&(X.onclick=z[P].onclick.bind(z[P],E,f,X)),R.appendChild(X)}setTimeout(function(){f.refresh()},0)},f.open=function(){ne.classList.add("jtoolbar-arrow-selected");var z=E.getBoundingClientRect(),P=re.getBoundingClientRect();P.bottom>window.innerHeight||f.options.bottom?re.style.bottom="0":re.style.removeProperty("bottom"),re.style.right="0",ne.children[0].focus(),v(f,!0)},f.close=function(){ne.classList.remove("jtoolbar-arrow-selected"),v(f,!1)},f.refresh=function(){if(f.options.responsive==!0){var z=E.parentNode.getBoundingClientRect();f.options.maxWidth||(f.options.maxWidth=z.width);var P=parseInt(f.options.maxWidth);for(ne.parentNode&&ne.parentNode.removeChild(ne);re.firstChild;)R.appendChild(re.firstChild);if(P<R.offsetWidth)for(P-=50;R.lastChild&&P<R.offsetWidth;)re.insertBefore(R.lastChild,re.firstChild);re.children.length>0&&R.appendChild(ne)}},f.setReadonly=function(z){z=z?"add":"remove",E.classList[z]("jtoolbar-disabled")},E.onclick=function(z){var P=C.findElement(z.target,"jtoolbar-item");P&&f.selectItem(P),z.target.classList.contains("jtoolbar-arrow")&&f.open()},window.addEventListener("resize",function(){f.refresh()}),E.classList.add("jtoolbar"),E.innerHTML="",f.options.container==!0&&E.classList.add("jtoolbar-container");var R=document.createElement("div");return E.appendChild(R),f.options.app&&E.classList.add("jtoolbar-mobile"),f.create(f.options.items),E.toolbar=f,f}let Ie=["html","body","address","span","div","h1","h2","h3","h4","h5","h6","p","b","i","blockquote","strong","em","ul","ol","li","a","code","pre","hr","br","img","figure","picture","figcaption","iframe","table","thead","tbody","tfoot","tr","th","td","caption","u","del","ins","sub","sup","small","mark","input","textarea","select","option","button","label","fieldset","legend","audio","video","abbr","cite","kbd","section","article","nav","aside","header","footer","main","details","summary","svg","line","source"],Pe=["width","height","align","border","src","tabindex"],U=["color","font-weight","font-size","background","background-color","margin"],ke=function(E,_){if(E.tagName&&Ie.indexOf(E.tagName.toLowerCase())===-1&&E.innerText&&(E.innerHTML=E.innerText),E.attributes&&E.attributes.length){let f=null,o=E.getAttribute("style");if(o){f=[];let ne=o.split(";");for(let re=0;re<ne.length;re++){let R=ne[re].trim().split(":");if(U.indexOf(R[0].trim())>=0){let z=R.shift();R=R.join(":"),f.push(z+":"+R)}}}E.tagName.toUpperCase()==="IMG"&&(E.src?(E.setAttribute("tabindex","900"),_.push(E.src)):E.parentNode.removeChild(E));let F=[];for(let ne=0;ne<E.attributes.length;ne++)F.push(E.attributes[ne].name);F.length&&F.forEach(function(ne){if(Pe.indexOf(ne)===-1)E.removeAttribute(ne);else{let re=E.getAttribute(ne);re.indexOf("<")!==-1&&E.setAttribute(ne,re.replace("<","&#60;"))}}),E.style="",f&&f.length&&E.setAttribute("style",f.join(";"))}if(E.children.length)for(let f=E.children.length;f>0;f--)ke(E.children[f-1],_)};var ze=function(E,_){E&&(E=E.replace(new RegExp("<!--(.*?)-->","gsi"),""));let f=new DOMParser().parseFromString(E,"text/html");ke(f,_);let o=document.createElement("div");return o.innerHTML=f.firstChild.innerHTML,o};function Je(){var E=(function(_,f){var o={type:"editor"};o.options={};var F={url:null,value:"",snippet:null,toolbar:!0,toolbarOnTop:!1,remoteParser:null,placeholder:null,filterPaste:!0,dropZone:!0,dropAsSnippet:!1,acceptImages:!0,acceptFiles:!1,maxFileSize:5e6,allowImageResize:!0,maxHeight:null,height:null,focus:!1,onclick:null,onfocus:null,onblur:null,onload:null,onkeyup:null,onkeydown:null,onchange:null,extensions:null,type:null};for(var ne in F)f&&f.hasOwnProperty(ne)?o.options[ne]=f[ne]:o.options[ne]=F[ne];var re=null,R=null,z=[];o.el=_,typeof o.options.onclick=="function"&&(_.onclick=function(te){o.options.onclick(_,o,te)}),_.classList.add("jeditor-container");var P=document.createElement("div");P.className="jsnippet",P.setAttribute("contenteditable",!1);var X=document.createElement("div");if(X.className="jeditor-toolbar",o.editor=document.createElement("div"),o.editor.setAttribute("contenteditable",!0),o.editor.setAttribute("spellcheck",!1),o.editor.classList.add("jeditor"),o.options.placeholder&&o.editor.setAttribute("data-placeholder",o.options.placeholder),(o.options.maxHeight||o.options.height)&&(o.editor.style.overflowY="auto",o.options.maxHeight&&(o.editor.style.maxHeight=o.options.maxHeight),o.options.height&&(o.editor.style.height=o.options.height)),o.options.url)m({url:o.options.url,dataType:"html",success:function(te){o.editor.innerHTML=te,E.setCursor(o.editor,o.options.focus=="initial")}});else if(o.options.value)o.editor.innerHTML=o.options.value;else for(var de=0;de<_.children.length;de++)o.editor.appendChild(_.children[de]);_.innerHTML="";var ye=function(te){typeof o.options.onchange=="function"&&o.options.onchange(_,o,te),o.options.value=o.getData(),_.value!=o.options.value&&(_.value=o.options.value,typeof _.oninput=="function"&&_.oninput({type:"input",target:_,value:_.value}))},ge=function(te){let fe=[];var Le=document.createElement("div");if(ze(te,fe),fe.length)for(var Oe=0;Oe<fe.length;Oe++)o.addImage(fe[Oe])},Ee=function(te){var fe,Le;if(window.getSelection&&(fe=window.getSelection(),fe.rangeCount)){Le=fe.getRangeAt(0);var Oe=Le.toString();Le.deleteContents(),Le.insertNode(te),Le.setStartAfter(te),Le.setEndAfter(te),fe.removeAllRanges(),fe.addRange(Le)}},Fe=function(){var te=null;if(te=P.children[0]){te.classList.contains("jslider-grid")||te.classList.add("jslider-grid");var fe=te.children.length;te.setAttribute("data-number",fe>4?4:fe),fe>4?te.setAttribute("data-total",fe-4):te.removeAttribute("data-total")}},De=function(te){P.innerHTML||o.appendSnippet({}),P.children[0].appendChild(te),Fe()};o.appendSnippet=function(te){P.innerHTML="";for(var fe=["image","title","description","host","url"],Le=0;Le<fe.length;Le++){var Oe=document.createElement("div");if(Oe.className="jsnippet-"+fe[Le],Oe.setAttribute("data-k",fe[Le]),P.appendChild(Oe),te[fe[Le]])if(fe[Le]=="image"){Array.isArray(te.image)||(te.image=[te.image]);for(var Ke=0;Ke<te.image.length;Ke++){var Qe=document.createElement("img");Qe.src=te.image[Ke],Oe.appendChild(Qe)}}else Oe.innerHTML=te[fe[Le]]}o.editor.appendChild(document.createElement("br")),o.editor.appendChild(P)},o.setData=function(te){typeof te=="object"?o.editor.innerHTML=te.content:o.editor.innerHTML=te,o.options.focus&&E.setCursor(o.editor,!0),z=[]},o.getFiles=function(){for(var te=o.editor.querySelectorAll(".jfile"),fe=[],Le=0;Le<te.length;Le++)z[te[Le].src]&&fe.push(z[te[Le].src]);return fe},o.getText=function(){return o.editor.innerText},o.getData=function(te){if(te){var gt={content:""};if(P.innerHTML){var fe=0;gt.snippet={};for(var Le=0;Le<P.children.length;Le++){var Oe=P.children[Le].getAttribute("data-k");if(Oe)if(Oe=="image"){gt.snippet.image||(gt.snippet.image=[]);for(var Ke=0;Ke<P.children[Le].children.length;Ke++)gt.snippet.image.push(P.children[Le].children[Ke].getAttribute("src"))}else gt.snippet[Oe]=P.children[Le].innerHTML}}var Qe=Object.keys(z);if(Qe.length){gt.files=[];for(var Le=0;Le<Qe.length;Le++)gt.files.push(z[Qe[Le]])}var tt=document.createElement("div");tt.innerHTML=o.editor.innerHTML;var rt=tt.querySelector(".jsnippet");rt&&rt.remove();var ut=tt.innerHTML;ut=ut.replace(/<br>/g,`
`),ut=ut.replace(/<\/div>/g,`</div>
`),ut=ut.replace(/<(?:.|\n)*?>/gm,""),gt.content=ut.trim(),ee("getData",gt)}else var gt=o.editor.innerHTML;return gt},o.reset=function(){o.editor.innerHTML="",P.innerHTML="",z=[]},o.addPdf=function(te){if(te.result.substr(0,4)!="data")console.error("Invalid source");else{var fe=document.createElement("canvas");fe.width=60,fe.height=60;var Le=new Image,Oe=fe.getContext("2d");Oe.drawImage(Le,0,0,fe.width,fe.height),fe.toBlob(function(Ke){var Qe=document.createElement("img");Qe.src=window.URL.createObjectURL(Ke),Qe.title=te.name,Qe.className="jfile pdf",z[Qe.src]={file:Qe.src,extension:"pdf",content:te.result},document.execCommand("insertHtml",!1,Qe.outerHTML)})}},o.addImage=function(te,fe){if(o.options.acceptImages)if(te||(te=""),te.substr(0,4)!="data"&&!o.options.remoteParser)console.error("remoteParser not defined in your initialization");else{if(te.substr(0,4)=="data"){var Le=te.split(";");Le=Le[0].split("/"),Le=Le[1]}else{var Le=te.substr(te.lastIndexOf(".")+1);te=o.options.remoteParser+te}var Oe=new Image;Oe.onload=function(){var Ke=document.createElement("canvas");Ke.width=Oe.width,Ke.height=Oe.height;var Qe=Ke.getContext("2d");Qe.drawImage(Oe,0,0,Ke.width,Ke.height),Ke.toBlob(function(tt){var rt=document.createElement("img");rt.src=window.URL.createObjectURL(tt),rt.classList.add("jfile"),rt.setAttribute("tabindex","900"),rt.setAttribute("width",Oe.width),rt.setAttribute("height",Oe.height),z[rt.src]={file:rt.src,extension:Le,content:Ke.toDataURL()},o.options.dropAsSnippet||fe?(De(rt),z[rt.src].snippet=!0):document.execCommand("insertHtml",!1,rt.outerHTML),ye()})},Oe.src=te}},o.addFile=function(te){for(var fe=[],Le=0;Le<te.length;Le++)if(te[Le].size>o.options.maxFileSize)alert("The file is too big");else{var Oe=te[Le].type.split("/");Oe[0]=="image"?Oe=1:Oe[1]=="pdf"?Oe=2:Oe=0,Oe?(fe[Le]=new FileReader,fe[Le].index=Le,fe[Le].type=Oe,fe[Le].name=te[Le].name,fe[Le].date=te[Le].lastModified,fe[Le].size=te[Le].size,fe[Le].addEventListener("load",function(Ke){Ke.target.type==2?o.options.acceptFiles==!0&&o.addPdf(Ke.target):o.addImage(Ke.target.result)},!1),fe[Le].readAsDataURL(te[Le])):alert("The extension is not allowed")}},o.destroy=function(){o.editor.removeEventListener("mouseup",J),o.editor.removeEventListener("mousedown",ue),o.editor.removeEventListener("mousemove",pe),o.editor.removeEventListener("keyup",k),o.editor.removeEventListener("keydown",B),o.editor.removeEventListener("dragstart",We),o.editor.removeEventListener("dragenter",we),o.editor.removeEventListener("dragover",he),o.editor.removeEventListener("drop",Me),o.editor.removeEventListener("paste",$e),o.editor.removeEventListener("blur",Y),o.editor.removeEventListener("focus",Q),_.editor=null,_.classList.remove("jeditor-container"),X.remove(),P.remove(),o.editor.remove()},o.upload=function(){C.click(o.file)};var Ve=function(te){var fe=window.getSelection(),Le=document.createRange();Le.selectNode(te),fe.addRange(Le)},$e=function(te){if(o.options.filterPaste==!0){if(te.clipboardData||te.originalEvent.clipboardData)var fe=(te.originalEvent||te).clipboardData.getData("text/html"),Le=(te.originalEvent||te).clipboardData.getData("text/plain"),Oe=(te.originalEvent||te).clipboardData.files;else if(window.clipboardData)var fe=window.clipboardData.getData("Html"),Le=window.clipboardData.getData("Text"),Oe=window.clipboardData.files;if(Oe.length)o.addFile(Oe);else if(!fe)fe=Le.split(`\r
`),te.target.innerText?(fe=fe.map(function(tt){return"<div>"+tt+"</div>"}),document.execCommand("insertText",!1,fe.join(""))):fe.map(function(tt){var rt=document.createElement("div");rt.innerText=tt,o.editor.appendChild(rt)});else{let tt=[];var Ke=ze(fe,tt);if(tt.length)for(var Qe=0;Qe<tt.length;Qe++)o.addImage(tt[Qe]);document.execCommand("insertHtml",!1,Ke.innerHTML)}te.preventDefault()}},We=function(te){R&&R.e&&te.preventDefault()},we=function(te){R||o.options.dropZone==!1||(_.classList.add("jeditor-dragging"),te.preventDefault())},he=function(te){R||o.options.dropZone==!1||(re&&clearTimeout(re),re=setTimeout(function(){_.classList.remove("jeditor-dragging")},100),te.preventDefault())},Me=function(te){if(!(R||o.options.dropZone===!1)){let fe=null;document.caretRangeFromPoint?fe=document.caretRangeFromPoint(te.clientX,te.clientY):te.rangeParent&&(fe=document.createRange(),fe.setStart(te.rangeParent,te.rangeOffset));let Le=window.getSelection();Le.removeAllRanges(),Le.addRange(fe),Le.anchorNode.parentNode.focus();let Oe=(te.originalEvent||te).dataTransfer.getData("text/html"),Ke=(te.originalEvent||te).dataTransfer.getData("text/plain"),Qe=(te.originalEvent||te).dataTransfer.files;Qe.length?o.addFile(Qe):Ke&&ge(Oe),_.classList.remove("jeditor-dragging"),te.preventDefault()}},Y=function(te){ee("onevent",te),ye(te),typeof o.options.onblur=="function"&&o.options.onblur(_,o,te)},Q=function(te){typeof o.options.onfocus=="function"&&o.options.onfocus(_,o,te)},k=function(te){o.editor.innerHTML||(o.editor.innerHTML="<div><br></div>"),typeof o.options.onkeyup=="function"&&o.options.onkeyup(_,o,te)},B=function(te){if(ee("onevent",te),te.key=="Delete"&&te.target.tagName=="IMG"){var fe=te.target.parentNode;Ve(te.target),fe.classList.contains("jsnippet-image")&&Fe()}typeof o.options.onkeydown=="function"&&o.options.onkeydown(_,o,te)},J=function(te){if(R&&R.e&&(R.e.classList.remove("resizing"),R.e.changed==!0)){var fe=R.e.cloneNode();fe.width=parseInt(R.e.style.width)||R.e.getAttribute("width"),fe.height=parseInt(R.e.style.height)||R.e.getAttribute("height"),R.e.style.width="",R.e.style.height="",Ve(R.e),document.execCommand("insertHtml",!1,fe.outerHTML)}R=!1},ue=function(te){var fe=function(Qe){var tt=Qe.getBoundingClientRect();tt.width-(te.clientX-tt.left)<40&&te.clientY-tt.top<40&&(Qe.innerHTML="",Qe.remove())};if(te.target.tagName=="IMG")if(te.target.style.cursor){var Le=te.target.getBoundingClientRect();R={e:te.target,x:te.clientX,y:te.clientY,w:Le.width,h:Le.height,d:te.target.style.cursor},te.target.getAttribute("width")||te.target.setAttribute("width",Le.width),te.target.getAttribute("height")||te.target.setAttribute("height",Le.height);var Oe=window.getSelection();if(Oe.rangeCount)for(var Ke=0;Ke<Oe.rangeCount;Ke++)Oe.removeRange(Oe.getRangeAt(Ke));te.target.classList.add("resizing")}else R=!0;else te.target.classList.contains("jsnippet")?fe(te.target):te.target.parentNode.classList.contains("jsnippet")&&fe(te.target.parentNode),R=!0},pe=function(te){if(te.target.tagName=="IMG"&&!te.target.parentNode.classList.contains("jsnippet-image")&&o.options.allowImageResize==!0&&te.target.getAttribute("tabindex")){var fe=te.target.getBoundingClientRect();te.clientY-fe.top<5?fe.width-(te.clientX-fe.left)<5?te.target.style.cursor="ne-resize":te.clientX-fe.left<5?te.target.style.cursor="nw-resize":te.target.style.cursor="n-resize":fe.height-(te.clientY-fe.top)<5?fe.width-(te.clientX-fe.left)<5?te.target.style.cursor="se-resize":te.clientX-fe.left<5?te.target.style.cursor="sw-resize":te.target.style.cursor="s-resize":fe.width-(te.clientX-fe.left)<5?te.target.style.cursor="e-resize":te.clientX-fe.left<5?te.target.style.cursor="w-resize":te.target.style.cursor=""}if(te.which==1&&R&&R.d){if(R.d=="e-resize"||R.d=="ne-resize"||R.d=="se-resize")if(R.e.style.width=R.w+(te.clientX-R.x),te.shiftKey){var Le=(te.clientX-R.x)*(R.h/R.w);R.e.style.height=R.h+Le}else var Le=null;Le||(R.d=="s-resize"||R.d=="se-resize"||R.d=="sw-resize")&&(te.shiftKey||(R.e.style.height=R.h+(te.clientY-R.y))),R.e.changed=!0}},ee=function(te,fe){if(o.options.extensions){var Le=Object.keys(o.options.extensions);if(Le.length)for(var Oe=0;Oe<Le.length;Oe++)o.options.extensions[Le[Oe]]&&typeof o.options.extensions[Le[Oe]][te]=="function"&&o.options.extensions[Le[Oe]][te].call(o,fe)}},ve=function(){if(o.options.extensions){var te=Object.keys(o.options.extensions);if(te.length)for(var fe=0;fe<te.length;fe++)o.options.extensions[te[fe]]&&typeof o.options.extensions[te[fe]]=="function"&&(o.options.extensions[te[fe]]=o.options.extensions[te[fe]](_,o))}};if(document.addEventListener("mouseup",J),document.addEventListener("mousemove",pe),o.editor.addEventListener("mousedown",ue),o.editor.addEventListener("keyup",k),o.editor.addEventListener("keydown",B),o.editor.addEventListener("dragstart",We),o.editor.addEventListener("dragenter",we),o.editor.addEventListener("dragover",he),o.editor.addEventListener("drop",Me),o.editor.addEventListener("paste",$e),o.editor.addEventListener("focus",Q),o.editor.addEventListener("blur",Y),_.appendChild(o.editor),o.options.snippet&&o.appendSnippet(o.options.snippet),o.options.toolbar){if(Array.isArray(o.options.toolbar))var Se={container:!0,responsive:!0,items:o.options.toolbar};else if(o.options.toolbar===!0)var Se={container:!0,responsive:!0,items:[]};else var Se=o.options.toolbar;Se.items&&Se.items.length||(Se.items=E.getDefaultToolbar(o)),o.options.toolbarOnTop?(_.classList.add("toolbar-on-top"),_.insertBefore(X,_.firstChild)):(o.editor.style.padding="15px",_.appendChild(X)),je(X,Se),X.addEventListener("click",function(){o.editor.focus()})}return o.file=document.createElement("input"),o.file.style.display="none",o.file.type="file",o.file.setAttribute("accept","image/*"),o.file.onchange=function(){o.addFile(this.files)},_.appendChild(o.file),o.options.focus&&E.setCursor(o.editor,o.options.focus=="initial"),_.change=o.setData,_.val=function(te){if(te===void 0){var fe=_.getAttribute("data-html")!=="true";return o.getData(fe)}else o.setData(te)},ve(),_.editor=o,typeof o.options.onload=="function"&&o.options.onload(_,o,o.editor),o});return E.setCursor=function(_,f){_.focus(),document.execCommand("selectAll");var o=window.getSelection(),F=o.getRangeAt(0);if(f==!0)var ne=F.startContainer,re=0;else var ne=F.endContainer,re=ne.length;F.setStart(ne,re),F.setEnd(ne,re),o.removeAllRanges(),o.addRange(F)},E.getDefaultToolbar=function(_){var f=function(F,ne,re){if(!re.color){var R=null,z=oe(re,{onchange:function(P,X){re.k==="color"?document.execCommand("foreColor",!1,X):document.execCommand("backColor",!1,X)}});re.color.open()}},o=[];return o.push({content:"undo",onclick:function(){document.execCommand("undo")}}),o.push({content:"redo",onclick:function(){document.execCommand("redo")}}),o.push({type:"divisor"}),_.options.toolbarOnTop&&(o.push({type:"select",width:"140px",options:["Default","Verdana","Arial","Courier New"],render:function(F){return'<span style="font-family:'+F+'">'+F+"</span>"},onchange:function(F,ne,re,R,z){document.execCommand("fontName",!1,R)}}),o.push({type:"select",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(F){return'<span style="font-size:'+F+'">'+F+"</span>"},onchange:function(F,ne,re,R,z){document.execCommand("fontSize",!1,parseInt(z)+1)}}),o.push({type:"select",options:["format_align_left","format_align_center","format_align_right","format_align_justify"],render:function(F){return'<i class="material-icons">'+F+"</i>"},onchange:function(F,ne,re,R,z){var P=["JustifyLeft","justifyCenter","justifyRight","justifyFull"];document.execCommand(P[z])}}),o.push({type:"divisor"}),o.push({content:"format_color_text",k:"color",onclick:f}),o.push({content:"format_color_fill",k:"background-color",onclick:f})),o.push({content:"format_bold",onclick:function(F,ne,re){document.execCommand("bold"),document.queryCommandState("bold")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({content:"format_italic",onclick:function(F,ne,re){document.execCommand("italic"),document.queryCommandState("italic")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({content:"format_underline",onclick:function(F,ne,re){document.execCommand("underline"),document.queryCommandState("underline")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({type:"divisor"}),o.push({content:"format_list_bulleted",onclick:function(F,ne,re){document.execCommand("insertUnorderedList"),document.queryCommandState("insertUnorderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({content:"format_list_numbered",onclick:function(F,ne,re){document.execCommand("insertOrderedList"),document.queryCommandState("insertOrderedList")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({content:"format_indent_increase",onclick:function(F,ne,re){document.execCommand("indent",!0,null),document.queryCommandState("indent")?re.classList.add("selected"):re.classList.remove("selected")}}),o.push({content:"format_indent_decrease",onclick:function(F,ne,re){document.execCommand("outdent"),document.queryCommandState("outdent")?re.classList.add("selected"):re.classList.remove("selected")}}),_.options.toolbarOnTop&&(o.push({type:"divisor"}),o.push({content:"photo",onclick:function(){_.upload()}}),o.push({type:"select",content:"table_view",columns:8,grid:8,right:!0,options:["0x0","1x0","2x0","3x0","4x0","5x0","6x0","7x0","0x1","1x1","2x1","3x1","4x1","5x1","6x1","7x1","0x2","1x2","2x2","3x2","4x2","5x2","6x2","7x2","0x3","1x3","2x3","3x3","4x3","5x3","6x3","7x3","0x4","1x4","2x4","3x4","4x4","5x4","6x4","7x4","0x5","1x5","2x5","3x5","4x5","5x5","6x5","7x5","0x6","1x6","2x6","3x6","4x6","5x6","6x6","7x6","0x7","1x7","2x7","3x7","4x7","5x7","6x7","7x7"],render:function(F,ne){ne&&(ne.onmouseover=this.onmouseover,F=F.split("x"),ne.setAttribute("data-x",F[0]),ne.setAttribute("data-y",F[1]));var re=document.createElement("div");return ne.style.margin="1px",ne.style.border="1px solid #ddd",re},onmouseover:function(F){for(var ne=parseInt(F.target.getAttribute("data-x")),re=parseInt(F.target.getAttribute("data-y")),R=0;R<F.target.parentNode.children.length;R++){var z=F.target.parentNode.children[R],P=parseInt(z.getAttribute("data-x")),X=parseInt(z.getAttribute("data-y"));P<=ne&&X<=re?(z.style.backgroundColor="#cae1fc",z.style.borderColor="#2977ff"):(z.style.backgroundColor="",z.style.borderColor="#ddd")}},onchange:function(F,ne,re){re=re.split("x");for(var R=document.createElement("table"),z=document.createElement("tbody"),P=0;P<=re[1];P++){for(var X=document.createElement("tr"),de=0;de<=re[0];de++){var ye=document.createElement("td");ye.innerHTML="",X.appendChild(ye)}z.appendChild(X)}R.appendChild(z),R.setAttribute("width","100%"),R.setAttribute("cellpadding","6"),R.setAttribute("cellspacing","0"),document.execCommand("insertHTML",!1,R.outerHTML)}})),o},E}var Te=Je();function xe(){var E=(function(_,f){var o={};o.options={};var F={type:"big",title:"Untitled",width:510,height:472};for(var ne in F)f&&f.hasOwnProperty(ne)?o.options[ne]=f[ne]:o.options[ne]=F[ne];var re=function(){for(var P=document.createElement("div");_.children[0];)P.appendChild(_.children[0]);for(o.content=document.createElement("div"),o.content.className="jfloating_content",o.content.innerHTML=_.innerHTML;P.children[0];)o.content.appendChild(P.children[0]);o.container=document.createElement("div"),o.container.className="jfloating",o.container.appendChild(o.content),o.options.title?o.container.setAttribute("title",o.options.title):o.container.classList.add("no-title"),o.options.width&&(o.container.style.width=parseInt(o.options.width)+"px"),o.options.height&&(o.container.style.height=parseInt(o.options.height)+"px"),_.innerHTML="",_.appendChild(o.container)},R=function(){o.container&&o.container.addEventListener("click",function(P){var X=P.target.getBoundingClientRect();if(P.target.classList.contains("jfloating")){if(P.changedTouches&&P.changedTouches[0])var de=P.changedTouches[0].clientX,ye=P.changedTouches[0].clientY;else var de=P.clientX,ye=P.clientY;X.width-(de-X.left)<50&&ye-X.top<50?setTimeout(function(){o.close()},100):o.setState()}})},z=function(){o.container.classList.add("jfloating-"+o.options.type)};return o.state={isMinized:!1},o.setState=function(){o.state.isMinized?o.container.classList.remove("jfloating-minimized"):o.container.classList.add("jfloating-minimized"),o.state.isMinized=!o.state.isMinized},o.close=function(){Components.elements.splice(E.elements.indexOf(o.container),1),o.updatePosition(),_.remove()},o.updatePosition=function(){for(var P=0;P<E.elements.length;P++){var X=E.elements[P],de=E.elements[P-1];X.style.right=P*(de?de.offsetWidth:X.offsetWidth)*1.01+"px"}},o.init=function(){re(),R(),z(),E.elements.push(o.container),o.updatePosition(),_.floating=o},o.init(),o});return E.elements=[],E}var Ne=xe();function Re(){let E=function(R){return!isNaN(R)&&R!==null&&(typeof R!="string"||R.trim()!=="")},_={between:function(R,z){return R>=z[0]&&R<=z[1]},"not between":function(R,z){return R<z[0]||R>z[1]},"<":function(R,z){return R<z[0]},"<=":function(R,z){return R<=z[0]},">":function(R,z){return R>z[0]},">=":function(R,z){return R>=z[0]},"=":function(R,z){return R==z[0]},"!=":function(R,z){return R!=z[0]}},f={"valid date":function(){return!0},"=":function(R,z){return R===z[0]},"!=":function(R,z){return R!==z[0]},"<":function(R,z){return R<z[0]},"<=":function(R,z){return R<=z[0]},">":function(R,z){return R>z[0]},">=":function(R,z){return R>=z[0]},between:function(R,z){return R>=z[0]&&R<=z[1]},"not between":function(R,z){return R<z[0]||R>z[1]}},o={contains:function(R,z){return R.includes(z[0])},"not contains":function(R,z){return!R.includes(z[0])},"begins with":function(R,z){return R.startsWith(z[0])},"ends with":function(R,z){return R.endsWith(z[0])},"=":function(R,z){return R===z[0]},"!=":function(R,z){return R!==z[0]},"valid email":function(R){var z=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return z.test(R)},"valid url":function(R){var z=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return z.test(R)}},F=function(R,z){return typeof F[z.type]=="function"?z.allowBlank&&(typeof R>"u"||R===""||R===null)?!0:F[z.type].call(this,R,z):null};F.url=function(R){var z=new RegExp(/(((https?:\/\/)|(www\.))[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|]+)/ig);return!!z.test(R)},F.email=function(R){var z=new RegExp(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);return!!(R&&z.test(R))},F.required=function(R){return!!(R&&R.trim())},F.empty=function(R){return typeof R>"u"||R===null||typeof R=="string"&&!R.toString().trim()},F["not exist"]=F.empty,F.notEmpty=function(R){return!F.empty(R)},F.exist=F.notEmpty,F.number=function(R,z){if(!E(R))return!1;if(!z||!z.criteria)return!0;if(!_[z.criteria])return!1;let P=z.value.map(function(X){return parseFloat(X)});return _[z.criteria](R,P)},F.login=function(R){let z=new RegExp(/^[a-zA-Z0-9._-]+$/);return!!(R&&z.test(R))},F.list=function(R,z){let P=typeof R;if(P!=="string"&&P!=="number")return!1;let X;return typeof z.value[0]=="string"?z.source?X=z.source:X=z.value[0].split(","):X=z.value[0],Array.isArray(X)?X.findIndex(function(de){return de==R})>-1:!1};let ne=function(){let R=new Date;return R.setHours(0,0,0,0),R},re={"one year ago":function(){let R=ne();return R.setFullYear(R.getFullYear()-1),R},"one month ago":function(){let R=ne();return R.setMonth(R.getMonth()-1),R},"one week ago":function(){let R=ne();return R.setDate(R.getDate()-7),R},yesterday:function(){let R=ne();return R.setDate(R.getDate()-1),R},today:ne,tomorrow:function(){let R=ne();return R.setDate(R.getDate()+1),R}};return F.date=function(R,z){if(E(R)&&R>0&&R<1e6&&(R=M.numToDate(R)),new Date(R)=="Invalid Date")return!1;if(!z||!z.criteria)return!0;if(!f[z.criteria])return!1;let P=z.value.map(function(X){return typeof X=="string"&&re[X]?re[X]().getTime():new Date(X).getTime()});return f[z.criteria](new Date(R).getTime(),P)},F.text=function(R,z){if(typeof R>"u"||R===null)R="";else if(typeof R!="string")return!1;return!z||!z.criteria?!0:o[z.criteria]?o[z.criteria](R,z.value):!1},F.textLength=function(R,z){let P;return typeof R=="string"?P=R.length:typeof R<"u"&&R!==null&&typeof R.toString=="function"?P=R.toString().length:P=0,F.number(P,z)},F.time=function(R,z){if(!E(R))return!1;if(!z||!z.criteria)return!0;if(!_[z.criteria])return!1;let P=z.value.map(function(X){return parseInt(parseFloat(X)*10**17)/10**17});return _[z.criteria](parseInt(parseFloat(R)*10**17)/10**17,P)},F}var Ue=Re();function _e(){var E=(function(_,f){var o={};o.options={};var F={url:null,message:"Are you sure? There are unsaved information in your form",ignore:!1,currentHash:null,submitButton:null,validations:null,onbeforeload:null,onload:null,onbeforesave:null,onsave:null,onbeforeremove:null,onremove:null,onerror:function(z,P){alert(P)}};for(var ne in F)f&&f.hasOwnProperty(ne)?o.options[ne]=f[ne]:o.options[ne]=F[ne];o.options.validations||(o.options.validations={}),o.options.submitButton||(o.options.submitButton=_.querySelector("input[type=submit]")),o.options.submitButton&&o.options.url&&(o.options.submitButton.onclick=function(){o.save()}),o.options.validations.email||(o.options.validations.email=Ue.email),o.options.validations.length||(o.options.validations.length=Ue.length),o.options.validations.required||(o.options.validations.required=Ue.required),o.setUrl=function(z){o.options.url=z},o.load=function(){m({url:o.options.url,method:"GET",dataType:"json",queue:!0,success:function(z){if(typeof o.options.onbeforeload=="function"){var P=o.options.onbeforeload(_,z);P&&(z=P)}E.setElements(_,z),typeof o.options.onload=="function"&&o.options.onload(_,z)}})},o.save=function(){var z=o.validate();if(z)o.options.onerror(_,z);else{var P=E.getElements(_,!0);if(typeof o.options.onbeforesave=="function"){var P=o.options.onbeforesave(_,P);if(P===!1)return}m({url:o.options.url,method:"POST",dataType:"json",data:P,success:function(X){typeof o.options.onsave=="function"&&o.options.onsave(_,P,X)}})}},o.remove=function(){if(typeof o.options.onbeforeremove=="function"){var z=o.options.onbeforeremove(_,o);if(z===!1)return!1}m({url:o.options.url,method:"DELETE",dataType:"json",success:function(P){typeof o.options.onremove=="function"&&o.options.onremove(_,o,P),o.reset()}})};var re=function(z){z.classList.add("error"),o.options.submitButton&&o.options.submitButton.setAttribute("disabled",!0);var P=z.getAttribute("data-error")||"There is an error in the form";return z.setAttribute("title",P),P},R=function(z){var P=!1;z.classList.remove("error"),z.removeAttribute("title");for(var X=_.querySelectorAll("input, select, textarea, div[name]"),de=0;de<X.length;de++)X[de].getAttribute("data-validation")&&X[de].classList.contains("error")&&(P=!0);o.options.submitButton&&(P?o.options.submitButton.setAttribute("disabled",!0):o.options.submitButton.removeAttribute("disabled"))};return o.validateElement=function(z){var P=!1,X=E.getValue(z),de=z.getAttribute("data-validation");return typeof o.options.validations[de]=="function"&&!o.options.validations[de](X,z)?P=re(z):z.classList.contains("error")&&R(z),P},o.reset=function(){for(var z=null,P=_.querySelectorAll("input, select, textarea, div[name]"),X=0;X<P.length;X++)(z=P[X].getAttribute("name"))&&(P[X].type=="checkbox"||P[X].type=="radio"?P[X].checked=!1:typeof P[X].val=="function"?P[X].val(""):P[X].value="")},o.validate=function(){for(var z=[],P=_.querySelectorAll("input, select, textarea, div[name]"),X=0;X<P.length;X++)if(P[X].getAttribute("data-validation")){var de=o.validateElement(P[X]);de&&z.push(de)}return z.length>0?z.join("<br>"):!1},o.getError=function(){return!!o.validation()},o.setHash=function(){return o.getHash(E.getElements(_))},o.getHash=function(z){var P=0,X,de;if(z.length===0)return P;for(X=0;X<z.length;X++)de=z.charCodeAt(X),P=(P<<5)-P+de,P|=0;return P},o.isChanged=function(){var z=o.setHash();return o.options.currentHash!=z},o.resetTracker=function(){o.options.currentHash=o.setHash(),o.options.ignore=!1},o.setIgnore=function(z){o.options.ignore=!!z},setTimeout(function(){o.options.currentHash=o.setHash()},1e3),_.addEventListener("keyup",function(z){z.target.getAttribute("data-validation")&&o.validateElement(z.target)}),E.hasEvents||(window.addEventListener("beforeunload",function(z){if(o.isChanged()&&o.options.ignore==!1){var P=o.options.message?o.options.message:"o/";return P?(typeof z>"u"&&(z=window.event),z&&(z.returnValue=P),P):void 0}}),E.hasEvents=!0),_.form=o,o});return E.getValue=function(_){var f=null;if(_.type=="checkbox")_.checked==!0&&(f=_.value||!0);else if(_.type=="radio")_.checked==!0&&(f=_.value);else if(_.type=="file")f=_.files;else if(_.tagName=="select"&&_.multiple==!0){f=[];for(var o=_.querySelectorAll("options[selected]"),F=0;F<o.length;F++)f.push(o[F].value)}else typeof _.val=="function"?f=_.val():f=_.value||"";return f},E.getElements=function(_,f){for(var o={},F=null,ne=_.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++)(F=ne[re].getAttribute("name"))&&(o[F]=E.getValue(ne[re])||"");return f==!0?o:JSON.stringify(o)},E.setElements=function(_,f){for(var o=null,F=null,ne=_.querySelectorAll("input, select, textarea, div[name]"),re=0;re<ne.length;re++){var R=ne[re].getAttribute("type");if(o=ne[re].getAttribute("name")){if(o=o.replace(new RegExp(/\[(.*?)\]/ig),".$1"),F=null,o.match(/\./)){var z=a.call(f,o)||"";typeof z<"u"&&(F=z)}else typeof f[o]<"u"&&(F=f[o]);F!==null&&(R=="checkbox"||R=="radio"?ne[re].checked=!!F:R=="file"||(typeof ne[re].val=="function"?ne[re].val(F):ne[re].value=F))}}},E}var Ge=_e();function He(){var E=function(){var f=null,o=function(R){if(R.which==27)for(var z=document.querySelectorAll(".jmodal"),P=0;P<z.length;P++)z[P].parentNode.modal.close()},F=function(R){let z=R.composedPath();var P=C.findElement(z[0],"jmodal");if(P){var X=P.getBoundingClientRect();if(R.changedTouches&&R.changedTouches[0])var de=R.changedTouches[0].clientX,ye=R.changedTouches[0].clientY;else var de=R.clientX,ye=R.clientY;X.width-(de-X.left)<50&&ye-X.top<50&&P.parentNode.modal.close()}f&&(f.element.style.cursor="auto",f=null)},ne=function(R){let z=R.composedPath();var P=C.findElement(z[0],"jmodal");if(P){var X=P.getBoundingClientRect();if(R.changedTouches&&R.changedTouches[0])var de=R.changedTouches[0].clientX,ye=R.changedTouches[0].clientY;else var de=R.clientX,ye=R.clientY;X.width-(de-X.left)<50&&ye-X.top<50||ye-X.top<50&&(document.selection?document.selection.empty():window.getSelection&&window.getSelection().removeAllRanges(),f={left:X.left,top:X.top,x:R.clientX,y:R.clientY,width:X.width,height:X.height,element:P})}},re=function(R){if(f){if(R=R||window.event,R.buttons)var z=R.buttons;else if(R.button)var z=R.button;else var z=R.which;z?(f.element.style.top=f.top+(R.clientY-f.y)+f.height/2+"px",f.element.style.left=f.left+(R.clientX-f.x)+f.width/2+"px",f.element.style.cursor="move"):f.element.style.cursor="auto"}};document.addEventListener("keydown",o),document.addEventListener("mouseup",F),document.addEventListener("mousedown",ne),document.addEventListener("mousemove",re)},_=(function(f,o){var F={};F.options={};var ne={url:null,onopen:null,onclose:null,onload:null,closed:!1,width:null,height:null,title:null,padding:null,backdrop:!0,icon:null};for(var re in ne)o&&o.hasOwnProperty(re)?F.options[re]=o[re]:F.options[re]=ne[re];!F.options.title&&f.getAttribute("title")&&(F.options.title=f.getAttribute("title"));for(var R=document.createElement("div");f.children[0];)R.appendChild(f.children[0]);for(F.title=document.createElement("div"),F.title.className="jmodal_title",F.options.icon&&F.title.setAttribute("data-icon",F.options.icon),F.content=document.createElement("div"),F.content.className="jmodal_content",F.content.innerHTML=f.innerHTML;R.children[0];)F.content.appendChild(R.children[0]);if(F.container=document.createElement("div"),F.container.className="jmodal",F.container.appendChild(F.title),F.container.appendChild(F.content),F.options.padding&&(F.content.style.padding=F.options.padding),F.options.width&&(F.container.style.width=F.options.width),F.options.height&&(F.container.style.height=F.options.height),F.options.title){var z=document.createElement("h4");z.innerText=F.options.title,F.title.appendChild(z)}if(f.innerHTML="",f.style.display="none",f.appendChild(F.container),F.options.backdrop){var P=document.createElement("div");P.className="jmodal_backdrop",P.onclick=function(){F.close()},f.appendChild(P)}return F.open=function(){f.style.display="block";var X=F.container.getBoundingClientRect();C.getWindowWidth()<X.width?(F.container.style.top="",F.container.style.left="",F.container.classList.add("jmodal_fullscreen"),L.slideBottom(F.container,1)):F.options.backdrop&&(P.style.display="block"),typeof F.options.onopen=="function"&&F.options.onopen(f,F)},F.resetPosition=function(){F.container.style.top="",F.container.style.left=""},F.isOpen=function(){return f.style.display!="none"},F.close=function(){F.isOpen()&&(f.style.display="none",F.options.backdrop&&(P.style.display=""),F.container.classList.remove("jmodal_fullscreen"),typeof F.options.onclose=="function"&&F.options.onclose(f,F))},F.options.url?m({url:F.options.url,method:"GET",dataType:"text/html",success:function(X){F.content.innerHTML=X,F.options.closed||F.open(),typeof F.options.onload=="function"&&F.options.onload(F)}}):(F.options.closed||F.open(),typeof F.options.onload=="function"&&F.options.onload(F)),f.modal=F,E(),E=function(){},F});return _}var Xe=He();function dt(){var E=function(_){var f={};f.options={};var o={icon:null,name:"Notification",date:null,error:null,title:null,message:null,timeout:4e3,autoHide:!0,closeable:!0};for(var F in o)_&&_.hasOwnProperty(F)?f.options[F]=_[F]:f.options[F]=o[F];var ne=document.createElement("div");ne.className="jnotification",f.options.error&&ne.classList.add("jnotification-error");var re=document.createElement("div");re.className="jnotification-container",ne.appendChild(re);var R=document.createElement("div");R.className="jnotification-header",re.appendChild(R);var z=document.createElement("div");if(z.className="jnotification-image",R.appendChild(z),f.options.icon){var P=document.createElement("img");P.src=f.options.icon,z.appendChild(P)}var X=document.createElement("div");if(X.className="jnotification-name",X.innerHTML=f.options.name,R.appendChild(X),f.options.closeable==!0){var de=document.createElement("div");de.className="jnotification-close",de.onclick=function(){f.hide()},R.appendChild(de)}var ye=document.createElement("div");ye.className="jnotification-date",R.appendChild(ye);var ge=document.createElement("div");if(ge.className="jnotification-content",re.appendChild(ge),f.options.title){var Ee=document.createElement("div");Ee.className="jnotification-title",Ee.innerHTML=f.options.title,ge.appendChild(Ee)}var Fe=document.createElement("div");if(Fe.className="jnotification-message",Fe.innerHTML=f.options.message,ge.appendChild(Fe),f.show=function(){document.body.appendChild(ne),C.getWindowWidth()>800?L.fadeIn(ne):L.slideTop(ne,1)},f.hide=function(){C.getWindowWidth()>800?L.fadeOut(ne,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),De&&clearTimeout(De))}):L.slideTop(ne,0,function(){ne.parentNode&&(ne.parentNode.removeChild(ne),De&&clearTimeout(De))})},f.show(),f.options.autoHide==!0)var De=setTimeout(function(){f.hide()},f.options.timeout);return C.getWindowWidth()<800&&ne.addEventListener("swipeup",function(Ve){f.hide(),Ve.preventDefault(),Ve.stopPropagation()}),f};return E.isVisible=function(){var _=document.querySelector(".jnotification");return!!(_&&_.parentNode)},E}var ft=dt();function lt(E,_){var f={};f.options={};var o={value:0,onchange:null,width:null};for(var F in o)_&&_.hasOwnProperty(F)?f.options[F]=_[F]:f.options[F]=o[F];E.classList.add("jprogressbar"),E.setAttribute("tabindex",1),E.setAttribute("data-value",f.options.value);var ne=document.createElement("div");ne.style.width=f.options.value+"%",ne.style.color="#fff",E.appendChild(ne),f.options.width&&(E.style.width=f.options.width),f.setValue=function(R){R=parseInt(R),f.options.value=R,ne.style.width=R+"%",E.setAttribute("data-value",R+"%"),R<6?E.style.color="#000":E.style.color="#fff",f.options.value=R,typeof f.options.onchange=="function"&&f.options.onchange(E,R),E.value!=f.options.value&&(E.value=f.options.value,typeof E.oninput=="function"&&E.oninput({type:"input",target:E,value:E.value}))},f.getValue=function(){return f.options.value};var re=function(R){if(R.which){var z=E.getBoundingClientRect();if(R.changedTouches&&R.changedTouches[0])var P=R.changedTouches[0].clientX,X=R.changedTouches[0].clientY;else var P=R.clientX,X=R.clientY;f.setValue(Math.round((P-z.left)/z.width*100))}};return"touchstart"in document.documentElement?(E.addEventListener("touchstart",re),E.addEventListener("touchend",re)):(E.addEventListener("mousedown",re),E.addEventListener("mousemove",re)),E.change=f.setValue,E.val=function(R){if(R===void 0)return f.getValue();f.setValue(R)},E.progressbar=f,f}function wt(E,_){if(E.rating)return E.rating.setOptions(_,!0);var f={};f.options={},f.setOptions=function(F,ne){var re={number:5,value:0,tooltip:["Very bad","Bad","Average","Good","Very good"],onchange:null};for(var R in re)F&&F.hasOwnProperty(R)?f.options[R]=F[R]:(typeof f.options[R]>"u"||ne===!0)&&(f.options[R]=re[R]);E.innerHTML="";for(var z=0;z<f.options.number;z++){var P=document.createElement("div");P.setAttribute("data-index",z+1),P.setAttribute("title",f.options.tooltip[z]),E.appendChild(P)}if(f.options.value)for(var z=0;z<f.options.number;z++)z<f.options.value&&E.children[z].classList.add("jrating-selected");return f},f.setValue=function(F){for(var ne=0;ne<f.options.number;ne++)ne<F?E.children[ne].classList.add("jrating-selected"):(E.children[ne].classList.remove("jrating-over"),E.children[ne].classList.remove("jrating-selected"));f.options.value=F,typeof f.options.onchange=="function"&&f.options.onchange(E,F),E.value!=f.options.value&&(E.value=f.options.value,typeof E.oninput=="function"&&E.oninput({type:"input",target:E,value:E.value}))},f.getValue=function(){return f.options.value};var o=function(){f.setOptions(_),E.classList.add("jrating"),E.addEventListener("click",function(F){var ne=F.target.getAttribute("data-index");ne!=null&&(ne==f.options.value?f.setValue(0):f.setValue(ne))}),E.addEventListener("mouseover",function(F){for(var ne=F.target.getAttribute("data-index"),re=0;re<f.options.number;re++)re<ne?E.children[re].classList.add("jrating-over"):E.children[re].classList.remove("jrating-over")}),E.addEventListener("mouseout",function(F){for(var ne=0;ne<f.options.number;ne++)E.children[ne].classList.remove("jrating-over")}),E.change=f.setValue,E.val=function(F){if(F===void 0)return f.getValue();f.setValue(F)},E.rating=f};return o(),f}function Lt(E,_){if(E.search)return E.search;var f=null,o=function(P){if(P.target.classList.contains("jsearch_item"))var X=P.target;else var X=P.target.parentNode;R.selectIndex(X),P.preventDefault()},F=function(P){if(typeof R.options.onsearch=="function"){var X=R.options.onsearch(R,P);X&&(P=X)}if(z.innerHTML="",!P.length)E.style.display="";else{E.style.display="block";for(var de=P.length<11?P.length:10,ye=0;ye<de;ye++){if(typeof P[ye]=="string")var ge=P[ye],Ee=P[ye];else{var ge=P[ye].text;!ge&&P[ye].name&&(ge=P[ye].name);var Ee=P[ye].value;!Ee&&P[ye].id&&(Ee=P[ye].id)}var Fe=document.createElement("div");Fe.setAttribute("data-value",Ee),Fe.setAttribute("data-text",ge),Fe.className="jsearch_item",P[ye].id&&Fe.setAttribute("id",P[ye].id),R.options.forceSelect&&ye==0&&Fe.classList.add("selected");var De=document.createElement("img");P[ye].image?De.src=P[ye].image:De.style.display="none",Fe.appendChild(De);var Ve=document.createElement("div");Ve.innerHTML=ge,Fe.appendChild(Ve),z.appendChild(Fe)}}},ne=function(P){if(P!=R.terms)if(R.terms=P,R.options.forceSelect?f=0:f=null,Array.isArray(R.options.data)){var X=function(ye){if(typeof ye=="string"){if((""+ye).toLowerCase().search(P.toLowerCase())>=0)return!0}else for(var ge in ye){var Ee=ye[ge];if((""+Ee).toLowerCase().search(P.toLowerCase())>=0)return!0}return!1},de=R.options.data.filter(function(ye){return X(ye)});F(de)}else m({url:R.options.data+P,method:"GET",dataType:"json",success:function(ye){F(ye)}})},re=null,R=function(P){re&&clearTimeout(re),re=setTimeout(function(){ne(P)},500)};_.forceSelect===null&&(_.forceSelect=!0),R.options={data:_.data||null,input:_.input||null,searchByNode:_.searchByNode||null,onselect:_.onselect||null,forceSelect:_.forceSelect,onsearch:_.onsearch||null,onbeforesearch:_.onbeforesearch||null},R.selectIndex=function(P){var X=P.getAttribute("id"),de=P.getAttribute("data-text"),ye=P.getAttribute("data-value"),ge=P.children[0].src||"";typeof R.options.onselect=="function"&&R.options.onselect(R,de,ye,X,ge),R.close()},R.open=function(){E.style.display="block"},R.close=function(){re&&clearTimeout(re),R.terms="",z.innerHTML="",E.style.display=""},R.isOpened=function(){return!!E.style.display},R.keydown=function(P){R.isOpened()&&(P.key=="Enter"?f!==null&&z.children[f]?(R.selectIndex(z.children[f]),P.preventDefault()):R.close():P.key==="ArrowUp"?(f!==null&&z.children[0]&&(z.children[f].classList.remove("selected"),!R.options.forceSelect&&f===0?f=null:(f=Math.max(0,f-1),z.children[f].classList.add("selected"))),P.preventDefault()):P.key==="ArrowDown"&&(f==null?f=-1:z.children[f].classList.remove("selected"),f<9&&z.children[f+1]&&f++,z.children[f].classList.add("selected"),P.preventDefault()))},R.keyup=function(P){if(!R.options.searchByNode&&R.options.input)if(R.options.input.tagName==="DIV")var X=R.options.input.innerText;else var X=R.options.input.value;else{var de=C.getNode();if(de)var X=de.innerText}if(typeof R.options.onbeforesearch=="function"){var ye=R.options.onbeforesearch(R,X);if(ye)X=ye;else if(ye===!1)return}R(X)},R.blur=function(P){R.close()},R.options.input&&(R.options.input.addEventListener("keyup",R.keyup),R.options.input.addEventListener("keydown",R.keydown),R.options.input.addEventListener("blur",R.blur));var z=document.createElement("div");return z.classList.add("jsearch_container"),z.onmousedown=o,E.appendChild(z),E.classList.add("jsearch"),E.search=R,R}function Ut(E,_){var f={};if(f.options={},f.currentImage=null,_&&(f.options=_),E.setAttribute("tabindex","900"),f.options.items=[],!E.classList.contains("jslider")){if(E.classList.add("jslider"),E.classList.add("unselectable"),f.options.height&&(E.style.minHeight=parseInt(f.options.height)+"px"),f.options.width&&(E.style.width=parseInt(f.options.width)+"px"),f.options.grid){E.classList.add("jslider-grid");var o=E.children.length;o>4&&E.setAttribute("data-total",o-4),E.setAttribute("data-number",o>4?4:o)}var F=document.createElement("div");if(F.classList.add("jslider-counter"),E.children.length>0)for(var ne=0;ne<E.children.length;ne++){f.options.items.push(E.children[ne]);var re=document.createElement("div");re.onclick=function(){var de=Array.prototype.slice.call(F.children).indexOf(this);f.show(f.currentImage=f.options.items[de])},F.appendChild(re)}var R=document.createElement("div");R.className="jslider-caption";var z=document.createElement("div"),P=document.createElement("div");P.className="jslider-close",P.innerHTML="",P.onclick=function(){f.close()},z.appendChild(R),z.appendChild(P)}f.updateCounter=function(de){for(var ye=0;ye<F.children.length;ye++)if(F.children[ye].classList.contains("jslider-counter-focus")){F.children[ye].classList.remove("jslider-counter-focus");break}F.children[de].classList.add("jslider-counter-focus")},f.show=function(ye){if(!ye)var ye=E.children[0];E.classList.add("jslider-focus"),E.classList.remove("jslider-grid"),E.appendChild(z),E.appendChild(F);var ge=f.options.items.indexOf(ye);f.updateCounter(ge);for(var Ee=0;Ee<E.children.length;Ee++)E.children[Ee].style.display="";ye.style.display="block",ye.previousElementSibling?E.classList.add("jslider-left"):E.classList.remove("jslider-left"),ye.nextElementSibling&&ye.nextElementSibling.tagName=="IMG"?E.classList.add("jslider-right"):E.classList.remove("jslider-right"),f.currentImage=ye,f.currentImage.offsetHeight>f.currentImage.offsetWidth&&f.currentImage.classList.add("jslider-vertical"),z.children[0].innerText=f.currentImage.getAttribute("title")},f.open=function(){f.show(),typeof f.options.onopen=="function"&&f.options.onopen(E)},f.close=function(){E.classList.remove("jslider-focus"),E.classList.remove("jslider-left"),E.classList.remove("jslider-right"),f.options.grid&&E.classList.add("jslider-grid");for(var de=0;de<E.children.length;de++)E.children[de].style.display="";F.remove(),z.remove(),f.currentImage=null,typeof f.options.onclose=="function"&&f.options.onclose(E)},f.reset=function(){E.innerHTML=""},f.next=function(){var de=f.currentImage.nextElementSibling;de&&de.tagName==="IMG"&&f.show(f.currentImage.nextElementSibling)},f.prev=function(){f.currentImage.previousElementSibling&&f.show(f.currentImage.previousElementSibling)};var X=function(de){if(de.target.tagName=="IMG")f.show(de.target);else if(!de.target.classList.contains("jslider-close")&&!(de.target.parentNode.classList.contains("jslider-counter")||de.target.classList.contains("jslider-counter"))){var ye=de.offsetX||de.changedTouches[0].clientX;de.target.clientWidth-ye<40?f.next():ye<40&&f.prev()}};return"ontouchend"in document.documentElement?E.addEventListener("touchend",X):E.addEventListener("mouseup",X),E.addEventListener("swipeleft",function(de){f.next(),de.preventDefault(),de.stopPropagation()}),E.addEventListener("swiperight",function(de){f.prev(),de.preventDefault(),de.stopPropagation()}),E.addEventListener("keydown",function(de){de.which==27&&f.close()}),E.slider=f,f}function St(E,_){if(E.tags)return E.tags.setOptions(_,!0);var f={type:"tags"};f.options={};var o=function(){return!!(f.options.limit&&E.children.length>=f.options.limit)},F=null,ne=null;f.setOptions=function(we,he){var Me={value:"",limit:null,search:null,placeholder:null,validation:null,onbeforepaste:null,onbeforechange:null,onremoveitem:null,onlimit:null,onchange:null,onfocus:null,onblur:null,onload:null};for(var Y in Me)we&&we.hasOwnProperty(Y)?f.options[Y]=we[Y]:(typeof f.options[Y]>"u"||he===!0)&&(f.options[Y]=Me[Y]);return f.options.placeholder?E.setAttribute("data-placeholder",f.options.placeholder):E.removeAttribute("data-placeholder"),E.placeholder=f.options.placeholder,f.setValue(f.options.value),P(),f.options.search?ne||(ne=document.createElement("div"),E.parentNode.insertBefore(ne,E.nextSibling),F=Lt(ne,{data:f.options.search,onselect:function(Q,k,B){f.selectIndex(k,B)}})):ne&&(F=null,ne.remove(),ne=null),f},f.add=function(we,he){if(typeof f.options.onbeforechange=="function"){var Me=f.options.onbeforechange(E,f,f.options.value,we);if(Me===!1)return!1;Me!=null&&(we=Me)}if(F&&F.close(),o())typeof f.options.onlimit=="function"?f.options.onlimit(f,f.options.limit):alert(l.translate("You reach the limit number of entries")+" "+f.options.limit);else{var Y=C.getNode();if(Y&&Y.parentNode&&Y.parentNode.classList.contains("jtags")&&Y.nextSibling&&!(Y.nextSibling.innerText&&Y.nextSibling.innerText.trim()))Q=Y.nextSibling;else{if(E.lastChild&&(E.lastChild.innerText.trim()||E.removeChild(E.lastChild)),!we||typeof we=="string")var Q=R(we,we,Y);else for(var k=0;k<=we.length;k++)if(!o()){if(!we[k]||typeof we[k]=="string")var B=we[k]||"",J=null;else var B=we[k].text,J=we[k].value;var Q=R(B,J)}z()}he&&re(Q)}},f.setLimit=function(we){f.options.limit=we;for(var he=E.children.length-we;E.children.length>we;)E.removeChild(E.lastChild)},f.remove=function(we){we.parentNode.removeChild(we),E.children.length?z():f.add("",!0),typeof f.options.onremoveitem=="function"&&f.options.onremoveitem(E,f,we)},f.getData=function(){for(var we=[],he=0;he<E.children.length;he++){var Me=E.children[he].innerText.replace(`
`,""),Y=E.children[he].getAttribute("data-value");Y||(Y=Me),(Me||Y)&&we.push({text:Me,value:Y})}return we},f.getValue=function(we){var he=null;if(we!=null)he=E.children[we].getAttribute("data-value"),he||(he=E.children[we].innerText.replace(`
`,""));else{for(var Me=[],Y=0;Y<E.children.length;Y++)he=E.children[Y].innerText.replace(`
`,""),he&&Me.push(f.getValue(Y));he=Me.join(",")}return he},f.setValue=function(we){if(!we)f.reset();else if(E.value!=we)if(Array.isArray(we))f.add(we);else{var he=(""+we).trim(),Me=de(he);E.innerHTML="",f.add(Me)}},f.reset=function(){E.classList.add("jtags-empty"),E.innerHTML="<div></div>",z()},f.isValid=function(){for(var we=0,he=0;he<E.children.length;he++)E.children[he].classList.contains("jtags_error")&&we++;return we==0},f.selectIndex=function(we,he){var Me=C.getNode();Me&&(Me.innerText=we,he&&Me.setAttribute("data-value",he),Me.classList.remove("jtags_error"),o()||f.add("",!0))},f.search=function(we){var he=we.innerText},f.destroy=function(){E.removeEventListener("mouseup",De),E.removeEventListener("keydown",ge),E.removeEventListener("keyup",Ee),E.removeEventListener("paste",Fe),E.removeEventListener("focus",Ve),E.removeEventListener("blur",$e),E.parentNode.removeChild(E)};var re=function(we){if(E.children.length){var he=document.createRange(),Me=window.getSelection();if(!we)var we=E.childNodes[E.childNodes.length-1];he.setStart(we,we.length),he.collapse(!0),Me.removeAllRanges(),Me.addRange(he),E.scrollLeft=E.scrollWidth}},R=function(we,he,Me){var Y=document.createElement("div");return Y.textContent=we||"",he&&Y.setAttribute("data-value",he),Me&&Me.parentNode.classList.contains("jtags")?E.insertBefore(Y,Me.nextSibling):E.appendChild(Y),Y},z=function(){var we=f.getValue();we!=f.options.value&&(f.options.value=we,typeof f.options.onchange=="function"&&f.options.onchange(E,f,f.options.value),E.value!=f.options.value&&(E.value=f.options.value,typeof E.oninput=="function"&&E.oninput({type:"input",target:E,value:E.value}))),P()},P=function(){for(var we=0;we<E.children.length;we++)E.children[we].tagName==="DIV"&&(f.getValue(we)?(E.children[we].classList.add("jtags_label"),typeof f.options.validation=="function"&&f.getValue(we)?f.options.validation(E.children[we],E.children[we].innerText,E.children[we].getAttribute("data-value"))?E.children[we].classList.remove("jtags_error"):E.children[we].classList.add("jtags_error"):E.children[we].classList.remove("jtags_error")):E.children[we].classList.remove("jtags_label"));X()},X=function(){E.innerText.trim()?E.classList.remove("jtags-empty"):(!E.children.length||E.children[0].tagName==="BR")&&(E.innerHTML="",re(R()))},de=function(we){var he=[],Me="";if(we=we.trim(),we){for(var Y=0;Y<we.length;Y++)we[Y]==","||we[Y]==";"||we[Y]==`
`?Me&&(he.push(Me.trim()),Me=""):Me+=we[Y];Me&&he.push(Me)}return he},ye=0,ge=function(we){if(ye=window.getSelection().anchorOffset,X(),we.key==="Tab"||we.key===";"||we.key===","){var he=window.getSelection().anchorOffset;he>1&&(o()?typeof f.options.onlimit=="function"&&f.options.onlimit(f,f.options.limit):f.add("",!0)),we.preventDefault()}else if(we.key=="Enter"){if(!F||!F.isOpened()){var he=window.getSelection().anchorOffset;he>1&&(o()||f.add("",!0)),we.preventDefault()}}else we.key=="Backspace"&&E.children.length==1&&window.getSelection().anchorOffset<1&&we.preventDefault();F&&F.keydown(we),X()},Ee=function(we){if(we.which==39){var he=window.getSelection().anchorOffset;he>1&&he==ye&&f.add("",!0)}else we.which==13||we.which==38||we.which==40?we.preventDefault():F&&F.keyup(we);P()},Fe=function(we){if(we.clipboardData||we.originalEvent.clipboardData)var he=(we.originalEvent||we).clipboardData.getData("text/plain");else if(window.clipboardData)var he=window.clipboardData.getData("Text");var Me=de(he);if(typeof f.options.onbeforepaste=="function"){var Y=f.options.onbeforepaste(E,f,Me);if(Y===!1)return we.preventDefault(),!1;Y&&(Me=Y)}Me.length>1?(f.add(Me,!0),we.preventDefault()):Me[0]&&(document.execCommand("insertText",!1,Me[0]),we.preventDefault())},De=function(we){if(we.target.parentNode&&we.target.parentNode.classList.contains("jtags")&&(we.target.classList.contains("jtags_label")||we.target.classList.contains("jtags_error"))){var he=we.target.getBoundingClientRect();he.width-(we.clientX-he.left)<16&&f.remove(we.target)}we.target==E&&re()},Ve=function(){E.classList.contains("jtags-focus")||((!E.children.length||f.getValue(E.children.length-1))&&(o()||R("")),typeof f.options.onfocus=="function"&&f.options.onfocus(E,f,f.getValue()),E.classList.add("jtags-focus"))},$e=function(){if(E.classList.contains("jtags-focus")){F&&F.close();for(var we=0;we<E.children.length-1;we++)f.getValue(we)||E.removeChild(E.children[we]);z(),E.classList.remove("jtags-focus"),typeof f.options.onblur=="function"&&f.options.onblur(E,f,f.getValue())}},We=function(){"touchend"in document.documentElement?E.addEventListener("touchend",De):E.addEventListener("mouseup",De),E.addEventListener("keydown",ge),E.addEventListener("keyup",Ee),E.addEventListener("paste",Fe),E.addEventListener("focus",Ve),E.addEventListener("blur",$e),E.setAttribute("contenteditable",!0),E.classList.add("jtags"),f.setOptions(_),typeof f.options.onload=="function"&&f.options.onload(E,f),E.change=f.setValue,E.val=function(we){if(we===void 0)return f.getValue();f.setValue(we)},E.tags=f};return We(),f}function Ot(E,_){var f={};f.options={};var o={type:"image",extension:"*",input:!1,minWidth:!1,maxWidth:null,maxHeight:null,maxJpegSizeBytes:null,onchange:null,multiple:!1,remoteParser:null};for(var F in o)_&&_.hasOwnProperty(F)?f.options[F]=_[F]:f.options[F]=o[F];f.options.multiple==!0&&E.setAttribute("data-multiple",!0),E.content=[],E.classList.add("jupload"),f.options.input==!0&&E.classList.add("input"),f.add=function(P){if(f.options.multiple==!1&&(E.content=[],E.innerText=""),f.options.type=="image"){var X=document.createElement("img");X.setAttribute("src",P.file),X.setAttribute("tabindex",-1),E.getAttribute("name")||(X.className="jfile",X.content=P),E.appendChild(X)}else{if(P.name)var de=P.name;else var de=P.file;var ye=document.createElement("div");ye.innerText=de||f.options.type,ye.classList.add("jupload-item"),ye.setAttribute("tabindex",-1),E.appendChild(ye)}P.content&&(P.file=C.guid()),E.content.push(P),typeof f.options.onchange=="function"&&f.options.onchange(E,P)},f.addFromFile=function(P){var X=P.type.split("/");if(X[0]==f.options.type){var de=new FileReader;de.addEventListener("load",function(ye){var ge={file:ye.srcElement.result,extension:P.name.substr(P.name.lastIndexOf(".")+1),name:P.name,size:P.size,lastmodified:P.lastModified,content:ye.srcElement.result};f.add(ge)}),de.readAsDataURL(P)}else alert(l.translate("This extension is not allowed"))},f.addFromUrl=function(P){if(P.substr(0,4)!="data"&&!f.options.remoteParser)console.error("remoteParser not defined in your initialization");else if(P.substr(0,4)=="data"){var X=P.split(";");X=X[0].split("/");var de=X[0].replace("data:","");if(de==f.options.type){var ye={file:P,name:"",extension:X[1],content:P};f.add(ye)}else alert(f.options.text.extensionNotAllowed)}else{var X=P.substr(P.lastIndexOf(".")+1);P=f.options.remoteParser+P,m({url:P,type:"GET",dataType:"blob",success:function(Ee){}})}};var ne=function(P,X){for(var de=.92,ye=null,ge=P.toDataURL(X,de);f.options.maxJpegSizeBytes&&X==="image/jpeg"&&ge.length>f.options.maxJpegSizeBytes&&ge.length!==ye;)de*=.9,ye=ge.length,ge=P.toDataURL(X,de);return ge},re=f.options.type+"/"+f.options.extension,R=document.createElement("input");R.type="file",R.setAttribute("accept",re),R.onchange=function(){for(var P=0;P<this.files.length;P++)f.addFromFile(this.files[P])},f.options.multiple==!0&&R.setAttribute("multiple",!0);var z=null;return E.addEventListener("click",function(P){z=null,!E.children.length||P.target===E?C.click(R):P.target.parentNode==E&&(z=P.target)}),E.addEventListener("dblclick",function(P){C.click(R)}),E.addEventListener("dragenter",function(P){E.style.border="1px dashed #000"}),E.addEventListener("dragleave",function(P){E.style.border="1px solid #eee"}),E.addEventListener("dragstop",function(P){E.style.border="1px solid #eee"}),E.addEventListener("dragover",function(P){P.preventDefault()}),E.addEventListener("keydown",function(P){if(z&&P.which==46){var X=Array.prototype.indexOf.call(E.children,z);X>=0&&(E.content.splice(X,1),z.remove(),z=null)}}),E.addEventListener("drop",function(P){P.preventDefault(),P.stopPropagation();var X=(P.originalEvent||P).dataTransfer.getData("text/html"),de=(P.originalEvent||P).dataTransfer.files;if(de.length)for(var ye=0;ye<P.dataTransfer.files.length;ye++)f.addFromFile(P.dataTransfer.files[ye]);else if(X){f.options.multiple==!1&&(E.innerText="");let ge=[];if(ze(X,ge),ge.length)for(var ye=0;ye<ge.length;ye++)f.addFromUrl(ge[ye])}return E.style.border="1px solid #eee",!1}),E.val=function(P){if(P===void 0)return E.content&&E.content.length?E.content:null;if(E.innerText="",E.content=[],P)if(Array.isArray(P))for(var X=0;X<P.length;X++)typeof P[X]=="string"?f.add({file:P[X]}):f.add(P[X]);else typeof P=="string"&&f.add({file:P})},E.upload=E.image=f,f}var Bt=T(195),Vt=T.n(Bt),ht={...l,...C,version:"5.13.3",setExtensions:function(E){if(typeof E=="object")for(var _=Object.keys(E),f=0;f<_.length;f++)ht[_[f]]=E[_[f]]},tracking:v,path:a,sorting:g,lazyLoading:d,ajax:m,animation:L,calendar:Z,color:oe,contextmenu:se,dropdown:Ae,editor:Te,floating:Ne,form:Ge,mask:D,modal:Xe,notification:ft,palette:me,picker:ae,progressbar:lt,rating:wt,search:Lt,slider:Ut,tabs:q,tags:St,toolbar:je,upload:Ot,validations:Ue};ht.image=Ot,ht.image.create=function(E){var _=document.createElement("img");return _.setAttribute("src",E.file),_.className="jfile",_.setAttribute("tabindex",-1),_.content=E,_},ht.tracker=Ge,ht.loading=L.loading,ht.sha512=Vt(),typeof document<"u"&&(function(){if(typeof window.jSuitesStateControl>"u")window.jSuitesStateControl=[];else return;let E=function(he,Me){return he[Me.type]&&he[Me.type]==Me||he.component&&he.component==Me?!0:he.parentNode?E(he.parentNode,Me):!1},_=function(he){let Me=window.jSuitesStateControl;if(Me&&Me.length>0)for(let Y=0;Y<Me.length;Y++)Me[Y]&&!E(he,Me[Y])&&Me[Y].close()},f=15,o=null,F=!1,ne={x:null,y:null},re=document.createElement("div");re.classList.add("jtooltip");let R=function(he){return he&&(he.shadowRoot||he.tagName&&he.tagName.includes("-"))},z=function(he){let Me,Y,Q=he.path||he.composedPath&&he.composedPath();return Q?(Y=Q[0],Y&&R(Y)&&!Y.shadowRoot&&he.toElement&&(Y=he.toElement)):(he.target&&R(he.target)?Me=he.target.shadowRoot:Me=document,Y=Me.elementFromPoint(x,y)),Y},P=function(he){if(he.changedTouches&&he.changedTouches[0])var Me=he.changedTouches[0].clientX,Y=he.changedTouches[0].clientY;else var Me=he.clientX,Y=he.clientY;let Q=z(he),k=Q&&Q.tagName==="DIV"&&Q.getAttribute("contentEditable"),B=ht.findElement(Q,"jpanel");if(B&&!B.classList.contains("readonly")&&!k){let J=B.getBoundingClientRect(),ue=0;B.style.rotate&&(ue=parseFloat(B.style.rotate));let pe="move";Q.getAttribute("data-action")?pe=Q.getAttribute("data-action"):B.style.cursor?pe="resize":B.style.cursor="move",F={action:pe,a:ue,e:B,x:Me,y:Y,l:J.left,t:J.top,b:J.bottom,r:J.right,w:J.width,h:J.height,d:B.style.cursor,actioned:!1},B.style.width||(B.style.width=J.width+"px"),B.style.height||(B.style.height=J.height+"px")}else F=!1;_(Q),Fe(he)},X=function(he,Me,Y,Q,k,B){let J=Y-he,ue=Q-Me,pe=k-he,ee=B-Me,ve=Math.atan2(ue,J),Se=Math.atan2(ee,pe)-ve;return Se=Se*(180/Math.PI),Se<0&&(Se+=360),Se},de=function(he){F&&F.e&&(typeof F.e.refresh=="function"&&ne.actioned&&F.e.refresh(),F.e.style.cursor=""),ne={x:null,y:null},F=!1},ye=function(he){if(F){let B=he.clientX||he.pageX,J=he.clientY||he.pageY;if(ne.x==null&&ne.y==null&&(ne.x=B,ne.y=J),F.action==="move"){var Me=B-ne.x,Y=J-ne.y,Q=F.e.offsetTop+Y,k=F.e.offsetLeft+Me;F.e.style.top=Q+"px",F.e.style.left=k+"px",typeof F.e.refresh=="function"&&(ne.actioned=!0,F.e.refresh("position",Q,k))}else if(F.action==="rotate"){let ue=F.l+F.w/2,pe=F.t+F.h/2,ee=X(ue,pe,F.x,F.y,B,J);ee=ee+F.a%360,ee=Math.round(ee/2)*2,F.e.style.rotate=`${ee}deg`,typeof F.e.refresh=="function"&&(ne.actioned=!0,F.e.refresh("rotate",ee))}else if(F.action==="resize"){let ue=null,pe=null,ee=null,ve=null;F.d=="e-resize"||F.d=="ne-resize"||F.d=="se-resize"?(ee=F.e.offsetWidth+(B-ne.x),he.shiftKey&&(ve=F.e.offsetHeight+(B-ne.x)*(F.e.offsetHeight/F.e.offsetWidth))):(F.d==="w-resize"||F.d=="nw-resize"||F.d=="sw-resize")&&(pe=F.e.offsetLeft+(B-ne.x),ee=F.e.offsetLeft+F.e.offsetWidth-pe,he.shiftKey&&(ve=F.e.offsetHeight-(B-ne.x)*(F.e.offsetHeight/F.e.offsetWidth))),F.d=="s-resize"||F.d=="se-resize"||F.d=="sw-resize"?ve||(ve=F.e.offsetHeight+(J-ne.y)):(F.d==="n-resize"||F.d=="ne-resize"||F.d=="nw-resize")&&(ue=F.e.offsetTop+(J-ne.y),ve=F.e.offsetTop+F.e.offsetHeight-ue),ue&&(F.e.style.top=ue+"px"),pe&&(F.e.style.left=pe+"px"),ee&&(F.e.style.width=ee+"px"),ve&&(F.e.style.height=ve+"px"),typeof F.e.refresh=="function"&&(ne.actioned=!0,F.e.refresh("dimensions",ee,ve))}ne.x=B,ne.y=J}else{let B=z(he),J=ht.findElement(B,"jpanel");if(J){if(J.classList.contains("jpanel-controls")){let ue=B.getAttribute("data-position");ue?J.style.cursor=ue:J.style.cursor=""}else if(J.getAttribute("tabindex")){let ue=J.getBoundingClientRect();he.clientY-ue.top<f?ue.width-(he.clientX-ue.left)<f?J.style.cursor="ne-resize":he.clientX-ue.left<f?J.style.cursor="nw-resize":J.style.cursor="n-resize":ue.height-(he.clientY-ue.top)<f?ue.width-(he.clientX-ue.left)<f?J.style.cursor="se-resize":he.clientX-ue.left<f?J.style.cursor="sw-resize":J.style.cursor="s-resize":ue.width-(he.clientX-ue.left)<f?J.style.cursor="e-resize":he.clientX-ue.left<f?J.style.cursor="w-resize":J.style.cursor=""}}}},ge=["n","ne","e","se","s","sw","w","nw","rotate"];ge.forEach(function(he,Me){ge[Me]=document.createElement("div"),ge[Me].classList.add("jpanel-action"),he==="rotate"?ge[Me].setAttribute("data-action","rotate"):(ge[Me].setAttribute("data-action","resize"),ge[Me].setAttribute("data-position",he+"-resize"))});let Ee,Fe=function(he){let Me=z(he),Y=ht.findElement(Me,"jpanel");Y&&!Y.classList.contains("readonly")&&Y.classList.contains("jpanel-controls")?(Y.append(...ge),Y.classList.contains("jpanel-rotate")||ge[ge.length-1].remove(),Ee=Y):De(he)},De=function(he){Ee&&(ge.forEach(function(Me){Me.remove()}),Ee=null)},Ve=function(he){var Me=z(he).getAttribute("data-tooltip");if(Me){if(re.innerText=Me,he.changedTouches&&he.changedTouches[0])var Y=he.changedTouches[0].clientX,Q=he.changedTouches[0].clientY;else var Y=he.clientX,Q=he.clientY;re.style.top=Q+"px",re.style.left=Y+"px",document.body.appendChild(re)}else re.innerText&&(re.innerText="",document.body.removeChild(re))},$e=function(he){var Me=document.activeElement;if(Me&&typeof Me.contextmenu=="function")Me.contextmenu(he),he.preventDefault(),he.stopImmediatePropagation();else if(Me=ht.findElement(he.target,function(Q){return Q.tagName&&Q.getAttribute("aria-contextmenu-id")}),Me){var Y=document.querySelector("#"+Me);Y?(Y.contextmenu.open(he),he.preventDefault(),he.stopImmediatePropagation()):console.error("JSUITES: contextmenu id not found: "+Me)}},We=function(he){let Me=document.activeElement;Me&&he.key==="Delete"&&typeof Me.delete=="function"&&(Me.delete(),he.preventDefault(),he.stopImmediatePropagation());let Y=window.jSuitesStateControl;Y&&Y.length>0&&(Me=Y[Y.length-1],Me&&he.key==="Escape"&&typeof Me.isOpened=="function"&&typeof Me.close=="function"&&Me.isOpened()&&(Me.close(),he.preventDefault(),he.stopImmediatePropagation()))},we=function(he){(he.target.getAttribute("data-mask")||he.target.mask)&&ht.mask(he)};document.addEventListener("focusin",Fe),document.addEventListener("mouseup",de),document.addEventListener("mousedown",P),document.addEventListener("mousemove",ye),document.addEventListener("mouseover",Ve),document.addEventListener("keydown",We),document.addEventListener("contextmenu",$e),document.addEventListener("input",we)})();var Dt=ht})(),n=G.default})(),n}))}),Lo=yr((r,p)=>{(function(n,c){typeof r=="object"&&typeof p<"u"?p.exports=c():typeof define=="function"&&define.amd?define(c):n.formula=c()})(r,(function(){var n;return(function(){var c={765:function(H,b){var l;l=function(v){v.version="1.0.2";var S=Math;function C(se,ie){for(var Ae=0,ae=0;Ae<se.length;++Ae)ae=ie*ae+se[Ae];return ae}function h(se,ie,Ae,ae,je){if(ie===0)return Ae;if(ie===1)return ae;for(var Ie=2/se,Pe=ae,U=1;U<ie;++U)Pe=ae*U*Ie+je*Ae,Ae=ae,ae=Pe;return Pe}function a(se,ie,Ae,ae,je){return function(Ie,Pe){if(ae){if(Ie===0)return ae==1?-1/0:1/0;if(Ie<0)return NaN}return Pe===0?se(Ie):Pe===1?ie(Ie):Pe<0?NaN:h(Ie,Pe|=0,se(Ie),ie(Ie),je)}}var g,d,s,m,A,L,O,M,I,D,W,Z,le,me=(function(){var se=.636619772,ie=[57568490574,-13362590354,6516196407e-1,-1121442418e-2,77392.33017,-184.9052456].reverse(),Ae=[57568490411,1029532985,9494680718e-3,59272.64853,267.8532712,1].reverse(),ae=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),je=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934935152e-16].reverse();function Ie(Te){var xe=0,Ne=0,Re=0,Ue=Te*Te;if(Te<8)xe=(Ne=C(ie,Ue))/(Re=C(Ae,Ue));else{var _e=Te-.785398164;Ne=C(ae,Ue=64/Ue),Re=C(je,Ue),xe=S.sqrt(se/Te)*(S.cos(_e)*Ne-S.sin(_e)*Re*8/Te)}return xe}var Pe=[72362614232,-7895059235,2423968531e-1,-2972611439e-3,15704.4826,-30.16036606].reverse(),U=[144725228442,2300535178,1858330474e-2,99447.43394,376.9991397,1].reverse(),ke=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),ze=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse();function Je(Te){var xe=0,Ne=0,Re=0,Ue=Te*Te,_e=S.abs(Te)-2.356194491;return Math.abs(Te)<8?xe=(Ne=Te*C(Pe,Ue))/(Re=C(U,Ue)):(Ne=C(ke,Ue=64/Ue),Re=C(ze,Ue),xe=S.sqrt(se/S.abs(Te))*(S.cos(_e)*Ne-S.sin(_e)*Re*8/S.abs(Te)),Te<0&&(xe=-xe)),xe}return function Te(xe,Ne){if(Ne=Math.round(Ne),!isFinite(xe))return isNaN(xe)?xe:0;if(Ne<0)return(Ne%2?-1:1)*Te(xe,-Ne);if(xe<0)return(Ne%2?-1:1)*Te(-xe,Ne);if(Ne===0)return Ie(xe);if(Ne===1)return Je(xe);if(xe===0)return 0;var Re=0;if(xe>Ne)Re=h(xe,Ne,Ie(xe),Je(xe),-1);else{for(var Ue=!1,_e=0,Ge=0,He=1,Xe=0,dt=2/xe,ft=2*S.floor((Ne+S.floor(S.sqrt(40*Ne)))/2);ft>0;ft--)Xe=ft*dt*He-_e,_e=He,He=Xe,S.abs(He)>1e10&&(He*=1e-10,_e*=1e-10,Re*=1e-10,Ge*=1e-10),Ue&&(Ge+=He),Ue=!Ue,ft==Ne&&(Re=_e);Re/=Ge=2*Ge-He}return Re}})(),q=(g=.636619772,d=[-2957821389,7062834065,-5123598036e-1,1087988129e-2,-86327.92757,228.4622733].reverse(),s=[40076544269,7452499648e-1,7189466438e-3,47447.2647,226.1030244,1].reverse(),m=[1,-.001098628627,2734510407e-14,-2073370639e-15,2093887211e-16].reverse(),A=[-.01562499995,.0001430488765,-6911147651e-15,7621095161e-16,-934945152e-16].reverse(),L=[-4900604943e3,127527439e4,-51534381390,7349264551e-1,-4237922726e-3,8511.937935].reverse(),O=[249958057e5,424441966400,3733650367,2245904002e-2,102042.605,354.9632885,1].reverse(),M=[1,.00183105,-3516396496e-14,2457520174e-15,-240337019e-15].reverse(),I=[.04687499995,-.0002002690873,8449199096e-15,-88228987e-14,105787412e-15].reverse(),a((function(se){var ie=0,Ae=0,ae=0,je=se*se,Ie=se-.785398164;return se<8?ie=(Ae=C(d,je))/(ae=C(s,je))+g*me(se,0)*S.log(se):(Ae=C(m,je=64/je),ae=C(A,je),ie=S.sqrt(g/se)*(S.sin(Ie)*Ae+S.cos(Ie)*ae*8/se)),ie}),(function(se){var ie=0,Ae=0,ae=0,je=se*se,Ie=se-2.356194491;return se<8?ie=(Ae=se*C(L,je))/(ae=C(O,je))+g*(me(se,1)*S.log(se)-1/se):(Ae=C(M,je=64/je),ae=C(I,je),ie=S.sqrt(g/se)*(S.sin(Ie)*Ae+S.cos(Ie)*ae*8/se)),ie}),0,1,-1)),oe=(D=[1,3.5156229,3.0899424,1.2067492,.2659732,.0360768,.0045813].reverse(),W=[.39894228,.01328592,.00225319,-.00157565,.00916281,-.02057706,.02635537,-.01647633,.00392377].reverse(),Z=[.5,.87890594,.51498869,.15084934,.02658733,.00301532,32411e-8].reverse(),le=[.39894228,-.03988024,-.00362018,.00163801,-.01031555,.02282967,-.02895312,.01787654,-.00420059].reverse(),function se(ie,Ae){if((Ae=Math.round(Ae))===0)return(function(ze){return ze<=3.75?C(D,ze*ze/14.0625):S.exp(S.abs(ze))/S.sqrt(S.abs(ze))*C(W,3.75/S.abs(ze))})(ie);if(Ae===1)return(function(ze){return ze<3.75?ze*C(Z,ze*ze/14.0625):(ze<0?-1:1)*S.exp(S.abs(ze))/S.sqrt(S.abs(ze))*C(le,3.75/S.abs(ze))})(ie);if(Ae<0)return NaN;if(S.abs(ie)===0)return 0;if(ie==1/0)return 1/0;var ae,je=0,Ie=2/S.abs(ie),Pe=0,U=1,ke=0;for(ae=2*S.round((Ae+S.round(S.sqrt(40*Ae)))/2);ae>0;ae--)ke=ae*Ie*U+Pe,Pe=U,U=ke,S.abs(U)>1e10&&(U*=1e-10,Pe*=1e-10,je*=1e-10),ae==Ae&&(je=Pe);return je*=se(ie,0)/U,ie<0&&Ae%2?-je:je}),be=(function(){var se=[-.57721566,.4227842,.23069756,.0348859,.00262698,1075e-7,74e-7].reverse(),ie=[1.25331414,-.07832358,.02189568,-.01062446,.00587872,-.0025154,53208e-8].reverse(),Ae=[1,.15443144,-.67278579,-.18156897,-.01919402,-.00110404,-4686e-8].reverse(),ae=[1.25331414,.23498619,-.0365562,.01504268,-.00780353,.00325614,-68245e-8].reverse();return a((function(je){return je<=2?-S.log(je/2)*oe(je,0)+C(se,je*je/4):S.exp(-je)/S.sqrt(je)*C(ie,2/je)}),(function(je){return je<=2?S.log(je/2)*oe(je,1)+1/je*C(Ae,je*je/4):S.exp(-je)/S.sqrt(je)*C(ae,2/je)}),0,2,1)})();v.besselj=me,v.bessely=q,v.besseli=oe,v.besselk=be},l(typeof DO_NOT_EXPORT_BESSEL>"u"?b:{})},162:function(H){var b;H.exports=(b=(function(l,v){var S=Array.prototype.concat,C=Array.prototype.slice,h=Object.prototype.toString;function a(I,D){var W=I>D?I:D;return l.pow(10,17-~~(l.log(W>0?W:-W)*l.LOG10E))}var g=Array.isArray||function(I){return h.call(I)==="[object Array]"};function d(I){return h.call(I)==="[object Function]"}function s(I){return typeof I=="number"&&I-I==0}function m(){return new m._init(arguments)}function A(){return 0}function L(){return 1}function O(I,D){return I===D?1:0}m.fn=m.prototype,m._init=function(I){if(g(I[0]))if(g(I[0][0])){d(I[1])&&(I[0]=m.map(I[0],I[1]));for(var D=0;D<I[0].length;D++)this[D]=I[0][D];this.length=I[0].length}else this[0]=d(I[1])?m.map(I[0],I[1]):I[0],this.length=1;else if(s(I[0]))this[0]=m.seq.apply(null,I),this.length=1;else{if(I[0]instanceof m)return m(I[0].toArray());this[0]=[],this.length=1}return this},m._init.prototype=m.prototype,m._init.constructor=m,m.utils={calcRdx:a,isArray:g,isFunction:d,isNumber:s,toVector:function(I){return S.apply([],I)}},m._random_fn=l.random,m.setRandom=function(I){if(typeof I!="function")throw new TypeError("fn is not a function");m._random_fn=I},m.extend=function(I){var D,W;if(arguments.length===1){for(W in I)m[W]=I[W];return this}for(D=1;D<arguments.length;D++)for(W in arguments[D])I[W]=arguments[D][W];return I},m.rows=function(I){return I.length||1},m.cols=function(I){return I[0].length||1},m.dimensions=function(I){return{rows:m.rows(I),cols:m.cols(I)}},m.row=function(I,D){return g(D)?D.map((function(W){return m.row(I,W)})):I[D]},m.rowa=function(I,D){return m.row(I,D)},m.col=function(I,D){if(g(D)){var W=m.arange(I.length).map((function(){return new Array(D.length)}));return D.forEach((function(me,q){m.arange(I.length).forEach((function(oe){W[oe][q]=I[oe][me]}))})),W}for(var Z=new Array(I.length),le=0;le<I.length;le++)Z[le]=[I[le][D]];return Z},m.cola=function(I,D){return m.col(I,D).map((function(W){return W[0]}))},m.diag=function(I){for(var D=m.rows(I),W=new Array(D),Z=0;Z<D;Z++)W[Z]=[I[Z][Z]];return W},m.antidiag=function(I){for(var D=m.rows(I)-1,W=new Array(D),Z=0;D>=0;D--,Z++)W[Z]=[I[Z][D]];return W},m.transpose=function(I){var D,W,Z,le,me,q=[];for(g(I[0])||(I=[I]),W=I.length,Z=I[0].length,me=0;me<Z;me++){for(D=new Array(W),le=0;le<W;le++)D[le]=I[le][me];q.push(D)}return q.length===1?q[0]:q},m.map=function(I,D,W){var Z,le,me,q,oe;for(g(I[0])||(I=[I]),le=I.length,me=I[0].length,q=W?I:new Array(le),Z=0;Z<le;Z++)for(q[Z]||(q[Z]=new Array(me)),oe=0;oe<me;oe++)q[Z][oe]=D(I[Z][oe],Z,oe);return q.length===1?q[0]:q},m.cumreduce=function(I,D,W){var Z,le,me,q,oe;for(g(I[0])||(I=[I]),le=I.length,me=I[0].length,q=W?I:new Array(le),Z=0;Z<le;Z++)for(q[Z]||(q[Z]=new Array(me)),me>0&&(q[Z][0]=I[Z][0]),oe=1;oe<me;oe++)q[Z][oe]=D(q[Z][oe-1],I[Z][oe]);return q.length===1?q[0]:q},m.alter=function(I,D){return m.map(I,D,!0)},m.create=function(I,D,W){var Z,le,me=new Array(I);for(d(D)&&(W=D,D=I),Z=0;Z<I;Z++)for(me[Z]=new Array(D),le=0;le<D;le++)me[Z][le]=W(Z,le);return me},m.zeros=function(I,D){return s(D)||(D=I),m.create(I,D,A)},m.ones=function(I,D){return s(D)||(D=I),m.create(I,D,L)},m.rand=function(I,D){return s(D)||(D=I),m.create(I,D,m._random_fn)},m.identity=function(I,D){return s(D)||(D=I),m.create(I,D,O)},m.symmetric=function(I){var D,W,Z=I.length;if(I.length!==I[0].length)return!1;for(D=0;D<Z;D++)for(W=0;W<Z;W++)if(I[W][D]!==I[D][W])return!1;return!0},m.clear=function(I){return m.alter(I,A)},m.seq=function(I,D,W,Z){d(Z)||(Z=!1);var le,me=[],q=a(I,D),oe=(D*q-I*q)/((W-1)*q),be=I;for(le=0;be<=D&&le<W;be=(I*q+oe*q*++le)/q)me.push(Z?Z(be,le):be);return me},m.arange=function(I,D,W){var Z,le=[];if(W=W||1,D===v&&(D=I,I=0),I===D||W===0)return[];if(I<D&&W<0)return[];if(I>D&&W>0)return[];if(W>0)for(Z=I;Z<D;Z+=W)le.push(Z);else for(Z=I;Z>D;Z+=W)le.push(Z);return le},m.slice=(function(){function I(D,W,Z,le){var me,q=[],oe=D.length;if(W===v&&Z===v&&le===v)return m.copy(D);if(le=le||1,(W=(W=W||0)>=0?W:oe+W)===(Z=(Z=Z||D.length)>=0?Z:oe+Z)||le===0)return[];if(W<Z&&le<0)return[];if(W>Z&&le>0)return[];if(le>0)for(me=W;me<Z;me+=le)q.push(D[me]);else for(me=W;me>Z;me+=le)q.push(D[me]);return q}return function(D,W){var Z,le;return s((W=W||{}).row)?s(W.col)?D[W.row][W.col]:I(m.rowa(D,W.row),(Z=W.col||{}).start,Z.end,Z.step):s(W.col)?I(m.cola(D,W.col),(le=W.row||{}).start,le.end,le.step):(le=W.row||{},Z=W.col||{},I(D,le.start,le.end,le.step).map((function(me){return I(me,Z.start,Z.end,Z.step)})))}})(),m.sliceAssign=function(I,D,W){var Z,le;if(s(D.row)){if(s(D.col))return I[D.row][D.col]=W;D.col=D.col||{},D.col.start=D.col.start||0,D.col.end=D.col.end||I[0].length,D.col.step=D.col.step||1,Z=m.arange(D.col.start,l.min(I.length,D.col.end),D.col.step);var me=D.row;return Z.forEach((function(oe,be){I[me][oe]=W[be]})),I}if(s(D.col)){D.row=D.row||{},D.row.start=D.row.start||0,D.row.end=D.row.end||I.length,D.row.step=D.row.step||1,le=m.arange(D.row.start,l.min(I[0].length,D.row.end),D.row.step);var q=D.col;return le.forEach((function(oe,be){I[oe][q]=W[be]})),I}return W[0].length===v&&(W=[W]),D.row.start=D.row.start||0,D.row.end=D.row.end||I.length,D.row.step=D.row.step||1,D.col.start=D.col.start||0,D.col.end=D.col.end||I[0].length,D.col.step=D.col.step||1,le=m.arange(D.row.start,l.min(I.length,D.row.end),D.row.step),Z=m.arange(D.col.start,l.min(I[0].length,D.col.end),D.col.step),le.forEach((function(oe,be){Z.forEach((function(se,ie){I[oe][se]=W[be][ie]}))})),I},m.diagonal=function(I){var D=m.zeros(I.length,I.length);return I.forEach((function(W,Z){D[Z][Z]=W})),D},m.copy=function(I){return I.map((function(D){return s(D)?D:D.map((function(W){return W}))}))};var M=m.prototype;return M.length=0,M.push=Array.prototype.push,M.sort=Array.prototype.sort,M.splice=Array.prototype.splice,M.slice=Array.prototype.slice,M.toArray=function(){return this.length>1?C.call(this):C.call(this)[0]},M.map=function(I,D){return m(m.map(this,I,D))},M.cumreduce=function(I,D){return m(m.cumreduce(this,I,D))},M.alter=function(I){return m.alter(this,I),this},(function(I){for(var D=0;D<I.length;D++)(function(W){M[W]=function(Z){var le,me=this;return Z?(setTimeout((function(){Z.call(me,M[W].call(me))})),this):(le=m[W](this),g(le)?m(le):le)}})(I[D])})("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")),(function(I){for(var D=0;D<I.length;D++)(function(W){M[W]=function(Z,le){var me=this;return le?(setTimeout((function(){le.call(me,M[W].call(me,Z))})),this):m(m[W](this,Z))}})(I[D])})("row col".split(" ")),(function(I){for(var D=0;D<I.length;D++)(function(W){M[W]=function(){return m(m[W].apply(null,arguments))}})(I[D])})("create zeros ones rand identity".split(" ")),m})(Math),(function(l,v){var S=l.utils.isFunction;function C(g,d){return g-d}function h(g,d,s){return v.max(d,v.min(g,s))}l.sum=function(g){for(var d=0,s=g.length;--s>=0;)d+=g[s];return d},l.sumsqrd=function(g){for(var d=0,s=g.length;--s>=0;)d+=g[s]*g[s];return d},l.sumsqerr=function(g){for(var d,s=l.mean(g),m=0,A=g.length;--A>=0;)m+=(d=g[A]-s)*d;return m},l.sumrow=function(g){for(var d=0,s=g.length;--s>=0;)d+=g[s];return d},l.product=function(g){for(var d=1,s=g.length;--s>=0;)d*=g[s];return d},l.min=function(g){for(var d=g[0],s=0;++s<g.length;)g[s]<d&&(d=g[s]);return d},l.max=function(g){for(var d=g[0],s=0;++s<g.length;)g[s]>d&&(d=g[s]);return d},l.unique=function(g){for(var d={},s=[],m=0;m<g.length;m++)d[g[m]]||(d[g[m]]=!0,s.push(g[m]));return s},l.mean=function(g){return l.sum(g)/g.length},l.meansqerr=function(g){return l.sumsqerr(g)/g.length},l.geomean=function(g){var d=g.map(v.log),s=l.mean(d);return v.exp(s)},l.median=function(g){var d=g.length,s=g.slice().sort(C);return 1&d?s[d/2|0]:(s[d/2-1]+s[d/2])/2},l.cumsum=function(g){return l.cumreduce(g,(function(d,s){return d+s}))},l.cumprod=function(g){return l.cumreduce(g,(function(d,s){return d*s}))},l.diff=function(g){var d,s=[],m=g.length;for(d=1;d<m;d++)s.push(g[d]-g[d-1]);return s},l.rank=function(g){var d,s=[],m={};for(d=0;d<g.length;d++)m[M=g[d]]?m[M]++:(m[M]=1,s.push(M));var A=s.sort(C),L={},O=1;for(d=0;d<A.length;d++){var M,I=m[M=A[d]],D=(O+(O+I-1))/2;L[M]=D,O+=I}return g.map((function(W){return L[W]}))},l.mode=function(g){var d,s=g.length,m=g.slice().sort(C),A=1,L=0,O=0,M=[];for(d=0;d<s;d++)m[d]===m[d+1]?A++:(A>L?(M=[m[d]],L=A,O=0):A===L&&(M.push(m[d]),O++),A=1);return O===0?M[0]:M},l.range=function(g){return l.max(g)-l.min(g)},l.variance=function(g,d){return l.sumsqerr(g)/(g.length-(d?1:0))},l.pooledvariance=function(g){return g.reduce((function(d,s){return d+l.sumsqerr(s)}),0)/(g.reduce((function(d,s){return d+s.length}),0)-g.length)},l.deviation=function(g){for(var d=l.mean(g),s=g.length,m=new Array(s),A=0;A<s;A++)m[A]=g[A]-d;return m},l.stdev=function(g,d){return v.sqrt(l.variance(g,d))},l.pooledstdev=function(g){return v.sqrt(l.pooledvariance(g))},l.meandev=function(g){for(var d=l.mean(g),s=[],m=g.length-1;m>=0;m--)s.push(v.abs(g[m]-d));return l.mean(s)},l.meddev=function(g){for(var d=l.median(g),s=[],m=g.length-1;m>=0;m--)s.push(v.abs(g[m]-d));return l.median(s)},l.coeffvar=function(g){return l.stdev(g)/l.mean(g)},l.quartiles=function(g){var d=g.length,s=g.slice().sort(C);return[s[v.round(d/4)-1],s[v.round(d/2)-1],s[v.round(3*d/4)-1]]},l.quantiles=function(g,d,s,m){var A,L,O,M,I,D=g.slice().sort(C),W=[d.length],Z=g.length;for(s===void 0&&(s=.375),m===void 0&&(m=.375),A=0;A<d.length;A++)O=Z*(L=d[A])+(s+L*(1-s-m)),M=v.floor(h(O,1,Z-1)),I=h(O-M,0,1),W[A]=(1-I)*D[M-1]+I*D[M];return W},l.percentile=function(g,d,s){var m=g.slice().sort(C),A=d*(m.length+(s?1:-1))+(s?0:1),L=parseInt(A),O=A-L;return L+1<m.length?m[L-1]+O*(m[L]-m[L-1]):m[L-1]},l.percentileOfScore=function(g,d,s){var m,A,L=0,O=g.length,M=!1;for(s==="strict"&&(M=!0),A=0;A<O;A++)m=g[A],(M&&m<d||!M&&m<=d)&&L++;return L/O},l.histogram=function(g,d){d=d||4;var s,m=l.min(g),A=(l.max(g)-m)/d,L=g.length,O=[];for(s=0;s<d;s++)O[s]=0;for(s=0;s<L;s++)O[v.min(v.floor((g[s]-m)/A),d-1)]+=1;return O},l.covariance=function(g,d){var s,m=l.mean(g),A=l.mean(d),L=g.length,O=new Array(L);for(s=0;s<L;s++)O[s]=(g[s]-m)*(d[s]-A);return l.sum(O)/(L-1)},l.corrcoeff=function(g,d){return l.covariance(g,d)/l.stdev(g,1)/l.stdev(d,1)},l.spearmancoeff=function(g,d){return g=l.rank(g),d=l.rank(d),l.corrcoeff(g,d)},l.stanMoment=function(g,d){for(var s=l.mean(g),m=l.stdev(g),A=g.length,L=0,O=0;O<A;O++)L+=v.pow((g[O]-s)/m,d);return L/g.length},l.skewness=function(g){return l.stanMoment(g,3)},l.kurtosis=function(g){return l.stanMoment(g,4)-3};var a=l.prototype;(function(g){for(var d=0;d<g.length;d++)(function(s){a[s]=function(m,A){var L=[],O=0,M=this;if(S(m)&&(A=m,m=!1),A)return setTimeout((function(){A.call(M,a[s].call(M,m))})),this;if(this.length>1){for(M=m===!0?this:this.transpose();O<M.length;O++)L[O]=l[s](M[O]);return L}return l[s](this[0],m)}})(g[d])})("cumsum cumprod".split(" ")),(function(g){for(var d=0;d<g.length;d++)(function(s){a[s]=function(m,A){var L=[],O=0,M=this;if(S(m)&&(A=m,m=!1),A)return setTimeout((function(){A.call(M,a[s].call(M,m))})),this;if(this.length>1){for(s!=="sumrow"&&(M=m===!0?this:this.transpose());O<M.length;O++)L[O]=l[s](M[O]);return m===!0?l[s](l.utils.toVector(L)):L}return l[s](this[0],m)}})(g[d])})("sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(" ")),(function(g){for(var d=0;d<g.length;d++)(function(s){a[s]=function(){var m,A=[],L=0,O=this,M=Array.prototype.slice.call(arguments);if(S(M[M.length-1])){m=M[M.length-1];var I=M.slice(0,M.length-1);return setTimeout((function(){m.call(O,a[s].apply(O,I))})),this}m=void 0;var D=function(W){return l[s].apply(O,[W].concat(M))};if(this.length>1){for(O=O.transpose();L<O.length;L++)A[L]=D(O[L]);return A}return D(this[0])}})(g[d])})("quantiles percentileOfScore".split(" "))})(b,Math),(function(l,v){l.gammaln=function(S){var C,h,a,g=0,d=[76.18009172947146,-86.50532032941678,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18],s=1.000000000190015;for(a=(h=C=S)+5.5,a-=(C+.5)*v.log(a);g<6;g++)s+=d[g]/++h;return v.log(2.5066282746310007*s/C)-a},l.loggam=function(S){var C,h,a,g,d,s,m,A=[.08333333333333333,-.002777777777777778,.0007936507936507937,-.0005952380952380952,.0008417508417508418,-.001917526917526918,.00641025641025641,-.02955065359477124,.1796443723688307,-1.3924322169059];if(C=S,m=0,S==1||S==2)return 0;for(S<=7&&(C=S+(m=v.floor(7-S))),h=1/(C*C),a=2*v.PI,d=A[9],s=8;s>=0;s--)d*=h,d+=A[s];if(g=d/C+.5*v.log(a)+(C-.5)*v.log(C)-C,S<=7)for(s=1;s<=m;s++)g-=v.log(C-1),C-=1;return g},l.gammafn=function(S){var C,h,a,g,d=[-1.716185138865495,24.76565080557592,-379.80425647094563,629.3311553128184,866.9662027904133,-31451.272968848367,-36144.413418691176,66456.14382024054],s=[-30.8402300119739,315.35062697960416,-1015.1563674902192,-3107.771671572311,22538.11842098015,4755.846277527881,-134659.9598649693,-115132.2596755535],m=!1,A=0,L=0,O=0,M=S;if(S>171.6243769536076)return 1/0;if(M<=0){if(!(g=M%1+36e-17))return 1/0;m=(1&M?-1:1)*v.PI/v.sin(v.PI*g),M=1-M}for(a=M,h=M<1?M++:(M-=A=(0|M)-1)-1,C=0;C<8;++C)O=(O+d[C])*h,L=L*h+s[C];if(g=O/L+1,a<M)g/=a;else if(a>M)for(C=0;C<A;++C)g*=M,M++;return m&&(g=m/g),g},l.gammap=function(S,C){return l.lowRegGamma(S,C)*l.gammafn(S)},l.lowRegGamma=function(S,C){var h,a=l.gammaln(S),g=S,d=1/S,s=d,m=C+1-S,A=1/1e-30,L=1/m,O=L,M=1,I=-~(8.5*v.log(S>=1?S:1/S)+.4*S+17);if(C<0||S<=0)return NaN;if(C<S+1){for(;M<=I;M++)d+=s*=C/++g;return d*v.exp(-C+S*v.log(C)-a)}for(;M<=I;M++)O*=(L=1/(L=(h=-M*(M-S))*L+(m+=2)))*(A=m+h/A);return 1-O*v.exp(-C+S*v.log(C)-a)},l.factorialln=function(S){return S<0?NaN:l.gammaln(S+1)},l.factorial=function(S){return S<0?NaN:l.gammafn(S+1)},l.combination=function(S,C){return S>170||C>170?v.exp(l.combinationln(S,C)):l.factorial(S)/l.factorial(C)/l.factorial(S-C)},l.combinationln=function(S,C){return l.factorialln(S)-l.factorialln(C)-l.factorialln(S-C)},l.permutation=function(S,C){return l.factorial(S)/l.factorial(S-C)},l.betafn=function(S,C){if(!(S<=0||C<=0))return S+C>170?v.exp(l.betaln(S,C)):l.gammafn(S)*l.gammafn(C)/l.gammafn(S+C)},l.betaln=function(S,C){return l.gammaln(S)+l.gammaln(C)-l.gammaln(S+C)},l.betacf=function(S,C,h){var a,g,d,s,m=1e-30,A=1,L=C+h,O=C+1,M=C-1,I=1,D=1-L*S/O;for(v.abs(D)<m&&(D=m),s=D=1/D;A<=100&&(D=1+(g=A*(h-A)*S/((M+(a=2*A))*(C+a)))*D,v.abs(D)<m&&(D=m),I=1+g/I,v.abs(I)<m&&(I=m),s*=(D=1/D)*I,D=1+(g=-(C+A)*(L+A)*S/((C+a)*(O+a)))*D,v.abs(D)<m&&(D=m),I=1+g/I,v.abs(I)<m&&(I=m),s*=d=(D=1/D)*I,!(v.abs(d-1)<3e-7));A++);return s},l.gammapinv=function(S,C){var h,a,g,d,s,m,A=0,L=C-1,O=l.gammaln(C);if(S>=1)return v.max(100,C+100*v.sqrt(C));if(S<=0)return 0;for(C>1?(s=v.log(L),m=v.exp(L*(s-1)-O),d=S<.5?S:1-S,h=(2.30753+.27061*(a=v.sqrt(-2*v.log(d))))/(1+a*(.99229+.04481*a))-a,S<.5&&(h=-h),h=v.max(.001,C*v.pow(1-1/(9*C)-h/(3*v.sqrt(C)),3))):h=S<(a=1-C*(.253+.12*C))?v.pow(S/a,1/C):1-v.log(1-(S-a)/(1-a));A<12;A++){if(h<=0)return 0;if((h-=a=(g=(l.lowRegGamma(C,h)-S)/(a=C>1?m*v.exp(-(h-L)+L*(v.log(h)-s)):v.exp(-h+L*v.log(h)-O)))/(1-.5*v.min(1,g*((C-1)/h-1))))<=0&&(h=.5*(h+a)),v.abs(a)<1e-8*h)break}return h},l.erf=function(S){var C,h,a,g,d=[-1.3026537197817094,.6419697923564902,.019476473204185836,-.00956151478680863,-.000946595344482036,.000366839497852761,42523324806907e-18,-20278578112534e-18,-1624290004647e-18,130365583558e-17,15626441722e-18,-85238095915e-18,6529054439e-18,5059343495e-18,-991364156e-18,-227365122e-18,96467911e-18,2394038e-18,-6886027e-18,894487e-18,313092e-18,-112708e-18,381e-18,7106e-18,-1523e-18,-94e-18,121e-18,-28e-18],s=d.length-1,m=!1,A=0,L=0;for(S<0&&(S=-S,m=!0),h=4*(C=2/(2+S))-2;s>0;s--)a=A,A=h*A-L+d[s],L=a;return g=C*v.exp(-S*S+.5*(d[0]+h*A)-L),m?g-1:1-g},l.erfc=function(S){return 1-l.erf(S)},l.erfcinv=function(S){var C,h,a,g,d=0;if(S>=2)return-100;if(S<=0)return 100;for(g=S<1?S:2-S,C=-.70711*((2.30753+.27061*(a=v.sqrt(-2*v.log(g/2))))/(1+a*(.99229+.04481*a))-a);d<2;d++)C+=(h=l.erfc(C)-g)/(1.1283791670955126*v.exp(-C*C)-C*h);return S<1?C:-C},l.ibetainv=function(S,C,h){var a,g,d,s,m,A,L,O,M,I,D=C-1,W=h-1,Z=0;if(S<=0)return 0;if(S>=1)return 1;for(C>=1&&h>=1?(d=S<.5?S:1-S,A=(2.30753+.27061*(s=v.sqrt(-2*v.log(d))))/(1+s*(.99229+.04481*s))-s,S<.5&&(A=-A),L=(A*A-3)/6,O=2/(1/(2*C-1)+1/(2*h-1)),M=A*v.sqrt(L+O)/O-(1/(2*h-1)-1/(2*C-1))*(L+.8333333333333334-2/(3*O)),A=C/(C+h*v.exp(2*M))):(a=v.log(C/(C+h)),g=v.log(h/(C+h)),A=S<(s=v.exp(C*a)/C)/(M=s+(m=v.exp(h*g)/h))?v.pow(C*M*S,1/C):1-v.pow(h*M*(1-S),1/h)),I=-l.gammaln(C)-l.gammaln(h)+l.gammaln(C+h);Z<10;Z++){if(A===0||A===1)return A;if((A-=s=(m=(l.ibeta(A,C,h)-S)/(s=v.exp(D*v.log(A)+W*v.log(1-A)+I)))/(1-.5*v.min(1,m*(D/A-W/(1-A)))))<=0&&(A=.5*(A+s)),A>=1&&(A=.5*(A+s+1)),v.abs(s)<1e-8*A&&Z>0)break}return A},l.ibeta=function(S,C,h){var a=S===0||S===1?0:v.exp(l.gammaln(C+h)-l.gammaln(C)-l.gammaln(h)+C*v.log(S)+h*v.log(1-S));return!(S<0||S>1)&&(S<(C+1)/(C+h+2)?a*l.betacf(S,C,h)/C:1-a*l.betacf(1-S,h,C)/h)},l.randn=function(S,C){var h,a,g,d,s;if(C||(C=S),S)return l.create(S,C,(function(){return l.randn()}));do h=l._random_fn(),a=1.7156*(l._random_fn()-.5),s=(g=h-.449871)*g+(d=v.abs(a)+.386595)*(.196*d-.25472*g);while(s>.27597&&(s>.27846||a*a>-4*v.log(h)*h*h));return a/h},l.randg=function(S,C,h){var a,g,d,s,m,A,L=S;if(h||(h=C),S||(S=1),C)return(A=l.zeros(C,h)).alter((function(){return l.randg(S)})),A;S<1&&(S+=1),a=S-.3333333333333333,g=1/v.sqrt(9*a);do{do s=1+g*(m=l.randn());while(s<=0);s*=s*s,d=l._random_fn()}while(d>1-.331*v.pow(m,4)&&v.log(d)>.5*m*m+a*(1-s+v.log(s)));if(S==L)return a*s;do d=l._random_fn();while(d===0);return v.pow(d,1/L)*a*s},(function(S){for(var C=0;C<S.length;C++)(function(h){l.fn[h]=function(){return l(l.map(this,(function(a){return l[h](a)})))}})(S[C])})("gammaln gammafn factorial factorialln".split(" ")),(function(S){for(var C=0;C<S.length;C++)(function(h){l.fn[h]=function(){return l(l[h].apply(null,arguments))}})(S[C])})("randn".split(" "))})(b,Math),(function(l,v){function S(h,a,g,d){for(var s,m=0,A=1,L=1,O=1,M=0,I=0;v.abs((L-I)/L)>d;)I=L,A=O+(s=-(a+M)*(a+g+M)*h/(a+2*M)/(a+2*M+1))*A,L=(m=L+s*m)+(s=(M+=1)*(g-M)*h/(a+2*M-1)/(a+2*M))*L,m/=O=A+s*O,A/=O,L/=O,O=1;return L/a}function C(h,a,g){var d=[.9815606342467192,.9041172563704749,.7699026741943047,.5873179542866175,.3678314989981802,.1252334085114689],s=[.04717533638651183,.10693932599531843,.16007832854334622,.20316742672306592,.2334925365383548,.24914704581340277],m=.5*h;if(m>=8)return 1;var A,L=2*l.normal.cdf(m,0,1,1,0)-1;L=L>=v.exp(-50/g)?v.pow(L,g):0;for(var O=m,M=(8-m)/(A=h>3?2:3),I=O+M,D=0,W=g-1,Z=1;Z<=A;Z++){for(var le=0,me=.5*(I+O),q=.5*(I-O),oe=1;oe<=12;oe++){var be,se=me+q*(6<oe?d[(be=12-oe+1)-1]:-d[(be=oe)-1]),ie=se*se;if(ie>60)break;var Ae=2*l.normal.cdf(se,0,1,1,0)*.5-2*l.normal.cdf(se,h,1,1,0)*.5;Ae>=v.exp(-30/W)&&(le+=Ae=s[be-1]*v.exp(-.5*ie)*v.pow(Ae,W))}D+=le*=2*q*g/v.sqrt(2*v.PI),O=I,I+=M}return(L+=D)<=v.exp(-30/a)?0:(L=v.pow(L,a))>=1?1:L}(function(h){for(var a=0;a<h.length;a++)(function(g){l[g]=function d(s,m,A){return this instanceof d?(this._a=s,this._b=m,this._c=A,this):new d(s,m,A)},l.fn[g]=function(d,s,m){var A=l[g](d,s,m);return A.data=this,A},l[g].prototype.sample=function(d){var s=this._a,m=this._b,A=this._c;return d?l.alter(d,(function(){return l[g].sample(s,m,A)})):l[g].sample(s,m,A)},(function(d){for(var s=0;s<d.length;s++)(function(m){l[g].prototype[m]=function(A){var L=this._a,O=this._b,M=this._c;return A||A===0||(A=this.data),typeof A!="number"?l.fn.map.call(A,(function(I){return l[g][m](I,L,O,M)})):l[g][m](A,L,O,M)}})(d[s])})("pdf cdf inv".split(" ")),(function(d){for(var s=0;s<d.length;s++)(function(m){l[g].prototype[m]=function(){return l[g][m](this._a,this._b,this._c)}})(d[s])})("mean median mode variance".split(" "))})(h[a])})("beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(" ")),l.extend(l.beta,{pdf:function(h,a,g){return h>1||h<0?0:a==1&&g==1?1:a<512&&g<512?v.pow(h,a-1)*v.pow(1-h,g-1)/l.betafn(a,g):v.exp((a-1)*v.log(h)+(g-1)*v.log(1-h)-l.betaln(a,g))},cdf:function(h,a,g){return h>1||h<0?1*(h>1):l.ibeta(h,a,g)},inv:function(h,a,g){return l.ibetainv(h,a,g)},mean:function(h,a){return h/(h+a)},median:function(h,a){return l.ibetainv(.5,h,a)},mode:function(h,a){return(h-1)/(h+a-2)},sample:function(h,a){var g=l.randg(h);return g/(g+l.randg(a))},variance:function(h,a){return h*a/(v.pow(h+a,2)*(h+a+1))}}),l.extend(l.centralF,{pdf:function(h,a,g){var d;return h<0?0:a<=2?h===0&&a<2?1/0:h===0&&a===2?1:1/l.betafn(a/2,g/2)*v.pow(a/g,a/2)*v.pow(h,a/2-1)*v.pow(1+a/g*h,-(a+g)/2):(d=a*h/(g+h*a),a*(g/(g+h*a))/2*l.binomial.pdf((a-2)/2,(a+g-2)/2,d))},cdf:function(h,a,g){return h<0?0:l.ibeta(a*h/(a*h+g),a/2,g/2)},inv:function(h,a,g){return g/(a*(1/l.ibetainv(h,a/2,g/2)-1))},mean:function(h,a){return a>2?a/(a-2):void 0},mode:function(h,a){return h>2?a*(h-2)/(h*(a+2)):void 0},sample:function(h,a){return 2*l.randg(h/2)/h/(2*l.randg(a/2)/a)},variance:function(h,a){if(!(a<=4))return 2*a*a*(h+a-2)/(h*(a-2)*(a-2)*(a-4))}}),l.extend(l.cauchy,{pdf:function(h,a,g){return g<0?0:g/(v.pow(h-a,2)+v.pow(g,2))/v.PI},cdf:function(h,a,g){return v.atan((h-a)/g)/v.PI+.5},inv:function(h,a,g){return a+g*v.tan(v.PI*(h-.5))},median:function(h){return h},mode:function(h){return h},sample:function(h,a){return l.randn()*v.sqrt(1/(2*l.randg(.5)))*a+h}}),l.extend(l.chisquare,{pdf:function(h,a){return h<0?0:h===0&&a===2?.5:v.exp((a/2-1)*v.log(h)-h/2-a/2*v.log(2)-l.gammaln(a/2))},cdf:function(h,a){return h<0?0:l.lowRegGamma(a/2,h/2)},inv:function(h,a){return 2*l.gammapinv(h,.5*a)},mean:function(h){return h},median:function(h){return h*v.pow(1-2/(9*h),3)},mode:function(h){return h-2>0?h-2:0},sample:function(h){return 2*l.randg(h/2)},variance:function(h){return 2*h}}),l.extend(l.exponential,{pdf:function(h,a){return h<0?0:a*v.exp(-a*h)},cdf:function(h,a){return h<0?0:1-v.exp(-a*h)},inv:function(h,a){return-v.log(1-h)/a},mean:function(h){return 1/h},median:function(h){return 1/h*v.log(2)},mode:function(){return 0},sample:function(h){return-1/h*v.log(l._random_fn())},variance:function(h){return v.pow(h,-2)}}),l.extend(l.gamma,{pdf:function(h,a,g){return h<0?0:h===0&&a===1?1/g:v.exp((a-1)*v.log(h)-h/g-l.gammaln(a)-a*v.log(g))},cdf:function(h,a,g){return h<0?0:l.lowRegGamma(a,h/g)},inv:function(h,a,g){return l.gammapinv(h,a)*g},mean:function(h,a){return h*a},mode:function(h,a){if(h>1)return(h-1)*a},sample:function(h,a){return l.randg(h)*a},variance:function(h,a){return h*a*a}}),l.extend(l.invgamma,{pdf:function(h,a,g){return h<=0?0:v.exp(-(a+1)*v.log(h)-g/h-l.gammaln(a)+a*v.log(g))},cdf:function(h,a,g){return h<=0?0:1-l.lowRegGamma(a,g/h)},inv:function(h,a,g){return g/l.gammapinv(1-h,a)},mean:function(h,a){return h>1?a/(h-1):void 0},mode:function(h,a){return a/(h+1)},sample:function(h,a){return a/l.randg(h)},variance:function(h,a){if(!(h<=2))return a*a/((h-1)*(h-1)*(h-2))}}),l.extend(l.kumaraswamy,{pdf:function(h,a,g){return h===0&&a===1?g:h===1&&g===1?a:v.exp(v.log(a)+v.log(g)+(a-1)*v.log(h)+(g-1)*v.log(1-v.pow(h,a)))},cdf:function(h,a,g){return h<0?0:h>1?1:1-v.pow(1-v.pow(h,a),g)},inv:function(h,a,g){return v.pow(1-v.pow(1-h,1/g),1/a)},mean:function(h,a){return a*l.gammafn(1+1/h)*l.gammafn(a)/l.gammafn(1+1/h+a)},median:function(h,a){return v.pow(1-v.pow(2,-1/a),1/h)},mode:function(h,a){if(h>=1&&a>=1&&h!==1&&a!==1)return v.pow((h-1)/(h*a-1),1/h)},variance:function(){throw new Error("variance not yet implemented")}}),l.extend(l.lognormal,{pdf:function(h,a,g){return h<=0?0:v.exp(-v.log(h)-.5*v.log(2*v.PI)-v.log(g)-v.pow(v.log(h)-a,2)/(2*g*g))},cdf:function(h,a,g){return h<0?0:.5+.5*l.erf((v.log(h)-a)/v.sqrt(2*g*g))},inv:function(h,a,g){return v.exp(-1.4142135623730951*g*l.erfcinv(2*h)+a)},mean:function(h,a){return v.exp(h+a*a/2)},median:function(h){return v.exp(h)},mode:function(h,a){return v.exp(h-a*a)},sample:function(h,a){return v.exp(l.randn()*a+h)},variance:function(h,a){return(v.exp(a*a)-1)*v.exp(2*h+a*a)}}),l.extend(l.noncentralt,{pdf:function(h,a,g){return v.abs(g)<1e-14?l.studentt.pdf(h,a):v.abs(h)<1e-14?v.exp(l.gammaln((a+1)/2)-g*g/2-.5*v.log(v.PI*a)-l.gammaln(a/2)):a/h*(l.noncentralt.cdf(h*v.sqrt(1+2/a),a+2,g)-l.noncentralt.cdf(h,a,g))},cdf:function(h,a,g){var d=1e-14;if(v.abs(g)<d)return l.studentt.cdf(h,a);var s=!1;h<0&&(s=!0,g=-g);for(var m=l.normal.cdf(-g,0,1),A=d+1,L=A,O=h*h/(h*h+a),M=0,I=v.exp(-g*g/2),D=v.exp(-g*g/2-.5*v.log(2)-l.gammaln(1.5))*g;M<200||L>d||A>d;)L=A,M>0&&(I*=g*g/(2*M),D*=g*g/(2*(M+.5))),m+=.5*(A=I*l.beta.cdf(O,M+.5,a/2)+D*l.beta.cdf(O,M+1,a/2)),M++;return s?1-m:m}}),l.extend(l.normal,{pdf:function(h,a,g){return v.exp(-.5*v.log(2*v.PI)-v.log(g)-v.pow(h-a,2)/(2*g*g))},cdf:function(h,a,g){return .5*(1+l.erf((h-a)/v.sqrt(2*g*g)))},inv:function(h,a,g){return-1.4142135623730951*g*l.erfcinv(2*h)+a},mean:function(h){return h},median:function(h){return h},mode:function(h){return h},sample:function(h,a){return l.randn()*a+h},variance:function(h,a){return a*a}}),l.extend(l.pareto,{pdf:function(h,a,g){return h<a?0:g*v.pow(a,g)/v.pow(h,g+1)},cdf:function(h,a,g){return h<a?0:1-v.pow(a/h,g)},inv:function(h,a,g){return a/v.pow(1-h,1/g)},mean:function(h,a){if(!(a<=1))return a*v.pow(h,a)/(a-1)},median:function(h,a){return h*(a*v.SQRT2)},mode:function(h){return h},variance:function(h,a){if(!(a<=2))return h*h*a/(v.pow(a-1,2)*(a-2))}}),l.extend(l.studentt,{pdf:function(h,a){return a=a>1e100?1e100:a,1/(v.sqrt(a)*l.betafn(.5,a/2))*v.pow(1+h*h/a,-(a+1)/2)},cdf:function(h,a){var g=a/2;return l.ibeta((h+v.sqrt(h*h+a))/(2*v.sqrt(h*h+a)),g,g)},inv:function(h,a){var g=l.ibetainv(2*v.min(h,1-h),.5*a,.5);return g=v.sqrt(a*(1-g)/g),h>.5?g:-g},mean:function(h){return h>1?0:void 0},median:function(){return 0},mode:function(){return 0},sample:function(h){return l.randn()*v.sqrt(h/(2*l.randg(h/2)))},variance:function(h){return h>2?h/(h-2):h>1?1/0:void 0}}),l.extend(l.weibull,{pdf:function(h,a,g){return h<0||a<0||g<0?0:g/a*v.pow(h/a,g-1)*v.exp(-v.pow(h/a,g))},cdf:function(h,a,g){return h<0?0:1-v.exp(-v.pow(h/a,g))},inv:function(h,a,g){return a*v.pow(-v.log(1-h),1/g)},mean:function(h,a){return h*l.gammafn(1+1/a)},median:function(h,a){return h*v.pow(v.log(2),1/a)},mode:function(h,a){return a<=1?0:h*v.pow((a-1)/a,1/a)},sample:function(h,a){return h*v.pow(-v.log(l._random_fn()),1/a)},variance:function(h,a){return h*h*l.gammafn(1+2/a)-v.pow(l.weibull.mean(h,a),2)}}),l.extend(l.uniform,{pdf:function(h,a,g){return h<a||h>g?0:1/(g-a)},cdf:function(h,a,g){return h<a?0:h<g?(h-a)/(g-a):1},inv:function(h,a,g){return a+h*(g-a)},mean:function(h,a){return .5*(h+a)},median:function(h,a){return l.mean(h,a)},mode:function(){throw new Error("mode is not yet implemented")},sample:function(h,a){return h/2+a/2+(a/2-h/2)*(2*l._random_fn()-1)},variance:function(h,a){return v.pow(a-h,2)/12}}),l.extend(l.binomial,{pdf:function(h,a,g){return g===0||g===1?a*g===h?1:0:l.combination(a,h)*v.pow(g,h)*v.pow(1-g,a-h)},cdf:function(h,a,g){var d,s=1e-10;if(h<0)return 0;if(h>=a)return 1;if(g<0||g>1||a<=0)return NaN;var m=g,A=(h=v.floor(h))+1,L=a-h,O=A+L,M=v.exp(l.gammaln(O)-l.gammaln(L)-l.gammaln(A)+A*v.log(m)+L*v.log(1-m));return d=m<(A+1)/(O+2)?M*S(m,A,L,s):1-M*S(1-m,L,A,s),v.round(1/s*(1-d))/(1/s)}}),l.extend(l.negbin,{pdf:function(h,a,g){return h===h>>>0&&(h<0?0:l.combination(h+a-1,a-1)*v.pow(1-g,h)*v.pow(g,a))},cdf:function(h,a,g){var d=0,s=0;if(h<0)return 0;for(;s<=h;s++)d+=l.negbin.pdf(s,a,g);return d}}),l.extend(l.hypgeom,{pdf:function(h,a,g,d){if(h!=h|0)return!1;if(h<0||h<g-(a-d)||h>d||h>g)return 0;if(2*g>a)return 2*d>a?l.hypgeom.pdf(a-g-d+h,a,a-g,a-d):l.hypgeom.pdf(d-h,a,a-g,d);if(2*d>a)return l.hypgeom.pdf(g-h,a,g,a-d);if(g<d)return l.hypgeom.pdf(h,a,d,g);for(var s=1,m=0,A=0;A<h;A++){for(;s>1&&m<d;)s*=1-g/(a-m),m++;s*=(d-A)*(g-A)/((A+1)*(a-g-d+A+1))}for(;m<d;m++)s*=1-g/(a-m);return v.min(1,v.max(0,s))},cdf:function(h,a,g,d){if(h<0||h<g-(a-d))return 0;if(h>=d||h>=g)return 1;if(2*g>a)return 2*d>a?l.hypgeom.cdf(a-g-d+h,a,a-g,a-d):1-l.hypgeom.cdf(d-h-1,a,a-g,d);if(2*d>a)return 1-l.hypgeom.cdf(g-h-1,a,g,a-d);if(g<d)return l.hypgeom.cdf(h,a,d,g);for(var s=1,m=1,A=0,L=0;L<h;L++){for(;s>1&&A<d;){var O=1-g/(a-A);m*=O,s*=O,A++}s+=m*=(d-L)*(g-L)/((L+1)*(a-g-d+L+1))}for(;A<d;A++)s*=1-g/(a-A);return v.min(1,v.max(0,s))}}),l.extend(l.poisson,{pdf:function(h,a){return a<0||h%1!=0||h<0?0:v.pow(a,h)*v.exp(-a)/l.factorial(h)},cdf:function(h,a){var g=[],d=0;if(h<0)return 0;for(;d<=h;d++)g.push(l.poisson.pdf(d,a));return l.sum(g)},mean:function(h){return h},variance:function(h){return h},sampleSmall:function(h){var a=1,g=0,d=v.exp(-h);do g++,a*=l._random_fn();while(a>d);return g-1},sampleLarge:function(h){var a,g,d,s,m,A,L,O,M,I,D=h;for(s=v.sqrt(D),m=v.log(D),A=.02483*(L=.931+2.53*s)-.059,O=1.1239+1.1328/(L-3.4),M=.9277-3.6224/(L-2);;)if(g=v.random()-.5,d=v.random(),I=.5-v.abs(g),a=v.floor((2*A/I+L)*g+D+.43),I>=.07&&d<=M||!(a<0||I<.013&&d>I)&&v.log(d)+v.log(O)-v.log(A/(I*I)+L)<=a*m-D-l.loggam(a+1))return a},sample:function(h){return h<10?this.sampleSmall(h):this.sampleLarge(h)}}),l.extend(l.triangular,{pdf:function(h,a,g,d){return g<=a||d<a||d>g?NaN:h<a||h>g?0:h<d?2*(h-a)/((g-a)*(d-a)):h===d?2/(g-a):2*(g-h)/((g-a)*(g-d))},cdf:function(h,a,g,d){return g<=a||d<a||d>g?NaN:h<=a?0:h>=g?1:h<=d?v.pow(h-a,2)/((g-a)*(d-a)):1-v.pow(g-h,2)/((g-a)*(g-d))},inv:function(h,a,g,d){return g<=a||d<a||d>g?NaN:h<=(d-a)/(g-a)?a+(g-a)*v.sqrt(h*((d-a)/(g-a))):a+(g-a)*(1-v.sqrt((1-h)*(1-(d-a)/(g-a))))},mean:function(h,a,g){return(h+a+g)/3},median:function(h,a,g){return g<=(h+a)/2?a-v.sqrt((a-h)*(a-g))/v.sqrt(2):g>(h+a)/2?h+v.sqrt((a-h)*(g-h))/v.sqrt(2):void 0},mode:function(h,a,g){return g},sample:function(h,a,g){var d=l._random_fn();return d<(g-h)/(a-h)?h+v.sqrt(d*(a-h)*(g-h)):a-v.sqrt((1-d)*(a-h)*(a-g))},variance:function(h,a,g){return(h*h+a*a+g*g-h*a-h*g-a*g)/18}}),l.extend(l.arcsine,{pdf:function(h,a,g){return g<=a?NaN:h<=a||h>=g?0:2/v.PI*v.pow(v.pow(g-a,2)-v.pow(2*h-a-g,2),-.5)},cdf:function(h,a,g){return h<a?0:h<g?2/v.PI*v.asin(v.sqrt((h-a)/(g-a))):1},inv:function(h,a,g){return a+(.5-.5*v.cos(v.PI*h))*(g-a)},mean:function(h,a){return a<=h?NaN:(h+a)/2},median:function(h,a){return a<=h?NaN:(h+a)/2},mode:function(){throw new Error("mode is not yet implemented")},sample:function(h,a){return(h+a)/2+(a-h)/2*v.sin(2*v.PI*l.uniform.sample(0,1))},variance:function(h,a){return a<=h?NaN:v.pow(a-h,2)/8}}),l.extend(l.laplace,{pdf:function(h,a,g){return g<=0?0:v.exp(-v.abs(h-a)/g)/(2*g)},cdf:function(h,a,g){return g<=0?0:h<a?.5*v.exp((h-a)/g):1-.5*v.exp(-(h-a)/g)},mean:function(h){return h},median:function(h){return h},mode:function(h){return h},variance:function(h,a){return 2*a*a},sample:function(h,a){var g,d=l._random_fn()-.5;return h-a*((g=d)/v.abs(g))*v.log(1-2*v.abs(d))}}),l.extend(l.tukey,{cdf:function(h,a,g){var d=a,s=[.9894009349916499,.9445750230732326,.8656312023878318,.755404408355003,.6178762444026438,.45801677765722737,.2816035507792589,.09501250983763744],m=[.027152459411754096,.062253523938647894,.09515851168249279,.12462897125553388,.14959598881657674,.16915651939500254,.18260341504492358,.1894506104550685];if(h<=0)return 0;if(g<2||d<2)return NaN;if(!Number.isFinite(h))return 1;if(g>25e3)return C(h,1,d);var A,L=.5*g,O=L*v.log(g)-g*v.log(2)-l.gammaln(L),M=L-1,I=.25*g;A=g<=100?1:g<=800?.5:g<=5e3?.25:.125,O+=v.log(A);for(var D=0,W=1;W<=50;W++){for(var Z=0,le=(2*W-1)*A,me=1;me<=16;me++){var q,oe;8<me?(q=me-8-1,oe=O+M*v.log(le+s[q]*A)-(s[q]*A+le)*I):(q=me-1,oe=O+M*v.log(le-s[q]*A)+(s[q]*A-le)*I),oe>=-30&&(Z+=C(8<me?h*v.sqrt(.5*(s[q]*A+le)):h*v.sqrt(.5*(-s[q]*A+le)),1,d)*m[q]*v.exp(oe))}if(W*A>=1&&Z<=1e-14)break;D+=Z}if(Z>1e-14)throw new Error("tukey.cdf failed to converge");return D>1&&(D=1),D},inv:function(h,a,g){if(g<2||a<2)return NaN;if(h<0||h>1)return NaN;if(h===0)return 0;if(h===1)return 1/0;var d,s=(function(M,I,D){var W=.5-.5*M,Z=v.sqrt(v.log(1/(W*W))),le=Z+((((-453642210148e-16*Z-.204231210125)*Z-.342242088547)*Z-1)*Z+.322232421088)/((((.0038560700634*Z+.10353775285)*Z+.531103462366)*Z+.588581570495)*Z+.099348462606);D<120&&(le+=(le*le*le+le)/D/4);var me=.8832-.2368*le;return D<120&&(me+=-1.214/D+1.208*le/D),le*(me*v.log(I-1)+1.4142)})(h,a,g),m=l.tukey.cdf(s,a,g)-h;d=m>0?v.max(0,s-1):s+1;for(var A,L=l.tukey.cdf(d,a,g)-h,O=1;O<50;O++)if(A=d-L*(d-s)/(L-m),m=L,s=d,A<0&&(A=0,L=-h),L=l.tukey.cdf(A,a,g)-h,d=A,v.abs(d-s)<1e-4)return A;throw new Error("tukey.inv failed to converge")}})})(b,Math),(function(l,v){var S,C,h=Array.prototype.push,a=l.utils.isArray;function g(d){return a(d)||d instanceof l}l.extend({add:function(d,s){return g(s)?(g(s[0])||(s=[s]),l.map(d,(function(m,A,L){return m+s[A][L]}))):l.map(d,(function(m){return m+s}))},subtract:function(d,s){return g(s)?(g(s[0])||(s=[s]),l.map(d,(function(m,A,L){return m-s[A][L]||0}))):l.map(d,(function(m){return m-s}))},divide:function(d,s){return g(s)?(g(s[0])||(s=[s]),l.multiply(d,l.inv(s))):l.map(d,(function(m){return m/s}))},multiply:function(d,s){var m,A,L,O,M,I,D,W;if(d.length===void 0&&s.length===void 0)return d*s;if(M=d.length,I=d[0].length,D=l.zeros(M,L=g(s)?s[0].length:I),W=0,g(s)){for(;W<L;W++)for(m=0;m<M;m++){for(O=0,A=0;A<I;A++)O+=d[m][A]*s[A][W];D[m][W]=O}return M===1&&W===1?D[0][0]:D}return l.map(d,(function(Z){return Z*s}))},outer:function(d,s){return l.multiply(d.map((function(m){return[m]})),[s])},dot:function(d,s){g(d[0])||(d=[d]),g(s[0])||(s=[s]);for(var m,A,L=d[0].length===1&&d.length!==1?l.transpose(d):d,O=s[0].length===1&&s.length!==1?l.transpose(s):s,M=[],I=0,D=L.length,W=L[0].length;I<D;I++){for(M[I]=[],m=0,A=0;A<W;A++)m+=L[I][A]*O[I][A];M[I]=m}return M.length===1?M[0]:M},pow:function(d,s){return l.map(d,(function(m){return v.pow(m,s)}))},exp:function(d){return l.map(d,(function(s){return v.exp(s)}))},log:function(d){return l.map(d,(function(s){return v.log(s)}))},abs:function(d){return l.map(d,(function(s){return v.abs(s)}))},norm:function(d,s){var m=0,A=0;for(isNaN(s)&&(s=2),g(d[0])&&(d=d[0]);A<d.length;A++)m+=v.pow(v.abs(d[A]),s);return v.pow(m,1/s)},angle:function(d,s){return v.acos(l.dot(d,s)/(l.norm(d)*l.norm(s)))},aug:function(d,s){var m,A=[];for(m=0;m<d.length;m++)A.push(d[m].slice());for(m=0;m<A.length;m++)h.apply(A[m],s[m]);return A},inv:function(d){for(var s,m=d.length,A=d[0].length,L=l.identity(m,A),O=l.gauss_jordan(d,L),M=[],I=0;I<m;I++)for(M[I]=[],s=A;s<O[0].length;s++)M[I][s-A]=O[I][s];return M},det:function d(s){if(s.length===2)return s[0][0]*s[1][1]-s[0][1]*s[1][0];for(var m=0,A=0;A<s.length;A++){for(var L=[],O=1;O<s.length;O++){L[O-1]=[];for(var M=0;M<s.length;M++)M<A?L[O-1][M]=s[O][M]:M>A&&(L[O-1][M-1]=s[O][M])}var I=A%2?-1:1;m+=d(L)*s[0][A]*I}return m},gauss_elimination:function(d,s){var m,A,L,O,M=0,I=0,D=d.length,W=d[0].length,Z=1,le=0,me=[];for(m=(d=l.aug(d,s))[0].length,M=0;M<D;M++){for(A=d[M][M],I=M,O=M+1;O<W;O++)A<v.abs(d[O][M])&&(A=d[O][M],I=O);if(I!=M)for(O=0;O<m;O++)L=d[M][O],d[M][O]=d[I][O],d[I][O]=L;for(I=M+1;I<D;I++)for(Z=d[I][M]/d[M][M],O=M;O<m;O++)d[I][O]=d[I][O]-Z*d[M][O]}for(M=D-1;M>=0;M--){for(le=0,I=M+1;I<=D-1;I++)le+=me[I]*d[M][I];me[M]=(d[M][m-1]-le)/d[M][M]}return me},gauss_jordan:function(d,s){var m,A,L,O=l.aug(d,s),M=O.length,I=O[0].length,D=0;for(A=0;A<M;A++){var W=A;for(L=A+1;L<M;L++)v.abs(O[L][A])>v.abs(O[W][A])&&(W=L);var Z=O[A];for(O[A]=O[W],O[W]=Z,L=A+1;L<M;L++)for(D=O[L][A]/O[A][A],m=A;m<I;m++)O[L][m]-=O[A][m]*D}for(A=M-1;A>=0;A--){for(D=O[A][A],L=0;L<A;L++)for(m=I-1;m>A-1;m--)O[L][m]-=O[A][m]*O[L][A]/D;for(O[A][A]/=D,m=M;m<I;m++)O[A][m]/=D}return O},triaUpSolve:function(d,s){var m,A=d[0].length,L=l.zeros(1,A)[0],O=!1;return s[0].length!=null&&(s=s.map((function(M){return M[0]})),O=!0),l.arange(A-1,-1,-1).forEach((function(M){m=l.arange(M+1,A).map((function(I){return L[I]*d[M][I]})),L[M]=(s[M]-l.sum(m))/d[M][M]})),O?L.map((function(M){return[M]})):L},triaLowSolve:function(d,s){var m,A=d[0].length,L=l.zeros(1,A)[0],O=!1;return s[0].length!=null&&(s=s.map((function(M){return M[0]})),O=!0),l.arange(A).forEach((function(M){m=l.arange(M).map((function(I){return d[M][I]*L[I]})),L[M]=(s[M]-l.sum(m))/d[M][M]})),O?L.map((function(M){return[M]})):L},lu:function(d){var s,m=d.length,A=l.identity(m),L=l.zeros(d.length,d[0].length);return l.arange(m).forEach((function(O){L[0][O]=d[0][O]})),l.arange(1,m).forEach((function(O){l.arange(O).forEach((function(M){s=l.arange(M).map((function(I){return A[O][I]*L[I][M]})),A[O][M]=(d[O][M]-l.sum(s))/L[M][M]})),l.arange(O,m).forEach((function(M){s=l.arange(O).map((function(I){return A[O][I]*L[I][M]})),L[O][M]=d[s.length][M]-l.sum(s)}))})),[A,L]},cholesky:function(d){var s,m=d.length,A=l.zeros(d.length,d[0].length);return l.arange(m).forEach((function(L){s=l.arange(L).map((function(O){return v.pow(A[L][O],2)})),A[L][L]=v.sqrt(d[L][L]-l.sum(s)),l.arange(L+1,m).forEach((function(O){s=l.arange(L).map((function(M){return A[L][M]*A[O][M]})),A[O][L]=(d[L][O]-l.sum(s))/A[L][L]}))})),A},gauss_jacobi:function(d,s,m,A){for(var L,O,M,I,D=0,W=0,Z=d.length,le=[],me=[],q=[];D<Z;D++)for(le[D]=[],me[D]=[],q[D]=[],W=0;W<Z;W++)D>W?(le[D][W]=d[D][W],me[D][W]=q[D][W]=0):D<W?(me[D][W]=d[D][W],le[D][W]=q[D][W]=0):(q[D][W]=d[D][W],le[D][W]=me[D][W]=0);for(M=l.multiply(l.multiply(l.inv(q),l.add(le,me)),-1),O=l.multiply(l.inv(q),s),L=m,I=l.add(l.multiply(M,m),O),D=2;v.abs(l.norm(l.subtract(I,L)))>A;)L=I,I=l.add(l.multiply(M,L),O),D++;return I},gauss_seidel:function(d,s,m,A){for(var L,O,M,I,D,W=0,Z=d.length,le=[],me=[],q=[];W<Z;W++)for(le[W]=[],me[W]=[],q[W]=[],L=0;L<Z;L++)W>L?(le[W][L]=d[W][L],me[W][L]=q[W][L]=0):W<L?(me[W][L]=d[W][L],le[W][L]=q[W][L]=0):(q[W][L]=d[W][L],le[W][L]=me[W][L]=0);for(I=l.multiply(l.multiply(l.inv(l.add(q,le)),me),-1),M=l.multiply(l.inv(l.add(q,le)),s),O=m,D=l.add(l.multiply(I,m),M),W=2;v.abs(l.norm(l.subtract(D,O)))>A;)O=D,D=l.add(l.multiply(I,O),M),W+=1;return D},SOR:function(d,s,m,A,L){for(var O,M,I,D,W,Z=0,le=d.length,me=[],q=[],oe=[];Z<le;Z++)for(me[Z]=[],q[Z]=[],oe[Z]=[],O=0;O<le;O++)Z>O?(me[Z][O]=d[Z][O],q[Z][O]=oe[Z][O]=0):Z<O?(q[Z][O]=d[Z][O],me[Z][O]=oe[Z][O]=0):(oe[Z][O]=d[Z][O],me[Z][O]=q[Z][O]=0);for(D=l.multiply(l.inv(l.add(oe,l.multiply(me,L))),l.subtract(l.multiply(oe,1-L),l.multiply(q,L))),I=l.multiply(l.multiply(l.inv(l.add(oe,l.multiply(me,L))),s),L),M=m,W=l.add(l.multiply(D,m),I),Z=2;v.abs(l.norm(l.subtract(W,M)))>A;)M=W,W=l.add(l.multiply(D,M),I),Z++;return W},householder:function(d){for(var s,m,A,L,O=d.length,M=d[0].length,I=0,D=[],W=[];I<O-1;I++){for(s=0,L=I+1;L<M;L++)s+=d[L][I]*d[L][I];for(s=(d[I+1][I]>0?-1:1)*v.sqrt(s),m=v.sqrt((s*s-d[I+1][I]*s)/2),(D=l.zeros(O,1))[I+1][0]=(d[I+1][I]-s)/(2*m),A=I+2;A<O;A++)D[A][0]=d[A][I]/(2*m);W=l.subtract(l.identity(O,M),l.multiply(l.multiply(D,l.transpose(D)),2)),d=l.multiply(W,l.multiply(d,W))}return d},QR:(S=l.sum,C=l.arange,function(d){var s,m,A,L=d.length,O=d[0].length,M=l.zeros(O,O);for(d=l.copy(d),m=0;m<O;m++){for(M[m][m]=v.sqrt(S(C(L).map((function(I){return d[I][m]*d[I][m]})))),s=0;s<L;s++)d[s][m]=d[s][m]/M[m][m];for(A=m+1;A<O;A++)for(M[m][A]=S(C(L).map((function(I){return d[I][m]*d[I][A]}))),s=0;s<L;s++)d[s][A]=d[s][A]-d[s][m]*M[m][A]}return[d,M]}),lstsq:function(d,s){var m=!1;s[0].length===void 0&&(s=s.map((function(le){return[le]})),m=!0);var A=l.QR(d),L=A[0],O=A[1],M=d[0].length,I=l.slice(L,{col:{end:M}}),D=(function(le){var me=(le=l.copy(le)).length,q=l.identity(me);return l.arange(me-1,-1,-1).forEach((function(oe){l.sliceAssign(q,{row:oe},l.divide(l.slice(q,{row:oe}),le[oe][oe])),l.sliceAssign(le,{row:oe},l.divide(l.slice(le,{row:oe}),le[oe][oe])),l.arange(oe).forEach((function(be){var se=l.multiply(le[be][oe],-1),ie=l.slice(le,{row:be}),Ae=l.multiply(l.slice(le,{row:oe}),se);l.sliceAssign(le,{row:be},l.add(ie,Ae));var ae=l.slice(q,{row:be}),je=l.multiply(l.slice(q,{row:oe}),se);l.sliceAssign(q,{row:be},l.add(ae,je))}))})),q})(l.slice(O,{row:{end:M}})),W=l.transpose(I);W[0].length===void 0&&(W=[W]);var Z=l.multiply(l.multiply(D,W),s);return Z.length===void 0&&(Z=[[Z]]),m?Z.map((function(le){return le[0]})):Z},jacobi:function(d){for(var s,m,A,L,O,M,I,D=1,W=d.length,Z=l.identity(W,W),le=[];D===1;){for(O=d[0][1],A=0,L=1,s=0;s<W;s++)for(m=0;m<W;m++)s!=m&&O<v.abs(d[s][m])&&(O=v.abs(d[s][m]),A=s,L=m);for(M=d[A][A]===d[L][L]?d[A][L]>0?v.PI/4:-v.PI/4:v.atan(2*d[A][L]/(d[A][A]-d[L][L]))/2,(I=l.identity(W,W))[A][A]=v.cos(M),I[A][L]=-v.sin(M),I[L][A]=v.sin(M),I[L][L]=v.cos(M),Z=l.multiply(Z,I),d=l.multiply(l.multiply(l.inv(I),d),I),D=0,s=1;s<W;s++)for(m=1;m<W;m++)s!=m&&v.abs(d[s][m])>.001&&(D=1)}for(s=0;s<W;s++)le.push(d[s][s]);return[Z,le]},rungekutta:function(d,s,m,A,L,O){var M,I,D;if(O===2)for(;A<=m;)L+=((M=s*d(A,L))+(I=s*d(A+s,L+M)))/2,A+=s;if(O===4)for(;A<=m;)L+=((M=s*d(A,L))+2*(I=s*d(A+s/2,L+M/2))+2*(D=s*d(A+s/2,L+I/2))+s*d(A+s,L+D))/6,A+=s;return L},romberg:function(d,s,m,A){for(var L,O,M,I,D,W=0,Z=(m-s)/2,le=[],me=[],q=[];W<A/2;){for(D=d(s),M=s,I=0;M<=m;M+=Z,I++)le[I]=M;for(L=le.length,M=1;M<L-1;M++)D+=(M%2!=0?4:2)*d(le[M]);D=Z/3*(D+d(m)),q[W]=D,Z/=2,W++}for(O=q.length,L=1;O!==1;){for(M=0;M<O-1;M++)me[M]=(v.pow(4,L)*q[M+1]-q[M])/(v.pow(4,L)-1);O=me.length,q=me,me=[],L++}return q},richardson:function(d,s,m,A){function L(oe,be){for(var se,ie=0,Ae=oe.length;ie<Ae;ie++)oe[ie]===be&&(se=ie);return se}for(var O,M,I,D,W,Z=v.abs(m-d[L(d,m)+1]),le=0,me=[],q=[];A>=Z;)O=L(d,m+A),M=L(d,m),me[le]=(s[O]-2*s[M]+s[2*M-O])/(A*A),A/=2,le++;for(D=me.length,I=1;D!=1;){for(W=0;W<D-1;W++)q[W]=(v.pow(4,I)*me[W+1]-me[W])/(v.pow(4,I)-1);D=q.length,me=q,q=[],I++}return me},simpson:function(d,s,m,A){for(var L,O=(m-s)/A,M=d(s),I=[],D=s,W=0,Z=1;D<=m;D+=O,W++)I[W]=D;for(L=I.length;Z<L-1;Z++)M+=(Z%2!=0?4:2)*d(I[Z]);return O/3*(M+d(m))},hermite:function(d,s,m,A){for(var L,O=d.length,M=0,I=0,D=[],W=[],Z=[],le=[];I<O;I++){for(D[I]=1,L=0;L<O;L++)I!=L&&(D[I]*=(A-d[L])/(d[I]-d[L]));for(W[I]=0,L=0;L<O;L++)I!=L&&(W[I]+=1/(d[I]-d[L]));Z[I]=(1-2*(A-d[I])*W[I])*(D[I]*D[I]),le[I]=(A-d[I])*(D[I]*D[I]),M+=Z[I]*s[I]+le[I]*m[I]}return M},lagrange:function(d,s,m){for(var A,L,O=0,M=0,I=d.length;M<I;M++){for(L=s[M],A=0;A<I;A++)M!=A&&(L*=(m-d[A])/(d[M]-d[A]));O+=L}return O},cubic_spline:function(d,s,m){for(var A,L,O=d.length,M=0,I=[],D=[],W=[],Z=[],le=[],me=[];M<O-1;M++)Z[M]=d[M+1]-d[M];for(W[0]=0,M=1;M<O-1;M++)W[M]=3/Z[M]*(s[M+1]-s[M])-3/Z[M-1]*(s[M]-s[M-1]);for(M=1;M<O-1;M++)I[M]=[],D[M]=[],I[M][M-1]=Z[M-1],I[M][M]=2*(Z[M-1]+Z[M]),I[M][M+1]=Z[M],D[M][0]=W[M];for(L=l.multiply(l.inv(I),D),A=0;A<O-1;A++)le[A]=(s[A+1]-s[A])/Z[A]-Z[A]*(L[A+1][0]+2*L[A][0])/3,me[A]=(L[A+1][0]-L[A][0])/(3*Z[A]);for(A=0;A<O&&!(d[A]>m);A++);return s[A-=1]+(m-d[A])*le[A]+l.sq(m-d[A])*L[A]+(m-d[A])*l.sq(m-d[A])*me[A]},gauss_quadrature:function(){throw new Error("gauss_quadrature not yet implemented")},PCA:function(d){var s,m,A,L,O,M=d.length,I=d[0].length,D=0,W=[],Z=[],le=[],me=[],q=[],oe=[],be=[];for(D=0;D<M;D++)W[D]=l.sum(d[D])/I;for(D=0;D<I;D++)for(q[D]=[],s=0;s<M;s++)q[D][s]=d[s][D]-W[s];for(q=l.transpose(q),D=0;D<M;D++)for(oe[D]=[],s=0;s<M;s++)oe[D][s]=l.dot([q[D]],[q[s]])/(I-1);for(O=(A=l.jacobi(oe))[0],Z=A[1],be=l.transpose(O),D=0;D<Z.length;D++)for(s=D;s<Z.length;s++)Z[D]<Z[s]&&(m=Z[D],Z[D]=Z[s],Z[s]=m,le=be[D],be[D]=be[s],be[s]=le);for(L=l.transpose(q),D=0;D<M;D++)for(me[D]=[],s=0;s<L.length;s++)me[D][s]=l.dot([be[D]],[L[s]]);return[d,Z,be,me]}}),(function(d){for(var s=0;s<d.length;s++)(function(m){l.fn[m]=function(A,L){var O=this;return L?(setTimeout((function(){L.call(O,l.fn[m].call(O,A))}),15),this):typeof l[m](this,A)=="number"?l[m](this,A):l(l[m](this,A))}})(d[s])})("add divide multiply subtract dot pow exp log abs norm angle".split(" "))})(b,Math),(function(l,v){var S=[].slice,C=l.utils.isNumber,h=l.utils.isArray;function a(g,d,s,m){if(g>1||s>1||g<=0||s<=0)throw new Error("Proportions should be greater than 0 and less than 1");var A=(g*d+s*m)/(d+m);return(g-s)/v.sqrt(A*(1-A)*(1/d+1/m))}l.extend({zscore:function(){var g=S.call(arguments);return C(g[1])?(g[0]-g[1])/g[2]:(g[0]-l.mean(g[1]))/l.stdev(g[1],g[2])},ztest:function(){var g,d=S.call(arguments);return h(d[1])?(g=l.zscore(d[0],d[1],d[3]),d[2]===1?l.normal.cdf(-v.abs(g),0,1):2*l.normal.cdf(-v.abs(g),0,1)):d.length>2?(g=l.zscore(d[0],d[1],d[2]),d[3]===1?l.normal.cdf(-v.abs(g),0,1):2*l.normal.cdf(-v.abs(g),0,1)):(g=d[0],d[1]===1?l.normal.cdf(-v.abs(g),0,1):2*l.normal.cdf(-v.abs(g),0,1))}}),l.extend(l.fn,{zscore:function(g,d){return(g-this.mean())/this.stdev(d)},ztest:function(g,d,s){var m=v.abs(this.zscore(g,s));return d===1?l.normal.cdf(-m,0,1):2*l.normal.cdf(-m,0,1)}}),l.extend({tscore:function(){var g=S.call(arguments);return g.length===4?(g[0]-g[1])/(g[2]/v.sqrt(g[3])):(g[0]-l.mean(g[1]))/(l.stdev(g[1],!0)/v.sqrt(g[1].length))},ttest:function(){var g,d=S.call(arguments);return d.length===5?(g=v.abs(l.tscore(d[0],d[1],d[2],d[3])),d[4]===1?l.studentt.cdf(-g,d[3]-1):2*l.studentt.cdf(-g,d[3]-1)):C(d[1])?(g=v.abs(d[0]),d[2]==1?l.studentt.cdf(-g,d[1]-1):2*l.studentt.cdf(-g,d[1]-1)):(g=v.abs(l.tscore(d[0],d[1])),d[2]==1?l.studentt.cdf(-g,d[1].length-1):2*l.studentt.cdf(-g,d[1].length-1))}}),l.extend(l.fn,{tscore:function(g){return(g-this.mean())/(this.stdev(!0)/v.sqrt(this.cols()))},ttest:function(g,d){return d===1?1-l.studentt.cdf(v.abs(this.tscore(g)),this.cols()-1):2*l.studentt.cdf(-v.abs(this.tscore(g)),this.cols()-1)}}),l.extend({anovafscore:function(){var g,d,s,m,A,L,O,M,I=S.call(arguments);if(I.length===1){for(A=new Array(I[0].length),O=0;O<I[0].length;O++)A[O]=I[0][O];I=A}for(d=new Array,O=0;O<I.length;O++)d=d.concat(I[O]);for(s=l.mean(d),g=0,O=0;O<I.length;O++)g+=I[O].length*v.pow(l.mean(I[O])-s,2);for(g/=I.length-1,L=0,O=0;O<I.length;O++)for(m=l.mean(I[O]),M=0;M<I[O].length;M++)L+=v.pow(I[O][M]-m,2);return g/(L/(d.length-I.length))},anovaftest:function(){var g,d,s,m,A=S.call(arguments);if(C(A[0]))return 1-l.centralF.cdf(A[0],A[1],A[2]);var L=l.anovafscore(A);for(g=A.length-1,s=0,m=0;m<A.length;m++)s+=A[m].length;return d=s-g-1,1-l.centralF.cdf(L,g,d)},ftest:function(g,d,s){return 1-l.centralF.cdf(g,d,s)}}),l.extend(l.fn,{anovafscore:function(){return l.anovafscore(this.toArray())},anovaftes:function(){var g,d=0;for(g=0;g<this.length;g++)d+=this[g].length;return l.ftest(this.anovafscore(),this.length-1,d-this.length)}}),l.extend({qscore:function(){var g,d,s,m,A,L=S.call(arguments);return C(L[0])?(g=L[0],d=L[1],s=L[2],m=L[3],A=L[4]):(g=l.mean(L[0]),d=l.mean(L[1]),s=L[0].length,m=L[1].length,A=L[2]),v.abs(g-d)/(A*v.sqrt((1/s+1/m)/2))},qtest:function(){var g,d=S.call(arguments);d.length===3?(g=d[0],d=d.slice(1)):d.length===7?(g=l.qscore(d[0],d[1],d[2],d[3],d[4]),d=d.slice(5)):(g=l.qscore(d[0],d[1],d[2]),d=d.slice(3));var s=d[0],m=d[1];return 1-l.tukey.cdf(g,m,s-m)},tukeyhsd:function(g){for(var d=l.pooledstdev(g),s=g.map((function(I){return l.mean(I)})),m=g.reduce((function(I,D){return I+D.length}),0),A=[],L=0;L<g.length;++L)for(var O=L+1;O<g.length;++O){var M=l.qtest(s[L],s[O],g[L].length,g[O].length,d,m,g.length);A.push([[L,O],M])}return A}}),l.extend({normalci:function(){var g,d=S.call(arguments),s=new Array(2);return g=d.length===4?v.abs(l.normal.inv(d[1]/2,0,1)*d[2]/v.sqrt(d[3])):v.abs(l.normal.inv(d[1]/2,0,1)*l.stdev(d[2])/v.sqrt(d[2].length)),s[0]=d[0]-g,s[1]=d[0]+g,s},tci:function(){var g,d=S.call(arguments),s=new Array(2);return g=d.length===4?v.abs(l.studentt.inv(d[1]/2,d[3]-1)*d[2]/v.sqrt(d[3])):v.abs(l.studentt.inv(d[1]/2,d[2].length-1)*l.stdev(d[2],!0)/v.sqrt(d[2].length)),s[0]=d[0]-g,s[1]=d[0]+g,s},significant:function(g,d){return g<d}}),l.extend(l.fn,{normalci:function(g,d){return l.normalci(g,d,this.toArray())},tci:function(g,d){return l.tci(g,d,this.toArray())}}),l.extend(l.fn,{oneSidedDifferenceOfProportions:function(g,d,s,m){var A=a(g,d,s,m);return l.ztest(A,1)},twoSidedDifferenceOfProportions:function(g,d,s,m){var A=a(g,d,s,m);return l.ztest(A,2)}})})(b,Math),b.models=(function(){function l(S,C){var h=S.length,a=C[0].length-1,g=h-a-1,d=b.lstsq(C,S),s=b.multiply(C,d.map((function(I){return[I]}))).map((function(I){return I[0]})),m=b.subtract(S,s),A=b.mean(S),L=b.sum(s.map((function(I){return Math.pow(I-A,2)}))),O=b.sum(S.map((function(I,D){return Math.pow(I-s[D],2)}))),M=L+O;return{exog:C,endog:S,nobs:h,df_model:a,df_resid:g,coef:d,predict:s,resid:m,ybar:A,SST:M,SSE:L,SSR:O,R2:L/M}}function v(S){var C,h,a=(C=S.exog,h=C[0].length,b.arange(h).map((function(O){var M=b.arange(h).filter((function(I){return I!==O}));return l(b.col(C,O).map((function(I){return I[0]})),b.col(C,M))}))),g=Math.sqrt(S.SSR/S.df_resid),d=a.map((function(O){var M=O.SST,I=O.R2;return g/Math.sqrt(M*(1-I))})),s=S.coef.map((function(O,M){return(O-0)/d[M]})),m=s.map((function(O){var M=b.studentt.cdf(O,S.df_resid);return 2*(M>.5?1-M:M)})),A=b.studentt.inv(.975,S.df_resid),L=S.coef.map((function(O,M){var I=A*d[M];return[O-I,O+I]}));return{se:d,t:s,p:m,sigmaHat:g,interval95:L}}return{ols:function(S,C){var h=l(S,C),a=v(h),g=(function(s){var m,A,L,O=s.R2/s.df_model/((1-s.R2)/s.df_resid);return{F_statistic:O,pvalue:1-(m=O,A=s.df_model,L=s.df_resid,b.beta.cdf(m/(L/A+m),A/2,L/2))}})(h),d=1-(1-h.R2)*((h.nobs-1)/h.df_resid);return h.t=a,h.f=g,h.adjust_R2=d,h}}})(),b.extend({buildxmatrix:function(){for(var l=new Array(arguments.length),v=0;v<arguments.length;v++)l[v]=[1].concat(arguments[v]);return b(l)},builddxmatrix:function(){for(var l=new Array(arguments[0].length),v=0;v<arguments[0].length;v++)l[v]=[1].concat(arguments[0][v]);return b(l)},buildjxmatrix:function(l){for(var v=new Array(l.length),S=0;S<l.length;S++)v[S]=l[S];return b.builddxmatrix(v)},buildymatrix:function(l){return b(l).transpose()},buildjymatrix:function(l){return l.transpose()},matrixmult:function(l,v){var S,C,h,a,g;if(l.cols()==v.rows()){if(v.rows()>1){for(a=[],S=0;S<l.rows();S++)for(a[S]=[],C=0;C<v.cols();C++){for(g=0,h=0;h<l.cols();h++)g+=l.toArray()[S][h]*v.toArray()[h][C];a[S][C]=g}return b(a)}for(a=[],S=0;S<l.rows();S++)for(a[S]=[],C=0;C<v.cols();C++){for(g=0,h=0;h<l.cols();h++)g+=l.toArray()[S][h]*v.toArray()[C];a[S][C]=g}return b(a)}},regress:function(l,v){var S=b.xtranspxinv(l),C=l.transpose(),h=b.matrixmult(b(S),C);return b.matrixmult(h,v)},regresst:function(l,v,S){var C=b.regress(l,v),h={anova:{}},a=b.jMatYBar(l,C);h.yBar=a;var g=v.mean();h.anova.residuals=b.residuals(v,a),h.anova.ssr=b.ssr(a,g),h.anova.msr=h.anova.ssr/(l[0].length-1),h.anova.sse=b.sse(v,a),h.anova.mse=h.anova.sse/(v.length-(l[0].length-1)-1),h.anova.sst=b.sst(v,g),h.anova.mst=h.anova.sst/(v.length-1),h.anova.r2=1-h.anova.sse/h.anova.sst,h.anova.r2<0&&(h.anova.r2=0),h.anova.fratio=h.anova.msr/h.anova.mse,h.anova.pvalue=b.anovaftest(h.anova.fratio,l[0].length-1,v.length-(l[0].length-1)-1),h.anova.rmse=Math.sqrt(h.anova.mse),h.anova.r2adj=1-h.anova.mse/h.anova.mst,h.anova.r2adj<0&&(h.anova.r2adj=0),h.stats=new Array(l[0].length);for(var d,s,m,A=b.xtranspxinv(l),L=0;L<C.length;L++)d=Math.sqrt(h.anova.mse*Math.abs(A[L][L])),s=Math.abs(C[L]/d),m=b.ttest(s,v.length-l[0].length-1,S),h.stats[L]=[C[L],d,s,m];return h.regress=C,h},xtranspx:function(l){return b.matrixmult(l.transpose(),l)},xtranspxinv:function(l){var v=b.matrixmult(l.transpose(),l);return b.inv(v)},jMatYBar:function(l,v){var S=b.matrixmult(l,v);return new b(S)},residuals:function(l,v){return b.matrixsubtract(l,v)},ssr:function(l,v){for(var S=0,C=0;C<l.length;C++)S+=Math.pow(l[C]-v,2);return S},sse:function(l,v){for(var S=0,C=0;C<l.length;C++)S+=Math.pow(l[C]-v[C],2);return S},sst:function(l,v){for(var S=0,C=0;C<l.length;C++)S+=Math.pow(l[C]-v,2);return S},matrixsubtract:function(l,v){for(var S=new Array(l.length),C=0;C<l.length;C++){S[C]=new Array(l[C].length);for(var h=0;h<l[C].length;h++)S[C][h]=l[C][h]-v[C][h]}return b(S)}}),b.jStat=b,b)},960:function(H,b,l){let v=l(592);H.exports=(function(S){function C(L,O){let M=O.split("."),I=L;for(let D of M){if(I==null)return;I=I[D]}return I}for(let L=0;L<Object.keys(v).length;L++){let O,M=Object.keys(v)[L],I=[];if(typeof v[M]=="object"){I=Object.keys(v[M]),O=Object.values(v[M]);for(let D=0;D<O.length;D++)if(typeof O[D]=="object"){let W=I[D];v[M][W]&&(I=[...I,...Object.keys(v[M][W]).map((Z=>W+"."+Z))],I.splice(I.indexOf(W),1))}}if(I.length<1)S[M]=v[M];else for(let D=0;D<I.length;D++)typeof C(v[M],I[D])=="function"&&(S[M]=C(v[M],I[D]))}let h=function(L){return typeof L=="number"&&(L=parseInt(L)),L},a=null,g=null,d=null;S.TABLE=function(){return d},S.COLUMN=S.COL=function(){return d.tracking&&d.tracking.push(A.getColumnNameFromCoords(h(a),h(g))),h(a)+1},S.ROW=function(){return d.tracking&&d.tracking.push(A.getColumnNameFromCoords(h(a),h(g))),h(g)+1},S.CELL=function(){return A.getColumnNameFromCoords(a,g)},S.VALUE=function(L,O,M){return d.getValueFromCoords(h(L)-1,h(O)-1,M)},S.THISROWCELL=function(L){return d.getValueFromCoords(h(L)-1,h(g))};let s=function(L,O){for(let M=0;M<L.length;M++){let I=A.getTokensFromRange(L[M]);O=O.replace(L[M],"["+I.join(",")+"]")}return O},m=function(L){return typeof L=="string"&&(L=L.trim()),!isNaN(L)&&L!==null&&L!==""},A=function(L,O,M,I,D){d=D,a=M,g=I;let W="",Z={};if(O)if(O.size){let q,oe=null;O.forEach((function(be,se){q=se.replace(/!/g,"."),q.indexOf(".")!==-1&&(q=q.split("."),Z[q[0]]=!0)})),q=Object.keys(Z);for(let be=0;be<q.length;be++)W+="var "+q[be]+" = {};";O.forEach((function(be,se){q=se.replace(/!/g,"."),be===null||m(be)||(oe=be.match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g),oe&&oe.length&&(be=updateRanges(oe,be))),q.indexOf(".")>0?W+=q+" = "+O.get(se)+`;
`:W+="var "+q+" = "+be+`;
`}))}else{let q=Object.keys(O);if(q.length){let oe,be={};for(let se=0;se<q.length;se++)if(oe=q[se].replace(/\!/g,"."),oe.indexOf(".")>0){let ie=ie.split(".");be[ie[0]]={}}oe=Object.keys(be);for(let se=0;se<oe.length;se++)W+="var "+oe[se]+" = {};";for(let se=0;se<q.length;se++){if(oe=q[se].replace(/!/g,"."),O[q[se]]!==null&&!m(O[q[se]])){let ie=O[q[se]].match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);ie&&ie.length&&(O[q[se]]=s(ie,O[q[se]]))}oe.indexOf(".")>0?W+=oe+" = "+O[q[se]]+`;
`:W+="var "+oe+" = "+O[q[se]]+`;
`}}}let le=(L=(function(q,oe){let be="",se=0,ie=["=","!",">","<"];for(let Ae=0;Ae<q.length;Ae++)q[Ae]==='"'&&(se=se===0?1:0),se===1?be+=q[Ae]:(be+=q[Ae].toUpperCase(),oe===!0&&Ae>0&&q[Ae]==="="&&ie.indexOf(q[Ae-1])===-1&&ie.indexOf(q[Ae+1])===-1&&(be+="="));return be=be.replace(/\^/g,"**"),be=be.replace(/<>/g,"!="),be=be.replace(/&/g,"+"),be=be.replace(/\$/g,""),be})(L=(L=L.replace(/\$/g,"")).replace(/!/g,"."),!0)).match(/(('.*?'!)|(\w*!))?(\$?[A-Z]+\$?[0-9]*):(\$?[A-Z]+\$?[0-9]*)?/g);le&&le.length&&(L=s(le,L));let me=new Function(W+"; return "+L)();return me===null&&(me=0),me};return A.getColumnNameFromCoords=function(L,O){return M=parseInt(L),I="",M>701?(I+=String.fromCharCode(64+parseInt(M/676)),I+=String.fromCharCode(64+parseInt(M%676/26))):M>25&&(I+=String.fromCharCode(64+parseInt(M/26))),I+String.fromCharCode(65+M%26)+(parseInt(O)+1);var M,I},A.getCoordsFromColumnName=function(L){var O=/^[a-zA-Z]+/.exec(L);if(O){for(var M=0,I=0;I<O[0].length;I++)M+=parseInt(O[0].charCodeAt(I)-64)*Math.pow(26,O[0].length-1-I);--M<0&&(M=0);var D=parseInt(/[0-9]+$/.exec(L))||null;return D>0&&D--,[M,D]}},A.getRangeFromTokens=function(L){L=L.filter((function(D){return D!="#REF!"}));for(var O="",M="",I=0;I<L.length;I++)L[I].indexOf(".")>=0?O=".":L[I].indexOf("!")>=0&&(O="!"),O&&(M=L[I].split(O),L[I]=M[1],M=M[0]+O);return L.sort((function(D,W){var Z=Helpers.getCoordsFromColumnName(D),le=Helpers.getCoordsFromColumnName(W);return Z[1]>le[1]?1:Z[1]<le[1]?-1:Z[0]>le[0]?1:Z[0]<le[0]?-1:0})),L.length?M+(L[0]+":")+L[L.length-1]:"#REF!"},A.getTokensFromRange=function(L){if(L.indexOf(".")>0){var O=L.split(".");L=O[1],O=O[0]+"."}else L.indexOf("!")>0?(O=L.split("!"),L=O[1],O=O[0]+"!"):O="";L=L.split(":");var M=A.getCoordsFromColumnName(L[0]),I=A.getCoordsFromColumnName(L[1]);if(M[0]<=I[0])var D=M[0],W=I[0];else D=I[0],W=M[0];if(M[1]===null&&I[1]==null)for(var Z=null,le=null,me=Object.keys(vars),q=0;q<me.length;q++){var oe=A.getCoordsFromColumnName(me[q]);oe[0]===M[0]&&(Z===null||oe[1]<Z)&&(Z=oe[1]),oe[0]===I[0]&&(le===null||oe[1]>le)&&(le=oe[1])}else M[1]<=I[1]?(Z=M[1],le=I[1]):(Z=I[1],le=M[1]);for(var be=[],se=Z;se<=le;se++){var ie=[];for(q=D;q<=W;q++)ie.push(O+A.getColumnNameFromCoords(q,se));be.push(ie)}return be},A.setFormula=function(L){let O=Object.keys(L);for(let M=0;M<O.length;M++)typeof L[O[M]]=="function"&&(S[O[M]]=L[O[M]])},A.basic=!0,A})(typeof window>"u"?l.g:window)},592:function(H,b,l){"use strict";var v=l(162),S=l(765);let C=new Error("#NULL!"),h=new Error("#DIV/0!"),a=new Error("#VALUE!"),g=new Error("#REF!"),d=new Error("#NAME?"),s=new Error("#NUM!"),m=new Error("#N/A"),A=new Error("#ERROR!"),L=new Error("#GETTING_DATA");var O=Object.freeze({__proto__:null,data:L,div0:h,error:A,na:m,name:d,nil:C,num:s,ref:g,value:a});function M(e){let t=[];return I(e,(u=>{t.push(u)})),t}function I(e,t){let u=-1,w=e.length;for(;++u<w&&t(e[u],u,e)!==!1;);return e}function D(e){let t,u=e.length;for(;u--;)if(t=e[u],typeof t!="number")if(t!==!0)if(t!==!1){if(typeof t=="string"){let w=U(t);e[u]=w instanceof Error?0:w}}else e[u]=0;else e[u]=1;return e}function W(e,t){if(!e)return a;e.every((N=>Array.isArray(N)))&&e.length!==0||(e=[[...e]]),e.map(((N,V)=>{N.map(((K,ce)=>{K||(e[V][ce]=0)}))}));let u=e.reduce(((N,V,K)=>V.length>e[N].length?K:N),0),w=e[u].length;return e.map((N=>[...N,...Array(w-N.length).fill(t||0)]))}function Z(){let e;if(arguments.length===1){let u=arguments[0];e=(t=u)!=null&&typeof t.length=="number"&&typeof t!="string"?M.apply(null,arguments):[u]}else e=Array.from(arguments);for(var t;!me(e);)e=le(e);return e}function le(e){return e&&e.reduce?e.reduce(((t,u)=>{let w=Array.isArray(t),N=Array.isArray(u);return w&&N?t.concat(u):w?(t.push(u),t):N?[t].concat(u):[t,u]})):[e]}function me(e){if(!e)return!1;for(let t=0;t<e.length;++t)if(Array.isArray(e[t]))return!1;return!0}function q(e,t){return t=t||1,e&&typeof e.slice=="function"?e.slice(t):e}function oe(e){return e?e[0].map(((t,u)=>e.map((w=>w[u])))):a}function be(e,t){let u=null;return I(e,((w,N)=>{if(w[0]===t)return u=N,!1})),u??a}function se(){for(let e=0;e<arguments.length;e++)if(arguments[e]instanceof Error)return arguments[e]}function ie(){let e=arguments.length;for(;e--;)if(arguments[e]instanceof Error)return!0;return!1}function Ae(e){return Math.round(e*1e14)/1e14}function ae(){return Z.apply(null,arguments).filter((e=>typeof e=="number"))}function je(e){if(typeof e=="boolean"||e instanceof Error)return e;if(typeof e=="number")return e!==0;if(typeof e=="string"){let t=e.toUpperCase();if(t==="TRUE")return!0;if(t==="FALSE")return!1}return e instanceof Date&&!isNaN(e)||a}function Ie(e){if(!isNaN(e)){if(e instanceof Date)return new Date(e);let t=parseFloat(e);return t<0||t>=2958466?s:(function(u){u<60&&(u+=1);let w=Math.floor(u-25569),N=new Date(86400*w*1e3),V=u-Math.floor(u)+1e-7,K=Math.floor(86400*V),ce=K%60;K-=ce;let Ce=Math.floor(K/3600),Be=Math.floor(K/60)%60,Ze=N.getUTCDate(),qe=N.getUTCMonth();return u>=60&&u<61&&(Ze=29,qe=1),new Date(N.getUTCFullYear(),qe,Ze,Ce,Be,ce)})(t)}return typeof e!="string"||(e=/(\d{4})-(\d\d?)-(\d\d?)$/.test(e)?new Date(e+"T00:00:00.000"):new Date(e),isNaN(e))?a:e}function Pe(e){let t,u=e.length;for(;u--;){if(t=Ie(e[u]),t===a)return t;e[u]=t}return e}function U(e){return e instanceof Error?e:e==null?0:(typeof e=="boolean"&&(e=+e),isNaN(e)||e===""?a:parseFloat(e))}function ke(e){let t,u;if(!e||(t=e.length)===0)return a;for(;t--;){if(e[t]instanceof Error)return e[t];if(u=U(e[t]),u instanceof Error)return u;e[t]=u}return e}function ze(e){return e instanceof Error?e:e==null?"":e.toString()}function Je(){let e=arguments.length;for(;e--;)if(typeof arguments[e]=="string")return!0;return!1}function Te(e){return e!=null}let xe="=",Ne=[">",">=","<","<=","=","<>"],Re="operator",Ue="literal",_e=[Re,Ue],Ge=Re,He=Ue;function Xe(e,t){if(_e.indexOf(t)===-1)throw new Error("Unsupported token type: "+t);return{value:e,type:t}}function dt(e){return(function(t){let u="",w=[];for(let N=0;N<t.length;N++){let V=t[N];N===0&&Ne.indexOf(V)>=0?w.push(Xe(V,Ge)):u+=V}return u.length>0&&w.push(Xe((function(N){return typeof N!="string"||/^\d+(\.\d+)?$/.test(N)&&(N=N.indexOf(".")===-1?parseInt(N,10):parseFloat(N)),N})(u),He)),w.length>0&&w[0].type!==Ge&&w.unshift(Xe(xe,Ge)),w})((function(t){let u=t.length,w=[],N=0,V="",K="";for(;N<u;){let ce=t.charAt(N);switch(ce){case">":case"<":case"=":K+=ce,V.length>0&&(w.push(V),V="");break;default:K.length>0&&(w.push(K),K=""),V+=ce}N++}return V.length>0&&w.push(V),K.length>0&&w.push(K),w})(e))}let ft=function(e){let t=[],u;for(let w=0;w<e.length;w++){let N=e[w];switch(N.type){case Ge:u=N.value;break;case He:t.push(N.value)}}return(function(w,N){let V=!1;switch(N){case">":V=w[0]>w[1];break;case">=":V=w[0]>=w[1];break;case"<":V=w[0]<w[1];break;case"<=":V=w[0]<=w[1];break;case"=":V=w[0]==w[1];break;case"<>":V=w[0]!=w[1]}return V})(t,u)},lt={};function wt(e){return[a,g,h,s,d,C].indexOf(e)>=0||typeof e=="number"&&(isNaN(e)||!isFinite(e))}function Lt(e){return wt(e)||e===m}function Ut(e){return e===!0||e===!1}function St(e){return typeof e=="number"&&!isNaN(e)&&isFinite(e)}function Ot(e){return typeof e=="string"}function Bt(){let e=[];for(let t=0;t<arguments.length;++t){let u=!1,w=arguments[t];for(let N=0;N<e.length&&(u=e[N]===w,!u);++N);u||e.push(w)}return e}function Vt(e,t,u,w){if(!t||!u)return m;w=!(w===0||w===!1);let N=m,V=typeof e=="number",K=!1;for(let ce=0;ce<t.length;ce++){let Ce=t[ce];if(Ce[0]===e){N=u<Ce.length+1?Ce[u-1]:g;break}!K&&(V&&w&&Ce[0]<=e||w&&typeof Ce[0]=="string"&&Ce[0].localeCompare(e)<0)&&(N=u<Ce.length+1?Ce[u-1]:g),V&&Ce[0]>e&&(K=!0)}return N}function ht(){let e=Z(arguments).filter(Te);if(e.length===0)return h;let t=se.apply(void 0,e);if(t)return t;let u=ae(e),w=u.length,N,V=0,K=0;for(let ce=0;ce<w;ce++)V+=u[ce],K+=1;return N=V/K,isNaN(N)&&(N=s),N}function Dt(){let e=Z(arguments).filter(Te);if(e.length===0)return h;let t=se.apply(void 0,e);if(t)return t;let u=e,w=u.length,N,V=0,K=0;for(let ce=0;ce<w;ce++){let Ce=u[ce];typeof Ce=="number"&&(V+=Ce),Ce===!0&&V++,Ce!==null&&K++}return N=V/K,isNaN(N)&&(N=s),N}lt.TYPE=e=>{switch(e){case C:return 1;case h:return 2;case a:return 3;case g:return 4;case d:return 5;case s:return 6;case m:return 7;case L:return 8}return m};let E={DIST:function(e,t,u,w,N,V){return arguments.length<4?a:(N=N===void 0?0:N,V=V===void 0?1:V,ie(e=U(e),t=U(t),u=U(u),N=U(N),V=U(V))?a:(e=(e-N)/(V-N),w?v.beta.cdf(e,t,u):v.beta.pdf(e,t,u)))},INV:(e,t,u,w,N)=>(w=w===void 0?0:w,N=N===void 0?1:N,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N))?a:v.beta.inv(e,t,u)*(N-w)+w)},_={DIST:(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u),w=U(w))?a:w?v.binomial.cdf(e,t,u):v.binomial.pdf(e,t,u)};_.DIST.RANGE=(e,t,u,w)=>{if(w=w===void 0?u:w,ie(e=U(e),t=U(t),u=U(u),w=U(w)))return a;let N=0;for(let V=u;V<=w;V++)N+=tt(e,V)*Math.pow(t,V)*Math.pow(1-t,e-V);return N},_.INV=(e,t,u)=>{if(ie(e=U(e),t=U(t),u=U(u)))return a;let w=0;for(;w<=e;){if(v.binomial.cdf(w,e,t)>=u)return w;w++}};let f={DIST:(e,t,u)=>ie(e=U(e),t=U(t))?a:u?v.chisquare.cdf(e,t):v.chisquare.pdf(e,t)};f.DIST.RT=(e,t)=>!e|!t?m:e<1||t>Math.pow(10,10)?s:typeof e!="number"||typeof t!="number"?a:1-v.chisquare.cdf(e,t),f.INV=(e,t)=>ie(e=U(e),t=U(t))?a:v.chisquare.inv(e,t),f.INV.RT=(e,t)=>!e|!t?m:e<0||e>1||t<1||t>Math.pow(10,10)?s:typeof e!="number"||typeof t!="number"?a:v.chisquare.inv(1-e,t),f.TEST=function(e,t){if(arguments.length!==2)return m;if(!(e instanceof Array&&t instanceof Array)||e.length!==t.length||e[0]&&t[0]&&e[0].length!==t[0].length)return a;let u=e.length,w,N,V;for(N=0;N<u;N++)e[N]instanceof Array||(w=e[N],e[N]=[],e[N].push(w)),t[N]instanceof Array||(w=t[N],t[N]=[],t[N].push(w));let K=e[0].length,ce=K===1?u-1:(u-1)*(K-1),Ce=0,Be=Math.PI;for(N=0;N<u;N++)for(V=0;V<K;V++)Ce+=Math.pow(e[N][V]-t[N][V],2)/t[N][V];return Math.round(1e6*(function(Ze,qe){let Ye=Math.exp(-.5*Ze);qe%2==1&&(Ye*=Math.sqrt(2*Ze/Be));let et=qe;for(;et>=2;)Ye=Ye*Ze/et,et-=2;let ot=Ye,it=qe;for(;ot>1e-10*Ye;)it+=2,ot=ot*Ze/it,Ye+=ot;return 1-Ye})(Ce,ce))/1e6};let o={};function F(){return ae(Z(arguments)).length}function ne(){let e=Z(arguments);return e.length-re(e)}function re(){let e=Z(arguments),t,u=0;for(let w=0;w<e.length;w++)t=e[w],t!=null&&t!==""||u++;return u}o.NORM=(e,t,u)=>ie(e=U(e),t=U(t),u=U(u))?a:v.normalci(1,e,t,u)[1]-1,o.T=(e,t,u)=>ie(e=U(e),t=U(t),u=U(u))?a:v.tci(1,e,t,u)[1]-1;let R={P:(e,t)=>{if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=v.mean(e),w=v.mean(t),N=0,V=e.length;for(let K=0;K<V;K++)N+=(e[K]-u)*(t[K]-w);return N/V},S:(e,t)=>ie(e=ke(Z(e)),t=ke(Z(t)))?a:v.covariance(e,t)},z={DIST:(e,t,u)=>ie(e=U(e),t=U(t))?a:u?v.exponential.cdf(e,t):v.exponential.pdf(e,t)},P={};function X(e,t,u){if(ie(e=U(e),t=ke(Z(t)),u=ke(Z(u))))return a;let w=v.mean(u),N=v.mean(t),V=u.length,K=0,ce=0;for(let Be=0;Be<V;Be++)K+=(u[Be]-w)*(t[Be]-N),ce+=Math.pow(u[Be]-w,2);let Ce=K/ce;return N-Ce*w+Ce*e}function de(e){return(e=U(e))instanceof Error?e:e===0||parseInt(e,10)===e&&e<0?s:v.gammafn(e)}function ye(e){return(e=U(e))instanceof Error?e:v.gammaln(e)}P.DIST=(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u))?a:w?v.centralF.cdf(e,t,u):v.centralF.pdf(e,t,u),P.DIST.RT=function(e,t,u){return arguments.length!==3?m:e<0||t<1||u<1?s:typeof e!="number"||typeof t!="number"||typeof u!="number"?a:1-v.centralF.cdf(e,t,u)},P.INV=(e,t,u)=>ie(e=U(e),t=U(t),u=U(u))?a:e<=0||e>1?s:v.centralF.inv(e,t,u),P.INV.RT=function(e,t,u){return arguments.length!==3?m:e<0||e>1||t<1||t>Math.pow(10,10)||u<1||u>Math.pow(10,10)?s:typeof e!="number"||typeof t!="number"||typeof u!="number"?a:v.centralF.inv(1-e,t,u)},P.TEST=(e,t)=>{if(!e||!t||!(e instanceof Array&&t instanceof Array))return m;if(e.length<2||t.length<2)return h;let u=(V,K)=>{let ce=0;for(let Ce=0;Ce<V.length;Ce++)ce+=Math.pow(V[Ce]-K,2);return ce},w=mt(e)/e.length,N=mt(t)/t.length;return u(e,w)/(e.length-1)/(u(t,N)/(t.length-1))},de.DIST=function(e,t,u,w){return arguments.length!==4?m:e<0||t<=0||u<=0||typeof e!="number"||typeof t!="number"||typeof u!="number"?a:w?v.gamma.cdf(e,t,u,!0):v.gamma.pdf(e,t,u,!1)},de.INV=function(e,t,u){return arguments.length!==3?m:e<0||e>1||t<=0||u<=0?s:typeof e!="number"||typeof t!="number"||typeof u!="number"?a:v.gamma.inv(e,t,u)},ye.PRECISE=function(e){return arguments.length!==1?m:e<=0?s:typeof e!="number"?a:v.gammaln(e)};let ge={};function Ee(e,t){return ie(e=ke(Z(e)),t=U(t))?e:t<0||e.length<t?a:e.sort(((u,w)=>w-u))[t-1]}function Fe(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=v.mean(e),w=v.mean(t),N=t.length,V=0,K=0;for(let Ce=0;Ce<N;Ce++)V+=(t[Ce]-w)*(e[Ce]-u),K+=Math.pow(t[Ce]-w,2);let ce=V/K;return[ce,u-ce*w]}ge.DIST=(e,t,u,w,N)=>{if(ie(e=U(e),t=U(t),u=U(u),w=U(w)))return a;function V(K,ce,Ce,Be){return tt(Ce,K)*tt(Be-Ce,ce-K)/tt(Be,ce)}return N?(function(K,ce,Ce,Be){let Ze=0;for(let qe=0;qe<=K;qe++)Ze+=V(qe,ce,Ce,Be);return Ze})(e,t,u,w):V(e,t,u,w)};let De={};function Ve(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=ae(e);return u.length===0?0:Math.max.apply(Math,u)}function $e(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=D(e),w=v.median(u);return isNaN(w)&&(w=s),w}function We(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=ae(e);return u.length===0?0:Math.min.apply(Math,u)}De.DIST=(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u))?a:w?v.lognormal.cdf(e,t,u):v.lognormal.pdf(e,t,u),De.INV=(e,t,u)=>ie(e=U(e),t=U(t),u=U(u))?a:v.lognormal.inv(e,t,u);let we={MULT:function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=e.length,u={},w,N=[],V=0;for(let K=0;K<t;K++)w=e[K],u[w]=u[w]?u[w]+1:1,u[w]>V&&(V=u[w],N=[]),u[w]===V&&(N[N.length]=w);return N},SNGL:function(){let e=ke(Z(arguments));return e instanceof Error?e:we.MULT(e).sort(((t,u)=>t-u))[0]}},he={DIST:(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u))?a:w?v.negbin.cdf(e,t,u):v.negbin.pdf(e,t,u)},Me={};function Y(e,t){if(ie(t=ke(Z(t)),e=ke(Z(e))))return a;let u=v.mean(e),w=v.mean(t),N=e.length,V=0,K=0,ce=0;for(let Ce=0;Ce<N;Ce++)V+=(e[Ce]-u)*(t[Ce]-w),K+=Math.pow(e[Ce]-u,2),ce+=Math.pow(t[Ce]-w,2);return V/Math.sqrt(K*ce)}Me.DIST=(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u))?a:u<=0?s:w?v.normal.cdf(e,t,u):v.normal.pdf(e,t,u),Me.INV=(e,t,u)=>ie(e=U(e),t=U(t),u=U(u))?a:v.normal.inv(e,t,u),Me.S={},Me.S.DIST=(e,t)=>(e=U(e))instanceof Error?a:t?v.normal.cdf(e,0,1):v.normal.pdf(e,0,1),Me.S.INV=e=>(e=U(e))instanceof Error?a:v.normal.inv(e,0,1);let Q={EXC:(e,t)=>{if(ie(e=ke(Z(e)),t=U(t)))return a;let u=(e=e.sort(((V,K)=>V-K))).length;if(t<1/(u+1)||t>1-1/(u+1))return s;let w=t*(u+1)-1,N=Math.floor(w);return Ae(w===N?e[w]:e[N]+(w-N)*(e[N+1]-e[N]))},INC:(e,t)=>{if(ie(e=ke(Z(e)),t=U(t)))return a;let u=t*((e=e.sort(((N,V)=>N-V))).length-1),w=Math.floor(u);return Ae(u===w?e[u]:e[w]+(u-w)*(e[w+1]-e[w]))}},k={EXC:(e,t,u)=>{if(u=u===void 0?3:u,ie(e=ke(Z(e)),t=U(t),u=U(u)))return a;e=e.sort(((Ze,qe)=>Ze-qe));let w=Bt.apply(null,e),N=e.length,V=w.length,K=Math.pow(10,u),ce=0,Ce=!1,Be=0;for(;!Ce&&Be<V;)t===w[Be]?(ce=(e.indexOf(w[Be])+1)/(N+1),Ce=!0):t>=w[Be]&&(t<w[Be+1]||Be===V-1)&&(ce=(e.indexOf(w[Be])+1+(t-w[Be])/(w[Be+1]-w[Be]))/(N+1),Ce=!0),Be++;return Math.floor(ce*K)/K},INC:(e,t,u)=>{if(u=u===void 0?3:u,ie(e=ke(Z(e)),t=U(t),u=U(u)))return a;e=e.sort(((Ze,qe)=>Ze-qe));let w=Bt.apply(null,e),N=e.length,V=w.length,K=Math.pow(10,u),ce=0,Ce=!1,Be=0;for(;!Ce&&Be<V;)t===w[Be]?(ce=e.indexOf(w[Be])/(N-1),Ce=!0):t>=w[Be]&&(t<w[Be+1]||Be===V-1)&&(ce=(e.indexOf(w[Be])+(t-w[Be])/(w[Be+1]-w[Be]))/(N-1),Ce=!0),Be++;return Math.floor(ce*K)/K}},B={DIST:(e,t,u)=>ie(e=U(e),t=U(t))?a:u?v.poisson.cdf(e,t):v.poisson.pdf(e,t)},J={EXC:(e,t)=>{if(ie(e=ke(Z(e)),t=U(t)))return a;switch(t){case 1:return Q.EXC(e,.25);case 2:return Q.EXC(e,.5);case 3:return Q.EXC(e,.75);default:return s}},INC:(e,t)=>{if(ie(e=ke(Z(e)),t=U(t)))return a;switch(t){case 1:return Q.INC(e,.25);case 2:return Q.INC(e,.5);case 3:return Q.INC(e,.75);default:return s}}},ue={};function pe(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=v.mean(e),u=e.length,w=0;for(let N=0;N<u;N++)w+=Math.pow(e[N]-t,3);return u*w/((u-1)*(u-2)*Math.pow(v.stdev(e,!0),3))}function ee(e,t){return ie(e=ke(Z(e)),t=U(t))?e:e.sort(((u,w)=>u-w))[t-1]}ue.AVG=(e,t,u)=>{if(ie(e=U(e),t=ke(Z(t))))return a;let w=(u=u||!1)?(K,ce)=>K-ce:(K,ce)=>ce-K,N=(t=(t=Z(t)).sort(w)).length,V=0;for(let K=0;K<N;K++)t[K]===e&&V++;return V>1?(2*t.indexOf(e)+V+1)/2:t.indexOf(e)+1},ue.EQ=(e,t,u)=>{if(ie(e=U(e),t=ke(Z(t))))return a;let w=(u=u||!1)?(N,V)=>N-V:(N,V)=>V-N;return(t=t.sort(w)).indexOf(e)+1},pe.P=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=v.mean(e),u=e.length,w=0,N=0;for(let V=0;V<u;V++)N+=Math.pow(e[V]-t,3),w+=Math.pow(e[V]-t,2);return N/=u,w/=u,N/Math.pow(w,1.5)};let ve={P:function(){let e=te.P.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=s),t},S:function(){let e=te.S.apply(this,arguments);return Math.sqrt(e)}},Se={DIST:(e,t,u)=>u!==1&&u!==2?s:u===1?Se.DIST.RT(e,t):Se.DIST["2T"](e,t)};Se.DIST["2T"]=function(e,t){return arguments.length!==2?m:e<0||t<1?s:typeof e!="number"||typeof t!="number"?a:2*(1-v.studentt.cdf(e,t))},Se.DIST.RT=function(e,t){return arguments.length!==2?m:e<0||t<1?s:typeof e!="number"||typeof t!="number"?a:1-v.studentt.cdf(e,t)},Se.INV=(e,t)=>ie(e=U(e),t=U(t))?a:v.studentt.inv(e,t),Se.INV["2T"]=(e,t)=>(e=U(e),t=U(t),e<=0||e>1||t<1?s:ie(e,t)?a:Math.abs(v.studentt.inv(e/2,t))),Se.TEST=(e,t)=>{if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=v.mean(e),w=v.mean(t),N,V=0,K=0;for(N=0;N<e.length;N++)V+=Math.pow(e[N]-u,2);for(N=0;N<t.length;N++)K+=Math.pow(t[N]-w,2);V/=e.length-1,K/=t.length-1;let ce=Math.abs(u-w)/Math.sqrt(V/e.length+K/t.length);return Se.DIST["2T"](ce,e.length+t.length-2)};let te={};function fe(){let e=Z(arguments),t=e.length,u=0,w=0,N=Dt(e);for(let V=0;V<t;V++){let K=e[V];u+=Math.pow(typeof K=="number"?K-N:K===!0?1-N:0-N,2),K!==null&&w++}return u/(w-1)}function Le(){let e=Z(arguments),t=e.length,u=0,w=0,N=Dt(e),V;for(let K=0;K<t;K++){let ce=e[K];u+=Math.pow(typeof ce=="number"?ce-N:ce===!0?1-N:0-N,2),ce!==null&&w++}return V=u/w,isNaN(V)&&(V=s),V}te.P=function(){let e=ae(Z(arguments)),t=e.length,u=0,w=ht(e),N;for(let V=0;V<t;V++)u+=Math.pow(e[V]-w,2);return N=u/t,isNaN(N)&&(N=s),N},te.S=function(){let e=ae(Z(arguments)),t=e.length,u=0,w=ht(e);for(let N=0;N<t;N++)u+=Math.pow(e[N]-w,2);return u/(t-1)};let Oe={DIST:(e,t,u,w)=>ie(e=U(e),t=U(t),u=U(u))?a:w?1-Math.exp(-Math.pow(e/u,t)):Math.pow(e,t-1)*Math.exp(-Math.pow(e/u,t))*t/Math.pow(u,t)},Ke={};function Qe(e,t,u){let w=se(e=U(e),t=U(t),u=U(u));if(w)return w;if(t===0)return 0;t=Math.abs(t);let N=-Math.floor(Math.log(t)/Math.log(10));return e>=0?yt(Math.ceil(e/t)*t,N):u===0?-yt(Math.floor(Math.abs(e)/t)*t,N):-yt(Math.ceil(Math.abs(e)/t)*t,N)}function tt(e,t){return se(e=U(e),t=U(t))||(e<t?s:ut(e)/(ut(t)*ut(e-t)))}Ke.TEST=(e,t,u)=>{if(ie(e=ke(Z(e)),t=U(t)))return a;u=u||ve.S(e);let w=e.length;return 1-Me.S.DIST((ht(e)-t)/(u/Math.sqrt(w)),!0)},Qe.MATH=Qe,Qe.PRECISE=Qe;let rt=[];function ut(e){if((e=U(e))instanceof Error)return e;let t=Math.floor(e);return t===0||t===1?1:(rt[t]>0||(rt[t]=ut(t-1)*t),rt[t])}function gt(e,t){let u=se(e=U(e),t=U(t));if(u)return u;if(t===0)return 0;if(!(e>=0&&t>0||e<=0&&t<0))return s;t=Math.abs(t);let w=-Math.floor(Math.log(t)/Math.log(10));return e>=0?yt(Math.floor(e/t)*t,w):-yt(Math.ceil(Math.abs(e)/t),w)}gt.MATH=(e,t,u)=>{if(t instanceof Error)return t;t=t===void 0?0:t;let w=se(e=U(e),t=U(t),u=U(u));if(w)return w;if(t===0)return 0;t=t?Math.abs(t):1;let N=-Math.floor(Math.log(t)/Math.log(10));return e>=0?yt(Math.floor(e/t)*t,N):u===0||u===void 0?-yt(Math.ceil(Math.abs(e)/t)*t,N):-yt(Math.floor(Math.abs(e)/t)*t,N)},gt.PRECISE=gt.MATH;let Gr={CEILING:Qe};function Zt(e,t){let u=se(e=U(e),t=U(t));if(u)return u;if(e===0&&t===0)return s;let w=Math.pow(e,t);return isNaN(w)?s:w}function tr(){let e=Z(arguments).filter((w=>w!=null));if(e.length===0)return 0;let t=ke(e);if(t instanceof Error)return t;let u=1;for(let w=0;w<t.length;w++)u*=t[w];return u}function yt(e,t){return se(e=U(e),t=U(t))||+(Math.round(+(e+"e"+t))+"e"+-1*t)}function mt(){let e=0;return I(M(arguments),(t=>{if(e instanceof Error)return!1;if(t instanceof Error)e=t;else if(typeof t=="number")e+=t;else if(typeof t=="string"){let u=parseFloat(t);!isNaN(u)&&(e+=u)}else if(Array.isArray(t)){let u=mt.apply(null,t);u instanceof Error?e=u:e+=u}})),e}var ct=Object.freeze({__proto__:null,ADD:function(e,t){return arguments.length!==2?m:se(e=U(e),t=U(t))||e+t},DIVIDE:function(e,t){return arguments.length!==2?m:se(e=U(e),t=U(t))||(t===0?h:e/t)},EQ:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e===t)},GT:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:(Je(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),se(e,t)||e>t)},GTE:function(e,t){return arguments.length!==2?m:(Je(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),se(e,t)||e>=t)},LT:function(e,t){return arguments.length!==2?m:(Je(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),se(e,t)||e<t)},LTE:function(e,t){return arguments.length!==2?m:(Je(e,t)?(e=ze(e),t=ze(t)):(e=U(e),t=U(t)),se(e,t)||e<=t)},MINUS:function(e,t){return arguments.length!==2?m:se(e=U(e),t=U(t))||e-t},MULTIPLY:function(e,t){return arguments.length!==2?m:se(e=U(e),t=U(t))||e*t},NE:function(e,t){return arguments.length!==2?m:e instanceof Error?e:t instanceof Error?t:(e===null&&(e=void 0),t===null&&(t=void 0),e!==t)},POW:function(e,t){return arguments.length!==2?m:Zt(e,t)}});let nt=new Date(Date.UTC(1900,0,1)),Wr=[void 0,0,1,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,1,2,3,4,5,6,0],qr=[[],[1,2,3,4,5,6,7],[7,1,2,3,4,5,6],[6,0,1,2,3,4,5],[],[],[],[],[],[],[],[7,1,2,3,4,5,6],[6,7,1,2,3,4,5],[5,6,7,1,2,3,4],[4,5,6,7,1,2,3],[3,4,5,6,7,1,2],[2,3,4,5,6,7,1],[1,2,3,4,5,6,7]],Yt=[[],[6,0],[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],void 0,void 0,void 0,[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6]];function zt(e,t,u){u=u.toUpperCase(),e=Ie(e),t=Ie(t);let w=e.getFullYear(),N=e.getMonth(),V=e.getDate(),K=t.getFullYear(),ce=t.getMonth(),Ce=t.getDate(),Be;switch(u){case"Y":Be=Math.floor(nr(e,t));break;case"D":Be=It(t,e);break;case"M":Be=ce-N+12*(K-w),Ce<V&&Be--;break;case"MD":V<=Ce?Be=Ce-V:(ce===0?(e.setFullYear(K-1),e.setMonth(12)):(e.setFullYear(K),e.setMonth(ce-1)),Be=It(t,e));break;case"YM":Be=ce-N+12*(K-w),Ce<V&&Be--,Be%=12;break;case"YD":ce>N||ce===N&&Ce<V?e.setFullYear(K):e.setFullYear(K-1),Be=It(t,e)}return Be}function Gt(e){let t=new Date(e);return t.setHours(0,0,0,0),t}function It(e,t){return e=Ie(e),t=Ie(t),e instanceof Error?e:t instanceof Error?t:jr(Gt(e))-jr(Gt(t))}function Ct(e,t,u){if(u=je(u||"false"),e=Ie(e),t=Ie(t),e instanceof Error)return e;if(t instanceof Error)return t;if(u instanceof Error)return u;let w=e.getMonth(),N,V,K=t.getMonth();if(u)N=e.getDate()===31?30:e.getDate(),V=t.getDate()===31?30:t.getDate();else{let ce=new Date(e.getFullYear(),w+1,0).getDate(),Ce=new Date(t.getFullYear(),K+1,0).getDate();N=e.getDate()===ce?30:e.getDate(),t.getDate()===Ce?N<30?(K++,V=1):V=30:V=t.getDate()}return 360*(t.getFullYear()-e.getFullYear())+30*(K-w)+(V-N)}function wr(e){if((e=Ie(e))instanceof Error)return e;(e=Gt(e)).setDate(e.getDate()+4-(e.getDay()||7));let t=new Date(e.getFullYear(),0,1);return Math.ceil(((e-t)/864e5+1)/7)}function Wt(e,t,u){return Wt.INTL(e,t,1,u)}function qt(e,t,u){return qt.INTL(e,t,1,u)}function rr(e){return new Date(e,1,29).getMonth()===1}function Xt(e,t){return Math.ceil((t-e)/1e3/60/60/24)}function nr(e,t,u){if((e=Ie(e))instanceof Error)return e;if((t=Ie(t))instanceof Error)return t;u=u||0;let w=e.getDate(),N=e.getMonth()+1,V=e.getFullYear(),K=t.getDate(),ce=t.getMonth()+1,Ce=t.getFullYear();switch(u){case 0:return w===31&&K===31?(w=30,K=30):w===31?w=30:w===30&&K===31&&(K=30),(K+30*ce+360*Ce-(w+30*N+360*V))/360;case 1:{let Be=(et,ot)=>{let it=et.getFullYear(),vt=new Date(it,2,1);if(rr(it)&&et<vt&&ot>=vt)return!0;let pt=ot.getFullYear(),Et=new Date(pt,2,1);return rr(pt)&&ot>=Et&&et<Et},Ze=365;if(V===Ce||V+1===Ce&&(N>ce||N===ce&&w>=K))return(V===Ce&&rr(V)||Be(e,t)||ce===1&&K===29)&&(Ze=366),Xt(e,t)/Ze;let qe=Ce-V+1,Ye=(new Date(Ce+1,0,1)-new Date(V,0,1))/1e3/60/60/24/qe;return Xt(e,t)/Ye}case 2:return Xt(e,t)/360;case 3:return Xt(e,t)/365;case 4:return(K+30*ce+360*Ce-(w+30*N+360*V))/360}}function jr(e){let t=e>-22038912e5?2:1;return Math.ceil((e-nt)/864e5)+t}function Cr(e){return(e=U(e))===0?a:e instanceof Error?e:String.fromCharCode(e)}function Er(e){if(ie(e))return e;let t=(e=e||"").charCodeAt(0);return isNaN(t)&&(t=a),t}function Ar(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=0;for(;(u=e.indexOf(!0))>-1;)e[u]="TRUE";let w=0;for(;(w=e.indexOf(!1))>-1;)e[w]="FALSE";return e.join("")}Wt.INTL=(e,t,u,w)=>{if((e=Ie(e))instanceof Error)return e;if((t=Ie(t))instanceof Error)return t;let N=!1,V=[],K=[1,2,3,4,5,6,0],ce=new RegExp("^[0|1]{7}$");if(u===void 0)u=Yt[1];else if(typeof u=="string"&&ce.test(u)){N=!0,u=u.split("");for(let qe=0;qe<u.length;qe++)u[qe]==="1"&&V.push(K[qe])}else u=Yt[u];if(!(u instanceof Array))return a;w===void 0?w=[]:w instanceof Array||(w=[w]);for(let qe=0;qe<w.length;qe++){let Ye=Ie(w[qe]);if(Ye instanceof Error)return Ye;w[qe]=Ye}let Ce=Math.round((t-e)/864e5)+1,Be=Ce,Ze=e;for(let qe=0;qe<Ce;qe++){let Ye=new Date().getTimezoneOffset()>0?Ze.getUTCDay():Ze.getDay(),et=N?V.includes(Ye):Ye===u[0]||Ye===u[1];for(let ot=0;ot<w.length;ot++){let it=w[ot];if(it.getDate()===Ze.getDate()&&it.getMonth()===Ze.getMonth()&&it.getFullYear()===Ze.getFullYear()){et=!0;break}}et&&Be--,Ze.setDate(Ze.getDate()+1)}return Be},qt.INTL=(e,t,u,w)=>{if((e=Ie(e))instanceof Error)return e;if((t=U(t))instanceof Error)return t;if(t<0)return s;if(!((u=u===void 0?Yt[1]:Yt[u])instanceof Array))return a;w===void 0?w=[]:w instanceof Array||(w=[w]);for(let V=0;V<w.length;V++){let K=Ie(w[V]);if(K instanceof Error)return K;w[V]=K}let N=0;for(;N<t;){e.setDate(e.getDate()+1);let V=e.getDay();if(V!==u[0]&&V!==u[1]){for(let K=0;K<w.length;K++){let ce=w[K];if(ce.getDate()===e.getDate()&&ce.getMonth()===e.getMonth()&&ce.getFullYear()===e.getFullYear()){N--;break}}N++}}return e};let Xr=Ar;function Lr(e,t=2,u=!1){if(e=U(e),isNaN(e)||(t=U(t),isNaN(t)))return a;if(t<0){let w=Math.pow(10,-t);e=Math.round(e/w)*w}else e=e.toFixed(t);if(u)e=e.toString().replace(/,/g,"");else{let w=e.toString().split(".");w[0]=w[0].replace(/\B(?=(\d{3})+$)/g,","),e=w.join(".")}return e}function xt(e,t){return se(e,t)||(e=ze(e),(t=U(t))instanceof Error?t:new Array(t+1).join(e))}let Jr=Cr,Kr=Er;function or(e){return/^[01]{1,10}$/.test(e)}function bt(e,t,u){if(ie(e=U(e),t=U(t)))return e;if((u=u===void 0?"i":u)!=="i"&&u!=="j")return a;if(e===0&&t===0)return 0;if(e===0)return t===1?u:t.toString()+u;if(t===0)return e.toString();{let w=t>0?"+":"";return e.toString()+w+(t===1?u:t.toString()+u)}}function ir(e,t){return t=t===void 0?0:t,ie(e=U(e),t=U(t))?a:v.erf(e)}function lr(e){return isNaN(e)?a:v.erfc(e)}function ar(e){let t=st(e),u=at(e);return ie(t,u)?a:Math.sqrt(Math.pow(t,2)+Math.pow(u,2))}function at(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0")return 0;if(["i","j"].indexOf(e)>=0)return 1;let t=(e=(e+="").replace("+i","+1i").replace("-i","-1i").replace("+j","+1j").replace("-j","-1j")).indexOf("+"),u=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),u===0&&(u=e.indexOf("-",1));let w=e.substring(e.length-1,e.length),N=w==="i"||w==="j";return t>=0||u>=0?N?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?s:Number(e.substring(t+1,e.length-1)):isNaN(e.substring(0,u))||isNaN(e.substring(u+1,e.length-1))?s:-Number(e.substring(u+1,e.length-1)):s:N?isNaN(e.substring(0,e.length-1))?s:e.substring(0,e.length-1):isNaN(e)?s:0}function sr(e){let t=st(e),u=at(e);return ie(t,u)?a:t===0&&u===0?h:t===0&&u>0?Math.PI/2:t===0&&u<0?-Math.PI/2:u===0&&t>0?0:u===0&&t<0?-Math.PI:t>0?Math.atan(u/t):t<0&&u>=0?Math.atan(u/t)+Math.PI:Math.atan(u/t)-Math.PI}function Jt(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.cos(t)*(Math.exp(u)+Math.exp(-u))/2,-Math.sin(t)*(Math.exp(u)-Math.exp(-u))/2,w)}function Ir(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.cos(u)*(Math.exp(t)+Math.exp(-t))/2,Math.sin(u)*(Math.exp(t)-Math.exp(-t))/2,w)}function kt(e,t){let u=st(e),w=at(e),N=st(t),V=at(t);if(ie(u,w,N,V))return a;let K=e.substring(e.length-1),ce=t.substring(t.length-1),Ce="i";if((K==="j"||ce==="j")&&(Ce="j"),N===0&&V===0)return s;let Be=N*N+V*V;return bt((u*N+w*V)/Be,(w*N-u*V)/Be,Ce)}function st(e){if(e===void 0||e===!0||e===!1)return a;if(e===0||e==="0"||["i","+i","1i","+1i","-i","-1i","j","+j","1j","+1j","-j","-1j"].indexOf(e)>=0)return 0;let t=(e+="").indexOf("+"),u=e.indexOf("-");t===0&&(t=e.indexOf("+",1)),u===0&&(u=e.indexOf("-",1));let w=e.substring(e.length-1,e.length),N=w==="i"||w==="j";return t>=0||u>=0?N?t>=0?isNaN(e.substring(0,t))||isNaN(e.substring(t+1,e.length-1))?s:Number(e.substring(0,t)):isNaN(e.substring(0,u))||isNaN(e.substring(u+1,e.length-1))?s:Number(e.substring(0,u)):s:N?isNaN(e.substring(0,e.length-1))?s:0:isNaN(e)?s:e}function Kt(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.sin(t)*(Math.exp(u)+Math.exp(-u))/2,Math.cos(t)*(Math.exp(u)-Math.exp(-u))/2,w)}function kr(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.cos(u)*(Math.exp(t)-Math.exp(-t))/2,Math.sin(u)*(Math.exp(t)+Math.exp(-t))/2,w)}ir.PRECISE=()=>{throw new Error("ERF.PRECISE is not implemented")},lr.PRECISE=()=>{throw new Error("ERFC.PRECISE is not implemented")};let $r=E.DIST,Qr=E.INV,en=_.DIST,tn=Qe.MATH,rn=Qe.PRECISE,nn=f.DIST,on=f.DIST.RT,ln=f.INV,an=f.INV.RT,sn=f.TEST,cn=R.P,dn=R.P,un=R.S,pn=_.INV,fn=lr.PRECISE,hn=ir.PRECISE,gn=z.DIST,mn=P.DIST,bn=P.DIST.RT,yn=P.INV,vn=P.INV.RT,xn=gt.MATH,wn=gt.PRECISE,jn=P.TEST,Cn=de.DIST,En=de.INV,An=ye.PRECISE,Ln=ge.DIST,In=De.INV,kn=De.DIST,Mn=De.INV,Tn=we.MULT,_n=we.SNGL,Sn=he.DIST,Nn=Wt.INTL,On=Me.DIST,Bn=Me.INV,Dn=Me.S.DIST,zn=Me.S.INV,Rn=Q.EXC,Hn=Q.INC,Fn=k.EXC,Pn=k.INC,Un=B.DIST,Vn=J.EXC,Zn=J.INC,Yn=ue.AVG,Gn=ue.EQ,Wn=pe.P,qn=ve.P,Xn=ve.S,Jn=Se.DIST,Kn=Se.DIST.RT,$n=Se.INV,Qn=Se.TEST,eo=te.P,to=te.S,ro=Oe.DIST,no=qt.INTL,oo=Ke.TEST;function cr(e){let t=[];return I(e,(u=>{u&&t.push(u)})),t}function jt(e,t){let u={};for(let V=1;V<e[0].length;++V)u[V]=!0;let w=t[0].length;for(let V=1;V<t.length;++V)t[V].length>w&&(w=t[V].length);for(let V=1;V<e.length;++V)for(let K=1;K<e[V].length;++K){let ce=!1,Ce=!1;for(let Be=0;Be<t.length;++Be){let Ze=t[Be];if(Ze.length<w)continue;let qe=Ze[0];if(e[V][0]===qe){Ce=!0;for(let Ye=1;Ye<Ze.length;++Ye)if(!ce)if(Ze[Ye]===void 0||Ze[Ye]==="*")ce=!0;else{let et=dt(Ze[Ye]+""),ot=[Xe(e[V][K],He)].concat(et);ce=ft(ot)}}}Ce&&(u[K]=u[K]&&ce)}let N=[];for(let V=0;V<e[0].length;++V)u[V]&&N.push(V-1);return N}function dr(e){return e&&e.getTime&&!isNaN(e.getTime())}function ur(e){return e instanceof Date?e:new Date(e)}function Mt(e,t,u,w,N){if(w=w||0,N=N||0,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N)))return a;let V;if(e===0)V=w+u*t;else{let K=Math.pow(1+e,t);V=N===1?w*K+u*(1+e)*(K-1)/e:w*K+u*(K-1)/e}return-V}function Mr(e,t,u,w,N,V){if(N=N||0,V=V||0,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N),V=U(V)))return a;let K=Rt(e,u,w,N,V);return(t===1?V===1?0:-w:V===1?Mt(e,t-2,K,w,1)-K:Mt(e,t-1,K,w,0))*e}function pr(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=e[0],u=0;for(let w=1;w<e.length;w++)u+=e[w]/Math.pow(1+t,w);return u}function Rt(e,t,u,w,N){if(w=w||0,N=N||0,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N)))return a;let V;if(e===0)V=(u+w)/t;else{let K=Math.pow(1+e,t);V=N===1?(w*e/(K-1)+u*e/(1-1/K))/(1+e):w*e/(K-1)+u*e/(1-1/K)}return-V}let io={errors:O,symbols:ct};b.ABS=function(e){return(e=U(e))instanceof Error?e:Math.abs(e)},b.ACCRINT=function(e,t,u,w,N,V,K){return e=ur(e),t=ur(t),u=ur(u),dr(e)&&dr(t)&&dr(u)?w<=0||N<=0||[1,2,4].indexOf(V)===-1||[0,1,2,3,4].indexOf(K)===-1||u<=e?s:(N=N||0)*w*nr(e,u,K=K||0):a},b.ACCRINTM=function(){throw new Error("ACCRINTM is not implemented")},b.ACOS=function(e){if((e=U(e))instanceof Error)return e;let t=Math.acos(e);return isNaN(t)&&(t=s),t},b.ACOSH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.log(e+Math.sqrt(e*e-1));return isNaN(t)&&(t=s),t},b.ACOT=function(e){return(e=U(e))instanceof Error?e:Math.atan(1/e)},b.ACOTH=function(e){if((e=U(e))instanceof Error)return e;let t=.5*Math.log((e+1)/(e-1));return isNaN(t)&&(t=s),t},b.AGGREGATE=function(e,t,u,w){if(ie(e=U(e),U(e)))return a;switch(e){case 1:return ht(u);case 2:return F(u);case 3:return ne(u);case 4:return Ve(u);case 5:return We(u);case 6:return tr(u);case 7:return ve.S(u);case 8:return ve.P(u);case 9:return mt(u);case 10:return te.S(u);case 11:return te.P(u);case 12:return $e(u);case 13:return we.SNGL(u);case 14:return Ee(u,w);case 15:return ee(u,w);case 16:return Q.INC(u,w);case 17:return J.INC(u,w);case 18:return Q.EXC(u,w);case 19:return J.EXC(u,w)}},b.AMORDEGRC=function(){throw new Error("AMORDEGRC is not implemented")},b.AMORLINC=function(){throw new Error("AMORLINC is not implemented")},b.AND=function(){let e=Z(arguments),t=a;for(let u=0;u<e.length;u++){if(e[u]instanceof Error)return e[u];e[u]!==void 0&&e[u]!==null&&typeof e[u]!="string"&&(t===a&&(t=!0),e[u]||(t=!1))}return t},b.ARABIC=function(e){if(e==null)return 0;if(e instanceof Error)return e;if(!/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(e))return a;let t=0;return e.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g,(u=>{t+={M:1e3,CM:900,D:500,CD:400,C:100,XC:90,L:50,XL:40,X:10,IX:9,V:5,IV:4,I:1}[u]})),t},b.ASC=function(){throw new Error("ASC is not implemented")},b.ASIN=function(e){if((e=U(e))instanceof Error)return e;let t=Math.asin(e);return isNaN(t)&&(t=s),t},b.ASINH=function(e){return(e=U(e))instanceof Error?e:Math.log(e+Math.sqrt(e*e+1))},b.ATAN=function(e){return(e=U(e))instanceof Error?e:Math.atan(e)},b.ATAN2=function(e,t){return se(e=U(e),t=U(t))||Math.atan2(e,t)},b.ATANH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.log((1+e)/(1-e))/2;return isNaN(t)&&(t=s),t},b.AVEDEV=function(){let e=Z(arguments).filter(Te);if(e.length===0)return s;let t=ke(e);return t instanceof Error?t:v.sum(v(t).subtract(v.mean(t)).abs()[0])/t.length},b.AVERAGE=ht,b.AVERAGEA=Dt,b.AVERAGEIF=function(e,t,u){if(arguments.length<=1)return m;if(u=ke(Z(u=u||e).filter(Te)),e=Z(e),u instanceof Error)return u;let w=0,N=0,V=t===void 0||t==="*",K=V?null:dt(t+"");for(let ce=0;ce<e.length;ce++){let Ce=e[ce];if(V)N+=u[ce],w++;else{let Be=[Xe(Ce,He)].concat(K);ft(Be)&&(N+=u[ce],w++)}}return N/w},b.AVERAGEIFS=function(){let e=M(arguments),t=(e.length-1)/2,u=Z(e[0]),w=0,N=0;for(let K=0;K<u.length;K++){let ce=!1;for(let Ce=0;Ce<t;Ce++){let Be=e[2*Ce+1][K],Ze=e[2*Ce+2],qe=!1;if(Ze===void 0||Ze==="*")qe=!0;else{let Ye=dt(Ze+""),et=[Xe(Be,He)].concat(Ye);qe=ft(et)}if(!qe){ce=!1;break}ce=!0}ce&&(N+=u[K],w++)}let V=N/w;return isNaN(V)?0:V},b.BAHTTEXT=function(){throw new Error("BAHTTEXT is not implemented")},b.BASE=function(e,t,u){let w=se(e=U(e),t=U(t),u=U(u));if(w)return w;if(t===0)return s;let N=e.toString(t);return new Array(Math.max(u+1-N.length,0)).join("0")+N},b.BESSELI=function(e,t){return ie(e=U(e),t=U(t))?a:S.besseli(e,t)},b.BESSELJ=function(e,t){return ie(e=U(e),t=U(t))?a:S.besselj(e,t)},b.BESSELK=function(e,t){return ie(e=U(e),t=U(t))?a:S.besselk(e,t)},b.BESSELY=function(e,t){return ie(e=U(e),t=U(t))?a:S.bessely(e,t)},b.BETA=E,b.BETADIST=$r,b.BETAINV=Qr,b.BIN2DEC=function(e){if(!or(e))return s;let t=parseInt(e,2),u=e.toString();return u.length===10&&u.substring(0,1)==="1"?parseInt(u.substring(1),2)-512:t},b.BIN2HEX=function(e,t){if(!or(e))return s;let u=e.toString();if(u.length===10&&u.substring(0,1)==="1")return(0xfffffffe00+parseInt(u.substring(1),2)).toString(16);let w=parseInt(e,2).toString(16);return t===void 0?w:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=w.length?xt("0",t-w.length)+w:s},b.BIN2OCT=function(e,t){if(!or(e))return s;let u=e.toString();if(u.length===10&&u.substring(0,1)==="1")return(1073741312+parseInt(u.substring(1),2)).toString(8);let w=parseInt(e,2).toString(8);return t===void 0?w:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=w.length?xt("0",t-w.length)+w:s},b.BINOM=_,b.BINOMDIST=en,b.BITAND=function(e,t){return ie(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?s:e&t},b.BITLSHIFT=function(e,t){return ie(e=U(e),t=U(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?s:t>=0?e<<t:e>>-t},b.BITOR=function(e,t){return ie(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?s:e|t},b.BITRSHIFT=function(e,t){return ie(e=U(e),t=U(t))?a:e<0||Math.floor(e)!==e||e>0xffffffffffff||Math.abs(t)>53?s:t>=0?e>>t:e<<-t},b.BITXOR=function(e,t){return ie(e=U(e),t=U(t))?a:e<0||t<0||Math.floor(e)!==e||Math.floor(t)!==t||e>0xffffffffffff||t>0xffffffffffff?s:e^t},b.CEILING=Qe,b.CEILINGMATH=tn,b.CEILINGPRECISE=rn,b.CELL=function(){throw new Error("CELL is not implemented")},b.CHAR=Cr,b.CHIDIST=nn,b.CHIDISTRT=on,b.CHIINV=ln,b.CHIINVRT=an,b.CHISQ=f,b.CHITEST=sn,b.CHOOSE=function(){if(arguments.length<2)return m;let e=arguments[0];return e<1||e>254||arguments.length<e+1?a:arguments[e]},b.CLEAN=function(e){return ie(e)?e:(e=e||"").replace(/[\0-\x1F]/g,"")},b.CODE=Er,b.COLUMN=function(e,t){return arguments.length!==2?m:t<0?s:e instanceof Array&&typeof t=="number"?e.length!==0?v.col(e,t):void 0:a},b.COLUMNS=function(e){return arguments.length!==1?m:e instanceof Array?e.length===0?0:v.cols(e):a},b.COMBIN=tt,b.COMBINA=function(e,t){return se(e=U(e),t=U(t))||(e<t?s:e===0&&t===0?1:tt(e+t-1,e-1))},b.COMPLEX=bt,b.CONCAT=Xr,b.CONCATENATE=Ar,b.CONFIDENCE=o,b.CONVERT=function(e,t,u){if((e=U(e))instanceof Error)return e;let w=[["a.u. of action","?",null,"action",!1,!1,105457168181818e-48],["a.u. of charge","e",null,"electric_charge",!1,!1,160217653141414e-33],["a.u. of energy","Eh",null,"energy",!1,!1,435974417757576e-32],["a.u. of length","a?",null,"length",!1,!1,529177210818182e-25],["a.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["a.u. of time","?/Eh",null,"time",!1,!1,241888432650516e-31],["admiralty knot","admkn",null,"speed",!1,!0,.514773333],["ampere","A",null,"electric_current",!0,!1,1],["ampere per meter","A/m",null,"magnetic_field_intensity",!0,!1,1],["\xE5ngstr\xF6m","\xC5",["ang"],"length",!1,!0,1e-10],["are","ar",null,"area",!1,!0,100],["astronomical unit","ua",null,"length",!1,!1,149597870691667e-25],["bar","bar",null,"pressure",!1,!1,1e5],["barn","b",null,"area",!1,!1,1e-28],["becquerel","Bq",null,"radioactivity",!0,!1,1],["bit","bit",["b"],"information",!1,!0,1],["btu","BTU",["btu"],"energy",!1,!0,1055.05585262],["byte","byte",null,"information",!1,!0,8],["candela","cd",null,"luminous_intensity",!0,!1,1],["candela per square metre","cd/m?",null,"luminance",!0,!1,1],["coulomb","C",null,"electric_charge",!0,!1,1],["cubic \xE5ngstr\xF6m","ang3",["ang^3"],"volume",!1,!0,1e-30],["cubic foot","ft3",["ft^3"],"volume",!1,!0,.028316846592],["cubic inch","in3",["in^3"],"volume",!1,!0,16387064e-12],["cubic light-year","ly3",["ly^3"],"volume",!1,!0,846786664623715e-61],["cubic metre","m?",null,"volume",!0,!0,1],["cubic mile","mi3",["mi^3"],"volume",!1,!0,416818182544058e-5],["cubic nautical mile","Nmi3",["Nmi^3"],"volume",!1,!0,6352182208],["cubic Pica","Pica3",["Picapt3","Pica^3","Picapt^3"],"volume",!1,!0,758660370370369e-22],["cubic yard","yd3",["yd^3"],"volume",!1,!0,.764554857984],["cup","cup",null,"volume",!1,!0,.0002365882365],["dalton","Da",["u"],"mass",!1,!1,166053886282828e-41],["day","d",["day"],"time",!1,!0,86400],["degree","\xB0",null,"angle",!1,!1,.0174532925199433],["degrees Rankine","Rank",null,"temperature",!1,!0,.555555555555556],["dyne","dyn",["dy"],"force",!1,!0,1e-5],["electronvolt","eV",["ev"],"energy",!1,!0,1.60217656514141],["ell","ell",null,"length",!1,!0,1.143],["erg","erg",["e"],"energy",!1,!0,1e-7],["farad","F",null,"electric_capacitance",!0,!1,1],["fluid ounce","oz",null,"volume",!1,!0,295735295625e-16],["foot","ft",null,"length",!1,!0,.3048],["foot-pound","flb",null,"energy",!1,!0,1.3558179483314],["gal","Gal",null,"acceleration",!1,!1,.01],["gallon","gal",null,"volume",!1,!0,.003785411784],["gauss","G",["ga"],"magnetic_flux_density",!1,!0,1],["grain","grain",null,"mass",!1,!0,647989e-10],["gram","g",null,"mass",!1,!0,.001],["gray","Gy",null,"absorbed_dose",!0,!1,1],["gross registered ton","GRT",["regton"],"volume",!1,!0,2.8316846592],["hectare","ha",null,"area",!1,!0,1e4],["henry","H",null,"inductance",!0,!1,1],["hertz","Hz",null,"frequency",!0,!1,1],["horsepower","HP",["h"],"power",!1,!0,745.69987158227],["horsepower-hour","HPh",["hh","hph"],"energy",!1,!0,2684519538e-3],["hour","h",["hr"],"time",!1,!0,3600],["imperial gallon (U.K.)","uk_gal",null,"volume",!1,!0,.00454609],["imperial hundredweight","lcwt",["uk_cwt","hweight"],"mass",!1,!0,50.802345],["imperial quart (U.K)","uk_qt",null,"volume",!1,!0,.0011365225],["imperial ton","brton",["uk_ton","LTON"],"mass",!1,!0,1016.046909],["inch","in",null,"length",!1,!0,.0254],["international acre","uk_acre",null,"area",!1,!0,4046.8564224],["IT calorie","cal",null,"energy",!1,!0,4.1868],["joule","J",null,"energy",!0,!0,1],["katal","kat",null,"catalytic_activity",!0,!1,1],["kelvin","K",["kel"],"temperature",!0,!0,1],["kilogram","kg",null,"mass",!0,!0,1],["knot","kn",null,"speed",!1,!0,.514444444444444],["light-year","ly",null,"length",!1,!0,9460730472580800],["litre","L",["l","lt"],"volume",!1,!0,.001],["lumen","lm",null,"luminous_flux",!0,!1,1],["lux","lx",null,"illuminance",!0,!1,1],["maxwell","Mx",null,"magnetic_flux",!1,!1,1e-18],["measurement ton","MTON",null,"volume",!1,!0,1.13267386368],["meter per hour","m/h",["m/hr"],"speed",!1,!0,.00027777777777778],["meter per second","m/s",["m/sec"],"speed",!0,!0,1],["meter per second squared","m?s??",null,"acceleration",!0,!1,1],["parsec","pc",["parsec"],"length",!1,!0,0x6da012f958ee1c],["meter squared per second","m?/s",null,"kinematic_viscosity",!0,!1,1],["metre","m",null,"length",!0,!0,1],["miles per hour","mph",null,"speed",!1,!0,.44704],["millimetre of mercury","mmHg",null,"pressure",!1,!1,133.322],["minute","?",null,"angle",!1,!1,.000290888208665722],["minute","min",["mn"],"time",!1,!0,60],["modern teaspoon","tspm",null,"volume",!1,!0,5e-6],["mole","mol",null,"amount_of_substance",!0,!1,1],["morgen","Morgen",null,"area",!1,!0,2500],["n.u. of action","?",null,"action",!1,!1,105457168181818e-48],["n.u. of mass","m?",null,"mass",!1,!1,910938261616162e-45],["n.u. of speed","c?",null,"speed",!1,!1,299792458],["n.u. of time","?/(me?c??)",null,"time",!1,!1,128808866778687e-35],["nautical mile","M",["Nmi"],"length",!1,!0,1852],["newton","N",null,"force",!0,!0,1],["\u0153rsted","Oe ",null,"magnetic_field_intensity",!1,!1,79.5774715459477],["ohm","\u03A9",null,"electric_resistance",!0,!1,1],["ounce mass","ozm",null,"mass",!1,!0,.028349523125],["pascal","Pa",null,"pressure",!0,!1,1],["pascal second","Pa?s",null,"dynamic_viscosity",!0,!1,1],["pferdest\xE4rke","PS",null,"power",!1,!0,735.49875],["phot","ph",null,"illuminance",!1,!1,1e-4],["pica (1/6 inch)","pica",null,"length",!1,!0,.00035277777777778],["pica (1/72 inch)","Pica",["Picapt"],"length",!1,!0,.00423333333333333],["poise","P",null,"dynamic_viscosity",!1,!1,.1],["pond","pond",null,"force",!1,!0,.00980665],["pound force","lbf",null,"force",!1,!0,4.4482216152605],["pound mass","lbm",null,"mass",!1,!0,.45359237],["quart","qt",null,"volume",!1,!0,.000946352946],["radian","rad",null,"angle",!0,!1,1],["second","?",null,"angle",!1,!1,484813681109536e-20],["second","s",["sec"],"time",!0,!0,1],["short hundredweight","cwt",["shweight"],"mass",!1,!0,45.359237],["siemens","S",null,"electrical_conductance",!0,!1,1],["sievert","Sv",null,"equivalent_dose",!0,!1,1],["slug","sg",null,"mass",!1,!0,14.59390294],["square \xE5ngstr\xF6m","ang2",["ang^2"],"area",!1,!0,1e-20],["square foot","ft2",["ft^2"],"area",!1,!0,.09290304],["square inch","in2",["in^2"],"area",!1,!0,64516e-8],["square light-year","ly2",["ly^2"],"area",!1,!0,895054210748189e17],["square meter","m?",null,"area",!0,!0,1],["square mile","mi2",["mi^2"],"area",!1,!0,2589988110336e-6],["square nautical mile","Nmi2",["Nmi^2"],"area",!1,!0,3429904],["square Pica","Pica2",["Picapt2","Pica^2","Picapt^2"],"area",!1,!0,1792111111111e-17],["square yard","yd2",["yd^2"],"area",!1,!0,.83612736],["statute mile","mi",null,"length",!1,!0,1609.344],["steradian","sr",null,"solid_angle",!0,!1,1],["stilb","sb",null,"luminance",!1,!1,1e-4],["stokes","St",null,"kinematic_viscosity",!1,!1,1e-4],["stone","stone",null,"mass",!1,!0,6.35029318],["tablespoon","tbs",null,"volume",!1,!0,147868e-10],["teaspoon","tsp",null,"volume",!1,!0,492892e-11],["tesla","T",null,"magnetic_flux_density",!0,!0,1],["thermodynamic calorie","c",null,"energy",!1,!0,4.184],["ton","ton",null,"mass",!1,!0,907.18474],["tonne","t",null,"mass",!1,!1,1e3],["U.K. pint","uk_pt",null,"volume",!1,!0,.00056826125],["U.S. bushel","bushel",null,"volume",!1,!0,.03523907],["U.S. oil barrel","barrel",null,"volume",!1,!0,.158987295],["U.S. pint","pt",["us_pt"],"volume",!1,!0,.000473176473],["U.S. survey mile","survey_mi",null,"length",!1,!0,1609.347219],["U.S. survey/statute acre","us_acre",null,"area",!1,!0,4046.87261],["volt","V",null,"voltage",!0,!1,1],["watt","W",null,"power",!0,!0,1],["watt-hour","Wh",["wh"],"energy",!1,!0,3600],["weber","Wb",null,"magnetic_flux",!0,!1,1],["yard","yd",null,"length",!1,!0,.9144],["year","yr",null,"time",!1,!0,31557600]],N={Yi:["yobi",80,12089258196146292e8,"Yi","yotta"],Zi:["zebi",70,11805916207174113e5,"Zi","zetta"],Ei:["exbi",60,1152921504606847e3,"Ei","exa"],Pi:["pebi",50,0x4000000000000,"Pi","peta"],Ti:["tebi",40,1099511627776,"Ti","tera"],Gi:["gibi",30,1073741824,"Gi","giga"],Mi:["mebi",20,1048576,"Mi","mega"],ki:["kibi",10,1024,"ki","kilo"]},V={Y:["yotta",1e24,"Y"],Z:["zetta",1e21,"Z"],E:["exa",1e18,"E"],P:["peta",1e15,"P"],T:["tera",1e12,"T"],G:["giga",1e9,"G"],M:["mega",1e6,"M"],k:["kilo",1e3,"k"],h:["hecto",100,"h"],e:["dekao",10,"e"],d:["deci",.1,"d"],c:["centi",.01,"c"],m:["milli",.001,"m"],u:["micro",1e-6,"u"],n:["nano",1e-9,"n"],p:["pico",1e-12,"p"],f:["femto",1e-15,"f"],a:["atto",1e-18,"a"],z:["zepto",1e-21,"z"],y:["yocto",1e-24,"y"]},K,ce=null,Ce=null,Be=t,Ze=u,qe=1,Ye=1;for(let et=0;et<w.length;et++)K=w[et][2]===null?[]:w[et][2],(w[et][1]===Be||K.indexOf(Be)>=0)&&(ce=w[et]),(w[et][1]===Ze||K.indexOf(Ze)>=0)&&(Ce=w[et]);if(ce===null){let et=N[t.substring(0,2)],ot=V[t.substring(0,1)];t.substring(0,2)==="da"&&(ot=["dekao",10,"da"]),et?(qe=et[2],Be=t.substring(2)):ot&&(qe=ot[1],Be=t.substring(ot[2].length));for(let it=0;it<w.length;it++)K=w[it][2]===null?[]:w[it][2],(w[it][1]===Be||K.indexOf(Be)>=0)&&(ce=w[it])}if(Ce===null){let et=N[u.substring(0,2)],ot=V[u.substring(0,1)];u.substring(0,2)==="da"&&(ot=["dekao",10,"da"]),et?(Ye=et[2],Ze=u.substring(2)):ot&&(Ye=ot[1],Ze=u.substring(ot[2].length));for(let it=0;it<w.length;it++)K=w[it][2]===null?[]:w[it][2],(w[it][1]===Ze||K.indexOf(Ze)>=0)&&(Ce=w[it])}return ce===null||Ce===null||ce[3]!==Ce[3]?m:e*ce[6]*qe/(Ce[6]*Ye)},b.CORREL=function(e,t){return ie(e=ke(Z(e)),t=ke(Z(t)))?a:v.corrcoeff(e,t)},b.COS=function(e){return(e=U(e))instanceof Error?e:Math.cos(e)},b.COSH=function(e){return(e=U(e))instanceof Error?e:(Math.exp(e)+Math.exp(-e))/2},b.COT=function(e){return(e=U(e))instanceof Error?e:e===0?h:1/Math.tan(e)},b.COTH=function(e){if((e=U(e))instanceof Error)return e;if(e===0)return h;let t=Math.exp(2*e);return(t+1)/(t-1)},b.COUNT=F,b.COUNTA=ne,b.COUNTBLANK=re,b.COUNTIF=function(e,t){if(e=Z(e),t===void 0||t==="*")return e.length;let u=0,w=dt(t+"");for(let N=0;N<e.length;N++){let V=[Xe(e[N],He)].concat(w);ft(V)&&u++}return u},b.COUNTIFS=function(){let e=M(arguments),t=new Array(Z(e[0]).length);for(let w=0;w<t.length;w++)t[w]=!0;for(let w=0;w<e.length;w+=2){let N=Z(e[w]),V=e[w+1];if(V!==void 0&&V!=="*"){let K=dt(V+"");for(let ce=0;ce<N.length;ce++){let Ce=[Xe(N[ce],He)].concat(K);t[ce]=t[ce]&&ft(Ce)}}}let u=0;for(let w=0;w<t.length;w++)t[w]&&u++;return u},b.COUPDAYBS=function(){throw new Error("COUPDAYBS is not implemented")},b.COUPDAYS=function(){throw new Error("COUPDAYS is not implemented")},b.COUPDAYSNC=function(){throw new Error("COUPDAYSNC is not implemented")},b.COUPNCD=function(){throw new Error("COUPNCD is not implemented")},b.COUPNUM=function(){throw new Error("COUPNUM is not implemented")},b.COUPPCD=function(){throw new Error("COUPPCD is not implemented")},b.COVAR=cn,b.COVARIANCE=R,b.COVARIANCEP=dn,b.COVARIANCES=un,b.CRITBINOM=pn,b.CSC=function(e){return(e=U(e))instanceof Error?e:e===0?h:1/Math.sin(e)},b.CSCH=function(e){return(e=U(e))instanceof Error?e:e===0?h:2/(Math.exp(e)-Math.exp(-e))},b.CUMIPMT=function(e,t,u,w,N,V){if(ie(e=U(e),t=U(t),u=U(u)))return a;if(e<=0||t<=0||u<=0||w<1||N<1||w>N||V!==0&&V!==1)return s;let K=Rt(e,t,u,0,V),ce=0;w===1&&(V===0&&(ce=-u),w++);for(let Ce=w;Ce<=N;Ce++)ce+=V===1?Mt(e,Ce-2,K,u,1)-K:Mt(e,Ce-1,K,u,0);return ce*=e,ce},b.CUMPRINC=function(e,t,u,w,N,V){if(ie(e=U(e),t=U(t),u=U(u)))return a;if(e<=0||t<=0||u<=0||w<1||N<1||w>N||V!==0&&V!==1)return s;let K=Rt(e,t,u,0,V),ce=0;w===1&&(ce=V===0?K+u*e:K,w++);for(let Ce=w;Ce<=N;Ce++)ce+=V>0?K-(Mt(e,Ce-2,K,u,1)-K)*e:K-Mt(e,Ce-1,K,u,0)*e;return ce},b.DATE=function(e,t,u){let w;return ie(e=U(e),t=U(t),u=U(u))?w=a:(w=new Date(e,t-1,u),w.getFullYear()<0&&(w=s)),w},b.DATEDIF=zt,b.DATEVALUE=function(e){if(typeof e!="string")return a;let t=Date.parse(e);return isNaN(t)?a:new Date(e)},b.DAVERAGE=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=0;return I(w,(K=>{V+=N[K]})),w.length===0?h:V/w.length},b.DAY=function(e){let t=Ie(e);return t instanceof Error?t:t.getDate()},b.DAYS=It,b.DAYS360=Ct,b.DB=function(e,t,u,w,N){if(N=N===void 0?12:N,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N)))return a;if(e<0||t<0||u<0||w<0||[1,2,3,4,5,6,7,8,9,10,11,12].indexOf(N)===-1||w>u)return s;if(t>=e)return 0;let V=(1-Math.pow(t/e,1/u)).toFixed(3),K=e*V*N/12,ce=K,Ce=0,Be=w===u?u-1:w;for(let Ze=2;Ze<=Be;Ze++)Ce=(e-ce)*V,ce+=Ce;return w===1?K:w===u?(e-ce)*V:Ce},b.DBCS=function(){throw new Error("DBCS is not implemented")},b.DCOUNT=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),F(V)},b.DCOUNTA=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),ne(V)},b.DDB=function(e,t,u,w,N){if(N=N===void 0?2:N,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N)))return a;if(e<0||t<0||u<0||w<0||N<=0||w>u)return s;if(t>=e)return 0;let V=0,K=0;for(let ce=1;ce<=w;ce++)K=Math.min(N/u*(e-V),e-t-V),V+=K;return K},b.DEC2BIN=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,3}$/.test(e)||e<-512||e>511)return s;if(e<0)return"1"+xt("0",9-(512+e).toString(2).length)+(512+e).toString(2);let u=parseInt(e,10).toString(2);return t===void 0?u:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=u.length?xt("0",t-u.length)+u:s},b.DEC2HEX=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,12}$/.test(e)||e<-549755813888||e>549755813887)return s;if(e<0)return(1099511627776+e).toString(16);let u=parseInt(e,10).toString(16);return t===void 0?u:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=u.length?xt("0",t-u.length)+u:s},b.DEC2OCT=function(e,t){if((e=U(e))instanceof Error)return e;if(!/^-?[0-9]{1,9}$/.test(e)||e<-536870912||e>536870911)return s;if(e<0)return(1073741824+e).toString(8);let u=parseInt(e,10).toString(8);return t===void 0?u:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=u.length?xt("0",t-u.length)+u:s},b.DECIMAL=function(e,t){return arguments.length<1?a:se(e=U(e),t=U(t))||(t===0?s:parseInt(e,t))},b.DEGREES=function(e){return(e=U(e))instanceof Error?e:180*e/Math.PI},b.DELTA=function(e,t){return t=t===void 0?0:t,ie(e=U(e),t=U(t))?a:e===t?1:0},b.DEVSQ=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=v.mean(e),u=0;for(let w=0;w<e.length;w++)u+=Math.pow(e[w]-t,2);return u},b.DGET=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];return N=q(typeof t=="string"?e[be(e,t)]:e[t]),w.length===0?a:w.length>1?s:N[w[0]]},b.DISC=function(e,t,u,w,N){if(ie(e=Ie(e),t=Ie(t),u=U(u),w=U(w),N=(N=U(N))||0))return a;if(u<=0||w<=0)return s;if(e>=t)return a;let V,K;switch(N){case 0:V=360,K=Ct(e,t,!1);break;case 1:case 3:V=365,K=zt(e,t,"D");break;case 2:V=360,K=zt(e,t,"D");break;case 4:V=360,K=Ct(e,t,!0);break;default:return s}return(w-u)/w*V/K},b.DMAX=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=N[w[0]];return I(w,(K=>{V<N[K]&&(V=N[K])})),V},b.DMIN=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=N[w[0]];return I(w,(K=>{V>N[K]&&(V=N[K])})),V},b.DOLLAR=function(e,t=2){if(e=U(e),isNaN(e))return a;let u={style:"currency",currency:"USD",minimumFractionDigits:t>=0?t:0,maximumFractionDigits:t>=0?t:0},w=(e=yt(e,t)).toLocaleString("en-US",u);return e<0?"$("+w.slice(2)+")":w},b.DOLLARDE=function(e,t){if(ie(e=U(e),t=U(t)))return a;if(t<0)return s;if(t>=0&&t<1)return h;t=parseInt(t,10);let u=parseInt(e,10);u+=e%1*Math.pow(10,Math.ceil(Math.log(t)/Math.LN10))/t;let w=Math.pow(10,Math.ceil(Math.log(t)/Math.LN2)+1);return u=Math.round(u*w)/w,u},b.DOLLARFR=function(e,t){if(ie(e=U(e),t=U(t)))return a;if(t<0)return s;if(t>=0&&t<1)return h;t=parseInt(t,10);let u=parseInt(e,10);return u+=e%1*Math.pow(10,-Math.ceil(Math.log(t)/Math.LN10))*t,u},b.DPRODUCT=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let ce=be(e,t);N=q(e[ce])}else N=q(e[t]);let V=[];I(w,(ce=>{V.push(N[ce])})),V=cr(V);let K=1;return I(V,(ce=>{K*=ce})),K},b.DSTDEV=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),V=cr(V),ve.S(V)},b.DSTDEVP=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),V=cr(V),ve.P(V)},b.DSUM=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),mt(V)},b.DURATION=function(){throw new Error("DURATION is not implemented")},b.DVAR=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),te.S(V)},b.DVARP=function(e,t,u){if(isNaN(t)&&typeof t!="string")return a;let w=jt(e,u),N=[];if(typeof t=="string"){let K=be(e,t);N=q(e[K])}else N=q(e[t]);let V=[];return I(w,(K=>{V.push(N[K])})),te.P(V)},b.EDATE=function(e,t){return(e=Ie(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),e.setMonth(e.getMonth()+t),e)},b.EFFECT=function(e,t){return ie(e=U(e),t=U(t))?a:e<=0||t<1?s:(t=parseInt(t,10),Math.pow(1+e/t,t)-1)},b.EOMONTH=function(e,t){return(e=Ie(e))instanceof Error?e:isNaN(t)?a:(t=parseInt(t,10),new Date(e.getFullYear(),e.getMonth()+t+1,0))},b.ERF=ir,b.ERFC=lr,b.ERFCPRECISE=fn,b.ERFPRECISE=hn,b.ERROR=lt,b.EVEN=function(e){return(e=U(e))instanceof Error?e:Qe(e,-2,-1)},b.EXACT=function(e,t){return arguments.length!==2?m:se(e,t)||(e=ze(e))===ze(t)},b.EXP=function(e){return arguments.length<1?m:arguments.length>1?A:(e=U(e))instanceof Error?e:e=Math.exp(e)},b.EXPON=z,b.EXPONDIST=gn,b.F=P,b.FACT=ut,b.FACTDOUBLE=function e(t){if((t=U(t))instanceof Error)return t;let u=Math.floor(t);return u<=0?1:u*e(u-2)},b.FALSE=function(){return!1},b.FDIST=mn,b.FDISTRT=bn,b.FIND=function(e,t,u){if(arguments.length<2)return m;e=ze(e),u=u===void 0?0:u;let w=(t=ze(t)).indexOf(e,u-1);return w===-1?a:w+1},b.FINV=yn,b.FINVRT=vn,b.FISHER=function(e){return(e=U(e))instanceof Error?e:Math.log((1+e)/(1-e))/2},b.FISHERINV=function(e){if((e=U(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},b.FIXED=Lr,b.FLOOR=gt,b.FLOORMATH=xn,b.FLOORPRECISE=wn,b.FORECAST=X,b.FREQUENCY=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=e.length,w=t.length,N=[];for(let V=0;V<=w;V++){N[V]=0;for(let K=0;K<u;K++)V===0?e[K]<=t[0]&&(N[0]+=1):V<w?e[K]>t[V-1]&&e[K]<=t[V]&&(N[V]+=1):V===w&&e[K]>t[w-1]&&(N[w]+=1)}return N},b.FTEST=jn,b.FV=Mt,b.FVSCHEDULE=function(e,t){if(ie(e=U(e),t=ke(Z(t))))return a;let u=t.length,w=e;for(let N=0;N<u;N++)w*=1+t[N];return w},b.GAMMA=de,b.GAMMADIST=Cn,b.GAMMAINV=En,b.GAMMALN=ye,b.GAMMALNPRECISE=An,b.GAUSS=function(e){return(e=U(e))instanceof Error?e:v.normal.cdf(e,0,1)-.5},b.GCD=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=e.length,u=e[0],w=u<0?-u:u;for(let N=1;N<t;N++){let V=e[N],K=V<0?-V:V;for(;w&&K;)w>K?w%=K:K%=w;w+=K}return w},b.GEOMEAN=function(){let e=ke(Z(arguments));return e instanceof Error?e:v.geomean(e)},b.GESTEP=function(e,t){return ie(t=t||0,e=U(e))?e:e>=t?1:0},b.GROWTH=function(e,t,u,w){if((e=ke(e))instanceof Error)return e;let N;if(t===void 0)for(t=[],N=1;N<=e.length;N++)t.push(N);if(u===void 0)for(u=[],N=1;N<=e.length;N++)u.push(N);if(ie(t=ke(t),u=ke(u)))return a;w===void 0&&(w=!0);let V=e.length,K,ce,Ce=0,Be=0,Ze=0,qe=0;for(N=0;N<V;N++){let et=t[N],ot=Math.log(e[N]);Ce+=et,Be+=ot,Ze+=et*ot,qe+=et*et}Ce/=V,Be/=V,Ze/=V,qe/=V,w?(K=(Ze-Ce*Be)/(qe-Ce*Ce),ce=Be-K*Ce):(K=Ze/qe,ce=0);let Ye=[];for(N=0;N<u.length;N++)Ye.push(Math.exp(ce+K*u[N]));return Ye},b.HARMEAN=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=e.length,u=0;for(let w=0;w<t;w++)u+=1/e[w];return t/u},b.HEX2BIN=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return s;let u=!(e.length!==10||e.substring(0,1).toLowerCase()!=="f"),w=u?parseInt(e,16)-1099511627776:parseInt(e,16);if(w<-512||w>511)return s;if(u)return"1"+xt("0",9-(512+w).toString(2).length)+(512+w).toString(2);let N=w.toString(2);return t===void 0?N:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=N.length?xt("0",t-N.length)+N:s},b.HEX2DEC=function(e){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return s;let t=parseInt(e,16);return t>=549755813888?t-1099511627776:t},b.HEX2OCT=function(e,t){if(!/^[0-9A-Fa-f]{1,10}$/.test(e))return s;let u=parseInt(e,16);if(u>536870911&&u<0xffe0000000)return s;if(u>=0xffe0000000)return(u-0xffc0000000).toString(8);let w=u.toString(8);return t===void 0?w:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=w.length?xt("0",t-w.length)+w:s},b.HLOOKUP=function(e,t,u,w){return Vt(e,oe(t),u,w)},b.HOUR=function(e){return(e=Ie(e))instanceof Error?e:e.getHours()},b.HYPGEOM=ge,b.HYPGEOMDIST=Ln,b.IF=function(e,t,u){return e instanceof Error?e:((t=!(arguments.length>=2)||t)==null&&(t=0),(u=arguments.length===3&&u)==null&&(u=0),e?t:u)},b.IFERROR=function(e,t){return Lt(e)?t:e},b.IFNA=function(e,t){return e===m?t:e},b.IFS=function(){for(let e=0;e<arguments.length/2;e++)if(arguments[2*e])return arguments[2*e+1];return m},b.IMABS=ar,b.IMAGINARY=at,b.IMARGUMENT=sr,b.IMCONJUGATE=function(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",u!==0?bt(t,-u,w):e},b.IMCOS=Jt,b.IMCOSH=Ir,b.IMCOT=function(e){return ie(st(e),at(e))?a:kt(Jt(e),Kt(e))},b.IMCSC=function(e){return e===!0||e===!1?a:ie(st(e),at(e))?s:kt("1",Kt(e))},b.IMCSCH=function(e){return e===!0||e===!1?a:ie(st(e),at(e))?s:kt("1",kr(e))},b.IMDIV=kt,b.IMEXP=function(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);w=w==="i"||w==="j"?w:"i";let N=Math.exp(t);return bt(N*Math.cos(u),N*Math.sin(u),w)},b.IMLN=function(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.log(Math.sqrt(t*t+u*u)),Math.atan(u/t),w)},b.IMLOG10=function(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.log(Math.sqrt(t*t+u*u))/Math.log(10),Math.atan(u/t)/Math.log(10),w)},b.IMLOG2=function(e){let t=st(e),u=at(e);if(ie(t,u))return a;let w=e.substring(e.length-1);return w=w==="i"||w==="j"?w:"i",bt(Math.log(Math.sqrt(t*t+u*u))/Math.log(2),Math.atan(u/t)/Math.log(2),w)},b.IMPOWER=function(e,t){if(ie(t=U(t),st(e),at(e)))return a;let u=e.substring(e.length-1);u=u==="i"||u==="j"?u:"i";let w=Math.pow(ar(e),t),N=sr(e);return bt(w*Math.cos(t*N),w*Math.sin(t*N),u)},b.IMPRODUCT=function(){let e=arguments[0];if(!arguments.length)return a;for(let t=1;t<arguments.length;t++){let u=st(e),w=at(e),N=st(arguments[t]),V=at(arguments[t]);if(ie(u,w,N,V))return a;e=bt(u*N-w*V,u*V+w*N)}return e},b.IMREAL=st,b.IMSEC=function(e){return e===!0||e===!1||ie(st(e),at(e))?a:kt("1",Jt(e))},b.IMSECH=function(e){return ie(st(e),at(e))?a:kt("1",Ir(e))},b.IMSIN=Kt,b.IMSINH=kr,b.IMSQRT=function(e){if(ie(st(e),at(e)))return a;let t=e.substring(e.length-1);t=t==="i"||t==="j"?t:"i";let u=Math.sqrt(ar(e)),w=sr(e);return bt(u*Math.cos(w/2),u*Math.sin(w/2),t)},b.IMSUB=function(e,t){let u=st(e),w=at(e),N=st(t),V=at(t);if(ie(u,w,N,V))return a;let K=e.substring(e.length-1),ce=t.substring(t.length-1),Ce="i";return(K==="j"||ce==="j")&&(Ce="j"),bt(u-N,w-V,Ce)},b.IMSUM=function(){if(!arguments.length)return a;let e=Z(arguments),t=e[0];for(let u=1;u<e.length;u++){let w=st(t),N=at(t),V=st(e[u]),K=at(e[u]);if(ie(w,N,V,K))return a;t=bt(w+V,N+K)}return t},b.IMTAN=function(e){return e===!0||e===!1||ie(st(e),at(e))?a:kt(Kt(e),Jt(e))},b.INDEX=function(e,t,u){let w=se(e,t,u);if(w)return w;if(!Array.isArray(e))return a;let N=e.length>0&&!Array.isArray(e[0]);return N&&!u?(u=t,t=1):(u=u||1,t=t||1),u<0||t<0?a:N&&t===1&&u<=e.length?e[u-1]:t<=e.length&&u<=e[t-1].length?e[t-1][u-1]:g},b.INFO=function(){throw new Error("INFO is not implemented")},b.INT=function(e){return(e=U(e))instanceof Error?e:Math.floor(e)},b.INTERCEPT=function(e,t){return ie(e=ke(e),t=ke(t))?a:e.length!==t.length?m:X(0,e,t)},b.INTRATE=function(){throw new Error("INTRATE is not implemented")},b.IPMT=Mr,b.IRR=function(e,t){if(t=t||0,ie(e=ke(Z(e)),t=U(t)))return a;let u=(Ye,et,ot)=>{let it=ot+1,vt=Ye[0];for(let pt=1;pt<Ye.length;pt++)vt+=Ye[pt]/Math.pow(it,(et[pt]-et[0])/365);return vt},w=(Ye,et,ot)=>{let it=ot+1,vt=0;for(let pt=1;pt<Ye.length;pt++){let Et=(et[pt]-et[0])/365;vt-=Et*Ye[pt]/Math.pow(it,Et+1)}return vt},N=[],V=!1,K=!1;for(let Ye=0;Ye<e.length;Ye++)N[Ye]=Ye===0?0:N[Ye-1]+365,e[Ye]>0&&(V=!0),e[Ye]<0&&(K=!0);if(!V||!K)return s;let ce,Ce,Be,Ze=t=t===void 0?.1:t,qe=!0;do Be=u(e,N,Ze),ce=Ze-Be/w(e,N,Ze),Ce=Math.abs(ce-Ze),Ze=ce,qe=Ce>1e-10&&Math.abs(Be)>1e-10;while(qe);return Ze},b.ISBLANK=function(e){return e===null},b.ISERR=wt,b.ISERROR=Lt,b.ISEVEN=function(e){return!(1&Math.floor(Math.abs(e)))},b.ISFORMULA=function(){throw new Error("ISFORMULA is not implemented")},b.ISLOGICAL=Ut,b.ISNA=function(e){return e===m},b.ISNONTEXT=function(e){return typeof e!="string"},b.ISNUMBER=St,b.ISO=Gr,b.ISODD=function(e){return!!(1&Math.floor(Math.abs(e)))},b.ISOWEEKNUM=wr,b.ISPMT=function(e,t,u,w){return ie(e=U(e),t=U(t),u=U(u),w=U(w))?a:w*e*(t/u-1)},b.ISREF=function(){throw new Error("ISREF is not implemented")},b.ISTEXT=Ot,b.KURT=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=v.mean(e),u=e.length,w=0;for(let N=0;N<u;N++)w+=Math.pow(e[N]-t,4);return w/=Math.pow(v.stdev(e,!0),4),u*(u+1)/((u-1)*(u-2)*(u-3))*w-3*(u-1)*(u-1)/((u-2)*(u-3))},b.LARGE=Ee,b.LCM=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;for(var t,u,w,N,V=1;(w=e.pop())!==void 0;){if(w===0)return 0;for(;w>1;){if(w%2){for(t=3,u=Math.floor(Math.sqrt(w));t<=u&&w%t;t+=2);N=t<=u?t:w}else N=2;for(w/=N,V*=N,t=e.length;t;e[--t]%N==0&&(e[t]/=N)==1&&e.splice(t,1));}}return V},b.LEFT=function(e,t){return se(e,t)||(e=ze(e),(t=U(t=t===void 0?1:t))instanceof Error||typeof e!="string"?a:e.substring(0,t))},b.LEN=function(e){return arguments.length===0?A:e instanceof Error?e:Array.isArray(e)?a:ze(e).length},b.LINEST=Fe,b.LN=function(e){return(e=U(e))instanceof Error?e:e===0?s:Math.log(e)},b.LOG=function(e,t){return se(e=U(e),t=U(t))||(e===0||t===0?s:Math.log(e)/Math.log(t))},b.LOG10=function(e){return(e=U(e))instanceof Error?e:e===0?s:Math.log(e)/Math.log(10)},b.LOGEST=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t)))||e.length!==t.length)return a;for(let w=0;w<e.length;w++)e[w]=Math.log(e[w]);let u=Fe(e,t);return u[0]=Math.round(1e6*Math.exp(u[0]))/1e6,u[1]=Math.round(1e6*Math.exp(u[1]))/1e6,u},b.LOGINV=In,b.LOGNORM=De,b.LOGNORMDIST=kn,b.LOGNORMINV=Mn,b.LOOKUP=function(e,t,u){t=Z(t),u=u?Z(u):t;let w=typeof e=="number",N=m;for(let V=0;V<t.length;V++){if(t[V]===e)return u[V];if(w&&t[V]<=e||typeof t[V]=="string"&&t[V].localeCompare(e)<0)N=u[V];else if(w&&t[V]>e)return N}return N},b.LOWER=function(e){return arguments.length!==1?a:ie(e=ze(e))?e:e.toLowerCase()},b.MATCH=function(e,t,u){if(!e||!t||(arguments.length===2&&(u=1),!((t=Z(t))instanceof Array))||u!==-1&&u!==0&&u!==1)return m;let w,N;for(let V=0;V<t.length;V++)if(u===1){if(t[V]===e)return V+1;t[V]<e&&(N?t[V]>N&&(w=V+1,N=t[V]):(w=V+1,N=t[V]))}else if(u===0){if(typeof e=="string"&&typeof t[V]=="string"){let K=e.toLowerCase().replace(/\?/g,".").replace(/\*/g,".*").replace(/~/g,"\\");if(new RegExp("^"+K+"$").test(t[V].toLowerCase()))return V+1}else if(t[V]===e)return V+1}else if(u===-1){if(t[V]===e)return V+1;t[V]>e&&(N?t[V]<N&&(w=V+1,N=t[V]):(w=V+1,N=t[V]))}return w||m},b.MAX=Ve,b.MAXA=function(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=D(e);return u=u.map((w=>w??0)),u.length===0?0:Math.max.apply(Math,u)},b.MDURATION=function(){throw new Error("MDURATION is not implemented")},b.MEDIAN=$e,b.MID=function(e,t,u){if(t==null)return a;if(ie(t=U(t),u=U(u))||typeof e!="string")return u;let w=t-1,N=w+u;return e.substring(w,N)},b.MIN=We,b.MINA=function(){let e=Z(arguments),t=se.apply(void 0,e);if(t)return t;let u=D(e);return u=u.map((w=>w??0)),u.length===0?0:Math.min.apply(Math,u)},b.MINUTE=function(e){return(e=Ie(e))instanceof Error?e:e.getMinutes()},b.MIRR=function(e,t,u){if(ie(e=ke(Z(e)),t=U(t),u=U(u)))return a;let w=e.length,N=[],V=[];for(let Ce=0;Ce<w;Ce++)e[Ce]<0?N.push(e[Ce]):V.push(e[Ce]);let K=-pr(u,V)*Math.pow(1+u,w-1),ce=pr(t,N)*(1+t);return Math.pow(K/ce,1/(w-1))-1},b.MMULT=function(e,t){return!Array.isArray(e)||!Array.isArray(t)||e.some((u=>!u.length))||t.some((u=>!u.length))||le(e).some((u=>typeof u!="number"))||le(t).some((u=>typeof u!="number"))||e[0].length!==t.length?a:Array(e.length).fill(0).map((()=>Array(t[0].length).fill(0))).map(((u,w)=>u.map(((N,V)=>e[w].reduce(((K,ce,Ce)=>K+ce*t[Ce][V]),0)))))},b.MOD=function(e,t){let u=se(e=U(e),t=U(t));if(u)return u;if(t===0)return h;let w=Math.abs(e%t);return w=e<0?t-w:w,t>0?w:-w},b.MODE=we,b.MODEMULT=Tn,b.MODESNGL=_n,b.MONTH=function(e){return(e=Ie(e))instanceof Error?e:e.getMonth()+1},b.MROUND=function(e,t){return se(e=U(e),t=U(t))||(e*t==0?0:e*t<0?s:Math.round(e/t)*t)},b.MULTINOMIAL=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=0,u=1;for(let w=0;w<e.length;w++)t+=e[w],u*=ut(e[w]);return ut(t)/u},b.MUNIT=function(e){return arguments.length>1?m:!(e=parseInt(e))||e<=0?a:Array(e).fill(0).map((()=>Array(e).fill(0))).map(((t,u)=>(t[u]=1,t)))},b.N=function(e){return St(e)?e:e instanceof Date?e.getTime():e===!0?1:e===!1?0:Lt(e)?e:0},b.NA=function(){return m},b.NEGBINOM=he,b.NEGBINOMDIST=Sn,b.NETWORKDAYS=Wt,b.NETWORKDAYSINTL=Nn,b.NOMINAL=function(e,t){return ie(e=U(e),t=U(t))?a:e<=0||t<1?s:(t=parseInt(t,10),(Math.pow(e+1,1/t)-1)*t)},b.NORM=Me,b.NORMDIST=On,b.NORMINV=Bn,b.NORMSDIST=Dn,b.NORMSINV=zn,b.NOT=function(e){return typeof e=="string"?a:e instanceof Error?e:!e},b.NOW=function(){return new Date},b.NPER=function(e,t,u,w,N){if(N=N===void 0?0:N,w=w===void 0?0:w,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N)))return a;if(e===0)return-(u+w)/t;{let V=t*(1+e*N)-w*e,K=u*e+t*(1+e*N);return Math.log(V/K)/Math.log(1+e)}},b.NPV=pr,b.NUMBERVALUE=function(e,t,u){return typeof(e=Te(e)?e:"")=="number"?e:typeof e!="string"?m:(t=t===void 0?".":t,u=u===void 0?",":u,Number(e.replace(t,".").replace(u,"")))},b.OCT2BIN=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return s;let u=!(e.length!==10||e.substring(0,1)!=="7"),w=u?parseInt(e,8)-1073741824:parseInt(e,8);if(w<-512||w>511)return s;if(u)return"1"+xt("0",9-(512+w).toString(2).length)+(512+w).toString(2);let N=w.toString(2);return t===void 0?N:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=N.length?xt("0",t-N.length)+N:s},b.OCT2DEC=function(e){if(!/^[0-7]{1,10}$/.test(e))return s;let t=parseInt(e,8);return t>=536870912?t-1073741824:t},b.OCT2HEX=function(e,t){if(!/^[0-7]{1,10}$/.test(e))return s;let u=parseInt(e,8);if(u>=536870912)return"ff"+(u+3221225472).toString(16);let w=u.toString(16);return t===void 0?w:isNaN(t)?a:t<0?s:(t=Math.floor(t))>=w.length?xt("0",t-w.length)+w:s},b.ODD=function(e){if((e=U(e))instanceof Error)return e;let t=Math.ceil(Math.abs(e));return t=1&t?t:t+1,e>=0?t:-t},b.ODDFPRICE=function(){throw new Error("ODDFPRICE is not implemented")},b.ODDFYIELD=function(){throw new Error("ODDFYIELD is not implemented")},b.ODDLPRICE=function(){throw new Error("ODDLPRICE is not implemented")},b.ODDLYIELD=function(){throw new Error("ODDLYIELD is not implemented")},b.OR=function(){let e=Z(arguments),t=a;for(let u=0;u<e.length;u++){if(e[u]instanceof Error)return e[u];e[u]!==void 0&&e[u]!==null&&typeof e[u]!="string"&&(t===a&&(t=!1),e[u]&&(t=!0))}return t},b.PDURATION=function(e,t,u){return ie(e=U(e),t=U(t),u=U(u))?a:e<=0?s:(Math.log(u)-Math.log(t))/Math.log(1+e)},b.PEARSON=Y,b.PERCENTILE=Q,b.PERCENTILEEXC=Rn,b.PERCENTILEINC=Hn,b.PERCENTRANK=k,b.PERCENTRANKEXC=Fn,b.PERCENTRANKINC=Pn,b.PERMUT=function(e,t){return ie(e=U(e),t=U(t))?a:ut(e)/ut(e-t)},b.PERMUTATIONA=function(e,t){return ie(e=U(e),t=U(t))?a:Math.pow(e,t)},b.PHI=function(e){return(e=U(e))instanceof Error?a:Math.exp(-.5*e*e)/2.5066282746310002},b.PI=function(){return Math.PI},b.PMT=Rt,b.POISSON=B,b.POISSONDIST=Un,b.POWER=Zt,b.PPMT=function(e,t,u,w,N,V){return N=N||0,V=V||0,ie(e=U(e),u=U(u),w=U(w),N=U(N),V=U(V))?a:Rt(e,u,w,N,V)-Mr(e,t,u,w,N,V)},b.PRICE=function(){throw new Error("PRICE is not implemented")},b.PRICEDISC=function(e,t,u,w,N){if(ie(e=Ie(e),t=Ie(t),u=U(u),w=U(w),N=(N=U(N))||0))return a;if(u<=0||w<=0)return s;if(e>=t)return a;let V,K;switch(N){case 0:V=360,K=Ct(e,t,!1);break;case 1:case 3:V=365,K=zt(e,t,"D");break;case 2:V=360,K=zt(e,t,"D");break;case 4:V=360,K=Ct(e,t,!0);break;default:return s}return w-u*w*K/V},b.PRICEMAT=function(){throw new Error("PRICEMAT is not implemented")},b.PROB=function(e,t,u,w){if(u===void 0)return 0;if(w=w===void 0?u:w,ie(e=ke(Z(e)),t=ke(Z(t)),u=U(u),w=U(w)))return a;if(u===w)return e.indexOf(u)>=0?t[e.indexOf(u)]:0;let N=e.sort(((ce,Ce)=>ce-Ce)),V=N.length,K=0;for(let ce=0;ce<V;ce++)N[ce]>=u&&N[ce]<=w&&(K+=t[e.indexOf(N[ce])]);return K},b.PRODUCT=tr,b.PRONETIC=function(){throw new Error("PRONETIC is not implemented")},b.PROPER=function(e){return ie(e)?e:isNaN(e)&&typeof e=="number"?a:(e=ze(e)).replace(/\w\S*/g,(t=>t.charAt(0).toUpperCase()+t.substr(1).toLowerCase()))},b.PV=function(e,t,u,w,N){return w=w||0,N=N||0,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N))?a:e===0?-u*t-w:((1-Math.pow(1+e,t))/e*u*(1+e*N)-w)/Math.pow(1+e,t)},b.QUARTILE=J,b.QUARTILEEXC=Vn,b.QUARTILEINC=Zn,b.QUOTIENT=function(e,t){return se(e=U(e),t=U(t))||parseInt(e/t,10)},b.RADIANS=function(e){return(e=U(e))instanceof Error?e:e*Math.PI/180},b.RAND=function(){return Math.random()},b.RANDBETWEEN=function(e,t){return se(e=U(e),t=U(t))||e+Math.ceil((t-e+1)*Math.random())-1},b.RANK=ue,b.RANKAVG=Yn,b.RANKEQ=Gn,b.RATE=function(e,t,u,w,N,V){if(V=V===void 0?.01:V,w=w===void 0?0:w,N=N===void 0?0:N,ie(e=U(e),t=U(t),u=U(u),w=U(w),N=U(N),V=U(V)))return a;let K=1e-10,ce=V;N=N?1:0;for(let Ce=0;Ce<20;Ce++){if(ce<=-1)return s;let Be,Ze,qe;if(Math.abs(ce)<K?Be=u*(1+e*ce)+t*(1+ce*N)*e+w:(Ze=Math.pow(1+ce,e),Be=u*Ze+t*(1/ce+N)*(Ze-1)+w),Math.abs(Be)<K)return ce;if(Math.abs(ce)<K)qe=u*e+t*N*e;else{Ze=Math.pow(1+ce,e);let Ye=e*Math.pow(1+ce,e-1);qe=u*Ye+t*(1/ce+N)*Ye+t*(-1/(ce*ce))*(Ze-1)}ce-=Be/qe}return ce},b.RECEIVED=function(){throw new Error("RECEIVED is not implemented")},b.REPLACE=function(e,t,u,w){return ie(t=U(t),u=U(u))||typeof e!="string"||typeof w!="string"?a:e.substr(0,t-1)+w+e.substr(t-1+u)},b.REPT=xt,b.RIGHT=function(e,t){return se(e,t)||(e=ze(e),(t=U(t=t===void 0?1:t))instanceof Error?t:e.substring(e.length-t))},b.ROMAN=function(e){if((e=U(e))instanceof Error)return e;let t=String(e).split(""),u=["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM","","X","XX","XXX","XL","L","LX","LXX","LXXX","XC","","I","II","III","IV","V","VI","VII","VIII","IX"],w="",N=3;for(;N--;)w=(u[+t.pop()+10*N]||"")+w;return new Array(+t.join("")+1).join("M")+w},b.ROUND=yt,b.ROUNDDOWN=function(e,t){return se(e=U(e),t=U(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},b.ROUNDUP=function(e,t){return se(e=U(e),t=U(t))||(e>0?1:-1)*Math.ceil(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},b.ROW=function(e,t){return arguments.length!==2?m:t<0?s:e instanceof Array&&typeof t=="number"?e.length!==0?v.row(e,t):void 0:a},b.ROWS=function(e){return arguments.length!==1?m:e instanceof Array?e.length===0?0:v.rows(e):a},b.RRI=function(e,t,u){return ie(e=U(e),t=U(t),u=U(u))?a:e===0||t===0?s:Math.pow(u/t,1/e)-1},b.RSQ=function(e,t){return ie(e=ke(Z(e)),t=ke(Z(t)))?a:Math.pow(Y(e,t),2)},b.SEARCH=function(e,t,u){let w;return typeof e!="string"||typeof t!="string"?a:(u=u===void 0?0:u,w=t.toLowerCase().indexOf(e.toLowerCase(),u-1)+1,w===0?a:w)},b.SEC=function(e){return(e=U(e))instanceof Error?e:1/Math.cos(e)},b.SECH=function(e){return(e=U(e))instanceof Error?e:2/(Math.exp(e)+Math.exp(-e))},b.SECOND=function(e){return(e=Ie(e))instanceof Error?e:e.getSeconds()},b.SERIESSUM=function(e,t,u,w){if(ie(e=U(e),t=U(t),u=U(u),w=ke(w)))return a;let N=w[0]*Math.pow(e,t);for(let V=1;V<w.length;V++)N+=w[V]*Math.pow(e,t+V*u);return N},b.SHEET=function(){throw new Error("SHEET is not implemented")},b.SHEETS=function(){throw new Error("SHEETS is not implemented")},b.SIGN=function(e){return(e=U(e))instanceof Error?e:e<0?-1:e===0?0:1},b.SIN=function(e){return(e=U(e))instanceof Error?e:Math.sin(e)},b.SINH=function(e){return(e=U(e))instanceof Error?e:(Math.exp(e)-Math.exp(-e))/2},b.SKEW=pe,b.SKEWP=Wn,b.SLN=function(e,t,u){return ie(e=U(e),t=U(t),u=U(u))?a:u===0?s:(e-t)/u},b.SLOPE=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=v.mean(t),w=v.mean(e),N=t.length,V=0,K=0;for(let ce=0;ce<N;ce++)V+=(t[ce]-u)*(e[ce]-w),K+=Math.pow(t[ce]-u,2);return V/K},b.SMALL=ee,b.SORT=function(e,t=1,u=1,w=!1){if(!e||!Array.isArray(e))return m;if(e.length===0)return 0;if(!(t=U(t))||t<1||(u=U(u))!==1&&u!==-1)return a;if(typeof(w=je(w))!="boolean")return d;let N=ce=>ce.sort(((Ce,Be)=>(Ce=ze(Ce[t-1]),Be=ze(Be[t-1]),u===1?Ce<Be?-1*u:u:Ce>Be?u:-1*u))),V=W(e),K=w?oe(V):V;return t>=1&&t<=K[0].length?w?oe(N(K)):N(K):a},b.SQRT=function(e){return(e=U(e))instanceof Error?e:e<0?s:Math.sqrt(e)},b.SQRTPI=function(e){return(e=U(e))instanceof Error?e:Math.sqrt(e*Math.PI)},b.STANDARDIZE=function(e,t,u){return ie(e=U(e),t=U(t),u=U(u))?a:(e-t)/u},b.STDEV=ve,b.STDEVA=function(){let e=fe.apply(this,arguments);return Math.sqrt(e)},b.STDEVP=qn,b.STDEVPA=function(){let e=Le.apply(this,arguments),t=Math.sqrt(e);return isNaN(t)&&(t=s),t},b.STDEVS=Xn,b.STEYX=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=v.mean(t),w=v.mean(e),N=t.length,V=0,K=0,ce=0;for(let Ce=0;Ce<N;Ce++)V+=Math.pow(e[Ce]-w,2),K+=(t[Ce]-u)*(e[Ce]-w),ce+=Math.pow(t[Ce]-u,2);return Math.sqrt((V-K*K/ce)/(N-2))},b.SUBSTITUTE=function(e,t,u,w){if(arguments.length<3)return m;if(e&&t){if(w===void 0)return e.split(t).join(u);{if(w=Math.floor(Number(w)),Number.isNaN(w)||w<=0)return a;let N=0,V=0;for(;N>-1&&e.indexOf(t,N)>-1;)if(N=e.indexOf(t,N+1),V++,N>-1&&V===w)return e.substring(0,N)+u+e.substring(N+t.length);return e}}return e},b.SUBTOTAL=function(e,t){if((e=U(e))instanceof Error)return e;switch(e){case 1:case 101:return ht(t);case 2:case 102:return F(t);case 3:case 103:return ne(t);case 4:case 104:return Ve(t);case 5:case 105:return We(t);case 6:case 106:return tr(t);case 7:case 107:return ve.S(t);case 8:case 108:return ve.P(t);case 9:case 109:return mt(t);case 10:case 110:return te.S(t);case 11:case 111:return te.P(t)}},b.SUM=mt,b.SUMIF=function(e,t,u){if(e=Z(e),u=u?Z(u):e,e instanceof Error)return e;if(t==null||t instanceof Error)return 0;let w=0,N=t==="*",V=N?null:dt(t+"");for(let K=0;K<e.length;K++){let ce=e[K],Ce=u[K];if(N)w+=ce;else{let Be=[Xe(ce,He)].concat(V);w+=ft(Be)?Ce:0}}return w},b.SUMIFS=function(){let e=M(arguments),t=ke(Z(e.shift()));if(t instanceof Error)return t;let u=e,w=u.length/2;for(let V=0;V<w;V++)u[2*V]=Z(u[2*V]);let N=0;for(let V=0;V<t.length;V++){let K=!1;for(let ce=0;ce<w;ce++){let Ce=u[2*ce][V],Be=u[2*ce+1],Ze=!1;if(Be===void 0||Be==="*")Ze=!0;else{let qe=dt(Be+""),Ye=[Xe(Ce,He)].concat(qe);Ze=ft(Ye)}if(!Ze){K=!1;break}K=!0}K&&(N+=t[V])}return N},b.SUMPRODUCT=function(){if(!arguments||arguments.length===0)return a;let e=arguments.length+1,t,u,w,N,V=0;for(let K=0;K<arguments[0].length;K++)if(arguments[0][K]instanceof Array)for(let ce=0;ce<arguments[0][K].length;ce++){for(t=1,u=1;u<e;u++){let Ce=arguments[u-1][K][ce];if(Ce instanceof Error)return Ce;if(N=U(Ce),N instanceof Error)return N;t*=N}V+=t}else{for(t=1,u=1;u<e;u++){let ce=arguments[u-1][K];if(ce instanceof Error)return ce;if(w=U(ce),w instanceof Error)return w;t*=w}V+=t}return V},b.SUMSQ=function(){let e=ke(Z(arguments));if(e instanceof Error)return e;let t=0,u=e.length;for(let w=0;w<u;w++)t+=St(e[w])?e[w]*e[w]:0;return t},b.SUMX2MY2=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=0;for(let w=0;w<e.length;w++)u+=e[w]*e[w]-t[w]*t[w];return u},b.SUMX2PY2=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=0;e=ke(Z(e)),t=ke(Z(t));for(let w=0;w<e.length;w++)u+=e[w]*e[w]+t[w]*t[w];return u},b.SUMXMY2=function(e,t){if(ie(e=ke(Z(e)),t=ke(Z(t))))return a;let u=0;e=Z(e),t=Z(t);for(let w=0;w<e.length;w++)u+=Math.pow(e[w]-t[w],2);return u},b.SWITCH=function(){let e;if(arguments.length>0){let t=arguments[0],u=arguments.length-1,w=Math.floor(u/2),N=!1,V=u%2!=0,K=u%2==0?null:arguments[arguments.length-1];if(w){for(let ce=0;ce<w;ce++)if(t===arguments[2*ce+1]){e=arguments[2*ce+2],N=!0;break}}N||(e=V?K:m)}else e=a;return e},b.SYD=function(e,t,u,w){return ie(e=U(e),t=U(t),u=U(u),w=U(w))?a:u===0||w<1||w>u?s:(e-t)*(u-(w=parseInt(w,10))+1)*2/(u*(u+1))},b.T=function(e){return e instanceof Error||typeof e=="string"?e:""},b.TAN=function(e){return(e=U(e))instanceof Error?e:Math.tan(e)},b.TANH=function(e){if((e=U(e))instanceof Error)return e;let t=Math.exp(2*e);return(t-1)/(t+1)},b.TBILLEQ=function(e,t,u){return ie(e=Ie(e),t=Ie(t),u=U(u))?a:u<=0||e>t||t-e>31536e6?s:365*u/(360-u*Ct(e,t,!1))},b.TBILLPRICE=function(e,t,u){return ie(e=Ie(e),t=Ie(t),u=U(u))?a:u<=0||e>t||t-e>31536e6?s:100*(1-u*Ct(e,t,!1)/360)},b.TBILLYIELD=function(e,t,u){return ie(e=Ie(e),t=Ie(t),u=U(u))?a:u<=0||e>t||t-e>31536e6?s:360*(100-u)/(u*Ct(e,t,!1))},b.TDIST=Jn,b.TDISTRT=Kn,b.TEXT=function(e,t){if(e===void 0||e instanceof Error||t instanceof Error)return m;if(t==null)return"";if(typeof t=="number")return String(t);if(typeof t!="string")return a;let u=t.startsWith("$")?"$":"",w=t.endsWith("%");return w&&(e*=100),e=(e=Lr(e,(t=t.replace(/%/g,"").replace(/\$/g,"")).split(".")[1].match(/0/g).length,!t.includes(","))).startsWith("-")?"-"+u+(e=e.replace("-","")):u+e,w&&(e+="%"),e},b.TEXTJOIN=function(e,t,...u){if(typeof t!="boolean"&&(t=je(t)),arguments.length<3)return m;e=e??"";let w=Z(u),N=t?w.filter((V=>V)):w;if(Array.isArray(e)){e=Z(e);let V=N.map((ce=>[ce])),K=0;for(let ce=0;ce<V.length-1;ce++)V[ce].push(e[K]),K++,K===e.length&&(K=0);return N=Z(V),N.join("")}return N.join(e)},b.TIME=function(e,t,u){return ie(e=U(e),t=U(t),u=U(u))?a:e<0||t<0||u<0?s:(3600*e+60*t+u)/86400},b.TIMEVALUE=function(e){return(e=Ie(e))instanceof Error?e:(3600*e.getHours()+60*e.getMinutes()+e.getSeconds())/86400},b.TINV=$n,b.TODAY=function(){return Gt(new Date)},b.TRANSPOSE=function(e){return e?oe(W(e)):m},b.TREND=function(e,t,u){if(ie(e=ke(Z(e)),t=ke(Z(t)),u=ke(Z(u))))return a;let w=Fe(e,t),N=w[0],V=w[1],K=[];return u.forEach((ce=>{K.push(N*ce+V)})),K},b.TRIM=function(e){return(e=ze(e))instanceof Error?e:e.replace(/\s+/g," ").trim()},b.TRIMMEAN=function(e,t){if(ie(e=ke(Z(e)),t=U(t)))return a;let u=gt(e.length*t,2)/2;return v.mean((N=(N=u)||1,(w=q(e.sort(((V,K)=>V-K)),u))&&typeof w.slice=="function"?w.slice(0,w.length-N):w));var w,N},b.TRUE=function(){return!0},b.TRUNC=function(e,t){return se(e=U(e),t=U(t))||(e>0?1:-1)*Math.floor(Math.abs(e)*Math.pow(10,t))/Math.pow(10,t)},b.TTEST=Qn,b.TYPE=function(e){return St(e)?1:Ot(e)?2:Ut(e)?4:Lt(e)?16:Array.isArray(e)?64:void 0},b.UNICHAR=Jr,b.UNICODE=Kr,b.UNIQUE=Bt,b.UPPER=function(e){return(e=ze(e))instanceof Error?e:e.toUpperCase()},b.VALUE=function(e){let t=se(e);if(t)return t;if(typeof e=="number")return e;if(Te(e)||(e=""),typeof e!="string")return a;let u=/(%)$/.test(e)||/^(%)/.test(e);if((e=(e=(e=e.replace(/^[^0-9-]{0,3}/,"")).replace(/[^0-9]{0,3}$/,"")).replace(/[ ,]/g,""))==="")return 0;let w=Number(e);return isNaN(w)?a:(w=w||0,u&&(w*=.01),w)},b.VAR=te,b.VARA=fe,b.VARP=eo,b.VARPA=Le,b.VARS=to,b.VDB=function(){throw new Error("VDB is not implemented")},b.VLOOKUP=Vt,b.WEEKDAY=function(e,t){if((e=Ie(e))instanceof Error)return e;t===void 0&&(t=1);let u=e.getDay();return qr[t][u]},b.WEEKNUM=function(e,t){if((e=Ie(e))instanceof Error)return e;if(t===void 0&&(t=1),t===21)return wr(e);let u=Wr[t],w=new Date(e.getFullYear(),0,1),N=w.getDay()<u?1:0;return w-=24*Math.abs(w.getDay()-u)*60*60*1e3,Math.floor((e-w)/864e5/7+1)+N},b.WEIBULL=Oe,b.WEIBULLDIST=ro,b.WORKDAY=qt,b.WORKDAYINTL=no,b.XIRR=function(e,t,u){if(ie(e=ke(Z(e)),t=Pe(Z(t)),u=U(u)))return a;let w=(Ye,et,ot)=>{let it=ot+1,vt=Ye[0];for(let pt=1;pt<Ye.length;pt++)vt+=Ye[pt]/Math.pow(it,It(et[pt],et[0])/365);return vt},N=(Ye,et,ot)=>{let it=ot+1,vt=0;for(let pt=1;pt<Ye.length;pt++){let Et=It(et[pt],et[0])/365;vt-=Et*Ye[pt]/Math.pow(it,Et+1)}return vt},V=!1,K=!1;for(let Ye=0;Ye<e.length;Ye++)e[Ye]>0&&(V=!0),e[Ye]<0&&(K=!0);if(!V||!K)return s;let ce,Ce,Be,Ze=u=u||.1,qe=!0;do Be=w(e,t,Ze),ce=Ze-Be/N(e,t,Ze),Ce=Math.abs(ce-Ze),Ze=ce,qe=Ce>1e-10&&Math.abs(Be)>1e-10;while(qe);return Ze},b.XNPV=function(e,t,u){if(ie(e=U(e),t=ke(Z(t)),u=Pe(Z(u))))return a;let w=0;for(let N=0;N<t.length;N++)w+=t[N]/Math.pow(1+e,It(u[N],u[0])/365);return w},b.XOR=function(){let e=Z(arguments),t=a;for(let u=0;u<e.length;u++){if(e[u]instanceof Error)return e[u];e[u]!==void 0&&e[u]!==null&&typeof e[u]!="string"&&(t===a&&(t=0),e[u]&&t++)}return t===a?t:!!(1&Math.floor(Math.abs(t)))},b.YEAR=function(e){return(e=Ie(e))instanceof Error?e:e.getFullYear()},b.YEARFRAC=nr,b.YIELD=function(){throw new Error("YIELD is not implemented")},b.YIELDDISC=function(){throw new Error("YIELDDISC is not implemented")},b.YIELDMAT=function(){throw new Error("YIELDMAT is not implemented")},b.Z=Ke,b.ZTEST=oo,b.utils=io}},j={};function T(H){var b=j[H];if(b!==void 0)return b.exports;var l=j[H]={exports:{}};return c[H].call(l.exports,l,l.exports,T),l.exports}T.g=(function(){if(typeof globalThis=="object")return globalThis;try{return this||new Function("return this")()}catch{if(typeof window=="object")return window}})();var G=T(960);n=G})(),n}))}),Io=yr((exports,module)=>{!jSuites&&typeof Tr=="function"&&(jSuites=Ao());var jSuites;!formula&&typeof Tr=="function"&&(formula=Lo());var formula;(function(r,p){typeof exports=="object"&&typeof module<"u"?module.exports=p():typeof define=="function"&&define.amd?define(p):r.jspreadsheet=p()})(exports,(function(){var jspreadsheet;return(function(){"use strict";var __webpack_modules__={805:function(r,p){let n=function(T){let G=this,H=[];for(let b=0;b<T.length;b++){let l=T[b].x,v=T[b].y,S=G.options.columns[l].name?G.options.columns[l].name:l;H[v]||(H[v]={row:v,data:{}}),H[v].data[S]=T[b].value}return H.filter((function(b){return b!=null}))},c=function(T,G){let H=this,b=j.call(H.parent,"onbeforesave",H.parent,H,G);if(b)G=b;else if(b===!1)return!1;jSuites.ajax({url:T,method:"POST",dataType:"json",data:{data:JSON.stringify(G)},success:function(l){j.call(H,"onsave",H.parent,H,G)}})},j=function(T){let G=this,H=null,b=G.parent?G.parent:G;if(!b.ignoreEvents&&(typeof b.config.onevent=="function"&&(H=b.config.onevent.apply(this,arguments)),typeof b.config[T]=="function"&&(H=b.config[T].apply(this,Array.prototype.slice.call(arguments,1))),typeof b.plugins=="object")){let l=Object.keys(b.plugins);for(let v=0;v<l.length;v++){let S=l[v],C=b.plugins[S];typeof C.onevent=="function"&&(H=C.onevent.apply(this,arguments))}}if(T=="onafterchanges"){let l=arguments;if(typeof b.plugins=="object"&&Object.entries(b.plugins).forEach((function([,v]){typeof v.persistence=="function"&&v.persistence(G,"setValue",{data:l[2]})})),G.options.persistence){let v=G.options.persistence==1?G.options.url:G.options.persistence,S=n.call(G,arguments[2]);c.call(G,v,S)}}return H};p.A=j},829:function(r,p,n){n.d(p,{F8:function(){return G},N$:function(){return T},dr:function(){return H}});var c=n(530),j=n(657);let T=function(b){let l=this;if(l.options.filters){b=parseInt(b),l.resetSelection();let v=[];if(l.options.columns[b].type=="checkbox")v.push({id:"true",name:"True"}),v.push({id:"false",name:"False"});else{let h=[],a=!1;for(let d=0;d<l.options.data.length;d++){let s=l.options.data[d][b],m=l.records[d][b].element.innerHTML;s&&m?h[s]=m:a=!0}let g=Object.keys(h);v=[];for(let d=0;d<g.length;d++)v.push({id:g[d],name:h[g[d]]});a&&v.push({value:"",id:"",name:"(Blanks)"})}let S=document.createElement("div");l.filter.children[b+1].innerHTML="",l.filter.children[b+1].appendChild(S),l.filter.children[b+1].style.paddingLeft="0px",l.filter.children[b+1].style.paddingRight="0px",l.filter.children[b+1].style.overflow="initial";let C={data:v,multiple:!0,autocomplete:!0,opened:!0,value:l.filters[b]!==void 0?l.filters[b]:null,width:"100%",position:l.options.tableOverflow==1||l.parent.config.fullscreen==1,onclose:function(h){H.call(l),l.filters[b]=h.dropdown.getValue(!0),l.filter.children[b+1].innerHTML=h.dropdown.getText(),l.filter.children[b+1].style.paddingLeft="",l.filter.children[b+1].style.paddingRight="",l.filter.children[b+1].style.overflow="",G.call(l,b),j.G9.call(l)}};jSuites.dropdown(S,C)}else console.log("Jspreadsheet: filters not enabled.")},G=function(b){let l=this;if(!b)for(let C=0;C<l.filter.children.length;C++)l.filters[C]&&(b=C);let v=function(C,h,a){for(let g=0;g<C.length;g++){let d=""+l.options.data[a][h],s=""+l.records[a][h].element.innerHTML;if(C[g]==d||C[g]==s)return!0}return!1},S=l.filters[b];l.results=[];for(let C=0;C<l.options.data.length;C++)v(S,b,C)&&l.results.push(C);l.results.length||(l.results=null),c.hG.call(l)},H=function(){let b=this;if(b.options.filters)for(let l=0;l<b.filter.children.length;l++)b.filter.children[l].innerHTML="&nbsp;",b.filters[l]=null;b.results=null,c.hG.call(b)}},160:function(r,p,n){n.d(p,{e:function(){return j}});var c=n(530);let j=function(T){let G=this;if(T&&(G.options.footers=T),G.options.footers){G.tfoot||(G.tfoot=document.createElement("tfoot"),G.table.appendChild(G.tfoot));for(let H=0;H<G.options.footers.length;H++){let b;if(G.tfoot.children[H])b=G.tfoot.children[H];else{b=document.createElement("tr");let l=document.createElement("td");b.appendChild(l),G.tfoot.appendChild(b)}for(let l=0;l<G.headers.length;l++){let v;if(G.options.footers[H][l]||(G.options.footers[H][l]=""),G.tfoot.children[H].children[l+1])v=G.tfoot.children[H].children[l+1];else{v=document.createElement("td"),b.appendChild(v);let S=G.options.columns[l].align||G.options.defaultColAlign||"center";v.style.textAlign=S}v.textContent=c.$x.call(G,+G.records.length+l,H,G.options.footers[H][l]),v.style.display=G.cols[l].colElement.style.display}}}}},296:function(r,p,n){n.d(p,{w:function(){return c}});let c=function(){let j=this,T=0;if(j.options.freezeColumns>0)for(let G=0;G<j.options.freezeColumns;G++){let H;H=j.options.columns&&j.options.columns[G]&&j.options.columns[G].width!==void 0?parseInt(j.options.columns[G].width):j.options.defaultColWidth!==void 0?parseInt(j.options.defaultColWidth):100,T+=H}return T}},978:function(r,p,n){n.r(p),n.d(p,{createFromTable:function(){return S},getCaretIndex:function(){return j},getCellNameFromCoords:function(){return H},getColumnName:function(){return G},getCoordsFromCellName:function(){return b},getCoordsFromRange:function(){return l},invert:function(){return T},parseCSV:function(){return v}});var c=n(689);let j=function(C){let h;h=this.config.root?this.config.root:window;let a=0,g=h.getSelection();if(g&&g.rangeCount!==0){let d=g.getRangeAt(0),s=d.cloneRange();s.selectNodeContents(C),s.setEnd(d.endContainer,d.endOffset),a=s.toString().length}return a},T=function(C){let h=[],a=Object.keys(C);for(let g=0;g<a.length;g++)h[C[a[g]]]=a[g];return h},G=function(C){let h,a=C+1,g="";for(;a>0;)h=(a-1)%26,g=String.fromCharCode(65+h).toString()+g,a=parseInt((a-h)/26);return g},H=function(C,h){return G(parseInt(C))+(parseInt(h)+1)},b=function(C){let h=/^[a-zA-Z]+/.exec(C);if(h){let a=0;for(let d=0;d<h[0].length;d++)a+=parseInt(h[0].charCodeAt(d)-64)*Math.pow(26,h[0].length-1-d);a--,a<0&&(a=0);let g=parseInt(/[0-9]+$/.exec(C))||null;return g>0&&g--,[a,g]}},l=function(C){let[h,a]=C.split(":");return[...b(h),...b(a)]},v=function(C,h){h=h||",",C=C.replace(/\r?\n$|\r$|\n$/g,"");let a=[],g=!1,d=0,s=0,m=0;for(let A=0;A<C.length;A++){let L=C[A],O=C[A+1];a[s]=a[s]||[],a[s][m]=a[s][m]||"",L=='"'&&g&&O=='"'?(a[s][m]+=L,++A):L!='"'?L!=h||g?L!="\r"||O!=`
`||g?L==`
`&&!g||L=="\r"&&!g?(++s,d=Math.max(d,m),m=0):a[s][m]+=L:(++s,d=Math.max(d,m),m=0,++A):++m:g=!g}return a.forEach(((A,L)=>{for(let O=A.length;O<=d;O++)A.push("")})),a},S=function(C,h){if(C.tagName=="TABLE"){h||(h={}),h.columns=[],h.data=[];let a=C.querySelectorAll("colgroup > col");if(a.length)for(let D=0;D<a.length;D++){let W=a[D].style.width;W||(W=a[D].getAttribute("width")),W&&(h.columns[D]||(h.columns[D]={}),h.columns[D].width=W)}let g=function(D,W){let Z=D.getBoundingClientRect(),le=Z.width>50?Z.width:50;h.columns[W]||(h.columns[W]={}),D.getAttribute("data-celltype")?h.columns[W].type=D.getAttribute("data-celltype"):h.columns[W].type="text",h.columns[W].width=le+"px",h.columns[W].title=D.innerHTML,D.style.textAlign&&(h.columns[W].align=D.style.textAlign),(Z=D.getAttribute("name"))&&(h.columns[W].name=Z),(Z=D.getAttribute("id"))&&(h.columns[W].id=Z),(Z=D.getAttribute("data-mask"))&&(h.columns[W].mask=Z)},d=[],s=C.querySelectorAll(":scope > thead > tr");if(s.length){for(let D=0;D<s.length-1;D++){let W=[];for(let Z=0;Z<s[D].children.length;Z++){let le={title:s[D].children[Z].textContent,colspan:s[D].children[Z].getAttribute("colspan")||1};W.push(le)}d.push(W)}s=s[s.length-1].children;for(let D=0;D<s.length;D++)g(s[D],D)}let m=0,A={},L={},O={},M={},I=C.querySelectorAll(":scope > tr, :scope > tbody > tr");for(let D=0;D<I.length;D++)if(h.data[m]=[],h.parseTableFirstRowAsHeader!=1||s.length||D!=0){for(let W=0;W<I[D].children.length;W++){let Z=I[D].children[W].getAttribute("data-formula");Z?Z.substr(0,1)!="="&&(Z="="+Z):Z=I[D].children[W].innerHTML,h.data[m].push(Z);let le=(0,c.t3)([W,D]),me=I[D].children[W].getAttribute("class");me&&(M[le]=me);let q=parseInt(I[D].children[W].getAttribute("colspan"))||0,oe=parseInt(I[D].children[W].getAttribute("rowspan"))||0;(q||oe)&&(A[le]=[q||1,oe||1]),I[D].children[W].style&&I[D].children[W].style.display=="none"&&(I[D].children[W].style.display="");let be=I[D].children[W].getAttribute("style");be&&(O[le]=be),I[D].children[W].classList.contains("styleBold")&&(O[le]?O[le]+="; font-weight:bold;":O[le]="font-weight:bold;")}I[D].style&&I[D].style.height&&(L[D]={height:I[D].style.height}),m++}else for(let W=0;W<I[D].children.length;W++)g(I[D].children[W],W);if(Object.keys(d).length>0&&(h.nestedHeaders=d),Object.keys(O).length>0&&(h.style=O),Object.keys(A).length>0&&(h.mergeCells=A),Object.keys(L).length>0&&(h.rows=L),Object.keys(M).length>0&&(h.classes=M),I=C.querySelectorAll("tfoot tr"),I.length){let D=[];for(let W=0;W<I.length;W++){let Z=[];for(let le=0;le<I[W].children.length;le++)Z.push(I[W].children[le].textContent);D.push(Z)}Object.keys(D).length>0&&(h.footers=D)}if(h.parseTableAutoCellType==1){let D=[];for(let W=0;W<h.columns.length;W++){let Z=!0,le=!0;D[W]=[];for(let q=0;q<h.data.length;q++){let oe=h.data[q][W];D[W][oe]||(D[W][oe]=0),D[W][oe]++,oe.length>25&&(Z=!1),oe.length==10&&oe.substr(4,1)=="-"&&oe.substr(7,1)=="-"||(le=!1)}let me=Object.keys(D[W]).length;le?h.columns[W].type="calendar":Z==1&&me>1&&me<=parseInt(.1*h.data.length)&&(h.columns[W].type="dropdown",h.columns[W].source=Object.keys(D[W]))}}return h}console.log("Element is not a table")}},911:function(r,p,n){n.d(p,{Dh:function(){return l},ZS:function(){return h},tN:function(){return C}});var c=n(805),j=n(689),T=n(530),G=n(910),H=n(94),b=n(657);let l=function(a){let g=this;if(g.ignoreHistory!=1){let d=++g.historyIndex;g.history=g.history=g.history.slice(0,d+1),g.history[d]=a}},v=function(a,g){let d=this,s=g.insertBefore?+g.rowNumber:g.rowNumber+1;if(d.options.search==1&&d.results&&d.results.length!=d.rows.length&&d.resetSearch(),a==1){let m=g.numOfRows;for(let A=s;A<m+s;A++)d.rows[A].element.parentNode.removeChild(d.rows[A].element);d.records.splice(s,m),d.options.data.splice(s,m),d.rows.splice(s,m),b.at.call(d,1,s,m+s-1)}else{let m=g.rowRecords.map((O=>[...O]));d.records=(0,j.Hh)(d.records,s,m);let A=g.rowData.map((O=>[...O]));d.options.data=(0,j.Hh)(d.options.data,s,A),d.rows=(0,j.Hh)(d.rows,s,g.rowNode);let L=0;for(let O=s;O<g.numOfRows+s;O++)d.tbody.insertBefore(g.rowNode[L].element,d.tbody.children[O]),L++}for(let m=s;m<d.rows.length;m++)d.rows[m].y=m;for(let m=s;m<d.records.length;m++)for(let A=0;A<d.records[m].length;A++)d.records[m][A].y=m;d.options.pagination>0&&d.page(d.pageNumber),T.o8.call(d)},S=function(a,g){let d=this,s=g.insertBefore?g.columnNumber:g.columnNumber+1;if(a==1){let m=g.numOfColumns;d.options.columns.splice(s,m);for(let A=s;A<m+s;A++)d.headers[A].parentNode.removeChild(d.headers[A]),d.cols[A].colElement.parentNode.removeChild(d.cols[A].colElement);d.headers.splice(s,m),d.cols.splice(s,m);for(let A=0;A<g.data.length;A++){for(let L=s;L<m+s;L++)d.records[A][L].element.parentNode.removeChild(d.records[A][L].element);d.records[A].splice(s,m),d.options.data[A].splice(s,m)}if(d.options.footers)for(let A=0;A<d.options.footers.length;A++)d.options.footers[A].splice(s,m)}else{d.options.columns=(0,j.Hh)(d.options.columns,s,g.columns),d.headers=(0,j.Hh)(d.headers,s,g.headers),d.cols=(0,j.Hh)(d.cols,s,g.cols);let m=0;for(let A=s;A<g.numOfColumns+s;A++)d.headerContainer.insertBefore(g.headers[m],d.headerContainer.children[A+1]),d.colgroupContainer.insertBefore(g.cols[m].colElement,d.colgroupContainer.children[A+1]),m++;for(let A=0;A<g.data.length;A++){d.options.data[A]=(0,j.Hh)(d.options.data[A],s,g.data[A]),d.records[A]=(0,j.Hh)(d.records[A],s,g.records[A]);let L=0;for(let O=s;O<g.numOfColumns+s;O++)d.rows[A].element.insertBefore(g.records[A][L].element,d.rows[A].element.children[O+1]),L++}if(d.options.footers)for(let A=0;A<d.options.footers.length;A++)d.options.footers[A]=(0,j.Hh)(d.options.footers[A],s,g.footers[A])}for(let m=s;m<d.cols.length;m++)d.cols[m].x=m;for(let m=0;m<d.records.length;m++)for(let A=s;A<d.records[m].length;A++)d.records[m][A].x=A;if(d.options.nestedHeaders&&d.options.nestedHeaders.length>0&&d.options.nestedHeaders[0]&&d.options.nestedHeaders[0][0])for(let m=0;m<d.options.nestedHeaders.length;m++){let A;A=a==1?parseInt(d.options.nestedHeaders[m][d.options.nestedHeaders[m].length-1].colspan)-g.numOfColumns:parseInt(d.options.nestedHeaders[m][d.options.nestedHeaders[m].length-1].colspan)+g.numOfColumns,d.options.nestedHeaders[m][d.options.nestedHeaders[m].length-1].colspan=A,d.thead.children[m].children[d.thead.children[m].children.length-1].setAttribute("colspan",A)}T.o8.call(d)},C=function(){let a=this,g=!!a.parent.ignoreEvents,d=!!a.ignoreHistory;a.parent.ignoreEvents=!0,a.ignoreHistory=!0;let s=[],m;if(a.historyIndex>=0){if(m=a.history[a.historyIndex--],m.action=="insertRow")v.call(a,1,m);else if(m.action=="deleteRow")v.call(a,0,m);else if(m.action=="insertColumn")S.call(a,1,m);else if(m.action=="deleteColumn")S.call(a,0,m);else if(m.action=="moveRow")a.moveRow(m.newValue,m.oldValue);else if(m.action=="moveColumn")a.moveColumn(m.newValue,m.oldValue);else if(m.action=="setMerge")a.removeMerge(m.column,m.data);else if(m.action=="setStyle")a.setStyle(m.oldValue,null,null,1);else if(m.action=="setWidth")a.setWidth(m.column,m.oldValue);else if(m.action=="setHeight")a.setHeight(m.row,m.oldValue);else if(m.action=="setHeader")a.setHeader(m.column,m.oldValue);else if(m.action=="setComments")a.setComments(m.oldValue);else if(m.action=="orderBy"){let A=[];for(let L=0;L<m.rows.length;L++)A[m.rows[L]]=L;H.Th.call(a,m.column,m.order?0:1),H.iY.call(a,A)}else if(m.action=="setValue"){for(let A=0;A<m.records.length;A++)s.push({x:m.records[A].x,y:m.records[A].y,value:m.records[A].oldValue}),m.oldStyle&&a.resetStyle(m.oldStyle);a.setValue(s),m.selection&&a.updateSelectionFromCoords(m.selection[0],m.selection[1],m.selection[2],m.selection[3])}}a.parent.ignoreEvents=g,a.ignoreHistory=d,c.A.call(a,"onundo",a,m)},h=function(){let a=this,g=!!a.parent.ignoreEvents,d=!!a.ignoreHistory,s;if(a.parent.ignoreEvents=!0,a.ignoreHistory=!0,a.historyIndex<a.history.length-1){if(s=a.history[++a.historyIndex],s.action=="insertRow")v.call(a,0,s);else if(s.action=="deleteRow")v.call(a,1,s);else if(s.action=="insertColumn")S.call(a,0,s);else if(s.action=="deleteColumn")S.call(a,1,s);else if(s.action=="moveRow")a.moveRow(s.oldValue,s.newValue);else if(s.action=="moveColumn")a.moveColumn(s.oldValue,s.newValue);else if(s.action=="setMerge")G.FU.call(a,s.column,s.colspan,s.rowspan,1);else if(s.action=="setStyle")a.setStyle(s.newValue,null,null,1);else if(s.action=="setWidth")a.setWidth(s.column,s.newValue);else if(s.action=="setHeight")a.setHeight(s.row,s.newValue);else if(s.action=="setHeader")a.setHeader(s.column,s.newValue);else if(s.action=="setComments")a.setComments(s.newValue);else if(s.action=="orderBy")H.Th.call(a,s.column,s.order),H.iY.call(a,s.rows);else if(s.action=="setValue"){a.setValue(s.records);for(let m=0;m<s.records.length;m++)s.oldStyle&&a.resetStyle(s.newStyle);s.selection&&a.updateSelectionFromCoords(s.selection[0],s.selection[1],s.selection[2],s.selection[3])}}a.parent.ignoreEvents=g,a.ignoreHistory=d,c.A.call(a,"onredo",a,s)}},530:function(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{$O:function(){return getWorksheetActive},$x:function(){return parseValue},C6:function(){return showIndex},Em:function(){return executeFormula},P9:function(){return createCell},Rs:function(){return updateScroll},TI:function(){return hideIndex},Xr:function(){return getCellFromCoords},Y5:function(){return fullscreen},am:function(){return updateTable},dw:function(){return isFormula},eN:function(){return getWorksheetInstance},hG:function(){return updateResult},ju:function(){return createNestedHeader},k9:function(){return updateCell},o8:function(){return updateTableReferences},p9:function(){return getLabel},rS:function(){return getMask},tT:function(){return getCell},xF:function(){return updateFormulaChain},yB:function(){return updateFormula}});var _dispatch_js__WEBPACK_IMPORTED_MODULE_3__=__webpack_require__(805),_selection_js__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__(657),_helpers_js__WEBPACK_IMPORTED_MODULE_4__=__webpack_require__(978),_meta_js__WEBPACK_IMPORTED_MODULE_5__=__webpack_require__(654),_freeze_js__WEBPACK_IMPORTED_MODULE_6__=__webpack_require__(296),_pagination_js__WEBPACK_IMPORTED_MODULE_7__=__webpack_require__(167),_footer_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__(160),_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__=__webpack_require__(689);let updateTable=function(){let r=this;if(r.options.minSpareRows>0){let p=0;for(let n=r.rows.length-1;n>=0;n--){let c=!1;for(let j=0;j<r.headers.length;j++)r.options.data[n][j]&&(c=!0);if(c)break;p++}r.options.minSpareRows-p>0&&r.insertRow(r.options.minSpareRows-p)}if(r.options.minSpareCols>0){let p=0;for(let n=r.headers.length-1;n>=0;n--){let c=!1;for(let j=0;j<r.rows.length;j++)r.options.data[j][n]&&(c=!0);if(c)break;p++}r.options.minSpareCols-p>0&&r.insertColumn(r.options.minSpareCols-p)}r.options.footers&&_footer_js__WEBPACK_IMPORTED_MODULE_0__.e.call(r),setTimeout((function(){_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(r)}),0)},parseNumber=function(r,p){let n=p&&this.options.columns[p].decimal?this.options.columns[p].decimal:".",c=""+r;return c=c.split(n),c[0]=c[0].match(/[+-]?[0-9]/g),c[0]&&(c[0]=c[0].join("")),c[1]&&(c[1]=c[1].match(/[0-9]*/g).join("")),c[0]&&Number.isInteger(Number(c[0]))?c[1]?+(c[0]+"."+c[1]):+(c[0]+".00"):null},executeFormula=function(expression,x,y){let obj=this,formulaResults=[],formulaLoopProtection=[],execute=function(expression,x,y){let parentId=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([x,y]);if(formulaLoopProtection[parentId])return console.error("Reference loop detected"),"#ERROR";formulaLoopProtection[parentId]=!0;let tokensUpdate=function(r){for(let p=0;p<r.length;p++){let n=[],c=r[p].split(":"),j=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[0],!0),T=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c[1],!0),G,H,b,l;j[0]<=T[0]?(G=j[0],H=T[0]):(G=T[0],H=j[0]),j[1]<=T[1]?(b=j[1],l=T[1]):(b=T[1],l=j[1]);for(let v=b;v<=l;v++)for(let S=G;S<=H;S++)n.push((0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([S,v]));expression=expression.replace(r[p],n.join(","))}};expression=expression.replace(/\$?([A-Z]+)\$?([0-9]+)/g,"$1$2");let tokens=expression.match(/([A-Z]+[0-9]+)\:([A-Z]+[0-9]+)/g);if(tokens&&tokens.length&&tokensUpdate(tokens),tokens=expression.match(/([A-Z]+[0-9]+)/g),tokens&&tokens.indexOf(parentId)>-1)return console.error("Self Reference detected"),"#ERROR";{let formulaExpressions={};if(tokens){for(let i=0;i<tokens.length;i++)if(obj.formula[tokens[i]]||(obj.formula[tokens[i]]=[]),obj.formula[tokens[i]].indexOf(parentId)<0&&obj.formula[tokens[i]].push(parentId),eval("typeof("+tokens[i]+') == "undefined"')){let r=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(tokens[i],1),p;if(p=obj.options.data[r[1]]!==void 0&&obj.options.data[r[1]][r[0]]!==void 0?obj.options.data[r[1]][r[0]]:"",(""+p).substr(0,1)=="="&&(formulaResults[tokens[i]]!==void 0?p=formulaResults[tokens[i]]:(p=execute(p,r[0],r[1]),formulaResults[tokens[i]]=p)),(""+p).trim()=="")formulaExpressions[tokens[i]]=null;else if(p==Number(p)&&obj.parent.config.autoCasting!=0)formulaExpressions[tokens[i]]=Number(p);else{let n=parseNumber.call(obj,p,r[0]);obj.parent.config.autoCasting!=0&&n?formulaExpressions[tokens[i]]=n:formulaExpressions[tokens[i]]='"'+p+'"'}}}let ret=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(obj,"onbeforeformula",obj,expression,x,y);if(ret===!1)return expression;let res;ret&&(expression=ret);try{res=formula(expression.substr(1),formulaExpressions,x,y,obj),typeof res=="function"&&(res="#ERROR")}catch(r){res="#ERROR",obj.parent.config.debugFormulas===!0&&console.log(expression.substr(1),formulaExpressions,r)}return res}};return execute(expression,x,y)},parseValue=function(r,p,n,c){let j=this;(""+n).substr(0,1)=="="&&j.parent.config.parseFormulas!=0&&(n=executeFormula.call(j,n,r,p));let T=j.options.columns&&j.options.columns[r];if(T&&!isFormula(n)){let G=null;if(G=getMask(T)){n&&n==Number(n)&&(n=Number(n));let H=jSuites.mask.render(n,G,!0);if(c&&G.mask){let b=G.mask.split(";");b[1]&&(b[1].match(new RegExp("\\[Red\\]","gi"))&&(n<0?c.classList.add("red"):c.classList.remove("red")),b[1].match(new RegExp("\\(","gi"))&&n<0&&(H="("+H+")"))}H&&(n=H)}}return n},getDropDownValue=function(r,p){let n=this,c=[];if(n.options.columns&&n.options.columns[r]&&n.options.columns[r].source){let j=[],T=n.options.columns[r].source;for(let H=0;H<T.length;H++)typeof T[H]=="object"?j[T[H].id]=T[H].name:j[T[H]]=T[H];let G=Array.isArray(p)?p:(""+p).split(";");for(let H=0;H<G.length;H++)typeof G[H]=="object"?c.push(j[G[H].id]):j[G[H]]&&c.push(j[G[H]])}else console.error("Invalid column");return c.length>0?c.join("; "):""},validDate=function(r){return(r=""+r).substr(4,1)=="-"&&r.substr(7,1)=="-"||(r=r.split("-"))[0].length==4&&r[0]==Number(r[0])&&r[1].length==2&&r[1]==Number(r[1])},stripScript=function(r){let p=new Option;p.innerHTML=r;let n=null;for(r=p.getElementsByTagName("script");n=r[0];)n.parentNode.removeChild(n);return p.innerHTML},createCell=function(r,p,n){let c=this,j=document.createElement("td");if(j.setAttribute("data-x",r),j.setAttribute("data-y",p),c.headers[r].style.display==="none"&&(j.style.display="none"),(""+n).substr(0,1)=="="&&c.options.secureFormulas==1){let G=secureFormula(n);G!=n&&(n=G)}if(c.options.columns&&c.options.columns[r]&&typeof c.options.columns[r].type=="object")c.parent.config.parseHTML===!0?j.innerHTML=n:j.textContent=n,typeof c.options.columns[r].type.createCell=="function"&&c.options.columns[r].type.createCell(j,n,parseInt(r),parseInt(p),c,c.options.columns[r]);else if(c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="hidden")j.style.display="none",j.textContent=n;else if(c.options.columns&&c.options.columns[r]&&(c.options.columns[r].type=="checkbox"||c.options.columns[r].type=="radio")){let G=document.createElement("input");G.type=c.options.columns[r].type,G.name="c"+r,G.checked=n==1||n==1||n=="true",G.onclick=function(){c.setValue(j,this.checked)},c.options.columns[r].readOnly!=1&&c.options.editable!=0||G.setAttribute("disabled","disabled"),j.appendChild(G),c.options.data[p][r]=G.checked}else if(c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="calendar"){let G=null;if(!validDate(n)){let H=jSuites.calendar.extractDateFromString(n,c.options.columns[r].options&&c.options.columns[r].options.format||"YYYY-MM-DD");H&&(G=H)}j.textContent=jSuites.calendar.getDateString(G||n,c.options.columns[r].options&&c.options.columns[r].options.format)}else if(c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="dropdown")j.classList.add("jss_dropdown"),j.textContent=getDropDownValue.call(c,r,n);else if(c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="color")if(c.options.columns[r].render=="square"){let G=document.createElement("div");G.className="color",G.style.backgroundColor=n,j.appendChild(G)}else j.style.color=n,j.textContent=n;else if(c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="image"){if(n&&n.substr(0,10)=="data:image"){let G=document.createElement("img");G.src=n,j.appendChild(G)}}else c.options.columns&&c.options.columns[r]&&c.options.columns[r].type=="html"||c.parent.config.parseHTML===!0?j.innerHTML=stripScript(parseValue.call(this,r,p,n,j)):j.textContent=parseValue.call(this,r,p,n,j);c.options.columns&&c.options.columns[r]&&c.options.columns[r].readOnly==1&&(j.className="readonly");let T=c.options.columns&&c.options.columns[r]&&c.options.columns[r].align||c.options.defaultColAlign||"center";return j.style.textAlign=T,c.options.columns&&c.options.columns[r]&&c.options.columns[r].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[r]&&c.options.columns[r].wordWrap==1||j.innerHTML.length>200)||(j.style.whiteSpace="pre-wrap"),r>0&&this.options.textOverflow==1&&(n||j.innerHTML?c.records[p][r-1].element.style.overflow="hidden":r==c.options.columns.length-1&&(j.style.overflow="hidden")),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(c,"oncreatecell",c,j,r,p,n),j},updateCell=function(r,p,n,c){let j=this,T;if(j.records[p][r].element.classList.contains("readonly")!=1||c){if((""+n).substr(0,1)=="="&&j.options.secureFormulas==1){let b=secureFormula(n);b!=n&&(n=b)}let G=_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(j,"onbeforechange",j,j.records[p][r].element,r,p,n);if(G!=null&&(n=G),j.options.columns&&j.options.columns[r]&&typeof j.options.columns[r].type=="object"&&typeof j.options.columns[r].type.updateCell=="function"){let b=j.options.columns[r].type.updateCell(j.records[p][r].element,n,parseInt(r),parseInt(p),j,j.options.columns[r]);b!==void 0&&(n=b)}T={x:r,y:p,col:r,row:p,value:n,oldValue:j.options.data[p][r]};let H=j.options.columns&&j.options.columns[r]&&typeof j.options.columns[r].type=="object"?j.options.columns[r].type:null;if(H)j.options.data[p][r]=n,typeof H.setValue=="function"&&H.setValue(j.records[p][r].element,n);else if(j.options.columns&&j.options.columns[r]&&(j.options.columns[r].type=="checkbox"||j.options.columns[r].type=="radio")){if(j.options.columns[r].type=="radio")for(let b=0;b<j.options.data.length;b++)j.options.data[b][r]=!1;j.records[p][r].element.children[0].checked=n==1||n==1||n=="true"||n=="TRUE",j.options.data[p][r]=j.records[p][r].element.children[0].checked}else if(j.options.columns&&j.options.columns[r]&&j.options.columns[r].type=="dropdown")j.options.data[p][r]=n,j.records[p][r].element.textContent=getDropDownValue.call(j,r,n);else if(j.options.columns&&j.options.columns[r]&&j.options.columns[r].type=="calendar"){let b=null;if(!validDate(n)){let l=jSuites.calendar.extractDateFromString(n,j.options.columns[r].options&&j.options.columns[r].options.format||"YYYY-MM-DD");l&&(b=l)}j.options.data[p][r]=n,j.records[p][r].element.textContent=jSuites.calendar.getDateString(b||n,j.options.columns[r].options&&j.options.columns[r].options.format)}else if(j.options.columns&&j.options.columns[r]&&j.options.columns[r].type=="color")if(j.options.data[p][r]=n,j.options.columns[r].render=="square"){let b=document.createElement("div");b.className="color",b.style.backgroundColor=n,j.records[p][r].element.textContent="",j.records[p][r].element.appendChild(b)}else j.records[p][r].element.style.color=n,j.records[p][r].element.textContent=n;else if(j.options.columns&&j.options.columns[r]&&j.options.columns[r].type=="image"){if(n=""+n,j.options.data[p][r]=n,j.records[p][r].element.innerHTML="",n&&n.substr(0,10)=="data:image"){let b=document.createElement("img");b.src=n,j.records[p][r].element.appendChild(b)}}else j.options.data[p][r]=n,j.options.columns&&j.options.columns[r]&&j.options.columns[r].type=="html"?j.records[p][r].element.innerHTML=stripScript(parseValue.call(j,r,p,n)):j.parent.config.parseHTML===!0?j.records[p][r].element.innerHTML=stripScript(parseValue.call(j,r,p,n,j.records[p][r].element)):j.records[p][r].element.textContent=parseValue.call(j,r,p,n,j.records[p][r].element),j.options.columns&&j.options.columns[r]&&j.options.columns[r].wordWrap==0||!(j.options.wordWrap==1||j.options.columns&&j.options.columns[r]&&j.options.columns[r].wordWrap==1||j.records[p][r].element.innerHTML.length>200)?j.records[p][r].element.style.whiteSpace="":j.records[p][r].element.style.whiteSpace="pre-wrap";r>0&&(j.records[p][r-1].element.style.overflow=n?"hidden":""),j.options.columns&&j.options.columns[r]&&typeof j.options.columns[r].render=="function"&&j.options.columns[r].render(j.records[p]&&j.records[p][r]?j.records[p][r].element:null,n,parseInt(r),parseInt(p),j,j.options.columns[r]),_dispatch_js__WEBPACK_IMPORTED_MODULE_3__.A.call(j,"onchange",j,j.records[p]&&j.records[p][r]?j.records[p][r].element:null,r,p,n,T.oldValue)}else T={x:r,y:p,col:r,row:p};return T},isFormula=function(r){let p=(""+r)[0];return p=="="||p=="#"},getMask=function(r){if(r.format||r.mask||r.locale){let p={};return r.mask?p.mask=r.mask:r.format?p.mask=r.format:(p.locale=r.locale,p.options=r.options),r.decimal&&(p.options||(p.options={}),p.options={decimal:r.decimal}),p}return null},secureFormula=function(r){let p="",n=0;for(let c=0;c<r.length;c++)r[c]=='"'&&(n=n==0?1:0),p+=n==1?r[c]:r[c].toUpperCase();return p},chainLoopProtection=[],updateFormulaChain=function(r,p,n){let c=this,j=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([r,p]);if(c.formula[j]&&c.formula[j].length>0)if(chainLoopProtection[j])c.records[p][r].element.innerHTML="#ERROR",c.formula[j]="";else{chainLoopProtection[j]=!0;for(let T=0;T<c.formula[j].length;T++){let G=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(c.formula[j][T],!0),H=""+c.options.data[G[1]][G[0]];H.substr(0,1)=="="?n.push(updateCell.call(c,G[0],G[1],H,!0)):Object.keys(c.formula)[T]=null,updateFormulaChain.call(c,G[0],G[1],n)}}chainLoopProtection=[]},updateFormula=function(r,p){let n=/[A-Z]/,c=/[0-9]/,j="",T=null,G=null,H="";for(let b=0;b<r.length;b++)n.exec(r[b])?(T=1,G=0,H+=r[b]):c.exec(r[b])?(G=T?1:0,H+=r[b]):(T&&G&&(H=p[H]?p[H]:H),j+=H,j+=r[b],T=0,G=0,H="");return H&&(T&&G&&(H=p[H]?p[H]:H),j+=H),j},updateFormulas=function(r){let p=this;for(let j=0;j<p.options.data.length;j++)for(let T=0;T<p.options.data[0].length;T++){let G=""+p.options.data[j][T];if(G.substr(0,1)=="="){let H=updateFormula(G,r);H!=G&&(p.options.data[j][T]=H)}}let n=[],c=Object.keys(p.formula);for(let j=0;j<c.length;j++){let T=c[j],G=p.formula[T];r[T]&&(T=r[T]),n[T]=[];for(let H=0;H<G.length;H++){let b=G[H];r[b]&&(b=r[b]),n[T].push(b)}}p.formula=n},updateTableReferences=function(){let r=this;if(r.skipUpdateTableReferences)return;for(let T=0;T<r.headers.length;T++)r.headers[T].getAttribute("data-x")!=T&&(r.headers[T].setAttribute("data-x",T),r.headers[T].getAttribute("title")||(r.headers[T].innerHTML=(0,_helpers_js__WEBPACK_IMPORTED_MODULE_4__.getColumnName)(T)));for(let T=0;T<r.rows.length;T++)r.rows[T]&&r.rows[T].element.getAttribute("data-y")!=T&&(r.rows[T].element.setAttribute("data-y",T),r.rows[T].element.children[0].setAttribute("data-y",T),r.rows[T].element.children[0].innerHTML=T+1);let p=[],n=[],c=function(T,G,H,b){if(T!=H&&r.records[b][H].element.setAttribute("data-x",H),G!=b&&r.records[b][H].element.setAttribute("data-y",b),T!=H||G!=b){let l=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([T,G]),v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([H,b]);p[l]=v}};for(let T=0;T<r.records.length;T++)for(let G=0;G<r.records[0].length;G++)if(r.records[T][G]){let H=r.records[T][G].element.getAttribute("data-x"),b=r.records[T][G].element.getAttribute("data-y");if(r.records[T][G].element.getAttribute("data-merged")){let l=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([H,b]),v=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.t3)([G,T]);if(n[l]==null)if(l==v)n[l]=!1;else{let S=parseInt(G-H),C=parseInt(T-b);n[l]=[v,S,C]}}else c(H,b,G,T)}let j=Object.keys(n);if(j.length){for(let T=0;T<j.length;T++)if(n[j[T]]){let G=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(j[T],!0),H=G[0],b=G[1];c(H,b,H+n[j[T]][1],b+n[j[T]][2]);let l=j[T],v=n[j[T]][0];for(let S=0;S<r.options.mergeCells[l][2].length;S++)H=parseInt(r.options.mergeCells[l][2][S].getAttribute("data-x")),b=parseInt(r.options.mergeCells[l][2][S].getAttribute("data-y")),r.options.mergeCells[l][2][S].setAttribute("data-x",H+n[j[T]][1]),r.options.mergeCells[l][2][S].setAttribute("data-y",b+n[j[T]][2]);r.options.mergeCells[v]=r.options.mergeCells[l],delete r.options.mergeCells[l]}}updateFormulas.call(r,p),_meta_js__WEBPACK_IMPORTED_MODULE_5__.hs.call(r,p),_selection_js__WEBPACK_IMPORTED_MODULE_1__.G9.call(r),updateTable.call(r)},updateScroll=function(r){let p=this,n=p.content.getBoundingClientRect(),c=n.left,j=n.top,T=n.width,G=n.height,H=p.records[p.selectedCell[3]][p.selectedCell[2]].element.getBoundingClientRect(),b=H.left,l=H.top,v=H.width,S=H.height,C,h;r==0||r==1?(C=b-c+p.content.scrollLeft,h=l-j+p.content.scrollTop-2):(C=b-c+p.content.scrollLeft+v,h=l-j+p.content.scrollTop+S),h>p.content.scrollTop+30&&h<p.content.scrollTop+G||(h<p.content.scrollTop+30?p.content.scrollTop=h-S:p.content.scrollTop=h-(G-2));let a=_freeze_js__WEBPACK_IMPORTED_MODULE_6__.w.call(p);C>p.content.scrollLeft+a&&C<p.content.scrollLeft+T||(C<p.content.scrollLeft+30?(p.content.scrollLeft=C,p.content.scrollLeft<50&&(p.content.scrollLeft=0)):C<p.content.scrollLeft+a?p.content.scrollLeft=C-a-1:p.content.scrollLeft=C-(T-20))},updateResult=function(){let r=this,p=0,n=0;for(p=r.options.lazyLoading==1?100:r.options.pagination>0?r.options.pagination:r.results?r.results.length:r.rows.length;r.tbody.firstChild;)r.tbody.removeChild(r.tbody.firstChild);for(let c=0;c<r.rows.length;c++)!r.results||r.results.indexOf(c)>-1?(n<p&&(r.tbody.appendChild(r.rows[c].element),n++),r.rows[c].element.style.display=""):r.rows[c].element.style.display="none";return r.options.pagination>0&&_pagination_js__WEBPACK_IMPORTED_MODULE_7__.IV.call(r),_selection_js__WEBPACK_IMPORTED_MODULE_1__.Aq.call(r),p},getCell=function(r,p){if(typeof r=="string"){let n=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(r,!0);r=n[0],p=n[1]}return this.records[p][r].element},getCellFromCoords=function(r,p){return this.records[p][r].element},getLabel=function(r,p){if(typeof r=="string"){let n=(0,_internalHelpers_js__WEBPACK_IMPORTED_MODULE_2__.vu)(r,!0);r=n[0],p=n[1]}return this.records[p][r].element.innerHTML},fullscreen=function(r){let p=this;r==null&&(r=!p.config.fullscreen),p.config.fullscreen!=r&&(p.config.fullscreen=r,r==1?p.element.classList.add("fullscreen"):p.element.classList.remove("fullscreen"))},showIndex=function(){this.table.classList.remove("jss_hidden_index")},hideIndex=function(){this.table.classList.add("jss_hidden_index")},createNestedHeader=function(r){let p=this,n=document.createElement("tr");n.classList.add("jss_nested");let c=document.createElement("td");c.classList.add("jss_selectall"),n.appendChild(c),r.element=n;let j=0;for(let T=0;T<r.length;T++){r[T].colspan||(r[T].colspan=1),r[T].title||(r[T].title=""),r[T].id||(r[T].id="");let G=r[T].colspan,H=[];for(let l=0;l<G;l++)p.options.columns[j]&&p.options.columns[j].type=="hidden"&&G++,H.push(j),j++;let b=document.createElement("td");b.setAttribute("data-column",H.join(",")),b.setAttribute("colspan",r[T].colspan),b.setAttribute("align",r[T].align||"center"),b.setAttribute("id",r[T].id),b.textContent=r[T].title,n.appendChild(b)}return n},getWorksheetActive=function(){let r=this.parent?this.parent:this;return r.element.tabs?r.element.tabs.getActive():0},getWorksheetInstance=function(r){let p=r!==void 0?r:getWorksheetActive.call(this);return this.worksheets[p]}},689:function(r,p,n){n.d(p,{Hh:function(){return j},t3:function(){return G},vu:function(){return T}});var c=n(978);let j=function(H,b,l){if(b<=H.length)return H.slice(0,b).concat(l).concat(H.slice(b));let v=H.slice(0,H.length);for(;b>v.length;)v.push(void 0);return v.concat(l)},T=function(H,b){let l=/^[a-zA-Z]+/.exec(H);if(l){let v=0;for(let C=0;C<l[0].length;C++)v+=parseInt(l[0].charCodeAt(C)-64)*Math.pow(26,l[0].length-1-C);v--,v<0&&(v=0);let S=parseInt(/[0-9]+$/.exec(H));S>0&&S--,H=b==1?[v,S]:v+"-"+S}return H},G=function(H){return Array.isArray(H)||(H=H.split("-")),(0,c.getColumnName)(parseInt(H[0]))+(parseInt(H[1])+1)}},497:function(r,p,n){n.d(p,{AG:function(){return j},G_:function(){return T},p6:function(){return G},wu:function(){return c}});let c=function(H){let b=this,l;l=b.options.search!=1&&b.options.filters!=1||!b.results?b.rows:b.results;let v=100;H!=null&&H!=-1||(H=Math.ceil(l.length/v)-1);let S=H*v,C=H*v+v;C>l.length&&(C=l.length),S=C-100,S<0&&(S=0);for(let h=S;h<C;h++)b.options.search!=1&&b.options.filters!=1||!b.results?b.tbody.appendChild(b.rows[h].element):b.tbody.appendChild(b.rows[l[h]].element),b.tbody.children.length>v&&b.tbody.removeChild(b.tbody.firstChild)},j=function(){let H=this;if(H.selectedCell){let b=parseInt(H.tbody.firstChild.getAttribute("data-y"))/100,l=parseInt(H.selectedCell[3]/100),v=parseInt(H.rows.length/100);if(b!=l&&l<=v&&!Array.prototype.indexOf.call(H.tbody.children,H.rows[H.selectedCell[3]].element))return H.loadPage(l),!0}return!1},T=function(){let H=this,b;b=H.options.search!=1&&H.options.filters!=1||!H.results?H.rows:H.results;let l=0;if(b.length>100){let v=parseInt(H.tbody.firstChild.getAttribute("data-y"));if(H.options.search!=1&&H.options.filters!=1||!H.results||(v=b.indexOf(v)),v>0)for(let S=0;S<30;S++)v-=1,v>-1&&(H.options.search!=1&&H.options.filters!=1||!H.results?H.tbody.insertBefore(H.rows[v].element,H.tbody.firstChild):H.tbody.insertBefore(H.rows[b[v]].element,H.tbody.firstChild),H.tbody.children.length>100&&(H.tbody.removeChild(H.tbody.lastChild),l=1))}return l},G=function(){let H=this,b;b=H.options.search!=1&&H.options.filters!=1||!H.results?H.rows:H.results;let l=0;if(b.length>100){let v=parseInt(H.tbody.lastChild.getAttribute("data-y"));if(H.options.search!=1&&H.options.filters!=1||!H.results||(v=b.indexOf(v)),v<H.rows.length-1)for(let S=0;S<=30;S++)v<b.length&&(H.options.search!=1&&H.options.filters!=1||!H.results?H.tbody.appendChild(H.rows[v].element):H.tbody.appendChild(H.rows[b[v]].element),H.tbody.children.length>100&&(H.tbody.removeChild(H.tbody.firstChild),l=1)),v+=1}return l}},910:function(r,p,n){n.d(p,{D0:function(){return l},FU:function(){return S},Lt:function(){return b},VP:function(){return h},Zp:function(){return C},fd:function(){return v}});var c=n(689),j=n(530),T=n(911),G=n(805),H=n(657);let b=function(a,g){let d=this,s=[];if(d.options.mergeCells){let m=Object.keys(d.options.mergeCells);for(let A=0;A<m.length;A++){let L=(0,c.vu)(m[A],!0),O=d.options.mergeCells[m[A]][0],M=L[0],I=L[0]+(O>1?O-1:0);g==null?M<=a&&I>=a&&s.push(m[A]):g?M<a&&I>=a&&s.push(m[A]):M<=a&&I>a&&s.push(m[A])}}return s},l=function(a,g){let d=this,s=[];if(d.options.mergeCells){let m=Object.keys(d.options.mergeCells);for(let A=0;A<m.length;A++){let L=(0,c.vu)(m[A],!0),O=d.options.mergeCells[m[A]][1],M=L[1],I=L[1]+(O>1?O-1:0);g==null?M<=a&&I>=a&&s.push(m[A]):g?M<a&&I>=a&&s.push(m[A]):M<=a&&I>a&&s.push(m[A])}}return s},v=function(a){let g=this,d={};if(a)d=g.options.mergeCells&&g.options.mergeCells[a]?[g.options.mergeCells[a][0],g.options.mergeCells[a][1]]:null;else if(g.options.mergeCells){g.options.mergeCells;let s=Object.keys(g.options.mergeCells);for(let m=0;m<s.length;m++)d[s[m]]=[g.options.mergeCells[s[m]][0],g.options.mergeCells[s[m]][1]]}return d},S=function(a,g,d,s){let m=this,A=!1;if(a){if(typeof a!="string")return null}else{if(!m.highlighted.length)return alert(jSuites.translate("No cells selected")),null;{let O=parseInt(m.highlighted[0].getAttribute("data-x")),M=parseInt(m.highlighted[0].getAttribute("data-y")),I=parseInt(m.highlighted[m.highlighted.length-1].getAttribute("data-x")),D=parseInt(m.highlighted[m.highlighted.length-1].getAttribute("data-y"));a=(0,c.t3)([O,M]),g=I-O+1,d=D-M+1}}let L=(0,c.vu)(a,!0);if(m.options.mergeCells&&m.options.mergeCells[a])m.records[L[1]][L[0]].element.getAttribute("data-merged")&&(A="Cell already merged");else if((!g||g<2)&&(!d||d<2))A="Invalid merged properties";else for(let O=L[1];O<L[1]+d;O++)for(let M=L[0];M<L[0]+g;M++)(0,c.t3)([M,O]),m.records[O][M].element.getAttribute("data-merged")&&(A="There is a conflict with another merged cell");if(A)alert(jSuites.translate(A));else{g>1?m.records[L[1]][L[0]].element.setAttribute("colspan",g):g=1,d>1?m.records[L[1]][L[0]].element.setAttribute("rowspan",d):d=1,m.options.mergeCells||(m.options.mergeCells={}),m.options.mergeCells[a]=[g,d,[]],m.records[L[1]][L[0]].element.setAttribute("data-merged","true"),m.records[L[1]][L[0]].element.style.overflow="hidden";let O=[];for(let M=L[1];M<L[1]+d;M++)for(let I=L[0];I<L[0]+g;I++)L[0]==I&&L[1]==M||(O.push(m.options.data[M][I]),j.k9.call(m,I,M,"",!0),m.options.mergeCells[a][2].push(m.records[M][I].element),m.records[M][I].element.style.display="none",m.records[M][I].element=m.records[L[1]][L[0]].element);H.c6.call(m,m.records[L[1]][L[0]].element),s||(T.Dh.call(m,{action:"setMerge",column:a,colspan:g,rowspan:d,data:O}),G.A.call(m,"onmerge",m,{[a]:[g,d]}))}},C=function(a,g,d){let s=this;if(s.options.mergeCells&&s.options.mergeCells[a]){let m=(0,c.vu)(a,!0);s.records[m[1]][m[0]].element.removeAttribute("colspan"),s.records[m[1]][m[0]].element.removeAttribute("rowspan"),s.records[m[1]][m[0]].element.removeAttribute("data-merged");let A=s.options.mergeCells[a],L,O,M=0;for(L=0;L<A[1];L++)for(O=0;O<A[0];O++)(L>0||O>0)&&(s.records[m[1]+L][m[0]+O].element=A[2][M],s.records[m[1]+L][m[0]+O].element.style.display="",g&&g[M]&&j.k9.call(s,m[0]+O,m[1]+L,g[M]),M++);H.c6.call(s,s.records[m[1]][m[0]].element,s.records[m[1]+L-1][m[0]+O-1].element),d||delete s.options.mergeCells[a]}},h=function(a){let g=this;if(g.options.mergeCells){g.options.mergeCells;let d=Object.keys(g.options.mergeCells);for(let s=0;s<d.length;s++)C.call(g,d[s],null,a)}}},654:function(r,p,n){n.d(p,{IQ:function(){return j},hs:function(){return T},iZ:function(){return G}});var c=n(805);let j=function(H,b){let l=this;return H?b?l.options.meta&&l.options.meta[H]&&l.options.meta[H][b]?l.options.meta[H][b]:null:l.options.meta&&l.options.meta[H]?l.options.meta[H]:null:l.options.meta},T=function(H){let b=this;if(b.options.meta){let l={},v=Object.keys(b.options.meta);for(let S=0;S<v.length;S++)H[v[S]]?l[H[v[S]]]=b.options.meta[v[S]]:l[v[S]]=b.options.meta[v[S]];b.options.meta=l}},G=function(H,b,l){let v=this;if(v.options.meta||(v.options.meta={}),b&&l)v.options.meta[H]||(v.options.meta[H]={}),v.options.meta[H][b]=l,c.A.call(v,"onchangemeta",v,{[H]:{[b]:l}});else{let S=Object.keys(H);for(let C=0;C<S.length;C++){v.options.meta[S[C]]||(v.options.meta[S[C]]={});let h=Object.keys(H[S[C]]);for(let a=0;a<h.length;a++)v.options.meta[S[C]][h[a]]=H[S[C]][h[a]]}c.A.call(v,"onchangemeta",v,H)}}},94:function(r,p,n){n.d(p,{My:function(){return v},Th:function(){return b},iY:function(){return l}});var c=n(911),j=n(805),T=n(530),G=n(497),H=n(829);let b=function(S,C){let h=this;for(let a=0;a<h.headers.length;a++)h.headers[a].classList.remove("arrow-up"),h.headers[a].classList.remove("arrow-down");C?h.headers[S].classList.add("arrow-up"):h.headers[S].classList.add("arrow-down")},l=function(S){let C=this,h=[];for(let a=0;a<S.length;a++)h[a]=C.options.data[S[a]];C.options.data=h,h=[];for(let a=0;a<S.length;a++){h[a]=C.records[S[a]];for(let g=0;g<h[a].length;g++)h[a][g].y=a}C.records=h,h=[];for(let a=0;a<S.length;a++)h[a]=C.rows[S[a]],h[a].y=a;if(C.rows=h,T.o8.call(C),C.results&&C.results.length)C.searchInput.value?C.search(C.searchInput.value):H.F8.call(C);else if(C.results=null,C.pageNumber=0,C.options.pagination>0)C.page(0);else if(C.options.lazyLoading==1)G.wu.call(C,0);else for(let a=0;a<C.rows.length;a++)C.tbody.appendChild(C.rows[a].element)},v=function(S,C){let h=this;if(S>=0){if(h.options.mergeCells&&Object.keys(h.options.mergeCells).length>0){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;h.destroyMerge()}C=C==null?h.headers[S].classList.contains("arrow-down")?1:0:C?1:0;let a=[];if(h.options.columns&&h.options.columns[S]&&(h.options.columns[S].type=="number"||h.options.columns[S].type=="numeric"||h.options.columns[S].type=="percentage"||h.options.columns[S].type=="autonumber"||h.options.columns[S].type=="color"))for(let d=0;d<h.options.data.length;d++)a[d]=[d,Number(h.options.data[d][S])];else if(h.options.columns&&h.options.columns[S]&&(h.options.columns[S].type=="calendar"||h.options.columns[S].type=="checkbox"||h.options.columns[S].type=="radio"))for(let d=0;d<h.options.data.length;d++)a[d]=[d,h.options.data[d][S]];else for(let d=0;d<h.options.data.length;d++)a[d]=[d,h.records[d][S].element.textContent.toLowerCase()];typeof h.parent.config.sorting!="function"&&(h.parent.config.sorting=function(d){return function(s,m){let A=s[1],L=m[1];return d?A===""&&L!==""?1:A!==""&&L===""||A>L?-1:A<L?1:0:A===""&&L!==""?1:A!==""&&L===""?-1:A>L?1:A<L?-1:0}}),a=a.sort(h.parent.config.sorting(C));let g=[];for(let d=0;d<a.length;d++)g[d]=a[d][0];return c.Dh.call(h,{action:"orderBy",rows:g,column:S,order:C}),b.call(h,S,C),l.call(h,g),j.A.call(h,"onsort",h,S,C,g.map((d=>d))),!0}}},167:function(r,p,n){n.d(p,{$f:function(){return b},IV:function(){return G},MY:function(){return H},ho:function(){return T}});var c=n(805),j=n(657);let T=function(l){let v=this;return v.options.search!=1&&v.options.filters!=1||!v.results||(l=v.results.indexOf(l)),Math.ceil((parseInt(l)+1)/parseInt(v.options.pagination))-1},G=function(){let l=this;if(l.pagination.children[0].innerHTML="",l.pagination.children[1].innerHTML="",l.options.pagination){let v;if(v=l.options.search!=1&&l.options.filters!=1||!l.results?l.rows.length:l.results.length,v){let S=Math.ceil(v/l.options.pagination),C,h;if(l.pageNumber<6?(C=1,h=S<10?S:10):S-l.pageNumber<5?(C=S-9,h=S,C<1&&(C=1)):(C=l.pageNumber-4,h=l.pageNumber+5),C>1){let g=document.createElement("div");g.className="jss_page",g.innerHTML="<",g.title=1,l.pagination.children[1].appendChild(g)}for(let g=C;g<=h;g++){let d=document.createElement("div");d.className="jss_page",d.innerHTML=g,l.pagination.children[1].appendChild(d),l.pageNumber==g-1&&d.classList.add("jss_page_selected")}if(h<S){let g=document.createElement("div");g.className="jss_page",g.innerHTML=">",g.title=S,l.pagination.children[1].appendChild(g)}let a=function(g){let d=Array.prototype.slice.call(arguments,1);return g.replace(/{(\d+)}/g,(function(s,m){return d[m]!==void 0?d[m]:s}))};l.pagination.children[0].innerHTML=a(jSuites.translate("Showing page {0} of {1} entries"),l.pageNumber+1,S)}else l.pagination.children[0].innerHTML=jSuites.translate("No records found")}},H=function(l){let v=this,S=v.pageNumber,C;C=v.options.search!=1&&v.options.filters!=1||!v.results?v.rows:v.results;let h=parseInt(v.options.pagination);l!=null&&l!=-1||(l=Math.ceil(C.length/h)-1),v.pageNumber=l;let a=l*h,g=l*h+h;for(g>C.length&&(g=C.length),a<0&&(a=0);v.tbody.firstChild;)v.tbody.removeChild(v.tbody.firstChild);for(let d=a;d<g;d++)v.options.search!=1&&v.options.filters!=1||!v.results?v.tbody.appendChild(v.rows[d].element):v.tbody.appendChild(v.rows[C[d]].element);v.options.pagination>0&&G.call(v),j.Aq.call(v),c.A.call(v,"onchangepage",v,l,S,v.options.pagination)},b=function(){let l=this,v;return v=l.options.search!=1&&l.options.filters!=1||!l.results?l.rows.length:l.results.length,Math.ceil(v/l.options.pagination)}},657:function(r,p,n){n.d(p,{AH:function(){return a},Aq:function(){return v},G9:function(){return d},Jg:function(){return g},Lo:function(){return D},R5:function(){return M},Ub:function(){return I},at:function(){return O},c6:function(){return C},eO:function(){return Z},ef:function(){return W},gE:function(){return S},gG:function(){return s},kA:function(){return h},kF:function(){return A},kV:function(){return me},sp:function(){return le},tW:function(){return L}});var c=n(805),j=n(296),T=n(978),G=n(911),H=n(530),b=n(689),l=n(392);let v=function(){let q=this;if(q.highlighted&&q.highlighted.length){let oe=q.highlighted[q.highlighted.length-1].element,be=oe.getAttribute("data-x"),se=q.content.getBoundingClientRect(),ie=se.left,Ae=se.top,ae=oe.getBoundingClientRect(),je=ae.left,Ie=ae.top,Pe=ae.width,U=ae.height,ke=je-ie+q.content.scrollLeft+Pe-4,ze=Ie-Ae+q.content.scrollTop+U-4;if(q.corner.style.top=ze+"px",q.corner.style.left=ke+"px",q.options.freezeColumns){let Je=j.w.call(q);be>q.options.freezeColumns-1&&je-ie+Pe<Je?q.corner.style.display="none":q.options.selectionCopy!=0&&(q.corner.style.display="")}else q.options.selectionCopy!=0&&(q.corner.style.display="")}else q.corner.style.top="-2000px",q.corner.style.left="-2000px";(0,l.nK)(q)},S=function(q){let oe=this,be;if(oe.highlighted&&oe.highlighted.length){be=1;for(let se=0;se<oe.highlighted.length;se++){oe.highlighted[se].element.classList.remove("highlight"),oe.highlighted[se].element.classList.remove("highlight-left"),oe.highlighted[se].element.classList.remove("highlight-right"),oe.highlighted[se].element.classList.remove("highlight-top"),oe.highlighted[se].element.classList.remove("highlight-bottom"),oe.highlighted[se].element.classList.remove("highlight-selected");let ie=parseInt(oe.highlighted[se].element.getAttribute("data-x")),Ae=parseInt(oe.highlighted[se].element.getAttribute("data-y")),ae,je;if(oe.highlighted[se].element.getAttribute("data-merged")){let Ie=parseInt(oe.highlighted[se].element.getAttribute("colspan")),Pe=parseInt(oe.highlighted[se].element.getAttribute("rowspan"));ae=Ie>0?ie+(Ie-1):ie,je=Pe>0?Ae+(Pe-1):Ae}else ae=ie,je=Ae;for(let Ie=ie;Ie<=ae;Ie++)oe.headers[Ie]&&oe.headers[Ie].classList.remove("selected");for(let Ie=Ae;Ie<=je;Ie++)oe.rows[Ie]&&oe.rows[Ie].element.classList.remove("selected")}}else be=0;return oe.highlighted=[],oe.selectedCell=null,oe.corner.style.top="-2000px",oe.corner.style.left="-2000px",q==1&&be==1&&c.A.call(oe,"onblur",oe),be},C=function(q,oe,be){let se=q.getAttribute("data-x"),ie=q.getAttribute("data-y"),Ae,ae;oe?(Ae=oe.getAttribute("data-x"),ae=oe.getAttribute("data-y")):(Ae=se,ae=ie),a.call(this,se,ie,Ae,ae,be)},h=function(){let q=document.querySelectorAll(".jss_worksheet .copying");for(let oe=0;oe<q.length;oe++)q[oe].classList.remove("copying"),q[oe].classList.remove("copying-left"),q[oe].classList.remove("copying-right"),q[oe].classList.remove("copying-top"),q[oe].classList.remove("copying-bottom")},a=function(q,oe,be,se,ie){let Ae=this;if(oe==null){if(oe=0,se=Ae.rows.length-1,q==null)return}else q==null&&(q=0,be=Ae.options.data[0].length-1);be==null&&(be=q),se==null&&(se=oe),q>=Ae.headers.length&&(q=Ae.headers.length-1),oe>=Ae.rows.length&&(oe=Ae.rows.length-1),be>=Ae.headers.length&&(be=Ae.headers.length-1),se>=Ae.rows.length&&(se=Ae.rows.length-1);let ae,je,Ie,Pe,U=null,ke=null,ze=null,Je=null;parseInt(q)<parseInt(be)?(ae=parseInt(q),je=parseInt(be)):(ae=parseInt(be),je=parseInt(q)),parseInt(oe)<parseInt(se)?(Ie=parseInt(oe),Pe=parseInt(se)):(Ie=parseInt(se),Pe=parseInt(oe));for(let xe=ae;xe<=je;xe++)for(let Ne=Ie;Ne<=Pe;Ne++)if(Ae.records[Ne][xe]&&Ae.records[Ne][xe].element.getAttribute("data-merged")){let Re=parseInt(Ae.records[Ne][xe].element.getAttribute("data-x")),Ue=parseInt(Ae.records[Ne][xe].element.getAttribute("data-y")),_e=parseInt(Ae.records[Ne][xe].element.getAttribute("colspan")),Ge=parseInt(Ae.records[Ne][xe].element.getAttribute("rowspan"));_e>1&&(Re<ae&&(ae=Re),Re+_e>je&&(je=Re+_e-1)),Ge&&(Ue<Ie&&(Ie=Ue),Ue+Ge>Pe&&(Pe=Ue+Ge-1))}for(let xe=Ie;xe<=Pe;xe++)Ae.rows[xe].element.style.display!="none"&&(ze==null&&(ze=xe),Je=xe);for(let xe=ae;xe<=je;xe++)for(let Ne=Ie;Ne<=Pe;Ne++)Ae.options.columns&&Ae.options.columns[xe]&&Ae.options.columns[xe].type=="hidden"||(U==null&&(U=xe),ke=xe);if(U||(U=0),ke||(ke=0),c.A.call(Ae,"onbeforeselection",Ae,U,ze,ke,Je,ie)===!1)return!1;let Te=Ae.resetSelection();Ae.selectedCell=[q,oe,be,se],Ae.records[oe][q]&&Ae.records[oe][q].element.classList.add("highlight-selected");for(let xe=ae;xe<=je;xe++)for(let Ne=Ie;Ne<=Pe;Ne++)Ae.rows[Ne].element.style.display!="none"&&Ae.records[Ne][xe].element.style.display!="none"&&(Ae.records[Ne][xe].element.classList.add("highlight"),Ae.highlighted.push(Ae.records[Ne][xe]));for(let xe=U;xe<=ke;xe++)Ae.options.columns&&Ae.options.columns[xe]&&Ae.options.columns[xe].type=="hidden"||!Ae.cols[xe].colElement.style||Ae.cols[xe].colElement.style.display=="none"||(Ae.records[ze]&&Ae.records[ze][xe]&&Ae.records[ze][xe].element.classList.add("highlight-top"),Ae.records[Je]&&Ae.records[Je][xe]&&Ae.records[Je][xe].element.classList.add("highlight-bottom"),Ae.headers[xe].classList.add("selected"));for(let xe=ze;xe<=Je;xe++)Ae.rows[xe]&&Ae.rows[xe].element.style.display!="none"&&(Ae.records[xe][U].element.classList.add("highlight-left"),Ae.records[xe][ke].element.classList.add("highlight-right"),Ae.rows[xe].element.classList.add("selected"));Ae.selectedContainer=[U,ze,ke,Je],Te==0&&(c.A.call(Ae,"onfocus",Ae),h()),c.A.call(Ae,"onselection",Ae,U,ze,ke,Je,ie),v.call(Ae)},g=function(q){let oe=this;if(!oe.selectedCell)return[];let be=[];for(let se=Math.min(oe.selectedCell[0],oe.selectedCell[2]);se<=Math.max(oe.selectedCell[0],oe.selectedCell[2]);se++)q&&oe.headers[se].style.display=="none"||be.push(se);return be},d=function(){let q=this;q.selectedCell&&q.updateSelectionFromCoords(q.selectedCell[0],q.selectedCell[1],q.selectedCell[2],q.selectedCell[3])},s=function(){let q=this;for(let oe=0;oe<q.selection.length;oe++)q.selection[oe].classList.remove("selection"),q.selection[oe].classList.remove("selection-left"),q.selection[oe].classList.remove("selection-right"),q.selection[oe].classList.remove("selection-top"),q.selection[oe].classList.remove("selection-bottom");q.selection=[]},m=function(q){return(q=""+q).length==1&&(q="0"+q),q},A=function(q,oe){let be=this,se=be.getData(!0,!1),ie=be.selectedContainer,Ae=parseInt(q.getAttribute("data-x")),ae=parseInt(q.getAttribute("data-y")),je=parseInt(oe.getAttribute("data-x")),Ie=parseInt(oe.getAttribute("data-y")),Pe=[],U,ke,ze=!1;ie[0]==Ae?(U=ae<ie[1]?ae-ie[1]:1,ke=0):(ke=Ae<ie[0]?Ae-ie[0]:1,U=0);let Je=0,Te=0;for(let Ne=ae;Ne<=Ie;Ne++)if(!be.rows[Ne]||be.rows[Ne].element.style.display!="none"){se[Te]==null&&(Te=0),Je=0,ie[0]!=Ae&&(ke=Ae<ie[0]?Ae-ie[0]:1);for(let Re=Ae;Re<=je;Re++){if(be.records[Ne][Re]&&!be.records[Ne][Re].element.classList.contains("readonly")&&be.records[Ne][Re].element.style.display!="none"&&ze==0){if(!be.selection.length&&be.options.data[Ne][Re]!=""){ze=!0;continue}(se[Te]==null||se[Te][Je]==null)&&(Je=0);let Ue=se[Te][Je];if(Ue&&!se[1]&&be.parent.config.autoIncrement!=0)if(!be.options.columns||!be.options.columns[Re]||be.options.columns[Re].type&&be.options.columns[Re].type!="text"&&be.options.columns[Re].type!="number"){if(be.options.columns&&be.options.columns[Re]&&be.options.columns[Re].type=="calendar"){let _e=new Date(Ue);_e.setDate(_e.getDate()+U),Ue=_e.getFullYear()+"-"+m(parseInt(_e.getMonth()+1))+"-"+m(_e.getDate())+" 00:00:00"}}else if((""+Ue).substr(0,1)=="="){let _e=Ue.match(/([A-Z]+[0-9]+)/g);if(_e){let Ge=[];for(let He=0;He<_e.length;He++){let Xe=(0,b.vu)(_e[He],1);Xe[0]+=ke,Xe[1]+=U,Xe[1]<0&&(Xe[1]=0);let dt=(0,b.t3)([Xe[0],Xe[1]]);dt!=_e[He]&&(Ge[_e[He]]=dt)}Ge&&(Ue=(0,H.yB)(Ue,Ge))}}else Ue==Number(Ue)&&(Ue=Number(Ue)+U);Pe.push(H.k9.call(be,Re,Ne,Ue)),H.xF.call(be,Re,Ne,Pe)}Je++,ie[0]!=Ae&&ke++}Te++,U++}G.Dh.call(be,{action:"setValue",records:Pe,selection:be.selectedCell}),H.am.call(be);let xe=Pe.map((function(Ne){return{x:Ne.x,y:Ne.y,value:Ne.value,oldValue:Ne.oldValue}}));c.A.call(be,"onafterchanges",be,xe)},L=function(q){let oe,be,se=0;if(!q||q.length===0)return se;for(oe=0;oe<q.length;oe++)be=q.charCodeAt(oe),se=(se<<5)-se+be,se|=0;return se},O=function(q,oe,be){let se=this;if(q==1){if(se.selectedCell&&(oe>=se.selectedCell[1]&&oe<=se.selectedCell[3]||be>=se.selectedCell[1]&&be<=se.selectedCell[3]))return void se.resetSelection()}else if(se.selectedCell&&(oe>=se.selectedCell[0]&&oe<=se.selectedCell[2]||be>=se.selectedCell[0]&&be<=se.selectedCell[2]))return void se.resetSelection()},M=function(q){let oe=this;if(!oe.selectedCell)return[];let be=[];for(let se=Math.min(oe.selectedCell[1],oe.selectedCell[3]);se<=Math.max(oe.selectedCell[1],oe.selectedCell[3]);se++)q&&oe.rows[se].element.style.display=="none"||be.push(se);return be},I=function(){let q=this;q.selectedCell||(q.selectedCell=[]),q.selectedCell[0]=0,q.selectedCell[1]=0,q.selectedCell[2]=q.headers.length-1,q.selectedCell[3]=q.records.length-1,q.updateSelectionFromCoords(q.selectedCell[0],q.selectedCell[1],q.selectedCell[2],q.selectedCell[3])},D=function(){let q=this;return q.selectedCell?[Math.min(q.selectedCell[0],q.selectedCell[2]),Math.min(q.selectedCell[1],q.selectedCell[3]),Math.max(q.selectedCell[0],q.selectedCell[2]),Math.max(q.selectedCell[1],q.selectedCell[3])]:null},W=function(q){let oe=this,be=D.call(oe);if(!be)return[];let se=[];for(let ie=be[1];ie<=be[3];ie++)for(let Ae=be[0];Ae<=be[2];Ae++)q?se.push((0,T.getCellNameFromCoords)(Ae,ie)):se.push(oe.records[ie][Ae]);return se},Z=function(){let q=this,oe=D.call(q);if(!oe)return"";let be=(0,T.getCellNameFromCoords)(oe[0],oe[1]),se=(0,T.getCellNameFromCoords)(oe[2],oe[3]);return be===se?q.options.worksheetName+"!"+be:q.options.worksheetName+"!"+be+":"+se},le=function(q,oe){let be=D.call(this);return q>=be[0]&&q<=be[2]&&oe>=be[1]&&oe<=be[3]},me=function(){let q=D.call(this);return q?[q]:[]}},392:function(r,p,n){n.d(p,{Ar:function(){return S},ll:function(){return v},nK:function(){return l}});var c=n(978),j=n(530);let T=function(C,h){h.options.editable!=0?C.classList.remove("jtoolbar-disabled"):C.classList.add("jtoolbar-disabled")},G=function(){let C=[],h=this,a=function(){return j.eN.call(h)};C.push({content:"undo",onclick:function(){a().undo()}}),C.push({content:"redo",onclick:function(){a().redo()}}),C.push({content:"save",onclick:function(){let d=a();d&&d.download()}}),C.push({type:"divisor"}),C.push({type:"select",width:"120px",options:["Default","Verdana","Arial","Courier New"],render:function(d){return'<span style="font-family:'+d+'">'+d+"</span>"},onchange:function(d,s,m,A,L){let O=a(),M=O.getSelected(!0);if(M){let I=L?A:"";O.setStyle(Object.fromEntries(M.map((function(D){return[D,"font-family: "+I]}))))}},updateState:function(d,s,m){T(m,a())}}),C.push({type:"select",width:"48px",content:"format_size",options:["x-small","small","medium","large","x-large"],render:function(d){return'<span style="font-size:'+d+'">'+d+"</span>"},onchange:function(d,s,m,A){let L=a(),O=L.getSelected(!0);O&&L.setStyle(Object.fromEntries(O.map((function(M){return[M,"font-size: "+A]}))))},updateState:function(d,s,m){T(m,a())}}),C.push({type:"select",options:["left","center","right","justify"],render:function(d){return'<i class="material-icons">format_align_'+d+"</i>"},onchange:function(d,s,m,A){let L=a(),O=L.getSelected(!0);O&&L.setStyle(Object.fromEntries(O.map((function(M){return[M,"text-align: "+A]}))))},updateState:function(d,s,m){T(m,a())}}),C.push({content:"format_bold",onclick:function(d,s,m){let A=a(),L=A.getSelected(!0);L&&A.setStyle(Object.fromEntries(L.map((function(O){return[O,"font-weight:bold"]}))))},updateState:function(d,s,m){T(m,a())}}),C.push({type:"color",content:"format_color_text",k:"color",updateState:function(d,s,m){T(m,a())}}),C.push({type:"color",content:"format_color_fill",k:"background-color",updateState:function(d,s,m,A){T(m,a())}});let g=["top","middle","bottom"];return C.push({type:"select",options:["vertical_align_top","vertical_align_center","vertical_align_bottom"],render:function(d){return'<i class="material-icons">'+d+"</i>"},value:1,onchange:function(d,s,m,A,L){let O=a(),M=O.getSelected(!0);M&&O.setStyle(Object.fromEntries(M.map((function(I){return[I,"vertical-align: "+g[L]]}))))},updateState:function(d,s,m){T(m,a())}}),C.push({content:"web",tooltip:jSuites.translate("Merge the selected cells"),onclick:function(){let d=a();if(d.selectedCell&&confirm(jSuites.translate("The merged cells will retain the value of the top-left cell only. Are you sure?"))){let s=[Math.min(d.selectedCell[0],d.selectedCell[2]),Math.min(d.selectedCell[1],d.selectedCell[3]),Math.max(d.selectedCell[0],d.selectedCell[2]),Math.max(d.selectedCell[1],d.selectedCell[3])],m=(0,c.getCellNameFromCoords)(s[0],s[1]);if(d.records[s[1]][s[0]].element.getAttribute("data-merged"))d.removeMerge(m);else{let A=s[2]-s[0]+1,L=s[3]-s[1]+1;A===1&&L===1||d.setMerge(m,A,L)}}},updateState:function(d,s,m){T(m,a())}}),C.push({type:"select",options:["border_all","border_outer","border_inner","border_horizontal","border_vertical","border_left","border_top","border_right","border_bottom","border_clear"],columns:5,render:function(d){return'<i class="material-icons">'+d+"</i>"},right:!0,onchange:function(d,s,m,A){let L=a();if(L.selectedCell){let O=[Math.min(L.selectedCell[0],L.selectedCell[2]),Math.min(L.selectedCell[1],L.selectedCell[3]),Math.max(L.selectedCell[0],L.selectedCell[2]),Math.max(L.selectedCell[1],L.selectedCell[3])],M=A;if(O){let I=s.thickness||1,D=s.color||"black",W=s.style||"solid";W==="double"&&(I+=2);let Z={},le=O[0],me=O[1],q=O[2],oe=O[3],be=function(se,ie,Ae){let ae=["","","",""];ae[0]=(M==="border_top"||M==="border_outer")&&Ae===me||(M==="border_inner"||M==="border_horizontal")&&Ae>me||M==="border_all"?"border-top: "+I+"px "+W+" "+D:"border-top: ",ae[1]=M!=="border_all"&&M!=="border_right"&&M!=="border_outer"||ie!==q?"border-right: ":"border-right: "+I+"px "+W+" "+D,ae[2]=M!=="border_all"&&M!=="border_bottom"&&M!=="border_outer"||Ae!==oe?"border-bottom: ":"border-bottom: "+I+"px "+W+" "+D,ae[3]=(M==="border_left"||M==="border_outer")&&ie===le||(M==="border_inner"||M==="border_vertical")&&ie>le||M==="border_all"?"border-left: "+I+"px "+W+" "+D:"border-left: ",Z[se]=ae.join(";")};for(let se=O[1];se<=O[3];se++)for(let ie=O[0];ie<=O[2];ie++)be((0,c.getCellNameFromCoords)(ie,se),ie,se),L.records[se][ie].element.getAttribute("data-merged")&&be((0,c.getCellNameFromCoords)(O[0],O[1]),ie,se);Object.keys(Z)&&L.setStyle(Z)}}},onload:function(d,s){let m=document.createElement("div"),A=document.createElement("div");m.appendChild(A);let L=jSuites.color(A,{closeOnChange:!1,onchange:function(I,D){I.parentNode.children[1].style.color=D,s.color=D}}),O=document.createElement("i");O.classList.add("material-icons"),O.innerHTML="color_lens",O.onclick=function(){L.open()},m.appendChild(O),d.children[1].appendChild(m),A=document.createElement("div"),jSuites.picker(A,{type:"select",data:[1,2,3,4,5],render:function(I){return'<div style="height: '+I+'px; width: 30px; background-color: black;"></div>'},onchange:function(I,D,W,Z){s.thickness=Z},width:"50px"}),d.children[1].appendChild(A);let M=document.createElement("div");jSuites.picker(M,{type:"select",data:["solid","dotted","dashed","double"],render:function(I){return I==="double"?'<div style="width: 30px; border-top: 3px '+I+' black;"></div>':'<div style="width: 30px; border-top: 2px '+I+' black;"></div>'},onchange:function(I,D,W,Z){s.style=Z},width:"50px"}),d.children[1].appendChild(M),A=document.createElement("div"),A.style.flex="1",d.children[1].appendChild(A)},updateState:function(d,s,m){T(m,a())}}),C.push({type:"divisor"}),C.push({content:"fullscreen",tooltip:"Toggle Fullscreen",onclick:function(d,s,m){m.children[0].textContent==="fullscreen"?(h.fullscreen(!0),m.children[0].textContent="fullscreen_exit"):(h.fullscreen(!1),m.children[0].textContent="fullscreen")},updateState:function(d,s,m,A){A.parent.config.fullscreen===!0?m.children[0].textContent="fullscreen_exit":m.children[0].textContent="fullscreen"}}),C},H=function(C){let h=this,a=C.items;for(let g=0;g<a.length;g++)a[g].tooltip&&(a[g].title=a[g].tooltip,delete a[g].tooltip),a[g].type=="select"?a[g].options?(a[g].data=a[g].options,delete a[g].options):(a[g].data=a[g].v,delete a[g].v,a[g].k&&!a[g].onchange&&(a[g].onchange=function(d,s,m){let A=j.eN.call(h),L=A.getSelected(!0);A.setStyle(Object.fromEntries(L.map((function(O){return[O,a[g].k+": "+m]}))))})):a[g].type=="color"&&(a[g].type="i",a[g].onclick=function(d,s,m){m.color||(jSuites.color(m,{onchange:function(A,L){let O=j.eN.call(h),M=O.getSelected(!0);O.setStyle(Object.fromEntries(M.map((function(I){return[I,a[g].k+": "+L]}))))},onopen:function(A){A.color.select("")}}),m.color.open())})},b=function(C){let h=this,a=document.createElement("div");return a.classList.add("jss_toolbar"),H.call(h,C),typeof h.plugins=="object"&&Object.entries(h.plugins).forEach((function([,g]){if(typeof g.toolbar=="function"){let d=g.toolbar(C);d&&(C=d)}})),jSuites.toolbar(a,C),a},l=function(C){C.parent.toolbar&&C.parent.toolbar.toolbar.update(C)},v=function(){let C=this;if(C.config.toolbar&&!C.toolbar){let h;Array.isArray(C.config.toolbar)?h={items:C.config.toolbar}:typeof C.config.toolbar=="object"?h=C.config.toolbar:(h={items:G.call(C)},typeof C.config.toolbar=="function"&&(h=C.config.toolbar(h))),C.toolbar=C.element.insertBefore(b.call(C,h),C.element.children[1])}},S=function(){let C=this;C.toolbar&&(C.toolbar.parentNode.removeChild(C.toolbar),delete C.toolbar)}}},__webpack_module_cache__={};function __webpack_require__(r){var p=__webpack_module_cache__[r];if(p!==void 0)return p.exports;var n=__webpack_module_cache__[r]={exports:{}};return __webpack_modules__[r](n,n.exports,__webpack_require__),n.exports}__webpack_require__.d=function(r,p){for(var n in p)__webpack_require__.o(p,n)&&!__webpack_require__.o(r,n)&&Object.defineProperty(r,n,{enumerable:!0,get:p[n]})},__webpack_require__.o=function(r,p){return Object.prototype.hasOwnProperty.call(r,p)},__webpack_require__.r=function(r){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(r,"__esModule",{value:!0})};var __webpack_exports__={};__webpack_require__.d(__webpack_exports__,{default:function(){return src}});let lib={jspreadsheet:{}};var libraryBase=lib,dispatch=__webpack_require__(805),internal=__webpack_require__(530),utils_history=__webpack_require__(911);let openEditor=function(r,p,n){let c=this,j=r.getAttribute("data-y"),T=r.getAttribute("data-x");dispatch.A.call(c,"oneditionstart",c,r,parseInt(T),parseInt(j)),T>0&&(c.records[j][T-1].element.style.overflow="hidden");let G=function(H){let b=r.getBoundingClientRect(),l=document.createElement(H);return l.style.width=b.width+"px",l.style.height=b.height-2+"px",l.style.minHeight=b.height-2+"px",r.classList.add("editor"),r.innerHTML="",r.appendChild(l),l};if(r.classList.contains("readonly")!=1){if(c.edition=[c.records[j][T].element,c.records[j][T].element.innerHTML,T,j],c.options.columns&&c.options.columns[T]&&typeof c.options.columns[T].type=="object")c.options.columns[T].type.openEditor(r,c.options.data[j][T],parseInt(T),parseInt(j),c,c.options.columns[T],n),dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]);else if(!(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="hidden"))if(c.options.columns&&c.options.columns[T]&&(c.options.columns[T].type=="checkbox"||c.options.columns[T].type=="radio")){let H=!r.children[0].checked;c.setValue(r,H),c.edition=null}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="dropdown"){let H,b=c.options.data[j][T];c.options.columns[T].multiple&&!Array.isArray(b)&&(b=b.split(";")),H=typeof c.options.columns[T].filter=="function"?c.options.columns[T].filter(c.element,r,T,j,c.options.columns[T].source):c.options.columns[T].source;let l=[];if(H)for(let C=0;C<H.length;C++)l.push(H[C]);let v=G("div");dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]);let S={data:l,multiple:!!c.options.columns[T].multiple,autocomplete:!!c.options.columns[T].autocomplete,opened:!0,value:b,width:"100%",height:v.style.minHeight,position:c.options.tableOverflow==1||c.parent.config.fullscreen==1,onclose:function(){closeEditor.call(c,r,!0)}};c.options.columns[T].options&&c.options.columns[T].options.type&&(S.type=c.options.columns[T].options.type),jSuites.dropdown(v,S)}else if(c.options.columns&&c.options.columns[T]&&(c.options.columns[T].type=="calendar"||c.options.columns[T].type=="color")){let H=c.options.data[j][T],b=G("input");dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]),b.value=H;let l=c.options.columns[T].options?{...c.options.columns[T].options}:{};if(c.options.tableOverflow!=1&&c.parent.config.fullscreen!=1||(l.position=!0),l.value=c.options.data[j][T],l.opened=!0,l.onclose=function(v,S){closeEditor.call(c,r,!0)},c.options.columns[T].type=="color"){jSuites.color(b,l);let v=r.getBoundingClientRect();l.position&&(b.nextSibling.children[1].style.top=v.top+v.height+"px",b.nextSibling.children[1].style.left=v.left+"px")}else l.format||(l.format="YYYY-MM-DD"),jSuites.calendar(b,l);b.focus()}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="html"){let H=c.options.data[j][T],b=G("div");dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]),b.style.position="relative";let l=document.createElement("div");l.classList.add("jss_richtext"),b.appendChild(l),jSuites.editor(l,{focus:!0,value:H});let v=r.getBoundingClientRect(),S=l.getBoundingClientRect();window.innerHeight<v.bottom+S.height?l.style.top=v.bottom-(S.height+2)+"px":l.style.top=v.top+"px",window.innerWidth<v.left+S.width?l.style.left=v.right-(S.width+2)+"px":l.style.left=v.left+"px"}else if(c.options.columns&&c.options.columns[T]&&c.options.columns[T].type=="image"){let H=r.children[0],b=G("div");dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]),b.style.position="relative";let l=document.createElement("div");l.classList.add("jclose"),H&&H.src&&l.appendChild(H),b.appendChild(l),jSuites.image(l,c.options.columns[T]);let v=r.getBoundingClientRect(),S=l.getBoundingClientRect();window.innerHeight<v.bottom+S.height?l.style.top=v.top-(S.height+2)+"px":l.style.top=v.top+"px",l.style.left=v.left+"px"}else{let H=p==1?"":c.options.data[j][T],b;b=c.options.columns&&c.options.columns[T]&&c.options.columns[T].wordWrap==0||!(c.options.wordWrap==1||c.options.columns&&c.options.columns[T]&&c.options.columns[T].wordWrap==1)?G("input"):G("textarea"),dispatch.A.call(c,"oncreateeditor",c,r,parseInt(T),parseInt(j),null,c.options.columns[T]),b.focus(),b.value=H;let l=c.options.columns&&c.options.columns[T];if(!(0,internal.dw)(H)&&l){let v=(0,internal.rS)(l);if(v){if(!l.disabledMaskOnEdition)if(l.mask){let S=l.mask.split(";");b.setAttribute("data-mask",S[0])}else l.locale&&b.setAttribute("data-locale",l.locale);v.input=b,b.mask=v,jSuites.mask.render(H,v,!1)}}b.onblur=function(){closeEditor.call(c,r,!0)},b.scrollLeft=b.scrollWidth}}},closeEditor=function(r,p){let n=this,c=parseInt(r.getAttribute("data-x")),j=parseInt(r.getAttribute("data-y")),T;if(p==1){if(n.options.columns&&n.options.columns[c]&&typeof n.options.columns[c].type=="object")T=n.options.columns[c].type.closeEditor(r,p,parseInt(c),parseInt(j),n,n.options.columns[c]);else if(!(n.options.columns&&n.options.columns[c]&&(n.options.columns[c].type=="checkbox"||n.options.columns[c].type=="radio"||n.options.columns[c].type=="hidden")))if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="dropdown")T=r.children[0].dropdown.close(!0);else if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="calendar")T=r.children[0].calendar.close(!0);else if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="color")T=r.children[0].color.close(!0);else if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="html")T=r.children[0].children[0].editor.getData();else if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="image"){let G=r.children[0].children[0].children[0];T=G&&G.tagName=="IMG"?G.src:""}else if(n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="numeric")T=r.children[0].value,(""+T).substr(0,1)!="="&&T==""&&(T=n.options.columns[c].allowEmpty?"":0),r.children[0].onblur=null;else{T=r.children[0].value,r.children[0].onblur=null;let G=n.options.columns&&n.options.columns[c];if(G){let H=(0,internal.rS)(G);if(H&&T!==""&&!(0,internal.dw)(T)&&typeof T!="number"){let b=jSuites.mask.extract(T,H,!0);b&&b.value!==""&&(T=b.value)}}}n.options.data[j][c]==T?r.innerHTML=n.edition[1]:n.setValue(r,T)}else n.options.columns&&n.options.columns[c]&&typeof n.options.columns[c].type=="object"?n.options.columns[c].type.closeEditor(r,p,parseInt(c),parseInt(j),n,n.options.columns[c]):n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="dropdown"?r.children[0].dropdown.close(!0):n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="calendar"?r.children[0].calendar.close(!0):n.options.columns&&n.options.columns[c]&&n.options.columns[c].type=="color"?r.children[0].color.close(!0):r.children[0].onblur=null,r.innerHTML=n.edition&&n.edition[1]?n.edition[1]:"";dispatch.A.call(n,"oneditionend",n,r,c,j,T,p),r.classList.remove("editor"),n.edition=null},setCheckRadioValue=function(){let r=this,p=[],n=Object.keys(r.highlighted);for(let c=0;c<n.length;c++){let j=r.highlighted[c].element.getAttribute("data-x"),T=r.highlighted[c].element.getAttribute("data-y");r.options.columns[j].type!="checkbox"&&r.options.columns[j].type!="radio"||p.push(internal.k9.call(r,j,T,!r.options.data[T][j]))}if(p.length){utils_history.Dh.call(r,{action:"setValue",records:p,selection:r.selectedCell});let c=p.map((function(j){return{x:j.x,y:j.y,value:j.value,oldValue:j.oldValue}}));dispatch.A.call(r,"onafterchanges",r,c)}};var lazyLoading=__webpack_require__(497);let upGet=function(r,p){let n=this;r=parseInt(r);for(let c=(p=parseInt(p))-1;c>=0;c--)if(n.records[c][r].element.style.display!="none"&&n.rows[c].element.style.display!="none"){if(n.records[c][r].element.getAttribute("data-merged")&&n.records[c][r].element==n.records[p][r].element)continue;p=c;break}return p},upVisible=function(r,p){let n=this,c,j;if(r==0?(c=parseInt(n.selectedCell[0]),j=parseInt(n.selectedCell[1])):(c=parseInt(n.selectedCell[2]),j=parseInt(n.selectedCell[3])),p==0){for(let T=0;T<j;T++)if(n.records[T][c].element.style.display!="none"&&n.rows[T].element.style.display!="none"){j=T;break}}else j=upGet.call(n,c,j);r==0?(n.selectedCell[0]=c,n.selectedCell[1]=j):(n.selectedCell[2]=c,n.selectedCell[3]=j)},up=function(r,p){let n=this;if(r?n.selectedCell[3]>0&&upVisible.call(n,1,p?0:1):(n.selectedCell[1]>0&&upVisible.call(n,0,p?0:1),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),n.options.lazyLoading==1)if(n.selectedCell[1]==0||n.selectedCell[3]==0)lazyLoading.wu.call(n,0),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]);else if(lazyLoading.AG.call(n))n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]);else{let c=parseInt(n.tbody.firstChild.getAttribute("data-y"));n.selectedCell[1]-c<30&&(lazyLoading.G_.call(n),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]))}else if(n.options.pagination>0){let c=n.whichPage(n.selectedCell[3]);c!=n.pageNumber&&n.page(c)}internal.Rs.call(n,1)},rightGet=function(r,p){let n=this;r=parseInt(r),p=parseInt(p);for(let c=r+1;c<n.headers.length;c++)if(n.records[p][c].element.style.display!="none"){if(n.records[p][c].element.getAttribute("data-merged")&&n.records[p][c].element==n.records[p][r].element)continue;r=c;break}return r},rightVisible=function(r,p){let n=this,c,j;if(r==0?(c=parseInt(n.selectedCell[0]),j=parseInt(n.selectedCell[1])):(c=parseInt(n.selectedCell[2]),j=parseInt(n.selectedCell[3])),p==0){for(let T=n.headers.length-1;T>c;T--)if(n.records[j][T].element.style.display!="none"){c=T;break}}else c=rightGet.call(n,c,j);r==0?(n.selectedCell[0]=c,n.selectedCell[1]=j):(n.selectedCell[2]=c,n.selectedCell[3]=j)},right=function(r,p){let n=this;r?n.selectedCell[2]<n.headers.length-1&&rightVisible.call(n,1,p?0:1):(n.selectedCell[0]<n.headers.length-1&&rightVisible.call(n,0,p?0:1),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),internal.Rs.call(n,2)},downGet=function(r,p){let n=this;r=parseInt(r);for(let c=(p=parseInt(p))+1;c<n.rows.length;c++)if(n.records[c][r].element.style.display!="none"&&n.rows[c].element.style.display!="none"){if(n.records[c][r].element.getAttribute("data-merged")&&n.records[c][r].element==n.records[p][r].element)continue;p=c;break}return p},downVisible=function(r,p){let n=this,c,j;if(r==0?(c=parseInt(n.selectedCell[0]),j=parseInt(n.selectedCell[1])):(c=parseInt(n.selectedCell[2]),j=parseInt(n.selectedCell[3])),p==0){for(let T=n.rows.length-1;T>j;T--)if(n.records[T][c].element.style.display!="none"&&n.rows[T].element.style.display!="none"){j=T;break}}else j=downGet.call(n,c,j);r==0?(n.selectedCell[0]=c,n.selectedCell[1]=j):(n.selectedCell[2]=c,n.selectedCell[3]=j)},down=function(r,p){let n=this;if(r?n.selectedCell[3]<n.records.length-1&&downVisible.call(n,1,p?0:1):(n.selectedCell[1]<n.records.length-1&&downVisible.call(n,0,p?0:1),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),n.options.lazyLoading==1)n.selectedCell[1]==n.records.length-1||n.selectedCell[3]==n.records.length-1?(lazyLoading.wu.call(n,-1),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3])):lazyLoading.AG.call(n)?n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]):parseInt(n.tbody.lastChild.getAttribute("data-y"))-n.selectedCell[3]<30&&(lazyLoading.p6.call(n),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]));else if(n.options.pagination>0){let c=n.whichPage(n.selectedCell[3]);c!=n.pageNumber&&n.page(c)}internal.Rs.call(n,3)},leftGet=function(r,p){let n=this;r=parseInt(r),p=parseInt(p);for(let c=r-1;c>=0;c--)if(n.records[p][c].element.style.display!="none"){if(n.records[p][c].element.getAttribute("data-merged")&&n.records[p][c].element==n.records[p][r].element)continue;r=c;break}return r},leftVisible=function(r,p){let n=this,c,j;if(r==0?(c=parseInt(n.selectedCell[0]),j=parseInt(n.selectedCell[1])):(c=parseInt(n.selectedCell[2]),j=parseInt(n.selectedCell[3])),p==0){for(let T=0;T<c;T++)if(n.records[j][T].element.style.display!="none"){c=T;break}}else c=leftGet.call(n,c,j);r==0?(n.selectedCell[0]=c,n.selectedCell[1]=j):(n.selectedCell[2]=c,n.selectedCell[3]=j)},left=function(r,p){let n=this;r?n.selectedCell[2]>0&&leftVisible.call(n,1,p?0:1):(n.selectedCell[0]>0&&leftVisible.call(n,0,p?0:1),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),internal.Rs.call(n,0)},first=function(r,p){let n=this;if(r?p?n.selectedCell[3]=0:leftVisible.call(n,1,0):(p?n.selectedCell[1]=0:leftVisible.call(n,0,0),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.options.lazyLoading!=1||n.selectedCell[1]!=0&&n.selectedCell[3]!=0){if(n.options.pagination>0){let c=n.whichPage(n.selectedCell[3]);c!=n.pageNumber&&n.page(c)}}else lazyLoading.wu.call(n,0);n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),internal.Rs.call(n,1)},last=function(r,p){let n=this;if(r?p?n.selectedCell[3]=n.records.length-1:rightVisible.call(n,1,0):(p?n.selectedCell[1]=n.records.length-1:rightVisible.call(n,0,0),n.selectedCell[2]=n.selectedCell[0],n.selectedCell[3]=n.selectedCell[1]),n.options.lazyLoading!=1||n.selectedCell[1]!=n.records.length-1&&n.selectedCell[3]!=n.records.length-1){if(n.options.pagination>0){let c=n.whichPage(n.selectedCell[3]);c!=n.pageNumber&&n.page(c)}}else lazyLoading.wu.call(n,-1);n.updateSelectionFromCoords(n.selectedCell[0],n.selectedCell[1],n.selectedCell[2],n.selectedCell[3]),internal.Rs.call(n,3)};var merges=__webpack_require__(910),selection=__webpack_require__(657),helpers=__webpack_require__(978),internalHelpers=__webpack_require__(689);let copy=function(r,p,n,c,j,T,G){let H=this;p||(p="	");let b=new RegExp(p,"ig"),l=[],v=[],S=[],C=[],h=[],a=H.options.data[0].length,g=H.options.data.length,d="",s=!1,m="",A="",L=0,O=0,M=0,I=0,D=!0;for(let le=0;le<g;le++)for(let me=0;me<a;me++)r&&!H.records[le][me].element.classList.contains("highlight")||(M<=me&&(M=me),I<=le&&(I=le));if(a===M+1&&I+1,j&&(H.parent.config.includeHeadersOnDownload==1||c)){if(H.options.nestedHeaders&&H.options.nestedHeaders.length>0){d=H.options.nestedHeaders;for(let le=0;le<d.length;le++){let me=[];for(let q=0;q<d[le].length;q++){let oe=parseInt(d[le][q].colspan);me.push(d[le][q].title);for(let be=0;be<oe-1;be++)me.push("")}A+=me.join(p)+`\r
`}}s=!0}H.style=[];for(let le=0;le<g;le++){v=[],S=[];for(let me=0;me<a;me++)if(!r||H.records[le][me].element.classList.contains("highlight")){s==1&&l.push(H.headers[me].textContent);let q,oe=H.options.data[le][me];oe.match&&(oe.match(b)||oe.match(/,/g)||oe.match(/\n/)||oe.match(/\"/))&&(oe=oe.replace(new RegExp('"',"g"),'""'),oe='"'+oe+'"'),v.push(oe),H.options.columns&&H.options.columns[me]&&(H.options.columns[me].type=="checkbox"||H.options.columns[me].type=="radio")?q=oe:(q=H.records[le][me].element.innerHTML,q.match&&(q.match(b)||q.match(/,/g)||q.match(/\n/)||q.match(/\"/))&&(q=q.replace(new RegExp('"',"g"),'""'),q='"'+q+'"')),S.push(q),d=H.records[le][me].element.getAttribute("style"),d=d.replace("display: none;",""),H.style.push(d||"")}v.length&&(s&&(L=v.length,C.push(l.join(p))),C.push(v.join(p))),S.length&&(O++,s&&(h.push(l.join(p)),s=!1),h.push(S.join(p)))}a==L&&g==O&&(m=A);let W=m+C.join(`\r
`),Z=m+h.join(`\r
`);if(!n){let le=[Math.min(H.selectedCell[0],H.selectedCell[2]),Math.min(H.selectedCell[1],H.selectedCell[3]),Math.max(H.selectedCell[0],H.selectedCell[2]),Math.max(H.selectedCell[1],H.selectedCell[3])],me=dispatch.A.call(H,"oncopy",H,le,Z,T);if(me)Z=me;else if(me===!1)return!1;H.textarea.value=Z,H.textarea.select(),document.execCommand("copy")}if(H.data=G==1?Z:W,H.hashString=selection.tW.call(H,H.data),!n&&(selection.kA.call(H),H.highlighted))for(let le=0;le<H.highlighted.length;le++)H.highlighted[le].element.classList.add("copying"),H.highlighted[le].element.classList.contains("highlight-left")&&H.highlighted[le].element.classList.add("copying-left"),H.highlighted[le].element.classList.contains("highlight-right")&&H.highlighted[le].element.classList.add("copying-right"),H.highlighted[le].element.classList.contains("highlight-top")&&H.highlighted[le].element.classList.add("copying-top"),H.highlighted[le].element.classList.contains("highlight-bottom")&&H.highlighted[le].element.classList.add("copying-bottom");return H.data},paste=function(r,p,n){let c=this,j=(0,selection.tW)(n),T=j==c.hashString?c.style:null;j==c.hashString&&(n=c.data),n=(0,helpers.parseCSV)(n,"	");let G=c.selectedCell[2]-r+1,H=c.selectedCell[3]-p+1,b=n[0].length;if(G>1&Number.isInteger(G/b)){let S=G/b;if(T){let C=[];for(let h=0;h<T.length;h+=b){let a=T.slice(h,h+b);for(let g=0;g<S;g++)C.push(...a)}T=C}n=n.map((function(C,h){return Array.apply(null,{length:S*C.length}).map((function(a,g){return C[g%C.length]}))}))}let l=n.length;if(H>1&Number.isInteger(H/l)){let S=H/l;if(T){let C=[];for(let h=0;h<S;h++)C.push(...T);T=C}n=Array.apply(null,{length:S*l}).map((function(C,h){return n[h%l]}))}let v=dispatch.A.call(c,"onbeforepaste",c,n.map((function(S){return S.map((function(C){return{value:C}}))})),r,p);if(v===!1)return!1;if(v&&(n=v),r!=null&&p!=null&&n){let S=0,C=0,h=[],a={},g={},d=0,s=parseInt(r),m=parseInt(p),A=null,L=c.headers.slice(s).filter((me=>me.style.display==="none")).length,O=s+L+n[0].length,M=c.headers.length;O>M&&(c.skipUpdateTableReferences=!0,c.insertColumn(O-M));let I=c.rows.slice(m).filter((me=>me.element.style.display==="none")).length,D=m+I+n.length,W=c.rows.length;for(D>W&&(c.skipUpdateTableReferences=!0,c.insertRow(D-W)),c.skipUpdateTableReferences&&(c.skipUpdateTableReferences=!1,internal.o8.call(c));A=n[C];){for(S=0,s=parseInt(r);A[S]!=null;){let me=A[S];c.options.columns&&c.options.columns[S]&&c.options.columns[S].type=="calendar"&&(me=jSuites.calendar.extractDateFromString(me,c.options.columns[S].options&&c.options.columns[S].options.format||"YYYY-MM-DD"));let q=internal.k9.call(c,s,m,me);if(h.push(q),internal.xF.call(c,s,m,h),T&&T[d]){let oe=(0,internalHelpers.t3)([s,m]);a[oe]=T[d],g[oe]=c.getStyle(oe),c.records[m][s].element.setAttribute("style",T[d]),d++}if(S++,A[S]!=null){if(s>=c.headers.length-1){if(c.options.allowInsertColumn==0)break;c.insertColumn()}s=rightGet.call(c,s,m)}}if(C++,n[C]){if(m>=c.rows.length-1){if(c.options.allowInsertRow==0)break;c.insertRow()}m=downGet.call(c,r,m)}}selection.AH.call(c,r,p,s,m),utils_history.Dh.call(c,{action:"setValue",records:h,selection:c.selectedCell,newStyle:a,oldStyle:g}),internal.am.call(c);let Z=[];for(let me=0;me<n.length;me++)for(let q=0;q<n[me].length;q++)Z.push({x:q+r,y:me+p,value:n[me][q]});dispatch.A.call(c,"onpaste",c,Z);let le=h.map((function(me){return{x:me.x,y:me.y,value:me.value,oldValue:me.oldValue}}));dispatch.A.call(c,"onafterchanges",c,le)}(0,selection.kA)()};var filter=__webpack_require__(829),footer=__webpack_require__(160);let getNumberOfColumns=function(){let r=this,p=r.options.columns&&r.options.columns.length||0;if(r.options.data&&r.options.data[0]!==void 0){let n=Object.keys(r.options.data[0]);n.length>p&&(p=n.length)}return r.options.minDimensions&&r.options.minDimensions[0]>p&&(p=r.options.minDimensions[0]),p},createCellHeader=function(r){let p=this,n=p.options.columns&&p.options.columns[r]&&p.options.columns[r].width||p.options.defaultColWidth||100,c=p.options.columns&&p.options.columns[r]&&p.options.columns[r].align||p.options.defaultColAlign||"center";p.headers[r]=document.createElement("td"),p.headers[r].textContent=p.options.columns&&p.options.columns[r]&&p.options.columns[r].title||(0,helpers.getColumnName)(r),p.headers[r].setAttribute("data-x",r),p.headers[r].style.textAlign=c,p.options.columns&&p.options.columns[r]&&p.options.columns[r].title&&p.headers[r].setAttribute("title",p.headers[r].innerText),p.options.columns&&p.options.columns[r]&&p.options.columns[r].id&&p.headers[r].setAttribute("id",p.options.columns[r].id);let j=document.createElement("col");j.setAttribute("width",n),p.cols[r]={colElement:j,x:r},p.options.columns&&p.options.columns[r]&&p.options.columns[r].type=="hidden"&&(p.headers[r].style.display="none",j.style.display="none")},insertColumn=function(r,p,n,c){let j=this;if(j.options.allowInsertColumn!=0){let T,G=[];Array.isArray(r)?(T=1,r&&(G=r)):T=typeof r=="number"?r:1,n=!!n;let H=Math.max(j.options.columns.length,...j.options.data.map((function(s){return s.length})))-1;(p==null||p>=parseInt(H)||p<0)&&(p=H),c||(c=[]);for(let s=0;s<T;s++)c[s]||(c[s]={});let b=[];if(Array.isArray(r)){let s=[];for(let A=0;A<j.options.data.length;A++)s.push(A<r.length?r[A]:"");let m={column:p+(n?0:1),options:Object.assign({},c[0]),data:s};b.push(m)}else for(let s=0;s<r;s++){let m={column:p+s+(n?0:1),options:Object.assign({},c[s])};b.push(m)}if(dispatch.A.call(j,"onbeforeinsertcolumn",j,b)===!1)return!1;if(j.options.mergeCells&&Object.keys(j.options.mergeCells).length>0&&merges.Lt.call(j,p,n).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;j.destroyMerge()}let l=n?p:p+1;j.options.columns=(0,internalHelpers.Hh)(j.options.columns,l,c);let v=j.headers.splice(l),S=j.cols.splice(l),C=[],h=[],a=[],g=[],d=[];for(let s=l;s<T+l;s++)createCellHeader.call(j,s),j.headerContainer.insertBefore(j.headers[s],j.headerContainer.children[s+1]),j.colgroupContainer.insertBefore(j.cols[s].colElement,j.colgroupContainer.children[s+1]),C.push(j.headers[s]),h.push(j.cols[s]);if(j.options.footers)for(let s=0;s<j.options.footers.length;s++){d[s]=[];for(let m=0;m<T;m++)d[s].push("");j.options.footers[s].splice(l,0,d[s])}for(let s=0;s<j.options.data.length;s++){let m=j.options.data[s].splice(l),A=j.records[s].splice(l);g[s]=[],a[s]=[];for(let L=l;L<T+l;L++){let O=G[s]?G[s]:"";j.options.data[s][L]=O;let M=internal.P9.call(j,L,s,j.options.data[s][L]);j.records[s][L]={element:M,y:s},j.rows[s]&&j.rows[s].element.insertBefore(M,j.rows[s].element.children[L+1]),j.options.columns&&j.options.columns[L]&&typeof j.options.columns[L].render=="function"&&j.options.columns[L].render(M,O,parseInt(L),parseInt(s),j,j.options.columns[L]),g[s].push(O),a[s].push({element:M,x:L,y:s})}Array.prototype.push.apply(j.options.data[s],m),Array.prototype.push.apply(j.records[s],A)}Array.prototype.push.apply(j.headers,v),Array.prototype.push.apply(j.cols,S);for(let s=l;s<j.cols.length;s++)j.cols[s].x=s;for(let s=0;s<j.records.length;s++)for(let m=0;m<j.records[s].length;m++)j.records[s][m].x=m;if(j.options.nestedHeaders&&j.options.nestedHeaders.length>0&&j.options.nestedHeaders[0]&&j.options.nestedHeaders[0][0])for(let s=0;s<j.options.nestedHeaders.length;s++){let m=parseInt(j.options.nestedHeaders[s][j.options.nestedHeaders[s].length-1].colspan)+T;j.options.nestedHeaders[s][j.options.nestedHeaders[s].length-1].colspan=m,j.thead.children[s].children[j.thead.children[s].children.length-1].setAttribute("colspan",m);let A=j.thead.children[s].children[j.thead.children[s].children.length-1].getAttribute("data-column");A=A.split(",");for(let L=l;L<T+l;L++)A.push(L);j.thead.children[s].children[j.thead.children[s].children.length-1].setAttribute("data-column",A)}utils_history.Dh.call(j,{action:"insertColumn",columnNumber:p,numOfColumns:T,insertBefore:n,columns:c,headers:C,cols:h,records:a,footers:d,data:g}),internal.o8.call(j),dispatch.A.call(j,"oninsertcolumn",j,b)}},moveColumn=function(r,p){let n=this;if(n.options.mergeCells&&Object.keys(n.options.mergeCells).length>0){let T;if(T=r>p?1:0,merges.Lt.call(n,r).length||merges.Lt.call(n,p,T).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;n.destroyMerge()}}if((r=parseInt(r))>(p=parseInt(p))){n.headerContainer.insertBefore(n.headers[r],n.headers[p]),n.colgroupContainer.insertBefore(n.cols[r].colElement,n.cols[p].colElement);for(let T=0;T<n.rows.length;T++)n.rows[T].element.insertBefore(n.records[T][r].element,n.records[T][p].element)}else{n.headerContainer.insertBefore(n.headers[r],n.headers[p].nextSibling),n.colgroupContainer.insertBefore(n.cols[r].colElement,n.cols[p].colElement.nextSibling);for(let T=0;T<n.rows.length;T++)n.rows[T].element.insertBefore(n.records[T][r].element,n.records[T][p].element.nextSibling)}n.options.columns.splice(p,0,n.options.columns.splice(r,1)[0]),n.headers.splice(p,0,n.headers.splice(r,1)[0]),n.cols.splice(p,0,n.cols.splice(r,1)[0]);let c=Math.min(r,p),j=Math.max(r,p);for(let T=0;T<n.rows.length;T++)n.options.data[T].splice(p,0,n.options.data[T].splice(r,1)[0]),n.records[T].splice(p,0,n.records[T].splice(r,1)[0]);for(let T=c;T<=j;T++)n.cols[T].x=T;for(let T=0;T<n.records.length;T++)for(let G=c;G<=j;G++)n.records[T][G].x=G;if(n.options.footers)for(let T=0;T<n.options.footers.length;T++)n.options.footers[T].splice(p,0,n.options.footers[T].splice(r,1)[0]);utils_history.Dh.call(n,{action:"moveColumn",oldValue:r,newValue:p}),internal.o8.call(n),dispatch.A.call(n,"onmovecolumn",n,r,p,1)},deleteColumn=function(r,p){let n=this;if(n.options.allowDeleteColumn!=0)if(n.headers.length>1){if(r==null){let T=n.getSelectedColumns(!0);T.length?(r=parseInt(T[0]),p=parseInt(T.length)):(r=n.headers.length-1,p=1)}let c=n.options.data[0].length-1;(r==null||r>c||r<0)&&(r=c),p||(p=1),p>n.options.data[0].length-r&&(p=n.options.data[0].length-r);let j=[];for(let T=0;T<p;T++)j.push(T+r);if(dispatch.A.call(n,"onbeforedeletecolumn",n,j)===!1)return!1;if(parseInt(r)>-1){let T=!1;if(n.options.mergeCells&&Object.keys(n.options.mergeCells).length>0)for(let C=r;C<r+p;C++)merges.Lt.call(n,C,null).length&&(T=!0);if(T){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;n.destroyMerge()}let G=n.options.columns?n.options.columns.splice(r,p):void 0;for(let C=r;C<r+p;C++)n.cols[C].colElement.className="",n.headers[C].className="",n.cols[C].colElement.parentNode.removeChild(n.cols[C].colElement),n.headers[C].parentNode.removeChild(n.headers[C]);let H=n.headers.splice(r,p),b=n.cols.splice(r,p),l=[],v=[],S=[];for(let C=0;C<n.options.data.length;C++)for(let h=r;h<r+p;h++)n.records[C][h].element.className="",n.records[C][h].element.parentNode.removeChild(n.records[C][h].element);for(let C=0;C<n.options.data.length;C++)v[C]=n.options.data[C].splice(r,p),l[C]=n.records[C].splice(r,p);for(let C=r;C<n.cols.length;C++)n.cols[C].x=C;for(let C=0;C<n.records.length;C++)for(let h=r;h<n.records[C].length;h++)n.records[C][h].x=h;if(n.options.footers)for(let C=0;C<n.options.footers.length;C++)S[C]=n.options.footers[C].splice(r,p);if(selection.at.call(n,0,r,r+p-1),n.options.nestedHeaders&&n.options.nestedHeaders.length>0&&n.options.nestedHeaders[0]&&n.options.nestedHeaders[0][0])for(let C=0;C<n.options.nestedHeaders.length;C++){let h=parseInt(n.options.nestedHeaders[C][n.options.nestedHeaders[C].length-1].colspan)-p;n.options.nestedHeaders[C][n.options.nestedHeaders[C].length-1].colspan=h,n.thead.children[C].children[n.thead.children[C].children.length-1].setAttribute("colspan",h)}utils_history.Dh.call(n,{action:"deleteColumn",columnNumber:r,numOfColumns:p,insertBefore:1,columns:G,headers:H,cols:b,records:l,footers:S,data:v}),internal.o8.call(n),dispatch.A.call(n,"ondeletecolumn",n,j)}}else console.error("Jspreadsheet: It is not possible to delete the last column")},getWidth=function(r){let p=this,n;if(r===void 0){n=[];for(let c=0;c<p.headers.length;c++)n.push(p.options.columns&&p.options.columns[c]&&p.options.columns[c].width||p.options.defaultColWidth||100)}else n=parseInt(p.cols[r].colElement.getAttribute("width"));return n},setWidth=function(r,p,n){let c=this;if(p){if(Array.isArray(r)){n||(n=[]);for(let j=0;j<r.length;j++){n[j]||(n[j]=parseInt(c.cols[r[j]].colElement.getAttribute("width")));let T=Array.isArray(p)&&p[j]?p[j]:p;c.cols[r[j]].colElement.setAttribute("width",T),c.options.columns||(c.options.columns=[]),c.options.columns[r[j]]||(c.options.columns[r[j]]={}),c.options.columns[r[j]].width=T}}else n||(n=parseInt(c.cols[r].colElement.getAttribute("width"))),c.cols[r].colElement.setAttribute("width",p),c.options.columns||(c.options.columns=[]),c.options.columns[r]||(c.options.columns[r]={}),c.options.columns[r].width=p;utils_history.Dh.call(c,{action:"setWidth",column:r,oldValue:n,newValue:p}),dispatch.A.call(c,"onresizecolumn",c,r,p,n),selection.Aq.call(c)}},showColumn=function(r){let p=this;Array.isArray(r)||(r=[r]);for(let n=0;n<r.length;n++){let c=r[n];p.headers[c].style.display="",p.cols[c].colElement.style.display="",p.filter&&p.filter.children.length>c+1&&(p.filter.children[c+1].style.display="");for(let j=0;j<p.options.data.length;j++)p.records[j][c].element.style.display=""}p.options.footers&&footer.e.call(p),p.resetSelection()},hideColumn=function(r){let p=this;Array.isArray(r)||(r=[r]);for(let n=0;n<r.length;n++){let c=r[n];p.headers[c].style.display="none",p.cols[c].colElement.style.display="none",p.filter&&p.filter.children.length>c+1&&(p.filter.children[c+1].style.display="none");for(let j=0;j<p.options.data.length;j++)p.records[j][c].element.style.display="none"}p.options.footers&&footer.e.call(p),p.resetSelection()},getColumnData=function(r,p){let n=this,c=[];for(let j=0;j<n.options.data.length;j++)p?c.push(n.records[j][r].element.innerHTML):c.push(n.options.data[j][r]);return c},setColumnData=function(r,p,n){let c=this;for(let j=0;j<c.rows.length;j++){let T=(0,internalHelpers.t3)([r,j]);p[j]!=null&&c.setValue(T,p[j],n)}},createRow=function(r,p){let n=this;n.records[r]||(n.records[r]=[]),p||(p=n.options.data[r]);let c={element:document.createElement("tr"),y:r};n.rows[r]=c,c.element.setAttribute("data-y",r);let j=null;n.options.defaultRowHeight&&(c.element.style.height=n.options.defaultRowHeight+"px"),n.options.rows&&n.options.rows[r]&&(n.options.rows[r].height&&(c.element.style.height=n.options.rows[r].height),n.options.rows[r].title&&(j=n.options.rows[r].title)),j||(j=parseInt(r+1));let T=document.createElement("td");T.innerHTML=j,T.setAttribute("data-y",r),T.className="jss_row",c.element.appendChild(T);let G=getNumberOfColumns.call(n);for(let H=0;H<G;H++)n.records[r][H]={element:internal.P9.call(this,H,r,p[H]),x:H,y:r},c.element.appendChild(n.records[r][H].element),n.options.columns&&n.options.columns[H]&&typeof n.options.columns[H].render=="function"&&n.options.columns[H].render(n.records[r][H].element,p[H],parseInt(H),parseInt(r),n,n.options.columns[H]);return c},insertRow=function(r,p,n){let c=this;if(c.options.allowInsertRow!=0){let j,T=[];Array.isArray(r)?(j=1,r&&(T=r)):j=r!==void 0?r:1,n=!!n;let G=c.options.data.length-1;(p==null||p>=parseInt(G)||p<0)&&(p=G);let H=[];for(let g=0;g<j;g++){let d=[];for(let s=0;s<c.options.columns.length;s++)d[s]=T[s]?T[s]:"";H.push({row:g+p+(n?0:1),data:d})}if(dispatch.A.call(c,"onbeforeinsertrow",c,H)===!1)return!1;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0&&merges.D0.call(c,p,n).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}let b=n?p:p+1,l=c.records.splice(b),v=c.options.data.splice(b),S=c.rows.splice(b),C=[],h=[],a=[];for(let g=b;g<j+b;g++){c.options.data[g]=[];for(let s=0;s<c.options.columns.length;s++)c.options.data[g][s]=T[s]?T[s]:"";let d=createRow.call(c,g,c.options.data[g]);S[0]?Array.prototype.indexOf.call(c.tbody.children,S[0].element)>=0&&c.tbody.insertBefore(d.element,S[0].element):Array.prototype.indexOf.call(c.tbody.children,c.rows[p].element)>=0&&c.tbody.appendChild(d.element),C.push([...c.records[g]]),h.push([...c.options.data[g]]),a.push(d)}Array.prototype.push.apply(c.records,l),Array.prototype.push.apply(c.options.data,v),Array.prototype.push.apply(c.rows,S);for(let g=b;g<c.rows.length;g++)c.rows[g].y=g;for(let g=b;g<c.records.length;g++)for(let d=0;d<c.records[g].length;d++)c.records[g][d].y=g;c.options.pagination>0&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"insertRow",rowNumber:p,numOfRows:j,insertBefore:n,rowRecords:C,rowData:h,rowNode:a}),internal.o8.call(c),dispatch.A.call(c,"oninsertrow",c,H)}},moveRow=function(r,p,n){let c=this;if(c.options.mergeCells&&Object.keys(c.options.mergeCells).length>0){let G;if(G=r>p?1:0,merges.D0.call(c,r).length||merges.D0.call(c,p,G).length){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;c.destroyMerge()}}if(c.options.search==1){if(c.results&&c.results.length!=c.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;c.resetSearch()}c.results=null}n||(Array.prototype.indexOf.call(c.tbody.children,c.rows[p].element)>=0?r>p?c.tbody.insertBefore(c.rows[r].element,c.rows[p].element):c.tbody.insertBefore(c.rows[r].element,c.rows[p].element.nextSibling):c.tbody.removeChild(c.rows[r].element)),c.rows.splice(p,0,c.rows.splice(r,1)[0]),c.records.splice(p,0,c.records.splice(r,1)[0]),c.options.data.splice(p,0,c.options.data.splice(r,1)[0]);let j=Math.min(r,p),T=Math.max(r,p);for(let G=j;G<=T;G++)c.rows[G].y=G;for(let G=j;G<=T;G++)for(let H=0;H<c.records[G].length;H++)c.records[G][H].y=G;c.options.pagination>0&&c.tbody.children.length!=c.options.pagination&&c.page(c.pageNumber),utils_history.Dh.call(c,{action:"moveRow",oldValue:r,newValue:p}),internal.o8.call(c),dispatch.A.call(c,"onmoverow",c,parseInt(r),parseInt(p),1)},deleteRow=function(r,p){let n=this;if(n.options.allowDeleteRow!=0)if(n.options.allowDeletingAllRows==1||n.options.data.length>1){if(r==null){let T=selection.R5.call(n);T.length===0?(r=n.options.data.length-1,p=1):(r=T[0],p=T.length)}let c=n.options.data.length-1;(r==null||r>c||r<0)&&(r=c),p||(p=1),r+p>=n.options.data.length&&(p=n.options.data.length-r);let j=[];for(let T=0;T<p;T++)j.push(T+r);if(dispatch.A.call(n,"onbeforedeleterow",n,j)===!1)return!1;if(parseInt(r)>-1){let T=!1;if(n.options.mergeCells&&Object.keys(n.options.mergeCells).length>0)for(let l=r;l<r+p;l++)merges.D0.call(n,l,!1).length&&(T=!0);if(T){if(!confirm(jSuites.translate("This action will destroy any existing merged cells. Are you sure?")))return!1;n.destroyMerge()}if(n.options.search==1){if(n.results&&n.results.length!=n.rows.length){if(!confirm(jSuites.translate("This action will clear your search results. Are you sure?")))return!1;n.resetSearch()}n.results=null}n.options.allowDeletingAllRows!=1&&c+1===p&&(p--,console.error("Jspreadsheet: It is not possible to delete the last row"));for(let l=r;l<r+p;l++)Array.prototype.indexOf.call(n.tbody.children,n.rows[l].element)>=0&&(n.rows[l].element.className="",n.rows[l].element.parentNode.removeChild(n.rows[l].element));let G=n.records.splice(r,p),H=n.options.data.splice(r,p),b=n.rows.splice(r,p);for(let l=r;l<n.rows.length;l++)n.rows[l].y=l;for(let l=r;l<n.records.length;l++)for(let v=0;v<n.records[l].length;v++)n.records[l][v].y=l;n.options.pagination>0&&n.tbody.children.length!=n.options.pagination&&n.page(n.pageNumber),selection.at.call(n,1,r,r+p-1),utils_history.Dh.call(n,{action:"deleteRow",rowNumber:r,numOfRows:p,insertBefore:1,rowRecords:G,rowData:H,rowNode:b}),internal.o8.call(n),dispatch.A.call(n,"ondeleterow",n,j)}}else console.error("Jspreadsheet: It is not possible to delete the last row")},getHeight=function(r){let p=this,n;if(r===void 0){n=[];for(let c=0;c<p.rows.length;c++){let j=p.rows[c].element.style.height;j&&(n[c]=j)}}else typeof r=="object"&&(r=$(r).getAttribute("data-y")),n=p.rows[r].element.style.height;return n},setHeight=function(r,p,n){let c=this;p>0&&(n||(n=c.rows[r].element.getAttribute("height"))||(n=c.rows[r].element.getBoundingClientRect().height),p=parseInt(p),c.rows[r].element.style.height=p+"px",c.options.rows||(c.options.rows=[]),c.options.rows[r]||(c.options.rows[r]={}),c.options.rows[r].height=p,utils_history.Dh.call(c,{action:"setHeight",row:r,oldValue:n,newValue:p}),dispatch.A.call(c,"onresizerow",c,r,p,n),selection.Aq.call(c))},showRow=function(r){let p=this;Array.isArray(r)||(r=[r]),r.forEach((function(n){p.rows[n].element.style.display=""}))},hideRow=function(r){let p=this;Array.isArray(r)||(r=[r]),r.forEach((function(n){p.rows[n].element.style.display="none"}))},getRowData=function(r,p){return p?this.records[r].map((function(n){return n.element.innerHTML})):this.options.data[r]},setRowData=function(r,p,n){let c=this;for(let j=0;j<c.headers.length;j++){let T=(0,internalHelpers.t3)([j,r]);p[j]!=null&&c.setValue(T,p[j],n)}};var version={version:"5.0.0",host:"https://bossanova.uk/jspreadsheet",license:"MIT",print:function(){return[["Jspreadsheet CE",this.version,this.host,this.license].join(`\r
`)]}};let getElement=function(r){let p=0,n=0;return(function c(j){j.className&&(j.classList.contains("jss_container")&&(n=j),j.classList.contains("jss_spreadsheet")&&(n=j.querySelector(":scope > .jtabs-content > .jtabs-selected"))),j.tagName=="THEAD"?p=1:j.tagName=="TBODY"&&(p=2),j.parentNode&&(n||c(j.parentNode))})(r),[n,p]},mouseUpControls=function(r){if(libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.current.resizing){if(libraryBase.jspreadsheet.current.resizing.column){let p=parseInt(libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.getAttribute("width")),n=libraryBase.jspreadsheet.current.getSelectedColumns();if(n.length>1){let c=[];for(let j=0;j<n.length;j++)c.push(parseInt(libraryBase.jspreadsheet.current.cols[n[j]].colElement.getAttribute("width")));c[n.indexOf(parseInt(libraryBase.jspreadsheet.current.resizing.column))]=libraryBase.jspreadsheet.current.resizing.width,setWidth.call(libraryBase.jspreadsheet.current,n,p,c)}else setWidth.call(libraryBase.jspreadsheet.current,parseInt(libraryBase.jspreadsheet.current.resizing.column),p,libraryBase.jspreadsheet.current.resizing.width);libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.resizing.column].classList.remove("resizing");for(let c=0;c<libraryBase.jspreadsheet.current.records.length;c++)libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column]&&libraryBase.jspreadsheet.current.records[c][libraryBase.jspreadsheet.current.resizing.column].element.classList.remove("resizing")}else{libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.children[0].classList.remove("resizing");let p=libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.getAttribute("height");setHeight.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.resizing.row,p,libraryBase.jspreadsheet.current.resizing.height),libraryBase.jspreadsheet.current.resizing.element.classList.remove("resizing")}libraryBase.jspreadsheet.current.resizing=null}else if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging){if(libraryBase.jspreadsheet.current.dragging.column){let p=r.target.getAttribute("data-x");libraryBase.jspreadsheet.current.headers[libraryBase.jspreadsheet.current.dragging.column].classList.remove("dragging");for(let n=0;n<libraryBase.jspreadsheet.current.rows.length;n++)libraryBase.jspreadsheet.current.records[n][libraryBase.jspreadsheet.current.dragging.column]&&libraryBase.jspreadsheet.current.records[n][libraryBase.jspreadsheet.current.dragging.column].element.classList.remove("dragging");for(let n=0;n<libraryBase.jspreadsheet.current.headers.length;n++)libraryBase.jspreadsheet.current.headers[n].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[n].classList.remove("dragging-right");p&&libraryBase.jspreadsheet.current.dragging.column!=libraryBase.jspreadsheet.current.dragging.destination&&libraryBase.jspreadsheet.current.moveColumn(libraryBase.jspreadsheet.current.dragging.column,libraryBase.jspreadsheet.current.dragging.destination)}else{let p;libraryBase.jspreadsheet.current.dragging.element.nextSibling?(p=parseInt(libraryBase.jspreadsheet.current.dragging.element.nextSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row<p&&(p-=1)):p=parseInt(libraryBase.jspreadsheet.current.dragging.element.previousSibling.getAttribute("data-y")),libraryBase.jspreadsheet.current.dragging.row!=libraryBase.jspreadsheet.current.dragging.destination&&moveRow.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.dragging.row,p,!0),libraryBase.jspreadsheet.current.dragging.element.classList.remove("dragging")}libraryBase.jspreadsheet.current.dragging=null}}else libraryBase.jspreadsheet.current.selectedCorner&&(libraryBase.jspreadsheet.current.selectedCorner=!1,libraryBase.jspreadsheet.current.selection.length>0&&(selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selection[0],libraryBase.jspreadsheet.current.selection[libraryBase.jspreadsheet.current.selection.length-1]),selection.gG.call(libraryBase.jspreadsheet.current)));libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null),libraryBase.jspreadsheet.isMouseAction=!1},mouseDownControls=function(r){let p;p=(r=r||window.event).buttons?r.buttons:r.button?r.button:r.which;let n=getElement(r.target);if(n[0]?libraryBase.jspreadsheet.current!=n[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),libraryBase.jspreadsheet.current.resetSelection()),libraryBase.jspreadsheet.current=n[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0),r.target.classList.contains("jss_object")||(selection.gE.call(libraryBase.jspreadsheet.current,!0),libraryBase.jspreadsheet.current=null)),libraryBase.jspreadsheet.current&&p==1){if(r.target.classList.contains("jss_selectall"))libraryBase.jspreadsheet.current&&selection.Ub.call(libraryBase.jspreadsheet.current);else if(r.target.classList.contains("jss_corner"))libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedCorner=!0);else{if(n[1]==1){let c=r.target.getAttribute("data-x");if(c){let j=r.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.columnResize!=0&&j.width-r.offsetX<6){libraryBase.jspreadsheet.current.resizing={mousePosition:r.pageX,column:c,width:j.width},libraryBase.jspreadsheet.current.headers[c].classList.add("resizing");for(let T=0;T<libraryBase.jspreadsheet.current.records.length;T++)libraryBase.jspreadsheet.current.records[T][c]&&libraryBase.jspreadsheet.current.records[T][c].element.classList.add("resizing")}else if(libraryBase.jspreadsheet.current.options.columnDrag!=0&&j.height-r.offsetY<6)if(merges.Lt.call(libraryBase.jspreadsheet.current,c).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:r.target,column:c,destination:c},libraryBase.jspreadsheet.current.headers[c].classList.add("dragging");for(let T=0;T<libraryBase.jspreadsheet.current.records.length;T++)libraryBase.jspreadsheet.current.records[T][c]&&libraryBase.jspreadsheet.current.records[T][c].element.classList.add("dragging")}else{let T,G;libraryBase.jspreadsheet.current.selectedHeader&&(r.shiftKey||r.ctrlKey)?(T=libraryBase.jspreadsheet.current.selectedHeader,G=c):(libraryBase.jspreadsheet.current.selectedHeader==c&&libraryBase.jspreadsheet.current.options.allowRenameColumn!=0&&(libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.setHeader(c)}),800)),libraryBase.jspreadsheet.current.selectedHeader=c,T=c,G=c),selection.AH.call(libraryBase.jspreadsheet.current,T,0,G,libraryBase.jspreadsheet.current.options.data.length-1,r)}}else if(r.target.parentNode.classList.contains("jss_nested")){let j,T;if(r.target.getAttribute("data-column")){let G=r.target.getAttribute("data-column").split(",");j=parseInt(G[0]),T=parseInt(G[G.length-1])}else j=0,T=libraryBase.jspreadsheet.current.options.columns.length-1;selection.AH.call(libraryBase.jspreadsheet.current,j,0,T,libraryBase.jspreadsheet.current.options.data.length-1,r)}}else libraryBase.jspreadsheet.current.selectedHeader=!1;if(n[1]==2){let c=parseInt(r.target.getAttribute("data-y"));if(r.target.classList.contains("jss_row")){let j=r.target.getBoundingClientRect();if(libraryBase.jspreadsheet.current.options.rowResize!=0&&j.height-r.offsetY<6)libraryBase.jspreadsheet.current.resizing={element:r.target.parentNode,mousePosition:r.pageY,row:c,height:j.height},r.target.parentNode.classList.add("resizing");else if(libraryBase.jspreadsheet.current.options.rowDrag!=0&&j.width-r.offsetX<6)merges.D0.call(libraryBase.jspreadsheet.current,c).length?console.error("Jspreadsheet: This row is part of a merged cell"):libraryBase.jspreadsheet.current.options.search==1&&libraryBase.jspreadsheet.current.results?console.error("Jspreadsheet: Please clear your search before perform this action"):(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current.dragging={element:r.target.parentNode,row:c,destination:c},r.target.parentNode.classList.add("dragging"));else{let T,G;libraryBase.jspreadsheet.current.selectedRow!=null&&(r.shiftKey||r.ctrlKey)?(T=libraryBase.jspreadsheet.current.selectedRow,G=c):(libraryBase.jspreadsheet.current.selectedRow=c,T=c,G=c),selection.AH.call(libraryBase.jspreadsheet.current,null,T,null,G,r)}}else if(r.target.classList.contains("jclose")&&r.target.clientWidth-r.offsetX<50&&r.offsetY<50)closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else{let j=function(G){let H=G.getAttribute("data-x"),b=G.getAttribute("data-y");return H&&b?[H,b]:G.parentNode?j(G.parentNode):void 0},T=j(r.target);if(T){let G=T[0],H=T[1];libraryBase.jspreadsheet.current.edition&&(libraryBase.jspreadsheet.current.edition[2]==G&&libraryBase.jspreadsheet.current.edition[3]==H||closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0)),libraryBase.jspreadsheet.current.edition||(r.shiftKey?selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],G,H,r):selection.AH.call(libraryBase.jspreadsheet.current,G,H,void 0,void 0,r)),libraryBase.jspreadsheet.current.selectedHeader=null,libraryBase.jspreadsheet.current.selectedRow=null}}}else libraryBase.jspreadsheet.current.selectedRow=!1;r.target.classList.contains("jss_page")&&(r.target.textContent=="<"?libraryBase.jspreadsheet.current.page(0):r.target.textContent==">"?libraryBase.jspreadsheet.current.page(r.target.getAttribute("title")-1):libraryBase.jspreadsheet.current.page(r.target.textContent-1))}libraryBase.jspreadsheet.current.edition?libraryBase.jspreadsheet.isMouseAction=!1:libraryBase.jspreadsheet.isMouseAction=!0}else libraryBase.jspreadsheet.isMouseAction=!1},mouseMoveControls=function(r){let p;if(p=(r=r||window.event).buttons?r.buttons:r.button?r.button:r.which,p||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current)if(libraryBase.jspreadsheet.isMouseAction==1){if(libraryBase.jspreadsheet.current.resizing)if(libraryBase.jspreadsheet.current.resizing.column){let n=r.pageX-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.width+n>0){let c=libraryBase.jspreadsheet.current.resizing.width+n;libraryBase.jspreadsheet.current.cols[libraryBase.jspreadsheet.current.resizing.column].colElement.setAttribute("width",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else{let n=r.pageY-libraryBase.jspreadsheet.current.resizing.mousePosition;if(libraryBase.jspreadsheet.current.resizing.height+n>0){let c=libraryBase.jspreadsheet.current.resizing.height+n;libraryBase.jspreadsheet.current.rows[libraryBase.jspreadsheet.current.resizing.row].element.setAttribute("height",c),selection.Aq.call(libraryBase.jspreadsheet.current)}}else if(libraryBase.jspreadsheet.current.dragging)if(libraryBase.jspreadsheet.current.dragging.column){let n=r.target.getAttribute("data-x");if(n)if(merges.Lt.call(libraryBase.jspreadsheet.current,n).length)console.error("Jspreadsheet: This column is part of a merged cell.");else{for(let c=0;c<libraryBase.jspreadsheet.current.headers.length;c++)libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-left"),libraryBase.jspreadsheet.current.headers[c].classList.remove("dragging-right");libraryBase.jspreadsheet.current.dragging.column==n?libraryBase.jspreadsheet.current.dragging.destination=parseInt(n):r.target.clientWidth/2>r.offsetX?(libraryBase.jspreadsheet.current.dragging.column<n?libraryBase.jspreadsheet.current.dragging.destination=parseInt(n)-1:libraryBase.jspreadsheet.current.dragging.destination=parseInt(n),libraryBase.jspreadsheet.current.headers[n].classList.add("dragging-left")):(libraryBase.jspreadsheet.current.dragging.column<n?libraryBase.jspreadsheet.current.dragging.destination=parseInt(n):libraryBase.jspreadsheet.current.dragging.destination=parseInt(n)+1,libraryBase.jspreadsheet.current.headers[n].classList.add("dragging-right"))}}else{let n=r.target.getAttribute("data-y");if(n)if(merges.D0.call(libraryBase.jspreadsheet.current,n).length)console.error("Jspreadsheet: This row is part of a merged cell.");else{let c=r.target.clientHeight/2>r.offsetY?r.target.parentNode.nextSibling:r.target.parentNode;libraryBase.jspreadsheet.current.dragging.element!=c&&(r.target.parentNode.parentNode.insertBefore(libraryBase.jspreadsheet.current.dragging.element,c),libraryBase.jspreadsheet.current.dragging.destination=Array.prototype.indexOf.call(libraryBase.jspreadsheet.current.dragging.element.parentNode.children,libraryBase.jspreadsheet.current.dragging.element))}}}else{let n=r.target.getAttribute("data-x"),c=r.target.getAttribute("data-y"),j=r.target.getBoundingClientRect();libraryBase.jspreadsheet.current.cursor&&(libraryBase.jspreadsheet.current.cursor.style.cursor="",libraryBase.jspreadsheet.current.cursor=null),r.target.parentNode.parentNode&&r.target.parentNode.parentNode.className&&(r.target.parentNode.parentNode.classList.contains("resizable")&&(r.target&&n&&!c&&j.width-(r.clientX-j.left)<6?(libraryBase.jspreadsheet.current.cursor=r.target,libraryBase.jspreadsheet.current.cursor.style.cursor="col-resize"):r.target&&!n&&c&&j.height-(r.clientY-j.top)<6&&(libraryBase.jspreadsheet.current.cursor=r.target,libraryBase.jspreadsheet.current.cursor.style.cursor="row-resize")),r.target.parentNode.parentNode.classList.contains("draggable")&&(r.target&&!n&&c&&j.width-(r.clientX-j.left)<6||r.target&&n&&!c&&j.height-(r.clientY-j.top)<6)&&(libraryBase.jspreadsheet.current.cursor=r.target,libraryBase.jspreadsheet.current.cursor.style.cursor="move"))}},updateCopySelection=function(r,p){let n=this;selection.gG.call(n);let c=n.selectedContainer[0],j=n.selectedContainer[1],T=n.selectedContainer[2],G=n.selectedContainer[3];if(r!=null&&p!=null){let H,b,l,v;r-T>0?(H=parseInt(T)+1,b=parseInt(r)):(H=parseInt(r),b=parseInt(c)-1),p-G>0?(l=parseInt(G)+1,v=parseInt(p)):(l=parseInt(p),v=parseInt(j)-1),b-H<=v-l?(H=parseInt(c),b=parseInt(T)):(l=parseInt(j),v=parseInt(G));for(let S=l;S<=v;S++)for(let C=H;C<=b;C++)n.records[S][C]&&n.rows[S].element.style.display!="none"&&n.records[S][C].element.style.display!="none"&&(n.records[S][C].element.classList.add("selection"),n.records[l][C].element.classList.add("selection-top"),n.records[v][C].element.classList.add("selection-bottom"),n.records[S][H].element.classList.add("selection-left"),n.records[S][b].element.classList.add("selection-right"),n.selection.push(n.records[S][C].element))}},mouseOverControls=function(r){let p;if(p=(r=r||window.event).buttons?r.buttons:r.button?r.button:r.which,p||(libraryBase.jspreadsheet.isMouseAction=!1),libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.isMouseAction==1){let n=getElement(r.target);if(n[0]){if(libraryBase.jspreadsheet.current!=n[0].jssWorksheet&&libraryBase.jspreadsheet.current)return!1;let c=r.target.getAttribute("data-x"),j=r.target.getAttribute("data-y");if(!(libraryBase.jspreadsheet.current.resizing||libraryBase.jspreadsheet.current.dragging)){if(n[1]==1&&libraryBase.jspreadsheet.current.selectedHeader){c=r.target.getAttribute("data-x");let T=libraryBase.jspreadsheet.current.selectedHeader,G=c;selection.AH.call(libraryBase.jspreadsheet.current,T,0,G,libraryBase.jspreadsheet.current.options.data.length-1,r)}if(n[1]==2)if(r.target.classList.contains("jss_row")){if(libraryBase.jspreadsheet.current.selectedRow!=null){let T=libraryBase.jspreadsheet.current.selectedRow,G=j;selection.AH.call(libraryBase.jspreadsheet.current,0,T,libraryBase.jspreadsheet.current.options.data[0].length-1,G,r)}}else libraryBase.jspreadsheet.current.edition||c&&j&&(libraryBase.jspreadsheet.current.selectedCorner?updateCopySelection.call(libraryBase.jspreadsheet.current,c,j):libraryBase.jspreadsheet.current.selectedCell&&selection.AH.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],c,j,r))}}}libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null)},doubleClickControls=function(r){if(libraryBase.jspreadsheet.current)if(r.target.classList.contains("jss_corner")){if(libraryBase.jspreadsheet.current.highlighted.length>0){let p=libraryBase.jspreadsheet.current.highlighted[0].element.getAttribute("data-x"),n=parseInt(libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-y"))+1,c=libraryBase.jspreadsheet.current.highlighted[libraryBase.jspreadsheet.current.highlighted.length-1].element.getAttribute("data-x"),j=libraryBase.jspreadsheet.current.records.length-1;selection.kF.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[n][p].element,libraryBase.jspreadsheet.current.records[j][c].element)}}else if(r.target.classList.contains("jss_column_filter")){let p=r.target.getAttribute("data-x");filter.N$.call(libraryBase.jspreadsheet.current,p)}else{let p=getElement(r.target);if(p[1]==1&&libraryBase.jspreadsheet.current.options.columnSorting!=0){let n=r.target.getAttribute("data-x");n&&libraryBase.jspreadsheet.current.orderBy(parseInt(n))}if(p[1]==2&&libraryBase.jspreadsheet.current.options.editable!=0&&!libraryBase.jspreadsheet.current.edition){let n=function(j){if(j.parentNode){let T=j.getAttribute("data-x"),G=j.getAttribute("data-y");return T&&G?j:n(j.parentNode)}},c=n(r.target);c&&c.classList.contains("highlight")&&openEditor.call(libraryBase.jspreadsheet.current,c,void 0,r)}}},pasteControls=function(r){libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.selectedCell&&(libraryBase.jspreadsheet.current.edition||libraryBase.jspreadsheet.current.options.editable!=0&&(r&&r.clipboardData?(paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],r.clipboardData.getData("text")),r.preventDefault()):window.clipboardData&&paste.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.selectedCell[0],libraryBase.jspreadsheet.current.selectedCell[1],window.clipboardData.getData("text"))))},getRole=function(r){if(r.classList.contains("jss_selectall"))return"select-all";if(r.classList.contains("jss_corner"))return"fill-handle";let p=r;for(;!p.classList.contains("jss_spreadsheet");){if(p.classList.contains("jss_row"))return"row";if(p.classList.contains("jss_nested"))return"nested";if(p.classList.contains("jtabs-headers"))return"tabs";if(p.classList.contains("jtoolbar"))return"toolbar";if(p.classList.contains("jss_pagination"))return"pagination";if(p.tagName==="TBODY")return"cell";if(p.tagName==="TFOOT")return getElementIndex(r)===0?"grid":"footer";if(p.tagName==="THEAD")return"header";p=p.parentElement}return"applications"},defaultContextMenu=function(r,p,n,c){let j=[];if(c==="header"&&(r.options.allowInsertColumn!=0&&j.push({title:jSuites.translate("Insert a new column before"),onclick:function(){r.insertColumn(1,parseInt(p),1)}}),r.options.allowInsertColumn!=0&&j.push({title:jSuites.translate("Insert a new column after"),onclick:function(){r.insertColumn(1,parseInt(p),0)}}),r.options.allowDeleteColumn!=0&&j.push({title:jSuites.translate("Delete selected columns"),onclick:function(){r.deleteColumn(r.getSelectedColumns().length?void 0:parseInt(p))}}),r.options.allowRenameColumn!=0&&j.push({title:jSuites.translate("Rename this column"),onclick:function(){let T=r.getHeader(p),G=prompt(jSuites.translate("Column name"),T);r.setHeader(p,G)}}),r.options.columnSorting!=0&&(j.push({type:"line"}),j.push({title:jSuites.translate("Order ascending"),onclick:function(){r.orderBy(p,0)}}),j.push({title:jSuites.translate("Order descending"),onclick:function(){r.orderBy(p,1)}}))),c!=="row"&&c!=="cell"||(r.options.allowInsertRow!=0&&(j.push({title:jSuites.translate("Insert a new row before"),onclick:function(){r.insertRow(1,parseInt(n),1)}}),j.push({title:jSuites.translate("Insert a new row after"),onclick:function(){r.insertRow(1,parseInt(n))}})),r.options.allowDeleteRow!=0&&j.push({title:jSuites.translate("Delete selected rows"),onclick:function(){r.deleteRow(r.getSelectedRows().length?void 0:parseInt(n))}})),c==="cell"&&r.options.allowComments!=0){j.push({type:"line"});let T=r.records[n][p].element.getAttribute("title")||"";j.push({title:jSuites.translate(T?"Edit comments":"Add comments"),onclick:function(){let G=prompt(jSuites.translate("Comments"),T);G&&r.setComments((0,helpers.getCellNameFromCoords)(p,n),G)}}),T&&j.push({title:jSuites.translate("Clear comments"),onclick:function(){r.setComments((0,helpers.getCellNameFromCoords)(p,n),"")}})}return j.length!==0&&j.push({type:"line"}),c!=="header"&&c!=="row"&&c!=="cell"||(j.push({title:jSuites.translate("Copy")+"...",shortcut:"Ctrl + C",onclick:function(){copy.call(r,!0)}}),navigator&&navigator.clipboard&&j.push({title:jSuites.translate("Paste")+"...",shortcut:"Ctrl + V",onclick:function(){r.selectedCell&&navigator.clipboard.readText().then((function(T){T&&paste.call(r,r.selectedCell[0],r.selectedCell[1],T)}))}})),r.parent.config.allowExport!=0&&j.push({title:jSuites.translate("Save as")+"...",shortcut:"Ctrl + S",onclick:function(){r.download()}}),r.parent.config.about!=0&&j.push({title:jSuites.translate("About"),onclick:function(){r.parent.config.about===void 0||r.parent.config.about===!0?alert(version.print()):alert(r.parent.config.about)}}),j},getElementIndex=function(r){let p=r.parentElement.children;for(let n=0;n<p.length;n++)if(r===p[n])return n;return-1},contextMenuControls=function(r){if("buttons"in(r=r||window.event)?r.buttons:r.which||r.button,libraryBase.jspreadsheet.current){let p=libraryBase.jspreadsheet.current.parent;if(libraryBase.jspreadsheet.current.edition)r.preventDefault();else if(p.contextMenu.contextmenu.close(),libraryBase.jspreadsheet.current){let n=getRole(r.target),c=null,j=null;if(n==="cell"){let G=r.target;for(;G.tagName!=="TD";)G=G.parentNode;j=G.getAttribute("data-y"),c=G.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||j<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||j>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,j,c,j,r)}else if(n==="row"||n==="header")n==="row"?j=r.target.getAttribute("data-y"):c=r.target.getAttribute("data-x"),(!libraryBase.jspreadsheet.current.selectedCell||c<parseInt(libraryBase.jspreadsheet.current.selectedCell[0])||c>parseInt(libraryBase.jspreadsheet.current.selectedCell[2])||j<parseInt(libraryBase.jspreadsheet.current.selectedCell[1])||j>parseInt(libraryBase.jspreadsheet.current.selectedCell[3]))&&selection.AH.call(libraryBase.jspreadsheet.current,c,j,c,j,r);else if(n==="nested"){let G=r.target.getAttribute("data-column").split(",");c=getElementIndex(r.target)-1,j=getElementIndex(r.target.parentElement),libraryBase.jspreadsheet.current.selectedCell&&G[0]==parseInt(libraryBase.jspreadsheet.current.selectedCell[0])&&G[G.length-1]==parseInt(libraryBase.jspreadsheet.current.selectedCell[2])&&libraryBase.jspreadsheet.current.selectedCell[1]==null&&libraryBase.jspreadsheet.current.selectedCell[3]==null||selection.AH.call(libraryBase.jspreadsheet.current,G[0],null,G[G.length-1],null,r)}else n==="select-all"?selection.Ub.call(libraryBase.jspreadsheet.current):n==="tabs"?c=getElementIndex(r.target):n==="footer"&&(c=getElementIndex(r.target)-1,j=getElementIndex(r.target.parentElement));let T=defaultContextMenu(libraryBase.jspreadsheet.current,parseInt(c),parseInt(j),n);if(typeof p.config.contextMenu=="function"){let G=p.config.contextMenu(libraryBase.jspreadsheet.current,c,j,r,T,n,c,j);if(G)T=G;else if(G===!1)return}typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,G]){if(typeof G.contextMenu=="function"){let H=G.contextMenu(libraryBase.jspreadsheet.current,c!==null?parseInt(c):null,j!==null?parseInt(j):null,r,T,n,c!==null?parseInt(c):null,j!==null?parseInt(j):null);H&&(T=H)}})),p.contextMenu.contextmenu.open(r,T),r.preventDefault()}}},touchStartControls=function(r){let p=getElement(r.target);if(p[0]?libraryBase.jspreadsheet.current!=p[0].jssWorksheet&&(libraryBase.jspreadsheet.current&&libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=p[0].jssWorksheet):libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.resetSelection(),libraryBase.jspreadsheet.current=null),libraryBase.jspreadsheet.current&&!libraryBase.jspreadsheet.current.edition){let n=r.target.getAttribute("data-x"),c=r.target.getAttribute("data-y");n&&c&&(selection.AH.call(libraryBase.jspreadsheet.current,n,c,void 0,void 0,r),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.options.columns[n].type=="color"?libraryBase.jspreadsheet.tmpElement=null:libraryBase.jspreadsheet.tmpElement=r.target,openEditor.call(libraryBase.jspreadsheet.current,r.target,!1,r)}),500))}},touchEndControls=function(r){libraryBase.jspreadsheet.timeControl&&(clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=null,libraryBase.jspreadsheet.tmpElement&&libraryBase.jspreadsheet.tmpElement.children[0].tagName=="INPUT"&&libraryBase.jspreadsheet.tmpElement.children[0].focus(),libraryBase.jspreadsheet.tmpElement=null)},cutControls=function(r){libraryBase.jspreadsheet.current&&(libraryBase.jspreadsheet.current.edition||(copy.call(libraryBase.jspreadsheet.current,!0,void 0,void 0,void 0,void 0,!0),libraryBase.jspreadsheet.current.options.editable!=0&&libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(p){return p.element})),"")))},copyControls=function(r){libraryBase.jspreadsheet.current&&copyControls.enabled&&(libraryBase.jspreadsheet.current.edition||copy.call(libraryBase.jspreadsheet.current,!0))},isMac=function(){return navigator.platform.toUpperCase().indexOf("MAC")>=0},isCtrl=function(r){return isMac()?r.metaKey:r.ctrlKey},keyDownControls=function(r){if(libraryBase.jspreadsheet.current){if(libraryBase.jspreadsheet.current.edition)if(r.which==27)libraryBase.jspreadsheet.current.edition&&closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!1),r.preventDefault();else if(r.which==13){if(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="calendar")closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0);else if(!(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type=="dropdown"))if((libraryBase.jspreadsheet.current.options.wordWrap==1||libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].wordWrap==1||libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]]&&libraryBase.jspreadsheet.current.options.data[libraryBase.jspreadsheet.current.edition[3]][libraryBase.jspreadsheet.current.edition[2]].length>200)&&r.altKey){let p=libraryBase.jspreadsheet.current.edition[0].children[0],n=libraryBase.jspreadsheet.current.edition[0].children[0].value,c=p.selectionStart;n=n.slice(0,c)+`
`+n.slice(c),p.value=n,p.focus(),p.selectionStart=c+1,p.selectionEnd=c+1}else libraryBase.jspreadsheet.current.edition[0].children[0].blur()}else r.which==9&&(libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]]&&["calendar","html"].includes(libraryBase.jspreadsheet.current.options.columns[libraryBase.jspreadsheet.current.edition[2]].type)?closeEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.edition[0],!0):libraryBase.jspreadsheet.current.edition[0].children[0].blur());if(!libraryBase.jspreadsheet.current.edition&&libraryBase.jspreadsheet.current.selectedCell)if(r.which==37)left.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==39)right.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==38)up.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==40)down.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==36)first.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==35)last.call(libraryBase.jspreadsheet.current,r.shiftKey,r.ctrlKey),r.preventDefault();else if(r.which==46||r.which==8)libraryBase.jspreadsheet.current.options.editable!=0&&(libraryBase.jspreadsheet.current.selectedRow!=null?libraryBase.jspreadsheet.current.options.allowDeleteRow!=0&&confirm(jSuites.translate("Are you sure to delete the selected rows?"))&&libraryBase.jspreadsheet.current.deleteRow():libraryBase.jspreadsheet.current.selectedHeader?libraryBase.jspreadsheet.current.options.allowDeleteColumn!=0&&confirm(jSuites.translate("Are you sure to delete the selected columns?"))&&libraryBase.jspreadsheet.current.deleteColumn():libraryBase.jspreadsheet.current.setValue(libraryBase.jspreadsheet.current.highlighted.map((function(p){return p.element})),""));else if(r.which==13)r.shiftKey?up.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertRow!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertRow!=0&&libraryBase.jspreadsheet.current.selectedCell[1]==libraryBase.jspreadsheet.current.options.data.length-1&&libraryBase.jspreadsheet.current.insertRow(),down.call(libraryBase.jspreadsheet.current)),r.preventDefault();else if(r.which==9)r.shiftKey?left.call(libraryBase.jspreadsheet.current):(libraryBase.jspreadsheet.current.options.allowInsertColumn!=0&&libraryBase.jspreadsheet.current.options.allowManualInsertColumn!=0&&libraryBase.jspreadsheet.current.selectedCell[0]==libraryBase.jspreadsheet.current.options.data[0].length-1&&libraryBase.jspreadsheet.current.insertColumn(),right.call(libraryBase.jspreadsheet.current)),r.preventDefault();else if(!r.ctrlKey&&!r.metaKey||r.shiftKey){if(libraryBase.jspreadsheet.current.selectedCell&&libraryBase.jspreadsheet.current.options.editable!=0){let p=libraryBase.jspreadsheet.current.selectedCell[1],n=libraryBase.jspreadsheet.current.selectedCell[0];r.keyCode==32?(r.preventDefault(),libraryBase.jspreadsheet.current.options.columns[n].type=="checkbox"||libraryBase.jspreadsheet.current.options.columns[n].type=="radio"?setCheckRadioValue.call(libraryBase.jspreadsheet.current):openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][n].element,!0,r)):r.keyCode==113?openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][n].element,!1,r):r.key.length!==1&&r.key!=="Process"||r.altKey||isCtrl(r)||(openEditor.call(libraryBase.jspreadsheet.current,libraryBase.jspreadsheet.current.records[p][n].element,!0,r),libraryBase.jspreadsheet.current.options.columns&&libraryBase.jspreadsheet.current.options.columns[n]&&libraryBase.jspreadsheet.current.options.columns[n].type=="calendar"&&r.preventDefault())}}else r.which==65?(selection.Ub.call(libraryBase.jspreadsheet.current),r.preventDefault()):r.which==83?(libraryBase.jspreadsheet.current.download(),r.preventDefault()):r.which==89?(libraryBase.jspreadsheet.current.redo(),r.preventDefault()):r.which==90?(libraryBase.jspreadsheet.current.undo(),r.preventDefault()):r.which==67?(copy.call(libraryBase.jspreadsheet.current,!0),r.preventDefault()):r.which==88?(libraryBase.jspreadsheet.current.options.editable!=0?cutControls():copyControls(),r.preventDefault()):r.which==86&&pasteControls();else r.target.classList.contains("jss_search")&&(libraryBase.jspreadsheet.timeControl&&clearTimeout(libraryBase.jspreadsheet.timeControl),libraryBase.jspreadsheet.timeControl=setTimeout((function(){libraryBase.jspreadsheet.current.search(r.target.value)}),200))}},wheelControls=function(r){let p=this;p.options.lazyLoading==1&&libraryBase.jspreadsheet.timeControlLoading==null&&(libraryBase.jspreadsheet.timeControlLoading=setTimeout((function(){p.content.scrollTop+p.content.clientHeight>=p.content.scrollHeight-10?lazyLoading.p6.call(p)&&(p.content.scrollTop+p.content.clientHeight>p.content.scrollHeight-10&&(p.content.scrollTop=p.content.scrollTop-p.content.clientHeight),selection.Aq.call(p)):p.content.scrollTop<=p.content.clientHeight&&lazyLoading.G_.call(p)&&(p.content.scrollTop<10&&(p.content.scrollTop=p.content.scrollTop+p.content.clientHeight),selection.Aq.call(p)),libraryBase.jspreadsheet.timeControlLoading=null}),100))},scrollLeft=0,updateFreezePosition=function(){let r=this;scrollLeft=r.content.scrollLeft;let p=0;if(scrollLeft>50)for(let n=0;n<r.options.freezeColumns;n++){if(n>0&&(!r.options.columns||!r.options.columns[n-1]||r.options.columns[n-1].type!=="hidden")){let c;c=r.options.columns&&r.options.columns[n-1]&&r.options.columns[n-1].width!==void 0?parseInt(r.options.columns[n-1].width):r.options.defaultColWidth!==void 0?parseInt(r.options.defaultColWidth):100,p+=parseInt(c)}r.headers[n].classList.add("jss_freezed"),r.headers[n].style.left=p+"px";for(let c=0;c<r.rows.length;c++)if(r.rows[c]&&r.records[c][n]){let j=scrollLeft+(n>0?r.records[c][n-1].element.style.width:0)-51+"px";r.records[c][n].element.classList.add("jss_freezed"),r.records[c][n].element.style.left=j}}else for(let n=0;n<r.options.freezeColumns;n++){r.headers[n].classList.remove("jss_freezed"),r.headers[n].style.left="";for(let c=0;c<r.rows.length;c++)r.records[c][n]&&(r.records[c][n].element.classList.remove("jss_freezed"),r.records[c][n].element.style.left="")}selection.Aq.call(r)},scrollControls=function(r){let p=this;wheelControls.call(p),p.options.freezeColumns>0&&p.content.scrollLeft!=scrollLeft&&updateFreezePosition.call(p),p.options.lazyLoading!=1&&p.options.tableOverflow!=1||p.edition&&r.target.className.substr(0,9)!="jdropdown"&&closeEditor.call(p,p.edition[0],!0)},setEvents=function(r){destroyEvents(r),r.addEventListener("mouseup",mouseUpControls),r.addEventListener("mousedown",mouseDownControls),r.addEventListener("mousemove",mouseMoveControls),r.addEventListener("mouseover",mouseOverControls),r.addEventListener("dblclick",doubleClickControls),r.addEventListener("paste",pasteControls),r.addEventListener("contextmenu",contextMenuControls),r.addEventListener("touchstart",touchStartControls),r.addEventListener("touchend",touchEndControls),r.addEventListener("touchcancel",touchEndControls),r.addEventListener("touchmove",touchEndControls),document.addEventListener("keydown",keyDownControls)},destroyEvents=function(r){r.removeEventListener("mouseup",mouseUpControls),r.removeEventListener("mousedown",mouseDownControls),r.removeEventListener("mousemove",mouseMoveControls),r.removeEventListener("mouseover",mouseOverControls),r.removeEventListener("dblclick",doubleClickControls),r.removeEventListener("paste",pasteControls),r.removeEventListener("contextmenu",contextMenuControls),r.removeEventListener("touchstart",touchStartControls),r.removeEventListener("touchend",touchEndControls),r.removeEventListener("touchcancel",touchEndControls),document.removeEventListener("keydown",keyDownControls)};var toolbar=__webpack_require__(392),pagination=__webpack_require__(167);let setData=function(r){let p=this;if(r&&(p.options.data=r),p.options.data||(p.options.data=[]),p.options.data&&p.options.data[0]&&!Array.isArray(p.options.data[0])){r=[];for(let C=0;C<p.options.data.length;C++){let h=[];for(let a=0;a<p.options.columns.length;a++)h[a]=p.options.data[C][p.options.columns[a].name];r.push(h)}p.options.data=r}let n=0,c=0,j=p.options.columns&&p.options.columns.length||0,T=p.options.data.length,G=p.options.minDimensions[0],H=p.options.minDimensions[1],b=G>j?G:j,l=H>T?H:T;for(n=0;n<l;n++)for(c=0;c<b;c++)p.options.data[n]==null&&(p.options.data[n]=[]),p.options.data[n][c]==null&&(p.options.data[n][c]="");let v,S;for(p.rows=[],p.results=null,p.records=[],p.history=[],p.historyIndex=-1,p.tbody.innerHTML="",p.options.lazyLoading==1?(v=0,S=p.options.data.length<100?p.options.data.length:100,p.options.pagination&&(p.options.pagination=!1,console.error("Jspreadsheet: Pagination will be disable due the lazyLoading"))):p.options.pagination?(p.pageNumber||(p.pageNumber=0),p.options.pagination,v=p.options.pagination*p.pageNumber,S=p.options.pagination*p.pageNumber+p.options.pagination,p.options.data.length<S&&(S=p.options.data.length)):(v=0,S=p.options.data.length),n=0;n<p.options.data.length;n++){let C=createRow.call(p,n,p.options.data[n]);n>=v&&n<S&&p.tbody.appendChild(C.element)}if(p.options.lazyLoading==1||p.options.pagination&&pagination.IV.call(p),p.options.mergeCells){let C=Object.keys(p.options.mergeCells);for(let h=0;h<C.length;h++){let a=p.options.mergeCells[C[h]];merges.FU.call(p,C[h],a[0],a[1],1)}}internal.am.call(p)},getValue=function(r,p){let n=this,c,j;if(typeof r!="string")return null;c=(r=(0,internalHelpers.vu)(r,!0))[0],j=r[1];let T=null;return c!=null&&j!=null&&(n.records[j]&&n.records[j][c]&&p?T=n.records[j][c].element.innerHTML:n.options.data[j]&&n.options.data[j][c]!="undefined"&&(T=n.options.data[j][c])),T},getValueFromCoords=function(r,p,n){let c=this,j=null;return r!=null&&p!=null&&(c.records[p]&&c.records[p][r]&&n?j=c.records[p][r].element.innerHTML:c.options.data[p]&&c.options.data[p][r]!="undefined"&&(j=c.options.data[p][r])),j},setValue=function(r,p,n){let c=this,j=[];if(typeof r=="string"){let G=(0,internalHelpers.vu)(r,!0),H=G[0],b=G[1];j.push(internal.k9.call(c,H,b,p,n)),internal.xF.call(c,H,b,j)}else{let G=null,H=null;if(r&&r.getAttribute&&(G=r.getAttribute("data-x"),H=r.getAttribute("data-y")),G!=null&&H!=null)j.push(internal.k9.call(c,G,H,p,n)),internal.xF.call(c,G,H,j);else{let b=Object.keys(r);if(b.length>0)for(let l=0;l<b.length;l++){let v,S;if(typeof r[l]=="string"){let C=(0,internalHelpers.vu)(r[l],!0);v=C[0],S=C[1]}else r[l].x!=null&&r[l].y!=null?(v=r[l].x,S=r[l].y,r[l].value!=null&&(p=r[l].value)):(v=r[l].getAttribute("data-x"),S=r[l].getAttribute("data-y"));v!=null&&S!=null&&(j.push(internal.k9.call(c,v,S,p,n)),internal.xF.call(c,v,S,j))}}}utils_history.Dh.call(c,{action:"setValue",records:j,selection:c.selectedCell}),internal.am.call(c);let T=j.map((function(G){return{x:G.x,y:G.y,value:G.value,oldValue:G.oldValue}}));dispatch.A.call(c,"onafterchanges",c,T)},setValueFromCoords=function(r,p,n,c){let j=this,T=[];T.push(internal.k9.call(j,r,p,n,c)),internal.xF.call(j,r,p,T),utils_history.Dh.call(j,{action:"setValue",records:T,selection:j.selectedCell}),internal.am.call(j);let G=T.map((function(H){return{x:H.x,y:H.y,value:H.value,oldValue:H.oldValue}}));dispatch.A.call(j,"onafterchanges",j,G)},getData=function(r,p,n,c){let j=this,T=[],G=0,H=0,b=Math.max(...j.options.data.map((function(v){return v.length}))),l=j.options.data.length;for(let v=0;v<l;v++){G=0;for(let S=0;S<b;S++)r&&!j.records[v][S].element.classList.contains("highlight")||(T[H]||(T[H]=[]),T[H][G]=p?j.records[v][S].element.innerHTML:j.options.data[v][S],G++);G>0&&H++}return n?T.map((function(v){return v.join(n)})).join(`\r
`)+`\r
`:c?T.map((function(v){let S={};return v.forEach((function(C,h){S[h]=C})),S})):T},getDataFromRange=function(r,p){let n=this,c=(0,helpers.getCoordsFromRange)(r),j=[];for(let T=c[1];T<=c[3];T++){j.push([]);for(let G=c[0];G<=c[2];G++)p?j[j.length-1].push(n.records[T][G].element.innerHTML):j[j.length-1].push(n.options.data[T][G])}return j},search=function(r){let p=this;if(p.options.filters&&filter.dr.call(p),p.resetSelection(),p.pageNumber=0,p.results=[],r){p.searchInput.value!==r&&(p.searchInput.value=r);let n=function(T,G,H){for(let b=0;b<T.length;b++)if((""+T[b]).toLowerCase().search(G)>=0||(""+p.records[H][b].element.innerHTML).toLowerCase().search(G)>=0)return!0;return!1},c=function(T){p.results.indexOf(T)==-1&&p.results.push(T)},j=r.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,"\\$&");j=new RegExp(j,"i"),p.options.data.forEach((function(T,G){if(n(T,j,G)){let H=merges.D0.call(p,G);if(H.length)for(let b=0;b<H.length;b++){let l=(0,internalHelpers.vu)(H[b],!0);for(let v=0;v<p.options.mergeCells[H[b]][1];v++)c(l[1]+v)}else c(G)}}))}else p.results=null;internal.hG.call(p)},resetSearch=function(){let r=this;r.searchInput.value="",r.search(""),r.results=null},getHeader=function(r){return this.headers[r].textContent},getHeaders=function(r){let p=this,n=[];for(let c=0;c<p.headers.length;c++)n.push(p.getHeader(c));return r?n:n.join(p.options.csvDelimiter)},setHeader=function(r,p){let n=this;if(n.headers[r]){let c=n.headers[r].textContent,j=n.options.columns&&n.options.columns[r]&&n.options.columns[r].title||"";p||(p=(0,helpers.getColumnName)(r)),n.headers[r].textContent=p,n.headers[r].setAttribute("title",p),n.options.columns||(n.options.columns=[]),n.options.columns[r]||(n.options.columns[r]={}),n.options.columns[r].title=p,utils_history.Dh.call(n,{action:"setHeader",column:r,oldValue:c,newValue:p}),dispatch.A.call(n,"onchangeheader",n,parseInt(r),p,j)}},getStyle=function(r,p){let n=this;if(r)return r=(0,internalHelpers.vu)(r,!0),p?n.records[r[1]][r[0]].element.style[p]:n.records[r[1]][r[0]].element.getAttribute("style");{let c={},j=n.options.data[0].length,T=n.options.data.length;for(let G=0;G<T;G++)for(let H=0;H<j;H++){let b=p?n.records[G][H].element.style[p]:n.records[G][H].element.getAttribute("style");b&&(c[(0,internalHelpers.t3)([H,G])]=b)}return c}},setStyle=function(r,p,n,c,j){let T=this,G={},H={},b=function(v,S,C){let h=(0,internalHelpers.vu)(v,!0);if(T.records[h[1]]&&T.records[h[1]][h[0]]&&(T.records[h[1]][h[0]].element.classList.contains("readonly")==0||c)){let a=T.records[h[1]][h[0]].element.style[S];a!=C||c?T.records[h[1]][h[0]].element.style[S]=C:(C="",T.records[h[1]][h[0]].element.style[S]=""),H[v]||(H[v]=[]),G[v]||(G[v]=[]),H[v].push([S+":"+a]),G[v].push([S+":"+C])}};if(p&&n)typeof r=="string"&&b(r,p,n);else{let v=Object.keys(r);for(let S=0;S<v.length;S++){let C=r[v[S]];typeof C=="string"&&(C=C.split(";"));for(let h=0;h<C.length;h++)typeof C[h]=="string"&&(C[h]=C[h].split(":")),C[h][0].trim()&&b(v[S],C[h][0].trim(),C[h][1])}}let l=Object.keys(H);for(let v=0;v<l.length;v++)H[l[v]]=H[l[v]].join(";");l=Object.keys(G);for(let v=0;v<l.length;v++)G[l[v]]=G[l[v]].join(";");j||utils_history.Dh.call(T,{action:"setStyle",oldValue:H,newValue:G}),dispatch.A.call(T,"onchangestyle",T,G)},resetStyle=function(r,p){let n=this,c=Object.keys(r);for(let j=0;j<c.length;j++){let T=(0,internalHelpers.vu)(c[j],!0);n.records[T[1]]&&n.records[T[1]][T[0]]&&n.records[T[1]][T[0]].element.setAttribute("style","")}n.setStyle(r,null,null,null,p)},download=function(r,p){let n=this;if(n.parent.config.allowExport==0)console.error("Export not allowed");else{let c="";c+=copy.call(n,!1,n.options.csvDelimiter,!0,r,!0,void 0,p);let j=new Blob(["\uFEFF"+c],{type:"text/csv;charset=utf-8;"});if(window.navigator&&window.navigator.msSaveOrOpenBlob)window.navigator.msSaveOrOpenBlob(j,(n.options.csvFileName||n.options.worksheetName)+".csv");else{let T=document.createElement("a");T.setAttribute("target","_top");let G=URL.createObjectURL(j);T.href=G,T.setAttribute("download",(n.options.csvFileName||n.options.worksheetName)+".csv"),document.body.appendChild(T),T.click(),T.parentNode.removeChild(T)}}},getComments=function(r){let p=this;if(r)return typeof r!="string"?getComments.call(p):(r=(0,internalHelpers.vu)(r,!0),p.records[r[1]][r[0]].element.getAttribute("title")||"");{let n={};for(let c=0;c<p.options.data.length;c++)for(let j=0;j<p.options.columns.length;j++){let T=p.records[c][j].element.getAttribute("title");T&&(n[(0,internalHelpers.t3)([j,c])]=T)}return n}},setComments=function(r,p){let n=this,c;c=typeof r=="string"?{[r]:p}:r;let j={};Object.entries(c).forEach((function([T,G]){let H=(0,helpers.getCoordsFromCellName)(T);j[T]=n.records[H[1]][H[0]].element.getAttribute("title"),n.records[H[1]][H[0]].element.setAttribute("title",G||""),G?(n.records[H[1]][H[0]].element.classList.add("jss_comments"),n.options.comments||(n.options.comments={}),n.options.comments[T]=G):(n.records[H[1]][H[0]].element.classList.remove("jss_comments"),n.options.comments&&n.options.comments[T]&&delete n.options.comments[T])})),utils_history.Dh.call(n,{action:"setComments",newValue:c,oldValue:j}),dispatch.A.call(n,"oncomments",n,c,j)};var orderBy=__webpack_require__(94);let getWorksheetConfig=function(){return this.options},getSpreadsheetConfig=function(){return this.config},setConfig=function(r,p){let n=this,c=Object.keys(r),j;n.parent?j=n.parent:(p=!0,j=n),c.forEach((function(T){p?(j.config[T]=r[T],T==="toolbar"&&(r[T]===!0?j.showToolbar():r[T]===!1&&j.hideToolbar())):n.options[T]=r[T]}))};var meta=__webpack_require__(654);let setReadOnly=function(r,p){let n=this,c;if(typeof r=="string"){let j=(0,helpers.getCoordsFromCellName)(r);c=n.records[j[1]][j[0]]}else{let j=parseInt(r.getAttribute("data-x")),T=parseInt(r.getAttribute("data-y"));c=n.records[T][j]}p?c.element.classList.add("readonly"):c.element.classList.remove("readonly")},isReadOnly=function(r,p){return typeof r=="string"&&p===void 0&&([r,p]=(0,helpers.getCoordsFromCellName)(r)),this.records[p][r].element.classList.contains("readonly")},setWorksheetFunctions=function(r){for(let p=0;p<worksheetPublicMethodsLength;p++){let[n,c]=worksheetPublicMethods[p];r[n]=c.bind(r)}},createTable=function(){let r=this;setWorksheetFunctions(r),r.table=document.createElement("table"),r.thead=document.createElement("thead"),r.tbody=document.createElement("tbody"),r.headers=[],r.cols=[],r.content=document.createElement("div"),r.content.classList.add("jss_content"),r.content.onscroll=function(S){scrollControls.call(r,S)},r.content.onwheel=function(S){wheelControls.call(r,S)};let p=document.createElement("div"),n=document.createElement("label");n.innerHTML=jSuites.translate("Search")+": ",p.appendChild(n),r.searchInput=document.createElement("input"),r.searchInput.classList.add("jss_search"),n.appendChild(r.searchInput),r.searchInput.onfocus=function(){r.resetSelection()};let c=document.createElement("div");if(r.options.pagination>0&&r.options.paginationOptions&&r.options.paginationOptions.length>0){r.paginationDropdown=document.createElement("select"),r.paginationDropdown.classList.add("jss_pagination_dropdown"),r.paginationDropdown.onchange=function(){r.options.pagination=parseInt(this.value),r.page(0)};for(let S=0;S<r.options.paginationOptions.length;S++){let C=document.createElement("option");C.value=r.options.paginationOptions[S],C.innerHTML=r.options.paginationOptions[S],r.paginationDropdown.appendChild(C)}r.paginationDropdown.value=r.options.pagination,c.appendChild(document.createTextNode(jSuites.translate("Show "))),c.appendChild(r.paginationDropdown),c.appendChild(document.createTextNode(jSuites.translate("entries")))}let j=document.createElement("div");j.classList.add("jss_filter"),j.appendChild(c),j.appendChild(p),r.colgroupContainer=document.createElement("colgroup");let T=document.createElement("col");if(T.setAttribute("width","50"),r.colgroupContainer.appendChild(T),r.options.nestedHeaders&&r.options.nestedHeaders.length>0&&r.options.nestedHeaders[0]&&r.options.nestedHeaders[0][0])for(let S=0;S<r.options.nestedHeaders.length;S++)r.thead.appendChild(internal.ju.call(r,r.options.nestedHeaders[S]));r.headerContainer=document.createElement("tr"),T=document.createElement("td"),T.classList.add("jss_selectall"),r.headerContainer.appendChild(T);let G=getNumberOfColumns.call(r);for(let S=0;S<G;S++)createCellHeader.call(r,S),r.headerContainer.appendChild(r.headers[S]),r.colgroupContainer.appendChild(r.cols[S].colElement);if(r.thead.appendChild(r.headerContainer),r.options.filters==1){r.filter=document.createElement("tr");let S=document.createElement("td");r.filter.appendChild(S);for(let C=0;C<r.options.columns.length;C++){let h=document.createElement("td");h.innerHTML="&nbsp;",h.setAttribute("data-x",C),h.className="jss_column_filter",r.options.columns[C].type=="hidden"&&(h.style.display="none"),r.filter.appendChild(h)}r.thead.appendChild(r.filter)}r.table=document.createElement("table"),r.table.classList.add("jss_worksheet"),r.table.setAttribute("cellpadding","0"),r.table.setAttribute("cellspacing","0"),r.table.setAttribute("unselectable","yes"),r.table.appendChild(r.colgroupContainer),r.table.appendChild(r.thead),r.table.appendChild(r.tbody),r.options.textOverflow||r.table.classList.add("jss_overflow"),r.corner=document.createElement("div"),r.corner.className="jss_corner",r.corner.setAttribute("unselectable","on"),r.corner.setAttribute("onselectstart","return false"),r.options.selectionCopy==0&&(r.corner.style.display="none"),r.textarea=document.createElement("textarea"),r.textarea.className="jss_textarea",r.textarea.id="jss_textarea",r.textarea.tabIndex="-1",r.textarea.ariaHidden="true";let H=document.createElement("a");H.setAttribute("href","https://bossanova.uk/jspreadsheet/"),r.ads=document.createElement("div"),r.ads.className="jss_about";let b=document.createElement("span");b.innerHTML="Jspreadsheet CE",H.appendChild(b),r.ads.appendChild(H),document.createElement("div").classList.add("jss_table"),r.pagination=document.createElement("div"),r.pagination.classList.add("jss_pagination");let l=document.createElement("div"),v=document.createElement("div");if(r.pagination.appendChild(l),r.pagination.appendChild(v),r.options.pagination||(r.pagination.style.display="none"),r.options.search==1&&r.element.appendChild(j),r.content.appendChild(r.table),r.content.appendChild(r.corner),r.content.appendChild(r.textarea),r.element.appendChild(r.content),r.element.appendChild(r.pagination),r.element.appendChild(r.ads),r.element.classList.add("jss_container"),r.element.jssWorksheet=r,r.element.jspreadsheet=r,r.options.tableOverflow==1&&(r.options.tableHeight&&(r.content.style["overflow-y"]="auto",r.content.style["box-shadow"]="rgb(221 221 221) 2px 2px 5px 0.1px",r.content.style.maxHeight=typeof r.options.tableHeight=="string"?r.options.tableHeight:r.options.tableHeight+"px"),r.options.tableWidth&&(r.content.style["overflow-x"]="auto",r.content.style.width=typeof r.options.tableWidth=="string"?r.options.tableWidth:r.options.tableWidth+"px")),r.options.tableOverflow!=1&&r.parent.config.toolbar&&r.element.classList.add("with-toolbar"),r.options.columnDrag!=0&&r.thead.classList.add("draggable"),r.options.columnResize!=0&&r.thead.classList.add("resizable"),r.options.rowDrag!=0&&r.tbody.classList.add("draggable"),r.options.rowResize!=0&&r.tbody.classList.add("resizable"),r.setData.call(r),r.options.style&&(r.setStyle(r.options.style,null,null,1,1),delete r.options.style),Object.defineProperty(r.options,"style",{enumerable:!0,configurable:!0,get(){return r.getStyle()}}),r.options.comments&&r.setComments(r.options.comments),r.options.classes){let S=Object.keys(r.options.classes);for(let C=0;C<S.length;C++){let h=(0,internalHelpers.vu)(S[C],!0);r.records[h[1]][h[0]].element.classList.add(r.options.classes[S[C]])}}},prepareTable=function(){let r=this;r.options.lazyLoading==1&&r.options.tableOverflow!=1&&r.parent.config.fullscreen!=1&&(console.error("Jspreadsheet: The lazyloading only works when tableOverflow = yes or fullscreen = yes"),r.options.lazyLoading=!1),r.options.columns||(r.options.columns=[]);let p,n=r.options.columns.length;if(r.options.data&&r.options.data[0]!==void 0)if(Array.isArray(r.options.data[0])){let j=r.options.data[0].length;j>n&&(n=j)}else p=Object.keys(r.options.data[0]),p.length>n&&(n=p.length);r.options.minDimensions||(r.options.minDimensions=[0,0]),r.options.minDimensions[0]>n&&(n=r.options.minDimensions[0]);let c=[];for(let j=0;j<n;j++)r.options.columns[j]||(r.options.columns[j]={}),!r.options.columns[j].name&&p&&p[j]&&(r.options.columns[j].name=p[j]),r.options.columns[j].type=="dropdown"&&r.options.columns[j].url&&c.push({url:r.options.columns[j].url,index:j,method:"GET",dataType:"json",success:function(T){r.options.columns[this.index].source||(r.options.columns[this.index].source=[]);for(let G=0;G<T.length;G++)r.options.columns[this.index].source.push(T[G])}});c.length?jSuites.ajax(c,(function(){createTable.call(r)})):createTable.call(r)},getNextDefaultWorksheetName=function(r){let p=/^Sheet(\d+)$/,n=0;return r.worksheets.forEach((function(c){let j=p.exec(c.options.worksheetName);j&&(n=Math.max(n,parseInt(j[1])))})),"Sheet"+(n+1)},buildWorksheet=async function(){let r=this,p=(r.element,r.parent);typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,c]){typeof c.beforeinit=="function"&&c.beforeinit(r)})),libraryBase.jspreadsheet.current=r;let n=[];if(r.options.csv){let c=new Promise((j=>{jSuites.ajax({url:r.options.csv,method:"GET",dataType:"text",success:function(T){let G=(0,helpers.parseCSV)(T,r.options.csvDelimiter);if(r.options.csvHeaders==1&&G.length>0){let H=G.shift();if(H.length>0){r.options.columns||(r.options.columns=[]);for(let b=0;b<H.length;b++)r.options.columns[b]||(r.options.columns[b]={}),r.options.columns[b].title===void 0&&(r.options.columns[b].title=H[b])}}r.options.data=G,prepareTable.call(r),j()}})}));n.push(c)}else if(r.options.url){let c=new Promise((j=>{jSuites.ajax({url:r.options.url,method:"GET",dataType:"json",success:function(T){r.options.data=T.data?T.data:T,prepareTable.call(r),j()}})}));n.push(c)}else prepareTable.call(r);await Promise.all(n),typeof p.plugins=="object"&&Object.entries(p.plugins).forEach((function([,c]){typeof c.init=="function"&&c.init(r)}))},createWorksheetObj=function(r){let p=this.parent;r.worksheetName||(r.worksheetName=getNextDefaultWorksheetName(this.parent));let n={parent:p,options:r,filters:[],formula:[],history:[],selection:[],historyIndex:-1};return p.config.worksheets.push(n.options),p.worksheets.push(n),n},createWorksheet=function(r){let p=this.parent;p.creationThroughJss=!0,createWorksheetObj.call(this,r),p.element.tabs.create(r.worksheetName)},openWorksheet=function(r){this.parent.element.tabs.open(r)},deleteWorksheet=function(r){let p=this;p.parent.element.tabs.remove(r);let n=p.parent.worksheets.splice(r,1)[0];dispatch.A.call(p.parent,"ondeleteworksheet",n,r)},worksheetPublicMethods=[["selectAll",selection.Ub],["updateSelectionFromCoords",function(r,p,n,c){return selection.AH.call(this,r,p,n,c)}],["resetSelection",function(){return selection.gE.call(this)}],["getSelection",selection.Lo],["getSelected",selection.ef],["getSelectedColumns",selection.Jg],["getSelectedRows",selection.R5],["getData",getData],["setData",setData],["getValue",getValue],["getValueFromCoords",getValueFromCoords],["setValue",setValue],["setValueFromCoords",setValueFromCoords],["getWidth",getWidth],["setWidth",function(r,p){return setWidth.call(this,r,p)}],["insertRow",insertRow],["moveRow",function(r,p){return moveRow.call(this,r,p)}],["deleteRow",deleteRow],["hideRow",hideRow],["showRow",showRow],["getRowData",getRowData],["setRowData",setRowData],["getHeight",getHeight],["setHeight",function(r,p){return setHeight.call(this,r,p)}],["getMerge",merges.fd],["setMerge",function(r,p,n){return merges.FU.call(this,r,p,n)}],["destroyMerge",function(){return merges.VP.call(this)}],["removeMerge",function(r,p){return merges.Zp.call(this,r,p)}],["search",search],["resetSearch",resetSearch],["getHeader",getHeader],["getHeaders",getHeaders],["setHeader",setHeader],["getStyle",getStyle],["setStyle",function(r,p,n,c){return setStyle.call(this,r,p,n,c)}],["resetStyle",resetStyle],["insertColumn",insertColumn],["moveColumn",moveColumn],["deleteColumn",deleteColumn],["getColumnData",getColumnData],["setColumnData",setColumnData],["whichPage",pagination.ho],["page",pagination.MY],["download",download],["getComments",getComments],["setComments",setComments],["orderBy",orderBy.My],["undo",utils_history.tN],["redo",utils_history.ZS],["getCell",internal.tT],["getCellFromCoords",internal.Xr],["getLabel",internal.p9],["getConfig",getWorksheetConfig],["setConfig",setConfig],["getMeta",function(r){return meta.IQ.call(this,r)}],["setMeta",meta.iZ],["showColumn",showColumn],["hideColumn",hideColumn],["showIndex",internal.C6],["hideIndex",internal.TI],["getWorksheetActive",internal.$O],["openEditor",openEditor],["closeEditor",closeEditor],["createWorksheet",createWorksheet],["openWorksheet",openWorksheet],["deleteWorksheet",deleteWorksheet],["copy",function(r){r?cutControls():copy.call(this,!0)}],["paste",paste],["executeFormula",internal.Em],["getDataFromRange",getDataFromRange],["quantiyOfPages",pagination.$f],["getRange",selection.eO],["isSelected",selection.sp],["setReadOnly",setReadOnly],["isReadOnly",isReadOnly],["getHighlighted",selection.kV],["dispatch",dispatch.A],["down",down],["first",first],["last",last],["left",left],["right",right],["up",up],["openFilter",filter.N$],["resetFilters",filter.dr]],worksheetPublicMethodsLength=worksheetPublicMethods.length,factory=function(){},createWorksheets=async function(r,p,n){let c=p.worksheets;if(!c)throw new Error("JSS: worksheets are not defined");{let j={animation:!0,onbeforecreate:function(b,l){return l||getNextDefaultWorksheetName(r)},oncreate:function(b,l){if(r.creationThroughJss)r.creationThroughJss=!1;else{let S=b.tabs.headers.children[b.tabs.headers.children.length-2].innerHTML;createWorksheetObj.call(r.worksheets[0],{minDimensions:[10,15],worksheetName:S})}let v=r.worksheets[r.worksheets.length-1];v.element=l,buildWorksheet.call(v).then((function(){(0,toolbar.nK)(v),dispatch.A.call(v,"oncreateworksheet",v,p,r.worksheets.length-1)}))},onchange:function(b,l,v){r.worksheets.length!=0&&r.worksheets[v]&&(0,toolbar.nK)(r.worksheets[v])}};p.tabs==1?j.allowCreate=!0:j.hideHeaders=!0,j.data=[];let T=1;for(let b=0;b<c.length;b++)c[b].worksheetName||(c[b].worksheetName="Sheet"+T++),j.data.push({title:c[b].worksheetName,content:""});n.classList.add("jss_spreadsheet"),n.tabIndex=0;let G=jSuites.tabs(n,j),H=p.style;delete p.style;for(let b=0;b<c.length;b++)c[b].style&&Object.entries(c[b].style).forEach((function([l,v]){typeof v=="number"&&(c[b].style[l]=H[v])})),r.worksheets.push({parent:r,element:G.content.children[b],options:c[b],filters:[],formula:[],history:[],selection:[],historyIndex:-1}),await buildWorksheet.call(r.worksheets[b])}};factory.spreadsheet=async function(r,p,n){if(r.tagName=="TABLE"){p||(p={}),p.worksheets||(p.worksheets=[]);let j=(0,helpers.createFromTable)(r,p.worksheets[0]);p.worksheets[0]=j;let T=document.createElement("div");r.parentNode.insertBefore(T,r),r.remove(),r=T}let c={worksheets:n,config:p,element:r,el:r};return c.contextMenu=document.createElement("div"),c.contextMenu.className="jss_contextmenu",c.getWorksheetActive=internal.$O.bind(c),c.fullscreen=internal.Y5.bind(c),c.showToolbar=toolbar.ll.bind(c),c.hideToolbar=toolbar.Ar.bind(c),c.getConfig=getSpreadsheetConfig.bind(c),c.setConfig=setConfig.bind(c),c.setPlugins=function(j){c.plugins||(c.plugins={}),typeof j=="object"&&Object.entries(j).forEach((function([T,G]){c.plugins[T]=G.call(libraryBase.jspreadsheet,c,{},c.config)}))},c.setPlugins(p.plugins),await createWorksheets(c,p,r),c.element.appendChild(c.contextMenu),jSuites.contextmenu(c.contextMenu,{onclick:function(){c.contextMenu.contextmenu.close(!1)}}),c.config.fullscreen==1&&c.element.classList.add("fullscreen"),toolbar.ll.call(c),p.root?setEvents(p.root):setEvents(document),r.spreadsheet=c,c},factory.worksheet=function(r,p,n){let c={parent:r,options:{}};return n===void 0?r.worksheets.push(c):r.worksheets.splice(n,0,c),Object.assign(c.options,p),c};var utils_factory=factory;libraryBase.jspreadsheet=function(r,p){try{let n=[];return utils_factory.spreadsheet(r,p,n).then((c=>{libraryBase.jspreadsheet.spreadsheet.push(c),dispatch.A.call(c,"onload",c)})),n}catch(n){console.error(n)}},libraryBase.jspreadsheet.getWorksheetInstanceByName=function(r,p){let n=libraryBase.jspreadsheet.spreadsheet.find((c=>c.config.namespace===p));if(n)return{};if(r==null){let c=n.worksheets.map((j=>[j.options.worksheetName,j]));return Object.fromEntries(c)}return n.worksheets.find((c=>c.options.worksheetName===r))},libraryBase.jspreadsheet.setDictionary=function(r){jSuites.setDictionary(r)},libraryBase.jspreadsheet.destroy=function(r,p){if(r.spreadsheet){let n=libraryBase.jspreadsheet.spreadsheet.indexOf(r.spreadsheet);libraryBase.jspreadsheet.spreadsheet.splice(n,1);let c=r.spreadsheet.config.root||document;r.spreadsheet=null,r.innerHTML="",p&&destroyEvents(c)}},libraryBase.jspreadsheet.destroyAll=function(){for(let r=0;r<libraryBase.jspreadsheet.spreadsheet.length;r++){let p=libraryBase.jspreadsheet.spreadsheet[r];libraryBase.jspreadsheet.destroy(p.element)}},libraryBase.jspreadsheet.current=null,libraryBase.jspreadsheet.spreadsheet=[],libraryBase.jspreadsheet.helpers={},libraryBase.jspreadsheet.version=function(){return version},Object.entries(helpers).forEach((([r,p])=>{libraryBase.jspreadsheet.helpers[r]=p}));var src=libraryBase.jspreadsheet;jspreadsheet=__webpack_exports__.default})(),jspreadsheet}))}),Pr,ko=Pt(()=>{Pr=`:root {\r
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
}`}),Ur,Mo=Pt(()=>{Ur=`.jss_worksheet > thead > tr > td\r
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
}`}),Vr,To=Pt(()=>{Vr=`:root {\r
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

`}),Zr={};yo(Zr,{diffBooks:()=>mr,mount:()=>Do});function _o(){xr++===0&&(At=document.createElement("style"),At.dataset.plugin="uds.sheets",At.textContent=Vr+`
`+Pr+`
`+Ur+`
`+Yr,document.head.appendChild(At))}function So(){--xr===0&&At&&(At.remove(),At=null)}function No(){br||(br=!0,$t.default.setDictionary(vr))}function Oo(r){let p=30,n=10;for(let j of Object.keys(r.cells??{})){let T=_t(j);T&&(n=Math.max(n,T[0]+2),p=Math.max(p,T[1]+5))}let c=Array.from({length:p},()=>Array(n).fill(""));for(let[j,T]of Object.entries(r.cells??{})){let G=_t(j);G&&(c[G[1]][G[0]]=T)}return{data:c,cols:n}}function Or(r){let{data:p,cols:n}=Oo(r);return{worksheetName:r.name,data:p,minDimensions:[n,p.length],columns:Array.from({length:n},(c,j)=>({width:Number(r.widths?.[j])||110,align:"left"})),style:{...r.styles??{}},allowComments:!1}}function Bo(r){let p=[];for(let n of r.spreadsheet?.worksheets??[]){let c={};(n.getData(!1,!1)??[]).forEach((H,b)=>H.forEach((l,v)=>{l!==""&&l!=null&&(c[er(v,b)]=String(l))}));let j={};for(let[H,b]of Object.entries(n.getStyle()??{}))b&&b.trim()&&(j[H]=b);let T={},G=n.getWidth();(Array.isArray(G)?G:[]).forEach((H,b)=>{Number(H)&&Number(H)!==110&&(T[b]=Number(H))}),p.push({name:n.options.worksheetName,cells:c,styles:j,widths:T})}return{sheets:p}}function mr(r,p){let n=[],c=new Set([...(r?.sheets??[]).map(j=>j.name),...(p?.sheets??[]).map(j=>j.name)]);for(let j of c){let T=r?.sheets?.find(H=>H.name===j),G=p?.sheets?.find(H=>H.name===j);if(!G){n.push({kind:"dropsheet",sheet:j});continue}for(let H of["cells","styles","widths"]){let b=H==="cells"?"cell":H==="styles"?"style":"width",l=T?.[H]??{},v=G[H]??{};for(let S of new Set([...Object.keys(l),...Object.keys(v)]))l[S]!==v[S]&&n.push({kind:b,sheet:j,key:S,value:v[S]??""})}T||n.push({kind:"cell",sheet:j,key:"__new",value:""})}return n}function Do(r,{book:p,onChange:n}){No(),_o();let c=document.createElement("div");c.className="uds-sheet";let j=document.createElement("div");c.appendChild(j),r.appendChild(c);let T=!1,G=p,H=0,b=null,l=()=>{T||(clearTimeout(H),H=setTimeout(()=>{let a=Bo(j),g=mr(G,a).filter(d=>d.key!=="__new");!g.length&&a.sheets.length===G.sheets.length||(G=a,n?.(a,g))},150))},v=new Set(["onafterchanges","onchangestyle","onresizecolumn","oninsertrow","ondeleterow","oninsertcolumn","ondeletecolumn","oncreateworksheet","ondeleteworksheet","onrenameworksheet","onmoverow","onmovecolumn","onsort","onundo","onredo","onpaste"]);function S(a){j.innerHTML="",(0,$t.default)(j,{tabs:!0,toolbar:!1,worksheets:(a.sheets?.length?a.sheets:[{name:"Tabelle1",cells:{}}]).map(Or),contextMenu:(g,d,s,m,A,L)=>{let O=I=>vr[I]??I;if(L==="tabs")return[];let M=[];return(s!=null||L==="cell"||L==="row")&&(M.push({title:O("Insert a new row before"),onclick:()=>g.insertRow(1,Number(s??0),!0)}),M.push({title:O("Insert a new row after"),onclick:()=>g.insertRow(1,Number(s??0))})),d!=null&&(M.push({title:O("Insert a new column before"),onclick:()=>g.insertColumn(1,Number(d),!0)}),M.push({title:O("Insert a new column after"),onclick:()=>g.insertColumn(1,Number(d))})),M.length&&M.push({type:"line"}),s!=null&&M.push({title:O("Delete selected rows"),onclick:()=>{let I=g.getSelectedRows();g.deleteRow(Math.min(...I.length?I:[Number(s)]),Math.max(1,I.length))}}),d!=null&&M.push({title:O("Delete selected columns"),onclick:()=>{let I=g.getSelectedColumns();g.deleteColumn(Math.min(...I.length?I:[Number(d)]),Math.max(1,I.length))}}),d!=null&&L==="header"&&(M.push({type:"line"}),M.push({title:O("Order ascending"),onclick:()=>g.orderBy(Number(d),0)}),M.push({title:O("Order descending"),onclick:()=>g.orderBy(Number(d),1)})),M},onevent:(g,d,s,m,A,L)=>{g==="onselection"&&(b={ws:d,x1:Math.min(s,A),y1:Math.min(m,L),x2:Math.max(s,A),y2:Math.max(m,L)}),v.has(g)&&l()}})}S(p);let C=()=>{let a=j.spreadsheet?.worksheets??[],g=j.spreadsheet?.getWorksheetActive?.()??0;return a[g]??a[0]};function h(a,g,d){let s=b;if(!s||!j.spreadsheet?.worksheets?.includes(s.ws))return;let m=s.ws,A=m.getStyle([s.x1,s.y1],a),L=d&&A===g?"":g,O={};for(let M=s.y1;M<=s.y2;M++)for(let I=s.x1;I<=s.x2;I++){let D=er(I,M),W=String(m.getStyle(D)??"").split(";").map(Z=>Z.trim()).filter(Z=>Z&&!Z.startsWith(a+":"));L&&W.push(`${a}: ${L}`),O[D]=W.join("; ")}m.resetStyle(Object.fromEntries(Object.keys(O).map(M=>[M,""])),!0),m.setStyle(O,null,null,!0),m.updateSelectionFromCoords?.(s.x1,s.y1,s.x2,s.y2),l()}return{exec(a,g){let d=C();if(d)if(a==="bold")h("font-weight","bold",!0);else if(a==="italic")h("font-style","italic",!0);else if(a==="align")h("text-align",g);else if(a==="addRow")d.insertRow(1);else if(a==="addColumn")d.insertColumn(1);else if(a==="addSheet"){let s=new Set((j.spreadsheet.worksheets??[]).map(A=>A.options.worksheetName)),m=s.size+1;for(;s.has("Tabelle"+m);)m++;d.createWorksheet(Or({name:"Tabelle"+m,cells:{}})),l()}else if(a==="renameSheet"&&g){let s=j.spreadsheet.getWorksheetActive();if((j.spreadsheet.worksheets??[]).some((A,L)=>L!==s&&A.options.worksheetName===g))return!1;d.options.worksheetName=g;let m=j.querySelector(".jtabs-headers")?.children?.[s];m&&(m.textContent=g),l()}else a==="deleteSheet"&&(j.spreadsheet.worksheets??[]).length>1&&(d.deleteWorksheet(j.spreadsheet.getWorksheetActive()),l())},activeSheetName:()=>C()?.options?.worksheetName??"",sheetCount:()=>(j.spreadsheet?.worksheets??[]).length,update(a){let g=j.spreadsheet?.worksheets??[],d=g.length===a.sheets.length&&a.sheets.every((s,m)=>g[m]?.options.worksheetName===s.name);T=!0;try{if(d)for(let s of mr(G,a)){let m=g[a.sheets.findIndex(A=>A.name===s.sheet)];if(m)if(s.kind==="cell"){let A=_t(s.key);if(!A)continue;for(;m.options.data.length<=A[1];)m.insertRow(1);for(;(m.options.data[0]?.length??0)<=A[0];)m.insertColumn(1);m.setValueFromCoords(A[0],A[1],s.value??"",!0)}else s.kind==="style"?(m.resetStyle({[s.key]:""},!0),s.value&&m.setStyle({[s.key]:s.value},null,null,!0)):s.kind==="width"&&m.setWidth(Number(s.key),Number(s.value)||110)}else{let s=j.spreadsheet?.getWorksheetActive?.()??0;S(a),j.spreadsheet?.openWorksheet?.(Math.min(s,a.sheets.length-1))}}finally{T=!1}G=a},destroy(){clearTimeout(H);try{$t.default.destroy(j)}catch{}c.remove(),So()}}}var $t,vr,Yr,xr,At,br,zo=Pt(()=>{$t=vo(Io()),ko(),Mo(),To(),Fr(),vr={Copy:"Kopieren",Paste:"Einf\xFCgen","Insert a new column before":"Spalte links einf\xFCgen","Insert a new column after":"Spalte rechts einf\xFCgen","Insert a new row before":"Zeile oberhalb einf\xFCgen","Insert a new row after":"Zeile unterhalb einf\xFCgen","Delete selected columns":"Ausgew\xE4hlte Spalten l\xF6schen","Delete selected rows":"Ausgew\xE4hlte Zeilen l\xF6schen","Order ascending":"Aufsteigend sortieren","Order descending":"Absteigend sortieren","No records found":"Keine Eintr\xE4ge",Search:"Suchen"},Yr=`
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
`,xr=0,At=null,br=!1});Fr();function Ro(r){let p=r.react,n=p.createElement,c=r.reflect?.get?.("ui"),j=ae=>c?.Button?n(c.Button,ae):n("button",{type:ae.type??"button",disabled:ae.disabled||ae.loading,onClick:ae.onClick,title:ae.title,"aria-label":ae["aria-label"]},ae.children),T=ae=>c?.Input?n(c.Input,ae):n("input",{value:ae.value,placeholder:ae.placeholder,maxLength:ae.maxLength,onChange:je=>ae.onValueChange?.(je.target.value),"aria-label":ae["aria-label"]}),G=({label:ae,children:je})=>c?.Field?n(c.Field,{label:ae},je):n("label",{style:{display:"grid",gap:"4px"}},ae,je),H={textAlign:"left",width:"100%",padding:"var(--space-3) var(--space-4)",display:"grid",gap:"2px",background:"var(--surface-panel, transparent)",border:"1px solid var(--border-standard, rgba(127,127,127,.3))",borderRadius:"var(--radius-card, 10px)",color:"inherit",cursor:"pointer",font:"inherit"},b={color:"var(--text-secondary, inherit)"};async function l(){let ae=r.relay.snapshot()?.session,je=ae?.channels;if(!je?.list||!je.ensureList)throw new Error("Diese Buzz-Version liefert keine Kanalliste.");je.ensureList();let Ie=je.list();for(let _e=0;_e<50&&Ie.status!=="ready"&&Ie.status!=="error";_e++)await new Promise(Ge=>setTimeout(Ge,100)),Ie=je.list();let Pe=Ie.channels??[],U=new Map;for(let _e of Pe){if(_e.archived||_e.huddle||_e.pending||_e.metadataPending||_e.channelType==="system"||_e.viewerMembership&&!_e.viewerMembership.joined||_e.readOnly)continue;let Ge=U.get(_e.id);(!Ge||(_e.lastActivityAt??0)>(Ge.lastActivityAt??0))&&U.set(_e.id,_e)}let ke=[...U.values()],ze=[...new Set(ke.flatMap(_e=>_e.channelType==="dm"?_e.participants??[]:[]))];if(ze.length&&ae.profiles?.ensure)try{await ae.profiles.ensure(ze)}catch{}let Je=ae.profiles?.snapshot?.()??new Map,Te=_e=>Je.get(_e)?.name||_e.slice(0,8),xe=new Map(Pe.map(_e=>[_e.id,_e.name])),Ne=ke.map(_e=>{let Ge=_e.channelType==="dm";return{id:_e.id,dm:Ge,name:Ge?_e.participants?.length?_e.participants.map(Te).join(", "):"Notizen an mich":_e.name,type:_e.channelType??"stream",private:!!(_e.private||_e.visibility==="private"),members:_e.members?.length,last:_e.lastActivityAt??_e.updatedAt??_e.createdAt??0,parent:_e.parentChannelId?xe.get(_e.parentChannelId):void 0}}),Re=new Map,Ue=_e=>v(_e)+"\0"+_e.type;for(let _e of Ne)Re.set(Ue(_e),(Re.get(Ue(_e))??0)+1);for(let _e of Ne)_e.twin=Re.get(Ue(_e))>1;return Ne.sort((_e,Ge)=>_e.dm-Ge.dm||_e.name.localeCompare(Ge.name,"de"))}let v=ae=>ae?(ae.dm||ae.special?"":"#")+ae.name:"",S={stream:"Kanal",forum:"Forum",dm:"Direktnachricht",solo:"Solo-Chat"};function C(ae){if(!ae)return"";let je=Math.floor((Date.now()/1e3-ae)/86400);return je<1?"heute aktiv":je<2?"gestern aktiv":je<30?`vor ${je} Tagen aktiv`:"aktiv "+new Date(ae*1e3).toLocaleDateString("de-DE")}let h=ae=>ae.special?ae.hint??"":[S[ae.type]??ae.type,ae.private&&!ae.dm?"privat":"",ae.parent?"in #"+ae.parent:"",ae.members&&!ae.dm?`${ae.members} Mitglieder`:"",C(ae.last),ae.twin?"ID "+ae.id.slice(0,8):""].filter(Boolean).join(" \xB7 "),a={recent:"Zuletzt aktiv",name:"Name A\u2013Z"};function g({channels:ae,value:je,onChange:Ie,onChoose:Pe}){let[U,ke]=p.useState(""),[ze,Je]=p.useState("recent"),[Te,xe]=p.useState(0),Ne=U.toLowerCase().split(/\s+/).filter(Boolean),Re=ae.filter(He=>Ne.every(Xe=>(He.name+" "+h(He)).toLowerCase().includes(Xe))).sort(ze==="recent"?(He,Xe)=>Xe.last-He.last||He.name.localeCompare(Xe.name,"de"):(He,Xe)=>He.dm-Xe.dm||He.name.localeCompare(Xe.name,"de")).sort((He,Xe)=>!!Xe.special-!!He.special);p.useEffect(()=>{xe(0)},[U,ze]);let Ue=He=>{Ie(He.id),Pe?.(He)},_e=He=>{He.key==="ArrowDown"?(He.preventDefault(),xe(Xe=>Math.min(Xe+1,Re.length-1))):He.key==="ArrowUp"?(He.preventDefault(),xe(Xe=>Math.max(Xe-1,0))):He.key==="Enter"&&Re[Te]&&(He.preventDefault(),Ue(Re[Te]))},Ge=(He,Xe)=>n("button",{key:He.id,type:"button",role:"option","aria-selected":He.id===je,onClick:()=>Ue(He),onMouseEnter:()=>xe(Xe),className:"uds-option","data-active":Xe===Te||void 0},n("span",{className:"text-body-sm",style:{fontWeight:He.id===je?600:500}},v(He)+(He.id===je?"  \u2713":"")),n("span",{className:"text-caption text-subtle"},h(He)));return n("div",{style:{display:"grid",gap:"var(--space-3, 12px)"},onKeyDown:_e},n("div",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"}},n("div",{style:{flex:1}},n(M,{value:U,onValueChange:ke,placeholder:"Kanal suchen",label:"Kanal suchen"})),c?.Menu?n(c.Menu,{label:a[ze],align:"end",items:Object.entries(a).map(([He,Xe])=>({label:Xe,onSelect:()=>Je(He)}))}):n("select",{value:ze,onChange:He=>Je(He.target.value),"aria-label":"Sortierung"},...Object.entries(a).map(([He,Xe])=>n("option",{key:He,value:He},Xe)))),n("div",{role:"listbox","aria-label":"Kan\xE4le",className:"uds-options"},...Re.map(Ge),Re.length?null:n("p",{className:"text-body-sm text-subtle",style:{margin:"var(--space-2, 8px)"}},"Kein Kanal passt zur Suche.")),n("span",{className:"text-caption text-subtle"},`${Re.filter(He=>!He.special).length} von ${ae.filter(He=>!He.special).length} Kan\xE4len`))}function d({channels:ae,value:je,onChange:Ie,size:Pe="md"}){let[U,ke]=p.useState(!1),ze=ae.find(Te=>Te.id===je),Je=n(j,{variant:"subtle",size:Pe,disabled:!ae.length,onClick:()=>ke(!0),"aria-label":"Kanal w\xE4hlen",title:"Kanal w\xE4hlen"},ze?v(ze):"Kanal w\xE4hlen \u2026");return c?.Dialog?n(p.Fragment,null,Je,n(c.Dialog,{open:U,onOpenChange:ke,title:"Kanal w\xE4hlen",description:"Nur Kan\xE4le, in denen du Mitglied bist. Archivierte erscheinen nicht.",dismissOnOutsideClick:!0},U?n(g,{channels:ae,value:je,onChange:Ie,onChoose:()=>ke(!1)}):null)):n("select",{value:je??"",onChange:Te=>Ie(Te.target.value),"aria-label":"Kanal"},n("option",{value:""},"Kanal w\xE4hlen \u2026"),...ae.map(Te=>n("option",{key:Te.id,value:Te.id},v(Te)+(Te.twin?" ("+h(Te)+")":""))))}let s=`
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
`;if(typeof document<"u"&&!document.getElementById("uds-kit-css")){let ae=document.createElement("style");ae.id="uds-kit-css",ae.textContent=s,document.head.appendChild(ae)}let m={refresh:["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4","M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],back:["M15 6l-6 6l6 6"],plus:["M12 5l0 14","M5 12l14 0"],search:["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0","M21 21l-6 -6"],x:["M18 6l-12 12","M6 6l12 12"],maximize:["M4 8v-2a2 2 0 0 1 2 -2h2","M4 16v2a2 2 0 0 0 2 2h2","M16 4h2a2 2 0 0 1 2 2v2","M16 20h2a2 2 0 0 0 2 -2v-2"],minimize:["M15 19v-2a2 2 0 0 1 2 -2h2","M15 5v2a2 2 0 0 0 2 2h2","M5 15h2a2 2 0 0 1 2 2v2","M5 9h2a2 2 0 0 0 2 -2v-2"],columns:["M9 4v16","M15 4v16","M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"]},A=({name:ae,size:je=16})=>n("svg",{width:je,height:je,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true"},...(m[ae]??[]).map((Ie,Pe)=>n("path",{key:Pe,d:Ie}))),L=({src:ae,size:je=16})=>n("span",{className:"uds-icon","aria-hidden":"true",style:{width:je,height:je,"--uds-icon":`url("${ae}")`}});function O({icon:ae,label:je,onClick:Ie,disabled:Pe,busy:U,pressed:ke}){return n("button",{type:"button","data-buzz-ui":"",className:"buzz-button","data-variant":"ghost","data-size":"sm","data-icon-variant":"ghost","data-icon-size":"sm","data-icon-shape":"control","aria-label":je,title:je,onClick:Ie,disabled:Pe||U,"aria-busy":U||void 0,"aria-pressed":ke},n("span",{className:"buzz-button-label"},typeof ae=="string"?n(A,{name:ae}):ae))}function M({value:ae,onValueChange:je,placeholder:Ie="Suchen",label:Pe="Suchen",trailing:U}){let ke=p.useRef(null);return n("div",{className:"search-field uds-search","data-buzz-ui":"","data-variant":"capsule"},n(A,{name:"search"}),n("input",{ref:ke,type:"search",value:ae,placeholder:Ie,"aria-label":Pe,autoCorrect:"off",autoCapitalize:"none",spellCheck:!1,onChange:ze=>je(ze.target.value)}),ae||U?n("span",{className:"search-field-actions uds-search-actions"},ae?n(O,{icon:"x",label:Pe+" leeren",onClick:()=>{je(""),ke.current?.focus()}}):null,U??null):null)}let I=({children:ae,title:je,tone:Ie})=>n("span",{className:"buzz-badge","data-buzz-ui":"","data-tone":Ie,title:je},ae),D=({count:ae,label:je})=>n("span",{className:"buzz-count-badge","data-buzz-ui":"","aria-label":je},String(ae));function W({icon:ae,title:je,description:Ie,action:Pe,frame:U="none"}){return n("div",{"data-buzz-ui":"",className:"buzz-empty-state","data-frame":U==="none"?"none":void 0},n("div",{className:"buzz-empty-state-content"},ae?n("span",{className:"buzz-empty-state-icon","aria-hidden":"true"},typeof ae=="string"&&ae.startsWith("data:")?n(L,{src:ae,size:32}):ae):null,n("div",{className:"buzz-empty-state-copy"},n("h3",{className:"buzz-empty-state-title"},je),Ie?n("p",{className:"buzz-empty-state-description"},Ie):null),Pe?n("div",{className:"buzz-empty-state-action"},Pe):null))}let Z=p.forwardRef(function({label:ae,full:je,children:Ie},Pe){return n("section",{ref:Pe,"aria-label":ae,"data-buzz-surface":"","data-shape":"panel",className:"panel uds-page","data-full":je||void 0},Ie)}),le=p.forwardRef(function({label:ae,full:je,children:Ie},Pe){return n("div",{ref:Pe,"aria-label":ae,className:"uds-page","data-full":je||void 0},Ie)});function me({title:ae,icon:je,onBack:Ie,backLabel:Pe="Zur\xFCck",status:U,actions:ke}){return n("header",{"data-buzz-ui":"",className:"panel-header","data-variant":"default"},Ie?n(O,{icon:"back",label:Pe,onClick:Ie}):null,n("div",{className:"panel-header-title"},n("div",{className:"panel-header-label",style:Ie?{paddingInlineStart:0}:void 0},je?n("span",{className:"panel-header-label-icon","aria-hidden":"true"},typeof je=="string"&&je.startsWith("data:")?n(L,{src:je}):je):null,n("h2",{title:typeof ae=="string"?ae:void 0},ae))),U||ke?n("div",{className:"panel-header-actions"},U?n("span",{className:"uds-header-status text-caption",role:"status"},U):null,ke??null):null)}function q({wide:ae,children:je}){return n("div",{className:"uds-body","data-wide":ae||void 0},je)}function oe(ae,je){let[Ie,Pe]=p.useState(!1);p.useEffect(()=>{if(!Ie)return;let Je=xe=>{xe.key==="Escape"&&!document.fullscreenElement&&!je.current?.contains(xe.target)&&Pe(!1)},Te=()=>{document.fullscreenElement||Pe(!1)};return document.addEventListener("keydown",Je),document.addEventListener("fullscreenchange",Te),()=>{document.removeEventListener("keydown",Je),document.removeEventListener("fullscreenchange",Te)}},[Ie]);let U=()=>{if(Ie){Pe(!1),document.fullscreenElement&&document.exitFullscreen().catch(()=>{});return}Pe(!0),ae.current?.requestFullscreen?.().catch(()=>{})},ke=Ie?{position:"fixed",inset:0,zIndex:2147483e3,display:"flex",flexDirection:"column",background:"var(--surface-panel, Canvas)",color:"var(--text-standard, CanvasText)"}:{display:"flex",flexDirection:"column",height:"100%",minHeight:0},ze=n(O,{icon:Ie?"minimize":"maximize",label:Ie?"Vollbild beenden (Esc)":"Vollbild",onClick:U});return{full:Ie,style:ke,button:ze,toggle:U}}let be=ae=>{let je=new Date(ae*1e3);return je.toDateString()===new Date().toDateString()?je.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}):je.toLocaleDateString("de-DE",{day:"numeric",month:"short",year:je.getFullYear()===new Date().getFullYear()?void 0:"numeric"})};function se({title:ae,meta:je,icon:Ie,onOpen:Pe}){return n("li",null,n("button",{type:"button",className:"uds-tile","aria-label":ae,"aria-description":je,onClick:Pe},n("svg",{className:"uds-thumb",viewBox:"0 0 240 150","aria-hidden":"true"},n("path",{className:"uds-paper",d:"M22 149V48a18 18 0 0 1 18-18h160a18 18 0 0 1 18 18v101Z"}),n("foreignObject",{x:40,y:50,width:160,height:99,overflow:"hidden"},n("div",{className:"uds-thumb-text"},Ie?n(L,{src:Ie,size:20}):null,n("div",{className:"line-clamp-2 text-caption",dir:"auto"},ae)))),n("span",{className:"uds-tile-title line-clamp-2 text-card-title",dir:"auto",title:ae},ae),n("span",{className:"uds-meta text-caption text-subtle"},je)))}function ie(ae){return function(){let[je,Ie]=p.useState([]),[Pe,U]=p.useState([]),[ke,ze]=p.useState(null),[Je,Te]=p.useState(""),[xe,Ne]=p.useState(!0),[Re,Ue]=p.useState(""),[_e,Ge]=p.useState(!1),He=p.useCallback(async()=>{Te(""),Ne(!0);try{let lt=await l();Ie(lt),U(await ae.list(lt.map(wt=>wt.id)))}catch(lt){Te(String(lt?.message??lt))}finally{Ne(!1)}},[]);if(p.useEffect(()=>{He()},[He]),ke)return n(ae.Open,{...ke,icon:ae.icon,onBack:()=>{ze(null),He()}});let Xe=lt=>je.find(wt=>wt.id===lt),dt=Re.toLowerCase().split(/\s+/).filter(Boolean),ft=Pe.filter(lt=>dt.every(wt=>(lt.title+" "+v(Xe(lt.channel))).toLowerCase().includes(wt))).sort((lt,wt)=>wt.updatedAt-lt.updatedAt);return n(Z,{label:ae.title},n(me,{title:ae.title,icon:ae.icon,actions:n(O,{icon:"refresh",label:"Aktualisieren",onClick:He,busy:xe})}),n(q,null,n(M,{value:Re,onValueChange:Ue,label:ae.title+" durchsuchen",placeholder:"Suchen"}),Je?n("div",{style:{display:"flex",gap:"var(--space-2)",alignItems:"center",flexWrap:"wrap"}},n("p",{role:"alert",className:"uds-error"},Je),n(j,{size:"sm",variant:"subtle",onClick:He},"Erneut versuchen")):null,n("ul",{className:"uds-grid","aria-label":ae.title,"aria-busy":xe||void 0},Re?null:n("li",null,n("button",{type:"button",className:"uds-tile uds-new","aria-label":ae.placeholder,title:ae.placeholder,onClick:()=>Ge(!0)},n(A,{name:"plus",size:20}))),...ft.map(lt=>n(se,{key:lt.channel+"/"+lt.id,title:lt.title,icon:ae.icon,meta:[v(Xe(lt.channel))||"#"+lt.channel.slice(0,8),be(lt.updatedAt)].join(" \xB7 "),onOpen:()=>ze({channel:lt.channel,id:lt.id})}))),!xe&&Re&&!ft.length?n("p",{role:"status",className:"text-body-sm text-subtle"},`Keine passenden ${ae.plural??ae.title}.`):null,!xe&&!Re&&!Pe.length&&!Je?n(W,{icon:ae.icon,title:`Noch keine ${ae.plural??ae.title}`,description:ae.intro,action:n(j,{variant:"prominent",size:"sm",onClick:()=>Ge(!0)},ae.placeholder)}):null),n(Ae,{open:_e,opts:ae,chans:je,onClose:()=>Ge(!1),onCreated:lt=>{Ge(!1),ze({channel:lt.channel,id:lt.id})}}))}}function Ae({open:ae,opts:je,chans:Ie,onClose:Pe,onCreated:U}){let[ke,ze]=p.useState(""),[Je,Te]=p.useState(""),[xe,Ne]=p.useState(!1),[Re,Ue]=p.useState(""),_e=p.useId();p.useEffect(()=>{ae&&(ze(""),Ue(""))},[ae]);async function Ge(dt){if(dt?.preventDefault?.(),!Je)return Ue("Bitte einen Kanal w\xE4hlen.");Ne(!0),Ue("");try{U(await je.create(Je,ke.trim()||je.placeholder))}catch(ft){Ue(String(ft?.message??ft))}finally{Ne(!1)}}let He=n("form",{id:_e,onSubmit:Ge,style:{display:"grid",gap:"var(--space-4, 16px)"}},n(G,{label:"Titel"},n(T,{value:ke,placeholder:je.placeholder,onValueChange:ze,maxLength:120})),n("div",{style:{display:"grid",gap:"var(--space-2, 8px)"}},n("span",{className:"text-label"},"Kanal"),n(g,{channels:Ie,value:Je,onChange:dt=>{Te(dt),Ue("")}})),Re?n("p",{role:"alert",className:"uds-error text-body-sm"},Re):null),Xe=n(p.Fragment,null,n(j,{variant:"subtle",onClick:Pe,disabled:xe},"Abbrechen"),n(j,{variant:"prominent",type:"submit",form:_e,loading:xe,disabled:!Je},"Anlegen"));return c?.Dialog?n(c.Dialog,{open:ae,onOpenChange:dt=>{dt||Pe()},title:je.placeholder,description:je.intro,actions:Xe,dismissOnOutsideClick:!1,preventClose:xe},ae?He:null):ae?n("div",{role:"dialog","aria-label":je.placeholder,style:{...H,cursor:"default",margin:"var(--space-4)"}},He,n("div",{style:{display:"flex",gap:8}},Xe)):null}return{h:n,ui:c,Btn:j,TextInput:T,FieldBox:G,card:H,muted:b,channels:l,label:v,hint:h,when:be,ChannelList:g,ChannelPicker:d,useFullscreen:oe,ArtifactPage:ie,Panel:Z,Plain:le,Header:me,Body:q,IconBtn:O,Icon:L,Svg:A,Search:M,Tile:se,Badge:I,CountBadge:D,EmptyState:W}}var Ho=["react","pages","panels","agents","relay"],Br=/^uds-sheet:([0-9a-f-]{36})\/([0-9a-f-]{36})$/,Dr=(r,p)=>`uds-sheet:${r}/${p}`,hr="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20%3E%20%3Cpath%20stroke%3D%22none%22%20d%3D%22M0%200h24v24H0z%22%20fill%3D%22none%22%20/%3E%20%3Cpath%20d%3D%22M3%205a2%202%200%200%201%202%20-2h14a2%202%200%200%201%202%202v14a2%202%200%200%201%20-2%202h-14a2%202%200%200%201%20-2%20-2v-14%22%20/%3E%20%3Cpath%20d%3D%22M3%2010h18%22%20/%3E%20%3Cpath%20d%3D%22M10%203v18%22%20/%3E%20%3C/svg%3E",Fo=null,Po=()=>Fo??=(zo(),xo(Zr));function Uo(r){let p=r.react,n=Ro(r),{h:c,Btn:j,TextInput:T,muted:G}=n,H=Nr(()=>r.relay.snapshot()?.session),b=d=>Nr(()=>(r.agents.relay?.(d?.key)?.snapshot()??r.relay.snapshot())?.session);function l({channel:d,id:s,onBack:m}){let A=p.useRef(null),L=p.useRef(null),O=p.useRef(null),[M,I]=p.useState("L\xE4dt \u2026"),[D,W]=p.useState(""),[Z,le]=p.useState(null),[,me]=p.useState(0),q=n.useFullscreen(L,A);p.useEffect(()=>{let ae=!0,je=null,Ie=null,Pe=null,U=null,ke=[],ze=!1,Je=0,Te=new AbortController;async function xe(){if(!U||ze||!Ie)return;ze=!0;let _e=U,Ge=ke;U=null,ke=[],I("Speichert \u2026");try{let He=await H.save(Ie,_e,Ge,Te.signal);Ie=He.sheet,Pe=He.book,He.merged&&je?.update(Pe),ae&&I("Gespeichert")}catch(He){ae&&I("Fehler beim Speichern: "+(He?.message??He)),U=U??_e,ke=[...Ge,...ke]}finally{ze=!1,U&&Ne()}}function Ne(){clearTimeout(Je),Je=setTimeout(xe,1e3)}async function Re(){if(!(!ae||U||ze||!Ie))try{let _e=await H.get(d,s,Te.signal);_e&&_e.revision!==Ie.revision&&!U&&!ze&&(Ie=_e,Pe=_e.book,je?.update(Pe),W(_e.title),me(Ge=>Ge+1))}catch{}}(async()=>{try{let _e=await H.get(d,s,Te.signal);if(!ae)return;if(!_e){I("Tabelle nicht gefunden oder kein Zugriff.");return}Ie=_e,Pe=_e.book,W(_e.title),je=Po().mount(A.current,{book:Pe,onChange:(Ge,He)=>{Pe=Ge,U=Ge,ke.push(...He),I("Ungespeichert \u2026"),Ne(),me(Xe=>Xe+1)}}),O.current=je,I("Gespeichert"),me(Ge=>Ge+1)}catch(_e){ae&&I("Fehler: "+(_e?.message??_e))}})();let Ue=setInterval(Re,5e3);return()=>{ae=!1,clearInterval(Ue),clearTimeout(Je),U&&Ie&&!ze&&H.save(Ie,U,ke).catch(()=>{}),Te.abort(),je?.destroy(),O.current=null}},[d,s]);let oe=(ae,je)=>()=>{O.current?.exec(ae,je),me(Ie=>Ie+1)},be=(ae,je,Ie,Pe)=>c(j,{variant:"ghost",size:"sm",onClick:oe(je,Ie),disabled:!O.current,...Pe},ae),se=()=>c("span",{"aria-hidden":!0,style:{width:1,alignSelf:"stretch",background:"var(--border-standard, #ccc)",margin:"4px 2px"}}),ie=Z!==null?c("form",{style:{display:"flex",gap:"var(--space-2, 8px)",alignItems:"center"},onSubmit:ae=>{ae.preventDefault();let je=Z.trim();je&&O.current?.exec("renameSheet",je)!==!1&&le(null)}},c(T,{value:Z,onValueChange:le,"aria-label":"Name des Blatts",maxLength:40}),c(j,{type:"submit",size:"sm",variant:"prominent"},"Umbenennen"),c(j,{size:"sm",variant:"ghost",onClick:()=>le(null)},"Abbrechen")):null,Ae=D||"Tabelle";return c(m?n.Panel:n.Plain,{ref:L,label:Ae,full:q.full},c(n.Header,{title:Ae,icon:m?hr:void 0,onBack:m&&!q.full?m:void 0,backLabel:"Zur\xFCck zu Tabellen",status:M,actions:q.button}),c("div",{role:"toolbar","aria-label":"Tabelle bearbeiten",style:{display:"flex",gap:"2px",alignItems:"center",flexWrap:"wrap",padding:"var(--space-2, 8px) var(--space-4, 16px)"}},be(c("b",null,"F"),"bold",null,{title:"Fett","aria-label":"Fett"}),be(c("i",null,"K"),"italic",null,{title:"Kursiv","aria-label":"Kursiv"}),se(),be("Links","align","left",{title:"Linksb\xFCndig"}),be("Mitte","align","center",{title:"Zentriert"}),be("Rechts","align","right",{title:"Rechtsb\xFCndig"}),se(),be("+ Zeile","addRow"),be("+ Spalte","addColumn"),se(),be("+ Blatt","addSheet"),c(j,{variant:"ghost",size:"sm",disabled:!O.current,onClick:()=>le(O.current?.activeSheetName()??"")},"Blatt umbenennen"),be("Blatt l\xF6schen","deleteSheet",null,{disabled:!O.current||(O.current?.sheetCount?.()??1)<2})),ie?c("div",{style:{padding:"0 var(--space-4, 16px) var(--space-2, 8px)"}},ie):null,c("div",{ref:A,style:{position:"relative",flex:1,minHeight:q.full?0:"320px",overflow:"auto",padding:"0 var(--space-4, 16px) var(--space-4, 16px)"}}))}let v=n.ArtifactPage({title:"Tabellen",plural:"Tabellen",icon:hr,intro:"Tabellen geh\xF6ren zu einem Kanal. Wer im Kanal ist, kann sie sehen und bearbeiten, auch Agents. Formeln wie =SUM(A1:A5) funktionieren.",noun:"Tabelle",placeholder:"Neue Tabelle",list:d=>H.list(d),create:(d,s)=>H.create(d,s),Open:l});r.pages.register({id:"main",title:"Tabellen",primary:!0,layout:"workspace",placement:"dock",icon:hr,component:v}),r.panels.register({id:"sheet",title:"Tabelle",inline:!1,keepOpen:!0,matches:d=>typeof d=="string"&&Br.test(d),component:({target:d})=>{let[,s,m]=Br.exec(d);return c(l,{channel:s,id:m})}});let S=d=>JSON.stringify(d,null,2),C=(d,s)=>{let m=d?.[s];if(typeof m!="string"||!m.trim())throw new Error(`${s} fehlt`);return m.trim()},h=(d,s)=>{let m=typeof d?.channel=="string"&&d.channel.trim()||s?.channel;if(!m)throw new Error("Kein Kanal: channel angeben oder in einer Unterhaltung aufrufen.");return m},a=(d,s="A1")=>{let[m,A]=_t(s)??[0,0],L={};return(d??[]).forEach((O,M)=>(Array.isArray(O)?O:[O]).forEach((I,D)=>{I!==""&&I!=null&&(L[er(m+D,A+M)]=String(I))})),L},g=d=>{let s=0,m=0;for(let L of Object.keys(d.cells??{})){let O=_t(L);O&&(m=Math.max(m,O[0]+1),s=Math.max(s,O[1]+1))}let A=Array.from({length:s},()=>Array(m).fill(""));for(let[L,O]of Object.entries(d.cells??{})){let M=_t(L);M&&(A[M[1]][M[0]]=O)}return A};r.agents.addInstructions({id:"usage",text:"Tabellen (wie Excel) geh\xF6ren zu einem Kanal. Werkzeuge sheet_*: anlegen, lesen, Zellen setzen (Werte oder Formeln wie =SUM(A1:A5)), neben dem Chat \xF6ffnen. Nach dem Anlegen den Titel nennen und sheet_open aufrufen."}),r.agents.addTool({name:"sheet_list",description:"Tabellen eines Kanals (Standard: diese Unterhaltung) mit id, Titel und letzter \xC4nderung.",inputSchema:{type:"object",properties:{channel:{type:"string"}},additionalProperties:!1},async call(d,s,m){let A=await b(d).list([h(m,s)],d?.signal);return S(A.map(L=>({id:L.id,title:L.title,updated:new Date(L.updatedAt*1e3).toISOString()})))}}),r.agents.addTool({name:"sheet_create",description:'Lege eine Tabelle im Kanal an (Standard: diese Unterhaltung). Optional rows: Zeilen ab A1, z. B. [["Name","Betrag"],["Miete","900"],["Summe","=SUM(B2:B2)"]]. Liefert die id.',inputSchema:{type:"object",properties:{title:{type:"string"},channel:{type:"string"},sheet:{type:"string",description:"Name des ersten Blatts, Standard Tabelle1."},rows:{type:"array",items:{type:"array",items:{}}}},required:["title"],additionalProperties:!1},async call(d,s,m){let A=Ft();m.sheet&&(A.sheets[0].name=String(m.sheet).slice(0,40)),A.sheets[0].cells=a(m.rows);let L=await b(d).create(h(m,s),C(m,"title"),A,d?.signal);return S({id:L.id,title:L.title,channel:L.channel,target:Dr(L.channel,L.id)})}}),r.agents.addTool({name:"sheet_get",description:"Lies eine Tabelle: pro Blatt die Zeilen als Liste (Formeln als =\u2026, nicht berechnet).",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(d,s,m){let A=await b(d).get(h(m,s),C(m,"id"),d?.signal);if(!A)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");return S({id:A.id,title:A.title,sheets:A.book.sheets.map(L=>({name:L.name,rows:g(L)}))})}}),r.agents.addTool({name:"sheet_set_cells",description:'Setze Zellen einer Tabelle. Entweder cells {"A1":"Wert","B3":"=A1*2"} oder rows (Zeilen) ab start (Standard A1). Leerer Wert l\xF6scht die Zelle. sheet: Blattname (Standard erstes Blatt; neues Blatt wird angelegt).',inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"},sheet:{type:"string"},cells:{type:"object",additionalProperties:{type:"string"}},rows:{type:"array",items:{type:"array",items:{}}},start:{type:"string"}},required:["id"],additionalProperties:!1},async call(d,s,m){let A=b(d),L=await A.get(h(m,s),C(m,"id"),d?.signal);if(!L)throw new Error("Tabelle nicht gefunden oder kein Zugriff.");let O=typeof m.sheet=="string"&&m.sheet.trim()||L.book.sheets[0]?.name||"Tabelle1",M={...a(m.rows,m.start||"A1"),...m.cells??{}},I=Object.keys(M).filter(Z=>!_t(Z));if(I.length)throw new Error("Ung\xFCltige Zelladressen: "+I.join(", "));let D=Object.entries(M).map(([Z,le])=>({kind:"cell",sheet:O,key:Z.toUpperCase(),value:String(le??"")}));if(!D.length)throw new Error("Keine Zellen angegeben.");let W=await A.save(L,Hr(L.book,D),D,d?.signal);return S({id:L.id,sheet:O,changed:D.length,revision:W.sheet.revision})}}),r.agents.addTool({name:"sheet_open",description:"\xD6ffne eine Tabelle neben dieser Unterhaltung in Buzz, wenn der Besitzer sie gerade ansieht.",inputSchema:{type:"object",properties:{id:{type:"string"},channel:{type:"string"}},required:["id"],additionalProperties:!1},async call(d,s,m){if(!s?.channel)throw new Error("Keine Unterhaltung, neben der die Tabelle aufgehen kann");return r.panels.requestOpen({target:Dr(h(m,s),C(m,"id")),channelId:s.channel,...s.root?{rootId:s.root}:{}})?"Neben der Unterhaltung ge\xF6ffnet.":"Nicht ge\xF6ffnet: Der Besitzer sieht diese Unterhaltung gerade nicht in der Desktop-App."}})}return po(Vo);})();
