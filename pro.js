(()=>{
const PK=KEY+'-pro',box=document.querySelector('.settings');let s={},pro=false;
try{s=JSON.parse(localStorage.getItem(PK))||{}}catch(e){}
box.innerHTML=`<details><summary><b>إعدادات محلي (النسخة المدفوعة)</b></summary>
<p class="muted" id="st"></p><p class="muted" id="pay"></p><button class="btn soft" id="ask">طلب رمز التفعيل</button>
<div class="field"><label>رمز التفعيل</label><input id="code" dir="ltr"></div>
<fieldset id="opts" style="border:0;padding:0"><div class="fields"><div class="field"><label>اللون الرئيسي</label><input type="color" id="c1"></div><div class="field"><label>لون الأزرار والعنوان</label><input type="color" id="c2"></div>
<div class="field full"><label>منتجاتي (سطر لكل منتج: الاسم | السعر)</label><textarea id="prods"></textarea></div></div></fieldset></details><datalist id="plist"></datalist>`;
const brand=document.createElement('div');brand.className='muted';brand.textContent='أُنشئت مجانًا بأداة Easemate';$('preview').append(brand);
$('code').value=s.code||'';$('c1').value=s.c1||C.mainColor||'#10233f';$('c2').value=s.c2||C.accentColor||'#246bfd';$('prods').value=s.prods||'';
if(C.price&&C.payTo)$('pay').textContent=`السعر: ${C.price}. ادفع عبر بنكيلي إلى ${C.payTo} ثم أرسل الإيصال مع رقم هاتف محلك.`;
const phone=()=>$('phone').value.replace(/\D/g,''),bytes=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const list=()=>$('prods').value.split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(x=>x[0]);
let why='';async function check(){let ok=false,key=false;why='';try{const k=await crypto.subtle.importKey('raw',bytes(C.publicKey),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);key=true;ok=!!phone()&&await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,bytes($('code').value.trim()),new TextEncoder().encode(phone()))}catch(e){}if(!ok&&$('code').value.trim())why=!phone()?'رقم الهاتف في أعلى الصفحة فارغ (استعمل الأرقام 0-9).':!key?'المفتاح العام في config.js ناقص أو غير صحيح.':'الرمز لا يطابق الرقم '+phone()+' أو المفتاح العام في config.js.';pro=ok;apply()}
function apply(){$('st').textContent=pro?'النسخة المدفوعة مفعلة.':why||'أدخل رقم هاتف محلك في الأعلى ثم رمز التفعيل.';$('opts').disabled=!pro;brand.style.display=pro?'none':'';
const r=document.documentElement.style;r.setProperty('--navy',pro?$('c1').value:C.mainColor||'#10233f');r.setProperty('--blue',pro?$('c2').value:C.accentColor||'#246bfd');
$('plist').replaceChildren(...(pro?list():[]).map(p=>new Option(p[0],p[0])))}
box.addEventListener('input',()=>{try{localStorage.setItem(PK,JSON.stringify({code:$('code').value,c1:$('c1').value,c2:$('c2').value,prods:$('prods').value}))}catch(e){}check()});
$('phone').addEventListener('input',check);$('importFile').addEventListener('change',()=>setTimeout(check,500));
$('rows').addEventListener('input',e=>{if(!pro||!e.target.classList.contains('desc'))return;const p=list().find(x=>x[0]===e.target.value);if(p){e.target.closest('tr').querySelector('.price').value=Number(p[1])||0;update()}});
$('ask').onclick=()=>{if(!C.sellerWhatsapp||!phone())return alert(!phone()?'أدخل رقم هاتف محلك أولاً.':'رقم البائع غير مضبوط بعد.');window.open('https://wa.me/'+C.sellerWhatsapp+'?text='+encodeURIComponent('أريد رمز تفعيل Easemate. هاتف المحل: '+phone()),'_blank')};
for(const i of ['c1','c2'])Object.assign($(i).style,{height:'44px',padding:'4px'});
check();
})();
