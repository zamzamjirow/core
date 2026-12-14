import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Communities (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/communities creates a community', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs', description: 'Local developers' })
      .expect(201);

    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe('Nairobi Devs');
  });

  it('GET /api/communities shows a newly created community', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs' })
      .expect(201);

    const res = await request(app.getHttpServer())
      .get('/api/communities')
      .expect(200);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe('Nairobi Devs');
  });

  it('GET /api/communities?search= filters by name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs' });
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Mombasa Artists' });

    const res = await request(app.getHttpServer())
      .get('/api/communities?search=nairobi')
      .expect(200);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toBe('Nairobi Devs');
  });

  it('GET /api/communities/:id returns one community', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs' });

    const res = await request(app.getHttpServer())
      .get(`/api/communities/${created.body.id}`)
      .expect(200);

    expect(res.body.name).toBe('Nairobi Devs');
  });

  it('GET /api/communities/:id returns 404 when not found', async () => {
    await request(app.getHttpServer())
      .get('/api/communities/does-not-exist')
      .expect(404);
  });

  it('POST /api/communities returns 400 for a too-short name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'ab' })
      .expect(400);
  });

  it('POST /api/communities returns 409 for a duplicate name', async () => {
    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs' })
      .expect(201);

    await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Nairobi Devs' })
      .expect(409);
  });
});