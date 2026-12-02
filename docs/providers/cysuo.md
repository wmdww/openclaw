---
summary: "Use Cysuo's unified OpenAI-compatible gateway in OpenClaw"
title: "Cysuo"
read_when:
  - You want to use Cysuo models in OpenClaw
  - You want one Cysuo Token for multiple model providers
---

[Cysuo](https://cysuo.com) provides a unified model gateway with OpenAI-compatible
and Anthropic-compatible APIs.

| Property      | Value                            |
| ------------- | -------------------------------- |
| Provider      | `cysuo`                          |
| Distribution  | Bundled with OpenClaw            |
| Auth          | `CYSUO_API_KEY`                  |
| API           | OpenAI-compatible                |
| Base URL      | `https://api.cysuo.com/v1`       |
| Model catalog | Auto-discovered via `/v1/models` |

## Setup

<Steps>
  <Step title="Create a Cysuo Token">
    Sign in to [Cysuo](https://cysuo.com), create a Token, and enable the
    models that the Token is allowed to use.
  </Step>

  <Step title="Run onboarding">
    ```bash
    openclaw onboard --auth-choice cysuo-api-key
    ```

    Or set the environment variable directly:

    ```bash
    export CYSUO_API_KEY="<your-cysuo-token>" # pragma: allowlist secret
    ```

  </Step>

  <Step title="Verify the model catalog">
    ```bash
    openclaw models list --provider cysuo
    ```
  </Step>
</Steps>

## Default model and discovery

The setup fallback is `cysuo/deepseek-v4-flash`.

Once a Token is configured, OpenClaw queries:

```text
GET https://api.cysuo.com/v1/models
```

The returned model IDs are exposed as `cysuo/<model-id>`. The live catalog
replaces the fallback metadata when Cysuo provides model capability fields such
as reasoning, vision, context window, and output token limits.

## Config example

```json5
{
  env: { vars: { CYSUO_API_KEY: "<your-cysuo-token>" } }, // pragma: allowlist secret
  agents: {
    defaults: {
      model: { primary: "cysuo/deepseek-v4-flash" },
    },
  },
}
```

## Behavior notes

- Requests use the OpenAI-compatible Chat Completions endpoint with a Bearer
  Token.
- Streaming, tool calls, and vision input depend on the capabilities returned
  by Cysuo for each model.
- Models available in OpenClaw are limited to the models enabled for the
  configured Cysuo Token.
- The first version uses the OpenAI-compatible transport. Cysuo's native
  Anthropic transport can be added later if a model requires Anthropic-specific
  request semantics.

## Related

- [Model selection](/concepts/model-providers)
- [Configuration reference](/gateway/configuration-reference)
- [Cysuo documentation](https://cysuo.com/docs/introduction)
