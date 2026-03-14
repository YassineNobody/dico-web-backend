import { Request, Response } from "express";
import FolderService from "../services/folder";
import { ICreateFolder, IUpdateFolder } from "../interfaces/folder/folder";

class FolderController {
  private service: FolderService;

  constructor() {
    this.service = new FolderService();
    this.createFolder = this.createFolder.bind(this);
    this.updateFolder = this.updateFolder.bind(this);
    this.deleteFolder = this.deleteFolder.bind(this);
    this.getFolders = this.getFolders.bind(this);
  }

  public async createFolder(req: Request, res: Response) {
    try {
      const request = req.body as ICreateFolder;
      const folder = await this.service.createFolder({
        ...request,
        userId: req.user!.id!,
      });

      res.status(201).json(folder);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la création du dossier :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async updateFolder(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const userId = req.user!.id!;
      const data = req.body as IUpdateFolder;

      const folder = await this.service.updateFolder(
        slug,
        Number(userId),
        data,
      );

      res.json(folder);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la mise à jour du dossier :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async deleteFolder(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const userId = req.user!.id!;
      const result = await this.service.deleteFolder(slug, Number(userId));

      res.json(result);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la suppression du dossier :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }

  public async getFolders(req: Request, res: Response) {
    try {
      const userId = req.user!.id;
      const folders = await this.service.getFolders(Number(userId));

      res.json(folders);
      return;
    } catch (error: unknown) {
      console.error("Erreur lors de la récupération des dossiers :", error);

      res.status(500).json({
        code: "INTERNAL_ERROR",
        message: "Erreur interne du serveur",
      });
      return;
    }
  }
}

export default FolderController;
