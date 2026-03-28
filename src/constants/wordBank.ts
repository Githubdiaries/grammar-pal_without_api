export const WORD_BANK = { 
  nouns: ["Teacher","River","Dragon","Forest","Robot","Castle","Planet","Library","Wizard","Village","Mountain","Friend","Garden","Ocean","Rainbow","Candy","School","Book"], 
  nonNouns: ["Run","Jump","Quickly","Happy","Blue","Fast","Bright","Slowly","Soft","Fly","Sing","Laugh","Big","Small"] 
};

export const VERB_ROOTS = [
  { root: "eat", continuous: "eating", yesterday: "ate", hint: "He ate yesterday!" },
  { root: "run", continuous: "running", yesterday: "ran", hint: "He ran yesterday!" },
  { root: "jump", continuous: "jumping", yesterday: "jumped", hint: "He jumped earlier!" },
  { root: "sing", continuous: "singing", yesterday: "sang", hint: "He sang a song!" },
  { root: "fly", continuous: "flying", yesterday: "flew", hint: "He flew high!" }
];

export const TIME_CLUES = ["Yesterday", "Now", "Every day"];

export const ARTICLE_CHALLENGES = [
  { item: "apple", image: "https://img.pokemondb.net/sprites/items/apple.png", target: "an", hint: "Apple starts with a vowel sound!" },
  { item: "pokéball", image: "https://img.pokemondb.net/sprites/items/friend-ball.png", target: "a", hint: "Pokéball starts with a consonant sound!" },
  { item: "egg", image: "https://img.pokemondb.net/sprites/items/lucky-egg.png", target: "an", hint: "Egg starts with a vowel sound!" },
  { item: "moon", image: "https://img.pokemondb.net/sprites/items/moon-stone.png", target: "the", hint: "There is only one moon!" },
  { item: "umbrella", image: "https://img.pokemondb.net/sprites/items/red-card.png", target: "an", hint: "Umbrella starts with a vowel sound!" }
];

export const ADJECTIVE_CHALLENGES = [
  { 
    id: 1,
    targetOrder: ["beautiful", "large", "old", "round"],
    hint: "Opinion before Size, Age before Shape!",
    noun: "Mirror"
  },
  { 
    id: 2,
    targetOrder: ["small", "new", "red", "Japanese"],
    hint: "Size before Age, Color before Origin!",
    noun: "Dragon"
  },
  { 
    id: 3,
    targetOrder: ["funny", "little", "green", "plastic"],
    hint: "Opinion before Size, Color before Material!",
    noun: "Toy"
  }
];
