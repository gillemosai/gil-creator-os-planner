/**
 * Dados iniciais (Padrão do Gil + Modo Demonstração para vídeos de vendas e GitHub).
 */
window.CREATOR_OS_DEFAULTS = {
  personal: {
    profile: {
      name: "Gil",
      handle: "@gillemosai",
      monthlyGoal: 3500,
      motto: "Um passo real por dia vale mais que perfeição.",
      googleSheetUrl: "",
      streakDays: 1,
      lastActiveDate: null
    },
    tasks: [
      {
        id: "t1",
        block: "conteudo",
        title: "Escolher o vídeo de hoje na grade dos 7 e gerar o roteiro pronto",
        meta: "15 min · Aba 7 Vídeos",
        done: false
      },
      {
        id: "t2",
        block: "conteudo",
        title: "Produzir ou revisar a edição (animado com voz clonada ou gravação curta)",
        meta: "30–45 min · Sem perfeccionismo",
        done: false
      },
      {
        id: "t3",
        block: "conteudo",
        title: "Publicar no Instagram + YouTube Shorts + LinkedIn com CTA de comentário",
        meta: "10 min · 1 vídeo vale por 3 redes",
        done: false
      },
      {
        id: "t4",
        block: "vendas",
        title: "Responder todos os comentários e Directs usando os scripts prontos",
        meta: "10 min · Aba Vendas & Scripts",
        done: false
      },
      {
        id: "t5",
        block: "vendas",
        title: "Enviar 5 mensagens personalizadas com o Showreel ou Demo de Automação",
        meta: "15 min · Clínicas, escritórios ou criadores",
        done: false
      },
      {
        id: "t6",
        block: "vendas",
        title: "Atualizar 1 lead no Mini CRM ou fazer 1 follow-up educado",
        meta: "5 min · O dinheiro está no retorno",
        done: false
      },
      {
        id: "t7",
        block: "portfolio",
        title: "Avançar 1 item de um projeto real que vai para o GitHub",
        meta: "20 min · Código, print ou README",
        done: false
      },
      {
        id: "t8",
        block: "portfolio",
        title: "Postar 1 bastidor técnico no LinkedIn mostrando o problema resolvido",
        meta: "10 min · Atrai recrutadores e clientes B2B",
        done: false
      }
    ],
    videos: [
      {
        id: "v1",
        day: "Segunda",
        pillar: "Alcance",
        format: "100% Animado + Voz Clonada",
        title: "Como ativar o Muse da Meta no Brasil (mesmo se ainda não apareceu para você)",
        hook: "A Meta liberou uma IA nova no Brasil que quase ninguém sabe ativar ainda — olha o que fazer hoje.",
        cta: "Comenta MUSE que eu te mando o passo a passo completo no Direct.",
        keyword: "MUSE",
        status: "Roteiro",
        notes: "Assunto quente no Brasil; explicar o que já está liberado oficialmente e como conferir/atualizar a conta."
      },
      {
        id: "v2",
        day: "Terça",
        pillar: "Prova Real",
        format: "Tela + Voz Clonada",
        title: "Criei um Atendente com IA para WhatsApp que responde clientes 24h",
        hook: "Quantos clientes você já perdeu por demorar 20 minutos para responder no WhatsApp?",
        cta: "Comenta WHATS se você quer ver como funciona ou montar um para o seu negócio.",
        keyword: "WHATS",
        status: "Ideia",
        notes: "Mostrar conversa real de teste respondendo preço, horário e agendamento automaticamente."
      },
      {
        id: "v3",
        day: "Quarta",
        pillar: "Alcance",
        format: "100% Animado + Tela",
        title: "Como usar o Copilot para automatizar tarefas chatas no Windows (mesmo na conta Free)",
        hook: "Você usa Windows todo dia e ainda faz isso na mão? O Copilot grátis resolve em 10 segundos.",
        cta: "Salva esse vídeo e comenta COPILOT para receber a lista de comandos prontos.",
        keyword: "COPILOT",
        status: "Ideia",
        notes: "Focar em 3 automações práticas que qualquer pessoa de escritório usa no dia a dia."
      },
      {
        id: "v4",
        day: "Quinta",
        pillar: "Prova Real",
        format: "Tela + Você (abertura 5s)",
        title: "Automação Jurídica na prática: NotebookLM + fluxo organizado para petições online",
        hook: "Advogado que ainda lê 120 páginas de processo na mão para montar rascunho está perdendo horas todo dia.",
        cta: "Comenta JURIDICO que eu te mostro como estruturo esse fluxo sob medida.",
        keyword: "JURIDICO",
        status: "Ideia",
        notes: "Mostrar documentos reais de exemplo no NotebookLM gerando resumo, cronologia e pontos-chave para revisão humana."
      },
      {
        id: "v5",
        day: "Sexta",
        pillar: "Alcance",
        format: "100% Animado + Voz Clonada",
        title: "Como usar recursos avançados da Microsoft e Azure de graça (pelos caminhos oficiais)",
        hook: "Muita gente acha que precisa pagar caro para aprender Azure e automação na Microsoft — não precisa.",
        cta: "Comenta AZURE que eu te mando o guia com os programas oficiais gratuitos (Estudantes, Free Tier e Dev).",
        keyword: "AZURE",
        status: "Ideia",
        notes: "Ensinar exclusivamente os caminhos oficiais (Azure Free Account, Microsoft Learn Sandbox e Azure for Students para quem tem matrícula válida)."
      },
      {
        id: "v6",
        day: "Sábado",
        pillar: "YouTube",
        format: "YouTube 16:9 + Corte 9:16",
        title: "Criei um Agente de IA que entrega todo dia notícias, súmulas e novas jurisprudências",
        hook: "Imagine acordar todo dia com um resumo limpo das súmulas e decisões novas da sua área direto no celular.",
        cta: "Quer implementar um agente assim no seu escritório? Link na bio e no primeiro comentário.",
        keyword: "AGENTE",
        status: "Ideia",
        notes: "Vira vídeo longo no YouTube + corte de 60s para Reels/Shorts + repositório público no GitHub."
      },
      {
        id: "v7",
        day: "Domingo",
        pillar: "Oferta",
        format: "Showreel + Bastidor",
        title: "Eu construí um Planner com IA que abre sozinho quando ligo o PC (e liberei no GitHub)",
        hook: "Cansado de abrir o PC sem saber o que postar nem como vender? Criei meu próprio sistema em 1 dia.",
        cta: "Comenta PLANNER que eu te mando o link do projeto — e se quiser um sistema ou vídeo assim, chama no Direct.",
        keyword: "PLANNER",
        status: "Pronto",
        notes: "Usar o Modo Demo do próprio Gil CreatorOS Planner na tela! Atrai clientes, compradores e recrutadores."
      }
    ],
    offers: [
      {
        id: "o1",
        name: "Vinhetas & Vídeos Animados com IA",
        tag: "Dinheiro Rápido",
        price: "R$ 350 – R$ 900",
        delivery: "Entrega em 2 a 4 dias",
        description: "Abertura épica, assinatura animada de logo ou Reels profissional com motion graphics para empresas e criadores."
      },
      {
        id: "o2",
        name: "Atendente com IA no WhatsApp",
        tag: "Maior Ticket",
        price: "R$ 1.200 – R$ 2.500",
        delivery: "Implantação em 5 a 7 dias",
        description: "Configuração de atendimento automatizado 24h para clínicas, barbearias, escritórios e prestadores de serviço."
      },
      {
        id: "o3",
        name: "Automação Jurídica & Agentes Diários",
        tag: "B2B / Escritórios",
        price: "R$ 1.500 – R$ 3.500",
        delivery: "Sob medida + acompanhamento",
        description: "Fluxos com NotebookLM, organização de peças/documentos e agente automático de monitoramento de jurisprudência."
      },
      {
        id: "o4",
        name: "Implantação de Apps Prontos",
        tag: "Recorrência",
        price: "R$ 97 – R$ 297/mês",
        delivery: "Setup rápido",
        description: "Personalização e entrega dos sistemas já criados: Gil JuriVault, Gil BarberTalk, Gil OdontoCau ou Gil CreatorOS Planner."
      }
    ],
    scripts: [
      {
        id: "s1",
        title: "Abordagem leve — Vinhetas e Vídeos com IA (Instagram Direct)",
        channel: "Instagram Direct",
        body: "Olá [Nome], tudo bem? Vi seu perfil aqui e gostei muito do trabalho de vocês na área de [área].\n\nEu trabalho criando vinhetas animadas e vídeos curtos com IA para marcas se destacarem no Reels. Fiz um vídeo de 40s mostrando alguns estilos prontos.\n\nPosso te mandar o link sem compromisso só para você ver como ficaria com a logo de vocês?"
      },
      {
        id: "s2",
        title: "Abordagem B2B — Automação para Advogados (LinkedIn / WhatsApp)",
        channel: "LinkedIn / WhatsApp",
        body: "Olá Dr(a). [Nome], tudo bem?\n\nDesenvolvo automações práticas com IA voltadas para rotina jurídica (como resumos estruturados de documentos com NotebookLM e um agente que entrega todo dia notícias e súmulas da área).\n\nSe fizer sentido para o escritório economizar horas de triagem toda semana, posso te mostrar uma demonstração rápida de 2 minutos. Topa dar uma olhada?"
      },
      {
        id: "s3",
        title: "Resposta quando alguém comenta a palavra-chave no Reels",
        channel: "Instagram Direct",
        body: "Opa [Nome]! Vi seu comentário lá no vídeo, obrigado por acompanhar!\n\nAqui está o material que prometi: [LINK]\n\nMe diz uma coisa rápida: você está querendo aplicar isso para o seu próprio negócio/trabalho ou só estudando IA por enquanto? (Se for para negócio, te dou uma dica direta pro seu caso!)"
      },
      {
        id: "s4",
        title: "Follow-up educado (3 dias depois, sem ser chato)",
        channel: "WhatsApp / Direct",
        body: "Oi [Nome], passando rapidinho sem querer tomar seu tempo!\n\nVocê chegou a dar uma olhada naquela demonstração que te enviei? Se agora não for o momento, sem problema nenhum — fico à disposição quando quiser tirar isso do papel."
      },
      {
        id: "s5",
        title: "Como passar o preço com segurança (sem travar)",
        channel: "WhatsApp / Reunião",
        body: "Pelo que você me contou, o caminho mais rápido e seguro para resolver isso é o seguinte:\n\n1. Eu monto e testo tudo funcionando em [X] dias.\n2. Te entrego pronto para usar + um vídeo curto ensinando sua equipe.\n\nO investimento fica em R$ [VALOR] (pode ser 50% para iniciar e 50% na entrega aprovada). Se ficar bom para você, já reservo essa semana na minha agenda!"
      }
    ],
    leads: [
      {
        id: "l1",
        name: "Exemplo: Escritório Silva & Mendes",
        channel: "LinkedIn",
        offer: "Automação Jurídica",
        value: 1800,
        stage: "contato",
        note: "Substitua este card pelos seus primeiros 5 contatos de hoje!"
      }
    ],
    projects: [
      {
        id: "p1",
        name: "Gil CreatorOS Planner — Daily Growth & Sales",
        problem: "Criadores e devs autônomos travam na hora de manter constância de vídeos, vender serviços e documentar portfólio.",
        videoIdea: "Criei o Gil CreatorOS Planner: abre sozinho ao ligar o PC e organiza meus vídeos e vendas",
        repoUrl: "https://github.com/gillemosai/gil-creator-os-planner",
        checks: {
          code: true,
          readme: true,
          demo: true,
          linkedin: false
        }
      },
      {
        id: "p2",
        name: "WhatsApp AI Attendant Starter",
        problem: "Pequenos negócios perdem clientes por demorar para responder dúvidas básicas no WhatsApp.",
        videoIdea: "Criei um atendente com IA para WhatsApp que responde 24h",
        repoUrl: "",
        checks: {
          code: false,
          readme: false,
          demo: false,
          linkedin: false
        }
      },
      {
        id: "p3",
        name: "Radar Jurídico — Agente Diário de Súmulas e Jurisprudência",
        problem: "Advogados gastam tempo demais acompanhando atualizações, notícias e decisões em vários portais.",
        videoIdea: "Agente de IA que entrega todo dia notícias e novas jurisprudências no celular",
        repoUrl: "",
        checks: {
          code: false,
          readme: false,
          demo: false,
          linkedin: false
        }
      },
      {
        id: "p4",
        name: "Fluxo Jurídico + NotebookLM (Guia & Templates)",
        problem: "Organizar documentos extensos e preparar estrutura inicial de peças consome horas repetitivas.",
        videoIdea: "Como conectar documentos no NotebookLM ao fluxo de petições online",
        repoUrl: "",
        checks: {
          code: false,
          readme: false,
          demo: false,
          linkedin: false
        }
      }
    ],
    studioSteps: [
      {
        id: "st1",
        step: "Passo 1",
        title: "Motor de Edição & Motion (HyperFrames + FFmpeg)",
        cost: "R$ 0 · Windows e Linux",
        summary: "Corta pausas automaticamente, aplica legenda destaque, efeitos sonoros e renderiza Reels 9:16 e YouTube 16:9.",
        action: "Instalar Node.js, Python 3 e FFmpeg; configurar a pasta padrão de trilhas, logos e CTA final reutilizável.",
        done: true
      },
      {
        id: "st2",
        step: "Passo 2",
        title: "Clone de Voz Grátis no PC (Qwen3-TTS)",
        cost: "R$ 0 · Local na GPU",
        summary: "Gera narrações naturais com a sua própria voz a partir de um áudio limpo de 15 segundos, sem mensalidade.",
        action: "Gravar 1 áudio limpo de referência + manter dicionário de pronúncia (Reels, GitHub, ChatGPT, @handle).",
        done: true
      },
      {
        id: "st3",
        step: "Passo 3",
        title: "Cenas & Imagens Cinematográficas (ComfyUI + Z-Image / Wan)",
        cost: "R$ 0 · Local (6 GB VRAM+)",
        summary: "Cria aberturas marcantes e cenas animadas exclusivas para Reels de alto impacto e showreels vendáveis.",
        action: "Instalar ComfyUI Desktop, baixar Z-Image Turbo (imagem) e Wan 2.2 5B (vídeo) com modelos compartilhados.",
        done: true
      },
      {
        id: "st4",
        step: "Passo 4",
        title: "Avatar Falante Natural (MuseTalk 1.5 sobre vídeo real)",
        cost: "R$ 0 · Local (6 GB VRAM)",
        summary: "Em vez de animar foto parada, usa 1 vídeo real seu de 45s e sincroniza apenas a boca com a voz clonada.",
        action: "Gravar 1 vídeo base olhando para a câmera em boa luz e rodar MuseTalk 1.5 em FP16 para máxima naturalidade.",
        done: false
      },
      {
        id: "st5",
        step: "Passo 5",
        title: "Capas & Thumbnails Bento Neon (9:16, 4:5 e 16:9)",
        cost: "R$ 0 · HTML/CSS + Foto limpa",
        summary: "Gera automaticamente as 3 capas de cada vídeo com visual profissional de agência em menos de 1 minuto.",
        action: "Usar template HTML/CSS com borda neon azul, título branco + ouro e área segura para feed e YouTube.",
        done: true
      }
    ],
    diagnostic: {
      niche: "IA aplicada, automações (WhatsApp e jurídico) e vídeos com IA",
      offer: "Vinhetas animadas com IA + Automações de WhatsApp e rotina jurídica",
      dailyMinutes: 90,
      bottleneck: "vender",
      format: "misto",
      goal: 3500
    },
    history: [
      {
        date: "2026-12-11",
        tasksDone: 1,
        tasksTotal: 8,
        pct: 13,
        videosPublished: 0,
        outreach: 0,
        revenue: 0,
        highlight: "Lançamento do Gil CreatorOS Planner no GitHub e instalação na barra do PC."
      }
    ]
  },

  demo: {
    profile: {
      name: "Gil",
      handle: "@gillemosai",
      monthlyGoal: 5000,
      motto: "Consistência diária + solução real = liberdade profissional.",
      streakDays: 14,
      lastActiveDate: null
    },
    tasks: [
      { id: "dt1", block: "conteudo", title: "Gerar roteiro viral do vídeo de hoje (Atendente WhatsApp IA)", meta: "15 min · Concluído", done: true },
      { id: "dt2", block: "conteudo", title: "Renderizar cena 3D + voz clonada e conferir no celular", meta: "35 min · Concluído", done: true },
      { id: "dt3", block: "conteudo", title: "Publicar Reels + Shorts + corte no LinkedIn", meta: "10 min · Agendado 18h", done: false },
      { id: "dt4", block: "vendas", title: "Responder 12 comentários com palavra-chave WHATS", meta: "10 min · Concluído", done: true },
      { id: "dt5", block: "vendas", title: "Enviar 5 demos personalizadas para escritórios e clínicas", meta: "15 min · Concluído", done: true },
      { id: "dt6", block: "vendas", title: "Fazer follow-up de 2 propostas enviadas essa semana", meta: "5 min · Pendente", done: false },
      { id: "dt7", block: "portfolio", title: "Publicar release v1.0 do Gil CreatorOS Planner no GitHub Pages", meta: "20 min · Concluído", done: true },
      { id: "dt8", block: "portfolio", title: "Escrever post técnico no LinkedIn com print do painel", meta: "10 min · Pendente", done: false }
    ],
    videos: [
      {
        id: "dv1",
        day: "Segunda",
        pillar: "Alcance",
        format: "100% Animado + Voz Clonada",
        title: "Como ativar o Muse da Meta no Brasil (e preparar sua conta)",
        hook: "A Meta liberou uma IA nova no Brasil que quase ninguém sabe ativar ainda — olha o passo a passo.",
        cta: "Comenta MUSE que eu te mando o guia no Direct.",
        keyword: "MUSE",
        status: "Publicado",
        notes: "42 mil visualizações · 180 comentários"
      },
      {
        id: "dv2",
        day: "Terça",
        pillar: "Prova Real",
        format: "Tela + Voz Clonada",
        title: "Atendente com IA no WhatsApp respondendo clientes em 3 segundos",
        hook: "Quantas vendas você já perdeu por demorar 20 minutos para responder no WhatsApp?",
        cta: "Comenta WHATS para ver a demo funcionando ao vivo.",
        keyword: "WHATS",
        status: "Publicado",
        notes: "3 pedidos de orçamento no Direct"
      },
      {
        id: "dv3",
        day: "Quarta",
        pillar: "Alcance",
        format: "100% Animado + Tela",
        title: "3 automações grátis com Copilot no Windows que economizam 1h/dia",
        hook: "Você ainda faz isso na mão no Windows? O Copilot gratuito resolve em 10 segundos.",
        cta: "Comenta COPILOT para receber os prompts prontos.",
        keyword: "COPILOT",
        status: "Publicado",
        notes: "Alto índice de salvamento"
      },
      {
        id: "dv4",
        day: "Quinta",
        pillar: "Prova Real",
        format: "Tela + Abertura 5s",
        title: "Automação Jurídica: NotebookLM + Fluxo de Petições na prática",
        hook: "Analisar 120 páginas de processo na mão acabou — olha esse fluxo com NotebookLM.",
        cta: "Comenta JURIDICO que eu te mostro como montar no seu escritório.",
        keyword: "JURIDICO",
        status: "Pronto",
        notes: "Pronto para postar às 18h"
      },
      {
        id: "dv5",
        day: "Sexta",
        pillar: "Alcance",
        format: "100% Animado",
        title: "Recursos avançados da Microsoft & Azure grátis pelos canais oficiais",
        hook: "Dá para aprender Azure e automação sem pagar nada usando os programas oficiais da Microsoft.",
        cta: "Comenta AZURE que eu envio a lista oficial.",
        keyword: "AZURE",
        status: "Produção",
        notes: "Voz clonada aprovada"
      },
      {
        id: "dv6",
        day: "Sábado",
        pillar: "YouTube",
        format: "YouTube 16:9 + Corte 9:16",
        title: "Agente de IA que entrega súmulas e novas jurisprudências todo dia",
        hook: "Acorde todo dia com um resumo limpo das decisões mais recentes da sua área.",
        cta: "Link do repositório e da consultoria na descrição.",
        keyword: "AGENTE",
        status: "Roteiro",
        notes: "Projeto completo para GitHub + YouTube"
      },
      {
        id: "dv7",
        day: "Domingo",
        pillar: "Oferta",
        format: "Showreel + Demo",
        title: "Criei um Planner que abre ao ligar o PC e organiza vídeos + vendas",
        hook: "Eu perdia horas sem saber o que postar nem como vender — aí criei esse sistema.",
        cta: "Comenta PLANNER para testar agora.",
        keyword: "PLANNER",
        status: "Pronto",
        notes: "Vídeo principal de vendas + portfólio"
      }
    ],
    offers: [
      { id: "do1", name: "Vinhetas & Vídeos Animados com IA", tag: "Dinheiro Rápido", price: "R$ 490", delivery: "3 dias", description: "Assinatura animada + pacote de 3 aberturas prontas para Reels e YouTube." },
      { id: "do2", name: "Atendente WhatsApp com IA 24h", tag: "Mais Procurado", price: "R$ 1.800", delivery: "5 dias", description: "Triagem automática, respostas inteligentes e agendamento direto no WhatsApp." },
      { id: "do3", name: "Agente Jurídico + NotebookLM", tag: "B2B Premium", price: "R$ 2.400", delivery: "7 dias", description: "Fluxo de análise documental e monitoramento diário de súmulas e notícias." }
    ],
    scripts: [
      {
        id: "ds1",
        title: "Abordagem Direct — Vinhetas com IA",
        channel: "Instagram Direct",
        body: "Olá [Nome], tudo bem? Adorei o conteúdo de vocês! Trabalho com vinhetas animadas com IA para destacar marcas no Reels. Posso te mandar um showreel de 40s sem compromisso?"
      },
      {
        id: "ds2",
        title: "Abordagem Escritório — Automação Jurídica",
        channel: "LinkedIn",
        body: "Olá Dr(a). [Nome]! Desenvolvo agentes de IA para monitoramento diário de jurisprudência e organização de documentos. Posso te enviar uma demo de 2 minutos?"
      },
      {
        id: "ds3",
        title: "Resposta rápida de Comentário",
        channel: "Instagram Direct",
        body: "Opa [Nome]! Aqui está o link que prometi: [LINK]. Você quer aplicar isso no seu negócio ou está estudando IA? Se for para empresa, te ajudo com o caminho mais rápido!"
      }
    ],
    leads: [
      { id: "dl1", name: "Clínica Sorriso Prime", channel: "Instagram", offer: "Atendente WhatsApp IA", value: 1800, stage: "fechado", note: "Sinal pago · entrega sexta" },
      { id: "dl2", name: "Studio Apex Podcast", channel: "Direct", offer: "Pacote Vinhetas IA", value: 650, stage: "fechado", note: "Aprovado no 1º corte!" },
      { id: "dl3", name: "Advocacia Rocha & Dias", channel: "LinkedIn", offer: "Agente Jurisprudência", value: 2400, stage: "proposta", note: "Reunião de 15 min amanhã" },
      { id: "dl4", name: "Barbearia Dom Carlos", channel: "WhatsApp", offer: "BarberTalk + WhatsApp", value: 900, stage: "conversa", note: "Gostou do vídeo da demo" },
      { id: "dl5", name: "TechStore Brasil", channel: "Instagram", offer: "Showreel Vinhetas", value: 550, stage: "contato", note: "Enviado showreel hoje" }
    ],
    projects: [
      {
        id: "dp1",
        name: "Gil CreatorOS Planner — Daily Growth & Sales",
        problem: "Organizar produção semanal de vídeos, scripts de venda e portfólio local-first sem assinatura mensal.",
        videoIdea: "Criei um app que abre sozinho quando ligo o PC",
        repoUrl: "https://github.com/gillemosai/gil-creator-os-planner",
        checks: { code: true, readme: true, demo: true, linkedin: true }
      },
      {
        id: "dp2",
        name: "Radar Jurídico AI",
        problem: "Monitoramento automático diário de súmulas, notícias e jurisprudências relevantes.",
        videoIdea: "Agente de IA que me manda notícias jurídicas todo dia",
        repoUrl: "https://github.com/gillemosai",
        checks: { code: true, readme: true, demo: false, linkedin: false }
      },
      {
        id: "dp3",
        name: "WhatsApp AI Concierge",
        problem: "Responder clientes 24h com contexto do negócio e envio de agendamento.",
        videoIdea: "Atendente de WhatsApp com IA do zero",
        repoUrl: "https://github.com/gillemosai",
        checks: { code: true, readme: false, demo: true, linkedin: false }
      }
    ],
    studioSteps: [
      { id: "dst1", step: "Passo 1", title: "Motor de Edição & Motion (HyperFrames + FFmpeg)", cost: "R$ 0", summary: "Corte automático, legendas destaque e renderização 9:16 e 16:9.", action: "Configurado e validado.", done: true },
      { id: "dst2", step: "Passo 2", title: "Clone de Voz Grátis Local (Qwen3-TTS)", cost: "R$ 0", summary: "Narrações naturais sem assinatura mensal.", action: "Voz de referência aprovada.", done: true },
      { id: "dst3", step: "Passo 3", title: "Cenas 3D & IA Local (ComfyUI + Wan)", cost: "R$ 0", summary: "Aberturas cinematográficas para Reels e showreels.", action: "Modelos prontos na GPU.", done: true },
      { id: "dst4", step: "Passo 4", title: "Avatar Realista (MuseTalk 1.5 sobre vídeo real)", cost: "R$ 0", summary: "Sincronia labial em vídeo real gravado uma única vez.", action: "Em configuração final.", done: false },
      { id: "dst5", step: "Passo 5", title: "Capas Bento Neon Automáticas", cost: "R$ 0", summary: "Capas 9:16, 4:5 e 16:9 geradas em 1 clique.", action: "Template padrão ativo.", done: true }
    ],
    diagnostic: {
      niche: "IA aplicada, automações e produção de vídeo",
      offer: "Vinhetas com IA + Automações WhatsApp e Jurídicas",
      dailyMinutes: 90,
      bottleneck: "vender",
      format: "misto",
      goal: 5000
    },
    history: [
      { date: "2026-12-07", tasksDone: 5, tasksTotal: 8, pct: 63, videosPublished: 1, outreach: 5, revenue: 0, highlight: "Primeiro Reels postado e 5 mensagens enviadas no Direct." },
      { date: "2026-12-08", tasksDone: 6, tasksTotal: 8, pct: 75, videosPublished: 1, outreach: 6, revenue: 650, highlight: "Primeiro pacote de vinhetas fechado pelo Direct!" },
      { date: "2026-12-09", tasksDone: 7, tasksTotal: 8, pct: 88, videosPublished: 2, outreach: 5, revenue: 650, highlight: "Demo do WhatsApp com IA gerou 3 pedidos de orçamento." },
      { date: "2026-12-10", tasksDone: 6, tasksTotal: 8, pct: 75, videosPublished: 3, outreach: 7, revenue: 2450, highlight: "Clínica fechou implantação do Atendente WhatsApp IA!" },
      { date: "2026-12-11", tasksDone: 5, tasksTotal: 8, pct: 63, videosPublished: 3, outreach: 5, revenue: 2450, highlight: "Release do Gil CreatorOS Planner publicada no GitHub." }
    ]
  }
};
