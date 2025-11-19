<?php
// quiz_data.php - PHP backend to manage quiz data

// Set content type to JSON
header('Content-Type: application/json');

// Quiz questions data stored in PHP
$quizData = array(
    'general' => array(
        'easy' => array(
            array(
                'question' => 'What is the capital of France?',
                'options' => array('Berlin', 'Madrid', 'Paris', 'Rome'),
                'correct' => 2
            ),
            array(
                'question' => 'Which planet is known as the Red Planet?',
                'options' => array('Earth', 'Mars', 'Jupiter', 'Venus'),
                'correct' => 1
            ),
            array(
                'question' => 'How many continents are there?',
                'options' => array('5', '6', '7', '8'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the largest mammal?',
                'options' => array('Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'),
                'correct' => 1
            ),
            array(
                'question' => 'Which language is primarily spoken in Brazil?',
                'options' => array('Spanish', 'Portuguese', 'French', 'English'),
                'correct' => 1
            )
        ),
        'medium' => array(
            array(
                'question' => 'Who painted the Mona Lisa?',
                'options' => array('Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the smallest country in the world?',
                'options' => array('Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'),
                'correct' => 1
            ),
            array(
                'question' => 'Which element has the chemical symbol \'O\'?',
                'options' => array('Gold', 'Oxygen', 'Osmium', 'Oganesson'),
                'correct' => 1
            ),
            array(
                'question' => 'In which year did World War II end?',
                'options' => array('1943', '1945', '1947', '1950'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the largest ocean on Earth?',
                'options' => array('Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'),
                'correct' => 3
            )
        ),
        'hard' => array(
            array(
                'question' => 'Who wrote \'To Kill a Mockingbird\'?',
                'options' => array('Harper Lee', 'Mark Twain', 'Ernest Hemingway', 'F. Scott Fitzgerald'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the rarest blood type?',
                'options' => array('A-', 'B+', 'AB-', 'AB+'),
                'correct' => 2
            ),
            array(
                'question' => 'Which country has the most natural lakes?',
                'options' => array('Canada', 'Russia', 'United States', 'Finland'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the hardest natural substance on Earth?',
                'options' => array('Gold', 'Iron', 'Diamond', 'Platinum'),
                'correct' => 2
            ),
            array(
                'question' => 'Which planet has the most moons?',
                'options' => array('Jupiter', 'Saturn', 'Uranus', 'Neptune'),
                'correct' => 1
            )
        )
    ),
    'science' => array(
        'easy' => array(
            array(
                'question' => 'What is the chemical symbol for water?',
                'options' => array('H2O', 'CO2', 'NaCl', 'O2'),
                'correct' => 0
            ),
            array(
                'question' => 'How many bones are in the human body?',
                'options' => array('206', '300', '150', '187'),
                'correct' => 0
            ),
            array(
                'question' => 'What gas do plants absorb from the atmosphere?',
                'options' => array('Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the center of an atom called?',
                'options' => array('Nucleus', 'Proton', 'Electron', 'Neutron'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the largest organ in the human body?',
                'options' => array('Heart', 'Liver', 'Skin', 'Lungs'),
                'correct' => 2
            )
        ),
        'medium' => array(
            array(
                'question' => 'What is the speed of light?',
                'options' => array('299,792,458 m/s', '150,000,000 m/s', '300,000,000 m/s', '250,000,000 m/s'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the most abundant element in the universe?',
                'options' => array('Oxygen', 'Helium', 'Hydrogen', 'Carbon'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the study of earthquakes called?',
                'options' => array('Seismology', 'Meteorology', 'Geology', 'Oceanography'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the pH value of pure water?',
                'options' => array('6', '7', '8', '5'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the largest bone in the human body?',
                'options' => array('Tibia', 'Femur', 'Humerus', 'Fibula'),
                'correct' => 1
            )
        ),
        'hard' => array(
            array(
                'question' => 'What is the most electronegative element?',
                'options' => array('Fluorine', 'Oxygen', 'Chlorine', 'Nitrogen'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the term for the bending of light as it passes through a medium?',
                'options' => array('Reflection', 'Diffraction', 'Refraction', 'Absorption'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the unit of electrical resistance?',
                'options' => array('Volt', 'Ampere', 'Ohm', 'Watt'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the process by which plants convert sunlight into food?',
                'options' => array('Respiration', 'Photosynthesis', 'Transpiration', 'Digestion'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the atomic number of Carbon?',
                'options' => array('4', '6', '8', '12'),
                'correct' => 1
            )
        )
    ),
    'history' => array(
        'easy' => array(
            array(
                'question' => 'In which year did World War I begin?',
                'options' => array('1914', '1915', '1916', '1917'),
                'correct' => 0
            ),
            array(
                'question' => 'Who was the first president of the United States?',
                'options' => array('Thomas Jefferson', 'Abraham Lincoln', 'George Washington', 'John Adams'),
                'correct' => 2
            ),
            array(
                'question' => 'Which ancient wonder was located in Alexandria?',
                'options' => array('Hanging Gardens', 'Colossus', 'Lighthouse', 'Pyramids'),
                'correct' => 2
            ),
            array(
                'question' => 'Who discovered America?',
                'options' => array('Ferdinand Magellan', 'Christopher Columbus', 'Leif Erikson', 'Vasco da Gama'),
                'correct' => 1
            ),
            array(
                'question' => 'In which year did the Titanic sink?',
                'options' => array('1910', '1912', '1914', '1916'),
                'correct' => 1
            )
        ),
        'medium' => array(
            array(
                'question' => 'Which empire was ruled by Julius Caesar?',
                'options' => array('Greek Empire', 'Persian Empire', 'Roman Empire', 'Ottoman Empire'),
                'correct' => 2
            ),
            array(
                'question' => 'The Renaissance period originated in which country?',
                'options' => array('France', 'Germany', 'Italy', 'Spain'),
                'correct' => 2
            ),
            array(
                'question' => 'Who was known as the \'Napoleon of Crime\'?',
                'options' => array('Jack the Ripper', 'Sherlock Holmes', 'Professor Moriarty', 'Arsène Lupin'),
                'correct' => 2
            ),
            array(
                'question' => 'In which year was the Declaration of Independence signed?',
                'options' => array('1774', '1776', '1778', '1780'),
                'correct' => 1
            ),
            array(
                'question' => 'Which ancient civilization built Machu Picchu?',
                'options' => array('Aztecs', 'Mayans', 'Incas', 'Olmecs'),
                'correct' => 2
            )
        ),
        'hard' => array(
            array(
                'question' => 'The Treaty of Westphalia ended which conflict?',
                'options' => array('Hundred Years\' War', 'Thirty Years\' War', 'Franco-Prussian War', 'Crimean War'),
                'correct' => 1
            ),
            array(
                'question' => 'Who was the last Tsar of Russia?',
                'options' => array('Alexander III', 'Nicholas II', 'Peter the Great', 'Ivan the Terrible'),
                'correct' => 1
            ),
            array(
                'question' => 'The Magna Carta was signed in which year?',
                'options' => array('1215', '1315', '1415', '1515'),
                'correct' => 0
            ),
            array(
                'question' => 'Which battle ended the Napoleonic Wars?',
                'options' => array('Battle of Trafalgar', 'Battle of Borodino', 'Battle of Waterloo', 'Battle of Austerlitz'),
                'correct' => 2
            ),
            array(
                'question' => 'The Great Wall of China was primarily built during which dynasty?',
                'options' => array('Han Dynasty', 'Tang Dynasty', 'Song Dynasty', 'Ming Dynasty'),
                'correct' => 3
            )
        )
    ),
    'geography' => array(
        'easy' => array(
            array(
                'question' => 'What is the largest country in the world?',
                'options' => array('China', 'United States', 'Russia', 'Canada'),
                'correct' => 2
            ),
            array(
                'question' => 'Which continent is the smallest?',
                'options' => array('Europe', 'Australia', 'South America', 'Antarctica'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the longest river in the world?',
                'options' => array('Amazon', 'Nile', 'Mississippi', 'Yangtze'),
                'correct' => 1
            ),
            array(
                'question' => 'Which desert is the largest in the world?',
                'options' => array('Sahara', 'Gobi', 'Kalahari', 'Antarctica'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the highest mountain in the world?',
                'options' => array('K2', 'Mount Kilimanjaro', 'Mount Everest', 'Denali'),
                'correct' => 2
            )
        ),
        'medium' => array(
            array(
                'question' => 'Which country has the most islands?',
                'options' => array('Norway', 'Sweden', 'Finland', 'Indonesia'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the deepest oceanic trench?',
                'options' => array('Mariana Trench', 'Tonga Trench', 'Puerto Rico Trench', 'Japan Trench'),
                'correct' => 0
            ),
            array(
                'question' => 'Which country is known as the Land of the Rising Sun?',
                'options' => array('China', 'South Korea', 'Japan', 'Thailand'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the smallest country in the world?',
                'options' => array('Monaco', 'Vatican City', 'San Marino', 'Liechtenstein'),
                'correct' => 1
            ),
            array(
                'question' => 'Which river flows through London?',
                'options' => array('Thames', 'Seine', 'Danube', 'Rhine'),
                'correct' => 0
            )
        ),
        'hard' => array(
            array(
                'question' => 'Which country has the most time zones?',
                'options' => array('Russia', 'United States', 'France', 'China'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the world\'s largest lake by volume?',
                'options' => array('Caspian Sea', 'Lake Superior', 'Lake Baikal', 'Lake Victoria'),
                'correct' => 2
            ),
            array(
                'question' => 'Which country is the most densely populated?',
                'options' => array('India', 'Bangladesh', 'South Korea', 'Singapore'),
                'correct' => 3
            ),
            array(
                'question' => 'What is the world\'s longest mountain range?',
                'options' => array('Himalayas', 'Rocky Mountains', 'Andes', 'Alps'),
                'correct' => 2
            ),
            array(
                'question' => 'Which African country is known as the Horn of Africa?',
                'options' => array('Nigeria', 'Egypt', 'Ethiopia', 'Somalia'),
                'correct' => 3
            )
        )
    ),
    'math' => array(
        'easy' => array(
            array(
                'question' => 'What is 15% of 200?',
                'options' => array('25', '30', '35', '40'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the square root of 144?',
                'options' => array('10', '11', '12', '13'),
                'correct' => 2
            ),
            array(
                'question' => 'How many sides does a hexagon have?',
                'options' => array('5', '6', '7', '8'),
                'correct' => 1
            ),
            array(
                'question' => 'What is 7 x 8?',
                'options' => array('54', '56', '58', '60'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the next number in the sequence: 2, 4, 6, 8, ...?',
                'options' => array('9', '10', '11', '12'),
                'correct' => 1
            )
        ),
        'medium' => array(
            array(
                'question' => 'What is the value of π (pi) to two decimal places?',
                'options' => array('3.14', '3.16', '3.18', '3.20'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the area of a circle with radius 5?',
                'options' => array('25π', '10π', '50π', 'π'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the sum of the angles in a triangle?',
                'options' => array('90°', '180°', '270°', '360°'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the derivative of x²?',
                'options' => array('x', '2x', 'x²', '2'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the Pythagorean theorem?',
                'options' => array('a² + b² = c²', 'a + b = c', 'a² - b² = c²', 'a² + c² = b²'),
                'correct' => 0
            )
        ),
        'hard' => array(
            array(
                'question' => 'What is the value of e (Euler\'s number) to two decimal places?',
                'options' => array('2.71', '2.72', '3.14', '1.41'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the integral of 2x dx?',
                'options' => array('x²', 'x³/3', 'x² + C', '2x² + C'),
                'correct' => 2
            ),
            array(
                'question' => 'What is the golden ratio?',
                'options' => array('1.414', '1.618', '2.718', '3.141'),
                'correct' => 1
            ),
            array(
                'question' => 'What is the solution to the equation x² - 5x + 6 = 0?',
                'options' => array('x = 2, 3', 'x = 1, 6', 'x = -2, -3', 'x = 0, 5'),
                'correct' => 0
            ),
            array(
                'question' => 'What is the limit of (sin x)/x as x approaches 0?',
                'options' => array('0', '1', '∞', 'Does not exist'),
                'correct' => 1
            )
        )
    )
);

// Get requested category and difficulty from query parameters
$category = isset($_GET['category']) ? $_GET['category'] : 'general';
$difficulty = isset($_GET['difficulty']) ? $_GET['difficulty'] : 'easy';

// Return the requested quiz data
if (isset($quizData[$category][$difficulty])) {
    echo json_encode($quizData[$category][$difficulty]);
} else {
    // If invalid category or difficulty, return general easy as default
    echo json_encode($quizData['general']['easy']);
}
?>