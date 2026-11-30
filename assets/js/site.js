(function(){
  var root=document.documentElement, header=document.querySelector('.site-header');

  // Mobile nav
  var toggle=document.querySelector('.nav-toggle');
  if(toggle){
    toggle.addEventListener('click',function(){
      var open=root.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    document.querySelectorAll('.nav a').forEach(function(a){
      a.addEventListener('click',function(){root.classList.remove('nav-open');toggle.setAttribute('aria-expanded','false');});
    });
  }

  // Header border on scroll
  function onScroll(){ if(header) header.classList.toggle('scrolled',window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // Time-limited content (opening offer). data-expires is the first moment it should hide, Austin time.
  var now=Date.now();
  document.querySelectorAll('[data-expires]').forEach(function(el){
    var t=Date.parse(el.getAttribute('data-expires'));
    if(!isNaN(t)&&now>=t) el.classList.add('expired');
  });
  document.querySelectorAll('[data-shows]').forEach(function(el){
    var t=Date.parse(el.getAttribute('data-shows'));
    if(!isNaN(t)&&now<t) el.hidden=true;
  });

  // Reveal on scroll
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  } else { els.forEach(function(el){el.classList.add('in');}); }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function(el){el.textContent=new Date().getFullYear();});

  // Tier buttons preselect the form
  document.querySelectorAll('[data-tier]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var v=btn.getAttribute('data-tier');
      var input=document.querySelector('input[name="Tier"][value="'+v+'"]');
      if(input) input.checked=true;
    });
  });

  // Inquiry forms (FormSubmit, same service as oxi.cab)
  document.querySelectorAll('form[data-endpoint]').forEach(function(form){
    var err=form.querySelector('.form-err');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(form.querySelector('.hp input') && form.querySelector('.hp input').value) return;
      var name=(form.elements['Name']||{}).value||'', email=(form.elements['Email']||{}).value||'', phone=(form.elements['Phone']||{}).value||'';
      if(!name.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
        err.textContent='Add your name and a valid email so we can reach you.';return;
      }
      if(form.hasAttribute('data-phone-required') && phone.replace(/\D/g,'').length<10){
        err.textContent='Add a phone number so we can confirm your membership.';return;
      }
      err.textContent='';
      var btn=form.querySelector('button[type=submit]'), label=btn.textContent;
      btn.disabled=true; btn.textContent='Sending';
      var data=new FormData(form);
      var goals=[].map.call(form.querySelectorAll('input[name="Goals"]:checked'),function(i){return i.value;});
      data.delete('Goals'); if(goals.length) data.append('Goals',goals.join(', '));
      data.append('_subject',(form.getAttribute('data-subject')||'Beam inquiry')+': '+name.trim());
      data.append('_template','table');
      data.append('_captcha','false');
      data.append('Page',location.href);
      fetch(form.getAttribute('data-endpoint'),{method:'POST',headers:{'Accept':'application/json'},body:data})
        .then(function(r){return r.json().then(function(j){ if(!r.ok||String(j.success)!=='true') throw new Error('fail'); });})
        .then(function(){
          form.hidden=true;
          var t=document.getElementById(form.getAttribute('data-thanks'));
          if(t){ t.hidden=false; t.scrollIntoView({behavior:'smooth',block:'center'}); }
        })
        .catch(function(){
          err.innerHTML='Something went wrong. Call <a href="tel:+15122227721">512.222.7721</a> or email <a href="mailto:hello@beam.do">hello@beam.do</a> and we will take care of you.';
          btn.disabled=false; btn.textContent=label;
        });
    });
  });
})();
document.querySelectorAll('[data-loc]').forEach(function(a){a.addEventListener('click',function(){var i=document.querySelector('input[name="Interest"][value="'+a.getAttribute('data-loc')+'"]');if(i)i.checked=true;});});
// Review marquee: continuous loop, pauses on hover or touch
(function(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.rv-track').forEach(function(track){
    var wrap=track.parentElement, secs=parseFloat(track.getAttribute('data-secs'))||100;
    var n=track.children.length/2, w=0, x=0, last=null, paused=false, resume;
    function measure(){ w=track.children[n].offsetLeft-track.children[0].offsetLeft;
      while(track.scrollWidth < wrap.clientWidth+w && track.children.length<200){
        for(var i=0;i<n;i++) track.appendChild(track.children[i].cloneNode(true)); } }
    measure(); window.addEventListener('resize',measure);
    wrap.addEventListener('mouseenter',function(){paused=true;});
    wrap.addEventListener('mouseleave',function(){paused=false;});
    wrap.addEventListener('touchstart',function(){paused=true;clearTimeout(resume);},{passive:true});
    wrap.addEventListener('touchend',function(){resume=setTimeout(function(){paused=false;},2500);},{passive:true});
    function step(t){
      if(last!==null && !paused && w>0){ x+=(t-last)/1000*(w/secs); if(x>=w) x-=w; track.style.transform='translate3d('+(-x)+'px,0,0)'; }
      last=t; requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();
