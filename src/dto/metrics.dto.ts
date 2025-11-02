import { IsNumber, Min, Max, IsInt, IsOptional } from 'class-validator';

export class MetricsDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  levelPct: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  turbidityPct: number;

  @IsInt()
  rawLevel: number;

  @IsOptional()
  @IsInt()
  rssi?: number;
}
