<?php
// save_results.php - PHP backend to handle quiz results

header('Content-Type: application/json');

// Enable CORS for local development
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!$input || !isset($input['score']) || !isset($input['category']) || !isset($input['difficulty'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid input data']);
        exit;
    }
    
    // Process the results - in a real app, this would save to a database
    $score = $input['score'];
    $category = $input['category'];
    $difficulty = $input['difficulty'];
    $timeTaken = $input['timeTaken'] ?? 0;
    $correctAnswers = $input['correctAnswers'] ?? 0;
    $totalQuestions = $input['totalQuestions'] ?? 0;
    
    // For this example, we'll just log the results to a file (simulating database storage)
    $logData = [
        'timestamp' => date('Y-m-d H:i:s'),
        'score' => $score,
        'category' => $category,
        'difficulty' => $difficulty,
        'timeTaken' => $timeTaken,
        'correctAnswers' => $correctAnswers,
        'totalQuestions' => $totalQuestions
    ];
    
    // Append to a log file
    file_put_contents('quiz_results.log', json_encode($logData) . "\n", FILE_APPEND | LOCK_EX);
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Results saved successfully',
        'saved_data' => $logData
    ]);
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>