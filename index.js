
<script>
const db={
"Unlimited Disease to Cure":[
"Full Clinical Protocol (Cause -> 1st Line -> Alternative -> Cure)",
"Infectious Diseases (Bacterial, Viral, Fungal, Parasitic)",
"Cardiovascular & Renal Diseases",
"Endocrine & Metabolic Disorders",
"Respiratory & Gastrointestinal Diseases",
"CNS, Psychiatric & Hematologic Disorders",
"OB/GYN & Pediatric Specific Conditions"
],
"Dose Calculations":[
"Pediatric Dosing (mg/kg, BSA, Young/Clark Rules)",
"IV Flow Rate (gtt/min) & Infusion Rate (mL/hr)",
"Alligation Alternate & Medial",
"Renal Dose Adjustment (Cockcroft-Gault CrCl)",
"Stock Dilution (C1V1=C2V2) & Ratio Strength",
"Supply Chain Math (AMC, MOS, Max Stock, Reorder)"
],
"Theme 1: Pharmaceutical Sciences (42.5%)":[
"Pharmacology I & II (MOA, ADRs, Contraindications)",
"Pharmaceutical Analysis I & II",
"Physical Pharmacy & Pharmaceutics I & II",
"Pharmacognosy",
"Industrial Pharmacy"
],
"Theme 2: Pharmaceutical Care (35.0%)":[
"Integrated Pharmacotherapeutics I-IV",
"Internal Medicine Clerkship",
"Pediatrics Clerkship",
"Ambulatory Clerkship"
],
"Theme 3: Dispensing & Drug Info (13.75%)":[
"Pharmacy Practice & Prescription Evaluation",
"Drug Informatics & Literature Evaluation",
"Communication & Patient Counseling"
],
"Theme 4: Supply Management (6.25%)":[
"Drug Supply Management (IPLS, LMIS, ABC/VEN)",
"Medical Supplies, Equipment & Reagents"
],
"Theme 5: Pharmacy Law & Ethics (2.5%)":[
"Pharmacy Law & Ethics (EFDA Proclamation)"
]
};
function upd(){
const t=document.getElementById("theme").value;
const c=document.getElementById("course");
c.innerHTML="";
db[t].forEach(x=>{
const o=document.createElement("option");
o.value=x;o.innerText=x;c.appendChild(o);
});
}
upd();
async function gen(mode){
const b=mode==="note"?document.getElementById("btn"):document.getElementById("qBtn");
const box=mode==="note"?document.getElementById("nBox"):document.getElementById("qBox");
const txt=mode==="note"?document.getElementById("nTxt"):document.getElementById("qTxt");
const theme=document.getElementById("theme").value;
const course=document.getElementById("course").value;
const topic=document.getElementById("topic").value.trim();
b.disabled=true;
const old=b.innerText;
b.innerText="Loading... (እባክዎ ይጠብቁ)";
box.style.display="none";
if(mode==="note")document.getElementById("qBox").style.display="none";
try{
const r=await fetch(window.location.href,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({theme,course,topic,mode})
});
const d=await r.json();
if(d.error)throw new Error(d.error);
txt.innerHTML=d.out.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>");
box.style.display="block";
}catch(e){alert("Error: "+e.message);}
b.disabled=false;
b.innerText=old;
}
function cpy(id){
navigator.clipboard.writeText(document.getElementById(id).innerText);
alert("Copied!");
}
</script>
</body>
</html>`;
if(request.method==="GET"){
return new Response(html,{headers:{"Content-Type":"text/html;charset=UTF-8"}});
}
if(request.method==="POST"){
try{
const{theme,course,topic,mode}=await request.json();
const sub=topic||course;
let p="";
if(mode==="mcq"){
p=`You are an Ethiopian Pharmacy COC/Exit Exam board examiner. Create 5 hard, case-based COC multiple-choice questions (A-D) in English on: "${sub}" (${theme} - ${course}). Include standard lab reference ranges in cases. At the end, provide the Correct Answer and a detailed step-by-step explanation for why the correct option is right and why others are wrong.`;
}else if(theme.includes("Dose")){
p=`You are a Pharmacy Calculation Professor. Write a complete guide in English for "${sub}" (${course}). Include: 1. Formulas & Conversions. 2. 3 Step-by-Step Worked Examples (easy to hard). 3. Rounding & Clinical Rules. 4. 1 Practice COC MCQ with full solution.`;
}else{
p=`You are an Ethiopian Clinical Pharmacist Professor. Write an exhaustive "From Cause to Cure" COC study note in English for "${sub}" (${theme} - ${course}). Cover every stage strictly:
1. Etiology, Risk Factors & Classification (Cause).
2. Pathophysiology.
3. Clinical Presentation, Diagnosis & Standard Lab Reference Ranges.
4. Goals of Therapy & Cure Criteria.
5. Comprehensive Management (Ethiopian STG & International Guidelines):
   - Non-Pharmacological Management.
   - FIRST-LINE DRUG THERAPY: Exact drug names, adult & pediatric doses, frequency, route, and duration.
   - SECOND-LINE & ALTERNATIVE DRUG THERAPY: Exact alternative drugs when 1st-line fails, is contraindicated, or patient has drug allergy (e.g., Penicillin allergy), with doses and duration.
   - Special Populations (Pregnancy, Lactation, Renal/Hepatic impairment, Elderly).
   - Severe/Emergency Complications Management.
6. Pharmacology & Monitoring to Cure: MOA, major ADRs, contraindications, drug-drug interactions, patient counseling, and clinical/lab monitoring parameters to confirm complete cure or control.
(If the topic is non-disease like Pharmaceutics, Supply Management, or Law, cover complete mechanisms, formulas, legal articles, and exam traps).`;
}
const ai=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{
messages:[{role:"user",content:p}],
max_tokens:3500
});
return new Response(JSON.stringify({out:ai.response}),{
headers:{"Content-Type":"application/json"}
});
}catch(e){
return new Response(JSON.stringify({error:e.message}),{
status:500,headers:{"Content-Type":"application/json"}
});
}
}
}
};
