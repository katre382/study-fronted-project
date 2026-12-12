export interface LoginForm {
  username: String;
  password: String;
}

export interface responseData {
  code: number;
  message: string;
  ok: boolean;
}

export interface loginResponseData extends responseData {
  data: string;
}

export interface userInfoResponseData extends responseData {
  data: {
    routes: string[];
    roles: string[];
    buttons: string[];
    name: string;
    avatar: string;
  };
}
