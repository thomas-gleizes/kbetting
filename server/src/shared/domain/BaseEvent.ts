import { IEvent } from '@nestjs/cqrs';

export class BaseEvent implements IEvent {
  protected occursAt: string = new Date().toISOString();
}
