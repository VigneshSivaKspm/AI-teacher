const conceptNeuralNetworksImg = '/lumina/concept-neural-networks.webp';
const conceptNewtonLawsImg = '/lumina/concept-newton-laws.webp';
const conceptPhotosynthesisImg = '/lumina/concept-photosynthesis.webp';
const conceptPythagorasImg = '/lumina/concept-pythagoras.webp';

export const VERIFIED_YOUTUBE_LIBRARY = [
  {
    keywords: ['photosynthesis', 'plant', 'chlorophyll', 'sunlight', 'glucose', 'biology', 'leaf', 'calvin'],
    youtubeVideoId: 'eo5XndJaz-Y',
    youtubeTitle: 'The Simple Story of Photosynthesis and Food',
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '4:00',
    conceptImageUrl: conceptPhotosynthesisImg,
  },
  {
    keywords: ['uninformed', 'blind search', 'bfs', 'breadth first', 'dfs', 'depth first', 'ucs', 'uniform cost', 'dls', 'iddfs', 'iterative deepening', 'bidirectional'],
    youtubeVideoId: 'f8luGFRtshY',
    youtubeTitle: 'Uninformed Search Strategies: DFS, BFS & Examples',
    youtubeChannel: 'Gate Smashers',
    youtubeDuration: '8:15',
    conceptImageUrl: conceptNeuralNetworksImg,
  },
  {
    keywords: ['neural', 'ai', 'machine learning', 'deep learning', 'backpropagation', 'perceptron', 'weights', 'computer'],
    youtubeVideoId: 'aircAruvnKk',
    youtubeTitle: 'But What Is a Neural Network?',
    youtubeChannel: '3Blue1Brown',
    youtubeDuration: '19:13',
    conceptImageUrl: conceptNeuralNetworksImg,
  },
  {
    keywords: ['newton', 'force', 'motion', 'inertia', 'acceleration', 'physics', 'gravity', 'momentum', 'mass'],
    youtubeVideoId: 'bpYKwt4SGZI',
    youtubeTitle: "Newton's 3 Laws, With a Bicycle",
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '3:32',
    conceptImageUrl: conceptNewtonLawsImg,
  },
  {
    keywords: ['pythagoras', 'pythagorean', 'triangle', 'hypotenuse', 'geometry', 'math', 'theorem', 'square'],
    youtubeVideoId: 'YompsDlEdtc',
    youtubeTitle: 'How Many Ways Are There to Prove the Pythagorean Theorem?',
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '5:18',
    conceptImageUrl: conceptPythagorasImg,
  },
  {
    keywords: ['dna', 'gene', 'genetics', 'helix', 'rna', 'cell', 'protein'],
    youtubeVideoId: '0_b80fHmuWw',
    youtubeTitle: 'The Twisting Tale of DNA',
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '4:44',
    conceptImageUrl: conceptPhotosynthesisImg,
  },
];

export const DEMO_LESSONS               = [
  {
    id: 'photosynthesis',
    topicTitle: 'Photosynthesis: Sunlight to Cellular Energy',
    subject: 'Biology',
    questionAsked: 'How do plants turn sunlight into food?',
    teacherIntro:
      "I won't just hand you a textbook definition. Let's trace how a single leaf acts like a solar-powered kitchen, step by step on the board.",
    lines: [
      {
        id: 'p-1',
        text: '1. Leaves pull in carbon dioxide (CO2) through tiny pores and draw water (H2O) from the roots.',
        highlights: ['carbon dioxide (CO2)', 'water (H2O)'],
        voiceExplanation:
          'First, think about ingredients. Before a plant can cook food, it pulls carbon dioxide from the air through microscopic leaf pores, and drinks water up through its roots.',
        teacherTip: 'Ask yourself: What two raw materials enter the leaf?',
      },
      {
        id: 'p-2',
        text: '2. Inside chloroplasts, green chlorophyll captures sunlight energy like microscopic solar panels.',
        highlights: ['chloroplasts', 'chlorophyll', 'sunlight energy'],
        voiceExplanation:
          'Now where does the power come from? Inside leaf cells, tiny structures called chloroplasts hold green chlorophyll pigment, which traps sunlight energy just like solar panels.',
        teacherTip: 'Notice why leaves look green: chlorophyll absorbs red and blue light.',
      },
      {
        id: 'p-3',
        text: '3. Light-dependent reactions split water molecules, releasing oxygen gas (O2) and charging ATP energy carriers.',
        highlights: ['split water molecules', 'oxygen gas (O2)', 'ATP energy carriers'],
        voiceExplanation:
          'Here is the first big reaction. Captured light splits water molecules apart. The leftover oxygen escapes into the air for us to breathe, while energy is stored in ATP.',
        teacherTip: 'Key insight: Oxygen is actually a byproduct of splitting water!',
      },
      {
        id: 'p-4',
        text: '4. In the Calvin cycle, enzymes use that ATP energy to bond CO2 into glucose sugar (C6H12O6).',
        highlights: ['Calvin cycle', 'glucose sugar (C6H12O6)'],
        voiceExplanation:
          'Next comes the building phase, called the Calvin cycle. Using the charged ATP energy, the plant stitches carbon dioxide atoms together into glucose, a usable sugar fuel.',
        teacherTip: 'Stage 1 charges the battery; Stage 2 builds the sugar.',
      },
      {
        id: 'p-5',
        text: '5. Overall balance: 6 CO2 + 6 H2O + Light transforms into C6H12O6 + 6 O2.',
        highlights: ['6 CO2 + 6 H2O + Light', 'C6H12O6 + 6 O2'],
        voiceExplanation:
          'Putting our whole investigation together, six carbon dioxide and six water molecules plus sunlight create one glucose molecule and six oxygen molecules.',
        teacherTip: 'Count the carbons: 6 enter as CO2, 6 leave inside glucose.',
      },
    ],
    socraticCheck: {
      prompt: 'Before watching the video: If you placed a healthy plant in a dark closet with plenty of water, which stage stops first?',
      hint: 'Think about which stage directly needs photons to split water molecules.',
      options: [
        'Water uptake in the roots stops instantly',
        'Light-dependent reactions inside chlorophyll stop first',
        'Oxygen absorption from soil stops',
      ],
      correctIndex: 1,
      feedback:
        'Spot on! Without photons hitting chlorophyll, light-dependent reactions cannot charge ATP, so the Calvin cycle soon runs out of energy too.',
    },
    youtubeVideoId: 'eo5XndJaz-Y',
    youtubeTitle: 'The Simple Story of Photosynthesis and Food',
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '4:00',
    conceptImageUrl: conceptPhotosynthesisImg,
    quiz: [
      {
        id: 'pq-1',
        subtopic: 'Raw Materials',
        question: 'Which two raw ingredients does a plant combine using sunlight energy?',
        options: [
          'Oxygen and Glucose',
          'Carbon Dioxide and Water',
          'Nitrogen and Starch',
          'ATP and Chlorophyll',
        ],
        correctIndex: 1,
        explanation: 'Plants absorb CO2 from air through stomata and H2O from soil through roots.',
      },
      {
        id: 'pq-2',
        subtopic: 'Chloroplast Structure',
        question: 'Which pigment inside chloroplasts is directly responsible for capturing photons of light?',
        options: ['Hemoglobin', 'Melanin', 'Chlorophyll', 'Cellulose'],
        correctIndex: 2,
        explanation: 'Chlorophyll sits inside thylakoid membranes in chloroplasts and absorbs solar wavelengths.',
      },
      {
        id: 'pq-3',
        subtopic: 'Light Reactions',
        question: 'During the light-dependent reactions, where does the released oxygen gas (O2) come from?',
        options: [
          'Splitting of water (H2O) molecules',
          'Breaking apart glucose sugar',
          'Exhaling carbon dioxide directly',
          'Soil minerals dissolving',
        ],
        correctIndex: 0,
        explanation: 'Solar energy splits H2O into hydrogen ions, electrons, and O2 gas.',
      },
      {
        id: 'pq-4',
        subtopic: 'Calvin Cycle',
        question: 'What is the main purpose of the Calvin cycle (light-independent stage)?',
        options: [
          'To absorb sunlight through roots',
          'To use ATP and NADPH to turn CO2 into glucose',
          'To release water vapor into the atmosphere',
          'To break down starch at night',
        ],
        correctIndex: 1,
        explanation: 'The Calvin cycle fixes carbon from CO2 into C6H12O6 glucose using ATP energy.',
      },
      {
        id: 'pq-5',
        subtopic: 'Balanced Equation',
        question: 'Which balanced equation accurately summarizes photosynthesis?',
        options: [
          'C6H12O6 + 6 O2 → 6 CO2 + 6 H2O',
          '6 CO2 + 6 H2O + Light → C6H12O6 + 6 O2',
          '3 CO2 + 3 O2 → C6H12O6 + Light',
          '6 H2O + Light → 6 CO2 + 6 O2',
        ],
        correctIndex: 1,
        explanation: 'Six CO2 and six H2O molecules produce one glucose molecule and six O2 molecules.',
      },
    ],
  },
  {
    id: 'neural-networks',
    topicTitle: 'Neural Networks: How Machines Learn Patterns',
    subject: 'Computer Science & AI',
    questionAsked: 'How does a neural network learn from mistakes?',
    teacherIntro:
      "Instead of memorizing a textbook formula, let's reason through how a network guesses, measures its error, and adjusts its internal dials.",
    lines: [
      {
        id: 'n-1',
        text: '1. Artificial neurons take numeric inputs and multiply each by an adjustable weight.',
        highlights: ['numeric inputs', 'adjustable weight'],
        voiceExplanation:
          'Imagine voting with your friends. Each input is an opinion, and the weight is how much you trust that friend. Higher weight means stronger influence.',
        teacherTip: 'Weights act like tunable volume knobs for every connection.',
      },
      {
        id: 'n-2',
        text: '2. A bias and an activation function decide whether the neuron fires forward.',
        highlights: ['bias', 'activation function'],
        voiceExplanation:
          'Next, the neuron adds a bias offset and passes the sum through an activation function, like ReLU or sigmoid, which introduces non-linearity so it can learn complex curves.',
        teacherTip: 'Without non-linear activation, deep layers collapse into simple straight lines.',
      },
      {
        id: 'n-3',
        text: '3. Forward propagation sends signals through hidden layers to produce a prediction.',
        highlights: ['Forward propagation', 'hidden layers', 'prediction'],
        voiceExplanation:
          'When data flows from input through hidden layers to the output, that is forward propagation. Early on, the prediction is basically a random guess.',
        teacherTip: 'Hidden layers extract edges first, then shapes, then whole objects.',
      },
      {
        id: 'n-4',
        text: '4. A loss function measures how far the prediction landed from the true target.',
        highlights: ['loss function', 'true target'],
        voiceExplanation:
          'Now we grade the guess. A loss function calculates a single error score showing how wrong the prediction was compared to the real label.',
        teacherTip: 'Goal of training: push the loss score as low as possible.',
      },
      {
        id: 'n-5',
        text: '5. Backpropagation and gradient descent nudge every weight to shrink future error.',
        highlights: ['Backpropagation', 'gradient descent'],
        voiceExplanation:
          'Finally, backpropagation works backward from the error using calculus gradients, telling each weight which way to turn via gradient descent so the next guess is smarter.',
        teacherTip: 'Think of walking downhill in fog: step opposite the steepest upward slope.',
      },
    ],
    socraticCheck: {
      prompt: 'Quick teacher check: If a neural network predicts 0.90 when the true answer is 0.00, what happens first before weights change?',
      hint: 'How does the network know how badly it missed?',
      options: [
        'It deletes the hidden layers',
        'The loss function computes the error gap',
        'It doubles every input number',
      ],
      correctIndex: 1,
      feedback:
        'Exactly right! You must measure the error with the loss function before backpropagation can compute gradients for weight updates.',
    },
    youtubeVideoId: 'aircAruvnKk',
    youtubeTitle: 'But What Is a Neural Network?',
    youtubeChannel: '3Blue1Brown',
    youtubeDuration: '19:13',
    conceptImageUrl: conceptNeuralNetworksImg,
    quiz: [
      {
        id: 'nq-1',
        subtopic: 'Weights & Biases',
        question: 'What role does a weight play between two connected artificial neurons?',
        options: [
          'It stores the raw image file on disk',
          'It scales the strength and importance of an incoming signal',
          'It deletes incorrect training samples',
          'It determines the monitor refresh rate',
        ],
        correctIndex: 1,
        explanation: 'Weights multiply incoming values, controlling how strongly each input affects the neuron.',
      },
      {
        id: 'nq-2',
        subtopic: 'Activation Functions',
        question: 'Why do hidden layers need non-linear activation functions such as ReLU?',
        options: [
          'To allow the network to model complex, non-straight-line patterns',
          'To convert RGB colors into grayscale',
          'To stop gradient descent from running',
          'To reduce dataset size by half',
        ],
        correctIndex: 0,
        explanation: 'Without non-linear activations, stacked layers mathematically behave like a single linear equation.',
      },
      {
        id: 'nq-3',
        subtopic: 'Loss Function',
        question: 'What does a loss function output during training?',
        options: [
          'The number of layers in the model',
          'A numeric score showing how far the prediction is from the true answer',
          'A new unlabeled dataset',
          'The CPU clock speed',
        ],
        correctIndex: 1,
        explanation: 'Loss quantifies prediction error so the optimizer knows whether updates are improving accuracy.',
      },
      {
        id: 'nq-4',
        subtopic: 'Backpropagation',
        question: 'In which direction does backpropagation propagate error gradients?',
        options: [
          'From input layer forward to output layer',
          'From output loss backward through hidden layers to earlier weights',
          'Sideways across unrelated models',
          'Only inside the output neuron',
        ],
        correctIndex: 1,
        explanation: 'Backpropagation applies the chain rule from the output error backward to assign credit/blame to each weight.',
      },
      {
        id: 'nq-5',
        subtopic: 'Gradient Descent',
        question: 'What happens if the learning rate in gradient descent is way too large?',
        options: [
          'The weights overshoot the minimum and loss can bounce wildly',
          'Training finishes instantaneously with zero error',
          'The loss function becomes constant at zero',
          'Activation functions turn into biases',
        ],
        correctIndex: 0,
        explanation: 'Too large a step size leaps past the valley bottom instead of settling smoothly.',
      },
    ],
  },
  {
    id: 'newton-laws',
    topicTitle: "Newton's Three Laws of Motion",
    subject: 'Physics',
    questionAsked: 'Why do seatbelts matter according to Newton’s laws?',
    teacherIntro:
      "Let's uncover how all three of Newton's laws explain everyday motion—including why a sudden brake throws you forward!",
    lines: [
      {
        id: 'nw-1',
        text: '1. First Law (Inertia): An object keeps its current velocity unless an unbalanced net force acts on it.',
        highlights: ['Inertia', 'unbalanced net force'],
        voiceExplanation:
          'Start with inertia. Objects are stubborn: if a car stops suddenly, your body wants to keep moving forward at 60 kilometers per hour until the seatbelt applies a stopping force.',
        teacherTip: 'Rest and constant-speed motion are both natural states of inertia.',
      },
      {
        id: 'nw-2',
        text: '2. Second Law: Acceleration equals net force divided by mass (F = m × a).',
        highlights: ['F = m × a', 'Acceleration'],
        voiceExplanation:
          'Second law connects push to motion. Push a light shopping cart versus a loaded truck with the same force—the lighter mass accelerates much faster.',
        teacherTip: 'Double the force → double acceleration. Double the mass → half acceleration.',
      },
      {
        id: 'nw-3',
        text: '3. Notice direction: Acceleration always points in the exact direction of the net force.',
        highlights: ['direction of the net force'],
        voiceExplanation:
          'Forces are vectors. If friction pulls backward harder than your engine pushes forward, the net force points backward, so the car slows down.',
        teacherTip: 'Always add opposing forces first to find the net force.',
      },
      {
        id: 'nw-4',
        text: '4. Third Law: Every action force creates an equal and opposite reaction force on the other object.',
        highlights: ['equal and opposite reaction force'],
        voiceExplanation:
          'Third law is all about pairs. When you push backward on a skateboard or push exhaust gas downward in a rocket, that object pushes you forward with equal strength.',
        teacherTip: 'Action and reaction act on two DIFFERENT objects, so they do not cancel!',
      },
      {
        id: 'nw-5',
        text: '5. Together, inertia, F = ma, and force pairs predict motion from bicycles to orbital rockets.',
        highlights: ['inertia, F = ma, and force pairs'],
        voiceExplanation:
          'And that is the beauty of classical mechanics: just three concise laws let engineers design safe cars, bridges, and spacecraft trajectories.',
        teacherTip: 'Check every physics problem by identifying mass, net force, and pairs.',
      },
    ],
    socraticCheck: {
      prompt: 'Think like a physicist: If a bug hits a speeding bus windshield, which experiences the greater impact FORCE?',
      hint: 'Apply Newton’s Third Law carefully—force vs. acceleration!',
      options: [
        'The bug experiences a much bigger force',
        'The bus experiences a much bigger force',
        'Both experience the exact same magnitude of force',
      ],
      correctIndex: 2,
      feedback:
        'Great thinking! By the Third Law, the force is equal on both—the bug suffers huge acceleration because its mass (m) in a = F/m is tiny!',
    },
    youtubeVideoId: 'bpYKwt4SGZI',
    youtubeTitle: "Newton's 3 Laws, With a Bicycle",
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '3:32',
    conceptImageUrl: conceptNewtonLawsImg,
    quiz: [
      {
        id: 'nwq-1',
        subtopic: 'First Law (Inertia)',
        question: 'When a bus brakes abruptly, passengers lurch forward primarily because of:',
        options: [
          'Gravity suddenly pulling horizontally',
          'Inertia keeping their bodies moving at the bus’s prior speed',
          'Air pressure pushing from behind',
          'Action-reaction between seats',
        ],
        correctIndex: 1,
        explanation: 'By Newton’s First Law, your body continues moving forward until an external force (seatbelt/friction) stops it.',
      },
      {
        id: 'nwq-2',
        subtopic: 'Second Law (F = ma)',
        question: 'If you apply a net force of 20 N to a 4 kg object, what is its acceleration?',
        options: ['80 m/s²', '5 m/s²', '16 m/s²', '0.2 m/s²'],
        correctIndex: 1,
        explanation: 'Using a = F / m: 20 N ÷ 4 kg = 5 m/s².',
      },
      {
        id: 'nwq-3',
        subtopic: 'Net Force & Friction',
        question: 'A puck glides on ice at constant velocity. What must the net horizontal force on it be?',
        options: ['Zero', 'Equal to its mass', 'Increasing steadily', 'Negative'],
        correctIndex: 0,
        explanation: 'Constant velocity means zero acceleration, which requires zero net force.',
      },
      {
        id: 'nwq-4',
        subtopic: 'Third Law Pairs',
        question: 'Why don’t action and reaction forces cancel each other out to prevent all motion?',
        options: [
          'Because reaction happens 1 second later',
          'Because they act on two different objects',
          'Because reaction is always smaller',
          'Because gravity erases reaction',
        ],
        correctIndex: 1,
        explanation: 'Your foot pushes the ground, and the ground pushes your foot—each force acts on a separate object.',
      },
      {
        id: 'nwq-5',
        subtopic: 'Mass vs Acceleration',
        question: 'Applying the same force to twice the mass results in:',
        options: [
          'Twice the acceleration',
          'Half the acceleration',
          'Four times the acceleration',
          'Zero acceleration',
        ],
        correctIndex: 1,
        explanation: 'Since a = F / m, doubling mass m cuts acceleration a in half.',
      },
    ],
  },
  {
    id: 'pythagoras',
    topicTitle: 'Pythagorean Theorem: Visual Area Proof',
    subject: 'Mathematics',
    questionAsked: 'Why does a² + b² = c² always work for right triangles?',
    teacherIntro:
      "Memorizing a² + b² = c² is easy, but seeing WHY those two smaller squares equal the big square makes geometry click forever.",
    lines: [
      {
        id: 'py-1',
        text: '1. In a right triangle, the two shorter legs (a, b) meet at a crisp 90-degree angle.',
        highlights: ['legs (a, b)', '90-degree angle'],
        voiceExplanation:
          'First, label the pieces carefully. The two sides forming the right angle are called legs, a and b, while the longest side across from it is the hypotenuse, c.',
        teacherTip: 'The hypotenuse c is always opposite the 90-degree corner.',
      },
      {
        id: 'py-2',
        text: '2. Think geometrically: a² and b² are literal squares built along legs a and b.',
        highlights: ['a² and b²', 'literal squares'],
        voiceExplanation:
          'Instead of thinking of numbers only, picture actual square tiles attached to each side. Side a gets a square of area a-squared, and side b gets area b-squared.',
        teacherTip: 'Squaring a length literally measures the area of a square!',
      },
      {
        id: 'py-3',
        text: '3. Rearranging four identical right triangles inside a (a + b) frame leaves empty area a² + b².',
        highlights: ['four identical right triangles', 'empty area a² + b²'],
        voiceExplanation:
          'Now picture placing four copies of our triangle inside a big square frame of side a plus b. Arranged one way, the uncovered space forms two squares: a-squared and b-squared.',
        teacherTip: 'Total frame area minus 4 triangles = uncovered area.',
      },
      {
        id: 'py-4',
        text: '4. Sliding the same four triangles to the corners leaves one tilted square of area c².',
        highlights: ['tilted square of area c²'],
        voiceExplanation:
          'Slide those exact same four triangles into the four corners without changing the frame size. The leftover uncovered space is now one tilted square of area c-squared!',
        teacherTip: 'Same outer frame, same 4 triangles → same leftover area!',
      },
      {
        id: 'py-5',
        text: '5. Since leftover areas must match, a² + b² = c² holds for every right triangle.',
        highlights: ['a² + b² = c²'],
        voiceExplanation:
          'Because the leftover space did not shrink or grow, a-squared plus b-squared must equal c-squared. That is a complete visual proof.',
        teacherTip: 'Try a 3-4-5 triangle: 9 + 16 = 25!',
      },
    ],
    socraticCheck: {
      prompt: 'Check your intuition: If a triangle has sides 5, 12, and 13, how can you test whether it has a 90° angle?',
      hint: 'Plug the two shorter sides into a² + b² and compare with c².',
      options: [
        'Check if 5 + 12 equals 13',
        'Check if 5² + 12² (169) equals 13² (169)',
        'Multiply 5 × 12 × 13',
      ],
      correctIndex: 1,
      feedback:
        'Spot on! 25 + 144 = 169 = 13², proving it is a right-angled triangle.',
    },
    youtubeVideoId: 'YompsDlEdtc',
    youtubeTitle: 'How Many Ways Are There to Prove the Pythagorean Theorem?',
    youtubeChannel: 'TED-Ed',
    youtubeDuration: '5:18',
    conceptImageUrl: conceptPythagorasImg,
    quiz: [
      {
        id: 'pyq-1',
        subtopic: 'Triangle Anatomy',
        question: 'In a right triangle, where is the hypotenuse always located?',
        options: [
          'Adjacent to both acute angles only',
          'Directly opposite the 90-degree right angle',
          'Always the shortest side',
          'Only along the horizontal base',
        ],
        correctIndex: 1,
        explanation: 'The hypotenuse is always the longest side and sits opposite the 90° angle.',
      },
      {
        id: 'pyq-2',
        subtopic: 'Area Proof',
        question: 'In the rearrangement proof, why must a² + b² equal c²?',
        options: [
          'Because the 4 triangles change size when moved',
          'Because the remaining uncovered area inside the same frame is unchanged',
          'Because all angles are 60 degrees',
          'Because a and b are always equal',
        ],
        correctIndex: 1,
        explanation: 'Subtracting four identical triangles from the same outer square leaves identical remaining area.',
      },
      {
        id: 'pyq-3',
        subtopic: 'Computing Hypotenuse',
        question: 'A ladder leans against a wall: base is 6 ft away, height is 8 ft. How long is the ladder?',
        options: ['10 ft', '12 ft', '14 ft', '48 ft'],
        correctIndex: 0,
        explanation: '6² + 8² = 36 + 64 = 100, and √100 = 10 ft.',
      },
      {
        id: 'pyq-4',
        subtopic: 'Finding a Missing Leg',
        question: 'If hypotenuse c = 13 and leg a = 5, what is leg b?',
        options: ['8', '10', '12', '18'],
        correctIndex: 2,
        explanation: 'b² = 13² − 5² = 169 − 25 = 144, so b = 12.',
      },
      {
        id: 'pyq-5',
        subtopic: 'Converse Test',
        question: 'Which side-length triple forms a valid right triangle?',
        options: ['4, 5, 6', '7, 24, 25', '2, 3, 4', '6, 8, 12'],
        correctIndex: 1,
        explanation: '7² + 24² = 49 + 576 = 625 = 25².',
      },
    ],
  },
  {
    id: 'uninformed-search',
    topicTitle: 'Uninformed Search (Blind Search): Complete AI Guide',
    subject: 'Artificial Intelligence',
    questionAsked: 'What is Uninformed Search (Blind Search) and its 6 algorithms?',
    teacherIntro:
      "Blind Search doesn't mean guessing blindly—it means searching systematically without any heuristic clue about where the goal sits. Let's trace all 6 Uninformed Search strategies step-by-step on the board with Tamil intuition!",
    lines: [
      {
        id: 'us-1',
        text: '1. Uninformed (Blind) Search explores paths using only initial state, actions, and goal test—without heuristic knowledge.',
        highlights: ['Blind', 'without heuristic knowledge'],
        voiceExplanation:
          'First, picture looking for your keys in a dark house without any hint. Uninformed Search uses zero extra heuristic clues—just your starting state, possible actions, and checking if you reached the goal.',
        teacherTip: 'No heuristic = Blind Search. It systematically checks paths.',
        tamilExplanation:
          'Uninformed Search na, goal enga irukku nu entha extra information-um illama, starting point-la irunthu goal reach aagura varaikkum different paths-ah search pannurathu.',
      },
      {
        id: 'us-2',
        text: '2. Breadth First Search (BFS) checks every node level-by-level (A → B → C → D) using a Queue (FIFO) to find shortest equal-cost paths.',
        highlights: ['Breadth First Search (BFS)', 'Queue (FIFO)', 'shortest equal-cost paths'],
        voiceExplanation:
          'Breadth First Search sweeps across one full depth level before going deeper, using a First-In First-Out queue. When all steps cost the same, it guarantees the shortest path, though it needs more memory.',
        teacherTip: 'BFS = Queue (FIFO) · Complete & shortest path for equal step costs, high memory.',
        tamilExplanation:
          'Oru level-la irukkura ella nodes-aiyum search pannitu next level-ku pogum.',
      },
      {
        id: 'us-3',
        text: '3. Uniform Cost Search (UCS) expands the lowest path cost first using a Priority Queue (e.g., picking cost 5 before 10).',
        highlights: ['Uniform Cost Search (UCS)', 'lowest path cost', 'Priority Queue'],
        voiceExplanation:
          'What if roads have different tolls or distances? Uniform Cost Search uses a Priority Queue to expand the cheapest cumulative path first—choosing cost 5 over cost 10 to guarantee the least-cost solution.',
        teacherTip: 'UCS = Priority Queue · Always finds least-cost solution if step costs > 0.',
        tamilExplanation:
          'Endha path-ku cost kammiya irukko, antha path-ah first choose pannum.',
      },
      {
        id: 'us-4',
        text: '4. Depth First Search (DFS) dives deep via a Stack (LIFO) & backtracks; Depth Limited Search (DLS) stops at a set depth limit.',
        highlights: ['Depth First Search (DFS)', 'Stack (LIFO)', 'Depth Limited Search (DLS)'],
        voiceExplanation:
          'Depth First Search plunges down one branch with a Stack and backtracks at dead ends, saving lots of memory. To stop DFS from falling down infinite loops, Depth Limited Search caps how deep it can go, such as limit 2.',
        teacherTip: 'DFS uses less memory than BFS, while DLS avoids infinite-depth traps.',
        tamilExplanation:
          'DFS oru path-la deep-ah search panni dead end vantha backtrack pannum; DLS namma set panna depth limit varaikkum mattum pogum.',
      },
      {
        id: 'us-5',
        text: '5. IDDFS repeats DFS at limits 0 → 1 → 2 → 3 for low-memory optimal depth; Bidirectional Search meets from start and goal (A → → ← ← G).',
        highlights: ['IDDFS', 'Bidirectional Search'],
        voiceExplanation:
          'Finally, Iterative Deepening combines the best of both worlds—low memory like DFS and shortest depth like BFS—by increasing limits 0, 1, 2, 3. And Bidirectional Search starts from both start and goal until they meet in the middle!',
        teacherTip: 'IDDFS = DFS memory + BFS shortest depth. Bidirectional = faster when goal is known.',
        tamilExplanation:
          'IDDFS ovvoru muraiyum depth limit-ah increase panni search pannum; Bidirectional start-layum goal-layum irunthu meet aagumbothu stop pannum.',
      },
    ],
    socraticCheck: {
      prompt:
        'Quick Teacher Check: You need a search strategy that uses VERY LITTLE memory like DFS, yet still finds the shortest-depth path without getting stuck in an infinite branch. Which algorithm fits best?',
      hint: 'Think of the algorithm that repeats depth-limited search with increasing limits: 0 → 1 → 2 → 3.',
      options: [
        'Breadth First Search (BFS)',
        'Iterative Deepening Depth First Search (IDDFS)',
        'Standard Depth First Search (DFS)',
      ],
      correctIndex: 1,
      feedback:
        'Spot on! IDDFS uses Stack-based DFS memory efficiency while sweeping depth limits 0, 1, 2, 3 so it finds the shortest-depth solution safely.',
    },
    revisionTable: {
      title: 'Easy Revision Table — All 6 Uninformed Search Algorithms',
      columns: ['Algorithm', 'Advantage', 'Disadvantage'],
      rows: [
        ['BFS (Queue · FIFO)', 'Shortest path (equal costs) & Complete', 'Requires more memory & time'],
        ['UCS (Priority Queue)', 'Finds least-cost path', 'More time and memory'],
        ['DFS (Stack · LIFO)', 'Requires less memory', 'Not shortest path; infinite path risk'],
        ['DLS (Depth Limit)', 'Uses less memory; avoids infinite depth', 'May miss goal beyond depth limit'],
        ['IDDFS (0 → 1 → 2 → 3)', 'Less memory + shortest depth', 'Extra time due to repeated search'],
        ['Bidirectional (A → ← G)', 'Faster search; explores fewer nodes', 'Goal state must be known'],
      ],
    },
    youtubeVideoId: 'f8luGFRtshY',
    youtubeTitle: 'Uninformed Search Strategies: DFS, BFS & Examples',
    youtubeChannel: 'Gate Smashers',
    youtubeDuration: '8:15',
    conceptImageUrl: conceptNeuralNetworksImg,
    quiz: [
      {
        id: 'usq-1',
        subtopic: 'Blind Search Basics',
        question: 'Why is Uninformed Search also called "Blind Search"?',
        options: [
          'It deletes nodes randomly before testing them',
          'It searches without any additional heuristic knowledge about the goal’s location',
          'It works only when the goal state is invisible to the programmer',
          'It skips checking the goal test altogether',
        ],
        correctIndex: 1,
        explanation:
          'Uninformed Search explores paths strictly using the initial state, actions, and goal test without any heuristic clues.',
      },
      {
        id: 'usq-2',
        subtopic: 'Breadth First Search',
        question: 'Which data structure does Breadth First Search (BFS) use to explore nodes level by level?',
        options: ['Stack (LIFO)', 'Priority Queue', 'Queue (FIFO)', 'Hash Set only'],
        correctIndex: 2,
        explanation:
          'BFS uses a Queue (First-In, First-Out) so every node at the current depth level is visited before going deeper.',
      },
      {
        id: 'usq-3',
        subtopic: 'Uniform Cost Search',
        question: 'If two paths to reach intermediate nodes have cumulative costs 5 and 10, which path does Uniform Cost Search expand first?',
        options: [
          'The path with cost 10',
          'The path with cost 5 via its Priority Queue',
          'Whichever path was added last',
          'Both paths randomly',
        ],
        correctIndex: 1,
        explanation:
          'Uniform Cost Search always expands the lowest cumulative path cost first using a Priority Queue.',
      },
      {
        id: 'usq-4',
        subtopic: 'Depth First & DLS',
        question: 'What problem does Depth Limited Search (DLS) solve compared to standard Depth First Search (DFS)?',
        options: [
          'It removes the need for a Stack',
          'It prevents DFS from getting stuck searching an infinite-depth path',
          'It guarantees the minimum edge cost without knowing weights',
          'It always searches backward from the goal state',
        ],
        correctIndex: 1,
        explanation:
          'DLS places a hard depth cutoff (e.g., depth 2) so DFS cannot wander down an infinite branch forever.',
      },
      {
        id: 'usq-5',
        subtopic: 'IDDFS & Bidirectional',
        question: 'What key requirement must be satisfied before you can apply Bidirectional Search (A → → ← ← G)?',
        options: [
          'All edge weights must be negative',
          'The goal state must be known in advance and allow backward search',
          'The tree depth must be infinite',
          'Only a FIFO Queue can be used with depth limit 1',
        ],
        correctIndex: 1,
        explanation:
          'Bidirectional Search runs simultaneously from the initial state and goal state until they meet, so the goal state must be known.',
      },
    ],
  },
];

export const INITIAL_WEEKLY_MARKS                    = [
  { day: 'Mon', label: 'Cell Biology', score: 62 },
  { day: 'Tue', label: 'Linear Algebra', score: 68 },
  { day: 'Wed', label: 'Kinematics', score: 58 },
  { day: 'Thu', label: 'Thermodynamics', score: 74 },
  { day: 'Fri', label: 'Algorithms', score: 79 },
];

export const REMEDIAL_PRACTICE_POOL                                   = {
  'Light Reactions': {
    id: 'rem-lr',
    subtopic: 'Light Reactions',
    question: 'Which molecule acts as the electron donor when sunlight splits water during light reactions?',
    options: ['Glucose (C6H12O6)', 'Water (H2O)', 'Nitrogen (N2)', 'Starch'],
    correctIndex: 1,
    explanation: 'Water molecules split into electrons, protons, and oxygen gas inside Photosystem II.',
  },
  'Calvin Cycle': {
    id: 'rem-cc',
    subtopic: 'Calvin Cycle',
    question: 'Where does the Calvin cycle take place inside a plant cell?',
    options: ['Inside the fluid stroma of the chloroplast', 'Inside root hairs', 'Outside the cell wall', 'Inside the nucleus'],
    correctIndex: 0,
    explanation: 'Light reactions happen on thylakoid membranes, while the Calvin cycle happens in the surrounding stroma.',
  },
  'Backpropagation': {
    id: 'rem-bp',
    subtopic: 'Backpropagation',
    question: 'Which calculus rule lets backpropagation compute how each early layer weight affects final loss?',
    options: ['Integration by parts', 'The Chain Rule', 'Pythagorean theorem', 'Quadratic formula'],
    correctIndex: 1,
    explanation: 'The chain rule multiplies local derivatives backward layer by layer from loss to weights.',
  },
  'Gradient Descent': {
    id: 'rem-gd',
    subtopic: 'Gradient Descent',
    question: 'To minimize loss, gradient descent updates each weight in which direction relative to the gradient?',
    options: ['In the opposite direction of the gradient', 'In the same direction as the gradient', 'At a 90-degree angle', 'Randomly'],
    correctIndex: 0,
    explanation: 'Since the gradient points uphill toward steeper error, subtracting it steps downhill toward lower error.',
  },
  'Second Law (F = ma)': {
    id: 'rem-f2',
    subtopic: 'Second Law (F = ma)',
    question: 'If net force triples while mass stays constant, how does acceleration change?',
    options: ['It drops to one-third', 'It triples', 'It stays identical', 'It becomes zero'],
    correctIndex: 1,
    explanation: 'Acceleration is directly proportional to net force when mass is fixed.',
  },
  'Finding a Missing Leg': {
    id: 'rem-leg',
    subtopic: 'Finding a Missing Leg',
    question: 'A right triangle has hypotenuse 10 and one leg 6. What is the other leg?',
    options: ['4', '8', '16', '11.6'],
    correctIndex: 1,
    explanation: 'b² = 10² − 6² = 100 − 36 = 64, so b = 8.',
  },
  'Blind Search Basics': {
    id: 'rem-us-1',
    subtopic: 'Blind Search Basics',
    question: 'Which three problem components does Uninformed Search rely on without using heuristics?',
    options: [
      'Initial state, available actions, and goal test',
      'Heuristic table, neural weights, and loss function',
      'Goal distance estimate, greedy score, and temperature',
      'Random coin flips only',
    ],
    correctIndex: 0,
    explanation: 'Uninformed Search explores systematically using only the initial state, actions, and goal test.',
  },
  'Breadth First Search': {
    id: 'rem-us-2',
    subtopic: 'Breadth First Search',
    question: 'What is the main disadvantage of Breadth First Search (BFS) when graphs grow wide?',
    options: [
      'It requires high memory to store every frontier node at the current level',
      'It never finds solutions when all step costs are equal',
      'It uses a LIFO Stack and gets stuck immediately',
      'It requires knowing the goal state in advance',
    ],
    correctIndex: 0,
    explanation: 'BFS stores all nodes at the active level in its FIFO Queue, leading to high memory usage.',
  },
  'Uniform Cost Search': {
    id: 'rem-us-3',
    subtopic: 'Uniform Cost Search',
    question: 'Under what condition is Uniform Cost Search guaranteed to be complete and find the least-cost path?',
    options: [
      'When step costs are positive',
      'Only when the graph is unweighted',
      'Only when depth limit equals 2',
      'When using a LIFO Stack',
    ],
    correctIndex: 0,
    explanation: 'UCS is complete and optimal for positive step costs because cumulative costs grow monotonically.',
  },
  'Depth First & DLS': {
    id: 'rem-us-4',
    subtopic: 'Depth First & DLS',
    question: 'In Depth First Search (DFS), what happens when the search reaches a dead-end leaf node?',
    options: [
      'It halts and returns failure immediately',
      'It backtracks along its Stack (LIFO) to explore the next branch',
      'It restarts from depth 0 using a Priority Queue',
      'It doubles the depth limit automatically',
    ],
    correctIndex: 1,
    explanation: 'DFS backtracks from dead ends using its LIFO Stack to try unexplored branches.',
  },
  'IDDFS & Bidirectional': {
    id: 'rem-us-5',
    subtopic: 'IDDFS & Bidirectional',
    question: 'Why does IDDFS take extra CPU time compared to single-pass DFS?',
    options: [
      'It repeats node expansion from depth 0 as the depth limit increments (0 → 1 → 2 → 3)',
      'It stores every level simultaneously in a massive Priority Queue',
      'It cannot backtrack when hitting a leaf',
      'It runs backward from unknown goal states',
    ],
    correctIndex: 0,
    explanation: 'IDDFS re-runs depth-limited DFS for each increasing limit (0, 1, 2, 3), repeating upper-level node expansions.',
  },
};
