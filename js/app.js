(() => {
  const data = window.STUDYHUB_DATA;
  const quizBank = window.STUDYHUB_QUIZZES;
  const app = document.getElementById("app-view");
  const nav = document.querySelector(".main-nav");
  const drawer = document.getElementById("mentor-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const chatMessages = document.getElementById("chat-messages");
  const storageKey = "studyhub-progress";
  const selectedGradeStorageKey = "studyhub-selected-grade";
  const sections = {
    home: "Ev",
    lessons: "Dərslər",
    labs: "Laboratoriyalar",
    challenges: "Sınaqlar və Yarışlar",
    planner: "Planlayıcı",
    opportunities: "İmkanlar",
    teachers: "Müəllimlər",
    teacherLessons: "Müəllim Dərsləri",
    schools: "Məktəblər",
    profile: "Profilim"
  };
  const sectionDescriptions = {
    labs: "Öyrəndiklərini virtual təcrübələr və interaktiv tapşırıqlarla yoxla.",
    challenges: "Biliklərini sına, yeni hədəflər qoy və yarışlarda iştirak et.",
    planner: "Öyrənmə planını qur və hər gün kiçik addımlarla irəlilə.",
    opportunities: "Maraqlarına uyğun təqaüd, tədbir və inkişaf imkanlarını kəşf et.",
    teachers: "Öyrənmə yolunda sənə dəstək olacaq müəllimləri kəşf et.",
    teacherLessons: "Müəllimlərin izahlı dərslərini, materiallarını və kurslarını kəşf et.",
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
  let state = { section: "home", grade: null, subject: null, lesson: null };
  const historyStack = [];
  let lessonCompleted = false;
  let progress = readProgress();
  const weekKey = getWeekKey();
  let weeklyScore = readWeeklyScore();
  let quizSession = null;
  let quizFilters = { grade: "all", subject: "all", examType: "all", status: "all", difficulty: "all" };
  let workspaceLayout = { left: 46, top: 50 };

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return {
        xp: Number.isFinite(saved.xp) ? saved.xp : 0,
        bestQuizPercent: Number.isFinite(saved.bestQuizPercent) ? Math.max(0, Math.min(100, saved.bestQuizPercent)) : 0,
        streak: Number.isFinite(saved.streak) ? saved.streak : 0,
        lastStudyDate: typeof saved.lastStudyDate === "string" ? saved.lastStudyDate : null,
        completedLessons: Array.isArray(saved.completedLessons) ? [...new Set(saved.completedLessons.filter((key) => typeof key === "string"))].slice(-500) : [],
        completedQuizzes: Array.isArray(saved.completedQuizzes) ? [...new Set(saved.completedQuizzes.filter((key) => typeof key === "string"))].slice(-500) : [],
        recentLessons: Array.isArray(saved.recentLessons) ? saved.recentLessons.filter((lesson) =>
          lesson && Number.isInteger(Number(lesson.grade)) && Number(lesson.grade) >= 1 && Number(lesson.grade) <= 11 &&
          typeof lesson.subject === "string" && typeof lesson.title === "string" &&
          (lesson.kind === "basic" || lesson.kind === "curriculum") &&
          (lesson.kind !== "basic" || Number.isInteger(lesson.index)) &&
          (lesson.kind !== "curriculum" || (typeof lesson.chapterId === "string" && typeof lesson.lessonCode === "string"))
        ).slice(0, 5) : [],
        activity: Array.isArray(saved.activity) ? saved.activity.filter((day) => day && /^\d{4}-\d{2}-\d{2}$/.test(day.date)).map((day) => ({
          date: day.date,
          lessons: Number.isFinite(day.lessons) ? Math.max(0, day.lessons) : 0,
          quizzes: Number.isFinite(day.quizzes) ? Math.max(0, day.quizzes) : 0,
          tasks: Number.isFinite(day.tasks) ? Math.max(0, day.tasks) : 0,
          labs: Number.isFinite(day.labs) ? Math.max(0, day.labs) : 0
        })) : []
      };
    } catch (error) {
      return { xp: 0, bestQuizPercent: 0, streak: 0, lastStudyDate: null, completedLessons: [], completedQuizzes: [], recentLessons: [], activity: [] };
    }
  }

  function readSelectedGrade() {
    try {
      const grade = Number(localStorage.getItem(selectedGradeStorageKey));
      return Number.isInteger(grade) && grade >= 1 && grade <= 11 ? grade : null;
    } catch (error) {
      console.error("Seçilmiş sinfi oxumaq mümkün olmadı.", error);
      return null;
    }
  }

  function persistSelectedGrade(grade) {
    if (!Number.isInteger(grade) || grade < 1 || grade > 11) return;
    try {
      if (localStorage.getItem(selectedGradeStorageKey) !== String(grade)) {
        localStorage.setItem(selectedGradeStorageKey, String(grade));
      }
    } catch (error) {
      console.error("Seçilmiş sinfi yadda saxlamaq mümkün olmadı.", error);
      showNotice("Seçilmiş sinfi bu brauzerdə saxlamaq mümkün olmadı.");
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

  function updateStudyStreak() {
    const today = todayKey();
    if (progress.lastStudyDate === today) return;
    const previous = new Date();
    previous.setDate(previous.getDate() - 1);
    const yesterday = [previous.getFullYear(), String(previous.getMonth() + 1).padStart(2, "0"), String(previous.getDate()).padStart(2, "0")].join("-");
    progress.streak = progress.lastStudyDate === yesterday ? progress.streak + 1 : 1;
    progress.lastStudyDate = today;
    progress.xp += 10;
  }

  function recordActivity(type) {
    if (!["lessons", "quizzes", "tasks", "labs"].includes(type)) return;
    const today = todayKey();
    let activity = progress.activity.find((item) => item.date === today);
    if (!activity) {
      activity = { date: today, lessons: 0, quizzes: 0, tasks: 0, labs: 0 };
      progress.activity.push(activity);
    }
    activity[type] += 1;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 90);
    const cutoffKey = [cutoff.getFullYear(), String(cutoff.getMonth() + 1).padStart(2, "0"), String(cutoff.getDate()).padStart(2, "0")].join("-");
    progress.activity = progress.activity.filter((item) => item.date >= cutoffKey);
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

  function examTypeLabel(examType) {
    return {
      buraxilis: "Buraxılış imtahanı",
      qebul: "Qəbul imtahanı",
      movzu: "Mövzu sınağı"
    }[examType] || "Mövzu sınağı";
  }

  function difficultyLabel(difficulty) {
    return { asan: "Asan", orta: "Orta", cetin: "Çətin" }[difficulty] || "Orta";
  }

  function getCurriculum(grade, subject) {
    const gradeCurricula = data.curricula[String(grade)];
    return gradeCurricula ? gradeCurricula[subject] || null : null;
  }

  function findCurriculumLesson(chapters, chapterId, lessonCode) {
    const chapter = chapters.find((item) => item.id === chapterId);
    return chapter ? chapter.lessons.find((item) => item.code === lessonCode) || null : null;
  }

  function getSimulationTasks(subject) {
    const modules = {
      Fizika: window.STUDYHUB_PHYSICS_SIMULATIONS,
      Kimya: window.STUDYHUB_CHEMISTRY_SIMULATIONS,
      Riyaziyyat: window.STUDYHUB_MATH_SIMULATIONS
    };
    const module = modules[subject];
    return module && Array.isArray(module.tasks) ? module.tasks : [];
  }

  function relatedSimulationId(subject, grade, title) {
    const rules = {
      Fizika: [
        [["sərbəstdüş", "şaquli at"], "physics-vertical-motion"],
        [["üfüq", "atılma bucağı"], "physics-projectile"],
        [["çevrə", "dairəvi"], "physics-circular-motion"],
        [["nyuton", "meyilli", "qüvvə"], "physics-newton-incline"],
        [["yay", "huk"], "physics-spring-oscillator"],
        [["rəqqas", "pendulum"], "physics-pendulum"],
        [["impuls", "toqquş"], "physics-momentum"],
        [["enerji", "təpəcik"], "physics-mechanical-energy"],
        [["arximed", "üzmə"], "physics-archimedes"],
        [["hidrostatik", "paskal"], "physics-hydrostatic-pressure"],
        [["qaz", "molekulyar"], "physics-ideal-gas"],
        [["istilik", "ərimə", "qaynama"], "physics-heat-transfer"],
        [["kulon", "elektrostatik", "elektrik sahəsi"], "physics-coulomb-field"],
        [["om qanunu", "dövrə", "cərəyan", "müqavimət"], "physics-ohm-circuit"],
        [["maqnit", "lorens"], "physics-lorentz-force"],
        [["linz", "xəyal"], "physics-lenses"],
        [["sınma", "snell", "optika", "işıq"], "physics-refraction"],
        [["hərəkət", "kinematika", "sürət", "təcil"], "physics-linear-motion"]
      ],
      Kimya: [
        [["atom", "elektron konfiqurasiya"], "chem-atomic-structure"],
        [["dövri cədvəl", "elektromənfilik"], "chem-periodic-trends"],
        [["rabitə"], "chem-bond-types"],
        [["qaz", "klapeyron"], "chem-gas-laws"],
        [["qatılıq", "məhlul", "durulaşdır"], "chem-solution-concentration"],
        [["titrləmə", "ph", "turşu", "əsas"], "chem-acid-base-titration"],
        [["reaksiya sürəti", "katalizator"], "chem-reaction-rate"],
        [["tarazlıq", "şatelye"], "chem-equilibrium"],
        [["elektroliz"], "chem-electrolysis"],
        [["qalvanik", "daniell", "batareya"], "chem-daniell-cell"],
        [["karbohidrogen", "hibridləş", "izomer"], "chem-hydrocarbon-model"],
        [["alken", "markovnikov", "hidratlaş"], "chem-alkene-hydration"],
        [["dehidratlaş"], "ethanol-dehydration-reactor"],
        [["efir", "sabunlaş"], "chem-esterification"],
        [["karbohidrat", "qlükoza", "nişasta", "qıcqır"], "chem-carbohydrate-tests"],
        [["spirt", "fenol", "üzvi birləşmə"], "organic-reaction-vial"]
      ],
      Riyaziyyat: [
        [["çoxhədli", "bezu", "rasional kök"], "polynomial-roots-simulator"],
        [["rasional funksiya", "asimptot"], "math-rational-asymptotes"],
        [["üstlü", "loqarifm"], "math-exponential-log-symmetry"],
        [["vahid çevrə", "sinus", "triqonometr"], "math-unit-circle-trig"],
        [["kosinuslar teoremi", "sinuslar teoremi", "üçbucaq"], "math-sine-cosine-law"],
        [["interval", "n-ci dərəcədən kök", "ədəd oxu"], "number-line-roots-visualizer"],
        [["kompleks"], "math-complex-plane"],
        [["vektor"], "math-vector-operations"],
        [["çevrənin tənliyi", "toxunan"], "math-circle-tangent"],
        [["çoxbucaqlı"], "math-regular-polygons"],
        [["silindr", "konus", "kürə", "fırlanma fiqur"], "math-solids"],
        [["limit", "kəsilməz"], "math-limits"],
        [["törəmə", "toxunan"], "math-derivative-tangent"],
        [["inteqral", "rieman"], "math-riemann-integral"],
        [["ehtimal", "statistika"], "math-galton-board"],
        [["parabola", "kvadratik"], "math-quadratic-parabola"],
        [["funksiya", "qrafik"], grade === 10 ? "function-transformations-lab" : grade === 11 ? "math-rational-asymptotes" : "math-linear-function"]
      ]
    };
    const tasks = getSimulationTasks(subject);
    const lowerTitle = String(title).toLocaleLowerCase("az");
    const matchingRule = (rules[subject] || []).find(([keywords]) => keywords.some((keyword) => lowerTitle.includes(keyword)));
    if (matchingRule && tasks.some((task) => task.id === matchingRule[1])) return matchingRule[1];
    const sameGrade = tasks.find((task) => String(task.grade) === String(grade));
    return sameGrade ? sameGrade.id : tasks[0] ? tasks[0].id : null;
  }

  function renderSimulationLink(grade, subject, title) {
    const simulationId = relatedSimulationId(subject, grade, title);
    if (!simulationId) return "";
    return `<div class="lesson-simulation-link"><button class="secondary-button" type="button" data-action="open-related-simulation" data-simulation-id="${escapeHtml(simulationId)}">İnteraktiv simulyasiyada yoxla →</button></div>`;
  }

  function recordStudy() {
    updateStudyStreak();
    recordActivity("lessons");
    progress.xp += 20;
    saveProgress();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function getAuthUser() {
    return window.STUDYHUB_AUTH ? window.STUDYHUB_AUTH.getUser() : null;
  }

  function getQuizPacks() {
    const customPacks = window.STUDYHUB_ECOSYSTEM ? window.STUDYHUB_ECOSYSTEM.getCustomQuizzes() : [];
    return [...customPacks, ...quizBank.packs]
      .map((pack) => quizBank.normalizePack(pack))
      .filter(Boolean);
  }

  function getQuizPack(id) {
    return getQuizPacks().find((pack) => pack.id === id) || null;
  }

  function setSection(section) {
    if (!Object.prototype.hasOwnProperty.call(sections, section)) return;
    const alreadyAtSectionRoot = state.section === section && state.grade === null && !state.subject &&
      state.lesson === null && !state.simulationId && !state.graphSearch && !quizSession;
    if (alreadyAtSectionRoot) return;
    if (!confirmTimedQuizExit()) return;
    pushHistory();
    state = { section, grade: null, subject: null, lesson: null };
    quizSession = null;
    nav.classList.remove("nav-open");
    document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
    render();
  }

  function pushHistory() {
    historyStack.push({ state: { ...state }, quizSession: quizSession ? { ...quizSession, answers: quizSession.answers.slice() } : null });
    if (historyStack.length > 50) historyStack.shift();
  }

  function confirmTimedQuizExit() {
    if (!quizSession || quizSession.result || !quizSession.isTimed) return true;
    const confirmed = window.confirm("Bu vaxtlı sınaqdan çıxsan, cavabların itəcək. Çıxmaq istəyirsən?");
    if (confirmed) quizSession = null;
    return confirmed;
  }

  function goBack() {
    if (!confirmTimedQuizExit()) return;
    const previous = historyStack.pop();
    if (!previous) {
      state = { section: "home", grade: null, subject: null, lesson: null };
      quizSession = null;
    } else {
      state = previous.state;
      quizSession = previous.quizSession;
    }
    render();
    if (state.simulationId) window.STUDYHUB_LABS.focusSimulation(state.simulationId);
  }

  function openRoute(nextState) {
    if (!confirmTimedQuizExit()) return false;
    pushHistory();
    state = nextState;
    quizSession = null;
    render();
    return true;
  }

  function renderRouteControls() {
    const nestedLesson = state.section === "lessons" && (state.grade !== null || state.subject || state.lesson !== null);
    const nestedQuiz = state.section === "challenges" && Boolean(quizSession);
    const nestedLabView = state.section === "labs" && Boolean(state.simulationId || state.graphSearch);
    if (!nestedLesson && !nestedQuiz && !nestedLabView) return "";
    return `<div class="route-controls" aria-label="Səhifə naviqasiyası">
      <button class="secondary-button" type="button" data-action="route-back">← Geri</button>
      <button class="route-close-button" type="button" data-action="route-close" aria-label="Səhifəni bağla">× Bağla</button>
    </div>`;
  }

  function decorateLabCards() {
    app.querySelectorAll(".labs-page [data-simulation-id]").forEach((card) => {
      if (card.dataset.simulationId === state.simulationId) return;
      const heading = card.querySelector(".lab-card-heading");
      if (!heading) return;
      const button = document.createElement("button");
      button.className = "lab-open-detail-button";
      button.type = "button";
      button.dataset.action = "focus-simulation";
      button.dataset.simulationId = card.dataset.simulationId;
      button.textContent = "Simulyasiyanı aç →";
      heading.append(button);
    });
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
    const user = getAuthUser();
    const firstName = user ? user.name.trim().split(/\s+/)[0] : "";
    const isTeacher = Boolean(user && user.role === "teacher");
    const gradeNumber = user && user.role === "student" ? Number(user.grade) : !isTeacher ? readSelectedGrade() : null;
    if (user && user.role === "student") persistSelectedGrade(gradeNumber);
    const grade = data.grades.find((item) => item.number === gradeNumber);
    if (grade) {
      const recentCards = progress.recentLessons.slice(0, 3).map((lesson, index) => `
        <button class="home-resume-card" type="button" data-action="continue-recent" data-index="${index}">
          <span class="subject-icon">${subjectIcons[lesson.subject] || "✦"}</span>
          <span><strong>${escapeHtml(lesson.title)}</strong><small>${gradeLabel(Number(lesson.grade))} · ${escapeHtml(lesson.subject)}</small></span>
          <span aria-hidden="true">→</span>
        </button>`).join("");
      const subjectCards = grade.subjects.map((subject, index) => {
        const tone = subjectTones[index % subjectTones.length];
        const lessonCount = getLessonCount(grade.number, subject);
        const completed = getCompletedLessonCount(grade.number, subject);
        const percent = lessonCount ? Math.round(completed / lessonCount * 100) : 0;
        return `<button class="subject-card home-subject-card" type="button" data-action="select-subject" data-value="${escapeHtml(subject)}" style="--subject-color:${tone[0]};--subject-tint:${tone[1]}">
          <span class="subject-icon" aria-hidden="true">${subjectIcons[subject] || "✦"}</span>
          <span><h3>${escapeHtml(subject)}</h3><p>${lessonCount} mövzu · ${percent}% irəliləyiş</p><span class="home-subject-progress"><span style="width:${percent}%"></span></span></span>
        </button>`;
      }).join("");
      const gradeQuizzes = getQuizPacks().filter((pack) => Number(pack.grade) === grade.number).slice(0, 3);
      const quizCards = gradeQuizzes.length
        ? gradeQuizzes.map((pack) => `<article class="home-quick-card"><p class="eyebrow">${escapeHtml(pack.subject)} · ${pack.questions.length} sual</p><h3>${escapeHtml(pack.title)}</h3><button class="secondary-button" type="button" data-action="start-quiz" data-pack-id="${escapeHtml(pack.id)}">Sınağa başla →</button></article>`).join("")
        : '<div class="empty-state">Bu sinif üçün sınaqlar tezliklə əlavə olunacaq.</div>';
      const simulationGroups = ["Fizika", "Kimya", "Riyaziyyat"].map((subject) =>
        grade.subjects.includes(subject) ? getSimulationTasks(subject).filter((task) => Number(task.grade) === grade.number).map((task) => ({ ...task, subject })) : []
      );
      const simulations = [
        ...simulationGroups.filter((group) => group.length).map((group) => group[0]),
        ...simulationGroups.flatMap((group) => group.slice(1))
      ].slice(0, 6);
      const simulationCards = simulations.map((task) => `<button class="home-resume-card" type="button" data-action="open-related-simulation" data-simulation-id="${escapeHtml(task.id)}">
        <span class="subject-icon">${subjectIcons[task.subject] || "✦"}</span><span><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.subject)} · ${gradeLabel(grade.number)}</small></span><span aria-hidden="true">→</span>
      </button>`).join("");
      return `<section class="hero">
        <div class="hero-copy"><p class="hero-kicker">SƏNİN ŞƏXSİ ÖYRƏNMƏ MƏKANIN</p><h1>${firstName ? `Salam, ${escapeHtml(firstName)}!` : "Öyrənməyə davam et."}</h1>
          <p>${gradeLabel(grade.number)} üçün dərslər, sınaqlar və laboratoriyalar sənin üçün seçilib.</p>
          <button class="primary-button" type="button" data-action="${progress.recentLessons.length ? "continue-learning" : "browse-grade-lessons"}">${progress.recentLessons.length ? "Öyrənməyə davam et" : "Sinifimin dərslərinə bax"} <span aria-hidden="true">→</span></button>
        </div><div class="hero-art" aria-hidden="true"><span>✦</span></div>
      </section>
      <div class="section-heading home-section-heading"><div><h2>Mənim sinifimin fənləri</h2><p>${gradeLabel(grade.number)} üzrə mövzular və irəliləyişin.</p></div><button class="heading-link" type="button" data-action="browse-grade-lessons">Bütün fənlər →</button></div>
      <section class="subject-grid home-subject-grid" aria-label="Sinifimin fənləri">${subjectCards}</section>
      <section class="home-dashboard-row">
        <div><div class="section-heading home-section-heading"><div><h2>Davam et / Aktiv dərslər</h2><p>Son baxdığın dərslərə bir kliklə qayıt.</p></div></div>
          <div class="home-resume-list">${recentCards || '<div class="empty-state">Dərsə başladıqdan sonra burada davam edə bilərsən.</div>'}</div>
        </div>
        <aside class="home-progress-card"><p class="eyebrow">ÖYRƏNMƏ SERİYASI</p><strong>${progress.streak} gün</strong><span>· ${progress.xp} XP</span><p>Dərsləri tamamla və irəliləyişini artır.</p></aside>
      </section>
      <div class="section-heading home-section-heading"><div><h2>Sinifimə uyğun sınaqlar</h2><p>${gradeLabel(grade.number)} üçün sınaq önizləməsi.</p></div><button class="heading-link" type="button" data-section="challenges">Bütün sınaqlar →</button></div>
      <section class="home-quick-grid">${quizCards}</section>
      <div class="section-heading home-section-heading"><div><h2>Sinifimə uyğun laboratoriyalar və simulyasiyalar</h2><p>Oflayn simulyasiyalara və qrafik alətlərinə qısa yol.</p></div><button class="heading-link" type="button" data-section="labs">Bütün laboratoriyalar →</button></div>
      <section class="home-lab-links">
        ${simulationCards || '<div class="empty-state">Bu sinif üçün daxili simulyasiyalar hələ əlavə olunmayıb.</div>'}
        <button class="home-resume-card graph-shortcut" type="button" data-action="open-graph-tool"><span class="subject-icon">∿</span><span><strong>Qrafik alətləri</strong><small>Funksiyaları qrafikdə araşdır</small></span><span aria-hidden="true">→</span></button>
      </section>`;
    }
    const teacherSubjects = isTeacher
      ? user.subjects.map((subject) => `${subject.trim().charAt(0).toLocaleUpperCase("az-AZ")}${subject.trim().slice(1)}`).join(", ")
      : "";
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
          <h1>${user ? `Salam, ${escapeHtml(firstName)}!` : "Öyrənmək sənin"}<br>${isTeacher ? "Təcrübəni paylaş." : "super gücündür."}</h1>
          <p>${isTeacher ? `${user.teacherStatus ? `${escapeHtml(user.teacherStatus)} · ` : ""}${escapeHtml(teacherSubjects)}${teacherSubjects ? " müəllimi" : "profilini tamamla və öyrətməyə başla."}` : "Bu gün maraqlandığın mövzunu seç və öz tempinlə kəşf etməyə başla."}</p>
          <button class="primary-button" type="button" data-action="${isTeacher ? "open-planner" : "browse-grade-lessons"}">${isTeacher ? "Dərs cədvəlimə bax" : "Dərslərə bax"} <span aria-hidden="true">→</span></button>
        </div>
        <div class="hero-art" aria-hidden="true"><span>✦</span></div>
      </section>
      <div class="section-heading">
        <div><h2>${isTeacher ? "Tədris üçün sinif seç" : "Hansı sinifdə oxuyursan?"}</h2><p>Sənin üçün hazırlanmış mövzular səni gözləyir.</p></div>
        <span class="heading-link">1–11-ci sinif</span>
      </div>
      <section class="grade-grid" aria-label="Sinif seçimi">${gradeCards}</section>
      <section class="progress-strip" aria-label="Öyrənmə göstəriciləri">
        <div class="stat-card"><span class="stat-icon">🔥</span><div><strong>${progress.streak} gün</strong><span>öyrənmə seriyası</span></div></div>
        <div class="stat-card"><span class="stat-icon xp">✦</span><div><strong>${progress.xp} XP</strong><span>topladığın xallar</span></div></div>
        <div class="stat-card progress-card"><span class="stat-icon xp">🎯</span><div class="progress-copy"><strong>İlk addımını at</strong><p>Dərsə başla və gündəlik hədəfinə yaxınlaş.</p><div class="progress-track"><span></span></div></div><span class="progress-ring">0%</span></div>
      </section>`;
  }

  function getLessonCount(grade, subject) {
    if (!subject) return 0;
    const curriculum = getCurriculum(grade, subject);
    if (curriculum) return curriculum.reduce((total, chapter) => total + chapter.lessons.length, 0);
    return ((data.lessons[String(grade)] || {})[subject] || []).length;
  }

  function getCompletedLessonCount(grade, subject) {
    const prefix = `${grade}|${subject}|`;
    return Math.min(getLessonCount(grade, subject), progress.completedLessons.filter((key) => key.startsWith(prefix)).length);
  }

  function lessonProgressKey(lesson) {
    return lesson.kind === "curriculum"
      ? `${lesson.grade}|${lesson.subject}|curriculum:${lesson.chapterId}:${lesson.lessonCode}`
      : `${lesson.grade}|${lesson.subject}|basic:${lesson.index}`;
  }

  function rememberLesson(lesson) {
    const recent = { ...lesson };
    progress.recentLessons = [recent, ...progress.recentLessons.filter((item) => lessonProgressKey(item) !== lessonProgressKey(recent))].slice(0, 5);
    saveProgress();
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

  function renderGradeSelection() {
    const gradeCards = data.grades.map((grade, index) => `
      <button class="grade-card" type="button" data-action="select-grade" data-value="${grade.number}">
        <span class="grade-card-top"><span class="grade-icon" aria-hidden="true">${["✦", "◈", "✧", "⌘"][index % 4]}</span><span class="grade-arrow" aria-hidden="true">↗</span></span>
        <span><h3>${gradeLabel(grade.number)}</h3><p>${grade.subjects.length} fənn · Öyrənməyə başla</p></span>
      </button>`).join("");
    return `<div class="section-heading" style="margin-top:0"><div><p class="hero-kicker">DƏRSLƏR VƏ MÖVZULAR</p><h1 class="page-title">Sinifini seç</h1><p class="page-intro">1–11-ci siniflər üzrə bütün fənlərə və dərslərə bax.</p></div></div>
      <section class="grade-grid" aria-label="Sinif seçimi">${gradeCards}</section>`;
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

  function getWorkspacePanels() {
    if (!state.workspacePanels) state.workspacePanels = { explanation: true, simulation: true, graph: true };
    return state.workspacePanels;
  }

  function getLabControls(labType) {
    if (labType === "motion-reference" || labType === "constant-velocity") {
      return [
        { key: "v0", label: "Sürət v₀", min: -5, max: 5, step: 0.5, value: 3, unit: "m/s" },
        { key: "a", label: "Təcil a", min: -2, max: 2, step: 0.2, value: 0, unit: "m/s²" },
        { key: "time", label: "Zaman t", min: 1, max: 10, step: 1, value: 5, unit: "s" }
      ];
    }
    if (labType === "acceleration") {
      return [
        { key: "v0", label: "Başlanğıc sürət v₀", min: 0, max: 10, step: 0.5, value: 2, unit: "m/s" },
        { key: "a", label: "Təcil a", min: -2, max: 2, step: 0.2, value: 1, unit: "m/s²" },
        { key: "time", label: "Zaman t", min: 1, max: 10, step: 1, value: 5, unit: "s" }
      ];
    }
    if (labType === "path-displacement") {
      return [
        { key: "x", label: "Şərqə x", min: -6, max: 6, step: 1, value: 3, unit: "m" },
        { key: "y", label: "Şimala y", min: -6, max: 6, step: 1, value: 4, unit: "m" }
      ];
    }
    if (labType === "electric-charge" || labType === "electric-field") {
      return [
        { key: "charge", label: "Yük q", min: -5, max: 5, step: 1, value: 2, unit: "nisbi vahid" },
        { key: "distance", label: "Məsafə r", min: 1, max: 8, step: 0.5, value: 3, unit: "m" }
      ];
    }
    if (labType === "function-forms") {
      return [
        { key: "a", label: "Meyil a", min: -3, max: 3, step: 0.5, value: 1, unit: "" },
        { key: "b", label: "Sərbəst hədd b", min: -5, max: 5, step: 1, value: 1, unit: "" }
      ];
    }
    if (labType === "function-properties") {
      return [
        { key: "a", label: "Əyrilik a", min: -2, max: 2, step: 0.25, value: -1, unit: "" },
        { key: "b", label: "Təpə nöqtəsi x₀", min: -3, max: 3, step: 0.5, value: 1, unit: "" },
        { key: "c", label: "Maksimum/minimum c", min: -5, max: 5, step: 1, value: 4, unit: "" }
      ];
    }
    if (labType === "polynomial") {
      return [
        { key: "a", label: "x³ əmsalı a", min: -2, max: 2, step: 0.5, value: 1, unit: "" },
        { key: "b", label: "x² əmsalı b", min: -3, max: 3, step: 1, value: 0, unit: "" },
        { key: "c", label: "x əmsalı c", min: -5, max: 5, step: 1, value: -1, unit: "" }
      ];
    }
    return [
      { key: "a", label: "x³ əmsalı a", min: -3, max: 3, step: 1, value: 2, unit: "" },
      { key: "b", label: "x² əmsalı b", min: -5, max: 5, step: 1, value: -3, unit: "" },
      { key: "c", label: "x əmsalı c", min: -5, max: 5, step: 1, value: 4, unit: "" },
      { key: "d", label: "Sərbəst hədd d", min: -8, max: 8, step: 1, value: -5, unit: "" },
      { key: "root", label: "Bölənin kökü a", min: -3, max: 3, step: 1, value: 2, unit: "" }
    ];
  }

  function getWorkspaceValues() {
    const values = {};
    app.querySelectorAll("[data-sim-param]").forEach((input) => {
      values[input.dataset.simParam] = Number(input.value);
    });
    return values;
  }

  function graphValue(config, values, x) {
    switch (config.expression) {
      case "motion":
        return values.x0 + values.v0 * x + 0.5 * values.a * x * x;
      case "velocity":
        return values.v0 + values.a * x;
      case "displacement":
        return values.y * x / (values.x || 1);
      case "quadratic":
        return values.a * (x - values.b) ** 2 + values.c;
      case "cubic":
        return values.a * x ** 3 + values.b * x ** 2 + values.c * x;
      case "division":
        return values.a * x ** 3 + values.b * x ** 2 + values.c * x + values.d;
      case "inverse-square":
        return values.charge / (x * x);
      default:
        return values.a * x + values.b;
    }
  }

  function canvasContext(canvas) {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.width < 10 || bounds.height < 10) return null;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width: bounds.width, height: bounds.height };
  }

  function drawGraph(canvas, config, labType, values) {
    const surface = canvasContext(canvas);
    if (!surface) return;
    const { context: ctx, width, height } = surface;
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue("--ink").trim() || "#20232D";
    const muted = styles.getPropertyValue("--muted").trim() || "#777987";
    const gridColor = styles.getPropertyValue("--line").trim() || "#ECE9E3";
    const pad = { left: 44, right: 12, top: 14, bottom: 34 };
    const plotWidth = width - pad.left - pad.right;
    const plotHeight = height - pad.top - pad.bottom;
    const xMin = config.xMin;
    const xMax = config.xMax;
    const yMin = config.yMin;
    const yMax = config.yMax;
    const toX = (value) => pad.left + (value - xMin) / (xMax - xMin) * plotWidth;
    const toY = (value) => pad.top + (yMax - value) / (yMax - yMin) * plotHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.font = "10px DM Sans, sans-serif";
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    for (let index = 0; index <= 8; index += 1) {
      const x = pad.left + plotWidth * index / 8;
      const y = pad.top + plotHeight * index / 8;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, height - pad.bottom);
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
    }
    const axisX = toX(Math.max(xMin, Math.min(0, xMax)));
    const axisY = toY(Math.max(yMin, Math.min(0, yMax)));
    ctx.strokeStyle = muted;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(axisX, pad.top);
    ctx.lineTo(axisX, height - pad.bottom);
    ctx.moveTo(pad.left, axisY);
    ctx.lineTo(width - pad.right, axisY);
    ctx.stroke();
    ctx.fillStyle = muted;
    ctx.textAlign = "center";
    for (let index = 0; index <= 4; index += 1) {
      const xValue = xMin + (xMax - xMin) * index / 4;
      const yValue = yMin + (yMax - yMin) * index / 4;
      ctx.fillText(Number(xValue.toFixed(1)).toString(), toX(xValue), height - pad.bottom + 14);
      ctx.textAlign = "right";
      ctx.fillText(Number(yValue.toFixed(1)).toString(), pad.left - 6, toY(yValue) + 3);
      ctx.textAlign = "center";
    }
    ctx.fillStyle = foreground;
    ctx.fillText(config.xLabel, pad.left + plotWidth / 2, height - 5);
    ctx.save();
    ctx.translate(11, pad.top + plotHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(config.yLabel, 0, 0);
    ctx.restore();
    ctx.strokeStyle = "#3B5BDB";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    let activePath = false;
    for (let index = 0; index <= 240; index += 1) {
      const x = xMin + (xMax - xMin) * index / 240;
      const y = graphValue(config, values, x);
      if (!Number.isFinite(y) || y < yMin - (yMax - yMin) * 2 || y > yMax + (yMax - yMin) * 2) {
        activePath = false;
        continue;
      }
      const screenX = toX(x);
      const screenY = toY(y);
      if (!activePath) {
        ctx.moveTo(screenX, screenY);
        activePath = true;
      } else {
        ctx.lineTo(screenX, screenY);
      }
    }
    ctx.stroke();
    if (labType === "path-displacement") {
      const startX = toX(0);
      const startY = toY(0);
      const endX = toX(values.x);
      const endY = toY(values.y);
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#2B9348";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "#F77F00";
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.fillStyle = "#2B9348";
      ctx.beginPath();
      ctx.arc(endX, endY, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSimulation(canvas, labType, values) {
    const surface = canvasContext(canvas);
    if (!surface) return;
    const { context: ctx, width, height } = surface;
    const styles = getComputedStyle(document.documentElement);
    const foreground = styles.getPropertyValue("--ink").trim() || "#20232D";
    const muted = styles.getPropertyValue("--muted").trim() || "#777987";
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = muted;
    ctx.font = "11px DM Sans, sans-serif";
    ctx.textAlign = "center";

    if (labType === "path-displacement") {
      const originX = width * 0.2;
      const originY = height * 0.75;
      const scale = Math.min(width * 0.48 / 7, height * 0.58 / 7);
      ctx.strokeStyle = muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, originY);
      ctx.lineTo(width * 0.9, originY);
      ctx.moveTo(originX, height * 0.12);
      ctx.lineTo(originX, height * 0.9);
      ctx.stroke();
      const targetX = originX + values.x * scale;
      const targetY = originY - values.y * scale;
      ctx.strokeStyle = "#F77F00";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(targetX, originY);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#2B9348";
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#3B5BDB";
      ctx.beginPath();
      ctx.arc(targetX, targetY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = foreground;
      ctx.fillText(`Yol: ${Math.abs(values.x) + Math.abs(values.y)} m · |s|: ${Math.hypot(values.x, values.y).toFixed(1)} m`, width / 2, 20);
      return;
    }

    if (labType === "electric-charge" || labType === "electric-field") {
      const centerX = width / 2;
      const centerY = height / 2 + 5;
      const charge = values.charge;
      const radius = Math.max(18, Math.min(width, height) * (0.13 + values.distance / 28));
      ctx.strokeStyle = "rgba(59,91,219,.28)";
      ctx.fillStyle = "#3B5BDB";
      for (let ring = 1; ring <= 3; ring += 1) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * ring * 0.58, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let index = 0; index < 12; index += 1) {
        const angle = index * Math.PI / 6;
        const endX = centerX + Math.cos(angle) * radius * 1.65;
        const endY = centerY + Math.sin(angle) * radius * 1.65;
        ctx.strokeStyle = "#7950F2";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(centerX + Math.cos(angle) * 13, centerY + Math.sin(angle) * 13);
        ctx.lineTo(endX, endY);
        ctx.stroke();
        const direction = charge < 0 ? 1 : -1;
        const tipX = endX + Math.cos(angle) * direction * 7;
        const tipY = endY + Math.sin(angle) * direction * 7;
        ctx.fillStyle = "#7950F2";
        ctx.beginPath();
        ctx.arc(tipX, tipY, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = charge < 0 ? "#F77F00" : "#3B5BDB";
      ctx.beginPath();
      ctx.arc(centerX, centerY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "white";
      ctx.font = "bold 15px DM Sans, sans-serif";
      ctx.fillText(charge < 0 ? "−" : "+", centerX, centerY + 5);
      ctx.fillStyle = foreground;
      ctx.font = "11px DM Sans, sans-serif";
      ctx.fillText(`q = ${charge} · r = ${values.distance} m · E ∝ q/r²`, width / 2, height - 10);
      return;
    }

    if (labType === "motion-reference" || labType === "constant-velocity" || labType === "acceleration") {
      const startX = width * 0.1;
      const endX = width * 0.9;
      const trackY = height * 0.62;
      const totalTime = Math.max(1, values.time || 1);
      const currentTime = totalTime;
      const position = values.v0 * currentTime + 0.5 * values.a * currentTime * currentTime;
      const distanceScale = Math.max(12, Math.abs(values.v0 * totalTime) + Math.abs(0.5 * values.a * totalTime * totalTime));
      const objectX = Math.max(startX + 8, Math.min(endX - 8, startX + (position / distanceScale + 1) * (endX - startX) / 2));
      ctx.strokeStyle = muted;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(startX, trackY);
      ctx.lineTo(endX, trackY);
      ctx.stroke();
      ctx.fillStyle = "#F77F00";
      ctx.beginPath();
      ctx.arc(objectX, trackY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#3B5BDB";
      ctx.fillStyle = "#3B5BDB";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(objectX, trackY - 18);
      ctx.lineTo(objectX + Math.sign(values.v0 + values.a * currentTime || 1) * 42, trackY - 18);
      ctx.stroke();
      const arrowEnd = objectX + Math.sign(values.v0 + values.a * currentTime || 1) * 42;
      ctx.beginPath();
      ctx.moveTo(arrowEnd, trackY - 18);
      ctx.lineTo(arrowEnd - Math.sign(values.v0 + values.a * currentTime || 1) * 7, trackY - 23);
      ctx.lineTo(arrowEnd - Math.sign(values.v0 + values.a * currentTime || 1) * 7, trackY - 13);
      ctx.fill();
      ctx.fillStyle = foreground;
      ctx.font = "11px DM Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`t = ${currentTime} s · x = ${position.toFixed(1)} m · v = ${(values.v0 + values.a * currentTime).toFixed(1)} m/s`, width / 2, 20);
      ctx.fillStyle = muted;
      ctx.fillText("başlanğıc", startX, trackY + 27);
      ctx.fillText("hərəkət istiqaməti", width / 2, trackY + 27);
      ctx.fillText("son", endX, trackY + 27);
      return;
    }

    const config = state.curriculumLessonData.graphConfig;
    drawGraph(canvas, config, labType, values);
    let message = "Parametrləri dəyiş və nəticəni müşahidə et";
    if (labType === "function-forms") message = `f(x) = ${values.a}x + ${values.b}`;
    if (labType === "function-properties") message = `f(x) = ${values.a}(x − ${values.b})² + ${values.c}`;
    if (labType === "polynomial") message = `P(x) = ${values.a}x³ + ${values.b}x² + ${values.c}x`;
    if (labType === "polynomial-division") message = `P(x) = ${values.a}x³ + ${values.b}x² + ${values.c}x + ${values.d} · bölən: x − ${values.root}`;
    if (labType === "motion-reference" || labType === "constant-velocity" || labType === "acceleration") {
      const position = values.v0 * values.time + 0.5 * values.a * values.time ** 2;
      message = `t = ${values.time} s · yerdəyişmə ≈ ${position.toFixed(1)} m`;
    }
    ctx.fillStyle = foreground;
    ctx.font = "11px DM Sans, sans-serif";
    ctx.fillText(message, width / 2, 20);
  }

  function refreshWorkspaceCanvases() {
    if (!state.curriculumLessonData || !state.curriculumLessonData.graphConfig) return;
    const values = getWorkspaceValues();
    const simulation = app.querySelector("[data-simulation-canvas]");
    if (simulation) drawSimulation(simulation, state.curriculumLessonData.labType, values);
    const graph = app.querySelector("[data-graph-canvas]");
    if (graph) drawGraph(graph, state.curriculumLessonData.graphConfig, state.curriculumLessonData.labType, values);
  }

  function renderWorkspacePanel(type, title, content) {
    return `<section class="workspace-panel workspace-panel-${type}" aria-labelledby="workspace-${type}-title">
      <header class="workspace-panel-header">
        <h2 id="workspace-${type}-title">${title}</h2>
        <button type="button" class="workspace-close" data-action="workspace-close" data-panel="${type}" aria-label="${title} panelini bağla">×</button>
      </header>
      <div class="workspace-panel-content">${content}</div>
    </section>`;
  }

  function renderSimulation(lessonData) {
    const controls = getLabControls(lessonData.labType);
    const controlMarkup = controls.map((control) => `<label class="workspace-control">
      <span>${escapeHtml(control.label)} <output data-sim-output="${control.key}">${control.value}${control.unit ? ` ${escapeHtml(control.unit)}` : ""}</output></span>
      <input type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" data-sim-param="${control.key}" data-sim-unit="${escapeHtml(control.unit)}">
    </label>`).join("");
    const externalLink = lessonData.simUrl
      ? `<a class="workspace-external-link" href="${escapeHtml(lessonData.simUrl)}" target="_blank" rel="noopener noreferrer">PhET simulyasiyasını aç ↗</a>`
      : "";
    return `<div class="workspace-simulation">
      <canvas class="workspace-canvas simulation-canvas" data-simulation-canvas aria-label="${escapeHtml(lessonData.title)} üçün interaktiv simulyasiya"></canvas>
      <div class="workspace-controls">${controlMarkup}</div>
      ${externalLink}
    </div>`;
  }

  function renderGraph(lessonData) {
    const config = lessonData.graphConfig;
    return `<div class="workspace-graph">
      <canvas class="workspace-canvas graph-canvas" data-graph-canvas aria-label="${escapeHtml(config.title)} qrafiki"></canvas>
      <p class="workspace-graph-caption">${escapeHtml(config.title)} · qrafik parametrlər dəyişdikcə yenilənir.</p>
    </div>`;
  }

  function renderWorkspace(lessonContent, lessonData) {
    const panels = getWorkspacePanels();
    const leftPanel = panels.explanation
      ? `<div class="workspace-left">${renderWorkspacePanel("explanation", "Mövzu izahı və test", lessonContent)}</div>`
      : "";
    const rightParts = [];
    if (panels.simulation) rightParts.push(renderWorkspacePanel("simulation", "İnteraktiv simulyasiya", renderSimulation(lessonData)));
    if (panels.simulation && panels.graph) rightParts.push('<div class="workspace-splitter workspace-splitter-horizontal" role="separator" aria-orientation="horizontal" aria-label="Simulyasiya və qrafik panellərinin ölçüsünü dəyiş" tabindex="0" data-workspace-split="horizontal"></div>');
    if (panels.graph) rightParts.push(renderWorkspacePanel("graph", "Qrafik lövhəsi", renderGraph(lessonData)));
    const rightPanel = rightParts.length
      ? `<div class="workspace-right-stack">${rightParts.join("")}</div>`
      : "";
    const verticalSplitter = panels.explanation && rightPanel
      ? '<div class="workspace-splitter workspace-splitter-vertical" role="separator" aria-orientation="vertical" aria-label="İzah və laboratoriya panellərinin ölçüsünü dəyiş" tabindex="0" data-workspace-split="vertical"></div>'
      : "";
    const classes = ["lesson-workspace"];
    if (!panels.explanation) classes.push("workspace-no-left");
    if (!panels.simulation || !panels.graph) classes.push("workspace-one-right");
    return `<div class="workspace-toolbar" role="toolbar" aria-label="Dərs panelləri">
      <span>İş sahəsi</span>
      ${!panels.explanation ? '<button type="button" data-action="workspace-open" data-panel="explanation">+ İzah</button>' : ""}
      ${!panels.simulation ? '<button type="button" data-action="workspace-open" data-panel="simulation">+ Simulyasiya</button>' : ""}
      ${!panels.graph ? '<button type="button" data-action="workspace-open" data-panel="graph">+ Qrafik</button>' : ""}
    </div>
    <div class="${classes.join(" ")}" style="--workspace-left:${workspaceLayout.left}%;--workspace-top:${workspaceLayout.top}%">
      ${leftPanel}${verticalSplitter}${rightPanel}
      ${!leftPanel && !rightPanel ? '<div class="workspace-empty">Bütün panellər bağlıdır. Yuxarıdakı düymələrdən panel əlavə et.</div>' : ""}
    </div>`;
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
    const title = lessonData ? lessonData.title : lesson.title;
    const meta = `<div class="lesson-meta">
      <span class="meta-pill">${escapeHtml(chapter.title)}</span>
      ${lessonData ? `<span class="meta-pill">⏱ ${escapeHtml(lessonData.duration)}</span><span class="meta-pill">✦ ${escapeHtml(lessonData.xp)} XP</span>` : ""}
    </div>`;
    const workspace = lessonData && lessonData.labType && lessonData.graphConfig
      ? renderWorkspace(lessonContent, lessonData)
      : lessonContent;
    return `<div class="lesson-view curriculum-workspace-page">
      ${breadcrumb([
        { label: "Dərslər", action: "go-home" },
        { label: gradeLabel(state.grade), action: "go-grade", value: String(state.grade) },
        { label: state.subject, action: "go-subject" },
        { label: chapter.title, action: "go-subject" },
        { label: lesson.title, current: true }
      ])}
      <h1 class="page-title">${escapeHtml(title)}</h1>
      ${meta}
      ${workspace}
      ${renderSimulationLink(state.grade, state.subject, `${lesson.title} ${chapter.title} ${title}`)}
      <div class="lesson-footer">
        <button class="primary-button" type="button" data-action="complete-lesson"${lessonCompleted ? " disabled" : ""}>${lessonCompleted ? "Tamamlandı" : "Dərsi tamamla"} <span aria-hidden="true">✓</span></button>
      </div>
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
        ${renderSimulationLink(grade.number, state.subject, lesson.title)}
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
    return window.STUDYHUB_PLANNER.render();
  }

  function renderLabs() {
    return window.STUDYHUB_LABS.render(progress.xp);
  }

  function renderProfile() {
    return window.STUDYHUB_PROFILE.render(progress);
  }

  function renderLeaderboard() {
    const standings = quizBank.getLeaderboard(weekKey, weeklyScore.points);
    const user = getAuthUser();
    const currentEntry = standings.find((entry) => entry.isStudent);
    if (currentEntry) currentEntry.name = user ? user.name : "Qonaq";
    return `<article class="quiz-panel leaderboard-panel">
      <div class="quiz-panel-heading"><div><p class="eyebrow">BU HƏFTƏ</p><h2>Həftəlik reytinq</h2></div><span class="leaderboard-score">${weeklyScore.points} XP</span></div>
      <ol class="leaderboard-list">${standings.map((entry) => `
        <li class="leaderboard-row${entry.isStudent ? " is-student" : ""}">
          <span class="leaderboard-rank">${entry.rank}</span>
          <span class="leaderboard-name">${escapeHtml(entry.name)}${entry.isStudent ? `<small>${user ? `${escapeHtml(gradeLabel(Number(user.grade)))} · ${user.schoolName ? `${escapeHtml(user.schoolName)} · ` : ""}${escapeHtml(user.teamName || "Ümumi komanda")}` : "Qonaq nəticəsi"}</small>` : ""}</span>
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
      <div class="quiz-heading"><div><p class="hero-kicker">${examTypeLabel(pack.examType)} · ${gradeLabel(pack.grade)} ${escapeHtml(pack.subject)}</p><h1 class="page-title">${escapeHtml(pack.title)}</h1></div></div>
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
    const pack = getQuizPack(quizSession.packId);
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
      <div class="quiz-heading"><div><p class="hero-kicker">${examTypeLabel(pack.examType)} · ${gradeLabel(pack.grade)} ${escapeHtml(pack.subject)}</p><h1 class="page-title">${escapeHtml(pack.title)}</h1><p class="page-intro">${escapeHtml(pack.description)}</p></div><span class="quiz-xp-badge">★ ${pack.xp} XP-dək</span></div>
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
    const allPacks = getQuizPacks();
    const visiblePacks = allPacks.filter((pack) =>
      (quizFilters.grade === "all" || String(pack.grade) === quizFilters.grade)
      && (quizFilters.subject === "all" || pack.subject === quizFilters.subject)
      && (quizFilters.examType === "all" || pack.examType === quizFilters.examType)
      && (quizFilters.difficulty === "all" || pack.difficulty === quizFilters.difficulty)
      && (quizFilters.status === "all" ||
        (quizFilters.status === "worked") === progress.completedQuizzes.includes(pack.id))
    );
    const availableGrades = Array.from({ length: 11 }, (item, index) => String(index + 1));
    const availableSubjects = [...new Set(allPacks.map((pack) => pack.subject))]
      .sort((first, second) => first.localeCompare(second, "az"));
    const packCards = visiblePacks.map((pack) => `<article class="quiz-pack-card">
      <div class="quiz-pack-top"><span class="quiz-category">${examTypeLabel(pack.examType)}</span><span class="quiz-xp-badge">★ ${pack.xp} XP</span></div>
      <p class="eyebrow">${gradeLabel(pack.grade)} · ${escapeHtml(pack.subject)} · ${difficultyLabel(pack.difficulty)}</p>
      <h2>${escapeHtml(pack.title)}</h2><p>${escapeHtml(pack.description)}</p><span class="teacher-experience">Müəllif: ${escapeHtml(pack.createdBy)}</span>
      <div class="quiz-pack-footer"><span>${pack.questions.length} sual · ${pack.duration} dəq · ${progress.completedQuizzes.includes(pack.id) ? "İşlənib" : "İşlənməyib"}</span><button class="secondary-button" type="button" data-action="start-quiz" data-pack-id="${escapeHtml(pack.id)}">${progress.completedQuizzes.includes(pack.id) ? "Yenidən sına" : "Sınağa başla"} →</button></div>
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
        <div class="quiz-filters" aria-label="Sınaq filtrləri">
          <label><span class="sr-only">Sinif seç</span><select data-quiz-filter="grade" aria-label="Sinif seç"><option value="all"${quizFilters.grade === "all" ? " selected" : ""}>Bütün siniflər</option>${availableGrades.map((grade) => `<option value="${grade}"${quizFilters.grade === grade ? " selected" : ""}>${gradeLabel(Number(grade))}</option>`).join("")}</select></label>
          <label><span class="sr-only">Fənn seç</span><select data-quiz-filter="subject" aria-label="Fənn seç"><option value="all"${quizFilters.subject === "all" ? " selected" : ""}>Hamısı</option>${availableSubjects.map((subject) => `<option value="${escapeHtml(subject)}"${quizFilters.subject === subject ? " selected" : ""}>${escapeHtml(subject)}</option>`).join("")}</select></label>
          <label><span class="sr-only">İmtahan növü seç</span><select data-quiz-filter="examType" aria-label="İmtahan növü seç"><option value="all"${quizFilters.examType === "all" ? " selected" : ""}>Hamısı</option><option value="buraxilis"${quizFilters.examType === "buraxilis" ? " selected" : ""}>Buraxılış imtahanı</option><option value="qebul"${quizFilters.examType === "qebul" ? " selected" : ""}>Qəbul imtahanı</option><option value="movzu"${quizFilters.examType === "movzu" ? " selected" : ""}>Mövzu sınağı</option></select></label>
          <label><span class="sr-only">Sınağın statusunu seç</span><select data-quiz-filter="status" aria-label="Sınağın statusunu seç"><option value="all"${quizFilters.status === "all" ? " selected" : ""}>Hamısı</option><option value="unworked"${quizFilters.status === "unworked" ? " selected" : ""}>İşlənməmiş</option><option value="worked"${quizFilters.status === "worked" ? " selected" : ""}>İşlənmiş</option></select></label>
          <label><span class="sr-only">Çətinlik seç</span><select data-quiz-filter="difficulty" aria-label="Çətinlik seç"><option value="all"${quizFilters.difficulty === "all" ? " selected" : ""}>Hamısı</option><option value="asan"${quizFilters.difficulty === "asan" ? " selected" : ""}>Asan</option><option value="orta"${quizFilters.difficulty === "orta" ? " selected" : ""}>Orta</option><option value="cetin"${quizFilters.difficulty === "cetin" ? " selected" : ""}>Çətin</option></select></label>
        </div>
      </div>
      ${window.STUDYHUB_ECOSYSTEM.renderTeacherQuizForm()}
      <section class="quiz-pack-grid">${packCards || '<div class="empty-state"><p>Bu filtrə uyğun sınaq tapılmadı — filtrləri sıfırla</p><button class="secondary-button" type="button" data-action="reset-quiz-filters">Filtrləri sıfırla</button></div>'}</section>
    </div>`;
  }

  function startQuiz(packId, isWeekly) {
    const pack = getQuizPack(packId);
    if (!pack || !confirmTimedQuizExit()) return;
    pushHistory();
    state = { section: "challenges", grade: null, subject: null, lesson: null };
    quizSession = {
      packId,
      isWeekly,
      isTimed: false,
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
    const pack = getQuizPack(quizSession.packId);
    if (!pack) return;
    const unanswered = quizSession.answers.filter((answer) => answer === null).length;
    if (unanswered) {
      quizSession.error = `${unanswered} sual cavabsız qalıb. Sınağı bitirmək üçün bütün sualları cavablandır.`;
      render();
      return;
    }
    const correct = quizSession.answers.reduce((total, answer, index) => total + (answer === pack.questions[index].answer ? 1 : 0), 0);
    const earnedXp = Math.round(pack.xp * correct / pack.questions.length);
    progress.bestQuizPercent = Math.max(progress.bestQuizPercent, Math.round(correct / pack.questions.length * 100));
    updateStudyStreak();
    recordActivity("quizzes");
    progress.xp += earnedXp;
    progress.completedQuizzes = [...new Set([...progress.completedQuizzes, pack.id])].slice(-500);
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
    if (state.section === "home") return renderHome();
    if (state.section === "lessons") {
      if (state.lesson !== null) return renderLesson();
      if (state.subject) return renderLessons();
      if (state.grade !== null) return renderSubjects();
      return renderGradeSelection();
    }
    if (state.section === "labs") return renderLabs();
    if (state.section === "challenges") return renderChallenges();
    if (state.section === "planner") return renderPlanner();
    if (state.section === "profile") return renderProfile();
    if (["opportunities", "teachers", "teacherLessons", "schools"].includes(state.section)) {
      return window.STUDYHUB_ECOSYSTEM.render(state.section);
    }
    return `<div class="section-heading" style="margin-top:0"><div><h1 class="page-title">${sections[state.section]}</h1><p class="page-intro">${sectionDescriptions[state.section]}</p></div></div><section class="content-grid">${sectionCards(state.section)}</section>`;
  }

  function render() {
    app.innerHTML = `${renderRouteControls()}${renderSection()}`;
    decorateLabCards();
    refreshWorkspaceCanvases();
    if (state.section === "profile") window.STUDYHUB_PROFILE.initCharts(progress);
    if (state.section === "labs") {
      window.STUDYHUB_LABS.initialize(() => {
        updateStudyStreak();
        recordActivity("labs");
        progress.xp += 20;
        saveProgress();
        const totalXp = document.getElementById("labs-total-xp");
        if (totalXp) totalXp.textContent = String(progress.xp);
      });
      if (state.labSubject) {
        const subjectFilter = app.querySelector("#lab-subject-filter");
        const gradeFilter = app.querySelector("#lab-grade-filter");
        const searchFilter = app.querySelector("#lab-search-filter");
        if (subjectFilter) subjectFilter.value = state.labSubject;
        if (gradeFilter && [...gradeFilter.options].some((option) => option.value === String(state.labGrade))) {
          gradeFilter.value = String(state.labGrade);
        }
        if (searchFilter && state.graphSearch) searchFilter.value = "qrafik";
        const filter = subjectFilter || gradeFilter || searchFilter;
        if (filter) filter.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (state.simulationId) window.STUDYHUB_LABS.focusSimulation(state.simulationId);
    } else {
      window.STUDYHUB_LABS.initialize(null);
    }
    document.querySelectorAll(".nav-link").forEach((link) => {
      const active = link.dataset.section === state.section;
      if (link.dataset.section === "teachers") link.textContent = getAuthUser() && getAuthUser().role === "teacher"
        ? "Şagirdlər"
        : "Müəllimlər";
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

  function openMentor() {
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    document.getElementById("chat-input").focus();
  }

  function openRecentLesson(index) {
    const lesson = progress.recentLessons[index];
    if (!lesson) return;
    const nextState = {
      section: "lessons",
      grade: Number(lesson.grade),
      subject: lesson.subject,
      lesson: lesson.kind === "basic" ? lesson.index : lesson.lessonCode,
      ...(lesson.kind === "curriculum" ? {
        chapterId: lesson.chapterId,
        curriculumLesson: findCurriculumLesson(getCurriculum(Number(lesson.grade), lesson.subject) || [], lesson.chapterId, lesson.lessonCode),
        curriculumLessonData: null,
        loadingLesson: false,
        lessonLoadError: null,
        workspacePanels: { explanation: true, simulation: true, graph: true }
      } : {})
    };
    if (lesson.kind === "curriculum" && !nextState.curriculumLesson) return;
    lessonCompleted = false;
    if (!openRoute(nextState)) return;
    if (lesson.kind === "curriculum" && nextState.curriculumLesson.file) {
      state.loadingLesson = true;
      render();
      loadCurriculumLesson(state.curriculumLesson);
    }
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
      case "reset-quiz-filters":
        quizFilters = { grade: "all", subject: "all", examType: "all", status: "all", difficulty: "all" };
        render();
        break;
      case "exit-quiz":
      case "route-back":
      case "route-close":
        goBack();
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
          const pack = getQuizPack(quizSession.packId);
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
      case "replan-goal":
        window.STUDYHUB_PLANNER.replanGoal(actionButton.dataset.goalId);
        render();
        break;
      case "delete-goal":
        window.STUDYHUB_PLANNER.deleteGoal(actionButton.dataset.goalId);
        render();
        break;
      case "delete-teacher-lesson":
        window.STUDYHUB_PLANNER.deleteTeacherLesson(actionButton.dataset.lessonId);
        render();
        break;
      case "remove-portfolio":
        window.STUDYHUB_PROFILE.removePortfolioItem(Number(actionButton.dataset.index));
        render();
        break;
      case "select-grade":
        persistSelectedGrade(Number(value));
        openRoute({ section: "lessons", grade: Number(value), subject: null, lesson: null });
        lessonCompleted = false;
        break;
      case "select-subject": {
        const user = getAuthUser();
        openRoute({
          section: "lessons",
          grade: state.section === "home" && user && user.role === "student" ? Number(user.grade) : state.grade,
          subject: value,
          lesson: null,
          chapterId: null,
          curriculumLesson: null,
          curriculumLessonData: null
        });
        break;
      }
      case "select-lesson": {
        const index = Number(value);
        const lesson = ((data.lessons[String(state.grade)] || {})[state.subject] || [])[index];
        if (!lesson) break;
        const nextState = { ...state, lesson: index, chapterId: null, curriculumLesson: null, curriculumLessonData: null };
        lessonCompleted = false;
        if (!openRoute(nextState)) break;
        rememberLesson({ kind: "basic", grade: state.grade, subject: state.subject, index, title: lesson.title });
        app.focus();
        break;
      }
      case "open-related-simulation": {
        const simulationId = actionButton.dataset.simulationId;
        openRoute({ section: "labs", grade: null, subject: null, lesson: null, simulationId });
        break;
      }
      case "focus-simulation":
        openRoute({ ...state, simulationId: actionButton.dataset.simulationId });
        break;
      case "go-home":
        lessonCompleted = false;
        setSection("lessons");
        break;
      case "browse-grade-lessons": {
        const user = getAuthUser();
        if (user && user.role === "student" && Number(user.grade) >= 1 && Number(user.grade) <= 11) {
          persistSelectedGrade(Number(user.grade));
          openRoute({ section: "lessons", grade: Number(user.grade), subject: null, lesson: null });
        } else if (!user || user.role !== "teacher") {
          const grade = readSelectedGrade();
          if (grade) openRoute({ section: "lessons", grade, subject: null, lesson: null });
          else setSection("lessons");
        } else {
          setSection("lessons");
        }
        break;
      }
      case "go-grade":
        persistSelectedGrade(Number(value));
        openRoute({ section: "lessons", grade: Number(value), subject: null, lesson: null });
        lessonCompleted = false;
        break;
      case "go-subject":
        openRoute({ ...state, lesson: null, chapterId: null, curriculumLesson: null, curriculumLessonData: null, loadingLesson: false, lessonLoadError: null });
        lessonCompleted = false;
        break;
      case "select-curriculum-lesson": {
        const curriculum = getCurriculum(state.grade, state.subject);
        const curriculumLesson = curriculum && findCurriculumLesson(curriculum, actionButton.dataset.chapterId, actionButton.dataset.lessonCode);
        if (!curriculumLesson) break;
        const nextState = {
          ...state,
          lesson: curriculumLesson.code,
          chapterId: actionButton.dataset.chapterId,
          curriculumLesson,
          curriculumLessonData: null,
          workspacePanels: { explanation: true, simulation: true, graph: true },
          loadingLesson: Boolean(curriculumLesson.file),
          lessonLoadError: null
        };
        lessonCompleted = false;
        if (!openRoute(nextState)) break;
        rememberLesson({
          kind: "curriculum",
          grade: state.grade,
          subject: state.subject,
          chapterId: state.chapterId,
          lessonCode: curriculumLesson.code,
          title: curriculumLesson.title
        });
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
      case "workspace-close":
      case "workspace-open": {
        const panel = actionButton.dataset.panel;
        if (["explanation", "simulation", "graph"].includes(panel)) {
          const panels = getWorkspacePanels();
          panels[panel] = actionButton.dataset.action === "workspace-open";
          render();
        }
        break;
      }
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
        if (progress.recentLessons.length) openRecentLesson(0);
        else {
          const user = getAuthUser();
          if (user && user.role === "student") openRoute({ section: "lessons", grade: Number(user.grade), subject: null, lesson: null });
          else setSection("lessons");
        }
        break;
      case "continue-recent":
        openRecentLesson(Number(actionButton.dataset.index));
        break;
      case "open-graph-tool":
        if (openRoute({ section: "labs", grade: null, subject: null, lesson: null, labSubject: "Riyaziyyat", graphSearch: true })) {
          const search = app.querySelector("#lab-search-filter");
          if (search) search.dispatchEvent(new Event("input", { bubbles: true }));
        }
        break;
      case "open-planner":
        setSection("planner");
        break;
      case "complete-lesson":
        if (!lessonCompleted) {
          const lessonKey = state.curriculumLesson
            ? lessonProgressKey({ kind: "curriculum", grade: state.grade, subject: state.subject, chapterId: state.chapterId, lessonCode: state.curriculumLesson.code })
            : lessonProgressKey({ kind: "basic", grade: state.grade, subject: state.subject, index: state.lesson });
          if (!progress.completedLessons.includes(lessonKey)) progress.completedLessons.push(lessonKey);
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
    if (target.matches("[data-planner-task]")) {
      const result = window.STUDYHUB_PLANNER.toggleTask(target.dataset.goalId, target.dataset.taskId, target.checked);
      if (result.changed && result.completed) {
        updateStudyStreak();
        recordActivity("tasks");
        saveProgress();
      }
      render();
      return;
    }
    if (target.matches("[data-quiz-answer]") && quizSession && !quizSession.result) {
      const questionIndex = Number(target.dataset.questionIndex);
      const pack = getQuizPack(quizSession.packId);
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
      if (["grade", "subject", "examType", "status", "difficulty"].includes(filter)) {
        quizFilters[filter] = target.value;
        render();
      }
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.matches("[data-sim-param]")) {
      const output = app.querySelector(`[data-sim-output="${event.target.dataset.simParam}"]`);
      if (output) output.textContent = `${event.target.value}${event.target.dataset.simUnit ? ` ${event.target.dataset.simUnit}` : ""}`;
      refreshWorkspaceCanvases();
      return;
    }
    if (!event.target.matches("[data-planner-reflection]")) return;
    const saved = window.STUDYHUB_PLANNER.saveReflection(event.target.value);
    const status = document.getElementById("planner-reflection-status");
    if (status) {
      status.textContent = saved ? "Qeyd yadda saxlanıb." : "Qeydi yadda saxlamaq mümkün olmadı.";
      status.setAttribute("role", saved ? "status" : "alert");
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "planner-goal-form") {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.target).entries());
      const added = window.STUDYHUB_PLANNER.addGoal(values);
      render();
      if (!added) {
        Object.keys(values).forEach((key) => {
          const field = app.querySelector(`[name="${key}"]`);
          if (field) field.value = values[key];
        });
      }
      return;
    }
    if (event.target.id === "teacher-lesson-form") {
      event.preventDefault();
      const added = window.STUDYHUB_PLANNER.addTeacherLesson(Object.fromEntries(new FormData(event.target).entries()));
      render();
      if (!added) showNotice("Dərsi cədvələ əlavə etmək mümkün olmadı. Daxil etdiyin məlumatları yoxla.");
      return;
    }
    if (event.target.id === "profile-edit-form") {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.target).entries());
      const result = window.STUDYHUB_PROFILE.save(values);
      render();
      const status = app.querySelector("#profile-save-status");
      if (status) {
        status.textContent = result.message;
        status.setAttribute("role", result.ok ? "status" : "alert");
      }
      return;
    }
    if (event.target.id === "teacher-profile-edit-form") {
      event.preventDefault();
      const result = window.STUDYHUB_PROFILE.saveTeacher(Object.fromEntries(new FormData(event.target).entries()));
      render();
      const status = app.querySelector("#profile-save-status");
      if (status) {
        status.textContent = result.message;
        status.setAttribute("role", result.ok ? "status" : "alert");
      }
      return;
    }
    if (event.target.id === "teacher-portfolio-form") {
      event.preventDefault();
      const result = window.STUDYHUB_PROFILE.addPortfolioItem(Object.fromEntries(new FormData(event.target).entries()));
      render();
      if (!result.ok) showNotice(result.message);
      return;
    }
    if (event.target.matches("[data-portfolio-edit]")) {
      event.preventDefault();
      const result = window.STUDYHUB_PROFILE.updatePortfolioItem(
        Number(event.target.dataset.portfolioEdit),
        Object.fromEntries(new FormData(event.target).entries())
      );
      render();
      if (!result.ok) showNotice(result.message);
    }
  });

  document.addEventListener("studyhub:ecosystem-updated", render);
  document.addEventListener("studyhub:auth-updated", () => {
    const user = getAuthUser();
    if (user && user.role === "student") persistSelectedGrade(Number(user.grade));
    render();
  });
  document.addEventListener("studyhub:cloud-sync-status", (event) => {
    const status = app.querySelector("#profile-save-status");
    if (status) {
      status.textContent = event.detail.message;
      status.setAttribute("role", event.detail.ok ? "status" : "alert");
    } else if (!event.detail.ok) {
      showNotice(event.detail.message);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMentor();
      nav.classList.remove("nav-open");
      document.querySelector(".mobile-menu-button").setAttribute("aria-expanded", "false");
    }
    if (event.target.matches("[data-workspace-split]") && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      if (event.target.dataset.workspaceSplit === "vertical") {
        workspaceLayout.left = Math.max(28, Math.min(68, workspaceLayout.left + direction * 3));
        app.querySelector(".lesson-workspace").style.setProperty("--workspace-left", `${workspaceLayout.left}%`);
      } else {
        workspaceLayout.top = Math.max(25, Math.min(75, workspaceLayout.top + direction * 3));
        app.querySelector(".lesson-workspace").style.setProperty("--workspace-top", `${workspaceLayout.top}%`);
      }
    }
  });

  let activeWorkspaceSplitter = null;
  document.addEventListener("pointerdown", (event) => {
    const splitter = event.target.closest("[data-workspace-split]");
    if (!splitter || window.matchMedia("(max-width: 760px)").matches) return;
    activeWorkspaceSplitter = splitter;
    splitter.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  document.addEventListener("pointermove", (event) => {
    if (!activeWorkspaceSplitter) return;
    const workspace = activeWorkspaceSplitter.closest(".lesson-workspace");
    if (!workspace) return;
    const bounds = activeWorkspaceSplitter.dataset.workspaceSplit === "vertical"
      ? workspace.getBoundingClientRect()
      : workspace.querySelector(".workspace-right-stack").getBoundingClientRect();
    if (activeWorkspaceSplitter.dataset.workspaceSplit === "vertical") {
      workspaceLayout.left = Math.max(28, Math.min(68, (event.clientX - bounds.left) / bounds.width * 100));
      workspace.style.setProperty("--workspace-left", `${workspaceLayout.left}%`);
    } else {
      workspaceLayout.top = Math.max(25, Math.min(75, (event.clientY - bounds.top) / bounds.height * 100));
      workspace.style.setProperty("--workspace-top", `${workspaceLayout.top}%`);
    }
    refreshWorkspaceCanvases();
  });

  document.addEventListener("pointerup", () => {
    activeWorkspaceSplitter = null;
  });
  document.addEventListener("pointercancel", () => {
    activeWorkspaceSplitter = null;
  });
  window.addEventListener("resize", refreshWorkspaceCanvases);

  function updateConnection() {
    const online = navigator.onLine;
    const status = document.getElementById("connection-status");
    status.classList.toggle("offline", !online);
    document.getElementById("connection-label").textContent = online ? "Onlayn" : "Oflayn";
    status.setAttribute("aria-label", online ? "İnternet bağlantısı aktivdir" : "İnternet bağlantısı yoxdur");
  }

  function registerServiceWorker() {
    const status = document.getElementById("offline-cache-status");
    if (!("serviceWorker" in navigator)) {
      status.textContent = "Oflayn keş bu brauzerdə dəstəklənmir.";
      return;
    }
    if (location.protocol === "file:" || !window.isSecureContext) {
      status.textContent = "Oflayn keş üçün HTTPS və ya localhost tələb olunur.";
      return;
    }
    navigator.serviceWorker.register("./sw.js").then((registration) => {
      const worker = registration.installing || registration.waiting || registration.active;
      if (!worker) {
        status.textContent = "Oflayn keş qeydiyyata alındı.";
        return;
      }
      const updateStatus = () => {
        if (worker.state === "activated") status.textContent = "Oflayn keş aktivdir.";
        if (worker.state === "redundant") {
          status.textContent = registration.active && registration.active.state === "activated"
            ? "Oflayn keş aktivdir."
            : "Oflayn keş aktivləşmədi; səhifəni yenilə.";
        }
      };
      updateStatus();
      worker.addEventListener("statechange", updateStatus);
    }).catch((error) => {
      status.textContent = "Oflayn keş qeydiyyatı uğursuz oldu.";
      console.error("Service Worker qeydiyyatı uğursuz oldu.", error);
    });
  }

  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);
  updateConnection();
  render();
  registerServiceWorker();
})();