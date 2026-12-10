# Parliament Meeting

> **Status: no longer maintained.** This was a student project (2020). The backend API it uses
> (`parliament-meeting-api.herokuapp.com`, PHP + database) is not part of this repository and is
> most likely offline, so data, login and forms will not work without your own copy of that API.

A web front end for recording and viewing Thai parliament meetings: council members, parties,
ministries, conferences, arguments, attendees and costs, plus a set of analysis reports.

## Tech stack

- Angular 22 (NgModule-based, `@angular/build` application builder)
- Bulma 0.9 + jQuery 3.7 for layout, menus and modals
- Chart.js 4 for the analysis charts
- Express 5 to serve the built app in production
- Node.js 22.22.3 or newer

## Getting started

```bash
npm install
npx ng serve
```

Open `http://localhost:4200/`.

## Build and run in production mode

```bash
npm run build      # output: dist/parliament-meeting
npm start          # serves the build on $PORT (default 8080)
```

On Heroku, the `heroku-postbuild` script runs the build automatically.

## Project structure

```
src/app/
  components/
    analysis/   analysis report pages (charts and tables)
    form/       data entry forms (council member, party, ministry, conference, ...)
    view/       read-only views
    home/ login/ userview/
  services/     login, view and analysis API services, auth guard
```

## Backend API

The API base URL is hard-coded in the services and form components
(`https://parliament-meeting-api.herokuapp.com/`). To point the app at another backend, search for
that URL in `src/app` and replace it.

## Known limitations

- Login stores the user's name in `localStorage` and the route guard only checks that it exists.
  Real access control must be enforced by the backend.
- There are no automated tests.

## Changelog

- **2026-12:** Upgraded from Angular 9 to Angular 22, Express 4 to 5 and Node 12 to 22; removed
  unused and vulnerable packages (moment, angular2-chartjs, ng2-charts, protractor, karma, tslint).
  `npm audit` reports 0 vulnerabilities.
