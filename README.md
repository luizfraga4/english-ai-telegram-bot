# English AI Telegram Bot

A minimal English practice bot for Brazilian workers in the USA. Built with Node.js, TypeScript, and OpenAI.

## Features

- 5 workplace situations for English practice
- AI-powered conversation with OpenAI
- 5-turn practice sessions
- Polling mode (no webhooks)
- In-memory session management
- Strict TypeScript with runtime safety

## Prerequisites

- Node.js 24.12.0 LTS
- A Telegram Bot Token (from [@BotFather](https://t.me/botfather))
- An OpenAI API Key

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd english-ai-telegram-bot
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Add your credentials to `.env`:
```
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
OPENAI_API_KEY=your_openai_api_key_here
```

## Running the Bot

### Development mode (with ts-node):
```bash
npm run dev
```

### Production mode:
```bash
npm run build
npm start
```

## Bot Usage

1. Start a conversation with your bot on Telegram
2. Send `/start` to see the menu
3. Choose a situation by sending a number (1-5):
   - 1️⃣ Talking to my boss
   - 2️⃣ Asking for tools
   - 3️⃣ Explaining a problem
   - 4️⃣ Safety instructions
   - 5️⃣ Talking to a customer
4. Practice! The bot will speak first
5. Each session has 5 turns maximum
6. After 5 turns, the session ends automatically

## Project Structure

```
/src
 ├── index.ts      # Application entry point
 ├── telegram.ts   # Telegram bot initialization (polling)
 ├── handlers.ts   # Message handlers and bot logic
 ├── openai.ts     # OpenAI client integration
 ├── prompt.ts     # System prompt definition
 └── session.ts    # In-memory session management
```

## Tech Stack

- **Runtime**: Node.js 24.12.0 LTS (ECMAScript modules)
- **Language**: TypeScript 5.4.5 (strict mode)
- **Bot API**: node-telegram-bot-api 0.66.0
- **AI**: openai 4.28.0 (official SDK)
- **Environment**: dotenv 16.4.5

## Bot Behavior

- Uses polling (not webhooks)
- Bot always speaks first in each session
- Maximum 5 interaction turns per session
- Simple English only, no grammar lessons
- Context cleared after each session
- In-memory storage (no database)

## Development Notes

- TypeScript strict mode enabled
- ESM modules only
- No external frameworks (Express, Fastify, etc.)
- No webhooks (polling only)
- No authentication or payment logic
- Runtime-safe with proper error handling

## License

ISC
