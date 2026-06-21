// Follow-up-Generator: erzeugt nicht-aufdringliche Nachfass-Nachrichten
// nach 1, 3 und 7 Tagen – tonalitäts- & plattformgerecht.

import type { GenerationContext, ReplyVariant } from "@/lib/dm/types";
import { buildVoice, clean, type Voice } from "@/lib/dm/text";
import { adaptText } from "@/lib/dm/platformAdapter";

export type FollowupStage = "day1" | "day3" | "day7";

export const FOLLOWUP_DAYS: Record<FollowupStage, number> = {
  day1: 1,
  day3: 3,
  day7: 7,
};

function day1Body(v: Voice): string {
  return v.f(
    `kurzes Update von mir – wollte sichergehen, dass meine letzte Nachricht nicht untergegangen ist${v.emoji(
      " 🙂",
    )}. Falls du noch eine Frage zu ${v.offer} hast, beantworte ich sie dir gern. Sollen wir die nächsten Schritte angehen?`,
    `ein kurzes Update von mir – ich wollte sichergehen, dass meine letzte Nachricht nicht untergegangen ist. Falls Sie noch eine Frage zu ${v.offer} haben, beantworte ich sie Ihnen gern. Sollen wir die nächsten Schritte angehen?`,
  );
}

function day3Body(v: Voice): string {
  return v.f(
    `ich melde mich nochmal kurz, weil ich glaube, dass ${v.offer} dir wirklich weiterhelfen kann. Oft ist es nur eine offene Frage, die im Weg steht – falls es bei dir auch so ist, schreib sie mir einfach, ich kläre sie schnell und ehrlich für dich.`,
    `ich melde mich noch einmal kurz, weil ich glaube, dass ${v.offer} Ihnen wirklich weiterhelfen kann. Oft ist es nur eine offene Frage, die im Weg steht – falls es bei Ihnen auch so ist, schreiben Sie sie mir einfach, ich kläre sie schnell und ehrlich für Sie.`,
  );
}

function day7Body(v: Voice): string {
  return v.f(
    `ich will nicht nerven, deshalb ist das meine letzte Nachricht dazu${v.emoji(
      " 🙂",
    )}. Die Tür bleibt offen: Wenn ${v.offer} später wieder Thema wird, melde dich einfach jederzeit. Ich wünsche dir auf jeden Fall viel Erfolg!`,
    `ich möchte nicht nerven, deshalb ist das meine letzte Nachricht dazu. Die Tür bleibt offen: Wenn ${v.offer} später wieder Thema wird, melden Sie sich einfach jederzeit. Ich wünsche Ihnen auf jeden Fall viel Erfolg!`,
  );
}

const STAGE_BODY: Record<FollowupStage, (v: Voice) => string> = {
  day1: day1Body,
  day3: day3Body,
  day7: day7Body,
};

/** Erzeugt den fertigen Follow-up-Text für eine bestimmte Stufe. */
export function followupText(stage: FollowupStage, ctx: GenerationContext): string {
  const v = buildVoice(ctx);
  const body = STAGE_BODY[stage](v);
  const assembled = `${v.greeting},\n\n${body}`;
  return adaptText(clean(assembled), v.ctx.platform);
}

/** Liefert alle drei Follow-up-Varianten als ReplyVariant-Objekte. */
export function generateFollowups(ctx: GenerationContext): ReplyVariant[] {
  return [
    {
      type: "followup_1",
      title: "Follow-up nach 1 Tag",
      description: "Freundliche Erinnerung – lockert auf, ohne zu drängen.",
      content: followupText("day1", ctx),
      dayOffset: 1,
    },
    {
      type: "followup_3",
      title: "Follow-up nach 3 Tagen",
      description: "Mehrwert + sanfter Nudge: offene Fragen ausräumen.",
      content: followupText("day3", ctx),
      dayOffset: 3,
    },
    {
      type: "followup_7",
      title: "Follow-up nach 7 Tagen",
      description: "Letzter Anstoß – Tür höflich offen lassen.",
      content: followupText("day7", ctx),
      dayOffset: 7,
    },
  ];
}
