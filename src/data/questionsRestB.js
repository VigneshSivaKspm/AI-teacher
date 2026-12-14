// Questions for CS, Programming, English, General Knowledge, and Artificial Intelligence lessons

export const QUESTIONS_REST_B = [
  // Arrays vs Linked Lists (CS) - 5
  {
    id: 'al-q1', lessonId: 'arrays-linked-lists', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is the time complexity of reading element arr[i] by index in an Array?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
    answer: 'O(1)',
    explanation: 'Contiguous memory lets the CPU compute exact address offset in constant time.'
  },
  {
    id: 'al-q2', lessonId: 'arrays-linked-lists', subject: 'Computer Science', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Each node in a singly linked list holds data plus a _______ pointing to the next node.',
    answer: 'pointer', acceptableAnswers: ['reference', 'link'],
    explanation: 'Nodes connect across scattered memory addresses via next pointers.'
  },
  {
    id: 'al-q3', lessonId: 'arrays-linked-lists', subject: 'Computer Science', difficulty: 'Medium', type: 'true_false',
    prompt: 'Inserting a new item at the very front of a singly linked list takes O(1) time once the head pointer is updated.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Unlike an array, no elements have to shift right.'
  },
  {
    id: 'al-q4', lessonId: 'arrays-linked-lists', subject: 'Computer Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'Why is inserting at index 0 of an array slower than inserting at the end?',
    options: ['Arrays delete the first item', 'All existing elements must shift right by one slot', 'RAM blocks index 0', 'Arrays only hold strings'],
    answer: 'All existing elements must shift right by one slot',
    explanation: 'Shifting n items takes O(n) linear time.'
  },
  {
    id: 'al-q5', lessonId: 'arrays-linked-lists', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which data structure uses more memory per stored item due to storing next references?',
    options: ['Static Array', 'Linked List', 'Boolean flag', 'Integer variable'],
    answer: 'Linked List',
    explanation: 'Every linked list node carries pointer overhead in addition to its data.'
  },

  // Internet, DNS & HTTP (CS) - 5
  {
    id: 'nt-q1', lessonId: 'internet-http-dns', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which system translates human-friendly domain names like example.com into numeric IP addresses?',
    options: ['HTML', 'DNS', 'CSS', 'RAM'],
    answer: 'DNS',
    explanation: 'Domain Name System acts as the internet’s directory.'
  },
  {
    id: 'nt-q2', lessonId: 'internet-http-dns', subject: 'Computer Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'HTTPS adds TLS encryption on top of HTTP to protect data traveling across networks.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'HTTPS protects confidentiality and integrity in transit.'
  },
  {
    id: 'nt-q3', lessonId: 'internet-http-dns', subject: 'Computer Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Large web files are broken down into small numbered chunks called _______ before traveling across routers.',
    answer: 'packets', acceptableAnswers: ['packet'],
    explanation: 'Packets travel independently and reassemble at the destination.'
  },
  {
    id: 'nt-q4', lessonId: 'internet-http-dns', subject: 'Computer Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which HTTP status code indicates the requested webpage was found and returned successfully?',
    options: ['200 OK', '404 Not Found', '500 Error', '301 Redirect'],
    answer: '200 OK',
    explanation: '200 indicates a successful HTTP response.'
  },
  {
    id: 'nt-q5', lessonId: 'internet-http-dns', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why is TCP preferred over raw unreliable delivery when loading a webpage or document?',
    options: ['TCP guarantees ordered delivery and retransmits lost packets', 'TCP skips IP addresses', 'TCP replaces Wi-Fi', 'TCP deletes HTML'],
    answer: 'TCP guarantees ordered delivery and retransmits lost packets',
    explanation: 'TCP sequences packets and requests missing ones automatically.'
  },

  // Algorithms & Sorting (CS) - 5
  {
    id: 'sa-q1', lessonId: 'algorithms-sorting', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which crucial condition MUST be satisfied before running Binary Search on a list?',
    options: ['The list must be sorted', 'The list must have odd length', 'All items must be negative', 'Items must be strings'],
    answer: 'The list must be sorted',
    explanation: 'Binary search relies on sorted order to discard half the array each step.'
  },
  {
    id: 'sa-q2', lessonId: 'algorithms-sorting', subject: 'Computer Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Binary Search runs in _______ worst-case time complexity because it halves the search range each step.',
    answer: 'O(log n)', acceptableAnswers: ['log n'],
    explanation: 'Halving n repeatedly takes log2(n) comparisons.'
  },
  {
    id: 'sa-q3', lessonId: 'algorithms-sorting', subject: 'Computer Science', difficulty: 'Medium', type: 'true_false',
    prompt: 'Merge Sort generally scales far better on 100,000 items than Bubble Sort.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'O(n log n) is orders of magnitude faster than O(n^2) for large n.'
  },
  {
    id: 'sa-q4', lessonId: 'algorithms-sorting', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Approximately how many comparisons does Binary Search need at most to find an item in 1,024 sorted elements?',
    options: ['10', '100', '512', '1024'],
    answer: '10',
    explanation: '2^10 = 1,024, so log2(1,024) = 10 steps.'
  },
  {
    id: 'sa-q5', lessonId: 'algorithms-sorting', subject: 'Computer Science', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Explain the divide-and-conquer idea behind Merge Sort.',
    answer: 'Merge Sort recursively splits a list into halves until single-element lists remain, then merges pairs of sorted halves back together in order.',
    keyPoints: ['Split in halves recursively', 'Merge sorted sublists'],
    explanation: 'Divide-and-conquer achieves reliable O(n log n) runtime.'
  },

  // Cybersecurity Basics (CS) - 5
  {
    id: 'cy-q1', lessonId: 'cybersecurity-basics', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'What does "Phishing" refer to in cybersecurity?',
    options: ['Upgrading Wi-Fi speed', 'Tricking users via fake messages/links to steal credentials', 'Encrypting local notes', 'Compressing images'],
    answer: 'Tricking users via fake messages/links to steal credentials',
    explanation: 'Phishing impersonates trusted organizations to steal logins or data.'
  },
  {
    id: 'cy-q2', lessonId: 'cybersecurity-basics', subject: 'Computer Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'Using the exact same password across every website increases the risk if one site leaks passwords.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Credential stuffing attacks replay leaked passwords across other services.'
  },
  {
    id: 'cy-q3', lessonId: 'cybersecurity-basics', subject: 'Computer Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'In the CIA security triad, the three pillars are Confidentiality, Integrity, and _______.',
    answer: 'Availability',
    explanation: 'Systems must protect secrecy, accuracy, and reliable uptime.'
  },
  {
    id: 'cy-q4', lessonId: 'cybersecurity-basics', subject: 'Computer Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'What extra defense requires both your password and a verification code or authenticator app?',
    options: ['Two-Factor Authentication (2FA)', 'Plaintext storage', 'Auto-login', 'Cache clearing'],
    answer: 'Two-Factor Authentication (2FA)',
    explanation: '2FA stops attackers even if a password alone is compromised.'
  },
  {
    id: 'cy-q5', lessonId: 'cybersecurity-basics', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why is a long unique passphrase (e.g. 4 unrelated words) stronger than a short 6-character password with symbols?',
    options: ['Far larger search space against brute-force guessing', 'Computers cannot type spaces', 'Short passwords expire faster', 'Symbols slow Wi-Fi'],
    answer: 'Far larger search space against brute-force guessing',
    explanation: 'Password length grows cracking combinations exponentially.'
  },

  // Variables & Loops (Programming) - 7
  {
    id: 'vl-q1', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which data type holds only true or false values?',
    options: ['String', 'Integer', 'Boolean', 'Float'],
    answer: 'Boolean',
    explanation: 'Booleans represent logical truth values true/false.'
  },
  {
    id: 'vl-q2', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Easy', type: 'true_false',
    prompt: 'A loop allows a program to execute a block of code repeatedly while a condition holds.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Loops automate repetition cleanly.'
  },
  {
    id: 'vl-q3', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'An _______ loop never meets its stopping condition and keeps running forever.',
    answer: 'infinite',
    explanation: 'Always update loop state so conditions eventually become false.'
  },
  {
    id: 'vl-q4', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'What value does sum hold after running: let sum = 0; for (let i = 1; i <= 4; i++) sum += i; ?',
    options: ['4', '6', '10', '16'],
    answer: '10',
    explanation: '1 + 2 + 3 + 4 = 10.'
  },
  {
    id: 'vl-q5', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which loop is usually clearest when you already know the exact number of iterations?',
    options: ['for loop', 'infinite loop', 'switch statement', 'try-catch'],
    answer: 'for loop',
    explanation: 'A for loop bundles initialization, condition, and increment cleanly.'
  },
  {
    id: 'vl-q6', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Hard', type: 'mcq',
    prompt: 'How many times does the loop body run in: for (let i = 0; i < 5; i += 2) {} ?',
    options: ['2 times', '3 times', '4 times', '5 times'],
    answer: '3 times',
    explanation: 'i takes values 0, 2, and 4 before reaching 6 (>= 5).'
  },
  {
    id: 'vl-q7', lessonId: 'variables-loops', subject: 'Programming', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Explain the difference between a for loop and a while loop.',
    answer: 'A for loop is ideal when the iteration count is known beforehand, while a while loop repeats until an external or dynamic condition changes.',
    keyPoints: ['Known count vs dynamic condition'],
    explanation: 'Both express iteration, chosen for clarity.'
  },

  // Functions & Recursion (Programming) - 7
  {
    id: 'fr-q1', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is a function called that invokes itself to solve smaller subproblems?',
    options: ['Recursive function', 'Anonymous loop', 'Static array', 'Variable'],
    answer: 'Recursive function',
    explanation: 'Recursion solves problems by self-reference down to a base case.'
  },
  {
    id: 'fr-q2', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Every recursive function requires a _______ case to stop calling itself.',
    answer: 'base',
    explanation: 'Without a base case, recursion overflows the call stack.'
  },
  {
    id: 'fr-q3', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'What happens if a recursive function forgets its stopping condition?',
    options: ['Stack Overflow error', 'Returns 0 automatically', 'Skips to next file', 'Deletes RAM'],
    answer: 'Stack Overflow error',
    explanation: 'Infinite recursive frames exhaust call stack memory.'
  },
  {
    id: 'fr-q4', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'What does fact(5) return for factorial(n) = n * factorial(n-1) with factorial(1) = 1?',
    options: ['15', '24', '120', '720'],
    answer: '120',
    explanation: '5 × 4 × 3 × 2 × 1 = 120.'
  },
  {
    id: 'fr-q5', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Medium', type: 'true_false',
    prompt: 'Using return inside a function passes a computed value back to whoever called the function.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Return outputs values from the function to caller expressions.'
  },
  {
    id: 'fr-q6', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which internal structure tracks active nested function calls in memory?',
    options: ['Call Stack', 'Binary Tree', 'DNS Cache', 'CSS Grid'],
    answer: 'Call Stack',
    explanation: 'Frames push onto the Call Stack on entry and pop off on return.'
  },
  {
    id: 'fr-q7', lessonId: 'functions-recursion', subject: 'Programming', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Trace what fact(3) evaluates step by step.',
    answer: 'fact(3) calls 3 * fact(2); fact(2) calls 2 * fact(1); fact(1) hits base case and returns 1; unwinding yields 2*1=2, then 3*2=6.',
    keyPoints: ['3*fact(2)', '2*fact(1)', 'Base case 1 -> 6'],
    explanation: 'Calls unwind backward once the base case returns.'
  },

  // OOP Concepts (Programming) - 7
  {
    id: 'oo-q1', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Easy', type: 'mcq',
    prompt: 'In OOP, what serves as a blueprint from which individual objects are constructed?',
    options: ['Class', 'Loop', 'String', 'Variable'],
    answer: 'Class',
    explanation: 'A class defines structure and methods; objects are concrete instances.'
  },
  {
    id: 'oo-q2', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Easy', type: 'true_false',
    prompt: 'Inheritance allows a child class to reuse and extend properties and methods from a parent class.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Subclasses inherit base functionality via extends.'
  },
  {
    id: 'oo-q3', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Bundling data and methods together while hiding internal state is called _______.',
    answer: 'encapsulation',
    explanation: 'Encapsulation prevents unintended external mutation of private internals.'
  },
  {
    id: 'oo-q4', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which OOP pillar lets Car and ElectricCar both implement a honk() method differently?',
    options: ['Polymorphism', 'Compilation', 'Recursion', 'Tokenization'],
    answer: 'Polymorphism',
    explanation: 'Polymorphism means "many forms" behind a shared method interface.'
  },
  {
    id: 'oo-q5', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'Exposing only a simple brake() pedal to a driver while hiding hydraulic mechanics illustrates:',
    options: ['Abstraction', 'Overfitting', 'Syntax error', 'Sorting'],
    answer: 'Abstraction',
    explanation: 'Abstraction hides complex implementation details behind simple interfaces.'
  },
  {
    id: 'oo-q6', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Hard', type: 'mcq',
    prompt: 'In JavaScript, which keyword declares a child class inheriting from a parent class?',
    options: ['extends', 'inherits', 'implements', 'imports'],
    answer: 'extends',
    explanation: 'class ElectricCar extends Car sets up prototype inheritance.'
  },
  {
    id: 'oo-q7', lessonId: 'oop-concepts', subject: 'Programming', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Name all four pillars of Object-Oriented Programming.',
    answer: 'Encapsulation, Abstraction, Inheritance, and Polymorphism.',
    keyPoints: ['Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism'],
    explanation: 'Together these pillars organize modular object-oriented software.'
  },

  // Web Dev (Programming) - 5
  {
    id: 'wd-q1', lessonId: 'web-development-html-css', subject: 'Programming', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which web language provides semantic structure and headings like <h1> and <main>?',
    options: ['HTML', 'CSS', 'SQL', 'PNG'],
    answer: 'HTML',
    explanation: 'HTML defines the structure and meaning of webpage content.'
  },
  {
    id: 'wd-q2', lessonId: 'web-development-html-css', subject: 'Programming', difficulty: 'Easy', type: 'true_false',
    prompt: 'Using native <button> instead of clickable <div> improves keyboard and screen-reader accessibility automatically.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Native buttons include focusability, role, and Enter/Space activation built in.'
  },
  {
    id: 'wd-q3', lessonId: 'web-development-html-css', subject: 'Programming', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'CSS stands for Cascading _______ Sheets.',
    answer: 'Style',
    explanation: 'CSS controls layout, typography, colors, and responsive themes.'
  },
  {
    id: 'wd-q4', lessonId: 'web-development-html-css', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'What does designing "mobile-first" prioritize?',
    options: ['Clean layout on narrow 320px+ screens first without horizontal scroll', 'Desktop-only fixed 1200px width', 'Disabling touch controls', 'Removing images'],
    answer: 'Clean layout on narrow 320px+ screens first without horizontal scroll',
    explanation: 'Mobile-first ensures small phones work effortlessly and scales up smoothly.'
  },
  {
    id: 'wd-q5', lessonId: 'web-development-html-css', subject: 'Programming', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why should mobile layouts use dvh instead of vh for full-screen containers?',
    options: ['dvh adapts when mobile browser address bars show or hide', 'vh only works in Python', 'dvh doubles internet speed', 'vh breaks colors'],
    answer: 'dvh adapts when mobile browser address bars show or hide',
    explanation: 'Dynamic viewport height prevents bottom controls from clipping behind browser bars.'
  },

  // Git & Clean Code (Programming) - 5
  {
    id: 'gt-q1', lessonId: 'git-software-engineering', subject: 'Programming', difficulty: 'Easy', type: 'mcq',
    prompt: 'In Git, what does creating a branch allow developers to do?',
    options: ['Work on new features safely isolated from main', 'Delete all files', 'Disable JavaScript', 'Skip testing'],
    answer: 'Work on new features safely isolated from main',
    explanation: 'Branches isolate changes until verified and merged.'
  },
  {
    id: 'gt-q2', lessonId: 'git-software-engineering', subject: 'Programming', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'The clean code principle DRY stands for Don’t _______ Yourself.',
    answer: 'Repeat',
    explanation: 'Extracting shared helpers removes duplicated bugs.'
  },
  {
    id: 'gt-q3', lessonId: 'git-software-engineering', subject: 'Programming', difficulty: 'Medium', type: 'true_false',
    prompt: 'Small, focused Git commits with clear descriptions make finding regressions much easier.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Atomic commits pinpoint exact changes quickly.'
  },
  {
    id: 'gt-q4', lessonId: 'git-software-engineering', subject: 'Programming', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which practice catches bugs early whenever existing logic is modified?',
    options: ['Automated unit/integration tests', 'Removing error handling', 'Hardcoding outputs', 'Hiding console warnings'],
    answer: 'Automated unit/integration tests',
    explanation: 'Tests verify behavior remains accurate across edits.'
  },
  {
    id: 'gt-q5', lessonId: 'git-software-engineering', subject: 'Programming', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why is early return helpful in functions?',
    options: ['It reduces deep nesting and makes edge cases obvious', 'It skips compiling', 'It deletes parameters', 'It runs functions twice'],
    answer: 'It reduces deep nesting and makes edge cases obvious',
    explanation: 'Guard clauses keep the main happy path shallow and readable.'
  },

  // Parts of Speech (English) - 7
  {
    id: 'ps-q1', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which part of speech expresses an action or state of being?',
    options: ['Noun', 'Verb', 'Preposition', 'Conjunction'],
    answer: 'Verb',
    explanation: 'Verbs drive the predicate of a clause.'
  },
  {
    id: 'ps-q2', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Easy', type: 'mcq',
    prompt: 'In "The bright lamp glowed softly", what part of speech is "softly"?',
    options: ['Noun', 'Adjective', 'Adverb', 'Pronoun'],
    answer: 'Adverb',
    explanation: '"Softly" modifies the verb "glowed", telling how it glowed.'
  },
  {
    id: 'ps-q3', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Easy', type: 'true_false',
    prompt: 'Adjectives modify nouns or pronouns.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'For example, "curious" modifies "student".'
  },
  {
    id: 'ps-q4', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Words like "and", "but", and "because" that join clauses or words are called _______.',
    answer: 'conjunctions', acceptableAnswers: ['conjunction'],
    explanation: 'Conjunctions link ideas coherently.'
  },
  {
    id: 'ps-q5', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'Choose the grammatically correct subject-verb agreement:',
    options: ['The team of students are ready.', 'The list of books is on the desk.', 'Each of the players have a ball.', 'Neither option work well.'],
    answer: 'The list of books is on the desk.',
    explanation: 'The singular subject "list" takes singular verb "is".'
  },
  {
    id: 'ps-q6', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Hard', type: 'mcq',
    prompt: 'In "She runs fast", what part of speech is "fast"?',
    options: ['Adverb', 'Adjective', 'Noun', 'Preposition'],
    answer: 'Adverb',
    explanation: '"Fast" modifies the verb "runs".'
  },
  {
    id: 'ps-q7', lessonId: 'parts-of-speech', subject: 'English', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Identify the noun, verb, adjective, and adverb in: "The clever fox jumped swiftly."',
    answer: 'Noun: fox; Adjective: clever; Verb: jumped; Adverb: swiftly.',
    keyPoints: ['fox=noun', 'clever=adjective', 'jumped=verb', 'swiftly=adverb'],
    explanation: 'Each word plays a distinct grammatical role.'
  },

  // Active vs Passive Voice (English) - 7
  {
    id: 'av-q1', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which sentence is written in Active Voice?',
    options: ['The letter was mailed by Sam.', 'Sam mailed the letter.', 'The cake was eaten.', 'The song is sung by her.'],
    answer: 'Sam mailed the letter.',
    explanation: 'Subject Sam directly performs the verb mailed.'
  },
  {
    id: 'av-q2', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Easy', type: 'true_false',
    prompt: 'When changing Active Voice to Passive Voice, you should keep the original verb tense unchanged.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Past tense active stays past tense passive (e.g. wrote -> was written).'
  },
  {
    id: 'av-q3', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'Convert to Passive Voice: "Maya painted the mural."',
    options: ['The mural is painted by Maya.', 'The mural was painted by Maya.', 'The mural will be painted by Maya.', 'Maya was painting the mural.'],
    answer: 'The mural was painted by Maya.',
    explanation: 'Simple past "painted" becomes simple past passive "was painted".'
  },
  {
    id: 'av-q4', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Passive voice always pairs a form of "be" with the _______ participle of the main verb.',
    answer: 'past',
    explanation: 'Example: "is written", "was built", "will be planted".'
  },
  {
    id: 'av-q5', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'Convert to Active Voice: "The experiment was designed by the students."',
    options: ['The students designed the experiment.', 'The students design the experiment.', 'The experiment designed the students.', 'The students were designed.'],
    answer: 'The students designed the experiment.',
    explanation: 'Restore "the students" as subject and keep simple past tense.'
  },
  {
    id: 'av-q6', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why can "She slept peacefully" NOT be converted cleanly into passive voice?',
    options: ['"Slept" is an intransitive verb with no direct object', 'It is in past tense', 'It uses an adverb', 'Pronouns cannot be passive'],
    answer: '"Slept" is an intransitive verb with no direct object',
    explanation: 'Passive voice moves an object to subject position, so an object is required.'
  },
  {
    id: 'av-q7', lessonId: 'active-passive-voice', subject: 'English', difficulty: 'Hard', type: 'true_false',
    prompt: 'Scientific lab reports often prefer passive voice when the procedure matters more than who performed it.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'E.g. "The mixture was cooled to 10°C" keeps focus on the process.'
  },

  // Essay Writing (English) - 7
  {
    id: 'ew-q1', lessonId: 'essay-writing', subject: 'English', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which sentence in an essay introduction states the central claim or argument?',
    options: ['Hook', 'Thesis statement', 'Footnote', 'Bibliography'],
    answer: 'Thesis statement',
    explanation: 'The thesis guides every supporting body paragraph.'
  },
  {
    id: 'ew-q2', lessonId: 'essay-writing', subject: 'English', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'In the PEEL paragraph method, P stands for Point, E for _______, E for Explanation, and L for Link.',
    answer: 'Evidence',
    explanation: 'Evidence backs up your claim with facts, quotes, or examples.'
  },
  {
    id: 'ew-q3', lessonId: 'essay-writing', subject: 'English', difficulty: 'Medium', type: 'true_false',
    prompt: 'It is a good idea to introduce major brand-new arguments inside the essay conclusion.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Conclusions synthesize existing points rather than opening unsupported new claims.'
  },
  {
    id: 'ew-q4', lessonId: 'essay-writing', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'What is the purpose of a transition word like "Furthermore" or "However"?',
    options: ['Connect ideas smoothly between sentences and paragraphs', 'Replace nouns', 'End the essay early', 'Avoid punctuation'],
    answer: 'Connect ideas smoothly between sentences and paragraphs',
    explanation: 'Transitions signal relationships such as addition or contrast.'
  },
  {
    id: 'ew-q5', lessonId: 'essay-writing', subject: 'English', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which is the strongest thesis statement for a persuasive essay?',
    options: [
      'Solar power is a topic I will write about.',
      'Expanding community solar lowers electricity costs, reduces carbon emissions, and builds grid resilience.',
      'Everyone knows energy exists.',
      'The sun shines every day.'
    ],
    answer: 'Expanding community solar lowers electricity costs, reduces carbon emissions, and builds grid resilience.',
    explanation: 'It is specific, arguable, and previews three concrete pillars.'
  },
  {
    id: 'ew-q6', lessonId: 'essay-writing', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'How many central ideas should each body paragraph typically develop?',
    options: ['One clear main idea', 'Five unrelated topics', 'Zero ideas', 'Only definitions'],
    answer: 'One clear main idea',
    explanation: 'Focused single-idea paragraphs keep essays cohesive and clear.'
  },
  {
    id: 'ew-q7', lessonId: 'essay-writing', subject: 'English', difficulty: 'Hard', type: 'short_answer',
    prompt: 'What are the three core parts of a well-structured essay and what does each do?',
    answer: 'Introduction (hook + context + thesis), Body Paragraphs (PEEL evidence & analysis supporting the thesis), and Conclusion (restated thesis + synthesis).',
    keyPoints: ['Introduction/Thesis', 'Body/PEEL', 'Conclusion/Synthesis'],
    explanation: 'This structure guides readers cleanly from premise to conclusion.'
  },

  // Reading Comprehension (English) - 5
  {
    id: 'rc-q1', lessonId: 'reading-comprehension-vocab', subject: 'English', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is the "main idea" of a passage?',
    options: ['The central message the whole text conveys', 'A random minor adjective', 'The author’s birth year', 'The last word'],
    answer: 'The central message the whole text conveys',
    explanation: 'Supporting details exist to explain or prove the main idea.'
  },
  {
    id: 'rc-q2', lessonId: 'reading-comprehension-vocab', subject: 'English', difficulty: 'Easy', type: 'true_false',
    prompt: 'Context clues in surrounding sentences can help infer the meaning of an unfamiliar word.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Contrast, synonym, and example clues reveal vocabulary meaning.'
  },
  {
    id: 'rc-q3', lessonId: 'reading-comprehension-vocab', subject: 'English', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Drawing a logical conclusion by combining text evidence with reasoning is making an _______.',
    answer: 'inference',
    explanation: 'Inferences read between the lines while staying grounded in text evidence.'
  },
  {
    id: 'rc-q4', lessonId: 'reading-comprehension-vocab', subject: 'English', difficulty: 'Medium', type: 'mcq',
    prompt: 'In "Unlike her boisterous teammates, Priya remained quiet and reserved", "boisterous" most nearly means:',
    options: ['Noisy and energetic', 'Sleepy', 'Invisible', 'Tiny'],
    answer: 'Noisy and energetic',
    explanation: 'The contrast signal "Unlike" pairs boisterous against quiet and reserved.'
  },
  {
    id: 'rc-q5', lessonId: 'reading-comprehension-vocab', subject: 'English', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which statement represents a verifiable FACT rather than an OPINION?',
    options: [
      'Mathematics is the hardest school subject.',
      'Water boils at 100°C at standard sea-level pressure.',
      'Winter is the most enjoyable season.',
      'Mystery novels are better than biographies.'
    ],
    answer: 'Water boils at 100°C at standard sea-level pressure.',
    explanation: 'Facts can be objectively measured and tested.'
  },

  // Solar System (GK) - 7
  {
    id: 'ss-q1', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which planet is the largest in our Solar System?',
    options: ['Earth', 'Saturn', 'Jupiter', 'Neptune'],
    answer: 'Jupiter',
    explanation: 'Jupiter is a massive gas giant more than 11 times wider than Earth.'
  },
  {
    id: 'ss-q2', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which planet is nicknamed the Red Planet because of iron oxide on its surface?',
    options: ['Venus', 'Mars', 'Mercury', 'Uranus'],
    answer: 'Mars',
    explanation: 'Rust-colored iron oxide dust gives Mars its reddish hue.'
  },
  {
    id: 'ss-q3', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Easy', type: 'true_false',
    prompt: 'The Asteroid Belt orbits mainly between Mars and Jupiter.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'It separates the inner rocky planets from the outer giants.'
  },
  {
    id: 'ss-q4', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which planet has the hottest average surface temperature despite not being closest to the Sun?',
    options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
    answer: 'Venus',
    explanation: 'Venus has an extreme runaway CO2 greenhouse atmosphere exceeding 460°C.'
  },
  {
    id: 'ss-q5', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'The four small rocky inner planets are Mercury, Venus, Earth, and _______.',
    answer: 'Mars',
    explanation: 'These four terrestrial planets sit inside the Asteroid Belt.'
  },
  {
    id: 'ss-q6', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Hard', type: 'mcq',
    prompt: 'Roughly what percentage of the entire Solar System’s mass is contained in the Sun?',
    options: ['50%', '75%', '99.8%', '10%'],
    answer: '99.8%',
    explanation: 'The Sun holds nearly all mass in our solar system.'
  },
  {
    id: 'ss-q7', lessonId: 'solar-system', subject: 'General Knowledge', difficulty: 'Hard', type: 'true_false',
    prompt: 'Uranus and Neptune are commonly classified as Ice Giants rather than Gas Giants.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'They contain heavier volatile compounds like water, ammonia, and methane ices.'
  },

  // World Geography (GK) - 7
  {
    id: 'wg-q1', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which is the largest continent on Earth by both land area and population?',
    options: ['Africa', 'Asia', 'North America', 'Europe'],
    answer: 'Asia',
    explanation: 'Asia covers ~30% of Earth’s land area.'
  },
  {
    id: 'wg-q2', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which is the largest and deepest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
    answer: 'Pacific Ocean',
    explanation: 'The Pacific covers nearly a third of Earth’s surface and contains the Mariana Trench.'
  },
  {
    id: 'wg-q3', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'The imaginary 0° latitude line dividing Northern and Southern Hemispheres is the _______.',
    answer: 'Equator',
    explanation: 'The Equator receives direct sunlight year-round.'
  },
  {
    id: 'wg-q4', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Medium', type: 'true_false',
    prompt: 'Roughly 71% of Earth’s surface is covered by water.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Oceans dominate Earth’s surface, earning it the nickname Blue Planet.'
  },
  {
    id: 'wg-q5', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Medium', type: 'mcq',
    prompt: 'How many continents and major oceans are traditionally recognized globally?',
    options: ['5 continents, 3 oceans', '7 continents, 5 oceans', '6 continents, 4 oceans', '8 continents, 6 oceans'],
    answer: '7 continents, 5 oceans',
    explanation: '7 continents and 5 oceans (including the Southern Ocean).'
  },
  {
    id: 'wg-q6', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which reference meridian marks 0° Longitude passing through Greenwich, London?',
    options: ['Prime Meridian', 'Equator', 'Tropic of Capricorn', 'Arctic Circle'],
    answer: 'Prime Meridian',
    explanation: 'Longitude is measured east and west from the Prime Meridian.'
  },
  {
    id: 'wg-q7', lessonId: 'world-geography', subject: 'General Knowledge', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which is the smallest continent by land area?',
    options: ['Europe', 'Antarctica', 'Australia', 'South America'],
    answer: 'Australia',
    explanation: 'Australia (Oceania) has the smallest land area among the seven continents.'
  },

  // Renewable Energy (GK) - 7
  {
    id: 're-q1', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which of the following is a clean RENEWABLE energy source?',
    options: ['Coal', 'Solar energy', 'Natural gas', 'Diesel'],
    answer: 'Solar energy',
    explanation: 'Sunlight replenishes daily without burning finite fossil fuels.'
  },
  {
    id: 're-q2', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Easy', type: 'true_false',
    prompt: 'Burning coal and oil releases carbon dioxide greenhouse gas that warms Earth’s climate.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Fossil combustion returns ancient carbon rapidly into the atmosphere.'
  },
  {
    id: 're-q3', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Solar _______ cells convert sunlight directly into electric current.',
    answer: 'photovoltaic', acceptableAnswers: ['pv'],
    explanation: 'Photovoltaic panels turn photons into DC electricity.'
  },
  {
    id: 're-q4', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which renewable technology generates electricity using falling or flowing river water?',
    options: ['Hydropower', 'Geothermal', 'Nuclear fission', 'Biogas'],
    answer: 'Hydropower',
    explanation: 'Dams channel gravitational water flow through turbine generators.'
  },
  {
    id: 're-q5', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Medium', type: 'mcq',
    prompt: 'Why are large grid batteries important alongside solar and wind power?',
    options: ['They store clean electricity for cloudy or calm hours', 'They increase coal usage', 'They block sunlight', 'They remove copper wires'],
    answer: 'They store clean electricity for cloudy or calm hours',
    explanation: 'Energy storage smooths supply when sunlight or wind dips.'
  },
  {
    id: 're-q6', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Hard', type: 'true_false',
    prompt: 'Geothermal energy taps natural heat stored beneath Earth’s crust.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Geothermal steam turbines deliver steady clean baseload power.'
  },
  {
    id: 're-q7', lessonId: 'renewable-energy', subject: 'General Knowledge', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Name three renewable energy sources and one everyday habit that lowers energy waste.',
    answer: 'Solar, wind, and hydropower; switching off unused lights/LED bulbs or taking public transit lowers energy waste.',
    keyPoints: ['3 renewables (solar/wind/hydro/geothermal)', '1 conservation habit'],
    explanation: 'Combining clean generation with efficiency accelerates decarbonization.'
  },

  // Scientific Inventions (GK) - 5
  {
    id: 'si-q1', lessonId: 'indian-global-inventions', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Who invented the World Wide Web (HTTP/HTML) in 1989?',
    options: ['Tim Berners-Lee', 'Isaac Newton', 'Alexander Fleming', 'Johannes Gutenberg'],
    answer: 'Tim Berners-Lee',
    explanation: 'Tim Berners-Lee created the Web at CERN and released it openly.'
  },
  {
    id: 'si-q2', lessonId: 'indian-global-inventions', subject: 'General Knowledge', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which life-saving antibiotic did Alexander Fleming discover in 1928?',
    options: ['Insulin', 'Penicillin', 'Aspirin', 'Vitamin C'],
    answer: 'Penicillin',
    explanation: 'Penicillin revolutionized treatment of bacterial infections.'
  },
  {
    id: 'si-q3', lessonId: 'indian-global-inventions', subject: 'General Knowledge', difficulty: 'Medium', type: 'true_false',
    prompt: 'Ancient Indian mathematicians played a pivotal role in formalizing zero as both a placeholder and number in the decimal system.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Base-10 place value with zero unlocked modern arithmetic and computing.'
  },
  {
    id: 'si-q4', lessonId: 'indian-global-inventions', subject: 'General Knowledge', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Johannes _______ developed the movable-type printing press in Europe around 1440.',
    answer: 'Gutenberg',
    explanation: 'Printing drastically lowered book costs and accelerated literacy.'
  },
  {
    id: 'si-q5', lessonId: 'indian-global-inventions', subject: 'General Knowledge', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which scientist won Nobel Prizes in both Physics and Chemistry for pioneering radioactivity research?',
    options: ['Marie Curie', 'Ada Lovelace', 'Rosalind Franklin', 'Galileo Galilei'],
    answer: 'Marie Curie',
    explanation: 'Marie Curie remains the only person to win Nobel Prizes in two different sciences.'
  },

  // Neural Networks (AI) - 5
  {
    id: 'nn-q1', lessonId: 'neural-networks', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'In an artificial neuron, each input is multiplied by a learnable number called a:',
    options: ['Weight', 'Pixel', 'Router', 'Tag'],
    answer: 'Weight',
    explanation: 'Weights control how strongly each input influences the neuron.'
  },
  {
    id: 'nn-q2', lessonId: 'neural-networks', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'The algorithm that computes gradients backward from output error to adjust network weights is called _______.',
    answer: 'backpropagation',
    explanation: 'Backpropagation pairs with gradient descent to train deep networks.'
  },
  {
    id: 'nn-q3', lessonId: 'neural-networks', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'true_false',
    prompt: 'Activation functions such as ReLU add non-linearity so neural networks can learn curved, complex boundaries.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Without non-linear activations, stacked layers collapse to a single linear equation.'
  },
  {
    id: 'nn-q4', lessonId: 'neural-networks', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'What does a Loss Function measure during neural network training?',
    options: ['How far the model prediction is from the true target', 'Screen brightness', 'Battery percentage', 'Font size'],
    answer: 'How far the model prediction is from the true target',
    explanation: 'Gradient descent minimizes the loss function step by step.'
  },
  {
    id: 'nn-q5', lessonId: 'neural-networks', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why is an architecture with many Hidden Layers called "Deep Learning"?',
    options: ['Multiple stacked hidden layers learn hierarchical features', 'It stores files deep on disk', 'It runs underwater', 'It never uses numbers'],
    answer: 'Multiple stacked hidden layers learn hierarchical features',
    explanation: 'Early layers extract simple edges; deeper layers compose complex objects and concepts.'
  },

  // Prompt Engineering & Responsible AI (AI) - 5
  {
    id: 'pr-q1', lessonId: 'prompt-responsible-ai', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'When an AI model confidently generates an invented fact or fake citation, what is it called?',
    options: ['Hallucination', 'Compilation', 'Encryption', 'Caching'],
    answer: 'Hallucination',
    explanation: 'LLMs predict plausible text patterns rather than checking a verified truth database.'
  },
  {
    id: 'pr-q2', lessonId: 'prompt-responsible-ai', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'true_false',
    prompt: 'You should avoid pasting sensitive personal passwords or private IDs into untrusted online AI tools.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Protect private information; local on-device AI also keeps data on your device.'
  },
  {
    id: 'pr-q3', lessonId: 'prompt-responsible-ai', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Providing a clear Role, Task, _______, and Format makes AI prompts far more helpful and accurate.',
    answer: 'Context',
    explanation: 'Context (such as grade level or goal) tailors explanations to your needs.'
  },
  {
    id: 'pr-q4', lessonId: 'prompt-responsible-ai', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which prompt will yield the most useful study explanation?',
    options: [
      'Physics.',
      'Explain Ohm’s Law for a 10th grader using a water-pipe analogy and include 2 practice questions.',
      'Do my homework.',
      'Tell me everything.'
    ],
    answer: 'Explain Ohm’s Law for a 10th grader using a water-pipe analogy and include 2 practice questions.',
    explanation: 'Specific audience, topic, analogy, and output format produce clear responses.'
  },
  {
    id: 'pr-q5', lessonId: 'prompt-responsible-ai', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Why is human verification still essential even when using advanced AI study assistants?',
    answer: 'AI models can hallucinate inaccurate details or reflect dataset biases, so verifying key formulas, facts, and reasoning against textbooks keeps learning reliable.',
    keyPoints: ['Hallucinations / errors possible', 'Verify against trusted sources'],
    explanation: 'AI works best as an interactive tutor paired with critical thinking.'
  },

  // NLP & Transformers (AI) - 5
  {
    id: 'nl-q1', lessonId: 'nlp-transformers-ai', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'Before feeding text to a language model, what slices sentences into subword pieces?',
    options: ['Tokenizer', 'Compiler', 'Router', 'Compressor'],
    answer: 'Tokenizer',
    explanation: 'Tokenizers split words/subwords into integer token IDs.'
  },
  {
    id: 'nl-q2', lessonId: 'nlp-transformers-ai', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Numerical vectors that place words with similar meanings close together are called _______.',
    answer: 'embeddings', acceptableAnswers: ['embedding'],
    explanation: 'Embeddings encode semantic similarity mathematically.'
  },
  {
    id: 'nl-q3', lessonId: 'nlp-transformers-ai', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'true_false',
    prompt: 'Self-attention allows every word in a Transformer context window to weigh relationships with other words in parallel.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Parallel self-attention unlocked massive scale and long-context understanding.'
  },
  {
    id: 'nl-q4', lessonId: 'nlp-transformers-ai', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'Roughly how long is one English token in typical modern LLM tokenizers?',
    options: ['About 3/4 of a word (~4 characters)', 'Exactly 100 words', '1 full book', '1 letter always'],
    answer: 'About 3/4 of a word (~4 characters)',
    explanation: 'Common words are 1 token; rarer/longer words split into multiple subword tokens.'
  },
  {
    id: 'nl-q5', lessonId: 'nlp-transformers-ai', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'How does self-attention resolve what "it" refers to in "The ball broke the glass because it was heavy"?',
    options: ['Attention scores link "it" strongly to "ball" using surrounding context', 'It picks the last noun blindly', 'It deletes pronouns', 'It translates to binary'],
    answer: 'Attention scores link "it" strongly to "ball" using surrounding context',
    explanation: 'Context clues ("heavy", "broke") shape attention weights dynamically.'
  }
];
