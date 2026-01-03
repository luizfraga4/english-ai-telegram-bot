import dotenv from 'dotenv';
import { initializeBot } from './telegram.js';
import { initializeOpenAI } from './openai.js';
import { setupHandlers } from './handlers.js';

// Load environment variables
dotenv.config();

function validateEnvironment(): void {
  const { TELEGRAM_BOT_TOKEN, OPENAI_API_KEY } = process.env;

  if (!TELEGRAM_BOT_TOKEN) {
    throw new Error('TELEGRAM_BOT_TOKEN is not set in environment variables');
  }

  if (!OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not set in environment variables');
  }
}

async function main(): Promise<void> {
  try {
    console.log('Starting English Practice Telegram Bot...');

    // Validate environment
    validateEnvironment();

    // Initialize OpenAI
    initializeOpenAI(process.env.OPENAI_API_KEY!);
    console.log('OpenAI client initialized');

    // Initialize Telegram bot
    initializeBot(process.env.TELEGRAM_BOT_TOKEN!);
    console.log('Telegram bot initialized');

    // Setup message handlers
    setupHandlers();

    console.log('✅ Bot is running and ready to receive messages!');
    console.log('Press Ctrl+C to stop the bot');
  } catch (error) {
    console.error('Fatal error starting bot:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down bot...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\nShutting down bot...');
  process.exit(0);
});

// Start the bot
main();
