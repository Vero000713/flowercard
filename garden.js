/* Progressive scene layer; the original personalization and media logic stays intact. */
const gardenApp=$('#app');
const home=document.createElement('section');home.id='garden-home';home.className='garden-home';
home.innerHTML='<div><h1>生日快乐</h1><p class="latin">Happy Birthday</p></div><div class="gift-box" aria-hidden="true"><img src="assets/garden-gift.webp" alt=""></div><button class="garden-start" type="button">制作专属贺卡　›</button>';
gardenApp.prepend(home);
const world=document.createElement('div');world.className='garden-world';world.setAttribute('aria-hidden','true');gardenApp.prepend(world);
const particles=document.createElement('div');particles.className='garden-particles';particles.setAttribute('aria-hidden','true');
particles.innerHTML=Array.from({length:16},(_,i)=>'<i style="--x:'+((i*37+9)%100)+'%;--s:'+(6+i%5*2)+'px;--t:'+(9+i%7)+'s;--delay:'+(-i*1.7)+'s"></i>').join('');gardenApp.append(particles);for(let i=0;i<2;i++){const butterfly=document.createElement('span');butterfly.className='garden-butterfly butterfly-'+i;butterfly.setAttribute('aria-hidden','true');butterfly.innerHTML='<i></i><i></i>';particles.append(butterfly)}
gardenApp.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=gardenApp.getBoundingClientRect();gardenApp.style.setProperty('--garden-x',((e.clientX-r.left)/r.width-.5)*10+'px');gardenApp.style.setProperty('--garden-y',((e.clientY-r.top)/r.height-.5)*7+'px')});
const baseStage=showStage;
showStage=function(stage){home.hidden=stage!=='home';gardenApp.dataset.stage=stage;applyGardenTheme();baseStage(stage);if(stage==='photos')requestAnimationFrame(()=>layoutMemories($('#photo-preview')));if(stage==='story'){checkCakeImages();requestAnimationFrame(()=>layoutMemories($('#photo-scene')));$('#receiver-cake').classList.remove('wished');$('#cake-wish').textContent='许个愿 ✧';$('#cake-wish').disabled=false}};
home.querySelector('button').onclick=()=>{showStage('cover');render()};
const baseRender=render;
render=function(){baseRender();applyGardenTheme();if(page!==0)return;const deck=$('#templates');[...deck.querySelectorAll('.template')].forEach((b,i)=>{b.dataset.side=i===(selected+cards.length-1)%cards.length?'left':i===(selected+1)%cards.length?'right':'';b.tabIndex=i===selected?0:-1;b.setAttribute('aria-pressed',i===selected?'true':'false')});
for(const [name,dir,label] of [['prev',-1,'上一款'],['next',1,'下一款']]){const btn=document.createElement('button');btn.className='carousel-btn '+name;btn.type='button';btn.textContent=dir<0?'‹':'›';btn.setAttribute('aria-label',label);btn.onclick=()=>{selected=(selected+dir+cards.length)%cards.length;render();$('#templates .'+name).focus({preventScroll:true})};deck.append(btn)}
let dots=$('#garden-dots');if(!dots){dots=document.createElement('div');dots.id='garden-dots';dots.className='garden-dots';deck.after(dots)}
dots.innerHTML=cards.map((c,i)=>'<button class="'+(selected===i?'active':'')+'" type="button" aria-label="选择'+c.name+'" aria-pressed="'+(selected===i)+'" data-card="'+i+'"></button>').join('');
dots.onclick=e=>{const b=e.target.closest('[data-card]');if(b){selected=Number(b.dataset.card);render();dots.children[selected].focus({preventScroll:true})}};
$('#flower-note').textContent=cards[selected].name+' · '+cards[selected].flower};
let swipeX=null;$('#templates').addEventListener('touchstart',e=>{swipeX=e.touches[0].clientX},{passive:true});
$('#templates').addEventListener('touchend',e=>{if(swipeX===null)return;const d=e.changedTouches[0].clientX-swipeX;swipeX=null;if(Math.abs(d)>45){selected=(selected+(d<0?1:-1)+cards.length)%cards.length;render()}},{passive:true});
$('#recipient').placeholder='例如：桃子 / 致桃子';
const sender=document.createElement('div');sender.className='field';sender.innerHTML='<label for="sender">送卡人 <small>选填</small></label><input id="sender" maxlength="12" placeholder="例如：来自小雨">';$('#recipient').closest('.field').after(sender);
const originalCover=cover;
cover=function(){return originalCover()+'<div class="cover-sender">'+escapeHTML($('#sender').value.trim())+'</div>'};
$('#sender').addEventListener('input',()=>{$('#write-cover').innerHTML=cover()});
$('#recipient').addEventListener('input',()=>{$('#write-cover').innerHTML=cover()});
$('#message').addEventListener('input',()=>{$('#write-cover').innerHTML=cover()});
$('#heading').textContent='选择封面';$('#subheading').textContent='左右切换，挑选喜欢的风格';
const gramophone=()=>'<div class="gramophone" aria-hidden="true"><img src="assets/garden-gramophone.webp" alt=""></div>';
$('#record-card').insertAdjacentHTML('afterbegin',gramophone());
$('#voice-play').insertAdjacentHTML('beforebegin',gramophone());
$('#record-state').textContent='轻触麦克风，开始录音';
$('#receiver-voice').querySelector('.voice-card').insertAdjacentHTML('beforeend','<button class="replay-voice" type="button">再看一次</button>');
$('.replay-voice').onclick=()=>showStage('preview');
$('#receiver-envelope .screen-frame').innerHTML='<div class="letter-title">有一封信给你</div><button id="envelope-button" class="envelope-hit" type="button" aria-label="拆开信封"><span class="letter-object"><span class="envelope-body"></span><span class="mini-paper">生日快乐<span>Happy Birthday</span></span><span class="envelope-fold"></span><span class="envelope-top"></span></span><img class="closed-envelope-img" src="assets/garden-envelope.webp" alt=""></button><div class="open-instruction">轻触拆开</div>';
$('#receiver-letter .screen-frame').querySelector('.screen-art').remove();
const letterPaper=document.createElement('div');letterPaper.className='garden-paper';const copy=$('#letter-copy'),nav=$('#letter-navigation');copy.before(letterPaper);letterPaper.append(copy,nav);
$('#envelope-button').onclick=()=>{const stage=$('#receiver-envelope');if(stage.classList.contains('opened'))return;stage.classList.add('opened');clearTimeout(transitionTimer);const wait=matchMedia('(prefers-reduced-motion: reduce)').matches?80:1750;transitionTimer=setTimeout(()=>{$('#receiver-story').classList.remove('scroll-locked');setStoryScroll($('#receiver-letter'),'instant');$('#receiver-letter').classList.remove('unfolding');void $('#receiver-letter').offsetWidth;$('#receiver-letter').classList.add('unfolding');requestAnimationFrame(paginateLetter)},wait)};
$('#receiver-cake').insertAdjacentHTML('beforeend','<button class="cake-wish" id="cake-wish" type="button">许个愿 ✧</button>');
$('#cake-wish').onclick=()=>{const cakeStage=$('#receiver-cake');cakeStage.classList.add('wished');$('#cake-wish').textContent='愿望会开花 ✧';$('#cake-wish').disabled=true;for(let i=0;i<16;i++){const star=document.createElement('span');star.className='wish-star';star.textContent=i%3===0?'✦':'✧';const a=i*Math.PI/8;star.style.setProperty('--dx',Math.cos(a)*(85+i%4*24)+'px');star.style.setProperty('--dy',Math.sin(a)*(85+i%4*24)+'px');cakeStage.append(star);setTimeout(()=>star.remove(),1200)}};
$('#receiver-photos .scroll-hint').firstChild.textContent='下一页';
$('#receiver-letter .scroll-hint').firstChild.textContent='下一页';

const gardenThemes=[
 {key:'lavender',accent:'#a688b5',glow:'#eccef0',image:'garden-twilight.webp'},
 {key:'cream',accent:'#b48763',glow:'#ffe2ac',image:'garden-rose.webp'},
 {key:'tulip',accent:'#9981b7',glow:'#e6c9ff',image:'garden-twilight.webp'},
 {key:'blush',accent:'#bd7f99',glow:'#ffd5dc',image:'garden-rose.webp'},
 {key:'blue',accent:'#718faf',glow:'#d8ecff',image:'garden-blue.webp'},
 {key:'white',accent:'#779a9f',glow:'#d8f4ee',image:'garden-blue.webp'}
];
const cakeGlows=['#ffd6c3','#ffe0bd','#d6caff','#e0d8ff','#d8f1d1','#d2e4ff','#ffe3b0','#ffd0df','#ffcbdc','#e1ccff'];
function applyGardenTheme(){const t=gardenThemes[selected]||gardenThemes[0];gardenApp.dataset.theme=gardenApp.dataset.stage==='home'?'lavender':t.key;gardenApp.style.setProperty('--theme-accent',t.accent);gardenApp.style.setProperty('--theme-glow',t.glow);gardenApp.style.setProperty('--theme-image','url("assets/'+(gardenApp.dataset.stage==='home'?'garden-twilight.webp':t.image)+'")');gardenApp.style.setProperty('--cake-light',cakeGlows[selectedCake]||cakeGlows[0])}
const originalRenderCakes=renderCakes;
renderCakes=function(){applyGardenTheme();originalRenderCakes();checkCakeImages()};
const cakeRequests={};
function recoverCake(img){
 const match=(img.getAttribute('src')||'').match(/^assets\/cake-(\d{2})\.webp$/);if(!match)return;
 const index=Number(match[1])-1,group=Math.floor(index/5);
 if(window.gardenCakeData?.[group]){applyCakeData(group);return}
 if(cakeRequests[group])return;
 const script=document.createElement('script');script.src='cake-images-'+(group+1)+'.js';cakeRequests[group]=true;
 script.onload=()=>applyCakeData(group);script.onerror=()=>{delete cakeRequests[group];img.src='https://raw.githubusercontent.com/Vero000713/flowercard/f608a6894c1d72058d808deeee15e9b6a64fc10a/assets/cake-'+match[1]+'.webp'};
 document.head.append(script)
}
function applyCakeData(group){
 const data=window.gardenCakeData?.[group];if(!data)return;
 data.forEach((src,i)=>{const index=group*5+i,path='assets/cake-'+String(index+1).padStart(2,'0')+'.webp';cakes[index].src=src;document.querySelectorAll('img[src="'+path+'"]').forEach(img=>img.src=src)})
}
function checkCakeImages(){document.querySelectorAll('img[src^="assets/cake-"]').forEach(img=>{if(img.complete&&!img.naturalWidth)recoverCake(img)})}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)recoverCake(e.target)},true);

showStage('home');render();$('.steps').hidden=true;$('.intro').hidden=true;$('#screen-select').hidden=true;$('#screen-write').hidden=true;
