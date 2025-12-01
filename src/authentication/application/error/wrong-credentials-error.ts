export class WrongCredentialsError extends Error {
  constructor() {
    const message = 'Credenciais inválidas';

    super(message);
    this.name = 'WrongCredentialsError';
    this.message = message;
  }
}
