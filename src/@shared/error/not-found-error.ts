export class NotFoundError extends Error {
  constructor(entity: string) {
    const message = `${entity} não encontrado (a).`;

    super(message);

    this.name = 'NotFoundError';
    this.message = message;
  }
}
