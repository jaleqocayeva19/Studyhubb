(() => {
  const storageKey = "studyhub-labs";
  const externalTools = [
    { id: "desmos-functions", provider: "Desmos", subject: "Riyaziyyat", topic: "Funksiyalar və qrafiklər", description: "Funksiyaların qrafiklərini qur, parametrləri dəyiş və nəticəni dərhal müşahidə et.", url: "https://www.desmos.com/calculator", icon: "∿", color: "#3B5BDB" },
    { id: "geogebra-functions", provider: "GeoGebra", subject: "Riyaziyyat", topic: "Funksiyalar və həndəsə", description: "Funksiya qrafiklərini və həndəsi quruluşları interaktiv şəkildə araşdır.", url: "https://www.geogebra.org/graphing", icon: "△", color: "#2B9348" },
    { id: "phet-moving-man", provider: "PhET · Hərəkətli adam", subject: "Fizika", topic: "Kinematika", description: "Mövqe, sürət və təcil qrafiklərini dəyişərək düzxətli hərəkəti öyrən.", url: "https://phet.colorado.edu/en/simulations/moving-man", icon: "↗", color: "#F77F00" },
    { id: "phet-charges-fields", provider: "PhET · Yüklər və sahələr", subject: "Fizika", topic: "Elektromaqnit sahəsi", description: "Elektrik yüklərinin yaratdığı sahəni və sahə xətlərini vizuallaşdır.", url: "https://phet.colorado.edu/en/simulations/charges-and-fields", icon: "⚡", color: "#7950F2" },
    { id: "phet-circuits", provider: "PhET · Elektrik dövrələri", subject: "Fizika", topic: "Sabit cərəyan", description: "Batareya, naqil və müqavimətləri birləşdirərək dövrənin işini araşdır.", url: "https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc", icon: "⌁", color: "#2B9348" }
  ];
  const localTasks = [
    { id: "offline-function-graph", grade: "8", subject: "Riyaziyyat", title: "Funksiya qrafiki qurucusu" },
    { id: "offline-motion-simulator", grade: "7", subject: "Fizika", title: "Bərabərtəcilli hərəkət simulyatoru" }
  ];
  const physicsTasks = window.STUDYHUB_PHYSICS_SIMULATIONS.tasks;
  const chemistryTasks = window.STUDYHUB_CHEMISTRY_SIMULATIONS.tasks;
  const mathTasks = window.STUDYHUB_MATH_SIMULATIONS.tasks;
  const legacyCompletionAliases = {
    "offline-function-graph": "math-quadratic-parabola",
    "offline-accelerated-motion": "physics-linear-motion",
    "inclined-plane-friction": "physics-newton-incline"
  };
  let completedIds = [];
  let storageMessage = "";
  let activeRoot = null;
  let activeCallback = null;
  let eventBindings = [];
  let applyCurrentFilters = null;

  function allTasks() {
    return externalTools.concat(localTasks, physicsTasks, chemistryTasks, mathTasks);
  }

  function simulationTasks() {
    return physicsTasks.concat(chemistryTasks, mathTasks);
  }

  function subjectCounts() {
    return localTasks.concat(simulationTasks()).reduce((counts, task) => {
      counts[task.subject] = (counts[task.subject] || 0) + 1;
      return counts;
    }, { Fizika: 0, Kimya: 0, Riyaziyyat: 0 });
  }

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    completedIds = Array.isArray(saved.completedIds)
      ? [...new Set(saved.completedIds.map((id) => legacyCompletionAliases[id] || id).filter((id) => allTasks().some((task) => task.id === id)))]
      : [];
  } catch (error) {
    storageMessage = "Laboratoriya irəliləyişini oxumaq mümkün olmadı.";
    console.error(storageMessage, error);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function isCompleted(id) {
    return completedIds.includes(id);
  }

  function completionButton(id, initiallyDisabled) {
    const completed = isCompleted(id);
    return `<button class="lab-complete-button" type="button" data-lab-complete="${escapeHtml(id)}"${completed || initiallyDisabled ? " disabled" : ""}>${completed ? "Tamamlandı · +20 XP" : "Tapşırığı tamamla · +20 XP"}</button>`;
  }

  function renderExternalCard(tool) {
    return `<article class="lab-card external-lab-card" data-lab-subject="${escapeHtml(tool.subject)}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:${tool.color}">${tool.icon}</span><span class="lab-provider">${escapeHtml(tool.provider)}</span></div>
      <p class="eyebrow">${escapeHtml(tool.subject)} · ${escapeHtml(tool.topic)}</p>
      <h3>${escapeHtml(tool.subject)} — ${escapeHtml(tool.topic)}</h3><p class="lab-description">${escapeHtml(tool.description)}</p>
      <div class="lab-card-actions"><a class="lab-open-link" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer">Laboratoriyanı aç ↗</a>${completionButton(tool.id)}</div>
    </article>`;
  }

  function renderFunctionLab() {
    return `<article class="lab-card offline-lab-card" data-lab-subject="Riyaziyyat" data-grade="${localTasks[0].grade}" data-simulation-id="${localTasks[0].id}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#7950F2">∿</span><span class="offline-badge"><span></span> Oflayn · daxili simulyasiya</span></div>
      <p class="eyebrow">Riyaziyyat · Kvadrat və xətti funksiyalar</p>
      <h3>Funksiya Qrafiki Qurucusu</h3>
      <p class="lab-description">Sürgüləri dəyiş və funksiyanın qrafikdə necə çevrildiyini real vaxtda müşahidə et. İnternet bağlantısı tələb etmir.</p>
      <div class="function-lab-controls">
        <label>Funksiya növü<select id="function-graph-mode"><option value="quadratic">y = a·x² + b·x + c</option><option value="linear">y = k·x + b</option></select></label>
        <div class="function-slider-set" data-function-set="quadratic">
          <label>a <output data-function-value="a">1.0</output><input type="range" min="-2" max="2" step="0.1" value="1" data-function-slider="a"></label>
          <label>b <output data-function-value="b">0.0</output><input type="range" min="-5" max="5" step="0.1" value="0" data-function-slider="b"></label>
          <label>c <output data-function-value="c">0.0</output><input type="range" min="-5" max="5" step="0.1" value="0" data-function-slider="c"></label>
        </div>
        <div class="function-slider-set" data-function-set="linear" hidden>
          <label>k <output data-function-value="k">1.0</output><input type="range" min="-5" max="5" step="0.1" value="1" data-function-slider="k"></label>
          <label>b <output data-function-value="linear-b">0.0</output><input type="range" min="-5" max="5" step="0.1" value="0" data-function-slider="linear-b"></label>
        </div>
      </div>
      <p class="function-formula" id="function-graph-formula">y = 1.0x² + 0.0x + 0.0</p>
      <div class="lab-canvas-frame"><canvas id="function-graph-canvas" width="760" height="360" aria-label="Funksiya qrafikinin koordinat müstəvisində təsviri"></canvas></div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-function-action="reset">Sıfırla ↺</button></div>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${localTasks[0].id}" role="status">${isCompleted(localTasks[0].id) ? "Tapşırıq tamamlanıb." : "Qrafiki dəyişmək üçün sürgülərdən istifadə et."}</p>${completionButton(localTasks[0].id, true)}</div>
    </article>`;
  }

  function renderMotionLab() {
    return `<article class="lab-card offline-lab-card" data-lab-subject="Fizika" data-grade="${localTasks[1].grade}" data-simulation-id="${localTasks[1].id}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#F77F00">↗</span><span class="offline-badge"><span></span> Oflayn · daxili simulyasiya</span></div>
      <p class="eyebrow">Fizika · Kinematika</p>
      <h3>Bərabərtəcilli Hərəkət Simulyatoru</h3>
      <p class="lab-description">Başlanğıc sürət və təcili seç, cismi hərəkətə gətir və sürət-yol göstəricilərini izləy.</p>
      <div class="motion-lab-controls">
        <label>Başlanğıc sürət v₀ <output data-motion-value="v0">5 m/s</output><input type="range" min="0" max="20" step="1" value="5" data-motion-slider="v0"></label>
        <label>Təcil a <output data-motion-value="acceleration">1.0 m/s²</output><input type="range" min="-3" max="3" step="0.1" value="1" data-motion-slider="acceleration"></label>
      </div>
      <div class="motion-readouts" aria-live="polite">
        <div><span>Vaxt</span><strong data-motion-readout="time">0.0 s</strong></div>
        <div><span>Ani sürət v(t)</span><strong data-motion-readout="velocity">5.0 m/s</strong></div>
        <div><span>Yerdəyişmə</span><strong data-motion-readout="position">0.0 m</strong></div>
        <div><span>Gedilən yol</span><strong data-motion-readout="distance">0.0 m</strong></div>
      </div>
      <div class="lab-canvas-frame motion-canvas-frame"><canvas id="motion-canvas" width="760" height="200" aria-label="Cismin düzxətli hərəkət simulyasiyası"></canvas></div>
      <div class="motion-controls">
        <button class="primary-button" type="button" data-motion-action="start">Başlat ▶</button>
        <button class="secondary-button" type="button" data-motion-action="reset">Sıfırla ↺</button>
      </div>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${localTasks[1].id}" role="status">${isCompleted(localTasks[1].id) ? "Tapşırıq tamamlanıb." : "Simulyasiyanı başlat və sona qədər izlə."}</p>${completionButton(localTasks[1].id, true)}</div>
    </article>`;
  }

  function render(totalXp) {
    const tasks = allTasks();
    const completedCount = tasks.filter((task) => isCompleted(task.id)).length;
    const counts = subjectCounts();
    const totalSimulations = counts.Fizika + counts.Kimya + counts.Riyaziyyat;
    const status = `<p class="lab-storage-error" role="${storageMessage ? "alert" : "status"}"${storageMessage ? "" : " hidden"}>${escapeHtml(storageMessage)}</p>`;
    const newSimulations = window.STUDYHUB_SIMULATIONS.render(completionButton, [
      "organic-reaction-vial",
      "ethanol-dehydration-reactor",
      "function-transformations-lab",
      "polynomial-roots-simulator",
      "number-line-roots-visualizer",
      "inclined-plane-friction"
    ]);
    const physicsSimulations = window.STUDYHUB_PHYSICS_SIMULATIONS.render(completionButton);
    const chemistrySimulations = window.STUDYHUB_CHEMISTRY_SIMULATIONS.render(completionButton);
    const mathSimulations = window.STUDYHUB_MATH_SIMULATIONS.render(completionButton);
    const offlineDesmos = window.STUDYHUB_OFFLINE_DESMOS.render(completionButton);
    return `<div class="labs-page">
      <div class="section-heading labs-section-heading" style="margin-top:0"><div><p class="hero-kicker">ARAŞDIR · SINA · KƏŞF ET</p><h1 class="page-title">Laboratoriyalar</h1><p class="page-intro">İnteraktiv alətlərlə fənləri araşdır və daxili simulyasiyaları internet olmadan sına.</p></div><div class="labs-progress-pill"><span>Ümumi XP</span><strong id="labs-total-xp">${Number(totalXp) || 0}</strong></div></div>
      ${status}
      <div class="labs-filter-panel">
        <label>Fənn
          <select id="lab-subject-filter">
            <option value="all">Hamısı (${totalSimulations})</option>
            <option value="Fizika">Fizika (${counts.Fizika})</option>
            <option value="Kimya">Kimya (${counts.Kimya})</option>
            <option value="Riyaziyyat">Riyaziyyat (${counts.Riyaziyyat})</option>
          </select>
        </label>
        <label>Sinif
          <select id="lab-grade-filter">
            <option value="all">Bütün siniflər</option>
            <option value="7">7-ci sinif</option>
            <option value="8">8-ci sinif</option>
            <option value="9">9-cu sinif</option>
            <option value="10">10-cu sinif</option>
            <option value="11">11-ci sinif</option>
          </select>
        </label>
        <label class="labs-search-label">Axtarış
          <input id="lab-search-filter" type="search" placeholder="Simulyasiya axtar..." autocomplete="off">
        </label>
      </div>
      <section class="offline-lab-section">
        <div class="labs-section-title"><div><p class="eyebrow">İNTERNETSİZ İŞLƏYİR</p><h2>Daxili simulyasiyalar</h2><p>Bütün daxili laboratoriyalar şəbəkə bağlantısı olmadan da işləyir.</p></div><span class="labs-completion-count">${completedCount} / ${tasks.length} tamamlandı</span></div>
        <div class="lab-grid internal-lab-grid">${offlineDesmos}${newSimulations}${physicsSimulations}${chemistrySimulations}${mathSimulations}</div>
      </section>
      <section class="external-lab-section">
        <div class="labs-section-title"><div><p class="eyebrow">XARİCİ İNTERAKTİV ALƏTLƏR</p><h2>Fənn laboratoriyaları</h2><p>Rəsmi PhET, GeoGebra və Desmos səhifələri yeni tabda açılır.</p></div></div>
        <div class="lab-grid external-lab-grid">${externalTools.map(renderExternalCard).join("")}</div>
      </section>
      <p class="labs-xp-note">Hər yeni laboratoriya tapşırığının tamamlanması <strong>+20 XP</strong> qazandırır. Hər tapşırıq üçün XP bir dəfə verilir.</p>
    </div>`;
  }

  function persistCompletion(id) {
    if (isCompleted(id)) return false;
    if (!allTasks().some((task) => task.id === id)) return false;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ completedIds: completedIds.concat(id) }));
      completedIds = completedIds.concat(id);
      storageMessage = "";
      return true;
    } catch (error) {
      storageMessage = "Laboratoriya tamamlanmasını yadda saxlamaq mümkün olmadı.";
      console.error(storageMessage, error);
      const notice = activeRoot && activeRoot.querySelector(".lab-storage-error");
      if (notice) {
        notice.textContent = storageMessage;
        notice.setAttribute("role", "alert");
        notice.hidden = false;
      }
      return false;
    }
  }

  function completeTask(id) {
    if (!persistCompletion(id)) return;
    const button = activeRoot.querySelector(`[data-lab-complete="${id}"]`);
    if (button) {
      button.disabled = true;
      button.textContent = "Tamamlandı · +20 XP";
    }
    const status = activeRoot.querySelector(`[data-lab-status="${id}"]`);
    if (status) status.textContent = "Tapşırıq tamamlandı. 20 XP qazandın!";
    const count = activeRoot.querySelector(".labs-completion-count");
    if (count) count.textContent = `${completedIds.length} / ${allTasks().length} tamamlandı`;
    if (typeof activeCallback === "function") activeCallback(id);
  }

  function getCanvasContext(canvas) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(rect.width * ratio);
    const height = Math.round(rect.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width: rect.width, height: rect.height };
  }

  function bind(element, eventName, handler) {
    if (!element) return;
    element.addEventListener(eventName, handler);
    eventBindings.push(() => element.removeEventListener(eventName, handler));
  }

  function markReady(id, message) {
    const button = activeRoot.querySelector(`[data-lab-complete="${id}"]`);
    const status = activeRoot.querySelector(`[data-lab-status="${id}"]`);
    if (button && !isCompleted(id)) button.disabled = false;
    if (status && !isCompleted(id)) status.textContent = message;
  }

  function initializeFunctionLab() {
    const canvas = activeRoot.querySelector("#function-graph-canvas");
    if (!canvas) return;
    const modeSelect = activeRoot.querySelector("#function-graph-mode");
    const formula = activeRoot.querySelector("#function-graph-formula");
    const resetButton = activeRoot.querySelector('[data-function-action="reset"]');
    const sliders = [...activeRoot.querySelectorAll("[data-function-slider]")];
    const sets = [...activeRoot.querySelectorAll("[data-function-set]")];
    function values() {
      return Object.fromEntries(sliders.map((slider) => [slider.dataset.functionSlider, Number(slider.value)]));
    }
    function draw() {
      const surface = getCanvasContext(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const centerX = width / 2;
      const centerY = height / 2;
      const scaleX = width / 20;
      const scaleY = height / 20;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FFFEFC";
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "#ECE9E3";
      ctx.lineWidth = 1;
      for (let index = -10; index <= 10; index += 1) {
        const x = centerX + index * scaleX;
        const y = centerY - index * scaleY;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "#777987";
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.moveTo(centerX, 0);
      ctx.lineTo(centerX, height);
      ctx.stroke();
      ctx.fillStyle = "#777987";
      ctx.font = "10px Noto Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let index = -10; index <= 10; index += 1) {
        if (index && index % 2 === 0) ctx.fillText(String(index), centerX + index * scaleX, centerY + 5);
      }
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (let index = -10; index <= 10; index += 1) {
        if (index && index % 2 === 0) ctx.fillText(String(index), centerX + 6, centerY - index * scaleY);
      }
      const current = values();
      const mode = modeSelect.value;
      const a = current.a;
      const b = current.b;
      const c = current.c;
      const k = current.k;
      const linearB = current["linear-b"];
      formula.textContent = mode === "quadratic"
        ? `y = ${a.toFixed(1)}x² ${b < 0 ? "−" : "+"} ${Math.abs(b).toFixed(1)}x ${c < 0 ? "−" : "+"} ${Math.abs(c).toFixed(1)}`
        : `y = ${k.toFixed(1)}x ${linearB < 0 ? "−" : "+"} ${Math.abs(linearB).toFixed(1)}`;
      ctx.strokeStyle = "#7950F2";
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let step = 0; step <= width; step += 1) {
        const x = (step - centerX) / scaleX;
        const y = mode === "quadratic" ? a * x * x + b * x + c : k * x + linearB;
        const pixelY = centerY - y * scaleY;
        if (step === 0) ctx.moveTo(step, pixelY);
        else ctx.lineTo(step, pixelY);
      }
      ctx.stroke();
    }
    sliders.forEach((slider) => {
      bind(slider, "input", () => {
        const output = activeRoot.querySelector(`[data-function-value="${slider.dataset.functionSlider}"]`);
        if (output) output.value = Number(slider.value).toFixed(1);
        draw();
        markReady(localTasks[0].id, "Qrafiki dəyişdin. İndi tapşırığı tamamlaya bilərsən.");
      });
    });
    bind(modeSelect, "change", () => {
      sets.forEach((set) => { set.hidden = set.dataset.functionSet !== modeSelect.value; });
      draw();
    });
    bind(resetButton, "click", () => {
      modeSelect.value = "quadratic";
      sliders.forEach((slider) => { slider.value = slider.defaultValue; });
      sets.forEach((set) => { set.hidden = set.dataset.functionSet !== "quadratic"; });
      sliders.forEach((slider) => {
        const output = activeRoot.querySelector(`[data-function-value="${slider.dataset.functionSlider}"]`);
        if (output) output.value = Number(slider.value).toFixed(1);
      });
      draw();
      markReady(localTasks[0].id, "Qrafik sıfırlandı. Sürgüləri dəyişib tapşırığı tamamla.");
    });
    bind(window, "resize", draw);
    draw();
  }

  function initializeMotionLab() {
    const canvas = activeRoot.querySelector("#motion-canvas");
    if (!canvas) return;
    const startButton = activeRoot.querySelector('[data-motion-action="start"]');
    const resetButton = activeRoot.querySelector('[data-motion-action="reset"]');
    const sliders = [...activeRoot.querySelectorAll("[data-motion-slider]")];
    const duration = 8;
    const positionRange = { min: -120, max: 280 };
    let running = false;
    let elapsed = 0;
    let distance = 0;
    let previousTime = null;
    let frameId = null;

    function parameters() {
      return {
        initialVelocity: Number(activeRoot.querySelector('[data-motion-slider="v0"]').value),
        acceleration: Number(activeRoot.querySelector('[data-motion-slider="acceleration"]').value)
      };
    }

    function updateReadouts() {
      const { initialVelocity, acceleration } = parameters();
      const velocity = initialVelocity + acceleration * elapsed;
      const position = initialVelocity * elapsed + .5 * acceleration * elapsed * elapsed;
      activeRoot.querySelector('[data-motion-readout="time"]').textContent = `${elapsed.toFixed(1)} s`;
      activeRoot.querySelector('[data-motion-readout="velocity"]').textContent = `${velocity.toFixed(1)} m/s`;
      activeRoot.querySelector('[data-motion-readout="position"]').textContent = `${position.toFixed(1)} m`;
      activeRoot.querySelector('[data-motion-readout="distance"]').textContent = `${distance.toFixed(1)} m`;
      return position;
    }

    function draw(position) {
      const surface = getCanvasContext(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FFFEFC";
      ctx.fillRect(0, 0, width, height);
      const roadY = height * .63;
      const left = 25;
      const right = width - 25;
      const originX = left + (0 - positionRange.min) / (positionRange.max - positionRange.min) * (right - left);
      const markerX = left + (Math.max(positionRange.min, Math.min(positionRange.max, position)) - positionRange.min) / (positionRange.max - positionRange.min) * (right - left);
      ctx.strokeStyle = "#D9D5CC";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(left, roadY);
      ctx.lineTo(right, roadY);
      ctx.stroke();
      ctx.strokeStyle = "#7950F2";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(originX, roadY - 26);
      ctx.lineTo(originX, roadY + 25);
      ctx.stroke();
      ctx.fillStyle = "#777987";
      ctx.font = "10px Noto Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("0 m", originX, roadY + 34);
      ctx.fillText(`${positionRange.min} m`, left + 10, roadY + 34);
      ctx.fillText(`${positionRange.max} m`, right - 10, roadY + 34);
      ctx.fillStyle = "#7950F2";
      ctx.beginPath();
      ctx.arc(markerX, roadY - 10, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(markerX, roadY - 10, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3B5BDB";
      ctx.font = "700 11px Noto Sans, sans-serif";
      ctx.fillText(`s = ${position.toFixed(1)} m`, markerX, roadY - 37);
    }

    function reset() {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      running = false;
      elapsed = 0;
      distance = 0;
      previousTime = null;
      sliders.forEach((slider) => { slider.disabled = false; });
      startButton.disabled = false;
      startButton.textContent = "Başlat ▶";
      draw(updateReadouts());
    }

    function animate(timestamp) {
      if (!running) return;
      if (previousTime !== null) {
        const delta = Math.min((timestamp - previousTime) / 1000, .08) * 2.5;
        const { initialVelocity, acceleration } = parameters();
        const velocity = initialVelocity + acceleration * elapsed;
        distance += Math.abs(velocity) * delta;
        elapsed = Math.min(duration, elapsed + delta);
      }
      previousTime = timestamp;
      draw(updateReadouts());
      if (elapsed >= duration) {
        running = false;
        frameId = null;
        sliders.forEach((slider) => { slider.disabled = false; });
        startButton.disabled = false;
        startButton.textContent = "Yenidən başlat ↻";
        markReady(localTasks[1].id, "Simulyasiya tamamlandı. Tapşırığı tamamlayaraq 20 XP qazan.");
        return;
      }
      frameId = requestAnimationFrame(animate);
    }

    eventBindings.push(() => {
      running = false;
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
    });

    function start() {
      if (running) return;
      if (elapsed >= duration) reset();
      running = true;
      previousTime = null;
      sliders.forEach((slider) => { slider.disabled = true; });
      startButton.disabled = true;
      startButton.textContent = "Hərəkət edir...";
      frameId = requestAnimationFrame(animate);
    }

    sliders.forEach((slider) => bind(slider, "input", () => {
      const output = activeRoot.querySelector(`[data-motion-value="${slider.dataset.motionSlider}"]`);
      const value = Number(slider.value);
      if (output) output.textContent = slider.dataset.motionSlider === "v0" ? `${value.toFixed(0)} m/s` : `${value.toFixed(1)} m/s²`;
      draw(updateReadouts());
    }));
    bind(startButton, "click", start);
    bind(resetButton, "click", reset);
    bind(window, "resize", () => draw(updateReadouts()));
    draw(updateReadouts());
  }

  function cleanup() {
    applyCurrentFilters = null;
    eventBindings.forEach((remove) => remove());
    eventBindings = [];
  }

  function initialize(onComplete) {
    cleanup();
    activeRoot = document.getElementById("app-view");
    activeCallback = onComplete;
    if (!activeRoot || !activeRoot.querySelector(".labs-page")) return;
    const usageGuard = (event) => {
      const startButton = event.target.closest('[data-motion-action="start"], [data-incline-action="start"], [data-physics-action="start"], [data-chem-action="start"], [data-math-action="start"]');
      const externalLink = event.target.closest(".external-lab-grid a");
      if ((!startButton || startButton.disabled) && !externalLink) return;
      const usage = window.STUDYHUB_SUBSCRIPTIONS.consume("labs");
      if (usage.allowed) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (usage.remaining === 0) window.STUDYHUB_SUBSCRIPTIONS.require("labs", "pro");
    };
    activeRoot.addEventListener("click", usageGuard, true);
    eventBindings.push(() => activeRoot && activeRoot.removeEventListener("click", usageGuard, true));
    activeRoot.querySelectorAll("[data-lab-complete]").forEach((button) => {
      bind(button, "click", () => completeTask(button.dataset.labComplete));
    });
    const subjectFilter = activeRoot.querySelector("#lab-subject-filter");
    const gradeFilter = activeRoot.querySelector("#lab-grade-filter");
    const searchFilter = activeRoot.querySelector("#lab-search-filter");
    const internalCards = [...activeRoot.querySelectorAll(".internal-lab-grid [data-lab-subject]")];
    const allCards = [...activeRoot.querySelectorAll(".internal-lab-grid [data-lab-subject], .external-lab-grid [data-lab-subject]")];
    const subjectOptions = [...subjectFilter.options];
    applyCurrentFilters = () => {
      const selectedSubject = subjectFilter.value;
      const selectedGrade = gradeFilter.value;
      const query = searchFilter.value.trim().toLocaleLowerCase("az");
      const matchesGradeAndSearch = (card) => {
        const gradeMatches = selectedGrade === "all" || card.dataset.grade === selectedGrade;
        const searchMatches = !query || (card.dataset.search || card.textContent).toLocaleLowerCase("az").includes(query);
        return gradeMatches && searchMatches;
      };
      allCards.forEach((card) => {
        const subjectMatches = selectedSubject === "all" || card.dataset.labSubject === selectedSubject;
        card.hidden = !subjectMatches || !matchesGradeAndSearch(card);
      });
      subjectOptions.forEach((option) => {
        const count = internalCards.filter((card) =>
          (option.value === "all" || card.dataset.labSubject === option.value) && matchesGradeAndSearch(card)
        ).length;
        const label = option.value === "all" ? "Hamısı" : option.value;
        option.textContent = `${label} (${count})`;
      });
    };
    bind(subjectFilter, "change", applyCurrentFilters);
    bind(gradeFilter, "change", applyCurrentFilters);
    bind(searchFilter, "input", applyCurrentFilters);
    applyCurrentFilters();
    const cleanupSimulations = window.STUDYHUB_SIMULATIONS.initialize(activeRoot, bind, markReady);
    if (cleanupSimulations) eventBindings.push(cleanupSimulations);
    const cleanupPhysicsSimulations = window.STUDYHUB_PHYSICS_SIMULATIONS.initialize(activeRoot, bind, markReady);
    if (cleanupPhysicsSimulations) eventBindings.push(cleanupPhysicsSimulations);
    const cleanupChemistrySimulations = window.STUDYHUB_CHEMISTRY_SIMULATIONS.initialize(activeRoot, bind, markReady);
    if (cleanupChemistrySimulations) eventBindings.push(cleanupChemistrySimulations);
    const cleanupMathSimulations = window.STUDYHUB_MATH_SIMULATIONS.initialize(activeRoot, bind, markReady);
    if (cleanupMathSimulations) eventBindings.push(cleanupMathSimulations);
    const cleanupOfflineDesmos = window.STUDYHUB_OFFLINE_DESMOS.initialize(activeRoot, markReady);
    if (cleanupOfflineDesmos) eventBindings.push(cleanupOfflineDesmos);
  }

  function focusSimulation(id) {
    if (!activeRoot) return;
    const card = [...activeRoot.querySelectorAll("[data-simulation-id]")].find((item) => item.dataset.simulationId === id);
    if (!card) return;
    activeRoot.querySelector("#lab-subject-filter").value = card.dataset.labSubject;
    activeRoot.querySelector("#lab-grade-filter").value = card.dataset.grade;
    activeRoot.querySelector("#lab-search-filter").value = card.querySelector("h3").textContent;
    if (applyCurrentFilters) applyCurrentFilters();
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("simulation-card-focused");
    window.setTimeout(() => card.classList.remove("simulation-card-focused"), 1800);
  }

  window.STUDYHUB_LABS = { render, initialize, focusSimulation };
})();
