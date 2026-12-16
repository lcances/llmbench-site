---
title: "Qwen3-8-27B on twin RTX 5060 Ti: 25 tok/s on one user, 277 tokens/s for 16"
description: "Qwen3-8-27B on twin RTX 5060 Ti: 25 tok/s on one user, 277 tokens/s for 16"
tags: [ai, llm, selfhosted, ollama]
cover: "images/cover.png"
issue: "ee735d8b-a7db-442d-ac75-2f2f341f1723"
published_at: "2026-12-07T16:05:00+01:00"
canonical_url: "https://bench.auralis-lab.com/qwen3-8-27b-on-twin-rtx-5060-ti-16-gb-229k-token-context-at-13-2-tok-s/"
---

Qwen3-8-27B is a 27-billion parameter dense model aimed at analysis and broad knowledge tasks. It runs on two RTX 5060 Ti cards with all 16 GB VRAM used on the busier card.

## Straight to the Results

**Verdict:** Qwen3.8-27b runs smoothly on twin RTX 5060 Ti cards, staying above 13 tokens per second even at the 229k-token limit.

- **24.78 tokens per second** on short prompts slips to **13 tokens/s** once memory hits the **229k-token** ceiling.  
- First word arrives in **520 ms** for a blip-sized prompt, but stretches to **19.7 s** when the input grows to **32k tokens**.  
- Producing 1 million tokens consumes **3.32 kWh** of power, costing roughly **€0.83**.

Below are the llama.cpp figures we logged (llama.cpp is what apt-get installs).  


| Metric                    | 512-token prompt | 32k-token prompt | Full context (229376 tokens) |
| ------------------------- | ---------------- | ---------------- | ---------------------------- |
| Prompt Processing (tok/s) | 985              | 1665             | 871                          |
| TTFT                      | 520 ms           | 19.7 s           | 263 s                        |
| Generation (tok/s)        | 24.8             | 22.1             | 13.2                         |

## Which Program Should You Run It With?

We ran the same model on the three free tools people grab at home: llama.cpp, Ollama, and vLLM, each left in the state they install. The numbers below come from a two-GPU desktop; memory is the busier card, power is the whole box.

| | llama.cpp | Ollama | vLLM |
| --- | --- | --- | --- |
| Writing speed, short prompt (tok/s) | **25** | **25** | **39** |
| Wait for first word, short prompt | 520 ms | 593 ms | **379 ms** |
| Wait for first word, 32k prompt | **19.7 s** | **19.8 s** | **26.1 s** |
| Longest context (tokens) | **229k** | 131k | 66k |
| Start-up time | **2.4 s** | 8.0 s | **70 s** |
| Electricity (kWh per 1M tokens) | 3.32 | 3.41 | **2.63** |

vLLM wins on raw writing speed and power bill, but it pays for it with a 70-second start-up, the smallest usable context, and relies on a compressed AWQ-INT4 build; llama.cpp boots in 2 s and keeps the full 229k-token window, while Ollama sits in the middle with the simplest out-of-box install for a single user.

## Writing Speed as the Conversation Grows

![Writing speed vs context size](images/writing-speed-vs-context-size.png)

llama.cpp keeps **25 tokens/s** at 512 tokens and only slips to **13 tokens/s** when the prompt swells to 229k; Ollama behaves almost the same, while vLLM starts sharper at **39 tokens/s** but still lands north of **32 tokens/s** at its 65k limit, so the gap between the three stays small until the very top context where llama.cpp is alone because the others cannot fit 229k. First word needs **4.4 min** when every slot is full. The busiest card is packed with **16 GB** of the 16 GB total.

## When Many People Use It at Once

![Total tokens per second vs simultaneous users (256 written each)](images/total-tokens-per-second-vs-simultaneous-users-256-written-each.png)

| context size (min / median / max) | 512 | 1024 | 4096 |
| --- | --- | --- | --- |
| Users tested | 1–16 | 1–8 | 1–4 |
| TTFT (ms) | 381 / 1526 / 4108 | 748 / 2063 / 4484 | 3015 / 4523 / 9013 |
| Total output (t/s) | 37 / 118 / 277 | 35 / 81 / 149 | 27 / 39 / 53 |
| Per-user output (t/s) | 24 / 36 / 39 | 28 / 35 / 39 | 25 / 31 / 39 |

A home PC with two graphics cards can now juggle sixteen friends at once.  
When they all ask a short 512-token question and want a 256-token reply, the box spits out **277 tokens per second** in total, up from 37 for a lone user.  
No one notices a perfect line: the first buddy sees the first word in **4.1 s**, the last in **6.0 s**, and after that each reader gets about **24 tokens per second**.  
Stretch the prompt to 4k tokens and the same sixteen users still finish, but total pace drops to 53 tokens per second and the slowest wait stretches to 12 s.

## The Test Bench

The test machine never gets a single upgrade during the whole series, so every speed, power and memory result lines up side by side.  
You only see the model change, never the box it runs on.

| Hardware / Software | Details |
|---------------------|---------|
| CPU | Intel Core Ultra 7 265K |
| Motherboard | ASUS ROG MAXIMUS Z890 APEX Hovedkort - Intel Z890 |
| RAM | Kingston FURY Beast DDR5-5600 - 64 GB |
| GPU | 2 × MSI GeForce RTX 5060 Ti (16 GB GDDR7 each, 32 GB in total) |
| System | Linux 7.0.0-38-generic |
| llama.cpp version | llama.cpp@b11960 |
| ollama version | ollama@v0.40.13 |
| vllm version | vllm@0.33.0 |
| Model compression (llama.cpp) | gguf-UD-Q4_K_M |
| Model compression (Ollama) | gguf-UD-Q4_K_M |
| Model compression (vLLM) | awq-AWQ-INT4 |

llama.cpp and Ollama stay stock, picking their own split across the cards, while vLLM cuts the load exactly in half.  
Only the first two share the same file; vLLM uses a different pack, so its scores sit a notch apart from the others.

## Conclusion

With two RTX 5060 Ti cards the 27 B model stays usable: the first token lands in **0.52 s** for short questions and the slowest long draft still arrives within **263 s**. Sustained writing runs at **24.8 tok/s** for one person and **17.3 tok/s per user** when 16 people share the machine, while the rig burns **3.3 kWh** for every million tokens. Pick llama.cpp for solo use and vLLM for sharing.

## Further reading

**Every number, chart and caveat:** [the complete analysis](https://bench.auralis-lab.com/qwen3-8-27b-on-twin-rtx-5060-ti-16-gb-229k-token-context-at-13-2-tok-s/).
