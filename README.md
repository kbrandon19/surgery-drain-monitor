# Drain Tracker

My wife just recently had surgury and the aftercare included draining the surgerical drains and measuring the output. I did this using the paper form they provided but after the first day it dawned on me how important it was to properly monitor the output of liquid. After about 20 minutes, it made sense to build a simple small app that stores the data and outputs the data in a chart to better visualized the information.

---

## Features

- Log drain output (mL) for up to 4 drains per day
- Interactive line chart powered by Chart.js
- Records table to view all submitted entries
- Data persisted to a local JSON file across page refreshes
- Reset button to clear all data

---

## Tech Stack

- **[Next.js](https://nextjs.org/)** — React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety throughout
- **[Chart.js](https://www.chartjs.org/) + [react-chartjs-2](https://react-chartjs-2.js.org/)** — Line chart rendering
- **[shadcn/ui](https://ui.shadcn.com/)** — UI components (Button, Input, Table, Calendar, Popover)
- **[date-fns](https://date-fns.org/)** — Date formatting
- **[Next.js API Routes](https://nextjs.org/docs/pages/building-your-application/routing/api-routes)** — Server-side file persistence



## Getting Started


### Installation

```bash
git clone <your-repo-url>
cd surgery-drain-monitor
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How It Works

### Submitting an Entry

1. Pick a date using the calendar popover
2. Enter drain amounts (in mL) for any drains that apply — empty fields are recorded as `null`
3. Click **Submit** — the entry is saved to `data/entries.json` and the chart updates immediately

### Viewing Records

Click **View Records** to toggle a table showing all submitted entries sorted by date. Empty drain fields display as `—`.

### Resetting Data

Click **Reset** to clear all entries. This wipes `data/entries.json` back to an empty array and clears the chart and table.

---

## Data Persistence

Entries are stored in `data/entries.json` at the project root via three API endpoints:

| Method   | Endpoint        | Action                        |
|----------|-----------------|-------------------------------|
| `GET`    | `/api/entries`  | Load all entries              |
| `POST`   | `/api/entries`  | Append and save a new entry   |
| `DELETE` | `/api/entries`  | Wipe all entries              |

The `data/` directory and `entries.json` file are created automatically on first run if they don't exist.

> **Note:** Add `data/` to your `.gitignore` to avoid committing patient data to version control.

```
# .gitignore
data/
```
