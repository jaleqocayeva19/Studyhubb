(() => {
  const storageKey = "studyhub-profile";
  const defaults = { name: "Qonaq", grade: "10", team: "Məktəb seçilməyib" };
  const gradeSuffixes = { 1: "ci", 2: "ci", 3: "cü", 4: "cü", 5: "ci", 6: "cı", 7: "ci", 8: "ci", 9: "cu", 10: "cu", 11: "ci" };
  let profile = { ...defaults };
  let storageMessage = "";
  let chartProgress = null;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    profile = {
      name: typeof saved.name === "string" && saved.name.trim() ? saved.name.trim().slice(0, 90) : defaults.name,
      grade: /^(?:[1-9]|10|11)$/.test(String(saved.grade)) ? String(saved.grade) : defaults.grade,
      team: typeof saved.team === "string" && saved.team.trim() ? saved.team.trim().slice(0, 80) : defaults.team
    };
  } catch (error) {
    storageMessage = "Profil məlumatlarını oxumaq mümkün olmadı.";
    console.error(storageMessage, error);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function gradeLabel(grade) {
    return `${grade}-${gradeSuffixes[grade] || "ci"} sinif`;
  }

  function getActivityTotals(progress) {
    const totals = { lessons: 0, quizzes: 0, tasks: 0, labs: 0 };
    (Array.isArray(progress.activity) ? progress.activity : []).forEach((day) => {
      Object.keys(totals).forEach((key) => {
        totals[key] += Number.isFinite(day[key]) ? Math.max(0, day[key]) : 0;
      });
    });
    return totals;
  }

  function getWeeklyActivity(progress) {
    const activityByDate = new Map((Array.isArray(progress.activity) ? progress.activity : []).map((day) => [day.date, day]));
    const labels = [];
    const lessons = [];
    const tasks = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setHours(12, 0, 0, 0);
      date.setDate(date.getDate() - offset);
      const key = [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
      labels.push(new Intl.DateTimeFormat("az", { weekday: "short" }).format(date));
      const day = activityByDate.get(key) || {};
      lessons.push(Number.isFinite(day.lessons) ? day.lessons : 0);
      tasks.push(Number.isFinite(day.tasks) ? day.tasks : 0);
    }
    return { labels, lessons, tasks };
  }

  function getBadgeIcon(path) {
    return `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="21" fill="currentColor" opacity=".12"></circle><path d="${path}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7"></path></svg>`;
  }

  function getAchievements(progress, user) {
    const teacher = Boolean(user && user.role === "teacher");
    if (teacher) {
      const stats = window.STUDYHUB_ECOSYSTEM.getTeacherAchievementStats(user.id);
      return {
        xp: stats.xp,
        level: Math.floor(stats.xp / 300) + 1,
        secondaryValue: stats.students,
        secondaryLabel: "aktiv şagird",
        stats,
        badges: [
          { id: "first-lesson-author", title: "İlk Dərs Müəllifi", reason: "İlk müəllim dərsini, materialını və ya kursunu yayımla.", earned: stats.lessons >= 1, icon: "M12 6h24M12 14h18M12 22h13M12 30h18M12 38h9" },
          { id: "quiz-architect", title: "Sınaq Memarı", reason: "Ən azı bir sınaq hazırla və yayımla.", earned: stats.quizzes >= 1, icon: "M15 8h18M15 16h18M15 24h11M10 8h.1M10 16h.1M10 24h.1M16 31l5 5 11-12" },
          { id: "active-mentor", title: "Aktiv Mentor", reason: "Müəllim dərslərinə ən azı 3 fərqli şagird qoşulsun.", earned: stats.students >= 3, icon: "M24 24a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM10 39c1-7 6-10 14-10s13 3 14 10M8 17a5 5 0 1 0 0 10M4 38c.5-4 2-6 6-7M40 17a5 5 0 1 1 0 10M44 38c-.5-4-2-6-6-7" },
          { id: "successful-class", title: "Uğurlu Sinif", reason: "Dərslərinə ümumilikdə 10 və ya daha çox fərqli şagird qoşulsun.", earned: stats.students >= 10, icon: "M9 10h30v24H9zM15 17h18M15 23h18M15 29h10M5 6h30M5 6v24" }
        ]
      };
    }
    const totals = getActivityTotals(progress);
    const packs = [
      ...((window.STUDYHUB_QUIZZES && window.STUDYHUB_QUIZZES.packs) || []),
      ...((window.STUDYHUB_ECOSYSTEM && window.STUDYHUB_ECOSYSTEM.getCustomQuizzes()) || [])
    ];
    const completed = new Set(progress.completedQuizzes || []);
    const completedBuraxilis = packs.some((pack) => pack.examType === "buraxilis" && completed.has(pack.id));
    const xp = Math.max(0, Number(progress.xp) || 0);
    return {
      xp,
      level: Math.floor(xp / 300) + 1,
      secondaryValue: Number(progress.streak) || 0,
      secondaryLabel: "günlük seriya",
      stats: { lessons: (progress.completedLessons || []).length, quizzes: completed.size, labs: totals.labs, streak: Number(progress.streak) || 0 },
      badges: [
        { id: "first-quiz", title: "İlk Sınaq", reason: "İlk sınağını tamamla.", earned: completed.size >= 1, icon: "M12 8h24v30H12zM18 16h12M18 22h12M18 28h7M8 12H6v30h24v-4M29 29l4 4 8-10" },
        { id: "graduation-prep", title: "Buraxılış Hazırlığı", reason: "Ən azı bir buraxılış sınağını tamamla.", earned: completedBuraxilis, icon: "M5 17 24 7l19 10-19 10L5 17ZM13 22v10c6 5 16 5 22 0V22M42 19v13" },
        { id: "lab-explorer", title: "Laboratoriya Kəşfiyyatçısı", reason: "Beş laboratoriya praktikasını tamamla.", earned: totals.labs >= 5, icon: "M18 7h12M21 7v12L10 38h28L27 19V7M15 31h18M20 26h8" },
        { id: "week-streak", title: "Ardıcıl Həftə", reason: "Yeddi günlük ardıcıl aktivlik seriyası yarat.", earned: (Number(progress.streak) || 0) >= 7, icon: "M25 5c2 8-5 10-2 16 1-4 5-5 7-9 7 9 10 16 5 23-5 7-18 7-23 0-5-7 1-17 8-22-1 6 1 8 3 10 3-5 4-11 2-18Z" },
        { id: "high-score", title: "Yüksək Nəticə", reason: "Sınaqlardan ən azı birində 80% nəticə əldə et.", earned: (Number(progress.bestQuizPercent) || 0) >= 80, icon: "M24 5l5.8 11.8L43 19l-9.5 9.3L35.8 42 24 35.8 12.2 42l2.3-13.7L5 19l13.2-2.2L24 5Z" }
      ]
    };
  }

  function renderAchievementBadges(achievements, user) {
    const earnedIds = new Set(achievements.badges.filter((badge) => badge.earned).map((badge) => badge.id));
    const selected = user && Array.isArray(user.featuredBadges)
      ? user.featuredBadges.filter((id) => earnedIds.has(id)).slice(0, 3)
      : [];
    const palette = ["#3B5BDB", "#2B9348", "#F77F00", "#7950F2"];
    const badgeCards = achievements.badges.map((badge, index) => `<details class="achievement-badge${badge.earned ? " is-earned" : " is-locked"}" style="--level-color:${palette[index % palette.length]}" title="${escapeHtml(badge.reason)}">
      <summary>${getBadgeIcon(badge.icon)}<span>${escapeHtml(badge.title)}</span><small>${badge.earned ? "Qazanılıb" : "Hələ qazanılmayıb"}</small></summary>
      <p>${escapeHtml(badge.reason)}</p>
      ${badge.earned && user ? `<label class="badge-feature-toggle"><input type="checkbox" data-profile-badge value="${escapeHtml(badge.id)}"${selected.includes(badge.id) ? " checked" : ""}${!selected.includes(badge.id) && selected.length >= 3 ? " disabled" : ""}> Profil kartında göstər</label>` : ""}
    </details>`).join("");
    return `<section class="achievement-section" aria-labelledby="achievement-title">
      <div class="achievement-section-heading"><div><p class="eyebrow">XP · SƏVİYYƏ · NİŞANLAR</p><h2 id="achievement-title">Nailiyyətlərim</h2></div><span class="level-pill" style="--level-color:${palette[(achievements.level - 1) % palette.length]}">${achievements.level}. səviyyə</span></div>
      <div class="level-progress-copy"><strong>${achievements.xp % 300} / 300 XP</strong><span>Növbəti səviyyəyə ${300 - achievements.xp % 300} XP</span></div>
      <div class="level-progress-track" role="progressbar" aria-label="Növbəti səviyyəyə irəliləyiş" aria-valuenow="${achievements.xp % 300}" aria-valuemin="0" aria-valuemax="300"><span style="width:${achievements.xp % 300 / 3}%;--level-color:${palette[(achievements.level - 1) % palette.length]}"></span></div>
      <div class="achievement-badge-grid">${badgeCards}</div>
      ${user ? `<p class="badge-selection-status" id="badge-selection-status" role="status">Profil kartında ən çox 3 qazanılmış nişan seçə bilərsən.</p>` : '<p class="badge-selection-status">Nişanları profil kartında nümayiş etdirmək üçün hesabına daxil ol.</p>'}
    </section>`;
  }

  function setFeaturedBadges(ids) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    if (!user) return { ok: false, message: "Nişan seçmək üçün hesabına daxil ol." };
    let progress = {};
    try {
      progress = JSON.parse(localStorage.getItem("studyhub-progress") || "{}");
    } catch (error) {
      console.error("Nişan irəliləyişini oxumaq mümkün olmadı.", error);
    }
    const achievements = getAchievements(progress, user);
    const earned = new Set(achievements.badges.filter((badge) => badge.earned).map((badge) => badge.id));
    const selected = [...new Set(ids.filter((id) => earned.has(id)))].slice(0, 3);
    return auth.updateCurrentUser({ featuredBadges: selected });
  }

  function render(progress) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    const isTeacher = Boolean(user && user.role === "teacher");
    const achievements = getAchievements(progress, user);
    const subscription = window.STUDYHUB_SUBSCRIPTIONS.getSnapshot(user);
    const teacherAnalytics = isTeacher ? window.STUDYHUB_ECOSYSTEM.getTeacherAnalytics(user.id) : null;
    const featuredBadges = user && Array.isArray(user.featuredBadges)
      ? achievements.badges.filter((badge) => badge.earned && user.featuredBadges.includes(badge.id)).slice(0, 3)
      : [];
    const visibleProfile = user
      ? { name: user.name, grade: user.grade, team: user.schoolName || "" }
      : profile;
    const initial = Array.from(visibleProfile.name)[0] || "Q";
    const totals = getActivityTotals(progress);
    const teacherForm = isTeacher ? `<form id="teacher-profile-edit-form" class="profile-edit-form">
            <label>Ad və soyad<input type="text" name="name" maxlength="90" value="${escapeHtml(user.name)}" required></label>
            <label>Status<select name="teacherStatus" required><option${user.teacherStatus === "Tələbə-müəllim" ? " selected" : ""}>Tələbə-müəllim</option><option${user.teacherStatus === "Orta məktəb müəllimi" ? " selected" : ""}>Orta məktəb müəllimi</option><option${user.teacherStatus === "Repetitor" ? " selected" : ""}>Repetitor</option></select></label>
            <label>Tədris etdiyin fənn(lər), vergüllə ayır<input type="text" name="subjects" maxlength="180" value="${escapeHtml(user.subjects.join(", "))}" required></label>
            <div class="planner-form-row">
              <label>Təcrübə ili<input type="number" name="experienceYears" min="0" max="60" step="1" value="${user.experienceYears}" required></label>
              <label>1 dərsin qiyməti (AZN)<input type="number" name="price" min="0" max="10000" step="0.5" value="${user.price}" required></label>
            </div>
            <div class="planner-form-row">
              <label>Dərs formatı<select name="format"><option${user.format === "Onlayn" ? " selected" : ""}>Onlayn</option><option${user.format === "Əyani" ? " selected" : ""}>Əyani</option><option${user.format === "Hər ikisi" ? " selected" : ""}>Hər ikisi</option></select></label>
            </div>
            <label>Qısa bio<textarea name="bio" rows="4" maxlength="600" required>${escapeHtml(user.bio)}</textarea></label>
            <label>Portfolio / LinkedIn / GitHub linki<input type="url" name="portfolioUrl" maxlength="300" value="${escapeHtml(user.portfolioUrl)}" placeholder="https://"></label>
            <label>CV / Təhsil / Sertifikatlar <span class="planner-field-hint">(hər sətirdə bir maddə)</span><textarea name="credentials" rows="4" maxlength="800">${escapeHtml(user.credentials.join("\n"))}</textarea></label>
            <p class="profile-save-status" id="profile-save-status" role="status"></p>
            <button class="primary-button" type="submit">Profili saxla <span aria-hidden="true">✓</span></button>
          </form>
          <div class="teacher-portfolio">
            <div class="planner-card-heading"><span class="planner-card-icon profile-edit-icon">↗</span><div><p class="eyebrow">PORTFOLİO</p><h2>İş nümunələrim</h2></div></div>
            ${user.portfolio.length ? `<ul class="teacher-portfolio-list">${user.portfolio.map((item, index) => `<li>
              <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.url)}</a>
              <form class="teacher-portfolio-edit-form" data-portfolio-edit="${index}">
                <label>Link<input type="url" name="url" maxlength="300" value="${escapeHtml(item.url)}" required></label>
                <label>Təsvir<input type="text" name="description" maxlength="300" value="${escapeHtml(item.description)}" required></label>
                <button class="secondary-button" type="submit">Dəyişiklikləri saxla</button>
              </form>
              <button class="planner-delete-button" type="button" data-action="remove-portfolio" data-index="${index}" aria-label="Portfolio işini sil">×</button>
            </li>`).join("")}</ul>` : '<p class="profile-save-status">Portfolio işləri hələ əlavə edilməyib.</p>'}
            <form id="teacher-portfolio-form" class="profile-edit-form">
              <label>İş linki<input type="url" name="url" maxlength="300" placeholder="https://" required></label>
              <label>Təsvir<input type="text" name="description" maxlength="300" required></label>
              <button class="secondary-button" type="submit">Portfolio işi əlavə et</button>
            </form>
          </div>` : `<form id="profile-edit-form" class="profile-edit-form">
            <label>Ad və soyad<input type="text" name="name" maxlength="90" value="${escapeHtml(visibleProfile.name)}" required></label>
            <div class="planner-form-row">
              <label>Sinif<select name="grade">${Array.from({ length: 11 }, (item, index) => `<option value="${index + 1}"${visibleProfile.grade === String(index + 1) ? " selected" : ""}>${gradeLabel(String(index + 1))}</option>`).join("")}</select></label>
              <label>Məktəb adı<input type="text" name="team" maxlength="90" value="${escapeHtml(visibleProfile.team)}" placeholder="Məktəb adı"></label>
            </div>
            <p class="profile-save-status" id="profile-save-status" role="status">${storageMessage ? escapeHtml(storageMessage) : ""}</p>
            <button class="primary-button" type="submit">Məlumatları saxla <span aria-hidden="true">✓</span></button>
          </form>`;
    return `<div class="profile-page">
      <div class="section-heading profile-section-heading" style="margin-top:0"><div><p class="hero-kicker">İRƏLİLƏYİŞİNİ İZLƏ</p><h1 class="page-title">Profilim</h1><p class="page-intro">Profil məlumatlarını redaktə et və öyrənmə fəaliyyətini nəzərdən keçir.</p></div></div>
      ${storageMessage ? `<p class="profile-message" role="alert">${escapeHtml(storageMessage)}</p>` : ""}
      <section class="profile-dashboard">
        <article class="profile-identity-card">
          <div class="profile-identity-top"><span class="profile-avatar">${escapeHtml(initial)}</span><div><p class="eyebrow">${isTeacher ? "MÜƏLLİM PROFİLİ" : "ŞAGİRD PROFİLİ"}</p><h2>${escapeHtml(visibleProfile.name)}</h2><p>${isTeacher ? escapeHtml(user.teacherStatus || "Profil tamamlanmayıb") : escapeHtml(visibleProfile.team || "Məktəb əlavə edilməyib")}</p></div></div>
          <div class="profile-identity-meta">${isTeacher ? `<span>${escapeHtml(user.subjects.join(" · "))}</span><span>${user.price} AZN/dərs</span><span>${escapeHtml(user.format)}</span>` : `<span>${escapeHtml(gradeLabel(visibleProfile.grade))}</span>${visibleProfile.team ? `<span>${escapeHtml(visibleProfile.team)}</span>` : ""}`}${user ? `<span>${escapeHtml(user.email)}</span>` : ""}</div>
          ${isTeacher ? `<p class="teacher-profile-bio">${escapeHtml(user.bio)}</p><ul class="teacher-credentials-list">${user.credentials.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
          ${featuredBadges.length ? `<div class="profile-featured-badges" aria-label="Seçilmiş nişanlar">${featuredBadges.map((badge) => `<span title="${escapeHtml(badge.reason)}">${getBadgeIcon(badge.icon)}${escapeHtml(badge.title)}</span>`).join("")}</div>` : ""}
          <div class="profile-level-label">${achievements.level}. səviyyə</div>
          <div class="profile-stats">
            <div class="profile-stat profile-xp-stat"><span class="profile-stat-icon">✦</span><strong>${achievements.xp}</strong><span>${isTeacher ? "Müəllim XP" : "ümumi XP"}</span></div>
            <div class="profile-stat profile-streak-stat"><span class="profile-stat-icon">${isTeacher ? "◎" : "🔥"}</span><strong>${achievements.secondaryValue}</strong><span>${achievements.secondaryLabel}</span></div>
          </div>
        </article>
        <article class="profile-edit-card">
          <div class="planner-card-heading"><span class="planner-card-icon profile-edit-icon">✎</span><div><p class="eyebrow">${isTeacher ? "MÜƏLLİM MƏLUMATLARI" : "ŞƏXSİ MƏLUMATLAR"}</p><h2>${isTeacher ? "Müəllim profilini redaktə et" : "Profili redaktə et"}</h2></div></div>
          ${teacherForm}
        </article>
      </section>
      ${renderAchievementBadges(achievements, user)}
      ${isTeacher ? `<section class="teacher-achievement-summary" aria-label="Müəllim fəaliyyəti">
        <article><strong>${achievements.stats.lessons}</strong><span>Yerləşdirilən dərs</span></article>
        <article><strong>${achievements.stats.quizzes}</strong><span>Hazırlanan sınaq</span></article>
        <article><strong>${achievements.stats.engagement}</strong><span>Dərslərə qoşulma</span></article>
      </section>` : `<section class="profile-chart-grid" aria-label="Öyrənmə statistikası">
        <article class="profile-chart-card">
          <div class="profile-chart-heading"><div><p class="eyebrow">FƏALİYYƏT PAYI</p><h2>Öyrənmə bölgüsü</h2></div><span class="profile-chart-icon">◒</span></div>
          <div class="profile-doughnut-wrap"><canvas id="profile-activity-chart" role="img" aria-label="Fəaliyyət növlərinə görə öyrənmə bölgüsü"></canvas></div>
          <p class="profile-chart-status" data-chart-status="activity" role="status">${Object.values(totals).reduce((sum, value) => sum + value, 0) ? "" : "Fəaliyyət qeydləri toplandıqca diaqram yenilənəcək."}</p>
        </article>
        <article class="profile-chart-card">
          <div class="profile-chart-heading"><div><p class="eyebrow">SON 7 GÜN</p><h2>Dərs və tapşırıq aktivliyi</h2></div><span class="profile-chart-icon chart-bars-icon">▥</span></div>
          <div class="profile-bar-wrap"><canvas id="profile-week-chart" role="img" aria-label="Son yeddi gündə tamamlanan dərs və tapşırıqlar"></canvas></div>
          <p class="profile-chart-status" data-chart-status="week" role="status">Tamamlanan dərs və tapşırıqlar burada göstərilir.</p>
        </article>
      </section>`}
      ${isTeacher ? subscription.plan === "premium" ? `<section class="teacher-analytics-section" aria-label="Premium müəllim analitikası">
        <div class="section-heading ecosystem-heading"><div><p class="hero-kicker">PREMIUM · TAM ANALİTİKA</p><h2 class="profile-resource-title">Müəllim göstəriciləri</h2></div></div>
        <div class="teacher-achievement-summary">
          <article><strong>${teacherAnalytics.lessons}</strong><span>Yayımlanmış dərs və kurs</span></article>
          <article><strong>${teacherAnalytics.quizzes}</strong><span>Yayımlanmış sınaq</span></article>
          <article><strong>${teacherAnalytics.engagement}</strong><span>Ümumi qoşulma</span></article>
          <article><strong>${teacherAnalytics.students}</strong><span>Fərqli şagird</span></article>
          <article><strong>${teacherAnalytics.averageRating} / 5</strong><span>${teacherAnalytics.ratingCount} müəllim rəyi</span></article>
        </div>
      </section>` : `<section class="teacher-analytics-section ecosystem-card">
        <p class="eyebrow">PREMIUM ANALİTİKA</p><h2>Tədris fəaliyyətinin detallı göstəriciləri</h2>
        <p>Yayımlanan dərslər, sınaqlar, şagird qoşulmaları və reytinq analitikası Premium planında açılır.</p>
        <button class="secondary-button" type="button" data-eco-action="subscription-required" data-plan="premium">Premium planına bax</button>
      </section>` : ""}
      ${window.STUDYHUB_ECOSYSTEM.renderProfileResources()}
    </div>`;
  }

  function save(formData) {
    const updated = {
      name: String(formData.name || "").trim().slice(0, 90),
      grade: String(formData.grade || ""),
      team: String(formData.team || "").trim().slice(0, 80) || defaults.team
    };
    if (!updated.name || !/^(?:[1-9]|10|11)$/.test(updated.grade)) {
      return { ok: false, message: "Adı və 1–11 aralığında sinfi düzgün daxil et." };
    }
    const auth = window.STUDYHUB_AUTH;
    if (auth && auth.getUser()) {
      const authResult = auth.updateCurrentUser({ name: updated.name, grade: updated.grade, schoolName: updated.team });
      if (!authResult.ok) return authResult;
    }
    const previous = profile;
    profile = updated;
    try {
      localStorage.setItem(storageKey, JSON.stringify(profile));
      storageMessage = "";
      return { ok: true, message: "Profil məlumatları yadda saxlandı." };
    } catch (error) {
      profile = previous;
      storageMessage = "Profil məlumatlarını yadda saxlamaq mümkün olmadı.";
      console.error(storageMessage, error);
      return { ok: false, message: storageMessage };
    }
  }

  function saveTeacher(formData) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    if (!user || user.role !== "teacher") return { ok: false, message: "Aktiv müəllim hesabı yoxdur." };
    const subjects = String(formData.subjects || "").split(",").map((subject) => subject.trim()).filter(Boolean).slice(0, 12);
    const experienceYears = Number(formData.experienceYears);
    const price = Number(formData.price);
    const portfolioUrl = String(formData.portfolioUrl || "").trim();
    const credentials = String(formData.credentials || "").split(/\r?\n/).map((item) => item.trim()).filter(Boolean).slice(0, 20);
    if (!String(formData.name || "").trim() || !subjects.length || !Number.isInteger(experienceYears) ||
        experienceYears < 0 || experienceYears > 60 || !Number.isFinite(price) || price < 0 || price > 10000 ||
        String(formData.bio || "").trim().length < 10 ||
        !["Tələbə-müəllim", "Orta məktəb müəllimi", "Repetitor"].includes(String(formData.teacherStatus || "")) ||
        !["Onlayn", "Əyani", "Hər ikisi"].includes(String(formData.format || "")) ||
        (portfolioUrl && !/^https?:\/\/[^\s]+$/i.test(portfolioUrl))) {
      return { ok: false, message: "Müəllim məlumatlarını yoxla. Bio ən azı 10 simvol, link isə http(s) olmalıdır." };
    }
    return auth.updateCurrentUser({
      name: String(formData.name).trim(),
      teacherStatus: String(formData.teacherStatus),
      subjects,
      experienceYears,
      price,
      pricePeriod: "dərs",
      format: String(formData.format),
      bio: String(formData.bio || ""),
      portfolioUrl,
      credentials
    });
  }

  function addPortfolioItem(values) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    const url = String(values.url || "").trim();
    const description = String(values.description || "").trim();
    if (!user || user.role !== "teacher") return { ok: false, message: "Aktiv müəllim hesabı yoxdur." };
    if (!/^https?:\/\/[^\s]+$/i.test(url) || !description) return { ok: false, message: "İş üçün düzgün http(s) link və təsvir daxil et." };
    return auth.updateCurrentUser({ portfolio: [...user.portfolio, { url, description }].slice(0, 20) });
  }

  function removePortfolioItem(index) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    if (!user || user.role !== "teacher" || !Number.isInteger(index) || !user.portfolio[index]) return { ok: false, message: "Portfolio işi tapılmadı." };
    return auth.updateCurrentUser({ portfolio: user.portfolio.filter((item, itemIndex) => itemIndex !== index) });
  }

  function updatePortfolioItem(index, values) {
    const auth = window.STUDYHUB_AUTH;
    const user = auth && auth.getUser();
    const url = String(values.url || "").trim();
    const description = String(values.description || "").trim();
    if (!user || user.role !== "teacher" || !Number.isInteger(index) || !user.portfolio[index]) return { ok: false, message: "Portfolio işi tapılmadı." };
    if (!/^https?:\/\/[^\s]+$/i.test(url) || !description) return { ok: false, message: "İş üçün düzgün http(s) link və təsvir daxil et." };
    const portfolio = user.portfolio.map((item, itemIndex) => itemIndex === index ? { url, description } : item);
    return auth.updateCurrentUser({ portfolio });
  }

  function prepareCanvas(canvas) {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width: bounds.width, height: bounds.height };
  }

  function drawActivityChart(canvas, totals) {
    const drawing = prepareCanvas(canvas);
    if (!drawing) return;
    const { context: ctx, width, height } = drawing;
    const values = [totals.lessons, totals.quizzes, totals.tasks, totals.labs];
    const labels = ["Dərslər", "Sınaqlar", "Plan", "Laboratoriya"];
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#3B5BDB";
    const colors = [accent, "#2B9348", "#F77F00", "#7950F2"];
    const sum = values.reduce((total, value) => total + value, 0);
    const centerX = width * 0.29;
    const centerY = height * 0.46;
    const radius = Math.min(height * 0.31, width * 0.22, 68);
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, width, height);
    values.forEach((value, index) => {
      const end = start + (sum ? value / sum : 0) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, start, sum ? end : start + Math.PI * 2);
      ctx.strokeStyle = sum ? colors[index] : "#CBD5E1";
      ctx.lineWidth = Math.max(12, radius * 0.28);
      ctx.stroke();
      start = end;
    });
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim() || "#20232D";
    ctx.font = "700 20px Noto Sans, sans-serif";
    ctx.fillText(String(sum), centerX, centerY - 2);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748B";
    ctx.font = "10px Noto Sans, sans-serif";
    ctx.fillText("cəmi", centerX, centerY + 16);
    ctx.textAlign = "left";
    ctx.font = "10px Noto Sans, sans-serif";
    labels.forEach((label, index) => {
      const y = height * 0.2 + index * 29;
      ctx.beginPath();
      ctx.arc(width * 0.59, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = colors[index];
      ctx.fill();
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim() || "#20232D";
      ctx.fillText(`${label} · ${values[index]}`, width * 0.59 + 10, y);
    });
    canvas.setAttribute("aria-label", `Fəaliyyət bölgüsü: dərslər ${values[0]}, sınaqlar ${values[1]}, plan ${values[2]}, laboratoriya ${values[3]}.`);
  }

  function drawWeeklyChart(canvas, weekly) {
    const drawing = prepareCanvas(canvas);
    if (!drawing) return;
    const { context: ctx, width, height } = drawing;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#3B5BDB";
    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || "#64748B";
    const top = 29;
    const bottom = height - 31;
    const left = 25;
    const right = width - 8;
    const max = Math.max(1, ...weekly.lessons, ...weekly.tasks);
    const step = (right - left) / weekly.labels.length;
    const barWidth = Math.min(12, step * 0.26);
    ctx.clearRect(0, 0, width, height);
    ctx.font = "9px Noto Sans, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillStyle = accent;
    ctx.fillRect(left, 8, 8, 8);
    ctx.fillStyle = textColor;
    ctx.fillText("Dərslər", left + 12, 12);
    ctx.fillStyle = "#F77F00";
    ctx.fillRect(left + 74, 8, 8, 8);
    ctx.fillStyle = textColor;
    ctx.fillText("Tapşırıqlar", left + 86, 12);
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--line").trim() || "#E2E8F0";
    ctx.lineWidth = 1;
    for (let tick = 0; tick <= 3; tick += 1) {
      const y = bottom - (bottom - top) * tick / 3;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
    }
    weekly.labels.forEach((label, index) => {
      const center = left + step * (index + 0.5);
      const lessonHeight = (bottom - top) * weekly.lessons[index] / max;
      const taskHeight = (bottom - top) * weekly.tasks[index] / max;
      ctx.fillStyle = accent;
      ctx.fillRect(center - barWidth - 1, bottom - lessonHeight, barWidth, lessonHeight);
      ctx.fillStyle = "#F77F00";
      ctx.fillRect(center + 1, bottom - taskHeight, barWidth, taskHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = "center";
      ctx.fillText(label.replace(".", ""), center, height - 13);
    });
    canvas.setAttribute("aria-label", `Son 7 gün: dərslər ${weekly.lessons.join(", ")}, tapşırıqlar ${weekly.tasks.join(", ")}.`);
  }

  function drawCharts(progress) {
    const totals = getActivityTotals(progress);
    const activityCanvas = document.getElementById("profile-activity-chart");
    const weekCanvas = document.getElementById("profile-week-chart");
    if (!activityCanvas || !weekCanvas) return;
    drawActivityChart(activityCanvas, totals);
    const weekly = getWeeklyActivity(progress);
    drawWeeklyChart(weekCanvas, weekly);
    const statuses = document.querySelectorAll("[data-chart-status]");
    if (statuses[0]) statuses[0].textContent = `Cəmi ${Object.values(totals).reduce((sum, value) => sum + value, 0)} fəaliyyət qeydi.`;
    if (statuses[1]) statuses[1].textContent = "Diaqramlar bu cihazda, internet olmadan hazırlanır.";
  }

  function initCharts(progress) {
    chartProgress = progress;
    drawCharts(progress);
  }

  window.addEventListener("resize", () => {
    if (chartProgress) drawCharts(chartProgress);
  });
  document.addEventListener("studyhub:design-updated", () => {
    if (chartProgress) drawCharts(chartProgress);
  });

  document.addEventListener("change", (event) => {
    if (!event.target.matches("[data-profile-badge]")) return;
    const ids = [...document.querySelectorAll("[data-profile-badge]:checked")].map((input) => input.value);
    const result = setFeaturedBadges(ids);
    const status = document.getElementById("badge-selection-status");
    if (status) {
      status.textContent = result.message;
      status.setAttribute("role", result.ok ? "status" : "alert");
    }
  });

  window.STUDYHUB_PROFILE = { render, save, saveTeacher, addPortfolioItem, removePortfolioItem, updatePortfolioItem, initCharts, setFeaturedBadges };
})();
