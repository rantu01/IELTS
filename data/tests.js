export const tests = [
  {
    id: 'listening-1',
    type: 'listening',
    title: 'IELTS Listening Mock Test 1',
    subtitle: 'Full Listening Test',
    category: 'academic',
    duration: 40,
    totalQuestions: 40,
    difficulty: 'medium',
    sections: [
      {
        id: 'listening-s1',
        title: 'Section 1: Conversation',
        instructions: 'Listen to a conversation between a student and a librarian. Answer questions 1-10.',
        audioUrl: '/audio/listening-1-s1.mp3',
        startQuestion: 1,
        endQuestion: 10,
        questions: [
          { id: 'l1q1', question: 'What time does the library open on weekdays?', options: ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The librarian states the library opens at 9:00 AM from Monday to Friday.' },
          { id: 'l1q2', question: 'How many books can a student borrow at a time?', options: ['4', '6', '8', '10'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Students can borrow up to 8 books simultaneously.' },
          { id: 'l1q3', question: 'The student is looking for books on', options: ['History', 'Biology', 'Engineering', 'Economics'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The student mentions she needs books for her Biology course.' },
          { id: 'l1q4', question: 'Where is the Biology section located?', options: ['Ground Floor', 'First Floor', 'Second Floor', 'Basement'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The Biology section is on the first floor, Room 102.' },
          { id: 'l1q5', question: 'The library closes at ___ on weekends.', options: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Weekend closing time is 6:00 PM.' },
          { id: 'l1q6', question: 'Students need a ___ to use the photocopier.', options: ['library card', 'student ID', 'special token', 'password'], correctAnswer: 2, type: 'multiple-choice', explanation: 'A special token is required to operate the photocopier.' },
          { id: 'l1q7', question: 'The fine for overdue books is ___ per day.', options: ['$0.50', '$1.00', '$1.50', '$2.00'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The overdue fine is 50 cents per day per book.' },
          { id: 'l1q8', question: 'How long is the loan period for reference books?', options: ['1 week', '2 weeks', '3 weeks', 'Overnight only'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Reference books can only be borrowed overnight.' },
          { id: 'l1q9', question: 'The library has a ___ section for quiet study.', options: ['basement', 'attic', 'mezzanine', 'annex'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The mezzanine floor is designated for quiet study.' },
          { id: 'l1q10', question: 'What event is happening at the library next week?', options: ['Book sale', 'Author talk', 'Film screening', 'Workshop'], correctAnswer: 1, type: 'multiple-choice', explanation: 'An author talk is scheduled for next Thursday evening.' },
        ]
      },
      {
        id: 'listening-s2',
        title: 'Section 2: Monologue',
        instructions: 'Listen to a tour guide describing a museum. Answer questions 11-20.',
        audioUrl: '/audio/listening-1-s2.mp3',
        startQuestion: 11,
        endQuestion: 20,
        questions: [
          { id: 'l1q11', question: 'The museum was founded in ___.', options: ['1850', '1875', '1900', '1925'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The museum was established in 1875.' },
          { id: 'l1q12', question: 'How many galleries does the museum have?', options: ['8', '10', '12', '15'], correctAnswer: 2, type: 'multiple-choice', explanation: 'There are 12 galleries spread across three floors.' },
          { id: 'l1q13', question: 'The Egyptian exhibit is in Gallery ___.', options: ['3', '4', '5', '6'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The Egyptian collection is displayed in Gallery 5.' },
          { id: 'l1q14', question: 'Admission is free on ___.', options: ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Free admission is offered every Tuesday.' },
          { id: 'l1q15', question: 'The guided tour lasts ___ minutes.', options: ['30', '45', '60', '90'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Each guided tour is approximately 60 minutes.' },
          { id: 'l1q16', question: 'The museum cafe serves ___ cuisine.', options: ['Italian', 'French', 'International', 'Local'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The cafe specializes in local cuisine.' },
          { id: 'l1q17', question: 'Photography is not allowed in the ___ gallery.', options: ['Modern Art', 'Sculpture', 'Photography', 'Textile'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Flash photography is prohibited in the Textile gallery.' },
          { id: 'l1q18', question: 'The museum shop is located near the ___.', options: ['entrance', 'cafe', 'exit', 'information desk'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The gift shop is situated near the main entrance.' },
          { id: 'l1q19', question: 'The special exhibition this month is about ___.', options: ['Ancient Rome', 'Renaissance Art', 'Space Exploration', 'Ocean Life'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The current special exhibition explores space exploration.' },
          { id: 'l1q20', question: 'The museum is closed on ___.', options: ['Christmas Day', 'New Year', 'Easter', 'Thanksgiving'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The museum is closed on Christmas Day.' },
        ]
      },
      {
        id: 'listening-s3',
        title: 'Section 3: Discussion',
        instructions: 'Listen to students discussing a research project. Answer questions 21-30.',
        audioUrl: '/audio/listening-1-s3.mp3',
        startQuestion: 21,
        endQuestion: 30,
        questions: [
          { id: 'l1q21', question: 'The research project is about ___.', options: ['Climate Change', 'Urban Planning', 'Public Health', 'Education'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The project focuses on public health in urban areas.' },
          { id: 'l1q22', question: 'How many participants are needed for the survey?', options: ['50', '100', '150', '200'], correctAnswer: 1, type: 'multiple-choice', explanation: 'They need at least 100 survey participants.' },
          { id: 'l1q23', question: 'The deadline for the first draft is ___.', options: ['March 15', 'March 22', 'March 29', 'April 5'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The first draft is due on March 29.' },
          { id: 'l1q24', question: 'Who is their faculty advisor?', options: ['Dr. Smith', 'Dr. Jones', 'Dr. Williams', 'Dr. Brown'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Dr. Brown is supervising their research.' },
          { id: 'l1q25', question: 'They plan to use ___ for data analysis.', options: ['Excel', 'SPSS', 'Python', 'R'], correctAnswer: 1, type: 'multiple-choice', explanation: 'SPSS will be used for statistical analysis.' },
          { id: 'l1q26', question: 'The group meets every ___.', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], correctAnswer: 2, type: 'multiple-choice', explanation: 'They meet every Wednesday afternoon.' },
          { id: 'l1q27', question: 'The library has ___ copies of the required textbook.', options: ['2', '3', '4', '5'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Only 2 copies are available in the library.' },
          { id: 'l1q28', question: 'The presentation will be ___ minutes long.', options: ['10', '15', '20', '25'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Each group gets 20 minutes for their presentation.' },
          { id: 'l1q29', question: 'They will collect data through ___.', options: ['Online surveys', 'Interviews', 'Focus groups', 'Experiments'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Data will be collected via online surveys.' },
          { id: 'l1q30', question: 'The main challenge they anticipate is ___.', options: ['Budget', 'Time management', 'Participant recruitment', 'Technical issues'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Finding enough participants is their main concern.' },
        ]
      },
      {
        id: 'listening-s4',
        title: 'Section 4: Lecture',
        instructions: 'Listen to a lecture about marine biology. Answer questions 31-40.',
        audioUrl: '/audio/listening-1-s4.mp3',
        startQuestion: 31,
        endQuestion: 40,
        questions: [
          { id: 'l1q31', question: 'The lecture focuses on ___ ecosystems.', options: ['Coral Reef', 'Deep Sea', 'Coastal', 'Polar'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The lecture specifically addresses coral reef ecosystems.' },
          { id: 'l1q32', question: 'Coral reefs cover less than ___% of the ocean floor.', options: ['0.1', '0.5', '1', '2'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Coral reefs cover less than 1% of the ocean floor.' },
          { id: 'l1q33', question: 'Approximately ___% of marine species live in coral reefs.', options: ['10', '25', '50', '75'], correctAnswer: 1, type: 'multiple-choice', explanation: 'About 25% of marine species depend on coral reefs.' },
          { id: 'l1q34', question: 'Coral bleaching is caused by rising ___.', options: ['acidity', 'temperature', 'pollution', 'salinity'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Rising water temperatures cause coral bleaching.' },
          { id: 'l1q35', question: 'The Great Barrier Reef is off the coast of ___.', options: ['Brazil', 'Thailand', 'Australia', 'Indonesia'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The Great Barrier Reef is located off Australia\'s northeast coast.' },
          { id: 'l1q36', question: 'Symbiotic algae provide corals with ___% of their energy.', options: ['50', '60', '70', '90'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Corals receive up to 90% of their energy from symbiotic algae.' },
          { id: 'l1q37', question: 'The largest coral reef system stretches over ___ km.', options: ['1000', '1500', '2000', '2300'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The Great Barrier Reef extends over 2,300 kilometers.' },
          { id: 'l1q38', question: 'Ocean acidification reduces coral ___ rates.', options: ['growth', 'reproduction', 'feeding', 'migration'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Acidification significantly slows coral growth rates.' },
          { id: 'l1q39', question: 'Marine protected areas have increased coral cover by ___%.', options: ['10', '20', '30', '40'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Studies show a 20% increase in coral cover within protected areas.' },
          { id: 'l1q40', question: 'Which organization is leading reef conservation efforts?', options: ['UNEP', 'WWF', 'IUCN', 'UNESCO'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The IUCN leads major coral reef conservation initiatives.' },
        ]
      },
    ]
  },
  {
    id: 'listening-2',
    type: 'listening',
    title: 'IELTS Listening Mock Test 2',
    subtitle: 'Full Listening Test',
    category: 'academic',
    duration: 40,
    totalQuestions: 40,
    difficulty: 'medium',
    sections: [
      {
        id: 'listening2-s1',
        title: 'Section 1: Conversation',
        instructions: 'Listen to a conversation about booking a hotel room. Answer questions 1-10.',
        audioUrl: '/audio/listening-2-s1.mp3',
        startQuestion: 1,
        endQuestion: 10,
        questions: [
          { id: 'l2q1', question: 'What type of room does the customer want?', options: ['Single', 'Double', 'Suite', 'Deluxe'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The customer requests a double room.' },
          { id: 'l2q2', question: 'How many nights will the customer stay?', options: ['2', '3', '4', '5'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The booking is for 4 nights.' },
          { id: 'l2q3', question: 'The room rate is $___ per night.', options: ['120', '150', '180', '200'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The double room costs $150 per night.' },
          { id: 'l2q4', question: 'Breakfast is served from ___ AM.', options: ['6:00', '6:30', '7:00', '7:30'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Breakfast service starts at 7:00 AM.' },
          { id: 'l2q5', question: 'The hotel has a ___ on the rooftop.', options: ['Pool', 'Restaurant', 'Gym', 'Garden'], correctAnswer: 3, type: 'multiple-choice', explanation: 'There is a rooftop garden for guests.' },
          { id: 'l2q6', question: 'Check-in time is ___ PM.', options: ['1:00', '2:00', '3:00', '4:00'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Check-in begins at 2:00 PM.' },
          { id: 'l2q7', question: 'Parking costs $___ per day.', options: ['10', '15', '20', '25'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Parking is available at $20 per day.' },
          { id: 'l2q8', question: 'The customer wants a room with a ___.', options: ['Sea view', 'City view', 'Garden view', 'Pool view'], correctAnswer: 0, type: 'multiple-choice', explanation: 'A sea view room is preferred.' },
          { id: 'l2q9', question: 'The hotel can provide a ___ for an extra charge.', options: ['Airport transfer', 'Laundry service', 'Room service', 'Spa access'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Airport transfer service is available at an additional cost.' },
          { id: 'l2q10', question: 'The reservation is made under the name ___.', options: ['Johnson', 'Williams', 'Anderson', 'Thompson'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The booking is under Mr. Thompson.' },
        ]
      },
      {
        id: 'listening2-s2',
        title: 'Section 2: Monologue',
        instructions: 'Listen to a radio announcement about a community festival. Answer questions 11-20.',
        audioUrl: '/audio/listening-2-s2.mp3',
        startQuestion: 11,
        endQuestion: 20,
        questions: [
          { id: 'l2q11', question: 'The festival takes place in ___.', options: ['June', 'July', 'August', 'September'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The community festival is in July.' },
          { id: 'l2q12', question: 'The festival lasts for ___ days.', options: ['2', '3', '4', '5'], correctAnswer: 2, type: 'multiple-choice', explanation: 'It is a 4-day event.' },
          { id: 'l2q13', question: 'The main concert is on ___ evening.', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The main concert is scheduled for Saturday evening.' },
          { id: 'l2q14', question: 'Children under ___ get free entry.', options: ['5', '8', '10', '12'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Free entry for children under 10.' },
          { id: 'l2q15', question: 'There will be a ___ competition.', options: ['Cooking', 'Dancing', 'Photography', 'Singing'], correctAnswer: 2, type: 'multiple-choice', explanation: 'A photography competition is part of the festival.' },
          { id: 'l2q16', question: 'Local ___ will showcase their products.', options: ['Farmers', 'Artists', 'Musicians', 'Chefs'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Local farmers will have a produce market.' },
          { id: 'l2q17', question: 'The parade starts at ___ AM.', options: ['9:00', '10:00', '11:00', '12:00'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The parade begins at 10:00 AM.' },
          { id: 'l2q18', question: 'Parking is available at the ___.', options: ['School', 'Church', 'Mall', 'Stadium'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The stadium parking lot will be used for the festival.' },
          { id: 'l2q19', question: 'Volunteers can register at the ___.', options: ['Town hall', 'Library', 'Community center', 'Park office'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Volunteer registration is at the community center.' },
          { id: 'l2q20', question: 'The festival raises funds for the local ___.', options: ['Hospital', 'School', 'Park', 'Library'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Proceeds go to the local library renovation.' },
        ]
      },
      {
        id: 'listening2-s3',
        title: 'Section 3: Discussion',
        instructions: 'Listen to students planning a university magazine. Answer questions 21-30.',
        audioUrl: '/audio/listening-2-s3.mp3',
        startQuestion: 21,
        endQuestion: 30,
        questions: [
          { id: 'l2q21', question: 'The magazine will be published ___.', options: ['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly'], correctAnswer: 2, type: 'multiple-choice', explanation: 'It will be a monthly publication.' },
          { id: 'l2q22', question: 'The magazine will be called ___.', options: ['Campus Voice', 'University Times', 'Student Chronicle', 'College Life'], correctAnswer: 0, type: 'multiple-choice', explanation: 'They\'ve chosen "Campus Voice" as the name.' },
          { id: 'l2q23', question: 'Who will be the editor-in-chief?', options: ['Sarah', 'Mike', 'Emma', 'James'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Emma is selected as editor-in-chief.' },
          { id: 'l2q24', question: 'How many pages will the first issue have?', options: ['20', '24', '28', '32'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The first issue will have 24 pages.' },
          { id: 'l2q25', question: 'The budget for printing is $___.', options: ['500', '750', '1000', '1250'], correctAnswer: 2, type: 'multiple-choice', explanation: 'They have a printing budget of $1,000.' },
          { id: 'l2q26', question: 'Content will focus on ___ topics.', options: ['Academic', 'Social', 'Cultural', 'Sports'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The magazine will cover cultural topics.' },
          { id: 'l2q27', question: 'The design team needs a ___ editor.', options: ['Photo', 'Graphics', 'Layout', 'Web'], correctAnswer: 1, type: 'multiple-choice', explanation: 'A graphics editor is needed for the design team.' },
          { id: 'l2q28', question: 'Submissions must be ___ words maximum.', options: ['500', '800', '1000', '1200'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Articles should not exceed 1,000 words.' },
          { id: 'l2q29', question: 'The deadline for the first issue is ___.', options: ['September 1', 'September 15', 'October 1', 'October 15'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The first issue deadline is September 15.' },
          { id: 'l2q30', question: 'They plan to distribute ___ copies.', options: ['500', '1000', '1500', '2000'], correctAnswer: 3, type: 'multiple-choice', explanation: 'They\'ll print and distribute 2,000 copies.' },
        ]
      },
      {
        id: 'listening2-s4',
        title: 'Section 4: Lecture',
        instructions: 'Listen to a lecture on the history of astronomy. Answer questions 31-40.',
        audioUrl: '/audio/listening-2-s4.mp3',
        startQuestion: 31,
        endQuestion: 40,
        questions: [
          { id: 'l2q31', question: 'Ancient astronomers first used ___ for observations.', options: ['Telescopes', 'Astrolabes', 'Naked eye', 'Quadrants'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Early astronomers relied on naked-eye observations.' },
          { id: 'l2q32', question: 'The first telescope was invented in the ___ century.', options: ['15th', '16th', '17th', '18th'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The telescope was invented in the 17th century.' },
          { id: 'l2q33', question: 'Galileo discovered the moons of ___.', options: ['Mars', 'Jupiter', 'Saturn', 'Neptune'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Galileo discovered four moons orbiting Jupiter.' },
          { id: 'l2q34', question: 'The Hubble telescope was launched in ___.', options: ['1980', '1990', '2000', '2010'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Hubble was launched into orbit in 1990.' },
          { id: 'l2q35', question: 'The speed of light is approximately ___ km/s.', options: ['100,000', '200,000', '300,000', '400,000'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Light travels at about 300,000 kilometers per second.' },
          { id: 'l2q36', question: 'The Milky Way contains about ___ billion stars.', options: ['50', '100', '200', '400'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The Milky Way galaxy has an estimated 200 billion stars.' },
          { id: 'l2q37', question: 'The nearest star to Earth after the Sun is ___.', options: ['Alpha Centauri', 'Sirius', 'Betelgeuse', 'Proxima Centauri'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Proxima Centauri is the closest star at 4.2 light-years.' },
          { id: 'l2q38', question: 'Black holes were first theorized by ___.', options: ['Einstein', 'Hawking', 'Schwarzschild', 'Penrose'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Karl Schwarzschild first theorized black holes in 1916.' },
          { id: 'l2q39', question: 'The James Webb telescope observes in ___ wavelengths.', options: ['Visible', 'Radio', 'Infrared', 'X-ray'], correctAnswer: 2, type: 'multiple-choice', explanation: 'JWST is optimized for infrared observations.' },
          { id: 'l2q40', question: 'Dark matter makes up about ___% of the universe.', options: ['15', '27', '42', '68'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Dark matter constitutes approximately 27% of the universe.' },
        ]
      },
    ]
  },
  {
    id: 'listening-3',
    type: 'listening',
    title: 'IELTS Listening Mock Test 3',
    subtitle: 'Full Listening Test',
    category: 'general',
    duration: 40,
    totalQuestions: 40,
    difficulty: 'hard',
    sections: [
      {
        id: 'listening3-s1',
        title: 'Section 1: Conversation',
        instructions: 'Listen to a conversation about renting an apartment. Answer questions 1-10.',
        audioUrl: '/audio/listening-3-s1.mp3',
        startQuestion: 1,
        endQuestion: 10,
        questions: [
          { id: 'l3q1', question: 'The apartment is located on ___ Street.', options: ['Maple', 'Oak', 'Pine', 'Elm'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The apartment is on Oak Street.' },
          { id: 'l3q2', question: 'The monthly rent is $___.', options: ['800', '950', '1100', '1250'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Rent is $1,100 per month.' },
          { id: 'l3q3', question: 'The security deposit is equal to ___ month(s) rent.', options: ['One', 'Two', 'Three', 'Four'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The deposit equals one month\'s rent.' },
          { id: 'l3q4', question: 'Utilities are ___ in the rent.', options: ['Included', 'Not included', 'Partially included', 'Negotiable'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Utilities are not included in the rent.' },
          { id: 'l3q5', question: 'The apartment has ___ bedroom(s).', options: ['One', 'Two', 'Three', 'Studio'], correctAnswer: 0, type: 'multiple-choice', explanation: 'It is a one-bedroom apartment.' },
          { id: 'l3q6', question: 'Pets are ___.', options: ['Allowed', 'Not allowed', 'Allowed with deposit', 'Case by case'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Pets are allowed with an additional deposit.' },
          { id: 'l3q7', question: 'The lease term is ___ months.', options: ['6', '9', '12', '24'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The lease is for 12 months.' },
          { id: 'l3q8', question: 'Laundry facilities are in the ___.', options: ['Apartment', 'Basement', 'Building lobby', 'Nearby laundromat'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Shared laundry is in the basement.' },
          { id: 'l3q9', question: 'Parking costs an extra $___ per month.', options: ['50', '75', '100', '125'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Parking is available for $100 per month.' },
          { id: 'l3q10', question: 'The apartment will be available from ___.', options: ['April 1', 'May 1', 'June 1', 'July 1'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The move-in date is May 1.' },
        ]
      },
      {
        id: 'listening3-s2',
        title: 'Section 2: Monologue',
        instructions: 'Listen to a guide explaining workplace safety procedures. Answer questions 11-20.',
        audioUrl: '/audio/listening-3-s2.mp3',
        startQuestion: 11,
        endQuestion: 20,
        questions: [
          { id: 'l3q11', question: 'Emergency exits are located at the ___ of each corridor.', options: ['Middle', 'Ends', 'Sides', 'Center'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Emergency exits are at both ends of each corridor.' },
          { id: 'l3q12', question: 'Fire drills are conducted every ___ months.', options: ['3', '6', '9', '12'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Fire drills occur every 6 months.' },
          { id: 'l3q13', question: 'First aid kits are in the ___ room.', options: ['Conference', 'Storage', 'Break', 'Server'], correctAnswer: 2, type: 'multiple-choice', explanation: 'First aid kits are kept in the break room.' },
          { id: 'l3q14', question: 'The emergency meeting point is the ___.', options: ['Parking lot', 'Main entrance', 'Courtyard', 'Sidewalk'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Everyone must gather in the parking lot during emergencies.' },
          { id: 'l3q15', question: 'Safety training is mandatory for all ___.', options: ['Managers', 'New employees', 'Contractors', 'Visitors'], correctAnswer: 1, type: 'multiple-choice', explanation: 'All new employees must complete safety training.' },
          { id: 'l3q16', question: 'Chemical spills must be reported to the ___.', options: ['Manager', 'Safety officer', 'Receptionist', ' janitor'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Report spills immediately to the safety officer.' },
          { id: 'l3q17', question: 'The maximum occupancy of the cafeteria is ___.', options: ['50', '75', '100', '125'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The cafeteria can hold up to 100 people.' },
          { id: 'l3q18', question: 'Electrical equipment must be tested every ___ year(s).', options: ['1', '2', '3', '5'], correctAnswer: 0, type: 'multiple-choice', explanation: 'All electrical equipment requires annual testing.' },
          { id: 'l3q19', question: 'The health and safety officer is ___.', options: ['Mr. Adams', 'Ms. Baker', 'Dr. Clark', 'Mrs. Davis'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Dr. Clark serves as the health and safety officer.' },
          { id: 'l3q20', question: 'The next safety inspection is on ___.', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The inspection is scheduled for Thursday.' },
        ]
      },
      {
        id: 'listening3-s3',
        title: 'Section 3: Discussion',
        instructions: 'Listen to a discussion about environmental conservation. Answer questions 21-30.',
        audioUrl: '/audio/listening-3-s3.mp3',
        startQuestion: 21,
        endQuestion: 30,
        questions: [
          { id: 'l3q21', question: 'The presentation topic is about ___ conservation.', options: ['Forest', 'Ocean', 'Wildlife', 'Energy'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The presentation covers wildlife conservation strategies.' },
          { id: 'l3q22', question: 'How many endangered species are they focusing on?', options: ['3', '5', '7', '10'], correctAnswer: 1, type: 'multiple-choice', explanation: 'They focus on 5 critically endangered species.' },
          { id: 'l3q23', question: 'Deforestation destroys ___ hectares of forest annually.', options: ['5 million', '10 million', '15 million', '20 million'], correctAnswer: 0, type: 'multiple-choice', explanation: 'About 5 million hectares of forest are lost each year.' },
          { id: 'l3q24', question: 'Poaching is primarily driven by ___.', options: ['Food', 'Medicine', 'Fashion', 'Trade'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Illegal wildlife trade is the main driver of poaching.' },
          { id: 'l3q25', question: 'Climate change affects ___ migration patterns.', options: ['Bird', 'Fish', 'Mammal', 'Insect'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Bird migration patterns are significantly affected by climate change.' },
          { id: 'l3q26', question: 'The group proposes a ___ campaign.', options: ['Awareness', 'Fundraising', 'Legislative', 'Education'], correctAnswer: 3, type: 'multiple-choice', explanation: 'They propose an educational campaign for schools.' },
          { id: 'l3q27', question: 'The budget for the project is $___.', options: ['5,000', '10,000', '15,000', '20,000'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The project budget is $10,000.' },
          { id: 'l3q28', question: 'They plan to partner with the local ___.', options: ['University', 'Zoo', 'Museum', 'Government'], correctAnswer: 0, type: 'multiple-choice', explanation: 'A partnership with the local university is planned.' },
          { id: 'l3q29', question: 'The project duration is ___ months.', options: ['6', '9', '12', '18'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The project will run for 12 months.' },
          { id: 'l3q30', question: 'Success will be measured by ___ in target species.', options: ['Population increase', 'Habitat restoration', 'Public awareness', 'Policy change'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Success is measured by population increase in target species.' },
        ]
      },
      {
        id: 'listening3-s4',
        title: 'Section 4: Lecture',
        instructions: 'Listen to a lecture on artificial intelligence. Answer questions 31-40.',
        audioUrl: '/audio/listening-3-s4.mp3',
        startQuestion: 31,
        endQuestion: 40,
        questions: [
          { id: 'l3q31', question: 'The term AI was coined in ___.', options: ['1950', '1956', '1960', '1965'], correctAnswer: 1, type: 'multiple-choice', explanation: 'John McCarthy coined the term AI at the 1956 Dartmouth Conference.' },
          { id: 'l3q32', question: 'Machine learning is a ___ of AI.', options: ['Branch', 'Application', 'Predecessor', 'Alternative'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Machine learning is a subset or branch of AI.' },
          { id: 'l3q33', question: 'Deep learning uses ___ networks.', options: ['Neural', 'Logic', 'Bayesian', 'Fuzzy'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Deep learning utilizes artificial neural networks.' },
          { id: 'l3q34', question: 'NLP stands for ___.', options: ['Natural Language Processing', 'Neural Language Protocol', 'Network Link Processing', 'Nonlinear Programming'], correctAnswer: 0, type: 'multiple-choice', explanation: 'NLP is Natural Language Processing.' },
          { id: 'l3q35', question: 'Turing test was proposed by ___ in 1950.', options: ['Alan Turing', 'John McCarthy', 'Marvin Minsky', 'Norbert Wiener'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Alan Turing proposed the Turing Test in his 1950 paper.' },
          { id: 'l3q36', question: 'Computer vision enables machines to ___.', options: ['See', 'Hear', 'Speak', 'Think'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Computer vision gives machines the ability to see and interpret visual information.' },
          { id: 'l3q37', question: 'AlphaGo defeated champion ___ in 2016.', options: ['Ke Jie', 'Lee Sedol', 'Fan Hui', 'Gu Li'], correctAnswer: 1, type: 'multiple-choice', explanation: 'AlphaGo beat Lee Sedol, a world champion Go player.' },
          { id: 'l3q38', question: 'Autonomous vehicles use ___ for navigation.', options: ['GPS only', 'LiDAR', 'Radar', 'All of the above'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Self-driving cars use multiple sensors including GPS, LiDAR, and radar.' },
          { id: 'l3q39', question: 'The global AI market is projected to reach $___ trillion by 2030.', options: ['0.5', '1', '1.5', '2'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The AI market is expected to reach $1.5 trillion by 2030.' },
          { id: 'l3q40', question: 'The main ethical concern about AI is ___.', options: ['Job displacement', 'Privacy', 'Bias', 'All of the above'], correctAnswer: 3, type: 'multiple-choice', explanation: 'All major ethical concerns including job loss, privacy, and algorithmic bias.' },
        ]
      },
    ]
  },
  {
    id: 'reading-1',
    type: 'reading',
    title: 'IELTS Reading Mock Test 1',
    subtitle: 'Academic Reading Test',
    category: 'academic',
    duration: 60,
    totalQuestions: 40,
    difficulty: 'medium',
    sections: [
      {
        id: 'reading1-s1',
        title: 'Passage 1: The History of Paper',
        instructions: 'Read the passage and answer questions 1-13.',
        passage: 'Paper is one of the most important inventions in human history. It was first developed in China around 105 AD by Cai Lun, a court official during the Han Dynasty. Before paper, people used various materials for writing, including bamboo, silk, and clay tablets. The invention of paper revolutionized communication and record-keeping.\n\nThe art of papermaking spread from China to other parts of Asia through trade routes. By the 8th century, paper had reached the Islamic world, where it was further refined. The Arabs established the first paper mill in Baghdad in 793 AD, and the technology continued to spread westward.\n\nPaper arrived in Europe in the 12th century, first appearing in Spain through Islamic influence. The first European paper mill was established in Italy in 1276. The invention of the printing press by Johannes Gutenberg in the 15th century dramatically increased the demand for paper, making it more widely available.\n\nThe industrial revolution brought significant changes to paper manufacturing. In 1799, Louis-Nicolas Robert invented the first paper-making machine, which could produce continuous rolls of paper. This was further improved by the Fourdrinier brothers in England. Today, paper is produced using both virgin wood pulp and recycled materials.\n\nDespite the digital age, paper remains essential in our daily lives. From books and newspapers to packaging and sanitary products, paper continues to serve countless purposes. However, the industry faces challenges related to deforestation and environmental sustainability, leading to increased emphasis on recycling and sustainable forestry practices.',
        startQuestion: 1,
        endQuestion: 13,
        questions: [
          { id: 'r1q1', question: 'Paper was first invented in ___.', options: ['Japan', 'China', 'India', 'Korea'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The text states paper was first developed in China around 105 AD.' },
          { id: 'r1q2', question: 'Cai Lun was a court official during the ___ Dynasty.', options: ['Tang', 'Song', 'Han', 'Ming'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Cai Lun served during the Han Dynasty.' },
          { id: 'r1q3', question: 'Paper reached the Islamic world by the ___ century.', options: ['7th', '8th', '9th', '10th'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Paper had reached the Islamic world by the 8th century.' },
          { id: 'r1q4', question: 'The first paper mill in Baghdad was established in ___.', options: ['750 AD', '793 AD', '800 AD', '850 AD'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The first paper mill was established in Baghdad in 793 AD.' },
          { id: 'r1q5', question: 'True or False: Paper arrived in Europe in the 10th century.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Paper arrived in Europe in the 12th century, not the 10th century.' },
          { id: 'r1q6', question: 'The first European paper mill was in ___.', options: ['Spain', 'Italy', 'France', 'Germany'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Italy established the first European paper mill in 1276.' },
          { id: 'r1q7', question: 'Gutenberg\'s printing press was invented in the ___ century.', options: ['14th', '15th', '16th', '17th'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Gutenberg invented the printing press in the 15th century.' },
          { id: 'r1q8', question: 'Louis-Nicolas Robert invented the paper-making machine in ___.', options: ['1779', '1799', '1819', '1839'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The paper-making machine was invented in 1799.' },
          { id: 'r1q9', question: 'The Fourdrinier brothers improved the paper machine in ___.', options: ['France', 'Germany', 'England', 'America'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The Fourdrinier brothers made improvements in England.' },
          { id: 'r1q10', question: 'True or False: Paper is no longer used in the digital age.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'The text explicitly states paper remains essential despite the digital age.' },
          { id: 'r1q11', question: 'The paper industry faces challenges related to ___.', options: ['Cost', 'Quality', 'Deforestation', 'Technology'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Deforestation and environmental sustainability are the main challenges.' },
          { id: 'r1q12', question: 'Paper is used for all of the following EXCEPT ___.', options: ['Books', 'Packaging', 'Sanitary products', 'Electronics'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The text mentions books, packaging, and sanitary products but not electronics.' },
          { id: 'r1q13', question: 'The industry is emphasizing ___ to address sustainability concerns.', options: ['Reduced production', 'Recycling', 'Imports', 'Digital alternatives'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Recycling and sustainable forestry are emphasized.' },
        ]
      },
      {
        id: 'reading1-s2',
        title: 'Passage 2: Climate Change and Agriculture',
        instructions: 'Read the passage and answer questions 14-26.',
        passage: 'Climate change poses one of the most significant threats to global agriculture. Rising temperatures, changing precipitation patterns, and increased frequency of extreme weather events are already affecting crop yields worldwide. According to the Intergovernmental Panel on Climate Change (IPCC), global agricultural productivity could decline by up to 25% by 2050 if current trends continue.\n\nDifferent regions face different challenges. In tropical and subtropical areas, higher temperatures are reducing yields of staple crops such as rice, maize, and wheat. In temperate regions, changing rainfall patterns are causing both droughts and floods, damaging crops and soil quality. Coastal agricultural areas are threatened by rising sea levels and saltwater intrusion into freshwater sources.\n\nFarmers are adapting through various strategies. Some are switching to drought-resistant crop varieties, while others are implementing improved irrigation techniques. Conservation agriculture, including no-till farming and cover cropping, helps maintain soil health and moisture. Additionally, precision agriculture uses technology to optimize water and fertilizer use, reducing environmental impact.\n\nPolicy responses at national and international levels are crucial. The Paris Agreement includes agriculture in its framework for climate action. Many countries have developed national adaptation plans that include support for sustainable farming practices. Investment in agricultural research and development is essential for developing climate-resilient crops and farming systems.\n\nThe future of agriculture depends on our ability to adapt to a changing climate. While the challenges are substantial, innovative solutions and collective action offer hope for maintaining food security in an increasingly uncertain world.',
        startQuestion: 14,
        endQuestion: 26,
        questions: [
          { id: 'r1q14', question: 'Global agricultural productivity could decline by up to ___% by 2050.', options: ['15', '20', '25', '30'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The IPCC projects a possible decline of up to 25% by 2050.' },
          { id: 'r1q15', question: 'True or False: Climate change only affects tropical regions.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'The text explains different regions face different challenges, including temperate areas.' },
          { id: 'r1q16', question: 'Staple crops mentioned include all EXCEPT ___.', options: ['Rice', 'Maize', 'Wheat', 'Soybeans'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Rice, maize, and wheat are mentioned as staple crops, but not soybeans.' },
          { id: 'r1q17', question: 'Coastal agriculture is threatened by ___.', options: ['Erosion', 'Saltwater intrusion', 'Pests', 'Wind damage'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Rising sea levels cause saltwater intrusion into freshwater sources.' },
          { id: 'r1q18', question: 'True or False: Drought-resistant crops are being developed as an adaptation strategy.', options: ['True', 'False', 'Not Given'], correctAnswer: 0, type: 'true-false-not-given', explanation: 'The text states farmers are switching to drought-resistant crop varieties.' },
          { id: 'r1q19', question: 'Conservation agriculture includes ___.', options: ['Intensive tilling', 'No-till farming', 'Chemical spraying', 'Monoculture'], correctAnswer: 1, type: 'multiple-choice', explanation: 'No-till farming and cover cropping are mentioned as conservation practices.' },
          { id: 'r1q20', question: 'Precision agriculture uses ___ to optimize resource use.', options: ['Manual labor', 'Technology', 'Organic methods', 'Traditional knowledge'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Precision agriculture uses technology to optimize water and fertilizer use.' },
          { id: 'r1q21', question: 'The Paris Agreement includes ___ in its climate action framework.', options: ['Industry', 'Transport', 'Agriculture', 'Energy'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The Paris Agreement includes agriculture in its framework.' },
          { id: 'r1q22', question: 'Investment in agricultural ___ is essential for developing climate-resilient crops.', options: ['Infrastructure', 'Education', 'Research', 'Subsidies'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Agricultural research and development investment is essential.' },
          { id: 'r1q23', question: 'The main challenges in temperate regions are ___.', options: ['Heat waves', 'Droughts and floods', 'Pests', 'Soil erosion'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Changing rainfall patterns cause both droughts and floods in temperate regions.' },
          { id: 'r1q24', question: 'True or False: The text suggests there is no hope for maintaining food security.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'The text offers hope through innovative solutions and collective action.' },
        ]
      },
      {
        id: 'reading1-s3',
        title: 'Passage 3: The Psychology of Learning',
        instructions: 'Read the passage and answer questions 27-40.',
        passage: 'Learning is a complex psychological process that has fascinated researchers for centuries. Modern cognitive psychology has identified several key principles that enhance learning effectiveness. Understanding these principles can help students learn more efficiently and retain information longer.\n\nActive recall is one of the most powerful learning techniques. Rather than passively rereading notes, actively retrieving information from memory strengthens neural pathways and improves long-term retention. Studies show that students who practice active recall perform significantly better on exams than those who simply review their notes.\n\nSpaced repetition is another crucial principle. Distributing learning sessions over time, rather than cramming, leads to better long-term memory retention. This technique takes advantage of the spacing effect, where information is more easily recalled if it is studied a few times over a longer period.\n\nElaboration involves connecting new information to existing knowledge. By explaining concepts in your own words and relating them to what you already know, you create more neural connections and deeper understanding. This is why teaching others is such an effective learning strategy.\n\nInterleaving, or mixing different topics during study sessions, improves the ability to discriminate between concepts and apply the right knowledge in different situations. While it may feel more difficult than focusing on one topic at a time, research shows it produces superior long-term learning outcomes.\n\nMindset also plays a crucial role in learning. Carol Dweck\'s research on growth mindset shows that individuals who believe their abilities can be developed through effort are more likely to embrace challenges, persist through difficulties, and achieve higher levels of success.\n\nSleep and physical exercise are often overlooked but essential components of effective learning. During sleep, the brain consolidates memories and processes information from the day. Regular exercise increases blood flow to the brain and promotes the growth of new neural connections.',
        startQuestion: 27,
        endQuestion: 40,
        questions: [
          { id: 'r1q27', question: 'Active recall involves ___ information from memory.', options: ['Storing', 'Retrieving', 'Organizing', 'Creating'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Active recall is about actively retrieving information from memory.' },
          { id: 'r1q28', question: 'True or False: Rereading notes is more effective than active recall.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Active recall is more effective than passive rereading.' },
          { id: 'r1q29', question: 'Spaced repetition takes advantage of the ___ effect.', options: ['Primacy', 'Recency', 'Spacing', 'Serial'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The spacing effect is the basis for spaced repetition.' },
          { id: 'r1q30', question: 'Elaboration involves connecting new information to ___.', options: ['Exam questions', 'Existing knowledge', 'Classroom lectures', 'Textbook examples'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Elaboration connects new information to existing knowledge.' },
          { id: 'r1q31', question: 'True or False: Teaching others is an effective learning strategy.', options: ['True', 'False', 'Not Given'], correctAnswer: 0, type: 'true-false-not-given', explanation: 'The text says teaching others is an effective learning strategy.' },
          { id: 'r1q32', question: 'Interleaving involves ___ different topics during study.', options: ['Separating', 'Mixing', 'Avoiding', 'Prioritizing'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Interleaving means mixing different topics during study sessions.' },
          { id: 'r1q33', question: 'True or False: Interleaving feels easier than focusing on one topic.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Interleaving may feel more difficult but produces superior outcomes.' },
          { id: 'r1q34', question: 'Growth mindset research was conducted by ___.', options: ['Carol Dweck', 'Howard Gardner', 'Jean Piaget', 'Lev Vygotsky'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Carol Dweck is known for her research on growth mindset.' },
          { id: 'r1q35', question: 'People with a growth mindset believe abilities can be developed through ___.', options: ['Talent', 'Effort', 'Genetics', 'Luck'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Growth mindset emphasizes development through effort.' },
          { id: 'r1q36', question: 'During sleep, the brain ___ memories.', options: ['Creates', 'Consolidates', 'Deletes', 'Organizes'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The brain consolidates memories during sleep.' },
          { id: 'r1q37', question: 'Exercise promotes the growth of ___ connections.', options: ['Social', 'Neural', 'Muscle', 'Emotional'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Exercise promotes growth of new neural connections.' },
          { id: 'r1q38', question: 'How many learning principles are discussed in the passage?', options: ['4', '5', '6', '7'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Six principles are discussed: active recall, spaced repetition, elaboration, interleaving, mindset, and sleep/exercise.' },
          { id: 'r1q39', question: 'The passage is primarily about ___.', options: ['Teaching methods', 'Learning psychology', 'Memory storage', 'Brain anatomy'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The passage focuses on the psychology of learning.' },
          { id: 'r1q40', question: 'True or False: Physical exercise is irrelevant to learning.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'The text explains exercise is essential for learning.' },
        ]
      },
    ]
  },
  {
    id: 'reading-2',
    type: 'reading',
    title: 'IELTS Reading Mock Test 2',
    subtitle: 'Academic Reading Test',
    category: 'academic',
    duration: 60,
    totalQuestions: 40,
    difficulty: 'medium',
    sections: [
      {
        id: 'reading2-s1',
        title: 'Passage 1: The Silk Road',
        instructions: 'Read the passage and answer questions 1-13.',
        passage: 'The Silk Road was not a single road but a network of trade routes connecting East Asia with the Mediterranean world. Spanning over 6,400 kilometers, it facilitated the exchange of goods, ideas, and cultures for more than 1,500 years. The name derives from the lucrative trade of Chinese silk, but many other goods were traded along these routes.\n\nThe Silk Road began during the Han Dynasty of China around 130 BCE, when the Chinese emperor sent envoys to Central Asia to establish diplomatic ties. This initiative opened trade routes that would flourish for centuries. The network expanded under the Tang Dynasty and reached its peak during the Mongol Empire in the 13th and 14th centuries.\n\nGoods traveling east to west included silk, tea, spices, and porcelain. From the west came glassware, wool, gold, and silver. However, the most significant exchanges were not material goods but ideas. Buddhism spread from India to China via the Silk Road. Technologies such as papermaking, gunpowder, and the compass also traveled along these routes, transforming societies across Eurasia.\n\nThe decline of the Silk Road began in the 15th century with the rise of maritime trade routes. European explorers like Vasco da Gama established sea routes to Asia that were faster and safer than overland travel. By the 17th century, the Silk Road had largely fallen into disuse.\n\nToday, there is renewed interest in the Silk Road. UNESCO has designated several Silk Road sites as World Heritage sites, and China\'s Belt and Road Initiative aims to revive the ancient trade routes for modern economic cooperation.',
        startQuestion: 1,
        endQuestion: 13,
        questions: [
          { id: 'r2q1', question: 'The Silk Road was a ___ of trade routes.', options: ['Single road', 'Network', 'Highway', 'Sea route'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The Silk Road was a network of trade routes, not a single road.' },
          { id: 'r2q2', question: 'The Silk Road spanned over ___ kilometers.', options: ['4,400', '5,400', '6,400', '7,400'], correctAnswer: 2, type: 'multiple-choice', explanation: 'The network extended over 6,400 kilometers.' },
          { id: 'r2q3', question: 'The name comes from the trade of Chinese ___.', options: ['Tea', 'Silk', 'Spices', 'Porcelain'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The name derives from the lucrative trade of Chinese silk.' },
          { id: 'r2q4', question: 'The Silk Road began around ___ BCE.', options: ['100', '130', '150', '200'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The Silk Road began around 130 BCE.' },
          { id: 'r2q5', question: 'True or False: The Silk Road reached its peak during the Han Dynasty.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'It reached its peak during the Mongol Empire, not the Han Dynasty.' },
          { id: 'r2q6', question: 'Buddhism spread from ___ to China via the Silk Road.', options: ['India', 'Persia', 'Greece', 'Rome'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Buddhism spread from India to China along the Silk Road.' },
          { id: 'r2q7', question: 'Technologies that traveled via the Silk Road include ___.', options: ['Electricity', 'Steam engine', 'Papermaking', 'Railways'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Papermaking, gunpowder, and the compass traveled along the Silk Road.' },
          { id: 'r2q8', question: 'The decline began in the ___ century.', options: ['14th', '15th', '16th', '17th'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The decline began in the 15th century with maritime trade.' },
          { id: 'r2q9', question: 'Vasco da Gama established ___ routes to Asia.', options: ['Land', 'Sea', 'Air', 'River'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Vasco da Gama established sea routes to Asia.' },
          { id: 'r2q10', question: 'True or False: The Silk Road is completely irrelevant today.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'There is renewed interest through UNESCO and the Belt and Road Initiative.' },
          { id: 'r2q11', question: 'UNESCO has designated Silk Road sites as ___.', options: ['National parks', 'World Heritage sites', 'Cultural capitals', 'Biosphere reserves'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Several Silk Road sites are UNESCO World Heritage sites.' },
          { id: 'r2q12', question: 'China\'s Belt and Road Initiative aims to ___.', options: ['Build a new road', 'Revive ancient trade routes', 'Create a railway', 'Establish sea routes'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The initiative aims to revive ancient trade routes for modern cooperation.' },
          { id: 'r2q13', question: 'The primary purpose of the passage is to ___.', options: ['Criticize the Silk Road', 'Describe the Silk Road', 'Promote tourism', 'Compare trade routes'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The passage describes the history and significance of the Silk Road.' },
        ]
      },
      {
        id: 'reading2-s2',
        title: 'Passage 2: Urban Green Spaces',
        instructions: 'Read the passage and answer questions 14-26.',
        passage: 'Urban green spaces, including parks, gardens, and nature reserves, play a vital role in city environments. As cities continue to grow, the importance of these spaces for both environmental and human wellbeing becomes increasingly evident.\n\nEnvironmental benefits of urban green spaces are numerous. They help reduce air pollution by absorbing carbon dioxide and releasing oxygen. Trees and vegetation provide shade, reducing the urban heat island effect where cities become significantly warmer than surrounding rural areas. Green spaces also manage stormwater runoff, reducing flood risks and improving water quality.\n\nHuman health benefits are equally important. Access to green spaces encourages physical activity, reducing the risk of obesity, heart disease, and other health problems. Time spent in nature has been shown to reduce stress, anxiety, and depression. Children who have access to green spaces show better cognitive development and concentration.\n\nSocial benefits include providing spaces for community interaction and recreation. Parks serve as gathering places for events, sports, and casual socializing, strengthening community bonds. They also provide opportunities for environmental education and awareness.\n\nDespite these benefits, many cities face challenges in creating and maintaining green spaces. Urban development pressures, budget constraints, and competing land uses make it difficult to prioritize green infrastructure. However, innovative solutions such as rooftop gardens, vertical forests, and pocket parks are helping cities integrate nature into dense urban environments.\n\nSuccessful examples from around the world demonstrate what is possible. Singapore\'s "Garden City" vision has transformed the city-state into a lush, green metropolis. New York\'s High Line park converted an abandoned railway into a popular elevated park. These examples show that with creativity and commitment, cities can become both denser and greener.',
        startQuestion: 14,
        endQuestion: 26,
        questions: [
          { id: 'r2q14', question: 'Urban green spaces include all EXCEPT ___.', options: ['Parks', 'Gardens', 'Parking lots', 'Nature reserves'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Parking lots are not mentioned as green spaces.' },
          { id: 'r2q15', question: 'Green spaces help reduce the ___ effect.', options: ['Greenhouse', 'Urban heat island', 'Albedo', 'Ozone'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Trees and vegetation reduce the urban heat island effect.' },
          { id: 'r2q16', question: 'True or False: Green spaces increase flood risks.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Green spaces manage stormwater and reduce flood risks.' },
          { id: 'r2q17', question: 'Access to green spaces encourages ___.', options: ['Sedentary lifestyle', 'Physical activity', 'Indoor activities', 'Screen time'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Green spaces encourage physical activity.' },
          { id: 'r2q18', question: 'Time in nature reduces ___.', options: ['Appetite', 'Stress', 'Sleep', 'Energy'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Time in nature reduces stress, anxiety, and depression.' },
          { id: 'r2q19', question: 'Children with access to green spaces show better ___ development.', options: ['Physical', 'Cognitive', 'Social', 'Emotional'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Better cognitive development and concentration are observed.' },
          { id: 'r2q20', question: 'True or False: Parks weaken community bonds.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Parks strengthen community bonds by providing gathering spaces.' },
          { id: 'r2q21', question: 'Challenges to creating green spaces include ___.', options: ['Public support', 'Budget constraints', 'Environmental regulations', 'Community demand'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Budget constraints and development pressures are challenges.' },
          { id: 'r2q22', question: 'Innovative solutions include all EXCEPT ___.', options: ['Rooftop gardens', 'Vertical forests', 'Pocket parks', 'Underground parks'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Rooftop gardens, vertical forests, and pocket parks are mentioned.' },
          { id: 'r2q23', question: 'Singapore is described as a ___.', options: ['Smart city', 'Garden city', 'Green city', 'Sustainable city'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Singapore\'s vision is a "Garden City".' },
          { id: 'r2q24', question: 'The High Line is located in ___.', options: ['London', 'New York', 'Tokyo', 'Paris'], correctAnswer: 1, type: 'multiple-choice', explanation: 'New York\'s High Line park is mentioned as a successful example.' },
          { id: 'r2q25', question: 'The High Line was converted from a(n) ___.', options: ['Highway', 'Abandoned railway', 'Airport', 'Factory'], correctAnswer: 1, type: 'multiple-choice', explanation: 'It was converted from an abandoned railway.' },
          { id: 'r2q26', question: 'The passage suggests cities can become both ___ and greener.', options: ['Denser', 'Cheaper', 'Quieter', 'Faster'], correctAnswer: 0, type: 'multiple-choice', explanation: 'The conclusion suggests cities can become both denser and greener.' },
        ]
      },
      {
        id: 'reading2-s3',
        title: 'Passage 3: The Science of Nutrition',
        instructions: 'Read the passage and answer questions 27-40.',
        passage: 'Nutrition science has evolved dramatically over the past century, moving from a focus on preventing deficiency diseases to understanding how diet affects chronic disease prevention and optimal health. The field continues to develop as research reveals increasingly complex relationships between food and health.\n\nMacronutrients provide the energy our bodies need. Carbohydrates are the body\'s primary energy source, with complex carbohydrates from whole grains, vegetables, and legumes providing sustained energy along with fiber and nutrients. Proteins are essential for building and repairing tissues, producing enzymes, and supporting immune function. Fats, long demonized, are now recognized as crucial for hormone production, nutrient absorption, and brain health.\n\nMicronutrients, though needed in smaller amounts, are equally vital. Vitamins and minerals support countless bodily functions, from bone health to immune function to energy production. The best approach to obtaining micronutrients is through a varied diet rich in fruits, vegetables, whole grains, and lean proteins.\n\nRecent research has highlighted the importance of the gut microbiome in overall health. The trillions of bacteria living in our digestive system influence everything from digestion and nutrient absorption to mood and immune function. A diet rich in fiber and fermented foods supports a healthy gut microbiome.\n\nThe Mediterranean diet consistently ranks among the healthiest eating patterns. Rich in fruits, vegetables, whole grains, fish, and healthy fats like olive oil, it has been associated with reduced risk of heart disease, diabetes, and cognitive decline.\n\nUnderstanding individual nutritional needs is complex. Factors such as age, gender, activity level, genetics, and health status all influence what constitutes an optimal diet. Personalized nutrition, which tailors dietary recommendations to individual characteristics, represents the cutting edge of nutrition science.',
        startQuestion: 27,
        endQuestion: 40,
        questions: [
          { id: 'r2q27', question: 'Nutrition science initially focused on preventing ___ diseases.', options: ['Chronic', 'Deficiency', 'Infectious', 'Genetic'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The field started by focusing on preventing deficiency diseases.' },
          { id: 'r2q28', question: 'The body\'s primary energy source is ___.', options: ['Protein', 'Fat', 'Carbohydrates', 'Fiber'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Carbohydrates are the body\'s primary energy source.' },
          { id: 'r2q29', question: 'Complex carbohydrates are found in ___.', options: ['White bread', 'Whole grains', 'Soda', 'Candy'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Whole grains, vegetables, and legumes contain complex carbohydrates.' },
          { id: 'r2q30', question: 'Proteins do all of the following EXCEPT ___.', options: ['Build tissues', 'Produce enzymes', 'Support immunity', 'Store energy'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Energy storage is primarily a function of fats and carbohydrates.' },
          { id: 'r2q31', question: 'True or False: Fats are entirely harmful to health.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Fats are recognized as crucial for hormone production, nutrient absorption, and brain health.' },
          { id: 'r2q32', question: 'The gut microbiome influences all EXCEPT ___.', options: ['Digestion', 'Mood', 'Immune function', 'Eyesight'], correctAnswer: 3, type: 'multiple-choice', explanation: 'The microbiome affects digestion, mood, and immune function, but not eyesight.' },
          { id: 'r2q33', question: 'A healthy gut microbiome is supported by a diet rich in ___.', options: ['Sugar', 'Fiber', 'Salt', 'Fat'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Fiber and fermented foods support a healthy gut microbiome.' },
          { id: 'r2q34', question: 'The Mediterranean diet is rich in ___.', options: ['Red meat', 'Olive oil', 'Dairy', 'Processed foods'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The Mediterranean diet includes olive oil as a healthy fat.' },
          { id: 'r2q35', question: 'The Mediterranean diet reduces the risk of all EXCEPT ___.', options: ['Heart disease', 'Diabetes', 'Cognitive decline', 'Lung disease'], correctAnswer: 3, type: 'multiple-choice', explanation: 'Reduced risk of heart disease, diabetes, and cognitive decline are mentioned.' },
          { id: 'r2q36', question: 'True or False: One diet works optimally for everyone.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Individual factors make personalized nutrition important.' },
          { id: 'r2q37', question: 'Personalized nutrition tailors recommendations to ___.', options: ['Budget', 'Individual characteristics', 'Food availability', 'Cultural preferences'], correctAnswer: 1, type: 'multiple-choice', explanation: 'It tailors recommendations to individual characteristics.' },
          { id: 'r2q38', question: 'The three macronutrients are ___.', options: ['Vitamins, minerals, water', 'Carbs, proteins, fats', 'Fiber, sugar, starch', 'Enzymes, hormones, acids'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Carbohydrates, proteins, and fats are the three macronutrients.' },
          { id: 'r2q39', question: 'The best approach to obtaining micronutrients is through ___.', options: ['Supplements', 'A varied diet', 'Fortified foods', 'Juice cleanses'], correctAnswer: 1, type: 'multiple-choice', explanation: 'A varied diet rich in fruits, vegetables, whole grains, and lean proteins is recommended.' },
          { id: 'r2q40', question: 'The main purpose of this passage is to ___.', options: ['Promote supplements', 'Explain nutrition science', 'Criticize modern diets', 'Compare diets'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The passage provides an overview of nutrition science.' },
        ]
      },
    ]
  },
  {
    id: 'reading-3',
    type: 'reading',
    title: 'IELTS Reading Mock Test 3',
    subtitle: 'General Training Reading',
    category: 'general',
    duration: 60,
    totalQuestions: 40,
    difficulty: 'hard',
    sections: [
      {
        id: 'reading3-s1',
        title: 'Passage 1: Job Application Tips',
        instructions: 'Read the passage and answer questions 1-13.',
        passage: 'Writing an effective job application is a crucial skill in today\'s competitive job market. Whether you are a fresh graduate or an experienced professional, a well-crafted application can significantly increase your chances of landing an interview.\n\nYour resume should be concise and tailored to each position. Highlight relevant experience and achievements rather than simply listing duties. Use action verbs and quantify accomplishments where possible. A one-page resume is typically sufficient for early-career professionals, while experienced professionals may need two pages.\n\nThe cover letter is your opportunity to tell your story. Address it to a specific person if possible, explain why you are interested in the role and the company, and highlight how your skills align with the job requirements. Keep it to three or four paragraphs maximum.\n\nResearch the company before applying. Understanding their values, recent achievements, and industry position will help you tailor your application and prepare for interviews. Many employers check candidates\' online presence, so ensure your LinkedIn profile is professional and up to date.\n\nFollow application instructions carefully. Submitting documents in the wrong format or missing required information can result in immediate rejection. Proofread everything thoroughly - spelling and grammar errors create a poor impression.\n\nAfter submitting, consider sending a brief follow-up email within a week if you haven\'t heard back. This demonstrates initiative and continued interest in the position.',
        startQuestion: 1,
        endQuestion: 13,
        questions: [
          { id: 'r3q1', question: 'A resume should be ___ for each position.', options: ['Generic', 'Tailored', 'Long', 'Brief'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The resume should be tailored to each position.' },
          { id: 'r3q2', question: 'Use ___ verbs to describe accomplishments.', options: ['Passive', 'Action', 'Linking', 'Helping'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Action verbs are recommended for describing accomplishments.' },
          { id: 'r3q3', question: 'A one-page resume is typically sufficient for ___.', options: ['All professionals', 'Senior executives', 'Early-career professionals', 'Managers'], correctAnswer: 2, type: 'multiple-choice', explanation: 'One page is sufficient for early-career professionals.' },
          { id: 'r3q4', question: 'The cover letter should be addressed to a ___.', options: ['Generic title', 'Specific person', 'Department', 'Company'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Address the cover letter to a specific person if possible.' },
          { id: 'r3q5', question: 'The cover letter should be ___ paragraphs maximum.', options: ['Two', 'Three', 'Four', 'Five'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Keep the cover letter to three or four paragraphs.' },
          { id: 'r3q6', question: 'True or False: Researching the company is unnecessary.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Researching the company is recommended before applying.' },
          { id: 'r3q7', question: 'Employers often check candidates\' ___ profile.', options: ['Facebook', 'LinkedIn', 'Instagram', 'Twitter'], correctAnswer: 1, type: 'multiple-choice', explanation: 'LinkedIn profile should be professional and up to date.' },
          { id: 'r3q8', question: 'Submitting documents in the wrong ___ can result in rejection.', options: ['Language', 'Format', 'Time', 'Order'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Wrong format or missing information can lead to rejection.' },
          { id: 'r3q9', question: '___ errors create a poor impression.', options: ['Spelling', 'Logical', 'Factual', 'Numerical'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Spelling and grammar errors create a poor impression.' },
          { id: 'r3q10', question: 'A follow-up email should be sent within a ___.', options: ['Day', 'Week', 'Month', 'Hour'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Send a follow-up email within a week.' },
          { id: 'r3q11', question: 'A follow-up demonstrates ___.', options: ['Desperation', 'Initiative', 'Aggression', 'Impatience'], correctAnswer: 1, type: 'multiple-choice', explanation: 'It demonstrates initiative and continued interest.' },
          { id: 'r3q12', question: 'Accomplishments should be ___ where possible.', options: ['Described', 'Quantified', 'Explained', 'Summarized'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Quantify accomplishments where possible.' },
          { id: 'r3q13', question: 'The passage primarily advises on ___.', options: ['Interview skills', 'Application writing', 'Career planning', 'Networking'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The passage focuses on writing effective job applications.' },
        ]
      },
      {
        id: 'reading3-s2',
        title: 'Passage 2: Public Speaking Tips',
        instructions: 'Read the passage and answer questions 14-26.',
        passage: 'Public speaking is consistently ranked as one of people\'s greatest fears. However, with practice and the right techniques, anyone can become a confident and effective speaker.\n\nPreparation is key to successful public speaking. Start by understanding your audience and their expectations. Research your topic thoroughly and organize your content logically with a clear introduction, body, and conclusion. Create notes or slides to guide you, but avoid reading directly from them.\n\nPractice your delivery multiple times. Rehearse in front of a mirror, record yourself, or present to friends or family for feedback. Pay attention to your pacing, volume, and tone. A natural, conversational style is generally more engaging than a formal, rigid delivery.\n\nManage nervousness through preparation and relaxation techniques. Deep breathing before speaking can calm your nerves. Focus on the message you want to convey rather than on yourself. Remember that some nervousness is normal and can even enhance your performance by keeping you alert.\n\nDuring your presentation, make eye contact with members of the audience. This creates connection and shows confidence. Use gestures naturally to emphasize points. Move around the stage if possible, but avoid pacing nervously.\n\nHandle questions with confidence. Listen carefully, repeat or rephrase the question to ensure understanding, and respond concisely. If you don\'t know an answer, it\'s acceptable to admit it and offer to follow up later.\n\nVisual aids should support your message, not distract from it. Use simple, clear slides with minimal text. Images and graphs can be more effective than bullet points for conveying information.',
        startQuestion: 14,
        endQuestion: 26,
        questions: [
          { id: 'r3q14', question: 'Public speaking is ranked as one of people\'s greatest ___.', options: ['Skills', 'Fears', 'Interests', 'Hobbies'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Public speaking is consistently ranked as one of the greatest fears.' },
          { id: 'r3q15', question: 'Preparation involves understanding your ___.', options: ['Budget', 'Audience', 'Venue', 'Time'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Start by understanding your audience and their expectations.' },
          { id: 'r3q16', question: 'Content should be organized with a clear introduction, body, and ___.', options: ['Conclusion', 'Summary', 'Appendix', 'Index'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Organize content with a clear introduction, body, and conclusion.' },
          { id: 'r3q17', question: 'True or False: Reading directly from slides is recommended.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Avoid reading directly from notes or slides.' },
          { id: 'r3q18', question: 'A ___ delivery style is generally more engaging.', options: ['Formal', 'Conversational', 'Technical', 'Dramatic'], correctAnswer: 1, type: 'multiple-choice', comment: 'A natural, conversational style is more engaging.' },
          { id: 'r3q19', question: 'Deep breathing can help manage ___.', options: ['Voice', 'Nervousness', 'Timing', 'Memory'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Deep breathing helps calm nerves before speaking.' },
          { id: 'r3q20', question: 'True or False: Some nervousness can enhance performance.', options: ['True', 'False', 'Not Given'], correctAnswer: 0, type: 'true-false-not-given', explanation: 'Some nervousness can enhance performance by keeping you alert.' },
          { id: 'r3q21', question: 'Making ___ creates connection with the audience.', options: ['Eye contact', 'Jokes', 'Promises', 'Excuses'], correctAnswer: 0, type: 'multiple-choice', explanation: 'Eye contact creates connection and shows confidence.' },
          { id: 'r3q22', question: 'If you don\'t know an answer, it\'s acceptable to ___.', options: ['Guess', 'Admit it', 'Ignore it', 'Deflect'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Admit you don\'t know and offer to follow up later.' },
          { id: 'r3q23', question: 'Visual aids should ___ your message.', options: ['Replace', 'Support', 'Dominate', 'Complicate'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Visual aids should support, not distract from, your message.' },
          { id: 'r3q24', question: 'Slides should have ___ text.', options: ['Maximum', 'Minimal', 'Detailed', 'No'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Use simple, clear slides with minimal text.' },
          { id: 'r3q25', question: 'True or False: Gestures should be avoided during presentations.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Use gestures naturally to emphasize points.' },
          { id: 'r3q26', question: 'When handling questions, listen carefully and respond ___.', options: ['Quickly', 'Concisely', 'Lengthily', 'Vaguely'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Listen carefully and respond concisely.' },
        ]
      },
      {
        id: 'reading3-s3',
        title: 'Passage 3: The Future of Renewable Energy',
        instructions: 'Read the passage and answer questions 27-40.',
        passage: 'Renewable energy is transforming the global energy landscape. As concerns about climate change intensify and technology costs decline, clean energy sources are becoming increasingly competitive with fossil fuels.\n\nSolar energy has experienced remarkable growth. The cost of solar photovoltaic panels has dropped by over 80% since 2010, making solar power cheaper than coal in many regions. Solar installations range from small rooftop systems to massive utility-scale solar farms. Advances in battery storage technology are addressing the intermittency challenge, allowing solar power to be used when the sun isn\'t shining.\n\nWind energy has similarly expanded. Onshore wind farms are now among the cheapest sources of electricity in many parts of the world. Offshore wind, while more expensive to install, offers stronger and more consistent winds. Floating wind turbines are opening up deeper waters for energy production.\n\nHydropower remains the largest source of renewable electricity globally, providing reliable baseload power. However, large dams can have significant environmental and social impacts, leading to increased interest in small-scale and run-of-river hydropower projects.\n\nEmerging technologies show promise for the future. Green hydrogen, produced using renewable electricity to split water, could decarbonize industries that are difficult to electrify, such as steel manufacturing and shipping. Enhanced geothermal systems could unlock vast amounts of clean energy from the Earth\'s heat. Ocean energy technologies, including tidal and wave power, are still in early stages but have substantial potential.\n\nThe transition to renewable energy faces challenges including grid integration, energy storage, and the need for upgraded infrastructure. However, falling costs, technological innovation, and policy support are driving rapid growth. Many countries have set ambitious renewable energy targets, and the trend toward clean energy appears irreversible.',
        startQuestion: 27,
        endQuestion: 40,
        questions: [
          { id: 'r3q27', question: 'Solar panel costs have dropped by over ___% since 2010.', options: ['60', '70', '80', '90'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Solar panel costs have dropped by over 80% since 2010.' },
          { id: 'r3q28', question: 'Battery storage technology addresses the ___ challenge.', options: ['Cost', 'Intermittency', 'Efficiency', 'Safety'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Battery storage addresses the intermittency of solar power.' },
          { id: 'r3q29', question: 'Onshore wind farms are among the ___ sources of electricity.', options: ['Most expensive', 'Cheapest', 'Most reliable', 'Largest'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Onshore wind is among the cheapest electricity sources.' },
          { id: 'r3q30', question: 'Offshore wind offers stronger and more ___ winds.', options: ['Variable', 'Consistent', 'Gentle', 'Warm'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Offshore wind offers stronger and more consistent winds.' },
          { id: 'r3q31', question: 'Floating wind turbines allow access to ___ waters.', options: ['Shallower', 'Deeper', 'Coastal', 'Protected'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Floating turbines open up deeper waters for energy production.' },
          { id: 'r3q32', question: 'Hydropower is the largest source of renewable ___.', options: ['Energy', 'Electricity', 'Heat', 'Fuel'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Hydropower is the largest source of renewable electricity globally.' },
          { id: 'r3q33', question: 'Green hydrogen is produced using renewable ___.', options: ['Feedstock', 'Electricity', 'Heat', 'Biomass'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Green hydrogen uses renewable electricity to split water.' },
          { id: 'r3q34', question: 'Green hydrogen could decarbonize ___ manufacturing.', options: ['Textile', 'Steel', 'Food', 'Electronics'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Green hydrogen could decarbonize steel manufacturing.' },
          { id: 'r3q35', question: 'Enhanced geothermal systems unlock energy from the Earth\'s ___.', options: ['Surface', 'Core', 'Heat', 'Water'], correctAnswer: 2, type: 'multiple-choice', explanation: 'Geothermal systems use the Earth\'s heat.' },
          { id: 'r3q36', question: 'Ocean energy technologies are in ___ stages.', options: ['Mature', 'Early', 'Declining', 'Experimental'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Ocean energy technologies are still in early stages.' },
          { id: 'r3q37', question: 'True or False: The transition to renewable energy faces no challenges.', options: ['True', 'False', 'Not Given'], correctAnswer: 1, type: 'true-false-not-given', explanation: 'Challenges include grid integration, storage, and infrastructure.' },
          { id: 'r3q38', question: 'Many countries have set ambitious ___ targets.', options: ['Emission', 'Renewable energy', 'Efficiency', 'Population'], correctAnswer: 1, type: 'multiple-choice', explanation: 'Many countries have set ambitious renewable energy targets.' },
          { id: 'r3q39', question: 'The trend toward clean energy appears ___.', options: ['Reversible', 'Irreversible', 'Temporary', 'Uncertain'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The trend toward clean energy appears irreversible.' },
          { id: 'r3q40', question: 'The passage primarily discusses the ___ of renewable energy.', options: ['History', 'Future', 'Problems', 'Cost'], correctAnswer: 1, type: 'multiple-choice', explanation: 'The passage focuses on the future and current state of renewable energy.' },
        ]
      },
    ]
  },
  {
    id: 'writing-1',
    type: 'writing',
    title: 'IELTS Writing Mock Test 1',
    subtitle: 'Academic Writing Test',
    category: 'academic',
    duration: 60,
    totalQuestions: 2,
    difficulty: 'medium',
    sections: [
      {
        id: 'writing1-task1',
        title: 'Task 1: Academic Report',
        instructions: 'You should spend about 20 minutes on this task.\n\nThe chart below shows the percentage of households in a country with various types of technology from 2000 to 2020.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
        passage: null,
        startQuestion: 1,
        endQuestion: 1,
        questions: [
          {
            id: 'w1t1',
            type: 'writing',
            question: 'Write a report summarizing the information in the chart. Your report should describe the key trends and make relevant comparisons.',
            correctAnswer: null,
            explanation: 'A good response should describe the overall upward trend in technology adoption, highlight the leading technologies, and make specific comparisons between different technologies mentioned.',
            wordLimit: 150
          }
        ]
      },
      {
        id: 'writing1-task2',
        title: 'Task 2: Essay',
        instructions: 'You should spend about 40 minutes on this task.\n\nSome people believe that technological advancements have made our lives more complicated, while others think they have made our lives easier.\n\nDiscuss both these views and give your own opinion.\n\nWrite at least 250 words.',
        passage: null,
        startQuestion: 2,
        endQuestion: 2,
        questions: [
          {
            id: 'w1t2',
            type: 'writing',
            question: 'Discuss both views on technology and give your own opinion.',
            correctAnswer: null,
            explanation: 'A strong essay should present balanced arguments for both sides, provide relevant examples, and clearly state and support the writer\'s own opinion.',
            wordLimit: 250
          }
        ]
      }
    ]
  },
  {
    id: 'writing-2',
    type: 'writing',
    title: 'IELTS Writing Mock Test 2',
    subtitle: 'Academic Writing Test',
    category: 'academic',
    duration: 60,
    totalQuestions: 2,
    difficulty: 'medium',
    sections: [
      {
        id: 'writing2-task1',
        title: 'Task 1: Academic Report',
        instructions: 'You should spend about 20 minutes on this task.\n\nThe table below shows the average temperatures and rainfall in three different cities.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.',
        passage: null,
        startQuestion: 1,
        endQuestion: 1,
        questions: [
          {
            id: 'w2t1',
            type: 'writing',
            question: 'Write a report comparing the climate data for the three cities shown in the table.',
            correctAnswer: null,
            explanation: 'A good response should identify the key differences in temperature and rainfall patterns between the cities, use accurate data from the table, and make clear comparisons.',
            wordLimit: 150
          }
        ]
      },
      {
        id: 'writing2-task2',
        title: 'Task 2: Essay',
        instructions: 'You should spend about 40 minutes on this task.\n\nMany people believe that the government should invest more in public transportation rather than building more roads for private vehicles.\n\nTo what extent do you agree or disagree?\n\nWrite at least 250 words.',
        passage: null,
        startQuestion: 2,
        endQuestion: 2,
        questions: [
          {
            id: 'w2t2',
            type: 'writing',
            question: 'To what extent do you agree or disagree with investing more in public transportation?',
            correctAnswer: null,
            explanation: 'A strong essay should clearly state the writer\'s position, provide well-developed arguments with examples, and address counter-arguments.',
            wordLimit: 250
          }
        ]
      }
    ]
  },
  {
    id: 'writing-3',
    type: 'writing',
    title: 'IELTS Writing Mock Test 3',
    subtitle: 'General Training Writing',
    category: 'general',
    duration: 60,
    totalQuestions: 2,
    difficulty: 'hard',
    sections: [
      {
        id: 'writing3-task1',
        title: 'Task 1: Letter',
        instructions: 'You should spend about 20 minutes on this task.\n\nYou recently attended a job interview but have not heard back from the company.\n\nWrite a letter to the hiring manager to inquire about the status of your application.\n\nWrite at least 150 words.',
        passage: null,
        startQuestion: 1,
        endQuestion: 1,
        questions: [
          {
            id: 'w3t1',
            type: 'writing',
            question: 'Write a letter to the hiring manager inquiring about your job application status. Include:\n- Reference to the interview you attended\n- Express your continued interest in the position\n- Politely ask about the timeline for their decision',
            correctAnswer: null,
            explanation: 'A good letter should be polite and professional, clearly reference the interview, express enthusiasm for the role, and make a polite inquiry about next steps.',
            wordLimit: 150
          }
        ]
      },
      {
        id: 'writing3-task2',
        title: 'Task 2: Essay',
        instructions: 'You should spend about 40 minutes on this task.\n\nSome people think that children should start school at a very early age, while others believe they should start at a later age.\n\nDiscuss both views and give your own opinion.\n\nWrite at least 250 words.',
        passage: null,
        startQuestion: 2,
        endQuestion: 2,
        questions: [
          {
            id: 'w3t2',
            type: 'writing',
            question: 'Discuss both views on when children should start school and give your own opinion.',
            correctAnswer: null,
            explanation: 'A strong essay should discuss the benefits and drawbacks of both early and late school starting ages, and clearly justify the writer\'s opinion.',
            wordLimit: 250
          }
        ]
      }
    ]
  }
];

export const getTestById = (id) => tests.find(test => test.id === id);

export const getTestsByType = (type) => tests.filter(test => test.type === type);

export const getTestsByCategory = (category) => tests.filter(test => test.category === category);

export function convertToParts(test) {
  if (!test || test.parts) return test;
  return {
    ...test,
    parts: (test.sections || []).map((s, i) => ({
      id: `part-${i + 1}`,
      number: i + 1,
      title: s.title || `Part ${i + 1}`,
      instructions: s.instructions || '',
      context: '',
      questions: (s.questions || []).map((q, qi) => ({
        ...q,
        number: (s.startQuestion || 1) + qi,
      })),
    })),
  };
}
