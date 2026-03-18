import { IDico } from "./dico";

export type QuizQuestion = {
  uuid: string;
  question: string;
  correctAnswer: string;
  choices: string[];
};

export type FlashCard = Pick<
  IDico,
  "uuid" | "sourceWord" | "translationWord" | "wordType" | "themes"
>;