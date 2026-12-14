(() => {
  const taskId = "offline-function-graph";
  const parameters = [
    { key: "a", label: "a", value: 1 },
    { key: "b", label: "b", value: 0 },
    { key: "c", label: "c", value: 0 },
    { key: "k", label: "k", value: 1 },
    { key: "m", label: "m", value: 1 },
    { key: "n", label: "n", value: 0 }
  ];
  const colors = ["#3B5BDB", "#F97316", "#00A892", "#A855F7", "#E14E84", "#D49B00"];
  const functions = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    log: (value) => Math.log(value) / Math.LN10,
    ln: Math.log,
    exp: Math.exp,
    sqrt: Math.sqrt,
    abs: Math.abs
  };
  let activeCleanup = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function tokenize(source) {
    if (!source.trim()) throw new Error("Funksiya ifadəsini daxil et.");
    if (source.length > 160) throw new Error("İfadə 160 simvoldan qısa olmalıdır.");
    const tokens = [];
    let remaining = source;
    while (remaining.length) {
      const whitespace = remaining.match(/^\s+/);
      if (whitespace) {
        remaining = remaining.slice(whitespace[0].length);
        continue;
      }
      const number = remaining.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
      if (number) {
        tokens.push({ type: "number", value: Number(number[0]) });
        remaining = remaining.slice(number[0].length);
        continue;
      }
      const identifier = remaining.match(/^[a-zA-Z]+/);
      if (identifier) {
        tokens.push({ type: "name", value: identifier[0].toLowerCase() });
        remaining = remaining.slice(identifier[0].length);
        continue;
      }
      const operator = remaining.match(/^(?:\*\*|[+\-*/^(),])/);
      if (operator) {
        tokens.push({ type: "operator", value: operator[0] });
        remaining = remaining.slice(operator[0].length);
        continue;
      }
      throw new Error(`Bu işarə dəstəklənmir: ${remaining[0]}`);
    }
    if (tokens.length > 100) throw new Error("İfadədə çox sayda əməliyyat var.");
    tokens.push({ type: "end", value: "" });
    return tokens;
  }

  function parse(source) {
    const tokens = tokenize(source);
    let index = 0;
    const current = () => tokens[index];
    const consume = (value) => {
      if (current().value !== value) throw new Error(`'${value}' gözlənilirdi.`);
      index += 1;
    };
    const startsFactor = (token) => token.type === "number" || token.type === "name" || token.value === "(";

    function primary() {
      const token = current();
      if (token.type === "number") {
        index += 1;
        return { type: "number", value: token.value };
      }
      if (token.type === "name") {
        index += 1;
        if (Object.prototype.hasOwnProperty.call(functions, token.value) && current().value === "(") {
          consume("(");
          const argument = expression();
          consume(")");
          return { type: "call", name: token.value, argument };
        }
        if (token.value === "pi" || token.value === "e" || token.value === "x" || "abckmn".includes(token.value) && token.value.length === 1) {
          return { type: "name", name: token.value };
        }
        throw new Error(`'${token.value}' tanınmır.`);
      }
      if (token.value === "(") {
        consume("(");
        const node = expression();
        consume(")");
        return node;
      }
      throw new Error("Ədəd, dəyişən və ya mötərizə gözlənilirdi.");
    }

    function power() {
      const left = primary();
      if (current().value === "^" || current().value === "**") {
        index += 1;
        return { type: "binary", operator: "^", left, right: unary() };
      }
      return left;
    }

    function unary() {
      if (current().value === "+" || current().value === "-") {
        const operator = current().value;
        index += 1;
        return { type: "unary", operator, argument: unary() };
      }
      return power();
    }

    function term() {
      let node = unary();
      while (current().value === "*" || current().value === "/" || startsFactor(current())) {
        let operator = current().value;
        if (operator === "*" || operator === "/") index += 1;
        else operator = "*";
        node = { type: "binary", operator, left: node, right: unary() };
      }
      return node;
    }

    function expression() {
      let node = term();
      while (current().value === "+" || current().value === "-") {
        const operator = current().value;
        index += 1;
        node = { type: "binary", operator, left: node, right: term() };
      }
      return node;
    }

    const tree = expression();
    if (current().type !== "end") throw new Error(`'${current().value}' artıqdır.`);
    return tree;
  }

  function evaluate(node, x, values) {
    if (node.type === "number") return node.value;
    if (node.type === "name") {
      if (node.name === "x") return x;
      if (node.name === "pi") return Math.PI;
      if (node.name === "e") return Math.E;
      return values[node.name];
    }
    if (node.type === "call") return functions[node.name](evaluate(node.argument, x, values));
    if (node.type === "unary") {
      const value = evaluate(node.argument, x, values);
      return node.operator === "-" ? -value : value;
    }
    const left = evaluate(node.left, x, values);
    const right = evaluate(node.right, x, values);
    if (node.operator === "+") return left + right;
    if (node.operator === "-") return left - right;
    if (node.operator === "*") return left * right;
    if (node.operator === "/") return left / right;
    return Math.pow(left, right);
  }

  function niceStep(value) {
    const power = Math.pow(10, Math.floor(Math.log10(Math.max(value, 1e-8))));
    const scaled = value / power;
    return (scaled < 1.5 ? 1 : scaled < 3.5 ? 2 : scaled < 7.5 ? 5 : 10) * power;
  }

  function render(completionButton) {
    const sliders = parameters.map((parameter) => `<label class="desmos-parameter"><span>${parameter.label}<output data-desmos-value="${parameter.key}">${parameter.value.toFixed(1)}</output></span><input type="range" min="-5" max="5" step="0.1" value="${parameter.value}" data-desmos-parameter="${parameter.key}" aria-label="${parameter.label} parametrinin qiyməti"></label>`).join("");
    return `<article class="lab-card offline-lab-card offline-desmos-card" data-lab-subject="Riyaziyyat" data-grade="8" data-simulation-id="${taskId}" data-desmos-card>
      <div class="lab-card-heading"><span class="lab-tool-icon" style="--lab-accent:var(--indigo)">∿</span><span class="offline-badge"><span></span> Oflayn · daxili qrafik qurucu</span></div>
      <div class="sim-card-badges"><span class="sim-subject-badge">Riyaziyyat</span><span class="sim-grade-badge">8-ci sinif və yuxarı</span></div>
      <p class="eyebrow">Funksiyalar · koordinat müstəvisi</p>
      <h3>Oflayn Qrafik Qurucu</h3>
      <p class="lab-description">Funksiyaları yaz, parametrləri dəyiş və qrafiki sürüşdürüb yaxınlaşdır. Məlumatlar cihazında hesablanır.</p>
      <div class="desmos-expression-list" data-desmos-expressions aria-label="Qrafik funksiyaları"></div>
      <div class="desmos-toolbar"><button class="secondary-button" type="button" data-desmos-action="add">+ Funksiya əlavə et</button><div class="desmos-view-actions"><button class="icon-button" type="button" data-desmos-action="zoom-out" aria-label="Uzaqlaşdır">−</button><button class="icon-button" type="button" data-desmos-action="zoom-in" aria-label="Yaxınlaşdır">+</button><button class="secondary-button" type="button" data-desmos-action="reset-view">Müstəvini sıfırla</button><button class="secondary-button" type="button" data-desmos-action="clear">Təmizlə</button></div></div>
      <div class="desmos-parameter-grid">${sliders}</div>
      <div class="desmos-display-options">
        <label><input type="checkbox" data-desmos-mark="zeros" checked> Sıfır köklər</label>
        <label><input type="checkbox" data-desmos-mark="extrema" checked> Ekstremumlar</label>
        <label><input type="checkbox" data-desmos-mark="intersections" checked> Kəsişmələr</label>
      </div>
      <div class="lab-canvas-frame desmos-canvas-frame"><canvas width="960" height="520" data-desmos-canvas aria-label="Funksiya qrafikləri, koordinat oxları və xüsusi nöqtələr"></canvas></div>
      <p class="desmos-status" data-desmos-status role="status" aria-live="polite"></p>
      <p class="desmos-error" data-desmos-error role="alert" aria-live="assertive"></p>
      <p class="desmos-help">Siçan və ya barmaqla sürüklə: müstəvini hərəkət etdir · təkər və ya ±: yaxınlaşdır/uzaqlaşdır.</p>
      <div class="lab-completion-row"><p class="lab-task-status" data-lab-status="${taskId}" role="status">Funksiya qur və qrafiki araşdır.</p>${completionButton(taskId, true)}</div>
    </article>`;
  }

  function initialize(root, markReady) {
    if (activeCleanup) activeCleanup();
    const card = root.querySelector("[data-desmos-card]");
    if (!card) return null;
    const canvas = card.querySelector("[data-desmos-canvas]");
    const context = canvas.getContext("2d");
    const list = card.querySelector("[data-desmos-expressions]");
    const error = card.querySelector("[data-desmos-error]");
    const status = card.querySelector("[data-desmos-status]");
    const values = Object.fromEntries(parameters.map((parameter) => [parameter.key, parameter.value]));
    const rows = [];
    const handlers = [];
    const view = { scale: 48, offsetX: 0, offsetY: 0, dragging: false, lastX: 0, lastY: 0 };
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--indigo").trim() || colors[0];
    const palette = [accent, ...colors.slice(1)];
    let resizeObserver = null;

    function listen(target, eventName, handler, options) {
      target.addEventListener(eventName, handler, options);
      handlers.push(() => target.removeEventListener(eventName, handler, options));
    }

    function addExpression(expression, color) {
      if (rows.length >= 8) {
        error.textContent = "Eyni vaxtda ən çox 8 funksiya göstərilə bilər.";
        return;
      }
      const row = document.createElement("div");
      row.className = "desmos-expression-row";
      row.innerHTML = `<span class="desmos-expression-swatch" aria-hidden="true"></span><label class="desmos-expression-input"><span>y =</span><input type="text" maxlength="160" spellcheck="false" autocomplete="off" placeholder="məs: a*x^2+b*x+c" aria-label="Funksiya ifadəsi"></label><label class="desmos-color-label"><span>Rəng</span><input type="color" aria-label="Funksiya rəngi"></label><button class="icon-button" type="button" data-desmos-remove aria-label="Funksiyanı sil">×</button>`;
      const expressionInput = row.querySelector("input[type=text]");
      const colorInput = row.querySelector("input[type=color]");
      expressionInput.value = expression || "";
      colorInput.value = color || palette[rows.length % palette.length];
      row.dataset.color = colorInput.value;
      const item = { row, expressionInput, colorInput, ast: null, error: "" };
      rows.push(item);
      list.append(row);
      listen(expressionInput, "input", draw);
      listen(colorInput, "input", () => {
        row.dataset.color = colorInput.value;
        row.style.setProperty("--expression-color", colorInput.value);
        draw();
      });
      listen(row.querySelector("[data-desmos-remove]"), "click", () => {
        rows.splice(rows.indexOf(item), 1);
        row.remove();
        draw();
      });
      row.style.setProperty("--expression-color", colorInput.value);
      draw();
    }

    function graphBounds(width, height) {
      const centerX = width / 2 + view.offsetX;
      const centerY = height / 2 + view.offsetY;
      return {
        centerX,
        centerY,
        x: (value) => centerX + value * view.scale,
        y: (value) => centerY - value * view.scale,
        worldX: (pixel) => (pixel - centerX) / view.scale,
        worldY: (pixel) => (centerY - pixel) / view.scale,
        xMin: (-centerX) / view.scale,
        xMax: (width - centerX) / view.scale,
        yMin: (centerY - height) / view.scale,
        yMax: centerY / view.scale
      };
    }

    function drawGrid(ctx, width, height, bounds) {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = getComputedStyle(card).getPropertyValue("--paper").trim() || "#FFFFFF";
      ctx.fillRect(0, 0, width, height);
      const step = niceStep(78 / view.scale);
      ctx.lineWidth = 1;
      ctx.font = "11px Noto Sans, sans-serif";
      ctx.textBaseline = "top";
      for (let x = Math.ceil(bounds.xMin / step) * step; x <= bounds.xMax; x += step) {
        const px = bounds.x(x);
        ctx.strokeStyle = Math.abs(x) < step / 100 ? "rgba(90, 99, 120, .5)" : "rgba(125, 137, 160, .13)";
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
        ctx.stroke();
        if (Math.abs(x) > step / 100) {
          ctx.fillStyle = "#778095";
          ctx.textAlign = "center";
          ctx.fillText(Number(x.toPrecision(3)).toString(), px, Math.max(4, Math.min(height - 18, bounds.y(0) + 5)));
        }
      }
      for (let y = Math.ceil(bounds.yMin / step) * step; y <= bounds.yMax; y += step) {
        const py = bounds.y(y);
        ctx.strokeStyle = Math.abs(y) < step / 100 ? "rgba(90, 99, 120, .5)" : "rgba(125, 137, 160, .13)";
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
        ctx.stroke();
        if (Math.abs(y) > step / 100) {
          ctx.fillStyle = "#778095";
          ctx.textAlign = "left";
          ctx.fillText(Number(y.toPrecision(3)).toString(), Math.max(4, Math.min(width - 30, bounds.x(0) + 5)), py + 2);
        }
      }
      if (bounds.y(0) >= 0 && bounds.y(0) <= height) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, bounds.y(0));
        ctx.lineTo(width, bounds.y(0));
        ctx.stroke();
      }
      if (bounds.x(0) >= 0 && bounds.x(0) <= width) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bounds.x(0), 0);
        ctx.lineTo(bounds.x(0), height);
        ctx.stroke();
      }
    }

    function sampleFunction(item, bounds, width) {
      try {
        item.ast = parse(item.expressionInput.value);
        item.error = "";
      } catch (parseError) {
        item.ast = null;
        item.error = parseError.message;
        return [];
      }
      const count = Math.min(1400, Math.max(240, Math.ceil(width * 1.2)));
      const samples = [];
      for (let index = 0; index <= count; index += 1) {
        const x = bounds.xMin + (bounds.xMax - bounds.xMin) * index / count;
        let y;
        try {
          y = evaluate(item.ast, x, values);
        } catch (evaluationError) {
          y = NaN;
        }
        samples.push({ x, y, px: bounds.x(x), py: Number.isFinite(y) ? bounds.y(y) : NaN });
      }
      return samples;
    }

    function collectRoots(samples) {
      const roots = [];
      for (let index = 1; index < samples.length; index += 1) {
        const previous = samples[index - 1];
        const current = samples[index];
        if (!Number.isFinite(previous.y) || !Number.isFinite(current.y)) continue;
        if (previous.y === 0) roots.push(previous);
        if (previous.y * current.y < 0) {
          const ratio = Math.abs(previous.y) / (Math.abs(previous.y) + Math.abs(current.y));
          roots.push({ x: previous.x + (current.x - previous.x) * ratio, y: 0 });
        }
      }
      return roots;
    }

    function collectExtrema(samples) {
      const extrema = [];
      for (let index = 1; index < samples.length - 1; index += 1) {
        const previous = samples[index - 1];
        const current = samples[index];
        const next = samples[index + 1];
        if (![previous.y, current.y, next.y].every(Number.isFinite)) continue;
        const before = current.y - previous.y;
        const after = next.y - current.y;
        if (before * after < 0 && Math.abs(before) + Math.abs(after) > 1e-6) {
          extrema.push({ ...current, kind: before > 0 ? "max" : "min" });
        }
      }
      return extrema.filter((point, index) => !index || Math.abs(point.px - extrema[index - 1].px) > 28).slice(0, 10);
    }

    function collectIntersections(sampleSets) {
      const points = [];
      for (let first = 0; first < sampleSets.length; first += 1) {
        for (let second = first + 1; second < sampleSets.length; second += 1) {
          const a = sampleSets[first];
          const b = sampleSets[second];
          for (let index = 1; index < Math.min(a.length, b.length); index += 1) {
            const previousDifference = a[index - 1].y - b[index - 1].y;
            const difference = a[index].y - b[index].y;
            if (!Number.isFinite(previousDifference) || !Number.isFinite(difference) || previousDifference * difference > 0) continue;
            const span = Math.abs(previousDifference) + Math.abs(difference);
            if (span < 1e-9) continue;
            const ratio = Math.abs(previousDifference) / span;
            const x = a[index - 1].x + (a[index].x - a[index - 1].x) * ratio;
            const y = a[index - 1].y + (a[index].y - a[index - 1].y) * ratio;
            if (Number.isFinite(y)) points.push({ x, y });
          }
        }
      }
      return points.filter((point, index) => !points.slice(0, index).some((other) => Math.hypot(point.x - other.x, point.y - other.y) < 0.1)).slice(0, 16);
    }

    function drawCurve(ctx, samples, color, height) {
      ctx.beginPath();
      let started = false;
      let previousY = null;
      for (const point of samples) {
        if (!Number.isFinite(point.y) || !Number.isFinite(point.py) || Math.abs(point.y) > 1e5 || previousY !== null && Math.abs(point.py - previousY) > height * 1.5) {
          started = false;
          previousY = null;
          continue;
        }
        if (!started) {
          ctx.moveTo(point.px, point.py);
          started = true;
        } else {
          ctx.lineTo(point.px, point.py);
        }
        previousY = point.py;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.8;
      ctx.lineJoin = "round";
      ctx.stroke();
    }

    function drawMarker(ctx, bounds, point, color, label) {
      const x = bounds.x(point.x);
      const y = bounds.y(point.y);
      if (x < 0 || x > canvas.clientWidth || y < 0 || y > canvas.clientHeight) return;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "700 10px Noto Sans, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillStyle = color;
      ctx.fillText(label, x + 7, y - 4);
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const ratio = Math.max(1, window.devicePixelRatio || 1);
      const pixelWidth = Math.round(rect.width * ratio);
      const pixelHeight = Math.round(rect.height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const width = rect.width;
      const height = rect.height;
      const bounds = graphBounds(width, height);
      drawGrid(context, width, height, bounds);
      error.textContent = "";
      const validItems = [];
      const sampleSets = [];
      rows.forEach((item, index) => {
        const samples = sampleFunction(item, bounds, width);
        if (!item.ast) {
          item.expressionInput.setAttribute("aria-invalid", "true");
          error.textContent = item.error;
          return;
        }
        item.expressionInput.removeAttribute("aria-invalid");
        validItems.push(item);
        sampleSets.push(samples);
        drawCurve(context, samples, item.colorInput.value, height);
        if (card.querySelector('[data-desmos-mark="zeros"]').checked) {
          collectRoots(samples).forEach((point) => drawMarker(context, bounds, point, item.colorInput.value, `0₍${index + 1}₎`));
        }
        if (card.querySelector('[data-desmos-mark="extrema"]').checked) {
          collectExtrema(samples).forEach((point) => drawMarker(context, bounds, point, item.colorInput.value, point.kind));
        }
      });
      if (card.querySelector('[data-desmos-mark="intersections"]').checked && sampleSets.length > 1) {
        collectIntersections(sampleSets).forEach((point) => drawMarker(context, bounds, point, "#E14E84", "∩"));
      }
      status.textContent = rows.length ? `${validItems.length}/${rows.length} funksiya · ${rows.length > 1 ? "kəsişmə nöqtələri" : "sıfır və ekstremum nöqtələri"} göstərilir.` : "Qrafik sahəsi təmizləndi. Yeni funksiya əlavə edə bilərsən.";
    }

    parameters.forEach((parameter) => {
      const slider = card.querySelector(`[data-desmos-parameter="${parameter.key}"]`);
      const output = card.querySelector(`[data-desmos-value="${parameter.key}"]`);
      listen(slider, "input", () => {
        values[parameter.key] = Number(slider.value);
        output.textContent = values[parameter.key].toFixed(1);
        draw();
        markReady(taskId, `${parameter.label} parametrinin qiyməti dəyişdirildi.`);
      });
    });
    card.querySelectorAll("[data-desmos-mark]").forEach((checkbox) => listen(checkbox, "change", draw));
    listen(card.querySelector('[data-desmos-action="add"]'), "click", () => addExpression(""));
    listen(card.querySelector('[data-desmos-action="clear"]'), "click", () => {
      rows.splice(0).forEach((item) => item.row.remove());
      error.textContent = "";
      draw();
    });
    listen(card.querySelector('[data-desmos-action="reset-view"]'), "click", () => {
      view.scale = 48;
      view.offsetX = 0;
      view.offsetY = 0;
      draw();
    });
    listen(card.querySelector('[data-desmos-action="zoom-in"]'), "click", () => {
      view.scale = Math.min(240, view.scale * 1.25);
      draw();
    });
    listen(card.querySelector('[data-desmos-action="zoom-out"]'), "click", () => {
      view.scale = Math.max(8, view.scale / 1.25);
      draw();
    });
    listen(canvas, "pointerdown", (event) => {
      view.dragging = true;
      view.lastX = event.clientX;
      view.lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.add("is-panning");
    });
    listen(canvas, "pointermove", (event) => {
      if (!view.dragging) return;
      view.offsetX += event.clientX - view.lastX;
      view.offsetY += event.clientY - view.lastY;
      view.lastX = event.clientX;
      view.lastY = event.clientY;
      draw();
    });
    const stopPan = () => {
      view.dragging = false;
      canvas.classList.remove("is-panning");
    };
    listen(canvas, "pointerup", stopPan);
    listen(canvas, "pointercancel", stopPan);
    listen(canvas, "lostpointercapture", stopPan);
    listen(canvas, "wheel", (event) => {
      event.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      const before = graphBounds(rect.width, rect.height);
      const worldX = before.worldX(px);
      const worldY = before.worldY(py);
      view.scale = Math.max(8, Math.min(240, view.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12)));
      view.offsetX = px - rect.width / 2 - worldX * view.scale;
      view.offsetY = py - rect.height / 2 + worldY * view.scale;
      draw();
    }, { passive: false });
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(draw);
      resizeObserver.observe(canvas);
    } else {
      listen(window, "resize", draw);
    }
    addExpression("a*x^2+b*x+c", palette[0]);
    addExpression("k*sin(m*x+n)", palette[1]);
    draw();
    activeCleanup = () => {
      handlers.forEach((remove) => remove());
      if (resizeObserver) resizeObserver.disconnect();
      activeCleanup = null;
    };
    return activeCleanup;
  }

  window.STUDYHUB_OFFLINE_DESMOS = { render, initialize };
})();
