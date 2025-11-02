import { Controller } from '@nestjs/common';
import {
  MessagePattern,
  Payload,
  Ctx,
  MqttContext,
} from '@nestjs/microservices';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';
import { MetricsDto } from '../dto/metrics.dto';
import { StoreService } from '../store/store.service';

@Controller()
export class MqttController {
  constructor(private readonly store: StoreService) {}

  @MessagePattern('sensors/+/metrics')
  async handleMetrics(@Payload() data: any, @Ctx() ctx: MqttContext) {
    const topic = ctx.getTopic(); // sensors/<id>/metrics
    const deviceId = topic.split('/')[1];

    const payload = typeof data === 'string' ? JSON.parse(data) : data;
    const dto = plainToInstance(MetricsDto, payload);
    await validateOrReject(dto);

    this.store.set(deviceId, {
      ts: Date.now(),
      levelPct: dto.levelPct,
      turbidityPct: dto.turbidityPct,
      rawLevel: dto.rawLevel,
      rssi: dto.rssi,
    });
  }
}
