import { Request, Response } from "express";
import { FlashCardWordService } from "../services/flashcardWord";
import { IUserSafe } from "../interfaces/user/user";

export class FlashCardWordController {
  private flashCardService = new FlashCardWordService();

  public generateFlashCards = async (req: Request, res: Response) => {
    try {
      const user = req.user as IUserSafe;

      const {
        themes,
        section = 1,
        limit = 10,
        sourceLanguage,
        targetLanguage,
      } = req.body;

      const result = await this.flashCardService.generateFlashCards(
        themes,
        Number(section),
        Number(limit),
        sourceLanguage,
        targetLanguage,
        user,
      );

      return res.json(result);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        message: "Error generating flashcards",
      });
    }
  };

  public countSections = async (req: Request, res: Response) => {
    try {
      const user = req.user as IUserSafe;

      const { themes, limit = 10, sourceLanguage, targetLanguage } = req.body;

      const result = await this.flashCardService.countSections(
        themes,
        Number(limit),
        sourceLanguage,
        targetLanguage,
        user,
      );

      return res.json(result);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        message: "Error counting flashcard sections",
      });
    }
  };
}
