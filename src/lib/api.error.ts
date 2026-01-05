export class ApiError extends Error {
  public status?: number;
  public data?: unknown;
  public isNetworkError: boolean;

  constructor(
    message: string,
    status: number,
    data: unknown,
    isNetworkError = false
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.isNetworkError = isNetworkError;
  }
}
