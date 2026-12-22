(() => {
  const box = document.querySelector('.signal');
  const canvas = box.querySelector('canvas'), ctx=canvas.getContext('2d');
  const button = box.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches, visible=true, raf=0, time=0, last=0, cursor=.5, target=.5;
  const pi=Math.PI;
  function draw(t){
    const dark=document.documentElement.dataset.scheme==='dark';
    const ink=dark?'224,230,235':'24,31,41';
    const color=dark?'255,100,60':'255,76,28';
    ctx.clearRect(0,0,640,380);
    ctx.fillStyle='rgba('+ink+',0.18)';
    for(let x=20;x<=620;x+=20) for(let y=30;y<=350;y+=20){
      ctx.beginPath();ctx.arc(x,y,.62,0,pi*2);ctx.fill();
    }
    ctx.fillStyle='rgba('+ink+',0.48)';
    for (const x of [20,620]) for (const y of [30,350]){
      ctx.fillRect(x-4,y-.55,8,1.1);ctx.fillRect(x-.55,y-4,1.1,8);
    }
    ctx.fillStyle='rgba('+ink+',0.32)';
    for(let x=0;x<=640;x+=5)ctx.fillRect(x,189,.9,2);
    const offset=(cursor-.5)*.65, phase=t*.53+offset;
    // Curves are successive slices of two modulated signals.
    for(let layer=0;layer<2;layer++){
      const orange=layer===1, count=orange?82:72;
      const gradient = ctx.createLinearGradient(0,0,640,0);
      const rgb=orange?color:ink;
      for (const [position,alpha] of [[0,0],[.14,.54],[.4,.85],[.66,.96],[.87,.59],[1,0]])
        gradient.addColorStop(position,'rgba('+rgb+','+alpha*(orange?.84:.71)+')');
      ctx.strokeStyle=gradient;
      ctx.lineWidth=orange?.94:.84;
      for(let i=0;i<count;i++){
        const a=i/(count-1), d=a-.5;
        ctx.beginPath();
        for(let j=0;j<=240;j++){
          const u=j/240, x=u*640;
          const p=u+.075*d+.013*Math.sin(phase+3*d);
          const e=Math.sin(pi*u)**2;
          const env=orange ? 137*Math.exp(-((p-.47)**2)/.044)+50*Math.exp(-((p-.72)**2)/.017)
                    : 119*Math.exp(-((p-.665)**2)/.028)+60*Math.exp(-((p-.32)**2)/.019);
          const angle=(orange?4.88:5.7)*pi*p + (orange?-3.35:.09) + (orange?2.5:-3.4)*d
                    + (.36*Math.sin(phase+u*6+(orange?0:1.6))) + .27*Math.sin(6*d+4*p+phase);
          const y=190 + (env+12*e)*Math.sin(angle) * (.92+.07*Math.cos(phase+4*a)) * Math.min(1,5*e)
                     + d*e*(orange?83:88)*Math.cos(3*pi*p+phase*.7) + d*10*Math.sin(pi*u);
          if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
    }
  }
  function resize(){
    const ratio=Math.min(devicePixelRatio||1,2.5);
    canvas.width=Math.round(box.clientWidth*ratio);canvas.height=Math.round(box.clientHeight*ratio);
    ctx.setTransform(canvas.width/640,0,0,canvas.height/380,0,0);draw(time);
  }
  function step(now){
    if(now-last >= 42){
      time+=Math.min(80,now-last)/1000; last=now;cursor+=(target-cursor)*.09;draw(time);
    }
    raf=requestAnimationFrame(step);
  }
  function run(){
    cancelAnimationFrame(raf);
    button.setAttribute('aria-label',paused?'播放声波':'暂停声波');
    button.classList.toggle('paused',paused);
    if(!paused && visible && !document.hidden){last=performance.now();raf=requestAnimationFrame(step);}
  }
  button.onclick=()=>{paused=!paused;run()};
  motion.addEventListener('change',()=>{paused=motion.matches;run()});
  box.addEventListener('pointermove',e=>target=Math.min(1,Math.max(0,(e.clientX-box.getBoundingClientRect().left)/box.clientWidth)));
  box.addEventListener('pointerleave',()=>target=.5);
  new ResizeObserver(resize).observe(box);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;run()}).observe(box);
  document.addEventListener('visibilitychange',run);
  window.addEventListener('scheme',()=>draw(time));
  resize();run();
})();
