(() => {
  if (window.supabase && typeof window.supabase.createClient === "function") {
    document.dispatchEvent(new Event("studyhub:supabase-ready"));
  }
})();
