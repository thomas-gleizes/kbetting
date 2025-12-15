import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { TeamModule } from './team/team.module';
import { SharedModule } from './shared/shared.module';
import { MatchModule } from './matche/match.module';

@Module({
  imports: [ScheduleModule.forRoot(), SharedModule, MatchModule, TeamModule],
  controllers: [],
})
export class AppModule {}
