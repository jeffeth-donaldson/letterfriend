# Letter Friend

Letter Friend is a browser-based learning game that helps children practice letters and three-letter words. It is inspired by classic letter-learning toys like Speak & Spell and focuses on a simple, playful interaction: type letters, validate the word, and hear it spoken back.

## Features

- Three-letter word gameplay using a custom on-screen keyboard
- Built-in word list for valid answers
- Instant success/error feedback when a guess is entered
- Audio playback for the phrase "You spelled..." followed by the spoken word
- Responsive layout for desktop and mobile screens
- Installable as a lightweight PWA

## How it works

1. The player taps or types letters on the keyboard.
2. Once a three-letter word is entered, the app checks it against the internal dictionary.
3. If the word is valid, the app plays a success prompt and the word audio.
4. If the word is not recognized, the app shows an error state and resets for the next guess.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- [pnpm](https://pnpm.io/) (recommended) or npm

### Install dependencies

```sh
git clone https://github.com/jeffeth-donaldson/letterfriend.git
cd letterfriend
pnpm install
```

### Run locally

```sh
pnpm dev
```

Then open http://localhost:5173 in your browser.

### Production build

```sh
pnpm build
```

### Preview production build

```sh
pnpm preview
```

## Project stack

- [SvelteKit](https://kit.svelte.dev/)
- [Vite](https://vite.dev/)
- TypeScript
- Static audio assets for word pronunciation

## License

This project is licensed under the MIT License.

---

A simple letter-learning game for kids, built to be easy to pick up and fun to play.
