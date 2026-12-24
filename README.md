<img align="right" src="./public/press.png" width="185" alt="Vintage computer with a code symbol on the screen">

# The Kurt Times

**Shein Minn Oo (Kurt) · Software Engineer · Hertfordshire, UK**

I built my portfolio around the way I read a newspaper. I scan the headlines first, then stop for a story. Here, each project opens in place so readers can explore the technical details without losing their spot on the page.

[LinkedIn](https://www.linkedin.com/in/sheinminoo/) · [GitHub](https://github.com/sheinminnoo) · [Run locally](#run-locally)

<br clear="right">

## Selected work

| Project | What I built |
| --- | --- |
| [Student Choice Education](https://studentchoiceeducation.co.uk/) · [Source](https://github.com/sheinminnoo/student-choice-education) | An independently delivered client platform for exploring UK universities and scholarships. It validates enquiries on the server, records them in Google Sheets and emails students and staff. |
| [Manga Hub](https://github.com/sheinminnoo/manga-hub) | My BSc final-year project. Readers can discover manga, read chapters, save favourites and join discussions. |
| [AuthFlow](https://github.com/sheinminnoo/authflow.tempest) | A TypeScript REST API for registration, email verification with one-time passwords and JWT authentication. |
| Mealmino · In development | A recipe matcher that compares pantry ingredients with recipe requirements. |

The portfolio also covers my internship at **KBZ Bank**, where I worked on React interfaces and backend code in C# and .NET.

## How the portfolio works

I used **Next.js App Router, React and TypeScript** for the page and components, **Tailwind CSS** for the responsive newspaper layout and **Framer Motion** for interaction and animation.

- **Project stories** use native `<details>` and `<summary>` elements so readers can expand them with a keyboard. The project descriptions live in a [typed data file](./app/content.ts).
- **Light and dark editions** follow the system preference until a reader chooses a theme. [Edition.tsx](./app/components/Edition.tsx) uses `useSyncExternalStore` to keep that choice in sync across tabs.
- **Motion preferences** control the cursor and illustration tilt. CSS hides the custom cursor when reduced motion is enabled, keeping the initial HTML consistent between the server and browser.
- **Print profile** uses a [print stylesheet](./app/globals.css) to remove navigation, controls and decorative images from the printed page.

## Run locally

With Node.js and npm installed, run the following commands.

```bash
git clone https://github.com/sheinminnoo/shein-portfolio.git
cd shein-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) in your browser.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with ESLint |
| `npx tsc --noEmit` | Check TypeScript types without generating files |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally |
