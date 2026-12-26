const i18n = {
  logout:          {en:"Logout", ar:"تسجيل الخروج"},
  welcome:         {en:"Welcome to DMC", ar:"مرحبًا بك في DMC"},
  chooseInterface: {en:"Please choose the interface you want to operate Now", ar:"من فضلك اختر الواجهة التي تريد تشغيلها الآن"},
  points:          {en:"Points", ar:"النقاط"},
  vouchers:        {en:"Vouchers", ar:"القسائم"},
  merchantCenter:  {en:"Merchant Center", ar:"مركز التجار"},
  programs:        {en:"Programs", ar:"برامج"},
  searchByName:    {en:"Search by name..", ar:"ابحث بالاسم.."},
  transactions:    {en:"Transactions", ar:"المعاملات"},
  today:           {en:"Today", ar:"اليوم"},
  filter:          {en:"Filter", ar:"فلتر"},
  burn:            {en:"Burn", ar:"حرق"},
  id:              {en:"ID", ar:"المعرف"},
  couponCol:       {en:"COUPON", ar:"الكوبون"},
  walletCol:       {en:"WALLET CODE", ar:"كود المحفظة"},
  offer:           {en:"OFFER", ar:"العرض"},
  created:         {en:"CREATED", ar:"تاريخ الإنشاء"},
  mobile:          {en:"MOBILE", ar:"رقم الموبايل"},
  status:          {en:"STATUS", ar:"الحالة"},
  value:           {en:"VALUE", ar:"القيمة"},
  burned:          {en:"Burned", ar:"محروق"},
  redeemed:        {en:"Redeemed", ar:"تم الاستبدال"},
  coupon:          {en:"Coupon", ar:"الكوبون"},
  mobileNumber:    {en:"Mobile Number", ar:"رقم الموبايل"},
  mobileHint:      {en:"Mobile number e.g. 01212345678", ar:"رقم الموبايل مثال 01212345678"},
  date:            {en:"Date", ar:"التاريخ"},
  search:          {en:"Search", ar:"بحث"},
  clear:           {en:"Clear", ar:"مسح"},
  redeem:          {en:"Redeem", ar:"استرداد"},
  nationalId:      {en:"National ID", ar:"الرقم القومي"},
  nationalIdHint:  {en:"Enter the last 6 digits of your National ID (e.g. 303385)", ar:"ادخل آخر 6 أرقام من الرقم القومي (مثال: 303385)"},
  couponNumber:    {en:"Coupon Number", ar:"رقم الكوبون"},
  reset:           {en:"Reset", ar:"إعادة تعيين"},
  back:            {en:"Back", ar:"رجوع"},
  continue:        {en:"Continue", ar:"متابعة"},
  close:           {en:"Close", ar:"إغلاق"},
  getCode:         {en:"Get Verification Code", ar:"الحصول على كود التحقق"},
  otpCode:         {en:"Verification Code", ar:"كود التحقق"},
  resendIn:        {en:"Resend code in", ar:"إعادة إرسال الكود خلال"},
  verifyRedeem:    {en:"Verify & Burn", ar:"تحقق واحرق"},
  verifyPoints:    {en:"Verify & Redeem", ar:"تحقق واستبدل"},
  burnedMsg:       {en:"Burned successfully.", ar:"تم الحرق بنجاح."},
  noTransactions:  {en:"No transactions yet", ar:"لا توجد معاملات بعد"},
  verify:          {en:"Verify", ar:"تحقق"},
  walletCode:      {en:"Wallet Code", ar:"كود المحفظة"},
  walletHint:      {en:"Enter wallet code (e.g. 1111111)", ar:"ادخل كود المحفظة (مثال: 1111111)"},
  redeemedMsg:     {en:"Redeemed successfully.", ar:"تم الاستبدال بنجاح."},
  redeemAmount:    {en:"Redemption Amount (EGP)", ar:"مبلغ الاستبدال (بالجنيه)"},
  resultSuccess:   {en:"Redemption completed successfully", ar:"تمت عملية الاستبدال بنجاح"},
  txNumber:        {en:"Transaction Number", ar:"رقم العملية"},
  redeemedAmount:  {en:"Redeemed Amount", ar:"مبلغ الاستبدال"},
  newRedemption:   {en:"New Redemption", ar:"عملية استبدال جديدة"},
  step1Sub:        {en:"Step 1: Enter mobile number", ar:"خطوة 1: إدخال رقم الموبايل"},
  step2Sub:        {en:"Step 2: Multiple wallets alert", ar:"خطوة 2: تنبيه بوجود أكثر من محفظة"},
  step3Sub:        {en:"Step 3: SMS sent with wallet codes and points", ar:"خطوة 3: تصل رسالة SMS للعميل بأرقام المحافظ والنقاط"},
  step4Sub:        {en:"Step 4: Enter wallet code and details", ar:"خطوة 4: إدخال كود المحفظة والبيانات"},
  step5Sub:        {en:"Step 5: Verification (OTP)", ar:"خطوة 5: التحقق (OTP)"},
  multiWalletWarn: {
    en:"More than one wallet is linked to this customer. Please ask the customer for the wallet code.",
    ar:"يوجد أكثر من محفظة مرتبطة بالعميل. يرجى طلب معرفة كود المحفظة من العميل."
  },
  viewSms:         {en:"View SMS Sent", ar:"عرض رسالة SMS"},
  smsIntro:        {
    en:"You have more than one wallet. Choose a wallet code to redeem:",
    ar:"لديك أكثر من محفظة. اختر كود المحفظة للاستبدال:"
  },
  pts:             {en:"pts", ar:"نقطة"},
  egp:             {en:"EGP", ar:"جنيه"},
  smsTapHint:      {
    en:"Tip: Tap any wallet above to fill its code in the next step.",
    ar:"ملاحظة: اضغط على أي محفظة بالأعلى لتعبئة الكود تلقائيًا في الخطوة التالية."
  },
};

let lang = "en";

function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if (i18n[key]) el.textContent = i18n[key][lang];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[key]) el.placeholder = i18n[key][lang];
  });
  document.getElementById("lang").textContent = lang === "en" ? "🌐︎ العربية" : "🌐︎ English";
  document.querySelectorAll(".langlabel").forEach(el=> el.textContent = lang === "en" ? "AR" : "EN");
}

document.getElementById("lang").onclick = toggleLang;
document.querySelectorAll(".langbtn2").forEach(b=> b.onclick = toggleLang);
function toggleLang(){ lang = lang === "en" ? "ar" : "en"; applyLang(); }

// navigation between sections
document.querySelectorAll("[data-go]").forEach(e=>{
  e.onclick = ()=>{
    document.querySelectorAll("section").forEach(s=> s.classList.toggle("on", s.id === e.dataset.go));
    window.scrollTo(0,0);
  };
});

// today's date
(function(){
  const d = new Date();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  document.querySelectorAll(".todayDate").forEach(el=>{
    el.textContent = `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
  });
})();

function pad(n){ return String(n).padStart(2,"0"); }

function nowStamp(){
  const d = new Date();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let h = d.getHours(), ampm = h >= 12 ? "PM" : "AM";
  h = h % 12; if (h === 0) h = 12;
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()} ${h}:${pad(d.getMinutes())} ${ampm}`;
}

function startCountdown(el, seconds, onDone){
  let s = seconds;
  el.textContent = `00:${pad(s)}`;
  const t = setInterval(()=>{
    s--;
    if (s <= 0){ clearInterval(t); if (onDone) onDone(); return; }
    el.textContent = `00:${pad(s)}`;
  }, 1000);
  return t;
}

function parseRowDate(str){
  const m = str.match(/(\d{1,2}) (\w+), (\d{4}) (\d{1,2}):(\d{2}) (AM|PM)/);
  if (!m) return null;
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let [, day, monthName, year, hour, min, ampm] = m;
  let h = parseInt(hour,10) % 12;
  if (ampm === "PM") h += 12;
  const mi = months.indexOf(monthName);
  if (mi === -1) return null;
  return new Date(parseInt(year,10), mi, parseInt(day,10), h, parseInt(min,10));
}

function exportTableCsv(tbodyId, filename){
  const rows = [...document.querySelectorAll(`#${tbodyId} tr`)].filter(r=> !r.hidden && !r.querySelector(".empty"));
  const csv = rows.map(r=> [...r.cells].map(c=> `"${c.textContent}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
  a.download = filename;
  a.click();
}

/* ===================== VOUCHER REDEEM DIALOG ===================== */
const dg = document.getElementById("dg");
const vmobile = document.getElementById("vmobile"), nid = document.getElementById("nid"), cp = document.getElementById("cp");
const vgetcode = document.getElementById("vgetcode"), vconfirm = document.getElementById("vconfirm");
const votp = document.getElementById("votp"), msg = document.getElementById("msg");
let vTimerHandle = null;

function showVPane(n){
  document.getElementById("vpane1").classList.toggle("on", n===1);
  document.getElementById("vpane2").classList.toggle("on", n===2);
}

document.getElementById("open").onclick = ()=>{
  vmobile.value = ""; nid.value = ""; cp.value = ""; votp.value = ""; msg.textContent = "";
  showVPane(1);
  checkVStep1();
  dg.showModal();
};
document.querySelector("#dg .x").onclick = ()=> dg.close();

function checkVStep1(){
  const ok = vmobile.value.trim().length >= 10 && nid.value.length === 6 && cp.value.trim().length > 0;
  vgetcode.disabled = !ok;
}
vmobile.oninput = nid.oninput = cp.oninput = checkVStep1;

document.getElementById("vreset").onclick = ()=>{
  vmobile.value = ""; nid.value = ""; cp.value = "";
  checkVStep1();
};

vgetcode.onclick = ()=>{
  showVPane(2);
  votp.value = "";
  vconfirm.disabled = true;
  if (vTimerHandle) clearInterval(vTimerHandle);
  vTimerHandle = startCountdown(document.getElementById("vtimer"), 54);
};

document.getElementById("vback").onclick = ()=> showVPane(1);

votp.oninput = ()=>{ vconfirm.disabled = votp.value.trim().length < 4; };

vconfirm.onclick = ()=>{
  addBurnedRow(vmobile.value, cp.value);
  msg.textContent = i18n.burnedMsg[lang];
  setTimeout(()=> dg.close(), 700);
};

function addBurnedRow(mobile, couponNumber){
  const tbody = document.getElementById("rows");
  const newId = 7000000 + Math.floor(Math.random()*999999);
  const digits = mobile.replace(/\D/g,"");
  const maskedMobile = "********" + digits.slice(-3);
  const tr = document.createElement("tr");
  tr.className = "new-row";
  tr.innerHTML = `<td>${newId}</td><td>${couponNumber}</td><td>-</td><td>${nowStamp()}</td><td>${maskedMobile}</td><td data-i18n="burned">${i18n.burned[lang]}</td><td>-</td>`;
  tbody.prepend(tr);
  updateEmptyState();
}

function updateEmptyState(){
  const tbody = document.getElementById("rows");
  const real = [...tbody.querySelectorAll("tr")].filter(tr=> tr.id !== "emptyRow");
  document.getElementById("emptyRow").hidden = real.length > 0;
}

/* ===================== VOUCHERS FILTER ===================== */
const fb = document.getElementById("fb"), fpanel = document.getElementById("fpanel");
fb.onclick = (e)=>{ e.stopPropagation(); fpanel.classList.toggle("show"); };

document.getElementById("fsearch").onclick = ()=>{
  const idQ = document.getElementById("fid").value.trim().toLowerCase();
  const couponQ = document.getElementById("fcoupon").value.trim().toLowerCase();
  const mobileQ = document.getElementById("fmobile").value.trim().toLowerCase();
  const startQ = document.getElementById("fstart").value;
  const endQ = document.getElementById("fend").value;
  const start = startQ ? new Date(startQ + "T00:00:00") : null;
  const end = endQ ? new Date(endQ + "T23:59:59") : null;

  document.querySelectorAll("#rows tr").forEach(tr=>{
    if (tr.id === "emptyRow") return;
    const c = tr.cells;
    const id = c[0].textContent.toLowerCase();
    const coupon = c[1].textContent.toLowerCase();
    const created = c[3].textContent;
    const mobile = c[4].textContent.toLowerCase();
    let visible = true;
    if (idQ && !id.includes(idQ)) visible = false;
    if (couponQ && !coupon.includes(couponQ)) visible = false;
    if (mobileQ && !mobile.includes(mobileQ)) visible = false;
    if (start || end){
      const d = parseRowDate(created);
      if (d){
        if (start && d < start) visible = false;
        if (end && d > end) visible = false;
      }
    }
    tr.hidden = !visible;
  });
  fpanel.classList.remove("show");
};

document.getElementById("fclear").onclick = ()=>{
  ["fid","fcoupon","fmobile","fstart","fend"].forEach(id=> document.getElementById(id).value = "");
  document.querySelectorAll("#rows tr").forEach(tr=>{ if (tr.id !== "emptyRow") tr.hidden = false; });
};

/* ===================== POINTS FILTER & CSV ===================== */
const pfb = document.getElementById("pfb"), pfpanel = document.getElementById("pfpanel");
pfb.onclick = (e)=>{ e.stopPropagation(); pfpanel.classList.toggle("show"); };

document.addEventListener("click", (e)=>{
  if (!fpanel.contains(e.target) && e.target !== fb) fpanel.classList.remove("show");
  if (!pfpanel.contains(e.target) && e.target !== pfb) pfpanel.classList.remove("show");
});

document.getElementById("pfsearch").onclick = ()=>{
  const idQ = document.getElementById("pfid").value.trim().toLowerCase();
  const walletQ = document.getElementById("pfwallet").value.trim().toLowerCase();
  const mobileQ = document.getElementById("pfmobile").value.trim().toLowerCase();
  const startQ = document.getElementById("pfstart").value;
  const endQ = document.getElementById("pfend").value;
  const start = startQ ? new Date(startQ + "T00:00:00") : null;
  const end = endQ ? new Date(endQ + "T23:59:59") : null;

  document.querySelectorAll("#prows tr").forEach(tr=>{
    if (tr.id === "pemptyRow") return;
    const c = tr.cells;
    const id = c[0].textContent.toLowerCase();
    const wallet = c[1].textContent.toLowerCase();
    const created = c[2].textContent;
    const mobile = c[3].textContent.toLowerCase();
    let visible = true;
    if (idQ && !id.includes(idQ)) visible = false;
    if (walletQ && !wallet.includes(walletQ)) visible = false;
    if (mobileQ && !mobile.includes(mobileQ)) visible = false;
    if (start || end){
      const d = parseRowDate(created);
      if (d){
        if (start && d < start) visible = false;
        if (end && d > end) visible = false;
      }
    }
    tr.hidden = !visible;
  });
  pfpanel.classList.remove("show");
};

document.getElementById("pfclear").onclick = ()=>{
  ["pfid","pfwallet","pfmobile","pfstart","pfend"].forEach(id=> document.getElementById(id).value = "");
  document.querySelectorAll("#prows tr").forEach(tr=>{ if (tr.id !== "pemptyRow") tr.hidden = false; });
};

// search programs list (vouchers + points)
document.getElementById("s").oninput = (e)=>{
  const q = e.target.value.toLowerCase();
  const match = "cib".includes(q) || "قسائم cib".includes(q);
  document.querySelector("#vouchers .prog").hidden = !match;
  document.getElementById("progCount").textContent = match ? "1" : "0";
};
document.getElementById("sp").oninput = (e)=>{
  const q = e.target.value.toLowerCase();
  const match = "cib points".includes(q);
  document.querySelector("#points .prog").hidden = !match;
  document.getElementById("progCountP").textContent = match ? "1" : "0";
};

// CSV download
document.getElementById("dl").onclick = ()=> exportTableCsv("rows", "voucher-transactions.csv");
document.getElementById("pdl").onclick = ()=> exportTableCsv("prows", "points-transactions.csv");

/* ===================== CIB POINTS REDEEM DIALOG ===================== */
const pdg = document.getElementById("pdg");
const pmobile = document.getElementById("pmobile");
const pwallet = document.getElementById("pwallet");
const pamount = document.getElementById("pamount");
const pgetcode = document.getElementById("pgetcode");
const potp = document.getElementById("potp");
const pconfirm = document.getElementById("pconfirm");
const pmsg = document.getElementById("pmsg");
let pTimerHandle = null;

function showPPane(n){
  document.getElementById("ppane1").classList.toggle("on", n === 1);
  document.getElementById("ppane2").classList.toggle("on", n === 2);
}

function checkPStep1(){
  const ok = pmobile.value.trim().length >= 10 && pwallet.value.trim().length > 0 && pamount.value.trim().length > 0;
  pgetcode.disabled = !ok;
}

function addPointsRow(txNumber, mobile, walletCode, amount){
  const tbody = document.getElementById("prows");
  const digits = mobile.replace(/\D/g,"");
  const maskedMobile = "********" + digits.slice(-3);
  const tr = document.createElement("tr");
  tr.className = "new-row";
  tr.innerHTML = `<td>${txNumber}</td><td>${walletCode}</td><td>${nowStamp()}</td><td>${maskedMobile}</td><td data-i18n="redeemed">${i18n.redeemed[lang]}</td><td>${amount} ${i18n.egp[lang]}</td>`;
  tbody.prepend(tr);
  updatePEmptyState();
}

function updatePEmptyState(){
  const tbody = document.getElementById("prows");
  const real = [...tbody.querySelectorAll("tr")].filter(tr=> tr.id !== "pemptyRow");
  document.getElementById("pemptyRow").hidden = real.length > 0;
}

document.getElementById("popen").onclick = ()=>{
  pmobile.value = "";
  pwallet.value = "";
  pamount.value = "";
  potp.value = "";
  pmsg.textContent = "";
  showPPane(1);
  checkPStep1();
  pdg.showModal();
};
document.querySelector("#pdg .x").onclick = ()=> pdg.close();

pmobile.oninput = pwallet.oninput = pamount.oninput = checkPStep1;

document.getElementById("preset").onclick = ()=>{
  pmobile.value = "";
  pwallet.value = "";
  pamount.value = "";
  checkPStep1();
};

pgetcode.onclick = ()=>{
  showPPane(2);
  potp.value = "";
  pconfirm.disabled = true;
  if (pTimerHandle) clearInterval(pTimerHandle);
  pTimerHandle = startCountdown(document.getElementById("ptimer"), 54);
};

document.getElementById("pback").onclick = ()=> showPPane(1);

potp.oninput = ()=>{ pconfirm.disabled = potp.value.trim().length < 4; };

pconfirm.onclick = ()=>{
  const txNumber = "PWP-" + (100000 + Math.floor(Math.random()*899999));
  addPointsRow(txNumber, pmobile.value.trim(), pwallet.value.trim(), pamount.value.trim());
  pmsg.textContent = i18n.redeemedMsg[lang];
  setTimeout(()=> pdg.close(), 700);
};

applyLang();
updateEmptyState();
updatePEmptyState();
