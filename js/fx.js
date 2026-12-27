/* Marcus Wedding Studio: Cuelume spatial UI sounds + skeleton loaders.
   - Sound engine: Cuelume v0.2.10 (https://github.com/danielwh2/cuelume), MIT License, Copyright (c) 2026 Daniel Belyi.
     Synthesised live in the browser via the Web Audio API — no audio files to download, zero external dependencies.
     Extended with subtle StereoPannerNode spatial panning (follows click X position, room reverb stays centered),
     gentle vertical pitch shift (Y position on taps), and iOS ambient audioSession hint.
   - SFX.play("tap" | "toggleOn" | "toggleOff" | "select" | "open" | "close" | "navigate" | "success" | "error" | "notify" | ...)
   - SFX.setTheme("default" | "press" | "mech" | "bubble") switches the material palette (default: "default").
   - SFX.setSpatial(true | false) toggles Left/Right spatial panning (default: true).
   - The Sounds button (saved as localStorage "sound") mutes everything immediately.
   - Skeletons: images, film thumbnails, the film player, tool pictures and the 3D hero
     show a soft shimmer until they are ready. The look lives in css/site.css (search "Skeleton loaders"). */
(()=>{
"use strict";

/* ================= Cuelume v0.2.10 (MIT) + Spatial Pan ================= */
"use strict";var CuelumeEngine=(()=>{var ae=Object.defineProperty;var wt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var qt=Object.prototype.hasOwnProperty;var Lt=(e,t)=>{for(var n in t)ae(e,n,{get:t[n],enumerable:!0})},Ft=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of At(t))!qt.call(e,a)&&a!==n&&ae(e,a,{get:()=>t[a],enumerable:!(r=wt(t,a))||r.enumerable});return e};var Rt=e=>Ft(ae({},"__esModule",{value:!0}),e);var Gn={};Lt(Gn,{play:()=>bt,press:()=>St,release:()=>vt,setEnabled:()=>ut,setTheme:()=>ft,setVolume:()=>pt,sounds:()=>qe,themes:()=>ze,unlock:()=>Tt});var l=(e,t,n,r={})=>({kind:"tone",waveform:"sine",frequency:e*1.6,glideTo:e,glideTime:.018,attack:.001,decay:t,peak:n,...r}),y=[[1,1],[2.76,.3],[5.4,.1]],E=[[1,1],[3.99,.2]],Ot=5e3,xt=.003,Pt=.028,Ct=.75;function u(e,t,n,r,{from:a}={}){return r.filter(([o])=>e*o<=Ot).map(([o,c],i)=>{let s=i===0?a:a??"normal";return{kind:"tone",waveform:"sine",frequency:e*o,attack:xt,decay:Math.max(Pt,t/o**Ct),peak:n*c,...s?{from:s}:{}}})}var V=-3,v=(e,t,n={})=>({kind:"noise",filterType:"lowpass",filterFrequency:e,filterQ:V,attack:.001,decay:.0035,peak:t,...n}),F=(e,t,n={})=>({kind:"noise",filterType:"bandpass",filterFrequency:e,filterQ:8,attack:.001,decay:.0055,peak:t,...n}),Mt=.675,N=(e,t,n={})=>[F(e,t,n),F(e*Mt,t*.5,{filterQ:2,...n})],j=(e,t,n,r,a={})=>({kind:"noise",filterType:"bandpass",filterFrequency:e,glideTo:t,glideTime:n,filterQ:1.5,attack:.008,decay:n,peak:r,...a}),R=(e,t,n,r={})=>({kind:"noise",filterType:"lowpass",filterFrequency:e,filterQ:.7,attack:.001,decay:t,peak:n,...r}),Qt=[[1,1,1],[2,.9,.5],[3,1,.04],[4,.73,.056]],Gt=1.09,_t=.015,Dt=.11;function m(e,t,n,{from:r}={}){let a=Math.min(Dt,t/2);return Qt.map(([o,c,i],s)=>{let d=s<2?r:r??"normal";return{note:!0,kind:"tone",waveform:"sine",frequency:e*o*Gt,glideTo:e*o,glideTime:_t,attack:a,decay:t*c,peak:n*i,...d?{from:d}:{}}})}var U={tap:{masterGain:.39,layers:[{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:4500,filterQ:1.2,attack:.001,decay:.00242,peak:.03},{kind:"tone",waveform:"sine",frequency:1174.66,attack:.001,decay:.18,peak:.0135},{kind:"tone",waveform:"sine",frequency:1180,attack:.001,decay:.164,peak:.008},{kind:"tone",waveform:"sine",frequency:3242,attack:.001,decay:.0827,peak:.0055},l(300,.0261,.02,{from:"normal"}),{from:"strong",kind:"tone",waveform:"sine",frequency:587.33,attack:.002,decay:.246,peak:.009},l(150,.0489,.014,{from:"strong"})],vary:{pitch:.012,level:.12}},type:{masterGain:.375,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:3900,filterQ:.8,attack:.001,decay:.00517,peak:.08},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1550,filterQ:3.5,attack:.001,decay:.0144,peak:.22},{kind:"noise",filterType:"bandpass",filterFrequency:310,filterQ:2.5,attack:.002,decay:.0254,peak:.35},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:140,filterQ:2,attack:.002,decay:.037,peak:.45}],vary:{pitch:.07,level:.2}},select:{masterGain:.306,layers:[{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2800,filterQ:2.2,attack:.001,decay:.00749,peak:.16},l(415,.0194,.03),l(208,.0313,.025,{from:"strong"})]},toggle:{masterGain:.24,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:1830,filterQ:1.6,attack:.001,decay:.0156,peak:.12},l(330,.0339,.045),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:3150,filterQ:1.6,attack:.001,decay:.0124,peak:.08},l(165,.0375,.025,{from:"strong"})]},open:{masterGain:.335,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:600,glideTo:1500,glideTime:.1,filterQ:1.4,attack:.05,decay:.0558,peak:.168},{kind:"tone",waveform:"sine",frequency:659.25,attack:.05,decay:.165,peak:.015},{from:"normal",kind:"tone",waveform:"sine",frequency:1318.51,attack:.05,decay:.0883,peak:.005},{from:"strong",kind:"noise",filterType:"lowpass",filterFrequency:250,filterQ:.7,attack:.04,decay:.0779,peak:.12}]},close:{masterGain:.258,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:1400,glideTo:540,glideTime:.07,filterQ:1.4,attack:.02,decay:.054,peak:.216},{kind:"tone",waveform:"sine",frequency:261.63,attack:.003,decay:.104,peak:.02},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:350,filterQ:2,attack:.001,decay:.0273,peak:.2},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:165,filterQ:2,attack:.001,decay:.0345,peak:.3}]},success:{masterGain:.566,layers:[v(1500,.04),...u(523.25,.333,.022,E),...u(783.99,.391,.02,E),...u(1318.51,.335,.014,E),...u(261.63,.469,.02,E,{from:"strong"})],room:2},error:{masterGain:.501,layers:[v(900,.05),...u(293.66,.138,.04,E),...u(698.46,.106,.018,E),{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:250,filterQ:1.5,attack:.001,decay:.0273,peak:.2}]},navigate:{masterGain:.322,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:400,glideTo:1100,glideTime:.21,filterQ:1.2,attack:.12,decay:.111,peak:.18},{from:"normal",kind:"noise",filterType:"lowpass",filterFrequency:540,filterQ:.7,attack:.09,decay:.109,peak:.045},{from:"strong",kind:"noise",filterType:"lowpass",filterFrequency:230,filterQ:.7,attack:.1,decay:.144,peak:.1}]},warning:{masterGain:.437,layers:[v(1200,.04),...u(440,.163,.038,E),...u(659.25,.145,.03,E),...u(220,.261,.02,E,{from:"strong"})]},loading:{masterGain:.106,layers:[{kind:"tone",waveform:"sine",frequency:196,attack:.35,decay:.969,peak:.03},{kind:"tone",waveform:"sine",frequency:392,attack:.35,decay:.9,peak:.01},{from:"normal",kind:"noise",filterType:"lowpass",filterFrequency:500,filterQ:.7,attack:.35,decay:.844,peak:.006},{from:"strong",kind:"tone",waveform:"sine",frequency:98,attack:.35,decay:1.04,peak:.02}]},ready:{masterGain:.467,layers:[v(1500,.02),...u(392,.497,.026,y),{kind:"tone",waveform:"sine",frequency:393.2,attack:.003,decay:.462,peak:.012},...u(196,.612,.016,y,{from:"strong"})],room:2},attention:{masterGain:.551,layers:[v(2500,.02),...u(880,.599,.018,y),{kind:"tone",waveform:"sine",frequency:882,attack:.003,decay:.57,peak:.01},...u(1318.51,.559,.014,y),...u(440,.649,.012,y,{from:"strong"})]},count:{masterGain:.336,layers:[{stretch:!0,kind:"noise",filterType:"bandpass",filterFrequency:700,glideTo:1400,glideTime:.6,filterQ:1.2,attack:.15,decay:.611,peak:.05},{stretch:!0,kind:"tone",waveform:"sine",frequency:1046.5,attack:.15,decay:.721,peak:.012},{stretch:!0,from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2e3,glideTo:3200,glideTime:.6,filterQ:2,attack:.15,decay:.652,peak:.02},{stretch:!0,from:"strong",kind:"tone",waveform:"sine",frequency:261.63,attack:.15,decay:.758,peak:.015}],vary:{pitch:.02,level:.12}}},qe=Object.keys(U),we={chime:"success",sparkle:"success",droplet:"close",bloom:"open",whisper:"select",tick:"select",press:"tap",release:"tap",page:"navigate",pulse:"tap",scan:"select",arrival:"navigate"},Ae=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Le(e){return typeof e!="string"?null:Ae(U,e)?e:Ae(we,e)?we[e]:null}var It={pitch:1,level:1,length:1,bright:1,tail:1,sweep:1,time:1},Bt=2500,xe={subtle:{level:.8,length:.85,bright:.75},normal:{},strong:{pitch:.98,level:1.08,length:1.2,bright:1.1}},Fe={subtle:0,normal:1,strong:2},Pe={printable:{},space:{pitch:.86,level:1.08,length:1.15},delete:{pitch:.92,level:.9,bright:.8},enter:{pitch:.8,level:1.12,length:1.25}},Ce={mouse:{},touch:{pitch:.97,level:.92,bright:.45},pen:{pitch:1.02,bright:1.3},keyboard:{pitch:.94,length:.85,bright:.7}},Kt=.05,Vt=70,Re=220,jt=new Set(["type","select","tap","toggle","navigate"]),Ut=800,Ht=300,Yt=2e3,Wt=new Set(["navigate","toggle","count"]);function Me(e,t){return e.filter(n=>Fe[t]>=Fe[n.from??"subtle"])}var H=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Qe(e){return typeof e=="string"&&H(xe,e)?e:"normal"}var Y=(e,t,n)=>Math.min(n,Math.max(t,e)),Oe={forward:1,back:-1};function oe(e){let t={};if(!e)return t;let{direction:n,key:r,input:a,duration:o}=e;return typeof n=="string"&&H(Oe,n)&&(t.direction=Oe[n]),typeof r=="string"&&H(Pe,r)&&(t.key=r),typeof a=="string"&&H(Ce,a)&&(t.input=a),typeof o=="number"&&Number.isFinite(o)&&(t.duration=Y(o,Ht,Yt)),t}function Zt(e){let t=Math.min(1,Math.max(0,(Re-e)/(Re-Vt)));return{level:1-.22*t,length:1-.25*t,bright:1-.2*t,tail:1-.8*t}}function Ge(e,t,n,r){let a=[xe[n]];jt.has(e)&&a.push(Zt(r)),e==="type"&&t.key&&a.push(Pe[t.key]),e==="tap"&&t.input&&a.push(Ce[t.input]),e==="select"&&t.direction&&a.push({pitch:1+Kt*t.direction}),e==="count"&&t.duration&&a.push({time:t.duration/Ut}),Wt.has(e)&&t.direction===-1&&a.push({sweep:-1});let o={...It};for(let c of a)for(let i of Object.keys(c))o[i]*=c[i];return o}function _e(e,t){let n=e.kind==="tone"?e.frequency:e.filterFrequency,r=t.level*(n>=Bt?t.bright:1)*((e.offset??0)>0?t.tail:1);return{pitch:Y(t.pitch,.75,1.25),gain:Y(r,0,1.5),length:Y(t.length,.6,1.6)}}var f=(e,t,n,r,a,o={})=>({kind:"tone",waveform:"sine",frequency:e,glideTo:t,glideTime:n,attack:.002,decay:r,peak:a,...o}),ie=(e,t,n,r={})=>f(e,e*1.5,.04,t,n,r),zt=(e,t,n,r={})=>f(e,e*1.5,.012,t,n,{attack:.001,...r});var q=(e,t,n={})=>({kind:"noise",filterType:"lowpass",filterFrequency:e,filterQ:.9,attack:.001,decay:.0032,peak:t,...n}),W={pitch:.06,level:.1},C={pitch:0,level:.08},De={tap:{masterGain:.411,layers:[l(300,.0216,.06),ie(600,.0489,.014,{attack:.012}),l(600,.0165,.015,{from:"normal"}),l(150,.0389,.05,{from:"strong"})],vary:{pitch:.08,level:.1}},type:{masterGain:.383,layers:[l(415,.0151,.06),q(2500,.03,{from:"normal"}),l(208,.0278,.05,{from:"strong"})],vary:{pitch:.1,level:.2}},select:{masterGain:.214,layers:[zt(700,.0278,.05),q(3e3,.075,{from:"normal"}),ie(350,.0606,.03,{from:"strong"})],vary:{pitch:.03,level:.1}},toggle:{masterGain:.175,layers:[{kind:"noise",filterType:"lowpass",filterFrequency:900,filterQ:.9,attack:.001,decay:.00779,peak:.12},f(330,660,.06,.0791,.045,{attack:.003}),f(990,1485,.02,.045,.01,{from:"normal",attack:.03}),f(165,330,.06,.0969,.03,{from:"strong"})],vary:{pitch:.04,level:.1}},open:{masterGain:.221,layers:[f(220,520,.14,.0692,.04,{attack:.1}),f(330,780,.14,.0866,.012,{from:"normal",attack:.1}),f(110,260,.14,.0969,.03,{from:"strong",attack:.1})],vary:W},close:{masterGain:.357,layers:[f(700,220,.07,.0905,.045,{attack:.004}),q(1200,.06,{from:"normal"}),f(350,110,.07,.121,.03,{from:"strong",attack:.004})],vary:W},success:{masterGain:.52,layers:[f(523.25,783.99,.08,.323,.04,{attack:.003}),f(1046.5,1567.98,.08,.12,.01,{from:"normal",attack:.003}),f(261.63,392,.08,.391,.02,{from:"strong",attack:.003})],room:2,vary:C},error:{masterGain:.387,layers:[f(349.23,261.63,.14,.226,.045,{attack:.004}),q(900,.12,{from:"normal"}),l(147,.0556,.05,{from:"strong"})],vary:C},navigate:{masterGain:.554,layers:[f(300,1500,.09,.0943,.035,{attack:.01}),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1500,glideTo:3e3,glideTime:.09,filterQ:1,attack:.02,decay:.0778,peak:.05},f(150,600,.1,.125,.025,{from:"strong",attack:.01})],vary:W},warning:{masterGain:.436,layers:[f(500,440,.05,.181,.045),q(1800,.09,{from:"normal"}),{from:"strong",kind:"tone",waveform:"sine",frequency:220,attack:.003,decay:.225,peak:.025}],vary:C},loading:{masterGain:.194,layers:[{kind:"noise",filterType:"lowpass",filterFrequency:900,filterQ:.7,attack:.35,decay:.727,peak:.03},f(400,600,.35,.953,.016,{attack:.35}),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1800,filterQ:1.5,attack:.35,decay:.749,peak:.004},{from:"strong",kind:"noise",filterType:"lowpass",filterFrequency:400,filterQ:.7,attack:.35,decay:.807,peak:.04}],vary:C},ready:{masterGain:.532,layers:[f(1400,700,.012,.0242,.03,{attack:.001}),f(392,587.33,.06,.288,.04,{attack:.012}),q(2e3,.03,{from:"normal"}),f(196,294,.08,.391,.02,{from:"strong",attack:.012})],room:2,vary:C},attention:{masterGain:.666,layers:[f(659.25,880,.14,.295,.035,{attack:.003}),q(2200,.12,{from:"normal"}),ie(329.63,.261,.02,{from:"strong"})],vary:C},count:{masterGain:.267,layers:[{stretch:!0,kind:"noise",filterType:"lowpass",filterFrequency:900,glideTo:1800,glideTime:.6,filterQ:.7,attack:.15,decay:.634,peak:.04},{...f(587.33,880,.6,.717,.02,{attack:.15}),stretch:!0},q(1600,.05,{from:"normal"}),{...f(293.66,440,.6,.717,.02,{attack:.15,from:"strong"}),stretch:!0}],vary:W}};var Ie={tap:{masterGain:.964,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:2650,filterQ:1.5,attack:.001,decay:.00413,peak:.08},l(455,.0156,.02),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:4600,filterQ:2,attack:.001,decay:.00222,peak:.05},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:215,filterQ:2,attack:.001,decay:.0216,peak:.3}],vary:{pitch:.02,level:.1}},type:{masterGain:.484,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:3e3,filterQ:1.2,attack:.001,decay:.003,peak:.1},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2150,filterQ:5,attack:.001,decay:.00737,peak:.18},{kind:"noise",filterType:"bandpass",filterFrequency:750,filterQ:3,attack:.001,decay:.00898,peak:.22},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:330,filterQ:2.5,attack:.001,decay:.0173,peak:.3}],vary:{pitch:.05,level:.15}},select:{masterGain:.295,layers:[{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:3650,filterQ:3,attack:.001,decay:.00273,peak:.2},{kind:"noise",filterType:"bandpass",filterFrequency:1500,filterQ:8,attack:.001,decay:.00762,peak:.35},{kind:"tone",waveform:"sine",frequency:1480,attack:.001,decay:.0433,peak:.012},l(250,.0188,.025,{from:"strong"})]},toggle:{masterGain:.293,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:1650,filterQ:2,attack:.001,decay:.00381,peak:.14},l(330,.0288,.04),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2650,filterQ:3,attack:.001,decay:.00553,peak:.18},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:250,filterQ:2,attack:.001,decay:.0259,peak:.3}]},open:{masterGain:.869,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:2150,filterQ:3,attack:.001,decay:.00375,peak:.16},{kind:"noise",filterType:"bandpass",filterFrequency:1160,glideTo:2150,glideTime:.05,filterQ:2,attack:.02,decay:.031,peak:.08},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1330,filterQ:5,attack:.001,decay:.00763,peak:.14},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:290,filterQ:2,attack:.001,decay:.0265,peak:.25}]},close:{masterGain:.96,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:2150,glideTo:1080,glideTime:.04,filterQ:2,attack:.015,decay:.0288,peak:.04},{kind:"noise",filterType:"bandpass",filterFrequency:1e3,filterQ:4,attack:.001,decay:.00898,peak:.22},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:3300,filterQ:2,attack:.001,decay:.003,peak:.1},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:180,filterQ:2,attack:.001,decay:.0302,peak:.3}]},success:{masterGain:.662,layers:[v(2200,.05),...u(698.46,.121,.03,y),...u(1046.5,.149,.026,y),...u(1760,.106,.018,y),{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:4150,filterQ:2,attack:.001,decay:.00324,peak:.06}]},error:{masterGain:.59,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:430,filterQ:4,attack:.001,decay:.0173,peak:.3},...u(293.66,.0678,.045,y),...u(698.46,.0522,.02,y),{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1830,filterQ:3,attack:.001,decay:.006,peak:.1},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:150,filterQ:2,attack:.001,decay:.0345,peak:.3}]},navigate:{masterGain:.804,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:750,glideTo:1400,glideTime:.13,filterQ:1.8,attack:.05,decay:.096,peak:.1},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2500,filterQ:4,attack:.001,decay:.003,peak:.1},{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:250,filterQ:1.5,attack:.04,decay:.109,peak:.12}]},warning:{masterGain:.484,layers:[v(2e3,.05),...u(587.33,.0922,.04,y),...u(880,.0969,.03,y),{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:300,filterQ:2,attack:.001,decay:.0265,peak:.25}]},loading:{masterGain:.223,layers:[{kind:"noise",filterType:"bandpass",filterFrequency:500,filterQ:1,attack:.35,decay:.848,peak:.03},{kind:"tone",waveform:"sine",frequency:233.08,attack:.35,decay:.965,peak:.015},{from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1e3,filterQ:2,attack:.35,decay:.883,peak:.005},{from:"strong",kind:"noise",filterType:"lowpass",filterFrequency:250,filterQ:.7,attack:.35,decay:.807,peak:.04}]},ready:{masterGain:.546,layers:[v(2e3,.05),...u(523.25,.178,.05,y),...u(261.63,.242,.03,y,{from:"strong"})]},attention:{masterGain:.481,layers:[v(2500,.04),...u(880,.231,.04,y),...u(1318.51,.242,.03,y),{from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:300,filterQ:2,attack:.001,decay:.0265,peak:.25}]},count:{masterGain:.654,layers:[{stretch:!0,kind:"noise",filterType:"bandpass",filterFrequency:500,glideTo:900,glideTime:.6,filterQ:2,attack:.1,decay:.648,peak:.06},{stretch:!0,from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:1900,glideTo:3300,glideTime:.6,filterQ:4,attack:.1,decay:.606,peak:.03},{stretch:!0,from:"strong",kind:"noise",filterType:"bandpass",filterFrequency:220,filterQ:2,attack:.1,decay:.5,peak:.1}],vary:{pitch:.03,level:.1}}};var Be=65.41,Jt=82.41,Ke=110,M=196,Ve=220,je=261.63,$t=329.63,Xt=392,Ue=440,en=523.25,He=659.25,tn=880,Ye=4e3,O=4800,We=[0,4,9],Q={pitch:0,level:.08},Ze={tap:{masterGain:.0431,layers:[...N(Ye,.53),...m(Be,1.36,.12),R(200,.0472,.15,{from:"strong"})],release:N(O,.28,{from:"normal"}),walk:We,vary:Q},type:{masterGain:.297,layers:[...N(4200,.25),l(305,.0288,.04),l(150,.0424,.03,{from:"strong"})],release:[F(4100,.08,{from:"normal"}),F(1e3,.06,{filterQ:2,from:"normal"}),l(414,.0216,.012,{from:"normal"})],vary:{pitch:.08,level:.15}},select:{masterGain:.442,layers:[...N(O,.12),l(700,.0196,.02),l(350,.0326,.02,{from:"strong"})],release:[F(O,.03,{from:"normal"})],vary:{pitch:.02,level:.1}},toggle:{masterGain:.0571,layers:[...N(Ye,.245),l(330,.0389,.05),...m(Jt,.324,.06),l(165,.05,.05,{from:"strong"})],release:N(O,.1,{from:"normal"}),vary:Q},open:{masterGain:.0857,layers:[...N(O,.15),l(440,.0363,.03),j(1600,3200,.035,.1),...m(Ke,.827,.08),R(260,.039,.12,{from:"strong"})],release:[F(O,.05,{from:"normal"})],walk:We,vary:Q},close:{masterGain:.099,layers:[...N(3200,.204),l(130.81,.0432,.06),j(1800,700,.04,.1,{from:"normal"}),...m(Be,.258,.08),R(180,.0364,.2,{from:"strong"})],vary:Q},success:{masterGain:.102,layers:[...m(je,1.47,.072),...m(Xt,1.51,.06),...m(He,1.36,.045),...m(je/2,1.64,.036,{from:"strong"})],room:2},error:{masterGain:.0708,layers:[...m(Ke,.487,.12),...m(en,.461,.04),R(200,.0545,.2,{attack:.01}),R(120,.0727,.2,{from:"strong"})]},navigate:{masterGain:.837,layers:[...N(O,.15),j(600,1400,.0877,.12,{filterQ:1}),l(587.33,.0207,.015,{from:"normal"}),R(300,.0487,.12,{from:"strong"})],vary:Q},warning:{masterGain:.0716,layers:[...m(Ve,.905,.096),...m($t,.84,.072),...m(Ve/2,1.01,.048,{from:"strong"})]},loading:{masterGain:.0661,layers:[{kind:"tone",waveform:"sine",frequency:M,attack:.35,decay:.889,peak:.05},{from:"normal",kind:"tone",waveform:"sine",frequency:M*2,attack:.35,decay:.9,peak:.01},{from:"strong",kind:"tone",waveform:"sine",frequency:M/2,attack:.35,decay:.969,peak:.03}]},ready:{masterGain:.0983,layers:[...m(M,1.78,.108),...m(M/2,1.98,.054,{from:"strong"})],room:2},attention:{masterGain:.125,layers:[...m(Ue,2.34,.067),...m(He,2.24,.048),...m(tn,1.89,.024),...m(Ue/2,2.61,.034,{from:"strong"})]},count:{masterGain:.362,layers:[{stretch:!0,kind:"noise",filterType:"bandpass",filterFrequency:900,glideTo:1800,glideTime:.6,filterQ:2,attack:.15,decay:.568,peak:.08},{stretch:!0,kind:"noise",filterType:"lowpass",filterFrequency:200,glideTo:500,glideTime:.6,filterQ:.7,attack:.15,decay:.594,peak:.06},{stretch:!0,from:"normal",kind:"noise",filterType:"bandpass",filterFrequency:2600,glideTo:3600,glideTime:.6,filterQ:4,attack:.15,decay:.587,peak:.02},{stretch:!0,from:"strong",kind:"noise",filterType:"lowpass",filterFrequency:150,glideTo:300,glideTime:.6,filterQ:.7,attack:.15,decay:.568,peak:.08}],vary:{pitch:.02,level:.1}}};var Z={default:U,mech:Ie,bubble:De,press:Ze},ze=Object.keys(Z);function se(e){return typeof e=="string"&&Object.prototype.hasOwnProperty.call(Z,e)}var nn=5.8,ce=.7,Je=1025,rn=40,fe=2,an=.015;function $e(e,t){let n=e.currentTime;for(let{gain:r}of t.live)r.cancelScheduledValues(n),r.setValueAtTime(r.value,n),r.linearRampToValueAtTime(0,n+an);t.live.clear()}var on=1;function Xe(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/2**32}}function sn(e){let t=Xe(on);for(let n=0;n<e.length;n++)e[n]=2*t()-1}function z(e,t){if(t.noise)return t.noise;let n=Math.max(1,Math.floor(fe*e.sampleRate));return t.noise=e.createBuffer(1,n,e.sampleRate),sn(t.noise.getChannelData(0)),t.noise}var ue=.25,cn=.008,ln=3500,et=.08,un=60,fn=[3110,5639],le=48e3;function pn(e,t,n){let r=Xe(n),a=un/20*Math.LN10,o=new Float32Array(Math.floor(ue*le)),c=0;for(let s=0;s<o.length;s++){let d=s/le;o[s]=d<cn?0:(2*r()-1)*Math.exp(-a*d/ue),c+=o[s]*o[s]}let i=1/Math.sqrt(c);for(let s=0;s<o.length;s++){let d=s/le*t,p=Math.floor(d),g=d-p;p<e.length&&(e[p]+=o[s]*i*(1-g)),p+1<e.length&&(e[p+1]+=o[s]*i*g)}}function dn(e,t){let n=e.sampleRate,r=Math.max(1,Math.floor(ue*n)),a=e.createBuffer(2,r,n);fn.forEach((i,s)=>pn(a.getChannelData(s),n,i));let o=e.createConvolver();o.normalize=!1,o.buffer=a;let c=e.createBiquadFilter();return c.type="lowpass",c.frequency.value=ln,c.Q.value=V,c.connect(o).connect(t),c}function mn(e){let t=Math.abs(e)-ce;if(t<=0)return e;let n=1-ce;return Math.sign(e)*(ce+t-t*t/(2*n))}function pe(e){let t=e.createGain();t.gain.value=nn;let n=e.createWaveShaper();n.curve=Float32Array.from({length:Je},(a,o)=>mn(2*o/(Je-1)-1));let r=e.createBiquadFilter();return r.type="highpass",r.frequency.value=rn,r.Q.value=V,t.connect(r).connect(n).connect(e.destination),{output:t,room:dn(e,t),noise:null,live:new Set}}var de=.05,yn=60,kn=e=>e/(yn/20*Math.LN10),tt=.01,gn=1;function nt(e,t,n,r){e.setValueAtTime(t,r),n.glideTo!==void 0&&e.exponentialRampToValueAtTime(n.glideTo,r+(n.glideTime??n.attack+n.decay))}function rt(e,t,n){e.setValueAtTime(0,n),e.linearRampToValueAtTime(t.peak,n+t.attack),e.setTargetAtTime(0,n+t.attack,kn(t.decay))}function hn(e,t,n,r){let a=e.createOscillator();a.type=n.waveform,nt(a.frequency,n.frequency,n,r),n.detune&&(a.detune.value=n.detune);let o=e.createGain();return rt(o.gain,n,r),a.connect(o).connect(t),a.start(r),a.stop(r+n.attack+n.decay+de),a}function Tn(e,t,n,r,a){let o=r.attack+r.decay+de,c=e.createBufferSource();c.buffer=z(e,t),c.loop=!0;let i=e.createBiquadFilter();i.type=r.filterType,nt(i.frequency,r.filterFrequency,r,a),r.filterQ!==void 0&&(i.Q.value=r.filterQ);let s=e.createGain();return rt(s.gain,r,a),c.connect(i).connect(s).connect(n),c.start(a,Math.random()*fe),c.stop(a+o),c}function bn(e){return Math.max(...e.map(t=>(t.offset??0)+t.attack+t.decay+de))}var J=e=>1+(Math.random()*2-1)*e,Sn={pitch:1,force:1},vn=.1,En=.005,Nn=.08,wn=.4,An=.09;function qn(e,t,n,r,a){let o=_e(e,t),c=e.kind==="tone"?r?J(En):1:n.force,i=o.pitch*n.pitch*c*(e.note?a:1),s=e.peak*o.gain*n.force,d=e.stretch?t.time:1,p=e.decay*o.length*d*(r?J(vn):1),g=e.kind==="tone"?e.frequency:e.filterFrequency,[b,L]=t.sweep<0&&e.glideTo!==void 0?[e.glideTo,g]:[g,e.glideTo],k=L===void 0?void 0:L*i,S={offset:(e.offset??0)*t.time,attack:e.attack*d,glideTime:e.glideTime===void 0?void 0:e.glideTime*d};return e.kind==="tone"?{...e,...S,frequency:b*i,glideTo:k,peak:s,decay:p}:{...e,...S,filterFrequency:b*i,glideTo:k,peak:s,decay:p}}function Ln({recipe:e,emphasis:t,shape:n,step:r},a){let o=[];a!=="release"&&o.push([e.layers,0]),a!=="press"&&e.release&&o.push([e.release,a==="both"?An:0]);let c=2**((e.walk?.[r]??0)/12),{vary:i}=e,s=i?{pitch:J(i.pitch),force:J(i.level)}:Sn;return o.flatMap(([d,p])=>Me(d,t).map(g=>{let b=qn(g,n,s,i,c);return{...b,offset:(b.offset??0)+p}}))}function at(e,t,n,r,a,o,c){let{recipe:i,volume:s}=a,d=Ln(a,o);if(d.length===0)return!1;let p=e.currentTime,g=t(),{output:b,room:L}=g,k=e.createGain();k.gain.value=i.masterGain*s;let S=null,B=typeof a.pan=="number"&&Number.isFinite(a.pan)?Math.max(-.65,Math.min(.65,a.pan)):0;B!==0&&typeof e.createStereoPanner=="function"?(S=e.createStereoPanner(),S.pan.value=B,k.connect(S).connect(b)):k.connect(b);let re=e.createGain();if(re.gain.value=et*(i.room??1),k.connect(re).connect(L),g.live.add(k),o!=="release"){let T=n.get(r);T&&(T.gain.gain.setValueAtTime(T.gain.gain.value,p),T.gain.gain.exponentialRampToValueAtTime(1e-4,p+T.fade));let K=i.layers.some(Nt=>Nt.note)?wn:Nn;n.set(r,{gain:k,fade:K})}let ve=d.map(T=>{let K=p+tt+(T.offset??0);return T.kind==="tone"?hn(e,k,T,K):Tn(e,g,k,T,K)}),Ee=!1,Ne=()=>{Ee||(Ee=!0,n.get(r)?.gain===k&&n.delete(r),g.live.delete(k),k.disconnect(),S&&S.disconnect(),re.disconnect(),c?.())},Et=ve.length;for(let T of ve)T.onended=()=>{--Et===0&&Ne()};return setTimeout(Ne,(tt+bn(d)+gn)*1e3),!0}var Fn=1e3,h=null,x=null,ke=new Map,w=null,te=!0,me=1,ct="default";function lt(e,t){return typeof e=="number"&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):t}function ut(e){typeof e=="boolean"&&(te=e,!e&&(ee(),G.clear(),ke.clear(),w=null,h&&x&&$e(h,x),h&&P===0&&gt(h)))}function ft(e){se(e)&&(ct=e)}function pt(e){me=lt(e,me)}function ge(){return typeof navigator<"u"&&navigator.userActivation?.hasBeenActive===!1}var dt=()=>typeof performance<"u"?performance.now():Date.now(),mt=["touchend","click","keydown","mousedown"],Rn=1e3,$=!1;function X(){if(!($||typeof window>"u")&&!(typeof window.addEventListener!="function"||typeof window.removeEventListener!="function")){$=!0;for(let e of mt)window.addEventListener(e,yt,{capture:!0,passive:!0})}}function ee(){if($){$=!1;for(let e of mt)window.removeEventListener(e,yt,!0)}}function yt(){if(!te||ge())return;let e=be();e?ne(e)?(ee(),kt(e)):Te(e):ee()}function kt(e){let t=w;w=null,t&&te&&e.state==="running"&&dt()-t.askedAt<=Rn&&t.render(t.part)}var On=1e3,P=0,I,_=!1;function he(e){clearTimeout(I),I=setTimeout(()=>gt(e),On)}function gt(e){if(clearTimeout(I),_||P>0||e.state!=="running"||typeof e.suspend!="function")return;_=!0,ye++;let t=()=>{e===h&&(_=!1)};try{e.suspend().then(t,t)}catch{t()}}var xn=750,Pn=.1,D,ye=0;function Cn(e){if(D!==void 0)return;let t=e.currentTime,n=ye;D=setTimeout(()=>{D=void 0,!(e!==h||n!==ye||!ne(e))&&e.currentTime-t<Pn&&ht(e)},xn)}function ht(e){if(e===h&&(h=null,x=null,ke.clear(),w=null,P=0,_=!1,clearTimeout(I),clearTimeout(D),D=void 0,!(e.state==="closed"||typeof e.close!="function")))try{e.close().catch(()=>{})}catch{}}function ot(e,t,n,r,a){let o=()=>{e===h&&--P===0&&he(e)};Cn(e),at(e,t,ke,n,r,a,o)&&(clearTimeout(I),P++)}var ne=e=>e.state==="running"&&!_;function Te(e){try{return e.resume().then(()=>e.state!=="running"?!1:(ee(),kt(e),P===0&&he(e),!0),()=>!1)}catch{return Promise.resolve(!1)}}function Tt(){if(ge())return X(),Promise.resolve(!1);let e=be();if(!e)return Promise.resolve(!1);try{z(e,x??(x=pe(e)))}catch{}return ne(e)?(P===0&&he(e),Promise.resolve(!0)):Te(e).then(t=>(t||X(),t))}function be(){if(h?.state==="closed"&&ht(h),h)return h;if(typeof window>"u")return null;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;try{let t=navigator.audioSession;t&&t.type!=="ambient"&&(t.type="ambient")}catch{}try{h=new e}catch{return null}return h}var it=new Map,st=new Map,G=new Map;function Mn(e){let t=performance.now(),n=t-(it.get(e)??-1/0);return it.set(e,t),n}function bt(e="tap",t){Se(e,t,oe(t))}function Qn(e,t,n){let r=t.walk?.length??0,a=r>0&&n<Fn?((st.get(e)??-1)+1)%r:0;return st.set(e,a),a}function St(e="tap",t){Se(e,t,oe(t),"press")}function vt(e="tap"){Se(e,void 0,{},"release")}function Se(e,t,n,r="both",a){let o=Le(e);if(!te||!o)return;if(ge()){X();return}let c=a?`${o}:${a}`:o,i;if(r==="release"){let p=G.get(c);if(!p)return;G.delete(c),i=p}else{G.delete(c);let p=me*lt(t?.volume,1);if(p===0)return;let g=t?.theme,b=Z[se(g)?g:ct][o],L=Qe(t?.emphasis),k=Mn(o),S=Ge(o,n,L,k);typeof t?.pitchShift=="number"&&Number.isFinite(t.pitchShift)&&(S.pitch*=Math.min(1.1,Math.max(.9,t.pitchShift)));let B=typeof t?.pan=="number"&&Number.isFinite(t.pan)?t.pan:void 0;i={recipe:b,volume:p,emphasis:L,shape:S,step:Qn(o,b,k),pan:B},r==="press"&&G.set(c,i)}let s=be();if(!s)return;let d=()=>x??(x=pe(s));ne(s)?ot(s,d,o,i,r):(r!=="release"||!w?w={played:i,part:r,askedAt:dt(),render:p=>ot(s,d,o,i,p)}:w.played===i&&w.part==="press"&&(w.part="both"),Te(s),X())}return Rt(Gn);})();

const C=CuelumeEngine;
const VALID_THEMES=C.themes||["default","press","mech","bubble"];
const MAP={
 tap:"tap",
 toggleOn:"toggle",
 toggleOff:"toggle",
 select:"select",
 open:"open",
 close:"close",
 navigate:"navigate",
 success:"success",
 error:"error",
 notify:"ready",
 warning:"warning",
 loading:"loading",
 ready:"ready",
 attention:"attention",
 type:"type",
 count:"count"
};

const enabled=()=>{try{return localStorage.getItem("sound")!=="off"}catch(e){return true}};
const readTheme=()=>{try{const t=localStorage.getItem("soundTheme");return VALID_THEMES.includes(t)?t:"default"}catch(e){return "default"}};
const readSpatial=()=>{try{return localStorage.getItem("soundSpatial")!=="off"}catch(e){return true}};

let activeTheme=readTheme();
let spatialOn=readSpatial();
C.setTheme(activeTheme);
C.setEnabled(enabled());

const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
let lastX=null,lastY=null,lastType="mouse",lastAt=0;

const panForXY=(x,y)=>{
 if(!spatialOn)return {};
 const w=Math.max(1,window.innerWidth||1),h=Math.max(1,window.innerHeight||1);
 const nx=clamp(x/w,0,1),ny=clamp(y/h,0,1);
 return {
  pan:clamp((nx*2-1)*.6,-.65,.65),
  pitchShift:clamp(1+(.5-ny)*.08,.94,1.06)
 };
};

const spatialFor=(el,ev)=>{
 if(!spatialOn)return {};
 if(ev&&typeof ev.clientX==="number"&&(ev.clientX!==0||ev.clientY!==0))return panForXY(ev.clientX,ev.clientY);
 if(lastX!==null&&performance.now()-lastAt<450)return panForXY(lastX,lastY);
 if(el&&el.getBoundingClientRect){
  const r=el.getBoundingClientRect();
  if(r.width||r.height)return panForXY(r.left+r.width/2,r.top+r.height/2);
 }
 return {};
};

const normalizeInput=t=>t==="touch"||t==="pen"||t==="mouse"||t==="keyboard"?t:"mouse";

const play=(name,arg)=>{try{
 const on=enabled();
 C.setEnabled(on);
 if(!on||document.hidden)return;
 const cue=MAP[name];
 if(!cue)return;
 const opts=(arg&&typeof arg==="object")?Object.assign({},arg):{};
 if(name==="tap"){
  const hi=typeof arg==="boolean"?arg:Boolean(opts.hi);
  if(!opts.emphasis)opts.emphasis=hi?"normal":"subtle";
  if(!opts.input)opts.input=normalizeInput(lastType);
  delete opts.hi;
 }else if(name==="toggleOn"){
  opts.direction="forward";
 }else if(name==="toggleOff"){
  opts.direction="back";
 }else if(name==="success"&&!opts.emphasis){
  opts.emphasis="strong";
 }
 if(!spatialOn){delete opts.pan;delete opts.pitchShift}
 else if(typeof opts.pan!=="number"){
  const sp=spatialFor(opts.el||null,opts.event||null);
  if(typeof sp.pan==="number")opts.pan=sp.pan;
  if(cue==="tap"&&typeof opts.pitchShift!=="number"&&typeof sp.pitchShift==="number")opts.pitchShift=sp.pitchShift;
 }
 delete opts.el;delete opts.event;
 C.play(cue,opts);
}catch(e){}};

const setTheme=t=>{
 if(!VALID_THEMES.includes(t))return activeTheme;
 activeTheme=t;C.setTheme(t);
 try{localStorage.setItem("soundTheme",t)}catch(e){}
 return activeTheme;
};

const setSpatial=v=>{
 spatialOn=Boolean(v);
 try{localStorage.setItem("soundSpatial",spatialOn?"on":"off")}catch(e){}
 return spatialOn;
};

window.SFX={
 play,
 enabled,
 setTheme,
 getTheme:()=>activeTheme,
 setSpatial,
 isSpatial:()=>spatialOn,
 themes:VALID_THEMES.slice(),
 unlock:()=>C.unlock()
};

/* Keep mute state in sync across tabs and when the header/sidebar Sounds button flips */
addEventListener("storage",e=>{
 if(e.key==="sound")C.setEnabled(enabled());
 else if(e.key==="soundTheme"){activeTheme=readTheme();C.setTheme(activeTheme)}
 else if(e.key==="soundSpatial")spatialOn=readSpatial();
});
const watchMute=()=>{
 const b=document.getElementById("snd");
 if(!b)return;
 new MutationObserver(()=>C.setEnabled(enabled())).observe(b,{attributes:true,attributeFilter:["aria-pressed"]});
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",watchMute);else watchMute();

/* Remember the latest pointer position & input type (mouse vs touch vs pen vs keyboard) */
addEventListener("pointerdown",e=>{
 lastX=e.clientX;lastY=e.clientY;lastType=normalizeInput(e.pointerType);lastAt=performance.now();
 if(enabled())C.unlock();
},{capture:true,passive:true});
addEventListener("keydown",e=>{
 if(e.key==="Enter"||e.key===" "){lastType="keyboard";lastAt=performance.now();if(enabled())C.unlock()}
},{capture:true,passive:true});

/* Taps: spatial Left/Right + gentle Up/Down pitch shift + touch softening.
   Skip controls that already play their own dedicated cue (Sounds toggle, checkboxes/radios, dialog openers). */
const isTick=t=>{if(t.closest("input[type=checkbox],input[type=radio]"))return true;
 const l=t.closest("label");return !!(l&&l.querySelector("input[type=checkbox],input[type=radio]"))};
document.addEventListener("click",e=>{
 const t=e.target;if(!t||!t.closest)return;
 if(t.closest("#snd,#sndrow,.sb-snd,.ai-fab,.ai-x,#sbOpen,summary")||isTick(t))return;
 const hi=!!t.closest("a,button,select,label,input,[role=button]");
 const sp=spatialFor(t,e);
 const input=(e.detail===0)?"keyboard":lastType;
 play("tap",{hi,input,pan:sp.pan,pitchShift:sp.pitchShift});
},{passive:true});

/* Checkboxes, radios & native selects: spatial toggle/select cues */
document.addEventListener("change",e=>{
 const t=e.target;if(!t||!t.matches)return;
 const sp=spatialFor(t,null);
 if(t.matches("input[type=checkbox]"))play(t.checked?"toggleOn":"toggleOff",{pan:sp.pan});
 else if(t.matches("input[type=radio]"))play("toggleOn",{pan:sp.pan});
 else if(t.matches("select"))play("select",{pan:sp.pan});
},true);

/* Accordions (<details>): quiet spatial open/close cue */
document.addEventListener("toggle",e=>{
 const t=e.target;if(!t||t.tagName!=="DETAILS")return;
 const sp=spatialFor(t.querySelector("summary")||t,null);
 play(t.open?"open":"close",{emphasis:"subtle",pan:sp.pan});
},true);

/* AI chat panel & site search dialog: gentle open/close air cues without touching chat.js or sidebar.js */
const watchOverlay=(el,attrs,isOpen,panEl)=>{
 if(!el||el.__sfxObs)return;el.__sfxObs=1;
 let was=isOpen(el);
 new MutationObserver(()=>{
  const now=isOpen(el);
  if(now===was)return;was=now;
  const sp=spatialFor(panEl()||el,null);
  play(now?"open":"close",{emphasis:"subtle",pan:sp.pan});
 }).observe(el,{attributes:true,attributeFilter:attrs});
};
const bindOverlays=()=>{
 watchOverlay(document.querySelector(".ai-panel"),["hidden","class"],el=>!el.hidden&&!el.classList.contains("ai-out"),()=>document.querySelector(".ai-fab"));
 watchOverlay(document.querySelector("dialog.sb-sr"),["open"],el=>el.open,()=>document.getElementById("sbOpen"));
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindOverlays);else bindOverlays();
new MutationObserver(ms=>{
 for(const m of ms)for(const n of m.addedNodes){
  if(n.nodeType!==1)continue;
  if(n.matches&&n.matches(".ai-panel"))watchOverlay(n,["hidden","class"],el=>!el.hidden&&!el.classList.contains("ai-out"),()=>document.querySelector(".ai-fab"));
  else if(n.matches&&n.matches("dialog.sb-sr"))watchOverlay(n,["open"],el=>el.open,()=>document.getElementById("sbOpen"));
 }
}).observe(document.documentElement,{childList:true,subtree:true});

/* ================= Skeleton loaders ================= */
/* Any image that is still loading shows a shimmer. Film thumbnails put it on their card. */
const watchImg=img=>{
 if(img.__sk||(img.complete&&img.naturalWidth)||img.closest("[data-nosk]"))return;
 img.__sk=1;
 const film=img.closest(".film"),mark=film||img,cls=film?"sk-wait":"sk-img";
 mark.classList.add(cls);
 const done=()=>{
  if(!img.complete)return;                          /* a fallback picture is still on its way */
  img.removeEventListener("load",done);img.removeEventListener("error",done);
  mark.classList.remove(cls);
  if(img.naturalWidth)img.classList.add("sk-in")};
 img.addEventListener("load",done);img.addEventListener("error",done)};
const scan=n=>{if(n.nodeType!==1)return;if(n.tagName==="IMG")watchImg(n);if(n.querySelectorAll)n.querySelectorAll("img").forEach(watchImg)};
scan(document.documentElement);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scan))).observe(document.documentElement,{childList:true,subtree:true});

/* Pictures that are set in CSS or as masks have no load event, so they are loaded here first */
const gate=(host,url,after)=>{if(!url)return;host.classList.add("sk-wait");
 const im=new Image(),done=()=>{host.classList.remove("sk-wait");if(after)after()};
 im.onload=im.onerror=done;im.src=url};
document.querySelectorAll(".cb-logo").forEach(el=>{
 const m=/url\(["']?([^"')]+)/.exec(el.getAttribute("style")||"");
 if(m)gate(el.closest(".cb-tile")||el,new URL(m[1],location.href).href,()=>el.classList.add("sk-in"))});
document.querySelectorAll(".ts-pic").forEach(el=>{
 const m=/url\(["']?([^"')]+)/.exec(getComputedStyle(el).getPropertyValue("--img")||"");
 if(!m)return;
 const sheet=document.querySelector('link[href*="toolslider.css"]');
 gate(el,new URL(m[1],sheet?sheet.href:location.href).href)});

/* The film player: shimmer until YouTube has loaded in the frame */
const yt=document.getElementById("yt");
if(yt){
 const arm=()=>{const s=yt.getAttribute("src");yt.classList.toggle("sk-img",!!(s&&/youtube/.test(s)))};
 yt.addEventListener("load",()=>yt.classList.remove("sk-img"));
 new MutationObserver(arm).observe(yt,{attributes:true,attributeFilter:["src"]})}

/* The 3D hero: two faint rings breathe where the real rings will appear */
const hero=document.getElementById("hero"),root=document.documentElement;
if(hero&&document.getElementById("gl")){
 const ready=()=>hero.classList.contains("gl-on")||root.classList.contains("no-gl");
 if(!ready()){
  const sk=document.createElement("div");sk.className="sk-hero";sk.setAttribute("aria-hidden","true");sk.innerHTML="<i></i><i></i>";
  hero.insertBefore(sk,hero.firstChild);
  const mo=new MutationObserver(()=>{if(ready())out()});
  const out=()=>{mo.disconnect();clearTimeout(cap);sk.classList.add("out");setTimeout(()=>sk.remove(),800)};
  const cap=setTimeout(out,7000);
  mo.observe(hero,{attributes:true,attributeFilter:["class"]});mo.observe(root,{attributes:true,attributeFilter:["class"]})}}
})();
