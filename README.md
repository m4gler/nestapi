# Omapi

Podobne `nest-api` zbudowane w NestJS, Prisma i PostgreSQL. Projekt udostepnia proste endpointy dla katalogu produktow, koszyka identyfikowanego naglowkiem `x-cart-id`, endpoint `ping` oraz Swagger.

## Stack

- NestJS 11
- Prisma 6 + PostgreSQL
- Swagger / OpenAPI
- class-validator / class-transformer

## Endpointy

Wszystkie endpointy sa pod prefiksem `/api/v1`.

- `GET /` -> `Hello World!`
- `GET /ping` -> `Pong!`
- `GET /products` -> lista produktow
- `GET /products/:id` -> pojedynczy produkt
- `POST /products` -> dodanie produktu
- `DELETE /products/:id` -> usuniecie produktu, wymaga naglowka `x-admin-key`
- `POST /cart/add` -> dodanie produktu do koszyka
- `GET /cart` -> odczyt koszyka

Swagger:

- `http://localhost:3000/api/v1/docs`

## Szybki start

1. Skopiuj konfiguracje:

```bash
cp .env.example .env
```

2. Zainstaluj zaleznosci:

```bash
npm install
```

3. Uruchom PostgreSQL:

```bash
docker compose up -d
```

4. Wygeneruj Prisma Client:

```bash
npm run prisma:generate
```

5. Zastosuj migracje:

```bash
npm run prisma:migrate
```

6. Uruchom API:

```bash
npm run start:dev
```

## Przykladowe zmienne

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=omapi
POSTGRES_PORT=5434
DATABASE_URL=postgresql://postgres:password@localhost:5434/omapi
DIRECT_DATABASE_URL=postgresql://postgres:password@localhost:5432/omapi
PORT=3000
ADMIN_KEY=supersecret
```

## Przykladowe requesty

```bash
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Hacker Keyboard","price":299.99}'

curl http://localhost:3000/api/v1/products

curl -X POST http://localhost:3000/api/v1/cart/add \
  -H "Content-Type: application/json" \
  -H "x-cart-id: demo-cart" \
  -d '{"productId":1,"quantity":2}'

curl http://localhost:3000/api/v1/cart -H "x-cart-id: demo-cart"

curl -X DELETE http://localhost:3000/api/v1/products/1 \
  -H "x-admin-key: supersecret"
```

## Skrypty

- `npm run build`
- `npm run start:dev`
- `npm run lint`
- `npm run test`
- `npm run test:e2e`
- `npm run prisma:generate`
- `npm run prisma:migrate`

