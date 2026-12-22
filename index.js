export default {
  async fetch(request, env) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pharmacy COC Master V5</title>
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
.res{margin-top:16px;padding:14px;background:#f8fbfa;border-left:4px solid #0a5c44;border-radius:5px;display:none;line-height:1.6;font-size:14px;white-space:pre-wrap;word-wrap:break-word}
.qbtn{background:#d97706;margin-top:10px}
.cbtn{background:#1e2d3b;margin-top:8px}
</style>
</head>
<body>
<div class="hdr">
<h2>Pharmacy COC Master V5</h2>
<p>Age-Specific Diagnostics + 1st/2nd Line Dose, Frequency, Duration & Contraindications</p>
</div>
<div class="box">
<label>1. Blueprint Theme / Mode:</label>
<select id="theme" onchange="upd()">
<option value="Unlimited Disease to Cure">0. Unlimited Disease-to-Cure (ማንኛውም በሽታ)</option>
<option value="Dose Calculations">1. Dose Calculations & Math (የመድኃኒት ስሌት)</option>
<option value="Theme 1: Pharmaceutical Sciences (42.5%)">2. Pharmaceutical Sciences (42.5%)</option>
<option value="Theme 2: Pharmaceutical Care (35.0%)">3. Pharmaceutical Care (35.0%)</option>
<option value="Theme 3: Dispensing & Drug Info (13.75%)">4. Dispensing & Drug Info (13.75%)</option>
<option value="Theme 4: Supply Management (6.25%)">5. Supply Management (6.25%)</option>
<option value="Theme 5: Pharmacy Law & Ethics (2.5%)">6. Pharmacy Law & Ethics (2.5%)</option>
</select>
<label>2. Select Disease or Course (ወይም ከታች ይጻፉ):</label>
<select id="course"></select>
<label>3. Type ANY Other Disease or Formula (ያልተገደበ ይጻፉ):</label>
<input type="text" id="topic" placeholder="e.g. Brucellosis, Anthrax, Rabies, DKA...">
<button id="btn" onclick="gen('note')">Generate Deep Detailed Note (ዝርዝር ኖት አውጣ)</button>
<div id="nBox" class="res">
<div id="nTxt"></div>
<button class="qbtn" id="qBtn" onclick="gen('mcq')">Practice COC MCQs (ጥያቄዎችን ስራ)</button>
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
"Meningitis (Bacterial, Viral, Fungal, Parasitic by Age)",
"Pneumonia (CAP, HAP, VAP, Aspiration by Age)",
"Tuberculosis (Pulmonary, Extrapulmonary, MDR-TB)",
"Malaria (P. falciparum, P. vivax, Severe, Pregnancy)",
"Typhoid & Paratyphoid Fever",
"HIV/AIDS & Opportunistic Infections (PCP, Toxo, Crypto)",
"Urinary Tract Infections (Cystitis, Pyelonephritis)",
"Sepsis & Septic Shock (Neonatal, Pediatric, Adult)",
"Infective Endocarditis (Native vs Prosthetic)",
"Diarrhea, Dysentery, Cholera, Giardiasis, Amoebiasis",
"Viral Hepatitis (A, B, C, D, E)",
"STIs (Syphilis, Gonorrhea, Chlamydia, Herpes)",
"Skin & Soft Tissue Infections (Cellulitis, Impetigo)",
"Osteomyelitis & Septic Arthritis (by Age Group)",
"Hypertension (Primary, Secondary, Emergency)",
"Heart Failure (HFrEF, HFpEF, Acute HF)",
"Ischemic Heart Disease (Angina, NSTEMI, STEMI)",
"Arrhythmias (AFib, SVT, Ventricular)",
"DVT, Pulmonary Embolism & Stroke",
"Dyslipidemia & Rheumatic Heart Disease (RHD)",
"Bronchial Asthma (Acute & Chronic)",
"COPD (Acute Exacerbation & Chronic)",
"Peptic Ulcer Disease (H. pylori vs NSAID) & GERD",
"Liver Cirrhosis (Ascites, SBP, Encephalopathy)",
"Diabetes Mellitus (Type 1, Type 2, GDM, DKA, HHS)",
"Thyroid Disorders (Hypo/Hyperthyroidism, Storm)",
"Acute Kidney Injury (AKI) & Chronic Kidney Disease",
"Epilepsy & Status Epilepticus (by Age Group)",
"Psychiatric Disorders (Depression, Schizophrenia, Bipolar)",
"Anemias (IDA, Megaloblastic, Sickle Cell, Hemolytic)",
"Rheumatoid Arthritis, Osteoarthritis & Gout",
"OB/GYN (Preeclampsia/Eclampsia, PPH, Sepsis)",
"Pediatrics (Neonatal Sepsis, SAM, Croup, Otitis Media)"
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
