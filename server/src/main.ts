import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Team } from './team/domain/team.aggregate';
import { Match } from './matche/domain/match.aggregate';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  await app.listen(3000);

  const vitality = Team.save('Vitality');
  vitality.commit();

  const faze = Team.save('Faze');
  faze.commit();

  const match = Match.create([
    vitality.getAggregateId(),
    faze.getAggregateId(),
  ]);
  match.commit();

  console.log('Match', match);
}
bootstrap();
