# Gil CreatorOS Planner — Daily Growth, AI Studio & Sales

> **Transforme conhecimento técnico em rotina diária, 7 vídeos semanais, vendas organizadas e portfólio real no GitHub — 100% local-first, gratuito e instalável no Windows, Linux e celular (PWA).**

Criado por **Gil Lemos** ([gillemosai.com](https://gillemosai.com) · [@gillemosai](https://instagram.com/gillemosai) · [LinkedIn](https://linkedin.com/in/gillemosai) · [YouTube](https://youtube.com/@gillemosai)).

---

## O problema real que este projeto resolve

Muitos profissionais de tecnologia, criadores e freelancers sabem construir soluções incríveis, mas travam em três pontos:
1. **Falta de clareza diária** ao ligar o computador (sem saber qual vídeo gravar ou qual ação gera renda hoje).
2. **Dificuldade para vender** seus próprios serviços sem parecer invasivo.
3. **Produção desorganizada** entre várias ferramentas de IA, sem transformar o trabalho em vitrine para clientes e recrutadores.

O **Gil CreatorOS Planner** resolve isso em um painel leve, sem assinatura mensal, que abre automaticamente ao ligar o PC e funciona offline.

---

## Principais Recursos

- **⚡ Painel Diário em 3 Blocos:** Conteúdo (1 passo/dia) + Vendas sem Trava (20 min) + Portfólio & GitHub (20 min), com barra de progresso e contador de constância.
- **🧠 Diagnóstico Inicial com IA:** analisa nicho, oferta prioritária, tempo livre diário, gargalo e meta mensal (R$), monta a rotina ideal e gera um **Super-Prompt** pronto para continuar no Gemini, Claude ou Copilot.
- **🎬 Grade Semanal de 7 Vídeos (Método 3-2-1-1):** 3 vídeos de Alcance, 2 de Prova Real, 1 de Oferta Direta e 1 YouTube + **Gerador de Roteiro Viral (45–60s)** com gancho, legenda e 5 hashtags prontos para copiar em 1 clique.
- **💼 Vendas sem Trava + Mini CRM:** catálogo de ofertas, scripts prontos para copiar (Instagram Direct, LinkedIn, WhatsApp e follow-up) e funil visual em 4 colunas ligado à meta mensal em R$.
- **🎛️ Estúdio de Vídeo Grátis Passo a Passo:** checklist guiada para montar edição automática, voz clonada local (`Qwen3-TTS`), cenas 3D (`ComfyUI`), avatar realista (`MuseTalk 1.5`) e capas Bento Neon.
- **🤖 Kits Multi-IA prontos (`kits-ia/`):** agentes configuráveis para **Google Gemini / Antigravity**, **Claude / Claude Code** e **Microsoft / GitHub Copilot**, além do [`PROMPT-INSTALACAO-IA.md`](./PROMPT-INSTALACAO-IA.md) para qualquer IA ajudar na instalação completa.
- **👁️ Modo Demonstração / Portfólio:** oculta dados privados com 1 clique para gravar vídeos, tirar prints ou hospedar no GitHub Pages com segurança.
- **💾 Arquitetura Local-First Dual-Mode (Windows + Linux + Celular):**
  - Rodando localmente (`server.py`), salva em `data/meus-dados.json` (ignorado pelo `.gitignore` e sincronizado entre dual boot no mesmo disco).
  - Aberto estaticamente ou no **GitHub Pages**, funciona como **PWA instalável no celular e desktop** com persistência em `localStorage` + backup/importação `.json`.

---

## Como rodar em 30 segundos (zero dependências externas)

Requer apenas **Python 3** (ou abra `index.html` diretamente no navegador).

### Linux / macOS
```bash
bash abrir-planner.sh
```
Para abrir automaticamente sempre que ligar o PC:
```bash
bash ativar-ao-ligar-linux.sh
```

### Windows
Dê duplo clique em `abrir-planner.bat` (ou rode `python server.py --open`).

Para abrir automaticamente sempre que ligar o Windows:
```powershell
powershell -ExecutionPolicy Bypass -File .\ativar-ao-ligar-windows.ps1
```

### Instalação guiada por IA (Gemini, Claude ou Copilot)
Abra [`PROMPT-INSTALACAO-IA.md`](./PROMPT-INSTALACAO-IA.md), copie o prompt e cole na sua IA preferida para ela conduzir seu diagnóstico e instalar o estúdio passo a passo.

---

## Arquitetura do Projeto

```text
gil-creator-os-planner/
├── index.html                  # Interface responsiva + PWA
├── manifest.webmanifest        # Manifesto instalável (Desktop & Mobile)
├── sw.js                       # Service Worker (cache offline)
├── server.py                   # Servidor local zero-dependências (API /api/state)
├── PROMPT-INSTALACAO-IA.md     # Prompt mestre para instalação guiada por IA
├── css/styles.css              # Design system Bento Tech Neon
├── js/
│   ├── default-data.js         # Estrutura inicial + Modo Demonstração
│   ├── storage.js              # Persistência dual-mode (JSON local + localStorage)
│   └── app.js                  # Estado, Diagnóstico, Gerador de Roteiros e CRM
├── kits-ia/
│   ├── gemini/GEM_INSTRUCTIONS.md
│   ├── claude/CLAUDE.md
│   └── copilot/copilot-instructions.md
├── abrir-planner.sh / .bat
└── ativar-ao-ligar-linux.sh / windows.ps1
```

---

## English Summary (For International Recruiters)

**Gil CreatorOS Planner** is a zero-dependency, local-first PWA and desktop companion built to help technical creators and freelancers stay consistent with weekly video production, structured B2B/freelance outreach, and GitHub portfolio shipping. It features dual-mode persistence (local Python JSON API for cross-OS dual-boot sync + `localStorage` fallback for GitHub Pages/mobile PWA), a built-in diagnostic planner, a viral script generator, a lightweight sales CRM, and multi-AI agent kits for **Gemini, Claude, and Copilot**.

---

## Licença

MIT — livre para usar, estudar e adaptar. Consulte [`LICENSE`](./LICENSE).
