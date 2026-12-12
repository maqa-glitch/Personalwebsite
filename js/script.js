const questButton = document.getElementById('quest-btn');
const questDisplay = document.getElementById('quest-display');
const xpDisplay = document.getElementById('xp-display');

if (questButton && questDisplay && xpDisplay) {
  const quests = [
    'Solve one Python problem and note what you learned.',
    'Add or improve one small feature in a project.',
    'Test a LEGO robot route and adjust one turn.',
    'Review a class concept and explain it in your own words.'
  ];
  let xp = 1250;
  let activeQuest = false;

  questButton.addEventListener('click', () => {
    if (!activeQuest) {
      const quest = quests[Math.floor(Math.random() * quests.length)];
      questDisplay.textContent = quest;
      questButton.textContent = 'COMPLETE QUEST';
      activeQuest = true;
      return;
    }

    xp = Math.min(xp + 150, 2000);
    activeQuest = false;

    if (xp >= 2000) {
      xpDisplay.textContent = 'LEVEL UP! MAX XP REACHED (2000)';
      questDisplay.textContent = 'All quests complete. You reached the max level!';
      questButton.textContent = 'MAX LEVEL';
      questButton.disabled = true;
    } else {
      xpDisplay.textContent = `XP: ${xp} / 2000`;
      questDisplay.textContent = 'Quest complete! Roll another when you are ready.';
      questButton.textContent = 'ROLL A QUEST';
    }
  });
}
