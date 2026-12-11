
const app = document.getElementById("app");
const state = { screen:"intro", currentIndex:0, selectedStatus:null, showResult:false, score:0, combo:0, history:[], playerName:"", timeLeft:60, timer:null, adminLogged:false, adminTab:"dashboard", editingId:null };
let scenariosData = loadScenarios();
let configData = loadConfig();

function beep(freq=440,duration=120,type="sine",volume=0.03){ try{ const ctx=new(window.AudioContext||window.webkitAudioContext)(); const osc=ctx.createOscillator(); const gain=ctx.createGain(); osc.type=type; osc.frequency.value=freq; gain.gain.value=volume; osc.connect(gain); gain.connect(ctx.destination); osc.start(); setTimeout(()=>{osc.stop();ctx.close();},duration);}catch(e){} }
function shuffleArray(array){ for(let i=array.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [array[i],array[j]]=[array[j],array[i]]; } }
function currentScenario(){ return scenariosData[state.currentIndex]; }
function getScenarioTime(sc){ return Number(sc.time || configData.globalTime || 60); }
function calcAccuracy(){ if(!state.history.length) return 0; const ok=state.history.filter(h=>h.isCorrect).length; return Math.round((ok/state.history.length)*100); }
function saveRanking(){ const ranking=loadRanking(); ranking.push({ name:state.playerName||"Analista", score:state.score, date:new Date().toLocaleString("pt-BR"), accuracy:calcAccuracy() }); ranking.sort((a,b)=>b.score-a.score); saveRankingList(ranking.slice(0,20)); }
function statusStats(){ return ITIL_OPTIONS.map(label=>{ const total=state.history.filter(h=>h.correct===label).length; const ok=state.history.filter(h=>h.correct===label&&h.isCorrect).length; return {label,total,ok,percent:total?Math.round((ok/total)*100):0}; }); }
function difficultyStats(){ return ["Fácil","Médio","Difícil","Crítico"].map(label=>{ const total=state.history.filter(h=>h.difficulty===label).length; const ok=state.history.filter(h=>h.difficulty===label&&h.isCorrect).length; return {label,total,ok,percent:total?Math.round((ok/total)*100):0}; }); }
function certificateStatus(){ return state.score >= Number(configData.passingScore??300) ? "APROVADO" : "EM DESENVOLVIMENTO"; }
function clearTimer(){ if(state.timer){ clearInterval(state.timer); state.timer=null; } }
function updateTimerUI(){ const el=document.getElementById("timerValue"); if(el) el.textContent=state.timeLeft; }
function startTimer(){ clearTimer(); const sc=currentScenario(); state.timeLeft=getScenarioTime(sc); updateTimerUI(); state.timer=setInterval(()=>{ state.timeLeft -= 1; updateTimerUI(); if(sc.critical && state.timeLeft<=5 && state.timeLeft>0) beep(900,80,"square",0.025); if(state.timeLeft<=0){ clearTimer(); if(!state.showResult){ state.selectedStatus="Tempo esgotado"; state.showResult=true; state.combo=0; state.history.push({id:sc.id,title:sc.title,chosen:"Tempo esgotado",correct:sc.correctStatus,isCorrect:false,difficulty:sc.difficulty}); render(); } } },1000); }
function startGame(){ const playerInput=document.getElementById("playerName"); state.playerName=(playerInput&&playerInput.value.trim().slice(0,80))||"Analista"; scenariosData=[...loadScenarios()]; shuffleArray(scenariosData); state.screen="game"; state.currentIndex=0; state.selectedStatus=null; state.showResult=false; state.score=0; state.combo=0; state.history=[]; render(); startTimer(); beep(480,100,"triangle",0.02); }
function chooseStatus(status){ if(state.showResult) return; state.selectedStatus=status; state.showResult=true; clearTimer(); const sc=currentScenario(); const isCorrect=status===sc.correctStatus; if(isCorrect){ const gained=Number(sc.score||10)+state.combo*2+state.timeLeft; state.score += gained; state.combo +=1; beep(620,110,"triangle",0.03); setTimeout(()=>beep(880,110,"triangle",0.03),100); } else { state.combo=0; beep(220,180,"sawtooth",0.03); } state.history.push({id:sc.id,title:sc.title,chosen:status,correct:sc.correctStatus,isCorrect,difficulty:sc.difficulty}); render(); }
function nextScenario(){ if(state.currentIndex<scenariosData.length-1){ state.currentIndex +=1; state.selectedStatus=null; state.showResult=false; render(); startTimer(); } else { state.screen="summary"; saveRanking(); clearTimer(); render(); } }
function restartGame(){ clearTimer(); state.screen="intro"; state.currentIndex=0; state.selectedStatus=null; state.showResult=false; state.score=0; state.combo=0; state.history=[]; render(); }
function printReport(){ window.print(); }
function choiceClass(status){ const sc=currentScenario(); if(!state.showResult) return ""; if(sc.correctStatus===status) return "correct"; if(state.selectedStatus===status) return "wrong"; return "dim"; }
function renderHeader(){
  return `
    <header class="topbar">
      <div class="container">
        <div class="hero">
          <div>
            <div class="badge">Treinamento educacional • ITSM</div>
            <h1>${escapeHtml(configData.gameName)}</h1>
            <p>
              Plataforma de capacitação para analistas aprenderem, na prática,
              o fluxo de chamados no sistema ITSM, com foco em status,
              atendimento correto, tomada de decisão e qualidade operacional.
            </p>
          </div>

          <div class="score-grid">
            <div class="score-box">
              <div class="label">Pontuação</div>
              <div class="value">${state.score}</div>
            </div>

            <div class="score-box">
              <div class="label">Combo</div>
              <div class="value">${state.combo}</div>
            </div>

            <div class="score-box">
              <div class="label">Fase</div>
              <div class="value">
                ${state.screen === "game" ? state.currentIndex + 1 : state.screen === "summary" ? scenariosData.length : 0}/${scenariosData.length}
              </div>
            </div>

            <div class="score-box">
              <div class="label">Analista</div>
              <div class="value" style="font-size:18px">
                ${escapeHtml(state.playerName || "—")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderIntro(){
  return `
    <main class="container fade-in">
      <div class="grid grid-2">

        <section class="card card-pad">
          <h2 class="title-lg">Treinamento do ciclo de vida de chamados</h2>

          <div class="grid grid-3 mt-20">
            <div class="info-box blue">
              <div class="title-sm">📌 Fluxo do chamado</div>
              <div class="small">
                Aprenda quando usar corretamente os status:
                Novo, Atribuído, Em atendimento, Suspenso,
                Resolvido e Fechado.
              </div>
            </div>

            <div class="info-box amber">
              <div class="title-sm">🧠 Conhecimento prático</div>
              <div class="small">
                O treinamento foi pensado para desenvolver a lógica
                operacional do analista no uso diário do sistema ITSM.
              </div>
            </div>

            <div class="info-box green">
              <div class="title-sm">📊 Avaliação completa</div>
              <div class="small">
                Acompanhe pontuação, ranking, dashboard final
                e evolução no entendimento do processo.
              </div>
            </div>

            <div class="info-box blue">
              <div class="title-sm">⚙️ Processo ITIL</div>
              <div class="small">
                Entenda o estágio correto de cada chamado,
                evitando erros de fluxo, encerramentos incorretos
                e uso indevido de status.
              </div>
            </div>

            <div class="info-box amber">
              <div class="title-sm">🖥️ Foco no sistema ITSM</div>
              <div class="small">
                O objetivo é preparar o analista para trabalhar
                melhor com o sistema ITSM, entendendo o processo antes
                da operação real.
              </div>
            </div>

            <div class="info-box green">
              <div class="title-sm">🚀 Aplicação real</div>
              <div class="small">
                Cenários de rotina e situações críticas ajudam
                no aprendizado para atuação prática no ambiente
                de atendimento.
              </div>
            </div>
          </div>

          <div class="highlight mt-20">
            <div class="small">
              <strong>Objetivo do treinamento:</strong><br>
              Capacitar analistas para compreenderem o fluxo de chamados
              baseado em ITIL, adquirindo segurança para atuar no sistema ITSM,
              registrar corretamente o andamento do atendimento e tomar
              decisões consistentes durante a operação.
            </div>
          </div>
        </section>

        <aside class="card card-pad">
          <h2 class="title-lg">Iniciar missão</h2>

          <input
            id="playerName"
            class="input mt-12"
            placeholder="Nome do analista"
            value="${escapeHtml(state.playerName || "")}"
          />

          <div class="row mt-20 no-print">
            <button class="btn btn-primary" onclick="startGame()">
              Começar treinamento
            </button>
            <button class="btn btn-dark" onclick="openAdmin()">
              Editor local
            </button>
          </div>

          <div class="highlight mt-20">
            <div class="small">
              <strong>O que você vai treinar:</strong>
              <ul class="list mt-8">
                <li>leitura correta do fluxo do chamado</li>
                <li>uso adequado dos status no sistema ITSM</li>
                <li>decisão entre resolver, suspender ou fechar</li>
                <li>entendimento prático do processo ITIL</li>
              </ul>
            </div>
          </div>
        </aside>

      </div>
    </main>
  `;
}

function renderGame(){ const sc=currentScenario(); const percent=Math.round(((state.currentIndex+1)/scenariosData.length)*100); return `<main class="container fade-in"><div class="progress-head"><span>Progresso</span><span>${state.currentIndex+1} de ${scenariosData.length}</span></div><div class="progress"><div style="width:${percent}%"></div></div><div class="grid grid-2 mt-20"><section class="card card-pad ${sc.critical?'glow':''}"><div class="scenario-head"><div><div class="pill">Canal: ${escapeHtml(sc.channel)}</div><div class="pill">Dificuldade: ${escapeHtml(sc.difficulty)}</div>${sc.critical?'<div class="pill pill-critical">🚨 Incidente crítico</div>':''}<h2 class="title-lg">${escapeHtml(sc.title)}</h2><div class="text-muted">Origem: ${escapeHtml(sc.user)}</div></div><div class="row"><div class="value-box"><div class="v1">Pontos</div><div class="v2">+${sc.score}</div></div><div class="value-box"><div class="v1">Tempo</div><div class="v2" id="timerValue">${state.timeLeft}</div></div></div></div><div class="highlight mt-20"><div class="small">${escapeHtml(sc.description)}</div></div><div class="grid grid-3 mt-20">${sc.clues.map(c=>`<div class="info-box ${sc.critical?'red':'blue'}"><div class="small">${escapeHtml(c)}</div></div>`).join("")}</div><div class="choice-grid mt-20">${ITIL_OPTIONS.map(st=>`<button class="choice ${choiceClass(st)}" onclick="chooseStatus('${st.replace("'", "\'")}')"><div class="c-title">${st}</div><div class="c-desc">Selecionar este status</div></button>`).join("")}</div></section><aside class="grid"><section class="card card-pad"><div class="title-md">Guia rápido</div><div class="info-box blue"><div class="small">Novo: recém-aberto e sem responsável.</div></div><div class="info-box amber mt-12"><div class="small">Atribuído: já possui responsável, mas sem atuação efetiva.</div></div><div class="info-box green mt-12"><div class="small">Em atendimento: análise ou execução em andamento.</div></div><div class="info-box red mt-12"><div class="small">Suspenso: aguardando usuário, outra área ou fornecedor.</div></div><div class="info-box blue mt-12"><div class="small">Resolvido: solução aplicada, aguardando validação.</div></div><div class="info-box green mt-12"><div class="small">Fechado: validado e encerrado.</div></div></section>${state.showResult?`<section class="result ${state.selectedStatus===sc.correctStatus?'success':'fail'} fade-in"><div class="title-md">${state.selectedStatus===sc.correctStatus?"Decisão correta":"Decisão incorreta"}</div><div class="small">${escapeHtml(sc.reason)}</div><div class="title-sm mt-16">Etapas sugeridas</div><ol class="list">${sc.steps.map(v=>`<li>${escapeHtml(v)}</li>`).join("")}</ol><div class="tags mt-16">${sc.examples.map(v=>`<span class="tag">${escapeHtml(v)}</span>`).join("")}</div><button class="btn btn-dark mt-20" onclick="nextScenario()">${state.currentIndex<scenariosData.length-1?"Próxima fase":"Ver dashboard final"}</button></section>`:""}</aside></div><div class="footer-note">${escapeHtml(configData.footerText)}</div></main>`; }
function renderSummary(){ const stats=statusStats(); const diff=difficultyStats(); const ranking=loadRanking(); const passed=certificateStatus(); return `<main class="container fade-in"><div class="grid grid-2"><section class="card card-pad"><div class="title-lg">Dashboard final</div><div class="dash-grid"><div class="dash-card"><div class="small text-muted">Pontuação</div><div class="title-lg">${state.score}</div></div><div class="dash-card"><div class="small text-muted">Acurácia</div><div class="title-lg">${calcAccuracy()}%</div></div><div class="dash-card"><div class="small text-muted">Cenários</div><div class="title-lg">${state.history.length}</div></div><div class="dash-card"><div class="small text-muted">Status</div><div class="title-sm">${passed}</div></div></div><div class="title-md mt-24">Desempenho por status</div>${stats.map(item=>`<div class="mt-12"><div class="row between"><strong>${item.label}</strong><span class="small">${item.ok}/${item.total} • ${item.percent}%</span></div><div class="bar"><div style="width:${item.percent}%"></div></div></div>`).join("")}<div class="title-md mt-24">Desempenho por dificuldade</div>${diff.map(item=>`<div class="mt-12"><div class="row between"><strong>${item.label}</strong><span class="small">${item.ok}/${item.total} • ${item.percent}%</span></div><div class="bar"><div style="width:${item.percent}%;background:linear-gradient(90deg,#8b5cf6,#1f5ed6)"></div></div></div>`).join("")}<div class="row mt-24 no-print"><button class="btn btn-primary" onclick="restartGame()">Jogar novamente</button><button class="btn btn-soft" onclick="printReport()">Exportar / Imprimir</button></div></section><section class="card card-pad"><div class="title-md">Ranking local</div>${ranking.length?ranking.map((r,i)=>`<div class="ranking-item"><div><strong>#${i+1}</strong> ${escapeHtml(r.name)} <span class="small">• ${r.accuracy}%</span></div><div><strong>${r.score} pts</strong></div></div>`).join(""):'<div class="small">Sem ranking salvo.</div>'}</section></div><div class="certificate mt-24"><h3>Comprovante de participação (não oficial)</h3><div class="small">Treinamento educacional de fluxo de chamados</div><div class="name">${escapeHtml(state.playerName||"Analista")}</div><div class="small">Concluiu a plataforma <strong>${escapeHtml(configData.gameName)}</strong> com pontuação <strong>${state.score}</strong> e acurácia <strong>${calcAccuracy()}%</strong>.</div><div class="small mt-8">Resultado: <strong>${passed}</strong> • Nota mínima configurada: <strong>${configData.passingScore}</strong></div></div><div class="footer-note">${escapeHtml(configData.footerText)}</div></main>`; }
