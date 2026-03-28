import { Question } from "../types";

export const QUIZ_DATA: Record<string, Question[]> = {
  nouns: [
    { id: 1, text: "Which of these is a noun?", options: ["Run", "Pikachu", "Quickly", "Happy"], correctAnswer: "Pikachu" },
    { id: 2, text: "Find the place noun in this list:", options: ["Apple", "Teacher", "School", "Jump"], correctAnswer: "School" },
    { id: 3, text: "A noun is a naming word. True or False?", options: ["True", "False"], correctAnswer: "True" },
    { id: 4, text: "Which is a 'thing' noun?", options: ["Doctor", "Paris", "Pencil", "Sing"], correctAnswer: "Pencil" },
    { id: 5, text: "Is 'Love' a noun?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ],
  verbs: [
    { id: 1, text: "Which word is an action word (verb)?", options: ["Table", "Sing", "Blue", "Friend"], correctAnswer: "Sing" },
    { id: 2, text: "Pikachu ____ very fast.", options: ["runs", "yellow", "ball", "happy"], correctAnswer: "runs" },
    { id: 3, text: "I ____ my homework every day.", options: ["do", "is", "am", "are"], correctAnswer: "do" },
    { id: 4, text: "Birds ____ in the sky.", options: ["fly", "blue", "nest", "high"], correctAnswer: "fly" },
    { id: 5, text: "Which is NOT a verb?", options: ["Jump", "Eat", "Apple", "Sleep"], correctAnswer: "Apple" },
  ],
  tenses: [
    { id: 1, text: "Which sentence is in the Past Tense?", options: ["I eat an apple", "I will eat an apple", "I ate an apple"], correctAnswer: "I ate an apple" },
    { id: 2, text: "I ____ to school tomorrow.", options: ["went", "go", "will go", "gone"], correctAnswer: "will go" },
    { id: 3, text: "She ____ a book right now.", options: ["read", "is reading", "reads", "will read"], correctAnswer: "is reading" },
    { id: 4, text: "Yesterday, we ____ soccer.", options: ["play", "played", "playing", "will play"], correctAnswer: "played" },
    { id: 5, text: "Which is Future Tense?", options: ["I sang", "I sing", "I will sing"], correctAnswer: "I will sing" },
  ],
  articles: [
    { id: 1, text: "Use the correct article: ___ elephant.", options: ["A", "An", "The"], correctAnswer: "An" },
    { id: 2, text: "I saw ___ moon last night.", options: ["a", "an", "the"], correctAnswer: "the" },
    { id: 3, text: "She wants ___ orange.", options: ["a", "an", "the"], correctAnswer: "an" },
    { id: 4, text: "He is ___ honest man.", options: ["a", "an", "the"], correctAnswer: "an" },
    { id: 5, text: "This is ___ beautiful flower.", options: ["a", "an", "the"], correctAnswer: "a" },
  ],
  prepositions: [
    { id: 1, type: 'multiple-choice', text: "The book is ____ the table.", options: ["on", "in", "under"], correctAnswer: "on" },
    { id: 2, type: 'true-false', text: "Is 'under' a preposition of place?", options: ["True", "False"], correctAnswer: "True" },
    { id: 3, type: 'fill-in-blank', text: "The cat is hiding ____ the bed. (Hint: It's below the bed)", options: ["under", "on", "in"], correctAnswer: "under" },
    { id: 4, type: 'multiple-choice', text: "Pikachu is standing ____ Ash.", options: ["next to", "on", "under"], correctAnswer: "next to" },
    { id: 5, type: 'true-false', text: "In the sentence 'I am in the room', 'room' is the preposition.", options: ["True", "False"], correctAnswer: "False" },
    { 
      id: 6, 
      type: 'match', 
      text: "Match the preposition to its meaning:", 
      pairs: [
        { left: "In", right: "Inside something" },
        { left: "On", right: "Touching a surface" },
        { left: "Under", right: "Below something" }
      ],
      options: [],
      correctAnswer: "all-matched"
    }
  ],
  adjectives: [
    { id: 1, text: "Which word is an adjective?", options: ["Run", "Blue", "Table", "Quickly"], correctAnswer: "Blue" },
    { id: 2, text: "The ____ elephant is walking.", options: ["big", "run", "slowly", "he"], correctAnswer: "big" },
    { id: 3, text: "Adjectives describe nouns. True or False?", options: ["True", "False"], correctAnswer: "True" },
    { id: 4, text: "Which is a color adjective?", options: ["Happy", "Green", "Tall", "Soft"], correctAnswer: "Green" },
    { id: 5, text: "Find the adjective: 'The happy girl sang.'", options: ["The", "happy", "girl", "sang"], correctAnswer: "happy" },
  ]
};

export const SIMPLER_QUIZ_DATA: Record<string, Question[]> = {
  nouns: [
    { id: 1, text: "Is 'Dog' a noun?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Which one is a person?", options: ["Boy", "Park", "Toy"], correctAnswer: "Boy" },
    { id: 3, text: "Which one is a place?", options: ["Home", "Book", "Run"], correctAnswer: "Home" },
  ],
  verbs: [
    { id: 1, text: "Is 'Jump' an action?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Which one is doing something?", options: ["Eating", "Table", "Green"], correctAnswer: "Eating" },
    { id: 3, text: "Can you 'Run'?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ],
  tenses: [
    { id: 1, text: "Is 'Yesterday' about the past?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Is 'Tomorrow' about the future?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 3, text: "Is 'Now' about the present?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ],
  articles: [
    { id: 1, text: "Do we use 'An' for 'Apple'?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Do we use 'A' for 'Cat'?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 3, text: "Is 'The' for specific things?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ],
  prepositions: [
    { id: 1, text: "Is 'On' about where something is?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Is 'Under' below something?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 3, text: "Is 'In' inside something?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ],
  adjectives: [
    { id: 1, text: "Is 'Red' a color word?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 2, text: "Is 'Big' a size word?", options: ["Yes", "No"], correctAnswer: "Yes" },
    { id: 3, text: "Do adjectives describe things?", options: ["Yes", "No"], correctAnswer: "Yes" },
  ]
};
