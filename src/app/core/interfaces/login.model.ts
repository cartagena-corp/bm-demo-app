export interface LoginRequest {
  user: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  type: string;
}
