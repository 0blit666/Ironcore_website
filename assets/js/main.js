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

  // Ticket attachment: allow common document/image types only, max 10 MB
  var fi=document.getElementById('t-file');
  if(fi){
    var ok=['pdf','doc','docx','xls','xlsx','csv','txt','rtf','ppt','pptx','odt','ods','png','jpg','jpeg','gif','bmp','webp','heic','log','xml','json','eml','msg'];
    var drop=document.getElementById('t-drop'),nm=document.getElementById('t-file-name'),er=document.getElementById('t-file-err');
    var def=nm.textContent;
    function check(){
      er.textContent='';fi.setCustomValidity('');drop.classList.remove('has');nm.textContent=def;
      var f=fi.files&&fi.files[0]; if(!f) return;
      var ext=(f.name.split('.').pop()||'').toLowerCase();
      var msg='';
      if(f.name.indexOf('.')<0||ok.indexOf(ext)<0) msg='Sorry, .'+ext+' files can\'t be attached. Please use PDF, Word, Excel, CSV, TXT, PowerPoint or an image.';
      else if(f.size>10*1024*1024) msg='That file is '+(f.size/1048576).toFixed(1)+' MB. The limit is 10 MB.';
      if(msg){er.textContent=msg;fi.value='';return;}
      drop.classList.add('has');nm.textContent='📎 '+f.name+' ('+(f.size<1048576?Math.max(1,Math.round(f.size/1024))+' KB':(f.size/1048576).toFixed(1)+' MB')+')';
    }
    fi.addEventListener('change',check);
    ['dragenter','dragover'].forEach(function(t){drop.addEventListener(t,function(){drop.classList.add('over');});});
    ['dragleave','drop'].forEach(function(t){drop.addEventListener(t,function(){drop.classList.remove('over');});});
  }
})();
