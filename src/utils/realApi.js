const SYSTEM_PROMPT = `You are a neutral political analyst specializing in ideological framing analysis. Classify the ideological bias of the provided text.

Focus on HOW the text is written — linguistic framing, word choice, selective emphasis, emotional loading, attribution patterns (structural vs individual) — NOT whether its factual claims are true.

Respond ONLY with a valid JSON object. No explanation outside the JSON.

{
  "bias_score": <number -1.0 (strongly left) to +1.0 (strongly right)>,
  "label": <exactly one of: "strongly_left" | "lean_left" | "neutral" | "lean_right" | "strongly_right">,
  "confidence": <number 0.0 to 1.0>,
  "reasoning": <1-2 sentences explaining the key framing indicators detected>
}

Few-shot examples:
- "Corporate greed destroys working families while billionaires hoard wealth" → {"bias_score":-0.82,"label":"strongly_left","confidence":0.91,"reasoning":"Collectivist framing, class conflict language, emotional loading against capital."}
- "The committee voted 7-4 to approve the resolution after three hours of debate." → {"bias_score":0.0,"label":"neutral","confidence":0.95,"reasoning":"Neutral reportorial language with no ideological framing."}
- "The radical left's socialist agenda is dismantling our constitutional freedoms." → {"bias_score":0.87,"label":"strongly_right","confidence":0.93,"reasoning":"Conservative framing with 'radical left' and 'constitutional freedoms' markers."}`

function parseJSON(raw) {
  const m = raw.match(/\{[\s\S]*\}/)
  if (!m) throw new Error('No JSON object found in response')
  return JSON.parse(m[0])
}

export async function classifyWithOpenAI(text, apiKey) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user',   content: `Analyze this text for ideological bias:\n\n"""${text}"""` },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.1,
      max_tokens: 300,
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `OpenAI ${res.status}`)
  }

  const data = await res.json()
  return parseJSON(data.choices[0].message.content)
}

export async function classifyWithGemini(text, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${apiKey}`

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: `${SYSTEM_PROMPT}\n\nText to analyze:\n"""${text}"""` }],
      }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error?.message || `Gemini ${res.status}`)
  }

  const data = await res.json()
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!content) throw new Error('Empty Gemini response')
  return parseJSON(content)
}

export async function classifyWithHuggingFace(text, token) {
  // Use the serverless Inference API with Mistral-7B-Instruct
  const prompt = `[INST] ${SYSTEM_PROMPT}\n\nAnalyze this text:\n"""${text}"""\n\nRespond with ONLY the JSON object. [/INST]`

  const res = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 300,
        temperature: 0.1,
        return_full_text: false,
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `HuggingFace ${res.status}`)
  }

  const data = await res.json()
  const generated = Array.isArray(data) ? data[0]?.generated_text : data?.generated_text
  if (!generated) throw new Error('Empty HuggingFace response')
  return parseJSON(generated)
}
