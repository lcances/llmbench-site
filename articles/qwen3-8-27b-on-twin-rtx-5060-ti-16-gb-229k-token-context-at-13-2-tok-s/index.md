---
title: "Qwen3.8-27B on twin RTX 5060 Ti 16 GB: 229k-token context at 13.2 tok/s"
description: "Twin RTX 5060 Ti benchmarks across llama.cpp, Ollama, and vLLM: 24.8 tok/s decode, 379 ms TTFT, 277 tok/s for 16 users, and 2.63 kWh/1M tokens."
tags: ["ai", "llm", "benchmark", "devops", "performance"]
cover: "images/cover.png"
issue: "0e02c506-9ad6-4810-b963-cbd10a591179"
date: "2026-12-02"
series: "Qwen3.8"
setup: "Double GPU"
model: "qwen3.8-27b"
---

Qwen3.8-27b posts a decode pace of **25 tokens per second** while sitting on a pair of budget RTX 5060 Ti cards, and the engine is already pushing a **230k-token** context window that tops out at 16 GB on each card—numbers that feel closer to high-end hardware than to a pair of mid-range GPUs.

We ran the same 27-billion-parameter model with three stock runtimes—llama.cpp, Ollama, and vLLM—without touching a single knob, and timed generation speed, prompt crunch, first-token latency, context limit, memory footprint, wall-socket power, and multi-user throughput.

Dense medium-size models like this one (10–27 B) are the first step where local rigs start to deliver serious general-knowledge performance.

## Straight to the Results

Every value in the table came straight from llama.cpp on our two-GPU rig; each row gets its own deep dive below.

| Metric | 512 Context | 8k Context | 32k Context | Max Context (229376) |
| --- | --- | --- | --- | --- |
| Prompt Processing (tok/s) | 985 | 1730 | 1665 | 871 |
| TTFT | 520 ms | 4.7 s | 20 s | 263 s |
| Generation (tok/s) | 24.8 | 24.1 | 22.1 | 13.2 |

Energy cost at the wall: 3.32 kWh per million tokens, about €0.83 at €0.25/kWh.

## The Verdict

Qwen3.8-27b runs happily on a pair of RTX 5060 Ti cards and is a solid choice for internal tools.  

- **519.885 ms** is the fastest first-token time we measured, delivered by llama.cpp on a short prompt.  
- Throughput gently slides from **24.783 tok/s** with 2k tokens in memory down to **13.18 tok/s** once the KV-cache fills at 229k tokens.  
- Holding the whole context at f16 precision uses **16248 MB** on the busier GPU; compressing the KV-cache to q8_0 trims that to **15256 MB**.  
- Generating with vLLM is thriftiest, needing just **2.63 kWh** per 1M tokens at the wall versus 3.42 kWh for Ollama and 3.32 kWh for llama.cpp.

## The Main Event: Generation Speed

The chart below shows how quickly the same 27-billion-parameter model starts writing and how long it writes for once text is flowing. As the prompt grows from a handful of words to thousands of tokens, watch how Ollama, a stock llama.cpp build, and llama.cpp launched with Ollama’s exact flags diverge or stay neck-and-neck. Every measurement comes from the same model file uploaded to each runner, so any difference is down to the runner, not the weights.

![Decode speed vs context size](images/decode-speed-vs-context-size.svg)

Across the four context lengths llama.cpp and Ollama decode within 0.1 tok/s of each other, a **24.78 tok/s** versus **24.69 tok/s** gap at 512 tokens that shrinks to **22.05 tok/s** versus **21.97 tok/s** at 32k. Both runtimes lose **≈2.8 tok/s** (11 %) when the KV cache grows from 512 to 32k entries, showing the same cache-induced pressure. Re-running llama.cpp with the Ollama-style flags yields **24.79 tok/s**, landing on the stock llama.cpp point and confirming that the microscopic differences come from the flag set, not from Ollama’s own code paths.

## The Prefill Phase: Reading Speed

Before a model can respond, it has to read every word you typed, and on a long prompt that “prefill” step can feel like a pause that stretches forever. The next chart shows how quickly the same setups from the previous test turn that reading job into something you can actually wait for.

![Prompt processing speed vs context size](images/prompt-processing-speed-vs-context-size.svg)

Llama.cpp climbs from **985 tok/s** at 512 tokens to a peak of 1.7 k tok/s at 8 k, then rolls off to 871 tok/s by the 229 k maximum. Ollama follows the same curvature but starts 12% lower and never quite catches up, losing ~150 tok/s across every prompt length. The graceful rise-then-fall is typical of a GPU where prefill dominates at modest sizes but eventually bottlenecks on KV-cache bandwidth and compute at depth.

## The Wait: Time to First Token

Time-to-first-token is the moment that decides whether a model feels instant or sleepy: it’s the gap between pressing return and the first word popping onto your screen. Because the GPU has to digest every token in your prompt before writing even one of its own, longer questions always take longer to answer.

![Time to first token vs context size](images/time-to-first-token-vs-context-size.svg)

Both runners track each other almost perfectly across the whole sweep: llama-cp stays within 1 % of the reference curve, ending at **19683 ms** for 32 k tokens while Ollama needs **19757 ms**, a gap of only 74 ms.  
The delta is essentially flat; it widens from 0.5 % at 512 tokens to 0.4 % at 32 k, so no extra per-token cost is introduced as prompts grow.

## Pushing Context to the Limit

We stuffed more and more pages into the model’s «working memory», doubling each time until the twin cards said “no more”. The chart below watches how fast the answers still come while the pile of text keeps growing, comparing llama.cpp’s normal memory use, a tightened-up q8_0 cache that squeezes extra room, and the handy Ollama wrapper.

![Decode speed up to the context ceiling](images/decode-speed-up-to-the-context-ceiling.svg)

Stock llama.cpp caps automatically at 229 k tokens before exhausting memory, while the q8_0-KV variant rides further to 262 k tokens – the limit of the model itself. Those extra fill-space seconds cost speed: its context prefill stretches TTFT to **347 ms**, though once running the decode drops only marginally from 13.2 to **10.8 tok/s** and stays flat, so deeper prompts just wait longer without harming per-token response. Ollama falls behind on both fronts, halving the usable context to 131 k tokens and timing out when pushed farther.

## The Memory Wall

Every graphics card owns a private slice of extremely fast memory, and every new word you feed into the model simultaneously nibbles at the pooled memory on both cards. Compressing the key-value cache is like folding the same map into a smaller hand-out: it leaves the same information available but frees precious table space so you can talk about more things before the busiest card complains “full.”

![Peak VRAM vs context size (busiest card)](images/peak-vram-vs-context-size-busiest-card.svg)

The baseline llama.cpp climbs from 8966 MB to 16248 MB as the KV cache fills the 229376-token window, arriving only **63 MB** away from the 16311 MB ceiling of the busiest card. Switching to q8_0 quantization lowers the peak to **15256 MB** at the maximal 262144-token context, adding **1055 MB** of free VRAM and allowing the run to finish. The q8_0 curve therefore grows more slowly and stops 992 MB below the hardware limit, whereas the stock build would have run out of memory only **7 k** tokens earlier.

## Energy & What It Costs

Running an LLM at home means the meter keeps turning for every word it writes. We plugged the whole workstation into a smart socket so you can see what the wall actually pays for one million tokens. The next bar chart stacks the runtimes side-by-side to show which ones sip power and which ones gulp.

![Energy per 1M generated tokens (at the wall)](images/energy-per-1m-generated-tokens-at-the-wall.svg)

Across 1M generated tokens the wall meter logged **3.32 kWh** for llama.cpp, marginally less than Ollama’s 3.41 kWh yet **0.69 kWh (≈26 %) higher** than vLLM’s efficient 2.63 kWh. The llama.cpp workload drew an average **369 W** for the full 8k-prompt run, of which the GPUs claimed 2.22 kWh, the CPU 0.24 kWh and platform overheads 0.86 kWh. Operators wishing to limit power should therefore look at host-side components first: losses and support circuitry outweigh CPU energy by a factor of three. At a typical tariff of 0.25 €/kWh the session’s electricity cost sums to about 0.83 € for every million tokens served.

## How Hard the GPU Works

The benchmark machine carries two matching graphics cards and each is factory-capped at 150 W, so their joint ceiling is 300 W. The closer a runtime sails to that ceiling, the harder the silicon is sweating, which translates into more heat, more fan noise and a fatter line on your electricity bill. The chart tracks their combined average power draw as the prompt length grows, so you can see at a glance how hard each engine is pushing the hardware.

![GPU power draw vs context size (both cards)](images/gpu-power-draw-vs-context-size-both-cards.svg)

At the 512-token starting point llama.cpp pulls **199 W**, while vLLM already reaches **225 W**, yet every runtime climbs with prompt length and by 32 k tokens llama.cpp demands the most at **314 W**, still 46 W short of the pair’s 300 W ceiling. Ollama stays the most frugal throughout, peaking at 272 W, so even the greediest runtime never nears the combined 300 W limit.

## Cold Start: From Disk to First Word

Every time an on-demand service awakens after sitting idle, the first thing it has to do is copy the full weight file from disk into both graphics cards. While that is running, the GPUs and disks light up, so startup time translates directly into energy and cost. The chart shows, for each runtime, how long it keeps you waiting before it is ready to answer that first prompt.

![Model load time, cold to ready](images/model-load-time-cold-to-ready.svg)

Cold-start latency is dominated by model loading: vLLM takes **70 s**, Ollama 8.0 s and llama.cpp only 2.4 s. Once resident, the first-token penalty is narrowest for vLLM at **379 ms**, followed by llama.cpp 520 ms and Ollama 593 ms. For on-demand traffic these figures show that a warmed model (≈0.4-0.6 s TTFT) is roughly **140×** faster than restarting vLLM from disk, proving that keeping the model live is essential for responsive serving.

## Serving Many Users at Once: vLLM

So far we’ve timed a single prompt landing on the GPU and coming straight back, but a real-world service faces dozens or hundreds of overlapping prompts. vLLM, the production-grade serving engine used for commercial deployments, keeps both GPUs busy at once by sliding new requests into the live batch the moment a previous one finishes—a trick called continuous batching—while spreading the model evenly across the two cards to share the load. Bear in mind that vLLM fetches a different, more aggressively compressed model file (awq-AWQ-INT4) than llama.cpp and Ollama used (gguf-UD-Q4_K_M), so what follows is a comparison of two complete stacks, not just two pieces of software.

vLLM clears llama.cpp in both phases: its prefill engines perform the 512 token setup at **1349 tok/s** versus llama.cpp's **985 tok/s**, trimming TTFT to **379 ms** against llama.cpp's 520 ms, and keeps the delta after the prompt reaches 32k by running at 1253 tok/s while llama.cpp sinks to 0.69 of that speed. During decode the margin widens: vLLM streams at 39.3 tok/s on short prompts and 35.8 tok/s on long ones, while llama.cpp lags at 24.8 and 22.1 tok/s respectively. The extra throughput comes at a steep operational premium—vLLM needs **69.7 s** versus 2.4 s for llama.cpp to start, and every card must **permanently dedicate 14.3 GB** of the available 15.9 GB to KV cache regardless of prompt length.

vLLM in its default mode tops out at **65 k tokens**, roughly three-and-a-half times fewer than the same two cards can give llama.cpp (229 k tokens).  
Trying to raise the limit to 128 k triggers a runtime_crash: the server refuses to start, so no measurement is taken.

![Total generation throughput vs concurrent requests](images/total-generation-throughput-vs-concurrent-requests.svg)

With a 512-token prompt the aggregate throughput leaps from **37 tok/s** at one request to **277 tok/s** at 16 concurrent streams, yet the decode speed of every individual stream still slips only from 39 tok/s to **24 tok/s**. Longer prompts keep climbing, but the multiples are smaller: 4 k prompts top out at 52 tok/s and 32 k prompts almost flat-line at **8.4 tok/s**, because the GPU is bound by the quadratic pre-fill phase. Wall power climbs only from 338 W to 358 W, so the energy per token drops from ≈ 0.30 W·h / M tokens to **0.039 W·h / M tokens** as the cards move from idle to fully utilized.

![Per-request time to first token vs concurrent requests](images/per-request-time-to-first-token-vs-concurrent-requests.svg)

At 512-token prompts the median time-to-first-token rises from **381 ms** with one client to **4.1 s** with sixteen concurrent requests, a jump that would already be noticed by an interactive user. The penalty becomes steeper as the prompt lengthens: the same 16-inflow pushes **26213 ms** for 32k-token prompts and the curve is clearly not leveling off, indicating that the prefill phase is still compute-bound even when two GPUs share the work.

## Appendix: Test Bench & Method

The hardware never changes across the whole series so results stay comparable between models. Every runtime runs exactly as it installs, with no tuning. Power is measured at the wall socket with a smart plug — the whole box, not just the GPUs. llama.cpp and Ollama decide on their own how to spread the model over the two cards, while vLLM splits it evenly across both (tensor parallelism).

| | |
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
| model artifact (llama.cpp, Ollama) | gguf-UD-Q4_K_M |
| model artifact (vLLM) | awq-AWQ-INT4 |

## Appendix: The Contenders

We wanted to know how much of Ollama’s speed comes from its C++ backend and how much comes from the extra options it quietly adds, so we ran the same model five ways: plain Ollama, plain llama.cpp, llama.cpp forced to use Ollama’s exact flags, llama.cpp with an 8-bit KV cache to squeeze in more context, and vLLM using both GPUs (once with normal cache, once with 8-bit). The table shows every switch we flipped; whenever a column says “stock,” the program was left at its own defaults.

| Role | Runtime | Flags |
| --- | --- | --- |
| best:kv_type=q8_0 | `llama.cpp@b11960` | `-fa on -ctk q8_0 -ctv q8_0` |
| reference:ollama-defaults | `llama.cpp@b11960` | `-fa auto -ctk f16 -ctv f16 -b 512 -ub 512 -t 4` |
| baseline | `llama.cpp@b11960` | stock |
| defaults | `ollama@v0.40.13` | stock |
| baseline | `vllm@0.33.0` | `--tensor-parallel-size 2` |
