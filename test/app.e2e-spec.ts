import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/my-feature/:id supports GET and PUT, with the specified DELETE response', async () => {
    await request(app.getHttpServer())
      .get('/my-feature/2')
      .expect(200)
      .expect({ id: 2, name: 'Alex', email: 'alex@gmail.com' });

    await request(app.getHttpServer())
      .put('/my-feature/2')
      .send({ name: 'Updated Alex' })
      .expect(200)
      .expect({ id: 2, name: 'Updated Alex', email: 'alex@gmail.com' });

    await request(app.getHttpServer())
      .delete('/my-feature/123')
      .expect(200)
      .expect('Deleted');

    await request(app.getHttpServer())
      .delete('/my-feature/2')
      .expect(200)
      .expect('Not Deleted');
  });

  it('/my-feature/:id returns 404 for an unknown user', () => {
    return request(app.getHttpServer())
      .get('/my-feature/999')
      .expect(404);
  });

  it('/users rejects requests without a name and email', async () => {
    const response = await request(app.getHttpServer())
      .post('/users/')
      .send({})
      .expect(400);

    expect(response.body.message).toEqual(
      expect.arrayContaining([
        'You need to input name',
        'You need to input email',
      ]),
    );
  });

  afterEach(async () => {
    await app.close();
  });
});
