# Users.au Server Starter

![A server reads the Users.au user directory with users:read permission](https://docs.users.au/images/integrations/server.svg)

A Node.js server-side example that uses the official Users.au client to read one page from your project's user directory.

1. As Project Owner, create a **Server application** and grant **Read users** (`users:read`).
2. Copy `.env.example` to `.env` and set your issuer, Client ID and Client Secret on the server.
3. Use Node.js 24.22.1 or a newer supported Node 24 release.

```sh
npm ci
npm start
npm start -- --search sam@example.com
```

Use the returned cursor to fetch the next page with `npm start -- --cursor <cursor>`. The SDK exchanges the server credentials for a short-lived token and applies only `users:read` for this request. Keep `.env` in your local server environment and use a test project for demo data.

Run `npm test` to check token and directory requests with mocked responses.

[Server application guide](https://docs.users.au/guide/server-user-management) · [简体中文](README.zh-CN.md)
