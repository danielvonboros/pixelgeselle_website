export type Challenge = { state: "loading" } | { state: "failed" } | { state: "ready"; question: string; token: string };

// Holt die Rechenaufgabe vom Server. Bei jedem Fehler bleibt das Formular gesperrt, statt ohne Spamschutz zu senden.
export const fetchChallenge = async (endpoint: string): Promise<Challenge> => {
  try {
    const response = await fetch(`${endpoint}?captcha=1`, { cache: "no-store" });
    const data = await response.json();
    return data.success ? { state: "ready", question: data.question, token: data.token } : { state: "failed" };
  } catch {
    return { state: "failed" };
  }
};
