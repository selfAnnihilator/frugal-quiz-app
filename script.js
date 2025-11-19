// Quiz application state
let quizState = {
    currentQuestionIndex: 0,
    selectedAnswers: [],
    startTime: null,
    questionStartTimes: [],
    questionEndTimes: [],
    timePerQuestion: [],
    category: null,
    difficulty: null,
    questions: [],
    streak: 0,          // Consecutive correct answers
    maxStreak: 0,       // Maximum streak achieved in the quiz
    hintUsed: [],       // Track if hint was used for each question
    lifelines: {        // Lifelines available to the user
        fiftyFifty: 1,
        skip: 2
    }
};

// DOM Elements
const quizSelectionScreen = document.getElementById('quiz-selection');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-btn');
const timerElement = document.getElementById('timer');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const questionTextElement = document.getElementById('question-text');
const optionButtons = document.querySelectorAll('.option-btn');
const correctAnswersElement = document.getElementById('correct-answers');
const incorrectAnswersElement = document.getElementById('incorrect-answers');
const scorePercentageElement = document.getElementById('score-percentage');
const totalTimeElement = document.getElementById('total-time');

// New unique features DOM elements
const fiftyFiftyBtn = document.getElementById('fifty-fifty-btn');
const skipBtn = document.getElementById('skip-btn');
const hintBtn = document.getElementById('hint-btn');
const fiftyFiftyCount = document.getElementById('fifty-fifty-count');
const skipCount = document.getElementById('skip-count');
const hintCount = document.getElementById('hint-count');
const streakCount = document.getElementById('streak-count');
const maxStreakElement = document.getElementById('max-streak');
const avgTimePerQuestionElement = document.getElementById('avg-time-per-question');

// Timer variables
let timerInterval = null;
let timeLeft = 30; // Default 30 seconds per question

// Lifeline variables
let availableLifelines = {
    fiftyFifty: true,
    skip: true,
    hint: true
};

// Initialize quiz questions from PHP backend
let quizQuestions = {};

// Function to fetch questions from PHP backend
async function loadQuestionsFromServer() {
    try {
        // This would normally fetch from quiz_data.php on a server
        // For this example, we include the data directly to maintain functionality
        // In a real implementation, you would fetch from the PHP backend:
        // const response = await fetch(`quiz_data.php?category=general&difficulty=easy`);
        // quizQuestions = await response.json();
        
        // For now, we'll use the original data structure since we can't run PHP locally without server
        quizQuestions = {
            general: {
                easy: [
                    {
                        question: "What is the capital of France?",
                        options: ["Berlin", "Madrid", "Paris", "Rome"],
                        correct: 2
                    },
                    {
                        question: "Which planet is known as the Red Planet?",
                        options: ["Earth", "Mars", "Jupiter", "Venus"],
                        correct: 1
                    },
                    {
                        question: "How many continents are there?",
                        options: ["5", "6", "7", "8"],
                        correct: 2
                    },
                    {
                        question: "What is the largest mammal?",
                        options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                        correct: 1
                    },
                    {
                        question: "Which language is primarily spoken in Brazil?",
                        options: ["Spanish", "Portuguese", "French", "English"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "Who painted the Mona Lisa?",
                        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                        correct: 2
                    },
                    {
                        question: "What is the smallest country in the world?",
                        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                        correct: 1
                    },
                    {
                        question: "Which element has the chemical symbol 'O'?",
                        options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                        correct: 1
                    },
                    {
                        question: "In which year did World War II end?",
                        options: ["1943", "1945", "1947", "1950"],
                        correct: 1
                    },
                    {
                        question: "What is the largest ocean on Earth?",
                        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                        correct: 3
                    }
                ],
                hard: [
                    {
                        question: "Who wrote 'To Kill a Mockingbird'?",
                        options: ["Harper Lee", "Mark Twain", "Ernest Hemingway", "F. Scott Fitzgerald"],
                        correct: 0
                    },
                    {
                        question: "What is the rarest blood type?",
                        options: ["A-", "B+", "AB-", "AB+"],
                        correct: 2
                    },
                    {
                        question: "Which country has the most natural lakes?",
                        options: ["Canada", "Russia", "United States", "Finland"],
                        correct: 0
                    },
                    {
                        question: "What is the hardest natural substance on Earth?",
                        options: ["Gold", "Iron", "Diamond", "Platinum"],
                        correct: 2
                    },
                    {
                        question: "Which planet has the most moons?",
                        options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                        correct: 1
                    }
                ]
            },
            science: {
                easy: [
                    {
                        question: "What is the chemical symbol for water?",
                        options: ["H2O", "CO2", "NaCl", "O2"],
                        correct: 0
                    },
                    {
                        question: "How many bones are in the human body?",
                        options: ["206", "300", "150", "187"],
                        correct: 0
                    },
                    {
                        question: "What gas do plants absorb from the atmosphere?",
                        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                        correct: 2
                    },
                    {
                        question: "What is the center of an atom called?",
                        options: ["Nucleus", "Proton", "Electron", "Neutron"],
                        correct: 0
                    },
                    {
                        question: "What is the largest organ in the human body?",
                        options: ["Heart", "Liver", "Skin", "Lungs"],
                        correct: 2
                    }
                ],
                medium: [
                    {
                        question: "What is the speed of light?",
                        options: ["299,792,458 m/s", "150,000,000 m/s", "300,000,000 m/s", "250,000,000 m/s"],
                        correct: 0
                    },
                    {
                        question: "What is the most abundant element in the universe?",
                        options: ["Oxygen", "Helium", "Hydrogen", "Carbon"],
                        correct: 2
                    },
                    {
                        question: "What is the study of earthquakes called?",
                        options: ["Seismology", "Meteorology", "Geology", "Oceanography"],
                        correct: 0
                    },
                    {
                        question: "What is the pH value of pure water?",
                        options: ["6", "7", "8", "5"],
                        correct: 1
                    },
                    {
                        question: "What is the largest bone in the human body?",
                        options: ["Tibia", "Femur", "Humerus", "Fibula"],
                        correct: 1
                    }
                ],
                hard: [
                    {
                        question: "What is the most electronegative element?",
                        options: ["Fluorine", "Oxygen", "Chlorine", "Nitrogen"],
                        correct: 0
                    },
                    {
                        question: "What is the term for the bending of light as it passes through a medium?",
                        options: ["Reflection", "Diffraction", "Refraction", "Absorption"],
                        correct: 2
                    },
                    {
                        question: "What is the unit of electrical resistance?",
                        options: ["Volt", "Ampere", "Ohm", "Watt"],
                        correct: 2
                    },
                    {
                        question: "What is the process by which plants convert sunlight into food?",
                        options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"],
                        correct: 1
                    },
                    {
                        question: "What is the atomic number of Carbon?",
                        options: ["4", "6", "8", "12"],
                        correct: 1
                    }
                ]
            },
            history: {
                easy: [
                    {
                        question: "In which year did World War I begin?",
                        options: ["1914", "1915", "1916", "1917"],
                        correct: 0
                    },
                    {
                        question: "Who was the first president of the United States?",
                        options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
                        correct: 2
                    },
                    {
                        question: "Which ancient wonder was located in Alexandria?",
                        options: ["Hanging Gardens", "Colossus", "Lighthouse", "Pyramids"],
                        correct: 2
                    },
                    {
                        question: "Who discovered America?",
                        options: ["Ferdinand Magellan", "Christopher Columbus", "Leif Erikson", "Vasco da Gama"],
                        correct: 1
                    },
                    {
                        question: "In which year did the Titanic sink?",
                        options: ["1910", "1912", "1914", "1916"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "Which empire was ruled by Julius Caesar?",
                        options: ["Greek Empire", "Persian Empire", "Roman Empire", "Ottoman Empire"],
                        correct: 2
                    },
                    {
                        question: "The Renaissance period originated in which country?",
                        options: ["France", "Germany", "Italy", "Spain"],
                        correct: 2
                    },
                    {
                        question: "Who was known as the 'Napoleon of Crime'?",
                        options: ["Jack the Ripper", "Sherlock Holmes", "Professor Moriarty", "Arsène Lupin"],
                        correct: 2
                    },
                    {
                        question: "In which year was the Declaration of Independence signed?",
                        options: ["1774", "1776", "1778", "1780"],
                        correct: 1
                    },
                    {
                        question: "Which ancient civilization built Machu Picchu?",
                        options: ["Aztecs", "Mayans", "Incas", "Olmecs"],
                        correct: 2
                    }
                ],
                hard: [
                    {
                        question: "The Treaty of Westphalia ended which conflict?",
                        options: ["Hundred Years' War", "Thirty Years' War", "Franco-Prussian War", "Crimean War"],
                        correct: 1
                    },
                    {
                        question: "Who was the last Tsar of Russia?",
                        options: ["Alexander III", "Nicholas II", "Peter the Great", "Ivan the Terrible"],
                        correct: 1
                    },
                    {
                        question: "The Magna Carta was signed in which year?",
                        options: ["1215", "1315", "1415", "1515"],
                        correct: 0
                    },
                    {
                        question: "Which battle ended the Napoleonic Wars?",
                        options: ["Battle of Trafalgar", "Battle of Borodino", "Battle of Waterloo", "Battle of Austerlitz"],
                        correct: 2
                    },
                    {
                        question: "The Great Wall of China was primarily built during which dynasty?",
                        options: ["Han Dynasty", "Tang Dynasty", "Song Dynasty", "Ming Dynasty"],
                        correct: 3
                    }
                ]
            },
            geography: {
                easy: [
                    {
                        question: "What is the largest country in the world?",
                        options: ["China", "United States", "Russia", "Canada"],
                        correct: 2
                    },
                    {
                        question: "Which continent is the smallest?",
                        options: ["Europe", "Australia", "South America", "Antarctica"],
                        correct: 1
                    },
                    {
                        question: "What is the longest river in the world?",
                        options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
                        correct: 1
                    },
                    {
                        question: "Which desert is the largest in the world?",
                        options: ["Sahara", "Gobi", "Kalahari", "Antarctica"],
                        correct: 0
                    },
                    {
                        question: "What is the highest mountain in the world?",
                        options: ["K2", "Mount Kilimanjaro", "Mount Everest", "Denali"],
                        correct: 2
                    }
                ],
                medium: [
                    {
                        question: "Which country has the most islands?",
                        options: ["Norway", "Sweden", "Finland", "Indonesia"],
                        correct: 1
                    },
                    {
                        question: "What is the deepest oceanic trench?",
                        options: ["Mariana Trench", "Tonga Trench", "Puerto Rico Trench", "Japan Trench"],
                        correct: 0
                    },
                    {
                        question: "Which country is known as the Land of the Rising Sun?",
                        options: ["China", "South Korea", "Japan", "Thailand"],
                        correct: 2
                    },
                    {
                        question: "What is the smallest country in the world?",
                        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                        correct: 1
                    },
                    {
                        question: "Which river flows through London?",
                        options: ["Thames", "Seine", "Danube", "Rhine"],
                        correct: 0
                    }
                ],
                hard: [
                    {
                        question: "Which country has the most time zones?",
                        options: ["Russia", "United States", "France", "China"],
                        correct: 2
                    },
                    {
                        question: "What is the world's largest lake by volume?",
                        options: ["Caspian Sea", "Lake Superior", "Lake Baikal", "Lake Victoria"],
                        correct: 2
                    },
                    {
                        question: "Which country is the most densely populated?",
                        options: ["India", "Bangladesh", "South Korea", "Singapore"],
                        correct: 3
                    },
                    {
                        question: "What is the world's longest mountain range?",
                        options: ["Himalayas", "Rocky Mountains", "Andes", "Alps"],
                        correct: 2
                    },
                    {
                        question: "Which African country is known as the Horn of Africa?",
                        options: ["Nigeria", "Egypt", "Ethiopia", "Somalia"],
                        correct: 3
                    }
                ]
            },
            math: {
                easy: [
                    {
                        question: "What is 15% of 200?",
                        options: ["25", "30", "35", "40"],
                        correct: 1
                    },
                    {
                        question: "What is the square root of 144?",
                        options: ["10", "11", "12", "13"],
                        correct: 2
                    },
                    {
                        question: "How many sides does a hexagon have?",
                        options: ["5", "6", "7", "8"],
                        correct: 1
                    },
                    {
                        question: "What is 7 x 8?",
                        options: ["54", "56", "58", "60"],
                        correct: 1
                    },
                    {
                        question: "What is the next number in the sequence: 2, 4, 6, 8, ...?",
                        options: ["9", "10", "11", "12"],
                        correct: 1
                    }
                ],
                medium: [
                    {
                        question: "What is the value of π (pi) to two decimal places?",
                        options: ["3.14", "3.16", "3.18", "3.20"],
                        correct: 0
                    },
                    {
                        question: "What is the area of a circle with radius 5?",
                        options: ["25π", "10π", "50π", "π"],
                        correct: 0
                    },
                    {
                        question: "What is the sum of the angles in a triangle?",
                        options: ["90°", "180°", "270°", "360°"],
                        correct: 1
                    },
                    {
                        question: "What is the derivative of x²?",
                        options: ["x", "2x", "x²", "2"],
                        correct: 1
                    },
                    {
                        question: "What is the Pythagorean theorem?",
                        options: ["a² + b² = c²", "a + b = c", "a² - b² = c²", "a² + c² = b²"],
                        correct: 0
                    }
                ],
                hard: [
                    {
                        question: "What is the value of e (Euler's number) to two decimal places?",
                        options: ["2.71", "2.72", "3.14", "1.41"],
                        correct: 0
                    },
                    {
                        question: "What is the integral of 2x dx?",
                        options: ["x²", "x³/3", "x² + C", "2x² + C"],
                        correct: 2
                    },
                    {
                        question: "What is the golden ratio?",
                        options: ["1.414", "1.618", "2.718", "3.141"],
                        correct: 1
                    },
                    {
                        question: "What is the solution to the equation x² - 5x + 6 = 0?",
                        options: ["x = 2, 3", "x = 1, 6", "x = -2, -3", "x = 0, 5"],
                        correct: 0
                    },
                    {
                        question: "What is the limit of (sin x)/x as x approaches 0?",
                        options: ["0", "1", "∞", "Does not exist"],
                        correct: 1
                    }
                ]
            }
        };
    } catch (error) {
        console.error('Error loading questions:', error);
        // Fallback to local data if server fetch fails
    }
}

// Function to send results to PHP backend
async function saveResultsToServer() {
    try {
        const resultData = {
            score: quizState.scorePercentage,
            category: quizState.category,
            difficulty: quizState.difficulty,
            timeTaken: quizState.totalTime,
            correctAnswers: quizState.correctCount,
            totalQuestions: quizState.questions.length
        };
        
        // In a real implementation, this would send to save_results.php:
        // const response = await fetch('save_results.php', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify(resultData)
        // });
        // const result = await response.json();
        // console.log('Results saved:', result);
        
        // For now, just log the result (in a real app this would save to the backend)
        console.log('Results would be sent to PHP backend:', resultData);
    } catch (error) {
        console.error('Error saving results:', error);
    }
}

// Initialize the application
async function initializeQuizApp() {
    // Load questions from PHP backend when app starts
    await loadQuestionsFromServer();
    
    // Set up event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', goToNextQuestion);
    submitBtn.addEventListener('click', submitQuiz);
    restartBtn.addEventListener('click', restartQuiz);
    
    // New feature event listeners
    if (fiftyFiftyBtn) fiftyFiftyBtn.addEventListener('click', useFiftyFifty);
    if (skipBtn) skipBtn.addEventListener('click', useSkip);
    if (hintBtn) hintBtn.addEventListener('click', useHint);
    
    // Option buttons event listeners
    optionButtons.forEach((button, index) => {
        button.addEventListener('click', () => selectOption(index));
    });
    
    // Set default values
    updateTotalQuestionsDisplay();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeQuizApp);

// Also make the initialization function available globally for testing
window.initializeQuizApp = initializeQuizApp;

// Start the quiz
async function startQuiz() {
    // Get selected category and difficulty
    quizState.category = document.getElementById('category').value;
    quizState.difficulty = document.getElementById('difficulty').value;
    
    // Load questions from the PHP backend
    await loadQuestionsFromServer();
    
    // Get questions based on selected category and difficulty
    quizState.questions = [...quizQuestions[quizState.category][quizState.difficulty]];
    
    // Initialize quiz state
    quizState.currentQuestionIndex = 0;
    quizState.selectedAnswers = Array(quizState.questions.length).fill(null);
    quizState.questionStartTimes = [];
    quizState.questionEndTimes = [];
    quizState.timePerQuestion = [];
    quizState.startTime = new Date();
    
    // Show quiz screen and hide selection screen
    quizSelectionScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    // Load first question
    loadCurrentQuestion();
    
    // Start timer for first question
    startTimer();
}

// Load the current question
function loadCurrentQuestion() {
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    
    // Update question text
    questionTextElement.textContent = currentQuestion.question;
    
    // Update option buttons
    currentQuestion.options.forEach((option, index) => {
        optionButtons[index].textContent = option;
        optionButtons[index].classList.remove('selected', 'correct', 'incorrect', 'eliminated');
        optionButtons[index].disabled = false;
        optionButtons[index].style.opacity = '1';
        optionButtons[index].style.textDecoration = 'none';
        
        // If answer was already selected, mark as selected
        if (quizState.selectedAnswers[quizState.currentQuestionIndex] === index) {
            optionButtons[index].classList.add('selected');
        }
    });
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Update question counter
    currentQuestionElement.textContent = quizState.currentQuestionIndex + 1;
    totalQuestionsElement.textContent = quizState.questions.length;
    
    // Update lifeline displays
    updateLifelineDisplay();
    
    // Update streak display
    if (streakCount) {
        streakCount.textContent = quizState.streak;
    }
    
    // Record start time for this question
    quizState.questionStartTimes[quizState.currentQuestionIndex] = new Date();
}

// Update navigation buttons based on current question position
function updateNavigationButtons() {
    // Next button is disabled only on the last question
    nextBtn.disabled = quizState.currentQuestionIndex === quizState.questions.length - 1;
    
    // Submit button is only enabled on the last question
    if (quizState.currentQuestionIndex === quizState.questions.length - 1) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

// Select an option
function selectOption(optionIndex) {
    // Record the selected answer
    quizState.selectedAnswers[quizState.currentQuestionIndex] = optionIndex;
    
    // Update UI to show selected option
    optionButtons.forEach((button, index) => {
        button.classList.remove('selected');
        if (index === optionIndex) {
            button.classList.add('selected');
        }
    });
}



// Go to next question
function goToNextQuestion() {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
        // Record end time for current question
        quizState.questionEndTimes[quizState.currentQuestionIndex] = new Date();
        quizState.timePerQuestion[quizState.currentQuestionIndex] = 
            (quizState.questionEndTimes[quizState.currentQuestionIndex] - 
             quizState.questionStartTimes[quizState.currentQuestionIndex]) / 1000;
        
        quizState.currentQuestionIndex++;
        loadCurrentQuestion();
        resetTimer();
    }
}

// Start the timer
function startTimer() {
    timeLeft = 30; // Reset to 30 seconds per question
    timerElement.textContent = timeLeft;
    
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            // Time is up - record the time and move to next question
            quizState.questionEndTimes[quizState.currentQuestionIndex] = new Date();
            quizState.timePerQuestion[quizState.currentQuestionIndex] = 
                (quizState.questionEndTimes[quizState.currentQuestionIndex] - 
                 quizState.questionStartTimes[quizState.currentQuestionIndex]) / 1000;
            
            // If we have more questions, move to next, otherwise submit
            if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
                quizState.currentQuestionIndex++;
                if (quizState.currentQuestionIndex < quizState.questions.length) {
                    loadCurrentQuestion();
                    resetTimer();
                }
            } else {
                submitQuiz();
            }
        }
    }, 1000);
}

// Reset the timer
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    startTimer();
}

// Submit the quiz
async function submitQuiz() {
    // Record the end time for the last question if not already recorded
    if (!quizState.questionEndTimes[quizState.currentQuestionIndex]) {
        quizState.questionEndTimes[quizState.currentQuestionIndex] = new Date();
        quizState.timePerQuestion[quizState.currentQuestionIndex] = 
            (quizState.questionEndTimes[quizState.currentQuestionIndex] - 
             quizState.questionStartTimes[quizState.currentQuestionIndex]) / 1000;
    }
    
    // Calculate results
    calculateResults();
    
    // Send results to PHP backend
    await saveResultsToServer();
    
    // Show results screen
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    // Display results
    displayResults();
}

// Calculate quiz results
function calculateResults() {
    let correctCount = 0;
    let incorrectCount = 0;
    
    quizState.questions.forEach((question, index) => {
        if (quizState.selectedAnswers[index] === question.correct) {
            correctCount++;
            updateStreak(true);
        } else {
            incorrectCount++;
            updateStreak(false);
        }
    });
    
    // Store results in quiz state
    quizState.correctCount = correctCount;
    quizState.incorrectCount = incorrectCount;
    quizState.totalTime = (new Date() - quizState.startTime) / 1000;
    quizState.scorePercentage = Math.round((correctCount / quizState.questions.length) * 100);
}

// Display the results
function displayResults() {
    correctAnswersElement.textContent = quizState.correctCount;
    incorrectAnswersElement.textContent = quizState.incorrectCount;
    scorePercentageElement.textContent = quizState.scorePercentage;
    totalTimeElement.textContent = quizState.totalTime.toFixed(2);
    
    // Update new features in results
    if (maxStreakElement) maxStreakElement.textContent = quizState.maxStreak;
    
    // Calculate average time per question
    const avgTime = quizState.questions.length > 0 ? 
        (quizState.totalTime / quizState.questions.length).toFixed(2) : 0;
    if (avgTimePerQuestionElement) avgTimePerQuestionElement.textContent = avgTime;
    
    // Generate detailed question analysis
    generateQuestionAnalysis();
    
    // Create chart showing performance
    createResultsChart();
}

// Generate detailed question analysis
function generateQuestionAnalysis() {
    const questionAnalysisElement = document.getElementById('question-analysis');
    questionAnalysisElement.innerHTML = '';
    
    quizState.questions.forEach((question, index) => {
        const isCorrect = quizState.selectedAnswers[index] === question.correct;
        const timeSpent = quizState.timePerQuestion[index] !== undefined ? 
                         quizState.timePerQuestion[index].toFixed(2) : 'N/A';
        
        const questionResultDiv = document.createElement('div');
        questionResultDiv.className = `question-result ${isCorrect ? 'correct' : 'incorrect'}`;
        
        questionResultDiv.innerHTML = `
            <div>Question ${index + 1}: ${isCorrect ? 'Correct' : 'Incorrect'}</div>
            <div>Time: ${timeSpent}s</div>
        `;
        
        questionAnalysisElement.appendChild(questionResultDiv);
    });
}

// Create results chart
function createResultsChart() {
    const ctx = document.getElementById('results-chart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.resultsChart) {
        window.resultsChart.destroy();
    }
    
    // Prepare data for chart
    const labels = [];
    const timeData = [];
    const correctnessData = [];
    
    quizState.questions.forEach((question, index) => {
        labels.push(`Q${index + 1}`);
        timeData.push(quizState.timePerQuestion[index]?.toFixed(2) || 0);
        correctnessData.push(quizState.selectedAnswers[index] === question.correct ? 1 : 0);
    });
    
    // Create chart
    window.resultsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Time per Question (seconds)',
                    data: timeData,
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1,
                    yAxisID: 'y-time'
                },
                {
                    label: 'Correct Answer (1=Yes, 0=No)',
                    data: correctnessData,
                    backgroundColor: 'rgba(75, 192, 192, 0.5)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1,
                    type: 'line',
                    yAxisID: 'y-correctness'
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    position: 'left',
                    id: 'y-time'
                },
                y1: {
                    beginAtZero: true,
                    position: 'right',
                    id: 'y-correctness',
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Implement 50-50 lifeline
function useFiftyFifty() {
    if (quizState.lifelines.fiftyFifty <= 0) {
        alert("You've used all your 50-50 lifelines!");
        return;
    }
    
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const correctAnswer = currentQuestion.correct;
    
    // Find two incorrect answers to eliminate
    const incorrectOptions = [];
    for (let i = 0; i < currentQuestion.options.length; i++) {
        if (i !== correctAnswer) {
            incorrectOptions.push(i);
        }
    }
    
    // Randomly select two incorrect options to eliminate
    const optionsToRemove = [];
    while (optionsToRemove.length < 2 && incorrectOptions.length > 0) {
        const randomIndex = Math.floor(Math.random() * incorrectOptions.length);
        optionsToRemove.push(incorrectOptions[randomIndex]);
        incorrectOptions.splice(randomIndex, 1);
    }
    
    // Disable the eliminated options
    optionsToRemove.forEach(index => {
        optionButtons[index].disabled = true;
        optionButtons[index].style.opacity = '0.5';
        optionButtons[index].style.textDecoration = 'line-through';
    });
    
    // Update lifeline count
    quizState.lifelines.fiftyFifty--;
    
    // Update UI to show remaining lifelines
    updateLifelineDisplay();
    
    // Add animation effect
    optionButtons.forEach((button, index) => {
        if (optionsToRemove.includes(index)) {
            button.classList.add('eliminated');
        }
    });
}

// Implement Skip lifeline
function useSkip() {
    if (quizState.lifelines.skip <= 0) {
        alert("You've used all your skip lifelines!");
        return;
    }
    
    // Update lifeline count
    quizState.lifelines.skip--;
    
    // Update UI to show remaining lifelines
    updateLifelineDisplay();
    
    // Move to next question if available
    goToNextQuestion();
}

// Implement Hint lifeline
function useHint() {
    if (quizState.hintUsed[quizState.currentQuestionIndex]) {
        alert("Hint already used for this question!");
        return;
    }
    
    const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
    const hint = getHintForQuestion(currentQuestion);
    
    // Show hint to user
    alert(`Hint: ${hint}`);
    
    // Mark that hint was used for this question
    quizState.hintUsed[quizState.currentQuestionIndex] = true;
}

// Helper function to get hints for questions
function getHintForQuestion(question) {
    // This is a simple hint generation - in a real app, hints would be pre-defined
    // For now, we'll create context-based hints
    const questionLower = question.question.toLowerCase();
    
    if (questionLower.includes('capital')) {
        return "Think about major cities in that country.";
    } else if (questionLower.includes('planet')) {
        return "Consider the position from the sun or color.";
    } else if (questionLower.includes('largest') || questionLower.includes('smallest')) {
        return "Consider the size of the items being compared.";
    } else if (questionLower.includes('year') || questionLower.includes('date')) {
        return "Think about the historical period.";
    } else if (questionLower.includes('element')) {
        return "Look at the periodic table.";
    } else {
        return "Consider the context of the question carefully.";
    }
}

// Update lifeline display in UI
function updateLifelineDisplay() {
    if (fiftyFiftyCount) fiftyFiftyCount.textContent = quizState.lifelines.fiftyFifty;
    if (skipCount) skipCount.textContent = quizState.lifelines.skip;
    
    // Update button states based on available lifelines
    if (fiftyFiftyBtn) {
        fiftyFiftyBtn.disabled = quizState.lifelines.fiftyFifty <= 0;
    }
    if (skipBtn) {
        skipBtn.disabled = quizState.lifelines.skip <= 0;
    }
}

// Track streak (consecutive correct answers)
function updateStreak(isCorrect) {
    if (isCorrect) {
        quizState.streak++;
        if (quizState.streak > quizState.maxStreak) {
            quizState.maxStreak = quizState.streak;
        }
    } else {
        quizState.streak = 0; // Reset streak on wrong answer
    }
}



// Restart the quiz
function restartQuiz() {
    // Clear timer interval
    clearInterval(timerInterval);
    
    // Hide results screen and show selection screen
    resultsScreen.classList.remove('active');
    quizSelectionScreen.classList.add('active');
    
    // Reset quiz state
    quizState = {
        currentQuestionIndex: 0,
        selectedAnswers: [],
        startTime: null,
        questionStartTimes: [],
        questionEndTimes: [],
        timePerQuestion: [],
        category: null,
        difficulty: null,
        questions: [],
        streak: 0,
        maxStreak: 0,
        hintUsed: [],
        lifelines: {
            fiftyFifty: 1,
            skip: 2
        }
    };
    
    // Reset UI elements
    optionButtons.forEach(button => {
        button.classList.remove('selected', 'correct', 'incorrect', 'eliminated');
        button.disabled = false;
        button.style.opacity = '1';
        button.style.textDecoration = 'none';
    });
}

// Update total questions display
function updateTotalQuestionsDisplay() {
    totalQuestionsElement.textContent = 10; // Default placeholder
}