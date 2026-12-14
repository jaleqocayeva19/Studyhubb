(() => {
  const guestKey = "studyhub-guest-subscription";
  const usageKey = "studyhub-daily-usage";
  const dailyLimits = { mentor: 5, labs: 10 };
  const validPlans = ["free", "pro", "premium"];

  function getUser() {
    return window.STUDYHUB_AUTH && window.STUDYHUB_AUTH.getUser();
  }

  function readGuestSubscription() {
    try {
      const saved = JSON.parse(localStorage.getItem(guestKey) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      console.error("Qonaq abunəliyini oxumaq mümkün olmadı.", error);
      return {};
    }
  }

  function getSubscription(user) {
    const account = user || getUser();
    const saved = account || readGuestSubscription();
    const plan = validPlans.includes(saved.subscriptionPlan) ? saved.subscriptionPlan : "free";
    const expiresAt = typeof saved.subscriptionExpiresAt === "string" ? saved.subscriptionExpiresAt : "";
    const expiresTimestamp = Date.parse(expiresAt);
    const active = plan !== "free" && saved.subscriptionStatus === "active" &&
      Number.isFinite(expiresTimestamp) && expiresTimestamp > Date.now();
    return {
      plan: active ? plan : "free",
      storedPlan: plan,
      expiresAt,
      expired: plan !== "free" && saved.subscriptionStatus === "active" &&
        Number.isFinite(expiresTimestamp) && expiresTimestamp <= Date.now()
    };
  }

  function getUsage(account) {
    const user = account || getUser();
    const userKey = user ? user.id : "guest";
    const today = new Date();
    const date = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
    let usage = {};
    try {
      const saved = JSON.parse(localStorage.getItem(usageKey) || "{}");
      if (saved && saved.date === date && saved.userKey === userKey && saved.counts && typeof saved.counts === "object") {
        usage = saved.counts;
      }
    } catch (error) {
      console.error("Gündəlik istifadə limitlərini oxumaq mümkün olmadı.", error);
      document.dispatchEvent(new CustomEvent("studyhub:subscription-storage-error", {
        detail: { message: "Gündəlik limit məlumatlarını oxumaq mümkün olmadı." }
      }));
    }
    return { date, userKey, counts: { mentor: Number(usage.mentor) || 0, labs: Number(usage.labs) || 0 } };
  }

  function getSnapshot(user) {
    const account = user || getUser();
    const subscription = getSubscription(account);
    const usage = getUsage(account);
    return {
      ...subscription,
      usage: usage.counts,
      limits: { ...dailyLimits }
    };
  }

  function canUse(feature, user) {
    const plan = getSubscription(user).plan;
    if (feature === "contact") return plan === "pro" || plan === "premium";
    if (feature === "publish") return plan === "premium";
    return true;
  }

  function consume(feature) {
    const plan = getSubscription().plan;
    if (plan !== "free") return { allowed: true, remaining: null };
    const limit = dailyLimits[feature];
    if (!limit) return { allowed: true, remaining: null };
    const usage = getUsage();
    if (usage.counts[feature] >= limit) return { allowed: false, remaining: 0 };
    usage.counts[feature] += 1;
    try {
      localStorage.setItem(usageKey, JSON.stringify(usage));
    } catch (error) {
      console.error("Gündəlik istifadə limitini yadda saxlamaq mümkün olmadı.", error);
      document.dispatchEvent(new CustomEvent("studyhub:subscription-storage-error", {
        detail: { message: "Gündəlik limit məlumatını yadda saxlamaq mümkün olmadı. Əməliyyat dayandırıldı." }
      }));
      return { allowed: false, remaining: null };
    }
    return { allowed: true, remaining: limit - usage.counts[feature] };
  }

  function activate(plan) {
    if (plan !== "pro" && plan !== "premium") return { ok: false, message: "Abunəlik planını seç." };
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const user = getUser();
    if (user) {
      const result = window.STUDYHUB_AUTH.updateCurrentUser({
        subscriptionPlan: plan,
        subscriptionStatus: "active",
        subscriptionExpiresAt: expiresAt
      });
      return result.ok ? { ok: true, expiresAt } : result;
    }
    try {
      localStorage.setItem(guestKey, JSON.stringify({
        subscriptionPlan: plan,
        subscriptionStatus: "active",
        subscriptionExpiresAt: expiresAt
      }));
      document.dispatchEvent(new CustomEvent("studyhub:subscription-updated"));
      return { ok: true, expiresAt };
    } catch (error) {
      console.error("Abunəliyi yadda saxlamaq mümkün olmadı.", error);
      return { ok: false, message: "Abunəliyi bu brauzerdə yadda saxlamaq mümkün olmadı." };
    }
  }

  function cancel() {
    const user = getUser();
    if (user) {
      return window.STUDYHUB_AUTH.updateCurrentUser({
        subscriptionPlan: "free",
        subscriptionStatus: "active",
        subscriptionExpiresAt: ""
      });
    }
    try {
      localStorage.removeItem(guestKey);
      document.dispatchEvent(new CustomEvent("studyhub:subscription-updated"));
      return { ok: true, message: "Pulsuz plana qayıdıldı." };
    } catch (error) {
      console.error("Abunəliyi ləğv etmək mümkün olmadı.", error);
      return { ok: false, message: "Abunəliyi bu brauzerdə ləğv etmək mümkün olmadı." };
    }
  }

  function require(feature, minimumPlan) {
    document.dispatchEvent(new CustomEvent("studyhub:subscription-required", {
      detail: { feature, minimumPlan: minimumPlan || (feature === "publish" ? "premium" : "pro") }
    }));
  }

  window.STUDYHUB_SUBSCRIPTIONS = { getSnapshot, canUse, consume, activate, cancel, require };
})();
