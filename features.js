data.push(
['Stars','star stars constellation night','A sky full of stars can make a place feel enormous. Recall whether you were trying to find your way or simply enjoying the view.',['One fell','I traced a shape','The sky went dark'],['Did you have time to make a wish? What came to mind before you could edit it?','Who taught you that constellation? Follow the memory of learning its name.','Did you miss the light or the sense of direction it gave you?'],null,[6,4,2]],
['Mountains','mountain hill peak climb','A summit looks different from the trail below. Think about who set the destination and whether you wanted to reach it.',['I climbed','I reached the top','I turned back'],['Which part of the route required help? Recall who set the pace.','Did the view live up to the climb? What were you hoping to see?','What made the return worthwhile? Think about a limit you were glad to recognize.'],null,[3,4,8]],
['Keys','key keys unlock','A key can be a gift, a responsibility or a puzzle. What did you expect it to open?',['I lost my key','It did not fit','I gave it away'],['Where did you look first? That place might hold a memory of feeling safe.','Was the lock unfamiliar or had your usual key changed? Consider what you expected to stay the same.','Who did you trust with access? Recall whether they accepted it.'],null,[7,5,11]],
['Bridges','bridge crossing cross','On a bridge you can see two places at once. Which side felt more familiar?',['I crossed alone','I stopped halfway','It swayed'],['Who would you have liked to meet on the other side?','What could you see from the middle that neither shore revealed?','Did you trust the railing or reach for someone beside you?'],null,[2,9,3]])
notes.push(['A dream in three colors','Observation','Map the details that catch your eye.'],['Who was in your dream?','Relationships','Look at the role each person played.'],['Give your dream a new ending','Creative exercise','Try two versions of the final scene.'])
articles.push(
['Find a patch of color','Picture a red coat on a crowded train. Write down what first drew your eye and what was nearby.','Compare it with the background','If everyone wore red, the coat might have helped someone blend in. Against a sea of gray it could have made them easy to follow. Add a third color from the edges of the scene.','Make it personal','Try finishing “That shade reminds me of…” before looking up any color symbolism. If you remember no color, compare light and shade instead.'],
['List the roles','In a dream about missing a train, a friend might hold the door while a stranger carries your bag. Write a verb beside each name.','Swap two people','Imagine the stranger holding the door and the friend taking your bag. Does one version feel awkward? Which gesture did you expect from your friend?','Keep the distinction clear','Your dream gives you a scene to think about. It cannot tell you what your friend secretly thinks.'],
['Freeze the last frame','Imagine a boat pulling away while you stand on the dock. Note the last sound you remember.','Write two continuations','In one, call the boat back. In the other, turn around and find a path along the shore. Give each ending one smell, sound or texture.','Compare the choices','Which ending feels like a relief? Make a note of what changed, keeping the invented endings separate from the dream.'])
const tests=['Inside Your Dream','Who Are You in Dreams?','Your Hidden Symbol','How Real Are Your Dreams?','Build Your Dreamscape','The Morning After']
const hintsG=['3 steps','6 scenes','Pick 3','6 ratings','6 choices','7-day recall']
const leadsG=['A feeling and one image are enough to begin.','Follow your instincts through six scenes. Each choice leads into the next.','Keep three things you’d bring back from a dream. Tap again to put one back.','Think of one dream. Rate each sense from absent to as clear as waking life.','Choose six details and watch a little story take shape.','Think back over the last seven days. How often did each detail stay with you?']
const playIcon='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2Q4 1 5 1.6L14 7.3Q15 8 14 8.7L5 14.4Q4 15 4 14Z"/></svg>'
function tiles(){
return '<div class="tiles tests">'+tests.map((t,i)=>`<a href="#test${i}" style="--tone:${['#514378','#305c59','#88482e','#514378','#305c59','#514378'][i]}">
<div class="cover" style="--pos:${i%2?99:1}% ${[.6,50,99.4][Math.floor(i/2)]}%"><span>${['3 steps','6 scenes','Pick 3','6 ratings','Story builder','7 days'][i]}</span></div>
<h3>${t}</h3><strong>${playIcon} Start test</strong></a>`).join('')+'</div>'
}
function surpriseTest(){location.hash='test'+Math.floor(Math.random()*tests.length)}
const bank=[null,
['A door opens in a tree.|Go inside|Study the bark|Call a friend','You can fly for a minute.|Race the wind|Look down|Lift someone up','The train stops early.|Walk ahead|Check the map|Talk to a passenger','A cat brings you a key.|Try every lock|Read its engraving|Look for its owner','A city falls silent.|Sing out loud|Listen closely|Find your group','You discover an island.|Explore inland|Sketch the coast|Build a shared shelter'],
['What catches your eye at dusk?|A silver crescent|A lit doorway|A rippling pond','What lights the corridor?|A round skylight|Light under a door|Reflections from a pool','What do you pocket?|A lunar calendar|A brass key|A sea shell','What moves in the silence?|A cloud across the moon|A turning handle|A spreading ripple','Where do you stop?|A rooftop observatory|A garden gate|A river bend','What stays as you wake?|A pale halo|A closing latch|The pull of a tide'],
['How clear were the edges of objects?','How distinct were the sounds?','Could you feel textures?','How clearly did you sense movement?','How distinct were colors or shades?','Could you sense temperature?'],
['Choose a path.|A mossy trail|A bright alley|A wooden pier','Choose a sound.|Leaves rustling|A distant piano|Waves breaking','Pick a light.|A firefly|A street lamp|Sunrise','Where will you rest?|A treehouse|A rooftop garden|A sailboat','Who appears?|A fox|A violinist|A dolphin'],
['Did you wake with a dream in mind?','Could you name a feeling from it?','Could you place yourself somewhere specific?','Could you recall words someone said?','Could you still picture a scene at lunch?','Could you retell an event by evening?']]
const profiles=[null,
['First moves|Clues|New places','Imagine each scene and pick your first instinct. What part do you play when the rules change?',
'The explorer|You tend to test what the dream allows. The moment you try a lock or race the wind gives the story a new direction. Think of the last time a choice changed the ending.|4',
'The observer|You give a strange detail time to become a clue. Try retracing a scene from the edge of the room to its center. Which small change would give the whole story away?|7',
'The companion|You make room for other people even in an impossible scene. Picture the same adventure alone. Would you still have wanted to reach the same place?|5',
'What if I act differently in real life?|A dream lets you try a role without the usual consequences. You might walk through a mysterious door here and check every lock at home. Read the result as a description of today’s choices.',
'A train stops between stations. Walking ahead changes the plot, checking the map changes what you know, and speaking to a passenger changes who shares the uncertainty. All three responses can help.',
'Rewrite one scene twice. First tell it as you chose it. Then try the action you were least drawn to. Where do the endings diverge?'],
['Light|Objects|Endings','Collect three fragments from the dream. Tap again to put one back.',
'The moon|You chose details that change how a scene looks from a distance. Imagine the light disappearing. What could you still find your way toward?|6',
'The door|Your details often sit at a boundary between places. Imagine finding a familiar room behind the door. Would you be relieved or disappointed?|7',
'Water|You gravitated toward movement, reflections and changing shapes. Imagine the surface becoming still. What would you see beneath it?|2',
'Can a symbol mean something different to me?|Yes. A closed door might mean welcome privacy after a noisy day or a frustrating delay when you are late. Your own association is worth writing down before reading a dictionary entry.',
'Picture moonlight on a flooded doorstep. If the light stayed with you, try describing what it revealed. If the threshold mattered, ask who could enter. If the water stood out, remember whether it was rising.',
'Write three words you associate with your symbol. Cross out the most obvious one. Use the remaining two to give your dream a title.'],
['Sight|Sound & touch|Body','Rate six senses for one recent dream. Leave a sense at zero if it was absent.',
'Soft outlines|You may have a strong sense of what happened with very few sensory details. Start with one object you knew was there. Did you actually see its shape, or simply know its name?|6',
'Selective detail|Some parts of the scene came through more clearly than others. Put the sharpest detail beside the faintest one. Could you hear someone clearly even when you could barely see them?|2',
'Rich sensations|Several parts of the dream felt distinct. Rebuild a few seconds around one sensation. What changed just before you noticed it, and what happened next?|4',
'Does a missing sound lower my score?|Yes. This scale counts the range of details you can describe, so an intensely vivid but silent dream can have a modest total. Read the individual ratings alongside it.',
'You might know you were walking on a beach without seeing the sand. You might also feel every grain underfoot while the entire shore looks blurry. Rate the texture and the view separately.',
'Describe a few seconds without using the names of objects. Try “cold against my palm, with a low hum.” Stop when you run out of details you actually remember.'],
['Path|Atmosphere|Arrival','Pick one option in each row. Keep changing the story until it feels like yours.',
'The hidden forest|A trail winds behind the last house. The farther you walk, the closer the branches lean, until there is just enough room for one traveler. What would you leave to mark the way back?|7',
'The lantern city|A row of windows lights up ahead. Each one opens onto a different hour of the evening. Which window would you knock on, and who do you hope lives there?|5',
'The floating coast|The shoreline moves a little each time you turn around. At low tide a second path appears across the sand. Would you follow it if you had to return by boat?|2',
'What if my choices come from several places?|Keep them together. A piano on an empty pier can be more memorable than a perfectly matched seaside scene. Your choices below the result preserve those unexpected combinations.',
'A treehouse above the sea gives you both shelter and a long view. Move the same treehouse into a crowded square and notice how quickly the feeling of privacy changes.',
'Draw a tiny map with just three marks. Show where you arrived, where you stopped and the place you would visit if you had one more minute.'],
['Waking|Details|Later','Think about the past seven mornings. Choose a count for each detail.',
'Small fragments|You may have a few pieces to work with. Keep a single word or feeling as a complete entry. Tomorrow, see if it brings back a place or a person.|6',
'Familiar scenes|Some pieces stay available while others slip away. Try linking a place to one action in a short sentence, then check later which part you can still recall.|5',
'Detailed recall|You report remembering several kinds of detail. Try writing two versions, one on waking and one at lunch. Compare them before filling any gaps.|2',
'What if I only remember a mood?|Count that for the feeling question. Leave the location and dialogue ratings low if those details are missing. A mood is a useful entry even when you cannot reconstruct a scene.',
'“I was late” gives you the situation. “I was late for a bus at my old school” adds a place. “The driver said my name” adds speech. Each is a different kind of memory.',
'For three mornings, write one line before looking at yesterday’s notes. At lunch, write what remains from memory. Underline only the details that appear in both versions.']]
bank[3]=[bank[3][0],bank[3][4],bank[3][1],bank[3][2],bank[3][3],bank[3][5]]
bank[4].splice(2,0,'What drifts past you?|A fern leaf|A theater ticket|A ribbon of seaweed')
let answers=[],picked=[],test=0,quizPage=0
const fragments=['Silver crescent','Brass key','River bend','Garden gate','Tidal pool','Lunar eclipse','Rain on glass','Moonlit path','Turning latch','Round skylight','Waves','Secret passage']
const motif=[0,1,2,1,2,0,2,0,1,0,2,1]
const senses=['Shape','Color','Sound','Texture','Motion','Temperature']
const memories=['Dream on waking','A feeling','A location','Spoken words','Scene at lunch','Story by evening']
const slots=['Path','Sound','Passing by','Light','Shelter','Visitor']
const bridges=[
 ['Inside, a staircase ends in the sky.','The grain of the wood unfolds into wings.','Your friend calls back from a cloud.'],
 ['You land on a moving train.','Below you, a train roof comes into focus.','You both land in the last carriage.'],
 ['At the end of the tracks, you hear a purr.','A paw print appears on the map.','The passenger opens a wicker basket.'],
 ['The last lock opens onto a busy street.','The engraving spells the name of a city.','The owner leads you into a crowded square.'],
 ['Your echo comes back as a wave.','You hear surf beneath the pavement.','Your friends point to a boat at the curb.']]
function testLinks(active){return decodeLayoutG(active)}
let triedG=false
function missingG(){
 if(test===0){
  if(dreamStep===0)return emotionIndex<0?'Pick a feeling, or choose “Unsure”.':''
  if(dreamStep===1)return picked.length?'':'Pick at least one dream symbol.'
  const names=picked.filter(i=>events[i]==null).map(titleFor)
  return names.length?'Choose a scene for '+names.join(' and ')+'.':''
 }
 if(test===2){
  const n=3-answers.length
  return n?'Pick '+n+(n===3?' ':' more ')+(n===1?'object':'objects')+' to reveal your symbol.':''
 }
 if(test<3)return ''
 const labels=test===3?senses:test===4?slots:memories
 const todo=labels.filter((_,i)=>answers[i]===null)
 if(!todo.length)return ''
 const first=todo[0]
 return (todo.length===1?'One answer left. ':todo.length+' answers left. ')+(test===3?'Rate '+first:test===4?'Choose an option for '+first:'Choose a day count for “'+first+'”')+'.'
}
function noticeG(){
 const msg=triedG?missingG():''
 if(!msg)triedG=false
 return '<aside class="hintG" role="alert" id="hintG" '+(msg?'':'hidden')+'><span>'+msg+'</span><button type="button" onclick="showMissingG()">Show me ↑</button></aside>'
}
function showMissingG(){
 let target=document.querySelector('#studyG .missingG')
 if(!target)return
 if(target.tagName==='DETAILS')target.open=true
 target.scrollIntoView({block:'center',behavior:'instant'})
 target.querySelector('button:enabled')?.focus({preventScroll:true})
}
function flagG(){
 triedG=true
 const note=document.getElementById('hintG')
 note.hidden=false
 note.querySelector('span').textContent=missingG()
 const nodes=document.querySelectorAll('#studyG .facesG,#studyG .foldG,#studyG .sceneG,#studyG .relicG,#studyG .promptG')
 nodes.forEach((el,i)=>el.classList.toggle('missingG',test>=3?answers[i]===null:test===0&&dreamStep===2?events[picked[i]]==null:true))
}
function answer(){
 triedG=false
 quizPage=0
 answers=[[],[],[],Array(6).fill(null),Array(6).fill(null),Array(6).fill(null)][test]
 renderQuiz()
}
function redrawQuiz(focus){
 renderQuiz()
 const panel=document.querySelector('#studyG .dcWork')
 const target=focus?document.getElementById(focus):panel
 ;(target||panel).focus({preventScroll:true})
 if(!focus && (panel.getBoundingClientRect().top<0 || panel.getBoundingClientRect().top>innerHeight*.6))panel.scrollIntoView({block:'start',behavior:'instant'})
}
function act(i,v){
 if(test===1){if(v<0)answers.pop();else if(answers.length<6)answers.push(v);quizPage=answers.length===6?3:0;return redrawQuiz()}
 if(test===2){
 if(answers.includes(i))answers=answers.filter(n=>n!==i)
 else if(answers.length<3)answers.push(i)
 }else answers[i]=v
 redrawQuiz('pick'+i+(test===2?'':'-'+v))
 if(triedG)flagG()
}
function completeG(){return test===2?answers.length===3:answers.every(v=>v!==null)}
function finishQuiz(){
 if(!completeG())return flagG()
 triedG=false;quizPage=3;redrawQuiz()
}
function editQuiz(){if(test===1)answers.pop();quizPage=0;redrawQuiz()}
function worldLine(rows){
 const a=rows.map((r,i)=>answers[i]==null?['a path','a sound','something','a light','a shelter','a visitor'][i]:'<strong>'+r[answers[i]+1].toLowerCase()+'</strong>')
 return `You follow ${a[0]} and hear ${a[1]}. You watch ${a[2]} drift by. Ahead, ${a[3]} marks the way to ${a[4]}. Waiting for you there is ${a[5]}.`
}
const relicPathsG=[
'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
'M14 10a5 5 0 1 0-1-1L3 19v3h4v-3h3v-3l5-5',
'M5 3c18 5-13 11 1 18M11 3c22 7-11 11 7 18',
'M3 21V7m18 14V7M4 10q8-9 16 0v9H4Zm4-2v11m4-13v13m4-11v11',
'M2 15a10 5 0 1 0 20 0a10 5 0 1 0-20 0Zm5 0q2-2 5 0t5 0M12 3v4',
'M19 12a7 7 0 1 1-14 0a7 7 0 1 1 14 0ZM12 1v2m0 18v2M1 12h2m18 0h2M5 5l1 1m12 12 1 1',
'M4 3h16v18H4ZM9 7l-2 4m9-5-2 4m-1 4-2 4',
'M14 5a3 3 0 1 1-4-3q0 4 4 3ZM3 21l8-10h2l8 10M2 11h20',
'M4 3h16v18H4Zm5 8h9v3H9a2 2 0 1 1 0-3M12 16v2',
'M21 12a9 9 0 1 0-18 0a9 9 0 1 0 18 0ZM12 3v18M3 12h18',
'M2 8q3-3 5 0t5 0t5 0t5 0M2 13q3-3 5 0t5 0t5 0t5 0M2 18q3-3 5 0t5 0t5 0t5 0',
'M3 21V10a9 9 0 0 1 18 0v11ZM8 21V11a4 4 0 0 1 8 0v10M8 16h8M8 19h8']
function renderQuiz(){
 const [,,...info]=profiles[test],rows=bank[test].map(x=>x.split('|'))
 const cards=info.slice(0,3).map(x=>x.split('|'))
 const rules=['','Each decision adds one vote to a role. A tie keeps both or all three roles.',
 'Each fragment belongs to the moon, a doorway or water. Two matching fragments give you a leading symbol. Three different themes give you a blend.',
 'Add the six ratings. Scores of 0–20, 21–40 and 41–60 describe increasing sensory detail in this one dream. These are informal ranges.',
 'Each choice contributes one vote for forest, city or coast. The most frequent setting leads. Ties keep all leading places.',
 'Add the six counts. The ranges are 0–14, 15–28 and 29–42. The same morning can count toward several details.'][test]
 const finish=label=>`<div class="dcBar">${noticeG()}<button class="cta" onclick="finishQuiz()">${label} →</button></div>`
 let html=''
 if(quizPage!==3){
 if(test===1){
 const n=answers.length,[q,...opts]=rows[n]
 html=`<div class="taleG"><small>CHAPTER 0${n+1} / 06</small><p>${n?bridges[n-1][answers[n-1]]:'You wake in a clearing. A brass handle turns in the trunk of an oak.'}</p><h2>${q}</h2></div><div class="pathsG">${[0,1,2].map(x=>(x+n)%3).map((v,k)=>`<button onclick="act(0,${v})"><span>${"ABC"[k]}</span>${opts[v]} <span>→</span></button>`).join('')}</div>${n?'<button class="undoG" onclick="act(0,-1)">← Undo last choice</button>':''}`
 }else if(test===2){
 html=`<div class="trayG">${[0,1,2].map(i=>'<span>'+(fragments[answers[i]]||'0'+(i+1))+'</span>').join('')}</div><div class="tilesG relicG">${fragments.map((x,i)=>`<button id="pick${i}" onclick="act(${i})" aria-pressed="${answers.includes(i)}" ${answers.length===3&&!answers.includes(i)?'disabled':''}><svg class="lineG" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.45"><path d="${relicPathsG[i]}"/></svg>${x}</button>`).join('')}</div>`+finish('Reveal my symbol')

 }else{
 const world=test===4, recall=test===5
 const list=rows.map(([q,...options],i)=>{
 const opts=world?options:Array.from({length:recall?8:11},(_,v)=>v)
 return `<div class="promptG" role="group" aria-label="${q}"><div>${test===3?'<strong>'+senses[i]+'</strong> ':''}${q}</div><div class="optionsG">${opts.map((label,v)=>`<button id="pick${i}-${v}" onclick="act(${i},${v})" aria-pressed="${answers[i]===v}" aria-label="${world?label:label+(recall?' days':' out of 10')}">${label}</button>`).join('')}</div></div>`
 }).join('')
 html=(world?'<div class="storyG" aria-live="polite">'+worldLine(rows)+'</div>':recall?'<h2>On how many days?</h2><p>Choose 0 if you can’t recall any.</p>':'<div class="keyG"><span>0 · Absent</span><span>10 · Lifelike</span></div>')+list+finish(world?'Read my story':recall?'Review my week':'See my sensory profile')
 }
 }else{
 const scale=test===3||test===5
 const values=test===2?answers.map(i=>motif[i]):answers
 const total=values.reduce((a,b)=>a+b,0),max=test===5?7:10
 const votes=cards.map((_,i)=>values.filter(v=>v===i).length)
 const leads=scale?[cards[total<=2*max?0:total<=4*max?1:2]]:cards.filter((_,i)=>votes[i]===Math.max(...votes))
 const review=scale?(test===3?senses:memories).map((x,i)=>[x,values[i],max]):cards.map(([x],i)=>[x,votes[i],values.length])
 const summary=test===4?worldLine(rows):test===2?answers.map(i=>fragments[i]+' → '+cards[motif[i]][0]).join(' · '):test===1?rows.map((r,i)=>r[1+answers[i]]).join(' → '):test===5?(total?'Most often remembered: '+memories.filter((_,i)=>values[i]===Math.max(...values)).join(', ')+'.':'You reported no remembered details this week.'):'Your clearest senses: '+(total?senses.filter((x,i)=>values[i]===Math.max(...values)).join(', '):'none stood out')+'.'
 html=`<div class="dcReading"><small>${scale?total+' / '+6*max:leads.length>1?'Your blend':'Your match'}</small><h2>${leads.map(x=>x[0]).join(' + ')}</h2><blockquote>${summary}</blockquote>${leads.map(([x,y,id])=>'<p>'+y+'</p><a class="more" href="#d'+id+'">Explore '+data[id][0]+' →</a>').join('')}<h3>${test===5?'Days per detail':'Your breakdown'}</h3>${review.map(([x,n,m])=>'<div class="vote">'+x+'<meter min="0" max="'+m+'" value="'+n+'"></meter>'+n+' / '+m+'</div>').join('')}<div class="dcBar"><button onclick="editQuiz()">← Edit answers</button><button class="cta" onclick="answer()">Try again</button></div></div>`
 }
 const [q,a]=info[3].split('|'), next=test===5?3:test===3?5:test===4?1:test+1
 document.title=tests[test]+' · Check My Dreams'
 $('testBody').innerHTML=`<section class="decoder"><div class="dcWork playG game${test}G" tabindex="-1">${html}</div>
 <div class="dcText"><section><h2>${['','One scene, three instincts','Three symbols in one scene','A beach you can feel','Mixing landscapes','What counts as a memory?'][test]}</h2><p>${info[4]}</p></section>
 <section><h2>Possible results</h2><p>${rules}</p>${cards.map(([x,y,id])=>`<details><summary>${x}</summary><p>${y}</p><a class="more" href="#d${id}">${data[id][0]} in dreams →</a></details>`).join('')}</section>
 <section><h2>Try this in your journal</h2><p>${info[5]}</p></section><section><h2>${q}</h2><p>${a}</p></section>
 <section><h2>Keep exploring</h2><div class="dcMore"><a href="#test${next}">${tests[next]} →</a><a href="#test0">Inside Your Dream →</a><a href="#dictionary">Browse dream symbols →</a></div></section></div></section>`
}
const $=id=>document.getElementById(id)
let daily,topic,version
const tabs=(ids,current,fn)=>'<div class="choices">'+ids.map(i=>`<button aria-pressed="${i===current}" onclick="${fn}(${i})">${data[i][0]}</button>`).join('')+'</div>'
function today(i){daily=i;let d=data[i];$('daily').innerHTML=art(i)+`<div><small>Today’s dream symbol</small><h2>${d[0]}</h2><p>${d[2]}</p><div class="choices"><a class="cta" href="#d${i}">Explore three scenes →</a><button onclick="today((daily+1+Math.floor(Math.random()*11))%12)">Show another ↻</button></div></div>`}
const readings=[
['The chase puts distance at the center of the dream. You might be thinking about something that feels manageable only while it stays far away.','A bite draws a sharp line between waiting and reacting. What you did immediately afterward can offer a clue about how you handle surprises.','The shed skin gives you a visible trace of change. It might remind you of a role you have recently left behind.'],
['One loose tooth can become a private worry, especially if you keep testing it.','Crumbling teeth can evoke the frustration of trying to hold something together as it changes.','Hiding your smile shifts the focus to being seen. Whose opinion mattered in that room?'],
['Floating can feel restful if you trust the water. If you cannot reach the shore, the same stillness may feel restrictive.','A rising wave gives you time to anticipate an impact. Think of a moment when waiting felt harder than acting.','Water entering a room brings the outside world into a private place. Notice what you tried to protect first.'],
['Slipping can bring a familiar routine into question. What was supposed to hold you up?','Jumping adds a choice to the fall. The dream might be about the instant you committed to something.','A soft landing can turn a frightening descent into a memory of relief.'],
['Taking off might bring a sense of freedom or the urgency of leaving.','Flying close to the ground lets you keep familiar things in sight while changing perspective.','Losing height can turn play into a practical search for safety.']]
function compare(i,j=0){topic=i;version=j;let d=data[i];$('compare').innerHTML=tabs([0,2,4,1,3],i,'compare')+'<div class="feature">'+art(i)+'<div><div class="scene-title"><small>In your dream</small><h3>'+d[0]+'</h3></div>'+options(d[3],j,'changeScene')+'<p>'+readings[i][j]+'</p><p>'+d[4][j]+'</p><a class="more" href="#d'+i+'-s-'+j+'">Explore this scene →</a></div></div>'}
function changeScene(j){compare(topic,j)}
const emotions=['Fear','Calm','Curiosity','Joy','Longing','Surprise','Relief']
function emotion(i){let ids=[[0,1,3,7],[2,6,8,5],[7,10,5,8],[4,2,9,8],[5,11,6,7],[0,8,10,4],[3,9,11,10]][i]
$('emotions').innerHTML=options(emotions,i,'emotion')+'<p>'+['Look for the instant you felt unsafe. Was it the approach of danger or the loss of an exit?','Notice what gave you permission to slow down. Was it the landscape or a sense of familiarity?','Which detail made you move closer when you could have walked away?','Recall whether the joy came from movement, a discovery or a moment you shared.','What felt almost within reach? Look for places that brought back a person or time.','Find the detail that broke the rules of your dream. How quickly did it start to feel ordinary?','What had to end before you could relax? Start with the moment the tension lifted.'][i]+'</p>'+cards(ids,'-'+i)}
const featuredDreams=[0,1,2,3,4,36,30,5,12,13,39,40]
function home(){let now=new Date();main.innerHTML=hero+'<div class=row><h2>Dream symbols</h2><a class=more href="#dictionary">All 48 →</a></div><p class="section-intro">Choose an image you remember to explore what it might mean. A snake chasing you might suggest pressure, while one shedding its skin might bring change to mind.</p>'+cards(featuredDreams)+`<section id="daily" class="feature panel" aria-live="polite"></section><section id="tests" style="scroll-margin-top:22px"><div class="row play-head"><h2>Dream tests</h2><button onclick="surpriseTest()"><svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none" aria-hidden="true"><path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/></svg>Surprise me</button></div><p class="section-intro">Pick a test, answer a few questions and get your result right away.</p>${tiles()}</section><section><h2>Same dream, different meanings</h2><p class="section-intro">Flying low by choice can feel like freedom. Losing height can feel like losing control. Switch scenes below to compare the readings.</p><div id="compare"></div></section><section><h2>Explore by emotion</h2><p class="section-intro">Can’t recall the story? Choose the feeling you woke up with to find dreams that share that mood.</p><div id="emotions"></div></section><section><div class=row><h2>Dream guides</h2><a class=more href="#guides">All guides →</a></div><p class="section-intro">Learn how to capture a dream before it fades, spot recurring details and connect them to your own memories.</p>${guides()}</section><section><h2>Questions about dreams</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`
today(Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)%12);compare(4);emotion(0)}

// The three scene names follow the order of each entry's scene prompts.
const scenes=[
['A snake chasing you','A snake bite','A snake shedding its skin'],
['A loose tooth','Teeth crumbling','Hiding your smile'],
['Floating on water','A rising wave','A flooded room'],
['Slipping and falling','Jumping from a height','Landing after a fall'],
['Taking flight','Flying close to the ground','Losing altitude'],
['Finding a hidden room','Getting locked out','Returning home'],
['The moon following you','A vanishing moon','Two moons'],
['A knock at the door','Finding a key','Walking through a doorway'],
['A shooting star','Tracing a constellation','Stars disappearing'],
['Climbing a mountain','Reaching the summit','Turning back on the trail'],
['Losing your keys','A key that won’t fit','Giving someone a key'],
['Crossing a bridge alone','Stopping halfway across','A swaying bridge']]
const additions=`Dogs|A familiar bark can turn a stranger’s street into home. Listen for who the dog recognized first.|A dog followed me:Were you being escorted or trying to get away?|It barked at a door:Who did you expect on the other side?|I found a lost dog:Did you look for its owner or want to keep it?
Cats|A cat may set the terms of a meeting. Notice who closed the distance.|It sat on my lap:What did you delay doing to let it sleep?|It scratched me:Was there a warning before you reached out?|A cat went missing:Where was its favorite hiding place?
Spiders|The spider and its web tell different stories about patience and surprise.|I walked into a web:What interrupted your usual route?|It crawled on me:Did you freeze or brush it away?|It was weaving:Which part of the pattern held your eye?
Tigers|A barrier can turn danger into a chance to observe power up close.|It watched me:Could you meet its gaze?|It escaped:Who noticed the open gate first?|I touched its fur:What made it feel safe to reach out?
Horses|A ride depends on two sets of intentions. Recall who chose the pace.|I rode bareback:What helped you keep your balance?|It ran away:Did you want to catch it or watch it go?|I fed a horse:How did the animal respond to your hand?
Fish|Water can make a fish easy to see but hard to reach.|I caught a fish:Did you keep it or let it go?|It was out of water:How close was the nearest water?|A school swam past:Could you follow one fish through the crowd?
Butterflies|A brief encounter can make you especially aware of stillness.|It landed on me:Did you hold your breath to keep it there?|It emerged:Which change did you notice first?|I followed it:Where did it draw you away from?
Bears|Distance matters when an animal can feel both protective and intimidating.|A bear approached:Where could you retreat?|I saw cubs:Who seemed to need protecting?|It slept nearby:What were you careful not to disturb?
Wolves|One voice in the distance feels different from a pack at your side.|I heard howling:Did another voice answer?|I joined a pack:How did you know you belonged?|One blocked my way:Which route was left open?
Fire|A flame can gather people together or send them running. Notice when the balance shifted.|I lit a fire:Who shared its warmth?|It spread:What did you move to safety first?|I put it out:Was the quiet afterward welcome?
Rain|The same shower can change from comfort to inconvenience when you step outside.|I got soaked:Did you mind anyone seeing you wet?|I watched from inside:What were you waiting for outside?|The rain stopped:What did you hear in the sudden quiet?
Tornadoes|A distant funnel gives you a moment to decide what matters before it arrives.|I saw one forming:Who believed your warning?|I took shelter:Who else was in the room?|I saw the aftermath:What familiar thing was still standing?
Ocean|An open horizon can offer freedom or make the distance home hard to judge.|I stood on shore:Which direction were you looking?|I drifted offshore:What was your last landmark?|The tide went out:What was revealed on the sand?
Trees|A tree can mark the passage of time in a place you remember.|I climbed a tree:What could you see from above?|A branch broke:What had you trusted to hold your weight?|I planted a tree:Who did you imagine enjoying its shade?
Snow|A fresh snowfall can hide a familiar route while making every new step visible.|I left footprints:Were you happy to leave a trail?|I was snowed in:Which plans could finally wait?|It melted:What reappeared beneath it?
Mother|A familiar voice can bring back an earlier version of yourself.|She called me:Which name did she use?|We argued:What did you wish she understood?|We hugged:Who reached out first?
Father|Notice the age you felt beside him and whether your roles had changed.|He gave advice:Would you follow it today?|We drove together:Who chose the destination?|I helped him:What could you offer that he once gave you?
Babies|Caring for a baby can bring the details of responsibility into focus.|I held a baby:Did someone show you how?|It cried:What did you try first?|It fell asleep:Were you able to rest too?
An ex|Seeing a former partner may recall a period of your own life. It cannot tell you what they feel today.|We met by chance:Which place brought you together?|We reunited:What part of that time did you miss?|We said goodbye:Was there anything left to say?
Friends|A shared joke or gesture can bring back the particular version of you that a friend knows.|An old friend returned:Where did the conversation pick up?|We fell out:Which words changed the mood?|We traveled together:Who made the plans?
Strangers|An unfamiliar face can play a surprisingly familiar role.|Someone helped me:What made you accept their help?|I followed someone:What suggested they knew the way?|They knew my name:Did recognition feel welcome?
Weddings|A ceremony puts private choices in front of an audience. Recall whose reaction you watched.|I got married:What mattered most about the vows?|I missed the ceremony:Which moment did you hope to witness?|I lost the ring:Who helped you look?
Pregnancy|Waiting for a change can feel different in private and in public. A dream cannot establish pregnancy.|I found out:Who did you want to tell first?|I felt a kick:What suddenly felt real?|Someone else was expecting:How did you imagine your role changing?
Death|A dream about loss can feel vivid without predicting an event. Begin with a memory you feel comfortable revisiting.|I attended a funeral:Who stood beside you?|I spoke to someone I lost:Which familiar phrase stayed with you?|I saw my own memorial:What did you hope people would remember?
Being chased|Sometimes the clearest memory is the effort of escaping an unseen pursuer.|I hid:What made the hiding place feel safe?|I could not run:Did you try to call for help?|I turned around:Was the pursuer what you expected?
Running|A finish line gives movement a different meaning from running for pleasure.|I won a race:Whose reaction did you seek?|I ran in slow motion:What seemed to resist each step?|I ran barefoot:How did the ground feel?
Swimming|The effort of each stroke can reveal whether the water felt supportive or demanding.|I swam upstream:What made the effort worthwhile?|I swam underwater:What could you see below the surface?|I reached the shore:Who was waiting there?
Exams|A test can bring back the feeling of being evaluated long after school ends.|I was unprepared:What did everyone else seem to know?|Time ran out:Which answer were you still working on?|I passed:Who did you want to tell?
Being late|A deadline can turn ordinary delays into obstacles. Notice who was waiting.|I overslept:What was your first thought on waking?|I missed a meeting:Whose reaction worried you?|My watch stopped:How did you discover the time?
Getting lost|Losing your bearings can make a familiar place feel new.|I lost my way home:Which landmark was missing?|I wandered a maze:How did you mark where you had been?|I asked for directions:Whose advice did you trust?
Cars|The driver and the passenger may experience the same journey very differently.|The brakes failed:What were you trying to avoid?|I was a passenger:Could you ask the driver to stop?|I lost my car:Where had you expected to find it?
Airplanes|A flight can bring the moment of departure into sharper focus than the destination.|I missed my flight:Was there relief mixed with disappointment?|We took off:What got smaller below you?|We hit turbulence:Who helped you feel steady?
Trains|A fixed track can feel reassuring until you want to change direction.|I boarded the wrong train:When did you realize the mistake?|I waited on a platform:Who were you hoping to see?|I missed my stop:Where did the next stop take you?
Boats|A small boat makes every shift in weather feel personal.|I rowed alone:How did you check your direction?|The boat leaked:Who helped keep it afloat?|We reached a harbor:What made it feel safe to dock?
School|An old classroom can place your present self among people who knew you years ago.|I found my old desk:Who was sitting next to you?|I missed a class:What did you think you had missed?|I became the teacher:What could you teach your younger self?
Money|The value of money in a dream often depends on what it would let you do.|I found cash:Did you wonder who lost it?|I lost my wallet:Which item did you want back most?|I gave money away:What did you hope it would make possible?`
additions.split('\n').forEach(line=>{
const [title,intro,...pairs]=line.split('|'),items=pairs.map(p=>p.split(':'))
data.push([title,'',intro,items.map(p=>p[0]),items.map(p=>p[1]),null,[]])
scenes.push(items.map(p=>p[0]))
})
const shelves={All:data.map((_,i)=>i),Animals:[0,12,13,14,15,16,17,18,19,20],Nature:[2,6,8,9,21,22,23,24,25,26],People:[27,28,29,30,31,32,33,34,35],Everyday:[1,3,4,5,7,10,11,36,37,38,39,40,41,42,43,44,45,46,47]}
const titleFor=i=>i===6?'Moon':data[i][0]
for(const ids of Object.values(shelves).slice(1))ids.forEach((i,k)=>{if(i>=12)data[i][6]=[1,2,3].map(n=>ids[(k+n)%ids.length])})
let shelf=0,page=0,restoreY=0
function browse(s,p,scroll=false){
shelf=s;page=p
const ids=[...Object.values(shelves)[s]].sort((a,b)=>titleFor(a).localeCompare(titleFor(b)))
const count=Math.ceil(ids.length/12)
$('categories').innerHTML=Object.keys(shelves).map((name,i)=>`<button aria-pressed="${s===i}" onclick="browse(${i},0)">${name}</button>`).join('')
$('entries').innerHTML=ids.slice(p*12,p*12+12).map(i=>`<article><a class="symbol" href="#d${i}">${art(i)}<h2>${titleFor(i)} <span>→</span></h2></a><div class="scenes" aria-label="Scenes for ${titleFor(i)}">${scenes[i].map((t,j)=>`<a href="#d${i}-s-${j}">${t}</a>`).join('')}</div></article>`).join('')
$('pages').innerHTML=count>1?Array.from({length:count},(_,i)=>`<button aria-label="Page ${i+1}" aria-current="${i===p?'page':'false'}" onclick="browse(${s},${i},true)">${i+1}</button>`).join(''):''
if(scroll)$('categories').scrollIntoView()
}
const directoryTests=[
 ['Inside Your Dream','M16 16l5 5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M10.5 7v7M7 10.5h7'],
 ['Personality','M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0'],
 ['Symbol quiz','M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z M19 2v5M16.5 4.5h5'],
 ['Dream vividness','M2 12Q12-3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
 ['Dream world','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20M12 2Q3 12 12 22Q21 12 12 2Z'],
 ['Dream recall','M3 5v6h6 M3 11a9 9 0 1 1 2 7 M12 7v5l4 2']
]
function openIndex(){
document.title='Dream dictionary · Check My Dreams'
main.innerHTML=`<div class="directory"><div class="crumb"><a href="#">Home</a> / Dream dictionary</div>
<div class="index-top"><div><h1>Dream dictionary</h1><p>Browse 48 symbols or try a dream test.</p>
<div class="dictTests" aria-label="Dream tests" role="group">${directoryTests.map(([label,path],i)=>`<a href="#test${i}" aria-label="${tests[i]}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-hidden="true"><path d="${path}"/></svg>${label}</a>`).join('')}</div></div>
<div class="folio" aria-hidden="true">${art(6)}${art(7)}${art(4)}</div></div>
<div id="categories" aria-label="Categories" role="group"></div>
<div id="entries" aria-live="polite"></div><div id="pages" role="group" aria-label="Pages"></div>
<div class="other"><h2>Only remember a feeling?</h2><p>Start with a related image and see how the mood changes the reading.</p><a class="more" href="#test0">Inside Your Dream →</a></div>
<h2>Dream guides</h2>${guides()}</div>`
$('entries').addEventListener('click',e=>{if(e.target.closest('a'))restoreY=window.scrollY})
browse(shelf,page)
}

const snakeStories=[
["Being chased by a snake","It chased me","You shut the garden gate and hear the grass rustle behind you. Even with a barrier in place, you keep running.","The telling detail may be when you finally felt safe. If the chase ended only when someone joined you, the dream might bring to mind a situation you would rather face with help."],
["Being bitten by a snake","It bit me","A bite can split the dream into two memories. There’s the flash of contact, then the wait to see what happens next.","If you kept checking your hand for a mark, uncertainty may have been the hardest part. If you called out and nobody came, the silence might be what stayed with you."],
["A snake shedding its skin","It shed its skin","An empty snakeskin can look almost whole, right down to the scales around the eyes. You might linger over it while the snake slips away.","That moment can capture the mixed feelings of leaving a familiar role. You may be ready to move on and still feel attached to what you left behind."],
["Finding a snake in the house","It came inside","A snake under your pillow brings the encounter into a private space. One curled by the front door might leave you wondering how to get past it.","Think about who took charge. If everyone else wanted to keep the snake, the dream may echo a disagreement about what feels comfortable in a shared home."],
["Swimming near a snake","It swam near me","In clear water you can watch the snake turn. In cloudy water a small ripple might be enough to send you swimming for shore.","Notice how much room you needed to feel comfortable. Swimming alongside the snake at an easy pace can suggest a growing ease with something you once approached cautiously."],
["Seeing several snakes","There were many","One snake crosses the path, then another appears beside your foot. Soon you’re checking every patch of grass before taking a step.","That constant scanning may feel familiar if several things need your attention at once. A group moving quietly in the same direction could leave a different impression, especially if you followed along."],
["Killing a snake","I killed it","The room goes quiet. You might feel relief as you put down the shovel, then regret when you see how small the snake was.","Both feelings can belong in the same dream. If you acted to protect someone, consider whether you’ve been weighing the cost of a difficult decision you made quickly."],
["Finding a dead snake","It was already dead","You find a motionless snake on the doorstep and reach for a stick to see whether it will move. Even after you know it’s dead, you step around it.","That extra caution may remind you of an old worry. Sometimes the habit of watching for trouble lasts longer than the situation that first prompted it."]]
const snakeColors=[['Black','A dark shape on a dark floor may be hard to track. A black snake against white sheets is impossible to miss. Which mattered more, concealment or contrast?'],['White','A pale snake might have looked delicate or strangely out of place. Did you want to protect it, or did its unusual appearance make you wary?'],['Green','Among leaves, green helps the snake disappear. In a tiled bathroom it stands out. What made you notice it in the first place?'],['Yellow','Think of the first yellow object you associate with that shade. A warning sign and a childhood raincoat can send your reading in very different directions.'],['Red','Was the red a tiny marking or the entire body? A small flash might have caught your eye long before you realized you were looking at a snake.']]
const snakeFAQ=[
['Is a snake dream a bad sign?','A frightening dream does not predict bad luck. If you woke up shaken, describe the moment that frightened you before looking for a larger meaning.'],
['Does a snake mean someone is betraying me?','A dream cannot establish what another person has done. If the scene reminded you of a real concern, separate what you witnessed while awake from what you imagined in sleep.'],
['What if I liked the snake?','Start there. You may remember the pleasure of holding a pet or the excitement of seeing wildlife. A reading built around danger may have little to offer you.'],
['Does the type of snake matter?','It can if you recognized it. Hearing a rattlesnake before seeing it makes advance warning part of the story. Recognizing a pet by its markings brings a relationship into the picture.'],
['Why do I dream about snakes when I rarely see them?','You may have encountered the image in a story, a conversation or an old memory. Sometimes no obvious source comes to mind. You can still explore what happened without deciding where the image came from.'],
['What if I remember only the snake?','Write down one concrete detail, perhaps its size, texture or position. Leave the rest blank. You can return to that fragment if another detail comes back later.']]
function snakeJump(id){const el=$(id);el.scrollIntoView({block:'start'});el.focus({preventScroll:true})}
function jumpLink(id,label){return `<button type="button" onclick="snakeJump('${id}')">${label}</button>`}
function shade(i){$('shadeText').textContent=snakeColors[i][1];document.querySelectorAll('#shades button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
function snakePage(h){
 idx=0
 document.title='What does it mean to dream about snakes? · Check My Dreams'
 main.innerHTML=`<article class="detailG essayG">
 ${symbolHeadG(0)}
 <div class="essayBodyG">
 <h2>What held your attention?</h2>
 <p>Imagine a snake lying perfectly still on a warm stone. One person watches the light move across its scales. Another keeps an eye on the narrow strip of path between the stone and the fence. Both might wake up and say, “I dreamed about a snake.” Only one of them spent the dream looking for a way past.</p>
 <p>That difference is a good place to begin. A snake can bring caution, curiosity or a sense of change into a dream. What gives the image its particular meaning is often the part of the dream you kept coming back to, even when nothing much happened.</p>
 <blockquote>Try finishing the sentence “I kept noticing…” with the first detail that comes to mind. A sound, a color or the absence of movement is enough.</blockquote>
 <h2>The space between you and the snake</h2>
 <p>Distance can tell you something about how much choice you felt you had. You might have been inches away from the snake and perfectly comfortable because you could step back whenever you wanted. From across a room, the same animal might have felt much too close if it lay between you and the only exit.</p>
 <p>Think about who decided how close you got. If someone else insisted that the snake was harmless, you might remember their voice more clearly than the animal. Perhaps the uncomfortable part was having to defend your own sense of what felt safe.</p>
 <p>That feeling can be familiar in ordinary life. You may like someone very much and still want a little more time before answering a personal question. If that comparison fits, the useful part of the dream may be the pause you wanted to take.</p>
 <h2>When the feeling changes halfway through</h2>
 <p>It can be hard to name a single emotion for an entire dream. A flash of fear might have given way to tenderness when you saw how small the snake was. Or you might have felt quietly fascinated right up to the moment you realized you had lost sight of it.</p>
 <p>In that second version, the snake was easier to live with while you could see it. The uncertainty that followed might remind you of waiting for an answer at work, or of a conversation that ended before you knew where you stood. The connection is worth considering only if you recognize the feeling.</p>
 <h2>Why snakes can bring change to mind</h2>
 <p>A discarded snakeskin holds the shape of an animal that has already moved on. That makes it an evocative image for the quieter part of a transition, when something has ended but its outline is still easy to see.</p>
 <p>Think of reaching for a key to a home you no longer live in, or starting to write a message to someone you used to speak to every day. A familiar habit can linger after your circumstances change. If the dream felt wistful, that small gap between habit and reality may say more to you than the promise of a fresh start.</p>
 <p>Of course, a snake can appear without any sense of transformation at all. If the strongest part of your memory is the pleasure of watching it move, there’s no need to go hunting for an ending in your life.</p>
 <h2>What the image means to you</h2>
 <h3>A memory can change the whole reading</h3>
 <p>Someone who grew up caring for a pet snake might remember the sound of its bedding or the weight of its body resting on a wrist. Someone else may hear a relative’s warning about walking through long grass. For each person, the word “snake” opens a different story.</p>
 <p>Even color depends on context. A dark snake on a dark floor might be difficult to follow. Against white sheets, the same snake might be the only thing you can see. Think about what the color did to the scene before giving it a meaning of its own.</p>
 <h3>Stories you grew up with</h3>
 <p>Family stories, religious imagery and art can all give a snake a familiar role. A useful example is a <a href="https://www.metmuseum.org/art/collection/search/248671">Roman marble pillar at The Met</a>. The museum describes possible links to both healing and the underworld. Even with the object right in front of us, its meaning depends on the surrounding story.</p>
 <p>Was there a story you immediately thought of when you woke up? Perhaps you remember who told it to you and how you felt listening. Those associations can be more personal than anything you’ll find in a dictionary.</p>
 <h2>If the snake keeps returning</h2>
 <p>Write a line about each dream while it’s fresh. Keep one detail that stayed the same and one that changed. Here’s how two entries might look.</p>
 <blockquote>Monday — I shut the door and listened for the scratching to stop.<br><br>Thursday — I opened the door to see where the snake went.</blockquote>
 <p>The door and the snake are still there. What changed was the decision to look. You might notice a similar shift in your own notes, or discover that the dreams have very little in common beyond the animal itself.</p>
 <h2>Questions about snake dreams</h2>
 ${snakeFAQ.filter((_,i)=>[0,1,4,5].includes(i)).map(([q,a])=>`<h3>${q}</h3><p>${a}</p>`).join('')}
 <div class="essayLinksG"><h2>Keep exploring</h2>
 <a href="#guides/types-of-dreams">Explore types of dreams →</a>
 <a href="#guides/dream-journal">Start a dream journal →</a>
 <a href="#dictionary">Browse all 48 dream symbols →</a></div>
 </div></article>`
 scrollTo(0,0)
}

// One editorial reading for each of the three scenes in dictionary order.
const sceneThemes=`distance|consequences|change
uncertainty|loss|visibility
support|anticipation|boundaries
balance|choice|recovery
freedom|perspective|control
discovery|belonging|memory
companionship|direction|surprise
expectation|opportunity|commitment
hope|pattern|uncertainty
effort|achievement|limits
access|change|trust
independence|perspective|stability
companionship|warning|responsibility
stillness|boundaries|absence
interruption|personal space|patience
scrutiny|exposure|trust
balance|freedom|cooperation
choice|belonging|identity
stillness|change|curiosity
distance|protection|restraint
connection|belonging|obstacles
warmth|control|relief
exposure|shelter|quiet
anticipation|protection|survival
choice|distance|discovery
perspective|support|patience
visibility|rest|discovery
memory|recognition|closeness
guidance|direction|care
responsibility|uncertainty|rest
memory|longing|closure
connection|boundaries|cooperation
trust|guidance|recognition
commitment|absence|responsibility
change|anticipation|relationships
remembrance|connection|legacy
safety|effort|courage
recognition|effort|sensation
effort|perspective|rest
expectations|time|recognition
urgency|obligation|time
direction|choice|trust
control|trust|independence
opportunity|distance|stability
direction|anticipation|change
independence|responsibility|safety
belonging|expectations|authority
opportunity|identity|generosity`.split('\n').map(x=>x.split('|'))
const sceneNotes=`The chase puts the space between you and the snake at the center of the dream.|A bite turns a possible threat into something you have to respond to.|The empty skin offers a picture of leaving a familiar role behind.
A tooth that moves each time you touch it can stand for a small uncertainty you keep checking.|Catching fragments in your hand suggests an effort to hold something together while it changes.|Covering your mouth makes the other person’s reaction part of the story.
Floating gives you a rare moment of being supported without effort.|The wait for a wave can echo the suspense before a difficult moment.|Water crossing a threshold can capture the feeling of an outside concern coming home with you.
A slip calls attention to support you took for granted.|A jump puts the decision to let go in your hands.|A landing brings the gap between expected and actual impact into focus.
Taking flight can give a physical shape to the wish for more room.|Low flight lets you change perspective while keeping familiar landmarks close.|Losing altitude shifts the task from exploring to finding a safe landing.
A hidden room can open up a possibility inside a life you thought you knew well.|Being shut out raises a question about who decides where you belong.|Returning home brings your present self into an older routine.
A moon that keeps pace can make a solitary journey feel shared.|Losing the moon removes a point of reference you may have depended on.|Two moons make even the most familiar part of the sky feel open to question.
A knock creates a pause in which you get to decide whether to respond.|Finding a key offers a possibility before you know what it unlocks.|Crossing a threshold shifts your attention from the decision to its consequences.
A falling star gives you only a moment to name a wish.|Joining stars into a pattern can mirror the pleasure of making sense of scattered details.|When the sky goes dark, the path you knew by sight may need another guide.
A climb makes the cost of each step easy to feel.|The summit gives you a chance to compare an achievement with what you hoped it would bring.|Turning around can show how it feels to choose your own limit.
A missing key can bring a dependency into view at the very moment you need access.|A familiar key failing suggests that the terms of entry may have changed.|Handing over a key puts trust into a small, concrete gesture.
Crossing alone highlights a transition you have to make at your own pace.|The middle of a bridge gives you a view of both what you left and what lies ahead.|A moving bridge asks you to balance while the ground itself changes.
Being followed by a dog can feel like companionship or an obligation you never agreed to.|The dog notices something before you do, giving you a chance to decide whether to trust its warning.|Finding a lost dog brings care and responsibility into the same moment.
A cat settling on your lap can turn an interruption into time you are willing to give.|A scratch can mark the instant a friendly approach went too far.|Looking for a missing cat draws attention to the routines that made its presence familiar.
An unseen web can make an ordinary route unexpectedly difficult.|The closeness of a spider on your skin makes personal space the central detail.|Watching a web take shape brings the value of slow, repeated work into view.
Being watched by a tiger can make the act of keeping still feel demanding.|An open enclosure changes the distance that once made observation comfortable.|Touching a powerful animal invites a reading about trust earned at close range.
Riding without a saddle makes your balance depend on another creature’s rhythm.|A horse breaking away can express a wish for freedom on either side of the reins.|Feeding a horse offers a moment of cooperation without asking it to carry you.
Catching a fish turns a long wait into a decision about what to keep.|A stranded fish makes a poor fit between a creature and its surroundings immediately visible.|A moving school can bring out the tension between belonging and being noticed.
A butterfly landing on you rewards stillness rather than pursuit.|Seeing wings unfold draws attention to the vulnerable part of a change.|Following the butterfly lets a small attraction redirect your plans.
A bear approaching narrows the time you have to decide how much space you need.|Cubs in the scene can move your attention from your own safety to someone else’s.|A sleeping bear can evoke the effort of keeping a delicate peace.
A distant howl leaves room to imagine who might answer.|Moving with a pack gives belonging a rhythm you can feel.|A wolf in the path makes an alternative route worth considering.
Lighting a fire gives you a part in creating warmth for others.|A spreading fire can capture how quickly something you started can exceed your control.|Putting out a fire leaves you with the quiet that follows urgent work.
Being soaked can bring a private discomfort into public view.|A window lets you watch a disturbance from a sheltered place.|The end of the rain can reveal sounds you had stopped noticing.
Watching a funnel form puts the emphasis on anticipation and warning.|Taking shelter makes the people who gather around you especially important.|Looking over the aftermath shifts your attention to what endured.
The shore marks a place where you can still choose whether to enter.|Drifting away can make a familiar point of safety look smaller with every moment.|A retreating tide can expose details that were hidden in plain sight.
Climbing changes what you can see without taking you far from your roots.|A broken branch can draw attention to the reliability of something you leaned on.|Planting a tree asks you to imagine a future beyond the work of today.
Footprints make a private journey visible to anyone who follows.|Being snowed in can turn a canceled plan into an unexpected pause.|A thaw can bring an unfinished task back into view.
The name your mother uses can bring an earlier age back into the room.|An argument may give voice to something you wanted understood on your own terms.|A hug puts the need for closeness into a gesture that needs no explanation.
Advice in a familiar voice can bring an old rule into a present decision.|Sharing a car can show how direction was negotiated between you.|Helping a parent reverses a familiar direction of care.
Holding a baby puts something delicate directly in your care.|A cry can bring up the pressure to understand a need without words.|A sleeping baby leaves a quiet moment to notice your own needs.
A chance meeting can bring back the person you were during that relationship.|A reunion may recall a quality of life you miss, even if the relationship is over.|Saying goodbye can give an unfinished conversation a possible ending.
An old friend can reconnect you with an interest you once shared.|A disagreement may reveal which part of the friendship you most want to protect.|Traveling together shows how easily two people can share a direction.
Accepting help from a stranger brings trust into a moment of uncertainty.|Following a stranger hands the choice of direction to someone unfamiliar.|Hearing your name from an unknown person can make recognition feel unexpectedly intimate.
Making vows puts a private commitment into words others can hear.|Missing a ceremony may touch on the wish to be present for another person’s turning point.|Losing a ring can bring the weight of a promise into a very small object.
Learning of a pregnancy in a dream can bring the prospect of change suddenly close.|A kick turns an abstract possibility into a sensation you can feel.|Someone else’s news may invite you to imagine a new role in their life.
A funeral scene can draw together memories of the person and the people around them.|Hearing a lost voice again may bring a familiar relationship briefly into the present.|A memorial for yourself can put the question of how you hope to be remembered into words.
Hiding creates a small space where being unnoticed may feel valuable.|Trying to run without moving can echo effort that seems to get you nowhere.|Turning around replaces an imagined threat with a chance to see it clearly.
Winning may bring the wish for recognition into focus.|Moving in slow motion can capture a mismatch between urgency and progress.|Running barefoot puts you in direct contact with every change in the ground.
Swimming upstream makes the cost of holding your course unusually clear.|Going underwater exchanges familiar sounds for a different view.|Reaching shore marks the moment effort can give way to rest.
An exam you never prepared for can bring up expectations you only discovered at the last minute.|Running out of time can leave you measuring yourself against what remained unfinished.|Passing can give a long period of uncertainty a definite ending.
Oversleeping can turn a moment of rest into a sudden demand to catch up.|A missed meeting puts another person’s expectations at the center of the delay.|A stopped watch removes the tool you trusted to keep pace.
Losing the way home can make a once reliable landmark feel strangely unfamiliar.|A maze offers repeated choices with little information about their consequences.|Asking directions marks the moment you decide to share responsibility for finding the way.
Brakes that fail can evoke a situation moving faster than you intended.|Riding as a passenger gives someone else control over the pace.|A missing car interrupts the independence you expected to have.
A missed flight can close one possibility while unexpectedly freeing up time.|Takeoff creates distance from a place that filled your view moments earlier.|Turbulence can highlight the people or routines you turn to when you cannot steer.
Boarding the wrong train can bring a gradual change of direction suddenly to your attention.|A platform gives waiting a particular place and a possible end.|Passing your stop can turn an ordinary journey into a need to improvise.
Rowing alone puts the pace of the journey in your hands.|A leak can bring a small persistent demand into an otherwise peaceful trip.|A harbor offers a chance to put down the work of staying on course.
An old desk can return you to the social world of a particular classroom.|Missing a lesson can bring back the worry that others know something you missed.|Teaching lets you return to an old setting with a different kind of authority.
Found money can make a previously unavailable choice feel possible.|A lost wallet can mean losing access to more than cash, including proof of who you are.|Giving money away can express what you want your resources to make possible.`.split('\n').map(row=>row.split('|'))
let dreamStep,events,emotionIndex
const moodClues=['Fear puts safety first. What could have made you feel protected in that instant?','Calm can mean you felt safe enough to stay. What allowed you to take your time?','Curiosity makes the unknown something to approach. What would you have looked at next?','Joy draws attention to what you would happily experience again. Which second would you replay?','Longing points to a distance between what you had and what you wanted. What seemed just out of reach?','Surprise marks a break in your expectations. What did you think would happen instead?','Relief often comes with a change in what seems possible. What did you no longer have to prepare for?']
let dreamGroup=0
const dreamGroups=[
['People & life',[1,3,4,36,30,29,27,28,31,32,33,34,35,37,39,40]],
['Animals & nature',[0,12,13,14,15,16,17,18,19,20,21,22,23,26,6,8]],
['Places & travel',[5,2,24,9,25,7,10,11,38,41,42,43,44,45,46,47]]
]
function dreamTrail(step,names=['Symbols','Scenes','Feeling']){
return '<ol class="dreamTrail" aria-label="Test progress">'+names.map((name,i)=>`<li class="${i<step?'done':i===step?'now':'later'}" ${i===step?'aria-current="step"':''}><span>${i<step?'✓':i+1}</span>${name}</li>`).join('')+'</ol>'
}
function decode(){dreamGroup=0;events={};emotionIndex=-1;drawDream(0)}
function dreamPick(i){
if(picked.includes(i)){picked=picked.filter(n=>n!==i);delete events[i]}
else if(picked.length<2)picked.push(i)
else return
drawDream(1,true)
}
function readyG(step){return [emotionIndex>=0,picked.length>0,picked.length>0&&picked.every(i=>events[i]!=null)][step]}
function dreamNext(){if(!readyG(dreamStep))return flagG();drawDream(dreamStep+1)}
function drawDream(step,stay=false){
const switchingG=!stay && !!document.querySelector('#studyG .dcWork')
dreamStep=step
document.title='Inside Your Dream · Check My Dreams'
if(!stay)triedG=false
let html=''

if(step===1){
 const open=stay?Array.from(document.querySelectorAll('.foldG[open]'),el=>+el.dataset.group):[dreamGroup]
 html=`<h2>What was in your dream?</h2><p>Pick one or two symbols from any category.</p>
 ${dreamGroups.map(([name,ids],k)=>`<details class="foldG" data-group="${k}" ${open.includes(k)?'open':''}><summary>${name}<small>${ids.length}</small></summary><div class="tilesG">${ids.map(i=>`<button aria-pressed="${picked.includes(i)}" ${picked.length===2&&!picked.includes(i)?'disabled':''} onclick="dreamGroup=${k};dreamPick(${i})">${painting(i)}${titleFor(i)}</button>`).join('')}</div></details>`).join('')}`
}
if(step===2)html=`<h2>What happened?</h2><p>Pick one scene for each symbol. It’s fine to leave it unknown.</p>${picked.map(i=>`<div class="sceneG"><h3>${painting(i)}${titleFor(i)}</h3>${[...scenes[i],'I don’t remember what happened'].map((s,j)=>`<button aria-pressed="${events[i]===j}" onclick="events[${i}]=${j};drawDream(2,true)">${s}</button>`).join('')}</div>`).join('')}`
if(step===0)html=`<h2>How did you wake up feeling?</h2><p>Go with your first impression. Unsure is fine.</p><div class="facesG">${[...mood,'Unsure'].map((m,j)=>`<button aria-pressed="${j===emotionIndex}" onclick="emotionIndex=${j};drawDream(0,true)"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="${['M7 8l3-2m4 0 3 2M9 10v1m6-1v1M9 17q3-5 6 0','M6 10q2 2 4 0m4 0q2 2 4 0M10 15q2 2 4 0','M7 8l3-1m4 2h3M9 11v1m6-1v1m-5 4 4-1','M6 10q2-4 4 0m4 0q2-4 4 0M7 14h10q-5 8-10 0','M7 10l3-2m4 0 3 2M9 12h.1m6 0h.1M9 17q3-3 6 0','M8 9v1m8-1v1M10 16a2 3 0 1 0 4 0a2 3 0 1 0-4 0','M6 9q2 3 4 0m4 0q2 3 4 0M8 14q4 5 8 0','M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3h.1'][j]}"/></svg>${m}</button>`).join('')}</div>`
if(step===3)html=dreamReading()
const focus=stay?document.activeElement?.getAttribute('onclick'):null
$('testBody').innerHTML=`<section class="decoder"><div class="dcWork ${step===3?'finished':''}">${step===3?'':`<div class="meterG"><progress value="${step+1}" max="3" aria-label="Step"></progress>${step+1} / 3</div>`}${html}
${step===3?'':`<div class="dcBar">${step===1?`<div aria-live="polite">${picked.length?picked.map(i=>`<button aria-label="Remove ${titleFor(i)}" onclick="dreamPick(${i})">${titleFor(i)} ×</button>`).join(''):'0 of 2 selected'}</div>`:''}${step?`<button onclick="drawDream(${step-1})">← Back</button>`:''}${noticeG()}<button class="cta" onclick="dreamNext()">${['Continue','Continue','See my reading'][step]} →</button></div>`}
</div>${decodeNotesG(step)}</section>`
if(triedG)flagG()
if(switchingG){
 const panel=document.querySelector('#studyG .dcWork')
 const top=panel.getBoundingClientRect().top
 if(top<0||top>innerHeight*.55)panel.scrollIntoView({block:'start',behavior:'instant'})
}
if(focus)Array.from(main.querySelectorAll('button')).find(b=>b.getAttribute('onclick')===focus)?.focus({preventScroll:true})
}
function dreamReading(){
let [i,j]=picked,m=[...mood,'Unsure'][emotionIndex],pair=j!==undefined
let a=events[i],b=events[j]
const link=n=>'#d'+n+(events[n]===3?'':'-'+(emotionIndex===7?'s':emotionIndex)+'-'+events[n])
const clue=emotionIndex===7?'Leave the feeling open. Try recalling a sound or a movement before naming an emotion.':moodClues[emotionIndex]
const lines=picked.map(n=>`<div class="dcLine">${painting(n)}<div><small>${titleFor(n)}${events[n]===3?'':' · '+sceneThemes[n][events[n]]}</small><h3>${events[n]===3?'What stood out':scenes[n][events[n]]}</h3><p>${events[n]===3?data[n][2]:sceneNotes[n][events[n]]}</p>${events[n]===3?'':'<p>'+data[n][2]+'</p>'}${n!==i&&events[n]!==3?'<p>'+data[n][4][events[n]]+'</p>':''}<a class="more" href="${link(n)}">Explore ${titleFor(n).toLowerCase()} →</a></div></div>`).join('')
const prompt=a===3?'':data[i][4][a]
const theme=(n,k)=>k===3?'memory':sceneThemes[n][k]
let joint=''
if(pair){
const t=theme(i,a),u=theme(j,b)
joint=`<h3>Reading the two symbols together</h3><p>${[i,j].includes(0)&&[i,j].includes(5)?'A house gives the snake a very personal setting. If you moved the encounter outdoors, would it feel less like an intrusion?':[i,j].includes(0)&&[i,j].includes(2)?'Think about the order of the two images. Did the water change how close you felt to the snake, or did the snake change how safe the water seemed?':t===u?'Both images invite you to think about '+t+'. Were you in the same position both times, or did your role change?':'Try reading these scenes as a shift from '+t+' to '+u+'. Which image came closest to the feeling you remember?'} </p>`
}
return `<div class="dcReading"><small>Your reading · ${m}</small><h2>${picked.map(titleFor).join(' & ')}</h2><p class="recapG">${emotionIndex===7?'The feeling is hard to name.':'You woke up feeling '+m.toLowerCase()+'.'} ${picked.every(n=>events[n]===3)?'You remember the images more clearly than what happened next.':'What stayed with you most was '+picked.filter(n=>events[n]!==3).map(n=>'“'+scenes[n][events[n]]+'”').join(' and ')+'.'}</p>${lines}${joint}<h3>${emotionIndex===7?'A detail to revisit':'Feeling '+m.toLowerCase()}</h3><p>${clue}</p><p>${feelingExamples[emotionIndex]}</p><blockquote>${a===3?'If you drew the image from memory, which detail would you draw first?':prompt}</blockquote></div><div class="dcActions"><button onclick="drawDream(2)">Edit answers</button><button class="cta" onclick="picked=[];decode()">Start again</button><a class="more" href="#tests">More tests →</a></div>`
}

const feelingExamples=[
'Try locating the first moment of fear. If it came before anything happened, the wait may be the part worth exploring. If it came afterward, think about the consequence you expected.',
'Look for the ordinary detail in an extraordinary scene. Perhaps you knew the route, recognized a voice, or felt sure you could leave. That detail may explain why the dream felt manageable.',
'Think about where you directed your attention when you had a choice. The thing you went back to inspect might tell you more than the surprise that first caught your eye.',
'Separate the pleasure of what happened from the pleasure of who was there. Imagine the same moment alone. What still feels worth keeping?',
'Try completing the sentence “For a moment I had … again.” The missing words might describe a familiar routine, a place, or the way you felt about yourself at the time.',
'Describe what you expected in one sentence and what happened in another. Listen for the word that changed. That difference gives you a precise detail to explore.',
'Work backward from the moment you could breathe easily. A worry ending and someone arriving to help can both bring relief, but they suggest different things about what you needed.',
'Try retelling the scene in the present tense. If a feeling comes back, add it in your own words. If several feelings fit, keep them together rather than choosing one just to finish.'
]
const dcCases=[
['Being chased','“I kept running even after I couldn’t hear the footsteps.”','The person running has no proof the chase is still happening. That detail leaves room for two readings. Perhaps the path ahead feels unsafe, or perhaps slowing down feels like the bigger risk. Imagine a friend opening a door along the route. Would you go inside or keep running?','If you remember turning around, start there. Choosing to look can be a small moment of control in a dream that otherwise felt out of your hands.',36],
['Teeth falling out','“A tooth fell into my hand just before I had to speak.”','The audience changes this scene. If your first thought was how you would sound, the dream may bring up a moment when you wanted to be understood. If you kept checking the gap with your tongue, the physical sensation may be the part that stayed with you.','Try moving the scene to an empty room. If losing the tooth feels just as upsetting there, an explanation about embarrassment may not be a good fit.',1],
['Flying','“I was flying low enough to touch the roofs of the houses.”','Choosing to skim the rooftops can let you keep a familiar place close while seeing it from a fresh angle. Trying to climb and finding that you cannot get any higher tells a different story about effort and control.','One useful detail is where you looked. Were you watching the streets below because you wanted to recognize them, or looking for somewhere safe to land?',4],
['Water & houses','“The kitchen was filling with water. I carried out one box of letters.”','A flooded kitchen interrupts an ordinary routine. The letters add a second question. Why did those particular belongings matter when there was so little time? If you remember whose handwriting you saw, the dream might lead you toward a specific relationship.','Now imagine the letters were already safe. Would you still be rushing? That comparison helps separate the fear of the rising water from the fear of losing something irreplaceable.',2]
]
const dcQuestions=[
['Can I use this if I only remember one thing?','Yes. Pick the one symbol you remember and continue. In the next step, choose “I don’t remember what happened.” You’ll get a reading about that symbol without inventing a scene.'],
['What if my dream had more than two symbols?','Start with the moment that changed the story. In a dream about a train, a dog and a school, you might choose the dog and the train if the turning point was leaving the dog behind. Try the school separately if it brings back another memory.'],
['What if I felt two things at once?','Pick the feeling that was strongest during the dream. After reading your result, use Edit answers to try the feeling you woke up with. Keep both readings if each describes a different moment.'],
['What if I can’t find my symbol?','Browse the three categories above. Your first choice stays selected when you switch categories. If nothing fits, you can explore a related action, such as getting lost, or use the dream journal exercise below. There is no need to force a match.'],
['How is the reading written?','Each scene has a short, prewritten interpretation. Your selections determine which passages appear, which themes are compared and which reflection prompts you see. The test runs in your browser and does not send your answers to an AI service.'],
['Does a recurring dream mean something will happen?','A repeated dream cannot tell you what will happen next. Compare two nights instead. Write down what stayed the same, what changed and whether you made a different choice the second time.']
]
function readingRoom(step){

return `<div class="dcText">
<section><h2>${step===3?'Another way to read a dream':'What does a dream reading look like?'}</h2>
<p>Try these short examples. Each starts with a dream fragment and shows how one detail can change its meaning.</p>

${dcCases.map(([name,story,a,b,id],k)=>`<details ${k===0?'open':''}><summary>${name}</summary><blockquote>${story}</blockquote><p>${a}</p><p>${b}</p><a class="more" href="#d${id}">Explore ${titleFor(id).toLowerCase()} →</a></details>`).join('')}</section>
<section><h2>Three clues to look for</h2>
<h3>What did you notice first?</h3><p>Suppose you remember your old school, an empty hallway and a locked door. You could look up all three, but start with the detail you would tell a friend first. If you immediately mention the door, what mattered may have been the feeling of being kept out.</p>
<h3>What did you do next?</h3><p>“There was a door” gives you a setting. “I knocked and waited” adds an expectation. “I walked away before anyone answered” adds a choice. Those small verbs help you decide which interpretation deserves a closer look.</p>
<h3>When did the feeling change?</h3><p>A dream can begin with excitement and end with relief. Try to remember the instant between them. Maybe you finally found the room and realized you no longer had to take the exam. The shift can be more revealing than either feeling on its own.</p>
</section>
<section><h2>A one-minute dream journal</h2><p>Write three lines in your own notes while the details are fresh. Keep the first two lines close to what happened. Save your interpretation for the last one.</p>
<ol><li><b>The scene.</b> I was sitting on the last train home.</li><li><b>The turning point.</b> The doors opened at a station I didn’t recognize, and I felt relieved.</li><li><b>My association.</b> Yesterday I wished I could take a different route for a while.</li></ol>
<p>Read the three lines together. Does “missing my stop” still sound like the right title? In this example, “a welcome detour” might capture the feeling better.</p>
<a class="more" href="#guides/dream-journal">How to record a dream before it fades →</a></section>
<section><h2>Questions about this test</h2>${dcQuestions.map(([q,r])=>`<details><summary>${q}</summary><p>${r}</p></details>`).join('')}</section>
<section><h2>Keep exploring</h2><div class="dcMore"><a href="#dictionary">Browse all 48 dream symbols →</a><a href="#guides/types-of-dreams">Explore types of dreams →</a><a href="#test3">Test how vivid your dreams are →</a><a href="#test5">Explore your dream recall →</a></div></section>
</div>`
}


articles[0]=['Start with a verb','“A snake” leaves a lot open. “I waited for a snake to cross the path” gives you a choice to explore. Write down what you did before looking up a symbol. You might have stepped back, called for help or simply stood still. Each verb gives the same image a different story.',
'Change one detail','Imagine waiting for the same snake with a friend beside you. If that changes the feeling, being alone may matter more to you than the animal. Now put the friend aside and imagine the snake disappearing. Which change makes the bigger difference?',
'Keep your own associations','Someone who keeps snakes may remember feeding a pet. Another person might remember a warning heard on a hike. Ask which memory came first, even if it seems mundane. A recent walk on a warm afternoon might be the whole connection.']
const guideInfo=[
['A snake crosses your path. See how your reaction can change the way you read the dream.','“I waited until the path was clear. I was surprised by how patient I felt.”','Finish this sentence twice. “I chose to ___ because ___.” Keep both explanations if they feel equally possible.',0,0,4],
['When only the last few seconds remain, use three short lines to hold on to the image, your action and the feeling that came with it.','“A glove under a bridge. I reached down. Relief.”','Write the last image on one line, your action on the next and the feeling on the third. Leave a line empty if you need to.',5,2,2],
['Two dreams can share a setting and still tell different stories. Look for the moment where your actions begin to change.','“Last time the door was locked. This time I stopped before I reached it.”','Give each version a title using the same noun and a different verb. Which title feels closer to the dream you remember best?',0,7,5],
['Follow a single shade through a dream and notice how the colors around it change what stands out.','“The red coat was the only thing moving in the gray carriage. A thin blue scarf trailed behind.”','Give three colors a job. Which one drew your attention, which one filled the background and which one did you almost miss?',3,6,1],
['A familiar face can play an unfamiliar role. Revisit one encounter by looking at who helped, who watched and who made a decision.','“Maya held the train door. A stranger picked up my bag. I waited for someone to tell me to get on.”','Remove every name from your note. Read it again using only the actions. Who had the most influence over what happened next?',1,5,0],
['Turn a memory into a writing exercise. Begin with the same last image, then follow two different choices to see how the mood changes.','“I heard the engine fade. The wet rope slipped through my hands.”','Keep the original ending at the top of the page. Below it, write one ending where you stay and one where you leave. Give each version a title.',4,2,3]]

const guideTitles=["How to Interpret Your Dreams: A Practical Guide", "Dream Symbols Dictionary A-Z", "Teeth Falling Out Dream Meaning", "Falling Dreams Meaning", "Being Chased Dreams Meaning", "Flying Dreams Meaning", "Snake Dreams Meaning", "Water & Ocean Dreams Meaning", "House Dreams Meaning (Rooms & Fire)", "Death & Dead Person Dreams", "Pregnancy & Baby Dreams", "Ex, Cheating & Relationship Dreams", "Money Dreams Meaning", "Hair Dreams Meaning", "Recurring Dreams: Causes & Meaning", "Nightmares: Why They Happen", "Lucid Dreaming Guide", "Dream Journal Guide", "Biblical Dream Interpretation Guide", "Spiritual Meaning of Dreams", "Islamic Dream Interpretation Guide", "Why Do I Keep Dreaming About...?", "Psychology of Dreams: Freud vs Jung", "AI Dream Interpretation: How It Works"]
const guideDrafts=[["2", "7", "Look up the image you remember, then follow the action.", "I held a key but walked past the door.", "Start with a noun", "Look under Keys if the weight in your hand stayed with you. Choose Doors if you remember deciding whether to enter.", "Follow a second clue", "Compare the two entries and notice which one brings back a specific moment.", "Write one sentence linking the two images."], ["3", "1", "Compare a loose tooth, crumbling teeth and a new tooth growing in.", "I hid the tooth in my hand before anyone could see it.", "Who notices first?", "Testing a tooth in private puts the focus on uncertainty. Covering your mouth in company adds a question about being seen.", "Notice the next moment", "A replacement tooth changes the ending. Did it bring relief or did you worry it would fall out too?", "Retell the scene without the audience."], ["4", "3", "Trace a fall from the first missed step to the landing.", "The stairs ended one step too soon.", "Find the starting point", "Missing a familiar step can feel different from standing at a cliff edge. Which part of the surface surprised you?", "Look at the landing", "A slow descent into water gives you time to react. A sudden cut to waking leaves the ending open.", "Draw the path of your fall."], ["5", "36", "Compare running, hiding and turning around.", "I stopped running when I heard my own name.", "Listen behind you", "Footsteps alone leave the pursuer unknown. A familiar voice can change what you expect will happen if you stop.", "Find the destination", "Running toward a house gives you a goal. Running past it suggests another question. Why did it feel unsafe to go in?", "Name the first place you could have stopped."], ["6", "4", "Explore the difference between steering and drifting.", "I could rise but could not turn left.", "Check the controls", "Being able to take off and choosing where to land are separate parts of the experience. Which felt effortless?", "Look below", "Flying above a familiar street may give you a new view of home. Escaping over a wall puts the obstacle at the center.", "Describe what you hoped to reach."], ["7", "0", "Read the distance between you and a snake before focusing on its color.", "A green snake lay across the only sunny step.", "Map the encounter", "A snake blocking a path asks you to make a decision. One moving away may leave you free to watch.", "Watch the response", "After a bite, reaching for help and checking the wound alone tell different stories about what mattered next.", "Describe how the distance changed."], ["8", "24", "Follow the water from a slow leak to a rising tide.", "I watched the tide erase our footprints.", "Locate the edge", "A leak crosses a boundary indoors. Waves on a beach may belong exactly where they are. When did the water feel out of place?", "Check your footing", "Standing on shore, swimming and reaching dry land offer different degrees of control over the scene.", "Mark the highest point the water reached."], ["9", "5", "Explore familiar rooms, hidden doors and a house on fire.", "I went back into the kitchen for a photograph.", "Start with the floor plan", "A new room in a childhood home can surprise you precisely because you know the layout so well.", "Follow what you save", "In a fire scene the object you rescue may tell you more about your priorities than the flames.", "Sketch the room that changed most."], ["10", "35", "Reflect on a visit from someone you miss.", "We sat at the table and said nothing.", "Keep the ordinary details", "The sound of a cup touching a saucer can matter as much as a conversation. There is no need to invent a message.", "Separate the moments", "Feeling comfort during the visit and sadness on waking can both be part of the same memory.", "Write one detail you would like to keep."], ["11", "29", "Compare waiting for a birth with caring for a baby.", "Everyone was celebrating while I looked for a blanket.", "Notice the timing", "Waiting, giving birth and holding a child place you at different points in a story about responsibility.", "Follow the task", "Looking for a blanket puts care at the center. A dream alone cannot confirm a pregnancy.", "Name the help you wanted in that moment."], ["12", "30", "Separate an old relationship memory from a present concern.", "My ex was at the station, but I was looking for my ticket.", "Look beyond the face", "A former partner can bring back an entire period of life. Which place or routine belongs to that time?", "Question the conclusion", "A dream about cheating cannot establish what another person has done. Describe the feeling before drawing conclusions.", "Retell the scene with a stranger in that role."], ["13", "47", "Compare finding, receiving and losing money.", "I found an envelope and tried to return it.", "Ask who owns it", "Finding cash can turn into a question of responsibility as soon as a name appears on the envelope.", "Notice the exchange", "A gift may feel generous or leave you wondering what you owe. Who set the terms?", "Write the first thing you wanted to do with the money."], ["14", "1", "Explore hair falling out, growing or being cut.", "I asked for a trim and watched a braid fall.", "Who chose the change?", "Cutting your own hair may feel deliberate. An unexpected change in the mirror gives you less time to decide.", "Check the reaction", "Relief, embarrassment and curiosity can point to very different readings of the same haircut.", "Describe your reaction before looking at anyone else."], ["16", "36", "Look for a moment when a familiar scene became frightening.", "The house went quiet just before I heard the latch.", "Find the turning point", "A sound, a missing person or a sudden change in light can turn an ordinary room into a threatening place.", "Consider the context", "A stressful day or a frightening story may offer a connection. One dream cannot tell you its exact cause.", "If comfortable, name one detail that would make the room feel safer."], ["17", "4", "Distinguish knowing you are dreaming from controlling the scene.", "I knew it was a dream, but the train still left.", "Find the realization", "An impossible timetable is a clue. The moment you think \u201cI am dreaming\u201d is the moment of awareness.", "Separate control", "Knowing you are dreaming does not guarantee you can change what happens. Record any changes separately.", "Write what you knew and what you could change on separate lines."], ["19", "8", "Read a biblical dream in its narrative context.", "I saw stars above a field and thought of Joseph.", "Start with the passage", "In Genesis 37, read Joseph\u2019s account alongside the reactions of his family. Notice who hears the dream and what they say.", "Keep the contexts separate", "Your own field or stars may bring up another association. A shared image alone does not give both stories the same meaning.", "Make two columns for details from the passage and your own dream."], ["20", "6", "Explore a personal spiritual reading without assuming a prediction.", "The moon over the lake reminded me of evening prayer.", "Name your connection", "Start with the memory, ritual or belief the scene brings to mind. Another person may associate that light with a journey home.", "Leave room for doubt", "A moment can feel meaningful without making a claim about what happens tomorrow.", "Write what the scene invites you to reflect on today."], ["21", "8", "Explore dream narratives in Islam through a close reading of Surah Yusuf.", "A night sky brought the story of Yusuf to mind.", "Read the exchange", "Read Qur\u2019an 12:4\u20135 together. Notice how the account of the dream leads into a conversation between a son and his father.", "Respect the setting", "Keep that exchange distinct from a personal dream about stars. For questions of religious practice, seek guidance from a trusted scholar.", "List the details that actually appear in the passage."], ["22", "41", "Find what repeats when the people or places keep changing.", "Different streets, same search for the way home.", "Give the pattern a verb", "Searching for a room and searching for a friend may share an action even when the settings differ.", "Compare exceptions", "Find a night when you reached your destination. What happened just before the familiar pattern broke?", "Give three dreams a one-word action label."], ["23", "5", "Compare two historical approaches to a single dream.", "I found a locked room in the house I grew up in.", "A Freudian question", "What private wish or conflict comes to mind as you associate freely with the locked room? Let your own memories supply the details.", "A Jungian question", "What part of your waking outlook might this unfamiliar space balance or challenge? These are historical lenses, not diagnostic tests.", "Try both questions and underline where your answers differ."], ["24", "10", "Check an AI interpretation against the details you actually supplied.", "I found a key. The response assumed I was locked out.", "Check the additions", "A generated explanation can fill gaps with plausible details. Highlight every claim you cannot trace to your original note.", "Ask for alternatives", "Compare two possible readings and ask which words support each one. Remove private details before sharing a dream with a service.", "Rewrite one unsupported conclusion as a question."]]
const guideGroups=['All','Basics','Dream scenes','Life & people','Perspectives']
const groupIds=[[1,2,15,16,17,18],[4,5,6,7,8,9],[3,10,11,12,13,14],[19,20,21,22,23,24]]
const guideOrder=[1,7,12,22,18,8,3,24,15,5,10,20,2,4,11,23,16,6,13,19,17,9,14,21]
const guideId=n=>[1,18,15].includes(n)?[1,18,15].indexOf(n):3+guideOrder.filter(k=>![1,18,15].includes(k)).indexOf(n)
const guideDates=[]
for(const [j,n] of guideOrder.entries()){
 const i=guideId(n),g=groupIds.findIndex(x=>x.includes(n)),group=groupIds[g]
 const date=new Date(Date.UTC(2026,11,22+[0,2,6,9,12,16,18,22,25,29,31,34,38,40,44,47,50,54,56,60,63,66,70,73][j]))
 guideDates[i]='Planned · '+date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
 if(i>2){
 const [,d,intro,quote,h,b,h2,b2,exercise]=guideDrafts.find(x=>+x[0]===n)
 guideInfo[i]=[intro,quote,exercise,n===17?3:n===22?5:n===24?2:0,+d]
 articles[i]=[h,b,h2,b2,'A question to keep',exercise]
 }
 guideInfo[i][5]=guideId(group[(group.indexOf(n)+1)%6])
 notes[i]=[guideTitles[n-1],guideGroups[g+1],guideInfo[i][0]]
}
const photoAlt=["Sunlight breaking through clouds over a misty valley", "Bookshelves in a sunlit library", "A woman smiling against a dark background", "A steep mountain above the valley", "A forest path beside a stream", "A plane wing over soft clouds", "A cobra with its head raised", "A wave rising on the open sea", "A red house on a rocky hillside", "A lone figure reflected on a beach at sunset", "A baby lying on a pale blanket", "Two hands forming a heart at sunset", "A green shoot growing among coins", "Long hair falling down a woman\u2019s back", "An hourglass resting on the ground", "Dark clouds gathering overhead", "Early light spreading across a field", "Pen and handwritten notes", "An open Bible held in two hands", "Stars in the night sky", "The embroidered covering of the Kaaba", "A road winding through red mountains", "An empty room with glass partitions", "A laptop and notebook on a wooden desk"]
const photoSources=["1470071459604-3b5ec3a7fe05", "1481627834876-b7833e8f5570", "1607746882042-944635dfe10e", "1464822759023-fed622ff2c3b", "1473448912268-2022ce9509d8", "1436491865332-7a61a109cc05", "1531386151447-fd76ad50012f", "1518837695005-2083093ee35b", "1518780664697-55e3ad937233", "1490730141103-6cac27aaab94", "1491013516836-7db643ee125a", "1516589178581-6cd7833ae3b2", "1579621970563-ebec7560ff3e", "1522337360788-8b13dee7a37e", "1501139083538-0139583c060f", "1478760329108-5c3ed9d495a0", "1470252649378-9c29740c9fa8", "1455390582262-044cdead277a", "1504052434569-70ad5836ab65", "1475274047050-1d0c0975c63e", "1564769625905-50e93615e769", "1500530855697-b586d89ba3ee", "1497366754035-f200968a6e72", "1499750310107-5fef28a66643"]
function guidePhoto(i,detail=false){
 const n=guideTitles.indexOf(notes[i][0])+1
 return `<img class="guidePhoto" width="1000" height="620" src="photos/${n}.webp" alt="${photoAlt[n-1]}" loading="${detail?'eager':'lazy'}">`
}
function guideLink(i){
 const [title,category,summary]=notes[i]
 return `<a class="guideCard" href="#guide${i||''}"><div class="photoFrame">${guidePhoto(i)}</div><small>${category}</small><h3>${title}</h3><p>${summary}</p><div class="planned">${guideDates[i]}</div></a>`
}
function guideIndex(group=0,page=1){
 document.title='Dream guides · Check My Dreams'
 const ids=(group?groupIds[group-1]:guideOrder).map(guideId),pages=Math.ceil(ids.length/12)
 page=Math.min(page,pages)
 const chunk=ids.slice((page-1)*12,page*12)

 main.innerHTML=`<div class="shelfGuides"><div class="crumb"><a href="#">Home</a> / Dream guides</div><h1>Dream guides</h1><p>Explore dream symbols, follow recurring patterns and discover different ways to read your dreams.</p>
 <div class="guideTabs" role="group" aria-label="Guide topics">${guideGroups.map((name,i)=>`<a href="#guides-${i}-1" ${i===group?'aria-current="true"':''}>${name}</a>`).join('')}</div>
 <div class="photoGrid">${chunk.map(guideLink).join('')}</div>
 ${pages>1?`<div class="guideTabs pager" aria-label="Guide pages">${page>1?'<a href="#guides-0-1">← Previous</a>':''}${[1,2].map(p=>`<a href="#guides-0-${p}" ${p===page?'aria-current="page"':''}>${p}</a>`).join('')}${page<pages?'<a href="#guides-0-2">Next →</a>':''}</div>`:''}</div>`
}
function symbolAZ(){return '<div class="azDream">'+data.map(([name],i)=>[name,i]).sort(([a],[b])=>a.localeCompare(b)).map(([name,i])=>`<a href="#d${i}">${name} →</a>`).join('')+'</div>'}
function readGuide(i){
 const [title,category]=notes[i], [intro,quote,exercise,t,d,next]=guideInfo[i], body=articles[i]
 document.title=title+' · Check My Dreams'
 main.innerHTML=`<article class="guidePage"><div class="crumb"><a href="#">Home</a> / <a href="#guides">Dream guides</a> / ${category}</div>
 <h1>${title}</h1><p class="standfirst">${intro}</p><div class="planned">${guideDates[i]}</div>
 <figure>${guidePhoto(i,true)}<figcaption><a href="https://images.unsplash.com/photo-${photoSources[guideTitles.indexOf(title)]}" target="_blank" rel="noopener">Photo via Unsplash ↗</a></figcaption></figure>
 ${(i<3?[0,2,4]:[0,2]).map(k=>`<h2>${body[k]}</h2><p>${body[k+1]}</p>${k===0?'<blockquote><small>Example dream note</small>'+quote+'</blockquote>':''}`).join('')}
  ${i===guideId(2)?symbolAZ():""}<aside><small>Try it yourself</small><p>${exercise}</p><a class="more" href="#test${t}">${tests[t]} →</a></aside>
 ${i===0?'<h2>How we interpret dreams</h2><p>Check My Dreams pairs your choices with prewritten reflections. The same image can bring up very different memories for different people. Use the prompts to explore your own associations. They cannot predict events or diagnose a condition.</p>':''}
 <p><a class="more" href="#d${d}">Explore ${data[d][0]} in dreams →</a></p>
 <h2>Read next</h2><div class="nextGuide">${guideLink(next)}</div><a class="more" href="#guides">← All dream guides</a></article>`
}

const siteNotes={
  "about": [
    "About Us",
    "About Check My Dreams",
    "How can you find your way around a house you’ve never visited? Why does a conversation in a dream feel so familiar, even when you can’t remember a word of it by breakfast?",
    [
      [
        "The questions we built this site around",
        "Check My Dreams is for people who wake up curious. Some want a name for a strange experience. Others want to see whether a familiar image brings anything to mind. And sometimes it’s simply fun to see where a dream might go if you could choose what happened next.",
        "Those questions call for different kinds of answers. We’ve given each one a place here, so you can spend a minute trying something out or settle in for a longer read."
      ],
      [
        "When you want a name for an experience",
        "Perhaps you dreamed that you got out of bed, made coffee and checked your phone. Then you woke up and did it all again. You might find more to explore under “false awakening” than under “coffee.”",
        "That’s the idea behind <a href=\"#guides\">Dream Guides</a>. The collection brings together questions about sleep, psychological theories, unusual experiences, ways to record dreams and the place of dreams in different traditions."
      ],
      [
        "When an image keeps coming back",
        "The <a href=\"#dictionary\">symbol collection</a> gives you 48 familiar images to explore. You might recognize a setting immediately and disagree with every suggested interpretation. That reaction can be useful. What would you have written about the image instead?",
        "For a more personal starting point, <a href=\"#test0\">Inside Your Dream</a> lets you put a feeling alongside one or two images. You can leave parts of the story unknown."
      ],
      [
        "When you feel like experimenting",
        "Our six short activities range from a story you steer to a look back at your week. Try building a landscape twice in <a href=\"#test4\">Build Your Dreamscape</a>. Keep the setting and change only the sound. Does a wooden pier feel different when you hear a distant piano instead of breaking waves?",
        "That small experiment captures what we like about dreams. A detail you barely noticed can change how you remember the whole scene."
      ],
      [
        "How the words and images get here",
        "We use AI tools to help plan topics, draft passages and create illustrations. Examples are imagined scenes unless identified otherwise. We aim to distinguish a research question from a historical belief or a suggestion for personal reflection.",
        "The activities use written passages and scoring rules that run in your browser. A live AI system does not interpret your answers."
      ],
      [
        "Help us improve a page",
        "If a description seems unclear or a source deserves a closer look, send the page link and the sentence you mean. There’s no need to share the dream that brought you here."
      ]
    ]
  ],
  "privacy": [
    "Privacy Policy",
    "Privacy Policy",
    "This notice explains how Check My Dreams handles information when you visit the site, use an activity, share a page or send us a message. You can use the site without signing in.",
    [
      [
        "Opening a page",
        "Your browser requests the files it needs to display the page, including text, images and scripts. The hosting service receives connection information to deliver those files. Which files your browser requests can depend on the pages you open.",
        "This version runs on GitHub Pages. GitHub records visitor IP addresses for security, including for visitors who are signed out of GitHub. GitHub manages those records under its own policies. See its <a href=\"https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection\">hosting documentation</a> and <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\">privacy statement</a> for details."
      ],
      [
        "Choosing answers and viewing a result",
        "When you select an image, choose an action or rate a sensation, the activity keeps your selections in the temporary memory of the open page. It uses them to display the next question, select written passages or calculate a score.",
        "The current test code does not send these answers to a scoring server or an AI provider. It does not write a result history to cookies or local storage. Restarting the exercise or reloading the page resets the active answers. We have no saved test record to look up if you lose a result.",
        "For example, The Morning After asks for six counts covering the last seven days. Those numbers are used for that attempt. The activity does not create a calendar of your dreams or update itself when you return."
      ],
      [
        "Leaving the page or sharing it",
        "Your browser may keep browsing history, cached files and open tabs. If you use a shared device, check the browser’s history and session settings. Clearing cookies alone may leave a list of visited pages.",
        "A link to a test opens the activity without your completed score. Some symbol links, however, include codes that can reopen a particular scene or feeling. To share a more general starting point, copy the <a href=\"#dictionary\">symbol directory</a> address. Review screenshots separately because they may show your choices.",
        "Links to research, photographs or other resources can take you to a different website. Its operator determines how it processes your visit and whether it uses cookies."
      ],
      [
        "Sending a question or correction",
        "Selecting an email link opens your email application. If you send a message, we use your address, the contents of the message and any attachments to respond and investigate the issue. Email providers process the correspondence as part of delivery and storage.",
        "A page title and a short description of the issue are usually enough. Please leave out medical information, private journal entries and identifying details about other people. If a child has shared personal information, a parent or guardian can identify the message by its approximate date and subject without repeating sensitive details."
      ],
      [
        "Keeping and disclosing correspondence",
        "We keep relevant messages for the time needed to address the request and follow up. A dispute or legal obligation may require us to retain specific records longer. We may share relevant information with service providers helping us handle the request or disclose it where the law requires us to do so."
      ],
      [
        "Asking about your information",
        "Depending on where you live, you may have rights to request access, correction, deletion or a copy of your information, to object to or restrict certain uses, or to raise a concern with a data protection authority.",
        "Use the contact address below and describe the record you mean. If possible, write from the address you used originally. We may ask for enough information to verify the request before disclosing or changing a record. Please do not attach identity documents in your first message.",
        "We will update this notice when our handling of information changes. The date above indicates when we last revised it."
      ]
    ]
  ],
  "terms": [
    "Terms of Use",
    "Terms of Use",
    "These terms apply to the pages and activities offered by Check My Dreams at checkmydreams.com. Please review them before using the site. If you disagree with them, please discontinue use.",
    [
      [
        "The scope of your access",
        "Check My Dreams provides a collection of written material, visual assets and interactive exercises for personal exploration and entertainment. Access to a page or a result does not transfer ownership of the underlying material or give you authority to act on our behalf.",
        "You may keep a personal copy of a result and link others to a public page. When discussing a result, make clear which observations are your own. Please avoid implying that Check My Dreams has evaluated you personally or endorsed your conclusions."
      ],
      [
        "Publishing material elsewhere",
        "We reserve the rights we hold in the site’s original writing, selection and arrangement of content, graphics and interactive features. Other material, including certain photographs, may be subject to separate ownership and license conditions.",
        "If you plan to reproduce a guide, translate a collection of entries, republish a set of questions or incorporate our material into another product, obtain permission from the relevant rights holder first. This requirement does not apply where the use is already authorized by law or an applicable license.",
        "Naming the source does not by itself establish a right to republish. For permission requests, identify the material, the intended audience, where it would appear and any changes you plan to make."
      ],
      [
        "Protecting access for other visitors",
        "Please do not interfere with the site’s operation, bypass access restrictions, collect private information about visitors or use our branding to impersonate us. We may restrict access to address misuse, protect visitors, resolve a security issue or comply with a legal requirement."
      ],
      [
        "Changes to pages and activities",
        "We may revise examples, adjust scoring rules, replace images or withdraw features as we update the collection, address errors or respond to rights concerns. An earlier link may stop working, and repeating an exercise after an update may produce a different result.",
        "We do not promise continuous availability, permanent access to any particular version or recovery of an earlier session. Keep your own copy of anything you need for future reference."
      ],
      [
        "Reliance on the material",
        "The site is provided as available. To the extent permitted by law, we make no warranty that every page is complete, current, free of errors or suitable for a particular decision. The <a href=\"#disclaimer\">Disclaimer</a> explains how to read the interpretations and scores.",
        "Where applicable law permits, we exclude liability for indirect or consequential losses arising from use of the site, including losses resulting from commercial reliance on material intended for personal use. We do not control the availability or accuracy of independent websites linked from our pages.",
        "These terms do not exclude liability for fraud, death or personal injury caused by negligence, or any other liability that applicable law does not allow us to exclude. Mandatory consumer rights remain unaffected."
      ],
      [
        "Raising a concern",
        "If you believe a page infringes your rights, send the page address, identify the work and explain your connection to it. Please include a way to contact you. Our <a href=\"#privacy\">Privacy Policy</a> explains how we handle correspondence.",
        "We may update these terms to reflect changes to the service or applicable requirements. Revised terms will appear on this page with a new date."
      ]
    ]
  ],
  "disclaimer": [
    "Disclaimer",
    "Disclaimer",
    "Check My Dreams offers general information, creative exercises and prompts for personal reflection. The most useful question to ask about a result is how well it fits what you remember.",
    [
      [
        "Where a reading comes from",
        "In <a href=\"#test0\">Inside Your Dream</a>, you choose from a limited set of images, scenes and feelings. Those selections bring together passages written in advance. Details that fall outside the available choices cannot influence the reading, even if they were the most important part of your dream.",
        "Imagine dreaming about a familiar train ride. A reading might explore change or anticipation. Only you know whether you spent the previous evening checking a timetable. An ordinary memory may explain the scene just as well."
      ],
      [
        "What the numbers count",
        "The sensory exercise gives equal space to six features of a dream. Two readers could get the same total, one remembering colors and shapes, the other remembering sound and movement. The individual ratings may be more interesting than the sum.",
        "The weekly recall exercise counts each kind of detail separately. Remembering a place, a feeling and a conversation on Tuesday contributes three points for that one day. A total of seven does not establish that you remembered a dream every morning."
      ],
      [
        "How to read a label",
        "A story role reflects choices made in a fictional setting. A symbol match reflects the objects you picked. A landscape reflects the details you combined. These labels can change when you try another path.",
        "The exercises have no clinical cutoffs or population rankings. A low score does not establish a memory problem, and a high score does not establish good sleep quality."
      ],
      [
        "Different traditions, different readings",
        "A historical account describes a particular source, period or community. Readers within the same tradition may interpret a passage differently. Our coverage does not offer religious rulings or establish that a dream carries a message about the future."
      ],
      [
        "Decisions beyond the exercise",
        "A dream alone cannot establish another person’s intentions, confirm a health condition or predict an event. Base consequential decisions on information you can verify independently.",
        "Using this site does not create a professional care relationship. If nightmares or other sleep concerns are disrupting daily life, a qualified healthcare professional can consider your circumstances. You can leave any exercise unfinished if you find it upsetting."
      ]
    ]
  ]
}
function infoPage(h){
 const [label,title,lead,parts]=siteNotes[h]
 document.title=label+' · Check My Dreams'
 const email='contact@checkmydreams.com'
 main.innerHTML=`<article class="guidePage infoText"><div class="crumb"><a href="#">Home</a> / ${label}</div><h1>${title}</h1>${h==='about'?'':'<div class="revision">Last updated <time datetime="2026-12-30">December 30, 2026</time></div>'}<p class="standfirst">${lead}</p>
 ${parts.map(([heading,...paras])=>`<h2>${heading}</h2>${paras.map(p=>'<p>'+p+'</p>').join('')}`).join('')}
 <aside><small>${({privacy:'Privacy requests',about:'Contact Check My Dreams',terms:'Questions about these terms',disclaimer:'Questions about our content'})[h]}</small><a href="mailto:${email}">${email}</a></aside>
 <div class="alsoRead">${Object.keys(siteNotes).filter(k=>k!==h).map(k=>`<a href="#${k}">${siteNotes[k][0]} →</a>`).join('')}</div></article>`
}
function setupMenus(){
 const head=document.querySelector('.mast'),menu=$('menuToggle'),toggle=$('testToggle'),links=$('testLinks')
 const items=tests.map((t,i)=>`<a href="#test${i}">${t}</a>`).join('')
 links.innerHTML=tests.map((t,i)=>`<a href="#test${i}"><i aria-hidden="true" style="background-position:${i%2*100}% ${Math.floor(i/2)*50}%"></i><span>${t}<small>${hintsG[i]}</small></span></a>`).join('')
 $('endTests').insertAdjacentHTML('beforeend',items)
 const drop=toggle.parentElement
 let closeTimer,hoverOpen=false
 function showTests(open,hover=false){clearTimeout(closeTimer);hoverOpen=open&&hover;toggle.setAttribute('aria-expanded',open);links.hidden=!open}
 function showMenu(open){
 menu.setAttribute('aria-expanded',open)
 menu.firstChild.textContent=open?'Close ':'Menu '
 menu.querySelector('path').setAttribute('d',open?'M4 3l13 14M4 17 17 3':'M2 5h17M2 10h17M2 15h17')
 if(!open)showTests(false)
 }
 function sync(){
 showMenu(false)
 const h=location.hash.slice(1)
 for(const a of head.querySelectorAll('[aria-current]'))a.removeAttribute('aria-current')
 const key=/^d[0-9]|^dictionary/.test(h)?'dictionary':h.startsWith('guide')?'guides':/^test[0-5]$/.test(h)?h:null
 if(key)head.querySelector('a[href="#'+key+'"]').setAttribute('aria-current','page')
 toggle.classList.toggle('here',h.startsWith('test'))
 }
 menu.onclick=()=>showMenu(menu.getAttribute('aria-expanded')!=='true')
 toggle.onclick=()=>showTests(links.hidden||hoverOpen)
 drop.addEventListener('pointerenter',e=>{
 if(e.pointerType!=='mouse'||!matchMedia('(min-width:941px)').matches)return
 clearTimeout(closeTimer)
 if(links.hidden)showTests(true,true)
 })
 drop.addEventListener('pointerleave',e=>{
 if(e.pointerType==='mouse'&&matchMedia('(min-width:941px)').matches)
 closeTimer=setTimeout(()=>{if(!links.contains(document.activeElement))showTests(false)},180)
 })
 toggle.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'){e.preventDefault();showTests(true);links.querySelector('a').focus()}
 })
 document.addEventListener('click',e=>{if(!head.contains(e.target)||e.target.closest('a'))showMenu(false)})
 document.addEventListener('focusin',e=>{if(!head.contains(e.target))showMenu(false);else if(!e.target.closest('.drop'))showTests(false)})
 document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(!links.hidden){showTests(false);toggle.focus()}
 else if(menu.getAttribute('aria-expanded')==='true'){showMenu(false);menu.focus()}
 })
 $('toTop').onclick=e=>{e.preventDefault();head.querySelector('a').focus({preventScroll:true});scrollTo(0,0)}
 window.addEventListener('hashchange',sync)
 matchMedia('(max-width:940px)').addEventListener('change',sync)
 sync()
}

function decodeLayoutG(active){
 const symbols=ids=>ids.map(i=>'<a href="#d'+i+'">'+painting(i)+labelG(i)+'</a>').join('')
 const print=i=>'<i aria-hidden="true" style="background-position:'+i%2*100+'% '+Math.floor(i/2)*50+'%"></i>'
 return `<div id="studyG">
 <div class="quickStudy">${symbols([0,1,2,3,4])}</div>
 <div class="otherStudy"><h2>More dream tests</h2><div>${tests.map((t,k)=>k===active?'':'<a href="#test'+k+'">'+print(k)+'<span>'+t+'<small>'+hintsG[k]+' →</small></span></a>').join('')}</div></div>
 <div class="workStudy"><div class="crumb"><a href="#">Home</a> / <a href="#tests">Dream tests</a> / ${tests[active]}</div>
 <div class="leadStudy">${print(active)}<div><small>${hintsG[active].toUpperCase()} &nbsp; · &nbsp; ABOUT 1 MIN</small><h1>${tests[active]}</h1><p>${leadsG[active]}</p></div></div>
 <div id="testBody"></div></div>
 <div class="linksStudy"><h2>Related dream symbols</h2><div>${symbols([6,12,18,9,10,13,5,29])}</div><a href="#dictionary">All 48 symbols →</a><h2>Recommended guides</h2>${[14,12,8].map(i=>'<a class="readStudy" href="'+journalUrlG(i)+'">'+journalG[i][0]+' →</a>').join('')}</div></div>`
}
function decodeNotesG(step){
 const body=readingRoom(step).split('<section><h2>Keep exploring')[0]
 return '<div class="howStudy"><h2>How it works</h2><div><p><b>01 · Feeling</b>Start with the mood you woke up in.</p><p><b>02 · Symbol</b>Pick one or two images that stayed with you.</p><p><b>03 · Scene</b>Choose what happened or leave it open.</p></div></div>'+body.replace('Three clues to look for','A closer look at your dream').replace('Try these short examples. Each starts with a dream fragment and shows how one detail can change its meaning.','Your choices bring together short, prewritten reflections. See how a single detail can change a reading in these examples.')+'</div>'
}