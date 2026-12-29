firebase.initializeApp({apiKey:"AIzaSyBslRluFphGEHmrLkSrzIgFfR57Xwmc2LE",authDomain:"wallet-dcd19.firebaseapp.com",projectId:"wallet-dcd19",storageBucket:"wallet-dcd19.firebasestorage.app",messagingSenderId:"823442052558",appId:"1:823442052558:web:1fcc4e3fa08efee31c879f"});
const db=firebase.firestore();
const SECTIONS={home:{name:'الأدوات المنزلية',types:['غسالة','براد','مكيف']},
electric:{name:'الأدوات الكهربائية',types:['ألواح طاقة شمسية','أنفرتر','بطارية أنبوبية','بطارية ليثيوم','كبال']},
supplies:{name:'مستلزمات المنازل',types:['مستلزمات متنوعة']}};
const OLD={inverter:'أنفرتر',panel:'ألواح طاقة شمسية',battery:'بطارية أنبوبية',batteryTubular:'بطارية أنبوبية',batteryLithium:'بطارية ليثيوم'};
// يحوّل المنتجات القديمة إلى الأقسام الجديدة
const norm=d=>{const p={id:d.id,...d.data()};if(!p.section){p.section='electric';p.category=OLD[p.category]||p.category}p.imgs=p.images?.length?p.images:(p.image?[p.image]:['sanju-logo.png']);return p};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const DEF={address:'القامشلي - الشارع الرئيسي، شرق دوار سوني 100 متر، مقابل حلويات أحمد',email:'alrasheedtic@gmail.com',main:'963991048948',note:'مجموعة سنجو التجارية: الوكيل الحصري لمنظمات ستار شام في محافظة الحسكة',branches:'القامشلي | 963991048948',facebook:'https://www.facebook.com/share/1Fo1pgXZSx/',instagram:'https://www.instagram.com/perengsinco',telegram:'',youtube:'',tiktok:'',twitter:'',snapchat:'',linkedin:'',custom:''};
const SOCIAL={facebook:['فيسبوك','facebook-f'],instagram:['انستغرام','instagram'],telegram:['تلغرام','telegram'],youtube:['يوتيوب','youtube'],tiktok:['تيك توك','tiktok'],twitter:['منصة X','x-twitter'],snapchat:['سناب شات','snapchat'],linkedin:['لينكد إن','linkedin-in']};
if(top!==self)document.documentElement.hidden=true;
const ABOUT=`⚡ ستار شام.. تنظيم طاقة بلا حدود لأمان أجهزتك الكهربائية! ⚡
حماية كاملة لمنزلك أو عملك:
* أداء فائق بـ 16 مرحلة: منظم جهد.
* نطاق عمل واسع: يرفع الجهد المنخفض من 80V إلى 220V، ويخفض الجهد المرتفع من 320V إلى 220V بكفاءة عالية.
* تحكم ذكي ودقة متناهية: تحكم إلكتروني متطور لضبط الجهد بدقة عالية وتثبيت جهد ذكي يحافظ على استقرار التيار.
* حماية شاملة وكفاءة قصوى: مزوّد بتكنولوجيا حماية متقدمة وأنظمة حماية مدمجة، مع كفاءة طاقة قصوى وتشغيل هادئ وموثوق.
* استطاعات تلبي احتياجك: متوفر باستطاعة 8-10-12-15-20 KVA، بالإضافة إلى توفر خيارات ثلاثية الطور (3 فاز).
* ضمان الثقة: كفالة حقيقية لمدة 3 سنوات من أي عطل.
📍 مجموعة سنجو التجارية — الوكيل الحصري لمحافظة الحسكة لمنظمات الكهرباء ستار شام.
🏢 العنوان: القامشلي – الشارع الرئيسي، شرق دوار سوني.
#ستار_شام #منظم_كهرباء #مجموعة_سنجو_التجارية #القامشلي #الحسكة #طاقة_مستقرة #منظمات_كهرباء`;
const branches=t=>t.split('\n').map(l=>l.split('|')).filter(a=>a[1]).map(([n,p])=>[n.trim(),p.replace(/\D/g,'')]);
const safe=u=>/^https:\/\//.test(u||'')?u:'';
function video(u){u=safe(u);if(!u)return'';const y=u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
return y&&/youtu/.test(u)?`<iframe src="https://www.youtube.com/embed/${y[1]}" style="width:100%;aspect-ratio:16/9;border:0" allowfullscreen></iframe>`:`<video src="${esc(u)}" controls playsinline style="width:100%"></video><a href="${esc(u)}" target="_blank" rel="noopener">فتح الفيديو</a>`}
