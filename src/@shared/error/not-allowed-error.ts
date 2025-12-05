export class NotAllowedError extends Error {
  constructor() {
    const message =
      'Você não possui permissão suficiente para realizar esta ação.';

    super(message);
    this.name = 'NotAllowedError';
    this.message = message;
  }
}
