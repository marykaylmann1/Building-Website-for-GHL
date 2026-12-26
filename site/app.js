(function(){
var R=document.getElementById.bind(document),Q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
if(window.mptOn)return;window.mptOn=1;
function shut(){var n=R('nav'),m=R('menu');if(!n)return;n.classList.remove('open');m.setAttribute('aria-expanded','false');n.querySelector('details').open=false}
document.addEventListener('click',function(e){
 var t=e.target;if(!t.closest)return;
 if(t.closest('#mpt #menu')){R('menu').setAttribute('aria-expanded',String(R('nav').classList.toggle('open')));return}
 if(!t.closest('#mpt header'))shut();
 if(t.closest('#mpt #copy')){var b=R('copy'),done=function(){b.textContent='Copied'},hand=function(){var r=document.createRange();r.selectNodeContents(R('msg'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Text selected: copy it now'};navigator.clipboard?navigator.clipboard.writeText(R('msg').textContent).then(done,hand):hand()}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
document.addEventListener('submit',function(e){
 if(e.target.id!=='planner')return;e.preventDefault();
 var v=function(i){return R(i).value.trim()},p=function(n){return Q('#planner [name='+n+']:checked').map(function(x){return x.value}).join(', ')};
 var rows=[['Occasion',p('occ')],['Type of trip',p('type')],['Vibe',p('vibe')],['Destination',v('where')],['When',v('when')],['Travelers',v('pax')],['Budget per person',v('bud')],['Departure city',v('dep')],['Must do or see',v('must')]].filter(function(r){return r[1]});
 var m='Hi Lesketa,\n\nI’d like help planning a trip.\n\n'+rows.map(function(r){return r.join(': ')}).join('\n')+'\n\nThank you'+(v('nm')?',\n'+v('nm'):'!');
 R('msg').textContent=m;R('mail').href='mailto:info@mannsplatinumtravel.com?subject='+encodeURIComponent('Trip request')+'&body='+encodeURIComponent(m);
 R('copy').textContent='Copy my request';R('out').hidden=false;R('out').focus();R('out').scrollIntoView({block:'center'});
});
function fresh(){
 var d=new Date(),z=function(n){return String(n).padStart(2,'0')},today=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());
 Q('#mpt .trip').forEach(function(t){if(t.dataset.start<=today)t.hidden=true;else if(t.dataset.close&&t.dataset.close<today)t.querySelector('.btn').textContent='Ask about last-minute space'});  Q('#mpt .gt-year').forEach(function(g){g.hidden=!g.querySelector('.trip:not([hidden])')});
 var n=R('next');if(!n)return;var u=document.querySelector('#mpt .trip:not([hidden])');if(!u){n.parentElement.hidden=true;return}
 var a=u.dataset.start.split('-').map(Number),k=Math.round((new Date(a[0],a[1]-1,a[2])-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
 n.querySelector('b').textContent='Next departure: '+u.querySelector('h3').textContent+', '+u.querySelector('.when').textContent;
 n.querySelector('a').href=u.querySelector('.btn').href;
 var s=n.querySelector('span');if(!s){s=document.createElement('span');n.querySelector('b').after(s)}s.textContent=k===1?'1 day to go':k+' days to go';
}
fresh();addEventListener('load',function(){fresh();setTimeout(fresh,1500)});
(function(){
 if(window.mptPop)return;window.mptPop=1;
 var K='mptPopSeen',F='1zkmdf4ZycTmdos0QaV6',now=Date.now();
 function get(){try{return +localStorage.getItem(K)||0}catch(e){return 0}}
 function set(v){try{localStorage.setItem(K,String(v))}catch(e){}}
 var force=/[?&]pop=1/.test(location.search);if(!force&&now-get()<14*864e5)return;
 if(/[?&]nopop/.test(location.search))return;
 var shown=0,last=null;
 function close(){var w=R('mpt-pop');if(!w)return;w.classList.remove('on');set(Date.now());document.removeEventListener('keydown',esc);if(last&&last.focus)last.focus()}
 function esc(e){if(e.key==='Escape')close()}
 function open(){
  if(shown)return;shown=1;
  if(document.querySelector('#mpt-pop'))return;
  last=document.activeElement;
  var w=document.createElement('div');w.id='mpt-pop';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','mpt-pop-t');
  w.innerHTML='<div class="pop"><button class="x" type="button" aria-label="Close">&times;</button><h2 id="mpt-pop-t">Join Our Travel Club</h2><p>Subscribe to our newsletter for exclusive travel deals, destination guides, and insider tips.</p><iframe src="https://link.mannsplatinumtravel.com/widget/form/'+F+'" id="inline-'+F+'" title="Join Our Travel Club" data-layout="{\'id\':\'INLINE\'}" data-trigger-type="alwaysShow" data-activation-type="alwaysActivated" data-deactivation-type="neverDeactivate" data-form-name="Website Travel Club Opt-in" data-height="300" data-layout-iframe-id="inline-'+F+'" data-form-id="'+F+'"></iframe></div>';
  document.body.appendChild(w);
  if(!document.querySelector('script[src*="form_embed.js"]')){var sc=document.createElement('script');sc.src='https://link.mannsplatinumtravel.com/js/form_embed.js';document.body.appendChild(sc)}
  w.addEventListener('click',function(e){if(e.target===w||e.target.closest('.x'))close()});
  document.addEventListener('keydown',esc);
  requestAnimationFrame(function(){w.classList.add('on');w.querySelector('.x').focus()});
  set(Date.now());
 }
 window.mptOpenPop=function(){shown=0;var w=R('mpt-pop');if(w){w.classList.add('on');document.addEventListener('keydown',esc)}else open()};
 setTimeout(open,force?800:15000);
 addEventListener('scroll',function sc(){var h=document.documentElement;if((h.scrollTop+innerHeight)/h.scrollHeight>.55){removeEventListener('scroll',sc);open()}},{passive:true});
 document.addEventListener('mouseout',function mo(e){if(!e.relatedTarget&&e.clientY<=0){document.removeEventListener('mouseout',mo);open()}});
})();
})();

(function(){
 var el=document.querySelector('#mpt .wk-cd[data-start]');if(!el||el.getAttribute('data-ok'))return;el.setAttribute('data-ok','1');
 var a=el.getAttribute('data-start').split('-').map(Number),t=new Date(a[0],a[1]-1,a[2]).getTime(),z=function(n){return n<10?'0'+n:''+n};
 var U={};['d','h','m','s'].forEach(function(k){U[k]=el.querySelector('[data-u="'+k+'"]')});
 function tick(){var ms=t-Date.now();if(ms<=0){el.querySelector('.cd-l').textContent='This getaway has departed. Browse the other 2027 weekend getaways.';var b=el.querySelector('.cd-b');if(b)b.style.display="none";clearInterval(iv);return}
  var s=Math.floor(ms/1e3);U.d.textContent=Math.floor(s/86400);U.h.textContent=z(Math.floor(s%86400/3600));U.m.textContent=z(Math.floor(s%3600/60));U.s.textContent=z(s%60)}
 var iv=setInterval(tick,1000);tick();
})();
(function(){var y=new Date().getFullYear();Array.prototype.forEach.call(document.querySelectorAll('#mpt footer .legal p'),function(p){var t=p.firstChild;if(t&&t.nodeType===3&&/\u00a9 20\d\d/.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/\u00a9 20\d\d/,'\u00a9 '+y)})})();
