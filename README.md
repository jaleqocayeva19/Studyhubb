# StudyHub

StudyHub məktəblilərin dərsləri planlı öyrənməsi, biliklərini yoxlaması və yeni təhsil imkanlarını kəşf etməsi üçün hazırlanmış tədris platformasıdır.

## Əsas imkanlar

- **1–11-ci siniflər üzrə dərs seçimi:** fənn və mövzular üzrə öyrənmə.
- **Sinifə uyğun Ev tabı:** şagirdin sinifinə görə fənlər, mövzu irəliləyişi, son dərslər, sınaqlar və laboratoriya qısa yolları.
- **Sürətli qeydiyyat:** şagird üçün sinif, müəllim üçün isə yalnız əsas hesab məlumatları tələb olunur; əlavə profil məlumatları sonradan doldurula bilər.
- **Daxili naviqasiya tarixçəsi:** dərs, sınaq və simulyasiya səhifələrindən Geri/Bağla ilə çıxış; vaxtlı sınaqda cavabları itirməmək üçün təsdiq.
- **İnteraktiv laboratoriyalar:** daxili Canvas simulyasiyaları internet olmadan işləyir; Desmos tipli qrafik qurucu lokal ifadə parserindən istifadə edir.
- **Sınaqlar və yarışlar:** vahid sınaq sxemi, sinif/fənn/imtahan növü/status/çətinlik üzrə birgə filtrlər və işlənmiş sınaqların yerli izlənməsi.
- **Özünə-mentorluq planlayıcısı:** öyrənmə tapşırıqlarını planlaşdırmaq və irəliləyişi izləmək.
- **AI Mentor:** açıq mövzuya uyğun status, təhlükəsiz Markdown formatlı cavablar və əsas fikir → addım-addım izah → nümunə/yoxlama sualı quruluşu; Gemini modelləri əlçatmaz olduqda səhifə məzmununa əsaslanan oflayn köməkçi cavab verir.
- **İstifadəçi hesabı:** Supabase Auth ilə qeydiyyat və giriş, rol üzrə istifadəçi metadata-sı və profil yenilənməsi; internet olmadıqda localStorage ehtiyat hesabı kimi işləyir.
- **Səviyyə və nişanlar:** şagird XP-si, dərs/sınaq/laboratoriya/streak nailiyyətləri, müəllim dərsləri/sınaqları/şagird qoşulmaları üzrə səviyyələr və profil kartında seçilən SVG nişanları.
- **Görünüş və Dizayn:** beş hazır rəng şablonu, vurğu rəngi və intensivliyi, səth tonu, künc yumşaqlığı və şrift ölçüsü; dəyişikliklər localStorage-da saxlanılır.
- **Müəllimlər:** müəllim profilləri, rəylər və yayımlanmış dərslər bir bölmədə görünür; dərs yayımlama və abunəlik idarəetməsi Profilim səhifəsinin aşağı hissəsindədir.
- **Abunəlik prototipi:** müəllim Pulsuz planı 3 dərs/1 sınaq, Pro planı 20 dərs/10 sınaq limiti verir; şagird Pro demo statusu ödənişli dərs və birbaşa əlaqə qapılarını açır. Real ödəniş və server tərəfli hüquq yoxlaması yoxdur.
- **İki rol üzrə təcrübə:** şagird hesabları müəllim kataloqunda filterlənən profilləri görür, müəllimləri qiymətləndirir və repetitor elanı yerləşdirə bilir; müəllimlər şagird elanlarına təklif göndərir, sınaq yaradır və dərs cədvəli qurur.
- **Müəllim rəyləri:** şagirdlər biliyi, izah bacarığını və ünsiyyəti 1–5 ulduzla qiymətləndirib rəy yaza bilər; reytinq və rəylər brauzerdə saxlanılır.
- **Müəllim profili və portfolio:** status, fənlər, təcrübə, dərs qiyməti və formatı, bio, CV/sertifikatlar və iş nümunələri profilə əlavə olunur.
- **Profil diaqramları:** yerli Canvas çəkilişi ilə xarici diaqram kitabxanası olmadan işləyir.
- **Oflayn PWA rejimi:** HTML, CSS, JavaScript, daxili simulyasiyalar və dərs JSON faylları Service Worker tərəfindən əvvəlcədən keşlənir; seçilmiş sinif, son dərslər, XP/nişanlar və abunəlik demo statusu brauzerin localStorage yaddaşında qalır.
- **Təhsil və inkişaf imkanları:** olimpiadalar, proqramlar, təqaüdlər və digər şagird imkanları Profilim səhifəsinin aşağı hissəsində təqdim olunur.
- **Müəllim və məktəb bölmələri:** müəllim profilləri, məktəb komandaları və yerli fəallıq reytinqi.

## Qovluq strukturu

```text
Studyhubb/
├── assets/       # Şəkillər və digər statik resurslar
├── css/
│   └── style.css # Tətbiqin üslubları
├── data/         # Sinif və fənlər üzrə dərs məlumatları (JSON)
├── js/
│   ├── app.js        # Əsas tətbiq və naviqasiya
│   ├── data.js       # Dərs məlumatlarının idarəsi
│   ├── quizzes.js    # Sınaqlar
│   ├── labs.js       # İnteraktiv laboratoriyalar
│   ├── offline-desmos.js # Lokal funksiya parseri və qrafik qurucusu
│   ├── sim-math.js   # Riyaziyyat və ehtimal simulyasiyaları
│   ├── sim-physics.js # Fizika və dalğa simulyasiyaları
│   ├── sim-chemistry.js # Kimya simulyasiyaları
│   ├── planner.js    # Öyrənmə planlayıcısı
│   ├── profile.js    # Şagird və müəllim profilləri
│   ├── ecosystem.js  # İmkanlar, müəllimlər və məktəblər
│   ├── ai-mentor.js  # AI Mentor
│   ├── auth.js       # Supabase və yerli qeydiyyat/giriş
│   ├── supabase-config.js # Supabase layihə bağlantısı
│   └── theme.js      # Tema seçimi
├── api/
│   └── mentor.js     # Serverless AI endpoint
├── index.html    # Tətbiqin əsas səhifəsi
├── manifest.json # PWA konfiqurasiyası
└── sw.js         # Service Worker və oflayn keş
```

## Lokal işə salma

Layihənin kök qovluğunda terminal açın və lokal HTTP server başladın:

```bash
python -m http.server 8000
```

Sonra brauzerdə [http://localhost:8000](http://localhost:8000) ünvanını açın. Service Worker `file://` rejimində işləmədiyi üçün tətbiqi HTTP server üzərindən başladın; lokal sınaq üçün `localhost` uyğundur.

Gemini serverless inteqrasiyası üçün layihəni Vercel-ə yerləşdirin və layihə ayarlarında `GEMINI_API_KEY` mühit dəyişənini təyin edin. Brauzer əvvəlcə `/api/mentor` endpoint-inə sorğu göndərir. İstəyə görə, yerli və ya serverless endpoint olmayan yerləşdirmələrdə AI Mentor ayarlarına fərdi Gemini API açarı əlavə etmək olar. Bu onlayn cavab seçimi mövcud olsa da, dərslər, sınaqlar, dizayn, profil və daxili simulyasiyalar şəbəkəsiz işləyir.

Hesablar və profil metadata-sı bu quruluşda `localStorage`-da saxlanılır; yerli məlumatlar digər brauzerlərlə sinxronlaşmır. Tətbiq əsas işə düşmə və öyrənmə axınları üçün CDN, Supabase SDK və ya xarici diaqram kitabxanası yükləmir.

Müəllim dərsləri, şagird qoşulmaları və demo abunəlik statusları da yalnız `localStorage`-da saxlanılır. Planı aktivləşdirmək heç bir ödəniş tutmur və bu prototipdə giriş hüquqları server tərəfdən qorunmur.
