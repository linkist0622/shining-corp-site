import Reveal from "@/components/Reveal";
import BusinessTabs from "@/components/BusinessTabs";
import { Mail } from "lucide-react";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[1200px] mx-auto px-4">{children}</div>;
}

export default function Page() {
  return (
    <main className="stainless">
{/* HERO */}
<section className="relative hero-lines">
  {/* 画面いっぱいの高さ（モバイルはsvhで安定） */}
  <div className="min-h-[84svh] md:min-h-screen flex items-center">
    <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-2 gap-10 items-center w-full">
      {/* 左：テキスト */}
      <div>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          未来に光を。<br/>遊び・癒し・学びをつなぐ SHINING
        </h1>
        <p className="mt-4 text-[18px] leading-7 text-gray-600">
          持続可能な日本社会に向けた3つの柱による複合型ソリューション
        </p>
        <div className="mt-8 flex gap-3">
          <a href="#business" className="px-5 py-3 rounded-md bg-black text-white">事業を見る</a>
          <a href="#contact" className="px-5 py-3 rounded-md border border-gray-200">お問い合わせ</a>
        </div>
      </div>

      {/* 右：ダミーBox（後で画像に差し替え） */}
      <div className="hidden md:block rounded-xl border border-gray-200 bg-neutral-100 h-64 md:h-[420px]" />
    </div>
  </div>
</section>



      {/* VISION */}
      <section id="vision" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">SHININGについて</h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto">
              「遊び・癒し・学びで持続可能な社会を創る」<br />
              ゲーミング・ホテル・福祉の交差から新たな価値を創出。
            </p>
          </Reveal>
        </Container>
      </section>

      {/* BUSINESS */}
      <section id="business" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">事業紹介</h2>
            <p className="text-center text-gray-700 mb-10">必要十分の3つのセクターにフォーカス</p>
          </Reveal>
          <BusinessTabs />
        </Container>
      </section>

      {/* CROSS STRATEGY */}
      <section id="strategy" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">SHININGの取り組み</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            <Reveal><div className="glass rounded-xl p-6"><h3 className="font-semibold text-black mb-2">データから生まれる企画力</h3><p className="text-gray-300 text-sm">ゲーミング事業</p></div></Reveal>
            <Reveal delay={0.05}><div className="glass rounded-xl p-6"><h3 className="font-semibold text-black mb-2">感性で磨かれる体験</h3><p className="text-gray-300 text-sm">ホテル事業</p></div></Reveal>
            <Reveal delay={0.1}><div className="glass rounded-xl p-6"><h3 className="font-semibold text-black mb-2">検証と改善の社会提案</h3><p className="text-gray-300 text-sm">福祉事業</p></div></Reveal>
          </div>
          <p className="text-center text-gray-600 mt-8">三位一体で“持続可能な社会モデル”を創出</p>
        </Container>
      </section>

      {/* NEWS */}
      <section id="news" className="py-16 md:py-24">
        <Container>
          <Reveal><h2 className="text-2xl md:text-3xl font-bold text-center mb-10">お知らせ・活動報告</h2></Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {["新施設の進捗情報", "イベント・展示会の案内", "メディア掲載・取材実績", "採用・パートナー募集"].map((item, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="glass rounded-xl p-6">
                  <h3 className="font-semibold">{item}</h3>
                  <p className="text-gray-700 text-sm mt-2">近日公開予定</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="glass rounded-2xl p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold">お問い合わせ</h2>
              <p className="text-gray-700 mt-2">事業連携・採用・取材・投資家の皆様はメールでご連絡ください。</p>
              <a href="mailto:info@shiningresort.com" className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-emerald-400 text-black font-semibold mt-6">
                <Mail className="w-5 h-5" /> メールを送る
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-sm text-gray-500 text-center">
        <Container>© {new Date().getFullYear()} SHINING Inc. | 利用規約 | プライバシーポリシー</Container>
      </footer>
    </main>
  );
}
