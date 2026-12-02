# Watch Store

React + Vite + Tailwind CSS + Firebase Authentication diye banano watch collection app.

## Features
- Google login, email/password register o login, logout
- Login korle watch collection dekhay (protected route)
- Search, brand filter, price sort (controlled input)
- Watch e click korle details page: colour, price, brand, water resistance, strap material, case material ইত্যাদি
- Register/Login form e validation
- Watch er data `src/data/watches.js` file e, ছবি SVG diye code e আঁকা

## Chalanor niyom
Node.js 22.12 ba tar notun version lagbe.

```bash
npm install
copy .env.example .env
notepad .env
npm run dev
```
`.env` e Firebase er 4 ta value boshan (`study-planner` project er moto):
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
```
Firebase Console e **Authentication > Sign-in method** theke Google ar Email/Password enable korte hobe.
Browser e http://localhost:5173 open korun.

## Notun watch jog korte
`src/data/watches.js` e ekta object copy kore field gulo bodle din. Brand er naam kolpito, chaile real data boshan.

## Deploy (Vercel)
- `vercel.json` ache, tai refresh korle 404 ashbe na
- Vercel e same 4 ta Environment Variable din
- Live domain Firebase er **Authorized domains** e add korun

## Folder structure
```
src/
  data/         watches.js (sob watch er tothyo)
  components/   WatchCard, WatchImage, Navbar, FormField, route guard...
  context/      Auth context
  hooks/        useAuth, useForm
  pages/        Watches, WatchDetails, Login, Register, NotFound
  utils/        validation, auth error message
```
