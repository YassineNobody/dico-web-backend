import { Router } from "express";
import FolderController from "../controllers/folder";
import { body, param } from "express-validator";
import { validateSchemaFields } from "../middlewares/validateSchema";
import { verifyToken } from "../middlewares/authenticate";

const routerFolder = Router();
const ctx = new FolderController();

/**
 * 📁 Create folder
 * POST /api/folders
 */
routerFolder.post(
  "/",
  verifyToken,
  [body("name").trim().notEmpty().withMessage("Le nom du dossier est requis")],
  validateSchemaFields,
  ctx.createFolder,
);

/**
 * 📂 Get folders by user
 * GET /api/folders/:userId
 */
routerFolder.get("/", verifyToken, ctx.getFolders);

/**
 * ✏️ Update folder
 * PUT /api/folders/:userId/:slug
 */
routerFolder.put(
  "/:slug",
  verifyToken,
  [
    param("slug").notEmpty().withMessage("Slug invalide"),

    body("name")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Le nom du dossier ne peut pas être vide"),
  ],
  validateSchemaFields,
  ctx.updateFolder,
);

/**
 * 🗑 Delete folder
 * DELETE /api/folders/:userId/:slug
 */
routerFolder.delete(
  "/:slug",
  verifyToken,
  [param("slug").notEmpty().withMessage("Slug invalide")],
  validateSchemaFields,
  ctx.deleteFolder,
);

export default routerFolder;
