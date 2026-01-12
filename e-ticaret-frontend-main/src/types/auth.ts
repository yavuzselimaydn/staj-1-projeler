export interface ApiEnvelope<T> {
  timestamp: string;
  success: boolean;
  data: T;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: number;
}

export interface LoginRequestPayload {
  usernameOrEmail: string;
  password: string;
}

export interface LoginResponseData extends AuthTokens {
  username: string;
}

export interface RegisterRequestPayload {
  username: string;
  email: string;
  password: string;
}

export interface RegisterResponseData {
  email: string;
  createdAt: string;
}

export interface RefreshRequestPayload {
  refreshToken: string;
}

export type RefreshResponseData = AuthTokens;

export interface LogoutRequestPayload {
  refreshToken: string;
}

export interface ForgotPasswordRequestPayload {
  email: string;
}

export interface ValidateTokenRequestPayload {
  email: string;
  code: string;
}

export interface ResetPasswordRequestPayload {
  email: string;
  code: string;
  newPassword: string;
}
