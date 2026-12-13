/* Touchline site: shows the page in the visitor's language (English, Portuguese, French, German, Spanish or Italian). */
(function(){
  var LANGS=['en','pt','fr','de','es','it'], KEY='touchline-site-lang';
  function pick(){
    var q=(location.search.match(/[?&]lang=([a-z]{2})/)||[])[1];
    if(q&&LANGS.indexOf(q)>=0)return q;
    try{var s=localStorage.getItem(KEY);if(s&&LANGS.indexOf(s)>=0)return s;}catch(e){}
    var nav=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
    for(var i=0;i<nav.length;i++){var c=String(nav[i]).slice(0,2).toLowerCase();if(LANGS.indexOf(c)>=0)return c;}
    return 'en';
  }
  function apply(l,save){
    var r=document.documentElement;r.setAttribute('data-lang',l);r.setAttribute('lang',l==='pt'?'pt-PT':l);
    if(window.TL_TITLES&&TL_TITLES[l])document.title=TL_TITLES[l];
    if(save){try{localStorage.setItem(KEY,l);}catch(e){}}
    var sel=document.getElementById('lang');if(sel)sel.value=l;
    var b=document.querySelectorAll('[data-set-lang]');
    for(var i=0;i<b.length;i++)b[i].setAttribute('aria-pressed',b[i].getAttribute('data-set-lang')===l?'true':'false');
  }
  var cur=pick();apply(cur,false);
  document.addEventListener('DOMContentLoaded',function(){
    apply(cur,false);
    var sel=document.getElementById('lang');
    if(sel)sel.addEventListener('change',function(){cur=sel.value;apply(cur,true);});
    document.addEventListener('click',function(ev){var t=ev.target.closest&&ev.target.closest('[data-set-lang]');if(t){cur=t.getAttribute('data-set-lang');apply(cur,true);}});
  });
})();
