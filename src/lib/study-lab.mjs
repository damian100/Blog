// Native DOM controls for the educational examples in Knowledge articles.
// No external services, remote scripts or application runtime are required.
const F = Symbol("group");
const svgTags = new Set(["svg","g","rect","path","circle","line","text","polygon","polyline","ellipse","defs","tspan"]);
const svgAttrs = new Set(["viewBox","width","height","x","y","x1","x2","y1","y2","cx","cy","r","rx","ry","d","points","fill","fillOpacity","fillRule","stroke","strokeWidth","strokeOpacity","strokeDasharray","strokeLinecap","strokeLinejoin","opacity","transform","fontFamily","fontSize","fontWeight","textAnchor","dominantBaseline","preserveAspectRatio"]);
const colors = {default:"var(--text)",secondary:"var(--muted)",tertiary:"var(--muted)",subtle:"var(--line)",success:"var(--lesson-success)",danger:"var(--lesson-danger)",warning:"var(--lesson-warning)",info:"var(--lesson-info)",surface:"var(--surface)","surface-secondary":"var(--hover)","surface-tertiary":"var(--lesson-tertiary)",primary:"var(--text)"};
const paint = (x) => colors[x] || (typeof x === "string" && /^(#[\da-f]{3,8}|transparent|currentColor|rgba?\([\d., %]+\))$/i.test(x) ? x : "");
const unit = (x) => typeof x === "number" ? x*4+"px" : typeof x==="string" && /^(?:\d+(?:\.\d+)?(?:px|rem|pt|%)|0|auto)$/.test(x) ? x : "";
const rad = {sm:"6px",md:"8px",lg:"12px",xl:"16px",full:"999px"};
const sizes = {xs:".75rem",sm:".875rem",md:"1rem",lg:"1.125rem",xl:"1.375rem","2xl":"1.625rem","3xl":"1.875rem"};
const iconPaths = {
  "arrow-down":"M12 4v16m-6-6 6 6 6-6","arrow-up":"M12 20V4m-6 6 6-6 6 6","arrow-right":"M4 12h16m-6-6 6 6-6 6","arrow-left":"M20 12H4m6-6-6 6 6 6",
  "chevron-right":"m9 18 6-6-6-6","chevron-down":"m6 9 6 6 6-6","check":"m4 12 5 5L20 6","check-circle":"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 12l3 3 7-7",
  "x-circle":"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M8 8l8 8m0-8-8 8","refresh-cw":"M20 7v5h-5M4 17v-5h5M20 12a8 8 0 0 0-13-6M4 12a8 8 0 0 0 13 6","rotate-ccw":"M3 10a9 9 0 1 1 3 9M3 4v6h6","copy":"M8 8h12v12H8zM4 16V4h12",
  "cpu":"M6 6h12v12H6zM9 9h6v6H9zM9 2v4m6-4v4m-6 12v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4",
  "alert-triangle":"M12 3 2 21h20L12 3Zm0 6v5m0 3v1","circle-check":"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 12l3 3 7-7"
};
function descriptor(type, props, ...children) { return {type, props:props || {}, children}; }
function element(name, className) {
  const el=document.createElement(name); if(className) el.className=className; return el;
}
function style(el, p, type) {
  const s=el.style;
  if(p.background) s.backgroundColor=paint(p.background);
  if(p.color && !(type==="action" && ["primary","secondary","default"].includes(p.color))) s.color=paint(p.color);
  if(p.border) {
    if(typeof p.border==="object" && !("size" in p.border) && !("color" in p.border)) {
      for(const side of ["top","right","bottom","left"]) if(p.border[side]) {
        const b=p.border[side];s.setProperty("border-"+side,(typeof b==="object" ? (Number(b.size)||1)+"px solid "+(paint(b.color)||"var(--line)") : "1px solid var(--line)"));
      }
    } else {
      s.border=(typeof p.border==="object" ? (Number(p.border.size)||1)+"px solid "+(paint(p.border.color)||"var(--line)") : "1px solid var(--line)");
    }
  }
  if(p.radius) s.borderRadius=rad[p.radius]||unit(p.radius);
  if(p.gap!==undefined) s.gap=unit(p.gap);
  if(typeof p.padding==="object") {
    for(const side of ["top","right","bottom","left"]) {
      const n=p.padding[side]??p.padding[["top","bottom"].includes(side)?"y":"x"];
      if(n!==undefined) s.setProperty("padding-"+side,unit(n));
    }
  } else if(p.padding!==undefined) s.padding=unit(p.padding);
  for(const k of ["width","height","minHeight","minWidth","maxWidth"]) if(p[k]!==undefined) s[k]=unit(p[k]);
  if(p.flex!==undefined) s.flex=typeof p.flex==="number"?String(p.flex):"1 1 0%";
  if(p.align) s.alignItems=({start:"flex-start",end:"flex-end",center:"center",stretch:"stretch"})[p.align]||"stretch";
  if(p.justify) s.justifyContent=({start:"flex-start",end:"flex-end",between:"space-between",center:"center",around:"space-around"})[p.justify]||"flex-start";
  if(p.wrap==="wrap"||p.wrap===true) s.flexWrap="wrap";
  if(p.clip) s.overflow="hidden";
  if(p.textAlign) s.textAlign=p.textAlign;
  if(p.weight) s.fontWeight=({medium:"500",semibold:"600",bold:"700",normal:"400"})[p.weight]||"500";
  if(p.tabularNums) s.fontVariantNumeric="tabular-nums";
  if(p.lineThrough) s.textDecoration="line-through";
  if(p.size) {
    if(["column","panel","row","action-box","grid-cell"].includes(type) && !sizes[p.size]) { s.width=unit(p.size);s.height=unit(p.size); }
    else if(["heading","inline","caption","label","badge","action","icon","checkbox","input"].includes(type)) s.fontSize=sizes[p.size]||unit(p.size);
  }
  if(p.theme==="dark") { el.classList.add("lesson-dark"); }
  if(p.block) s.width="100%";
}
function svgNode(desc) {
  if(desc==null||typeof desc==="boolean") return document.createTextNode("");
  if(Array.isArray(desc)){const f=document.createDocumentFragment();desc.forEach(x=>f.append(svgNode(x)));return f;}
  if(typeof desc!=="object") return document.createTextNode(String(desc));
  if(desc.type===F) return svgNode(desc.children);
  const tag=desc.type==="inline"?"text":desc.type;
  if(!svgTags.has(tag)) return document.createTextNode("");
  const el=document.createElementNS("http://www.w3.org/2000/svg",tag);
  for(const [k,v] of Object.entries(desc.props)) {
    if(!svgAttrs.has(k)||v==null||/url\s*\(|javascript:|[<>]/i.test(String(v)))continue;
    el.setAttribute(["viewBox","preserveAspectRatio"].includes(k)?k:k.replace(/[A-Z]/g,c=>"-"+c.toLowerCase()),String(v));
  }
  if(desc.type==="svg") {el.classList.add("lesson-svg");el.setAttribute("role","img");el.setAttribute("aria-label","교육용 기술 구조도");el.style.width="100%";el.style.height="auto";}
  desc.children.forEach(x=>el.append(svgNode(x)));return el;
}
function mathText(value) {
  return String(value??"").replace(/\\(?:left|right|displaystyle|text|mathrm|mathbf)\b/g,"").replace(/\\max/g,"max").replace(/\\min/g,"min").replace(/\\leq?/g,"≤").replace(/\\geq?/g,"≥").replace(/\\neq/g,"≠").replace(/\\times/g,"×").replace(/\\rightarrow/g,"→").replace(/\\cdot/g,"·").replace(/\\,/g," ").replace(/[{}]/g,"");
}
function appendAll(el, children, group) { for(const child of children) el.append(make(child,group)); }
function make(v, group) {
  if(v==null||typeof v==="boolean")return document.createTextNode("");
  if(Array.isArray(v)){const f=document.createDocumentFragment();appendAll(f,v,group);return f;}
  if(typeof v!=="object")return document.createTextNode(String(v));
  const {type,props:p,children}=v;
  if(type===F){const f=document.createDocumentFragment();appendAll(f,children,group);return f;}
  if(type==="svg")return svgNode(v);
  let el;
  if(type==="icon"){
    el=element("span","lesson-icon");const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("width","1em");svg.setAttribute("height","1em");svg.setAttribute("aria-hidden","true");
    const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d",iconPaths[p.name]||"M5 5h14v14H5zM8 12h8");path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.7");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");svg.append(path);el.append(svg);style(el,p,type);return el;
  }
  if(type==="separator"){return element("hr","lesson-divider");}
  if(type==="space"){return element("span","lesson-spacer");}
  if(type==="math"){el=element("div","lesson-formula");el.textContent=mathText(p.value);return el;}
  if(type==="choice-group"){
    el=element("div","lesson-choice-group"+(p.direction==="row"?" lesson-choice-row":""));el.setAttribute("role","radiogroup");
    appendAll(el,children,{value:p.value,change:p.onChange});return el;
  }
  if(type==="choice" || type==="check"){
    el=element("label","lesson-choice");
    const input=element("input");input.type=type==="check"?"checkbox":"radio";
    input.checked=type==="check"?Boolean(p.checked):String(group?.value)===String(p.value);
    input.disabled=Boolean(p.disabled);input.setAttribute("aria-label",type==="check"?"선택":"선택 항목");
    input.onchange=(event)=>type==="check"?p.onChange?.(event.currentTarget.checked):group?.change?.(p.value);
    const span=element("span");appendAll(span,children,group);el.append(input,span);if(p.lineThrough&&input.checked)span.style.textDecoration="line-through";return el;
  }
  if(type==="segments"){
    el=element("div","lesson-segments");el.setAttribute("role","group");
    for(const o of (p.options||[])){
      const b=element("button","lesson-segment");b.type="button";const val=typeof o==="object"?o.value:o;b.textContent=String(typeof o==="object"?o.label??o.value:o);
      b.disabled=Boolean(p.disabled||o.disabled);b.setAttribute("aria-pressed",String(String(val)===String(p.value)));b.onclick=()=>p.onChange?.(val);el.append(b);
    }return el;
  }
  if(type==="select"){
    el=element("select","lesson-input");for(const o of(p.options||[])){const option=element("option");option.value=String(typeof o==="object"?o.value:o);option.textContent=String(typeof o==="object"?o.label??o.value:o);option.disabled=Boolean(o.disabled);el.append(option);}
    el.value=String(p.value??"");el.disabled=Boolean(p.disabled);el.setAttribute("aria-label",p.label||"학습 예제 선택");el.onchange=(event)=>p.onChange?.(event.currentTarget.value);style(el,p,type);return el;
  }
  if(type==="input"||type==="range"){
    el=element("input","lesson-input"+(type==="range"?" lesson-range":""));
    el.type=type==="range"?"range":p.inputType==="number"?"number":"text";
    if(type==="range"){for(const k of ["min","max","step"])if(p[k]!=null)el[k]=String(p[k]);}
    el.value=String(p.value??"");el.disabled=Boolean(p.disabled);
    el.placeholder=p.placeholder||"";el.setAttribute("aria-label",p.label||p.placeholder||(type==="range"?"수치 조절":"예제 값 입력"));if(p.invalid)el.setAttribute("aria-invalid","true");
    el.oninput=(event)=>p.onChange?.(type==="range"?Number(event.currentTarget.value):event.currentTarget.value);
    style(el,p,type);return el;
  }
  if(type==="action"||type==="action-box"){
    el=element("button",type==="action"?"lesson-button":"lesson-action-box");
    el.type="button";el.disabled=Boolean(p.disabled);el.onclick=()=>p.onClick?.();
    if(p.variant==="outline"||p.variant==="ghost"||p.color==="secondary")el.classList.add("lesson-button-secondary");
    if(p.variant==="ghost")el.classList.add("lesson-button-ghost");
    appendAll(el,children,group);if(!el.textContent.trim()&&!el.querySelector("svg"))el.textContent=p.label||"초기화";
    el.setAttribute("aria-label",el.textContent.trim()||p.label||"초기화");style(el,p,type);return el;
  }
  if(type==="table"){
    el=element("div","lesson-table-wrap");const table=element("table","lesson-table");const body=element("tbody");appendAll(body,children,group);table.append(body);el.append(table);return el;
  }
  if(type==="table-row"||type==="table-cell"){
    el=element(type==="table-row"?"tr":p.header?"th":"td");if(p.colSpan)el.colSpan=Number(p.colSpan);appendAll(el,children,group);style(el,p,type);return el;
  }
  const tag=type==="bold"?"strong":type==="code"?"code":type==="heading"?"div":type==="inline"?"span":type==="caption"?"small":type==="label"?"span":type==="badge"?"span":"div";
  el=element(tag,"lesson-"+type);
  if(type==="grid"){el.style.gridTemplateColumns="repeat("+Math.max(1,Math.min(32,Number(p.columns)||2))+", minmax(0,1fr))";}
  if(type==="grid-cell"&&p.span)el.style.gridColumn="span "+Math.max(1,Number(p.span)||1);
  if(type==="column"&&p.direction==="row")el.classList.add("lesson-row");
  appendAll(el,children,group);style(el,p,type);return el;
}
function sync(oldNode,newNode) {
  if(oldNode.nodeType!==newNode.nodeType||oldNode.nodeName!==newNode.nodeName){oldNode.replaceWith(newNode);return;}
  if(oldNode.nodeType===Node.TEXT_NODE){if(oldNode.nodeValue!==newNode.nodeValue)oldNode.nodeValue=newNode.nodeValue;return;}
  if(oldNode.nodeType!==Node.ELEMENT_NODE)return;
  const a=oldNode,b=newNode;
  for(const attr of Array.from(a.attributes))if(!b.hasAttribute(attr.name))a.removeAttribute(attr.name);
  for(const attr of Array.from(b.attributes))if(a.getAttribute(attr.name)!==attr.value)a.setAttribute(attr.name,attr.value);
  for(const event of ["onclick","oninput","onchange"])a[event]=b[event]||null;
  const next=Array.from(b.childNodes),prev=Array.from(a.childNodes);
  for(let i=0;i<Math.max(prev.length,next.length);i++){if(!next[i])prev[i]?.remove();else if(!prev[i])a.append(next[i]);else sync(prev[i],next[i]);}
  if(a instanceof HTMLInputElement&&b instanceof HTMLInputElement){if(a.value!==b.value)a.value=b.value;a.checked=b.checked;a.disabled=b.disabled;}
  if(a instanceof HTMLSelectElement&&b instanceof HTMLSelectElement){a.value=b.value;a.disabled=b.disabled;}
}
export function mountStudyLab(root,index,draw) {
  if(root.dataset.labMounted)return;
  const cells=new Map();let pending=false;let current=null;
  const state=(key,initial)=>{
    if(!cells.has(key))cells.set(key,initial);
    return [cells.get(key),next=>{const before=cells.get(key);cells.set(key,typeof next==="function"?next(before):next);if(!pending){pending=true;queueMicrotask(()=>{pending=false;redraw();});}}];
  };
  const safely=(fn,fallback)=>{try{return fn()}catch{return fallback}};
  const copy=(value)=>{navigator.clipboard?.writeText(String(value)).catch(()=>{});};
  const api={h:descriptor,group:F,state,safely,copy};
  function redraw() {
    try {
      const next=element("div","lesson-live not-prose");appendAll(next,[draw(index,api)]);
      if(!next.textContent.trim()&&!next.querySelector("svg"))throw Error("Empty learning example");
      if(current)sync(current,next);
      else {root.replaceChildren(next);current=next;root.dataset.labMounted="true";}
    } catch {
      if(!current){const note=root.querySelector("[data-lab-note]");if(note)note.textContent="실습 초기 화면입니다. 이 브라우저에서 조작 기능을 실행하지 못했습니다.";}
      else{let status=root.querySelector(".lesson-error");if(!status){status=element("p","lesson-error");status.setAttribute("role","status");root.append(status);}status.textContent="실습 상태를 갱신하지 못했습니다. 페이지를 새로고침해 초기화할 수 있습니다.";}
    }
  }
  redraw();
}
