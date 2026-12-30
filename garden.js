const seeds=[0,2,4,1,3,13,5,29]
const glyphsG=[
'M16 7c-4 0-4-5 0-5 2 0 4 2 4 3s-2 2-4 2Zm1-3h.1M20 5h2M14 6C6 5 5 12 12 12h3c8 0 7 9-1 9H7c-6 0-6-6-1-6h7c4 0 4 3 0 3H8',
'M12 4C5 0 1 5 4 12c2 4 1 10 4 10s1-8 4-8 1 8 4 8 2-6 4-10c3-7-1-12-8-8ZM9 3l3 5-2 3m2-3 3 2',
'M2 12q3-3 6 0t6 0 8 0M2 16q3-3 6 0t6 0 8 0M2 20q3-3 6 0t6 0 8 0M9 6l3-5 3 5a3 3 0 1 1-6 0Z',
'M20 13a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 1 1 4.6 0M2 7l6 4 7 4 3 5 4-1M8 11l2-5-2-4m6 12 2-6 5-3M4 17h6m-4 3h5',
'M2 18c6 1 9-1 11-5C9 13 6 9 3 3c7 5 11 5 14 10q3-3 6 0c-4 0-6 8-21 5Zm12-9q2-4 6-7l-2 9',
'M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7M16 5V3h3v5',
'M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13ZM16 2l1.4 4.6L22 8l-4.6 1.4L16 14l-1.4-4.6L10 8l4.6-1.4Z',
'M3 22h18M5 22V3h14v19M5 3l10 3v16M12 14h.2',
'M11 2q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10ZM19 2v5m-2-2h4',
'M1 20 10 3l5 9 3-5 5 13ZM7 9l3 2 3-2m0 8 3-5',
'M15 13a6 6 0 1 0-4-4l-9 9v4h4v-3h3v-3h3ZM17 6h.1',
'M2 9q10 5 20 0M2 5v14M22 5v14M2 16h20M7 11v5m5-4v4m5-5v5',
'M6 5q6-3 12 0l4 6q0 3-4 1V7m-12 0v5q-4 2-4-1l4-6m0 7q-1 9 6 9t6-9M9 11h.1m6 0h.1M10 15h4l-2 2Z',
'M4 10 3 3l6 4q3-1 6 0l6-4-1 7c5 15-21 15-16 0ZM8 12h.1m8 0h.1M11 15h2l-1 1Zm-5 0-5-1m5 3-5 1m16-3 5-1m-5 3 5 1',
'M9 10a3 3 0 1 1 6 0c7 13-13 13-6 0ZM8 11 4 8V4m4 10-6-2m6 4-5 3m13-8 4-3V4m-4 10 6-2m-6 4 5 3',
'M5 8C0 5 5 1 8 5q4-2 8 0c3-4 8 0 3 3 6 17-20 17-14 0ZM12 4v5M8 5l1 3m7-3-1 3M4 12l4 1m12-1-4 1M10 16h4l-2 2Z',
'M5 21q6-8 3-11L5 8l4-1 2-5 3 4c7 1 5 6 8 10l-3 3-6-5-1 7M15 9h.2',
'M6 12q8-13 16 0-8 13-16 0ZM7 12 2 7v10Zm10-2h.1M15 6q-4 6 0 12',
'M12 12C3-3-2 5 5 14c-6 6 5 11 7 0 2 11 13 6 7 0 7-9 2-17-7-2Zm0 3V9l-2-5m2 5 2-5',
'M5 9C-2 5 5-1 9 5h6c4-6 11 0 4 4 8 17-22 17-14 0ZM9 12h.1m6 0h.1M8 17a4 3 0 1 0 8 0 4 3 0 1 0-8 0Zm3-1h2',
'M3 3l6 4h6l6-4-1 12-8 7-8-7ZM7 12l2 1m8-1-2 1m-5 4h4l-2 2Z',
'M13 2q0 6-4 9L7 7C-6 26 30 27 18 8l-1 4ZM12 14q-6 7 0 8 6-1 0-8Z',
'M6 14a4 4 0 0 1 0-8 6 6 0 0 1 12 2 3 3 0 0 1 0 6ZM8 17l-2 4m7-4-2 4m7-4-2 4',
'M2 4h20M5 8h14M7 12h9m-7 4h5m-5 4h2',
'M2 16C9 16 7 2 22 5c-7 2-7 10 0 11M2 20q3-2 6 0t6 0 8 0M10 15l3-4',
'M12 2 5 11h3l-5 7h18l-5-7h3ZM12 18v4',
'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1',
'M4 14Q2 2 10 2t6 10M6 8a4 4 0 1 0 8 0M2 22q0-9 8-9M17 16a3 3 0 1 0 0-.1M9 17q7 8 13 2',
'M4 22v-3q0-6 7-6t7 6v3M6 7a5 5 0 1 0 10 0A5 5 0 1 0 6 7M7 6h8m-6 8 2 4 2-4',
'M4 10a8 8 0 0 1 16 0c4 0 3 5 0 5q-8 13-16 0c-3 0-4-5 0-5ZM12 2q-4 5 1 5t1-4M9 12h.1m6 0h.1m-5 3q2 3 4 0',
'M12 21 3 12C-2 4 7 0 12 6 17 0 26 4 21 12ZM13 6l-3 5 4 2-3 6',
'M8 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8ZM1 21q0-8 7-8t7 8M15 4a4 4 0 0 1 0 8m2 2q6 0 6 7',
'M3 21q0-7 9-7t9 7M7 7a5 5 0 1 0 10 0A5 5 0 1 0 7 7ZM11 6q2-2 2 0l-1 1m0 2h.1',
'M9 8a7 7 0 1 0 .1 0M15 8a7 7 0 1 0 .1 0M12 5V2m-3 4L7 3m8 3 2-3',
'M12 7a3 3 0 1 0 0-6 3 3 0 1 0 0 6ZM8 22V11q4-6 7 1 8 6 0 8v2M8 13l7 3',
'M3 22V10a9 9 0 0 1 18 0v12ZM8 11h8m-4-4v10',
'M16 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 10l5-3 5 5h4M14 8l-4 6 6 2v6M10 14l-3 5H2M2 6h4m-5 7h4',
'M14 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 11l4-4 5 1 4 5h4M13 8l-4 6 6 2v6M9 14l-3 5H1',
'M2 16q3-2 6 0t6 0 8 0M2 20q3-2 6 0t6 0 8 0M5 14l7-6-6-4m6 4 3 5m1-5a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
'M5 2h14v20H5ZM8 7h8m-8 5h4m-4 5 2 2 5-5',
'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 6v6l5 2',
'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M16 7l-2 7-7 3 3-7Z',
'M2 17V9l4-6h12l4 6v8H2ZM3 9h18M5 13h2m10 0h2M5 18v3m14-3v3',
'M2 12l8-4 1-6h2l1 6 8 4v3l-8-2-1 5 3 3H8l3-3-1-5-8 2Z',
'M5 17V3h14v14ZM5 10h14M8 14h1m6 0h1M8 17l-4 5m12-5 4 5',
'M2 15h20l-4 6H6ZM12 15V2l8 10h-8M9 6l-6 6h6Z',
'M2 22h20M5 22V9h14v13M2 9l10-7 10 7ZM10 22v-6h4v6',
'M2 5h20v14H2ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 12h1m12 0h1'
]
const labelG=i=>i===1?'Teeth':titleFor(i)
const painting=i=>'<svg class="lineG" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphsG[i]+'"/></svg>'
const descriptionsG=['Start with a feeling and piece together last night’s dream.','Follow six scenes to find your dream role.','Choose three clues to reveal your symbol.','Rate six details, from color to touch.','Build a dream landscape in six choices.','Count the details you remember from the last seven days.']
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
document.title='Check My Dreams – Dream Meanings, Symbols & Tests'
main.innerHTML=`<div class="garden"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="inkG" x2="100%" y2="30%"><stop stop-color="#355f87"/><stop offset="100%" stop-color="#784884"/></linearGradient></defs></svg>
<div class="railG"><strong>Quick explore</strong><div>${[6,12,18,9,10,45,25,13,0,2,4,5].map(i=>'<a href="#d'+i+'">'+painting(i)+labelG(i)+'</a>').join('')}</div><button aria-label="More symbols" onclick="this.previousElementSibling.scrollBy({left:260,behavior:'smooth'})">›</button></div>
<div class="pond">
<div class="overG">✦ &nbsp; Dream dictionary &nbsp; ✦</div>
<h1>What did you <em>dream</em> about?</h1>
<p>Choose a symbol to see what it might mean in your dream.</p>
<div class="seeds">${seeds.map(i=>'<a class="seed" href="#d'+i+'">'+painting(i)+labelG(i)+'</a>').join('')}</div>
<a id="grow" href="#dictionary">Explore all 48 symbols →</a></div>
<div class="blockG" id="tests"><h2>Dream tests</h2><p>Six ways to explore what happens when you sleep.</p>
<div class="testG">${tests.map((x,i)=>`<a href="#test${i}"><div class="thumbG" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></div><div class="copyG"><h3>${x}</h3><p>${descriptionsG[i]}</p><b>${playIcon} Start Test</b></div></a>`).join('')}</div></div>
<div class="blockG contrastG"><div class="overG">A closer look</div><h2>One symbol, two dreams</h2><p>What changes when you change just one detail?</p>
<div class="tabsG" role="group" aria-label="Compare dream scenes">${readingsG.map(([name],i)=>'<button onclick="readG('+i+')">'+name+'</button>').join('')}</div>
<div id="scenesG" aria-live="polite"></div><a class="browseG" id="meaningG"></a></div>
<div class="blockG"><h2>Dream symbols</h2><div class="tabsG">${['Popular',...Object.keys(shelves).slice(1)].map(n=>'<button onclick="exploreG(this.textContent)">'+n+'</button>').join('')}</div><div id="listG"></div><a class="browseG" href="#dictionary">Browse the dictionary →</a></div>
<div class="blockG"><h2>Dream guides</h2><div class="guidesG">${[0,8,12].map(i=>'<a href="'+journalUrlG(i)+'">'+photoJG(i)+'<h3>'+journalG[i][0]+'</h3><p>'+journalG[i][3]+'</p><strong>Read guide →</strong></a>').join('')}</div><a class="browseG" href="#guides">All dream guides →</a></div>
<div class="blockG lastG">${painting(18)}<h2>About Check My Dreams</h2><p>Some mornings you remember an entire story. On others, all that’s left is a single image. Check My Dreams gives you a way to start with either.</p><p>If you remember a detail, look it up in the dictionary and compare the scenes with your own. If the images have faded but a feeling remains, try a dream test or use a journal prompt to describe what stayed with you.</p><p>Our interpretations are starting points for reflection. Your own associations matter most. A dog you grew up with may mean something very different to you than a dog you’ve never seen before.</p><a href="#about">About Check My Dreams →</a></div></div>`
readG(0)
exploreG('Popular')
}

const directoryGroups=[
 ['Animals','Animals','From a familiar pet to a wild encounter, notice how close the animal came.',shelves.Animals],
 ['Nature','Nature & the sky','Start with the landscape, the weather or the light you remember.',shelves.Nature],
 ['People','People & life events','Look for a familiar face, a relationship or a turning point.',shelves.People],
 ['Experiences','Experiences & feelings','Think about what you were doing or what felt urgent in the dream.',[1,3,4,36,37,38,39,40,41]],
 ['Places','Places, travel & objects','Find the setting, the way you traveled or an object you carried.',[5,7,10,11,42,43,44,45,46,47]]
]
openIndex=function(){
 document.title='Dream dictionary · Check My Dreams'
 main.innerHTML=`<div class="atlasG">
 <div class="quizShelfG"><div class="quizCaptionG"><strong>Dream tests</strong><div><button type="button" aria-label="Previous tests" aria-controls="quizRowG" disabled>←</button><button type="button" aria-label="More tests" aria-controls="quizRowG">→</button></div></div>
 <div class="quizBarG" id="quizRowG" role="group" aria-label="Dream tests">${tests.map((name,i)=>`<a href="#test${i}" aria-label="${name}"><i aria-hidden="true" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></i><span>${['Inside Your Dream','Dream roles','Hidden symbol','Dream senses','Dreamscape','Morning after'][i]}<small>${['3 steps','6 scenes','Pick 3','6 ratings','Build a story','7 days'][i]}</small><span class="launchG">Start test →</span></span></a>`).join('')}</div></div>
 <div class="crumb"><a href="#">Home</a> / Dream dictionary</div>
 <h1>Dream dictionary</h1>
 <p>Browse 48 dream symbols.</p>
 <div id="allG">${directoryGroups.map(([,name,,ids])=>`<section><h2>${name}</h2>
 <div class="groupGridG size${ids.length}">${[...ids].sort((a,b)=>titleFor(a).localeCompare(titleFor(b))).map(i=>`<a href="#d${i}">${painting(i)}<span>${titleFor(i)}</span></a>`).join('')}</div></section>`).join('')}</div>
 <div class="aboutIndexG">
 <h2>How to use this dream dictionary</h2>
 <p>Start with the detail you can still picture. The 48 symbols here are grouped by theme, with names in alphabetical order within each group. Open one to read about different ways it can appear in a dream.</p>
 <p>Suppose you dreamed of a dog outside your childhood home. Was it waiting for you, or blocking the door? Start with <a href="#d12">Dogs</a> if you remember its behavior most clearly. If the surprise was finding yourself back home, try <a href="#d5">Houses</a> first.</p>
 <p>Your own memories matter. If two images seem equally important, <a href="#test0">Inside Your Dream</a> lets you explore them together with the feeling you woke up with.</p>
 </div></div>`
 const row=$('quizRowG'),[prev,next]=row.parentElement.querySelectorAll('button')
 const sync=()=>{prev.disabled=row.scrollLeft<2;next.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-2}
 const slide=dir=>row.scrollBy({left:dir*(row.children[1].offsetLeft-row.children[0].offsetLeft)*Math.max(1,Math.floor(row.clientWidth/(row.children[0].offsetWidth+10))),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 prev.onclick=()=>slide(-1)
 next.onclick=()=>slide(1)
 row.onscroll=sync
 new ResizeObserver(sync).observe(row)
 sync()
 $('allG').addEventListener('click',e=>{if(e.target.closest('a'))restoreY=window.scrollY})
}

function symbolHeadG(i){
 const name=titleFor(i),group=directoryGroups.find(g=>g[3].includes(i))
 const ids=[...new Set([...(i?data[i][6]:[36,14,5,2,7,18]),...group[3]])].filter(n=>n!==i).slice(0,6)
 return `<div class="symbolTopG">
 <div class="kinG" role="navigation" aria-label="Related dream symbols">${ids.map(n=>`<a href="#d${n}">${painting(n)}<span>${titleFor(n)}</span></a>`).join('')}</div>
 <div class="crumb"><a href="#">Home</a> / <a href="#dictionary">Dream dictionary</a> / ${name}</div>
 <div class="meaningTitleG">${painting(i)}<div><small>Dream meaning</small><h1>${name} in dreams</h1></div></div>
 <p>${i===0?"A snake dream can leave you wondering whether something in your life needs attention. Start with what you remember most clearly, even if it’s just the feeling of sharing a space with something wild.":data[i][2]}</p></div>`
}
function scenePanelG(d){
 return `<section class="versionBox versionG"><h2>Explore your version</h2>
 <div class="choices" role="group" aria-label="Choose a scene">${d[3].map((s,k)=>`<button aria-pressed="${scene===k}" onclick="choose(${k})">${s}</button>`).join('')}</div>
 <p id="sceneExplanation" aria-live="polite"></p>
 <h3>How did you feel?</h3>${options(mood,feel,'sense')}
 <div id="reading" aria-live="polite"></div></section>`
}
function detailG(d){
 main.innerHTML=`<article class="detailG">${symbolHeadG(idx)}${scenePanelG(d)}
 <div class="moreReadingG"><h2>What else do you remember?</h2>
 <p>Sometimes a small detail changes the whole reading. Compare the scene you chose with the other possibilities below.</p>
 ${d[3].map((s,k)=>`<div data-other="${k}"><h3>${s}</h3><p>${sceneNotes[idx][k]}</p><blockquote>${d[4][k]}</blockquote></div>`).join('')}
 <h2>Was there another symbol?</h2><p>Pair ${titleFor(idx).toLowerCase()} with another image from your dream. Follow the scene they shared and see how your feelings connect them.</p>
 <a class="pairLinkG" href="#test0" onclick="carrySymbolG=idx">Inside Your Dream →</a>
 <a class="returnG" href="#dictionary">Browse all 48 symbols →</a></div></article>`
 read()
}
let carrySymbolG=null

// Guide preview. Body copy, sources and publication metadata belong to the editorial pass.
const journalG=[["Why Do We Dream? What Science Knows So Far","why-do-we-dream",1,"What memory, emotion and threat simulation can tell us about dreaming.","Why do we dream?","Memory consolidation","Emotional processing","Where the evidence ends","Common misconceptions"],["What Happens in Your Brain While You Dream (REM & Sleep Stages)","what-happens-when-you-dream",20,"Follow a night of sleep from the first light doze to the last dream before waking.","The stages of sleep","When do dreams happen?","Muscle activity during REM","Why dreams fade on waking","Nights without a remembered dream"],["Why Do Dreams Feel So Real?","why-do-dreams-feel-real",8,"Explore the gap between an impossible story and a perfectly convincing sensation.","How the brain builds a scene","When impossible things feel ordinary","Vividness and lucid dreaming","What changes dream intensity?","When to pay closer attention"],["Do Dreams Mean Anything? Science vs. Meaning","do-dreams-mean-anything",10,"Compare the search for personal meaning with the science of dream content.","Two views of dream meaning","Symbols through a scientific lens","Waking concerns in dreams","A personal approach to meaning","When to seek support"],["Freud vs Jung: Two Ways to Read a Dream","freud-vs-jung-dreams",2,"See how two schools of psychology might read the very same image.","Freud and wish fulfillment","Jung and psychological balance","The two approaches side by side","One symbol, two readings","How the theories are viewed today"],["What Is Dream Analysis (and Does It Work)?","what-is-dream-analysis",23,"A starting point for understanding the aims, methods and limits of dream analysis.","What is dream analysis?","Why people use it","What can research tell us?","A typical session","When to step back"],["Dream Analysis in Psychology: How It's Used Today","dream-analysis-psychology",3,"Look inside the different ways psychologists discuss dreams in practice.","Dreams in a clinical setting","Psychoanalytic approaches","Cognitive and neuroscience perspectives","Beyond symbol dictionaries","Finding reliable resources"],["Carl Jung's Dreams: Symbols and the Collective Unconscious","carl-jung-dreams",5,"An introduction to archetypes, personal associations and Jung’s approach to symbols.","Jung’s view of dreams","Archetypes and the collective unconscious","Reading a dream symbol","An association exercise","Jung and Freud compared"],["Types of Dreams: A Guide to What You Might Experience","types-of-dreams",6,"Find words for a familiar experience, from recurring scenes to false awakenings.","Ways to group dream experiences","Lucid dreams","Recurring dreams and nightmares","Sleep paralysis and false awakenings","A quick comparison"],["Sleep Paralysis: Demons, Causes, and What's Really Happening","sleep-paralysis",16,"A guide to the sensations people describe at the edge of waking.","What is sleep paralysis?","REM and waking","Common triggers","Understanding risk","During and after an episode"],["Lucid Dreaming: What It Is and Is It Safe","what-is-lucid-dreaming",4,"Explore what it means to know you’re dreaming and how awareness differs from control.","What is lucid dreaming?","Potential benefits","Possible risks","Who reports lucid dreams?","Questions before trying it"],["Can Dreams Predict the Future? Prophetic Dreams Explained","can-dreams-predict-the-future",15,"What makes a dream seem prophetic? Explore coincidence, recall and cultural interpretations.","Recognizing a familiar scene","Probability and confirmation bias","Anticipation and evidence","Prophetic dreams in tradition","Checking a prediction"],["How to Start a Dream Journal (and Remember More)","dream-journal",18,"Choose a format and build a morning routine that works even with a single fragment.","Why keep a dream journal?","Your first entry","Notebook or app?","Tracking recall","Keeping the habit going"],["How to Remember Your Dreams","how-to-remember-dreams",17,"Try a week of small changes at bedtime and in the first moments after waking.","Why memories fade","Before you go to sleep","The first minute awake","Using yesterday’s notes","A seven-day practice"],["How to Interpret Your Own Dreams","how-to-interpret-dreams",24,"Work from the events of a dream toward your own associations and waking life.","Record the scene","Your own associations","Four steps to an interpretation","Jungian amplification","Common reading mistakes"],["How to Lucid Dream: Techniques for Beginners","how-to-lucid-dream",22,"Compare awareness exercises and induction methods before choosing a practice.","Can lucidity be learned?","Reality checks","Induction techniques","Tools and reminders","Expectations and boundaries"],["Biblical Dream Interpretation: What the Bible Says About Dreams","biblical-dream-interpretation",19,"Read dream narratives in their biblical context and compare interpretive traditions.","Dreams in biblical narratives","Different kinds of dreams","Prophecy in context","Christian approaches to discernment","Limits of interpretation"],["Islamic Dream Interpretation: A Guide","islamic-dream-interpretation",21,"An introduction to the categories and interpretive traditions found in Islamic sources.","Dreams in Islamic tradition","Three categories of dreams","Questions about true dreams","Symbols in context","Caution and interpretation"],["Ancient Dream Interpretation: Egypt, Greece, and Beyond","ancient-dream-interpretation",9,"Trace dream records from Egyptian texts to Greek temples and later theories.","Egyptian dream texts","Greek dreams and oracles","Other ancient traditions","From divination to psychology","Reading ancient accounts today"],["Chinese Dream Interpretation and the Dream Dictionary","chinese-dream-interpretation",5,"Explore the history of Chinese dream books and the place of numbers and wordplay.","Chinese dream traditions","Numbers and symbols","Chinese and Western approaches","Other cultural perspectives"]]
const topicsG=['Dream science','Psychology','Dream types','Journaling & practice','Culture & faith']
const journalUrlG=i=>'#guides/'+journalG[i][1]
const topicUrlG=n=>n<0?'#guides':'#guides-topic-'+n
function photoJG(i,hero=false){
 const n=journalG[i][2]
 return '<img class="guidePhoto" src="photos/'+n+'.webp" alt="'+photoAlt[n-1]+'" loading="'+(hero?'eager':'lazy')+'">'
}
function topicsJG(n){
 return '<div class="jTopics" role="navigation" aria-label="Guide topics">'+['All guides',...topicsG].map((t,k)=>'<a href="'+topicUrlG(k-1)+'" '+(n===k-1?'aria-current="true"':'')+'>'+t+'</a>').join('')+'</div>'
}
function cardJG(i){
 const [title,,,sub]=journalG[i]
 return `<a class="jCard" href="${journalUrlG(i)}"><div>${photoJG(i)}</div><div><h3>${title}</h3><p>${sub}</p><span>Read guide →</span></div></a>`
}
function shelfJG(n=-1){
 document.title=(topicsG[n]||'Dream guides')+' · Check My Dreams'
 main.innerHTML=`<div class="journalG"><div class="jCrumb"><a href="#">Home</a> / Dream guides</div><h1>Dream guides</h1><p class="jDeck">Explore why we dream, what we remember and how different cultures read dreams.</p>
 ${topicsJG(n)}
 ${topicsG.map((name,k)=>n!==-1&&k!==n?'':`<section><h2>${name} <small>04</small></h2><div class="jCards">${[0,1,2,3].map(v=>cardJG(k*4+v)).join('')}</div></section>`).join('')}
 ${n<0?'':`<a class="jNext" href="${topicUrlG((n+1)%5)}">Next topic · ${topicsG[(n+1)%5]} →</a>`}</div>`
}
function articleJG(i){
 const [title,slug,img,sub,...heads]=journalG[i],n=Math.floor(i/4)
 const others=[0,1,2,3].map(x=>n*4+x).filter(x=>x!==i)
 const cross=[8,9,10,4,3,14,0,14,1,1,15,18,1,0,7,10,11,11,4,7][i]
 const lines='<div class="jLines" aria-hidden="true"><i></i><i></i><i></i></div>'
 const link=k=>'<a href="'+journalUrlG(k)+'">'+journalG[k][0]+' →</a>'
 const questions=[['What is still being researched?','Where can I read the studies?'],['How do the main theories differ?','How is this approach used today?'],['How does this compare with other dream experiences?','What details are useful to record?'],['What if I only remember a fragment?','How can I track my progress?'],['Which texts describe this tradition?','How do interpretations vary?']][n]
 document.title=title+' · Check My Dreams'
 main.innerHTML=`<article class="journalG jRead"><div class="jCrumb"><a href="#">Home</a> / <a href="#guides">Dream guides</a> / <a href="${topicUrlG(n)}">${topicsG[n]}</a></div>
 <div class="jLayout"><div><h1>${title}</h1><p class="jDeck">${sub}</p>
 <div class="jMeta">Article preview <span>·</span> ${heads.length} sections</div>
 <figure>${photoJG(i,true)}</figure>
 <details class="jToc"><summary>In this guide</summary>${heads.map((h,k)=>`<button onclick="document.getElementById('partG${k}').scrollIntoView({block:'start'})">${k+1}. ${h}</button>`).join('')}</details>
 <div class="jBody">${heads.map((h,k)=>`<section id="partG${k}"><h2>${h}</h2>${lines}${k===0?'<aside>Related reading · '+link(others[0])+'</aside>':''}${k===1&&i===19?'<h3>Common symbols</h3>':''}${k===1?'<ul aria-label="Example list layout"><li>'+lines+'</li><li>'+lines+'</li></ul>':''}</section>`).join('')}
 <section><h2>Frequently asked questions</h2>${questions.map(q=>'<details><summary>'+q+'</summary>'+lines+'</details>').join('')}</section>
 <section><h2>Sources & further reading</h2>${lines}</section></div></div>
 <aside class="jSide"><h2>More in ${topicsG[n]}</h2>${others.slice(1).map(cardJG).join('')}<h2>Across topics</h2>${link(cross)}</aside></div></article>`
}
