import { Controller, Get, Param, Query } from '@nestjs/common';
import { HomesService } from './homes.service';

@Controller('homes')
export class HomesController {
  constructor(private readonly homesService: HomesService) {}

  @Get(':kind')
  findByKind(
    @Param('kind') kind: string,
    @Query('lang') lang: string = 'en',
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '5'
  ) {
    return this.homesService.findByKind(kind, lang, +page, +limit);
  }
}