// Dataset containing multiple Grade 8 cloze passages.
const passages = [
  {
    id: 'park-day',
    difficulty: 'basic',
    title: 'A Sunny Park Day',
    textSegments: [
      'Last Sunday, Tom and his family went to the ',
      { blankIndex: 0 },
      ' near their home. The weather was ',
      { blankIndex: 1 },
      ', so they decided to have a picnic. Tom brought a kite, but there was little wind. His sister Lucy suggested ',
      { blankIndex: 2 },
      ' together. Soon their parents joined them, and they spent the whole afternoon laughing and talking.',
      { type: 'break' },
      'Before they left, Tom said he had learned something important: spending time with family can be more enjoyable than any electronic game. He promised to help his parents more at home and to ',
      { blankIndex: 3 },
      ' with his sister every weekend.'
    ],
    questions: [
      {
        options: ['cinema', 'park', 'library', 'museum'],
        correct: 'park',
        explanation: 'The family planned a picnic, which is best enjoyed in an outdoor park.',
        hint: 'An outdoor place with grass and trees.'
      },
      {
        options: ['rainy', 'cloudy', 'sunny', 'snowy'],
        correct: 'sunny',
        explanation: 'A sunny day encourages outdoor activities like picnics.',
        hint: 'It describes bright weather that fits a picnic.'
      },
      {
        options: ['reading silently', 'playing badminton', 'watching a movie', 'doing homework'],
        correct: 'playing badminton',
        explanation: 'Badminton fits the idea of a family activity in the park when there is little wind.',
        hint: 'Think of a light sport that needs a shuttlecock.'
      },
      {
        options: ['share snacks', 'practice piano', 'do homework', 'play sports'],
        correct: 'play sports',
        explanation: 'Tom wants to spend more active time with his sister on weekends.',
        hint: 'He wants to be more active with Lucy.'
      }
    ]
  },
  {
    id: 'volunteer-club',
    difficulty: 'basic',
    title: 'The Helpful Volunteers',
    textSegments: [
      'Every Friday afternoon, the students in Class 2 join the community ',
      { blankIndex: 0 },
      ' club. They help elderly people clean their houses and tell interesting stories. Lisa enjoys the work because it teaches her to be ',
      { blankIndex: 1 },
      ' and patient. One day she met Mrs. Brown, who lived alone and rarely ',
      { blankIndex: 2 },
      ' anyone. Lisa brought some homemade soup and listened carefully to her stories. Mrs. Brown smiled and said the students were like her own grandchildren.',
      { type: 'break' },
      'After that day, Lisa realized that true happiness comes from ',
      { blankIndex: 3 },
      ' others. She told her classmates that they should continue visiting Mrs. Brown every week.'
    ],
    questions: [
      {
        options: ['music', 'sports', 'service', 'reading'],
        correct: 'service',
        explanation: 'A community service club is organized to help others.',
        hint: 'The club focuses on helping people.'
      },
      {
        options: ['lazy', 'proud', 'kind', 'quiet'],
        correct: 'kind',
        explanation: 'Helping others makes Lisa feel kind and patient.',
        hint: 'This word means friendly and helpful.'
      },
      {
        options: ['visited', 'invited', 'called', 'met'],
        correct: 'visited',
        explanation: 'Mrs. Brown rarely had visitors, so Lisa decided to spend time with her.',
        hint: 'People rarely came to see her.'
      },
      {
        options: ['thanking', 'teaching', 'serving', 'watching'],
        correct: 'serving',
        explanation: 'The main idea is that helping others brings happiness.',
        hint: 'Another word for helping.'
      }
    ]
  },
  {
    id: 'science-fair',
    difficulty: 'advanced',
    title: 'Preparing for the Science Fair',
    textSegments: [
      'The annual science fair was only two weeks away, and Emma still had not finished her project. She wanted to build a small robot that could ',
      { blankIndex: 0 },
      ' plants when they needed water. Her partner David suggested collecting data from their school garden and using a light sensor to check how ',
      { blankIndex: 1 },
      ' the plants were. After school they spent hours testing different sensors. Some of them were too slow, while others were too expensive.',
      { type: 'break' },
      'Finally, they found a simple sensor that worked well. Emma wrote the computer program, and David designed the robot body using recycled materials. On the day of the fair, their robot successfully ',
      { blankIndex: 2 },
      ' the dry plants. The judges were impressed because the project not only showed creativity but also encouraged students to ',
      { blankIndex: 3 },
      ' technology to solve real problems.'
    ],
    questions: [
      {
        options: ['sing to', 'measure', 'ignore', 'paint'],
        correct: 'measure',
        explanation: 'The robot needed to measure the plants to know when they needed water.',
        hint: 'The robot must find out what the plants need.'
      },
      {
        options: ['tall', 'quiet', 'healthy', 'colorful'],
        correct: 'healthy',
        explanation: 'A light sensor can help understand how healthy plants are.',
        hint: 'They used data to see the plants’ condition.'
      },
      {
        options: ['watered', 'moved', 'cut', 'sold'],
        correct: 'watered',
        explanation: 'The robot watered the dry plants at the fair.',
        hint: 'What do plants need when they are dry?'
      },
      {
        options: ['avoid', 'borrow', 'apply', 'replace'],
        correct: 'apply',
        explanation: 'The project shows how to apply technology to solve problems.',
        hint: 'Use technology in a practical way.'
      }
    ]
  },
  {
    id: 'exchange-trip',
    difficulty: 'advanced',
    title: 'Memories from the Exchange Trip',
    textSegments: [
      'Last summer, Jason joined a two-week exchange trip to Australia. He stayed with a host family that lived near the coast. Every morning he helped his host brother prepare breakfast and then they took the train to school together. Jason was surprised by how ',
      { blankIndex: 0 },
      ' the students were in class. They often discussed their ideas openly and asked the teachers questions.',
      { type: 'break' },
      'During the weekends, the host family showed Jason around the city. They visited museums, tried new dishes, and even learned how to ',
      { blankIndex: 1 },
      ' on a calm river. Jason kept a travel journal and wrote down a new English phrase every day. At the end of the trip, he thanked his host family for teaching him to be more ',
      { blankIndex: 2 },
      ' and to share his thoughts confidently. When he returned home, he encouraged his classmates to take part in exchange programs so they could ',
      { blankIndex: 3 },
      ' different cultures for themselves.'
    ],
    questions: [
      {
        options: ['quiet', 'strict', 'active', 'curious'],
        correct: 'curious',
        explanation: 'The students asked many questions, showing curiosity.',
        hint: 'They loved asking questions in class.'
      },
      {
        options: ['draw', 'sail', 'run', 'dance'],
        correct: 'sail',
        explanation: 'They learned how to sail on a calm river during the weekend.',
        hint: 'A water activity using a boat.'
      },
      {
        options: ['brave', 'independent', 'serious', 'relaxed'],
        correct: 'independent',
        explanation: 'The trip taught Jason to be more independent.',
        hint: 'He learned to do things by himself.'
      },
      {
        options: ['protect', 'avoid', 'experience', 'compare'],
        correct: 'experience',
        explanation: 'He wanted classmates to experience other cultures directly.',
        hint: 'To feel and learn about cultures personally.'
      }
    ]
  }
];

const views = {
  home: document.getElementById('homeView'),
  quiz: document.getElementById('quizView'),
  results: document.getElementById('resultsView')
};

const elements = {
  difficultySelect: document.getElementById('difficultySelect'),
  startButton: document.getElementById('startButton'),
  passageTitle: document.getElementById('passageTitle'),
  passageContent: document.getElementById('passageContent'),
  optionsContainer: document.getElementById('optionsContainer'),
  progressLabel: document.getElementById('progressLabel'),
  hintsLabel: document.getElementById('hintsLabel'),
  hintMessage: document.getElementById('hintMessage'),
  hintButton: document.getElementById('hintButton'),
  prevBlank: document.getElementById('prevBlank'),
  nextBlank: document.getElementById('nextBlank'),
  submitButton: document.getElementById('submitButton'),
  scoreLabel: document.getElementById('scoreLabel'),
  accuracyLabel: document.getElementById('accuracyLabel'),
  analysisContainer: document.getElementById('analysisContainer'),
  restartButton: document.getElementById('restartButton'),
  homeButtons: document.querySelectorAll('[data-view="home"]')
};

const state = {
  availablePassages: [],
  currentPassage: null,
  userAnswers: [],
  currentBlankIndex: 0,
  hintsLeft: 3
};

/**
 * Helper to switch between views and keep the UI in sync.
 * @param {keyof typeof views} viewKey
 */
function showView(viewKey) {
  Object.values(views).forEach((view) => view.classList.remove('active'));
  views[viewKey].classList.add('active');

  // Hide home shortcut button when already on home.
  if (viewKey === 'home') {
    document.querySelector('.home-button').classList.add('hidden');
  } else {
    document.querySelector('.home-button').classList.remove('hidden');
  }
}

/**
 * Initialize the quiz with a passage filtered by difficulty.
 */
function startGame() {
  const difficulty = elements.difficultySelect.value;
  const candidates = passages.filter((passage) => passage.difficulty === difficulty);

  if (!candidates.length) {
    return;
  }

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  state.availablePassages = candidates;
  state.currentPassage = chosen;
  state.userAnswers = new Array(chosen.questions.length).fill(null);
  state.currentBlankIndex = 0;
  state.hintsLeft = 3;

  renderPassage();
  updateOptions();
  updateProgress();
  updateHintLabel();
  elements.hintMessage.textContent = '';
  elements.hintMessage.classList.remove('visible');
  showView('quiz');
}

/**
 * Render the passage with interactive blanks.
 */
function renderPassage() {
  const { currentPassage, userAnswers, currentBlankIndex } = state;
  if (!currentPassage) return;

  elements.passageTitle.textContent = currentPassage.title;
  elements.passageContent.innerHTML = '';

  currentPassage.textSegments.forEach((segment) => {
    if (typeof segment === 'string') {
      const textNode = document.createTextNode(segment);
      elements.passageContent.appendChild(textNode);
    } else if (segment.type === 'break') {
      elements.passageContent.appendChild(document.createElement('br'));
      elements.passageContent.appendChild(document.createElement('br'));
    } else if (typeof segment.blankIndex === 'number') {
      const blankEl = document.createElement('span');
      blankEl.className = 'blank';
      blankEl.dataset.index = segment.blankIndex;
      const selected = userAnswers[segment.blankIndex];
      blankEl.textContent = selected || `Blank ${segment.blankIndex + 1}`;
      if (segment.blankIndex === currentBlankIndex) {
        blankEl.classList.add('active');
      }
      if (selected) {
        blankEl.classList.add('filled');
      }
      blankEl.setAttribute('tabindex', '0');
      blankEl.setAttribute('role', 'button');
      blankEl.addEventListener('click', () => focusBlank(segment.blankIndex));
      blankEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          focusBlank(segment.blankIndex);
        }
      });
      elements.passageContent.appendChild(blankEl);
    }
  });
}

/**
 * Update the selected blank index and rerender the necessary UI pieces.
 * @param {number} index
 */
function focusBlank(index) {
  state.currentBlankIndex = index;
  renderPassage();
  updateOptions();
  updateProgress();
}

/**
 * Render the answer options for the currently selected blank.
 */
function updateOptions() {
  const { currentPassage, currentBlankIndex, userAnswers } = state;
  if (!currentPassage) return;

  const currentQuestion = currentPassage.questions[currentBlankIndex];
  elements.optionsContainer.innerHTML = '';

  currentQuestion.options.forEach((option) => {
    const optionBtn = document.createElement('button');
    optionBtn.className = 'option';
    optionBtn.textContent = option;
    optionBtn.type = 'button';
    if (userAnswers[currentBlankIndex] === option) {
      optionBtn.classList.add('selected');
    }

    optionBtn.addEventListener('click', () => {
      state.userAnswers[currentBlankIndex] = option;
      elements.hintMessage.textContent = '';
      elements.hintMessage.classList.remove('visible');
      renderPassage();
      updateOptions();
      updateProgress();
    });

    elements.optionsContainer.appendChild(optionBtn);
  });
}

/**
 * Refresh the progress label showing current blank over total blanks.
 */
function updateProgress() {
  const { currentPassage, currentBlankIndex, userAnswers } = state;
  if (!currentPassage) return;
  const total = currentPassage.questions.length;
  const answeredCount = userAnswers.filter(Boolean).length;
  elements.progressLabel.textContent = `Blank ${currentBlankIndex + 1} of ${total} · Answered ${answeredCount}/${total}`;
}

/**
 * Update the hint label text.
 */
function updateHintLabel() {
  elements.hintsLabel.textContent = `Hints left: ${state.hintsLeft}`;
}

/**
 * Handle using a hint for the current blank.
 */
function useHint() {
  const { currentPassage, currentBlankIndex, hintsLeft } = state;
  if (!currentPassage) return;

  if (hintsLeft <= 0) {
    elements.hintMessage.textContent = 'No hints remaining for this passage. Try your best!';
    elements.hintMessage.classList.add('visible');
    return;
  }

  state.hintsLeft -= 1;
  elements.hintMessage.textContent = currentPassage.questions[currentBlankIndex].hint;
  elements.hintMessage.classList.add('visible');
  updateHintLabel();
}

/**
 * Evaluate answers and show the results view with detailed analysis.
 */
function submitAnswers() {
  const { currentPassage, userAnswers } = state;
  if (!currentPassage) return;

  if (userAnswers.some((answer) => !answer)) {
    elements.hintMessage.textContent = 'Please complete all blanks before submitting.';
    elements.hintMessage.classList.add('visible');
    return;
  }

  const results = currentPassage.questions.map((question, index) => {
    const selected = userAnswers[index];
    return {
      selected,
      isCorrect: selected === question.correct,
      ...question
    };
  });

  const correctCount = results.filter((result) => result.isCorrect).length;
  const total = results.length;
  const score = Math.round((correctCount / total) * 100);

  elements.scoreLabel.textContent = `Score: ${score}%`;
  elements.accuracyLabel.textContent = `Correct: ${correctCount} · Incorrect: ${total - correctCount}`;

  elements.analysisContainer.innerHTML = '';
  results.forEach((result, index) => {
    const card = document.createElement('div');
    card.className = 'analysis-item';
    card.classList.add(result.isCorrect ? 'correct' : 'incorrect');

    const heading = document.createElement('h4');
    heading.textContent = `Blank ${index + 1}`;
    card.appendChild(heading);

    const yourAnswer = document.createElement('p');
    yourAnswer.innerHTML = `<strong>Your answer:</strong> ${result.selected}`;
    card.appendChild(yourAnswer);

    const correctAnswer = document.createElement('p');
    correctAnswer.innerHTML = `<strong>Correct answer:</strong> ${result.correct}`;
    card.appendChild(correctAnswer);

    const explanation = document.createElement('p');
    explanation.innerHTML = `<strong>Why:</strong> ${result.explanation}`;
    card.appendChild(explanation);

    elements.analysisContainer.appendChild(card);
  });

  showView('results');
}

/**
 * Go back to the home screen and reset state.
 */
function resetGame() {
  showView('home');
  state.currentPassage = null;
  state.userAnswers = [];
  state.currentBlankIndex = 0;
  state.hintsLeft = 3;
}

// Event listeners for navigation and controls.
elements.startButton.addEventListener('click', startGame);
elements.hintButton.addEventListener('click', useHint);
elements.submitButton.addEventListener('click', submitAnswers);
elements.prevBlank.addEventListener('click', () => {
  const { currentPassage, currentBlankIndex } = state;
  if (!currentPassage) return;
  const newIndex = (currentBlankIndex - 1 + currentPassage.questions.length) % currentPassage.questions.length;
  focusBlank(newIndex);
});
elements.nextBlank.addEventListener('click', () => {
  const { currentPassage, currentBlankIndex } = state;
  if (!currentPassage) return;
  const newIndex = (currentBlankIndex + 1) % currentPassage.questions.length;
  focusBlank(newIndex);
});
elements.restartButton.addEventListener('click', resetGame);

elements.homeButtons.forEach((btn) => btn.addEventListener('click', resetGame));

// Initialize view on load.
resetGame();
