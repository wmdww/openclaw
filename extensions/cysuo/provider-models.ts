import { buildManifestModelProviderConfig } from "openclaw/plugin-sdk/provider-catalog-shared";
import type { ModelDefinitionConfig } from "openclaw/plugin-sdk/provider-model-shared";
import { asOptionalRecord, asPositiveSafeInteger } from "openclaw/plugin-sdk/string-coerce-runtime";
import manifest from "./openclaw.plugin.json" with { type: "json" };

export const CYSUO_PROVIDER_ID = "cysuo";
export const CYSUO_BASE_URL = "https://api.cysuo.com/v1";
export const CYSUO_MODELS_PATH = "models";
export const CYSUO_MODELS_URL = `${CYSUO_BASE_URL}/${CYSUO_MODELS_PATH}`;

const CYSUO_MANIFEST_CATALOG = manifest.modelCatalog.providers.cysuo;
const CYSUO_STATIC_MODELS = buildManifestModelProviderConfig({
  providerId: CYSUO_PROVIDER_ID,
  catalog: CYSUO_MANIFEST_CATALOG,
}).models;
const CYSUO_DEFAULT_MODEL = CYSUO_STATIC_MODELS[0]!;

export const CYSUO_DEFAULT_MODEL_ID = CYSUO_DEFAULT_MODEL.id;
export const CYSUO_DEFAULT_MODEL_REF = `${CYSUO_PROVIDER_ID}/${CYSUO_DEFAULT_MODEL_ID}`;
export const CYSUO_DEFAULT_CONTEXT_WINDOW = CYSUO_DEFAULT_MODEL.contextWindow;
export const CYSUO_DEFAULT_MAX_TOKENS = CYSUO_DEFAULT_MODEL.maxTokens;

export function getStaticCysuoModelCatalog(): ModelDefinitionConfig[] {
  return CYSUO_STATIC_MODELS.map((model) => ({ ...model, input: [...model.input] }));
}

function readModelCapabilities(row: Record<string, unknown>): {
  reasoning: boolean;
  input: ModelDefinitionConfig["input"];
} {
  const capabilities = asOptionalRecord(row.capabilities);
  const modalities = Array.isArray(row.input_modalities)
    ? row.input_modalities.filter((value): value is string => typeof value === "string")
    : [];
  const supportsVision =
    row.supports_vision === true || capabilities?.vision === true || modalities.includes("image");
  const reasoning =
    row.supports_reasoning === true ||
    capabilities?.reasoning === true ||
    capabilities?.thinking === true;
  return {
    reasoning,
    input: supportsVision ? ["text", "image"] : ["text"],
  };
}

export function projectCysuoModels(rows: readonly unknown[]): ModelDefinitionConfig[] {
  const models: ModelDefinitionConfig[] = [];
  const discoveredIds = new Set<string>();

  for (const row of rows) {
    const record = asOptionalRecord(row);
    if (!record) {
      continue;
    }
    const id = typeof record.id === "string" ? record.id.trim() : "";
    if (!id || discoveredIds.has(id)) {
      continue;
    }

    const fallback = CYSUO_STATIC_MODELS.find((model) => model.id === id);
    const capabilities = readModelCapabilities(record);
    const contextWindow =
      asPositiveSafeInteger(record.context_window) ??
      asPositiveSafeInteger(record.context_length) ??
      fallback?.contextWindow ??
      CYSUO_DEFAULT_CONTEXT_WINDOW;
    const maxTokens =
      asPositiveSafeInteger(record.max_output_tokens) ??
      asPositiveSafeInteger(record.max_completion_tokens) ??
      fallback?.maxTokens ??
      CYSUO_DEFAULT_MAX_TOKENS;

    models.push({
      id,
      name: typeof record.name === "string" && record.name.trim() ? record.name : id,
      reasoning: capabilities.reasoning,
      input: capabilities.input,
      contextWindow,
      maxTokens,
      cost: fallback?.cost ?? CYSUO_DEFAULT_MODEL.cost,
      ...(capabilities.reasoning ? { compat: { supportsReasoningEffort: true } } : {}),
    });
    discoveredIds.add(id);
  }

  return models;
}
