const seeds=[0,2,4,1,3,13,5,29],gardenIds=[...seeds,18,-1,6,25,9,10,12,45]
const labelG=i=>i===1?'Teeth':titleFor(i)
const painting=i=>{let k=gardenIds.indexOf(i);return k<0?art(i):'<i class="paint" style="background-position:'+k%4*100/3+'% '+Math.floor(k/4)*100/3+'%"></i>'}
let gardenSelection=[],carry=null
function chooseG(i){
 if(i==null){}else if(gardenSelection.includes(i))gardenSelection=gardenSelection.filter(x=>x!==i)
 else if(gardenSelection.length<2)gardenSelection.push(i)
 document.querySelectorAll('.seed').forEach(b=>{let yes=gardenSelection.includes(+b.dataset.id);b.setAttribute('aria-pressed',yes);b.disabled=!yes&&gardenSelection.length===2})
 $('grow').textContent=gardenSelection.length?'Decode my dream ('+gardenSelection.length+')  →':'Decode my dream  →'
 $('hintG').textContent=gardenSelection.length===2?'Two selected. Tap one again to change it.':'Choose up to two symbols to explore your dream.'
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
<div class="overG">✦ &nbsp; Dream decoder &nbsp; ✦</div>
<h1>What did you <em>dream</em> about?</h1>
<p id="hintG" aria-live="polite"></p>
<div class="seeds">${seeds.map(i=>'<button class="seed" data-id="'+i+'" onclick="chooseG('+i+')">'+painting(i)+labelG(i)+'</button>').join('')}</div>
<button id="grow" onclick="carry=gardenSelection.slice();location.hash='test0'"></button>
<a class="browseG" href="#dictionary">Explore all 48 symbols →</a></div>
<div class="blockG" id="tests"><h2>Dream tests</h2><p>Six ways to explore what happens when you sleep.</p>
<div class="testG">${tests.map((x,i)=>`<a href="#test${i}"><div style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"><span>${['3 steps','6 scenes','Pick 3','6 sliders','Story builder','7 days'][i]}</span></div><h3>${x}</h3><b>${playIcon} Start Test</b></a>`).join('')}</div></div>
<div class="blockG"><h2>Dream symbols</h2><div class="tabsG">${['Popular',...Object.keys(shelves).slice(1)].map(n=>'<button onclick="exploreG(this.textContent)">'+n+'</button>').join('')}</div><div id="listG"></div><a class="browseG" href="#dictionary">Browse the dictionary →</a></div>
<div class="blockG"><h2>Dream guides</h2><div class="guidesG">${[0,1,2].map(i=>'<a href="#guide'+i+'">'+guidePhoto(i)+'<h3>'+notes[i][0]+'</h3></a>').join('')}</div><a class="browseG" href="#guides">All dream guides →</a></div>
<div class="blockG lastG">${painting(18)}<h2>A place for reflection</h2><p>A house in a dream might feel like shelter or like a place you need to leave. Start with the image, then ask how it felt. Our readings offer prompts for reflection, never predictions.</p><a href="#about">About Dream Traces →</a></div></div>`
chooseG(null)
exploreG('Popular')
}
