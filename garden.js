const seeds=[0,2,4,1,3,13,5,29],gardenIds=[...seeds,18,-1,6,25,9,10,12,45]
const labelG=i=>i===1?'Teeth':titleFor(i)
const painting=i=>{let k=gardenIds.indexOf(i);return k<0?art(i):'<i class="paint" style="background-position:'+k%4*100/3+'% '+Math.floor(k/4)*100/3+'%"></i>'}
const guideIntros=[
'Start with the action you remember best. A worked example shows how to connect a familiar image with the choice you made in the dream.',
'Capture a fading dream in three short lines. A place, an action and a feeling are enough to start a journal you can return to.',
'When the same dream comes back, compare two versions side by side. Look for a change in who was there, what you did or how the ending felt.'
]
const readingsG=[
['Water',2,'You stand on the bank of a river.','You watch a branch float past. Did you want to follow it, or were you happy to stay on dry land? The bank gives you a place to pause and watch.','You’re trying to cross the river.','Now the far bank matters. What was waiting there, and were you swimming by choice? The same river can feel like a route forward or an obstacle.'],
['Houses',5,'You find a bright room behind a bookcase.','You’ve lived here for years, yet the room is new. What would you put in it? The answer might tell you what you wish you had more space for.','Someone else is already in the room.','Did you feel relieved to find them or annoyed that they got there first? Notice who seemed to have permission to enter.'],
['Flying',4,'You rise above a crowded street.','The voices grow quiet as the rooftops fall away. Was the best part the view, the silence or the chance to go somewhere new?','You can’t get back to the ground.','Height feels different when landing is no longer up to you. Think about where you wanted to land and who, if anyone, was waiting below.']
]
function readG(n){
 const [name,id,a,b,c,d]=readingsG[n]
 $('scenesG').innerHTML='<div><h3>'+a+'</h3><p>'+b+'</p></div><div><h3>'+c+'</h3><p>'+d+'</p></div>'
 $('meaningG').href='#d'+id
 $('meaningG').textContent='Explore '+name.toLowerCase()+' in dreams →'
 document.querySelectorAll('.contrastG button').forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
}
function exploreG(n){
 let ids=n==='Popular'?[...seeds,6,10,12,18]:shelves[n].slice(0,12)
 $('listG').innerHTML=ids.map(i=>'<a href="#d'+i+'">'+painting(i)+titleFor(i)+'</a>').join('')
 document.querySelectorAll('.tabsG button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===n))
}
home=function(){
document.title='Dream Traces · Dream Garden'
main.innerHTML=`<div class="garden">
<div class="railG"><strong>Quick explore</strong><div>${[6,12,18,9,10,45,25,13,0,2,4,5].map(i=>'<a href="#d'+i+'">'+painting(i)+labelG(i)+'</a>').join('')}</div><button aria-label="More symbols" onclick="this.previousElementSibling.scrollBy({left:260,behavior:'smooth'})">›</button></div>
<div class="pond">
<div class="overG">✦ &nbsp; Dream dictionary &nbsp; ✦</div>
<h1>What did you <em>dream</em> about?</h1>
<p>Choose a symbol to see what it might mean in your dream.</p>
<div class="seeds">${seeds.map(i=>'<a class="seed" href="#d'+i+'">'+painting(i)+labelG(i)+'</a>').join('')}</div>
<a id="grow" href="#dictionary">Explore all 48 symbols →</a></div>
<div class="blockG" id="tests"><h2>Dream tests</h2><p>Six ways to explore what happens when you sleep.</p>
<div class="testG">${tests.map((x,i)=>`<a href="#test${i}"><div style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"><span>${['3 steps','6 scenes','Pick 3','6 sliders','Story builder','7 days'][i]}</span></div><h3>${x}</h3><b>${playIcon} Start Test</b></a>`).join('')}</div></div>
<div class="blockG contrastG"><div class="overG">A closer look</div><h2>One symbol, two dreams</h2><p>What changes when you change just one detail?</p>
<div class="tabsG" role="group" aria-label="Compare dream scenes">${readingsG.map(([name],i)=>'<button onclick="readG('+i+')">'+name+'</button>').join('')}</div>
<div id="scenesG" aria-live="polite"></div><a class="browseG" id="meaningG"></a></div>
<div class="blockG"><h2>Dream symbols</h2><div class="tabsG">${['Popular',...Object.keys(shelves).slice(1)].map(n=>'<button onclick="exploreG(this.textContent)">'+n+'</button>').join('')}</div><div id="listG"></div><a class="browseG" href="#dictionary">Browse the dictionary →</a></div>
<div class="blockG"><h2>Dream guides</h2><div class="guidesG">${[0,1,2].map(i=>'<a href="#guide'+i+'">'+guidePhoto(i)+'<h3>'+notes[i][0]+'</h3><p>'+guideIntros[i]+'</p><strong>Read guide →</strong></a>').join('')}</div><a class="browseG" href="#guides">All dream guides →</a></div>
<div class="blockG lastG">${painting(18)}<h2>About Dream Traces</h2><p>Some mornings you remember an entire story. On others, all that’s left is a single image. Dream Traces gives you a way to start with either.</p><p>If you remember a detail, look it up in the dictionary and compare the scenes with your own. If the images have faded but a feeling remains, try a dream test or use a journal prompt to describe what stayed with you.</p><p>Our interpretations are starting points for reflection. Your own associations matter most. A dog you grew up with may mean something very different to you than a dog you’ve never seen before.</p><a href="#about">About Dream Traces →</a></div></div>`
readG(0)
exploreG('Popular')
}
