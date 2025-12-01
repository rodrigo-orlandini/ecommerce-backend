export class EnvironmentError extends Error {
  constructor(variableName: string) {
    const message = `A variável de ambiente '${variableName}' não está definida`;

    super(message);

    this.name = 'EnvironmentError';
    this.message = message;
  }
}
