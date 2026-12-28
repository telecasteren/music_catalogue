# GrammoFon - A Music Catalogue

### My vinyl collection

**Author:** Tele Caster Nilsen<br/>
**Website:** [telecasternilsen.com](https://telecasternilsen.com)

---

#### What does this app do?

List my entire catalogue of vinyl. I've also added a wishlist feature it's possible to search through, so I never have to write a christmas wishlist again..

**Features by role:**

- Search through the catalogue (visitor/user)
- Search through the wishlist (visitor/user)
- Add a new record entry (admin only)
- Add albums to wishlist (admin only)
- Go on a nostalgia trip (everyone!)

---

**Table of contents:**

1. [Technologies](#tech)
2. [Run](#run)
3. [Contact](#contact)

---

### Tech

Frontend

- React
- Vite
- Typescript
- MUI
- Netlify (hosting)

Backend

- Node.js/Express
- Prisma ORM
- Neon Postgres
- Render (hosting)

## Run

Requires Node 24 (`nvm use`). After a fresh install, generate the Prisma client:

```bash
cd server
npx prisma generate
```

From the project root you can start both `Backend` and `Frontend` by running

```bash
pnpm run dev:all
```

The output will be

```bash
   VITE v7.3.1  ready in 108 ms
[1]
[1]   ➜  Local:   http://localhost:5173/ # <-- Frontend
[1]   ➜  Network: use --host to expose
[0] Server is running on http://localhost:4000 # <-- Backend
```

---

### Contact

**WEBMAIL:** [telecasternilsen.com](https://telecasternilsen.com/#contact)<br/>
**LINKEDIN:** [telecasternilsen](https://www.linkedin.com/in/tele-caster-nilsen-7002b9249)<br/>
