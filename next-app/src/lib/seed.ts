/**
 * Seed family data for Mbari Ya Marira family tree.
 * This data is merged with user additions in data/members.json on load.
 *
 * Family structure:
 * - Marira is the root with four wives
 * - Wangari is the 3rd wife
 * - Descendants branch through the wives
 *
 * Fruit color coding:
 * - Amber = living
 * - Plum = in loving memory
 * - Neutral = to be confirmed
 */

export const seedData = [
  {
    id: "marira-root",
    name: "Marira",
    status: "remembered",
    relation: "blood",
    note: "The root of Mbari Ya Marira. As far back as we know.",
  },
  {
    id: "wife-1",
    name: "Wife 1 (name to be confirmed)",
    status: "remembered",
    relation: "spouse",
    partnerId: "marira-root",
    placeholder: true,
    note: "First wife of Marira. Name being researched.",
  },
  {
    id: "wife-2",
    name: "Wife 2 (name to be confirmed)",
    status: "remembered",
    relation: "spouse",
    partnerId: "marira-root",
    placeholder: true,
    note: "Second wife of Marira. Name being researched.",
  },
  {
    id: "wangari",
    name: "Wangari",
    status: "remembered",
    relation: "spouse",
    partnerId: "marira-root",
    note: "Third wife of Marira.",
  },
  {
    id: "wife-4",
    name: "Wife 4 (name to be confirmed)",
    status: "remembered",
    relation: "spouse",
    partnerId: "marira-root",
    placeholder: true,
    note: "Fourth wife of Marira. Name being researched.",
  },
  {
    id: "marira-ii",
    name: "Marira (son of Wangari)",
    status: "remembered",
    relation: "blood",
    parentId: "marira-root",
    branchWifeId: "wangari",
    note: "Son of Marira and Wangari.",
  },
  {
    id: "wilson-kionga",
    name: "Wilson Kionga",
    status: "remembered",
    relation: "blood",
    parentId: "marira-ii",
    branchWifeId: "wangari",
  },
  {
    id: "gachanja",
    name: "Gachanja",
    status: "unknown",
    relation: "blood",
    parentId: "marira-ii",
    branchWifeId: "wangari",
  },
  {
    id: "third-brother",
    name: "Third brother (name to be confirmed)",
    status: "unknown",
    relation: "blood",
    parentId: "marira-ii",
    branchWifeId: "wangari",
    placeholder: true,
    note: "Brother of Wilson Kionga and Gachanja. Name to be added.",
  },
  {
    id: "hannah-wanjiku",
    name: "Hannah Wanjiku",
    status: "living",
    relation: "spouse",
    partnerId: "wilson-kionga",
    note: "Wife of Wilson Kionga.",
  },
  {
    id: "daniel-marira",
    name: "Daniel Marira",
    status: "living",
    relation: "blood",
    parentId: "wilson-kionga",
    branchWifeId: "wangari",
  },
  {
    id: "faith-marira",
    name: "Faith Marira",
    status: "living",
    relation: "blood",
    parentId: "wilson-kionga",
    branchWifeId: "wangari",
  },
  {
    id: "margaret-njoki",
    name: "Margaret Njoki",
    status: "living",
    relation: "blood",
    parentId: "wilson-kionga",
    branchWifeId: "wangari",
  },
  {
    id: "agnes-wanjiku",
    name: "Agnes Wanjiku",
    status: "living",
    relation: "blood",
    parentId: "wilson-kionga",
    branchWifeId: "wangari",
  },
  {
    id: "everline-wangari",
    name: "Everline Wangari",
    status: "living",
    relation: "blood",
    parentId: "wilson-kionga",
    branchWifeId: "wangari",
    note: "Also known as Everline Kionga.",
  },
  {
    id: "pius-makau",
    name: "Pius Makau",
    status: "living",
    relation: "spouse",
    partnerId: "everline-wangari",
    note: "Husband of Everline Wangari.",
  },
  {
    id: "peter-makau",
    name: "Peter Makau",
    status: "living",
    relation: "blood",
    parentId: "everline-wangari",
    branchWifeId: "wangari",
    note: "Me.",
  },
  {
    id: "assumpta-wanjiku",
    name: "Assumpta Wanjiku",
    status: "living",
    relation: "blood",
    parentId: "everline-wangari",
    branchWifeId: "wangari",
  },
  {
    id: "juliana-mbula",
    name: "Juliana Mbula",
    status: "living",
    relation: "blood",
    parentId: "everline-wangari",
    branchWifeId: "wangari",
  },
  {
    id: "johnpaul-kionga",
    name: "Johnpaul Kionga",
    status: "living",
    relation: "blood",
    parentId: "everline-wangari",
    branchWifeId: "wangari",
  }
]