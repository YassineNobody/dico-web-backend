import { Router } from "express";
import { body, param } from "express-validator";
import { validateSchemaFields } from "../middlewares/validateSchema";
import { verifyToken } from "../middlewares/authenticate";
import TextController from "../controllers/textFolder";

const routerText = Router();
const ctx = new TextController();

/**
 * 📄 Create text
 * POST /api/folders/:folderId/texts
 */
routerText.post(
  "/:folderId/texts",
  verifyToken,
  [
    param("folderId").isInt().withMessage("folderId invalide"),

    body("title").trim().notEmpty().withMessage("Le titre est requis"),

    body("content").notEmpty().withMessage("Le contenu est requis"),
  ],
  validateSchemaFields,
  ctx.createText,
);

/**
 * 📚 Get texts by folder
 * GET /api/folders/:folderId/texts
 */
routerText.get(
  "/:folderId/texts",
  verifyToken,
  [param("folderId").isInt().withMessage("folderId invalide")],
  validateSchemaFields,
  ctx.getTextsByFolder,
);

/**
 * 📖 Get one text
 * GET /api/folders/:folderId/texts/:slug
 */
routerText.get(
  "/:folderId/texts/:slug",
  verifyToken,
  [
    param("folderId").isInt().withMessage("folderId invalide"),

    param("slug").notEmpty().withMessage("Slug invalide"),
  ],
  validateSchemaFields,
  ctx.getText,
);

/**
 * ✏️ Update text
 * PATCH /api/folders/:folderId/texts/:slug
 */
routerText.put(
  "/:folderId/texts/:slug",
  verifyToken,
  [
    param("folderId").isInt().withMessage("folderId invalide"),

    param("slug").notEmpty().withMessage("Slug invalide"),

    body("title").optional().trim().notEmpty().withMessage("Titre invalide"),

    body("content").optional().notEmpty().withMessage("Contenu invalide"),
  ],
  validateSchemaFields,
  ctx.updateText,
);

/**
 * 🗑 Delete text
 * DELETE /api/folders/:folderId/texts/:slug
 */
routerText.delete(
  "/:folderId/texts/:slug",
  verifyToken,
  [
    param("folderId").isInt().withMessage("folderId invalide"),

    param("slug").notEmpty().withMessage("Slug invalide"),
  ],
  validateSchemaFields,
  ctx.deleteText,
);

export default routerText;
