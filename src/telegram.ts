import TelegramBot from 'node-telegram-bot-api';

let bot: TelegramBot | null = null;

export function initializeBot(token: string): TelegramBot {
  bot = new TelegramBot(token, {
    polling: {
      interval: 300,
      autoStart: true,
      params: {
        timeout: 10
      }
    }
  });

  console.log('Telegram bot initialized with polling mode');
  
  return bot;
}

export function getBot(): TelegramBot {
  if (!bot) {
    throw new Error('Telegram bot not initialized');
  }
  return bot;
}
