
function render(){
  app.innerHTML = renderHeader() + (
    state.screen==="intro" ? renderIntro() :
    state.screen==="game" ? renderGame() :
    state.screen==="summary" ? renderSummary() :
    renderAdmin()
  );
  updateTimerUI();
}
window.startGame=startGame; window.chooseStatus=chooseStatus; window.nextScenario=nextScenario; window.restartGame=restartGame;
window.printReport=printReport; window.openAdmin=openAdmin; window.adminLogout=adminLogout;
window.setAdminTab=setAdminTab; window.newQuestion=newQuestion; window.editQuestion=editQuestion; window.deleteQuestion=deleteQuestion;
window.saveQuestionForm=saveQuestionForm; window.saveSettings=saveSettings; window.clearRanking=clearRanking; window.resetQuestions=resetQuestions;
window.exportQuestions=exportQuestions; window.importQuestions=importQuestions;
render();
