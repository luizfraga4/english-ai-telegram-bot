import TelegramBot from 'node-telegram-bot-api';
import { getBot } from './telegram.js';
import { getChatCompletion } from './openai.js';
import { getSystemPrompt } from './prompt.js';
import {
  getSession,
  setSituation,
  incrementTurn,
  addMessage,
  clearSession,
  isSessionActive,
  hasReachedLimit,
  MAX_TURNS
} from './session.js';

const SITUATIONS = [
  '1️⃣ Talking to my boss',
  '2️⃣ Asking for tools',
  '3️⃣ Explaining a problem',
  '4️⃣ Safety instructions',
  '5️⃣ Talking to a customer'
];

export function setupHandlers(): void {
  const bot = getBot();

  // Handle /start command
  bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from?.id;

    if (!userId) {
      await bot.sendMessage(chatId, 'Error: Unable to identify user.');
      return;
    }

    // Clear any existing session
    clearSession(userId);

    const welcomeMessage = `Welcome! 🇺🇸

I help Brazilian workers practice English for real workplace situations.

Choose a situation to practice:

${SITUATIONS.join('\n')}

Just send the number (1-5) to start!`;

    await bot.sendMessage(chatId, welcomeMessage);
  });

  // Handle situation selection (1-5)
  bot.onText(/^[1-5]$/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from?.id;
    const text = msg.text;

    if (!userId || !text) {
      return;
    }

    const situationIndex = parseInt(text) - 1;
    const situationText = SITUATIONS[situationIndex];

    if (!situationText) {
      return;
    }

    // Extract situation name (remove emoji and number)
    const situation = situationText.replace(/^[0-9]️⃣\s+/, '');

    // Set up new session
    setSituation(userId, situation);
    
    const session = getSession(userId);
    const systemPrompt = getSystemPrompt(situation);
    
    // Add system prompt
    addMessage(userId, 'system', systemPrompt);

    try {
      // Bot speaks first
      const botResponse = await getChatCompletion(session.conversationHistory);
      
      // Add bot message to history
      addMessage(userId, 'assistant', botResponse);
      
      // Increment turn
      incrementTurn(userId);

      await bot.sendMessage(
        chatId,
        `✅ Situation: ${situation}\n\n${botResponse}\n\n📊 Turn 1/${MAX_TURNS}`
      );
    } catch (error) {
      console.error('Error starting conversation:', error);
      await bot.sendMessage(chatId, 'Sorry, something went wrong. Please try again with /start');
      clearSession(userId);
    }
  });

  // Handle regular messages (practice conversation)
  bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from?.id;
    const text = msg.text;

    if (!userId || !text) {
      return;
    }

    // Ignore commands and situation selections
    if (text.startsWith('/') || /^[1-5]$/.test(text)) {
      return;
    }

    const session = getSession(userId);

    // Check if session is active
    if (!isSessionActive(userId)) {
      await bot.sendMessage(
        chatId,
        'Please start a practice session with /start and choose a situation.'
      );
      return;
    }

    // Check if limit reached
    if (hasReachedLimit(userId)) {
      await bot.sendMessage(
        chatId,
        '✅ Practice session completed! You reached the 5-turn limit.\n\nStart a new session with /start'
      );
      clearSession(userId);
      return;
    }

    try {
      // Add user message to history
      addMessage(userId, 'user', text);

      // Get AI response
      const botResponse = await getChatCompletion(session.conversationHistory);

      // Add bot message to history
      addMessage(userId, 'assistant', botResponse);

      // Increment turn
      const currentTurn = incrementTurn(userId);

      // Check if this was the last turn
      if (currentTurn >= MAX_TURNS) {
        await bot.sendMessage(
          chatId,
          `${botResponse}\n\n✅ Practice complete! (${currentTurn}/${MAX_TURNS} turns)\n\nGreat job! Start a new session with /start`
        );
        clearSession(userId);
      } else {
        await bot.sendMessage(
          chatId,
          `${botResponse}\n\n📊 Turn ${currentTurn}/${MAX_TURNS}`
        );
      }
    } catch (error) {
      console.error('Error processing message:', error);
      await bot.sendMessage(
        chatId,
        'Sorry, something went wrong. Please continue or restart with /start'
      );
    }
  });

  // Error handling
  bot.on('polling_error', (error) => {
    console.error('Polling error:', error);
  });

  console.log('Bot handlers registered');
}
