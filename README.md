# ParliamentMeeting

Angular 22 front end for the parliament meeting system. Requires Node.js 22.22.3 or newer.

## Development server

Run `npm install`, then `npx ng serve` and open `http://localhost:4200/`.

## Build

Run `npm run build`. The output goes to `dist/parliament-meeting`.

## Production

Run `npm run build` and then `npm start` to serve the built app with Express on `$PORT` (default 8080). On Heroku the `heroku-postbuild` script builds the app automatically.
