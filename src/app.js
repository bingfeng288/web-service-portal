(function(){
  var d=document;
  var burger=d.querySelector('.burger'), nav=d.querySelector('.mobile-nav');
  if(burger&&nav){
    burger.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
      burger.innerHTML=open?'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>':'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
    });
    nav.addEventListener('click',function(e){ if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';} });
  }
  var year=d.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    Array.prototype.forEach.call(d.querySelectorAll('.reveal'),function(el){io.observe(el);});
  } else {
    Array.prototype.forEach.call(d.querySelectorAll('.reveal'),function(el){el.classList.add('in');});
  }
  var links=Array.prototype.slice.call(d.querySelectorAll('.nav a'));
  var secs=links.map(function(a){ return d.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if(secs.length && 'IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ links.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href')==='#'+e.target.id); }); } }); },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){so.observe(s);});
  }
  Array.prototype.forEach.call(d.querySelectorAll('[data-copy]'),function(btn){
    btn.addEventListener('click',function(){
      var text=btn.getAttribute('data-copy');
      var done=function(){
        var old=btn.innerHTML; btn.classList.add('done');
        btn.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>已复制';
        setTimeout(function(){ btn.classList.remove('done'); btn.innerHTML=old; },1800);
      };
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done).catch(done); }
      else { var ta=d.createElement('textarea'); ta.value=text; d.body.appendChild(ta); ta.select(); try{d.execCommand('copy');}catch(e){} d.body.removeChild(ta); done(); }
    });
  });
})();
