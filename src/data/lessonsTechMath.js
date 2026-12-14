// Mathematics (4), Computer Science (3), Programming (3), English (3), General Knowledge (3), AI (3) = 19 rich lessons

export const TECH_MATH_LESSONS = [
  {
    id: 'pythagorean-theorem',
    title: 'Pythagorean Theorem',
    subject: 'Mathematics',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'In any right-angled triangle, the square of the hypotenuse equals the sum of the squares of the other two perpendicular sides: a^2 + b^2 = c^2.',
    aliases: ['pythagoras', 'right triangle', 'hypotenuse', 'a^2 + b^2 = c^2'],
    keywords: ['Right Triangle', 'Hypotenuse', 'Legs', 'Pythagorean Triple', 'Distance Formula'],
    prerequisites: [],
    relatedTopics: ['linear-equations', 'quadratic-equations'],
    formulas: ['a^2 + b^2 = c^2', 'c = sqrt(a^2 + b^2)'],
    examTips: [
      'The hypotenuse (c) is always the longest side and always lies opposite the 90° angle.',
      'Common integer triples to memorize: (3, 4, 5), (5, 12, 13), and (8, 15, 17).'
    ],
    example:
      'If a ladder leans 3 m from a wall (a = 3) and reaches 4 m high (b = 4), the ladder length c = sqrt(3^2 + 4^2) = sqrt(25) = 5 m.',
    keyTakeaways: [
      'Applies strictly to right-angled triangles (90° corner).',
      'Allows finding any missing third side when two sides are known.',
      'Forms the basis for 2D coordinate distance and navigation.'
    ],
    steps: [
      {
        id: 'pyth-1',
        heading: 'Anatomy of a Right Triangle',
        displayText:
          'A right triangle has one exact 90-degree angle. The two shorter sides forming the right angle are called legs (a and b), while the longest side opposite the right angle is the hypotenuse (c).',
        voiceText:
          'A right triangle has one exact 90 degree angle. The two shorter sides forming the right angle are called legs a and b, while the longest side opposite the right angle is the hypotenuse c.',
        sentences: [
          { text: 'A right triangle has one exact 90-degree angle.', highlight: { phrase: '90-degree angle', kind: 'keyword' } },
          { text: 'The two shorter sides forming the right angle are called legs (a and b), while the longest side opposite the right angle is the hypotenuse (c).', highlight: { phrase: 'hypotenuse (c)', kind: 'definition' } }
        ],
        diagram: { type: 'math-graph', title: 'Interactive 3-4-5 Right Triangle', variant: 'pythagorean' }
      },
      {
        id: 'pyth-2',
        heading: 'The Famous Formula',
        displayText:
          'Pythagoras proved that building squares on all three sides obeys a^2 + b^2 = c^2. Adding the areas of the two smaller squares always equals the area of the largest square on the hypotenuse.',
        voiceText:
          'Pythagoras proved that building squares on all three sides obeys a squared plus b squared equals c squared. Adding the areas of the two smaller squares always equals the area of the largest square on the hypotenuse.',
        sentences: [
          { text: 'Pythagoras proved that building squares on all three sides obeys a^2 + b^2 = c^2.', highlight: { phrase: 'a^2 + b^2 = c^2', kind: 'formula' } },
          { text: 'Adding the areas of the two smaller squares always equals the area of the largest square on the hypotenuse.', highlight: { phrase: 'areas of the two smaller squares', kind: 'yellow' } }
        ]
      },
      {
        id: 'pyth-3',
        heading: 'Worked Example & Triples',
        displayText:
          'For legs 5 and 12, compute 5^2 + 12^2 = 25 + 144 = 169, then take the square root: c = sqrt(169) = 13. Whole-number sets like (3, 4, 5) and (5, 12, 13) are called Pythagorean triples.',
        voiceText:
          'For legs 5 and 12, compute 5 squared plus 12 squared equals 25 plus 144 equals 169, then take the square root: c equals 13. Whole-number sets like 3, 4, 5 and 5, 12, 13 are called Pythagorean triples.',
        sentences: [
          { text: 'For legs 5 and 12, compute 5^2 + 12^2 = 25 + 144 = 169, then take the square root: c = sqrt(169) = 13.', highlight: { phrase: 'c = sqrt(169) = 13', kind: 'exam' } },
          { text: 'Whole-number sets like (3, 4, 5) and (5, 12, 13) are called Pythagorean triples.', highlight: { phrase: 'Pythagorean triples', kind: 'keyword' } }
        ]
      },
      {
        id: 'pyth-4',
        heading: 'Real-World Applications',
        displayText:
          'Architects use the 3-4-5 rule to ensure square room corners, screen makers measure TV diagonals, and GPS apps compute straight-line distances between coordinates.',
        voiceText:
          'Architects use the 3-4-5 rule to ensure square room corners, screen makers measure T V diagonals, and G P S apps compute straight-line distances between coordinates.',
        sentences: [
          { text: 'Architects use the 3-4-5 rule to ensure square room corners, screen makers measure TV diagonals, and GPS apps compute straight-line distances between coordinates.', highlight: { phrase: 'straight-line distances', kind: 'note' } }
        ]
      }
    ]
  },

  {
    id: 'linear-equations',
    title: 'Linear Equations & Slope',
    subject: 'Mathematics',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Linear equations represent straight lines on a coordinate grid using slope (rate of change) and y-intercept in y = mx + b.',
    aliases: ['slope', 'y=mx+b', 'linear graph', 'gradient', 'intercept'],
    keywords: ['Slope (m)', 'y-intercept (b)', 'Rise over Run', 'Linear Graph', 'Parallel Lines'],
    prerequisites: [],
    relatedTopics: ['pythagorean-theorem', 'quadratic-equations'],
    formulas: ['y = m*x + b', 'm = (y2 - y1) / (x2 - x1)'],
    examTips: [
      'Positive slope rises left-to-right; negative slope falls left-to-right; horizontal lines have slope 0.',
      'Parallel lines always share the exact same slope m.'
    ],
    example:
      'A taxi charges $3 base fare (b = 3) plus $2 per kilometer (m = 2), giving the cost line y = 2x + 3.',
    keyTakeaways: [
      'Every straight non-vertical line can be written in slope-intercept form y = mx + b.',
      'Slope m measures vertical rise divided by horizontal run.',
      'The y-intercept b is where the line crosses the vertical y-axis (at x = 0).'
    ],
    steps: [
      {
        id: 'lin-1',
        heading: 'Slope-Intercept Form',
        displayText:
          'A linear equation graphs as a straight line because its rate of change stays constant. In slope-intercept form y = m*x + b, m controls steepness and b marks where the line crosses the y-axis.',
        voiceText:
          'A linear equation graphs as a straight line because its rate of change stays constant. In slope-intercept form y equals m x plus b, m controls steepness and b marks where the line crosses the y axis.',
        sentences: [
          { text: 'A linear equation graphs as a straight line because its rate of change stays constant.', highlight: { phrase: 'rate of change stays constant', kind: 'yellow' } },
          { text: 'In slope-intercept form y = m*x + b, m controls steepness and b marks where the line crosses the y-axis.', highlight: { phrase: 'y = m*x + b', kind: 'formula' } }
        ],
        diagram: { type: 'math-graph', title: 'Line Plot: y = 2x + 1', variant: 'linear' }
      },
      {
        id: 'lin-2',
        heading: 'Calculating Slope (Rise / Run)',
        displayText:
          'Between any two points (x1, y1) and (x2, y2), slope m equals (y2 - y1) / (x2 - x1). Moving from (1, 3) to (3, 7) gives rise = 4 and run = 2, so slope m = 2.',
        voiceText:
          'Between any two points x1 y1 and x2 y2, slope m equals y2 minus y1 divided by x2 minus x1. Moving from 1, 3 to 3, 7 gives rise 4 and run 2, so slope m equals 2.',
        sentences: [
          { text: 'Between any two points (x1, y1) and (x2, y2), slope m equals (y2 - y1) / (x2 - x1).', highlight: { phrase: '(y2 - y1) / (x2 - x1)', kind: 'formula' } },
          { text: 'Moving from (1, 3) to (3, 7) gives rise = 4 and run = 2, so slope m = 2.', highlight: { phrase: 'slope m = 2', kind: 'exam' } }
        ]
      },
      {
        id: 'lin-3',
        heading: 'Parallel & Perpendicular Lines',
        displayText:
          'Two lines with identical slopes (m1 = m2) never intersect and are parallel. Perpendicular lines meet at 90° and their slopes multiply to -1 (negative reciprocals).',
        voiceText:
          'Two lines with identical slopes never intersect and are parallel. Perpendicular lines meet at 90 degrees and their slopes multiply to minus 1.',
        sentences: [
          { text: 'Two lines with identical slopes (m1 = m2) never intersect and are parallel.', highlight: { phrase: 'm1 = m2', kind: 'keyword' } },
          { text: 'Perpendicular lines meet at 90° and their slopes multiply to -1 (negative reciprocals).', highlight: { phrase: 'multiply to -1', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'quadratic-equations',
    title: 'Quadratic Equations & Parabolas',
    subject: 'Mathematics',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'Quadratic equations ax^2 + bx + c = 0 graph as U-shaped parabolas and are solved by factoring, completing the square, or the quadratic formula.',
    aliases: ['quadratic', 'parabola', 'discriminant', 'quadratic formula', 'roots'],
    keywords: ['Parabola', 'Vertex', 'Roots', 'Discriminant', 'Quadratic Formula'],
    prerequisites: ['linear-equations'],
    relatedTopics: ['linear-equations', 'pythagorean-theorem'],
    formulas: ['ax^2 + bx + c = 0', 'x = (-b +/- sqrt(b^2 - 4ac)) / (2a)', 'D = b^2 - 4ac'],
    examTips: [
      'Discriminant D > 0 gives 2 real roots; D = 0 gives 1 repeated root; D < 0 gives complex roots.',
      'Vertex x-coordinate is always x = -b / (2a).'
    ],
    example:
      'Solve x^2 - 5x + 6 = 0 by factoring into (x - 2)(x - 3) = 0, giving roots x = 2 and x = 3.',
    keyTakeaways: [
      'Standard form is ax^2 + bx + c = 0 with a != 0.',
      'Positive a opens the parabola upward; negative a opens it downward.',
      'The quadratic formula solves every quadratic equation reliably.'
    ],
    steps: [
      {
        id: 'quad-1',
        heading: 'Parabolas & Standard Form',
        displayText:
          'A quadratic equation has highest power x^2 and takes standard form ax^2 + bx + c = 0. Its graph is a symmetric curve called a parabola with a single turning point called the vertex.',
        voiceText:
          'A quadratic equation has highest power x squared and takes standard form a x squared plus b x plus c equals 0. Its graph is a symmetric curve called a parabola with a single turning point called the vertex.',
        sentences: [
          { text: 'A quadratic equation has highest power x^2 and takes standard form ax^2 + bx + c = 0.', highlight: { phrase: 'ax^2 + bx + c = 0', kind: 'formula' } },
          { text: 'Its graph is a symmetric curve called a parabola with a single turning point called the vertex.', highlight: { phrase: 'parabola', kind: 'definition' } }
        ],
        diagram: { type: 'math-graph', title: 'Parabola y = x^2 - 4', variant: 'quadratic' }
      },
      {
        id: 'quad-2',
        heading: 'Solving by Factoring',
        displayText:
          'When integers cooperate, factoring rewrites x^2 + bx + c into (x + p)(x + q) = 0 where p + q = b and p × q = c. Setting each bracket to zero immediately reveals the x-intercept roots.',
        voiceText:
          'When integers cooperate, factoring rewrites x squared plus b x plus c into x plus p times x plus q equals 0. Setting each bracket to zero immediately reveals the x-intercept roots.',
        sentences: [
          { text: 'When integers cooperate, factoring rewrites x^2 + bx + c into (x + p)(x + q) = 0 where p + q = b and p × q = c.', highlight: { phrase: 'p + q = b and p × q = c', kind: 'yellow' } },
          { text: 'Setting each bracket to zero immediately reveals the x-intercept roots.', highlight: { phrase: 'x-intercept roots', kind: 'keyword' } }
        ]
      },
      {
        id: 'quad-3',
        heading: 'Quadratic Formula & Discriminant',
        displayText:
          'For any quadratic, x = (-b ± sqrt(b^2 - 4ac)) / (2a). The expression inside the square root, b^2 - 4ac, is the discriminant—it tells you immediately whether there are two, one, or zero real roots.',
        voiceText:
          'For any quadratic, x equals negative b plus or minus square root of b squared minus 4 a c, all divided by 2 a. The expression inside the square root is the discriminant—it tells you immediately whether there are two, one, or zero real roots.',
        sentences: [
          { text: 'For any quadratic, x = (-b ± sqrt(b^2 - 4ac)) / (2a).', highlight: { phrase: '(-b ± sqrt(b^2 - 4ac)) / (2a)', kind: 'formula' } },
          { text: 'The expression inside the square root, b^2 - 4ac, is the discriminant—it tells you immediately whether there are two, one, or zero real roots.', highlight: { phrase: 'discriminant', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'probability-basics',
    title: 'Probability & Permutations',
    subject: 'Mathematics',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Probability quantifies how likely an event is from 0 (impossible) to 1 (certain), while permutations and combinations count ordered vs unordered arrangements.',
    aliases: ['probability', 'combinations', 'permutations', 'dice', 'factorial'],
    keywords: ['Sample Space', 'Probability', 'Complement', 'Independent Events', 'Permutation', 'Combination'],
    prerequisites: [],
    relatedTopics: ['intro-machine-learning'],
    formulas: ['P(E) = Favorable / Total', 'P(not E) = 1 - P(E)', 'nPr = n! / (n-r)!'],
    examTips: [
      'Order matters in Permutations (like PIN codes); order does NOT matter in Combinations (like choosing a committee).',
      'Always verify your probability answer lies between 0 and 1 (or 0% and 100%).'
    ],
    example:
      'Rolling a standard 6-sided die gives P(even) = 3/6 = 1/2 = 0.5 (50%), because {2, 4, 6} are 3 favorable outcomes out of 6.',
    keyTakeaways: [
      'Probability = Number of favorable outcomes divided by total equally likely outcomes.',
      'For independent events A and B, P(A and B) = P(A) × P(B).',
      'Permutations count arrangements; combinations count selections.'
    ],
    steps: [
      {
        id: 'prob-1',
        heading: 'Sample Space & Likelihood',
        displayText:
          'Probability measures chance on a scale from 0 (impossible) to 1 (certain). The set of all possible outcomes is called the sample space, and P(Event) = Favorable outcomes / Total outcomes.',
        voiceText:
          'Probability measures chance on a scale from 0 impossible to 1 certain. The set of all possible outcomes is called the sample space, and probability equals favorable outcomes divided by total outcomes.',
        sentences: [
          { text: 'Probability measures chance on a scale from 0 (impossible) to 1 (certain).', highlight: { phrase: '0 (impossible) to 1 (certain)', kind: 'yellow' } },
          { text: 'The set of all possible outcomes is called the sample space, and P(Event) = Favorable outcomes / Total outcomes.', highlight: { phrase: 'Favorable outcomes / Total outcomes', kind: 'formula' } }
        ]
      },
      {
        id: 'prob-2',
        heading: 'Complements & Independent Events',
        displayText:
          'The probability that an event does NOT happen equals 1 - P(E). When flipping two coins, the outcomes do not affect each other, so independent probability multiplies: P(Head and Head) = 1/2 × 1/2 = 1/4.',
        voiceText:
          'The probability that an event does not happen equals 1 minus P of E. When flipping two coins, independent probability multiplies: 1 half times 1 half equals 1 fourth.',
        sentences: [
          { text: 'The probability that an event does NOT happen equals 1 - P(E).', highlight: { phrase: '1 - P(E)', kind: 'formula' } },
          { text: 'When flipping two coins, the outcomes do not affect each other, so independent probability multiplies: P(Head and Head) = 1/2 × 1/2 = 1/4.', highlight: { phrase: 'independent probability multiplies', kind: 'exam' } }
        ]
      },
      {
        id: 'prob-3',
        heading: 'Permutations vs Combinations',
        displayText:
          'When order matters—like 1st, 2nd, and 3rd place medals—use Permutations nPr = n! / (n - r)!. When order does not matter—like picking 3 toppings for a pizza—use Combinations nCr = n! / (r!(n - r)!).',
        voiceText:
          'When order matters, like medals, use Permutations. When order does not matter, like picking pizza toppings, use Combinations.',
        sentences: [
          { text: 'When order matters—like 1st, 2nd, and 3rd place medals—use Permutations nPr = n! / (n - r)!.', highlight: { phrase: 'order matters', kind: 'keyword' } },
          { text: 'When order does not matter—like picking 3 toppings for a pizza—use Combinations nCr = n! / (r!(n - r)!).', highlight: { phrase: 'order does not matter', kind: 'definition' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Permutations vs Combinations',
          headers: ['Concept', 'Order Matters?', 'Example'],
          rows: [
            ['Permutation (nPr)', 'Yes', '4-digit lock PIN, race podium'],
            ['Combination (nCr)', 'No', 'Team of 3 students, lottery numbers']
          ]
        }
      }
    ]
  },

  {
    id: 'binary-logic-gates',
    title: 'Binary Numbers & Logic Gates',
    subject: 'Computer Science',
    difficulty: 'Beginner',
    durationMinutes: 8,
    summary:
      'Computers store all numbers, text, and images as base-2 binary bits (0 and 1) and process decisions using AND, OR, and NOT logic gates.',
    aliases: ['binary', 'logic gates', 'bits and bytes', 'and or not', 'base 2'],
    keywords: ['Bit', 'Byte', 'Base-2', 'AND Gate', 'OR Gate', 'NOT Gate'],
    prerequisites: [],
    relatedTopics: ['ohms-law', 'arrays-linked-lists', 'variables-loops'],
    formulas: ['1 Byte = 8 Bits', 'Place values: 128, 64, 32, 16, 8, 4, 2, 1'],
    examTips: [
      'A Byte contains 8 bits and can represent values from 0 to 255 (256 combinations).',
      'In an AND gate, output is 1 ONLY when ALL inputs are 1.'
    ],
    example:
      'Binary 1011 equals (1×8) + (0×4) + (1×2) + (1×1) = 8 + 2 + 1 = 11 in decimal!',
    keyTakeaways: [
      'Transistors represent binary 1 (ON/high voltage) and 0 (OFF/low voltage).',
      'Each binary digit represents a power of 2.',
      'Combining simple AND, OR, NOT gates builds CPUs capable of math and graphics.'
    ],
    steps: [
      {
        id: 'bin-1',
        heading: 'Why Computers Speak Binary',
        displayText:
          'Inside a processor, billions of microscopic switches called transistors only distinguish two reliable states: electrical charge ON (1) or OFF (0). Each single 0 or 1 is a bit, and 8 bits form 1 byte.',
        voiceText:
          'Inside a processor, billions of microscopic switches called transistors only distinguish two reliable states: electrical charge ON 1 or OFF 0. Each single 0 or 1 is a bit, and 8 bits form 1 byte.',
        sentences: [
          { text: 'Inside a processor, billions of microscopic switches called transistors only distinguish two reliable states: electrical charge ON (1) or OFF (0).', highlight: { phrase: 'transistors', kind: 'keyword' } },
          { text: 'Each single 0 or 1 is a bit, and 8 bits form 1 byte.', highlight: { phrase: '8 bits form 1 byte', kind: 'exam' } }
        ]
      },
      {
        id: 'bin-2',
        heading: 'Converting Binary to Decimal',
        displayText:
          'Just as decimal uses powers of 10, binary uses powers of 2 from right to left: 1, 2, 4, 8, 16, 32... To convert 1101, add the active places: 8 + 4 + 0 + 1 = 13.',
        voiceText:
          'Just as decimal uses powers of 10, binary uses powers of 2 from right to left: 1, 2, 4, 8, 16, 32. To convert 1 1 0 1, add the active places: 8 plus 4 plus 0 plus 1 equals 13.',
        sentences: [
          { text: 'Just as decimal uses powers of 10, binary uses powers of 2 from right to left: 1, 2, 4, 8, 16, 32...', highlight: { phrase: 'powers of 2', kind: 'formula' } },
          { text: 'To convert 1101, add the active places: 8 + 4 + 0 + 1 = 13.', highlight: { phrase: '8 + 4 + 0 + 1 = 13', kind: 'yellow' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Binary Place Values for 1101 (= 13)',
          headers: ['Bit Position', '8s (2^3)', '4s (2^2)', '2s (2^1)', '1s (2^0)'],
          rows: [
            ['Bit Value', '1', '1', '0', '1'],
            ['Contribution', '8', '4', '0', '1']
          ]
        }
      },
      {
        id: 'bin-3',
        heading: 'Fundamental Logic Gates',
        displayText:
          'Logic gates combine bits to make decisions: AND outputs 1 only if both inputs are 1; OR outputs 1 if at least one input is 1; NOT flips 1 to 0 and 0 to 1.',
        voiceText:
          'Logic gates combine bits to make decisions: AND outputs 1 only if both inputs are 1; OR outputs 1 if at least one input is 1; NOT flips 1 to 0 and 0 to 1.',
        sentences: [
          { text: 'Logic gates combine bits to make decisions: AND outputs 1 only if both inputs are 1; OR outputs 1 if at least one input is 1; NOT flips 1 to 0 and 0 to 1.', highlight: { phrase: 'AND outputs 1 only if both inputs are 1', kind: 'definition' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Decision Flow Using Logic Gates',
          nodes: [
            { title: 'Input A = 1, B = 0', subtitle: 'Raw binary signals' },
            { title: 'AND Gate -> 0', subtitle: 'Needs both inputs = 1' },
            { title: 'OR Gate -> 1', subtitle: 'Needs at least one = 1' }
          ]
        }
      }
    ]
  },

  {
    id: 'arrays-linked-lists',
    title: 'Data Structures: Arrays vs Linked Lists',
    subject: 'Computer Science',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Arrays store elements in contiguous memory for instant O(1) index lookup, while linked lists chain scattered nodes via pointers for O(1) front insertions.',
    aliases: ['arrays', 'linked list', 'data structures', 'big o', 'memory'],
    keywords: ['Array', 'Linked List', 'Pointer', 'Contiguous Memory', 'O(1) Access'],
    prerequisites: ['binary-logic-gates'],
    relatedTopics: ['variables-loops', 'functions-recursion'],
    formulas: ['Array Indexing: O(1)', 'Array Mid-Insert: O(n)', 'Linked List Search: O(n)'],
    examTips: [
      'Arrays excel at random access arr[i] in O(1) time.',
      'Linked lists use extra memory per node to store the next pointer.'
    ],
    example:
      'A numbered row of theater seats is like an Array (jump directly to seat #14); a treasure hunt where each clue points to the next location is like a Linked List.',
    keyTakeaways: [
      'Arrays keep elements side-by-side in memory; Linked Lists link nodes via references.',
      'Choosing the right data structure makes apps dramatically faster.',
      'Linked lists avoid resizing overhead when growing dynamically.'
    ],
    steps: [
      {
        id: 'ds-1',
        heading: 'Arrays: Contiguous Memory',
        displayText:
          'An array packs items right next to each other in RAM. Because every slot has equal width, the computer calculates any element address immediately, giving O(1) instant random access by index.',
        voiceText:
          'An array packs items right next to each other in RAM. Because every slot has equal width, the computer calculates any element address immediately, giving O 1 instant random access by index.',
        sentences: [
          { text: 'An array packs items right next to each other in RAM.', highlight: { phrase: 'right next to each other in RAM', kind: 'yellow' } },
          { text: 'Because every slot has equal width, the computer calculates any element address immediately, giving O(1) instant random access by index.', highlight: { phrase: 'O(1) instant random access', kind: 'exam' } }
        ]
      },
      {
        id: 'ds-2',
        heading: 'Linked Lists: Chained Nodes',
        displayText:
          'A linked list stores each item inside a node containing two parts: data and a pointer to the next node. Nodes can sit anywhere in memory, making insertions or deletions at known positions super fast.',
        voiceText:
          'A linked list stores each item inside a node containing two parts: data and a pointer to the next node. Nodes can sit anywhere in memory, making insertions or deletions at known positions super fast.',
        sentences: [
          { text: 'A linked list stores each item inside a node containing two parts: data and a pointer to the next node.', highlight: { phrase: 'data and a pointer to the next node', kind: 'definition' } },
          { text: 'Nodes can sit anywhere in memory, making insertions or deletions at known positions super fast.', highlight: { phrase: 'insertions or deletions', kind: 'keyword' } }
        ]
      },
      {
        id: 'ds-3',
        heading: 'Side-by-Side Tradeoffs',
        displayText:
          'Use an array when you frequently read items by index and know the approximate size. Use a linked list when you frequently insert or remove items from the front or middle without shifting elements.',
        voiceText:
          'Use an array when you frequently read items by index and know the approximate size. Use a linked list when you frequently insert or remove items from the front or middle without shifting elements.',
        sentences: [
          { text: 'Use an array when you frequently read items by index and know the approximate size.', highlight: { phrase: 'read items by index', kind: 'note' } },
          { text: 'Use a linked list when you frequently insert or remove items from the front or middle without shifting elements.', highlight: { phrase: 'without shifting elements', kind: 'yellow' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Array vs Linked List Time Complexity',
          headers: ['Operation', 'Array', 'Singly Linked List'],
          rows: [
            ['Access by Index', 'O(1) Instant', 'O(n) Traverse'],
            ['Insert at Beginning', 'O(n) Shift items', 'O(1) Update head'],
            ['Memory Layout', 'Contiguous', 'Scattered + pointer']
          ]
        }
      }
    ]
  },

  {
    id: 'internet-http-dns',
    title: 'How the Internet Works (DNS & HTTP)',
    subject: 'Computer Science',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Every webpage loads through coordinated internet protocols: DNS translates domain names into IP addresses, TCP/TLS secures packets, and HTTP fetches content.',
    aliases: ['internet', 'dns', 'http', 'https', 'ip address', 'packets'],
    keywords: ['IP Address', 'DNS', 'TCP/IP', 'HTTP', 'HTTPS', 'Packet'],
    prerequisites: ['binary-logic-gates'],
    relatedTopics: ['binary-logic-gates'],
    formulas: ['HTTPS = HTTP + TLS Encryption'],
    examTips: [
      'DNS acts like the internet’s phonebook, turning human domain names into numeric IP addresses.',
      'HTTP status 200 means OK; 404 means Not Found; 500 means Server Error.'
    ],
    example:
      'When you type example.com, DNS returns an IP like 93.184.216.34, your browser opens an encrypted TLS channel, and sends GET / over HTTPS.',
    keyTakeaways: [
      'Data travels across routers split into small packets.',
      'DNS maps readable domains to numeric IP addresses.',
      'HTTPS encrypts data between browser and server for privacy and safety.'
    ],
    steps: [
      {
        id: 'net-1',
        heading: 'IP Addresses & Packets',
        displayText:
          'Every device connected to the internet gets a unique numerical label called an IP address. Files, videos, and messages are sliced into tiny numbered packets that route independently and reassemble at the destination.',
        voiceText:
          'Every device connected to the internet gets a unique numerical label called an I P address. Files, videos, and messages are sliced into tiny numbered packets that route independently and reassemble at the destination.',
        sentences: [
          { text: 'Every device connected to the internet gets a unique numerical label called an IP address.', highlight: { phrase: 'IP address', kind: 'definition' } },
          { text: 'Files, videos, and messages are sliced into tiny numbered packets that route independently and reassemble at the destination.', highlight: { phrase: 'tiny numbered packets', kind: 'keyword' } }
        ]
      },
      {
        id: 'net-2',
        heading: 'DNS: The Phonebook of the Web',
        displayText:
          'Humans remember names like wikipedia.org easily, not numbers. The Domain Name System (DNS) automatically translates readable website names into the exact IP address your browser needs.',
        voiceText:
          'Humans remember names easily, not numbers. The Domain Name System D N S automatically translates readable website names into the exact I P address your browser needs.',
        sentences: [
          { text: 'The Domain Name System (DNS) automatically translates readable website names into the exact IP address your browser needs.', highlight: { phrase: 'Domain Name System (DNS)', kind: 'yellow' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'What Happens When You Open a Website',
          nodes: [
            { title: '1. DNS Lookup', subtitle: 'Domain name -> Server IP address' },
            { title: '2. TCP + TLS Handshake', subtitle: 'Reliable & encrypted tunnel' },
            { title: '3. HTTP Request/Response', subtitle: 'GET / -> 200 OK HTML/JS' }
          ]
        }
      },
      {
        id: 'net-3',
        heading: 'HTTP & HTTPS Security',
        displayText:
          'Once connected, your browser speaks HTTP (HyperText Transfer Protocol) to request pages. Adding TLS encryption turns HTTP into HTTPS, scrambling passwords and messages against eavesdroppers.',
        voiceText:
          'Once connected, your browser speaks H T T P to request pages. Adding T L S encryption turns H T T P into H T T P S, scrambling passwords and messages against eavesdroppers.',
        sentences: [
          { text: 'Once connected, your browser speaks HTTP (HyperText Transfer Protocol) to request pages.', highlight: { phrase: 'HTTP', kind: 'keyword' } },
          { text: 'Adding TLS encryption turns HTTP into HTTPS, scrambling passwords and messages against eavesdroppers.', highlight: { phrase: 'TLS encryption turns HTTP into HTTPS', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'variables-loops',
    title: 'Variables, Loops & Control Flow',
    subject: 'Programming',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Programs store state in variables, make decisions using if/else conditionals, and repeat tasks efficiently with for and while loops.',
    aliases: ['loops', 'variables', 'if else', 'for loop', 'while loop', 'control flow'],
    keywords: ['Variable', 'Conditional', 'For Loop', 'While Loop', 'Boolean', 'Iteration'],
    prerequisites: [],
    relatedTopics: ['functions-recursion', 'oop-concepts', 'arrays-linked-lists'],
    formulas: [],
    examTips: [
      'Use a for loop when you know the number of repetitions; use a while loop when repeating until a condition changes.',
      'Always ensure a while loop updates its condition to avoid an infinite loop!'
    ],
    example:
      'Summing numbers 1 to 5 in JavaScript takes a single loop: let sum = 0; for (let i = 1; i <= 5; i++) sum += i; -> result 15.',
    keyTakeaways: [
      'Variables are named containers holding strings, numbers, booleans, or objects.',
      'Conditionals branch execution based on true/false logic.',
      'Loops automate repetitive calculations cleanly without copy-pasting code.'
    ],
    steps: [
      {
        id: 'prog-1',
        heading: 'Variables & Data Types',
        displayText:
          'A variable gives a readable name to a value stored in memory, like score = 95 or name = "Asha". Common primitive types include numbers, text strings, and true/false booleans.',
        voiceText:
          'A variable gives a readable name to a value stored in memory, like score equals 95 or name equals Asha. Common primitive types include numbers, text strings, and true or false booleans.',
        sentences: [
          { text: 'A variable gives a readable name to a value stored in memory, like score = 95 or name = "Asha".', highlight: { phrase: 'named value stored in memory', kind: 'keyword' } },
          { text: 'Common primitive types include numbers, text strings, and true/false booleans.', highlight: { phrase: 'numbers, text strings, and true/false booleans', kind: 'yellow' } }
        ]
      },
      {
        id: 'prog-2',
        heading: 'Conditionals (If / Else)',
        displayText:
          'Programs adapt using if/else branches that evaluate a boolean condition. If score >= 50 is true, display "Pass"; otherwise, execute the else block to recommend revision.',
        voiceText:
          'Programs adapt using if else branches that evaluate a boolean condition. If score is at least 50, display Pass; otherwise, execute the else block to recommend revision.',
        sentences: [
          { text: 'Programs adapt using if/else branches that evaluate a boolean condition.', highlight: { phrase: 'boolean condition', kind: 'definition' } },
          { text: 'If score >= 50 is true, display "Pass"; otherwise, execute the else block to recommend revision.', highlight: { phrase: 'else block', kind: 'note' } }
        ]
      },
      {
        id: 'prog-3',
        heading: 'Loops & Iteration Trace',
        displayText:
          'A loop repeats a block of instructions automatically until a stopping rule triggers. Study the code trace below to see how i steps from 1 to 3 and accumulates the total sum.',
        voiceText:
          'A loop repeats a block of instructions automatically until a stopping rule triggers. Study the code trace below to see how i steps from 1 to 3 and accumulates the total sum.',
        sentences: [
          { text: 'A loop repeats a block of instructions automatically until a stopping rule triggers.', highlight: { phrase: 'stopping rule triggers', kind: 'exam' } }
        ],
        diagram: {
          type: 'code-example',
          title: 'Loop Trace Example (JavaScript)',
          code: `let sum = 0;\nfor (let i = 1; i <= 3; i++) {\n  sum = sum + i;\n}\nconsole.log(sum); // Output: 6`,
          trace: ['i=1 -> sum=1', 'i=2 -> sum=3', 'i=3 -> sum=6', 'Done -> prints 6']
        }
      }
    ]
  },

  {
    id: 'functions-recursion',
    title: 'Functions & Recursion',
    subject: 'Programming',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'Functions package reusable logic with parameters and return values, while recursion solves problems by having a function call itself toward a base case.',
    aliases: ['functions', 'recursion', 'base case', 'call stack', 'factorial'],
    keywords: ['Parameter', 'Return Value', 'Recursion', 'Base Case', 'Call Stack'],
    prerequisites: ['variables-loops'],
    relatedTopics: ['variables-loops', 'oop-concepts'],
    formulas: ['factorial(n) = n * factorial(n - 1), factorial(0) = 1'],
    examTips: [
      'Every recursive function MUST have a Base Case that stops recursion, or it causes a Stack Overflow error!',
      'Return sends a value back to the caller; console.log only prints text.'
    ],
    example:
      'factorial(4) computes 4 × factorial(3) -> 4 × 3 × 2 × 1 = 24.',
    keyTakeaways: [
      'Functions eliminate duplicate code and improve readability.',
      'Recursion breaks a large problem into smaller identical subproblems.',
      'The Call Stack tracks active function frames until each returns.'
    ],
    steps: [
      {
        id: 'fn-1',
        heading: 'Reusable Functions',
        displayText:
          'A function is a named block of code that accepts inputs called parameters, performs work, and returns a result. Writing modular functions lets you test and reuse logic cleanly.',
        voiceText:
          'A function is a named block of code that accepts inputs called parameters, performs work, and returns a result. Writing modular functions lets you test and reuse logic cleanly.',
        sentences: [
          { text: 'A function is a named block of code that accepts inputs called parameters, performs work, and returns a result.', highlight: { phrase: 'parameters', kind: 'keyword' } }
        ]
      },
      {
        id: 'fn-2',
        heading: 'How Recursion Works',
        displayText:
          'Recursion occurs when a function calls itself on a smaller version of the problem. Two pieces are mandatory: a base case that stops the chain, and a recursive step moving closer to that base case.',
        voiceText:
          'Recursion occurs when a function calls itself on a smaller version of the problem. Two pieces are mandatory: a base case that stops the chain, and a recursive step moving closer to that base case.',
        sentences: [
          { text: 'Recursion occurs when a function calls itself on a smaller version of the problem.', highlight: { phrase: 'calls itself', kind: 'definition' } },
          { text: 'Two pieces are mandatory: a base case that stops the chain, and a recursive step moving closer to that base case.', highlight: { phrase: 'base case that stops the chain', kind: 'exam' } }
        ],
        diagram: {
          type: 'code-example',
          title: 'Recursive Factorial Function',
          code: `function fact(n) {\n  if (n <= 1) return 1; // Base case\n  return n * fact(n - 1);\n}\nfact(4); // 4 * 3 * 2 * 1 = 24`,
          trace: ['fact(4) waits for fact(3)', 'fact(3) waits for fact(2)', 'fact(2) waits for fact(1)=1', 'Unwinds -> 24']
        }
      },
      {
        id: 'fn-3',
        heading: 'Call Stack vs Iteration',
        displayText:
          'Each recursive call adds a frame onto the Call Stack until the base case returns. While recursion shines on tree and graph traversal, simple counting loops often use less memory.',
        voiceText:
          'Each recursive call adds a frame onto the Call Stack until the base case returns. While recursion shines on tree and graph traversal, simple counting loops often use less memory.',
        sentences: [
          { text: 'Each recursive call adds a frame onto the Call Stack until the base case returns.', highlight: { phrase: 'Call Stack', kind: 'keyword' } },
          { text: 'While recursion shines on tree and graph traversal, simple counting loops often use less memory.', highlight: { phrase: 'tree and graph traversal', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'oop-concepts',
    title: 'Object-Oriented Programming (OOP)',
    subject: 'Programming',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'OOP models software around classes and objects using four pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism.',
    aliases: ['oop', 'class and object', 'inheritance', 'polymorphism', 'encapsulation'],
    keywords: ['Class', 'Object', 'Encapsulation', 'Abstraction', 'Inheritance', 'Polymorphism'],
    prerequisites: ['variables-loops', 'functions-recursion'],
    relatedTopics: ['functions-recursion', 'variables-loops'],
    formulas: [],
    examTips: [
      'A Class is the blueprint; an Object is a concrete instance built from that blueprint.',
      'Polymorphism literally means "many forms"—the same method name behaving differently across subclasses.'
    ],
    example:
      'Think of "Car" as a Class blueprint specifying color and drive(); your blue sedan and red SUV are two separate Object instances.',
    keyTakeaways: [
      'Encapsulation bundles data and methods while hiding internal details.',
      'Inheritance reuses and extends parent class behavior in child classes.',
      'Polymorphism lets different objects respond uniquely to a shared interface.'
    ],
    steps: [
      {
        id: 'oop-1',
        heading: 'Classes & Objects',
        displayText:
          'Object-Oriented Programming organizes code around real-world entities. A Class defines shared properties and methods as a blueprint, while an Object is an actual instance created in memory.',
        voiceText:
          'Object-Oriented Programming organizes code around real-world entities. A Class defines shared properties and methods as a blueprint, while an Object is an actual instance created in memory.',
        sentences: [
          { text: 'A Class defines shared properties and methods as a blueprint, while an Object is an actual instance created in memory.', highlight: { phrase: 'blueprint', kind: 'definition' } }
        ]
      },
      {
        id: 'oop-2',
        heading: 'The Four Pillars of OOP',
        displayText:
          'OOP rests on four pillars: Encapsulation protects internal data; Abstraction exposes only clean controls; Inheritance shares traits from parent to child; Polymorphism allows one interface to take many forms.',
        voiceText:
          'OOP rests on four pillars: Encapsulation protects internal data; Abstraction exposes only clean controls; Inheritance shares traits from parent to child; Polymorphism allows one interface to take many forms.',
        sentences: [
          { text: 'OOP rests on four pillars: Encapsulation protects internal data; Abstraction exposes only clean controls; Inheritance shares traits from parent to child; Polymorphism allows one interface to take many forms.', highlight: { phrase: 'Encapsulation', kind: 'keyword' } }
        ],
        diagram: {
          type: 'mindmap',
          title: 'Four Pillars of OOP',
          center: 'OOP Pillars',
          branches: [
            { label: 'Encapsulation', detail: 'Bundle data + hide private state' },
            { label: 'Abstraction', detail: 'Simple interface, hidden complexity' },
            { label: 'Inheritance', detail: 'Reuse & extend base class' },
            { label: 'Polymorphism', detail: 'Same call, specialized behavior' }
          ]
        }
      },
      {
        id: 'oop-3',
        heading: 'Code Example',
        displayText:
          'Notice how ElectricCar extends Car to reuse brand while adding batteryRange. This keeps large applications maintainable and modular.',
        voiceText:
          'Notice how ElectricCar extends Car to reuse brand while adding batteryRange. This keeps large applications maintainable and modular.',
        sentences: [
          { text: 'Notice how ElectricCar extends Car to reuse brand while adding batteryRange.', highlight: { phrase: 'extends Car', kind: 'yellow' } }
        ],
        diagram: {
          type: 'code-example',
          title: 'Class Inheritance in JavaScript',
          code: `class Car {\n  constructor(brand) { this.brand = brand; }\n  honk() { return "Beep!"; }\n}\nclass ElectricCar extends Car {\n  honk() { return "Silent chime!"; }\n}`,
          trace: ['new Car("Nova").honk() -> "Beep!"', 'new ElectricCar("Volt").honk() -> "Silent chime!"']
        }
      }
    ]
  },

  {
    id: 'parts-of-speech',
    title: 'Parts of Speech & Sentence Structure',
    subject: 'English',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'English sentences combine eight parts of speech—nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions, and interjections—around a subject and predicate.',
    aliases: ['grammar', 'parts of speech', 'noun verb adjective', 'sentence structure'],
    keywords: ['Noun', 'Verb', 'Adjective', 'Adverb', 'Preposition', 'Conjunction'],
    prerequisites: [],
    relatedTopics: ['active-passive-voice', 'essay-writing'],
    formulas: ['Basic Clause = Subject + Verb (+ Object)'],
    examTips: [
      'Adjectives modify nouns/pronouns; Adverbs modify verbs, adjectives, or other adverbs (often ending in -ly).',
      'Watch how the same word can change role by context: "Run fast" (adverb) vs "A fast runner" (adjective).'
    ],
    example:
      'In "The curious student quickly solved the puzzle", student=noun, curious=adjective, solved=verb, quickly=adverb.',
    keyTakeaways: [
      'Every complete sentence requires at least a subject and a finite verb.',
      'Modifiers (adjectives and adverbs) add precision and vividness.',
      'Conjunctions smoothly link words, phrases, or clauses.'
    ],
    steps: [
      {
        id: 'pos-1',
        heading: 'Nouns, Pronouns & Verbs',
        displayText:
          'Nouns name people, places, ideas, or things, while pronouns like she, they, or it avoid repeating nouns. Verbs drive the sentence by expressing an action or state of being.',
        voiceText:
          'Nouns name people, places, ideas, or things, while pronouns like she, they, or it avoid repeating nouns. Verbs drive the sentence by expressing an action or state of being.',
        sentences: [
          { text: 'Nouns name people, places, ideas, or things, while pronouns like she, they, or it avoid repeating nouns.', highlight: { phrase: 'Nouns name people, places, ideas, or things', kind: 'definition' } },
          { text: 'Verbs drive the sentence by expressing an action or state of being.', highlight: { phrase: 'action or state of being', kind: 'keyword' } }
        ]
      },
      {
        id: 'pos-2',
        heading: 'Adjectives, Adverbs & Connectors',
        displayText:
          'Adjectives describe nouns (bright star), whereas adverbs explain how, when, or where a verb happens (shines brightly). Prepositions show position or time, and conjunctions like and, but, or because connect thoughts.',
        voiceText:
          'Adjectives describe nouns like bright star, whereas adverbs explain how, when, or where a verb happens like shines brightly. Prepositions show position or time, and conjunctions connect thoughts.',
        sentences: [
          { text: 'Adjectives describe nouns (bright star), whereas adverbs explain how, when, or where a verb happens (shines brightly).', highlight: { phrase: 'Adjectives describe nouns', kind: 'exam' } },
          { text: 'Prepositions show position or time, and conjunctions like and, but, or because connect thoughts.', highlight: { phrase: 'conjunctions', kind: 'keyword' } }
        ],
        diagram: {
          type: 'mindmap',
          title: 'Core Parts of Speech',
          center: 'Sentence Roles',
          branches: [
            { label: 'Noun / Pronoun', detail: 'Who or what (Subject/Object)' },
            { label: 'Verb', detail: 'Action or state' },
            { label: 'Adjective / Adverb', detail: 'Descriptive modifiers' },
            { label: 'Prep / Conjunction', detail: 'Relations & connectors' }
          ]
        }
      },
      {
        id: 'pos-3',
        heading: 'Subject + Predicate Clarity',
        displayText:
          'Every clear sentence pairs a subject (who performs or is described) with a predicate containing the verb. Checking subject-verb agreement—singular subject with singular verb—eliminates common grammar slips.',
        voiceText:
          'Every clear sentence pairs a subject with a predicate containing the verb. Checking subject-verb agreement eliminates common grammar slips.',
        sentences: [
          { text: 'Checking subject-verb agreement—singular subject with singular verb—eliminates common grammar slips.', highlight: { phrase: 'subject-verb agreement', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'active-passive-voice',
    title: 'Active vs Passive Voice',
    subject: 'English',
    difficulty: 'Intermediate',
    durationMinutes: 6,
    summary:
      'Active voice emphasizes the doer performing an action (Subject -> Verb -> Object), while passive voice highlights the receiver (Object + be + Past Participle).',
    aliases: ['active voice', 'passive voice', 'english voice change'],
    keywords: ['Active Voice', 'Passive Voice', 'Past Participle', 'Doer', 'Receiver'],
    prerequisites: ['parts-of-speech'],
    relatedTopics: ['parts-of-speech', 'essay-writing'],
    formulas: ['Passive = Object + form of "be" + Past Participle (V3) + (by Subject)'],
    examTips: [
      'Only transitive verbs (verbs taking an object) can change into passive voice.',
      'Never change the tense when converting Active to Passive—keep past as past, present as present!'
    ],
    example:
      'Active: "Maya wrote the poem." -> Passive: "The poem was written by Maya."',
    keyTakeaways: [
      'Active voice is concise, energetic, and ideal for essays and stories.',
      'Passive voice works best in lab reports or when the doer is unknown.',
      'Preserve original verb tense during voice conversion.'
    ],
    steps: [
      {
        id: 'apv-1',
        heading: 'Spotting Active vs Passive',
        displayText:
          'In active voice, the subject acts directly: "The chef baked the cake." In passive voice, the receiver moves to the front: "The cake was baked by the chef."',
        voiceText:
          'In active voice, the subject acts directly: The chef baked the cake. In passive voice, the receiver moves to the front: The cake was baked by the chef.',
        sentences: [
          { text: 'In active voice, the subject acts directly: "The chef baked the cake."', highlight: { phrase: 'subject acts directly', kind: 'keyword' } },
          { text: 'In passive voice, the receiver moves to the front: "The cake was baked by the chef."', highlight: { phrase: 'receiver moves to the front', kind: 'definition' } }
        ]
      },
      {
        id: 'apv-2',
        heading: 'Conversion Formula & Tense Rule',
        displayText:
          'To convert active to passive: swap object into subject position, match the tense using a form of "be" (is, was, will be, has been), and use the third form (past participle) of the main verb.',
        voiceText:
          'To convert active to passive, swap object into subject position, match the tense using a form of be, and use the past participle of the main verb.',
        sentences: [
          { text: 'To convert active to passive: swap object into subject position, match the tense using a form of "be" (is, was, will be, has been), and use the third form (past participle) of the main verb.', highlight: { phrase: 'past participle', kind: 'formula' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Active vs Passive by Tense',
          headers: ['Tense', 'Active Voice', 'Passive Voice'],
          rows: [
            ['Simple Present', 'She writes a letter.', 'A letter is written by her.'],
            ['Simple Past', 'He repaired the bike.', 'The bike was repaired by him.'],
            ['Simple Future', 'They will plant trees.', 'Trees will be planted by them.']
          ]
        }
      },
      {
        id: 'apv-3',
        heading: 'When to Use Each',
        displayText:
          'Prefer active voice for clear, punchy writing. Choose passive voice when the action matters more than who performed it, such as "The samples were heated to 80°C."',
        voiceText:
          'Prefer active voice for clear, punchy writing. Choose passive voice when the action matters more than who performed it.',
        sentences: [
          { text: 'Prefer active voice for clear, punchy writing.', highlight: { phrase: 'clear, punchy writing', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'essay-writing',
    title: 'Essay Writing & Paragraph Structure',
    subject: 'English',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Strong essays organize ideas into an engaging introduction with a clear thesis, structured PEEL body paragraphs, and a memorable conclusion.',
    aliases: ['essay writing', 'thesis statement', 'paragraph structure', 'peel method'],
    keywords: ['Thesis Statement', 'Topic Sentence', 'Evidence', 'Transition', 'Conclusion'],
    prerequisites: ['parts-of-speech'],
    relatedTopics: ['parts-of-speech', 'active-passive-voice'],
    formulas: ['Paragraph = Point + Evidence + Explanation + Link (PEEL)'],
    examTips: [
      'A strong thesis statement states your central claim clearly in 1–2 sentences at the end of the introduction.',
      'Never introduce brand-new unsupported arguments in the final conclusion!'
    ],
    example:
      'For an essay on solar power, the thesis might read: "Expanding rooftop solar lowers household energy bills, cuts emissions, and strengthens local grid resilience."',
    keyTakeaways: [
      'Plan an outline before writing so every paragraph serves your thesis.',
      'Each body paragraph focuses on ONE main idea using the PEEL method.',
      'Transitions like "Furthermore" and "However" guide readers smoothly.'
    ],
    steps: [
      {
        id: 'ess-1',
        heading: 'The Hook & Thesis Statement',
        displayText:
          'Begin your introduction with an attention-grabbing hook—such as a vivid fact or question—narrow to context, and conclude with a crisp thesis statement summarizing your central argument.',
        voiceText:
          'Begin your introduction with an attention-grabbing hook, narrow to context, and conclude with a crisp thesis statement summarizing your central argument.',
        sentences: [
          { text: 'Begin your introduction with an attention-grabbing hook—such as a vivid fact or question—narrow to context, and conclude with a crisp thesis statement summarizing your central argument.', highlight: { phrase: 'thesis statement', kind: 'definition' } }
        ]
      },
      {
        id: 'ess-2',
        heading: 'Body Paragraphs with PEEL',
        displayText:
          'Build every body paragraph using PEEL: state your Point in a topic sentence, back it up with Evidence or examples, Explain why that evidence proves your point, and Link to the next idea.',
        voiceText:
          'Build every body paragraph using PEEL: state your Point, back it up with Evidence, Explain why it matters, and Link to the next idea.',
        sentences: [
          { text: 'Build every body paragraph using PEEL: state your Point in a topic sentence, back it up with Evidence or examples, Explain why that evidence proves your point, and Link to the next idea.', highlight: { phrase: 'Point in a topic sentence', kind: 'keyword' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'PEEL Paragraph Blueprint',
          nodes: [
            { title: 'P — Point', subtitle: 'Clear topic sentence' },
            { title: 'E — Evidence', subtitle: 'Fact, quote, or example' },
            { title: 'E — Explain & L — Link', subtitle: 'Connect back to thesis' }
          ]
        }
      },
      {
        id: 'ess-3',
        heading: 'Conclusion & Editing',
        displayText:
          'Restate your thesis in fresh words, synthesize your top takeaways without adding new claims, and end with a thoughtful takeaway. Always proofread once for clarity, active verbs, and punctuation.',
        voiceText:
          'Restate your thesis in fresh words, synthesize your top takeaways without adding new claims, and end with a thoughtful takeaway. Always proofread once for clarity.',
        sentences: [
          { text: 'Restate your thesis in fresh words, synthesize your top takeaways without adding new claims, and end with a thoughtful takeaway.', highlight: { phrase: 'without adding new claims', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'solar-system',
    title: 'The Solar System & Planets',
    subject: 'General Knowledge',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Our Solar System orbits the Sun and contains four rocky inner planets, four giant outer planets, dwarf planets like Pluto, moons, and asteroids.',
    aliases: ['planets', 'solar system', 'mercury venus earth mars', 'sun', 'space'],
    keywords: ['Sun', 'Terrestrial Planets', 'Gas Giants', 'Ice Giants', 'Asteroid Belt', 'Orbit'],
    prerequisites: [],
    relatedTopics: ['gravitation-orbits', 'world-geography'],
    formulas: ['Order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune'],
    examTips: [
      'Venus is the hottest planet (not Mercury!) due to its thick CO2 greenhouse atmosphere.',
      'Jupiter is the largest planet; Mars is known as the Red Planet due to iron oxide dust.'
    ],
    example:
      'Mnemonic to remember planet order from the Sun: "My Very Educated Mother Just Served Us Noodles."',
    keyTakeaways: [
      'The Sun holds over 99.8% of the Solar System’s entire mass.',
      'Inner rocky planets are Mercury, Venus, Earth, and Mars.',
      'Outer giant planets are Jupiter, Saturn, Uranus, and Neptune.'
    ],
    steps: [
      {
        id: 'sol-1',
        heading: 'The Sun & Inner Rocky Planets',
        displayText:
          'At the center shines the Sun, a medium-sized star whose gravity keeps eight planets in orbit. Nearest the Sun are four small rocky terrestrial planets: Mercury, Venus, Earth, and Mars.',
        voiceText:
          'At the center shines the Sun, a medium-sized star whose gravity keeps eight planets in orbit. Nearest the Sun are four small rocky terrestrial planets: Mercury, Venus, Earth, and Mars.',
        sentences: [
          { text: 'At the center shines the Sun, a medium-sized star whose gravity keeps eight planets in orbit.', highlight: { phrase: 'gravity keeps eight planets in orbit', kind: 'yellow' } },
          { text: 'Nearest the Sun are four small rocky terrestrial planets: Mercury, Venus, Earth, and Mars.', highlight: { phrase: 'Mercury, Venus, Earth, and Mars', kind: 'keyword' } }
        ],
        diagram: { type: 'scientific', title: 'Inner & Outer Solar System Orbits', variant: 'solar-system' }
      },
      {
        id: 'sol-2',
        heading: 'Asteroid Belt & Outer Giants',
        displayText:
          'Beyond Mars lies the Asteroid Belt, separating rocky worlds from the four giant outer planets: massive gas giants Jupiter and Saturn with iconic rings, followed by chilly ice giants Uranus and Neptune.',
        voiceText:
          'Beyond Mars lies the Asteroid Belt, separating rocky worlds from the four giant outer planets: gas giants Jupiter and Saturn, followed by ice giants Uranus and Neptune.',
        sentences: [
          { text: 'Beyond Mars lies the Asteroid Belt, separating rocky worlds from the four giant outer planets: massive gas giants Jupiter and Saturn with iconic rings, followed by chilly ice giants Uranus and Neptune.', highlight: { phrase: 'Jupiter and Saturn', kind: 'keyword' } }
        ]
      },
      {
        id: 'sol-3',
        heading: 'Amazing Planetary Records',
        displayText:
          'Venus holds the highest surface temperature because its dense carbon dioxide atmosphere traps heat. Meanwhile, Earth remains the only known world with liquid surface oceans and thriving life.',
        voiceText:
          'Venus holds the highest surface temperature because its dense carbon dioxide atmosphere traps heat. Meanwhile, Earth remains the only known world with liquid surface oceans and thriving life.',
        sentences: [
          { text: 'Venus holds the highest surface temperature because its dense carbon dioxide atmosphere traps heat.', highlight: { phrase: 'highest surface temperature', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'world-geography',
    title: 'World Geography: Continents & Oceans',
    subject: 'General Knowledge',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Earth’s surface is ~71% ocean and ~29% land divided into seven continents and five major oceans shaped by plate tectonics and latitude.',
    aliases: ['continents', 'oceans', 'geography', 'equator', 'pacific ocean', 'asia'],
    keywords: ['Seven Continents', 'Five Oceans', 'Equator', 'Prime Meridian', 'Pacific Ocean'],
    prerequisites: [],
    relatedTopics: ['solar-system', 'water-cycle', 'renewable-energy'],
    formulas: ['71% Water + 29% Land'],
    examTips: [
      'Asia is the largest continent by both area and population; Australia/Oceania is the smallest continent.',
      'The Pacific Ocean is Earth’s largest and deepest ocean, home to the Mariana Trench.'
    ],
    example:
      'The Equator (0° latitude) splits Earth into Northern and Southern Hemispheres, passing through South America, Africa, and Southeast Asia.',
    keyTakeaways: [
      'Seven continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia.',
      'Five oceans: Pacific, Atlantic, Indian, Southern, Arctic.',
      'Latitude lines measure north/south of the Equator; longitude runs east/west from Greenwich.'
    ],
    steps: [
      {
        id: 'geo-1',
        heading: 'The Seven Continents',
        displayText:
          'Land covers roughly 29% of Earth across seven continents. From largest to smallest area: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.',
        voiceText:
          'Land covers roughly 29 percent of Earth across seven continents. From largest to smallest area: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.',
        sentences: [
          { text: 'From largest to smallest area: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.', highlight: { phrase: 'Asia, Africa, North America', kind: 'keyword' } }
        ]
      },
      {
        id: 'geo-2',
        heading: 'The Five Oceans',
        displayText:
          'Five interconnected oceans hold nearly 97% of Earth’s water: the vast Pacific Ocean, Atlantic Ocean, Indian Ocean, Southern Ocean around Antarctica, and icy Arctic Ocean.',
        voiceText:
          'Five interconnected oceans hold nearly 97 percent of Earth water: Pacific, Atlantic, Indian, Southern, and Arctic Ocean.',
        sentences: [
          { text: 'Five interconnected oceans hold nearly 97% of Earth’s water: the vast Pacific Ocean, Atlantic Ocean, Indian Ocean, Southern Ocean around Antarctica, and icy Arctic Ocean.', highlight: { phrase: 'Pacific Ocean', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Key Geographic Reference Lines',
          headers: ['Line', 'Coordinate', 'Role'],
          rows: [
            ['Equator', '0° Latitude', 'Divides North & South Hemispheres'],
            ['Prime Meridian', '0° Longitude', 'Divides East & West Hemispheres'],
            ['Tropic of Cancer', '23.5° N', 'Northernmost direct overhead sun']
          ]
        }
      },
      {
        id: 'geo-3',
        heading: 'Latitude, Longitude & Climate',
        displayText:
          'Locations near the Equator receive direct sunlight year-round, producing tropical climates, while higher latitudes receive slanted rays and colder seasons.',
        voiceText:
          'Locations near the Equator receive direct sunlight year-round, producing tropical climates, while higher latitudes receive slanted rays and colder seasons.',
        sentences: [
          { text: 'Locations near the Equator receive direct sunlight year-round, producing tropical climates, while higher latitudes receive slanted rays and colder seasons.', highlight: { phrase: 'direct sunlight year-round', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'renewable-energy',
    title: 'Renewable Energy & Climate Action',
    subject: 'General Knowledge',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Renewable energy sources like solar, wind, hydro, and geothermal replenish naturally with far lower greenhouse gas emissions than fossil fuels.',
    aliases: ['renewable energy', 'solar', 'wind', 'climate change', 'greenhouse gas'],
    keywords: ['Solar PV', 'Wind Turbine', 'Hydropower', 'Fossil Fuels', 'Carbon Footprint'],
    prerequisites: ['ecosystems-food-chains'],
    relatedTopics: ['ecosystems-food-chains', 'ohms-law'],
    formulas: [],
    examTips: [
      'Non-renewable fossil fuels (coal, oil, natural gas) took millions of years to form and release CO2 when burned.',
      'Solar photovoltaic cells convert sunlight directly into DC electricity.'
    ],
    example:
      'Installing LED bulbs, public transit, and solar grids together dramatically reduces carbon dioxide emissions per household.',
    keyTakeaways: [
      'Renewables replenish continuously in human timescales.',
      'Switching to clean electricity cuts greenhouse gases that trap heat.',
      'Energy efficiency and battery storage help balance solar and wind variability.'
    ],
    steps: [
      {
        id: 'ren-1',
        heading: 'Renewable vs Non-Renewable',
        displayText:
          'Fossil fuels like coal, oil, and natural gas release ancient stored carbon as CO2 when burned, warming the planet. Renewable sources—sunlight, wind, flowing water, and geothermal heat—naturally replenish every day.',
        voiceText:
          'Fossil fuels like coal, oil, and natural gas release ancient stored carbon as C O 2 when burned, warming the planet. Renewable sources like sunlight, wind, water, and geothermal heat naturally replenish every day.',
        sentences: [
          { text: 'Fossil fuels like coal, oil, and natural gas release ancient stored carbon as CO2 when burned, warming the planet.', highlight: { phrase: 'CO2 when burned', kind: 'exam' } },
          { text: 'Renewable sources—sunlight, wind, flowing water, and geothermal heat—naturally replenish every day.', highlight: { phrase: 'naturally replenish', kind: 'keyword' } }
        ]
      },
      {
        id: 'ren-2',
        heading: 'Major Clean Technologies',
        displayText:
          'Solar panels convert photons directly into electricity, wind turbines spin generators from moving air, and hydroelectric dams capture falling water energy.',
        voiceText:
          'Solar panels convert photons directly into electricity, wind turbines spin generators from moving air, and hydroelectric dams capture falling water energy.',
        sentences: [
          { text: 'Solar panels convert photons directly into electricity, wind turbines spin generators from moving air, and hydroelectric dams capture falling water energy.', highlight: { phrase: 'photons directly into electricity', kind: 'yellow' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Clean Energy Sources',
          headers: ['Source', 'Energy Conversion', 'Key Advantage'],
          rows: [
            ['Solar PV', 'Sunlight -> Electricity', 'Scalable from rooftops to deserts'],
            ['Wind', 'Airflow -> Turbine -> Power', 'High output on coasts & plains'],
            ['Hydro', 'Falling Water -> Turbine', 'Reliable dispatchable power']
          ]
        }
      },
      {
        id: 'ren-3',
        heading: 'Storage & Everyday Action',
        displayText:
          'Pairing clean generation with grid batteries ensures steady electricity after sunset, while everyday habits—reducing waste, saving power, and planting trees—multiply positive climate action.',
        voiceText:
          'Pairing clean generation with grid batteries ensures steady electricity after sunset, while everyday habits multiply positive climate action.',
        sentences: [
          { text: 'Pairing clean generation with grid batteries ensures steady electricity after sunset, while everyday habits—reducing waste, saving power, and planting trees—multiply positive climate action.', highlight: { phrase: 'grid batteries', kind: 'note' } }
        ]
      }
    ]
  },

  {
    id: 'intro-machine-learning',
    title: 'Introduction to Machine Learning',
    subject: 'Artificial Intelligence',
    difficulty: 'Beginner',
    durationMinutes: 8,
    summary:
      'Machine Learning enables computers to learn patterns from data rather than following hardcoded rules, using Supervised, Unsupervised, and Reinforcement Learning.',
    aliases: ['machine learning', 'ml', 'supervised learning', 'ai basics', 'training data'],
    keywords: ['Training Data', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Overfitting'],
    prerequisites: ['variables-loops', 'probability-basics'],
    relatedTopics: ['neural-networks', 'prompt-responsible-ai'],
    formulas: ['Model = Data + Algorithm -> Learned Predictions'],
    examTips: [
      'Supervised learning trains on labeled input-output pairs (e.g. spam vs not-spam); Unsupervised finds patterns in unlabeled data.',
      'Always split data into Training and Testing sets to detect overfitting!'
    ],
    example:
      'Instead of coding 1,000 rules for handwritten digits, an ML model studies 60,000 labeled images and learns pixel patterns automatically.',
    keyTakeaways: [
      'Traditional programming writes explicit rules; ML discovers rules from examples.',
      'Three main paradigms: Supervised, Unsupervised, and Reinforcement Learning.',
      'High-quality, unbiased data is crucial for trustworthy predictions.'
    ],
    steps: [
      {
        id: 'ml-1',
        heading: 'Rules vs Learning from Data',
        displayText:
          'In traditional coding, programmers write exact step-by-step rules. In Machine Learning, we feed examples and an algorithm discovers statistical patterns to predict answers on brand-new inputs.',
        voiceText:
          'In traditional coding, programmers write exact step-by-step rules. In Machine Learning, we feed examples and an algorithm discovers statistical patterns to predict answers on brand-new inputs.',
        sentences: [
          { text: 'In traditional coding, programmers write exact step-by-step rules.', highlight: { phrase: 'exact step-by-step rules', kind: 'note' } },
          { text: 'In Machine Learning, we feed examples and an algorithm discovers statistical patterns to predict answers on brand-new inputs.', highlight: { phrase: 'discovers statistical patterns', kind: 'definition' } }
        ]
      },
      {
        id: 'ml-2',
        heading: 'Three Types of Machine Learning',
        displayText:
          'Supervised learning learns from labeled answers like house prices or exam scores. Unsupervised learning groups unlabeled customers into clusters, while Reinforcement learning learns by trial-and-error rewards like game-playing bots.',
        voiceText:
          'Supervised learning learns from labeled answers. Unsupervised learning groups unlabeled data into clusters, while Reinforcement learning learns by trial-and-error rewards.',
        sentences: [
          { text: 'Supervised learning learns from labeled answers like house prices or exam scores.', highlight: { phrase: 'labeled answers', kind: 'exam' } },
          { text: 'Unsupervised learning groups unlabeled customers into clusters, while Reinforcement learning learns by trial-and-error rewards like game-playing bots.', highlight: { phrase: 'trial-and-error rewards', kind: 'keyword' } }
        ],
        diagram: {
          type: 'mindmap',
          title: 'Machine Learning Paradigms',
          center: 'Machine Learning',
          branches: [
            { label: 'Supervised', detail: 'Labeled data -> Classify / Predict' },
            { label: 'Unsupervised', detail: 'Unlabeled -> Clusters & patterns' },
            { label: 'Reinforcement', detail: 'Actions + Rewards in environment' }
          ]
        }
      },
      {
        id: 'ml-3',
        heading: 'Training, Testing & Overfitting',
        displayText:
          'Never test a model only on examples it already memorized! If a model scores 99% on training data but fails new test data, it suffers from overfitting—like memorizing practice sheet answers without understanding the concept.',
        voiceText:
          'Never test a model only on examples it already memorized! If a model scores 99 percent on training data but fails new test data, it suffers from overfitting.',
        sentences: [
          { text: 'If a model scores 99% on training data but fails new test data, it suffers from overfitting—like memorizing practice sheet answers without understanding the concept.', highlight: { phrase: 'overfitting', kind: 'yellow' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Standard ML Workflow',
          nodes: [
            { title: '1. Collect & Clean Data', subtitle: 'Split into Train (80%) & Test (20%)' },
            { title: '2. Train Model', subtitle: 'Minimize prediction errors' },
            { title: '3. Evaluate on Test Set', subtitle: 'Verify generalization' }
          ]
        }
      }
    ]
  },

  {
    id: 'neural-networks',
    title: 'How Neural Networks Learn',
    subject: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'Artificial neural networks stack weighted layers of artificial neurons, measuring errors with a loss function and adjusting weights via backpropagation and gradient descent.',
    aliases: ['neural networks', 'deep learning', 'backpropagation', 'gradient descent', 'neurons'],
    keywords: ['Perceptron', 'Weights & Bias', 'Activation Function', 'Loss', 'Backpropagation'],
    prerequisites: ['intro-machine-learning', 'linear-equations'],
    relatedTopics: ['intro-machine-learning', 'prompt-responsible-ai'],
    formulas: ['y = activation(w*x + b)'],
    examTips: [
      'Activation functions (like ReLU or Sigmoid) introduce non-linearity so deep layers can learn complex shapes.',
      'Backpropagation calculates gradients backward from output error to update each weight.'
    ],
    example:
      'Think of tuning weights like adjusting dozens of radio dials slightly after hearing static until the music comes through crystal clear.',
    keyTakeaways: [
      'Neurons compute weighted sums plus bias followed by an activation function.',
      'Forward pass produces predictions; loss measures how wrong they were.',
      'Gradient descent nudges weights downhill toward lower loss.'
    ],
    steps: [
      {
        id: 'nn-1',
        heading: 'From Biological Brain to Artificial Neuron',
        displayText:
          'Inspired loosely by brain neurons, an artificial neuron multiplies each input by a learnable weight, adds a bias, and passes the sum through a non-linear activation function such as ReLU.',
        voiceText:
          'Inspired loosely by brain neurons, an artificial neuron multiplies each input by a learnable weight, adds a bias, and passes the sum through an activation function such as ReLU.',
        sentences: [
          { text: 'Inspired loosely by brain neurons, an artificial neuron multiplies each input by a learnable weight, adds a bias, and passes the sum through a non-linear activation function such as ReLU.', highlight: { phrase: 'learnable weight', kind: 'keyword' } }
        ]
      },
      {
        id: 'nn-2',
        heading: 'Layers & Deep Learning',
        displayText:
          'Stacking an Input Layer, multiple Hidden Layers, and an Output Layer forms a Deep Neural Network. Early layers detect simple edges or sounds, while deeper layers recognize faces, words, or meaning.',
        voiceText:
          'Stacking an Input Layer, multiple Hidden Layers, and an Output Layer forms a Deep Neural Network. Early layers detect simple edges, while deeper layers recognize faces or words.',
        sentences: [
          { text: 'Stacking an Input Layer, multiple Hidden Layers, and an Output Layer forms a Deep Neural Network.', highlight: { phrase: 'Hidden Layers', kind: 'definition' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Forward & Backward Training Loop',
          nodes: [
            { title: 'Forward Pass', subtitle: 'Inputs -> Hidden Layers -> Prediction' },
            { title: 'Loss Calculation', subtitle: 'Compare prediction vs truth' },
            { title: 'Backpropagation + Update', subtitle: 'Nudge weights via Gradient Descent' }
          ]
        }
      },
      {
        id: 'nn-3',
        heading: 'Loss & Backpropagation',
        displayText:
          'During training, a loss function measures error, and backpropagation assigns blame backward through the layers. Gradient descent then adjusts weights step-by-step to lower future errors.',
        voiceText:
          'During training, a loss function measures error, and backpropagation assigns blame backward through the layers. Gradient descent then adjusts weights step-by-step to lower future errors.',
        sentences: [
          { text: 'During training, a loss function measures error, and backpropagation assigns blame backward through the layers.', highlight: { phrase: 'backpropagation', kind: 'exam' } },
          { text: 'Gradient descent then adjusts weights step-by-step to lower future errors.', highlight: { phrase: 'Gradient descent', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'prompt-responsible-ai',
    title: 'Prompt Engineering & Responsible AI',
    subject: 'Artificial Intelligence',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Effective prompting gives AI clear context, constraints, and examples, while Responsible AI ensures fairness, privacy, accuracy verification, and human oversight.',
    aliases: ['prompt engineering', 'llm', 'ai safety', 'hallucination', 'responsible ai'],
    keywords: ['Context', 'Few-Shot Prompting', 'Hallucination', 'Bias', 'Privacy', 'Verification'],
    prerequisites: ['intro-machine-learning'],
    relatedTopics: ['intro-machine-learning', 'neural-networks'],
    formulas: ['Strong Prompt = Role + Task + Context + Format Constraints'],
    examTips: [
      'Large Language Models predict plausible next tokens—they can "hallucinate" confident-sounding falsehoods, so always verify key facts!',
      'Never paste private passwords, personal IDs, or sensitive data into untrusted online AI tools.'
    ],
    example:
      'Instead of "Help with physics", write: "Explain Newton’s 2nd law for a 9th-grade student with one cricket ball example and 2 practice questions."',
    keyTakeaways: [
      'Clear prompts specify audience, task, constraints, and examples.',
      'AI can reflect training biases or hallucinate citations—human review is essential.',
      'Use AI as a study partner to understand concepts, not to skip learning.'
    ],
    steps: [
      {
        id: 'pai-1',
        heading: 'Anatomy of a Clear Prompt',
        displayText:
          'Language models respond far more accurately when you give four ingredients: Role (who to act as), Task (what to produce), Context (grade level or background), and Format (bullets, table, or quiz).',
        voiceText:
          'Language models respond far more accurately when you give four ingredients: Role, Task, Context, and Format.',
        sentences: [
          { text: 'Language models respond far more accurately when you give four ingredients: Role (who to act as), Task (what to produce), Context (grade level or background), and Format (bullets, table, or quiz).', highlight: { phrase: 'Role, Task, Context, and Format', kind: 'formula' } }
        ]
      },
      {
        id: 'pai-2',
        heading: 'Spotting Hallucinations & Bias',
        displayText:
          'Because generative AI predicts likely words rather than querying a guaranteed truth table, it can occasionally invent fake dates or formulas—known as hallucinations. Always double-check facts against trusted textbooks.',
        voiceText:
          'Because generative AI predicts likely words rather than querying a guaranteed truth table, it can occasionally invent fake dates or formulas, known as hallucinations. Always double-check facts against trusted textbooks.',
        sentences: [
          { text: 'Because generative AI predicts likely words rather than querying a guaranteed truth table, it can occasionally invent fake dates or formulas—known as hallucinations.', highlight: { phrase: 'hallucinations', kind: 'exam' } },
          { text: 'Always double-check facts against trusted textbooks.', highlight: { phrase: 'double-check facts', kind: 'yellow' } }
        ]
      },
      {
        id: 'pai-3',
        heading: 'Privacy & Ethical Use',
        displayText:
          'Responsible AI protects user privacy, avoids harmful or unfair outputs, and keeps humans in charge of important decisions. Using local on-device models keeps your study chats private on your phone.',
        voiceText:
          'Responsible AI protects user privacy, avoids harmful or unfair outputs, and keeps humans in charge of important decisions. Using local on-device models keeps your study chats private on your phone.',
        sentences: [
          { text: 'Responsible AI protects user privacy, avoids harmful or unfair outputs, and keeps humans in charge of important decisions.', highlight: { phrase: 'keeps humans in charge', kind: 'note' } }
        ]
      }
    ]
  },

  {
    id: 'calculus-derivatives',
    title: 'Introduction to Derivatives',
    subject: 'Mathematics',
    difficulty: 'Advanced',
    durationMinutes: 8,
    summary:
      'A derivative measures the exact instantaneous rate of change (tangent slope) of a function at any single point using limits.',
    aliases: ['calculus', 'derivatives', 'rate of change', 'power rule'],
    keywords: ['Rate of Change', 'Tangent Line', 'Limit', 'Power Rule', 'dy/dx'],
    prerequisites: ['linear-equations', 'quadratic-equations'],
    relatedTopics: ['linear-equations', 'quadratic-equations'],
    formulas: ['d/dx(x^n) = n * x^(n-1)', "f'(x) = lim(h->0) (f(x+h)-f(x))/h"],
    examTips: [
      'The derivative of any constant is 0.',
      'Power rule: multiply by the exponent n, then subtract 1 from the exponent.'
    ],
    example:
      'For position s(t) = t^2, velocity is the derivative s\'(t) = 2t, so at t = 3s speed is 6 m/s.',
    keyTakeaways: [
      'Slope between two points gives average rate; shrinking gap h->0 gives instantaneous rate.',
      'Power rule quickly differentiates polynomials.',
      'Derivatives find maxima/minima where f\'(x) = 0.'
    ],
    steps: [
      {
        id: 'calc-1',
        heading: 'Instantaneous Rate of Change',
        displayText:
          'Average speed divides total distance by total time, whereas a car speedometer shows instantaneous speed right now. Calculus captures that exact instant by zooming in on a curve until it looks straight.',
        voiceText:
          'Average speed divides total distance by total time, whereas a speedometer shows instantaneous speed right now. Calculus captures that exact instant by zooming in on a curve until it looks straight.',
        sentences: [
          { text: 'Calculus captures that exact instant by zooming in on a curve until it looks straight.', highlight: { phrase: 'zooming in on a curve', kind: 'yellow' } }
        ]
      },
      {
        id: 'calc-2',
        heading: 'The Power Rule',
        displayText:
          'Using the Power Rule d/dx(x^n) = n × x^(n-1), the derivative of x^3 becomes 3x^2, and the derivative of any constant like 7 is zero because a flat line never changes.',
        voiceText:
          'Using the Power Rule, derivative of x to the n equals n times x to the n minus 1, so the derivative of x cubed becomes 3 x squared, and the derivative of any constant is zero.',
        sentences: [
          { text: 'Using the Power Rule d/dx(x^n) = n × x^(n-1), the derivative of x^3 becomes 3x^2, and the derivative of any constant like 7 is zero because a flat line never changes.', highlight: { phrase: 'd/dx(x^n) = n × x^(n-1)', kind: 'formula' } }
        ]
      },
      {
        id: 'calc-3',
        heading: 'Optimization & Summary',
        displayText:
          'At the peak or valley of a smooth curve, the tangent line lies completely flat with slope zero. Setting the derivative equal to zero lets engineers maximize profit or minimize material waste.',
        voiceText:
          'At the peak or valley of a smooth curve, the tangent line lies completely flat with slope zero. Setting the derivative equal to zero lets engineers optimize designs.',
        sentences: [
          { text: 'At the peak or valley of a smooth curve, the tangent line lies completely flat with slope zero.', highlight: { phrase: 'slope zero', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'algorithms-sorting',
    title: 'Searching & Sorting Algorithms',
    subject: 'Computer Science',
    difficulty: 'Advanced',
    durationMinutes: 8,
    summary:
      'Algorithms solve problems systematically; Binary Search halves sorted data in O(log n) while Merge Sort sorts lists efficiently in O(n log n).',
    aliases: ['binary search', 'sorting', 'algorithms', 'merge sort', 'bubble sort'],
    keywords: ['Algorithm', 'Linear Search', 'Binary Search', 'Bubble Sort', 'Merge Sort', 'O(log n)'],
    prerequisites: ['arrays-linked-lists', 'functions-recursion'],
    relatedTopics: ['arrays-linked-lists', 'functions-recursion'],
    formulas: ['Binary Search: O(log n)', 'Merge Sort: O(n log n)'],
    examTips: [
      'Binary Search ONLY works on ALREADY SORTED collections.',
      'Checking 1,000,000 sorted items takes at most ~20 comparisons with Binary Search!'
    ],
    example:
      'Opening a dictionary near the middle to decide whether your word comes before or after is real-life Binary Search.',
    keyTakeaways: [
      'Linear search checks one-by-one O(n); Binary search halves the search space O(log n).',
      'Divide-and-conquer Merge Sort outperforms simple O(n^2) sorts on large datasets.'
    ],
    steps: [
      {
        id: 'alg-1',
        heading: 'Linear vs Binary Search',
        displayText:
          'Linear search checks every element from start to finish, taking up to n steps. When a list is sorted, Binary Search inspects the middle element and discards half the list every single step.',
        voiceText:
          'Linear search checks every element from start to finish, taking up to n steps. When a list is sorted, Binary Search inspects the middle element and discards half the list every single step.',
        sentences: [
          { text: 'When a list is sorted, Binary Search inspects the middle element and discards half the list every single step.', highlight: { phrase: 'discards half the list', kind: 'exam' } }
        ]
      },
      {
        id: 'alg-2',
        heading: 'Sorting Strategies',
        displayText:
          'Bubble Sort repeatedly swaps adjacent out-of-order pairs in O(n^2) time—simple to learn, slow for huge lists. Merge Sort recursively splits the list into halves and merges sorted pieces in O(n log n) time.',
        voiceText:
          'Bubble Sort repeatedly swaps adjacent out-of-order pairs in O n squared time. Merge Sort recursively splits the list into halves and merges sorted pieces in O n log n time.',
        sentences: [
          { text: 'Merge Sort recursively splits the list into halves and merges sorted pieces in O(n log n) time.', highlight: { phrase: 'O(n log n) time', kind: 'formula' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Algorithm Speed Comparison',
          headers: ['Algorithm', 'Requirement', 'Worst-Case Time'],
          rows: [
            ['Linear Search', 'Any list', 'O(n)'],
            ['Binary Search', 'Sorted list', 'O(log n)'],
            ['Bubble Sort', 'Any list', 'O(n^2)'],
            ['Merge Sort', 'Any list', 'O(n log n)']
          ]
        }
      },
      {
        id: 'alg-3',
        heading: 'Why Big-O Matters',
        displayText:
          'As data grows from 100 items to 1 million items, an O(n^2) algorithm becomes millions of times slower than O(n log n). Choosing smart algorithms saves battery, server power, and waiting time.',
        voiceText:
          'As data grows from 100 items to 1 million items, an O n squared algorithm becomes millions of times slower than O n log n. Choosing smart algorithms saves battery and time.',
        sentences: [
          { text: 'Choosing smart algorithms saves battery, server power, and waiting time.', highlight: { phrase: 'saves battery, server power', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'thermodynamics-heat',
    title: 'Heat Transfer & Thermodynamics',
    subject: 'Physics',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Thermal energy moves by conduction, convection, and radiation while obeying the Laws of Thermodynamics on energy conservation and entropy.',
    aliases: ['thermodynamics', 'heat', 'conduction', 'convection', 'radiation', 'entropy'],
    keywords: ['Conduction', 'Convection', 'Radiation', 'Conservation of Energy', 'Entropy'],
    prerequisites: ['states-of-matter'],
    relatedTopics: ['states-of-matter', 'solar-system'],
    formulas: ['Q = m * c * deltaT', 'Delta U = Q - W'],
    examTips: [
      'Only Radiation can travel across the vacuum of space (no medium needed!).',
      'Heat always flows spontaneously from warmer objects to cooler objects.'
    ],
    example:
      'Boiling water in a metal pot shows all three: metal handle heats by Conduction, rising hot water swirls by Convection, and warm glow radiates heat.',
    keyTakeaways: [
      'Conduction passes heat via direct particle collisions in solids.',
      'Convection circulates warmer less-dense fluids upward.',
      'First Law states energy cannot be created or destroyed.'
    ],
    steps: [
      {
        id: 'th-1',
        heading: 'Three Modes of Heat Transfer',
        displayText:
          'Heat flows from hot to cold in three ways: Conduction transfers vibrations through solids, Convection circulates currents in liquids and gases, and Radiation travels as infrared waves even through empty space.',
        voiceText:
          'Heat flows from hot to cold in three ways: Conduction transfers vibrations through solids, Convection circulates currents in liquids and gases, and Radiation travels as infrared waves even through empty space.',
        sentences: [
          { text: 'Heat flows from hot to cold in three ways: Conduction transfers vibrations through solids, Convection circulates currents in liquids and gases, and Radiation travels as infrared waves even through empty space.', highlight: { phrase: 'Conduction, Convection, Radiation', kind: 'keyword' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Heat Transfer Modes',
          headers: ['Mode', 'Medium Needed?', 'Example'],
          rows: [
            ['Conduction', 'Solids (direct touch)', 'Metal spoon warming in soup'],
            ['Convection', 'Fluids (liquids/gases)', 'Sea breeze & boiling water'],
            ['Radiation', 'None (vacuum OK)', 'Sunlight warming Earth']
          ]
        }
      },
      {
        id: 'th-2',
        heading: 'Laws of Thermodynamics',
        displayText:
          'The First Law guarantees total energy is conserved: heat added equals internal energy rise plus work done. The Second Law introduces entropy, explaining why heat spreads out rather than spontaneously concentrating.',
        voiceText:
          'The First Law guarantees total energy is conserved. The Second Law introduces entropy, explaining why heat spreads out rather than spontaneously concentrating.',
        sentences: [
          { text: 'The First Law guarantees total energy is conserved: heat added equals internal energy rise plus work done.', highlight: { phrase: 'total energy is conserved', kind: 'formula' } },
          { text: 'The Second Law introduces entropy, explaining why heat spreads out rather than spontaneously concentrating.', highlight: { phrase: 'entropy', kind: 'definition' } }
        ]
      }
    ]
  },

  {
    id: 'periodic-trends',
    title: 'Chemical Reactions & Conservation of Mass',
    subject: 'Chemistry',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Chemical reactions rearrange atoms into new substances without creating or destroying mass, classified into synthesis, decomposition, replacement, and combustion.',
    aliases: ['chemical reactions', 'balancing equations', 'conservation of mass', 'combustion'],
    keywords: ['Reactants', 'Products', 'Conservation of Mass', 'Exothermic', 'Endothermic', 'Catalyst'],
    prerequisites: ['atomic-structure'],
    relatedTopics: ['atomic-structure', 'acids-bases-ph', 'chemical-bonding'],
    formulas: ['Total Mass of Reactants = Total Mass of Products'],
    examTips: [
      'Balance equations by changing COEFFICIENTS in front of formulas—never alter chemical subscripts!',
      'Exothermic reactions release heat (feel warm); endothermic reactions absorb heat (feel cool).'
    ],
    example:
      'Burning hydrogen 2H2 + O2 -> 2H2O preserves 4 hydrogen atoms and 2 oxygen atoms on both sides.',
    keyTakeaways: [
      'Matter is neither created nor destroyed in ordinary chemical reactions.',
      'Catalysts speed up reactions without being consumed.',
      'Visual clues of reaction include color change, gas bubbles, precipitate, or heat.'
    ],
    steps: [
      {
        id: 'cr-1',
        heading: 'Conservation of Mass',
        displayText:
          'Antoine Lavoisier showed that in any closed chemical reaction, total mass stays identical before and after. Atoms simply break old bonds and form new partnerships—every atom on the left must appear on the right.',
        voiceText:
          'Antoine Lavoisier showed that in any closed chemical reaction, total mass stays identical before and after. Atoms simply break old bonds and form new partnerships.',
        sentences: [
          { text: 'Antoine Lavoisier showed that in any closed chemical reaction, total mass stays identical before and after.', highlight: { phrase: 'total mass stays identical', kind: 'exam' } }
        ]
      },
      {
        id: 'cr-2',
        heading: 'Reaction Types & Energy',
        displayText:
          'Reactions combine reactants (Synthesis), break compounds apart (Decomposition), swap partners (Replacement), or react rapidly with oxygen (Combustion). Exothermic reactions release heat outward, whereas endothermic reactions absorb heat inward.',
        voiceText:
          'Reactions combine reactants, break compounds apart, swap partners, or react with oxygen. Exothermic reactions release heat outward, whereas endothermic reactions absorb heat inward.',
        sentences: [
          { text: 'Exothermic reactions release heat outward, whereas endothermic reactions absorb heat inward.', highlight: { phrase: 'Exothermic reactions release heat', kind: 'definition' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Common Chemical Reaction Types',
          headers: ['Type', 'Pattern', 'Example'],
          rows: [
            ['Synthesis', 'A + B -> AB', '2H2 + O2 -> 2H2O'],
            ['Decomposition', 'AB -> A + B', '2H2O2 -> 2H2O + O2'],
            ['Single Replacement', 'A + BC -> AC + B', 'Zn + 2HCl -> ZnCl2 + H2']
          ]
        }
      }
    ]
  },

  {
    id: 'cellular-respiration',
    title: 'Cellular Respiration & ATP',
    subject: 'Biology',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Cells harvest energy from glucose and oxygen during cellular respiration inside mitochondria to generate ~36-38 ATP molecules.',
    aliases: ['cellular respiration', 'atp', 'glycolysis', 'krebs cycle', 'aerobic'],
    keywords: ['ATP', 'Glycolysis', 'Krebs Cycle', 'Mitochondria', 'Aerobic', 'Fermentation'],
    prerequisites: ['photosynthesis', 'cell-structure'],
    relatedTopics: ['photosynthesis', 'cell-structure'],
    formulas: ['C6H12O6 + 6O2 -> 6CO2 + 6H2O + ATP Energy'],
    examTips: [
      'Notice Cellular Respiration is essentially the chemical reverse of Photosynthesis!',
      'Glycolysis occurs in the cytoplasm and works even without oxygen (anaerobic).'
    ],
    example:
      'During intense sprinting when oxygen runs short, muscle cells temporarily switch to anaerobic lactic acid fermentation for quick ATP.',
    keyTakeaways: [
      'Aerobic respiration uses oxygen inside mitochondria for maximum ATP yield.',
      'Anaerobic fermentation yields only 2 ATP per glucose but works without oxygen.',
      'ATP acts as the rechargeable energy currency of all cells.'
    ],
    steps: [
      {
        id: 'resp-1',
        heading: 'The Cell Energy Currency (ATP)',
        displayText:
          'Whether flexing a muscle or firing a nerve, cells cannot burn raw glucose directly—they spend ATP (Adenosine Triphosphate). Cellular respiration converts stored glucose energy into usable ATP.',
        voiceText:
          'Whether flexing a muscle or firing a nerve, cells spend A T P. Cellular respiration converts stored glucose energy into usable A T P.',
        sentences: [
          { text: 'Cellular respiration converts stored glucose energy into usable ATP.', highlight: { phrase: 'usable ATP', kind: 'keyword' } }
        ]
      },
      {
        id: 'resp-2',
        heading: 'Three Stages of Aerobic Respiration',
        displayText:
          'First, Glycolysis in the cytoplasm splits glucose into two pyruvate molecules. Next, the Krebs Cycle and Electron Transport Chain inside mitochondria use oxygen to release CO2, water, and abundant ATP.',
        voiceText:
          'First, Glycolysis in the cytoplasm splits glucose into pyruvate. Next, the Krebs Cycle and Electron Transport Chain inside mitochondria use oxygen to release C O 2, water, and abundant A T P.',
        sentences: [
          { text: 'First, Glycolysis in the cytoplasm splits glucose into two pyruvate molecules.', highlight: { phrase: 'Glycolysis in the cytoplasm', kind: 'exam' } },
          { text: 'Next, the Krebs Cycle and Electron Transport Chain inside mitochondria use oxygen to release CO2, water, and abundant ATP.', highlight: { phrase: 'Electron Transport Chain', kind: 'yellow' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Cellular Respiration Pathway',
          nodes: [
            { title: '1. Glycolysis (Cytoplasm)', subtitle: 'Glucose -> Pyruvate + 2 ATP' },
            { title: '2. Krebs Cycle (Mitochondria)', subtitle: 'Extracts electrons + releases CO2' },
            { title: '3. Electron Transport Chain', subtitle: 'Uses O2 -> ~32-34 ATP + H2O' }
          ]
        }
      }
    ]
  },

  {
    id: 'web-development-html-css',
    title: 'Web Fundamentals: HTML, CSS & JS',
    subject: 'Programming',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Modern websites combine semantic HTML for structure, CSS for responsive styling and dark mode, and JavaScript for dynamic interactivity.',
    aliases: ['html css js', 'web development', 'dom', 'responsive web'],
    keywords: ['Semantic HTML', 'CSS Flexbox/Grid', 'DOM', 'Accessibility', 'Responsive Design'],
    prerequisites: ['variables-loops'],
    relatedTopics: ['internet-http-dns', 'variables-loops'],
    formulas: ['HTML (Structure) + CSS (Presentation) + JS (Behavior)'],
    examTips: [
      'Use semantic tags like <header>, <main>, <nav>, and <button> instead of clickable <div> tags for built-in accessibility.',
      'Flexbox handles 1D rows/columns; CSS Grid handles 2D layouts.'
    ],
    example:
      'Think of building a house: HTML is the bricks and rooms, CSS is the paint and layout, and JavaScript is the electricity and smart switches.',
    keyTakeaways: [
      'HTML defines semantic meaning and document hierarchy.',
      'CSS styles responsive grids, typography, and light/dark themes.',
      'JavaScript connects user events to dynamic state updates in the DOM.'
    ],
    steps: [
      {
        id: 'web-1',
        heading: 'Three Layers of the Web',
        displayText:
          'Every webpage rests on three complementary standards: HTML provides semantic structure, CSS controls visual design and layout across phone to desktop screens, and JavaScript adds interactive behavior.',
        voiceText:
          'Every webpage rests on three complementary standards: H T M L provides semantic structure, C S S controls visual design, and JavaScript adds interactive behavior.',
        sentences: [
          { text: 'HTML provides semantic structure, CSS controls visual design and layout across phone to desktop screens, and JavaScript adds interactive behavior.', highlight: { phrase: 'HTML provides semantic structure', kind: 'keyword' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'The Web Trifecta',
          headers: ['Technology', 'Role', 'Core Example'],
          rows: [
            ['HTML', 'Content & Meaning', '<main>, <h1>, <button>'],
            ['CSS', 'Layout & Visual Style', 'display: grid; color-scheme: light dark;'],
            ['JavaScript', 'Logic & Events', 'button.addEventListener("click", ...)' ]
          ]
        }
      },
      {
        id: 'web-2',
        heading: 'Mobile-First Responsive Design',
        displayText:
          'Designing mobile-first starts with a clean single-column layout on 320px screens, uses relative units like rem and dvh, and scales gracefully to larger tablets without horizontal scrolling.',
        voiceText:
          'Designing mobile-first starts with a clean single-column layout on 320 pixel screens and scales gracefully without horizontal scrolling.',
        sentences: [
          { text: 'Designing mobile-first starts with a clean single-column layout on 320px screens, uses relative units like rem and dvh, and scales gracefully to larger tablets without horizontal scrolling.', highlight: { phrase: 'without horizontal scrolling', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'earth-rocks-minerals',
    title: 'Rock Cycle & Plate Tectonics',
    subject: 'Science',
    difficulty: 'Intermediate',
    durationMinutes: 6,
    summary:
      'Earth’s outer lithosphere moves in giant tectonic plates that build mountains and recycle igneous, sedimentary, and metamorphic rocks over millions of years.',
    aliases: ['rock cycle', 'plate tectonics', 'igneous', 'sedimentary', 'metamorphic'],
    keywords: ['Igneous', 'Sedimentary', 'Metamorphic', 'Tectonic Plates', 'Magma', 'Weathering'],
    prerequisites: [],
    relatedTopics: ['water-cycle', 'world-geography'],
    formulas: [],
    examTips: [
      'Fossils are found almost exclusively in SEDIMENTARY rocks because heat and pressure destroy them in igneous/metamorphic rock.',
      'Convergent boundaries collide to build mountains; divergent boundaries pull apart.'
    ],
    example:
      'Granite cools slowly underground (igneous), erodes into sand compacted into sandstone (sedimentary), and transforms under intense heat/pressure into quartzite (metamorphic).',
    keyTakeaways: [
      'Igneous rocks form from cooled magma or lava.',
      'Sedimentary rocks form from weathered layers pressed together.',
      'Metamorphic rocks transform via deep heat and pressure without melting.'
    ],
    steps: [
      {
        id: 'rock-1',
        heading: 'Three Families of Rock',
        displayText:
          'Geologists group rocks into three families based on origin: Igneous rocks crystallize from molten magma, Sedimentary rocks cement eroded grains in layers, and Metamorphic rocks transform under intense heat and pressure.',
        voiceText:
          'Geologists group rocks into three families: Igneous rocks crystallize from magma, Sedimentary rocks cement eroded grains in layers, and Metamorphic rocks transform under heat and pressure.',
        sentences: [
          { text: 'Igneous rocks crystallize from molten magma, Sedimentary rocks cement eroded grains in layers, and Metamorphic rocks transform under intense heat and pressure.', highlight: { phrase: 'Igneous, Sedimentary, Metamorphic', kind: 'keyword' } }
        ],
        diagram: {
          type: 'timeline',
          title: 'Continuous Rock Cycle',
          events: [
            { step: '1', title: 'Melting & Cooling', detail: 'Magma cools into Igneous rock' },
            { step: '2', title: 'Weathering & Cementing', detail: 'Sediments press into Sedimentary rock' },
            { step: '3', title: 'Heat & Pressure', detail: 'Transforms deeply into Metamorphic rock' }
          ]
        }
      },
      {
        id: 'rock-2',
        heading: 'Moving Tectonic Plates',
        displayText:
          'Earth’s rigid crust floats atop slowly convecting mantle rock in giant tectonic plates. Where plates collide, mountains like the Himalayas rise; where they slide or pull apart, earthquakes and volcanoes shape the surface.',
        voiceText:
          'Earth rigid crust floats atop slowly convecting mantle rock in giant tectonic plates. Where plates collide, mountains rise; where they slide or pull apart, earthquakes and volcanoes shape the surface.',
        sentences: [
          { text: 'Where plates collide, mountains like the Himalayas rise; where they slide or pull apart, earthquakes and volcanoes shape the surface.', highlight: { phrase: 'Where plates collide', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'indian-global-inventions',
    title: 'Landmark Scientific Inventions & Discoveries',
    subject: 'General Knowledge',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Great breakthroughs—from the zero numeral system and printing press to electricity, vaccines, and the World Wide Web—transformed human civilization.',
    aliases: ['inventions', 'discoveries', 'history of science', 'marie curie', 'tim berners lee'],
    keywords: ['Zero & Decimal', 'Printing Press', 'Penicillin', 'Electricity', 'World Wide Web'],
    prerequisites: [],
    relatedTopics: ['internet-http-dns', 'atomic-structure'],
    formulas: [],
    examTips: [
      'Tim Berners-Lee invented the World Wide Web (HTTP/HTML) in 1989 at CERN.',
      'Alexander Fleming discovered Penicillin, the first widely used antibiotic, in 1928.'
    ],
    example:
      'Think how just one open invention—Tim Berners-Lee giving the Web away royalty-free—enabled online education and apps like LearnMate AI!',
    keyTakeaways: [
      'Scientific progress builds cumulatively across cultures and centuries.',
      'Mathematics, medicine, energy, and communication breakthroughs transformed life expectancy and learning.'
    ],
    steps: [
      {
        id: 'inv-1',
        heading: 'Knowledge & Numerals',
        displayText:
          'Ancient Indian mathematicians formalized zero as a placeholder and number in the decimal system, unlocking modern algebra and computing. Centuries later, Gutenberg’s movable-type printing press spread books rapidly to everyday people.',
        voiceText:
          'Ancient Indian mathematicians formalized zero in the decimal system, unlocking algebra and computing. Later, Gutenberg printing press spread books rapidly.',
        sentences: [
          { text: 'Ancient Indian mathematicians formalized zero as a placeholder and number in the decimal system, unlocking modern algebra and computing.', highlight: { phrase: 'zero as a placeholder', kind: 'exam' } }
        ]
      },
      {
        id: 'inv-2',
        heading: 'Medicine, Physics & Modern Computing',
        displayText:
          'Marie Curie pioneered radioactivity research, Alexander Fleming discovered Penicillin antibiotics, and Tim Berners-Lee created the World Wide Web—each reshaping health and global knowledge.',
        voiceText:
          'Marie Curie pioneered radioactivity research, Alexander Fleming discovered Penicillin antibiotics, and Tim Berners-Lee created the World Wide Web.',
        sentences: [
          { text: 'Marie Curie pioneered radioactivity research, Alexander Fleming discovered Penicillin antibiotics, and Tim Berners-Lee created the World Wide Web—each reshaping health and global knowledge.', highlight: { phrase: 'Tim Berners-Lee created the World Wide Web', kind: 'keyword' } }
        ],
        diagram: {
          type: 'timeline',
          title: 'Milestones That Changed Learning',
          events: [
            { step: '~5th C', title: 'Zero & Place Value', detail: 'Aryabhata / Brahmagupta formalize base-10 arithmetic' },
            { step: '1440', title: 'Printing Press', detail: 'Affordable books expand global literacy' },
            { step: '1928', title: 'Penicillin', detail: 'Fleming launches modern antibiotics' },
            { step: '1989', title: 'World Wide Web', detail: 'Berners-Lee links global hypertext knowledge' }
          ]
        }
      }
    ]
  },

  {
    id: 'reading-comprehension-vocab',
    title: 'Reading Comprehension & Critical Thinking',
    subject: 'English',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Active reading combines identifying the main idea, spotting supporting evidence, inferring tone, and decoding unfamiliar vocabulary from context clues.',
    aliases: ['reading comprehension', 'context clues', 'main idea', 'inference'],
    keywords: ['Main Idea', 'Inference', 'Context Clues', 'Tone', 'Fact vs Opinion'],
    prerequisites: ['parts-of-speech'],
    relatedTopics: ['essay-writing', 'parts-of-speech'],
    formulas: ['Inference = Text Evidence + Background Reasoning'],
    examTips: [
      'Main idea answers "What is the whole passage mostly about?"—not just one small detail.',
      'Context clues like contrast words ("although", "unlike") often reveal opposite meanings of tough vocabulary.'
    ],
    example:
      'In "Unlike his gregarious sister who chatted with everyone, Leo preferred quiet corners", the word "unlike" tells you gregarious means outgoing and sociable.',
    keyTakeaways: [
      'Skim headings first, then read carefully to separate facts from opinions.',
      'Context clues let you deduce word meanings without stopping every sentence.',
      'Always anchor inferences directly to text evidence.'
    ],
    steps: [
      {
        id: 'rc-1',
        heading: 'Finding the Main Idea',
        displayText:
          'Every informational passage centers on one core message called the main idea, supported by facts, statistics, and examples. Watch the first and last sentences of paragraphs for strong main-idea clues.',
        voiceText:
          'Every informational passage centers on one core message called the main idea, supported by facts and examples.',
        sentences: [
          { text: 'Every informational passage centers on one core message called the main idea, supported by facts, statistics, and examples.', highlight: { phrase: 'main idea', kind: 'definition' } }
        ]
      },
      {
        id: 'rc-2',
        heading: 'Context Clues & Inference',
        displayText:
          'When you meet an unfamiliar word, inspect surrounding contrast or definition clues before reaching for a dictionary. Combining text evidence with logic also lets you infer unstated author conclusions.',
        voiceText:
          'When you meet an unfamiliar word, inspect surrounding contrast or definition clues. Combining text evidence with logic lets you infer unstated conclusions.',
        sentences: [
          { text: 'When you meet an unfamiliar word, inspect surrounding contrast or definition clues before reaching for a dictionary.', highlight: { phrase: 'contrast or definition clues', kind: 'yellow' } },
          { text: 'Combining text evidence with logic also lets you infer unstated author conclusions.', highlight: { phrase: 'text evidence with logic', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'acids-electromagnetism',
    title: 'Magnetism & Electromagnetism',
    subject: 'Physics',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Moving electric charges produce magnetic fields, and changing magnetic fields induce electric current—the twin principles behind motors and generators.',
    aliases: ['magnetism', 'electromagnet', 'faraday', 'motor', 'generator'],
    keywords: ['Magnetic Field', 'Electromagnet', 'Induction', 'Motor', 'Generator'],
    prerequisites: ['ohms-law'],
    relatedTopics: ['ohms-law', 'renewable-energy'],
    formulas: ['Motor: Electrical -> Mechanical', 'Generator: Mechanical -> Electrical'],
    examTips: [
      'Unlike permanent magnets, an electromagnet can be switched ON and OFF and its strength increases with more wire coils or higher current.',
      'Faraday’s Law states changing magnetic flux induces voltage.'
    ],
    example:
      'Wind turbines spin magnets inside copper coils to generate electricity (Generator), while electric fans turn electricity into spinning blades (Motor).',
    keyTakeaways: [
      'Opposite magnetic poles attract; like poles repel.',
      'Electric current through a coiled wire creates an electromagnet.',
      'Electromagnetic induction generates virtually all utility grid electricity.'
    ],
    steps: [
      {
        id: 'mag-1',
        heading: 'Magnetic Fields & Electromagnets',
        displayText:
          'Every magnet has a North and South pole surrounded by invisible magnetic field lines. Passing electric current through a copper coil wrapped around an iron core turns it into a controllable electromagnet.',
        voiceText:
          'Every magnet has a North and South pole. Passing electric current through a copper coil wrapped around an iron core turns it into a controllable electromagnet.',
        sentences: [
          { text: 'Passing electric current through a copper coil wrapped around an iron core turns it into a controllable electromagnet.', highlight: { phrase: 'controllable electromagnet', kind: 'keyword' } }
        ]
      },
      {
        id: 'mag-2',
        heading: 'Motors vs Generators',
        displayText:
          'Electric motors use electricity and magnets to produce spinning motion, whereas electric generators spin coils near magnets (Electromagnetic Induction) to produce electricity.',
        voiceText:
          'Electric motors use electricity and magnets to produce spinning motion, whereas electric generators spin coils near magnets to produce electricity.',
        sentences: [
          { text: 'Electric motors use electricity and magnets to produce spinning motion, whereas electric generators spin coils near magnets (Electromagnetic Induction) to produce electricity.', highlight: { phrase: 'Electromagnetic Induction', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Motor vs Generator',
          headers: ['Device', 'Input', 'Output'],
          rows: [
            ['Electric Motor', 'Electrical Energy', 'Mechanical Motion'],
            ['Electric Generator', 'Mechanical Motion', 'Electrical Energy']
          ]
        }
      }
    ]
  },

  {
    id: 'nutrition-immunity',
    title: 'Human Nutrition & Immune Defense',
    subject: 'Biology',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Balanced nutrition supplies macronutrients and micronutrients, while the immune system defends the body through barriers, white blood cells, and antibodies.',
    aliases: ['nutrition', 'vitamins', 'immune system', 'antibodies', 'vaccines'],
    keywords: ['Carbohydrates', 'Proteins', 'Vitamins', 'White Blood Cells', 'Antibodies'],
    prerequisites: ['cell-structure'],
    relatedTopics: ['human-digestive-system', 'cell-structure'],
    formulas: [],
    examTips: [
      'Proteins build and repair body tissues; carbohydrates supply quick energy.',
      'Vaccines safely train immune memory cells without causing severe illness.'
    ],
    example:
      'Vitamin C in citrus fruits helps collagen formation and supports immune cells, while iron in spinach builds oxygen-carrying hemoglobin.',
    keyTakeaways: [
      'Carbs, proteins, and healthy fats are macronutrients; vitamins and minerals are micronutrients.',
      'Innate immunity reacts fast; adaptive immunity creates specific antibodies and memory.'
    ],
    steps: [
      {
        id: 'nut-1',
        heading: 'Essential Nutrients',
        displayText:
          'A balanced meal fuels your body with carbohydrates for quick energy, proteins for muscle and enzyme repair, healthy fats for cell membranes, plus vitamins, minerals, fiber, and water.',
        voiceText:
          'A balanced meal fuels your body with carbohydrates for quick energy, proteins for repair, healthy fats, plus vitamins, minerals, fiber, and water.',
        sentences: [
          { text: 'A balanced meal fuels your body with carbohydrates for quick energy, proteins for muscle and enzyme repair, healthy fats for cell membranes, plus vitamins, minerals, fiber, and water.', highlight: { phrase: 'carbohydrates for quick energy', kind: 'keyword' } }
        ]
      },
      {
        id: 'nut-2',
        heading: 'Immune Guardians & Vaccines',
        displayText:
          'Skin and stomach acid block most germs first. If microbes slip inside, white blood cells engulf invaders and craft targeted antibodies, building long-term memory that vaccines also safely activate.',
        voiceText:
          'Skin and stomach acid block most germs first. White blood cells engulf invaders and craft targeted antibodies, building long-term memory that vaccines safely activate.',
        sentences: [
          { text: 'If microbes slip inside, white blood cells engulf invaders and craft targeted antibodies, building long-term memory that vaccines also safely activate.', highlight: { phrase: 'targeted antibodies', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'organic-carbon-chemistry',
    title: 'Carbon & Everyday Organic Chemistry',
    subject: 'Chemistry',
    difficulty: 'Advanced',
    durationMinutes: 7,
    summary:
      'Carbon forms four covalent bonds to build chains and rings underlying fuels, plastics, carbohydrates, proteins, and DNA.',
    aliases: ['organic chemistry', 'carbon', 'hydrocarbons', 'polymers', 'alkanes'],
    keywords: ['Tetravalence', 'Hydrocarbon', 'Alkane', 'Polymer', 'Functional Group'],
    prerequisites: ['chemical-bonding'],
    relatedTopics: ['chemical-bonding', 'dna-heredity'],
    formulas: ['Alkanes: CnH(2n+2)', 'Methane = CH4'],
    examTips: [
      'Carbon always makes 4 covalent bonds (tetravalence) and can catenate into long chains and rings.',
      'Polymers are giant molecules built by linking small repeating monomers.'
    ],
    example:
      'Natural gas Methane (CH4) has 1 carbon atom sharing electrons with 4 hydrogens; linking thousands of ethene monomers creates polyethylene.',
    keyTakeaways: [
      'Carbon versatility makes life and synthetic materials possible.',
      'Hydrocarbons contain strictly hydrogen and carbon atoms.',
      'Functional groups determine how organic molecules react.'
    ],
    steps: [
      {
        id: 'org-1',
        heading: 'Why Carbon is Unique',
        displayText:
          'With 4 valence electrons, carbon forms four strong covalent bonds and easily bonds to other carbon atoms in chains, branches, and rings—a superpower called catenation.',
        voiceText:
          'With 4 valence electrons, carbon forms four strong covalent bonds and easily bonds to other carbon atoms in chains, branches, and rings, a superpower called catenation.',
        sentences: [
          { text: 'With 4 valence electrons, carbon forms four strong covalent bonds and easily bonds to other carbon atoms in chains, branches, and rings—a superpower called catenation.', highlight: { phrase: 'catenation', kind: 'definition' } }
        ]
      },
      {
        id: 'org-2',
        heading: 'Hydrocarbons & Polymers',
        displayText:
          'Simple hydrocarbons like methane (CH4) follow CnH(2n+2) for saturated alkanes. Chaining thousands of small monomer units forms polymers like natural starch, proteins, and recyclable plastics.',
        voiceText:
          'Simple hydrocarbons like methane follow C n H 2 n plus 2 for alkanes. Chaining thousands of small monomer units forms polymers like starch and proteins.',
        sentences: [
          { text: 'Simple hydrocarbons like methane (CH4) follow CnH(2n+2) for saturated alkanes.', highlight: { phrase: 'CnH(2n+2)', kind: 'formula' } }
        ]
      }
    ]
  },

  {
    id: 'trigonometry-basics',
    title: 'Trigonometry: Sine, Cosine & Tangent',
    subject: 'Mathematics',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'Trigonometry links right-triangle angles and side ratios using SOH-CAH-TOA to measure heights, waves, and oscillations.',
    aliases: ['trigonometry', 'sin cos tan', 'sohcahtoa', 'angles'],
    keywords: ['Sine', 'Cosine', 'Tangent', 'SOH-CAH-TOA', 'Opposite', 'Adjacent'],
    prerequisites: ['pythagorean-theorem'],
    relatedTopics: ['pythagorean-theorem', 'calculus-derivatives'],
    formulas: ['sin(θ) = Opp/Hyp', 'cos(θ) = Adj/Hyp', 'tan(θ) = Opp/Adj', 'sin^2(θ) + cos^2(θ) = 1'],
    examTips: [
      'Memorize SOH-CAH-TOA and always label Opposite vs Adjacent relative to the chosen acute angle θ.',
      'sin(30°) = 0.5, cos(60°) = 0.5, and tan(45°) = 1.'
    ],
    example:
      'Standing 20 m from a tree looking up at 45°, tree height above eye level = 20 × tan(45°) = 20 × 1 = 20 m.',
    keyTakeaways: [
      'Trig ratios depend only on the angle in similar right triangles.',
      'SOH-CAH-TOA solves unknown heights and distances indirectly.',
      'Sine and cosine waves describe sound, light, and AC electricity.'
    ],
    steps: [
      {
        id: 'trig-1',
        heading: 'SOH-CAH-TOA Ratios',
        displayText:
          'For an acute angle θ in a right triangle, Sine = Opposite / Hypotenuse (SOH), Cosine = Adjacent / Hypotenuse (CAH), and Tangent = Opposite / Adjacent (TOA).',
        voiceText:
          'For an acute angle theta in a right triangle, Sine equals Opposite over Hypotenuse, Cosine equals Adjacent over Hypotenuse, and Tangent equals Opposite over Adjacent.',
        sentences: [
          { text: 'For an acute angle θ in a right triangle, Sine = Opposite / Hypotenuse (SOH), Cosine = Adjacent / Hypotenuse (CAH), and Tangent = Opposite / Adjacent (TOA).', highlight: { phrase: 'SOH-CAH-TOA', kind: 'formula' } }
        ]
      },
      {
        id: 'trig-2',
        heading: 'Key Standard Angles',
        displayText:
          'Knowing angles 0°, 30°, 45°, 60°, and 90° saves time in exams: sin(30°) = 1/2, cos(45°) = sqrt(2)/2, and tan(45°) = 1. Also notice sin^2(θ) + cos^2(θ) = 1 comes straight from Pythagoras!',
        voiceText:
          'Knowing standard angles saves time in exams: sine 30 equals one half, and tangent 45 equals 1.',
        sentences: [
          { text: 'Also notice sin^2(θ) + cos^2(θ) = 1 comes straight from Pythagoras!', highlight: { phrase: 'sin^2(θ) + cos^2(θ) = 1', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Quick Trig Table',
          headers: ['Angle', 'sin(θ)', 'cos(θ)', 'tan(θ)'],
          rows: [
            ['30°', '1/2', 'sqrt(3)/2', '1/sqrt(3)'],
            ['45°', 'sqrt(2)/2', 'sqrt(2)/2', '1'],
            ['60°', 'sqrt(3)/2', '1/2', 'sqrt(3)']
          ]
        }
      }
    ]
  },

  {
    id: 'git-software-engineering',
    title: 'Version Control & Clean Code Practices',
    subject: 'Programming',
    difficulty: 'Intermediate',
    durationMinutes: 6,
    summary:
      'Version control (Git) tracks code history safely with commits and branches, while clean code practices keep software readable and bug-resistant.',
    aliases: ['git', 'version control', 'clean code', 'commits', 'branching'],
    keywords: ['Commit', 'Branch', 'Merge', 'DRY Principle', 'Testing'],
    prerequisites: ['variables-loops', 'functions-recursion'],
    relatedTopics: ['web-development-html-css', 'oop-concepts'],
    formulas: [],
    examTips: [
      'Always develop new features on a branch before merging into main.',
      'DRY stands for "Don’t Repeat Yourself"—extract repeated logic into reusable functions.'
    ],
    example:
      'Think of Git commits like video game save checkpoints: if a new change breaks something, you can inspect what changed or revert cleanly.',
    keyTakeaways: [
      'Small, focused commits with clear messages make debugging painless.',
      'Automated tests catch regressions before users see them.',
      'Readable variable names matter far more than clever one-liners.'
    ],
    steps: [
      {
        id: 'git-1',
        heading: 'How Git Snapshots Work',
        displayText:
          'Git saves snapshots of your project called commits. Creating a separate branch lets you experiment safely without risking your working main branch until tests pass.',
        voiceText:
          'Git saves snapshots of your project called commits. Creating a separate branch lets you experiment safely without risking your working main branch.',
        sentences: [
          { text: 'Creating a separate branch lets you experiment safely without risking your working main branch until tests pass.', highlight: { phrase: 'separate branch', kind: 'keyword' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Safe Git Feature Workflow',
          nodes: [
            { title: '1. Create Branch', subtitle: 'git checkout -b feature-quiz' },
            { title: '2. Commit & Test', subtitle: 'Small focused commits + verify' },
            { title: '3. Review & Merge', subtitle: 'Combine cleanly into main' }
          ]
        }
      },
      {
        id: 'git-2',
        heading: 'Writing Clean, Maintainable Code',
        displayText:
          'Clean code uses descriptive names, short single-purpose functions, avoids duplicating logic (DRY), and handles missing inputs or errors gracefully.',
        voiceText:
          'Clean code uses descriptive names, short single-purpose functions, avoids duplicating logic, and handles missing inputs or errors gracefully.',
        sentences: [
          { text: 'Clean code uses descriptive names, short single-purpose functions, avoids duplicating logic (DRY), and handles missing inputs or errors gracefully.', highlight: { phrase: 'avoids duplicating logic (DRY)', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'cybersecurity-basics',
    title: 'Cybersecurity & Online Safety',
    subject: 'Computer Science',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Cybersecurity protects devices and accounts using strong unique passwords, multi-factor authentication, encryption, and phishing awareness.',
    aliases: ['cybersecurity', 'passwords', 'phishing', '2fa', 'encryption'],
    keywords: ['Encryption', 'Phishing', '2FA', 'Password Manager', 'Malware'],
    prerequisites: ['internet-http-dns'],
    relatedTopics: ['internet-http-dns', 'prompt-responsible-ai'],
    formulas: ['CIA Triad = Confidentiality + Integrity + Availability'],
    examTips: [
      'Never reuse the same password across important accounts; long passphrases beat short tricky symbols.',
      'Phishing tricks people via urgent fake links—always check the real domain name!'
    ],
    example:
      'A fake email reading "urgent-bank-verify.com" instead of your bank’s real domain is a classic phishing trap.',
    keyTakeaways: [
      'Enable Two-Factor Authentication (2FA) on email and key accounts.',
      'Keep software updated to patch known vulnerabilities.',
      'Store sensitive user data securely or locally instead of sharing needlessly.'
    ],
    steps: [
      {
        id: 'sec-1',
        heading: 'The CIA Triad & Threats',
        displayText:
          'Cybersecurity defends Confidentiality (privacy), Integrity (uncorrupted data), and Availability (reliable access). Common threats include phishing scams, malware, and credential stuffing from reused passwords.',
        voiceText:
          'Cybersecurity defends Confidentiality, Integrity, and Availability. Common threats include phishing scams, malware, and reused passwords.',
        sentences: [
          { text: 'Cybersecurity defends Confidentiality (privacy), Integrity (uncorrupted data), and Availability (reliable access).', highlight: { phrase: 'Confidentiality, Integrity, and Availability', kind: 'formula' } }
        ]
      },
      {
        id: 'sec-2',
        heading: 'Practical Daily Defenses',
        displayText:
          'Use unique long passphrases, enable Two-Factor Authentication, inspect sender URLs before clicking links, and prefer local-first or HTTPS-encrypted apps.',
        voiceText:
          'Use unique long passphrases, enable Two-Factor Authentication, inspect sender URLs before clicking links, and prefer encrypted apps.',
        sentences: [
          { text: 'Use unique long passphrases, enable Two-Factor Authentication, inspect sender URLs before clicking links, and prefer local-first or HTTPS-encrypted apps.', highlight: { phrase: 'Two-Factor Authentication', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'nlp-transformers-ai',
    title: 'Natural Language Processing & Transformers',
    subject: 'Artificial Intelligence',
    difficulty: 'Advanced',
    durationMinutes: 8,
    summary:
      'Modern AI language models tokenize text into subwords, embed meanings as vectors, and use self-attention inside Transformer layers to understand context.',
    aliases: ['nlp', 'transformers', 'attention', 'tokens', 'embeddings'],
    keywords: ['Tokenization', 'Embeddings', 'Self-Attention', 'Transformer', 'Context Window'],
    prerequisites: ['neural-networks', 'prompt-responsible-ai'],
    relatedTopics: ['neural-networks', 'prompt-responsible-ai'],
    formulas: ['Text -> Tokens -> Vector Embeddings -> Self-Attention -> Next Token'],
    examTips: [
      'A token is roughly 3/4 of an English word on average, not always a whole word.',
      'Self-attention lets every word directly weigh its relationship with every other word in the sentence in parallel!'
    ],
    example:
      'In "The trophy did not fit in the suitcase because it was too big", attention links "it" strongly to "trophy", whereas "too small" flips attention to "suitcase".',
    keyTakeaways: [
      'Tokenizers split text into common pieces before numerical processing.',
      'Word embeddings map similar meanings close together in vector space.',
      'Transformers replaced sequential slow processing with parallel self-attention.'
    ],
    steps: [
      {
        id: 'nlp-1',
        heading: 'Tokenization & Embeddings',
        displayText:
          'Computers cannot read raw letters directly—tokenizers slice sentences into subword tokens, and embeddings convert each token into a high-dimensional list of numbers capturing semantic meaning.',
        voiceText:
          'Tokenizers slice sentences into subword tokens, and embeddings convert each token into numbers capturing meaning.',
        sentences: [
          { text: 'tokenizers slice sentences into subword tokens, and embeddings convert each token into a high-dimensional list of numbers capturing semantic meaning.', highlight: { phrase: 'embeddings', kind: 'definition' } }
        ]
      },
      {
        id: 'nlp-2',
        heading: 'The Magic of Self-Attention',
        displayText:
          'In the 2017 Transformer architecture, Self-Attention lets each word look across the entire context window simultaneously to resolve pronouns, tone, and dependencies before predicting the next token.',
        voiceText:
          'In the Transformer architecture, Self-Attention lets each word look across the entire context window simultaneously to resolve pronouns and dependencies.',
        sentences: [
          { text: 'In the 2017 Transformer architecture, Self-Attention lets each word look across the entire context window simultaneously to resolve pronouns, tone, and dependencies before predicting the next token.', highlight: { phrase: 'Self-Attention', kind: 'exam' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Inside a Transformer LLM',
          nodes: [
            { title: '1. Tokenize', subtitle: '"Hello world" -> [15496, 995]' },
            { title: '2. Embed + Position', subtitle: 'Vectors encoding meaning & order' },
            { title: '3. Self-Attention Blocks', subtitle: 'Contextualize relationships -> Predict' }
          ]
        }
      }
    ]
  }
];
