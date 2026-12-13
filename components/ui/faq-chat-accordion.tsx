"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import {
  Path,
  Handshake,
  Translate,
  Clock,
  LockSimple,
  Wallet,
  User,
  VideoCamera,
  CalendarCheck,
  Plant,
  Question,
  type Icon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  /** Schlüssel aus ICONS. Unbekannte Schlüssel fallen auf ein Fragezeichen zurück. */
  icon?: string;
}

// Schlichte Linien-Icons statt Emojis: einheitlich, ruhig, passend zu
// einer seriösen Praxis-Website.
const ICONS: Record<string, Icon> = {
  process: Path,
  meeting: Handshake,
  language: Translate,
  duration: Clock,
  privacy: LockSimple,
  insurance: Wallet,
  single: User,
  online: VideoCamera,
  booking: CalendarCheck,
  growth: Plant,
};

interface FaqAccordionProps {
  data: FAQItem[];
  className?: string;
  timestamp?: string;
  questionClassName?: string;
  answerClassName?: string;
}

export function FaqAccordion({
  data,
  className,
  timestamp = "Every day, 9:01 AM",
  questionClassName,
  answerClassName,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className={cn("p-4", className)}>
      {timestamp && (
        <div className="mb-4 text-sm text-muted-foreground">{timestamp}</div>
      )}

      <Accordion.Root
        type="single"
        collapsible
        value={openItem || ""}
        onValueChange={(value) => setOpenItem(value)}
      >
        {data.map((item) => (
          <Accordion.Item
            value={item.id.toString()}
            key={item.id}
            className="mb-2"
          >
            <Accordion.Header>
              <Accordion.Trigger className="flex w-full items-center justify-start gap-x-4 text-left">
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-xl py-2 pr-3 pl-2.5 transition-colors",
                    openItem === item.id.toString()
                      ? // bewusst dunkleres Blau: primary auf primary/20 erreicht kein WCAG AA
                        "bg-primary/15 text-hayy-blue-deep"
                      : "bg-warm-sand hover:bg-primary/10",
                    questionClassName,
                  )}
                >
                  {item.icon && <FaqIcon name={item.icon} active={openItem === item.id.toString()} />}
                  <span className="font-medium">{item.question}</span>
                </div>

                <span
                  className={cn(
                    "shrink-0 text-muted-foreground",
                    openItem === item.id.toString() && "text-hayy-blue",
                  )}
                >
                  {openItem === item.id.toString() ? (
                    <Minus className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content asChild forceMount>
              <motion.div
                initial="collapsed"
                animate={openItem === item.id.toString() ? "open" : "collapsed"}
                variants={{
                  open: { opacity: 1, height: "auto" },
                  collapsed: { opacity: 0, height: 0 },
                }}
                transition={{ duration: reduce ? 0 : 0.4 }}
                className="overflow-hidden"
              >
                <div className="mt-1 ml-7 md:ml-16">
                  <div
                    className={cn(
                      "relative max-w-sm rounded-2xl bg-primary px-4 py-2.5 text-[15px] leading-relaxed text-primary-foreground",
                      answerClassName,
                    )}
                  >
                    {item.answer}
                  </div>
                </div>
              </motion.div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}

function FaqIcon({ name, active }: { name: string; active: boolean }) {
  const Glyph = ICONS[name] ?? Question;
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
        active ? "bg-white text-hayy-blue-deep" : "bg-white/70 text-hayy-blue",
      )}
    >
      <Glyph size={17} weight="light" />
    </span>
  );
}
