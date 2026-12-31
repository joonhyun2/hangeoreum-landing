# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

The spec is `docs/PRD.md` (Korean). It is the source of truth for scope, page copy, DB schema and analytics; read the relevant section before building anything.

Example landing page images are outside the repo, in `../landing_page_example_image/`.

## Commands

- `npm run dev`: development server at http://localhost:3000
- `npm run build`: production build, including type checking
- `npm start`: serve the production build
- `npm run lint`: ESLint

There is no test runner yet.

## What this is

A pre-launch demand test for 한걸음 (Hangeoreum), an AI counseling + CBT task app. Instagram ad traffic lands on the page, and we measure whether visitors leave an email and whether they reserve a discounted subscription. All UI copy is Korean, and layouts are mobile-first.

## How to work

The spec sets the process. The user (준) says when to start. Build one unit at a time and explain the core code by analogy to Spring. Move on only after the user has understood it, checked that it works, and committed.

1. Project creation and first Vercel deploy
2. Landing page and sticky top bar
3. Apply form, saving to the DB, completion popup
4. Privacy policy
5. GA4 and Meta Pixel

## Architecture

Hosted on Vercel, with Supabase Postgres (Seoul region). The app uses Next.js (App Router), TypeScript, Tailwind CSS and npm. Before writing Next.js code, read `AGENTS.md`: it points to the docs bundled with the installed version.

Flow: `/` (landing) → any of three "사전 신청하기" buttons (hero, sticky bar, bottom) → `/apply` → save to `signup` → completion popup.

Out of scope: login, payment, AI chat, admin screens, automated email. Signups are viewed directly in the DB.

## Constraints that protect the experiment

These are easy to break with a reasonable-looking change:

- **Price appears only on `/apply`**, never on the landing page. Every visitor sees the same page.
- **The two offer choices must not be biased**: same size and color, nothing preselected. Implement them as radio buttons styled to look like checkboxes. Submit is enabled only when both the email and a choice are filled in.
- **The store icons are not download buttons**; they sit next to "출시 전 사전 신청 중".
- **Collect only the email and the offer answer.** Never ask for name, phone, card details, or health information such as mood or diagnosis.
- **`signup.email` is unique.** Applying again with the same email updates the answer instead of adding a row. The row also stores the price shown (`offer_price`, 9900) and the UTM values, which arrive on the landing page and so must survive the move to `/apply`.

## Analytics

| When | GA4 | Meta Pixel |
| --- | --- | --- |
| Landing viewed | `landing_view` | `PageView` |
| 사전 신청하기 clicked | `cta_click` | nothing |
| Signup saved successfully | `signup_complete` with `answer` (`yes`/`no`) | `Lead` |

- Fire the signup events only after the save succeeds, not on click.
- Never send the email or the offer answer to Meta, and keep automatic advanced matching off.
- Metrics count people, not clicks. Rates are calculated from GA4 and cross-checked against the DB.

The whole project is done when one signup completed inside the Instagram in-app browser, opened from the ad URL, shows up exactly once each in the DB, GA4 and Meta.
