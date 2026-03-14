import { Request, Response } from "express";
import { ICreateTextFolder, IUpdateTextFolder } from "../interfaces/textFolder/textFolder";
import TextService from "../services/textFolder";

class TextController {
  private service: TextService;

  constructor() {
    this.service = new TextService();

    this.createText = this.createText.bind(this);
    this.updateText = this.updateText.bind(this);
    this.deleteText = this.deleteText.bind(this);
    this.getText = this.getText.bind(this);
    this.getTextsByFolder = this.getTextsByFolder.bind(this);
  }

  public async createText(req: Request, res: Response) {
    try {
      const request = req.body as ICreateTextFolder;

      const text = await this.service.createText(request);

      res.status(201).json(text);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la création du texte :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async updateText(req: Request, res: Response) {
    try {
      const { folderId, slug } = req.params;

      const data = req.body as IUpdateTextFolder;

      const text = await this.service.updateText(Number(folderId), slug, data);

      res.json(text);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la mise à jour du texte :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async deleteText(req: Request, res: Response) {
    try {
      const { folderId, slug } = req.params;

      const result = await this.service.deleteText(Number(folderId), slug);

      res.json(result);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la suppression du texte :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async getText(req: Request, res: Response) {
    try {
      const { folderId, slug } = req.params;

      const text = await this.service.getText(Number(folderId), slug);

      res.json(text);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la récupération du texte :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async getTextsByFolder(req: Request, res: Response) {
    try {
      const { folderId } = req.params;

      const texts = await this.service.getTextsByFolder(Number(folderId));

      res.json(texts);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la récupération des textes :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }
}

export default TextController;
