/* أجهزة الجسم: رسومات SVG بسيطة مرسومة للتطبيق */
const SYS_SVG = {
  heart: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 56S12 44 12 28c0-7 6-12 12-12 5 0 8 3 8 3s3-3 8-3c6 0 12 5 12 12 0 16-20 28-20 28z" fill="#f3d6d6" stroke="#b23b3b" stroke-width="1.6"/><path d="M32 19v37" stroke="#b23b3b" stroke-width="1.2" opacity=".5"/><path d="M14 30h36" stroke="#b23b3b" stroke-width="1.2" opacity=".5"/><path d="M28 16c0-6 3-9 7-9s6 3 6 7" stroke="#b23b3b" stroke-width="3" stroke-linecap="round"/><path d="M40 14c5-3 9-2 11 1" stroke="#b23b3b" stroke-width="2.6" stroke-linecap="round"/><path d="M23 34c3-2 6-2 9 0 3-2 6-2 9 0" stroke="#b23b3b" stroke-width="1.4"/></svg>',
  lungs: '<svg viewBox="0 0 64 64" fill="none"><rect x="29" y="6" width="6" height="16" rx="3" fill="#cfe6ea" stroke="#2f7f8f" stroke-width="1.6"/><path d="M32 20v6" stroke="#2f7f8f" stroke-width="2"/><path d="M32 26l-9 5M32 26l9 5" stroke="#2f7f8f" stroke-width="2" stroke-linecap="round"/><path d="M23 30c-7 2-11 9-11 17 0 6 3 9 7 9 5 0 8-4 8-11 0-5 0-13-4-15z" fill="#8fc9d4" stroke="#2f7f8f" stroke-width="1.6"/><path d="M41 30c7 2 11 9 11 17 0 6-3 9-7 9-5 0-8-4-8-11 0-5 0-13 4-15z" fill="#8fc9d4" stroke="#2f7f8f" stroke-width="1.6"/><path d="M12 56h40" stroke="#2f7f8f" stroke-width="2.6" stroke-linecap="round" opacity=".8"/></svg>',
  stomach: '<svg viewBox="0 0 64 64" fill="none"><path d="M26 10v8c0 6-12 8-12 20 0 9 7 16 16 16s16-6 16-15c0-8-6-11-6-17" fill="#f0b27a" stroke="#b9772f" stroke-width="2"/><path d="M26 10h10" stroke="#b9772f" stroke-width="3" stroke-linecap="round"/></svg>',
  liver: '<svg viewBox="0 0 64 64" fill="none"><path d="M10 26c8-8 26-10 40-4 4 2 4 8 0 12-8 8-24 12-34 8-6-2-8-10-6-16z" fill="#a9603f" stroke="#7a3f27" stroke-width="2"/><path d="M32 24v18" stroke="#7a3f27" stroke-width="2" opacity=".6"/></svg>',
kidney: '<svg viewBox="0 0 64 64" fill="none"><g transform="translate(1,3) scale(0.56)"><path d="M24 10c10 0 16 9 16 22s-6 22-16 22c-8 0-13-7-13-15 0-4 2-7 2-7s-2-3-2-7c0-8 5-15 13-15z" fill="#e7bcc5" stroke="#8e4b5c" stroke-width="2.6"/><path d="M22 20c6 0 10 6 10 12s-4 12-10 12c-5 0-8-4-8-9s5-15 8-15z" fill="#c98b9a" stroke="#8e4b5c" stroke-width="2.2"/></g><g transform="translate(63,3) scale(-0.56,0.56)"><path d="M24 10c10 0 16 9 16 22s-6 22-16 22c-8 0-13-7-13-15 0-4 2-7 2-7s-2-3-2-7c0-8 5-15 13-15z" fill="#e7bcc5" stroke="#8e4b5c" stroke-width="2.6"/><path d="M22 20c6 0 10 6 10 12s-4 12-10 12c-5 0-8-4-8-9s5-15 8-15z" fill="#c98b9a" stroke="#8e4b5c" stroke-width="2.2"/></g><path d="M20 33c1 4 4 6 6 9" stroke="#8e4b5c" stroke-width="2.2" stroke-linecap="round"/><path d="M44 33c-1 4-4 6-6 9" stroke="#8e4b5c" stroke-width="2.2" stroke-linecap="round"/><path d="M26 42h12c2 0 3 1.6 3 3.6 0 3.6-3.6 7.4-9 7.4s-9-3.8-9-7.4c0-2 1-3.6 3-3.6z" fill="#e7bcc5" stroke="#8e4b5c" stroke-width="2"/><path d="M32 53v7" stroke="#8e4b5c" stroke-width="2.6" stroke-linecap="round"/></svg>',
  brain: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 14c-6 0-10 5-10 10 0 3 1 5 3 7-2 2-3 5-3 8 0 6 5 11 11 11h18c6 0 11-5 11-11 0-3-1-6-3-8 2-2 3-4 3-7 0-5-4-10-10-10-3 0-5 1-7 3-2-2-4-3-7-3z" fill="#e3b6c4" stroke="#9b6479" stroke-width="2"/><path d="M32 18v30M24 26h8M34 34h8" stroke="#9b6479" stroke-width="1.6" opacity=".8"/></svg>',
  bone: '<svg viewBox="0 0 64 64" fill="none"><path d="M22 18a6 6 0 1 0-6 6l24 24a6 6 0 1 0 6 6 6 6 0 1 0-6-6L16 24a6 6 0 0 0 6-6z" fill="#f2ead8" stroke="#a9946f" stroke-width="2"/></svg>',
  skin: '<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="20" width="48" height="24" rx="10" fill="#f5c9a8" stroke="#c98f6a" stroke-width="2"/><path d="M18 32h28" stroke="#c98f6a" stroke-width="1.5" opacity=".6"/><circle cx="26" cy="28" r="2" fill="#c98f6a" opacity=".6"/><circle cx="38" cy="36" r="2" fill="#c98f6a" opacity=".6"/></svg>',
  gland: '<svg viewBox="0 0 64 80" fill="none"><ellipse cx="32" cy="10" rx="8.6" ry="9.6" fill="#f6ece0" stroke="#8e6a4b" stroke-width="1.6"/><rect x="27.6" y="18" width="8.8" height="7" fill="#f6ece0" stroke="#8e6a4b" stroke-width="1.4"/><path d="M21 24h22q5 0 5 5v32q0 5-5 5H21q-5 0-5-5V29q0-5 5-5z" fill="#fbf4ea" stroke="#8e6a4b" stroke-width="1.6"/><path d="M28.2 24.6c0-2 1.7-3.4 3.8-3.4s3.8 1.4 3.8 3.4-1.7 3.8-3.8 3.8-3.8-1.8-3.8-3.8z" fill="#8a6ad1" stroke="#5b3fa0" stroke-width="1"/><path d="M30 43.6c4-2.4 9.4-2.2 12.6.4-2.2 4.2-8.4 5.4-12.6 3.2z" fill="#e0a33b" stroke="#a9741f" stroke-width="1"/><path d="M23.4 50.6c3.2 0 4.8 2.6 4.8 6.2s-1.6 6.2-4.8 6.2c-2.4 0-3.8-2-3.8-4.4 0-1.3.6-2.1.6-2.1s-.6-.8-.6-2.1c0-2.4 1.4-3.8 3.8-3.8z" fill="#e7bcc5" stroke="#8e4b5c" stroke-width="1.2"/><path d="M40.6 50.6c-3.2 0-4.8 2.6-4.8 6.2s1.6 6.2 4.8 6.2c2.4 0 3.8-2 3.8-4.4 0-1.3-.6-2.1-.6-2.1s.6-.8.6-2.1c0-2.4-1.4-3.8-3.8-3.8z" fill="#e7bcc5" stroke="#8e4b5c" stroke-width="1.2"/><path d="M18.4 46.4l5-1.4 2.2 3.8-5 1.4z" fill="#e0a33b" stroke="#a9741f" stroke-width="1"/><path d="M45.6 46.4l-5-1.4-2.2 3.8 5 1.4z" fill="#e0a33b" stroke="#a9741f" stroke-width="1"/></svg>',
};

const SYS_INFO = [
  { k: "heart", ar: "القلب والدورة الدموية" },
  { k: "lungs", ar: "الجهاز التنفسي" },
  { k: "stomach", ar: "الجهاز الهضمي" },
  { k: "liver", ar: "الكبد" },
  { k: "kidney", ar: "الكلى والمسالك" },
  { k: "brain", ar: "المخ والأعصاب" },
  { k: "bone", ar: "العظام والمفاصل" },
  { k: "skin", ar: "الجلد" },
  { k: "gland", ar: "الغدد والهرمونات" }
];

/* تحديد جهاز الكلمة من معناها ومجموعتها */
const SYS_RULES = [
  ["heart", /(card|heart|arter|vein|valve|ventricle|vascular|atheroscler|ischem|angina|arrhythm|tachycard|bradycard|embol|aneurysm|hypertens|hypotens|thromb|blood pressure|stethoscope|pericard|systole|diastole)/i],
  ["lungs", /(pneum|pulmon|bronch|asthma|respir|dyspn|apnea|hypox|sputum|pleur|alveol|trachea|larynx|thorax|tubercul|cough|wheez|oxygen|ventilat|airway|flu|spirometr)/i],
  ["liver", /(hepat|liver|jaundic|cirrhos|bile|biliary|gallbladder|chole|steatos|bilirubin|transamin|splenomegal|glycogen|lobule)/i],
  ["stomach", /(gastr|intestin|colon|bowel|duoden|esophag|ulcer|appendic|diarrh|constipat|nause|endoscop|rectum|digest|diverticul|dyspep|hematem|melena|ileus|volvul|proctit|sigmoid)/i],
  ["kidney", /(nephr|renal|kidney|dialysis|hematur|proteinur|cystit|urethra|bladder|urine|urinary|urolog|diuretic|glomerul|creatinin|oligur|uremi)/i],
  ["brain", /(neur|brain|mening|encephal|seizure|epilep|stroke|migrain|paralys|dementia|concussion|nerve|synapse|cortex|delirium|hippocamp|thalam|dopamine|serotonin|intracranial|cerebell)/i],
  ["bone", /(oste|arthr|bone|fractur|ligament|tendon|joint|muscl|myalg|fibromyal|scolios|skelet|femur|tibia|fibula|pelvis|spine|skull|clavicle|scapula|humerus|rheumat)/i],
  ["skin", /(dermat|skin|eczem|psorias|wound|lesion|abscess|cyst|rash|burn|erythem|urticar|melanoma|cellulit|debridement)/i],
  ["gland", /(thyroid|thyrox|goiter|insulin|hormone|diabet|glycem|obes|endocrin|adrenal|pituitary|gland|metabol|pancrea|aldosteron|progesteron|prolactin|oxytocin|melatonin|glucagon|parathyroid|cortisol|estrogen|testosteron)/i]
];

function systemOf(w) {
  const t = w.en + " " + (w.ar || "");
  for (const [k, re] of SYS_RULES) if (re.test(t)) return k;
  return null;
}
