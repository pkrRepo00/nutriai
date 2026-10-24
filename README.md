<div align="center">
<img width="1200" height="475" alt="NutriAI project banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# NutriAI

An AI-powered nutrition-guide web app built with React, Vite, and Google's Gemini API.

[Open the project in Google AI Studio](https://ai.studio/apps/drive/1w4KoWS1s0B35aeu8_VjvBs08XTsSxTtM)

## Tech stack

- React 19
- Vite 6
- TypeScript
- Google GenAI SDK
- Zustand for state management
- Recharts for charts

## Run locally

**Prerequisites:** Node.js and npm.

1. Clone this repository and enter its directory.
   ```bash
   git clone https://github.com/pkrRepo00/nutriai.git
   cd nutriai
   ```
2. Install dependencies.
   ```bash
   npm install
   ```
3. Create a local `.env.local` file and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Start the development server.
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite in your terminal.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Configuration and security

- Keep your API key private. Do not paste it into source code or commit it.
- The repository's `.gitignore` excludes local `*.local` files, including `.env.local`.
- If deploying publicly, review how the API key is used. A key bundled into client-side code may be exposed; use a server-side proxy for production secrets.

## Contributing

Bug reports, clear reproduction steps, and focused pull requests are welcome. Please describe any changes to setup or environment variables in your pull request.

## License

See the repository's [LICENSE](LICENSE) file.
