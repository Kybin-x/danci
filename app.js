// =============================================
// app.js — 应用逻辑
// =============================================

/* ---------- 状态变量 ---------- */
let currentMode = 'list';
let currentLetter = 'ALL';
let searchKeyword = '';
let knownWords = new Set(JSON.parse(localStorage.getItem('knownWords') || '[]'));
let filteredWords = [];

// 卡片模式
let cardIndex = 0;
let cardFlipped = false;

// 测试模式
let quizWords = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let currentModalWord = null;

/* ---------- 初始化 ---------- */
document.addEventListener('DOMContentLoaded', () => {
  buildLetterFilter();
  applyFilter();
  updateStats();

  document.getElementById('searchInput').addEventListener('input', e => {
    searchKeyword = e.target.value.trim().toLowerCase();
    applyFilter();
  });
});

/* ---------- 字母筛选构建 ---------- */
function buildLetterFilter() {
  const letters = [...new Set(WORDS_DATA.map(w => w.letter))].sort();
  const container = document.getElementById('letterFilter');
  
  // 添加"全部"按钮
  const allBtn = document.createElement('button');
  allBtn.className = 'filter-btn active';
  allBtn.dataset.letter = 'ALL';
  allBtn.textContent = '全部';
  allBtn.onclick = () => setLetterFilter('ALL');
  container.appendChild(allBtn);
  
  // 添加字母按钮
  letters.forEach(letter => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.letter = letter;
    btn.textContent = letter;
    btn.onclick = () => setLetterFilter(letter);
    container.appendChild(btn);
  });
}

/* ---------- 设置字母筛选 ---------- */
function setLetterFilter(letter) {
  currentLetter = letter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.letter === letter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  applyFilter();
}

/* ---------- 应用筛选 ---------- */
function applyFilter() {
  filteredWords = WORDS_DATA.filter(word => {
    const matchesLetter = currentLetter === 'ALL' || word.letter === currentLetter;
    const matchesSearch = !searchKeyword || 
      word.word.toLowerCase().includes(searchKeyword) ||
      word.meaning.toLowerCase().includes(searchKeyword) ||
      word.phrase.toLowerCase().includes(searchKeyword);
    return matchesLetter && matchesSearch;
  });
  
  renderWords();
  updateStats();
  updateCardMode();
  updateQuizMode();
}

/* ---------- 渲染单词列表 ---------- */
function renderWords() {
  const grid = document.getElementById('wordGrid');
  grid.innerHTML = '';
  
  if (filteredWords.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <p>🔍 没有找到匹配的单词</p>
      <button onclick="resetFilter()">重置筛选</button>
    </div>`;
    return;
  }
  
  filteredWords.forEach((word, index) => {
    const card = document.createElement('div');
    card.className = `word-card ${knownWords.has(word.word) ? 'known' : ''}`;
    card.dataset.index = index;
    
    let phraseHTML = '';
    if (word.phrase) {
      phraseHTML = `<div class="word-phrase">${word.phrase}</div>`;
    }
    
    card.innerHTML = `
      <div class="word-card-top">
        <div>
          <div class="word-en">${word.word}</div>
          <div class="word-phonetic">${word.phonetic}</div>
        </div>
        ${knownWords.has(word.word) ? 
          '<div class="known-badge">✅</div>' : ''}
      </div>
      <div class="word-pos">${word.pos}</div>
      <div class="word-cn">${word.meaning}</div>
      ${phraseHTML}
    `;
    
    card.addEventListener('click', () => showWordDetail(word));
    grid.appendChild(card);
  });
}

/* ---------- 重置筛选 ---------- */
function resetFilter() {
  document.getElementById('searchInput').value = '';
  searchKeyword = '';
  setLetterFilter('ALL');
}

/* ---------- 更新统计信息 ---------- */
function updateStats() {
  const total = WORDS_DATA.length;
  const known = Array.from(knownWords).length;
  const remain = total - known;
  const progress = total > 0 ? Math.round((known / total) * 100) : 0;
  
  document.getElementById('totalCount').textContent = total;
  document.getElementById('learnedCount').textContent = known;
  document.getElementById('remainCount').textContent = remain;
  document.getElementById('progressText').textContent = `${progress}%`;
  
  // 更新进度圆环
  const circle = document.getElementById('circleProgress');
  const radius = 15.9155; // 圆周长 / (2 * π)
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = `${(progress / 100) * circumference}, ${circumference}`;
  circle.setAttribute('stroke-dasharray', strokeDasharray);
}

/* ---------- 切换模式 ---------- */
function switchMode(mode) {
  currentMode = mode;
  
  // 更新按钮状态
  document.querySelectorAll('.mode-btn').forEach(btn => {
    if (btn.id === `btn${mode.charAt(0).toUpperCase() + mode.slice(1)}`) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // 显示对应面板
  document.querySelectorAll('.mode-panel').forEach(panel => {
    panel.classList.add('hidden');
  });
  
  if (mode === 'list') {
    document.getElementById('listMode').classList.remove('hidden');
  } else if (mode === 'card') {
    document.getElementById('cardMode').classList.remove('hidden');
    updateCardMode();
  } else if (mode === 'quiz') {
    document.getElementById('quizMode').classList.remove('hidden');
    startQuiz();
  }
}

/* ---------- 卡片模式相关 ---------- */
function updateCardMode() {
  if (currentMode !== 'card') return;
  
  const total = filteredWords.length;
  if (total === 0) {
    document.getElementById('cardCounter').textContent = '0 / 0';
    document.getElementById('cardWord').textContent = '没有单词';
    document.getElementById('cardPhonetic').textContent = '';
    document.getElementById('cardPos').textContent = '';
    document.getElementById('cardMeaning').textContent = '';
    document.getElementById('cardPhrase').textContent = '';
    return;
  }
  
  cardIndex = Math.min(cardIndex, total - 1);
  if (cardIndex < 0) cardIndex = 0;
  
  const word = filteredWords[cardIndex];
  document.getElementById('cardCounter').textContent = `${cardIndex + 1} / ${total}`;
  document.getElementById('cardWord').textContent = word.word;
  document.getElementById('cardPhonetic').textContent = word.phonetic;
  document.getElementById('cardPos').textContent = word.pos;
  document.getElementById('cardMeaning').textContent = word.meaning;
  document.getElementById('cardPhrase').textContent = word.phrase || '';
  
  // 重置翻转状态
  cardFlipped = false;
  document.getElementById('cardInner').classList.remove('flipped');
}

function flipCard() {
  cardFlipped = !cardFlipped;
  document.getElementById('cardInner').classList.toggle('flipped');
}

function nextCard() {
  const total = filteredWords.length;
  if (total === 0) return;
  
  cardIndex = (cardIndex + 1) % total;
  updateCardMode();
  cardFlipped = false;
  document.getElementById('cardInner').classList.remove('flipped');
}

function prevCard() {
  const total = filteredWords.length;
  if (total === 0) return;
  
  cardIndex = (cardIndex - 1 + total) % total;
  updateCardMode();
  cardFlipped = false;
  document.getElementById('cardInner').classList.remove('flipped');
}

/* ---------- 标记已掌握 ---------- */
function markKnown() {
  if (currentMode === 'list') {
    const selectedCard = document.querySelector('.word-card:hover');
    if (!selectedCard) return;
    
    const index = parseInt(selectedCard.dataset.index);
    const word = filteredWords[index];
    knownWords.add(word.word);
    localStorage.setItem('knownWords', JSON.stringify(Array.from(knownWords)));
    renderWords();
    updateStats();
  } else if (currentMode === 'card') {
    const word = filteredWords[cardIndex];
    knownWords.add(word.word);
    localStorage.setItem('knownWords', JSON.stringify(Array.from(knownWords)));
    document.querySelector('.flashcard').classList.add('known');
    updateStats();
  }
}

function markUnknown() {
  if (currentMode === 'list') {
    const selectedCard = document.querySelector('.word-card:hover');
    if (!selectedCard) return;
    
    const index = parseInt(selectedCard.dataset.index);
    const word = filteredWords[index];
    knownWords.delete(word.word);
    localStorage.setItem('knownWords', JSON.stringify(Array.from(knownWords)));
    renderWords();
    updateStats();
  } else if (currentMode === 'card') {
    const word = filteredWords[cardIndex];
    knownWords.delete(word.word);
    localStorage.setItem('knownWords', JSON.stringify(Array.from(knownWords)));
    document.querySelector('.flashcard').classList.remove('known');
    updateStats();
  }
}

/* ---------- 弹窗相关 ---------- */
function showWordDetail(word) {
  currentModalWord = word;
  
  document.getElementById('modalWord').textContent = word.word;
  document.getElementById('modalPhonetic').textContent = word.phonetic;
  document.getElementById('modalPos').textContent = word.pos;
  document.getElementById('modalMeaning').textContent = word.meaning;
  document.getElementById('modalPhrase').textContent = word.phrase || '';
  
  if (knownWords.has(word.word)) {
    document.getElementById('modalKnownBtn').textContent = '标记为未掌握';
  } else {
    document.getElementById('modalKnownBtn').textContent = '标记为已掌握';
  }
  
  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
  currentModalWord = null;
}

function toggleKnownFromModal() {
  if (!currentModalWord) return;
  
  if (knownWords.has(currentModalWord.word)) {
    knownWords.delete(currentModalWord.word);
    document.getElementById('modalKnownBtn').textContent = '标记为已掌握';
  } else {
    knownWords.add(currentModalWord.word);
    document.getElementById('modalKnownBtn').textContent = '标记为未掌握';
  }
  
  localStorage.setItem('knownWords', JSON.stringify(Array.from(knownWords)));
  updateStats();
  
  // 同步卡片和列表视图
  if (currentMode === 'list') {
    renderWords();
  } else if (currentMode === 'card') {
    updateCardMode();
  }
}

/* ---------- 测试模式相关 ---------- */
function startQuiz() {
  quizWords = [...filteredWords];
  if (quizWords.length > 5) {
    quizWords = quizWords.sort(() => Math.random() - 0.5).slice(0, 5);
  }
  
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  
  document.getElementById('quizFinish').classList.add('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizNextBtn').classList.add('hidden');
  
  showQuizQuestion();
}

function showQuizQuestion() {
  if (quizIndex >= quizWords.length) {
    showQuizFinish();
    return;
  }
  
  const word = quizWords[quizIndex];
  document.getElementById('quizWord').textContent = word.word;
  document.getElementById('quizPhonetic').textContent = word.phonetic;
  document.getElementById('quizProgress').textContent = `第 ${quizIndex + 1} 题 / 共 ${quizWords.length} 题`;
  
  // 创建选项（正确答案 + 3个干扰项）
  const options = [word.meaning];
  const otherWords = WORDS_DATA.filter(w => w.word !== word.word);
  
  while (options.length < 4) {
    const randomIndex = Math.floor(Math.random() * otherWords.length);
    const randomWord = otherWords[randomIndex];
    if (!options.includes(randomWord.meaning)) {
      options.push(randomWord.meaning);
    }
  }
  
  // 打乱选项顺序
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  
  const optionsElement = document.getElementById('quizOptions');
  optionsElement.innerHTML = '';
  
  options.forEach((option, index) => {
    const optionEl = document.createElement('div');
    optionEl.className = 'quiz-option';
    optionEl.textContent = option;
    optionEl.dataset.option = index;
    optionEl.dataset.correct = (option === word.meaning) ? 'true' : 'false';
    optionEl.onclick = () => selectOption(optionEl);
    optionsElement.appendChild(optionEl);
  });
}

function selectOption(optionEl) {
  if (quizAnswered) return;
  
  quizAnswered = true;
  const isCorrect = optionEl.dataset.correct === 'true';
  const resultEl = document.getElementById('quizResult');
  
  if (isCorrect) {
    quizScore++;
    optionEl.classList.add('correct');
    resultEl.className = 'quiz-result correct-msg';
    resultEl.innerHTML = '<span>✓ 正确！</span>';
  } else {
    optionEl.classList.add('wrong');
    resultEl.className = 'quiz-result wrong-msg';
    resultEl.innerHTML = `<span>✗ 错误！正确答案是：</span><br><strong>${quizWords[quizIndex].meaning}</strong>`;
  }
  
  resultEl.classList.remove('hidden');
  document.getElementById('quizNextBtn').classList.remove('hidden');
  document.getElementById('quizScore').textContent = `得分: ${quizScore}`;
}

function nextQuiz() {
  quizIndex++;
  quizAnswered = false;
  
  // 移除之前的选项类
  document.querySelectorAll('.quiz-option').forEach(el => {
    el.classList.remove('correct', 'wrong', 'disabled');
  });
  
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizNextBtn').classList.add('hidden');
  
  showQuizQuestion();
}

function showQuizFinish() {
  document.getElementById('finalScore').innerHTML = `您答对了 ${quizScore} 题，共 ${quizWords.length} 题。<br>正确率: ${Math.round((quizScore / quizWords.length) * 100)}%`;
  document.getElementById('quizFinish').classList.remove('hidden');
}

function restartQuiz() {
  startQuiz();
}

/* ---------- 响应式适配 ---------- */
window.addEventListener('resize', () => {
  // 在小屏幕上调整布局
  const width = window.innerWidth;
  if (width < 768) {
    document.querySelector('.stats-bar').style.flexDirection = 'column';
  }
});
