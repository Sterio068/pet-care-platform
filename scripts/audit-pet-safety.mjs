import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");

test("home labels the vet-prep link as preparation, not triage", () => {
  const home = read("src/app/page.tsx");
  assert.doesNotMatch(home, /急不急，需不需要就醫/);
  assert.match(home, /title: "整理就醫資訊"/);
});

test("emergency bypass is static and above the interactive tool", () => {
  const page = read("src/app/tools/vet-prep/page.tsx");
  assert.doesNotMatch(page, /必做/);
  assert.match(page, /反覆用力排尿卻只有少量尿液或完全沒有尿/);
  assert.match(page, /立即就醫/);
  assert.match(page, /不必先打電話、收集樣本、拍照或填寫清單/);
  assert.ok(page.indexOf("立即就醫") < page.indexOf("<ToolSurface "));
  assert.match(page, /vet\.cornell\.edu/);
});

test("generated checklist is optional without delaying care", () => {
  const tool = read("src/components/tools/VetPrepChecklist.tsx");
  assert.match(tool, /不延誤就醫/);
  assert.match(tool, /可選帶的物品/);
  assert.match(tool, /可選照片\/影片/);
  assert.doesNotMatch(tool, /最重要！|需要拍的照片/);
  assert.match(tool, /疫苗本/);
});

test("finder and consented transfer have distinct paths", () => {
  const article = read("src/content/articles/pet-registration-microchip-guide.mdx");
  assert.doesNotMatch(article, /沒有晶片、決定自己養/);
  assert.match(article, /沒有晶片不代表沒有飼主/);
  assert.match(article, /名牌/);
  assert.match(article, /依當地動保機關指引/);
  assert.match(article, /原飼主同意轉讓/);
  assert.match(article, /pet\.gov\.tw\/Web\/O204\.aspx/);
  assert.match(article, /pcode=M0060027&flno=14/);
});

test("holiday recovery links to official loss, found and closure services", () => {
  const article = read("src/content/articles/lunar-new-year-pet-care.mdx");
  assert.match(article, /走失不要等/);
  assert.match(article, /5 天內，檢具寵物登記證明向登記機構申報/);
  for (const page of ["O205", "O204", "O206"]) {
    assert.match(article, new RegExp("pet\\.gov\\.tw/Web/" + page + "\\.aspx"));
  }
  assert.match(article, /pcode=M0060029&flno=7/);
});
