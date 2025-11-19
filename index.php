<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dynamic Quiz Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Dynamic Quiz Application</h1>
        </header>
        
        <!-- Quiz Selection Screen -->
        <section id="quiz-selection" class="screen active">
            <div class="selection-container">
                <div class="label-group">
                    <label for="category">Category:</label>
                    <select id="category">
                        <option value="general">General Knowledge</option>
                        <option value="science">Science</option>
                        <option value="history">History</option>
                        <option value="geography">Geography</option>
                        <option value="math">Mathematics</option>
                    </select>
                </div>
                
                <div class="label-group">
                    <label for="difficulty">Difficulty:</label>
                    <select id="difficulty">
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                </div>
                
                <button id="start-btn">Start Quiz</button>
            </div>
        </section>
        
        <!-- Quiz Screen -->
        <section id="quiz-screen" class="screen">
            <div class="quiz-header">
                <div class="timer">Time: <span id="timer">30</span>s</div>
                <div class="progress">Question <span id="current-question">1</span> of <span id="total-questions">10</span></div>
                <div class="lifelines">
                    <button id="fifty-fifty-btn" class="lifeline-btn" title="50-50: Eliminate two wrong answers">50-50 ( <span id="fifty-fifty-count">1</span> )</button>
                    <button id="skip-btn" class="lifeline-btn" title="Skip: Skip to the next question">Skip ( <span id="skip-count">2</span> )</button>
                    <button id="hint-btn" class="lifeline-btn" title="Hint: Get a hint for this question">Hint</button>
                </div>
                <div class="streak">Streak: <span id="streak-count">0</span></div>
            </div>
            
            <div class="quiz-content">
                <h3 id="question-text">Question will appear here</h3>
                
                <div class="options">
                    <button class="option-btn" data-option="0"></button>
                    <button class="option-btn" data-option="1"></button>
                    <button class="option-btn" data-option="2"></button>
                    <button class="option-btn" data-option="3"></button>
                </div>
                
                <div class="navigation">
                    <button id="next-btn">Next</button>
                    <button id="submit-btn" disabled>Submit Quiz</button>
                </div>
            </div>
        </section>
        
        <!-- Results Screen -->
        <section id="results-screen" class="screen">
            <h2>Quiz Results</h2>
            <div id="results-content">
                <div class="summary">
                    <h3>Summary</h3>
                    <p>Correct Answers: <span id="correct-answers">0</span></p>
                    <p>Incorrect Answers: <span id="incorrect-answers">0</span></p>
                    <p>Score: <span id="score-percentage">0</span>%</p>
                    <p>Total Time: <span id="total-time">0</span> seconds</p>
                </div>
                
                <div class="detailed-results">
                    <h3>Detailed Analysis</h3>
                    <div class="performance-stats">
                        <p>Maximum Streak: <span id="max-streak">0</span> correct answers in a row</p>
                        <p>Time per Question (Avg): <span id="avg-time-per-question">0</span>s</p>
                    </div>
                    <div id="chart-container">
                        <canvas id="results-chart"></canvas>
                    </div>
                    <div id="question-analysis"></div>
                </div>
            </div>
            <button id="restart-btn">Restart Quiz</button>
        </section>
    </div>
    
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="script.js"></script>
</body>
</html>