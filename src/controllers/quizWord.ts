import { Request, Response } from "express";
import { QuizWordService } from "../services/quizWord";
import { IUserSafe } from "../interfaces/user/user";

export class QuizWordController {
  private quizService = new QuizWordService();

  public generateQuizByThemes = async (req: Request, res: Response) => {
    try {
      const user = req.user as IUserSafe;

      const {
        themes,
        section = 1,
        limit = 10,
        sourceLanguage,
        targetLanguage,
      } = req.body;

      const result = await this.quizService.generateQuizByThemes(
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
        message: "Error generating quiz",
      });
    }
  };

  public countSections = async (req: Request, res: Response) => {
    try {
      const user = req.user as IUserSafe;

      const { themes, limit = 10, sourceLanguage, targetLanguage } = req.body;

      const result = await this.quizService.countSections(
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
        message: "Error counting quiz sections",
      });
    }
  };
}
