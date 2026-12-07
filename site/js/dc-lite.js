// Minimal stand-in for the canvas runtime: enough to render a .dc.html board for screenshots (not the real support.js).
(function(){
class DCLogic{constructor(props){this.props=props||{};this.state={}}setState(p){Object.assign(this.state,typeof p==='function'?p(this.state):p);window.__dcDirty()}}
window.DCLogic=DCLogic;
const xdc=document.querySelector('x-dc');const src=xdc.querySelector('template[data-dc]');const tpl=document.createElement('template');tpl.innerHTML=src?src.innerHTML:xdc.innerHTML;xdc.innerHTML='';
const helm=tpl.content.querySelector('helmet');if(helm){document.head.insertAdjacentHTML('beforeend',helm.innerHTML);helm.remove();}
const scr=document.querySelector('script[data-dc-script]');
const Comp=new Function('DCLogic',scr.textContent+';return Component;')(DCLogic);
const props={};try{const dp=JSON.parse(scr.dataset.props||'{}');for(const k in dp)if(k[0]!=='$')props[k]=dp[k].default}catch(e){}
const c=new Comp(props);
const get=(sc,path)=>path.trim().split('.').reduce((o,k)=>o==null?undefined:o[k],sc);
const fill=(str,sc)=>str.replace(/\{\{([^}]+)\}\}/g,(_,p)=>{const v=get(sc,p);return v==null?'':v});
function build(node,sc,out){
 for(const n of node.childNodes){
  if(n.nodeType===3){out.appendChild(document.createTextNode(fill(n.textContent,sc)));continue}
  if(n.nodeType!==1)continue;
  if(n.localName==='sc-for'){const list=get(sc,n.getAttribute('list').replace(/[{}]/g,''))||[];const as=n.getAttribute('as');
   list.forEach((it,i)=>build(n.content||n,Object.assign(Object.create(sc),{[as]:it,[as+'Index']:i}),out));continue}
  if(n.localName==='sc-if'){const v=get(sc,n.getAttribute('value').replace(/[{}]/g,''));if(v)build(n,sc,out);continue}
  const el=document.createElementNS(n.namespaceURI,n.localName);
  for(const a of n.attributes){const m=a.value.match(/^\{\{([^}]+)\}\}$/);
   if(a.name.startsWith('on')&&m){const f=get(sc,m[1]);const ev=a.name.slice(2).toLowerCase();el.__h=el.__h||{};el.__h[ev]=f;el.addEventListener(ev,(e)=>{const g=el.__h&&el.__h[ev];if(typeof g==='function')g(e)});continue}
   if(a.name==='ref'&&m){const f=get(sc,m[1]);if(typeof f==='function'&&!window.__suppressRefs)queueMicrotask(()=>f(el));continue}
   el.setAttribute(a.name,fill(a.value,sc))}
  build(n,sc,el);out.appendChild(el)}}
let dirty=false;
function morph(o,n){
 if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName){o.replaceWith(n);return}
 if(o.nodeType===3){if(o.textContent!==n.textContent)o.textContent=n.textContent;return}
 if(o.nodeType!==1)return;
 const live=o.getAttribute('data-live');   // live: the page's own code owns this element's style (and, with "all", its contents)
 if(o.nodeName!=='CANVAS')for(const a of [...o.attributes]) if(!n.hasAttribute(a.name)&&!(live&&a.name==='style')) o.removeAttribute(a.name);
 for(const a of n.attributes) if(!(live&&a.name==='style')&&o.getAttribute(a.name)!==a.value) o.setAttribute(a.name,a.value);
 if(n.__h){o.__h=o.__h||{};for(const k in n.__h){if(!(k in o.__h)){const ev=k;o.addEventListener(ev,(e)=>{const g=o.__h[ev];if(typeof g==='function')g(e)})}o.__h[k]=n.__h[k]}}
 if(live==='all')return;
 const oc=[...o.childNodes],nc=[...n.childNodes];
 for(let i=0;i<nc.length;i++){if(i<oc.length)morph(oc[i],nc[i]);else o.appendChild(nc[i])}
 for(let i=nc.length;i<oc.length;i++)oc[i].remove()}
let first=true;
function render(){dirty=false;const vals=c.renderVals();const sc=Object.assign(Object.create(c),vals);const frag=document.createElement('div');window.__suppressRefs=!first;build(tpl.content,sc,frag);
 const y=window.scrollY;if(first){xdc.replaceChildren(...frag.childNodes);first=false}else{const oc=[...xdc.childNodes],nc=[...frag.childNodes];for(let i=0;i<nc.length;i++){if(i<oc.length)morph(oc[i],nc[i]);else xdc.appendChild(nc[i])}for(let i=nc.length;i<oc.length;i++)oc[i].remove()}window.scrollTo(0,y)}
window.__dcDirty=()=>{if(!dirty&&window.__dcMounted){dirty=true;requestAnimationFrame(render)}};
render();window.__dcMounted=true;c.componentDidMount&&c.componentDidMount();window.__dc=c;
})();
