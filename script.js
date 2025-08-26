const lobby = document.getElementById('lobby');
const dashboard = document.getElementById('dashboard');
const userNumberInput = document.getElementById('userNumberInput');
const enterBtn = document.getElementById('enterBtn');
const userDisplay = document.getElementById('userDisplay');
const door = document.getElementById('door');
const moodButtons = document.querySelectorAll('.mood-btn');
const moodMessage = document.getElementById('moodMessage');
const noteInput = document.getElementById('note');
const saveBtn = document.getElementById('saveBtn');
const historyList = document.getElementById('history');
const statusMsg = document.getElementById('statusMsg');

let userNumber = '';
let selectedMood = '';

const moodMessages = {
  happy: "Your energy brings happiness to others too",
  sad: "Just one spoon of ice cream can fix your mood",
  flat: "Let your hands remember joy through the things you love to do",
  angry: "Sometimes, letting it out helps calm the storm"
};

function isValidUserNumber(number) {
  return number.length >= 1 && /^\d+$/.test(number);
}

enterBtn.addEventListener('click', () => {
  const inputNumber = userNumberInput.value.trim();
  if (!isValidUserNumber(inputNumber)) {
    alert('Please enter a valid room number (at least 1 digit)');
    return;
  }
  userNumber = inputNumber;
  userDisplay.textContent = userNumber;

  // Show door animation
  lobby.classList.add('hidden');
  door.classList.remove('hidden');

  setTimeout(() => {
    door.classList.add('open');
    setTimeout(() => {
      door.classList.add('hidden');
      door.classList.remove('open');
      dashboard.classList.remove('hidden');
      loadMoodHistory();
    }, 1500);
  }, 100);
});

moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    moodButtons.forEach(b => b.classList.remove('selected'));
    selectedMood = btn.getAttribute('data-mood');
    btn.classList.add('selected');
    moodMessage.textContent = moodMessages[selectedMood] || '';
  });
});

saveBtn.addEventListener('click', () => {
  const note = noteInput.value.trim();

  if (!selectedMood) {
    alert('Please select your mood first!');
    return;
  }

  const entry = {
    userNumber,
    mood: selectedMood,
    note,
    date: new Date().toLocaleString()
  };

  let history = JSON.parse(localStorage.getItem('spatiumMoodHistory')) || [];
  history.unshift(entry);
  localStorage.setItem('spatiumMoodHistory', JSON.stringify(history));

  noteInput.value = '';
  selectedMood = '';
  moodMessage.textContent = '';
  moodButtons.forEach(b => b.classList.remove('selected'));
  statusMsg.textContent = 'Mood saved!';
  loadMoodHistory();
});

function loadMoodHistory() {
  const history = JSON.parse(localStorage.getItem('spatiumMoodHistory')) || [];
  const userHistory = history.filter(entry => entry.userNumber === userNumber);

  historyList.innerHTML = '';
  if (userHistory.length === 0) {
    historyList.innerHTML = '<li>No mood history yet.</li>';
    return;
  }

  userHistory.forEach(entry => {
    const li = document.createElement('li');
    li.textContent = `${entry.date} — ${entry.mood.toUpperCase()} — ${entry.note || '-'}`;
    historyList.appendChild(li);
  });
}
