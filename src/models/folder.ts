import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/database";
import { IFolder } from "../interfaces/folder/folder";
import User from "./user";

interface FolderCreationAttributes extends Optional<
  IFolder,
  "id" | "createdAt" | "updatedAt" | "slug"
> {}

class Folder
  extends Model<IFolder, FolderCreationAttributes>
  implements IFolder
{
  public id!: number;
  public name!: string;
  public userId!: number;
  public slug?: string;

  public createdAt?: Date;
  public updatedAt?: Date;

  public readonly user?: User;
}

Folder.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    slug: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    modelName: "Folder",
    tableName: "folders",
    timestamps: true,

    indexes: [
      {
        unique: true,
        fields: ["name", "userId"],
      },
    ],
  },
);

export default Folder;
