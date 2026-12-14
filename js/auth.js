(() => {
  const usersKey = "studyhub-users";
  const sessionKey = "studyhub-session";
  const guestKey = "studyhub-guest";
  const backdrop = document.getElementById("auth-modal-backdrop");
  const closeButton = document.getElementById("auth-modal-close");
  const registerForm = document.getElementById("auth-register-form");
  const loginForm = document.getElementById("auth-login-form");
  const status = document.getElementById("auth-status");
  const accountButton = document.getElementById("account-button");
  const logoutButton = document.getElementById("logout-button");
  const guestButton = document.getElementById("guest-button");
  const roleSelect = document.getElementById("auth-register-role");
  const studentFields = document.querySelector("[data-register-student-fields]");
  let supabaseClient = null;
  let supabaseAuthInitialized = false;
  let users = [];
  let currentUserId = "";
  let guestChosen = false;
  let requiredAtFirstVisit = false;
  let busy = false;

  function bytesToHex(bytes) {
    return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function isHttpUrl(value) {
    return typeof value === "string" && /^https?:\/\/[^\s]+$/i.test(value);
  }

  function normalizeTeacherStatus(value) {
    if (value === "Məktəb müəllimi") return "Orta məktəb müəllimi";
    return ["Tələbə-müəllim", "Orta məktəb müəllimi", "Repetitor"].includes(value) ? value : "";
  }

  function toSupabaseMetadata(user) {
    const fullName = String(user.name || "").trim();
    const nameParts = fullName.split(/\s+/);
    const metadata = {
      fullName,
      firstName: user.firstName || nameParts[0] || "",
      lastName: user.lastName || nameParts.slice(1).join(" "),
      username: user.username || "",
      role: user.role === "teacher" ? "teacher" : "student",
      school: user.schoolName || "",
      subscriptionPlan: user.subscriptionPlan === "premium" || user.subscriptionPlan === "pro" ? user.subscriptionPlan : "free",
      subscriptionStatus: user.subscriptionStatus === "active" ? "active" : "inactive",
      subscriptionExpiresAt: typeof user.subscriptionExpiresAt === "string" ? user.subscriptionExpiresAt : "",
      featuredBadges: Array.isArray(user.featuredBadges) ? user.featuredBadges.filter((badge) => typeof badge === "string").slice(0, 3) : []
    };
    if (metadata.role === "student") {
      metadata.grade = String(user.grade || "");
    } else {
      metadata.status = normalizeTeacherStatus(user.teacherStatus);
      metadata.subject = Array.isArray(user.subjects) ? user.subjects.join(", ") : "";
      metadata.subjects = Array.isArray(user.subjects) ? user.subjects : [];
      metadata.experience = Number(user.experienceYears) || 0;
      metadata.price = Number(user.price) || 0;
      metadata.format = user.format || "";
      metadata.bio = user.bio || "";
      metadata.portfolioUrl = user.portfolioUrl || "";
      metadata.credentials = Array.isArray(user.credentials) ? user.credentials : [];
      metadata.portfolio = Array.isArray(user.portfolio) ? user.portfolio : [];
    }
    return metadata;
  }

  function mapSupabaseUser(authUser, existing, credentials) {
    const metadata = authUser.user_metadata && typeof authUser.user_metadata === "object"
      ? authUser.user_metadata
      : {};
    const email = String(authUser.email || (existing && existing.email) || "").toLowerCase();
    const fullName = String(metadata.fullName || (existing && existing.name) || email.split("@")[0]).trim();
    const nameParts = fullName.split(/\s+/);
    const role = metadata.role === "teacher" ? "teacher" : "student";
    const subjectValue = typeof metadata.subject === "string" ? metadata.subject : "";
    const subjects = Array.isArray(metadata.subjects)
      ? metadata.subjects.filter((subject) => typeof subject === "string").slice(0, 12)
      : (subjectValue || (existing && Array.isArray(existing.subjects) ? existing.subjects.join(", ") : ""))
        .split(",").map((subject) => subject.trim()).filter(Boolean).slice(0, 12);
    const experience = Number(metadata.experience !== undefined ? metadata.experience : metadata.experienceYears);
    const price = Number(metadata.price);
    return {
      ...(existing || {}),
      id: authUser.id,
      firstName: String(metadata.firstName || nameParts[0] || ""),
      lastName: String(metadata.lastName || nameParts.slice(1).join(" ")),
      name: fullName,
      username: String(metadata.username || (existing && existing.username) || email.split("@")[0] || "student"),
      email,
      role,
      grade: role === "student" ? String(metadata.grade || (existing && existing.grade) || "") : "10",
      schoolName: String(metadata.school || metadata.schoolName || (existing && existing.schoolName) || ""),
      subscriptionPlan: metadata.subscriptionPlan === "premium" || metadata.subscriptionPlan === "pro" ? metadata.subscriptionPlan : "free",
      subscriptionStatus: metadata.subscriptionStatus === "active" ? "active" : "inactive",
      subscriptionExpiresAt: typeof metadata.subscriptionExpiresAt === "string" ? metadata.subscriptionExpiresAt : "",
      featuredBadges: Array.isArray(metadata.featuredBadges)
        ? metadata.featuredBadges.filter((badge) => typeof badge === "string").slice(0, 3)
        : (existing && Array.isArray(existing.featuredBadges) ? existing.featuredBadges.slice(0, 3) : []),
      teamName: String(metadata.teamName || (existing && existing.teamName) || "Ümumi komanda"),
      teacherStatus: role === "teacher" ? normalizeTeacherStatus(metadata.status || metadata.teacherStatus || (existing && existing.teacherStatus)) : "",
      subjects: role === "teacher" ? subjects : [],
      experienceYears: role === "teacher" && Number.isFinite(experience) ? experience : 0,
      price: role === "teacher" && Number.isFinite(price) ? price : 0,
      pricePeriod: "dərs",
      format: role === "teacher" && ["Onlayn", "Əyani", "Hər ikisi"].includes(metadata.format) ? metadata.format : "",
      bio: role === "teacher" && typeof metadata.bio === "string" ? metadata.bio : "",
      portfolioUrl: role === "teacher" && isHttpUrl(metadata.portfolioUrl) ? metadata.portfolioUrl : "",
      credentials: role === "teacher" && Array.isArray(metadata.credentials)
        ? metadata.credentials.filter((item) => typeof item === "string").slice(0, 20)
        : (existing && Array.isArray(existing.credentials) ? existing.credentials : []),
      portfolio: role === "teacher" && Array.isArray(metadata.portfolio)
        ? metadata.portfolio.filter((item) => item && isHttpUrl(item.url) && typeof item.description === "string")
          .slice(0, 20).map((item) => ({ url: item.url, description: item.description }))
        : (existing && Array.isArray(existing.portfolio) ? existing.portfolio : []),
      authProvider: "supabase",
      ...(credentials || {})
    };
  }

  async function cacheSupabaseUser(authUser, password) {
    const existing = users.find((user) => user.id === authUser.id || user.email === String(authUser.email || "").toLowerCase());
    const credentialFields = {};
    if (typeof password === "string" && password) {
      const salt = randomBytes(16);
      credentialFields.salt = bytesToHex(salt);
      credentialFields.passwordHash = await hashPassword(password, salt);
    }
    const user = mapSupabaseUser(authUser, existing, credentialFields);
    const nextUsers = users.filter((item) => item.id !== user.id && item.email !== user.email).concat(user);
    if (!saveAccounts(nextUsers)) users = nextUsers;
    return user;
  }

  function isSupabaseUnavailable(error) {
    if (navigator.onLine === false) return true;
    const statusCode = Number(error && (error.status || error.statusCode));
    if (statusCode === 429 || statusCode >= 500) return true;
    return !Number.isFinite(statusCode) || statusCode === 0 ||
      Boolean(error && (error.name === "AuthRetryableFetchError" || /network|fetch|timeout|offline/i.test(error.message || "")));
  }

  function dispatchCloudSyncStatus(detail) {
    document.dispatchEvent(new CustomEvent("studyhub:cloud-sync-status", { detail }));
  }

  function syncUserMetadata(user) {
    if (!supabaseClient || !user || user.authProvider !== "supabase") return;
    if (navigator.onLine === false) {
      window.setTimeout(() => {
        dispatchCloudSyncStatus({ ok: false, message: "Profil yerli yadda saxlanıldı; internet bərpa olunanda Supabase ilə sinxronlaşacaq." });
      }, 0);
      return;
    }
    supabaseClient.auth.updateUser({ data: toSupabaseMetadata(user) }).then(({ error }) => {
      if (error) throw error;
      const current = users.find((item) => item.id === user.id);
      if (current) {
        current.cloudSyncPending = false;
        saveAccounts(users);
      }
      dispatchCloudSyncStatus({ ok: true, message: "Profil Supabase ilə sinxronlaşdırıldı." });
    }).catch((error) => {
      const current = users.find((item) => item.id === user.id);
      if (current) {
        current.cloudSyncPending = true;
        saveAccounts(users);
      }
      console.error("Profil Supabase ilə sinxronlaşdırıla bilmədi.", error);
      dispatchCloudSyncStatus({ ok: false, message: "Profil yerli yadda saxlanıldı; Supabase ilə sinxronizasiya alınmadı." });
    });
  }

  function randomBytes(length) {
    if (!window.crypto || !window.crypto.getRandomValues) throw new Error("Təhlükəsiz təsadüfi dəyər yaratmaq mümkün deyil.");
    const bytes = new Uint8Array(length);
    window.crypto.getRandomValues(bytes);
    return bytes;
  }

  async function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) throw new Error("Hesab yaratmaq üçün HTTPS və ya localhost tələb olunur.");
    const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const hash = await window.crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, key, 256);
    return bytesToHex(hash);
  }

  function readUsers() {
    try {
      const saved = JSON.parse(localStorage.getItem(usersKey) || "[]");
      users = Array.isArray(saved) ? saved.filter((user) =>
        user && typeof user.id === "string" && typeof user.username === "string" &&
        typeof user.email === "string" && typeof user.name === "string" &&
        ((typeof user.salt === "string" && typeof user.passwordHash === "string") || user.authProvider === "supabase")
      ).map((user) => ({ role: "student", authProvider: "local", ...user })) : [];
      currentUserId = localStorage.getItem(sessionKey) || "";
      guestChosen = localStorage.getItem(guestKey) === "true";
    } catch (error) {
      console.error("Hesab məlumatlarını oxumaq mümkün olmadı.", error);
      users = [];
      currentUserId = "";
      guestChosen = false;
      setStatus("Hesab məlumatlarını oxumaq mümkün olmadı. Qonaq kimi davam edə bilərsən.", true);
    }
  }

  function getCurrentRecord() {
    return users.find((user) => user.id === currentUserId) || null;
  }

  function getUser() {
    const user = getCurrentRecord();
    if (!user) return null;
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      name: user.name,
      username: user.username,
      email: user.email,
      grade: user.grade,
      schoolName: user.schoolName,
      teamName: user.teamName || "Ümumi komanda",
      subscriptionPlan: user.subscriptionPlan === "premium" || user.subscriptionPlan === "pro" ? user.subscriptionPlan : "free",
      subscriptionStatus: user.subscriptionStatus === "active" ? "active" : "inactive",
      subscriptionExpiresAt: typeof user.subscriptionExpiresAt === "string" ? user.subscriptionExpiresAt : "",
      featuredBadges: Array.isArray(user.featuredBadges) ? user.featuredBadges.filter((badge) => typeof badge === "string").slice(0, 3) : [],
      role: user.role === "teacher" ? "teacher" : "student",
      teacherStatus: normalizeTeacherStatus(user.teacherStatus),
      subjects: Array.isArray(user.subjects) ? user.subjects.filter((subject) => typeof subject === "string").slice(0, 12) : [],
      experienceYears: Number.isFinite(user.experienceYears) ? user.experienceYears : 0,
      price: Number.isFinite(user.price) ? user.price : 0,
      pricePeriod: "dərs",
      format: ["Onlayn", "Əyani", "Hər ikisi"].includes(user.format) ? user.format : "",
      bio: typeof user.bio === "string" ? user.bio : "",
      portfolioUrl: isHttpUrl(user.portfolioUrl) ? user.portfolioUrl : "",
      credentials: Array.isArray(user.credentials) ? user.credentials.filter((item) => typeof item === "string").slice(0, 20) : [],
      portfolio: Array.isArray(user.portfolio) ? user.portfolio.filter((item) =>
        item && isHttpUrl(item.url) && typeof item.description === "string"
      ).slice(0, 20).map((item) => ({ url: item.url, description: item.description })) : []
    };
  }

  function getTeachers() {
    return users.filter((user) => user.role === "teacher").map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      subscriptionPlan: user.subscriptionPlan === "premium" || user.subscriptionPlan === "pro" ? user.subscriptionPlan : "free",
      subscriptionStatus: user.subscriptionStatus === "active" ? "active" : "inactive",
      subscriptionExpiresAt: typeof user.subscriptionExpiresAt === "string" ? user.subscriptionExpiresAt : "",
      teacherStatus: normalizeTeacherStatus(user.teacherStatus),
      subjects: Array.isArray(user.subjects) ? user.subjects.filter((subject) => typeof subject === "string").slice(0, 12) : [],
      experienceYears: Number.isFinite(user.experienceYears) ? user.experienceYears : 0,
      price: Number.isFinite(user.price) ? user.price : 0,
      pricePeriod: "dərs",
      format: ["Onlayn", "Əyani", "Hər ikisi"].includes(user.format) ? user.format : "",
      bio: typeof user.bio === "string" ? user.bio : "",
      portfolioUrl: isHttpUrl(user.portfolioUrl) ? user.portfolioUrl : "",
      credentials: Array.isArray(user.credentials) ? user.credentials.filter((item) => typeof item === "string").slice(0, 20) : [],
      portfolio: Array.isArray(user.portfolio) ? user.portfolio.filter((item) =>
        item && isHttpUrl(item.url) && typeof item.description === "string"
      ).slice(0, 20).map((item) => ({ url: item.url, description: item.description })) : []
    }));
  }

  function getSubscriptionStatus(userId) {
    const user = users.find((item) => item.id === userId);
    if (!user) return null;
    return {
      role: user.role === "teacher" ? "teacher" : "student",
      plan: user.subscriptionPlan === "premium" || user.subscriptionPlan === "pro" ? user.subscriptionPlan : "free",
      status: user.subscriptionStatus === "active" ? "active" : "inactive",
      expiresAt: typeof user.subscriptionExpiresAt === "string" ? user.subscriptionExpiresAt : "",
      active: user.subscriptionStatus === "active" && Number.isFinite(Date.parse(user.subscriptionExpiresAt)) &&
        Date.parse(user.subscriptionExpiresAt) > Date.now()
    };
  }

  function setStatus(message, isError) {
    status.textContent = message;
    status.setAttribute("role", isError ? "alert" : "status");
  }

  function renderHeader() {
    const user = getUser();
    const compact = window.matchMedia("(max-width: 580px)").matches;
    accountButton.querySelector("[data-auth-label]").textContent = compact ? "Hesab" : user ? user.name.trim().split(/\s+/)[0] : "Giriş / Hesab";
    accountButton.setAttribute("aria-label", user ? `Hesab: ${user.name}` : "Giriş və ya hesab yarat");
    logoutButton.hidden = !user;
    guestButton.hidden = Boolean(user);
    if (closeButton) closeButton.hidden = requiredAtFirstVisit && !user && !guestChosen;
  }

  function setMode(mode) {
    const registerMode = mode !== "login";
    registerForm.hidden = !registerMode;
    loginForm.hidden = registerMode;
    document.getElementById("auth-register-tab").setAttribute("aria-selected", String(registerMode));
    document.getElementById("auth-login-tab").setAttribute("aria-selected", String(!registerMode));
    if (!status.textContent) setStatus("", false);
  }

  function openModal(mode, required) {
    requiredAtFirstVisit = Boolean(required);
    backdrop.hidden = false;
    document.body.classList.add("auth-modal-open");
    setMode(mode);
    renderHeader();
    const target = mode === "login"
      ? loginForm.querySelector("input")
      : registerForm.querySelector("input");
    target.focus();
  }

  function closeModal() {
    if (requiredAtFirstVisit && !getUser() && !guestChosen) return;
    backdrop.hidden = true;
    document.body.classList.remove("auth-modal-open");
    requiredAtFirstVisit = false;
  }

  function notifyAuthChange() {
    renderHeader();
    document.dispatchEvent(new CustomEvent("studyhub:auth-updated", { detail: { user: getUser() } }));
  }

  function saveAccounts(nextUsers) {
    const previousUsers = users;
    users = nextUsers;
    try {
      localStorage.setItem(usersKey, JSON.stringify(users));
      return true;
    } catch (error) {
      users = previousUsers;
      console.error("Hesab məlumatlarını yadda saxlamaq mümkün olmadı.", error);
      setStatus("Hesab məlumatlarını bu brauzerdə saxlamaq mümkün olmadı.", true);
      return false;
    }
  }

  function setCurrentUser(user) {
    currentUserId = user.id;
    guestChosen = false;
    requiredAtFirstVisit = false;
    try {
      localStorage.setItem(sessionKey, user.id);
      localStorage.removeItem(guestKey);
    } catch (error) {
      console.error("Hesab sessiyasını bu brauzerdə saxlamaq mümkün olmadı.", error);
      setStatus("Hesab açıqdır, amma sessiyanı bu brauzerdə saxlamaq mümkün olmadı.", true);
    }
    notifyAuthChange();
  }

  function completeAuthentication(message) {
    setStatus(message, false);
    window.setTimeout(closeModal, 500);
  }

  async function signUpWithSupabase(user, password) {
    const { data, error } = await supabaseClient.auth.signUp({
      email: user.email,
      password,
      options: { data: toSupabaseMetadata(user) }
    });
    if (error) throw error;
    if (!data || !data.user) throw new Error("Supabase qeydiyyat üçün istifadəçi qaytarmadı.");
    if (!data.session) {
      const cloudUser = mapSupabaseUser(data.user, null, {});
      const nextUsers = users.filter((item) => item.email !== cloudUser.email).concat(cloudUser);
      if (!saveAccounts(nextUsers)) return { confirmed: false, error: new Error("Cloud profil yaradıldı, amma yerli profil keşini saxlamaq mümkün olmadı.") };
      return { confirmed: false };
    }
    const cloudUser = await cacheSupabaseUser(data.user, password);
    setCurrentUser(cloudUser);
    return { confirmed: true };
  }

  async function register(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const firstName = String(values.firstName || "").trim();
    const lastName = String(values.lastName || "").trim();
    const role = values.role === "teacher" ? "teacher" : "student";
    const email = String(values.email || "").trim().toLowerCase();
    const password = String(values.password || "");
    const grade = String(values.grade || "");
    let username = email.split("@")[0].replace(/[^A-Za-z0-9._-]/g, "").slice(0, 24) || "student";
    let suffix = 2;
    const baseUsername = username;
    while (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
      const ending = String(suffix);
      username = `${baseUsername.slice(0, 30 - ending.length)}${ending}`;
      suffix += 1;
    }
    if (!firstName || !lastName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      setStatus("Adı, soyadı, düzgün email və ən azı 8 simvolluq şifrəni daxil et.", true);
      return;
    }
    if (role === "student" && !/^(?:[1-9]|10|11)$/.test(grade)) {
      setStatus("Şagird hesabı üçün 1–11-ci siniflərdən birini seç.", true);
      return;
    }
    if (users.some((user) => user.email === email)) {
      setStatus("Bu email artıq qeydiyyatdan keçib.", true);
      return;
    }
    try {
      const salt = randomBytes(16);
      const passwordHash = await hashPassword(password, salt);
      const id = bytesToHex(randomBytes(16));
      const user = {
        id,
        firstName,
        lastName,
        name: `${firstName} ${lastName}`,
        username,
        email,
        role,
        grade: role === "student" ? grade : "10",
        subscriptionPlan: "free",
        subscriptionStatus: "active",
        featuredBadges: [],
        schoolName: "",
        teamName: role === "student" ? "Ümumi komanda" : "",
        ...(role === "teacher" ? {
          teacherStatus: "",
          subjects: [],
          experienceYears: 0,
          price: 0,
          pricePeriod: "dərs",
          format: "",
          bio: "",
          portfolioUrl: "",
          credentials: [],
          portfolio: []
        } : {}),
        salt: bytesToHex(salt),
        passwordHash,
        authProvider: "local"
      };
      if (supabaseClient && navigator.onLine !== false) {
        try {
          const result = await signUpWithSupabase(user, password);
          if (!result.confirmed) {
            setStatus(result.error
              ? "Hesab yaradıldı, email təsdiqini yoxla. Yerli profil keşində xəta baş verdi."
              : "Hesab yaradıldı. Davam etmək üçün email ünvanını təsdiqlə, sonra daxil ol.", Boolean(result.error));
            if (result.error) console.error("Supabase profil keşini saxlamaq mümkün olmadı.", result.error);
            return;
          }
          completeAuthentication("Supabase hesabı yaradıldı. Xoş gəlmisən!");
          return;
        } catch (error) {
          if (!isSupabaseUnavailable(error)) {
            console.error("Supabase qeydiyyatı tamamlanmadı.", error);
            setStatus(error.message || "Supabase qeydiyyatı tamamlanmadı.", true);
            return;
          }
          console.error("Supabase əlçatan deyil; yerli qeydiyyat davam edir.", error);
        }
      }
      if (!saveAccounts([...users, user])) return;
      try {
        localStorage.setItem(sessionKey, id);
        localStorage.removeItem(guestKey);
      } catch (error) {
        users = users.filter((item) => item.id !== id);
        saveAccounts(users);
        console.error("Yerli sessiyanı saxlamaq mümkün olmadı.", error);
        setStatus("Hesab yaradıldı, amma bu brauzerdə sessiyanı saxlamaq mümkün olmadı.", true);
        return;
      }
      currentUserId = id;
      guestChosen = false;
      requiredAtFirstVisit = false;
      setStatus(!supabaseClient
        ? "Supabase xidməti əlçatan deyil; hesab bu brauzerdə yaradıldı."
        : navigator.onLine === false
          ? "Hesab oflayn rejimdə bu brauzerdə yaradıldı."
          : "Supabase əlçatan olmadığından hesab bu brauzerdə yaradıldı.", false);
      notifyAuthChange();
      window.setTimeout(closeModal, 500);
    } catch (error) {
      console.error("Qeydiyyat tamamlana bilmədi.", error);
      setStatus(error.message || "Qeydiyyat tamamlana bilmədi.", true);
    }
  }

  function hexToBytes(value) {
    if (!/^(?:[0-9a-f]{2})+$/i.test(value)) throw new Error("Hesab məlumatları düzgün deyil.");
    return new Uint8Array(value.match(/.{2}/g).map((part) => parseInt(part, 16)));
  }

  async function login(form) {
    const values = Object.fromEntries(new FormData(form).entries());
    const identity = String(values.identity || "").trim().toLowerCase();
    const password = String(values.password || "");
    const user = users.find((item) => item.email.toLowerCase() === identity || item.username.toLowerCase() === identity);
    let localLoginMessage = supabaseClient
      ? "Supabase əlçatan deyil; yerli hesabla daxil oldun."
      : "Yerli hesaba uğurla daxil oldun.";
    if (supabaseClient && navigator.onLine !== false) {
      const email = user ? user.email : identity;
      try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (!data || !data.user || !data.session) {
          setStatus("Girişi tamamlamaq üçün email ünvanını təsdiqlə.", true);
          return;
        }
        const cloudUser = await cacheSupabaseUser(data.user, password);
        setCurrentUser(cloudUser);
        completeAuthentication("Supabase hesabına uğurla daxil oldun.");
        return;
      } catch (error) {
        const cloudUnavailable = isSupabaseUnavailable(error);
        if (!cloudUnavailable && !(user && user.authProvider !== "supabase")) {
          console.error("Supabase girişi uğursuz oldu.", error);
          setStatus(error.message || "Supabase girişi uğursuz oldu.", true);
          return;
        }
        if (!cloudUnavailable) {
          localLoginMessage = "Bu hesab Supabase-də yoxdur; yerli hesabla daxil oldun.";
          console.warn("Cloud hesabı tapılmadı; yerli hesab yoxlanılır.", error);
        } else {
          console.error("Supabase əlçatan deyil; yerli giriş yoxlanılır.", error);
        }
      }
    }
    if (!user) {
      setStatus("Bu email və ya istifadəçi adı ilə bu brauzerdə yerli hesab tapılmadı.", true);
      return;
    }
    if (typeof user.salt !== "string" || typeof user.passwordHash !== "string") {
      setStatus("Oflayn giriş üçün bu cihazda əvvəlcə onlayn daxil ol.", true);
      return;
    }
    try {
      const suppliedHash = await hashPassword(password, hexToBytes(user.salt));
      if (suppliedHash !== user.passwordHash) {
        setStatus("Şifrə düzgün deyil.", true);
        return;
      }
      try {
        localStorage.setItem(sessionKey, user.id);
        localStorage.removeItem(guestKey);
      } catch (error) {
        console.error("Yerli giriş sessiyasını saxlamaq mümkün olmadı.", error);
        setStatus("Girişi yadda saxlamaq mümkün olmadı.", true);
        return;
      }
      currentUserId = user.id;
      guestChosen = false;
      requiredAtFirstVisit = false;
      setStatus(localLoginMessage, false);
      notifyAuthChange();
      window.setTimeout(closeModal, 500);
    } catch (error) {
      console.error("Giriş yoxlanıla bilmədi.", error);
      setStatus(error.message || "Giriş yoxlanıla bilmədi.", true);
    }
  }

  function continueAsGuest() {
    try {
      localStorage.setItem(guestKey, "true");
    } catch (error) {
      console.error("Qonaq seçimini yadda saxlamaq mümkün olmadı.", error);
      setStatus("Qonaq seçimi bu brauzerdə yadda saxlanmadı.", true);
    }
    guestChosen = true;
    requiredAtFirstVisit = false;
    closeModal();
    notifyAuthChange();
  }

  function signOut() {
    const current = getCurrentRecord();
    try {
      localStorage.removeItem(sessionKey);
      localStorage.setItem(guestKey, "true");
    } catch (error) {
      console.error("Hesabdan çıxmaq mümkün olmadı.", error);
      openModal("login", false);
      setStatus("Hesabdan çıxmaq mümkün olmadı.", true);
      return;
    }
    currentUserId = "";
    guestChosen = true;
    notifyAuthChange();
    if (supabaseClient && current && current.authProvider === "supabase") {
      supabaseClient.auth.signOut({ scope: "local" }).then(({ error }) => {
        if (error) {
          console.error("Supabase sessiyasını bağlamaq mümkün olmadı.", error);
          dispatchCloudSyncStatus({ ok: false, message: "Yerli hesabdan çıxdın, amma Supabase sessiyasını bağlamaq mümkün olmadı." });
        }
      }).catch((error) => {
        console.error("Supabase sessiyasını bağlamaq mümkün olmadı.", error);
        dispatchCloudSyncStatus({ ok: false, message: "Yerli hesabdan çıxdın, amma Supabase sessiyasını bağlamaq mümkün olmadı." });
      });
    }
  }

  function updateCurrentUser(changes) {
    const current = getCurrentRecord();
    if (!current) return { ok: false, message: "Aktiv istifadəçi hesabı yoxdur." };
    const updated = { ...current };
    if (typeof changes.name === "string" && changes.name.trim()) {
      updated.name = changes.name.trim().slice(0, 90);
      const nameParts = updated.name.split(/\s+/);
      updated.firstName = nameParts[0] || "";
      updated.lastName = nameParts.slice(1).join(" ");
    }
    if (updated.role !== "teacher" && /^(?:[1-9]|10|11)$/.test(String(changes.grade || ""))) updated.grade = String(changes.grade);
    if (typeof changes.schoolName === "string" && changes.schoolName.trim()) updated.schoolName = changes.schoolName.trim().slice(0, 90);
    if (typeof changes.teamName === "string" && changes.teamName.trim()) updated.teamName = changes.teamName.trim().slice(0, 80);
    if (changes.subscriptionPlan === "free" || changes.subscriptionPlan === "pro" || changes.subscriptionPlan === "premium") updated.subscriptionPlan = changes.subscriptionPlan;
    if (changes.subscriptionStatus === "active" || changes.subscriptionStatus === "inactive") updated.subscriptionStatus = changes.subscriptionStatus;
    if (typeof changes.subscriptionExpiresAt === "string") updated.subscriptionExpiresAt = changes.subscriptionExpiresAt;
    if (Array.isArray(changes.featuredBadges) && changes.featuredBadges.every((badge) => typeof badge === "string")) {
      updated.featuredBadges = [...new Set(changes.featuredBadges)].slice(0, 3);
    }
    if (updated.role === "teacher") {
      const teacherStatus = normalizeTeacherStatus(changes.teacherStatus);
      if (teacherStatus) updated.teacherStatus = teacherStatus;
      if (Array.isArray(changes.subjects) && changes.subjects.every((item) => typeof item === "string")) updated.subjects = changes.subjects.map((item) => item.trim()).filter(Boolean).slice(0, 12);
      if (Number.isInteger(changes.experienceYears) && changes.experienceYears >= 0 && changes.experienceYears <= 60) updated.experienceYears = changes.experienceYears;
      if (Number.isFinite(changes.price) && changes.price >= 0 && changes.price <= 10000) updated.price = changes.price;
      updated.pricePeriod = "dərs";
      if (["Onlayn", "Əyani", "Hər ikisi"].includes(changes.format)) updated.format = changes.format;
      if (typeof changes.bio === "string") updated.bio = changes.bio.trim().slice(0, 600);
      if (typeof changes.portfolioUrl === "string" && (!changes.portfolioUrl || /^https?:\/\/[^\s]+$/i.test(changes.portfolioUrl))) updated.portfolioUrl = changes.portfolioUrl.slice(0, 300);
      if (Array.isArray(changes.credentials) && changes.credentials.every((item) => typeof item === "string")) updated.credentials = changes.credentials.map((item) => item.trim()).filter(Boolean).slice(0, 20);
      if (Array.isArray(changes.portfolio) && changes.portfolio.every((item) => item && typeof item.url === "string" && typeof item.description === "string")) {
        updated.portfolio = changes.portfolio.filter((item) => /^https?:\/\/[^\s]+$/i.test(item.url)).slice(0, 20).map((item) => ({
          url: item.url.slice(0, 300),
          description: item.description.trim().slice(0, 300)
        }));
      }
    }
    if (updated.authProvider === "supabase") updated.cloudSyncPending = true;
    const nextUsers = users.map((user) => user.id === current.id ? updated : user);
    if (!saveAccounts(nextUsers)) return { ok: false, message: "Hesab məlumatlarını yadda saxlamaq mümkün olmadı." };
    notifyAuthChange();
    syncUserMetadata(updated);
    return { ok: true, message: "Hesab məlumatları yeniləndi." };
  }

  function initializeSupabaseAuth() {
    if (!supabaseClient && window.supabase && typeof window.supabase.createClient === "function" &&
        window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
      supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    }
    if (supabaseAuthInitialized) return;
    if (!supabaseClient) return;
    supabaseAuthInitialized = true;
    try {
      supabaseClient.auth.onAuthStateChange((event, session) => {
        if (session && session.user &&
            ["INITIAL_SESSION", "SIGNED_IN", "USER_UPDATED"].includes(event)) {
          cacheSupabaseUser(session.user).then((user) => {
            setCurrentUser(user);
            if (event === "INITIAL_SESSION") closeModal();
              if (event !== "USER_UPDATED" && user.cloudSyncPending && navigator.onLine !== false) syncUserMetadata(user);
          }).catch((error) => {
            console.error("Supabase profilini bu brauzerdə yükləmək mümkün olmadı.", error);
            setStatus("Supabase hesabı aktivdir, amma profil məlumatlarını oxumaq mümkün olmadı.", true);
          });
        } else if (event === "SIGNED_OUT") {
          const current = getCurrentRecord();
          if (!current || current.authProvider !== "supabase") return;
          currentUserId = "";
          guestChosen = true;
          try {
            localStorage.removeItem(sessionKey);
            localStorage.setItem(guestKey, "true");
          } catch (error) {
            console.error("Supabase çıxışını bu brauzerdə yadda saxlamaq mümkün olmadı.", error);
          }
          notifyAuthChange();
        }
      });
    } catch (error) {
      supabaseAuthInitialized = false;
      console.error("Supabase autentifikasiya dinləyicisini qoşmaq mümkün olmadı.", error);
    }
  }

  document.addEventListener("studyhub:supabase-ready", initializeSupabaseAuth);

  document.addEventListener("click", (event) => {
    const modeButton = event.target.closest("[data-auth-mode]");
    if (modeButton) {
      status.textContent = "";
      setMode(modeButton.dataset.authMode);
      return;
    }
    if (event.target.closest("[data-auth-open]")) {
      openModal(getUser() ? "login" : "register", false);
      return;
    }
    if (event.target.closest("[data-auth-logout]")) {
      signOut();
      return;
    }
    if (event.target.closest("[data-auth-guest]")) {
      continueAsGuest();
      return;
    }
    if (event.target.closest("#auth-modal-close") || (event.target === backdrop && !requiredAtFirstVisit)) closeModal();
  });

  roleSelect.addEventListener("change", () => {
    const teacherMode = roleSelect.value === "teacher";
    studentFields.hidden = teacherMode;
    studentFields.querySelectorAll("select").forEach((field) => {
      field.disabled = teacherMode;
      field.required = !teacherMode;
    });
  });

  document.addEventListener("submit", async (event) => {
    if (event.target !== registerForm && event.target !== loginForm) return;
    event.preventDefault();
    if (busy) return;
    busy = true;
    const submitButton = event.target.querySelector("button[type='submit']");
    submitButton.disabled = true;
    try {
      if (event.target === registerForm) await register(registerForm);
      else await login(loginForm);
    } finally {
      busy = false;
      submitButton.disabled = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
  window.addEventListener("resize", renderHeader);
  window.addEventListener("online", () => {
    const user = getCurrentRecord();
    if (user && user.authProvider === "supabase" && user.cloudSyncPending) syncUserMetadata(user);
  });

  readUsers();
  initializeSupabaseAuth();
  renderHeader();
  if (!getUser() && !guestChosen) openModal("register", true);
  document.addEventListener("studyhub:auth-request", () => openModal(getUser() ? "login" : "register", false));

  window.STUDYHUB_AUTH = { getUser, getTeachers, getSubscriptionStatus, updateCurrentUser, signOut };
})();
