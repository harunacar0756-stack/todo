import React from 'react';

export const topicsData = {
  donanim: {
    id: 'donanim',
    title: 'Bilgisayar ve Donanım',
    description: 'Modern bilgisayarların temel yapı taşlarını, işlemcilerden (CPU) ekran kartlarına (GPU), bellek (RAM) ve depolama birimlerine kadar tüm donanım bileşenlerini öğrenin.',
    imageUrl: '/images/detail-donanim.jpg',
    author: 'Harun',
    date: '20 Mayıs 2024',
    tags: ['donanım', 'cpu', 'gpu'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>,
    content: [
      { type: 'h2', text: 'Donanımın Kalbi: İşlemci (CPU)' },
      { type: 'p', text: 'Merkezi İşlem Birimi (CPU), bilgisayarın beynidir. Tüm aritmetik, mantıksal ve kontrol işlemlerini gerçekleştirir. Hızı Gigahertz (GHz) ile ölçülür ve çekirdek sayısı, çoklu görev performansını doğrudan etkiler.' },
      { type: 'h2', text: 'Görsel Güç: Ekran Kartı (GPU)' },
      { type: 'p', text: 'Grafik İşlem Birimi (GPU), özellikle oyun, video düzenleme ve 3D modelleme gibi grafik yoğun işlemler için tasarlanmıştır. Görüntüleri oluşturur ve monitöre gönderir.' },
      { type: 'h2', text: 'Kısa Süreli Hafıza: RAM' },
      { type: 'p', text: 'Rastgele Erişimli Bellek (RAM), bilgisayarın aktif olarak kullandığı verileri geçici olarak saklar. Daha fazla RAM, aynı anda daha fazla uygulamanın sorunsuzca çalışması anlamına gelir.' }    ]
  },
  yazilim: {
    id: 'yazilim',
    title: 'Yazılım ve Geliştirme',
    description: 'Yazılım nedir? İşletim sistemleri nasıl çalışır? Web geliştirme, mobil uygulama ve oyun programlama gibi farklı yazılım alanlarının temellerini ve popüler programlama dillerini keşfedin.',
    imageUrl: '/images/detail-yazilim.jpg',
    author: 'Harun',
    date: '22 Mayıs 2024',
    tags: ['yazılım', 'geliştirme', 'diller'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>,
    content: [
        { type: 'h2', text: 'Yazılım Katmanları' },
        { type: 'p', text: 'Yazılımlar genellikle iki ana kategoriye ayrılır: Sistem Yazılımları (İşletim sistemleri gibi) ve Uygulama Yazılımları (Web tarayıcıları, oyunlar gibi). Sistem yazılımları donanımı yönetirken, uygulama yazılımları kullanıcıların belirli görevleri yerine getirmesini sağlar.' },
        { type: 'h2', text: 'Programlama Dilleri' },
        { type: 'p', text: 'Python, JavaScript, Java, C++ gibi diller, geliştiricilerin bilgisayarlara ne yapacaklarını söylemek için kullandıkları araçlardır. Her dilin kendine özgü kullanım alanları ve avantajları vardır.' }
    ]
  },
  tasarim: {
    id: 'tasarim',
    title: 'Kullanıcı Arayüzü ve Deneyimi (UI/UX)',
    description: 'İyi bir dijital ürünün arkasındaki sır: UI (Kullanıcı Arayüzü) ve UX (Kullanıcı Deneyimi). Renk teorisi, tipografi, prototipleme ve kullanıcı odaklı tasarım prensipleri hakkında bilgi edinin.',
    imageUrl: '/images/detail-tasarim.jpg',
    author: 'Harun',
    date: '24 Mayıs 2024',
    tags: ['tasarım', 'ui', 'ux'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path></svg>,
    content: [
        { type: 'h2', text: 'UI (Kullanıcı Arayüzü) Nedir?' },
        { type: 'p', text: 'Kullanıcı Arayüzü, bir uygulamanın veya web sitesinin görsel kısmıdır. Butonlar, menüler, renkler ve fontlar gibi tüm görsel elemanları içerir. Amacı, estetik ve tutarlı bir görünüm sunmaktır.' },
        { type: 'h2', text: 'UX (Kullanıcı Deneyimi) Nedir?' },
        { type: 'p', text: 'Kullanıcı Deneyimi, bir kullanıcının ürünle etkileşimi sırasında hissettikleridir. Ürünün ne kadar kolay, mantıklı ve keyifli kullanıldığıyla ilgilenir. İyi bir UX, kullanıcının hedefine sorunsuzca ulaşmasını sağlar.' }
    ]
  },
  siberGuvenlik: {
    id: 'siber-guvenlik',
    title: 'Siber Güvenlik Temelleri',
    description: 'Dijital dünyadaki tehditleri tanıyın. Kötü amaçlı yazılımlar, oltalama (phishing) saldırıları ve parola güvenliği gibi temel siber güvenlik konularını öğrenin.',
    imageUrl: '/images/detail-cyber.jpg',
    author: 'Harun',
    date: '26 Mayıs 2024',
    tags: ['güvenlik', 'siber', 'malware'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
    content: [
        { type: 'h2', text: 'Kötü Amaçlı Yazılım (Malware) Nedir?' },
        { type: 'p', text: 'Virüsler, solucanlar, fidye yazılımları gibi çeşitli türleri olan kötü amaçlı yazılımlar, bilgisayar sistemlerine zarar vermek veya veri çalmak için tasarlanmıştır.' },
        { type: 'h2', text: 'Oltalama (Phishing) Saldırıları' },
        { type: 'p', text: 'Oltalama, sahte e-postalar veya web siteleri aracılığıyla kullanıcıların kişisel bilgilerini (şifreler, kredi kartı bilgileri vb.) ele geçirmeyi amaçlayan bir dolandırıcılık türüdür.' }
    ]
  },
  bulutBilisim: {
    id: 'bulut-bilisim',
    title: 'Bulut Bilişim (Cloud Computing)',
    description: 'Verilerinizi ve uygulamalarınızı internet üzerindeki sunucularda barındırmanın avantajlarını keşfedin. IaaS, PaaS ve SaaS gibi bulut hizmet modellerini anlayın.',
    imageUrl: '/images/detail-cloud.jpg',
    author: 'Harun',
    date: '28 Mayıs 2024',
    tags: ['bulut', 'cloud', 'saas'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>,
    content: [
        { type: 'h2', text: 'Bulut Bilişim Nedir?' },
        { type: 'p', text: 'Bulut bilişim, bilişim kaynaklarının (sunucular, depolama, veritabanları) internet üzerinden "hizmet olarak" sunulmasıdır. Bu, fiziksel sunucu yönetme ihtiyacını ortadan kaldırır.' }
    ]
  },
  yapayZeka: {
    id: 'yapay-zeka',
    title: 'Yapay Zeka ve Makine Öğrenimi',
    description: 'Makinelerin insan benzeri zeka göstermesini sağlayan teknolojileri öğrenin. Makine öğrenimi, derin öğrenme ve doğal dil işleme gibi alt dallarını keşfedin.',
    imageUrl: '/images/detail-ai.jpg',
    author: 'Harun',
    date: '30 Mayıs 2024',
    tags: ['yapay zeka', 'ai', 'makine öğrenimi'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>,
    content: [
        { type: 'h2', text: 'Makine Öğrenimi (Machine Learning)' },
        { type: 'p', text: 'Makine öğrenimi, bilgisayarların verilerden öğrenerek ve deneyim kazanarak belirli görevleri yerine getirme yeteneğidir. Bu, açıkça programlanmadan gerçekleşir.' }
    ]
  },
  veritabanlari: {
    id: 'veritabanlari',
    title: 'Veritabanı Yönetimi',
    description: 'Verilerinizi yapılandırılmış bir şekilde saklamanın, sorgulamanın ve yönetmenin yollarını öğrenin. SQL ve NoSQL veritabanları arasındaki farkları keşfedin.',
    imageUrl: '/images/detail-database.jpg',
    author: 'Harun',
    date: '01 Haziran 2024',
    tags: ['veritabanı', 'sql', 'nosql'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>,
    content: [
        { type: 'h2', text: 'İlişkisel Veritabanları (SQL)' },
        { type: 'p', text: 'SQL (Structured Query Language), tablolar halinde düzenlenen verileri yönetmek için kullanılan standart dildir. MySQL, PostgreSQL gibi sistemler bu kategoriye girer.' },
        { type: 'h2', text: 'İlişkisel Olmayan Veritabanları (NoSQL)' },
        { type: 'p', text: 'NoSQL veritabanları, esnek veri modelleri sunar ve büyük ölçekli, dağıtık sistemler için idealdir. MongoDB, Redis gibi sistemler popüler örneklerdir.' }
    ]
  },
  agTeknolojileri: {
    id: 'ag-teknolojileri',
    title: 'Ağ Teknolojileri',
    description: 'İnternetin nasıl çalıştığını anlayın. Cihazların birbiriyle iletişim kurmasını sağlayan TCP/IP, HTTP ve DNS gibi temel protokolleri öğrenin.',
    imageUrl: '/images/detail-network.jpg',
    author: 'Harun',
    date: '03 Haziran 2024',
    tags: ['ağ', 'network', 'http'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><path d="M3.27 6.96L12 12.01l8.73-5.05"></path><path d="M12 22.08V12"></path></svg>,
    content: [
        { type: 'h2', text: 'TCP/IP Modeli' },
        { type: 'p', text: 'İnternetin temel taşı olan TCP/IP, verilerin ağ üzerinde güvenilir bir şekilde paketlenmesini, adreslenmesini, iletilmesini ve alınmasını sağlayan bir protokoller bütünüdür.' }
    ]
  },
  devops: {
    id: 'devops',
    title: 'DevOps Kültürü',
    description: 'Yazılım geliştirme (Dev) ve operasyon (Ops) ekiplerini bir araya getiren bu kültürün temel prensiplerini öğrenin. CI/CD, Docker ve otomasyonun önemini kavrayın.',
    imageUrl: '/images/detail-devops.jpg',
    author: 'Harun',
    date: '05 Haziran 2024',
    tags: ['devops', 'ci/cd', 'docker'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>,
    content: [
        { type: 'h2', text: 'Sürekli Entegrasyon / Sürekli Dağıtım (CI/CD)' },
        { type: 'p', text: 'CI/CD, kod değişikliklerinin otomatik olarak test edilip canlı ortama dağıtıldığı bir süreçtir. Bu, yazılım teslimatını hızlandırır ve hataları azaltır.' }
    ]
  },
  mobilGelistirme: {
    id: 'mobil-gelistirme',
    title: 'Mobil Geliştirme',
    description: 'iOS ve Android için uygulama geliştirmenin yollarını keşfedin. Native (Swift, Kotlin) ve Cross-Platform (React Native, Flutter) yaklaşımlarını karşılaştırın.',
    imageUrl: '/images/detail-mobile.jpg',
    author: 'Harun',
    date: '07 Haziran 2024',
    tags: ['mobil', 'ios', 'android', 'flutter'],
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>,
    content: [
        { type: 'h2', text: 'Native vs. Cross-Platform' },
        { type: 'p', text: 'Native geliştirme, her platform için özel kod yazmayı gerektirirken en yüksek performansı sunar. Cross-platform ise tek bir kod tabanı ile birden fazla platformda çalışabilen uygulamalar oluşturmayı sağlar.' }
    ]
  }
};