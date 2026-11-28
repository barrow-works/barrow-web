<div align="center">

# 🛒 Barrow Web

**The React web app for Barrow: browse shared equipment, book slots and manage community pools.**

[![Built on Stellar](https://img.shields.io/badge/built%20on-Stellar-000000?logo=stellar)](https://stellar.org)
[![React](https://img.shields.io/badge/web-React-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/lang-TypeScript-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/build-Vite-646CFF?logo=vite)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Contracts](https://github.com/barrow-works/barrow-contracts) · [API](https://github.com/barrow-works/barrow-api) · [Web](https://github.com/barrow-works/barrow-web)

</div>

---

## What is this?

**Barrow** lets communities share equipment: members book a slot, lock a
refundable deposit, collect the item and return it, while a share of every fee
funds maintenance. This repo is the web interface for members and stewards.

| Repo | Purpose |
| ---- | ------- |
| [barrow-contracts](https://github.com/barrow-works/barrow-contracts) | Rust / Soroban smart contracts |
| [barrow-api](https://github.com/barrow-works/barrow-api) | Express backend, indexer and REST API |
| **barrow-web** (this repo) | React web app |

## Features

- 🔎 **Explore pools and equipment** with live availability
- 🗓️ **Booking calendar** that shows free and taken slots
- 🔒 **Deposit and fee preview** before you sign
- 📷 **Check-out and check-in flow** with condition photos
- 🧰 **Steward dashboard** for members, equipment and rules
- 💰 **Maintenance fund view** with spend proposals and approvals
- ⚖️ **Dispute screens** for owners and stewards
- 🔐 **Wallet login** with Freighter, xBull and Albedo (SEP-10)
- 📱 **Responsive layout** that works on phones

## Tech stack

- **React** + **TypeScript** + **Vite**
- **Stellar SDK** and wallet kit for signing transactions
- **TanStack Query** for server state
- **React Router** for navigation
- **Tailwind CSS** for styling

## Pages

| Page | Description |
| ---- | ----------- |
| Explore | Browse pools and equipment |
| Pool | Members, equipment and rules for one pool |
| Equipment | Details, rates and the booking calendar |
| My Bookings | Upcoming, active and past bookings |
| Check-in / Check-out | Confirm pickup and return with photos |
| Steward | Manage members, equipment and disputes |
| Fund | Maintenance fund balance and spend approvals |

## Project structure

```
src/
├── pages/         # Explore, Pool, Equipment, MyBookings, Steward, Fund
├── components/    # Calendar, BookingCard, FundPanel, WalletButton
├── hooks/         # useWallet, usePool, useBooking, useAvailability
├── lib/           # API client, contract helpers, formatters
└── main.tsx
```

## Getting started

**Prerequisites:** Node 20+, a Stellar wallet (Freighter, xBull or Albedo), and a
running [Barrow API](https://github.com/barrow-works/barrow-api).

```bash
# Clone
git clone https://github.com/barrow-works/barrow-web.git
cd barrow-web

# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Start the dev server
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment variables

| Variable | Description |
| -------- | ----------- |
| `VITE_API_URL` | Base URL of the Barrow API |
| `VITE_STELLAR_NETWORK` | `testnet` or `mainnet` |
| `VITE_SOROBAN_RPC_URL` | Soroban RPC endpoint |
| `VITE_POOL_REGISTRY_ID` | Deployed pool-registry contract ID |
| `VITE_BOOKING_CONTRACT_ID` | Deployed booking contract ID |
| `VITE_FUND_CONTRACT_ID` | Deployed maintenance-fund contract ID |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run tests |
| `npm run lint` | Lint the codebase |

## Contributing

Contributions are welcome, especially:

- UI components and accessibility improvements
- Wallet integrations
- Mobile responsiveness
- Component tests and documentation

Look for the [`good first issue`](../../labels/good%20first%20issue) label and
read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Roadmap

- [ ] Explore and equipment pages
- [ ] Booking calendar with fee and deposit preview
- [ ] Wallet login
- [ ] Check-in and check-out with photo evidence
- [ ] Steward dashboard
- [ ] Maintenance fund approvals
- [ ] Dispute screens
- [ ] Flutter mobile companion app

## Security

Never commit `.env` files. Please report vulnerabilities privately via
[SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
