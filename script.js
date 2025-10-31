
const translations = {
  en: {
    formHeader: "Submit Payment Recovery Report",
    victimInfo: "Victim Information",
    lblVictim: "Victim Name:",
    lblMobile: "Mobile No.",
    lblDate: "Scam Date:",
    lblAmount: "Amount Lost:",
    lblAttach: "Attach any screenshot or receipt if available:",
    lblHow: "How you paid (UPI, Netbanking, etc)",
    lblEmail: "Email Id:",
    lblState: "State:",
    submitBtn: "Submit Report"
  },
  hi: {
    formHeader: "पेमेंट रिकवरी रिपोर्ट सबमिट करें",
    victimInfo: "पीड़ित की जानकारी",
    lblVictim: "पीड़ित का नाम:",
    lblMobile: "मोबाइल नंबर:",
    lblDate: "धोखाधड़ी की तारीख:",
    lblAmount: "घटाया गया राशि:",
    lblAttach: "यदि उपलब्ध हो तो कोई स्क्रीनशॉट या रसीद संलग्न करें:",
    lblHow: "आपने कैसे भुगतान किया (UPI, नेटबैंकिंग, आदि)",
    lblEmail: "ईमेल आईडी:",
    lblState: "राज्य:",
    submitBtn: "रिपोर्ट सबमिट करें"
  },
  ta: { formHeader: "கட்டணம் மீட்பு அறிக்கை சமர்ப்பிக்கவும்", victimInfo: "பாதிக்கப்பட்டவர் தகவல்கள்", lblVictim: "பாதிக்கப்பட்டவரின் பெயர்:", lblMobile: "மொபைல் எண்:", lblDate: "ஏமாற்றத்துக்கான தேதி:", lblAmount: "இழந்த தொகை:", lblAttach: "கிராமச்சீட்டு அல்லது ரசீதினை இணைக்கவும்:", lblHow: "நீங்கள் எப்படி கட்டணம் செய்தீர்கள் (UPI, நெட்பேங்கிங், பிற)", lblEmail: "மின்னஞ்சல் ஐடி:", lblState: "மாநிலம்:", submitBtn: "அறிக்கை சமர்ப்பிக்கவும்" },
  te: { formHeader: "చెల్లింపు పునరుద్ధరణ నివేదిక 제출 చేయండి", victimInfo: "బ‌ల‌ప‌రిచిన వ్యక్తి సమాచారం", lblVictim: "బ‌ల‌ప‌రిచిన పేరు:", lblMobile: "మొబైల్ నం:", lblDate: "ఘొమాటు తేదీ:", lblAmount: "ఘటించిన మొత్తం:", lblAttach: "షాట్ లేదా రసీక్ ఉంటే జత చేయండి:", lblHow: "మీరు ఎలా చెల్లించారు (UPI, నెట్‌బాంకింగ్, మొదలైనవి)", lblEmail: "ఇమెయిల్ ID:", lblState: "రాష్ట్రం:", submitBtn: "నివేదిక సమర్పించండి" },
  kn: { formHeader: "ಭರ್ತಿ ಪಾವತಿ ಪೂರಕ ವರದಿ ಸಲ್ಲಿಸಿ", victimInfo: "ಪೀಡಿತ ಮಾಹಿತಿ", lblVictim: "ಪೀಡಿತನ ಹೆಸರು:", lblMobile: "ಮೊಬೈಲ್ ನಂ:", lblDate: "ತಾರುಖ್:", lblAmount: "ನಷ್ಟದ ಮೊತ್ತ:", lblAttach: "ಸ್ಕ್ರೀನ್ ಶಾಟ್ ಅಥವಾ ರಸೀದಿ ಇದ್ದರೆ ಸಂಯೋಜಿಸಿ:", lblHow: "ನೀವು ಹೇಗೆ ಪಾವತಿಸಿದರು (UPI, ನೆಟ್ಬ್ಯಾಂಕಿಂಗ್, ಇತ್ಯಾದಿ)", lblEmail: "ಇಮೇಲ್ ಐಡಿ:", lblState: "ರಾಜ್ಯ:", submitBtn: "ವರದಿ ಸಲ್ಲಿಸಿ" },
  ml: { formHeader: "പേയ്മെന്റ് റിക്കവറി റിപ്പോർട്ട് സബ്മിറ്റ് ചെയ്യുക", victimInfo: "ബാധിതന്റെ വിവരങ്ങൾ", lblVictim: "ബാധിതന്റെ പേര്:", lblMobile: "മൊബൈൽ നമ്പർ:", lblDate: "തട്ടിപ്പിന്റെ തീയതി:", lblAmount: "നഷ്ടമായ തുക:", lblAttach: "എന്തെങ്കിലും സ്ക്രീൻഷോട്ട് അല്ലെങ്കിൽ റെസിപ്റ്റ് ലഭ്യമാണ് എങ്കിൽ ചേർക്കുക:", lblHow: "നിങ്ങൾ എങ്ങനെ പേയ് ചെയ്തു (UPI, നെറ്റ്‌ബാങ്കിംഗ്, മുതലായവർ)", lblEmail: "ഇമെയിൽ ഐഡി:", lblState: "സംസ്ഥാനo:", submitBtn: "റിപ്പോർട്ട് സബ്മിറ്റ് ചെയ്യൂ" }
};

const states = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttarakhand","Uttar Pradesh","West Bengal","Delhi","Jammu and Kashmir","Ladakh","Puducherry"];
const stateSelect = document.getElementById('state');
states.forEach(s => { const o=document.createElement('option'); o.value=s; o.textContent=s; stateSelect.appendChild(o); });

const langBtn = document.getElementById('langBtn');
const langList = document.getElementById('langList');
langBtn.addEventListener('click', ()=>{ langList.style.display = (langList.style.display==='block')? 'none':'block'; });
document.querySelectorAll('#langList button').forEach(b=>{ b.addEventListener('click', ()=>{ applyLang(b.dataset.lang); langList.style.display='none'; }); });

function applyLang(lang){ const t = translations[lang] || translations.en;
  document.getElementById('formHeader').textContent = t.formHeader;
  document.getElementById('victimInfo').textContent = t.victimInfo;
  document.getElementById('lblVictim').textContent = t.lblVictim;
  document.getElementById('lblMobile').textContent = t.lblMobile;
  document.getElementById('lblDate').textContent = t.lblDate;
  document.getElementById('lblAmount').textContent = t.lblAmount;
  document.getElementById('lblAttach').textContent = t.lblAttach;
  document.getElementById('lblHow').textContent = t.lblHow;
  document.getElementById('lblEmail').textContent = t.lblEmail;
  document.getElementById('lblState').textContent = t.lblState;
  document.getElementById('submitBtn').textContent = t.submitBtn;
}

const fileInput = document.getElementById('files');
const thumbs = document.getElementById('thumbs');
fileInput.addEventListener('change', (e)=>{ thumbs.innerHTML=''; const files = Array.from(e.target.files).slice(0,10); files.forEach(f=>{ const div=document.createElement('div'); div.className='thumb'; if(f.type.startsWith('image/')){ const img=document.createElement('img'); img.src=URL.createObjectURL(f); img.onload=()=>URL.revokeObjectURL(img.src); div.appendChild(img); } else { div.textContent=f.name; div.title=f.name; } thumbs.appendChild(div); }); });

applyLang('hi');
document.addEventListener('click', function(e){ if(!document.getElementById('langBtn').contains(e.target) && !document.getElementById('langList').contains(e.target)){ document.getElementById('langList').style.display='none'; } });

const form = document.getElementById('recoveryForm');
form.addEventListener('submit', ()=>{ if(!document.getElementById('caseId')){ const input=document.createElement('input'); input.type='hidden'; input.name='caseId'; input.id='caseId'; input.value='CS-152952'; form.appendChild(input); } });
