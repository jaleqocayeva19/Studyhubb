# StudyHub

StudyHub məktəblilərin dərsləri planlı öyrənməsi, biliklərini yoxlaması və yeni təhsil imkanlarını kəşf etməsi üçün hazırlanmış tədris platformasıdır.

## Əsas imkanlar

- **1–11-ci siniflər üzrə dərs seçimi:** fənn və mövzular üzrə öyrənmə.
- **İnteraktiv laboratoriyalar:** mövzuları virtual təcrübə və tapşırıqlarla araşdırmaq.
- **Sınaqlar və yarışlar:** bilikləri yoxlamaq və nəticələri izləmək.
- **Özünə-mentorluq planlayıcısı:** öyrənmə tapşırıqlarını planlaşdırmaq və irəliləyişi izləmək.
- **AI səhifə oxuyucusu:** açıq səhifəni sadə dildə izah edir; Gemini modelləri ardıcıl yoxlanılır və hamısı əlçatmaz olduqda səhifə məzmununa əsaslanan oflayn köməkçi cavab verir.
- **İstifadəçi hesabı:** Supabase Auth ilə qeydiyyat və giriş, rol üzrə istifadəçi metadata-sı və profil yenilənməsi; internet olmadıqda localStorage ehtiyat hesabı kimi işləyir.
- **İki rol üzrə təcrübə:** şagird hesabları müəllim kataloqunda filterlənən profilləri görür, müəllimləri qiymətləndirir və repetitor elanı yerləşdirə bilir; müəllimlər şagird elanlarına təklif göndərir, sınaq yaradır və dərs cədvəli qurur.
- **Müəllim rəyləri:** şagirdlər biliyi, izah bacarığını və ünsiyyəti 1–5 ulduzla qiymətləndirib rəy yaza bilər; reytinq və rəylər brauzerdə saxlanılır.
- **Müəllim profili və portfolio:** status, fənlər, təcrübə, dərs qiyməti və formatı, bio, CV/sertifikatlar və iş nümunələri profilə əlavə olunur.
- **Qaranlıq rejim:** tema seçimi brauzerdə yadda saxlanılır.
- **Oflayn PWA rejimi:** əsas tətbiq fayllarını və dərs məlumatlarını keşləyərək bağlantı olmadıqda əlçatan edir.
- **İmkanlar bələdçisi:** olimpiadalar, mübadilə proqramları və digər şagird imkanları barədə məlumat verir.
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

Gemini serverless inteqrasiyası üçün layihəni Vercel-ə yerləşdirin və layihə ayarlarında `GEMINI_API_KEY` mühit dəyişənini təyin edin. Brauzer əvvəlcə `/api/mentor` endpoint-inə sorğu göndərir. İstəyə görə, yerli və ya serverless endpoint olmayan yerləşdirmələrdə AI Mentor ayarlarına fərdi Gemini API açarı əlavə etmək olar.

Supabase hesablarının autentifikasiyası və profil metadata-sı buludda saxlanılır. Oflayn hesablar, profil keşləri, repetitor elanları, müəllim sınaqları və dərs cədvəlləri `localStorage`-da saxlanılır; yerli məlumatlar digər brauzerlərlə sinxronlaşmır.
