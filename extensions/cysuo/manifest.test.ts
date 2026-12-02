import { describe, expect, it } from "vitest";
import manifest from "./openclaw.plugin.json" with { type: "json" };

describe("Cysuo provider manifest", () => {
  it("advertises Cysuo as a featured model provider", () => {
    expect(manifest.providers).toContain("cysuo");
    expect(manifest.categories).toContain("models");
    expect(manifest.providerAuthChoices).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          provider: "cysuo",
          choiceId: "cysuo-api-key",
          groupLabel: "Cysuo",
          onboardingFeatured: true,
        }),
      ]),
    );
  });

  it("points model discovery at Cysuo's models endpoint", () => {
    expect(manifest.modelCatalog.discovery.cysuo).toBe("runtime");
    expect(manifest.modelCatalog.providers.cysuo.baseUrl).toBe("https://api.cysuo.com/v1");
    expect(manifest.setup.providers[0]?.envVars).toContain("CYSUO_API_KEY");
  });
});
