# OpenClaw Cysuo Provider

Official OpenClaw provider plugin for [Cysuo](https://cysuo.com), a model
gateway with OpenAI-compatible and Anthropic-compatible APIs.

The provider uses the OpenAI-compatible endpoint by default:

```text
https://api.cysuo.com/v1
```

Configure a Cysuo Token through onboarding:

```bash
openclaw onboard --auth-choice cysuo-api-key
```

Models are discovered from the authenticated `GET /v1/models` endpoint. The
static catalog contains a conservative fallback model for first-run setup.
