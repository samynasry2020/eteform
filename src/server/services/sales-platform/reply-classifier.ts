/**
 * Deterministic inbound reply classifier for sales-platform.
 * Stops follow-ups on reply / unsubscribe / complaint / bounce-like signals.
 */

export type ReplyCategory =
  | "INTERESTED"
  | "NOT_INTERESTED"
  | "UNSUBSCRIBE"
  | "OUT_OF_OFFICE"
  | "QUESTION"
  | "MEETING_REQUEST"
  | "BOUNCE_LIKE"
  | "COMPLAINT"
  | "OTHER";

export type ReplyClassification = {
  category: ReplyCategory;
  confidence: number;
  matchedSignals: string[];
  stopFollowUps: boolean;
  leadStatus:
    | "REPLIED"
    | "INTERESTED"
    | "NOT_INTERESTED"
    | "UNSUBSCRIBED"
    | "BOUNCED"
    | "MEETING_SCHEDULED"
    | null;
};

const RULES: Array<{
  category: ReplyCategory;
  patterns: RegExp[];
  confidence: number;
  stopFollowUps: boolean;
  leadStatus: ReplyClassification["leadStatus"];
}> = [
  {
    category: "UNSUBSCRIBE",
    patterns: [
      /\bunsubscribe\b/i,
      /\bstop\b/i,
      /\bremove me\b/i,
      /إلغاء الاشتراك/,
      /لا تراسلني/,
      /أزلني/,
    ],
    confidence: 95,
    stopFollowUps: true,
    leadStatus: "UNSUBSCRIBED",
  },
  {
    category: "COMPLAINT",
    patterns: [/\bspam\b/i, /\breport(ed)?\b/i, /شكوى/, /مزعجة/],
    confidence: 90,
    stopFollowUps: true,
    leadStatus: "UNSUBSCRIBED",
  },
  {
    category: "BOUNCE_LIKE",
    patterns: [
      /mailer-daemon/i,
      /delivery status notification/i,
      /undeliverable/i,
      /user unknown/i,
      /mailbox not found/i,
    ],
    confidence: 92,
    stopFollowUps: true,
    leadStatus: "BOUNCED",
  },
  {
    category: "OUT_OF_OFFICE",
    patterns: [
      /out of (the )?office/i,
      /automatic reply/i,
      /away from (my )?desk/i,
      /إجازة/,
      /رد آلي/,
    ],
    confidence: 85,
    stopFollowUps: false,
    leadStatus: "REPLIED",
  },
  {
    category: "MEETING_REQUEST",
    patterns: [
      /\b(book|schedule|set up) (a )?(call|meeting)\b/i,
      /\bcalendly\b/i,
      /موعد/,
      /مكالمة/,
      /نحدد وقت/,
    ],
    confidence: 80,
    stopFollowUps: true,
    leadStatus: "MEETING_SCHEDULED",
  },
  {
    category: "INTERESTED",
    patterns: [
      /\binterested\b/i,
      /\bsounds good\b/i,
      /\btell me more\b/i,
      /\bsend (me )?(a )?quote\b/i,
      /\bpricing\b/i,
      /مهتم/,
      /أرسل عرض/,
      /الأسعار/,
      /نعم/,
    ],
    confidence: 75,
    stopFollowUps: true,
    leadStatus: "INTERESTED",
  },
  {
    category: "NOT_INTERESTED",
    patterns: [
      /\bnot interested\b/i,
      /\bno thanks?\b/i,
      /\bplease do not contact\b/i,
      /غير مهتم/,
      /لا شكرا/,
      /مش محتاج/,
    ],
    confidence: 85,
    stopFollowUps: true,
    leadStatus: "NOT_INTERESTED",
  },
  {
    category: "QUESTION",
    patterns: [
      /\?/,
      /\bhow much\b/i,
      /\bwhat (is|are)\b/i,
      /كم السعر/,
      /هل /,
    ],
    confidence: 60,
    stopFollowUps: true,
    leadStatus: "REPLIED",
  },
];

export function classifyInboundReply(input: {
  subject?: string | null;
  bodyText: string;
  fromEmail?: string | null;
}): ReplyClassification {
  const text = `${input.subject || ""}\n${input.bodyText}`.trim();
  const matchedSignals: string[] = [];

  for (const rule of RULES) {
    for (const p of rule.patterns) {
      if (p.test(text)) {
        matchedSignals.push(`${rule.category}:${p.source}`);
        return {
          category: rule.category,
          confidence: rule.confidence,
          matchedSignals,
          stopFollowUps: rule.stopFollowUps,
          leadStatus: rule.leadStatus,
        };
      }
    }
  }

  return {
    category: "OTHER",
    confidence: 40,
    matchedSignals: [],
    stopFollowUps: true,
    leadStatus: "REPLIED",
  };
}
