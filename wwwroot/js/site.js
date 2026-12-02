// CONTACT_EMAIL: replace with the real address before going live.
const CONTACT_EMAIL = "info@example.com";
const T = {
ar: {
brand:"الألياف الضوئية", n_home:"الرئيسية", n_how:"بتشتغل إزاي", n_types:"الأنواع", n_uses:"الاستخدامات", n_contact:"تواصل معانا",
foot:"موقع تعريفي عن الألياف الضوئية",
h1:"الألياف الضوئية", intro:"إزاي الإنترنت والبيانات بتسافر حوالين العالم بسرعة الضوء جوه خيط رفيع من الزجاج.", cta:"اعرف بتشتغل إزاي",
why_t:"يعني إيه ألياف ضوئية؟",
why_p:"الألياف الضوئية خيوط رفيعة جداً من الزجاج النقي، سمكها تقريباً زي شعرة. بنبعت جواها نبضات ضوء، والنبضة دي بتمثل صفر أو واحد. الضوء مبيتأثرش بالتشويش الكهربائي وبيفقد طاقة أقل بكتير من الكهرباء في أسلاك النحاس، فالإشارة بتوصل لمسافات أبعد وبسرعة أكبر.",
st1:"كم/ث تقريباً سرعة الضوء في الزجاج", st2:"سمك قلب الليف أحادي النمط", st3:"زمن الوصول في اتجاه واحد",
how_t:"الضوء بيمشي جوه الشعرة إزاي؟",
how_p:"الليف له قلب (core) وحواليه طبقة اسمها الكسوة (cladding) معامل انكسارها أقل. لما الضوء يخبط في حدود القلب بزاوية كبيرة كفاية، بيرجع ينعكس بالكامل وميخرجش بره. ده اسمه الانعكاس الداخلي الكلي. حرّك السلايدر وشوف الفرق.",
angle:"زاوية السقوط", how_p2:"الزاوية الحرجة حوالي 81° لقلب معامله 1.48 وكسوة معاملها 1.46. لو الزاوية أقل منها، جزء من الضوء بيهرب للكسوة.",
tir_ok:"انعكاس داخلي كلي: الضوء محبوس جوه القلب.", tir_no:"أقل من الزاوية الحرجة: جزء من الضوء بيتسرب للكسوة.",
c_t:"حاسبة زمن الوصول", c_p:"الضوء في الزجاج أبطأ من الفراغ لأن معامل الانكسار حوالي 1.5، فسرعته حوالي 200,000 كم/ث.",
dist:"المسافة", c_fiber:"في الليف (اتجاه واحد)", c_vac:"في الفراغ", c_rt:"رايح جاي (ليف)", c_note:"الزمن ده مش شامل تأخير الأجهزة والراوترات.",
ty_t:"أنواع الألياف", sm_t:"أحادي النمط (Single-mode)", sm_p:"قلب رفيع جداً (حوالي 9 ميكرون) بيعدّي فيه مسار واحد للضوء. مناسب للمسافات الطويلة جداً زي الكابلات بين المدن والقارات.",
mm_t:"متعدد الأنماط (Multi-mode)", mm_p:"قلب أعرض (50 أو 62.5 ميكرون) بتعدّي فيه مسارات كتير للضوء. أرخص ومناسب للمسافات القصيرة زي المباني ومراكز البيانات.",
cmp_t:"مقارنة سريعة", r_core:"سمك القلب", r_dist:"المسافة", r_dist_s:"عشرات ومئات الكيلومترات", r_dist_m:"لحد كيلومتر أو أقل", r_cost:"التكلفة", r_cost_s:"أعلى", r_cost_m:"أقل",
u_t:"بنستخدمها في إيه؟",
u1t:"الإنترنت والاتصالات", u1p:"كابلات بحرية وأرضية بتوصل الدول ببعض، وإنترنت البيت (FTTH) اللي بيوصل لحد شقتك.",
u2t:"مراكز البيانات", u2p:"آلاف السيرفرات بتتوصل ببعض بألياف قصيرة وسريعة جداً.",
u3t:"الطب", u3p:"المناظير الطبية بتستخدم ألياف عشان توصّل الضوء جوه الجسم وترجّع الصورة للدكتور.",
u4t:"التليفزيون والصناعة", u4p:"نقل قنوات البث، وحساسات في المصانع والكباري بتقيس الحرارة والإجهاد.",
k_t:"تواصل معانا", k_p:"ابعتلنا رسالتك وهنرد عليك في أقرب وقت.", k_name:"الاسم", k_mail:"الإيميل", k_msg:"رسالتك", k_send:"ابعت",
k_note:"الزرار ده بيفتح تطبيق الإيميل عندك برسالة جاهزة. الموقع نفسه مبيخزنش أي بيانات."
},
en: {
brand:"Fiber Optics", n_home:"Home", n_how:"How it works", n_types:"Types", n_uses:"Uses", n_contact:"Contact",
foot:"An educational website about fiber optics",
h1:"Fiber Optics", intro:"How internet data crosses the world at the speed of light through a thin strand of glass.", cta:"See how it works",
why_t:"What is optical fiber?",
why_p:"Optical fiber is a very thin strand of pure glass, about as thick as a hair. We send pulses of light through it, and each pulse stands for a zero or a one. Light is not disturbed by electrical noise and loses far less energy than electricity in copper wire, so the signal travels farther and faster.",
st1:"km/s, roughly, speed of light in glass", st2:"core of single-mode fiber", st3:"one-way latency",
how_t:"How does light travel inside the strand?",
how_p:"The fiber has a core with a layer around it called cladding, which has a lower refractive index. When light hits the core boundary at a shallow enough angle, it reflects completely and cannot escape. This is total internal reflection. Move the slider to see the difference.",
angle:"Angle of incidence", how_p2:"The critical angle is about 81° for a core of 1.48 and cladding of 1.46. Below it, part of the light leaks into the cladding.",
tir_ok:"Total internal reflection: the light is trapped in the core.", tir_no:"Below the critical angle: some light leaks into the cladding.",
c_t:"Latency calculator", c_p:"Light is slower in glass than in vacuum because the refractive index is about 1.5, so it moves at roughly 200,000 km/s.",
dist:"Distance", c_fiber:"In fiber (one way)", c_vac:"In vacuum", c_rt:"Round trip (fiber)", c_note:"This does not include delays in equipment and routers.",
ty_t:"Types of fiber", sm_t:"Single-mode", sm_p:"A very thin core (about 9 microns) carries a single light path. Used for very long distances such as links between cities and continents.",
mm_t:"Multi-mode", mm_p:"A wider core (50 or 62.5 microns) carries many light paths. Cheaper, and used for short runs such as buildings and data centers.",
cmp_t:"Quick comparison", r_core:"Core size", r_dist:"Distance", r_dist_s:"Tens to hundreds of km", r_dist_m:"Up to about 1 km", r_cost:"Cost", r_cost_s:"Higher", r_cost_m:"Lower",
u_t:"Where is it used?",
u1t:"Internet and telecom", u1p:"Undersea and land cables link countries, and home internet (FTTH) reaches right into your flat.",
u2t:"Data centers", u2p:"Thousands of servers are connected by short, very fast fibers.",
u3t:"Medicine", u3p:"Endoscopes use fibers to carry light inside the body and bring the image back to the doctor.",
u4t:"TV and industry", u4p:"Carrying broadcast channels, and sensors in factories and bridges that measure heat and strain.",
k_t:"Contact us", k_p:"Send us a message and we will reply as soon as we can.", k_name:"Name", k_mail:"Email", k_msg:"Your message", k_send:"Send",
k_note:"This button opens your email app with a ready message. The site itself stores no data."
}};
let L = new URLSearchParams(location.search).get("lang") || localStorage.lang || "ar";
const $ = s => document.querySelector(s);
const fmt = ms => ms < 1 ? ms.toFixed(3) + " ms" : ms.toFixed(2) + " ms";
function render() {
  const t = T[L];
  document.documentElement.lang = L; document.documentElement.dir = L == "ar" ? "rtl" : "ltr";
  document.title = t.brand;
  $("#lang").textContent = L == "ar" ? "English" : "العربية";
  document.querySelectorAll("[data-i]").forEach(e => e.textContent = t[e.dataset.i]);
  if ($("#cnote")) $("#cnote").textContent = t.k_note;
  if ($("#km")) calc(); if ($("#ang")) draw();
}
$("#lang").onclick = () => { L = L == "ar" ? "en" : "ar"; localStorage.lang = L; render(); };
function calc() {
  const km = +$("#km").value; $("#kmv").textContent = km.toLocaleString(L == "ar" ? "ar-EG" : "en-US");
  const f = km / 200000 * 1000, v = km / 299792.458 * 1000;
  $("#r1").textContent = fmt(f); $("#r2").textContent = fmt(v); $("#r3").textContent = fmt(2 * f);
}
const crit = Math.asin(1.46 / 1.48);
function draw() {
  const a = +$("#ang").value; $("#angv").textContent = a;
  const ok = a * Math.PI / 180 >= crit;
  $("#tirmsg").textContent = T[L][ok ? "tir_ok" : "tir_no"]; $("#tirmsg").className = ok ? "ok" : "bad";
}
if ($("#km")) $("#km").oninput = calc;
if ($("#ang")) {
  $("#ang").oninput = draw;
  const cv = $("#cv"), cx = cv.getContext("2d"), W = 860, H = 260, y1 = 70, y2 = 190; let ph = 0;
  (function frame() {
    const a = +$("#ang").value * Math.PI / 180, ok = a >= crit, dx = Math.max((y2 - y1) * Math.tan(a), 20);
    cx.fillStyle = "#1a2a5a"; cx.fillRect(0, 0, W, H); cx.fillStyle = "#2d4fb0"; cx.fillRect(0, y1, W, y2 - y1);
    cx.fillStyle = "#9aa6d1"; cx.font = "14px sans-serif"; cx.fillText("cladding", 8, 20); cx.fillText("core", 8, y1 + 20);
    cx.strokeStyle = "#27e0c3"; cx.lineWidth = 3; cx.beginPath(); let x = 0, down = true; cx.moveTo(0, y1);
    const path = [[0, y1]]; let n = 0;
    while (x < W && n < 40) { x += dx; const y = down ? y2 : y1; path.push([x, y]); down = !down; n++;
      if (!ok && n >= 2) { path.push([x + 50, y + (y == y2 ? 55 : -55)]); break; } }
    path.forEach(p => cx.lineTo(p[0], p[1])); cx.stroke();
    ph = (ph + 4) % W; const t = ph / dx, seg = Math.floor(t), fr = t - seg;
    const py = seg % 2 == 0 ? y1 + (y2 - y1) * fr : y2 - (y2 - y1) * fr;
    if (ok || seg < 2) { cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(ph, py, 6, 0, 7); cx.fill(); }
    requestAnimationFrame(frame);
  })();
}
if ($("#cf")) $("#cf").onsubmit = e => { e.preventDefault();
  const s = encodeURIComponent("Website message from " + $("#cn").value);
  const b = encodeURIComponent($("#cm").value + "\n\n" + $("#cn").value + " <" + $("#ce").value + ">");
  location.href = `mailto:${CONTACT_EMAIL}?subject=${s}&body=${b}`; };
render();
