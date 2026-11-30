"use strict";
// Sarkari Madad - voice-first scheme finder. Runs with no API keys.
const $ = (id) => document.getElementById(id);
const CODES = { en: "en-IN", te: "te-IN", hi: "hi-IN" };

// ---------- Text in 3 languages ----------
const T = {
  en: {
    tagline: "Tell me about yourself. I will find government schemes for you.",
    tap: "Tap the mic and speak", listening: "Listening...",
    welcome: "Namaste. Tell me about yourself in your own words: your age, your work, your family. I will find schemes for you.",
    askAge: "How old are you?",
    askOcc: "What work do you do? For example farmer, student or daily worker.",
    askGender: "Are you a man or a woman?",
    isRight: "Is that right? Say yes or no.",
    again: "Okay, please tell me about yourself again.",
    noise: "I could not hear clearly. Please move to a quieter place and say it again.",
    typeNow: "The mic is not working. Please type below.",
    noSR: "Voice does not work in this browser. Please use Chrome or type below.",
    micDenied: "Microphone permission is blocked. Allow the mic in browser settings, or type below.",
    noMatch: "Sorry, I could not find a matching scheme. Please ask at your Mandal office.",
    intro: "Here are schemes you may get.",
    likely: "Likely eligible", maybe: "Maybe, please check",
    where: "Where to apply:", docs: "Bring these documents:",
    disclaimer: "This is guidance, not a final decision. Please confirm at the office.",
    nextPrompt: "Say repeat, slower, next, or start over.",
    noMore: "There are no more schemes.",
    placeholder: "Or type here: I am 62, widow, farmer, 2 acres"
  },
  te: {
    tagline: "మీ గురించి చెప్పండి. మీకు వర్తించే ప్రభుత్వ పథకాలు నేను వెతుకుతాను.",
    tap: "మైక్ నొక్కి మాట్లాడండి", listening: "వింటున్నాను...",
    welcome: "నమస్కారం. మీ వయసు, మీ పని, మీ కుటుంబం గురించి మీ మాటల్లో చెప్పండి. మీకు వర్తించే పథకాలు నేను వెతుకుతాను.",
    askAge: "మీ వయసు ఎంత?",
    askOcc: "మీరు ఏ పని చేస్తారు? ఉదాహరణకు రైతు, విద్యార్థి లేదా కూలీ.",
    askGender: "మీరు పురుషులా లేదా మహిళా?",
    isRight: "ఇది సరైనదేనా? అవును లేదా కాదు అని చెప్పండి.",
    again: "సరే, మళ్ళీ మీ గురించి చెప్పండి.",
    noise: "నాకు స్పష్టంగా వినిపించలేదు. దయచేసి నిశ్శబ్దమైన చోటికి వెళ్లి మళ్ళీ చెప్పండి.",
    typeNow: "మైక్ పని చేయడం లేదు. దయచేసి కింద టైప్ చేయండి.",
    noSR: "ఈ బ్రౌజర్‌లో వాయిస్ పని చేయదు. Chrome వాడండి లేదా కింద టైప్ చేయండి.",
    micDenied: "మైక్ అనుమతి లేదు. బ్రౌజర్ సెట్టింగ్స్‌లో మైక్ అనుమతించండి లేదా కింద టైప్ చేయండి.",
    noMatch: "క్షమించండి, సరిపోయే పథకం కనిపించలేదు. దయచేసి మీ మండల కార్యాలయంలో అడగండి.",
    intro: "మీకు వర్తించే అవకాశం ఉన్న పథకాలు ఇవి.",
    likely: "వర్తించే అవకాశం ఎక్కువ", maybe: "ఉండవచ్చు, దయచేసి సరిచూసుకోండి",
    where: "ఎక్కడ అప్లై చేయాలి:", docs: "తీసుకెళ్లాల్సిన పత్రాలు:",
    disclaimer: "ఇది కేవలం మార్గదర్శనం, తుది నిర్ణయం కాదు. దయచేసి కార్యాలయంలో నిర్ధారించుకోండి.",
    nextPrompt: "మళ్ళీ వినాలంటే రిపీట్, నెమ్మదిగా కావాలంటే స్లో, తర్వాతి పథకాలకు నెక్స్ట్, కొత్తగా మొదలుపెట్టాలంటే స్టార్ట్ ఓవర్ అనండి.",
    noMore: "ఇంకా పథకాలు లేవు.",
    placeholder: "లేదా ఇక్కడ టైప్ చేయండి: నా వయసు 62, వితంతువు, రైతు, 2 ఎకరాలు"
  },
  hi: {
    tagline: "अपने बारे में बताइए। मैं आपके लिए सरकारी योजनाएँ ढूँढूँगा।",
    tap: "माइक दबाकर बोलिए", listening: "सुन रहा हूँ...",
    welcome: "नमस्ते। अपनी उम्र, अपना काम और परिवार के बारे में अपने शब्दों में बताइए। मैं आपके लिए योजनाएँ ढूँढूँगा।",
    askAge: "आपकी उम्र कितनी है?",
    askOcc: "आप क्या काम करते हैं? जैसे किसान, छात्र या मज़दूर।",
    askGender: "आप पुरुष हैं या महिला?",
    isRight: "क्या यह सही है? हाँ या नहीं बोलिए।",
    again: "ठीक है, कृपया अपने बारे में फिर से बताइए।",
    noise: "मुझे साफ़ सुनाई नहीं दिया। कृपया शांत जगह जाकर फिर से बोलिए।",
    typeNow: "माइक काम नहीं कर रहा। कृपया नीचे टाइप कीजिए।",
    noSR: "इस ब्राउज़र में आवाज़ काम नहीं करती। Chrome इस्तेमाल करें या नीचे टाइप करें।",
    micDenied: "माइक की अनुमति बंद है। ब्राउज़र सेटिंग में माइक की अनुमति दें या नीचे टाइप करें।",
    noMatch: "माफ़ कीजिए, कोई मिलती-जुलती योजना नहीं मिली। कृपया अपने मंडल कार्यालय में पूछिए।",
    intro: "ये योजनाएँ आपको मिल सकती हैं।",
    likely: "पात्र होने की संभावना ज़्यादा", maybe: "शायद, कृपया जाँच लें",
    where: "कहाँ आवेदन करें:", docs: "ये कागज़ साथ ले जाएँ:",
    disclaimer: "यह सिर्फ़ मार्गदर्शन है, अंतिम फ़ैसला नहीं। कृपया कार्यालय में पुष्टि कर लें।",
    nextPrompt: "दोबारा सुनने के लिए रिपीट, धीरे के लिए स्लो, अगली योजनाओं के लिए नेक्स्ट, या नए सिरे से शुरू करने के लिए स्टार्ट ओवर बोलिए।",
    noMore: "और योजनाएँ नहीं हैं।",
    placeholder: "या यहाँ टाइप करें: मेरी उम्र 62 है, विधवा, किसान, 2 एकड़"
  }
};

const DOCS = {
  aadhaar: { en: "Aadhaar card", te: "ఆధార్ కార్డు", hi: "आधार कार्ड" },
  bank: { en: "Bank passbook", te: "బ్యాంకు పాస్‌బుక్", hi: "बैंक पासबुक" },
  land: { en: "Land papers (pattadar passbook)", te: "భూమి పత్రాలు (పట్టాదార్ పాస్‌బుక్)", hi: "ज़मीन के कागज़ (पट्टादार पासबुक)" },
  death: { en: "Husband's death certificate", te: "భర్త మరణ ధృవీకరణ పత్రం", hi: "पति का मृत्यु प्रमाणपत्र" },
  ration: { en: "Ration card", te: "రేషన్ కార్డు", hi: "राशन कार्ड" },
  photo: { en: "Passport photo", te: "పాస్‌పోర్ట్ ఫోటో", hi: "पासपोर्ट फोटो" },
  income: { en: "Income certificate", te: "ఆదాయ ధృవీకరణ పత్రం", hi: "आय प्रमाणपत्र" },
  caste: { en: "Caste certificate (if applicable)", te: "కుల ధృవీకరణ పత్రం (వర్తిస్తే)", hi: "जाति प्रमाणपत्र (यदि लागू हो)" },
  marks: { en: "Marks memo and college ID", te: "మార్కుల మెమో, కాలేజీ ఐడీ", hi: "मार्कशीट और कॉलेज आईडी" },
  disab: { en: "Disability certificate", te: "వైకల్య ధృవీకరణ పత్రం", hi: "विकलांगता प्रमाणपत्र" },
  address: { en: "Address proof", te: "చిరునామా రుజువు", hi: "पते का प्रमाण" },
  mobile: { en: "Mobile number linked to Aadhaar", te: "ఆధార్‌కు లింక్ అయిన మొబైల్ నంబర్", hi: "आधार से जुड़ा मोबाइल नंबर" }
};
const WHERE = {
  mandal: { en: "Mandal office or Mee Seva centre", te: "మండల కార్యాలయం లేదా మీ సేవా కేంద్రం", hi: "मंडल कार्यालय या मीसेवा केंद्र" },
  csc: { en: "Common Service Centre or Mee Seva centre", te: "కామన్ సర్వీస్ సెంటర్ లేదా మీ సేవా కేంద్రం", hi: "कॉमन सर्विस सेंटर या मीसेवा केंद्र" },
  bank: { en: "Your bank branch", te: "మీ బ్యాంకు శాఖ", hi: "आपकी बैंक शाखा" },
  college: { en: "Your college office or the scholarship portal", te: "మీ కాలేజీ కార్యాలయం లేదా స్కాలర్‌షిప్ పోర్టల్", hi: "आपका कॉलेज कार्यालय या छात्रवृत्ति पोर्टल" },
  gas: { en: "Nearest LPG gas agency", te: "దగ్గరలోని ఎల్‌పీజీ గ్యాస్ ఏజెన్సీ", hi: "नज़दीकी एलपीजी गैस एजेंसी" }
};

// Pieces for the "is that right?" read-back
const SAY = {
  age: { en: (n) => `You are ${n} years old`, te: (n) => `మీ వయసు ${n} సంవత్సరాలు`, hi: (n) => `आपकी उम्र ${n} साल है` },
  gender: { en: { male: "a man", female: "a woman" }, te: { male: "పురుషులు", female: "మహిళ" }, hi: { male: "पुरुष", female: "महिला" } },
  occ: {
    en: { farmer: "a farmer", student: "a student", worker: "a daily worker", other: "doing other work" },
    te: { farmer: "రైతు", student: "విద్యార్థి", worker: "కూలీ", other: "ఇతర పని" },
    hi: { farmer: "किसान", student: "छात्र", worker: "मज़दूर", other: "अन्य काम" }
  },
  widow: { en: "a widow", te: "వితంతువు", hi: "विधवा" },
  disabled: { en: "with a disability", te: "దివ్యాంగులు", hi: "विकलांगता के साथ" },
  noRation: { en: "without a ration card", te: "రేషన్ కార్డు లేదు", hi: "राशन कार्ड नहीं है" },
  land: { en: (n) => `with ${n} acres of land`, te: (n) => `${n} ఎకరాల భూమి`, hi: (n) => `${n} एकड़ ज़मीन` }
};

// ---------- Understanding speech (keywords in 3 languages + Roman script) ----------
const NUMW = {
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  bees: 20, tees: 30, chalis: 40, pachas: 50, saath: 60, sattar: 70, assi: 80,
  iravai: 20, muppai: 30, nalabhai: 40, yabhai: 50, aravai: 60, debbhai: 70, enabhai: 80,
  "అరవై": 60, "డెబ్బై": 70, "యాభై": 50, "నలభై": 40, "ముప్పై": 30, "ఇరవై": 20, "ఎనభై": 80,
  "साठ": 60, "सत्तर": 70, "पचास": 50, "चालीस": 40, "तीस": 30, "बीस": 20, "अस्सी": 80
};
const W = {
  female: ["woman", "women", "female", "lady", "girl", "widow", "mother", "she", "mahila", "aurat", "vidhava", "vidhwa", "amma", "ammayi", "stree", "మహిళ", "ఆడ", "అమ్మ", "వితంతు", "విధవ", "महिला", "औरत", "विधवा", "लड़की", "स्त्री"],
  male: ["man", "male", "boy", "gentleman", "purush", "aadmi", "admi", "abbayi", "పురుష", "మగ", "అబ్బాయి", "पुरुष", "आदमी", "लड़का", "मर्द"],
  widow: ["widow", "vidhava", "vidhwa", "విధవ", "వితంతు", "विधवा", "husband died", "husband passed", "husband expired", "bharta chanipoyadu", "భర్త చనిపోయ", "पति का देहांत", "पति की मृत्यु"],
  farmer: ["farmer", "farming", "agriculture", "cultivator", "cultivation", "kisan", "kheti", "rythu", "raithu", "rytu", "రైతు", "వ్యవసాయ", "किसान", "खेती"],
  student: ["student", "studying", "college", "school", "padhai", "vidyarthi", "chaduvu", "btech", "degree", "intermediate", "విద్యార్థి", "చదువు", "छात्र", "विद्यार्थी", "पढ़ाई"],
  worker: ["worker", "labour", "labor", "labourer", "coolie", "kooli", "daily wage", "mazdoor", "majdoor", "driver", "delivery", "construction", "vendor", "tailor", "కూలీ", "కూలి", "మజ్దూర్", "मजदूर", "मज़दूर", "दिहाड़ी", "कामगार"],
  disabled: ["disabled", "disability", "handicapped", "divyang", "vikalang", "viklang", "blind", "దివ్యాంగ", "వికలాంగ", "दिव्यांग", "विकलांग"],
  yes: ["yes", "yeah", "yep", "correct", "right", "ok", "okay", "haan", "han", "sahi", "avunu", "avnu", "అవును", "సరే", "హాఁ", "हाँ", "हां", "सही", "जी"],
  no: ["no", "nope", "nahi", "nahin", "kaadu", "kadu", "ledu", "wrong", "కాదు", "లేదు", "తప్పు", "नहीं", "गलत"],
  repeat: ["repeat", "again", "dobara", "malli", "రిపీట్", "మళ్ళీ", "दोबारा", "फिर से", "रिपीट"],
  slow: ["slow", "slower", "dheere", "nemmadi", "స్లో", "నెమ్మదిగా", "धीरे", "स्लो"],
  next: ["next", "aage", "tarvata", "నెక్స్ట్", "తర్వాత", "आगे", "नेक्स्ट"],
  restart: ["start over", "restart", "new", "shuru", "modalu", "స్టార్ట్ ఓవర్", "మొదలు", "शुरू", "नया"]
};

function has(t, words) {
  return words.some((w) => /^[a-z ]+$/.test(w) ? new RegExp("\\b" + w + "\\b").test(t) : t.includes(w));
}
function normalize(text) {
  let t = text.toLowerCase()
    .replace(/[౦-౯]/g, (c) => c.charCodeAt(0) - 0xc66)
    .replace(/[०-९]/g, (c) => c.charCodeAt(0) - 0x966);
  for (const [w, n] of Object.entries(NUMW)) {
    t = /^[a-z]+$/.test(w) ? t.replace(new RegExp("\\b" + w + "\\b", "g"), n) : t.split(w).join(n);
  }
  return t;
}
function detectLang(text) {
  if (/[\u0C00-\u0C7F]/.test(text)) return "te";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
  const t = text.toLowerCase();
  if (/\b(naaku|naku|nenu|ledu|avunu|kaadu|vastunda|undi|ekaram|ekaralu|rythu|ela|enti)\b/.test(t)) return "te";
  if (/\b(mera|meri|main|mujhe|nahi|haan|hai|kya|kisan|saal|aap)\b/.test(t)) return "hi";
  return null;
}

// Pull facts (age, gender, work, land...) out of whatever the person said
function extract(text) {
  const t = normalize(text);
  const out = {};
  const landRe = /(\d+(?:\.\d+)?)\s*(acres?|ekar\S*|ఎకర\S*|एकड\S*)/;
  const lm = t.match(landRe);
  if (lm) out.land = parseFloat(lm[1]);
  const rest = t.replace(landRe, " ");
  let am = rest.match(/(\d{1,3})\s*(years?|yrs?|saal|sal|varsh|ella|ఏళ్ళ?\S*|సంవత్సర\S*|साल|वर्ष)/);
  if (!am) {
    const nums = (rest.match(/\d{1,3}/g) || []).map(Number).filter((n) => n >= 5 && n <= 110);
    if (nums.length) am = [null, nums[0]];
  }
  if (am) { const a = parseInt(am[1], 10); if (a >= 5 && a <= 110) out.age = a; }

  if (has(t, W.widow)) { out.widow = true; out.gender = "female"; }
  else if (has(t, W.female)) out.gender = "female";
  else if (has(t, W.male)) out.gender = "male";

  if (has(t, W.farmer) || (out.land > 0 && !has(t, W.student))) out.occ = "farmer";
  else if (has(t, W.student)) out.occ = "student";
  else if (has(t, W.worker)) out.occ = "worker";

  if (has(t, W.disabled)) out.disabled = true;
  if (/(ration|రేషన్|राशन).{0,25}(ledu|nahi|nahin|\bno\b|\bnot\b|లేదు|లేవు|नहीं)|(\bno\b|without|bina|बिना)\s+(ration|రేషన్|राशन)|(dont|don't|do not)\s+have\s+(a\s+)?ration/.test(t)) out.noRation = true;
  return out;
}

// ---------- Matching ----------
let SCHEMES = [];
function evaluate(s, p) {
  const r = s.rule;
  let maybe = !!r.income; // income is never asked, so these are always "maybe"
  const test = (known, ok) => { if (!known) { maybe = true; return true; } return ok; };
  if (r.minAge != null && !test(p.age != null, p.age >= r.minAge)) return null;
  if (r.maxAge != null && !test(p.age != null, p.age <= r.maxAge)) return null;
  if (r.occ && !test(!!p.occ, r.occ.includes(p.occ))) return null;
  if (r.gender && !test(!!p.gender, p.gender === r.gender)) return null;
  if (r.landMin != null && !test(p.land != null, p.land >= r.landMin)) return null;
  if (r.widow && !p.widow) return null;
  if (r.disabled && !p.disabled) return null;
  if (r.noRation && !p.noRation) return null;
  return { s, maybe };
}
function matchSchemes(p) {
  return SCHEMES.map((s) => evaluate(s, p)).filter(Boolean)
    .sort((a, b) => Number(a.maybe) - Number(b.maybe));
}

// ---------- App state ----------
let lang = "en", replyLang = "en";
let state = "idle"; // idle, story, ask_age, ask_occ, ask_gender, confirm, done
let profile = {}, asked = 0, retries = 0;
let voiceMode = false, listening = false, slow = false;
let matches = [], shown = 0, lastSpoken = "", sayId = 0, rec = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const t = (k) => T[replyLang][k];

function addMsg(who, text) {
  const d = document.createElement("div");
  d.className = "msg " + who;
  d.textContent = text;
  $("transcript").appendChild(d);
  d.scrollIntoView({ behavior: "smooth", block: "end" });
}

// ---------- Speaking ----------
function speak(text) {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) return resolve();
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = CODES[replyLang];
      u.rate = slow ? 0.75 : 0.95;
      const voices = speechSynthesis.getVoices();
      const v = voices.find((x) => x.lang === u.lang) || voices.find((x) => x.lang.startsWith(replyLang));
      if (v) u.voice = v;
      let done = false;
      const fin = () => { if (!done) { done = true; resolve(); } };
      u.onend = fin; u.onerror = fin;
      setTimeout(fin, Math.min(40000, 3000 + text.length * 120));
      speechSynthesis.speak(u);
    } catch (e) { resolve(); }
  });
}
async function say(text, opts = {}) {
  const id = ++sayId;
  stopListen();
  addMsg("bot", text);
  lastSpoken = text;
  await speak(text);
  if (id !== sayId) return; // something newer started
  if (opts.listen && voiceMode) listen();
}

// ---------- Listening ----------
function setListening(on) {
  listening = on;
  $("mic").classList.toggle("on", on);
  $("hint").textContent = on ? t("listening") : t("tap");
}
function stopListen() {
  if (rec) { rec.manual = true; try { rec.stop(); } catch (e) {} rec = null; }
  setListening(false);
  $("live").textContent = "";
}
function listen() {
  if (!SR) { addMsg("bot", t("noSR")); voiceMode = false; return; }
  stopListen();
  const r = new SR();
  rec = r;
  r.lang = lang === "auto" ? "en-IN" : CODES[lang];
  r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  let finalText = "", err = "";
  r.onstart = () => setListening(true);
  r.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i];
      if (res.isFinal) finalText += res[0].transcript; else interim += res[0].transcript;
    }
    $("live").textContent = finalText + interim;
  };
  r.onerror = (e) => { err = e.error; };
  r.onend = () => {
    setListening(false);
    $("live").textContent = "";
    if (r.manual) return;
    if (err === "not-allowed" || err === "service-not-allowed") {
      voiceMode = false; addMsg("bot", t("micDenied")); return;
    }
    if (finalText.trim()) { retries = 0; handleText(finalText.trim()); return; }
    retries++;
    if (retries <= 2) say(t("noise"), { listen: true });
    else { voiceMode = false; retries = 0; addMsg("bot", t("typeNow")); $("typeBox").focus(); }
  };
  try { r.start(); } catch (e) { addMsg("bot", t("typeNow")); }
}

// ---------- Conversation flow ----------
function resetSession() {
  profile = {}; asked = 0; retries = 0; matches = []; shown = 0; slow = false;
  $("transcript").innerHTML = ""; $("results").innerHTML = "";
}
function startSession(withWelcome) {
  resetSession();
  state = "story";
  if (withWelcome) say(t("welcome"), { listen: true });
}
function confirmText() {
  const L = replyLang, p = profile, parts = [];
  parts.push(p.age != null ? SAY.age[L](p.age) : "");
  if (p.gender) parts.push(SAY.gender[L][p.gender]);
  if (p.widow) parts.push(SAY.widow[L]);
  if (p.occ) parts.push(SAY.occ[L][p.occ]);
  if (p.land != null) parts.push(SAY.land[L](p.land));
  if (p.disabled) parts.push(SAY.disabled[L]);
  if (p.noRation) parts.push(SAY.noRation[L]);
  return parts.filter(Boolean).join(", ") + ". " + t("isRight");
}
function nextStep() {
  const need = [];
  if (profile.age == null) need.push(["ask_age", "askAge"]);
  if (!profile.occ) need.push(["ask_occ", "askOcc"]);
  if (!profile.gender) need.push(["ask_gender", "askGender"]);
  if (need.length && asked < 3) {
    asked++;
    state = need[0][0];
    say(t(need[0][1]), { listen: true });
  } else {
    state = "confirm";
    say(confirmText(), { listen: true });
  }
}
function localName(o) { return o[replyLang] || o.en; }

function renderCards() {
  const box = $("results");
  box.innerHTML = "";
  matches.slice(0, 8).forEach((m) => {
    const c = document.createElement("div");
    c.className = "card" + (m.maybe ? " maybe" : "");
    const docs = m.s.docs.map((d) => `<li>${DOCS[d][replyLang]}</li>`).join("");
    c.innerHTML =
      `<h3>${localName(m.s.name)}</h3>` +
      `<span class="badge">${m.maybe ? t("maybe") : t("likely")}</span>` +
      `<p>${localName(m.s.what)}</p>` +
      `<p><strong>${t("where")}</strong> ${WHERE[m.s.where][replyLang]}</p>` +
      `<strong>${t("docs")}</strong><ul>${docs}</ul>`;
    box.appendChild(c);
  });
  const n = document.createElement("p");
  n.className = "note"; n.textContent = t("disclaimer");
  box.appendChild(n);
}
function sentenceFor(m, i) {
  const docs = m.s.docs.map((d) => DOCS[d][replyLang]).join(", ");
  return `${i + 1}. ${localName(m.s.name)}. ${m.maybe ? t("maybe") : t("likely")}. ${localName(m.s.what)} ` +
    `${t("where")} ${WHERE[m.s.where][replyLang]}. ${t("docs")} ${docs}.`;
}
function giveResults() {
  matches = matchSchemes(profile);
  state = "done";
  if (!matches.length) { say(t("noMatch")); return; }
  renderCards();
  shown = Math.min(3, matches.length);
  const text = t("intro") + " " + matches.slice(0, shown).map(sentenceFor).join(" ") +
    " " + t("disclaimer") + " " + t("nextPrompt");
  say(text, { listen: true });
}

function handleText(text) {
  if (state === "idle") { resetSession(); state = "story"; }
  if (lang === "auto") { const d = detectLang(text); if (d) replyLang = d; }
  addMsg("you", text);
  const low = normalize(text);
  const e = extract(text);
  const merge = () => Object.assign(profile, e);

  switch (state) {
    case "story": merge(); nextStep(); break;
    case "ask_age": merge(); nextStep(); break;
    case "ask_occ": merge(); if (!profile.occ) profile.occ = "other"; nextStep(); break;
    case "ask_gender": merge(); nextStep(); break;
    case "confirm":
      if (has(low, W.no)) { profile = {}; asked = 0; state = "story"; say(t("again"), { listen: true }); }
      else if (has(low, W.yes)) giveResults();
      else { merge(); say(confirmText(), { listen: true }); }
      break;
    case "done":
      if (has(low, W.restart)) startSession(true);
      else if (has(low, W.slow)) { slow = true; say(lastSpoken, { listen: true }); }
      else if (has(low, W.repeat)) say(lastSpoken, { listen: true });
      else if (has(low, W.next)) {
        if (shown >= matches.length) { say(t("noMore") + " " + t("nextPrompt"), { listen: true }); break; }
        const chunk = matches.slice(shown, shown + 3);
        const txt = chunk.map((m, i) => sentenceFor(m, shown + i)).join(" ") + " " + t("nextPrompt");
        shown += chunk.length;
        say(txt, { listen: true });
      } else say(t("nextPrompt"), { listen: true });
      break;
  }
}

// ---------- UI wiring ----------
function setLang(l) {
  lang = l;
  if (l !== "auto") replyLang = l;
  document.querySelectorAll("#langs button").forEach((b) => b.classList.toggle("active", b.dataset.lang === l));
  $("tagline").textContent = t("tagline");
  $("hint").textContent = listening ? t("listening") : t("tap");
  $("typeBox").placeholder = t("placeholder");
}
document.querySelectorAll("#langs button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));

$("mic").onclick = () => {
  if (listening) { stopListen(); voiceMode = false; return; }
  voiceMode = true; retries = 0; sayId++;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (state === "idle") startSession(true); else listen();
};
$("typeForm").onsubmit = (ev) => {
  ev.preventDefault();
  const v = $("typeBox").value.trim();
  if (!v) return;
  $("typeBox").value = "";
  handleText(v);
};
$("restart").onclick = () => { stopListen(); startSession(true); };

const DEMOS = [
  "I am a 62 year old widow farmer with 2 acres",
  "I am a 19 year old male student",
  "I am a 35 year old man, daily wage worker, I do not have a ration card"
];
document.querySelectorAll(".demoBtn").forEach((b) => {
  b.onclick = () => {
    stopListen(); voiceMode = false; sayId++;
    resetSession(); state = "story";
    handleText(DEMOS[Number(b.dataset.i)]);
    setTimeout(() => handleText("yes"), 700);
  };
});

fetch("/api/status").then((r) => r.json()).then((s) => { $("status").textContent = s.message; }).catch(() => {});
fetch("schemes.json").then((r) => r.json()).then((d) => { SCHEMES = d; })
  .catch(() => addMsg("bot", "Could not load schemes.json"));
if (!SR) $("hint").textContent = T.en.noSR;
setLang("en");