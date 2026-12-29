firebase.initializeApp({apiKey:"AIzaSyBslRluFphGEHmrLkSrzIgFfR57Xwmc2LE",authDomain:"wallet-dcd19.firebaseapp.com",projectId:"wallet-dcd19",storageBucket:"wallet-dcd19.firebasestorage.app",messagingSenderId:"823442052558",appId:"1:823442052558:web:1fcc4e3fa08efee31c879f"});
const db=firebase.firestore();
const SECTIONS={home:{name:'الأدوات المنزلية',types:['غسالة','براد','مكيف']},
electric:{name:'الأدوات الكهربائية',types:['ألواح طاقة شمسية','أنفرتر','بطارية أنبوبية','بطارية ليثيوم','كبال']},
supplies:{name:'مستلزمات المنازل',types:['مستلزمات متنوعة']}};
const OLD={inverter:'أنفرتر',panel:'ألواح طاقة شمسية',battery:'بطارية أنبوبية',batteryTubular:'بطارية أنبوبية',batteryLithium:'بطارية ليثيوم'};
// يحوّل المنتجات القديمة إلى الأقسام الجديدة
const norm=d=>{const p={id:d.id,...d.data()};if(!p.section){p.section='electric';p.category=OLD[p.category]||p.category}p.imgs=p.images?.length?p.images:(p.image?[p.image]:['logo.png']);return p};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const DEF={address:'سوريا - دمشق - داريا - شارع الكورنيس',email:'alrasheedtic@gmail.com',main:'963986574652',note:'مستعدون لتنفيذ كافة المشاريع الصناعية والتجارية والمنزلية',branches:'سرمدا | 963969018173\nداريا | 963952333147\nالزبداني | 963986574652',facebook:'https://www.facebook.com/share/1DcTKhPZTJ/',instagram:'https://www.instagram.com/Sanju_comp99?cplk=bXpkcDI3azk4OWJ3',telegram:'',youtube:'',tiktok:''};
const branches=t=>t.split('\n').map(l=>l.split('|')).filter(a=>a[1]).map(([n,p])=>[n.trim(),p.replace(/\D/g,'')]);
const safe=u=>/^https:\/\//.test(u||'')?u:'';
function video(u){u=safe(u);if(!u)return'';const y=u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
return y&&/youtu/.test(u)?`<iframe src="https://www.youtube.com/embed/${y[1]}" style="width:100%;aspect-ratio:16/9;border:0" allowfullscreen></iframe>`:`<video src="${esc(u)}" controls playsinline style="width:100%"></video><a href="${esc(u)}" target="_blank" rel="noopener">فتح الفيديو</a>`}
