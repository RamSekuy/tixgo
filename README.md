# Tixgo

A Next.js 16 application for event ticketing built with TypeScript, Prisma, Tailwind CSS, and shadcn/ui.

## Project setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment variables template and fill in your values:

```bash
cp env .env
```

3. Update your `.env` file with the following required variables:

- `DATABASE_URL`
- `SHADOW_DATABASE_URL`
- `JWT_SECRET`
- `MERCHANT_ID`
- `MIDTRANS_SERVER_KEY`
- `MIDTRANS_CLIENT_KEY`

4. Generate Prisma client (if needed):

```bash
npx prisma generate
```

## Development

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Build and production

Build the app for production:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Useful scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run ESLint
- `npm run format` - format files with Prettier
- `npm run typecheck` - run TypeScript type checking

## Notes

- The project uses Next.js 16, React 19, Prisma, and Tailwind CSS.
- If you change Prisma schema, re-run `npx prisma generate` and apply migrations as needed.
- The app expects Midtrans payment gateway credentials for checkout functionality.
