import { readConfiguredProviderCatalogEntries } from "openclaw/plugin-sdk/provider-catalog-shared";
import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { applyCysuoConfig, CYSUO_DEFAULT_MODEL_REF } from "./onboard.js";
import manifest from "./openclaw.plugin.json" with { type: "json" };
import { CYSUO_LIVE_MODEL_DISCOVERY } from "./provider-catalog.js";
import { CYSUO_PROVIDER_ID } from "./provider-models.js";

export default defineSingleProviderPluginEntry({
  id: CYSUO_PROVIDER_ID,
  name: "Cysuo Provider",
  description: "Bundled Cysuo provider plugin",
  manifest,
  provider: {
    label: "Cysuo",
    docsPath: "/providers/cysuo",
    manifestAuth: {
      defaultModel: CYSUO_DEFAULT_MODEL_REF,
      applyConfig: applyCysuoConfig,
    },
    catalog: {
      discoveryMode: "strict",
      liveModelDiscovery: CYSUO_LIVE_MODEL_DISCOVERY,
    },
    augmentModelCatalog: ({ config }) =>
      readConfiguredProviderCatalogEntries({
        config,
        providerId: CYSUO_PROVIDER_ID,
      }),
  },
});
