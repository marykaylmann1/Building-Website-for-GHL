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
 Q('#mpt .trip').forEach(function(t){if(t.dataset.start<=today)t.hidden=true;else if(t.dataset.close&&t.dataset.close<today)t.querySelector('.btn').textContent='Ask about last-minute space'});
 var n=R('next');if(!n)return;var u=document.querySelector('#mpt .trip:not([hidden])');if(!u){n.parentElement.hidden=true;return}
 var a=u.dataset.start.split('-').map(Number),k=Math.round((new Date(a[0],a[1]-1,a[2])-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
 n.querySelector('b').textContent='Next departure: '+u.querySelector('h3').textContent+', '+u.querySelector('.when').textContent;
 n.querySelector('a').href=u.querySelector('.btn').href;
 var s=n.querySelector('span');if(!s){s=document.createElement('span');n.querySelector('b').after(s)}s.textContent=k===1?'1 day to go':k+' days to go';
}
fresh();addEventListener('load',function(){fresh();setTimeout(fresh,1500)});
})();
