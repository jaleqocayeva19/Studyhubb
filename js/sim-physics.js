(() => {
  const gradeLabels = { 7: "7-ci", 8: "8-ci", 9: "9-cu", 10: "10-cu", 11: "11-ci" };
  const taskIds = [
    "physics-linear-motion",
    "physics-vertical-motion",
    "physics-projectile",
    "physics-circular-motion",
    "physics-newton-incline",
    "physics-spring-oscillator",
    "physics-pendulum",
    "physics-momentum",
    "physics-mechanical-energy",
    "physics-archimedes",
    "physics-hydrostatic-pressure",
    "physics-ideal-gas",
    "physics-heat-transfer",
    "physics-coulomb-field",
    "physics-ohm-circuit",
    "physics-lorentz-force",
    "physics-refraction",
    "physics-lenses",
    "physics-wave-interference"
  ];
  const fluidDensities = { water: 1000, oil: 850, mercury: 13600 };
  const gravityValues = { earth: 9.81, moon: 1.62, mars: 3.71 };
  const refractiveIndices = { air: 1, water: 1.333, glass: 1.5, diamond: 2.42 };
  const definitions = [
    {
      id: taskIds[0], grade: "7", title: "Düzxətli Bərabərsürətli və Bərabərtəcilli Hərəkət", topic: "Kinematika",
      formula: "x(t) = v₀t + ½at²  ·  v(t) = v₀ + at",
      controls: [
        { key: "v0", label: "Başlanğıc sürət v₀", min: -10, max: 30, step: 1, value: 8, unit: " m/s" },
        { key: "a", label: "Təcil a", min: -5, max: 5, step: 0.1, value: 1, unit: " m/s²" },
        { key: "t", label: "Zaman t", min: 1, max: 20, step: 1, value: 10, unit: " s" }
      ]
    },
    {
      id: taskIds[1], grade: "7", title: "Sərbəstdüşmə və Şaquli Atılmış Cismin Hərəkəti", topic: "Kinematika",
      formula: "y(t) = h + v₀t − ½gt²  ·  hava müqaviməti sadələşdirilmiş",
      controls: [
        { key: "h", label: "Başlanğıc hündürlük h", min: 5, max: 100, step: 1, value: 40, unit: " m" },
        { key: "g", label: "Qravitasiya g", min: 1, max: 15, step: 0.1, value: 9.8, unit: " m/s²" },
        { key: "v0", label: "Başlanğıc sürət v₀", min: -20, max: 20, step: 1, value: 5, unit: " m/s" },
        { key: "air", label: "Hava müqaviməti", type: "select", value: "off", options: [["off", "Yoxdur"], ["on", "Var"]] }
      ]
    },
    {
      id: taskIds[2], grade: "8", title: "Üfüqə Bucaq Altında Atılmış Cism", topic: "Kinematika",
      formula: "L = v₀²sin(2α)/g  ·  H = v₀²sin²α/(2g)",
      controls: [
        { key: "v0", label: "Başlanğıc sürət v₀", min: 5, max: 40, step: 1, value: 20, unit: " m/s" },
        { key: "angle", label: "Atılma bucağı α", min: 10, max: 80, step: 1, value: 45, unit: "°" },
        { key: "g", label: "Qravitasiya g", min: 1, max: 15, step: 0.1, value: 9.8, unit: " m/s²" }
      ]
    },
    {
      id: taskIds[3], grade: "9", title: "Çevrə Üzrə Bərabərsürətli Hərəkət", topic: "Dairəvi hərəkət",
      formula: "v = ωR  ·  aₘ = ω²R (mərkəzəqaçma təcili)",
      controls: [
        { key: "radius", label: "Radius R", min: 0.5, max: 10, step: 0.5, value: 4, unit: " m" },
        { key: "omega", label: "Bucaq sürəti ω", min: 0.2, max: 5, step: 0.1, value: 1.5, unit: " rad/s" }
      ]
    },
    {
      id: taskIds[4], grade: "8", title: "Nyutonun II Qanunu və Meyilli Müstəvi", topic: "Dinamika",
      formula: "ΣF = ma  ·  a = g(sinα − μcosα)",
      controls: [
        { key: "angle", label: "Meyil bucağı α", min: 0, max: 60, step: 1, value: 30, unit: "°" },
        { key: "mass", label: "Kütlə m", min: 1, max: 20, step: 0.5, value: 4, unit: " kg" },
        { key: "friction", label: "Sürtünmə əmsalı μ", min: 0, max: 1, step: 0.01, value: 0.3, unit: "" }
      ]
    },
    {
      id: taskIds[5], grade: "8", title: "Huk Qanunu və Yaylı Rəqqas", topic: "Rəqslər",
      formula: "F = −kx  ·  T = 2π√(m/k)",
      controls: [
        { key: "stiffness", label: "Yayın sərtliyi k", min: 10, max: 500, step: 10, value: 100, unit: " N/m" },
        { key: "mass", label: "Kütlə m", min: 0.1, max: 10, step: 0.1, value: 2, unit: " kg" },
        { key: "amplitude", label: "Amplitud A", min: 0.05, max: 1, step: 0.05, value: 0.5, unit: " m" }
      ]
    },
    {
      id: taskIds[6], grade: "8", title: "Riyazi Rəqqas və Qravitasiya", topic: "Rəqslər",
      formula: "T = 2π√(l/g)  ·  kiçik bucaqlar yaxınlaşması",
      controls: [
        { key: "length", label: "İpin uzunluğu l", min: 0.2, max: 5, step: 0.1, value: 1.5, unit: " m" },
        { key: "angle", label: "Başlanğıc bucaq θ", min: 5, max: 60, step: 1, value: 30, unit: "°" },
        { key: "planet", label: "Cazibə mühiti", type: "select", value: "earth", options: [["earth", "Yer · 9.81 m/s²"], ["moon", "Ay · 1.62 m/s²"], ["mars", "Mars · 3.71 m/s²"]] }
      ]
    },
    {
      id: taskIds[7], grade: "9", title: "İmpulsun Saxlanması Qanunu", topic: "Toqquşmalar",
      formula: "m₁v₁ + m₂v₂ = sabit  ·  elastiki / qeyri-elastiki toqquşma",
      controls: [
        { key: "m1", label: "Kütlə m₁", min: 1, max: 10, step: 0.5, value: 2, unit: " kg" },
        { key: "m2", label: "Kütlə m₂", min: 1, max: 10, step: 0.5, value: 3, unit: " kg" },
        { key: "v1", label: "Sürət v₁", min: -10, max: 10, step: 0.5, value: 5, unit: " m/s" },
        { key: "v2", label: "Sürət v₂", min: -10, max: 10, step: 0.5, value: -2, unit: " m/s" },
        { key: "collision", label: "Toqquşma növü", type: "select", value: "elastic", options: [["elastic", "Elastiki"], ["inelastic", "Qeyri-elastiki"]] }
      ]
    },
    {
      id: taskIds[8], grade: "8", title: "Mexaniki Enerjinin Saxlanması — Amerika Təpəcikləri", topic: "Enerji",
      formula: "E = Eₖ + Eₚ = sabit  ·  Eₖ = ½mv²  ·  Eₚ = mgh",
      controls: [
        { key: "mass", label: "Vağonun kütləsi m", min: 100, max: 1000, step: 50, value: 500, unit: " kg" },
        { key: "height", label: "Başlanğıc hündürlük H", min: 10, max: 100, step: 5, value: 60, unit: " m" },
        { key: "position", label: "Tras boyunca mövqe", min: 0, max: 100, step: 1, value: 25, unit: "%" }
      ]
    },
    {
      id: taskIds[9], grade: "7", title: "Arximed Qanunu və Üzmə Şərtləri", topic: "Mayelər",
      formula: "Fₐ = ρₘgVₛ  ·  üzən cisimdə Vₛ/V = ρc/ρₘ",
      controls: [
        { key: "density", label: "Cismin sıxlığı ρc", min: 100, max: 15000, step: 50, value: 750, unit: " kg/m³" },
        { key: "volume", label: "Cismin həcmi V", min: 1, max: 20, step: 1, value: 8, unit: " L" },
        { key: "fluid", label: "Maye", type: "select", value: "water", options: [["water", "Su · 1000 kg/m³"], ["oil", "Yağ · 850 kg/m³"], ["mercury", "Civə · 13600 kg/m³"]] }
      ]
    },
    {
      id: taskIds[10], grade: "7", title: "Hidrostatik Təzyiq və Paskal Qanunu", topic: "Mayelər",
      formula: "p = ρgh  ·  F₂/F₁ = S₂/S₁",
      controls: [
        { key: "depth", label: "Dərinlik h", min: 0.1, max: 20, step: 0.1, value: 5, unit: " m" },
        { key: "fluid", label: "Maye", type: "select", value: "water", options: [["water", "Su · 1000 kg/m³"], ["oil", "Yağ · 850 kg/m³"], ["mercury", "Civə · 13600 kg/m³"]] },
        { key: "force", label: "Giriş qüvvəsi F₁", min: 10, max: 500, step: 10, value: 100, unit: " N" },
        { key: "area1", label: "Kiçik porşen S₁", min: 1, max: 100, step: 1, value: 10, unit: " cm²" },
        { key: "area2", label: "Böyük porşen S₂", min: 10, max: 1000, step: 10, value: 200, unit: " cm²" }
      ]
    },
    {
      id: taskIds[11], grade: "10", title: "İdeal Qaz Qanunları — İzotermik, İzobar, İzoxor Proseslər", topic: "Molekulyar fizika",
      formula: "PV = nRT  ·  proses boyunca dəyişən P, V və T",
      controls: [
        { key: "pressure", label: "Başlanğıc təzyiq P₁", min: 50, max: 500, step: 10, value: 100, unit: " kPa" },
        { key: "volume", label: "Başlanğıc həcm V₁", min: 1, max: 20, step: 0.5, value: 5, unit: " L" },
        { key: "temperature", label: "Başlanğıc temperatur T₁", min: 200, max: 500, step: 5, value: 300, unit: " K" },
        { key: "process", label: "Proses", type: "select", value: "isothermal", options: [["isothermal", "İzotermik"], ["isobaric", "İzobar"], ["isochoric", "İzoxor"]] },
        { key: "change", label: "Həcm / təzyiq dəyişmə əmsalı", min: 0.5, max: 2, step: 0.05, value: 1.5, unit: "×" }
      ]
    },
    {
      id: taskIds[12], grade: "8", title: "İstilik Balansı və Aqreqat Hallarının Dəyişməsi", topic: "İstilik hadisələri",
      formula: "Q = mcΔT  ·  Qərimə = mλ  ·  Qbuxar = mr",
      controls: [
        { key: "mass", label: "Buzun kütləsi m", min: 0.1, max: 5, step: 0.1, value: 1, unit: " kg" },
        { key: "power", label: "Qızdırıcının gücü P", min: 100, max: 1000, step: 50, value: 500, unit: " W" }
      ]
    },
    {
      id: taskIds[13], grade: "11", title: "Kulon Qanunu və Elektrik Sahəsi İntensivliyi", topic: "Elektrostatika",
      formula: "F = k|q₁q₂|/r²  ·  E = k|q|/r²",
      controls: [
        { key: "q1", label: "Yük q₁", min: -10, max: 10, step: 1, value: 4, unit: " μC" },
        { key: "q2", label: "Yük q₂", min: -10, max: 10, step: 1, value: -3, unit: " μC" },
        { key: "distance", label: "Məsafə r", min: 0.1, max: 5, step: 0.1, value: 1, unit: " m" }
      ]
    },
    {
      id: taskIds[14], grade: "8", title: "Om Qanunu və Ardıcıl/Paralel Dövrə Konstruktoru", topic: "Elektrik dövrələri",
      formula: "U = IR  ·  P = UI  ·  Rardıcıl = R₁ + R₂",
      controls: [
        { key: "voltage", label: "Gərginlik U", min: 1, max: 24, step: 1, value: 12, unit: " V" },
        { key: "r1", label: "Müqavimət R₁", min: 10, max: 1000, step: 10, value: 100, unit: " Ω" },
        { key: "r2", label: "Müqavimət R₂", min: 10, max: 1000, step: 10, value: 200, unit: " Ω" },
        { key: "connection", label: "Birləşmə", type: "select", value: "series", options: [["series", "Ardıcıl"], ["parallel", "Paralel"]] }
      ]
    },
    {
      id: taskIds[15], grade: "11", title: "Maqnit Sahəsi və Lorens Qüvvəsi", topic: "Maqnetizm",
      formula: "Fᴸ = |q|vB  ·  r = mv/(|q|B)",
      controls: [
        { key: "charge", label: "Yük |q|", min: 1, max: 10, step: 1, value: 1, unit: " ×10⁻¹⁹ C" },
        { key: "mass", label: "Kütlə m", min: 1, max: 10, step: 1, value: 1, unit: " ×10⁻²⁷ kg" },
        { key: "velocity", label: "Sürət v", min: 1, max: 20, step: 1, value: 10, unit: " ×10⁵ m/s" },
        { key: "magnetic", label: "Maqnit induksiyası B", min: 0.01, max: 0.5, step: 0.01, value: 0.1, unit: " T" },
        { key: "sign", label: "Zərrəcik yükü", type: "select", value: "positive", options: [["positive", "Müsbət"], ["negative", "Mənfi"]] }
      ]
    },
    {
      id: taskIds[16], grade: "8", title: "İşığın Sınması — Snell Qanunu və Tam Daxili Qayıtma", topic: "Optika",
      formula: "n₁sinθ₁ = n₂sinθ₂  ·  sinθkrit = n₂/n₁",
      controls: [
        { key: "angle", label: "Düşmə bucağı θ₁", min: 0, max: 85, step: 1, value: 40, unit: "°" },
        { key: "medium1", label: "Birinci mühit", type: "select", value: "air", options: [["air", "Hava"], ["water", "Su"], ["glass", "Şüşə"], ["diamond", "Almaz"]] },
        { key: "medium2", label: "İkinci mühit", type: "select", value: "glass", options: [["air", "Hava"], ["water", "Su"], ["glass", "Şüşə"], ["diamond", "Almaz"]] }
      ]
    },
    {
      id: taskIds[17], grade: "8", title: "Toplayıcı və Səpici Linzalarda Xəyalın Qurulması", topic: "Optika",
      formula: "1/f = 1/d₀ + 1/dᵢ  ·  Γ = −dᵢ/d₀",
      controls: [
        { key: "focal", label: "Fokus məsafəsi |f|", min: 5, max: 30, step: 1, value: 15, unit: " cm" },
        { key: "object", label: "Cisim məsafəsi d₀", min: 5, max: 60, step: 1, value: 30, unit: " cm" },
        { key: "lens", label: "Linzə növü", type: "select", value: "converging", options: [["converging", "Toplayıcı"], ["diverging", "Səpici"]] }
      ]
    },
    {
      id: taskIds[18], grade: "10", title: "Dalğaların İnterferensiyası və Enerji Köçürülməsi", topic: "Dalğa optikası · konstruktiv və destruktiv interferensiya",
      formula: "y₁ = A₁sin(kx − ωt) · y₂ = A₂sin(kx − ωt + φ) · Aᵣ = √(A₁² + A₂² + 2A₁A₂cosφ)",
      controls: [
        { key: "amplitude1", label: "1-ci dalğanın amplitudu A₁", min: 0.2, max: 2, step: 0.1, value: 1.2, unit: "" },
        { key: "amplitude2", label: "2-ci dalğanın amplitudu A₂", min: 0.2, max: 2, step: 0.1, value: 1, unit: "" },
        { key: "frequency", label: "Tezlik f", min: 0.5, max: 3, step: 0.1, value: 1.2, unit: " Hz" },
        { key: "phase", label: "Faza fərqi φ", min: 0, max: 360, step: 5, value: 45, unit: "°" }
      ]
    }
  ];

  const taskMetadata = definitions.map((simulation) => ({
    id: simulation.id,
    title: simulation.title,
    subject: "Fizika",
    topic: simulation.topic,
    grade: simulation.grade
  }));

  function number(value, digits) {
    return Number(value).toFixed(digits === undefined ? 2 : digits);
  }

  function rangeControl(simulation, control) {
    return `<label class="physics-control"><span>${control.label}<output data-physics-output="${simulation.id}:${control.key}">${control.value}${control.unit || ""}</output></span><input type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" data-physics-control="${simulation.id}:${control.key}"></label>`;
  }

  function selectControl(simulation, control) {
    const options = control.options.map(([value, label]) => `<option value="${value}"${value === control.value ? " selected" : ""}>${label}</option>`).join("");
    return `<label class="physics-control physics-select-control">${control.label}<select data-physics-control="${simulation.id}:${control.key}">${options}</select></label>`;
  }

  function renderCard(simulation, completionButton) {
    const controls = simulation.controls.map((control) => control.type === "select" ? selectControl(simulation, control) : rangeControl(simulation, control)).join("");
    return `<article class="lab-card offline-lab-card physics-simulation-card" data-lab-subject="Fizika" data-grade="${simulation.grade}" data-simulation-id="${simulation.id}" data-physics-card="${simulation.id}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#F77F00">⚛</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <div class="sim-card-badges"><span class="sim-subject-badge">Fizika</span><span class="sim-grade-badge">${gradeLabels[simulation.grade]} sinif</span></div>
      <p class="eyebrow">${simulation.topic}</p>
      <h3>${simulation.title}</h3>
      <div class="physics-formula" data-physics-formula>${simulation.formula}</div>
      <div class="lab-canvas-frame physics-canvas-frame"><canvas width="760" height="280" data-physics-canvas="${simulation.id}" aria-label="${simulation.title} simulyasiyasının vizual təsviri"></canvas></div>
      <div class="physics-readouts" aria-live="polite"><strong data-physics-summary="${simulation.id}"></strong><span data-physics-detail="${simulation.id}"></span></div>
      <div class="physics-controls">${controls}</div>
      <div class="physics-actions">
        <button class="primary-button" type="button" data-physics-action="start" data-physics-id="${simulation.id}">Başlat ▶</button>
        <button class="secondary-button" type="button" data-physics-action="stop" data-physics-id="${simulation.id}" disabled>DayandırⅡ</button>
        <button class="secondary-button" type="button" data-physics-action="reset" data-physics-id="${simulation.id}">Sıfırla ↺</button>
      </div>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${simulation.id}" role="status">Parametrləri dəyiş və simulyasiyanı başlat.</p>${completionButton(simulation.id, true)}</div>
    </article>`;
  }

  function render(completionButton) {
    return definitions.map((simulation) => renderCard(simulation, completionButton)).join("");
  }

  function controlsFor(card, simulation) {
    const values = {};
    simulation.controls.forEach((control) => {
      const input = card.querySelector(`[data-physics-control="${simulation.id}:${control.key}"]`);
      values[control.key] = control.type === "select" ? input.value : Number(input.value);
    });
    return values;
  }

  function surface(canvas) {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.width < 10 || bounds.height < 10) return null;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(bounds.width * ratio);
    const pixelHeight = Math.round(bounds.height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width: bounds.width, height: bounds.height };
  }

  function drawText(ctx, text, x, y, color, size) {
    ctx.fillStyle = color || "#414653";
    ctx.font = `${size || 12}px Noto Sans, sans-serif`;
    ctx.fillText(text, x, y);
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, label) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(angle - Math.PI / 6), y2 - 9 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 9 * Math.cos(angle + Math.PI / 6), y2 - 9 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    if (label) drawText(ctx, label, x2 + 5, y2 - 5, color, 10);
  }

  function drawAxes(ctx, width, height, left, top, chartWidth, chartHeight, label) {
    ctx.strokeStyle = "#E8E6E0";
    ctx.lineWidth = 1;
    for (let index = 0; index <= 4; index += 1) {
      const x = left + chartWidth * index / 4;
      const y = top + chartHeight * index / 4;
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, top + chartHeight);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(left + chartWidth, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "#737684";
    ctx.beginPath();
    ctx.moveTo(left, top + chartHeight);
    ctx.lineTo(left + chartWidth, top + chartHeight);
    ctx.stroke();
    drawText(ctx, label, left, top - 7, "#737684", 10);
  }

  function drawSpring(ctx, x1, y, x2, coils, color) {
    ctx.beginPath();
    ctx.moveTo(x1, y);
    const length = x2 - x1;
    for (let index = 0; index <= coils * 2; index += 1) {
      const x = x1 + length * index / (coils * 2);
      const offset = index === 0 || index === coils * 2 ? 0 : (index % 2 ? -13 : 13);
      ctx.lineTo(x, y + offset);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function calculate(id, p, elapsed, isRunning) {
    const g = 9.81;
    if (id === taskIds[0]) {
      const t = Math.min(elapsed > 0 ? elapsed : p.t, p.t);
      const x = p.v0 * t + 0.5 * p.a * t * t;
      const v = p.v0 + p.a * t;
      return { t, x, v, summary: `x(${number(t, 1)}) = ${number(x)} m · v(${number(t, 1)}) = ${number(v)} m/s`, detail: `v₀ = ${number(p.v0, 1)} m/s · a = ${number(p.a, 1)} m/s² · seçilmiş t = ${number(p.t, 1)} s` };
    }
    if (id === taskIds[1]) {
      const geff = p.g * (p.air === "on" ? 0.78 : 1);
      const flight = (p.v0 + Math.sqrt(p.v0 * p.v0 + 2 * geff * p.h)) / geff;
      const t = Math.min(elapsed, flight);
      const y = Math.max(0, p.h + p.v0 * t - 0.5 * geff * t * t);
      const v = p.v0 - geff * t;
      return { t, flight, y, v, geff, summary: `h(t) = ${number(y)} m · v(t) = ${number(v)} m/s`, detail: `Yerə düşmə vaxtı ≈ ${number(flight)} s · effektiv g = ${number(geff)} m/s²${p.air === "on" ? " · müqavimət modeli: g_eff = 0.78g" : ""}` };
    }
    if (id === taskIds[2]) {
      const angle = p.angle * Math.PI / 180;
      const flight = 2 * p.v0 * Math.sin(angle) / p.g;
      const t = Math.min(elapsed, flight);
      const x = p.v0 * Math.cos(angle) * t;
      const y = Math.max(0, p.v0 * Math.sin(angle) * t - 0.5 * p.g * t * t);
      const range = p.v0 * p.v0 * Math.sin(2 * angle) / p.g;
      const height = p.v0 * p.v0 * Math.sin(angle) ** 2 / (2 * p.g);
      return { t, flight, x, y, range, height, summary: `L = ${number(range)} m · Hmax = ${number(height)} m`, detail: `t uçuş = ${number(flight)} s · indiki nöqtə (${number(x)} m; ${number(y)} m)` };
    }
    if (id === taskIds[3]) {
      const speed = p.omega * p.radius;
      const acceleration = p.omega * p.omega * p.radius;
      return { angle: elapsed * p.omega, speed, acceleration, summary: `v = ${number(speed)} m/s · aₘ = ${number(acceleration)} m/s²`, detail: `R = ${number(p.radius, 1)} m · ω = ${number(p.omega, 1)} rad/s · T = ${number(2 * Math.PI / p.omega)} s` };
    }
    if (id === taskIds[4]) {
      const angle = p.angle * Math.PI / 180;
      const weight = p.mass * g;
      const normal = weight * Math.cos(angle);
      const parallel = weight * Math.sin(angle);
      const friction = Math.min(parallel, p.friction * normal);
      const acceleration = Math.max(0, (parallel - friction) / p.mass);
      return { angle, weight, normal, parallel, friction, acceleration, speed: acceleration * elapsed, distance: 0.5 * acceleration * elapsed * elapsed, summary: `a = ${number(acceleration)} m/s² · v = ${number(acceleration * elapsed)} m/s`, detail: `mg = ${number(weight)} N · N = ${number(normal)} N · Fս = ${number(friction)} N${acceleration === 0 ? " · cisim tarazlıqdadır" : ""}` };
    }
    if (id === taskIds[5]) {
      const omega = Math.sqrt(p.stiffness / p.mass);
      const displacement = p.amplitude * Math.cos(omega * elapsed);
      const speed = -p.amplitude * omega * Math.sin(omega * elapsed);
      return { omega, displacement, speed, period: 2 * Math.PI / omega, summary: `T = ${number(2 * Math.PI / omega)} s · x = ${number(displacement)} m`, detail: `ω = ${number(omega)} rad/s · v = ${number(speed)} m/s · F = ${number(-p.stiffness * displacement)} N` };
    }
    if (id === taskIds[6]) {
      const gravity = gravityValues[p.planet];
      const omega = Math.sqrt(gravity / p.length);
      const angle = (p.angle * Math.PI / 180) * Math.cos(omega * elapsed);
      const period = 2 * Math.PI / omega;
      return { gravity, omega, angle, period, summary: `T = ${number(period)} s · θ = ${number(angle * 180 / Math.PI, 1)}°`, detail: `g = ${number(gravity, 2)} m/s² · l = ${number(p.length, 1)} m · gərilmə sadələşdirilmiş rəqqas modelidir` };
    }
    if (id === taskIds[7]) {
      const momentum = p.m1 * p.v1 + p.m2 * p.v2;
      let v1Final;
      let v2Final;
      if (p.collision === "elastic") {
        v1Final = ((p.m1 - p.m2) * p.v1 + 2 * p.m2 * p.v2) / (p.m1 + p.m2);
        v2Final = ((p.m2 - p.m1) * p.v2 + 2 * p.m1 * p.v1) / (p.m1 + p.m2);
      } else {
        v1Final = momentum / (p.m1 + p.m2);
        v2Final = v1Final;
      }
      return { momentum, v1Final, v2Final, summary: `p = ${number(momentum)} kg·m/s · v₁′ = ${number(v1Final)} · v₂′ = ${number(v2Final)} m/s`, detail: `${p.collision === "elastic" ? "Elastiki toqquşma" : "Qeyri-elastiki toqquşma"} · impuls toqquşmadan əvvəl və sonra saxlanır` };
    }
    if (id === taskIds[8]) {
      const position = isRunning ? Math.min(100, elapsed / 12 * 100) : p.position;
      const height = p.height * (1 - position / 100);
      const potential = p.mass * g * height;
      const total = p.mass * g * p.height;
      const kinetic = Math.max(0, total - potential);
      return { height, potential, kinetic, total, position, summary: `Eₚ = ${number(potential / 1000)} kJ · Eₖ = ${number(kinetic / 1000)} kJ`, detail: `E = ${number(total / 1000)} kJ · tras boyu mövqe = ${number(position, 0)}% · sürtünmə nəzərə alınmır` };
    }
    if (id === taskIds[9]) {
      const liquidDensity = fluidDensities[p.fluid];
      const fraction = p.density <= liquidDensity ? p.density / liquidDensity : 1;
      const submerged = p.volume * fraction;
      const buoyancy = liquidDensity * g * (p.volume / 1000) * fraction;
      const weight = p.density * g * (p.volume / 1000);
      const state = p.density < liquidDensity ? "üzür" : p.density === liquidDensity ? "neytral tarazlıqdadır" : "batır";
      return { liquidDensity, fraction, submerged, buoyancy, weight, summary: `Mayeyə batmış hissə = ${number(fraction * 100, 1)}% · Vₛ = ${number(submerged, 2)} L`, detail: `Fₐ = ${number(buoyancy, 2)} N · mg = ${number(weight, 2)} N · cisim ${state}` };
    }
    if (id === taskIds[10]) {
      const density = fluidDensities[p.fluid];
      const pressure = density * g * p.depth;
      const ratio = p.area2 / p.area1;
      const outputForce = p.force * ratio;
      return { density, pressure, ratio, outputForce, summary: `p = ${number(pressure / 1000)} kPa · qüvvə qazancı = ${number(ratio)}×`, detail: `F₂ = ${number(outputForce)} N · S₁ = ${number(p.area1, 0)} cm² · S₂ = ${number(p.area2, 0)} cm²` };
    }
    if (id === taskIds[11]) {
      let pressure = p.pressure;
      let volume = p.volume;
      let temperature = p.temperature;
      if (p.process === "isothermal") {
        volume *= p.change;
        pressure /= p.change;
      } else if (p.process === "isobaric") {
        volume *= p.change;
        temperature *= p.change;
      } else {
        pressure *= p.change;
        temperature *= p.change;
      }
      const title = p.process === "isothermal" ? "İzotermik: T sabit, PV sabit" : p.process === "isobaric" ? "İzobar: P sabit, V/T sabit" : "İzoxor: V sabit, P/T sabit";
      return { pressure, volume, temperature, title, summary: `P₂ = ${number(pressure)} kPa · V₂ = ${number(volume)} L · T₂ = ${number(temperature)} K`, detail: `${title} · dəyişmə əmsalı ${number(p.change, 2)}×` };
    }
    if (id === taskIds[12]) {
      const totalEnergyPerKg = 2100 * 20 + 334000 + 4200 * 100 + 2260000;
      const totalEnergy = p.mass * totalEnergyPerKg;
      const duration = Math.max(8, Math.min(22, totalEnergy / (p.power * 120)));
      const fraction = Math.max(0, Math.min(1, elapsed / duration));
      const energy = fraction * totalEnergy;
      const stages = [
        { end: p.mass * 2100 * 20, temperature: -20 + energy / (p.mass * 2100), label: "Buz qızır" },
        { end: p.mass * (2100 * 20 + 334000), temperature: 0, label: "Buz əriyir · 0°C" },
        { end: p.mass * (2100 * 20 + 334000 + 4200 * 100), temperature: (energy / p.mass - 2100 * 20 - 334000) / 4200, label: "Su qızır" },
        { end: totalEnergy, temperature: 100, label: "Su qaynayır · 100°C" }
      ];
      let stage = stages.find((item) => energy <= item.end) || stages[3];
      if (stage === stages[0]) stage.temperature = Math.min(0, stage.temperature);
      if (stage === stages[2]) stage.temperature = Math.max(0, Math.min(100, stage.temperature));
      return { totalEnergy, duration, fraction, energy, stage, summary: `${stage.label} · T ≈ ${number(stage.temperature, 1)}°C`, detail: `Q = ${number(energy / 1000, 1)} kJ / ${number(totalEnergy / 1000, 1)} kJ · zaman miqyası sürətləndirilib` };
    }
    if (id === taskIds[13]) {
      const r = p.distance;
      const q1 = p.q1 * 1e-6;
      const q2 = p.q2 * 1e-6;
      const force = 8.9875517923e9 * Math.abs(q1 * q2) / (r * r);
      const field1 = 8.9875517923e9 * Math.abs(q1) / (r * r);
      const attraction = p.q1 * p.q2 < 0;
      return { force, field1, attraction, phase: elapsed, summary: `|F| = ${force.toExponential(3)} N · |E₁| = ${number(field1, 1)} N/C`, detail: `${attraction ? "Yüklər cəzb olunur" : p.q1 * p.q2 > 0 ? "Yüklər itələnir" : "Yük sıfırdır"} · r = ${number(r, 1)} m` };
    }
    if (id === taskIds[14]) {
      const resistance = p.connection === "series" ? p.r1 + p.r2 : 1 / (1 / p.r1 + 1 / p.r2);
      const current = p.voltage / resistance;
      const power = p.voltage * current;
      const branch1 = p.connection === "series" ? current : p.voltage / p.r1;
      const branch2 = p.connection === "series" ? current : p.voltage / p.r2;
      return { resistance, current, power, branch1, branch2, summary: `Rₑq = ${number(resistance, 2)} Ω · I = ${number(current, 3)} A`, detail: `P = ${number(power, 2)} W · I₁ = ${number(branch1, 3)} A · I₂ = ${number(branch2, 3)} A` };
    }
    if (id === taskIds[15]) {
      const charge = p.charge * 1e-19;
      const mass = p.mass * 1e-27;
      const velocity = p.velocity * 1e5;
      const force = charge * velocity * p.magnetic;
      const radius = mass * velocity / (charge * p.magnetic);
      return { charge, mass, velocity, force, radius, sign: p.sign === "positive" ? 1 : -1, phase: elapsed, summary: `Fᴸ = ${force.toExponential(3)} N · r = ${number(radius, 3)} m`, detail: `v = ${number(velocity / 1e6, 2)}×10⁶ m/s · B = ${number(p.magnetic, 2)} T · sağ əl qaydası ilə trayektoriya yönü təyin olunur` };
    }
    if (id === taskIds[16]) {
      const n1 = refractiveIndices[p.medium1];
      const n2 = refractiveIndices[p.medium2];
      const incident = p.angle * Math.PI / 180;
      const ratio = n1 * Math.sin(incident) / n2;
      const totalReflection = ratio > 1;
      const refracted = totalReflection ? null : Math.asin(Math.max(-1, Math.min(1, ratio)));
      const critical = n1 > n2 ? Math.asin(n2 / n1) * 180 / Math.PI : null;
      return { n1, n2, incident, refracted, totalReflection, critical, summary: totalReflection ? "Tam daxili qayıtma baş verir" : `Sınma bucağı θ₂ = ${number(refracted * 180 / Math.PI, 1)}°`, detail: `n₁ = ${number(n1, 3)} · n₂ = ${number(n2, 3)} · ${critical === null ? "kritik bucaq yoxdur" : `kritik bucaq ≈ ${number(critical, 1)}°`}` };
    }
    if (id === taskIds[18]) {
      const phase = p.phase * Math.PI / 180;
      const resultant = Math.sqrt(Math.max(0, p.amplitude1 * p.amplitude1 + p.amplitude2 * p.amplitude2 + 2 * p.amplitude1 * p.amplitude2 * Math.cos(phase)));
      const constructive = Math.cos(phase) >= 0;
      return { phase, resultant, constructive, phaseTime: elapsed * p.frequency * Math.PI * 2, summary: `Aᵣ = ${number(resultant, 2)} · ${constructive ? "interferensiya güclənir" : "interferensiya zəifləyir"}`, detail: `φ = ${number(p.phase, 0)}° · f = ${number(p.frequency, 1)} Hz · amplitudların fazadan asılı cəmi` };
    }
    const focal = p.lens === "converging" ? p.focal : -p.focal;
    const denominator = 1 / focal - 1 / p.object;
    const imageDistance = Math.abs(denominator) < 1e-9 ? Infinity : 1 / denominator;
    const magnification = Number.isFinite(imageDistance) ? -imageDistance / p.object : Infinity;
    return { focal, imageDistance, magnification, summary: `dᵢ = ${Number.isFinite(imageDistance) ? `${number(imageDistance, 2)} cm` : "∞"} · Γ = ${Number.isFinite(magnification) ? number(magnification, 2) : "∞"}`, detail: `${p.lens === "converging" ? "Toplayıcı" : "Səpici"} linza · xəyal ${imageDistance < 0 ? "xəyali və düz" : "həqiqi və tərs"}` };
  }

  function draw(id, canvas, p, elapsed, result) {
    const plot = surface(canvas);
    if (!plot) return;
    const { context: ctx, width, height } = plot;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#FFFEFC";
    ctx.fillRect(0, 0, width, height);
    ctx.textBaseline = "alphabetic";
    if (id === taskIds[0]) {
      const left = 42;
      const chartWidth = width - 58;
      const chartHeight = (height - 58) / 2;
      drawAxes(ctx, width, height, left, 28, chartWidth, chartHeight, "x(t), m");
      drawAxes(ctx, width, height, left, 34 + chartHeight, chartWidth, chartHeight, "v(t), m/s");
      const tMax = p.t;
      const sampleCount = 50;
      const xValues = Array.from({ length: sampleCount + 1 }, (_, index) => {
        const time = tMax * index / sampleCount;
        return p.v0 * time + 0.5 * p.a * time * time;
      });
      const vValues = Array.from({ length: sampleCount + 1 }, (_, index) => p.v0 + p.a * tMax * index / sampleCount);
      const maxX = Math.max(1, ...xValues.map(Math.abs));
      const maxV = Math.max(1, ...vValues.map(Math.abs));
      const progressTime = Math.min(elapsed > 0 ? elapsed : p.t, p.t);
      [[xValues, 28, chartHeight, maxX, "#7950F2"], [vValues, 34 + chartHeight, chartHeight, maxV, "#F77F00"]].forEach(([values, top, h, maximum, color]) => {
        ctx.beginPath();
        values.forEach((value, index) => {
          const x = left + chartWidth * index / sampleCount;
          const y = top + h / 2 - value / maximum * h * 0.42;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        const markIndex = Math.round(progressTime / tMax * sampleCount);
        ctx.fillStyle = "#2B9348";
        ctx.beginPath();
        ctx.arc(left + chartWidth * markIndex / sampleCount, top + h / 2 - values[markIndex] / maximum * h * 0.42, 4, 0, Math.PI * 2);
        ctx.fill();
      });
      drawText(ctx, `t = ${number(progressTime, 1)} s`, width - 90, height - 8, "#414653", 10);
    } else if (id === taskIds[1]) {
      const ground = height - 25;
      const travel = p.h > 0 ? result.y / p.h : 0;
      ctx.strokeStyle = "#8B8D98";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(40, ground);
      ctx.lineTo(width - 30, ground);
      ctx.stroke();
      ctx.strokeStyle = "#B8BBC3";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(width / 2, ground - height * 0.72);
      ctx.lineTo(width / 2, ground);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#F77F00";
      ctx.beginPath();
      ctx.arc(width / 2, ground - 20 - travel * (height * 0.65), 13, 0, Math.PI * 2);
      ctx.fill();
      drawArrow(ctx, width / 2 + 35, ground - 30 - travel * height * 0.55, width / 2 + 35, ground - 55 - travel * height * 0.55, "#3B5BDB", "v");
      drawText(ctx, `y = ${number(result.y)} m · g_eff = ${number(result.geff)} m/s²`, 12, 20);
      drawText(ctx, p.air === "on" ? "Hava müqaviməti aktivdir" : "Hava müqaviməti yoxdur", 12, 38, "#737684", 10);
    } else if (id === taskIds[2]) {
      const left = 35;
      const baseline = height - 28;
      const scaleX = (width - 70) / Math.max(1, result.range);
      const scaleY = (height - 65) / Math.max(1, result.height * 1.25);
      ctx.strokeStyle = "#737684";
      ctx.beginPath();
      ctx.moveTo(left, baseline);
      ctx.lineTo(width - 20, baseline);
      ctx.stroke();
      ctx.beginPath();
      for (let index = 0; index <= 60; index += 1) {
        const t = result.flight * index / 60;
        const x = left + p.v0 * Math.cos(p.angle * Math.PI / 180) * t * scaleX;
        const y = baseline - (p.v0 * Math.sin(p.angle * Math.PI / 180) * t - 0.5 * p.g * t * t) * scaleY;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#7950F2";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#F77F00";
      ctx.beginPath();
      ctx.arc(left + result.x * scaleX, baseline - result.y * scaleY, 8, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, `L = ${number(result.range)} m`, width - 125, 22, "#2B9348");
      drawText(ctx, `Hmax = ${number(result.height)} m`, width - 125, 40, "#2B9348");
    } else if (id === taskIds[3]) {
      const cx = width * 0.5;
      const cy = height * 0.54;
      const radius = Math.min(width, height) * 0.3;
      const angle = result.angle;
      const px = cx + radius * Math.cos(angle);
      const py = cy + radius * Math.sin(angle);
      ctx.strokeStyle = "#B8BBC3";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#7950F2";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.fillStyle = "#F77F00";
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fill();
      drawArrow(ctx, px, py, px - 35 * Math.sin(angle), py + 35 * Math.cos(angle), "#2B9348", "v");
      drawArrow(ctx, px, py, px - 45 * Math.cos(angle), py - 45 * Math.sin(angle), "#D9485F", "aₘ");
      drawText(ctx, `R = ${number(p.radius, 1)} m · ω = ${number(p.omega, 1)} rad/s`, 12, 20);
    } else if (id === taskIds[4]) {
      const angle = result.angle;
      const length = Math.min(width * 0.6, height * 1.1);
      const cx = width * 0.48;
      const cy = height * 0.6;
      const ux = Math.cos(angle);
      const uy = Math.sin(angle);
      const bx = cx + length * 0.12 * ux + Math.min(length * 0.2, result.distance * 2) * ux;
      const by = cy + length * 0.12 * uy + Math.min(length * 0.2, result.distance * 2) * uy;
      ctx.strokeStyle = "#737684";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - length * 0.42 * ux, cy - length * 0.42 * uy);
      ctx.lineTo(cx + length * 0.42 * ux, cy + length * 0.42 * uy);
      ctx.stroke();
      ctx.save();
      ctx.translate(bx, by - 8);
      ctx.rotate(angle);
      ctx.fillStyle = "#F3A847";
      ctx.fillRect(-18, -22, 36, 24);
      ctx.restore();
      drawArrow(ctx, bx, by, bx, by + 45, "#D9485F", "mg");
      drawArrow(ctx, bx, by, bx + 35 * Math.sin(angle), by - 35 * Math.cos(angle), "#3B5BDB", "N");
      drawArrow(ctx, bx, by, bx - 35 * ux, by - 35 * uy, "#2B9348", "Fₛ");
      drawText(ctx, `a = ${number(result.acceleration)} m/s²`, 12, 20);
    } else if (id === taskIds[5]) {
      const cx = width / 2;
      const equilibrium = height * 0.5;
      const displacement = result.displacement * Math.min(70, width / 5);
      const blockY = equilibrium + displacement;
      drawSpring(ctx, cx, 20, cx, 5, "#3B5BDB");
      ctx.strokeStyle = "#3B5BDB";
      ctx.beginPath();
      ctx.moveTo(cx, 20);
      ctx.lineTo(cx, blockY - 18);
      ctx.stroke();
      ctx.fillStyle = "#F3A847";
      ctx.fillRect(cx - 22, blockY - 16, 44, 32);
      ctx.strokeStyle = "#9A5A10";
      ctx.strokeRect(cx - 22, blockY - 16, 44, 32);
      drawText(ctx, `x = ${number(result.displacement)} m · T = ${number(result.period)} s`, 12, height - 12);
      drawArrow(ctx, cx + 42, blockY, cx + 42, blockY - result.displacement * 28, "#D9485F", "F = −kx");
    } else if (id === taskIds[6]) {
      const pivotX = width * 0.5;
      const pivotY = 28;
      const length = Math.min(height * 0.68, width * 0.36);
      const x = pivotX + Math.sin(result.angle) * length;
      const y = pivotY + Math.cos(result.angle) * length;
      ctx.strokeStyle = "#3B5BDB";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = "#F77F00";
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#737684";
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, `g = ${number(result.gravity, 2)} m/s² · T = ${number(result.period)} s`, 12, height - 12);
    } else if (id === taskIds[7]) {
      const center = width / 2;
      const approach = Math.min(1, elapsed / 2);
      const afterCollision = Math.max(0, elapsed - 2);
      const x1 = Math.max(25, Math.min(width - 25, center - 130 + 105 * approach + result.v1Final * 15 * afterCollision));
      const x2 = Math.max(25, Math.min(width - 25, center + 130 - 105 * approach + result.v2Final * 15 * afterCollision));
      ctx.strokeStyle = "#B8BBC3";
      ctx.beginPath();
      ctx.moveTo(15, height * 0.67);
      ctx.lineTo(width - 15, height * 0.67);
      ctx.stroke();
      ctx.fillStyle = "#3B5BDB";
      ctx.fillRect(x1 - 20, height * 0.48, 40, 35);
      ctx.fillStyle = "#F77F00";
      ctx.fillRect(x2 - 20, height * 0.48, 40, 35);
      drawText(ctx, `m₁=${number(p.m1, 1)} kg`, x1 - 27, height * 0.4, "#3B5BDB", 10);
      drawText(ctx, `m₂=${number(p.m2, 1)} kg`, x2 - 27, height * 0.4, "#F77F00", 10);
      drawText(ctx, `v₁′=${number(result.v1Final)} · v₂′=${number(result.v2Final)} m/s`, 12, 20);
    } else if (id === taskIds[8]) {
      const left = 35;
      const right = width - 35;
      const ground = height - 30;
      const rail = ctx.createLinearGradient(left, ground, right, ground - height * 0.6);
      rail.addColorStop(0, "#00A892");
      rail.addColorStop(0.5, "#3B5BDB");
      rail.addColorStop(1, "#A855F7");
      ctx.beginPath();
      ctx.moveTo(left, ground - 5);
      ctx.bezierCurveTo(width * 0.3, ground - 5, width * 0.25, 30, width * 0.5, 40);
      ctx.bezierCurveTo(width * 0.7, 45, width * 0.65, ground - 15, right, ground - 15);
      ctx.strokeStyle = rail;
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.stroke();
      const carX = left + (right - left) * result.position / 100;
      const carY = ground - 18 - Math.sin(Math.PI * result.position / 100) * (height * 0.6);
      const car = ctx.createLinearGradient(carX - 12, carY - 10, carX + 12, carY + 5);
      car.addColorStop(0, "#FDE68A");
      car.addColorStop(1, "#F97316");
      ctx.fillStyle = car;
      ctx.fillRect(carX - 12, carY - 10, 24, 15);
      const barX = width - 130;
      const barHeight = 95;
      ctx.fillStyle = "rgba(249, 115, 22, .9)";
      ctx.fillRect(barX, ground - barHeight * result.kinetic / result.total, 20, barHeight * result.kinetic / result.total);
      ctx.fillStyle = "rgba(59, 91, 219, .9)";
      ctx.fillRect(barX + 30, ground - barHeight * result.potential / result.total, 20, barHeight * result.potential / result.total);
      ctx.strokeStyle = "rgba(125, 137, 160, .3)";
      ctx.strokeRect(barX, ground - barHeight, 20, barHeight);
      ctx.strokeRect(barX + 30, ground - barHeight, 20, barHeight);
      drawText(ctx, "Eₖ", barX - 2, ground + 15, "#F77F00", 10);
      drawText(ctx, "Eₚ", barX + 32, ground + 15, "#3B5BDB", 10);
      drawText(ctx, `Eₖ + Eₚ = ${number(result.total / 1000, 1)} kJ`, 12, 19, "#465268", 10);
    } else if (id === taskIds[9]) {
      const tankX = width * 0.2;
      const tankY = height * 0.12;
      const tankWidth = width * 0.6;
      const tankHeight = height * 0.72;
      const waterY = tankY + tankHeight * 0.45;
      const objectHeight = tankHeight * 0.38;
      const submergedHeight = objectHeight * result.fraction;
      ctx.strokeStyle = "#737684";
      ctx.lineWidth = 2;
      ctx.strokeRect(tankX, tankY, tankWidth, tankHeight);
      ctx.fillStyle = "#B8E2F2";
      ctx.fillRect(tankX + 2, waterY, tankWidth - 4, tankY + tankHeight - waterY - 2);
      ctx.strokeStyle = "#3B5BDB";
      ctx.beginPath();
      ctx.moveTo(tankX, waterY);
      ctx.lineTo(tankX + tankWidth, waterY);
      ctx.stroke();
      ctx.fillStyle = "#F3A847";
      ctx.fillRect(width / 2 - 30, waterY - (objectHeight - submergedHeight), 60, objectHeight);
      drawText(ctx, `${number(result.fraction * 100, 1)}% batıb`, width / 2 - 35, height - 12);
    } else if (id === taskIds[10]) {
      const tankX = width * 0.08;
      const waterY = height * 0.24;
      ctx.strokeStyle = "#737684";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tankX, waterY);
      ctx.lineTo(tankX, height - 20);
      ctx.lineTo(width * 0.68, height - 20);
      ctx.stroke();
      ctx.fillStyle = "#B8E2F2";
      ctx.fillRect(tankX + 3, waterY, width * 0.6, height - waterY - 23);
      ctx.strokeStyle = "#3B5BDB";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(width * 0.48, waterY);
      ctx.lineTo(width * 0.48, height - 20);
      ctx.stroke();
      ctx.setLineDash([]);
      drawArrow(ctx, width * 0.48 + 14, waterY + 10, width * 0.48 + 14, height * 0.72, "#D9485F", "p");
      const pistonX = width * 0.76;
      ctx.strokeStyle = "#737684";
      ctx.strokeRect(pistonX, height * 0.35, width * 0.15, height * 0.45);
      ctx.fillStyle = "#F3A847";
      ctx.fillRect(pistonX + 12, height * 0.53, width * 0.12, 20);
      drawArrow(ctx, pistonX + width * 0.06, height * 0.42, pistonX + width * 0.06, height * 0.52, "#2B9348", `F₂ ${number(result.outputForce, 0)}N`);
      drawText(ctx, `p = ρgh = ${number(result.pressure / 1000)} kPa`, 12, 18);
    } else if (id === taskIds[11]) {
      const boxX = width * 0.28;
      const boxY = height * 0.25;
      const boxWidth = width * 0.42;
      const boxHeight = height * 0.63;
      const process = p.process;
      const pistonY = process === "isobaric" ? boxY + boxHeight * (1 - Math.min(1, p.change / 2)) : process === "isothermal" ? boxY + boxHeight * (1 - Math.min(1, p.change / 2)) : boxY + boxHeight * 0.35;
      ctx.strokeStyle = "#737684";
      ctx.lineWidth = 3;
      ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);
      ctx.fillStyle = "#B8E2F2";
      ctx.fillRect(boxX + 2, pistonY, boxWidth - 4, boxY + boxHeight - pistonY - 2);
      ctx.fillStyle = "#3B5BDB";
      ctx.fillRect(boxX - 5, pistonY - 9, boxWidth + 10, 12);
      for (let index = 0; index < 14; index += 1) {
        const x = boxX + 14 + (index * 37 % Math.max(25, boxWidth - 28));
        const y = pistonY + 20 + (index * 29 % Math.max(20, boxY + boxHeight - pistonY - 30));
        ctx.fillStyle = index % 2 ? "#F77F00" : "#7950F2";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      drawText(ctx, result.title, 12, 20);
      drawText(ctx, `P=${number(result.pressure)} kPa · V=${number(result.volume)} L · T=${number(result.temperature)} K`, 12, height - 12, "#414653", 10);
    } else if (id === taskIds[12]) {
      const left = 40;
      const top = 25;
      const chartWidth = width - 65;
      const chartHeight = height - 58;
      const totalEnergyPerKg = 2100 * 20 + 334000 + 4200 * 100 + 2260000;
      drawAxes(ctx, width, height, left, top + 8, chartWidth, chartHeight, "T, °C");
      const meltStart = 2100 * 20 / totalEnergyPerKg;
      const meltEnd = (2100 * 20 + 334000) / totalEnergyPerKg;
      const boilStart = (2100 * 20 + 334000 + 4200 * 100) / totalEnergyPerKg;
      const points = [
        [0, 0], [meltStart, 1 / 6], [meltEnd, 1 / 6], [boilStart, 1], [1, 1]
      ];
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        const px = left + x * chartWidth;
        const py = top + 8 + chartHeight * (1 - y);
        if (index === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = "#F77F00";
      ctx.lineWidth = 3;
      ctx.stroke();
      const markerX = left + result.fraction * chartWidth;
      ctx.fillStyle = "#3B5BDB";
      ctx.beginPath();
      const temperatureProgress = Math.max(0, Math.min(1, (result.stage.temperature + 20) / 120));
      ctx.arc(markerX, top + 8 + chartHeight * (1 - temperatureProgress), 6, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, result.stage.label, left, height - 10, "#414653", 10);
    } else if (id === taskIds[13]) {
      const y = height / 2;
      const x1 = width * 0.3;
      const x2 = width * 0.7;
      const sign1 = Math.sign(p.q1);
      const sign2 = Math.sign(p.q2);
      ctx.strokeStyle = "#B8BBC3";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
      ctx.stroke();
      ctx.setLineDash([]);
      [[x1, sign1, "#3B5BDB", `q₁ ${number(p.q1, 0)}μC`], [x2, sign2, "#D9485F", `q₂ ${number(p.q2, 0)}μC`]].forEach(([x, sign, color, label]) => {
        ctx.fillStyle = sign === 0 ? "#737684" : color;
        ctx.beginPath();
        ctx.arc(x, y, 23, 0, Math.PI * 2);
        ctx.fill();
        drawText(ctx, sign < 0 ? "−" : "+", x - 5, y + 6, "#FFF", 18);
        drawText(ctx, label, x - 38, y + 45, "#414653", 10);
      });
      drawArrow(ctx, x1 + 28, y - 18, x1 + (result.attraction ? 65 : 10), y - 18, "#2B9348", "F");
      drawText(ctx, `r = ${number(p.distance, 1)} m`, width / 2 - 30, y - 14, "#737684", 10);
    } else if (id === taskIds[14]) {
      const left = width * 0.2;
      const right = width * 0.8;
      const top = height * 0.28;
      const bottom = height * 0.72;
      ctx.strokeStyle = "#414653";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(right, top);
      ctx.lineTo(right, bottom);
      ctx.lineTo(left, bottom);
      ctx.lineTo(left, top);
      ctx.stroke();
      ctx.fillStyle = "#F77F00";
      ctx.fillRect(left - 9, height * 0.42, 18, 55);
      drawText(ctx, "+", left - 4, height * 0.42 - 5, "#D9485F", 14);
      const resistor = (x, y, label) => {
        ctx.strokeStyle = "#7950F2";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 31, y);
        ctx.lineTo(x - 22, y - 9);
        ctx.lineTo(x - 12, y + 9);
        ctx.lineTo(x - 2, y - 9);
        ctx.lineTo(x + 8, y + 9);
        ctx.lineTo(x + 18, y - 9);
        ctx.lineTo(x + 28, y);
        ctx.stroke();
        drawText(ctx, label, x - 18, y + 27, "#414653", 10);
      };
      if (p.connection === "series") {
        resistor(width * 0.5, top, "R₁");
        resistor(width * 0.5, bottom, "R₂");
      } else {
        resistor(left, height * 0.5, "R₁");
        resistor(right, height * 0.5, "R₂");
      }
      drawArrow(ctx, width * 0.35, top - 15, width * 0.55, top - 15, "#2B9348", `I ${number(result.current, 2)}A`);
      drawText(ctx, `${p.connection === "series" ? "Ardıcıl" : "Paralel"} · P = ${number(result.power, 2)} W`, 12, 20);
    } else if (id === taskIds[15]) {
      const cx = width * 0.5;
      const cy = height * 0.52;
      const radius = Math.min(width, height) * 0.28;
      const angle = result.sign * elapsed * 1.2;
      ctx.strokeStyle = "#3B5BDB";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let index = 0; index < 7; index += 1) {
        const phase = angle + index * 0.6;
        const x = cx + radius * Math.cos(phase);
        const y = cy + radius * Math.sin(phase) + Math.sin(phase * 2) * 12;
        ctx.fillStyle = "#F77F00";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      drawArrow(ctx, width - 65, 50, width - 65, 105, "#7950F2", "B");
      drawText(ctx, `q ${p.sign === "positive" ? "+" : "−"} · r = ${number(result.radius, 3)} m`, 12, 20);
    } else if (id === taskIds[16]) {
      const boundary = height * 0.53;
      const cx = width * 0.52;
      const angle = result.incident;
      const length = Math.min(width * 0.35, height * 0.42);
      ctx.fillStyle = "#EAF6FC";
      ctx.fillRect(0, boundary, width, height - boundary);
      ctx.strokeStyle = "#3B5BDB";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(10, boundary);
      ctx.lineTo(width - 10, boundary);
      ctx.stroke();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, 18);
      ctx.lineTo(cx, height - 10);
      ctx.strokeStyle = "#737684";
      ctx.stroke();
      ctx.setLineDash([]);
      const incX = cx - Math.sin(angle) * length;
      const incY = boundary - Math.cos(angle) * length;
      drawArrow(ctx, incX, incY, cx, boundary, "#F77F00", "θ₁");
      if (result.totalReflection) {
        drawArrow(ctx, cx, boundary, cx + Math.sin(angle) * length, boundary - Math.cos(angle) * length, "#D9485F", "qayıdan şüa");
      } else {
        const spectrum = ["#EF4444", "#F97316", "#EAB308", "#22A06B", "#06B6D4", "#3B82F6", "#8B5CF6"];
        spectrum.forEach((color, index) => {
          const rayAngle = result.refracted * (1 + (index - 3) * 0.018);
          ctx.beginPath();
          ctx.moveTo(cx, boundary);
          ctx.lineTo(cx + Math.sin(rayAngle) * length, boundary + Math.cos(rayAngle) * length);
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.6;
          ctx.shadowColor = color;
          ctx.shadowBlur = 5;
          ctx.stroke();
        });
        ctx.shadowBlur = 0;
        drawText(ctx, "Qırmızı → bənövşəyi spektr", cx + 12, boundary + Math.min(length * 0.82, height * 0.35), "#465268", 9);
      }
      drawText(ctx, `${p.medium1} (n=${number(result.n1, 3)})`, 12, 20);
      drawText(ctx, `${p.medium2} (n=${number(result.n2, 3)})`, 12, height - 12);
    } else if (id === taskIds[18]) {
      const left = 42;
      const right = width - 24;
      const centerY = height * 0.4;
      const bottomY = height * 0.78;
      const amplitudeScale = height * 0.13;
      const phaseOffset = result.phaseTime;
      const phaseDifference = result.phase;
      const waveGradient = ctx.createLinearGradient(0, 0, width, height);
      waveGradient.addColorStop(0, "rgba(6, 182, 212, .08)");
      waveGradient.addColorStop(0.5, "rgba(168, 85, 247, .08)");
      waveGradient.addColorStop(1, "rgba(225, 78, 132, .08)");
      ctx.fillStyle = waveGradient;
      ctx.fillRect(0, 0, width, height);
      const drawWave = (color, offset, amplitude, baseline, lineWidth) => {
        ctx.beginPath();
        for (let index = 0; index <= 180; index += 1) {
          const ratio = index / 180;
          const x = left + (right - left) * ratio;
          const phase = ratio * Math.PI * 2 * p.frequency * 2 - phaseOffset + offset;
          const y = baseline - amplitude * amplitudeScale * Math.sin(phase);
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.shadowColor = color;
        ctx.shadowBlur = lineWidth > 2 ? 5 : 0;
        ctx.stroke();
        ctx.shadowBlur = 0;
      };
      drawWave("#06B6D4", 0, p.amplitude1, centerY, 2);
      drawWave("#F97316", phaseDifference, p.amplitude2, centerY, 2);
      drawWave("#A855F7", phaseDifference / 2, result.resultant, bottomY, 3);
      drawText(ctx, "Dalğa 1", left, 18, "#0891B2", 9);
      drawText(ctx, "Dalğa 2", left + 58, 18, "#EA580C", 9);
      drawText(ctx, "Cəmi", left + 116, 18, "#9333EA", 9);
      drawText(ctx, `Aᵣ = ${number(result.resultant, 2)} · ${result.constructive ? "konstruktiv" : "destruktiv"} interferensiya`, left, height - 11, "#465268", 10);
    } else {
      const center = width * 0.52;
      const axisY = height * 0.58;
      const scale = Math.min(width / 80, 8);
      const objectX = center - Math.min(p.object, 55) * scale;
      const objectHeight = 50;
      const imageDistance = Number.isFinite(result.imageDistance) ? Math.max(-55, Math.min(55, result.imageDistance)) : 55;
      const imageX = center + imageDistance * scale;
      ctx.strokeStyle = "#737684";
      ctx.beginPath();
      ctx.moveTo(15, axisY);
      ctx.lineTo(width - 15, axisY);
      ctx.stroke();
      ctx.fillStyle = "#3B5BDB";
      ctx.fillRect(center - 4, axisY - height * 0.35, 8, height * 0.7);
      drawArrow(ctx, objectX, axisY, objectX, axisY - objectHeight, "#F77F00", "cisim");
      const imageHeight = Number.isFinite(result.magnification) ? Math.max(-75, Math.min(75, objectHeight * result.magnification)) : 65;
      drawArrow(ctx, imageX, axisY, imageX, axisY - imageHeight, "#2B9348", "xəyal");
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#B8BBC3";
      ctx.beginPath();
      ctx.moveTo(objectX, axisY - objectHeight);
      ctx.lineTo(center, axisY - objectHeight);
      ctx.lineTo(imageX, axisY - imageHeight);
      ctx.stroke();
      ctx.setLineDash([]);
      drawText(ctx, `${p.lens === "converging" ? "Toplayıcı" : "Səpici"} linza · f = ${number(result.focal, 0)} cm`, 12, 20);
    }
  }

  function initialize(root, bind, markReady) {
    const cleanups = [];
    definitions.forEach((simulation) => {
      const card = root.querySelector(`[data-physics-card="${simulation.id}"]`);
      if (!card) return;
      const canvas = card.querySelector("[data-physics-canvas]");
      const summary = card.querySelector(`[data-physics-summary="${simulation.id}"]`);
      const detail = card.querySelector(`[data-physics-detail="${simulation.id}"]`);
      const formula = card.querySelector("[data-physics-formula]");
      const startButton = card.querySelector('[data-physics-action="start"]');
      const stopButton = card.querySelector('[data-physics-action="stop"]');
      let elapsed = 0;
      let running = false;
      let previousTime = null;
      let frameId = null;

      function currentValues() {
        return controlsFor(card, simulation);
      }

      function update(ready) {
        const params = currentValues();
        const result = calculate(simulation.id, params, elapsed, running);
        summary.textContent = result.summary;
        detail.textContent = result.detail;
        formula.textContent = simulation.formula;
        simulation.controls.forEach((control) => {
          const output = card.querySelector(`[data-physics-output="${simulation.id}:${control.key}"]`);
          if (output) output.textContent = `${params[control.key]}${control.unit || ""}`;
        });
        draw(simulation.id, canvas, params, elapsed, result);
        if (ready) markReady(simulation.id, "Parametrləri dəyişdin və hesablamaları müşahidə etdin.");
      }

      function duration(params) {
        if (simulation.id === taskIds[0]) return params.t;
        if (simulation.id === taskIds[1]) return Math.max(2, (params.v0 + Math.sqrt(params.v0 * params.v0 + 2 * params.g * params.h)) / params.g + 0.5);
        if (simulation.id === taskIds[2]) return Math.max(2, 2 * params.v0 * Math.sin(params.angle * Math.PI / 180) / params.g + 0.5);
        if (simulation.id === taskIds[12]) {
          const energy = params.mass * (2100 * 20 + 334000 + 4200 * 100 + 2260000);
          return Math.max(8, Math.min(22, energy / (params.power * 120)));
        }
        return simulation.id === taskIds[7] ? 4 : 12;
      }

      function stop() {
        running = false;
        previousTime = null;
        if (frameId !== null) cancelAnimationFrame(frameId);
        frameId = null;
        startButton.disabled = false;
        stopButton.disabled = true;
        update(false);
      }

      function animate(timestamp) {
        if (!running) return;
        if (previousTime !== null) elapsed += Math.min((timestamp - previousTime) / 1000, 0.08);
        previousTime = timestamp;
        update(false);
        if (elapsed >= duration(currentValues())) {
          running = false;
          frameId = null;
          startButton.disabled = false;
          stopButton.disabled = true;
          markReady(simulation.id, "Simulyasiyanı sona qədər izlədin.");
          return;
        }
        frameId = requestAnimationFrame(animate);
      }

      function start() {
        if (running) return;
        if (elapsed >= duration(currentValues())) elapsed = 0;
        running = true;
        previousTime = null;
        startButton.disabled = true;
        stopButton.disabled = false;
        markReady(simulation.id, "Simulyasiya işləyir; hesablamalar real vaxtda yenilənir.");
        frameId = requestAnimationFrame(animate);
      }

      function reset() {
        simulation.controls.forEach((control) => {
          const input = card.querySelector(`[data-physics-control="${simulation.id}:${control.key}"]`);
          input.value = control.value;
        });
        if (running) stop();
        elapsed = 0;
        update(true);
        card.querySelector(`[data-lab-status="${simulation.id}"]`).textContent = "Parametrlər ilkin vəziyyətə qaytarıldı.";
      }

      simulation.controls.forEach((control) => {
        const input = card.querySelector(`[data-physics-control="${simulation.id}:${control.key}"]`);
        bind(input, control.type === "select" ? "change" : "input", () => update(true));
      });
      bind(startButton, "click", start);
      bind(stopButton, "click", stop);
      bind(card.querySelector('[data-physics-action="reset"]'), "click", reset);
      bind(window, "resize", () => update(false));
      update(false);
      cleanups.push(() => {
        running = false;
        if (frameId !== null) cancelAnimationFrame(frameId);
      });
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }

  window.STUDYHUB_PHYSICS_SIMULATIONS = { render, initialize, tasks: taskMetadata };
})();
