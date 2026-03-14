export type IFolder = {
  id?: number;
  name: string;
  userId: number;
  slug?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ICreateFolder = {
  name: string;
  userId: number;
};

export type IUpdateFolder = Partial<ICreateFolder> & {
  slug?: string;
};