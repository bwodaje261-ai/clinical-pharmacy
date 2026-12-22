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
