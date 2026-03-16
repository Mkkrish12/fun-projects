# GEO Report — Executive Visualizations Specification

Data visualization design for a Generative Engine Optimization (GEO) report analyzing SMB lending startups. All charts are executive-ready and focused on strategic insights.

---

## 1. AI Visibility Score Gauge

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Semi-circular or full circular gauge (speedometer style) |
| **Primary metric** | Single value 0–100 (percentage) |
| **Axes / labels** | Arc scale 0–100; center label: “AI Visibility Score” or “SoM %”; optional band colors: 0–33 (low), 34–66 (medium), 67–100 (high) |

**Data structure:**
```ts
{ value: number }  // 0–100
```

**Example values:** `72` (needle at 72%; band “medium–high”)

**CEO interpretation:** “Our brand appears in 72% of the AI answers we tested. The higher this number, the more often we show up when users ask lending-related questions.”

**Strategic insight:** One number that answers “How visible are we in AI?” — sets context for all other charts.

---

## 2. AI Share of Voice Bar Chart

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Horizontal bar chart (sorted by value, descending) |
| **Axes** | Y: company/brand name. X: share of voice (%) or raw mention count. |
| **Labels** | Y-axis: “Brand”; X-axis: “Share of voice (%)” or “Mentions”; title: “AI Share of Voice” |

**Data structure:**
```ts
Array<{ name: string; value: number; isBrand?: boolean }>
// value = share of voice % or mention count; isBrand = highlight own brand
```

**Example values:**
```json
[
  { "name": "OnDeck", "value": 24, "isBrand": false },
  { "name": "Bluevine", "value": 22, "isBrand": true },
  { "name": "Fundbox", "value": 18, "isBrand": false },
  { "name": "Kabbage", "value": 14, "isBrand": false }
]
```

**CEO interpretation:** “We hold 22% of all brand mentions in the answers we sampled. This shows our share relative to competitors in the same AI answers.”

**Strategic insight:** Answers “Who is winning in AI answers?” — compare own bar to top competitors and identify share gaps.

---

## 3. Prompt Coverage Heatmap

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Heatmap (grid) |
| **Axes** | Rows: prompts (e.g. “best SMB lenders”, “fintech lending platforms”). Columns: AI models (e.g. Tavily, Groq). |
| **Cell value** | Binary (mentioned / not) or color intensity (e.g. green = mentioned, grey = not). Optional: 3+ levels (not mentioned / mentioned late / mentioned first). |
| **Labels** | Row: “Prompt”; Column: “Model”; Legend: “Brand mentioned” vs “Not mentioned” |

**Data structure:**
```ts
Array<{
  prompt: string;
  promptId?: string;
  cells: Array<{ model: string; mentioned: boolean; position?: number }>;
}>
```

**Example values:**
```json
[
  { "prompt": "best SMB lenders", "cells": [{ "model": "tavily", "mentioned": true }, { "model": "groq", "mentioned": true }] },
  { "prompt": "fintech lending platforms", "cells": [{ "model": "tavily", "mentioned": false }, { "model": "groq", "mentioned": true }] }
]
```

**CEO interpretation:** “Green = we show up for that prompt on that model. Gaps (grey) show where we’re missing and where to improve content or signals.”

**Strategic insight:** Shows “Where are we visible?” by intent and by model — prioritizes which prompts and which AI systems to focus on.

---

## 4. AI Ranking Distribution Histogram

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Histogram or bar chart (discrete bins) |
| **Axes** | X: “Rank position when mentioned” (1, 2, 3, 4, 5+). Y: “Frequency” or “Number of mentions”. |
| **Labels** | X: “Position in answer (1 = first mentioned)”; Y: “Count”; title: “AI Ranking Distribution” |

**Data structure:**
```ts
Array<{ position: number; count: number }>
// position = 1-based rank; count = how many times brand appeared at that position
```

**Example values:**
```json
[
  { "position": 1, "count": 28 },
  { "position": 2, "count": 18 },
  { "position": 3, "count": 12 },
  { "position": 4, "count": 8 },
  { "position": 5, "count": 6 }
]
```

**CEO interpretation:** “When we are mentioned, we’re most often cited first (28 times). More mass in position 1–2 means we’re top of mind in AI answers.”

**Strategic insight:** Distinguishes “we’re mentioned” from “we’re mentioned first” — supports prominence and messaging strategy.

---

## 5. Competitor GEO Positioning Matrix

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | 2×2 or quadrant matrix (scatter or bubble) |
| **Axes** | X: “Visibility” (e.g. AI Visibility Score or mention count). Y: “Prompt coverage” (%), or “Share of voice”, or “Average rank”. Alternative: X = volume, Y = prominence. |
| **Points** | One per brand; bubble size optional (e.g. citation authority or market size). Own brand highlighted. |
| **Labels** | X: “AI Visibility”; Y: “Prompt coverage (%)”; quadrants: e.g. “Leaders”, “Niche”, “Emerging”, “Lagging” |

**Data structure:**
```ts
Array<{
  name: string;
  visibilityScore: number;   // or mention count
  promptCoverage: number;   // 0–100
  isBrand?: boolean;
  size?: number;           // optional bubble size
}>
```

**Example values:**
```json
[
  { "name": "OnDeck", "visibilityScore": 78, "promptCoverage": 88, "isBrand": false },
  { "name": "Bluevine", "visibilityScore": 72, "promptCoverage": 80, "isBrand": true },
  { "name": "Fundbox", "visibilityScore": 55, "promptCoverage": 62, "isBrand": false }
]
```

**CEO interpretation:** “We sit in the ‘Leaders’ quadrant. Competitors above or to the right have higher visibility or coverage — they’re the ones to learn from or outpace.”

**Strategic insight:** Positions the brand vs competitors on two dimensions at once — clarifies who the real GEO leaders are and where the brand stands.

---

## 6. AI Citation Source Pie Chart

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Pie or donut chart |
| **Segments** | One slice per source type or top N domains (e.g. “Wikipedia”, “Company site”, “News”, “Industry”, “Other”). |
| **Labels** | Segment label + percentage or count; title: “Where AI citations come from (when we’re mentioned)” |

**Data structure:**
```ts
Array<{ name: string; value: number }>
// name = source type or domain; value = count or %
```

**Example values:**
```json
[
  { "name": "Company website", "value": 35 },
  { "name": "Wikipedia", "value": 22 },
  { "name": "News / press", "value": 20 },
  { "name": "Industry directories", "value": 15 },
  { "name": "Other", "value": 8 }
]
```

**CEO interpretation:** “When we’re cited, 35% of links point to our site; 22% to Wikipedia. More Wikipedia and trusted news can strengthen our presence.”

**Strategic insight:** Shows which sources back AI answers — informs content and link-building (e.g. Wikipedia, press, directories).

---

## 7. Content Authority Radar Chart

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Radar (spider) chart |
| **Axes** | 5–6 dimensions, one axis each, e.g.: “Wikipedia presence”, “Press coverage”, “Structured data”, “Domain authority”, “Citation frequency”, “Rank prominence”. Scales 0–100 per axis. |
| **Series** | One polygon per brand (own brand + 1–3 competitors). |
| **Labels** | Axis labels = dimension names; legend = brand names |

**Data structure:**
```ts
{
  dimensions: string[];
  series: Array<{ name: string; values: number[]; isBrand?: boolean }>;
}
// values length = dimensions length
```

**Example values:**
```json
{
  "dimensions": ["Wikipedia", "Press", "Structured data", "Domain authority", "Citations", "Rank"],
  "series": [
    { "name": "Bluevine", "values": [40, 70, 65, 72, 68, 75], "isBrand": true },
    { "name": "OnDeck", "values": [85, 80, 70, 78, 72, 70], "isBrand": false }
  ]
}
```

**CEO interpretation:** “Our radar vs OnDeck shows we’re strong on rank and citations but weaker on Wikipedia. Closing the Wikipedia gap could lift overall visibility.”

**Strategic insight:** Multi-dimensional comparison on factors that drive GEO — highlights specific levers (e.g. Wikipedia, schema, authority).

---

## 8. GEO Opportunity Funnel

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Funnel or horizontal stacked bar (stages left to right) |
| **Stages** | E.g. “Prompts tested” → “Prompts where we appear” → “Prompts where we rank top 3” → “Prompts where we’re #1”. |
| **Axes** | X: count or percentage; Y or segment: stage name. |
| **Labels** | Each stage: name + count; title: “GEO Opportunity Funnel” |

**Data structure:**
```ts
Array<{ stage: string; count: number; percentage?: number }>
```

**Example values:**
```json
[
  { "stage": "Prompts tested", "count": 50, "percentage": 100 },
  { "stage": "Brand mentioned", "count": 36, "percentage": 72 },
  { "stage": "Top 3 position", "count": 28, "percentage": 56 },
  { "stage": "Ranked #1", "count": 18, "percentage": 36 }
]
```

**CEO interpretation:** “We go from 50 prompts to 18 where we’re first. The biggest drop is from ‘mentioned’ to ‘top 3’ — improving rank in those answers is the main opportunity.”

**Strategic insight:** Shows conversion from “tested” to “mentioned” to “top rank” — identifies which stage to improve for maximum impact.

---

## 9. Competitor Mention Frequency Chart

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Bar chart (vertical or horizontal) or line over time if data is time-series. |
| **Axes** | X: competitor/brand name. Y: “Mention count” or “Mentions”. Optional: group by prompt category. |
| **Labels** | X: “Competitor”; Y: “Mentions”; title: “Competitor mention frequency”; own brand highlighted. |

**Data structure:**
```ts
Array<{ name: string; count: number; isBrand?: boolean }>
```

**Example values:**
```json
[
  { "name": "OnDeck", "count": 42, "isBrand": false },
  { "name": "Bluevine", "count": 38, "isBrand": true },
  { "name": "Fundbox", "count": 31, "isBrand": false },
  { "name": "Kabbage", "count": 24, "isBrand": false }
]
```

**CEO interpretation:** “We’re second in raw mention count. OnDeck leads by a small margin — a focused content and citation push could close the gap.”

**Strategic insight:** Complements Share of Voice with raw volume — shows who appears most often and by how much.

---

## 10. Prompt Intent Distribution Chart

| Attribute | Specification |
|-----------|----------------|
| **Chart type** | Bar chart or treemap by category; or pie/donut by intent. |
| **Axes** | X: intent category (e.g. “Best / top lists”, “Alternatives / comparison”, “Product-specific”, “Speed / process”, “Startup / segment”). Y: count of prompts or % of prompts. |
| **Labels** | X: “Prompt intent”; Y: “Number of prompts” or “Share (%)”; title: “Prompt intent distribution” |

**Data structure:**
```ts
Array<{ intent: string; count: number; percentage?: number }>
// optional: prompts per intent where brand mentioned
```

**Example values:**
```json
[
  { "intent": "Best / top lists", "count": 12, "percentage": 24 },
  { "intent": "Alternatives / comparison", "count": 10, "percentage": 20 },
  { "intent": "Product-specific", "count": 8, "percentage": 16 },
  { "intent": "Speed / process", "count": 10, "percentage": 20 },
  { "intent": "Startup / segment", "count": 10, "percentage": 20 }
]
```

**CEO interpretation:** “We tested 50 prompts across five intent types. ‘Best lists’ and ‘alternatives’ are the biggest buckets — winning there has the highest impact.”

**Strategic insight:** Shows which user intents are being measured — aligns GEO strategy with high-volume, high-intent query types.

---

## Summary Table

| # | Visualization | Chart type | Main question it answers |
|---|----------------|------------|---------------------------|
| 1 | AI Visibility Score | Gauge | How visible are we overall? |
| 2 | Share of Voice | Bar | What’s our share vs competitors? |
| 3 | Prompt Coverage | Heatmap | Where (prompt × model) do we show up? |
| 4 | Ranking Distribution | Histogram | When we’re mentioned, how often are we first? |
| 5 | Competitor Positioning | Matrix / scatter | Where do we sit vs others on two dimensions? |
| 6 | Citation Sources | Pie / donut | What sources back our mentions? |
| 7 | Content Authority | Radar | How do we compare on GEO drivers? |
| 8 | GEO Opportunity | Funnel | Where do we lose from tested → #1? |
| 9 | Competitor Mentions | Bar | Who gets mentioned most in raw count? |
| 10 | Prompt Intent | Bar / pie | What intents are we measuring? |

---

## Implementation Notes

- **Consistency:** Use one palette (e.g. primary blue for brand, grey for others) and one font hierarchy across all charts.
- **Executive-ready:** Clear titles, short axis labels, optional one-line insight under each chart.
- **Data alignment:** Structures above match the GEO audit output (prompts, models, mentions, positions, citations) and the metrics in `docs/GEO_Analysis_Framework.md`.
- **Libraries:** Recharts supports bar, pie, radar, and custom gauge/heatmap; heatmap can be CSS grid + cells or a dedicated heatmap component.

This specification gives chart type, axes, data shape, example values, CEO-level interpretation, and strategic insight for each of the 10 visualizations.
