# e-commerce-arq-front-end

Microfrontend-based e-commerce prototype built with **Vue 3**, developed for the *Arquitectura Front-End* course at Poligran (Unit 4 — Entrega 3).

> **Academic note:** This is a conceptual implementation of microfrontend architecture within a single Vue SPA. It simulates MFE principles (domain isolation, lazy loading, event-based communication, independent state) without requiring infrastructure tools like Module Federation or separate deployments.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────┐
│                  APP SHELL                       │
│  App.vue + ShellNavBar  (src/shell/)             │
│  • Owns navigation                               │
│  • Composes MFE routes                           │
│  • Orchestrates cross-MFE events                 │
└──────┬──────────────┬──────────────┬─────────────┘
       │              │              │
  ┌────▼────┐   ┌─────▼────┐  ┌─────▼──────┐
  │mfe-     │   │ mfe-cart │  │mfe-account │
  │catalog  │   │          │  │            │
  │         │   │          │  │            │
  │Products │   │Cart/total│  │Login/profile│
  │store    │   │store     │  │store       │
  └────┬────┘   └──────────┘  └────────────┘
       │
       │  eventBus.emit('cart:add', product)
       └──────────────────────────────────▶ Shell routes to mfe-cart store
```

### Integration strategy: Client-side composition

Routes from each MFE are registered into a single shell router using **lazy loading** (`dynamic import()`). Each domain owns its route file — the shell only aggregates them. This simulates the pattern used in production microfrontend shells (e.g. single-spa, Module Federation host).

---

## Project Structure

```
src/
├── App.vue                    # Shell: nav + <router-view>, wires cross-MFE events
├── main.js                    # Entry: registers Pinia + Vue Router
│
├── shell/
│   └── ShellNavBar.vue        # Shell navigation — reads cart/account state
│
├── shared/
│   └── eventBus.js            # mitt instance — shared event contract
│
├── router/
│   └── index.js               # Aggregates routes from all MFE domains
│
├── mfe-catalog/               # Domain: product browsing
│   ├── router.js              # Owns route: /
│   ├── store/catalogStore.js  # Domain state: products list
│   ├── components/ProductCard.vue
│   └── views/CatalogView.vue
│
├── mfe-cart/                  # Domain: shopping cart
│   ├── router.js              # Owns route: /cart
│   ├── store/cartStore.js     # Domain state: items, totals
│   ├── components/CartItem.vue
│   └── views/CartView.vue
│
└── mfe-account/               # Domain: user authentication
    ├── router.js              # Owns route: /account
    ├── store/accountStore.js  # Domain state: user session
    ├── components/AccountProfile.vue
    └── views/AccountView.vue
```

---

## Functional Domains

| Domain | Path | Responsibility |
|---|---|---|
| `mfe-catalog` | `/` | Displays product grid, triggers add-to-cart events |
| `mfe-cart` | `/cart` | Manages cart items and totals |
| `mfe-account` | `/account` | Handles simulated user login/logout |

Each domain:
- Owns its own **Pinia store** (no shared global store)
- Owns its own **route definition** (registers itself, shell composes)
- Owns its own **components and views**
- Has **no direct import dependency** on other domains

---

## Inter-Module Communication

Cross-MFE communication uses a **publish/subscribe event bus** (`mitt`).

```
ProductCard (mfe-catalog)
    │
    │  eventBus.emit('cart:add', product)     ← publishes event
    ▼
eventBus  [src/shared/eventBus.js]
    │
    │  eventBus.on('cart:add', ...)           ← shell subscribes
    ▼
App.vue (shell)  →  cartStore.addItem(product)   ← routes to cart domain
```

**Key principle:** `mfe-catalog` and `mfe-cart` never import each other.  
They only share an event name contract (`'cart:add'`). The shell is the only  
entity that knows about both — it acts as the integration layer.

---

## State Management

Each domain has its own Pinia store. There is no global store.

| Store | Domain | Responsibility |
|---|---|---|
| `catalogStore` | mfe-catalog | Products list |
| `cartStore` | mfe-cart | Cart items, quantity, total |
| `accountStore` | mfe-account | User session, login/logout |

---

## Running the Project

```bash
# Install dependencies (includes vue-router, pinia, mitt)
npm install

# Start development server
npm run serve

# Build for production
npm run build
```

Open `http://localhost:8080` in your browser.

---

## Technologies

| Tool | Role |
|---|---|
| Vue 3 | UI framework |
| Vue Router 4 | Client-side routing with lazy loading |
| Pinia 2 | Domain-scoped state management |
| mitt | Lightweight event bus for cross-MFE messaging |
| Vue CLI 5 | Build tooling |
