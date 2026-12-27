(function(){
'use strict';
var P = 'assets/';
var I = {
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  trunk:'<path d="M4 17h16v-5l-2-4H6l-2 4v5z"/><path d="M4 17v2h4v-2M16 17v2h4v-2M8 12h8"/>',
  window:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16M7 14l3 3M14 14l3 3"/>',
  snow:'<path d="M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M9 4l3 2 3-2M9 20l3-2 3 2M4.5 9.5l.5 3.5-3 1.3M19.5 14.5l-.5-3.5 3-1.3M4.5 14.5l3.5-.5 1.3 3M19.5 9.5l-3.5.5-1.3-3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  fan:'<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 3-6 5-4s-1 5-5 4zM14 12c4 0 6 3 4 5s-5-1-4-5zM12 14c0 4-3 6-5 4s1-5 5-4zM10 12c-4 0-6-3-4-5s5 1 4 5z"/>',
  locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  shield:'<path d="M12 3 5 6v5c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/>',
  battery:'<rect x="2" y="7" width="17" height="10" rx="2.5"/><path d="M22 10v4M6 10v4M10 10v4M14 10v4"/>',
  bolt:'<path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9z"/>',
  car:'<path d="M5 16v2M19 16v2M3 15v-3l2.2-5.1A2 2 0 0 1 7 5.5h10a2 2 0 0 1 1.8 1.4L21 12v3"/><path d="M3 15h18M5 12h14M7 16a1.5 1.5 0 1 0 3 0M14 16a1.5 1.5 0 1 0 3 0"/>',
  route:'<circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5"/>',
  gauge:'<path d="M4 16a8 8 0 1 1 16 0M12 13l3.5-4M6.5 16h11"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
  home:'<path d="m3 11 9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  leaf:'<path d="M20 4c-9 0-15 4.5-15 11a5 5 0 0 0 5 5c6 0 10-6.5 10-16z"/><path d="M4 20c3-5 7-8 12-10"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l3 3M14 9l2 2"/>',
  bluetooth:'<path d="m7 7 10 10-5 4V3l5 4L7 17"/>',
  msg:'<path d="M21 12a8 8 0 0 1-8 8H6l-4 2 1.5-4.5A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 15h5"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-3-4 0M12 8c2-4 6-3 4 0"/>',
  rotate:'<path d="M3 12a9 9 0 0 1 15-6l2 2M21 3v5h-5M21 12a9 9 0 0 1-15 6l-2-2M3 21v-5h5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  sunroof:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 12h18M9 6v6M15 6v6"/>',
  heated:'<path d="M7 3c-1 3 1 4 0 7M12 3c-1 3 1 4 0 7M17 3c-1 3 1 4 0 7M5 14h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3z"/>',
  power:'<path d="M12 3v9"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  mountain:'<path d="m3 19 6-10 4 6 2-3 6 7z"/><circle cx="17" cy="6" r="2"/>',
  music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>'
};
function icon(n,s,c){ s=s||20; var d=I[n]||I.info; return '<svg class="ico '+(c||'')+'" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'; }
function unLockIc(s){ return '<svg class="ico" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 7.5-1.5"/></svg>'; }
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function clamp(n,a,b){ return Math.max(a,Math.min(b,n)); }
function pad2(n){ return n<10?'0'+n:''+n; }
function fmtTime(d){ d=d||new Date(); return pad2(d.getHours())+':'+pad2(d.getMinutes()); }
function num(v){ return (Math.round(v*10)/10).toString(); }
var App, Tabbar, Toasts, SheetRoot, TS;
var STORAGE='molo_car_control_v1';
function defaults(){ return {
  version:1, tab:'home', sheet:null, scene:null,
  v:{ locked:true, trunk:false, windows:[0,0,0,0], sunroof:0, finding:false, soc:78, range:468, charging:false, chargeLimit:80, gear:'P',
      ac:{ on:false, temp:22.5, mode:'auto', fan:2, heated:false },
      tires:[{p:240,t:31},{p:242,t:32},{p:238,t:30},{p:239,t:30}], health:96, odo:12846, avg:13.8, batteryCap:76.5 },
  settings:{ haptics:true, notify:true, autoLock:true, guard:false, name:'MOLO车主', plate:'沪A·MOLO7', vin:'LMOLO2026KX110086' },
  trips:[ {from:'静安 · 南京西路',to:'浦东 · 世纪公园',km:12.6,kwh:1.8,mins:26,time:'今天 09:24'}, {from:'浦东 · 世纪公园',to:'公司 · 张江',km:8.4,kwh:1.2,mins:19,time:'今天 08:31'}, {from:'家 · 静安',to:'外滩 · 中山东一路',km:7.8,kwh:1.1,mins:22,time:'昨天 19:06'} ],
  unread:true, profile:{ days:186, points:1280 }
}; }
function load(){ try{ var raw=localStorage.getItem(STORAGE); if(!raw) return defaults(); var s=JSON.parse(raw); var d=defaults(); if(!s || s.version!==1) return d; s.v=Object.assign({},d.v,s.v||{}); s.v.ac=Object.assign({},d.v.ac,(s.v&&s.v.ac)||{}); s.v.charging=false; s.v.finding=false; if(!Array.isArray(s.v.tires)||s.v.tires.length!==4) s.v.tires=d.v.tires; s.settings=Object.assign({},d.settings,s.settings||{}); s.trips=s.trips||d.trips; s.profile=Object.assign({},d.profile,s.profile||{}); s.tab=s.tab||'home'; s.sheet=null; return s; }catch(e){ return defaults(); } }
var state=load();
function save(){ try{ localStorage.setItem(STORAGE,JSON.stringify(state)); }catch(e){} }
function haptic(){ if(state.settings.haptics && navigator.vibrate){ try{ navigator.vibrate(12); }catch(e){} } }
function toast(msg,type){ haptic(); var d=document.createElement('div'); d.className='toast'+(type==='warn'?' warn':''); d.innerHTML=icon(type==='warn'?'info':'check',15)+'<span></span>'; d.querySelector('span').textContent=msg; Toasts.appendChild(d); while(Toasts.children.length>3){ Toasts.removeChild(Toasts.firstChild); } setTimeout(function(){ d.classList.add('out'); setTimeout(function(){ if(d.parentNode) d.parentNode.removeChild(d); },320); },2200); }
var findTimer=null;
function clearFind(){ if(findTimer){ clearTimeout(findTimer); findTimer=null; } }
function setScene(key){
  clearFind(); state.v.finding=false; state.scene=key; var v=state.v;
  if(key==='home'){ v.locked=true; v.trunk=false; v.windows=[0,0,0,0]; v.sunroof=0; v.ac.on=false; v.ac.heated=false; }
  if(key==='camp'){ v.locked=false; v.trunk=true; v.windows=[30,30,20,20]; v.sunroof=30; v.ac.on=false; v.ac.heated=false; }
  if(key==='cool'){ v.locked=true; v.windows=[0,0,0,0]; v.sunroof=0; v.ac.on=true; v.ac.mode='cool'; v.ac.temp=19; v.ac.fan=3; v.ac.heated=false; }
  if(key==='warm'){ v.locked=true; v.windows=[0,0,0,0]; v.sunroof=0; v.ac.on=true; v.ac.mode='heat'; v.ac.temp=27; v.ac.fan=2; v.ac.heated=true; }
  if(key==='drive'){ v.locked=true; v.windows=[0,0,0,0]; v.sunroof=0; v.ac.on=true; v.ac.mode='auto'; v.ac.temp=24; v.ac.fan=2; v.ac.heated=false; }
  save(); render(true);
  var names={home:'回家',camp:'露营',cool:'清凉',warm:'暖冬',drive:'出发'}; toast(names[key]+'模式已开启');
}
function quickBtn(action,ic,label,sub,on,warn){ return '<button class="quick'+(on?' on':'')+(warn?' warn':'')+'" data-action="'+action+'" aria-pressed="'+(on?'true':'false')+'"><span class="qi">'+icon(ic,23)+'</span><b>'+label+'</b><small>'+sub+'</small></button>'; }
function renderHome(){
  var v=state.v; var winOpen=v.windows.some(function(x){return x>0;});
  var heroCls='hero'+(v.finding?' searching':'')+(v.ac.on?' powered':'');
  var status=v.finding?'正在寻车 · 灯光闪烁':(v.locked?'已锁车 · 驻车守护中':'已解锁 · 请确认车门');
  var acSub=v.ac.on?num(v.ac.temp)+'°C · '+({auto:'自动',cool:'制冷',heat:'制热'}[v.ac.mode]||'自动'):'已关闭';
  var h='';
  h+='<div class="page">';
  h+='<div class="topbar"><div class="brand"><img src="'+P+'branding/molo_app_icon_216.png" alt="MOLO"><div class="bt"><b>MOLO车控</b><span>SMART CONNECTED DRIVE</span></div></div><button class="icon-btn" data-action="notifications" aria-label="消息通知">'+icon('bell',20)+(state.unread?'<i class="dot"></i>':'')+'</button></div>';
  h+='<button class="car-select" data-action="vehicle-info" style="width:100%"><span class="car-id"><i class="pulse-dot"></i><b>KX11 长续航版</b><em>'+state.settings.plate+'</em></span><span class="link-mini">车辆信息'+icon('chevron',13)+'</span></button>';
  h+='<section class="'+heroCls+'" aria-label="车辆状态"><div class="hero-art"></div><div class="hero-top"><div class="pill'+(v.locked?'':' warn')+'"><i></i>'+status+'</div><div class="pill">'+icon('sun',13)+'<span>车外 '+num(v.soc>0?24:24)+'°C</span></div></div>';
  h+='<div class="hero-ambient"><span class="ring r1"></span><span class="ring r2"></span><span class="ring r3"></span></div>';
  h+='<div class="car-wrap"><span class="car-shadow"></span><img class="hero-car" src="'+P+'home/widget_car_kx11.png" alt="MOLO KX11 车辆渲染图" draggable="false"></div>';
  h+='<div class="hero-meta"><div class="plate"><b>KX11</b><span>天青灰 · 五门两盖已检</span></div><div class="hero-env"><span class="temp">'+icon('fan',13)+'26°C</span><span class="divider"></span><span>室外 24°C</span></div></div>';
  h+='<div class="hero-tags"><span class="tag">'+icon('gauge',12)+(v.ac.on?'空调 '+num(v.ac.temp)+'°C':'空调已关')+'</span><span class="tag'+(winOpen?' warm':'')+'">'+icon('window',12)+(winOpen?'车窗通风中':'车窗已关')+'</span>'+(v.charging?'<span class="tag warm">'+icon('bolt',12)+'正在充电</span>':'')+'</div></section>';
  h+='<div class="section-head"><h2>快捷控制 <span class="hint">远程车控</span></h2><button class="more" data-action="open-controls">全部'+icon('chevron',13)+'</button></div>';
  h+='<div class="quick-grid">';
  h+=quickBtn('toggle-lock',v.locked?'lock':'lock',v.locked?'已闭锁':'已解锁',v.locked?'点击解锁':'点击闭锁',v.locked,false);
  h+=quickBtn('quick-climate',v.ac.on?(v.ac.mode==='heat'?'sun':'snow'):'fan','空调',acSub,v.ac.on,false);
  h+=quickBtn('toggle-trunk','trunk',v.trunk?'尾门已开':'尾门','点击'+(v.trunk?'关闭':'开启'),v.trunk,true);
  h+='<button class="quick'+(v.finding?' on warn flash':'')+'" data-action="find-car" aria-pressed="'+(v.finding?'true':'false')+'"><span class="qi">'+icon(v.finding?'locate':'locate',23)+'</span><b>'+(v.finding?'寻车中':'寻车')+'</b><small>'+(v.finding?'闪灯鸣笛':'闪灯鸣笛')+'</small></button>';
  h+='</div>';
  h+='<section class="energy-card" aria-label="能量概览"><div class="energy-main"><div class="energy-copy"><div class="eyebrow">'+icon('leaf',13)+'POWER OVERVIEW</div><div class="big"><b>'+v.soc+'</b><span>% 电量</span></div><p>预计可行驶 <b>'+v.range+' km</b> · '+(v.charging?'充电中':'驻车待命')+'</p></div><button class="gauge" style="--soc:'+v.soc+'" data-action="go-energy" aria-label="查看能量详情"><span class="g-in">'+icon('bolt',17)+'<b>'+v.range+'</b><small>KM</small></span></button></div>';
  h+='<div class="energy-split"><div class="metric"><small>累计里程</small><b>'+v.odo.toLocaleString('en-US')+'<em>km</em></b></div><div class="metric"><small>平均能耗</small><b>'+v.avg.toFixed(1)+'<em>kWh/100km</em></b></div><div class="metric"><small>电池健康</small><b>'+v.health+'<em>%</em></b></div></div></section>';
  h+='<div class="section-head"><h2>场景模式 <span class="hint">一键联动</span></h2></div>';
  h+='<div class="scroll-x">';
  var scenes=[['home','回家','已锁车 · 安静陪伴','home'],['camp','露营','尾门开启 · 外放电','mountain'],['cool','清凉','急速降温 19°C','snow'],['warm','暖冬','温暖座舱 27°C','sun'],['drive','出发','导航就绪 · 活力启程','route']];
  scenes.forEach(function(sc){ var act=state.scene===sc[0]; h+='<button class="scene'+(act?' active':'')+'" data-action="scene" data-scene="'+sc[0]+'" aria-pressed="'+act+'"><span class="s-check">'+icon('check',13)+'</span><span class="si">'+icon(sc[3],18)+'</span><b>'+sc[1]+'</b><small>'+sc[2]+'</small></button>'; });
  h+='</div>';
  h+='<div class="section-head"><h2>爱车动态</h2><button class="more" data-action="tab" data-tab="vehicle">查看全部'+icon('chevron',13)+'</button></div>';
  h+='<div class="two-col"><button class="mini-card" data-action="tab" data-tab="vehicle"><span class="glow"></span><div class="mini-head"><span>爱车状态</span>'+icon('shield',18)+'</div><div class="val">'+v.health+'<small>健康分</small></div><p>四轮胎压正常 · 车辆状态良好</p></button>';
  var tr=state.trips[0]; h+='<button class="mini-card" data-action="go-energy"><span class="glow"></span><div class="mini-head"><span>最近行程</span>'+icon('route',18)+'</div><div class="val">'+num(tr.km)+'<small>km</small></div><p>'+tr.time+' · 能耗 '+num(tr.kwh)+' kWh</p></button></div>';
  h+='</div>'; return h;
}
function renderVehicle(){
  var v=state.v; var h='<div class="page">';
  h+='<div class="page-head"><div><div class="eyebrow">VEHICLE STATUS</div><h1>爱车状态</h1><p>KX11 · 实时车况尽在掌握</p></div><div class="ph-icon">'+icon('car',24)+'</div></div>';
  h+='<section class="vehicle-visual"><div class="vv-orbit"></div><div class="vv-copy"><h2>MOLO KX11</h2><p>'+state.settings.plate+' · 天青灰 · 长续航版</p></div><img class="vv-car" src="'+P+'home/widget_car_kx11.png" alt="KX11"><div class="vv-chips"><span class="tag">'+icon('shield',12)+(v.locked?'全车已闭锁':'车辆已解锁')+'</span><span class="tag">'+icon('battery',12)+'电量 '+v.soc+'%</span><span class="tag">'+icon('route',12)+'续航 '+v.range+' km</span></div></section>';
  h+='<div class="status-grid" style="margin-bottom:11px"><div class="status-item'+(v.locked?'':' warn')+'"><span class="st-ic">'+icon(v.locked?'lock':'lock',16)+'</span><div><b>车门锁</b><span>'+(v.locked?'已闭锁':'已解锁')+'</span></div></div><div class="status-item'+(v.trunk?' warn':'')+'"><span class="st-ic">'+icon('trunk',16)+'</span><div><b>后备箱</b><span>'+(v.trunk?'已开启':'已关闭')+'</span></div></div><div class="status-item'+(v.windows.some(function(x){return x>0;})?' warn':'')+'"><span class="st-ic">'+icon('window',16)+'</span><div><b>车窗</b><span>'+(v.windows.every(function(x){return x===0;})?'全部已关':'部分开启')+'</span></div></div><div class="status-item'+(v.charging?'':' warn')+'"><span class="st-ic">'+icon('bolt',16)+'</span><div><b>充电口</b><span>'+(v.charging?'充电中':'未连接')+'</span></div></div></div>';
  h+='<div class="card"><div class="card-title"><h3>'+icon('gauge',17)+'胎压监测</h3><span class="badge">正常</span></div><div class="status-grid">';
  var tn=['左前轮','右前轮','左后轮','右后轮']; v.tires.forEach(function(t,i){ h+='<div class="tire-box"><div><small>'+tn[i]+'</small><b>'+t.p+'<em>kPa</em></b></div><span>'+t.t+'°C</span></div>'; });
  h+='</div><p class="sheet-note">推荐胎压 240–250 kPa，冷车胎压会随气温略有波动。</p></div>';
  h+='<div class="card"><div class="card-title"><h3>'+icon('shield',17)+'车辆健康</h3><span class="badge blue">评分 '+v.health+'</span></div><div class="health-list">';
  var hr=[['bolt','动力电池','电量 '+v.soc+'% · 剩余 '+v.range+' km',v.health],['gauge','轮胎状态','四轮胎压正常 · 温度正常',98],['fan','空调系统','滤芯洁净 · 制冷剂充足',95],['route','制动系统','刹车片剩余厚度 9.2 mm',97]];
  hr.forEach(function(r){ h+='<div class="health-row"><span class="hi">'+icon(r[0],16)+'</span><div class="hc"><b>'+r[1]+'</b><small>'+r[2]+'</small><div class="meter"><i style="--w:'+r[3]+'%"></i></div></div><span class="ok">良好</span></div>'; });
  h+='</div></div>';
  h+='<div class="card"><div class="card-title"><h3>'+icon('settings',17)+'快捷车控</h3></div><div class="control-row"><button class="chip-btn'+(v.locked?' on':'')+'" data-action="toggle-lock">'+icon(v.locked?'lock':'lock',15)+(v.locked?'车辆已闭锁':'车辆已解锁')+'</button><button class="chip-btn'+(v.trunk?' on':'')+'" data-action="toggle-trunk">'+icon('trunk',15)+(v.trunk?'关闭尾门':'开启尾门')+'</button><button class="chip-btn" data-action="open-controls">'+icon('window',15)+'更多控制</button></div></div>';
  h+='<div class="card"><div class="card-title"><h3>'+icon('info',17)+'车辆档案</h3></div><div class="info-block"><b>VIN '+state.settings.vin+'</b><p>车辆型号 MOLO KX11 长续航版 · 天青灰<br>电池容量 '+v.batteryCap+' kWh · 累计行驶 '+v.odo.toLocaleString('en-US')+' km<br>下次保养建议：2027年3月 / 20,000 km</p></div></div>';
  h+='</div>'; return h;
}
function renderEnergy(){
  var v=state.v; var h='<div class="page">';
  h+='<div class="page-head"><div><div class="eyebrow">ENERGY CENTER</div><h1>能量中心</h1><p>续航、充电与每一程的能耗</p></div><div class="ph-icon">'+icon('bolt',24)+'</div></div>';
  h+='<section class="card energy-hero"><div class="battery-wrap" style="--soc:'+v.soc+'"><div class="battery-ring"></div><div class="battery-core">'+icon('battery',29)+'<b>'+v.soc+'<sup>%</sup></b><small>'+(v.charging?'正在充电':'剩余电量')+'</small></div></div>';
  h+='<div class="range-line">预计可行驶 <b>'+v.range+' km</b> · '+(v.charging?'已充至上限 '+v.chargeLimit+'% 自动停止':'按近期驾驶习惯估算')+'</div>';
  h+='<div class="energy-actions"><button class="btn '+(v.charging?'btn-warm':'btn-primary')+'" data-action="charge-toggle">'+icon(v.charging?'power':'bolt',16)+(v.charging?'停止充电':'开始充电')+'</button><button class="btn btn-ghost" data-action="open-charge">'+icon('settings',16)+'充电设置</button></div>';
  h+='<div class="charging-banner'+(v.charging?' show':'')+'">'+icon('bolt',15)+'<span>'+(v.charging?'交流慢充中 · 预计 '+Math.max(1,Math.ceil((v.chargeLimit-v.soc)*0.22))+' 分钟后充至 '+v.chargeLimit+'%':'充电枪已连接 · 即插即充已就绪')+'</span></div></section>';
  h+='<div class="stat-trio"><div class="stat-box"><small>电池健康</small><b>'+v.health+'<em>%</em></b><span>SOH · 优良</span></div><div class="stat-box"><small>平均能耗</small><b>'+v.avg.toFixed(1)+'<em>kWh/100km</em></b><span>近 30 天</span></div><div class="stat-box"><small>累计里程</small><b>'+v.odo.toLocaleString('en-US')+'<em>km</em></b><span>总行驶里程</span></div></div>';
  h+='<div class="card" style="margin-top:11px"><div class="card-title"><h3>'+icon('battery',17)+'充电上限</h3><span class="badge">'+v.chargeLimit+'%</span></div><div class="plan-row"><div class="pr-copy"><b>日常充电建议设置 80%</b><small>降低满充频次，有助于延长电池寿命</small></div><output id="charge-limit-out" style="font-size:22px;font-weight:730;color:var(--accent)">'+v.chargeLimit+'%</output></div><input class="range" id="charge-limit" type="range" min="50" max="100" step="5" value="'+v.chargeLimit+'" style="--p:'+((v.chargeLimit-50)/50*100)+'%" aria-label="充电上限"><div style="display:flex;justify-content:space-between;font-size:9.5px;color:var(--dim)"><span>50%</span><span>80% 推荐</span><span>100%</span></div></div>';
  h+='<div class="section-head"><h2>最近行程 <span class="hint">近 24 小时</span></h2><span style="font-size:11px;color:var(--muted)">共 '+state.trips.length+' 段</span></div><div class="card">';
  state.trips.forEach(function(t){ h+='<div class="trip"><div class="t-path"><div class="t-dots"><i></i><span></span><i class="end"></i></div><div class="t-route"><b>'+t.from+'</b><b>'+t.to+'</b><small>'+t.time+' · '+t.mins+' 分钟</small></div></div><div class="t-stats"><b>'+num(t.km)+'<em>km</em></b><small>能耗 '+num(t.kwh)+' kWh</small></div></div>'; });
  h+='</div></div>'; return h;
}
function renderProfile(){
  var s=state.settings; var h='<div class="page">';
  h+='<div class="page-head"><div><div class="eyebrow">MY MOLO</div><h1>我的</h1><p>账号、数字钥匙与爱车设置</p></div><div class="ph-icon">'+icon('user',24)+'</div></div>';
  h+='<section class="profile-hero"><img class="p-car" src="'+P+'home/widget_car_kx11.png" alt=""><div class="profile-avatar"><img src="'+P+'cabin/dark/KX11.webp" alt="车主头像" style="width:100%;height:100%;object-fit:cover"></div><div class="profile-info"><div class="uname"><b>'+s.name+'</b><span>PRO 车主</span></div><p>MOLO ID · '+String(state.profile.points).padStart(4,'0')+' · 已陪伴 '+state.profile.days+' 天</p><p>'+s.plate+' · KX11 长续航版</p></div></section>';
  h+='<button class="dk-card" data-action="open-key"><div class="dk-top"><small>DIGITAL KEY · 数字钥匙</small>'+icon('key',22)+'</div><h3>手机就是车钥匙</h3><p>'+icon('bluetooth',13)+(s.autoLock?'蓝牙已连接 · 靠近自动解锁':'蓝牙已连接 · 点击车辆解锁')+'</p><div class="dk-foot"><span>MOLO KX11 · '+s.plate+'</span><em>查看钥匙 '+icon('chevron',12)+'</em></div></button>';
  h+='<div class="list-card">';
  h+='<button class="list-row" data-action="open-settings"><span class="li">'+icon('settings',17)+'</span><span class="lc"><b>车辆与账号设置</b><small>解锁偏好、蓝牙钥匙、隐私与安全</small></span>'+icon('chevron',16,'chev')+'</button>';
  h+='<button class="list-row" data-action="open-controls"><span class="li blue">'+icon('car',17)+'</span><span class="lc"><b>远程车控面板</b><small>车窗、天窗、尾门、寻车与哨兵</small></span>'+icon('chevron',16,'chev')+'</button>';
  h+='<button class="list-row" data-action="open-notifications"><span class="li warm">'+icon('msg',17)+'</span><span class="lc"><b>消息中心</b><small>车辆通知、系统消息与活动提醒</small></span>'+(state.unread?'<span class="count">1</span>':icon('chevron',16,'chev'))+'</button>';
  h+='<button class="list-row" data-action="open-help"><span class="li pink">'+icon('help',17)+'</span><span class="lc"><b>帮助与反馈</b><small>常见问题、使用指南与意见反馈</small></span>'+icon('chevron',16,'chev')+'</button>';
  h+='<button class="list-row" data-action="open-about"><span class="li">'+icon('info',17)+'</span><span class="lc"><b>关于 MOLO车控</b><small>版本 2.1.6 · 本地交互体验版</small></span>'+icon('chevron',16,'chev')+'</button>';
  h+='</div>';
  h+='<div class="section-head"><h2>我的权益</h2></div><div class="status-grid"><div class="status-item"><span class="st-ic">'+icon('gift',16)+'</span><div><b>MOLO 积分</b><span>'+state.profile.points+' 分</span></div></div><div class="status-item"><span class="st-ic">'+icon('shield',16)+'</span><div><b>质保状态</b><span>整车 8 年质保</span></div></div></div>';
  h+='<div class="about-card"><img src="'+P+'branding/molo_app_icon_216.png" alt="">MOLO车控 · 本地离线原型 v1.0</div>';
  h+='</div>'; return h;
}
function renderTabbar(){
  var tabs=[['home','home','首页'],['vehicle','car','爱车'],['energy','bolt','能量'],['profile','user','我的']];
  var h=''; tabs.forEach(function(t){ h+='<button class="tab'+(state.tab===t[0]?' active':'')+'" data-action="tab" data-tab="'+t[0]+'" aria-current="'+(state.tab===t[0]?'page':'false')+'">'+icon(t[1],22)+'<span>'+t[2]+'</span></button>'; }); Tabbar.innerHTML=h;
}
function sheetFrame(title,sub,ic,body){ return '<div class="sheet-backdrop" data-action="close-sheet"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="'+title+'"><div class="sheet-grab"></div><div class="sheet-head"><div class="sh-t"><span class="sh-ic">'+icon(ic,19)+'</span><div><h2>'+title+'</h2><p>'+sub+'</p></div></div><button class="sheet-close" data-action="close-sheet" aria-label="关闭">'+icon('x',17)+'</button></div>'+body+'</section>'; }
function sheetClimate(){
  var a=state.v.ac; var mode={auto:'自动',cool:'制冷',heat:'制热'}; var stage='climate-stage'+(a.on&&a.mode==='cool'?' cooling':'')+(a.on&&a.mode==='heat'?' heating':'');
  var body='<div class="'+stage+'" data-on="'+a.on+'"><div class="temp-big"><b>'+num(a.temp)+'</b><sup>°C</sup></div><p>'+(a.on?'空调已开启 · '+mode[a.mode]+'模式 · '+a.fan+' 档风量':'空调已关闭 · 点击下方按钮开启')+'</p><div class="fan-vis" aria-hidden="true"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i><i style="--i:3"></i><i style="--i:4"></i></div></div>';
  body+='<div class="control-row"><button class="chip-btn'+(a.on?' on':'')+'" data-action="ac-power">'+icon('power',15)+(a.on?'空调已开':'开启空调')+'</button><button class="chip-btn'+(a.mode==='auto'?' on':'')+'" data-action="ac-mode" data-val="auto">'+icon('fan',15)+'自动</button><button class="chip-btn'+(a.mode==='cool'?' on':'')+'" data-action="ac-mode" data-val="cool">'+icon('snow',15)+'制冷</button><button class="chip-btn'+(a.mode==='heat'?' on':'')+'" data-action="ac-mode" data-val="heat">'+icon('sun',15)+'制热</button><button class="chip-btn" data-action="ac-fan">'+icon('fan',15)+'风量 '+a.fan+' 档</button></div>';
  body+='<div class="temp-slider"><span class="ts-min">16°</span><input class="range" id="ac-temp" type="range" min="16" max="30" step="0.5" value="'+a.temp+'" style="--p:'+((a.temp-16)/14*100)+'%" aria-label="目标温度"><span class="ts-max">30°</span></div>';
  body+='<div class="seat-row"><button class="seat-btn'+(a.heated?' on':'')+'" data-action="toggle-heated">'+icon('heated',18)+'<div>主驾座椅加热</div><small>'+(a.heated?'已开启 · 低档':'点击开启')+'</small></button><button class="seat-btn'+(a.heated?' on':'')+'" data-action="toggle-heated"><div>方向盘加热</div><small>'+(a.heated?'已联动开启':'点击开启')+'</small></button></div>';
  body+='<div class="sheet-actions"><button class="btn btn-ghost" data-action="close-sheet">稍后再说</button><button class="btn btn-primary" data-action="close-sheet">'+icon('check',16)+'完成</button></div><p class="sheet-note">远程空调将使用车辆电量，驻车状态下请注意剩余续航。</p>';
  return sheetFrame('空调控制','远程调温 · 座椅与风量','snow',body);
}
function sheetControls(){
  var v=state.v; var anyWin=v.windows.some(function(x){return x>0;}); var winLabel=v.windows.every(function(x){return x===0;})?'全部已关':(v.windows.every(function(x){return x>=100;})?'全部开启':'部分开启 · 通风');
  var body='<div class="ctrl-grid">';
  body+='<button class="ctrl-tile'+(anyWin?' on':'')+'" data-action="cycle-windows"><span class="ci">'+icon('window',18)+'</span><div><b>四门车窗</b><small>'+winLabel+'</small></div></button>';
  body+='<button class="ctrl-tile'+(v.sunroof>0?' on':'')+'" data-action="toggle-sunroof"><span class="ci">'+icon('sunroof',18)+'</span><div><b>全景天窗</b><small>'+(v.sunroof>0?'已翘起通风':'已关闭')+'</small></div></button>';
  body+='<button class="ctrl-tile'+(v.trunk?' on':'')+'" data-action="toggle-trunk"><span class="ci">'+icon('trunk',18)+'</span><div><b>电动尾门</b><small>'+(v.trunk?'已开启':'已关闭')+'</small></div></button>';
  body+='<button class="ctrl-tile'+(v.finding?' on':'')+'" data-action="find-car"><span class="ci">'+icon('locate',18)+'</span><div><b>寻车</b><small>'+(v.finding?'闪灯鸣笛中':'闪灯鸣笛')+'</small></div></button>';
  body+='<button class="ctrl-tile'+(state.settings.guard?' on':'')+'" data-action="toggle-guard"><span class="ci">'+icon('shield',18)+'</span><div><b>哨兵模式</b><small>'+(state.settings.guard?'驻车守护中':'已关闭')+'</small></div></button>';
  body+='<button class="ctrl-tile'+(v.locked?' on':'')+'" data-action="toggle-lock"><span class="ci">'+icon('lock',18)+'</span><div><b>全车闭锁</b><small>'+(v.locked?'已闭锁':'已解锁')+'</small></div></button>';
  body+='</div><div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'完成</button></div><p class="sheet-note">远程控制通过本地交互模拟，所有指令仅在本页面内生效，不会发送到真实车辆。</p>';
  return sheetFrame('远程车控','车窗、天窗、尾门与守护','car',body);
}
function sheetCharge(){ var v=state.v; var body='<div class="info-block"><b>当前电量 '+v.soc+'% · 预计续航 '+v.range+' km</b><p>日常通勤建议将充电上限设置为 80%，长途出行前可临时调整至 100%。</p></div><div class="card" style="margin-top:11px;background:rgba(130,235,220,.045)"><div class="plan-row"><div class="pr-copy"><b>充电上限</b><small>达到设定值后自动停止充电</small></div><output id="sheet-limit-out" style="font-size:22px;font-weight:730;color:var(--accent)">'+v.chargeLimit+'%</output></div><input class="range" id="sheet-charge-limit" type="range" min="50" max="100" step="5" value="'+v.chargeLimit+'" style="--p:'+((v.chargeLimit-50)/50*100)+'%" aria-label="充电上限"></div><div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'保存设置</button></div>'; return sheetFrame('充电设置','智能充电 · 电池养护','battery',body); }
function sheetKey(){ var s=state.settings; var v=state.v; var body='<button class="dk-card" data-action="toggle-lock"><div class="dk-top"><small>MOLO DIGITAL KEY</small>'+icon('key',22)+'</div><h3>数字钥匙 · 已激活</h3><p>'+icon('bluetooth',13)+'蓝牙已连接 · 当前车辆'+(v.locked?'已闭锁':'已解锁')+'</p><div class="dk-foot"><span>'+s.plate+'</span><em>'+icon('power',13)+' 点击切换锁车</em></div></button><div class="info-block"><b>靠近自动解锁</b><p>手机靠近车辆约 1.5 米时自动解锁；离开车辆后自动落锁。可在设置中随时调整。</p></div><div class="sheet-actions"><button class="btn btn-primary" data-action="toggle-lock">'+icon(v.locked?'lock':'lock',16)+(v.locked?'解锁车辆':'闭锁车辆')+'</button><button class="btn btn-ghost" data-action="open-controls">远程车控</button></div><p class="sheet-note">数字钥匙为本地界面演示，不具备真实 NFC / BLE 车钥匙能力。</p>'; return sheetFrame('数字钥匙','手机就是车钥匙','key',body); }
function sheetSettings(){ var s=state.settings; var rows=[['haptics','操作反馈','轻触时提供轻微振动反馈','fan'],['notify','车辆通知','充电完成、车门未锁等提醒','bell'],['autoLock','靠近自动解锁','蓝牙钥匙靠近车辆自动解锁','bluetooth'],['guard','哨兵模式','驻车后录制异常震动与碰撞','shield']]; var body='<div class="list-card" style="background:rgba(130,235,220,.045)">'; rows.forEach(function(r){ body+='<button class="list-row" data-action="toggle-setting" data-key="'+r[0]+'" role="switch" aria-checked="'+!!s[r[0]]+'"><span class="li">'+icon(r[3],16)+'</span><span class="lc"><b>'+r[1]+'</b><small>'+r[2]+'</small></span><span class="switch" aria-checked="'+!!s[r[0]]+'"></span></button>'; }); body+='</div><div class="info-block"><b>账号与车辆</b><p>车主：'+s.name+'<br>绑定车辆：MOLO KX11 · '+s.plate+'<br>VIN：'+s.vin+'</p></div><div class="sheet-actions"><button class="btn btn-ghost" data-action="reset-state">'+icon('rotate',16)+'重置演示数据</button><button class="btn btn-primary" data-action="close-sheet">完成</button></div>'; return sheetFrame('车辆与账号设置','解锁偏好、蓝牙钥匙与安全','settings',body); }
function sheetNotifications(){ var msgs=[['shield','车辆自检完成','四轮胎压、动力电池与制动系统状态良好，健康评分 '+state.v.health+' 分。','今天 13:46'],['bolt','充电提醒','当前电量 '+state.v.soc+'%，建议将充电上限设置为 80% 以延长电池寿命。','今天 12:20'],['gift','MOLO 会员权益','本月车主积分已到账，可在「我的权益」中查看。','昨天 18:00']]; var body=''; msgs.forEach(function(m){ body+='<div class="msg-item"><span class="mi">'+icon(m[0],16)+'</span><div><b>'+m[1]+'</b><p>'+m[2]+'</p><small>'+m[3]+'</small></div></div>'; }); body+='<div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'我知道了</button></div>'; return sheetFrame('消息中心','车辆通知与系统消息','bell',body); }
function sheetHelp(){ var body='<div class="info-block"><b>远程车控没有反应？</b><p>请确认车辆处于驻车状态且网络连接正常。本页面为本地原型，所有按钮只改变页面内模拟状态。</p></div><div class="info-block"><b>如何连接车辆？</b><p>正式版需登录车主账号并完成车辆绑定。本原型已内置演示车辆 MOLO KX11，无需连接。</p></div><div class="info-block"><b>数据会保存吗？</b><p>会的。您的车控状态、场景选择与设置保存在本机浏览器 localStorage 中，可在设置内重置。</p></div><div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'知道了</button></div>'; return sheetFrame('帮助与反馈','常见问题与使用指南','help',body); }
function sheetAbout(){ var body='<div style="text-align:center;padding:8px 0 4px"><img src="'+P+'branding/molo_app_icon_216.png" alt="MOLO" style="width:72px;height:72px;border-radius:22px;margin:0 auto 12px;box-shadow:0 14px 30px rgba(0,0,0,.35)"><h3 style="margin:0 0 4px;font-size:17px">MOLO车控</h3><p style="margin:0;color:var(--muted);font-size:10.5px;letter-spacing:.08em">VERSION 2.1.6 · LOCAL WEB PROTOTYPE</p></div><div class="info-block"><b>关于本原型</b><p>这是根据用户提供的 iOS IPA 原件所做的本地交互复刻：重新实现首页车控、车辆状态、能量中心、我的、场景联动与快捷控制，全部数据为本地模拟，不连接真实车辆或云端。</p></div><div class="info-block"><b>版权说明</b><p>MOLO 名称、图标及车辆素材来自用户提供的原件，版权归原权利人所有。本原型仅供学习、研究与本地演示。</p></div><div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'返回</button></div>'; return sheetFrame('关于 MOLO车控','本地离线交互原型','info',body); }
function sheetCarInfo(){ var v=state.v; var body='<div class="vehicle-visual" style="margin-bottom:0"><div class="vv-orbit"></div><div class="vv-copy"><h2>MOLO KX11 长续航版</h2><p>'+state.settings.plate+' · 天青灰</p></div><img class="vv-car" src="'+P+'home/widget_car_kx11.png" alt="KX11"><div class="vv-chips"><span class="tag">'+icon('battery',12)+v.soc+'% 电量</span><span class="tag">'+icon('route',12)+v.range+' km</span></div></div><div class="info-block"><b>车辆识别码 VIN</b><p style="word-break:break-all">'+state.settings.vin+'</p></div><div class="info-block"><b>车辆参数</b><p>纯电续航 CLTC '+v.range+' km · 电池容量 '+v.batteryCap+' kWh<br>累计里程 '+v.odo.toLocaleString('en-US')+' km · 电池健康 '+v.health+'%</p></div><div class="sheet-actions"><button class="btn btn-primary btn-block" data-action="close-sheet">'+icon('check',16)+'完成</button></div>'; return sheetFrame('车辆信息','MOLO KX11 长续航版','car',body); }
function renderSheet(){
  if(!state.sheet){ SheetRoot.classList.remove('open'); SheetRoot.innerHTML=''; return; }
  var wasOpen=SheetRoot.classList.contains('open'); var html='';
  switch(state.sheet){ case 'climate': html=sheetClimate(); break; case 'controls': html=sheetControls(); break; case 'charge': html=sheetCharge(); break; case 'key': html=sheetKey(); break; case 'settings': html=sheetSettings(); break; case 'notifications': html=sheetNotifications(); break; case 'help': html=sheetHelp(); break; case 'about': html=sheetAbout(); break; case 'car-info': html=sheetCarInfo(); break; default: state.sheet=null; SheetRoot.classList.remove('open'); SheetRoot.innerHTML=''; return; }
  SheetRoot.innerHTML=html; if(!wasOpen){ SheetRoot.classList.remove('open'); requestAnimationFrame(function(){ requestAnimationFrame(function(){ SheetRoot.classList.add('open'); }); }); } else { SheetRoot.classList.add('open'); }
}
function updateStatusBar(){ var v=state.v; var bat='<svg width="25" height="13" viewBox="0 0 27 14" fill="none" aria-hidden="true"><rect x="1" y="1.5" width="21" height="11" rx="3.2" stroke="currentColor" stroke-opacity=".55"/><rect x="3" y="3.5" width="'+Math.max(2,Math.round(v.soc*0.17))+'" height="7" rx="1.5" fill="currentColor"/><path d="M24 5v4" stroke="currentColor" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></svg>'; var sig='<svg width="17" height="13" viewBox="0 0 18 13" fill="currentColor" aria-hidden="true"><rect x="0" y="9" width="3" height="4" rx=".8"/><rect x="5" y="7" width="3" height="6" rx=".8"/><rect x="10" y="4" width="3" height="9" rx=".8"/><rect x="15" y="1" width="3" height="12" rx=".8"/></svg>'; var wifi='<svg width="16" height="13" viewBox="0 0 24 19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2 6.5a15 15 0 0 1 20 0M5.5 10.5a10 10 0 0 1 13 0M9 14.2a4.7 4.7 0 0 1 6 0"/><circle cx="12" cy="17" r="1.4" fill="currentColor" stroke="none"/></svg>'; $('#sb-right').innerHTML=sig+wifi+bat; }
function tick(){ var t=$('#sb-time'); if(t) t.textContent=fmtTime(new Date()); }
function render(keep){ updateStatusBar(); var y=App.scrollTop; var html=''; if(state.tab==='vehicle') html=renderVehicle(); else if(state.tab==='energy') html=renderEnergy(); else if(state.tab==='profile') html=renderProfile(); else html=renderHome(); App.innerHTML=html; renderTabbar(); renderSheet(); if(keep) App.scrollTop=y; else if(!keep) App.scrollTop=0; tick(); }
function openSheet(name){ state.sheet=name; if(name==='notifications'||name==='open-notifications'){ state.unread=false; state.sheet='notifications'; save(); render(true); return; } if(name==='open-controls') state.sheet='controls'; else if(name==='open-settings') state.sheet='settings'; else if(name==='open-key') state.sheet='key'; else if(name==='open-charge') state.sheet='charge'; else if(name==='open-help') state.sheet='help'; else if(name==='open-about') state.sheet='about'; renderSheet(); }
function handleAction(el,act){ var v=state.v; var a=v.ac;
  if(act==='tab'){ clearFind(); v.finding=false; state.tab=el.getAttribute('data-tab')||'home'; state.sheet=null; save(); render(false); return; }
  if(act==='go-energy'){ clearFind(); state.tab='energy'; state.sheet=null; save(); render(false); return; }
  if(act==='vehicle-info'){ openSheet('car-info'); return; }
  if(act==='open-controls'||act==='open-settings'||act==='open-key'||act==='open-charge'||act==='open-help'||act==='open-about'||act==='notifications'||act==='open-notifications'){ openSheet(act); return; }
  if(act==='close-sheet'){ state.sheet=null; renderSheet(); return; }
  if(act==='quick-climate'){ openSheet('climate'); return; }
  if(act==='toggle-lock'){ v.locked=!v.locked; state.scene=null; save(); render(true); toast(v.locked?'车辆已闭锁 · 驻车守护中':'车辆已解锁 · 迎宾灯已亮'); return; }
  if(act==='toggle-trunk'){ v.trunk=!v.trunk; state.scene=null; save(); render(true); toast(v.trunk?'电动尾门正在开启':'电动尾门已关闭'); return; }
  if(act==='find-car'){ if(v.finding){ clearFind(); v.finding=false; save(); render(true); toast('已停止寻车'); } else { clearFind(); v.finding=true; state.scene=null; save(); render(true); toast('正在寻车：车辆闪灯并鸣笛'); findTimer=setTimeout(function(){ v.finding=false; save(); render(true); toast('寻车灯光已结束'); findTimer=null; },4500); } return; }
  if(act==='scene'){ setScene(el.getAttribute('data-scene')); return; }
  if(act==='charge-toggle'){ if(v.charging){ v.charging=false; save(); render(true); toast('已停止充电'); } else if(v.soc>=v.chargeLimit){ toast('当前电量已达充电上限，可在充电设置中调整','warn'); renderSheet(); } else { v.charging=true; save(); render(true); toast('已开始充电 · 将充至 '+v.chargeLimit+'%'); } return; }
  if(act==='cycle-windows'){ var any=v.windows.some(function(x){return x>0;}); var all=v.windows.every(function(x){return x>=100;}); if(!any){ v.windows=[25,25,25,25]; state.scene=null; toast('四门车窗已开启通风'); } else if(!all){ v.windows=[100,100,100,100]; state.scene=null; toast('四门车窗已全部开启'); } else { v.windows=[0,0,0,0]; state.scene=null; toast('四门车窗已全部关闭'); } save(); render(true); return; }
  if(act==='toggle-sunroof'){ v.sunroof=v.sunroof>0?0:30; state.scene=null; save(); render(true); toast(v.sunroof?'全景天窗已翘起通风':'全景天窗已关闭'); return; }
  if(act==='toggle-guard'){ state.settings.guard=!state.settings.guard; save(); render(true); toast(state.settings.guard?'哨兵模式已开启 · 驻车守护中':'哨兵模式已关闭'); return; }
  if(act==='ac-power'){ a.on=!a.on; if(!a.on) a.heated=false; state.scene=null; save(); renderSheet(); render(true); toast(a.on?'空调已开启 · '+num(a.temp)+'°C':'空调已关闭'); return; }
  if(act==='ac-mode'){ a.mode=el.getAttribute('data-val'); a.on=true; state.scene=null; save(); renderSheet(); render(true); toast('已切换为'+({auto:'自动',cool:'制冷',heat:'制热'}[a.mode])+'模式'); return; }
  if(act==='ac-fan'){ a.fan=a.fan>=5?1:a.fan+1; a.on=true; state.scene=null; save(); renderSheet(); render(true); toast('空调风量已调至 '+a.fan+' 档'); return; }
  if(act==='toggle-heated'){ a.heated=!a.heated; if(a.heated) a.mode='heat'; state.scene=null; save(); renderSheet(); render(true); toast(a.heated?'座椅与方向盘加热已开启':'座椅加热已关闭'); return; }
  if(act==='toggle-setting'){ var k=el.getAttribute('data-key'); if(k && Object.prototype.hasOwnProperty.call(state.settings,k)){ state.settings[k]=!state.settings[k]; save(); renderSheet(); render(true); toast(({haptics:'操作反馈',notify:'车辆通知',autoLock:'靠近自动解锁',guard:'哨兵模式'}[k]||'设置')+(state.settings[k]?'已开启':'已关闭')); } return; }
  if(act==='reset-state'){ clearFind(); state=defaults(); state.sheet=null; save(); render(false); toast('演示数据已重置'); return; }
}
document.addEventListener('click',function(e){ var el=e.target.closest?e.target.closest('[data-action]'):null; if(!el) return; e.preventDefault(); haptic(); handleAction(el,el.getAttribute('data-action')); });
document.addEventListener('input',function(e){ var t=e.target; if(!t||!t.id) return; if(t.id==='charge-limit'||t.id==='sheet-charge-limit'){ var val=clamp(parseInt(t.value,10),50,100); state.v.chargeLimit=val; t.style.setProperty('--p',((val-50)/50*100)+'%'); var out=document.getElementById(t.id==='charge-limit'?'charge-limit-out':'sheet-limit-out'); if(out) out.textContent=val+'%'; if(state.v.charging && val<=state.v.soc){ state.v.charging=false; } } if(t.id==='ac-temp'){ var temp=clamp(parseFloat(t.value),16,30); state.v.ac.temp=temp; state.v.ac.on=true; state.scene=null; t.style.setProperty('--p',((temp-16)/14*100)+'%'); var st=t.closest('.climate-stage'); if(st){ st.setAttribute('data-on','true'); var b=st.querySelector('.temp-big b'); if(b) b.textContent=num(temp); var p=st.querySelector('p'); if(p) p.textContent='空调已开启 · '+({auto:'自动',cool:'制冷',heat:'制热'}[state.v.ac.mode]||'自动')+'模式 · '+state.v.ac.fan+' 档风量'; } } });
document.addEventListener('change',function(e){ var t=e.target; if(!t||!t.id) return; if(t.id==='charge-limit'||t.id==='sheet-charge-limit'){ save(); render(true); renderSheet(); toast('充电上限已设为 '+state.v.chargeLimit+'%'); } if(t.id==='ac-temp'){ save(); render(true); renderSheet(); } });
document.addEventListener('keydown',function(e){ if(e.key==='Escape' && state.sheet){ state.sheet=null; renderSheet(); } });
var chargeTick=null;
function init(){
  App=document.getElementById('app'); Tabbar=document.getElementById('tabbar'); Toasts=document.getElementById('toasts'); SheetRoot=document.getElementById('sheet-root'); TS=document.getElementById('splash');
  updateStatusBar(); tick(); render(false);
  setInterval(tick,15000);
  chargeTick=setInterval(function(){ var v=state.v; if(!v.charging) return; if(v.soc>=v.chargeLimit){ v.charging=false; save(); render(true); toast('已充至设定上限 '+v.chargeLimit+'%，充电自动停止'); return; } v.soc=Math.min(v.chargeLimit,v.soc+1); v.range=Math.round(v.soc*6); if(v.soc>=v.chargeLimit){ v.charging=false; save(); render(true); toast('已充至设定上限 '+v.chargeLimit+'%，充电自动停止'); return; } save(); if(state.tab==='energy'||state.tab==='home') render(true); },3000);
  setTimeout(function(){ if(TS){ TS.classList.add('hide'); setTimeout(function(){ if(TS && TS.parentNode) TS.style.display='none'; },800); } },1500);
  window.addEventListener('load',function(){ if('serviceWorker' in navigator && location.protocol.indexOf('http')===0){ navigator.serviceWorker.register('sw.js').catch(function(){}); } });
}
init();
})();
