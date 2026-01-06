export interface registerValues {
  name: string;
  email: string;
  password: string;
  terms: boolean;
}

export interface loginValues {
  email: string;
  password: string;
}

export interface ForgotPasswordValues {
  email: string;
}

export interface VerifyOtpValues {
  reset_token: string;
  otp: string;
}
