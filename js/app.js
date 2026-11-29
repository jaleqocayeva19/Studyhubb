(() => {
  const data = window.STUDYHUB_DATA;
  const quizBank = window.STUDYHUB_QUIZZES;
  const app = document.getElementById("app-view");
  const nav = document.querySelector(".main-nav");
  const drawer = document.getElementById("mentor-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const chatMessages = document.getElementById("chat-messages");
  const storageKey = "studyhub-progress";
  const sections = {
    lessons: "Dərslər",
    labs: "Laboratoriyalar",
    challenges: "Sınaqlar və Yarışlar",
    planner: "Planlayıcı",
    opportunities: "İmkanlar",
    teachers: "Müəllimlər",
    schools: "Məktəblər",
    profile: "Profilim"
  };
  const sectionDescriptions = {
    labs: "Öyrəndiklərini virtual təcrübələr və interaktiv tapşırıqlarla yoxla.",
    challenges: "Biliklərini sına, yeni hədəflər qoy və yarışlarda iştirak et.",
    planner: "Öyrənmə planını qur və hər gün kiçik addımlarla irəlilə.",
    opportunities: "Maraqlarına uyğun təqaüd, tədbir və inkişaf imkanlarını kəşf et.",
    teachers: "Öyrənmə yolunda sənə dəstək olacaq müəllimləri kəşf et.",
    schools: "Təhsil icmalarını, məktəbləri və onların proqramlarını araşdır.",
    profile: "İrəliləyişini izlə və StudyHub öyrənmə profilinə bax."
  };
  const subjectIcons = {
    "Azərbaycan dili": "✍️", "Ədəbiyyat": "📚", "Riyaziyyat": "∑", "Cəbr": "𝑥",
    "Həndəsə": "△", "Fizika": "⚛️", "Kimya": "🧪", "Biologiya": "🌱",
    "Tarix": "🏛️", "Coğrafiya": "🌍", "İngilis dili": "🔤", "İnformatika": "⌘",
    "Həyat bilgisi": "🌼", "Təbiət": "🌿", "Təsviri incəsənət": "🎨"
  };
  const subjectTones = [
    ["#3B5BDB", "#EEF0FF"], ["#2B9348", "#EAF6EC"], ["#F77F00", "#FFF1E3"], ["#7950F2", "#F1ECFF"]
  ];
  let state = { section: "lessons", grade: null, subject: null, lesson: null };
  let lessonCompleted = false;
  let progress = readProgress();
  const weekKey = getWeekKey();
  let weeklyScore = readWeeklyScore();
  let quizSession = null;
  let quizFilters = { grade: "all", subject: "all" };

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return {
        xp: Number.isFinite(saved.xp) ? saved.xp : 0,
        streak: Number.isFinite(saved.streak) ? saved.streak : 0,
        lastStudyDate: typeof saved.lastStudyDate === "string" ? saved.lastStudyDate : null
      };
    } catch (error) {
      return { xp: 0, streak: 0, lastStudyDate: null };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (error) {
      showNotice("İrəliləyişi yadda saxlamaq mümkün olmadı.");
    }
  }

  function todayKey() {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  }

  function getWeekKey() {
    const date = new Date();
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return [monday.getFullYear(), String(monday.getMonth() + 1).padStart(2, "0"), String(monday.getDate()).padStart(2, "0")].join("-");
  }

  function readWeeklyScore() {
    try {
      const saved = JSON.parse(localStorage.getItem("studyhub-weekly-score") || "{}");
      return saved.week === weekKey && Number.isFinite(saved.points)
        ? { week: weekKey, points: Math.max(0, saved.points) }
        : { week: weekKey, points: 0 };
    } catch (error) {
      return { week: weekKey, points: 0 };
    }
  }

  function saveWeeklyScore() {
    try {
      localStorage.setItem("studyhub-weekly-score", JSON.stringify(weeklyScore));
    } catch (error) {
      showNotice("Həftəlik xalını yadda saxlamaq mümkün olmadı.");
    }
  }

  function gradeLabel(number) {
    const suffixes = { 1: "ci", 2: "ci", 3: "cü", 4: "cü", 5: "ci", 6: "cı", 7: "ci", 8: "ci", 9: "cu", 10: "cu", 11: "ci" };
    return `${number}-${suffixes[number] || "ci"} sinif`;
  }

  function getCurriculum(grade, subject) {
    const gradeCurricula = data.curricula[String(grade)];
    return gradeCurricula ? gradeCurricula[subject] || null : null;
  }

  function findCurriculumLesson(chapters, chapterId, lessonCode) {
    const chapter = chapters.find((item) => item.id === chapterId);
    return chapter ? chapter.lessons.find((item) => item.code === lessonCode) || null : null;
  }

  function recordStudy() {
    const today = todayKey();
    if (progress.lastStudyDate !== today) {
      const previous = new Date();
      previous.setDate(previous.getDate() - 1);
      const yesterday = [previous.getFullYear(), String(previous.getMonth() + 1).padStart(2, "0"), String(previous.getDate()).padStart(2, "0")].join("-");
      progress.streak = progress.lastStudyDate === yesterday ? progress.streak + 1 : 1;
      progress.lastStudyDate = today;
    }
    progress.xp += 20;
    saveProgress();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function setSection(section) {
    if (!Object.prototype.hasOwnProperty.call(sections, section)) return;
    state = { section, grade: null, subject: null, lesson: null };
    nav.classList.remove("nav-open");
    document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
    render();
  }

  function breadcrumb(items) {
    return `<div class="breadcrumb">${items.map((item, index) => {
      const separator = index ? '<span aria-hidden="true">›</span>' : "";
      const content = item.current
        ? `<span aria-current="page">${escapeHtml(item.label)}</span>`
        : `<button type="button" data-action="${item.action}"${item.value ? ` data-value="${escapeHtml(item.value)}"` : ""}>${escapeHtml(item.label)}</button>`;
      return `${separator}${content}`;
    }).join("")}</div>`;
  }

  function renderHome() {
    const gradeCards = data.grades.map((grade, index) => `
      <button class="grade-card" type="button" data-action="select-grade" data-value="${grade.number}">
        <span class="grade-card-top">
          <span class="grade-icon" aria-hidden="true">${["✦", "◈", "✧", "⌘"][index % 4]}</span>
          <span class="grade-arrow" aria-hidden="true">↗</span>
        </span>
        <span>
          <h3>${gradeLabel(grade.number)}</h3>
          <p>${grade.subjects.length} fənn · Öyrənməyə başla</p>
        </span>
      </button>`).join("");
    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="hero-kicker">Hər gün bir az daha irəli</p>
          <h1>Öyrənmək sənin<br>super gücündür.</h1>
          <p>Bu gün maraqlandığın mövzunu seç və öz tempinlə kəşf etməyə başla.</p>
          <button class="primary-button" type="button" data-action="continue-learning">Dərslərə bax <span aria-hidden="true">→</span></button>
        </div>
        <div class="hero-art" aria-hidden="true"><span>✦</span></div>
      </section>
      <div class="section-heading">
        <div><h2>Hansı sinifdə oxuyursan?</h2><p>Sənin üçün hazırlanmış mövzular səni gözləyir.</p></div>
        <span class="heading-link">1–11-ci sinif</span>
      </div>
      <section class="grade-grid" aria-label="Sinif seçimi">${gradeCards}</section>
      <section class="progress-strip" aria-label="Öyrənmə göstəriciləri">
        <div class="stat-card"><span class="stat-icon">🔥</span><div><strong>${progress.streak} gün</strong><span>öyrənmə seriyası</span></div></div>
        <div class="stat-card"><span class="stat-icon xp">✦</span><div><strong>${progress.xp} XP</strong><span>topladığın xallar</span></div></div>
        <div class="stat-card progress-card"><span class="stat-icon xp">🎯</span><div class="progress-copy"><strong>İlk addımını at</strong><p>Dərsə başla və gündəlik hədəfinə yaxınlaş.</p><div class="progress-track"><span></span></div></div><span class="progress-ring">0%</span></div>
      </section>`;
  }

  function renderSubjects() {
    const grade = data.grades.find((item) => item.number === state.grade);
    if (!grade) return renderHome();
    const cards = grade.subjects.map((subject, index) => {
      const tone = subjectTones[index % subjectTones.length];
      const curriculum = getCurriculum(grade.number, subject);
      const count = (data.lessons[String(grade.number)] || {})[subject] || [];
      const lessonCount = curriculum
        ? curriculum.reduce((total, chapter) => total + chapter.lessons.length, 0)
        : count.length;
      const description = curriculum
        ? `${curriculum.length} fəsil və ${lessonCount} dərs`
        : count.length ? `${count.length} nümunə dərs hazırdır.` : "Mövzuları kəşf etməyə başla.";
      const label = curriculum ? `${curriculum.length} fəsil` : `${count.length || "Yeni"} dərs`;
      return `<button class="subject-card" type="button" data-action="select-subject" data-value="${escapeHtml(subject)}" style="--subject-color:${tone[0]};--subject-tint:${tone[1]}">
        <span class="subject-icon" aria-hidden="true">${subjectIcons[subject] || "✦"}</span>
        <span><h3>${escapeHtml(subject)}</h3><p>${description}</p><span class="subject-count">${label} <span aria-hidden="true">→</span></span></span>
      </button>`;
    }).join("");
    return `${breadcrumb([{ label: "Dərslər", action: "go-home" }, { label: gradeLabel(grade.number), current: true }])}
      <h1 class="page-title">${gradeLabel(grade.number)} fənləri</h1>
      <p class="page-intro">Maraqlandığın fənni seç və öyrənməyə davam et. Hər fənn üzrə nümunə dərslər və mövzular burada toplanıb.</p>
      <section class="subject-grid" aria-label="Fənlər">${cards}</section>`;
  }

  function renderLessons() {
    const grade = data.grades.find((item) => item.number === state.grade);
    if (!grade || !grade.subjects.includes(state.subject)) return renderHome();
    const curriculum = getCurriculum(grade.number, state.subject);
    if (curriculum) return renderCurriculum(grade, curriculum);
    const lessons = ((data.lessons[String(state.grade)] || {})[state.subject] || []);
    const rows = lessons.length ? lessons.map((lesson, index) => `
      <article class="lesson-card">
        <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
        <div class="lesson-detail"><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.description)}</p></div>
        <span class="meta-pill">${escapeHtml(lesson.duration)}</span>
        <button class="lesson-action" type="button" aria-label="${escapeHtml(lesson.title)} dərsini aç" data-action="select-lesson" data-value="${index}">→</button>
      </article>`).join("") : `<div class="empty-state"><strong>Yeni dərslər yoldadır</strong>Bu fənn üzrə interaktiv dərslər tezliklə əlavə olunacaq.</div>`;
    return `${breadcrumb([
      { label: "Dərslər", action: "go-home" },
      { label: gradeLabel(grade.number), action: "go-grade", value: String(grade.number) },
      { label: state.subject, current: true }
    ])}
      <h1 class="page-title">${escapeHtml(state.subject)}</h1>
      <p class="page-intro">${gradeLabel(grade.number)} üçün mövzular. Dərsi tamamladıqca XP qazan və gündəlik seriyanı artır.</p>
      <section class="lesson-list" aria-label="${escapeHtml(state.subject)} dərsləri">${rows}</section>`;
  }

  function renderCurriculum(grade, chapters) {
    const chapterMarkup = chapters.map((chapter) => `
      <article class="chapter-card">
        <div class="chapter-heading">
          <span class="chapter-index">${escapeHtml(chapter.id)}</span>
          <div><h2>${escapeHtml(chapter.title)}</h2><p>${chapter.lessons.length} dərs</p></div>
        </div>
        <div class="chapter-lessons">${chapter.lessons.map((lesson) => `
          <button class="curriculum-lesson${lesson.file ? " available" : ""}" type="button" data-action="select-curriculum-lesson" data-chapter-id="${escapeHtml(chapter.id)}" data-lesson-code="${escapeHtml(lesson.code)}">
            <span class="lesson-number">${escapeHtml(lesson.code)}</span>
            <span class="lesson-detail"><strong>${escapeHtml(lesson.title)}</strong></span>
            <span class="curriculum-availability">${lesson.file ? "Dərsə bax →" : "Tezliklə əlavə olunacaq"}</span>
          </button>`).join("")}</div>
      </article>`).join("");
    return `${breadcrumb([
      { label: "Dərslər", action: "go-home" },
      { label: gradeLabel(grade.number), action: "go-grade", value: String(grade.number) },
      { label: state.subject, current: true }
    ])}
      <h1 class="page-title">${escapeHtml(state.subject)} kurikulumu</h1>
      <p class="page-intro">${gradeLabel(grade.number)} üzrə fəsilləri və dərsləri seç. Hazır dərslər ayrıca məzmun faylından yüklənir.</p>
      <section class="chapter-list" aria-label="${escapeHtml(state.subject)} fəsilləri">${chapterMarkup}</section>`;
  }

  function renderCurriculumLesson() {
    const curriculum = getCurriculum(state.grade, state.subject);
    const lesson = state.curriculumLesson;
    if (!curriculum || !lesson) return renderLessons();
    const chapter = curriculum.find((item) => item.id === state.chapterId);
    if (!chapter) return renderLessons();

    let lessonContent = "";
    if (!lesson.file) {
      lessonContent = '<div class="empty-state"><strong>Tezliklə əlavə olunacaq</strong>Bu dərsin məzmunu hazırlandıqdan sonra burada görünəcək.</div>';
    } else if (state.loadingLesson) {
      lessonContent = '<div class="empty-state" role="status"><strong>Dərs yüklənir</strong>Məzmun faylı oxunur.</div>';
    } else if (state.lessonLoadError) {
      lessonContent = `<div class="empty-state" role="alert"><strong>Dərsi yükləmək mümkün olmadı</strong>${escapeHtml(state.lessonLoadError)}<br><button class="secondary-button retry-button" type="button" data-action="retry-curriculum-lesson">Yenidən yoxla</button></div>`;
    } else if (state.curriculumLessonData) {
      const lessonData = state.curriculumLessonData;
      const sectionMarkup = lessonData.sections.map((section) => `
        <section class="lesson-section">
          <h2>${escapeHtml(section.title)}</h2>
          <p>${escapeHtml(section.content)}</p>
        </section>`).join("");
      const quizMarkup = lessonData.quiz.map((question, questionIndex) => `
        <fieldset class="quiz-question">
          <legend>${questionIndex + 1}. ${escapeHtml(question.question)}</legend>
          ${question.options.map((option, optionIndex) => `
            <label class="quiz-option"><input type="radio" name="quiz-${questionIndex}" value="${optionIndex}"><span>${escapeHtml(option)}</span></label>`).join("")}
          <button class="secondary-button quiz-check" type="button" data-action="check-quiz" data-question-index="${questionIndex}">Yoxla</button>
          <p class="quiz-feedback" id="quiz-feedback-${questionIndex}" role="status"></p>
        </fieldset>`).join("");
      lessonContent = `<article class="lesson-body curriculum-lesson-body">
        ${sectionMarkup}
        <section class="lesson-section quiz-section"><h2>Yoxla özünü</h2>${quizMarkup}</section>
      </article>`;
    }

    const lessonData = state.curriculumLessonData;
    return `<div class="lesson-view">
      ${breadcrumb([
        { label: "Dərslər", action: "go-home" },
        { label: gradeLabel(state.grade), action: "go-grade", value: String(state.grade) },
        { label: state.subject, action: "go-subject" },
        { label: chapter.title, action: "go-subject" },
        { label: lesson.title, current: true }
      ])}
      <h1 class="page-title">${escapeHtml(lessonData ? lessonData.title : lesson.title)}</h1>
      <div class="lesson-meta">
        <span class="meta-pill">${escapeHtml(chapter.title)}</span>
        ${lessonData ? `<span class="meta-pill">⏱ ${escapeHtml(lessonData.duration)}</span><span class="meta-pill">✦ ${escapeHtml(lessonData.xp)} XP</span>` : ""}
      </div>
      ${lessonContent}
    </div>`;
  }

  async function loadCurriculumLesson(lesson) {
    try {
      const response = await fetch(lesson.file, { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const lessonData = await response.json();
      if (!lessonData || !Array.isArray(lessonData.sections) || !Array.isArray(lessonData.quiz)) {
        throw new Error("Dərs faylının formatı düzgün deyil.");
      }
      if (state.curriculumLesson !== lesson) return;
      state.curriculumLessonData = lessonData;
      state.loadingLesson = false;
      state.lessonLoadError = null;
      render();
    } catch (error) {
      if (state.curriculumLesson !== lesson) return;
      state.loadingLesson = false;
      state.lessonLoadError = location.protocol === "file:"
        ? "JSON dərslərini fetch ilə yükləmək üçün layihəni HTTP server üzərindən aç."
        : error instanceof Error ? error.message : "Naməlum xəta";
      render();
    }
  }

  function renderLesson() {
    if (getCurriculum(state.grade, state.subject) && state.curriculumLesson) return renderCurriculumLesson();
    const grade = data.grades.find((item) => item.number === state.grade);
    const lesson = ((data.lessons[String(state.grade)] || {})[state.subject] || [])[state.lesson];
    if (!grade || !lesson) return renderLessons();
    return `<div class="lesson-view">
      ${breadcrumb([
        { label: "Dərslər", action: "go-home" },
        { label: gradeLabel(grade.number), action: "go-grade", value: String(grade.number) },
        { label: state.subject, action: "go-subject" },
        { label: lesson.title, current: true }
      ])}
      <h1 class="page-title">${escapeHtml(lesson.title)}</h1>
      <div class="lesson-meta"><span class="meta-pill">${gradeLabel(grade.number)}</span><span class="meta-pill">${escapeHtml(state.subject)}</span><span class="meta-pill">⏱ ${escapeHtml(lesson.duration)}</span></div>
      <article class="lesson-body">
        <h2>Mövzunu öyrən</h2>
        <p>${escapeHtml(lesson.content)}</p>
        <div class="example-box"><strong>Nümunə</strong><p>${escapeHtml(lesson.example)}</p></div>
        <h2>Yadda saxla</h2>
        <p>Əsas anlayışları öz sözlərinlə izah etməyə çalış. Kiçik addımlarla təkrar etmək mövzunu daha yaxşı mənimsəməyə kömək edir.</p>
        ${lessonCompleted ? '<p class="completion-message" role="status">Dərs tamamlandı — 20 XP qazandın. Əla işdir!</p>' : ""}
        <div class="lesson-footer">
          <button class="secondary-button" type="button" data-action="go-subject">← Bütün dərslər</button>
          <button class="primary-button" type="button" data-action="complete-lesson"${lessonCompleted ? " disabled" : ""}>${lessonCompleted ? "Tamamlandı" : "Dərsi tamamla"} <span aria-hidden="true">✓</span></button>
        </div>
      </article>
    </div>`;
  }

  function sectionCards(section) {
    const content = {
      labs: [
        ["🧪", "Fizika laboratoriyası", "Qüvvə və hərəkəti virtual təcrübələrlə araşdır.", "Təcrübələrə bax"],
        ["🌱", "Təbiəti kəşf et", "Canlı aləmin maraqlı xüsusiyyətlərini müşahidə et.", "Kəşfə başla"],
        ["⌘", "Kodlama guşəsi", "Alqoritmik düşüncəni kiçik tapşırıqlarla inkişaf etdir.", "Kodlamağa başla"]
      ],
      challenges: [
        ["🏅", "Həftənin bilik yarışı", "Müxtəlif fənlərdən suallarla özünü sına.", "Yarışa qoşul"],
        ["🧠", "Gündəlik tapşırıq", "Bu gün üçün seçilmiş qısa bilik sınağını tamamla.", "Tapşırığı aç"],
        ["🎯", "Məqsədini müəyyən et", "Özünə yeni hədəf seç və irəliləyişini izlə.", "Hədəf seç"]
      ],
      opportunities: [
        ["🌟", "Təqaüd imkanları", "Şagirdlər üçün nəzərdə tutulmuş təhsil imkanlarını araşdır.", "İmkanları araşdır"],
        ["🚀", "Yay məktəbləri", "Yeni bacarıqlar öyrənə biləcəyin proqramlarla tanış ol.", "Proqramlara bax"],
        ["💡", "Gənc ixtiraçılar", "Layihə və innovasiya müsabiqələrini kəşf et.", "Daha çox öyrən"]
      ],
      teachers: [
        ["👩‍🏫", "Müəllim dəstəyi", "Fənn müəllimindən öyrənmə tövsiyələri almaq üçün profilini hazırla.", "Profilə bax"],
        ["📖", "Fənn üzrə istiqamət", "Maraqlandığın sahəni seçərək öyrənmə istiqamətini müəyyən et.", "Fənləri seç"],
        ["🤝", "Öyrənmə icması", "Birlikdə öyrənən şagirdlərdən ilham al.", "Kəşf et"]
      ],
      schools: [
        ["🏫", "Məktəb icmaları", "Məktəbindəki öyrənmə imkanlarını və icmaları bir yerə topla.", "İcmanı qur"],
        ["🗺️", "Təhsil xəritəsi", "Müxtəlif təhsil proqramları və istiqamətləri ilə tanış ol.", "Xəritəyə bax"],
        ["✨", "Məktəb layihələri", "Şagirdlərin maraqlı layihələrindən ilham al.", "Layihələri gör"]
      ]
    };
    return (content[section] || []).map((card, index) => {
      const tone = subjectTones[index % subjectTones.length];
      return `<article class="content-card" style="--card-color:${tone[0]};--card-tint:${tone[1]}">
        <span class="card-icon" aria-hidden="true">${card[0]}</span><h3>${card[1]}</h3><p>${card[2]}</p><span class="card-action">${card[3]} →</span>
      </article>`;
    }).join("");
  }

  function renderPlanner() {
    const today = new Intl.DateTimeFormat("az", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
    const plan = [
      ["📘", "Bir fənn seç və 15 dəqiqə öyrən", "Gündəlik öyrənmə", "15 dəq"],
      ["✦", "AI Mentordan sual soruş", "Maraqlandığın mövzu", "5 dəq"],
      ["🔥", "Seriyanı qorumaq üçün dərsi tamamla", "Ardıcıl öyrənmə", "20 XP"]
    ];
    return `<div class="section-heading" style="margin-top:0"><div><p class="hero-kicker" style="color:var(--indigo)">${escapeHtml(today)}</p><h1 class="page-title">${sections.planner}</h1><p class="page-intro">${sectionDescriptions.planner}</p></div></div>
      <section class="lesson-list">${plan.map((item) => `<article class="lesson-card"><span class="lesson-number">${item[0]}</span><div class="lesson-detail"><h3>${item[1]}</h3><p>${item[2]}</p></div><span class="meta-pill">${item[3]}</span></article>`).join("")}</section>
      <div class="content-card" style="margin-top:18px"><h3>Kiçik addımlar, böyük nəticələr</h3><p>Bugünkü dərsə başlamaq üçün Dərslər bölməsindən sinfini və fənnini seç. Tamamladığın hər dərs üçün 20 XP qazanacaqsan.</p><button class="secondary-button" style="margin-top:16px" type="button" data-section="lessons">Dərslərə keç →</button></div>`;
  }

  function renderProfile() {
    const initial = "Ş";
    return `<div class="section-heading" style="margin-top:0"><div><h1 class="page-title">${sections.profile}</h1><p class="page-intro">${sectionDescriptions.profile}</p></div></div>
      <section class="profile-layout">
        <article class="panel-card profile-card"><span class="profile-avatar">${initial}</span><h2>Şagird profili</h2><p>StudyHub-da yeni öyrənmə səyahəti</p><div class="profile-stats"><div class="profile-stat"><strong>${progress.xp}</strong><span>toplanan XP</span></div><div class="profile-stat"><strong>${progress.streak}</strong><span>günlük seriya</span></div></div></article>
        <article class="panel-card profile-card"><h2>İrəliləyişin</h2><p>Dərsə başladıqca burada nailiyyətlərin görünəcək.</p><div class="progress-track" style="margin-top:20px"><span style="width:${Math.min(progress.xp / 5, 100)}%"></span></div><div class="profile-stats"><div class="profile-stat"><strong>${Math.floor(progress.xp / 20)}</strong><span>tamamlanmış dərs</span></div><div class="profile-stat"><strong>${data.grades.length}</strong><span>sinif proqramı</span></div></div></article>
      </section>`;
  }

  function renderLeaderboard() {
    const standings = quizBank.getLeaderboard(weekKey, weeklyScore.points);
    return `<article class="quiz-panel leaderboard-panel">
      <div class="quiz-panel-heading"><div><p class="eyebrow">BU HƏFTƏ</p><h2>Həftəlik reytinq</h2></div><span class="leaderboard-score">${weeklyScore.points} XP</span></div>
      <ol class="leaderboard-list">${standings.map((entry) => `
        <li class="leaderboard-row${entry.isStudent ? " is-student" : ""}">
          <span class="leaderboard-rank">${entry.rank}</span>
          <span class="leaderboard-name">${escapeHtml(entry.name)}${entry.isStudent ? '<small>Sənin nəticən</small>' : ""}</span>
          <strong>${entry.points} XP</strong>
        </li>`).join("")}</ol>
      <p class="leaderboard-note">Digər iştirakçılar nümunə məktəbli profilləridir.</p>
    </article>`;
  }

  function renderQuizResult(pack) {
    const result = quizSession.result;
    const review = pack.questions.map((question, index) => {
      const correct = quizSession.answers[index] === question.answer;
      return `<article class="quiz-review-item${correct ? " is-correct" : " is-incorrect"}">
        <div class="quiz-review-heading"><span>${correct ? "Düzgün" : "Səhv"} · ${index + 1}-ci sual</span><strong>${correct ? "✓" : "×"}</strong></div>
        <h3>${escapeHtml(question.prompt)}</h3>
        <p><strong>Düzgün cavab:</strong> ${escapeHtml(question.options[question.answer])}</p>
        <p class="quiz-explanation">${escapeHtml(question.explanation)}</p>
      </article>`;
    }).join("");
    return `<div class="quiz-page">
      <button class="quiz-back-button" type="button" data-action="exit-quiz">← Sınaqlara qayıt</button>
      <div class="quiz-heading"><div><p class="hero-kicker">${escapeHtml(pack.category)} · ${gradeLabel(pack.grade)} ${escapeHtml(pack.subject)}</p><h1 class="page-title">${escapeHtml(pack.title)}</h1></div></div>
      <section class="quiz-result-card">
        <p class="eyebrow">SINAQ TAMAMLANDI</p>
        <h2>Nəticən hazırdır!</h2>
        <div class="quiz-result-stats">
          <div><strong>${result.correct}</strong><span>Düzgün</span></div>
          <div><strong>${result.incorrect}</strong><span>Səhv</span></div>
          <div><strong>+${result.xp}</strong><span>Qazanılan XP</span></div>
        </div>
        <p class="quiz-result-total">Ümumi XP: <strong>${progress.xp}</strong>${quizSession.isWeekly ? ` · Həftəlik xal: <strong>${weeklyScore.points}</strong>` : ""}</p>
        <button class="primary-button" type="button" data-action="retry-quiz" data-pack-id="${escapeHtml(pack.id)}"${quizSession.isWeekly ? ' data-weekly="true"' : ""}>Yenidən sına</button>
      </section>
      <section class="quiz-review"><div class="quiz-panel-heading"><div><p class="eyebrow">CAVABLARIN İZAHI</p><h2>Sual-sual təhlil</h2></div></div>${review}</section>
    </div>`;
  }

  function renderQuizSession() {
    const pack = quizBank.getPack(quizSession.packId);
    if (!pack) {
      quizSession = null;
      return renderChallenges();
    }
    if (quizSession.result) return renderQuizResult(pack);
    const questionIndexes = quizSession.mode === "single"
      ? [quizSession.currentQuestion]
      : pack.questions.map((question, index) => index);
    const questionMarkup = questionIndexes.map((questionIndex) => {
      const question = pack.questions[questionIndex];
      return `<fieldset class="quiz-question-card">
        <legend><span>Sual ${questionIndex + 1} / ${pack.questions.length}</span>${escapeHtml(question.prompt)}</legend>
        <div class="quiz-options">${question.options.map((option, optionIndex) => `
          <label class="quiz-answer-option${quizSession.answers[questionIndex] === optionIndex ? " selected" : ""}">
            <input type="radio" name="quiz-answer-${questionIndex}" value="${optionIndex}" data-quiz-answer data-question-index="${questionIndex}"${quizSession.answers[questionIndex] === optionIndex ? " checked" : ""}>
            <span class="quiz-option-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${escapeHtml(option)}</span>
          </label>`).join("")}</div>
      </fieldset>`;
    }).join("");
    const answered = quizSession.answers.filter((answer) => answer !== null).length;
    const navigation = quizSession.mode === "single"
      ? `<div class="quiz-navigation">
          <button class="secondary-button" type="button" data-action="previous-question"${quizSession.currentQuestion === 0 ? " disabled" : ""}>← Əvvəlki</button>
          ${quizSession.currentQuestion === pack.questions.length - 1
            ? '<button class="primary-button" type="button" data-action="finish-quiz">Sınağı bitir ✓</button>'
            : '<button class="primary-button" type="button" data-action="next-question">Növbəti →</button>'}
        </div>`
      : '<button class="primary-button quiz-finish-button" type="button" data-action="finish-quiz">Sınağı bitir ✓</button>';
    return `<div class="quiz-page">
      <button class="quiz-back-button" type="button" data-action="exit-quiz">← Sınaqlara qayıt</button>
      <div class="quiz-heading"><div><p class="hero-kicker">${escapeHtml(pack.category)} · ${gradeLabel(pack.grade)} ${escapeHtml(pack.subject)}</p><h1 class="page-title">${escapeHtml(pack.title)}</h1><p class="page-intro">${escapeHtml(pack.description)}</p></div><span class="quiz-xp-badge">★ ${pack.xp} XP-dək</span></div>
      <div class="quiz-controls">
        <div class="quiz-progress-copy"><strong>${answered} / ${pack.questions.length}</strong><span>cavablandırılıb</span></div>
        <div class="quiz-mode-toggle" role="group" aria-label="Sual görünüşü">
          <button type="button" data-action="set-quiz-mode" data-mode="single" class="${quizSession.mode === "single" ? "selected" : ""}" aria-pressed="${quizSession.mode === "single"}">Bir-bir</button>
          <button type="button" data-action="set-quiz-mode" data-mode="list" class="${quizSession.mode === "list" ? "selected" : ""}" aria-pressed="${quizSession.mode === "list"}">Siyahı ilə</button>
        </div>
      </div>
      <div class="quiz-progress-track"><span style="width:${answered / pack.questions.length * 100}%"></span></div>
      ${quizSession.error ? `<p class="quiz-validation-error" role="alert">${escapeHtml(quizSession.error)}</p>` : ""}
      <div class="quiz-question-list">${questionMarkup}</div>
      ${navigation}
    </div>`;
  }

  function renderChallenges() {
    if (quizSession) return renderQuizSession();
    const weeklyPack = quizBank.getWeeklyPack(weekKey);
    const visiblePacks = quizBank.packs.filter((pack) =>
      (quizFilters.grade === "all" || String(pack.grade) === quizFilters.grade)
      && (quizFilters.subject === "all" || pack.subject === quizFilters.subject)
    );
    const packCards = visiblePacks.map((pack) => `<article class="quiz-pack-card">
      <div class="quiz-pack-top"><span class="quiz-category">${escapeHtml(pack.category)}</span><span class="quiz-xp-badge">★ ${pack.xp} XP</span></div>
      <p class="eyebrow">${gradeLabel(pack.grade)} · ${escapeHtml(pack.subject)}</p>
      <h2>${escapeHtml(pack.title)}</h2><p>${escapeHtml(pack.description)}</p>
      <div class="quiz-pack-footer"><span>${pack.questions.length} sual</span><button class="secondary-button" type="button" data-action="start-quiz" data-pack-id="${escapeHtml(pack.id)}">Sınağa başla →</button></div>
    </article>`).join("");
    return `<div class="quiz-page">
      <div class="section-heading quiz-section-heading" style="margin-top:0"><div><p class="hero-kicker">ÖZÜNÜ SINA · XP QAZAN</p><h1 class="page-title">${sections.challenges}</h1><p class="page-intro">${sectionDescriptions.challenges}</p></div><span class="quiz-total-xp">Ümumi XP <strong>${progress.xp}</strong></span></div>
      <section class="quiz-dashboard">
        <article class="weekly-challenge-card">
          <span class="weekly-challenge-icon" aria-hidden="true">🏆</span><p class="eyebrow">HƏFTƏNİN ÇAĞIRIŞI</p>
          <h2>${escapeHtml(weeklyPack.title)}</h2><p>${gradeLabel(weeklyPack.grade)} ${escapeHtml(weeklyPack.subject)} · ${weeklyPack.questions.length} sual</p>
          <div class="weekly-challenge-footer"><span>Bu həftəki xalın <strong>${weeklyScore.points} XP</strong></span><button class="primary-button" type="button" data-action="start-quiz" data-pack-id="${escapeHtml(weeklyPack.id)}" data-weekly="true">Çağırışa başla →</button></div>
        </article>
        ${renderLeaderboard()}
      </section>
      <div class="quiz-panel-heading quiz-packs-heading"><div><p class="eyebrow">HAZIR SINAQLAR</p><h2>Mövzu və ümumi sınaqlar</h2></div>
        <div class="quiz-filters">
          <label><span class="sr-only">Sinif seç</span><select data-quiz-filter="grade" aria-label="Sinif seç"><option value="all"${quizFilters.grade === "all" ? " selected" : ""}>Bütün siniflər</option><option value="10"${quizFilters.grade === "10" ? " selected" : ""}>10-cu sinif</option><option value="11"${quizFilters.grade === "11" ? " selected" : ""}>11-ci sinif</option></select></label>
          <label><span class="sr-only">Fənn seç</span><select data-quiz-filter="subject" aria-label="Fənn seç"><option value="all"${quizFilters.subject === "all" ? " selected" : ""}>Bütün fənlər</option><option value="Fizika"${quizFilters.subject === "Fizika" ? " selected" : ""}>Fizika</option><option value="Riyaziyyat"${quizFilters.subject === "Riyaziyyat" ? " selected" : ""}>Riyaziyyat</option></select></label>
        </div>
      </div>
      <section class="quiz-pack-grid">${packCards || '<div class="empty-state">Bu seçimə uyğun sınaq tapılmadı.</div>'}</section>
    </div>`;
  }

  function startQuiz(packId, isWeekly) {
    const pack = quizBank.getPack(packId);
    if (!pack) return;
    quizSession = {
      packId,
      isWeekly,
      mode: "single",
      currentQuestion: 0,
      answers: pack.questions.map(() => null),
      error: null,
      result: null
    };
    render();
  }

  function finishQuiz() {
    if (!quizSession || quizSession.result) return;
    const pack = quizBank.getPack(quizSession.packId);
    if (!pack) return;
    const unanswered = quizSession.answers.filter((answer) => answer === null).length;
    if (unanswered) {
      quizSession.error = `${unanswered} sual cavabsız qalıb. Sınağı bitirmək üçün bütün sualları cavablandır.`;
      render();
      return;
    }
    const correct = quizSession.answers.reduce((total, answer, index) => total + (answer === pack.questions[index].answer ? 1 : 0), 0);
    const earnedXp = Math.round(pack.xp * correct / pack.questions.length);
    progress.xp += earnedXp;
    saveProgress();
    if (quizSession.isWeekly) {
      weeklyScore.points += earnedXp;
      saveWeeklyScore();
    }
    quizSession.error = null;
    quizSession.result = { correct, incorrect: pack.questions.length - correct, xp: earnedXp };
    render();
  }

  function renderSection() {
    if (state.section === "lessons") {
      if (state.lesson !== null) return renderLesson();
      if (state.subject) return renderLessons();
      if (state.grade !== null) return renderSubjects();
      return renderHome();
    }
    if (state.section === "challenges") return renderChallenges();
    if (state.section === "planner") return renderPlanner();
    if (state.section === "profile") return renderProfile();
    return `<div class="section-heading" style="margin-top:0"><div><h1 class="page-title">${sections[state.section]}</h1><p class="page-intro">${sectionDescriptions[state.section]}</p></div></div><section class="content-grid">${sectionCards(state.section)}</section>`;
  }

  function render() {
    app.innerHTML = renderSection();
    document.querySelectorAll(".nav-link").forEach((link) => {
      const active = link.dataset.section === state.section;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function showNotice(message) {
    const notice = document.createElement("div");
    notice.className = "chat-message mentor-message";
    notice.textContent = message;
    chatMessages.append(notice);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function mentorReply(message) {
    const text = message.toLocaleLowerCase("az");
    if (text.includes("riyaziyyat") || text.includes("tənlik")) {
      return "Riyaziyyatda əvvəlcə verilənləri müəyyən et, sonra uyğun qaydanı seç. 8-ci sinif Riyaziyyat bölməsində xətti tənliklər və nümunələr var. İstəsən, dərslərdən başlaya bilərik.";
    }
    if (text.includes("bu gün") || text.includes("nə öyrən")) {
      return "Bu gün 15 dəqiqəlik bir dərs seç, əsas fikri öz sözlərinlə qeyd et və sonda bir nümunə həll et. Kiçik, davamlı addımlar öyrənmə seriyanı gücləndirir.";
    }
    return "Maraqlı sualdır! Mövzunu kiçik hissələrə ayır və bildiklərindən başla. Daha konkret kömək üçün fənni və mövzunu yaz, yaxud Dərslər bölməsində nümunə dərslərə bax.";
  }

  function sendMessage(message) {
    const normalized = message.trim();
    if (!normalized) return;
    const user = document.createElement("div");
    user.className = "chat-message user-message";
    user.textContent = normalized;
    chatMessages.append(user);
    const reply = document.createElement("div");
    reply.className = "chat-message mentor-message";
    reply.textContent = mentorReply(normalized);
    chatMessages.append(reply);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function openMentor() {
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    document.getElementById("chat-input").focus();
  }

  function closeMentor() {
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (event) => {
    const sectionButton = event.target.closest("[data-section]");
    if (sectionButton) {
      setSection(sectionButton.dataset.section);
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const value = actionButton.dataset.value;
    switch (actionButton.dataset.action) {
      case "start-quiz":
        startQuiz(actionButton.dataset.packId, actionButton.dataset.weekly === "true");
        break;
      case "exit-quiz":
        quizSession = null;
        render();
        break;
      case "set-quiz-mode":
        if (quizSession && (actionButton.dataset.mode === "single" || actionButton.dataset.mode === "list")) {
          quizSession.mode = actionButton.dataset.mode;
          render();
        }
        break;
      case "previous-question":
        if (quizSession && quizSession.currentQuestion > 0) {
          quizSession.currentQuestion -= 1;
          render();
        }
        break;
      case "next-question":
        if (quizSession) {
          const pack = quizBank.getPack(quizSession.packId);
          if (pack && quizSession.currentQuestion < pack.questions.length - 1) {
            quizSession.currentQuestion += 1;
            render();
          }
        }
        break;
      case "finish-quiz":
        finishQuiz();
        break;
      case "retry-quiz":
        startQuiz(actionButton.dataset.packId, actionButton.dataset.weekly === "true");
        break;
      case "select-grade":
        state = { section: "lessons", grade: Number(value), subject: null, lesson: null };
        lessonCompleted = false;
        render();
        break;
      case "select-subject":
        state.subject = value;
        state.lesson = null;
        state.chapterId = null;
        state.curriculumLesson = null;
        state.curriculumLessonData = null;
        render();
        break;
      case "select-lesson":
        state.lesson = Number(value);
        lessonCompleted = false;
        render();
        app.focus();
        break;
      case "go-home":
        lessonCompleted = false;
        setSection("lessons");
        break;
      case "go-grade":
        state = { section: "lessons", grade: Number(value), subject: null, lesson: null };
        lessonCompleted = false;
        render();
        break;
      case "go-subject":
        state.lesson = null;
        state.chapterId = null;
        state.curriculumLesson = null;
        state.curriculumLessonData = null;
        state.loadingLesson = false;
        state.lessonLoadError = null;
        lessonCompleted = false;
        render();
        break;
      case "select-curriculum-lesson": {
        const curriculum = getCurriculum(state.grade, state.subject);
        const curriculumLesson = curriculum && findCurriculumLesson(curriculum, actionButton.dataset.chapterId, actionButton.dataset.lessonCode);
        if (!curriculumLesson) break;
        state.lesson = curriculumLesson.code;
        state.chapterId = actionButton.dataset.chapterId;
        state.curriculumLesson = curriculumLesson;
        state.curriculumLessonData = null;
        state.loadingLesson = Boolean(curriculumLesson.file);
        state.lessonLoadError = null;
        render();
        if (curriculumLesson.file) loadCurriculumLesson(curriculumLesson);
        break;
      }
      case "retry-curriculum-lesson":
        if (state.curriculumLesson && state.curriculumLesson.file) {
          state.loadingLesson = true;
          state.lessonLoadError = null;
          render();
          loadCurriculumLesson(state.curriculumLesson);
        }
        break;
      case "check-quiz": {
        const questionIndex = Number(actionButton.dataset.questionIndex);
        const question = state.curriculumLessonData && state.curriculumLessonData.quiz[questionIndex];
        const feedback = document.getElementById(`quiz-feedback-${questionIndex}`);
        const answer = app.querySelector(`input[name="quiz-${questionIndex}"]:checked`);
        if (!question || !feedback) break;
        if (!answer) {
          feedback.textContent = "Əvvəlcə cavab variantını seç.";
          feedback.classList.remove("correct");
          break;
        }
        const isCorrect = Number(answer.value) === question.correctIndex;
        feedback.textContent = isCorrect ? "Düzgün cavab!" : "Bu cavab düzgün deyil. Yenidən düşün.";
        feedback.classList.toggle("correct", isCorrect);
        break;
      }
      case "continue-learning":
        document.querySelector(".grade-grid").scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case "complete-lesson":
        if (!lessonCompleted) {
          recordStudy();
          lessonCompleted = true;
          render();
        }
        break;
      case "open-mentor":
        openMentor();
        break;
      case "close-mentor":
        closeMentor();
        break;
      case "toggle-nav": {
        const expanded = nav.classList.toggle("nav-open");
        actionButton.setAttribute("aria-expanded", String(expanded));
        break;
      }
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.matches("[data-quiz-answer]") && quizSession && !quizSession.result) {
      const questionIndex = Number(target.dataset.questionIndex);
      const pack = quizBank.getPack(quizSession.packId);
      if (!pack || !Number.isInteger(questionIndex) || !pack.questions[questionIndex]) return;
      quizSession.answers[questionIndex] = Number(target.value);
      quizSession.error = null;
      app.querySelectorAll(".quiz-answer-option").forEach((option) => {
        option.classList.toggle("selected", option.querySelector("input").checked);
      });
      const answered = quizSession.answers.filter((answer) => answer !== null).length;
      const progressCopy = app.querySelector(".quiz-progress-copy strong");
      const progressBar = app.querySelector(".quiz-progress-track span");
      const validationError = app.querySelector(".quiz-validation-error");
      if (progressCopy) progressCopy.textContent = `${answered} / ${pack.questions.length}`;
      if (progressBar) progressBar.style.width = `${answered / pack.questions.length * 100}%`;
      if (validationError) validationError.textContent = "";
      return;
    }
    if (target.matches("[data-quiz-filter]")) {
      const filter = target.dataset.quizFilter;
      if (filter === "grade" || filter === "subject") {
        quizFilters[filter] = target.value;
        render();
      }
    }
  });

  document.querySelectorAll(".mentor-suggestions button").forEach((button) => {
    button.addEventListener("click", () => sendMessage(button.dataset.prompt));
  });

  document.getElementById("chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("chat-input");
    sendMessage(input.value);
    input.value = "";
    input.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMentor();
      nav.classList.remove("nav-open");
      document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
    }
  });

  function updateConnection() {
    const online = navigator.onLine;
    const status = document.getElementById("connection-status");
    status.classList.toggle("offline", !online);
    document.getElementById("connection-label").textContent = online ? "Onlayn" : "Oflayn";
    status.setAttribute("aria-label", online ? "İnternet bağlantısı aktivdir" : "İnternet bağlantısı yoxdur");
  }

  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);
  updateConnection();
  render();
})();