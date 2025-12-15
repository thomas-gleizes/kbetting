import { randomUUID } from 'crypto';
import { ValueObject } from './value-object';

export abstract class Identifiant extends ValueObject {
  constructor(private readonly value: string) {
    super();
  }

  static fromString<TId extends Identifiant>(
    this: new (value: string) => TId,
    value: string,
  ): TId {
    return new this(value);
  }

  static generate<TId extends Identifiant>(
    this: new (value: string) => TId,
  ): TId {
    return new this(randomUUID());
  }

  getValue() {
    return this.value;
  }

  equal(other: ValueObject): boolean {
    return (
      other instanceof Identifiant &&
      other.constructor === this.constructor &&
      other.value === this.value
    );
  }
}
