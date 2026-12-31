import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { readFileSync } from 'node:fs';
import { PausedModule } from './paused.module';

async function bootstrap() {
  // O Swarm monta a URL apenas no processo da API. Prisma precisa dela antes do bootstrap.
  for (const key of ['AUTH_SECRET', 'TURNSTILE_SECRET_KEY']) {
    const file = process.env[key + '_FILE'];
    if (file) {
      const value = readFileSync(file, 'utf8').trim();
      if (!value) throw new Error('Segredo de acesso do monitor ausente');
      process.env[key] = value;
    }
  }
  const secretPath = process.env.DATABASE_URL_FILE;
  if (secretPath) {
    const url = readFileSync(secretPath, 'utf8').trim();
    if (!url) throw new Error('ConexÃ£o privada do IoT ausente');
    if (new URL(url).hostname !== 'iot-db') throw new Error('Banco do IoT fora da rede privada');
    process.env.DATABASE_URL = url;
    process.env.DIRECT_DATABASE_URL = url;
  }
  // Em pausa nenhuma rota de negÃ³cio, fila ou tarefa agendada pode ser registrada.
  const paused = process.env.IOT_PAUSED !== 'false' && Boolean(secretPath || process.env.IOT_PAUSED);
  if (paused) {
    const probe = await NestFactory.create(PausedModule, { logger: false });
    await probe.listen(Number(process.env.PORT ?? 3000), '127.0.0.1');
    return;
  }

  const { AppModule } = await import('./app.module.js');
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') ?? 3000;
  const corsOriginsValue = configService.get<string>('CORS_ORIGINS');
  const logLevel = configService.get<'debug' | 'info' | 'warn' | 'error'>(
    'LOG_LEVEL',
  );
  const loggerLevels: Record<
    'debug' | 'info' | 'warn' | 'error',
    Array<'debug' | 'log' | 'warn' | 'error'>
  > = {
    debug: ['debug', 'log', 'warn', 'error'],
    info: ['log', 'warn', 'error'],
    warn: ['warn', 'error'],
    error: ['error'],
  };
  const httpLogger = new Logger('HTTP');
  const allowedOrigins =
    corsOriginsValue?.split(',').map((origin) => origin.trim()).filter(Boolean) ?? [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://monitor.virtuagil.com.br',
    ];

  app.useLogger(loggerLevels[logLevel ?? 'info']);

  // O dashboard web roda em outro subdominio, entao a API precisa liberar CORS explicitamente.
  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });

  app.use((req, res, next) => {
    const startedAt = Date.now();

    res.on('finish', () => {
      const elapsedMs = Date.now() - startedAt;
      httpLogger.log(
        `${req.method} ${req.path} status=${res.statusCode} durationMs=${elapsedMs}`,
      );
    });

    next();
  });

  // Esse pipe protege a API contra payloads inesperados e converte tipos basicos automaticamente.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // 0.0.0.0 e necessario para acesso externo quando a aplicacao roda em container.
  await app.listen(port, '0.0.0.0');
}
void bootstrap();
