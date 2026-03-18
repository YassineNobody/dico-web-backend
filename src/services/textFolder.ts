import { Op } from "sequelize";
import Text from "../models/textFolder";
import slugify from "slugify";
import { nanoid } from "nanoid";
import {
  ICreateTextFolder,
  IUpdateTextFolder,
} from "../interfaces/textFolder/textFolder";

class TextService {
  public async createText(request: ICreateTextFolder) {
    const title = request.title.trim().toLowerCase();

    const exists = await Text.findOne({
      where: {
        title,
        folderId: request.folderId,
      },
    });

    if (exists) {
      throw new Error(`Un texte avec le titre ${title} existe déjà.`);
    }

    const slug = `${slugify(title, { lower: true, strict: true })}-${nanoid(5)}`;

    const text = await Text.create({
      ...request,
      title,
      slug,
    });

    return text.toJSON();
  }

  public async updateText(
    folderId: number,
    slug: string,
    data: IUpdateTextFolder,
  ) {
    const text = await Text.findOne({
      where: { slug, folderId },
    });

    if (!text) {
      throw new Error("Texte introuvable");
    }

    if (data.title) {
      const title = data.title.trim().toLowerCase();

      if (title !== text.title) {
        const duplicate = await Text.findOne({
          where: {
            title,
            folderId,
            id: { [Op.ne]: text.id },
          },
        });

        if (duplicate) {
          throw new Error(`Un texte avec le titre ${title} existe déjà.`);
        }
      }

      data.title = title;

      data.slug = `${slugify(title, {
        lower: true,
        strict: true,
      })}-${nanoid(5)}`;
    }

    await text.update(data);

    return text.toJSON();
  }

  public async deleteText(folderId: number, slug: string) {
    const text = await Text.findOne({
      where: { slug, folderId },
    });

    if (!text) {
      throw new Error("Texte introuvable");
    }

    await text.destroy();

    return {
      message: `🗑️ Texte "${text.title}" supprimé avec succès.`,
    };
  }

  public async getText(folderId: number, slug: string) {
    const text = await Text.findOne({
      where: { slug, folderId },
    });

    if (!text) {
      throw new Error("Texte introuvable");
    }

    return text.toJSON();
  }

  public async getTextsByFolder(folderId: number) {
    return await Text.findAll({
      where: { folderId },
      order: [["createdAt", "ASC"]],
    });
  }
}

export default TextService;
