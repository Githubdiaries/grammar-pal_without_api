export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: string;
  type?: 'multiple-choice' | 'true-false' | 'fill-in-blank' | 'match';
  pairs?: { left: string; right: string }[];
}

export interface LessonContentData {
  title: string;
  description: string;
  image: string;
  body: string;
  examples: string[];
  videos: { title: string; id: string }[];
}

export interface Assets {
  bg: string | null;
  eevee: string | null;
  snorlax: string | null;
  ash: string | null;
}

export interface LessonCharacter {
  name: string;
  sprite: string;
  color: string;
  emoji: string;
}
