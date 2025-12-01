type ValidationSuccess = {
  success: true;
};

type ValidationFailure = {
  success: false;
  error: Error;
};

export type ValidationResult = ValidationSuccess | ValidationFailure;
