(() => {
  const storageKey = "studyhub-schools";
  const communityStorageKey = "studyhub-community";
  const quizStorageKey = "studyhub-teacher-quizzes";
  const courseStorageKey = "studyhub-teacher-courses";
  const subscriptionPlans = [
    { id: "free", label: "Pulsuz", features: ["Bütün dərslər və materiallar həmişə pulsuz", "Gündə 5 AI Mentor sorğusu", "Gündə 10 laboratoriya/simulyasiya istifadəsi"] },
    { id: "pro", label: "Pro", features: ["Limitsiz AI Mentor sorğusu", "Limitsiz laboratoriya istifadəsi", "Müəllim və şagirdlərlə birbaşa əlaqə"] },
    { id: "premium", label: "Premium", features: ["Pro planın bütün imkanları", "Müəllimlər üçün elan, kurs və dərs yerləşdirmə", "Ön sıralarda görünmə və tam analitika"] }
  ];
  const opportunities = [
    {
      id: "flex",
      icon: "🌎",
      title: "FLEX mübadilə proqramı",
      summary: "Bir tədris ili ABŞ-da məktəb və ailə həyatını təcrübə et.",
      eligibility: "Azərbaycan üzrə elan edilən sinif, yaş/doğum tarixi, vətəndaşlıq və digər meyarlar hər qəbul dövründə dəqiqləşir. Uyğunluğu yalnız cari ölkə elanına əsasən yoxla.",
      process: "Seçim mərhələləri adətən ərizə və bir neçə qiymətləndirmə mərhələsindən ibarət olur. Müddətlər və sənədlər illik elanla müəyyən edilir.",
      url: "https://www.discoverflex.org/"
    },
    {
      id: "national-olympiads",
      icon: "🏅",
      title: "Respublika Fənn Olimpiadaları",
      summary: "Fənn biliklərini ölkə miqyasında yoxla və növbəti mərhələlərə yüksəl.",
      eligibility: "Elm və Təhsil Nazirliyinin məlumatına görə, olimpiadalar ümumi təhsil müəssisələrinin 8–11-ci sinif şagirdləri üçün təşkil olunur. Fənn seçimi və mərhələ qaydaları cari tədris ilinin elanında verilir.",
      process: "Qeydiyyat və seçim mərhələləri rəsmi elanlarda açıqlanır. Hazırlığa seçdiyin fənnin proqramı və əvvəlki illərin tapşırıqları ilə başla.",
      url: "https://www.edu.gov.az/olimpiada-ve-musabiqeler/respublika-fenn-olimpiadalari"
    },
    {
      id: "young-scientists",
      icon: "🔬",
      title: "Sabahın Alimləri",
      summary: "Tədqiqat ideyanı layihəyə çevir və elmi müsabiqədə təqdim et.",
      eligibility: "Müsabiqə ümumi təhsil müəssisələrinin IX–XI sinif şagirdlərinə yönəlib. İstiqamətlər, komanda tərkibi və layihə tələblərini cari müsabiqə qaydalarında yoxla.",
      process: "Tədqiqat sualı seç, müəllim rəhbərlə plan qur, nəticələri sənədləşdir və rəsmi qeydiyyat tarixlərini izlə.",
      url: "https://sabahinalimleri.edu.az/"
    },
    {
      id: "international-olympiads",
      icon: "🌐",
      title: "Beynəlxalq Elm Olimpiadaları",
      summary: "Respublika seçimindən başlayaraq beynəlxalq fənn yarışlarına hazırlaş.",
      eligibility: "İştirakçılar fənn və olimpiada üzrə yaş hədlərinə uyğun seçilir. Nazirliyin məlumatına əsasən, Azərbaycan komandasına seçimdə respublika olimpiadasının nəticələri və dəvət mərhələləri nəzərə alına bilər.",
      process: "Milli seçim imtahanları və hazırlıq mərkəzləri barədə cari qaydaları Elm və Təhsil Nazirliyinin səhifəsindən öyrən.",
      url: "https://edu.gov.az/olimpiada-ve-musabiqeler/beynelxalq-fenn-olimpiadalari"
    },
    {
      id: "scholarships",
      icon: "🎓",
      title: "Erkən Təqaüd və İnkişaf proqramları",
      summary: "Yay məktəbləri, təqaüdlər və bacarıq proqramları üçün elanları izlə.",
      eligibility: "Proqramdan asılı olaraq sinif, yaş, akademik göstərici, dil biliyi və yaşayış şərtləri dəyişir. Müraciətdən əvvəl konkret proqramın rəsmi uyğunluq meyarlarını yoxla.",
      process: "Rəsmi təhsil və inkişaf elanlarını izləyərək sənədləri, son müraciət tarixini və maliyyələşmə şərtlərini ayrıca təsdiqlə.",
      url: "https://edu.gov.az/"
    }
  ];
  const gradeSuffixes = { 1: "ci", 2: "ci", 3: "cü", 4: "cü", 5: "ci", 6: "cı", 7: "ci", 8: "ci", 9: "cu", 10: "cu", 11: "ci" };
  const defaultSchools = [
    { id: "sample-baku", name: "Nümunə məktəb · Bakı", points: 240, teams: [{ id: "stem", name: "STEM komandası" }, { id: "math", name: "Riyaziyyat komandası" }] },
    { id: "sample-ganja", name: "Nümunə məktəb · Gəncə", points: 190, teams: [{ id: "science", name: "Elm komandası" }, { id: "language", name: "Dil komandası" }] },
    { id: "sample-sumgait", name: "Nümunə məktəb · Sumqayıt", points: 150, teams: [{ id: "discovery", name: "Kəşf komandası" }, { id: "math", name: "Riyaziyyat komandası" }] },
    { id: "sample-sheki", name: "Nümunə məktəb · Şəki", points: 105, teams: [{ id: "stem", name: "STEM komandası" }, { id: "reading", name: "Oxu komandası" }] },
    { id: "sample-lankaran", name: "Nümunə məktəb · Lənkəran", points: 80, teams: [{ id: "science", name: "Elm komandası" }, { id: "discovery", name: "Kəşf komandası" }] }
  ];
  let state = { schools: defaultSchools, accounts: [], activeEmail: "", member: null };
  let community = { requests: [], offers: [], ratings: [] };
  let teacherQuizzes = [];
  let teacherCourses = [];
  let teacherFilters = { subject: "all", status: "all", maxPrice: "" };
  let courseFilters = { grade: "all", subject: "all" };
  let storageMessage = "";
  let feedback = "";
  let communityFeedback = "";
  let reviewFeedback = "";
  let activeOpportunity = null;
  let activeTeacherId = null;
  let activeCourseId = null;
  let subscriptionModalOpen = false;
  let selectedSubscriptionPlan = "pro";
  let subscriptionFeedback = "";
  let schoolMode = "create";

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function formatSubscriptionDate(value) {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "";
    const months = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  function gradeLabel(grade) {
    return `${grade}-${gradeSuffixes[grade] || "ci"} sinif`;
  }

  function getCurrentUser() {
    return window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
  }

  function isStudentSubscribed(user) {
    return Boolean(user && user.role === "student" && window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user));
  }

  function isStudentAccountSubscribed(userId) {
    const subscription = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getSubscriptionStatus(userId);
    return Boolean(subscription && subscription.role === "student" &&
      (subscription.plan === "pro" || subscription.plan === "premium") && subscription.active);
  }

  function teacherPlan(user) {
    return window.STUDYHUB_SUBSCRIPTIONS.getSnapshot(user).plan;
  }

  function getTeacherUsage(userId) {
    return {
      lessons: teacherCourses.filter((course) => course.teacherId === userId).length,
      quizzes: teacherQuizzes.filter((quiz) => quiz.id.startsWith(`teacher-${userId}-`)).length
    };
  }

  function getTeacherAchievementStats(userId) {
    const courses = teacherCourses.filter((course) => course.teacherId === userId);
    const quizCount = teacherQuizzes.filter((quiz) => quiz.id.startsWith(`teacher-${userId}-`)).length;
    const enrollments = courses.flatMap((course) => course.enrollments);
    const students = new Set(enrollments);
    const engagement = enrollments.length;
    const xp = courses.length * 100 + quizCount * 80 + engagement * 20;
    return { lessons: courses.length, quizzes: quizCount, engagement, students: students.size, xp };
  }

  function getTeacherAnalytics(userId) {
    const stats = getTeacherAchievementStats(userId);
    const teacher = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getTeachers().find((item) => item.id === userId);
    const rating = teacher ? getTeacherRatingSummary(userId) : { average: "0.0", count: 0 };
    return { ...stats, averageRating: rating.average, ratingCount: rating.count };
  }

  function normalizeTeacherCourse(course) {
    if (!course || typeof course.id !== "string" || typeof course.teacherId !== "string" ||
        typeof course.teacherName !== "string" || typeof course.title !== "string" ||
        !Number.isInteger(Number(course.grade)) || Number(course.grade) < 1 || Number(course.grade) > 11 ||
        typeof course.subject !== "string" || typeof course.description !== "string") return null;
    const materialUrl = typeof course.materialUrl === "string" && /^https?:\/\/[^\s]+$/i.test(course.materialUrl)
      ? course.materialUrl.slice(0, 300)
      : "";
    return {
      id: course.id,
      teacherId: course.teacherId,
      teacherName: course.teacherName.slice(0, 90),
      title: course.title.trim().slice(0, 100),
      grade: Number(course.grade),
      subject: course.subject.trim().slice(0, 60),
      type: ["lesson", "material", "course"].includes(course.type) ? course.type : "lesson",
      description: course.description.trim().slice(0, 800),
      accessType: "free",
      price: 0,
      materialUrl,
      enrollments: Array.isArray(course.enrollments)
        ? [...new Set(course.enrollments.filter((id) => typeof id === "string"))].slice(0, 500)
        : [],
      createdAt: Number.isFinite(course.createdAt) ? course.createdAt : 0
    };
  }

  function readTeacherCourses() {
    try {
      const saved = JSON.parse(localStorage.getItem(courseStorageKey) || "[]");
      teacherCourses = Array.isArray(saved) ? saved.map(normalizeTeacherCourse).filter(Boolean).slice(0, 500) : [];
    } catch (error) {
      console.error("Müəllim dərslərini oxumaq mümkün olmadı.", error);
      teacherCourses = [];
    }
  }

  function persistTeacherCourses(nextCourses) {
    try {
      localStorage.setItem(courseStorageKey, JSON.stringify(nextCourses));
      teacherCourses = nextCourses;
      return true;
    } catch (error) {
      console.error("Müəllim dərslərini yadda saxlamaq mümkün olmadı.", error);
      communityFeedback = "Dərs məlumatlarını bu brauzerdə saxlamaq mümkün olmadı.";
      return false;
    }
  }

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const savedSchools = Array.isArray(saved.schools) ? saved.schools.filter((school) =>
        school && typeof school.id === "string" && typeof school.name === "string" && Array.isArray(school.teams)
      ) : [];
      state = {
        schools: savedSchools.length ? savedSchools : defaultSchools,
        accounts: Array.isArray(saved.accounts) ? saved.accounts.filter((account) =>
          account && typeof account.email === "string" && typeof account.salt === "string" && typeof account.passwordHash === "string" && typeof account.schoolId === "string"
        ) : [],
        activeEmail: typeof saved.activeEmail === "string" ? saved.activeEmail : "",
        member: saved.member && typeof saved.member.name === "string" && typeof saved.member.schoolId === "string" && typeof saved.member.teamId === "string"
          ? saved.member
          : null
      };
      if (!localStorage.getItem(storageKey)) persist();
    } catch (error) {
      storageMessage = "Məktəb məlumatlarını oxumaq mümkün olmadı.";
      console.error(storageMessage, error);
    }
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageMessage = "";
      return true;
    } catch (error) {
      storageMessage = "Məktəb məlumatlarını bu brauzerdə saxlamaq mümkün olmadı.";
      console.error(storageMessage, error);
      return false;
    }
  }

  function notifyApp() {
    document.dispatchEvent(new CustomEvent("studyhub:ecosystem-updated"));
  }

  function renderOpportunities() {
    const cards = opportunities.map((item) => `<article class="ecosystem-card opportunity-card">
      <span class="ecosystem-icon">${item.icon}</span>
      <p class="eyebrow">ŞAGİRDLƏR ÜÇÜN İMKAN</p>
      <h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.summary)}</p>
      <button class="secondary-button ecosystem-link-button" type="button" data-eco-action="open-opportunity" data-id="${item.id}">Ətraflı məlumat üçün kliklə <span aria-hidden="true">→</span></button>
    </article>`).join("");
    const opportunity = opportunities.find((item) => item.id === activeOpportunity);
    const modal = opportunity ? `<div class="ecosystem-modal-backdrop" data-eco-action="close-opportunity">
      <section class="ecosystem-modal" role="dialog" aria-modal="true" aria-labelledby="opportunity-modal-title">
        <button class="ecosystem-modal-close" type="button" data-eco-action="close-opportunity" aria-label="Pəncərəni bağla">×</button>
        <p class="eyebrow">RƏSMİ MƏLUMAT VƏ UYĞUNLUQ</p>
        <h2 id="opportunity-modal-title">${escapeHtml(opportunity.title)}</h2>
        <p>${escapeHtml(opportunity.summary)}</p>
        <h3>Yaş və sinif uyğunluğu</h3><p>${escapeHtml(opportunity.eligibility)}</p>
        <h3>Şərtlər və müraciət</h3><p>${escapeHtml(opportunity.process)}</p>
        <a class="primary-button ecosystem-official-link" href="${opportunity.url}" target="_blank" rel="noopener noreferrer">Rəsmi səhifəni aç ↗</a>
        <p class="ecosystem-disclaimer">Şərtlər və tarixlər dəyişə bilər; müraciətdən əvvəl rəsmi elanı yoxla.</p>
      </section>
    </div>` : "";
    return `<section id="section-opportunities" class="ecosystem-page profile-resource-section">
      <div class="section-heading ecosystem-heading"><div><p class="hero-kicker">KƏŞF ET · MÜRACİƏT ET · İRƏLİLƏ</p><h2 class="profile-resource-title">Təhsil və inkişaf imkanları</h2><p class="page-intro">Olimpiadalar, proqramlar, təqaüdlər və məktəb illərində qoşula biləcəyin digər imkanlar.</p></div></div>
      <div class="ecosystem-grid opportunities-grid">${cards}</div>
      ${modal}
    </section>`;
  }

  function renderTeachers() {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (user && user.role === "teacher") return `${renderStudentRequests(user)}${renderTeacherCourseLibrary(user)}${renderSubscriptionModal()}`;
    return `${renderTeacherDirectory()}${user && user.role === "student" ? renderStudentSearch(user) : ""}${renderTeacherCourseLibrary(user)}${renderSubscriptionModal()}`;
  }

  function getTeacherRatingSummary(teacherId) {
    const ratings = community.ratings.filter((rating) => rating.teacherId === teacherId);
    const average = ratings.length
      ? ratings.reduce((sum, rating) => sum + (rating.knowledge + rating.explanation + rating.communication) / 3, 0) / ratings.length
      : 0;
    return { average: average.toFixed(1), count: ratings.length };
  }

  function renderRatingPicker(name, label, value) {
    const selected = Number(value) || 0;
    return `<fieldset class="teacher-rating-fieldset">
      <legend>${label}</legend>
      <div class="teacher-rating-picker" role="group" aria-label="${label} üzrə ulduz reytinqi">
        ${[1, 2, 3, 4, 5].map((rating) => `<button type="button" class="teacher-rating-star${rating <= selected ? " is-selected" : ""}" data-rating-category="${name}" data-rating-choice="${rating}" aria-label="${rating} ulduz" aria-pressed="${rating === selected}">${rating <= selected ? "★" : "☆"}</button>`).join("")}
      </div>
      <input type="hidden" name="${name}" data-rating-input value="${selected}">
    </fieldset>`;
  }

  function renderTeacherContact(teacher) {
    const user = getCurrentUser();
    if (!user || user.role !== "student") {
      return user
        ? '<p class="teacher-review-note">Birbaşa əlaqə şagird hesabı ilə mümkündür.</p>'
        : '<button class="secondary-button teacher-contact-link" type="button" data-auth-open>Əlaqə üçün daxil ol</button>';
    }
    return isStudentSubscribed(user)
      ? `<a class="secondary-button teacher-contact-link" href="mailto:${escapeHtml(teacher.email)}">Əlaqə saxla</a>`
      : `<button class="secondary-button teacher-contact-link" type="button" data-eco-action="subscription-required" data-plan="pro">Pro / Premium abunəliyi tələb olunur</button>`;
  }

  function renderSubscriptionSummary(user) {
    const snapshot = window.STUDYHUB_SUBSCRIPTIONS.getSnapshot(user);
    const plan = subscriptionPlans.find((item) => item.id === snapshot.plan);
    const endDate = formatSubscriptionDate(snapshot.expiresAt);
    const usage = snapshot.usage;
    return `<article class="subscription-summary ecosystem-card">
      <p class="eyebrow">ABUNƏLİK STATUSU</p><h2>Cari plan: ${plan.label}</h2>
      ${endDate ? `<p>Abunəlik bitmə tarixi: <strong>${escapeHtml(endDate)}</strong></p>` : ""}
      ${snapshot.expired ? '<p class="ecosystem-feedback is-error">Abunəliyin müddəti bitib. İstədiyin planı yeniləyə bilərsən.</p>' : ""}
      <p class="subscription-usage-note">${snapshot.plan === "free"
        ? `Bu gün: AI Mentor ${usage.mentor} / 5 · Laboratoriya ${usage.labs} / 10 istifadəsi`
        : "AI Mentor və laboratoriyalar limitsizdir."}</p>
      ${!user ? '<p>Qonaq planı bu brauzerdə saxlanılır. Hesab yaratdıqda ayrıca hesab planından istifadə edəcəksən.</p>' : ""}
      <button class="secondary-button" type="button" data-eco-action="open-subscription">Planı idarə et</button>
    </article>`;
  }

  function renderSubscriptionPlanOverview(user) {
    const snapshot = window.STUDYHUB_SUBSCRIPTIONS.getSnapshot(user);
    return `<section class="subscription-overview" aria-labelledby="subscription-overview-title">
      <div class="section-heading ecosystem-heading"><div><p class="hero-kicker">PLANLARI MÜQAYİSƏ ET</p><h2 id="subscription-overview-title" class="profile-resource-title">Abunəlik imkanları</h2></div></div>
      <div class="subscription-plan-grid">${subscriptionPlans.map((plan) => `<article class="subscription-plan-card${snapshot.plan === plan.id ? " is-current" : ""}">
        <span>${plan.label}${snapshot.plan === plan.id ? " · cari plan" : ""}</span>
        <ul>${plan.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
        ${plan.id !== "free" ? `<button class="secondary-button" type="button" data-eco-action="select-subscription-plan" data-plan="${plan.id}">${plan.id === "premium" ? "Premium seç" : "Pro seç"}</button>` : ""}
      </article>`).join("")}</div>
      <p class="subscription-demo-notice">Bütün müəllim dərsləri və materialları bütün planlarda pulsuzdur. Ödəniş provayderi qoşulmayıb; kart formu yalnız demo üçündür.</p>
    </section>`;
  }

  function renderSubscriptionModal() {
    if (!subscriptionModalOpen) return "";
    const user = getCurrentUser();
    const snapshot = window.STUDYHUB_SUBSCRIPTIONS.getSnapshot(user);
    const cards = subscriptionPlans.map((plan) => {
      const current = snapshot.plan === plan.id;
      return `<article class="subscription-plan-card${current ? " is-current" : ""}">
        <span>${plan.label}${current ? " · cari plan" : ""}</span>
        <ul>${plan.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}</ul>
        ${plan.id === "free"
          ? current ? "<small>Aktiv plan</small>" : "<small>Ödəniş tələb etmir</small>"
          : `<button class="${selectedSubscriptionPlan === plan.id ? "primary-button" : "secondary-button"}" type="button" data-eco-action="select-subscription-plan" data-plan="${plan.id}"${current ? " disabled" : ""}>${current ? "Aktivdir" : `${plan.label} seç`}</button>`}
      </article>`;
    }).join("");
    const selectedPlanLabel = subscriptionPlans.find((plan) => plan.id === selectedSubscriptionPlan).label;
    return `<div class="ecosystem-modal-backdrop subscription-modal-backdrop" data-eco-action="close-subscription">
      <section class="ecosystem-modal subscription-modal" role="dialog" aria-modal="true" aria-labelledby="subscription-modal-title">
        <button class="ecosystem-modal-close" type="button" data-eco-action="close-subscription" aria-label="Pəncərəni bağla">×</button>
        <p class="eyebrow">ABUNƏLİK İDARƏETMƏSİ</p><h2 id="subscription-modal-title">Planını seç</h2>
        ${subscriptionFeedback ? `<p class="ecosystem-feedback is-error" role="alert">${escapeHtml(subscriptionFeedback.message)}</p>` : ""}
        <div class="subscription-plan-grid">${cards}</div>
        <p class="subscription-demo-notice">Ödəniş provayderi qoşulmayıb: bu forma yalnız demo aktivləşdirmə üçündür. Kart məlumatı göndərilmir və saxlanmır, real ödəniş aparılmır.</p>
        ${selectedSubscriptionPlan && snapshot.plan !== selectedSubscriptionPlan ? `<form id="subscription-payment-form" class="school-form subscription-payment-form" data-plan="${selectedSubscriptionPlan}" novalidate>
          <h3>${selectedPlanLabel} · 30 gün</h3>
          <div class="subscription-card-brand" data-card-brand>VISA · Mastercard</div>
          <label>Kart nömrəsi<input name="cardNumber" type="text" inputmode="numeric" autocomplete="off" maxlength="19" placeholder="0000 0000 0000 0000" data-card-number required></label>
          <label>Kart sahibinin adı və soyadı<input name="cardholder" type="text" autocomplete="off" maxlength="80" required></label>
          <div class="planner-form-row"><label>Bitmə tarixi<input name="expiry" type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="AA/İİ" data-card-expiry required></label>
          <label>CVV<input name="cvv" type="password" inputmode="numeric" autocomplete="off" maxlength="3" data-card-cvv required></label></div>
          <p class="ecosystem-feedback is-error" data-payment-status role="alert" hidden></p>
          <button class="primary-button" type="submit">Demo ödənişini təsdiqlə</button>
        </form>` : ""}
        ${snapshot.plan !== "free" ? '<button class="secondary-button" type="button" data-eco-action="cancel-subscription">Pulsuz plana qayıt</button>' : ""}
      </section>
    </div>`;
  }

  function renderTeacherDetails() {
    if (!activeTeacherId) return "";
    const teacher = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getTeachers()
      .find((item) => item.id === activeTeacherId);
    if (!teacher) return "";
    const user = window.STUDYHUB_AUTH.getUser();
    const ratings = community.ratings.filter((rating) => rating.teacherId === teacher.id);
    const summary = getTeacherRatingSummary(teacher.id);
    const ownReview = user && user.role === "student"
      ? ratings.find((rating) => rating.studentId === user.id)
      : null;
    const reviewForm = user && user.role === "student" && user.id !== teacher.id
      ? `<form id="teacher-review-form" class="teacher-review-form" data-teacher-id="${escapeHtml(teacher.id)}">
          <h3>${ownReview ? "Rəyini redaktə et" : "Müəllimi qiymətləndir"}</h3>
          <div class="teacher-rating-fields">
            ${renderRatingPicker("knowledge", "Bilik", ownReview && ownReview.knowledge)}
            ${renderRatingPicker("explanation", "İzah bacarığı", ownReview && ownReview.explanation)}
            ${renderRatingPicker("communication", "Ünsiyyət", ownReview && ownReview.communication)}
          </div>
          <label>Yazılı rəy<textarea name="text" rows="4" maxlength="600" required placeholder="Təcrübəni qısa təsvir et">${escapeHtml(ownReview ? ownReview.text : "")}</textarea></label>
          <button class="primary-button" type="submit">Rəyi yadda saxla</button>
        </form>`
      : user && user.id === teacher.id
        ? '<p class="teacher-review-note">Öz profilinə rəy əlavə edə bilməzsən.</p>'
        : user
          ? '<p class="teacher-review-note">Rəy əlavə etmək üçün şagird hesabından daxil ol.</p>'
          : '<div class="teacher-review-note"><p>Rəy yazmaq üçün şagird hesabına daxil ol.</p><button class="secondary-button" type="button" data-auth-open>Giriş / Qeydiyyat</button></div>';
    const reviewItems = ratings.length
      ? ratings.map((rating) => `<article class="teacher-review-item">
          <div class="teacher-review-heading"><strong>${escapeHtml(rating.studentName)}</strong><span>${((rating.knowledge + rating.explanation + rating.communication) / 3).toFixed(1)} ★</span></div>
          <p class="teacher-review-scores">Bilik ${rating.knowledge}/5 · İzah ${rating.explanation}/5 · Ünsiyyət ${rating.communication}/5</p>
          <p>${escapeHtml(rating.text)}</p>
        </article>`).join("")
      : '<p class="teacher-review-note">Hələ rəy yoxdur. İlk rəyi sən əlavə et.</p>';

    return `<div class="ecosystem-modal-backdrop" data-eco-action="close-teacher">
      <section class="ecosystem-modal teacher-detail-modal" role="dialog" aria-modal="true" aria-labelledby="teacher-modal-title">
        <button class="ecosystem-modal-close" type="button" data-eco-action="close-teacher" aria-label="Pəncərəni bağla">×</button>
        <p class="eyebrow">MÜƏLLİM PROFİLİ</p>
        <h2 id="teacher-modal-title">${escapeHtml(teacher.name)}</h2>
        <div class="teacher-rating-summary"><strong>${summary.average} ★</strong><span>${summary.count} rəy</span></div>
        <ul class="teacher-meta-list"><li>${escapeHtml(teacher.teacherStatus)}</li><li>${escapeHtml(teacher.subjects.join(" · "))}</li><li>${teacher.price} AZN/dərs</li><li>${escapeHtml(teacher.format)}</li><li>${teacher.experienceYears} il təcrübə</li></ul>
        <p class="teacher-profile-bio">${escapeHtml(teacher.bio)}</p>
        ${teacher.credentials.length ? `<h3>CV, təhsil və sertifikatlar</h3><ul class="teacher-detail-list">${teacher.credentials.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        ${teacher.portfolio.length ? `<h3>Portfolio işləri</h3><ul class="teacher-detail-list">${teacher.portfolio.map((item) => `<li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.description)}</a></li>`).join("")}</ul>` : ""}
        ${teacher.portfolioUrl ? `<a class="teacher-profile-link" href="${escapeHtml(teacher.portfolioUrl)}" target="_blank" rel="noopener noreferrer">Portfolio / sosial profil ↗</a>` : ""}
        ${renderTeacherContact(teacher)}
        ${reviewFeedback ? `<p class="ecosystem-feedback" role="status">${escapeHtml(reviewFeedback)}</p>` : ""}
        ${reviewForm}
        <section class="teacher-reviews-list"><h3>Şagird rəyləri · ${summary.count}</h3>${reviewItems}</section>
      </section>
    </div>`;
  }

  function renderTeacherDirectory() {
    const registeredTeachers = window.STUDYHUB_AUTH ? window.STUDYHUB_AUTH.getTeachers() : [];
    registeredTeachers.sort((first, second) =>
      Number(window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", second)) -
      Number(window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", first))
    );
    const subjects = [...new Set(registeredTeachers.flatMap((teacher) => teacher.subjects))].sort((a, b) => a.localeCompare(b, "az"));
    const statusOptions = ["Tələbə-müəllim", "Orta məktəb müəllimi", "Repetitor"];
    const filteredTeachers = registeredTeachers.filter((teacher) =>
      (teacherFilters.subject === "all" || teacher.subjects.includes(teacherFilters.subject)) &&
      (teacherFilters.status === "all" || teacher.teacherStatus === teacherFilters.status) &&
      (!teacherFilters.maxPrice || teacher.price <= Number(teacherFilters.maxPrice))
    );
    const cards = filteredTeachers.map((teacher, index) => {
      const summary = getTeacherRatingSummary(teacher.id);
      const premiumTeacher = window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", teacher);
      return `<article class="ecosystem-card teacher-card">
      <div class="teacher-avatar teacher-avatar-${index % 4}" aria-hidden="true">${escapeHtml(Array.from(teacher.name)[0] || "M")}</div>
      <p class="eyebrow">${premiumTeacher ? '<span class="premium-teacher-badge">Premium · ön sırada</span> ' : ""}${escapeHtml(teacher.subjects.join(" · "))}</p>
      <h2>${escapeHtml(teacher.name)}</h2>
      <span class="teacher-experience">${escapeHtml(teacher.teacherStatus)} · ${teacher.experienceYears} il təcrübə</span>
      <div class="teacher-rating-summary"><strong>${summary.average} ★</strong><span>${summary.count} rəy</span></div>
      <p class="teacher-profile-bio">${escapeHtml(teacher.bio)}</p>
      <ul class="teacher-meta-list"><li>${teacher.price} AZN/dərs</li><li>${escapeHtml(teacher.format)}</li></ul>
      <button class="secondary-button teacher-details-button" type="button" data-eco-action="open-teacher" data-id="${escapeHtml(teacher.id)}">Profili və rəyləri aç</button>
      ${renderTeacherContact(teacher)}
    </article>`;
    }).join("");
    return `<section id="section-teachers" class="ecosystem-page">
      <div class="section-heading ecosystem-heading" style="margin-top:0"><div><p class="hero-kicker">BİLİK · TƏCRÜBƏ · DƏSTƏK</p><h1 class="page-title">Müəllimlər</h1><p class="page-intro">StudyHub-da qeydiyyatdan keçmiş müəllim profillərini fənn, status və dərs qiymətinə görə süz.</p></div></div>
      <form id="teacher-filter-form" class="ecosystem-filters">
        <label>Fənn<select name="subject"><option value="all">Bütün fənlər</option>${subjects.map((subject) => `<option value="${escapeHtml(subject)}"${teacherFilters.subject === subject ? " selected" : ""}>${escapeHtml(subject)}</option>`).join("")}</select></label>
        <label>Status<select name="status"><option value="all">Bütün statuslar</option>${statusOptions.map((item) => `<option value="${escapeHtml(item)}"${teacherFilters.status === item ? " selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></label>
        <label>Maksimum qiymət (AZN)<input type="number" name="maxPrice" min="0" max="10000" step="0.5" value="${escapeHtml(teacherFilters.maxPrice)}" placeholder="İstənilən qiymət"></label>
        <button class="secondary-button" type="submit">Filtrlə</button>
      </form>
      <div class="ecosystem-grid teachers-grid">${cards || '<div class="empty-state">Bu filtrlərlə müəllim tapılmadı. Müəllim hesabı qeydiyyatdan keçəndə burada görünəcək.</div>'}</div>
      ${renderTeacherDetails()}
    </section>`;
  }

  function renderStudentRequests(user) {
    const requests = community.requests.filter((request) => request.status !== "closed");
    const cards = requests.map((request) => {
      const requestOffers = community.offers.filter((offer) => offer.requestId === request.id);
      const ownRequest = request.studentId === user.id;
      const myOffer = requestOffers.find((offer) => offer.teacherId === user.id);
      const acceptedOffer = requestOffers.find((offer) => offer.id === request.acceptedOfferId);
      return `<article class="ecosystem-card student-request-card">
        <p class="eyebrow">${escapeHtml(request.subject)} · ${escapeHtml(gradeLabel(request.grade))}</p>
        <h2>${escapeHtml(request.title)}</h2><p>${escapeHtml(request.details)}</p>
        <ul class="teacher-meta-list"><li>${escapeHtml(request.format)}</li><li>${escapeHtml(request.studentName)}</li></ul>
        ${ownRequest ? `<section class="request-offers"><h3>Təkliflər · ${requestOffers.length}</h3>${requestOffers.length ? requestOffers.map((offer) => `<div class="request-offer"><p><strong>${escapeHtml(offer.teacherName)}</strong> · ${offer.price} AZN/dərs</p><p>${escapeHtml(offer.message)}</p>${request.acceptedOfferId === offer.id ? isStudentSubscribed(user) ? `<a href="mailto:${escapeHtml(offer.teacherEmail)}">Müəllimlə əlaqə saxla</a>` : '<button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="pro">Əlaqə üçün abunəliyi aktiv et</button>' : request.acceptedOfferId ? "<span class=\"teacher-experience\">Başqa müəllim qəbul edildi.</span>" : `<button class="secondary-button" type="button" data-eco-action="accept-tutor-offer" data-offer-id="${escapeHtml(offer.id)}">Qəbul et</button>`}</div>`).join("") : "<p>Hələ təklif yoxdur.</p>"}</section>` : myOffer
          ? acceptedOffer && acceptedOffer.teacherId === user.id
            ? isStudentAccountSubscribed(request.studentId)
              ? `<p class="ecosystem-feedback">Təklif qəbul edildi. <a href="mailto:${escapeHtml(request.studentEmail || "")}">Şagirdlə əlaqə saxla</a>.</p>`
              : '<p class="teacher-experience">Şagirdin birbaşa əlaqə abunəliyi aktiv deyil.</p>'
            : '<p class="ecosystem-feedback">Təklif göndərildi.</p>'
          : request.acceptedOfferId
            ? '<p class="teacher-experience">Bu elan üzrə müəllim artıq qəbul edilib.</p>'
            : `<button class="secondary-button" type="button" data-eco-action="${window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user) ? "offer-tutor" : "subscription-required"}" data-plan="pro" data-request-id="${escapeHtml(request.id)}">${window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user) ? "Təklif göndər / Qəbul et" : "Pro / Premium abunəliyi tələb olunur"}</button>`}
      </article>`;
    }).join("");
    return `<section id="section-teachers" class="ecosystem-page">
      <div class="section-heading ecosystem-heading" style="margin-top:0"><div><p class="hero-kicker">ŞAGİRDLƏRİN TƏLƏBİ · SƏNİN TƏCRÜBƏN</p><h1 class="page-title">Repetitor Axtaran Şagirdlər</h1><p class="page-intro">Şagird elanlarına təklif göndər, qəbul olunduqda əlaqə məlumatı paylaşılır.</p></div></div>
      ${communityFeedback ? `<p class="ecosystem-feedback" role="status">${escapeHtml(communityFeedback)}</p>` : ""}
      <div class="ecosystem-grid teachers-grid">${cards || '<div class="empty-state">Hazırda repetitor axtaran şagird elanı yoxdur.</div>'}</div>
    </section>`;
  }

  function renderStudentRequestForm() {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    const subjects = ["Riyaziyyat", "Fizika", "Azərbaycan dili", "İngilis dili", "Kimya", "Biologiya", "İnformatika", "Digər"];
    return `<article class="ecosystem-card request-form-card"><p class="eyebrow">MÜƏLLİM AXTAR</p><h2>Repetitor axtarıram</h2>
      ${user && user.role === "student" && window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user) ? `<form id="student-request-form" class="school-form">
        <label>Elanın başlığı<input name="title" type="text" maxlength="90" required placeholder="Məsələn, Fizikadan repetitor axtarıram"></label>
        <div class="planner-form-row"><label>Sinif<select name="grade" required>${Array.from({ length: 11 }, (item, index) => `<option value="${index + 1}"${String(index + 1) === user.grade ? " selected" : ""}>${gradeLabel(index + 1)}</option>`).join("")}</select></label>
        <label>Fənn<select name="subject" required>${subjects.map((item) => `<option>${escapeHtml(item)}</option>`).join("")}</select></label></div>
        <label>Dərs formatı<select name="format"><option>Onlayn</option><option>Əyani</option><option>Hər ikisi</option></select></label>
        <label>Əlavə məlumat<textarea name="details" maxlength="500" rows="3" placeholder="Mövzu, məqsəd və uyğun vaxt barədə qısa məlumat"></textarea></label>
        <button class="primary-button" type="submit">Elan yerləşdir</button>
      </form>` : user && user.role === "student"
        ? '<p>Repetitor elanı yerləşdirmək və müəllimlərlə əlaqə saxlamaq üçün Pro və ya Premium planı tələb olunur.</p><button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="pro">Abunəliyə bax</button>'
        : '<p>Repetitor elanı yerləşdirmək üçün şagird hesabına daxil ol.</p><button class="secondary-button" type="button" data-auth-open>Giriş / Qeydiyyat</button>'}
    </article>`;
  }

  function renderStudentSearch(user) {
    const requests = community.requests.filter((request) => request.studentId === user.id)
      .map((request) => {
        const requestOffers = community.offers.filter((offer) => offer.requestId === request.id);
        return `<article class="ecosystem-card"><p class="eyebrow">${escapeHtml(request.subject)} · ${escapeHtml(gradeLabel(request.grade))}</p><h2>${escapeHtml(request.title)}</h2><p>${escapeHtml(request.details)}</p><span class="teacher-experience">Təkliflər: ${requestOffers.length} · ${escapeHtml(request.status)}</span>
          ${requestOffers.map((offer) => `<div class="request-offer"><p><strong>${escapeHtml(offer.teacherName)}</strong> · ${offer.price} AZN/dərs</p><p>${escapeHtml(offer.message)}</p>${request.acceptedOfferId === offer.id ? isStudentSubscribed(user) ? `<a href="mailto:${escapeHtml(offer.teacherEmail)}">Müəllimlə əlaqə saxla</a>` : '<button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="pro">Əlaqə üçün abunəliyi aktiv et</button>' : request.acceptedOfferId ? "<span class=\"teacher-experience\">Başqa müəllim qəbul edildi.</span>" : `<button class="secondary-button" type="button" data-eco-action="accept-tutor-offer" data-offer-id="${escapeHtml(offer.id)}">${isStudentSubscribed(user) ? "Qəbul et" : "Abunəliklə qəbul et"}</button>`}</div>`).join("")}
        </article>`;
      })
      .join("");
    return `<section id="section-teachers" class="ecosystem-page">
      <div class="section-heading ecosystem-heading" style="margin-top:0"><div><p class="hero-kicker">SƏNƏ UYĞUN MÜƏLLİM TAP</p><h1 class="page-title">Repetitor Axtarıram</h1><p class="page-intro">Elan yerləşdir və müəllimlərdən təklif al. Qəbul etdiyin müəllimin əlaqə məlumatı görünəcək.</p></div></div>
      ${communityFeedback ? `<p class="ecosystem-feedback" role="status">${escapeHtml(communityFeedback)}</p>` : ""}
      <div class="schools-layout">${renderStudentRequestForm()}<div class="ecosystem-card"><p class="eyebrow">ELANLARIM</p><h2>Repetitor axtarışlarım</h2>${requests || "<p>Hələ elan yerləşdirməmisən.</p>"}</div></div>
    </section>`;
  }

  function getXp() {
    try {
      const progress = JSON.parse(localStorage.getItem("studyhub-progress") || "{}");
      return Number.isFinite(progress.xp) ? Math.max(0, progress.xp) : 0;
    } catch (error) {
      console.error("Şagird XP-sini oxumaq mümkün olmadı.", error);
      return 0;
    }
  }

  function renderSchoolOptions() {
    return state.schools.map((school) => `<option value="${escapeHtml(school.id)}"${state.member && state.member.schoolId === school.id ? " selected" : ""}>${escapeHtml(school.name)}</option>`).join("");
  }

  function renderTeamOptions(schoolId) {
    const school = state.schools.find((item) => item.id === schoolId) || state.schools[0];
    return school ? school.teams.map((team) => `<option value="${escapeHtml(team.id)}"${state.member && state.member.teamId === team.id && state.member.schoolId === school.id ? " selected" : ""}>${escapeHtml(team.name)}</option>`).join("") : "";
  }

  function renderRanking() {
    const xp = getXp();
    const members = state.member ? 1 : 0;
    return state.schools.map((school) => {
      const isStudentSchool = state.member && state.member.schoolId === school.id;
      return {
        ...school,
        score: (Number.isFinite(school.points) ? Math.max(0, school.points) : 0) + (isStudentSchool ? xp : 0),
        members: members && isStudentSchool ? members : 0,
        isStudentSchool
      };
    }).sort((left, right) => right.score - left.score || left.name.localeCompare(right.name, "az"));
  }

  function syncAuthMember() {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!user) {
      if (state.member && state.member.authUserId) {
        state.member = null;
        persist();
      }
      return;
    }
    if (user.role !== "student") {
      if (state.member && state.member.authUserId) {
        state.member = null;
        persist();
      }
      return;
    }
    if (!user.schoolName) {
      if (state.member && state.member.authUserId) {
        state.member = null;
        persist();
      }
      return;
    }
    let school = state.schools.find((item) => item.name.toLocaleLowerCase("az") === user.schoolName.toLocaleLowerCase("az"));
    let changed = false;
    if (!school) {
      school = { id: `auth-${user.id}`, name: user.schoolName, points: 0, teams: [{ id: "main", name: user.teamName || "Ümumi komanda" }] };
      state.schools.push(school);
      changed = true;
    }
    let team = school.teams.find((item) => item.name.toLocaleLowerCase("az") === user.teamName.toLocaleLowerCase("az"));
    if (!team) {
      team = school.teams[0] || { id: "main", name: "Ümumi komanda" };
      if (!school.teams.length) {
        school.teams.push(team);
        changed = true;
      }
      if (user.teamName !== team.name) window.STUDYHUB_AUTH.updateCurrentUser({ teamName: team.name });
    }
    const member = { name: user.name, schoolId: school.id, teamId: team.id, authUserId: user.id };
    if (JSON.stringify(state.member) !== JSON.stringify(member)) {
      state.member = member;
      changed = true;
    }
    if (changed) persist();
  }

  function renderSchools() {
    syncAuthMember();
    const ranking = renderRanking();
    const activeAccount = state.accounts.find((account) => account.email === state.activeEmail);
    const selectedSchool = state.schools.find((school) => school.id === (activeAccount && activeAccount.schoolId));
    const memberSchool = state.member && state.schools.find((school) => school.id === state.member.schoolId);
    const memberTeam = memberSchool && memberSchool.teams.find((team) => team.id === state.member.teamId);
    const leaderboard = ranking.map((school, index) => {
      const team = school.isStudentSchool && memberTeam ? memberTeam.name : "";
      const memberLabel = school.isStudentSchool && state.member
        ? `${state.member.name}${team ? ` · ${team}` : ""}`
        : "Nümunə reytinq";
      return `<li class="school-ranking-row${school.isStudentSchool ? " is-own-school" : ""}">
        <span class="school-rank">${index + 1}</span><div><strong>${escapeHtml(school.name)}</strong><small>${escapeHtml(memberLabel)} · ${school.members} yerli iştirakçı</small></div><b>${school.score} XP</b>
      </li>`;
    }).join("");
    const notice = storageMessage || feedback;
    return `<section id="section-schools" class="ecosystem-page">
      <div class="section-heading ecosystem-heading" style="margin-top:0"><div><p class="hero-kicker">BİRLİKDƏ DAHA GÜCLÜ</p><h1 class="page-title">Məktəblər</h1><p class="page-intro">Məktəb hesabını bu brauzerdə yarat, komanda seç və yerli fəallıq reytinqini izlə.</p></div></div>
      ${notice ? `<p class="ecosystem-feedback${storageMessage ? " is-error" : ""}" role="${storageMessage ? "alert" : "status"}">${escapeHtml(notice)}</p>` : ""}
      <div class="schools-layout">
        <div class="schools-main-column">
          <article class="ecosystem-card school-account-card">
            <div class="ecosystem-card-heading"><span class="ecosystem-icon">🏫</span><div><p class="eyebrow">MƏKTƏB İCMA HESABI</p><h2>${activeAccount ? "Hesab aktivdir" : "Hesab yarat və ya daxil ol"}</h2></div></div>
            ${activeAccount ? `<p class="school-account-summary"><strong>${escapeHtml(selectedSchool ? selectedSchool.name : "Məktəb")}</strong><br>${escapeHtml(activeAccount.email)}</p><button class="secondary-button" type="button" data-eco-action="school-logout">Hesabdan çıx</button>` : `<div class="school-account-tabs" role="tablist" aria-label="Məktəb hesabı əməliyyatı">
              <button type="button" role="tab" aria-selected="${schoolMode === "create"}" class="${schoolMode === "create" ? "selected" : ""}" data-eco-action="school-mode" data-mode="create">Hesab yarat</button>
              <button type="button" role="tab" aria-selected="${schoolMode === "login"}" class="${schoolMode === "login" ? "selected" : ""}" data-eco-action="school-mode" data-mode="login">Daxil ol</button>
            </div>
            ${schoolMode === "create" ? `<form class="school-form" id="school-create-form">
              <label>Məktəbin adı<input name="schoolName" type="text" maxlength="90" required placeholder="Məsələn, məktəbin adı"></label>
              <label>E-poçt<input name="email" type="email" maxlength="120" autocomplete="username" required></label>
              <label>Parol<input name="password" type="password" minlength="8" maxlength="128" autocomplete="new-password" required></label>
              <button class="primary-button" type="submit">Hesab yarat</button>
            </form>` : `<form class="school-form" id="school-login-form">
              <label>E-poçt<input name="email" type="email" maxlength="120" autocomplete="username" required></label>
              <label>Parol<input name="password" type="password" minlength="8" maxlength="128" autocomplete="current-password" required></label>
              <button class="primary-button" type="submit">Daxil ol</button>
            </form>`}`}
            <p class="school-local-disclaimer">Demo hesab yalnız bu brauzerdə saxlanır; serverə qoşulmur. Parol açıq mətnlə saxlanmır. Real məktəb girişi və təhlükəsizlik üçün server tərəfli hesab xidməti tələb olunur.</p>
          </article>
          <article class="ecosystem-card school-join-card">
            <div class="ecosystem-card-heading"><span class="ecosystem-icon school-join-icon">🤝</span><div><p class="eyebrow">KOMANDAYA QOŞUL</p><h2>Məktəbini və komandanı seç</h2></div></div>
            <form class="school-form" id="school-join-form">
              <label>Adın<input name="studentName" type="text" maxlength="60" required value="${escapeHtml(state.member ? state.member.name : "")}" placeholder="Şagird adı"></label>
              <label>Məktəb<select name="schoolId" id="school-select" required>${renderSchoolOptions()}</select></label>
              <label>Komanda<select name="teamId" id="team-select" required>${renderTeamOptions(state.member && state.member.schoolId)}</select></label>
              <button class="primary-button" type="submit">${state.member ? "Seçimi yenilə" : "Komandaya qoşul"}</button>
            </form>
            ${state.member ? `<p class="school-member-status" role="status">Qoşulmusan: <strong>${escapeHtml(state.member.name)}</strong> · ${escapeHtml(memberSchool ? memberSchool.name : "Məktəb")} · ${escapeHtml(memberTeam ? memberTeam.name : "")}</p>` : ""}
          </article>
        </div>
        <article class="ecosystem-card school-leaderboard-card">
          <div class="ecosystem-card-heading"><span class="ecosystem-icon school-rank-icon">↗</span><div><p class="eyebrow">YERLİ FƏALLIQ</p><h2>Məktəblərarası reytinq</h2></div></div>
          <ol class="school-ranking-list">${leaderboard}</ol>
          <p class="school-ranking-note">Nümunə məktəblərin xalları nümayiş üçündür. Sənin məktəbinin xalı bu brauzerdəki ümumi XP-yə əsasən dəyişir.</p>
        </article>
      </div>
    </section>`;
  }

  function render(section) {
    if (section === "opportunities") return renderOpportunities();
    if (section === "teachers") return renderTeachers();
    if (section === "teacherLessons") return renderTeacherLessons();
    if (section === "schools") return renderSchools();
    return "";
  }

  function renderProfileResources() {
    return `${renderOpportunities()}${renderTeacherLessons()}`;
  }

  function openSubscription(plan) {
    selectedSubscriptionPlan = plan === "premium" || plan === "pro"
      ? plan
      : window.STUDYHUB_SUBSCRIPTIONS.getSnapshot().plan === "pro" ? "premium" : "pro";
    subscriptionFeedback = null;
    subscriptionModalOpen = true;
    notifyApp();
  }

  function readCommunity() {
    try {
      const saved = JSON.parse(localStorage.getItem(communityStorageKey) || "{}");
      community = {
        requests: Array.isArray(saved.requests) ? saved.requests.filter((item) =>
          item && typeof item.id === "string" && typeof item.studentId === "string" &&
          typeof item.title === "string" && typeof item.subject === "string"
        ) : [],
        offers: Array.isArray(saved.offers) ? saved.offers.filter((item) =>
          item && typeof item.id === "string" && typeof item.requestId === "string" &&
          typeof item.teacherId === "string" && typeof item.teacherEmail === "string"
        ) : [],
        ratings: Array.isArray(saved.ratings) ? saved.ratings.filter((item) =>
          item && typeof item.id === "string" && typeof item.teacherId === "string" &&
          typeof item.studentId === "string" && typeof item.studentName === "string" &&
          typeof item.text === "string" && [item.knowledge, item.explanation, item.communication].every((rating) =>
            Number.isInteger(rating) && rating >= 1 && rating <= 5
          )
        ) : []
      };
    } catch (error) {
      console.error("Şagird və müəllim elanlarını oxumaq mümkün olmadı.", error);
    }
    try {
      const savedQuizzes = JSON.parse(localStorage.getItem(quizStorageKey) || "[]");
      teacherQuizzes = Array.isArray(savedQuizzes)
        ? savedQuizzes.map((quiz) => window.STUDYHUB_QUIZZES.normalizePack(quiz)).filter(Boolean)
        : [];
    } catch (error) {
      console.error("Müəllim sınaqlarını oxumaq mümkün olmadı.", error);
    }
    readTeacherCourses();
  }

  function persistCommunity() {
    try {
      localStorage.setItem(communityStorageKey, JSON.stringify(community));
      return true;
    } catch (error) {
      console.error("Elan məlumatlarını yadda saxlamaq mümkün olmadı.", error);
      return false;
    }
  }

  function createStudentRequest(values) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user)) {
      window.STUDYHUB_SUBSCRIPTIONS.require("contact", "pro");
      communityFeedback = "Elan yerləşdirmək və müəllimlərdən təklif almaq üçün Pro və ya Premium planı tələb olunur.";
      return false;
    }
    const title = String(values.title || "").trim();
    const grade = String(values.grade || "");
    const subject = String(values.subject || "").trim();
    const format = String(values.format || "");
    const details = String(values.details || "").trim();
    if (!user || user.role !== "student" || title.length < 5 || !/^(?:[1-9]|10|11)$/.test(grade) ||
        !subject || !["Onlayn", "Əyani", "Hər ikisi"].includes(format)) {
      communityFeedback = "Elanın başlığını, sinfini, fənnini və formatını yoxla.";
      return false;
    }
    const previous = JSON.stringify(community);
    community.requests.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      studentId: user.id,
      studentName: user.name,
      studentEmail: user.email,
      title: title.slice(0, 90),
      grade,
      subject,
      format,
      details: details.slice(0, 500) || "Əlavə məlumat verilməyib.",
      status: "Təklif gözlənilir",
      acceptedOfferId: ""
    });
    if (!persistCommunity()) {
      community = JSON.parse(previous);
      communityFeedback = "Elanı yadda saxlamaq mümkün olmadı.";
      return false;
    }
    communityFeedback = "Repetitor axtarışı elanı yerləşdirildi.";
    return true;
  }

  function sendTutorOffer(requestId) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user)) {
      window.STUDYHUB_SUBSCRIPTIONS.require("contact", "pro");
      communityFeedback = "Şagirdlərlə əlaqə saxlamaq üçün Pro və ya Premium planı tələb olunur.";
      return false;
    }
    const request = community.requests.find((item) => item.id === requestId);
    if (!user || user.role !== "teacher" || !request || request.studentId === user.id) return false;
    if (community.offers.some((offer) => offer.requestId === requestId && offer.teacherId === user.id)) return true;
    const previous = JSON.stringify(community);
    community.offers.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      requestId,
      teacherId: user.id,
      teacherName: user.name,
      teacherEmail: user.email,
      price: user.price,
      pricePeriod: user.pricePeriod,
      message: `${user.teacherStatus} · ${user.subjects.join(", ")} · ${user.format}. ${user.bio}`
    });
    if (!persistCommunity()) {
      community = JSON.parse(previous);
      communityFeedback = "Təklifi yadda saxlamaq mümkün olmadı.";
      return false;
    }
    communityFeedback = "Təklif şagirdə göndərildi.";
    return true;
  }

  function acceptTutorOffer(offerId) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("contact", user)) {
      window.STUDYHUB_SUBSCRIPTIONS.require("contact", "pro");
      communityFeedback = "Müəllimlə əlaqə saxlamaq üçün Pro və ya Premium planı tələb olunur.";
      return false;
    }
    const offer = community.offers.find((item) => item.id === offerId);
    const request = offer && community.requests.find((item) => item.id === offer.requestId);
    if (!user || user.role !== "student" || !request || request.studentId !== user.id) return false;
    const previous = JSON.stringify(community);
    request.acceptedOfferId = offer.id;
    request.status = "Müəllim qəbul edildi";
    if (!persistCommunity()) {
      community = JSON.parse(previous);
      communityFeedback = "Müəllim təklifini qəbul etmək mümkün olmadı.";
      return false;
    }
    communityFeedback = "Müəllim təklifi qəbul edildi. Əlaqə məlumatı elanda görünür.";
    return true;
  }

  function saveTeacherReview(teacherId, values) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    const teacher = auth && auth.getTeachers().find((item) => item.id === teacherId);
    const knowledge = Number(values.knowledge);
    const explanation = Number(values.explanation);
    const communication = Number(values.communication);
    const text = String(values.text || "").trim();
    if (!user || user.role !== "student" || !teacher || teacher.id === user.id) {
      reviewFeedback = "Rəy yalnız başqa müəllimin profilində şagird hesabı ilə yazıla bilər.";
      return false;
    }
    if (![knowledge, explanation, communication].every((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5) ||
        text.length < 5 || text.length > 600) {
      reviewFeedback = "Hər meyar üçün 1–5 ulduz seç və ən azı 5 simvolluq rəy yaz.";
      return false;
    }
    const previous = JSON.stringify(community);
    const existingIndex = community.ratings.findIndex((rating) =>
      rating.teacherId === teacher.id && rating.studentId === user.id
    );
    const review = {
      id: existingIndex >= 0 ? community.ratings[existingIndex].id : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      teacherId: teacher.id,
      studentId: user.id,
      studentName: user.name,
      knowledge,
      explanation,
      communication,
      text: text.slice(0, 600),
      updatedAt: new Date().toISOString()
    };
    if (existingIndex >= 0) community.ratings[existingIndex] = review;
    else community.ratings.unshift(review);
    if (!persistCommunity()) {
      community = JSON.parse(previous);
      reviewFeedback = "Rəyi bu brauzerdə yadda saxlamaq mümkün olmadı.";
      return false;
    }
    reviewFeedback = existingIndex >= 0 ? "Rəyin yeniləndi." : "Rəyin əlavə edildi.";
    return true;
  }

  function renderTeacherQuizForm() {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!user || user.role !== "teacher") return "";
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", user)) {
      return `<section class="teacher-quiz-creator ecosystem-card">
        <p class="eyebrow">MÜƏLLİM ALƏTLƏRİ</p><h2>Yeni sınaq yarat</h2>
        <p>Sınaq və digər müəllim materiallarını yayımlamaq üçün Premium planı tələb olunur.</p>
        <button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="premium">Premium planına bax</button>
      </section>`;
    }
    return `<section class="teacher-quiz-creator ecosystem-card">
      <p class="eyebrow">MÜƏLLİM ALƏTLƏRİ</p><h2>Yeni Sınaq Yarat</h2>
      <p class="subscription-usage-note">Premium plan · limitsiz yayımlama</p>
      <p>Hər sətrə bir sual yaz: sual | variant A | variant B | variant C | variant D | düzgün cavab (1–4) | izah</p>
      ${communityFeedback ? `<p class="ecosystem-feedback" role="status">${escapeHtml(communityFeedback)}</p>` : ""}
      <form id="teacher-quiz-form" class="school-form">
        <div class="planner-form-row"><label>Sinif<select name="grade">${Array.from({ length: 11 }, (item, index) => `<option value="${index + 1}">${index + 1}-ci sinif</option>`).join("")}</select></label>
        <label>Fənn<input name="subject" type="text" maxlength="60" value="${escapeHtml(user.subjects[0] || "")}" required></label></div>
        <label>Sınağın adı<input name="title" type="text" maxlength="100" required></label>
        <label>Qısa təsvir<input name="description" type="text" maxlength="240" required></label>
        <div class="planner-form-row">
          <label>İmtahan növü<select name="examType"><option value="movzu">Mövzu sınağı</option><option value="buraxilis">Buraxılış imtahanı</option><option value="qebul">Qəbul imtahanı</option></select></label>
          <label>Çətinlik<select name="difficulty"><option value="asan">Asan</option><option value="orta" selected>Orta</option><option value="cetin">Çətin</option></select></label>
        </div>
        <label>Müddət (dəqiqə)<input name="duration" type="number" min="1" max="240" value="10" required></label>
        <label>Suallar<textarea name="questions" rows="7" maxlength="8000" required placeholder="Sual | variant A | variant B | variant C | variant D | 1 | İzah"></textarea></label>
        <button class="primary-button" type="submit">Sınağı yayımla</button>
      </form>
    </section>${renderSubscriptionModal()}`;
  }

  function createTeacherQuiz(values) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (user && user.role === "teacher" && !window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", user)) {
      window.STUDYHUB_SUBSCRIPTIONS.require("publish", "premium");
      communityFeedback = "Müəllim sınağı yayımlamaq üçün Premium planı tələb olunur.";
      return false;
    }
    const grade = Number(values.grade);
    const examType = String(values.examType || "");
    const difficulty = String(values.difficulty || "");
    const duration = Number(values.duration);
    const subject = String(values.subject || "").trim();
    const title = String(values.title || "").trim();
    const description = String(values.description || "").trim();
    const rows = String(values.questions || "").split(/\r?\n/).map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts.some(Boolean));
    const questions = rows.map((parts) => ({
      prompt: parts[0],
      options: parts.slice(1, 5),
      answer: Number(parts[5]) - 1,
      explanation: parts[6] || ""
    }));
    if (!user || user.role !== "teacher" || !Number.isInteger(grade) || grade < 1 || grade > 11 ||
        !["buraxilis", "qebul", "movzu"].includes(examType) ||
        !["asan", "orta", "cetin"].includes(difficulty) ||
        !Number.isInteger(duration) || duration < 1 || duration > 240 ||
        subject.length < 2 || !title || !description || !questions.length ||
        questions.length > 30 || questions.some((question, index) =>
          rows[index].length !== 7 || !question.prompt || question.options.some((option) => !option) ||
          !Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3 || !question.explanation
        )) {
      communityFeedback = "Sınaq məlumatlarını və sual formatını yoxla. Hər sualda 4 variant, düzgün cavab (1–4) və izah olmalıdır.";
      return false;
    }
    const quiz = {
      id: `teacher-${user.id}-${Date.now()}`,
      title: title.slice(0, 100),
      grade,
      subject,
      examType,
      difficulty,
      duration,
      createdBy: user.name,
      questions,
      description: description.slice(0, 240),
      xp: Math.min(60, questions.length * 5)
    };
    const previous = teacherQuizzes;
    teacherQuizzes = [quiz, ...teacherQuizzes];
    try {
      localStorage.setItem(quizStorageKey, JSON.stringify(teacherQuizzes));
      communityFeedback = "Sınaq ümumi sınaqlar bazasına əlavə edildi.";
      return true;
    } catch (error) {
      teacherQuizzes = previous;
      console.error("Müəllim sınağını yadda saxlamaq mümkün olmadı.", error);
      communityFeedback = "Sınağı bu brauzerdə yadda saxlamaq mümkün olmadı.";
      return false;
    }
  }

  function renderTeacherCourseForm(user) {
    if (!user || user.role !== "teacher") return "";
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", user)) {
      return `<article class="ecosystem-card teacher-course-creator">
        <p class="eyebrow">MÜƏLLİM ALƏTLƏRİ</p><h2>Dərs, material və ya kurs yayımla</h2>
        <p>Elan, dərs və kurs yerləşdirmək üçün Premium planı tələb olunur. Yayımlanan bütün dərslər və materiallar şagirdlər üçün pulsuzdur.</p>
        <button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="premium">Premium planına bax</button>
      </article>`;
    }
    const subjectField = user.subjects.length
      ? `<select name="subject" required>${user.subjects.map((subject) => `<option>${escapeHtml(subject)}</option>`).join("")}</select>`
      : '<input name="subject" type="text" maxlength="60" required placeholder="Məsələn, Riyaziyyat">';
    return `<article class="ecosystem-card teacher-course-creator">
      <p class="eyebrow">MÜƏLLİM ALƏTLƏRİ</p><h2>Dərs, material və ya kurs yayımla</h2>
      <p class="subscription-usage-note">Premium plan · limitsiz yayımlama</p>
      <form id="teacher-course-form" class="school-form">
        <div class="planner-form-row"><label>Növ<select name="type"><option value="lesson">İzahlı dərs</option><option value="material">Material</option><option value="course">Kurs</option></select></label>
        <label>Sinif<select name="grade" required>${Array.from({ length: 11 }, (item, index) => `<option value="${index + 1}">${gradeLabel(index + 1)}</option>`).join("")}</select></label></div>
        <label>Fənn${subjectField}</label>
        <label>Başlıq<input name="title" type="text" maxlength="100" required></label>
        <label>İzah və məzmun<textarea name="description" rows="4" maxlength="800" required></textarea></label>
        <label>Material linki <span class="planner-field-hint">(istəyə görə, http(s) link)</span><input name="materialUrl" type="url" maxlength="300" placeholder="https://"></label>
        <p class="subscription-demo-notice">Bütün müəllim dərsləri və materialları həmişə pulsuzdur.</p>
        <button class="primary-button" type="submit">Dərsi yayımla</button>
      </form>
    </article>`;
  }

  function createTeacherCourse(values) {
    const user = getCurrentUser();
    if (!user || user.role !== "teacher") {
      communityFeedback = "Dərs yayımlamaq üçün müəllim hesabı ilə daxil ol.";
      return false;
    }
    if (!window.STUDYHUB_SUBSCRIPTIONS.canUse("publish", user)) {
      window.STUDYHUB_SUBSCRIPTIONS.require("publish", "premium");
      communityFeedback = "Dərs, material və kurs yayımlamaq üçün Premium planı tələb olunur.";
      return false;
    }
    const type = String(values.type || "");
    const grade = Number(values.grade);
    const subject = String(values.subject || "").trim();
    const title = String(values.title || "").trim();
    const description = String(values.description || "").trim();
    const materialUrl = String(values.materialUrl || "").trim();
    if (!["lesson", "material", "course"].includes(type) || !Number.isInteger(grade) || grade < 1 || grade > 11 ||
        subject.length < 2 || subject.length > 60 || !title || title.length > 100 ||
        description.length < 10 || description.length > 800 ||
        (materialUrl && !/^https?:\/\/[^\s]+$/i.test(materialUrl))) {
      communityFeedback = "Dərsin məlumatlarını, sinfini, fənnini və varsa http(s) material linkini yoxla.";
      return false;
    }
    const course = normalizeTeacherCourse({
      id: `course-${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      teacherId: user.id,
      teacherName: user.name,
      title,
      grade,
      subject,
      type,
      description,
      accessType: "free",
      price: 0,
      materialUrl,
      enrollments: [],
      createdAt: Date.now()
    });
    if (!course || !persistTeacherCourses([course, ...teacherCourses])) return false;
    communityFeedback = "Dərs Müəllim Dərsləri kataloqunda yayımlandı.";
    return true;
  }

  function removeTeacherCourse(courseId) {
    const user = getCurrentUser();
    const course = teacherCourses.find((item) => item.id === courseId);
    if (!user || user.role !== "teacher" || !course || course.teacherId !== user.id) return false;
    const nextCourses = teacherCourses.filter((item) => item.id !== courseId);
    if (!persistTeacherCourses(nextCourses)) return false;
    communityFeedback = "Dərs kataloqdan silindi.";
    if (activeCourseId === courseId) activeCourseId = null;
    return true;
  }

  function renderTeacherCourseCard(course, user) {
    const ownCourse = Boolean(user && user.role === "teacher" && user.id === course.teacherId);
    const typeLabel = { lesson: "İzahlı dərs", material: "Material", course: "Kurs" }[course.type];
    return `<article class="ecosystem-card teacher-course-card">
      <div class="teacher-course-card-top"><span class="course-type-pill">${typeLabel}</span><span class="course-access-pill">Həmişə pulsuz</span></div>
      <p class="eyebrow">${gradeLabel(course.grade)} · ${escapeHtml(course.subject)}</p>
      <h2>${escapeHtml(course.title)}</h2><p>${escapeHtml(course.description)}</p>
      <p class="teacher-course-author">Müəllim: ${escapeHtml(course.teacherName)}${ownCourse ? ` · Qoşulma: ${course.enrollments.length}` : ""}</p>
      <div class="teacher-course-actions"><button class="secondary-button" type="button" data-eco-action="open-course" data-id="${escapeHtml(course.id)}">Dərsə bax →</button>
      ${ownCourse ? `<button class="planner-delete-button" type="button" data-eco-action="delete-course" data-id="${escapeHtml(course.id)}" aria-label="Dərsi sil">×</button>` : ""}</div>
    </article>`;
  }

  function renderTeacherCourseModal() {
    const course = teacherCourses.find((item) => item.id === activeCourseId);
    if (!course) return "";
    const user = getCurrentUser();
    const ownCourse = Boolean(user && user.role === "teacher" && user.id === course.teacherId);
    const enrolled = Boolean(user && user.role === "student" && course.enrollments.includes(user.id));
    const showMaterial = true;
    return `<div class="ecosystem-modal-backdrop" data-eco-action="close-course">
      <section class="ecosystem-modal teacher-course-modal" role="dialog" aria-modal="true" aria-labelledby="teacher-course-modal-title">
        <button class="ecosystem-modal-close" type="button" data-eco-action="close-course" aria-label="Pəncərəni bağla">×</button>
        <p class="eyebrow">${gradeLabel(course.grade)} · ${escapeHtml(course.subject)} · Həmişə pulsuz</p>
        <h2 id="teacher-course-modal-title">${escapeHtml(course.title)}</h2>
        <p>Müəllim: ${escapeHtml(course.teacherName)}</p><p>${escapeHtml(course.description)}</p>
        ${showMaterial && course.materialUrl ? `<a class="primary-button ecosystem-official-link" href="${escapeHtml(course.materialUrl)}" target="_blank" rel="noopener noreferrer">Materialı aç ↗</a>` : ""}
        ${user && user.role === "student" && !enrolled
            ? '<button class="primary-button" type="button" data-eco-action="enroll-course" data-id="' + escapeHtml(course.id) + '">Dərsə qoşul</button>'
            : enrolled ? '<p class="ecosystem-feedback">Bu dərsə qoşulmusan.</p>' : ""}
        ${!user ? '<p>Dərsə qoşulmaq üçün şagird hesabına daxil ol.</p><button class="secondary-button" type="button" data-auth-open>Giriş / Qeydiyyat</button>' : ""}
      </section>
    </div>`;
  }

  function renderTeacherCourseListing(user) {
    const subjects = [...new Set(teacherCourses.map((course) => course.subject))]
      .sort((first, second) => first.localeCompare(second, "az"));
    const filteredCourses = teacherCourses.filter((course) =>
      (courseFilters.grade === "all" || String(course.grade) === courseFilters.grade) &&
      (courseFilters.subject === "all" || course.subject === courseFilters.subject)
    );
    const cards = filteredCourses.map((course) => renderTeacherCourseCard(course, user)).join("");
    return `<div class="teacher-course-library-content">
      <div class="teacher-course-filter ecosystem-filters">
        <label>Sinif<select data-course-filter="grade"><option value="all">Bütün siniflər</option>${Array.from({ length: 11 }, (item, index) => `<option value="${index + 1}"${courseFilters.grade === String(index + 1) ? " selected" : ""}>${gradeLabel(index + 1)}</option>`).join("")}</select></label>
        <label>Fənn<select data-course-filter="subject"><option value="all">Bütün fənlər</option>${subjects.map((subject) => `<option value="${escapeHtml(subject)}"${courseFilters.subject === subject ? " selected" : ""}>${escapeHtml(subject)}</option>`).join("")}</select></label>
      </div>
      <div class="ecosystem-grid teacher-course-grid">${cards || '<div class="empty-state">Hələ yayımlanmış dərs yoxdur. Müəllim hesabı ilə ilk dərsi əlavə et.</div>'}</div>
      ${renderTeacherCourseModal()}
    </div>`;
  }

  function renderTeacherCourseLibrary(user) {
    return `<section class="ecosystem-page profile-resource-section teacher-course-library">
      <div class="section-heading ecosystem-heading"><div><p class="hero-kicker">DƏRSLƏR · MATERİALLAR · KURSLAR</p><h2 class="profile-resource-title">Müəllim dərsləri</h2><p class="page-intro">Müəllimlərin izahlı dərslərini, materiallarını və kurslarını sinif və fənnə görə kəşf et.</p></div></div>
      ${renderTeacherCourseListing(user)}
    </section>`;
  }

  function renderTeacherLessons() {
    const user = getCurrentUser();
    return `<section id="section-teacher-lessons" class="ecosystem-page profile-resource-section">
      <div class="section-heading ecosystem-heading"><div><p class="hero-kicker">DƏRSLƏR · MATERİALLAR · ABUNƏLİK</p><h2 class="profile-resource-title">Müəllim dərsləri və abunəlik</h2><p class="page-intro">Dərsləri kəşf et, müəllim hesabı ilə dərs yayımla və abunəlik planını idarə et.</p></div></div>
      ${communityFeedback ? `<p class="ecosystem-feedback" role="status">${escapeHtml(communityFeedback)}</p>` : ""}
      <div class="teacher-lessons-layout">${renderSubscriptionSummary(user)}${renderTeacherCourseForm(user)}</div>
      ${renderSubscriptionPlanOverview(user)}
      <p class="subscription-demo-notice teacher-course-storage-note">Yayımlanan dərslər, qoşulmalar və plan statusları yalnız bu brauzerdə saxlanılır; başqa cihazlarla sinxronlaşmır.</p>
      ${renderTeacherCourseListing(user)}
      ${renderSubscriptionModal()}
    </section>`;
  }

  function isValidCardNumber(value) {
    const digits = String(value).replace(/\D/g, "");
    if (digits.length !== 16) return false;
    let sum = 0;
    for (let index = 0; index < digits.length; index += 1) {
      let digit = Number(digits[digits.length - 1 - index]);
      if (index % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }
    return sum % 10 === 0;
  }

  function getCardBrand(value) {
    const digits = String(value).replace(/\D/g, "");
    if (/^4/.test(digits)) return "Visa";
    const prefix = Number(digits.slice(0, 4));
    const shortPrefix = Number(digits.slice(0, 2));
    return (shortPrefix >= 51 && shortPrefix <= 55) || (prefix >= 2221 && prefix <= 2720) ? "Mastercard" : "";
  }

  function processSubscriptionPayment(values, plan) {
    const cardNumber = String(values.cardNumber || "").replace(/\D/g, "");
    const cardholder = String(values.cardholder || "").trim();
    const expiry = String(values.expiry || "");
    const cvv = String(values.cvv || "");
    const expiryMatch = expiry.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    const now = new Date();
    const expiryValid = expiryMatch && (
      Number(expiryMatch[2]) > now.getFullYear() % 100 ||
      (Number(expiryMatch[2]) === now.getFullYear() % 100 && Number(expiryMatch[1]) >= now.getMonth() + 1)
    );
    if (!getCardBrand(cardNumber) || !isValidCardNumber(cardNumber)) {
      subscriptionFeedback = { message: "Visa və ya Mastercard kart nömrəsini düzgün daxil et.", error: true };
      return false;
    }
    if (cardholder.length < 3 || cardholder.trim().split(/\s+/).length < 2) {
      subscriptionFeedback = { message: "Kart sahibinin adını və soyadını daxil et.", error: true };
      return false;
    }
    if (!expiryValid || !/^\d{3}$/.test(cvv)) {
      subscriptionFeedback = { message: "Bitmə tarixini gələcək AA/İİ formatında və 3 rəqəmli CVV daxil et.", error: true };
      return false;
    }
    const result = window.STUDYHUB_SUBSCRIPTIONS.activate(plan);
    if (!result.ok) {
      subscriptionFeedback = { message: result.message, error: true };
      return false;
    }
    subscriptionModalOpen = false;
    subscriptionFeedback = null;
    const endDate = formatSubscriptionDate(result.expiresAt);
    communityFeedback = `${plan === "premium" ? "Premium" : "Pro"} demo planı aktiv edildi. Bitmə tarixi: ${endDate}. Real ödəniş aparılmadı.`;
    return true;
  }

  function cancelSubscription() {
    const result = window.STUDYHUB_SUBSCRIPTIONS.cancel();
    if (!result.ok) {
      subscriptionFeedback = { message: result.message, error: true };
      return false;
    }
    subscriptionModalOpen = false;
    subscriptionFeedback = null;
    communityFeedback = "Pulsuz plana qayıdıldı.";
    return true;
  }

  function enrollTeacherCourse(courseId) {
    const user = getCurrentUser();
    const course = teacherCourses.find((item) => item.id === courseId);
    if (!user || user.role !== "student" || !course) {
      communityFeedback = "Dərsə qoşulmaq üçün şagird hesabına daxil ol.";
      return false;
    }
    if (course.enrollments.includes(user.id)) return true;
    const nextCourses = teacherCourses.map((item) => item.id === courseId
      ? { ...item, enrollments: [...item.enrollments, user.id].slice(0, 500) }
      : item);
    if (!persistTeacherCourses(nextCourses)) return false;
    communityFeedback = "Dərsə qoşuldun.";
    return true;
  }

  function bytesToHex(bytes) {
    return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) throw new Error("Bu brauzerdə təhlükəsiz parol emalı əlçatan deyil. HTTPS və ya localhost istifadə et.");
    const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const hash = await window.crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
    return bytesToHex(hash);
  }

  function randomSalt() {
    if (!window.crypto || !window.crypto.getRandomValues) throw new Error("Təhlükəsiz təsadüfi dəyər yaratmaq mümkün olmadı.");
    const salt = new Uint8Array(16);
    window.crypto.getRandomValues(salt);
    return salt;
  }

  function hexToBytes(value) {
    return new Uint8Array(value.match(/.{2}/g).map((part) => parseInt(part, 16)));
  }

  async function createSchoolAccount(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const schoolName = String(values.schoolName || "").trim();
    const email = String(values.email || "").trim().toLowerCase();
    const password = String(values.password || "");
    if (schoolName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      feedback = "Məktəb adını, düzgün e-poçtu və ən azı 8 simvolluq parolu daxil et.";
      notifyApp();
      return;
    }
    if (state.accounts.some((account) => account.email === email)) {
      feedback = "Bu e-poçtla yerli demo hesab artıq mövcuddur. Daxil ol.";
      notifyApp();
      return;
    }
    try {
      const salt = randomSalt();
      const passwordHash = await hashPassword(password, salt);
      const previous = JSON.stringify(state);
      const schoolId = `school-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const school = { id: schoolId, name: schoolName, points: 0, teams: [{ id: "main", name: "Ümumi komanda" }] };
      state.schools.push(school);
      state.accounts.push({ email, schoolId, salt: bytesToHex(salt), passwordHash });
      state.activeEmail = email;
      feedback = "Məktəb demo hesabı bu brauzerdə yaradıldı.";
      if (!persist()) {
        state = JSON.parse(previous);
        feedback = storageMessage;
      }
    } catch (error) {
      feedback = error.message || "Məktəb hesabını yaratmaq mümkün olmadı.";
      console.error("Məktəb demo hesabını yaratmaq mümkün olmadı.", error);
    }
    notifyApp();
  }

  async function loginSchoolAccount(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const email = String(values.email || "").trim().toLowerCase();
    const password = String(values.password || "");
    const account = state.accounts.find((item) => item.email === email);
    if (!account) {
      feedback = "Bu e-poçt üçün yerli demo hesab tapılmadı.";
      notifyApp();
      return;
    }
    try {
      const suppliedHash = await hashPassword(password, hexToBytes(account.salt));
      if (suppliedHash !== account.passwordHash) {
        feedback = "E-poçt və ya parol düzgün deyil.";
      } else {
        state.activeEmail = email;
        feedback = persist() ? "Məktəb demo hesabına daxil oldun." : storageMessage;
      }
    } catch (error) {
      feedback = error.message || "Hesaba daxil olmaq mümkün olmadı.";
      console.error("Məktəb demo hesabına daxil olmaq mümkün olmadı.", error);
    }
    notifyApp();
  }

  function joinSchool(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const name = String(values.studentName || "").trim();
    const school = state.schools.find((item) => item.id === String(values.schoolId || ""));
    const team = school && school.teams.find((item) => item.id === String(values.teamId || ""));
    if (name.length < 2 || !school || !team) {
      feedback = "Adını, məktəbi və uyğun komandanı seç.";
      notifyApp();
      return;
    }
    const previous = JSON.stringify(state.member);
    const authUser = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    state.member = { name: name.slice(0, 60), schoolId: school.id, teamId: team.id };
    if (authUser) {
      state.member.authUserId = authUser.id;
      window.STUDYHUB_AUTH.updateCurrentUser({ name: name.slice(0, 90), schoolName: school.name, teamName: team.name });
    }
    feedback = `${team.name} komandasına qoşuldun.`;
    if (!persist()) {
      state.member = previous ? JSON.parse(previous) : null;
      feedback = storageMessage;
    }
    notifyApp();
  }

  function updateTeams(schoolId) {
    const teamSelect = document.getElementById("team-select");
    const school = state.schools.find((item) => item.id === schoolId);
    if (!teamSelect || !school) return;
    teamSelect.innerHTML = school.teams.map((team) => `<option value="${escapeHtml(team.id)}">${escapeHtml(team.name)}</option>`).join("");
  }

  function closeOpportunity() {
    activeOpportunity = null;
    notifyApp();
  }

  function closeTeacherDetails() {
    activeTeacherId = null;
    reviewFeedback = "";
    notifyApp();
  }

  document.addEventListener("click", (event) => {
    const ratingChoice = event.target.closest("[data-rating-choice]");
    if (ratingChoice) {
      const fieldset = ratingChoice.closest(".teacher-rating-fieldset");
      const selectedRating = Number(ratingChoice.dataset.ratingChoice);
      const input = fieldset && fieldset.querySelector("[data-rating-input]");
      if (!input) return;
      input.value = String(selectedRating);
      fieldset.querySelectorAll("[data-rating-choice]").forEach((star) => {
        const selected = Number(star.dataset.ratingChoice) <= selectedRating;
        star.classList.toggle("is-selected", selected);
        star.setAttribute("aria-pressed", String(Number(star.dataset.ratingChoice) === selectedRating));
        star.textContent = selected ? "★" : "☆";
      });
      return;
    }
    const button = event.target.closest("[data-eco-action]");
    if (!button) return;
    const action = button.dataset.ecoAction;
    if (action === "open-opportunity") {
      activeOpportunity = button.dataset.id;
      notifyApp();
    } else if (action === "close-opportunity") {
      if (button.classList.contains("ecosystem-modal-backdrop") && event.target !== button) return;
      closeOpportunity();
    } else if (action === "open-teacher") {
      activeTeacherId = button.dataset.id;
      reviewFeedback = "";
      notifyApp();
    } else if (action === "close-teacher") {
      if (button.classList.contains("ecosystem-modal-backdrop") && event.target !== button) return;
      closeTeacherDetails();
    } else if (action === "open-subscription") {
      subscriptionFeedback = null;
      selectedSubscriptionPlan = window.STUDYHUB_SUBSCRIPTIONS.getSnapshot().plan === "pro" ? "premium" : "pro";
      subscriptionModalOpen = true;
      notifyApp();
    } else if (action === "subscription-required") {
      window.STUDYHUB_SUBSCRIPTIONS.require(button.dataset.plan === "premium" ? "publish" : "contact", button.dataset.plan || "pro");
    } else if (action === "select-subscription-plan") {
      if (button.dataset.plan === "pro" || button.dataset.plan === "premium") {
        selectedSubscriptionPlan = button.dataset.plan;
        subscriptionFeedback = null;
        subscriptionModalOpen = true;
        notifyApp();
      }
    } else if (action === "close-subscription") {
      if (button.classList.contains("ecosystem-modal-backdrop") && event.target !== button) return;
      subscriptionModalOpen = false;
      notifyApp();
    } else if (action === "cancel-subscription") {
      cancelSubscription();
      notifyApp();
    } else if (action === "open-course") {
      activeCourseId = button.dataset.id;
      notifyApp();
    } else if (action === "close-course") {
      if (button.classList.contains("ecosystem-modal-backdrop") && event.target !== button) return;
      activeCourseId = null;
      notifyApp();
    } else if (action === "enroll-course") {
      enrollTeacherCourse(button.dataset.id);
      notifyApp();
    } else if (action === "delete-course") {
      removeTeacherCourse(button.dataset.id);
      notifyApp();
    } else if (action === "school-mode") {
      schoolMode = button.dataset.mode === "login" ? "login" : "create";
      feedback = "";
      notifyApp();
    } else if (action === "school-logout") {
      const previousEmail = state.activeEmail;
      state.activeEmail = "";
      feedback = "Məktəb hesabından çıxdın.";
      if (!persist()) {
        state.activeEmail = previousEmail;
        feedback = storageMessage;
      }
      notifyApp();
    } else if (action === "offer-tutor") {
      sendTutorOffer(button.dataset.requestId);
      notifyApp();
    } else if (action === "accept-tutor-offer") {
      acceptTutorOffer(button.dataset.offerId);
      notifyApp();
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "subscription-payment-form") {
      event.preventDefault();
      const activated = processSubscriptionPayment(Object.fromEntries(new FormData(event.target).entries()), event.target.dataset.plan);
      if (activated) {
        notifyApp();
      } else {
        const status = event.target.querySelector("[data-payment-status]");
        if (status && subscriptionFeedback) {
          status.textContent = subscriptionFeedback.message;
          status.hidden = false;
        }
      }
    } else if (event.target.id === "teacher-filter-form") {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.target).entries());
      teacherFilters = {
        subject: String(values.subject || "all"),
        status: String(values.status || "all"),
        maxPrice: String(values.maxPrice || "")
      };
      notifyApp();
    } else if (event.target.id === "student-request-form") {
      event.preventDefault();
      createStudentRequest(Object.fromEntries(new FormData(event.target).entries()));
      notifyApp();
    } else if (event.target.id === "teacher-quiz-form") {
      event.preventDefault();
      createTeacherQuiz(Object.fromEntries(new FormData(event.target).entries()));
      notifyApp();
    } else if (event.target.id === "teacher-course-form") {
      event.preventDefault();
      createTeacherCourse(Object.fromEntries(new FormData(event.target).entries()));
      notifyApp();
    } else if (event.target.id === "teacher-review-form") {
      event.preventDefault();
      saveTeacherReview(event.target.dataset.teacherId, Object.fromEntries(new FormData(event.target).entries()));
      notifyApp();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-card-number]")) {
      const input = event.target;
      const digits = input.value.replace(/\D/g, "").slice(0, 16);
      input.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
      const brand = getCardBrand(digits);
      const brandLabel = input.form.querySelector("[data-card-brand]");
      if (brandLabel) brandLabel.textContent = brand || "VISA · Mastercard";
    } else if (event.target.matches("[data-card-expiry]")) {
      const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
      event.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    } else if (event.target.matches("[data-card-cvv]")) {
      event.target.value = event.target.value.replace(/\D/g, "").slice(0, 3);
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "school-select") updateTeams(event.target.value);
    if (event.target.matches("[data-course-filter]")) {
      const filter = event.target.dataset.courseFilter;
      if (filter === "grade" || filter === "subject") {
        courseFilters[filter] = event.target.value;
        notifyApp();
      }
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "school-create-form") {
      event.preventDefault();
      createSchoolAccount(event.target);
    } else if (event.target.id === "school-login-form") {
      event.preventDefault();
      loginSchoolAccount(event.target);
    } else if (event.target.id === "school-join-form") {
      event.preventDefault();
      joinSchool(event.target);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && subscriptionModalOpen) {
      subscriptionModalOpen = false;
      notifyApp();
    } else if (event.key === "Escape" && activeCourseId) {
      activeCourseId = null;
      notifyApp();
    } else if (event.key === "Escape" && activeOpportunity) closeOpportunity();
    else if (event.key === "Escape" && activeTeacherId) closeTeacherDetails();
  });

  document.addEventListener("studyhub:auth-updated", () => {
    syncAuthMember();
    notifyApp();
  });

  readState();
  readCommunity();
  window.STUDYHUB_ECOSYSTEM = {
    render,
    renderProfileResources,
    openSubscription,
    renderTeacherQuizForm,
    renderSubscriptionModal,
    getCustomQuizzes: () => teacherQuizzes.slice(),
    getQuizPack: (id) => teacherQuizzes.find((quiz) => quiz.id === id) || null,
    getTeacherAchievementStats,
    getTeacherAnalytics,
    isStudentSubscribed
  };
})();
