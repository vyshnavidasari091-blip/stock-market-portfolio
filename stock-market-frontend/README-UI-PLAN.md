UI Refactor Plan

Commands to install required packages (already run):

```bash
npm install recharts framer-motion axios react-loading-skeleton react-spinners classnames react-toastify
```

Scaffolded folders:
- `src/components`
- `src/pages`
- `src/services`
- `src/hooks`
- `src/context`
- `src/assets`
- `src/styles`

Next steps I will perform when you confirm:
1. Move the big `App.js` into `src/pages/StocksPage.js` and `WatchlistPage.js`.
2. Create reusable components: `Nav`, `Dashboard`, `StockCard`, `StockModal`, `Charts`.
3. Add Framer Motion wrappers and Recharts charts.
4. Polish styles in `src/styles/global.css` and ensure responsive layouts.

If you want me to continue now, reply `continue` and I'll perform the next refactor step.
