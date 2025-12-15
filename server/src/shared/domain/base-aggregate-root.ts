import { AggregateRoot } from '@nestjs/cqrs';
import { Identifiant } from './identifiant';
import { BaseEvent } from './BaseEvent';

export abstract class BaseAggregateRoot<
  TEvent extends BaseEvent = BaseEvent,
  TId extends Identifiant = Identifiant,
> extends AggregateRoot<TEvent> {
  protected abstract id: Identifiant;
  private version = 0;

  commit() {
    const events = this.getUncommittedEvents();

    this.version += events.length;
    super.commit();
  }

  loadFromHistory(history: TEvent[]) {
    super.loadFromHistory(history);
    this.commit();
  }

  getAggregateId() {
    return this.id;
  }

  getAggregateType() {
    return this.constructor.name;
  }

  getAggregateVersion() {
    return this.version;
  }
}
