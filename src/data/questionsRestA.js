// Questions for remaining Biology, Physics, Chemistry, Science, Mathematics, and CS lessons

export const QUESTIONS_REST_A = [
  // Cell Structure (Biology) - 6 questions
  {
    id: 'cs-q1', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which organelle produces ATP energy and is called the powerhouse of the cell?',
    options: ['Nucleus', 'Mitochondrion', 'Golgi body', 'Lysosome'],
    answer: 'Mitochondrion',
    explanation: 'Mitochondria convert nutrients into ATP through cellular respiration.'
  },
  {
    id: 'cs-q2', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which organelle synthesizes proteins by reading mRNA instructions?',
    options: ['Ribosome', 'Vacuole', 'Cell Wall', 'Centrosome'],
    answer: 'Ribosome',
    explanation: 'Ribosomes link amino acids together to build cellular proteins.'
  },
  {
    id: 'cs-q3', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Easy', type: 'true_false',
    prompt: 'Animal cells possess a rigid cellulose cell wall outside their cell membrane.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Plant cells, fungi, and bacteria have cell walls; animal cells only have a flexible plasma membrane.'
  },
  {
    id: 'cs-q4', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'The control center of a eukaryotic cell that houses DNA is called the _______.',
    answer: 'nucleus',
    explanation: 'The nucleus encloses genetic DNA inside a double nuclear envelope.'
  },
  {
    id: 'cs-q5', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which structure packages and ships proteins in vesicles to target destinations?',
    options: ['Golgi apparatus', 'Nucleolus', 'Chloroplast', 'Cytoskeleton'],
    answer: 'Golgi apparatus',
    explanation: 'The Golgi apparatus modifies, sorts, and packages proteins from the ER.'
  },
  {
    id: 'cs-q6', lessonId: 'cell-structure', subject: 'Biology', difficulty: 'Hard', type: 'short_answer',
    prompt: 'List three structures typically found in plant cells that are absent in animal cells.',
    answer: 'Cellulose cell wall, chloroplasts, and a large central vacuole.',
    keyPoints: ['Cell wall', 'Chloroplasts', 'Large central vacuole'],
    explanation: 'These three structures support upright rigidity, photosynthesis, and turgor pressure.'
  },

  // Human Digestive System (Biology) - 5 questions
  {
    id: 'hd-q1', lessonId: 'human-digestive-system', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which enzyme in saliva begins breaking down starch right in the mouth?',
    options: ['Pepsin', 'Amylase', 'Lipase', 'Trypsin'],
    answer: 'Amylase',
    explanation: 'Salivary amylase converts complex starch into simpler sugars like maltose.'
  },
  {
    id: 'hd-q2', lessonId: 'human-digestive-system', subject: 'Biology', difficulty: 'Easy', type: 'true_false',
    prompt: 'Wave-like muscle contractions called peristalsis push food down the esophagus.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Peristalsis works even if you swallow upside down!'
  },
  {
    id: 'hd-q3', lessonId: 'human-digestive-system', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'Where does the majority of nutrient absorption into the bloodstream take place?',
    options: ['Stomach', 'Esophagus', 'Small intestine', 'Large intestine'],
    answer: 'Small intestine',
    explanation: 'Millions of finger-like villi in the small intestine create huge surface area for absorption.'
  },
  {
    id: 'hd-q4', lessonId: 'human-digestive-system', subject: 'Biology', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Bile produced by the liver helps break large fat globules apart, a process called _______.',
    answer: 'emulsification', acceptableAnswers: ['emulsifying'],
    explanation: 'Bile emulsifies fats into tiny droplets so lipase enzymes can digest them efficiently.'
  },
  {
    id: 'hd-q5', lessonId: 'human-digestive-system', subject: 'Biology', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why does hydrochloric acid (HCl) in the stomach not burn through the stomach wall in healthy people?',
    options: ['Water neutralizes all HCl', 'Thick protective mucus coats the lining', 'Enzymes absorb the acid', 'Stomach cells lack membranes'],
    answer: 'Thick protective mucus coats the lining',
    explanation: 'Goblet cells secrete alkaline mucus shielding stomach epithelial tissue.'
  },

  // DNA & Heredity (Biology) - 5 questions
  {
    id: 'dn-q1', lessonId: 'dna-heredity', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'What geometric shape best describes a DNA molecule?',
    options: ['Single straight chain', 'Double helix', 'Flat hexagon', 'Cube'],
    answer: 'Double helix',
    explanation: 'Two complementary nucleotide strands twist into a double helix.'
  },
  {
    id: 'dn-q2', lessonId: 'dna-heredity', subject: 'Biology', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'In DNA base pairing, Adenine (A) always pairs with _______ (T).',
    answer: 'Thymine', acceptableAnswers: ['t'],
    explanation: 'Chargaff’s rules pair A with T and C with G.'
  },
  {
    id: 'dn-q3', lessonId: 'dna-heredity', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'If a DNA strand sequence reads A-C-G-T, what is its complementary partner strand?',
    options: ['T-G-C-A', 'A-C-G-T', 'U-G-C-A', 'G-T-A-C'],
    answer: 'T-G-C-A',
    explanation: 'A->T, C->G, G->C, T->A gives T-G-C-A.'
  },
  {
    id: 'dn-q4', lessonId: 'dna-heredity', subject: 'Biology', difficulty: 'Medium', type: 'true_false',
    prompt: 'Human body cells typically contain 46 chromosomes arranged in 23 pairs.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: '23 chromosomes come from each parent for 46 total.'
  },
  {
    id: 'dn-q5', lessonId: 'dna-heredity', subject: 'Biology', difficulty: 'Hard', type: 'mcq',
    prompt: 'Different variants of the same gene inherited from parents are called:',
    options: ['Alleles', 'Ribosomes', 'Stomata', 'Isotopes'],
    answer: 'Alleles',
    explanation: 'Dominant and recessive alleles determine variations of inherited traits.'
  },

  // Cellular Respiration (Biology) - 5 questions
  {
    id: 'cr-q1', lessonId: 'cellular-respiration', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'What molecule serves as the immediate rechargeable energy currency inside cells?',
    options: ['CO2', 'ATP', 'NaCl', 'DNA'],
    answer: 'ATP',
    explanation: 'Adenosine Triphosphate (ATP) delivers usable energy to cellular machinery.'
  },
  {
    id: 'cr-q2', lessonId: 'cellular-respiration', subject: 'Biology', difficulty: 'Easy', type: 'true_false',
    prompt: 'Aerobic cellular respiration requires oxygen to maximize ATP yield.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Oxygen serves as the final electron acceptor in the mitochondrial electron transport chain.'
  },
  {
    id: 'cr-q3', lessonId: 'cellular-respiration', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'Where does Glycolysis, the first step of cellular respiration, take place?',
    options: ['Cytoplasm', 'Nucleus', 'Chloroplast', 'Cell wall'],
    answer: 'Cytoplasm',
    explanation: 'Glycolysis breaks glucose into pyruvate inside the cytoplasm without needing oxygen.'
  },
  {
    id: 'cr-q4', lessonId: 'cellular-respiration', subject: 'Biology', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'During intense sprinting without enough oxygen, human muscle cells perform lactic acid _______.',
    answer: 'fermentation',
    explanation: 'Anaerobic fermentation produces a small burst of ATP when oxygen is scarce.'
  },
  {
    id: 'cr-q5', lessonId: 'cellular-respiration', subject: 'Biology', difficulty: 'Hard', type: 'short_answer',
    prompt: 'How are the overall chemical equations of Photosynthesis and Cellular Respiration related?',
    answer: 'They are inverse processes: photosynthesis stores solar energy by turning CO2 + H2O into glucose + O2, while cellular respiration breaks glucose + O2 back into CO2 + H2O + ATP.',
    keyPoints: ['Reverse / complementary equations', 'Glucose + O2 <-> CO2 + H2O'],
    explanation: 'Together they cycle carbon and oxygen across ecosystems.'
  },

  // Nutrition & Immunity (Biology) - 5 questions
  {
    id: 'ni-q1', lessonId: 'nutrition-immunity', subject: 'Biology', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which nutrient group primarily repairs and builds body tissues and enzymes?',
    options: ['Proteins', 'Water', 'Fiber', 'Sugar'],
    answer: 'Proteins',
    explanation: 'Proteins supply amino acids required for tissue growth, repair, and enzymes.'
  },
  {
    id: 'ni-q2', lessonId: 'nutrition-immunity', subject: 'Biology', difficulty: 'Easy', type: 'true_false',
    prompt: 'Skin and stomach acid act as first-line physical and chemical barriers against microbes.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'External barriers prevent most pathogens from entering internal tissues.'
  },
  {
    id: 'ni-q3', lessonId: 'nutrition-immunity', subject: 'Biology', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which immune proteins bind specifically to foreign antigens to neutralize pathogens?',
    options: ['Antibodies', 'Amylase', 'Chlorophyll', 'Triglycerides'],
    answer: 'Antibodies',
    explanation: 'B-cells produce tailored antibodies locking onto matching pathogen antigens.'
  },
  {
    id: 'ni-q4', lessonId: 'nutrition-immunity', subject: 'Biology', difficulty: 'Medium', type: 'fill_blank',
    prompt: '_______ safely train immune memory cells to recognize pathogens before a real infection hits.',
    answer: 'vaccines', acceptableAnswers: ['vaccination'],
    explanation: 'Vaccines induce adaptive immune memory without severe disease.'
  },
  {
    id: 'ni-q5', lessonId: 'nutrition-immunity', subject: 'Biology', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which mineral is critical for oxygen-carrying hemoglobin inside red blood cells?',
    options: ['Iron', 'Sodium', 'Sulfur', 'Silicon'],
    answer: 'Iron',
    explanation: 'Iron binds oxygen inside hemoglobin; low iron causes anemia.'
  },

  // Ohm's Law (Physics) - 5 questions
  {
    id: 'oh-q1', lessonId: 'ohms-law', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: "Which formula correctly states Ohm's Law?",
    options: ['V = I * R', 'V = I / R', 'I = V * R', 'R = V * I'],
    answer: 'V = I * R',
    explanation: 'Voltage equals Current multiplied by Resistance.'
  },
  {
    id: 'oh-q2', lessonId: 'ohms-law', subject: 'Physics', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Electrical resistance is measured in SI units called _______.',
    answer: 'ohms', acceptableAnswers: ['ohm'],
    explanation: 'Resistance is measured in Ohms (Ω).'
  },
  {
    id: 'oh-q3', lessonId: 'ohms-law', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'If a 12 V battery drives a 3 Ω resistor, how much current flows?',
    options: ['0.25 A', '4 A', '9 A', '36 A'],
    answer: '4 A',
    explanation: 'I = V / R = 12 V / 3 Ω = 4 Amperes.'
  },
  {
    id: 'oh-q4', lessonId: 'ohms-law', subject: 'Physics', difficulty: 'Medium', type: 'true_false',
    prompt: 'In a parallel circuit, each branch experiences the same voltage across it.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Parallel branches share identical endpoints across the voltage source.'
  },
  {
    id: 'oh-q5', lessonId: 'ohms-law', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'A 10 V circuit carries 2 A of current. What is the electrical power consumed?',
    options: ['5 W', '8 W', '12 W', '20 W'],
    answer: '20 W',
    explanation: 'Power P = V × I = 10 V × 2 A = 20 Watts.'
  },

  // Light Reflection & Refraction (Physics) - 5 questions
  {
    id: 'op-q1', lessonId: 'light-reflection-refraction', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'In the Law of Reflection, the angle of incidence is always equal to the:',
    options: ['Angle of refraction', 'Angle of reflection', '90 degrees', 'Critical angle'],
    answer: 'Angle of reflection',
    explanation: 'Angle i equals angle r, both measured from the normal.'
  },
  {
    id: 'op-q2', lessonId: 'light-reflection-refraction', subject: 'Physics', difficulty: 'Easy', type: 'true_false',
    prompt: 'Refraction happens because light changes speed when entering a new transparent medium.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Changing optical density alters light speed and bends the wave front.'
  },
  {
    id: 'op-q3', lessonId: 'light-reflection-refraction', subject: 'Physics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Angles of incidence and reflection are always measured relative to the perpendicular _______ line.',
    answer: 'normal',
    explanation: 'The normal is drawn at 90° to the mirror or boundary surface.'
  },
  {
    id: 'op-q4', lessonId: 'light-reflection-refraction', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which optical effect enables high-speed internet data to bounce inside fiber-optic glass cables?',
    options: ['Total Internal Reflection', 'Diffraction', 'Polarization', 'Dispersion only'],
    answer: 'Total Internal Reflection',
    explanation: 'Above the critical angle, light traps cleanly inside the glass fiber core.'
  },
  {
    id: 'op-q5', lessonId: 'light-reflection-refraction', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'When light passes from air (n = 1.0) into glass (n = 1.5), how does the ray bend?',
    options: ['Toward the normal', 'Away from the normal', 'Stops completely', 'Reflects 100% back'],
    answer: 'Toward the normal',
    explanation: 'Entering a denser medium slows light down, bending it closer to the normal.'
  },

  // Gravitation & Orbits (Physics) - 5 questions
  {
    id: 'gr-q1', lessonId: 'gravitation-orbits', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which quantity stays exactly the same whether an astronaut is on Earth or the Moon?',
    options: ['Weight', 'Mass', 'Gravitational acceleration', 'Air resistance'],
    answer: 'Mass',
    explanation: 'Mass is matter content (kg), independent of local gravity.'
  },
  {
    id: 'gr-q2', lessonId: 'gravitation-orbits', subject: 'Physics', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'Weight equals mass multiplied by gravitational field strength: W = m × _______.',
    answer: 'g',
    explanation: 'On Earth g is approximately 9.8 m/s^2.'
  },
  {
    id: 'gr-q3', lessonId: 'gravitation-orbits', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'If the distance between two planets doubles, what happens to the gravitational force between them?',
    options: ['Halves', 'Becomes 1/4 as strong', 'Doubles', 'Becomes 4x stronger'],
    answer: 'Becomes 1/4 as strong',
    explanation: 'Inverse-square law: 1 / 2^2 = 1/4.'
  },
  {
    id: 'gr-q4', lessonId: 'gravitation-orbits', subject: 'Physics', difficulty: 'Medium', type: 'true_false',
    prompt: 'Astronauts inside the International Space Station float because Earth has zero gravity at that height.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Earth gravity is still ~90% strong at ISS altitude; astronauts float because both they and the station are in continuous free-fall orbit!'
  },
  {
    id: 'gr-q5', lessonId: 'gravitation-orbits', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'A rock has mass 10 kg on Earth (g ≈ 9.8 m/s^2). What is its approximate weight on Earth?',
    options: ['10 N', '9.8 N', '98 N', '980 N'],
    answer: '98 N',
    explanation: 'W = m × g = 10 × 9.8 = 98 Newtons.'
  },

  // Thermodynamics (Physics) - 5 questions
  {
    id: 'th-q1', lessonId: 'thermodynamics-heat', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which mode of heat transfer brings warmth from the Sun across empty space to Earth?',
    options: ['Conduction', 'Convection', 'Radiation', 'Evaporation'],
    answer: 'Radiation',
    explanation: 'Thermal radiation travels as electromagnetic waves without needing any medium.'
  },
  {
    id: 'th-q2', lessonId: 'thermodynamics-heat', subject: 'Physics', difficulty: 'Easy', type: 'true_false',
    prompt: 'Heat flows naturally from a warmer object to a cooler object.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Spontaneous thermal flow reduces temperature differences.'
  },
  {
    id: 'th-q3', lessonId: 'thermodynamics-heat', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'Why does warm air rise above a heater while cooler air sinks to replace it?',
    options: ['Conduction', 'Convection', 'Nuclear fusion', 'Friction'],
    answer: 'Convection',
    explanation: 'Warmer fluids expand, become less dense, and rise in convection currents.'
  },
  {
    id: 'th-q4', lessonId: 'thermodynamics-heat', subject: 'Physics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'A measure of disorder or energy dispersal in thermodynamics is called _______.',
    answer: 'entropy',
    explanation: 'The Second Law states total entropy of an isolated system tends to increase.'
  },
  {
    id: 'th-q5', lessonId: 'thermodynamics-heat', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'Which law of thermodynamics directly expresses the Conservation of Energy?',
    options: ['Zeroth Law', 'First Law', 'Second Law', 'Third Law'],
    answer: 'First Law',
    explanation: 'Delta U = Q - W tracks conserved internal energy, heat, and work.'
  },

  // Magnetism & Electromagnetism (Physics) - 5 questions
  {
    id: 'em-q1', lessonId: 'acids-electromagnetism', subject: 'Physics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What happens when the North pole of one magnet approaches the North pole of another magnet?',
    options: ['They attract', 'They repel', 'They melt', 'Nothing happens'],
    answer: 'They repel',
    explanation: 'Like magnetic poles repel; opposite poles attract.'
  },
  {
    id: 'em-q2', lessonId: 'acids-electromagnetism', subject: 'Physics', difficulty: 'Easy', type: 'true_false',
    prompt: 'An electromagnet can be switched on and off by controlling electric current.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Cutting the current removes the magnetic field around the wire coil.'
  },
  {
    id: 'em-q3', lessonId: 'acids-electromagnetism', subject: 'Physics', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which device converts mechanical spinning motion into electrical energy using electromagnetic induction?',
    options: ['Generator', 'Electric heater', 'Battery', 'Resistor'],
    answer: 'Generator',
    explanation: 'Power plants and wind turbines spin generators to induce AC/DC electricity.'
  },
  {
    id: 'em-q4', lessonId: 'acids-electromagnetism', subject: 'Physics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Wrapping a current-carrying copper coil around an _______ core greatly boosts electromagnet strength.',
    answer: 'iron', acceptableAnswers: ['soft iron'],
    explanation: 'Soft iron concentrates magnetic flux lines strongly.'
  },
  {
    id: 'em-q5', lessonId: 'acids-electromagnetism', subject: 'Physics', difficulty: 'Hard', type: 'mcq',
    prompt: 'According to Faraday’s Law, an electric voltage is induced in a wire loop whenever:',
    options: ['The magnet sits completely still', 'Magnetic flux through the loop changes', 'Wire temperature drops', 'Resistance becomes infinite'],
    answer: 'Magnetic flux through the loop changes',
    explanation: 'Relative motion or changing magnetic field induces current.'
  },

  // Acids, Bases & pH (Chemistry) - 5 questions
  {
    id: 'ab-q1', lessonId: 'acids-bases-ph', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'What pH value corresponds to a purely neutral substance like pure water at 25°C?',
    options: ['0', '5', '7', '14'],
    answer: '7',
    explanation: 'pH 7 sits midway between acidic (<7) and basic (>7).'
  },
  {
    id: 'ab-q2', lessonId: 'acids-bases-ph', subject: 'Chemistry', difficulty: 'Easy', type: 'true_false',
    prompt: 'Acids turn blue litmus paper red.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Acids turn blue litmus red; bases turn red litmus blue.'
  },
  {
    id: 'ab-q3', lessonId: 'acids-bases-ph', subject: 'Chemistry', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'When an acid reacts with a base, they produce a salt and _______.',
    answer: 'water', acceptableAnswers: ['h2o'],
    explanation: 'Neutralization combines H+ and OH- into H2O plus a salt.'
  },
  {
    id: 'ab-q4', lessonId: 'acids-bases-ph', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'Lemon juice has pH 2 while black coffee has pH 5. Which is more acidic and by what factor of H+ concentration?',
    options: ['Coffee by 3x', 'Lemon juice by 3x', 'Lemon juice by 1,000x', 'Both equal'],
    answer: 'Lemon juice by 1,000x',
    explanation: 'Each pH step is 10x; 3 steps (5 - 2) equals 10^3 = 1,000 times more acidic.'
  },
  {
    id: 'ab-q5', lessonId: 'acids-bases-ph', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'What are the products when Hydrochloric acid (HCl) neutralizes Sodium hydroxide (NaOH)?',
    options: ['NaCl + H2O', 'Na2O + H2', 'Cl2 + NaH', 'CO2 + H2O'],
    answer: 'NaCl + H2O',
    explanation: 'HCl + NaOH -> NaCl (table salt) + H2O (water).'
  },

  // Chemical Bonding (Chemistry) - 5 questions
  {
    id: 'cb-q1', lessonId: 'chemical-bonding', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which type of chemical bond involves transferring electrons from one atom to another?',
    options: ['Covalent bond', 'Ionic bond', 'Hydrogen bridge', 'Metallic share'],
    answer: 'Ionic bond',
    explanation: 'Ionic bonds transfer electrons to create opposite cations and anions.'
  },
  {
    id: 'cb-q2', lessonId: 'chemical-bonding', subject: 'Chemistry', difficulty: 'Easy', type: 'true_false',
    prompt: 'Covalent bonds form when non-metal atoms share pairs of electrons.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Water (H2O) and carbon dioxide (CO2) share electrons covalently.'
  },
  {
    id: 'cb-q3', lessonId: 'chemical-bonding', subject: 'Chemistry', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Most main-group atoms seek _______ electrons in their outer valence shell for stability (the Octet Rule).',
    answer: '8', acceptableAnswers: ['eight'],
    explanation: 'A full octet mimics stable noble gas configurations.'
  },
  {
    id: 'cb-q4', lessonId: 'chemical-bonding', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'Table salt (NaCl) forms between Sodium (metal) and Chlorine (non-metal) via:',
    options: ['Ionic bonding', 'Covalent bonding', 'Nuclear fusion', 'Gravity'],
    answer: 'Ionic bonding',
    explanation: 'Na+ and Cl- ions attract into a crystalline salt lattice.'
  },
  {
    id: 'cb-q5', lessonId: 'chemical-bonding', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why does solid NaCl not conduct electricity, whereas salt dissolved in water does?',
    options: ['Dissolved ions move freely to carry charge', 'Water adds extra protons', 'Chlorine turns metallic', 'Electrons vanish'],
    answer: 'Dissolved ions move freely to carry charge',
    explanation: 'In solid crystals ions are locked; in aqueous or molten form mobile ions conduct current.'
  },

  // Chemical Reactions (Chemistry) - 5 questions
  {
    id: 'rx-q1', lessonId: 'periodic-trends', subject: 'Chemistry', difficulty: 'Easy', type: 'true_false',
    prompt: 'In a balanced chemical equation, total mass of reactants equals total mass of products.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Atoms are conserved and rearranged, never created or destroyed.'
  },
  {
    id: 'rx-q2', lessonId: 'periodic-trends', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'A chemical reaction that releases heat energy to its surroundings is called:',
    options: ['Endothermic', 'Exothermic', 'Isothermal', 'Static'],
    answer: 'Exothermic',
    explanation: 'Exo = outward; combustion and hand warmers are exothermic.'
  },
  {
    id: 'rx-q3', lessonId: 'periodic-trends', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'To balance a chemical equation, which numbers are you allowed to adjust?',
    options: ['Subscripts inside formulas', 'Coefficients in front of formulas', 'Atomic numbers', 'Charge signs'],
    answer: 'Coefficients in front of formulas',
    explanation: 'Changing subscripts alters the actual substance (e.g., H2O vs H2O2).'
  },
  {
    id: 'rx-q4', lessonId: 'periodic-trends', subject: 'Chemistry', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'A substance that speeds up a chemical reaction without being permanently consumed is a _______.',
    answer: 'catalyst',
    explanation: 'Catalysts lower activation energy without appearing in final products.'
  },
  {
    id: 'rx-q5', lessonId: 'periodic-trends', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'What type of reaction is 2H2O2 -> 2H2O + O2?',
    options: ['Synthesis', 'Decomposition', 'Combustion', 'Double replacement'],
    answer: 'Decomposition',
    explanation: 'One compound breaks down into simpler substances (AB -> A + B).'
  },

  // Organic Carbon Chemistry (Chemistry) - 5 questions
  {
    id: 'oc-q1', lessonId: 'organic-carbon-chemistry', subject: 'Chemistry', difficulty: 'Easy', type: 'mcq',
    prompt: 'How many covalent bonds does a carbon atom typically form?',
    options: ['1', '2', '4', '6'],
    answer: '4',
    explanation: 'Carbon has 4 valence electrons, giving it tetravalence.'
  },
  {
    id: 'oc-q2', lessonId: 'organic-carbon-chemistry', subject: 'Chemistry', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'The simplest alkane hydrocarbon with formula CH4 is _______.',
    answer: 'methane',
    explanation: 'Methane has 1 carbon bonded to 4 hydrogens.'
  },
  {
    id: 'oc-q3', lessonId: 'organic-carbon-chemistry', subject: 'Chemistry', difficulty: 'Medium', type: 'true_false',
    prompt: 'Polymers are giant molecules built by chaining together many small repeating monomer units.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Starch, proteins, DNA, and polyethylene are all polymers.'
  },
  {
    id: 'oc-q4', lessonId: 'organic-carbon-chemistry', subject: 'Chemistry', difficulty: 'Medium', type: 'mcq',
    prompt: 'Carbon’s ability to bond with itself into long chains and rings is called:',
    options: ['Catenation', 'Sublimation', 'Ionization', 'Distillation'],
    answer: 'Catenation',
    explanation: 'Strong C-C bonds enable diverse organic frameworks.'
  },
  {
    id: 'oc-q5', lessonId: 'organic-carbon-chemistry', subject: 'Chemistry', difficulty: 'Hard', type: 'mcq',
    prompt: 'Using the alkane formula CnH(2n+2), what is the molecular formula of Propane (n = 3)?',
    options: ['C3H6', 'C3H8', 'C3H4', 'C3H10'],
    answer: 'C3H8',
    explanation: '2(3) + 2 = 8 hydrogens -> C3H8.'
  },

  // Water Cycle (Science) - 7 questions
  {
    id: 'wc-q1', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'What process turns liquid ocean water into rising invisible water vapor?',
    options: ['Condensation', 'Evaporation', 'Precipitation', 'Freezing'],
    answer: 'Evaporation',
    explanation: 'Solar heating energizes surface water molecules to escape as gas.'
  },
  {
    id: 'wc-q2', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which process forms visible clouds when rising water vapor cools down?',
    options: ['Condensation', 'Transpiration', 'Runoff', 'Melting'],
    answer: 'Condensation',
    explanation: 'Cooling vapor condenses around tiny dust particles into droplets.'
  },
  {
    id: 'wc-q3', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'Rain, snow, sleet, and hail are all forms of precipitation.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Precipitation occurs whenever condensed water falls from clouds under gravity.'
  },
  {
    id: 'wc-q4', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Plants release water vapor into the atmosphere through their leaves in a process called _______.',
    answer: 'transpiration',
    explanation: 'Transpiration pulls moisture from roots up through xylem to stomata.'
  },
  {
    id: 'wc-q5', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'What natural energy source primarily powers the global water cycle?',
    options: ['The Moon', 'The Sun', 'Earthquakes', 'Windmills'],
    answer: 'The Sun',
    explanation: 'Solar radiation drives evaporation and atmospheric convection.'
  },
  {
    id: 'wc-q6', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Water droplets forming on the outside of a cold bottle on a humid afternoon demonstrate:',
    options: ['Evaporation', 'Condensation', 'Sublimation', 'Transpiration'],
    answer: 'Condensation',
    explanation: 'Warm room vapor cools against the cold glass and condenses into liquid drops.'
  },
  {
    id: 'wc-q7', lessonId: 'water-cycle', subject: 'Science', difficulty: 'Hard', type: 'short_answer',
    prompt: 'Trace one complete loop of a water droplet from the ocean back to the ocean.',
    answer: 'Ocean water evaporates with solar heat, cools and condenses into clouds, falls over land as rain (precipitation), and returns via rivers or groundwater aquifers.',
    keyPoints: ['Evaporation', 'Condensation into clouds', 'Precipitation & Runoff/Collection'],
    explanation: 'Water recycles continuously without leaving Earth’s closed hydrosphere.'
  },

  // States of Matter (Science) - 7 questions
  {
    id: 'sm-q1', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which state of matter keeps both a definite shape and a definite volume?',
    options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
    answer: 'Solid',
    explanation: 'Particles in solids lock into tight vibrating structures.'
  },
  {
    id: 'sm-q2', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which state of matter expands easily to fill the shape and volume of any container?',
    options: ['Solid', 'Liquid', 'Gas', 'Crystal'],
    answer: 'Gas',
    explanation: 'Gas particles fly apart freely with large spaces between them.'
  },
  {
    id: 'sm-q3', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'Liquids have a definite volume even though they take the shape of their container.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Liquids are nearly incompressible while flowing smoothly.'
  },
  {
    id: 'sm-q4', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Dry ice changing directly from solid CO2 into gas skips melting and is called _______.',
    answer: 'sublimation',
    explanation: 'Sublimation transitions straight from solid to gas.'
  },
  {
    id: 'sm-q5', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'What is the fourth state of matter made of superheated ionized gas inside stars and lightning?',
    options: ['Liquid crystal', 'Plasma', 'Vapor', 'Alloy'],
    answer: 'Plasma',
    explanation: 'Plasma contains free electrons and positive ions.'
  },
  {
    id: 'sm-q6', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why does temperature remain steady at 0°C while ice melts into water despite adding heat?',
    options: ['Heat goes into breaking intermolecular bonds (latent heat)', 'Thermometers freeze', 'Water destroys energy', 'Air blocks heat'],
    answer: 'Heat goes into breaking intermolecular bonds (latent heat)',
    explanation: 'Latent heat of fusion alters potential energy rather than temperature during phase change.'
  },
  {
    id: 'sm-q7', lessonId: 'states-of-matter', subject: 'Science', difficulty: 'Hard', type: 'true_false',
    prompt: 'Increasing pressure generally lowers the boiling point of water.',
    options: ['True', 'False'],
    answer: 'False',
    explanation: 'Higher pressure raises the boiling point (that is how pressure cookers cook faster!).'
  },

  // Ecosystems & Food Chains (Science) - 7 questions
  {
    id: 'ec-q1', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Green plants and algae that make their own food using sunlight are called:',
    options: ['Producers', 'Primary Consumers', 'Decomposers', 'Predators'],
    answer: 'Producers',
    explanation: 'Producers convert solar energy into food for the entire ecosystem.'
  },
  {
    id: 'ec-q2', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Fungi and bacteria that break down dead leaves and return minerals to soil are:',
    options: ['Producers', 'Herbivores', 'Decomposers', 'Abiotic factors'],
    answer: 'Decomposers',
    explanation: 'Decomposers complete nature’s nutrient recycling loop.'
  },
  {
    id: 'ec-q3', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'Sunlight, temperature, and water are examples of abiotic (non-living) ecosystem factors.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Biotic means living; abiotic means non-living physical factors.'
  },
  {
    id: 'ec-q4', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Roughly _______ percent of energy passes from one trophic level to the next.',
    answer: '10', acceptableAnswers: ['ten'],
    explanation: 'The 10% energy rule leaves ~90% used for metabolism and heat.'
  },
  {
    id: 'ec-q5', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'If plants capture 5,000 J of energy, roughly how much reaches secondary consumers (2 steps up)?',
    options: ['5,000 J', '500 J', '50 J', '5 J'],
    answer: '50 J',
    explanation: '5,000 -> 500 (primary consumer) -> 50 J (secondary consumer).'
  },
  {
    id: 'ec-q6', lessonId: 'ecosystems-food-chains', subject: 'Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'Why are apex predators much less numerous than plants in most ecosystems?',
    options: ['Energy drops sharply at each trophic level', 'Plants block sunlight', 'Predators hibernate all year', 'Soil only feeds trees'],
    answer: 'Energy drops sharply at each trophic level',
    explanation: 'Because ~90% of energy dissipates per step, top levels support smaller biomass.'
  },

  // Earth Rocks & Plate Tectonics (Science) - 5 questions
  {
    id: 'rk-q1', lessonId: 'earth-rocks-minerals', subject: 'Science', difficulty: 'Easy', type: 'mcq',
    prompt: 'Which rock family forms when molten magma or lava cools and solidifies?',
    options: ['Igneous', 'Sedimentary', 'Metamorphic', 'Limestone'],
    answer: 'Igneous',
    explanation: 'Igneous rocks crystallize directly from molten rock.'
  },
  {
    id: 'rk-q2', lessonId: 'earth-rocks-minerals', subject: 'Science', difficulty: 'Easy', type: 'true_false',
    prompt: 'Fossils are most commonly preserved inside sedimentary rocks.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Gentle sediment burial preserves skeletons and imprints unlike molten lava.'
  },
  {
    id: 'rk-q3', lessonId: 'earth-rocks-minerals', subject: 'Science', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Existing rock transformed deep underground by extreme heat and pressure without melting becomes _______ rock.',
    answer: 'metamorphic',
    explanation: 'Marble and slate are classic metamorphic rocks.'
  },
  {
    id: 'rk-q4', lessonId: 'earth-rocks-minerals', subject: 'Science', difficulty: 'Medium', type: 'mcq',
    prompt: 'Which tectonic plate boundary builds tall mountain ranges like the Himalayas?',
    options: ['Convergent collision', 'Divergent pull-apart', 'Static core', 'Sublimation'],
    answer: 'Convergent collision',
    explanation: 'Colliding continental plates crumple and uplift crust.'
  },
  {
    id: 'rk-q5', lessonId: 'earth-rocks-minerals', subject: 'Science', difficulty: 'Hard', type: 'mcq',
    prompt: 'What drives the slow movement of Earth’s tectonic plates over the mantle?',
    options: ['Mantle thermal convection', 'Ocean waves', 'Moonlight', 'Wind erosion'],
    answer: 'Mantle thermal convection',
    explanation: 'Heat rising from Earth’s interior circulates mantle rock slowly.'
  },

  // Linear Equations (Mathematics) - 5 questions
  {
    id: 'ln-q1', lessonId: 'linear-equations', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'In y = 3x + 5, what is the slope of the line?',
    options: ['3', '5', '8', 'x'],
    answer: '3',
    explanation: 'In y = mx + b, m = 3 is the slope and b = 5 is the y-intercept.'
  },
  {
    id: 'ln-q2', lessonId: 'linear-equations', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'Where does y = 2x - 4 cross the vertical y-axis?',
    options: ['(0, 2)', '(0, -4)', '(2, 0)', '(-4, 0)'],
    answer: '(0, -4)',
    explanation: 'Setting x = 0 yields y = -4.'
  },
  {
    id: 'ln-q3', lessonId: 'linear-equations', subject: 'Mathematics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'Find the slope of the line passing through (1, 2) and (4, 11): m = _______.',
    answer: '3',
    explanation: '(11 - 2) / (4 - 1) = 9 / 3 = 3.'
  },
  {
    id: 'ln-q4', lessonId: 'linear-equations', subject: 'Mathematics', difficulty: 'Medium', type: 'true_false',
    prompt: 'Two distinct lines y = 4x + 1 and y = 4x - 7 are parallel.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Both lines have equal slope m = 4 and different y-intercepts.'
  },
  {
    id: 'ln-q5', lessonId: 'linear-equations', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'What is the slope of a line perpendicular to y = 2x + 3?',
    options: ['2', '-2', '-0.5', '0.5'],
    answer: '-0.5',
    explanation: 'Perpendicular slopes multiply to -1: 2 × (-1/2) = -1.'
  },

  // Quadratic Equations (Mathematics) - 5 questions
  {
    id: 'qd-q1', lessonId: 'quadratic-equations', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What U-shaped curve is produced by graphing y = x^2?',
    options: ['Circle', 'Parabola', 'Straight line', 'Hyperbola'],
    answer: 'Parabola',
    explanation: 'Quadratic functions graph as symmetric parabolas.'
  },
  {
    id: 'qd-q2', lessonId: 'quadratic-equations', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What are the roots (solutions) of (x - 3)(x + 2) = 0?',
    options: ['3 and -2', '-3 and 2', '3 and 2', '0 and 6'],
    answer: '3 and -2',
    explanation: 'Setting each factor to 0 gives x = 3 or x = -2.'
  },
  {
    id: 'qd-q3', lessonId: 'quadratic-equations', subject: 'Mathematics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'The expression b^2 - 4ac inside the quadratic formula is called the _______.',
    answer: 'discriminant',
    explanation: 'The discriminant reveals the count and type of roots.'
  },
  {
    id: 'qd-q4', lessonId: 'quadratic-equations', subject: 'Mathematics', difficulty: 'Medium', type: 'true_false',
    prompt: 'When the discriminant b^2 - 4ac equals zero, the quadratic equation has exactly one repeated real root.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'The parabola touches the x-axis right at its vertex.'
  },
  {
    id: 'qd-q5', lessonId: 'quadratic-equations', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'Solve x^2 - 7x + 12 = 0:',
    options: ['x = 3, 4', 'x = -3, -4', 'x = 2, 6', 'x = 1, 12'],
    answer: 'x = 3, 4',
    explanation: '(x - 3)(x - 4) = 0 because (-3)+(-4)=-7 and (-3)(-4)=12.'
  },

  // Probability (Mathematics) - 5 questions
  {
    id: 'pb-q1', lessonId: 'probability-basics', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is the probability of rolling an even number on a fair 6-sided die?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    answer: '1/2',
    explanation: '3 even outcomes {2, 4, 6} out of 6 = 3/6 = 1/2.'
  },
  {
    id: 'pb-q2', lessonId: 'probability-basics', subject: 'Mathematics', difficulty: 'Easy', type: 'true_false',
    prompt: 'The probability of an impossible event is 0 and a certain event is 1.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'All valid probabilities fall inside [0, 1].'
  },
  {
    id: 'pb-q3', lessonId: 'probability-basics', subject: 'Mathematics', difficulty: 'Medium', type: 'fill_blank',
    prompt: 'If the probability of rain tomorrow is 0.35, the probability of NO rain is _______.',
    answer: '0.65',
    explanation: 'Complement rule: 1 - 0.35 = 0.65.'
  },
  {
    id: 'pb-q4', lessonId: 'probability-basics', subject: 'Mathematics', difficulty: 'Medium', type: 'mcq',
    prompt: 'You flip two fair coins. What is the probability of getting Heads on both?',
    options: ['1/2', '1/4', '1/8', '3/4'],
    answer: '1/4',
    explanation: 'Independent events multiply: 1/2 × 1/2 = 1/4.'
  },
  {
    id: 'pb-q5', lessonId: 'probability-basics', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'In how many ways can 3 students stand in a line for 1st, 2nd, and 3rd position?',
    options: ['3', '6', '9', '27'],
    answer: '6',
    explanation: '3! = 3 × 2 × 1 = 6 permutations.'
  },

  // Calculus Derivatives (Mathematics) - 5 questions
  {
    id: 'cd-q1', lessonId: 'calculus-derivatives', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'What is the derivative of a constant number like f(x) = 42?',
    options: ['42', '1', '0', '42x'],
    answer: '0',
    explanation: 'A constant line has zero slope everywhere.'
  },
  {
    id: 'cd-q2', lessonId: 'calculus-derivatives', subject: 'Mathematics', difficulty: 'Medium', type: 'mcq',
    prompt: 'Using the Power Rule, what is d/dx (x^4)?',
    options: ['x^3', '4x^3', '4x^4', '3x^4'],
    answer: '4x^3',
    explanation: 'Bring down exponent 4 and subtract 1: 4x^(4-1) = 4x^3.'
  },
  {
    id: 'cd-q3', lessonId: 'calculus-derivatives', subject: 'Mathematics', difficulty: 'Medium', type: 'true_false',
    prompt: 'A derivative represents the instantaneous rate of change (tangent slope) of a curve.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Derivatives generalize slope from straight lines to smooth curves.'
  },
  {
    id: 'cd-q4', lessonId: 'calculus-derivatives', subject: 'Mathematics', difficulty: 'Hard', type: 'fill_blank',
    prompt: 'If position s(t) = 3t^2, the velocity function v(t) = s\'(t) = _______.',
    answer: '6t',
    explanation: '3 × 2t^1 = 6t.'
  },
  {
    id: 'cd-q5', lessonId: 'calculus-derivatives', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'At a local maximum or minimum of a smooth function, the derivative f\'(x) is equal to:',
    options: ['Infinity', '1', '0', '-1'],
    answer: '0',
    explanation: 'The tangent line is horizontal (slope = 0) at smooth turning points.'
  },

  // Trigonometry (Mathematics) - 5 questions
  {
    id: 'tr-q1', lessonId: 'trigonometry-basics', subject: 'Mathematics', difficulty: 'Easy', type: 'mcq',
    prompt: 'In SOH-CAH-TOA, Sine of an angle equals:',
    options: ['Adjacent / Hypotenuse', 'Opposite / Hypotenuse', 'Opposite / Adjacent', 'Hypotenuse / Opposite'],
    answer: 'Opposite / Hypotenuse',
    explanation: 'SOH = Sine is Opposite over Hypotenuse.'
  },
  {
    id: 'tr-q2', lessonId: 'trigonometry-basics', subject: 'Mathematics', difficulty: 'Easy', type: 'fill_blank',
    prompt: 'What is the exact value of tan(45°)? _______',
    answer: '1',
    explanation: 'At 45°, opposite and adjacent sides of a right triangle are equal, so ratio = 1.'
  },
  {
    id: 'tr-q3', lessonId: 'trigonometry-basics', subject: 'Mathematics', difficulty: 'Medium', type: 'mcq',
    prompt: 'What is the value of sin(30°)?',
    options: ['0', '0.5', '1', 'sqrt(3)/2'],
    answer: '0.5',
    explanation: 'In a 30-60-90 triangle, the side opposite 30° is half the hypotenuse.'
  },
  {
    id: 'tr-q4', lessonId: 'trigonometry-basics', subject: 'Mathematics', difficulty: 'Medium', type: 'true_false',
    prompt: 'The Pythagorean trigonometric identity states that sin^2(θ) + cos^2(θ) = 1 for every angle θ.',
    options: ['True', 'False'],
    answer: 'True',
    explanation: 'Dividing a^2 + b^2 = c^2 by c^2 yields (a/c)^2 + (b/c)^2 = 1.'
  },
  {
    id: 'tr-q5', lessonId: 'trigonometry-basics', subject: 'Mathematics', difficulty: 'Hard', type: 'mcq',
    prompt: 'You stand 10 m from a building and look up at its roof at 45°. Ignoring eye height, how tall is the building?',
    options: ['5 m', '10 m', '14.1 m', '20 m'],
    answer: '10 m',
    explanation: 'height = 10 × tan(45°) = 10 × 1 = 10 m.'
  }
];
