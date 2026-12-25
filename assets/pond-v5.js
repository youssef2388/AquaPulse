import{$ as ka,A as G0,Aa as Va,B as mo,Ba as Oa,C as N,Ca as $a,D as Wo,Da as kn,E as Dt,Ea as Wa,F as jt,Fa as Ha,G as jo,Ga as qa,H as F,Ha as Ya,I as nt,Ia as ja,J as to,Ja as Xa,K as Aa,Ka,L as Ca,La as Ga,M as Pa,N as Bt,O as b0,P as x0,Q as F0,R as io,S as Ea,T as Sn,U as ko,V as Ta,W as Fa,X as Le,Y as Z0,Z as Xt,_ as An,a as Y0,aa as Q0,b as wa,ba as Da,c as j0,ca as _t,d as X0,da as _a,e as Zt,ea as Ia,f as K0,fa as Vt,g as ya,ga as ro,h as ba,ha as Jt,i as u0,ia as Te,j as Jo,ja as Do,k as xn,ka as Cn,l as Ro,la as Pn,m as y0,ma as Na,n as xa,na as M0,o as h0,oa as J0,p as Ma,pa as En,q as Mn,qa as La,r as po,ra as e0,s as Oo,sa as Tn,t as re,ta as Fn,u as Qt,ua as za,v as Sa,va as Uo,w as p0,wa as Ho,x as m0,xa as Ra,y as C,ya as Ua,z as $o,za as Ba}from"./chunk-T4JHROZJ.js";import{a as fa,b as va,c as ga,d as Dn,e as _n,f as Qa,g as Ja,h as es,i as ts,j as os,k as ns,l as as,m as ss,n as is,o as ht,p as S0,q as rs,r as en,s as tn}from"./demo-v5.js?v=G";import{polishPond as aqPolish,installProbe as Za}from"./live-polish.js?v=G";var Ns=Object.defineProperty,Ls=(o,e,t)=>e in o?Ns(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t,Y=(o,e,t)=>Ls(o,typeof e!="symbol"?e+"":e,t);/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */var s0=class o{constructor(e,t,n,a,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("controller"),this.domElement.classList.add(a),this.$name=document.createElement("div"),this.$name.classList.add("name"),o.nextNameID=o.nextNameID||0,this.$name.id=`lil-gui-name-${++o.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",i=>i.stopPropagation()),this.domElement.addEventListener("keyup",i=>i.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},Un=class extends s0{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function Bn(o){let e,t;return(e=o.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=o.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=o.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}var zs={isPrimitive:!0,match:o=>typeof o=="string",fromHexString:Bn,toHexString:Bn},L0={isPrimitive:!0,match:o=>typeof o=="number",fromHexString:o=>parseInt(o.substring(1),16),toHexString:o=>"#"+o.toString(16).padStart(6,0)},Rs={isPrimitive:!1,match:o=>Array.isArray(o),fromHexString(o,e,t=1){let n=L0.fromHexString(o);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([o,e,t],n=1){n=255/n;let a=o*n<<16^e*n<<8^t*n<<0;return L0.toHexString(a)}},Us={isPrimitive:!1,match:o=>Object(o)===o,fromHexString(o,e,t=1){let n=L0.fromHexString(o);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:o,g:e,b:t},n=1){n=255/n;let a=o*n<<16^e*n<<8^t*n<<0;return L0.toHexString(a)}},Bs=[zs,L0,Rs,Us];function Vs(o){return Bs.find(e=>e.match(o))}var Vn=class extends s0{constructor(e,t,n,a){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Vs(this.initialValue),this._rgbScale=a,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let s=Bn(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},I0=class extends s0{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",a=>{a.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},On=class extends s0{constructor(e,t,n,a,s,i){super(e,t,n,"number"),this._initInput(),this.min(a),this.max(s);let r=i!==void 0;this.step(r?i:this._getImplicitStep(),r),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let f=parseFloat(this.$input.value);isNaN(f)||(this._stepExplicit&&(f=this._snap(f)),this.setValue(this._clamp(f)))},t=f=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._snapClampSetValue(y+f),this.$input.value=this.getValue())},n=f=>{f.key==="Enter"&&this.$input.blur(),f.code==="ArrowUp"&&(f.preventDefault(),t(this._step*this._arrowKeyMultiplier(f))),f.code==="ArrowDown"&&(f.preventDefault(),t(this._step*this._arrowKeyMultiplier(f)*-1))},a=f=>{this._inputFocused&&(f.preventDefault(),t(this._step*this._normalizeMouseWheel(f)))},s=!1,i,r,l,c,d,u=5,h=f=>{i=f.clientX,r=l=f.clientY,s=!0,c=this.getValue(),d=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",w)},p=f=>{if(s){let y=f.clientX-i,b=f.clientY-r;Math.abs(b)>u?(f.preventDefault(),this.$input.blur(),s=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(y)>u&&w()}if(!s){let y=f.clientY-l;d-=y*this._step*this._arrowKeyMultiplier(f),c+d>this._max?d=this._max-c:c+d<this._min&&(d=this._min-c),this._snapClampSetValue(c+d)}l=f.clientY},w=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",w)},m=()=>{this._inputFocused=!0},g=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",n),this.$input.addEventListener("wheel",a,{passive:!1}),this.$input.addEventListener("mousedown",h),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",g)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");let e=(f,y,b,M,S)=>(f-y)/(b-y)*(S-M)+M,t=f=>{let y=this.$slider.getBoundingClientRect(),b=e(f,y.left,y.right,this._min,this._max);this._snapClampSetValue(b)},n=f=>{this._setDraggingStyle(!0),t(f.clientX),window.addEventListener("mousemove",a),window.addEventListener("mouseup",s)},a=f=>{t(f.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",a),window.removeEventListener("mouseup",s)},i=!1,r,l,c=f=>{f.preventDefault(),this._setDraggingStyle(!0),t(f.touches[0].clientX),i=!1},d=f=>{f.touches.length>1||(this._hasScrollBar?(r=f.touches[0].clientX,l=f.touches[0].clientY,i=!0):c(f),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",h))},u=f=>{if(i){let y=f.touches[0].clientX-r,b=f.touches[0].clientY-l;Math.abs(y)>Math.abs(b)?c(f):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",h))}else f.preventDefault(),t(f.touches[0].clientX)},h=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",h)},p=this._callOnFinishChange.bind(this),w=400,m,g=f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();let y=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+y),this.$input.value=this.getValue(),clearTimeout(m),m=setTimeout(p,w)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",d,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},$n=class extends s0{constructor(e,t,n,a){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(a)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{let n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},Wn=class extends s0{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",a=>{a.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},Os=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.root > .title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.root > .children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.root > .children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.root > .children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.allow-touch-styles, .lil-gui.allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.force-touch-styles, .lil-gui.force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-gui .controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-gui .controller.disabled {
  opacity: 0.5;
}
.lil-gui .controller.disabled, .lil-gui .controller.disabled * {
  pointer-events: none !important;
}
.lil-gui .controller > .name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-gui .controller .widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-gui .controller.string input {
  color: var(--string-color);
}
.lil-gui .controller.boolean {
  cursor: pointer;
}
.lil-gui .controller.color .display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-gui .controller.color .display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-gui .controller.color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-gui .controller.color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-gui .controller.option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-gui .controller.option .display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-gui .controller.option .display.focus {
    background: var(--focus-color);
  }
}
.lil-gui .controller.option .display.active {
  background: var(--focus-color);
}
.lil-gui .controller.option .display:after {
  font-family: "lil-gui";
  content: "\u2195";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-gui .controller.option .widget,
.lil-gui .controller.option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-gui .controller.option .widget:hover .display {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number input {
  color: var(--number-color);
}
.lil-gui .controller.number.hasSlider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-gui .controller.number .slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-gui .controller.number .slider:hover {
    background: var(--hover-color);
  }
}
.lil-gui .controller.number .slider.active {
  background: var(--focus-color);
}
.lil-gui .controller.number .slider.active .fill {
  opacity: 0.95;
}
.lil-gui .controller.number .fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-gui-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-gui-dragging * {
  cursor: ew-resize !important;
}

.lil-gui-dragging.lil-gui-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .title:before {
  font-family: "lil-gui";
  content: "\u25BE";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-gui-dragging) .lil-gui .title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.root > .title:focus {
  text-decoration: none !important;
}
.lil-gui.closed > .title:before {
  content: "\u25B8";
}
.lil-gui.closed > .children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.closed:not(.transition) > .children {
  display: none;
}
.lil-gui.transition > .children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.root > .children > .lil-gui > .title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.root > .children > .lil-gui.closed > .title {
  border-bottom-color: transparent;
}
.lil-gui + .controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "\u2713";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAAAUsAAsAAAAACJwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAAH4AAADAImwmYE9TLzIAAAGIAAAAPwAAAGBKqH5SY21hcAAAAcgAAAD0AAACrukyyJBnbHlmAAACvAAAAF8AAACEIZpWH2hlYWQAAAMcAAAAJwAAADZfcj2zaGhlYQAAA0QAAAAYAAAAJAC5AHhobXR4AAADXAAAABAAAABMAZAAAGxvY2EAAANsAAAAFAAAACgCEgIybWF4cAAAA4AAAAAeAAAAIAEfABJuYW1lAAADoAAAASIAAAIK9SUU/XBvc3QAAATEAAAAZgAAAJCTcMc2eJxVjbEOgjAURU+hFRBK1dGRL+ALnAiToyMLEzFpnPz/eAshwSa97517c/MwwJmeB9kwPl+0cf5+uGPZXsqPu4nvZabcSZldZ6kfyWnomFY/eScKqZNWupKJO6kXN3K9uCVoL7iInPr1X5baXs3tjuMqCtzEuagm/AAlzQgPAAB4nGNgYRBlnMDAysDAYM/gBiT5oLQBAwuDJAMDEwMrMwNWEJDmmsJwgCFeXZghBcjlZMgFCzOiKOIFAB71Bb8AeJy1kjFuwkAQRZ+DwRAwBtNQRUGKQ8OdKCAWUhAgKLhIuAsVSpWz5Bbkj3dEgYiUIszqWdpZe+Z7/wB1oCYmIoboiwiLT2WjKl/jscrHfGg/pKdMkyklC5Zs2LEfHYpjcRoPzme9MWWmk3dWbK9ObkWkikOetJ554fWyoEsmdSlt+uR0pCJR34b6t/TVg1SY3sYvdf8vuiKrpyaDXDISiegp17p7579Gp3p++y7HPAiY9pmTibljrr85qSidtlg4+l25GLCaS8e6rRxNBmsnERunKbaOObRz7N72ju5vdAjYpBXHgJylOAVsMseDAPEP8LYoUHicY2BiAAEfhiAGJgZWBgZ7RnFRdnVJELCQlBSRlATJMoLV2DK4glSYs6ubq5vbKrJLSbGrgEmovDuDJVhe3VzcXFwNLCOILB/C4IuQ1xTn5FPilBTj5FPmBAB4WwoqAHicY2BkYGAA4sk1sR/j+W2+MnAzpDBgAyEMQUCSg4EJxAEAwUgFHgB4nGNgZGBgSGFggJMhDIwMqEAYAByHATJ4nGNgAIIUNEwmAABl3AGReJxjYAACIQYlBiMGJ3wQAEcQBEV4nGNgZGBgEGZgY2BiAAEQyQWEDAz/wXwGAAsPATIAAHicXdBNSsNAHAXwl35iA0UQXYnMShfS9GPZA7T7LgIu03SSpkwzYTIt1BN4Ak/gKTyAeCxfw39jZkjymzcvAwmAW/wgwHUEGDb36+jQQ3GXGot79L24jxCP4gHzF/EIr4jEIe7wxhOC3g2TMYy4Q7+Lu/SHuEd/ivt4wJd4wPxbPEKMX3GI5+DJFGaSn4qNzk8mcbKSR6xdXdhSzaOZJGtdapd4vVPbi6rP+cL7TGXOHtXKll4bY1Xl7EGnPtp7Xy2n00zyKLVHfkHBa4IcJ2oD3cgggWvt/V/FbDrUlEUJhTn/0azVWbNTNr0Ens8de1tceK9xZmfB1CPjOmPH4kitmvOubcNpmVTN3oFJyjzCvnmrwhJTzqzVj9jiSX911FjeAAB4nG3HMRKCMBBA0f0giiKi4DU8k0V2GWbIZDOh4PoWWvq6J5V8If9NVNQcaDhyouXMhY4rPTcG7jwYmXhKq8Wz+p762aNaeYXom2n3m2dLTVgsrCgFJ7OTmIkYbwIbC6vIB7WmFfAAAA==") format("woff");
}`;function $s(o){let e=document.createElement("style");e.innerHTML=o;let t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}var ls=!1,Hn=class o{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:a,title:s="Controls",closeFolders:i=!1,injectStyles:r=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),l&&this.domElement.classList.add("allow-touch-styles"),!ls&&r&&($s(Os),ls=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),a&&this.domElement.style.setProperty("--width",a+"px"),this._closeFolders=i}add(e,t,n,a,s){if(Object(n)===n)return new $n(this,e,t,n);let i=e[t];switch(typeof i){case"number":return new On(this,e,t,n,a,s);case"boolean":return new Un(this,e,t);case"string":return new Wn(this,e,t);case"function":return new I0(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,i)}addColor(e,t,n=1){return new Vn(this,e,t,n)}addFolder(e){let t=new o({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof I0||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof I0)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");let n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);let a=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=a+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};function Ws(o,e){let t=new Hn({title:"AQUAPULSE \xB7 DEBUG",container:e});t.domElement.style.position="absolute",t.domElement.style.top="48px",t.domElement.style.left="348px",t.domElement.style.right="auto";let n={quality:o.getQuality(),diagnostics:o.getDiagnostics(),exposure:o.getExposure()};return t.add(n,"quality",["high","medium","low"]).name("Quality Tier").onChange(a=>o.setQuality(a)),t.add(n,"diagnostics").name("Stress Ring Overlay").onChange(a=>o.setDiagnostics(a)),t.add(n,"exposure",.6,1.5,.05).name("Exposure").onChange(a=>o.setExposure(a)),{dispose(){t.destroy()}}}function Hs(){let o=document.createElement("div");o.className="perf-overlay panel-surface mono",o.hidden=!0;let e=()=>{let l=document.createElement("span"),c=document.createTextNode("");return l.appendChild(c),o.appendChild(l),c},t=e(),n=e(),a=e(),s=e(),i=e(),r="";return{el:o,update(l){if(o.hidden=!l.debugMode||l.hudHidden,o.hidden)return;let c=l.perf.heapMb!==null?`HEAP ${l.perf.heapMb.toFixed(0)} MB`:"HEAP \u2014",d=`${Math.round(l.perf.fps)}|${l.perf.drawCalls}|${l.quality}`;d!==r&&(r=d,t.data=`${Math.round(l.perf.fps)} FPS (${l.perf.frameMs.toFixed(1)} ms)`,n.data=`CALLS ${l.perf.drawCalls}`,a.data=`TRIS ${(l.perf.triangles/1e3).toFixed(1)}k`,s.data=`TIER ${l.quality.toUpperCase()}`,i.data=c)}}}var co=3.2,je=1.25,no=1.6,ye=1.1,Ft=.012,mt=co*.5,Xe=no*.5,Fe=0,z0=1,qs=new N("#36B3C2"),cs=new N("#4B968B"),ds=new N("#6B7E47"),Ys=new N("#7E663D"),js=new N("#9EB042"),Xs=new N("#B4C6CE"),Ks=new N("#F4FAFF"),Gs=new N("#FFE0B8"),f0=new N;function Es(o,e,t,n){let a=Math.max(0,Math.min(100,o));a<=15?f0.copy(qs).lerp(cs,a/15):a<=50?f0.copy(cs).lerp(ds,(a-15)/35):f0.copy(ds).lerp(Ys,(a-50)/50);let s=0;if(e<6.2){let l=Math.min(1,(6.2-e)/1.2)*.25;f0.lerp(js,l)}else if(e>8.8){let l=Math.min(1,(e-8.8)/1.2)*.25;f0.lerp(Xs,l),s=l*.55}n.absorptionColor.copy(f0),n.scatterColor.copy(f0).multiplyScalar(.88+s*.35),n.sigmaExt=.16+.11*Math.pow(a,.85),n.scatterAlbedo=Math.min(.88,.55+a/100*.25+s);let i=1-a/100;n.shaftStrength=Math.pow(Math.max(0,i),1.2),n.causticStrength=Math.pow(Math.max(0,i),1.5);let r=Math.max(0,Math.min(1,(t-28)/8));return n.heatIntensity=r,n.keyLightColor.copy(Ks).lerp(Gs,r),n}function us(){return Es(3.2,7.8,26.8,{absorptionColor:new N,scatterColor:new N,sigmaExt:.45,scatterAlbedo:.56,shaftStrength:.95,causticStrength:.95,heatIntensity:0,keyLightColor:new N})}var i0=.31,fo={bodyU:o=>.008+.984*Math.max(0,Math.min(1,o)),bodyV:o=>.516+.472*Math.max(0,Math.min(1,o)),caudalU:o=>(24+Math.max(0,Math.min(1,o))*464)/1024,caudalV:o=>1-(752-Math.max(0,Math.min(1,o))*216)/1024,dorsalU:o=>(536+Math.max(0,Math.min(1,o))*464)/1024,dorsalV:o=>1-(752-Math.max(0,Math.min(1,o))*216)/1024,pectoralU:o=>(24+Math.max(0,Math.min(1,o))*464)/1024,pectoralV:o=>1-(1e3-Math.max(0,Math.min(1,o))*208)/1024,eyeU:o=>(768+Math.max(-1,Math.min(1,o))*98)/1024,eyeV:o=>1-(896-Math.max(-1,Math.min(1,o))*98)/1024};function a0(o,e,t){return Math.max(e,Math.min(t,o))}function Qo(o,e,t){let n=a0((t-o)/(e-o),0,1);return n*n*(3-2*n)}function t0(o,e,t,n){let a=o.index?o.toNonIndexed():o.clone();a.attributes.normal||a.computeVertexNormals();let s=a.attributes.position,i=s.count;a.attributes.uv||a.setAttribute("uv",new Dt(new Float32Array(i*2),2));let r=new Float32Array(i*3),l=new Float32Array(i),c=new Float32Array(i),d=new C,u=.42*i0;for(let h=0;h<i;h++){d.fromBufferAttribute(s,h);let p=a0((u-d.x)/i0,0,1.02);l[h]=p,c[h]=n?n(d,p):e;let w=t(d,p);r[h*3]=w.r,r[h*3+1]=w.g,r[h*3+2]=w.b}a.setAttribute("color",new Dt(r,3)),a.setAttribute("aBodyU",new Dt(l,1)),a.setAttribute("aPart",new Dt(c,1));for(let h of Object.keys(a.attributes))["position","normal","uv","color","aBodyU","aPart"].includes(h)||a.deleteAttribute(h);return a}function A0(o){let e=i0,t=a0(o,0,1),n=Math.pow(Math.max(1e-4,Math.sin(Math.PI*Math.pow(Math.max(5e-4,t*.96),.66))),.84),a=Qo(.68,.94,t),s=.392*e*n*(1-a)+.13*e*a,i=Qo(.95,1,t);s=s*(1-i*.08),t<=1e-4&&(s=.0045*e);let r=.022*e*Math.sin(Math.PI*Math.pow(t,.78))*(1-i*.6),l=-.007*e*Math.exp(-Math.pow((t-.095)/.065,2)),c=r+l-.005*e*(1-t)*Math.exp(-t*5),d=s*.5+c,u=-s*.5+c,h=1+.115*Math.exp(-Math.pow((t-.235)/.088,2)),p=.25+.75*Qo(0,.09,t),w=1-.86*Qo(.935,1,t),m=.435*s*(1-.5*Math.pow(t,1.05))*h*p*w,g=Math.max(85e-5,m*.5);return{dorsalY:d,ventralY:u,halfW:g}}function Zs(){let o=i0,e=.42*o,t=Math.round(78*window.aqProfile.mesh),n=2*Math.round(18*window.aqProfile.mesh),a=[],s=[],i=[];for(let p=0;p<=t;p++){let w=p/t,m=w*.816,g=a0(m/.8,0,1),f=e-m*o,{dorsalY:y,ventralY:b,halfW:M}=A0(w),S=.5*(y+b),P=.5*(y-b);for(let T=0;T<=n;T++){let A=T/n*Math.PI*2,k=Math.cos(A),E=Math.sin(A),L=.9,I=.86+.16*Math.abs(E),V=S+Math.sign(E)*Math.pow(Math.abs(E),L)*P,O=Math.sign(k)*Math.pow(Math.abs(k),I)*M;if(g<.072&&w>.002){let Ke=1-g/.072,D=Math.exp(-Math.pow((E-.1)/.2,2)),_=Math.exp(-Math.pow((E+.22)/.22,2)),se=Math.exp(-Math.pow((E+.05)/.075,2));V+=(.0024*D-.002*_)*o*Ke,O*=1+.095*(D+_)*Ke-.2*se*Ke}let B=(g-.074)/.011,j=(E-.36)/.085,ae=B*B+j*j;if(ae<2.2){let Ke=Math.exp(-Math.pow(Math.sqrt(ae)-.82,2)/.18),D=Math.exp(-ae/.28);O*=1+.045*Ke-.075*D}let he=Math.exp(-Math.pow((g-.129)/.032,2))*Math.exp(-Math.pow((E-.35)/.24,2));if(he>.02&&(O*=1-.09*he),E<.5&&E>-.88){let Ke=Qo(.5,.24,E)*Qo(-.88,-.62,E),D=.206-.038*Math.pow(Math.max(0,-E),1.25),_=Math.exp(-Math.pow((g-D)/.01,2)),se=.314-.068*Math.pow(Math.max(0,-E),1.35),R=Qo(.18,.23,g)*(1-Qo(se-.014,se+.004,g)),pe=Math.exp(-Math.pow((g-(se+.006))/.0085,2));O*=1+(.026*_+.052*R-.075*pe)*Ke}a.push(f,V,O);let ie=Math.asin(a0(E,-1,1))/Math.PI+.5;s.push(fo.bodyU(g),fo.bodyV(ie))}}let r=n+1;for(let p=0;p<t;p++)for(let w=0;w<n;w++){let m=p*r+w,g=(p+1)*r+w,f=(p+1)*r+(w+1),y=p*r+(w+1);i.push(m,y,g,g,y,f)}let l=new jo;l.setAttribute("position",new jt(a,3)),l.setAttribute("uv",new jt(s,2)),l.setIndex(i),l.computeVertexNormals();let c=new N("#DAE4DF"),d=new N("#F8FAF8"),u=new N("#FFFFFF"),h=new N;return t0(l,0,p=>{let w=a0(p.y/(.195*o),-1,1);return w>=0?h.copy(d).lerp(c,Math.pow(w,1.35)*.5):h.copy(d).lerp(u,Math.pow(-w,.85)),h.clone()},(p,w)=>{let m=w/.8;return w<.09&&p.y<-.0035*o?6:m>.215&&m<.322&&p.y<.062*o&&p.y>-.125*o?5:0})}function k0(o,e,t){o=Math.round(o*window.aqProfile.mesh);e=Math.round(e*window.aqProfile.mesh);let n=[],a=[],s=[],i=e+1,r=(o+1)*i;for(let d=0;d<2;d++){let u=d===0?1:-1;for(let h=0;h<=o;h++){let p=h/o;for(let w=0;w<=e;w++){let m=w/e,g=t(p,m);n.push(g.x,g.y,g.zCenter+u*g.halfThick),a.push(g.uvU,g.uvV)}}}for(let d=0;d<2;d++){let u=d*r;for(let h=0;h<o;h++)for(let p=0;p<e;p++){let w=u+h*i+p,m=u+(h+1)*i+p,g=u+(h+1)*i+(p+1),f=u+h*i+(p+1);d===0?s.push(w,f,m,m,f,g):s.push(w,m,f,m,g,f)}}let l=new jo;l.setAttribute("position",new jt(n,3)),l.setAttribute("uv",new jt(a,2)),l.setIndex(s),l.computeVertexNormals();let c=Math.floor(o/2)*i+Math.floor(e/2);if(l.attributes.normal.getZ(c)<0){let d=l.index;for(let u=0;u<d.count;u+=3){let h=d.getX(u+1),p=d.getX(u+2);d.setX(u+1,p),d.setX(u+2,h)}l.computeVertexNormals()}return l}function Qs(){let o=i0,e=.42*o,t=b=>e-b*o,n=[];n.push(Zs());let a=new N("#F8FAF8"),s=new N("#F2F6F4"),i=k0(58,9,(b,M)=>{let S=.22+b*.568,P=A0(a0(S/.816,0,1)).dorsalY-.008*o,T,A;if(b<.58){let V=b/.58,O=1-.15*(1-Math.abs(Math.cos(V*16*Math.PI)))*(1-.25*V);T=(.044+.054*Math.pow(V,.78))*o*O,A=(.02+.02*V)*o}else{let V=(b-.58)/.42,O=Math.sin(Math.PI*Math.pow(V,.72));T=(.098*(1-Math.pow(V,1.65))+.052*O+.017)*o,A=(.038+.054*Math.sin(Math.PI*.85*V))*o}let k=Math.cos(b*27*Math.PI*2),E=t(S)-M*A,L=P+M*T,I=(.0011*(1-.74*M)+4e-4*Math.max(0,k)*(1-.35*M))*(b<.58?1.15:.9);return{x:E,y:L,zCenter:2e-4*k*M,halfThick:I,uvU:fo.dorsalU(b),uvV:fo.dorsalV(M)}});n.push(t0(i,1,()=>s.clone())),i.dispose();let r=k0(20,28,(b,M)=>{let S=M*2-1,P=Math.abs(S),T=1-.15*Math.pow(P,3.2),A=1+.036*(1-S*S),k=.234*o*T*A,E=.77+b*(k/o),L=.058*o,I=.156*o,V=L+Math.pow(b,.86)*(I-L),O=M*18*Math.PI*2,B=Math.cos(O),j=1+.012*B*Qo(.65,1,b),ae=t(E*j),he=S*V*(1-.04*Math.pow(P,4)),ie=.0014*Math.pow(Math.max(0,1-b/.18),2)*(1-.65*P)+.0011*(1-.78*b)+44e-5*Math.max(0,B)*(1-.4*b);return{x:ae,y:he,zCenter:24e-5*B*b,halfThick:ie,uvU:fo.caudalU(b),uvV:fo.caudalV(M)}});n.push(t0(r,2,()=>a.clone())),r.dispose();let l=k0(24,8,(b,M)=>{let S=.562+b*.218,P=A0(a0(S/.816,0,1)).ventralY+.008*o,T,A;if(b<.34){let V=b/.34,O=1-.13*(1-Math.abs(Math.cos(V*3*Math.PI)));T=(.044+.054*Math.pow(V,.8))*o*O,A=(.014+.018*V)*o}else{let V=(b-.34)/.66,O=Math.sin(Math.PI*Math.pow(V,.68));T=(.096*(1-Math.pow(V,1.7))+.042*O+.016)*o,A=(.032+.046*Math.sin(Math.PI*.85*V))*o}let k=Math.cos(b*12*Math.PI*2),E=t(S)-M*A,L=P-M*T,I=.001*(1-.74*M)+36e-5*Math.max(0,k);return{x:E,y:L,zCenter:18e-5*k*M,halfThick:I,uvU:fo.dorsalU(.25+b*.75),uvV:fo.dorsalV(M)}});n.push(t0(l,4,()=>s.clone())),l.dispose();let c=A0(.285/.816);for(let b of[-1,1]){let M=k0(14,7,(S,P)=>{let T=.165*(1-.42*Math.pow(P,1.35))*o,A=(.018+.068*S)*o*(1-.35*P),k=b*(.018*o+S*(.024+.018*P)*o),E=Math.cos(P*6*Math.PI*2),L=82e-5*(1-.76*S)*(1-.4*P)+2e-4*Math.max(0,E),I=t(.285)-S*T,V=c.ventralY+.012*o-A-P*.022*o*(1-.4*S);return{x:I,y:V,zCenter:k+b*12e-5*E*S,halfThick:L,uvU:fo.pectoralU(S),uvV:fo.pectoralV(P)}});n.push(t0(M,4,()=>s.clone())),M.dispose()}let d=A0(.256/.816);for(let b of[-1,1]){let M=k0(16,10,(S,P)=>{let T=(1-.56*Math.pow(P,1.25))*.192*o,A=Math.sin(Math.PI*Math.min(1,S*.88))*.022*o*(1-P),k=P*(.03+.044*Math.pow(S,.85))*o,E=t(.256)-S*T-P*.012*o,L=-.036*o+A-k,I=d.halfW*.88,V=S*(.048+.014*(1-P))*o+Math.sin(S*Math.PI)*.006*o,O=b*(I+V),B=Math.cos(P*14*Math.PI*2),j=72e-5*(1-.78*S)+24e-5*Math.max(0,B);return{x:E,y:L,zCenter:O,halfThick:j,uvU:fo.pectoralU(S),uvV:fo.pectoralV(P)}});n.push(t0(M,3,()=>a.clone())),M.dispose()}let u=.1032,h=A0(u/.816),p=t(u),w=.029*o,m=h.halfW*.86,g=.0305*o,f=new N("#7B8478");for(let b of[-1,1]){let M=new ro(g*.96,g*.15,10,24);M.rotateY(b*(Math.PI*.5-.11)),M.rotateX(-b*.08),M.scale(1,1,.64),M.translate(p,w,b*(m-.0013));let S=M.attributes.position,P=new Float32Array(S.count*2);for(let E=0;E<S.count;E++)P[E*2]=fo.bodyU(.165),P[E*2+1]=fo.bodyV(.74);M.setAttribute("uv",new Dt(P,2)),n.push(t0(M,0,()=>f.clone())),M.dispose();let T=new Vt(g,Math.round(24*window.aqProfile.mesh),Math.round(18*window.aqProfile.mesh)),A=T.attributes.position,k=new Float32Array(A.count*2);for(let E=0;E<A.count;E++){let L=A.getX(E)/g,I=A.getY(E)/g;k[E*2]=fo.eyeU(L),k[E*2+1]=fo.eyeV(I)}T.setAttribute("uv",new Dt(k,2)),T.scale(1,1,.68),T.rotateY(-b*.1),T.rotateZ(.04),T.translate(p,w,b*(m+.0013)),T.computeVertexNormals(),n.push(t0(T,7,()=>new N("#FFFFFF"))),T.dispose()}let y=Uo(n,!1);for(let b of n)b.dispose();if(!y)throw new Error("Failed to merge tilapia geometry");return y.computeBoundingSphere(),y}function Js(){return{uCausticTime:{value:0},uCausticStrength:{value:.95},uCausticSigma:{value:.45},uCausticChromatic:{value:1},uCausticColor:{value:new N("#C6F0F4")}}}var ei=`
uniform float uCausticTime;
uniform float uCausticStrength;
uniform float uCausticSigma;
uniform float uCausticChromatic;
uniform vec3 uCausticColor;
varying vec3 vCausticWorldPos;
varying vec3 vCausticWorldNorm;

vec2 aqHash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

float aqVoronoiEdge(vec2 x, float t) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  float md = 8.0;
  float md2 = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = aqHash2(n + g);
      o = 0.5 + 0.45 * sin(t + 6.2831 * o);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < md) {
        md2 = md;
        md = d;
      } else if (d < md2) {
        md2 = d;
      }
    }
  }
  float edge = sqrt(md2) - sqrt(md);
  return 1.0 - smoothstep(0.0, 0.19, edge);
}

float aqCausticSample(vec2 uv, float t) {
  uv += .033*sin(uv.yx*12.+t*.84)+.022*sin(uv.xy*17.-t*1.1);
  float c1 = aqVoronoiEdge(uv * 3.4 + vec2(t * 0.12, -t * 0.08), t * 1.15);
  float c2 = aqVoronoiEdge(uv * 5.2 - vec2(t * 0.09, t * 0.14), t * 0.95 + 1.7);
  return c1*.48 + c2*.31 + .94*c1*c2;
}
`;function Io(o,e,t){let n=o.onBeforeCompile;o.customProgramCacheKey=()=>`aq-caustics-${t}`,o.onBeforeCompile=(a,s)=>{n&&n(a,s),a.uniforms.uCausticTime=e.uCausticTime,a.uniforms.uCausticStrength=e.uCausticStrength,a.uniforms.uCausticSigma=e.uCausticSigma,a.uniforms.uCausticChromatic=e.uCausticChromatic,a.uniforms.uCausticColor=e.uCausticColor,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCausticWorldPos;
varying vec3 vCausticWorldNorm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vec4 aqWp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  aqWp = instanceMatrix * aqWp;
#endif
aqWp = modelMatrix * aqWp;
vCausticWorldPos = aqWp.xyz;
vec3 aqWn = objectNormal;
#ifdef USE_INSTANCING
  aqWn = mat3(instanceMatrix) * aqWn;
#endif
vCausticWorldNorm = normalize(mat3(modelMatrix) * aqWn);`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${ei}`).replace("#include <dithering_fragment>",`
{
  vec3 wp = vCausticWorldPos;
  if (wp.y < ${ye.toFixed(3)} && abs(wp.x) < ${(mt+.02).toFixed(3)} && abs(wp.z) < ${(Xe+.02).toFixed(3)}) {
    float depth = max(0.0, ${ye.toFixed(3)} - wp.y);
    float upMask = smoothstep(0.05, 0.85, max(vCausticWorldNorm.y, 0.0));
    vec2 lightDirXZ = vec2(0.22, 0.16);
    vec2 projUV = wp.xz - lightDirXZ * depth;
    float atten = uCausticStrength * exp(-uCausticSigma * depth * 0.72) * upMask;
    if (atten > 0.002) {
      vec3 cVal;
      if (uCausticChromatic > 0.5) {
        float off = 0.0024;
        cVal.r = aqCausticSample(projUV + vec2(off, 0.0), uCausticTime);
        cVal.g = aqCausticSample(projUV, uCausticTime);
        cVal.b = aqCausticSample(projUV - vec2(off, 0.0), uCausticTime);
      } else {
        float m = aqCausticSample(projUV, uCausticTime);
        cVal = vec3(m);
      }
      gl_FragColor.rgb *= 1.0 + (cVal-.31)*atten*.86;
      gl_FragColor.rgb += cVal * uCausticColor * atten * 0.16;
    }
  }
}
#include <dithering_fragment>`)}}var ti="./assets/tilapia-flank-11MAymCD.webp",Wt=1024,Yo=512;function St(o,e,t){return Math.max(e,Math.min(t,o))}function vt(o,e,t){let n=St((t-o)/(e-o),0,1);return n*n*(3-2*n)}function oi(o,e,t){return o+(e-o)*t}function qn(o,e,t,n){let a=o*t,s=10,i=0;for(let l=-1;l<=1;l++){let c=Math.floor(a)+l+.5,d=Math.floor(a)+l&1?.5:0,u=e*n+d,h=Math.floor(u)+.5-d,p=a-c,w=e*n-h,m=Math.abs(p)*.92+Math.abs(w)*.88+(p<0?.18*-p:-.08*p);m<s&&(s=m,i=p)}let r=vt(.42,.56,s);return[(1-r)*(.55+.38*St(i+.35,0,1)),r]}function ni(o){let e=Wt,t=Yo,n=o.createImageData(e,t),a=n.data;for(let s=0;s<t;s++){let i=1-s/(t-1);for(let r=0;r<e;r++){let l=r/(e-1),c,d,u;if(i>.65){let w=(i-.65)/.35;c=124-w*72,d=132-w*70,u=114-w*62}else if(i>.28){let w=(i-.28)/.37;c=208-w*84,d=206-w*74,u=190-w*76}else{let w=i/.28;c=234-(1-w)*4,d=233-(1-w)*3,u=224-(1-w)*4}let h=vt(.08,.17,l)*(1-vt(.27,.325,l))*vt(.1,.28,i)*(1-vt(.68,.86,i));if(c+=h*44,d+=h*8,u-=h*22,l>.28){let w=(l-.3)/.68*8*Math.PI*2,m=Math.pow(.5+.5*Math.cos(w+.25*Math.sin(i*9)),2.2),g=vt(.27,.34,l)*vt(.14,.42,i)*(1-.15*vt(.85,1,i)),f=m*g*.46;c*=1-f,d*=1-f*.94,u*=1-f*.9}if(l>.14){let[w,m]=qn(l,i,33,13),g=vt(.14,.26,l),f=1+(w*.09-m*.14)*g;c*=f,d*=f,u*=f}let p=(s*e+r)*4;a[p]=St(Math.round(c),0,255),a[p+1]=St(Math.round(d),0,255),a[p+2]=St(Math.round(u),0,255),a[p+3]=255}}o.putImageData(n,0,0)}function ai(o,e,t){let n=Wt;for(let a=Yo;a<n;a++)for(let s=0;s<n;s++){let i=a*n+s,r=i*4;o[r]=88,o[r+1]=94,o[r+2]=84,o[r+3]=255,e[i]=.5,t[i]=115}for(let a=528;a<=760;a++){let s=St((752-a)/216,0,1),i=Math.abs(s*2-1);for(let r=16;r<=496;r++){let l=St((r-24)/464,0,1),c=vt(.42,.62,l),d=.5+.5*Math.cos(s*18*Math.PI*2),u=.5+.5*Math.cos(s*36*Math.PI*2),h=d*(1-c*.56)+u*c*.56,p=Math.pow(h,2.35),w=.92+.08*Math.cos(l*46*Math.PI*2),m=.024*Math.sin(s*Math.PI*3)+.011*Math.sin(s*23),g=(l+m-.05)/.84*8*Math.PI*2,f=Math.pow(.5+.5*Math.cos(g),2.15),y=vt(.03,.12,l)*(1-vt(.84,.96,l)),b=f*y,M=104+p*72*w-i*8,S=110+p*66*w-i*6,P=96+p*48*w-i*6,T=b*(.68+.14*p);M=M*(1-T)+22*T,S=S*(1-T)+26*T,P=P*(1-T)+23*T;let A=1-vt(0,.15,l);M=M*(1-A*.45)+74*A*.45,S=S*(1-A*.45)+80*A*.45,P=P*(1-A*.45)+68*A*.45;let k=vt(.77,.98,l);M=M*(1-k*.72)+196*k*.72,S=S*(1-k*.72)+78*k*.72,P=P*(1-k*.72)+68*k*.72;let E=a*n+r,L=E*4;o[L]=St(Math.round(M),0,255),o[L+1]=St(Math.round(S),0,255),o[L+2]=St(Math.round(P),0,255),o[L+3]=255,e[E]=.38+p*.5*w*(1-.3*l)-b*.04,t[E]=Math.round(St(118-p*56,42,158))}}for(let a=528;a<=760;a++){let s=St((752-a)/216,0,1);for(let i=528;i<=1008;i++){let r=St((i-536)/464,0,1),l=r<.58?27:34,c=r-s*(r<.58?.05:.09),d=Math.pow(.5+.5*Math.cos(c*l*Math.PI*2),2.4),u=1-vt(0,.28,s),h=98+d*74-u*38,p=106+d*68-u*36,w=92+d*50-u*32,m=r<.45?5.5:9,g=(r*m-s*2.7)*Math.PI*2,f=Math.pow(.5+.5*Math.cos(g),2.2),y=oi(.3,.66,vt(.34,.65,r))*(1-s*.22);h=h*(1-f*y)+24*f*y,p=p*(1-f*y)+29*f*y,w=w*(1-f*y)+25*f*y;let b=vt(.76,.97,s);h=h*(1-b*.72)+198*b*.72,p=p*(1-b*.72)+82*b*.72,w=w*(1-b*.72)+70*b*.72;let M=a*n+i,S=M*4;o[S]=St(Math.round(h),0,255),o[S+1]=St(Math.round(p),0,255),o[S+2]=St(Math.round(w),0,255),o[S+3]=255,e[M]=.38+d*.52*(1-.28*s),t[M]=Math.round(St(116-d*54,44,158))}}for(let a=784;a<=1008;a++){let s=St((1e3-a)/208,0,1);for(let i=16;i<=496;i++){let r=St((i-24)/464,0,1),l=Math.pow(.5+.5*Math.cos(s*14*Math.PI*2),2.6),c=1-vt(0,.1,s),d=1-vt(0,.14,r),u=86+l*78+c*68+d*42,h=94+l*72+c*62+d*24,p=86+l*56+c*48+d*8,w=vt(.68,1,r)*.18;u*=1-w,h*=1-w,p*=1-w;let m=a*n+i,g=m*4;o[g]=St(Math.round(u),0,255),o[g+1]=St(Math.round(h),0,255),o[g+2]=St(Math.round(p),0,255),o[g+3]=255,e[m]=.42+(l*.42+c*.3)*(1-.35*r),t[m]=Math.round(St(92-l*42-c*28,34,128))}}for(let a=784;a<=1008;a++){let s=(896-a)/98;for(let i=528;i<=1008;i++){let r=(i-768)/98,l=Math.sqrt(r*r+s*s),c=Math.atan2(s,r),d,u,h;if(l<.44){let m=1-l/.44;d=4+m*3,u=7+m*5,h=11+m*8}else if(l<.53){let m=Math.sin((l-.44)/.09*Math.PI);d=222+m*32,u=178+m*40,h=68+m*26}else if(l<.85){let m=(l-.53)/.32,g=.5+.5*Math.sin(c*40+Math.sin(c*7)*1.4)*(.65+.35*Math.cos(c*19)),f=1-.36*vt(.05,.85,s);d=(208-m*58+g*28)*f,u=(158-m*48+g*22)*f,h=(68-m*22+g*10)*f}else{let m=St((l-.85)/.15,0,1);d=72-m*18,u=78-m*18,h=68-m*16}let p=a*n+i,w=p*4;o[w]=St(Math.round(d),0,255),o[w+1]=St(Math.round(u),0,255),o[w+2]=St(Math.round(h),0,255),o[w+3]=255,e[p]=.5,t[p]=l<.92?6:68}}}function si(o,e,t){let n=e*t,a=new Uint8Array(n),s=new Uint8Array(n);for(let c=0;c<n;c++){let d=c*4,u=o[d],h=o[d+1],p=o[d+2],w=o[d+3]<200||u>150&&p>130&&h<115&&u-h>55&&p-h>45,m=p-h>20&&u-h>26&&p>u*.56||p>h+30&&u>h+20;w&&(s[c]=1),a[c]=w||m?0:1}for(let c=0;c<t;c++)for(let d=0;d<e;d++)if(s[c*e+d])for(let u=-2;u<=2;u++){let h=c+u;if(!(h<0||h>=t))for(let p=-2;p<=2;p++){let w=d+p;w<0||w>=e||(a[h*e+w]=0)}}let i=new Uint8Array(n),r=new Uint8ClampedArray(n*3),l=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];for(let c=0;c<28;c++){let d=0;i.set(a);for(let u=0;u<t;u++)for(let h=0;h<e;h++){let p=u*e+h;if(a[p])continue;let w=0,m=0,g=0,f=0;for(let y=0;y<8;y++){let b=h+l[y][0],M=u+l[y][1];if(b<0||b>=e||M<0||M>=t)continue;let S=M*e+b;if(a[S]){let P=S*4;w+=o[P],m+=o[P+1],g+=o[P+2],f++}}f>0?(i[p]=1,r[p*3]=Math.round(w/f),r[p*3+1]=Math.round(m/f),r[p*3+2]=Math.round(g/f)):d++}for(let u=0;u<n;u++)if(!a[u]&&i[u]){let h=u*4;o[h]=r[u*3],o[h+1]=r[u*3+1],o[h+2]=r[u*3+2],o[h+3]=255,a[u]=1}if(d===0)break}for(let c=0;c<t;c++){let d=c/(t-1),u=1-d;for(let h=0;h<e;h++){let p=h/(e-1),w=(c*e+h)*4,m=o[w],g=o[w+1],f=o[w+2],y=p<.09?g+6+Math.max(0,m-g)*.14:g+14+Math.max(0,m-g)*.22;if(f>y&&(f=Math.round(y)),p<.088){let B=1-vt(.032,.088,p),j,ae,he;if(d<.5){let D=d/.5;j=64+D*48,ae=72+D*46,he=62+D*38}else{let D=(d-.5)/.5;j=126+D*78,ae=124+D*76,he=112+D*72}let ie=Math.exp(-Math.pow((d-.53)/.026,2))*(1-vt(0,.072,p));j*=1-.55*ie,ae*=1-.55*ie,he*=1-.55*ie;let Ke=Math.max(0,m-g-16);m-=Ke*.65*(1-vt(.04,.088,p)),m=Math.round(m*(1-B*.88)+j*B*.88),g=Math.round(g*(1-B*.88)+ae*B*.88),f=Math.round(f*(1-B*.88)+he*B*.88)}let b=(p-.074)/.0065,M=(d-.3)/.028,S=Math.sqrt(b*b+M*M);if(S<1.6){let B=vt(.95,.25,S),j=Math.exp(-Math.pow(S-1.12,2)/.14)*.22;m=Math.round((m+j*40)*(1-B*.68)+26*B*.68),g=Math.round((g+j*38)*(1-B*.68)+30*B*.68),f=Math.round((f+j*26)*(1-B*.68)+26*B*.68)}let P=(p-.129)/.035,T=(d-.312)/.158,A=Math.sqrt(P*P+T*T);if(A<1.12){let B=96-(1-d)*18,j=100-(1-d)*16,ae=80-(1-d)*14,he=vt(.88,.35,A)*.42,ie=B*(1-he),Ke=j*(1-he),D=ae*(1-he),_=vt(1.12,.52,A);m=Math.round(m*(1-_)+ie*_),g=Math.round(g*(1-_)+Ke*_),f=Math.round(f*(1-_)+D*_)}let k=Math.sin((u-.5)*Math.PI),E=.206-.038*Math.pow(Math.max(0,-k),1.25),L=Math.exp(-Math.pow((p-E)/.0055,2))*vt(.2,.36,u)*(1-vt(.62,.74,u));m+=L*24,g+=L*18,f+=L*6;let I=(p-.298)/.017,V=(d-.35)/.075,O=I*I+V*V;if(O<1.2){let B=vt(1.1,.2,Math.sqrt(O))*.48;m=Math.round(m*(1-B)+28*B),g=Math.round(g*(1-B)+36*B),f=Math.round(f*(1-B)+34*B)}if(d<.055){let B=(1-d/.055)*.48;m=Math.round(m*(1-B)+56*B),g=Math.round(g*(1-B)+62*B),f=Math.round(f*(1-B)+54*B)}else if(d>.84){let B=vt(.84,.99,d)*.74*vt(.05,.22,p);m=Math.round(m*(1-B)+232*B),g=Math.round(g*(1-B)+231*B),f=Math.round(f*(1-B)+222*B)}o[w]=St(m,0,255),o[w+1]=St(g,0,255),o[w+2]=St(f,0,255),o[w+3]=255}}}function hs(o,e,t){let n=Wt,a=Yo,s=new Float32Array(n*a);for(let i=0;i<n*a;i++){let r=i*4;s[i]=(.299*o[r]+.587*o[r+1]+.114*o[r+2])/255}for(let i=0;i<a;i++){let r=i/(a-1),l=1-r,c=Math.max(0,i-2),d=Math.min(a-1,i+2);for(let u=0;u<n;u++){let h=u/(n-1),p=Math.max(0,u-2),w=Math.min(n-1,u+2),m=i*n+u,g=.25*(s[i*n+p]+s[i*n+w]+s[c*n+u]+s[d*n+u]),f=s[m]-g,y=0,b=0;if(h>.28){let[A,k]=qn(h,l,33,13),E=vt(.28,.34,h)*vt(.03,.14,l);y=A*E,b=k*E}else if(h>.1&&l>.22&&l<.66){let[A,k]=qn(h,l,52,22),E=vt(.1,.15,h)*(1-vt(.24,.29,h))*.58;y=A*E,b=k*E}let M=0;h>.31&&h<.78&&Math.abs(l-(.64+.04*Math.sin((h-.3)*4)))<.018?M+=Math.pow(.5+.5*Math.cos(h*33*Math.PI*2),4)*.24:h>.64&&h<.98&&Math.abs(l-.49)<.016&&(M+=Math.pow(.5+.5*Math.cos(h*33*Math.PI*2),4)*.2);let S=(h-.074)/.0065,P=(r-.3)/.028;S*S+P*P<1.2&&(M+=.32*(1-(S*S+P*P)/1.2)),e[m]=St(.5+f*.88+y*.26-b*.22-M,0,1);let T=64-(h>.16&&h<.32&&l>.18&&l<.72?1:0)*16+b*56-y*18-f*28;t[m]=Math.round(St(T,34,152))}}}function ps(o,e,t,n){let a=Wt,s=t.createImageData(a,a),i=n.createImageData(a,a),r=s.data,l=i.data,c=2.85;for(let d=0;d<a;d++){let u=d<Yo?0:Yo,h=d<Yo?Yo-1:a-1,p=Math.max(u,d-1),w=Math.min(h,d+1);for(let m=0;m<a;m++){let g=Math.max(0,m-1),f=Math.min(a-1,m+1),y=o[d*a+g],b=o[d*a+f],M=o[p*a+m],S=o[w*a+m],P=(y-b)*c,T=(M-S)*c,A=1,k=1/Math.sqrt(P*P+T*T+A*A),E=d*a+m,L=E*4;r[L]=Math.round((P*k*.5+.5)*255),r[L+1]=Math.round((T*k*.5+.5)*255),r[L+2]=Math.round((A*k*.5+.5)*255),r[L+3]=255;let I=e[E];l[L]=I,l[L+1]=I,l[L+2]=I,l[L+3]=255}}t.putImageData(s,0,0),n.putImageData(i,0,0)}function ii(){if(typeof document>"u"){let w=new x0(new Uint8Array([200,205,195,255]),1,1);return w.needsUpdate=!0,{albedoMap:w,normalMap:w,roughnessMap:w,dispose(){w.dispose()}}}let o=document.createElement("canvas");o.width=Wt,o.height=Wt;let e=o.getContext("2d",{willReadFrequently:!0}),t=document.createElement("canvas");t.width=Wt,t.height=Wt;let n=t.getContext("2d"),a=document.createElement("canvas");a.width=Wt,a.height=Wt;let s=a.getContext("2d"),i=new Float32Array(Wt*Wt),r=new Uint8Array(Wt*Wt);ni(e);let l=e.getImageData(0,0,Wt,Wt);ai(l.data,i,r),hs(l.data,i,r),e.putImageData(l,0,0),ps(i,r,n,s);let c=new ko(o);c.colorSpace=po,c.anisotropy=8,c.wrapS=Jo,c.wrapT=Jo;let d=new ko(t);d.anisotropy=8,d.wrapS=Jo,d.wrapT=Jo;let u=new ko(a);u.anisotropy=4,u.wrapS=Jo,u.wrapT=Jo;let h=!1,p=new Image;return p.decoding="async",p.onload=()=>{if(h)return;let w=document.createElement("canvas");w.width=Wt,w.height=Yo;let m=w.getContext("2d",{willReadFrequently:!0});if(!m)return;m.drawImage(p,0,0,Wt,Yo);let g=m.getImageData(0,0,Wt,Yo);si(g.data,Wt,Yo);let f=e.getImageData(0,0,Wt,Wt);f.data.set(g.data,0),e.putImageData(f,0,0),hs(f.data,i,r),ps(i,r,n,s),c.needsUpdate=!0,d.needsUpdate=!0,u.needsUpdate=!0},p.src=ti,{albedoMap:c,normalMap:d,roughnessMap:u,dispose(){h=!0,c.dispose(),d.dispose(),u.dispose()}}}var ms=`
attribute float aBodyU;
attribute float aPart;
attribute vec4 aSwimParams;   // x: phase, y: freq, z: amp, w: bend
attribute vec4 aStateParams;  // x: vitality, y: stress, z: pallor, w: eyeCloud
attribute vec3 aBreathParams; // x: gillPhase, y: gulpAmp, z: dorsalFlare
attribute vec4 aFishTraits;   // x: hueShift, y: barContrast, z: scullPhase, w: finFlush
uniform float uSwimTime;
`,ri=`
{
  float vitN = aStateParams.x;
  if (vitN > 0.0001 && aPart < 0.5) {
    float uN = aBodyU;
    float envN = 0.03 + 0.97 * pow(max(0.0, (uN - 0.10) / 0.90), 2.05);
    float dWaveDu = -6.85 * cos(aSwimParams.x - 6.85 * uN);
    float slopeZ = (aSwimParams.z * vitN * envN * dWaveDu) / (-${i0.toFixed(4)});
    slopeZ = clamp(slopeZ, -0.45, 0.45);
    objectNormal = normalize(vec3(
      objectNormal.x - objectNormal.z * slopeZ,
      objectNormal.y,
      objectNormal.z + objectNormal.x * slopeZ
    ));
  }
}
`,fs=`
{
  float vit = aStateParams.x;
  if (vit > 0.0001) {
    float u = aBodyU;
    float phase = aSwimParams.x;
    float freq = aSwimParams.y;
    float amp = aSwimParams.z * vit;
    float bend = aSwimParams.w * vit;
    float gillPhase = aBreathParams.x;
    float gulpAmp = aBreathParams.y * vit;
    float dorsalFlare = aBreathParams.z;
    float scullPhase = aFishTraits.z;

    // Reactive Dorsal Spine Flare (aPart == 1) & subtle Anal co-flare (aPart == 4)
    // Erects spines boldly on turns, feeding strikes & hover displays; streamlines during glides!
    if (aPart > 0.5 && aPart < 1.5) {
      float hDist = max(0.0, transformed.y - 0.042);
      float flareDelta = (dorsalFlare - 0.48) * vit;
      transformed.y += hDist * flareDelta * 0.36;
      transformed.x += hDist * flareDelta * 0.16;
    } else if (aPart > 3.5 && aPart < 4.5) {
      float vDist = max(0.0, -transformed.y - 0.040);
      float flareDelta = (dorsalFlare - 0.48) * vit;
      transformed.y -= vDist * flareDelta * 0.20;
    }

    // Subcarangiform muscular S-wave undulation (driven by burst-and-glide amp in school.ts)
    float headYaw = 0.032 * (1.0 - smoothstep(0.0, 0.20, u));
    float bodyEnv = headYaw + 0.968 * pow(max(0.0, (u - 0.10) / 0.90), 2.08);
    float wave = sin(phase - 6.85 * u);
    transformed.z += amp * bodyEnv * wave;

    // Smooth body C-bend during turns + subtle anterior counter-steer
    transformed.z += bend * u * u * ${i0.toFixed(4)};
    transformed.z -= bend * (1.0 - u) * (1.0 - u) * 0.012;

    // Soft-rayed trailing flutter on Dorsal (1), Caudal (2), and Anal/Pelvic (4) fins
    if (aPart > 0.5 && aPart < 2.5) {
      float finFlex = smoothstep(0.76, 1.01, u) * 0.0058 + max(0.0, abs(transformed.y) - 0.042) * 0.095;
      transformed.z += sin(phase * 1.15 - 9.2 * u) * finFlex * vit;
    } else if (aPart > 3.5 && aPart < 4.5) {
      float ventFlex = max(0.0, -transformed.y - 0.038) * 0.088;
      transformed.z += sin(phase * 1.1 - 8.4 * u + 0.8) * ventFlex * vit;
    }

    // Pectoral fin sculling / rowing (aPart == 3): active hovering scull at low speed, sleek tuck at burst
    if (aPart > 2.5 && aPart < 3.5) {
      float side = sign(transformed.z);
      float pecSpan = clamp((u - 0.256) / 0.192, 0.0, 1.0);
      float hoverBoost = mix(1.32, 0.58, clamp((freq - 1.1) / 3.2, 0.0, 1.0));
      float scullArg = uSwimTime * (10.8 + 2.3 * freq) + scullPhase + side * 0.48;
      float rowSweep = sin(scullArg) * (0.0078 + 0.0068 * vit) * hoverBoost * vit * pecSpan;
      float feather = cos(scullArg) * 0.0054 * hoverBoost * vit * pecSpan;
      transformed.z += side * rowSweep;
      transformed.y += feather;
      transformed.x += rowSweep * 0.36;
    }

    // Operculum gill-cover respiratory abduction/adduction (aPart == 5), hinged anteriorly at u=0.172
    if (aPart > 4.5 && aPart < 5.5) {
      float side = sign(transformed.z);
      float hinge = smoothstep(.172,.229,u) * (1.0-smoothstep(.236,.264,u));
      hinge *= 1.0 - smoothstep(.008,.031,abs(position.y+.007));
      float respWave = pow(0.5 + 0.5 * sin(gillPhase), 1.35);
      float gillFlare = respWave * (0.0026 + gulpAmp * 0.0040) * hinge * vit;
      transformed.z += side * gillFlare;
    }

    // Crisp lower jaw strike snap & hypoxic piping (aPart == 6), hinged cleanly at u=0.090
    if (aPart > 5.5 && aPart < 6.5 && gulpAmp > 0.005) {
      float jawHinge = clamp((0.090 - u) / 0.090, 0.0, 1.0);
      float osc = mix(0.5 + 0.5 * sin(uSwimTime * 17.5 + phase * 0.7), 1.0, smoothstep(0.65, 0.95, gulpAmp));
      float jaw = osc * gulpAmp * jawHinge;
      transformed.y -= jaw * 0.0108;
      transformed.x += jaw * 0.0032;
    }
  }
}
`;function li(o){let e={uSwimTime:{value:0}},t=ii(),n=new Do({map:t.albedoMap,normalMap:t.normalMap,normalScale:new Qt(.74,.74),roughnessMap:t.roughnessMap,shadowSide:Zt,vertexColors:!0,roughness:.76,metalness:.08,clearcoat:.66,clearcoatRoughness:.16,iridescence:.38,iridescenceIOR:1.38,iridescenceThicknessRange:[180,460]});n.onBeforeCompile=s=>{s.uniforms.uSwimTime=e.uSwimTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${ms}
varying float vBodyU;
varying float vPart;
varying float vGill;
varying float vStress;
varying float vPallor;
varying float vEyeCloud;
varying float vLensVisibility;
varying vec4 vTraits;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${ri}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBodyU = aBodyU;
// Jaw and gill vertices share the body mesh. Interpolating their IDs across
// a triangle would classify the intermediate pixels as fins.
vPart = (aPart > 4.5 && aPart < 6.5) ? 0.0 : aPart;
vGill = aPart == 5.0 ? 1.0 : 0.0;
vStress = aStateParams.y;
vPallor = aStateParams.z;
vEyeCloud = aStateParams.w;
vTraits = aFishTraits;
// Fade the entire fish when the underwater lens crosses its body, without changing its behaviour.
vLensVisibility = 1.0;
#ifdef USE_INSTANCING
  mat4 fishToView = modelViewMatrix * instanceMatrix;
  vec3 axis = fishToView[0].xyz;
  vec3 center = fishToView[3].xyz;
  float nearest = clamp(-dot(center, axis) / max(dot(axis, axis), .001), -.16, .125);
  vLensVisibility = smoothstep(.105, .185, length(center + nearest * axis));
#endif
${fs}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vBodyU;
varying float vPart;
varying float vGill;
varying float vStress;
varying float vPallor;
varying float vEyeCloud;
varying float vLensVisibility;
varying vec4 vTraits;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  if (vLensVisibility < .999) {
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    if (grain >= vLensVisibility) discard;
  }
  float hueShift = vTraits.x;
  float barContrast = vTraits.y;
  float finFlush = vTraits.w;

  // Body & Operculum physiological coloration + per-fish natural variation
  if (vPart < 0.5) {
    vec3 morphTint = mix(vec3(0.95, 1.01, 1.03), vec3(1.06, 0.99, 0.92), 0.5 + 0.5 * hueShift);
    diffuseColor.rgb *= morphTint * 1.16;

    // Stress- & trait-modulated Nile tilapia vertical flank barring
    float barPhase = ((vBodyU - 0.24) / 0.544) * 8.0 * 6.2831853 + hueShift * 0.25;
    float barWave = pow(0.5 + 0.5 * cos(barPhase), 2.3);
    float flankMask = smoothstep(0.22, 0.28, vBodyU) * smoothstep(0.80, 0.74, vBodyU);
    float extraBar = mix(0.08 * (barContrast - 0.75), 0.48 * barContrast, vStress) * flankMask * (1.0 - vPallor * 0.8);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.042, 0.052, 0.045), clamp(barWave * extraBar, 0.0, 0.65));

    diffuseColor.rgb *= mix(vec3(1.0), vec3(1.08, .96, .91), vGill * .5 * finFlush * (1.-vPallor));

    diffuseColor.rgb *= mix(1.0, 0.74, vStress * (1.0 - vPallor));
  }

  // Fin vibrancy & per-fish rosy margin modulation (aPart in 1..4)
  if (vPart > 0.5 && vPart < 4.5) {
    vec3 finTint = mix(vec3(0.95, 0.98, 0.97), vec3(1.06, 0.95, 0.92), clamp((finFlush - 0.75) / 0.55, 0.0, 1.0));
    diffuseColor.rgb *= finTint;
    diffuseColor.rgb *= mix(1.0, 0.80, vStress * (1.0 - vPallor));
  }

  // Post-mortem corneal cataract clouding on eyes (aPart == 7)
  if (vPart > 6.5) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.64, 0.63), vEyeCloud * 0.62);
  }

  // Mortality pallor: subtly blanch scales & fins as fish dies while preserving natural scale texture
  if (vPallor > 0.005 && vPart < 6.5) {
    float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    vec3 pale = mix(vec3(lum), vec3(0.58, 0.62, 0.59), 0.24);
    diffuseColor.rgb = mix(diffuseColor.rgb, pale, vPallor * 0.62);
  }
}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{
  float ndv = saturate(dot(geometryNormal, geometryViewDir));
  float rim = 1.0 - ndv;

  if (vPart > 6.5) {
    vec3 mirror = reflect(-geometryViewDir,geometryNormal);
    float key = pow(saturate(dot(mirror,normalize(vec3(-.48,.68,.75)))),48.);
    float fill = pow(saturate(dot(mirror,normalize(vec3(.65,.27,.67)))),80.);
    reflectedLight.indirectSpecular += (vec3(.85,.97,1.0)*key + vec3(.46,.33,.16)*fill
      + vec3(.036,.066,.084)*rim*rim) * (1.0-vEyeCloud);
  }
  // Delicate translucent fin-ray membrane transmission + crisp ray rim catchlight (zero chalky washout!)
  if (vPart > 0.5 && vPart < 4.5) {
    float lumFin = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    float rayMask = smoothstep(0.08, 0.28, lumFin);
    float isPectoral = (vPart > 2.5 && vPart < 3.5) ? 1.0 : 0.0;

    // Attenuate flat front-lit diffuse on thin inter-ray membrane so it reads as glassy & water-backed
    reflectedLight.directDiffuse *= mix(0.68 - 0.20 * isPectoral, 1.12, rayMask);
    reflectedLight.indirectDiffuse *= mix(0.72 - 0.22 * isPectoral, 1.02, rayMask);

    // Warm sun-transmitted subsurface glow along grazing edges & ruby margins
    vec3 transGlow = diffuseColor.rgb * vec3(1.18, 1.08, 0.92) * pow(rim, 1.85) * (0.28 + 0.24 * isPectoral);
    reflectedLight.indirectDiffuse += transGlow * (1.0 - vPallor * 0.65);

    // Crisp specular rim catchlight on individual fin rays so fins pop in Dark & Light modes
    reflectedLight.indirectSpecular += vec3(0.045, 0.058, 0.060) * pow(rim, 2.8) * (0.4 + 0.6 * rayMask);
  } else if (vPart < 6.5 && vPallor < 0.85) {
    // Living wet-mucus specular rim catchlight & guanine scale / rosy-bronze operculum iridescence
    float fres = pow(rim, 2.65);
    vec3 iridCol = mix(vec3(.036,.056,.054),vec3(.068,.042,.024),vGill);
    reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.28,.31,.34);
    reflectedLight.indirectSpecular += iridCol * fres * (1.0 - vPallor * 0.85) * (1.0 - vStress * 0.35);
  }
}`)},Io(n,o,"tilapia");let a=new Cn({depthPacking:Mn,side:Zt});return a.customProgramCacheKey=()=>"aq-tilapia-depth-v2",a.onBeforeCompile=s=>{s.uniforms.uSwimTime=e.uSwimTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${ms}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${fs}`)},{material:n,depthMaterial:a,uniforms:e,dispose(){t.dispose(),n.dispose(),a.dispose()}}}function vs(o){let e=Math.max(0,Math.min(1,o));return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function xt(o,e,t){return Math.max(e,Math.min(t,o))}function D0(o){for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;return o}function ci(o){let e=ht.physiology.fish_count,t=Qs(),n=li(o),a=new Float32Array(e*4),s=new Float32Array(e*4),i=new Float32Array(e*3),r=new Float32Array(e*4),l=new F0(a,4),c=new F0(s,4),d=new F0(i,3),u=new F0(r,4);l.setUsage(Oo),c.setUsage(Oo),d.setUsage(Oo),t.setAttribute("aSwimParams",l),t.setAttribute("aStateParams",c),t.setAttribute("aBreathParams",d),t.setAttribute("aFishTraits",u);let h=new io(t,n.material,e);
let density=window.aqProfile.mesh;
function detailChanged(){
 if(density===window.aqProfile.mesh)return;
 const next=Qs();
 for(const key of ['aSwimParams','aStateParams','aBreathParams','aFishTraits'])next.setAttribute(key,t.getAttribute(key));
 const old=t;h.geometry=t=next;density=window.aqProfile.mesh;old.dispose();
}
window.addEventListener("aq:quality",detailChanged);
h.customDepthMaterial=n.depthMaterial,h.castShadow=!0,h.receiveShadow=!0,h.layers.set(Fe),h.frustumCulled=!1;let p=new _a(.11,.125,24);p.rotateX(-Math.PI/2);let w=new Wo({color:"#F59E0B",transparent:!0,opacity:.72,side:Zt,depthWrite:!1}),m=new io(p,w,e);m.layers.set(Fe),m.visible=!1,m.frustumCulled=!1;let g=7711,f=()=>(g=g*1664525+1013904223>>>0,g/4294967296),y=Math.max(1,Math.ceil(Math.sqrt(e*(mt/Xe)))),b=Math.max(1,Math.ceil(e/y)),M=mt-.42,S=Xe-.3,P=[];for(let D=0;D<e;D++){let _=f()*Math.PI*2,se=.27,R=D%y,pe=Math.floor(D/y),oe=2*M/y,we=2*S/b,Z=-M+(R+.5)*oe+(f()-.5)*oe*.4,U=-S+(pe+.5)*we+(f()-.5)*we*.4,G=ye*(.28+f()*.44),be=.84+f()*.34,Q=(f()-.5)*2,le=.76+f()*.54,Ne=f()*Math.PI*2,Ve=.75+f()*.53,v=D*4;r[v]=Q,r[v+1]=le,r[v+2]=Ne,r[v+3]=Ve,s[v]=1,s[v+1]=0,s[v+2]=0,s[v+3]=0,P.push({id:D,scale:be,cruiseMult:.88+f()*.26,depthPref:f(),burstFreq:.46+f()*.24,burstPhase:f()*Math.PI*2,burstFactor:.85,pos:new C(Z,G,U),vel:new C(Math.cos(_)*se,0,-Math.sin(_)*se),yaw:_,pitch:0,roll:0,prevPos:new C(Z,G,U),prevYaw:_,prevPitch:0,prevRoll:0,prevSwimPhase:0,prevBend:0,rollVel:0,yawRate:0,state:"Healthy",stateEnteredAt:-10,swimPhase:f()*Math.PI*2,gillPhase:f()*Math.PI*2,vitality:1,stressVisual:0,pallor:0,eyeCloud:0,gulpAmp:0,dorsalFlare:.48,bend:0,dartTimer:1.5+f()*2.5,dartBurstLeft:0,gulpTimer:1+f()*2,gulpActiveLeft:0,strikeSnapLeft:0,forageTimer:2+D*.85+f()*4,forageActiveLeft:0,forageObsIdx:-1,wanderSeed:f()*100,deathStage:"none",stageTime:0,ascentDuration:4.2+f()*1.8,reviveDelay:0,reviveStartRoll:0,reviveStartPallor:0,reviveStartEyeCloud:0})}u.needsUpdate=!0,c.needsUpdate=!0;function T(D){D.prevPos.copy(D.pos),D.prevYaw=D.yaw,D.prevPitch=D.pitch,D.prevRoll=D.roll,D.prevSwimPhase=D.swimPhase,D.prevBend=D.bend}for(let D of P)T(D);let A=new C,k=new C,E=new C,L=new C,I=new C,V=new C,O=new C,B=new C,j=new mo,ae=new G0(0,0,0,"YZX"),he=new C,ie=new Array(e).fill(!0);function Ke(D,_,se){if(D.state==="Dead"||D.state==="Moribund")return D.state;let R=ht.physiology.behavior,pe=se-D.stateEnteredAt>=R.min_dwell_s,oe=D.state==="Hypoxic"?_.dissolved_oxygen<=R.hypoxic_exit:_.dissolved_oxygen<R.hypoxic_enter,we=D.state==="Stressed"?_.temperature>=R.temp_exit:_.temperature>R.temp_enter,Z=D.state==="Stressed"?_.ph<R.ph_low+R.ph_margin||_.ph>R.ph_high-R.ph_margin:_.ph<R.ph_low||_.ph>R.ph_high,U=we||Z,G=D.state==="Lethargic"?_.turbidity>=R.lethargic_exit:_.turbidity>R.lethargic_enter,be="Healthy";if(oe?be="Hypoxic":U?be="Stressed":G&&(be="Lethargic"),be===D.state)return D.state;let Q={Healthy:0,Lethargic:1,Stressed:2,Hypoxic:3,Moribund:4,Dead:5};return(Q[be]>Q[D.state]||pe)&&(D.state=be,D.stateEnteredAt=se),D.state}return{mesh:h,diagMesh:m,triggerDeath(D){let _=P[D];!_||_.state==="Dead"||_.state==="Moribund"||(_.state="Moribund",_.deathStage="equilibrium",_.stageTime=0,_.forageActiveLeft=0,_.forageObsIdx=-1,_.strikeSnapLeft=0,_.rollVel=0)},reviveAll(){for(let D=0;D<e;D++){let _=P[D];(_.state==="Dead"||_.state==="Moribund")&&_.deathStage!=="equilibrium"?(_.deathStage="reviving",_.stageTime=0,_.reviveDelay=D/e*.85,_.reviveStartRoll=_.roll,_.reviveStartPallor=_.pallor,_.reviveStartEyeCloud=_.eyeCloud,_.state="Healthy"):(_.deathStage="none",_.state="Healthy",_.pallor=0,_.eyeCloud=0,_.vitality=1,_.roll=0,_.pitch=0,_.reviveStartRoll=0,_.reviveStartPallor=0,_.reviveStartEyeCloud=0),_.stateEnteredAt=-10,_.forageActiveLeft=0,_.forageObsIdx=-1,_.strikeSnapLeft=0,_.rollVel=0}},setDiagnosticsVisible(D){m.visible=D},stepBoids(D,_,se,R,pe,oe,we,Z,U){for(let Ve=0;Ve<e;Ve++)T(P[Ve]);let G=.72*(1-.56*(se.turbidity/100)),be=.24,Q=mt-.16,le=Xe-.16,Ne=!1;if(Z){for(let Ve=0;Ve<Z.length;Ve++)if(Z[Ve].active){Ne=!0;break}}for(let Ve=0;Ve<e;Ve++){let v=P[Ve];if(v.deathStage==="reviving"){if(v.stageTime+=D,v.stageTime<v.reviveDelay){let $e=oe(v.pos.x,v.pos.z,_);v.pos.y=$e-.022;continue}let J=v.stageTime-v.reviveDelay,Be=vs(J/1.2),We=Math.max(0,1-J/1.2);v.roll=v.reviveStartRoll*(1-Be),v.rollVel=0,v.pallor=v.reviveStartPallor*We,v.eyeCloud=v.reviveStartEyeCloud*We,v.vitality=Math.min(1,J/1),v.dorsalFlare=.55,v.swimPhase+=D*(2.5+2*Be)*Math.PI*2,v.pos.y+=(ye*.48-v.pos.y)*Math.min(1,D*1.8),v.pitch=-.25*(1-Be),J>=1.25&&(v.deathStage="none",v.roll=0,v.pallor=0,v.eyeCloud=0,v.vitality=1,v.vel.set(Math.cos(v.yaw)*.28,0,-Math.sin(v.yaw)*.28));continue}if(v.state==="Moribund"||v.state==="Dead"){if(v.deathStage==="floating"){v.vel.set(0,0,0),v.yawRate=0,v.rollVel=0,v.pos.x=xt(v.pos.x,-Q+.05,Q-.05),v.pos.z=xt(v.pos.z,-le+.05,le-.05),v.pos.y=ye-.014,v.roll=Math.PI,v.pitch=0,v.vitality=0,v.burstFactor=0,v.bend=0,v.gulpAmp=0,v.dorsalFlare=.48,v.pallor=1,v.eyeCloud=1;continue}if(v.stageTime+=D,v.gulpAmp=Math.max(0,v.gulpAmp-D*2),v.rollVel=0,v.deathStage==="equilibrium"){let J=Math.min(1,v.stageTime/2.5);v.vel.multiplyScalar(Math.exp(-D*1.6)),v.pos.addScaledVector(v.vel,D),v.vitality=.3*(1-.5*J),v.burstFactor=.8;let Be=Math.sin(_*19+v.id*3.1)>.7?1.8:.4;v.swimPhase+=D*Be*Math.PI*2;let We=10+30*J;v.roll=Math.sin(_*4.5+v.id)*(We*Math.PI/180),v.pallor=.3*J,v.stageTime>=2.5&&(v.deathStage="rollover",v.stageTime=0)}else if(v.deathStage==="rollover"){let J=Math.min(1,v.stageTime/1.8),Be=vs(J);v.roll=v.roll*(1-Be)+Math.PI*Be,v.pitch*=1-Be,v.vel.multiplyScalar(Math.exp(-D*3)),v.pos.addScaledVector(v.vel,D),v.vitality=.08*(1-J),v.pallor=.3+.25*J,v.eyeCloud=.35*J,v.stageTime>=1.8&&(v.deathStage="ascent",v.stageTime=0,v.roll=Math.PI,v.pitch=0)}else if(v.deathStage==="ascent"){let J=Math.min(1,v.stageTime/v.ascentDuration),Be=ye-.014,We=Math.max(.06,(Be-v.pos.y)/Math.max(.35,v.ascentDuration-v.stageTime));if(v.pos.y=Math.min(Be,v.pos.y+Math.min(.12,We)*D),v.vel.set(0,0,0),v.yawRate=0,v.roll=Math.PI,v.pitch=0,v.vitality=0,v.burstFactor=0,v.bend=0,v.gulpAmp=0,v.pallor=Math.min(1,.55+.45*J),v.eyeCloud=Math.min(1,.35+.65*J),v.pos.y>=Be-.004||J>=1){v.deathStage="floating",v.state="Dead",v.pos.y=Be,v.vel.set(0,0,0),v.yawRate=0,v.roll=Math.PI,v.pitch=0,v.vitality=0,v.burstFactor=0,v.bend=0,v.gulpAmp=0,v.pallor=1,v.eyeCloud=1;continue}}v.pos.x=xt(v.pos.x,-Q,Q),v.pos.z=xt(v.pos.z,-le,le),v.pos.y=xt(v.pos.y,.09,ye-.014);continue}v.pallor=0,v.eyeCloud=0;let He=Ke(v,se,_);v.burstPhase=(v.burstPhase+D*v.burstFreq*Math.PI*2)%(Math.PI*2);let De=.5+.5*Math.sin(v.burstPhase+.35*Math.sin(v.burstPhase)),ve=.44+.84*Math.pow(De,1.25),z=.25,te=.68,X=.28*v.cruiseMult*(.84+.26*ve),me=.33,Ue=.64,ne=!1,ue=!1;if(v.strikeSnapLeft>0&&(v.strikeSnapLeft=Math.max(0,v.strikeSnapLeft-D)),He==="Stressed"){if(v.forageActiveLeft=0,z=.56,te=.72,me=.26,Ue=.36,v.dartTimer-=D,v.dartTimer<=0){v.dartTimer=1.5+(Math.sin(_*3.7+v.wanderSeed)+1)*1.25,v.dartBurstLeft=.45;let J=(Math.sin(_*17.3+v.id*5.1)>0?1:-1)*.9;v.vel.applyAxisAngle(mo.DEFAULT_UP,J)}v.dartBurstLeft>0?(v.dartBurstLeft-=D,X=.56,ve=1.38):(X=.14,ve=.55),v.strikeSnapLeft<=0&&(v.gulpAmp=Math.max(.12,v.gulpAmp-D*2.5))}else if(He==="Lethargic")v.forageActiveLeft=0,z=.26,te=.44,X=.125,ve=.52+.28*De,me=.22,Ue=.35,v.strikeSnapLeft<=0&&(v.gulpAmp=Math.max(0,v.gulpAmp-D*3));else if(He==="Hypoxic"){if(v.forageActiveLeft=0,z=(ye-.052)/ye,te=(ye-.032)/ye,X=.095,ve=.6,me=.18,Ue=.28,v.gulpTimer-=D,v.gulpTimer<=0&&v.pos.y>ye-.15){v.gulpTimer=1.35+(Math.sin(_*2.1+v.id*1.9)+1)*.7,v.gulpActiveLeft=.6;let J=v.pos.x+Math.cos(v.yaw)*.12*v.scale,Be=v.pos.z-Math.sin(v.yaw)*.12*v.scale;we(J,Be,.74)}v.gulpActiveLeft>0?(v.gulpActiveLeft-=D,v.gulpAmp=Math.min(1,v.gulpAmp+D*5.5)):v.gulpAmp=Math.max(.32,v.gulpAmp-D*2.2)}else{if(!Ne&&R.length>0){if(v.forageActiveLeft>0){v.forageActiveLeft-=D;let J=R[v.forageObsIdx];J&&J.center.y<ye*.68?ne=!0:v.forageActiveLeft=0}else if(v.forageTimer-=D,v.forageTimer<=0){v.forageTimer=9+(Math.sin(_*1.7+v.wanderSeed)+1)*4.5;let J=-1,Be=1.05;for(let We=0;We<R.length;We++){let $e=R[We];if($e.center.y>ye*.65)continue;let ut=v.pos.distanceTo($e.center);ut<Be&&(Be=ut,J=We)}J>=0&&(v.forageObsIdx=J,v.forageActiveLeft=2.6+v.id%3*.65,ne=!0)}}else v.forageActiveLeft=0;!ne&&v.strikeSnapLeft<=0&&(v.gulpAmp=Math.max(0,v.gulpAmp-D*3.5))}A.set(0,0,0),k.set(0,0,0),E.set(0,0,0);let ze=0,ke=9;for(let J=0;J<e;J++){if(J===Ve)continue;let Be=P[J];I.subVectors(v.pos,Be.pos);let We=I.lengthSq();if(We<1e-6)continue;let $e=Math.sqrt(We);if($e<ke&&(ke=$e),Be.state==="Dead"){$e<.32&&A.addScaledVector(I,(.32-$e)/($e*.11));continue}let ut=.39*.5*(v.scale+Be.scale);if($e<ut){let kt=1+1.4*Math.pow((ut-$e)/ut,1.5);A.addScaledVector(I,(ut-$e)/($e*ut)*kt)}$e<G&&Be.state!=="Moribund"&&(k.add(Be.vel),E.add(Be.pos),ze++)}ne&&(me*=.25,Ue*=.25),L.set(0,0,0),L.addScaledVector(A,1.85),ze>0&&(k.divideScalar(ze).normalize().multiplyScalar(X).sub(v.vel),E.divideScalar(ze).sub(v.pos).normalize().multiplyScalar(X).sub(v.vel),L.addScaledVector(k,Ue),L.addScaledVector(E,me));let _e=mt-v.pos.x,xe=v.pos.x+mt,Me=Xe-v.pos.z,Ae=v.pos.z+Xe,Ce=v.pos.y-.088,Re=ye-.03-v.pos.y;_e<be&&(L.x-=3*Math.pow((be-_e)/be,2)),xe<be&&(L.x+=3*Math.pow((be-xe)/be,2)),Me<be&&(L.z-=3*Math.pow((be-Me)/be,2)),Ae<be&&(L.z+=3*Math.pow((be-Ae)/be,2)),Ce<.17&&(L.y+=3*Math.pow((.17-Ce)/.17,2)),He!=="Hypoxic"&&!Ne&&Re<.15&&(L.y-=3*Math.pow((.15-Re)/.15,2));for(let J=0;J<R.length;J++){let Be=R[J];I.subVectors(v.pos,Be.center);let We=I.length(),$e=Be.radius+(ne&&J===v.forageObsIdx?.135:.185);We>.001&&We<$e&&L.addScaledVector(I,2.9*($e-We)/(We*$e))}if(ne){let J=R[v.forageObsIdx],Be=v.wanderSeed+_*.35,We=J.radius+.19;if(O.set(xt(J.center.x+Math.cos(Be)*We,-Q+.1,Q-.1),xt(J.center.y+J.radius*.55+.06,.15,ye*.55),xt(J.center.z+Math.sin(Be)*We,-le+.1,le-.1)),I.subVectors(O,v.pos),I.length()>.08)L.addScaledVector(I.normalize(),2.1),X=.19,ve=.72;else{X=.082,ve=.45;let $e=.5+.5*Math.sin(_*11+v.id*2.3);v.gulpAmp=Math.max(v.gulpAmp,.18+.28*$e)}}else{let J=ye*(z+(te-z)*v.depthPref);L.y+=(J-v.pos.y)*1.2}if((He==="Healthy"||He==="Lethargic")&&Ne&&Z){let J=null,Be=2.35*2.35;for(let We=0;We<Z.length;We++){let $e=Z[We];if(!$e.active||$e.pos.y>ye+.05)continue;let ut=v.pos.distanceToSquared($e.pos);ut<Be&&(Be=ut,J=$e)}if(J){ue=!0,ne=!1,ve=1.36;let We=Math.sqrt(Be);We<.155?(U?.(J),we(J.pos.x,J.pos.z,.76),v.strikeSnapLeft=.34,v.gulpAmp=1):(We<.28&&(v.gulpAmp=Math.max(v.gulpAmp,(1-(We-.155)/.125)*.78)),I.subVectors(J.pos,v.pos).normalize(),L.addScaledVector(I,4.5),X=He==="Healthy"?.55:.3)}}v.strikeSnapLeft>0&&(v.gulpAmp=Math.max(v.gulpAmp,Math.sin(v.strikeSnapLeft/.34*Math.PI*.85))),L.x+=Math.sin(_*.75+v.wanderSeed)*.28,L.z+=Math.cos(_*.68+v.wanderSeed*1.3)*.28,pe(v.pos,V),L.addScaledVector(V,.35),B.copy(v.vel).addScaledVector(L,D*1.85);let rt=xt(B.length(),.06,Math.max(.11,X*1.28));B.normalize().multiplyScalar(rt);let Ze=Math.atan2(-B.z,B.x),Ie=D0(Ze-v.yaw),tt=(ue?3.5:2.6)*D,Oe=xt(Ie,-tt,tt);v.yaw=D0(v.yaw+Oe),v.yawRate=Oe/Math.max(1e-4,D);let ft=Math.sqrt(B.x*B.x+B.z*B.z);v.vel.set(Math.cos(v.yaw)*ft,B.y*.86,-Math.sin(v.yaw)*ft),v.pos.addScaledVector(v.vel,D),v.pos.x>Q?(v.pos.x=Q,v.vel.x=-Math.abs(v.vel.x)):v.pos.x<-Q&&(v.pos.x=-Q,v.vel.x=Math.abs(v.vel.x)),v.pos.z>le?(v.pos.z=le,v.vel.z=-Math.abs(v.vel.z)):v.pos.z<-le&&(v.pos.z=-le,v.vel.z=Math.abs(v.vel.z));let dt=He==="Hypoxic"||ue?ye-.032:ye-.08;v.pos.y=xt(v.pos.y,.09,dt);let pt=xt(v.vel.length()/.45,0,1.35),W=xt(-v.yawRate*(.28+.16*pt),-.52,.52),Pe=38,Ee=9.5;v.rollVel+=((W-v.roll)*Pe-v.rollVel*Ee)*D,v.roll=xt(v.roll+v.rollVel*D,-.56,.56);let Je;He==="Hypoxic"?Je=.44*(.68+.32*v.gulpAmp):ne&&v.vel.length()<.16?Je=-.34:Je=xt(Math.atan2(v.vel.y,Math.max(.08,ft)),-.54,.54),v.pitch+=(Je-v.pitch)*Math.min(1,D*5.4),v.burstFactor+=(ve-v.burstFactor)*Math.min(1,D*6.5);let at=He==="Lethargic"?.55:He==="Hypoxic"?.72:1;v.vitality+=(at-v.vitality)*Math.min(1,D*3);let fe=(.95+2.85*pt)*(.76+.28*v.burstFactor);v.swimPhase+=D*fe*Math.PI*2,v.bend+=(xt(-v.yawRate*.21,-.38,.38)-v.bend)*Math.min(1,D*7.5);let Ge=xt(Math.abs(v.yawRate)/1.6,0,1)*.52,Ye=ke<.29?(1-ke/.29)*.38:0,At=v.burstFactor<.65&&!ue&&!ne?-.18:0,$=xt(.42+Ge+Ye+(ue?.48:0)+(ne?.32:0)+(v.dartBurstLeft>0?.45:0)+At,.22,1);v.dorsalFlare+=($-v.dorsalFlare)*Math.min(1,D*6);let ce=Math.max(0,(6.5-se.dissolved_oxygen)/4.5)*2.15,Mt=Math.max(0,(se.temperature-27.5)/7.5)*1.05,wt=xt(1.18+ce+Mt,1.15,3.8);v.gillPhase+=D*wt*Math.PI*2;let it=xt(Math.max((se.temperature-28)/5.5,(5-se.dissolved_oxygen)/3.2,Math.abs(se.ph-7.5)>1?(Math.abs(se.ph-7.5)-1)/1.5:0),0,1),K=Math.max(He==="Stressed"?.85:He==="Hypoxic"?.68:He==="Lethargic"?.35:0,it*.75);v.stressVisual+=(K-v.stressVisual)*Math.min(1,D*2.5)}for(let Ve=0;Ve<e;Ve++){let v=P[Ve],He=v.deathStage==="floating"||v.state==="Dead"||v.deathStage==="ascent";for(let De=Ve+1;De<e;De++){let ve=P[De],z=ve.deathStage==="floating"||ve.state==="Dead"||ve.deathStage==="ascent";if(He&&z)continue;I.subVectors(v.pos,ve.pos);let te=.5*(v.scale+ve.scale),X=.215*te,me=.125*te,Ue=I.x/X,ne=I.y/me,ue=I.z/X,ze=Ue*Ue+ne*ne+ue*ue;if(ze>=1||ze<1e-8)continue;let ke=Math.sqrt(ze),_e=1-ke,xe=Ue/ke*_e*X*.65,Me=ne/ke*_e*me*.65,Ae=ue/ke*_e*X*.65;He?(ve.pos.x=xt(ve.pos.x-xe,-Q,Q),ve.pos.y=xt(ve.pos.y-Me,.09,ye-.032),ve.pos.z=xt(ve.pos.z-Ae,-le,le)):z?(v.pos.x=xt(v.pos.x+xe,-Q,Q),v.pos.y=xt(v.pos.y+Me,.09,ye-.032),v.pos.z=xt(v.pos.z+Ae,-le,le)):(v.pos.x=xt(v.pos.x+xe*.5,-Q,Q),v.pos.y=xt(v.pos.y+Me*.5,.09,ye-.032),v.pos.z=xt(v.pos.z+Ae*.5,-le,le),ve.pos.x=xt(ve.pos.x-xe*.5,-Q,Q),ve.pos.y=xt(ve.pos.y-Me*.5,.09,ye-.032),ve.pos.z=xt(ve.pos.z-Ae*.5,-le,le))}}},syncRender(D,_=1,se=!0){n.uniforms.uSwimTime.value=D;let R=xt(_,0,1),pe=0,oe=0,we=0;for(let Z=0;Z<e;Z++){let U=P[Z];if(U.state==="Dead"?(oe++,ie[Z]=!1):U.state==="Moribund"?(we++,ie[Z]=!0,pe++):(pe++,ie[Z]=!0),!se)continue;he.lerpVectors(U.prevPos,U.pos,R);let G=U.prevYaw+D0(U.yaw-U.prevYaw)*R,be=U.prevPitch+D0(U.pitch-U.prevPitch)*R,Q=U.prevRoll+D0(U.roll-U.prevRoll)*R;if(ae.set(Q,G,be,"YZX"),j.position.copy(he),j.quaternion.setFromEuler(ae),j.scale.setScalar(U.scale),j.updateMatrix(),h.setMatrixAt(Z,j.matrix),m.visible){let te=U.state==="Stressed"||U.state==="Hypoxic"||U.state==="Moribund";j.position.set(he.x,he.y-.06,he.z),j.rotation.set(0,0,0),j.scale.setScalar(te?U.scale:1e-4),j.updateMatrix(),m.setMatrixAt(Z,j.matrix)}let le=U.deathStage==="floating"||U.state==="Dead",Ne=le?0:U.vitality,Ve=le?0:xt(U.vel.length()/.45,0,1.25),v=le?0:U.burstFactor,He=.092*i0*Ne*(.42+.42*Ve)*(.55+.55*v),De=Z*4;a[De]=U.prevSwimPhase+(U.swimPhase-U.prevSwimPhase)*R,a[De+1]=le?0:(.95+2.85*Ve)*(.76+.28*v),a[De+2]=He,a[De+3]=le?0:U.prevBend+(U.bend-U.prevBend)*R;let ve=U.state!=="Dead"&&U.state!=="Moribund"&&U.deathStage==="none";s[De]=Ne,s[De+1]=U.stressVisual,s[De+2]=ve?0:U.pallor,s[De+3]=ve?0:U.eyeCloud;let z=Z*3;i[z]=U.gillPhase,i[z+1]=le?0:U.gulpAmp,i[z+2]=le?.48:U.dorsalFlare}return se?(h.instanceMatrix.needsUpdate=!0,l.needsUpdate=!0,c.needsUpdate=!0,d.needsUpdate=!0,m.visible&&(m.instanceMatrix.needsUpdate=!0),{aliveCount:pe,deadCount:oe,dyingCount:we,aliveMask:ie.slice()}):{aliveCount:pe,deadCount:oe,dyingCount:we,aliveMask:ie.slice()}},dispose(){window.removeEventListener("aq:quality",detailChanged);t.dispose(),n.dispose(),p.dispose(),w.dispose()}}}var di={steel:["#b4c9cb",.31,.69],bronze:["#d69752",.36,.49],teal:["#129b99",.29,.32],ceramic:["#d5dfd7",.36,.09],rubber:["#142831",.64,.08],light:["#a0ffff",.28,.04]},R0=class{constructor(e){Y(this,"parts",new Map),Y(this,"resources",[]),this.group=e}part(e,t,[n,a,s],i=[0,0,0]){let r=e.index?e.toNonIndexed():e;r!==e&&e.dispose(),r.deleteAttribute("uv"),r.applyQuaternion(new m0().setFromEuler(new G0(...i))),r.translate(n,a,s);let l=this.parts.get(t)??[];l.push(r),this.parts.set(t,l)}box(e,t,n,a=0,s){this.part(a?new Ho(...n,1,a):new nt(...n),e,t,s)}rod(e,t,n,a,s=12){let i=new C(n[0]-t[0],n[1]-t[1],n[2]-t[2]),r=new Le(a,a,i.length(),s);r.applyQuaternion(new m0().setFromUnitVectors(mo.DEFAULT_UP,i.normalize())),this.part(r,e,[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2])}ring(e,t,n,a,s){this.part(new ro(n,a,6,36),e,t,s)}plane(e,t,n,a,s=[0,0,0]){let i=new _t(n,a),r=new Wo({map:e}),l=new F(i,r);return l.position.set(...t),l.rotation.set(...s),this.group.add(l),this.resources.push(i,r),l}finish(){for(let[e,t]of this.parts){let[n,a,s]=di[e],i=Uo(t);for(let c of t)c.dispose();let r=new Te({color:n,roughness:a,metalness:s,emissive:e==="light"?"#409ca8":"#000000",emissiveIntensity:1.5,envMapIntensity:1.3}),l=new F(i,r);l.receiveShadow=!0,l.castShadow=e!=="light",this.group.add(l),this.resources.push(i,r)}this.parts.clear()}dispose(){this.resources.forEach(e=>e.dispose())}};function cn(o,e){let t=document.createElement("canvas");t.width=o,t.height=e;let n=t.getContext("2d"),a=new ko(t);return a.anisotropy=4,a.colorSpace=po,{ctx:n,map:a}}function ui(){let o=new Bt;o.name="AquaPulse \u2022 Instrument consoles";let e=new R0(o),t=no/2+.122,{map:n,ctx:a}=cn(768,320),s=0,i="";function r(c,d){if(c<s)return;s=c+.18;let u=d.sensors,h=[u.temperature.toFixed(1),u.dissolved_oxygen.toFixed(2),u.ph.toFixed(2),u.turbidity.toFixed(1)],p=d.fused.healthStatus,w=h.join("/")+p;if(w===i)return;i=w,a.fillStyle="#041b25",a.fillRect(0,0,768,320),a.fillStyle="#0b3543",a.fillRect(0,0,768,72),a.fillStyle="#b0e9ec",a.font="bold 27px Segoe UI",a.fillText("AQUAPULSE   /   POND A-01",26,46),a.fillStyle=p==="STABLE"?"#c7ef78":p==="AT RISK"?"#ffbf5a":"#ff706d",a.textAlign="right",a.fillText(p,738,46),a.textAlign="left";let m=["TEMP   \xB0C","O\u2082   mg/L","pH","NTU"];for(let g=0;g<4;g++){let f=25+g*184;a.fillStyle="#93bdc8",a.font="bold 25px Segoe UI",a.fillText(m[g],f,131),a.fillStyle=["#ffc987","#7edcfe","#cdf084","#f9dc80"][g],a.font="bold 51px Consolas",a.fillText(h[g],f,205),a.fillRect(f,227,156,5)}a.fillStyle="#8eb9be",a.font="bold 22px Consolas",a.fillText("01  /  NILE TILAPIA                       WATER QUALITY",26,290),n.needsUpdate=!0}e.box("rubber",[1.07,-.271,t+.004],[.436,.196,.032],.012),e.box("steel",[1.07,-.271,t+.018],[.412,.175,.009],.004),e.plane(n,[1.07,-.271,t+.024],.398,.166),e.rod("steel",[1.39,-.273,t],[1.39,-.273,t+.033],.046,28),e.ring("teal",[1.39,-.273,t+.033],.04,.004),e.rod("rubber",[1.39,-.273,t+.031],[1.39,-.273,t+.048],.035,28),e.box("light",[1.39,-.249,t+.049],[.004,.016,.002]);for(let c of[-1,1]){for(let d of[-.102,-.385])for(let u of[.7,1.55])e.rod("steel",[c*u,d,t-.002],[c*u,d,t+.005],.009,6),e.rod("rubber",[c*u,d,t+.005],[c*u,d,t+.006],.004,6);for(let d=0;d<8;d++){let u=c*(.297+d*.031);e.box("bronze",[u,-.255,t+.002],[.012,.25,.015],.003)}e.box("teal",[c*.595,-.246,t-.003],[.008,.393,.012]),e.box("light",[c*1.01,-.052,t+.001],[1.02,.004,.006]);for(let d=0;d<6;d++){let u=-.31+d*.033;e.box("steel",[c*(co/2+.113),u,-.1],[.017,.009,.092],.003)}}e.box("rubber",[-1.14,-.267,t],[.578,.194,.014],.006);for(let c=0;c<17;c++)e.box("steel",[-1.38+c*.03,-.267,t+.01],[.01,.148,.012],.002,[0,.2,-.24]);e.box("rubber",[1.39,.425,-4.53],[.42,.036,.25],.01),e.rod("steel",[1.39,.44,-4.53],[1.39,.88,-4.53],.03,18),e.box("rubber",[1.39,.961,-4.476],[1.035,.619,.066],.026),e.box("steel",[1.39,.961,-4.444],[1.002,.584,.011],.005),o.userData.monitor=e.plane(n,[1.39,.961,-4.436],.979,.5506875),o.userData.values=n,o.userData.dashboard=cn(1600,900),e.box("light",[1.84,.666,-4.438],[.024,.004,.002]),e.part(new Jt(new Xt([new C(1.67,.728,-4.51),new C(1.59,.48,-4.64),new C(.93,.44,-4.52),new C(.92,.449,-4.39)]),22,.007,7),"rubber",[0,0,0]),e.plane(n,[-4.261,.532,-.27],.225,.14,[0,Math.PI/2,0]).rotateX(-.48);let l=cn(1536,112);return l.ctx.fillStyle="#102933",l.ctx.fillRect(0,0,1536,112),l.ctx.fillStyle="#98eef1",l.ctx.font="bold 66px Segoe UI",l.ctx.textAlign="center",l.ctx.fillText("AQUAPULSE    /    NILE RESEARCH STATION",768,80),e.plane(l.map,[0,2.52,4.906],1.81,.132,[0,Math.PI,0]),e.finish(),{group:o,update:r,dispose(){e.dispose(),n.dispose(),l.map.dispose(),o.userData.dashboard.map.dispose()}}}var Ts=new Pn;function hi(o){Ra.init();let e=new Fn(o);e.compileEquirectangularShader();let t=new b0;t.background=new N("#A8C2D1");let n=new nt(16,8,16),a=new Te({color:"#BBD1DE",roughness:.78,metalness:.04,side:X0});t.add(new F(n,a));let s=new _t(4.2,.42),i=new Wo({color:new N(5.5,6,6.4)}),r=new F(s,i);r.position.set(0,3.4,-.55),r.rotation.x=Math.PI/2;let l=new F(s,i);l.position.set(0,3.4,.55),l.rotation.x=Math.PI/2,t.add(r,l);let c=new _t(6,3),d=new Wo({color:new N(1.4,1.6,1.75)}),u=new F(c,d);u.position.set(-6.5,1.4,0),u.rotation.y=Math.PI/2;let h=new Wo({color:new N(1.25,1.45,1.6)}),p=new F(c,h);p.position.set(6.5,1.4,0),p.rotation.y=-Math.PI/2;let w=new Wo({color:new N(1.15,1.35,1.5)}),m=new F(c,w);m.position.set(0,1.8,-6.5),t.add(u,p,m);let g=e.fromScene(t,.04);return n.dispose(),a.dispose(),s.dispose(),i.dispose(),c.dispose(),d.dispose(),h.dispose(),w.dispose(),e.dispose(),g.texture}var Yn=class{constructor(e,t,n=256){Y(this,"cubeRT"),Y(this,"cubeCam"),Y(this,"pmrem"),Y(this,"envRT",null),this.renderer=e,this.cubeRT=new Pa(n,{type:h0,generateMipmaps:!1}),this.cubeCam=new Ca(.05,70,this.cubeRT),this.cubeCam.position.copy(t),this.pmrem=new Fn(e),this.pmrem.compileCubemapShader()}get texture(){var e;return((e=this.envRT)==null?void 0:e.texture)??null}capture(e,t){let n=t.map(i=>i.visible);for(let i of t)i.visible=!1;let a=this.renderer.getRenderTarget(),s=this.renderer.autoClear;this.renderer.autoClear=!0;try{this.cubeCam.update(this.renderer,e)}finally{this.renderer.autoClear=s,this.renderer.setRenderTarget(a),t.forEach((i,r)=>i.visible=n[r])}return this.envRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.envRT),this.envRT.texture}dispose(){var e;this.cubeRT.dispose(),(e=this.envRT)==null||e.dispose(),this.pmrem.dispose()}};function pi(o=1024){let e=Math.log2(o)-2,t=1/o;return{ENVMAP_TYPE_CUBE_UV:"",CUBEUV_TEXEL_WIDTH:(1/(3*Math.max(Math.pow(2,e),112))).toFixed(10),CUBEUV_TEXEL_HEIGHT:t.toFixed(10),CUBEUV_MAX_MIP:e.toFixed(1)}}var jn=`
  uniform sampler2D uEnvMap;
  uniform float uEnvIntensity;
  #include <cube_uv_reflection_fragment>
  vec3 envRadiance(vec3 dir, float roughness) {
  #ifdef ENVMAP_TYPE_CUBE_UV
    return textureCubeUV(uEnvMap, normalize(dir), roughness).rgb * uEnvIntensity;
  #else
    return mix(vec3(0.03, 0.06, 0.08), vec3(0.55, 0.68, 0.75), clamp(dir.y * 0.5 + 0.5, 0.0, 1.0)) * uEnvIntensity;
  #endif
  }
`,dn=class{constructor(e){Y(this,"uniforms",{uEnvMap:{value:null},uEnvIntensity:{value:1}}),Y(this,"height",-1),this.materials=e}set(e,t){var n;this.uniforms.uEnvIntensity.value=t;let a=e&&e.mapping===ba?((n=e.image)==null?void 0:n.height)??0:0;if(this.uniforms.uEnvMap.value=a>0?e:null,a===this.height)return;this.height=a;let s=pi(Math.max(a,16));for(let i of this.materials){i.defines=i.defines??{};for(let r of Object.keys(s))delete i.defines[r];a>0&&Object.assign(i.defines,s),i.needsUpdate=!0}}},on=24,Xn=new Qt(1.12,0);function fn(o,e,t,n){let a=Math.sin(o*3.1+e*1.9+t*1.45)*.0045,s=Math.sin(o*-2.3+e*4.2+t*1.95)*.0032,i=Math.sin(o*5.8+e*-3.5+t*2.55)*.0022,r=o-Xn.x,l=e-Xn.y,c=Math.sqrt(r*r+l*l),d=n*.016*Math.exp(-c*1.8)*Math.sin(c*14-t*9.5);return ye+a+s+i+d}function mi(){let o=new Bt;o.name="WaterSurfaceOverlay";let e=[];for(let w=0;w<on;w++)e.push(new Sa(0,0,-999,0));let t=0,n=0,a=0,s=new _t(co-.004,no-.004,192,96);s.rotateX(-Math.PI/2);let i={uTime:{value:0},uAeratorPower:{value:0},uAeratorPos:{value:Xn.clone()},uRipples:{value:e},uSceneColor:{value:null},uResolution:{value:new Qt(1920,1080)},uWaterTint:{value:new N("#36B3C2")},uLightTheme:{value:1},uEnvMap:{value:null},uEnvIntensity:{value:1}},r=new to({transparent:!0,depthWrite:!1,side:Zt,defines:{},uniforms:i,vertexShader:`
      uniform float uTime;
      uniform float uAeratorPower;
      uniform vec2 uAeratorPos;
      uniform vec4 uRipples[${on}];

      varying vec3 vWorldPos;
      varying vec3 vNormalW;

      float waveH(vec2 p) {
        float h = 0.0;
        h += sin(p.x * 3.1 + p.y * 1.9 + uTime * 1.45) * 0.0045;
        h += sin(p.x * -2.3 + p.y * 4.2 + uTime * 1.95) * 0.0032;
        h += sin(p.x * 5.8 + p.y * -3.5 + uTime * 2.55) * 0.0022;

        // Aerator local chop (\xA76.7)
        float ad = length(p - uAeratorPos);
        h += uAeratorPower * 0.016 * exp(-ad * 1.8) * sin(ad * 14.0 - uTime * 9.5);

        // Discrete ripple impulses from gasping fish & popping bubbles
        for (int i = 0; i < ${on}; i++) {
          vec4 rip = uRipples[i];
          float age = uTime - rip.z;
          if (age > 0.0 && age < 3.2 && rip.w > 0.001) {
            float r = length(p - rip.xy);
            h += rip.w * 0.011 * sin(26.0 * r - 11.0 * age) * exp(-2.0 * age) * exp(-3.2 * r);
          }
        }
        return h;
      }

      void main() {
        vec3 pos = position;
        vec2 xz = pos.xz;
        float h0 = waveH(xz);
        float eps = 0.015;
        float hx = waveH(xz + vec2(eps, 0.0));
        float hz = waveH(xz + vec2(0.0, eps));
        pos.y += h0;

        vec3 n = normalize(vec3(h0 - hx, eps, h0 - hz));
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uSceneColor;
      uniform vec2 uResolution;
      uniform vec3 uWaterTint;
      uniform float uTime;
      uniform float uAeratorPower;
      uniform vec2 uAeratorPos;
      uniform float uLightTheme;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      ${jn}

      vec3 sampleHallReflection(vec3 R) {
      #ifdef ENVMAP_TYPE_CUBE_UV
        // Live probe of the real conservatory (sky, frames, lamps); near-mirror water.
        return envRadiance(R, 0.025);
      #endif
        // Intersect the reflected ray with the conservatory windows and roof.
        vec2 wall = (sign(R.xz)*5.05-vWorldPos.xz) / (R.xz+vec2(.00001));
        float t = min(wall.x,wall.y);
        vec3 hit = vWorldPos + t*R;
        float bay = wall.x < wall.y ? hit.z : hit.x;
        float post = smoothstep(.018,.069,abs(fract(bay*1.19+.5)-.5));
        float bar = smoothstep(.015,.067,abs(fract((hit.y-1.48)*.78+.5)-.5));
        vec3 sky = mix(vec3(.044,.18,.28),vec3(.67,.91,1.04),uLightTheme);
        vec3 base = sky * (.14+.86*post*bar);
        base += vec3(1.8,.87,.34) * pow(max(0.,cos(bay*2.4)),18.)
                * exp(-abs(hit.y-1.77)*4.)*(1.-uLightTheme);
        if(R.y>.04){
          vec2 roof = vWorldPos.xz + R.xz * (4.22/R.y);
          vec2 beam = abs(fract(roof/1.65+.5)-.5);
          vec3 skylight=sky*(.21+1.1*smoothstep(.018,.046,min(beam.x,beam.y)));
          base=mix(base,skylight,smoothstep(4.68,4.91,hit.y));
          vec2 panel=vWorldPos.xz+R.xz*(2.10/R.y);
          float strip=(1.-smoothstep(.018,.09,abs(abs(panel.y)-.42)))
                     *(1.-smoothstep(1.42,1.58,abs(panel.x)));
          base += vec3(.65,.92,1.1)*strip;
        }
        return base;
      }

      void main() {
        vec2 screenUV = gl_FragCoord.xy / uResolution;
        vec3 V = normalize(cameraPosition - vWorldPos);
        bool underwater = cameraPosition.y < vWorldPos.y;
        vec2 p = vWorldPos.xz;
        float a = dot(p,vec2(27.,19.))+uTime*2.4;
        float b = dot(p,vec2(-16.,38.))-uTime*2.9;
        float c = dot(p,vec2(51.,-24.))+uTime*3.6;
        vec2 micro = vec2(sin(a+sin(b)),cos(b+.7*sin(c))) * .025
                   + vec2(cos(c+b),sin(c-a)) * .011;
        vec3 N = normalize(vNormalW+vec3(micro.x,0.,micro.y));

        if (!underwater) {
          // Above water: subtle Fresnel reflection + crisp view into tank
          float cosTheta = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = 0.02 + 0.98 * pow(1.0 - cosTheta, 5.0);
          vec2 refrUV = clamp(screenUV + (mat3(viewMatrix)*vec3(N.x,0.,N.z)).xy * 0.132, vec2(0.002), vec2(0.998));
          vec3 refracted = texture2D(uSceneColor, refrUV).rgb;
          vec3 reflDir = reflect(-V, N);
          vec3 reflected = sampleHallReflection(reflDir);

          float ad = length(vWorldPos.xz - uAeratorPos);
          float foam = uAeratorPower * (1.-smoothstep(.05,.45,ad)) * smoothstep(0.03, 0.14, length(N.xz));
          float reflWeight = clamp(.034 + fresnel*.88, .0, .87);
          refracted *= mix(vec3(.74,.95,1.),vec3(1.),cosTheta);
          float edge = min(${co/2}-abs(p.x),${no/2}-abs(p.y));
          reflected += vec3(.42,.9,1.14)*(1.-smoothstep(.001,.014,edge));
          vec3 col = mix(refracted, reflected, reflWeight);
          col = mix(col, vec3(0.95, 0.99, 1.0), foam * 0.68);
          gl_FragColor = vec4(col, .96);
        } else {
          // Below water: Snell's window inside critical angle 48.6 deg (cos = 0.661), TIR outside (\xA76.7)
          vec3 Nb = -N;
          float cosTheta = clamp(dot(Nb, V), 0.0, 1.0);
          float snellMask = smoothstep(0.62, 0.72, cosTheta);
          vec3 reflDir = reflect(-V, Nb);
          vec2 mirrored = vec2(screenUV.x,1.-screenUV.y) + .19*Nb.xz;
          vec3 tirCol = mix(uWaterTint*.23,texture2D(uSceneColor,clamp(mirrored,.002,.998)).rgb*.77,.66);
          tirCol += vec3(.15,.54,.66)*pow(max(0.,reflDir.x*.45-reflDir.y*.95),9.);
        #ifdef ENVMAP_TYPE_CUBE_UV
          // Snell's window: the world above, refracted through the surface.
          vec3 upDir = refract(-V, Nb, 1.333);
          if (dot(upDir, upDir) < 1e-4) upDir = vec3(-V.x, abs(V.y), -V.z);
          vec3 skyCol = envRadiance(upDir, 0.06) * 1.1 + uWaterTint * 0.05;
        #else
          vec3 skyCol = sampleHallReflection(vec3(-V.x, abs(V.y), -V.z)) * 1.35 + vec3(0.14, 0.26, 0.30);
        #endif
          vec3 col = mix(tirCol, skyCol, snellMask);
          gl_FragColor = vec4(col, 0.92);
        }
      }
    `}),l=new dn([r]);i.uEnvMap=l.uniforms.uEnvMap,i.uEnvIntensity=l.uniforms.uEnvIntensity;let c=new F(s,r);c.position.y=ye,c.layers.set(z0),c.renderOrder=2,o.add(c);let d=new nt(co-.08,.24,no-.08),u={uTime:{value:0},uHeat:{value:0},uSceneColor:{value:null},uResolution:{value:new Qt(1920,1080)}},h=new to({transparent:!0,depthWrite:!1,side:j0,uniforms:u,vertexShader:`
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uHeat;
      uniform sampler2D uSceneColor;
      uniform vec2 uResolution;
      varying vec3 vLocalPos;
      void main() {
        if (uHeat < 0.01) discard;
        vec2 uv = gl_FragCoord.xy / uResolution;
        float vFade = 1.0 - smoothstep(-0.12, 0.12, vLocalPos.y);
        float w = sin(vLocalPos.x * 16.0 + uTime * 5.2) * cos(vLocalPos.z * 14.0 - uTime * 4.1);
        vec2 off = vec2(w, w * 0.6) * 0.0032 * uHeat * vFade;
        vec3 col = texture2D(uSceneColor, clamp(uv + off, 0.002, 0.998)).rgb;
        col += vec3(0.22, 0.12, 0.04) * uHeat * vFade * 0.18;
        gl_FragColor = vec4(col, uHeat * vFade * 0.42);
      }
    `}),p=new F(d,h);return p.position.y=ye+.13,p.layers.set(z0),p.renderOrder=3,p.visible=!1,o.add(p),{group:o,surfaceMesh:c,heatHazeMesh:p,pushRipple(w,m,g=1){e[t].set(w,m,n,g),t=(t+1)%on},surfaceHeight(w,m,g){return fn(w,m,g,a)},setSceneTexture(w,m){i.uSceneColor.value=w,i.uResolution.value.copy(m),u.uSceneColor.value=w,u.uResolution.value.copy(m)},setEnvironment(w,m){l.set(w,m)},setTheme(w){i.uLightTheme.value=w?1:0},update(w,m,g){n=w,a=Math.max(0,Math.min(1,g/100)),i.uTime.value=w,i.uAeratorPower.value=a,i.uWaterTint.value.copy(m.absorptionColor),u.uTime.value=w,u.uHeat.value=m.heatIntensity,p.visible=m.heatIntensity>.015},dispose(){s.dispose(),r.dispose(),d.dispose(),h.dispose()}}}function fi(){let o=new Bt;o.name="PaddlewheelAerator";let e=[],t=(W,Pe,Ee=!0,Je=!0)=>(Pe.layers.set(Fe),Pe.isMesh&&(Pe.castShadow=Ee,Pe.receiveShadow=Je),W.add(Pe),Pe),n=1.12,a=ye+.045,s=new Te({color:"#264a56",roughness:.56,metalness:.1}),i=new Te({color:"#1a3542",roughness:.48,metalness:.16}),r=new Te({color:"#0EA5A4",roughness:.34,metalness:.24}),l=new Te({color:"#23777c",roughness:.4,metalness:.42}),c=new Te({color:"#BCCAD2",roughness:.22,metalness:.69}),d=new Te({color:"#C49E58",roughness:.28,metalness:.86}),u=new Te({color:"#12171B",roughness:.88,metalness:.04}),h=new Te({color:"#0D242C",emissive:new N("#67E8F9"),emissiveIntensity:.4,roughness:.2,toneMapped:!1}),p=new Te({color:"#2D3C46",roughness:.48,metalness:.28,alphaTest:.5,side:Zt});p.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPadUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vPadUv = uv;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPadUv;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vPadUv.x > 0.22 && vPadUv.x < 0.92 && vPadUv.y > 0.12 && vPadUv.y < 0.88) {
  vec2 cell = fract(vPadUv * vec2(5.0, 3.0)) - 0.5;
  if (length(cell) < 0.24) discard;
}`)},e.push(s,i,r,l,c,d,u,h,p);let w=new Le(.054,.054,.5,18);w.rotateZ(Math.PI/2);let m=new Z0(.054,.11,18);m.rotateZ(Math.PI/2);let g=new Vt(.054,16,12);g.scale(.85,1,1);let f=new ro(.0555,.0045,8,20);f.rotateY(Math.PI/2);let y=new nt(.026,.072,.118),b=new ro(.01,.0028,6,12);e.push(w,m,g,f,y,b);for(let W of[-.46,.46]){let Pe=n+.06,Ee=ye-.008;t(o,new F(w,s)).position.set(Pe,Ee,W),t(o,new F(m,i)).position.set(Pe-.305,Ee,W),t(o,new F(g,i)).position.set(Pe+.25,Ee,W);for(let Je of[-.18,-.04,.1,.21]){let at=Je===-.04;t(o,new F(f,at?r:i)).position.set(Pe+Je,Ee,W)}for(let Je of[-.11,.14])t(o,new F(y,c)).position.set(Pe+Je,Ee+.032,W);t(o,new F(b,c)).position.set(Pe-.22,Ee+.062,W)}let M=new nt(.036,.028,1),S=new nt(.24,.02,.34),P=new nt(.056,.052,.038),T=new Le(.024,.024,.04,14);T.rotateX(Math.PI/2),e.push(M,S,P,T);for(let W of[n-.04,n+.18])t(o,new F(M,c)).position.set(W,ye+.066,0);t(o,new F(S,l)).position.set(n+.14,ye+.078,0);let A=new Le(.0035,.0045,.012,8);e.push(A);for(let W of[-.46,.46])t(o,new F(P,l)).position.set(n-.04,a+.012,W),t(o,new F(T,c)).position.set(n-.04,a,W),t(o,new F(A,d)).position.set(n-.04,a+.042,W);let k=mt-(n+.18)+Ft+.018,E=new Ho(k,.026,.042,1,.005),L=new nt(.028,.105,.042),I=new nt(.014,.058,.056),V=new nt(.018,.068,.056),O=new Le(.011,.011,.026,12);O.rotateZ(Math.PI/2),e.push(E,L,I,V,O);for(let W of[-.42,.42])t(o,new F(L,c)).position.set(n+.18,ye+.118,W),t(o,new F(E,c)).position.set(n+.18+k*.5,je+.018,W),t(o,new F(I,u)).position.set(mt-.008,je-.018,W),t(o,new F(V,l)).position.set(mt+Ft+.01,je-.018,W),t(o,new F(O,d)).position.set(mt+Ft+.028,je-.022,W);let B=new Ho(.11,.125,.13,2,.014);t(o,new F(B,l)).position.set(n+.055,ye+.142,0);let j=new Le(.068,.068,.175,20);j.rotateZ(Math.PI/2),t(o,new F(j,l)).position.set(n+.19,ye+.152,0);let ae=new Le(.062,.07,.048,20);ae.rotateZ(Math.PI/2),t(o,new F(ae,i)).position.set(n+.295,ye+.152,0);let he=new nt(.155,.016,.0045);e.push(B,j,ae,he);for(let W=0;W<12;W++){let Pe=W/12*Math.PI*2,Ee=t(o,new F(he,l));Ee.position.set(n+.188,ye+.152+Math.cos(Pe)*.071,Math.sin(Pe)*.071),Ee.rotation.x=Pe}let ie=new Ho(.068,.036,.064,1,.005);t(o,new F(ie,l)).position.set(n+.175,ye+.232,0);let Ke=new Le(.008,.009,.022,8);Ke.rotateZ(Math.PI/2),t(o,new F(Ke,d)).position.set(n+.218,ye+.232,0);let D=new Xt([new C(n+.228,ye+.232,0),new C(mt-.035,je+.056,.02),new C(mt+Ft*.5,je+.048,.03),new C(mt+Ft+.038,je+.018,.04),new C(mt+Ft+.042,.52,.05),new C(mt+Ft+.028,.002,.05)]),_=new Jt(D,36,.0055,8,!1);t(o,new F(_,u));let se=new _t(.078,.034),R=t(o,new F(se,r),!1,!0);R.position.set(n-.001,ye+.152,0),R.rotation.y=-Math.PI/2;let pe=new Vt(.0055,10,8);t(o,new F(pe,h),!1,!1).position.set(n+.145,ye+.252,.022);let oe=new Le(.182,.182,.19,24,1,!0,.86,1.16);oe.rotateZ(Math.PI/2),oe.rotateY(Math.PI/2);let we=new Te({color:"#479ca8",roughness:.34,metalness:.35,side:Zt});e.push(ie,Ke,_,se,pe,oe,we);for(let W of[-.24,.24])t(o,new F(oe,we)).position.set(n-.04,a,W);let Z=new R0(o),U=n+.32,G=ye+.152;Z.rod("rubber",[U-.002,G,0],[U,G,0],.057,40);for(let W of[.021,.029,.037,.045,.053,.061])Z.ring("steel",[U+.003,G,0],W,W>.06?.0032:.00135,[0,Math.PI/2,0]);for(let W=0;W<8;W++){let Pe=W*Math.PI/4,Ee=Math.cos(Pe),Je=Math.sin(Pe);Z.rod("steel",[U+.002,G,0],[U+.002,G+Ee*.061,Je*.061],.0017,6),Z.rod("bronze",[U,G+Ee*.061,Je*.061],[U+.007,G+Ee*.061,Je*.061],.0034,6)}Z.rod("teal",[U,G,0],[U+.007,G,0],.017,24),Z.ring("bronze",[U+.006,G,0],.016,.0017,[0,Math.PI/2,0]);for(let W of[.108,.27])Z.ring("steel",[n+W,G,0],.069,.004,[0,Math.PI/2,0]);Z.box("steel",[n+.175,ye+.25,0],[.073,.004,.068],.002);let{ctx:be,map:Q}=cn(768,128);be.fillStyle="#122b36",be.fillRect(0,0,768,128),be.fillStyle="#f9bb51";for(let W=0;W<4;W++)be.fillRect(16+W*34,14,18,100);be.fillStyle="#f5f6ed",be.font="bold 70px Arial",be.fillText("AQUA  /  AP-02",172,90);for(let W of[-1,1]){let Pe=W*.24;for(let fe of[-.091,.091]){let Ge=new ro(.182,.004,6,24,1.16);Z.part(Ge,"steel",[n-.04,a,Pe+fe],[0,0,.86])}let Ee=n-.04+.182*Math.cos(.86),Je=a+.182*Math.sin(.86);Z.rod("steel",[Ee,Je,Pe-.095],[Ee,Je,Pe+.095],.0045);for(let fe of[-.064,.064])Z.rod("steel",[Ee,Je,Pe+fe],[n+.18,ye+.08,Pe+fe],.005);let at=W*.42;Z.plane(Q,[n+.18+k*.5,je+.0315,at],.196,.0325,[-Math.PI/2,0,0]);for(let fe of[n-.04,n+.18])for(let Ge of[-.04,.04])Z.ring("steel",[fe,ye+.081,at+Ge],.009,.002),Z.rod("bronze",[fe,ye+.08,at+Ge],[fe,ye+.088,at+Ge],.0075,6);for(let fe of[.025,.085])for(let Ge of[.103,.18])Z.rod("steel",[n+fe,ye+Ge,W*.064],[n+fe,ye+Ge,W*.071],.006,6);for(let fe of[1.016,1.064]){Z.rod("teal",[fe,.052,W*.268],[fe,.052,W*.284],.02);for(let Ge of[.075,.154,.262])Z.ring("steel",[fe,.052,W*Ge],.018,.002)}}Z.finish(),e.push(Z,Q);let le=new Bt;le.position.set(n-.04,a,0),o.add(le);let Ne=new Le(.014,.014,.96,16);Ne.rotateX(Math.PI/2),t(le,new F(Ne,c));let Ve=new Le(.023,.023,.02,16);Ve.rotateX(Math.PI/2);let v=new Le(.004,.004,.01,6),He=new Le(.046,.046,.054,18);He.rotateX(Math.PI/2);let De=new Le(.062,.062,.008,18);De.rotateX(Math.PI/2);let ve=new nt(.112,.0065,.168),z=new nt(.026,.0065,.168),te=new nt(.085,.014,.005);e.push(Ne,Ve,v,He,De,ve,z,te);for(let W of[-.42,-.3,-.18,.18,.3,.42]){let Pe=t(le,new F(Ve,c));Pe.position.z=W,t(le,new F(v,d)).position.set(0,.024,W)}for(let W of[-.24,.24]){let Pe=t(le,new F(He,c));Pe.position.z=W;for(let at of[W-.024,W+.024]){let fe=t(le,new F(De,c));fe.position.z=at}let Ee=8,Je=W>0?Math.PI/Ee:0;for(let at=0;at<Ee;at++){let fe=at/Ee*Math.PI*2+Je,Ge=new Bt;Ge.position.set(0,0,W),Ge.rotation.z=fe,le.add(Ge),t(Ge,new F(ve,p)).position.set(.094,0,0);let Ye=t(Ge,new F(z,p));Ye.position.set(.156,.0045,0),Ye.rotation.z=.28;for(let At of[-.078,.078])t(Ge,new F(te,p)).position.set(.082,-.006,At)}}let X=new Map;le.updateMatrixWorld(!0);let me=le.matrixWorld.clone().invert();le.traverse(W=>{if(!(W instanceof F))return;let Pe=X.get(W.material)??[],Ee=me.clone().multiply(W.matrixWorld);Pe.push(W.geometry.clone().applyMatrix4(Ee)),X.set(W.material,Pe)}),le.clear();for(let[W,Pe]of X){let Ee=Uo(Pe);Pe.forEach(Je=>Je.dispose()),t(le,new F(Ee,W)),e.push(Ee)}let Ue={value:0},ne={value:0},ue=new _t(.58,.34,36,24);ue.rotateX(-Math.PI/2);let ze=new Te({color:"#F2FBFE",emissive:new N("#B8EAF4"),emissiveIntensity:.24,roughness:.32,metalness:.02,side:Zt});ze.onBeforeCompile=W=>{W.uniforms.uFoamTime=Ue,W.uniforms.uFoamPower=ne,W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFoamUv;
uniform float uFoamTime;
uniform float uFoamPower;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFoamUv = uv;
float churn = sin(uv.x * 26.0 + uFoamTime * 11.0) * cos(uv.y * 22.0 - uFoamTime * 8.5);
transformed.y += churn * 0.014 * uFoamPower + (1.0 - abs(uv.y - 0.5) * 2.0) * 0.010 * uFoamPower;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFoamUv;
uniform float uFoamTime;
uniform float uFoamPower;
float aqFoamNoise(vec2 p) {
  float a = sin(p.x * 17.3 + sin(p.y * 11.7 + uFoamTime * 6.5));
  float b = cos(p.y * 19.1 - cos(p.x * 13.3 - uFoamTime * 7.8));
  float c = sin((p.x + p.y) * 31.0 + uFoamTime * 12.0);
  return 0.5 + 0.22 * a + 0.18 * b + 0.10 * c;
}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
// Asymmetric teardrop/ring envelope centered on rotor immersion (uv.x ~ 0.66) streaming left toward uv.x = 0
vec2 dCenter = vec2((vFoamUv.x - 0.66) * (vFoamUv.x < 0.66 ? 1.45 : 2.9), (vFoamUv.y - 0.5) * 2.15);
float rDist = length(dCenter);
float ringMask = smoothstep(1.0, 0.22, rDist) * (0.62 + 0.38 * smoothstep(0.05, 0.42, rDist));
vec2 advUv = vec2(vFoamUv.x * 3.2 + uFoamTime * 1.45, vFoamUv.y * 2.4 + sin(vFoamUv.x * 8.0 - uFoamTime * 4.0) * 0.18);
float froth = aqFoamNoise(advUv) * ringMask * clamp(uFoamPower * 1.45, 0.0, 1.15);
if (froth < 0.36) discard;`)},e.push(ue,ze);let ke=[];for(let W of[-.24,.24]){let Pe=t(o,new F(ue,ze),!1,!0);Pe.position.set(n-.14,ye+.005,W),Pe.visible=!1,ke.push(Pe)}let _e=40,xe=new Q0(1,1),Me=new Do({color:"#F4FCFF",emissive:new N("#A5E8F5"),emissiveIntensity:.22,roughness:.12,metalness:.05,clearcoat:1});e.push(xe,Me);let Ae=t(o,new io(xe,Me,_e),!1,!1);Ae.instanceMatrix.setUsage(Oo),Ae.frustumCulled=!1,Ae.visible=!1;let Ce=new mo,Re=new Le(.018,.018,.56,16);Re.rotateX(Math.PI/2);let rt=new nt(.088,.018,.032),Ze=new Te({color:"#43535B",roughness:.9,metalness:.06});e.push(Re,rt,Ze);for(let W of[-.024,.024])t(o,new F(Re,Ze)).position.set(1.04+W,.052,0);for(let W of[-.24,0,.24])t(o,new F(rt,c)).position.set(1.04,.042,W);let Ie=new Xt([new C(1.04,.056,-.28),new C(1.22,.16,-.58),new C(1.36,.72,-Xe+.03),new C(1.36,je+.016,-Xe+.026),new C(1.36,je+.046,-Xe-.006),new C(1.36,je+.02,-Xe-.048),new C(1.35,.002,-Xe-.055)]),tt=new Jt(Ie,44,.0042,8,!1);t(o,new F(tt,u),!0,!1),e.push(tt);let Oe=0,ft=0,dt=Math.PI*2*1.6,pt=.8;return{group:o,obstacle:{center:new C(n,ye-.05,0),radius:.42},getOmega(){return Oe},getPowerNorm(){return Oe/dt},sampleFlowField(W,Pe){let Ee=Oe/dt;if(Ee<.01){Pe.set(0,0,0);return}let Je=-W.z*.22-.08*Math.exp(-Math.abs(W.x-n)*1.4),at=W.x*.14;Pe.set(Je*Ee,0,at*Ee)},update(W,Pe){let Ee=Math.max(0,Math.min(100,Pe))/100*dt,Je=1-Math.exp(-W/pt);Oe+=(Ee-Oe)*Je,le.rotation.z+=Oe*W,ft+=W*(.4+Oe/dt*1.8);let at=Oe/dt;if(h.emissiveIntensity=.35+at*2.1,at>.045){let fe=re.clamp((at-.045)/.955,0,1);Ue.value=ft,ne.value=fe;for(let Ye=0;Ye<ke.length;Ye++){let At=ke[Ye];At.visible=!0;let $=Ye===0?-.24:.24;At.position.y=fn(n-.14,$,ft,at)+.004,At.scale.set(.68+.48*fe,1,.72+.38*fe)}Ae.visible=!0;let Ge=Math.max(8,Math.round(_e*fe));Ae.count=Ge;for(let Ye=0;Ye<Ge;Ye++){let At=Ye%2===0?-.24:.24,$=Ye*1.61803,ce=(ft*(2.6+Ye%5*.35)+$)%1,Mt=n-.06-ce*(.22+.26*fe),wt=ye+.008+(.055+.085*fe)*4*ce*(1-ce),it=At+Math.sin($*7.3)*(.075+ce*.045),K=(.0032+Ye%4*.0014)*(1-ce*.45)*(.65+.5*fe);Ce.position.set(Mt,wt,it),Ce.scale.set(K*1.35,K*.85,K),Ce.rotation.set(0,0,-.45+ce*.9),Ce.updateMatrix(),Ae.setMatrixAt(Ye,Ce.matrix)}Ae.instanceMatrix.needsUpdate=!0}else{for(let fe of ke)fe.visible=!1;Ae.visible=!1}},dispose(){Ae.dispose();for(let W of e)W.dispose()}}}function vi(){let o=new Q0(1,1),e=new to({uniforms:{uLightDir:{value:new C(.3,.92,.22).normalize()}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uLightDir;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNormalW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.2);
        float spec = pow(max(dot(reflect(-uLightDir, N), V), 0.0), 18.0);
        vec3 core = vec3(0.10, 0.24, 0.28);
        vec3 rim = vec3(0.82, 0.96, 0.98);
        vec3 col = mix(core, rim, clamp(fresnel * 1.15 + 0.15, 0.0, 1.0)) + vec3(0.95) * spec * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),t=new io(o,e,1800);t.layers.set(Fe),t.frustumCulled=!1,t.count=0;let n=Array.from({length:1800},()=>({active:!1,x:0,y:-10,z:0,r0:.005,phase:0,vx:0,vz:0})),a=new mo,s=0,i=0;function r(l,c){for(let d=0;d<c;d++){let u=n[d];if(!u.active){if(u.active=!0,u.phase=Math.random()*Math.PI*2,l==="paddle"){let h=Math.random()<.5?-.24:.24;u.x=1.04+(Math.random()-.5)*.18,u.y=ye-.08-Math.random()*.24,u.z=h+(Math.random()-.5)*.22,u.r0=.003+Math.random()*.007,u.vx=-.35-Math.random()*.45,u.vz=(Math.random()-.5)*.14}else l==="airstone"?(u.x=-1.26+(Math.random()-.5)*.045,u.y=.065,u.z=-.46+(Math.random()-.5)*.045,u.r0=.0028+Math.random()*.0045,u.vx=.03+Math.random()*.04,u.vz=(Math.random()-.5)*.03):(u.x=1.04+(Math.random()-.5)*.08,u.y=.06,u.z=(Math.random()-.5)*.52,u.r0=.0035+Math.random()*.0065,u.vx=-.06-Math.random()*.08,u.vz=(Math.random()-.5)*.05);return}}}return{mesh:t,update(l,c,d,u,h,p){let w=window.aqProfile.bubbles,m=d>.02?85+d*820:28;s+=m*l;let g=Math.min(45,Math.floor(s));s-=g;for(let y=0;y<g;y++)if(d>.04){let b=Math.random();r(b<.56?"paddle":b<.9?"diffuser":"airstone",w)}else r(Math.random()<.72?"airstone":"diffuser",w);i=Math.max(0,i-l);let f=0;for(let y=0;y<w;y++){let b=n[y];if(!b.active)continue;let M=.18+1.6*Math.sqrt(b.r0);b.y+=M*l,b.vx*=Math.exp(-l*2.2),b.vz*=Math.exp(-l*2.2),b.x+=(b.vx+Math.sin(c*5.2+b.phase)*.035)*l,b.z+=(b.vz+Math.cos(c*4.6+b.phase)*.035)*l;let S=h(b.x,b.z,c);if(b.y>=S-.008){b.active=!1,i<=0&&b.r0>.0065&&(p(b.x,b.z,.35+d*.45),i=.09);continue}let P=Math.max(0,Math.min(1,b.y/ye)),T=b.r0*(1+.08*P);a.position.set(b.x,b.y,b.z),a.scale.set(T,T*.92,T),a.rotation.set(0,0,0),a.updateMatrix(),t.setMatrixAt(f++,a.matrix)}t.count=f,t.instanceMatrix.needsUpdate=!0},dispose(){o.dispose(),e.dispose()}}}var gi=new Set(["KeyW","KeyS","KeyA","KeyD","Space","KeyE","KeyC","ShiftLeft","ShiftRight"]),Kn=class{constructor(e,t){Y(this,"keys",new Set),Y(this,"angles",new G0(0,0,0,"YXZ")),Y(this,"velocity",new C),Y(this,"direction",new C),Y(this,"right",new C),Y(this,"listeners"),Y(this,"locked",!1),Y(this,"drag",null),this.camera=e,this.element=t}get active(){return!!this.listeners}start(e,t){var n;if(this.active)return;let a=this.listeners=new AbortController,{signal:s}=a,i=this.element;this.angles.setFromQuaternion(this.camera.quaternion,"YXZ"),this.angles.z=0;let r=(c,d)=>{this.angles.y-=c*.0021,this.angles.x=re.clamp(this.angles.x-d*.0021,-1.555,1.555),this.camera.quaternion.setFromEuler(this.angles)},l=()=>{this.drag!==null&&i.hasPointerCapture(this.drag)&&i.releasePointerCapture(this.drag),this.drag=null};s.addEventListener("abort",l),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===i?(this.locked=!0,l(),t(!0)):this.locked&&e()},{signal:s}),document.addEventListener("mousemove",c=>{this.locked&&r(c.movementX,c.movementY)},{signal:s}),i.addEventListener("pointerdown",c=>{!this.locked&&c.button===0&&(this.drag=c.pointerId,i.setPointerCapture(c.pointerId))},{signal:s}),i.addEventListener("pointermove",c=>{this.drag===c.pointerId&&!this.locked&&r(c.movementX,c.movementY)},{signal:s}),i.addEventListener("lostpointercapture",l,{signal:s}),window.addEventListener("keyup",c=>this.keys.delete(c.code),{signal:s}),window.addEventListener("blur",e,{signal:s}),document.addEventListener("visibilitychange",()=>{document.hidden&&e()},{signal:s}),t(!1);try{let c=(n=i.requestPointerLock)==null?void 0:n.call(i);c?.then(()=>{!this.active&&document.pointerLockElement===i&&document.exitPointerLock()}).catch(()=>{})}catch{}}keyDown(e){return!this.active||!gi.has(e.code)?!1:(e.preventDefault(),this.keys.add(e.code),!0)}update(e){let t=a=>Number(this.keys.has(a)),n=t("ShiftLeft")||t("ShiftRight")?3.45:1.24;this.camera.getWorldDirection(this.direction),this.right.set(Math.cos(this.angles.y),0,-Math.sin(this.angles.y)),this.direction.multiplyScalar(t("KeyW")-t("KeyS")).addScaledVector(this.right,t("KeyD")-t("KeyA")),this.direction.y+=(t("Space")||t("KeyE"))-t("KeyC"),this.velocity.lerp(this.direction.normalize().multiplyScalar(n),1-Math.exp(-e*13)),this.camera.position.addScaledVector(this.velocity,e),this.camera.fov=re.damp(this.camera.fov,61,7,e),this.camera.updateProjectionMatrix()}stop(){var e;this.active&&((e=this.listeners)==null||e.abort(),this.listeners=void 0,this.locked=!1,document.pointerLockElement===this.element&&document.exitPointerLock(),this.keys.clear(),this.velocity.setScalar(0))}};function oo(o,e,t){return{pos:new C(...o),target:new C(...e),fov:t}}var o0={ISO:oo([2.95,1.92,4.12],[0,.56,0],36),FRONT:oo([0,.78,3.99],[0,.58,0],35),AERATOR:oo([2.05,1.56,1.26],[1.04,.97,0],37),DRIFTWOOD:oo([-1.43,.64,1.42],[-.54,.39,-.1],35),TOP:oo([0,4.28,.006],[0,.5,0],37),UNDERWATER:oo([-1.34,.49,.57],[.26,.51,.07],58),MACRO:oo([.98,.43,.62],[-.38,.48,.15],40),LAB_WIDE:oo([-3.67,2.36,3.85],[0,.98,-.45],51),NILE_VISTA:oo([-.8,.83,-6.25],[-6.8,1.88,-17.4],40)},In=[["ISO",oo([1.66,1.42,4.22],[0,.59,0],32)],["DRIFTWOOD",oo([-.32,.47,1.53],[-.58,.46,-.08],33)],["UNDERWATER",oo([-.79,.62,.6],[.74,.53,-.06],52)],["AERATOR",oo([1.57,1.88,1.46],[1.03,1,-.04],33)],["TOP",oo([.16,4.08,.2],[.15,.5,0],34)],["MACRO",oo([.52,.57,.6],[-.65,.44,-.08],47)],["NILE_VISTA",oo([-2.2,.95,-7.2],[-10.5,1.58,-17.4],39)],["LAB_WIDE",oo([-2.56,1.35,3.15],[0,.67,-.15],41)]];function _0(o){return o==="UNDERWATER"||o==="MACRO"?"tank":o==="NILE_VISTA"?"river":"room"}var Mo=re.clamp,Gn=class{constructor(e,t,n){Y(this,"camera"),Y(this,"controls"),Y(this,"free"),Y(this,"events",new AbortController),Y(this,"reduced",matchMedia("(prefers-reduced-motion: reduce)").matches),Y(this,"preset","ISO"),Y(this,"from",oo([4.03,2.39,4.51],[0,.66,0],39)),Y(this,"elapsed",0),Y(this,"duration",2.3),Y(this,"cut",!1),Y(this,"lastActivity",performance.now()),Y(this,"tourIndex",-1),Y(this,"tourTime",0),Y(this,"offset",new C),Y(this,"route",new Tn),Y(this,"destination",new Tn),this.el=e,this.presentMode=n,this.camera=new Aa(36,t,.025,64),this.controls=new Ua(this.camera,e),this.free=new Kn(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.panSpeed=.85,this.controls.mouseButtons.MIDDLE=Y0.PAN,this.controls.enabled=!1,this.configureOrbit(),this.place(this.from,o0.ISO,this.reduced?1:0),this.reduced&&this.finish();let{signal:a}=this.events,s=r=>{this.controls.mouseButtons.LEFT=r?Y0.PAN:Y0.ROTATE,e.style.cursor=r?"move":""},i=()=>{this.lastActivity=performance.now()};e.addEventListener("pointerdown",r=>{i(),s(r.altKey)},{signal:a,capture:!0}),e.addEventListener("wheel",i,{signal:a,passive:!0}),window.addEventListener("keyup",r=>{r.key==="Alt"&&s(!1)},{signal:a}),window.addEventListener("blur",()=>s(!1),{signal:a}),this.controls.addEventListener("start",i)}get touring(){return this.tourIndex>=0}getPreset(){return this.preset}configureOrbit(){let e=_0(this.preset);this.controls.minDistance=e==="tank"?.22:.85,this.controls.maxDistance=e==="river"?17:e==="tank"?2.8:5.95,this.controls.maxPolarAngle=e==="room"?1.54:Math.PI-.05,this.controls.enablePan=e!=="river"}fade(e=1){this.el.style.opacity=e===1?"":String(e)}place(e,t,n,a=!1){let s=this.controls.target.lerpVectors(e.target,t.target,n);if(a){let i=this.route.setFromVector3(this.offset.subVectors(e.pos,e.target)),r=this.destination.setFromVector3(this.offset.subVectors(t.pos,t.target)),l=r.theta-i.theta;i.theta+=n*Math.atan2(Math.sin(l),Math.cos(l)),i.phi+=n*(r.phi-i.phi),i.radius+=n*(r.radius-i.radius),this.camera.position.setFromSpherical(i).add(s)}else this.camera.position.lerpVectors(e.pos,t.pos,n);a&&(this.camera.position.x=Mo(this.camera.position.x,-4.65,4.65),this.camera.position.z=Mo(this.camera.position.z,-4.65,4.65)),this.camera.fov=this.fit(e.fov+n*(t.fov-e.fov)),this.camera.updateProjectionMatrix(),this.camera.lookAt(s)}fit(e){let t=Math.max(1,Math.min(1.68,1.01+Math.max(0,this.camera.aspect-.72)*.65)/this.camera.aspect);return Math.min(98,2*re.radToDeg(Math.atan(Math.tan(re.degToRad(e/2))*t)))}finish(){this.duration=0,this.controls.enabled=!0,this.fade()}setPreset(e){this.cut=this.free.active||_0(e)!==_0(this.preset)||this.touring||this.cut&&this.duration>0,this.stopModes(),this.from.pos.copy(this.camera.position),this.from.target.copy(this.controls.target),this.from.fov=2*re.radToDeg(Math.atan(Math.tan(re.degToRad(this.camera.fov/2))/Math.max(1,Math.min(1.68,1.01+Math.max(0,this.camera.aspect-.72)*.65)/this.camera.aspect))),this.preset=e,this.configureOrbit(),this.elapsed=0,this.duration=this.cut?.54:1.32,this.controls.enabled=!1,this.reduced&&(this.place(o0[e],o0[e],1),this.finish())}startFree(e,t){this.stopModes(),this.free.start(e,t)}startTour(){this.stopModes(),this.tourIndex=0,this.tourTime=0,this.preset=In[0][0]}keepFreeView(){this.stopModes(),this.heldView=!0;let e=this.controls;this.camera.getWorldDirection(e.target).add(this.camera.position),e.minDistance=.1,e.maxDistance=20,e.maxPolarAngle=Math.PI,e.enablePan=!0,e.autoRotate=!1,e.enabled=!0}stopModes(){this.heldView=!1,this.free.stop(),this.tourIndex=-1,this.duration=0,this.fade(),this.lastActivity=performance.now(),this.controls.enabled&&(this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=!0),this.controls.enabled=!1}resize(e,t){this.camera.aspect=e/Math.max(1,t),!this.heldView&&!this.free.active&&!this.duration&&!this.touring&&(this.camera.fov=this.fit(o0[this.preset].fov)),this.camera.updateProjectionMatrix()}update(e,t){let n=this.camera.position;if(this.free.active){this.free.update(e),n.y=Mo(n.y,-.32,8);let i=Math.hypot(n.x,n.z);i>19&&(n.x*=19/i,n.z*=19/i);return}if(this.heldView){this.controls.update(e);return}if(this.touring){this.tourTime+=e;let i=8;this.tourTime>=i&&(this.tourTime-=i,this.tourIndex=(this.tourIndex+1)%In.length);let[r,l]=In[this.tourIndex];this.preset=r;let c=this.tourTime/i;this.place(o0[r],l,this.reduced?0:c),this.reduced||this.fade(re.smoothstep(Math.min(c,1-c),0,.055));return}if(this.duration>0){this.elapsed+=e;let i=Math.min(1,this.elapsed/this.duration),r=o0[this.preset];if(this.cut)i>=.5&&this.place(r,r,1),this.fade(re.smoothstep(Math.abs(2*i-1),0,1));else{let l=i*i*i*(10+i*(-15+6*i));this.place(this.from,r,l,_0(this.preset)==="room")}i>=1&&this.finish();return}let a=_0(this.preset),s=this.controls.target;if(a!=="river"&&(s.x=Mo(s.x,-3.2,3.2),s.y=Mo(s.y,-.1,2.35),s.z=Mo(s.z,-3.2,3.2)),this.controls.autoRotate=this.presentMode&&!this.reduced&&this.preset==="ISO"&&performance.now()-this.lastActivity>2e4,this.controls.autoRotateSpeed=.42,this.controls.update(e),a==="tank")this.reduced||(n.y+=.006*(Math.sin(t*1.6)-Math.sin((t-e)*1.6))),n.x=Mo(n.x,-mt+.07,mt-.07),n.z=Mo(n.z,-Xe+.07,Xe-.07),n.y=Mo(n.y,.15,1.01);else if(a==="river")n.y=Mo(n.y,-.2,6),n.z=Mo(n.z,-22,-5.45),n.x=Mo(n.x,-12,12);else{let i=mt+Ft+.16-Math.abs(n.x),r=Xe+Ft+.16-Math.abs(n.z);i>0&&r>0&&n.y<je+.16&&(i<r?n.x+=Math.sign(n.x||1)*i:n.z+=Math.sign(n.z||1)*r),n.x=Mo(n.x,-4.65,4.65),n.z=Mo(n.z,-4.65,4.65),n.y=Mo(n.y,-.27,4.42)}this.camera.lookAt(s)}dispose(){this.free.stop(),this.events.abort(),this.controls.dispose()}};function wi(){let o=new Vt(.015,8,6),e=new Te({color:"#C4843A",roughness:.72,metalness:.05}),t=new io(o,e,48);t.layers.set(Fe),t.count=0,t.frustumCulled=!1;let n=Array.from({length:48},()=>({active:!1,pos:new C(0,-10,0),vy:0,age:0})),a=new mo;return{mesh:t,dropFeed(s){let i=0,r=(Math.random()-.5)*1.1,l=(Math.random()-.5)*.5;s(r,l,.85);for(let c=0;c<48&&i<18;c++)n[c].active||(n[c].active=!0,n[c].age=0,n[c].pos.set(Math.max(-mt+.25,Math.min(mt-.25,r+(Math.random()-.5)*.85)),ye+.14+Math.random()*.18,Math.max(-Xe+.22,Math.min(Xe-.22,l+(Math.random()-.5)*.55))),n[c].vy=-.6-Math.random()*.4,i++)},getActivePellets(){return n},consumePellet(s){s.active=!1},update(s,i,r){let l=0;for(let c=0;c<48;c++){let d=n[c];if(!d.active)continue;if(d.age+=s,d.age>22){d.active=!1;continue}let u=r(d.pos.x,d.pos.z,i)-.006;if(d.pos.y>u)d.pos.y=Math.max(u,d.pos.y+d.vy*s);else{let h=d.age>4?Math.min(.35,(d.age-4)*.025):0;d.pos.y=u-h}a.position.copy(d.pos),a.scale.set(1.1,.72,1),a.rotation.set(0,d.age*.5+c,0),a.updateMatrix(),t.setMatrixAt(l++,a.matrix)}t.count=l,t.instanceMatrix.needsUpdate=!0},dispose(){o.dispose(),e.dispose()}}}var yi=new C(4.2,1.2,2),gs=`
  vec4 transmitOut(vec3 behindCentre, vec3 target, vec3 trans) {
    float k = max(max(trans.r, trans.g), trans.b);
    float a = clamp(1.0 - k, 0.015, 1.0);
    return vec4((target - (1.0 - a) * behindCentre) / a, a);
  }
`,bi=`
  float gHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float gNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x),
               mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`;function xi(){let o=new Bt;o.name="TankGlassOverlay";let e=[],t={uSceneColor:{value:null},uResolution:{value:new Qt(1920,1080)},uTime:{value:0},uAbsorb:{value:yi.clone()},uReflScale:{value:1}},n=`
    varying vec3 vWorldPos;
    varying vec3 vWorldNorm;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vWorldNorm = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,a=new to({transparent:!0,depthWrite:!1,side:j0,defines:{},uniforms:{...t,uThickness:{value:Ft},uEnvMap:{value:null},uEnvIntensity:{value:1}},vertexShader:n,fragmentShader:`
      uniform sampler2D uSceneColor;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform vec3 uAbsorb;
      uniform float uThickness;
      uniform float uReflScale;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec2 vUv;
      ${jn}
      ${bi}
      ${gs}

      void main() {
        vec2 screenUV = gl_FragCoord.xy / uResolution;
        vec3 N0 = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Float-glass roller wave: a barely visible undulation that makes reflections breathe.
        vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N0));
        vec2 q = vec2(dot(vWorldPos, T), vWorldPos.y) * vec2(2.3, 0.9);
        vec2 wave = vec2(gNoise(q) - 0.5, gNoise(q + 17.3) - 0.5) * 0.0035;
        vec3 N = normalize(N0 + T * wave.x + vec3(0.0, wave.y, 0.0));

        float ndv = clamp(dot(N, V), 1e-3, 1.0);
        float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);

        // Path length inside the slab from Snell's law (n = 1.5) \u2192 iron-green transmission.
        float sinT = sqrt(max(0.0, 1.0 - ndv * ndv)) / 1.5;
        float cosT = sqrt(max(0.05, 1.0 - sinT * sinT));
        vec3 trans = exp(-uAbsorb * uThickness / cosT) * (1.0 - F) * 0.996;

        // A slab only shifts the view sideways; keep that shift tiny and grazing-only.
        vec2 shift = (mat3(viewMatrix) * (N0 - V)).xy * 0.0016 * (1.0 - ndv);
        vec3 behind = texture2D(uSceneColor, clamp(screenUV + shift, 0.002, 0.998)).rgb;
        vec3 behindCentre = texture2D(uSceneColor, screenUV).rgb;

        vec3 R = reflect(-V, N);
        vec3 refl = envRadiance(R, 0.0) * F * uReflScale;

        // Waterline meniscus (water climbs the glass) + a faint mineral line just above it.
        vec2 p = vWorldPos.xz;
        float height = ${ye.toFixed(4)} + .0045*sin(dot(p,vec2(3.1,1.9))+1.45*uTime)
          + .0032*sin(dot(p,vec2(-2.3,4.2))+1.95*uTime)
          + .0022*sin(dot(p,vec2(5.8,-3.5))+2.55*uTime);
        float dy = vWorldPos.y - height;
        float meniscus = 1.0 - smoothstep(0.0004, 0.0045 + fwidth(vWorldPos.y), abs(dy - 0.0012));
        float scale = smoothstep(0.004, 0.009, dy) * (1.0 - smoothstep(0.012, 0.03, dy))
                    * (0.35 + 0.65 * gNoise(vec2(dot(vWorldPos, T) * 140.0, dy * 260.0)));
        vec3 ambient = envRadiance(N0, 1.0);
        trans *= 1.0 - meniscus * 0.4 - scale * 0.05;
        refl += ambient * (meniscus * 0.32 + scale * 0.045)
              + envRadiance(vec3(R.x, abs(R.y), R.z), 0.08) * meniscus * 0.18;

        gl_FragColor = transmitOut(behindCentre, behind * trans + refl, trans);
      }
    `});e.push(a);let s=new to({transparent:!0,depthWrite:!1,side:j0,defines:{},uniforms:{...t,uEdgePath:{value:.32},uEnvMap:{value:null},uEnvIntensity:{value:1}},vertexShader:n,fragmentShader:`
      uniform sampler2D uSceneColor;
      uniform vec2 uResolution;
      uniform vec3 uAbsorb;
      uniform float uEdgePath;
      uniform float uReflScale;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      varying vec2 vUv;
      ${jn}
      ${gs}

      void main() {
        vec2 screenUV = gl_FragCoord.xy / uResolution;
        vec3 N = normalize(vWorldNorm);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(dot(N, V), 1e-3, 1.0);
        float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);

        vec3 deep = exp(-uAbsorb * uEdgePath);
        vec3 behindCentre = texture2D(uSceneColor, screenUV).rgb;
        vec2 smear = (mat3(viewMatrix) * N).xy * 0.006;
        vec3 behind = texture2D(uSceneColor, clamp(screenUV - smear, 0.002, 0.998)).rgb;

        // Light piped along the pane: room light from above and around, filtered deep green.
        vec3 piped = (envRadiance(vec3(0.0, 1.0, 0.0), 0.9) * 0.55
                    + envRadiance(-N, 1.0) * 0.45) * deep * 0.62;
        // Alternating bright/dark bands from multiple internal reflections.
        float bands = 0.78 + 0.22 * cos((1.0 - ndv) * 38.0);
        vec3 trans = deep * (1.0 - F) * 0.5;
        vec3 refl = envRadiance(reflect(-V, N), 0.02) * F * uReflScale;

        gl_FragColor = transmitOut(behindCentre, behind * trans * bands + piped * bands + refl, trans);
      }
    `});e.push(s);let i=new dn([a,s]);a.uniforms.uEnvMap=i.uniforms.uEnvMap,a.uniforms.uEnvIntensity=i.uniforms.uEnvIntensity,s.uniforms.uEnvMap=i.uniforms.uEnvMap,s.uniforms.uEnvIntensity=i.uniforms.uEnvIntensity;let r=new _t(co,je),l=new _t(no,je);e.push(r,l);let c=(b,M,S,P)=>{let T=new F(b,a);T.position.set(M,je*.5,S),T.rotation.y=P,T.layers.set(z0),T.renderOrder=4,o.add(T)};c(r,0,Xe+Ft*.5,0),c(r,0,-.806,Math.PI),c(l,mt+Ft*.5,0,Math.PI/2),c(l,-1.606,0,-Math.PI/2);let d=.0032,u=new nt(Ft,je,Ft),h=new nt(co+Ft*2,d,Ft),p=new nt(Ft,d,no);e.push(u,h,p);let w=(b,M,S,P)=>{let T=new F(b,s);T.position.set(M,S,P),T.layers.set(z0),T.renderOrder=5,o.add(T)};for(let b of[-1,1])for(let M of[-1,1])w(u,b*(mt+Ft*.5),je*.5,M*(Xe+Ft*.5));for(let b of[-1,1])w(h,0,je-d*.5,b*(Xe+Ft*.5));for(let b of[-1,1])w(p,b*(mt+Ft*.5),je-d*.5,0);let m=.0095,g=new An;g.moveTo(0,0),g.lineTo(m,0),g.quadraticCurveTo(m*.3,m*.3,0,m),g.lineTo(0,0);let f=new ka(g,{depth:je-.004,bevelEnabled:!1,curveSegments:6});f.rotateX(-Math.PI/2),e.push(f);let y=new Do({color:"#0a0c0d",roughness:.34,metalness:0,clearcoat:.5,clearcoatRoughness:.18});e.push(y);for(let b of[-1,1])for(let M of[-1,1]){let S=new F(f,y);S.position.set(b*mt,.002,M*Xe),S.scale.set(-b,1,M),S.layers.set(Fe),S.receiveShadow=!0,o.add(S)}return{group:o,setSceneTexture(b,M){t.uSceneColor.value=b,t.uResolution.value.copy(M)},setEnvironment(b,M){i.set(b,M)},update(b){t.uTime.value=b},setTheme(b){t.uReflScale.value=b?.85:1},dispose(){for(let b of e)b.dispose()}}}var Mi="./assets/clouds-panorama-CH1IthF-.jpg",Si="./assets/nile-riverbank-DB_jDfTr.webp",v0=-.68,nn=30;function Ai(){let o=new Bt,e=Ts.load(Si);e.colorSpace=po,e.anisotropy=4;let t={uBank:{value:e},uTime:{value:0},uDay:{value:0},uDusk:{value:0},uMist:{value:0},uSun:{value:new C},uBoat:{value:new Qt},uSeasonTint:{value:new N}},n={uniforms:t,vertexShader:`
      varying vec3 vWorld;
      void main(){
        vec4 world = modelMatrix * vec4(position,1.);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform sampler2D uBank;
      uniform float uTime,uDay,uDusk,uMist;
      uniform vec3 uSeasonTint,uSun;
      uniform vec2 uBoat;
      const float radius = ${nn.toFixed(1)};
      const float level = ${v0};
      const float shoreline = 0.393;

      float hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
        q += dot(q,q.yzx+19.19);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      vec3 grade(vec3 c) {
        vec3 night = c * vec3(.045,.14,.26);
        vec3 sunlit = c * vec3(1.08,1.12,1.17);
        return mix(mix(night,sunlit,uDay), c*vec3(1.55,.79,.42),uDusk);
      }
      void main(){
        vec3 view = normalize(vWorld-cameraPosition);
        vec2 dir = normalize(view.xz);
        vec2 p = vWorld.xz;
        float b = dot(p,dir);
        float d = max(0.,sqrt(max(0.,b*b+radius*radius-dot(p,p)))-b);
        vec2 hit = p + dir*d;
        float az = atan(hit.x,hit.y)/6.2831853;
        float u = mix(.093,.892,1.-abs(fract(az*2.+.075)*2.-1.));
        float y = (vWorld.y-level)/20.;
        vec3 light = mix(vec3(.36,.68,1.),vec3(1.,.91,.68),uDay);
        light = mix(light,vec3(1.,.47,.14),uDusk);
        float align = max(0.,dot(dir,normalize(uSun.xz)));
        vec3 haze = mix(vec3(.018,.062,.12),vec3(.58,.81,.97),uDay);
        haze = mix(haze,vec3(1.18,.47,.20),uDusk);
        float cell = az*480.;
        float lamp = step(.94,hash(vec2(floor(cell),7.))) * (1.-uDay);
        float x = fract(cell)-.5;
        vec3 glow = vec3(2.1,.81,.18)*lamp*(.9+.1*sin(uTime*1.4+floor(cell)));

        #ifdef BANK
          vec3 color = grade(texture2D(uBank,vec2(u,shoreline+y)).rgb);
          color *= mix(uSeasonTint,vec3(1.),smoothstep(.11,.22,y));
          color = mix(color,haze,.065+uMist*.43);
          color += glow*exp(-x*x*56.-pow(abs(y-.028)*420.,2.));
          color += light * pow(align,24.) * uDusk * (.08+.34*smoothstep(.04,.24,y));
          gl_FragColor=vec4(color,1.-smoothstep(.225,.36,y));
        #else
          float t=uTime;
          float shore = smoothstep(0.,3.,d);
          // Crosswind, capillary waves and longer travelling swells.
          vec2 q = mat2(.96,-.28,.28,.96)*p;
          float swell = noise(q*vec2(.7,2.2)+vec2(.10,-.29)*t);
          float ripple = noise(q*vec2(2.,12.)+vec2(-.47,.85)*t+swell*2.);
          float fine = noise(q*vec2(8.,30.)+vec2(.63,-1.1)*t+ripple);
          float slope = (swell-.5)*.48+(ripple-.5)*.78+(fine-.5)*.51;
          float drop = d*max(0.,-view.y)/max(.1,length(view.xz))/20.;
          float depth = 1.-exp(-drop*3.);
          vec2 uv = vec2(u,shoreline-.375*depth);
          uv += vec2(.007*(fine-.5),.044*slope)*shore;
          vec3 water = grade(texture2D(uBank,uv).rgb);
          vec3 deep = mix(vec3(.003,.036,.058),vec3(.016,.20,.235),uDay);
          water = mix(water,deep,depth*.82);
          float reflection = clamp(drop+slope*.10*shore,0.,.49);
          vec3 reflected = grade(texture2D(uBank,vec2(uv.x,shoreline+reflection)).rgb);
          reflected = mix(reflected,haze,smoothstep(.16,.36,reflection));
          water = mix(water,reflected,shore*clamp(.47+slope*.55+view.y*.46,.08,.8));
          water += glow*.49*exp(-abs(x+slope*.52)*8.-drop*30.)*smoothstep(.36,.69,fine);
          float sheen = pow(align,19.)*(.19+.81*uDusk);
          float glint = smoothstep(.25,.62,slope) * smoothstep(.15,.72,fine);
          water += light*shore*(.025*swell+.075*glint+sheen*(.09+glint*4.4));

          // A broken sail reflection and a wake trailing the moving hull.
          vec2 radial=normalize(uBoat);
          vec2 rel=p-uBoat;
          vec2 local=vec2(dot(rel,vec2(radial.y,-radial.x)),dot(rel,radial));
          float wake=abs(abs(local.y)-.13+local.x*.19);
          water += vec3(.22,.32,.35)*exp(-wake*25.-abs(local.x)*.82)
                    * (1.-smoothstep(.2,.65,local.x))*ripple;
          float sail=abs(local.x-local.y*.12+slope*.4);
          water=mix(water,light*.62, (1.-smoothstep(.03,.45,sail))*
                    exp(-abs(local.y)*1.1)*step(local.y,0.)*fine);
          water *= 1.-.78*exp(-5.*abs(local.y)-2.*abs(local.x));
          gl_FragColor=vec4(mix(water,haze,(.065+.43*uMist)*(1.-smoothstep(0.,10.,d))),1.);
        #endif
      }
    `},a=new F(new Le(nn,nn,9,256,1,!0),new to({...n,defines:{BANK:1},side:X0,transparent:!0,depthWrite:!1}));a.position.y=v0+4.4,a.renderOrder=-8;let s=new F(new Fa(nn+.08,256),new to(n));return s.rotation.x=-Math.PI/2,s.position.y=v0,o.add(a,s),{group:o,uniforms:t,dispose(){e.dispose();for(let i of[a,s])i.geometry.dispose(),i.material.dispose()}}}var gt=-.52,Bo=-4.95,It=5.05,_o=-5.05,qo=5.05,$t=4.76,So=5.34,To=2.68,Ao=2.04,bt="#2b4349",ao="#172428",lt="#b79560",lo="#7c5c42",un="#9b7a5a",vo="#8fa0a4",Zn="#77796e",P0="#a19884",hn=new C(0,1,0);function r0(o){return()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296)}function Ci(){let o=document.createElement("canvas");o.width=512,o.height=320;let e=o.getContext("2d");e.fillStyle="#F3F6F4",e.fillRect(0,0,512,320),e.fillStyle="#102B35",e.fillRect(16,14,480,42),e.fillStyle="#CFED79",e.fillRect(16,52,480,4),e.fillStyle="#F4FCFE",e.font="bold 15px sans-serif",e.fillText("NILE TILAPIA (O. NILOTICUS) \u2014 ML SURVIVAL & SHAP TELEMETRY",28,39),e.fillStyle="#E4ECEE",e.fillRect(20,68,224,152),e.fillStyle="#153541",e.font="bold 12px sans-serif",e.fillText("SHAP FEATURE IMPACT (RF-100)",30,88),[["DO (mg/L)",.88,"#0D859B"],["Temp (\xB0C)",.76,"#D96B38"],["pH Level",.52,"#4C7C0F"],["Turbidity",.39,"#B87909"],["\u0394DO 3h",.64,"#256D85"]].forEach(([a,s,i],r)=>{let l=104+r*22;e.fillStyle="#223E47",e.font="11px monospace",e.fillText(a,28,l+10),e.fillStyle="#CFDCE0",e.fillRect(98,l,132,12),e.fillStyle=i,e.fillRect(98,l,Math.round(132*s),12)}),e.fillStyle="#E4ECEE",e.fillRect(258,68,234,152),e.fillStyle="#153541",e.font="bold 12px sans-serif",e.fillText("HYPOXIA \xD7 THERMAL ENVELOPE",268,88);let t=e.createLinearGradient(270,98,478,206);t.addColorStop(0,"#2B8A78"),t.addColorStop(.48,"#88C468"),t.addColorStop(.78,"#E8AE48"),t.addColorStop(1,"#D64848"),e.fillStyle=t,e.fillRect(272,98,206,108),e.strokeStyle="rgba(255,255,255,0.75)",e.lineWidth=1.5;for(let a=1;a<=3;a++)e.beginPath(),e.arc(325,138,a*28,-.3,Math.PI*.85),e.stroke();e.fillStyle="#DCE6E9",e.fillRect(20,232,472,72),e.strokeStyle="#153541",e.lineWidth=1.5;for(let a=0;a<4;a++){let s=62+a*116;e.strokeRect(s-32,246,68,42),e.fillStyle="#0D859B",e.fillRect(s-26,264,56,18)}let n=new ko(o);return n.colorSpace=po,n}function Pi(){let o=document.createElement("canvas");o.width=512,o.height=300;let e=o.getContext("2d");e.fillStyle="#0A1E26",e.fillRect(0,0,512,300),e.strokeStyle="#244A58",e.lineWidth=2,e.strokeRect(10,10,492,280),e.fillStyle="#67E8F9",e.font="bold 16px monospace",e.fillText("AQUAPULSE // NILE CONSERVATORY BAY 01",24,38),e.fillStyle="#CFED79",e.fillRect(390,23,92,20),e.fillStyle="#0A1E26",e.font="bold 12px monospace",e.fillText("ONLINE \xB7 A=B",396,37);let t=["#67E8F9","#CFED79","#F6C453","#5EEAD4"];for(let a=0;a<4;a++){let s=82+a*52;e.strokeStyle="rgba(138,170,180,0.18)",e.beginPath(),e.moveTo(24,s),e.lineTo(488,s),e.stroke(),e.strokeStyle=t[a],e.lineWidth=2.2,e.beginPath();for(let i=24;i<=488;i+=6){let r=s+Math.sin(i*.032+a*1.7)*11+Math.cos(i*.075-a*.9)*5;i===24?e.moveTo(i,r):e.lineTo(i,r)}e.stroke()}let n=new ko(o);return n.colorSpace=po,n}function Ei(){let o=document.createElement("canvas");o.width=128,o.height=256;let e=o.getContext("2d"),t=e.createImageData(128,256);for(let a=0;a<256;a++){let s=a/255,i=Math.sin(Math.min(1,s*1.15)*Math.PI*.5)*Math.pow(1-s,1.35);for(let r=0;r<128;r++){let l=r/127*2-1,c=Math.exp(-l*l*3.6),d=.82+.18*Math.sin(l*14)*Math.cos(l*7),u=Math.max(0,Math.min(1,i*c*d)),h=(a*128+r)*4;t.data[h]=255,t.data[h+1]=250,t.data[h+2]=240,t.data[h+3]=Math.round(u*255)}}e.putImageData(t,0,0);let n=new ko(o);return n.colorSpace=po,n}var U0=class{constructor(){Y(this,"pieces",new Map)}add(e,t,n="paint",a=0,s=0){let i=e.index?e.toNonIndexed():e;i!==e&&e.dispose(),i.deleteAttribute("uv"),i.hasAttribute("normal")||i.computeVertexNormals();let r=i.getAttribute("position").count;if(!i.hasAttribute("color")){let c=new N(t),d=new Float32Array(r*3);for(let u=0;u<d.length;u+=3)c.toArray(d,u);i.setAttribute("color",new Dt(d,3))}if(n==="foliage"&&!i.hasAttribute("aSway")){let c=new Float32Array(r*2);for(let d=0;d<r;d++)c[d*2]=a,c[d*2+1]=s;i.setAttribute("aSway",new Dt(c,2))}let l=this.pieces.get(n)??[];l.push(i),this.pieces.set(n,l)}box(e,t,n,a,s,i,r,l="paint",c=0){let d=new nt(a,s,i);c!==0&&d.rotateY(c),d.translate(e,t,n),this.add(d,r,l)}rod(e,t,n,a,s="metal",i=n,r=12){let l=new C(t[0]-e[0],t[1]-e[1],t[2]-e[2]),c=l.length();if(c<1e-5)return;let d=new Le(i,n,c,r);d.applyQuaternion(new m0().setFromUnitVectors(hn,l.normalize())),d.translate((e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5),this.add(d,a,s)}foliageStem(e,t,n,a,s,i,r,l=6,c=0){let d=new C(t[0]-e[0],t[1]-e[1],t[2]-e[2]),u=d.length();if(u<1e-5)return;let h=new Le(a,n,u,l,4,!1),p=h.toNonIndexed();h.dispose(),p.deleteAttribute("uv");let w=p.getAttribute("position"),m=w.count,g=new Float32Array(m*2),f=new Float32Array(m*3),y=new N(s);for(let b=0;b<m;b++){let M=re.clamp((w.getY(b)+u*.5)/u,0,1);g[b*2]=re.lerp(c,i,M*M),g[b*2+1]=r;let S=.72+.34*M;f[b*3]=y.r*S,f[b*3+1]=y.g*S,f[b*3+2]=y.b*S}p.applyQuaternion(new m0().setFromUnitVectors(hn,d.normalize())),p.translate((e[0]+t[0])*.5,(e[1]+t[1])*.5,(e[2]+t[2])*.5),p.computeVertexNormals(),p.setAttribute("color",new Dt(f,3)),p.setAttribute("aSway",new Dt(g,2)),this.add(p,s,"foliage")}mesh(e){let t=new Bt;for(let[n,a]of this.pieces){if(a.length===0)continue;let s=Uo(a,!1);if(a.forEach(r=>r.dispose()),!s)continue;let i=new F(s,e[n]);i.castShadow=n==="paint"||n==="metal"||n==="foliage",i.receiveShadow=n==="paint"||n==="metal",i.layers.set(Fe),t.add(i)}return this.pieces.clear(),t}};function an(o,e,t,n,a=!1){let s=t[0]-e[0],i=t[1]-e[1],r=Math.hypot(s,i),l=s/r,c=i/r,d=-c,u=l,h=(e[0]+t[0])*.5,p=(e[1]+t[1])*.5;d*-h+u*-p<0&&(d=-d,u=-u);let w=Math.atan2(d,u),m=new m0().setFromAxisAngle(hn,w),g=(k,E,L,I,V,O,B,j="paint")=>{let ae=new nt(I,V,O);ae.applyQuaternion(m);let he=h+l*k+d*L,ie=p+c*k+u*L;ae.translate(he,E,ie),o.add(ae,B,j)},f=(k,E,L)=>[h+l*k+d*L,E,p+c*k+u*L],y=.22,b=y-gt,M=(y+gt)*.5;if(a){let k=(r-2.08)*.5;for(let E of[-1,1]){let L=E*(1.04+k*.5);g(L,M,-.05,k,b,.18,Zn,"paint"),g(L,gt+.055,.044,k,.11,.028,"#475250","paint"),g(L,y+.02,-.025,k+.02,.044,.28,P0,"paint"),g(L,y-.042,.044,k,.012,.012,lt,"metal")}g(0,gt+.008,-.02,1.04*2+.08,.016,.3,P0,"paint"),g(0,gt+.017,.04,1.04*2,.006,.045,lt,"metal")}else g(0,M,-.05,r,b,.18,Zn,"paint"),g(0,gt+.055,.044,r,.11,.028,"#475250","paint"),g(0,y+.02,-.025,r+.04,.044,.28,P0,"paint"),g(0,y-.042,.044,r,.012,.012,lt,"metal");let S=Math.max(2,Math.round(r/.84));for(let k=1;k<S;k++){let E=-r*.5+k/S*r;a&&Math.abs(E)<1.12||g(E,M,.042,.008,b-.04,.012,"#49534e","paint")}let P=1.48,T=2.76,A=3.86;if(a){let k=(r-2.08)*.5;for(let E of[-1,1]){let L=E*(1.04+k*.5);g(L,P,-.065,k,.032,.062,bt,"metal")}}else g(0,P,-.065,r,.032,.062,bt,"metal");g(0,T,-.062,r,.064,.105,bt,"metal"),g(0,A,-.062,r,.046,.085,bt,"metal"),g(0,$t,-.05,r+.08,.14,.18,bt,"metal"),g(0,$t-.085,.024,r,.038,.052,lo,"paint");for(let k=0;k<=n;k++){let E=-r*.5+k/n*r;if(a&&Math.abs(E)<.85){g(E,(T+$t)*.5,-.062,.068,$t-T,.095,bt,"metal");continue}let L=k%2===0||k===n,I=L?.105:.058,V=L?.135:.088;if(g(E,(y+$t)*.5,-.062,I,$t-y,V,bt,"metal"),L&&(g(E,(y+$t)*.5,.012,.044,$t-y-.12,.03,lo,"paint"),g(E,y+.075,.016,.12,.095,.052,ao,"metal"),g(E,y+.13,.022,.126,.015,.058,lt,"metal")),k<n){let O=E+.5/n*r,B=r/n;a&&Math.abs(O)<1.05||g(O,(y+T)*.5,-.068,.034,T-y,.058,bt,"metal"),g(O,(T+$t)*.5,-.068,.032,$t-T,.054,bt,"metal");let j=B*.42;o.rod(f(O-j,A+.05,.16),f(O+j,A+.05,.16),.016,vo,"metal");for(let ae of[-j,j])o.rod(f(O+ae,A+.05,.16),f(O+ae,$t-.09,-.05),.014,vo,"metal")}}}function Ti(o){let e=To*2,t=Ao*2;o.box(0,So,-Ao,e+.16,.12,.12,bt,"metal"),o.box(0,So,Ao,e+.16,.12,.12,bt,"metal"),o.box(-To,So,0,.12,.12,t,bt,"metal"),o.box(To,So,0,.12,.12,t,bt,"metal"),o.box(0,So-.07,-Ao,e+.08,.036,.08,lo,"paint"),o.box(0,So-.07,Ao,e+.08,.036,.08,lo,"paint"),o.box(-To,So-.07,0,.08,.036,t,lo,"paint"),o.box(To,So-.07,0,.08,.036,t,lo,"paint");let n=[[_o,Bo,-To,-Ao],[qo,Bo,To,-Ao],[_o,It,-To,Ao],[qo,It,To,Ao]];for(let[d,u,h,p]of n)o.rod([d,$t,u],[h,So,p],.055,bt,"metal"),o.rod([d*.96,$t-.65,u*.96],[(d+h)*.5,($t+So)*.5-.04,(u+p)*.5],.026,lt,"metal");let a=[-3.35,-1.68,0,1.68,3.35];for(let d of a){let u=re.clamp(d,-To,To);for(let[h,p]of[[Bo,-Ao],[It,Ao]])o.rod([d,$t,h],[u,So,p],.038,bt,"metal"),o.rod([d,$t-.52,h+(h<0?.06:-.06)],[(d+u)*.5,($t+So)*.5,(h+p)*.5],.02,lt,"metal")}let s=[-3.28,-1.6,.05,1.7,3.38];for(let d of s){let u=re.clamp(d,-Ao,Ao);for(let[h,p]of[[_o,-To],[qo,To]])o.rod([h,$t,d],[p,So,u],.038,bt,"metal"),o.rod([h+(h<0?.06:-.06),$t-.52,d],[(h+p)*.5,($t+So)*.5,(d+u)*.5],.02,lt,"metal")}let i=($t+So)*.5,r=(qo+To)*.5,l=(Bo-Ao)*.5,c=(It+Ao)*.5;o.rod([-r,i,l],[r,i,l],.024,lo,"paint"),o.rod([-r,i,c],[r,i,c],.024,lo,"paint"),o.rod([-r,i,l],[-r,i,c],.024,lo,"paint"),o.rod([r,i,l],[r,i,c],.024,lo,"paint")}function sn(o,e,t){let n=$t-gt+.12;o.box(e,gt+n*.5,t,.25,n,.25,bt,"metal"),o.box(e,gt+.37,t,.3,.74,.3,Zn,"paint"),o.box(e,.24,t,.33,.05,.33,P0,"paint"),o.box(e,.18,t,.31,.016,.31,lt,"metal"),o.box(e,2.76,t,.29,.07,.29,lt,"metal"),o.box(e,$t+.04,t,.31,.09,.31,lt,"metal")}function ua(o,e,t,n,a){let s=.37-gt,i=(.37+gt)*.5,r=n*.5-.08,l=a*.5-.08;for(let c of[-1,1])for(let d of[-1,1]){let u=e+c*r,h=t+d*l;o.box(u,i,h,.05,s,.05,bt,"metal"),o.box(u,gt+.022,h,.072,.044,.072,ao,"metal")}return o.box(e,.37-.065,t-l,n-.08,.07,.04,bt,"metal"),o.box(e,.37-.065,t+l,n-.08,.07,.04,bt,"metal"),o.box(e-r,.37-.065,t,.04,.07,a-.08,bt,"metal"),o.box(e+r,.37-.065,t,.04,.07,a-.08,bt,"metal"),o.box(e,-.28,t,n-.1,.034,a-.1,lo,"paint"),o.box(e,.37,t,n,.058,a,un,"paint"),o.box(e,.37+.032,t,n+.016,.01,a+.016,"#b29b7c","paint"),.37+.037}function B0(o,e,t,n,a){let s=r0(a),i=["#f3f6f4","#e8efe9","#f6f1e3"];for(let r=0;r<3;r++){let l=(s()-.5)*.16,c=(s()-.5)*.16,d=(s()-.5)*.65,u=t+.002+r*.0022;o.box(e+l,u,n+c,.21,.0018,.28,i[r],"paint",d),r===2&&(o.box(e+l,u+.0014,n+c-.07,.15,.001,.032,"#2d8799","paint",d),o.box(e+l+.02,u+.0014,n+c+.02,.11,.001,.055,"#5c9e78","paint",d))}}function Fs(o,e,t,n,a=.18){o.box(e,t+.004,n,.23,.007,.31,"#7b583b","paint",a),o.box(e,t+.0085,n+.01,.195,.002,.26,"#f4f7f5","paint",a),o.box(e,t+.012,n-.125,.085,.012,.028,lt,"metal",a);let s=e+.28,i=n+.06;o.box(s,t+.005,i,.34,.008,.24,"#1d3842","paint",-.14),o.box(s-.082,t+.01,i,.155,.004,.22,"#f7f4ea","paint",-.14),o.box(s+.082,t+.01,i,.155,.004,.22,"#f2efe4","paint",-.14),o.rod([s+.02,t+.016,i-.08],[s+.14,t+.016,i+.07],.0045,lt,"metal")}function ks(o,e,t,n){o.rod([e,t,n],[e,t+.095,n],.042,"#1c4450","paint",.044,18),o.rod([e,t+.086,n],[e,t+.096,n],.039,"#e8f4f6","paint",.039,18),o.rod([e,t+.082,n],[e,t+.088,n],.036,"#3a2214","paint",.036,16);let a=new ro(.026,.006,6,16,Math.PI);a.rotateZ(-Math.PI*.5),a.translate(e+.042,t+.048,n),o.add(a,"#1c4450","paint")}function Fi(o,e,t,n){o.box(e,t+.008,n,.12,.016,.22,"#d8e3e6","paint"),o.rod([e-.03,t+.016,n-.08],[e-.01,t+.2,n-.08],.009,vo,"metal"),o.rod([e-.03,t+.016,n+.08],[e-.01,t+.2,n+.08],.009,vo,"metal"),o.box(e+.005,t+.195,n,.06,.014,.2,"#295463","paint");for(let a=0;a<4;a++){let s=n-.066+a*.044;o.rod([e+.02,t+.225,s],[e+.045,t+.065,s],.0075,"#eef5f7","paint",.003,10),o.rod([e+.016,t+.245,s],[e+.022,t+.22,s],.01,"#1d7a94","paint",.008,10)}}function V0(o,e,t,n,a,s,i=!1){let r=i?"reagent":"glass";o.rod([e,t,n],[e,t+.12*a,n],.044*a,s,r,.038*a,14),o.rod([e,t+.12*a,n],[e,t+.165*a,n],.038*a,"#c9e4e8","glass",.018*a,14),o.rod([e,t+.165*a,n],[e,t+.195*a,n],.021*a,ao,"metal",.021*a,12),o.rod([e,t+.035*a,n],[e,t+.082*a,n],.043*a,"#e6dfc8","paint",.041*a,14)}function ha(o,e,t,n,a,s){o.rod([e,t,n],[e,t+.075*a,n],.056*a,s,"reagent",.034*a,16),o.rod([e,t+.075*a,n],[e,t+.145*a,n],.034*a,"#d5eef2","glass",.017*a,14),o.rod([e,t+.145*a,n],[e,t+.162*a,n],.02*a,lt,"metal",.02*a,14)}function pa(o,e,t,n,a,s){o.rod([e,t,n],[e,t+.034,n],.095,bt,"metal",.088,20);let i=e+(a-e)*.35,r=n+(s-n)*.35;o.rod([e,t+.03,n],[i,t+.38,r],.015,lt,"metal");let l=e+(a-e)*.85,c=n+(s-n)*.85;o.rod([i,t+.38,r],[l,t+.6,c],.013,lt,"metal"),o.rod([a,t+.47,s],[l,t+.6,c],.118,bt,"metal",.034,20),o.rod([a,t+.462,s],[a,t+.482,s],.102,"#ffcf87","lamp",.096,20)}function ki(o){let e=It-.04,t=2.72,n=t-gt,a=(t+gt)*.5;for(let y of[-1.1,1.1])o.box(y,a,e,.16,n+.06,.22,P0,"paint"),o.box(y,a,e-.1,.09,n,.04,lt,"metal");o.box(0,t+.06,e-.02,2.42,.12,.26,P0,"paint"),o.box(0,2.52,e-.06,1.96,.22,.06,ao,"metal"),o.box(0,2.52,e-.095,1.82,.12,.012,"#67e8f9","reagent");for(let y of[-1,1]){let b=y*.5;o.box(y*.96,(gt+2.34)*.5,e,.075,2.34-gt,.065,bt,"metal"),o.box(y*.042,(gt+2.34)*.5,e,.072,2.34-gt,.065,bt,"metal"),o.box(b,gt+.18,e,.86,.34,.048,lt,"metal"),o.box(b,.52,e,.86,.07,.056,bt,"metal"),o.box(b,2.31,e,.94,.07,.065,bt,"metal"),o.rod([y*.12,.58,e-.055],[y*.84,.58,e-.055],.014,lt,"metal"),o.rod([y*.14,.44,e-.065],[y*.14,.82,e-.065],.015,lt,"metal")}let s=-2.38,i=4.66,r=.34,l=r-gt;o.box(s,gt+l*.5,i,1.84,l,.52,"#1c363e","paint"),o.box(s,r+.024,i,1.9,.048,.56,un,"paint");for(let y of[-.6,0,.6])o.box(s+y,-.06,i-.266,.54,l-.12,.014,"#152b32","paint"),o.box(s+y,.18,i-.28,.18,.014,.018,lt,"metal");let c=r+.048;Fs(o,s-.45,c,i-.04,.12),B0(o,s+.22,c,i-.02,304),V0(o,s+.65,c,i+.04,1.08,"#5eead4",!0),ks(o,s+.46,c,i-.08);let d=[s,1.54,It-.11];o.box(d[0],d[1],d[2]+.018,1.54,.98,.032,lo,"paint"),o.box(d[0],d[1],d[2]+.012,1.58,1.02,.018,lt,"metal"),o.box(-3.76,1.68,It-.12,.78,.065,.04,lo,"paint");for(let y of[-3.94,-3.58])o.rod([y,1.68,It-.14],[y,1.71,It-.2],.012,lt,"metal"),o.rod([y,.68,It-.21],[y,1.64,It-.2],.115,"#eef3f4","paint",.085,12),o.rod([y-.09,.92,It-.21],[y-.07,1.6,It-.2],.038,"#e3ecee","paint"),o.rod([y+.09,.92,It-.21],[y+.07,1.6,It-.2],.038,"#e3ecee","paint"),o.box(y+.045,1.4,It-.3,.048,.034,.008,"#299ab0","paint");let u=2.32,h=4.66;o.box(u,gt+l*.5,h,1.68,l,.5,"#1c363e","paint"),o.box(u,r+.024,h,1.74,.048,.54,un,"paint");for(let y of[-.52,0,.52])o.box(u+y,-.06,h-.256,.48,l-.12,.014,"#152b32","paint"),o.box(u+y,.18,h-.27,.16,.014,.018,lt,"metal");B0(o,u-.36,c,h-.04,719),ha(o,u+.18,c,h+.02,1.06,"#cfed79"),pa(o,u+.62,c,h+.08,u+.24,h-.04);let p=[u,1.56,It-.11];o.box(p[0],p[1],p[2]+.02,1.42,.86,.042,ao,"metal"),o.box(p[0],p[1],p[2]+.012,1.45,.89,.02,bt,"metal");let w=3.66,m=1.44,g=It-.16;o.box(w,m+.28,g+.05,.08,.14,.08,lt,"metal");let f=new ro(.27,.068,14,32);f.translate(w,m,g),o.add(f,"#e05a36","paint");for(let y=0;y<4;y++){let b=new ro(.27,.071,12,8,.24);b.rotateZ(y*(Math.PI*.5)-.12),b.translate(w,m,g),o.add(b,"#f2f5f5","paint")}return{posterFramePos:d,monitorScreenPos:p}}function Di(o){let e=ua(o,-4.35,-.55,.78,2.74),t=-.55-.92;o.box(-4.35+.02,e+.008,t,.46,.016,.5,"#243b40","paint"),o.box(-4.35+.02,e+.018,t-.25,.48,.022,.024,"#b8c2be","metal"),o.box(-4.35+.02,e+.018,t+.25,.48,.022,.024,"#b8c2be","metal");let n=-4.35-.18,a=[[n,e,t-.16],[n,e+.25,t-.16],[n+.06,e+.31,t-.12],[n+.17,e+.31,t-.06],[n+.19,e+.25,t-.04]];for(let h=1;h<a.length;h++)o.rod(a[h-1],a[h],.013,vo,"metal");let s=-4.35+.02,i=-.55-.28;o.box(s,e+.016,i,.18,.032,.22,ao,"metal"),o.rod([s-.05,e+.03,i],[s-.03,e+.23,i],.022,"#2f464d","metal"),o.box(s+.02,e+.11,i,.12,.014,.13,ao,"metal"),o.rod([s+.02,e+.09,i],[s+.02,e+.122,i],.022,"#7bf2ff","reagent"),o.rod([s+.02,e+.155,i],[s+.01,e+.22,i],.028,lt,"metal"),o.rod([s+.01,e+.22,i-.022],[s+.09,e+.3,i-.026],.012,ao,"metal"),o.rod([s+.01,e+.22,i+.022],[s+.09,e+.3,i+.026],.012,ao,"metal"),Fi(o,-4.35-.16,e,-.55+.04),ks(o,-4.35+.18,e,-.55-.02),B0(o,-4.35+.14,e,-.55+.62,108);let r=-4.35+.06,l=-.55+.28;o.box(r-.04,e+.01,l,.14,.018,.18,vo,"metal"),o.rod([r-.04,e+.018,l],[r+.01,e+.12,l],.012,vo,"metal");let c=new nt(.016,.17,.25);c.rotateZ(.48),c.translate(r+.02,e+.12,l),o.add(c,ao,"metal"),ha(o,-4.35-.08,e,-.55+.78,1.05,"#4de6d2"),V0(o,-4.35-.18,e,-.55+.56,1,"#3ca39c",!0),V0(o,-4.35-.18,e,-.55-.54,1.06,"#8c5835",!1);let d=-.55+1.02;o.box(-4.35+.04,e+.016,d,.14,.028,.34,lo,"paint"),o.box(-4.35+.04,e+.095,d,.12,.014,.33,lo,"paint");for(let h of[-.14,.14])o.box(-4.35+.04,e+.056,d+h,.11,.08,.018,lt,"metal");let u=["#5ce1e6","#cfed79","#f6c453","#67e8f9","#8fd694"];for(let h=0;h<5;h++){let p=d-.1+h*.05;o.rod([-4.35+.04,e+.028,p],[-4.35+.04,e+.145,p],.013,u[h],"reagent")}for(let h of[-.75,0,.72])o.box(-4.35+.02,-.21,-.55+h,.44,.11,.38,"#586b68","paint"),o.box(-4.35+.245,-.2,-.55+h,.01,.03,.12,lt,"metal");pa(o,-4.35-.2,e,-.55+1.18,-4.35+.08,-.55+.8)}function _i(o){for(let[e,t]of[[1.45,-3.47],[-3.48,-.43],[3.39,1.11]]){o.rod([e,-.047,t],[e,.023,t],.179,"#33565d","paint",.173,32),o.rod([e,-.029,t],[e,-.021,t],.18,"#c99d62","metal",.18,32),o.rod([e,-.089,t],[e,-.047,t],.08,ao,"metal",.14,20),o.rod([e,-.408,t],[e,-.05,t],.027,vo,"metal",.027,16),o.rod([e,-.435,t],[e,-.234,t],.04,bt,"metal",.04,16);let n=new ro(.168,.009,8,40);n.rotateX(Math.PI/2),n.translate(e,-.29,t),o.add(n,vo,"metal");for(let a=0;a<5;a++){let s=a*Math.PI*.4,i=Math.sin(s),r=Math.cos(s),l=e+i*.245,c=t+r*.245;o.rod([e,-.29,t],[e+i*.168,-.29,t+r*.168],.006,vo,"metal"),o.rod([e,-.407,t],[l,-.452,c],.021,bt,"metal",.016,8),o.rod([l,-.472,c],[l,-.45,c],.01,vo,"metal"),o.rod([l-.02*i,-.49,c-.02*r],[l+.02*i,-.49,c+.02*r],.03,ao,"paint")}}}function Ii(o){let e=ua(o,1.68,-4.32,2.38,.74);o.box(1.68-.76,e+.045,-4.32+.04,.34,.09,.26,"#253b42","metal"),o.box(1.68-.76,e+.055,-4.32+.173,.22,.048,.008,"#67e8f9","reagent"),Fs(o,1.68-.26,e,-4.32+.06,-.08),B0(o,1.68+.64,e,-4.32+.05,512),ha(o,1.68+.22,e,-4.32+.08,1.12,"#5eead4"),V0(o,1.68+.42,e,-4.32-.06,1.12,"#f6c453",!0);for(let t=0;t<3;t++){let n=.9999999999999999+t*.46;o.rod([n,-.26,-4.32],[n,.06,-4.32],.15,"#5d736f","paint",.145,18),o.rod([n,.06,-4.32],[n,.088,-4.32],.156,ao,"metal",.156,18)}pa(o,1.68+.94,e,-4.32-.16,1.68+.5,-4.32+.06)}function Ni(o){let e=ua(o,4.35,-.95,.74,2.15);N0(o,4.35-.02,e,-.95-.62,.52,811),N0(o,4.35+.04,e,-.95+.08,.46,927),B0(o,4.35-.04,e,-.95+.48,901),V0(o,4.35-.12,e,-.95+.78,1.05,"#67e8f9",!0),o.rod([4.35+.12,e,-.95+.72],[4.35+.12,e+.14,-.95+.72],.046,lt,"metal",.032,16);for(let t=0;t<4;t++){let n=-1.6+t*.42;vn(o,4.35,-.26,n,.1,.16)}}function Li(o){o.box(-3.02,gt+.035,-4.28,2.28,.07,.92,"#596362","paint");for(let i=0;i<2;i++){let r=-3.62+i*.8,l=-4.28;o.rod([r,gt+.07,l],[r,-.32,l],.24,ao,"metal",.24,24),o.rod([r,-.32,l],[r,.48,l],.27,"#4b6f75","paint",.27,28),o.rod([r,.48,l],[r,.64,l],.27,"#3e5f65","paint",.13,28),o.rod([r,.64,l],[r,.7,l],.14,bt,"metal",.14,20);for(let c of[-.18,.3])o.rod([r,c,l],[r,c+.028,l],.279,vo,"metal",.279,28);o.rod([r+.12,-.2,l+.26],[r+.12,.34,l+.26],.015,"#bce8ee","reagent"),o.rod([r,.7,l],[r,.88,l],.034,lt,"metal"),o.rod([r,.88,l],[r,.88,-4.64],.034,lt,"metal")}for(let i of[-3.62,-2.82]){for(let l=0;l<18;l++){let c=-.17+l*.028;o.box(i+.15,c,-4.014,l%4===0?.054:.028,.005,.006,"#e3f0d9")}for(let l=0;l<10;l++){let c=l*Math.PI*.2,d=Math.cos(c)*.119,u=Math.sin(c)*.119;o.rod([i+d,.696,-4.28+u],[i+d,.72,-4.28+u],.012,vo,"metal",.012,6)}o.rod([i,.77,-4.29],[i,.77,-4.13],.018,vo,"metal");let r=new ro(.083,.009,7,24);r.translate(i,.77,-4.13),o.add(r,"#bc532d","paint");for(let l=0;l<4;l++){let c=l*Math.PI/2;o.rod([i,.77,-4.13],[i+.08*Math.cos(c),.77+.08*Math.sin(c),-4.13],.006,lt,"metal")}}let e=-2.14,t=-4.24;o.rod([e,gt+.07,t],[e,-.3,t],.175,ao,"metal",.175,24),o.rod([e,.56,t],[e,.64,t],.178,bt,"metal",.15,24),o.rod([e,.64,t],[e,.88,t],.03,lt,"metal"),o.rod([e,.88,t],[e,.88,-4.64],.03,lt,"metal"),o.rod([-3.7,.16,-3.9],[-2.56,.16,-3.9],.068,vo,"metal",.068,20),o.rod([-3.34,.16,-3.895],[-2.92,.16,-3.895],.071,"#67e8f9","reagent",.071,20),o.rod([-3.65,.88,-4.64],[-1.75,.88,-4.64],.034,lt,"metal"),o.rod([-1.75,.88,-4.64],[-1.75,gt+.06,-4.64],.034,lt,"metal");for(let i=0;i<2;i++){let r=-4.46+i*.32,l=-4.46;o.rod([r,gt,l],[r,.56,l],.112,"#28464e","metal",.112,20),o.rod([r,.56,l],[r,.74,l],.112,"#5da899","paint",.038,20),o.rod([r,.74,l],[r,.84,l],.026,lt,"metal",.022,12);for(let c of[-.045,.045]){let d=new Le(.042,.042,.022,16);d.rotateX(Math.PI*.5),d.translate(r+c,.86,l+.055),o.add(d,lt,"metal");let u=new Le(.033,.033,.006,16);u.rotateX(Math.PI*.5),u.translate(r+c,.86,l+.067),o.add(u,"#eef5f2","paint");let h=r+c;for(let p=0;p<11;p++){let w=-.65+p*.45,m=Math.cos(w),g=Math.sin(w);o.rod([h+.023*m,.86+.023*g,l+.071],[h+.03*m,.86+.03*g,l+.071],.0013,ao,"paint",.0013,5)}o.rod([h,.86,l+.072],[h+c*.3,.875,l+.072],.002,"#cc4422","paint")}}o.box(-4.3,.3,-4.46,.7,.032,.28,bt,"metal");let n=_o+.16,a=-.02,s=-2.65;o.box(n-.04,a+.06,s,.08,.24,.18,lt,"metal");for(let i=0;i<6;i++){let r=new ro(.22-i%2*.012,.018,8,28);r.rotateY(Math.PI*.5),r.translate(n+.03+i*.026,a-.04,s),o.add(r,"#24474d","paint")}return o.rod([n+.16,a-.12,s+.21],[n+.19,a-.3,s+.26],.016,lt,"metal",.009,12),{bubbleColX:e,bubbleColZ:t}}function vn(o,e,t,n,a,s){let i=t+s;return o.rod([e,t,n],[e,i,n],a*.74,"#966b4d","paint",a,22),o.rod([e,i-.048,n],[e,i+.012,n],a*1.05,"#ad8463","paint",a*1.05,22),o.rod([e,t+s*.62,n],[e,t+s*.68,n],a*.93,lt,"metal",a*.95,22),o.rod([e,i+.006,n],[e,i+.014,n],a*.94,"#3b362a","paint",a*.94,20),i+.01}function O0(o,e,t,n,a,s,i,r,l,c,d,u=8){let h=[],p=[],w=[],m=[],g=new N(r);for(let y=0;y<=u;y++){let b=y/u,M=Math.max(4e-4,Math.pow(Math.sin(b*Math.PI),.82)*i),S=e[0]+Math.cos(t)*n*b,P=e[2]+Math.sin(t)*n*b,T=e[1]+a*b-s*b*b,A=l+c*(b*b);for(let k of[-1,0,1]){h.push(S-Math.sin(t)*M*k,T+M*(k===0?.32:-.14),P+Math.cos(t)*M*k);let E=(k===0?1.32:k===1?.88:.66)*(.72+.3*b);p.push(g.r*E,g.g*E,g.b*E),w.push(A,d)}if(y>0)for(let k=0;k<2;k++){let E=(y-1)*3+k;m.push(E,E+1,E+3,E+1,E+4,E+3)}}let f=new jo;f.setAttribute("position",new jt(h,3)),f.setAttribute("color",new jt(p,3)),f.setAttribute("aSway",new jt(w,2)),f.setIndex(m),f.computeVertexNormals(),o.add(f,r,"foliage")}function Nn(o,e,t,n,a){let s=r0(a),i=vn(o,e,gt,t,n*.25,n*.44);for(let r=0;r<16;r++){let l=s()*Math.PI*2,c=n*(.08+.24*s()),d=e+Math.cos(l)*c,u=t+Math.sin(l)*c,h=i+n*(.68+.78*s()),p=s()*Math.PI*2,w=.022+.016*s();o.foliageStem([e+(d-e)*.24,i,t+(u-t)*.24],[d,h,u],n*.0085,n*.0045,"#5f8052",w,p,5);for(let m=0;m<14;m++){let g=m*2.39996+l;O0(o,[d,h,u],g,n*(.09+.16*s()),n*(.14+.14*s()),n*(.2+.12*s()),n*.009,s()>.42?"#7f9658":"#5b7d49",w,.012,p)}}}function ws(o,e,t,n,a){let s=r0(a),i=vn(o,e,gt,t,n*.28,n*.48);for(let r=0;r<3;r++){let l=r/3*Math.PI*2+.4,c=n*(.08+.09*r),d=e+Math.cos(l)*c,u=t+Math.sin(l)*c,h=i+n*(.76+r*.22),p=s()*Math.PI*2,w=.014+r*.005;o.foliageStem([e+Math.cos(l)*.04,i,t+Math.sin(l)*.04],[d,h,u],n*.028,n*.018,"#756147",w,p,8);for(let m=0;m<9;m++){let g=m/9*Math.PI*2+r*.7+s()*.25,f=n*(.48+.26*s()),y=n*(.34+.22*s()),b=n*(.38+.2*s()),M=["#649852","#82a453","#4a7a46"][m%3];O0(o,[d,h,u],g,f,y,b,n*.012,"#91a851",w,.026,p,16);for(let S=3;S<16;S++){let P=S/16,T=[d+Math.cos(g)*f*P,h+P*(y-b*P),u+Math.sin(g)*f*P],A=n*(.034+.158*Math.pow(Math.sin(Math.PI*P),.68))*(1.17-.38*P);for(let k of[-1,1])O0(o,T,g+k*(1.26-.8*P),A,(.34-P*.32)*A,A*(.59+.16*Math.sin(S)),n*(.016-.007*P),M,w+.026*P*P,.011,p,4)}}}}function N0(o,e,t,n,a,s){let i=r0(s),r=vn(o,e,t,n,a*.25,a*.38),l=["#738b56","#5e8058","#466c54","#82985e"];for(let c=0;c<18;c++){let d=c*2.39996,u=i()*Math.PI*2;O0(o,[e,r,n],d,a*(.24+.42*i()),a*(.58+.48*i()),a*(.26+.68*i()),a*(.048+.04*i()),l[c%l.length],.002,.022,u)}}function zi(o,e){let t=_o+.06,n=3.3,a=1.65,s=.32;o.box(t-.03,n,a,.06,.72,.72,bt,"metal");let i=new Le(s,s,.05,36,1,!0);i.rotateZ(Math.PI*.5),i.translate(t+.01,n,a),o.add(i,ao,"metal");for(let c of[.12,.21,.3]){let d=new ro(c,.006,6,32);d.rotateY(Math.PI*.5),d.translate(t+.055,n,a),o.add(d,vo,"metal")}let r=new U0;for(let c=0;c<6;c++){let d=new An;d.moveTo(.015,.03),d.quadraticCurveTo(.14,.09,.12,.25),d.quadraticCurveTo(.05,.295,-.075,.26),d.quadraticCurveTo(.008,.13,-.02,.03);let u=new Ia(d,5);u.rotateZ(c*Math.PI/3),u.rotateY(Math.PI*.5),r.add(u,"#7e918b","metal")}r.rod([-.01,0,0],[.03,0,0],.055,lt,"metal",.05,16);let l=r.mesh(e);return l.position.set(t+.025,n,a),l}function Ri(o,e){let t=new Bt,n=new Le(.165,.165,.86,24,1,!0),a=new Te({color:"#9ee8f5",transparent:!0,opacity:.28,roughness:.12,metalness:.1,depthWrite:!1,side:Zt}),s=new F(n,a);s.position.set(o,.13,e),s.layers.set(Fe),t.add(s);let i=48,r=new Vt(.011,8,6),l=new Wo({color:"#cffafe",transparent:!0,opacity:.78,depthWrite:!1}),c=new io(r,l,i);c.layers.set(Fe),t.add(c);let d=r0(4421),u=Array.from({length:i},()=>({r:.02+d()*.115,ang:d()*Math.PI*2,speed:.36+d()*.34,offset:d(),scale:.65+d()*.85})),h=new mo;return{group:t,update(p){for(let w=0;w<i;w++){let m=u[w],g=(m.offset+p*m.speed)%1,f=-.26+g*.78,y=m.ang+p*1.4+g*3;h.position.set(o+Math.cos(y)*m.r,f,e+Math.sin(y)*m.r),h.scale.setScalar(m.scale*(1-g*.25)),h.updateMatrix(),c.setMatrixAt(w,h.matrix)}c.instanceMatrix.needsUpdate=!0},dispose(){n.dispose(),a.dispose(),r.dispose(),l.dispose()}}}function Ui(){let o=new Bt,e=new Float32Array([-.048,.002,0,0,.008,-.024,.056,.004,0,-.048,.002,0,.056,.004,0,0,.006,.024]),t=new jo;t.setAttribute("position",new Dt(e,3)),t.computeVertexNormals();let n=new Te({roughness:.74,metalness:.02,side:Zt}),a=240,s=new io(t,n,a);s.receiveShadow=!0,s.layers.set(Fe),o.add(s);let i=r0(8803),r=[[-1.32,-4.25],[-4.32,-3.05],[-4.32,1.55],[-4.42,4.42],[3.52,-4.18],[4.32,-2.62],[4.32,1.15],[4.42,4.42]],l=["#c95b2b","#d9822b","#e0a938","#9e3f22","#b86b35","#c49a45"],c=["#6d8450","#878b56","#7a6f48","#5d7548"],d=[];for(let g=0;g<a;g++){let f=0,y=0,b=gt+.004+g%5*7e-4;if(g<24)g<14?(f=-4.5+i()*9,y=Bo+.06+(i()-.5)*.08):(f=_o+.06+(i()-.5)*.08,y=-4.2+i()*8.2),b=.245+g%3*.001;else if(g<120){let M=r[g%r.length],S=i()*Math.PI*2,P=.34+i()*1.35;f=re.clamp(M[0]+Math.cos(S)*P,_o+.18,qo-.18),y=re.clamp(M[1]+Math.sin(S)*P,Bo+.18,It-.18)}else for(let M=0;M<12&&(f=-4.65+i()*9.3,y=-4.55+i()*9.1,!(Math.abs(f)>2.08||Math.abs(y)>1.28));M++);d.push({x:f,y:b,z:y,yaw:i()*Math.PI*2,tiltX:(i()-.5)*.16,tiltZ:(i()-.5)*.16,scale:.72+i()*.85,yearRound:g>=24&&g<54,autumnColor:new N(l[g%l.length]),greenColor:new N(c[g%c.length])})}let u=42,h=new io(t,n,u);h.layers.set(Fe),o.add(h);let p=Array.from({length:u},(g,f)=>({inside:!1,angle:i()*Math.PI*2,radius:5.75+i()*3.15,speed:.14+i()*.16,yOffset:i(),phase:i()*Math.PI*2,scale:.85+i()*.65,color:new N(l[f%l.length])})),w=new mo,m=g=>{let f=g==="autumn";for(let y=0;y<a;y++){let b=d[y],M=f||b.yearRound;w.position.set(b.x,b.y,b.z),w.rotation.set(b.tiltX,b.yaw,b.tiltZ),w.scale.setScalar(M?b.scale*(f?1.15:.82):0),w.updateMatrix(),s.setMatrixAt(y,w.matrix),s.setColorAt(y,f?b.autumnColor:b.greenColor)}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0);for(let y=0;y<u;y++)h.setColorAt(y,p[y].color);h.instanceColor&&(h.instanceColor.needsUpdate=!0)};return m("summer"),{group:o,setSeason:m,update(g,f){let y=f==="autumn";for(let b=0;b<u;b++){let M=p[b];if(!(y||!M.inside&&f==="spring"&&b%3===0)){w.scale.setScalar(0),w.updateMatrix(),h.setMatrixAt(b,w.matrix);continue}let S=1-(M.yOffset+g*M.speed*.45)%1,P=gt+.15+S*3.85,T=M.angle+g*(M.inside?.12:.22),A=Math.sin(g*2.6+M.phase)*.32;w.position.set(Math.cos(T)*M.radius+A*.4,P,Math.sin(T)*M.radius),w.rotation.set(g*1.9+M.phase,T+A,Math.cos(g*2.3+M.phase)*.8),w.scale.setScalar(M.scale),w.updateMatrix(),h.setMatrixAt(b,w.matrix)}h.instanceMatrix.needsUpdate=!0},dispose(){t.dispose(),n.dispose()}}}function Bi(){let o=new Bt,e=[],t=new Le(.0025,.003,.16,6);t.translate(0,-.08,0),e.push(t.toNonIndexed()),t.dispose();for(let m=0;m<5;m++){let g=m/5*Math.PI*2,f=new Vt(.018,8,6);f.scale(1.35,.22,.72),f.translate(.019,.002,0),f.rotateY(g),e.push(f.toNonIndexed()),f.dispose()}let n=new Vt(.009,8,6);n.scale(1,.45,1),n.translate(0,.004,0),e.push(n.toNonIndexed()),n.dispose();let a=Uo(e,!1);e.forEach(m=>m.dispose());let s=new Te({roughness:.52,metalness:.02}),i=[[-4.48,-.08,4.52,.09],[4.42,.08,4.42,.11],[4.32,.02,1.15,.1],[4.33,.69,-1.57,.065],[4.39,.66,-.87,.058]],r=6,l=i.length*r,c=new io(a,s,l);c.layers.set(Fe),o.add(c);let d=r0(1955),u=["#f47296","#fbbf24","#fb7185","#fef08a","#e879f9"],h=[];for(let m=0;m<i.length;m++){let[g,f,y,b]=i[m];for(let M=0;M<r;M++){let S=M/r*Math.PI*2+d()*.45,P=b*(.25+.75*d());h.push({pos:new C(g+Math.cos(S)*P,f+d()*.055,y+Math.sin(S)*P),rotY:d()*Math.PI*2,tilt:(d()-.5)*.22,scale:.82+d()*.36,col:new N(u[(m+M)%u.length])})}}let p=new mo,w=m=>{let g=m==="spring"?1:m==="summer"?.42:0;for(let f=0;f<l;f++){let y=h[f];p.position.copy(y.pos),p.rotation.set(y.tilt,y.rotY,y.tilt*.6),p.scale.setScalar(y.scale*g),p.updateMatrix(),c.setMatrixAt(f,p.matrix),c.setColorAt(f,y.col)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)};return w("summer"),{group:o,setSeason:w,dispose(){a.dispose(),s.dispose()}}}function Vi(o){let e=new Bt,t=new U0,n=(d,u,h)=>{let p=d/12-1,w=.167*Math.pow(Math.max(0,1-p*p),.68);return[p*(.672+u*.017),-.084+.06*u+.102*p**4,h*w*(.26+.185*u)]};for(let d of[-1,1]){for(let u=0;u<4;u++){let h=new _t(1,1,24,1);for(let p=0;p<=24;p++){for(let w=0;w<2;w++){let m=u+(d>0?1-w:w);h.attributes.position.setXYZ(p+25*w,...n(p,m,d))}p===24||u<2||t.rod(n(p,u+1,d),n(p+1,u+1,d),.008,u===3?"#c8894a":"#f4d999","paint",.008,6)}h.computeVertexNormals(),t.add(h,["#542e1a","#954e2b","#1a5969","#1d7b84"][u],"paint")}t.rod([-.66,.209,d*.05],[.06,1.18,0],.0035,"#c9ad79","paint"),t.rod([.06,1.18,0],[.66,.209,d*.05],.0035,"#c9ad79","paint");for(let u of[-.33,.33]){let h=new ro(.036,.011,7,16);h.translate(u,.11,d*.147),t.add(h,"#243036","paint")}}for(let d=4;d<=20;d+=4)t.box(n(d,4,1)[0],.135,0,.1,.022,n(d,4,1)[2]*2,"#b27847","paint");t.rod([-.63,.2,0],[-.83,-.027,0],.014,"#704528","paint",.024,8),t.rod([.38,.17,.02],[.64,.21,0],.005,"#c9ad79","paint"),t.rod([.12,.08,0],[.06,1.18,0],.018,"#6a4b33","paint",.012,8),t.rod([-.58,.36,.02],[.52,1.62,-.02],.014,"#7a583d","paint",.009,8),t.rod([-.52,.14,0],[-.52,.2,0],.028,"#ffcf87","lamp",.024,10),e.add(t.mesh(o));let a=new _t(1,1,32,36),s=a.getAttribute("position"),i=a.getAttribute("uv");for(let d=0;d<s.count;d++){let u=i.getX(d),h=i.getY(d),p=u*(1-h);s.setXYZ(d,-.55+1.05*h+.93*p,.37+1.23*h-p*.2,.02-.04*h+.25*Math.sin(Math.PI*u)*(1-h))}a.computeVertexNormals();let r=[];for(let d=0;d<s.count;d++){let u=i.getY(d),h=i.getX(d),p=h<.032||h>.968||u<.028,w=Math.abs(u*6-Math.round(u*6))<.01,m=p?.58:w?.86:1;r.push(m,m*(p?.61:1),m*(p?.36:1))}a.setAttribute("color",new jt(r,3));let l=new Te({color:"#f4ede0",emissive:"#ffcd83",vertexColors:!0,roughness:.82,metalness:0,side:Zt}),c=new F(a,l);return c.layers.set(Fe),e.userData.sail=c,e.add(c),e.userData.sailMat=l,e.userData.sailGeo=a,e}function Oi(){let o=new Bt,e=new _t(1,1,16,5);for(let h=0;h<e.attributes.position.count;h++){let p=e.attributes.uv.getX(h),w=e.attributes.uv.getY(h),m=.116*(1-.85*p**3);e.attributes.position.setXYZ(h,.304*p,.045*Math.sin(p*3.9)+.012*Math.sin(w*Math.PI),.044+.041*Math.sin(p*3.65)-.036*p*p-w*m)}e.computeVertexNormals();let t=[e];for(let h=0;h<11;h++){let p=h/10,w=new Vt(1,8,5);w.scale(.017,.003,.049+p*.022),w.rotateY(-.25-1.1*p*p),w.translate(.06+.217*p,.045*Math.sin((.06+.217*p)*12.8),-.043+.019*Math.sin(p*5)),t.push(w)}let n=Uo(t);t.forEach(h=>h.dispose());let a=new Vt(1,14,9);a.scale(.036,.034,.117);let s=new Jt(new Xt([new C(0,.006,.056),new C(0,-.002,.106),new C(0,.029,.084),new C(0,.043,.129)]),12,.014,8),i=new Vt(.022,12,8);i.translate(0,.043,.13);let r=new Z0(.009,.081,8);r.rotateX(Math.PI/2),r.translate(0,.042,.184);let l=[a,s,i,r];for(let h of[-1,1]){let p=new Le(.002,.004,.153,6);p.rotateX(-Math.PI/2),p.translate(h*.009,-.012,-.135);let w=new Vt(.004,7,5);w.translate(h*.021,.048,.134),l.push(p,w)}for(let h of[...l,n]){let p=h===r?[1,.47,.03]:l.indexOf(h)>=4?[.025,.032,.04]:[1,1,1],w=new Float32Array(h.attributes.position.count*3);for(let m=0;m<w.length;m+=3)w.set(p,m);h.setAttribute("color",new Dt(w,3))}let c=Uo(l);l.forEach(h=>h.dispose());let d=new Te({color:"#eef4f5",vertexColors:!0,roughness:.7,side:Zt}),u=[];for(let h=0;h<6;h++){let p=new Bt,w=new F(n,d),m=new F(n,d);m.scale.x=-1,w.layers.set(Fe),m.layers.set(Fe),p.add(w,m,new F(c,d)),p.scale.setScalar(.72+h%3*.16),o.add(p),u.push({root:p,leftWing:w,rightWing:m,phase:h*1.35,orbitOffset:Math.floor(h/3)*.48+h%3*.015,heightOffset:h%3*.26,radius:16.8+h%3*.74})}return{group:o,birds:u,dispose(){n.dispose(),c.dispose(),d.dispose()}}}function $i(){let o=new Bt;o.name="NileAquacultureConservatory360";let e={value:0},t=(R,pe,oe=.48)=>new Te({vertexColors:!0,metalness:R,roughness:pe,envMapIntensity:oe}),n=t(.02,.72,.38);n.side=Zt,n.onBeforeCompile=R=>{R.uniforms.uFoliageTime=e,R.vertexShader=R.vertexShader.replace("#include <common>",`
        #include <common>
        attribute vec2 aSway;
        uniform float uFoliageTime;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float swayWave1 = sin(uFoliageTime * 1.32 + aSway.y);
        float swayWave2 = sin(uFoliageTime * 2.55 + aSway.y * 1.73) * 0.28;
        float swayDisp = (swayWave1 + swayWave2) * aSway.x;
        transformed.x += swayDisp;
        transformed.z += cos(uFoliageTime * 1.12 + aSway.y * 1.31) * (aSway.x * 0.74);
        transformed.y -= abs(swayWave1) * (aSway.x * 0.15);
        `)};let a={paint:t(.05,.78,.42),metal:t(.58,.36,.68),foliage:n,glass:t(.15,.16,.85),lamp:new Te({vertexColors:!0,color:"#ffd99e",emissive:new N("#f5b156"),emissiveIntensity:1.55,roughness:.32,toneMapped:!1}),reagent:new Te({vertexColors:!0,color:"#ffffff",emissive:new N("#4cd7e8"),emissiveIntensity:.95,roughness:.22,metalness:.08,toneMapped:!1})},s=new U0;an(s,[_o,Bo],[qo,Bo],6,!1),an(s,[qo,It],[_o,It],6,!0),an(s,[_o,It],[_o,Bo],6,!1),an(s,[qo,Bo],[qo,It],6,!1),sn(s,_o,Bo),sn(s,qo,Bo),sn(s,_o,It),sn(s,qo,It),Ti(s);let{bubbleColX:i,bubbleColZ:r}=Li(s);Di(s),Ii(s),Ni(s);let{posterFramePos:l,monitorScreenPos:c}=ki(s);Nn(s,-1.32,-4.25,1.34,418),ws(s,-4.32,-3.05,1.38,1207),Nn(s,-4.38,1.12,1.14,4707),N0(s,-4.48,gt,4.52,.72,3319),ws(s,3.52,-4.18,1.44,2911),Nn(s,4.32,-2.62,1.26,944),N0(s,4.32,gt,1.15,.92,512),N0(s,4.42,gt,4.42,1.04,643),s.box(0,gt-.16,.05,10.35,.29,10.25,ao,"paint");for(let R=0;R<32;R++){let pe=5.27+R*.155;if(s.box(0,gt-.04,pe,2.55,.075,.15,R%3?lo:un,"paint"),R%10===0){for(let oe of[-1.19,1.19])if(s.rod([oe,v0-.1,pe],[oe,.11,pe],.071,lo,"paint",.064),s.rod([oe,.09,pe],[oe,.12,pe],.071,lt),s.rod([oe,.12,pe],[oe,.176,pe],.051,"#ffc680","lamp"),R!==0)for(let we=0;we<6;we++){let Z=.03-.15*Math.sin(we*Math.PI/6),U=.03-.15*Math.sin((we+1)*Math.PI/6);s.rod([oe,Z,pe-we*1.55/6],[oe,U,pe-(we+1)*1.55/6],.012,"#b5996d","paint",.012,5)}}}let d=r0(3123);for(let[R,pe]of[[-4.1,-8.25],[-5.45,-8.36],[.25,-8.47],[5.9,-7.5],[-7.2,-2.34],[-8.2,3.6],[6.44,4.3],[1.2,7.8],[-4.5,7.1]])for(let oe=0;oe<36;oe++){let we=[R+d()*1.1-.55,v0-.065,pe+d()*.62-.31],Z=.55+d()*1.02;if(O0(s,we,oe*2.4,.16+d()*.31,Z,.2+d()*.31,.013+d()*.012,["#919349","#828b47","#557640","#d6a958"][oe%4],0,.081,R+oe*.07),oe%6===0){let U=[we[0]+.13,v0+Z*.8,we[2]];s.foliageStem(we,U,.009,.006,"#a08c46",.064,oe),s.foliageStem(U,[U[0]+.018,U[1]+.144,U[2]],.019,.013,"#ac6634",.073,oe,7,.064)}}_i(s);let u=zi(s,a),h=s.mesh(a);h.add(u),o.add(h);let p=Ci(),w=new _t(1.46,.9),m=new Te({map:p,roughness:.55,metalness:.04}),g=new F(w,m);g.position.set(l[0],l[1],l[2]-.002),g.rotation.y=Math.PI,g.layers.set(Fe),o.add(g);let f=Pi(),y=new _t(1.34,.78),b=new Te({map:f,emissiveMap:f,emissive:new N("#ffffff"),emissiveIntensity:.85,roughness:.22,toneMapped:!1}),M=new F(y,b);M.position.set(c[0],c[1],c[2]-.004),M.rotation.y=Math.PI,M.layers.set(Fe),o.add(M);let S=Ri(i,r);o.add(S.group);let P=Ui();o.add(P.group);let T=Bi();o.add(T.group);let A=Ai();o.add(A.group);let k=Ts.load(Mi);k.colorSpace=po,k.wrapS=u0,k.wrapT=Jo,k.minFilter=y0,k.magFilter=Ro;let E=new Vt(38,64,40),L=new to({side:X0,depthWrite:!1,uniforms:{uClouds:{value:k},uTime:{value:0},uSunDir:{value:new C(.45,.65,-.55).normalize()},uDayFactor:{value:0},uTwilightFactor:{value:0},uCloudBoost:{value:1},uMistFactor:{value:0}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = position - cameraPosition;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uClouds;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform float uDayFactor;
      uniform float uTwilightFactor;
      uniform float uCloudBoost;
      uniform float uMistFactor;
      varying vec3 vWorldDir;

      float starHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.15, 1.0);
        float elev = clamp(dir.y, 0.0, 1.0);

        // Azimuthal UV around full 360\xB0 horizon (100% seamless via clouds-panorama.jpg)
        float az = atan(dir.x, -dir.z) / 6.2831853 + 0.5;

        // Layer 1: Primary Cumulus & Wispy Cirrus Deck
        float v1 = clamp(1.0 - pow(elev, 0.68) * 1.06, 0.02, 0.98);
        vec3 cTex1 = texture2D(uClouds, vec2(az * 2.0 + uTime * 0.0028, v1)).rgb;

        // Layer 2: High-altitude overhead Cirrus & Altocumulus visible straight through Skylight!
        float v2 = clamp(0.82 - elev * 0.68, 0.04, 0.96);
        vec3 cTex2 = texture2D(uClouds, vec2(az * 3.0 - uTime * 0.0013 + 0.37, v2)).rgb;

        // Extract cloud density (whiteness vs blue sky) & photographic self-shadow relief
        float blueExcess1 = (cTex1.b - cTex1.r) / max(cTex1.b, 0.06);
        float mask1 = (1.0 - smoothstep(0.06, 0.42, blueExcess1)) * smoothstep(-0.02, 0.08, dir.y);
        float luma1 = dot(cTex1, vec3(0.299, 0.587, 0.114));

        float blueExcess2 = (cTex2.b - cTex2.r) / max(cTex2.b, 0.06);
        float mask2 = (1.0 - smoothstep(0.08, 0.44, blueExcess2)) * smoothstep(0.18, 0.62, elev) * 0.62;
        float luma2 = dot(cTex2, vec3(0.299, 0.587, 0.114));

        float cloudDensity = clamp((mask1 * 0.88 + mask2 * 0.55) * uCloudBoost, 0.0, 1.0);
        float cloudRelief = clamp(mix(luma1, luma2, 0.35) * 1.18, 0.25, 1.05);

        // Clear-sky Rayleigh + Mie gradient across Day, Sunset/Dawn & Starry Night
        vec3 dayZenith = vec3(0.11, 0.36, 0.68);
        vec3 dayHorizon = vec3(0.50, 0.73, 0.90);
        vec3 duskZenith = vec3(0.12, 0.22, 0.38);
        vec3 duskHorizon = vec3(1.18, 0.47, 0.20);
        vec3 nightZenith = vec3(0.003, 0.012, 0.044);
        vec3 nightHorizon = vec3(0.018, 0.062, 0.12);

        vec3 skyZen = mix(nightZenith, dayZenith, uDayFactor);
        skyZen = mix(skyZen, duskZenith, uTwilightFactor * 0.78);

        vec3 skyHor = mix(nightHorizon, dayHorizon, uDayFactor);
        skyHor = mix(skyHor, duskHorizon, uTwilightFactor * 0.92);

        vec3 skyCol = mix(skyHor, skyZen, pow(elev, 0.62));

        // Solar / Lunar forward-scatter glow
        float sunCos = max(0.0, dot(dir, normalize(uSunDir)));
        vec3 sunTint = mix(vec3(0.35, 0.68, 0.82), vec3(1.0, 0.90, 0.72), uDayFactor);
        sunTint = mix(sunTint, vec3(1.0, 0.52, 0.24), uTwilightFactor);
        skyCol += sunTint * (pow(sunCos, 12.0) * 0.28 + pow(sunCos, 96.0) * 0.55);

        // Pinpoint twinkling stars at night in clear sky gaps between clouds!
        float nightVis = (1.0 - uDayFactor) * (1.0 - uTwilightFactor * 0.7) * smoothstep(0.08, 0.45, elev);
        if (nightVis > 0.01) {
          vec2 starGrid = floor(vec2(az * 340.0, elev * 160.0));
          float sr = starHash(starGrid);
          if (sr > 0.986) {
            float twinkle = (0.72 + 0.28 * sin(uTime * 1.5 + sr * 90.0)) * exp(-68. * pow(length(fract(vec2(az*340.,elev*160.))-.5),2.));
            skyCol += vec3(0.75, 0.92, 1.0) * twinkle * nightVis * (1.0 - cloudDensity);
          }
        }

        // Dynamically relit Cumulus & Cirrus Clouds (Snowy white by day, fiery coral-gold at sunset, silver-indigo at night)
        vec3 dayCloudBright = vec3(0.98, 0.99, 1.00);
        vec3 dayCloudShadow = vec3(0.46, 0.56, 0.68);
        vec3 duskCloudBright = vec3(1.00, 0.66, 0.40);
        vec3 duskCloudShadow = vec3(0.28, 0.24, 0.36);
        vec3 nightCloudBright = vec3(0.085, 0.18, 0.30);
        vec3 nightCloudShadow = vec3(0.045, 0.105, 0.145);

        vec3 cBright = mix(nightCloudBright, dayCloudBright, uDayFactor);
        cBright = mix(cBright, duskCloudBright, uTwilightFactor);
        vec3 cShadow = mix(nightCloudShadow, dayCloudShadow, uDayFactor);
        cShadow = mix(cShadow, duskCloudShadow, uTwilightFactor);

        float silverLining = pow(sunCos, 6.0) * 0.25;
        vec3 cloudCol = mix(cShadow, cBright, smoothstep(0.36, 0.92, cloudRelief)) + sunTint * silverLining;

        vec3 finalCol = mix(skyCol, cloudCol, cloudDensity);
        float disk = smoothstep(.99977, .99983, sunCos);
        finalCol += sunTint * (disk*7.5 + pow(sunCos, 480.)*1.45)
                    * (1.-cloudDensity*.83);

        // Seasonal Winter Nile morning mist veil along lower sky
        float mistBand = exp(-max(0.0, dir.y + 0.02) * 5.5) * uMistFactor;
        vec3 mistCol = mix(vec3(0.12, 0.24, 0.30), vec3(0.76, 0.84, 0.89), uDayFactor);
        finalCol = mix(finalCol, mistCol, mistBand * 0.68);

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `}),I=new F(E,L);I.renderOrder=-12,I.layers.set(Fe),o.add(I);let V=Ei(),O=new Wo({map:V,color:"#FFF1D0",transparent:!0,opacity:.11,depthWrite:!1,blending:K0,side:Zt}),B=new _t(1.35,5.4),j=new Bt,ae=[[-2.8,2.35,-3.35],[.2,2.45,-3.25],[2.8,2.35,-3.35],[-3.45,2.35,-.65],[-3.45,2.35,2.05],[3.45,2.35,-.85]],he=[];for(let[R,pe,oe]of ae){let we=new F(B,O);we.position.set(R,pe,oe),we.layers.set(Fe),j.add(we),he.push(we)}o.add(j);let ie=Vi(a);o.add(ie);let Ke=Oi();o.add(Ke.group),o.traverse(R=>{R.layers.set(Fe)});let D=null,_=new N,se=new N;return{group:o,setVolumetricBeams(R){j.visible=!R},setTheme(R){R?(a.paint.color.set("#eae6dc"),a.metal.color.set("#dce2de"),a.lamp.emissiveIntensity=.25,a.reagent.emissiveIntensity=.3,b.emissiveIntensity=.45):(a.paint.color.set("#93aab0"),a.metal.color.set("#9ab4bc"),a.lamp.emissiveIntensity=1.65,a.reagent.emissiveIntensity=1.15,b.emissiveIntensity=.95)},update(R,pe,oe,we){e.value=R,L.uniforms.uTime.value=R,A.uniforms.uTime.value=R,A.uniforms.uSun.value.copy(we),u.rotation.x=R*2.3,S.update(R),P.update(R,oe),oe!==D&&(D=oe,P.setSeason(oe),T.setSeason(oe));let Z=(pe-6)/24*Math.PI*2,U=Math.sin(Z),G=re.smoothstep(U,-.14,.28),be=Math.exp(-Math.pow(U/.2,2));L.uniforms.uSunDir.value.copy(we),L.uniforms.uDayFactor.value=G,L.uniforms.uTwilightFactor.value=be,A.uniforms.uDay.value=G,A.uniforms.uDusk.value=be;let Q=oe==="winter"?1.32:oe==="autumn"?1.14:oe==="spring"?1.02:.88,le=oe==="winter"?.85:oe==="autumn"?.22:0;L.uniforms.uCloudBoost.value=Q,L.uniforms.uMistFactor.value=le,A.uniforms.uMist.value=le,oe==="autumn"?(_.set("#d99b52"),se.set("#e2a665")):oe==="spring"?(_.set("#b8f0a8"),se.set("#b4e6a8")):oe==="winter"?(_.set("#9eb8b4"),se.set("#b6cbd4")):(_.set("#d8e6cc"),se.set("#ffffff"));let Ne=re.lerp(.68,1,G);a.foliage.color.copy(_).multiplyScalar(Ne),A.uniforms.uSeasonTint.value.copy(se),a.paint.color.setRGB(re.lerp(.56,.92,G),re.lerp(.65,.9,G),re.lerp(.68,.86,G)),a.metal.color.setRGB(re.lerp(.58,.86,G),re.lerp(.68,.89,G),re.lerp(.72,.87,G)),a.lamp.emissiveIntensity=re.lerp(1.75,.22,G),a.reagent.emissiveIntensity=re.lerp(1.2,.3,G),b.emissiveIntensity=re.lerp(.95,.48,G);let Ve=ie.userData.sailMat;Ve.emissiveIntensity=.012+G*.22+.29*Math.max(0,1-Math.abs(pe-17.8)/1.7),Ve.color.setRGB(re.lerp(.38,.96,G),re.lerp(.52,.93,G),re.lerp(.58,.88,G));let v=new m0().setFromUnitVectors(hn,we);for(let z=0;z<he.length;z++){let te=he[z];te.quaternion.copy(v),te.rotateY((z%2===0?.35:-.35)+Math.sin(R*.15+z)*.04)}be>.35?O.color.set("#FF9E58"):G>.4?O.color.set(oe==="winter"?"#DCEFFF":"#FFF2CF"):O.color.set("#7CE4F5");let He=oe==="summer"?1.25:oe==="winter"?.68:1;O.opacity=re.lerp(.055,.105,G)*He;let De=(R*.0095+3.18)%(Math.PI*2),ve=14.6;ie.position.set(Math.sin(De)*ve,v0+.01+Math.sin(R*.9)*.012,Math.cos(De)*ve),A.uniforms.uBoat.value.set(ie.position.x,ie.position.z),ie.rotation.y=De,ie.userData.sail.scale.z=.93+.13*Math.sin(R*1.54)+.04*Math.sin(R*3.25),ie.rotation.x=Math.sin(R*1.1+.8)*.048,ie.rotation.z=Math.sin(R*.85)*.025,Ke.group.visible=oe!=="winter"||G>.25;for(let z of Ke.birds){let te=(R*.114+z.orbitOffset*Math.PI*2+3.1)%(Math.PI*2);z.root.position.set(Math.sin(te)*z.radius,2.15+z.heightOffset+Math.sin(R*.7+z.phase)*.09,Math.cos(te)*z.radius),z.root.rotation.y=te+Math.PI*.5;let X=re.smoothstep(Math.sin(R*1.42+z.phase),-.58,.35),me=.12+Math.sin(R*10.4+z.phase)*.53*X;z.root.rotation.z=.14+.065*Math.cos(R*1.38+z.phase);let Ue=.16*Math.cos(R*10.4+z.phase)*X;z.leftWing.rotation.x=z.rightWing.rotation.x=Ue,z.leftWing.rotation.z=me,z.rightWing.rotation.z=-me}},dispose(){h.traverse(R=>{R instanceof F&&R.geometry.dispose()}),Object.values(a).forEach(R=>R.dispose()),p.dispose(),w.dispose(),m.dispose(),f.dispose(),y.dispose(),b.dispose(),S.dispose(),P.dispose(),T.dispose(),A.dispose(),E.dispose(),L.dispose(),k.dispose(),V.dispose(),O.dispose(),B.dispose(),ie.userData.sailGeo.dispose(),ie.userData.sailMat.dispose(),ie.traverse(R=>{R instanceof F&&R.geometry.dispose()}),Ke.dispose()}}}function Wi(){let o=document.createElement("canvas");o.width=1024,o.height=512;let e=o.getContext("2d");e.clearRect(0,0,1024,512);let t=[[.1459,[[.466,.4804],[.5,.5183],[.538,.5524],[.5759,.5864]]],[.173,[[.4254,.4437],[.4581,.483],[.4908,.5223],[.5288,.5563],[.5668,.5903],[.6099,.6257]]],[.2054,[[.3953,.4084],[.4175,.5955],[.5982,.6322],[.6479,.6649]]],[.2378,[[.3901,.6728]]],[.2703,[[.3613,.7251]]],[.3027,[[.3325,.7723]]],[.3351,[[.0236,.0458],[.3089,.805]]],[.3622,[[.0275,.0785],[.288,.8325]]],[.3946,[[.0327,.1034],[.2709,.8076],[.8154,.8573]]],[.427,[[.038,.0707],[.0733,.1243],[.2539,.7893],[.8089,.8547]]],[.4595,[[.0432,.0916],[.0969,.144],[.2369,.7814],[.8024,.8482],[.8822,.9188]]],[.4919,[[.0484,.1113],[.1217,.161],[.216,.7775],[.7997,.8547],[.8757,.9555]]],[.5243,[[.0524,.1309],[.1453,.7775],[.7971,.9634]]],[.5514,[[.055,.7788],[.7971,.949]]],[.5838,[[.0524,.7853],[.7984,.9555]]],[.6162,[[.0484,.1361],[.1492,.1754],[.1872,.7134],[.75,.7945],[.801,.9398]]],[.6486,[[.0432,.1139],[.123,.1466],[.2317,.6453],[.7382,.9175]]],[.6811,[[.0393,.0916],[.0982,.1283],[.2618,.6322],[.7199,.8901]]],[.7135,[[.0353,.0694],[.072,.1099],[.2932,.6571],[.6898,.8586]]],[.7405,[[.0314,.0903],[.3259,.8259]]],[.773,[[.0275,.0681],[.3586,.7945]]],[.8054,[[.0249,.0406],[.3796,.7579]]],[.8378,[[.377,.428],[.4385,.7055]]],[.8703,[[.3743,.3953],[.5157,.5668],[.5851,.6584]]],[.9,[[.5798,.6348]]],[.9297,[[.5746,.606]]]],n=512*.0168,a=n*.5;e.lineCap="round",e.lineJoin="round",e.lineWidth=n,e.strokeStyle="#FFFFFF";for(let[i,r]of t){let l=i*512;for(let[c,d]of r){let u=Math.min(c*1024+a,(c+d)*.5*1024),h=Math.max(d*1024-a,(c+d)*.5*1024);e.beginPath(),e.moveTo(u,l),e.lineTo(h,l),e.stroke()}}let s=new ko(o);return s.colorSpace=po,s.anisotropy=8,s.minFilter=y0,s.magFilter=Ro,s}function Hi(){let o=document.createElement("canvas");o.width=o.height=512;let e=o.getContext("2d"),t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d"),a=document.createElement("canvas");a.width=a.height=512;let s=a.getContext("2d"),i=e.createImageData(512,512),r=n.createImageData(512,512),l=s.createImageData(512,512),c=1337,d=()=>(c=Math.imul(c,1664525)+1013904223>>>0,c/4294967296),u=4,h=512/u,p=new Float32Array(u*u);for(let g=0;g<p.length;g++)p[g]=(d()-.5)*10;for(let g=0;g<512;g++){let f=Math.min(u-1,Math.floor(g/h));for(let y=0;y<512;y++){let b=Math.min(u-1,Math.floor(y/h)),M=p[f*u+b],S=(d()-.5)*12,P=Math.sin(y*.045+Math.cos(g*.038)*2.1)*4.5,T=204+M+S+P,A=(g*512+y)*4;i.data[A]=Math.max(155,Math.min(238,T*.96)),i.data[A+1]=Math.max(162,Math.min(242,T*.99)),i.data[A+2]=Math.max(168,Math.min(246,T*1.02)),i.data[A+3]=255;let k=Math.max(182,Math.min(246,214-P*1.8+S*1.1));r.data[A]=r.data[A+1]=r.data[A+2]=k,r.data[A+3]=255;let E=Math.max(90,Math.min(180,136+S*1.4));l.data[A]=l.data[A+1]=l.data[A+2]=E,l.data[A+3]=255}}e.putImageData(i,0,0),n.putImageData(r,0,0),s.putImageData(l,0,0);let w=["rgba(125, 138, 142, 0.48)","rgba(232, 228, 216, 0.52)","rgba(166, 146, 118, 0.42)","rgba(82, 102, 108, 0.44)"];for(let g=0;g<680;g++){let f=d()*512,y=d()*512,b=1+d()*2.6,M=.8+d()*2,S=d()*Math.PI;e.fillStyle=w[g%w.length],e.beginPath(),e.ellipse(f,y,b,M,S,0,Math.PI*2),e.fill(),n.fillStyle=g%2===0?"rgba(165,165,165,0.35)":"rgba(235,235,235,0.3)",n.beginPath(),n.ellipse(f,y,b,M,S,0,Math.PI*2),n.fill()}for(let g=0;g<u;g++){let f=g*h+.5,y=g===0;e.strokeStyle=y?"rgba(154, 132, 92, 0.55)":"rgba(74, 94, 104, 0.34)",e.lineWidth=y?2.2:1.3,e.beginPath(),e.moveTo(f,0),e.lineTo(f,512),e.moveTo(0,f),e.lineTo(512,f),e.stroke(),s.strokeStyle="rgb(64, 64, 64)",s.lineWidth=2,s.beginPath(),s.moveTo(f,0),s.lineTo(f,512),s.moveTo(0,f),s.lineTo(512,f),s.stroke(),n.strokeStyle=y?"rgb(135, 135, 135)":"rgb(245, 245, 245)",n.lineWidth=2,n.beginPath(),n.moveTo(f,0),n.lineTo(f,512),n.moveTo(0,f),n.lineTo(512,f),n.stroke()}let m=(g,f)=>{let y=new ko(g);return y.wrapS=y.wrapT=u0,y.repeat.set(4.2,4.2),f&&(y.colorSpace=po),y};return{map:m(o,!0),roughnessMap:m(t,!1),bumpMap:m(a,!1)}}function qi(){let o=document.createElement("canvas");o.width=64,o.height=256;let e=o.getContext("2d");e.fillStyle="#5d7279",e.fillRect(0,0,64,256),e.fillStyle="#7c9299",e.fillRect(0,0,7,256),e.fillRect(57,0,7,256),e.fillStyle="#0b181e";for(let n=6;n<256;n+=16)e.fillRect(11,n,42,8);let t=new ko(o);return t.wrapS=t.wrapT=u0,t.colorSpace=po,t}function Yi(){let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d");e.clearRect(0,0,256,256),e.filter="blur(18px)",e.fillStyle="rgba(4, 14, 18, 0.76)",e.fillRect(28,36,200,184),e.filter="none";let t=new ko(o);return t.colorSpace=po,t}function ji(){let o=document.createElement("canvas");o.width=o.height=64;let e=o.getContext("2d"),t=e.createRadialGradient(64*.5,64*.5,0,64*.5,64*.5,64*.5);t.addColorStop(0,"rgba(255, 252, 240, 1.0)"),t.addColorStop(.38,"rgba(220, 246, 255, 0.55)"),t.addColorStop(1,"rgba(220, 246, 255, 0.0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new ko(o);return n.colorSpace=po,n}var Xi=new N("#CFED79"),Ki=new N("#F6C453"),Gi=new N("#FF6B6B"),Zi=new N("#DCFAFF"),Qi=new N("#FFE09E"),Ji=new N("#FF9E9E");function er(){let o=new Bt;o.name="IndustrialHall";let e=[],t=.52,n=-t,a=$i();o.add(a.group),e.push(a);let{map:s,roughnessMap:i,bumpMap:r}=Hi();e.push(s,i,r);let l=new _t(10.24,10.14),c=new Te({map:s,roughnessMap:i,bumpMap:r,bumpScale:.004,color:"#173642",roughness:.78,metalness:.04}),d=new F(l,c);d.rotation.x=-Math.PI/2,d.position.set(0,n,.05),d.receiveShadow=!0,d.layers.set(Fe),o.add(d),e.push(l,c);let u=Yi(),h=new Wo({map:u,transparent:!0,opacity:.56,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),p=new _t(co+.98,no+.88),w=new F(p,h);w.rotation.x=-Math.PI/2,w.position.y=n+.0015,w.layers.set(Fe),o.add(w),e.push(u,h,p);let m=co+2.35,g=no+2.15,f=new _t(m,g),y=new to({transparent:!0,depthWrite:!1,blending:K0,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uTime:{value:0},uStrength:{value:.24},uTint:{value:new N("#5CE8FA")}},vertexShader:`
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uStrength;
      uniform vec3 uTint;
      varying vec2 vLocal;

      float causticPattern(vec2 p, float t) {
        float c1 = sin(p.x * 7.2 + sin(p.y * 5.8 + t * 1.4) * 1.5 - t * 1.1);
        float c2 = sin(p.y * 8.1 - sin(p.x * 6.4 - t * 1.2) * 1.4 + t * 0.9);
        float net = pow(clamp((c1 + c2) * 0.5 + 0.5, 0.0, 1.0), 4.5);
        return net;
      }

      void main() {
        // Mask out solid cabinet footprint and fade smoothly across surrounding stone apron
        vec2 absP = abs(vLocal);
        vec2 cabHalf = vec2(1.70, 0.90);
        vec2 outerHalf = vec2(2.74, 1.84);
        vec2 dOut = max(absP - cabHalf, vec2(0.0));
        float distFromCab = length(dOut);
        float innerMask = smoothstep(0.0, 0.14, distFromCab);
        float outerFade = 1.0 - smoothstep(0.22, 1.02, distFromCab);
        float boxFade = (1.0 - smoothstep(outerHalf.x - 0.35, outerHalf.x, absP.x))
                      * (1.0 - smoothstep(outerHalf.y - 0.35, outerHalf.y, absP.y));

        float cA = causticPattern(vLocal * 1.35, uTime);
        float cB = causticPattern(vLocal * 2.05 + vec2(1.7, -0.9), -uTime * 0.82);
        float glow = (cA * 0.65 + cB * 0.45) * innerMask * outerFade * boxFade;

        gl_FragColor = vec4(uTint * glow * uStrength, glow * uStrength);
      }
    `}),b=new F(f,y);b.rotation.x=-Math.PI/2,b.position.y=n+.0024,b.layers.set(Fe),o.add(b),e.push(f,y);let M=qi();e.push(M);let S=(co+.22)*.5+.24,P=(no+.22)*.5+.24,T=.095,A=(de,ge,qe,Qe)=>{let Se=M.clone();Se.needsUpdate=!0,Se.repeat.set(1,Math.max(2,Math.round(de*4.5)));let Ot=new Te({map:Se,roughness:.36,metalness:.72,polygonOffset:!0,polygonOffsetFactor:-3}),Po=new _t(T,de),zt=new F(Po,Ot);zt.rotation.x=-Math.PI/2,Qe&&(zt.rotation.z=Math.PI/2),zt.position.set(ge,n+.0035,qe),zt.receiveShadow=!0,zt.layers.set(Fe),o.add(zt),e.push(Se,Ot,Po)};A(S*2+T,0,P,!0),A(S*2+T,0,-P,!0),A(P*2-T,-S,0,!1),A(P*2-T,S,0,!1);let k=new Te({color:"#1B2D33",roughness:.72,metalness:.12}),E=new Te({color:"#B89456",roughness:.45,metalness:.48});e.push(k,E);let L=(de,ge,qe,Qe)=>{let Se=Math.hypot(qe-de,Qe-ge),Ot=Math.atan2(qe-de,Qe-ge),Po=new nt(.13,.018,Se),zt=new nt(.028,.021,Se-.02),so=new Bt,Rt=new F(Po,k),Tt=new F(zt,E);Rt.receiveShadow=!0,Rt.castShadow=!0,Rt.layers.set(Fe),Tt.layers.set(Fe),so.add(Rt,Tt),so.position.set((de+qe)*.5,n+.009,(ge+Qe)*.5),so.rotation.y=Ot,o.add(so),e.push(Po,zt)};L(-1.82,-.25,-3.96,-.25),L(-.92,-1.04,-2.65,-3.82);let I=co+.22,V=no+.22,O=.055,B=new nt(I-.08,O,V-.08),j=new Te({color:"#0A1B22",roughness:.62,metalness:.24}),ae=new F(B,j);ae.position.y=n+O*.5,ae.receiveShadow=!0,ae.layers.set(Fe),o.add(ae),e.push(B,j);let he=t-O-.025,ie=new Ho(I,he,V,4,.018),Ke=new Do({color:"#1b4a58",roughness:.3,metalness:.62,clearcoat:1,clearcoatRoughness:.035,specularIntensity:.6}),D=new F(ie,Ke),_=n+O+he*.5;D.position.y=_,D.receiveShadow=!0,D.castShadow=!0,D.layers.set(Fe),o.add(D),e.push(ie,Ke);let se=new Ho(co+.26,.036,no+.26,3,.009),R=new Do({color:"#0b1a20",roughness:.28,metalness:.35,clearcoat:1,clearcoatRoughness:.03}),pe=new F(se,R);pe.position.y=-.022,pe.castShadow=!0,pe.receiveShadow=!0,pe.layers.set(Fe),o.add(pe),e.push(se,R);let oe=new Ho(I+.004,.007,V+.004,2,.0025),we=new Do({color:"#dfe7ea",roughness:.09,metalness:1}),Z=new F(oe,we);Z.position.y=n+O+he-.032,Z.layers.set(Fe),o.add(Z),e.push(oe,we);let U=new Do({color:"#153c48",roughness:.32,metalness:.58,clearcoat:1,clearcoatRoughness:.04,specularIntensity:.6}),G=new Do({color:"#c5d0d4",roughness:.3,metalness:1,anisotropy:.75}),be=new Ho(.96,he-.065,.012,2,.0045),Q=new Ho(1.12,he-.065,.012,2,.0045),le=new nt(.01,he-.03,.01),Ne=new Ho(.3,.014,.016,3,.0065),Ve=new nt(.014,.013,.014);e.push(U,G,be,Q,le,Ne,Ve);let v=V*.5+.002,He=-V*.5-.002;for(let de of[-.6,.6])for(let ge of[v,He]){let qe=new F(le,j);qe.position.set(de,_,ge),qe.layers.set(Fe),o.add(qe)}let De=new F(Q,U);De.position.set(0,_,v+.004),De.receiveShadow=!0,De.layers.set(Fe),o.add(De);for(let de of[-1.14,1.14]){let ge=new F(be,U);ge.position.set(de,_,v+.004),ge.receiveShadow=!0,ge.layers.set(Fe),o.add(ge);let qe=new F(Ne,G);qe.position.set(de,-.115,v+.02),qe.layers.set(Fe),o.add(qe);for(let Qe of[-.11,.11]){let Se=new F(Ve,G);Se.position.set(de+Qe,-.115,v+.011),Se.layers.set(Fe),o.add(Se)}}let ve=Wi(),z=new _t(.46,.22),te=new Wo({map:ve,color:"#DCFAFF",transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}),X=new F(z,te);X.position.set(0,_-.01,v+.015),X.layers.set(Fe),o.add(X),e.push(ve,z,te);let me=new nt(.012,.28,.54),Ue=new nt(.018,.014,.5);e.push(me,Ue);for(let de of[-1,1]){let ge=de*(I*.5+.002),qe=de>0?.22:.32,Qe=new F(me,j);Qe.position.set(ge,_,qe),Qe.layers.set(Fe),o.add(Qe);for(let Se=0;Se<7;Se++){let Ot=new F(Ue,G);Ot.position.set(ge+de*.006,_-.105+Se*.035,qe),Ot.rotation.z=de*.32,Ot.layers.set(Fe),o.add(Ot)}}let ne=new nt(.085,.24,.3),ue=new F(ne,R);ue.position.set(-I*.5-.042,-.24,-.25),ue.castShadow=!0,ue.layers.set(Fe);let ze=new nt(.068,.2,.24),ke=new F(ze,R);ke.position.set(I*.5+.034,-.23,-.44),ke.castShadow=!0,ke.layers.set(Fe);let _e=new Le(.011,.011,.26,12),xe=new F(_e,G);xe.position.set(-I*.5-.038,-.1,-.32),xe.layers.set(Fe);let Me=new F(_e,G);Me.position.set(I*.5+.028,-.1,-.5),Me.layers.set(Fe);let Ae=new nt(.012,.014,.036),Ce=new Te({color:"#CFED79",emissive:new N("#CFED79"),emissiveIntensity:1.9,toneMapped:!1}),Re=new F(Ae,Ce);Re.position.set(-I*.5-.086,-.17,-.25),Re.layers.set(Fe);let rt=new F(Ae,Ce);rt.position.set(I*.5+.07,-.17,-.44),rt.layers.set(Fe);let Ze=new Te({color:"#67E8F9",emissive:new N("#67E8F9"),emissiveIntensity:1.4,toneMapped:!1}),Ie=new F(Ae,Ze);Ie.scale.set(.9,.8,.65),Ie.position.set(I*.5+.07,-.205,-.44),Ie.layers.set(Fe),o.add(ue,ke,xe,Me,Re,rt,Ie),e.push(ne,ze,_e,Ae,Ce,Ze);let tt=new Te({color:"#27414B",roughness:.44,metalness:.45}),Oe=new Te({color:"#38B6C8",roughness:.35,metalness:.3}),ft=new Le(.026,.026,1.85,14);ft.rotateZ(Math.PI*.5);let dt=new Le(.022,.022,.44,12),pt=new Le(.036,.036,.038,14),W=new nt(.018,.085,.022);e.push(tt,Oe,ft,dt,pt,W);for(let de of[-.19,-.35]){let ge=new F(ft,tt);ge.position.set(-.15,de,He-.075),ge.layers.set(Fe),o.add(ge)}for(let de of[-.95,-.25,.55]){let ge=new F(dt,tt);ge.position.set(de,-.27,He-.075),ge.layers.set(Fe);let qe=new F(pt,E);qe.position.set(de,-.14,He-.075),qe.layers.set(Fe);let Qe=new F(W,Oe);Qe.position.set(de,-.26,He-.11),Qe.layers.set(Fe),o.add(ge,qe,Qe)}let Pe=165,Ee=new Float32Array(Pe*3),Je=new Float32Array(Pe*3),at=new Float32Array(Pe),fe=90210,Ge=()=>(fe=Math.imul(fe,1664525)+1013904223>>>0,fe/4294967296);for(let de=0;de<Pe;de++){let ge=(Ge()-.5)*9,qe=(Ge()-.5)*9;Math.abs(ge)<2.15&&Math.abs(qe)<1.35&&(ge=(ge>=0?1:-1)*(2.25+Ge()*2.2));let Qe=-.22+Ge()*3.85;Je[de*3]=Ee[de*3]=ge,Je[de*3+1]=Ee[de*3+1]=Qe,Je[de*3+2]=Ee[de*3+2]=qe,at[de]=Ge()*Math.PI*2}let Ye=new jo,At=new Dt(Ee,3);Ye.setAttribute("position",At);let $=ji(),ce=new Ea({map:$,color:"#E8F8FF",size:.032,transparent:!0,opacity:.24,depthWrite:!1,blending:K0,sizeAttenuation:!0}),Mt=new Sn(Ye,ce);Mt.layers.set(Fe),o.add(Mt),e.push(Ye,$,ce);let wt=[];for(let de of[-.45,.45]){let ge=new La("#F5FBFF",3.2,3.1,.24);ge.position.set(0,3.2,de),ge.rotation.x=-Math.PI/2,o.add(ge),wt.push(ge)}let it=new En("#FFFFFF",3.4);it.position.set(3.8,6.2,-3.4),it.castShadow=!0,it.shadow.mapSize.set(Math.max(256,window.aqProfile.shadow||0),Math.max(256,window.aqProfile.shadow||0)),it.shadow.camera.near=1,it.shadow.camera.far=19.5,it.shadow.camera.left=-6.2,it.shadow.camera.right=6.2,it.shadow.camera.top=5.8,it.shadow.camera.bottom=-5.8,it.shadow.bias=-35e-5,it.shadow.normalBias=.012,o.add(it);let K=new Na("#E8F6FF","#6B8898",.88);o.add(K);let J=new M0("#C4F0F4",2.45,7.5,1.2);J.position.set(.12,1.27,1.45),o.add(J);let Be=new En("#BCE0EC",.95);Be.position.set(-2.8,2.2,-2.4),o.add(Be);let We=new M0("#FFBE6B",1.75,5.4,1.6);We.position.set(-4.05,1.02,.25),o.add(We);let $e=new M0("#FFC67A",1.65,5.4,1.6);$e.position.set(2.15,1.02,-4.05),o.add($e);let ut=new M0("#FFC275",1.55,5.2,1.6);ut.position.set(2.45,.98,4.35),o.add(ut);let kt=new M0("#5CE8FA",1.05,3.6,1.8);kt.position.set(-3.05,.34,-3.65),o.add(kt);let eo={sunDir:new C(.45,.65,-.55).normalize(),sunColor:new N(1,1,1),dayFactor:0,twilightFactor:0,lamps:[{position:new C(-4.27,.855,.25),color:new N},{position:new C(2.18,.855,-4.26),color:new N},{position:new C(2.56,.835,4.62),color:new N},{position:new C(-3.05,.34,-3.65),color:new N}]},ho=20.5,go=new C(.45,.65,-.55).normalize(),No=new N,H=new N("#FF9352"),ot=new N("#75B1F5"),yt=new N("#FFFDF7");function Lt(de,ge){let qe=(de-6)/24*Math.PI*2,Qe=Math.sin(qe),Se=re.smoothstep(Qe,-.14,.28),Ot=Math.exp(-Math.pow(Qe/.2,2));if(Qe>=-.08){let Rt=re.clamp((de-5.5)/13,0,1),Tt=re.lerp(1.18,-1.18,Rt),Pt=re.lerp(.24,1.04,Math.max(0,Qe)),Et=Math.cos(Pt);go.set(Math.sin(Tt)*Et,Math.sin(Pt),-Math.cos(Tt)*Et-.28).normalize()}else{let Rt=(de+6)%12/12,Tt=re.lerp(-.85,.85,Rt);go.set(Math.sin(Tt)*.68,.72,-.62).normalize()}it.position.copy(go).multiplyScalar(9.2),it.intensity=re.lerp(.66,3.75,Se),No.copy(ot).lerp(yt,Se).lerp(H,Ot*.85),it.color.lerp(No,.94),K.intensity=re.lerp(.26,.62,Se),K.color.setRGB(re.lerp(.68,.96,Se),re.lerp(.88,.98,Se),1),K.groundColor.setRGB(re.lerp(.08,.42,Se),re.lerp(.2,.52,Se),re.lerp(.25,.56,Se)),c.color.setRGB(re.lerp(.047,.57,Se),re.lerp(.105,.62,Se),re.lerp(.15,.67,Se)),c.roughness=re.lerp(.42,.68,Se),c.metalness=re.lerp(.06,.03,Se),h.opacity=re.lerp(.58,.4,Se),Ke.metalness=re.lerp(.66,.56,Se),Be.intensity=re.lerp(.32,.69,Se),J.intensity=re.lerp(2.55,1.88,Se),J.distance=3.35,J.color.setRGB(.42+.37*Se,.9,1);let Po=re.lerp(7.4,3.4,Se);for(let Rt of wt)Rt.intensity=Po;let zt=re.lerp(2.65,.24,Se);We.intensity=zt,$e.intensity=zt*.95,ut.intensity=zt*.9,kt.intensity=re.lerp(1.15,.24,Se),eo.sunDir.copy(go),eo.sunColor.copy(it.color).multiplyScalar(it.intensity),eo.dayFactor=Se,eo.twilightFactor=Ot;let so=[We,$e,ut,kt];for(let Rt=0;Rt<so.length;Rt++)eo.lamps[Rt].color.copy(so[Rt].color).multiplyScalar(so[Rt].intensity*(Rt===3?.6:1));y.uniforms.uStrength.value=re.lerp(.4,.15,Se),ge==="spring"?(ce.color.set("#FFEAA0"),ce.opacity=re.lerp(.28,.2,Se)):ge==="autumn"?(ce.color.set("#FFD99E"),ce.opacity=re.lerp(.24,.17,Se)):ge==="winter"?(ce.color.set("#D6F0FF"),ce.opacity=re.lerp(.2,.14,Se)):(ce.color.set(Se>.5?"#FFF6DC":"#CFF4FF"),ce.opacity=re.lerp(.24,.16,Se))}function Kt(de){let ge=de==="light";ho=ge?10.5:20.5,a.setTheme(ge),Lt(ho,"summer")}function qt(de,ge,qe,Qe="summer"){let Se=typeof qe=="number"?qe:ho;Lt(Se,Qe),a.update(de,Se,Qe,go),y.uniforms.uTime.value=de;let Ot=ge==="CRITICAL"?Gi:ge==="AT RISK"?Ki:Xi,Po=ge==="CRITICAL"?Ji:ge==="AT RISK"?Qi:Zi,zt=.5+.5*Math.sin(de*(ge==="CRITICAL"?7.5:ge==="AT RISK"?3.6:1.9));Ce.color.copy(Ot),Ce.emissive.copy(Ot);let so=Se>=6.5&&Se<=17.5,Rt=so?.95:1.55;Ce.emissiveIntensity=Rt+zt*(ge==="CRITICAL"?1.4:.75),te.color.copy(Po),te.opacity=(so?.78:.92)+zt*.08;let Tt=Math.sin(de*11.3)*Math.sin(de*4.7)>.15?1:.35;Ze.emissiveIntensity=(so?.65:1.25)*Tt;for(let Pt=0;Pt<Pe;Pt++){let Et=at[Pt],wo=Je[Pt*3],Ht=Je[Pt*3+1],Fo=Je[Pt*3+2];Ee[Pt*3]=wo+Math.sin(de*.28+Et)*.12,Ee[Pt*3+1]=-.22+(Ht+.22+de*.026+Et*.1)%3.85,Ee[Pt*3+2]=Fo+Math.cos(de*.24+Et*1.3)*.12}At.needsUpdate=!0}return{group:o,keyLight:it,rectLights:wt,atmosphere:eo,setVolumetricBeams(de){a.setVolumetricBeams(de)},setTheme:Kt,update:qt,dispose(){for(let de of e)de.dispose()}}}function tr(){let o=new Float32Array(2100),e=new Float32Array(700),t=4242,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let p=0;p<700;p++)o[p*3]=(n()-.5)*(mt*2-.12),o[p*3+1]=.06+n()*(ye-.12),o[p*3+2]=(n()-.5)*(Xe*2-.12),e[p]=n();let a=new jo;a.setAttribute("position",new Dt(o,3)),a.setAttribute("aSeed",new Dt(e,1));let s={uVisibleFrac:{value:.18},uPointSize:{value:2.2},uColor:{value:new N("#95ABA8")}},i=new to({uniforms:s,depthWrite:!1,transparent:!0,vertexShader:`
      attribute float aSeed;
      uniform float uVisibleFrac;
      uniform float uPointSize;
      varying float vVisible;
      void main() {
        vVisible = step(aSeed, uVisibleFrac);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = vVisible * min(7.,uPointSize * (1.94 / max(0.4, -mvPosition.z)));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vVisible;
      void main() {
        if (vVisible < 0.5) discard;
        vec2 c = gl_PointCoord - 0.5;
        if (dot(c, c) > 0.24) discard;
        gl_FragColor = vec4(uColor, .64*(1.-smoothstep(.002,.235,dot(c,c))));
      }
    `}),r=new Sn(a,i);r.layers.set(Fe),r.frustumCulled=!1;let l=new C,c=new C,d=new N("#9BB6B8"),u=new N("#8B845E"),h=0;return{points:r,update(p,w,m){h+=p;let g=Math.max(0,Math.min(1,w/100));s.uVisibleFrac.value=.14+g*.86,s.uPointSize.value=1.9+g*2.1,s.uColor.value.copy(d).lerp(u,g);let f=a.attributes.position,y=mt-.06,b=Xe-.06;for(let M=0;M<700;M++){let S=f.getX(M),P=f.getY(M),T=f.getZ(M),A=e[M];l.set(S,P,T),m(l,c),S+=(Math.sin(h*.9+A*41)*.014+c.x)*p,P+=(Math.cos(h*.7+A*29)*.008-.004+c.y)*p,T+=(Math.sin(h*.8+A*53)*.014+c.z)*p,S>y&&(S=-y),S<-y&&(S=y),T>b&&(T=-b),T<-b&&(T=b),P<.05&&(P=ye-.06),P>ye-.04&&(P=.08),f.setXYZ(M,S,P,T)}f.needsUpdate=!0},dispose(){a.dispose(),i.dispose()}}}var or=[{id:"T-01",key:"temperature",x:-.96,depth:.42,ringColor:"#F59E0B"},{id:"DO-02",key:"dissolved_oxygen",x:-.32,depth:.56,ringColor:"#38BDF8"},{id:"PH-03",key:"ph",x:.32,depth:.48,ringColor:"#A3E635"},{id:"TU-04",key:"turbidity",x:.92,depth:.52,ringColor:"#EAB308"}];function nr(){let o=new Bt;o.name="SensorProbes";let e=[],t=(I,V,O=!0,B=!0)=>(V.layers.set(Fe),V.isMesh&&(V.castShadow=O,V.receiveShadow=B),I.add(V),V),n=new Te({color:"#375260",metalness:.56,roughness:.28}),a=new Te({color:"#C2D0D8",metalness:.94,roughness:.16}),s=new Te({color:"#131D24",metalness:.78,roughness:.4}),i=new Te({color:"#C5A059",metalness:.88,roughness:.26}),r=new Te({color:"#11171C",metalness:.12,roughness:.82}),l=new Te({color:"#2A343B",metalness:.22,roughness:.52}),c=new Te({color:"#F0F4F6",metalness:.05,roughness:.75}),d=new Do({color:"#67E8F9",emissive:new N("#0E4F5C"),emissiveIntensity:.35,roughness:.05,metalness:.12,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5}),u=new Te({color:"#0EA5E9",emissive:new N("#38BDF8"),emissiveIntensity:.85,roughness:.18,metalness:.2}),h=new Do({color:"#1E3A5F",emissive:new N("#1D4ED8"),emissiveIntensity:.45,roughness:.06,metalness:.35,clearcoat:1}),p=new Te({color:"#B87333",metalness:.88,roughness:.25});e.push(n,a,s,i,r,l,c,d,u,h,p);let w=new nt(.046,.02,.082),m=new nt(.042,.03,.032),g=new nt(.038,.028,.024),f=new Le(.0038,.0038,.008,6);f.rotateX(Math.PI/2);let y=new Le(.0145,.0145,.014,16),b=new Le(.0125,.0105,.038,16),M=new Le(.0129,.0129,.007,16),S=new Le(.0095,.0095,.016,6),P=new Le(.0082,.0092,.012,12),T=new Le(.0052,.0078,.022,12);e.push(w,m,g,f,y,b,M,S,P,T);let A=-Xe+.055,k=new R0(o),E=or.map((I,V)=>{let O=ye-I.depth,B=je+.078,j=B-.035-(O+.028),ae=new Le(.0082,.0082,j,16);e.push(ae),t(o,new F(ae,I.key==="temperature"?a:n)).position.set(I.x,O+.028+j*.5,A);for(let U=1;U*.01<j-.06;U++){let G=U%5===0,be=O+.028+U*.01,Q=I.key==="temperature"?"rubber":"ceramic";k.box(Q,[I.x,be,A+.00825],[G?.009:.004,.0011,5e-4]),G&&k.box(Q,[I.x+.0082,be,A],[5e-4,.0011,.006])}for(let U of[.038,.048])k.ring("bronze",[I.x,O+U,A],.0085,.0015,[Math.PI/2,0,0]);t(o,new F(b,n)).position.set(I.x,B-.018,A);let he=new Te({color:I.ringColor,roughness:.32,metalness:.45});e.push(he),t(o,new F(M,he)).position.set(I.x,B-.012,A),t(o,new F(S,i)).position.set(I.x,B+.008,A),t(o,new F(P,i)).position.set(I.x,B+.02,A),t(o,new F(T,r)).position.set(I.x,B+.035,A),t(o,new F(w,s)).position.set(I.x,je+.032,-Xe+.018),t(o,new F(m,s)).position.set(I.x,je+.02,A),t(o,new F(g,s)).position.set(I.x,je+.014,-Xe-.026),t(o,new F(y,a)).position.set(I.x,je+.048,A);for(let U of[-.014,.014])t(o,new F(f,a)).position.set(I.x+U,je+.022,A+.018);let ie=V<2?1:-1,Ke=new Xt([new C(I.x,B+.044,A),new C(I.x+.008*ie,B+.092,-Xe-.01),new C(I.x+.026*ie,je+.042,-Xe-.072),new C(I.x+.058*ie,.62,-Xe-.088),new C(I.x+.085*ie,.002,-Xe-.078)]),D=new Jt(Ke,34,.0038,8,!1);t(o,new F(D,r),!0,!1),e.push(D);let _=new Bt;if(_.position.set(I.x,O,A),o.add(_),I.key==="temperature"){let U=new Le(.0096,.0072,.018,16),G=new Le(.0052,.0048,.044,16),be=new Vt(.0048,14,10);e.push(U,G,be);let Q=t(_,new F(U,a));Q.position.y=.02;let le=t(_,new F(G,a));le.position.y=-.01;let Ne=t(_,new F(be,a));Ne.position.y=-.032}else if(I.key==="dissolved_oxygen"){let U=new Le(.0112,.0118,.042,18),G=new ro(.0116,.0016,8,18);G.rotateX(Math.PI/2);let be=new Le(.0076,.0076,.004,16);e.push(U,G,be);let Q=t(_,new F(U,l));Q.position.y=.006;let le=t(_,new F(G,a));le.position.y=-.014;let Ne=t(_,new F(be,u));Ne.position.y=-.0155}else if(I.key==="ph"){let U=new Le(.0105,.0105,.02,16),G=new Le(.0046,.0046,.022,14),be=new Vt(.0068,18,14),Q=new Le(.0014,.0014,.005,8);Q.rotateX(Math.PI/2);let le=new nt(.0024,.036,.0024),Ne=new ro(.0096,.0016,8,16);Ne.rotateX(Math.PI/2),e.push(U,G,be,Q,le,Ne);let Ve=t(_,new F(U,l));Ve.position.y=.018,t(_,new F(Q,c)).position.set(0,.016,.0098);let v=t(_,new F(G,d));v.position.y=.002;let He=t(_,new F(be,d));He.position.y=-.01;for(let ve=0;ve<4;ve++){let z=ve/4*Math.PI*2+Math.PI/4;t(_,new F(le,l)).position.set(Math.cos(z)*.0092,-.006,Math.sin(z)*.0092)}let De=t(_,new F(Ne,l));De.position.y=-.023}else{let U=new Le(.0115,.0115,.048,18),G=new Le(.012,.012,.007,18),be=new nt(.009,.016,.004),Q=new Le(.0072,.0072,.004,16);e.push(U,G,be,Q);let le=t(_,new F(U,s));le.position.y=.004;let Ne=t(_,new F(G,p));Ne.position.y=-.012,t(_,new F(be,h)).position.set(0,.002,.0102);let Ve=t(_,new F(Q,h));Ve.position.y=-.019}let se=document.createElement("div");se.className="probe-label",se.setAttribute("data-state","ok");let R=document.createElement("span");R.className="probe-dot";let pe=document.createElement("span");pe.className="probe-id",pe.textContent=I.id;let oe=document.createElement("span"),we=document.createTextNode("");oe.appendChild(we),se.append(R,pe,oe),se.style.translate="0 "+({"T-01":-54,"DO-02":-34,"PH-03":-14,"TU-04":6}[I.id]??0)+"px";let Z=new Ba(se);return Z.position.set(I.x,je+.148,A),o.add(Z),{def:I,el:se,valText:we,labelObj:Z,lastStr:"",lastState:"ok"}});k.finish(),e.push(k);function L(I,V){let O=ht.recs;return I==="temperature"?V>O.crit_temp?"critical":V>O.temp_high||V<O.temp_low?"warning":"ok":I==="dissolved_oxygen"?V<O.crit_do?"critical":V<O.do_low?"warning":"ok":I==="ph"?V<O.crit_ph_low||V>O.crit_ph_high?"critical":V<O.ph_low||V>O.ph_high?"warning":"ok":V>O.crit_ntu?"critical":V>O.ntu_high?"warning":"ok"}return{group:o,update(I){let V=I.showProbeLabels&&!I.hudHidden;for(let O of E){O.labelObj.visible=V;let B=ht.sliders[O.def.key],j=I.sensors[O.def.key],ae=`${j.toFixed(B.dp)}${B.unit?"\u2009"+B.unit:""}`;ae!==O.lastStr&&(O.lastStr=ae,O.valText.data=ae);let he=L(O.def.key,j);he!==O.lastState&&(O.lastState=he,O.el.setAttribute("data-state",he))}},dispose(){for(let I of E)I.el.remove();for(let I of e)I.dispose()}}}var Qn=class{constructor(e,t,n,a){Y(this,"highTimeAccum",0),Y(this,"lowTimeAccum",0),Y(this,"graceSec",3),Y(this,"ceiling","high"),this.tier=e,this.locked=t,this.onChange=n,this.stageEl=a,this.applyDomClass(e)}getTier(){return this.tier}setManualTier(e){this.ceiling="high",this.switchTier(e)}resetSampling(){this.highTimeAccum=0,this.lowTimeAccum=0,this.graceSec=3}switchTier(e){e!==this.tier&&(this.tier=e,this.highTimeAccum=0,this.lowTimeAccum=0,this.graceSec=2,this.applyDomClass(e),this.onChange(e))}applyDomClass(e){var t;(t=this.stageEl)==null||t.classList.toggle("quality-low",e==="low")}},Ln=4,rn=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,ln=`
  uniform sampler2D tDepth;
  uniform mat4 uInvProj;
  uniform mat4 uInvView;

  vec3 viewPosFromDepth(vec2 uv, float d) {
    vec4 ndc = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 v = uInvProj * ndc;
    return v.xyz / v.w;
  }

  float viewDistZ(float d) {
    vec4 v = uInvProj * vec4(0.0, 0.0, d * 2.0 - 1.0, 1.0);
    return -v.z / v.w;
  }

  float ign(vec2 p) {
    return fract(52.9829189 * fract(0.06711056 * p.x + 0.00583715 * p.y));
  }
`,ys=`
  vec4 bilateralUpsample(sampler2D lowTex, vec2 lowRes, vec2 uv) {
    float zc = viewDistZ(min(texture2D(tDepth, uv).x, 0.999999));
    vec2 texel = 1.0 / lowRes;
    vec4 acc = vec4(0.0);
    float wsum = 0.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 o = vec2(float(x), float(y));
        vec2 suv = uv + o * texel;
        float zs = viewDistZ(min(texture2D(tDepth, suv).x, 0.999999));
        float spatial = exp(-dot(o, o) * 0.55);
        float range = exp(-abs(zs - zc) / (0.035 * zc + 0.03));
        float w = spatial * range + 1e-4;
        acc += texture2D(lowTex, suv) * w;
        wsum += w;
      }
    }
    return acc / wsum;
  }
`,Jn=class{constructor(){Y(this,"scene",new b0),Y(this,"camera",new J0(-1,1,1,-1,0,1)),Y(this,"quad"),Y(this,"aoMat"),Y(this,"aoApplyMat"),Y(this,"fogMat"),Y(this,"compositeMat"),Y(this,"rtAO"),Y(this,"rtFog"),Y(this,"rtOut"),Y(this,"halfRes",new Qt(960,540)),Y(this,"fullRes",new Qt(1920,1080)),Y(this,"tune",{density:1,outdoor:1,shafts:1,ambient:1,ao:1,aoRadius:.32}),Y(this,"aoEnabled",!0),Y(this,"steps",40),Y(this,"light",null),Y(this,"emptyShadow");let e={type:h0,minFilter:Ro,magFilter:Ro,depthBuffer:!1,stencilBuffer:!1};this.rtAO=new p0(2,2,e),this.rtFog=new p0(2,2,e),this.rtOut=new p0(2,2,e),this.emptyShadow=new x0(new Uint8Array([255,255,255,255]),1,1),this.emptyShadow.needsUpdate=!0;let t={tDepth:{value:null},uInvProj:{value:new $o},uInvView:{value:new $o}};this.aoMat=new to({depthTest:!1,depthWrite:!1,uniforms:{...t,uProj:{value:new $o},uDepthSize:{value:new Qt(1920,1080)},uRadius:{value:.32},uIntensity:{value:1.35},uSamples:{value:12}},vertexShader:rn,fragmentShader:`
        ${ln}
        #define MAX_AO 16
        uniform mat4 uProj;
        uniform vec2 uDepthSize;
        uniform float uRadius;
        uniform float uIntensity;
        uniform int uSamples;
        varying vec2 vUv;

        vec3 vpos(vec2 uv) { return viewPosFromDepth(uv, texture2D(tDepth, uv).x); }

        void main() {
          float d = texture2D(tDepth, vUv).x;
          if (d >= 0.99999) { gl_FragColor = vec4(1.0); return; }
          vec3 P = viewPosFromDepth(vUv, d);
          vec2 px = 1.0 / uDepthSize;
          vec3 pR = vpos(vUv + vec2(px.x, 0.0));
          vec3 pL = vpos(vUv - vec2(px.x, 0.0));
          vec3 pU = vpos(vUv + vec2(0.0, px.y));
          vec3 pD = vpos(vUv - vec2(0.0, px.y));
          vec3 dx = abs(pR.z - P.z) < abs(P.z - pL.z) ? pR - P : P - pL;
          vec3 dy = abs(pU.z - P.z) < abs(P.z - pD.z) ? pU - P : P - pD;
          vec3 N = normalize(cross(dx, dy));
          if (dot(N, -P) < 0.0) N = -N;

          float dist = max(-P.z, 0.05);
          // Smaller world radius up close (fish, rocks), wider across the hall floor.
          float radius = uRadius * mix(0.35, 1.0, smoothstep(0.6, 3.5, dist));
          float rUv = min(radius * uProj[1][1] * 0.5 / dist, 0.1);
          if (rUv < 0.0015) { gl_FragColor = vec4(1.0); return; }
          float aspect = uDepthSize.x / uDepthSize.y;
          float rot = ign(gl_FragCoord.xy) * 6.2831853;
          float r2 = radius * radius;
          float sum = 0.0;
          for (int i = 0; i < MAX_AO; i++) {
            if (i >= uSamples) break;
            float a = (float(i) + 0.5) / float(uSamples);
            float ang = a * 6.2831853 * 7.0 + rot;
            vec2 suv = vUv + vec2(cos(ang) / aspect, sin(ang)) * rUv * a;
            if (suv.x <= 0.0 || suv.x >= 1.0 || suv.y <= 0.0 || suv.y >= 1.0) continue;
            vec3 v = vpos(suv) - P;
            float vv = dot(v, v);
            float falloff = max(0.0, 1.0 - vv / r2);
            sum += falloff * max(0.0, dot(v, N) * inversesqrt(vv + 1e-6) - 0.1);
          }
          float ao = clamp(1.0 - uIntensity * sum / float(uSamples), 0.0, 1.0);
          gl_FragColor = vec4(ao, ao, ao, 1.0);
        }
      `}),this.aoApplyMat=new to({depthTest:!1,depthWrite:!1,uniforms:{...t,tOpaque:{value:null},tAO:{value:this.rtAO.texture},uLowRes:{value:this.halfRes},uStrength:{value:1}},vertexShader:rn,fragmentShader:`
        ${ln}
        ${ys}
        uniform sampler2D tOpaque;
        uniform sampler2D tAO;
        uniform vec2 uLowRes;
        uniform float uStrength;
        varying vec2 vUv;
        void main() {
          float ao = bilateralUpsample(tAO, uLowRes, vUv).r;
          ao = mix(1.0, pow(ao, 1.15), uStrength);
          vec4 opaque = texture2D(tOpaque, vUv);
          gl_FragColor = vec4(opaque.rgb * ao, opaque.a);
        }
      `});let n=[],a=[];for(let s=0;s<Ln;s++)n.push(new C(0,-50,0)),a.push(new N(0,0,0));this.fogMat=new to({depthTest:!1,depthWrite:!1,uniforms:{...t,uCamPos:{value:new C},uShadowMap:{value:this.emptyShadow},uShadowMatrix:{value:new $o},uShadowOn:{value:0},uSunDir:{value:new C(.4,.6,-.5).normalize()},uSunColor:{value:new N(1,1,1)},uAmbient:{value:new N(.02,.03,.04)},uOutdoorFog:{value:new N(.3,.35,.4)},uDensity:{value:.05},uOutdoorDensity:{value:.006},uRoomMin:{value:new C(-5.05,-.52,-4.95)},uRoomMax:{value:new C(5.05,5.4,5.05)},uTankMin:{value:new C(-mt-.02,-.02,-Xe-.02)},uTankMax:{value:new C(mt+.02,je,Xe+.02)},uSteps:{value:40},uTime:{value:0},uLampPos:{value:n},uLampCol:{value:a}},vertexShader:rn,fragmentShader:`
        #include <packing>
        ${ln}
        #define MAX_STEPS 48
        #define LAMPS ${Ln}
        uniform vec3 uCamPos;
        uniform sampler2D uShadowMap;
        uniform mat4 uShadowMatrix;
        uniform float uShadowOn;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uAmbient;
        uniform vec3 uOutdoorFog;
        uniform float uDensity;
        uniform float uOutdoorDensity;
        uniform vec3 uRoomMin;
        uniform vec3 uRoomMax;
        uniform vec3 uTankMin;
        uniform vec3 uTankMax;
        uniform int uSteps;
        uniform float uTime;
        uniform vec3 uLampPos[LAMPS];
        uniform vec3 uLampCol[LAMPS];
        varying vec2 vUv;

        vec2 boxHit(vec3 ro, vec3 rd, vec3 bmin, vec3 bmax) {
          vec3 inv = 1.0 / rd;
          vec3 t0 = (bmin - ro) * inv;
          vec3 t1 = (bmax - ro) * inv;
          vec3 tmin = min(t0, t1);
          vec3 tmax = max(t0, t1);
          return vec2(max(max(tmin.x, tmin.y), tmin.z), min(min(tmax.x, tmax.y), tmax.z));
        }

        float hash3(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float noise3(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x),
                mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
            mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
                mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
        }

        // Slowly drifting dust / humidity: denser near the warm floor, wisps rolling under the roof.
        float density(vec3 p) {
          vec3 wind = vec3(uTime * 0.045, -uTime * 0.012, uTime * 0.028);
          float n = noise3(p * 0.62 + wind) * 0.62 + noise3(p * 1.7 - wind * 1.6) * 0.38;
          float h = exp(-max(p.y + 0.52, 0.0) * 0.17);
          return uDensity * h * (0.38 + 1.24 * n);
        }

        float sunVisibility(vec3 p) {
          if (uShadowOn < 0.5) return 1.0;
          vec4 sc = uShadowMatrix * vec4(p, 1.0);
          vec3 c = sc.xyz / sc.w;
          if (c.x <= 0.001 || c.x >= 0.999 || c.y <= 0.001 || c.y >= 0.999 || c.z >= 1.0) return 1.0;
          float sd = unpackRGBAToDepth(texture2D(uShadowMap, c.xy));
          return step(c.z - 0.0015, sd);
        }

        float hg(float c, float g) {
          float g2 = g * g;
          return (1.0 - g2) / (12.5663706 * pow(max(1e-3, 1.0 + g2 - 2.0 * g * c), 1.5));
        }

        void main() {
          float d = texture2D(tDepth, vUv).x;
          bool sky = d >= 0.99999;
          vec3 farPt = (uInvView * vec4(viewPosFromDepth(vUv, sky ? 0.5 : d), 1.0)).xyz;
          vec3 rd = normalize(farPt - uCamPos);
          float sceneDist = sky ? 40.0 : length(farPt - uCamPos);

          float cosT = dot(rd, uSunDir);
          // Strong forward lobe (shafts blaze when looking toward the sun) + soft side scatter
          float phase = 0.0795775 * 0.3 + hg(cosT, 0.72) * 0.55 + hg(cosT, -0.25) * 0.15;

          vec2 room = boxHit(uCamPos, rd, uRoomMin, uRoomMax);
          float t0 = max(0.0, room.x);
          float t1 = min(sceneDist, room.y);

          vec3 scat = vec3(0.0);
          float T = 1.0;
          if (t1 > t0) {
            if (uSteps > 0) {
              float dt = (t1 - t0) / float(uSteps);
              float j = ign(gl_FragCoord.xy);
              vec3 sunL = uSunColor * phase;
              for (int i = 0; i < MAX_STEPS; i++) {
                if (i >= uSteps) break;
                vec3 p = uCamPos + rd * (t0 + (float(i) + j) * dt);
                if (all(greaterThan(p, uTankMin)) && all(lessThan(p, uTankMax))) continue;
                float s = density(p);
                vec3 Li = sunL * sunVisibility(p) + uAmbient;
                float stepT = exp(-s * dt);
                scat += T * Li * (1.0 - stepT);
                T *= stepT;
              }
            } else {
              float s = uDensity * 0.85;
              float Tr = exp(-s * (t1 - t0));
              scat += (uSunColor * phase * 0.3 + uAmbient) * (1.0 - Tr);
              T *= Tr;
            }

            // Analytic in-scattering around practical lamps (closed-form inverse-square integral)
            float lampT = mix(1.0, T, 0.5);
            for (int k = 0; k < LAMPS; k++) {
              vec3 oc = uLampPos[k] - uCamPos;
              float h = dot(oc, rd);
              float dl = max(length(oc - rd * h), 0.035);
              float a = atan((t1 - h) / dl) - atan((t0 - h) / dl);
              scat += uLampCol[k] * (a / dl) * uDensity * 0.0795775 * lampT;
            }
          }

          // Aerial perspective over the Nile beyond the windows (thicker near the horizon)
          if (room.y > 0.0 && sceneDist > room.y + 0.01) {
            float L = min(sceneDist, 40.0) - max(room.y, 0.0);
            float k = uOutdoorDensity * mix(1.0, 0.08, smoothstep(0.02, 0.45, rd.y));
            float Tr = exp(-k * L);
            scat += T * (uOutdoorFog + uSunColor * phase * 0.08) * (1.0 - Tr);
            T *= Tr;
          }

          gl_FragColor = vec4(scat, T);
        }
      `}),this.compositeMat=new to({depthTest:!1,depthWrite:!1,uniforms:{...t,tScene:{value:null},tFog:{value:this.rtFog.texture},uLowRes:{value:this.halfRes}},vertexShader:rn,fragmentShader:`
        ${ln}
        ${ys}
        uniform sampler2D tScene;
        uniform sampler2D tFog;
        uniform vec2 uLowRes;
        varying vec2 vUv;
        void main() {
          vec4 base = texture2D(tScene, vUv);
          vec4 fog = bilateralUpsample(tFog, uLowRes, vUv);
          gl_FragColor = vec4(base.rgb * fog.a + fog.rgb, base.a);
        }
      `}),this.quad=new F(new _t(2,2),this.aoMat),this.quad.frustumCulled=!1,this.scene.add(this.quad)}get outputTexture(){return this.rtOut.texture}setLight(e){this.light=e}setSize(e,t){this.fullRes.set(e,t);let pr=window.aqProfile,div=Math.max(1,pr.div||4),n=Math.max(2,Math.floor(e/div)),a=Math.max(2,Math.floor(t/div)),useAo=pr.ao>0,useFog=pr.fog>=0;this.halfRes.set(n,a),this.rtAO.setSize(useAo?n:2,useAo?a:2),this.rtFog.setSize(useFog?n:2,useFog?a:2),this.rtOut.setSize(useAo||useFog?e:2,useAo||useFog?t:2),this.aoMat.uniforms.uDepthSize.value.set(e,t)}update(e,t,n,a,s){var i,r;e.updateMatrixWorld();let l=[this.aoMat,this.aoApplyMat,this.fogMat,this.compositeMat];for(let f of l)f.uniforms.uInvProj.value.copy(e.projectionMatrixInverse),f.uniforms.uInvView.value.copy(e.matrixWorld);this.aoMat.uniforms.uProj.value.copy(e.projectionMatrix),this.aoMat.uniforms.uSamples.value=window.aqProfile.ao,this.steps=window.aqProfile.fog;let c=t.dayFactor,d=t.twilightFactor,u=this.fogMat.uniforms;u.uCamPos.value.copy(e.position),u.uSunDir.value.copy(t.sunDir);let h=this.tune,p=(re.lerp(1.17,.75,c)+d*.78)*h.shafts;u.uSunColor.value.copy(t.sunColor).multiplyScalar(p),u.uAmbient.value.setRGB((re.lerp(.007,.066,c)+d*.036)*h.ambient,(re.lerp(.013,.075,c)+d*.018)*h.ambient,(re.lerp(.024,.084,c)+d*.009)*h.ambient),u.uOutdoorFog.value.setRGB(re.lerp(.01,.36,c)+d*.3,re.lerp(.02,.43,c)+d*.14,re.lerp(.04,.52,c)+d*.05),u.uDensity.value=(re.lerp(.053,.036,c)+d*.018)*(1+s*.5)*h.density,u.uOutdoorDensity.value=(re.lerp(.0045,.0028,c)+d*.002)*h.outdoor,this.aoApplyMat.uniforms.uStrength.value=Math.min(1,h.ao),this.aoMat.uniforms.uIntensity.value=1.35*Math.max(1,h.ao),this.aoMat.uniforms.uRadius.value=h.aoRadius,u.uSteps.value=this.steps,u.uTime.value=n;let w=u.uLampPos.value,m=u.uLampCol.value;for(let f=0;f<Ln;f++){let y=t.lamps[f];y?(w[f].copy(y.position),m[f].copy(y.color)):(w[f].set(0,-50,0),m[f].setRGB(0,0,0))}let g=(i=this.light)!=null&&i.castShadow?(r=this.light.shadow.map)==null?void 0:r.texture:void 0;g&&this.light?(u.uShadowMap.value=g,u.uShadowMatrix.value.copy(this.light.shadow.matrix),u.uShadowOn.value=1):(u.uShadowMap.value=this.emptyShadow,u.uShadowOn.value=0)}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}applyAO(e,t,n){return this.aoEnabled?(this.aoMat.uniforms.tDepth.value=t,this.draw(e,this.aoMat,this.rtAO),this.aoApplyMat.uniforms.tDepth.value=t,this.aoApplyMat.uniforms.tOpaque.value=n,this.draw(e,this.aoApplyMat,this.rtOut),this.rtOut.texture):n}renderAtmosphere(e,t,n){var a;(a=this.light)!=null&&a.shadow.map&&(this.fogMat.uniforms.uShadowMap.value=this.light.shadow.map.texture,this.fogMat.uniforms.uShadowMatrix.value.copy(this.light.shadow.matrix),this.fogMat.uniforms.uShadowOn.value=1),this.fogMat.uniforms.tDepth.value=n,this.draw(e,this.fogMat,this.rtFog),this.compositeMat.uniforms.tDepth.value=n,this.compositeMat.uniforms.tScene.value=t,this.draw(e,this.compositeMat,this.rtOut)}dispose(){this.quad.geometry.dispose(),this.aoMat.dispose(),this.aoApplyMat.dispose(),this.fogMat.dispose(),this.compositeMat.dispose(),this.rtAO.dispose(),this.rtFog.dispose(),this.rtOut.dispose(),this.emptyShadow.dispose()}},ea=class{constructor(){Y(this,"scene",new b0),Y(this,"camera",new J0(-1,1,1,-1,0,1)),Y(this,"mesh"),Y(this,"material"),Y(this,"invProj",new $o),Y(this,"invView",new $o),this.material=new to({depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:null},tDepth:{value:null},uInvProjection:{value:new $o},uInvView:{value:new $o},uCameraPos:{value:new C},uBoxMin:{value:new C(-mt,0,-Xe)},uBoxMax:{value:new C(mt,ye,Xe)},uLightDir:{value:new C(.28,.94,.19).normalize()},uAbsorptionColor:{value:new N("#2A8F9A")},uScatterColor:{value:new N("#247A84")},uKeyLightColor:{value:new N("#F4FAFF")},uSigmaExt:{value:.45},uAlbedo:{value:.56},uShaftStrength:{value:.95},uAeratorPower:{value:0},uTime:{value:0},uSteps:{value:24},uLightTheme:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tColor;
        uniform sampler2D tDepth;
        uniform mat4 uInvProjection;
        uniform mat4 uInvView;
        uniform vec3 uCameraPos;
        uniform vec3 uBoxMin;
        uniform vec3 uBoxMax;
        uniform vec3 uLightDir;
        uniform vec3 uAbsorptionColor;
        uniform vec3 uScatterColor;
        uniform vec3 uKeyLightColor;
        uniform float uSigmaExt;
        uniform float uAlbedo;
        uniform float uShaftStrength;
        uniform float uAeratorPower;
        uniform float uTime;
        uniform int uSteps;
        uniform float uLightTheme;

        varying vec2 vUv;

        // Interleaved gradient noise for clean jitter
        float ign(vec2 p) {
          return fract(52.9829189 * fract(0.06711056 * p.x + 0.00583715 * p.y));
        }

        float hash2(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise2(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash2(i);
          float b = hash2(i + vec2(1.0, 0.0));
          float c = hash2(i + vec2(0.0, 1.0));
          float d = hash2(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 3; i++) {
            v += a * noise2(p);
            p = p * 2.05 + vec2(1.7, 9.2);
            a *= 0.5;
          }
          return v;
        }

        vec2 intersectAABB(vec3 ro, vec3 rd, vec3 bmin, vec3 bmax) {
          vec3 invD = 1.0 / rd;
          vec3 t0s = (bmin - ro) * invD;
          vec3 t1s = (bmax - ro) * invD;
          vec3 tsmaller = min(t0s, t1s);
          vec3 tbigger = max(t0s, t1s);
          float tmin = max(max(tsmaller.x, tsmaller.y), tsmaller.z);
          float tmax = min(min(tbigger.x, tbigger.y), tbigger.z);
          return vec2(tmin, tmax);
        }

        float hgPhase(float cosTheta, float g) {
          float g2 = g * g;
          return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
        }

        void main() {
          vec4 baseSample = texture2D(tColor, vUv);
          float depthVal = texture2D(tDepth, vUv).x;

          // Reconstruct world position from depth buffer
          vec4 ndc = vec4(vUv * 2.0 - 1.0, depthVal * 2.0 - 1.0, 1.0);
          vec4 viewPos = uInvProjection * ndc;
          viewPos.xyz /= viewPos.w;
          vec3 worldPos = (uInvView * vec4(viewPos.xyz, 1.0)).xyz;

          vec3 rayVec = worldPos - uCameraPos;
          float sceneDist = length(rayVec);
          vec3 rd = rayVec / max(sceneDist, 1e-5);

          vec2 hit = intersectAABB(uCameraPos, rd, uBoxMin, uBoxMax);
          float tStart = max(0.0, hit.x);
          float tEnd = min(sceneDist, hit.y);

          if (tEnd <= tStart + 1e-4) {
            gl_FragColor = baseSample;
            return;
          }

          float segLen = tEnd - tStart;

          // Per-channel extinction: crystal-clear turquoise-aqua at low NTU so fish, plants & sand are vivid,
          // thickening smoothly into murky olive-brown at high NTU
          vec3 absorbInv = max(vec3(0.24), uAbsorptionColor);
          float clarityScale = mix(0.68, 1.0, smoothstep(0.25, 1.6, uSigmaExt));
          vec3 sigmaRGB = uSigmaExt * clarityScale * (vec3(1.55, 0.85, 0.69) / (0.65 + 0.55 * absorbInv));

          // Low tier: analytic transmittance without volumetric god-ray marching (\xA76.5)
          if (uSteps <= 0) {
            vec3 T = exp(-sigmaRGB * segLen);
            vec3 fogCol = uScatterColor * uAlbedo * mix(0.45, 0.36, uLightTheme);
            vec3 outCol = baseSample.rgb * T + fogCol * (1.0 - T);
            gl_FragColor = vec4(outCol, baseSample.a);
            return;
          }

          // Ray-march volumetric water + underwater god-rays
          float cosTheta = dot(rd, uLightDir);
          float phase = 0.55 + 1.45 * hgPhase(cosTheta, 0.6);
          float jitter = ign(gl_FragCoord.xy + fract(uTime * 0.13) * 17.0);
          float dt = segLen / float(uSteps);

          vec3 transmittance = vec3(1.0);
          vec3 stepT = exp(-sigmaRGB * dt);
          vec3 inscatter = vec3(0.0);

          // Rich aqua ambient scatter (never washed-out grey) + crisp sunlit god-rays
          float ySurf = uBoxMax.y;
          vec3 ambientScatter = uScatterColor * uAlbedo * mix(0.36, 0.28, uLightTheme);

          for (int i = 0; i < 24; i++) {
            if (i >= uSteps) break;
            float t = tStart + (float(i) + jitter) * dt;
            vec3 p = uCameraPos + rd * t;
            float depthBelow = max(0.0, ySurf - p.y);

            // Project p along light direction up to surface plane (\xA76.5)
            vec2 surfUV = p.xz - uLightDir.xz * (depthBelow / max(0.2, uLightDir.y));
            float rippleMod = 0.78 + 0.22 * sin(surfUV.x * 7.5 + surfUV.y * 5.2 + uTime * 2.1 + uAeratorPower * 2.5);
            float n = fbm(surfUV * vec2(3.6, 1.7) + vec2(uTime * 0.045, -uTime * 0.032));
            float shaft = smoothstep(.34, .71, n*rippleMod) * (0.42+0.58*smoothstep(.18,.78,n));

            float lightAtten = exp(-uSigmaExt * depthBelow * 0.78);
            vec3 shaftLight = uKeyLightColor * mix(uScatterColor, vec3(0.16, 0.79, 1.0), 0.52) * shaft * uShaftStrength * lightAtten * phase * mix(1.75, 1.48, uLightTheme);
            vec3 localScatter = (ambientScatter * (0.55 + 0.45 * lightAtten) + shaftLight) * max(0.22, uSigmaExt * clarityScale);


            inscatter += transmittance * localScatter * dt;
            transmittance *= stepT;
          }

          vec3 finalCol = baseSample.rgb * transmittance + inscatter;
          gl_FragColor = vec4(finalCol, baseSample.a);
        }
      `});let e=new _t(2,2);this.mesh=new F(e,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}update(e,t,n,a,s,i=!0){this.invProj.copy(e.projectionMatrixInverse),e.updateMatrixWorld(),this.invView.copy(e.matrixWorld);let r=this.material.uniforms;r.uInvProjection.value.copy(this.invProj),r.uInvView.value.copy(this.invView),r.uCameraPos.value.copy(e.position),r.uAbsorptionColor.value.copy(t.absorptionColor),r.uScatterColor.value.copy(t.scatterColor),r.uKeyLightColor.value.copy(t.keyLightColor),r.uSigmaExt.value=t.sigmaExt,r.uAlbedo.value=t.scatterAlbedo,r.uShaftStrength.value=t.shaftStrength,r.uAeratorPower.value=a/100,r.uTime.value=n,r.uSteps.value=window.aqProfile.water,r.uLightTheme.value=i?1:0}render(e,t,n,a){this.material.uniforms.tColor.value=t,this.material.uniforms.tDepth.value=n,e.setRenderTarget(a),e.render(this.scene,this.camera)}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}},ta=class extends Oa{constructor(e,t,n){super("TwinScenePass",e,t),Y(this,"rtMain"),Y(this,"rtPostVol"),Y(this,"waterVolume",new ea),Y(this,"atmosphere",new Jn),Y(this,"blitScene",new b0),Y(this,"blitCamera",new J0(-1,1,1,-1,0,1)),Y(this,"blitMat"),Y(this,"lensMat"),Y(this,"blitMesh"),Y(this,"resolution",new Qt(1920,1080)),Y(this,"sunWorld",new C),Y(this,"camDir",new C),this.onSceneTexReady=n,this.needsSwap=!1,this.rtMain=this.createMainTarget(2,2),this.rtPostVol=this.createColorTarget(2,2),this.blitMat=new to({depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:null}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          gl_FragColor = texture2D(tMap, vUv);
        }
      `}),this.lensMat=new to({depthTest:!1,depthWrite:!1,uniforms:{tMap:{value:null},tDepth:{value:null},uAspect:{value:16/9},uCA:{value:.0018},uCrisp:{value:0},uPixel:{value:new Qt(1,1)},uSunUv:{value:new Qt(-5,-5)},uSunColor:{value:new N(0,0,0)},uSunOn:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tMap;
        uniform sampler2D tDepth;
        uniform float uAspect;
        uniform float uCA;
        uniform float uCrisp;
        uniform vec2 uPixel;
        uniform vec2 uSunUv;
        uniform vec3 uSunColor;
        uniform float uSunOn;
        varying vec2 vUv;

        float skyAt(vec2 uv) {
          if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
          return step(0.99999, texture2D(tDepth, uv).x);
        }

        void main() {
          vec2 c = vUv - 0.5;
          vec2 ca = c * vec2(uAspect, 1.0);
          float r2 = dot(ca, ca);
          vec2 off = c * uCA * r2 * 2.0;
          vec3 col;
          col.r = texture2D(tMap, vUv - off).r;
          col.g = texture2D(tMap, vUv - off * 0.35).g;
          col.b = texture2D(tMap, vUv + off * 0.55).b;
          if (uCrisp > 0.0) {
            vec3 n = texture2D(tMap, vUv + vec2(0.0, uPixel.y)).rgb, s = texture2D(tMap, vUv - vec2(0.0, uPixel.y)).rgb;
            vec3 e = texture2D(tMap, vUv + vec2(uPixel.x, 0.0)).rgb, w = texture2D(tMap, vUv - vec2(uPixel.x, 0.0)).rgb;
            vec3 lo = min(col, min(min(n, s), min(e, w))), hi = max(col, max(max(n, s), max(e, w)));
            col = clamp(col + (col * 4.0 - n - s - e - w) * uCrisp, lo, hi * 1.06);
          }

          if (uSunOn > 0.001) {
            float vis = 0.0;
            for (int i = 0; i < 9; i++) {
              vec2 o = vec2(float(i - (i / 3) * 3) - 1.0, float(i / 3) - 1.0) * 0.0045;
              vis += skyAt(uSunUv + o * vec2(1.0 / uAspect, 1.0));
            }
            vis = vis / 9.0 * uSunOn;
            if (vis > 0.0) {
              vec2 d = (vUv - uSunUv) * vec2(uAspect, 1.0);
              float dist = length(d);
              float ang = atan(d.y, d.x);
              float glow = exp(-dist * 4.2) * 0.22 + exp(-dist * 18.0) * 0.65 + exp(-dist * 70.0) * 1.4;
              float rays = (pow(abs(sin(ang * 3.0 + 0.4)), 26.0) + 0.6 * pow(abs(sin(ang * 5.0 - 0.9)), 40.0))
                           * exp(-dist * 6.5) * 0.55;
              float streak = exp(-abs(d.y) * 160.0) * exp(-abs(d.x) * 2.6) * 0.42;
              vec3 flare = uSunColor * (glow + rays + streak);

              // Lens ghosts mirrored through the optical centre
              vec2 axis = vec2(0.5) - uSunUv;
              vec3 ghosts = vec3(0.0);
              for (int k = 1; k <= 4; k++) {
                float fk = float(k);
                vec2 gp = uSunUv + axis * (0.45 + fk * 0.42);
                float gd = length((vUv - gp) * vec2(uAspect, 1.0));
                float size = 0.018 + 0.022 * fk;
                float ring = smoothstep(size, size * 0.72, gd) * (0.35 + 0.65 * smoothstep(size * 0.4, size, gd));
                vec3 tint = fk == 1.0 ? vec3(0.35, 0.55, 1.0) : fk == 2.0 ? vec3(1.0, 0.7, 0.35)
                          : fk == 3.0 ? vec3(0.45, 1.0, 0.75) : vec3(0.9, 0.45, 0.85);
                ghosts += tint * ring * 0.045;
              }
              col += (flare + ghosts * length(uSunColor)) * vis;
            }
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.blitMesh=new F(new _t(2,2),this.blitMat),this.blitMesh.frustumCulled=!1,this.blitScene.add(this.blitMesh),this.onSceneTexReady(this.atmosphere.outputTexture,this.resolution)}createMainTarget(e,t){let n=new Ta(e,t);return n.type=xa,n.format=Ma,new p0(e,t,{type:h0,minFilter:Ro,magFilter:Ro,depthBuffer:!0,stencilBuffer:!1,depthTexture:n})}createColorTarget(e,t){return new p0(e,t,{type:h0,minFilter:Ro,magFilter:Ro,depthBuffer:!1,stencilBuffer:!1})}updateVolume(e,t,n,a,s=!0){this.waterVolume.update(this.camera,e,t,n,a,s)}updateAtmosphere(e,t,n,a){let s=this.camera;this.atmosphere.update(s,e,t,n,a);let i=this.lensMat.uniforms;i.uCrisp.value=window.aqProfile.crisp;i.uPixel.value.set(1/this.resolution.x,1/this.resolution.y);i.uAspect.value=s.aspect,s.getWorldDirection(this.camDir);let r=this.camDir.dot(e.sunDir);this.sunWorld.copy(s.position).addScaledVector(e.sunDir,30).project(s);let l=this.sunWorld.x*.5+.5,c=this.sunWorld.y*.5+.5;i.uSunUv.value.set(l,c);let d=r>0?re.smoothstep(Math.max(Math.abs(l-.5),Math.abs(c-.5)),.62,.48):0,u=(.06+.04*e.dayFactor+.22*e.twilightFactor)*d;i.uSunOn.value=u>5e-4?1:0,i.uSunColor.value.copy(e.sunColor).multiplyScalar(u)}setSize(e,t){let n=Math.max(2,Math.floor(e)),a=Math.max(2,Math.floor(t));this.resolution.set(n,a),this.rtMain.setSize(n,a),this.rtPostVol.setSize(n,a),this.atmosphere.setSize(n,a);let st=window.aqProfile.fog>=0?this.atmosphere.outputTexture:this.rtPostVol.texture;this._sceneTex=st,this.onSceneTexReady(st,this.resolution)}render(e,t,n){let a=e.autoClear,s=this.camera,i=this.rtMain.depthTexture,pr=window.aqProfile;s.layers.set(Fe),e.setRenderTarget(this.rtMain),e.autoClear=!0,e.clear(!0,!0,!1),e.render(this.scene,s),e.autoClear=!1,this.atmosphere.aoEnabled=pr.ao>0;let r=this.atmosphere.applyAO(e,i,this.rtMain.texture);this.waterVolume.render(e,r,i,this.rtPostVol);let st;pr.fog>=0?(this.atmosphere.renderAtmosphere(e,this.rtPostVol.texture,i),st=this.atmosphere.outputTexture):st=this.rtPostVol.texture;this._sceneTex!==st&&(this._sceneTex=st,this.onSceneTexReady(st,this.resolution)),this.blitMesh.material=this.blitMat,this.blitMat.uniforms.tMap.value=st,e.setRenderTarget(this.rtMain),e.render(this.blitScene,this.blitCamera);let l=this.scene.background;this.scene.background=null,s.layers.set(z0),e.setRenderTarget(this.rtMain),e.render(this.scene,s),this.scene.background=l,s.layers.enableAll(),pr.lens?(this.blitMesh.material=this.lensMat,this.lensMat.uniforms.tMap.value=this.rtMain.texture,this.lensMat.uniforms.tDepth.value=i):(this.blitMesh.material=this.blitMat,this.blitMat.uniforms.tMap.value=this.rtMain.texture),e.setRenderTarget(this.renderToScreen?null:t),e.render(this.blitScene,this.blitCamera),this.blitMesh.material=this.blitMat,e.autoClear=a}dispose(){var e;super.dispose(),(e=this.rtMain.depthTexture)==null||e.dispose(),this.rtMain.dispose(),this.rtPostVol.dispose(),this.waterVolume.dispose(),this.atmosphere.dispose(),this.blitMesh.geometry.dispose(),this.blitMat.dispose(),this.lensMat.dispose()}},ar=`
  uniform vec3 uShadowTint;
  uniform vec3 uHighlightTint;
  uniform vec3 uWhiteBalance;
  uniform float uSplit;
  uniform float uCurve;
  uniform float uVibrance;
  uniform float uLift;

  vec3 toGamma(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }
  vec3 toLinear(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 g = toGamma(inputColor.rgb * uWhiteBalance);
    float l = dot(g, vec3(0.2126, 0.7152, 0.0722));

    // Split toning: teal-blue into the shadows, warm amber into the highlights
    float sh = 1.0 - smoothstep(0.0, 0.5, l);
    float hi = smoothstep(0.45, 1.0, l);
    g += (uShadowTint * sh + uHighlightTint * hi) * uSplit;

    // Filmic S-curve (keeps mid-grey anchored)
    vec3 s = g * g * (3.0 - 2.0 * g);
    g = mix(g, s, uCurve);

    // Vibrance: boost low-saturation colours more than saturated ones
    float mx = max(g.r, max(g.g, g.b));
    float mn = min(g.r, min(g.g, g.b));
    float sat = mx - mn;
    float luma = dot(g, vec3(0.2126, 0.7152, 0.0722));
    g = mix(vec3(luma), g, 1.0 + uVibrance * (1.0 - sat));

    // Lifted film blacks
    g = g * (1.0 - uLift) + uLift;

    outputColor = vec4(toLinear(clamp(g, 0.0, 1.0)), inputColor.a);
  }
`,oa=class extends Wa{constructor(){super("CinematicGradeEffect",ar,{blendFunction:kn.NORMAL,uniforms:new Map([["uShadowTint",new e0(new C(-.012,.006,.022))],["uHighlightTint",new e0(new C(.03,.012,-.02))],["uWhiteBalance",new e0(new C(1,1,1))],["uSplit",new e0(1)],["uCurve",new e0(.28)],["uVibrance",new e0(.16)],["uLift",new e0(.012)]])})}setMood(e,t){let n=this.uniforms,a=1-e,s=t;n.get("uShadowTint").value.set(-.01-.01*s-.006*a,.006+.004*s,.016+.014*s+.012*a),n.get("uHighlightTint").value.set(.02+.03*s+.01*a,.01+.01*s,-.012-.022*s-.006*a),n.get("uWhiteBalance").value.set(1+.03*s,1,1-.03*s+.02*a),n.get("uCurve").value=.22+.12*s+.1*a,n.get("uVibrance").value=.12+.12*s,n.get("uLift").value=.008+.01*a}};function sr(o,e,t,n){let a=o.clientWidth||window.innerWidth,s=o.clientHeight||window.innerHeight,i=new za({antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance",stencil:!1});i.setPixelRatio(window.aqProfile.ratio(a,s)),i.setSize(a,s),i.outputColorSpace=po,i.toneMapping=ya,i.toneMappingExposure=.83,i.info.autoReset=!1,i.shadowMap.enabled=(window.aqProfile.shadow||0)>0,i.shadowMap.autoUpdate=!1,i.shadowMap.type=wa,o.appendChild(i.domElement);let r=new Va;r.setSize(a,s),r.domElement.style.position="absolute",r.domElement.style.top="0",r.domElement.style.left="0",r.domElement.style.pointerEvents="none",r.domElement.style.clipPath="inset(48px 0 0 0)",o.appendChild(r.domElement);let l=new $a(i,{frameBufferType:h0}),c=new ta(e,t,n);l.addPass(c);let d=null,bp=null,u=null,sp=null,lt=!0,h=new Ka({darkness:.3,offset:.36}),p=new Ya({blendFunction:kn.SOFT_LIGHT,premultiply:!0});p.blendMode.opacity.value=.035;let w=new Xa({mode:qa.NEUTRAL}),m=new oa,g=new Ga(t,h,w,m,p);l.addPass(g);l.autoRenderToScreen=!1;function syncPasses(){let pr=window.aqProfile,ub=!!pr.bloom,us=!!pr.smaa;ub&&!bp&&(d=new Ha({mipmapBlur:!0,luminanceThreshold:.98,luminanceSmoothing:.32,intensity:lt?.32:.62,radius:.78}),bp=new Ga(t,d),l.addPass(bp,1));bp&&(bp.enabled=ub,bp.renderToScreen=!1);us&&!sp&&(u=new ja,sp=new Ga(t,u),l.addPass(sp));sp&&(sp.enabled=us,sp.renderToScreen=us);g.renderToScreen=!us;c.renderToScreen=!1}syncPasses();let f=new Qt,aqShadow=0;return i.getDrawingBufferSize(f),l.setSize(a,s),c.setSize(f.x,f.y),{renderer:i,labelRenderer:r,composer:l,twinPass:c,get bloom(){return d},toneMapping:w,grade:m,setMood(y,b){m.setMood(y,b)},resize(y,b){let M=window.aqProfile.ratio(y,b);M!==i.getPixelRatio()&&i.setPixelRatio(M);aqShadow=0;this._lw===y&&this._lh===b&&this._lpr===M||(this._lw=y,this._lh=b,this._lpr=M,i.setSize(y,b),r.setSize(y,b),l.setSize(y,b),i.getDrawingBufferSize(f),c.setSize(f.x,f.y))},setQuality(y){syncPasses();let pr=window.aqProfile,size=pr.shadow||0,ws=size>0;if(i.shadowMap.enabled!==ws){i.shadowMap.enabled=ws;e.traverse(o2=>{if(!o2.isMesh&&!o2.isInstancedMesh)return;let ms=Array.isArray(o2.material)?o2.material:[o2.material];for(let mt2 of ms)mt2&&!mt2.isShaderMaterial&&(mt2.needsUpdate=!0)})}ws&&e.traverse(light=>{if(!light.isDirectionalLight||!light.castShadow||light.shadow.mapSize.x===size)return;let sh=light.shadow;sh.map?.dispose(),sh.map=null,sh.mapSize.set(size,size),sh.needsUpdate=!0});aqShadow=0;let M=i.getSize(new Qt),b=pr.ratio(M.x,M.y),qk=[pr.div,pr.ao>0?1:0,pr.fog>=0?1:0].join(":");if(i.getPixelRatio()===b&&this._qk===qk)return;this._qk=qk,this._lpr=b,i.setPixelRatio(b),l.setSize(M.x,M.y),i.getDrawingBufferSize(f),c.setSize(f.x,f.y)},setTheme(y){lt=y,d&&(d.intensity=y?.32:.62),h.darkness=y?.28:.42},render(){i.shadowMap.needsUpdate=i.shadowMap.enabled&&aqShadow++%Math.max(1,window.aqProfile.sun||1)===0;i.info.reset(),e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1;try{l.render(),r.render(e,t)}finally{e.matrixWorldAutoUpdate=!0}},dispose(){i.domElement.remove(),r.domElement.remove(),l.dispose(),i.dispose(),i.forceContextLoss()}}}var ir="./assets/driftwood-C6BsTXno.webp",rr="./assets/gneiss-B29lXED-.webp",$0=Math.PI*2,n0=(co-.012)/2,Zo=(no-.012)/2,Co=re.clamp,lr=new Pn;function bs(o){let e=lr.load(o);return e.colorSpace=po,e.wrapS=xn,e.wrapT=xn,e.anisotropy=8,e}function E0(o){return()=>(o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296)}function pn(o,e,t,n,a,s){let i=(o-t)/a,r=(e-n)/s;return Math.exp(-i*i-r*r)}function Ds(o,e){return Math.sin(42*e+4.2*o+1.55*Math.sin(3.8*o+1.25*e)+.72*Math.sin(7.1*o-1.8*e))*.72+Math.sin(24*o-11*e+1.1*Math.cos(4.5*e))*.28}function Nt(o,e){let t=pn(o,e,-.86,-.25,.71,.42),n=pn(o,e,1.01,-.34,.52,.35),a=Math.max(0,(-e-.15)/Zo)*.022;return .03+.102*t+.074*n+a+.0065*Math.sin(3.9*o-1.1*e)+.0044*Ds(o,e)+.0026*Math.sin(13.5*o+7.8*e)}function _s(o,e,t){let n=Nt(o+.015,e)-Nt(o-.015,e),a=Nt(o,e+.015)-Nt(o,e-.015);return t.set(-n,2*.015,-a).normalize()}var mn=[[-1.12,-.3,.27,.24,.23,.26],[-.84,-.38,.31,.2,.22,-.45],[-.93,-.05,.23,.135,.145,.32],[-.62,-.14,.175,.12,.15,.9],[-1.3,.07,.16,.105,.13,1.38],[-.37,-.23,.17,.088,.12,.22],[-.18,-.28,.105,.062,.09,-.8],[.99,-.35,.265,.145,.155,-.5],[1.22,-.47,.21,.165,.165,.3],[.76,-.24,.185,.112,.125,-.25],[.66,-.1,.105,.068,.078,.72],[1.15,-.08,.125,.072,.095,-.36],[-.52,.32,.095,.048,.072,.54],[.06,.38,.102,.052,.068,.84],[.18,.4,.058,.035,.044,-.7]],cr=[[-1.2,-.26,.22],[-.02,.12,.14],[.2,.15,.11],[-1.5,.07,.13],[-1.06,.3,.15],[-1.29,.36,.12],[-.27,.32,.12],[1.24,-.35,.16],[1.02,-.09,.11]];function dr(){let o=E0(20911),e=512,t=new Uint8Array(e*e*4),n=new Uint8Array(e*e*4);for(let i=0;i<e;i++){let r=i/e*$0;for(let l=0;l<e;l++){let c=l/e*$0,d=(i*e+l)*4,u=.5+.26*Math.sin(r*6+.7*Math.sin(c*2))+.15*Math.cos(c*5-r*3)+.09*Math.sin(r*14+c*4),h=o(),p=o(),w=196+44*h+18*(u-.5),m=1.02,g=.98,f=.9;p<.055?(w-=80,m=.92,g=.93,f=.95):p>.952?(w+=36,m=1.03,g=1.01,f=.97):p<.17&&(m=1.06,g=.95,f=.82),t[d]=Co(Math.round(w*m),0,255),t[d+1]=Co(Math.round(w*g),0,255),t[d+2]=Co(Math.round(w*f),0,255),t[d+3]=255;let y=Co(Math.round(128+(u-.5)*98+(h-.5)*74),0,255);n[d]=y,n[d+1]=y,n[d+2]=y,n[d+3]=255}}let a=new x0(t,e,e);a.colorSpace=po,a.wrapS=a.wrapT=u0,a.magFilter=Ro,a.minFilter=y0,a.generateMipmaps=!0,a.anisotropy=8,a.repeat.set(16,8),a.needsUpdate=!0;let s=new x0(n,e,e);return s.wrapS=s.wrapT=u0,s.magFilter=Ro,s.minFilter=y0,s.generateMipmaps=!0,s.anisotropy=8,s.repeat.set(16,8),s.needsUpdate=!0,{colorMap:a,bumpMap:s}}function ur(){let o=new _t(n0*2,Zo*2,168,100);o.rotateX(-Math.PI/2);let e=o.getAttribute("position"),t=new Float32Array(e.count*3),n=new N("#efe1be"),a=new N("#b49c70"),s=new N("#8f7e5c"),i=new N("#564d38"),r=new N;for(let l=0;l<e.count;l++){let c=e.getX(l),d=e.getZ(l),u=Nt(c,d);e.setY(l,u);let h=.04+.2*Math.cos(c*2.3+.35)-.12*c,p=re.smoothstep(Math.abs(d-h),.06,.64),w=Ds(c,d);r.copy(n).lerp(a,Co(p*.74+.1*(1+w),0,1)),u>.075&&r.lerp(s,Co((u-.075)*4.2,0,.38));let m=0;for(let[g,f,y,,b]of mn)m=Math.max(m,pn(c,d,g,f,y*1.24,b*1.24));for(let[g,f,y]of cr)m=Math.max(m,pn(c,d,g,f,y,y)*.85);r.lerp(i,Co(m*.78,0,.82)),t[l*3]=r.r,t[l*3+1]=r.g,t[l*3+2]=r.b}return o.setAttribute("color",new Dt(t,3)),o.computeVertexNormals(),o}function hr(){let o=[],e=[],t=[],n=[],a=[{frac:0,col:new N("#261f1a")},{frac:.22,col:new N("#473326")},{frac:.46,col:new N("#5b4d3b")},{frac:.7,col:new N("#887758")},{frac:.88,col:new N("#b4a179")},{frac:1,col:new N("#dfd0aa")}],s=a.length,i=[[-n0,Zo],[n0,Zo],[n0,-Zo],[-n0,-Zo],[-n0,Zo]],r=new N,l=new N("#3a352d"),c=new N("#e8dec3");for(let u=0;u<4;u++){let[h,p]=i[u],[w,m]=i[u+1],g=u%2===0?168:100,f=o.length/3;for(let y=0;y<=g;y++){let b=y/g,M=h+b*(w-h),S=p+b*(m-p),P=Nt(M,S),T=.0032*Math.sin(M*9.5+S*8.2+u*1.7);for(let A=0;A<s;A++){let k=a[A],E=A>0&&A<s-1?T*Math.sin(A*1.4+y*.22):0,L=A===0?5e-4:Co(P*k.frac+E,.001,P),I=.9+.1*Math.sin(y*4.3+A*2.9+u);r.copy(k.col).multiplyScalar(I);let V=Math.sin(y*11.7+A*7.1+u*3.3);if(A===2&&V>.86&&r.lerp(l,.55),A===3&&V<-.88&&r.lerp(c,.45),o.push(M,L,S),e.push(r.r,r.g,r.b),t.push(b*(u%2===0?8:4),k.frac),y>0&&A>0){let O=f+y*s+A,B=O-s;n.push(B-1,O-1,O,B-1,O,B)}}}}let d=new jo;return d.setAttribute("position",new jt(o,3)),d.setAttribute("color",new jt(e,3)),d.setAttribute("uv",new jt(t,2)),d.setIndex(n),d.computeVertexNormals(),d}function pr(o,e,t,n,a,s,i,r){let l=new Vt(1,32,22),c=l.getAttribute("position"),d=l.getAttribute("uv"),u=new Float32Array(c.count*3),h=new N("#8d9690"),p=new N("#e4ddd0"),w=new N("#faf5ea"),m=new N("#78a258"),g=new N("#636b65"),f=new N;for(let y=0;y<c.count;y++){let b=c.getX(y),M=c.getY(y),S=c.getZ(y),P=Math.sin(2.9*b+3.5*S+1.9*M+o),T=Math.cos(4.6*b-2.7*M+3.2*S-o*.7)*.045,A=M*6+.88*b-.52*S+.34*P+o,k=.5+.5*Math.sin(A*4.4+Math.sin(S*8.5+o)),E=.93+.11*P+.058*Math.sin(A*2.3)+T,L=Math.sign(M)*Math.pow(Math.abs(M),.72)+b*.17-S*.11,I=(b*E+M*.11)*e,V=L*E*t,O=S*E*n;c.setXYZ(y,I,V,O);let B=I*2.35+V*.85+o*.37,j=O*2.35-V*.95+o*.21;d.setXY(y,B,j),f.copy(h).lerp(p,Co(.32+.48*k+.12*P,0,1));let ae=Math.exp(-Math.pow((Math.sin(A*2.3)+.46)*5.5,2));if(f.lerp(w,.58*ae),M<-.15)f.lerp(g,Co((-M-.15)*.85,0,.55));else if(M>.2){let he=Co((M-.2)*(.65+.24*P),0,.7);f.lerp(m,he)}u[y*3]=f.r,u[y*3+1]=f.g,u[y*3+2]=f.b}return l.setAttribute("color",new Dt(u,3)),l.rotateY(a),l.translate(s,i,r),l.computeVertexNormals(),l}var mr=[[.092,[-1.22,.12,-.27],[-.96,.24,-.26],[-.68,.39,-.29],[-.43,.46,-.29],[-.16,.52,-.37],[.04,.66,-.4],[.22,.68,-.43]],[.056,[-.84,.31,-.28],[-.67,.28,-.13],[-.48,.24,-.08],[-.29,.13,.06],[-.02,.048,.12],[.2,.028,.15]],[.04,[-.57,.43,-.29],[-.45,.57,-.35],[-.39,.69,-.34],[-.23,.78,-.38]],[.024,[-.43,.61,-.35],[-.48,.71,-.38],[-.48,.77,-.45]],[.026,[-.29,.49,-.33],[-.21,.48,-.19],[-.02,.55,-.12],[.12,.53,-.08]],[.016,[-.01,.55,-.12],[.04,.61,-.11],[.09,.65,-.13]],[.017,[.02,.64,-.4],[.12,.75,-.49],[.19,.78,-.5]],[.046,[-1.06,.2,-.26],[-1.19,.19,-.13],[-1.28,.14,0],[-1.41,.07,.08],[-1.52,.03,.07]],[.074,[-.84,.3,-.26],[-.86,.27,-.09],[-.97,.19,.05],[-.96,.12,.14],[-1.06,.036,.28]],[.028,[-.97,.17,.07],[-1.12,.13,.13],[-1.24,.068,.27],[-1.29,.03,.35]],[.031,[-.48,.24,-.08],[-.44,.16,.11],[-.34,.078,.21],[-.27,.03,.32]],[.022,[-.26,.13,.07],[-.14,.1,.02],[.04,.042,-.05]],[.018,[-.68,.39,-.29],[-.75,.49,-.37],[-.84,.56,-.42]],[.042,[1.26,.105,-.36],[1.13,.2,-.34],[.95,.26,-.28],[.79,.31,-.21],[.66,.38,-.23]],[.021,[.98,.25,-.29],[.91,.33,-.34],[.87,.44,-.35]],[.019,[1.18,.16,-.34],[1.14,.12,-.16],[1.02,.065,-.09]]];function fr(o,e,t){let n=new Xt(e.map(M=>new C(...M))),a=Math.max(14,Math.ceil(n.getLength()*44)),s=o>.04?28:14,i=n.computeFrenetFrames(a,!1),r=[],l=[],c=[],d=[],u=new N("#b5aa95"),h=new N("#fae8c6"),p=new N("#82a467"),w=n.getLength()/.44,m=new N,g=new C,f=new C,y=new C;for(let M=0;M<=a;M++){let S=M/a;n.getPointAt(S,f);let P=1+.12*Math.exp(-Math.pow((S-.38)*7.5,2)),T=o*P*(.048+.952*Math.pow(1-S,.68));for(let A=0;A<=s;A++){let k=$0*A/s,E=Math.sin(k*5+1.7*Math.sin(S*6+t)+1.8*S)*.52+Math.cos(k*9-3.3*S+t)*.28+Math.sin(k*13+S*3.4)*.2,L=T*(1+.24*E);if(y.copy(i.normals[M]).multiplyScalar(Math.cos(k)*L*1.15).addScaledVector(i.binormals[M],Math.sin(k)*L),g.copy(f).add(y),r.push(g.x,g.y,g.z),d.push(S*w+t*.23,A/s+.048*Math.sin(S*5+t)),m.copy(u).lerp(h,Co(.42+.38*E+.16*Math.cos(k+S*5)+.28*Math.pow(S,4),0,1)),o>.032&&y.y>T*.32){let I=Co((y.y/Math.max(.001,T)-.32)*.58*(.6+.4*Math.sin(S*9+t)),0,.52);m.lerp(p,I)}if(l.push(m.r,m.g,m.b),M<a&&A<s){let I=M*(s+1)+A,V=I+s+1;c.push(I,I+1,V,I+1,V+1,V)}}}let b=new jo;return b.setAttribute("uv",new jt(d,2)),b.setAttribute("position",new jt(r,3)),b.setAttribute("color",new jt(l,3)),b.setIndex(c),b.computeVertexNormals(),b}function na(o){let e=Uo(o,!1);if(o.forEach(t=>t.dispose()),!e)throw new Error("Failed to merge riverbed BufferGeometries");return e}function vr(o){let e=E0(39492),t=new Q0(1,1),n=t.getAttribute("position");for(let c=0;c<n.count;c++){let d=n.getX(c),u=n.getY(c),h=n.getZ(c),p=.88+.16*Math.sin(d*5.1+h*4.3+u*3.7);n.setXYZ(c,d*p*1.12,u*p*.62,h*p)}t.computeVertexNormals();let a=new Te({roughness:.82,metalness:.04});Io(a,o,"river-gravel");let s=1650,i=new io(t,a,s);i.layers.set(Fe);let r=new mo,l=["#9b896d","#786f5d","#bdb094","#505b55","#a6886a","#dcd0b4","#7a7960","#645c4f"].map(c=>new N(c));for(let c=0;c<s;c++){let d=mn[c%mn.length],u=e()*$0,h=.76+Math.pow(e(),1.75)*1.7,p=d[0]+Math.cos(u)*d[2]*h,w=d[1]+Math.sin(u)*d[4]*h;c%4===0&&(p=(e()-.5)*(co-.1),w=(e()-.5)*(no-.1)),p=Co(p,-n0+.045,n0-.045),w=Co(w,-Zo+.045,Zo-.045);let m=.0035+.025*Math.pow(e(),2.25);r.position.set(p,Nt(p,w)+m*.18,w),r.rotation.set((e()-.5)*.42,u,(e()-.5)*.42),r.scale.set(m*(.85+e()*.62),m*(.48+e()*.42),m*(.88+e()*.35)),r.updateMatrix(),i.setMatrixAt(c,r.matrix),i.setColorAt(c,l[Math.floor(e()*l.length)])}return i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0),i.castShadow=!0,i.receiveShadow=!0,i.name="Sorted Nile gravel and cobbles",i}function gr(){let o=[];function e(u,h,p){let w=u.getAttribute("position");u.getAttribute("uv")||u.setAttribute("uv",new Dt(new Float32Array(w.count*2),2));let m=new N(h),g=p?new N(p):m,f=new N,y=new Float32Array(w.count*3);for(let b=0;b<w.count;b++){let M=p?.5+.5*Math.sin(w.getX(b)*520+w.getY(b)*440):0;f.copy(m).lerp(g,M*.68),y[b*3]=f.r,y[b*3+1]=f.g,y[b*3+2]=f.b}u.setAttribute("color",new Dt(y,3)),o.push(u)}let t=new Vt(1,22,14);t.scale(.0145,.0125,.0105),t.translate(-.0015,.0125,8e-4),e(t,"#a86c3d","#3d2718");let n=Array.from({length:44},(u,h)=>{let p=h/43,w=p*$0*2.45,m=.0012+Math.pow(p,1.38)*.0112,g=.0085-p*.0065;return new C(-.002+Math.cos(w)*m,.0132+Math.sin(w)*m*.88,g)}),a=new Xt(n),s=new Jt(a,42,.0022,7,!1),i=s.getAttribute("position"),r=new C,l=new C;for(let u=0;u<i.count;u++){let h=Math.min(1,Math.floor(u/8)/42);a.getPoint(h,r),l.fromBufferAttribute(i,u).sub(r).multiplyScalar(.28+.95*h).add(r),i.setXYZ(u,l.x,l.y,l.z)}s.computeVertexNormals(),e(s,"#8a5630","#452c1b");let c=new Vt(1,14,10);c.scale(.019,.0042,.0075),c.translate(.0025,.0032,0),e(c,"#8d7750");let d=new Vt(1,10,8);d.scale(.0065,.0045,.0052),d.translate(.014,.0055,0),e(d,"#7c6744");for(let u of[-1,1]){let h=[new C(.015,.006,.0025*u),new C(.023,.0105,.006*u),new C(.029,.0145,.0098*u)];e(new Jt(new Xt(h),9,62e-5,5,!1),"#9c825a")}return na(o)}function wr(o,e,t){let n=new Bt;n.name="Alluvial channel",o.add(n);let{colorMap:a,bumpMap:s}=dr(),i=bs(ir),r=bs(rr),l={value:0},c={value:0},d={value:0},u=new Te({vertexColors:!0,map:a,bumpMap:s,bumpScale:.0048,roughness:.93,metalness:.02});Io(u,t,"channel-sand");let h=new F(ur(),u);h.receiveShadow=!0,h.layers.set(Fe);let p=new Te({vertexColors:!0,bumpMap:s,bumpScale:.003,roughness:.95,metalness:.01}),w=new F(hr(),p);w.receiveShadow=!0,w.layers.set(Fe);let m=j=>{j.onBeforeCompile=ae=>{ae.uniforms.uWinterCool=l,ae.uniforms.uAutumnWarm=c,ae.fragmentShader=ae.fragmentShader.replace("#include <common>",`#include <common>
uniform float uWinterCool;
uniform float uAutumnWarm;`).replace("#include <color_fragment>",`#include <color_fragment>
float greenDom = max(0.0, diffuseColor.g - max(diffuseColor.r, diffuseColor.b) * 0.92);
if (greenDom > 0.005) {
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.84, 0.96, 1.08), uWinterCool * 0.65);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.18, 1.02, 0.80), uAutumnWarm * 0.60);
}`)}},g=na(mn.map(([j,ae,he,ie,Ke,D],_)=>{let se=Nt(j,ae)+ie*.34;return he>.11&&e.push({center:new C(j,se+ie*.1,ae),radius:Math.max(he*.88,ie*1.05)}),pr(_*2.39+.7,he,ie,Ke,D,j,se,ae)})),f=new Te({vertexColors:!0,map:r,bumpMap:r,bumpScale:.0115,roughness:.84,metalness:.04,envMapIntensity:.48});m(f),Io(f,t,"river-stone");let y=new F(g,f);y.castShadow=!0,y.receiveShadow=!0,y.layers.set(Fe);let b=na(mr.map(([j,...ae],he)=>fr(j,ae,he))),M=new Te({vertexColors:!0,map:i,bumpMap:i,bumpScale:.0088,roughness:.82,metalness:.02,envMapIntensity:.38});m(M),Io(M,t,"river-driftwood");let S=new F(b,M);S.castShadow=!0,S.receiveShadow=!0,S.layers.set(Fe),e.push({center:new C(-.72,.32,-.25),radius:.19},{center:new C(-.43,.48,-.28),radius:.15},{center:new C(-.15,.58,-.35),radius:.13},{center:new C(.05,.67,-.41),radius:.08},{center:new C(.96,.27,-.28),radius:.14});let P=vr(t),T=[{mode:"sand",cx:-.66,cz:.42,rx:.065,rz:.038,rockY:0,rockR:0,speed:.019,phase:.4,scale:1.1,tint:new N("#f0d8b8")},{mode:"sand",cx:.46,cz:.45,rx:.078,rz:.045,rockY:0,rockR:0,speed:.016,phase:2.1,scale:1.22,tint:new N("#e6c38e")},{mode:"sand",cx:.82,cz:.18,rx:.052,rz:.036,rockY:0,rockR:0,speed:.021,phase:3.7,scale:.96,tint:new N("#d9b48f")},{mode:"sand",cx:-1.14,cz:.44,rx:.056,rz:.048,rockY:0,rockR:0,speed:.017,phase:5,scale:1.14,tint:new N("#ebd0a9")},{mode:"sand",cx:-.24,cz:.18,rx:.068,rz:.042,rockY:0,rockR:0,speed:.016,phase:1.3,scale:1.08,tint:new N("#f5dfc0")},{mode:"sand",cx:1.18,cz:.34,rx:.048,rz:.035,rockY:0,rockR:0,speed:.02,phase:4.4,scale:.94,tint:new N("#dec09a")},{mode:"rock",cx:-.62,cz:-.14,rx:.072,rz:.055,rockY:Nt(-.62,-.14)+.12*.34,rockR:.118,speed:.024,phase:1.7,scale:1.06,tint:new N("#f4e0c2")},{mode:"rock",cx:-.84,cz:-.38,rx:.11,rz:.08,rockY:Nt(-.84,-.38)+.2*.34,rockR:.188,speed:.022,phase:.9,scale:1.05,tint:new N("#f2dec0")},{mode:"rock",cx:.99,cz:-.35,rx:.095,rz:.065,rockY:Nt(.99,-.35)+.145*.34,rockR:.142,speed:.02,phase:2.8,scale:.98,tint:new N("#e8c896")},{mode:"rock",cx:-.93,cz:-.05,rx:.08,rz:.055,rockY:Nt(-.93,-.05)+.135*.34,rockR:.132,speed:.022,phase:4.9,scale:.96,tint:new N("#eed3ad")}],A=new Te({vertexColors:!0,roughness:.48,metalness:.04});A.onBeforeCompile=j=>{j.uniforms.uSnailTime=d,j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
uniform float uSnailTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if (position.x > 0.015) {
  float feelT = clamp((position.x - 0.015) / 0.014, 0.0, 1.0);
  float snSeed = instanceMatrix[3].x * 17.0 + instanceMatrix[3].z * 29.0;
  float sideSign = sign(position.z + 0.0001);
  transformed.z += sin(uSnailTime * 3.4 + snSeed + sideSign * 1.1) * 0.0022 * feelT * feelT;
  transformed.y += cos(uSnailTime * 2.6 + snSeed * 1.3 + sideSign * 0.8) * 0.0016 * feelT * feelT;
}`)},Io(A,t,"river-snails");let k=new io(gr(),A,T.length);k.instanceMatrix.setUsage(Oo),k.frustumCulled=!1,k.castShadow=!0,k.receiveShadow=!0,k.layers.set(Fe);for(let j=0;j<T.length;j++)k.setColorAt(j,T[j].tint);k.instanceColor&&(k.instanceColor.needsUpdate=!0);let E=new mo,L=new C,I=new C,V=new C,O=new $o;function B(j,ae=0,he=0){d.value=j,l.value+=(ae-l.value)*.08,c.value+=(he-c.value)*.08;let ie=1-ae*.3;for(let Ke=0;Ke<T.length;Ke++){let D=T[Ke],_=j*D.speed*ie+.12*Math.sin(j*.35+D.phase)+D.phase,se=D.cx+D.rx*Math.cos(_),R=D.cz+D.rz*Math.sin(_+.25*Math.sin(_)),pe=-D.rx*Math.sin(_),oe=D.rz*Math.cos(_);if(D.mode==="sand"){let we=Nt(se,R)+8e-4;_s(se,R,L),E.position.set(se,we,R)}else{let we=(se-D.cx)/(D.rx*1.45),Z=(R-D.cz)/(D.rz*1.45),U=Math.sqrt(Math.max(.15,1-we*we*.55-Z*Z*.55)),G=D.rockY+D.rockR*U;L.set(we*.45,U,Z*.45).normalize(),E.position.set(se,G,R)}I.set(pe,0,oe).normalize(),V.crossVectors(L,I).normalize(),I.crossVectors(V,L).normalize(),O.makeBasis(I,L,V),E.quaternion.setFromRotationMatrix(O),E.scale.setScalar(D.scale),E.updateMatrix(),k.setMatrixAt(Ke,E.matrix)}k.instanceMatrix.needsUpdate=!0}return B(0,0,0),n.add(h,w,y,S,P,k),{update:B,dispose(){for(let j of[h,w,y,S,P,k])j.geometry.dispose(),j.material.dispose();a.dispose(),s.dispose(),i.dispose(),r.dispose(),P.dispose(),k.dispose()}}}var Xo=Math.PI*2;function yr(){let o=E0(51823),e=256,t=new Uint8Array(e*e*4);for(let a=0;a<e;a++){let s=a/e*Xo;for(let i=0;i<e;i++){let r=i/e*Xo,l=(a*e+i)*4,c=.5+.28*Math.sin(r*18+Math.sin(s*6))*Math.cos(s*18+Math.cos(r*6))+.18*(o()-.5),d=re.clamp(Math.round(c*255),0,255);t[l]=d,t[l+1]=d,t[l+2]=d,t[l+3]=255}}let n=new x0(t,e,e);return n.wrapS=n.wrapT=u0,n.magFilter=Ro,n.minFilter=y0,n.generateMipmaps=!0,n.repeat.set(6,6),n.needsUpdate=!0,n}function br(){let o=[];function e(s,i,r){let l=s.getAttribute("position");s.getAttribute("uv")||s.setAttribute("uv",new Dt(new Float32Array(l.count*2),2));let c=new N(i),d=new N(r),u=new N,h=new Float32Array(l.count*3),p=1/0,w=-1/0;for(let g=0;g<l.count;g++){let f=l.getY(g);f<p&&(p=f),f>w&&(w=f)}let m=Math.max(1e-4,w-p);for(let g=0;g<l.count;g++){let f=(l.getY(g)-p)/m;u.copy(c).lerp(d,f),h[g*3]=u.r,h[g*3+1]=u.g,h[g*3+2]=u.b}s.setAttribute("color",new Dt(h,3)),o.push(s)}let t=new Vt(.011,12,8);t.scale(1,.72,1),e(t,"#3d5e34","#5d8244");let n=new Vt(.0075,10,8);n.translate(0,.008,0),e(n,"#d98a1e","#ffd84d");for(let s=0;s<3;s++){let i=12-s*2;for(let r=0;r<i;r++){let l=Xo*r/i+s*1.73,c=new _t(1,1,6,10),d=c.getAttribute("position"),u=c.getAttribute("uv"),h=(.082-s*.022)*(1+.07*Math.cos(r*7.8));for(let p=0;p<d.count;p++){let w=u.getX(p)*2-1,m=u.getY(p),g=Math.pow(Math.sin(m*Math.PI),.72),f=w*(.001+(.019-s*.003)*g),y=.002+m*(.022+s*.011)+m*m*.008-.012*g+w*w*.006*g+.002*Math.sin(l*3)*m;d.setXYZ(p,f,y,.005+m*h+.005*g)}c.computeVertexNormals(),c.rotateY(l),e(c,["#b63460","#ea627b","#ffb451"][s],s===0?"#ffb3c9":"#fff4e5")}}for(let s=0;s<21;s++){let i=s*2.39996,r=new Vt(.00165,6,5);r.scale(1,5+s%3,1),r.rotateX(.45),r.translate(0,.014,.007+s%3*.002),r.rotateY(i),e(r,"#d77c09","#ffe66b")}let a=Uo(o,!1);if(o.forEach(s=>s.dispose()),!a)throw new Error("Failed to merge lotus bud geometry");return a}function xr(){let o=[];for(let t=0;t<4;t++){let n=t/4*Xo+.4,a=.048+t%2*.022,s=new Xt([new C(0,0,0),new C(Math.cos(n)*.008,a*.55,Math.sin(n)*.008),new C(Math.cos(n)*.019,a,Math.sin(n)*.019)]),i=new Jt(s,8,.0018,5,!1),r=i.getAttribute("position"),l=new Float32Array(r.count*3),c=new N("#529936"),d=new N("#a8e05a"),u=new N;for(let h=0;h<r.count;h++)u.copy(c).lerp(d,re.clamp(r.getY(h)/a,0,1)),l[h*3]=u.r,l[h*3+1]=u.g,l[h*3+2]=u.b;i.setAttribute("color",new Dt(l,3)),o.push(i)}let e=Uo(o,!1);return o.forEach(t=>t.dispose()),e}function Mr(o,e,t){let n=E0(909314),a=[],s=[],i=[],r=[],l=[],c=[],d=["#3e7c34","#5c943c","#74a846","#316e38","#4d8837"].map(z=>new N(z)),u=["#255e36","#2f6e3f","#3d7c44","#1f5230"].map(z=>new N(z)),h=["#589b3e","#72b048","#488636","#84bd52"].map(z=>new N(z)),p=["#a94534","#b25e38","#913b32","#a86c36","#84352e"].map(z=>new N(z)),w=new N("#6b7c4e"),m=new N;function g(z,te,X,me,Ue,ne,ue){return a.push(z.x,Math.min(z.y,ye-.016),z.z),m.copy(te).multiplyScalar(X),s.push(m.r,m.g,m.b),i.push(me*.5+.5,Ue*3),l.push(me,Ue,ne),c.push(ue),a.length/3-1}function f(z,te,X,me,Ue,ne,ue,ze=0){let ke=a.length/3,_e=ne===0?15:ne===1?11:4,xe=(n()-.5)*(ne===0?3.5:.9),Me=(n()-.5)*.52,Ae=Math.cos(te+Me),Ce=Math.sin(te+Me),Re=Ue+X*.08,rt=((Ae<0?-1:1)*(1.57-Re)-z.x)/(Ae||1e-4),Ze=((Ce<0?-1:1)*(.77-Re)-z.z)/(Ce||1e-4);me=Math.max(0,Math.min(me,rt,Ze));let Ie=new C;for(let tt=0;tt<=_e;tt++){let Oe=tt/_e,ft=te+Me*Oe,dt=Ue*(ne===0?(.42+.58*Math.sin(Math.PI*Oe*.76))*(1-Math.pow(Oe,5)):Math.pow(Math.max(0,Math.sin(Math.PI*Oe)),.76)),pt=Math.cos(ft),W=Math.sin(ft),Pe=z.x+pt*me*Math.pow(Oe,1.32),Ee=z.z+W*me*Math.pow(Oe,1.32),Je=z.y+X*(Oe+(ne===0?.16:.3)*Math.sin(Oe*Math.PI));for(let at of[-1,0,1]){let fe=(dt+18e-5)*at,Ge=xe*Oe+(ne===0?.62:.1);Ie.set(Pe-W*fe*Math.cos(Ge),Je+fe*Math.sin(Ge)+(at===0?dt*.28:0),Ee+pt*fe*Math.cos(Ge));let Ye=(.62+.42*Oe)*(at===0?1.28:at===1?.95:.82);g(Ie,ue,Ye,at,Oe,ne,ze+Oe*Oe*Math.max(X,me))}if(tt>0)for(let at=0;at<2;at++){let fe=ke+(tt-1)*3+at;r.push(fe,fe+1,fe+3,fe+1,fe+4,fe+3)}}}function y(z,te,X,me,Ue,ne){let ue=a.length/3,ze=new C;for(let ke=0;ke<=1;ke++)for(let _e=0;_e<5;_e++){let xe=_e*Xo/5;if(ze.copy(ke?te:z),ze.x+=X*Math.cos(xe),ze.z+=X*Math.sin(xe),g(ze,me,.82+.14*Math.sin(xe),0,ke,2,ke?ne:Ue),ke===1){let Me=ue+_e,Ae=ue+(_e+1)%5;r.push(Me,Me+5,Ae,Me+5,Ae+5,Ae)}}}function b(z,te,X,me,Ue,ne,ue=Nt(z,te),ze=!1){let ke=new C(z,ue-.004,te),_e=n()*Xo;for(let xe=0;xe<me;xe++){let Me=_e+xe*2.39996,Ae=(xe+.5)/me,Ce=X*(.42+.58*Ae)*(.86+.26*n()),Re=X*(.28+.28*(1-Ae))*(.74+.34*n()),rt=ne[(xe+Math.floor(n()*2))%ne.length];if(Ue===1){let Ze=new C(ke.x+Math.cos(Me)*Re*.28,ke.y+Ce*.32,ke.z+Math.sin(Me)*Re*.28);y(ke,Ze,.0018,rt,0,Ce*.08),f(Ze,Me,Ce*.72,Re*.78,.015+X*.09,1,rt,Ce*.08)}else f(ke,Me,Ce,Re,.0085+X*.0155,0,rt)}if(ze)for(let xe=0;xe<5;xe++){let Me=_e+xe*1.25,Ae=new C(z+Math.cos(Me)*.025,ue-.028,te+Math.sin(Me)*.025),Ce=new C(z+Math.cos(Me+.2)*.042,ue-.068-n()*.03,te+Math.sin(Me+.2)*.042);y(ke,Ae,.0012,w,0,.01),y(Ae,Ce,9e-4,w,.01,.02)}}let M=[[-1.25,-.5,.84,9],[-.78,-.58,.9,9],[-.36,-.6,.62,6],[.88,-.55,.7,7],[1.3,-.45,.74,6]];for(let[z,te,X,me]of M){for(let Ue=0;Ue<me;Ue++){let ne=z+(n()-.5)*.3,ue=te+(n()-.5)*.16;b(ne,ue,X*(.64+.34*n()),11,0,d)}e.push({center:new C(z,Nt(z,te)+.2,te),radius:.14})}let S=[[-1.38,-.16,.22],[-1.16,.16,.17],[-.8,-.06,.19],[-.54,.04,.15],[-1.44,.22,.15],[.75,-.08,.17],[1.14,-.18,.24],[1.38,-.1,.17],[-.96,.42,.09],[.44,.46,.08],[1.24,.28,.12]];for(let[z,te,X]of S)b(z,te,X,11,1,u);let P=[[-.86,.33,-.24,.145],[-.58,.43,-.31,.125],[-1.12,.25,-.18,.13],[-.32,.49,-.28,.115],[.92,.25,-.28,.13]];for(let[z,te,X,me]of P)b(z,X,me,10,1,u,te,!0);let T=[[-1.04,-.48,.58,11],[-.52,-.52,.48,8],[.62,-.47,.54,10],[1.26,-.16,.42,8]];for(let[z,te,X,me]of T)for(let Ue=0;Ue<me;Ue++){let ne=X*(.58+.5*n()),ue=z+(n()-.5)*.22,ze=te+(n()-.5)*.17,ke=Nt(ue,ze),_e=n()*Xo,xe=new C(ue,ke,ze),Me=11;for(let Ae=1;Ae<=Me;Ae++){let Ce=Ae/Me,Re=ne*Ce*Ce,rt=new C(ue+.085*Ce*Ce+.028*Ce*Math.sin(3*Ce+_e),ke+Ce*ne,ze+.04*Ce*Math.cos(2*Ce+_e)),Ze=h[(Ue+(Ae>8?3:0))%h.length];y(xe,rt,.0019,Ze,ne*Math.pow((Ae-1)/Me,2),Re);let Ie=(.54+.5*Math.sin(Ce*Math.PI))*(1-.55*Math.pow(Ce,4)),tt=Ae>=Me-1?10:8;for(let Oe=0;Oe<tt;Oe++){let ft=Oe*Xo/tt+Ae*.48+_e;f(rt,ft,.029*Ie,.044*Ie,.0024,2,Ze,Re)}xe=rt}}function A(z,te,X,me,Ue,ne,ue,ze){let ke=z.clone().lerp(te,.48);ke.y-=.032,ke.x+=(n()-.5)*.03,y(z,ke,.0022,ne,0,ue*.28),y(ke,te,.0019,ne,ue*.28,ue);let _e=a.length/3,xe=64,Me=8,Ae=Me+1;for(let Ce=0;Ce<=xe;Ce++){let Re=.14+(Xo-.28)*Ce/xe,rt=X+Re;for(let Ze=0;Ze<=Me;Ze++){let Ie=Ze/Me,tt=(.97-.34*Math.cos(Re))*(1+.023*Math.sin(11*Re+ze)),Oe=Ie*me*tt,ft=te.clone();if(ft.x+=Math.cos(rt)*Oe,ft.z+=Math.sin(rt)*Oe,ft.y+=Oe*Ue*(.28-.38*Math.cos(Re)+.09*Math.sin(Re*7+ze))+Ie*Ie*.004*Math.sin(9*Re+ze)+.0014*Ie*Math.cos(16*Re),g(ft,ne,.66+.52*Ie+.07*Math.sin(Re*6),Re,Ie,3,ue+Oe*.24),Ce>0&&Ze>0){let dt=_e+(Ce-1)*Ae+Ze-1;r.push(dt,dt+1,dt+Ae,dt+1,dt+Ae+1,dt+Ae)}}}}let k=[[-.96,.08,1,2],[.69,-.14,.82,2]];for(let[z,te,X,me]of k){let Ue=new C(z,Nt(z,te),te);for(let ne=0;ne<11;ne++){let ue=ne*2.39996,ze=(.068+n()*.048)*X,ke=(.08+n()*.12)*X,_e=(.12+.18*n())*X,xe=new C(z+Math.cos(ue)*ke,Ue.y+_e,te+Math.sin(ue)*ke);A(Ue,xe,ue,ze,1,p[ne%p.length],_e,ne)}for(let ne=0;ne<me;ne++){let ue=(z<0?-2.3:-2.55)+ne*1.32,ze=.12+n()*.1,ke=new C(z+Math.cos(ue)*ze,ye-.018-ne*.003,te+Math.sin(ue)*ze-.08);A(Ue,ke,ue,(.078+n()*.025)*X,.16,new N(ne?"#76a743":"#41834d"),.52,20+ne)}}for(let[z,te,X]of[[-1.29,.34,.2],[-.68,.31,.16],[.12,.42,.13],[.64,.17,.17],[1.35,-.1,.14],[-.1,-.35,.2],[1.27,.43,.125]])for(let me=0;me<28;me++){let Ue=me*2.39996,ne=X*Math.sqrt(n()),ue=z+ne*Math.cos(Ue),ze=te+ne*Math.sin(Ue)*.68,ke=new C(ue,Nt(ue,ze)-.004,ze),_e=.02+(.09-.05*ne/X)*n();for(let xe=0;xe<7;xe++)f(ke,Ue+xe*2.4,_e*(1-xe*.075),.01+_e*.12*xe,me%4===0?.009:.0035,2,h[(me+xe)%4])}let E=new jo;E.setAttribute("position",new jt(a,3)),E.setAttribute("color",new jt(s,3)),E.setAttribute("uv",new jt(i,2)),E.setAttribute("aLeaf",new jt(l,3)),E.setAttribute("aSway",new jt(c,1)),E.setIndex(r),E.computeVertexNormals();let L=yr(),I={value:0},V={value:0},O={value:1},B={value:0},j={value:0},ae={value:0},he=`
float aqPhase = 2.3 * position.x + 3.2 * position.z;
float aqRate = (1.25 + 1.35 * uPlantFlow) * (0.72 + 0.28 * uSwayScale);
float aqWave = 0.044 * sin(aqRate * uPlantTime + aqPhase)
             + 0.016 * sin(2.75 * aqRate * uPlantTime + 3.4 * position.y + aqPhase * 0.5);
transformed.x += aSway * uSwayScale * (aqWave * (1.0 + 0.65 * uPlantFlow) - 0.115 * uPlantFlow);
transformed.z += aSway * uSwayScale * (0.030 + 0.032 * uPlantFlow) * sin(0.96 * aqRate * uPlantTime + aqPhase + 2.3 * position.y);`,ie=new Te({vertexColors:!0,bumpMap:L,bumpScale:.0024,roughness:.64,metalness:.01,envMapIntensity:.46,side:Zt});ie.onBeforeCompile=z=>{z.uniforms.uPlantTime=I,z.uniforms.uPlantFlow=V,z.uniforms.uSwayScale=O,z.uniforms.uSpringTint=B,z.uniforms.uAutumnTint=j,z.uniforms.uWinterTint=ae,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
attribute vec3 aLeaf;
varying vec3 vLeaf;
uniform float uPlantTime;
uniform float uPlantFlow;
uniform float uSwayScale;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLeaf = aLeaf;
${he}`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLeaf;
uniform float uSpringTint;
uniform float uAutumnTint;
uniform float uWinterTint;`).replace("#include <color_fragment>",`#include <color_fragment>
float w = vLeaf.x;
float t = vLeaf.y;
if (vLeaf.z < 1.5) {
  float ribs = vLeaf.z < 0.5 ? w * 10.5 : 42.0 * t - 8.5 * abs(w);
  float veins = smoothstep(0.76, 0.99, cos(ribs * 3.14159)) * (1.0 - smoothstep(0.15, 1.4, fwidth(ribs)));
  diffuseColor.rgb *= 1.0 - 0.15 * veins;
  diffuseColor.rgb += vec3(0.052, 0.068, 0.018) * (1.0 - smoothstep(0.0, 0.075 + fwidth(w), abs(w))) * (1.0 - t);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 1.22, 0.88), uSpringTint * t * 0.75);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.26, 0.94, 0.72), uAutumnTint * t * 0.65);
} else if (vLeaf.z > 2.5) {
  vec2 xy = t * vec2(cos(w), sin(w));
  float spots = sin(xy.x * 28.0 + sin(xy.y * 15.0)) * cos(xy.y * 24.0 + 3.1 * sin(xy.x * 8.5));
  float veinAngle = w * 16.0 + 0.16 * sin(5.0 * t);
  float palmVeins = smoothstep(0.955, 0.998, cos(veinAngle)) * (1.0 - t * 0.55);
  palmVeins += .26 * smoothstep(.93,1.,cos(58.*t - 3.5*abs(sin(.5*veinAngle)))) * t;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.135, 0.028, 0.020), 0.29 * smoothstep(0.44, 0.85, spots));
  diffuseColor.rgb += vec3(0.125, 0.084, 0.024) * palmVeins;
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.32, 0.86, 0.68), uAutumnTint * 0.78);
}
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.84, 0.94, 1.06), uWinterTint * 0.55);`)},Io(ie,t,"nile-flora");let Ke=new Cn({depthPacking:Mn,side:Zt});Ke.onBeforeCompile=z=>{z.uniforms.uPlantTime=I,z.uniforms.uPlantFlow=V,z.uniforms.uSwayScale=O,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute float aSway;
uniform float uPlantTime;
uniform float uPlantFlow;
uniform float uSwayScale;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${he}`)};let D=new F(E,ie);D.customDepthMaterial=Ke,D.name="Nile Vallisneria, Anubias, Ceratophyllum and Nymphaea lotus",D.castShadow=!0,D.receiveShadow=!0,D.layers.set(Fe),o.add(D);let _=br(),se=new Te({vertexColors:!0,roughness:.46,metalness:.02,side:Zt});Io(se,t,"spring-lotus-buds");let R=[[-1.02,.02,!0,.004,1.05,.3],[-.86,.14,!1,.34,.92,1.7],[-.68,-.02,!1,.28,.86,2.9],[.62,-.18,!0,.003,.98,4.1],[.77,-.08,!1,.31,.84,5.2],[-1.23,-.04,!0,.002,.88,2.2]],pe=new io(_,se,R.length);pe.instanceMatrix.setUsage(Oo),pe.castShadow=!0,pe.receiveShadow=!0,pe.frustumCulled=!1,pe.layers.set(Fe),o.add(pe);let oe=new Le(.0024,.003,1,7),we=new Te({color:"#617d38",roughness:.74}),Z=new io(oe,we,R.length);Z.instanceMatrix.setUsage(Oo),Z.frustumCulled=!1,Z.layers.set(Fe),o.add(Z);let U=new C,G=R.map(([z,te])=>{let X=z<0?-.96:.69,me=te<0&&z>0?-.14:.08;return new C(X,Nt(X,me),me)}),be=xr(),Q=new Te({vertexColors:!0,roughness:.55,metalness:.01});Io(Q,t,"spring-sprouts");let le=[];for(let z=0;z<20;z++){let te=z<12?-1.35+n()*.98:.58+n()*.78,X=-.36+n()*.72;le.push([te,X,.78+n()*.52,n()*Xo])}let Ne=new io(be,Q,le.length);Ne.instanceMatrix.setUsage(Oo),Ne.castShadow=!0,Ne.receiveShadow=!0,Ne.frustumCulled=!1,Ne.layers.set(Fe),o.add(Ne);let Ve=0,v=.95,He=0,De=0,ve=new mo;return{update(z,te,X="summer",me=20.5){I.value=z,V.value=te;let Ue=X==="spring"?1:0,ne=X==="summer"?.95:0,ue=X==="autumn"?1:0,ze=X==="winter"?1:0;Ve+=(Ue-Ve)*.08,v+=(ne-v)*.08,He+=(ue-He)*.08,De+=(ze-De)*.08,B.value=Ve,j.value=He,ae.value=De,O.value=1-De*.38+Ve*.08;let ke=Math.max(0,Math.sin((me-6)/12.5*Math.PI)),_e=Math.max(Ve,v);if(_e>.015){pe.visible=Z.visible=!0;let xe=Ve>.15?R.length:2;pe.count=Z.count=xe;for(let Me=0;Me<xe;Me++){let[Ae,Ce,Re,rt,Ze,Ie]=R[Me],tt=Math.sin(z*1.15+Ie)*(.01+te*.018)-te*.025,Oe=Math.cos(z*.92+Ie)*.008,ft=Re?fn(Ae+tt,Ce+Oe,z,te)+rt:Nt(Ae,Ce)+rt;ve.position.set(Ae+tt,ft,Ce+Oe),ve.rotation.set(Math.cos(z*.92+Ie)*.08,Ie+.12*Math.sin(z*.55),-Math.sin(z*1.15+Ie)*.09+te*.1);let dt=1+ke*.22,pt=Ze*_e*(Re?1:.41);ve.scale.set(pt*dt,pt,pt*dt),ve.updateMatrix(),pe.setMatrixAt(Me,ve.matrix),U.subVectors(ve.position,G[Me]),ve.position.lerp(G[Me],.5),ve.scale.set(_e,U.length(),_e),ve.quaternion.setFromUnitVectors(mo.DEFAULT_UP,U.normalize()),ve.updateMatrix(),Z.setMatrixAt(Me,ve.matrix)}pe.instanceMatrix.needsUpdate=Z.instanceMatrix.needsUpdate=!0}else pe.visible=Z.visible=!1;if(Ve>.015){Ne.visible=!0,Ne.count=le.length;for(let xe=0;xe<le.length;xe++){let[Me,Ae,Ce,Re]=le[xe];ve.position.set(Me,Nt(Me,Ae)-.002,Ae),ve.rotation.set(Math.sin(z*1.6+Re)*.06,Re,Math.cos(z*1.4+Re)*.06+te*.08),ve.scale.setScalar(Ce*Ve),ve.updateMatrix(),Ne.setMatrixAt(xe,ve.matrix)}Ne.instanceMatrix.needsUpdate=!0}else Ne.visible=!1},dispose(){E.dispose(),ie.dispose(),Ke.dispose(),L.dispose(),_.dispose(),se.dispose(),pe.dispose(),Z.dispose(),we.dispose(),oe.dispose(),be.dispose(),Q.dispose(),Ne.dispose()}}}function Sr(){let o=[];function e(c,d,u){let h=c.getAttribute("position");c.getAttribute("uv")||c.setAttribute("uv",new Dt(new Float32Array(h.count*2),2));let p=new N(d),w=u?new N(u):p,m=new N,g=new Float32Array(h.count*3);for(let f=0;f<h.count;f++){let y=u?.5+.5*Math.sin(h.getX(f)*650):0;m.copy(p).lerp(w,y*.58),g[f*3]=m.r,g[f*3+1]=m.g,g[f*3+2]=m.b}c.setAttribute("color",new Dt(g,3)),o.push(c)}let t=new Xt([new C(-.011,.0012,0),new C(-.0068,.0029,0),new C(-.002,.0042,0),new C(.0032,.0037,0),new C(.008,.0027,0)]),n=new Jt(t,24,.0025,10,!1),a=n.getAttribute("position"),s=new C,i=new C;for(let c=0;c<a.count;c++){let d=Math.min(1,Math.floor(c/11)/24);t.getPoint(d,s);let u=d<.65?.34+.68*Math.pow(d/.65,.65):1.02*(1-.62*Math.pow((d-.65)/.35,1.35)),h=d<.6?1+.065*Math.sin(d*44):1;i.fromBufferAttribute(a,c).sub(s),i.x*=u*h,i.y*=u*1.12*h,i.z*=u*.82*h,a.setXYZ(c,s.x+i.x,s.y+i.y,s.z+i.z)}n.computeVertexNormals(),e(n,"#f4e2d4","#d98464");let r=new Z0(75e-5,.005,6);r.rotateZ(-Math.PI/2+.12),r.translate(.0102,.003,0),e(r,"#f9efe6");for(let c of[-.48,-.24,0,.24,.48]){let d=new Vt(1,8,6);d.scale(.003,28e-5,.001),d.rotateY(c),d.rotateZ(.22),d.translate(-.0128,8e-4,Math.sin(c)*.0015),e(d,"#f7e9de","#db7858")}for(let c of[-1,1]){let d=new Vt(7e-4,8,6);d.translate(.0078,.0037,.0015*c),e(d,"#12171c");let u=new Xt([new C(.0086,.0032,9e-4*c),new C(.0118,.005,.0038*c),new C(.0042,.007,.0065*c),new C(-.0075,.0064,.0056*c)]);e(new Jt(u,11,18e-5,4,!1),"#fcf3eb");let h=new Xt([new C(.009,.0029,7e-4*c),new C(.014,.0035,.0025*c),new C(.0185,.0027,.0044*c)]);e(new Jt(h,8,16e-5,4,!1),"#fcf3eb");for(let p=0;p<4;p++){let w=.0018+p*.0016,m=new Xt([new C(w,.0022,.0011*c),new C(w+8e-4,6e-4,.0024*c),new C(w+.0014,-.0012,.002*c)]);e(new Jt(m,4,18e-5,4,!1),"#f2dfd2")}for(let p=0;p<3;p++){let w=-.0064+p*.0022,m=new nt(5e-4,.0019,3e-4);m.rotateZ(.35),m.translate(w,8e-4,7e-4*c),e(m,"#f8ebe0")}}let l=Uo(o,!1);if(o.forEach(c=>c.dispose()),!l)throw new Error("Failed to merge Caridina shrimp geometry");return l}function Ar(){let o=new _t(.068,.036,10,6);o.rotateX(-Math.PI/2);let e=o.getAttribute("position"),t=new Float32Array(e.count*3),n=new N("#d9b484"),a=new N("#ffffff"),s=new N;for(let i=0;i<e.count;i++){let r=e.getX(i),l=e.getZ(i),c=(r+.034)/.068,d=l/.018,u=re.clamp((c-.08)/.92,0,1),h=c<.08?.08:Math.pow(Math.max(0,Math.sin(Math.PI*u)),.72),p=l*h,w=.0038*(d*d)*h+.0032*Math.sin(c*Math.PI)+.0012*Math.sin(c*9+d*3);e.setXYZ(i,r,w,p);let m=Math.exp(-Math.abs(d)*8);s.copy(a).lerp(n,m*.35),t[i*3]=s.r,t[i*3+1]=s.g,t[i*3+2]=s.b}return o.setAttribute("color",new Dt(t,3)),o.computeVertexNormals(),o}function Cr(o){let e=new Bt;e.name="AquacultureTank";let t=[],n=[],a=(H,ot=!1,yt=!1)=>(H.layers.set(Fe),H.isMesh&&(H.castShadow=ot,H.receiveShadow=yt),e.add(H),H),s=new Te({color:"#152B35",metalness:.74,roughness:.32}),i=new Te({color:"#0D1E26",metalness:.65,roughness:.42}),r=new Te({color:"#1B2E38",metalness:.12,roughness:.55}),l=new Te({color:"#B8C8D0",metalness:.92,roughness:.18}),c=new Te({color:"#C49E5A",metalness:.86,roughness:.28}),d=new Te({color:"#141A1E",metalness:.06,roughness:.88});t.push(s,i,r,l,c,d);let u=co+Ft*2+.03,h=no+Ft*2+.03,p=new nt(u,.032,h),w=a(new F(p,s),!1,!0);w.position.y=-.02,t.push(p);let m=new nt(co+Ft*2+.008,.004,no+Ft*2+.008),g=a(new F(m,i),!1,!0);g.position.y=-.002,t.push(m);let f=new nt(u-.04,.022,.026);a(new F(f,s),!0,!0).position.set(0,je+.011,-.8140000000000001),t.push(f);let y=(no+.26)*.5+.003,b=new nt(.8,.024,.006);a(new F(b,i)).position.set(0,-.022,y-.004),t.push(b);let M=new nt(.072,.014,.01);t.push(M);let S=[],P=8;for(let H=0;H<P;H++){let ot=new Te({color:"#102B35",emissive:new N("#CFED79"),emissiveIntensity:2,roughness:.25,metalness:.2,toneMapped:!1});S.push(ot),t.push(ot);let yt=a(new F(M,ot)),Lt=-.36+H/(P-1)*.72;yt.position.set(Lt,-.022,y)}let T=wr(e,n,o),A=Mr(e,n,o),k=E0(61284),E=Ar(),L=new Te({vertexColors:!0,roughness:.74,metalness:.02,side:Zt});Io(L,o,"autumn-sunken-leaves"),t.push(E,L);let I=[new N("#9e3e22"),new N("#c46c28"),new N("#d49634"),new N("#6e2d1c"),new N("#ad5629")],V=[];for(let H=0;H<48;H++){let ot,yt;H<14?(ot=-.95+k()*1,yt=-.22+k()*.58):(ot=(k()-.5)*(co-.36),yt=(k()-.5)*(no-.3)),V.push({x:ot,z:yt,yaw:k()*Math.PI*2,scale:.72+k()*.68,phase:k()*Math.PI*2,drifter:H>=42,tint:I[H%I.length]})}let O=a(new io(E,L,V.length),!0,!0);O.instanceMatrix.setUsage(Oo),O.frustumCulled=!1,O.visible=!1;for(let H=0;H<V.length;H++)O.setColorAt(H,V[H].tint);O.instanceColor&&(O.instanceColor.needsUpdate=!0);let B=E0(77412),j=Sr(),ae={value:0},he=new Do({vertexColors:!0,roughness:.2,metalness:.02,clearcoat:.88,clearcoatRoughness:.14,envMapIntensity:.9});he.onBeforeCompile=H=>{H.uniforms.uShrimpTime=ae,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float uShrimpTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float shSeed = instanceMatrix[3].x * 19.0 + instanceMatrix[3].z * 23.0;
// Metachronal pleopod swimmeret wave underneath abdomen
if (position.y < 0.0014 && position.x > -0.0085 && position.x < 0.006) {
  transformed.x += sin(uShrimpTime * 25.0 - position.x * 980.0 + shSeed) * 0.00055;
}
// Graceful antenna sweep & sensory quiver
if (position.x > 0.0085 || position.y > 0.0046) {
  transformed.z += sin(uShrimpTime * 8.5 + position.x * 310.0 + shSeed) * 0.00068;
  transformed.y += cos(uShrimpTime * 6.8 + position.x * 260.0 + shSeed) * 0.00042;
}
// Translucent 5-blade tail-fan & posterior abdomen flick pulse
if (position.x < -0.004) {
  float tailT = clamp((-position.x - 0.004) / 0.009, 0.0, 1.0);
  float flick = pow(max(0.0, sin(uShrimpTime * 3.2 + shSeed)), 4.0);
  transformed.y -= flick * 0.0022 * tailT * tailT;
}`)},Io(he,o,"caridina-shrimp"),t.push(j,he);let ie=[[-.92,.27,-.25,!0],[-.7,.41,-.28,!0],[-.46,.47,-.29,!0],[-.22,.54,-.35,!0],[-.58,.27,-.11,!0],[-.42,.21,.02,!1],[-.31,.32,-.08,!1],[-.86,.29,-.1,!0],[-.96,.21,.04,!0],[-.84,.24,-.36,!0],[-1.08,.26,-.28,!1],[-.76,.34,-.2,!1],[-.5,.38,-.22,!1],[-.95,.19,.12,!1],[.95,.28,-.29,!0],[.8,.33,-.22,!1],[1.04,.24,-.33,!0],[.72,.19,-.16,!1]],Ke=[new N("#fff4ea"),new N("#ffd0be"),new N("#e6f8f0"),new N("#ffe4c6")],D=ie.map(([H,ot,yt,Lt],Kt)=>({home:new C(H,ot,yt),rx:Lt?.042+B()*.035:.088+B()*.055,ry:Lt?.015+B()*.014:.04+B()*.032,rz:Lt?.036+B()*.028:.072+B()*.045,speed:(Lt?.38:.72)+B()*.34,phase:B()*Math.PI*2,dartRate:.65+B()*.55,scale:.96+B()*.44,percher:Lt,tint:Ke[Kt%Ke.length]})),_=a(new io(j,he,D.length),!0,!0);_.instanceMatrix.setUsage(Oo),_.frustumCulled=!1;for(let H=0;H<D.length;H++)_.setColorAt(H,D[H].tint);_.instanceColor&&(_.instanceColor.needsUpdate=!0);let se=new mo,R=new C,pe=new C;function oe(H,ot,yt,Lt){let Kt=ot*H.speed*yt,qt=.44*Math.sin(ot*H.dartRate*yt+H.phase)-.11*Math.sin(2*(ot*H.dartRate*yt+H.phase)),de=Kt+qt,ge=H.home.x+Math.cos(de+H.phase)*H.rx+.02*Math.sin(de*2.2),qe=H.home.z+Math.sin(de*1.15+H.phase)*H.rz,Qe=Nt(ge,qe)+.014,Se=H.percher?.014*Math.pow(Math.max(0,Math.sin(ot*H.dartRate*yt+H.phase)),2):0,Ot=H.home.y+Math.sin(de*1.65+H.phase*.7)*H.ry+Se;Lt.set(ge,Math.max(Qe,Ot),qe)}let we=-mt-Ft-.032,Z=-mt-Ft*.5,U=-mt+.032,G=new Do({color:"#DCEEF2",roughness:.08,metalness:.18,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.35,side:Zt}),be=new Te({color:"#243842",roughness:.42,metalness:.18});t.push(G,be);let Q=-.35,le=new Xt([new C(we,.92,Q),new C(we,je+.016,Q),new C(we+.006,je+.048,Q),new C(Z,je+.062,Q),new C(U-.006,je+.048,Q),new C(U,je+.016,Q),new C(U,ye-.1,Q),new C(U+.022,ye-.145,Q),new C(-mt+.155,ye-.145,Q)]),Ne=new Jt(le,64,.0102,12,!1);a(new F(Ne,G),!0,!0),t.push(Ne);let Ve=[new Qt(.0102,0),new Qt(.0135,.016),new Qt(.024,.038),new Qt(.036,.056),new Qt(.039,.064)],v=new Da(Ve,22);v.rotateZ(-Math.PI/2);let He=v.getAttribute("position");for(let H=0;H<He.count;H++)He.setX(H,He.getX(H)+Math.max(0,He.getY(H))*.28);v.computeVertexNormals(),a(new F(v,G),!0,!0).position.set(-mt+.152,ye-.145,Q),t.push(v);let De=-.54,ve=new Xt([new C(we,.92,De),new C(we,je+.018,De),new C(we+.006,je+.05,De),new C(Z,je+.066,De),new C(U-.006,je+.05,De),new C(U,je+.018,De),new C(U,.31,De)]),z=new Jt(ve,64,.0102,12,!1);a(new F(z,G),!0,!0),t.push(z);let te=new Le(.0135,.0135,.026,16),X=new Le(.018,.02,.014,16);t.push(te,X);for(let H of[Q,De]){a(new F(te,l),!0,!0).position.set(we,.92,H);let ot=new Xt([new C(we,.91,H),new C(we-.004,.46,H-.04),new C(we+.018,.005,H-.08)]),yt=new Jt(ot,24,.0108,10,!1);a(new F(yt,be),!0,!0),t.push(yt),a(new F(X,l),!0,!0).position.set(we+.018,-.002,H-.08)}let me=new Le(.005,.017,.009,16);me.rotateZ(-Math.PI/2);let Ue=new Le(.0038,.0038,.024,10);Ue.rotateZ(Math.PI/2);let ne=new ro(.0112,.0024,8,16,Math.PI*1.55);ne.rotateX(Math.PI/2),t.push(me,Ue,ne);let ue=[[ye-.06,Q],[ye-.06,De],[.54,De]];for(let[H,ot]of ue)a(new F(me,r),!0,!0).position.set(-mt+.0045,H,ot),a(new F(Ue,r),!0,!0).position.set(-mt+.018,H,ot),a(new F(ne,l),!0,!0).position.set(U,H,ot);let ze=new Le(.0135,.011,.085,16);a(new F(ze,l),!0,!0).position.set(U,.268,De),t.push(ze);let ke=new Xt([new C(U,.62,De),new C(U+.056,.65,De),new C(U+.064,ye-.034,De)]),_e=new Jt(ke,22,.0074,10,!1);a(new F(_e,G),!0,!0),t.push(_e);let xe=new Bt;xe.position.set(U+.064,ye-.018,De),e.add(xe);let Me=new Le(.02,.01,.042,16,1,!0),Ae=new F(Me,G);Ae.layers.set(Fe),xe.add(Ae),t.push(Me);let Ce=new nt(.003,.012,.003);t.push(Ce);for(let H=0;H<10;H++){let ot=H/10*Math.PI*2,yt=new F(Ce,l);yt.layers.set(Fe),yt.position.set(Math.cos(ot)*.0195,.017,Math.sin(ot)*.0195),xe.add(yt)}let Re=-1.26,rt=-.46,Ze=Nt(Re,rt),Ie=new Te({color:"#CFDCE0",roughness:.94,metalness:.02});Io(Ie,o,"ceramic-airstone"),t.push(Ie);let tt=new Le(.036,.04,.012,18);a(new F(tt,i),!0,!0).position.set(Re,Ze+.004,rt);let Oe=new Le(.029,.031,.034,20);a(new F(Oe,Ie),!0,!0).position.set(Re,Ze+.024,rt);let ft=new Le(.016,.029,.008,18);a(new F(ft,i),!0,!0).position.set(Re,Ze+.043,rt);let dt=new Le(.0045,.006,.016,10),pt=a(new F(dt,c),!0,!0);pt.position.set(Re-.024,Ze+.026,rt-.018),pt.rotation.z=.65;let W=new Xt([new C(Re-.028,Ze+.032,rt-.02),new C(-1.46,.14,-.68),new C(-1.5,.75,-Xe+.028),new C(-1.5,je+.016,-Xe+.026),new C(-1.5,je+.046,-Xe-.006),new C(-1.5,je+.022,-Xe-.048),new C(-1.48,.002,-Xe-.055)]),Pe=new Jt(W,48,.0036,8,!1),Ee=new Te({color:"#3A5460",roughness:.38,metalness:.15});a(new F(Pe,Ee),!0,!1),t.push(tt,Oe,ft,dt,Pe,Ee);let Je=[new C(-.9,je+.018,-Xe-.052),new C(-.9,je+.054,-Xe-.008),new C(-.9,je+.032,-Xe+.052),new C(-.9,.72,-Xe+.085)],at=7.5,fe=210;for(let H=0;H<=fe;H++){let ot=H/fe,yt=ot*at*Math.PI*2,Lt=-.88+ot*1.38,Kt=.56+Math.sin(yt)*.14,qt=-Xe+.1+Math.cos(yt)*.05;Je.push(new C(Lt,Kt,qt))}Je.push(new C(.52,.72,-Xe+.085),new C(.52,je+.032,-Xe+.052),new C(.52,je+.054,-Xe-.008),new C(.52,je+.018,-Xe-.052));let Ge=new Xt(Je),Ye=new Jt(Ge,260,.0115,12,!1),At={value:0},$=new Te({color:"#A8BCC6",metalness:.9,roughness:.2});$.onBeforeCompile=H=>{H.uniforms.uFrost=At,H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFrost;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.96, 1.0), uFrost * 0.74);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.86, uFrost * 0.88);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(metalnessFactor, 0.16, uFrost * 0.85);`)},Io($,o,"cooling-coil"),a(new F(Ye,$),!0,!0),t.push(Ye,$);let ce=new Le(.019,.019,.022,6),Mt=new Le(.016,.016,je+.014,14),wt=new nt(.014,.34,.115),it=new Le(.005,.018,.01,14);it.rotateX(Math.PI/2);let K=new Le(.004,.004,.036,10);K.rotateX(Math.PI/2),t.push(ce,Mt,wt,it,K);for(let H of[-.62,-.19,.24]){a(new F(wt,i),!0,!0).position.set(H,.56,-Xe+.1);for(let ot of[.43,.69])a(new F(it,r),!0,!0).position.set(H,ot,-Xe+.005),a(new F(K,l),!0,!0).position.set(H,ot,-Xe+.024)}for(let H of[-.9,.52])a(new F(ce,c),!0,!0).position.set(H,je+.012,-Xe-.052),a(new F(Mt,d),!0,!0).position.set(H,(je+.004)*.5,-Xe-.052);let J=new N("#CFED79"),Be=new N("#F6C453"),We=new N("#FF6B6B"),$e=0,ut=0,kt=new mo,eo=new C,ho=new C,go=new C,No=new $o;return{group:e,obstacles:n,update(H,ot,yt,Lt,Kt,qt=20.5,de="summer"){let ge=Math.max(0,Math.min(1,Kt/100)),qe=de==="winter"?1:0,Qe=de==="autumn"?1:0;T.update(H,qe,Qe),A.update(H,ge,de,qt),ae.value=H;let Se=fn(U+.064,De,H,ge);xe.position.y=Se-.018;let Ot=(.74+.26*Math.max(0,Math.sin((qt-6)/12.5*Math.PI)))*(de==="winter"?.78:1);for(let Tt=0;Tt<D.length;Tt++){let Pt=D[Tt];oe(Pt,H,Ot,R),oe(Pt,H+.05,Ot,pe);let Et=pe.x-R.x,wo=pe.y-R.y,Ht=pe.z-R.z,Fo=Math.atan2(-Ht,Et),l0=re.clamp(wo*14,-.42,.45);se.position.copy(R),se.rotation.set(0,Fo,l0),se.scale.setScalar(Pt.scale),se.updateMatrix(),_.setMatrixAt(Tt,se.matrix)}if(_.instanceMatrix.needsUpdate=!0,ut+=(Qe-ut)*.08,ut>.015){O.visible=!0;let Tt=.35+ge*1.15;for(let Pt=0;Pt<V.length;Pt++){let Et=V[Pt];if(Et.drifter){let wo=H*.24*Tt+Et.phase,Ht=Et.x+Math.cos(wo)*.14-ge*.06,Fo=Et.z+Math.sin(wo*1.3)*.09,l0=Nt(Ht,Fo)+.028+.022*(.5+.5*Math.sin(H*.9+Et.phase));kt.position.set(Ht,l0,Fo),kt.rotation.set(.28*Math.sin(H*1.4+Et.phase),Et.yaw+H*.35,.32*Math.cos(H*1.1+Et.phase))}else{let wo=-ge*.012+Math.sin(H*1.3+Et.phase)*.004*Tt,Ht=Et.x+wo,Fo=Et.z,l0=Nt(Ht,Fo)+.0022+Math.max(0,Math.sin(H*1.7+Et.phase))*.0028*Tt;_s(Ht,Fo,eo),ho.set(Math.cos(Et.yaw),0,Math.sin(Et.yaw)),go.crossVectors(eo,ho).normalize(),ho.crossVectors(go,eo).normalize(),No.makeBasis(ho,eo,go),kt.position.set(Ht,l0,Fo),kt.quaternion.setFromRotationMatrix(No),kt.rotateZ(Math.sin(H*1.8+Et.phase)*.08*Tt)}kt.scale.setScalar(Et.scale*ut),kt.updateMatrix(),O.setMatrixAt(Pt,kt.matrix)}O.instanceMatrix.needsUpdate=!0}else O.visible=!1;let Po=Math.max(0,Math.min(1,Lt/100));$e+=(Po-$e)*.06,At.value=$e;let zt=ot==="CRITICAL"?We:ot==="AT RISK"?Be:J,so=ot==="STABLE"?2:ot==="AT RISK"?Math.max(4,Math.round(4+yt*4)):8,Rt=ot==="CRITICAL"?.65+.35*Math.sin(H*4):1;for(let Tt=0;Tt<P;Tt++){let Pt=S[Tt];Tt<so?(Pt.emissive.copy(zt),Pt.emissiveIntensity=2*Rt):Pt.emissiveIntensity=0}},dispose(){T.dispose(),A.dispose(),_.dispose(),O.dispose();for(let H of t)H.dispose()}}}var aa=class{init(){return va}setActive(){}dispose(){}evaluate(e,t){let{source:aqTier,m1:n,m2:a,m3:s,latency_ms:i}=fa(e.temperature,e.dissolved_oxygen,e.ph,e.turbidity,t.delta_temp,t.delta_do,t.delta_ph);return{tier:aqTier,sklearnVersion:null,latencyMs:i,m1Status:n.status,m1Label:n.label,m1Proba:n.proba,m2Survival:a.survival,m3Status:s.status,m3Label:s.label,m3PRisk:s.p_risk,parityOk:null,parityMismatches:0}}},sa=class{constructor(){Y(this,"simTimeMin",0),Y(this,"timescale",ht.sim.timescale_default),Y(this,"paused",!1),Y(this,"simMinuteAccum",0),Y(this,"boidsAccum",0),Y(this,"boidsDt",1/60)}advance(e){let t=Math.min(e,.1),n=0;if(!this.paused){let s=t*this.timescale/60;for(this.simTimeMin+=s,this.simMinuteAccum+=s;this.simMinuteAccum>=1&&n<40;)this.simMinuteAccum-=1,n++}this.boidsAccum+=t;let a=0;for(;this.boidsAccum>=this.boidsDt&&a<5;)this.boidsAccum-=this.boidsDt,a++;return this.boidsAccum>this.boidsDt&&(this.boidsAccum=this.boidsDt),{simMinuteSteps:n,boidsSteps:a}}get boidsAlpha(){return Math.min(1,Math.max(0,this.boidsAccum/this.boidsDt))}reset(){this.simTimeMin=0,this.simMinuteAccum=0,this.boidsAccum=0}},ia=class{constructor(e){Y(this,"capacity",61),Y(this,"points",[]),this.reset(e)}reset(e){this.points=[];for(let t=-60;t<=0;t++)this.points.push({simMin:t,temperature:e.temperature,dissolved_oxygen:e.dissolved_oxygen,ph:e.ph,turbidity:e.turbidity})}seedWithDeltas(e,t,n=0){let a=e.temperature-t.delta_temp,s=e.dissolved_oxygen-t.delta_do,i=e.ph-t.delta_ph;this.points=[];for(let r=-60;r<=0;r++){let l=(r+60)/60;this.points.push({simMin:Math.floor(n)+r,temperature:a+(e.temperature-a)*l,dissolved_oxygen:s+(e.dissolved_oxygen-s)*l,ph:i+(e.ph-i)*l,turbidity:e.turbidity})}}push(e,t){this.points.push({simMin:e,temperature:t.temperature,dissolved_oxygen:t.dissolved_oxygen,ph:t.ph,turbidity:t.turbidity}),this.points.length>this.capacity&&this.points.shift()}getDeltas(e){let t=this.points[0];return{delta_temp:e.temperature-t.temperature,delta_do:e.dissolved_oxygen-t.dissolved_oxygen,delta_ph:e.ph-t.ph}}snapshot(){return this.points.slice()}};function Pr(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ra=class{constructor(e=20261221){Y(this,"fishCount",ht.physiology.fish_count),Y(this,"maxConcurrent",ht.physiology.max_concurrent_deaths),Y(this,"accumulatedH",0),Y(this,"targetDead",0),Y(this,"frailtyOrder",[]),Y(this,"nextFrailtyIdx",0),Y(this,"pendingQueue",[]),Y(this,"resetCounter",0),this.shuffleFrailty(e)}shuffleFrailty(e){let t=Pr(e),n=Array.from({length:this.fishCount},(a,s)=>s);for(let a=n.length-1;a>0;a--){let s=Math.floor(t()*(a+1)),i=n[a];n[a]=n[s],n[s]=i}this.frailtyOrder=n,this.nextFrailtyIdx=0,this.pendingQueue=[]}stepSimMinute(e){e>0&&(this.accumulatedH+=e/60);let t=Math.exp(-this.accumulatedH),n=Math.max(0,Math.min(this.fishCount,this.fishCount-Math.round(this.fishCount*t)));if(n>this.targetDead){let a=n-this.targetDead;this.targetDead=n;for(let s=0;s<a&&this.nextFrailtyIdx<this.fishCount;s++)this.pendingQueue.push(this.frailtyOrder[this.nextFrailtyIdx++])}}popNextDeaths(e){let t=[],n=Math.max(0,this.maxConcurrent-e);for(;n>0&&this.pendingQueue.length>0;)t.push(this.pendingQueue.shift()),n--;return t}reset(){this.accumulatedH=0,this.targetDead=0,this.resetCounter++,this.shuffleFrailty(20261221+this.resetCounter*7919)}};function Er(o){return 14.62-.3898*o+.006969*o*o-5897e-8*o*o*o}var la=class{constructor(){Y(this,"mode","idle"),Y(this,"powerTemp",0),Y(this,"powerAer",0),Y(this,"elapsedSimMin",0),Y(this,"recoveredSimMin",null),Y(this,"coastUntilRealMs",0),Y(this,"trace",[]),Y(this,"tempIntegral",0),Y(this,"tempPrevError",0),Y(this,"doIntegral",0),Y(this,"holdCounter",0)}start(e){let t=ht.pid;this.mode="running",this.elapsedSimMin=0,this.recoveredSimMin=null,this.coastUntilRealMs=0,this.holdCounter=0,this.tempIntegral=0,this.tempPrevError=e.temperature-t.temp.setpoint,this.doIntegral=0,this.powerTemp=0,this.powerAer=0,this.trace=[{simMin:0,temp:e.temperature,powerTemp:0,powerAer:0}]}stop(e=!1){this.mode="idle",this.powerTemp=0,this.powerAer=0,this.coastUntilRealMs=0,e&&(this.trace=[],this.recoveredSimMin=null,this.elapsedSimMin=0)}stepSimMinute(e,t){if(this.mode!=="running")return this.mode==="recovered"&&t<this.coastUntilRealMs?(this.powerAer=15,this.powerTemp=0):(this.powerAer=0,this.powerTemp=0),e;let n=ht.pid,a=ht.sliders;this.elapsedSimMin+=1;let s=e.temperature-n.temp.setpoint,i=s-this.tempPrevError,r=this.tempIntegral+s,l=n.temp.kp*s+n.temp.ki*r+n.temp.kd*i;(l>100&&s>0||l<0&&s<0)&&(r=this.tempIntegral,l=n.temp.kp*s+n.temp.ki*this.tempIntegral+n.temp.kd*i),this.tempIntegral=r,this.tempPrevError=s,this.powerTemp=Math.max(0,Math.min(100,l));let c=e.temperature+n.temp.ambient_drift-n.temp.cooling_gain*this.powerTemp;c=Math.max(a.temperature.min,Math.min(a.temperature.max,c));let d=n.do.setpoint-e.dissolved_oxygen,u=this.doIntegral+d,h=n.do.kp*d+n.do.ki*u;(h>100&&d>0||h<0&&d<0)&&(u=this.doIntegral,h=n.do.kp*d+n.do.ki*this.doIntegral),this.doIntegral=u;let p=Math.max(0,Math.min(100,h));this.powerAer=Math.max(p,this.powerTemp>5?Math.min(45,this.powerTemp*.45):0);let w=Er(c),m=e.dissolved_oxygen+n.do.kla*(this.powerAer/100)*(w-e.dissolved_oxygen)-n.do.resp*(c/27);m=Math.max(a.dissolved_oxygen.min,Math.min(a.dissolved_oxygen.max,m));let g=e.turbidity-n.turbidity.rate*(e.turbidity-n.turbidity.target);g=Math.max(a.turbidity.min,Math.min(a.turbidity.max,g));let f=e.ph-n.ph.rate*(e.ph-n.ph.target);f=Math.max(a.ph.min,Math.min(a.ph.max,f)),this.trace.push({simMin:this.elapsedSimMin,temp:c,powerTemp:this.powerTemp,powerAer:this.powerAer}),this.trace.length>120&&this.trace.shift();let y=n.done;return Math.abs(c-n.temp.setpoint)<y.temp_tol&&Math.abs(m-n.do.setpoint)<y.do_tol&&g<y.ntu_max&&f>=y.ph_range[0]&&f<=y.ph_range[1]?(this.holdCounter++,this.holdCounter>=y.hold_min&&(this.mode="recovered",this.recoveredSimMin=this.elapsedSimMin,this.coastUntilRealMs=t+1e4,this.powerTemp=0,this.powerAer=15)):this.holdCounter=0,{temperature:c,dissolved_oxygen:m,ph:f,turbidity:g}}getState(e){let t=this.powerAer,n=this.powerTemp;return this.mode==="recovered"&&(t=e<this.coastUntilRealMs?15:0,n=0),{mode:this.mode,powerTemp:n,powerAer:t,activePower:Math.max(n,t),elapsedSimMin:this.elapsedSimMin,recoveredSimMin:this.recoveredSimMin,coastUntilRealMs:this.coastUntilRealMs,trace:this.trace.slice()}}};function Tr(o){return o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2}var ca=class{constructor(e){Y(this,"clock",new sa),Y(this,"history"),Y(this,"mortality",new ra),Y(this,"pid",new la),Y(this,"inference"),Y(this,"presetAnim",null),Y(this,"onResetCallbacks",[]),this.store=e,this.history=new ia(e.get().sensors),this.inference=new aa({onResult:(t,n)=>{let a=this.store.get(),s=tn(a.sensors,a.deltas,t,a.physiology);this.store.set({ml:t,backendConnected:n,fused:s})}})}async init(){await this.inference.init(),this.recomputeTelemetry()}setActive(e){this.inference.setActive(e)}dispose(){this.inference.dispose()}onReset(e){this.onResetCallbacks.push(e)}isPresetAnimating(){return this.presetAnim!==null}hydrateFromDatabase(e,t){this.presetAnim=null,this.history.seedWithDeltas(e,t,this.clock.simTimeMin),this.store.set({sensors:{...e},deltas:{...t},history:this.history.snapshot(),activePreset:null}),this.recomputeTelemetry()}applyExternalSensors(e,t){this.presetAnim=null;let n=performance.now();this.pid.mode==="running"&&this.pid.stop(!1),t?this.history.seedWithDeltas(e,t,this.clock.simTimeMin):this.history.push(Math.floor(this.clock.simTimeMin),e),this.store.set({sensors:{...e},deltas:t?{...t}:this.history.getDeltas(e),history:this.history.snapshot(),activePreset:null,pid:this.pid.getState(n)}),this.recomputeTelemetry()}resetTankTo(e,t){this.presetAnim=null,this.pid.stop(!0),this.mortality.reset(),this.clock.reset(),this.clock.timescale=ht.sim.timescale_default,t?this.history.seedWithDeltas(e,t,0):this.history.reset(e);let n=ht.physiology.fish_count;this.store.set({sensors:{...e},deltas:t?{...t}:{delta_temp:0,delta_do:0,delta_ph:0},history:this.history.snapshot(),simTimeMin:0,timescale:ht.sim.timescale_default,activePreset:null,pid:this.pid.getState(performance.now()),aliveCount:n,deadCount:0,dyingCount:0,fishAliveMask:new Array(n).fill(!0),manualOverrideUntilMs:0}),this.recomputeTelemetry();for(let a of this.onResetCallbacks)a()}setTimescale(e){let t=Math.max(1,Math.min(1e3,Math.round(e)));this.clock.timescale=t,this.store.set({timescale:t})}togglePaused(){this.clock.paused=!this.clock.paused,this.store.set({paused:this.clock.paused})}handleUserSensorChange(e,t){this.presetAnim=null;let n=performance.now(),a=this.store.get().manualOverrideUntilMs;this.pid.mode==="running"&&(this.pid.stop(!1),a=n+1500);let s={...this.store.get().sensors,[e]:t};this.store.set({sensors:s,activePreset:null,manualOverrideUntilMs:a,pid:this.pid.getState(n)}),this.recomputeTelemetry()}applyPondShortcut(e){let{temperature:t,dissolved_oxygen:n,ph:a}=ht.sliders,s=e===1?{temperature:t.max,dissolved_oxygen:n.min,ph:a.max,turbidity:9}:null;s&&(this.presetAnim=null,e===1&&this.pid.mode==="running"&&this.pid.stop(!1),this.store.set({sensors:{...this.store.get().sensors,...s},activePreset:null,pid:this.pid.getState(performance.now())}),this.recomputeTelemetry())}applyPreset(e){let t=ht.presets[e];if(this.pid.mode==="running"&&this.pid.stop(!1),typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){this.presetAnim=null,this.store.set({sensors:{...t},activePreset:e,pid:this.pid.getState(performance.now())}),this.recomputeTelemetry();return}this.presetAnim={from:{...this.store.get().sensors},to:{...t},startMs:performance.now(),durationMs:1200},this.store.set({activePreset:e,pid:this.pid.getState(performance.now())})}togglePid(){let e=performance.now();this.pid.mode==="running"?this.pid.stop(!1):(this.presetAnim=null,this.pid.start(this.store.get().sensors)),this.store.set({pid:this.pid.getState(e),activePreset:null})}resetTank(){let e=ht.presets.P1_OPTIMAL;this.presetAnim=null,this.pid.stop(!0),this.mortality.reset(),this.clock.reset(),this.clock.timescale=ht.sim.timescale_default,this.history.reset(e);let t=ht.physiology.fish_count;this.store.set({sensors:{...e},deltas:{delta_temp:0,delta_do:0,delta_ph:0},history:this.history.snapshot(),simTimeMin:0,timescale:ht.sim.timescale_default,activePreset:"P1_OPTIMAL",pid:this.pid.getState(performance.now()),aliveCount:t,deadCount:0,dyingCount:0,fishAliveMask:new Array(t).fill(!0),manualOverrideUntilMs:0}),this.recomputeTelemetry();for(let n of this.onResetCallbacks)n()}tickFrame(e){let t=performance.now(),n=this.store.get().sensors,a=!1;if(this.presetAnim){let u=(t-this.presetAnim.startMs)/this.presetAnim.durationMs,h=u>=1?1:Tr(Math.max(0,u)),{from:p,to:w}=this.presetAnim;n={temperature:p.temperature+(w.temperature-p.temperature)*h,dissolved_oxygen:p.dissolved_oxygen+(w.dissolved_oxygen-p.dissolved_oxygen)*h,ph:p.ph+(w.ph-p.ph)*h,turbidity:p.turbidity+(w.turbidity-p.turbidity)*h},a=!0,u>=1&&(this.presetAnim=null)}let{simMinuteSteps:s,boidsSteps:i}=this.clock.advance(e);for(let u=0;u<s;u++){this.pid.mode==="running"?(n=this.pid.stepSimMinute(n,t),a=!0):this.pid.mode==="recovered"&&this.pid.stepSimMinute(n,t);let h=en(n,this.mortality.accumulatedH);this.mortality.stepSimMinute(h.hazardPerH),this.history.push(Math.floor(this.clock.simTimeMin),n)}let r=this.history.getDeltas(n),l=en(n,this.mortality.accumulatedH),c=a||s>0?this.inference.evaluate(n,r):this.store.get().ml,d=tn(n,r,c,l);return this.store.set({sensors:n,deltas:r,history:s>0?this.history.snapshot():this.store.get().history,simTimeMin:this.clock.simTimeMin,physiology:l,ml:c,fused:d,pid:this.pid.getState(t)}),{boidsSteps:i}}recomputeTelemetry(){let e=this.store.get(),t=this.history.getDeltas(e.sensors),n=en(e.sensors,this.mortality.accumulatedH),a=this.inference.evaluate(e.sensors,t),s=tn(e.sensors,t,a,n);this.store.set({deltas:t,physiology:n,ml:a,fused:s})}},xs={temperature:ht.sliders.temperature.default,dissolved_oxygen:ht.sliders.dissolved_oxygen.default,ph:ht.sliders.ph.default,turbidity:ht.sliders.turbidity.default};function Fr(o){let e=[];for(let t=-60;t<=0;t++)e.push({simMin:t,temperature:o.temperature,dissolved_oxygen:o.dissolved_oxygen,ph:o.ph,turbidity:o.turbidity});return e}function kr(){let o=new URLSearchParams(window.location.search),e=document.documentElement.dataset.quality,t=e==="high"||e==="medium"||e==="low",n=t?e:"high",a=o.get("theme")==="light"?"light":"dark",s=C0[1].hour,i="summer",r=ht.physiology.fish_count;return{sensors:{...xs},deltas:{delta_temp:0,delta_do:0,delta_ph:0},history:Fr(xs),simTimeMin:0,timescale:ht.sim.timescale_default,paused:!1,backendConnected:!1,ml:{tier:"rules-approx",sklearnVersion:"1.6.1",latencyMs:null,m1Status:1,m1Label:"STABLE",m1Proba:[0,1],m2Survival:92.93,m3Status:1,m3Label:"SAFE",m3PRisk:0,parityOk:null,parityMismatches:0},physiology:{stressTemp:0,stressDo:0,stressPh:0,stressTurb:0,combinedStress:0,hazardPerH:0,accumulatedH:0,acuteSurvival:1},fused:{healthStatus:"STABLE",reasons:[{label:"ALL PARAMETERS NOMINAL",severity:"ok"}],forecastStatus:"SAFE",forecastRiskProb:0,forecastReasons:[],fusedSurvival:92.93,outlook6h:92.93,ood:{temperature:!1,dissolved_oxygen:!1,ph:!1,turbidity:!1,delta_temp:!1,delta_do:!1,delta_ph:!1},oodSummary:null,recommendations:[{rank:1,sensor:"temperature",severity:"ok",text:"Temperature is on the stable side of the dataset line (28\xB0C); maintain standard circulation schedule."},{rank:2,sensor:"dissolved_oxygen",severity:"ok",text:"Dissolved Oxygen is within safe limits; keep automatic aeration on standby mode."},{rank:3,sensor:"water",severity:"ok",text:"Water clarity and pH are balanced; continue routine feeding and hourly IoT logging."}],targetDead:0},aliveCount:r,deadCount:0,dyingCount:0,fishAliveMask:new Array(r).fill(!0),pid:{mode:"idle",powerTemp:0,powerAer:0,activePower:0,elapsedSimMin:0,recoveredSimMin:null,coastUntilRealMs:0,trace:[]},cameraPreset:"ISO",cameraTour:!1,activePreset:"P1_OPTIMAL",hudHidden:o.get("ui")==="0"||o.get("embed")==="1",hudAutoHide:!1,leftCollapsed:!1,rightCollapsed:!1,showProbeLabels:!matchMedia("(max-width:950px), (max-height:540px)").matches,showDiagnostics:!1,theme:a,timeOfDay:s,season:i,quality:n,qualityLocked:!0,presentMode:o.get("present")==="1",debugMode:o.get("debug")==="1"&&o.get("present")!=="1",manualOverrideUntilMs:0,perf:{fps:60,frameMs:16.6,drawCalls:0,triangles:0,heapMb:null}}}var da=class{constructor(e=kr()){Y(this,"state"),Y(this,"listeners",new Set),this.state=e}get(){return this.state}set(e){let t=this.state;this.state={...t,...e};for(let n of this.listeners)n(this.state,t)}setSensor(e,t,n=!0){let a={sensors:{...this.state.sensors,[e]:t}};n&&(a.activePreset=null),this.set(a)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}};function Dr(){let o=document.createElement("div");o.className="panel-section pid-trace-section",o.hidden=!0;let e=document.createElement("div");e.className="section-hdr";let t=document.createElement("span");t.className="label-caps",t.textContent="CTRL \xB7 PID TRACE";let n=document.createElement("span");n.className="mono",n.style.fontSize="10.5px",n.style.color="var(--teal-ink)";let a=document.createTextNode("");n.appendChild(a),e.append(t,n);let s=document.createElement("canvas");s.className="pid-trace-canvas",s.width=308,s.height=82;let i=s.getContext("2d"),r=document.createElement("div");r.className="pid-trace-legend mono";let l=document.createElement("span");l.textContent="TEMP (\xB0C) vs 27.0 SP";let c=document.createElement("span");c.textContent="ACTUATOR PWR (%)",r.append(l,c),o.append(e,s,r);let d=-1,u="",h="";return{el:o,update(p,w="light"){let m=p.mode!=="idle"||p.trace.length>0;if(o.hidden=!m,!m)return;let g="";if(p.mode==="running")g=`ACTIVE \xB7 PWR ${Math.round(p.activePower)}%`;else if(p.mode==="recovered"&&p.recoveredSimMin!==null){let L=Math.round(p.recoveredSimMin),I=String(Math.floor(L/60)).padStart(2,"0"),V=String(L%60).padStart(2,"0");g=`RECOVERED \xB7 ${I}:${V} sim`}if(g!==u&&(u=g,a.data=g),p.trace.length===d&&w===h)return;d=p.trace.length,h=w;let f=s.width,y=s.height;i.clearRect(0,0,f,y);let b=ht.pid.temp.setpoint,M=25,S=33,P=L=>y-6-Math.max(0,Math.min(1,(L-M)/(S-M)))*(y-12),T=L=>y-4-Math.max(0,Math.min(1,L/100))*(y-8);i.save(),i.lineWidth=1,i.setLineDash([2,3]),i.strokeStyle=w==="light"?"rgba(13, 148, 136, 0.72)":"rgba(14, 165, 164, 0.55)";let A=Math.round(P(b))+.5;i.beginPath(),i.moveTo(0,A),i.lineTo(f,A),i.stroke(),i.strokeStyle=w==="light"?"rgba(217, 119, 6, 0.72)":"rgba(245, 158, 11, 0.5)";let k=Math.round(P(28))+.5;i.beginPath(),i.moveTo(0,k),i.lineTo(f,k),i.stroke(),i.restore();let E=p.trace.slice(-60);if(!(E.length<2)){i.beginPath();for(let L=0;L<E.length;L++){let I=L/Math.max(1,E.length-1)*f,V=Math.max(E[L].powerTemp,E[L].powerAer),O=T(V);L===0&&i.moveTo(I,y),i.lineTo(I,O)}i.lineTo(f,y),i.closePath(),i.fillStyle=w==="light"?"rgba(13, 148, 136, 0.20)":"rgba(14, 165, 164, 0.16)",i.fill(),i.beginPath();for(let L=0;L<E.length;L++){let I=L/Math.max(1,E.length-1)*f,V=P(E[L].temp);L===0?i.moveTo(I,V):i.lineTo(I,V)}i.strokeStyle=w==="light"?"#0A1B24":"#E7EEF2",i.lineWidth=1.8,i.stroke()}}}}var ma="http://www.w3.org/2000/svg";function g0(o,e,t,n){let a=document.createElementNS(ma,"svg");return a.setAttribute("width",String(o)),a.setAttribute("height",String(e)),a.setAttribute("viewBox",t),a.setAttribute("fill","none"),a.setAttribute("class",n),a}function T0(o,e,t,n,a=1.8){let s=document.createElementNS(ma,"line");s.setAttribute("x1",String(e)),s.setAttribute("y1",String(t)),s.setAttribute("x2",String(n)),s.setAttribute("y2",String(t)),s.setAttribute("stroke","currentColor"),s.setAttribute("stroke-width",String(a)),s.setAttribute("stroke-linecap","round"),o.appendChild(s)}function _r(o=14){let e=g0(o,o,"0 0 24 24","pulse-icon");e.setAttribute("fill","currentColor");for(let[t,n,a]of[[7,7.5,2.2],[13.5,5.5,2],[17.5,11,2.1],[10,14,2.3],[15.5,17.5,1.95]]){let s=document.createElementNS(ma,"circle");s.setAttribute("cx",String(t)),s.setAttribute("cy",String(n)),s.setAttribute("r",String(a)),e.appendChild(s)}return e}function Ir(o=18){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[10,3,14],[9.5,5.5,11],[13,5.5,14.5],[9.5,8,11],[13,8,14.5],[9.5,10.5,11],[13,10.5,14.5],[8,13,16],[6.5,15.5,17.5],[6.5,18,17.5],[8.5,20.5,15.5]];for(let[n,a,s]of t)T0(e,n,a,s,1.7);return e}function Nr(o=18){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[13.5,4.5,17.5],[12.5,7,18.5],[7,9.5,11.5],[14,9.5,17],[5,12,13.5],[4.5,14.5,14],[17,14.5,19],[5.5,17,13],[16.5,17,19.5],[7.5,19.5,11]];for(let[n,a,s]of t)T0(e,n,a,s,1.7);return e}function Lr(o=18){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[11.5,3.5,12.5],[10,6,14],[8.5,8.5,15.5],[7,11,17],[6,13.5,18],[5.5,16,18.5],[6.5,18.5,17.5],[9,21,15]];for(let[n,a,s]of t)T0(e,n,a,s,1.7);return e}function zr(o=18){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[9,4,15],[6.5,6.5,13],[15.5,6.5,17.5],[4.5,9,19.5],[4,11.5,10.5],[13.5,11.5,20],[4.5,14,19.5],[6.5,16.5,11.5],[14.5,16.5,17.5],[9,19,15]];for(let[n,a,s]of t)T0(e,n,a,s,1.7);return e}function Ms(o=16){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[8,3.5,16],[5,6.5,19],[5,9.5,10],[14,9.5,19],[5.5,12.5,10.5],[13.5,12.5,18.5],[6.5,15.5,17.5],[8.5,18.5,15.5],[11,21,13]];for(let[n,a,s]of t)T0(e,n,a,s,1.8);return e}function Rr(o=16){let e=g0(o,o,"0 0 24 24","pulse-icon"),t=[[11.5,4,12.5],[9.8,7,14.2],[8.2,10,10.6],[13.4,10,15.8],[6.5,13,10.6],[13.4,13,17.5],[5,16,19],[3.5,19,10.5],[13.5,19,20.5]];for(let[n,a,s]of t)T0(e,n,a,s,1.8);return e}var Ur={safe:"rgba(103, 232, 249, 0.50)",warning:"rgba(246, 196, 83, 0.55)",lethal:"rgba(255, 107, 107, 0.58)"},Br={temperature:"Temperature",dissolved_oxygen:"Dissolved Oxygen",ph:"pH",turbidity:"Turbidity"};function Vr(o){return o==="temperature"?Ir(16):o==="dissolved_oxygen"?Nr(16):o==="ph"?Lr(16):zr(16)}function Or(o,e){let t=ht.recs;return o==="temperature"?e>t.crit_temp?"critical":e>t.temp_high||e<t.temp_low?"warning":"ok":o==="dissolved_oxygen"?e<t.crit_do?"critical":e<t.do_low?"warning":"ok":o==="ph"?e<t.crit_ph_low||e>t.crit_ph_high?"critical":e<t.ph_low||e>t.ph_high?"warning":"ok":e>t.crit_ntu?"critical":e>t.ntu_high?"warning":"ok"}function $r(o){let e=[];for(let[t,n,a]of o.zones){let s=(S0(o,t)*100).toFixed(2),i=(S0(o,n)*100).toFixed(2),r=Ur[a];e.push(`${r} ${s}%`,`${r} ${i}%`)}return`linear-gradient(90deg, ${e.join(", ")})`}function Wr(o,e){let t=ht.sliders[o],n=ht.envelope[o],a=document.createElement("div");a.className="sensor-slider-block";let s=document.createElement("div");s.className="slider-hdr";let i=document.createElement("label");i.className="slider-title-wrap",i.htmlFor=`slider-${o}`;let r=document.createElement("span");r.textContent=Br[o],i.append(Vr(o),r);let l=document.createElement("div");l.className="slider-readout";let c=document.createElement("span");c.className="slider-num mono";let d=document.createTextNode("");c.appendChild(d);let u=document.createElement("span");u.className="slider-unit",u.textContent=t.unit?`\u2009${t.unit}`:"",l.append(c,u),s.append(i,l);let h=document.createElement("div");h.className="slider-track-container";let p=S0(t,n[0])*100,w=S0(t,n[1])*100,m=document.createElement("div");m.className="train-bracket",m.style.left=`${p.toFixed(2)}%`,m.style.width=`${Math.max(1.2,w-p).toFixed(2)}%`;let g=document.createElement("span");g.className="train-bracket-lbl",g.textContent="TRAIN",m.appendChild(g);let f=document.createElement("input");f.id=`slider-${o}`,f.type="range",f.className="aq-range",f.style.background=$r(t);let y=t.scale==="sqrt";y?(f.min="0",f.max="1000",f.step="1"):(f.min=String(t.min),f.max=String(t.max),f.step=String(t.step));let b=t.default,M="",S="",P=T=>{b=T;let A=T.toFixed(t.dp);A!==M&&(M=A,d.data=A);let k=Or(o,T);if(k!==S&&(S=k,c.setAttribute("data-state",k)),y){let E=String(Math.round(S0(t,T)*1e3));f.value!==E&&(f.value=E)}else{let E=String(T);Number(f.value)!==T&&(f.value=E)}};return f.addEventListener("input",()=>{let T=y?rs(t,Number(f.value)/1e3):Number(f.value);P(T),e(T)}),f.addEventListener("keydown",T=>{if(T.key==="PageUp"||T.key==="PageDown"){T.preventDefault();let A=T.key==="PageUp"?1:-1,k=t.step*10*A,E=Math.max(t.min,Math.min(t.max,Number((b+k).toFixed(t.dp+1))));P(E),e(E)}}),P(t.default),h.append(m,f),a.append(s,h),{el:a,setValue(T){P(T)}}}var uo="http://www.w3.org/2000/svg";function Ss(o){let e=document.createElementNS(uo,"svg");e.setAttribute("width","14"),e.setAttribute("height","14"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","2.2"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round");let t=document.createElementNS(uo,"polyline");return t.setAttribute("points",o==="left"?"15 18 9 12 15 6":"9 18 15 12 9 6"),e.appendChild(t),e}function As(o){let e=document.createElementNS(uo,"svg");if(e.setAttribute("width","13"),e.setAttribute("height","13"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.9"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),o==="light"){let t=document.createElementNS(uo,"path");t.setAttribute("d","M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"),e.appendChild(t)}else{let t=document.createElementNS(uo,"circle");t.setAttribute("cx","12"),t.setAttribute("cy","12"),t.setAttribute("r","4");let n=document.createElementNS(uo,"path");n.setAttribute("d","M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"),e.append(t,n)}return e}function Hr(){let o=document.createElementNS(uo,"svg");o.setAttribute("width","13"),o.setAttribute("height","13"),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.9"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round");let e=document.createElementNS(uo,"path");return e.setAttribute("d","M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"),o.appendChild(e),o}function qr(){let o=document.createElementNS(uo,"svg");o.setAttribute("width","14"),o.setAttribute("height","14"),o.setAttribute("viewBox","0 0 24 24"),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.85"),o.setAttribute("stroke-linecap","round");let e=document.createElementNS(uo,"circle");e.setAttribute("cx","12"),e.setAttribute("cy","12"),e.setAttribute("r","3");let t=document.createElementNS(uo,"path");return t.setAttribute("d","M12 2v4M12 18v4M2 12h4M18 12h4"),o.append(e,t),o}function Cs(o){let e=document.createElementNS(uo,"svg");if(e.setAttribute("width","11"),e.setAttribute("height","11"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","currentColor"),o){let t=document.createElementNS(uo,"polygon");t.setAttribute("points","6 4 20 12 6 20 6 4"),e.appendChild(t)}else{let t=document.createElementNS(uo,"rect");t.setAttribute("x","5"),t.setAttribute("y","4"),t.setAttribute("width","5"),t.setAttribute("height","16"),t.setAttribute("rx","1");let n=document.createElementNS(uo,"rect");n.setAttribute("x","14"),n.setAttribute("y","4"),n.setAttribute("width","5"),n.setAttribute("height","16"),n.setAttribute("rx","1"),e.append(t,n)}return e}function Yr(o){let e=(o%24+24)%24,t=Math.round(e*60)%1440,n=String(Math.floor(t/60)).padStart(2,"0"),a=String(t%60).padStart(2,"0");return`${n}:${a}`}var jr=[{key:1,title:"Critical",sub:"36\xB0C \xB7 O\u2082 1 \xB7 pH 10 \xB7 9 NTU",matches:o=>o.temperature===ht.sliders.temperature.max&&o.dissolved_oxygen===ht.sliders.dissolved_oxygen.min&&o.ph===ht.sliders.ph.max&&o.turbidity>=9}],C0=[{label:"Dawn",hour:6.5},{label:"Noon",hour:12},{label:"Sunset",hour:18},{label:"Night",hour:20.5}],Xr=[{key:"spring",label:"Spring"},{key:"summer",label:"Summer"},{key:"autumn",label:"Autumn"},{key:"winter",label:"Winter"}],Kr=[{num:"1",label:"Tank",preset:"ISO"},{num:"2",label:"Front",preset:"FRONT"},{num:"3",label:"Aerator",preset:"AERATOR"},{num:"4",label:"Roots",preset:"DRIFTWOOD"},{num:"5",label:"Above",preset:"TOP"},{num:"6",label:"Dive",preset:"UNDERWATER"},{num:"7",label:"Macro",preset:"MACRO"},{num:"8",label:"Lab",preset:"LAB_WIDE"},{num:"9",label:"Nile",preset:"NILE_VISTA"},{num:"0",label:"Reset",preset:null}];function Is(o,e){let t=document.createElementNS(uo,"svg");t.setAttribute("viewBox","0 0 52 52"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-width","3.7"),e&&t.setAttribute("class",e);for(let[n,a]of o)for(let[s,i]of a){let r=document.createElementNS(uo,"line");r.setAttribute("x1",String(s)),r.setAttribute("x2",String(i)),r.setAttribute("y1",String(n)),r.setAttribute("y2",String(n)),t.appendChild(r)}return t}function Gr(){return Is([[6,[[21,31]]],[11.5,[[11,16],[21,31],[36,41]]],[17,[[9,20],[32,43]]],[22.5,[[5,16],[36,47]]],[28.5,[[5,16],[36,47]]],[34,[[9,20],[32,43]]],[39.5,[[11,16],[21,31],[36,41]]],[45,[[21,31]]]],"brand-gear-svg")}function Zr(){return Is([[5.5,[[24,28]]],[11,[[19,33]]],[16.5,[[15,22],[30,37]]],[22,[[13,19],[25,27],[33,39]]],[27.5,[[12,18],[25,27],[34,40]]],[33,[[10,42]]],[38.5,[[6,46]]],[45.5,[[21,31]]]],"hud-notif-svg")}function Qr(o,e){let t=document.createElement("div");t.className="panel-dock panel-dock-right";let n=document.createElement("aside");n.className="hud-panel panel-surface",n.setAttribute("aria-label","Pond Controls");let a=document.createElement("button");a.type="button",a.className="panel-chevron-btn panel-chevron-right",a.title="Collapse / Expand Right Panel",a.appendChild(Ss("right")),a.addEventListener("click",()=>o.onToggleCollapse());let s=document.createElement("div");s.className="panel-hdr-bar";let i=document.createElement("span");i.className="label-caps panel-hdr-title",i.textContent="Pond Controls";let r=document.createElement("button");r.type="button",r.className="gear-toggle-btn",r.title="World & Camera Settings",r.setAttribute("aria-label","World and Camera Settings"),r.setAttribute("aria-expanded","false"),r.appendChild(Gr()),s.append(i,r);let l=document.createElement("div");l.className="tab-pane";let c=document.createElement("div");c.className="panel-section";let d=document.createElement("div");d.className="sliders-stack";let u=new Map,h=["temperature","dissolved_oxygen","ph","turbidity"];for(let $ of h){let ce=Wr($,Mt=>o.onSensorChange($,Mt));u.set($,ce),d.appendChild(ce.el)}c.appendChild(d);let p=new Map,w=document.createElement("div");w.className="panel-section";let m=document.createElement("div");m.className="actions-stack";let g=document.createElement("div");g.className="actions-dual-row";let f=document.createElement("button");f.type="button",f.className="btn-critical",f.title="Set Critical pond levels (36\xB0C \xB7 DO 1 \xB7 pH 10 \xB7 9 NTU)",f.textContent="Critical",f.setAttribute("aria-pressed","false"),f.addEventListener("click",()=>o.onPreset(1)),p.set(jr[0],f);let y=document.createElement("button");y.type="button",y.className="btn-pid",y.setAttribute("data-running","false");let b=document.createElement("span"),M=document.createTextNode("PID Recovery");b.appendChild(M);let S=document.createElement("span");S.className="mono";let P=document.createTextNode("");S.appendChild(P),y.append(b,S),y.addEventListener("click",()=>o.onTogglePid()),g.append(f,y);let T=document.createElement("div");T.className="actions-dual-row";let A=document.createElement("button");A.type="button",A.className="btn-reset",A.title="Reset pond & database to optimal baseline",A.textContent="Reset pond",A.addEventListener("click",()=>o.onReset());let k=document.createElement("button");k.type="button",k.className="btn-feed",k.title="Drop feed pellets into the pond";let E=document.createElement("span");E.textContent="Feed",k.append(_r(14),E),k.addEventListener("click",()=>o.onFeedPond()),T.append(A,k);let L=document.createElement("div");L.className="override-banner mono",L.textContent="MANUAL OVERRIDE",L.hidden=!0,m.append(g,T,L),w.appendChild(m);let I=Dr();l.append(c,w,I.el);let V=document.createElement("div");V.className="world-drawer panel-surface",V.hidden=!0;let O=document.createElement("div");O.className="panel-hdr-bar";let B=document.createElement("span");B.className="label-caps panel-hdr-title",B.textContent="World & Camera";let j=document.createElement("button");j.type="button",j.className="hud-notif-close",j.setAttribute("aria-label","Close settings"),j.textContent="\xD7",O.append(B,j),V.appendChild(O);let ae=document.createElement("div");ae.className="panel-section world-section";let he=document.createElement("div");he.className="world-tools-row";let ie=document.createElement("button");ie.type="button",ie.className="pill-tool-btn world-pill-btn",ie.title="Switch Light / Dark Theme";let Ke=document.createElement("span"),D=document.createTextNode("Light");Ke.appendChild(D),ie.append(As("dark"),Ke),ie.addEventListener("click",()=>o.onToggleTheme());let _=document.createElement("button");_.type="button",_.className="pill-tool-btn world-pill-btn",_.title="Hide UI (H) \xB7 Hover Auto-Hide (Shift+H)";let se=document.createElement("span");se.textContent="Hide UI",_.append(Hr(),se),_.addEventListener("click",()=>o.onToggleHud());let R=document.createElement("button");if(R.type="button",R.className="icon-toggle-btn world-probe-btn",R.title="Toggle 3D Probe Labels",R.setAttribute("aria-label","Toggle 3D Probe Labels"),R.setAttribute("aria-pressed","true"),R.appendChild(qr()),R.addEventListener("click",()=>o.onToggleProbes()),he.append(ie,_,R),e){let $=document.createElement("button");$.type="button",$.className="pill-tool-btn world-log-btn mono",$.title="Save current 3D pond reading to local history",$.textContent="Save";let ce=!1;$.addEventListener("click",()=>{ce||(ce=!0,$.textContent="Saving\u2026",e().then(Mt=>{$.textContent=Mt?"Saved \u2713":"Offline",$.setAttribute("data-saved",Mt?"true":"false"),window.setTimeout(()=>{$.textContent="Save",$.removeAttribute("data-saved"),ce=!1},1600)}).catch(()=>{$.textContent="Save",ce=!1}))}),he.appendChild($)}ae.appendChild(he);let pe=document.createElement("div");pe.className="panel-section world-section";let oe=document.createElement("div");oe.className="section-hdr";let we=document.createElement("span");we.className="label-caps",we.textContent="Time of Day";let Z=document.createElement("span");Z.className="time-hdr-right";let U=document.createElement("button");U.type="button",U.className="time-auto-btn mono",U.textContent="Auto",U.title="Cinematic day/night cycle (M or ,)",U.setAttribute("aria-pressed","false"),U.addEventListener("click",()=>o.onToggleCinematicTime());let G=document.createElement("span");G.className="world-readout mono";let be=document.createTextNode("20:30");G.appendChild(be),Z.append(U,G),oe.append(we,Z);let Q=document.createElement("input");Q.type="range",Q.className="aq-range time-range",Q.min="0",Q.max="24",Q.step="0.25",Q.value="20.5",Q.setAttribute("aria-label","Time of Day"),Q.addEventListener("input",()=>{let $=Number(Q.value);o.onTimeOfDayChange($)});let le=document.createElement("div");le.className="quick-pills-row";let Ne=[];for(let $ of C0){let ce=document.createElement("button");ce.type="button",ce.className="quick-pill-btn",ce.textContent=$.label,ce.title=`${$.label} (${"UIOP"[Ne.length]} \xB7 K/L scrub \xB7 M auto)`,ce.setAttribute("aria-pressed","false"),ce.addEventListener("click",()=>o.onTimeOfDayChange($.hour)),le.appendChild(ce),Ne.push({btn:ce,hour:$.hour})}pe.append(oe,Q,le);let Ve=document.createElement("div");Ve.className="panel-section world-section";let v=document.createElement("div");v.className="section-hdr";let He=document.createElement("span");He.className="label-caps",He.textContent="Season";let De=document.createElement("span");De.className="label-caps",De.textContent="4 Seasons",v.append(He,De);let ve=document.createElement("div");ve.className="quick-pills-row";let z=new Map;for(let $ of Xr){let ce=document.createElement("button");ce.type="button",ce.className="quick-pill-btn",ce.textContent=$.label,ce.setAttribute("aria-pressed",$.key==="summer"?"true":"false"),ce.addEventListener("click",()=>o.onSeasonChange($.key)),ve.appendChild(ce),z.set($.key,ce)}Ve.append(v,ve);let te=document.createElement("div");te.className="panel-section world-section";let X=document.createElement("div");X.className="section-hdr";let me=document.createElement("span");me.className="label-caps",me.textContent="Hold Z \xD72 \xB7 X \xD74";let Ue=document.createElement("span");Ue.className="world-readout mono";let ne=document.createTextNode("T+00:00");Ue.appendChild(ne),X.append(me,Ue);let ue=document.createElement("button");ue.type="button",ue.className="speed-pause-btn",ue.title="Pause / Resume Simulation (Space)",ue.setAttribute("aria-label","Pause or Resume Simulation"),ue.appendChild(Cs(!1)),ue.addEventListener("click",()=>o.onTogglePaused()),X.prepend(ue),te.append(X);let ze=document.createElement("div");ze.className="panel-section world-section";let ke=document.createElement("div");ke.className="section-hdr";let _e=document.createElement("span");_e.className="label-caps",_e.textContent="Camera views";let xe=document.createElement("span");xe.className="label-caps",xe.textContent="F  Fullscreen",ke.append(_e,xe);let Me=document.createElement("div");Me.className="cam-numpad-grid",Me.setAttribute("role","group"),Me.setAttribute("aria-label","Camera views \xB7 Number row");let Ae=document.createElement("div");Ae.className="cam-modes";let Ce=new Map;for(let $ of Kr){let ce=document.createElement("button");ce.type="button",ce.className=$.preset===null?"cam-pad-btn cam-pad-reset":"cam-pad-btn",$.preset!==null?(ce.setAttribute("aria-pressed",$.preset==="ISO"?"true":"false"),ce.title=`Switch to ${$.label} view (Key ${$.num})`,Ce.set($.preset,ce)):ce.title="Reset camera to Iso view (Key 0)";let Mt=document.createElement("span");Mt.className="cam-pad-num mono",Mt.textContent=$.num;let wt=document.createElement("span");wt.className="cam-pad-lbl",wt.textContent=$.label,ce.append(Mt," ",wt),ce.addEventListener("click",()=>{$.preset===null?o.onResetCamera():o.onCameraPreset($.preset)}),ce.setAttribute("aria-keyshortcuts",$.num),($.preset===null?Ae:Me).appendChild(ce)}let Re=document.createTextNode("Play tour");for(let[$,ce,Mt]of[["Q","Free cam",o.onFreeCamera],["V",Re,o.onTour]]){let wt=document.createElement("button");wt.type="button",wt.className="cam-pad-btn cam-action",wt.setAttribute("aria-keyshortcuts",$),wt.title=$==="Q"?"Move with WASD and look with the mouse":"Play cinematic camera tour";let it=document.createElement("span");it.className="cam-pad-num mono",it.textContent=$,wt.append(it,ce),wt.addEventListener("click",Mt),Ae.appendChild(wt)}let rt=Re.parentElement;rt.setAttribute("aria-pressed","false");let Ze=document.createElement("div");Ze.className="cam-nav-hint mono",Ze.textContent="Drag orbit \xB7 K/L time \xB7 M auto \xB7 H hide",ze.append(ke,Me,Ae,Ze),V.append(ae,pe,Ve,te,ze);let Ie=$=>{V.hidden=!$,r.setAttribute("aria-expanded",String($))},tt=$=>{Ie($==="world")};r.addEventListener("click",$=>{$.stopPropagation(),Ie(V.hidden)}),j.addEventListener("click",$=>{$.stopPropagation(),Ie(!1)}),document.addEventListener("pointerdown",$=>{!V.hidden&&!t.contains($.target)&&Ie(!1)}),window.addEventListener("keydown",$=>{$.key==="Escape"&&!V.hidden&&Ie(!1)}),n.append(s,l),t.append(V,a,n);let Oe=!1,ft="",dt="",pt="dark",W=!0,Pe=-1,Ee="",Je=-1,at=!1,fe="",Ge=!1,Ye="",At=!1;return{el:t,setTab:tt,setCinematic($){$!==At&&(At=$,U.setAttribute("aria-pressed",String($)))},update($){$.rightCollapsed!==Oe&&(Oe=$.rightCollapsed,t.classList.toggle("collapsed",$.rightCollapsed),$.rightCollapsed&&Ie(!1),a.replaceChildren(Ss($.rightCollapsed?"left":"right")));for(let $e of h)u.get($e).setValue($.sensors[$e]);for(let[$e,ut]of p){let kt=$e.matches($.sensors)?"true":"false";ut.getAttribute("aria-pressed")!==kt&&ut.setAttribute("aria-pressed",kt)}let ce=$.pid.mode==="running",Mt=ce?"true":"false";y.getAttribute("data-running")!==Mt&&y.setAttribute("data-running",Mt);let wt=ce?"PID Active":"PID Recovery";wt!==ft&&(ft=wt,M.data=wt);let it=ce?`${Math.round($.pid.activePower)}%`:"";if(it!==dt&&(dt=it,P.data=it),L.hidden=performance.now()>$.manualOverrideUntilMs,I.update($.pid,$.theme),$.theme!==pt&&(pt=$.theme,D.data=$.theme==="light"?"Dark":"Light",ie.replaceChildren(As($.theme),Ke)),$.showProbeLabels!==W&&(W=$.showProbeLabels,R.setAttribute("aria-pressed",$.showProbeLabels?"true":"false")),$.timeOfDay!==Pe){Pe=$.timeOfDay,be.data=Yr($.timeOfDay);let $e=String(Math.round($.timeOfDay*4)/4);Number(Q.value)!==$.timeOfDay&&(Q.value=$e);for(let ut of Ne){let kt=Math.abs($.timeOfDay-ut.hour)<=.35?"true":"false";ut.btn.getAttribute("aria-pressed")!==kt&&ut.btn.setAttribute("aria-pressed",kt)}}if($.season!==Ee){Ee=$.season;for(let[$e,ut]of z)ut.setAttribute("aria-pressed",$e===$.season?"true":"false")}$.paused!==at&&(at=$.paused,ue.replaceChildren(Cs($.paused)),ue.setAttribute("aria-pressed",String($.paused)));let K=Math.floor($.simTimeMin),J=String(Math.floor(K/60)).padStart(2,"0"),Be=String(K%60).padStart(2,"0"),We=`T+${J}:${Be}`;if(We!==fe&&(fe=We,ne.data=We),$.cameraTour!==Ge&&(Ge=$.cameraTour,Re.data=Ge?"End tour":"Play tour",rt.title=Ge?"End cinematic tour":"Play cinematic tour",rt.setAttribute("aria-pressed",String(Ge)),Ze.textContent=Ge?"Tour running \xB7 H hides controls \xB7 V ends tour":"Drag to orbit \xB7 Ctrl + scroll scales UI \xB7 H hides UI"),$.cameraPreset!==Ye){Ye=$.cameraPreset;for(let[$e,ut]of Ce)ut.setAttribute("aria-pressed",$e===$.cameraPreset?"true":"false")}}}}var Jr=[{key:"temperature",code:"Temp \xB0C",min:18,max:36,lineColorDark:"#DCFAFF",lineColorLight:"#102B35",thresholds:[{value:28,color:"#F6C453"}]},{key:"dissolved_oxygen",code:"DO mg/L",min:1,max:10,lineColorDark:"#FF6B6B",lineColorLight:"#D93838",thresholds:[{value:5,color:"#F6C453"}]},{key:"ph",code:"pH",min:5,max:10,lineColorDark:"#67E8F9",lineColorLight:"#0D859B",thresholds:[{value:6.5,color:"#F6C453"},{value:8.5,color:"#F6C453"}]},{key:"turbidity",code:"NTU",min:0,max:100,lineColorDark:"#F6C453",lineColorLight:"#B87909",thresholds:[{value:30,color:"#FF6B6B"}]}];function el(){let o=document.createElement("section");o.className="bottom-strip panel-surface",o.setAttribute("aria-label","60-Minute Sensor Sparklines");let e=Jr.map(s=>{let i=document.createElement("div");i.className="spark-cell";let r=document.createElement("div");r.className="spark-hdr";let l=document.createElement("span");l.className="label-caps",l.textContent=s.code;let c=document.createElement("span");c.className="spark-val mono";let d=document.createTextNode("");c.appendChild(d),r.append(l,c);let u=document.createElement("canvas");u.className="spark-canvas",u.width=220,u.height=38;let h=u.getContext("2d");return i.append(r,u),o.appendChild(i),{def:s,canvas:u,ctx:h,valText:d,lastValStr:""}}),t=-9999,n="";function a(s,i,r,l,c,d){let u=i.width,h=i.height;s.clearRect(0,0,u,h);let p=f=>{let y=(f-r.min)/(r.max-r.min);return h-3-Math.max(0,Math.min(1,y))*(h-6)};s.save(),s.lineWidth=1,s.setLineDash([2,3]);for(let f of r.thresholds){let y=Math.round(p(f.value))+.5;s.strokeStyle=f.color,s.globalAlpha=d==="light"?.72:.55,s.beginPath(),s.moveTo(0,y),s.lineTo(u,y),s.stroke()}if(s.restore(),l.length<2)return;s.beginPath();let w=l.length;for(let f=0;f<w;f++){let y=f/(w-1)*u,b=p(l[f][r.key]);f===0?s.moveTo(y,b):s.lineTo(y,b)}let m=d==="light"?r.lineColorLight:r.lineColorDark;s.strokeStyle=m,s.lineWidth=1.8,s.stroke();let g=p(c);s.fillStyle=m,s.beginPath(),s.arc(u-3,g,2.2,0,Math.PI*2),s.fill()}return{el:o,update(s,i=!1){let r=i||s.theme!==n||Math.abs(s.simTimeMin-t)>=.5;for(let l of e){let c=s.sensors[l.def.key],d=ht.sliders[l.def.key].dp,u=c.toFixed(d);u!==l.lastValStr&&(l.lastValStr=u,l.valText.data=u),r&&a(l.ctx,l.canvas,l.def,s.history,c,s.theme)}r&&(t=s.simTimeMin,n=s.theme)}}}function zn(o,e){let t=Math.abs(o).toFixed(e);return o<-.5*Math.pow(10,-e)?`\u2212${t}`:`+${t}`}function tl(){let o="http://www.w3.org/2000/svg",e=document.createElementNS(o,"svg");e.setAttribute("class","fish-pip"),e.setAttribute("viewBox","0 0 12 6"),e.setAttribute("data-alive","true");let t=document.createElementNS(o,"path");return t.setAttribute("d","M1 3 C3.2 0.7, 7.2 0.7, 9.2 3 C7.2 5.3, 3.2 5.3, 1 3 Z M9.2 3 L11.4 1.2 L11.4 4.8 Z"),e.appendChild(t),e}function Ps(o){let e="http://www.w3.org/2000/svg",t=document.createElementNS(e,"svg");t.setAttribute("width","14"),t.setAttribute("height","14"),t.setAttribute("viewBox","0 0 24 24"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","2.2"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round");let n=document.createElementNS(e,"polyline");return n.setAttribute("points",o==="left"?"15 18 9 12 15 6":"9 18 15 12 9 6"),t.appendChild(n),t}function ol(o){let e=document.createElement("div");e.className="panel-dock panel-dock-left";let t=document.createElement("aside");t.className="hud-panel panel-surface",t.setAttribute("aria-label","Live ML Models and Pond Status");let n=document.createElement("button");n.type="button",n.className="panel-chevron-btn panel-chevron-left",n.title="Collapse / Expand Left Panel",n.appendChild(Ps("left")),n.addEventListener("click",()=>o());let a=document.createElement("div");a.className="tab-pane";let s=document.createElement("div");s.className="panel-section";let i=document.createElement("div");i.className="section-hdr";let r=document.createElement("span");r.className="label-caps",r.textContent="Health Status";let l=document.createElement("span");l.className="model-badge",l.textContent="Demo",i.append(r,l);let c=document.createElement("div");c.className="status-block",c.setAttribute("data-state","STABLE");let d=document.createElement("div");d.className="status-pill-row";let u=document.createElement("div");u.className="state-pill",u.setAttribute("data-state","STABLE");let h=document.createElement("span");h.style.display="inline-flex",h.appendChild(Ms(16));let p=document.createTextNode("STABLE");u.append(h,p);let w=document.createElement("span");w.className="stress-mini mono";let m=document.createTextNode("S = 0.00");w.appendChild(m),d.append(u,w);let g=document.createElement("div");g.className="reason-chips",c.append(d,g),s.append(i,c);let f=document.createElement("div");f.className="panel-section";let y=document.createElement("div");y.className="section-hdr";let b=document.createElement("span");b.className="label-caps",b.textContent="Survival Rate";let M=document.createElement("span");M.className="model-badge",M.textContent="Demo",y.append(b,M);let S=document.createElement("div");S.className="kpi-top-row";let P=document.createElement("div");P.className="kpi-value mono";let T=document.createTextNode("93.34"),A=document.createElement("span");A.className="kpi-unit",A.textContent="%",P.append(T,A);let k=document.createElement("div");k.className="kpi-mini-stats mono";let E=document.createElement("div");E.textContent="Base: ";let L=document.createElement("strong"),I=document.createTextNode("93.34%");L.appendChild(I),E.appendChild(L);let V=document.createElement("div");V.textContent="6h est: ";let O=document.createElement("strong"),B=document.createTextNode("93.3%");O.appendChild(B),V.appendChild(O),k.append(E,V),S.append(P,k);let j=document.createElement("div");j.className="stock-pips-row";let ae=document.createElement("div");ae.className="stock-pips-grid";let he=[];for(let K=0;K<ht.physiology.fish_count;K++){let J=tl();he.push(J),ae.appendChild(J)}let ie=document.createElement("span");ie.className="stock-count-readout mono";let Ke=document.createTextNode(`${ht.physiology.fish_count} / ${ht.physiology.fish_count} Alive`);ie.appendChild(Ke),j.append(ae,ie),f.append(y,S,j);let D=document.createElement("div");D.className="panel-section";let _=document.createElement("div");_.className="section-hdr";let se=document.createElement("span");se.className="label-caps",se.textContent="+3h Proactive Forecast";let R=document.createElement("span");R.className="model-badge",R.textContent="Demo",_.append(se,R);let pe=document.createElement("div");pe.className="fcst-row";let oe=document.createElement("span");oe.className="fcst-pill";let we=document.createTextNode("SAFE");oe.appendChild(we);let Z=document.createElement("span");Z.className="fcst-prob mono";let U=document.createTextNode("P(risk) 0%");Z.appendChild(U),pe.append(oe,Z);let G=document.createElement("div");G.className="fcst-meter-track";let be=document.createElement("div");be.className="fcst-meter-fill";let Q=document.createElement("div");Q.className="fcst-decision-tick",G.append(be,Q);let le=document.createElement("div");le.className="delta-inline mono";let Ne=K=>{let J=document.createElement("span");J.textContent=`${K} `;let Be=document.createElement("strong"),We=document.createTextNode("+0.00");return Be.appendChild(We),J.appendChild(Be),le.appendChild(J),We},Ve=Ne("\u0394T"),v=Ne("\u0394DO"),He=Ne("\u0394pH"),De=document.createElement("div");De.className="fcst-trend-note mono";let ve=document.createTextNode("");De.appendChild(ve),D.append(_,pe,G,le,De);let z=document.createElement("div");z.className="hud-notif-anchor";let te=document.createElement("div");te.className="hud-notif-overlay-wrap";let X=document.createElement("div");X.className="hud-notif-popover panel-surface",X.hidden=!0,X.setAttribute("data-severity","safe");let me=document.createElement("div");me.className="hud-notif-pop-hdr";let Ue=document.createElement("span");Ue.className="hud-notif-dot";let ne=document.createElement("span");ne.className="label-caps hud-notif-pop-lbl",ne.textContent="POND STATUS";let ue=document.createElement("button");ue.type="button",ue.className="hud-notif-close",ue.setAttribute("aria-label","Close notification"),ue.textContent="\xD7",me.append(Ue,ne,ue);let ze=document.createElement("div");ze.className="hud-notif-pop-msg";let ke=document.createTextNode("");ze.appendChild(ke);let _e=document.createElement("div");_e.className="hud-notif-pop-ood",_e.hidden=!0;let xe=document.createElement("div");xe.className="ood-title mono",xe.textContent="BEYOND TRAINING ENVELOPE";let Me=document.createElement("div");Me.className="hud-notif-popover-body";let Ae=document.createTextNode("");Me.appendChild(Ae),_e.append(xe,Me);let Ce=document.createElement("button");Ce.type="button",Ce.className="hud-notif-pop-cta",Ce.setAttribute("aria-expanded","false"),Ce.textContent="Action";let Re=document.createElement("div");Re.className="hud-action-drawer",Re.hidden=!0;let rt=document.createElement("div");rt.className="rec-list";let Ze=[0,1,2].map(K=>{let J=document.createElement("div");J.className="rec-item";let Be=document.createElement("span");Be.className="rec-num mono",Be.textContent=`0${K+1}`;let We=document.createElement("span");We.className="rec-text";let $e=document.createTextNode("");return We.appendChild($e),J.append(Be,We),rt.appendChild(J),{row:J,tn:$e,lastText:"",lastSev:""}});Re.appendChild(rt),X.append(me,ze,_e,Ce,Re),te.appendChild(X);let Ie=document.createElement("button");Ie.type="button",Ie.className="hud-notif-fab panel-surface",Ie.setAttribute("data-severity","safe"),Ie.setAttribute("aria-expanded","false"),Ie.setAttribute("aria-label","Pond alerts & action"),Ie.title="Pond status & Action";let tt=document.createElement("span");tt.className="hud-notif-badge",tt.hidden=!0,Ie.append(Zr(),tt),z.appendChild(Ie);let Oe=K=>{X.hidden=!K,Ie.setAttribute("aria-expanded",String(K)),!K&&(Re.hidden=!0,Ce.setAttribute("aria-expanded","false"))};Ie.addEventListener("click",K=>{K.stopPropagation(),Oe(X.hidden)}),ue.addEventListener("click",K=>{K.stopPropagation(),Oe(!1)}),Ce.addEventListener("click",K=>{K.stopPropagation();let J=Re.hidden;Re.hidden=!J,Ce.setAttribute("aria-expanded",String(J))}),document.addEventListener("pointerdown",K=>{!X.hidden&&!z.contains(K.target)&&!X.contains(K.target)&&Oe(!1)}),window.addEventListener("keydown",K=>{K.key==="Escape"&&!X.hidden&&Oe(!1)});let ft=null,dt={el:z,update(K){K!==ft&&(ft=K,K?(_e.hidden=!1,Ae.data=K):_e.hidden=!0)}};a.append(s,f,D),t.append(a),e.append(t,n);let pt=!1,W="",Pe="",Ee="",Je="",at="",fe="",Ge="",Ye="",At="",$="",ce="",Mt="",wt="",it="";return{el:e,notifEl:z,overlayEl:te,update(K){K.leftCollapsed!==pt&&(pt=K.leftCollapsed,e.classList.toggle("collapsed",K.leftCollapsed),n.replaceChildren(Ps(K.leftCollapsed?"right":"left"))),K.fused.healthStatus!==W&&(W=K.fused.healthStatus,p.data=K.fused.healthStatus,c.setAttribute("data-state",K.fused.healthStatus),u.setAttribute("data-state",K.fused.healthStatus),h.replaceChildren(K.fused.healthStatus==="STABLE"?Ms(16):Rr(16)));let J=K.fused.reasons.map(qe=>`${qe.severity}:${qe.label}`).join("|");if(J!==Pe){Pe=J;let qe=document.createDocumentFragment();for(let Qe of K.fused.reasons){let Se=document.createElement("span");Se.className="reason-chip mono",Se.setAttribute("data-severity",Qe.severity),Se.textContent=Qe.label,qe.appendChild(Se)}g.replaceChildren(qe)}let Be=`S = ${K.physiology.combinedStress.toFixed(2)}`;Be!==Ee&&(Ee=Be,m.data=Be);if(l.textContent!==K.ml.tier)for(const pill of [l,M,R])pill.textContent=K.ml.tier;let We=K.fused.fusedSurvival.toFixed(2);We!==$&&($=We,T.data=We);let $e=`${K.ml.m2Survival.toFixed(2)}%`;$e!==ce&&(ce=$e,I.data=$e);let ut=`${K.fused.outlook6h.toFixed(1)}%`;ut!==Mt&&(Mt=ut,B.data=ut);let kt=ht.physiology.fish_count,eo=`${K.aliveCount} / ${kt} Alive`;eo!==wt&&(wt=eo,Ke.data=eo);for(let qe=0;qe<he.length;qe++){let Qe=K.fishAliveMask[qe]?"true":"false";he[qe].getAttribute("data-alive")!==Qe&&he[qe].setAttribute("data-alive",Qe)}let ho=K.fused.forecastRiskProb,go=Math.round(ho*100),No=ho>=.8?"critical":K.fused.forecastStatus==="RISK EXPECTED"||ho>=.5?"warning":"safe",H=`${K.fused.forecastStatus}:${No}`;H!==Je&&(Je=H,we.data=K.fused.forecastStatus,oe.setAttribute("data-risk",K.fused.forecastStatus==="RISK EXPECTED"?"true":"false"),oe.setAttribute("data-level",No));let ot=`P(risk) ${go}%`;ot!==at&&(at=ot,U.data=ot,be.style.width=`${go}%`,be.setAttribute("data-high",ho>=.5?"true":"false"),be.setAttribute("data-level",No));let yt=zn(K.deltas.delta_temp,2);yt!==Ge&&(Ge=yt,Ve.data=yt);let Lt=zn(K.deltas.delta_do,2);Lt!==Ye&&(Ye=Lt,v.data=Lt);let Kt=zn(K.deltas.delta_ph,2);Kt!==At&&(At=Kt,He.data=Kt);let qt=K.fused.forecastReasons.join(" \xB7 ");qt!==fe&&(fe=qt,ve.data=qt);let de=K.fused.recommendations;de[0]&&de[0].text!==Ze[0].lastText&&(ke.data=de[0].text);let ge=K.fused.healthStatus==="CRITICAL"||de[0]?.severity==="critical"?"critical":K.fused.healthStatus==="AT RISK"||K.fused.forecastStatus==="RISK EXPECTED"||de[0]?.severity==="warning"||K.fused.oodSummary?"warning":"safe";ge!==it&&(it=ge,Ie.setAttribute("data-severity",ge),X.setAttribute("data-severity",ge),tt.hidden=ge==="safe",ne.textContent=ge==="critical"?"CRITICAL POND ALERT":ge==="warning"?"POND ADVISORY":"POND STATUS");for(let qe=0;qe<3;qe++){let Qe=de[qe],Se=Ze[qe];Qe&&(Qe.text!==Se.lastText&&(Se.lastText=Qe.text,Se.tn.data=Qe.text),Qe.severity!==Se.lastSev&&(Se.lastSev=Qe.severity,Se.row.setAttribute("data-severity",Qe.severity)))}dt.update(K.fused.oodSummary)}}}function nl(){let o="http://www.w3.org/2000/svg",e=document.createElementNS(o,"svg");e.setAttribute("width","13"),e.setAttribute("height","13"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.9"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round");let t=document.createElementNS(o,"path");t.setAttribute("d","M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z");let n=document.createElementNS(o,"circle");return n.setAttribute("cx","12"),n.setAttribute("cy","12"),n.setAttribute("r","3"),e.append(t,n),e}function al(o){let e=document.createElement("button");e.type="button",e.className="floating-show-ui-btn",e.title="Show UI panels (H)";let t=document.createElement("span");return t.textContent="Show UI",e.append(nl(),t),e.addEventListener("click",()=>o()),e}function Rn(o){return{temperature:Number(o.temperature.toFixed(2)),dissolvedOxygen:Number(o.dissolved_oxygen.toFixed(2)),ph:Number(o.ph.toFixed(2)),turbidity:Number(o.turbidity.toFixed(2))}}function sl(o){return{deltaTemp:Number(o.delta_temp.toFixed(2)),deltaDo:Number(o.delta_do.toFixed(2)),deltaPh:Number(o.delta_ph.toFixed(2))}}async function il(){let o=window.scheduler;if(o&&typeof o.yield=="function"){await o.yield();return}await new Promise(e=>window.setTimeout(e,0))}async function rl(o,e={}){var t;let n={ctrl:null};try{return await ll(o,e,n)}catch(a){throw(t=n.ctrl)==null||t.dispose(),a}}async function ll(o,e,t){let n=!1,a=e.initiallyActive??!0,s=!1,i=0,r=!1,l=[],c={setActive(x){n||a===x||(a=x,s&&d(x))},dispose(){if(!n){n=!0,cancelAnimationFrame(i);for(let x=l.length-1;x>=0;x--)l[x]();o.replaceChildren()}}};t.ctrl=c;let d=()=>{},u=async()=>{if(a||n)return il();await new Promise(x=>(window.requestIdleCallback||setTimeout)(()=>x(),{timeout:160}))};if(await u(),n)return c;o.replaceChildren(),o.setAttribute("aria-busy","true");let h=document.createElement("div");h.className="twin-viewport";let p=document.createElement("div");p.className="twin-hud-root";let w=document.createElement("div");w.className="twin-overlay-root",o.append(h,p,w);let m=new da,g=new ca(m);l.push(()=>g.dispose());let f=g.init(),y=new b0;y.background=new N("#102B35");let b=h.clientWidth||o.clientWidth||window.innerWidth,M=h.clientHeight||o.clientHeight||window.innerHeight,S=new Gn(h,b/Math.max(1,M),m.get().presentMode);l.push(()=>S.dispose(),Za(y,S.camera,o,()=>{ze("ISO"),S.place(o0.ISO,o0.ISO,1),S.finish(),S.camera.updateMatrixWorld()}));let P=null,T=null,A;try{A=sr(h,y,S.camera,(x,q)=>{P?.setSceneTexture(x,q),T?.setSceneTexture(x,q)})}catch(x){c.dispose(),o.removeAttribute("aria-busy");let q=document.createElement("div");return q.className="twin-render-error",q.setAttribute("role","alert"),q.textContent="The 3D view needs WebGL 2. Check hardware acceleration and reload the page.",o.append(q),console.error("AquaPulse renderer failed to start",x),c}if(A.labelRenderer.domElement.style.clipPath="none",l.push(()=>A.dispose()),await u(),n)return c;let k=hi(A.renderer);if(y.environment=k,l.push(()=>k.dispose()),await u(),n)return c;let E=Js(),L=er();l.push(()=>L.dispose()),A.twinPass.atmosphere.setLight(L.keyLight);let I=Cr(E);l.push(()=>I.dispose());let V=ui();l.push(()=>V.dispose());let O=nr();l.push(()=>O.dispose());let B=fi();if(l.push(()=>B.dispose()),await u(),n)return c;let j=vi();l.push(()=>j.dispose());let ae=wi();l.push(()=>ae.dispose());let he=tr();l.push(()=>he.dispose());let ie=ci(E);l.push(()=>ie.dispose()),P=mi(),l.push(()=>P?.dispose()),T=xi(),l.push(()=>T?.dispose()),A.resize(b,M),y.add(L.group,I.group,O.group,V.group,B.group,j.mesh,ae.mesh,he.points,ie.mesh,ie.diagMesh,P.group,T.group);let Ke=[...I.obstacles,B.obstacle],D=new Yn(A.renderer,new C(0,1.72,.35));l.push(()=>D.dispose());let _=[I.group,ie.mesh,ie.diagMesh,O.group,V.group,B.group,j.mesh,ae.mesh,he.points],se={hour:-99,season:"",theme:"",lastMs:-1e9,nextScheduled:0},R=[1,3,7],pe=x=>{let q=m.get();se.hour=q.timeOfDay,se.season=q.season,se.theme=q.theme,se.lastMs=x,y.environment=D.capture(y,_)},oe=(x,q)=>{let ee=m.get(),st=Math.abs(ee.timeOfDay-se.hour);st=Math.min(st,24-st);let Ut=st>.12||ee.season!==se.season||ee.theme!==se.theme,Yt=se.nextScheduled<R.length&&q>=R[se.nextScheduled];Yt&&se.nextScheduled++,(Ut&&x-se.lastMs>320||Yt)&&pe(x)};if(g.onReset(()=>{ie.reviveAll()}),await u(),n)return c;let we=new N("#E6F0F4"),Z=new N("#102B35"),U=null,G=null,be=x=>x>=6.5&&x<=17.5,Q=(x,q,ee=!1)=>{let st=be(q),Ut=x==="light"||st;return(ee||st!==U)&&(U=st,y.background=(st?we:Z).clone(),P?.setTheme(st),T?.setTheme(x==="light"||st)),(ee||Ut!==G)&&(G=Ut,A.setTheme(Ut)),st},le=(x,q=x==="light"?10.5:20.5)=>{o.setAttribute("data-twin-theme",x),L.setTheme(x),m.set({theme:x,timeOfDay:q}),Q(x,q,!0)};le(m.get().theme,m.get().timeOfDay);let Ne=x=>{let q=(x%24+24)%24;m.set({timeOfDay:q}),Q(m.get().theme,q)},Ve=new URLSearchParams(location.search).get("hour");Ve&&Number.isFinite(Number(Ve))&&Ne(Number(Ve));let v=x=>{m.set({season:x})},He=()=>{},De=(x,q)=>{p.classList.toggle("hud-hidden",x),w.classList.toggle("hud-hidden",x),p.classList.toggle("hud-auto-hide",q),q||He(),m.set({hudHidden:x,hudAutoHide:q})},ve=()=>{let x=m.get();if(S.touring){p.inert?ne(!1):ue(Ue,!0);return}De(!x.hudHidden,!1)},z=()=>{if(S.touring&&p.inert)return ne(!0);let x=!m.get().hudAutoHide;He(),De(!1,x)},te=new URLSearchParams(window.location.search).get("embed")==="1";p.classList.toggle("hud-hidden",m.get().hudHidden),p.classList.toggle("hud-auto-hide",m.get().hudAutoHide);let X=["ISO","FRONT","AERATOR","DRIFTWOOD","TOP","UNDERWATER","MACRO","LAB_WIDE","NILE_VISTA"],me=document.createElement("button");me.className="camera-mode-hint",me.type="button",me.hidden=!0,o.append(me);let Ue="H  Controls   \xB7   V  End tour";function ne(x){o.classList.remove("camera-clean"),p.inert=!1,me.hidden=!0,!x&&m.get().rightCollapsed&&m.set({rightCollapsed:!1}),He(),De(!1,x)}function ue(x,q=!1){p.contains(document.activeElement)&&document.activeElement.blur(),p.inert=!0,o.classList.add("camera-clean"),me.hidden=!1,me.classList.toggle("tour-hint",q),me.textContent=x}function ze(x){X.includes(x)&&(o.classList.remove("camera-clean"),p.inert=!1,me.hidden=!0,S.setPreset(x),m.set({cameraPreset:x,cameraTour:!1}))}let ke=()=>ze("ISO");function _e(){(S.free.active||S.touring)&&ze(S.getPreset())}me.addEventListener("click",()=>S.touring?ne(!1):_e());function xe(){if(S.free.active){S.keepFreeView(),o.classList.remove("camera-clean"),p.inert=!1,me.hidden=!0,m.set({cameraTour:!1,cameraPreset:null});return}m.set({cameraTour:!1}),S.startFree(_e,x=>{ue(`Free camera   \xB7   WASD move   \xB7   ${x?"Mouse to look":"Drag to look"}   \xB7   E / C up & down   \xB7   Shift boost   \xB7   Q keep view`)})}function Me(){if(S.touring)return _e();S.startTour(),m.set({cameraTour:!0,cameraPreset:S.getPreset()}),Ye.setTab("controls"),ue(Ue,!0)}let Ae=new URLSearchParams(location.search).get("tour")==="1",Ce=x=>{A.setQuality(x),L.setVolumetricBeams(window.aqProfile.fog>0),E.uCausticChromatic.value=window.aqProfile.level>9?1:0,m.set({quality:x})},Re=new Qn(m.get().quality,m.get().qualityLocked,Ce,o);Ce(m.get().quality);let rt=()=>{let q=document.documentElement.dataset.quality;Re.getTier()===q?Ce(q):Re.setManualTier(q)};window.addEventListener("aq:quality",rt),l.push(()=>window.removeEventListener("aq:quality",rt));let Ze=!1,Ie=!1,tt=!1,Oe=null,ft=0,dt=()=>{Oe!==null&&(window.clearTimeout(Oe),Oe=null)};l.push(dt);let pt=(x=!1)=>{let q=performance.now();if(!x&&q-ft<120)return;ft=q;let ee=m.get();os(Rn(ee.sensors),"live",sl(ee.deltas))},W=0,Pe=(x=!1)=>{let q=performance.now();if(!x&&q-W<250)return;W=q;let ee=m.get();ts({sensors:Rn(ee.sensors),healthStatus:ee.fused.healthStatus,forecastStatus:ee.fused.forecastStatus,fusedSurvival:Number(ee.fused.fusedSurvival.toFixed(2)),m2RawSurvival:Number(ee.ml.m2Survival.toFixed(2)),outlook6h:Number(ee.fused.outlook6h.toFixed(2)),combinedStress:Number(ee.physiology.combinedStress.toFixed(3)),hazardPerH:Number(ee.physiology.hazardPerH.toFixed(4)),accumulatedH:Number(ee.physiology.accumulatedH.toFixed(4)),aliveCount:ee.aliveCount,totalFish:ee.fishAliveMask.length||ht.physiology.fish_count})},Ee=async()=>{dt(),Ze=!1,Ie=!1;let x=m.get().sensors;try{let q=await ss(Rn(x),"live");return q.deltas&&!n&&m.get().sensors===x&&m.get().pid.mode!=="running"&&g.hydrateFromDatabase(x,{delta_temp:q.deltas.deltaTemp,delta_do:q.deltas.deltaDo,delta_ph:q.deltas.deltaPh}),!0}catch{return!1}},Je=(x=650)=>{Ze=!0,dt(),Oe=window.setTimeout(()=>{Oe=null,!n&&Ze&&Ee()},x)},at=al(()=>ve());te&&(at.style.display="none");let fe=ol(()=>{m.set({leftCollapsed:!m.get().leftCollapsed})}),Ge={onSensorChange(x,q){r=!0,Ie=!1,g.handleUserSensorChange(x,q),pt(!0),Je(650)},onPreset(x){r=!0,Ie=!1,g.applyPondShortcut(x),tt=m.get().pid.mode==="running",pt(!0),Je(650)},onTogglePid(){r=!0,Ze=!0,g.togglePid();let x=m.get().pid.mode==="running";tt&&!x&&(pt(!0),Ee()),tt=x},onReset(){dt(),r=!0,Ze=!1,Ie=!1,tt=!1,es(),g.resetTank(),pt(!0),Pe(!0),is("live").catch(()=>Ee())},onFeedPond(){ae.dropFeed((x,q,ee)=>P?.pushRipple(x,q,ee))},onToggleCollapse(){m.set({rightCollapsed:!m.get().rightCollapsed})},onToggleTheme(){let x=m.get().theme==="light"?"dark":"light";le(x)},onToggleHud(){ve()},onToggleProbes(){m.set({showProbeLabels:!m.get().showProbeLabels})},onTimeOfDayChange(x){ge(!1),Ne(x)},onToggleCinematicTime(){ge(!de)},onSeasonChange(x){v(x)},onTogglePaused(){g.togglePaused()},onFreeCamera:xe,onTour:Me,onCameraPreset(x){ze(x)},onResetCamera(){ke()}},Ye=Qr(Ge,Ee),At=el(),$=Hs(),ce=document.createElement("div");ce.className="bottom-dock-row",ce.append(At.el,fe.notifEl),p.append(at,fe.el,Ye.el,ce,$.el),w.append(fe.overlayEl);let Mt=!1,wt=!1,it=!1,K=null,J=(x,q,ee)=>{fe.el.classList.toggle("peek-open",x),Ye.el.classList.toggle("peek-open",q),ce.classList.toggle("peek-open",ee)};He=()=>{Mt=!1,wt=!1,it=!1,K=null,J(!1,!1,!1)};let Be=()=>{Mt=!0,m.get().hudAutoHide&&fe.el.classList.add("peek-open")},We=()=>{Mt=!1},$e=()=>{K="left"},ut=()=>{wt=!0,m.get().hudAutoHide&&Ye.el.classList.add("peek-open")},kt=()=>{wt=!1},eo=()=>{K="right"},ho=()=>{it=!0,m.get().hudAutoHide&&ce.classList.add("peek-open")},go=()=>{it=!1},No=()=>{K="bottom"};fe.el.addEventListener("pointerenter",Be),fe.el.addEventListener("pointerleave",We),fe.el.addEventListener("pointerdown",$e),Ye.el.addEventListener("pointerenter",ut),Ye.el.addEventListener("pointerleave",kt),Ye.el.addEventListener("pointerdown",eo),ce.addEventListener("pointerenter",ho),ce.addEventListener("pointerleave",go),ce.addEventListener("pointerdown",No);let H=x=>{if(!a||n||!m.get().hudAutoHide)return;let q=o.getBoundingClientRect(),ee=x.clientX-q.left,st=x.clientY-q.top,Ut=q.width,Yt=q.height,Ct=fe.el,ct=Ye.el,et=ce,bo=Mt||K==="left"||Ct.contains(document.activeElement),Go=wt||K==="right"||ct.contains(document.activeElement),Lo=it||K==="bottom";ee<=42&&st>=12&&st<=Yt-12?Ct.classList.add("peek-open"):!bo&&ee>368&&Ct.classList.remove("peek-open"),ee>=Ut-42&&st>=12&&st<=Yt-12?ct.classList.add("peek-open"):!Go&&ee<Ut-368&&ct.classList.remove("peek-open"),st>=Yt-42&&ee>=140&&ee<=Ut-140?et.classList.add("peek-open"):!Lo&&st<Yt-98&&et.classList.remove("peek-open")},ot=()=>{K=null},yt=()=>{!m.get().hudAutoHide||K!==null||(Mt=!1,wt=!1,it=!1,J(!1,!1,!1))};window.addEventListener("pointermove",H,{passive:!0}),window.addEventListener("pointerup",ot,{passive:!0}),document.addEventListener("mouseleave",yt),l.push(()=>{fe.el.removeEventListener("pointerenter",Be),fe.el.removeEventListener("pointerleave",We),fe.el.removeEventListener("pointerdown",$e),Ye.el.removeEventListener("pointerenter",ut),Ye.el.removeEventListener("pointerleave",kt),Ye.el.removeEventListener("pointerdown",eo),At.el.removeEventListener("pointerenter",ho),At.el.removeEventListener("pointerleave",go),At.el.removeEventListener("pointerdown",No),window.removeEventListener("pointermove",H),window.removeEventListener("pointerup",ot),document.removeEventListener("mouseleave",yt)});let Lt=null;if(m.get().debugMode&&(Lt=Ws({getQuality:()=>m.get().quality,setQuality:x=>Re.setManualTier(x),getDiagnostics:()=>m.get().showDiagnostics,setDiagnostics:x=>{ie.setDiagnosticsVisible(x),m.set({showDiagnostics:x})},getExposure:()=>A.renderer.toneMappingExposure,setExposure:x=>{A.renderer.toneMappingExposure=x}},p),l.push(()=>Lt?.dispose())),await u(),n||(await Fo(),n))return c;let Kt=new Set,qt=new Set,de=!1,ge=x=>{de=!!x,Ye.setCinematic(de)},qe=x=>{Kt.delete(x.code),qt.delete(x.code)},Qe=()=>{Kt.clear(),qt.clear()};window.addEventListener("keyup",qe,!0),window.addEventListener("blur",Qe),document.addEventListener("visibilitychange",Qe),l.push(()=>{window.removeEventListener("keyup",qe,!0),window.removeEventListener("blur",Qe),document.removeEventListener("visibilitychange",Qe)});let Se=10;p.style.zoom=String(Se/10);let Ot=x=>{!a||n||!x.ctrlKey||!x.deltaY||(x.preventDefault(),x.stopImmediatePropagation(),Se=Math.max(6,Math.min(16,Se-Math.sign(x.deltaY))),p.style.zoom=String(Se/10))};window.addEventListener("wheel",Ot,{capture:!0,passive:!1}),l.push(()=>window.removeEventListener("wheel",Ot,!0));let Po=x=>{if(!a||n||document.querySelector("dialog[open]"))return;let q=x.target,ee=q?.tagName,st=ee==="INPUT"?q.type:"",Ut=ee==="TEXTAREA"||ee==="SELECT"||ee==="INPUT"&&st!=="range"&&st!=="button"&&st!=="checkbox";if(ee==="INPUT"&&st==="range"&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","Home","End"].includes(x.key)||(Ut||q!=null&&q.isContentEditable)&&x.key!=="Escape")return;if(!x.ctrlKey&&!x.altKey&&!x.metaKey){if(x.code==="KeyQ"||x.code==="KeyV"||x.key==="Escape"){if(x.key==="Escape")return _e();x.preventDefault(),x.repeat||(x.code==="KeyQ"?xe():Me());return}if(x.code==="KeyZ"||x.code==="KeyX"){x.preventDefault(),x.repeat||Kt.add(x.code);return}let Ct=/^Numpad([0-3])$/.exec(x.code);if(Ct){if(x.preventDefault(),x.repeat)return;let ct=Number(Ct[1]);ct===0?Ge.onReset():ct===1?Ge.onPreset(1):ct===2?m.get().pid.mode!=="running"&&Ge.onTogglePid():Ge.onFeedPond();return}if(S.free.keyDown(x))return;if(!x.shiftKey&&!x.ctrlKey&&!x.altKey&&!x.metaKey){if(x.code==="KeyK"||x.code==="KeyL"){x.preventDefault(),ge(!1),x.repeat||(qt.add(x.code),Ne(m.get().timeOfDay+(x.code==="KeyL"?.25:-.25)));return}if(x.repeat)return;if(x.code==="KeyM"||x.code==="Comma"){x.preventDefault(),ge(!de);return}let ct=["KeyU","KeyI","KeyO","KeyP"].indexOf(x.code);if(ct>=0){x.preventDefault(),ge(!1),Ne(C0[ct].hour);return}if(x.code==="KeyN"){x.preventDefault(),ge(!1);let bo=m.get().timeOfDay,Go=0,Lo=99;C0.forEach((Eo,yn)=>{let q0=Math.min(Math.abs(bo-Eo.hour),24-Math.abs(bo-Eo.hour));q0<Lo&&(Lo=q0,Go=yn)}),Ne(C0[(Go+1)%C0.length].hour);return}let et=/^Digit([1-9])$/.exec(x.code);if(et){ze(X[Number(et[1])-1]);return}if(x.code==="Digit0"){ke();return}}}if(x.repeat||x.ctrlKey||x.altKey||x.metaKey)return;let Yt=x.key.toLowerCase();if(x.code==="KeyH"||Yt==="h"){if(S.free.active)return _e();x.preventDefault(),x.shiftKey?z():ve();return}if(Yt==="r")Ge.onReset();else if(Yt==="c"){let Ct=X.indexOf(m.get().cameraPreset),ct=X[(Ct+1)%X.length];ze(ct)}else if(Yt==="d"){let Ct=!m.get().showDiagnostics;ie.setDiagnosticsVisible(Ct),m.set({showDiagnostics:Ct})}else Yt==="g"?ae.dropFeed((Ct,ct,et)=>P?.pushRipple(Ct,ct,et)):x.code==="Space"&&ee!=="BUTTON"&&!Ut?(x.preventDefault(),g.togglePaused()):Yt==="f"&&(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.getElementById("full").click())};window.addEventListener("keydown",Po),l.push(()=>window.removeEventListener("keydown",Po));let zt=()=>{if(n)return;let x=h.clientWidth||o.clientWidth,q=h.clientHeight||o.clientHeight;x>0&&q>0&&(S.resize(x,q),A.resize(x,q))},so=new ResizeObserver(()=>zt());so.observe(o),window.addEventListener("resize",zt),l.push(()=>{so.disconnect(),window.removeEventListener("resize",zt)});let Rt=new AbortController;l.push(()=>Rt.abort());let Tt=x=>{var q,ee,st;!x.inputs||n||(g.hydrateFromDatabase({temperature:x.inputs.temperature,dissolved_oxygen:x.inputs.dissolvedOxygen,ph:x.inputs.ph,turbidity:x.inputs.turbidity},{delta_temp:((q=x.deltas)==null?void 0:q.deltaTemp)??0,delta_do:((ee=x.deltas)==null?void 0:ee.deltaDo)??0,delta_ph:((st=x.deltas)==null?void 0:st.deltaPh)??0}),At.update(m.get(),!0))},Pt=x=>{let q=x.detail;if(!(!(q!=null&&q.payload)||n)&&q.source!=="live")if(dt(),Ze=!1,Ie=!1,tt=!1,r=!1,q.isReset&&q.payload.inputs){g.resetTankTo({temperature:q.payload.inputs.temperature,dissolved_oxygen:q.payload.inputs.dissolvedOxygen,ph:q.payload.inputs.ph,turbidity:q.payload.inputs.turbidity},q.payload.deltas?{delta_temp:q.payload.deltas.deltaTemp,delta_do:q.payload.deltas.deltaDo,delta_ph:q.payload.deltas.deltaPh}:void 0);let ee=m.get();Ye.update(ee),fe.update(ee),At.update(ee,!0)}else{Tt(q.payload);let ee=m.get();Ye.update(ee),fe.update(ee)}};window.addEventListener(Dn,Pt),l.push(()=>window.removeEventListener(Dn,Pt));let Et=x=>{let q=x.detail;if(!q||q.source==="live"||n)return;dt(),Ze=!1,Ie=!1,tt=!1,r=!0,g.applyExternalSensors({temperature:q.sensors.temperature,dissolved_oxygen:q.sensors.dissolvedOxygen,ph:q.sensors.ph,turbidity:q.sensors.turbidity},q.deltas?{delta_temp:q.deltas.deltaTemp,delta_do:q.deltas.deltaDo,delta_ph:q.deltas.deltaPh}:void 0);let ee=m.get();Ye.update(ee),fe.update(ee),At.update(ee,!0)};window.addEventListener(_n,Et),l.push(()=>window.removeEventListener(_n,Et)),(async()=>{if(await f,n)return;let x=Qa();if(x&&!r){let q=Ja();g.hydrateFromDatabase({temperature:x.temperature,dissolved_oxygen:x.dissolvedOxygen,ph:x.ph,turbidity:x.turbidity},{delta_temp:q?.deltaTemp??0,delta_do:q?.deltaDo??0,delta_ph:q?.deltaPh??0});let ee=m.get();Ye.update(ee),fe.update(ee),At.update(ee,!0);return}try{let q=await ga("/api/state",{signal:Rt.signal});if(!q.ok||n||r)return;let ee=await q.json();if(!r&&!n){Tt(ee);let st=m.get();Ye.update(st),fe.update(st)}}catch{}})();let wo={applyPreset:x=>{r=!0,Ze=!0,Ie=!0,dt(),g.applyPreset(x),pt(!0),g.isPresetAnimating()||Ee()},setSensors:x=>{r=!0,Ie=!1;for(let[q,ee]of Object.entries(x))typeof ee=="number"&&Number.isFinite(ee)&&g.handleUserSensorChange(q,ee);pt(!0),Je(650)},setCamera:x=>ze(x),resetCamera:()=>ke(),setTimeOfDay:x=>Ne(x),setSeason:x=>v(x),toggleTour:Me,setRightTab:x=>{x!=="controls"&&(p.inert||m.get().hudHidden)&&ne(!1),Ye.setTab(x)},dropFeed:()=>ae.dropFeed((x,q,ee)=>P?.pushRipple(x,q,ee)),togglePid:()=>{r=!0,Ze=!0,g.togglePid();let x=m.get().pid.mode==="running";tt&&!x&&(pt(!0),Ee()),tt=x},reset:()=>{r=!0,Ie=!1,tt=!1,g.resetTank(),pt(!0),Ee()},setTimescale:x=>g.setTimescale(x),setTheme:x=>le(x),logToDatabase:()=>Ee(),getState:()=>m.get()},Ht=window;a&&(Ht.__AQUAPULSE__=wo,Ht.__AQUAGUARD__=wo),l.push(()=>{Ht.__AQUAPULSE__===wo&&(delete Ht.__AQUAPULSE__,delete Ht.__AQUAGUARD__)});async function Fo(){let x=A.renderer;if(typeof x.compileAsync!="function")return;let q=new p0(1,1,{type:h0}),ee=x.getRenderTarget(),st=Promise.resolve();x.setRenderTarget(q);try{st=x.compileAsync(y,S.camera).catch(()=>{})}catch{}finally{x.setRenderTarget(ee)}await st,q.dispose()}async function l0(){let x=A.renderer,q=[],ee=[],st=new Set,Ut=ct=>{let et=ct;!et||!et.isTexture||st.has(et)||st.add(et)};y.traverse(ct=>{if(ct.isCSS2DObject)return;!ct.visible&&!ct.isLight&&(ct.visible=!0,q.push(ct)),ct.frustumCulled&&(ct.frustumCulled=!1,ee.push(ct));let et=ct.material,bo=Array.isArray(et)?et:et?[et]:[];for(let Go of bo){for(let Eo of Object.values(Go))Ut(Eo);let Lo=Go.uniforms;if(Lo)for(let Eo of Object.values(Lo))Ut(Eo?.value)}});let Yt=h.clientWidth||o.clientWidth||b,Ct=h.clientHeight||o.clientHeight||M;try{let ct=0;for(let et of st){if(n)return;try{x.initTexture(et)}catch{}++ct%4===0&&await u()}if(await u(),await Fo(),n)return;A.resize(64,36),A.render()}finally{for(let ct of q)ct.visible=!1;for(let ct of ee)ct.frustumCulled=!0;!n&&Yt>0&&Ct>0&&A.resize(Yt,Ct)}await u()}let Ko=us(),Gt=us(),c0=performance.now(),yo=0,W0=16.6,gn=0,H0="";function w0(x){let q=Math.max(.001,(x-c0)/1e3),ee=Math.min(q,.05);c0=x,a&&(qt.has("KeyL")&&!qt.has("KeyK")?Ne(m.get().timeOfDay+ee*5.5):qt.has("KeyK")&&!qt.has("KeyL")?Ne(m.get().timeOfDay-ee*5.5):de&&Ne(m.get().timeOfDay+ee*.65));let st=Kt.has("KeyX")?4:Kt.has("KeyZ")?2:1;for(let Ct=0;Ct<st;Ct++){yo+=ee;let{boidsSteps:ct}=g.tickFrame(ee),et=m.get();Es(et.sensors.turbidity,et.sensors.ph,et.sensors.temperature,Ko);let bo=1-Math.exp(-ee*4.5);Gt.absorptionColor.lerp(Ko.absorptionColor,bo),Gt.scatterColor.lerp(Ko.scatterColor,bo),Gt.keyLightColor.lerp(Ko.keyLightColor,bo),Gt.sigmaExt+=(Ko.sigmaExt-Gt.sigmaExt)*bo,Gt.scatterAlbedo+=(Ko.scatterAlbedo-Gt.scatterAlbedo)*bo,Gt.shaftStrength+=(Ko.shaftStrength-Gt.shaftStrength)*bo,Gt.causticStrength+=(Ko.causticStrength-Gt.causticStrength)*bo,Gt.heatIntensity+=(Ko.heatIntensity-Gt.heatIntensity)*bo,y.environmentIntensity=1.35-.4*re.smoothstep(Math.sin((et.timeOfDay-6)*Math.PI/12),-.14,.28),T?.setEnvironment(y.environment,y.environmentIntensity),P?.setEnvironment(y.environment,y.environmentIntensity),L.keyLight.color.copy(Gt.keyLightColor),E.uCausticTime.value=yo,E.uCausticStrength.value=Gt.causticStrength,E.uCausticSigma.value=Gt.sigmaExt,E.uCausticColor.value.copy(Gt.keyLightColor);let Go=Q(et.theme,et.timeOfDay);L.update(yo,et.fused.healthStatus,et.timeOfDay,et.season),V.update(yo,et),Ct===st-1&&oe(x,yo),B.update(ee,et.pid.powerAer);let Lo=B.getPowerNorm();Ct===st-1&&I.update(yo,et.fused.healthStatus,et.physiology.combinedStress,et.pid.powerTemp,Lo*100,et.timeOfDay,et.season);let Eo=P;Eo.update(yo,Gt,Lo*100),Ct===st-1&&T?.update(yo),j.update(ee,yo,Lo,et.quality,(zo,xo,Vo)=>Eo.surfaceHeight(zo,xo,Vo),(zo,xo,Vo)=>Eo.pushRipple(zo,xo,Vo)),ae.update(ee,yo,(zo,xo,Vo)=>Eo.surfaceHeight(zo,xo,Vo)),he.update(ee,et.sensors.turbidity,(zo,xo)=>B.sampleFlowField(zo,xo));let yn=g.mortality.popNextDeaths(et.dyingCount);for(let zo of yn)ie.triggerDeath(zo);let q0=ae.getActivePellets();for(let zo=0;zo<ct;zo++)ie.stepBoids(g.clock.boidsDt,yo,et.sensors,Ke,(xo,Vo)=>B.sampleFlowField(xo,Vo),(xo,Vo,bn)=>Eo.surfaceHeight(xo,Vo,bn),(xo,Vo,bn)=>Eo.pushRipple(xo,Vo,bn),q0,xo=>ae.consumePellet(xo));let d0=ie.syncRender(yo,g.clock.boidsAlpha,Ct===st-1);(d0.aliveCount!==et.aliveCount||d0.deadCount!==et.deadCount||d0.dyingCount!==et.dyingCount)&&m.set({aliveCount:d0.aliveCount,deadCount:d0.deadCount,dyingCount:d0.dyingCount,fishAliveMask:d0.aliveMask}),S.update(ee,yo),S.touring&&et.cameraPreset!==S.getPreset()&&m.set({cameraPreset:S.getPreset()}),!(Ct+1<st)&&(A.twinPass.updateVolume(Gt,yo,Lo*100,et.quality,et.theme==="light"||Go),A.setMood(L.atmosphere.dayFactor,L.atmosphere.twilightFactor),A.twinPass.updateAtmosphere(L.atmosphere,yo,et.quality,Math.min(1,et.sensors.turbidity/100)),A.render())}let Ut=m.get();if(a){Ie&&!g.isPresetAnimating()?(pt(!0),Ee()):Ie&&pt(!1);let Ct=Ut.pid.mode==="running";Ct?(Ze=!0,pt(!1)):tt&&!Ct&&(pt(!0),Ee()),tt=Ct;let ct=Ut.fused.healthStatus!=="STABLE"?"at_risk":Ut.fused.forecastStatus==="RISK EXPECTED"?"warning":"stable";ct!==H0&&(H0=ct,ns(ct)),Pe(!1)}!p.hidden&&(!w0.lastUI||x-w0.lastUI>=50)&&(w0.lastUI=x,O.update(Ut),fe.update(Ut),Ye.update(Ut),window.matchMedia("(max-width: 950px), (max-height: 540px)").matches||At.update(Ut),$.update(Ut));let Yt=q*1e3;if(Yt<250&&(W0=W0*.92+Yt*.08),window.pondFrame?.(x),gn+=ee,gn>=.4){gn=0;let Ct=A.renderer.info.render,ct=performance.memory;m.set({perf:{fps:1e3/Math.max(1,W0),frameMs:W0,drawCalls:Ct.calls,triangles:Ct.triangles,heapMb:ct?ct.usedJSHeapSize/(1024*1024):null}})}}function wn(x){if(!(n||!a)){if(i=requestAnimationFrame(wn),document.hidden){c0=x;return}w0(x)}}if(aqPolish(y),await l0(),n||(L.update(0,m.get().fused.healthStatus,m.get().timeOfDay,m.get().season),pe(performance.now()),await u(),n))return c;if(a)c0=performance.now()-16.6,w0(performance.now());else{if(A.resize(64,36),c0=performance.now()-16.6,w0(performance.now()),await u(),n)return c;zt()}return d=x=>{x||Qe(),g.setActive(x),cancelAnimationFrame(i),x?(Ht.__AQUAPULSE__=wo,Ht.__AQUAGUARD__=wo,zt(),H0="",Re.resetSampling(),c0=performance.now(),i=requestAnimationFrame(wn)):(_e(),Ht.__AQUAPULSE__===wo&&(delete Ht.__AQUAPULSE__,delete Ht.__AQUAGUARD__),H0="",Pe(!0),Ze||Ie||tt?(pt(!0),Ee()):as().catch(()=>{}))},g.setActive(a),o.removeAttribute("aria-busy"),s=!0,a&&(Ae&&Me(),c0=performance.now(),i=requestAnimationFrame(wn)),c}function pl(o){let e=null,t=!1;return rl(o,{initiallyActive:!0}).then(n=>{t?n.dispose():e=n}),()=>{t=!0,e?.dispose()}}export{pl as mountAquaPulseTwin,rl as mountAquaPulseTwinAsync};
