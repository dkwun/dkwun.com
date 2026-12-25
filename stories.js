// Click a row marked with data-story="name": the <template id="name"> from index.html
// opens under that row. Click again to close. The same words in the intro jump to the row.
// The address changes too, so danielkwun.com/#name opens that story.
(function(){
  var rows={}, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  function address(id){
    try{ history.replaceState(null,'',location.href.split('#')[0]+(id?'#'+id:'')); }catch(e){}
  }
  function toggle(id,want){
    var r=rows[id]; if(!r) return;
    var isOpen=!!r.story;
    if(want===isOpen) return;
    if(isOpen){ r.story.remove(); r.story=null; address(''); }
    else {
      var s=document.createElement('div');
      s.className='story'; s.id='story-'+id;
      s.appendChild(document.getElementById(id).content.cloneNode(true));
      var c=document.createElement('button');
      c.className='close'; c.textContent='Close';
      c.onclick=function(e){ e.stopPropagation(); toggle(id,false); if(!e.detail) r.word.focus({preventScroll:true}); r.li.scrollIntoView({block:'nearest'}); };
      s.appendChild(c); r.li.after(s); r.story=s; address(id);
    }
    r.li.classList.toggle('open',!isOpen);
    r.word.setAttribute('aria-expanded',String(!isOpen));
  }
  function jump(id){
    if(!rows[id]) return;
    toggle(id,true);
    rows[id].li.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});
  }
  function press(el,go){
    el.tabIndex=0; el.setAttribute('role','button');
    el.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } });
  }

  document.querySelectorAll('li [data-story]').forEach(function(word){
    var id=word.dataset.story, li=word.closest('li');
    rows[id]={li:li, word:word, story:null};
    word.setAttribute('aria-expanded','false');
    press(word,function(){ toggle(id); });
    li.addEventListener('click',function(){ toggle(id); }); // the full row works
  });
  document.querySelectorAll('p [data-story]').forEach(function(word){
    var go=function(){ jump(word.dataset.story); };
    press(word,go); word.addEventListener('click',go);
  });
  function fromAddress(){ jump(location.hash.slice(1)); }
  addEventListener('hashchange',fromAddress);
  fromAddress();
})();
