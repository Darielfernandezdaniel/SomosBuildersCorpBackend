import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { SendContactDataModule } from './send-contact-data/send-contact-data.module';
import { HomesModule } from './homes/homes.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), SendContactDataModule, HomesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
