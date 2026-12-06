# CS2 Red Test — Junior Deputy Application Quiz

A small Node.js/Express quiz application used to apply for the **Junior Deputy (Младший зам)** position of the **Shadow** clan in the CS2 Red community (cs2red.ru).

Applicants answer 8 multiple-choice questions plus 2 open-text questions and provide their Discord, Telegram, and cs2red profile links. The server scores the quiz and shows a verdict page upon submission.

## Features

- 8 scored multiple-choice questions about clan rules and responsibilities
- 2 free-text questions (best-friend exception scenario, maximum approved leave)
- Contact details collection (Discord, Telegram, cs2red profile link)
- Automatic answer scoring on the server
- "Thank you / verdict" page after submission
- Served with Express, static assets from the `public/` folder

## Project structure

```
cs2_red_test/
├── server.js           # Express app: serves the quiz, scores answers, shows verdict
├── test.html           # Application quiz form (served at GET /)
├── verdict.html        # Thank-you page shown after POST /submit-answer
├── test_logic.js       # Placeholder for future client-side logic
├── package.json        # Node project manifest (Express ^5.2.1)
├── package-lock.json
├── .gitignore          # Ignores node_modules
├── .prettierignore     # Ignores *.html from formatting
└── public/
    ├── test_style.css
    └── verdict_style.css
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- npm (comes with Node.js)

## Installation

```bash
# Clone the repository
git clone https://github.com/El-Prim1/cs2red-test.git
cd cs2red-test

# Install dependencies
npm install
```

## Usage

```bash
# Start the server
npm start
```

The app will be available at **http://localhost:3000**.

- `GET /` — displays the quiz form (`test.html`)
- `POST /submit-answer` — receives the submitted answers, scores questions `q1`–`q8`, logs the payload, and returns `verdict.html`

## How scoring works

In `server.js`, each correct answer increments a counter:

| Question | Correct value |
|----------|---------------|
| q1 | `q1-q2` |
| q2 | `q2-q3` |
| q3 | `q3-q4` |
| q4 | `q4-q1` |
| q5 | `q5-q3` |
| q6 | `q6-q3` |
| q7 | `q7-q4` |
| q8 | `q8-q2` |

After scoring, `req.body` is logged to the console and the user is redirected to the verdict page.

## License

ISC