import { Module } from '@nestjs/common';
import { MqttController } from './mqtt/mqtt.controller';
import { MetricsController } from './metrics/metrics.controller';
import { StoreService } from './store/store.service';

@Module({
  controllers: [MqttController, MetricsController],
  providers: [StoreService],
})
export class AppModule {}
