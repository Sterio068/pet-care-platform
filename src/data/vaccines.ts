import type { PetType, VaccineEntry } from "@/types";

/**
 * 台灣常見犬貓疫苗時程表
 * 資料來源參考：世界小動物獸醫師協會 (WSAVA) 2020 疫苗指引、台灣小動物獸醫師協會建議
 * 實際施打請諮詢信任的獸醫師
 */

export const DOG_VACCINES: VaccineEntry[] = [
  {
    weekAge: 6,
    label: "6 週齡 第一劑",
    vaccines: ["犬瘟熱", "傳染性肝炎", "腺病毒", "副流行性感冒", "小病毒"],
    required: true,
    note: "幼犬基礎五合一疫苗首劑",
  },
  {
    weekAge: 9,
    label: "9 週齡 第二劑",
    vaccines: ["五合一 + 鉤端螺旋體 + 冠狀病毒"],
    required: true,
    note: "加強七合一或八合一疫苗",
  },
  {
    weekAge: 12,
    label: "12 週齡 第三劑",
    vaccines: ["七合一/八合一 + 狂犬病"],
    required: true,
    note: "狂犬病疫苗為法定必打",
  },
  {
    weekAge: 16,
    label: "16 週齡 第四劑",
    vaccines: ["八合一 或 L4 鉤端螺旋體"],
    required: false,
    note: "依獸醫師建議補強",
  },
  {
    weekAge: 52,
    label: "滿 1 歲",
    vaccines: ["八合一 + 狂犬病"],
    required: true,
    note: "每年定期補強",
  },
];

export const CAT_RABIES_NOTICE = "下列為一般疫苗評估時程，非狂犬病法定期限。依法應接種的健康貓滿 3 月齡即須依地方公告接種、每年補強；室內貓須符合當地防逃、外出箱籠等公告條件才可免強制接種。實際時間依前次接種、獸醫評估及所在地公告。";
export const CAT_RABIES_SOURCE = "https://www.aphia.gov.tw/ws.php?id=23525";

export const CAT_VACCINES: VaccineEntry[] = [
  {
    weekAge: 8,
    label: "8 週齡 第一劑",
    vaccines: ["貓瘟", "貓皰疹病毒", "貓卡里西病毒"],
    required: true,
    note: "貓三合一基礎疫苗首劑",
  },
  {
    weekAge: 12,
    label: "12 週齡 第二劑",
    vaccines: ["三合一 + 貓白血病 (選擇性)"],
    required: true,
  },
  {
    weekAge: 16,
    label: "16 週齡 第三劑",
    vaccines: ["三合一", "狂犬病（另依公告）"],
    required: true,
    note: "三合一基礎免疫；狂犬病依法應施打者滿 3 月齡即須另行安排",
  },
  {
    weekAge: 52,
    label: "滿 1 歲",
    vaccines: ["三合一", "狂犬病（另依公告）"],
    required: true,
    note: "三合一依產品與獸醫建議；狂犬病依法應施打者每年補強，依前次接種與公告安排",
  },
];

export function getVaccineSchedule(petType: PetType): VaccineEntry[] {
  return petType === "dog" ? DOG_VACCINES : CAT_VACCINES;
}
