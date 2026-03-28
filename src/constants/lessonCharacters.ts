import { LessonCharacter } from "../types";

export const LESSON_CHARACTERS: Record<string, LessonCharacter> = {
  nouns: { 
    name: "Pikachu", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
    color: "#FBD743",
    emoji: "⚡"
  },
  verbs: { 
    name: "Charmander", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
    color: "#FF9D5C",
    emoji: "🔥"
  },
  articles: { 
    name: "Eevee", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png",
    color: "#B88E6F",
    emoji: "🦊"
  },
  prepositions: { 
    name: "Squirtle", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png",
    color: "#7CC7DA",
    emoji: "🐢"
  },
  tenses: { 
    name: "Snorlax", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png",
    color: "#4A7D8C",
    emoji: "💤"
  },
  adjectives: { 
    name: "Dragonite", 
    sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png",
    color: "#F7B85D",
    emoji: "🐉"
  },
};
