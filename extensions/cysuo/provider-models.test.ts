import { describe, expect, it } from "vitest";
import { getStaticCysuoModelCatalog, projectCysuoModels, CYSUO_DEFAULT_MODEL_ID } from "./api.js";

describe("Cysuo model catalog", () => {
  it("has a static setup fallback", () => {
    expect(CYSUO_DEFAULT_MODEL_ID).toBe("deepseek-v4-flash");
    expect(getStaticCysuoModelCatalog()).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: CYSUO_DEFAULT_MODEL_ID })]),
    );
  });

  it("projects standard model rows", () => {
    expect(
      projectCysuoModels([
        {
          id: "claude-sonnet-4-6",
          name: "Claude Sonnet 4.6",
          supports_reasoning: true,
          supports_vision: true,
          context_window: 200000,
          max_output_tokens: 32000,
        },
      ]),
    ).toEqual([
      {
        id: "claude-sonnet-4-6",
        name: "Claude Sonnet 4.6",
        reasoning: true,
        input: ["text", "image"],
        contextWindow: 200000,
        maxTokens: 32000,
        cost: getStaticCysuoModelCatalog()[0]!.cost,
        compat: { supportsReasoningEffort: true },
      },
    ]);
  });

  it("skips malformed and duplicate model rows", () => {
    expect(
      projectCysuoModels([
        null,
        { id: " " },
        { id: "gpt-5" },
        { id: "gpt-5" },
        { name: "missing-id" },
      ]).map((model) => model.id),
    ).toEqual(["gpt-5"]);
  });
});
