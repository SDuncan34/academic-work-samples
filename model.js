"use strict";
const departments=["Operations","Talent","Finance","Technology"];
const people=departments.flatMap((department,d)=>Array.from({length:24+d*4},(_,i)=>({
 department,tenure:6+((i*7+d*13)%108),reviewed:(i+d)%7!==0,high:(i*3+d)%11<4
})));
function summarize(rows){
 const count=rows.length, reviewed=rows.filter(r=>r.reviewed), high=reviewed.filter(r=>r.high);
 return {count, tenure:count?rows.reduce((a,r)=>a+r.tenure,0)/count:null,
  reviewed:reviewed.length, completion:count?reviewed.length/count:null,
  high:high.length, highRate:reviewed.length?high.length/reviewed.length:null};
}
function lifeCost(initial,replacements,perReplacement,maintenance,disposal){
 const values=[initial,replacements,perReplacement,maintenance,disposal];
 return values.every(v=>Number.isFinite(v)&&v>=0)&&Number.isInteger(replacements)?initial+replacements*perReplacement+maintenance+disposal:null;
}
const model={departments,people,summarize,lifeCost};
if(typeof module==="object"&&module.exports)module.exports=model;else globalThis.Academic=model;
