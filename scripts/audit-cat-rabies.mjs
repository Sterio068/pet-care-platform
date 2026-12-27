import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const read = (file) => readFile(file, "utf8");
const data = await read("src/data/vaccines.ts");
const js = ts.transpileModule(data, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { getVaccineSchedule, CAT_RABIES_NOTICE, CAT_RABIES_SOURCE } = await import(
  "data:text/javascript;base64," + Buffer.from(js).toString("base64")
);
const checks = [];
function verify(name, fn) {
  fn();
  checks.push(name);
  console.log("PASS " + name);
}

verify("Dog and cat reminder intervals unchanged", () => {
  assert.deepEqual(getVaccineSchedule("dog").map(v => v.weekAge), [6, 9, 12, 16, 52]);
  assert.deepEqual(getVaccineSchedule("cat").map(v => v.weekAge), [8, 12, 16, 52]);
});
verify("Dog rabies recommendations preserved", () => {
  assert.deepEqual(getVaccineSchedule("dog").filter(v => v.vaccines.join("").includes("狂犬病")).map(v => [v.weekAge, v.vaccines, v.required, v.note]), [
    [12, ["七合一/八合一 + 狂犬病"], true, "狂犬病疫苗為法定必打"],
    [52, ["八合一 + 狂犬病"], true, "每年定期補強"],
  ]);
});
verify("Cat dates are not legal deadlines", () => {
  assert.match(CAT_RABIES_NOTICE, /非狂犬病法定期限/);
  assert.match(CAT_RABIES_NOTICE, /滿 3 月齡/);
  assert.match(CAT_RABIES_NOTICE, /每年補強/);
  assert.match(CAT_RABIES_NOTICE, /外出箱籠/);
  assert.equal(CAT_RABIES_SOURCE, "https://www.aphia.gov.tw/ws.php?id=23525");
  for (const v of getVaccineSchedule("cat").filter(v => v.weekAge >= 16)) {
    assert.ok(v.vaccines.includes("狂犬病（另依公告）"));
    assert.match(v.note, /依法應施打者/);
  }
});
const catGuide = await read("src/content/articles/cat-vaccination-guide.mdx");
const kittenGuide = await read("src/content/articles/kitten-first-year.mdx");
const faq = await read("src/app/faq/page.tsx");
verify("Article and FAQ correct statute, fine and local conditions", () => {
  for (const text of [catGuide, faq]) {
    assert.match(text, /動物傳染病防治條例/);
    assert.match(text, /45 條/);
    assert.match(text, /3 萬至 15 萬元/);
    assert.ok(text.includes(CAT_RABIES_SOURCE));
    assert.doesNotMatch(text, /1 萬至 5 萬元罰鍰|依動物保護法，貓咪|動物保護法規定，滿 3 個月以上的犬貓/);
  }
  assert.match(catGuide, /新竹縣.*申報/);
  assert.match(catGuide, /雲林縣.*已完成寵物登記/);
  assert.match(catGuide, /開放陽台、庭院、放養或僅用牽繩外出/);
  assert.match(catGuide, /法定免施打不等於不需要疫苗/);
});
verify("Kitten guide separates annual rabies and clinical booster intervals", () => {
  assert.match(kittenGuide, /滿 3 月齡/);
  assert.match(kittenGuide, /不可把三合一的多年補強週期套用至狂犬病/);
  assert.doesNotMatch(kittenGuide, /台灣依法必打|之後每年或每 3 年/);
});
const timeline = await read("src/components/tools/VaccineTimeline.tsx");
const reminder = await read("src/components/tools/VaccineReminder.tsx");
verify("Both cat tools expose conditional notice and source", () => {
  for (const text of [timeline, reminder]) {
    assert.match(text, /petType === "cat" && \([\s\S]*?\{CAT_RABIES_NOTICE\}[\s\S]*?href=\{CAT_RABIES_SOURCE\}/);
    assert.match(text, /petType === "cat" \? "核心疫苗" : "必要"/);
  }
  assert.match(reminder, /petType === "cat" \? "下次建議評估時間" : "下次疫苗"/);
  assert.match(reminder, /petType === "cat" \? "建議評估日期：" : "預定日期："/);
  assert.match(reminder, /d\.setDate\(d\.getDate\(\) \+ weeks \* 7\)/);
});
console.log(`${checks.length}/${checks.length} cat rabies regression checks passed`);
