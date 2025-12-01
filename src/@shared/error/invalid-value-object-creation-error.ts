export class InvalidValueObjectCreationError extends Error {
  constructor(valueObject: string) {
    const message = `Erro ao criar ${valueObject}: valor inválido`;

    super(message);

    this.name = 'InvalidValueObjectCreationError';
    this.message = message;
  }
}
