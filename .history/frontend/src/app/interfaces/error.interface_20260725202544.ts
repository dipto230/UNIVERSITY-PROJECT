export interface TErrorSources {
  path: string;
  message: string;
}

export interface TErrorResponse {
    statusCode:
  success: boolean;
  message: string;
  errorSource: TErrorSources[];
  error?: unknown;
}