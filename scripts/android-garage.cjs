const fs = require('fs');

const jsFile = 'app/src/main/assets/game/assets/index-BKADp_PW.js';
const cssFile = 'app/src/main/assets/game/assets/index-DsxnDef8.css';

for (const file of [jsFile, cssFile]) {
  if (!fs.existsSync(file)) throw new Error('Missing Android asset: ' + file);
}

let js = fs.readFileSync(jsFile, 'utf8');
let css = fs.readFileSync(cssFile, 'utf8');

function replaceOnce(source, original, replacement, label) {
  const count = source.split(original).length - 1;
  if (count !== 1) {
    throw new Error(`${label}: expected 1 match, found ${count}`);
  }
  return source.replace(original, replacement);
}

// Camera: smooth focus targets, while preserving manual orbit controls.
js = replaceOnce(js,
  'active=!1;constructor(e){',
  'active=!1;focusOn=!1;fx=0;fy=0;fz=0;tx=0;ty=0;tz=0;targetYaw=0;targetPitch=0;targetDist=8.6;constructor(e){',
  'camera fields'
);

js = replaceOnce(js,
  'this.active&&(this.ptr.set(t.pointerId,t),',
  'this.active&&(this.focusOn=!1,this.ptr.set(t.pointerId,t),',
  'camera manual control'
);

js = replaceOnce(js,
  'zoom(e){this.dist=Math.max(4.6,Math.min(10,this.dist*e)),this.idle=0}',
  'zoom(e){this.focusOn=!1,this.dist=Math.max(4.6,Math.min(10,this.dist*e)),this.idle=0}focus(e,t,n,r,i,a){this.targetYaw=e,this.targetPitch=t,this.targetDist=n,this.tx=r-rV,this.ty=i-iV,this.tz=a,this.focusOn=!0,this.idle=-1e9,this.vy=0}',
  'camera focus method'
);

js = replaceOnce(js,
  'view(e,t,n){this.yaw=e,this.pitch=t,this.dist=n,this.idle=-1e9,this.vy=0}',
  'view(e,t,n){this.yaw=e,this.pitch=t,this.dist=n,this.focusOn=!1,this.fx=this.fy=this.fz=0,this.idle=-1e9,this.vy=0}',
  'camera reset'
);

js = replaceOnce(js,
  'let r=t.aspect,i=this.dist*(r<1?1.55:1),',
  'if(this.focusOn){let k=Math.min(1,e*5);this.yaw+=Math.atan2(Math.sin(this.targetYaw-this.yaw),Math.cos(this.targetYaw-this.yaw))*k,this.pitch+=(this.targetPitch-this.pitch)*k,this.dist+=(this.targetDist-this.dist)*k,this.fx+=(this.tx-this.fx)*k,this.fy+=(this.ty-this.fy)*k,this.fz+=(this.tz-this.fz)*k}else{let k=Math.exp(-5*e);this.fx*=k,this.fy*=k,this.fz*=k}let r=t.aspect,i=this.dist*(r<1?1.55:1),',
  'camera smooth interpolation'
);

js = replaceOnce(js,
  't.position.set(rV+Math.sin(this.yaw)*u*c,Math.max(.40499999999999997,l+Math.sin(this.pitch)*c),Math.cos(this.yaw)*u*c)',
  't.position.set(rV+this.fx+Math.sin(this.yaw)*u*c,Math.max(.40499999999999997,l+this.fy+Math.sin(this.pitch)*c),this.fz+Math.cos(this.yaw)*u*c)',
  'camera position focus'
);

js = replaceOnce(js,
  't.lookAt(rV+Math.cos(this.yaw)*-d,l+(r<.62?-.75:r<1?-.5:0),Math.sin(this.yaw)*d)',
  't.lookAt(rV+this.fx+Math.cos(this.yaw)*-d,l+this.fy+(r<.62?-.75:r<1?-.5:0),this.fz+Math.sin(this.yaw)*d)',
  'camera look target'
);

// Garage information button, close button and camera destinations.
js = replaceOnce(js,
  '<div class="side"><h2 id="cname">',
  '<button class="info-trigger" id="binfo" aria-label="معلومات السيارة" aria-expanded="false" title="معلومات السيارة">ⓘ</button><div class="side" id="carInfoPanel"><button class="info-close" id="binfoClose" aria-label="إغلاق المعلومات">×</button><h2 id="cname">',
  'garage information panel'
);

js = replaceOnce(js,
  '<div class="spec" id="spec"></div><div class="paints"',
  '<div class="spec" id="spec"></div><div class="focus-title" lang="ar" dir="rtl">استكشف أجزاء السيارة</div><div class="focus-grid"><button data-focus="engine">المحرك</button><button data-focus="wheelFL">العجلة الأمامية</button><button data-focus="wheelRL">العجلة الخلفية</button><button data-focus="lights">المصابيح</button><button data-focus="cabin">المقصورة</button><button data-focus="body">الهيكل</button><button data-focus="rear">الخلف</button><button data-focus="overview">عرض كامل</button></div><div class="paints"',
  'garage camera buttons'
);

js = replaceOnce(js,
  'n(`#blights`,()=>this.on.lights()),',
  'n(`#blights`,()=>this.on.lights()),n(`#binfo`,()=>this.on.infoToggle()),n(`#binfoClose`,()=>this.on.infoToggle()),this.root.querySelectorAll(`[data-focus]`).forEach(e=>e.addEventListener(`click`,()=>this.on.infoView(e.dataset.focus))),',
  'garage information events'
);

// Connect the new controls to the actual car model and its real parts.
js = replaceOnce(js,
  'n.sky=()=>this.openSky(),',
  'n.sky=()=>this.openSky(),n.infoToggle=()=>{let g=this.hud.root.querySelector(`#garage`),b=this.hud.root.querySelector(`#binfo`);g.classList.toggle(`info-open`);b.setAttribute(`aria-expanded`,String(g.classList.contains(`info-open`)))},n.infoView=e=>{let v=this.view,m=v.model;v.root.updateMatrixWorld(!0);let box=o=>new ho().setFromObject(o),target=new R(rV,iV,0),yaw=.45,pitch=.2,dist=6.2,b=box(m),center=o=>o.getCenter(new R);if(e===`overview`){target.copy(center(b)),yaw=.45,pitch=.15,dist=8.6}else if(e===`wheelFL`||e===`wheelRL`){let w=v.wheels[e===`wheelFL`?0:2];target.copy(center(box(w))),yaw=Math.atan2(target.x-rV,target.z),pitch=.28,dist=5.1}else if(e===`lights`||e===`rear`){let o=m.getObjectByName(e===`lights`?`headlights`:`brake_lights`);target.copy(center(box(o))),yaw=e===`lights`?0:Math.PI,pitch=.2,dist=5.5}else if(e===`cabin`){let o=m.getObjectByName(`cabin`)||m;target.copy(center(box(o))),yaw=.45,pitch=.32,dist=5.8}else if(e===`engine`){target.set(center(b).x,b.min.y+(b.max.y-b.min.y)*.48,b.max.z-(b.max.z-b.min.z)*.2),yaw=0,pitch=.28,dist=5.7}else{target.copy(center(b)),yaw=.45,pitch=.2,dist=6.4}this.showroom.focus(yaw,pitch,dist,target.x,target.y,target.z)},',
  'main garage camera callbacks'
);

// Smooth overlay styling. The existing car and showroom remain underneath.
const styles = `
.info-trigger{position:absolute;z-index:8;top:20px;right:26px;width:46px;height:46px;border:1px solid #ffffff45;border-radius:14px;background:#101820c9;color:var(--ink);font-size:27px;pointer-events:auto;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 5px 24px #0005}
#garage .side{z-index:7;top:82px;bottom:82px;left:24px;width:min(340px,42vw);max-height:calc(100% - 164px);overflow-y:auto;overscroll-behavior:contain;transition:opacity .28s ease,transform .32s ease,visibility .28s;transform:translateX(0);scrollbar-width:thin}
#garage:not(.info-open) .side{opacity:0;visibility:hidden;pointer-events:none;transform:translateX(-22px)}
#garage .info-close{float:right;width:30px;height:30px;padding:0;border-radius:9px;font-size:21px;line-height:1}
#garage .focus-title{margin:12px 0 7px;color:var(--dim);font-size:13px;font-weight:700}
#garage .focus-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:10px}
#garage .focus-grid button{min-height:34px;padding:5px 8px;border:1px solid #ffffff20;border-radius:9px;background:#ffffff0c;color:var(--ink);font-size:12px;font-weight:700}
#garage .focus-grid button:active{border-color:var(--gold);background:#e9b44c25}
#garage .side h2{padding-right:34px}
@media(max-height:520px){
 #garage .side{top:66px;bottom:66px;max-height:calc(100% - 132px);padding:9px 12px}
 #garage .focus-title{margin:7px 0 5px}
 #garage .focus-grid{gap:4px;margin-bottom:6px}
 #garage .focus-grid button{min-height:29px;padding:3px 6px}
 #garage .paints{margin:6px 0}
 .info-trigger{top:10px;right:12px;width:40px;height:40px}
}
@media(max-width:640px){
 #garage .side{left:12px;right:auto;width:min(330px,72vw)}
 .info-trigger{right:12px}
}
`;

if (css.includes('.info-trigger{')) {
  throw new Error('Garage styles already appear to be installed');
}
css += '\n' + styles;

fs.writeFileSync(jsFile, js);
fs.writeFileSync(cssFile, css);
console.log('Khayet Hna Android garage update applied successfully.');
