import { Op } from "sequelize";
import Dico from "../models/dico";
import { FlashCard } from "../interfaces/dico/quiz";
import { IUserSafe } from "../interfaces/user/user";

export class FlashCardWordService {
  private buildWhereClause(
    themes: string[],
    sourceLanguage: "FR" | "AR",
    targetLanguage: "FR" | "AR",
    user: IUserSafe,
  ) {
    const normalizedThemes = [
      ...new Set(themes.map((t) => t.trim().toLowerCase())),
    ];

    return {
      userId: user.id,
      sourceLanguage,
      targetLanguage,
      themes: {
        [Op.overlap]: normalizedThemes,
      },
    };
  }

  public async generateFlashCards(
    themes: string[],
    section: number,
    limit: number,
    sourceLanguage: "FR" | "AR",
    targetLanguage: "FR" | "AR",
    user: IUserSafe,
  ) {
    const whereClause = this.buildWhereClause(
      themes,
      sourceLanguage,
      targetLanguage,
      user,
    );

    const totalWords = await Dico.count({
      where: whereClause,
    });

    const totalSections = Math.max(1, Math.ceil(totalWords / limit));

    if (section < 1) section = 1;
    if (section > totalSections) section = totalSections;

    const offset = (section - 1) * limit;

    const words = await Dico.findAll({
      where: whereClause,
      attributes: [
        "uuid",
        "sourceWord",
        "translationWord",
        "wordType",
        "themes",
      ],
      order: [["createdAt", "ASC"]],
      limit,
      offset,
    });

    const cards: FlashCard[] = words.map((w) => ({
      uuid: w.uuid!,
      sourceWord: w.sourceWord,
      translationWord: w.translationWord,
      wordType: w.wordType,
      themes: w.themes,
    }));

    return {
      section,
      totalSections,
      cards,
    };
  }

  public async countSections(
    themes: string[],
    limit: number,
    sourceLanguage: "FR" | "AR",
    targetLanguage: "FR" | "AR",
    user: IUserSafe,
  ) {
    const whereClause = this.buildWhereClause(
      themes,
      sourceLanguage,
      targetLanguage,
      user,
    );

    const totalWords = await Dico.count({
      where: whereClause,
    });

    return {
      totalWords,
      totalSections: Math.max(1, Math.ceil(totalWords / limit)),
    };
  }
}
