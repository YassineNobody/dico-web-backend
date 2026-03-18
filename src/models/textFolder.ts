import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/database";
import { ITextFolder } from "../interfaces/textFolder/textFolder";
import Folder from "./folder";

interface TextCreationAttributes extends Optional<
  ITextFolder,
  "id" | "createdAt" | "updatedAt" | "slug"
> {}

class Text
  extends Model<ITextFolder, TextCreationAttributes>
  implements ITextFolder
{
  public id!: number;
  public title!: string;
  public content!: string;
  public folderId!: number;
  public slug?: string;

  public createdAt?: Date;
  public updatedAt?: Date;

  public readonly folder?: Folder;
}

Text.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    content: {
      type: DataTypes.TEXT("long"),
      allowNull: false,
    },

    slug: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    folderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "folders",
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    modelName: "Text",
    tableName: "texts",
    timestamps: true,

    indexes: [
      {
        unique: true,
        fields: ["title", "folderId"],
      },
    ],
  },
);

export default Text;
