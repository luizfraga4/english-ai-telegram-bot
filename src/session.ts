export interface UserSession {
  userId: number;
  situation: string | null;
  turnCount: number;
  conversationHistory: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
}

const sessions = new Map<number, UserSession>();

export const MAX_TURNS = 5;

export function getSession(userId: number): UserSession {
  let session = sessions.get(userId);
  
  if (!session) {
    session = {
      userId,
      situation: null,
      turnCount: 0,
      conversationHistory: []
    };
    sessions.set(userId, session);
  }
  
  return session;
}

export function setSituation(userId: number, situation: string): void {
  const session = getSession(userId);
  session.situation = situation;
  session.turnCount = 0;
  session.conversationHistory = [];
}

export function incrementTurn(userId: number): number {
  const session = getSession(userId);
  session.turnCount++;
  return session.turnCount;
}

export function addMessage(userId: number, role: 'system' | 'user' | 'assistant', content: string): void {
  const session = getSession(userId);
  session.conversationHistory.push({ role, content });
}

export function clearSession(userId: number): void {
  const session = getSession(userId);
  session.situation = null;
  session.turnCount = 0;
  session.conversationHistory = [];
}

export function isSessionActive(userId: number): boolean {
  const session = getSession(userId);
  return session.situation !== null && session.turnCount < MAX_TURNS;
}

export function hasReachedLimit(userId: number): boolean {
  const session = getSession(userId);
  return session.turnCount >= MAX_TURNS;
}
