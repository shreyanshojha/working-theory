// Working Theory — shared site JS
(function(){
  var root=document.documentElement;
  var saved=null; try{saved=window.__theme;}catch(e){}
  var tb=document.getElementById('theme');
  if(tb){tb.addEventListener('click',function(){
    var l=root.getAttribute('data-theme')==='light';
    root.setAttribute('data-theme',l?'dark':'light');
    tb.textContent=l?'☀':'☾';
  });}

  var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0.08});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3*0.05)+'s';io.observe(el);});

  // card tilt
  if(!RM){document.querySelectorAll('.tilt').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-0.5,y=(e.clientY-r.top)/r.height-0.5;c.style.transform='perspective(700px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg) translateY(-4px)';});
    c.addEventListener('mouseleave',function(){c.style.transform='';});
  });}

  // reading progress
  var pb=document.getElementById('progress');
  if(pb){window.addEventListener('scroll',function(){var h=document.documentElement.scrollHeight-window.innerHeight;var p=h>0?(window.scrollY/h)*100:0;pb.style.width=p+'%';});}

  // ember canvas
  var cv=document.getElementById('ember');
  if(cv&&!RM){var ctx=cv.getContext('2d');var W,H,ps=[],m={x:-999,y:-999};
    function rz(){var r=cv.getBoundingClientRect();W=cv.width=r.width;H=cv.height=r.height;}
    function bd(){ps=[];for(var i=0;i<44;i++){ps.push({x:Math.random()*1200,y:Math.random()*560,r:.6+Math.random()*1.7,sp:.15+Math.random()*.5,ph:Math.random()*6.28,tw:.4+Math.random()*.9});}}
    var t=0;function fr(){t+=.006;ctx.clearRect(0,0,W,H);for(var i=0;i<ps.length;i++){var p=ps[i];p.y-=p.sp;var x=p.x+Math.sin(t*p.tw+p.ph)*16;if(p.y<-10)p.y=H+10;var dx=x-m.x,dy=p.y-m.y,d2=dx*dx+dy*dy;if(d2<9000){var f=(9000-d2)/9000;x+=dx/Math.sqrt(d2+1)*f*14;}var fl=.45+.55*Math.abs(Math.sin(t*3*p.tw+p.ph));ctx.beginPath();ctx.arc(x%(W+20),p.y,p.r,0,6.2832);ctx.fillStyle='rgba(242,184,92,'+(.5*fl).toFixed(3)+')';ctx.shadowColor='rgba(232,163,61,0.9)';ctx.shadowBlur=8;ctx.fill();}requestAnimationFrame(fr);}
    window.addEventListener('resize',function(){rz();bd();});window.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;});rz();bd();fr();}

  // constellation
  var gc=document.getElementById('graph');
  if(gc){var ctx2=gc.getContext('2d');var W2,H2,dpr=Math.min(window.devicePixelRatio||1,2);
    var pillars=[
      {name:'Building (0→1)',nx:.15,ny:.34,subs:5},
      {name:'Psychology',nx:.40,ny:.70,subs:6},
      {name:'Growth',nx:.62,ny:.30,subs:4},
      {name:'Tech',nx:.83,ny:.64,subs:4},
      {name:'Worth Noticing',nx:.55,ny:.16,subs:3}
    ];
    var nodes=[],mouse={x:-999,y:-999},hover=-1;
    function css(v){return getComputedStyle(document.body).getPropertyValue(v).trim();}
    function rz2(){var r=gc.getBoundingClientRect();W2=r.width;H2=r.height;gc.width=W2*dpr;gc.height=H2*dpr;ctx2.setTransform(dpr,0,0,dpr,0,0);build();}
    function build(){nodes=[];pillars.forEach(function(p,i){var px=p.nx*W2,py=p.ny*H2;p._x=px;p._y=py;for(var s=0;s<p.subs;s++){var a=Math.random()*6.28,d=34+Math.random()*46;nodes.push({p:i,bx:px+Math.cos(a)*d,by:py+Math.sin(a)*d,r:1.3+Math.random()*1.6,ph:Math.random()*6.28,amp:3+Math.random()*5});}});}
    var t2=0;
    function draw(){t2+=RM?0:.01;var accent=css('--accent'),hair=css('--hairline'),muted=css('--muted'),faint=css('--faint'),textc=css('--text');
      ctx2.clearRect(0,0,W2,H2);var par={x:(mouse.x-W2/2)*.02,y:(mouse.y-H2/2)*.02};
      hover=-1;var best=1e9;pillars.forEach(function(p,i){var dx=mouse.x-(p._x+par.x),dy=mouse.y-(p._y+par.y),d=dx*dx+dy*dy;if(d<3600&&d<best){best=d;hover=i;}});
      ctx2.strokeStyle=hair;ctx2.lineWidth=1;
      for(var i=0;i<pillars.length;i++)for(var j=i+1;j<pillars.length;j++){var a=pillars[i],b=pillars[j];if(Math.hypot(a._x-b._x,a._y-b._y)<W2*.42){ctx2.globalAlpha=.5;ctx2.beginPath();ctx2.moveTo(a._x+par.x,a._y+par.y);ctx2.lineTo(b._x+par.x,b._y+par.y);ctx2.stroke();}}
      ctx2.globalAlpha=1;
      nodes.forEach(function(n){var p=pillars[n.p];var on=hover===n.p;var fx=n.bx+Math.sin(t2+n.ph)*n.amp+par.x,fy=n.by+Math.cos(t2+n.ph)*n.amp+par.y;
        ctx2.strokeStyle=on?accent:hair;ctx2.globalAlpha=on?.6:.35;ctx2.beginPath();ctx2.moveTo(p._x+par.x,p._y+par.y);ctx2.lineTo(fx,fy);ctx2.stroke();
        ctx2.globalAlpha=on?1:.7;ctx2.fillStyle=on?accent:muted;ctx2.beginPath();ctx2.arc(fx,fy,n.r,0,6.2832);ctx2.fill();});
      ctx2.globalAlpha=1;
      pillars.forEach(function(p,i){var on=hover===i;var x=p._x+par.x,y=p._y+par.y;
        if(on){ctx2.beginPath();ctx2.arc(x,y,16,0,6.2832);ctx2.fillStyle='rgba(232,163,61,0.14)';ctx2.fill();}
        ctx2.beginPath();ctx2.arc(x,y,on?6:5,0,6.2832);ctx2.fillStyle=accent;ctx2.shadowColor=accent;ctx2.shadowBlur=on?16:8;ctx2.fill();ctx2.shadowBlur=0;
        ctx2.font='500 12.5px JetBrains Mono, monospace';ctx2.fillStyle=on?textc:muted;ctx2.textAlign='center';ctx2.fillText(p.name,x,y-16);
        if(on){ctx2.font='400 10.5px JetBrains Mono, monospace';ctx2.fillStyle=faint;ctx2.fillText(p.subs+' threads',x,y+24);}});
      requestAnimationFrame(draw);
    }
    gc.addEventListener('mousemove',function(e){var r=gc.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;gc.style.cursor=hover>=0?'pointer':'default';});
    gc.addEventListener('mouseleave',function(){mouse.x=-999;mouse.y=-999;});
    window.addEventListener('resize',rz2);rz2();draw();
  }

  // ---- Supabase: wire contact + newsletter forms (direct REST, no dependency) ----
  var SB_URL='https://qnvbeqmqewobxpooqosh.supabase.co';
  var SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFudmJlcW1xZXdvYnhwb29xb3NoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MzU2ODgsImV4cCI6MjA3MDAxMTY4OH0.eb53vHPcpeAlfHP6jInu96nRFFdiA63822IkSHEf7yo';
  function sendRow(payload){
    return fetch(SB_URL+'/rest/v1/'+encodeURIComponent('Contact Form'),{
      method:'POST',
      headers:{'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify(payload)
    });
  }
  function fmsg(f,text,ok){var el=f.querySelector('.form-msg');if(!el){el=document.createElement('div');el.className='form-msg';f.appendChild(el);}el.style.color=ok?'var(--accent)':'#f0776b';el.textContent=text;}
  function validEmail(e){return /.+@.+\..+/.test(e);}
  document.querySelectorAll('form').forEach(function(f){
    var isContact=f.classList.contains('contact-form');
    var emailIn=f.querySelector('input[type=email]');
    if(!isContact && !emailIn) return;
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var email=((emailIn&&emailIn.value)||'').trim();
      if(!validEmail(email)){fmsg(f,'Please enter a valid email.',false);return;}
      var payload;
      if(isContact){
        var nameEl=f.querySelector('[name=name]'),msgEl=f.querySelector('[name=message]');
        var name=((nameEl&&nameEl.value)||'').trim(),message=((msgEl&&msgEl.value)||'').trim();
        if(!name||!message){fmsg(f,'Add your name and a message.',false);return;}
        payload={name:name,email:email,Message:message};
      } else {
        payload={name:'Newsletter subscriber',email:email,Message:'Subscribed via '+location.pathname};
      }
      var btn=f.querySelector('button');if(btn)btn.disabled=true;
      fmsg(f,'Sending…',true);
      sendRow(payload).then(function(r){
        if(btn)btn.disabled=false;
        if(r.ok){f.reset();fmsg(f,isContact?'Thank you — your message landed. I read everything.':'You’re in. Welcome to Working Theory.',true);}
        else{fmsg(f,'Something went wrong — try again or email shreyanshforwork@gmail.com',false);}
      }).catch(function(){if(btn)btn.disabled=false;fmsg(f,'Connection hiccup — please email shreyanshforwork@gmail.com',false);});
    });
  });
})();
