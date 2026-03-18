import { Router } from "express";
import { body } from "express-validator";
import { validateSchemaFields } from "../middlewares/validateSchema";
import { verifyToken } from "../middlewares/authenticate";
import { QuizWordController } from "../controllers/quizWord";

const routerQuiz = Router();
const ctx = new QuizWordController();

// ✅ Générer un quiz
routerQuiz.post(
  "/",
  [
    verifyToken,

    body("themes")
      .isArray({ min: 1 })
      .withMessage("themes must be a non-empty array"),

    body("themes.*").isString().withMessage("each theme must be a string"),

    body("section")
      .optional()
      .isInt({ min: 1 })
      .withMessage("section must be a positive integer"),

    body("limit")
      .optional()
      .isInt({ min: 1, max: 50 })
      .withMessage("limit must be between 1 and 50"),

    body("sourceLanguage")
      .isIn(["FR", "AR"])
      .withMessage("sourceLanguage must be FR or AR"),

    body("targetLanguage")
      .isIn(["FR", "AR"])
      .withMessage("targetLanguage must be FR or AR"),

    validateSchemaFields,
  ],
  ctx.generateQuizByThemes,
);

// ✅ Compter les sections du quiz
routerQuiz.post(
  "/meta",
  [
    verifyToken,

    body("themes")
      .isArray({ min: 1 })
      .withMessage("themes must be a non-empty array"),

    body("themes.*").isString().withMessage("each theme must be a string"),

    body("limit")
      .optional()
      .isInt({ min: 1, max: 50 })
      .withMessage("limit must be between 1 and 50"),

    body("sourceLanguage")
      .isIn(["FR", "AR"])
      .withMessage("sourceLanguage must be FR or AR"),

    body("targetLanguage")
      .isIn(["FR", "AR"])
      .withMessage("targetLanguage must be FR or AR"),

    validateSchemaFields,
  ],
  ctx.countSections,
);

export default routerQuiz;
