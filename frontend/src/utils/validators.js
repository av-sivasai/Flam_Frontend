import { z } from 'zod';

export const flashcardSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
  answer: z.string().min(1, "Answer cannot be empty"),
});

export const quizSchema = z.object({
  question: z.string().min(1, "Question cannot be empty"),
  options: z.array(z.string().min(1, "Option cannot be empty")).length(4, "Must have exactly 4 options"),
  correctIndex: z.number().int().min(0).max(3, "Correct index must be between 0 and 3"),
});

export const studyMaterialSchema = z.object({
  flashcards: z.array(flashcardSchema).min(1, "Must have at least one flashcard"),
  quiz: z.array(quizSchema).min(1, "Must have at least one quiz question"),
});
