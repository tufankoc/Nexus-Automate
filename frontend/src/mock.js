// Nexus Automate açılış sayfası için mock data

export const mockData = {
  company: {
    name: "Nexus Automate",
    tagline: "Büyümeye Odaklanın, Tekrarlayan İşlerle Uğraşmayın",
    description: "Finans, İK ve pazarlama süreçlerinizi otomatikleştirerek verimliliğinizi %40'a kadar artırın."
  },
  
  trustedByCompanies: [
    { name: "Yenilik Şirketi", logo: "YŞ" },
    { name: "Kuantum Lojistik", logo: "KL" },
    { name: "Zirve Finans", logo: "ZF" },
    { name: "Dinamik Çözümler", logo: "DÇ" },
    { name: "Nexus Sistemler", logo: "NS" }
  ],

  problems: [
    {
      title: "Zaman Alıcı Manuel Veri Girişi",
      description: "Bilgiyi manuel yöntemlerden 10 kat daha hızlı işleyen akıllı otomasyon ile saatlerce süren tekrarlayan veri girişini ortadan kaldırın.",
      icon: "Clock"
    },
    {
      title: "Verimsiz Pazarlama Kampanyaları",
      description: "Müşteri adayı beslemesi, e-posta dizileri ve sosyal medya paylaşımlarını otomatikleştirerek dönüşüm oranlarını %35'e kadar artırın.",
      icon: "TrendingUp"
    },
    {
      title: "Finansal Raporlama Hataları",
      description: "Otomatik veri doğrulama ve mutabakat ile finansal raporlamadaki insan hatalarını sıfıra yakın seviyeye indirin.",
      icon: "AlertCircle"
    }
  ],

  automationServices: [
    {
      title: "Finans Otomasyonu",
      description: "Faturalandırma, gider raporları ve finansal mutabakatı kolaylaştırın",
      features: ["Otomatik faturalandırma", "Gider takibi", "Finansal raporlama", "Bütçe izleme"],
      icon: "DollarSign"
    },
    {
      title: "İK ve İşe Alım",
      description: "Çalışan evrak işleri, programlama ve işe alım süreçlerini basitleştirin",
      features: ["Dijital işe alım", "Program otomasyonu", "Belge yönetimi", "Performans takibi"],
      icon: "Users"
    },
    {
      title: "Pazarlama ve Satış",
      description: "Müşteri adayı beslemesi, sosyal medya ve müşteri iletişimini otomatikleştirin",
      features: ["Müşteri adayı puanlama", "E-posta kampanyaları", "Sosyal medya paylaşımı", "CRM entegrasyonu"],
      icon: "Megaphone"
    },
    {
      title: "Operasyonlar ve İş Akışları",
      description: "Veri girişi, görev yönetimi ve operasyonel süreçleri optimize edin",
      features: ["İş akışı otomasyonu", "Veri işleme", "Görev programlama", "Kalite kontrol"],
      icon: "Settings"
    }
  ],

  testimonials: [
    {
      name: "Ayşe Demir",
      role: "TechFlow Çözümleri CFO",
      company: "TechFlow Çözümleri",
      quote: "Nexus Automate finansal süreçlerimizi dönüştürdü. Haftada 30 saat tasarruf ettik ve raporlama hatalarını %95 azalttık.",
      metrics: {
        savings: "%30 Maliyet Tasarrufu",
        time: "Haftada 30 Saat Tasarruf",
        accuracy: "%95 Hata Azalması"
      },
      logo: "TC"
    },
    {
      name: "Mehmet Özkan",
      role: "GlobalTech Operasyon Direktörü",
      company: "GlobalTech",
      quote: "Otomasyon çözümleri inanılmaz. Ekibimiz artık tekrarlayan işler yerine stratejik çalışmalara odaklanıyor.",
      metrics: {
        savings: "%40 Verimlilik Artışı",
        time: "Ayda 50 Saat Tasarruf",
        accuracy: "%99 Süreç Doğruluğu"
      },
      logo: "GT"
    },
    {
      name: "Zeynep Yılmaz",
      role: "YeniBir Pazarlama Direktörü",
      company: "YeniBir",
      quote: "Pazarlama kampanyalarımız artık tamamen otomatik ve önceki manuel yaklaşımımızdan %60 daha iyi performans gösteriyor.",
      metrics: {
        savings: "%25 Maliyet Azalması",
        time: "Haftada 40 Saat Tasarruf",
        accuracy: "%60 Daha İyi Performans"
      },
      logo: "YB"
    }
  ],

  faqData: [
    {
      question: "Entegrasyon ne kadar sürer?",
      answer: "Çoğu uygulama, mevcut sistemlerinizin karmaşıklığına bağlı olarak 2-4 hafta içinde tamamlanır. Ekibimiz süreç boyunca tam destek sağlar."
    },
    {
      question: "Veri güvenliğini nasıl sağlıyorsunuz?",
      answer: "Kurumsal düzeyde şifreleme, SOC 2 uyumluluğu kullanıyor ve sektör en iyi uygulamalarını takip ediyoruz. Tüm veriler uçtan uca şifrelenir ve güvenli, sertifikalı veri merkezlerinde saklanır."
    },
    {
      question: "Fiyatlandırma modeliniz nedir?",
      answer: "Fiyatlandırmamız otomatikleştirilen süreç sayısı ve kullanıcı sayısına dayanır. İşletmeniz için en uygun olanı belirlemek üzere ücretsiz danışmanlık ile esnek aylık ve yıllık planlar sunuyoruz."
    },
    {
      question: "Eğitim ve destek sağlıyor musunuz?",
      answer: "Evet, ekibiniz için kapsamlı eğitim, detaylı dokümantasyon ve sürekli destek sağlıyoruz. Müşteri başarı ekibimiz otomasyon ROI'nizi maksimize etmenizde yardımcı olmak için hazır."
    },
    {
      question: "Mevcut yazılımlarımızla entegre olabilir misiniz?",
      answer: "Kesinlikle! Salesforce, QuickBooks, Slack gibi popüler iş araçlarıyla önceden oluşturulmuş entegrasyonlarımız var. Özel entegrasyonlar da mevcuttur."
    }
  ]
};