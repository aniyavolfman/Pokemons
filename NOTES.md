# Notes

## Feature 1

### Prompt

Створи сторінку-каталог з картками покемонів.
Дані бери з pokeapi.co.
Документація API: https://pokeapi.co/v2.
Стек: React + TypeScript + Vite + SCSS Modules (`.module.scss` per component), mobile-first responsive layout.
Готово, коли на сторінці є 20 карток із картинкою і назвою. Поки дані завантажуються, видно індикатор, якщо є помилка - виводиться через сповіщення справа вгорі.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 1» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

- Додати `.gitignore`, який ігнорує `package-lock.json`, `.env` і `.vscode`.
- Додати фавіконку з Пікачу.

### Plan

#### Plan: Pokémon catalog page

##### Context

The repo is empty (only `NOTES.md` and `.vscode/`). The goal is a catalog page with 20 Pokémon cards (image + name) from PokeAPI. A loader shows while data loads. An error shows as a toast in the top-right corner. Stack: React + TypeScript + Vite + SCSS Modules, mobile-first.

Answers from the user:
- Scaffold with Vite in this folder.
- One request to `https://pokeapi.co/api/v2/pokemon?limit=20`; image URL is built from the id.
- Error toast via `react-toastify`.
- UI text in English.

Notes:
- The docs link in the prompt (`https://pokeapi.co/v2`) is not the real path. Docs: `https://pokeapi.co/docs/v2`. API base: `https://pokeapi.co/api/v2`.
- The skill files named in global CLAUDE.md (`.claude/skills/*.md`) do not exist. I follow the rules in CLAUDE.md itself.

##### Step 0: NOTES.md

Add section `## Feature 1` with `### Prompt` (prompt verbatim), `### Plan changes` (in Ukrainian, or `None`), `### Plan` (this plan, every heading 3 levels lower).

##### Step 1: Scaffold

1. Run `create-vite` with template `react-ts` in the scratchpad, then copy its files into the project root. This keeps `NOTES.md` and `.vscode/` untouched. I check the create-vite version and its flags before running.
2. `npm install`.
3. Dependencies:
   - `sass` (dev) — needed to compile `.module.scss`.
   - `react-toastify` — error toast (user choice). I check how the installed version loads its CSS.
4. Remove template demo code: `App.css`, `index.css`, `assets/react.svg`, `public/vite.svg`, demo content of `App.tsx`. Set `<title>` to "Pokémon Catalog".
5. `.gitignore`: keep the template entries and make sure it ignores `package-lock.json`, `.env` (plus `.env.*`, except `.env.example`) and the whole `.vscode/` folder (remove the template's `!.vscode/extensions.json` exception).
6. Favicon: download the Pikachu sprite (`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png`) to `public/favicon.png`. In `index.html`: `<link rel="icon" type="image/png" href="/favicon.png" />`.

##### Step 2: Files

```
src/
  styles/
    _variables.scss     colors, spacing, radius, breakpoints, font sizes
    _mixins.scss        tablet (768), tablet-landscape (1024), desktop (1440), visually-hidden
    globals.scss        reset, body font, background
  types/pokemon.ts      PokemonListResponse (API), Pokemon { id, name, imageUrl }
  utils/pokemonApi.ts   fetchPokemonList(signal): fetch list, throw on !res.ok, map to Pokemon[]
  utils/pokemonId.ts    getIdFromUrl(url), getArtworkUrl(id)
  hooks/usePokemonList.ts  { pokemons, isLoading, error } with AbortController
  components/
    ui/Loader/Loader.tsx + Loader.module.scss          spinner, role="status", "Loading…" text
    pokemon/PokemonList/PokemonList.tsx + .module.scss  grid of items
    pokemon/PokemonItem/PokemonItem.tsx + .module.scss  card: img (lazy, alt=name, width/height attrs) + name
  pages/CatalogPage/CatalogPage.tsx + .module.scss     page heading, uses hook, Loader or List, fires toast on error
  App.tsx               <CatalogPage /> + <ToastContainer position="top-right" />
  main.tsx              imports globals.scss
```

No own toast component: `react-toastify` provides it. `PokemonList` / `PokemonItem` follow the CRUD naming in CLAUDE.md.

Image URL: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png`. The id is the last path segment of `results[i].url`.

Error toast: `CatalogPage` calls `toast.error(message, { toastId: 'pokemon-load-error' })` in an effect when `error` changes. `toastId` stops a duplicate toast in React StrictMode. Aborted requests (unmount) are not errors.

##### Step 3: Layout (mobile first)

- Grid: 2 columns base (360px), 3 at `tablet`, 4 at `tablet-landscape`, 5 at `desktop`. Max width container centered.
- Card: white background, radius, light shadow, image square with `object-fit: contain`, name capitalized and centered.
- Loader centered in the content area.
- Only mixins, no raw `@media`, no inline styles, camelCase classes.

##### Verification

1. `npm run build` (includes `tsc`) and `npm run lint` — must pass.
2. `npm run dev`, open in Chrome (claude-in-chrome):
   - Count cards via the DOM: expect 20, each with a loaded `<img>` and a name.
   - Screenshots at 360, 768, 1024, 1440 widths.
   - Read console messages; report every error/warning.
   - Check the tab shows the Pikachu favicon (request to `/favicon.png` returns 200).
3a. `git status --ignored`: `package-lock.json`, `.vscode/`, `node_modules/` are listed as ignored.
3. Error toast: temporarily change the API URL to an invalid one, reload, screenshot the toast top-right, read the console, then revert the change and confirm `git diff` has no trace of it.
4. Loader: the request may be too fast to see. I try to catch it on reload; if not, I report it as not visually checked (the code path is shared with the error test).
5. No unit tests: the project has none and the prompt did not ask for them.

Not proven by these checks: behaviour on real slow networks, Safari/Firefox, real mobile devices.

No commit — only when the user asks.

### Code review

`/code-review` знайшов 9 зауважень. Рішення щодо пунктів 1–6 ухвалив користувач. Пункти 7–9 відхилив Claude, користувач їх не коментував.

1. **Порожня сторінка після невдалого першого завантаження** (`src/hooks/usePokemonList.ts`). Після закриття сповіщення немає ні тексту, ні способу повторити запит. Рішення: виправити, додати кнопку Retry і напис над нею.
2. **Будь-який `TypeError` показується як «Network error»** (`src/hooks/usePokemonList.ts`), навіть помилка в коді. Рішення: класифікувати помилки й показувати конкретний текст.
3. **Однаковий `toastId` ховає друге сповіщення** (`src/pages/CatalogPage/CatalogPage.tsx`). Рішення: унікальний `toastId` для кожного сповіщення, щоб на екрані могло бути кілька сповіщень.
4. **Клік по активній сторінці додає зайвий запис в історію** (`src/components/ui/Pagination/Pagination.tsx`). Рішення: виправити, без зайвих записів і натискань.
5. **`?page=999` на мить показує порожню сітку** перед переходом на останню сторінку (`src/pages/CatalogPage/CatalogPage.tsx`). Рішення: лишити як є.
6. **Немає заглушки для відсутньої картинки** (`src/components/pokemon/PokemonItem/PokemonItem.tsx`). Claude оцінив це як малоймовірне: картинки для id 1001–10326 є. Рішення: додати заглушку.
7. **1 колонка на 360 px і точка 500 px не відповідають плану.** Відхилено: ці правки просив користувач.
8. **React 19 замість React 18.** Відхилено: огляд читав стару версію CLAUDE.md, у поточній версія React не вказана.
9. **Пагінації немає в NOTES.md.** Відхилено: пагінацію просив користувач, а оновлювати NOTES.md він не просив.

### After review

- Додати кнопку Retry, що повторює запит, і напис над нею: завантажити не вдалося, спробуйте ще раз.
- Класифікувати помилки й показувати конкретний текст кожної.
- Зробити `toastId` унікальним для кожного сповіщення, щоб кілька сповіщень могли бути на екрані одночасно.
- Прибрати зайві записи в історії й зайві натискання на активній сторінці пагінації.
- Лишити як є коротке показування порожньої сітки для `?page=999`.
- Додати заглушку для відсутньої картинки.
- Центрувати картки, якщо в ряду їх менше, ніж має бути.
- Будувати сторінку згідно із семантикою.
- Додати в header лого «Покемон» по центру.
- Додати у футер знак ©, поточний рік (не захардкоджений) і джерело даних.
- На мобільному зробити пагінацію випадаючим списком, а не цифрами.
- Лишити у випадаючому списку тільки номер сторінки, а решту речення показувати текстом.
- Додати закріплену кнопку Up справа внизу з плавною прокруткою до хедера.
- Зробити шрифт Roboto в усьому проєкті.
- Додати плавне світіння на кнопку Up.
- Прибрати ховер із кнопки поточної сторінки в пагінації.

### Browser check

Інструмент: Claude in Chrome, сторінка http://localhost:5173. «Клік (JS)» означає програмний клік через JavaScript. «Клік мишею» означає справжній клік або наведення курсора.

**Перша версія (20 карток)**
- Відкрив `/` → 20 карток (bulbasaur…raticate), усі 20 картинок завантажені, заголовок вкладки «Pokémon Catalog».
- Запросив `/favicon.png` → 200, `image/png`; іконку на вкладці не побачив, бо розширення підміняє її своєю.
- Змінив розмір вікна до 360 px → розмір не змінився (viewport 1496 px); скриншот на 1496 px показав 5 колонок.
- Відкрив сторінку в iframe 360/768/1024/1440 px → 2/3/4/5 колонок, без горизонтального скролу; скриншот 360 px показав 2 колонки.
- Тимчасово додав затримку 4 с і неправильний URL API, перезавантажив → спінер «Loading Pokémon…», потім одне сповіщення справа вгорі «Failed to load Pokémon (HTTP 400)» з `role="alert"`; помилок у консолі немає.
- Повернув код, перезавантажив → 20 карток, сповіщень немає.

**Пагінація, 1 колонка на мобільному, підзаголовок**
- Клік (JS) «Next →» → на мить індикатор, потім сторінка 2 (перша картка spearow), адреса `?page=2`.
- Клік (JS) «5» → сторінка 5 (magnemite), номери «1 … 4 5 6 … 68».
- Клік (JS) «68» → 11 карток, «Next» вимкнена, 11 з 11 картинок завантажені.
- `history.back()` → повернення на сторінку 5.
- Відкрив `?page=999` → адреса замінилась на `?page=68`.
- Відкрив iframe 360 px → 1 колонка, номери сховані, текст «Page 1 of 68»; скриншот підтвердив.
- Скриншот на 784 px → 3 колонки, номери сторінок.
- Консоль → помилок і попереджень немає.

**2 колонки від 500 px**
- iframe 360/499/500/768/1024/1439/1440 px → 1/1/2/2/2/2/5 колонок, без горизонтального скролу; скриншот не зроблено.
- Після повернення колонок для планшета й десктопа: iframe 360/499/500/767/768/1024/1440 px → 1/1/2/2/3/4/5 колонок, без горизонтального скролу.

**Виправлення після рев'ю**
- Два кліки (JS) по поточній сторінці → це `span`, історія не змінилась.
- Підмінив `fetch` на мережеву помилку, клік (JS) «Next →» → напис «We couldn't load the Pokémon. Please try again.», кнопка Retry, сповіщення про мережу, пагінація лишилась.
- Клік (JS) Retry з тією ж помилкою → два однакові сповіщення одночасно.
- Підмінив відповідь на 503, на неправильне тіло і на 429, щоразу клік (JS) Retry → разом 5 сповіщень, кожне зі своїм текстом.
- Повернув `fetch`, клік (JS) Retry → 20 карток (spearow), Retry зникла.
- Підставив двом картинкам неіснуючий URL → у картках «No image» і контур Poké Ball; скриншот підтвердив.
- Скриншот стану помилки → напис, Retry і два сповіщення (404 і мережа) справа вгорі.
- Відкрив iframe `?page=4` з помилкою з першого запиту → напис, Retry, сповіщення, пагінації немає.
- Перша спроба відновлення в iframe не вдалась: тест сам лишив `fetch` зламаним.
- Повторив з правильно відновленим `fetch`, клік (JS) Retry → 20 карток (poliwhirl) і пагінація.
- Консоль → помилок немає.

**Центрування, семантика, лого, футер, випадаючий список**
- Відкрив `?page=68` в iframe 360/500/768/1024/1440 px → у ряду 1/2/3/4/5, останній ряд (1/1/2/3/1 картки) по центру, ширина карток однакова.
- Перевірив DOM → `header`, `main > section`, `footer`, один `h1`, лого завантажене з `alt="Pokémon"`, у футері «© 2026 Pokémon Catalog» і посилання на PokeAPI та PokeAPI/sprites.
- iframe 360 px, вибрав (JS) у списку 12 → `?page=12`, перша картка piloswine; на скриншоті текст обрізаний: «Page 12 of 6».
- Після виправлення виміряв текст у списку на 320 і 360 px → «Page 68 of 68» вміщається; скриншот 360 px підтвердив.
- Скриншот десктопа на `?page=68` → останній ряд із 3 карток по центру, футер унизу.
- Перезавантажив `/` → лого по центру хедера на скриншоті; помилок у консолі немає.
- Список тільки з номером: iframe 320/360/767 px → «Page [N] of 68», 68 варіантів; на 768 px список схований.
- Скриншот 360 px → «← Prev | Page [68] of 68 | Next →» в один рядок.
- Вибрав (JS) у списку 7 → адреса `?page=7`, у списку 7; появу карток у цьому прогоні не підтвердив.

**Кнопка Up і шрифт Roboto**
- Відкрив `/` → завантажені Roboto 400/500/700; шрифт Roboto у `body`, `h1`, картках, кнопках, `select`, футері.
- Угорі сторінки → кнопки Up немає.
- Прокрутив на 1500 px → кнопка Up з'явилась, `position: fixed`, 24 px від правого і нижнього краю.
- Клік (JS) Up → через 0,12 с позиція 767 px, потім 0; кнопка зникла.
- Підмінив `fetch` на помилку, клік (JS) «Next →» → у сповіщенні шрифт Roboto.
- Прокрутив колесом миші вниз → на скриншоті кнопка Up справа внизу не перекриває пагінацію і футер.
- Клік мишею по Up → позиція 0, хедер угорі, кнопка зникла.

**Світіння Up і ховер поточної сторінки**
- Прокрутив униз → у кнопки Up анімації `fadeIn` (0,15 с) і `glow` (2,4 с, безкінечно); розмір світіння за 2 с: 3,5 → 13,3 → 18,0 → 14,3 → 4,7 px.
- Навів мишу на поточну сторінку «1» → фон червоний, текст білий, курсор `default`; скриншот показав, що ховеру немає.
- Навів мишу на «2» → фон світло-рожевий, курсор `pointer`.
- Консоль → помилок і попереджень немає.
