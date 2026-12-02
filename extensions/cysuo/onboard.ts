import { createProviderConnectionPresetAppliers } from "openclaw/plugin-sdk/provider-onboard";
import {
  getStaticCysuoModelCatalog,
  CYSUO_BASE_URL,
  CYSUO_DEFAULT_MODEL_REF,
  CYSUO_PROVIDER_ID,
} from "./provider-models.js";

export { CYSUO_DEFAULT_MODEL_REF };

export const { applyConfig: applyCysuoConfig } = createProviderConnectionPresetAppliers<[]>({
  primaryModelRef: CYSUO_DEFAULT_MODEL_REF,
  resolveParams: () => ({
    providerId: CYSUO_PROVIDER_ID,
    api: "openai-completions",
    baseUrl: CYSUO_BASE_URL,
    catalogModels: getStaticCysuoModelCatalog,
    aliases: [{ modelRef: CYSUO_DEFAULT_MODEL_REF, alias: "Cysuo" }],
  }),
});
