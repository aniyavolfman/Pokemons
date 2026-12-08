# Notes

Live demo: https://aniyavolfman.github.io/Pokemons/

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

## Feature 2

### Prompt

Додай над каталогом поле пошуку за імʼям покемону.
Якщо пошук іде через API, використай наявну функцію запиту з pokemonApi.ts.
Коли нічого не знайдено, сторінка показує повідомлення про це.
Готово, коли сторінка показує картки за запитом імені покемона згідно пошуку, з частковим та повним збігом. Якщо резульаттів не знайдено - показує запис про це. Щоб перевірити - із запитом Bulbasaur має бути картка Bulbasaur, із запитом gygy7 - запис, що нічого не знайдено, із tle - мінімум 2 картки Squirtle та Wartortle. 
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 2» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Search Pokémon by name

##### Context

The catalog page shows Pokémon 20 per page from `GET /pokemon?limit=20&offset=N`. The task is to add a name search field above the catalog. Partial and full matches must work. If nothing matches, the page shows a message.

PokeAPI has no partial-name search. It has only an exact lookup, `/pokemon/{name}`. So the app loads the full name list once (`/pokemon?limit=100000`, about 1350 entries, one request) through the existing `request` function in `pokemonApi.ts`. Then it filters the list in the browser.

Answers from the user:
- Search runs while the user types, with a 300 ms debounce.
- Results use the existing pagination, 20 per page.
- The query is not stored in the URL. The search field resets after a reload.
- Special forms (for example, `pikachu-rock-star`) are included, as in the catalog.

##### Step 0: NOTES.md

Add section `## Feature 2` with `### Prompt` (the prompt verbatim), `### Plan changes` (in Ukrainian, or `None`), and `### Plan` (this plan with every heading 3 levels lower).

##### Step 1: API and utils

1. `src/utils/pokemonApi.ts`:
   - Move the shared mapping (`results` → `Pokemon[]`, with the existing error handling) into a private helper `toPokemons`. `fetchPokemonPage` uses it and keeps its behavior.
   - Add `fetchAllPokemons(signal)`. It calls the existing `request`, `readJson` and `isListResponse` with `limit=100000`.
2. `src/utils/filterPokemonsByName.ts`: a case-insensitive substring match. It trims the query and turns inner spaces into `-`, so `mr mime` finds `mr-mime`.
3. `src/utils/loadError.ts`: move `LoadError` and the unique-id generator out of `usePokemonList.ts`, so both hooks can use them. Behavior stays the same.

##### Step 2: Hooks

1. `src/hooks/useDebouncedValue.ts`: returns the value after 300 ms without changes.
2. `src/hooks/usePokemonSearch.ts` takes `(query, page)`:
   - It loads the full list only when the query is first non-empty. Later queries use the cached list, so there is no new request.
   - It returns the same shape as `usePokemonList`: `{ pokemons (one page of matches), totalCount, isLoading, error, retry }`.
   - `retry` loads the list again.

##### Step 3: Components (`.tsx` + `.module.scss`, mobile first)

1. `ui/SearchInput`: a controlled `<input type="search">` with a visually hidden `<label>` "Search Pokémon by name" and the placeholder "Search by name…". Full width on mobile, limited width from tablet up.
2. `ui/EmptyState`: a centered message with `role="status"`, for example: `No Pokémon found for "gygy7".`

##### Step 4: CatalogPage

1. Place the search field between the page header and the cards.
2. State: `query` (the raw input value) and `searchPage` (starts at 1). Every input change sets `searchPage` back to 1.
3. If the debounced query is empty, the page shows the catalog (`usePokemonList` + `?page=`), as now. Otherwise it shows the search results (`usePokemonSearch`) with their own pagination. `?page=` is not changed.
4. The catalog hook keeps its data. When the user clears the field, the catalog page comes back without a new request.
5. Loader label while searching: "Searching Pokémon…". Errors use the same toast and `ErrorState` with Retry. The `?page=999` correction applies to the catalog only.
6. If `CatalogPage.tsx` grows past ~100 lines, I move the catalog/search choice into a hook `useCatalogView`.

UI text is in English, like the existing UI.

##### Verification

1. `npm run build` and `npm run lint` must pass.
2. Browser (Claude in Chrome, `npm run dev`):
   - `Bulbasaur` → one card, bulbasaur.
   - `gygy7` → the "No Pokémon found" message, no cards, no pagination.
   - `tle` → at least squirtle and wartortle.
   - `BULBA` → bulbasaur (no case sensitivity).
   - `a` → pagination over the results. Next works. A new letter resets to page 1.
   - Clear the field → catalog page from `?page=` comes back.
   - Replace `fetch` with an error → toast + Retry. Restore it, then Retry → results.
   - Screenshots at 360 px and desktop width. Read the console and report every error and warning.
3. No unit tests: the project has no test runner, and adding one would be a new dependency.

Not proven by these checks: slow networks, Safari/Firefox, real mobile devices.

No commit until you ask.

### Code review

`/code-review` знайшов 5 зауважень. Рішення щодо кожного ухвалив користувач.

1. **Під час введення на мить видно чужі картки** (`src/hooks/useCatalogView.ts`). `setQuery` одразу ставив сторінку 1, а запит із затримкою ще 300 мс лишався старим. Тому на мить було видно сторінку 1 старих результатів. Рішення: виправити, сторінка має відповідати запиту.
2. **Після помилки новий текст не запускає новий запит** (`src/hooks/usePokemonSearch.ts`). Повторити запит можна було тільки кнопкою Retry. Claude зробив так навмисно, щоб одна помилка давала одне сповіщення. Рішення: виправити, повторювати запит, коли поле очистили і знову ввели текст, а не тільки після Retry.
3. **Плавне зникнення прев'ю в режимі «зменшити рух»** (`src/components/pokemon/PokemonImage/PokemonImage.module.scss`). Claude вважає зауваження хибним: `transition: none` вимикає анімацію, а `.imagePreviewHidden` змінює лише її тривалість. У браузері це не перевірено. Рішення: лишити як є.
4. **Програма читання з екрана може не оголосити «No Pokémon found»** (`src/components/ui/EmptyState/EmptyState.tsx`). Елемент `role="status"` з'являється разом із текстом. З VoiceOver не перевірено. Рішення: лишити як є.
5. **Back/Forward під час пошуку змінює прихований каталог** (`src/hooks/useCatalogView.ts`). Адреса змінюється, а на екрані лишаються результати пошуку. Рішення: лишити як є.

### After review

- Перевірити, чому на 3G не видно «Searching Pokémon…» і лоадера.
- Додати для картинок Lazy Loading і Blur-up.
- Показувати розмите прев'ю, лише коли картинка не завантажилась за 150 мс.
- Відрегулювати показ розмиття, бо на швидкому інтернеті його видно, і це негарно.
- Пояснити, чи ця правка прибирає причину, чи лише ховає симптом.
- Збільшити затримку перед показом прев'ю (варіант 1, ~350 мс).
- Виправити зауваження рев'ю 1: сторінка результатів має відповідати запиту.
- Виправити зауваження рев'ю 2: повторювати запит, коли поле очистили і знову ввели текст.
- Лишити як є зауваження рев'ю 3, 4 і 5.

### Browser check

Інструмент: Claude in Chrome, сторінка http://localhost:5173. «Клік (JS)» означає програмний клік через JavaScript. «Введення (JS)» означає, що значення поля задано через JavaScript із подією `input`. «Ввів» без позначки означає введення з клавіатури.

**Пошук (перша версія)**
- Ввів `Bulbasaur` → одна картка Bulbasaur; скриншот підтвердив.
- Ввів `gygy7` → «No Pokémon found for "gygy7".», 0 карток, пагінації немає; скриншот підтвердив.
- Ввів `tle` → 12 карток: squirtle, wartortle, stantler, grotle, crustle, litleo, dottler, orbeetle, chewtle, flittle, greninja-battle-bond, orbeetle-gmax; скриншот підтвердив.
- Клік за координатами в поле, ввів `BULBA` → текст не ввівся, бо поле втратило фокус; у полі лишилось `tle`.
- Клік по елементу поля, ввів `BULBA` → одна картка bulbasaur.
- Ввів `a` → пагінація «1 2 3 4 5 … 44».
- Клік (JS) «Next →» → сторінка 2, перша картка sandslash, адреса не змінилась.
- Дописав `r` → сторінка 1, перша картка charmander.
- Очистив поле → каталог із 20 карток, перша bulbasaur, сторінка 1.
- Переглянув запити до PokeAPI → повний список 1 раз, сторінки каталогу 2 рази.
- Перезавантажив, підмінив `fetch` на мережеву помилку, ввів `pika` → сповіщення «Network error…», напис і кнопка Retry; скриншот підтвердив.
- Повернув `fetch`, клік (JS) Retry → 17 карток pikachu, Retry зникла.
- iframe 360 px, введення (JS) `tle` → поле 326 px, без горизонтального скролу, 1 колонка; скриншот підтвердив.
- Консоль → тільки службові повідомлення Vite і React DevTools, помилок немає.

**Лоадер пошуку**
- Перезавантажив, затримав (JS) відповідь зі списком на 3 с, введення (JS) `tle` → 0,1 с каталог; 0,4–3,0 с «Searching Pokémon…»; 4,0 с 12 карток.
- Перезавантажив, введення (JS) `tle` → запит списку тривав 6 мс, `transferSize: 0`. Пізніше з'ясувалось, що `transferSize: 0` нічого не доводить: сервер не надсилає `Timing-Allow-Origin`.

**Lazy loading і blur-up**
- Відкрив `?page=47` (вікно 815×763, 3 колонки) → через 150 мс 20 карток, картинки вантажать лише 6, у всіх 6 розмите прев'ю; через 400 мс 6 картинок завантажені.
- Прокрутив (JS) до 700 px → 15 запитів великих картинок.
- Прокрутив (JS) до кінця → 20 запитів.
- Зняв (JS) класи «завантажено» в першої картки, подія помилки (JS) у другої → скриншот: Pawmi з розмитим прев'ю, Pawmo із заглушкою «No image», Pawmot чітка.
- Консоль → помилок немає.

**Прев'ю через 150 мс**
- Відкрив `?page=47` → картинки 193–250 мс, прев'ю з'явилось через ~170 мс у всіх 15 карток.
- Відкрив `?page=58` → картинки 182–288 мс, прев'ю з'явилось через ~171 мс у всіх 15 карток.
- Повторно відкрив `?page=58` → картинки з'явились одразу, прев'ю 0 із 15.
- Консоль → помилок немає.

**Плавне проявлення прев'ю**
- Відкрив `?page=63` → картинки 102–307 мс; у картці зі 102 мс прев'ю немає; в інших 14 найбільша видимість прев'ю 2–26 %.
- Додав (JS) тестове прев'ю → прозорість 0 % (0 мс), 15 % (100 мс), 30 % (150 мс), 49 % (200 мс), 100 % (300 мс).
- Консоль → помилок немає.

**Прев'ю через 350 мс**
- Відкрив `?page=35` → картинки 167–340 мс, прев'ю 0 із 15.
- Відкрив `?page=52` → 14 картинок 133–274 мс без прев'ю; одна картинка 583 мс, прев'ю видно до 87 %.
- Консоль → помилок немає.

**Виправлення після рев'ю**
- Введення (JS) `a`, клік (JS) «4» → сторінка 4, перша картка kangaskhan.
- Введення (JS) `ab` → до 326 мс сторінка 4 і kangaskhan; на 327 мс сторінка 1 і clefable.
- Перезавантажив, підмінив `fetch` на помилку, введення (JS) `pika` → 1 запит списку, Retry, 1 сповіщення.
- Повернув мережу, введення (JS) `pikac` → так само 1 запит, Retry лишилась.
- Введення (JS) порожнього рядка → каталог: bulbasaur, ivysaur.
- Введення (JS) `pika` → 2 запити, картки pikachu, pikachu-rock-star, Retry немає.
- Введення (JS) порожнього рядка, потім `bulba` → так само 2 запити, картка bulbasaur.
- Консоль → помилок немає.

## Feature 3

### Prompt

Додай перемикач світлої і темної теми.
Вибрана тема зберігається після перезавантаження сторінки.
Готово, коли темна тема застосована при перемикачі на темній темі, світла - при перемикачі на світлій. Після перезавантаження сторінки обрана тема залишається. Як перевірити - перемикач на Dark має бути обрана темна тема, при перезавантаженні темна тема лишається. При перемикачі на Light -  світла тема, при перезавантаженні сторінки лишається на світлій.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 3» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Light / dark theme toggle

##### Context

The app has one light palette. Colors are SCSS variables (`src/styles/_variables.scss`), so they are fixed at build time. The task: add a light/dark theme toggle. The chosen theme must survive a page reload.

Answers from the user:
- The toggle is one round icon button in the header: a moon in the light theme (click → dark), a sun in the dark theme (click → light).
- First visit with no saved choice: the theme follows the OS (`prefers-color-scheme`).
- Toasts (react-toastify) follow the theme.

Notes:
- The skill files exist in `~/.claude/skills/`, not in the project. Their example palette and breakpoints differ from this project. I keep the project's existing variables and mixins.
- No new dependencies. Icons are inline SVG.

##### Step 0: NOTES.md

Add section `## Feature 3` with `### Prompt` (the prompt verbatim), `### Plan changes` (in Ukrainian, or `None`), and `### Plan` (this plan with every heading 3 levels lower).

##### Step 1: Colors as CSS custom properties

1. New partial `src/styles/_themes.scss` with two palettes:
   - `:root` — current light colors, `color-scheme: light`.
   - `:root[data-theme='dark']` — dark colors, `color-scheme: dark`. Draft: bg `#12151f`, surface `#1c2130`, text `#e6e8ef`, muted `#9aa3b2`, accent `#ef5350` (same), accent-soft `#4a2326`, shadows on black with higher alpha. I check text contrast (≥ 4.5:1) in the browser.
2. `_variables.scss`: the `$color-*` variables keep their names, but their values become `var(--color-*)`. So almost all component `.module.scss` files stay unchanged.
3. Two new variables, because the old usage breaks with `var()` or with a dark surface:
   - `$color-on-accent` (white in both themes). It replaces `color: $color-surface` used as text on the red background in `Pagination.module.scss:98`, `ScrollTopButton.module.scss:17`, `ErrorState.module.scss:30`. Without it the text becomes dark on red in the dark theme.
   - `$color-accent-glow`. It replaces `rgba($color-accent, 0.45)` in `ScrollTopButton.module.scss:58,64`. Sass `rgba()` cannot take a `var()`.
4. `globals.scss` includes `_themes.scss`.

##### Step 2: Theme logic

1. `src/types/theme.ts`: `type Theme = 'light' | 'dark'`.
2. `src/utils/theme.ts`:
   - `THEME_STORAGE_KEY = 'theme'`.
   - `getInitialTheme()`: a valid saved value from `localStorage`, otherwise the OS preference.
   - `applyTheme(theme)`: sets `data-theme` on `<html>`.
   - `saveTheme(theme)`: writes to `localStorage` inside `try/catch` (storage can be blocked).
3. `src/hooks/useTheme.ts`: `{ theme, toggleTheme }`. An effect applies the theme. `toggleTheme` saves the choice. The theme is saved only after a click, so the OS preference keeps working until the user chooses.
4. `index.html`: a small inline script in `<head>` sets `data-theme` before the first paint. Without it, a dark-theme reload first flashes the light page. It repeats the logic of `getInitialTheme` (about 5 lines); a comment links the two.

##### Step 3: Components (`.tsx` + `.module.scss`, mobile first)

1. `ui/ThemeToggle`: props `theme`, `onToggle`. A `<button type="button">` with an inline SVG (moon or sun, `aria-hidden`). `aria-label` and `title`: "Switch to dark theme" / "Switch to light theme". Round, 40 px; focus outline like other buttons.
2. `layout/Header`: takes `theme` and `onThemeToggle`, renders `ThemeToggle` on the right. The logo stays centered (the toggle is positioned absolutely at the right edge). I check that it does not overlap the logo at 320–360 px.
3. `App.tsx`: calls `useTheme()`, passes it to `Header` and `theme={theme}` to `ToastContainer`.

UI text is in English, like the existing UI.

##### Verification

1. `npm run build` and `npm run lint` must pass.
2. Browser (Claude in Chrome, `npm run dev`):
   - Clear `localStorage`, reload → theme matches the OS; record which one.
   - Click the toggle to Dark → `<html data-theme="dark">`, `localStorage.theme = "dark"`, dark colors on body, header, cards, pagination, search, footer; screenshot.
   - Reload → stays dark, no light flash (check `data-theme` right after load); screenshot.
   - Click to Light → light; reload → stays light; screenshot.
   - Toast in the dark theme: replace `fetch` with an error → dark toast; restore `fetch`.
   - Up button and current-page button: white text on red in both themes.
   - Screenshot at 360 px (iframe): toggle does not overlap the logo.
   - Read the console and report every error and warning.
3. No unit tests: the project has no test runner, and adding one would be a new dependency.

Not proven by these checks: the "follow the OS" path for the opposite OS setting (I cannot change the OS theme; I can only check one value), Safari/Firefox, real mobile devices, screen readers.

Decisions not specified by you:
- If the OS theme changes while the page is open and no choice is saved, the page does not switch live; it applies on the next load. Keeps the code small.
- No animated color transition on switch.

No commit until you ask.

### Code review

`/code-review` знайшов 8 зауважень. Рішення щодо кожного ухвалив користувач.

1. **Слабке кільце фокуса в полі пошуку в темній темі** (`src/components/ui/SearchInput/SearchInput.module.scss`). Кільце кольору `$color-accent-soft` має контраст 1.19 з фоном. Claude уточнив: при фокусі рамка поля стає червоною, а у світлій темі кільце теж слабке (1.23). Рішення: виправити, збільшити контраст і додати ховер.
2. **Контур таблетки в темній темі майже не видно** (`src/components/ui/ThemeToggle/ThemeToggle.module.scss`). Контур кольору тіні має контраст 1.21. Рішення: виправити, зробити контур помітнішим.
3. **Перемикач не відповідає плану, а назва суперечить підказці** (`src/components/ui/ThemeToggle/ThemeToggle.tsx`). Claude відхилив частину про план: таблетку просив користувач. Частина про назву правдива: `aria-label` «Dark theme» і `title` «Switch to light theme» звучать суперечливо. Рішення: прибрати `title`.
4. **Запис у localStorage всередині функції `setTheme`** (`src/hooks/useTheme.ts`). StrictMode викликає її двічі. Рішення: винести запис з функції оновлення.
5. **Вкладки не синхронізуються** (`src/hooks/useTheme.ts`). Немає слухача події `storage`. Рішення: лишити як є.
6. **Ключ `'theme'` продубльовано в `index.html`.** Зв'язок із `src/utils/theme.ts` тримається лише на коментарях. Рішення: лишити як є.
7. **`SunIcon` і `MoonIcon` визначено в `ThemeToggle.tsx`**, а не в окремих папках, як вимагає CLAUDE.md. Рішення: зробити з них звичайні JSX-константи всередині файлу.
8. **Білий текст на червоному має контраст 3.49 замість 4.5** (кнопка поточної сторінки, Retry, Up). Так було до цієї функції. Рішення: лишити як є.

### After review

- Стягнути зміни з `main` і поправити конфлікти.
- Зробити перемикач таблеткою, міні-слайдером, де видно і сонце, і місяць, і який плавно перемикається на обрану тему.
- Пояснити, чи потрібен stash `feature3-theme`.
- Видалити stash `feature3-theme`.
- Виправити зауваження рев'ю 1: збільшити контраст фокуса в полі пошуку і додати ховер.
- Виправити зауваження рев'ю 2: зробити контур таблетки помітнішим.
- Виправити зауваження рев'ю 3: прибрати `title`.
- Виправити зауваження рев'ю 4: винести запис з функції оновлення, щоб не було подвійних записів.
- Виправити зауваження рев'ю 7: зробити іконки звичайними JSX-константами всередині файлу.
- Лишити як є зауваження рев'ю 5, 6 і 8.

### Browser check

Інструмент: Claude in Chrome, сторінка http://localhost:5173. ОС у темному режимі. «Клік (JS)» означає програмний клік через JavaScript. «Клік мишею» означає справжній клік. «Перевірив (JS)» означає, що значення прочитано через JavaScript.

**Перша версія (кругла кнопка, `main` без пошуку)**
- Видалив (JS) збережену тему, перезавантажив → темна тема, `data-theme="dark"`, у `localStorage` нічого немає; скриншот підтвердив.
- Клік мишею по сонцю → світла тема, `localStorage.theme = "light"`.
- Перезавантажив → тема лишилась світла; скриншот підтвердив.
- Клік мишею по місяцю → темна тема, `localStorage.theme = "dark"`.
- Перезавантажив → тема лишилась темна.
- Перевірив (JS) контраст у темній темі → основний текст 13.1, сірий текст 6.3–7.2, білий на червоному 3.49.
- Перевірив (JS) DOM → поля пошуку немає; з'ясувалось, що гілку перемкнули на `main` без пошуку.

**Після злиття з `main`**
- Видалив (JS) збережену тему, перезавантажив → темна тема, поле пошуку темне.
- Клік мишею → світла тема; перезавантажив → лишилась світла; скриншот підтвердив.
- Клік мишею → темна тема; перезавантажив → лишилась темна.
- Ввів `tle` у темній темі → squirtle, wartortle, stantler, grotle, crustle та інші картки; скриншот підтвердив.
- Підмінив `fetch` на мережеву помилку, клік (JS) «Next →» → темне сповіщення «Network error…», Retry з білим текстом на червоному; скриншот показав, що сповіщення закриває перемикач.
- Повернув `fetch`, клік (JS) Retry → картки знову видно.
- iframe 320 і 360 px → перемикач не перекриває лого, горизонтального скролу немає; скриншот 360 px підтвердив.
- Консоль → тільки службові повідомлення Vite і React DevTools, помилок немає.

**Таблетка**
- Перезавантажив → темна тема, повзунок під місяцем, `role="switch"`, `aria-checked="true"`; скриншот підтвердив.
- Клік (JS) → світла тема; позиція повзунка за 0–300 мс: 32 → 30.2 → 19.6 → 6.0 → 0 px; скриншот: повзунок під червоним сонцем.
- Клік мишею → темна тема; перезавантажив → лишилась темна, повзунок одразу на місці, 0 анімацій.
- Клік мишею → світла тема; перезавантажив → лишилась світла.
- iframe 320 і 360 px → таблетка не перекриває лого, горизонтального скролу немає; скриншот 360 px підтвердив.
- Tab на перемикач → червона рамка фокуса; Space → темна тема; скриншот підтвердив.
- Перезавантажив, консоль → тільки службові повідомлення, помилок немає.

**Виправлення після рев'ю**
- Перевірив (JS) кнопку → `title` немає, `aria-label` «Dark theme», контур `#6b7489`.
- Два кліки мишею за координатами з попередньої сесії → тема не змінилась, записів у `localStorage` немає; кліки не влучили в кнопку.
- Клік (JS) → світла тема, 1 запис; `elementFromPoint` у центрі кнопки показав саму кнопку.
- Клік мишею в центр кнопки → темна тема, 1 запис; скриншот: контур таблетки помітний.
- Навів мишу на поле пошуку в темній темі → рамка `#6b7489`; скриншот підтвердив.
- Tab на поле пошуку в темній темі → червона рамка і червоне кільце 2 px з відступом 2 px; скриншот підтвердив.
- Клік мишею → світла тема; разом 3 записи на 3 кліки (1 JS і 2 мишею); скриншот: контур таблетки помітний.
- Навів мишу на поле пошуку у світлій темі → рамка `#8b93a1`; скриншот підтвердив.
- Tab на поле пошуку у світлій темі → червона рамка і червоне кільце; скриншот підтвердив.
- Перезавантажив → тема лишилась світла; консоль → тільки службові повідомлення, помилок немає.

## Feature 4

### Prompt

Додай  модальне вікно з докладнішими даними про покемона згідно інструкцій https://pokeapi.co/how-tos/pokemon.
клік на картку відкриває це модальне вікно, закривається кнопкою, клавішею Esc і кліком поза ним. У вікні немає undefined, null і порожніх полів.
Готово, коли клік на картку покемона відкриває модальне вікно з детальними даними про нього, закривається кнопкою, клавішею Esc і кліком поза ним. У вікні немає undefined, null і порожніх полів. Щоб перевірити, клік на картку Пікачу має відкривати модальне вікно з картинкою Пікачу та додатковою інформацією про     stats, types, abilities, moves, height, weight. Клік на Esc та поза вікном закриває його.
Перевір результат у браузері: покажи, що перевірив, що побачив і чого не перевірив.
Якщо в консолі є помилки, наведи їх.
Перед планом спитай мене про все, що незрозуміло.
Після затвердження плану спершу створи в NOTES.md розділ «Feature 4» з підрозділами Prompt, Plan changes і Plan.
У Prompt встав цей промпт без змін.
У Plan changes перелічи українською, що я просив змінити в плані, або напиши None.
У Plan встав затверджений план без змін, тільки зроби його заголовки на три рівні нижчими.

### Plan changes

None

### Plan

#### Plan: Pokémon details modal

##### Context

The catalog shows cards with only an image and a name. The task: a click on a card opens a modal with more data about the Pokémon. The modal closes with a button, the Esc key, and a click outside it. The modal never shows `undefined`, `null` or empty fields.

The how-to page (https://pokeapi.co/how-tos/pokemon) says: stats, types, abilities, moves, height and weight live on `/api/v2/pokemon/{id}`; lore lives on `/pokemon-species`. It has no code recipe, no unit rules and no null handling.

Answers from the user:
- Data only from `/pokemon/{id}` (one request).
- Moves: first 20, then a "Show all" button shows the rest.
- The modal is not reflected in the URL.
- Stats: name, number and a bar (max 255).

Notes:
- No new dependencies. The modal is the native `<dialog>` element (`showModal()`): it gives Esc, a focus trap, the top layer and `::backdrop` for free.
- The skill files are in `~/.claude/skills/`, not in the project. I keep the project's variables and mixins.
- UI text in English, like the existing UI.

##### Step 0: NOTES.md

Add section `## Feature 4` with `### Prompt` (the prompt verbatim), `### Plan changes` (in Ukrainian, or `None`), and `### Plan` (this plan with every heading 3 levels lower).

##### Step 1: Types, API, hook

1. `src/types/pokemon.ts`:
   - API shape `PokemonDetailsResponse` (only the fields we read; nullable where the API allows null: `base_experience`, `sprites.*`).
   - Domain type `PokemonDetails`: `id`, `name`, `imageUrl`, `heightM?`, `weightKg?`, `baseExperience?`, `types: string[]`, `abilities: { name; isHidden }[]`, `stats: { name; value }[]`, `moves: string[]`.
2. `src/utils/pokemonDetails.ts` — `toPokemonDetails(data)`:
   - height dm → m (`/10`), weight hg → kg (`/10`); a field is left out when the value is not a positive number.
   - image: `sprites.other['official-artwork'].front_default`, else `sprites.front_default`, else `getArtworkUrl(id)` (`src/utils/pokemonId.ts`). `PokemonImage` already shows a "No image" placeholder if it fails.
   - names: `-` → space (`lightning-rod` → `lightning rod`); capitalized in CSS, like card names.
   - lists drop items with empty names; moves sorted A–Z.
3. `src/utils/pokemonApi.ts` — `fetchPokemonDetails(id, signal)`: reuses `request`, `readJson`, `httpError`, `invalidResponseError`; a type guard `isDetailsResponse` checks `id`, `name`, and that `types`, `abilities`, `stats`, `moves` are arrays.
4. `src/hooks/usePokemonDetails.ts` — `(id: number | null) → { details, isLoading, error, retry }`, same pattern as `usePokemonList` (AbortController, `attempt`, `createLoadError`). `id === null` → no request.

##### Step 2: Components (`.tsx` + `.module.scss`, mobile first)

1. `ui/Modal` — generic: props `title` (for `aria-labelledby`), `onClose`, `children`.
   - On mount `showModal()`; on unmount `close()` and focus goes back to the element that had it (the card button).
   - Esc: `onCancel` → `preventDefault()` + `onClose()` (React controls the state).
   - Click outside: `onClick` where `event.target === dialog` (the inner wrapper covers the whole content box, so only the backdrop hits the dialog itself).
   - Close button "×" with `aria-label="Close"` in the top-right corner, 44 px target.
   - Styles: full width minus margins on mobile, `max-width` 640 px from tablet, `max-height` 90vh with inner scroll, dark `::backdrop`, uses theme colors.
2. `pokemon/PokemonDetail` — (CRUD "Detail") renders `PokemonDetails`: `PokemonImage` (reused), name, `#025`, type badges, facts list (height, weight, base experience — only present values), abilities (hidden one marked "hidden"). Mobile: one column; tablet: image left, facts right. Each section renders only if it has data.
3. `pokemon/PokemonStats` — list of stats: name, number, `<meter min=0 max=255>` styled as a bar (no inline styles needed).
4. `pokemon/PokemonMoves` — chips; first 20; button "Show all (N)" / "Show less" when there are more than 20; heading shows the count.
5. `pokemon/PokemonItem` — the card gets `onSelect(pokemon)`. The name becomes a `<button>` inside `<h2>`, and its `::after` stretches over the whole card, so a click anywhere on the card opens the modal (valid HTML, keyboard-accessible). Focus ring on the card via `:has(:focus-visible)`.
6. `pokemon/PokemonList` — passes `onSelect` through.

##### Step 3: CatalogPage and globals

1. `CatalogPage`: `selected: Pokemon | null` state; `usePokemonDetails(selected?.id ?? null)`. When `selected` is set, render `Modal` with title = name and content: `Loader` while loading, `ErrorState` with Retry on error, `PokemonDetail` when loaded. A details error also shows a toast (same effect pattern as the list).
2. `globals.scss`: `html:has(dialog[open]) { overflow: hidden; }` — the page does not scroll behind the modal.

If `CatalogPage.tsx` passes ~100 lines, I move the modal content into `pokemon/PokemonDetailModal` (props: `pokemon`, `details`, `isLoading`, `error`, `onRetry`, `onClose`).

##### Verification

1. `npm run build` and `npm run lint` must pass.
2. Browser (Claude in Chrome, `npm run dev`):
   - Search "pikachu", click the card with the mouse → modal with the Pikachu image, types, height 0.4 m, weight 6 kg, abilities, stats with bars, first 20 moves; screenshot.
   - "Show all" → all moves; "Show less" → 20.
   - Scan the modal text (JS) for `undefined`, `null`, `NaN` and empty headings/values.
   - Close by: the × button, Esc, a click on the backdrop. A click inside the modal does not close it. Focus returns to the card.
   - Keyboard: Tab to a card, Enter opens the modal.
   - A Pokémon with `base_experience: null` (a form with id > 10000, found via the API) → no "Base experience" row.
   - Error: replace `fetch` with a failure → toast + Retry in the modal; restore `fetch`, Retry → data.
   - Dark theme and 360 px width (iframe): screenshots.
   - Read the console; report every error and warning.
3. No unit tests: the project has no test runner, and adding one is a new dependency.

Not proven by these checks: Safari/Firefox (`<meter>` styling differs per engine), real mobile devices, screen readers.

Decisions not specified by you:
- Moves sorted A–Z: the API order is not meaningful to a reader.
- Type badges use one accent color, not a color per type: less code.
- The 404 text from `httpError` says "this page of Pokémon"; I keep it. A 404 is unlikely because ids come from the list.
- Opening the modal hides the page scrollbar, so the page may shift by the scrollbar width on desktop.

No commit until you ask.

### Code review

`/code-review` знайшов 6 зауважень. Рішення щодо кожного ухвалив користувач.

1. **Вікно може закритись без оновлення стану** (`src/components/ui/Modal/Modal.tsx`). Оброблялась лише подія `cancel`. Якщо Chrome не дає її скасувати, вікно закривається саме, а `selected` лишається заданим. Тоді клік на ту саму картку нічого не відкриває. Рішення: додати `onClose` на `<dialog>`.
2. **Сповіщення про помилку деталей під затемненим фоном** (`src/pages/CatalogPage/CatalogPage.tsx`). `<dialog>` лежить у верхньому шарі, тому сповіщення не можна закрити. Рішення: варіант (а), не показувати сповіщення; у вікні достатньо ErrorState з Retry.
3. **Повторне відкриття показує старий результат** (`src/hooks/usePokemonDetails.ts`). Поки йде новий запит, видно стару помилку або старі дані без лоадера. Рішення: очищати результат, коли змінюється `id`, і показувати лоадер.
4. **Текст помилки 404 говорить про «сторінку»** (`src/utils/pokemonApi.ts`). Рішення: лишити як є.
5. **У `PokemonDetailModal` немає файлу `.module.scss`**, як вимагає CLAUDE.md. Рішення: лишити як є.
6. **Заголовок вікна з дефісом** (`PokemonDetailModal.tsx`), наприклад «Mr-mime», а в тексті вікна «Mr Mime». Рішення: лишити як є.

### After review

- Виправити зауваження рев'ю 1: додати `onClose` на `<dialog>`.
- Виправити зауваження рев'ю 2: не показувати сповіщення для помилок деталей, лишити помилку у вікні.
- Виправити зауваження рев'ю 3: очищати результат, коли змінюється `id`, і показувати лоадер.
- Лишити як є зауваження рев'ю 4, 5 і 6.

### Browser check

Інструмент: Claude in Chrome, сторінка http://localhost:5173, вікно 375 px. «Клік (JS)» означає програмний клік через JavaScript. «Клік мишею» означає справжній клік. «Перевірив (JS)» означає, що значення прочитано через JavaScript.

**Перша версія**
- Ввів `pikachu` у пошук, клік мишею на картинку картки → вікно з картинкою Пікачу, #025, Electric, Height 0.4 m, Weight 6 kg, Base experience 112; скриншот підтвердив.
- Перевірив (JS) текст вікна → немає `undefined`, `null`, `NaN` і порожніх елементів; abilities static і lightning rod (hidden); 6 stats; 20 moves з 110; фокус на кнопці Close; сторінка під вікном не прокручується.
- Прокрутив вікно → stats зі смужками, але назва «Hp» замість «HP», і заголовок з кнопкою × зник угорі; скриншот підтвердив.
- Клік мишею «Show all (110)» → 110 moves, кнопка «Show less», `aria-expanded="true"`.
- Esc → вікно закрилось, фокус повернувся на картку, прокрутка сторінки знову працює.
- Enter на картці у фокусі → вікно відкрилось.
- Клік мишею на картинку всередині вікна → вікно лишилось відкритим.
- Клік мишею на темний фон під вікном → вікно закрилось.

**Після виправлень «HP» і заголовка, що прилипає**
- Клік мишею на картку Пікачу, прокрутив вікно → заголовок з × лишився вгорі, назва «HP»; скриншот підтвердив.
- Клік мишею на × → вікно закрилось, фокус на картці.
- Знайшов (JS) через API покемонів з `base_experience: null`, ввів `excadrill-mega`, клік мишею на картку → Ground, Steel, 0.9 m, 60 kg, рядка «Base experience» немає; скриншот підтвердив.
- Підмінив `fetch` на мережеву помилку, клік (JS) на картку → у вікні «We couldn't load this Pokémon's details.» і Retry, сповіщення «Network error…» під затемненим фоном; скриншот підтвердив.
- Повернув `fetch`, клік мишею Retry → дані Excadrill-Mega завантажились.
- Клік (JS) на перемикач теми, ввів (JS) `pikachu`, клік (JS) на картку → вікно в темній темі; скриншот підтвердив.
- iframe 800 px, ввів (JS) `pikachu`, клік (JS) на картку → вікно шириною 640 px, картинка зліва, факти справа, без горизонтального скролу; скриншот підтвердив.
- Консоль → тільки службові повідомлення Vite і React DevTools, помилок немає.
- Клік (JS) на перемикач теми → повернув світлу тему.

**Після рев'ю**
- Відкрив сторінку, ввів `pikachu`, клік мишею на картку → вікно з даними, у StrictMode не закрилось само.
- Закрив вікно через `dialog.close()` (JS) → `<dialog>` зник з DOM; клік (JS) на ту саму картку → вікно знову відкрилось.
- Підмінив `fetch` на помилку, клік (JS) на × і клік (JS) на картку → стани вікна: лоадер, потім помилка; сповіщень 0.
- Повернув `fetch`, клік (JS) на × і клік (JS) на картку → стани вікна: лоадер, потім дані; старої помилки не було.
- Esc → вікно закрилось, фокус повернувся на картку.
- Консоль → тільки службові повідомлення Vite і React DevTools, помилок немає.
