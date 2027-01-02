"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { PetTypeToggle } from "@/components/ui/PetTypeToggle";
import { ResultCard } from "@/components/ui/ResultCard";
import { parsePetAgeField, petAgeInHumanYears } from "@/lib/calculations";
import type { PetType, DogSize } from "@/types";

export function AgeCalculator() {
  const [petType, setPetType] = useState<PetType>("dog");
  const [years, setYears] = useState<string>("3");
  const [months, setMonths] = useState<string>("0");
  const [dogSize, setDogSize] = useState<DogSize>("medium");

  const y = parsePetAgeField(years, 30);
  const m = parsePetAgeField(months, 11);
  const humanAge = y !== null && m !== null ? petAgeInHumanYears(petType, y, m, dogSize) : null;

  const lifeStage =
    y === null
      ? null
      : y < 1
        ? "幼年期"
        : petType === "dog"
          ? y < 7
            ? "成年期"
            : "老年期"
          : y < 10
            ? "成年期"
            : "老年期";

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <PetTypeToggle value={petType} onChange={setPetType} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="年"
          type="text"
          inputMode="numeric"
          value={years}
          aria-invalid={y === null}
          aria-describedby={y === null ? "pet-age-input-error" : undefined}
          onChange={(e) => setYears(e.target.value)}
          suffix="歲"
        />
        <Input
          label="月"
          type="text"
          inputMode="numeric"
          value={months}
          aria-invalid={m === null}
          aria-describedby={m === null ? "pet-age-input-error" : undefined}
          onChange={(e) => setMonths(e.target.value)}
          suffix="月"
        />
      </div>

      {petType === "dog" && (
        <Select
          label="體型"
          value={dogSize}
          onChange={(e) => setDogSize(e.target.value as DogSize)}
          options={[
            { value: "small", label: "小型犬（< 10 公斤）" },
            { value: "medium", label: "中型犬（10-25 公斤）" },
            { value: "large", label: "大型犬（> 25 公斤）" },
          ]}
          hint="不同體型狗狗老化速度不同"
        />
      )}

      {humanAge === null ? (
        <p id="pet-age-input-error" role="status" className="rounded-xl border border-yellow-300 bg-yellow-50 p-4 text-sm text-ink-900">
          請輸入 0–30 的整數年數及 0–11 的整數月數；兩欄皆須填寫，無效數值不予換算。
        </p>
      ) : (
        <ResultCard title="換算結果">
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-extrabold text-brand-600">
              {humanAge}
            </span>
            <span className="text-lg text-ink-700">歲（人類年齡）</span>
          </div>
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 text-sm font-medium text-ink-700">
            目前處於：<strong className="text-brand-600">{lifeStage}</strong>
          </div>
        </ResultCard>
      )}
    </div>
  );
}
