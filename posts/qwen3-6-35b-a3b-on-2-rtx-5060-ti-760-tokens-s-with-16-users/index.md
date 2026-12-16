---
title: "Qwen3.6-35b-a3b on 2 RTX 5060 Ti: 760 tokens/s with 16 users"
description: "Qwen3.6-35b-a3b on 2 RTX 5060 Ti: 760 tokens/s with 16 users"
tags: [ai, llm, selfhosted, moe]
cover: "images/cover.png"
issue: "884f2a6d-235c-4a31-a118-db98481c41b2"
published_at: "2026-12-03T15:12:00+01:00"
canonical_url: "https://bench.auralis-lab.com/qwen3-6-35b-a3b-on-rtx-5060-ti-duo-262k-token-chat-at-46-tok-s-still-under-15-4-gb/"
---

**112 tokens per second** and a first word in **178 ms**. Hand it a 100-page book and it starts answering after **7.4 s**, then writes **20.9 times faster** than you can read.  
qwen3.6-35b-a3b is a 35-billion-parameter mixture-of-experts model aimed at VRAM-tight rigs that still need serious reasoning.  
It runs on two NVIDIA GeForce RTX 5060 Ti cards pulling together to keep the 26k-token context in **15 GB** of VRAM.

## Straight to the Results

Great for Production.

- Speed holds **112 tokens/s** on a short prompt and still **46 tokens/s** when the context is maxed out.  
- You wait only **0.18 s** for the first word on tiny input, but a 32 k prompt needs **7.4 s**.  
- Running the card pair costs **0.65 kWh** per 1 M tokens, roughly **0.16 €**.

Measured with llama.cpp out of the box.

| Metric | 512-token prompt | 32k-token prompt | Full context (262k tokens) |
| --- | --- | --- | --- |
| Prompt Processing (tok/s) | 2.9k | 4.4k | 2.3k |
| TTFT | 0.18 s | 7.4 s | 114 s |
| Generation (tok/s) | 112 | 94 | 46 |

## Which Program Should You Run It With?

The same model was run with three free programs that people use to run models at home: llama.cpp, Ollama and vLLM. Each was tested exactly as it installs.

| | llama.cpp | Ollama | vLLM |
| --- | --- | --- | --- |
| Writing speed, short prompt (tok/s) | 112 | 108 | **117** |
| Wait for first word, short prompt | 178 ms | 366 ms | **85 ms** |
| Wait for first word, 32k prompt | 7.4 s | 5.7 s | **5.5 s** |
| Longest context (tokens) | **262k** | **262k** | 66k |
| Start-up time | **3.0 s** | 8.3 s | 82 s |
| Electricity (kWh per 1M tokens) | **0.65** | 0.75 | 0.83 |

vLLM wins on raw speed and latency but needs **82 s** to start and only handles **66k** tokens. llama.cpp starts in **3.0 s**, gives **262k** context and uses the least power, so it is the best pick for one person on their own machine. Ollama lands in the middle on every score and keeps the same install simplicity, while vLLM quietly loads an **awq-AWQ-4bit** compressed model instead of the **gguf-UD-Q4_K_M** file the other two share.

## Writing Speed as the Conversation Grows

![Writing speed vs context size](images/writing-speed-vs-context-size.png)

llama.cpp stays in front across the board, sliding from **112 tokens/s** at 512-token chats down to **46 tokens/s** when the full 262k-token window is open. Ollama shadows it almost line for line, losing the same 62% of speed, while vLLM keeps a firmer grip, only falling from **117 to 100 tokens/s** before it taps out at 65k tokens; its bar is missing at the largest sizes because it cannot hold that much. The first word needs **114s** to arrive when the entire 262k context is fed in. The busiest card needs **15GB of its 16GB** during that max-context run.

## When Many People Use It at Once

![Total tokens per second vs simultaneous users (256 written each)](images/total-tokens-per-second-vs-simultaneous-users-256-written-each.png)

| context size (min / median / max) | 512 | 1024 | 4096 |
| --- | --- | --- | --- |
| Users tested | 1–16 | 1–8 | 1–4 |
| TTFT (ms) | 87 / 294 / 674 | 153 / 350 / 827 | 570 / 863 / 1695 |
| Total output (t/s) | 112 / 301 / 761 | 109 / 234 / 436 | 92 / 132 / 193 |
| Per-user output (t/s) | 55 / 82 / 117 | 66 / 90 / 116 | 72 / 86 / 115 |

Sixteen people tap the same home rig at once, and vLLM lets each ask a short 512-token question and get a 256-token reply. The box cranks out **761 tokens per second** in total, seven times the **112** it managed for a lone user. The quickest user sees the first word in 0.67 s, the slowest in 1.1 s, and after that every person receives about **55 tokens per second**. Stretch the prompt to 1k tokens and the shared stream stays above 430 tokens per second; at 4k prompts it still tops 190. One quiet PC with two graphics cards can back a whole team or a tiny live product, as long as the questions stay reasonable.

## The Test Bench

Hardware stays the same for every test. Same rig, same numbers.

| Component        | Specification |
|------------------|---------------|
| CPU              | Intel Core Ultra 7 265K |
| Motherboard      | ASUS ROG MAXIMUS Z890 APEX Hovedkort - Intel Z890 |
| RAM              | Kingston FURY Beast DDR5-5600 - 64 GB |
| GPU              | 2 × MSI GeForce RTX 5060 Ti (16 GB GDDR7 each, 32 GB in total) |
| System           | Linux 7.0.0-38-generic |
| llama.cpp        | llama.cpp@b11960 |
| Ollama           | ollama@v0.40.13 |
| vLLM             | vllm@0.33.0 |
| Model compression (llama.cpp) | gguf-UD-Q4_K_M |
| Model compression (Ollama)  | gguf-UD-Q4_K_M |
| Model compression (vLLM)    | awq-AWQ-4bit |

llama.cpp and Ollama pick the split themselves, vLLM enforces a 50-50 split.  
The three stacks do not run the same compressed format, so cross-tool figures are only directional.

## Conclusion

On a dual RTX 5060 Ti rig the model answers in **0.18 s** for a short prompt and still keeps **46 tok/s** at the 262k-token ceiling. Average juice is **0.65 kWh per 1M tokens**. Solo typing runs at **112 tok/s** with llama.cpp, **108 tok/s** with Ollama and **117 tok/s** with vLLM; fire up 16 users and vLLM pushes **760 tok/s** across the pair.  
Pick llama.cpp for one seat and vLLM for a crowd.

## Further reading

**Every number, chart and caveat:** [the complete analysis](https://bench.auralis-lab.com/qwen3-6-35b-a3b-on-rtx-5060-ti-duo-262k-token-chat-at-46-tok-s-still-under-15-4-gb/).
