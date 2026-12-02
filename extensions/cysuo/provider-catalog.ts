import type { OpenAICompatibleModelDiscoveryOptions } from "openclaw/plugin-sdk/provider-catalog-live-runtime";
import { projectCysuoModels, CYSUO_MODELS_PATH } from "./provider-models.js";

export const CYSUO_LIVE_MODEL_DISCOVERY: OpenAICompatibleModelDiscoveryOptions = {
  endpointPath: CYSUO_MODELS_PATH,
  projectRows: projectCysuoModels,
};
