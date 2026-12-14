export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export function handleError(error: unknown): void {
  if (error instanceof ApiError) {
    console.error(`[API Error - Status ${error.statusCode}]: ${error.message}`);
  } else if (error instanceof ValidationError) {
    console.error(`[Validation Error]: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`[Unexpected Error]: ${error.message}`);
  } else {
    console.error("[Unknown Error]:", error);
  }
}
