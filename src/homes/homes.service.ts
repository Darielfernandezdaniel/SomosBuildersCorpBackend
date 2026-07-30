import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createReadStream, existsSync } from 'fs';
import { join } from 'path';

@Injectable()
export class HomesService {
  private dataPath = join(process.cwd(), 'src', 'data', 'homes');
  private cache = new Map<string, { data: any[], timestamp: number }>();
  private TTL = 1000 * 60 * 5; // 5 minutos

 async findByKind(kind: string, lang: string, page: number = 1, limit: number = 5) {
  try {
    const all = await this.getFromCacheOrDisk(kind);
    const localized = all.map(item => this.localize(item, lang));
    const total = localized.length;
    const totalPages = Math.ceil(total / limit);
    const data = localized.slice((page - 1) * limit, page * limit);
    return { data, total, page, totalPages };
  } catch (error) {
    throw new InternalServerErrorException('Error reading homes data');
  }
}

private localize(item: any, lang: string) {
  const suffix = lang === 'es' ? '_es' : '_en';
  const { description_en, description_es, ...rest } = item;
  return {
    ...rest,
    description: item[`description${suffix}`] ?? item.description_en,
  };
}

  private async getFromCacheOrDisk(kind: string): Promise<any[]> {
    const cached = this.cache.get(kind);
    const now = Date.now();

    if (cached && now - cached.timestamp < this.TTL) {
      return cached.data;
    }

    const data = await this.readFromDisk(kind);
    this.cache.set(kind, { data, timestamp: now });
    return data;
  }

  private readFromDisk(kind: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
      const filePath = join(this.dataPath, `${kind}.json`);

      if (!existsSync(filePath)) {
        return reject(new InternalServerErrorException(`No homes found for kind: ${kind}`));
      }

      const chunks: Buffer[] = [];
      const stream = createReadStream(filePath);

      stream.on('data', chunk => chunks.push(chunk as Buffer));
      stream.on('end', () => resolve(JSON.parse(Buffer.concat(chunks).toString('utf-8'))));
      stream.on('error', () => reject(new InternalServerErrorException('Error reading homes data')));
    });
  }
}