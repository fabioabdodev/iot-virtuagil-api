import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { PausedModule } from '../src/paused.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('API do monitor em pausa', () => {
  let app: INestApplication;
  const db = { $queryRaw: jest.fn().mockResolvedValue([{ ok: 1 }]) };

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [PausedModule] })
      .overrideProvider(PrismaService)
      .useValue(db)
      .compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => { await app.close(); });

  it('verifica o banco somente quando há uma consulta de saúde', async () => {
    expect(db.$queryRaw).not.toHaveBeenCalled();
    await request(app.getHttpServer()).get('/health').expect(200, { status: 'paused' });
    expect(db.$queryRaw).toHaveBeenCalledTimes(1);
  });

  it.each(['/iot/temperature', '/actuators', '/jade', '/clients'])(
    'deixa a rota %s fora do servidor em pausa',
    async (path) => {
      await request(app.getHttpServer()).post(path).expect(404);
    },
  );
});
