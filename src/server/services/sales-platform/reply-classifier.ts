/**
 * Deterministic inbound reply classifier for sales-platform.
 * Stops follow-ups on reply / unsubscribe / complaint / bounce-like signals.
 *
 * Important: strip quoted original + our compliance footer before matching STOP,
 * otherwise legitimate replies that quote “reply STOP” get false-unsubscribed.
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

/** Remove quoted reply / our opt-out footer so classification uses sender text. */
export function extractSenderAuthoredText(raw: string): string {
  const lines = raw.replace(/\r\n/g, "\n").split("\n");
  const kept: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    // Quoted reply lines
    if (/^>/.test(t)) continue;
    if (/^on .+wrote:$/i.test(t)) break;
    if (/^from:\s+/i.test(t) && kept.length > 0) break;
    if (/^-{2,}\s*original message\s*-{2,}$/i.test(t)) break;
    if (/^_{2,}$/.test(t)) break;
    // Our compliance / signature boilerplate (EN + AR)
    if (/if this is not relevant,?\s*reply\s+[“"']?stop[”"']?/i.test(t)) continue;
    if (/reply\s+[“"']?stop[”"']?\s+and we will not contact you again/i.test(t)) {
      continue;
    }
    if (/إذا لم يكن هذا مناسباً،?\s*الرجاء الرد بكلمة\s*STOP/i.test(t)) continue;
    if (/^best regards,?$/i.test(t)) break;
    if (/^ETEFORM(\s|—|-)/i.test(t)) break;
    if (/^Companies House no\./i.test(t)) continue;
    if (/^https?:\/\/eteform\.(com|ae)\s*$/i.test(t)) continue;
    kept.push(line);
  }
  return kept.join("\n").trim();
}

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
      /\bremove me (from|off)\b/i,
      /\bopt[-\s]?out\b/i,
      // Require explicit emailing/contacting intent — never bare "please stop by …"
      /\bplease stop(\s+emailing|\s+contacting|\s+messaging)\b/i,
      /\bstop (emailing|contacting|messaging)( me| us)?\b/i,
      /\bdo not (email|contact|message)\b/i,
      // Standalone STOP as the whole message (or first line only)
      /^\s*stop[.!]?\s*$/im,
      /إلغاء الاشتراك/,
      /لا تراسلني/,
      /أزلني/,
      /^\s*STOP\s*$/m,
    ],
    confidence: 95,
    stopFollowUps: true,
    leadStatus: "UNSUBSCRIBED",
  },
  {
    category: "COMPLAINT",
    patterns: [
      /\bthis is spam\b/i,
      /\breport(ing)? (you|this|as spam)\b/i,
      /شكوى/,
      /مزعجة/,
    ],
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
    patterns: [/\?/, /\bhow much\b/i, /\bwhat (is|are)\b/i, /كم السعر/, /هل /],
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
  const authored = extractSenderAuthoredText(input.bodyText);
  const text = `${input.subject || ""}\n${authored}`.trim();
  const matchedSignals: string[] = [];

  // Prefer interested/meeting signals in subject+authored before unsubscribe
  // when the only STOP mention was in stripped footer (already removed).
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
