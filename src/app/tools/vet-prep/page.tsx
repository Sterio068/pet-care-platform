import type { Metadata } from "next";
import { VetPrepChecklist } from "@/components/tools/VetPrepChecklist";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolSurface } from "@/components/tools/ToolSurface";
import { ToolRelatedArticles } from "@/components/tools/ToolRelatedArticles";
import { buildPageMetadata, breadcrumbListSchema, webApplicationSchema } from "@/lib/seo";

const PAGE_PATH = "/tools/vet-prep";

export const metadata: Metadata = buildPageMetadata({
  title: "就醫準備清單 — 帶毛孩看醫生前的資訊整理",
  description:
    "選擇就診原因，整理可攜帶物品、觀察紀錄與問題。本工具不判斷緊急程度，緊急情況請立即就醫。",
  keywords: ["帶寵物看醫生", "獸醫看診準備", "寵物就醫", "看獸醫帶什麼"],
  path: PAGE_PATH,
});

export default function VetPrepPage() {
  const breadcrumb = breadcrumbListSchema([
    { label: '首頁', href: '/' },
    { label: '工具', href: '/tools' },
    { label: '就醫準備清單' },
  ]);
  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={webApplicationSchema({ name: "就醫準備清單", description: "看獸醫前的準備工具，不判斷緊急程度", path: PAGE_PATH })} />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-3xl mb-4">🏥</div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-ink-900 mb-3">就醫準備清單</h1>
          <p className="text-ink-500">選就診原因，整理看診參考資料；不判斷緊急程度。</p>
        </div>
        <aside aria-labelledby="vet-urgent-heading" className="mb-6 rounded-xl border-2 border-red-300 bg-red-50 p-4 text-red-950">
          <h2 id="vet-urgent-heading" className="font-bold text-lg">緊急狀況：請立即就醫</h2>
          <p className="mt-2 text-sm leading-relaxed">
            如果貓咪反覆用力排尿卻只有少量尿液或完全沒有尿，可能是尿道阻塞，請立即前往動物醫院或急診。這只是緊急狀況之一，並不代表其他症狀可以等待。
          </p>
          <p className="mt-2 text-sm font-semibold leading-relaxed">
            不必先打電話、收集樣本、拍照或填寫清單才出發。不要為了準備資料延誤就醫。
          </p>
          <a className="mt-2 inline-block text-sm underline underline-offset-2" href="https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/feline-lower-urinary-tract-disease">資料來源：康乃爾大學獸醫學院（貓下泌尿道疾病）</a>
        </aside>
        <ToolSurface toolSlug="vet-prep" toolName="就醫準備清單">
          <VetPrepChecklist />
        </ToolSurface>
        <ToolRelatedArticles toolSlug="vet-prep" />
      </div>
    </>
  );
}
