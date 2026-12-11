(() => {
  const sourcePacks = [
    {
      id: "10-physics-motion",
      grade: 10,
      subject: "Fizika",
      category: "Mövzu sınağı",
      title: "Hərəkət və qüvvə",
      description: "Sürət, təcil və Nyuton qanunları üzrə biliklərini yoxla.",
      xp: 25,
      questions: [
        { prompt: "Avtomobil 3 saatda 180 km yol gedir. Orta sürəti nə qədərdir?", options: ["30 km/saat", "60 km/saat", "90 km/saat", "540 km/saat"], answer: 1, explanation: "Orta sürət yolun zamana nisbətidir: v = s/t = 180/3 = 60 km/saat." },
        { prompt: "Sürəti 4 saniyədə 2 m/s-dən 14 m/s-yə dəyişən cismin təcili nə qədərdir?", options: ["2 m/s²", "3 m/s²", "4 m/s²", "6 m/s²"], answer: 1, explanation: "Təcil sürət dəyişməsinin zamana nisbətidir: a = (14 − 2)/4 = 3 m/s²." },
        { prompt: "Kütləsi 3 kq olan cismə 12 N xalis qüvvə təsir edir. Təcilini tap.", options: ["0,25 m/s²", "4 m/s²", "9 m/s²", "36 m/s²"], answer: 1, explanation: "Nyutonun II qanununa görə a = F/m = 12/3 = 4 m/s²." },
        { prompt: "Cisim düzxətli bərabərsürətli hərəkət edirsə, ona təsir edən xalis qüvvə necədir?", options: ["Sıfırdır", "Hərəkət istiqamətində artır", "Həmişə ağırlıq qüvvəsinə bərabərdir", "Sürətdən asılı olaraq dəyişir"], answer: 0, explanation: "Sürət dəyişmədiyi üçün təcil sıfırdır; F = ma olduğundan xalis qüvvə də sıfırdır." },
        { prompt: "Nyutonun III qanununa əsasən təsir və əks-təsir qüvvələri necə olur?", options: ["Eyni cismə təsir edir", "Modulları bərabər, istiqamətləri əks olur", "Modulları fərqli, istiqamətləri eyni olur", "Yalnız cisimlər sükunətdə olanda yaranır"], answer: 1, explanation: "Təsir və əks-təsir qüvvələri müxtəlif cisimlərə təsir edir, modulları bərabər, istiqamətləri isə əks olur." }
      ]
    },
    {
      id: "10-physics-energy",
      grade: 10,
      subject: "Fizika",
      category: "Mövzu sınağı",
      title: "İş, enerji və rəqslər",
      description: "Mexaniki iş, enerji və harmonik rəqsləri təkrarla.",
      xp: 30,
      questions: [
        { prompt: "10 N qüvvə cismin yerdəyişməsi istiqamətində 5 m yol boyunca təsir edir. Görülən iş nə qədərdir?", options: ["2 J", "15 J", "50 J", "500 J"], answer: 2, explanation: "Qüvvə və yerdəyişmə eyni istiqamətdədir: A = Fs = 10 × 5 = 50 J." },
        { prompt: "Kütləsi 2 kq olan cisim 3 m/s sürətlə hərəkət edir. Kinetik enerjisi nə qədərdir?", options: ["3 J", "6 J", "9 J", "18 J"], answer: 2, explanation: "Kinetik enerji Eₖ = mv²/2 = 2 × 3²/2 = 9 J." },
        { prompt: "Sürtünmənin olmadığı qapalı mexaniki sistemdə tam mexaniki enerji necə dəyişir?", options: ["Sabit qalır", "Həmişə artır", "Həmişə azalır", "Sıfıra bərabər olur"], answer: 0, explanation: "Sürtünmə olmadıqda kinetik və potensial enerji bir-birinə çevrilir, onların cəmi sabit qalır." },
        { prompt: "Yaylı rəqqasın periodu kütlə artdıqda necə dəyişir?", options: ["Azalır", "Artır", "Dəyişmir", "Sıfır olur"], answer: 1, explanation: "T = 2π√(m/k) olduğundan yay sərtliyi sabit qalarkən kütlənin artması periodu artırır." },
        { prompt: "Məcburi rəqslərin amplitudu hansı halda kəskin böyüyə bilər?", options: ["Rezonans zamanı", "Cisim sükunətdə olanda", "Sürtünmə artanda", "Qüvvə olmadıqda"], answer: 0, explanation: "Xarici təsirin tezliyi sistemin xüsusi tezliyinə yaxınlaşdıqda rezonans yaranır və amplitud kəskin arta bilər." }
      ]
    },
    {
      id: "10-physics-general",
      grade: 10,
      subject: "Fizika",
      category: "Ümumi sınaq",
      title: "Fizika üzrə ümumi sınaq",
      description: "Mexanika, enerji və molekulyar fizika mövzularından qarışıq suallar.",
      xp: 35,
      questions: [
        { prompt: "72 km/saat sürət neçə m/s-dir?", options: ["10 m/s", "20 m/s", "25 m/s", "72 m/s"], answer: 1, explanation: "km/saatı m/s-ə çevirmək üçün 3,6-ya bölürük: 72/3,6 = 20 m/s." },
        { prompt: "Cismə təsir edən xalis qüvvə sıfırdırsa, cisim hansı hərəkəti edə bilər?", options: ["Yalnız təcillə hərəkət", "Sükunətdə qala və ya sabit sürətlə düzxətli hərəkət edə bilər", "Yalnız çevrə üzrə hərəkət", "Mütləq dayanmalıdır"], answer: 1, explanation: "Nyutonun I qanununa görə xalis qüvvə sıfır olduqda cisim sükunətini və ya düzxətli bərabərsürətli hərəkətini saxlayır." },
        { prompt: "Cismin kütləsi 2 dəfə artır, sürəti dəyişmir. Kinetik enerji necə dəyişir?", options: ["2 dəfə artır", "2 dəfə azalır", "4 dəfə artır", "Dəyişmir"], answer: 0, explanation: "Eₖ = mv²/2 düsturunda sürət sabit olduqda enerji kütlə ilə düz mütənasibdir." },
        { prompt: "Temperatur sabit qalarkən ideal qazın həcmi azaldılır. Təzyiq necə dəyişir?", options: ["Azalır", "Artır", "Dəyişmir", "Sıfır olur"], answer: 1, explanation: "Boyl-Mariott qanununa görə sabit temperaturda pV sabitdir; həcm azalanda təzyiq artır." },
        { prompt: "Qüvvə və yerdəyişmə bir-birinə perpendikulyardırsa, qüvvənin işi nə qədərdir?", options: ["Maksimumdur", "Sıfırdır", "Fs-ə bərabərdir", "Mənfi sonsuzdur"], answer: 1, explanation: "A = Fs cos α. α = 90° olduqda cos 90° = 0 və iş sıfır alınır." }
      ]
    },
    {
      id: "10-math-functions",
      grade: 10,
      subject: "Riyaziyyat",
      category: "Mövzu sınağı",
      title: "Funksiya və qrafiklər",
      description: "Təyin oblastı, funksiya sıfırları və qrafiklər üzrə çalış.",
      xp: 25,
      questions: [
        { prompt: "f(x) = 2x − 6 funksiyasının sıfırı hansıdır?", options: ["−3", "0", "3", "6"], answer: 2, explanation: "Funksiyanın sıfırını tapmaq üçün 2x − 6 = 0 həll edilir; buradan x = 3." },
        { prompt: "f(x) = √(x − 2) funksiyasının təyin oblastı hansıdır?", options: ["x ≤ 2", "x ≥ 2", "Bütün həqiqi ədədlər", "x > 0"], answer: 1, explanation: "Kvadrat kökaltı ifadə mənfi ola bilməz: x − 2 ≥ 0, yəni x ≥ 2." },
        { prompt: "f(x) = x² funksiyasının qiymətlər çoxluğu hansıdır?", options: ["(−∞; +∞)", "(−∞; 0]", "[0; +∞)", "(0; +∞)"], answer: 2, explanation: "Həqiqi ədədin kvadratı mənfi olmur və 0 qiymətini alır; buna görə E(f) = [0; +∞)." },
        { prompt: "f(x) = 3x + 1 funksiyası bütün həqiqi ədədlərdə necədir?", options: ["Artan", "Azalan", "Sabit", "Cüt"], answer: 0, explanation: "Xətti funksiyanın x əmsalı 3 > 0 olduğuna görə funksiya bütün təyin oblastında artandır." },
        { prompt: "Qrafik şaquli xətt testindən keçmirsə, hansı nəticə doğrudur?", options: ["Qrafik xətti funksiyadır", "Bəzi x-lərə birdən çox y uyğun gəlir, ona görə qrafik funksiya deyil", "Funksiya mütləq artandır", "Təyin oblastı boşdur"], answer: 1, explanation: "Funksiya qrafikində hər x-ə ən çox bir y uyğun gəlməlidir. Şaquli xətt qrafiki iki nöqtədə kəsirsə bu şərt pozulur." }
      ]
    },
    {
      id: "10-math-trigonometry",
      grade: 10,
      subject: "Riyaziyyat",
      category: "Mövzu sınağı",
      title: "Triqonometriya və həndəsə",
      description: "Triqonometrik qiymətlər, üçbucaqlar və fəza fiqurlarını yoxla.",
      xp: 30,
      questions: [
        { prompt: "sin 30° qiyməti neçədir?", options: ["0", "1/2", "√2/2", "1"], answer: 1, explanation: "Standart triqonometrik qiymətlərə görə sin 30° = 1/2." },
        { prompt: "Düzbucaqlı üçbucaqda hipotenuz 10 sm, 30° bucağın qarşısındakı katet neçə sm-dir?", options: ["5 sm", "5√3 sm", "10√3 sm", "20 sm"], answer: 0, explanation: "sin 30° = qarşı katet/hipotenuz = 1/2; qarşı katet 10 × 1/2 = 5 sm." },
        { prompt: "Üçbucağın iki tərəfi 5 sm və 7 sm, aralarındakı bucaq 60°-dir. Üçüncü tərəfin kvadratı nədir?", options: ["39", "49", "74", "84"], answer: 0, explanation: "Kosinuslar teoremi: c² = 5² + 7² − 2·5·7·cos60° = 25 + 49 − 35 = 39." },
        { prompt: "Düz prizmanın oturacağının sahəsi 12 sm², hündürlüyü 5 sm-dir. Həcmi neçədir?", options: ["17 sm³", "30 sm³", "60 sm³", "120 sm³"], answer: 2, explanation: "Prizmanın həcmi oturacağın sahəsi ilə hündürlüyün hasilidir: V = 12 × 5 = 60 sm³." },
        { prompt: "cos²x + sin²x ifadəsinin qiyməti nəyə bərabərdir?", options: ["0", "1", "sin 2x", "cos 2x"], answer: 1, explanation: "Əsas triqonometrik eynilik cos²x + sin²x = 1-dir." }
      ]
    },
    {
      id: "10-math-general",
      grade: 10,
      subject: "Riyaziyyat",
      category: "Ümumi sınaq",
      title: "Riyaziyyat üzrə ümumi sınaq",
      description: "Funksiya, triqonometriya, həndəsə və məlumatlar üzrə qarışıq suallar.",
      xp: 35,
      questions: [
        { prompt: "f(x) = x² − 9 funksiyasının sıfırları hansılardır?", options: ["0 və 9", "−3 və 3", "−9 və 9", "Yalnız 3"], answer: 1, explanation: "x² − 9 = (x − 3)(x + 3) olduğundan sıfırlar x = −3 və x = 3-dür." },
        { prompt: "sin²x + cos²x = ?", options: ["2", "1", "0", "tan x"], answer: 1, explanation: "Bu, triqonometriyanın əsas eyniliyidir və cəmi həmişə 1-ə bərabərdir." },
        { prompt: "Tərəfi 4 sm olan kubun həcmi nə qədərdir?", options: ["16 sm³", "32 sm³", "48 sm³", "64 sm³"], answer: 3, explanation: "Kubun həcmi a³-dür: 4³ = 64 sm³." },
        { prompt: "Məlumatlar 2, 4, 4, 5, 10 olduqda ədədi orta neçədir?", options: ["4", "5", "6", "25"], answer: 1, explanation: "Ədədi orta cəmin sayına bölünməsidir: (2 + 4 + 4 + 5 + 10)/5 = 25/5 = 5." },
        { prompt: "y = −2x + 3 düz xəttinin meyl əmsalı hansıdır?", options: ["−2", "2", "3", "−3"], answer: 0, explanation: "y = kx + b şəklində meyl əmsalı x-in əmsalıdır; burada k = −2." }
      ]
    },
    {
      id: "11-physics-electromagnetism",
      grade: 11,
      subject: "Fizika",
      category: "Mövzu sınağı",
      title: "Elektrik və maqnit sahəsi",
      description: "Elektrik yükü, sahə intensivliyi və maqnit qüvvələri üzrə sınaq.",
      xp: 30,
      questions: [
        { prompt: "Elektrik sahəsinin intensivliyi hansı düsturla təyin olunur?", options: ["E = q/F", "E = F/q", "E = Fq", "E = q + F"], answer: 1, explanation: "Elektrik sahəsinin intensivliyi müsbət sınaq yükünə təsir edən qüvvənin yükə nisbətidir: E = F/q." },
        { prompt: "2 μC yükə 0,01 N qüvvə təsir edir. Elektrik sahəsinin intensivliyi neçə N/C-dir?", options: ["5 000", "20 000", "50 000", "200 000"], answer: 0, explanation: "E = F/q = 0,01/(2 × 10⁻⁶) = 5 000 N/C. Düzgün cavab 5 000 N/C-dir." },
        { prompt: "Müsbət nöqtəvi yükün yaratdığı elektrik sahəsi hansı istiqamətdə yönəlir?", options: ["Yükə doğru", "Yükdən uzağa", "Yük ətrafında toxunan istiqamətdə", "Sahənin istiqaməti yoxdur"], answer: 1, explanation: "Müsbət sınaq yükü müsbət mənbə yükündən itələnir, buna görə sahə yükdən uzağa yönəlir." },
        { prompt: "Maqnit sahəsində cərəyanlı naqilə təsir edən Amper qüvvəsi nə zaman sıfırdır?", options: ["Naqil sahəyə perpendikulyar olduqda", "Naqil sahə xətləri boyunca yönəldikdə", "Cərəyan artırıldıqda", "Maqnit induksiyası artdıqda"], answer: 1, explanation: "F = BIl sin α. Naqil sahə xətləri boyunca olduqda α = 0° və sin 0° = 0." },
        { prompt: "Elektrik yükünün saxlanması qanununa görə qapalı sistemdə yüklərin cəbri cəmi necə dəyişir?", options: ["Sabit qalır", "Həmişə artır", "Həmişə azalır", "Mütləq sıfır olur"], answer: 0, explanation: "Qapalı sistemdə elektrik yükləri yaranmır və itmir, yalnız cisimlər arasında paylanır; cəbri cəm sabitdir." }
      ]
    },
    {
      id: "11-physics-circuits",
      grade: 11,
      subject: "Fizika",
      category: "Mövzu sınağı",
      title: "Cərəyan, elektromaqnit rəqsləri və dalğalar",
      description: "Om qanunu, rəqslər və elektromaqnit dalğalarını təkrarla.",
      xp: 30,
      questions: [
        { prompt: "12 V gərginlik 4 Ω müqavimətə qoşulub. Cərəyan şiddəti nə qədərdir?", options: ["0,33 A", "3 A", "8 A", "48 A"], answer: 1, explanation: "Om qanunu: I = U/R = 12/4 = 3 A." },
        { prompt: "Tam dövrə üçün Om qanununda cərəyan şiddəti hansı ifadə ilə tapılır?", options: ["I = ε/(R + r)", "I = (R + r)/ε", "I = εR/r", "I = R/ε"], answer: 0, explanation: "Mənbənin EHQ-si ε, xarici müqavimət R, daxili müqavimət r olduqda I = ε/(R + r)." },
        { prompt: "İdeal LC konturunda elektrik enerjisi əsasən harada toplanır?", options: ["Kondensatorun elektrik sahəsində", "Naqilin kütləsində", "Havanın təzyiqində", "Yalnız istilik şəklində"], answer: 0, explanation: "Kondensator yüklü olduqda enerji onun elektrik sahəsində, cərəyan maksimum olduqda isə sarğacın maqnit sahəsində toplanır." },
        { prompt: "Transformatorun əsas işi nədir?", options: ["Dəyişən cərəyanın gərginliyini dəyişmək", "Sabit cərəyanı mexaniki enerjiyə çevirmək", "Elektrik yükünü yaratmaq", "Cərəyanın tezliyini sıfırlamaq"], answer: 0, explanation: "Transformator elektromaqnit induksiyası vasitəsilə dəyişən cərəyanın gərginliyini artırır və ya azaldır." },
        { prompt: "Elektromaqnit dalğaları vakuumda təxminən hansı sürətlə yayılır?", options: ["3 × 10⁴ m/s", "3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s"], answer: 2, explanation: "Vakuumda elektromaqnit dalğalarının sürəti işıq sürətinə bərabərdir: c ≈ 3 × 10⁸ m/s." }
      ]
    },
    {
      id: "11-physics-general",
      grade: 11,
      subject: "Fizika",
      category: "Ümumi sınaq",
      title: "Fizika üzrə ümumi sınaq",
      description: "Elektromaqnetizm, dalğalar və atom fizikası üzrə qarışıq suallar.",
      xp: 35,
      questions: [
        { prompt: "2 μC nöqtəvi yükdən 3 m məsafədə elektrik sahəsinin intensivliyini tapın. k = 9 × 10⁹ N·m²/C².", options: ["2 000 N/C", "3 000 N/C", "6 000 N/C", "18 000 N/C"], answer: 0, explanation: "E = k|q|/r² = (9 × 10⁹)(2 × 10⁻⁶)/9 = 2 000 N/C. Düzgün cavab 2 000 N/C-dir." },
        { prompt: "Qapalı konturdan keçən maqnit seli dəyişdikdə hansı hadisə baş verir?", options: ["Elektromaqnit induksiyası", "Fotoeffekt", "İfrat keçiricilik", "İşığın dispersiyası"], answer: 0, explanation: "Maqnit selinin dəyişməsi konturda induksiya EHQ-si və qapalı dövrədə induksiya cərəyanı yarada bilər." },
        { prompt: "Fotonun enerjisi hansı düsturla hesablanır?", options: ["E = mc²", "E = hν", "E = qU²", "E = mv"], answer: 1, explanation: "Foton enerjisi Plank düsturu ilə verilir: E = hν, burada h Plank sabiti, ν tezlikdir." },
        { prompt: "Fotoeffekt zamanı işığın tezliyi artırılıb, lakin düşən işığın intensivliyi dəyişməz saxlanılır. Fotoelektronların maksimal kinetik enerjisi necə dəyişir?", options: ["Artır", "Azalır", "Dəyişmir", "Mütləq sıfır olur"], answer: 0, explanation: "Eynşteyn tənliyinə görə Eₖ,max = hν − A; tezlik artdıqda maksimal kinetik enerji artır." },
        { prompt: "Radioaktiv nüvələrin sayı yarımparçalanma müddətindən sonra başlanğıc sayının hansı hissəsi olur?", options: ["Hamısı", "1/2-si", "1/4-ü", "1/8-i"], answer: 1, explanation: "Bir yarımparçalanma müddətindən sonra nüvələrin yarısı parçalanmamış qalır." }
      ]
    },
    {
      id: "11-math-polynomials",
      grade: 11,
      subject: "Riyaziyyat",
      category: "Mövzu sınağı",
      title: "Çoxhədlilər və bölünmə",
      description: "Çoxhədlinin dərəcəsi, əmsalları, qalıq və Hörner sxemi üzrə sınaq.",
      xp: 30,
      questions: [
        { prompt: "P(x) = 5x⁴ − 2x + 7 çoxhədlisinin dərəcəsi neçədir?", options: ["2", "3", "4", "5"], answer: 2, explanation: "Çoxhədlinin dərəcəsi sıfırdan fərqli ən yüksək qüvvətin göstəricisidir; burada 4-dür." },
        { prompt: "P(x) = −3x³ + 4x − 8 çoxhədlinin baş əmsalı hansıdır?", options: ["−8", "4", "−3", "3"], answer: 2, explanation: "Baş hədd −3x³ olduğuna görə baş əmsal −3-dür." },
        { prompt: "P(x)-i x − 2-yə böldükdə qalıq P(2)-yə bərabərdir. P(x) = x² + 1 üçün qalıq nədir?", options: ["1", "3", "4", "5"], answer: 3, explanation: "Qalıq teoreminə görə qalıq P(2) = 2² + 1 = 5-dir. Düzgün cavab 5-dir." },
        { prompt: "P(x) = B(x)·Q(x) + R(x) bərabərliyində qalıq sıfırdan fərqlidirsə, onun dərəcəsi necə olmalıdır?", options: ["Bölənin dərəcəsindən kiçik", "Bölənin dərəcəsindən böyük", "Həmişə 0", "Bölünənin dərəcəsinə bərabər"], answer: 0, explanation: "Çoxhədlinin bölünməsində qalıq sıfır ola bilər və ya dərəcəsi bölənin dərəcəsindən kiçik olmalıdır." },
        { prompt: "P(x) = x² − 5x + 6 çoxhədlisinin kökləri hansılardır?", options: ["−2 və −3", "2 və 3", "1 və 6", "−1 və 6"], answer: 1, explanation: "x² − 5x + 6 = (x − 2)(x − 3), buna görə köklər 2 və 3-dür." }
      ]
    },
    {
      id: "11-math-calculus",
      grade: 11,
      subject: "Riyaziyyat",
      category: "Mövzu sınağı",
      title: "Limit və törəmə",
      description: "Limit, törəmə və funksiyanın dəyişmə istiqaməti ilə bağlı tapşırıqlar.",
      xp: 30,
      questions: [
        { prompt: "lim(x→2)(3x + 1) qiyməti neçədir?", options: ["5", "6", "7", "8"], answer: 2, explanation: "Bu polinom funksiyası kəsilməzdir; x = 2 yazdıqda 3·2 + 1 = 7 alınır." },
        { prompt: "f(x) = x² funksiyasının törəməsi hansıdır?", options: ["x", "2x", "x²", "2"], answer: 1, explanation: "Qüvvət qaydasına görə (xⁿ)' = nxⁿ⁻¹; deməli (x²)' = 2x." },
        { prompt: "f(x) = x³ funksiyasının x = 2 nöqtəsində törəməsi neçədir?", options: ["6", "8", "12", "16"], answer: 2, explanation: "f'(x) = 3x²; f'(2) = 3·4 = 12." },
        { prompt: "f'(x) > 0 bütün intervalda olarsa, f funksiyası həmin intervalda necədir?", options: ["Azalan", "Artan", "Sabit", "Mütləq cüt"], answer: 1, explanation: "Törəmənin müsbət olması funksiyanın həmin intervalda artdığını göstərir." },
        { prompt: "f(x) = 5x + 4 funksiyasının törəməsi hansıdır?", options: ["4", "5", "5x", "x + 4"], answer: 1, explanation: "Xətti funksiyanın törəməsi x-in əmsalıdır: (5x + 4)' = 5." }
      ]
    },
    {
      id: "11-math-general",
      grade: 11,
      subject: "Riyaziyyat",
      category: "Ümumi sınaq",
      title: "Riyaziyyat üzrə ümumi sınaq",
      description: "Çoxhədli, törəmə, fəza həndəsəsi və ehtimaldan qarışıq suallar.",
      xp: 35,
      questions: [
        { prompt: "P(x) = 2x³ − x + 1 çoxhədlinin dərəcəsi neçədir?", options: ["1", "2", "3", "4"], answer: 2, explanation: "Ən yüksək qüvvət göstəricisi 3 olduğuna görə çoxhədlinin dərəcəsi 3-dür." },
        { prompt: "f(x) = x² + 3x funksiyasının törəməsi hansıdır?", options: ["2x + 3", "x + 3", "2x", "x² + 3"], answer: 0, explanation: "Hədlər üzrə törəmə alırıq: (x²)' + (3x)' = 2x + 3." },
        { prompt: "Radiusu 2 sm, hündürlüyü 5 sm olan silindrin həcmi hansıdır?", options: ["10π sm³", "20π sm³", "25π sm³", "40π sm³"], answer: 1, explanation: "Silindrin həcmi V = πr²h = π·2²·5 = 20π sm³." },
        { prompt: "Ədalətli zər bir dəfə atılır. Cüt ədəd düşmə ehtimalı nədir?", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, explanation: "Cüt nəticələr 2, 4, 6 olmaqla 6 mümkün nəticədən 3-üdür; ehtimal 3/6 = 1/2." },
        { prompt: "P(x) çoxhədlisi x − a-ya bölünürsə, hansı bərabərlik doğrudur?", options: ["P(a) = 0", "P(−a) = 1", "P(0) = a", "P(x) = a"], answer: 0, explanation: "Vuruqlar teoreminə görə x − a çoxhədlinin vuruğudursa və yalnız o halda P(a) = 0." }
      ]
    }
  ];

  function normalizePack(pack) {
    if (!pack || typeof pack.id !== "string" || !pack.id ||
        typeof pack.title !== "string" || !pack.title ||
        !Number.isInteger(Number(pack.grade)) || Number(pack.grade) < 1 || Number(pack.grade) > 11 ||
        typeof pack.subject !== "string" || !pack.subject.trim() ||
        !Array.isArray(pack.questions) || !pack.questions.length) return null;
    const category = String(pack.category || "").toLocaleLowerCase("az");
    const examType = ["buraxilis", "qebul", "movzu"].includes(pack.examType)
      ? pack.examType
      : category.includes("qəbul") || category.includes("qebul")
        ? "qebul"
        : category.includes("ümumi") || category.includes("burax")
          ? "buraxilis"
          : "movzu";
    const savedDifficulty = String(pack.difficulty || "").toLocaleLowerCase("az");
    const difficulty = ["asan", "orta", "cetin"].includes(savedDifficulty)
      ? savedDifficulty
      : savedDifficulty.includes("çətin") ? "cetin" : savedDifficulty.includes("asan") ? "asan" : "orta";
    const duration = Number.isInteger(Number(pack.duration)) && Number(pack.duration) > 0
      ? Number(pack.duration)
      : Math.max(5, pack.questions.length * 2);
    return {
      id: pack.id,
      title: pack.title.trim(),
      grade: Number(pack.grade),
      subject: pack.subject.trim(),
      examType,
      difficulty,
      duration,
      questions: pack.questions,
      createdBy: String(pack.createdBy || pack.author || "StudyHub").trim(),
      description: String(pack.description || ""),
      xp: Number.isFinite(Number(pack.xp)) ? Math.max(0, Number(pack.xp)) : pack.questions.length * 5
    };
  }

  const packs = sourcePacks.map(normalizePack).filter(Boolean);

  const participants = [
    { name: "Aysel M.", base: 460 },
    { name: "Murad R.", base: 390 },
    { name: "Nigar H.", base: 340 },
    { name: "Kamran T.", base: 275 },
    { name: "Leyla S.", base: 220 },
    { name: "Elvin Q.", base: 165 }
  ];

  function hash(value) {
    let result = 0;
    for (let index = 0; index < value.length; index += 1) {
      result = (result * 31 + value.charCodeAt(index)) >>> 0;
    }
    return result;
  }

  function getWeeklyPack(weekKey) {
    return packs[hash(weekKey) % packs.length];
  }

  function getLeaderboard(weekKey, studentScore) {
    const standings = participants.map((participant) => ({
      name: participant.name,
      points: participant.base + hash(`${weekKey}-${participant.name}`) % 121,
      isStudent: false
    }));
    standings.push({ name: "Sən", points: studentScore, isStudent: true });
    standings.sort((first, second) => second.points - first.points || first.name.localeCompare(second.name, "az"));
    return standings.map((entry, index) => ({ ...entry, rank: index + 1 }));
  }

  window.STUDYHUB_QUIZZES = {
    packs,
    normalizePack,
    getPack: (id) => packs.find((pack) => pack.id === id) || null,
    getWeeklyPack,
    getLeaderboard
  };
})();
