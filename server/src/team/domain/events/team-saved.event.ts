import { BaseEvent } from '../../../shared/domain/BaseEvent';

export class TeamSavedEvent extends BaseEvent {
  constructor(
    public readonly teamId: string,
    public readonly name: string,
    public readonly registerAt: string,
  ) {
    super();
  }
}
