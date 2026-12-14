(() => {
  const gradeLabels = { 7: "7-ci", 8: "8-ci", 9: "9-cu", 10: "10-cu", 11: "11-ci" };
  const taskIds = [
    "chem-atomic-structure",
    "chem-periodic-trends",
    "chem-bond-types",
    "chem-gas-laws",
    "chem-solution-concentration",
    "chem-acid-base-titration",
    "chem-reaction-rate",
    "chem-equilibrium",
    "chem-electrolysis",
    "chem-daniell-cell",
    "chem-hydrocarbon-model",
    "chem-alkene-hydration",
    "ethanol-dehydration-reactor",
    "organic-reaction-vial",
    "chem-esterification",
    "chem-carbohydrate-tests"
  ];
  const elements = [
    { z: 1, symbol: "H", name: "Hidrogen", group: 1, period: 1, radius: 53, en: 2.20, metal: 0 },
    { z: 2, symbol: "He", name: "Helium", group: 18, period: 1, radius: 31, en: null, metal: 0 },
    { z: 3, symbol: "Li", name: "Litium", group: 1, period: 2, radius: 167, en: 0.98, metal: 1 },
    { z: 4, symbol: "Be", name: "Berillium", group: 2, period: 2, radius: 112, en: 1.57, metal: 0.8 },
    { z: 5, symbol: "B", name: "Bor", group: 13, period: 2, radius: 87, en: 2.04, metal: 0.35 },
    { z: 6, symbol: "C", name: "Karbon", group: 14, period: 2, radius: 67, en: 2.55, metal: 0.05 },
    { z: 7, symbol: "N", name: "Azot", group: 15, period: 2, radius: 56, en: 3.04, metal: 0 },
    { z: 8, symbol: "O", name: "Oksigen", group: 16, period: 2, radius: 48, en: 3.44, metal: 0 },
    { z: 9, symbol: "F", name: "Flüor", group: 17, period: 2, radius: 42, en: 3.98, metal: 0 },
    { z: 10, symbol: "Ne", name: "Neon", group: 18, period: 2, radius: 38, en: null, metal: 0 },
    { z: 11, symbol: "Na", name: "Natrium", group: 1, period: 3, radius: 190, en: 0.93, metal: 1 },
    { z: 12, symbol: "Mg", name: "Maqnezium", group: 2, period: 3, radius: 145, en: 1.31, metal: 0.85 },
    { z: 13, symbol: "Al", name: "Alüminium", group: 13, period: 3, radius: 118, en: 1.61, metal: 0.7 },
    { z: 14, symbol: "Si", name: "Silisium", group: 14, period: 3, radius: 111, en: 1.90, metal: 0.45 },
    { z: 15, symbol: "P", name: "Fosfor", group: 15, period: 3, radius: 98, en: 2.19, metal: 0.15 },
    { z: 16, symbol: "S", name: "Kükürd", group: 16, period: 3, radius: 88, en: 2.58, metal: 0.05 },
    { z: 17, symbol: "Cl", name: "Xlor", group: 17, period: 3, radius: 79, en: 3.16, metal: 0 },
    { z: 18, symbol: "Ar", name: "Arqon", group: 18, period: 3, radius: 71, en: null, metal: 0 },
    { z: 19, symbol: "K", name: "Kalium", group: 1, period: 4, radius: 243, en: 0.82, metal: 1 },
    { z: 20, symbol: "Ca", name: "Kalsium", group: 2, period: 4, radius: 194, en: 1.00, metal: 0.9 }
  ];
  const bonds = {
    ionic: { name: "NaCl · ion rabitəsi", atom1: "Na⁺", atom2: "Cl⁻", en1: 0.93, en2: 3.16 },
    polar: { name: "HCl · polyar kovalent", atom1: "Hδ⁺", atom2: "Clδ⁻", en1: 2.20, en2: 3.16 },
    nonpolar: { name: "H₂ · qeyri-polyar kovalent", atom1: "H", atom2: "H", en1: 2.20, en2: 2.20 }
  };
  const hydrocarbons = {
    methane: { name: "Metan", formula: "CH₄", hybrid: "sp³", angle: 109.5, isomers: 1, atoms: [["C", 0.5, 0.5], ["H", 0.24, 0.22], ["H", 0.76, 0.22], ["H", 0.24, 0.78], ["H", 0.76, 0.78]], links: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    ethene: { name: "Eten", formula: "C₂H₄", hybrid: "sp²", angle: 120, isomers: 1, atoms: [["C", 0.38, 0.5], ["C", 0.62, 0.5], ["H", 0.22, 0.28], ["H", 0.22, 0.72], ["H", 0.78, 0.28], ["H", 0.78, 0.72]], links: [[0, 1, 2], [0, 2], [0, 3], [1, 4], [1, 5]] },
    ethyne: { name: "Etin", formula: "C₂H₂", hybrid: "sp", angle: 180, isomers: 1, atoms: [["H", 0.18, 0.5], ["C", 0.38, 0.5], ["C", 0.62, 0.5], ["H", 0.82, 0.5]], links: [[0, 1], [1, 2, 3], [2, 3]] },
    propane: { name: "Propan", formula: "C₃H₈", hybrid: "sp³", angle: 109.5, isomers: 1, atoms: [["C", 0.3, 0.5], ["C", 0.5, 0.5], ["C", 0.7, 0.5], ["H", 0.16, 0.24], ["H", 0.16, 0.76], ["H", 0.3, 0.2], ["H", 0.3, 0.8], ["H", 0.5, 0.2], ["H", 0.5, 0.8], ["H", 0.7, 0.2], ["H", 0.7, 0.8], ["H", 0.84, 0.24], ["H", 0.84, 0.76]], links: [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8], [2, 9], [2, 10], [2, 11], [2, 12]] },
    butane: { name: "n-Butan", formula: "C₄H₁₀", hybrid: "sp³", angle: 109.5, isomers: 2, atoms: [["C", 0.22, 0.5], ["C", 0.41, 0.5], ["C", 0.59, 0.5], ["C", 0.78, 0.5], ["H", 0.11, 0.25], ["H", 0.11, 0.75], ["H", 0.22, 0.19], ["H", 0.22, 0.81], ["H", 0.41, 0.22], ["H", 0.41, 0.78], ["H", 0.59, 0.22], ["H", 0.59, 0.78], ["H", 0.78, 0.19], ["H", 0.78, 0.81], ["H", 0.89, 0.25], ["H", 0.89, 0.75]], links: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 8], [1, 9], [2, 10], [2, 11], [3, 12], [3, 13], [3, 14], [3, 15]] },
    isobutane: { name: "2-Metilpropan", formula: "C₄H₁₀", hybrid: "sp³", angle: 109.5, isomers: 2, atoms: [["C", 0.5, 0.5], ["C", 0.3, 0.28], ["C", 0.3, 0.72], ["C", 0.7, 0.5], ["H", 0.5, 0.22], ["H", 0.5, 0.78], ["H", 0.18, 0.18], ["H", 0.18, 0.38], ["H", 0.18, 0.62], ["H", 0.18, 0.82], ["H", 0.82, 0.38], ["H", 0.82, 0.62], ["H", 0.3, 0.12], ["H", 0.3, 0.88], ["H", 0.7, 0.32], ["H", 0.7, 0.68]], links: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 6], [1, 7], [1, 12], [1, 13], [2, 8], [2, 9], [3, 10], [3, 11], [3, 14], [3, 15]] }
  };
  const alkenes = {
    ethene: { name: "Eten", formula: "CH₂=CH₂", product: "Etanol", equation: "CH₂=CH₂ + H₂O → CH₃CH₂OH" },
    propene: { name: "Propen", formula: "CH₃CH=CH₂", product: "Propan-2-ol", equation: "CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃" },
    isobutene: { name: "2-Metilpropen", formula: "(CH₃)₂C=CH₂", product: "2-Metilpropan-2-ol", equation: "(CH₃)₂C=CH₂ + H₂O → (CH₃)₃COH" }
  };
  const definitions = [
    {
      id: taskIds[0], grade: "8", title: "Atom Quruluşu və Elektron Konfiqurasiyası", topic: "İlk 20 element",
      formula: "Elektronlar orbitalları artan enerji sırası ilə doldurur: 1s → 2s → 2p → 3s → 3p → 4s",
      controls: [{ key: "atomic", label: "Atom nömrəsi Z", min: 1, max: 20, step: 1, value: 8, unit: "" }]
    },
    {
      id: taskIds[1], grade: "8", title: "Dövri Cədvəl Trendləri Vizualizatoru", topic: "Atom radiusu və elektromənfilik",
      formula: "Periodda soldan sağa: r azalır, χ artır · Qrupda yuxarıdan aşağı: r artır",
      controls: [{ key: "element", label: "Element (Z)", min: 3, max: 18, step: 1, value: 11, unit: "" }]
    },
    {
      id: taskIds[2], grade: "8", title: "Kimyəvi Rabitə Növləri", topic: "İon və kovalent rabitə",
      formula: "Δχ = |χ₁ − χ₂| · böyük Δχ elektron sıxlığının qeyri-bərabər paylanmasını göstərir",
      controls: [{ key: "bond", label: "Rabitə nümunəsi", type: "select", value: "ionic", options: [["ionic", "NaCl · ion"], ["polar", "HCl · polyar"], ["nonpolar", "H₂ · qeyri-polyar"]] }]
    },
    {
      id: taskIds[3], grade: "10", title: "Mendeleyev-Klapeyron və Qazların Həcmi", topic: "İdeal qaz",
      formula: "PV = nRT  ·  R = 0.08206 L·atm·mol⁻¹·K⁻¹",
      controls: [
        { key: "moles", label: "Maddə miqdarı n", min: 0.1, max: 5, step: 0.1, value: 1, unit: " mol" },
        { key: "temperature", label: "Temperatur T", min: 200, max: 600, step: 5, value: 300, unit: " K" },
        { key: "pressure", label: "Təzyiq P", min: 0.5, max: 5, step: 0.1, value: 1, unit: " atm" }
      ]
    },
    {
      id: taskIds[4], grade: "9", title: "Məhlulların Qatılığı və Durulaşdırılması", topic: "Kütlə payı və molyar qatılıq",
      formula: "ω = mₛ/mₘəhlul × 100%  ·  C = n/V  ·  durulaşdırma: C₁V₁ = C₂V₂",
      controls: [
        { key: "solute", label: "NaCl kütləsi", min: 1, max: 50, step: 1, value: 10, unit: " g" },
        { key: "water", label: "İlkin su həcmi", min: 50, max: 1000, step: 10, value: 200, unit: " mL" },
        { key: "addedWater", label: "Əlavə olunan su", min: 0, max: 1000, step: 10, value: 300, unit: " mL" }
      ]
    },
    {
      id: taskIds[5], grade: "9", title: "Turşu-Əsas Titrləməsi və pH Şkalası", topic: "HCl + NaOH",
      formula: "HCl + NaOH → NaCl + H₂O  ·  pH = −log₁₀[H⁺]",
      controls: [
        { key: "acidConcentration", label: "HCl qatılığı", min: 0.1, max: 1, step: 0.05, value: 0.5, unit: " mol/L" },
        { key: "acidVolume", label: "HCl həcmi", min: 10, max: 50, step: 1, value: 25, unit: " mL" },
        { key: "baseConcentration", label: "NaOH qatılığı", min: 0.1, max: 1, step: 0.05, value: 0.5, unit: " mol/L" },
        { key: "baseVolume", label: "Əlavə olunan NaOH", min: 0, max: 60, step: 1, value: 25, unit: " mL" }
      ]
    },
    {
      id: taskIds[6], grade: "9", title: "Kimyəvi Reaksiya Sürəti və Katalizator Təsiri", topic: "Toqquşma nəzəriyyəsi",
      formula: "v ∝ k[A]ⁿ  ·  k = A·e⁻ᴱᵃ⁄ᴿᵀ  ·  katalizator Eₐ-nı azaldır",
      controls: [
        { key: "temperature", label: "Temperatur", min: 10, max: 80, step: 1, value: 25, unit: " °C" },
        { key: "concentration", label: "Qatılıq", min: 0.1, max: 2, step: 0.1, value: 1, unit: " mol/L" },
        { key: "surface", label: "Səth sahəsi", min: 1, max: 10, step: 1, value: 5, unit: "×" },
        { key: "catalyst", label: "Katalizator amili", min: 1, max: 5, step: 1, value: 1, unit: "×" }
      ]
    },
    {
      id: taskIds[7], grade: "10", title: "Kimyəvi Tarazlıq — Le-Şatelye Prinsipi", topic: "N₂ + 3H₂ ⇌ 2NH₃",
      formula: "N₂ + 3H₂ ⇌ 2NH₃ + istilik  ·  təzyiq artdıqda tarazlıq az mol tərəfə sürüşür",
      controls: [
        { key: "pressure", label: "Ümumi təzyiq", min: 1, max: 100, step: 1, value: 20, unit: " atm" },
        { key: "temperature", label: "Temperatur", min: 250, max: 700, step: 5, value: 450, unit: " K" },
        { key: "ammonia", label: "Başlanğıc NH₃ payı", min: 1, max: 15, step: 1, value: 5, unit: " %" }
      ]
    },
    {
      id: taskIds[8], grade: "10", title: "Elektroliz Prosesi", topic: "Əridilmiş və sulu elektrolitlər",
      formula: "Q = It  ·  n(e⁻) = Q/F  ·  F = 96 485 C/mol",
      controls: [
        { key: "electrolyte", label: "Elektrolit", type: "select", value: "brine", options: [["molten", "Əridilmiş NaCl"], ["brine", "Sulu NaCl"], ["copper", "CuSO₄ məhlulu"]] },
        { key: "current", label: "Cərəyan", min: 0.2, max: 5, step: 0.1, value: 1, unit: " A" },
        { key: "time", label: "Müddət", min: 1, max: 30, step: 1, value: 10, unit: " dəq" }
      ]
    },
    {
      id: taskIds[9], grade: "10", title: "Qalvanik Element — Daniell-Yakobi Batareyası", topic: "Zn-Cu elektrokimyəvi element",
      formula: "Zn → Zn²⁺ + 2e⁻  ·  Cu²⁺ + 2e⁻ → Cu  ·  E = E° − (RT/2F)lnQ",
      controls: [
        { key: "zinc", label: "[Zn²⁺]", min: 0.01, max: 1, step: 0.01, value: 1, unit: " mol/L" },
        { key: "copper", label: "[Cu²⁺]", min: 0.01, max: 1, step: 0.01, value: 1, unit: " mol/L" },
        { key: "temperature", label: "Temperatur", min: 15, max: 50, step: 1, value: 25, unit: " °C" }
      ]
    },
    {
      id: taskIds[10], grade: "10", title: "Karbohidrogenlərin İzomerliyi və Hibridləşməsi", topic: "Molekulyar quruluş",
      formula: "sp³: 109.5°  ·  sp²: 120°  ·  sp: 180°",
      controls: [{ key: "molecule", label: "Karbohidrogen", type: "select", value: "methane", options: [["methane", "Metan · CH₄"], ["ethene", "Eten · C₂H₄"], ["ethyne", "Etin · C₂H₂"], ["propane", "Propan · C₃H₈"], ["butane", "n-Butan · C₄H₁₀"], ["isobutane", "2-Metilpropan · C₄H₁₀"]] }]
    },
    {
      id: taskIds[11], grade: "10", title: "Alkenlərin Hidratlaşması və Markovnikov Qaydası", topic: "Alkenlərə suyun birləşməsi",
      formula: "H⁺ katalizatorunda H, H-si çox olan C atomuna; OH isə daha çox əvəzlənmiş C-yə birləşir",
      controls: [
        { key: "alkene", label: "Alken", type: "select", value: "propene", options: [["ethene", "Eten"], ["propene", "Propen"], ["isobutene", "2-Metilpropen"]] },
        { key: "conversion", label: "Çevrilmə dərəcəsi", min: 0, max: 100, step: 1, value: 65, unit: " %" }
      ]
    },
    {
      id: taskIds[12], grade: "11", title: "Spirtlərin Dehidratlaşma Temperatur Reaktoru", topic: "11-ci sinif · Etanol",
      formula: "2C₂H₅OH → C₂H₅OC₂H₅ + H₂O  (<140°C)  ·  C₂H₅OH → C₂H₄ + H₂O  (>140°C)",
      controls: [
        { key: "temperature", label: "Temperatur", min: 100, max: 180, step: 1, value: 130, unit: " °C" },
        { key: "catalyst", label: "Qatı H₂SO₄ katalizatoru", type: "checkbox", value: true }
      ]
    },
    {
      id: taskIds[13], grade: "11", title: "Üzvi Birləşmələrin Təyini — Virtual Sınaq Şüşəsi", topic: "Keyfiyyət reaksiyaları",
      formula: "Funksional qrup + seçici reaktiv → müşahidə olunan rəng / çöküntü",
      controls: [
        { key: "compound", label: "Üzvi maddə", type: "select", value: "ethanol", options: [["ethanol", "Etanol"], ["glycol", "Etilenqlikol"], ["glycerin", "Qliserin"], ["phenol", "Fenol"]] },
        { key: "reagent", label: "Reaktiv", type: "select", value: "copper", options: [["copper", "Təzə Cu(OH)₂"], ["iron", "FeCl₃ məhlulu"], ["bromine", "Bromlu su"], ["sodium", "Natrium metalı"]] },
        { key: "amount", label: "Reaktiv miqdarı", min: 1, max: 10, step: 1, value: 4, unit: " mL" }
      ]
    },
    {
      id: taskIds[14], grade: "11", title: "Efirləşmə və Sabunlaşma Reaksiyası", topic: "Mürəkkəb efirlər",
      formula: "RCOOH + R′OH ⇌ RCOOR′ + H₂O  ·  RCOOR′ + NaOH → RCOONa + R′OH",
      controls: [
        { key: "acid", label: "Karbon turşusu", type: "select", value: "acetic", options: [["acetic", "Sirkə turşusu"], ["formic", "Qarışqa turşusu"], ["butyric", "Yağ turşusu"]] },
        { key: "alcohol", label: "Spirt", type: "select", value: "ethanol", options: [["methanol", "Metanol"], ["ethanol", "Etanol"], ["butanol", "Butan-1-ol"]] },
        { key: "pathway", label: "Reaksiya şəraiti", type: "select", value: "esterification", options: [["esterification", "Efir alınması · H₂SO₄"], ["saponification", "Sabunlaşma · NaOH"]] },
        { key: "conversion", label: "Reaksiya dərəcəsi", min: 0, max: 100, step: 1, value: 70, unit: " %" }
      ]
    },
    {
      id: taskIds[15], grade: "11", title: "Karbohidratların Təyini və Qıcqırması", topic: "Qlükoza və nişasta",
      formula: "C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ → 2Ag↓  ·  C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂",
      controls: [
        { key: "carbohydrate", label: "Karbohidrat", type: "select", value: "glucose", options: [["glucose", "Qlükoza"], ["starch", "Nişasta"]] },
        { key: "test", label: "Sınaq", type: "select", value: "tollens", options: [["tollens", "Gümüş-güzgü · Tollens"], ["iodine", "Yod məhlulu"], ["fermentation", "Spirt qıcqırması · maya"]] },
        { key: "temperature", label: "Temperatur", min: 10, max: 40, step: 1, value: 30, unit: " °C" },
        { key: "mass", label: "Qlükoza kütləsi", min: 1, max: 50, step: 1, value: 10, unit: " g" }
      ]
    }
  ];

  const taskMetadata = definitions.map((simulation) => ({
    id: simulation.id,
    title: simulation.title,
    subject: "Kimya",
    topic: simulation.topic,
    grade: simulation.grade
  }));

  function format(value, digits) {
    return Number(value).toFixed(digits === undefined ? 2 : digits);
  }

  function rangeControl(simulation, control) {
    return `<label class="simulation-range-control"><span>${control.label}<output data-chem-output="${simulation.id}:${control.key}">${control.value}${control.unit || ""}</output></span><input type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" data-chem-control="${simulation.id}:${control.key}"></label>`;
  }

  function selectControl(simulation, control) {
    const options = control.options.map(([value, label]) => `<option value="${value}"${value === control.value ? " selected" : ""}>${label}</option>`).join("");
    return `<label class="simulation-select-control">${control.label}<select data-chem-control="${simulation.id}:${control.key}">${options}</select></label>`;
  }

  function checkboxControl(simulation, control) {
    return `<label class="simulation-check-control"><input type="checkbox" data-chem-control="${simulation.id}:${control.key}"${control.value ? " checked" : ""}><span>${control.label}</span></label>`;
  }

  function renderCard(simulation, completionButton) {
    const controls = simulation.controls.map((control) => {
      if (control.type === "select") return selectControl(simulation, control);
      if (control.type === "checkbox") return checkboxControl(simulation, control);
      return rangeControl(simulation, control);
    }).join("");
    return `<article class="lab-card offline-lab-card simulation-lab-card chemistry-simulation-card" data-lab-subject="Kimya" data-grade="${simulation.grade}" data-simulation-id="${simulation.id}" data-chem-card="${simulation.id}">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#2B9348">⚗</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <div class="sim-card-badges"><span class="sim-subject-badge">Kimya</span><span class="sim-grade-badge">${gradeLabels[simulation.grade]} sinif</span></div>
      <p class="eyebrow">${simulation.topic}</p><h3>${simulation.title}</h3>
      <div class="simulation-equation" data-chem-formula>${simulation.formula}</div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="250" data-chem-canvas="${simulation.id}" aria-label="${simulation.title} üçün canlı kimyəvi vizuallaşdırma"></canvas></div>
      <div class="simulation-readout" aria-live="polite"><strong data-chem-summary="${simulation.id}"></strong><span data-chem-detail="${simulation.id}"></span></div>
      <div class="simulation-controls">${controls}</div>
      <div class="motion-controls chemistry-actions"><button class="primary-button" type="button" data-chem-action="start" data-chem-id="${simulation.id}">Başlat ▶</button><button class="secondary-button" type="button" data-chem-action="stop" data-chem-id="${simulation.id}" disabled>DayandırⅡ</button><button class="secondary-button" type="button" data-chem-action="reset" data-chem-id="${simulation.id}">Sıfırla ↺</button></div>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${simulation.id}" role="status">Parametrləri dəyiş və reaksiyanı müşahidə et.</p>${completionButton(simulation.id, true)}</div>
    </article>`;
  }

  function render(completionButton) {
    return definitions.map((simulation) => renderCard(simulation, completionButton)).join("");
  }

  function valuesFor(card, simulation) {
    const values = {};
    simulation.controls.forEach((control) => {
      const input = card.querySelector(`[data-chem-control="${simulation.id}:${control.key}"]`);
      values[control.key] = control.type === "select" ? input.value : control.type === "checkbox" ? input.checked : Number(input.value);
    });
    return values;
  }

  function calculate(id, p) {
    if (id === taskIds[0]) {
      const element = elements[p.atomic - 1];
      const shells = [2, 8, 8, 2];
      let remaining = element.z;
      const occupancy = shells.map((capacity) => {
        const count = Math.min(remaining, capacity);
        remaining -= count;
        return count;
      }).filter((count, index) => count || index === 0);
      const orbitals = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["4s", 2]];
      remaining = element.z;
      const configuration = orbitals.map(([orbital, capacity]) => {
        const count = Math.min(remaining, capacity);
        remaining -= count;
        return count ? `${orbital}${["⁰", "¹", "²", "³", "⁴", "⁵", "⁶"][count]}` : "";
      }).filter(Boolean).join(" ");
      return { summary: `${element.name} · ${element.symbol} · Z = ${element.z}`, detail: `Elektron qatları: ${occupancy.join(" · ")}  |  Konfiqurasiya: ${configuration}  |  Valent elektronları: ${occupancy[occupancy.length - 1]}` , data: { element, occupancy } };
    }
    if (id === taskIds[1]) {
      const element = elements.find((item) => item.z === p.element);
      const metallicity = Math.round(element.metal * 100);
      return { summary: `${element.name} (${element.symbol}) · ${element.period}-ci period, ${element.group}-ci qrup`, detail: `Atom radiusu ≈ ${element.radius} pm  |  Elektromənfilik χ = ${element.en === null ? "—" : element.en}  |  Metallıq xarakteri ≈ ${metallicity}%`, data: { element, metallicity } };
    }
    if (id === taskIds[2]) {
      const bond = bonds[p.bond];
      const delta = Math.abs(bond.en1 - bond.en2);
      const classification = delta > 1.7 ? "əsasən ion" : delta > 0.4 ? "polyar kovalent" : "qeyri-polyar kovalent";
      return { summary: `${bond.name} · Δχ = ${format(delta, 2)}`, detail: `Elektron sıxlığı ${delta > 0.4 ? `${bond.atom1.replace(/[⁺⁻δ]/g, "")} atomundan ${bond.atom2.replace(/[⁺⁻δ]/g, "")} atomuna tərəf çəkilir` : "iki atom arasında bərabər paylanır"}; rabitə xarakteri: ${classification}.`, data: { bond, delta } };
    }
    if (id === taskIds[3]) {
      const volume = p.moles * 0.082057 * p.temperature / p.pressure;
      return { summary: `V = ${format(volume)} L`, detail: `${format(p.moles)} mol · ${p.temperature} K · ${format(p.pressure, 1)} atm  |  Sabitlərdən ikisi dəyişdikdə qazın həcmi PV = nRT ilə tapılır.`, data: { volume } };
    }
    if (id === taskIds[4]) {
      const totalWater = p.water + p.addedWater;
      const totalMass = p.solute + totalWater;
      const massFraction = p.solute / totalMass * 100;
      const molarity = (p.solute / 58.44) / (totalWater / 1000);
      return { summary: `ω = ${format(massFraction, 2)}%  ·  C = ${format(molarity, 3)} mol/L`, detail: `NaCl: ${p.solute} g; su: ${totalWater} mL  |  Su əlavə olunduqdan sonra molyar qatılıq ${format(molarity, 3)} mol/L olur.`, data: { massFraction, molarity, fill: Math.min(0.82, 0.24 + totalWater / 1500) } };
    }
    if (id === taskIds[5]) {
      const acidMoles = p.acidConcentration * p.acidVolume / 1000;
      const baseMoles = p.baseConcentration * p.baseVolume / 1000;
      const totalLitres = (p.acidVolume + p.baseVolume) / 1000;
      const excess = acidMoles - baseMoles;
      const pH = Math.abs(excess) < 1e-10 ? 7 : excess > 0 ? -Math.log10(excess / totalLitres) : 14 + Math.log10(-excess / totalLitres);
      const safePH = Math.max(0, Math.min(14, pH));
      const color = safePH < 7 ? "#E64B5D" : safePH > 8.2 ? "#D642A6" : "#B9CF65";
      return { summary: `pH = ${format(safePH, 2)} · ${excess > 0 ? "turş mühit" : excess < 0 ? "qələvi mühit" : "ekvivalentlik nöqtəsi"}`, detail: `HCl: ${format(acidMoles * 1000, 2)} mmol  |  NaOH: ${format(baseMoles * 1000, 2)} mmol  |  Fenolftalein ${safePH >= 8.2 ? "çəhrayı" : "rəngsiz"}; lakmus ${safePH < 5 ? "qırmızı" : safePH > 8 ? "mavi" : "bənövşəyi"}.`, data: { pH: safePH, color, acidMoles, baseMoles } };
    }
    if (id === taskIds[6]) {
      const temperatureK = p.temperature + 273.15;
      const catalystFactor = p.catalyst;
      const arrhenius = Math.exp(-50000 / 8.314 * (1 / temperatureK - 1 / 298.15));
      const rate = p.concentration * p.surface * catalystFactor * arrhenius;
      return { summary: `Nisbi reaksiya sürəti = ${format(rate, 2)}×`, detail: `T = ${p.temperature}°C  |  [A] = ${format(p.concentration, 1)} mol/L  |  səth ×${p.surface}  |  katalizator amili ×${p.catalyst}.`, data: { rate } };
    }
    if (id === taskIds[7]) {
      const fraction = p.ammonia / 100;
      const pN2 = p.pressure * (1 - fraction) / 4;
      const pH2 = 3 * pN2;
      const pNH3 = p.pressure * fraction;
      const quotient = pNH3 * pNH3 / (pN2 * pH2 * pH2 * pH2);
      const equilibrium = 0.001 * Math.exp(-92000 / 8.314 * (1 / 450 - 1 / p.temperature));
      const shift = quotient < equilibrium ? "irəli · NH₃ yaranması" : quotient > equilibrium ? "geri · N₂ və H₂ yaranması" : "tarazlıqda";
      return { summary: `Qₚ = ${quotient.toExponential(2)}  ·  Kₚ≈${equilibrium.toExponential(2)}  ·  sürüşmə: ${shift}`, detail: `Təzyiq ${p.pressure} atm  |  temperatur ${p.temperature} K  |  təzyiq artımı az mol olan NH₃ tərəfini, temperatur artımı isə endotermik geri istiqaməti dəstəkləyir.`, data: { quotient, equilibrium, shift, forward: quotient < equilibrium } };
    }
    if (id === taskIds[8]) {
      const electronMoles = p.current * p.time * 60 / 96485;
      const gasVolume = electronMoles / 2 * 22.414 * 1000;
      let cathode;
      let anode;
      let product;
      if (p.electrolyte === "molten") {
        cathode = "Katod: Na⁺ + e⁻ → Na";
        anode = "Anod: 2Cl⁻ → Cl₂ + 2e⁻";
        product = `Na: ${format(electronMoles * 22.99, 3)} g · Cl₂: ${format(gasVolume, 1)} mL`;
      } else if (p.electrolyte === "brine") {
        cathode = "Katod: 2H₂O + 2e⁻ → H₂ + 2OH⁻";
        anode = "Anod: 2Cl⁻ → Cl₂ + 2e⁻";
        product = `H₂ və Cl₂: hərəsindən təqribən ${format(gasVolume, 1)} mL`;
      } else {
        cathode = "Katod: Cu²⁺ + 2e⁻ → Cu";
        anode = "Anod: 2H₂O → O₂ + 4H⁺ + 4e⁻";
        product = `Cu: ${format(electronMoles / 2 * 63.546, 3)} g · O₂: ${format(gasVolume / 2, 1)} mL`;
      }
      return { summary: product, detail: `${cathode}  |  ${anode}  |  n(e⁻) = ${format(electronMoles, 5)} mol.`, data: { electrolyte: p.electrolyte, electronMoles, gasVolume } };
    }
    if (id === taskIds[9]) {
      const kelvin = p.temperature + 273.15;
      const voltage = 1.10 - 8.314 * kelvin / (2 * 96485) * Math.log(p.zinc / p.copper);
      return { summary: `Ecell = ${format(voltage, 3)} V  ·  e⁻: Zn → Cu`, detail: `Anod: Zn → Zn²⁺ + 2e⁻  |  Katod: Cu²⁺ + 2e⁻ → Cu  |  Q = [Zn²⁺]/[Cu²⁺] = ${format(p.zinc / p.copper, 2)}.`, data: { voltage, zinc: p.zinc, copper: p.copper } };
    }
    if (id === taskIds[10]) {
      const molecule = hydrocarbons[p.molecule];
      return { summary: `${molecule.name} · ${molecule.formula} · ${molecule.hybrid}`, detail: `C–C rabitə bucağı ≈ ${molecule.angle}°  |  ${molecule.formula} üçün məlum quruluş izomerlərinin sayı: ${molecule.isomers}.`, data: { molecule } };
    }
    if (id === taskIds[11]) {
      const alkene = alkenes[p.alkene];
      return { summary: `Əsas məhsul: ${alkene.product} · çevrilmə ${p.conversion}%`, detail: `${alkene.equation}  |  Markovnikov qaydasına görə OH qrupu daha çox əvəzlənmiş karbon atomuna birləşir.`, data: { alkene, conversion: p.conversion } };
    }
    if (id === taskIds[12]) {
      const path = p.temperature < 140 ? "molekullararası dehidratlaşma" : p.temperature > 140 ? "molekuldaxili dehidratlaşma" : "140°C keçid həddi · hər iki yol mümkündür";
      const equation = p.temperature < 140 ? "2C₂H₅OH → C₂H₅OC₂H₅ + H₂O" : p.temperature > 140 ? "C₂H₅OH → C₂H₄ + H₂O" : "Dietil efiri ⇌ Etilen · şərait məhsul nisbətini müəyyən edir";
      return { summary: `${p.temperature}°C · ${path}`, detail: `${p.catalyst ? "Qatı H₂SO₄ katalizatoru mövcuddur" : "Katalizator yoxdur; çevrilmə zəifdir"}  |  ${equation}.`, data: { path, temperature: p.temperature, catalyst: p.catalyst } };
    }
    if (id === taskIds[13]) {
      const names = { ethanol: "Etanol", glycol: "Etilenqlikol", glycerin: "Qliserin", phenol: "Fenol" };
      const reagents = { copper: "Cu(OH)₂", iron: "FeCl₃", bromine: "Br₂(aq)", sodium: "Na" };
      let outcome = { positive: false, color: "#93C5D8", precipitate: false, bubbles: false, equation: "Görünən reaksiya yoxdur." };
      if (p.reagent === "copper" && (p.compound === "glycol" || p.compound === "glycerin")) outcome = { positive: true, color: "#168BCA", precipitate: false, bubbles: false, equation: `${names[p.compound]} + Cu(OH)₂ → parlaq göy kompleks məhlulu` };
      if (p.reagent === "iron" && p.compound === "phenol") outcome = { positive: true, color: "#7A3F9D", precipitate: false, bubbles: false, equation: "Fe³⁺ + 6C₆H₅OH ⇌ [Fe(OC₆H₅)₆]³⁻ + 6H⁺ · bənövşəyi kompleks" };
      if (p.reagent === "bromine" && p.compound === "phenol") outcome = { positive: true, color: "#E8F7F2", precipitate: true, bubbles: false, equation: "C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr · ağ çöküntü" };
      if (p.reagent === "sodium" && p.compound !== "phenol") outcome = { positive: true, color: "#EAF6F8", precipitate: false, bubbles: true, equation: "2ROH + 2Na → 2RONa + H₂↑" };
      if (p.reagent === "sodium" && p.compound === "phenol") outcome = { positive: true, color: "#EAF6F8", precipitate: false, bubbles: true, equation: "2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂↑" };
      return { summary: `${names[p.compound]} + ${reagents[p.reagent]} · ${outcome.positive ? "müsbət sınaq" : "görünən dəyişiklik yoxdur"}`, detail: `${outcome.equation}  |  Reaktiv miqdarı: ${p.amount} mL.`, data: { outcome, compound: p.compound, reagent: p.reagent, amount: p.amount } };
    }
    if (id === taskIds[14]) {
      const acids = { acetic: "CH₃COOH", formic: "HCOOH", butyric: "C₃H₇COOH" };
      const acidNames = { acetic: "Sirkə turşusu", formic: "Qarışqa turşusu", butyric: "Yağ turşusu" };
      const alcohols = { methanol: "CH₃OH", ethanol: "C₂H₅OH", butanol: "C₄H₉OH" };
      const alcoholNames = { methanol: "Metanol", ethanol: "Etanol", butanol: "Butan-1-ol" };
      const esterNames = { acetic: { methanol: "Metil asetat", ethanol: "Etil asetat", butanol: "Butil asetat" }, formic: { methanol: "Metil format", ethanol: "Etil format", butanol: "Butil format" }, butyric: { methanol: "Metil butirat", ethanol: "Etil butirat", butanol: "Butil butirat" } };
      const sodiumSalts = { acetic: "Natrium asetat", formic: "Natrium format", butyric: "Natrium butirat" };
      const ester = esterNames[p.acid][p.alcohol];
      const equation = p.pathway === "esterification"
        ? `${acids[p.acid]} + ${alcohols[p.alcohol]} ⇌ RCOOR′ + H₂O`
        : `RCOOR′ + NaOH → RCOONa + ${alcohols[p.alcohol]}`;
      const product = p.pathway === "esterification" ? ester : sodiumSalts[p.acid];
      return { summary: `${p.pathway === "esterification" ? "Efir" : "Sabun"}: ${product} · çevrilmə ${p.conversion}%`, detail: `${equation}  |  Başlanğıc turşu: ${acidNames[p.acid]}, spirt: ${alcoholNames[p.alcohol]}.`, data: { pathway: p.pathway, conversion: p.conversion, product } };
    }
    const positive = (p.test === "tollens" && p.carbohydrate === "glucose") || (p.test === "iodine" && p.carbohydrate === "starch");
    const fermentation = p.test === "fermentation" && p.carbohydrate === "glucose";
    const names = { glucose: "Qlükoza", starch: "Nişasta" };
    const volume = p.mass / 180.156 * 2 * 22.414 * (p.temperature >= 20 && p.temperature <= 38 ? 1 : Math.max(0.1, 1 - Math.abs(p.temperature - 30) / 50));
    const outcome = fermentation ? `Qıcqırma: nəzəri CO₂ ≈ ${format(volume, 2)} L` : positive && p.test === "tollens" ? "Müsbət: sınaq şüşəsinin divarında gümüş-güzgü" : positive ? "Müsbət: yodla tünd göy kompleks" : "Bu reaktivlə xarakterik müsbət sınaq yoxdur";
    const equation = fermentation ? "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂↑" : p.test === "tollens" ? "C₆H₁₂O₆ + 2[Ag(NH₃)₂]⁺ + 2OH⁻ → C₆H₁₂O₇ + 2Ag↓ + 4NH₃ + H₂O" : "(C₆H₁₀O₅)ₙ + I₂ → nişasta-yod göy kompleksi";
    return { summary: `${names[p.carbohydrate]} · ${outcome}`, detail: `${equation}  |  Temperatur: ${p.temperature}°C  |  nümunə: ${p.mass} g.`, data: { carbohydrate: p.carbohydrate, test: p.test, positive, fermentation, volume, temperature: p.temperature } };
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
    ctx.font = `600 ${size || 12}px Noto Sans, sans-serif`;
    ctx.fillText(text, x, y);
  }

  function circle(ctx, x, y, radius, color, stroke) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function line(ctx, x1, y1, x2, y2, color, width, dash) {
    ctx.beginPath();
    ctx.setLineDash(dash || []);
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 2;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function arrow(ctx, x1, y1, x2, y2, color) {
    line(ctx, x1, y1, x2, y2, color, 2);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 9 * Math.cos(angle - 0.45), y2 - 9 * Math.sin(angle - 0.45));
    ctx.lineTo(x2 - 9 * Math.cos(angle + 0.45), y2 - 9 * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawAtom(ctx, x, y, text, color, radius) {
    circle(ctx, x, y, radius || 20, color, "#FFFFFF");
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 11px Noto Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
  }

  function drawElectron(ctx, x, y, color) {
    circle(ctx, x, y, 4, color || "#3867D6", "#FFFFFF");
  }

  function drawMolecule(ctx, molecule, cx, cy, scale, t, color) {
    const configs = {
      H2: [[-23, 0, "H"], [23, 0, "H", 1]],
      HCl: [[-30, 0, "H"], [32, 0, "Cl", 1]],
      NaCl: [[-34, 0, "Na⁺"], [34, 0, "Cl⁻", 1]],
      water: [[0, -17, "O", 1], [-25, 16, "H"], [25, 16, "H"]],
      nitrogen: [[-24, 0, "N"], [24, 0, "N"]],
      hydrogen: [[-23, 0, "H"], [23, 0, "H"]],
      ammonia: [[0, -20, "N", 1], [-24, 17, "H"], [24, 17, "H"], [0, 29, "H"]],
      ethanol: [[-30, 0, "C"], [0, 0, "C"], [30, 0, "O", 1]]
    };
    const atoms = configs[molecule] || configs.H2;
    const offset = Math.sin(t * 2 + cx) * 2;
    atoms.forEach((atom) => {
      const [x, y, text, special] = atom;
      drawAtom(ctx, cx + x * scale, cy + y * scale + offset, text, special ? (color || "#E17B52") : "#5D8CCB", 16 * scale);
    });
    for (let index = 0; index < atoms.length - 1; index += 1) {
      const first = atoms[index];
      const second = atoms[index + 1];
      line(ctx, cx + first[0] * scale, cy + first[1] * scale + offset, cx + second[0] * scale, cy + second[1] * scale + offset, "#586174", 2);
    }
  }

  function drawAtomStructure(ctx, w, h, p, time, data) {
    const centerX = w * 0.5;
    const centerY = h * 0.56;
    const maxShell = data.occupancy.length;
    for (let index = 0; index < maxShell; index += 1) {
      const radius = 30 + index * 35;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "#C7CDD8";
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let electron = 0; electron < data.occupancy[index]; electron += 1) {
        const angle = electron / data.occupancy[index] * Math.PI * 2 + time * (0.45 + index * 0.12);
        drawElectron(ctx, centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      }
    }
    circle(ctx, centerX, centerY, 20, "#E77952", "#FFFFFF");
    label(ctx, `${data.element.symbol} · ${data.element.z}p⁺`, centerX - 28, centerY + 4, "#FFFFFF", 10);
    label(ctx, `Qatlar: ${data.occupancy.join(" · ")}`, 14, 22, "#465268", 12);
  }

  function drawPeriodicTable(ctx, w, h, data) {
    const cellW = (w - 30) / 18;
    const cellH = 43;
    const top = 36;
    elements.filter((element) => element.period <= 3).forEach((element) => {
      const x = 15 + (element.group - 1) * cellW;
      const y = top + (element.period - 1) * cellH;
      const color = `hsl(${120 - element.metal * 105} 68% ${88 - element.metal * 18}%)`;
      ctx.fillStyle = element.z === data.element.z ? "#F6A623" : color;
      ctx.fillRect(x + 2, y + 2, cellW - 4, cellH - 4);
      label(ctx, element.symbol, x + 5, y + 18, "#293247", 9);
      label(ctx, String(element.z), x + 5, y + 32, "#5C6472", 7);
    });
    label(ctx, `r = ${data.element.radius} pm`, 18, h - 17, "#3B5BDB", 11);
    label(ctx, "→ radius azalır · χ artır", w * 0.42, h - 17, "#2B9348", 11);
    arrow(ctx, w * 0.92, h - 30, w * 0.92, top + 8, "#2B9348");
    label(ctx, "yuxarı: radius azalır", w - 136, top - 4, "#596273", 9);
  }

  function drawBond(ctx, w, h, p, time, data) {
    const bond = data.bond;
    const cx = w / 2;
    const cy = h / 2 + 5;
    const ionic = p.bond === "ionic";
    const equal = p.bond === "nonpolar";
    const dx = ionic ? 110 : 85;
    const leftGradient = ctx.createRadialGradient(cx - dx, cy, 5, cx - dx, cy, 74);
    leftGradient.addColorStop(0, "rgba(70, 130, 220, .45)");
    leftGradient.addColorStop(1, "rgba(70, 130, 220, 0)");
    const rightGradient = ctx.createRadialGradient(cx + dx, cy, 5, cx + dx, cy, 74);
    rightGradient.addColorStop(0, "rgba(220, 93, 82, .48)");
    rightGradient.addColorStop(1, "rgba(220, 93, 82, 0)");
    ctx.fillStyle = leftGradient;
    ctx.beginPath();
    ctx.ellipse(cx - dx, cy, 76, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = rightGradient;
    ctx.beginPath();
    ctx.ellipse(cx + dx, cy, equal ? 76 : 88, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    line(ctx, cx - dx + 18, cy, cx + dx - 18, cy, "#72798A", 3);
    drawAtom(ctx, cx - dx, cy, bond.atom1, "#4785C7", ionic ? 23 : 20);
    drawAtom(ctx, cx + dx, cy, bond.atom2, "#D76858", ionic ? 25 : 20);
    if (ionic) {
      arrow(ctx, cx - 48, cy - 44, cx + 50, cy - 44, "#7950F2");
      label(ctx, "e⁻ ötürülür", cx - 35, cy - 55, "#7950F2", 10);
    } else {
      for (let index = 0; index < 4; index += 1) {
        const x = equal ? cx - 18 + index * 12 : cx + 16 + Math.sin(time + index) * 5 + index * 5;
        drawElectron(ctx, x, cy + (index % 2 ? 10 : -10));
      }
    }
    label(ctx, `Δχ = ${format(data.delta, 2)}`, 14, 22, "#465268", 12);
  }

  function drawGas(ctx, w, h, data, time) {
    const x = w * 0.38;
    const width = w * 0.24;
    const top = 24;
    const bottom = h - 22;
    const gasHeight = Math.max(45, Math.min(bottom - top - 18, data.volume * 2.2));
    const pistonY = bottom - gasHeight;
    ctx.strokeStyle = "#657084";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, top, width, bottom - top);
    ctx.fillStyle = "#B9D8F2";
    ctx.fillRect(x + 4, pistonY + 5, width - 8, bottom - pistonY - 8);
    ctx.fillStyle = "#6E7D96";
    ctx.fillRect(x - 10, pistonY - 6, width + 20, 12);
    for (let i = 0; i < 13; i += 1) {
      const px = x + 15 + (i * 37 + time * (12 + i % 4) * 8) % (width - 30);
      const py = pistonY + 18 + (i * 23 + Math.sin(time + i) * 14 + 300) % Math.max(30, bottom - pistonY - 35);
      circle(ctx, px, py, 3, "#3178C6");
    }
    label(ctx, "porşen", x + width / 2 - 20, pistonY - 12, "#535D70", 10);
    label(ctx, `V = ${format(data.volume)} L`, x + width + 30, h / 2, "#3B5BDB", 12);
    label(ctx, "T ↑ → qaz həcmi ↑", 15, 23, "#465268", 11);
  }

  function drawSolution(ctx, w, h, p, data, time) {
    const bx = w * 0.38;
    const by = 28;
    const bw = w * 0.24;
    const bh = h - 48;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + 8, by + bh);
    ctx.lineTo(bx + bw - 8, by + bh);
    ctx.lineTo(bx + bw, by);
    ctx.strokeStyle = "#728098";
    ctx.lineWidth = 3;
    ctx.stroke();
    const liquidY = by + bh * (1 - data.fill);
    ctx.fillStyle = "#B9DDEE";
    ctx.fillRect(bx + 9, liquidY, bw - 18, by + bh - liquidY - 4);
    for (let index = 0; index < 28; index += 1) {
      const px = bx + 18 + (index * 17 + 20) % (bw - 36);
      const py = liquidY + 12 + (index * 19 + Math.sin(time * 2 + index) * 4 + 300) % Math.max(15, by + bh - liquidY - 24);
      circle(ctx, px, py, 2.5, index % 3 === 0 ? "#FFFFFF" : "#4D7CB5");
    }
    label(ctx, `${format(data.massFraction, 1)}% NaCl`, bx + bw + 20, h / 2 - 8, "#3B5BDB", 11);
    label(ctx, `C = ${format(data.molarity, 2)} mol/L`, bx + bw + 20, h / 2 + 10, "#2B9348", 10);
    label(ctx, `+${p.addedWater} mL su`, 14, 22, "#465268", 11);
  }

  function drawTitration(ctx, w, h, p, data) {
    const left = 44;
    const right = w - 18;
    const top = 18;
    const bottom = h - 28;
    line(ctx, left, bottom, right, bottom, "#6D7789", 1.5);
    line(ctx, left, top, left, bottom, "#6D7789", 1.5);
    for (let i = 0; i <= 14; i += 2) {
      const y = bottom - i / 14 * (bottom - top);
      line(ctx, left, y, right, y, "#E6E8ED", 1);
      label(ctx, String(i), 22, y + 3, "#778093", 8);
    }
    let previous = null;
    for (let volume = 0; volume <= 60; volume += 0.5) {
      const acidMoles = p.acidConcentration * p.acidVolume / 1000;
      const baseMoles = p.baseConcentration * volume / 1000;
      const litres = Math.max(0.001, (p.acidVolume + volume) / 1000);
      const diff = acidMoles - baseMoles;
      const pH = Math.abs(diff) < 0.0001 ? 7 : diff > 0 ? -Math.log10(diff / litres) : 14 + Math.log10(-diff / litres);
      const px = left + volume / 60 * (right - left);
      const py = bottom - Math.max(0, Math.min(14, pH)) / 14 * (bottom - top);
      if (previous) line(ctx, previous.x, previous.y, px, py, "#7950F2", 2);
      previous = { x: px, y: py };
    }
    const currentX = left + p.baseVolume / 60 * (right - left);
    const currentY = bottom - data.pH / 14 * (bottom - top);
    circle(ctx, currentX, currentY, 5, data.color, "#FFFFFF");
    label(ctx, "pH", 8, 20, "#465268", 9);
    label(ctx, "NaOH (mL)", right - 54, h - 7, "#465268", 9);
    ctx.fillStyle = data.color;
    ctx.fillRect(w - 43, 12, 24, 10);
  }

  function drawRate(ctx, w, h, p, data, time) {
    ctx.fillStyle = "#F5F7FA";
    ctx.fillRect(10, 12, w - 20, h - 24);
    const progress = Math.max(0, Math.min(1, time / 16));
    const reactionColor = (amount) => {
      const start = [6, 182, 212];
      const finish = [236, 72, 153];
      const ratio = Math.max(0, Math.min(1, amount));
      return `rgb(${start.map((channel, index) => Math.round(channel + (finish[index] - channel) * ratio)).join(",")})`;
    };
    const liquid = ctx.createLinearGradient(10, 15, w - 10, h - 12);
    liquid.addColorStop(0, `rgba(6, 182, 212, ${0.08 + progress * 0.08})`);
    liquid.addColorStop(1, `rgba(236, 72, 153, ${0.08 + progress * 0.15})`);
    ctx.fillStyle = liquid;
    ctx.fillRect(12, 14, w - 24, h - 28);
    ctx.strokeStyle = "rgba(59, 91, 219, .28)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(12, 14, w - 24, h - 28);
    const count = Math.min(42, Math.round(9 + data.rate * 2));
    for (let index = 0; index < count; index += 1) {
      const x = 22 + (index * 53 + Math.sin(time * (1 + data.rate * 0.1) + index) * (8 + data.rate)) % (w - 44);
      const y = 28 + (index * 37 + Math.cos(time * (1 + data.rate * 0.1) + index * 2) * (7 + data.rate)) % (h - 56);
      circle(ctx, x, y, 5, reactionColor(progress * 0.8 + (index % 2) * 0.2));
    }
    for (let index = 0; index < Math.min(8, Math.floor(data.rate / 2)); index += 1) {
      const x = 75 + (index * 79 + time * 90) % (w - 150);
      const y = 40 + (index * 47 + time * 42) % (h - 80);
      label(ctx, "✦", x, y, "#E7AF43", 13);
    }
    label(ctx, `T = ${p.temperature}°C · nisbi sürət ${format(data.rate, 1)}× · reaksiya ${format(progress * 100, 0)}%`, 18, 25, "#465268", 10);
  }

  function drawEquilibrium(ctx, w, h, data, time) {
    const colors = ["#4D83C3", "#5D8CCB", "#D47B60"];
    const types = ["N₂", "H₂", "NH₃"];
    const amounts = data.forward ? [3, 6, 5] : [5, 7, 2];
    let index = 0;
    amounts.forEach((amount, group) => {
      for (let item = 0; item < amount; item += 1) {
        const x = 48 + ((index * 83 + Math.sin(time * 1.5 + index) * 12) % (w - 96));
        const y = 45 + ((index * 39 + Math.cos(time * 1.3 + index) * 9) % (h - 90));
        drawMolecule(ctx, group === 0 ? "nitrogen" : group === 1 ? "hydrogen" : "ammonia", x, y, 0.43, time, colors[group]);
        index += 1;
      }
    });
    arrow(ctx, w * 0.44, h - 20, w * 0.56, h - 20, "#2B9348");
    label(ctx, data.shift, w * 0.57, h - 17, "#465268", 9);
    label(ctx, types.join(" + ") + " ⇌ 2NH₃", 15, 20, "#465268", 11);
  }

  function drawElectrolysis(ctx, w, h, data, time) {
    const left = w * 0.39;
    const right = w * 0.61;
    const liquidTop = 73;
    const liquidBottom = h - 20;
    ctx.fillStyle = data.electrolyte === "copper" ? "#A7C9D8" : "#D4E7F2";
    ctx.fillRect(w * 0.25, liquidTop, w * 0.5, liquidBottom - liquidTop);
    ctx.strokeStyle = "#7B8798";
    ctx.strokeRect(w * 0.25, liquidTop, w * 0.5, liquidBottom - liquidTop);
    ctx.fillStyle = "#626D7E";
    ctx.fillRect(left - 8, 22, 16, liquidBottom - 22);
    ctx.fillRect(right - 8, 22, 16, liquidBottom - 22);
    label(ctx, "− katod", left - 27, 16, "#4C617F", 10);
    label(ctx, "+ anod", right - 22, 16, "#4C617F", 10);
    const bubbles = Math.min(12, Math.max(2, Math.round(data.gasVolume / 20)));
    for (let index = 0; index < bubbles; index += 1) {
      const x = index % 2 ? right + Math.sin(time + index) * 5 : left + Math.sin(time * 1.2 + index) * 5;
      const y = liquidBottom - 8 - (index * 21 + time * 20) % (liquidBottom - liquidTop - 15);
      circle(ctx, x, y, 4, "rgba(255,255,255,.55)", "#6E9AB6");
    }
    if (data.electrolyte === "copper") {
      ctx.fillStyle = "#C97C47";
      ctx.fillRect(left - 7, liquidBottom - 38, 14, 34);
    }
    label(ctx, data.electrolyte === "molten" ? "ərimiş NaCl" : data.electrolyte === "brine" ? "NaCl(aq)" : "CuSO₄(aq)", 14, h - 7, "#465268", 10);
    label(ctx, `Q = ${format(data.electronMoles * 96485, 0)} C`, w * 0.7, 28, "#7950F2", 10);
  }

  function drawDaniell(ctx, w, h, data, time) {
    const left = w * 0.29;
    const right = w * 0.71;
    const top = 63;
    const bottom = h - 20;
    ctx.fillStyle = "#D6E8F0";
    ctx.fillRect(left - 58, top, 116, bottom - top);
    ctx.fillStyle = "#B9D8E9";
    ctx.fillRect(right - 58, top, 116, bottom - top);
    ctx.strokeStyle = "#728096";
    ctx.strokeRect(left - 58, top, 116, bottom - top);
    ctx.strokeRect(right - 58, top, 116, bottom - top);
    ctx.fillStyle = "#8B929B";
    ctx.fillRect(left - 7, 32, 14, bottom - 32);
    ctx.fillStyle = "#C57A46";
    ctx.fillRect(right - 7, 32, 14, bottom - 32);
    line(ctx, left, 34, left, 22, "#626D7E", 2);
    line(ctx, left, 22, right, 22, "#626D7E", 2);
    line(ctx, right, 22, right, 34, "#626D7E", 2);
    arrow(ctx, left + 18, 22, right - 18, 22, "#7950F2");
    for (let i = 0; i < 5; i += 1) drawElectron(ctx, left + 24 + ((time * 28 + i * 19) % Math.max(1, right - left - 48)), 22, "#7950F2");
    ctx.beginPath();
    ctx.moveTo(left - 36, top + 3);
    ctx.bezierCurveTo(left - 36, top - 30, right + 36, top - 30, right + 36, top + 3);
    ctx.strokeStyle = "#76A784";
    ctx.lineWidth = 7;
    ctx.stroke();
    label(ctx, "Zn", left - 12, bottom - 4, "#FFFFFF", 10);
    label(ctx, "Cu", right - 12, bottom - 4, "#FFFFFF", 10);
    label(ctx, `E = ${format(data.voltage, 3)} V`, w / 2 - 40, h - 5, "#3B5BDB", 11);
  }

  function drawHydrocarbon(ctx, w, h, data, time) {
    const molecule = data.molecule;
    const scale = Math.min(w * 0.85, h * 2.1);
    const ox = (w - scale) / 2;
    const oy = (h - scale * 0.72) / 2;
    molecule.links.forEach(([first, second, order]) => {
      const a = molecule.atoms[first];
      const b = molecule.atoms[second];
      const x1 = ox + a[1] * scale;
      const y1 = oy + a[2] * scale + Math.sin(time) * 2;
      const x2 = ox + b[1] * scale;
      const y2 = oy + b[2] * scale + Math.sin(time) * 2;
      line(ctx, x1, y1, x2, y2, "#667184", 2);
      if (order === 2 || order === 3) {
        const dx = (y2 - y1) / Math.max(1, Math.hypot(x2 - x1, y2 - y1)) * 4;
        const dy = (x1 - x2) / Math.max(1, Math.hypot(x2 - x1, y2 - y1)) * 4;
        for (let k = 1; k < order; k += 1) line(ctx, x1 + dx * k, y1 + dy * k, x2 + dx * k, y2 + dy * k, "#667184", 1.4);
      }
    });
    molecule.atoms.forEach(([atom, x, y]) => {
      const px = ox + x * scale;
      const py = oy + y * scale + Math.sin(time) * 2;
      drawAtom(ctx, px, py, atom, atom === "C" ? "#5B86BA" : "#D98064", atom === "C" ? 16 : 12);
    });
    label(ctx, `${molecule.hybrid} · ${molecule.angle}°`, 14, 20, "#3B5BDB", 11);
    label(ctx, `${molecule.isomers} izomer${molecule.isomers > 1 ? "" : ""}`, w - 105, 20, "#2B9348", 10);
  }

  function drawHydration(ctx, w, h, p, data, time) {
    const reactantX = w * 0.23;
    const centerY = h * 0.5;
    const carbonGap = p.alkene === "isobutene" ? 27 : 23;
    drawAtom(ctx, reactantX - carbonGap, centerY, "C", "#5487C0", 18);
    drawAtom(ctx, reactantX + carbonGap, centerY, "C", "#5487C0", 18);
    line(ctx, reactantX - carbonGap + 15, centerY - 3, reactantX + carbonGap - 15, centerY - 3, "#505C70", 2);
    line(ctx, reactantX - carbonGap + 15, centerY + 3, reactantX + carbonGap - 15, centerY + 3, "#505C70", 2);
    drawMolecule(ctx, "water", w * 0.44, centerY, 0.55, time, "#D47B60");
    arrow(ctx, w * 0.49, centerY, w * 0.61, centerY, "#2B9348");
    drawAtom(ctx, w * 0.74, centerY, "C–OH", "#D47B60", 27);
    label(ctx, data.alkene.formula, reactantX - 40, h - 20, "#465268", 9);
    label(ctx, `${data.alkene.product} · ${data.conversion}%`, w * 0.66, h - 20, "#2B9348", 9);
    label(ctx, `H⁺ · Markovnikov`, w * 0.45, 24, "#7950F2", 10);
  }

  function drawDehydration(ctx, w, h, p, data, time) {
    drawAtom(ctx, w * 0.2, h * 0.5, "Et–OH", "#D47B60", 29);
    label(ctx, p.temperature < 140 ? "+ Et–OH" : "H₂SO₄", w * 0.31, h * 0.55, "#606A7C", 10);
    arrow(ctx, w * 0.43, h * 0.55, w * 0.58, h * 0.55, "#7950F2");
    if (p.temperature < 140) {
      drawAtom(ctx, w * 0.74, h * 0.46, "Et–O–Et", "#D47B60", 35);
      label(ctx, "Dietil efiri + H₂O", w * 0.65, h - 22, "#3B5BDB", 10);
    } else if (p.temperature > 140) {
      drawAtom(ctx, w * 0.73, h * 0.46, "C₂H₄", "#5388C3", 31);
      label(ctx, "Etilen + H₂O", w * 0.67, h - 22, "#2B9348", 10);
    } else {
      drawAtom(ctx, w * 0.68, h * 0.43, "Et–O–Et", "#D47B60", 29);
      drawAtom(ctx, w * 0.82, h * 0.66, "C₂H₄", "#5388C3", 25);
      label(ctx, "Keçid həddi · iki mümkün yol", w * 0.57, h - 15, "#7950F2", 10);
    }
    label(ctx, `${p.temperature}°C · ${p.catalyst ? "qatı H₂SO₄" : "katalizatorsuz"}`, 14, 21, "#465268", 11);
  }

  function drawVial(ctx, w, h, data, time) {
    const x = w * 0.42;
    const y = 25;
    const bw = w * 0.16;
    const bh = h - 42;
    ctx.beginPath();
    ctx.moveTo(x + 15, y);
    ctx.lineTo(x + 15, y + 25);
    ctx.lineTo(x + 2, y + bh);
    ctx.quadraticCurveTo(x + bw / 2, y + bh + 10, x + bw - 2, y + bh);
    ctx.lineTo(x + bw - 15, y + 25);
    ctx.lineTo(x + bw - 15, y);
    ctx.strokeStyle = "#748092";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = data.outcome.color;
    ctx.fillRect(x + 8, y + 66, bw - 16, bh - 67);
    if (data.outcome.precipitate) {
      for (let i = 0; i < 18; i += 1) circle(ctx, x + 17 + (i * 13) % (bw - 34), y + bh - 12 - (i * 7) % 31, 3 + i % 2, "#FFFFFF", "#CAD3D9");
    }
    if (data.outcome.bubbles) {
      for (let i = 0; i < 10; i += 1) {
        const bx = x + 20 + (i * 17) % (bw - 40);
        const by = y + bh - 14 - (i * 19 + time * 28) % Math.max(20, bh - 88);
        circle(ctx, bx, by, 3.5, "rgba(255,255,255,.5)", "#FFFFFF");
      }
    }
    label(ctx, data.outcome.precipitate ? "ağ çöküntü" : data.outcome.bubbles ? "H₂ qabarcıqları" : "rəng dəyişikliyi", x - 16, y + bh + 4, "#465268", 10);
    label(ctx, `${data.compound} + ${data.reagent}`, 14, 20, "#465268", 11);
  }

  function drawEsterification(ctx, w, h, p, data, time) {
    const reactant = p.pathway === "esterification" ? "CH₃COOH + C₂H₅OH" : "RCOOR′ + NaOH";
    const product = p.pathway === "esterification" ? data.product : "Natrium duzu + spirt";
    drawAtom(ctx, w * 0.18, h * 0.5, p.pathway === "esterification" ? "RCOOH" : "RCOOR′", "#5D8CCB", 29);
    drawAtom(ctx, w * 0.38, h * 0.5, p.pathway === "esterification" ? "R′OH" : "NaOH", "#D47B60", 26);
    arrow(ctx, w * 0.46, h * 0.42, w * 0.58, h * 0.42, "#2B9348");
    arrow(ctx, w * 0.58, h * 0.58, w * 0.46, h * 0.58, "#7950F2");
    drawAtom(ctx, w * 0.75, h * 0.5, p.pathway === "esterification" ? "COOR′" : "COONa", "#C47C52", 28);
    label(ctx, p.pathway === "esterification" ? "H₂SO₄ · Δ" : "NaOH", w * 0.48, 25, "#465268", 10);
    label(ctx, `${reactant}  →  ${product} · ${p.conversion}%`, 14, h - 12, "#3B5BDB", 10);
    circle(ctx, w * 0.31 + Math.sin(time) * 3, h * 0.5, 2.5, "#FFFFFF");
  }

  function drawCarbohydrate(ctx, w, h, p, data, time) {
    const x = w * 0.42;
    const y = 28;
    const bw = w * 0.16;
    const bh = h - 46;
    const isBlue = data.positive && p.test === "iodine";
    const fill = isBlue ? "#193C9B" : data.positive ? "#D9DDE0" : data.fermentation ? "#D9EAF1" : "#E7E1C8";
    ctx.beginPath();
    ctx.moveTo(x + 12, y);
    ctx.lineTo(x + 12, y + 20);
    ctx.lineTo(x + 3, y + bh);
    ctx.lineTo(x + bw - 3, y + bh);
    ctx.lineTo(x + bw - 12, y + 20);
    ctx.lineTo(x + bw - 12, y);
    ctx.strokeStyle = "#778395";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = fill;
    ctx.fillRect(x + 8, y + 57, bw - 16, bh - 59);
    if (data.positive && p.test === "tollens") {
      ctx.strokeStyle = "#C1C7CC";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x + 11, y + 64);
      ctx.lineTo(x + 11, y + bh - 3);
      ctx.lineTo(x + bw - 11, y + bh - 3);
      ctx.lineTo(x + bw - 11, y + 64);
      ctx.stroke();
    }
    if (data.fermentation) {
      for (let i = 0; i < 10; i += 1) {
        const bx = x + 18 + (i * 23) % (bw - 36);
        const by = y + bh - 14 - (i * 21 + time * 25) % Math.max(18, bh - 75);
        circle(ctx, bx, by, 3 + i % 2, "rgba(255,255,255,.5)", "#76A8BC");
      }
    }
    label(ctx, data.fermentation ? `CO₂ ≈ ${format(data.volume, 2)} L` : p.test === "tollens" ? "Tollens sınağı" : p.test === "iodine" ? "Yod sınağı" : "Qıcqırma", 14, 20, "#465268", 11);
    label(ctx, p.carbohydrate === "glucose" ? "C₆H₁₂O₆" : "(C₆H₁₀O₅)ₙ", x - 10, h - 8, "#3B5BDB", 10);
  }

  function draw(id, canvas, p, time, result) {
    const dimensions = surface(canvas);
    if (!dimensions) return;
    const { context: ctx, width, height } = dimensions;
    background(ctx, width, height);
    if (id === taskIds[0]) return drawAtomStructure(ctx, width, height, p, time, result.data);
    if (id === taskIds[1]) return drawPeriodicTable(ctx, width, height, result.data);
    if (id === taskIds[2]) return drawBond(ctx, width, height, p, time, result.data);
    if (id === taskIds[3]) return drawGas(ctx, width, height, result.data, time);
    if (id === taskIds[4]) return drawSolution(ctx, width, height, p, result.data, time);
    if (id === taskIds[5]) return drawTitration(ctx, width, height, p, result.data);
    if (id === taskIds[6]) return drawRate(ctx, width, height, p, result.data, time);
    if (id === taskIds[7]) return drawEquilibrium(ctx, width, height, result.data, time);
    if (id === taskIds[8]) return drawElectrolysis(ctx, width, height, result.data, time);
    if (id === taskIds[9]) return drawDaniell(ctx, width, height, result.data, time);
    if (id === taskIds[10]) return drawHydrocarbon(ctx, width, height, result.data, time);
    if (id === taskIds[11]) return drawHydration(ctx, width, height, p, result.data, time);
    if (id === taskIds[12]) return drawDehydration(ctx, width, height, p, result.data, time);
    if (id === taskIds[13]) return drawVial(ctx, width, height, result.data, time);
    if (id === taskIds[14]) return drawEsterification(ctx, width, height, p, result.data, time);
    drawCarbohydrate(ctx, width, height, p, result.data, time);
  }

  function initialize(root, bind, markReady) {
    const cleanups = [];
    definitions.forEach((simulation) => {
      const card = root.querySelector(`[data-chem-card="${simulation.id}"]`);
      if (!card) return;
      const canvas = card.querySelector(`[data-chem-canvas="${simulation.id}"]`);
      const summary = card.querySelector(`[data-chem-summary="${simulation.id}"]`);
      const detail = card.querySelector(`[data-chem-detail="${simulation.id}"]`);
      const startButton = card.querySelector('[data-chem-action="start"]');
      const stopButton = card.querySelector('[data-chem-action="stop"]');
      let elapsed = 0;
      let running = false;
      let previousTime = null;
      let frameId = null;

      function currentValues() {
        return valuesFor(card, simulation);
      }

      function update(ready) {
        const params = currentValues();
        const result = calculate(simulation.id, params);
        summary.textContent = result.summary;
        detail.textContent = result.detail;
        simulation.controls.forEach((control) => {
          const output = card.querySelector(`[data-chem-output="${simulation.id}:${control.key}"]`);
          if (output) output.textContent = `${params[control.key]}${control.unit || ""}`;
        });
        draw(simulation.id, canvas, params, elapsed, result);
        if (ready) markReady(simulation.id, "Parametrləri dəyişdin və nəticələri müşahidə etdin.");
      }

      function duration() {
        return 16;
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
        if (elapsed >= duration()) {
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
        if (elapsed >= duration()) elapsed = 0;
        running = true;
        previousTime = null;
        startButton.disabled = true;
        stopButton.disabled = false;
        markReady(simulation.id, "Simulyasiya işləyir; vizuallaşdırma və hesablamalar yenilənir.");
        frameId = requestAnimationFrame(animate);
      }

      function reset() {
        simulation.controls.forEach((control) => {
          const input = card.querySelector(`[data-chem-control="${simulation.id}:${control.key}"]`);
          if (control.type === "checkbox") input.checked = control.value;
          else input.value = control.value;
        });
        if (running) stop();
        elapsed = 0;
        update(false);
        const status = card.querySelector(`[data-lab-status="${simulation.id}"]`);
        if (status) status.textContent = "Parametrlər ilkin vəziyyətə qaytarıldı.";
      }

      simulation.controls.forEach((control) => {
        const input = card.querySelector(`[data-chem-control="${simulation.id}:${control.key}"]`);
        bind(input, control.type === "select" || control.type === "checkbox" ? "change" : "input", () => update(true));
      });
      bind(startButton, "click", start);
      bind(stopButton, "click", stop);
      bind(card.querySelector('[data-chem-action="reset"]'), "click", reset);
      bind(window, "resize", () => update(false));
      update(false);
      cleanups.push(() => {
        running = false;
        if (frameId !== null) cancelAnimationFrame(frameId);
      });
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }

  window.STUDYHUB_CHEMISTRY_SIMULATIONS = { render, initialize, tasks: taskMetadata };
})();
