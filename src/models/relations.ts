import Dico from "./dico";
import User from "./user";
import Settings from "./settings";
import Learn from "./learn";
import LearnCategory from "./learnCategory";
import Folder from "./folder";
import Text from "./textFolder";

export const initRelations = () => {
  // 🔹 User → Dico
  User.hasMany(Dico, {
    foreignKey: "userId",
    as: "dicos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Dico.belongsTo(User, { foreignKey: "userId", as: "user" });

  // 🔹 User → Settings
  User.hasOne(Settings, {
    foreignKey: "userId",
    as: "settings",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Settings.belongsTo(User, { foreignKey: "userId", as: "user" });

  // 🔹 User → Folder
  User.hasMany(Folder, {
    foreignKey: "userId",
    as: "folders",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Folder.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
  });

  // 🔹 Folder → Text
  Folder.hasMany(Text, {
    foreignKey: "folderId",
    as: "texts",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Text.belongsTo(Folder, {
    foreignKey: "folderId",
    as: "folder",
  });

  // 🔹 LearnCategory → Learn
  LearnCategory.hasMany(Learn, {
    foreignKey: "categoryId",
    as: "learns",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Learn.belongsTo(LearnCategory, {
    foreignKey: "categoryId",
    as: "category",
  });

  console.log("✅ Relations Sequelize initialisées avec succès");
};

export default initRelations;
