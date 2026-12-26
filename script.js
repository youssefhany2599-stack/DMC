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
  date:          {en:"Date", ar:"التاريخ"},
  search:        {en:"Search", ar:"بحث"},
  clear:         {en:"Clear", ar:"مسح"},
  redeem:        {en:"Redeem", ar:"استرداد"},
  nationalId:    {en:"National ID", ar:"الرقم القومي"},
  nationalIdHint:{en:"Enter the last 6 digits of your National ID (e.g. 303385)", ar:"ادخل آخر 6 أرقام من الرقم القومي (مثال: 303385)"},
  couponNumber:  {en:"Coupon Number", ar:"رقم الكوبون"},
  voucherDetails:{en:"Get Voucher Details", ar:"عرض تفاصيل القسيمة"},
  burnedMsg:     {en:"Burned successfully.", ar:"تم الحرق بنجاح."},
  noTransactions:{en:"No transactions yet", ar:"لا توجد معاملات بعد"},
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
  document.getElementById("todayDate").textContent = `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
})();

// burn dialog
const dg = document.getElementById("dg"), nid = document.getElementById("nid"), cp = document.getElementById("cp");
const det = document.getElementById("det"), burnBtn = document.getElementById("burn"), msg = document.getElementById("msg");

document.getElementById("open").onclick = ()=>{
  nid.value = ""; cp.value = ""; msg.textContent = "";
  check();
  dg.showModal();
};
document.querySelector(".x").onclick = ()=> dg.close();

function check(){
  msg.textContent = "";
  const ok = nid.value.length === 6 && cp.value.trim().length > 0;
  det.disabled = burnBtn.disabled = !ok;
}
nid.oninput = cp.oninput = check;

det.onclick = ()=>{
  msg.textContent = i18n.burnedMsg[lang];
};

burnBtn.onclick = ()=>{
  addBurnedRow(nid.value, cp.value);
  msg.textContent = i18n.burnedMsg[lang];
  setTimeout(()=> dg.close(), 700);
};

function pad(n){ return String(n).padStart(2,"0"); }

function nowStamp(){
  const d = new Date();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let h = d.getHours(), ampm = h >= 12 ? "PM" : "AM";
  h = h % 12; if (h === 0) h = 12;
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()} ${h}:${pad(d.getMinutes())} ${ampm}`;
}

function addBurnedRow(nationalId, couponNumber){
  const tbody = document.getElementById("rows");
  const newId = 7000000 + Math.floor(Math.random()*999999);
  const maskedMobile = "********" + nationalId.slice(-3);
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

// filter panel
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

// search programs list
document.getElementById("s").oninput = (e)=>{
  const q = e.target.value.toLowerCase();
  const match = "alahly points".includes(q);
  document.querySelector(".prog").hidden = !match;
  document.getElementById("progCount").textContent = match ? "1" : "0";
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

applyLang();
updateEmptyState();
