import type { Lang, TopicKey, IndexedChunk } from "./portfolioChatEngine";

export type CardTopic = TopicKey | "summary";

export interface AiChatHistoryTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AiChatResult {
  reply: string;
  primaryTopic: CardTopic | null;
  secondaryTopics: TopicKey[];
  highlightAction?: IndexedChunk["action"];
}

const DEFAULT_CHAT_API_URL = "https://chat.mauriciomontoya.dev";
const CHAT_API_URL = (import.meta.env.PUBLIC_CHAT_API_URL || DEFAULT_CHAT_API_URL).trim();

const VALID_PRIMARY_TOPICS = new Set<CardTopic>(["me", "projects", "skills", "contact", "summary"]);
const VALID_TOPICS = new Set<TopicKey>(["me", "projects", "skills", "contact"]);
const VALID_ACTIONS = new Set(["exp", "project", "tech", "contact-intent"]);

export async function askPortfolioAi(
  message: string,
  lang: Lang,
  history: AiChatHistoryTurn[] = []
): Promise<AiChatResult | null> {
  if (!CHAT_API_URL) return null;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 9000);

  try {
    const res = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: message.trim().slice(0, 320),
        lang,
        history: history.slice(-4),
      }),
      signal: controller.signal,
    });

    if (!res.ok) return null;

    const data = (await res.json()) as Record<string, unknown>;
    const reply = typeof data.reply === "string" ? data.reply.trim() : "";
    if (!reply) return null;

    const primaryTopic: CardTopic | null =
      typeof data.primaryTopic === "string" && VALID_PRIMARY_TOPICS.has(data.primaryTopic as CardTopic)
        ? (data.primaryTopic as CardTopic)
        : null;

    const secondaryTopics: TopicKey[] = Array.isArray(data.secondaryTopics)
      ? data.secondaryTopics.filter(
          (t): t is TopicKey =>
            typeof t === "string" && VALID_TOPICS.has(t as TopicKey) && t !== primaryTopic
        )
      : [];

    let highlightAction: IndexedChunk["action"] | undefined;
    if (data.highlightAction && typeof data.highlightAction === "object") {
      const act = data.highlightAction as Record<string, unknown>;
      if (
        typeof act.type === "string" &&
        VALID_ACTIONS.has(act.type) &&
        typeof act.value === "string" &&
        act.value.trim()
      ) {
        highlightAction = {
          type: act.type as NonNullable<IndexedChunk["action"]>["type"],
          value: act.value.trim(),
        };
      }
    }

    return {
      reply,
      primaryTopic,
      secondaryTopics,
      highlightAction,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
