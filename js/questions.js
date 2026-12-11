const DEFAULT_SCENARIOS = [
  {
    "id": 1,
    "title": "Chamado aberto pela área administrativa da organização fictícia",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Chamado aberto pela área administrativa da organização fictícia. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Chamado recém-registrado",
      "Ainda sem responsável",
      "Fluxo não iniciou"
    ],
    "correctStatus": "Novo",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Novo",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Novo.",
    "score": 10
  },
  {
    "id": 2,
    "title": "Analista da TI assumiu o atendimento do chamado",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Analista da TI assumiu o atendimento do chamado. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Já existe responsável definido",
      "Ainda não iniciou a análise",
      "Chamado saiu da fila geral"
    ],
    "correctStatus": "Atribuído",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Atribuído",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Atribuído.",
    "score": 10
  },
  {
    "id": 3,
    "title": "Falha em acesso ao sistema da unidade administrativa está sendo analisada",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Falha em acesso ao sistema da unidade administrativa está sendo analisada. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Diagnóstico técnico em andamento",
      "Analista já iniciou atuação",
      "Há ação ativa no chamado"
    ],
    "correctStatus": "Em atendimento",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Em atendimento",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Em atendimento.",
    "score": 15
  },
  {
    "id": 4,
    "title": "Solicitação da unidade regional depende de retorno do usuário",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Solicitação da unidade regional depende de retorno do usuário. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Aguardando informação do solicitante",
      "Analista não consegue avançar",
      "Sem nova ação até retorno"
    ],
    "correctStatus": "Suspenso",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Suspenso",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Suspenso.",
    "score": 15
  },
  {
    "id": 5,
    "title": "Erro no sistema do unidade de serviços foi corrigido",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Erro no sistema do unidade de serviços foi corrigido. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Solução já aplicada",
      "Falta confirmação do usuário",
      "Atendimento técnico concluído"
    ],
    "correctStatus": "Resolvido",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Resolvido",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Resolvido.",
    "score": 15
  },
  {
    "id": 6,
    "title": "Usuário confirmou que o problema foi resolvido",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Usuário confirmou que o problema foi resolvido. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Validação concluída",
      "Sem pendências",
      "Encerramento permitido"
    ],
    "correctStatus": "Fechado",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Fechado",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Fechado.",
    "score": 10
  },
  {
    "id": 7,
    "title": "Solicitação de acesso chegou fora do horário e ficou na fila",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Solicitação de acesso chegou fora do horário e ficou na fila. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Sem triagem ainda",
      "Nenhum responsável",
      "Recém-aberto"
    ],
    "correctStatus": "Novo",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Novo",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Novo.",
    "score": 10
  },
  {
    "id": 8,
    "title": "Chamado foi redistribuído para outro analista da equipe",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Chamado foi redistribuído para outro analista da equipe. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Houve troca de responsável",
      "Ainda sem atuação nova",
      "Fila técnica direcionada"
    ],
    "correctStatus": "Atribuído",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Atribuído",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Atribuído.",
    "score": 10
  },
  {
    "id": 9,
    "title": "Equipe iniciou correção em sistema interno da organização fictícia",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Equipe iniciou correção em sistema interno da organização fictícia. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Execução em andamento",
      "Tratativa ativa",
      "Ainda sem solução final"
    ],
    "correctStatus": "Em atendimento",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Em atendimento",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Em atendimento.",
    "score": 15
  },
  {
    "id": 10,
    "title": "Dependência de fornecedor para ajuste em link de dados",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Dependência de fornecedor para ajuste em link de dados. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Ação depende de terceiro",
      "Equipe interna aguardando",
      "Sem avanço imediato"
    ],
    "correctStatus": "Suspenso",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Suspenso",
      "Difícil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Suspenso.",
    "score": 20
  },
  {
    "id": 11,
    "title": "Acesso ao módulo da unidade de operações foi restabelecido",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Acesso ao módulo da unidade de operações foi restabelecido. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Serviço voltou a funcionar",
      "Aguardando aceite",
      "Correção aplicada"
    ],
    "correctStatus": "Resolvido",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Resolvido",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Resolvido.",
    "score": 15
  },
  {
    "id": 12,
    "title": "Solicitante validou restauração do serviço corporativo",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Solicitante validou restauração do serviço corporativo. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Validação registrada",
      "Fluxo concluído",
      "Pode encerrar"
    ],
    "correctStatus": "Fechado",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Fechado",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Fechado.",
    "score": 10
  },
  {
    "id": 13,
    "title": "Incidente aberto pelo gabinete ainda não foi triado",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Incidente aberto pelo gabinete ainda não foi triado. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Chamado sem responsável",
      "Sem análise iniciada",
      "Permanece na fila inicial"
    ],
    "correctStatus": "Novo",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Novo",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Novo.",
    "score": 10
  },
  {
    "id": 14,
    "title": "Supervisor direcionou o chamado para analista específico",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Supervisor direcionou o chamado para analista específico. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Responsável definido",
      "Atendimento ainda não começou",
      "Fluxo saiu do novo"
    ],
    "correctStatus": "Atribuído",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Atribuído",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Atribuído.",
    "score": 10
  },
  {
    "id": 15,
    "title": "Equipe de suporte investiga lentidão no sistema corporativo",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Equipe de suporte investiga lentidão no sistema corporativo. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Diagnóstico técnico ativo",
      "Problema ainda existe",
      "Tratativa em curso"
    ],
    "correctStatus": "Em atendimento",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Em atendimento",
      "Difícil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Em atendimento.",
    "score": 20
  },
  {
    "id": 16,
    "title": "Chamado está parado aguardando resposta da unidade regional",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Chamado está parado aguardando resposta da unidade regional. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Sem retorno do usuário",
      "Analista depende da unidade",
      "Fluxo deve aguardar"
    ],
    "correctStatus": "Suspenso",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Suspenso",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Suspenso.",
    "score": 15
  },
  {
    "id": 17,
    "title": "Correção aplicada no acesso ao e-mail institucional",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Correção aplicada no acesso ao e-mail institucional. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Erro já corrigido",
      "Aguardando confirmação do usuário",
      "Ainda não pode fechar"
    ],
    "correctStatus": "Resolvido",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Resolvido",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Resolvido.",
    "score": 10
  },
  {
    "id": 18,
    "title": "Usuário respondeu confirmando funcionamento do e-mail",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Usuário respondeu confirmando funcionamento do e-mail. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Validação final recebida",
      "Encerramento permitido",
      "Sem nova ação"
    ],
    "correctStatus": "Fechado",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Fechado",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Fechado.",
    "score": 10
  },
  {
    "id": 19,
    "title": "Novo chamado de solicitação de acesso a pasta compartilhada",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Novo chamado de solicitação de acesso a pasta compartilhada. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Requisição recém-aberta",
      "Sem dono definido",
      "Ainda não triada"
    ],
    "correctStatus": "Novo",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Novo",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Novo.",
    "score": 10
  },
  {
    "id": 20,
    "title": "Solicitação foi capturada pela equipe de atendimento",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Solicitação foi capturada pela equipe de atendimento. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Chamado assumido",
      "Ainda não houve execução",
      "Responsável definido"
    ],
    "correctStatus": "Atribuído",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Atribuído",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Atribuído.",
    "score": 10
  },
  {
    "id": 21,
    "title": "Incidente crítico de autenticação geral em andamento",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Incidente crítico de autenticação geral em andamento. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Impacto coletivo",
      "Equipe já atuando",
      "Solução ainda não concluída"
    ],
    "correctStatus": "Em atendimento",
    "resolutionType": "Fluxo ITIL",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Em atendimento",
      "Crítico",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Em atendimento.",
    "score": 25
  },
  {
    "id": 22,
    "title": "Falha de banco de dados depende do time especializado externo",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Falha de banco de dados depende do time especializado externo. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Dependência externa",
      "Sem avanço interno imediato",
      "Aguardando atuação de terceiro"
    ],
    "correctStatus": "Suspenso",
    "resolutionType": "Fluxo ITIL",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Suspenso",
      "Crítico",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Suspenso.",
    "score": 25
  },
  {
    "id": 23,
    "title": "Serviço principal voltou após intervenção técnica",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Serviço principal voltou após intervenção técnica. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Restauração concluída",
      "Usuário ainda precisa validar",
      "Fluxo pré-fechamento"
    ],
    "correctStatus": "Resolvido",
    "resolutionType": "Fluxo ITIL",
    "critical": true,
    "difficulty": "Crítico",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Resolvido",
      "Crítico",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Resolvido.",
    "score": 25
  },
  {
    "id": 24,
    "title": "Gestor confirmou restabelecimento total do serviço crítico",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Gestor confirmou restabelecimento total do serviço crítico. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Validação final concluída",
      "Sem pendências",
      "Encerramento correto"
    ],
    "correctStatus": "Fechado",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Fechado",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Fechado.",
    "score": 15
  },
  {
    "id": 25,
    "title": "Chamado criado para ajuste de cadastro no sistema",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Chamado criado para ajuste de cadastro no sistema. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Sem analista vinculado",
      "Ainda não tratado",
      "Fluxo inicial"
    ],
    "correctStatus": "Novo",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Novo",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Novo.",
    "score": 10
  },
  {
    "id": 26,
    "title": "Analista assumiu chamado de cadastro para tratamento",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Analista assumiu chamado de cadastro para tratamento. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Responsável definido",
      "Sem execução técnica ainda",
      "Saiu da fila inicial"
    ],
    "correctStatus": "Atribuído",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Atribuído",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Atribuído.",
    "score": 10
  },
  {
    "id": 27,
    "title": "Analista executa testes no problema relatado",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Analista executa testes no problema relatado. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Teste em andamento",
      "Análise ativa",
      "Atendimento em curso"
    ],
    "correctStatus": "Em atendimento",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Em atendimento",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Em atendimento.",
    "score": 15
  },
  {
    "id": 28,
    "title": "Chamado aguarda aprovação de outra área da organização fictícia",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Chamado aguarda aprovação de outra área da organização fictícia. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Dependência interna",
      "Sem autonomia total do analista",
      "Aguardando retorno formal"
    ],
    "correctStatus": "Suspenso",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Difícil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Suspenso",
      "Difícil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Suspenso.",
    "score": 20
  },
  {
    "id": 29,
    "title": "Solução enviada ao usuário e aplicada com sucesso",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Solução enviada ao usuário e aplicada com sucesso. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Ação concluída",
      "Ainda falta validação",
      "Não deve fechar direto"
    ],
    "correctStatus": "Resolvido",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Médio",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Resolvido",
      "Médio",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Resolvido.",
    "score": 15
  },
  {
    "id": 30,
    "title": "Usuário encerrou a validação e confirmou o atendimento",
    "user": "Unidade fictícia",
    "channel": "Portal",
    "description": "Usuário encerrou a validação e confirmou o atendimento. Defina o status ITIL correto do chamado no fluxo operacional.",
    "clues": [
      "Fluxo concluído",
      "Sem pendência",
      "Encerramento permitido"
    ],
    "correctStatus": "Fechado",
    "resolutionType": "Fluxo ITIL",
    "critical": false,
    "difficulty": "Fácil",
    "time": 60,
    "steps": [
      "Analisar o contexto do chamado",
      "Verificar o estágio atual do fluxo",
      "Escolher o status correto no ITSM"
    ],
    "examples": [
      "Fechado",
      "Fácil",
      "ITIL"
    ],
    "reason": "O status correto neste momento é: Fechado.",
    "score": 10
  }
];