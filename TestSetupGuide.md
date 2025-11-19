# Quiz Application - Selenium WebDriver Test Setup and Execution Guide

## Prerequisites

1. **Java Development Kit (JDK)**
   - Install JDK 11 or higher
   - Set JAVA_HOME environment variable

2. **Maven**
   - Install Maven (version 3.6.0 or higher)
   - Verify installation: `mvn -version`

3. **Chrome Browser**
   - Install the latest version of Google Chrome
   - Download ChromeDriver from [ChromeDriver Downloads](https://chromedriver.chromium.org/)
   - Extract and note the path to chromedriver.exe

4. **Git (optional)**
   - For cloning the repository

## Project Setup

1. **Clone or Download the Project**
   ```
   git clone [YOUR_REPOSITORY_URL]
   cd quiz_app
   ```

2. **Verify Project Structure**
   ```
   quiz_app/
   ├── index.html
   ├── style.css
   ├── script.js
   ├── README.md
   ├── QuizAppTest.java
   ├── pom.xml
   └── screenshots/
   ```

3. **Update ChromeDriver Path**
   - Edit `QuizAppTest.java` and update the ChromeDriver path on line 10:
   ```java
   System.setProperty("webdriver.chrome.driver", "path/to/chromedriver.exe");
   ```
   Replace "path/to/chromedriver.exe" with the actual path to your ChromeDriver executable.

## Running the Test with Maven

1. **Navigate to Project Directory**
   ```
   cd path/to/quiz_app
   ```

2. **Compile the Project**
   ```
   mvn compile
   ```

3. **Run the Test**
   ```
   mvn exec:java -Dexec.mainClass="com.quizapp.test.QuizAppTest"
   ```

## Alternative: Running in IDE

### Eclipse Setup:
1. Create a new Java project
2. Copy `QuizAppTest.java` to your project's source folder
3. Right-click on project > Properties > Java Build Path > Libraries
4. Add External JARs and select Selenium JARs (or add via Maven dependency)
5. Run as Java Application

### IntelliJ IDEA Setup:
1. Create a new Java project
2. Copy `QuizAppTest.java` to your project's src folder
3. File > Project Structure > Libraries > Add JARs or directories
4. Add Selenium JARs (or configure via Maven)
5. Run the class as Java Application

## Maven Dependencies

The `pom.xml` file includes all necessary dependencies:
- Selenium WebDriver (4.15.0)
- JUnit Jupiter (5.9.2) for testing
- Apache Commons IO (2.11.0) for file operations

If running without Maven, ensure these JAR files are in your classpath.

## Expected Test Flow

1. **Landing Page Verification**
   - Opens the quiz application
   - Verifies page title and URL
   - Takes screenshot of the landing page

2. **Quiz Start**
   - Selects a category (General Knowledge) and difficulty (Easy)
   - Starts the quiz
   - Verifies quiz screen with first question

3. **Question Navigation**
   - Navigates through all questions
   - Selects answers for each question
   - Takes screenshots at each step

4. **Quiz Submission**
   - Submits the completed quiz
   - Waits for results page to load

5. **Result Verification**
   - Verifies results display
   - Checks correct/incorrect answer counts
   - Takes final screenshots

## Screenshots

The test automatically saves screenshots in the `screenshots/` directory:
- `landing_page.png` - Initial page
- `quiz_started.png` - After starting the quiz
- `question_X.png` - Each question (X = question number)
- `before_submission.png` - Before submitting
- `results_page.png` - After submission
- `final_results.png` - Final results
- `error_screenshot.png` - If any errors occur

## Troubleshooting

**Common Issues:**

1. **ChromeDriver Not Found**
   - Ensure the path to chromedriver.exe is correct
   - Make sure ChromeDriver version matches your Chrome browser version

2. **Element Not Found**
   - Verify the HTML elements have the expected IDs
   - Check that the quiz application is properly loaded

3. **Timeout Errors**
   - Increase the WebDriverWait timeout duration
   - Ensure the quiz application is responsive

4. **Permission Errors**
   - Make sure the screenshots directory exists and is writable
   - Check file permissions

## Test Automation Features

1. **Explicit Waits**: Uses WebDriverWait to ensure elements are loaded
2. **Screenshots**: Captures screenshots at each significant step
3. **Error Handling**: Includes try-catch blocks for error management
4. **Logging**: Console output shows test progress

## Creating the Screen Recording

To create the required screen recording:

1. **Use built-in screen recording tools:**
   - Windows: Game Bar (Win + G) or Steps Recorder
   - macOS: QuickTime Player or built-in screen recording
   - Third-party tools: OBS Studio, CamStudio

2. **Record the entire test execution:**
   - Start screen recording before running the test
   - Run the Selenium test
   - Stop recording after the test completes

3. **Upload to Google Drive:**
   - Upload the recorded video to Google Drive
   - Share the public link for submission

## Expected Output

Upon successful execution, the console should display:
- Page loading information
- Question navigation progress
- Answer selection confirmation
- Results verification
- Screenshot save confirmations
- Final test completion message

## Submission Requirements

For submission, ensure you have:
1. The complete Maven project with source code
2. All generated screenshots in the screenshots directory
3. A screen recording of the test execution (uploaded to Google Drive)
4. Test report document with results
5. GitHub repository with the complete automation codebase