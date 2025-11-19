# Dynamic Quiz Application

A dynamic quiz application with timer and result analysis built using PHP, HTML, CSS, and JavaScript.

## Live Deployment
The application is deployed and accessible at: http://myquizapp.unaux.com/

## Architecture

This application properly implements a PHP backend with JavaScript frontend integration:
- **PHP Backend**: Manages quiz data (quiz_data.php) and saves results (save_results.php)
- **JavaScript Frontend**: Handles all client-side functionality and state management
- **JavaScript Integration Requirements**: All quiz state, answers, and results are managed in JavaScript variables during the quiz session
- **Full Stack Operation**: Combines PHP backend capabilities with JavaScript frontend functionality as required

## Features

- Multiple quiz categories (General Knowledge, Science, History, Geography, Mathematics)
- Three difficulty levels (Easy, Medium, Hard)
- Countdown timer for each question (30 seconds)
- Question navigation (Next button only - no back navigation)
- Detailed results analysis
- Unique features: Lifelines (50-50, Skip, Hint), Streak tracking
- Submit button only enabled at quiz end with highlighting
- Performance visualization charts
- Responsive design for desktop, tablet, and mobile devices

## Files Structure

- `index.php` - Main PHP file containing the quiz interface
- `quiz_data.php` - PHP backend for managing quiz questions
- `save_results.php` - PHP backend for saving quiz results
- `style.css` - CSS file for styling and responsive design
- `script.js` - JavaScript file with all quiz functionality
- `quiz_results.log` - Log file for storing quiz results (simulated database)
- `README.md` - This documentation file

## How to Use

1. Serve the application through a PHP server
2. Open `index.php` in a web browser
3. Select a quiz category and difficulty level
4. Click "Start Quiz" to begin
5. Answer questions within the time limit
6. Navigate to next questions using Next button only (no back navigation)
7. Submit the quiz when finished (Submit button only enabled at end)
8. Results are sent to the PHP backend for processing/storage
9. View detailed results with performance analysis

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- PHP (server-side processing)
- Chart.js for data visualization

## Quiz Data

The application includes pre-populated questions across five categories and three difficulty levels:

### Categories:
- General Knowledge
- Science
- History
- Geography
- Mathematics

### Difficulty Levels:
- Easy
- Medium
- Hard

Each difficulty level contains 5 questions, resulting in a total of 15 questions per category.

## Unique Features Implemented

1. **Quiz Selection Interface**
   - Category and difficulty selection dropdowns
   - Start button to begin the quiz

2. **Quiz Interface**
   - Timer display for each question
   - Progress indicator
   - Question text and multiple-choice options
   - Navigation buttons (Next, Submit)

3. **Timer Functionality**
   - 30-second countdown per question
   - Automatic submission when time runs out
   - Timer resets for each new question

4. **Forward-Only Navigation**
   - No back navigation allowed to previous questions
   - Linear quiz flow enforced

5. **Lifeline System**
   - 50-50: Eliminates two incorrect answers
   - Skip: Skip to the next question (limited uses)
   - Hint: Get contextual help for the question

6. **Streak Tracking**
   - Tracks consecutive correct answers
   - Shows current and maximum streak achieved

7. **Advanced Result Analysis**
   - Correct/incorrect answer count
   - Percentage score calculation
   - Total time taken
   - Time spent per question
   - Maximum streak achieved
   - Average time per question
   - Visual chart showing performance

8. **Backend Integration**
   - Questions fetched from PHP backend
   - Results saved to PHP backend
   - Server-side logging of results

9. **Enhanced UI/UX**
   - Submit button disabled until last question
   - Submit button highlighted when enabled with pulsing animation
   - Responsive design adapts to different screen sizes
   - Mobile-friendly interface