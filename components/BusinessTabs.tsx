"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  { key: "gaming", label: "ゲーミング" },
  { key: "hotel", label: "ホテル" },
  { key: "daycare", label: "デイサービス" },
];

const content: Record<string, { title: string; body: string }[]> = {
  gaming: [
    { title: "20年のエンタメ実績", body: "確かな業界経験で安心の開発支援" },
    { title: "世界水準の企画力", body: "企画〜分析〜体制構築を網羅" },
    { title: "独自DBで提案", body: "ヒット傾向分析・個性ある演出" },
    { title: "実績紹介", body: "レインボー社コンサルティングなど" },
  ],
  hotel: [
    { title: "北軽井沢リゾート計画", body: "自然と文化が融合した新空間" },
    { title: "ラグジュアリーホテル経験", body: "世界基準の運営ノウハウ" },
    { title: "遊び場は学び場", body: "芸術・食・音楽・温泉の統合体験" },
    { title: "シミュレーション提案", body: "投資家・行政向けにも提供可能" },
  ],
  daycare: [
    { title: "仙台「デイカツ」実績", body: "東北大と共同検証済み" },
    { title: "認知力向上プログラム", body: "カジノ戦略性を応用" },
    { title: "エビデンス重視", body: "分析・改善サイクルで検証" },
    { title: "多世代交流型へ展開", body: "観光×高齢者交流を視野に" },
  ],
};

export default function BusinessTabs() {
  const [active, setActive] = useState("gaming");
  return (
    <div>
      <div className="flex flex-wrap gap-2 justify-center">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-3 py-1.5 rounded-full border text-sm transition
              ${active === t.key ? "bg-white text-black" : "bg-white/5 text-white border-white/20 hover:bg-white/10"}`}
            aria-pressed={active === t.key}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <AnimatePresence mode="wait">
          {content[active].map((c, i) => (
            <motion.div
              key={active + i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, delay: i * 0.03, ease: "easeOut" }}
              className="glass rounded-xl p-6"
            >
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-gray-300 mt-2 text-sm leading-relaxed">{c.body}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
