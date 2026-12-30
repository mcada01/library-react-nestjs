# Library (React + NestJS)

Full stack app to manage books and authors. Built as a technical assessment.

## Screenshots

![Book list](docs/screenshots/library-libros.png)

![New book form](docs/screenshots/library-nuevo-libro.png)

## Tech stack
- **Web:** React 17, Redux, Redux-Saga, React Router 5, React Hook Form, Bootstrap 4
- **API:** Node.js, NestJS 7, TypeORM
- **Database:** PostgreSQL

## Features
- Create, edit and delete books and authors
- Paginated lists with search

## Project structure
    web/   React app
    api/   NestJS REST API

## Getting started
Requirements: Node.js, npm and PostgreSQL. Create a database named `library`.

### API
    cd api
    cp .env.example .env   # set DB_PASSWORD
    npm install --legacy-peer-deps
    npm run start

### Web
    cd web
    cp .env.example .env
    npm install --legacy-peer-deps
    npm start

On Node 17 or newer, set `NODE_OPTIONS=--openssl-legacy-provider` before `npm start`.
