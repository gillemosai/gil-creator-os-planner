(() => {
  let realState = null;
  let demoMode = false;
  let activeVideoFilter = "all";
  let toastTimer = null;

  const STAGES = [
    { key: "contato", label: "1. Contato Feito", next: "conversa" },
    { key: "conversa", label: "2. Em Conversa", next: "proposta" },
    { key: "proposta", label: "3. Proposta Enviada", next: "fechado" },
    { key: "fechado", label: "4. Cliente Fechado", next: null }
  ];

  const BLOCKS = [
    { key: "conteudo", title: "🎬 Conteúdo (1 passo/dia)", pill: "pill-cyan" },
    { key: "vendas", title: "💼 Vendas sem Trava (20 min)", pill: "pill-orange" },
    { key: "portfolio", title: "🚀 Portfólio & GitHub (20 min)", pill: "pill-green" }
  ];

  const AI_KITS = [
    {
      id: "gemini",
      name: "Google Gemini & Antigravity",
      badge: "Gem + Skill pronta",
      file: "kits-ia/gemini/GEM_INSTRUCTIONS.md",
      steps: [
        "No Gemini (web), clique em <strong>Explorar Gems → Novo Gem</strong>.",
        "Cole as instruções abaixo no campo <strong>Instruções</strong> e salve como <em>Gil CreatorOS Planner</em>.",
        "No <strong>Antigravity</strong>, basta deixar a pasta <code>kits-ia/gemini/</code> no projeto."
      ],
      prompt: `Você é o Gil CreatorOS Planner, meu Agente Orquestrador de Social Media, Produção de Vídeos e Vendas.
Regras:
1. Fale sempre em português do Brasil simples, direto e encorajador, sem jargões técnicos desnecessários.
2. Antes de sugerir conteúdo, analise meu nicho, minha oferta principal, meu tempo livre diário e meu objetivo mensal em R$.
3. Entregue sempre planos práticos no formato:
   - 7 temas semanais equilibrados (3 Alcance, 2 Prova Real, 1 Oferta Direta, 1 YouTube/Longo)
   - Roteiro falado de 45–60s com Gancho (0–3s), Quebra de Padrão, Demo Prática e CTA de comentário
   - 1 tarefa comercial curta (5 abordagens educadas no Direct/WhatsApp/LinkedIn com script pronto)
4. Priorize métodos oficiais, éticos e sustentáveis — foco em atrair clientes reais, não apenas visualizações vazias.`
    },
    {
      id: "claude",
      name: "Claude (Web & Claude Code)",
      badge: "Project + CLAUDE.md",
      file: "kits-ia/claude/CLAUDE.md",
      steps: [
        "No <strong>Claude.ai</strong>, crie um novo <strong>Project</strong> chamado <em>Gil CreatorOS Planner</em> e cole o texto em <em>Project Instructions</em>.",
        "No <strong>Claude Code</strong>, copie o arquivo <code>kits-ia/claude/CLAUDE.md</code> para a raiz do seu estúdio.",
        "Peça: <em>\"Faça meu diagnóstico inicial e monte os 7 vídeos + tarefas de venda desta semana\"</em>."
      ],
      prompt: `# Gil CreatorOS Planner — Agente Orquestrador (Claude)
Você atua como Estrategista de Conteúdo, Diretor de Estúdio com IA e Coach de Vendas sem pressão.
- Idioma: Português do Brasil claro e objetivo.
- Diagnóstico primeiro: confirme nicho, oferta vendável, tempo disponível por dia e maior gargalo.
- Entregas obrigatórias por ciclo semanal:
  1. Grade de 7 vídeos (3 Alcance, 2 Prova Real, 1 Oferta, 1 YouTube + corte 9:16).
  2. Roteiros prontos para voz clonada ou câmera + legenda + 5 hashtags.
  3. Scripts curtos e respeitosos de Direct/WhatsApp/LinkedIn para fechar clientes sem parecer vendedor chato.
  4. Checklist de 1 projeto real por quinzena para publicar no GitHub e LinkedIn.`
    },
    {
      id: "copilot",
      name: "Microsoft Copilot & GitHub Copilot",
      badge: "Copilot Studio + Instructions",
      file: "kits-ia/copilot/copilot-instructions.md",
      steps: [
        "No <strong>GitHub Copilot / VS Code</strong>, copie <code>kits-ia/copilot/copilot-instructions.md</code> para <code>.github/copilot-instructions.md</code>.",
        "No <strong>Microsoft Copilot (Windows/Web)</strong>, crie um agente ou cole o prompt no início da conversa semanal.",
        "Use para gerar roteiros, organizar planilhas de leads e automatizar sua rotina no Windows."
      ],
      prompt: `Atue como Gil CreatorOS Planner, meu Orquestrador Diário de Produção de Conteúdo, Vendas e Portfólio Tech.
Sempre responda em português do Brasil simples, com listas curtas e acionáveis.
Ao iniciar uma semana:
1. Revise minha meta mensal em R$ e o serviço prioritário.
2. Gere 7 pautas semanais (3 de alcance/ferramentas úteis, 2 demonstrações práticas que vendem serviço, 1 oferta direta, 1 vídeo longo).
3. Para o vídeo do dia, escreva gancho forte de 3 segundos, roteiro de 50 segundos e CTA com palavra-chave.
4. Entregue 1 script curto de abordagem educada para WhatsApp/LinkedIn/Instagram.`
    }
  ];

  let lastGeneratedPlan = null;
  const FONT_SCALE_KEY = "gil_creator_os_font_scale_v1";
  let fontScale = 106;

  function applyFontScale(pct) {
    fontScale = Math.max(90, Math.min(140, Math.round(pct)));
    document.documentElement.style.fontSize = `${fontScale}%`;
    const lbl = document.getElementById("fontScaleLabel");
    if (lbl) lbl.textContent = `${fontScale}%`;
    try {
      localStorage.setItem(FONT_SCALE_KEY, String(fontScale));
    } catch (_) {}
  }

  function loadFontScale() {
    try {
      const saved = Number(localStorage.getItem(FONT_SCALE_KEY));
      if (saved >= 90 && saved <= 140) {
        applyFontScale(saved);
        return;
      }
    } catch (_) {}
    applyFontScale(106);
  }

  function getState() {
    return demoMode ? window.CREATOR_OS_DEFAULTS.demo : realState;
  }

  async function persist() {
    if (demoMode) return;
    await window.CreatorStorage.save(realState);
  }

  function uid(prefix) {
    return prefix + "_" + Math.random().toString(36).slice(2, 9);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBRL(value) {
    const n = Number(value) || 0;
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  async function copyText(text, label = "Copiado!") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function updateStreakIfNeeded() {
    const st = getState();
    const today = getTodayISO();
    if (!st.profile.lastActiveDate) {
      st.profile.lastActiveDate = today;
      st.profile.streakDays = Math.max(1, st.profile.streakDays || 1);
      return;
    }
    if (st.profile.lastActiveDate !== today) {
      const prev = new Date(st.profile.lastActiveDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
      st.profile.streakDays = diffDays === 1 ? (st.profile.streakDays || 1) + 1 : 1;
      st.profile.lastActiveDate = today;
    }
  }

  function setGreetingAndDate() {
    const st = getState();
    const now = new Date();
    const hr = now.getHours();
    const saudacao = hr < 12 ? "Bom dia" : hr < 18 ? "Boa tarde" : "Boa noite";
    const dataFmt = now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    document.getElementById("todayDate").textContent = dataFmt;
    document.getElementById("greetingTitle").textContent = `${saudacao}, ${st.profile.name}!`;
    document.getElementById("brandHandle").textContent = `Planner · ${st.profile.handle}`;
    document.getElementById("streakDays").textContent =
      st.profile.streakDays === 1 ? "1 dia" : `${st.profile.streakDays} dias`;
    document.querySelector(".streak-hint").textContent = st.profile.motto || "Um passo real por dia.";
  }

  function updateStorageBadge() {
    const mode = window.CreatorStorage.getMode();
    const el = document.getElementById("storageText");
    el.textContent = mode === "server"
      ? "Salvo no disco (Dual Boot)"
      : "Salvo no navegador (PWA)";
  }

  function renderKPIs() {
    const st = getState();
    const totalTasks = st.tasks.length;
    const doneTasks = st.tasks.filter((t) => t.done).length;
    const taskPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    document.getElementById("kpiTodayPct").textContent = `${taskPct}%`;
    document.getElementById("kpiTodayCount").textContent = `${doneTasks} de ${totalTasks} tarefas`;
    document.getElementById("kpiTodayBar").style.width = `${taskPct}%`;

    const totalVideos = Math.max(7, st.videos.length);
    const readyOrPub = st.videos.filter((v) => v.status === "Pronto" || v.status === "Publicado").length;
    const pubOnly = st.videos.filter((v) => v.status === "Publicado").length;
    const videoPct = Math.min(100, Math.round((readyOrPub / totalVideos) * 100));

    document.getElementById("kpiVideosDone").textContent = `${readyOrPub}/${st.videos.length}`;
    document.getElementById("kpiVideosReady").textContent = `${pubOnly} publicado(s)`;
    document.getElementById("kpiVideosBar").style.width = `${videoPct}%`;

    const closedRevenue = st.leads
      .filter((l) => l.stage === "fechado")
      .reduce((acc, l) => acc + (Number(l.value) || 0), 0);
    const goal = Math.max(1, Number(st.profile.monthlyGoal) || 3500);
    const revPct = Math.min(100, Math.round((closedRevenue / goal) * 100));

    document.getElementById("kpiRevenue").textContent = formatBRL(closedRevenue);
    document.getElementById("kpiRevenueGoal").textContent = `de ${formatBRL(goal)}`;
    document.getElementById("kpiRevenueBar").style.width = `${revPct}%`;

    const activeLeads = st.leads.filter((l) => l.stage !== "fechado").length;
    const proposals = st.leads.filter((l) => l.stage === "proposta").length;
    document.getElementById("kpiLeadsActive").textContent = String(activeLeads);
    document.getElementById("kpiLeadsSub").textContent = `${proposals} proposta(s) aberta(s)`;
  }

  function renderDailyBlocks() {
    const st = getState();
    const grid = document.getElementById("dailyBlocksGrid");
    grid.innerHTML = BLOCKS.map((block) => {
      const items = st.tasks.filter((t) => t.block === block.key);
      const done = items.filter((t) => t.done).length;
      return `
        <article class="block-card">
          <div class="block-head">
            <h4>${block.title}</h4>
            <span class="pill ${block.pill}">${done}/${items.length}</span>
          </div>
          <div class="task-list">
            ${items.length ? items.map((t) => `
              <div class="task-item ${t.done ? "done" : ""}">
                <input type="checkbox" data-toggle-task="${t.id}" ${t.done ? "checked" : ""} aria-label="Marcar tarefa">
                <div class="task-content">
                  <span class="task-text">${escapeHtml(t.title)}</span>
                  ${t.meta ? `<span class="task-meta">${escapeHtml(t.meta)}</span>` : ""}
                </div>
                <button class="icon-btn" data-delete-task="${t.id}" title="Remover tarefa" type="button">✕</button>
              </div>
            `).join("") : `<p class="muted">Nenhuma tarefa neste bloco ainda.</p>`}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderNextVideoSpotlight() {
    const st = getState();
    const next = st.videos.find((v) => v.status !== "Publicado") || st.videos[0];
    const box = document.getElementById("nextVideoSpotlight");
    if (!next) {
      box.innerHTML = `<p class="muted">Nenhum vídeo cadastrado na semana ainda.</p>`;
      return;
    }
    box.innerHTML = `
      <div class="spotlight-main">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="pill pill-cyan">${escapeHtml(next.day)}</span>
          <span class="pill pill-orange">${escapeHtml(next.pillar)}</span>
          <span class="pill pill-purple">${escapeHtml(next.format)}</span>
        </div>
        <h4>${escapeHtml(next.title)}</h4>
        <p><strong>Gancho:</strong> "${escapeHtml(next.hook)}"</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn btn-orange" data-open-script-gen="${next.id}" type="button">✨ Montar Roteiro Viral</button>
        <button class="btn btn-outline" data-copy-video="${next.id}" type="button">📋 Copiar Ideia</button>
      </div>
    `;
  }

  function pillarClass(pillar) {
    if (pillar === "Alcance") return "pill-cyan";
    if (pillar === "Prova Real") return "pill-green";
    if (pillar === "Oferta") return "pill-orange";
    return "pill-purple";
  }

  function renderVideos() {
    const st = getState();
    const grid = document.getElementById("videosGrid");
    const list = activeVideoFilter === "all"
      ? st.videos
      : st.videos.filter((v) => v.pillar === activeVideoFilter);

    grid.innerHTML = list.map((v) => `
      <article class="video-card ${v.status === "Publicado" ? "published" : ""}">
        <div class="video-top">
          <span class="video-day">${escapeHtml(v.day)}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="pill ${pillarClass(v.pillar)}">${escapeHtml(v.pillar)}</span>
            <button class="icon-btn" data-delete-video="${v.id}" title="Excluir vídeo" type="button">✕</button>
          </div>
        </div>
        <h4 class="video-title">${escapeHtml(v.title)}</h4>
        <span class="muted" style="margin-top:-6px;">Formato: ${escapeHtml(v.format)}</span>
        <div class="video-box">
          <strong>Gancho (3 primeiros segundos)</strong>
          ${escapeHtml(v.hook)}
        </div>
        <div class="video-box">
          <strong>CTA que puxa conversa</strong>
          ${escapeHtml(v.cta)}
        </div>
        <div class="video-footer">
          <select class="status-select" data-video-status="${v.id}" aria-label="Status do vídeo">
            ${["Ideia", "Roteiro", "Produção", "Pronto", "Publicado"].map((s) =>
              `<option value="${s}" ${v.status === s ? "selected" : ""}>${s}</option>`
            ).join("")}
          </select>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-sm btn-orange" data-open-script-gen="${v.id}" type="button">✨ Roteiro</button>
            <button class="btn btn-sm btn-outline" data-copy-video="${v.id}" type="button">📋 Copiar</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderOffers() {
    const st = getState();
    document.getElementById("offersGrid").innerHTML = st.offers.map((o) => `
      <article class="offer-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="pill pill-orange">${escapeHtml(o.tag)}</span>
          <button class="icon-btn" data-delete-offer="${o.id}" title="Excluir oferta" type="button">✕</button>
        </div>
        <h4 style="margin:4px 0 0;">${escapeHtml(o.name)}</h4>
        <div class="offer-price">${escapeHtml(o.price)}</div>
        <span class="muted">${escapeHtml(o.delivery)}</span>
        <p class="muted" style="color:#cfe0f5;">${escapeHtml(o.description)}</p>
      </article>
    `).join("");
  }

  function renderScripts() {
    const st = getState();
    document.getElementById("scriptsGrid").innerHTML = st.scripts.map((s) => `
      <article class="script-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="pill pill-cyan">${escapeHtml(s.channel)}</span>
          <button class="icon-btn" data-delete-script="${s.id}" title="Excluir script" type="button">✕</button>
        </div>
        <h4 style="margin:0;">${escapeHtml(s.title)}</h4>
        <pre class="script-body">${escapeHtml(s.body)}</pre>
        <div style="display:flex;justify-content:flex-end;">
          <button class="btn btn-sm btn-primary" data-copy-script="${s.id}" type="button">📋 Copiar Mensagem</button>
        </div>
      </article>
    `).join("");
  }

  function renderCRM() {
    const st = getState();
    const board = document.getElementById("crmBoard");
    board.innerHTML = STAGES.map((stage) => {
      const leads = st.leads.filter((l) => l.stage === stage.key);
      const sum = leads.reduce((a, b) => a + (Number(b.value) || 0), 0);
      return `
        <div class="crm-col">
          <div class="crm-col-head">
            <span>${stage.label}</span>
            <span class="pill ${stage.key === "fechado" ? "pill-green" : "pill-cyan"}">${leads.length}</span>
          </div>
          <span class="muted" style="font-size:0.78rem;">Total: ${formatBRL(sum)}</span>
          ${leads.length ? leads.map((l) => `
            <div class="lead-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                <span class="lead-name">${escapeHtml(l.name)}</span>
                <button class="icon-btn" style="width:26px;height:26px;font-size:0.75rem;" data-delete-lead="${l.id}" type="button" title="Remover">✕</button>
              </div>
              <span class="lead-meta">${escapeHtml(l.channel)} · ${escapeHtml(l.offer)}</span>
              <span class="lead-value">${formatBRL(l.value)}</span>
              ${l.note ? `<span class="lead-meta">${escapeHtml(l.note)}</span>` : ""}
              <div class="lead-actions">
                ${stage.next ? `<button class="btn btn-sm btn-outline" data-advance-lead="${l.id}" data-next-stage="${stage.next}" type="button">Avançar →</button>` : `<span class="pill pill-green">✓ Pago / Fechado</span>`}
              </div>
            </div>
          `).join("") : `<p class="muted" style="font-size:0.8rem;">Sem contatos aqui.</p>`}
        </div>
      `;
    }).join("");
  }

  function renderProjects() {
    const st = getState();
    document.getElementById("projectsGrid").innerHTML = st.projects.map((p) => {
      const doneCount = Object.values(p.checks).filter(Boolean).length;
      const pct = Math.round((doneCount / 4) * 100);
      return `
        <article class="project-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="pill ${pct === 100 ? "pill-green" : "pill-purple"}">${pct}% pronto para recrutador</span>
            <button class="icon-btn" data-delete-project="${p.id}" title="Excluir projeto" type="button">✕</button>
          </div>
          <h4 style="margin:0;font-size:1.06rem;">${escapeHtml(p.name)}</h4>
          <p class="muted" style="color:#d4e5f7;"><strong>Problema real:</strong> ${escapeHtml(p.problem)}</p>
          <p class="muted"><strong>Vídeo ligado:</strong> ${escapeHtml(p.videoIdea)}</p>
          <div class="progress-track"><div class="progress-fill green" style="width:${pct}%"></div></div>
          <div class="project-checklist">
            <label class="project-check">
              <input type="checkbox" data-proj-check="${p.id}:code" ${p.checks.code ? "checked" : ""}>
              <span>Código limpo e funcionando local</span>
            </label>
            <label class="project-check">
              <input type="checkbox" data-proj-check="${p.id}:readme" ${p.checks.readme ? "checked" : ""}>
              <span>README explicando o problema + prints</span>
            </label>
            <label class="project-check">
              <input type="checkbox" data-proj-check="${p.id}:demo" ${p.checks.demo ? "checked" : ""}>
              <span>Vídeo curto de demonstração gravado</span>
            </label>
            <label class="project-check">
              <input type="checkbox" data-proj-check="${p.id}:linkedin" ${p.checks.linkedin ? "checked" : ""}>
              <span>Publicado no LinkedIn + GitHub</span>
            </label>
          </div>
          ${p.repoUrl ? `<a class="btn btn-sm btn-outline" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener">Abrir Repositório ↗</a>` : ""}
        </article>
      `;
    }).join("");
  }

  function renderPerformance() {
    const st = getState();
    const history = st.history || [];
    const sheetBtn = document.getElementById("openGoogleSheetBtn");
    const sheetUrl = (st.profile && st.profile.googleSheetUrl) || "";
    if (sheetUrl) {
      sheetBtn.href = sheetUrl;
      sheetBtn.classList.remove("hidden");
    } else {
      sheetBtn.classList.add("hidden");
    }

    const chart = document.getElementById("perfChart");
    const recent = history.slice(-10);
    chart.innerHTML = recent.length
      ? recent.map((h) => {
          const shortDate = (h.date || "").slice(5).split("-").reverse().join("/");
          const pct = Math.max(0, Math.min(100, Number(h.pct) || 0));
          return `
            <div class="perf-bar-col" title="${escapeHtml(h.date)}: ${pct}% (${h.outreach || 0} abordagens)">
              <span class="perf-bar-pct">${pct}%</span>
              <div class="perf-bar-fill ${pct >= 75 ? "high" : ""}" style="height:${Math.max(8, pct)}%;"></div>
              <span class="perf-bar-date">${escapeHtml(shortDate)}</span>
            </div>
          `;
        }).join("")
      : `<p class="muted" style="margin:auto;">Salve seu primeiro registro de hoje para ver o gráfico crescer.</p>`;

    const tbody = document.getElementById("perfTableBody");
    tbody.innerHTML = history.length
      ? [...history].reverse().map((h) => `
          <tr>
            <td><strong>${escapeHtml(h.date)}</strong></td>
            <td>${h.tasksDone}/${h.tasksTotal} (${h.pct}%)</td>
            <td>${h.videosPublished}</td>
            <td>${h.outreach}</td>
            <td style="color:var(--green);font-weight:700;">${formatBRL(h.revenue)}</td>
            <td>${escapeHtml(h.highlight || "—")}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="6" class="muted">Nenhum dia registrado ainda.</td></tr>`;
  }

  function buildNotebookLmReport() {
    const st = getState();
    const history = st.history || [];
    const closedRev = st.leads.filter((l) => l.stage === "fechado").reduce((a, b) => a + (Number(b.value) || 0), 0);
    const lines = [
      `# Relatório Semanal — Gil CreatorOS Planner (${st.profile.handle})`,
      `Meta mensal: ${formatBRL(st.profile.monthlyGoal)} | Faturamento fechado: ${formatBRL(closedRev)} | Constância: ${st.profile.streakDays} dia(s)`,
      ``,
      `## Histórico Dia a Dia`,
      ...history.map((h) => `- ${h.date}: ${h.tasksDone}/${h.tasksTotal} tarefas (${h.pct}%), ${h.videosPublished} vídeos publicados, ${h.outreach} abordagens de venda, faturamento ${formatBRL(h.revenue)}. Destaque: ${h.highlight || "Sem nota"}`),
      ``,
      `## Grade de Vídeos da Semana`,
      ...st.videos.map((v) => `- [${v.status}] ${v.day} (${v.pillar}): ${v.title}`),
      ``,
      `## Funil de Clientes Atual`,
      ...st.leads.map((l) => `- [${l.stage.toUpperCase()}] ${l.name} (${l.channel}) — ${l.offer} · ${formatBRL(l.value)}`),
      ``,
      `## Pergunta para o NotebookLM analisar:`,
      `Com base neste histórico real, quais 3 ações práticas geraram mais resultado até agora, onde estou travando e qual deve ser minha prioridade máxima nos próximos 7 dias para bater minha meta?`
    ];
    return lines.join("\n");
  }

  function renderSettingsForm() {
    const st = getState();
    document.getElementById("cfgName").value = st.profile.name || "";
    document.getElementById("cfgHandle").value = st.profile.handle || "";
    document.getElementById("cfgGoal").value = st.profile.monthlyGoal || 3500;
    document.getElementById("cfgMotto").value = st.profile.motto || "";
    document.getElementById("cfgSheetUrl").value = st.profile.googleSheetUrl || "";
  }

  function buildDiagnosticPlan(input) {
    const mins = Number(input.dailyMinutes) || 90;
    const goal = Number(input.goal) || 3500;
    const avgTicket = goal <= 2000 ? 500 : goal <= 4000 ? 900 : 1400;
    const clientsNeeded = Math.max(2, Math.ceil(goal / avgTicket));

    const split = mins <= 45
      ? { content: 20, sales: 15, portfolio: 10 }
      : mins <= 90
      ? { content: 40, sales: 25, portfolio: 25 }
      : { content: 75, sales: 45, portfolio: 45 };

    const bottleneckAdvice = {
      vender: "Seu maior destrave NÃO é gravar mais — é transformar atenção em conversa. Com apenas 5 abordagens educadas por dia usando os scripts prontos, você precisa de apenas " + clientsNeeded + " clientes/mês (~" + formatBRL(avgTicket) + " cada) para bater sua meta sem depender de viralizar.",
      conteudo: "Sua trava é começar do zero todo dia. Vamos usar a grade fixa 3-2-1-1 (3 vídeos de alcance, 2 provas práticas, 1 oferta e 1 longo) para você nunca mais encarar a tela em branco.",
      tempo: "Com tempo curto, 70% dos seus vídeos devem ser produzidos com voz clonada + tela/animações curtas (45s), gravando rosto apenas em aberturas de 5 segundos ou no fim de semana.",
      portfolio: "Cada solução real que você ensinar em vídeo vira 1 repositório limpo no GitHub + 1 post no LinkedIn. Isso atrai recrutadores e clientes B2B ao mesmo tempo."
    };

    const formatLabel = input.format === "animado"
      ? "100% Animado + Voz Clonada"
      : input.format === "camera"
      ? "Câmera + Tela Real"
      : "Misto (Animado + Tela + Voz Clonada)";

    const superPrompt = [
      `Atue como meu Orquestrador Gil CreatorOS Planner (Social Media + Vendas + Portfólio).`,
      `Meu perfil atual:`,
      `- Nicho/Conhecimento: ${input.niche}`,
      `- Oferta prioritária para faturar agora: ${input.offer}`,
      `- Tempo livre por dia: ${mins} minutos`,
      `- Maior travamento atual: ${input.bottleneck}`,
      `- Formato preferido de vídeo: ${formatLabel}`,
      `- Meta mensal inicial: ${formatBRL(goal)}`,
      ``,
      `Com base nisso, me entregue:`,
      `1. Os 7 temas de vídeo desta semana (3 Alcance, 2 Prova Real que vendem minha oferta, 1 Oferta Direta, 1 YouTube) com gancho de 3 segundos e CTA de comentário.`,
      `2. O roteiro pronto do Vídeo 1 (45 a 60 segundos).`,
      `3. Uma lista de 5 perfis/tipos de clientes ideais para eu abordar hoje + a mensagem exata para enviar sem parecer vendedor chato.`
    ].join("\n");

    const tasks = [
      { id: uid("t"), block: "conteudo", title: `Avançar o vídeo do dia no formato "${formatLabel}"`, meta: `${split.content} min · Foco em 1 vídeo pronto`, done: false },
      { id: uid("t"), block: "conteudo", title: "Publicar com CTA de palavra-chave nos comentários (Reels + Shorts + LinkedIn)", meta: "10 min · 1 vídeo vale por 3 redes", done: false },
      { id: uid("t"), block: "vendas", title: `Enviar 5 mensagens personalizadas oferecendo: ${input.offer}`, meta: `${split.sales} min · Usar scripts prontos da aba Vendas`, done: false },
      { id: uid("t"), block: "vendas", title: "Responder comentários/Directs e atualizar 1 lead no Mini CRM", meta: "10 min · Acompanhamento fecha vendas", done: false },
      { id: uid("t"), block: "portfolio", title: `Documentar 1 solução real de "${input.niche}" para virar GitHub + LinkedIn`, meta: `${split.portfolio} min · Vitrine para recrutadores e clientes`, done: false }
    ];

    return {
      input,
      split,
      avgTicket,
      clientsNeeded,
      formatLabel,
      advice: bottleneckAdvice[input.bottleneck] || bottleneckAdvice.vender,
      superPrompt,
      tasks
    };
  }

  function renderDiagnostic() {
    const st = getState();
    const d = st.diagnostic || window.CREATOR_OS_DEFAULTS.personal.diagnostic;
    document.getElementById("diagNiche").value = d.niche || "";
    document.getElementById("diagOffer").value = d.offer || "";
    document.getElementById("diagTime").value = String(d.dailyMinutes || 90);
    document.getElementById("diagBottleneck").value = d.bottleneck || "vender";
    document.getElementById("diagFormat").value = d.format || "misto";
    document.getElementById("diagGoal").value = d.goal || st.profile.monthlyGoal || 3500;

    lastGeneratedPlan = buildDiagnosticPlan(d);
    paintDiagnosticResult(lastGeneratedPlan);
  }

  function paintDiagnosticResult(plan) {
    const box = document.getElementById("diagnosticResult");
    box.innerHTML = `
      <div class="diag-box">
        <h5>🎯 Diagnóstico Direto</h5>
        <p style="margin:0;color:#dcebff;">${escapeHtml(plan.advice)}</p>
      </div>
      <div class="diag-box">
        <h5>📊 Matemática Realista da Sua Meta (${formatBRL(plan.input.goal)}/mês)</h5>
        <ul>
          <li>Ticket médio sugerido: <strong>${formatBRL(plan.avgTicket)}</strong> por projeto/pacote.</li>
          <li>Clientes necessários por mês: apenas <strong>${plan.clientsNeeded} clientes</strong> (não precisa de milhões de views!).</li>
          <li>Sua divisão diária (${plan.input.dailyMinutes} min): <strong>${plan.split.content} min Conteúdo</strong> · <strong>${plan.split.sales} min Vendas</strong> · <strong>${plan.split.portfolio} min Portfólio/GitHub</strong>.</li>
        </ul>
      </div>
      <div class="diag-box">
        <h5>🤖 Super-Prompt para Gemini, Claude ou Copilot</h5>
        <pre class="script-body" style="max-height:180px;overflow:auto;">${escapeHtml(plan.superPrompt)}</pre>
        <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" id="copyDiagPromptBtn" type="button">📋 Copiar Super-Prompt</button>
          <button class="btn btn-sm btn-outline" data-jump="estudio" type="button">🎛️ Instalar nas IAs →</button>
        </div>
      </div>
    `;
    const cpBtn = document.getElementById("copyDiagPromptBtn");
    if (cpBtn) {
      cpBtn.addEventListener("click", () => copyText(plan.superPrompt, "Super-Prompt copiado! Cole no Gemini, Claude ou Copilot."));
    }
  }

  function renderStudioAndKits() {
    const st = getState();
    const steps = st.studioSteps || window.CREATOR_OS_DEFAULTS.personal.studioSteps;
    const doneCount = steps.filter((s) => s.done).length;
    document.getElementById("studioProgressPill").textContent = `${doneCount}/${steps.length} etapas prontas`;

    document.getElementById("studioStepsGrid").innerHTML = steps.map((s) => `
      <article class="studio-step-card ${s.done ? "done" : ""}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="pill ${s.done ? "pill-green" : "pill-cyan"}">${escapeHtml(s.step)}</span>
          <span class="muted" style="font-size:0.78rem;">${escapeHtml(s.cost)}</span>
        </div>
        <h4 style="margin:0;">${escapeHtml(s.title)}</h4>
        <p class="muted" style="color:#d6e6f7;">${escapeHtml(s.summary)}</p>
        <div class="video-box">
          <strong>Como montar</strong>
          ${escapeHtml(s.action)}
        </div>
        <label class="project-check" style="margin-top:auto;padding-top:4px;">
          <input type="checkbox" data-studio-step="${s.id}" ${s.done ? "checked" : ""}>
          <span><strong>${s.done ? "Etapa concluída no meu PC" : "Marcar etapa como concluída"}</strong></span>
        </label>
      </article>
    `).join("");

    document.getElementById("aiKitsGrid").innerHTML = AI_KITS.map((k) => `
      <article class="ai-kit-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="pill pill-orange">${escapeHtml(k.badge)}</span>
          <code>${escapeHtml(k.file)}</code>
        </div>
        <h4 style="margin:0;font-size:1.06rem;">${escapeHtml(k.name)}</h4>
        <ol>${k.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
        <pre class="script-body" style="max-height:150px;overflow:auto;">${escapeHtml(k.prompt)}</pre>
        <button class="btn btn-primary" style="margin-top:auto;" data-copy-aikit="${k.id}" type="button">📋 Copiar Agente para ${escapeHtml(k.name.split(" ")[0])}</button>
      </article>
    `).join("");
  }

  function renderAll() {
    setGreetingAndDate();
    updateStorageBadge();
    renderKPIs();
    renderDailyBlocks();
    renderNextVideoSpotlight();
    renderDiagnostic();
    renderVideos();
    renderOffers();
    renderScripts();
    renderCRM();
    renderPerformance();
    renderStudioAndKits();
    renderProjects();
    renderSettingsForm();

    document.getElementById("demoModeLabel").textContent = demoMode ? "ON" : "OFF";
    document.getElementById("demoBanner").classList.toggle("hidden", !demoMode);
  }

  // Navegação por abas
  function switchTab(tabName) {
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Modal helpers
  function openModal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalOverlay").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalOverlay").classList.add("hidden");
  }

  // Gerador de Roteiro Viral + Venda (45-60s)
  function buildViralScript(video, angle) {
    const st = getState();
    const handle = st.profile.handle || "@gillemosai";
    const kw = (video.keyword || "QUERO").toUpperCase();

    const openings = {
      curiosidade: video.hook,
      antesdepois: `Antes eu perdia horas tentando fazer isso na mão. Hoje a IA resolve em segundos — olha só: ${video.title}.`,
      dor: `Se você ainda trava todo dia com isso, para tudo por 40 segundos porque essa solução vai mudar sua rotina.`,
      venda: `Olha o resultado real que eu entrego para clientes com IA — e que você pode aplicar hoje mesmo.`
    };

    const hookLine = openings[angle] || video.hook;

    const spoken = [
      `[00–04s · GANCHO FORTE]`,
      `${hookLine}`,
      ``,
      `[04–16s · QUEBRA DE PADRÃO / DOR]`,
      `A maioria das pessoas ainda tenta fazer isso do jeito antigo, perdendo tempo e deixando dinheiro na mesa — achando que precisa gastar caro ou ser programador avançado.`,
      ``,
      `[16–38s · DEMONSTRAÇÃO PRÁTICA]`,
      `Aqui na tela você vê exatamente como funciona na prática: ${video.title}.`,
      video.notes ? `Ponto principal da demo: ${video.notes}` : `Passo 1: abrir a ferramenta. Passo 2: rodar o fluxo pronto. Passo 3: ver o resultado na hora.`,
      ``,
      `[38–50s · RESULTADO + CONVITE]`,
      `O melhor? Isso funciona todo dia no automático e pode ser adaptado para o seu trabalho ou empresa.`,
      `${video.cta}`,
      ``,
      `[50–57s · CTA PADRÃO]`,
      `Se gosta desse tipo de conteúdo, já curte aí, e me siga nas redes sociais: ${handle}.`
    ].join("\n");

    const caption = [
      `${video.title} 🚀`,
      ``,
      `${video.hook}`,
      ``,
      `👇 Comenta "${kw}" aqui embaixo que eu te envio os detalhes no Direct!`,
      ``,
      `Quer implementar automações, sistemas ou vídeos com IA no seu negócio? Me chama no Direct ou acesse gillemosai.com.`,
      ``,
      `#InteligenciaArtificial #Automacao #Produtividade #Tecnologia #IAnaPratica`
    ].join("\n");

    return { spoken, caption };
  }

  function openScriptGeneratorModal(videoId) {
    const st = getState();
    const video = st.videos.find((v) => v.id === videoId);
    if (!video) return;

    const renderContent = (angle) => {
      const { spoken, caption } = buildViralScript(video, angle);
      openModal(`✨ Roteiro Viral — ${video.day}`, `
        <div class="stack-form" style="margin-top:0;">
          <label>
            <span>Estilo de Abertura (Gancho)</span>
            <select id="genAngleSelect">
              <option value="curiosidade" ${angle === "curiosidade" ? "selected" : ""}>Gancho Original do Card</option>
              <option value="antesdepois" ${angle === "antesdepois" ? "selected" : ""}>Antes × Depois (alta retenção)</option>
              <option value="dor" ${angle === "dor" ? "selected" : ""}>Dor Real (puxa comentário)</option>
              <option value="venda" ${angle === "venda" ? "selected" : ""}>Foco em Venda / Autoridade</option>
            </select>
          </label>
          <label>
            <span>Roteiro Falado (45–60s — pronto para voz clonada ou câmera)</span>
            <textarea id="genSpokenBox" style="min-height:220px;">${escapeHtml(spoken)}</textarea>
          </label>
          <label>
            <span>Legenda pronta + 5 Hashtags (Instagram / LinkedIn / Shorts)</span>
            <textarea id="genCaptionBox" style="min-height:140px;">${escapeHtml(caption)}</textarea>
          </label>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
            <button class="btn btn-outline" id="copyCaptionBtn" type="button">📋 Copiar Legenda</button>
            <button class="btn btn-primary" id="copySpokenBtn" type="button">🎙️ Copiar Roteiro Falado</button>
          </div>
        </div>
      `);

      document.getElementById("genAngleSelect").addEventListener("change", (e) => {
        renderContent(e.target.value);
      });
      document.getElementById("copySpokenBtn").addEventListener("click", () => {
        copyText(document.getElementById("genSpokenBox").value, "Roteiro falado copiado!");
      });
      document.getElementById("copyCaptionBtn").addEventListener("click", () => {
        copyText(document.getElementById("genCaptionBox").value, "Legenda + hashtags copiadas!");
      });
    };

    renderContent("curiosidade");
  }

  function guardDemoEdit() {
    if (demoMode) {
      showToast("Saia do Modo Demo para salvar alterações nos seus dados.");
      return true;
    }
    return false;
  }

  function wireEvents() {
    // Tabs
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Ajuste de fonte A- / A+
    document.getElementById("fontDecBtn").addEventListener("click", () => {
      applyFontScale(fontScale - 8);
      showToast(`Tamanho da letra: ${fontScale}%`);
    });
    document.getElementById("fontIncBtn").addEventListener("click", () => {
      applyFontScale(fontScale + 8);
      showToast(`Tamanho da letra: ${fontScale}%`);
    });

    // Demo toggle
    document.getElementById("demoModeBtn").addEventListener("click", () => {
      demoMode = !demoMode;
      renderAll();
      showToast(demoMode ? "Modo Demo ativado (ideal para gravação e prints)" : "De volta aos seus dados pessoais");
    });

    document.getElementById("exitDemoBtn").addEventListener("click", () => {
      demoMode = false;
      renderAll();
      showToast("De volta aos seus dados pessoais");
    });

    // Novo dia
    document.getElementById("newDayBtn").addEventListener("click", async () => {
      if (guardDemoEdit()) return;
      realState.tasks.forEach((t) => { t.done = false; });
      realState.profile.streakDays = (realState.profile.streakDays || 0) + 1;
      realState.profile.lastActiveDate = getTodayISO();
      await persist();
      renderAll();
      showToast("Novo dia iniciado! Checklist zerada com sucesso.");
    });

    // Modal close
    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("modalOverlay").addEventListener("click", (e) => {
      if (e.target.id === "modalOverlay") closeModal();
    });

    // Filtros de vídeo
    document.getElementById("videoFilters").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-filter]");
      if (!chip) return;
      activeVideoFilter = chip.dataset.filter;
      document.querySelectorAll("#videoFilters .filter-chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderVideos();
    });

    // Delegação geral de cliques
    document.addEventListener("click", async (e) => {
      const t = e.target;

      // Navegação por botões data-jump (inclusive dinâmicos)
      const jumpBtn = t.closest("[data-jump]");
      if (jumpBtn) {
        switchTab(jumpBtn.dataset.jump);
        return;
      }

      // Deletar tarefa
      const delTask = t.closest("[data-delete-task]");
      if (delTask) {
        if (guardDemoEdit()) return;
        realState.tasks = realState.tasks.filter((x) => x.id !== delTask.dataset.deleteTask);
        await persist();
        renderAll();
        showToast("Tarefa removida.");
        return;
      }

      // Gerador de roteiro viral
      const openGen = t.closest("[data-open-script-gen]");
      if (openGen) {
        openScriptGeneratorModal(openGen.dataset.openScriptGen);
        return;
      }

      // Copiar ideia de vídeo
      const copyVid = t.closest("[data-copy-video]");
      if (copyVid) {
        const v = getState().videos.find((x) => x.id === copyVid.dataset.copyVideo);
        if (v) {
          copyText(`Dia: ${v.day} (${v.pillar})\nTítulo: ${v.title}\nFormato: ${v.format}\nGancho: ${v.hook}\nCTA: ${v.cta}`, "Ideia de vídeo copiada!");
        }
        return;
      }

      // Deletar vídeo
      const delVid = t.closest("[data-delete-video]");
      if (delVid) {
        if (guardDemoEdit()) return;
        realState.videos = realState.videos.filter((x) => x.id !== delVid.dataset.deleteVideo);
        await persist();
        renderAll();
        showToast("Vídeo removido.");
        return;
      }

      // Deletar oferta
      const delOffer = t.closest("[data-delete-offer]");
      if (delOffer) {
        if (guardDemoEdit()) return;
        realState.offers = realState.offers.filter((x) => x.id !== delOffer.dataset.deleteOffer);
        await persist();
        renderAll();
        return;
      }

      // Copiar script
      const cpScript = t.closest("[data-copy-script]");
      if (cpScript) {
        const sc = getState().scripts.find((x) => x.id === cpScript.dataset.copyScript);
        if (sc) copyText(sc.body, "Script copiado! Só trocar o [Nome] e enviar.");
        return;
      }

      // Deletar script
      const delScript = t.closest("[data-delete-script]");
      if (delScript) {
        if (guardDemoEdit()) return;
        realState.scripts = realState.scripts.filter((x) => x.id !== delScript.dataset.deleteScript);
        await persist();
        renderAll();
        return;
      }

      // Avançar lead CRM
      const advLead = t.closest("[data-advance-lead]");
      if (advLead) {
        if (guardDemoEdit()) return;
        const lead = realState.leads.find((x) => x.id === advLead.dataset.advanceLead);
        if (lead) {
          lead.stage = advLead.dataset.nextStage;
          await persist();
          renderAll();
          showToast(lead.stage === "fechado" ? "Parabéns! Cliente fechado somado na sua meta!" : "Lead avançou no funil!");
        }
        return;
      }

      // Deletar lead
      const delLead = t.closest("[data-delete-lead]");
      if (delLead) {
        if (guardDemoEdit()) return;
        realState.leads = realState.leads.filter((x) => x.id !== delLead.dataset.deleteLead);
        await persist();
        renderAll();
        return;
      }

      // Copiar AI Kit (Gemini / Claude / Copilot)
      const cpKit = t.closest("[data-copy-aikit]");
      if (cpKit) {
        const kit = AI_KITS.find((x) => x.id === cpKit.dataset.copyAikit);
        if (kit) copyText(kit.prompt, `Instruções do agente copiadas para ${kit.name}!`);
        return;
      }

      // Deletar projeto
      const delProj = t.closest("[data-delete-project]");
      if (delProj) {
        if (guardDemoEdit()) return;
        realState.projects = realState.projects.filter((x) => x.id !== delProj.dataset.deleteProject);
        await persist();
        renderAll();
        return;
      }
    });

    // Delegação de mudanças (checkboxes & selects)
    document.addEventListener("change", async (e) => {
      const t = e.target;

      if (t.dataset.toggleTask) {
        if (guardDemoEdit()) {
          renderAll();
          return;
        }
        const task = realState.tasks.find((x) => x.id === t.dataset.toggleTask);
        if (task) {
          task.done = t.checked;
          await persist();
          renderKPIs();
          renderDailyBlocks();
        }
        return;
      }

      if (t.dataset.videoStatus) {
        if (guardDemoEdit()) {
          renderAll();
          return;
        }
        const v = realState.videos.find((x) => x.id === t.dataset.videoStatus);
        if (v) {
          v.status = t.value;
          await persist();
          renderKPIs();
          renderNextVideoSpotlight();
          renderVideos();
          showToast(`Status atualizado para "${v.status}".`);
        }
        return;
      }

      if (t.dataset.studioStep) {
        if (guardDemoEdit()) {
          renderAll();
          return;
        }
        if (!realState.studioSteps) {
          realState.studioSteps = window.CreatorStorage.deepClone(window.CREATOR_OS_DEFAULTS.personal.studioSteps);
        }
        const stp = realState.studioSteps.find((x) => x.id === t.dataset.studioStep);
        if (stp) {
          stp.done = t.checked;
          await persist();
          renderStudioAndKits();
          showToast(stp.done ? "Etapa do estúdio marcada como pronta!" : "Etapa reaberta.");
        }
        return;
      }

      if (t.dataset.projCheck) {
        if (guardDemoEdit()) {
          renderAll();
          return;
        }
        const [pid, key] = t.dataset.projCheck.split(":");
        const p = realState.projects.find((x) => x.id === pid);
        if (p) {
          p.checks[key] = t.checked;
          await persist();
          renderProjects();
        }
      }
    });

    // Botões de criação (Modais)
    document.getElementById("openTaskModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Nova Tarefa Diária", `
        <form id="addTaskForm" class="stack-form">
          <label><span>Bloco</span>
            <select id="ntBlock">
              <option value="conteudo">🎬 Conteúdo</option>
              <option value="vendas">💼 Vendas sem Trava</option>
              <option value="portfolio">🚀 Portfólio & GitHub</option>
            </select>
          </label>
          <label><span>O que fazer?</span><input id="ntTitle" required placeholder="Ex.: Enviar 5 mensagens no LinkedIn"></label>
          <label><span>Tempo / Dica (opcional)</span><input id="ntMeta" placeholder="Ex.: 15 min"></label>
          <button class="btn btn-primary" type="submit">Adicionar Tarefa</button>
        </form>
      `);
      document.getElementById("addTaskForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.tasks.push({
          id: uid("t"),
          block: document.getElementById("ntBlock").value,
          title: document.getElementById("ntTitle").value.trim(),
          meta: document.getElementById("ntMeta").value.trim(),
          done: false
        });
        await persist();
        closeModal();
        renderAll();
        showToast("Tarefa adicionada!");
      });
    });

    document.getElementById("openVideoModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Novo Vídeo na Grade", `
        <form id="addVideoForm" class="stack-form">
          <label><span>Dia da semana</span>
            <select id="nvDay">
              <option>Segunda</option><option>Terça</option><option>Quarta</option>
              <option>Quinta</option><option>Sexta</option><option>Sábado</option><option>Domingo</option>
            </select>
          </label>
          <label><span>Pilar</span>
            <select id="nvPillar">
              <option>Alcance</option><option>Prova Real</option><option>Oferta</option><option>YouTube</option>
            </select>
          </label>
          <label><span>Formato</span><input id="nvFormat" value="100% Animado + Voz Clonada" required></label>
          <label><span>Título / Tema</span><input id="nvTitle" required placeholder="Ex.: Como criar um agente de IA..."></label>
          <label><span>Gancho (3 primeiros segundos)</span><textarea id="nvHook" required></textarea></label>
          <label><span>CTA (Chamada para ação)</span><input id="nvCta" required value="Comenta QUERO que eu te mando o passo a passo."></label>
          <label><span>Palavra-chave do comentário</span><input id="nvKw" value="QUERO"></label>
          <button class="btn btn-primary" type="submit">Salvar Vídeo</button>
        </form>
      `);
      document.getElementById("addVideoForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.videos.push({
          id: uid("v"),
          day: document.getElementById("nvDay").value,
          pillar: document.getElementById("nvPillar").value,
          format: document.getElementById("nvFormat").value.trim(),
          title: document.getElementById("nvTitle").value.trim(),
          hook: document.getElementById("nvHook").value.trim(),
          cta: document.getElementById("nvCta").value.trim(),
          keyword: document.getElementById("nvKw").value.trim() || "QUERO",
          status: "Ideia",
          notes: ""
        });
        await persist();
        closeModal();
        renderAll();
        showToast("Vídeo adicionado à grade!");
      });
    });

    document.getElementById("openOfferModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Nova Oferta", `
        <form id="addOfferForm" class="stack-form">
          <label><span>Nome do serviço/produto</span><input id="noName" required></label>
          <label><span>Etiqueta</span><input id="noTag" value="Serviço" required></label>
          <label><span>Faixa de preço</span><input id="noPrice" placeholder="Ex.: R$ 800" required></label>
          <label><span>Prazo</span><input id="noDelivery" placeholder="Ex.: Entrega em 3 dias" required></label>
          <label><span>Descrição curta</span><textarea id="noDesc" required></textarea></label>
          <button class="btn btn-primary" type="submit">Salvar Oferta</button>
        </form>
      `);
      document.getElementById("addOfferForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.offers.push({
          id: uid("o"),
          name: document.getElementById("noName").value.trim(),
          tag: document.getElementById("noTag").value.trim(),
          price: document.getElementById("noPrice").value.trim(),
          delivery: document.getElementById("noDelivery").value.trim(),
          description: document.getElementById("noDesc").value.trim()
        });
        await persist();
        closeModal();
        renderAll();
      });
    });

    document.getElementById("openScriptModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Novo Script de Venda", `
        <form id="addScriptForm" class="stack-form">
          <label><span>Título</span><input id="nsTitle" required></label>
          <label><span>Canal</span><input id="nsChannel" value="WhatsApp / Direct" required></label>
          <label><span>Mensagem pronta</span><textarea id="nsBody" required></textarea></label>
          <button class="btn btn-primary" type="submit">Salvar Script</button>
        </form>
      `);
      document.getElementById("addScriptForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.scripts.push({
          id: uid("s"),
          title: document.getElementById("nsTitle").value.trim(),
          channel: document.getElementById("nsChannel").value.trim(),
          body: document.getElementById("nsBody").value.trim()
        });
        await persist();
        closeModal();
        renderAll();
      });
    });

    document.getElementById("openLeadModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Novo Contato no Funil", `
        <form id="addLeadForm" class="stack-form">
          <label><span>Nome ou Empresa</span><input id="nlName" required placeholder="Ex.: Clínica Odonto Mais"></label>
          <label><span>Canal</span><input id="nlChannel" value="Instagram Direct" required></label>
          <label><span>Serviço de interesse</span><input id="nlOffer" placeholder="Ex.: Vinhetas ou WhatsApp IA" required></label>
          <label><span>Valor estimado (R$)</span><input id="nlValue" type="number" min="0" step="50" value="800" required></label>
          <label><span>Estágio</span>
            <select id="nlStage">
              <option value="contato">1. Contato Feito</option>
              <option value="conversa">2. Em Conversa</option>
              <option value="proposta">3. Proposta Enviada</option>
              <option value="fechado">4. Cliente Fechado</option>
            </select>
          </label>
          <label><span>Anotação</span><input id="nlNote" placeholder="Ex.: Mandar retorno na quinta"></label>
          <button class="btn btn-primary" type="submit">Adicionar ao Funil</button>
        </form>
      `);
      document.getElementById("addLeadForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.leads.push({
          id: uid("l"),
          name: document.getElementById("nlName").value.trim(),
          channel: document.getElementById("nlChannel").value.trim(),
          offer: document.getElementById("nlOffer").value.trim(),
          value: Number(document.getElementById("nlValue").value) || 0,
          stage: document.getElementById("nlStage").value,
          note: document.getElementById("nlNote").value.trim()
        });
        await persist();
        closeModal();
        renderAll();
        showToast("Contato salvo no funil!");
      });
    });

    document.getElementById("openProjectModalBtn").addEventListener("click", () => {
      if (guardDemoEdit()) return;
      openModal("Novo Projeto (Solução → GitHub)", `
        <form id="addProjForm" class="stack-form">
          <label><span>Nome do projeto</span><input id="npName" required></label>
          <label><span>Problema real que resolve</span><textarea id="npProblem" required></textarea></label>
          <label><span>Ideia de vídeo ligada</span><input id="npVideo" required></label>
          <label><span>Link do GitHub (opcional)</span><input id="npRepo" placeholder="https://github.com/gillemosai/..."></label>
          <button class="btn btn-primary" type="submit">Salvar Projeto</button>
        </form>
      `);
      document.getElementById("addProjForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        realState.projects.push({
          id: uid("p"),
          name: document.getElementById("npName").value.trim(),
          problem: document.getElementById("npProblem").value.trim(),
          videoIdea: document.getElementById("npVideo").value.trim(),
          repoUrl: document.getElementById("npRepo").value.trim(),
          checks: { code: false, readme: false, demo: false, linkedin: false }
        });
        await persist();
        closeModal();
        renderAll();
      });
    });

    // Diagnóstico IA
    document.getElementById("diagnosticForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = {
        niche: document.getElementById("diagNiche").value.trim(),
        offer: document.getElementById("diagOffer").value.trim(),
        dailyMinutes: Number(document.getElementById("diagTime").value) || 90,
        bottleneck: document.getElementById("diagBottleneck").value,
        format: document.getElementById("diagFormat").value,
        goal: Number(document.getElementById("diagGoal").value) || 3500
      };
      lastGeneratedPlan = buildDiagnosticPlan(input);
      paintDiagnosticResult(lastGeneratedPlan);
      if (!demoMode) {
        realState.diagnostic = input;
        await persist();
      }
      showToast("Diagnóstico pronto! Clique em Aplicar Plano se quiser atualizar sua checklist.");
    });

    document.getElementById("applyDiagPlanBtn").addEventListener("click", async () => {
      if (guardDemoEdit()) return;
      const input = {
        niche: document.getElementById("diagNiche").value.trim(),
        offer: document.getElementById("diagOffer").value.trim(),
        dailyMinutes: Number(document.getElementById("diagTime").value) || 90,
        bottleneck: document.getElementById("diagBottleneck").value,
        format: document.getElementById("diagFormat").value,
        goal: Number(document.getElementById("diagGoal").value) || 3500
      };
      lastGeneratedPlan = buildDiagnosticPlan(input);
      realState.diagnostic = input;
      realState.profile.monthlyGoal = input.goal;
      realState.tasks = lastGeneratedPlan.tasks;
      await persist();
      renderAll();
      switchTab("hoje");
      showToast("Plano personalizado aplicado à sua rotina diária!");
    });

    // Desempenho Diário (Registrar hoje, NotebookLM e CSV para Google Sheets)
    document.getElementById("logDayForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (guardDemoEdit()) return;
      if (!Array.isArray(realState.history)) realState.history = [];
      const today = getTodayISO();
      const tasksDone = realState.tasks.filter((t) => t.done).length;
      const tasksTotal = realState.tasks.length;
      const pct = tasksTotal ? Math.round((tasksDone / tasksTotal) * 100) : 0;
      const videosPublished = realState.videos.filter((v) => v.status === "Publicado").length;
      const revenue = realState.leads.filter((l) => l.stage === "fechado").reduce((a, b) => a + (Number(b.value) || 0), 0);
      const entry = {
        date: today,
        tasksDone,
        tasksTotal,
        pct,
        videosPublished,
        outreach: Number(document.getElementById("logOutreach").value) || 0,
        revenue,
        highlight: document.getElementById("logHighlight").value.trim()
      };
      const idx = realState.history.findIndex((h) => h.date === today);
      if (idx >= 0) realState.history[idx] = entry;
      else realState.history.push(entry);
      await persist();
      renderPerformance();
      showToast("Resumo de hoje salvo no histórico!");
    });

    document.getElementById("copyNotebookLmBtn").addEventListener("click", () => {
      copyText(buildNotebookLmReport(), "Relatório copiado! Cole como fonte no NotebookLM.");
    });

    document.getElementById("exportCsvBtn").addEventListener("click", () => {
      const st = getState();
      const rows = [
        ["Data", "Tarefas Feitas", "Total Tarefas", "% Concluido", "Videos Publicados", "Abordagens", "Faturamento R$", "Destaque"]
      ];
      (st.history || []).forEach((h) => {
        rows.push([
          h.date,
          h.tasksDone,
          h.tasksTotal,
          `${h.pct}%`,
          h.videosPublished,
          h.outreach,
          h.revenue,
          `"${String(h.highlight || "").replace(/"/g, '""')}"`
        ]);
      });
      const csv = rows.map((r) => r.join(",")).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `gil-creator-os-desempenho-${getTodayISO()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("CSV baixado! Pronto para importar no Google Sheets.");
    });

    // Configurações
    document.getElementById("settingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (guardDemoEdit()) return;
      realState.profile.name = document.getElementById("cfgName").value.trim() || "Gil";
      realState.profile.handle = document.getElementById("cfgHandle").value.trim() || "@gillemosai";
      realState.profile.monthlyGoal = Number(document.getElementById("cfgGoal").value) || 3500;
      realState.profile.motto = document.getElementById("cfgMotto").value.trim();
      realState.profile.googleSheetUrl = document.getElementById("cfgSheetUrl").value.trim();
      await persist();
      renderAll();
      showToast("Configurações salvas!");
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(realState, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `gil-creator-os-planner-backup-${getTodayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup baixado!");
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.profile || !Array.isArray(parsed.tasks)) {
            throw new Error("Formato inválido");
          }
          realState = parsed;
          demoMode = false;
          await persist();
          renderAll();
          showToast("Backup importado com sucesso!");
        } catch (_) {
          showToast("Arquivo inválido. Selecione um backup do Gil CreatorOS Planner.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetDemoBtn").addEventListener("click", async () => {
      if (!confirm("Restaurar os dados iniciais do Gil CreatorOS Planner? (Faça um backup antes se quiser guardar suas edições.)")) return;
      realState = window.CreatorStorage.deepClone(window.CREATOR_OS_DEFAULTS.personal);
      demoMode = false;
      await persist();
      renderAll();
      showToast("Dados restaurados para o padrão inicial.");
    });
  }

  async function init() {
    loadFontScale();
    realState = await window.CreatorStorage.load();
    updateStreakIfNeeded();
    await persist();
    wireEvents();
    renderAll();

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
