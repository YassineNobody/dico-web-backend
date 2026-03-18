import { Op, Sequelize } from "sequelize";
import Dico from "../models/dico";
import { QuizQuestion } from "../interfaces/dico/quiz";
import { IUserSafe } from "../interfaces/user/user";

export class QuizWordService {
  public async generateQuizByThemes(
    themes: string[],
    section: number,
    limit: number,
    sourceLanguage: "FR" | "AR",
    targetLanguage: "FR" | "AR",
    user: IUserSafe,
  ) {
    const normalizedThemes = themes.map((t) => t.trim().toLowerCase());

    const offset = (section - 1) * limit;

    // compter le nombre total de mots
    const totalWords = await Dico.count({
      where: {
        userId: user.id,
        sourceLanguage,
        targetLanguage,
        themes: {
          [Op.overlap]: normalizedThemes,
        },
      },
    });

    const totalSections = Math.ceil(totalWords / limit);

    // récupérer les mots pour cette section
    const words = await Dico.findAll({
      where: {
        userId: user.id,
        sourceLanguage,
        targetLanguage,
        themes: {
          [Op.overlap]: normalizedThemes,
        },
      },
      order: [["createdAt", "ASC"]],
      limit,
      offset,
    });

    const questions: QuizQuestion[] = [];

    for (const word of words) {
      const wrongAnswers = await Dico.findAll({
        where: {
          userId: user.id,
          uuid: {
            [Op.ne]: word.uuid,
          },
        },
        attributes: ["translationWord"],
        order: Sequelize.literal("RANDOM()"),
        limit: 3,
      });

      const choices = [
        word.translationWord,
        ...wrongAnswers.map((w) => w.translationWord),
      ].sort(() => Math.random() - 0.5);

      questions.push({
        uuid: word.uuid!,
        question: word.sourceWord,
        correctAnswer: word.translationWord,
        choices,
      });
    }

    return {
      section,
      totalSections,
      questions,
    };
  }

  public async countSections(
    themes: string[],
    limit: number,
    sourceLanguage: "FR" | "AR",
    targetLanguage: "FR" | "AR",
    user: IUserSafe,
  ) {
    const normalizedThemes = themes.map((t) => t.trim().toLowerCase());

    const totalWords = await Dico.count({
      where: {
        userId: user.id,
        sourceLanguage,
        targetLanguage,
        themes: {
          [Op.overlap]: normalizedThemes,
        },
      },
    });

    return {
      totalWords,
      totalSections: Math.ceil(totalWords / limit),
    };
  }
}
