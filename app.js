"use strict";
const $=id=>document.getElementById(id), A=globalThis.Academic, money=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
const decks={
 costing:[
  ["The cheaper material is not always the cheaper choice","Compare the total cost of ownership, not just the price of the first order. This Spring 2025 coursework applied that idea to carnival costume materials.","A useful comparison follows both options across the same number of production cycles."],
  ["Count the costs that show up later","The original presentation considered purchase, upkeep, replacement and disposal across a project’s life cycle.","In costume production, test whether repeated repairs or reorders outweigh a durable material’s higher upfront price. Model labor and shipping explicitly when the options differ."],
  ["Compare two material scenarios","These dollar amounts are newly invented for the demo, not historical prices or savings.","",true],
  ["Make the decision with the team","Ask production to estimate replacement rates, track actual repair time during a batch, and use a common time horizon for comparing materials.","The tool shows undiscounted totals. A longer-term decision may also require discounted cash flows and a sensitivity check."]
 ],
 recruitment:[
  ["Automate the task, not accountability","Recruiters can use tools to assist with job descriptions, sourcing, or workflow. Screening and ranking are higher-stakes uses because they can determine who advances.","Start by mapping what the tool does and identifying the person accountable for each decision."],
  ["Know what the tool can get wrong","Historical training data can reflect past exclusion. Rejecting an applicant because of an inaccessible test or irrelevant proxy can hide qualified candidates.","Ask what evidence shows the tool measures skills for this particular role and whether the applicants can access the assessment."],
  ["Build in a real human review","Use a consistent role-specific rubric, review a sample of rejected applications, provide an accommodation route, and document when reviewers override the recommendation.","Track selection rates with clear denominators, and investigate disparities rather than treating one metric as a verdict."],
  ["Check the requirements before going live","For covered NYC automated employment decision tools, DCWP describes a recent bias audit, public availability of audit information, and candidate or employee notices. Federal disability guidance addresses accessibility and reasonable accommodations.","This is a portfolio education sample, not legal advice.",false,[
   ["NYC DCWP: Automated Employment Decision Tools","https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page"],
   ["U.S. Department of Justice: AI and disability discrimination in hiring","https://www.ada.gov/assets/pdfs/ai-guidance.pdf"]]]
 ],
 bridge:[
  ["Bridge to College: a proposed Saturday program","A proposal from SD Tutoring for East Flatbush students in grades 8 to 12, with St. Augustine’s Episcopal Church proposed as a community partner.","The original proposed calendar was January 2 to May 29, 2027. This is a concept, not an enrollment announcement or evidence of a confirmed launch."],
  ["Match the support to the grade","Grades 8–9: study habits and core academics. Grade 10: course planning and career exploration. Grade 11: test prep, college lists and pathways. Grade 12: applications, aid and comparing offers.","The proposal combines tutoring with college advising and includes guidance for families."],
  ["What a Saturday could look like","A check-in, two academic blocks, a lunch break and a college or career activity. Work can include essays, math practice, interviewing and scholarship planning.","The proposal outlines roles for tutors, program coordination and community outreach; it does not assume staffing or space has been secured."],
  ["Measure readiness, not just attendance","Suggested pilot measures: sessions attended, completed college lists, application milestones and family feedback.","Keep student records private. These are measures to collect if the program launches, not outcomes already achieved."]
 ]
};
const positions={costing:0,recruitment:0,bridge:0};
function e(tag,text){const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node}
const p=n=>n===null?"N/A":(n*100).toFixed(1)+"%";
function dashboard(){
 const dept=$("dept").value, m=A.summarize(A.people.filter(r=>!dept||r.department===dept));
 $("dept-heading").textContent=dept||"All departments";
 $("metrics").replaceChildren(...[
  ["Headcount",m.count],["Average tenure",(m.tenure/12).toFixed(1)+" yr"],
  ["Review completion",p(m.completion)],["High performance among reviewed",p(m.highRate)]
 ].map(([label,value])=>{let card=e("div",label);card.className="metric";card.append(e("strong",value));return card}));
}
for(const department of A.departments){
 $("dept").append(e("option",department));
 const m=A.summarize(A.people.filter(r=>r.department===department));
 const box=e("p",department+" · "+m.reviewed+"/"+m.count+" · "+p(m.completion)),bar=e("progress");
 bar.className="bar";bar.max=m.count;bar.value=m.reviewed;bar.setAttribute("aria-label",department+" review completion");box.append(bar);$("bars").append(box);
}
$("dept").addEventListener("change",dashboard);dashboard();
function costWidget(){
 let box=e("div");box.className="split";
 for(const [n,initial,replacements,per,maint,dispose] of [["Lower upfront",120,2,95,55,15],["More durable",210,0,210,60,10]]){
  const div=e("div"), label=e("label",n+" · replacement count "), input=e("input"), out=e("output");input.type="number";input.min=0;input.step=1;input.value=replacements;
  label.append(input);out.className="metric";out.setAttribute("aria-live","polite");div.append(label,e("p","Purchase "+money.format(initial)+", each replacement "+money.format(per)+", upkeep "+money.format(maint)+", disposal "+money.format(dispose)+"."),out);
  function update(){const v=input.value!==""&&input.validity.valid?A.lifeCost(initial,+input.value,per,maint,dispose):null;out.textContent=v===null?"Enter a whole number of replacements.":"Illustrative total: "+money.format(v)}
  input.addEventListener("input",update);update();box.append(div);
 }
 return box;
}
function render(key){
 const i=positions[key],[title,body,note,widget,links]=decks[key][i], target=$(key+"-slide");
 target.replaceChildren(e("h3",title),e("p",body));if(note){const foot=e("p",note);foot.className="notes";target.append(foot)}
 if(widget)target.append(costWidget());
 if(links){let list=e("ul");for(const [label,href] of links){let row=e("li"),a=e("a",label);a.href=href;row.append(a);list.append(row)}target.append(list)}
 $(key+"-count").textContent=(i+1)+" / "+decks[key].length;
 document.querySelector('[data-prev="'+key+'"]').disabled=i===0;
 document.querySelector('[data-next="'+key+'"]').disabled=i===decks[key].length-1;
}
for(const key of Object.keys(decks)){
 for(const [attr,delta] of [["prev",-1],["next",1]]){
  document.querySelector('[data-'+attr+'="'+key+'"]').addEventListener("click",()=>{positions[key]+=delta;render(key)});
 }render(key);
}
function select(){
 const key=location.hash.slice(1), active=Object.hasOwn(positions,key)?key:"workforce";
 ["workforce",...Object.keys(positions)].forEach(k=>{$(k).hidden=k!==active});
 for(const l of document.querySelectorAll("nav a"))if(l.hash==="#"+active)l.setAttribute("aria-current","page");else l.removeAttribute("aria-current");
}
window.addEventListener("hashchange",select);select();
