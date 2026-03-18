import { Op } from "sequelize";
import { ICreateFolder, IUpdateFolder } from "../interfaces/folder/folder";
import Folder from "../models/folder";
import slugify from "slugify";

class FolderService {
  public async createFolder(request: ICreateFolder) {
    const name = request.name.trim().toLowerCase();

    const exists = await Folder.findOne({
      where: {
        name,
        userId: request.userId,
      },
    });

    if (exists) {
      throw new Error(`Un dossier avec le nom ${name} existe déjà.`);
    }

    const slug = slugify(name, { lower: true, strict: true });

    const folder = await Folder.create({
      ...request,
      name,
      slug,
    });

    return folder.toJSON();
  }

  public async deleteFolder(slug: string, userId: number) {
    const folder = await Folder.findOne({
      where: { slug, userId },
    });

    if (!folder) {
      throw new Error("Dossier introuvable");
    }

    await folder.destroy();

    return {
      message: `🗑️ Dossier "${folder.name}" supprimé avec succès.`,
    };
  }

  public async updateFolder(slug: string, userId: number, data: IUpdateFolder) {
    const folder = await Folder.findOne({
      where: { slug, userId },
    });

    if (!folder) {
      throw new Error("Dossier introuvable");
    }

    if (data.name) {
      const name = data.name.trim().toLowerCase();

      if (name !== folder.name) {
        const duplicate = await Folder.findOne({
          where: {
            name,
            userId,
            id: { [Op.ne]: folder.id },
          },
        });

        if (duplicate) {
          throw new Error(`Un dossier avec le nom ${name} existe déjà.`);
        }
      }

      data.name = name;
      data.slug = slugify(name, { lower: true, strict: true });
    }

    await folder.update(data);

    return folder.toJSON();
  }

  public async getFolders(userId: number) {
    return await Folder.findAll({
      where: { userId },

      attributes: ["id", "name", "slug"],

      include: [
        {
          association: "texts",
          attributes: ["title", "slug"],
        },
      ],

      order: [["createdAt", "ASC"]],
    });
  }
}

export default FolderService;
