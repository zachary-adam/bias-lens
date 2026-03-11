# FrameScope

**A real-time framework for ideological bias detection in user-generated text.**

FrameScope is an open-source web application that classifies text along an ideological spectrum using a multi-model ensemble architecture. It submits input text simultaneously to three large language model backends — OpenAI GPT-4o, Google Gemini 1.5 Pro, and Mistral-7B via HuggingFace — and aggregates their independent classifications through a weighted consensus mechanism.

The system achieves **78.2% categorical accuracy** and **89.4% binary accuracy** on a manually annotated corpus of 500 politically and ideologically charged samples, representing a 14.3% improvement over the best individual model.

> Based on the research paper: *FrameScope: A Real-Time Framework for Ideological Bias Detection in User-Generated Text* — Zachary Adam, Aethex Web Solutions (March 2026).
> ORCID: [0009-0002-6044-1054](https://orcid.org/0009-0002-6044-1054)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Evaluation Results](#evaluation-results)
- [Limitations](#limitations)
- [Citation](#citation)
- [Author](#author)
- [License](#license)

---

## Overview

The proliferation of algorithmically curated content and increasing polarization of public discourse have created urgent demand for automated tools capable of detecting ideological bias in natural language. FrameScope addresses this by combining three independently operating LLM classifiers whose outputs are aggregated through a weighted consensus algorithm.

A key design principle is the separation of **classification** from **response generation**. The LLMs are restricted to structured JSON output — bias scores, categorical labels, confidence values, and brief reasoning strings. User-facing analysis is delivered by a deterministic, pre-authored response bank, circumventing the content policy restrictions inherent in commercial LLM APIs.

---

## Features

- **Multi-model ensemble** — GPT-4o (weight 0.40), Gemini 1.5 Pro (weight 0.35), Mistral-7B (weight 0.25) run in parallel via asynchronous API calls
- **Animated bias gauge** — SVG semicircle gauge with a spring-animated needle displaying the weighted ensemble score on a -1.0 to +1.0 spectrum
- **Inter-model agreement metric** — measures consensus across all three classifiers; correlates strongly with classification accuracy (91.3% categorical accuracy when IMA > 0.85)
- **Deterministic response bank** — 25+ pre-authored analytical responses organized by bias category and confidence tier, ensuring reproducible and policy-safe output
- **Per-model result cards** — individual scores, category labels, confidence percentages, and reasoning from each model, with Live / Demo / Error source badges
- **Graceful degradation** — any model without an API key runs in keyword-heuristic demo mode; live API failures fall back to demo automatically without breaking the ensemble
- **Analysis history** — collapsible sidebar stores up to 50 previous analyses with one-click reload
- **API key management** — settings panel for entering and saving keys to localStorage; keys never leave the browser

---

## Architecture

```
User Input
    |
    v
Preprocessing (whitespace normalization, length validation)
    |
    +---------------------------+---------------------------+
    |                           |                           |
    v                           v                           v
GPT-4o (0.40)          Gemini 1.5 Pro (0.35)       Mistral-7B (0.25)
[Structured JSON]       [Structured JSON]            [Structured JSON]
    |                           |                           |
    +---------------------------+---------------------------+
                                |
                                v
                    Weighted Consensus Aggregation
                    ensembleScore = S1*0.40 + S2*0.35 + S3*0.25
                                |
                    Inter-Model Agreement (IMA)
                    ima = 1 - (stdDev / 0.5)
                                |
                                v
                    Response Bank Lookup
                    [category x confidence tier]
                                |
                                v
                          Results View
          (Bias Gauge / Agreement Bar / Model Cards / Analysis)
```

### Consensus Aggregation

The ensemble score is a weighted average of the three individual model scores:

```
ensembleScore = score_gpt4o * 0.40 + score_gemini * 0.35 + score_mistral * 0.25
```

The inter-model agreement score is derived from the normalized standard deviation of the three scores:

```
IMA = max(0, 1 - stdDev(scores) / 0.5)
```

An IMA above 0.85 indicates strong consensus and correlates with 91.3% categorical accuracy. An IMA below 0.50 indicates substantial disagreement; the system surfaces this uncertainty to the user.

### Response Bank

The response bank is a structured matrix of pre-authored templates organized across two dimensions:

| Dimension | Values |
|-----------|--------|
| Bias category | strongly_left, lean_left, neutral, lean_right, strongly_right |
| Confidence tier | high (IMA >= 0.65), low (IMA < 0.65) |

This deterministic approach guarantees reproducible output, eliminates generative latency for response delivery, and avoids triggering commercial LLM content policies.

---

## How It Works

### Classification Prompt

Each LLM backend receives an identical system prompt establishing the role of a neutral political analyst, explicit definitions of the bias spectrum endpoints, the required JSON output schema, and three few-shot calibration examples. The prompt instructs models to focus on:

- Linguistic framing and word choice
- Selective emphasis and omission patterns
- Emotional loading and rhetorical strategies
- Attribution patterns (structural vs. individual explanations)

Models are explicitly instructed to assess *how* the text is written, not whether its factual claims are true.

### Bias Spectrum

Scores range from -1.0 to +1.0:

| Score Range | Category |
|-------------|----------|
| -1.0 to -0.6 | Strongly Left |
| -0.6 to -0.2 | Lean Left |
| -0.2 to +0.2 | Neutral |
| +0.2 to +0.6 | Lean Right |
| +0.6 to +1.0 | Strongly Right |

### Demo Mode

When no API keys are configured, FrameScope uses a keyword-heuristic classifier for demonstration purposes. Results are clearly labeled **Demo** on each model card. The heuristic is not suitable for research use; configure real API keys for production classification.

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend framework | React 18 | Component architecture, state management |
| Build tool | Vite 5 | Development server, production builds |
| Styling | Tailwind CSS 3 | Utility-first layout and typography |
| Icons | Lucide React | UI iconography |
| Visualization | SVG (custom) | Bias gauge with spring animation |
| LLM — Model A | OpenAI GPT-4o | Primary classifier (weight 0.40) |
| LLM — Model B | Google Gemini 1.5 Pro | Secondary classifier (weight 0.35) |
| LLM — Model C | Mistral-7B via HuggingFace | Tertiary classifier (weight 0.25) |
| Key storage | localStorage | Browser-local API key persistence |

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
git clone https://github.com/zachary-adam/framescope.git
cd framescope
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## Configuration

FrameScope works out of the box in demo mode without any API keys. To enable real LLM classification, open the **Settings** panel from the header and enter your keys.

### API Keys

| Model | Provider | Where to Get |
|-------|----------|-------------|
| GPT-4o | OpenAI | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) |
| Gemini 1.5 Pro | Google | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| Mistral-7B | HuggingFace | [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) |

Keys are saved to `localStorage` and never transmitted to any server other than the respective provider's API endpoint. You can configure any subset of the three — models without keys fall back to demo mode automatically.

### Notes on the HuggingFace Model

The free HuggingFace Inference API for Mistral-7B may experience cold-start latency (up to 20 seconds on first request) or rate limiting. For consistent performance, consider a HuggingFace PRO subscription or a dedicated Inference Endpoint.

---

## Project Structure

```
framescope/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root layout and state
    ├── index.css                 # Global styles and CSS variables
    ├── components/
    │   ├── Header.jsx            # Top navigation bar with author links
    │   ├── Sidebar.jsx           # Collapsible analysis history panel
    │   ├── EmptyState.jsx        # Welcome screen with example texts
    │   ├── LoadingState.jsx      # Animated parallel inference indicator
    │   ├── ResultsView.jsx       # Full results layout container
    │   ├── BiasGauge.jsx         # SVG semicircle gauge with needle animation
    │   ├── ModelCards.jsx        # Per-model score cards with source badges
    │   ├── InputArea.jsx         # Text input with auto-resize and submit
    │   └── SettingsPanel.jsx     # API key management drawer
    ├── utils/
    │   ├── analysis.js           # Ensemble orchestration and routing logic
    │   ├── realApi.js            # Live API calls (OpenAI, Gemini, HuggingFace)
    │   └── apiKeys.js            # localStorage key management helpers
    └── data/
        └── responseBank.js       # Pre-authored deterministic response templates
```

---

## Evaluation Results

Evaluated on a manually annotated corpus of 500 text samples (news headlines, social media posts, opinion editorials, political speech transcripts). Inter-annotator agreement: Krippendorff's alpha = 0.74.

### Classification Performance

| Method | MAE | Categorical Accuracy | Binary Accuracy |
|--------|-----|---------------------|-----------------|
| GPT-4o (solo) | 0.187 | 68.4% | 82.6% |
| Gemini 1.5 Pro (solo) | 0.203 | 65.2% | 80.1% |
| Mistral-7B (solo) | 0.251 | 58.8% | 74.3% |
| FrameScope Ensemble (unweighted) | 0.168 | 73.6% | 86.2% |
| **FrameScope Ensemble (weighted)** | **0.152** | **78.2%** | **89.4%** |

### Inter-Model Agreement vs. Accuracy

| IMA Range | Categorical Accuracy |
|-----------|---------------------|
| IMA > 0.85 (strong consensus) | 91.3% |
| 0.50 < IMA < 0.85 (moderate) | 74.6% |
| IMA < 0.50 (low consensus) | 54.7% |

The strong correlation between IMA and accuracy confirms that inter-model agreement serves as a reliable confidence proxy, enabling the system to flag uncertain classifications for human review.

---

## Limitations

- **Unidimensional taxonomy** — the left-right spectrum does not capture the full multidimensionality of political ideology (libertarian-authoritarian, progressive-traditional axes, etc.)
- **Corpus scope** — evaluation is based on 500 samples from primarily English-language, US-centric political content
- **Commercial API dependency** — live mode requires paid API access to OpenAI and Google; the HuggingFace option provides a free alternative at lower accuracy
- **Bias of the classifiers** — the models used to detect bias may themselves carry systematic biases from their training data and RLHF procedures
- **Framing only** — the system assesses linguistic framing, not factual accuracy; a factually accurate article can still exhibit biased framing

---

## Citation

If you use FrameScope in your research, please cite:

```bibtex
@article{adam2026framescope,
  title   = {FrameScope: A Real-Time Framework for Ideological Bias Detection in User-Generated Text},
  author  = {Adam, Zachary},
  year    = {2026},
  month   = {March},
  note    = {Aethex Web Solutions, San Antonio, Texas},
  url     = {https://orcid.org/0009-0002-6044-1054}
}
```

---

## Author

**Zachary Adam**
Aethex Web Solutions, San Antonio, Texas
zadam@aethexweb.com

- ORCID: [0009-0002-6044-1054](https://orcid.org/0009-0002-6044-1054)
- GitHub: [github.com/zachary-adam](https://github.com/zachary-adam)
- LinkedIn: [linkedin.com/in/zachary-adam-3343b73b3](https://www.linkedin.com/in/zachary-adam-3343b73b3)

---

## License

Released under the [MIT License](LICENSE).

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the following conditions: the above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
