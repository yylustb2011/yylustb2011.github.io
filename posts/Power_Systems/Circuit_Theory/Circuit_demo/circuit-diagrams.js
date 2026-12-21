// All dimensions below are SVG viewBox coordinates. Quantities use SI units.
const Circuit = (() => {
  const num = (x, places=2) => String(Number(x.toFixed(places))).replace('-', '−');
  const ohms = x => x===Infinity ? '∞ Ω' : num(x,3)+' Ω';
  const sub = (letter, index) => letter+'<tspan dy="5" font-size="0.72em">'+index+'</tspan><tspan dy="-5">&#8203;</tspan>';
  const text = (x,y,str,cls='ink',anchor='middle') =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${str}</text>`;
  const wire = d => `<path class="wire" d="${d}"/>`;
  const resistor = (x,y,angle=0) => `<path class="ohm" transform="translate(${x} ${y}) rotate(${angle})" d="M-42 0h6l6-12 12 24 12-24 12 24 12-24 12 24 6-12h6"/>`;
  const source = (x,y,ac) => `<g transform="translate(${x} ${y})"><circle r="26" fill="white" stroke="#22518c" stroke-width="3"/>${wire(ac?'M-17 0Q-8 -24 0 0T17 0':'M-7 -10H7M0 -17V-3M-7 11H7')}</g>`;
  const arrow = (x,y,angle=0) => `<path fill="#00766c" transform="translate(${x} ${y}) rotate(${angle})" d="M0 0l-17-8v16Z"/>`;
  const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="5" fill="#163853"/>`;
  function show(h,html) {
    document.getElementById('diagram').innerHTML=`<svg viewBox="0 0 650 ${h}" role="img" class="schematic" aria-label="实时电路和各元件参数">${html}</svg>`;
  }
  function dc(u,curve){
    const i=220-u, watts=w=>w.toLocaleString('en-US')+' W';
    const load=curve
      ? '<rect x="476" y="130" width="48" height="80" fill="#fff3e5" stroke="#b94d16" stroke-width="3"/>'+text(500,177,'负载','hot')
      : i===0 ? wire('M500 128v22M500 192v20M500 150l-32 31')+dot(500,150)+dot(500,192)
      : u===0 ? wire('M500 128v84') : resistor(500,170,90);
    show(333,wire('M130 144V84H273M357 84H500V128M500 212V255H130V196')+
      source(130,170,false)+resistor(315,84)+load+arrow(223,84)+arrow(500,119,90)+
      text(160,28,'线路电流','caption')+text(160,55,sub('I','ℓ')+' = '+i+' A','green')+
      text(315,28,'线路电阻','caption')+text(315,55,sub('R','ℓ')+' = 1 Ω')+
      text(490,28,'负载电流','caption')+text(490,55,sub('I','L')+' = '+i+' A','green')+
      text(60,154,'电源电压','caption')+text(60,184,sub('U','s')+' = 220 V','blue')+
      text(315,129,'线路压降','caption')+text(315,157,sub('U','ℓ')+' = '+i+' V')+
      text(315,196,'线路损耗','caption')+text(315,224,sub('P','loss')+' = '+watts(i*i),'hot')+
      text(580,144,curve?'工作点比值':'负载电阻','caption')+
      text(583,173,sub('R',curve?'eq':'L')+' = '+ohms(i?u/i:Infinity),'hot compact')+
      text(580,208,sub('U','L')+' = '+u+' V','blue')+
      text(130,291,'电源送出','caption')+text(130,319,sub('P','s')+' = '+watts(220*i),'blue')+
      text(500,291,'负载吸收','caption')+text(500,319,sub('P','L')+' = '+watts(u*i),'green'));
  }
  // For a positive reactance draw an inductor, for a negative one a capacitor.
  function reactive(x,y,X){
    const shape=X>0?'M-40 0a10 13 0 0 1 20 0 10 13 0 0 1 20 0 10 13 0 0 1 20 0 10 13 0 0 1 20 0':
      'M-40 0H-6M-6 -20V20M6 -20V20M6 0H40';
    return `<path transform="translate(${x} ${y}) rotate(90)" class="react" d="${shape}"/>`;
  }
  function device(X){
    if(X>0)return 'L = '+num(X*1000/(100*Math.PI))+' mH';
    const c=-1e6/(100*Math.PI*X);
    return 'C = '+(c>=10000?num(c/1000)+' mF':num(c))+' μF';
  }
  function series(phi){
    const r=8*Math.cos(phi), x=8*Math.sin(phi);
    show(248,wire('M92 124V80H253M337 80H487V110M487 190V218H92V176')+
      source(92,150,true)+arrow(178,80)+(r<1e-10?wire('M253 80H337'):resistor(295,80))+
      (x===0?wire('M487 110V190'):reactive(487,150,x))+
      text(145,49,sub('I','L')+' = 25 A','green')+
      text(295,49,sub('R','L')+' = '+ohms(r),'hot')+
      text(495,49,sub('X','L')+' = '+ohms(x),'green')+
      text(215,145,sub('U','L')+' = 200 V','blue')+text(215,176,'f = 50 Hz','caption')+
      text(381,145,'相位差 φ','caption')+text(381,176,num(phi*180/Math.PI)+'°')+
      text(570,137,x===0?'导线':x>0?'串联电感':'串联电容','caption')+
      text(570,169,x===0?'无电抗':device(x),'green compact'));
  }
  function parallel(q){
    const i=Math.hypot(20,q/200), x=q===0?0:40000/q;
    show(350,wire('M95 151V91H188M272 91H381V135M381 219V264H95V203')+
      source(95,177,true)+resistor(230,91)+resistor(381,177,90)+arrow(332,91)+
      (q===0?'':wire('M381 91H548V137M548 217V264H381')+dot(381,91)+dot(381,264)+reactive(548,177,x))+
      text(120,30,'线路电流 = 负载电流','caption')+
      text(120,58,sub('I','ℓ')+' = '+sub('I','L')+' = '+num(i)+' A','green')+
      text(230,130,sub('R','ℓ')+' = 1 Ω')+
      text(403,58,sub('R','L')+' = 10 Ω','hot')+
      text(556,30,q===0?'无并联支路':q>0?'并联电感':'并联电容','caption')+
      text(556,58,q===0?'支路断开':device(x),'green')+
      text(230,176,'线路损耗','caption')+text(230,207,sub('P','loss')+' = '+num(i*i)+' W','hot')+
      text(462,161,'负载端电压','caption')+text(462,191,sub('U','L')+' = 200 V','blue')+
      text(108,299,sub('U','s')+' = '+num(Math.hypot(220,q/200))+' V','blue')+
      text(108,330,sub('P','s')+' = '+num(4000+i*i)+' W','blue')+
      text(383,301,sub('P','L')+' = 4 kW','hot')+
      text(544,301,sub('Q','L')+' = '+num(q/1000)+' kvar','green')+
      text(463,330,'φ = '+num(Math.atan2(q,4000)*180/Math.PI)+'°'));
  }
  return {dc,series,parallel,sub};
})();
