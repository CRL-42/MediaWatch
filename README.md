# MediaWatch

A third party watchlist application to track and manage your media intake, allowing you to track all the media items you want to watch in one place despite them being on multiple platforms.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## concurrently run server and client together

Instal concurrently using 'npm install -D concurrently' to run both the server and client side in one comand.

## Download

In a terminal input and run the following:

git clone https://github.com/CRL-42/MediaWatch.git
cd MediaWatch
npm install

## Create the MySQL database

In a terminal input and run the following:

CREATE DATABASE MediaWatchDB;

## dotenv file setup

Create a .env file in the /server folder and fill with the below contents:

DB_NAME=MediaWatchDB
DB_USER=root
DB_PASSWORD=root
DB_HOST=localhost
DB_PORT=3306
PORT=8080
TMDB_API_URL=https://api.themoviedb.org/3
TMDB_API_TOKEN=TMDB_API_TOKEN

Change the DB_USER and DB_PASSWORD to match your mySQL credentials.
Change the TMDB_API_TOKEN to match your TMDB bearer token

## Server-side TMDB setup

The server exposes `/api/tmdb/search`. It forwards
requests to TMDB's `/search/multi` endpoint using a server-side bearer token.

1. Establish a bearer token with TMDB.
2. Set `TMDB_API_TOKEN` to your TMDB bearer token.
3. Start the server with `npm run dev:server`.

The TMDB token is not sent to the client.

## Run application

In a terminal input and run the following:

npm start
