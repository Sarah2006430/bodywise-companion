# Bodywise Companion

**Live app:** https://bodywise-companion-rust.vercel.app

A mobile web app built for the **Mosaic Fellowship Builder Round**: *the leaflet that should have come in the box.*

> Concept app. Not an official Bodywise or Mosaic Wellness product. Guidance only, not medical advice.

## The problem (from 5 customer interviews)

I interviewed 5 Be Bodywise customers. The pattern was consistent:

| Finding | Customers |
|---|---|
| Bought on Amazon or Nykaa, not the Bodywise website | 5 / 5 |
| Never saw Mosaic's quiz or doctor consult | 5 / 5 |
| Unsure if the product was right for them or working | 5 / 5 |
| Used the product properly (forgetting was *not* the problem) | 5 / 5 |

Customers guessed which product or strength to use and didn't know what results to expect. When the guess worked, they stayed and rebought. When it didn't, one had a reaction, told no one, saw an outside dermatologist and quietly stopped buying.

**The insight:** marketplaces take the customer relationship away from Mosaic. The **pack** is the one touchpoint Mosaic always owns, so the app starts from a QR code on the pack.

## What the app does

| Feature | Which customer problem it answers |
|---|---|
| **Scan your pack** (QR) | Reaches buyers wherever they bought |
| **Fit check** (7 questions, stamped verdict, right strength) | Wrong fit (A), guessing 1% vs 2% (D), fear it won't suit (E) |
| **Start safely**: patch test + how to use | No patch test before a reaction (A) |
| **90-day plan**: what's normal week by week | Not knowing how long results take (B, C) |
| **Weekly check-in + 13-week card + photos** | Staying only while progress is visible (B–E) |
| **Is this normal?** | Anxiety during the wait (B, C, E) |
| **Routine & clash checker** | Strength confusion (D), too many products (C) |
| **Report for your doctor** (PDF / share) | Saw a dermatologist with nothing to show (A) |
| **Something's wrong** → stop + doctor + report to brand | Silent churn after a reaction (A) |
| **Mosaic team view** (sample data) | Brand finds out about problem products early |
| Login (on-device profile) + Settings | Profile, check-in day calendar reminder, larger text, export / delete data |

## Design

Concept: the product leaflet, redone properly. Serif headings (Fraunces), hairline rules, a light blue cover fold, a rubber-stamp verdict and a pill-calendar style 13-week card. Mobile-first, no emoji or gradients, respects reduced motion.

## How it's built

- **React + Vite**, plain CSS, deployed on **Vercel**
- **Rule-based logic** (no AI inside the app): every rule traces back to an interview finding. See `src/logic/`.
- **Privacy:** no server and no accounts. Everything is stored only in the user's browser. Photos never leave the phone.
- **AI use:** I used Claude (Claude Code) to analyse the interview notes, plan the app and write and test the code.

### Honest limitations

- Product names and usage are descriptive placeholders, not official Bodywise listings.
- Login is a demo profile stored on the device (no password). A real version would use phone number + OTP.
- The Mosaic team view uses clearly labelled sample numbers.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Project structure

```
src/
  screens/     one file per screen (Login, Quiz, FitResult, Home, Scan, Routine, Report, ...)
  components/  ProductMark (drawn packs), WeekCard (13-week card), Chips, Meter, ErrorBoundary
  logic/       fitCheck, progress notes, routine & clash rules, pack codes
  data/        products, timelines, "is this normal?" answers, profile options
```
