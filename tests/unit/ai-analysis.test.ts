import { describe, expect, it } from "vitest";
import { factualWeaknesses } from "@/lib/ai/attempt-analysis";

const topics = new Map([
  ["Магадлал", { correct: 0, wrong: 3, blank: 0 }],
  ["Интеграл", { correct: 1, wrong: 3, blank: 1 }],
  ["Алгебр", { correct: 4, wrong: 0, blank: 0 }],
]);

describe("factualWeaknesses", () => {
  it("replaces the model's guess about the mistake with the real counts", () => {
    expect(factualWeaknesses([
      { topic: "Магадлал", issue: "Нөхцөлт ба үл хамаарах үйл явдлыг ялгах чадвар дутмаг.", action: "10 бодлого бод." },
      { topic: "Интеграл", issue: "Дүрмээ мэдэхгүй байна.", action: "Хүснэгтээ давт." },
    ], topics)).toEqual([
      { topic: "Магадлал", issue: "Нийт 3 асуулт: 0 зөв, 3 буруу.", action: "10 бодлого бод." },
      { topic: "Интеграл", issue: "Нийт 5 асуулт: 1 зөв, 3 буруу, 1 хариулаагүй.", action: "Хүснэгтээ давт." },
    ]);
  });
  it("drops invented, faultless and repeated topics", () => {
    const item = (topic: string) => ({ topic, issue: "", action: "" });
    expect(factualWeaknesses([item("Хүнд түвшин"), item("Алгебр"), item("Магадлал"), item(" Магадлал ")], topics).map((row) => row.topic)).toEqual(["Магадлал"]);
  });
});
