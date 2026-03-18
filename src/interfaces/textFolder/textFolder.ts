export type ITextFolder = {
  id?: number;
  title: string;
  content: string;
  folderId: number;
  slug?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ICreateTextFolder = {
  title: string;
  content: string;
  folderId: number;
};

export type IUpdateTextFolder = Partial<ICreateTextFolder> & { slug?: string };
