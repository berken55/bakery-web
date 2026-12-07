/* Rustik Bakery — interactions */
(async () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lenis = null;
  root.classList.add('js');
  if (reduced || !hasGSAP) root.classList.add('reduced');

  /* ---------------- Data (Instagram @rustik.bakery'den) ---------------- */
  const IMG = 'assets/img/ig/';
  const IG = 'https://www.instagram.com/rustik.bakery/reel/';
  const DM = 'https://ig.me/m/rustik.bakery';

  const RECIPES_LOCAL = [
    {
      id: 'brownie', name: '3 Çikolatalı Vişneli Brownie', short: 'Brownie', cat: 'kek', catName: 'Kek & Brownie',
      img: 'hd/brownie.jpg', pos: '50% 62%', reel: 'DJuVCgUCtfL', date: 'Mayıs 2025',
      intro: 'Hafta sonu ailenizle yapabileceğiniz, üç çeşit kuvertürle hazırlanan enfes bir brownie.',
      oven: '170°C', time: '25–35 dk', note: 'Sufle kıvamı için 25, içi kremsi ama hafif katı için 28–29 (şefin tercihi), kek kıvamı için 35 dakika. En az 2 saat dinlendirin.',
      groups: [{ t: 'Malzemeler', items: ['200 gr un', '1 paket vanilya', '210 gr şeker', '20 gr kakao', '3 yumurta', '200 gr tereyağı', '90 gr beyaz kuvertür çikolata', '170 gr bitter kuvertür çikolata', '70 gr sütlü kuvertür çikolata', 'Üzeri için: vişne'] }],
      steps: ['Yumurta, vanilya ve şekeri macun kıvamına gelene kadar çırpın.', 'Tereyağını eritin; sıcakken çikolataları ekleyip karıştırın.', 'Çikolatalı karışımı yumurtalı karışıma ekleyip çırpın; un ve kakaoyu spatulayla katın.', 'Yağlı kağıt serili kalıba dökün, üzerine vişne serpip pişirin.'],
    },
    {
      id: 'lamington', name: 'Lamington Kek', short: 'Lamington', cat: 'kek', catName: 'Kek & Brownie',
      img: 'hd/lamington.jpg', pos: '50% 62%', reel: 'DJM3ZdVCXfo', date: 'Mayıs 2025',
      intro: 'Avustralya ve İngiltere\'nin kült lezzetlerinden; yumuşacık, frambuazlı, çikolata ve hindistan cevizi kaplı.',
      oven: '170°C', time: '30–35 dk', note: 'Kaplamadan sonra dolapta 1 saat dinlendirip servis edin. Frambuaz yerine çilek reçeli veya krema da olur.',
      groups: [
        { t: 'Keki için', items: ['4 yumurta', '1 su bardağı toz şeker', '1,5 su bardağı un', '1 paket kabartma tozu', '1 paket vanilya', '100 gr eritilmiş tereyağı'] },
        { t: 'Kaplaması için', items: ['2 çay bardağı süt', '1 çay bardağı toz şeker', '4 yemek kaşığı kakao', '125 gr bitter çikolata', 'Hindistan cevizi', 'Antep fıstığı'] },
        { t: 'Arası için', items: ['150 gr frambuaz', '1 fincan toz şeker'] },
      ],
      steps: ['Yumurta ve şekeri beyazlayana kadar çırpın; un, vanilya ve tereyağını ekleyip 2–3 dakika daha çırpın.', 'Kare kalıpta pişirip soğutun.', 'Kaplama malzemelerini (çikolata hariç) kaynatmadan pişirin, ocaktan alıp çikolatayı ekleyin.', 'Keki ikiye bölüp arasına ezilmiş frambuaz koyun, kare kesin; önce çikolataya sonra hindistan cevizi ya da fıstığa bulayın.'],
    },
    {
      id: 'bananabread', name: 'Orijinal Banana Bread', short: 'Banana Bread', cat: 'kek', catName: 'Kek & Brownie',
      img: 'hd/banana-bread.jpg', pos: '50% 45%', reel: 'DIGOncPiO_u', date: 'Nisan 2025',
      intro: 'Dolapta kalmış birkaç olgun muzunuz varsa, ne yapacağınızı bilemiyorsanız bu tarif tam size göre.',
      oven: '180°C', time: '45–55 dk', note: 'Fırının içine biraz su koyun. Çıkınca 1 saat soğusun; dilerseniz fıstık ya da fındık ezmesiyle servis edin.',
      groups: [{ t: 'Malzemeler', items: ['5 adet olgun muz', '1 çay kaşığı vanilya özütü', '125 gr eritilmiş tereyağı', '150 gr toz şeker', '2 yumurta', '2 su bardağı + 1 yemek kaşığı un', '1 çay kaşığı karbonat', '1 paket kabartma tozu', '1 dolu çay kaşığı tarçın', '1 tutam tuz', 'Üzeri için: pirinç badem ya da fındık, damla çikolata'] }],
      steps: ['2 muzu vanilyayla robottan geçirin, 2 muzu çatalla ezin.', 'Şeker, yumurta, tereyağı ve muzları karıştırın; un, kabartma tozu, karbonat ve tarçını eleyerek ekleyin.', 'Hafif yağlanmış kalıba dökün, üzerine ortadan kesilmiş 1 muz, fındık ve damla çikolata yerleştirip pişirin.'],
    },
    {
      id: 'muzlukek', name: 'Glutensiz Kakaolu Muzlu Kek', short: 'Sağlıklı Muzlu Kek', cat: 'saglikli', catName: 'Sağlıklı',
      img: 'hd/muzlu-kek.jpg', pos: '50% 62%', reel: 'DLb-KamCZeQ', date: 'Haziran 2025',
      intro: '“Sağlıklı olan şeyler lezzetsizdir” algısını yıkan bir kek: glutensiz, rafine şekersiz; çocuk beslenmesi için de harika.',
      oven: '175°C', time: '35–40 dk', note: 'Süt yerine inek sütü ya da herhangi bir bitkisel süt kullanabilirsiniz.',
      groups: [{ t: 'Malzemeler', items: ['3 adet olgun muz', '2 yumurta', '1 paket kabartma tozu', '1 çay kaşığı tarçın', '1 tatlı kaşığı kek baharatı (isteğe bağlı)', '3 damla vanilya özütü', 'Yarım su bardağı bitterli badem sütü', '3,5–4 yemek kaşığı hindistan cevizi unu', '1 çay kaşığı ucu karbonat', '2 yemek kaşığı kakao', '1 dolu tatlı kaşığı fıstık ezmesi', 'Üzeri için: damla çikolata'] }],
      steps: ['Muz ve vanilyayı ezin, yumurtaları ekleyip karıştırın.', 'Süt, baharatlar, fıstık ezmesi, kakao, karbonat, kabartma tozu ve unu ekleyip homojen olana kadar karıştırın.', 'Kalıba alın, üzerine bitter çikolata serpip pişirin.'],
    },
    {
      id: 'baklava', name: '45 Kat Antep Fıstıklı Baklava', short: 'Baklava', cat: 'serbetli', catName: 'Şerbetli & Geleneksel',
      img: 'hd/baklava.jpg', pos: '50% 55%', reel: 'DKhjlu2i-14', date: 'Haziran 2025',
      intro: 'Baklavasız bayram düşünülemez: evde açılan, tam 45 katlı bir bayram baklavası.',
      oven: '160°C', time: '1 saat', note: 'Şerbet de baklava da sıcakken birleşir. Servisten önce en az 6 saat dinlendirin.',
      groups: [
        { t: 'Hamuru için', items: ['600 gr un', '125 ml süt', '125 ml sıvıyağ', '1 yumurta', '2 yemek kaşığı sirke', '1 paket kabartma tozu', '350 gr sade yağ', '300 gr Antep fıstığı', 'Buğday nişastası'] },
        { t: 'Şerbeti için', items: ['700 gr toz şeker', '300 gr su', '2 dilim limon'] },
      ],
      steps: ['Hamuru yoğurup 10 dakika dinlendirin; ceviz büyüklüğünde 45 beze ayırın.', 'Bezeleri nişastayla açın, 10\'arlı katlar halinde üst üste koyup inceltin, aralarına sade yağ gezdirin.', 'Katların arasına fıstığı ikiye bölerek serpin, son 5 bezeyle kapatın, kesip pişirin.', 'Şerbeti 15 dakika kaynatın; baklavanın ilk sıcaklığı çıkınca dökün.'],
    },
    {
      id: 'nevzine', name: 'Kayseri Nevzinesi', short: 'Nevzine', cat: 'serbetli', catName: 'Şerbetli & Geleneksel',
      img: 'hd/nevzine.jpg', pos: '50% 62%', reel: 'DHGg_5ZCMgG', date: 'Mart 2025',
      intro: 'İftar için pratik ve lezzetli bir tatlı isteyenlere Kayseri\'den tahinli, cevizli, pekmezli bir klasik.',
      oven: '180°C', time: '30–40 dk', note: 'Şerbeti ilk sıcaklık geçince dökün, 2–3 saat dinlendirin. Kaymak ve cevizle servis edin.',
      groups: [
        { t: 'Şerbeti için', items: ['2 su bardağı toz şeker', '1,5 su bardağı su', '2 damla limon suyu', '1 çay bardağı üzüm pekmezi'] },
        { t: 'Hamuru için', items: ['125 gr eritilmiş tereyağı', '1 çay bardağı süt', 'Yarım çay bardağı sıvıyağ', '1 çay bardağı tahin', '1 yemek kaşığı üzüm sirkesi', '1 su bardağı ceviz içi', '1 paket kabartma tozu', '3 su bardağı un'] },
      ],
      steps: ['Su, şeker ve limonu kaynatın, ardından pekmezi ekleyip soğutun.', 'Un hariç hamur malzemelerini yoğurun, en son unu ekleyin.', 'Yağlanmış tepsiye yayın, üzerine çatalla desen verip pişirin.'],
    },
    {
      id: 'pogaca', name: 'Mayasız Dereotlu Poğaça', short: 'Dereotlu Poğaça', cat: 'hamur', catName: 'Hamur İşi',
      img: 'hd/dereotlu-pogaca.jpg', pos: '50% 40%', reel: 'DLPNQZXiJhC', date: 'Haziran 2025',
      intro: 'Pek çok dereotlu poğaça denemişsinizdir ama böylesini değil. Üstelik mayasız ve yapımı çok kolay.',
      oven: '180°C', time: '20–25 dk', note: 'Ele yapışmayan yumuşak bir hamur olmalı.',
      groups: [
        { t: 'Hamuru için', items: ['1 yumurta', 'Yarım çay bardağı zeytinyağı', 'Yarım çay bardağı eritilmiş tereyağı', 'Yarım çay bardağı süt', '1 yemek kaşığı sirke', '1 tatlı kaşığı toz şeker', '1 tatlı kaşığı tuz', '2,5 çay bardağı un', 'Yarım çay bardağı mısır unu', 'Yarım paket kabartma tozu', 'Yarım demet dereotu'] },
        { t: 'İç harcı için', items: ['1 yemek kaşığı labne', '60 gr tulum ya da Ezine peyniri', '50 gr eski kaşar', '1 tatlı kaşığı zeytinyağı', '1 yumurta akı'] },
        { t: 'Üzeri için', items: ['1 yumurta sarısı', '1 tatlı kaşığı çörek otu veya susam', 'Rendelenmiş eski kaşar'] },
      ],
      steps: ['Sıvı malzemeleri çırpın, kuru malzemeleri ekleyip yoğurun.', 'İç harcı ezerek karıştırın.', 'Hamurdan parçalar koparıp harcı doldurun, tepsiye dizin.', 'Yumurta sarısı sürün, kaşar rendeleyip pişirin.'],
    },
    {
      id: 'kandil', name: 'Kandil Simidi', short: 'Kandil Simidi', cat: 'hamur', catName: 'Hamur İşi',
      img: 'hd/kandil-simidi.jpg', pos: '40% 62%', reel: 'DSrZpk5CDnb', date: 'Aralık 2025',
      intro: 'Osmanlı\'dan günümüze birlik ve beraberliğin simgesi; kıyır kıyır, mahlep kokulu bir simit.',
      oven: '180°C', time: '20–22 dk', note: '25 gramlık bezeler idealdir. Sade yağ yerine doğrudan tereyağı da kullanabilirsiniz.',
      groups: [
        { t: 'Hamuru için', items: ['300 gr un', '3 tatlı kaşığı yoğurt', '3 çay kaşığı sirke', '1 çay kaşığı mahlep', '1 paket kabartma tozu', '1 çay kaşığı tuz', '1 silme çay kaşığı toz şeker', '180 gr sade yağ'] },
        { t: 'Dışı için', items: ['1 yumurta', '1 tatlı kaşığı pekmez', '1 su bardağı susam', '2 tatlı kaşığı çörek otu'] },
      ],
      steps: ['Hamur malzemelerini pürüzsüz olana kadar yoğurun, bezeler alıp simit şekli verin.', 'Susamsızlar için: yumurta sarısı sürüp çörek otu serpin.', 'Susamlılar için: susamı 4–5 dk kavurup çörek otuyla karıştırın; simitleri pekmezli yumurta akına, sonra susama bulayın ve pişirin.'],
    },
  ];

  const EXTRA_POSTS_LOCAL = [
    { img: 'hd/asure.jpg', title: 'Aşure', reel: 'DLpgt9Bi3oy', date: 'Temmuz 2025' },
    { img: 'hd/kuzu-incik.jpg', title: 'İç Pilavlı Kuzu İncik', reel: 'DHdtjn9iZ5O', date: 'Mart 2025' },
    { img: 'hd/trilece.jpg', title: 'Trileçe', reel: 'DB5yfm7iD7L', date: 'Kasım 2024' },
    { img: 'hd/dubai.jpg', title: 'Dubai Cheesecake', reel: 'DAnZp5zCuO5', date: 'Ekim 2024' },
  ];

  // Tarif arşivi — isimler ve kökenler gönderi açıklamalarından
  const POST = 'https://www.instagram.com/p/';
  const ARCHIVE_LOCAL = [
    { img: 'cannoli', name: 'Cannoli', origin: 'Sicilya', g: 'dunya', id: 'DA22tm5Cka1', line: 'Sicilya’dan günümüze uzanan, yemeye kıyamadığı lezzetlerden.' },
    { img: 'tiramisu', name: 'Tiramisu', origin: 'İtalya', g: 'dunya', id: 'DCw2hbwi0Ll', line: 'İtalyan Mutfağı Haftası’na özel, kedi dili bisküvisiyle orijinal tarif.' },
    { img: 'trilece', name: 'Trileçe', origin: 'Makedonya', g: 'anadolu', id: 'DB5yfm7iD7L', line: 'Balkanların sütlü şerbetli klasiği, üç farklı sütle.' },
    { img: 'pasteldenata', name: 'Pastel de Nata', origin: 'Portekiz', g: 'dunya', id: 'C4QzGJGCl9l', line: 'Belem turtası: Portekiz’in en sevilen tatlısı.' },
    { img: 'kunefe', name: 'Künefe', origin: 'Hatay', g: 'anadolu', id: 'C58SW2XCgzI', line: 'Hatay mutfağının en sevilen tatlısı, tel kadayıf ve Hatay peyniriyle.' },
    { img: 'parisbrest', name: 'Paris Brest', origin: 'Fransa', g: 'dunya', id: 'C8xOG0hicHD', line: 'Choux hamuru ve Antep fıstıklı kremayla bir Fransız klasiği.' },
    { img: 'gozleme', name: 'Ispanaklı Gözleme', origin: 'Yörük mutfağı', g: 'anadolu', id: 'DEwoJiCCGU-', line: 'Yörük mutfağının vazgeçilmezi, ev mutfağına uyarlanmış haliyle.' },
    { img: 'karpatka', name: 'Karpatka', origin: 'Polonya', g: 'dunya', id: 'C7jURhDirXM', line: 'Krema ve pâte à choux hamurunun uyumu.' },
    { img: 'suthelvasi', name: 'Süt Helvası', origin: 'Osmanlı mutfağı', g: 'anadolu', id: 'C8OlgeNiwV1', line: 'Bayram sofraları için pratik bir saray reçetesi.' },
    { img: 'pavlova', name: 'Pavlova', origin: 'Yeni Zelanda', g: 'dunya', id: 'DEU7HgXCs7Y', line: 'Adını balerin Anna Pavlova’dan aldığına inanılan zarif bir tatlı.' },
    { img: 'sansebastian', name: 'Çikolatalı San Sebastian', origin: 'İspanya', g: 'dunya', id: 'C4BX7zCC_Vx', line: 'Şefin en sevdiği reçetelerden biri.' },
    { img: 'kabaktatlisi', name: 'Kabak Tatlısı', origin: 'Anadolu', g: 'anadolu', id: 'DE9fPj_ionJ', line: 'Kaymak, tahin ve cevizle; belli bir yaştan sonra kıymeti anlaşılan tatlı.' },
    { img: 'panettone', name: 'Panettone', origin: 'İtalya', g: 'dunya', id: 'C1Uz3aGCMKR', line: 'Yılbaşına özel ekşi mayalı tatlı ekmek; aşamalı ama buna değer.' },
    { img: 'babka', name: 'Çikolatalı Babka', origin: 'Ev yapımı', g: 'dunya', id: 'C3f3PRTCg0A', line: 'Ev yapımı sürmelik çikolatasıyla.' },
    { img: 'simit', name: 'Tereyağlı Simit', origin: 'Anadolu', g: 'anadolu', id: 'DDBvq4eCZEY', line: 'Kahvaltı sofralarının vazgeçilmezi, çıtır çıtır.' },
    { img: 'levain', name: 'Levain Cookie', origin: 'New York', g: 'dunya', id: 'CwsvOD_M_Kz', line: 'Levain Bakery’nin meşhur kurabiyesi; frambuaz opsiyonel.' },
    { img: 'cinnamon', name: 'Pikanlı Cinnamon Roll', origin: 'Sonbahar', g: 'dunya', id: 'DAI079oiZj3', line: 'Karamel soslu, pikan cevizli versiyon.' },
    { img: 'dubai', name: 'Dubai Çikolatalı Cheesecake', origin: 'Viral', g: 'dunya', id: 'DAnZp5zCuO5', line: 'Kadayıf ve fıstık kremalı taban; kafelerde satılabilecek bir reçete.' },
    { img: 'kahvelibomba', name: 'Kahveli Kütük Pasta', origin: 'Yeni yıl', g: 'dunya', id: 'DD4Gp0ECS--', line: 'Kış aylarının vazgeçilmezi, bol çikolatalı.' },
    { img: 'mudcake', name: 'Vişneli Mud Cake', origin: 'Kahveli kek', g: 'dunya', id: 'C7JnnMRipZP', line: 'Brownie tadında, vişne ve çikolata soslu “çamur kek”.' },
    { img: 'galette', name: 'Kırmızı Erikli Galette', origin: 'Yaz', g: 'dunya', id: 'C-2wQQaict8', line: 'Ev yapımı fındık ezmesiyle.' },
    { img: 'crumble', name: 'Şeftalili Crumble Kek', origin: 'Yaz', g: 'dunya', id: 'C_lckDJCq3z', line: 'Şeftali mevsimi bitmeden; kolay ve lezzetli.' },
  ];

  /* ---------------- İçerik: Supabase (admin panelinden), ulaşılamazsa yukarıdaki yerel veri ---------------- */
  const CAT_NAMES = { kek: 'Kek & Brownie', serbetli: 'Şerbetli & Geleneksel', hamur: 'Hamur İşi', saglikli: 'Sağlıklı' };
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (v) => typeof v === 'string' ? v.replace(/[&<>"']/g, (c) => ESC[c])
    : Array.isArray(v) ? v.map(esc)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, esc(x)])) : v;
  const pic = (p) => /^https?:\/\//.test(p) ? p : IMG + p;
  const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const todayISO = () => isoOf(new Date());

  async function loadRemote() {
    const cfg = window.RUSTIK_SUPABASE;
    if (!cfg?.url || !cfg?.key) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    const get = (table, q = 'order=sort.asc,created_at.asc') => fetch(`${cfg.url}/rest/v1/${table}?select=*&published=eq.true&${q}`, {
      headers: { apikey: cfg.key }, signal: ctrl.signal,
    }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${table}: ${r.status}`))));
    // Atölyeler ayrı: tablo yoksa ya da hata verirse diğer içerik yine Supabase'den gelir
    const ws = get('workshops', `day=gte.${todayISO()}&order=day.asc,start_time.asc.nullsfirst`).catch((e) => {
      console.warn('Atölye takvimi alınamadı.', e); return null;
    });
    try {
      const [recipes, archive, posts] = await Promise.all(['recipes', 'archive', 'posts'].map((t) => get(t)));
      return esc({ recipes, archive, posts, workshops: await ws });
    } catch (e) {
      console.warn('Supabase içeriği alınamadı, yerel veri kullanılıyor.', e);
      return null;
    } finally { clearTimeout(timer); }
  }
  const remote = await loadRemote();

  const RECIPES = remote?.recipes.length
    ? remote.recipes.map((r) => ({ ...r, date: r.date_label || '', catName: CAT_NAMES[r.cat] || '' }))
    : RECIPES_LOCAL;
  const EXTRA_POSTS = remote
    ? remote.posts.map((p) => ({ img: p.img, title: p.title, reel: p.reel, date: p.date_label || '' }))
    : EXTRA_POSTS_LOCAL;
  const ARCHIVE = remote
    ? remote.archive.map((a) => ({ img: a.img, name: a.name, origin: a.origin, g: a.grp, id: a.post_id, line: a.line }))
    : ARCHIVE_LOCAL.map((a) => ({ ...a, img: `hd/${a.img}.jpg` }));
  const WORKSHOPS = remote?.workshops || [];

  // Google'ın etkinlik sonuçları için atölyeleri yapılandırılmış veri (Event) olarak ekle
  if (WORKSHOPS.length) {
    const plain = (s) => { const t = document.createElement('textarea'); t.innerHTML = s || ''; return t.value; };
    const at = (day, time) => time ? `${day}T${time.slice(0, 5)}:00+03:00` : day;
    const status = { open: 'InStock', few: 'LimitedAvailability', full: 'SoldOut' };
    const events = WORKSHOPS.map((w) => {
      const price = parseFloat(plain(w.price).replace(/[^\d,]/g, '').replace(',', '.'));
      return {
        '@type': 'Event',
        name: plain(w.title),
        description: plain(w.description) || `Rustik Bakery'de uygulamalı pastacılık atölyesi: ${plain(w.title)}`,
        startDate: at(w.day, w.start_time),
        ...(w.end_time ? { endDate: at(w.day, w.end_time) } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        image: 'https://rustikbakery.com.tr/assets/img/home/card-atolye.jpg',
        url: 'https://rustikbakery.com.tr/#takvim',
        location: { '@type': 'Place', name: 'Rustik Bakery Atölye',
          address: { '@type': 'PostalAddress', addressLocality: 'Ankara', addressCountry: 'TR' } },
        organizer: { '@type': 'Organization', name: 'Rustik Bakery', url: 'https://rustikbakery.com.tr/' },
        performer: { '@type': 'Person', name: 'Elif Sena Kılıç' },
        ...(price > 0 ? { offers: { '@type': 'Offer', price, priceCurrency: 'TRY',
          availability: `https://schema.org/${status[w.status] || 'InStock'}`, url: 'https://rustikbakery.com.tr/#takvim' } } : {}),
      };
    });
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': events });
    document.head.appendChild(s);
  }

  // View Transition with a fallback: if rendering is paused, update anyway
  function withVT(fn) {
    if (!document.startViewTransition || reduced) return fn();
    let done = false;
    const once = () => { if (!done) { done = true; fn(); } };
    try { const vt = document.startViewTransition(once); [vt.ready, vt.finished, vt.updateCallbackDone].forEach((p) => p && p.catch(() => {})); } catch { once(); }
    setTimeout(once, 400);
  }

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $('[data-toast]'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  /* ---------------- Showcase ---------------- */
  const grid = $('[data-product-grid]');
  function renderProducts(filter = 'all') {
    const list = RECIPES.filter((p) => filter === 'all' || p.cat === filter);
    grid.innerHTML = list.map((p) => `
      <article class="card" style="view-transition-name: p-${p.id}">
        <div class="card__img">
          <img src="${pic(p.img)}" alt="${p.name}" loading="lazy" style="object-position:${p.pos}" />
          ${p.reel ? `<a class="card__reel" href="${IG + p.reel}/" target="_blank" rel="noopener" aria-label="${p.short} videosunu Instagram'da izle"><svg><use href="#ico-play"/></svg></a>` : ''}
        </div>
        <div class="card__body">
          <span class="card__cat">${p.catName}</span>
          <h3>${p.name}</h3>
          <p>${p.intro}</p>
          <div class="card__foot">
            <button class="link link--btn" data-open-recipe="${p.id}">Tarifi gör <svg><use href="#arrow"/></svg></button>
            <a class="add-btn" href="${DM}" target="_blank" rel="noopener"><svg><use href="#ico-insta"/></svg>Bilgi al</a>
          </div>
        </div>
      </article>`).join('');
  }
  renderProducts();
  $$('.filter').forEach((f) => f.addEventListener('click', () => {
    $$('.filter').forEach((x) => { x.classList.toggle('is-active', x === f); x.setAttribute('aria-selected', x === f); });
    withVT(() => renderProducts(f.dataset.filter));
  }));

  /* ---------------- Recipe book ---------------- */
  const tabs = $('[data-recipe-tabs]'), recipeEl = $('[data-recipe]');
  const checked = new Set();
  tabs.innerHTML = RECIPES.map((r, i) => `
    <button class="recipe-tab${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-recipe-id="${r.id}">
      <img src="${pic(r.img)}" alt="" style="object-position:${r.pos}" />
      <span><b>${r.short}</b><small>${r.oven} · ${r.time}</small></span>
    </button>`).join('');
  function renderRecipe(id) {
    const r = RECIPES.find((x) => x.id === id) || RECIPES[0];
    const total = r.groups.reduce((a, g) => a + g.items.length, 0);
    recipeEl.innerHTML = `
      <div class="recipe__media">
        <img src="${pic(r.img)}" alt="${r.name}" style="object-position:${r.pos}" />
        ${r.reel ? `<a class="recipe__watch" href="${IG + r.reel}/" target="_blank" rel="noopener"><svg><use href="#ico-play"/></svg> Videolu tarifi izle</a>` : ''}
      </div>
      <div class="recipe__body">
        <p class="card__cat">${r.catName} · ${r.date}</p>
        <h3>${r.name}</h3>
        <p class="recipe__intro">${r.intro}</p>
        <div class="recipe__meta">
          <span><svg><use href="#ico-oven"/></svg>${r.oven}</span>
          <span><svg><use href="#ico-clock"/></svg>${r.time}</span>
          <span class="recipe__progress" data-progress>0 / ${total} malzeme hazır</span>
        </div>
        <div class="recipe__cols">
          <div>
            ${r.groups.map((g) => `
              <h4>${g.t}</h4>
              <ul class="ingredients">${g.items.map((it, k) => {
                const key = `${r.id}:${g.t}:${k}`;
                return `<li><label><input type="checkbox" data-key="${key}" ${checked.has(key) ? 'checked' : ''}/><span>${it}</span></label></li>`;
              }).join('')}</ul>`).join('')}
          </div>
          <div>
            <h4>Yapılışı</h4>
            <ol class="steps">${r.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
            <p class="recipe__note"><b>Şefin notu:</b> ${r.note}</p>
          </div>
        </div>
      </div>`;
    updateProgress(r, total);
    $$('.recipe-tab', tabs).forEach((t) => { const on = t.dataset.recipeId === r.id; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    setTimeout(() => window.ScrollTrigger?.refresh(), 50);
  }
  function updateProgress(r, total) {
    const n = $$('.ingredients input', recipeEl).filter((i) => i.checked).length;
    const p = $('[data-progress]', recipeEl);
    p.textContent = n === total ? 'Hepsi hazır — afiyet olsun!' : `${n} / ${total} malzeme hazır`;
    p.classList.toggle('is-done', n === total);
  }
  recipeEl.addEventListener('change', (e) => {
    const i = e.target.closest('input[data-key]'); if (!i) return;
    i.checked ? checked.add(i.dataset.key) : checked.delete(i.dataset.key);
    const id = i.dataset.key.split(':')[0];
    updateProgress(RECIPES.find((x) => x.id === id), $$('.ingredients input', recipeEl).length);
  });
  tabs.addEventListener('click', (e) => {
    const t = e.target.closest('[data-recipe-id]'); if (!t) return;
    withVT(() => renderRecipe(t.dataset.recipeId));
  });
  renderRecipe(RECIPES[0].id);

  // Any [data-open-recipe] link → select recipe and scroll
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-open-recipe]'); if (!a) return;
    e.preventDefault();
    renderRecipe(a.dataset.openRecipe);
    const target = $('#tarifler');
    lenis ? lenis.scrollTo(target, { offset: -80, duration: 1.4 }) : target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ---------------- Instagram grid ---------------- */
  const posts = [...RECIPES.map((r) => ({ img: r.img, title: r.short, reel: r.reel, date: r.date })), ...EXTRA_POSTS].filter((p) => p.reel);
  $('[data-insta-grid]').innerHTML = posts.map((p) => `
    <a class="ig-post" href="${IG + p.reel}/" target="_blank" rel="noopener" data-cursor="İzle">
      <img src="${pic(p.img)}" alt="${p.title}" loading="lazy" />
      <span class="ig-post__over"><svg><use href="#ico-play"/></svg><b>${p.title}</b><small>${p.date}</small></span>
    </a>`).join('');

  /* ---------------- Archive rail ---------------- */
  const archive = $('.archive'), rail = $('[data-archive]'), archCount = $('[data-arch-count]');
  archive.classList.add('is-native');
  rail.innerHTML = ARCHIVE.map((a, i) => `
    <a class="arch-card" href="${POST + a.id}/" target="_blank" rel="noopener" data-g="${a.g}" data-cursor="Tarif">
      <div class="arch-card__img"><img src="${pic(a.img)}" alt="${a.name}" loading="lazy" /><span class="arch-card__no">${String(i + 1).padStart(2, '0')}</span></div>
      <div class="arch-card__body">
        <span class="arch-card__origin">${a.origin}</span>
        <h3>${a.name}</h3>
        <p>${a.line}</p>
        <span class="arch-card__go">Tarife git <svg><use href="#arrow"/></svg></span>
      </div>
    </a>`).join('');
  const setArchCount = () => (archCount.textContent = String($$('.arch-card:not([hidden])', rail).length).padStart(2, '0'));
  setArchCount();
  $$('[data-arch]').forEach((b) => b.addEventListener('click', () => withVT(() => {
    $$('[data-arch]').forEach((x) => x.classList.toggle('is-active', x === b));
    $$('.arch-card', rail).forEach((c) => (c.hidden = b.dataset.arch !== 'all' && c.dataset.g !== b.dataset.arch));
    setArchCount();
    rail.scrollLeft = 0;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  })));

  /* ---------------- Atölye takvimi ---------------- */
  const WS_STATUS = { open: 'Kayıt açık', few: 'Son birkaç yer', full: 'Kontenjan doldu' };
  const WD = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
  const wcalMonth = $('[data-wcal-month]'), wcalList = $('[data-wcal-list]');
  const dayOf = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const monthStart = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
  const hm = (t) => (t ? String(t).slice(0, 5) : '');
  const byDay = WORKSHOPS.reduce((m, w) => ((m[w.day] ||= []).push(w), m), {});
  const minM = monthStart(new Date());
  const maxM = WORKSHOPS.length ? monthStart(dayOf(WORKSHOPS[WORKSHOPS.length - 1].day)) : minM;
  let viewM = WORKSHOPS.length ? monthStart(dayOf(WORKSHOPS[0].day)) : minM;
  let selDay = null;

  const wcardHTML = (w) => {
    const d = dayOf(w.day), full = w.status === 'full';
    const time = [hm(w.start_time), hm(w.end_time)].filter(Boolean).join('–');
    return `
      <article class="wcard${w.day === selDay ? ' is-sel' : ''}" data-wcard="${w.day}">
        <div class="wcard__date"><b>${d.getDate()}</b><span>${d.toLocaleDateString('tr-TR', { month: 'short' })}</span><small>${d.toLocaleDateString('tr-TR', { weekday: 'long' })}</small></div>
        <div class="wcard__body">
          <span class="wcard__status wcard__status--${w.status}">${WS_STATUS[w.status] || ''}</span>
          <h4>${w.title}</h4>
          <p class="wcard__meta">${time ? `<span><svg><use href="#ico-clock"/></svg>${time}</span>` : ''}${w.capacity ? `<span><svg><use href="#ico-group"/></svg>${w.capacity}</span>` : ''}${w.price ? `<span>${w.price}</span>` : ''}</p>
          ${w.description ? `<p class="wcard__desc">${w.description}</p>` : ''}
        </div>
        <div class="wcard__go">
          <a class="btn ${full ? 'btn--ghost btn--light' : 'btn--cream'} btn--sm" href="${DM}" target="_blank" rel="noopener" data-join="${w.id}"><svg><use href="#ico-insta"/></svg>${full ? 'Bekleme listesi' : 'Katıl'}</a>
        </div>
      </article>`;
  };

  function renderCal() {
    const y = viewM.getFullYear(), m = viewM.getMonth(), today = todayISO();
    const label = viewM.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; // haftanın ilk günü Pazartesi
    let cells = '<span aria-hidden="true"></span>'.repeat(lead);
    for (let d = 1, n = new Date(y, m + 1, 0).getDate(); d <= n; d++) {
      const iso = isoOf(new Date(y, m, d)), ws = byDay[iso];
      const cls = ['wcal__day', iso < today && 'is-past', iso === today && 'is-today', ws && 'has-ws',
        ws && ws.every((w) => w.status === 'full') && 'is-full', iso === selDay && 'is-sel'].filter(Boolean).join(' ');
      cells += ws
        ? `<button class="${cls}" data-wday="${iso}" aria-pressed="${iso === selDay}" aria-label="${d} ${label}: ${ws.length} atölye">${d}</button>`
        : `<span class="${cls}">${d}</span>`;
    }
    wcalMonth.innerHTML = `
      <div class="wcal__nav">
        <button type="button" data-wnav="-1" aria-label="Önceki ay" ${viewM <= minM ? 'disabled' : ''}><svg><use href="#arrow"/></svg></button>
        <b>${label}</b>
        <button type="button" data-wnav="1" aria-label="Sonraki ay" ${viewM >= maxM ? 'disabled' : ''}><svg><use href="#arrow"/></svg></button>
      </div>
      <div class="wcal__wd" aria-hidden="true">${WD.map((w) => `<span>${w}</span>`).join('')}</div>
      <div class="wcal__days">${cells}</div>
      ${WORKSHOPS.length ? '<p class="wcal__legend"><span><i></i>Atölye var</span><span><i class="full"></i>Kontenjan dolu</span></p>' : ''}`;

    const prefix = `${y}-${String(m + 1).padStart(2, '0')}`;
    const inMonth = WORKSHOPS.filter((w) => w.day.startsWith(prefix));
    wcalList.innerHTML = !WORKSHOPS.length
      ? `<div class="wcal__empty"><p>Yeni atölye tarihleri çok yakında burada. Açılır açılmaz haber almak için bize yazın.</p>
           <a class="btn btn--cream btn--sm" href="${DM}" target="_blank" rel="noopener"><svg><use href="#ico-insta"/></svg>Haber ver</a></div>`
      : inMonth.length ? inMonth.map(wcardHTML).join('')
      : `<div class="wcal__empty"><p>${label} için planlanmış atölye yok. Diğer aylara oklarla göz atabilirsiniz.</p></div>`;
  }
  renderCal();

  wcalMonth.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-wnav]');
    if (nav) { viewM = new Date(viewM.getFullYear(), viewM.getMonth() + +nav.dataset.wnav, 1); selDay = null; renderCal(); window.ScrollTrigger?.refresh(); return; }
    const day = e.target.closest('[data-wday]'); if (!day) return;
    selDay = selDay === day.dataset.wday ? null : day.dataset.wday;
    renderCal(); window.ScrollTrigger?.refresh();
    const card = selDay && $(`[data-wcard="${selDay}"]`, wcalList);
    if (card && matchMedia('(max-width: 900px)').matches) {
      lenis ? lenis.scrollTo(card, { offset: -110, duration: 1 }) : card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  });

  // Katıl → Instagram DM açılır, hazır mesaj panoya kopyalanır
  wcalList.addEventListener('click', (e) => {
    const a = e.target.closest('[data-join]'); if (!a) return;
    const w = WORKSHOPS.find((x) => x.id === a.dataset.join); if (!w) return;
    const title = $('h4', a.closest('.wcard')).textContent;
    const when = dayOf(w.day).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }) + (w.start_time ? `, ${hm(w.start_time)}` : '');
    const msg = w.status === 'full'
      ? `Merhaba! “${title}” (${when}) için bekleme listesine yazılmak istiyorum.`
      : `Merhaba! “${title}” (${when}) için yer ayırtmak istiyorum.`;
    navigator.clipboard?.writeText(msg)
      .then(() => toast('Mesajınız kopyalandı. Instagram\'da yapıştırıp gönderebilirsiniz.'))
      .catch(() => {});
  });

  // Takvimde tarih varsa üstteki düğme takvime götürsün
  if (WORKSHOPS.length) {
    const cta = $('.atelier__cta .btn');
    if (cta) { cta.href = '#takvim'; cta.removeAttribute('target'); cta.removeAttribute('rel'); cta.innerHTML = '<svg><use href="#ico-cal"/></svg> Takvime Göz At'; }
  }

  /* ---------------- Copy e-mail ---------------- */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast('E-posta adresi kopyalandı'); }
    catch { toast(b.dataset.copy); }
  }));

  /* ---------------- Hero slides ---------------- */
  const slides = $$('[data-hero-slides] img'), dots = $$('.hero2__dots button');
  if (slides.length > 1) {
    let cur = 0, timer;
    const show = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === cur));
      dots.forEach((d, k) => { d.classList.toggle('is-active', k === cur); d.setAttribute('aria-pressed', k === cur); });
    };
    const play = () => { if (reduced) return; clearInterval(timer); timer = setInterval(() => show(cur + 1), 6500); };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
    play();
  }

  /* ---------------- Mobile menu ---------------- */
  const burger = $('[data-burger]'), mm = $('[data-mobile-menu]');
  const toggleMenu = (force) => {
    const open = force ?? !mm.classList.contains('is-open');
    mm.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open);
    open ? lenis?.stop() : lenis?.start();
  };
  burger.addEventListener('click', () => toggleMenu());
  $$('a', mm).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  addEventListener('keydown', (e) => e.key === 'Escape' && toggleMenu(false));

  /* ---------------- Custom cursor ---------------- */
  const cursor = $('.cursor'), cLabel = $('.cursor__label');
  if (finePointer) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; });
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-label'));
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cursor.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
    // Delegated so dynamically rendered elements work too
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest('[data-cursor]');
      if (el) { cLabel.textContent = el.dataset.cursor; cursor.classList.add('is-label'); }
      else cursor.classList.remove('is-label');
    });
  }

  /* ---------------- Nav state ---------------- */
  const nav = $('[data-nav]');
  let lastY = 0;
  const onScroll = (y) => {
    nav.classList.toggle('is-scrolled', y > 20);
    nav.classList.toggle('is-hidden', y > 400 && y > lastY && !mm.classList.contains('is-open'));
    lastY = y;
  };
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) $$('.nav__links a').forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section, footer').forEach((s) => io.observe(s));

  /* ---------------- Smooth scroll + GSAP ---------------- */
  if (reduced || !hasGSAP) {
    addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', (e) => { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]:not([data-open-recipe])').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href'); if (id.length < 2) { e.preventDefault(); lenis.scrollTo(0); return; }
      const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -80, duration: 1.4 });
    }));
  } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  $$('.hero__title .split').forEach((el) => {
    el.innerHTML = [...el.textContent].map((c) => `<span class="char">${c}</span>`).join('');
  });
  $$('[data-reveal-words]').forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
  });

  // Loader → intro
  const loader = $('.loader'), count = $('.loader__count span');
  const intro = gsap.timeline({ paused: true });
  intro
    .from('.hero__title .char', { yPercent: 110, rotate: 6, duration: 1.1, ease: 'expo.out', stagger: 0.04 })
    .from('.eyebrow', { opacity: 0, y: 10, duration: .8 }, '<.2')
    .from('.hero__script', { opacity: 0, x: -30, duration: 1.2, ease: 'expo.out' }, '<.3')
    .from('.hero__flourish path', { strokeDasharray: 320, strokeDashoffset: 320, duration: 1.4, ease: 'power2.inOut' }, '<')
    .from('.hero2__lead, .hero2__content .btn-row', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: .1 }, '<-.4')
    .from('.hero2__media', { opacity: 0, scale: 1.04, duration: 1.6, ease: 'expo.out' }, '<-.6')
    .from('.doors--hero .door', { opacity: 0, y: 40, duration: 1.1, ease: 'expo.out', stagger: .1 }, '<.3')
    .from('.nav', { yPercent: -150, duration: 1, ease: 'expo.out', clearProps: 'transform' }, '<');

  const prog = { v: 0 };
  gsap.set(loader, { clipPath: 'inset(0 0 0% 0)' });
  gsap.from('.loader__script', { opacity: 0, y: 20, duration: 1, ease: 'expo.out' });
  gsap.to(prog, {
    v: 100, duration: 1.4, ease: 'power2.inOut',
    onUpdate: () => (count.textContent = Math.round(prog.v)),
    onComplete: () => {
      gsap.to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => loader.remove() });
      intro.delay(.35).play();
    },
  });
  // Safety net: background tabs throttle rAF — never leave the loader stuck
  setTimeout(() => { if (loader.isConnected) { loader.remove(); intro.progress(1); } }, 4000);

  // Parallax
  $$('.parallax-img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Story
  gsap.from('.story__title', { opacity: 0, y: 40, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.story__title', start: 'top 85%', once: true } });
  gsap.fromTo('.story__portrait img', { clipPath: 'inset(30% 20% 30% 20% round 200px 200px 24px 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 200px 200px 24px 24px)', ease: 'none', scrollTrigger: { trigger: '.story', start: 'top 85%', end: 'top 25%', scrub: true } });
  gsap.from('.timeline li', { opacity: 0, x: 40, duration: 1, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.timeline', start: 'top 85%', once: true } });

  const reveal = (sel, opts = {}) => $$(sel).forEach((el) => gsap.from(el, {
    opacity: 0, y: 50, duration: 1.1, ease: 'expo.out', ...opts,
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  }));
  reveal('.section-head');
  reveal('.recipes__layout', { y: 60 });
  reveal('.insta__profile', { y: 30 });
  gsap.from('.strip__item', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.strip', start: 'top 95%', once: true } });
  gsap.fromTo('.giftbox__img img', { clipPath: 'inset(12% 10% 12% 10% round 18px)' }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none', scrollTrigger: { trigger: '.giftbox', start: 'top 90%', end: 'top 35%', scrub: true } });
  reveal('.giftbox__body', { y: 40 });
  reveal('.atelier__body', { y: 40 });
  reveal('.wcal', { y: 40 });
  gsap.from('.atelier__facts li', { opacity: 0, y: 30, duration: 1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.atelier__facts', start: 'top 90%', once: true } });
  gsap.from('.filter', { opacity: 0, y: 30, scale: .9, duration: 1, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.filters', start: 'top 90%', once: true } });
  gsap.from('.product-grid .card', { opacity: 0, y: 60, duration: 1.1, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.product-grid', start: 'top 85%', once: true } });
  gsap.from('.ig-post', { opacity: 0, y: 40, scale: .96, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.insta__grid', start: 'top 85%', once: true } });

  // Archive: pinned horizontal scroll on large screens
  ScrollTrigger.matchMedia({
    '(min-width: 1081px)': () => {
      archive.classList.remove('is-native');
      const bar = document.createElement('div'); bar.className = 'archive__bar'; bar.innerHTML = '<i></i>'; archive.append(bar);
      const vp = rail.parentElement, dist = () => Math.max(0, rail.scrollWidth - vp.clientWidth);
      const tw = gsap.to(rail, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: archive, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: (st) => gsap.set(bar.firstChild, { scaleX: st.progress }) },
      });
      return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(rail, { clearProps: 'x' }); bar.remove(); archive.classList.add('is-native'); };
    },
  });
  gsap.from('.arch-card', { opacity: 0, x: 80, duration: 1.2, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: archive, start: 'top 70%', once: true } });

  // Stacked cards
  const cards = $$('.stack__card');
  if (matchMedia('(min-width: 681px)').matches) cards.forEach((card, i) => {
    if (i === cards.length - 1) return;
    gsap.to(card, { scale: 0.94, opacity: 0.6, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } });
  });

  gsap.from('.footer__big', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 75%', once: true } });

  if (finePointer) $$('.magnetic').forEach((b) => {
    const xTo = gsap.quickTo(b, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
    const yTo = gsap.quickTo(b, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * .3); yTo((e.clientY - r.top - r.height / 2) * .4);
    });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
