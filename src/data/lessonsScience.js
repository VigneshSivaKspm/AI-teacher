// Biology (4), Physics (4), Chemistry (3), Science (3) = 14 rich lessons

export const SCIENCE_LESSONS = [
  {
    id: 'photosynthesis',
    title: 'Photosynthesis',
    subject: 'Biology',
    difficulty: 'Beginner',
    durationMinutes: 8,
    summary:
      'Photosynthesis is the process by which green plants, algae, and certain bacteria convert light energy into chemical energy stored in glucose while releasing oxygen.',
    aliases: ['explain photosynthesis', 'plant food', 'chlorophyll', 'light reaction', 'calvin cycle'],
    keywords: ['Chlorophyll', 'Chloroplast', 'Sunlight', 'Carbon Dioxide', 'Glucose', 'Oxygen', 'Stomata'],
    prerequisites: [],
    relatedTopics: ['cell-structure', 'ecosystems-food-chains', 'water-cycle'],
    formulas: ['6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2'],
    examTips: [
      'Always write chlorophyll and sunlight above/below the arrow in the balanced equation.',
      'Remember that oxygen gas (O2) released comes from splitting water (H2O), not CO2.',
      'Light-dependent reactions happen in thylakoids; the Calvin cycle happens in the stroma.'
    ],
    example:
      'Think of a green leaf like a solar-powered kitchen: roots deliver water, leaf pores (stomata) take in carbon dioxide from air, and chlorophyll captures sunlight to bake glucose sugar.',
    keyTakeaways: [
      'Occurs inside chloroplasts containing green chlorophyll pigment.',
      'Uses carbon dioxide, water, and sunlight as inputs.',
      'Produces glucose (C6H12O6) for energy and releases oxygen (O2).'
    ],
    steps: [
      {
        id: 'photo-step-1',
        heading: 'Introduction',
        displayText:
          'Photosynthesis is the life-sustaining process by which green plants make their own food using sunlight. Literally meaning "putting together with light", it converts solar energy into stored chemical energy inside plant cells.',
        voiceText:
          'Welcome to Photosynthesis. Photosynthesis is the life-sustaining process by which green plants make their own food using sunlight. Literally meaning putting together with light, it converts solar energy into stored chemical energy inside plant cells.',
        sentences: [
          {
            text: 'Photosynthesis is the life-sustaining process by which green plants make their own food using sunlight.',
            highlight: { phrase: 'make their own food using sunlight', kind: 'yellow' }
          },
          {
            text: 'Literally meaning "putting together with light", it converts solar energy into stored chemical energy inside plant cells.',
            highlight: { phrase: 'solar energy into stored chemical energy', kind: 'definition' }
          }
        ],
        diagram: {
          type: 'scientific',
          title: 'Leaf Solar Kitchen Overview',
          variant: 'photosynthesis'
        }
      },
      {
        id: 'photo-step-2',
        heading: 'Required Elements',
        displayText:
          'Four essential ingredients power photosynthesis: sunlight, chlorophyll, water, and carbon dioxide. Roots absorb water from soil, tiny leaf pores called stomata pull in carbon dioxide from air, and chlorophyll inside chloroplasts traps light.',
        voiceText:
          'Four essential ingredients power photosynthesis: sunlight, chlorophyll, water, and carbon dioxide. Roots absorb water from soil, tiny leaf pores called stomata pull in carbon dioxide from air, and chlorophyll inside chloroplasts traps light.',
        sentences: [
          {
            text: 'Four essential ingredients power photosynthesis: sunlight, chlorophyll, water, and carbon dioxide.',
            highlight: { phrase: 'sunlight, chlorophyll, water, and carbon dioxide', kind: 'keyword' }
          },
          {
            text: 'Roots absorb water from soil, tiny leaf pores called stomata pull in carbon dioxide from air, and chlorophyll inside chloroplasts traps light.',
            highlight: { phrase: 'stomata', kind: 'definition' }
          }
        ],
        diagram: {
          type: 'mindmap',
          title: '4 Essential Inputs of Photosynthesis',
          center: 'Photosynthesis',
          branches: [
            { label: 'Sunlight', detail: 'Captured by chlorophyll' },
            { label: 'Water (H2O)', detail: 'Absorbed by roots' },
            { label: 'CO2 Gas', detail: 'Enters via stomata' },
            { label: 'Chloroplasts', detail: 'Green organelle factory' }
          ]
        }
      },
      {
        id: 'photo-step-3',
        heading: 'Process',
        displayText:
          'Photosynthesis runs in two coordinated stages inside the chloroplast. First, light-dependent reactions in the thylakoid membranes use sunlight to split water into oxygen gas and energy carriers ATP and NADPH. Second, the Calvin cycle in the stroma uses those carriers to convert carbon dioxide into glucose.',
        voiceText:
          'Photosynthesis runs in two coordinated stages inside the chloroplast. First, light-dependent reactions in the thylakoid membranes use sunlight to split water into oxygen gas and energy carriers ATP and NADPH. Second, the Calvin cycle in the stroma uses those carriers to convert carbon dioxide into glucose.',
        sentences: [
          {
            text: 'Photosynthesis runs in two coordinated stages inside the chloroplast.',
            highlight: { phrase: 'two coordinated stages', kind: 'note' }
          },
          {
            text: 'First, light-dependent reactions in the thylakoid membranes use sunlight to split water into oxygen gas and energy carriers ATP and NADPH.',
            highlight: { phrase: 'split water into oxygen gas', kind: 'exam' }
          },
          {
            text: 'Second, the Calvin cycle in the stroma uses those carriers to convert carbon dioxide into glucose.',
            highlight: { phrase: 'Calvin cycle in the stroma', kind: 'keyword' }
          }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Two-Stage Photosynthesis Flow',
          nodes: [
            { title: '1. Light Capture', subtitle: 'Chlorophyll absorbs photons in thylakoids' },
            { title: '2. Water Splitting', subtitle: 'H2O splits -> O2 released + ATP/NADPH' },
            { title: '3. Calvin Cycle', subtitle: 'Stroma fixes CO2 into Glucose sugar' }
          ]
        }
      },
      {
        id: 'photo-step-4',
        heading: 'Chemical Equation',
        displayText:
          'The balanced chemical equation is: 6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2. Six molecules of carbon dioxide react with six molecules of water to produce one molecule of glucose and six molecules of oxygen.',
        voiceText:
          'The balanced chemical equation is 6 C O 2 plus 6 H 2 O plus light energy produces C 6 H 12 O 6 plus 6 O 2. Six molecules of carbon dioxide react with six molecules of water to produce one molecule of glucose and six molecules of oxygen.',
        sentences: [
          {
            text: 'The balanced chemical equation is: 6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2.',
            highlight: { phrase: '6CO2 + 6H2O + Light Energy -> C6H12O6 + 6O2', kind: 'formula' }
          },
          {
            text: 'Six molecules of carbon dioxide react with six molecules of water to produce one molecule of glucose and six molecules of oxygen.',
            highlight: { phrase: 'one molecule of glucose', kind: 'yellow' }
          }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Reactants vs Products Balance',
          headers: ['Side', 'Molecules', 'Role'],
          rows: [
            ['Reactants (In)', '6 CO2 + 6 H2O + Light', 'Raw materials & solar energy'],
            ['Products (Out)', '1 Glucose (C6H12O6) + 6 O2', 'Stored food & breathable oxygen']
          ]
        }
      },
      {
        id: 'photo-step-5',
        heading: 'Importance',
        displayText:
          'Without photosynthesis, complex life on Earth could not survive. It forms the base of almost every food chain by feeding herbivores and carnivores alike, maintains atmospheric oxygen levels, and removes excess carbon dioxide to help regulate Earth’s climate.',
        voiceText:
          'Without photosynthesis, complex life on Earth could not survive. It forms the base of almost every food chain by feeding herbivores and carnivores alike, maintains atmospheric oxygen levels, and removes excess carbon dioxide to help regulate Earth climate.',
        sentences: [
          {
            text: 'Without photosynthesis, complex life on Earth could not survive.',
            highlight: { phrase: 'complex life on Earth', kind: 'note' }
          },
          {
            text: 'It forms the base of almost every food chain by feeding herbivores and carnivores alike, maintains atmospheric oxygen levels, and removes excess carbon dioxide to help regulate Earth’s climate.',
            highlight: { phrase: 'base of almost every food chain', kind: 'yellow' }
          }
        ]
      },
      {
        id: 'photo-step-6',
        heading: 'Summary',
        displayText:
          'In summary, photosynthesis happens inside leaf chloroplasts where chlorophyll turns sunlight, water, and carbon dioxide into glucose food and oxygen gas. Remember the two stages—Light Reactions and Calvin Cycle—and the balanced 6-6-1-6 equation!',
        voiceText:
          'In summary, photosynthesis happens inside leaf chloroplasts where chlorophyll turns sunlight, water, and carbon dioxide into glucose food and oxygen gas. Remember the two stages, Light Reactions and Calvin Cycle, and the balanced 6 6 1 6 equation.',
        sentences: [
          {
            text: 'In summary, photosynthesis happens inside leaf chloroplasts where chlorophyll turns sunlight, water, and carbon dioxide into glucose food and oxygen gas.',
            highlight: { phrase: 'glucose food and oxygen gas', kind: 'keyword' }
          },
          {
            text: 'Remember the two stages—Light Reactions and Calvin Cycle—and the balanced 6-6-1-6 equation!',
            highlight: { phrase: 'balanced 6-6-1-6 equation', kind: 'exam' }
          }
        ]
      }
    ]
  },

  {
    id: 'cell-structure',
    title: 'Cell Structure & Organelles',
    subject: 'Biology',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      'Cells are the basic structural and functional units of life, containing specialized organelles like the nucleus, mitochondria, and ribosomes.',
    aliases: ['cell organelles', 'eukaryotic cell', 'mitochondria', 'nucleus', 'plant vs animal cell'],
    keywords: ['Nucleus', 'Mitochondria', 'Ribosome', 'Cell Membrane', 'Chloroplast', 'Cell Wall'],
    prerequisites: [],
    relatedTopics: ['photosynthesis', 'dna-heredity'],
    formulas: [],
    examTips: [
      'Plant cells have a rigid cell wall, chloroplasts, and a large central vacuole; animal cells lack cell walls and chloroplasts.',
      'Mitochondria produce ATP energy through cellular respiration.'
    ],
    example:
      'Imagine a cell like a busy city: the nucleus is city hall holding blueprints, mitochondria are power plants making ATP electricity, and the cell membrane is border security.',
    keyTakeaways: [
      'Prokaryotes lack a membrane-bound nucleus; eukaryotes have one.',
      'Mitochondria generate ATP; ribosomes synthesize proteins.',
      'Cell membranes are selectively permeable phospholipid bilayers.'
    ],
    steps: [
      {
        id: 'cell-1',
        heading: 'The Building Block of Life',
        displayText:
          'Every living organism is built from one or more cells, making the cell the smallest unit of life. Scientists classify cells into two broad groups: simple prokaryotic cells without a nucleus and complex eukaryotic cells with membrane-bound organelles.',
        voiceText:
          'Every living organism is built from one or more cells, making the cell the smallest unit of life. Scientists classify cells into two broad groups: simple prokaryotic cells without a nucleus and complex eukaryotic cells with membrane-bound organelles.',
        sentences: [
          { text: 'Every living organism is built from one or more cells, making the cell the smallest unit of life.', highlight: { phrase: 'smallest unit of life', kind: 'definition' } },
          { text: 'Scientists classify cells into two broad groups: simple prokaryotic cells without a nucleus and complex eukaryotic cells with membrane-bound organelles.', highlight: { phrase: 'prokaryotic cells', kind: 'keyword' } }
        ],
        diagram: { type: 'scientific', title: 'Eukaryotic Cell Organelles', variant: 'cell' }
      },
      {
        id: 'cell-2',
        heading: 'Control & Energy Organelles',
        displayText:
          'The nucleus acts as the cell control center by protecting DNA instructions. Meanwhile, mitochondria act as powerhouses, converting food molecules into usable ATP energy for every cellular task.',
        voiceText:
          'The nucleus acts as the cell control center by protecting DNA instructions. Meanwhile, mitochondria act as powerhouses, converting food molecules into usable ATP energy for every cellular task.',
        sentences: [
          { text: 'The nucleus acts as the cell control center by protecting DNA instructions.', highlight: { phrase: 'control center', kind: 'yellow' } },
          { text: 'Meanwhile, mitochondria act as powerhouses, converting food molecules into usable ATP energy for every cellular task.', highlight: { phrase: 'ATP energy', kind: 'exam' } }
        ]
      },
      {
        id: 'cell-3',
        heading: 'Protein Factories & Transport',
        displayText:
          'Tiny ribosomes assemble proteins by reading mRNA codes from the nucleus. The endoplasmic reticulum and Golgi apparatus then fold, package, and ship those proteins to their destinations.',
        voiceText:
          'Tiny ribosomes assemble proteins by reading mRNA codes from the nucleus. The endoplasmic reticulum and Golgi apparatus then fold, package, and ship those proteins to their destinations.',
        sentences: [
          { text: 'Tiny ribosomes assemble proteins by reading mRNA codes from the nucleus.', highlight: { phrase: 'ribosomes assemble proteins', kind: 'keyword' } },
          { text: 'The endoplasmic reticulum and Golgi apparatus then fold, package, and ship those proteins to their destinations.', highlight: { phrase: 'Golgi apparatus', kind: 'note' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Protein Assembly Line',
          nodes: [
            { title: 'Nucleus (DNA)', subtitle: 'Sends mRNA recipe' },
            { title: 'Ribosomes & ER', subtitle: 'Builds and folds protein chains' },
            { title: 'Golgi Apparatus', subtitle: 'Labels & ships vesicles' }
          ]
        }
      },
      {
        id: 'cell-4',
        heading: 'Plant vs Animal Cells',
        displayText:
          'While both plant and animal cells share a nucleus, mitochondria, and membrane, plant cells add three distinct features: a sturdy cellulose cell wall, green chloroplasts for photosynthesis, and a huge central vacuole for water storage.',
        voiceText:
          'While both plant and animal cells share a nucleus, mitochondria, and membrane, plant cells add three distinct features: a sturdy cellulose cell wall, green chloroplasts for photosynthesis, and a huge central vacuole for water storage.',
        sentences: [
          { text: 'While both plant and animal cells share a nucleus, mitochondria, and membrane, plant cells add three distinct features: a sturdy cellulose cell wall, green chloroplasts for photosynthesis, and a huge central vacuole for water storage.', highlight: { phrase: 'cell wall, green chloroplasts', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Plant vs Animal Cell',
          headers: ['Feature', 'Plant Cell', 'Animal Cell'],
          rows: [
            ['Cell Wall', 'Present (Cellulose)', 'Absent'],
            ['Chloroplasts', 'Present', 'Absent'],
            ['Vacuole', 'One large central', 'Many small']
          ]
        }
      }
    ]
  },

  {
    id: 'human-digestive-system',
    title: 'Human Digestive System',
    subject: 'Biology',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Digestion breaks down complex food into small absorbable nutrients through mechanical chewing and chemical enzymes across the alimentary canal.',
    aliases: ['digestion', 'stomach', 'enzymes', 'small intestine', 'villi'],
    keywords: ['Amylase', 'Pepsin', 'Bile', 'Villi', 'Peristalsis', 'Small Intestine'],
    prerequisites: ['cell-structure'],
    relatedTopics: ['cell-structure'],
    formulas: [],
    examTips: [
      'Most nutrient absorption happens in the small intestine via finger-like villi.',
      'Bile from the liver emulsifies fats; it is stored in the gallbladder and contains no digestive enzymes.'
    ],
    example:
      'Chewing bread slowly makes it taste slightly sweet because salivary amylase enzyme starts breaking starch into simple maltose sugar right in your mouth!',
    keyTakeaways: [
      'Digestion starts in the mouth with mechanical chewing and salivary amylase.',
      'Stomach acid (HCl) activates pepsin to digest proteins.',
      'Small intestine villi maximize surface area for nutrient absorption.'
    ],
    steps: [
      {
        id: 'dig-1',
        heading: 'Mouth & Esophagus',
        displayText:
          'Digestion begins in the mouth where teeth grind food and saliva moistens it with amylase enzyme to break down starch. Wave-like muscle contractions called peristalsis push swallowed food down the esophagus into the stomach.',
        voiceText:
          'Digestion begins in the mouth where teeth grind food and saliva moistens it with amylase enzyme to break down starch. Wave-like muscle contractions called peristalsis push swallowed food down the esophagus into the stomach.',
        sentences: [
          { text: 'Digestion begins in the mouth where teeth grind food and saliva moistens it with amylase enzyme to break down starch.', highlight: { phrase: 'amylase enzyme', kind: 'keyword' } },
          { text: 'Wave-like muscle contractions called peristalsis push swallowed food down the esophagus into the stomach.', highlight: { phrase: 'peristalsis', kind: 'definition' } }
        ]
      },
      {
        id: 'dig-2',
        heading: 'Stomach Acid & Enzymes',
        displayText:
          'Inside the stomach, hydrochloric acid kills harmful microbes and creates an acidic environment for pepsin to break proteins into shorter peptides. Mucus coats the stomach lining so acid does not digest the stomach itself.',
        voiceText:
          'Inside the stomach, hydrochloric acid kills harmful microbes and creates an acidic environment for pepsin to break proteins into shorter peptides. Mucus coats the stomach lining so acid does not digest the stomach itself.',
        sentences: [
          { text: 'Inside the stomach, hydrochloric acid kills harmful microbes and creates an acidic environment for pepsin to break proteins into shorter peptides.', highlight: { phrase: 'pepsin to break proteins', kind: 'yellow' } },
          { text: 'Mucus coats the stomach lining so acid does not digest the stomach itself.', highlight: { phrase: 'Mucus coats the stomach lining', kind: 'note' } }
        ]
      },
      {
        id: 'dig-3',
        heading: 'Small Intestine & Absorption',
        displayText:
          'In the small intestine, liver bile breaks fat droplets apart while pancreatic enzymes finish digesting carbs, proteins, and fats. Millions of tiny projections called villi absorb these nutrients directly into the bloodstream.',
        voiceText:
          'In the small intestine, liver bile breaks fat droplets apart while pancreatic enzymes finish digesting carbs, proteins, and fats. Millions of tiny projections called villi absorb these nutrients directly into the bloodstream.',
        sentences: [
          { text: 'In the small intestine, liver bile breaks fat droplets apart while pancreatic enzymes finish digesting carbs, proteins, and fats.', highlight: { phrase: 'liver bile breaks fat droplets', kind: 'exam' } },
          { text: 'Millions of tiny projections called villi absorb these nutrients directly into the bloodstream.', highlight: { phrase: 'villi absorb these nutrients', kind: 'keyword' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Path of Food Through the Digestive Tract',
          nodes: [
            { title: 'Mouth', subtitle: 'Chewing + Salivary Amylase (Starch)' },
            { title: 'Stomach', subtitle: 'HCl + Pepsin (Proteins)' },
            { title: 'Small Intestine', subtitle: 'Bile + Enzymes + Villi Absorption' },
            { title: 'Large Intestine', subtitle: 'Water & Mineral Reabsorption' }
          ]
        }
      },
      {
        id: 'dig-4',
        heading: 'Large Intestine & Summary',
        displayText:
          'Finally, the large intestine reabsorbs remaining water and electrolytes with help from beneficial gut bacteria, preparing solid waste for elimination. Together, mechanical and enzymatic steps fuel every cell in your body.',
        voiceText:
          'Finally, the large intestine reabsorbs remaining water and electrolytes with help from beneficial gut bacteria, preparing solid waste for elimination. Together, mechanical and enzymatic steps fuel every cell in your body.',
        sentences: [
          { text: 'Finally, the large intestine reabsorbs remaining water and electrolytes with help from beneficial gut bacteria, preparing solid waste for elimination.', highlight: { phrase: 'reabsorbs remaining water', kind: 'yellow' } },
          { text: 'Together, mechanical and enzymatic steps fuel every cell in your body.', highlight: { phrase: 'fuel every cell', kind: 'note' } }
        ]
      }
    ]
  },

  {
    id: 'dna-heredity',
    title: 'DNA & Heredity',
    subject: 'Biology',
    difficulty: 'Intermediate',
    durationMinutes: 8,
    summary:
      'DNA is the double-helix molecule storing hereditary genetic instructions using four nucleotide bases: Adenine, Thymine, Cytosine, and Guanine.',
    aliases: ['dna', 'genetics', 'genes', 'chromosomes', 'heredity', 'base pairing'],
    keywords: ['Double Helix', 'Nucleotide', 'A-T', 'C-G', 'Gene', 'Chromosome'],
    prerequisites: ['cell-structure'],
    relatedTopics: ['cell-structure'],
    formulas: ['Base Pairing Rule: A = T, C = G'],
    examTips: [
      'In DNA, Adenine pairs with Thymine (A-T) and Cytosine pairs with Guanine (C-G).',
      'In RNA, Uracil (U) replaces Thymine (T).'
    ],
    example:
      'If one DNA strand reads A-T-G-C-C-A, the complementary partner strand must read T-A-C-G-G-T.',
    keyTakeaways: [
      'DNA has a twisted double-helix structure discovered with Rosalind Franklin’s X-ray data.',
      'Genes are segments of DNA coding for specific proteins or traits.',
      'Humans typically have 46 chromosomes (23 pairs) inside each body cell.'
    ],
    steps: [
      {
        id: 'dna-1',
        heading: 'What is DNA?',
        displayText:
          'Deoxyribonucleic acid, or DNA, is the hereditary instruction manual found in almost every living cell. Shaped like a twisted ladder called a double helix, it carries traits passed from parents to offspring.',
        voiceText:
          'Deoxyribonucleic acid, or DNA, is the hereditary instruction manual found in almost every living cell. Shaped like a twisted ladder called a double helix, it carries traits passed from parents to offspring.',
        sentences: [
          { text: 'Deoxyribonucleic acid, or DNA, is the hereditary instruction manual found in almost every living cell.', highlight: { phrase: 'hereditary instruction manual', kind: 'definition' } },
          { text: 'Shaped like a twisted ladder called a double helix, it carries traits passed from parents to offspring.', highlight: { phrase: 'double helix', kind: 'keyword' } }
        ]
      },
      {
        id: 'dna-2',
        heading: 'Four Bases & Pairing Rules',
        displayText:
          'The rungs of the DNA ladder are built from four nitrogen bases: Adenine (A), Thymine (T), Cytosine (C), and Guanine (G). Always remember Chargaff’s pairing rule: A bonds strictly with T, and C bonds strictly with G.',
        voiceText:
          'The rungs of the DNA ladder are built from four nitrogen bases: Adenine A, Thymine T, Cytosine C, and Guanine G. Always remember Chargaff pairing rule: A bonds strictly with T, and C bonds strictly with G.',
        sentences: [
          { text: 'The rungs of the DNA ladder are built from four nitrogen bases: Adenine (A), Thymine (T), Cytosine (C), and Guanine (G).', highlight: { phrase: 'Adenine (A), Thymine (T), Cytosine (C), and Guanine (G)', kind: 'keyword' } },
          { text: 'Always remember Chargaff’s pairing rule: A bonds strictly with T, and C bonds strictly with G.', highlight: { phrase: 'A bonds strictly with T, and C bonds strictly with G', kind: 'formula' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'DNA Complementary Base Pairing',
          headers: ['Base', 'Pairs With', 'Memory Tip'],
          rows: [
            ['Adenine (A)', 'Thymine (T)', 'Apples in the Tree'],
            ['Cytosine (C)', 'Guanine (G)', 'Cars in the Garage']
          ]
        }
      },
      {
        id: 'dna-3',
        heading: 'Genes & Chromosomes',
        displayText:
          'A gene is a specific DNA segment that contains the code to build a protein. Long coils of DNA pack tightly around proteins to form chromosomes—humans inherit 23 chromosomes from each parent for 46 total.',
        voiceText:
          'A gene is a specific DNA segment that contains the code to build a protein. Long coils of DNA pack tightly around proteins to form chromosomes. Humans inherit 23 chromosomes from each parent for 46 total.',
        sentences: [
          { text: 'A gene is a specific DNA segment that contains the code to build a protein.', highlight: { phrase: 'code to build a protein', kind: 'yellow' } },
          { text: 'Long coils of DNA pack tightly around proteins to form chromosomes—humans inherit 23 chromosomes from each parent for 46 total.', highlight: { phrase: '46 total', kind: 'exam' } }
        ]
      },
      {
        id: 'dna-4',
        heading: 'Dominant vs Recessive Inheritance',
        displayText:
          'Different versions of the same gene are called alleles. A dominant allele shows its trait even when only one copy is present, while a recessive trait appears only when both inherited alleles are recessive.',
        voiceText:
          'Different versions of the same gene are called alleles. A dominant allele shows its trait even when only one copy is present, while a recessive trait appears only when both inherited alleles are recessive.',
        sentences: [
          { text: 'Different versions of the same gene are called alleles.', highlight: { phrase: 'alleles', kind: 'definition' } },
          { text: 'A dominant allele shows its trait even when only one copy is present, while a recessive trait appears only when both inherited alleles are recessive.', highlight: { phrase: 'dominant allele', kind: 'keyword' } }
        ]
      }
    ]
  },

  {
    id: 'newtons-laws',
    title: "Newton's Laws of Motion",
    subject: 'Physics',
    difficulty: 'Beginner',
    durationMinutes: 8,
    summary:
      "Sir Isaac Newton's three laws describe inertia, the quantitative relationship F = ma, and equal-and-opposite action-reaction forces.",
    aliases: ['newton', 'inertia', 'f=ma', 'laws of motion', 'action reaction'],
    keywords: ['Inertia', 'Force', 'Mass', 'Acceleration', 'Action-Reaction', 'F = ma'],
    prerequisites: [],
    relatedTopics: ['gravitation-orbits', 'ohms-law'],
    formulas: ['F = m * a', '1 Newton = 1 kg * m/s^2'],
    examTips: [
      'Inertia depends strictly on mass, not velocity.',
      'Action and reaction forces always act on TWO DIFFERENT objects, so they never cancel each other out.'
    ],
    example:
      'If you push a 5 kg shopping cart with a net force of 20 N, its acceleration is a = F / m = 20 / 5 = 4 m/s^2.',
    keyTakeaways: [
      '1st Law: Objects maintain constant velocity unless acted upon by a net external force.',
      '2nd Law: Net force equals mass times acceleration (F = ma).',
      '3rd Law: Every action force has an equal and opposite reaction force.'
    ],
    steps: [
      {
        id: 'newt-1',
        heading: 'Introduction to Motion & Force',
        displayText:
          'In 1687, Sir Isaac Newton unified how forces cause objects to stay still, speed up, slow down, or turn. His three Laws of Motion explain everything from kicking a football to launching rockets into space.',
        voiceText:
          'In 1687, Sir Isaac Newton unified how forces cause objects to stay still, speed up, slow down, or turn. His three Laws of Motion explain everything from kicking a football to launching rockets into space.',
        sentences: [
          { text: 'In 1687, Sir Isaac Newton unified how forces cause objects to stay still, speed up, slow down, or turn.', highlight: { phrase: 'forces cause objects', kind: 'yellow' } },
          { text: 'His three Laws of Motion explain everything from kicking a football to launching rockets into space.', highlight: { phrase: 'three Laws of Motion', kind: 'keyword' } }
        ]
      },
      {
        id: 'newt-2',
        heading: 'First Law — Inertia',
        displayText:
          'Newton’s First Law states that an object at rest stays at rest, and an object in motion keeps moving at constant speed and direction, unless an unbalanced net force acts on it. This natural resistance to change is called inertia.',
        voiceText:
          'Newton First Law states that an object at rest stays at rest, and an object in motion keeps moving at constant speed and direction, unless an unbalanced net force acts on it. This natural resistance to change is called inertia.',
        sentences: [
          { text: 'Newton’s First Law states that an object at rest stays at rest, and an object in motion keeps moving at constant speed and direction, unless an unbalanced net force acts on it.', highlight: { phrase: 'unbalanced net force', kind: 'keyword' } },
          { text: 'This natural resistance to change is called inertia.', highlight: { phrase: 'inertia', kind: 'definition' } }
        ]
      },
      {
        id: 'newt-3',
        heading: 'Second Law — F = ma',
        displayText:
          'Newton’s Second Law connects force, mass, and acceleration with the famous equation F = m × a. Applying more force increases acceleration, while heavier mass reduces acceleration for the same push.',
        voiceText:
          'Newton Second Law connects force, mass, and acceleration with the famous equation F equals m times a. Applying more force increases acceleration, while heavier mass reduces acceleration for the same push.',
        sentences: [
          { text: 'Newton’s Second Law connects force, mass, and acceleration with the famous equation F = m × a.', highlight: { phrase: 'F = m × a', kind: 'formula' } },
          { text: 'Applying more force increases acceleration, while heavier mass reduces acceleration for the same push.', highlight: { phrase: 'heavier mass reduces acceleration', kind: 'exam' } }
        ],
        diagram: {
          type: 'flowchart',
          title: 'Applying F = m × a',
          nodes: [
            { title: 'Double the Force (2F)', subtitle: 'Acceleration doubles (2a)' },
            { title: 'Double the Mass (2m)', subtitle: 'Acceleration halves (a/2)' },
            { title: 'Net Force = 0 N', subtitle: 'Zero acceleration (constant velocity)' }
          ]
        }
      },
      {
        id: 'newt-4',
        heading: 'Third Law — Action & Reaction',
        displayText:
          'Newton’s Third Law declares that for every action force, there is an equal and opposite reaction force. When a swimmer pushes water backward, the water pushes the swimmer forward with equal strength.',
        voiceText:
          'Newton Third Law declares that for every action force, there is an equal and opposite reaction force. When a swimmer pushes water backward, the water pushes the swimmer forward with equal strength.',
        sentences: [
          { text: 'Newton’s Third Law declares that for every action force, there is an equal and opposite reaction force.', highlight: { phrase: 'equal and opposite reaction', kind: 'yellow' } },
          { text: 'When a swimmer pushes water backward, the water pushes the swimmer forward with equal strength.', highlight: { phrase: 'pushes the swimmer forward', kind: 'note' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: "Summary of Newton's 3 Laws",
          headers: ['Law', 'Core Idea', 'Real-World Example'],
          rows: [
            ['1st Law', 'Inertia (resists change)', 'Seatbelt catches you on sudden brake'],
            ['2nd Law', 'F = m × a', 'Empty cart accelerates faster than full cart'],
            ['3rd Law', 'Action = -Reaction', 'Rocket pushes exhaust down, rocket rises']
          ]
        }
      }
    ]
  },

  {
    id: 'ohms-law',
    title: "Ohm's Law & Electric Circuits",
    subject: 'Physics',
    difficulty: 'Beginner',
    durationMinutes: 7,
    summary:
      "Ohm's Law relates voltage (V), electric current (I), and electrical resistance (R) in a conductor through V = I × R.",
    aliases: ['ohm', 'voltage', 'current', 'resistance', 'circuits', 'v=ir'],
    keywords: ['Voltage (V)', 'Current (I)', 'Resistance (R)', 'Ampere', 'Series', 'Parallel'],
    prerequisites: [],
    relatedTopics: ['newtons-laws', 'binary-logic-gates'],
    formulas: ['V = I * R', 'I = V / R', 'P = V * I'],
    examTips: [
      'In a series circuit, current (I) is identical through every component; in parallel, voltage (V) is identical across branches.',
      'SI units: Voltage in Volts (V), Current in Amperes (A), Resistance in Ohms (Ω).'
    ],
    example:
      'A 12 V battery connected across a 4 Ω resistor drives a current I = V / R = 12 / 4 = 3 Amperes.',
    keyTakeaways: [
      'Voltage pushes charges, current measures flow rate, and resistance opposes flow.',
      'V = I × R holds true for ohmic conductors at constant temperature.',
      'Series circuits add resistances (R1 + R2); parallel circuits reduce total resistance.'
    ],
    steps: [
      {
        id: 'ohm-1',
        heading: 'Voltage, Current & Resistance',
        displayText:
          'Electric circuits move electrons using three core quantities: Voltage (V) acts like electrical pressure, Current (I) measures charge flow in Amperes, and Resistance (R) opposes that flow in Ohms.',
        voiceText:
          'Electric circuits move electrons using three core quantities: Voltage V acts like electrical pressure, Current I measures charge flow in Amperes, and Resistance R opposes that flow in Ohms.',
        sentences: [
          { text: 'Electric circuits move electrons using three core quantities: Voltage (V) acts like electrical pressure, Current (I) measures charge flow in Amperes, and Resistance (R) opposes that flow in Ohms.', highlight: { phrase: 'Voltage (V)', kind: 'keyword' } }
        ],
        diagram: { type: 'scientific', title: 'Simple DC Circuit Diagram', variant: 'circuit' }
      },
      {
        id: 'ohm-2',
        heading: "Ohm's Law Formula",
        displayText:
          'Georg Simon Ohm discovered that current is directly proportional to voltage and inversely proportional to resistance: V = I × R. Doubling voltage doubles current, while doubling resistance cuts current in half.',
        voiceText:
          'Georg Simon Ohm discovered that current is directly proportional to voltage and inversely proportional to resistance: V equals I times R. Doubling voltage doubles current, while doubling resistance cuts current in half.',
        sentences: [
          { text: 'Georg Simon Ohm discovered that current is directly proportional to voltage and inversely proportional to resistance: V = I × R.', highlight: { phrase: 'V = I × R', kind: 'formula' } },
          { text: 'Doubling voltage doubles current, while doubling resistance cuts current in half.', highlight: { phrase: 'cuts current in half', kind: 'exam' } }
        ]
      },
      {
        id: 'ohm-3',
        heading: 'Series vs Parallel Circuits',
        displayText:
          'Components connected end-to-end form a series circuit where one break stops all current. Components across separate branches form a parallel circuit so household lights stay lit independently.',
        voiceText:
          'Components connected end-to-end form a series circuit where one break stops all current. Components across separate branches form a parallel circuit so household lights stay lit independently.',
        sentences: [
          { text: 'Components connected end-to-end form a series circuit where one break stops all current.', highlight: { phrase: 'series circuit', kind: 'definition' } },
          { text: 'Components across separate branches form a parallel circuit so household lights stay lit independently.', highlight: { phrase: 'parallel circuit', kind: 'yellow' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Series vs Parallel Comparison',
          headers: ['Property', 'Series', 'Parallel'],
          rows: [
            ['Current Path', 'Single path', 'Multiple branches'],
            ['Same Quantity', 'Current (I) same', 'Voltage (V) same'],
            ['Total Resistance', 'Increases (R1 + R2)', 'Decreases']
          ]
        }
      },
      {
        id: 'ohm-4',
        heading: 'Electrical Power & Safety',
        displayText:
          'Electrical power delivered to a device equals Voltage times Current (P = V × I). Fuses and circuit breakers protect wires from overheating when excess current flows during a short circuit.',
        voiceText:
          'Electrical power delivered to a device equals Voltage times Current, P equals V times I. Fuses and circuit breakers protect wires from overheating when excess current flows during a short circuit.',
        sentences: [
          { text: 'Electrical power delivered to a device equals Voltage times Current (P = V × I).', highlight: { phrase: 'P = V × I', kind: 'formula' } },
          { text: 'Fuses and circuit breakers protect wires from overheating when excess current flows during a short circuit.', highlight: { phrase: 'Fuses and circuit breakers', kind: 'note' } }
        ]
      }
    ]
  },

  {
    id: 'light-reflection-refraction',
    title: 'Light: Reflection & Refraction',
    subject: 'Physics',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Light travels at high speed in straight lines, bounces off mirrors by reflection, and bends when changing speed across media by refraction.',
    aliases: ['optics', 'reflection', 'refraction', 'snells law', 'mirrors', 'lenses'],
    keywords: ['Angle of Incidence', 'Reflection', 'Refraction', 'Refractive Index', 'Snell Law'],
    prerequisites: [],
    relatedTopics: ['ohms-law'],
    formulas: ['Angle i = Angle r', 'n = c / v', 'n1 * sin(theta1) = n2 * sin(theta2)'],
    examTips: [
      'Always measure angles of incidence and refraction from the NORMAL line, not from the mirror surface.',
      'Light bends TOWARD the normal when entering a denser medium (slower speed).'
    ],
    example:
      'A straw in a glass of water looks bent at the surface because light rays slow down and bend as they pass from water into air.',
    keyTakeaways: [
      'Law of Reflection: Angle of incidence equals angle of reflection.',
      'Refraction occurs because light changes speed in different transparent materials.',
      'Convex lenses converge light rays; concave lenses diverge them.'
    ],
    steps: [
      {
        id: 'opt-1',
        heading: 'Nature of Light',
        displayText:
          'Light is an electromagnetic wave that travels through vacuum at roughly 300,000 kilometers per second. When light hits an object, it can be absorbed, reflected, or transmitted.',
        voiceText:
          'Light is an electromagnetic wave that travels through vacuum at roughly 300,000 kilometers per second. When light hits an object, it can be absorbed, reflected, or transmitted.',
        sentences: [
          { text: 'Light is an electromagnetic wave that travels through vacuum at roughly 300,000 kilometers per second.', highlight: { phrase: '300,000 kilometers per second', kind: 'keyword' } },
          { text: 'When light hits an object, it can be absorbed, reflected, or transmitted.', highlight: { phrase: 'absorbed, reflected, or transmitted', kind: 'yellow' } }
        ]
      },
      {
        id: 'opt-2',
        heading: 'Laws of Reflection',
        displayText:
          'When light strikes a smooth mirror, the angle of incidence equals the angle of reflection, measured from the perpendicular normal line. Plane mirrors form virtual, upright, laterally inverted images.',
        voiceText:
          'When light strikes a smooth mirror, the angle of incidence equals the angle of reflection, measured from the perpendicular normal line. Plane mirrors form virtual, upright, laterally inverted images.',
        sentences: [
          { text: 'When light strikes a smooth mirror, the angle of incidence equals the angle of reflection, measured from the perpendicular normal line.', highlight: { phrase: 'angle of incidence equals the angle of reflection', kind: 'formula' } },
          { text: 'Plane mirrors form virtual, upright, laterally inverted images.', highlight: { phrase: 'laterally inverted', kind: 'exam' } }
        ]
      },
      {
        id: 'opt-3',
        heading: 'Refraction & Snell’s Law',
        displayText:
          'Refraction is the bending of light when it crosses from one medium into another, such as air into glass, because its speed changes. Refractive index n equals the speed of light in vacuum divided by its speed in the medium (n = c / v).',
        voiceText:
          'Refraction is the bending of light when it crosses from one medium into another, such as air into glass, because its speed changes. Refractive index n equals the speed of light in vacuum divided by its speed in the medium.',
        sentences: [
          { text: 'Refraction is the bending of light when it crosses from one medium into another, such as air into glass, because its speed changes.', highlight: { phrase: 'bending of light', kind: 'definition' } },
          { text: 'Refractive index n equals the speed of light in vacuum divided by its speed in the medium (n = c / v).', highlight: { phrase: 'n = c / v', kind: 'formula' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Mirrors & Lenses Quick Guide',
          headers: ['Optical Device', 'Light Action', 'Common Use'],
          rows: [
            ['Concave Mirror', 'Converges reflected light', 'Shaving mirrors, headlights'],
            ['Convex Mirror', 'Diverges reflected light', 'Vehicle rear-view mirrors'],
            ['Convex Lens', 'Converges refracted light', 'Magnifying glass, eye farsightedness']
          ]
        }
      },
      {
        id: 'opt-4',
        heading: 'Total Internal Reflection & Summary',
        displayText:
          'When light inside glass or water hits the boundary above the critical angle, it reflects completely inside—a phenomenon called Total Internal Reflection that powers high-speed fiber-optic internet cables.',
        voiceText:
          'When light inside glass or water hits the boundary above the critical angle, it reflects completely inside, a phenomenon called Total Internal Reflection that powers high-speed fiber-optic internet cables.',
        sentences: [
          { text: 'When light inside glass or water hits the boundary above the critical angle, it reflects completely inside—a phenomenon called Total Internal Reflection that powers high-speed fiber-optic internet cables.', highlight: { phrase: 'Total Internal Reflection', kind: 'keyword' } }
        ]
      }
    ]
  },

  {
    id: 'gravitation-orbits',
    title: 'Gravitation & Orbits',
    subject: 'Physics',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Universal gravitation explains why apples fall and planets orbit stars, governed by mass and inverse-square distance.',
    aliases: ['gravity', 'universal gravitation', 'weight vs mass', 'orbits', 'kepler'],
    keywords: ['Gravity', 'Mass', 'Weight', 'Inverse Square', 'g = 9.8 m/s^2', 'Orbit'],
    prerequisites: ['newtons-laws'],
    relatedTopics: ['newtons-laws', 'solar-system'],
    formulas: ['F = G * m1 * m2 / r^2', 'W = m * g'],
    examTips: [
      'Mass stays constant everywhere in the universe; Weight (W = mg) changes with gravity.',
      'Doubling the distance r reduces gravitational attraction to one-fourth (1/4).'
    ],
    example:
      'An astronaut with mass 60 kg weighs ~588 N on Earth (g = 9.8 m/s^2) but only ~97 N on the Moon (g = 1.62 m/s^2).',
    keyTakeaways: [
      'Every mass attracts every other mass along the line joining their centers.',
      'Force drops rapidly with the square of distance (1 / r^2).',
      'Orbits are a continuous state of free fall combined with high sideways speed.'
    ],
    steps: [
      {
        id: 'grav-1',
        heading: 'Universal Attraction',
        displayText:
          'Gravity is the fundamental attractive force between any two objects that have mass. Though weak compared to nuclear forces, gravity shapes moons, planetary orbits, and entire galaxies.',
        voiceText:
          'Gravity is the fundamental attractive force between any two objects that have mass. Though weak compared to nuclear forces, gravity shapes moons, planetary orbits, and entire galaxies.',
        sentences: [
          { text: 'Gravity is the fundamental attractive force between any two objects that have mass.', highlight: { phrase: 'attractive force between any two objects', kind: 'definition' } },
          { text: 'Though weak compared to nuclear forces, gravity shapes moons, planetary orbits, and entire galaxies.', highlight: { phrase: 'planetary orbits', kind: 'yellow' } }
        ]
      },
      {
        id: 'grav-2',
        heading: 'Inverse-Square Law',
        displayText:
          'Newton’s Law of Universal Gravitation states F = G × m1 × m2 / r². Force increases with larger masses and shrinks rapidly by the square of the separation distance r.',
        voiceText:
          'Newton Law of Universal Gravitation states F equals G times m 1 times m 2 divided by r squared. Force increases with larger masses and shrinks rapidly by the square of the separation distance r.',
        sentences: [
          { text: 'Newton’s Law of Universal Gravitation states F = G × m1 × m2 / r².', highlight: { phrase: 'F = G × m1 × m2 / r²', kind: 'formula' } },
          { text: 'Force increases with larger masses and shrinks rapidly by the square of the separation distance r.', highlight: { phrase: 'square of the separation distance', kind: 'exam' } }
        ]
      },
      {
        id: 'grav-3',
        heading: 'Mass vs Weight',
        displayText:
          'Mass measures how much matter an object contains in kilograms and never changes with location. Weight is the gravitational force W = m × g measured in Newtons, which drops to one-sixth on the Moon.',
        voiceText:
          'Mass measures how much matter an object contains in kilograms and never changes with location. Weight is the gravitational force W equals m times g measured in Newtons, which drops to one-sixth on the Moon.',
        sentences: [
          { text: 'Mass measures how much matter an object contains in kilograms and never changes with location.', highlight: { phrase: 'never changes with location', kind: 'note' } },
          { text: 'Weight is the gravitational force W = m × g measured in Newtons, which drops to one-sixth on the Moon.', highlight: { phrase: 'W = m × g', kind: 'formula' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Mass vs Weight',
          headers: ['Attribute', 'Mass', 'Weight'],
          rows: [
            ['Definition', 'Amount of matter', 'Gravitational pull on mass'],
            ['SI Unit', 'Kilogram (kg)', 'Newton (N)'],
            ['Moon Value', 'Same as Earth', 'About 1/6th of Earth']
          ]
        }
      },
      {
        id: 'grav-4',
        heading: 'Why Satellites Stay in Orbit',
        displayText:
          'Satellites do not float because gravity vanished—at ISS altitude Earth’s gravity is still about 90% strong! Instead, a satellite moves sideways so fast that as gravity pulls it downward, Earth curves away beneath it.',
        voiceText:
          'Satellites do not float because gravity vanished. At I S S altitude Earth gravity is still about 90 percent strong! Instead, a satellite moves sideways so fast that as gravity pulls it downward, Earth curves away beneath it.',
        sentences: [
          { text: 'Satellites do not float because gravity vanished—at ISS altitude Earth’s gravity is still about 90% strong!', highlight: { phrase: 'still about 90% strong', kind: 'exam' } },
          { text: 'Instead, a satellite moves sideways so fast that as gravity pulls it downward, Earth curves away beneath it.', highlight: { phrase: 'Earth curves away beneath it', kind: 'yellow' } }
        ]
      }
    ]
  },

  {
    id: 'atomic-structure',
    title: 'Atomic Structure & Periodic Table',
    subject: 'Chemistry',
    difficulty: 'Beginner',
    durationMinutes: 8,
    summary:
      'Atoms consist of positively charged protons and neutral neutrons in a dense nucleus surrounded by negatively charged electrons arranged in energy shells.',
    aliases: ['atom', 'protons', 'neutrons', 'electrons', 'periodic table', 'atomic number'],
    keywords: ['Proton', 'Neutron', 'Electron', 'Atomic Number', 'Mass Number', 'Valence Shell'],
    prerequisites: [],
    relatedTopics: ['chemical-bonding', 'acids-bases-ph'],
    formulas: ['Atomic Number (Z) = Protons', 'Mass Number (A) = Protons + Neutrons'],
    examTips: [
      'Elements are defined by their number of protons (Atomic Number Z).',
      'Isotopes have the same proton count but different neutron counts.'
    ],
    example:
      'Carbon-12 has 6 protons, 6 electrons, and 6 neutrons; Carbon-14 has 6 protons and 8 neutrons, making them isotopes.',
    keyTakeaways: [
      'Nucleus holds protons (+1) and neutrons (0); electrons (-1) occupy energy shells.',
      'Periodic table groups share the same number of outer valence electrons.',
      'Electron shells follow 2n^2 maximum capacity (2, 8, 18...).'
    ],
    steps: [
      {
        id: 'atom-1',
        heading: 'Inside the Atom',
        displayText:
          'Everything around you is made of tiny atoms. Each atom features a dense central nucleus packed with positive protons and neutral neutrons, orbited by light negative electrons.',
        voiceText:
          'Everything around you is made of tiny atoms. Each atom features a dense central nucleus packed with positive protons and neutral neutrons, orbited by light negative electrons.',
        sentences: [
          { text: 'Everything around you is made of tiny atoms.', highlight: { phrase: 'tiny atoms', kind: 'yellow' } },
          { text: 'Each atom features a dense central nucleus packed with positive protons and neutral neutrons, orbited by light negative electrons.', highlight: { phrase: 'protons and neutral neutrons', kind: 'keyword' } }
        ],
        diagram: { type: 'scientific', title: 'Carbon-12 Bohr Atomic Model', variant: 'atom' }
      },
      {
        id: 'atom-2',
        heading: 'Atomic Number & Mass Number',
        displayText:
          'Atomic number Z equals the number of protons and uniquely identifies the element. Mass number A equals protons plus neutrons, while neutral atoms have equal numbers of protons and electrons.',
        voiceText:
          'Atomic number Z equals the number of protons and uniquely identifies the element. Mass number A equals protons plus neutrons, while neutral atoms have equal numbers of protons and electrons.',
        sentences: [
          { text: 'Atomic number Z equals the number of protons and uniquely identifies the element.', highlight: { phrase: 'number of protons', kind: 'exam' } },
          { text: 'Mass number A equals protons plus neutrons, while neutral atoms have equal numbers of protons and electrons.', highlight: { phrase: 'protons plus neutrons', kind: 'formula' } }
        ]
      },
      {
        id: 'atom-3',
        heading: 'Electron Shells & Valence',
        displayText:
          'Electrons occupy energy shells around the nucleus—2 fit in the first shell and 8 in the second for light elements. The outermost valence electrons decide how reactive an atom will be.',
        voiceText:
          'Electrons occupy energy shells around the nucleus. 2 fit in the first shell and 8 in the second for light elements. The outermost valence electrons decide how reactive an atom will be.',
        sentences: [
          { text: 'Electrons occupy energy shells around the nucleus—2 fit in the first shell and 8 in the second for light elements.', highlight: { phrase: '2 fit in the first shell and 8 in the second', kind: 'note' } },
          { text: 'The outermost valence electrons decide how reactive an atom will be.', highlight: { phrase: 'valence electrons', kind: 'definition' } }
        ]
      },
      {
        id: 'atom-4',
        heading: 'Reading the Periodic Table',
        displayText:
          'The Periodic Table arranges elements by increasing atomic number. Horizontal rows called periods represent energy shells, while vertical columns called groups share similar chemical properties and valence counts.',
        voiceText:
          'The Periodic Table arranges elements by increasing atomic number. Horizontal rows called periods represent energy shells, while vertical columns called groups share similar chemical properties and valence counts.',
        sentences: [
          { text: 'The Periodic Table arranges elements by increasing atomic number.', highlight: { phrase: 'increasing atomic number', kind: 'keyword' } },
          { text: 'Horizontal rows called periods represent energy shells, while vertical columns called groups share similar chemical properties and valence counts.', highlight: { phrase: 'vertical columns called groups', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'acids-bases-ph',
    title: 'Acids, Bases & the pH Scale',
    subject: 'Chemistry',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Acids donate hydrogen ions (H+) with pH below 7, bases accept H+ or release OH- with pH above 7, and neutralization produces salt plus water.',
    aliases: ['acids', 'bases', 'ph scale', 'neutralization', 'litmus'],
    keywords: ['pH Scale', 'Acid', 'Base', 'Neutralization', 'H+ Ion', 'Litmus Indicator'],
    prerequisites: ['atomic-structure'],
    relatedTopics: ['atomic-structure', 'chemical-bonding'],
    formulas: ['Acid + Base -> Salt + Water', 'HCl + NaOH -> NaCl + H2O'],
    examTips: [
      'Blue litmus turns RED in acid; Red litmus turns BLUE in base.',
      'Each 1-unit change on the pH scale represents a 10x change in H+ ion concentration.'
    ],
    example:
      'Lemon juice has pH around 2 (acidic), pure water is pH 7 (neutral), and baking soda solution is pH 9 (basic).',
    keyTakeaways: [
      'pH 0–6.9 is acidic, 7.0 is neutral, and 7.1–14 is basic (alkaline).',
      'Acids taste sour and turn blue litmus red; bases feel soapy and turn red litmus blue.',
      'Acid + Base yields salt and water in a neutralization reaction.'
    ],
    steps: [
      {
        id: 'acid-1',
        heading: 'What are Acids and Bases?',
        displayText:
          'Acids are substances that release hydrogen ions (H+) when dissolved in water, such as citric acid in lemons and hydrochloric acid in your stomach. Bases release hydroxide ions (OH-) or accept H+, such as soap and baking soda.',
        voiceText:
          'Acids are substances that release hydrogen ions H plus when dissolved in water, such as citric acid in lemons and hydrochloric acid in your stomach. Bases release hydroxide ions O H minus or accept H plus, such as soap and baking soda.',
        sentences: [
          { text: 'Acids are substances that release hydrogen ions (H+) when dissolved in water, such as citric acid in lemons and hydrochloric acid in your stomach.', highlight: { phrase: 'hydrogen ions (H+)', kind: 'definition' } },
          { text: 'Bases release hydroxide ions (OH-) or accept H+, such as soap and baking soda.', highlight: { phrase: 'hydroxide ions (OH-)', kind: 'keyword' } }
        ]
      },
      {
        id: 'acid-2',
        heading: 'The 0–14 pH Scale',
        displayText:
          'The pH scale runs from 0 to 14 to measure acidity. Values below 7 are acidic, 7 is strictly neutral like pure water, and values above 7 are basic or alkaline.',
        voiceText:
          'The pH scale runs from 0 to 14 to measure acidity. Values below 7 are acidic, 7 is strictly neutral like pure water, and values above 7 are basic or alkaline.',
        sentences: [
          { text: 'The pH scale runs from 0 to 14 to measure acidity.', highlight: { phrase: '0 to 14', kind: 'keyword' } },
          { text: 'Values below 7 are acidic, 7 is strictly neutral like pure water, and values above 7 are basic or alkaline.', highlight: { phrase: '7 is strictly neutral', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'pH Spectrum & Examples',
          headers: ['pH Range', 'Nature', 'Everyday Example'],
          rows: [
            ['0 – 3', 'Strong Acid', 'Battery acid, Lemon juice'],
            ['4 – 6', 'Weak Acid', 'Tomato juice, Milk'],
            ['7', 'Neutral', 'Pure distilled water'],
            ['8 – 14', 'Base / Alkali', 'Baking soda, Soap, Bleach']
          ]
        }
      },
      {
        id: 'acid-3',
        heading: 'Neutralization Reaction',
        displayText:
          'When an acid reacts with a base, they cancel each other’s extreme properties in a reaction called neutralization, always forming a salt and water: HCl + NaOH -> NaCl + H2O.',
        voiceText:
          'When an acid reacts with a base, they cancel each other extreme properties in a reaction called neutralization, always forming a salt and water: H C l plus N a O H gives N a C l plus H 2 O.',
        sentences: [
          { text: 'When an acid reacts with a base, they cancel each other’s extreme properties in a reaction called neutralization, always forming a salt and water: HCl + NaOH -> NaCl + H2O.', highlight: { phrase: 'HCl + NaOH -> NaCl + H2O', kind: 'formula' } }
        ]
      }
    ]
  },

  {
    id: 'chemical-bonding',
    title: 'Chemical Bonding (Ionic & Covalent)',
    subject: 'Chemistry',
    difficulty: 'Intermediate',
    durationMinutes: 7,
    summary:
      'Atoms form chemical bonds to achieve stable outer electron shells—transferring electrons in ionic bonds or sharing electrons in covalent bonds.',
    aliases: ['chemical bond', 'ionic bond', 'covalent bond', 'octet rule', 'nacl'],
    keywords: ['Octet Rule', 'Ionic Bond', 'Covalent Bond', 'Cation', 'Anion', 'Molecule'],
    prerequisites: ['atomic-structure'],
    relatedTopics: ['atomic-structure', 'acids-bases-ph'],
    formulas: ['Na + Cl -> Na+ + Cl- (Ionic)', 'H + H -> H2 (Covalent)'],
    examTips: [
      'Ionic bonds typically form between metals and non-metals; covalent bonds form between non-metals.',
      'Ionic compounds conduct electricity when melted or dissolved in water because ions move freely.'
    ],
    example:
      'Table salt (NaCl) is ionic because sodium transfers 1 electron to chlorine; water (H2O) is covalent because oxygen shares electrons with two hydrogens.',
    keyTakeaways: [
      'Atoms bond to reach a stable full outer shell (often 8 electrons, the Octet Rule).',
      'Ionic bonding transfers electrons to create opposite charges that attract.',
      'Covalent bonding shares electron pairs between atoms.'
    ],
    steps: [
      {
        id: 'bond-1',
        heading: 'Why Atoms Bond (The Octet Rule)',
        displayText:
          'Except for noble gases that already have full outer electron shells, most atoms are unstable alone. By transferring or sharing valence electrons to complete an octet of 8 outer electrons, atoms reach lower energy and stability.',
        voiceText:
          'Except for noble gases that already have full outer electron shells, most atoms are unstable alone. By transferring or sharing valence electrons to complete an octet of 8 outer electrons, atoms reach lower energy and stability.',
        sentences: [
          { text: 'Except for noble gases that already have full outer electron shells, most atoms are unstable alone.', highlight: { phrase: 'noble gases', kind: 'note' } },
          { text: 'By transferring or sharing valence electrons to complete an octet of 8 outer electrons, atoms reach lower energy and stability.', highlight: { phrase: 'octet of 8 outer electrons', kind: 'definition' } }
        ]
      },
      {
        id: 'bond-2',
        heading: 'Ionic Bonding (Electron Transfer)',
        displayText:
          'In ionic bonding, a metal atom gives away electrons to become a positive cation, while a non-metal accepts them to become a negative anion. Opposite electrical charges pull the ions into a strong crystal lattice.',
        voiceText:
          'In ionic bonding, a metal atom gives away electrons to become a positive cation, while a non-metal accepts them to become a negative anion. Opposite electrical charges pull the ions into a strong crystal lattice.',
        sentences: [
          { text: 'In ionic bonding, a metal atom gives away electrons to become a positive cation, while a non-metal accepts them to become a negative anion.', highlight: { phrase: 'positive cation', kind: 'keyword' } },
          { text: 'Opposite electrical charges pull the ions into a strong crystal lattice.', highlight: { phrase: 'crystal lattice', kind: 'yellow' } }
        ]
      },
      {
        id: 'bond-3',
        heading: 'Covalent Bonding (Electron Sharing)',
        displayText:
          'When two non-metals both want extra electrons, neither gives them up—so they share electron pairs in a covalent bond! Single, double, and triple bonds share 1, 2, or 3 pairs respectively.',
        voiceText:
          'When two non-metals both want extra electrons, neither gives them up, so they share electron pairs in a covalent bond! Single, double, and triple bonds share 1, 2, or 3 pairs respectively.',
        sentences: [
          { text: 'When two non-metals both want extra electrons, neither gives them up—so they share electron pairs in a covalent bond!', highlight: { phrase: 'share electron pairs', kind: 'definition' } },
          { text: 'Single, double, and triple bonds share 1, 2, or 3 pairs respectively.', highlight: { phrase: '1, 2, or 3 pairs', kind: 'exam' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Ionic vs Covalent Bonds',
          headers: ['Feature', 'Ionic Bond', 'Covalent Bond'],
          rows: [
            ['Electrons', 'Transferred', 'Shared'],
            ['Participants', 'Metal + Non-metal', 'Non-metal + Non-metal'],
            ['Melting Point', 'Usually high (crystals)', 'Usually lower (molecules)'],
            ['Example', 'NaCl (Table Salt)', 'H2O, CO2, CH4']
          ]
        }
      }
    ]
  },

  {
    id: 'water-cycle',
    title: 'The Water Cycle & Weather',
    subject: 'Science',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'The water cycle continuously moves water between oceans, atmosphere, and land through evaporation, transpiration, condensation, precipitation, and collection.',
    aliases: ['hydrologic cycle', 'water cycle', 'evaporation', 'condensation', 'precipitation'],
    keywords: ['Evaporation', 'Transpiration', 'Condensation', 'Precipitation', 'Runoff'],
    prerequisites: [],
    relatedTopics: ['states-of-matter', 'ecosystems-food-chains', 'photosynthesis'],
    formulas: [],
    examTips: [
      'The Sun provides the primary thermal energy driving evaporation.',
      'Condensation changes water vapor (gas) back into tiny liquid cloud droplets.'
    ],
    example:
      'Notice water droplets forming on the outside of an iced glass on a warm day—that is atmospheric water vapor undergoing condensation!',
    keyTakeaways: [
      'Solar heat drives evaporation from oceans and transpiration from plants.',
      'Warm moist air rises, cools, and condenses around dust particles to form clouds.',
      'Gravity pulls rain, snow, or hail back down as precipitation.'
    ],
    steps: [
      {
        id: 'wc-1',
        heading: 'Evaporation & Transpiration',
        displayText:
          'Sunlight warms oceans, lakes, and rivers, turning liquid water into invisible water vapor that rises into the sky—a process called evaporation. Plants also release vapor from leaves through transpiration.',
        voiceText:
          'Sunlight warms oceans, lakes, and rivers, turning liquid water into invisible water vapor that rises into the sky, a process called evaporation. Plants also release vapor from leaves through transpiration.',
        sentences: [
          { text: 'Sunlight warms oceans, lakes, and rivers, turning liquid water into invisible water vapor that rises into the sky—a process called evaporation.', highlight: { phrase: 'evaporation', kind: 'definition' } },
          { text: 'Plants also release vapor from leaves through transpiration.', highlight: { phrase: 'transpiration', kind: 'keyword' } }
        ]
      },
      {
        id: 'wc-2',
        heading: 'Condensation & Cloud Formation',
        displayText:
          'As warm water vapor climbs higher into cooler air, it loses heat and changes back into microscopic liquid droplets or ice crystals around dust specks. This condensation forms visible clouds and fog.',
        voiceText:
          'As warm water vapor climbs higher into cooler air, it loses heat and changes back into microscopic liquid droplets or ice crystals around dust specks. This condensation forms visible clouds and fog.',
        sentences: [
          { text: 'As warm water vapor climbs higher into cooler air, it loses heat and changes back into microscopic liquid droplets or ice crystals around dust specks.', highlight: { phrase: 'microscopic liquid droplets', kind: 'yellow' } },
          { text: 'This condensation forms visible clouds and fog.', highlight: { phrase: 'condensation forms visible clouds', kind: 'exam' } }
        ]
      },
      {
        id: 'wc-3',
        heading: 'Precipitation & Collection',
        displayText:
          'When cloud droplets merge and grow too heavy to float, gravity pulls them down as precipitation—rain, snow, sleet, or hail. Water flows across land as surface runoff or soaks into groundwater aquifers, returning to oceans.',
        voiceText:
          'When cloud droplets merge and grow too heavy to float, gravity pulls them down as precipitation, rain, snow, sleet, or hail. Water flows across land as surface runoff or soaks into groundwater aquifers, returning to oceans.',
        sentences: [
          { text: 'When cloud droplets merge and grow too heavy to float, gravity pulls them down as precipitation—rain, snow, sleet, or hail.', highlight: { phrase: 'precipitation', kind: 'keyword' } },
          { text: 'Water flows across land as surface runoff or soaks into groundwater aquifers, returning to oceans.', highlight: { phrase: 'groundwater aquifers', kind: 'note' } }
        ],
        diagram: {
          type: 'timeline',
          title: 'Continuous Hydrologic Loop',
          events: [
            { step: 'Stage 1', title: 'Evaporation', detail: 'Sun heats surface water into rising vapor' },
            { step: 'Stage 2', title: 'Condensation', detail: 'Cooling vapor forms clouds aloft' },
            { step: 'Stage 3', title: 'Precipitation', detail: 'Gravity drops rain, snow, or hail' },
            { step: 'Stage 4', title: 'Collection', detail: 'Rivers and aquifers return water to seas' }
          ]
        }
      }
    ]
  },

  {
    id: 'states-of-matter',
    title: 'States of Matter & Phase Changes',
    subject: 'Science',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Matter exists primarily as solid, liquid, gas, and plasma depending on particle kinetic energy and intermolecular spacing.',
    aliases: ['solid liquid gas', 'states of matter', 'sublimation', 'melting', 'boiling'],
    keywords: ['Solid', 'Liquid', 'Gas', 'Plasma', 'Sublimation', 'Latent Heat'],
    prerequisites: [],
    relatedTopics: ['water-cycle', 'atomic-structure'],
    formulas: [],
    examTips: [
      'During a phase change (like ice melting at 0°C), temperature stays constant because heat goes into breaking bonds (latent heat).',
      'Sublimation jumps straight from solid to gas (e.g. dry ice).'
    ],
    example:
      'Dry ice (solid CO2) turns directly into misty carbon dioxide gas at room temperature without melting into a liquid—that is sublimation.',
    keyTakeaways: [
      'Solids keep fixed shape and volume; liquids flow with fixed volume; gases expand to fill any container.',
      'Adding thermal energy speeds up particles, shifting solid -> liquid -> gas.',
      'Plasma is superheated ionized gas found in stars and lightning.'
    ],
    steps: [
      {
        id: 'som-1',
        heading: 'Particle Arrangement',
        displayText:
          'All matter is made of constantly moving particles. In solids, particles vibrate tightly in fixed positions; in liquids, they slide past each other; in gases, they zoom far apart at high speed.',
        voiceText:
          'All matter is made of constantly moving particles. In solids, particles vibrate tightly in fixed positions; in liquids, they slide past each other; in gases, they zoom far apart at high speed.',
        sentences: [
          { text: 'All matter is made of constantly moving particles.', highlight: { phrase: 'constantly moving particles', kind: 'yellow' } },
          { text: 'In solids, particles vibrate tightly in fixed positions; in liquids, they slide past each other; in gases, they zoom far apart at high speed.', highlight: { phrase: 'vibrate tightly in fixed positions', kind: 'keyword' } }
        ],
        diagram: {
          type: 'comparison-table',
          title: 'Comparing Matter States',
          headers: ['State', 'Shape', 'Volume', 'Compressibility'],
          rows: [
            ['Solid', 'Fixed', 'Fixed', 'Negligible'],
            ['Liquid', 'Takes container', 'Fixed', 'Very low'],
            ['Gas', 'Takes container', 'Expands freely', 'High']
          ]
        }
      },
      {
        id: 'som-2',
        heading: 'Phase Transitions & Latent Heat',
        displayText:
          'Heating causes melting (solid to liquid) and vaporization (liquid to gas), while cooling reverses them via freezing and condensation. Sublimation skips the liquid phase entirely, turning solid directly into gas.',
        voiceText:
          'Heating causes melting and vaporization, while cooling reverses them via freezing and condensation. Sublimation skips the liquid phase entirely, turning solid directly into gas.',
        sentences: [
          { text: 'Heating causes melting (solid to liquid) and vaporization (liquid to gas), while cooling reverses them via freezing and condensation.', highlight: { phrase: 'melting', kind: 'keyword' } },
          { text: 'Sublimation skips the liquid phase entirely, turning solid directly into gas.', highlight: { phrase: 'Sublimation', kind: 'definition' } }
        ]
      },
      {
        id: 'som-3',
        heading: 'Plasma — The Fourth State',
        displayText:
          'At extreme temperatures or electric voltages, electrons strip away from atoms to create plasma, an electrically conducting state that makes up over 99% of visible matter in stars and neon signs.',
        voiceText:
          'At extreme temperatures or electric voltages, electrons strip away from atoms to create plasma, an electrically conducting state that makes up over 99 percent of visible matter in stars and neon signs.',
        sentences: [
          { text: 'At extreme temperatures or electric voltages, electrons strip away from atoms to create plasma, an electrically conducting state that makes up over 99% of visible matter in stars and neon signs.', highlight: { phrase: 'plasma', kind: 'exam' } }
        ]
      }
    ]
  },

  {
    id: 'ecosystems-food-chains',
    title: 'Ecosystems & Food Chains',
    subject: 'Science',
    difficulty: 'Beginner',
    durationMinutes: 6,
    summary:
      'Ecosystems combine living organisms (biotic) and non-living surroundings (abiotic), cycling nutrients while passing ~10% energy up each trophic level.',
    aliases: ['ecosystem', 'food chain', 'food web', 'producers', 'decomposers', '10 percent rule'],
    keywords: ['Producer', 'Consumer', 'Decomposer', 'Trophic Level', '10% Rule', 'Biodiversity'],
    prerequisites: ['photosynthesis'],
    relatedTopics: ['photosynthesis', 'water-cycle', 'renewable-energy'],
    formulas: ['10% Energy Transfer Rule'],
    examTips: [
      'Only ~10% of energy moves from one trophic level to the next; ~90% is used for life processes or lost as heat.',
      'Decomposers (fungi, bacteria) return essential minerals to soil.'
    ],
    example:
      'If grass captures 10,000 J of solar energy, grasshoppers get ~1,000 J, frogs get ~100 J, and snakes get ~10 J.',
    keyTakeaways: [
      'Producers make food via photosynthesis; consumers eat other organisms.',
      'Decomposers recycle dead matter into nutrients for producers.',
      'Energy flows one way; nutrients cycle continuously.'
    ],
    steps: [
      {
        id: 'eco-1',
        heading: 'Biotic & Abiotic Balance',
        displayText:
          'An ecosystem is a community of living organisms interacting with non-living elements like sunlight, water, soil, and air. Healthy biodiversity keeps ecosystems resilient against environmental shifts.',
        voiceText:
          'An ecosystem is a community of living organisms interacting with non-living elements like sunlight, water, soil, and air. Healthy biodiversity keeps ecosystems resilient against environmental shifts.',
        sentences: [
          { text: 'An ecosystem is a community of living organisms interacting with non-living elements like sunlight, water, soil, and air.', highlight: { phrase: 'living organisms interacting with non-living elements', kind: 'definition' } },
          { text: 'Healthy biodiversity keeps ecosystems resilient against environmental shifts.', highlight: { phrase: 'biodiversity', kind: 'keyword' } }
        ]
      },
      {
        id: 'eco-2',
        heading: 'Producers, Consumers & Decomposers',
        displayText:
          'Plants are producers that capture solar energy. Herbivores and carnivores are consumers, while bacteria and fungi act as decomposers that break down dead leaves and recycle nutrients back into fertile soil.',
        voiceText:
          'Plants are producers that capture solar energy. Herbivores and carnivores are consumers, while bacteria and fungi act as decomposers that break down dead leaves and recycle nutrients back into fertile soil.',
        sentences: [
          { text: 'Plants are producers that capture solar energy.', highlight: { phrase: 'producers', kind: 'keyword' } },
          { text: 'Herbivores and carnivores are consumers, while bacteria and fungi act as decomposers that break down dead leaves and recycle nutrients back into fertile soil.', highlight: { phrase: 'decomposers', kind: 'yellow' } }
        ],
        diagram: {
          type: 'mindmap',
          title: 'Roles Inside an Ecosystem',
          center: 'Ecosystem',
          branches: [
            { label: 'Producers', detail: 'Plants & algae capture sunlight' },
            { label: 'Primary Consumers', detail: 'Herbivores eat plants' },
            { label: 'Secondary Consumers', detail: 'Carnivores & omnivores' },
            { label: 'Decomposers', detail: 'Fungi & bacteria recycle soil' }
          ]
        }
      },
      {
        id: 'eco-3',
        heading: 'The 10% Energy Pyramid',
        displayText:
          'Only about 10% of the energy at one trophic level passes to the next level; the rest fuels movement, growth, and heat loss. That explains why top predators are much rarer than plants.',
        voiceText:
          'Only about 10 percent of the energy at one trophic level passes to the next level; the rest fuels movement, growth, and heat loss. That explains why top predators are much rarer than plants.',
        sentences: [
          { text: 'Only about 10% of the energy at one trophic level passes to the next level; the rest fuels movement, growth, and heat loss.', highlight: { phrase: '10% of the energy', kind: 'exam' } },
          { text: 'That explains why top predators are much rarer than plants.', highlight: { phrase: 'top predators are much rarer', kind: 'note' } }
        ]
      }
    ]
  }
];
