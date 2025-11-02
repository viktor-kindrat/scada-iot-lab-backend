import { Controller, Get, Query, NotFoundException } from '@nestjs/common';
import { StoreService } from '../store/store.service';

@Controller('metrics')
export class MetricsController {
  constructor(private readonly store: StoreService) {}

  // GET /api/metrics/last?deviceId=esp32-water-01
  @Get('last')
  last(@Query('deviceId') deviceId: string) {
    if (!deviceId) throw new NotFoundException('deviceId is required');
    const s = this.store.get(deviceId);
    if (!s) throw new NotFoundException('No data for device');
    return s;
  }

  // GET /api/metrics/all  (зручно для дебагу)
  @Get('all')
  all() {
    return this.store.getAll();
  }
}
