package com.quizapp.test;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.apache.commons.io.FileUtils;
import java.io.File;
import java.io.IOException;
import java.time.Duration;
import java.util.List;

public class QuizAppTest {
    
    public static void main(String[] args) {
        // Set up ChromeDriver path (adjust path as needed)
        System.setProperty("webdriver.chrome.driver", "path/to/chromedriver");
        
        // Initialize WebDriver
        WebDriver driver = new ChromeDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        
        try {
            // Step 1: Verify Landing Page
            System.out.println("Opening quiz application URL...");
            driver.get("file:///D:/code/frugal_app/quiz_app/index.html");
            
            // Verify the page loaded correctly
            String pageTitle = driver.getTitle();
            String currentUrl = driver.getCurrentUrl();
            
            System.out.println("Page Title: " + pageTitle);
            System.out.println("Current URL: " + currentUrl);
            
            // Take screenshot of landing page
            takeScreenshot(driver, "landing_page.png");
            
            // Step 2: Start Quiz
            System.out.println("\nStarting the quiz...");
            WebElement startQuizButton = wait.until(
                ExpectedConditions.elementToBeClickable(By.id("start-btn"))
            );
            
            // Select a category and difficulty
            Select categoryDropdown = new Select(driver.findElement(By.id("category")));
            categoryDropdown.selectByValue("general");
            
            Select difficultyDropdown = new Select(driver.findElement(By.id("difficulty")));
            difficultyDropdown.selectByValue("easy");
            
            // Click the start button
            startQuizButton.click();
            
            // Wait for the quiz screen to load
            wait.until(ExpectedConditions.presenceOfElementLocated(By.id("quiz-screen")));
            System.out.println("Quiz screen loaded successfully.");
            
            // Take screenshot of quiz start
            takeScreenshot(driver, "quiz_started.png");
            
            // Step 3: Question Navigation & Answer Selection
            System.out.println("\nNavigating through questions and selecting answers...");
            
            // Get total number of questions
            String totalQuestionsText = driver.findElement(By.id("total-questions")).getText();
            int totalQuestions = Integer.parseInt(totalQuestionsText);
            
            System.out.println("Total questions: " + totalQuestions);
            
            for (int i = 0; i < totalQuestions; i++) {
                // Wait for the question to load
                wait.until(ExpectedConditions.presenceOfElementLocated(By.id("question-text")));
                
                // Get question text
                String questionText = driver.findElement(By.id("question-text")).getText();
                System.out.println("Question " + (i + 1) + ": " + questionText);
                
                // Take screenshot of current question
                takeScreenshot(driver, "question_" + (i + 1) + ".png");
                
                // Select an answer (for demonstration, we'll select the first option)
                // In a real test, you'd select the correct answer based on the question
                List<WebElement> optionButtons = driver.findElements(By.className("option-btn"));
                
                // Click the first option button
                if (!optionButtons.isEmpty()) {
                    optionButtons.get(0).click();
                    System.out.println("Selected answer for question " + (i + 1));
                }
                
                // Wait a bit to see the selection
                Thread.sleep(1000);
                
                // Move to next question if not the last one
                if (i < totalQuestions - 1) {
                    WebElement nextButton = wait.until(
                        ExpectedConditions.elementToBeClickable(By.id("next-btn"))
                    );
                    nextButton.click();
                    
                    // Wait for the next question to load
                    wait.until(ExpectedConditions.stalenessOf(optionButtons.get(0)));
                }
            }
            
            // Step 4: Submit Quiz
            System.out.println("\nSubmitting the quiz...");
            
            // Take screenshot before submission
            takeScreenshot(driver, "before_submission.png");
            
            WebElement submitButton = wait.until(
                ExpectedConditions.elementToBeClickable(By.id("submit-btn"))
            );
            submitButton.click();
            
            // Wait for results page to load
            wait.until(ExpectedConditions.presenceOfElementLocated(By.id("results-screen")));
            System.out.println("Quiz submitted successfully.");
            
            // Step 5: Score Calculation - Verify results page
            System.out.println("\nVerifying results page...");
            
            // Take screenshot of results page
            takeScreenshot(driver, "results_page.png");
            
            // Verify elements on results page
            WebElement correctAnswersElement = driver.findElement(By.id("correct-answers"));
            WebElement incorrectAnswersElement = driver.findElement(By.id("incorrect-answers"));
            WebElement scorePercentageElement = driver.findElement(By.id("score-percentage"));
            
            String correctAnswers = correctAnswersElement.getText();
            String incorrectAnswers = incorrectAnswersElement.getText();
            String scorePercentage = scorePercentageElement.getText();
            
            System.out.println("Correct Answers: " + correctAnswers);
            System.out.println("Incorrect Answers: " + incorrectAnswers);
            System.out.println("Score Percentage: " + scorePercentage + "%");
            
            // Take final screenshot
            takeScreenshot(driver, "final_results.png");
            
            System.out.println("\nQuiz application test completed successfully!");
            
        } catch (Exception e) {
            System.out.println("An error occurred during testing: " + e.getMessage());
            e.printStackTrace();
            
            // Take error screenshot
            try {
                takeScreenshot(driver, "error_screenshot.png");
            } catch (IOException ioException) {
                System.out.println("Could not save error screenshot: " + ioException.getMessage());
            }
        } finally {
            // Close the browser
            System.out.println("\nClosing the browser...");
            driver.quit();
        }
    }
    
    // Helper method to take screenshots
    private static void takeScreenshot(WebDriver driver, String fileName) {
        try {
            File screenshotFile = driver.getScreenshotAs(org.openqa.selenium.OutputType.FILE);
            File destinationFile = new File("screenshots/" + fileName);
            FileUtils.copyFile(screenshotFile, destinationFile);
            System.out.println("Screenshot saved: " + fileName);
        } catch (IOException e) {
            System.out.println("Failed to save screenshot: " + e.getMessage());
        }
    }
}