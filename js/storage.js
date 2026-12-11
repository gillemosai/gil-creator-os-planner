/**
 * Camada de persistência Local-First Dual-Mode:
 * 1) Se estiver rodando via server.py local -> lê e grava em data/meus-dados.json
 *    (compartilhado entre Windows e Linux no mesmo disco, e ignorado pelo .gitignore).
 * 2) Se aberto direto como HTML ou hospedado no GitHub Pages / PWA -> usa localStorage.
 */
window.CreatorStorage = (() => {
  const LS_KEY = "creator_os_planner_state_v1";
  let mode = "localStorage";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  async function detectMode() {
    if (window.location.protocol === "file:") {
      mode = "localStorage";
      return mode;
    }
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        const info = await res.json();
        if (info && info.ok) {
          mode = "server";
          return mode;
        }
      }
    } catch (_) {
      // GitHub Pages ou servidor estático: fallback automático para localStorage
    }
    mode = "localStorage";
    return mode;
  }

  async function load() {
    await detectMode();

    if (mode === "server") {
      try {
        const res = await fetch("/api/state", { cache: "no-store" });
        if (res.ok) {
          const payload = await res.json();
          if (payload.exists && payload.data) {
            return payload.data;
          }
        }
      } catch (err) {
        console.warn("Falha ao ler /api/state, tentando fallback:", err);
      }
    }

    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (err) {
      console.warn("Falha ao ler localStorage:", err);
    }

    const fresh = deepClone(window.CREATOR_OS_DEFAULTS.personal);
    await save(fresh);
    return fresh;
  }

  async function save(state) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignora erro de quota
    }

    if (mode === "server") {
      try {
        await fetch("/api/state", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state)
        });
      } catch (err) {
        console.warn("Erro ao salvar no servidor local:", err);
      }
    }
  }

  function getMode() {
    return mode;
  }

  return { load, save, getMode, deepClone };
})();
