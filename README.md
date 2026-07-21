# Book Search — Google Books API

Search the Google Books archive and browse results as a grid of catalog cards.
Click a card to open a modal with full details (publisher, page count, language,
categories, and a link to view it on Google Books).

## Stack

- React 19 + Vite
- SCSS Modules (with a shared `_variables.scss` for palette/type tokens)
- Vitest + React Testing Library for component/integration tests

## Structure

```
src/
  api/googleBooks.js        # fetch + response normalisation, isolated from UI
  components/
    Header/
    SearchForm/
    BookGrid/                # grid, loading state, empty state
    BookCard/                 # + BookCard.test.jsx
    BookModal/
  utils/spineColor.js        # deterministic spine colour per book
  App.jsx / App.test.jsx
```

## Run it

```bash
npm install
npm run dev       # start dev server
npm run test      # run the test suite
npm run build     # production build
```

## Notes

- Loading, error, and "no results" states are all handled in `BookGrid`/`App`.
- `BookCard` is a plain function component that only knows about the `book`
  object and an `onSelect` callback — makes it straightforward to unit test.
- Grid is responsive down to a single column on narrow screens.
