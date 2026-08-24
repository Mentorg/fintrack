<div align="center">

# Studio Calanque Finance

**Studio finances, from the creeks of Marseille.**

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-brightgreen.svg)](https://opensource.org/license/apache-2-0)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Repo size](https://img.shields.io/github/repo-size/gaelnap/fintrack)
![Last commit](https://img.shields.io/github/last-commit/gaelnap/fintrack/main)

</div>

## Introduction

Studio Calanque Finance is the finance workspace for **Studio Calanque** — an
independent design studio based in Marseille. It brings budget, bills, reports,
debt, investments and net worth together on one dashboard, in euros and in the
studio's own colours.

It started life as a fork of [Mentorg/fintrack](https://github.com/Mentorg/fintrack)
and has since been made its own: new identity, a Mediterranean palette, a
euro/`fr-FR` locale throughout, and a single configuration file that holds
everything about the account.

## Making it yours

Every detail that identifies the account lives in [`src/config/account.ts`](src/config/account.ts):

| Export | What it holds |
| --- | --- |
| `brand` | App name, product name, tagline, description, repository |
| `profile` | Account holder, role, contact details, address, tax ID |
| `preferences` | Locale, language, currency, date format, timezone |
| `formatCurrency` / `formatNumber` | Locale-aware formatters used by cards and charts |

Change the values there and the sidebar, navbar, settings screens, page copy and
every formatted figure follow. Colours live in [`src/assets/theme.ts`](src/assets/theme.ts),
the brand mark in [`src/assets/logo.svg`](src/assets/logo.svg) and the account
monogram in [`src/assets/avatar.svg`](src/assets/avatar.svg).

## The palette

Drawn from the calanques themselves:

| Token | Role | Light | Dark |
| --- | --- | --- | --- |
| `primary` | Limestone surfaces / deep-sea surfaces | `#faf7f1` | `#0b2333` |
| `blueAccent` | Turquoise water — links, highlights, active nav | `#2dc3c8` | `#2dc3c8` |
| `greenAccent` | Pine green — positive figures | `#36b587` | `#36b587` |
| `redAccent` | Terracotta — warnings, negative figures | `#d1643d` | `#d1643d` |

Headings are set in **Fraunces**, body copy and figures in **Hanken Grotesk**.

## Features

- **Overview** — a snapshot of the studio's financial health.
- **Budget** — monthly budget across categories, with allocation and limits.
- **Bills** — recurring bills, payment trends and reminders.
- **Reports & Analytics** — spending breakdown, trends and budget comparison.
- **Debt Management** — balances, payment history and debt ratios.
- **Investments** — portfolio overview, performance and transaction history.
- **Net Worth** — assets against liabilities over time.
- **Settings** — studio profile, address, preferences and authentication.

## Built with

- [React 18](https://react.dev/) and [TypeScript 5](https://www.typescriptlang.org/)
- [Vite 4](https://vitejs.dev/)
- [React Router 6](https://reactrouter.com/en/main)
- [React Pro Sidebar](https://github.com/azouaoui-med/react-pro-sidebar)
- [MUI 5](https://mui.com/) with [MUI X Charts and Data Grid](https://mui.com/x/)
- [Nivo](https://nivo.rocks/)
- [Formik 2](https://formik.org/) and [Yup](https://github.com/jquense/yup)

## Setup

Requires [Node.js and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).

```bash
git clone https://github.com/gaelnap/fintrack.git
cd fintrack
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and build for production
npm run lint     # ESLint over ts/tsx, zero warnings allowed
npm run preview  # preview the production build
npm run deploy   # publish dist/ to GitHub Pages
```

The app is served under the `/fintrack/` base path, so the dev server runs at
`http://localhost:5173/fintrack/`.

## Data

The figures shipped in `src/features/*/data/` and `src/data/` are sample data in
euros, there so the dashboard has something to show. Swap them for a real source
when the app is wired to a backend.

## Licence

Licensed under the [Apache License, Version 2.0](https://opensource.org/license/apache-2-0/).
Original work © the Fintrack contributors; Studio Calanque changes © Studio Calanque.
