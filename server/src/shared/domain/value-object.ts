export abstract class ValueObject {
  abstract equal(value: ValueObject): boolean;
}
