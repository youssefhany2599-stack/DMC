const i18n = {
  logout:        {en:"Logout", ar:"تسجيل الخروج"},
  welcome:       {en:"Welcome to DMC", ar:"مرحبًا بك في DMC"},
  chooseInterface:{en:"Please choose the interface you want to operate Now", ar:"من فضلك اختر الواجهة التي تريد تشغيلها الآن"},
  points:        {en:"Points", ar:"النقاط"},
  vouchers:      {en:"Vouchers", ar:"القسائم"},
  merchantCenter:{en:"Merchant Center", ar:"مركز التجار"},
  programs:      {en:"Programs", ar:"برامج"},
  searchByName:  {en:"Search by name..", ar:"ابحث بالاسم.."},
  transactions:  {en:"Transactions", ar:"المعاملات"},
  today:         {en:"Today", ar:"اليوم"},
  filter:        {en:"Filter", ar:"فلتر"},
  burn:          {en:"Burn", ar:"حرق"},
  id:            {en:"ID", ar:"المعرف"},
  couponCol:     {en:"COUPON", ar:"الكوبون"},
  offer:         {en:"OFFER", ar:"العرض"},
  created:       {en:"CREATED", ar:"تاريخ الإنشاء"},
  mobile:        {en:"MOBILE", ar:"رقم الموبايل"},
  status:        {en:"STATUS", ar:"الحالة"},
  value:         {en:"VALUE", ar:"القيمة"},
  burned:        {en:"Burned", ar:"محروق"},
  coupon:        {en:"Coupon", ar:"الكوبون"},
  mobileNumber:  {en:"Mobile Number", ar:"رقم الموبايل"},
  mobileHint:    {en:"Mobile number e.g. 01212345678", ar:"رقم الموبايل مثال 01212345678"},
  date:          {en:"Date", ar:"التاريخ"},
  search:        {en:"Search", ar:"بحث"},
  clear:         {en:"Clear", ar:"مسح"},
  redeem:        {en:"Redeem", ar:"استرداد"},
  nationalId:    {en:"National ID", ar:"الرقم القومي"},
  nationalIdHint:{en:"Enter the last 6 digits of your National ID (e.g. 303385)", ar:"ادخل آخر 6 أرقام من الرقم القومي (مثال: 303385)"},
  couponNumber:  {en:"Coupon Number", ar:"رقم الكوبون"},
  reset:         {en:"Reset", ar:"إعادة تعيين"},
  back:          {en:"Back", ar:"رجوع"},
  getCode:       {en:"Get Verification Code", ar:"الحصول على كود التحقق"},
  otpCode:       {en:"Verification Code", ar:"كود التحقق"},
  resendIn:      {en:"Resend code in", ar:"إعادة إرسال الكود خلال"},
  verifyRedeem:  {en:"Verify & Burn", ar:"تحقق واحرق"},
  burnedMsg:     {en:"Burned successfully.", ar:"تم الحرق بنجاح."},
  noTransactions:{en:"No transactions yet", ar:"لا توجد معاملات بعد"},
  stepMobile:    {en:"Mobile Number", ar:"رقم الموبايل"},
  stepAmount:    {en:"Redeem Amount", ar:"مبلغ الاستبدال"},
  stepOtp:       {en:"Verification", ar:"التحقق"},
  stepResult:    {en:"Result", ar:"النتيجة"},
  verify:        {en:"Verify", ar:"تحقق"},
  walletFor:     {en:"Wallet for", ar:"محفظة رقم"},
  redeemAmount:  {en:"Redemption Amount (EGP)", ar:"مبلغ الاستبدال (بالجنيه)"},
  resultSuccess: {en:"Redemption completed successfully", ar:"تمت عملية الاستبدال بنجاح"},
  txNumber:      {en:"Transaction Number", ar:"رقم العملية"},
  redeemedAmount:{en:"Redeemed Amount", ar:"مبلغ الاستبدال"},
  newRedemption: {en:"New Redemption", ar:"عملية استبدال جديدة"},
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

/* ===================== VOUCHER REDEEM DIALOG ===================== */
const dg = document.getElementById("dg");
const vmobile = document.getElementById("vmobile"), nid = document.getElementById("nid"), cp = document.getElementById("cp");
const vgetcode = document.getElementById("vgetcode"), vconfirm = document.getElementById("vconfirm");
const votp = document.getElementById("votp"), msg = document.getElementById("msg");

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
  startCountdown(document.getElementById("vtimer"), 54);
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
  const emptyRow = document.getElementById("emptyRow");
  emptyRow.hidden = real.length > 0;
}

/* ===================== VOUCHERS FILTER ===================== */
const fb = document.getElementById("fb"), fpanel = document.getElementById("fpanel");
fb.onclick = (e)=>{ e.stopPropagation(); fpanel.classList.toggle("show"); };
document.addEventListener("click", (e)=>{
  if (!fpanel.contains(e.target) && e.target !== fb) fpanel.classList.remove("show");
});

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
    if ((start || end)){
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
document.getElementById("dl").onclick = ()=>{
  const rows = [...document.querySelectorAll("#rows tr")].filter(r=> !r.hidden && r.id !== "emptyRow");
  const csv = rows.map(r=> [...r.cells].map(c=> `"${c.textContent}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
  a.download = "transactions.csv";
  a.click();
};

/* ===================== CIB POINTS WIZARD ===================== */
const pmobile = document.getElementById("pmobile"), pverify = document.getElementById("pverify");
const pamount = document.getElementById("pamount"), pgetcode = document.getElementById("pgetcode");
const potp = document.getElementById("potp"), pconfirm = document.getElementById("pconfirm");

function showPStep(n){
  document.querySelectorAll(".steps .step").forEach(s=> s.classList.toggle("on", parseInt(s.dataset.step,10) <= n));
  ["pane1","pane2","pane3","pane4"].forEach((id,i)=> document.getElementById(id).classList.toggle("on", i+1 === n));
}

pmobile.oninput = ()=>{ pverify.disabled = pmobile.value.trim().length < 10; };

pverify.onclick = ()=>{
  document.getElementById("pmobileShow").textContent = pmobile.value;
  pamount.value = "";
  pgetcode.disabled = true;
  showPStep(2);
};

pamount.oninput = ()=>{ pgetcode.disabled = pamount.value.trim().length === 0; };

pgetcode.onclick = ()=>{
  potp.value = "";
  pconfirm.disabled = true;
  showPStep(3);
  startCountdown(document.getElementById("ptimer"), 54);
};

potp.oninput = ()=>{ pconfirm.disabled = potp.value.trim().length < 4; };

pconfirm.onclick = ()=>{
  const txNumber = "PWP-" + (100000 + Math.floor(Math.random()*899999));
  document.getElementById("ptx").textContent = txNumber;
  document.getElementById("pamt").textContent = pamount.value + " EGP";
  showPStep(4);
};

document.getElementById("pnew").onclick = ()=>{
  pmobile.value = ""; pamount.value = ""; potp.value = "";
  pverify.disabled = true;
  showPStep(1);
};

applyLang();
updateEmptyState();
