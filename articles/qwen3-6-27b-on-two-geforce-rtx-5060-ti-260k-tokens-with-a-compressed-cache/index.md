---
title: "qwen3.6-27b on two GeForce RTX 5060 Ti: 260k tokens with a compressed cache"
description: "Dual RTX 5060 Ti benchmarks across llama.cpp, Ollama, and vLLM: 24 tok/s decode, 260k context (15 GB q8_0), 278 tok/s for 16 users, 2.6 kWh/1M tokens."
tags: ["ai", "llm", "benchmark", "devops", "performance"]
cover: "images/cover.png"
issue: "1edcf756-94e5-483d-bc24-6d32def21f30"
date: "2026-11-29"
series: "Qwen3.6"
setup: "Double GPU"
model: "qwen3.6-27b"
---

On two NVIDIA GeForce RTX 5060 Ti cards, qwen3.6-27b running on stock llama.cpp writes 24 tokens per second after a short prompt. The same setup can hold a context of about 230k tokens.

Hand it a 100-page book (a 32k-token prompt) and it starts answering after 20 s, then writes 4.5 times faster than you can read.

We ran qwen3.6-27b in three runtimes, llama.cpp, Ollama and vLLM, each exactly as it installs, with no tuning. We measured how fast each one processes prompts and generates answers, how long you wait for the first token, how much context it can hold, how much memory and wall-socket power it uses, and how it handles many users at once. This is the full-data companion to the shorter 5-minute article, and the exact test bench is described at the end.

A dense model this size is a candidate for analysis and general-knowledge questions.

## Straight to the Results

Every number below was measured on stock llama.cpp, and each row gets its own deep dive further down.

| Metric | 512 Context | 8k Context | 32k Context | Max Context (230k) |
| --- | --- | --- | --- | --- |
| Prompt Processing (tok/s) | 946 | 1732 | 1678 | 883 |
| TTFT | 541 ms | 4.7 s | 20 s | 255 s |
| Generation (tok/s) | 24 | 23 | 21 | 13 |

At the wall, energy use was 3.4 kWh per 1M generated tokens, costing about €0.86 at €0.25/kWh.

## The Verdict

qwen3.6-27b runs at its full context limit on an enthusiast computer with two NVIDIA GeForce RTX 5060 Ti cards, but it generates more slowly at that limit.

- Speed: With llama.cpp, time to first token (TTFT) was 541 ms at best, and generation fell from 24 tok/s to **13 tok/s** at the 230k-token ceiling.
- Runtimes: On a short prompt, Ollama generated 24 tok/s with a TTFT of 707 ms, versus 24 tok/s and 541 ms for llama.cpp. vLLM had the lowest TTFT at 380 ms and served 16 concurrent requests at **278 tok/s** in total.
- Memory: At the 230k-token ceiling, VRAM on the busiest card peaked at **16 GB** with the default f16 KV cache and 15 GB with a q8_0 KV cache.
- Energy: At the wall, vLLM used **2.6 kWh per 1M generated tokens**, compared with 3.4 kWh per 1M generated tokens for llama.cpp and 3.6 kWh per 1M generated tokens for Ollama.

## The Main Event: Generation Speed

This chart shows how quickly qwen3.6-27b writes its answers as prompts get longer. It compares Ollama out of the box with llama.cpp using its own defaults and with llama.cpp using the exact flags Ollama passes. Every run uses the exact same model file, and the full configuration details are in the appendix at the end.

![Decode speed vs context size](images/decode-speed-vs-context-size.svg)

At 512 tokens, stock llama.cpp and stock Ollama both round to 24 tok/s, with llama.cpp ahead by just **0.13 tok/s**. At 32k tokens, both round to 21 tok/s and the gap shrinks to 0.022 tok/s. Stock llama.cpp drops to 23 tok/s at 8k tokens and loses **2.6 tok/s** overall from 512 to 32k tokens. At 512 tokens, llama.cpp with Ollama’s flags lands closer to stock llama.cpp (0.044 tok/s away) than to Ollama (0.087 tok/s away), suggesting the flags explain only part of the gap.

## The Prefill Phase: Reading Speed

Before a model can write a response, it has to read your prompt. This step is called prefill, and how quickly it happens determines how practical the model is to use with long inputs. The chart compares prefill speed for the same configurations as above.

![Prompt processing speed vs context size](images/prompt-processing-speed-vs-context-size.svg)

Stock llama.cpp rises from 946 tok/s at 512 tokens to a measured peak of **1732 tok/s** at 8192 tokens, then slips to 1678 tok/s at 33k tokens. The decline is steeper at depth: prefill falls to **883 tok/s** at the 225k-token maximum. Ollama starts at 724 tok/s at 512 tokens and reaches its highest measured rate of 1696 tok/s at 33k tokens, with no deeper measurements to show where its throughput starts to decline.

## The Wait: Time to First Token

Time to first token, or TTFT, is how long you wait after hitting Enter before the first word appears. It shapes how responsive a model feels, and the wait grows with longer prompts because the model has to process the whole prompt before it can start replying.

![Time to first token vs context size](images/time-to-first-token-vs-context-size.svg)

Stock llama.cpp’s median TTFT rose from **541 ms** at 512 tokens to 1.6 s at 2k tokens, 4.7 s at 8k tokens, and 20 s at 32k tokens. It reached **4.2 min** at the 225k-token maximum. Ollama took 707 ms at 512 tokens and 19 s at 32k tokens. The gap was neither fixed nor steadily growing: Ollama was 166 ms slower at 512 tokens and 493 ms slower at 8k tokens, then 208 ms faster at 32k tokens.

## Pushing Context to the Limit

Context is how much text a model can hold at once. We kept doubling it until the graphics cards ran out of memory or the model reached its own limit. The chart shows how generation speed holds up in llama.cpp with its default memory cache, in llama.cpp with a compressed cache, and in Ollama.

![Decode speed up to the context ceiling](images/decode-speed-up-to-the-context-ceiling.svg)

Stock llama.cpp reached **230k tokens** before the probe stopped at its configured cap, while Ollama reached 130k tokens. At the stock ceiling, TTFT was 255 s: generation did not become visible until then, but once it started, output streamed at 13 tok/s. The q8_0 KV cache reached **260k tokens**, the model’s own context ceiling rather than an OOM limit. At their respective ceilings, q8_0 decoded at 11 tok/s versus stock’s 13 tok/s, and TTFT rose from 255 s to 324 s.

## The Memory Wall

Each graphics card has a fixed amount of memory, and the model and its context are spread across both cards. Every extra token in the context takes up a little more memory. This chart shows exactly how much extra memory each token uses on the busiest card, and how much room you can free up by compressing the KV cache, where the model stores information about earlier tokens.

![Peak VRAM vs context size (busiest card)](images/peak-vram-vs-context-size-busiest-card.svg)

On the busiest card, stock llama.cpp’s VRAM use rises from 9136 MB at 512 tokens to 16284 MB at its roughly 230k-token ceiling, leaving just **27 MB** of the card’s 16311 MB capacity. The q8_0 KV cache shows a flatter VRAM curve, peaking at 15424 MB even at 260k tokens, where stock fails to launch with an OOM. That leaves **887 MB** of headroom on the busiest card, 860 MB more than stock had at its own ceiling.

## Energy & What It Costs

Every token a model generates takes electricity. We used a smart plug at the wall socket to measure what the whole computer drew, not just the graphics cards. The chart compares how much electricity each runtime used to generate the same amount of text.

![Energy per 1M generated tokens (at the wall)](images/energy-per-1m-generated-tokens-at-the-wall.svg)

Stock llama.cpp used **3.4 kWh per 1M generated tokens** at the wall, compared with 3.6 kWh for Ollama and **2.6 kWh** for vLLM on the same basis. During the 8k-token prompt run, llama.cpp averaged 378 W at the wall. Per 1M generated tokens, the two GPUs together accounted for 2.3 kWh, the CPU package for 0.25 kWh, and the rest of the system (power supply losses, RAM, fans, and drives) for 0.89 kWh. At 0.25 €/kWh, stock llama.cpp cost about €0.86 per 1M generated tokens.

## How Hard the GPU Works

Each graphics card has a factory power limit of 150 W, so together they can draw up to twice that. How close a runtime gets to that limit tells you how hard it’s working the cards, which affects how much heat they generate, how loud the fans get, and how much electricity you pay for. The chart shows how much power the cards draw together on average for each runtime as the prompt gets longer.

![GPU power draw vs context size (both cards)](images/gpu-power-draw-vs-context-size-both-cards.svg)

At 512 tokens, all three runtimes stayed below the combined 300 W limit: vLLM drew the most at 229 W, followed by llama.cpp at 190 W and Ollama at 124 W. At 33k tokens, llama.cpp worked the cards hardest at **321 W**, exceeding the stated limit, while Ollama came closest without exceeding it at **277 W** and vLLM stayed further below at 249 W.

## Cold Start: From Disk to First Word

Before the model can give its first answer, the runtime has to load it from disk onto the graphics cards. That wait is called a cold start, and it happens again when a service unloads the model while idle. The chart compares how long each runtime takes to get ready.

![Model load time, cold to ready](images/model-load-time-cold-to-ready.svg)

Stock llama.cpp loads fastest at **2.6 s**, followed by Ollama at 8.0 s and vLLM at 70 s. Once loaded, vLLM has the lowest TTFT for a 512-token prompt at **380 ms**, versus 541 ms for stock llama.cpp and 707 ms for Ollama. When each request must wait for a model load, stock llama.cpp’s 2.6 s load makes it the better choice for first-token latency; when the model stays warm, vLLM leads at 380 ms TTFT.

## Serving Many Users at Once: vLLM

So far, we’ve measured one request at a time, but a model serving a team or an application can receive many requests at once. vLLM is server software used in production that lets requests take turns on the GPUs instead of making each one wait for the previous one to finish, a technique called continuous batching; in this test, it splits the model evenly across both cards. vLLM uses a different compressed model file (awq-AWQ-INT4) from the one llama.cpp and Ollama used (gguf-Q4_K_M), so we’re comparing complete setups, not just the software.

For a single request with a 512-token prompt, vLLM leads stock llama.cpp in prefill at 1347 tok/s versus 946 tok/s, yielding a TTFT of 380 ms versus 541 ms. At 32k prompt tokens, stock llama.cpp leads in prefill, reaching the first token in 20 s versus 26 s for vLLM. vLLM leads in decode at both lengths: 39 tok/s versus 24 tok/s at 512 tokens, and 36 tok/s versus 21 tok/s at 32k tokens. The trade-off is a **70 s** cold start versus 2.6 s for stock llama.cpp, plus up-front preallocation of up to **14711 MB** out of 16311 MB on each card regardless of prompt length.

On the same two GPUs, stock vLLM reached **66k tokens**, compared with **230k tokens** for stock llama.cpp. An FP8 KV cache is intended to extend the context ceiling by using less memory per token. A `runtime_crash` means the server failed to start at the tested context size; it does not identify the cause.

![Total generation throughput vs concurrent requests](images/total-generation-throughput-vs-concurrent-requests.svg)

With 512-token prompts, increasing concurrency from 1 to 16 requests lifts aggregate generation throughput from 37 tok/s to **278 tok/s**, even as median per-stream decode drops from 39 tok/s to 24 tok/s. The gain shrinks at longer prompts: throughput rises from 35 to 150 tok/s at 1024 tokens (1 to 8 requests) and from 27 to 53 tok/s at 4096 tokens (1 to 4 requests). At 33k tokens, doubling concurrency from 1 to 2 requests moves throughput only from 7.7 to **8.4 tok/s**. On the 512-token run, wall draw rises from 342 W to 365 W while throughput grows 7.5×, so wall energy per generated token falls under load.

![Per-request time to first token vs concurrent requests](images/per-request-time-to-first-token-vs-concurrent-requests.svg)

At 512 tokens, median time to first token (TTFT) rises from **381 ms** with one request to **4.1 s** with 16 concurrent requests, a delay users would notice before the response starts. Longer prompts start slower even when run alone and reach multi-second waits at lower concurrency: median TTFT rises from 750 ms to 4.5 s at 8 concurrent requests for 1024-token prompts, from 3.0 s to 9.0 s at 4 for 4096-token prompts, and from 26 s to 39 s at 2 for 32768-token prompts.

## Appendix: Test Bench & Method

The hardware stays the same throughout the series so results are comparable across models. Every runtime runs as installed, with no tuning. A smart plug measures power at the wall socket for the whole machine, not just the GPUs. llama.cpp and Ollama each decide how to spread the model across the two cards, while vLLM splits it evenly between them using tensor parallelism.

| Component | Specification |
|---|---|
| cpu | Intel Core Ultra 7 265K |
| motherboard | ASUS ROG MAXIMUS Z890 APEX Hovedkort - Intel Z890 |
| ram | Kingston FURY Beast DDR5-5600 - 64GB |
| gpu | 2 × MSI GeForce RTX 5060 Ti (16 Gb GDDR7 each, 32 Gb in total) |
| system | Linux 7.0.0-38-generic |
| nvidia driver | 615.71.09 |
| llama.cpp version | llama.cpp@b11960 |
| ollama version | ollama@v0.40.13 |
| vllm version | vllm@0.33.0 |
| model artifact (llama.cpp, Ollama) | gguf-Q4_K_M |
| model artifact (vLLM) | awq-AWQ-INT4 |

## Appendix: The Contenders

We ran the same model with Ollama as installed, with stock llama.cpp, with llama.cpp using the exact flags Ollama passes, and with llama.cpp using a compressed q8_0 cache to make room for longer inputs. We also ran vLLM across both graphics cards, with and without its fp8 cache option. The table below lists every configuration and the flags it changes; “stock” means using the runtime’s own defaults.

| Role | Runtime | Flags |
| --- | --- | --- |
| best:kv_type=q8_0 | `llama.cpp@b11960` | `-fa on -ctk q8_0 -ctv q8_0` |
| reference:ollama-defaults | `llama.cpp@b11960` | `-fa auto -ctk f16 -ctv f16 -b 512 -ub 512 -t 4` |
| baseline | `llama.cpp@b11960` | stock |
| defaults | `ollama@v0.40.13` | stock |
| baseline | `vllm@0.33.0` | `--tensor-parallel-size 2` |

## Further Reading

[Read the short 5-minute benchmark for this model](SHORT_ARTICLE_URL)

[Previous article in the series](PREVIOUS_ARTICLE_URL)

[Next article in the series](NEXT_ARTICLE_URL)
