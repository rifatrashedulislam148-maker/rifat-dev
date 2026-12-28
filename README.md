# rifat-dev

The portfolio of Rashedul Islam Rifat: one animated public page, a private admin area for everything on it, a contact form that saves to the database, and Rossa, the AI assistant.

Built with Next.js 16, React 19, Drizzle and PostgreSQL, Firebase login, Brevo email and Groq.

## Run it

1. `pnpm install`
2. Copy the names from `.env.example` into `.env.local` and fill in the values.
3. `pnpm db:push` adds the new tables. It deletes nothing.
4. `pnpm dev`, then open http://localhost:3000

| Command | What it does |
|---|---|
| `pnpm dev` | Work on your computer |
| `pnpm lint` | Finds mistakes in the code |
| `pnpm typecheck` | Checks the types |
| `pnpm build` | The same build that Vercel makes |
| `pnpm db:push` | Brings the database up to date with `src/db/schema.ts` |

## Where to change what

Texts, pictures, links, order and colours: use the admin area (`/admin`). No code is needed.

| I want to change | File |
|---|---|
| Colours, sizes, spacing | `src/portfolio/portfolio.css`. The colours are at the top, in `:root`. The pink parts are under `.pk` |
| The skeleton of one part | `src/portfolio/markup/`, one file for each part |
| The look of a card | `src/portfolio/engine/cards.js` |
| A field in an admin form | `src/portfolio/engine/fields.js` |
| The admin area itself | `src/portfolio/engine/admin.js` |
| Page change effects | `src/portfolio/engine/effects.js` |
| Moving drawings on cards | `src/portfolio/engine/art.js` |
| Logos and small icons | `src/portfolio/engine/icons.json`, `icons.js` |
| Algorithms that run live | `src/portfolio/engine/dsa.js` |
| Rossa's ready answers | `src/portfolio/engine/rossa.js` |
| Rossa's AI rules | `src/app/api/chat/route.ts` |
| The notes Rossa's AI reads | `src/lib/knowledge.ts` |
| The starting content | `src/portfolio/content/defaults.json`. It is used only until the first save in the admin |

## How it works

- **Content** is one JSON document in the table `site_content`. The admin saves it a moment after each change. The last 20 versions stay in `content_history`.
- **Hidden things stay on the server.** `publicContent()` in `src/lib/content.ts` removes hidden cards, switched-off links and unconfirmed results before the page is made.
- **Login:** Firebase checks the password. The server then checks that the email is `ADMIN_EMAIL` and gives a cookie that page scripts cannot read. Every admin route checks it again (`src/lib/http.ts`).
- **Pictures and the CV** are in the table `media`, up to 4 MB each. The browser makes pictures smaller before it sends them.
- **Rossa** answers common questions from the page itself. Other questions go to Groq, because its free plan is small. If Groq does not answer, she uses her ready answer.

`src/portfolio/engine/hub.js`: a few functions are needed by files that load earlier than the file that has them. They meet there.
