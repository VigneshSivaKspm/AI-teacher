// Flagship lessons with 15 questions each (5 Easy, 5 Medium, 5 Hard) + Science/Biology/Physics/Chemistry banks

export const QUESTIONS_CORE = [
  // ================= PHOTOSYNTHESIS (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'ph-q1', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which green pigment inside plant leaves captures light energy for photosynthesis?',
    options: ['Hemoglobin', 'Chlorophyll', 'Melanin', 'Keratin'],
    answer: 'Chlorophyll',
    explanation: 'Chlorophyll absorbs blue and red sunlight inside chloroplasts to power photosynthesis.'
  },
  {
    id: 'ph-q2', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'What gas do plants release as a byproduct during photosynthesis?',
    options: ['Nitrogen', 'Carbon Monoxide', 'Oxygen', 'Methane'],
    answer: 'Oxygen',
    explanation: 'Plants split water molecules and release oxygen gas (O2) into the atmosphere.'
  },
  {
    id: 'ph-q3', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Easy', type: 'true_false',
    prompt: 'Photosynthesis converts light energy into chemical energy stored in glucose.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Light energy is transformed into chemical bonds inside glucose sugar (C6H12O6).'
  },
  {
    id: 'ph-q4', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Tiny pores on the underside of leaves that take in carbon dioxide are called _______.',
    answer: 'stomata', acceptableAnswers: ['stoma'],
    explanation: 'Stomata open and close via guard cells to exchange CO2 and O2 gases.'
  },
  {
    id: 'ph-q5', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which organelle inside plant cells is the site of photosynthesis?',
    options: ['Mitochondrion', 'Ribosome', 'Chloroplast', 'Golgi body'],
    answer: 'Chloroplast',
    explanation: 'Chloroplasts contain thylakoids and stroma where all photosynthesis reactions occur.'
  },
  {
    id: 'ph-q6', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'In the balanced photosynthesis equation, how many CO2 molecules react with 6 water molecules?',
    options: ['2', '4', '6', '12'],
    answer: '6',
    explanation: '6CO2 + 6H2O -> C6H12O6 + 6O2 requires 6 molecules of carbon dioxide.'
  },
  {
    id: 'ph-q7', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'Where inside the chloroplast does the Calvin cycle (light-independent stage) take place?',
    options: ['Stroma', 'Outer wall', 'Nucleolus', 'Vacuole'],
    answer: 'Stroma',
    explanation: 'Light reactions happen in thylakoid membranes, whereas the Calvin cycle happens in the fluid stroma.'
  },
  {
    id: 'ph-q8', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'true_false',
    prompt: 'The oxygen gas released during photosynthesis originates directly from carbon dioxide molecules.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Released O2 comes from splitting water (H2O) during light-dependent reactions, not from CO2.'
  },
  {
    id: 'ph-q9', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'The energy-storing sugar molecule produced by photosynthesis has the chemical formula _______.',
    answer: 'C6H12O6', acceptableAnswers: ['glucose'],
    explanation: 'Glucose (C6H12O6) is the primary six-carbon sugar synthesized in the Calvin cycle.'
  },
  {
    id: 'ph-q10', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Briefly explain why photosynthesis is essential for almost all food chains and Earth’s atmosphere.',
    answer: 'Photosynthesis produces organic glucose food at the base of food webs, releases breathable oxygen, and absorbs carbon dioxide.',
    keyPoints: ['Base of food chain / glucose', 'Releases oxygen', 'Absorbs CO2'],
    explanation: 'Plants are primary producers supplying energy to consumers and maintaining O2/CO2 atmospheric balance.'
  },
  {
    id: 'ph-q11', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which two energy-carrying molecules produced in light reactions power the Calvin cycle?',
    options: ['DNA and RNA', 'ATP and NADPH', 'Glucose and Starch', 'HCl and NaCl'],
    answer: 'ATP and NADPH',
    explanation: 'Light-dependent reactions convert ADP and NADP+ into ATP and NADPH to drive carbon fixation.'
  },
  {
    id: 'ph-q12', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which structure inside chloroplasts specifically houses chlorophyll molecules in stacked discs?',
    options: ['Thylakoid membranes', 'Cristae', 'Centrioles', 'Lysosomes'],
    answer: 'Thylakoid membranes',
    explanation: 'Thylakoids stack into grana and embed photosystems containing chlorophyll.'
  },
  {
    id: 'ph-q13', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Hard', type: 'true_false',
    prompt: 'Plants reflect green light most strongly, which is why leaves appear green to human eyes.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Chlorophyll absorbs red and blue wavelengths effectively and reflects green wavelengths.'
  },
  {
    id: 'ph-q14', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'Photolysis in thylakoids uses light energy to split _______ into oxygen, protons, and electrons.',
    answer: 'water', acceptableAnswers: ['h2o'],
    explanation: 'Splitting water (H2O) supplies replacement electrons for photosystem II and releases O2.'
  },
  {
    id: 'ph-q15', lessonId: 'photosynthesis', subject: 'Biology', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Compare the locations and main inputs/outputs of Light-Dependent Reactions and the Calvin Cycle.',
    answer: 'Light reactions occur in thylakoids using H2O + sunlight to output O2, ATP, and NADPH; the Calvin cycle occurs in the stroma using CO2 + ATP + NADPH to build glucose.',
    keyPoints: ['Thylakoids vs Stroma', 'H2O -> O2 + ATP/NADPH', 'CO2 -> Glucose'],
    explanation: 'Both stages work sequentially: light reactions charge energy carriers, and the Calvin cycle fixes carbon.'
  },

  // ================= NEWTON'S LAWS (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'nw-q1', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: "Which of Newton's laws is also known as the Law of Inertia?",
    options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
    answer: 'First Law',
    explanation: "Newton's First Law explains inertia—objects resist changes to their motion unless forced."
  },
  {
    id: 'nw-q2', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is the standard SI unit used to measure Force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    answer: 'Newton',
    explanation: '1 Newton (N) equals 1 kg·m/s^2.'
  },
  {
    id: 'nw-q3', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Easy', type: 'true_false',
    prompt: 'According to Newton’s Second Law, Force equals mass multiplied by acceleration (F = ma).',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'F = m × a quantifies how net force accelerates a mass.'
  },
  {
    id: 'nw-q4', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'The tendency of an object to resist changes in its state of rest or motion is called _______.',
    answer: 'inertia',
    explanation: 'Inertia increases directly with an object’s mass.'
  },
  {
    id: 'nw-q5', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'A rocket pushes exhaust gas downward, and the gas pushes the rocket upward. Which law is this?',
    options: ['First Law', 'Second Law', 'Third Law', 'Zeroth Law'],
    answer: 'Third Law',
    explanation: "Newton's Third Law states every action has an equal and opposite reaction."
  },
  {
    id: 'nw-q6', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'What net force is needed to accelerate a 4 kg box at 3 m/s^2?',
    options: ['1.33 N', '7 N', '12 N', '24 N'],
    answer: '12 N',
    explanation: 'Using F = m × a: 4 kg × 3 m/s^2 = 12 N.'
  },
  {
    id: 'nw-q7', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'If you push with 30 N on a 10 kg cart and friction is negligible, what is its acceleration?',
    options: ['0.33 m/s^2', '3 m/s^2', '20 m/s^2', '300 m/s^2'],
    answer: '3 m/s^2',
    explanation: 'a = F / m = 30 N / 10 kg = 3 m/s^2.'
  },
  {
    id: 'nw-q8', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Medium', type: 'true_false',
    prompt: 'A bowling ball has greater inertia than a tennis ball moving at the exact same speed.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Inertia depends strictly on mass, and a bowling ball has much more mass.'
  },
  {
    id: 'nw-q9', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'If the net force on an object is zero, its acceleration is _______ m/s^2.',
    answer: '0', acceptableAnswers: ['zero'],
    explanation: 'Zero net force means balanced forces, so velocity stays constant (a = 0).'
  },
  {
    id: 'nw-q10', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Why do passengers lurch forward when a fast-moving bus suddenly hits the brakes?',
    answer: 'Because of inertia (Newton’s 1st Law): the passengers’ bodies tend to keep moving forward at the bus’s original speed while the bus stops.',
    keyPoints: ['Inertia / 1st Law', 'Body continues forward motion'],
    explanation: 'Seatbelts apply the unbalanced backward force needed to slow passengers safely with the bus.'
  },
  {
    id: 'nw-q11', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why do action and reaction forces NOT cancel each other out to zero motion?',
    options: ['They are unequal', 'They act on two different objects', 'Gravity deletes one', 'Only solids obey the law'],
    answer: 'They act on two different objects',
    explanation: 'Forces only cancel when acting on the SAME object; action-reaction pairs act on separate interacting bodies.'
  },
  {
    id: 'nw-q12', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'A 20 N force pushes right and an 8 N friction force pulls left on a 6 kg sled. Find the acceleration.',
    options: ['2 m/s^2', '4.67 m/s^2', '3.33 m/s^2', '12 m/s^2'],
    answer: '2 m/s^2',
    explanation: 'Net force = 20 - 8 = 12 N. Acceleration a = 12 N / 6 kg = 2 m/s^2.'
  },
  {
    id: 'nw-q13', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Hard', type: 'true_false',
    prompt: 'If mass doubles while net force remains constant, acceleration also doubles.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Acceleration is inversely proportional to mass (a = F/m), so doubling mass halves acceleration.'
  },
  {
    id: 'nw-q14', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'When an insect hits a speeding bus windshield, the force exerted by the bug on the bus is _______ to the force of the bus on the bug.',
    answer: 'equal', acceptableAnswers: ['equal in magnitude'],
    explanation: 'By Newton’s 3rd Law the forces are equal; the bug suffers more acceleration solely because its mass is tiny!'
  },
  {
    id: 'nw-q15', lessonId: 'newtons-laws', subject: 'Physics', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Explain how a swimmer uses Newton’s Second and Third Laws together to speed up forward.',
    answer: 'The swimmer pushes water backward (action) and water pushes the swimmer forward with equal force (3rd Law); this net forward force produces forward acceleration proportional to F/m (2nd Law).',
    keyPoints: ['Backward push -> forward reaction (3rd Law)', 'Net force accelerates swimmer mass (2nd Law)'],
    explanation: 'Stronger backward pushes increase the reaction force and forward acceleration.'
  },

  // ================= PYTHAGOREAN THEOREM (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'py-q1', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'In a right triangle, what is the longest side opposite the 90° angle called?',
    options: ['Adjacent', 'Hypotenuse', 'Median', 'Chord'],
    answer: 'Hypotenuse',
    explanation: 'The hypotenuse always sits opposite the right angle and is the longest side.'
  },
  {
    id: 'py-q2', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'If the two legs of a right triangle are 3 and 4, what is the hypotenuse?',
    options: ['5', '6', '7', '12'],
    answer: '5',
    explanation: '3^2 + 4^2 = 9 + 16 = 25, and sqrt(25) = 5.'
  },
  {
    id: 'py-q3', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Easy', type: 'true_false',
    prompt: 'The Pythagorean theorem applies to every triangle, including equilateral triangles.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'a^2 + b^2 = c^2 applies strictly to right-angled triangles.'
  },
  {
    id: 'py-q4', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'For a right triangle with legs a, b and hypotenuse c: a^2 + b^2 = _______.',
    answer: 'c^2', acceptableAnswers: ['c2'],
    explanation: 'The sum of squares of the legs equals the square of the hypotenuse c^2.'
  },
  {
    id: 'py-q5', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which set of side lengths forms a classic Pythagorean triple?',
    options: ['2, 3, 4', '3, 4, 5', '4, 5, 6', '5, 6, 7'],
    answer: '3, 4, 5',
    explanation: '9 + 16 = 25 confirms (3, 4, 5) is a right triangle.'
  },
  {
    id: 'py-q6', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Medium', type: 'mcq',
    prompt: 'Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.',
    options: ['10 cm', '12 cm', '14 cm', '48 cm'],
    answer: '10 cm',
    explanation: '6^2 + 8^2 = 36 + 64 = 100 -> sqrt(100) = 10 cm.'
  },
  {
    id: 'py-q7', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Medium', type: 'mcq',
    prompt: 'A right triangle has hypotenuse 13 and one leg 5. What is the other leg?',
    options: ['8', '10', '12', '18'],
    answer: '12',
    explanation: 'b^2 = 13^2 - 5^2 = 169 - 25 = 144 -> b = 12.'
  },
  {
    id: 'py-q8', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Medium', type: 'true_false',
    prompt: 'Side lengths 8, 15, and 17 form a valid right-angled triangle.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: '8^2 + 15^2 = 64 + 225 = 289 = 17^2.'
  },
  {
    id: 'py-q9', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'A rectangle is 9 m wide and 12 m long. Its diagonal measures _______ meters.',
    answer: '15', acceptableAnswers: ['15 m'],
    explanation: '9^2 + 12^2 = 81 + 144 = 225 -> sqrt(225) = 15 m.'
  },
  {
    id: 'py-q10', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Explain how you would check whether a triangle with sides 7, 24, and 25 has a 90° angle.',
    answer: 'Check if 7^2 + 24^2 equals 25^2: 49 + 576 = 625 and 25^2 = 625, so by the converse of the Pythagorean theorem it has a 90° angle.',
    keyPoints: ['Square two shorter sides and add', 'Compare to longest side squared (625 = 625)'],
    explanation: 'The converse of the Pythagorean theorem verifies right angles numerically.'
  },
  {
    id: 'py-q11', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'What is the straight-line distance between points (1, 2) and (7, 10)?',
    options: ['8', '10', '12', '14'],
    answer: '10',
    explanation: 'dx = 6, dy = 8 -> distance = sqrt(6^2 + 8^2) = sqrt(100) = 10.'
  },
  {
    id: 'py-q12', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'A 10 m ladder leans against a wall with its base 6 m from the wall. How high up the wall does it reach?',
    options: ['4 m', '7 m', '8 m', '11.6 m'],
    answer: '8 m',
    explanation: 'h = sqrt(10^2 - 6^2) = sqrt(100 - 36) = sqrt(64) = 8 m.'
  },
  {
    id: 'py-q13', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Hard', type: 'true_false',
    prompt: 'If a^2 + b^2 < c^2 where c is the longest side, the triangle is obtuse.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'When c^2 exceeds a^2 + b^2, the angle opposite c opens wider than 90° (obtuse).'
  },
  {
    id: 'py-q14', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'The diagonal of a square of side 1 unit has exact length sqrt(_______).',
    answer: '2',
    explanation: '1^2 + 1^2 = 2 -> diagonal = sqrt(2).'
  },
  {
    id: 'py-q15', lessonId: 'pythagorean-theorem', subject: 'Mathematics', difficulty: 'Hard', type: 'short_answer',
    prompt: 'How is the 2D coordinate distance formula derived from the Pythagorean theorem?',
    answer: 'Connecting (x1, y1) and (x2, y2) forms a right triangle with horizontal leg |x2 - x1| and vertical leg |y2 - y1|, so the hypotenuse distance is sqrt((x2-x1)^2 + (y2-y1)^2).',
    keyPoints: ['Horizontal leg x2-x1', 'Vertical leg y2-y1', 'Hypotenuse square root sum'],
    explanation: 'The distance formula is simply Pythagoras on the coordinate plane.'
  },

  // ================= BINARY & LOGIC GATES (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'bn-q1', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'What are the only two digits used in the binary number system?',
    options: ['1 and 2', '0 and 1', '0 and 9', 'A and B'],
    answer: '0 and 1',
    explanation: 'Binary is base-2 and uses bits 0 and 1.'
  },
  {
    id: 'bn-q2', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'How many bits make up 1 Byte?',
    options: ['4 bits', '8 bits', '16 bits', '32 bits'],
    answer: '8 bits',
    explanation: '1 Byte = 8 bits (capable of storing 256 distinct values).'
  },
  {
    id: 'bn-q3', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'A NOT logic gate outputs the opposite of its single binary input.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'NOT inverts 1 to 0 and 0 to 1.'
  },
  {
    id: 'bn-q4', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'An _______ gate outputs 1 ONLY when both inputs are 1.',
    answer: 'AND',
    explanation: 'AND requires all inputs to be 1 to output 1.'
  },
  {
    id: 'bn-q5', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is decimal value of binary 101?',
    options: ['3', '5', '6', '7'],
    answer: '5',
    explanation: '(1×4) + (0×2) + (1×1) = 5.'
  },
  {
    id: 'bn-q6', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'Convert binary 1101 to decimal:',
    options: ['11', '12', '13', '15'],
    answer: '13',
    explanation: '8 + 4 + 0 + 1 = 13.'
  },
  {
    id: 'bn-q7', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'If Input A = 1 and Input B = 0, what does an OR gate output?',
    options: ['0', '1', '2', '-1'],
    answer: '1',
    explanation: 'An OR gate outputs 1 whenever at least one input is 1.'
  },
  {
    id: 'bn-q8', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Medium', type: 'true_false',
    prompt: 'Decimal 10 is written as 1010 in binary.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: '8 + 0 + 2 + 0 = 10.'
  },
  {
    id: 'bn-q9', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Convert decimal 15 into 4-bit binary: _______.',
    answer: '1111',
    explanation: '8 + 4 + 2 + 1 = 15.'
  },
  {
    id: 'bn-q10', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Why do electronic processors use binary (0 and 1) rather than base-10 voltage levels?',
    answer: 'Distinguishing two clear voltage states (ON/OFF) across millions of transistors is far more reliable and noise-resistant than measuring 10 separate voltage levels.',
    keyPoints: ['Noise resistance / reliability', 'Two clear voltage states (ON/OFF)'],
    explanation: 'Two-state switches prevent small electrical interference from corrupting data.'
  },
  {
    id: 'bn-q11', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'What is the maximum unsigned integer a single 8-bit Byte can store?',
    options: ['128', '255', '256', '512'],
    answer: '255',
    explanation: '2^8 - 1 = 255 (from 00000000 to 11111111, which is 256 values starting at 0).'
  },
  {
    id: 'bn-q12', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'What is the output of NOT(1 AND 0)?',
    options: ['0', '1', 'Undefined', '10'],
    answer: '1',
    explanation: '1 AND 0 = 0, and NOT(0) = 1 (a NAND operation).'
  },
  {
    id: 'bn-q13', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Hard', type: 'true_false',
    prompt: 'Adding a 0 to the right end of a binary number multiplies its value by 2.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Left-shifting binary digits by 1 place multiplies by the base (2), e.g., 101 (5) -> 1010 (10).'
  },
  {
    id: 'bn-q14', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'In binary addition, 1 + 1 equals _______ (two digits).',
    answer: '10',
    explanation: '1 + 1 = 2, which is written 10 in base-2 (0 with carry 1).'
  },
  {
    id: 'bn-q15', lessonId: 'binary-logic-gates', subject: 'Computer Science', difficulty: 'Hard', type: 'short_answer',
    prompt: 'How do simple AND, OR, and NOT gates allow a CPU to perform complex tasks like arithmetic?',
    answer: 'Combining gates forms circuits like half-adders and full-adders that sum binary bits and carry bits, and scaling millions of them executes instructions.',
    keyPoints: ['Combine into adders/circuits', 'Sum bits with carries'],
    explanation: 'All digital logic and arithmetic units are composed from simple Boolean gates.'
  },

  // ================= ATOMIC STRUCTURE (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'at-q1', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which subatomic particle carries a positive (+1) electrical charge?',
    options: ['Electron', 'Neutron', 'Proton', 'Photon'],
    answer: 'Proton',
    explanation: 'Protons carry +1 charge, electrons carry -1, and neutrons are neutral.'
  },
  {
    id: 'at-q2', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'Where are protons and neutrons located inside an atom?',
    options: ['Outer shell', 'Nucleus', 'Electron cloud', 'Cell wall'],
    answer: 'Nucleus',
    explanation: 'The dense central nucleus houses protons and neutrons.'
  },
  {
    id: 'at-q3', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Easy', type: 'true_false',
    prompt: 'Neutrons carry no net electrical charge.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Neutrons are electrically neutral (charge = 0).'
  },
  {
    id: 'at-q4', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'The number of protons in an atom’s nucleus is called its _______ number.',
    answer: 'atomic',
    explanation: 'Atomic number (Z) equals proton count and defines the element.'
  },
  {
    id: 'at-q5', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which negatively charged particle orbits around the atomic nucleus?',
    options: ['Proton', 'Neutron', 'Electron', 'Alpha particle'],
    answer: 'Electron',
    explanation: 'Electrons occupy energy shells surrounding the nucleus.'
  },
  {
    id: 'at-q6', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'An electrically neutral oxygen atom has 8 protons. How many electrons does it have?',
    options: ['4', '6', '8', '16'],
    answer: '8',
    explanation: 'Neutral atoms balance positive protons with an equal number of negative electrons.'
  },
  {
    id: 'at-q7', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'Carbon-14 has atomic number 6 and mass number 14. How many neutrons does it contain?',
    options: ['6', '8', '14', '20'],
    answer: '8',
    explanation: 'Neutrons = Mass Number - Protons = 14 - 6 = 8.'
  },
  {
    id: 'at-q8', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Medium', type: 'true_false',
    prompt: 'The maximum number of electrons the first innermost energy shell can hold is 8.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Shell 1 holds at most 2 electrons (2×1^2 = 2); shell 2 holds up to 8.'
  },
  {
    id: 'at-q9', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Electrons in the outermost shell of an atom are called _______ electrons.',
    answer: 'valence',
    explanation: 'Valence electrons participate in chemical bonding.'
  },
  {
    id: 'at-q10', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Explain the difference between Carbon-12 and Carbon-14.',
    answer: 'Both have 6 protons (same element, Carbon), but Carbon-12 has 6 neutrons while Carbon-14 has 8 neutrons, making them isotopes.',
    keyPoints: ['Same protons (6)', 'Different neutrons (6 vs 8)', 'Isotopes'],
    explanation: 'Isotopes share atomic number and chemical behavior but differ in mass.'
  },
  {
    id: 'at-q11', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'Elements in the same vertical column (Group) of the Periodic Table share the same number of:',
    options: ['Neutrons', 'Electron shells', 'Valence electrons', 'Mass number'],
    answer: 'Valence electrons',
    explanation: 'Main-group elements in the same group share valence electron counts and chemical reactivity.'
  },
  {
    id: 'at-q12', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'What is the electron shell configuration for Sodium (Atomic Number 11)?',
    options: ['2, 9', '2, 8, 1', '2, 7, 2', '8, 3'],
    answer: '2, 8, 1',
    explanation: '2 in shell 1, 8 in shell 2, and 1 valence electron in shell 3.'
  },
  {
    id: 'at-q13', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Hard', type: 'true_false',
    prompt: 'Horizontal rows in the Periodic Table are called Periods and correspond to the number of occupied electron shells.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Period 1 has 1 shell, Period 2 has 2 shells, Period 3 has 3 shells, etc.'
  },
  {
    id: 'at-q14', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'Using 2n^2, the third electron shell (n = 3) can hold a maximum of _______ electrons.',
    answer: '18',
    explanation: '2 × 3^2 = 2 × 9 = 18 electrons.'
  },
  {
    id: 'at-q15', lessonId: 'atomic-structure', subject: 'Chemistry', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Why are Noble Gases (Group 18) chemically unreactive compared to Alkali Metals (Group 1)?',
    answer: 'Noble gases already possess a full valence shell so they have no need to gain, lose, or share electrons, whereas Alkali Metals readily lose 1 valence electron.',
    keyPoints: ['Full outer/valence shell', 'Group 1 easily loses 1 electron'],
    explanation: 'Atomic stability drives chemical reactivity across periodic groups.'
  },

  // ================= INTRO TO MACHINE LEARNING (15 questions: 5 Easy, 5 Medium, 5 Hard) =================
  {
    id: 'ml-q1', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'How does Machine Learning differ from traditional rule-based programming?',
    options: ['It uses no data', 'It learns patterns directly from examples', 'It never runs on computers', 'It forbids math'],
    answer: 'It learns patterns directly from examples',
    explanation: 'ML algorithms infer rules/models from training data rather than relying on manually coded if/else rules.'
  },
  {
    id: 'ml-q2', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which type of ML learns using labeled input-output examples?',
    options: ['Supervised Learning', 'Unsupervised Learning', 'Random Guessing', 'Manual Coding'],
    answer: 'Supervised Learning',
    explanation: 'Supervised learning trains on labeled pairs (input X with known target label Y).'
  },
  {
    id: 'ml-q3', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'true_false',
    prompt: 'Unsupervised learning discovers clusters or hidden patterns in unlabeled data.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Unsupervised algorithms organize data without pre-provided answer labels.'
  },
  {
    id: 'ml-q4', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Learning through trial-and-error actions and rewards in an environment is called _______ learning.',
    answer: 'reinforcement',
    explanation: 'Reinforcement learning optimizes cumulative rewards over time.'
  },
  {
    id: 'ml-q5', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Easy', type: 'mcq',
    prompt: 'Predicting whether an email is "Spam" or "Not Spam" from labeled past emails is an example of:',
    options: ['Supervised Classification', 'Clustering', 'Reinforcement Control', 'Hardware Routing'],
    answer: 'Supervised Classification',
    explanation: 'Binary classification predicts discrete category labels learned from labeled examples.'
  },
  {
    id: 'ml-q6', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'mcq',
    prompt: 'What problem occurs when a model memorizes training data noise and performs poorly on new unseen data?',
    options: ['Underfitting', 'Overfitting', 'Tokenizing', 'Normalizing'],
    answer: 'Overfitting',
    explanation: 'Overfitting hurts generalization to unseen test examples.'
  },
  {
    id: 'ml-q7', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'mcq',
    prompt: 'Why do ML engineers split datasets into Training and Testing subsets?',
    options: ['To delete half the data', 'To evaluate generalization on unseen data', 'To make files smaller', 'To slow down training'],
    answer: 'To evaluate generalization on unseen data',
    explanation: 'Testing on held-out data honestly checks whether the model learned general patterns.'
  },
  {
    id: 'ml-q8', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'true_false',
    prompt: 'Biased or low-quality training data can cause an AI model to make unfair predictions.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Garbage in, garbage out: models reflect biases present in training datasets.'
  },
  {
    id: 'ml-q9', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Predicting a continuous numerical value (like house price) in supervised learning is called _______.',
    answer: 'regression',
    explanation: 'Classification predicts categories; regression predicts continuous numeric values.'
  },
  {
    id: 'ml-q10', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Medium', type: 'short_answer',
    prompt: 'Give one real-life analogy explaining Overfitting in simple words.',
    answer: 'Overfitting is like memorizing exact answers from a practice worksheet without understanding the method, so you fail when exam questions use new numbers.',
    keyPoints: ['Memorizing training set', 'Fails on unseen test questions'],
    explanation: 'Good learning generalizes underlying concepts rather than memorizing surface details.'
  },
  {
    id: 'ml-q11', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which ML task best fits grouping 50,000 unlabeled shoppers by purchasing habits?',
    options: ['K-Means Clustering (Unsupervised)', 'Linear Regression', 'Binary Classification', 'Reinforcement Reward'],
    answer: 'K-Means Clustering (Unsupervised)',
    explanation: 'Customer segmentation with no predefined labels is a classic unsupervised clustering task.'
  },
  {
    id: 'ml-q12', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'mcq',
    prompt: 'If a model has both high training error and high test error, it is likely suffering from:',
    options: ['Overfitting', 'Underfitting', 'Data leakage', 'Perfect fit'],
    answer: 'Underfitting',
    explanation: 'Underfitting means the model is too simple to capture patterns even in training data.'
  },
  {
    id: 'ml-q13', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'true_false',
    prompt: 'Leaking test-set labels into training features makes test accuracy look artificially high.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Data leakage invalidates evaluation because the model sees target answers during training.'
  },
  {
    id: 'ml-q14', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'In an 80/20 split on 1,000 samples, _______ samples are reserved for testing.',
    answer: '200',
    explanation: '20% of 1,000 equals 200 held-out test samples.'
  },
  {
    id: 'ml-q15', lessonId: 'intro-machine-learning', subject: 'Artificial Intelligence', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Contrast Supervised, Unsupervised, and Reinforcement Learning with one concrete example each.',
    answer: 'Supervised uses labeled data (spam detection); Unsupervised finds patterns without labels (customer grouping); Reinforcement learns via rewards/penalties (game-playing AI).',
    keyPoints: ['Supervised: labeled', 'Unsupervised: unlabeled clusters', 'Reinforcement: rewards'],
    explanation: 'Selecting the right paradigm depends on whether labels or interactive feedback exist.'
  }
];
