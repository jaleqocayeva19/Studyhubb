(() => {
  const taskIds = {
    organic: "organic-reaction-vial",
    dehydration: "ethanol-dehydration-reactor",
    transformations: "function-transformations-lab",
    polynomial: "polynomial-roots-simulator",
    numberLine: "number-line-roots-visualizer",
    incline: "inclined-plane-friction"
  };
  const compounds = {
    ethanol: "Etanol",
    glycol: "Etilenqlikol",
    glycerin: "Qliserin",
    phenol: "Fenol"
  };
  const reagents = {
    copper: "Təzə çökdürülmüş Cu(OH)₂",
    iron: "FeCl₃ məhlulu",
    bromine: "Bromlu su",
    sodium: "Natrium metalı"
  };
  const functions = {
    quadratic: { name: "y = x²", label: "x²" },
    absolute: { name: "y = |x|", label: "|x|" },
    cubic: { name: "y = x³", label: "x³" },
    squareRoot: { name: "y = √x", label: "√x" },
    reciprocal: { name: "y = 1/x", label: "1/x" }
  };

  function rangeControl(label, attribute, min, max, step, value, unit) {
    return `<label class="simulation-range-control"><span>${label}<output data-${attribute}-value>${value}${unit || ""}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-${attribute}></label>`;
  }

  function completionRow(id, completionButton, message) {
    return `<div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${id}" role="status">${message}</p>${completionButton(id, true)}</div>`;
  }

  function renderOrganic(completionButton) {
    const id = taskIds.organic;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Kimya">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#2B9348">⚗</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Kimya · Keyfiyyət reaksiyaları</p><h3>Üzvi Birləşmələrin Təyini Reaksiyaları (Virtual Sınaq Şüşəsi)</h3>
      <p class="lab-description">Üzvi maddə və reaktivi seç, rəng və çöküntü dəyişməsini, reaksiyanın izahını müşahidə et.</p>
      <div class="simulation-select-grid">
        <label>Maddə<select data-organic-compound>${Object.entries(compounds).map(([value, name]) => `<option value="${value}">${name}</option>`).join("")}</select></label>
        <label>Reaktiv<select data-organic-reagent>${Object.entries(reagents).map(([value, name]) => `<option value="${value}">${name}</option>`).join("")}</select></label>
      </div>
      <div class="simulation-readout" aria-live="polite"><strong data-organic-result></strong><span data-organic-equation></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="250" data-organic-canvas aria-label="Reaktiv əlavə edilən virtual sınaq şüşəsi"></canvas></div>
      <div class="simulation-controls">${rangeControl("Reaktiv miqdarı", "organic-amount", 1, 10, 1, 4, " ml")}</div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-simulation-reset="organic">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "Maddələri seç və reaksiyanı müşahidə et.")}</article>`;
  }

  function renderDehydration(completionButton) {
    const id = taskIds.dehydration;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Kimya">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#F77F00">♨</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Kimya · Reaksiya şəraiti</p><h3>Spirtlərin Dehidratlaşma Temperatur Reaktoru</h3>
      <p class="lab-description">Etanolun qatı H₂SO₄ iştirakı ilə temperaturdan asılı çevrilmə yolunu araşdır.</p>
      <div class="simulation-readout" aria-live="polite"><strong data-reactor-path></strong><span data-reactor-equation></span><span data-reactor-progress></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="250" data-reactor-canvas aria-label="Etanolun dehidratlaşma molekulyar animasiyası"></canvas></div>
      <div class="simulation-controls">${rangeControl("Temperatur", "reactor-temperature", 100, 180, 1, 130, "°C")}
        <label class="simulation-check-control"><input type="checkbox" data-reactor-catalyst checked><span>Qatı H₂SO₄ katalizatoru əlavə et</span></label></div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-simulation-reset="dehydration">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "Temperaturu və katalizatoru dəyişərək məhsulu müqayisə et.")}</article>`;
  }

  function renderTransformations(completionButton) {
    const id = taskIds.transformations;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Riyaziyyat">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#7950F2">∿</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Riyaziyyat · 10-cu sinif</p><h3>Funksiyaların Qrafik Çevrilmələri Laboratoriyası</h3>
      <p class="lab-description">y = k·f(x − m) + n qrafikində sürüşmə, dartılma və əks olunmanı izlə.</p>
      <label class="simulation-select-control">Əsas funksiya<select data-transform-function>${Object.entries(functions).map(([value, item]) => `<option value="${value}">${item.name}</option>`).join("")}</select></label>
      <div class="simulation-readout" aria-live="polite"><strong data-transform-formula></strong><span data-transform-domain></span><span data-transform-range></span><span data-transform-parity></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="280" data-transform-canvas aria-label="Funksiyanın çevrilmiş qrafiki"></canvas></div>
      <div class="simulation-controls simulation-controls-three">
        ${rangeControl("Üfüqi sürüşmə m", "transform-m", -5, 5, 0.5, 0, "")}
        ${rangeControl("Şaquli sürüşmə n", "transform-n", -5, 5, 0.5, 0, "")}
        ${rangeControl("Əmsal k", "transform-k", -3, 3, 0.25, 1, "")}
      </div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-simulation-reset="transformations">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "Funksiyanı və sürgüləri dəyişərək çevrilmələri araşdır.")}</article>`;
  }

  function renderPolynomial(completionButton) {
    const id = taskIds.polynomial;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Riyaziyyat">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#3B5BDB">P(x)</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Riyaziyyat · 11-ci sinif</p><h3>Çoxhədlilərin Kökləri və Bezu Teoremi Simulyatoru</h3>
      <p class="lab-description">Kub çoxhədlinin əmsallarını dəyiş, həqiqi kökləri və P(m) qalığını qrafikdə yoxla.</p>
      <div class="simulation-readout" aria-live="polite"><strong data-polynomial-formula></strong><span data-polynomial-value></span><span data-polynomial-roots></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="280" data-polynomial-canvas aria-label="Çoxhədlinin qrafiki və həqiqi kökləri"></canvas></div>
      <div class="simulation-controls simulation-controls-three">
        ${rangeControl("a", "poly-a", -2, 2, 0.1, 1, "")}
        ${rangeControl("b", "poly-b", -4, 4, 0.1, 0, "")}
        ${rangeControl("c", "poly-c", -8, 8, 0.1, -3, "")}
        ${rangeControl("d", "poly-d", -10, 10, 0.1, 0, "")}
        ${rangeControl("Yoxlama nöqtəsi m", "poly-m", -5, 5, 0.1, 1, "")}
      </div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-simulation-reset="polynomial">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "Əmsalları və m nöqtəsini dəyişərək P(m)-i yoxla.")}</article>`;
  }

  function renderNumberLine(completionButton) {
    const id = taskIds.numberLine;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Riyaziyyat">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#2B9348">ℝ</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Riyaziyyat · 9-cu sinif</p><h3>Ədəd Oxu, İntervallar və n-ci Dərəcədən Kök Vizualizatoru</h3>
      <p class="lab-description">A və B intervallarının birləşmə və kəsişməsini, √n və ∛n qiymətlərinin ədəd oxundakı yerini araşdır.</p>
      <div class="simulation-readout" aria-live="polite"><strong data-interval-union></strong><span data-interval-intersection></span><span data-root-readout></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="280" data-number-line-canvas aria-label="İntervallar və köklər üçün ədəd oxu"></canvas></div>
      <div class="simulation-controls simulation-controls-three">
        ${rangeControl("A intervalı: sol", "interval-a-start", -10, 10, 1, -5, "")}
        ${rangeControl("A intervalı: sağ", "interval-a-end", -10, 10, 1, 2, "")}
        ${rangeControl("B intervalı: sol", "interval-b-start", -10, 10, 1, 0, "")}
        ${rangeControl("B intervalı: sağ", "interval-b-end", -10, 10, 1, 7, "")}
        ${rangeControl("n", "root-n", -100, 100, 1, 10, "")}
      </div>
      <div class="motion-controls"><button class="secondary-button" type="button" data-simulation-reset="number-line">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "İntervalların uclarını və n qiymətini dəyiş.")}</article>`;
  }

  function renderIncline(completionButton) {
    const id = taskIds.incline;
    return `<article class="lab-card offline-lab-card simulation-lab-card" data-lab-subject="Fizika">
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:#F77F00">↘</span><span class="offline-badge"><span></span> Oflayn · Canvas</span></div>
      <p class="eyebrow">Fizika · Dinamika</p><h3>Meyilli Müstəvidə Hərəkət və Sürtünmə Qüvvəsi</h3>
      <p class="lab-description">Meyil bucağını, kütləni və sürtünməni dəyişərək təcili, sürəti və qüvvə vektorlarını müqayisə et.</p>
      <div class="simulation-readout" aria-live="polite"><strong data-incline-motion></strong><span data-incline-forces></span><span data-incline-state></span></div>
      <div class="lab-canvas-frame simulation-canvas-frame"><canvas width="760" height="280" data-incline-canvas aria-label="Meyilli müstəvidə qüvvə vektorları və cismin hərəkəti"></canvas></div>
      <div class="simulation-controls simulation-controls-three">
        ${rangeControl("Bucaq α", "incline-angle", 0, 60, 1, 30, "°")}
        ${rangeControl("Kütlə m", "incline-mass", 1, 10, 0.5, 3, " kg")}
        ${rangeControl("Sürtünmə μ", "incline-friction", 0, 1, 0.01, 0.3, "")}
      </div>
      <div class="motion-controls"><button class="primary-button" type="button" data-incline-action="start">Hərəkəti başlat ▶</button><button class="secondary-button" type="button" data-simulation-reset="incline">Sıfırla ↺</button></div>
      ${completionRow(id, completionButton, "Parametrləri seç, hərəkəti başladıb vektorları müşahidə et.")}</article>`;
  }

  function render(completionButton, excludedIds) {
    const cards = [
      [taskIds.organic, renderOrganic],
      [taskIds.dehydration, renderDehydration],
      [taskIds.transformations, renderTransformations],
      [taskIds.polynomial, renderPolynomial],
      [taskIds.numberLine, renderNumberLine],
      [taskIds.incline, renderIncline]
    ];
    const excluded = excludedIds === false
      ? [taskIds.organic, taskIds.dehydration]
      : Array.isArray(excludedIds) ? excludedIds : [];
    return cards.filter(([id]) => !excluded.includes(id)).map(([, renderCard]) => renderCard(completionButton)).join("");
  }

  function canvasSurface(canvas) {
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

  function drawAxes(ctx, width, height, xMin, xMax, yMin, yMax, xStep, yStep) {
    const padding = { left: 38, right: 12, top: 14, bottom: 30 };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;
    const x = (value) => padding.left + (value - xMin) / (xMax - xMin) * plotWidth;
    const y = (value) => padding.top + (yMax - value) / (yMax - yMin) * plotHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#FFFEFC";
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "#EAE8E2";
    ctx.lineWidth = 1;
    for (let value = Math.ceil(xMin / xStep) * xStep; value <= xMax; value += xStep) {
      ctx.beginPath();
      ctx.moveTo(x(value), padding.top);
      ctx.lineTo(x(value), height - padding.bottom);
      ctx.stroke();
    }
    for (let value = Math.ceil(yMin / yStep) * yStep; value <= yMax; value += yStep) {
      ctx.beginPath();
      ctx.moveTo(padding.left, y(value));
      ctx.lineTo(width - padding.right, y(value));
      ctx.stroke();
    }
    ctx.strokeStyle = "#737684";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (xMin <= 0 && xMax >= 0) {
      ctx.moveTo(x(0), padding.top);
      ctx.lineTo(x(0), height - padding.bottom);
    }
    if (yMin <= 0 && yMax >= 0) {
      ctx.moveTo(padding.left, y(0));
      ctx.lineTo(width - padding.right, y(0));
    }
    ctx.stroke();
    ctx.fillStyle = "#737684";
    ctx.font = "10px Noto Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let value = Math.ceil(xMin / xStep) * xStep; value <= xMax; value += xStep) {
      if (value) ctx.fillText(String(Number(value.toFixed(2))), x(value), height - padding.bottom + 5);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let value = Math.ceil(yMin / yStep) * yStep; value <= yMax; value += yStep) {
      if (value) ctx.fillText(String(Number(value.toFixed(2))), padding.left - 5, y(value));
    }
    return { x, y, padding, plotWidth, plotHeight };
  }

  function select(root, selector) {
    return root.querySelector(selector);
  }

  function sliderValue(root, selector) {
    return Number(select(root, selector).value);
  }

  function updateOutput(root, selector, value) {
    const output = select(root, selector);
    if (output) output.textContent = value;
  }

  function reactionFor(compound, reagent) {
    if (reagent === "copper" && (compound === "glycol" || compound === "glycerin")) {
      return {
        color: "#31BCEB",
        result: "Parlaq göy kompleks məhlul əmələ gəlir; Cu(OH)₂ çöküntüsü həll olur.",
        equation: compound === "glycol"
          ? "Sxematik: Cu(OH)₂ + 2HOCH₂CH₂OH → Cu(OCH₂CH₂OH)₂ + 2H₂O"
          : "Cu(OH)₂ + çoxatomlu spirt → göy rəngli Cu²⁺–polial spirt kompleksi (sxematik).",
        effect: "blue"
      };
    }
    if (reagent === "iron" && compound === "phenol") {
      return {
        color: "#8854C8",
        result: "Fe³⁺ ionları ilə bənövşəyi rəngli kompleks müşahidə olunur.",
        equation: "FeCl₃ + 3C₆H₅OH ⇌ Fe(OC₆H₅)₃ + 3HCl (sadələşdirilmiş sxem).",
        effect: "violet"
      };
    }
    if (reagent === "bromine" && compound === "phenol") {
      return {
        color: "#FFFDF6",
        result: "Bromlu su rəngsizləşir, ağ 2,4,6-tribromfenol çöküntüsü yaranır.",
        equation: "C₆H₅OH + 3Br₂ → 2,4,6-C₆H₂Br₃OH↓ + 3HBr",
        effect: "precipitate"
      };
    }
    if (reagent === "sodium") {
      const equations = {
        ethanol: "2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑",
        glycol: "2HOCH₂CH₂OH + 2Na → 2HOCH₂CH₂ONa + H₂↑ (sadələşdirilmiş)",
        glycerin: "2R(OH)ₙ + 2Na → 2R(OH)ₙ₋₁ONa + H₂↑ (sxematik)",
        phenol: "2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂↑"
      };
      return {
        color: "#DDF3E4",
        result: `${compounds[compound]} natriumla reaksiyaya girir; hidrogen qabarcıqları ayrılır.`,
        equation: equations[compound],
        effect: "bubbles"
      };
    }
    return {
      color: reagent === "bromine" ? "#F3D889" : "#E8F0F5",
      result: "Bu seçilmiş cüt üçün göstərilən şəraitdə xarakterik görünən sınaq nəticəsi yoxdur.",
      equation: "Xarakterik reaksiya müşahidə edilmir.",
      effect: "none"
    };
  }

  function initializeOrganic(root, bind, markReady, cleanups) {
    const canvas = select(root, "[data-organic-canvas]");
    if (!canvas) return;
    const compoundSelect = select(root, "[data-organic-compound]");
    const reagentSelect = select(root, "[data-organic-reagent]");
    const amountSlider = select(root, "[data-organic-amount]");
    let currentResult = reactionFor(compoundSelect.value, reagentSelect.value);
    let elapsed = 0;
    let frameId = null;

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const center = width / 2;
      const top = 25;
      const bottom = height - 23;
      const amount = Number(amountSlider.value);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#F8FBFC";
      ctx.fillRect(0, 0, width, height);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(center - 48, top);
      ctx.lineTo(center - 36, bottom - 22);
      ctx.quadraticCurveTo(center, bottom + 12, center + 36, bottom - 22);
      ctx.lineTo(center + 48, top);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = currentResult.color;
      ctx.globalAlpha = 0.55 + amount * 0.035;
      ctx.fillRect(center - 55, top + 84, 110, bottom - top - 70);
      ctx.globalAlpha = 1;
      if (currentResult.effect === "precipitate") {
        for (let index = 0; index < amount * 3; index += 1) {
          const x = center - 30 + (index * 37 % 60);
          const fall = (elapsed * 38 + index * 19) % Math.max(30, bottom - top - 110);
          ctx.fillStyle = "#FFF";
          ctx.beginPath();
          ctx.arc(x, top + 115 + fall, 2.5 + index % 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#F7F6EE";
        ctx.fillRect(center - 32, bottom - 21, 64, 13);
      }
      if (currentResult.effect === "bubbles") {
        for (let index = 0; index < amount + 3; index += 1) {
          const phase = (elapsed * (0.45 + index % 4 * 0.08) + index * 0.17) % 1;
          const x = center + Math.sin(index * 2.3 + elapsed) * (12 + index % 5 * 4);
          const y = bottom - 20 - phase * (bottom - top - 115);
          ctx.strokeStyle = "rgba(255,255,255,.9)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 2 + index % 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
      ctx.strokeStyle = "#91A7B2";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(center - 48, top);
      ctx.lineTo(center - 36, bottom - 22);
      ctx.quadraticCurveTo(center, bottom + 12, center + 36, bottom - 22);
      ctx.lineTo(center + 48, top);
      ctx.stroke();
      ctx.strokeStyle = "#91A7B2";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(center - 52, top);
      ctx.lineTo(center + 52, top);
      ctx.stroke();
      ctx.fillStyle = "#414653";
      ctx.font = "700 12px Noto Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${compounds[compoundSelect.value]} + ${reagents[reagentSelect.value]}`, center, height - 5);
      ctx.fillStyle = "#737684";
      ctx.font = "10px Noto Sans, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${amount} ml`, center + 61, top + 94);
    }

    function update() {
      currentResult = reactionFor(compoundSelect.value, reagentSelect.value);
      updateOutput(root, "[data-organic-amount-value]", `${amountSlider.value} ml`);
      select(root, "[data-organic-result]").textContent = currentResult.result;
      select(root, "[data-organic-equation]").textContent = currentResult.equation;
      draw();
    }

    function reset() {
      compoundSelect.value = "ethanol";
      reagentSelect.value = "copper";
      amountSlider.value = "4";
      update();
      markReady(taskIds.organic, "Sınaq sıfırlandı. Başqa maddə və reaktiv seçə bilərsən.");
    }

    const handleChange = () => {
      update();
      markReady(taskIds.organic, "Sınaq nəticəsini müşahidə etdin. İstəsən başqa reaktivlə müqayisə et.");
    };
    bind(compoundSelect, "change", handleChange);
    bind(reagentSelect, "change", handleChange);
    bind(amountSlider, "input", handleChange);
    bind(select(root, '[data-simulation-reset="organic"]'), "click", reset);
    bind(window, "resize", draw);
    update();
    function animate(timestamp) {
      elapsed = timestamp / 1000;
      draw();
      frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);
    cleanups.push(() => cancelAnimationFrame(frameId));
  }

  function initializeDehydration(root, bind, markReady, cleanups) {
    const canvas = select(root, "[data-reactor-canvas]");
    if (!canvas) return;
    const temperature = select(root, "[data-reactor-temperature]");
    const catalyst = select(root, "[data-reactor-catalyst]");
    let elapsed = 0;
    let reaction = {};
    let frameId = null;

    function update() {
      const value = Number(temperature.value);
      const active = catalyst.checked;
      const progress = active ? Math.max(0, Math.min(1, (value - 95) / 85)) : 0;
      let path;
      let equation;
      if (!active) {
        path = "Katalizator yoxdur — çevrilmə aktiv deyil";
        equation = "Qatı H₂SO₄ əlavə edildikdə temperaturdan asılı yol müşahidə olunur.";
      } else if (value < 140) {
        path = "Molekullararası dehidratlaşma · dietil efiri";
        equation = "2C₂H₅OH → C₂H₅−O−C₂H₅ + H₂O  (qatı H₂SO₄, <140°C)";
      } else if (value > 140) {
        path = "Molekuldaxili dehidratlaşma · etilen";
        equation = "C₂H₅OH → CH₂=CH₂ + H₂O  (qatı H₂SO₄, >140°C)";
      } else {
        path = "140°C keçid həddi · məhsul şəraitdən asılıdır";
        equation = "Efirləşmə və alken alınması yolları rəqabət edə bilər.";
      }
      reaction = { value, active, progress, path, equation };
      updateOutput(root, "[data-reactor-temperature-value]", `${value}°C`);
      select(root, "[data-reactor-path]").textContent = path;
      select(root, "[data-reactor-equation]").textContent = equation;
      select(root, "[data-reactor-progress]").textContent = `Vizual çevrilmə göstəricisi: ${(progress * 100).toFixed(0)}%`;
      draw();
    }

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const centerY = height * 0.53;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FFF9F2";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#777987";
      ctx.font = "11px Noto Sans, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Etanol molekulları", width * 0.22, 24);
      ctx.fillText("Məhsul", width * 0.78, 24);
      ctx.strokeStyle = reaction.active ? "#F77F00" : "#B8BBC3";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(width * 0.35, centerY);
      ctx.lineTo(width * 0.64, centerY);
      ctx.stroke();
      ctx.fillStyle = reaction.active ? "#F77F00" : "#B8BBC3";
      ctx.beginPath();
      ctx.moveTo(width * 0.64, centerY);
      ctx.lineTo(width * 0.64 - 10, centerY - 6);
      ctx.lineTo(width * 0.64 - 10, centerY + 6);
      ctx.fill();
      ctx.font = "10px Noto Sans, sans-serif";
      ctx.fillText("H₂SO₄, istilik", width * 0.5, centerY - 13);
      const moleculeY = centerY + 35;
      const leftX = width * 0.22;
      const rightX = width * 0.78;
      ctx.fillStyle = "#3B5BDB";
      ctx.beginPath();
      ctx.arc(leftX - 18, moleculeY, 8, 0, Math.PI * 2);
      ctx.arc(leftX + 18, moleculeY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#414653";
      ctx.fillText("C₂H₅OH  +  C₂H₅OH", leftX, moleculeY + 22);
      if (reaction.path && reaction.path.includes("dietil")) {
        const travel = reaction.active ? reaction.progress : 0;
        const x = width * (0.68 + 0.09 * Math.sin(elapsed * 2) * travel);
        ctx.fillStyle = "#7950F2";
        ctx.beginPath();
        ctx.arc(x, moleculeY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#414653";
        ctx.fillText("C₂H₅−O−C₂H₅ + H₂O", rightX, moleculeY + 22);
      } else {
        const movement = reaction.active ? reaction.progress : 0;
        ctx.fillStyle = "#2B9348";
        ctx.beginPath();
        ctx.arc(rightX - 13 + Math.sin(elapsed * 2) * movement * 8, moleculeY, 9, 0, Math.PI * 2);
        ctx.arc(rightX + 13, moleculeY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#414653";
        ctx.fillText(reaction.active ? "CH₂=CH₂ + H₂O" : "Məhsul yoxdur", rightX, moleculeY + 22);
      }
      const heat = reaction.active ? 2 + reaction.progress * 8 : 0;
      for (let index = 0; index < heat; index += 1) {
        const x = width * 0.5 + Math.sin(elapsed * 3 + index) * 28;
        const y = centerY - 34 - (elapsed * 26 + index * 17) % 36;
        ctx.fillStyle = "rgba(247,127,0,.35)";
        ctx.beginPath();
        ctx.arc(x, y, 2 + index % 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function reset() {
      temperature.value = "130";
      catalyst.checked = true;
      update();
      markReady(taskIds.dehydration, "Reaktor sıfırlandı. Temperaturu və katalizatoru dəyişə bilərsən.");
    }

    const handleChange = () => {
      update();
      markReady(taskIds.dehydration, "Temperatur və katalizator seçimini araşdırdın.");
    };
    bind(temperature, "input", handleChange);
    bind(catalyst, "change", handleChange);
    bind(select(root, '[data-simulation-reset="dehydration"]'), "click", reset);
    bind(window, "resize", draw);
    update();
    function animate(timestamp) {
      elapsed = timestamp / 1000;
      draw();
      frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);
    cleanups.push(() => cancelAnimationFrame(frameId));
  }

  function baseFunction(name, x) {
    if (name === "quadratic") return x * x;
    if (name === "absolute") return Math.abs(x);
    if (name === "cubic") return x * x * x;
    if (name === "squareRoot") return x < 0 ? null : Math.sqrt(x);
    return x === 0 ? null : 1 / x;
  }

  function rangeText(name, k, n) {
    if (k === 0) return `E(f) = {${n}}`;
    if (name === "quadratic" || name === "absolute" || name === "squareRoot") {
      return k > 0 ? `E(f) = [${n}; +∞)` : `E(f) = (−∞; ${n}]`;
    }
    if (name === "reciprocal") return `E(f) = ℝ \\ {${n}}`;
    return "E(f) = ℝ";
  }

  function parityStatus(name, m, n, k) {
    let even = true;
    let odd = true;
    let hasPair = false;
    for (let index = 1; index <= 30; index += 1) {
      const x = index / 3;
      const leftBase = baseFunction(name, -x - m);
      const rightBase = baseFunction(name, x - m);
      if ((leftBase === null) !== (rightBase === null)) return "Nə cüt, nə tək";
      if (leftBase === null) continue;
      hasPair = true;
      const left = k * leftBase + n;
      const right = k * rightBase + n;
      if (Math.abs(left - right) > 1e-6) even = false;
      if (Math.abs(left + right) > 1e-6) odd = false;
    }
    if (!hasPair) return "Nə cüt, nə tək";
    if (even) return "Cüt funksiya";
    if (odd) return "Tək funksiya";
    return "Nə cüt, nə tək";
  }

  function initializeTransformations(root, bind, markReady) {
    const canvas = select(root, "[data-transform-canvas]");
    if (!canvas) return;
    const functionSelect = select(root, "[data-transform-function]");
    const mSlider = select(root, "[data-transform-m]");
    const nSlider = select(root, "[data-transform-n]");
    const kSlider = select(root, "[data-transform-k]");
    const sliders = [mSlider, nSlider, kSlider];

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const axes = drawAxes(ctx, width, height, -10, 10, -10, 10, 1, 1);
      const name = functionSelect.value;
      const m = Number(mSlider.value);
      const n = Number(nSlider.value);
      const k = Number(kSlider.value);
      let active = false;
      ctx.strokeStyle = "#7950F2";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let pixel = 0; pixel <= axes.plotWidth; pixel += 1) {
        const x = -10 + 20 * pixel / axes.plotWidth;
        const base = baseFunction(name, x - m);
        const y = base === null ? null : k * base + n;
        if (y === null || !Number.isFinite(y) || y < -22 || y > 22) {
          active = false;
          continue;
        }
        if (!active) {
          ctx.moveTo(axes.x(x), axes.y(y));
          active = true;
        } else {
          ctx.lineTo(axes.x(x), axes.y(y));
        }
      }
      ctx.stroke();
      const formula = `y = ${k}·f(x − ${m}) + ${n}  ·  f(x) = ${functions[name].label}`;
      const domain = name === "squareRoot" ? `D(f) = [${m}; +∞)` : name === "reciprocal" ? `D(f) = ℝ \\ {${m}}` : "D(f) = ℝ";
      updateOutput(root, "[data-transform-formula]", formula);
      updateOutput(root, "[data-transform-domain]", domain);
      updateOutput(root, "[data-transform-range]", rangeText(name, k, n));
      updateOutput(root, "[data-transform-parity]", parityStatus(name, m, n, k));
    }

    function update() {
      sliders.forEach((slider) => updateOutput(root, `[data-transform-${slider.dataset.transformM !== undefined ? "m" : slider.dataset.transformN !== undefined ? "n" : "k"}-value]`, slider.value));
      draw();
      markReady(taskIds.transformations, "Qrafik çevrilməsini müşahidə etdin.");
    }

    function reset() {
      functionSelect.value = "quadratic";
      mSlider.value = "0";
      nSlider.value = "0";
      kSlider.value = "1";
      update();
    }

    sliders.forEach((slider) => bind(slider, "input", update));
    bind(functionSelect, "change", update);
    bind(select(root, '[data-simulation-reset="transformations"]'), "click", reset);
    bind(window, "resize", draw);
    draw();
  }

  function polynomialValue(coefficients, x) {
    return ((coefficients.a * x + coefficients.b) * x + coefficients.c) * x + coefficients.d;
  }

  function realPolynomialRoots({ a, b, c, d }) {
    const epsilon = 1e-9;
    let roots = [];
    if (Math.abs(a) < epsilon) {
      if (Math.abs(b) < epsilon) {
        if (Math.abs(c) >= epsilon) roots = [-d / c];
      } else {
        const discriminant = c * c - 4 * b * d;
        if (discriminant > epsilon) roots = [(-c - Math.sqrt(discriminant)) / (2 * b), (-c + Math.sqrt(discriminant)) / (2 * b)];
        else if (Math.abs(discriminant) <= epsilon) roots = [-c / (2 * b)];
      }
      return roots.sort((left, right) => left - right);
    }
    const A = b / a;
    const B = c / a;
    const C = d / a;
    const p = B - A * A / 3;
    const q = 2 * A ** 3 / 27 - A * B / 3 + C;
    const discriminant = (q / 2) ** 2 + (p / 3) ** 3;
    if (discriminant > epsilon) {
      roots = [Math.cbrt(-q / 2 + Math.sqrt(discriminant)) + Math.cbrt(-q / 2 - Math.sqrt(discriminant)) - A / 3];
    } else if (Math.abs(discriminant) <= epsilon) {
      const u = Math.cbrt(-q / 2);
      roots = [2 * u - A / 3, -u - A / 3];
    } else {
      const radius = 2 * Math.sqrt(-p / 3);
      const angle = Math.acos(Math.max(-1, Math.min(1, 3 * q / (2 * p) * Math.sqrt(-3 / p))));
      roots = [0, 1, 2].map((index) => radius * Math.cos((angle - 2 * Math.PI * index) / 3) - A / 3);
    }
    return roots.sort((left, right) => left - right).filter((value, index, list) => index === 0 || Math.abs(value - list[index - 1]) > 1e-6);
  }

  function initializePolynomial(root, bind, markReady) {
    const canvas = select(root, "[data-polynomial-canvas]");
    if (!canvas) return;
    const sliders = {
      a: select(root, "[data-poly-a]"),
      b: select(root, "[data-poly-b]"),
      c: select(root, "[data-poly-c]"),
      d: select(root, "[data-poly-d]"),
      m: select(root, "[data-poly-m]")
    };

    function values() {
      return {
        a: Number(sliders.a.value),
        b: Number(sliders.b.value),
        c: Number(sliders.c.value),
        d: Number(sliders.d.value),
        m: Number(sliders.m.value)
      };
    }

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const current = values();
      let maxAbs = 0;
      for (let index = 0; index <= 100; index += 1) maxAbs = Math.max(maxAbs, Math.abs(polynomialValue(current, -5 + index / 10)));
      const yLimit = Math.max(8, Math.min(80, maxAbs * 0.18));
      const axes = drawAxes(ctx, width, height, -5, 5, -yLimit, yLimit, 1, Math.max(1, Math.round(yLimit / 5)));
      ctx.strokeStyle = "#3B5BDB";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      let active = false;
      for (let index = 0; index <= axes.plotWidth; index += 1) {
        const x = -5 + 10 * index / axes.plotWidth;
        const y = polynomialValue(current, x);
        if (Math.abs(y) > yLimit * 5) {
          active = false;
          continue;
        }
        if (!active) {
          ctx.moveTo(axes.x(x), axes.y(y));
          active = true;
        } else {
          ctx.lineTo(axes.x(x), axes.y(y));
        }
      }
      ctx.stroke();
      const roots = realPolynomialRoots(current);
      roots.filter((value) => value >= -5 && value <= 5).forEach((value) => {
        ctx.fillStyle = "#2B9348";
        ctx.beginPath();
        ctx.arc(axes.x(value), axes.y(0), 5, 0, Math.PI * 2);
        ctx.fill();
      });
      const remainder = polynomialValue(current, current.m);
      const formula = `P(x) = ${current.a}x³ + ${current.b}x² + ${current.c}x + ${current.d}`;
      updateOutput(root, "[data-polynomial-formula]", formula);
      updateOutput(root, "[data-polynomial-value]", `P(${current.m}) = ${remainder.toFixed(3)} · ${Math.abs(remainder) < 1e-6 ? "m kökdür (qalıq 0)" : "m kök deyil (qalıq ≠ 0)"}`);
      updateOutput(root, "[data-polynomial-roots]", `Həqiqi köklər: ${roots.length ? roots.map((value) => Number(value.toFixed(3))).join(", ") : "yoxdur"}`);
    }

    function update() {
      Object.entries(sliders).forEach(([key, slider]) => updateOutput(root, `[data-poly-${key}-value]`, Number(slider.value).toFixed(1)));
      draw();
      markReady(taskIds.polynomial, "P(m) qalığını və həqiqi kökləri hesabladın.");
    }

    function reset() {
      Object.entries({ a: 1, b: 0, c: -3, d: 0, m: 1 }).forEach(([key, value]) => { sliders[key].value = String(value); });
      update();
    }

    Object.values(sliders).forEach((slider) => bind(slider, "input", update));
    bind(select(root, '[data-simulation-reset="polynomial"]'), "click", reset);
    bind(window, "resize", draw);
    draw();
  }

  function formatInterval(start, end) {
    return `[${start}; ${end}]`;
  }

  function initializeNumberLine(root, bind, markReady) {
    const canvas = select(root, "[data-number-line-canvas]");
    if (!canvas) return;
    const selectors = {
      aStart: "[data-interval-a-start]",
      aEnd: "[data-interval-a-end]",
      bStart: "[data-interval-b-start]",
      bEnd: "[data-interval-b-end]",
      n: "[data-root-n]"
    };
    const sliders = Object.fromEntries(Object.entries(selectors).map(([key, selector]) => [key, select(root, selector)]));

    function values() {
      const raw = Object.fromEntries(Object.entries(sliders).map(([key, slider]) => [key, Number(slider.value)]));
      return {
        ...raw,
        a: [Math.min(raw.aStart, raw.aEnd), Math.max(raw.aStart, raw.aEnd)],
        b: [Math.min(raw.bStart, raw.bEnd), Math.max(raw.bStart, raw.bEnd)]
      };
    }

    function rootPosition(value) {
      const lower = Math.floor(value);
      const fraction = value - lower;
      return Math.abs(fraction) < 1e-10
        ? `${value.toFixed(0)} (tam ədəd; kəsr hissə 0)`
        : `${lower} < ${value.toFixed(3)} < ${lower + 1} · tam hissə ${lower}, kəsr hissə ${fraction.toFixed(3)}`;
    }

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const current = values();
      const [aStart, aEnd] = current.a;
      const [bStart, bEnd] = current.b;
      const intersection = [Math.max(aStart, bStart), Math.min(aEnd, bEnd)];
      const intersects = intersection[0] <= intersection[1];
      const first = aStart <= bStart ? current.a : current.b;
      const second = aStart <= bStart ? current.b : current.a;
      const union = second[0] <= first[1] ? [[first[0], Math.max(first[1], second[1])]] : [first, second];
      const x = (value) => 32 + (value + 10) / 20 * (width - 64);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#FFFEFC";
      ctx.fillRect(0, 0, width, height);
      ctx.font = "10px Noto Sans, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const rows = [
        { label: "A", y: 58, interval: current.a, color: "#3B5BDB" },
        { label: "B", y: 88, interval: current.b, color: "#F77F00" }
      ];
      rows.forEach((row) => {
        ctx.fillStyle = "#414653";
        ctx.fillText(row.label, 8, row.y);
        ctx.strokeStyle = "#D5D5D8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(32, row.y);
        ctx.lineTo(width - 32, row.y);
        ctx.stroke();
        ctx.strokeStyle = row.color;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(x(row.interval[0]), row.y);
        ctx.lineTo(x(row.interval[1]), row.y);
        ctx.stroke();
        ctx.fillStyle = row.color;
        [row.interval[0], row.interval[1]].forEach((point) => {
          ctx.beginPath();
          ctx.arc(x(point), row.y, 5, 0, Math.PI * 2);
          ctx.fill();
        });
      });
      ctx.fillStyle = "#414653";
      ctx.fillText("A ∪ B", 8, 119);
      union.forEach((interval, index) => {
        ctx.strokeStyle = "#7950F2";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(x(interval[0]), 119);
        ctx.lineTo(x(interval[1]), 119);
        ctx.stroke();
      });
      ctx.fillText("A ∩ B", 8, 148);
      if (intersects) {
        ctx.strokeStyle = "#2B9348";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(x(intersection[0]), 148);
        ctx.lineTo(x(intersection[1]), 148);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#737684";
        ctx.fillText("∅", 48, 148);
      }
      const axisY = height - 24;
      ctx.strokeStyle = "#737684";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(32, axisY);
      ctx.lineTo(width - 32, axisY);
      ctx.stroke();
      ctx.font = "9px Noto Sans, sans-serif";
      ctx.textAlign = "center";
      for (let value = -10; value <= 10; value += 2) {
        const position = x(value);
        ctx.beginPath();
        ctx.moveTo(position, axisY - 4);
        ctx.lineTo(position, axisY + 4);
        ctx.stroke();
        ctx.fillStyle = "#737684";
        ctx.fillText(String(value), position, axisY + 7);
      }
      const rootN = current.n;
      const sqrt = rootN < 0 ? null : Math.sqrt(rootN);
      const cbrt = Math.cbrt(rootN);
      if (sqrt !== null && sqrt <= 10) {
        ctx.fillStyle = "#2B9348";
        ctx.beginPath();
        ctx.arc(x(sqrt), axisY - 7, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (Math.abs(cbrt) <= 10) {
        ctx.fillStyle = "#F77F00";
        ctx.beginPath();
        ctx.arc(x(cbrt), axisY - 7, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      const unionText = `A ∪ B = ${union.map((item) => formatInterval(item[0], item[1])).join(" ∪ ")}`;
      const intersectionText = intersects ? `A ∩ B = ${formatInterval(intersection[0], intersection[1])}` : "A ∩ B = ∅";
      updateOutput(root, "[data-interval-union]", unionText);
      updateOutput(root, "[data-interval-intersection]", intersectionText);
      updateOutput(root, "[data-root-readout]", `n = ${rootN} · √n: ${sqrt === null ? "ℝ-də təyin olunmur" : rootPosition(sqrt)} · ∛n: ${rootPosition(cbrt)}`);
    }

    function update() {
      Object.entries(sliders).forEach(([key, slider]) => updateOutput(root, `[data-${key.startsWith("a") ? `interval-a-${key === "aStart" ? "start" : "end"}` : key.startsWith("b") ? `interval-b-${key === "bStart" ? "start" : "end"}` : "root-n"}-value]`, slider.value));
      draw();
      markReady(taskIds.numberLine, "İntervalları və kök qiymətlərini ədəd oxunda müqayisə etdin.");
    }

    function reset() {
      Object.entries({ aStart: -5, aEnd: 2, bStart: 0, bEnd: 7, n: 10 }).forEach(([key, value]) => { sliders[key].value = String(value); });
      update();
    }

    Object.values(sliders).forEach((slider) => bind(slider, "input", update));
    bind(select(root, '[data-simulation-reset="number-line"]'), "click", reset);
    bind(window, "resize", draw);
    draw();
  }

  function forceState(root) {
    const angle = sliderValue(root, "[data-incline-angle]") * Math.PI / 180;
    const mass = sliderValue(root, "[data-incline-mass]");
    const friction = sliderValue(root, "[data-incline-friction]");
    const weight = mass * 9.81;
    const normal = weight * Math.cos(angle);
    const parallel = weight * Math.sin(angle);
    const maximumFriction = friction * normal;
    const sliding = parallel > maximumFriction + 1e-8;
    const frictionForce = sliding ? maximumFriction : parallel;
    const acceleration = sliding ? Math.max(0, (parallel - frictionForce) / mass) : 0;
    return { angle, mass, friction, weight, normal, parallel, frictionForce, acceleration, sliding };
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
    ctx.lineTo(x2 - 8 * Math.cos(angle - Math.PI / 6), y2 - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 8 * Math.cos(angle + Math.PI / 6), y2 - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.font = "700 10px Noto Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, x2 + (x2 < x1 ? -10 : 10), y2 + (y2 < y1 ? -7 : 12));
  }

  function initializeIncline(root, bind, markReady, cleanups) {
    const canvas = select(root, "[data-incline-canvas]");
    if (!canvas) return;
    const sliders = [
      select(root, "[data-incline-angle]"),
      select(root, "[data-incline-mass]"),
      select(root, "[data-incline-friction]")
    ];
    const startButton = select(root, '[data-incline-action="start"]');
    let elapsed = 0;
    let running = false;
    let previousTime = null;
    let frameId = null;
    let alongSlope = 0;

    function draw() {
      const surface = canvasSurface(canvas);
      if (!surface) return;
      const { context: ctx, width, height } = surface;
      const state = forceState(root);
      const speed = state.acceleration * elapsed;
      const distance = 0.5 * state.acceleration * elapsed * elapsed;
      const length = Math.min(width * 0.7, height * 0.82 / Math.max(0.35, Math.sin(state.angle)));
      const centerX = width * 0.51;
      const centerY = height * 0.55;
      const ux = Math.cos(state.angle);
      const uy = Math.sin(state.angle);
      const leftX = centerX - length * ux / 2;
      const leftY = centerY - length * uy / 2;
      const rightX = centerX + length * ux / 2;
      const rightY = centerY + length * uy / 2;
      const travel = Math.min(length * 0.25, alongSlope);
      const blockX = rightX - length * 0.22 * ux + travel * ux;
      const blockY = rightY - length * 0.22 * uy + travel * uy;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "#8B8D98";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(leftX, leftY);
      ctx.lineTo(rightX, rightY);
      ctx.stroke();
      ctx.fillStyle = "#F3A847";
      ctx.save();
      ctx.translate(blockX, blockY);
      ctx.rotate(state.angle);
      ctx.fillRect(-18, -28, 36, 28);
      ctx.strokeStyle = "#9A5A10";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-18, -28, 36, 28);
      ctx.restore();
      const forceScale = 55 / Math.max(state.weight, 0.01);
      const originX = blockX;
      const originY = blockY - 14;
      drawArrow(ctx, originX, originY, originX, originY + state.weight * forceScale, "#D9485F", `mg ${state.weight.toFixed(1)}N`);
      drawArrow(ctx, originX, originY, originX + Math.sin(state.angle) * state.normal * forceScale, originY - Math.cos(state.angle) * state.normal * forceScale, "#3B5BDB", `N ${state.normal.toFixed(1)}N`);
      drawArrow(ctx, originX, originY, originX - ux * state.frictionForce * forceScale, originY - uy * state.frictionForce * forceScale, "#2B9348", `Fₛ ${state.frictionForce.toFixed(1)}N`);
      ctx.fillStyle = "#414653";
      ctx.font = "11px Noto Sans, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`α = ${(state.angle * 180 / Math.PI).toFixed(0)}°`, 12, 18);
      ctx.fillText(`a = ${state.acceleration.toFixed(2)} m/s² · v = ${speed.toFixed(2)} m/s`, 12, 35);
      ctx.fillText(state.sliding ? `sürüşmə məsafəsi = ${distance.toFixed(2)} m` : "Sakitlik: sürtünmə ağırlığın paralel tərkibini tarazlayır", 12, 52);
      updateOutput(root, "[data-incline-motion]", `a = ${state.acceleration.toFixed(2)} m/s² · v = ${speed.toFixed(2)} m/s`);
      updateOutput(root, "[data-incline-forces]", `mg = ${state.weight.toFixed(2)} N · N = ${state.normal.toFixed(2)} N · Fₛ = ${state.frictionForce.toFixed(2)} N`);
      updateOutput(root, "[data-incline-state]", state.sliding ? "Cisim müstəvi boyunca sürüşür." : "Cisim yerində qalır: statik tarazlıq.");
    }

    function stop() {
      running = false;
      previousTime = null;
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      startButton.disabled = false;
      startButton.textContent = "Yenidən başlat ▶";
    }

    function animate(timestamp) {
      if (!running) return;
      if (previousTime !== null) {
        const delta = Math.min((timestamp - previousTime) / 1000, 0.08);
        elapsed = Math.min(6, elapsed + delta);
        alongSlope = 0.5 * forceState(root).acceleration * elapsed * elapsed;
      }
      previousTime = timestamp;
      draw();
      if (elapsed >= 6) {
        stop();
        markReady(taskIds.incline, "Hərəkəti tamamladın və qüvvə vektorlarını müqayisə etdin.");
        return;
      }
      frameId = requestAnimationFrame(animate);
    }

    function start() {
      if (running) return;
      if (elapsed >= 6) {
        elapsed = 0;
        alongSlope = 0;
      }
      running = true;
      previousTime = null;
      startButton.disabled = true;
      startButton.textContent = "Cisim hərəkət edir...";
      frameId = requestAnimationFrame(animate);
    }

    function update() {
      elapsed = 0;
      alongSlope = 0;
      draw();
      markReady(taskIds.incline, "Parametrləri dəyişdin. Hərəkəti başlat və qüvvələri izlə.");
    }

    function reset() {
      stop();
      sliders[0].value = "30";
      sliders[1].value = "3";
      sliders[2].value = "0.3";
      startButton.textContent = "Hərəkəti başlat ▶";
      sliders.forEach((slider) => updateOutput(root, `[data-${slider.dataset.inclineAngle !== undefined ? "incline-angle" : slider.dataset.inclineMass !== undefined ? "incline-mass" : "incline-friction"}-value]`, slider.value));
      update();
    }

    sliders.forEach((slider) => bind(slider, "input", update));
    bind(startButton, "click", start);
    bind(select(root, '[data-simulation-reset="incline"]'), "click", reset);
    bind(window, "resize", draw);
    draw();
    cleanups.push(() => {
      running = false;
      if (frameId !== null) cancelAnimationFrame(frameId);
    });
  }

  function initialize(root, bind, markReady) {
    const cleanups = [];
    initializeOrganic(root, bind, markReady, cleanups);
    initializeDehydration(root, bind, markReady, cleanups);
    initializeTransformations(root, bind, markReady);
    initializePolynomial(root, bind, markReady);
    initializeNumberLine(root, bind, markReady);
    initializeIncline(root, bind, markReady, cleanups);
    return () => cleanups.forEach((cleanup) => cleanup());
  }

  window.STUDYHUB_SIMULATIONS = { render, initialize };
})();
