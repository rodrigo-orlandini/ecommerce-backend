import { v7 as uuid } from 'uuid';

export class Id {
  private readonly value: string;

  constructor(value?: string) {
    this.value = value ?? uuid();
  }

  toString(): string {
    return this.value;
  }
}
