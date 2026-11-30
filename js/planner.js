(() => {
  const storageKey = "studyhub-planner";
  const teacherStorageKey = "studyhub-teacher-planner";
  const subjects = ["Riyaziyyat", "Fizika", "Azərbaycan dili", "İngilis dili", "Kimya", "Biologiya", "Digər"];
  const weekdays = ["Bazar ertəsi", "Çərşənbə axşamı", "Çərşənbə", "Cümə axşamı", "Cümə", "Şənbə", "Bazar"];
  let state = { goals: [], reflections: {} };
  let teacherLessons = [];
  let teacherLessonsByUser = {};
  let teacherLessonsOwnerId = "";
  let storageMessage = "";
  let feedback = "";

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    state.goals = Array.isArray(saved.goals) ? saved.goals.filter((goal) =>
      goal && typeof goal.id === "string" && typeof goal.title === "string" && Array.isArray(goal.tasks)
    ) : [];
    state.reflections = saved.reflections && typeof saved.reflections === "object" && !Array.isArray(saved.reflections)
      ? saved.reflections
      : {};
  } catch (error) {
    storageMessage = "Planlayıcı məlumatlarını oxumaq mümkün olmadı.";
    console.error(storageMessage, error);
  }
  try {
    const savedLessons = JSON.parse(localStorage.getItem(teacherStorageKey) || "{}");
    teacherLessonsByUser = savedLessons && typeof savedLessons === "object" && !Array.isArray(savedLessons)
      ? savedLessons
      : {};
  } catch (error) {
    storageMessage = "Müəllim dərs cədvəlini oxumaq mümkün olmadı.";
    console.error(storageMessage, error);
  }

  function dateKey(date) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
  }

  function todayKey() {
    return dateKey(new Date());
  }

  function addDays(value, days) {
    const date = new Date(`${value}T12:00:00`);
    date.setDate(date.getDate() + days);
    return dateKey(date);
  }

  function formatDate(value) {
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat("az", { day: "numeric", month: "long", year: "numeric" }).format(date);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageMessage = "";
      return true;
    } catch (error) {
      storageMessage = "Planlayıcı dəyişikliklərini yadda saxlamaq mümkün olmadı.";
      console.error(storageMessage, error);
      return false;
    }
  }

  function getProgress(goal) {
    const completed = goal.tasks.filter((task) => task.completed).length;
    return { completed, total: goal.tasks.length, percent: goal.tasks.length ? Math.round(completed / goal.tasks.length * 100) : 0 };
  }

  function renderTask(task, goal) {
    const overdue = !task.completed && task.plannedDate < todayKey();
    return `<li class="planner-task${task.completed ? " is-complete" : ""}${overdue ? " is-overdue" : ""}">
      <label class="planner-task-label">
        <input type="checkbox" data-planner-task data-goal-id="${escapeHtml(goal.id)}" data-task-id="${escapeHtml(task.id)}"${task.completed ? " checked" : ""}>
        <span class="planner-task-copy"><strong>${escapeHtml(task.title)}</strong><small>${overdue ? "Gecikib · " : "Plan: "}${escapeHtml(formatDate(task.plannedDate))}</small></span>
      </label>
      <span class="planner-task-status">${task.completed ? "Tamamlandı" : overdue ? "Gecikib" : "Qalıb"}</span>
    </li>`;
  }

  function renderGoal(goal) {
    const today = todayKey();
    const progress = getProgress(goal);
    const overdueCount = goal.tasks.filter((task) => !task.completed && task.plannedDate < today).length;
    const frequencyLabel = goal.frequency === "weekly" ? "Həftəlik" : "Gündəlik";
    return `<article class="planner-goal-card">
      <div class="planner-goal-heading">
        <div><p class="eyebrow">${escapeHtml(goal.subject)} · ${frequencyLabel}</p><h2>${escapeHtml(goal.title)}</h2><p class="planner-goal-deadline">Son tarix: ${escapeHtml(formatDate(goal.dueDate))}</p></div>
        <button class="planner-delete-button" type="button" data-action="delete-goal" data-goal-id="${escapeHtml(goal.id)}" aria-label="${escapeHtml(goal.title)} hədəfini sil">×</button>
      </div>
      <div class="planner-progress-copy"><strong>${progress.percent}%</strong><span>${progress.completed} / ${progress.total} tapşırıq tamamlandı</span></div>
      <div class="planner-progress-track" role="progressbar" aria-label="${escapeHtml(goal.title)} icra faizi" aria-valuenow="${progress.percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress.percent}%"></span></div>
      ${overdueCount ? `<p class="planner-overdue-note">${overdueCount} tapşırıq gecikib. Yenidən planlamağı nəzərdən keçir.</p>` : ""}
      <ul class="planner-task-list">${goal.tasks.map((task) => renderTask(task, goal)).join("")}</ul>
      ${progress.completed < progress.total ? `<button class="secondary-button planner-replan-button" type="button" data-action="replan-goal" data-goal-id="${escapeHtml(goal.id)}">Qalan tapşırıqları yenidən planla ↻</button>` : '<p class="planner-goal-complete">Hədəf tamamlandı. Əla işdir!</p>'}
    </article>`;
  }

  function render() {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (user && user.role === "teacher") return renderTeacherPlanner(user);
    const today = todayKey();
    const goalMarkup = state.goals.length
      ? `<section class="planner-goal-list" aria-label="Məqsədlər">${state.goals.map(renderGoal).join("")}</section>`
      : '<div class="planner-empty-state"><strong>Hələ hədəfin yoxdur</strong><p>Kiçik və ölçülə bilən bir hədəf əlavə edərək başla.</p></div>';
    const currentReflection = typeof state.reflections[today] === "string" ? state.reflections[today] : "";
    const notice = storageMessage
      ? `<p class="planner-message is-error" role="alert">${escapeHtml(storageMessage)}</p>`
      : feedback ? `<p class="planner-message" role="status">${escapeHtml(feedback)}</p>` : "";
    return `<div class="planner-page">
      <div class="section-heading planner-section-heading" style="margin-top:0"><div><p class="hero-kicker">PLANLA · İCRA ET · DƏYƏRLƏNDİR</p><h1 class="page-title">Planlayıcı</h1><p class="page-intro">Hədəflərini kiçik addımlara böl, irəliləyişini izlə və öz öyrənməni qiymətləndir.</p></div></div>
      ${notice}
      <section class="planner-layout">
        <article class="planner-form-card">
          <div class="planner-card-heading"><span class="planner-card-icon">＋</span><div><p class="eyebrow">ÖZÜNƏ-MENTORLUQ</p><h2>Yeni hədəf</h2></div></div>
          <form id="planner-goal-form" class="planner-goal-form">
            <label>Hədəfin adı<input name="title" type="text" maxlength="90" placeholder="Məsələn, funksiyaları təkrar et" required></label>
            <div class="planner-form-row">
              <label>Fənn<select name="subject" required>${subjects.map((subject) => `<option value="${escapeHtml(subject)}">${escapeHtml(subject)}</option>`).join("")}</select></label>
              <label>Son tarix<input name="dueDate" type="date" min="${today}" value="${addDays(today, 7)}" required></label>
            </div>
            <label>Alt-tapşırıqların tezliyi<select name="frequency"><option value="daily">Gündəlik</option><option value="weekly">Həftəlik</option></select></label>
            <label>Alt-tapşırıqlar <span class="planner-field-hint">(hər sətrə bir tapşırıq)</span><textarea name="tasks" rows="4" maxlength="800" placeholder="Mövzunu oxu&#10;5 məsələ həll et&#10;Özünü yoxla" required></textarea></label>
            <button class="primary-button" type="submit">Hədəf əlavə et <span aria-hidden="true">→</span></button>
          </form>
        </article>
        <article class="planner-reflection-card">
          <div class="planner-card-heading"><span class="planner-card-icon reflection-icon">✦</span><div><p class="eyebrow">GÜNÜN SONUNDA</p><h2>Özünü qiymətləndir</h2></div></div>
          <p>Bu gün nə öyrəndin? Nə yaxşı alındı və sabah nəyi fərqli edəcəksən?</p>
          <label class="sr-only" for="planner-reflection">Gündəlik özünüqiymətləndirmə qeydi</label>
          <textarea id="planner-reflection" data-planner-reflection rows="7" maxlength="1200" placeholder="Bu günkü qeydin...">${escapeHtml(currentReflection)}</textarea>
          <p class="planner-reflection-status" id="planner-reflection-status" role="status">${currentReflection ? "Qeyd yadda saxlanıb." : "Yazdıqca avtomatik yadda saxlanır."}</p>
        </article>
      </section>
      <div class="planner-list-heading"><div><p class="eyebrow">İRƏLİLƏYİŞİN</p><h2>Hədəflərim <span>${state.goals.length}</span></h2></div></div>
      ${goalMarkup}
    </div>`;
  }

  function renderTeacherPlanner(user) {
    loadTeacherLessons(user.id);
    const lessons = teacherLessons.map((lesson) => `<article class="planner-goal-card teacher-lesson-card">
      <div class="planner-goal-heading"><div><p class="eyebrow">${escapeHtml(lesson.subject)} · ${escapeHtml(lesson.format)}</p><h2>${escapeHtml(lesson.studentName)}</h2><p class="planner-goal-deadline">${escapeHtml(lesson.weekday)} · ${escapeHtml(lesson.time)}</p></div><button class="planner-delete-button" type="button" data-action="delete-teacher-lesson" data-lesson-id="${escapeHtml(lesson.id)}" aria-label="${escapeHtml(lesson.studentName)} dərsini sil">×</button></div>
    </article>`).join("");
    return `<div class="planner-page teacher-planner-page">
      <div class="section-heading planner-section-heading" style="margin-top:0"><div><p class="hero-kicker">DƏRSLƏRİNİ PLANLA · TƏLƏBƏLƏRİNİ İZLƏ</p><h1 class="page-title">Dərs Cədvəli və Tələbələrim</h1><p class="page-intro">${escapeHtml(user.name)} üçün şəxsi dərs cədvəli və tələbə siyahısı.</p></div></div>
      ${storageMessage ? `<p class="planner-message is-error" role="alert">${escapeHtml(storageMessage)}</p>` : ""}
      <section class="planner-layout">
        <article class="planner-form-card">
          <div class="planner-card-heading"><span class="planner-card-icon">＋</span><div><p class="eyebrow">TƏLƏBƏ VƏ DƏRS</p><h2>Cədvələ dərs əlavə et</h2></div></div>
          <form id="teacher-lesson-form" class="planner-goal-form">
            <label>Tələbənin adı<input name="studentName" type="text" maxlength="90" required></label>
            <div class="planner-form-row">
              <label>Fənn<select name="subject" required>${(user.subjects.length ? user.subjects : subjects).map((subject) => `<option>${escapeHtml(subject)}</option>`).join("")}</select></label>
              <label>Həftənin günü<select name="weekday" required>${weekdays.map((weekday) => `<option>${escapeHtml(weekday)}</option>`).join("")}</select></label>
            </div>
            <div class="planner-form-row">
              <label>Saat<input name="time" type="time" required></label>
              <label>Format<select name="format"><option>Onlayn</option><option>Əyani</option><option>Hər ikisi</option></select></label>
            </div>
            <button class="primary-button" type="submit">Dərsi cədvələ əlavə et</button>
          </form>
        </article>
        <article class="planner-reflection-card teacher-student-summary">
          <div class="planner-card-heading"><span class="planner-card-icon reflection-icon">◎</span><div><p class="eyebrow">TƏLƏBƏLƏRİM</p><h2>${teacherLessons.length} dərs cədvəldə</h2></div></div>
          <p>Şagirdlər və dərs vaxtları bu brauzerdə saxlanılır. Cədvələ dərs əlavə etdikcə tələbə siyahın burada görünəcək.</p>
        </article>
      </section>
      <div class="planner-list-heading"><div><p class="eyebrow">HƏFTƏLİK CƏDVƏL</p><h2>Dərslərim <span>${teacherLessons.length}</span></h2></div></div>
      ${lessons ? `<section class="planner-goal-list" aria-label="Müəllim dərs cədvəli">${lessons}</section>` : '<div class="planner-empty-state"><strong>Cədvəldə dərs yoxdur</strong><p>İlk tələbəni və dərs vaxtını əlavə et.</p></div>'}
    </div>`;
  }

  function addTeacherLesson(values) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (user && user.role === "teacher") loadTeacherLessons(user.id);
    const studentName = String(values.studentName || "").trim();
    const subject = String(values.subject || "").trim();
    const weekday = String(values.weekday || "").trim();
    const time = String(values.time || "");
    const format = String(values.format || "");
    if (!user || user.role !== "teacher" || studentName.length < 2 || !subject || !weekdays.includes(weekday) ||
        !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) || !["Onlayn", "Əyani", "Hər ikisi"].includes(format)) {
      feedback = "Tələbə adı, fənn, dərs günü, saat və formatı yoxla.";
      return false;
    }
    const previous = teacherLessons;
    teacherLessons = [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, studentName, subject, weekday, time, format }, ...teacherLessons];
    if (persistTeacherLessons()) {
      storageMessage = "";
      feedback = "Dərs cədvələ əlavə edildi.";
      return true;
    }
    teacherLessons = previous;
    storageMessage = "Dərs cədvəlini yadda saxlamaq mümkün olmadı.";
    return false;
  }

  function deleteTeacherLesson(lessonId) {
    const user = window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
    if (!user || user.role !== "teacher") return false;
    loadTeacherLessons(user.id);
    const previous = teacherLessons;
    teacherLessons = teacherLessons.filter((lesson) => lesson.id !== lessonId);
    if (teacherLessons.length === previous.length) return false;
    if (persistTeacherLessons()) {
      storageMessage = "";
      feedback = "Dərs cədvəldən silindi.";
      return true;
    }
    teacherLessons = previous;
    storageMessage = "Dərs cədvəlini yeniləmək mümkün olmadı.";
    return false;
  }

  function loadTeacherLessons(userId) {
    if (teacherLessonsOwnerId === userId) return;
    teacherLessonsOwnerId = userId;
    const saved = teacherLessonsByUser[userId];
    teacherLessons = Array.isArray(saved) ? saved.filter((lesson) =>
      lesson && typeof lesson.id === "string" && typeof lesson.studentName === "string" &&
      typeof lesson.subject === "string" && typeof lesson.weekday === "string" && typeof lesson.time === "string"
    ) : [];
  }

  function persistTeacherLessons() {
    if (!teacherLessonsOwnerId) return false;
    const next = { ...teacherLessonsByUser, [teacherLessonsOwnerId]: teacherLessons };
    try {
      localStorage.setItem(teacherStorageKey, JSON.stringify(next));
      teacherLessonsByUser = next;
      return true;
    } catch (error) {
      console.error("Müəllim dərs cədvəlini yadda saxlamaq mümkün olmadı.", error);
      return false;
    }
  }

  function addGoal(values) {
    const today = todayKey();
    const title = String(values.title || "").trim();
    const subject = String(values.subject || "").trim();
    const dueDate = String(values.dueDate || "");
    const frequency = values.frequency === "weekly" ? "weekly" : "daily";
    const tasks = String(values.tasks || "").split(/\r?\n/).map((task) => task.trim()).filter(Boolean);
    if (!title || !subjects.includes(subject) || !dueDate || dueDate < today || !tasks.length) {
      feedback = "Hədəfin adını, fənni, gələcək son tarixi və ən azı bir alt-tapşırığı daxil et.";
      return false;
    }
    const interval = frequency === "weekly" ? 7 : 1;
    const goal = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      subject,
      dueDate,
      frequency,
      createdAt: today,
      tasks: tasks.map((task, index) => ({
        id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
        title: task,
        plannedDate: addDays(today, Math.min(index * interval, Math.max(0, Math.round((new Date(`${dueDate}T12:00:00`) - new Date(`${today}T12:00:00`)) / 86400000)))),
        completed: false,
        completedAt: null
      }))
    };
    const previous = JSON.stringify(state);
    state.goals.unshift(goal);
    feedback = "Yeni hədəf əlavə edildi.";
    if (!persist()) {
      state = JSON.parse(previous);
      return false;
    }
    return true;
  }

  function toggleTask(goalId, taskId, completed) {
    const goal = state.goals.find((item) => item.id === goalId);
    const task = goal && goal.tasks.find((item) => item.id === taskId);
    if (!task || task.completed === completed) return { changed: false, completed: false };
    const previous = JSON.stringify(state);
    task.completed = completed;
    task.completedAt = completed ? todayKey() : null;
    if (!persist()) {
      state = JSON.parse(previous);
      return { changed: false, completed: false };
    }
    feedback = completed ? "Tapşırıq tamamlandı." : "Tapşırıq yenidən açıldı.";
    return { changed: true, completed };
  }

  function replanGoal(goalId) {
    const today = todayKey();
    const goal = state.goals.find((item) => item.id === goalId);
    if (!goal) return false;
    const pending = goal.tasks.filter((task) => !task.completed);
    if (!pending.length) return false;
    const previous = JSON.stringify(state);
    const interval = goal.frequency === "weekly" ? 7 : 1;
    pending.forEach((task, index) => {
      task.plannedDate = addDays(today, (index + 1) * interval);
    });
    const lastDate = pending[pending.length - 1].plannedDate;
    if (lastDate > goal.dueDate) goal.dueDate = lastDate;
    feedback = `${pending.length} qalan tapşırıq yenidən planlandı.`;
    if (!persist()) {
      state = JSON.parse(previous);
      return false;
    }
    return true;
  }

  function deleteGoal(goalId) {
    const index = state.goals.findIndex((goal) => goal.id === goalId);
    if (index < 0) return false;
    const previous = JSON.stringify(state);
    state.goals.splice(index, 1);
    feedback = "Hədəf silindi.";
    if (!persist()) {
      state = JSON.parse(previous);
      return false;
    }
    return true;
  }

  function saveReflection(value) {
    state.reflections[todayKey()] = String(value).slice(0, 1200);
    const keys = Object.keys(state.reflections).sort();
    keys.slice(0, Math.max(0, keys.length - 90)).forEach((key) => delete state.reflections[key]);
    return persist();
  }

  window.STUDYHUB_PLANNER = { render, addGoal, toggleTask, replanGoal, deleteGoal, saveReflection, addTeacherLesson, deleteTeacherLesson };
})();
