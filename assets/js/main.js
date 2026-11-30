(function(){
  var t=document.querySelector('.menu-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});}
  var y=document.getElementById('yr'); if(y){y.textContent=new Date().getFullYear();}

  // Dial core -> Facebook: play the transform, then open in a new tab
  var core=document.querySelector('.dial .core');
  if(core){core.addEventListener('click',function(e){
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1) return;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce) return;
    e.preventDefault();
    var url=core.getAttribute('href');
    core.classList.add('launch');
    setTimeout(function(){
      var w=window.open(url,'_blank');
      if(w){try{w.opener=null;}catch(x){}} else {window.location.href=url;}
    },750);
    setTimeout(function(){core.classList.remove('launch');core.blur();},1800);
  });}
})();
