export default {
  async fetch(request, env) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pharmacy COC Master V4</title>
<style>
body{font-family:sans-serif;background:#eef3f2;margin:0;padding:10px;color:#222}
.hdr{background:#0a5c44;color:#fff;padding:16px;border-radius:10px 10px 0 0;text-align:center}
.hdr h2{margin:0;font-size:18px}
.hdr p{margin:4px 0 0;font-size:12px;opacity:.9}
.box{background:#fff;padding:16px;border-radius:0 0 10px 10px;max-width:750px;margin:auto}
label{font-weight:700;display:block;margin-top:10px;color:#0a5c44;font-size:13px}
select,input,button{width:100%;padding:11px;margin-top:5px;border-radius:7px;font-size:14px;box-sizing:border-box;border:1px solid #ccc}
button{background:#0a5c44;color:#fff;border:none;font-weight:700;cursor:pointer;margin-top:14px}
button:disabled{background:#88b5a8}
.res{margin-top:16px;padding:14px;background:#f8fbfa;border-left:4px solid #0a5c44;border-radius:5px;display:none;line-height:1.6;font-size:14px;white-space:pre-wrap}
.qbtn{background:#d97706;margin-top:10px}
.cbtn{background:#1e2d3b;margin-top:8px}
</style>
</head>
<body>
<div class="hdr">
<h2>Pharmacy COC Master V4</h2>
<p>All Diseases (Age-Specific Pathogens + Cause-to-Cure + 1st/2nd Line + Dose Math)</p>
</div>
<div class="box">
<label>1. Blueprint Theme / Mode:</label>
<select id="theme" onchange="upd()">
<option value="Unlimited Disease to Cure">0. Unlimited Disease-to-Cure (ማንኛውም በሽታ ከመነሻ እስከ መዳን)</option>
<option value="Dose Calculations">1. Dose Calculations & Math (የመድኃኒት ስሌት)</option>
<option value="Theme 1: Pharmaceutical Sciences (42.5%)">2. Pharmaceutical Sciences (42.5%)</option>
<option value="Theme 2: Pharmaceutical Care (35.0%)">3. Pharmaceutical Care (35.0%)</option>
<option value="Theme 3: Dispensing & Drug Info (13.75%)">4. Dispensing & Drug Info (13.75%)</option>
<option value="Theme 4: Supply Management (6.25%)">5. Supply Management (6.25%)</option>
<option value="Theme 5: Pharmacy Law & Ethics (2.5%)">6. Pharmacy Law & Ethics (2.5%)</option>
</select>
<label>2. Select Disease or Course (ወይም ከታች ይጻፉ):</label>
<select id="course"></select>
<label>3. Type ANY Other Disease, Drug, or Formula (ያልተገደበ በሽታ ወይም ርዕስ ይጻፉ):</label>
<input type="text" id="topic" placeholder="Type ANY disease not listed above (e.g. Brucellosis, Anthrax, Rabies, DKA...)">
<button id="btn" onclick="gen('note')">Generate Deep Detailed Note (ጥልቅ ዝርዝር ኖት አውጣ)</button>
<div id="nBox" class="res">
<div id="nTxt"></div>
<button class="qbtn" id="qBtn" onclick="gen('mcq')">Practice COC MCQs on This Topic (ጥያቄዎችን ስራ)</button>
<button class="cbtn" onclick="cpy('nTxt')">Copy Note (ኖቱን ኮፒ አድርግ)</button>
</div>
<div id="qBox" class="res" style="border-color:#d97706">
<div id="qTxt"></div>
<button class="cbtn" onclick="cpy('qTxt')">Copy MCQs (ጥያቄዎቹን ኮፒ አድርግ)</button>
</div>
</div>
<script>
const db={
"Unlimited Disease to Cure":[
"Meningitis (Bacterial, Viral, Fungal, Parasitic by Age Group)",
"Pneumonia (CAP, HAP, VAP, Aspiration by Age & Pathogen)",
"Tuberculosis (Pulmonary, Extrapulmonary, MDR-TB, Pediatric TB)",
"Malaria (Uncomplicated & Severe P. falciparum, P. vivax, Pregnancy)",
"Typhoid Fever & Paratyphoid Fever",
"HIV/AIDS & Opportunistic Infections (PCP, Toxo, Crypto, MAC)",
"Urinary Tract Infections (Cystitis, Pyelonephritis, Catheter-associated)",
"Sepsis & Septic Shock (Neonatal, Pediatric, Adult)",
"Infective Endocarditis (Native vs Prosthetic Valve)",
"Acute & Chronic Diarrhea / Dysentery / Cholera / Giardiasis / Amoebiasis",
"Viral Hepatitis (Hepatitis A, B, C, D, E)",
"Sexually Transmitted Infections (Syphilis, Gonorrhea, Chlamydia, Herpes)",
"Skin & Soft Tissue Infections (Cellulitis, Impetigo, Necrotizing Fasciitis)",
"Osteomyelitis & Septic Arthritis (by Age Group)",
"Hypertension (Primary, Secondary, Hypertensive Urgency/Emergency)",
"Heart Failure (HFrEF, HFpEF, Acute Decompensated HF)",
"Ischemic Heart Disease (Stable Angina, NSTEMI, STEMI)",
"Arrhythmias (Atrial Fibrillation, SVT, Ventricular Arrhythmias)",
"Venous Thromboembolism (DVT & Pulmonary Embolism) & Stroke",
"Dyslipidemia & Rheumatic Heart Disease (RHD)",
"Bronchial Asthma (Acute Exacerbation & Chronic Management)",
"COPD (Acute Exacerbation & Chronic Management)",
"Peptic Ulcer Disease (H. pylori vs NSAID-induced) & GERD",
"Liver Cirrhosis & Complications (Ascites, SBP, Hepatic Encephalopathy, Varices)",
"Diabetes Mellitus (Type 1, Type 2, Gestational, DKA, HHS)",
"Thyroid Disorders (Hypothyroidism, Hyperthyroidism, Thyroid Storm)",
"Acute Kidney Injury (AKI) & Chronic Kidney Disease (CKD)",
"Epilepsy & Status Epilepticus (by Age Group)",
"Psychiatric Disorders (Major Depression, Schizophrenia, Bipolar, Anxiety)",
"Anemias (Iron Deficiency, Megaloblastic, Sickle Cell, Hemolytic)",
"Rheumatoid Arthritis, Osteoarthritis & Gout",
"OB/GYN Conditions (Preeclampsia/Eclampsia, PPH, Postpartum Sepsis)",
"Pediatric Conditions (Neonatal Sepsis, Severe Acute Malnutrition, Croup, Otitis Media)"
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
function fmt(s){
return s.split("**").map((p,i)=>i%2===1?"<strong>"+p+"</strong>":p).join("");
}
async function gen(mode){
const b=mode==="note"?document.getElementById("btn"):document.getElementById("qBtn");
const box=mode==="note"?document.getElementById("nBox"):document.getElementById("qBox");
const txt=mode==="note"?document.getElementById("nTxt"):document.getElementById("qTxt");
const theme=document.getElementById("theme").value;
const course=document.getElementById("course").value;
const topic=document.getElementById("topic").value.trim();
b.disabled=true;
const old=b.innerText;
b.innerText="Loading Deep Note... (እባክዎ ይጠብቁ)";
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
txt.innerHTML=fmt(d.out);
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
p=`You are an Ethiopian Pharmacy COC/Exit Exam board examiner. Create 5 hard, case-based COC multiple-choice questions (A-D) in English on: "${sub}" (${theme} - ${course}). Include patient age, specific pathogen/etiology, and standard lab reference ranges in cases. At the end, provide the Correct Answer and a detailed step-by-step explanation for why the correct option is right and why others are wrong.`;
}else if(theme.includes("Dose")){
p=`You are a Pharmacy Calculation Professor. Write an exhaustive, step-by-step guide in English for "${sub}" (${course}). Include: 1. All Formulas & Unit Conversions. 2. 4 Detailed Step-by-Step Worked Examples (from basic to complex clinical/COC level). 3. Rounding & Clinical Safety Rules. 4. 2 Practice COC MCQs with full solutions.`;
}else{
p=`You are an Ethiopian Clinical Pharmacist & Infectious Disease Professor. Write an exhaustive, textbook-level, ultra-detailed "From Cause to Cure" COC study note in English for "${sub}" (${theme} - ${course}). Apply this exact deep structure to EVERY single disease or condition without skipping or summarizing anything:

1. DETAILED ETIOLOGY, MICROBIOLOGY & AGE-GROUP BREAKDOWN (CAUSE):
   - Break down ALL causative categories separately: Bacterial, Viral, Fungal, Parasitic, and Non-infectious/Autoimmune/Drug-induced causes (as applicable to "${sub}").
   - AGE-SPECIFIC PATHOGEN & CAUSE MAPPING: Explicitly list which specific organism/cause affects which exact age group and risk group:
     * Neonates (0–28 days / <1 month)
     * Infants & Toddlers (1–23 months)
     * Children & Adolescents (2–18 years)
     * Adults (18–50 years)
     * Elderly (>50–65 years)
     * Special Risk Groups (Immunocompromised/HIV, Pregnancy, Post-surgery/trauma, Nosocomial vs. Community-acquired).
   - Risk Factors & Classification.

2. DETAILED PATHOPHYSIOLOGY:
   - Step-by-step mechanism from entry/trigger to cellular/organ damage and systemic manifestations.

3. CLINICAL PRESENTATION, DIAGNOSTICS & LAB REFERENCE RANGES:
   - Classic signs/symptoms stratified by age group (e.g., neonates vs. children vs. adults/elderly).
