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
