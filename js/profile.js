(() => {
  const storageKey = "studyhub-profile";
  const defaults = { name: "Qonaq", grade: "10", team: "Məktəb seçilməyib" };
  const gradeSuffixes = { 1: "ci", 2: "ci", 3: "cü", 4: "cü", 5: "ci", 6: "cı", 7: "ci", 8: "ci", 9: "cu", 10: "cu", 11: "ci" };
  let profile = { ...defaults };
  let storageMessage = "";
  let charts = [];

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

  function render(progress) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    const isTeacher = Boolean(user && user.role === "teacher");
    const visibleProfile = user
      ? { name: user.name, grade: user.grade, team: user.schoolName }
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
          <div class="profile-identity-top"><span class="profile-avatar">${escapeHtml(initial)}</span><div><p class="eyebrow">${isTeacher ? "MÜƏLLİM PROFİLİ" : "ŞAGİRD PROFİLİ"}</p><h2>${escapeHtml(visibleProfile.name)}</h2><p>${isTeacher ? escapeHtml(user.teacherStatus) : escapeHtml(visibleProfile.team)}</p></div></div>
          <div class="profile-identity-meta">${isTeacher ? `<span>${escapeHtml(user.subjects.join(" · "))}</span><span>${user.price} AZN/dərs</span><span>${escapeHtml(user.format)}</span>` : `<span>${escapeHtml(gradeLabel(visibleProfile.grade))}</span><span>${escapeHtml(visibleProfile.team)}</span>`}${user ? `<span>${escapeHtml(user.email)}</span>` : ""}</div>
          ${isTeacher ? `<p class="teacher-profile-bio">${escapeHtml(user.bio)}</p><ul class="teacher-credentials-list">${user.credentials.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
          <div class="profile-stats">
            <div class="profile-stat profile-xp-stat"><span class="profile-stat-icon">✦</span><strong>${Number(progress.xp) || 0}</strong><span>ümumi XP</span></div>
            <div class="profile-stat profile-streak-stat"><span class="profile-stat-icon">🔥</span><strong>${Number(progress.streak) || 0}</strong><span>günlük seriya</span></div>
          </div>
        </article>
        <article class="profile-edit-card">
          <div class="planner-card-heading"><span class="planner-card-icon profile-edit-icon">✎</span><div><p class="eyebrow">${isTeacher ? "MÜƏLLİM MƏLUMATLARI" : "ŞƏXSİ MƏLUMATLAR"}</p><h2>${isTeacher ? "Müəllim profilini redaktə et" : "Profili redaktə et"}</h2></div></div>
          ${teacherForm}
        </article>
      </section>
      <section class="profile-chart-grid" aria-label="Öyrənmə statistikası">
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
      </section>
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

  function initCharts(progress) {
    charts.forEach((chart) => chart.destroy());
    charts = [];
    const statusElements = document.querySelectorAll("[data-chart-status]");
    if (typeof window.Chart !== "function") {
      statusElements.forEach((status) => {
        status.textContent = "Diaqramları yükləmək mümkün olmadı. Chart.js kitabxanası əlçatan deyil.";
        status.setAttribute("role", "alert");
      });
      return;
    }
    const totals = getActivityTotals(progress);
    const activityCanvas = document.getElementById("profile-activity-chart");
    const weekCanvas = document.getElementById("profile-week-chart");
    if (!activityCanvas || !weekCanvas) return;
    try {
      charts.push(new window.Chart(activityCanvas, {
        type: "doughnut",
        data: {
          labels: ["Dərslər", "Sınaqlar", "Plan tapşırıqları", "Laboratoriya"],
          datasets: [{ data: [totals.lessons, totals.quizzes, totals.tasks, totals.labs], backgroundColor: ["#3B5BDB", "#2B9348", "#F77F00", "#7950F2"], borderWidth: 0, hoverOffset: 6 }]
        },
        options: { maintainAspectRatio: false, cutout: "62%", plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 16, font: { family: "DM Sans", size: 10 } } } } }
      }));
      const weekly = getWeeklyActivity(progress);
      charts.push(new window.Chart(weekCanvas, {
        type: "bar",
        data: {
          labels: weekly.labels,
          datasets: [
            { label: "Dərslər", data: weekly.lessons, backgroundColor: "#3B5BDB", borderRadius: 6, borderSkipped: false },
            { label: "Tapşırıqlar", data: weekly.tasks, backgroundColor: "#F77F00", borderRadius: 6, borderSkipped: false }
          ]
        },
        options: {
          maintainAspectRatio: false,
          scales: { x: { grid: { display: false }, ticks: { font: { family: "DM Sans", size: 10 } } }, y: { beginAtZero: true, ticks: { precision: 0, font: { family: "DM Sans", size: 10 } }, grid: { color: "#F0EEE9" } } },
          plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 16, font: { family: "DM Sans", size: 10 } } } }
        }
      }));
    } catch (error) {
      statusElements.forEach((status) => {
        status.textContent = "Diaqramları göstərmək mümkün olmadı.";
        status.setAttribute("role", "alert");
      });
      console.error("Profil diaqramlarını yaratmaq mümkün olmadı.", error);
    }
  }

  window.STUDYHUB_PROFILE = { render, save, saveTeacher, addPortfolioItem, removePortfolioItem, updatePortfolioItem, initCharts };
})();
