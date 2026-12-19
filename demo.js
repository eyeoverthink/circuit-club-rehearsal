'use strict'
const by=id=>document.getElementById(id)
const screen=by('overlay')
let round,timeout,active=false
function show(){
 if(active||!screen.contentWindow.triggerAlert)return
 active=true
 by('poster').hidden=true;screen.hidden=false
 round=crypto.getRandomValues(new Uint8Array(1))[0]%2
 screen.contentWindow.triggerAlert(round,'River')
 by('prompt').textContent='Which event did you see?'
 by('go').hidden=true;by('choices').hidden=false
 timeout=setTimeout(()=>{if(active)by('prompt').textContent='Follow or raid? Pick what you remember.'},4600)
}
function pick(i){
 if(!active)return
 active=false;clearTimeout(timeout)
 by('prompt').textContent=(i===round?'Correct. ':'It was a '+(round?'raid':'follow')+'. ')+'Look above River for the event.'
 by('choices').hidden=true;by('go').hidden=false;by('go').textContent='Try again'
}
by('go').onclick=show
by('follow').onclick=()=>pick(0);by('raid').onclick=()=>pick(1)
function ready(){if(screen.contentWindow.triggerAlert)by('go').disabled=false}
screen.onload=ready;ready()
