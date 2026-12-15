# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML + CSS + vanilla JS, served by the existing Express app (`express.static`). Chosen because it needs no build step, no CORS (same origin as the API), and no change to the Docker setup.

## Users

Two audiences, both real: people who want to shorten and share a link quickly, and recruiters/reviewers looking at the project as a CV piece. The CV audience still expects a working product, not a mockup.

## Product Purpose

A URL shortener: a signed-in user pastes a long http(s) link, gets a short code back, and shares `<host>/<code>`, which redirects to the original. Success: paste, shorten, copy in seconds.

## Operating Context

Used in a browser on desktop or phone, usually mid-task (about to paste a link into a chat, post or document). The user arrives, does one thing, and leaves.

## Capabilities and Constraints

- API (same origin): `POST /users/register` {email, password (min 7)} → user; `POST /users/login` → {token}; `POST /` with `Authorization: Bearer <token>` {originalUrl} → {code}; `GET /me/urls` → {urls: [{code, originalUrl, createdAt, click}]}; `GET /:code` redirects.
- Shortening requires login. Only `http`/`https` URLs are accepted.
- Validation errors come back as 400 with zod field errors; bad token is 401; duplicate email is 409.
- No delete, edit, custom codes or analytics beyond a click count exist. Do not show them.
- Because `/:code` is a catch-all, frontend files must be served before the URL router.

## Brand Commitments

No name beyond the repo name "shorten-url". The user chose the category-standard look on purpose (no novelty world); the craft bar is the Vercel dashboard.

## Evidence on Hand

No real users, usage numbers or testimonials. Do not invent any.

## Product Principles

1. Paste → short link → copied is the whole product; everything else is secondary.
2. Show only what the API really does.
3. It must actually work end to end, because reviewers will try it.
