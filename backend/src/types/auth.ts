export type AuthUser = {
  id: number;
  name: string;
  email: string;
};

export type AuthResult = {
  user: AuthUser;
  token: string;
};
