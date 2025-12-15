import { BaseEvent } from '../../../shared/domain/BaseEvent';

export class MatchCreatedEvent extends BaseEvent {
  constructor(
    public readonly matchId: string,
    public readonly teamId: [string, string],
    public readonly matchDateTime: string,
  ) {
    super();
  }
}
