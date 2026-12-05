# EcoGrow

![EcoGrow project preview](Demo%20Image/EcoGrow.png)

EcoGrow is a responsive community gardening and sustainability web app. It brings tree-planting events, local garden-resource sharing, community updates, and contributor highlights together in one place.

> **Project status:** Front-end prototype. The current content is sample data; there is no backend, account system, checkout, event registration, or persistent social feed.

## Features

- **Home:** introduction, community impact map, contributor highlights, and project features.
- **Plant Trees:** featured planting events with dates, locations, and participation details.
- **Durst Marketplace:** sample compost and mulch listings with seller, price, rating, and pickup/delivery information.
- **Community:** sample gardening stories, reactions, and community guidelines.
- **Responsive navigation:** desktop navigation and a collapsible mobile menu.

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons

## Getting started

### Requirements

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint across the project. |
| `npx tsc -b` | Check the TypeScript project references. |

## Project structure

```text
src/
├── components/             # Shared page and UI components
│   ├── contributors/       # Contributor cards
│   └── map/                # Map markers, icons, and legend
├── data/                   # Static sample contributors and locations
├── pages/                  # Plant Trees, Marketplace, and Community views
├── types/                  # TypeScript data models
├── App.tsx                 # App shell and page selection
├── index.css               # Tailwind entry styles
└── main.tsx                # React application entry point
```

The app currently selects pages using local React state in `src/App.tsx`; page selection does not update the URL. The sample data lives in `src/data/` and can be replaced with API-backed data as the project grows.

## Content and assets

The map locations, contributor profiles, events, marketplace listings, and community posts are example content maintained in the source files. Some photos load from Unsplash and therefore require an internet connection.

## License

See [LICENSE](LICENSE).
