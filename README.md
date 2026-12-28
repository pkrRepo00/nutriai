# NutriAI

A React and TypeScript prototype for estimating nutrients, recording meals and planning menus. Zustand connects the interface to the food log and planning tools. Gemini supplies estimates.

**Use fictional data.** [Demo authentication](services/authService.ts) stores recoverable passwords in local storage. Anyone with access to the browser profile can inspect them. Do not reuse a password or enter personal health data. Generated estimates are unsuitable for clinical decisions.

## Local demo

1. Use Node.js 22 and run `npm ci` in this folder.
2. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to a restricted test key.
3. Run `npm run dev`, open the printed URL and create a throwaway local account.
4. Try **one banana and a cup of plain yogurt**. Review the estimated portions before adding the meal to the log.

Vite substitutes the key into client code. Never distribute a build containing a private key. Before hosting, move provider calls to an authenticated backend and replace the demo sign-in flow.

## Verification

Run `npm run build` for a bundle check. CI builds without credentials and does not exercise model calls. The [nutrition service](services/geminiService.ts) needs a key at runtime.

[License](LICENSE)
