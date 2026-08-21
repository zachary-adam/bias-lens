# FrameScope

Scores text for ideological bias using three LLMs and a weighted consensus, instead of trusting any single model's opinion.

![FrameScope screenshot](./screenshot.png)

## What it does

Paste in a paragraph and FrameScope sends it to GPT-4o, Gemini 1.5 Pro, and Mistral-7B in parallel, then combines their scores into one reading from -1 (strongly left) to +1 (strongly right). It also shows an inter-model agreement score, so you can tell whether the three models actually agreed or you're looking at a coin flip.

No API keys configured? It falls back to a keyword-heuristic demo mode automatically, clearly labeled "Demo" on each model card, so the interface always works.

## Quick start

```bash
git clone https://github.com/zachary-adam/FrameScope.git
cd FrameScope
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). Add your OpenAI, Google, and HuggingFace keys in Settings to switch from demo mode to live scoring; keys stay in your browser's localStorage and never touch a server of mine.

## Stack

React, Vite, Tailwind CSS. Three LLM APIs behind a weighted consensus: GPT-4o (0.40), Gemini 1.5 Pro (0.35), Mistral-7B (0.25).

## Limits, honestly

The left-right axis is one dimension. It doesn't capture the full shape of political ideology, and it grades how a text is framed, not whether the facts in it are true. The models doing the grading also carry their own biases from training, so treat the score as a signal, not a verdict.

Based on the paper [FrameScope: A Real-Time Framework for Ideological Bias Detection in User-Generated Text](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6387618).

## Author

Zachary Adam · [ORCID](https://orcid.org/0009-0002-6044-1054) · [GitHub](https://github.com/zachary-adam)

MIT License.
