// Browser-local storage; not an authentication or authoritative ranking system.
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeRead(k,f){try{const raw=localStorage.getItem(k);return raw===null?f:JSON.parse(raw);}catch{return f;}}
function safeWrite(k,v){localStorage.setItem(k,JSON.stringify(v));}
function boundedInt(v,min,max,f){return Number.isSafeInteger(v)&&v>=min&&v<=max?v:f;}
function str(v,max=4000){if(typeof v!=="string"||v.length>max)throw Error("Campo textual inválido.");return v;}
function validateScenarios(data){
 if(!Array.isArray(data)||!data.length||data.length>500)throw Error("Informe entre 1 e 500 cenários.");
 const ids=new Set();function arr(v){if(!Array.isArray(v)||v.length>30)throw Error("Lista inválida.");return v.map(x=>str(x,1000));}
 return data.map(q=>{if(!q||!Number.isSafeInteger(q.id)||q.id<1||ids.has(q.id)||!ITIL_OPTIONS.includes(q.correctStatus)||!["Fácil","Médio","Difícil","Crítico"].includes(q.difficulty)||typeof q.critical!=="boolean"||!Number.isSafeInteger(q.time)||q.time<1||q.time>3600||!Number.isSafeInteger(q.score)||q.score<1||q.score>10000)throw Error("Cenário inválido ou ID duplicado.");ids.add(q.id);const title=str(q.title,200),description=str(q.description);if(!title.trim()||!description.trim())throw Error("Título e descrição obrigatórios.");return {id:q.id,title,user:str(q.user,200),channel:str(q.channel,100),description,clues:arr(q.clues),correctStatus:q.correctStatus,resolutionType:str(q.resolutionType,200),critical:q.critical,difficulty:q.difficulty,time:q.time,steps:arr(q.steps),examples:arr(q.examples),reason:str(q.reason),score:q.score};});
}
function loadScenarios(){try{return validateScenarios(safeRead(LS_KEYS.scenarios,DEFAULT_SCENARIOS));}catch{return validateScenarios(DEFAULT_SCENARIOS);}}
function saveScenarios(v){safeWrite(LS_KEYS.scenarios,validateScenarios(v));}
function loadRanking(){const a=safeRead(LS_KEYS.ranking,[]);return Array.isArray(a)?a.filter(r=>r&&typeof r.name==="string"&&r.name.length<=80&&typeof r.date==="string"&&Number.isFinite(r.score)&&Number.isFinite(r.accuracy)).slice(0,20):[];}
function saveRankingList(v){safeWrite(LS_KEYS.ranking,v);}
function normalizeConfig(v){v=v&&typeof v==="object"?v:{};return {globalTime:boundedInt(v.globalTime,1,3600,DEFAULT_CONFIG.globalTime),gameName:typeof v.gameName==="string"?v.gameName.slice(0,200):DEFAULT_CONFIG.gameName,footerText:typeof v.footerText==="string"?v.footerText.slice(0,500):DEFAULT_CONFIG.footerText,passingScore:boundedInt(v.passingScore,0,10000000,DEFAULT_CONFIG.passingScore)};}
function loadConfig(){return normalizeConfig(safeRead(LS_KEYS.config,DEFAULT_CONFIG));}
function saveConfig(v){safeWrite(LS_KEYS.config,normalizeConfig(v));}
