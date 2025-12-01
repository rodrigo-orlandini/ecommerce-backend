export class InvalidEntityCreationError extends Error {
  constructor(entity: string) {
    const message = `Erro ao criar ${entity}: propriedades inválidas`;

    super(message);

    this.name = 'InvalidEntityCreationError';
    this.message = message;
  }
}
