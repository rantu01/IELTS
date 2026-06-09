export const listeningTest1 = {
  id: 'mock-test-01',
  type: 'listening',
  title: 'Mock Test 01',
  totalQuestions: 40,
  parts: [
    {
      id: 'part-1',
      number: 1,
      title: 'Part 1',
      instructions: 'Complete the notes below. Write ONE WORD ONLY and/or A NUMBER.',
      context: 'You will hear a telephone conversation between a customer and a car rental agency.',
      questions: [
        {
          id: 'l1q1',
          number: 1,
          type: 'fill-blank',
          label: 'Contact Number',
          textBefore: null,
          textAfter: null,
          answer: '07700900123'
        },
        {
          id: 'l1q2',
          number: 2,
          type: 'fill-blank',
          label: 'Send Written Quote By',
          textBefore: 'Send Written Quote By',
          textAfter: null,
          answer: 'Friday'
        },
        {
          id: 'l1q3',
          number: 3,
          type: 'fill-blank',
          label: 'Price For Renting',
          textBefore: 'Price For Renting',
          textAfter: 'per day',
          answer: '45'
        },
        {
          id: 'l1q4',
          number: 4,
          type: 'fill-blank',
          label: 'Car Model Preferred',
          textBefore: 'Car Model Preferred',
          textAfter: null,
          answer: 'Toyota'
        },
        {
          id: 'l1q5',
          number: 5,
          type: 'fill-blank',
          label: 'Number Of Days',
          textBefore: 'Number Of Days',
          textAfter: 'days',
          answer: '7'
        },
        {
          id: 'l1q6',
          number: 6,
          type: 'fill-blank',
          label: 'Pick Up Location',
          textBefore: 'Pick Up Location',
          textAfter: null,
          answer: 'Airport'
        },
        {
          id: 'l1q7',
          number: 7,
          type: 'fill-blank',
          label: 'Special Requirements',
          textBefore: 'Special Requirements',
          textAfter: null,
          answer: 'baby seat'
        },
        {
          id: 'l1q8',
          number: 8,
          type: 'fill-blank',
          label: 'Insurance Type',
          textBefore: 'Insurance Type',
          textAfter: null,
          answer: 'comprehensive'
        },
        {
          id: 'l1q9',
          number: 9,
          type: 'fill-blank',
          label: 'Drivers Age',
          textBefore: 'Driver\'s Age',
          textAfter: null,
          answer: '32'
        },
        {
          id: 'l1q10',
          number: 10,
          type: 'fill-blank',
          label: 'Payment Method',
          textBefore: 'Payment Method',
          textAfter: null,
          answer: 'credit card'
        }
      ]
    },
    {
      id: 'part-2',
      number: 2,
      title: 'Part 2',
      instructions: 'Choose the correct letter, A, B or C.',
      context: 'You will hear a tour guide giving information about a museum.',
      questions: [
        { id: 'l2q11', number: 11, type: 'multiple-choice', question: 'The museum was established in:', options: ['1875', '1890', '1905'], answer: 0 },
        { id: 'l2q12', number: 12, type: 'multiple-choice', question: 'How many galleries does the museum have?', options: ['10', '12', '15'], answer: 1 },
        { id: 'l2q13', number: 13, type: 'multiple-choice', question: 'Admission is free on:', options: ['Mondays', 'Tuesdays', 'Wednesdays'], answer: 1 },
        { id: 'l2q14', number: 14, type: 'multiple-choice', question: 'The guided tour lasts:', options: ['45 minutes', '60 minutes', '90 minutes'], answer: 1 },
        { id: 'l2q15', number: 15, type: 'multiple-choice', question: 'The museum cafe serves:', options: ['Italian cuisine', 'French cuisine', 'Local cuisine'], answer: 2 },
        { id: 'l2q16', number: 16, type: 'multiple-choice', question: 'Photography is not allowed in the:', options: ['Sculpture gallery', 'Textile gallery', 'Modern Art gallery'], answer: 1 },
        { id: 'l2q17', number: 17, type: 'multiple-choice', question: 'The museum shop is near the:', options: ['Entrance', 'Cafe', 'Exit'], answer: 0 },
        { id: 'l2q18', number: 18, type: 'multiple-choice', question: 'The special exhibition is about:', options: ['Renaissance Art', 'Space Exploration', 'Ocean Life'], answer: 1 },
        { id: 'l2q19', number: 19, type: 'multiple-choice', question: 'The museum is closed on:', options: ['Christmas Day', 'New Year', 'Easter'], answer: 0 },
        { id: 'l2q20', number: 20, type: 'multiple-choice', question: 'Audio guides are available in:', options: ['4 languages', '6 languages', '8 languages'], answer: 2 }
      ]
    },
    {
      id: 'part-3',
      number: 3,
      title: 'Part 3',
      instructions: 'What is each speaker\'s opinion about the project? Choose your answers from the box and write the correct letter, A-E.',
      context: 'You will hear three students discussing their group project.',
      questions: [
        { id: 'l3q21', number: 21, type: 'matching', question: 'Sarah thinks the project needs:', options: ['More research', 'Better structure', 'More visuals', 'Simpler language', 'More data'], answer: 1 },
        { id: 'l3q22', number: 22, type: 'matching', question: 'Mike believes they should focus on:', options: ['More research', 'Better structure', 'More visuals', 'Simpler language', 'More data'], answer: 0 },
        { id: 'l3q23', number: 23, type: 'matching', question: 'Emma suggests adding:', options: ['More research', 'Better structure', 'More visuals', 'Simpler language', 'More data'], answer: 2 },
        { id: 'l3q24', number: 24, type: 'matching', question: 'James recommends using:', options: ['More research', 'Better structure', 'More visuals', 'Simpler language', 'More data'], answer: 3 },
        { id: 'l3q25', number: 25, type: 'matching', question: 'They all agree on needing:', options: ['More research', 'Better structure', 'More visuals', 'Simpler language', 'More data'], answer: 4 },
        { id: 'l3q26', number: 26, type: 'short-answer', question: 'When is the presentation deadline?', answer: 'March 29' },
        { id: 'l3q27', number: 27, type: 'short-answer', question: 'Who is their faculty advisor?', answer: 'Dr. Brown' },
        { id: 'l3q28', number: 28, type: 'short-answer', question: 'How many participants do they need?', answer: '100' },
        { id: 'l3q29', number: 29, type: 'short-answer', question: 'What software will they use for analysis?', answer: 'SPSS' },
        { id: 'l3q30', number: 30, type: 'short-answer', question: 'Which day do they meet every week?', answer: 'Wednesday' }
      ]
    },
    {
      id: 'part-4',
      number: 4,
      title: 'Part 4',
      instructions: 'Complete the sentences below. Write ONE WORD ONLY for each answer.',
      context: 'You will hear a lecture on marine biology.',
      questions: [
        { id: 'l4q31', number: 31, type: 'fill-blank', label: 'Coral reefs cover less than', textBefore: 'Coral reefs cover less than', textAfter: '% of the ocean floor', answer: '1' },
        { id: 'l4q32', number: 32, type: 'fill-blank', label: 'Coral bleaching is caused by rising', textBefore: 'Coral bleaching is caused by rising', textAfter: null, answer: 'temperature' },
        { id: 'l4q33', number: 33, type: 'fill-blank', label: 'The Great Barrier Reef is in', textBefore: 'The Great Barrier Reef is off the coast of', textAfter: null, answer: 'Australia' },
        { id: 'l4q34', number: 34, type: 'fill-blank', label: 'Symbiotic algae provide energy', textBefore: 'Symbiotic algae provide corals with', textAfter: '% of their energy', answer: '90' },
        { id: 'l4q35', number: 35, type: 'fill-blank', label: 'The reef stretches over', textBefore: 'The Great Barrier Reef stretches over', textAfter: 'km', answer: '2300' },
        { id: 'l4q36', number: 36, type: 'fill-blank', label: 'Ocean acidification reduces', textBefore: 'Ocean acidification reduces coral', textAfter: 'rates', answer: 'growth' },
        { id: 'l4q37', number: 37, type: 'fill-blank', label: 'Marine protected areas increase coral cover by', textBefore: 'Marine protected areas have increased coral cover by', textAfter: '%', answer: '20' },
        { id: 'l4q38', number: 38, type: 'fill-blank', label: 'Which organization leads conservation?', textBefore: 'Which organization leads coral reef conservation efforts?', textAfter: null, answer: 'IUCN' },
        { id: 'l4q39', number: 39, type: 'fill-blank', label: 'The main threat is', textBefore: 'The main threat to coral reefs is climate', textAfter: null, answer: 'change' },
        { id: 'l4q40', number: 40, type: 'fill-blank', label: 'Number of marine species depending on reefs', textBefore: 'Approximately', textAfter: '% of marine species depend on coral reefs', answer: '25' }
      ]
    }
  ]
};

export const getTestById = (id) => {
  const tests = [listeningTest1];
  return tests.find(t => t.id === id) || null;
};
