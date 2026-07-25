export interface TErrorSources {
  path: string;
  message: string;
}

interface TErrorResponse {
  success: boolean;
  message: string;
  errorSource: TErrorSources[];
  error?: unknown;
}