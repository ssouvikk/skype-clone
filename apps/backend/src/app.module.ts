import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { MetricsController } from "./metrics.controller";

@Module({
  imports: [],
  controllers: [HealthController, MetricsController],
  providers: [],
})
export class AppModule {}
