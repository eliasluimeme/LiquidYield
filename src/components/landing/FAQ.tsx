"use client";

import { useState } from "react";
import { CaretDown, Sparkle } from "@phosphor-icons/react";

const FAQ_ITEMS = [
  {
    question: "How does the yield work while my limit order waits?",
    answer:
      "When you place a limit order, your collateral (e.g. USDC) is deposited into Kamino Finance lending markets through on-chain cross-program invocations (CPI). It earns variable lending APY until your target price executes or you cancel.",
  },
  {
    question: "Is my yield guaranteed?",
    answer:
      "Yield comes from real-world Solana lending markets and is variable based on supply and demand dynamics. The APY displayed is an estimate based on live Kamino and Meteora rates.",
  },
  {
    question: "Can I cancel my order at any time?",
    answer:
      "Yes. You can cancel any active order at any second with a single transaction. You receive 100% of your deposited principal plus 100% of all accrued yield up to that moment. There are zero lock-up periods or penalties.",
  },
  {
    question: "How is execution protected from MEV & sandwich attacks?",
    answer:
      "Order fills are submitted through private Jito MEV bundles that completely bypass the public mempool. Smart contract invariants guarantee that output tokens must meet or beat your exact target price, or the entire transaction atomically reverts.",
  },
  {
    question: "What fees does the protocol charge?",
    answer:
      "Liquid-Yield charges a 10% performance fee on accrued yield only. There is zero fee on your principal, zero placement fee, and zero cancellation fee. If your order earns $100 in yield, you receive $90 and the protocol receives $10.",
  },
  {
    question: "Which token pairs are supported?",
    answer:
      "The protocol currently supports USDC collateral for limit buy orders on SOL, BONK, JUP, JTO, PYTH, and RAY. SOL collateral for sell-side orders and Sanctum LST yields are also supported.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-16 sm:py-32 bg-[#F8FAFD] text-[#0F172A] border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 space-y-3 px-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-violet-800 text-xs font-mono font-bold tracking-wider uppercase shadow-xs">
            <Sparkle size={13} weight="fill" className="text-violet-600" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black tracking-tight text-[#0F172A]">
            Everything You Need to Know.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-violet-300 transition-all duration-300 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full p-4 sm:p-5 text-left group cursor-pointer active:scale-[0.99] transition-transform gap-3"
        aria-expanded={open}
      >
        <span className="text-sm sm:text-base font-bold text-[#0F172A] pr-2 group-hover:text-violet-700 transition-colors">
          {question}
        </span>
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 group-hover:bg-violet-100 flex items-center justify-center text-slate-400 group-hover:text-violet-600 transition-all duration-300 shrink-0">
          <CaretDown
            size={15}
            weight="bold"
            className={`transition-transform duration-300 ${
              open ? "rotate-180 text-violet-600" : ""
            }`}
          />
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 animate-fadeIn">
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
