import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { BreedCover } from "@/components/ui/CoverImage";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { getBreedsByPetType } from "@/data/breeds";
import { BREED_TRAITS } from "@/lib/breed-traits";
import { buildPageMetadata } from "@/lib/seo";
import type { BreedProfile } from "@/types";

const DOG_COUNT = getBreedsByPetType("dog").length;
const CAT_COUNT = getBreedsByPetType("cat").length;

export const metadata: Metadata = buildPageMetadata({
  title: `狗貓品種比較表 — ${DOG_COUNT + CAT_COUNT} 種常見犬貓的體型、活動量與掉毛量`,
  description:
    `一張表比較 ${DOG_COUNT} 種狗與 ${CAT_COUNT} 種貓的體型、被毛、活動量、親人程度、訓練配合度與掉毛量，並說明怎麼依陪伴時間、掉毛容忍度與訓練時間縮小選擇。`,
  keywords: ["狗品種", "貓品種", "品種介紹", "犬種", "貓種"],
  path: "/breeds",
});

const SIZE_ORDER: Array<"xs" | "s" | "m" | "l" | "xl"> = ["xs", "s", "m", "l", "xl"];
const SIZE_LABELS: Record<"xs" | "s" | "m" | "l" | "xl", string> = {
  xs: "迷你型",
  s: "小型",
  m: "中型",
  l: "大型",
  xl: "超大型",
};

const SCORE_COLUMNS: Array<{ key: "energyLevel" | "friendliness" | "trainability" | "shedding"; label: string; hint: string }> = [
  { key: "energyLevel", label: "活動量", hint: "分數越高，每天需要的運動與遊戲越多" },
  { key: "friendliness", label: "親人程度", hint: "分數越高，通常越主動親近家人與陌生人" },
  { key: "trainability", label: "訓練配合度", hint: "分數越高，通常越容易配合訓練" },
  { key: "shedding", label: "掉毛量", hint: "分數越高，梳毛與清潔工作越多" },
];

function ScoreCell({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span aria-hidden="true" className="tracking-[-0.1em] text-brand-500">
        {"●".repeat(value)}
        <span className="text-cream-300">{"●".repeat(5 - value)}</span>
      </span>
      <span className="text-xs font-semibold text-ink-700">
        {value}
        <span className="sr-only"> 分（滿分 5 分）</span>
      </span>
    </span>
  );
}

function BreedComparisonTable({ breeds, caption }: { breeds: BreedProfile[]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-[20px] border border-cream-300 bg-[var(--surface-card)]">
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-cream-100 text-xs text-ink-700">
          <tr>
            <th scope="col" className="px-4 py-3 font-bold">品種</th>
            <th scope="col" className="px-3 py-3 font-bold">體型</th>
            <th scope="col" className="px-3 py-3 font-bold">被毛</th>
            {SCORE_COLUMNS.map((column) => (
              <th key={column.key} scope="col" className="px-3 py-3 font-bold" title={column.hint}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-cream-200">
          {breeds.map((breed) => (
            <tr key={breed.slug}>
              <th scope="row" className="px-4 py-2.5 font-bold text-ink-900">
                {breed.name}
                <span className="block text-xs font-normal text-ink-500">{breed.nameEn}</span>
              </th>
              <td className="px-3 py-2.5 text-ink-700 whitespace-nowrap">{breed.sizeLabel}</td>
              <td className="px-3 py-2.5 text-ink-700">{breed.coatLabel}</td>
              {SCORE_COLUMNS.map((column) => (
                <td key={column.key} className="px-3 py-2.5">
                  <ScoreCell value={breed[column.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BreedsIndexPage() {
  const dogs = getBreedsByPetType("dog");
  const cats = getBreedsByPetType("cat");
  // The comparison table now sits above the breed cards, so every cover image
  // is below the fold and stays lazy-loaded.
  const dogDisplayOrder = SIZE_ORDER.flatMap((size) =>
    dogs.filter((breed) => breed.size === size),
  );
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      <Breadcrumb
        items={[{ label: "首頁", href: "/" }, { label: "品種" }]}
      />
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900 mb-3">
          狗貓品種百科
        </h1>
        <p className="text-ink-500 max-w-2xl mx-auto mb-6">
          比較 {dogs.length} 種狗與 {cats.length} 種貓的體型、被毛、活動量與照護負擔。品種只是起點，個體差異往往比品種差異更大，下方的比較表和選擇步驟可以幫你先縮小範圍。
        </p>
        {/* 場景快速導覽 */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          <span className="text-xs text-ink-500 self-center mr-1">依需求找品種：</span>
          {BREED_TRAITS.map((t) => (
            <span
              key={t.slug}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--surface-card)] border border-cream-300 text-ink-700 text-xs font-semibold hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 transition-colors"
            >
              <span>{t.emoji}</span>
              <span>{t.label}</span>
            </span>
          ))}
        </div>

        <div className="inline-flex items-center gap-3 flex-wrap justify-center">
          <a
            href="#dog"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500 text-white font-semibold text-sm hover:bg-brand-600 transition-colors"
          >
            <span aria-hidden="true">🐶</span>
            <span>狗狗品種（{dogs.length} 種）</span>
          </a>
          <a
            href="#cat"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500 text-white font-semibold text-sm hover:bg-accent-600 transition-colors"
          >
            <span aria-hidden="true">🐱</span>
            <span>貓咪品種（{cats.length} 種）</span>
          </a>
        </div>
      </div>

      <section aria-labelledby="how-to-choose" className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[20px] border border-cream-300 bg-[var(--surface-card)] p-6">
          <h2 id="how-to-choose" className="text-xl font-extrabold text-ink-900 mb-3">
            用三個問題縮小品種選擇
          </h2>
          <ol className="space-y-3 text-sm leading-relaxed text-ink-700 list-decimal pl-5">
            <li>
              <strong>每天能陪牠多久？</strong>活動量 4–5 分的品種，每天需要較長的散步或遊戲時間；平日長時間不在家，先從活動量較低的品種看起。
            </li>
            <li>
              <strong>家裡能接受多少毛？</strong>掉毛量 4–5 分代表換毛期需要更頻繁梳毛與吸地，也會增加美容開銷。
            </li>
            <li>
              <strong>有沒有時間做訓練與社會化？</strong>訓練配合度低的品種不是不能養，而是需要更多耐心和正向訓練，幼犬期的社會化尤其重要。
            </li>
          </ol>
          <p className="mt-4 text-xs leading-relaxed text-ink-500">
            表中 1–5 分為本站依常見品種描述整理的相對參考，不是標準化測驗結果；同一品種的個體也可能差很多。決定前，最好實際和動物相處幾次。
          </p>
        </div>
        <div className="rounded-[20px] border border-brand-200 bg-brand-50 p-6">
          <h2 className="text-xl font-extrabold text-ink-900 mb-3">比完表格之後</h2>
          <ul className="space-y-3 text-sm leading-relaxed text-ink-700">
            <li>
              回答生活情境問題，讓系統推薦候選：<Link href="/tools/breed-match" className="font-bold text-brand-700 hover:underline">品種配對測驗</Link>
            </li>
            <li>
              挑 2–3 個品種並排看完整特性：<Link href="/tools/breed-compare" className="font-bold text-brand-700 hover:underline">品種比較工具</Link>
            </li>
            <li>
              估算每月與十年開銷：<Link href="/tools/cost-calculator" className="font-bold text-brand-700 hover:underline">養寵花費計算</Link>
            </li>
            <li>
              考慮領養成犬成貓，個性已經比較穩定：<Link href="/articles/pet-adoption-guide" className="font-bold text-brand-700 hover:underline">領養毛孩指南</Link>
            </li>
            <li>
              接回家後的第一件法定手續：<Link href="/articles/pet-registration-microchip-guide" className="font-bold text-brand-700 hover:underline">寵物登記與晶片</Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="compare" aria-labelledby="compare-heading" className="mb-14 scroll-mt-20">
        <h2 id="compare-heading" className="text-2xl font-bold text-ink-900 mb-2">
          品種比較表
        </h2>
        <p className="text-sm text-ink-500 mb-5">
          手機上可以左右滑動表格。滑鼠移到欄位名稱上可看說明。
        </p>
        <h3 className="text-lg font-bold text-ink-900 mb-3">狗狗（{dogs.length} 種，依體型排序）</h3>
        <BreedComparisonTable breeds={dogDisplayOrder} caption="狗狗品種比較表" />
        <h3 className="mt-8 text-lg font-bold text-ink-900 mb-3">貓咪（{cats.length} 種）</h3>
        <BreedComparisonTable breeds={cats} caption="貓咪品種比較表" />
      </section>

      {/* 狗狗品種 */}
      <section id="dog" className="mb-12 scroll-mt-20">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl" aria-hidden="true">🐶</span>
          <h2 className="text-2xl font-bold text-ink-900">
            狗狗品種 <span className="text-base font-normal text-ink-500">（{dogs.length} 種）</span>
          </h2>
        </div>
        {SIZE_ORDER.map((size) => {
          const group = dogs.filter((b) => b.size === size);
          if (group.length === 0) return null;
          const anchorId = `dog-${size}`;
          return (
            <div key={size} id={anchorId} className="mb-10 scroll-mt-20">
              <h3 className="text-lg font-bold text-ink-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-brand-500 rounded-full" aria-hidden="true" />
                {SIZE_LABELS[size]}犬（{group.length}）
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {group.map((b) => (
                  <div
                    key={b.slug}
                    className="group"
                  >
                    <Card padding="sm" className="h-full group-hover:shadow-[0_8px_24px_rgba(42,31,26,0.12)] transition-shadow overflow-hidden p-0">
                      <BreedCover
                        petType={b.petType}
                        name={b.name}
                        slug={b.slug}
                        coverUrl={b.coverUrl}
                      />
                      <div className="p-4">
                        <h4 className="font-bold text-lg text-ink-900 mb-1 group-hover:text-brand-600 transition-colors">
                          {b.name}
                        </h4>
                        <p className="text-xs text-ink-500 mb-3">{b.nameEn}</p>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-cream-200 text-ink-700">
                            {b.sizeLabel}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-cream-200 text-ink-700">
                            {b.weightRange}
                          </span>
                        </div>
                        <p className="text-sm text-ink-700 leading-relaxed line-clamp-2">
                          {b.summary}
                        </p>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* 貓咪品種 */}
      <section id="cat" className="scroll-mt-20">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl" aria-hidden="true">🐱</span>
          <h2 className="text-2xl font-bold text-ink-900">
            貓咪品種 <span className="text-base font-normal text-ink-500">（{cats.length} 種）</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cats.map((b) => (
            <div
              key={b.slug}
              className="group"
            >
              <Card padding="sm" className="h-full group-hover:shadow-[0_8px_24px_rgba(42,31,26,0.12)] transition-shadow overflow-hidden p-0">
                <BreedCover petType={b.petType} name={b.name} slug={b.slug} coverUrl={b.coverUrl} />
                <div className="p-4">
                <h3 className="font-bold text-lg text-ink-900 mb-1 group-hover:text-brand-600 transition-colors">
                  {b.name}
                </h3>
                <p className="text-xs text-ink-500 mb-3">{b.nameEn}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-cream-200 text-ink-700">
                    {b.sizeLabel}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-cream-200 text-ink-700">
                    {b.weightRange}
                  </span>
                </div>
                <p className="text-sm text-ink-700 leading-relaxed line-clamp-2">
                  {b.summary}
                </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
