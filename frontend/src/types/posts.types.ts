export interface ICreatePost {
  author: string;
  post: string;
}

export interface IPosts extends ICreatePost {
  id: string;
  createdDate: string;
}
