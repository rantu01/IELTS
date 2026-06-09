export const listeningMockTest = {
  id: 'listening-mock-01',
  title: 'Mock Test - 01',
  type: 'listening',
  totalDuration: 31,
  audioUrl: '/audio/ielts-listening-test.mp3',
  isMockTestEnvironment: true,
  parts: [
    {
      id: 'part-1',
      number: 1,
      title: 'Part 1',
      totalQuestions: 10,
      answered: 0,
    },
    {
      id: 'part-2',
      number: 2,
      title: 'Part 2',
      totalQuestions: 10,
      answered: 0,
    },
    {
      id: 'part-3',
      number: 3,
      title: 'Part 3',
      totalQuestions: 10,
      answered: 0,
    },
    {
      id: 'part-4',
      number: 4,
      title: 'Part 4',
      instruction: 'Listen and answer questions 31 - 40.',
      totalQuestions: 10,
      answered: 0,
      sections: [
        {
          id: 'section-note',
          type: 'note-completion',
          title: 'History of time-measurement',
          instruction: 'Complete the notes below. Write ONE WORD ONLY for each answer.',
          subSections: [
            {
              title: 'Primitive measurements by observing',
              items: [
                {
                  id: 'item-31-32',
                  parts: [
                    { type: 'text', value: 'The ' },
                    { type: 'input', id: 'l4q31', number: 31 },
                    { type: 'text', value: ' and the ' },
                    { type: 'input', id: 'l4q32', number: 32 },
                    { type: 'text', value: ' behaviour.' },
                  ],
                },
                {
                  id: 'item-33',
                  parts: [
                    { type: 'text', value: 'Early civilisations tracked ' },
                    { type: 'input', id: 'l4q33', number: 33 },
                    { type: 'text', value: ' patterns.' },
                  ],
                },
              ],
            },
            {
              title: 'Precise measurements',
              items: [
                {
                  id: 'item-34',
                  parts: [
                    { type: 'text', value: 'The ' },
                    { type: 'input', id: 'l4q34', number: 34 },
                    { type: 'text', value: ' clock enabled standardised hours.' },
                  ],
                },
                {
                  id: 'item-35',
                  parts: [
                    { type: 'input', id: 'l4q35', number: 35 },
                    { type: 'text', value: ' technology improved accuracy dramatically.' },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'section-table',
          type: 'table-completion',
          title: 'Time Measurement Devices',
          instruction: 'Complete the table below. Write ONE WORD ONLY for each answer.',
          headers: ['Time Keeper', 'Disadvantages'],
          rows: [
            [
              { parts: [{ type: 'input', id: 'l4q36', number: 36 }, { type: 'text', value: ' (sun clock)' }] },
              { parts: [{ type: 'text', value: 'Relies on ' }, { type: 'input', id: 'l4q37', number: 37 }, { type: 'text', value: ' conditions' }] },
            ],
            [
              { parts: [{ type: 'text', value: 'Water clock' }] },
              { parts: [{ type: 'input', id: 'l4q38', number: 38 }, { type: 'text', value: ' caused significant drift' }] },
            ],
            [
              { parts: [{ type: 'input', id: 'l4q39', number: 39 }] },
              { parts: [{ type: 'text', value: 'Difficult to ' }, { type: 'input', id: 'l4q40', number: 40 }, { type: 'text', value: ' accurately' }] },
            ],
          ],
        },
      ],
    },
  ],
  questions: [
    { id: 'l4q31', number: 31, section: 'note', answer: 'sun' },
    { id: 'l4q32', number: 32, section: 'note', answer: 'stellar' },
    { id: 'l4q33', number: 33, section: 'note', answer: 'seasonal' },
    { id: 'l4q34', number: 34, section: 'note', answer: 'mechanical' },
    { id: 'l4q35', number: 35, section: 'note', answer: 'pendulum' },
    { id: 'l4q36', number: 36, section: 'table', answer: 'sundial' },
    { id: 'l4q37', number: 37, section: 'table', answer: 'weather' },
    { id: 'l4q38', number: 38, section: 'table', answer: 'evaporation' },
    { id: 'l4q39', number: 39, section: 'table', answer: 'hourglass' },
    { id: 'l4q40', number: 40, section: 'table', answer: 'calibrate' },
  ],
};

export const questionIds = listeningMockTest.questions.map(q => q.id);
