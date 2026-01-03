import OpenAI from 'openai';

let client: OpenAI | null = null;

export function initializeOpenAI(apiKey: string): void {
  client = new OpenAI({
    apiKey
  });
}

export async function getChatCompletion(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
): Promise<string> {
  if (!client) {
    throw new Error('OpenAI client not initialized');
  }

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      max_tokens: 150,
      temperature: 0.7
    });

    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response from OpenAI');
    }

    return response;
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}
