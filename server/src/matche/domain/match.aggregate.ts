import { BaseAggregateRoot } from '../../shared/domain/base-aggregate-root';
import { MatchId } from './match.id';
import { MatchCreatedEvent } from './events/match-created.event';
import { TeamId } from '../../team/domain/team.id';
import { DomainException } from '../../shared/domain/domain.exception';

export type VersusItem = {
  team: TeamId;
};

export type MatchState = {
  status: 'finished' | 'ongoing' | 'cancelled' | 'planned' | 'created';
  versus: [VersusItem, VersusItem];
};

export class Match extends BaseAggregateRoot {
  protected id: MatchId;
  private state: MatchState;

  static create([team1Id, team2Id]: [TeamId, TeamId]) {
    const aggregate = new Match();

    const identifiant = MatchId.generate();

    if (team1Id.equal(team2Id)) {
      throw new DomainException('Teams cannot be the same', 2);
    }

    aggregate.apply(
      new MatchCreatedEvent(
        identifiant.getValue(),
        [team1Id.getValue(), team2Id.getValue()],
        new Date().toISOString(),
      ),
    );

    return aggregate;
  }

  onMatchCreatedEvent(event: MatchCreatedEvent) {
    this.id = MatchId.fromString(event.matchId);
    this.state = {
      status: 'created',
      versus: [
        {
          team: TeamId.fromString(event.teamId[0]),
        },
        {
          team: TeamId.fromString(event.teamId[0]),
        },
      ],
    };
  }
}
