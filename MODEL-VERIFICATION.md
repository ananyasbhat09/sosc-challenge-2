# Model Verification

This file documents the AI model configuration used for OpenStart (SOSC Technical Challenge 2) and the sources checked on **December 28, 2026**. It is a record of reported configuration and published model information, not an independent audit of the hosted service.

## Session model configuration

The active OpenCode session reports:

| Field | Value |
| --- | --- |
| Model display name | DeepSeek V4.1 Flash 1214 Free |
| Model ID | `deepseek-v4.1-flash-free` |
| Provider ID | `opencode` |

## OpenCode model catalogue

OpenCode's official Console model catalogue lists **DeepSeek V4.1 Flash 1214 Free** as a free model available on OpenCode for a limited time.

- OpenCode model catalogue: <https://opencode.ai/console/models>
- OpenCode documentation page: <https://opencode.ai/docs/zen/>

The catalogue's endpoint table lists the non-free "DeepSeek V4.1 Flash 1214" model under the model ID `deepseek-v4.1-flash`. The Free models section separately lists "DeepSeek V4.1 Flash 1214 Free". The session configuration above reports the free variant as model ID `deepseek-v4.1-flash-free` with provider ID `opencode`.

## Upstream DeepSeek model card

The official Hugging Face model card for DeepSeek-V4.1-Flash-1214 states that the repository and the model weights are licensed under the **MIT License**.

- Official Hugging Face model card: <https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214>
- License file in the model repository: <https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/blob/main/LICENSE>

Relevant statement from the model card's License section:

> This repository and the model weights are licensed under the [MIT License](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/tree/main/LICENSE).

## Verification scope and limitations

- **Not independently verified:** We have not independently verified that OpenCode's hosted free endpoint serves those exact upstream weights.
- **No independent implementation or licence audit:** We do not claim that the hosted variant's exact implementation or licence has been independently verified. The MIT licence statement above is taken from the upstream DeepSeek Hugging Face model card and covers the upstream repository and weights as published there.
- **Provider-specific variation:** OpenCode's catalogue identifies the model and offers it as a free hosted service, but the session configuration and catalogue entry alone do not establish an equivalence between the hosted endpoint and the upstream weights.

In short, the upstream model is published with an MIT licence, and OpenCode lists a matching free model, but the exact weights and licence terms of OpenCode's hosted free endpoint remain unverified by us.
