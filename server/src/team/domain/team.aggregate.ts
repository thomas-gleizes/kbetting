import { DomainException } from '../../shared/domain/domain.exception';
import { TeamId } from './team.id';
import { BaseAggregateRoot } from '../../shared/domain/base-aggregate-root';
import { TeamSavedEvent } from './events/team-saved.event';

export type TeamState = {
  name: string;
};

export class Team extends BaseAggregateRoot {
  protected id: TeamId;
  private state: TeamState;

  static save(name: string) {
    const aggregate = new Team();
    const identifiant = TeamId.generate();

    aggregate.apply(
      new TeamSavedEvent(
        identifiant.getValue(),
        name,
        new Date().toISOString(),
      ),
    );

    return aggregate;
  }

  onTeamSavedEvent(event: TeamSavedEvent) {
    this.id = TeamId.fromString(event.teamId);
    this.state = { name: event.name };
  }

  changeName(name: string) {
    if (name.trim().length === 0) {
      throw new DomainException('Name cannot be empty', 1);
    }

    this.state.name = name;
  }
}
