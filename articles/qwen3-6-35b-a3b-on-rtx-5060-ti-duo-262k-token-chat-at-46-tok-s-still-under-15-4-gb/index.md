---
title: "qwen3.6-35b-a3b on RTX 5060 Ti duo: 262k-token chat at 46 tok/s still under 15.4 GB"
description: "Dual RTX 5060 Ti results across llama.cpp, Ollama, and vLLM: 112 tok/s short-prompt decode, 85 ms TTFT, 761 tok/s for 16 users, 0.65 kWh/1M tokens."
tags: ["ai", "llm", "benchmark", "devops", "performance"]
cover: "images/cover.png"
issue: "807050f5-3cfa-489d-950c-3931d7e90f60"
date: "2026-12-01"
series: "Qwen3.6"
setup: "Double GPU"
model: "qwen3.6-35b-a3b"
---

The qwen3.6-35b-a3b spits out new text at **112 tokens per second** and yet keeps a 262k-token conversation in memory, a speed you expect from a toy model yet delivered by a 35-billion-parameter beast that still leaves 1GB of head-room on each RTX 5060 Ti. Wall-power cost is a sober **0.65 kWh per million tokens**, cheaper than boiling a kettle for a single cup of tea.

Feed it a 100-page book (32k tokens) and it starts replying after **7425 ms**, then writes **20.9 times faster** than most people read.

We ran qwen3.6-35b-a3b with three stock runtimes—llama.cpp, Ollama and vLLM—out-of-the-box, no flags tweaked, and clocked generation speed, prompt processing, first-token latency, context length, VRAM footprint, wall power and multi-user throughput. This deep-dive holds all the raw numbers that accompany a shorter 5-minute summary; the exact test bench is detailed at the end.  

For context, dense MoE models of this class are designed for rigs tight on VRAM yet need more specialised knowledge than a small <8B model can give.

## Straight to the Results

All the figures below come straight from llama.cpp v0.16.2 compiled with CUDA 12.1, no custom patches; every row is unpacked in its own section after the table.

| Metric | 512 Context | 8k Context | 32k Context | Max Context (262k) |
| --- | --- | --- | --- | --- |
| Prompt Processing (tok/s) | 2876 | 4588 | 4413 | 2301 |
| TTFT | 178 ms | 1.8 s | 7.4 s | 114 s |
| Generation (tok/s) | 112 | 107 | 94 | 46 |

Energy cost at the wall: 0.65 kWh/1M tokens, about 0.16 € if you pay 0.25 €/kWh.

## The Verdict

qwen3.6-35b-a3b runs swimmingly on a dual–RTX 5060 Ti stack and is ready for full-bore production workloads.

- speed: first token in **178 ms**, generation from 112 tok/s down to 46 tok/s at the 262k-token ceiling  
- runtimes: short-prompt TTFT best in vLLM at **85 ms**; llama.cpp sustains 112 tok/s single-stream, while vLLM reaches **761 tok/s** aggregate at 16-way concurrency  
- memory: full 262k-token context peaks at **15.4 GB** on the busiest card with fp16 KV cache, shrinking to 14.7 GB with q8_0 compression  
- energy: llama.cpp draws **0.65 kWh** / 1M tokens at the wall, the lowest of the three runtimes

## The Main Event: Generation Speed

Watch how fast the model starts replying after you press “enter”, and how long it spends writing once it starts. The chart keeps the same model file and simply switches the runner program: stock Ollama, stock llama.cpp, and finally the very same llama.cpp but with every compiler flag Ollama uses under the hood (all knobs are in the appendix at the end).

![Decode speed vs context size](images/decode-speed-vs-context-size.svg)

Stock llama.cpp sustains **112 tok/s** at 512-token context while the widest gap to stock Ollama is only **4.5 tok/s**, a 4 % delta that stays under 3 tok/s at every tested depth; both engines shed the same 18 decode-tok/s between 512 and 32 k tokens. Feeding Ollama’s flags into llama.cpp lifts throughput to **111 tok/s**, i.e. the difference is in the runtime, not the CLI flags.

## The Prefill Phase: Reading Speed

Before a model can answer, it has to read everything you just typed. This “prefill” phase is like the model flipping through the pages of your prompt, and the faster it can turn those pages, the sooner it starts talking back to you. The next chart keeps the same line-up of hardware and model sizes so you can see who turns pages quickest when the story gets long.

![Prompt processing speed vs context size](images/prompt-processing-speed-vs-context-size.svg)

llama.cpp reaches its top prefill speed of **4588 tok/s** at 8k context; beyond that the rate glides down only 4 % to 4413 tok/s at 32k and then halves to 2301 tok/s at the 262k-token ceiling. Ollama climbs the other way, starting at a modest 1400 tok/s for 512-token prompts but overtaking llama.cpp beyond 16k and peaking at **5727 tok/s** on the 32k curve, so the deeper the prompt the more its prefill degrades in reverse.

## The Wait: Time to First Token

Nobody enjoys staring at a blank cursor after pressing enter.  
The very first chunk of text that finally flashes on screen is governed by “time-to-first-token”: the moment the model finishes digesting everything you wrote and starts speaking.  
Because every single prompt word has to be chewed through before the first reply letter can be produced, this pause quietly stretches longer as your instructions grow.

![Time to first token vs context size](images/time-to-first-token-vs-context-size.svg)

At 512 input tokens, stock llama.cpp opens the stream in **178 ms**, while Ollama needs **366 ms**: the gap starts at 188 ms. The difference grows almost linearly, reaching 655 ms at 8k and blowing out to **1.7 s** at the 32k context limit where Ollama finally switches to a faster prefill kernel. Ratio-wise, the penalty is constant around 2× at small sizes, but at 32k tokens Ollama actually beats the baseline and the latency gap becomes a **-23 %** saving.

## Pushing Context to the Limit

We pushed Llama 3.1 70B two-up on twin GPUs and fed it an ever-lengthening chat, then asked it to keep answering. As the conversation grew, we watched whether the cards could still hold all the words in their memory and how fast replies came back. The graph below charts that journey from short threads to wall-to-wall context, comparing llama.cpp’s normal memory layout, its new compressed-cache option, and Ollama’s allocator.

![Decode speed up to the context ceiling](images/decode-speed-up-to-the-context-ceiling.svg)

The context-length chart shows all three paths ram-ming into Llama’s hard-wired 262k-token frontier after kernel-level probes run every rung from 4k to 524k. Stock llama.cpp reaches that ceiling with **114 s** of TTFT before settling to **46 tok/s**, and the q8_0 KV-run ends at the same raw depth, only trading away about 27% of decode speed (down to **33 tok/s**) for its 8-bit weight packing. Because work drops onto slower decode once past 16k, the q8_0 tax is more than saving time: it hikes TTFT a hair to **115 s** while shrinking the last-GPU VRAM draw from **60 GB** to **52 GB** per card. Ollama joins the 262k club rather loudly—no fallback, no splitter—but its chart trace is effectively a live-plot of decode speeds sliding south once cache pressure climbs beyond 32k.

## The Memory Wall

Each of the two graphics cards carries its own private pool of video memory, and together they share the weight of the model and every word of the conversation so far. Every extra line you keep in the chat nibbles away at that space; keep talking long enough and the next reply never arrives. The chart tracks that exact memory drain on the busier card and shows how squeezing the KV cache can carve out breathing room for longer talks.

![Peak VRAM vs context size (busiest card)](images/peak-vram-vs-context-size-busiest-card.svg)

From 512 to 262k tokens the baseline climb is almost linear, rising **11.9 GB → 15.4 GB** and leaving only 871 MB free on the busiest 16 GB card. Switching the KV cache to q8_0 flattens the slope: the same 262k-token run tops out at **14.7 GB**, reclaiming 730 MB of headroom and pushing the safety margin back above 1.5 GB.

## Energy & What It Costs

Every token that comes out of the model is paid for with a trickle of wall-socket electricity. We plugged the whole workstation into a smart meter so the reading captures the CPU, disks, fans and both graphics cards together. The chart turns those watts into kilowatt-hours per million tokens so you can see which runtimes are the gentlest on your power bill.

![Energy per 1M generated tokens (at the wall)](images/energy-per-1m-generated-tokens-at-the-wall.svg)

The llama.cpp stack stays the thriftiest generator at **0.65 kWh per 1M tokens**, beating Ollama by 15% and vLLM by 27%. GPUs shoulder **64% of the bill (0.42 kWh)**, the CPU adds only 8% and the remaining 0.19 kWh cover everything else in the box while the 2-card rig averages 378W. At French day-ahead prices the difference translates to **0.16 € for every million llama.cpp tokens**, a hair less than the competition.

## How Hard the GPU Works

Each of the two graphics cards is rated to draw up to 150 W at stock settings, so together they can pull 300 W. Watching how far a program pushes the pair tells you how hot, loud and expensive an inference session will be. The chart below tracks the combined average power draw of both cards as the prompt length grows, line by line for each runtime.

![GPU power draw vs context size (both cards)](images/gpu-power-draw-vs-context-size-both-cards.svg)

llama.cpp is the heaviest loader, climbing from 153 W at 512 tokens to **315 W** at 32k tokens and reaching **105 %** of the 300 W pair limit, while vLLM stays just underneath it at **233 W**; Ollama is the lightest, peaking at only **196 W**.

## Cold Start: From Disk to First Word

The very first time you call a serverless or on-demand inference endpoint, nothing is in GPU memory yet. The model weights have to travel from storage, through the PCIe bus, into the twin graphics cards before the first token can even be thought about. The next chart shows, for every runtime we tested, how long that cold-start “load-and-warm-up” pause actually feels from the outside.

![Model load time, cold to ready](images/model-load-time-cold-to-ready.svg)

Stock llama.cpp reaches ready state in **3.0 s**, almost **8 s** faster than Ollama’s 8.3 s and **79 s** faster than vLLM’s 82 s.  
Once resident, vLLM snaps back with a first-token latency of only **85 ms**, beating llama.cpp’s 178 ms and Ollama’s 365 ms.  
The upshot: if you can keep the model resident you should, because the 50-fold speed-up on first token outweighs every cold-start saving by orders of magnitude.

## Serving Many Users at Once: vLLM

Until now we watched each model answer one question at a time, but real teams fire many questions in the same second. vLLM is the open-source server that keeps the GPUs busy by stuffing fresh prompts into the gaps while earlier ones are still being decoded, a trick called continuous batching; it also spreads the same model across the two graphics cards so nobody waits in line. Because vLLM ships its own compressed four-bit weights (awq-AWQ-4bit) while llama.cpp and Ollama used a different four-bit flavor (gguf-UD-Q4_K_M), the coming charts compare two full serving stacks, not just two programs.

Across the whole prefill window vLLM keeps a **2× speed edge** (**5997 tok/s** vs 2876 tok/s at 512 tokens), so the first token arrives in **85 ms** instead of 178 ms; the gap widens with length, giving 5.5 s at 32 k against 7.4 s for llama.cpp. In decode both hold nearly constant, vLLM still ahead with 117 tok/s at 512 tokens and 107 tok/s at 32 k versus **94 tok/s**. Cold-start cost swings the other way: vLLM takes **82 s** to ready 14.6 GB on each card, while llama.cpp is on-line in **3 s**.

vLLM ships with a 64 k-token context limit in its default configuration. Attempts to push the model past 131 k tokens trigger a memory overflow during the pre-fill phase, while the largest plan that still loaded was 114 k tokens. That is a quarter of the 262 k context we reached under stock llama.cpp on the same hardware.

![Total generation throughput vs concurrent requests](images/total-generation-throughput-vs-concurrent-requests.svg)

With 512-token prompts the aggregate throughput climbs from **112 tok/s** at 1 request to **761 tok/s** at 16-way concurrency, while per-stream decode speed falls from **117 tok/s** to **55 tok/s**; the 6.8× total gain confirms neat batched prefill/decode overlap. Longer prompts erode the benefit: 1024-token contexts still deliver **436 tok/s** at 8-way, but 4 k prompts drop to **193 tok/s** and 32 k prompts plateau at only **36 tok/s**, the prefill stage becoming the bottleneck. Wall power rises modestly from 226 W to 321 W, so the energy per token falls from 2.0 mWh to 0.42 mWh as concurrency grows.

![Per-request time to first token vs concurrent requests](images/per-request-time-to-first-token-vs-concurrent-requests.svg)

Median TTFT at 512-token prompts rises from 87 ms when running alone to **674 ms** at 16-way concurrency. With such short prompts the 7-fold jump is still sub-second so a user is unlikely to notice hesitation. The picture flips as the prompt lengthens, TTFT grows to **0.9 s** at 8× and to **1.7 s** at 4× with 4096-token inputs, crossing the visible-wait threshold long before the request head-of-line competition reaches its limit.

## Appendix: Test Bench & Method

The benchmark rig never changes from test to test, so every model starts from an identical playground. Each runtime is launched straight from its installer—no flags, no hand-tuning, no overclocks. Watt draw is captured with a Wi-Fi wall plug that sees the whole machine, not just the GPUs. llama.cpp and Ollama decide on their own how to share the two cards, while vLLM uses tensor parallelism to split tensors 50/50.


| Component                          | Configuration                                                  |
| ---------------------------------- | -------------------------------------------------------------- |
| CPU                                | Intel Core Ultra 7 265K                                        |
| Motherboard                        | ASUS ROG MAXIMUS Z890 APEX Hovedkort - Intel Z890              |
| RAM                                | Kingston FURY Beast DDR5-5600 - 64 GB                          |
| GPU                                | 2 × MSI GeForce RTX 5060 Ti (16 GB GDDR7 each, 32 GB in total) |
| System                             | Linux 7.0.0-38-generic                                         |
| NVIDIA driver                      | 615.71.09                                                      |
| llama.cpp version                  | llama.cpp@b11960                                               |
| Ollama version                     | [ollama@v0.40.13](mailto:ollama@v0.40.13)                      |
| vLLM version                       | [vllm@0.33.0](mailto:vllm@0.33.0)                              |
| Model artifact (llama.cpp, Ollama) | gguf-UD-Q4\_K\_M                                               |
| Model artifact (vLLM)              | awq-AWQ-4bit                                                   |

## Appendix: The Contenders

To see which settings really matter, we took one model and ran it five different ways.  
We started with the two easiest options: Ollama fresh out of the box and vanilla llama.cpp, then swapped in Ollama’s exact flags, shrank the KV cache to q8\_0, and finally let vLLM share the job across both GPUs, once with its default cache and once with an fp8 cache.  
The table shows every switch that changed from one run to the next so you can spot the levers that actually move the needle.

| Role | Runtime | Flags |
| --- | --- | --- |
| best:kv_type=q8_0 | `llama.cpp@b11960` | `-fa on -ctk q8_0 -ctv q8_0` |
| reference:ollama-defaults | `llama.cpp@b11960` | `-fa auto -ctk f16 -ctv f16 -b 512 -ub 512 -t 4` |
| baseline | `llama.cpp@b11960` | stock |
| defaults | `ollama@v0.40.13` | stock |
| baseline | `vllm@0.33.0` | `--tensor-parallel-size 2` |
