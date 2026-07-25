export interface TErrorSources {
  path: string;
  message: string;
}

export interface TErrorResponse {
    status
  success: boolean;
  message: string;
  errorSource: TErrorSources[];
  error?: unknown;
}