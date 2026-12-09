const templateData = {
    '0': {
        name: 'Tic Tac Toe ULTRA',
        image: '../images/ticTacToeULTRA.png',
        description: 'In this game, you can play tic-tac-toe. You can also pick your piece type and customize the game from a variety of different game settings.',
        importance: 'This game is important because it was my first ever HTML, CSS, and JavaScript game. This game is also important because it showed me the power of HTML, CSS, and JavaScript and is responsible for my decision to fully switch over from Roblox Studio.',
        playPage: '../ticTacToeCopy/index.html',
    },
    '1': {
        name: 'Snake Game',
        image: '../images/snakeGame.png',
        description: 'In this game you play as a hungry snake whose main objective is to eat as many apples as possible. Upon eating an apple, you grow in length, and you die if you eat yourself or go out of bounds.',
        importance: 'This game is important to me because it was my first game made entirely in a single JavaScript file (no external HTML or CSS pages). Through this game I learned how to add HTML elements via JavaScript.',
        playPage: '../snakeGameCopy/index.html',
    },
    '2': {
        name: 'Red Battle Undying',
        image: '../images/redBattleUndying.png',
        description: 'This game is a direct sequel to my scratch game titled Red Battle. In this game you must defeat the evil wizard Aldrin. To get to Aldrin you must defeat hordes upon hordes of different goblins. Each level you beat gives you access to new swords and bows.',
        importance: 'This game is important for two main reasons. The first reason is that I wrote this code in a very professional way (using semicolons, single quotes, and camel case). The second reason being that this was my first game to use an HTML canvas, which allowed me to render the graphics without having to use HTML or CSS. This game is also really big (just short of 5,000 lines of code).',
        playPage: '../redBattleUndyingCopy/index.html',
    },
    '3': {
        name: 'Chemistry Auto Balancer',
        image: '../images/chemistryAutoBalancer.png',
        description: 'This project was created to solve chemistry balancing equations. It is able to identify the components of a yeild equation and generate a multiplier which satisfies the equation.',
        importance: 'This project is important because it was one of my first projects I made where I had to really focus on optimization. The way the code works is by generating and testing random multipliers until it finds one that works. This takes a long time which is why I had to take optimization into account when making this project.',
        playPage: '../chemistryBalancing/index.html',
    },
    '4': {
        name: 'Chemistry Auto Balancer',
        image: '../images/cppChemistryAutoBalancer.png',
        description: 'This project is very similar to the JavaScript version I made. The main difference between the two is that the C++ version is slightly faster.',
        importance: 'This project is important because it was my first C++ project. Similarly to how I learned JavaScript, I decided to dive straight into the depths of C++.',
        playPage: 'https://www.programiz.com/online-compiler/0TjSF6gMgWHb8',
    },
    '5': {
        name: 'Pig Latin Converter',
        image: '../images/pigLatinConverter.png',
        description: 'This project allows a user to convert plain text into Pig Latin. It can convert multiple paragraphs of text in mere milliseconds thanks to its use of multithreading.',
        importance: 'This project is important because it was my first ever to use multithreading. This project is especially important because it was my second C++ project, which made my professional implementation of multithreading even more impressive.',
        playPage: 'https://www.programiz.com/online-compiler/9dIK3IuJHh3zq',
    },
    '6': {
        name: 'Roman Numerals Converter',
        image: '../images/romanNumeralConverter.png',
        description: 'This project allows a user to convert numbers to Roman numerals and Roman numerals to numbers. The program also detects invalid Roman numerals.',
        importance: 'This project is important because it highlights my growth as a programmer. I made a similar converter in Python about 1-2 years prior. I improved my code in every way, making it faster and safer (checks if input is valid).',
        playPage: 'https://www.programiz.com/online-compiler/6apVJFNNoexSF',
    },
    '7': {
        name: 'Tic Tac Toe',
        image: '../images/cppTicTacToe.png',
        description: 'This project allows a user to play tic-tac-toe against a bot.',
        importance: 'This project is important because it was my first project to ever utilize a bot to allow a user to play a two-player game by themself.',
        playPage: 'https://www.programiz.com/online-compiler/9tHwDYoiBM4BD',
    },
    '8': {
        name: 'Mouse Maze',
        image: '../images/mouseMaze.png',
        description: 'This project allows a user to create a maze for a mouse to complete. The mouse uses the A-star pathfinding algorithm to navigate through the maze.',
        importance: 'This project is important because it was my first project to use pointers, which are variables that point to a memory address. Pointers are a very complex and hard to learn topic so me utilizing it is impressive.',
        playPage: 'https://www.programiz.com/online-compiler/7TjS9RfhjWSaw',
    },
    '9': {
        name: 'Square Intersection',
        image: '../images/squareIntersects.png',
        description: 'This project allows a user to check if two two-dimensional squares intersect each other.',
        importance: 'This project is important because it exemplifies my programming growth. Not only does this project utilize pointers, but the way I went about checking intersections is unique and quite complex.',
        playPage: 'https://www.programiz.com/online-compiler/10nFRo8KnUgxh',
    },
    '10': {
        name: 'Calculator',
        image: '../images/calculator.png',
        description: 'This project is a fully working calculator that allows for all normal math operations (+, -, *, /, ^) and also allows for the use of parentheses.',
        importance: 'This project is important because it is by far one of, if not the most, complex codes I have ever made. This is mainly the case because of the parenthesies system which takes about 80% of the code.',
        playPage: 'https://www.programiz.com/online-compiler/1kNDdmtPBAiKs',
    },
    '11': {
        name: '4 In A Row',
        image: '../images/fourInARow.png',
        description: 'This project is a fully working four-in-a-row game where you play against a bot. The bot is very advanced, so winning will be a challenge.',
        importance: 'This project is important because it was my first ever project to include an advanced algorithm/bot. Not only can the bot play four in a row really well, but it can also predict the player\'s next move, giving it an advantage on where to play its next piece.',
        playPage: 'https://www.programiz.com/online-compiler/178bblxedOHVg',
    },
    '12': {
        name: 'Tic Tac Toe',
        image: '../images/ticTacToeSwift.png',
        description: 'This project is a Swift port of a Rust port of the C++ version of Tic Tac Toe that I made. In it you can play a bot in Tic Tac Toe.',
        importance: "This project is important because it was the first Swift program I ever made. This project familiarized me with Swift's syntax, which is more relaxed than C++ but more strict than JavaScript.",
        playPage: 'https://www.programiz.com/online-compiler/73eKhRiwHJCDr',
    },
    '13': {
        name: 'Word Ladder',
        image: '../images/wordLadder.png',
        description: 'In this project you can find all the connections from one 3-letter word to another 3-letter word. This project contains a BFS function for finding the fastest path and a DFS function for finding all paths.',
        importance: 'This project is important because it was my first project to utilize the BFS algorithm (and later the DFS algorithm). This initial utilization of the BFS algorithm would inspire me to utilize algorithms a lot more in my code.',
        playPage: 'https://www.programiz.com/online-compiler/36VkPl6JYoS8v',
    },
    '14': {
        name: 'Mouse Maze (BFS)',
        image: '../images/mouseMazeBFS.png',
        description: 'This project is a complete rewrite and redesign of my original C++ Mouse Maze that, instead of using A*, uses BFS. In this project you can make a maze for a mouse to navigate through.',
        importance: 'This project is important because it showed me the versatility of algorithms, as I was able to use the core algorithm from my word ladder creation in order to enable the mouse to pathfind.',
        playPage: 'https://www.programiz.com/online-compiler/0QRamfKimjE1c',
    },
    '15': {
        name: 'Conways Game of Life 2',
        image: '../images/conwaysGameOfLife2.png',
        description: "This project is a reimagining of Conway's Game of Life with a focus on cell warfare. In this project you can place multiple types of cells and watch as they battle it out for survival.",
        importance: 'This project is not really important in terms of highlighting my coding experience and knowledge; however, it is a cool creation of mine that I felt deserved to be archived.',
        playPage: 'https://www.programiz.com/online-compiler/8et0y5I2Q8k8y',
    },
    '16': {
        name: 'Roman Numerals Class',
        image: '../images/romanNumeralClass.png',
        description: 'This project is a complete Roman numerals class capable of converting Roman numerals to base ten and vice viseversa. It also comes with a built-in add, subtract, multiply, and divide method.',
        importance: 'This project is important not only because it was my first use of classes in Swift but also because it got me fixated on making my code as efficient and fast as possible.',
        playPage: 'https://www.programiz.com/online-compiler/59Jl20Ch7iRgk',
    },
    '17': {
        name: 'Mous Maze (DFS)',
        image: '../images/MouseMazeDFS.png',
        description: 'This project is a reimagining of "Mouse Maze" that utilizes the DFS algorithm in order to allow the user to not only make a maze but also assign risk values to tiles, which the mouse takes into consideration when navigating the maze.',
        importance: 'This project is important because it not only introduced me to DFS algorithms but also got me hooked on making my code as efficient and fast as possible. This is especially important for algorithms like DFS because they can be very resource intensive.',
        playPage: 'https://www.programiz.com/online-compiler/6V4BtvygeGDZO',
    },
    '18': {
        name: 'Dijkstras Algorithm',
        image: '../images/dijkstrasAlgorithm.png',
        description: "In this project you can create multiple connections between nodes, each with their own distance. Then, with the help of Dijkstra's algorithm, the shortest path to and from a node can be found.",
        importance: "This project is important because it introduced me to Dijkstra's algorithm. This project also introduced me to Bellman-Ford's algorithm, which is similar to Dijkstra's algorithm, but it is slower and is able to calculate with negative edge cases (negative distances).",
        playPage: 'https://www.programiz.com/online-compiler/5QRam5DBtjuPA',
    },
    '19': {
        name: 'Better Chemistry Auto Balancer',
        image: '../images/betterChemistryAutoBalancer.png',
        description: "This project is able to solve any chemistry balancing equation almost instantly.",
        importance: "This project is important because it saw me create a revolutionary variable-solving system, which allowed me to quickly and effortlessly balance the chemistry equation.",
        playPage: 'https://www.programiz.com/online-compiler/4Lqo9e1jrSg5v',
    },
    '20': {
        name: 'Eval Function (Calculator)',
        image: '../images/evalFunction.png',
        description: "This project is a recreation of Python's eval function, which is able to evaluate a mathematical equation given in a string form. For this project I opted to redesign my C++ calculator from the ground up to be faster, safer (catch errors), and handle exponents.",
        importance: 'This project is important because it highlights my coding expertise not only in Swift but also in other languages, as I was able to make a functioning calculator that was both fast and safe to use.',
        playPage: 'https://www.programiz.com/online-compiler/8n62bOez2macQ',
    },
    '21': {
        name: 'Boggle Solver',
        image: '../images/boggleSolver.png',
        description: 'This project allows the user to find all English words in a given Boggle board. This is accomplished by using a DFS algorithm along with a dictionary of all English words.',
        importance: 'This project is important because it was my first project to be designed to be run through a terminal rather than a compiler. This was necessary in order to hold the 36 thousand-word English dictionary, which was needed to allow the program to find all English words present on the board.',
        playPage: 'https://github.com/RealRottale1/Playground/tree/main/SwiftCreations/boggleSolver',
    },
    '22': {
        name: 'Hangman Helper',
        image: '../images/hangmanHelper.png',
        description: 'This project provides assistance to the user in order to efficiently solve any hangman game that uses words found in the English dictionary.',
        importance: 'This project is important because it highlights my focus on efficiency. All aspects of my code were painfully thought through in order to ensure the code worked as optimally and efficiently as possible. For example, I used sets as often as I could because they have O(1) time for search compared to arrays, which have O(n) time for search.',
        playPage: 'https://github.com/RealRottale1/Playground/tree/main/SwiftCreations/hangmanHelper',
    },
    '23': {
        name: 'Red Battle: Battle For Lyrinth',
        image: '../images/redBattleLyrinth.png',
        description: "Years before Red Battle Undying, the land of Lyrinth would see its first major war since the War of Power. In this game you can simulate the first battle of Lyrinth. Challenge your friends or go in solo and see if you can defend or capture the land of Lyrinth. Each race has a multitude of different units, each with their own weapons and abilities. You can also edit the terrain to simulate different battle fronts. And don't worry, the bosses and mini-bosses are included!",
        importance: 'This project is very important for a multitude of reasons. The first being that it is my very first game to be entirely rendered and run in a canvas (meaning absolutely NO HTML elements). This means that all the buttons and menus in the game were made by me. The second reason why this project is important is because it houses my most advanced pathfinding code yet. It is a modified A* algorithm that chains together similar units to avoid having to pathfind the entire map.',
        playPage: '../BattleForLyrinth/index.html',
    },
    '24': {
        name: 'MNot Wecib MC Simulator',
        image: '../images/notWECIBMCSimulator.png',
        description: "In this game you try to play Minecraft in class without getting caught. Toggle between gaming with the space bar. Gaming in front of students gains you aura, while gaming in front of teachers gets you killed. Can you get the highest score?",
        importance: 'This game is important to me because it showed me how combining my own programming skills with AI programming tools can allow me to create projects faster. I was able to get this game up and running within just a couple of hours.',
        playPage: '../NotWECIBMCSimulator/index.html',
    },
    '25': {
        name: 'Minesweeper Solver (Lite)',
        image: '../images/minesweeperSolver.png',
        description: "Ever wanted to beat Minesweeper real fast to impress your friend who can beat expert mode with ease? Well maybe that's just me, but this script allows you to beat basic (low mine count) boards almost instantly. It was so good at its job that I got IP banned from the official Minesweeper page for using it. To run the script, just open inspect element, paste the script, set the size of the board, and hit enter.",
        importance: 'While this script is good at beating basic Minesweeper levels, it almost always fails to beat normal to expert levels, as they require better logical reasoning to detect safe and unsafe positions. This issue was fixed in my Plus version, which makes the code faster and capable of better logical thinking.',
        playPage: 'https://github.com/RealRottale1/MyCodingHistory/blob/main/mineSweeper/lowDensityMineSweeper.js',
    },
    '26': {
        name: 'Minesweeper Solver (Plus)',
        image: '../images/minsweeperSolverPlus.png',
        description: "Unlike my Minesweeper solver (basic), this script won't leave you unsatisfied! Applying some of the principles of set reduction, I was able to give the script an advanced ability to locate both safe and unsafe tiles where the basic script could not. To run the script just insert it into the console and press enter.",
        importance: 'This project is important for a multitude of different reasons. The first being that it showed me just how much I can improve a script in a short time. My original script (the basic one) was written just one day before I wrote this one. In that one day I made my script faster and smarter. The second reason why this project is important is because it can actually beat expert Minesweeper levels with about 25% accuracy.',
        playPage: 'https://github.com/RealRottale1/MyCodingHistory/blob/main/mineSweeper/highDensityMineSweeper.js',
    },

    '27': {
        name: 'Maze Algorithm',
        image: '../images/MazeAlgorithmJava.png',
        description: "In this project you can solve any given maze using either BFS or Dijkstra's algorithm. Once solved, you can view the solution steps.",
        importance: 'This project is important because it was my first ever professional piece of Java work. Prior to this project my Java code was bulky and slow. This project had me focus on memory efficiency and speed.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/MazeAlgorithm.java',
    },
    '28': {
        name: 'Binary Search Tree',
        image: '../images/BinarySearchTree.png',
        description: "This project implements a fully functional binary search tree. It can utilize both iterative and recursive means for removal.",
        importance: 'This project is important because it was my first time ever utilizing/creating a binary search tree. This project also taught me that while iteration may be faster and take up less overhead, recursion is easier to read and maintain, making it better for projects like this one.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/BinarySearchTree.java',
    },
    '29': {
        name: 'Recursive Mutation Gen',
        image: '../images/RecursivePRemutationGen.png',
        description: "In this project you can generate every possible combination of a string (including only cycling). This is accomplished through the use of recursive functions.",
        importance: 'This project is important because it forced me to practice. writing recursive functions. Prior to this, I rarely used recursion, as it was harder for me to understand. When I made this project, I forced myself to learn recursion.',
        playPage: 'http://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/RecursivePremutationGenerator.java',
    },
    '30': {
        name: 'Sorting Algorithms',
        image: '../images/SortingAlgorithms.png',
        description: "In this project you can sort an array of numbers using up to five different sorting functions. Some functions are O(n²) while some are O(n log n).",
        importance: 'This project is important because it taught me how I can write programs to achieve O(n log n) speed as seen in quick and merge sort. I would use quick sort in multiple future projects, as it is efficient and somewhat hard to implement.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/SortingAlgorithms.java',
    },
    '31': {
        name: 'Max & Min Heap',
        image: '../images/MaxMinHeapStructure.png',
        description: "This project uses interfaces to implement both a max and min heap class. A max heap structure puts bigger numbers on top while a min heap structure does the opposite.",
        importance: 'This project forced me to learn more about tree-like structures. It also taught me how to write more efficient trees.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/MaxAndMinHeapStructure.java',
    },
    '32': {
        name: 'Kruskals Algorithm',
        image: '../images/KruskalsAlgorithm.png',
        description: "In this project you can input a map of connected nodes with a given risk value. The program will find the cheapest path to connect every node together.",
        importance: 'This project is important to me because it introduced me to the concept of dynamic programming, which is where you calculate once and then manipulate the data. This approach can significantly reduce the time complexity of programs.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/kruskalsAlgorithm.java',
    },
    '33': {
        name: 'Knapsack Problem',
        image: '../images/KnapsackProblem.png',
        description: "Given a set amount of weight a bag can hold, this program can calculate the most optimal items to store in the bag to maximize worth.",
        importance: 'This project highlights the strength of dynamic programming in solving complex problems. Without dynamic programming this project would have been way slower.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/KnapsackProblem.java',
    },
    '34': {
        name: 'Longest Common Substring',
        image: '../images/LongestCommonSubString.png',
        description: "Given two strings, this program returns the entire occurrence of one string in another in order.",
        importance: 'This project is important to me because it was my first ever independent implementation of dynamic programming. I wrote two functions; the one that did not use DP had an efficiency of O(n²), while the DP version had an efficiency of O(n).',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/LongestCommonSubString.java',
    },
    '35': {
        name: 'Least Recently Cached',
        image: '../images/LeastRecentlyUsedCache.png',
        description: "This project implements a FILO structure with a max capacity. When an element is obtained (via the get method), it moves to the front of the structure.",
        importance: 'This project is very important to me because it introduced me to the benefits of linked lists. Prior to this project, I knew about linked lists but did not see the purpose in using them. I now see that they have faster removal speed while also being easier to construct in scenarios where memory size is unknown.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/LeastRecentlyUsedCache.java',
    },
    '36': {
        name: 'Inventory Managment',
        image: '../images/CInventoryManagment.png',
        description: "This project allows you to manage a virtual inventory. You can add and remove from the inventory, which utilizes a linked list for faster removal time.",
        importance: 'This project is extremely important to me because it was my first C program. Prior to this project, I thought C was just like C++ but easier because it had less stuff. In actuality, C is way harder than C++ because it lacks prebuilt data structures like maps and sets, which I took for granted.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/InventoryManagment.C',
    },
    '37': {
        name: 'C Array List',
        image: '../images/CArrayList.png',
        description: "This project allows you to create an array list and utilize a variety of different array list methods such as set, add, get, and indexOf.",
        importance: 'This project is important to me because it taught me how to use heap memory in C. This project also solidified my love of linked lists, as it allowed me to create dynamic array lists without having to constantly resize the array.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/ArrayList.C',
    },
    '38': {
        name: 'C Hash Map',
        image: '../images/CHashMap.png',
        description: "In this project you can create and utilize a hashmap. You can add and remove from the hashmap.",
        importance: 'This project is extremely important to me because it showed me how all things hash work. Prior to this project, I had no idea how anything hash-related worked.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/HashMap.C',
    },
    '39': {
        name: 'Assembly Practice',
        image: '../images/AssemblyPractice.png',
        description: "This is a collection of all of my assembly practice code. When writing it, I was unable to run the code, as RISC-V 64-bit asm would not run locally on my computer. Nevertheless, this project contains beginner- to medium-level assembly.",
        importance: 'This project is extremely important to me for two major reasons. The first being that this project was my first time ever writing in assembly. The second being that it deeply solidified the importance of memory and memory size when programming.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/assemblyPractice.asm',
    },

    '40': {
        name: 'DP Fibonacci Sequence',
        image: '../images/DPFibSequence.png',
        description: "This program is capable of quickly generating the fibonacci number of a given input. This speed comes from its use of dynamic programming to eliminate redundant calculations.",
        importance: 'This program is important to me because it symbolizes my preparation and growth. This program perfectly uses dynamic programming along with recursion to maximize speed and readability.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/UNCCharlottePrep/DPFibonacciSequence.java',
    },
    '41': {
        name: 'Word Analysis',
        image: '../images/WordAnalysis.png',
        description: "This program can analyze the frequency and size of all words in a given text file. It is also capable (with modification) of providing an autofill system as a result of its core structure coming from a tri-node structure.",
        importance: 'This project is extremely important to me because it shows my mastery of complex data structures. I utilized a combination of a trienode structure along with a variety of different linked lists to efficiently sort and organize data.',
        playPage: 'https://github.com/RealRottale1/Playground/blob/main/Lyrinth_Lore/WordAnalysis.c',
    },

    '42': {
        name: 'Recursion Tree Simulator',
        image: '../images/RecursiveTree.png',
        description: "This program allows users to generate recursive trees. Style the tree to your liking and then sit back while the program generates the tree.",
        importance: 'This program is important because it taught me in depth about recursion. Everything from calculating the loading bar to the various settings required me to modify the base recursion tree.',
        playPage: '../RecursiveTreeSimulator/index.html',
    },
    '43': {
        name: 'Easier Math Symbols',
        image: '../images/easierMath.png',
        description: "This plugin is designed to work Cengage math homework allows the user to type in complex math symbols and have them automatically converted into their associated symbol. Supported cuts are sqrt, root, pi, inf, and theta.",
        importance: "This project is important because it was the first ever plugin I made. From making the plugin, I learned how to interface with a user's webpage (both read and write) as well as how to manipulate on-screen buttons.",
        playPage: 'https://github.com/RealRottale1/MyCodingHistory/tree/main/EasierMathSymbols',
    },
    '44': {
        name: 'Red Battle: Overrun',
        image: '../images/redBattleOverrun.png',
        description: "You have failed to slay Aldrin. He forces you to fall back. You must protect your people at all cost. If you fail your race along with many of the elfs will die.",
        importance: 'This project is very important because it was my first project to use the Game Maker engine. Learning a new engine is never easy, which is why I am proud to say that within two weeks I was able to create and polish this project.',
        playPage: 'https://rottale1.itch.io/red-battle-overrun',
    },
    '45': {
        name: 'Chaotic Construction',
        image: '../images/chaoticConstruction.png',
        description: "Welcome to Chaotic Construction. You are a construction worker and must complete a variety of tasks to keep your job. Fail three tasks and you're fired! Every few tasks your controls are randomized, and the time to complete each task shortens. Good luck and don't get fired!",
        importance: "Welcome to Chaotic Construction. You are a construction worker and must complete a variety of tasks to keep your job. Fail three tasks and you're fired! Every few tasks your controls are randomized, and the time to complete each task shortens. Good luck and don't get fired!",
        playPage: 'https://rottale1.itch.io/chaotic-construction',
    },
    '46': {
        name: 'Scuff',
        image: '../images/scuffLogo.png',
        description: "Scuff is a block-based programming language similar to Scratch that integrates intermediate and advanced programming concepts. Scuff is designed to make the jump from Scratch to any typed programming language easier.",
        importance: "This project is extremely important to me because it is the first programming language I have ever made. Working on Scuff opened my eyes to how other programming languages accomplish certain tasks like multithreading, reading input, and handling functions.",
        playPage: 'https://rottale1.itch.io/scuff',
    },
    '47': {
        name: 'Very Human Replies',
        image: '../images/vrh.png',
        description: `A plugin designed for Instagram on the web browser that adds an auto-reply button to every reel. Clicking the auto-reply button opens the reel, allowing an LLM to "watch" and reply to the video on your behalf (it even hearts the reel for you).`,
        importance: "This project is important to me because it was my first time using multiple APIs. The first API is for Instagram specifically navigating around the webpage, and the second is for the AI model that reads and writes the reply.",
        playPage: 'https://github.com/RealRottale1/Playground/tree/main/VeryHumanRepliesPlugin',
    },
    '48': {
        name: 'Ultimate Boggle Solver App',
        image: '../images/ubbsSS.png',
        description: `A mobile app designed to allow users to quickly scan any boggle board and find all the words on the board. Compatible with any boggle, big boggle, or super big boggle board.`,
        importance: "This project is very important to me because it was my first project to incorporate Claude Code into the design. I learned how to prompt Claude to generate the algorithms and interfaces that I designed.",
        playPage: 'https://github.com/RealRottale1/BoggleApp',
    },
    '49': {
        name: 'Wordle Assister',
        image: '../images/wordleAid.png',
        description: `A plugin for the official worlde website. It auto recommends the next best word based on what is currently known about the word.`,
        importance: "This project is important because it was the first project that I utilized a hybrid of Claude and self-coding. I wrote the base code for storing and eliminating invalid words and tasked Claude with implementing my outline for suggesting the next best word.",
        playPage: 'https://github.com/RealRottale1/wordleAid',
    },
    '50': {
        name: 'Minecraft Match',
        image: '../images/minecraftMatchSS.png',
        description: `A puzzle game based around the Minecraft crafting recipies. Your goal is to find the shortest path from a given inventory to a specific item.`,
        importance: "This game is very important to me because it reshaped my perspective of the programming industry. Anyone can make an app with AI, but if they don't understand how code works, they won't be able to define a solid outline. Without this guidance, you end up with vulnerabilities and unwanted results.",
        playPage: '../Minecraft_Match/web/index.html',
    },
};



let pageID = window.location.search.replace('?pageID=','');
if (!templateData[pageID]) {
    pageID = '0';
};

const gameTitle = document.getElementById('project_title');
const gameImage = document.getElementById('game_image');
const aboutDescription = document.getElementById('about_description');
const aboutImportance = document.getElementById('importance_description');
const playGameButton = document.getElementById('play_button');

gameTitle.textContent = templateData[pageID].name;
gameImage.src = templateData[pageID].image;
aboutDescription.textContent = templateData[pageID].description;
aboutImportance.textContent = templateData[pageID].importance;

playGameButton.addEventListener('click', function() {
    window.open(templateData[pageID].playPage, '_blank');
});

const arrowButtons = document.getElementById("arrow_buttons");
const fakeTabs = document.getElementsByClassName("fake_tab");
const gameDisplayDiv = document.getElementById("game_display_div");
const importanceDiv = document.getElementById("importance_div");
const optionsDiv = document.getElementById("options");

function updateGUIElements() {
    const dynamicWidth = window.innerWidth;
    if (dynamicWidth < 1600) {
        aboutDescription.style.width = "650px";
        aboutDescription.style.height = "400px";
        importanceDiv.style.top = "325px";
        gameDisplayDiv.style.left = "800px";
        gameImage.style.width = "625px";
        gameImage.style.height = "375px";
        arrowButtons.style.display = "none";
        optionsDiv.style.display = "none";
        aboutImportance.style.width = "1350px";
    } else {
        aboutDescription.style.width = "1000px";
        aboutDescription.style.height = "450px";
        importanceDiv.style.top = "425px";
        gameDisplayDiv.style.left = "1175px";
        gameImage.style.width = "825px";
        gameImage.style.height = "425px";
        arrowButtons.style.display = "block";
        optionsDiv.style.display = "block";
        aboutImportance.style.width = "1900px";
    }

    for (let i = 0; i < fakeTabs.length; i++) {
        fakeTabs[i].style.display = (dynamicWidth < 1300) ? "none" : "block";
    }
}

window.addEventListener('resize', () => {
    updateGUIElements();
});

window.visualViewport.addEventListener('resize', () => {
    updateGUIElements();
});

updateGUIElements();