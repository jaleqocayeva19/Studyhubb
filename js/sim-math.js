(() => {
  const taskIds = [
    "math-linear-function",
    "math-quadratic-parabola",
    "function-transformations-lab",
    "polynomial-roots-simulator",
    "math-rational-asymptotes",
    "math-exponential-log-symmetry",
    "math-unit-circle-trig",
    "math-sine-cosine-law",
    "number-line-roots-visualizer",
    "math-complex-plane",
    "math-vector-operations",
    "math-circle-tangent",
    "math-regular-polygons",
    "math-solids",
    "math-limits",
    "math-derivative-tangent",
    "math-riemann-integral",
    "math-galton-board",
    "math-probability-playground"
  ];
  const gradeLabels = { 7: "7-ci", 8: "8-ci", 9: "9-cu", 10: "10-cu", 11: "11-ci" };
  const transformations = {
    quadratic: { name: "x²", fn: (x) => x * x },
    absolute: { name: "|x|", fn: (x) => Math.abs(x) },
    cubic: { name: "x³", fn: (x) => x * x * x },
    squareRoot: { name: "√x", fn: (x) => x < 0 ? NaN : Math.sqrt(x) },
    reciprocal: { name: "1/x", fn: (x) => Math.abs(x) < 0.04 ? NaN : 1 / x }
  };
  const definitions = [
    {
      id: taskIds[0], grade: "8", title: "Xətti Funksiya və Bucaq Əmsalı", topic: "y = kx + b",
      formula: "y = kx + b  ·  Ox kəsişməsi: x = −b/k  ·  meyl bucağı: α = arctan(k)",
      controls: [
        { key: "slope", label: "Bucaq əmsalı k", min: -5, max: 5, step: 0.1, value: 1, unit: "" },
        { key: "intercept", label: "Oy kəsişməsi b", min: -5, max: 5, step: 0.1, value: 0, unit: "" }
      ]
    },
    {
      id: taskIds[1], grade: "9", title: "Kvadratik Funksiya və Parabola Araşdırıcısı", topic: "Diskriminant və təpə nöqtəsi",
      formula: "y = ax² + bx + c  ·  D = b² − 4ac  ·  xₜ = −b/(2a)",
      controls: [
        { key: "a", label: "Əmsal a", min: -3, max: 3, step: 0.1, value: 1, unit: "" },
        { key: "b", label: "Əmsal b", min: -5, max: 5, step: 0.1, value: 0, unit: "" },
        { key: "c", label: "Əmsal c", min: -5, max: 5, step: 0.1, value: -2, unit: "" }
      ]
    },
    {
      id: taskIds[2], grade: "10", title: "Funksiyaların Qrafik Çevrilmələri", topic: "Üfüqi və şaquli çevrilmələr",
      formula: "y = k·f(x − m) + n  ·  m: üfüqi, n: şaquli sürüşmə, k: dartılma və əks etdirmə",
      controls: [
        { key: "function", label: "Əsas funksiya f(x)", type: "select", value: "quadratic", options: [["quadratic", "x²"], ["absolute", "|x|"], ["cubic", "x³"], ["squareRoot", "√x"], ["reciprocal", "1/x"]] },
        { key: "horizontal", label: "Üfüqi sürüşmə m", min: -5, max: 5, step: 0.5, value: 0, unit: "" },
        { key: "vertical", label: "Şaquli sürüşmə n", min: -5, max: 5, step: 0.5, value: 0, unit: "" },
        { key: "scale", label: "Əmsal k", min: -3, max: 3, step: 0.25, value: 1, unit: "" }
      ]
    },
    {
      id: taskIds[3], grade: "11", title: "Çoxhədlilərin Kökləri və Bezu Teoremi", topic: "Kub çoxhədlilər",
      formula: "P(x) = ax³ + bx² + cx + d  ·  P(x) = (x − m)Q(x) + P(m)",
      controls: [
        { key: "a", label: "Əmsal a", min: -2, max: 2, step: 0.1, value: 1, unit: "" },
        { key: "b", label: "Əmsal b", min: -4, max: 4, step: 0.1, value: 0, unit: "" },
        { key: "c", label: "Əmsal c", min: -8, max: 8, step: 0.1, value: -3, unit: "" },
        { key: "d", label: "Əmsal d", min: -10, max: 10, step: 0.1, value: 0, unit: "" },
        { key: "point", label: "Yoxlama nöqtəsi m", min: -5, max: 5, step: 0.1, value: 1, unit: "" }
      ]
    },
    {
      id: taskIds[4], grade: "11", title: "Rasional Funksiyalar və Asimptotlar", topic: "Kəsr-rasional funksiya",
      formula: "y = (ax + b)/(cx + d)  ·  şaquli asimptot x = −d/c  ·  üfüqi asimptot y = a/c",
      controls: [
        { key: "a", label: "Əmsal a", min: -4, max: 4, step: 0.1, value: 1, unit: "" },
        { key: "b", label: "Əmsal b", min: -5, max: 5, step: 0.1, value: 0, unit: "" },
        { key: "c", label: "Əmsal c", min: -3, max: 3, step: 0.1, value: 1, unit: "" },
        { key: "d", label: "Əmsal d", min: -5, max: 5, step: 0.1, value: 0, unit: "" }
      ]
    },
    {
      id: taskIds[5], grade: "10", title: "Üstlü və Loqarifmik Funksiyalar Simmetriyası", topic: "Tərs funksiyalar",
      formula: "y = aˣ və y = logₐx tərs funksiyalardır; qrafiklər y = x düz xəttinə görə simmetrikdir",
      controls: [{ key: "base", label: "Əsas a (a > 1)", min: 1.2, max: 4, step: 0.1, value: 2, unit: "" }]
    },
    {
      id: taskIds[6], grade: "10", title: "Vahid Çevrə və Triqonometrik Funksiyalar", topic: "sin α, cos α və tg α",
      formula: "sin²α + cos²α = 1  ·  tg α = sin α / cos α",
      controls: [{ key: "angle", label: "Bucaq α", min: -360, max: 360, step: 1, value: 45, unit: "°" }]
    },
    {
      id: taskIds[7], grade: "10", title: "Sinuslar və Kosinuslar Teoremi Üçbucaq Konstruktoru", topic: "Üçbucağın tərəf və bucaqları",
      formula: "c² = a² + b² − 2ab·cos C  ·  a/sin A = b/sin B = c/sin C",
      controls: [
        { key: "sideA", label: "Tərəf a", min: 2, max: 10, step: 0.5, value: 6, unit: "" },
        { key: "sideB", label: "Tərəf b", min: 2, max: 10, step: 0.5, value: 7, unit: "" },
        { key: "angleC", label: "Daxili bucaq C", min: 20, max: 150, step: 1, value: 60, unit: "°" }
      ]
    },
    {
      id: taskIds[8], grade: "9", title: "Ədəd Oxu, İntervallar və n-ci Dərəcədən Kök", topic: "Birləşmə və kəsişmə",
      formula: "A ∪ B: ən kiçik interval  ·  A ∩ B: ortaq hissə  ·  a = ⌊ⁿ√a⌋ + {ⁿ√a}",
      controls: [
        { key: "aStart", label: "A intervalı: sol", min: -10, max: 10, step: 1, value: -5, unit: "" },
        { key: "aEnd", label: "A intervalı: sağ", min: -10, max: 10, step: 1, value: 2, unit: "" },
        { key: "bStart", label: "B intervalı: sol", min: -10, max: 10, step: 1, value: 0, unit: "" },
        { key: "bEnd", label: "B intervalı: sağ", min: -10, max: 10, step: 1, value: 7, unit: "" },
        { key: "radicand", label: "Kökaltı a", min: -100, max: 100, step: 1, value: 10, unit: "" },
        { key: "degree", label: "Kökün dərəcəsi n", min: 2, max: 5, step: 1, value: 2, unit: "" }
      ]
    },
    {
      id: taskIds[9], grade: "11", title: "Kompleks Ədədlər Müstəvisi", topic: "Modul, arqument və qoşma ədəd",
      formula: "z = a + bi  ·  |z| = √(a² + b²)  ·  z̄ = a − bi",
      controls: [
        { key: "real", label: "Həqiqi hissə a", min: -5, max: 5, step: 0.1, value: 3, unit: "" },
        { key: "imaginary", label: "Xəyali hissə b", min: -5, max: 5, step: 0.1, value: 4, unit: "" }
      ]
    },
    {
      id: taskIds[10], grade: "9", title: "Müstəvi Vektorlar Üzərində Əməllər", topic: "Skalyar hasil və vektor bucağı",
      formula: "a ± b = (aₓ ± bₓ, aᵧ ± bᵧ)  ·  a·b = |a||b|cos θ",
      controls: [
        { key: "ax", label: "Vektor aₓ", min: -5, max: 5, step: 0.5, value: 3, unit: "" },
        { key: "ay", label: "Vektor aᵧ", min: -5, max: 5, step: 0.5, value: 2, unit: "" },
        { key: "bx", label: "Vektor bₓ", min: -5, max: 5, step: 0.5, value: 1, unit: "" },
        { key: "by", label: "Vektor bᵧ", min: -5, max: 5, step: 0.5, value: 4, unit: "" }
      ]
    },
    {
      id: taskIds[11], grade: "9", title: "Çevrənin Tənliyi və Toxunanlar", topic: "Mərkəz, radius və kəsən",
      formula: "(x − a)² + (y − b)² = R²  ·  d(mərkəz, xətt) = |mx₀ − y₀ + k|/√(m² + 1)",
      controls: [
        { key: "centerX", label: "Mərkəzin x koordinatı a", min: -5, max: 5, step: 0.5, value: 0, unit: "" },
        { key: "centerY", label: "Mərkəzin y koordinatı b", min: -5, max: 5, step: 0.5, value: 0, unit: "" },
        { key: "radius", label: "Radius R", min: 1, max: 8, step: 0.5, value: 4, unit: "" },
        { key: "lineSlope", label: "Düz xəttin meyli m", min: -3, max: 3, step: 0.1, value: 0.5, unit: "" },
        { key: "lineIntercept", label: "Düz xəttin sərbəst həddi k", min: -5, max: 5, step: 0.1, value: 1, unit: "" }
      ]
    },
    {
      id: taskIds[12], grade: "9", title: "Düzgün Çoxbucaqlılar və Çevrələr", topic: "Daxilə və xaricə çəkilmiş çevrə",
      formula: "α = (n − 2)·180°/n  ·  S = nR²·sin(360°/n)/2",
      controls: [
        { key: "sides", label: "Tərəflərin sayı n", min: 3, max: 12, step: 1, value: 6, unit: "" },
        { key: "radius", label: "Xaricə çəkilmiş çevrənin radiusu R", min: 1, max: 8, step: 0.5, value: 4, unit: "" }
      ]
    },
    {
      id: taskIds[13], grade: "11", title: "Fırlanma Fiqurları — Silindr, Konus, Kürə", topic: "Yan səth və həcm",
      formula: "Silindr: V = πR²H  ·  Konus: V = πR²H/3  ·  Kürə: V = 4πR³/3",
      controls: [
        { key: "solid", label: "Fırlanma fiquru", type: "select", value: "cylinder", options: [["cylinder", "Silindr"], ["cone", "Konus"], ["sphere", "Kürə"]] },
        { key: "radius", label: "Radius R", min: 1, max: 10, step: 0.5, value: 4, unit: "" },
        { key: "height", label: "Hündürlük H", min: 1, max: 20, step: 0.5, value: 8, unit: "" }
      ]
    },
    {
      id: taskIds[14], grade: "11", title: "Limit və Kəsilməzlik Vizualizatoru", topic: "X nöqtəsinə yaxınlaşma",
      formula: "limₓ→ₓ₀ f(x)  ·  nöqtədəki boşluq limiti dəyişməyə bilər",
      controls: [
        { key: "function", label: "Funksiya", type: "select", value: "removable", options: [["square", "f(x) = x²"], ["sinc", "f(x) = sin(x)/x"], ["removable", "f(x) = (x² − x₀²)/(x − x₀)"]] },
        { key: "point", label: "Yaxınlaşma nöqtəsi x₀", min: -3, max: 3, step: 0.1, value: 1, unit: "" }
      ]
    },
    {
      id: taskIds[15], grade: "11", title: "Törəmənin Həndəsi Mənası — Toxunan", topic: "Ani dəyişmə sürəti",
      formula: "f′(x₀) = limₕ→₀ [f(x₀ + h) − f(x₀)]/h  ·  toxunan: y − f(x₀) = f′(x₀)(x − x₀)",
      controls: [
        { key: "function", label: "Funksiya", type: "select", value: "square", options: [["square", "f(x) = x²"], ["cube", "f(x) = x³/4"], ["sine", "f(x) = sin(x)"]] },
        { key: "point", label: "Nöqtə x₀", min: -4, max: 4, step: 0.1, value: 1, unit: "" }
      ]
    },
    {
      id: taskIds[16], grade: "11", title: "Müəyyən İnteqral və Riman Cəmi", topic: "Əyrixətli trapesiyanın sahəsi",
      formula: "∫ₐᵇ f(x)dx ≈ Σ f(xᵢ*)Δx  ·  Riman düzbucaqlılarının sayı n = 2…100",
      controls: [
        { key: "function", label: "Funksiya", type: "select", value: "square", options: [["square", "f(x) = x²"], ["sine", "f(x) = sin(x)"], ["linear", "f(x) = x"]] },
        { key: "start", label: "İnteqralın aşağı həddi a", min: -4, max: 4, step: 0.1, value: 0, unit: "" },
        { key: "end", label: "İnteqralın yuxarı həddi b", min: -4, max: 4, step: 0.1, value: 2, unit: "" },
        { key: "rectangles", label: "Düzbucaqlıların sayı n", min: 2, max: 100, step: 1, value: 20, unit: "" }
      ]
    },
    {
      id: taskIds[17], grade: "11", title: "Ehtimal Nəzəriyyəsi — Qalton Taxtası", topic: "Binomial və normal paylanma",
      formula: "X ~ Bin(n, ½)  ·  E(X) = n/2  ·  σ = √n/2",
      controls: [
        { key: "rows", label: "Sıra sayı n", min: 6, max: 12, step: 1, value: 8, unit: "" },
        { key: "balls", label: "Kürəciklərin sayı", min: 50, max: 300, step: 25, value: 100, unit: "" }
      ]
    },
    {
      id: taskIds[18], grade: "9", title: "Ehtimal Laboratoriyası — Zər, Sikkə və Rəngli Şarlar", topic: "Statistika · eksperiment və nəzəri ehtimal",
      formula: "Təcrübə tezliyi → nəzəri ehtimala yaxınlaşır; zər, sikkə və 10 rəngli şar nümunəsi",
      controls: [
        { key: "mode", label: "Təcrübə növü", type: "select", value: "dice", options: [["dice", "Zər · 6 tərəf"], ["coin", "Sikkə · gerb/yazı"], ["balls", "Rəngli şarlar · 5:3:1:1"]] },
        { key: "trials", label: "Təcrübələrin sayı", min: 50, max: 500, step: 50, value: 200, unit: "" }
      ]
    }
  ];

  const taskMetadata = definitions.map((simulation) => ({
    id: simulation.id,
    title: simulation.title,
    subject: "Riyaziyyat",
    topic: simulation.topic,
    grade: simulation.grade
  }));

  function format(value, digits) {
    return Number(value).toFixed(digits === undefined ? 2 : digits);
  }

  function rangeControl(simulation, control) {
    return `<label class="simulation-range-control"><span>${control.label}<output data-math-output="${simulation.id}:${control.key}">${control.value}${control.unit || ""}</output></span><input type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" data-math-control="${simulation.id}:${control.key}"></label>`;
  }

  function selectControl(simulation, control) {
    const options = control.options.map(([value, label]) => `<option value="${value}"${value === control.value ? " selected" : ""}>${label}</option>`).join("");
    return `<label class="simulation-select-control">${control.label}<select data-math-control="${simulation.id}:${control.key}">${options}</select></label>`;
  }

  function renderCard(simulation, completionButton) {
    const controls = simulation.controls.map((control) => control.type === "select" ? selectControl(simulation, control) : rangeControl(simulation, control)).join("");
    return `<article class="lab-card offline-lab-card simulation-lab-card math-simulation-card" data-lab-subject="Riyaziyyat" data-grade="${simulation.grade}" data-simulation-id="${simulation.id}" data-math-card="${simulation.id}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#7950F2">∿</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <div class="sim-card-badges"><span class="sim-subject-badge">Riyaziyyat</span><span class="sim-grade-badge">${gradeLabels[simulation.grade]} sinif</span></div>
      <p class="eyebrow">${simulation.topic}</p><h3>${simulation.title}</h3>
      <div class="simulation-equation" data-math-formula>${simulation.formula}</div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="250" data-math-canvas="${simulation.id}" aria-label="${simulation.title} koordinat və həndəsə vizuallaşdırması"></canvas></div>
      <div class="simulation-readout" aria-live="polite"><strong data-math-summary="${simulation.id}"></strong><span data-math-detail="${simulation.id}"></span></div>
      <div class="simulation-controls">${controls}</div>
      <div class="motion-controls math-actions"><button class="primary-button" type="button" data-math-action="start" data-math-id="${simulation.id}">Başlat ▶</button><button class="secondary-button" type="button" data-math-action="stop" data-math-id="${simulation.id}" disabled>DayandırⅡ</button><button class="secondary-button" type="button" data-math-action="reset" data-math-id="${simulation.id}">Sıfırla ↺</button></div>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${simulation.id}" role="status">Sürgüləri dəyiş və qrafiki araşdır.</p>${completionButton(simulation.id, true)}</div>
    </article>`;
  }

  function render(completionButton) {
    return definitions.map((simulation) => renderCard(simulation, completionButton)).join("");
  }

  function valuesFor(card, simulation) {
    const values = {};
    simulation.controls.forEach((control) => {
      const input = card.querySelector(`[data-math-control="${simulation.id}:${control.key}"]`);
      values[control.key] = control.type === "select" ? input.value : Number(input.value);
    });
    return values;
  }

  function polynomial(x, p) {
    return ((p.a * x + p.b) * x + p.c) * x + p.d;
  }

  function cubicRoots(p) {
    const roots = [];
    const min = -8;
    const max = 8;
    const steps = 600;
    const derivativeA = 3 * p.a;
    const derivativeB = 2 * p.b;
    const derivativeC = p.c;
    if (Math.abs(derivativeA) < 1e-10) {
      if (Math.abs(derivativeB) > 1e-10) {
        const critical = -derivativeC / derivativeB;
        if (critical >= min && critical <= max && Math.abs(polynomial(critical, p)) < 1e-5) roots.push(critical);
      }
    } else {
      const derivativeDiscriminant = derivativeB * derivativeB - 4 * derivativeA * derivativeC;
      if (derivativeDiscriminant >= 0) {
        const criticalPoints = [
          (-derivativeB - Math.sqrt(derivativeDiscriminant)) / (2 * derivativeA),
          (-derivativeB + Math.sqrt(derivativeDiscriminant)) / (2 * derivativeA)
        ];
        criticalPoints.forEach((critical) => {
          if (critical >= min && critical <= max && Math.abs(polynomial(critical, p)) < 1e-5) roots.push(critical);
        });
      }
    }
    let left = min;
    let leftValue = polynomial(left, p);
    for (let index = 1; index <= steps; index += 1) {
      const right = min + (max - min) * index / steps;
      const rightValue = polynomial(right, p);
      if (Math.abs(leftValue) < 1e-5) roots.push(left);
      if (leftValue * rightValue < 0) {
        let low = left;
        let high = right;
        for (let iteration = 0; iteration < 45; iteration += 1) {
          const middle = (low + high) / 2;
          if (polynomial(low, p) * polynomial(middle, p) <= 0) high = middle;
          else low = middle;
        }
        roots.push((low + high) / 2);
      }
      left = right;
      leftValue = rightValue;
    }
    if (Math.abs(leftValue) < 1e-5) roots.push(max);
    return roots.filter((root, index) => roots.findIndex((other) => Math.abs(other - root) < 0.03) === index);
  }

  function calculate(id, p, state) {
    if (id === taskIds[0]) {
      const xIntercept = Math.abs(p.slope) < 1e-8 ? null : -p.intercept / p.slope;
      return { summary: `y = ${format(p.slope, 1)}x + ${format(p.intercept, 1)}  ·  α = ${format(Math.atan(p.slope) * 180 / Math.PI, 1)}°`, detail: `Ox kəsişməsi: ${xIntercept === null ? "yoxdur (xətt Ox-a paraleldir)" : `(${format(xIntercept)}, 0)`}  |  Oy kəsişməsi: (0, ${format(p.intercept)}).`, data: { xIntercept } };
    }
    if (id === taskIds[1]) {
      const discriminant = p.b * p.b - 4 * p.a * p.c;
      if (Math.abs(p.a) < 1e-8) {
        const root = Math.abs(p.b) < 1e-8 ? null : -p.c / p.b;
        return { summary: `a = 0 · xətti hala çevrilir · D = ${format(discriminant)}`, detail: `Kök: ${root === null ? "müəyyən deyil" : format(root)}  |  parabola əmsalı a sıfır olduqda kvadratik funksiya qalmır.`, data: { discriminant, linearRoot: root } };
      }
      const xv = -p.b / (2 * p.a);
      const yv = p.a * xv * xv + p.b * xv + p.c;
      const roots = discriminant < 0 ? [] : discriminant === 0 ? [xv] : [(-p.b - Math.sqrt(discriminant)) / (2 * p.a), (-p.b + Math.sqrt(discriminant)) / (2 * p.a)];
      return { summary: `D = ${format(discriminant)} · təpə T(${format(xv)}, ${format(yv)})`, detail: `Parabola ${p.a > 0 ? "yuxarı" : "aşağı"} açılır  |  həqiqi köklər: ${roots.length ? roots.map((root) => format(root)).join(", ") : "yoxdur"}.`, data: { discriminant, vertex: { x: xv, y: yv }, roots } };
    }
    if (id === taskIds[2]) {
      const base = transformations[p.function];
      return { summary: `y = ${format(p.scale, 2)}·${base.name}(x − ${format(p.horizontal, 1)}) + ${format(p.vertical, 1)}`, detail: `Qrafik ${format(p.horizontal, 1)} vahid üfüqi və ${format(p.vertical, 1)} vahid şaquli sürüşür; k = ${format(p.scale, 2)} ${p.scale < 0 ? "x oxuna görə əks etdirir" : "dartılma/sıxılmanı idarə edir"}.`, data: { base } };
    }
    if (id === taskIds[3]) {
      const value = polynomial(p.point, p);
      const roots = cubicRoots(p);
      return { summary: `P(${format(p.point, 1)}) = ${format(value, 3)} · ${Math.abs(value) < 1e-5 ? "m kökdür" : "P(m) qalığı"}`, detail: `Həqiqi köklər (−8…8 aralığında): ${roots.length ? roots.map((root) => format(root, 3)).join(", ") : "tapılmadı"}  |  Bezu teoreminə görə qalıq P(m)-ə bərabərdir.`, data: { roots, value } };
    }
    if (id === taskIds[4]) {
      if (Math.abs(p.c) < 1e-8 && Math.abs(p.d) < 1e-8) return { summary: "Məxrəc sıfırdır · funksiya təyin olunmur", detail: "cx + d identik sıfır olduqda rasional funksiya mövcud deyil.", data: { invalid: true } };
      const vertical = Math.abs(p.c) < 1e-8 ? null : -p.d / p.c;
      const horizontal = Math.abs(p.c) < 1e-8 ? null : p.a / p.c;
      const hole = vertical !== null && Math.abs(p.a * p.d - p.b * p.c) < 1e-8;
      const oblique = Math.abs(p.c) < 1e-8 && Math.abs(p.d) > 1e-8 ? { slope: p.a / p.d, intercept: p.b / p.d } : null;
      return { summary: `Şaquli asimptot: ${vertical === null ? "yoxdur" : hole ? `x = ${format(vertical)} (aradan qaldırıla bilən nöqtə)` : `x = ${format(vertical)}`}`, detail: `Üfüqi asimptot: ${horizontal === null ? "yoxdur" : `y = ${format(horizontal)}`}  |  maili asimptot: ${oblique ? `y = ${format(oblique.slope)}x + ${format(oblique.intercept)}` : "yoxdur"}.`, data: { vertical: hole ? null : vertical, hole: vertical !== null && hole ? vertical : null, horizontal, oblique } };
    }
    if (id === taskIds[5]) {
      return { summary: `a = ${format(p.base, 1)} · y = aˣ və y = logₐx`, detail: `y = x düz xətti üzrə əks: (1, a) ↔ (a, 1)  |  logₐ(a) = 1 və a⁰ = 1.`, data: { base: p.base } };
    }
    if (id === taskIds[6]) {
      const radians = p.angle * Math.PI / 180;
      const sine = Math.sin(radians);
      const cosine = Math.cos(radians);
      const tangent = Math.abs(cosine) < 1e-8 ? null : sine / cosine;
      return { summary: `sin α = ${format(sine, 3)}  ·  cos α = ${format(cosine, 3)}  ·  tg α = ${tangent === null ? "təyin olunmur" : format(tangent, 3)}`, detail: `α = ${p.angle}° = ${format(radians, 3)} rad  |  sin²α + cos²α = ${format(sine * sine + cosine * cosine, 3)}.`, data: { radians, sine, cosine, tangent } };
    }
    if (id === taskIds[7]) {
      const angleC = p.angleC * Math.PI / 180;
      const sideC = Math.sqrt(p.sideA * p.sideA + p.sideB * p.sideB - 2 * p.sideA * p.sideB * Math.cos(angleC));
      const cosineA = (p.sideB * p.sideB + sideC * sideC - p.sideA * p.sideA) / (2 * p.sideB * sideC);
      const angleA = Math.acos(Math.max(-1, Math.min(1, cosineA))) * 180 / Math.PI;
      const angleB = 180 - angleA - p.angleC;
      return { summary: `c = ${format(sideC)}  ·  A = ${format(angleA, 1)}°  ·  B = ${format(angleB, 1)}°`, detail: `A + B + C = ${format(angleA + angleB + p.angleC, 1)}°  |  tərəflər: a = ${format(p.sideA)}, b = ${format(p.sideB)}, c = ${format(sideC)}.`, data: { sideC, angleA, angleB, angleC: p.angleC } };
    }
    if (id === taskIds[8]) {
      const a1 = Math.min(p.aStart, p.aEnd);
      const a2 = Math.max(p.aStart, p.aEnd);
      const b1 = Math.min(p.bStart, p.bEnd);
      const b2 = Math.max(p.bStart, p.bEnd);
      const union = [Math.min(a1, b1), Math.max(a2, b2)];
      const intersection = [Math.max(a1, b1), Math.min(a2, b2)];
      const root = p.radicand < 0 && p.degree % 2 === 0 ? null : Math.sign(p.radicand) * Math.pow(Math.abs(p.radicand), 1 / p.degree);
      const integerPart = root === null ? null : Math.floor(root);
      return { summary: `A ∪ B = [${union[0]}, ${union[1]}]  ·  A ∩ B = ${intersection[0] > intersection[1] ? "∅" : `[${intersection[0]}, ${intersection[1]}]`}`, detail: `ⁿ√${p.radicand} = ${root === null ? "həqiqi qiyməti yoxdur" : `${format(root, 4)} = ${integerPart} + ${format(root - integerPart, 4)}`}  |  dərəcə n = ${p.degree}.`, data: { intervals: [[a1, a2], [b1, b2]], intersection, union, root, integerPart, degree: p.degree } };
    }
    if (id === taskIds[9]) {
      const modulus = Math.hypot(p.real, p.imaginary);
      const argument = modulus < 1e-8 ? null : Math.atan2(p.imaginary, p.real) * 180 / Math.PI;
      return { summary: `z = ${format(p.real, 1)} ${p.imaginary < 0 ? "−" : "+"} ${format(Math.abs(p.imaginary), 1)}i  ·  |z| = ${format(modulus)}`, detail: `φ = ${argument === null ? "təyin olunmur (z = 0)" : `${format(argument, 1)}°`}  |  z̄ = ${format(p.real, 1)} ${p.imaginary < 0 ? "+" : "−"} ${format(Math.abs(p.imaginary), 1)}i.`, data: { modulus, argument } };
    }
    if (id === taskIds[10]) {
      const dot = p.ax * p.bx + p.ay * p.by;
      const lengthA = Math.hypot(p.ax, p.ay);
      const lengthB = Math.hypot(p.bx, p.by);
      const angle = lengthA * lengthB < 1e-10 ? null : Math.acos(Math.max(-1, Math.min(1, dot / (lengthA * lengthB)))) * 180 / Math.PI;
      return { summary: `a + b = (${format(p.ax + p.bx, 1)}, ${format(p.ay + p.by, 1)})  ·  a − b = (${format(p.ax - p.bx, 1)}, ${format(p.ay - p.by, 1)})`, detail: `a·b = ${format(dot, 2)}  |  ∠(a,b) = ${angle === null ? "təyin olunmur" : `${format(angle, 1)}°`}.`, data: { sum: [p.ax + p.bx, p.ay + p.by], difference: [p.ax - p.bx, p.ay - p.by], dot, a: [p.ax, p.ay], b: [p.bx, p.by] } };
    }
    if (id === taskIds[11]) {
      const A = 1 + p.lineSlope * p.lineSlope;
      const B = 2 * (p.lineSlope * (p.lineIntercept - p.centerY) - p.centerX);
      const C = p.centerX * p.centerX + (p.lineIntercept - p.centerY) ** 2 - p.radius * p.radius;
      const discriminant = B * B - 4 * A * C;
      const distance = Math.abs(p.lineSlope * p.centerX - p.centerY + p.lineIntercept) / Math.sqrt(1 + p.lineSlope * p.lineSlope);
      const intersections = discriminant < -1e-8 ? [] : discriminant <= 1e-8 ? [ -B / (2 * A) ] : [(-B - Math.sqrt(discriminant)) / (2 * A), (-B + Math.sqrt(discriminant)) / (2 * A)];
      return { summary: `d(mərkəz, xətt) = ${format(distance)}  ·  ${intersections.length === 0 ? "kəsişmir" : intersections.length === 1 ? "toxunur" : "iki nöqtədə kəsir"}`, detail: `Mərkəz (${format(p.centerX, 1)}, ${format(p.centerY, 1)})  |  R = ${format(p.radius, 1)}  |  kəsişmələrin x qiymətləri: ${intersections.length ? intersections.map((x) => format(x, 2)).join(", ") : "yoxdur"}.`, data: { distance, intersections } };
    }
    if (id === taskIds[12]) {
      const interiorAngle = (p.sides - 2) * 180 / p.sides;
      const side = 2 * p.radius * Math.sin(Math.PI / p.sides);
      const perimeter = p.sides * side;
      const area = p.sides * p.radius * p.radius * Math.sin(2 * Math.PI / p.sides) / 2;
      const inradius = p.radius * Math.cos(Math.PI / p.sides);
      return { summary: `Daxili bucaq = ${format(interiorAngle, 1)}°  ·  sahə = ${format(area, 2)}`, detail: `n = ${p.sides}  |  tərəf = ${format(side)}  |  perimetr = ${format(perimeter)}  |  daxilə çəkilmiş çevrənin radiusu = ${format(inradius)}.`, data: { interiorAngle, side, perimeter, area, inradius, sides: p.sides, radius: p.radius } };
    }
    if (id === taskIds[13]) {
      let lateral;
      let surface;
      let volume;
      let slant;
      if (p.solid === "cylinder") {
        lateral = 2 * Math.PI * p.radius * p.height;
        surface = 2 * Math.PI * p.radius * (p.radius + p.height);
        volume = Math.PI * p.radius * p.radius * p.height;
        slant = p.height;
      } else if (p.solid === "cone") {
        slant = Math.hypot(p.radius, p.height);
        lateral = Math.PI * p.radius * slant;
        surface = Math.PI * p.radius * (p.radius + slant);
        volume = Math.PI * p.radius * p.radius * p.height / 3;
      } else {
        lateral = 4 * Math.PI * p.radius * p.radius;
        surface = lateral;
        volume = 4 * Math.PI * p.radius ** 3 / 3;
        slant = p.radius;
      }
      return { summary: `V = ${format(volume, 2)} vahid³  ·  tam səth = ${format(surface, 2)} vahid²`, detail: `${p.solid === "cylinder" ? "Silindr" : p.solid === "cone" ? "Konus" : "Kürə"}  |  ${p.solid === "sphere" ? "səth sahəsi" : "yan səth"} = ${format(lateral, 2)} vahid²  |  R = ${p.radius}${p.solid === "sphere" ? "" : `, H = ${format(p.height, 1)}`}.`, data: { solid: p.solid, lateral, surface, volume, slant, radius: p.radius, height: p.height } };
    }
    if (id === taskIds[14]) {
      let limit;
      let fn;
      if (p.function === "square") {
        limit = p.point * p.point;
        fn = (x) => x * x;
      } else if (p.function === "sinc") {
        limit = Math.abs(p.point) < 1e-8 ? 1 : Math.sin(p.point) / p.point;
        fn = (x) => Math.abs(x) < 1e-8 ? NaN : Math.sin(x) / x;
      } else {
        limit = 2 * p.point;
        fn = (x) => Math.abs(x - p.point) < 1e-8 ? NaN : x + p.point;
      }
      const table = [-0.1, -0.01, 0.01, 0.1].map((delta) => `${format(p.point + delta, 2)}→${format(fn(p.point + delta), 3)}`).join(" · ");
      return { summary: `limₓ→${format(p.point, 1)} f(x) = ${format(limit, 4)}`, detail: `Yaxın qiymətlər: ${table}  |  x = x₀ nöqtəsi qrafikdə boş dairə ilə göstərilir.`, data: { limit, fn, point: p.point } };
    }
    if (id === taskIds[15]) {
      let fn;
      let derivative;
      if (p.function === "square") {
        fn = (x) => x * x;
        derivative = 2 * p.point;
      } else if (p.function === "cube") {
        fn = (x) => x * x * x / 4;
        derivative = 3 * p.point * p.point / 4;
      } else {
        fn = (x) => Math.sin(x);
        derivative = Math.cos(p.point);
      }
      const y0 = fn(p.point);
      const intercept = y0 - derivative * p.point;
      return { summary: `f′(${format(p.point, 1)}) = ${format(derivative, 3)}`, detail: `Toxunan: y = ${format(derivative, 3)}x + ${format(intercept, 3)}  |  toxunma nöqtəsi (${format(p.point, 2)}, ${format(y0, 3)}).`, data: { fn, derivative, point: p.point, y0, intercept } };
    }
    if (id === taskIds[16]) {
      let fn;
      let exact;
      if (p.function === "square") {
        fn = (x) => x * x;
        exact = (p.end ** 3 - p.start ** 3) / 3;
      } else if (p.function === "sine") {
        fn = (x) => Math.sin(x);
        exact = Math.cos(p.start) - Math.cos(p.end);
      } else {
        fn = (x) => x;
        exact = (p.end * p.end - p.start * p.start) / 2;
      }
      const dx = (p.end - p.start) / p.rectangles;
      let sum = 0;
      for (let index = 0; index < p.rectangles; index += 1) sum += fn(p.start + (index + 0.5) * dx) * dx;
      const area = sum;
      return { summary: `Riman cəmi = ${format(area, 4)}  ·  analitik inteqral = ${format(exact, 4)}`, detail: `n = ${p.rectangles} düzbucaqlı  |  Δx = ${format(Math.abs(dx), 3)}  |  təxmini xətası = ${format(Math.abs(area - exact), 5)}.`, data: { fn, exact, area, dx, rectangles: p.rectangles, start: p.start, end: p.end } };
    }
    if (id === taskIds[18]) {
      const categories = p.mode === "coin" ? ["Gerb", "Yazı"] : p.mode === "balls" ? ["Qırmızı", "Mavi", "Sarı", "Yaşıl"] : ["1", "2", "3", "4", "5", "6"];
      const probabilities = p.mode === "balls" ? [0.5, 0.3, 0.1, 0.1] : categories.map(() => 1 / categories.length);
      const counts = state && state.mode === p.mode && state.counts.length === categories.length ? state.counts : Array(categories.length).fill(0);
      const completed = state && state.mode === p.mode ? state.completed : 0;
      const expected = probabilities.map((probability) => probability * p.trials);
      return {
        summary: `Təcrübə: ${completed}/${p.trials} · ${p.mode === "dice" ? "zər" : p.mode === "coin" ? "sikkə" : "rəngli şarlar"}`,
        detail: `${categories.map((category, index) => `${category}: ${counts[index]} müşahidə / ${format(expected[index], 1)} nəzəri`).join(" · ")}`,
        data: { mode: p.mode, categories, probabilities, counts, expected, completed, trials: p.trials }
      };
    }
    const rows = p.rows;
    const counts = state.counts.length === rows + 1 ? state.counts : Array(rows + 1).fill(0);
    const landed = counts.reduce((total, count) => total + count, 0);
    const weighted = counts.reduce((total, count, index) => total + count * index, 0);
    const average = landed ? weighted / landed : rows / 2;
    return { summary: `Atılan: ${state.dropped}/${p.balls}  ·  düşən: ${landed}  ·  orta qutu: ${format(average, 2)}`, detail: `Nəzəri orta = ${format(rows / 2, 2)}  |  σ = ${format(Math.sqrt(rows) / 2, 2)}  |  Binomial ehtimal: P(k) = C(${rows}, k)/2^${rows}.`, data: { rows, counts, activeBalls: state.activeBalls, dropped: state.dropped, landed, max: Math.max(1, ...counts) } };
  }

  function surface(canvas) {
    const bounds = canvas.getBoundingClientRect();
    if (bounds.width < 10 || bounds.height < 10) return null;
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    const width = Math.round(bounds.width * ratio);
    const height = Math.round(bounds.height * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width: bounds.width, height: bounds.height };
  }

  function background(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#FFFEFC";
    ctx.fillRect(0, 0, width, height);
  }

  function label(ctx, text, x, y, color, size) {
    ctx.fillStyle = color || "#414653";
    ctx.font = `600 ${size || 11}px Noto Sans, sans-serif`;
    ctx.fillText(text, x, y);
  }

  function line(ctx, x1, y1, x2, y2, color, width, dash) {
    ctx.beginPath();
    ctx.setLineDash(dash || []);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color || "#697386";
    ctx.lineWidth = width || 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function circle(ctx, x, y, radius, color, stroke) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color || "#7950F2";
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function arrow(ctx, x1, y1, x2, y2, color, width) {
    line(ctx, x1, y1, x2, y2, color || "#7950F2", width || 2);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(angle - 0.48), y2 - 8 * Math.sin(angle - 0.48));
    ctx.lineTo(x2 - 8 * Math.cos(angle + 0.48), y2 - 8 * Math.sin(angle + 0.48));
    ctx.closePath();
    ctx.fillStyle = color || "#7950F2";
    ctx.fill();
  }

  function axes(ctx, width, height, xMin, xMax, yMin, yMax) {
    const left = 38;
    const right = width - 12;
    const top = 14;
    const bottom = height - 27;
    const x = (value) => left + (value - xMin) / (xMax - xMin) * (right - left);
    const y = (value) => top + (yMax - value) / (yMax - yMin) * (bottom - top);
    ctx.strokeStyle = "#E8E9ED";
    ctx.lineWidth = 1;
    for (let value = Math.ceil(xMin); value <= xMax; value += 1) line(ctx, x(value), top, x(value), bottom, "#ECEEF2", 1);
    for (let value = Math.ceil(yMin); value <= yMax; value += 1) line(ctx, left, y(value), right, y(value), "#ECEEF2", 1);
    if (xMin <= 0 && xMax >= 0) line(ctx, x(0), top, x(0), bottom, "#737D8E", 1.5);
    if (yMin <= 0 && yMax >= 0) line(ctx, left, y(0), right, y(0), "#737D8E", 1.5);
    label(ctx, "x", right - 3, Math.min(height - 4, y(0) + 15), "#5C6472", 9);
    label(ctx, "y", Math.min(width - 13, x(0) + 5), top + 8, "#5C6472", 9);
    return { x, y, left, right, top, bottom };
  }

  function plot(ctx, map, fn, xMin, xMax, color, width, step) {
    ctx.beginPath();
    ctx.strokeStyle = color || "#7950F2";
    ctx.lineWidth = width || 2;
    let drawing = false;
    for (let value = xMin; value <= xMax; value += step || 0.04) {
      const output = fn(value);
      if (!Number.isFinite(output) || Math.abs(output) > 100) {
        drawing = false;
        continue;
      }
      const px = map.x(value);
      const py = map.y(output);
      if (drawing) ctx.lineTo(px, py);
      else {
        ctx.moveTo(px, py);
        drawing = true;
      }
    }
    ctx.stroke();
  }

  function drawLinear(ctx, w, h, p) {
    const map = axes(ctx, w, h, -8, 8, -6, 6);
    plot(ctx, map, (x) => p.slope * x + p.intercept, -8, 8, "#7950F2");
    circle(ctx, map.x(0), map.y(p.intercept), 4, "#F77F00");
    if (Math.abs(p.slope) > 1e-8) circle(ctx, map.x(-p.intercept / p.slope), map.y(0), 4, "#2B9348");
    label(ctx, `k = ${format(p.slope, 1)} · b = ${format(p.intercept, 1)}`, 12, 12, "#465268", 10);
  }

  function drawQuadratic(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -6, 6, -6, 8);
    plot(ctx, map, (x) => p.a * x * x + p.b * x + p.c, -6, 6, "#7950F2");
    if (data.vertex) circle(ctx, map.x(data.vertex.x), map.y(data.vertex.y), 4.5, "#F77F00");
    (data.roots || []).forEach((root) => circle(ctx, map.x(root), map.y(0), 4, "#2B9348"));
  }

  function drawTransform(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -7, 7, -6, 7);
    plot(ctx, map, (x) => p.scale * data.base.fn(x - p.horizontal) + p.vertical, -7, 7, "#7950F2");
    line(ctx, map.x(p.horizontal), map.top, map.x(p.horizontal), map.bottom, "#F77F00", 1, [4, 4]);
    label(ctx, `f(x) = ${data.base.name}`, 12, 12, "#465268", 10);
  }

  function drawPolynomial(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -6, 6, -8, 8);
    plot(ctx, map, (x) => polynomial(x, p), -6, 6, "#7950F2", 2, 0.025);
    data.roots.forEach((root) => circle(ctx, map.x(root), map.y(0), 4, "#2B9348"));
    circle(ctx, map.x(p.point), map.y(Math.max(-8, Math.min(8, data.value))), 5, "#F77F00");
    label(ctx, `P(m) = ${format(data.value, 2)}`, 12, 12, "#465268", 10);
  }

  function drawRational(ctx, w, h, p, data) {
    if (data.invalid) {
      label(ctx, "cx + d = 0 · rasional funksiya təyin olunmur", 16, 24, "#C64343", 12);
      return;
    }
    const map = axes(ctx, w, h, -7, 7, -7, 7);
    const fn = (x) => (p.a * x + p.b) / (p.c * x + p.d);
    plot(ctx, map, fn, -7, 7, "#7950F2", 2, 0.025);
    if (data.vertical !== null) line(ctx, map.x(data.vertical), map.top, map.x(data.vertical), map.bottom, "#F77F00", 1.5, [5, 4]);
    if (data.horizontal !== null) line(ctx, map.left, map.y(data.horizontal), map.right, map.y(data.horizontal), "#2B9348", 1.5, [5, 4]);
    if (data.oblique) plot(ctx, map, (x) => data.oblique.slope * x + data.oblique.intercept, -7, 7, "#2B9348", 1.5, 0.05);
    if (data.hole !== null) circle(ctx, map.x(data.hole), map.y(data.horizontal), 5, "#FFFFFF", "#E05656");
  }

  function drawExponential(ctx, w, h, data) {
    const map = axes(ctx, w, h, -4, 4, -4, 8);
    plot(ctx, map, (x) => Math.pow(data.base, x), -4, 4, "#7950F2");
    plot(ctx, map, (x) => x > 0 ? Math.log(x) / Math.log(data.base) : NaN, -4, 4, "#2B9348");
    plot(ctx, map, (x) => x, -4, 4, "#F77F00", 1.5, 0.08);
    label(ctx, "aˣ", 12, 13, "#7950F2", 10);
    label(ctx, "logₐx", 43, 13, "#2B9348", 10);
  }

  function drawTrigonometry(ctx, w, h, data, elapsed) {
    const centerX = w * 0.26;
    const centerY = h * 0.52;
    const radius = Math.min(h * 0.34, w * 0.16);
    const angle = data.radians + elapsed * 0.9;
    const sine = Math.sin(angle);
    const cosine = Math.cos(angle);
    const tangent = Math.abs(cosine) < 0.08 ? null : sine / cosine;
    const sector = ctx.createLinearGradient(centerX - radius, centerY - radius, centerX + radius, centerY + radius);
    sector.addColorStop(0, "rgba(121, 80, 242, .24)");
    sector.addColorStop(1, "rgba(59, 91, 219, .06)");
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, 0, -angle, angle > 0);
    ctx.closePath();
    ctx.fillStyle = sector;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(59, 91, 219, .48)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    line(ctx, centerX - radius - 12, centerY, centerX + radius + 12, centerY, "#D8DCE3", 1);
    line(ctx, centerX, centerY - radius - 12, centerX, centerY + radius + 12, "#D8DCE3", 1);
    const px = centerX + radius * cosine;
    const py = centerY - radius * sine;
    line(ctx, centerX, centerY, px, py, "#7950F2", 3);
    line(ctx, px, py, px, centerY, "#00A892", 2);
    line(ctx, centerX, centerY, px, centerY, "#F97316", 2);
    if (tangent !== null && Math.abs(tangent) < 4) {
      const tangentY = centerY - radius * tangent;
      line(ctx, centerX + radius, centerY, centerX + radius, tangentY, "#E14E84", 2);
      ctx.setLineDash([4, 3]);
      line(ctx, px, py, centerX + radius, tangentY, "rgba(225, 78, 132, .42)", 1);
      ctx.setLineDash([]);
      label(ctx, `tg α=${format(tangent, 2)}`, centerX + radius + 6, tangentY - 5, "#C33670", 8);
    }
    circle(ctx, px, py, 4.5, "#7950F2");
    const left = w * 0.53;
    const right = w - 15;
    const top = 20;
    const bottom = h - 25;
    line(ctx, left, (top + bottom) / 2, right, (top + bottom) / 2, "#7D8798", 1);
    let previousSine = null;
    let previousCosine = null;
    for (let x = left; x <= right; x += 2) {
      const phase = (x - left) / (right - left) * Math.PI * 2 + angle;
      const mid = (top + bottom) / 2;
      const sineY = mid - Math.sin(phase) * (bottom - top) * 0.4;
      const cosineY = mid - Math.cos(phase) * (bottom - top) * 0.4;
      if (previousSine) line(ctx, previousSine.x, previousSine.y, x, sineY, "#3B5BDB", 2);
      if (previousCosine) line(ctx, previousCosine.x, previousCosine.y, x, cosineY, "#F97316", 1.4);
      previousSine = { x, y: sineY };
      previousCosine = { x, y: cosineY };
    }
    label(ctx, `α=${format(angle * 180 / Math.PI, 1)}° · sin=${format(sine, 2)} · cos=${format(cosine, 2)}`, 12, 15, "#465268", 9);
    label(ctx, "sin α", left + 4, top + 8, "#3B5BDB", 8);
    label(ctx, "cos α", left + 47, top + 8, "#F97316", 8);
  }

  function drawTriangle(ctx, w, h, data) {
    const side = data.sideC;
    const scale = Math.min((w - 100) / Math.max(data.sideC, 1), (h - 65) / Math.max(1, side * Math.sin(data.angleB * Math.PI / 180)));
    const a = { x: 90, y: h - 32 };
    const b = { x: a.x + side * scale, y: a.y };
    const angleA = data.angleA * Math.PI / 180;
    const c = { x: a.x + data.sideB * scale * Math.cos(angleA), y: a.y - data.sideB * scale * Math.sin(angleA) };
    line(ctx, a.x, a.y, b.x, b.y, "#7950F2", 2);
    line(ctx, a.x, a.y, c.x, c.y, "#3B5BDB", 2);
    line(ctx, b.x, b.y, c.x, c.y, "#2B9348", 2);
    circle(ctx, a.x, a.y, 4, "#F77F00");
    circle(ctx, b.x, b.y, 4, "#F77F00");
    circle(ctx, c.x, c.y, 4, "#F77F00");
    label(ctx, `a=${format(data.sideA, 1)}`, (b.x + c.x) / 2 + 5, (b.y + c.y) / 2, "#3B5BDB", 10);
    label(ctx, `b=${format(data.sideB, 1)}`, (a.x + c.x) / 2 - 5, (a.y + c.y) / 2, "#7950F2", 10);
    label(ctx, `c=${format(side, 1)}`, (a.x + b.x) / 2, a.y + 16, "#2B9348", 10);
    label(ctx, `A=${format(data.angleA, 1)}° · B=${format(data.angleB, 1)}° · C=${format(data.angleC, 1)}°`, 12, 15, "#465268", 10);
  }

  function drawNumberLine(ctx, w, h, data) {
    const x = (value) => 24 + (value + 10) / 20 * (w - 48);
    const axisY = h * 0.54;
    line(ctx, x(-10), axisY, x(10), axisY, "#657084", 2);
    arrow(ctx, x(-10), axisY, x(-10) + 12, axisY, "#657084");
    arrow(ctx, x(10) - 12, axisY, x(10), axisY, "#657084");
    for (let value = -10; value <= 10; value += 2) {
      line(ctx, x(value), axisY - 5, x(value), axisY + 5, "#657084", 1);
      label(ctx, String(value), x(value) - 4, axisY + 18, "#6B7484", 8);
    }
    const [[a1, a2], [b1, b2]] = data.intervals;
    line(ctx, x(a1), axisY - 14, x(a2), axisY - 14, "#7950F2", 4);
    line(ctx, x(b1), axisY + 4, x(b2), axisY + 4, "#3B5BDB", 4);
    if (data.intersection[0] <= data.intersection[1]) line(ctx, x(data.intersection[0]), axisY - 5, x(data.intersection[1]), axisY - 5, "#2B9348", 5);
    if (data.root !== null && data.root >= -10 && data.root <= 10) {
      circle(ctx, x(data.root), axisY - 39, 5, "#F77F00");
      label(ctx, `ⁿ√a=${format(data.root, 2)}`, x(data.root) - 28, axisY - 49, "#F77F00", 9);
    }
    label(ctx, "A", x(a1) - 4, axisY - 20, "#7950F2", 9);
    label(ctx, "B", x(b1) - 4, axisY + 25, "#3B5BDB", 9);
  }

  function drawComplex(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -6, 6, -6, 6);
    arrow(ctx, map.x(0), map.y(0), map.x(p.real), map.y(p.imaginary), "#7950F2", 2.5);
    arrow(ctx, map.x(0), map.y(0), map.x(p.real), map.y(-p.imaginary), "#2B9348", 2);
    circle(ctx, map.x(p.real), map.y(p.imaginary), 4, "#F77F00");
    circle(ctx, map.x(p.real), map.y(-p.imaginary), 4, "#2B9348");
    label(ctx, "z", map.x(p.real) + 6, map.y(p.imaginary) - 4, "#7950F2", 10);
    label(ctx, "z̄", map.x(p.real) + 6, map.y(-p.imaginary) + 12, "#2B9348", 10);
    label(ctx, `|z|=${format(data.modulus)} · φ=${data.argument === null ? "—" : `${format(data.argument, 1)}°`}`, 12, 12, "#465268", 10);
  }

  function drawVectors(ctx, w, h, data) {
    const map = axes(ctx, w, h, -11, 11, -11, 11);
    const originX = map.x(0);
    const originY = map.y(0);
    const drawVector = (vector, color, text, offset) => {
      arrow(ctx, originX, originY, map.x(vector[0]), map.y(vector[1]), color, 2.5);
      label(ctx, text, map.x(vector[0]) + 4, map.y(vector[1]) + offset, color, 10);
    };
    drawVector(data.a, "#7950F2", "a", -5);
    drawVector(data.b, "#3B5BDB", "b", 12);
    drawVector(data.sum, "#2B9348", "a+b", -6);
    drawVector(data.difference, "#F77F00", "a−b", 12);
  }

  function drawCircleLine(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -14, 14, -14, 14);
    const radiusX = Math.abs(map.x(p.centerX + p.radius) - map.x(p.centerX));
    const radiusY = Math.abs(map.y(p.centerY + p.radius) - map.y(p.centerY));
    ctx.beginPath();
    ctx.ellipse(map.x(p.centerX), map.y(p.centerY), radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "#7950F2";
    ctx.lineWidth = 2;
    ctx.stroke();
    plot(ctx, map, (x) => p.lineSlope * x + p.lineIntercept, -8, 8, "#F77F00", 2, 0.04);
    circle(ctx, map.x(p.centerX), map.y(p.centerY), 4, "#3B5BDB");
    data.intersections.forEach((x) => circle(ctx, map.x(x), map.y(p.lineSlope * x + p.lineIntercept), 4, "#2B9348"));
    label(ctx, `d=${format(data.distance)} · R=${format(p.radius, 1)}`, 12, 12, "#465268", 10);
  }

  function drawPolygon(ctx, w, h, data) {
    const cx = w / 2;
    const cy = h / 2 + 5;
    const r = Math.min(h * 0.34, w * 0.28);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = "#AFB7C4";
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    for (let index = 0; index < data.sides; index += 1) {
      const angle = -Math.PI / 2 + index * 2 * Math.PI / data.sides;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(121,80,242,.12)";
    ctx.fill();
    ctx.strokeStyle = "#7950F2";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r * Math.cos(Math.PI / data.sides), 0, Math.PI * 2);
    ctx.strokeStyle = "#2B9348";
    ctx.stroke();
    label(ctx, `n=${data.sides} · α=${format(data.interiorAngle, 1)}°`, 12, 15, "#465268", 10);
  }

  function drawSolid(ctx, w, h, data) {
    const cx = w * 0.5;
    const cy = h * 0.54;
    const rx = Math.min(w * 0.18, h * 0.38);
    const ry = rx * 0.25;
    if (data.solid === "sphere") {
      const r = Math.min(h * 0.34, w * 0.18);
      const gradient = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.05, cx, cy, r);
      gradient.addColorStop(0, "#BDB0F5");
      gradient.addColorStop(1, "#7053B9");
      circle(ctx, cx, cy, r, gradient);
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.35, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,.7)";
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      const height = Math.min(h * 0.65, 110);
      const top = cy - height / 2;
      const bottom = cy + height / 2;
      ctx.fillStyle = "rgba(121,80,242,.18)";
      ctx.beginPath();
      if (data.solid === "cylinder") {
        ctx.moveTo(cx - rx, top);
        ctx.lineTo(cx - rx, bottom);
        ctx.ellipse(cx, bottom, rx, ry, 0, Math.PI, 0, true);
        ctx.lineTo(cx + rx, top);
        ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2);
      } else {
        ctx.moveTo(cx - rx, top);
        ctx.lineTo(cx, bottom);
        ctx.lineTo(cx + rx, top);
        ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI * 2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#7950F2";
      ctx.lineWidth = 2;
      ctx.stroke();
      line(ctx, cx - rx, top, cx - rx, bottom, "#7950F2", 2);
      line(ctx, cx + rx, top, cx + rx, bottom, "#7950F2", 2);
    }
    label(ctx, `R=${format(data.radius || 0, 1)} · V=${format(data.volume, 1)}`, 12, 16, "#465268", 10);
  }

  function drawLimit(ctx, w, h, p, data) {
    const map = axes(ctx, w, h, -5, 5, -4, 8);
    plot(ctx, map, data.fn, -5, 5, "#7950F2", 2, 0.025);
    const px = map.x(data.point);
    const py = map.y(data.limit);
    circle(ctx, px, py, 6, "#FFFFFF", "#E05656");
    label(ctx, `x₀=${format(data.point, 1)} · limit=${format(data.limit, 2)}`, 12, 12, "#465268", 10);
  }

  function drawDerivative(ctx, w, h, data) {
    const map = axes(ctx, w, h, -5, 5, -6, 8);
    plot(ctx, map, data.fn, -5, 5, "#7950F2");
    plot(ctx, map, (x) => data.derivative * x + data.intercept, -5, 5, "#F77F00", 1.7, 0.04);
    circle(ctx, map.x(data.point), map.y(data.y0), 5, "#2B9348");
    label(ctx, `f′(x₀)=${format(data.derivative, 2)}`, 12, 12, "#465268", 10);
  }

  function drawIntegral(ctx, w, h, data) {
    const min = Math.min(data.start, data.end);
    const max = Math.max(data.start, data.end);
    const span = max - min || 1;
    const fn = data.fn;
    const sampleMin = Math.min(-5, min - 1);
    const sampleMax = Math.max(5, max + 1);
    let yMax = 5;
    for (let index = 0; index <= 20; index += 1) yMax = Math.max(yMax, Math.abs(fn(min + span * index / 20)) + 1);
    const map = axes(ctx, w, h, sampleMin, sampleMax, -2, yMax);
    plot(ctx, map, fn, sampleMin, sampleMax, "#7950F2", 2, 0.04);
    const dx = (data.end - data.start) / data.rectangles;
    ctx.fillStyle = "rgba(59,91,219,.2)";
    ctx.strokeStyle = "rgba(59,91,219,.65)";
    for (let index = 0; index < data.rectangles; index += 1) {
      const x0 = data.start + index * dx;
      const x1 = x0 + dx;
      const mid = (x0 + x1) / 2;
      const y = fn(mid);
      const top = map.y(Math.max(0, y));
      const bottom = map.y(Math.min(0, y));
      ctx.fillRect(map.x(Math.min(x0, x1)), top, Math.abs(map.x(x1) - map.x(x0)), Math.abs(bottom - top));
      ctx.strokeRect(map.x(Math.min(x0, x1)), top, Math.abs(map.x(x1) - map.x(x0)), Math.abs(bottom - top));
    }
    label(ctx, `Riman cəmi ≈ ${format(data.area, 3)}`, 12, 12, "#465268", 10);
  }

  function drawGalton(ctx, w, h, data) {
    const left = w * 0.08;
    const right = w * 0.58;
    const top = 24;
    const boardBottom = h * 0.74;
    const dx = (right - left) / (data.rows + 1);
    const dy = (boardBottom - top) / (data.rows + 1);
    for (let row = 0; row < data.rows; row += 1) {
      for (let column = 0; column <= row; column += 1) {
        circle(ctx, w * 0.33 + (column - row / 2) * dx, top + row * dy, 2.5, "#9EA8B7");
      }
    }
    for (let bin = 0; bin <= data.rows; bin += 1) {
      const x = w * 0.33 + (bin - data.rows / 2) * dx;
      line(ctx, x, boardBottom, x, h * 0.82, "#7A8494", 1);
      const barHeight = data.counts[bin] / data.max * h * 0.22;
      const bar = ctx.createLinearGradient(x, h - 8 - barHeight, x, h - 8);
      bar.addColorStop(0, "#A78BFA");
      bar.addColorStop(1, "#3B5BDB");
      ctx.fillStyle = bar;
      ctx.fillRect(x - dx * 0.36, h - 8 - barHeight, dx * 0.72, barHeight);
    }
    data.activeBalls.forEach((ball) => {
      const row = Math.min(data.rows, Math.floor(ball.progress * data.rows));
      const offset = ball.path[row] - row / 2;
      const x = w * 0.33 + offset * dx;
      const y = top + row * dy;
      circle(ctx, x, y, 4, ball.color || "#F97316");
    });
    label(ctx, `Qutular: ${data.landed} kürəcik`, w * 0.67, 25, "#465268", 10);
    label(ctx, `n = ${data.rows} · orta ≈ ${format(data.rows / 2, 1)}`, w * 0.67, 43, "#465268", 9);
  }

  function drawProbability(ctx, w, h, data) {
    const colors = data.mode === "coin" ? ["#3B5BDB", "#F97316"] : data.mode === "balls" ? ["#E14E84", "#3B82F6", "#EAB308", "#22A06B"] : ["#7950F2", "#3B5BDB", "#00A892", "#F97316", "#E14E84", "#D49B00"];
    const sceneCenterX = w * 0.15;
    const sceneCenterY = h * 0.43;
    const radius = Math.min(h * 0.2, w * 0.1);
    if (data.mode === "coin") {
      const coin = ctx.createLinearGradient(sceneCenterX - radius, sceneCenterY - radius, sceneCenterX + radius, sceneCenterY + radius);
      coin.addColorStop(0, "#FDE68A");
      coin.addColorStop(1, "#F97316");
      circle(ctx, sceneCenterX, sceneCenterY, radius, coin, "#D49B00");
      label(ctx, "₼", sceneCenterX - 6, sceneCenterY + 5, "#FFFFFF", 18);
      label(ctx, "GERB / YAZI", sceneCenterX - 38, sceneCenterY + radius + 18, "#465268", 9);
    } else if (data.mode === "dice") {
      ctx.fillStyle = "#3B5BDB";
      ctx.fillRect(sceneCenterX - radius, sceneCenterY - radius, radius * 2, radius * 2);
      const pips = [[-.45, -.45], [.45, -.45], [-.45, .45], [.45, .45], [0, 0], [-.45, 0], [.45, 0]];
      pips.slice(0, 1 + data.completed % 6).forEach(([x, y]) => circle(ctx, sceneCenterX + x * radius * 1.35, sceneCenterY + y * radius * 1.35, Math.max(2.5, radius * 0.1), "#FFFFFF"));
      label(ctx, "ZƏR", sceneCenterX - 13, sceneCenterY + radius + 18, "#465268", 9);
    } else {
      colors.forEach((color, index) => {
        const angle = index * Math.PI / 2 - Math.PI / 4;
        const x = sceneCenterX + Math.cos(angle) * radius * 0.82;
        const y = sceneCenterY + Math.sin(angle) * radius * 0.82;
        circle(ctx, x, y, radius * 0.38, color, "#FFFFFF");
      });
      label(ctx, "5 : 3 : 1 : 1", sceneCenterX - 30, sceneCenterY + radius + 17, "#465268", 9);
    }
    label(ctx, `${data.completed} / ${data.trials} sınaq`, sceneCenterX - 35, 18, "#465268", 9);
    const chartLeft = w * 0.32;
    const chartRight = w - 18;
    const chartTop = 34;
    const chartBottom = h - 36;
    const chartWidth = chartRight - chartLeft;
    const chartHeight = chartBottom - chartTop;
    const max = Math.max(1, ...data.counts, ...data.expected) * 1.18;
    line(ctx, chartLeft, chartBottom, chartRight, chartBottom, "#94A3B8", 1);
    const slot = chartWidth / data.categories.length;
    data.categories.forEach((category, index) => {
      const x = chartLeft + index * slot;
      const actualHeight = data.counts[index] / max * chartHeight;
      const expectedY = chartBottom - data.expected[index] / max * chartHeight;
      const bar = ctx.createLinearGradient(x, chartBottom - actualHeight, x, chartBottom);
      bar.addColorStop(0, colors[index]);
      bar.addColorStop(1, "rgba(59, 91, 219, .38)");
      ctx.fillStyle = bar;
      ctx.fillRect(x + slot * 0.16, chartBottom - actualHeight, slot * 0.68, actualHeight);
      ctx.setLineDash([4, 3]);
      line(ctx, x + slot * 0.1, expectedY, x + slot * 0.9, expectedY, "#0F766E", 1.5);
      ctx.setLineDash([]);
      label(ctx, String(data.counts[index]), x + slot / 2, Math.max(chartTop + 10, chartBottom - actualHeight - 4), colors[index], 8);
      label(ctx, category, x + slot / 2 - Math.max(5, category.length * 2.2), chartBottom + 13, "#465268", 8);
    });
    label(ctx, "Rəngli sütun: müşahidə · kəsik xətt: nəzəri gözlənti", chartLeft, 16, "#0F766E", 8);
  }

  function draw(id, canvas, p, result, elapsed) {
    const dimensions = surface(canvas);
    if (!dimensions) return;
    const { context: ctx, width, height } = dimensions;
    background(ctx, width, height);
    if (id === taskIds[0]) return drawLinear(ctx, width, height, p);
    if (id === taskIds[1]) return drawQuadratic(ctx, width, height, p, result.data);
    if (id === taskIds[2]) return drawTransform(ctx, width, height, p, result.data);
    if (id === taskIds[3]) return drawPolynomial(ctx, width, height, p, result.data);
    if (id === taskIds[4]) return drawRational(ctx, width, height, p, result.data);
    if (id === taskIds[5]) return drawExponential(ctx, width, height, result.data);
    if (id === taskIds[6]) return drawTrigonometry(ctx, width, height, result.data, elapsed || 0);
    if (id === taskIds[7]) return drawTriangle(ctx, width, height, result.data);
    if (id === taskIds[8]) return drawNumberLine(ctx, width, height, result.data);
    if (id === taskIds[9]) return drawComplex(ctx, width, height, p, result.data);
    if (id === taskIds[10]) return drawVectors(ctx, width, height, result.data);
    if (id === taskIds[11]) return drawCircleLine(ctx, width, height, p, result.data);
    if (id === taskIds[12]) return drawPolygon(ctx, width, height, result.data);
    if (id === taskIds[13]) return drawSolid(ctx, width, height, result.data);
    if (id === taskIds[14]) return drawLimit(ctx, width, height, p, result.data);
    if (id === taskIds[15]) return drawDerivative(ctx, width, height, result.data);
    if (id === taskIds[16]) return drawIntegral(ctx, width, height, result.data);
    if (id === taskIds[18]) return drawProbability(ctx, width, height, result.data);
    drawGalton(ctx, width, height, result.data);
  }

  function initialize(root, bind, markReady) {
    const cleanups = [];
    definitions.forEach((simulation) => {
      const card = root.querySelector(`[data-math-card="${simulation.id}"]`);
      if (!card) return;
      const canvas = card.querySelector(`[data-math-canvas="${simulation.id}"]`);
      const summary = card.querySelector(`[data-math-summary="${simulation.id}"]`);
      const detail = card.querySelector(`[data-math-detail="${simulation.id}"]`);
      const startButton = card.querySelector('[data-math-action="start"]');
      const stopButton = card.querySelector('[data-math-action="stop"]');
      let elapsed = 0;
      let running = false;
      let previousTime = null;
      let frameId = null;
      let galtonState = { counts: Array(9).fill(0), dropped: 0, activeBalls: [], lastSpawn: null };
      let probabilityState = { mode: "dice", counts: Array(6).fill(0), completed: 0, lastTrial: null };

      function currentValues() {
        return valuesFor(card, simulation);
      }

      function update(ready) {
        const params = currentValues();
        if (simulation.id === taskIds[18] && probabilityState.mode !== params.mode) resetProbability();
        if (simulation.id === taskIds[13]) {
          const heightInput = card.querySelector(`[data-math-control="${simulation.id}:height"]`);
          if (heightInput) heightInput.closest("label").hidden = params.solid === "sphere";
        }
        if (simulation.id === taskIds[17] && galtonState.counts.length !== params.rows + 1) {
          galtonState = { counts: Array(params.rows + 1).fill(0), dropped: 0, activeBalls: [], lastSpawn: null };
        }
        const simulationState = simulation.id === taskIds[17] ? galtonState : simulation.id === taskIds[18] ? probabilityState : null;
        const result = calculate(simulation.id, params, simulationState);
        summary.textContent = result.summary;
        detail.textContent = result.detail;
        simulation.controls.forEach((control) => {
          const output = card.querySelector(`[data-math-output="${simulation.id}:${control.key}"]`);
          if (output) output.textContent = `${params[control.key]}${control.unit || ""}`;
        });
        draw(simulation.id, canvas, params, result, elapsed);
        if (ready) markReady(simulation.id, "Parametrləri dəyişdin və hesablamaları müşahidə etdin.");
      }

      function resetGalton() {
        const rows = currentValues().rows;
        galtonState = { counts: Array(rows + 1).fill(0), dropped: 0, activeBalls: [], lastSpawn: null };
      }

      function resetProbability() {
        const mode = currentValues().mode;
        const categories = mode === "coin" ? 2 : mode === "balls" ? 4 : 6;
        probabilityState = { mode, counts: Array(categories).fill(0), completed: 0, lastTrial: null };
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

      function dropBalls(timestamp, target) {
        if (galtonState.lastSpawn === null) galtonState.lastSpawn = timestamp;
        if (timestamp - galtonState.lastSpawn >= 120 && galtonState.dropped < target) {
          const batch = Math.min(6, target - galtonState.dropped);
          for (let index = 0; index < batch; index += 1) {
            const path = [0];
            for (let row = 0; row < currentValues().rows; row += 1) path.push(path[row] + (Math.random() < 0.5 ? 0 : 1));
            const ballColors = ["#E14E84", "#3B82F6", "#EAB308", "#22A06B", "#A855F7", "#F97316"];
            galtonState.activeBalls.push({ path, started: timestamp, color: ballColors[Math.floor(Math.random() * ballColors.length)] });
            galtonState.dropped += 1;
          }
          galtonState.lastSpawn = timestamp;
        }
        const rows = currentValues().rows;
        galtonState.activeBalls = galtonState.activeBalls.filter((ball) => {
          const progress = Math.min(1, (timestamp - ball.started) / (rows * 90));
          ball.progress = progress;
          if (progress >= 1) {
            galtonState.counts[ball.path[rows]] += 1;
            return false;
          }
          return true;
        });
      }

      function recordProbabilityTrials(timestamp, target) {
        if (probabilityState.lastTrial === null) probabilityState.lastTrial = timestamp;
        if (timestamp - probabilityState.lastTrial < 85 || probabilityState.completed >= target) return;
        const mode = currentValues().mode;
        const batch = Math.min(12, target - probabilityState.completed);
        for (let index = 0; index < batch; index += 1) {
          let outcome;
          if (mode === "coin") outcome = Math.floor(Math.random() * 2);
          else if (mode === "balls") {
            const draw = Math.random();
            outcome = draw < 0.5 ? 0 : draw < 0.8 ? 1 : draw < 0.9 ? 2 : 3;
          } else outcome = Math.floor(Math.random() * 6);
          probabilityState.counts[outcome] += 1;
          probabilityState.completed += 1;
        }
        probabilityState.lastTrial = timestamp;
      }

      function animate(timestamp) {
        if (!running) return;
        if (previousTime !== null) elapsed += Math.min((timestamp - previousTime) / 1000, 0.08);
        previousTime = timestamp;
        if (simulation.id === taskIds[17]) dropBalls(timestamp, currentValues().balls);
        if (simulation.id === taskIds[18]) recordProbabilityTrials(timestamp, currentValues().trials);
        update(false);
        const complete = simulation.id === taskIds[17]
          ? galtonState.dropped >= currentValues().balls && galtonState.activeBalls.length === 0
          : simulation.id === taskIds[18] ? probabilityState.completed >= currentValues().trials : elapsed >= 14;
        if (complete) {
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
        if (simulation.id === taskIds[17]) resetGalton();
        else if (simulation.id === taskIds[18]) resetProbability();
        else if (elapsed >= 14) elapsed = 0;
        running = true;
        previousTime = null;
        startButton.disabled = true;
        stopButton.disabled = false;
        markReady(simulation.id, "Simulyasiya işləyir; qrafik və hesablamalar yenilənir.");
        frameId = requestAnimationFrame(animate);
      }

      function reset() {
        simulation.controls.forEach((control) => {
          const input = card.querySelector(`[data-math-control="${simulation.id}:${control.key}"]`);
          input.value = control.value;
        });
        if (running) stop();
        elapsed = 0;
        if (simulation.id === taskIds[17]) resetGalton();
        if (simulation.id === taskIds[18]) resetProbability();
        update(false);
        const status = card.querySelector(`[data-lab-status="${simulation.id}"]`);
        if (status) status.textContent = "Parametrlər ilkin vəziyyətə qaytarıldı.";
      }

      simulation.controls.forEach((control) => {
        const input = card.querySelector(`[data-math-control="${simulation.id}:${control.key}"]`);
        bind(input, control.type === "select" ? "change" : "input", () => {
          if (simulation.id === taskIds[17]) {
            if (running) stop();
            resetGalton();
          }
          if (simulation.id === taskIds[18]) {
            if (running) stop();
            resetProbability();
          }
          update(true);
        });
      });
      bind(startButton, "click", start);
      bind(stopButton, "click", stop);
      bind(card.querySelector('[data-math-action="reset"]'), "click", reset);
      bind(window, "resize", () => update(false));
      update(false);
      cleanups.push(() => {
        running = false;
        if (frameId !== null) cancelAnimationFrame(frameId);
      });
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }

  window.STUDYHUB_MATH_SIMULATIONS = { render, initialize, tasks: taskMetadata };
})();
