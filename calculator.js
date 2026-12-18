(function(){
'use strict';
function calculate(scheduled,stops,demand,cycle=null){
 if(![scheduled,stops,demand].every(Number.isFinite)||scheduled<=0||stops<0||demand<=0)throw Error('Enter scheduled time and customer demand greater than zero, and planned stops of zero or more.');
 const net=scheduled-stops;
 if(net<=0)throw Error('Planned non-production time must be less than scheduled production time.');
 if(cycle!==null&&(!Number.isFinite(cycle)||cycle<=0))throw Error('Enter a cycle time greater than zero, or leave it blank.');
 const takt=net*60/demand,rate=demand/(net/60),capacity=cycle===null?null:net*60/cycle;
 if(![net,takt,rate].every(Number.isFinite)||takt<=0||rate<=0||(capacity!==null&&!Number.isFinite(capacity)))throw Error('These values are outside the supported range. Use smaller values.');
 return {net,takt,rate,capacity,meets:cycle===null?null:cycle<=takt};
}
if(typeof module!=='undefined')module.exports=calculate;
if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),fmt=n=>n.toLocaleString(undefined,{maximumSignificantDigits:6});
function add(tag,text,cls){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;$('results').append(e);return e;}
function update(){
 $('results').replaceChildren();['scheduled','breaks','demand','cycle'].forEach(id=>$(id).removeAttribute('aria-invalid'));
 try{
 const num=id=>$(id).value.trim()===''?NaN:$(id).valueAsNumber;
 const cycle=$('cycle').value.trim()===''?null:num('cycle');
 const r=calculate(num('scheduled'),num('breaks'),num('demand'),cycle);
 add('p',fmt(r.takt)+' seconds / unit','result');
 add('p','One unit every '+fmt(r.takt/60)+' minutes.');
 add('p',($('period').value.trim()||'Selected period')+' · '+fmt(num('demand'))+' units required');
 add('div',fmt(r.net)+' minutes net available ('+fmt(r.net/60)+' hours)','metric');
 add('div',fmt(r.rate)+' units / net production hour required','metric');
 add('p','Calculation: ('+fmt(num('scheduled'))+' − '+fmt(num('breaks'))+') × 60 ÷ '+fmt(num('demand'))+' = '+fmt(r.takt)+' seconds / unit.','formula');
 if(cycle!==null){add('div',r.meets?'Cycle time meets the required pace.':'Cycle time exceeds takt — capacity gap.','metric'+(r.meets?'':' error'));add('p','At '+fmt(cycle)+' seconds / unit, theoretical capacity is '+fmt(r.capacity)+' units per period. '+(r.meets?'':'The cycle time needs a '+fmt((cycle-r.takt)/cycle*100)+'% reduction to meet takt. '));}
 else add('p','Enter actual cycle time to compare your process pace with customer demand.');
 }catch(e){add('p',e.message,'error');add('p','Results will appear when the inputs are valid.');}
}
$('form').addEventListener('submit',e=>e.preventDefault());$('form').addEventListener('input',update);
$('example').onclick=()=>{$('period').value='One production day';$('scheduled').value='480';$('breaks').value='60';$('demand').value='420';$('cycle').value='70';update();};
$('reset').onclick=()=>{['period','scheduled','breaks','demand','cycle'].forEach(id=>$(id).value='');update();$('scheduled').focus();};
$('print').onclick=()=>window.print();update();
})();
