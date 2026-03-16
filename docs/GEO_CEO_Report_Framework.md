# GEO Analytical Framework & CEO Report  
## SMB Lending — AI Search Visibility

An analytical framework for understanding how SMB lending startups appear in AI-generated answers (e.g. ChatGPT, Gemini, Claude, Perplexity, Groq, Tavily). Designed to produce **CEO-ready insights** with clear explanations and actionable takeaways.

---

# Part A — Analytical Framework

## 1. Prompt Testing Methodology

**Purpose:** Define which questions we simulate so results reflect real customer discovery behavior.

**Methodology:**

| Step | Description |
|------|-------------|
| **Intent mapping** | Group prompts by user intent: “best/top lists”, “alternatives/comparison”, “product-specific” (e.g. line of credit), “speed/process”, “startup/segment”. |
| **Prompt set** | 50+ high-intent prompts such as: “best SMB lenders”, “fintech lending platforms”, “small business credit line providers”, “fastest business loans”, “startup lending platforms”, “[Brand] alternatives”, “best business loans for [segment]”. |
| **Model coverage** | Run each prompt against each AI model (e.g. Tavily, Groq; or ChatGPT, Gemini, Claude, Perplexity where API access exists). One response per prompt×model. |
| **Freshness** | Use live API calls (no cached or synthetic data) so results reflect current model behavior. |
| **Recording** | Store for each (prompt, model): raw answer text, list of companies mentioned, order of mention, and any citation URLs. |

**CEO takeaway:** “We test real questions buyers ask and multiple AI systems, so the numbers reflect how we actually show up today.”

---

## 2. AI Mention Tracking

**Purpose:** Measure how often the brand (and competitors) appear in answers.

**Tracking:**

- **Binary:** For each (prompt, model), did the brand appear? → Drives **AI Visibility Score** (share of combinations where brand is mentioned).
- **Volume:** How many times was the brand mentioned across all responses? Same for each competitor. → Drives **Share of Voice** (% of all company mentions).
- **By prompt:** For each prompt, in how many models did the brand appear? → Drives **prompt-level coverage** and “which prompts drive discovery”.
- **By model:** For each model, in how many prompts was the brand mentioned? → Surfaces model-specific gaps.

**Data captured per response:** companies mentioned, order of mention (ranking), and citation URLs.

**CEO takeaway:** “We know exactly how often we’re named, how we compare to competitors, and which prompts or models we’re strong or weak on.”

---

## 3. Ranking Analysis

**Purpose:** Distinguish “mentioned” from “mentioned first or early” (prominence).

**Metrics:**

- **Position when mentioned:** 1 = first company cited, 2 = second, etc.
- **Average position:** Mean position across all (prompt, model) where the brand appears. Lower = more prominent.
- **Distribution:** Share of mentions at position 1, 2, 3, 4, 5+.
- **Top-3 rate:** % of brand mentions where the brand was in the top 3 cited.

**Use:** Compare brand vs competitors on average position and position distribution to see who “wins” when multiple brands are cited.

**CEO takeaway:** “We don’t only track if we’re mentioned — we track whether we’re first or last in the list. Improving rank is as important as getting mentioned.”

---

## 4. Competitor Benchmarking

**Purpose:** Put the brand’s GEO performance in context vs. the market.

**Benchmarks:**

| Benchmark | Definition |
|-----------|------------|
| **AI Visibility Score** | % of prompt×model combinations where each company appears. Compare brand vs. each competitor and vs. category average. |
| **Share of Voice** | % of all company mentions held by each brand. Identifies who dominates the “conversation” in AI answers. |
| **Prompt coverage** | % of prompts where each company appears in at least one model. Shows breadth of discovery. |
| **Average rank** | When mentioned, average position. Lower = stronger prominence. |
| **Leader** | Company with highest composite GEO score or highest visibility. |
| **Gap** | Leader’s score minus brand’s score = “distance to leader”. |

**Output:** Competitor table (one row per company) with key metrics + optional quadrant (e.g. visibility × coverage) to show “GEO leaders” vs “niche” vs “lagging”.

**CEO takeaway:** “We see exactly who leads in AI answers and how far we are from the top. That sets our GEO targets.”

---

## 5. Citation Source Analysis

**Purpose:** Understand which sources back AI answers when the brand is mentioned.

**Analysis:**

- **Extract URLs** from responses (or from API citations when available).
- **Classify domains:** e.g. company site, Wikipedia, news/press, industry directories, government, other.
- **Count per type:** When our brand is mentioned, what % of citations point to each type?
- **Authority scoring (optional):** Assign 0–100 per domain type; average = citation authority score.

**Insight:** Strong presence of Wikipedia, trusted news, and .gov in citations suggests those are authority signals that influence AI answers.

**CEO takeaway:** “We see which sources AI models rely on when they mention us. Investing in those sources (e.g. Wikipedia, press) can strengthen our visibility.”

---

## 6. Narrative Positioning Analysis

**Purpose:** Capture how the brand is described when it appears (tone, context, differentiators).

**Method:**

- **Snippet review:** For a sample of responses where the brand is mentioned, extract the sentence or phrase that includes the brand.
- **Themes:** Tag snippets by theme: “speed/speed of funding”, “ease of application”, “startup-friendly”, “alternatives to X”, “best for Y segment”, etc.
- **Sentiment (optional):** Neutral, positive, or negative framing.
- **Competitor co-mention:** When we’re mentioned, who else is mentioned in the same answer? Surfaces “consideration set” and competitive narratives.

**Use:** Informs messaging and content — e.g. “AI often describes us as X; we can reinforce X or shift to Y.”

**CEO takeaway:** “We see how AI describes us and in what context. That tells us which narratives are already working and which we need to build.”

---

# Part B — Key Insights (CEO Report Format)

## 1. How Visible Is Our Company in AI Answers?

**What we measure:** AI Visibility Score = the percentage of all (prompt × model) combinations where the company is mentioned.

**How to explain it:**  
“We ran [N] prompts across [M] AI models ([N×M] combinations). Our company appeared in [X]% of those combinations. So when a user asks a lending-related question to these AI systems, we show up in roughly [X] out of 100 answers.”

**Actionable takeaway:**  
- **If score is high:** Reinforce current content and authority; monitor for regression.  
- **If score is low:** Prioritize prompt coverage (see “which prompts drive discovery”) and authority signals (see “what authority signals influence AI answers”).

---

## 2. Which Competitors Dominate AI Results?

**What we measure:** Share of Voice (% of all company mentions) and raw mention count; optional composite GEO score and quadrant (visibility × coverage).

**How to explain it:**  
“Among all the SMB lenders mentioned in the AI answers we tested, [Competitor A] holds [Y]% of mentions and [Competitor B] holds [Z]%. We hold [W]%. The leader is [Leader name] with [score].”

**Actionable takeaway:**  
- Name the top 2–3 GEO leaders.  
- Set a target: e.g. “Move from #4 to #2 in Share of Voice in 12 months.”  
- Use competitor benchmarking to identify what leaders do (e.g. Wikipedia, comparison content, schema).

---

## 3. Which Prompts Drive AI Discovery?

**What we measure:** Per-prompt coverage (does the brand appear in at least one model for this prompt?) and, where possible, volume of mentions per prompt.

**How to explain it:**  
“We appear most often for prompts like ‘best SMB lenders’, ‘[Brand] alternatives’, and ‘fastest business loans’. We’re missing or weak on prompts like ‘startup lending platforms’ and ‘fintech lending for [segment]’.”

**Most important prompts customers use (SMB lending):**

| Intent | Example prompts | Why they matter |
|--------|------------------|-----------------|
| Best / top lists | “best SMB lenders”, “top small business loans” | High volume; inclusion = considered. |
| Alternatives / comparison | “[Brand] alternatives”, “like OnDeck but…” | Direct competitive consideration. |
| Product-specific | “business line of credit”, “invoice financing” | Product-led discovery. |
| Speed / process | “fastest business loans”, “same-day funding” | Differentiator-led. |
| Segment | “startup lending”, “lending for e-commerce” | Segment-specific intent. |

**Actionable takeaway:**  
- Double down on content and signals for prompts where we already appear (defend share).  
- Create or improve content for high-value prompts where we’re missing (biggest opportunity).

---

## 4. Where Is the Company Missing Visibility?

**What we measure:**  
- **Prompt gaps:** Prompts where the brand never (or rarely) appears.  
- **Model gaps:** Models where the brand appears in fewer prompts.  
- **Position gaps:** Prompts where we’re mentioned but late (e.g. position 4–5).  
- **Competitor gaps:** Prompts where competitors are mentioned and we are not.

**How to explain it:**  
“We’re missing in [X]% of prompts, especially in [intent categories]. We’re also absent or weak on [Model Y] compared to [Model Z]. In [N] prompts, a competitor is mentioned and we are not — these are direct visibility gaps.”

**Actionable takeaway:**  
- Produce a “gap list”: prompts (and optionally models) where we’re missing.  
- Prioritize by intent volume and commercial value.  
- Assign ownership: content, SEO/GEO, PR, or partnerships to close each gap.

---

# Part C — Strategic Questions Answered

## 1. Most Important Prompts Customers Use

**Answer:** In SMB lending, the most important prompt groups are:

- **Best/top lists** — “best SMB lenders”, “top small business loans”.  
- **Alternatives/comparison** — “[Brand] alternatives”, “companies like X”.  
- **Product-specific** — “business line of credit”, “invoice financing”, “term loans”.  
- **Speed/process** — “fastest business loans”, “same-day funding”.  
- **Segment** — “startup lending”, “lending for [industry]”.

**For the CEO:** “Winning on these intents means we show up when buyers are comparing options. Our GEO strategy should prioritize content and signals for these query types.”

---

## 2. Which Content Topics Drive AI Mentions?

**Answer:** Topics that tend to correlate with AI mentions (from GEO and SEO practice):

- **Comparisons and alternatives** — “X vs Y”, “alternatives to Z”.  
- **Best/top lists** — “best SMB lenders for startups”, “top fintech loans”.  
- **Category definitions** — “what is invoice financing”, “how does a business line of credit work”.  
- **Use cases and segments** — “business loans for restaurants”, “financing for e-commerce”.  
- **Trust and authority** — Wikipedia-style summaries, press, awards, structured data (e.g. Organization, Product schema).

**For the CEO:** “Content that clearly answers these topics — and is cited by authoritative sources — is what AI models use. We should align our content roadmap with these themes.”

---

## 3. What Authority Signals Influence AI Answers?

**Answer:** Signals that commonly associate with stronger AI visibility:

| Signal | Why it matters |
|--------|-----------------|
| **Wikipedia presence** | Models treat it as a reference; inclusion often correlates with being cited. |
| **Press and news** | Cited in responses; strong coverage improves “citable” narrative. |
| **Structured data** | Organization, Product, FAQ schema help models parse and cite the brand. |
| **Domain authority** | Strong backlink profile and trusted domains in citations. |
| **Clear, factual copy** | Concise definitions and comparison content that models can extract. |
| **Citations to your domain** | When AI answers link to you, it reinforces your brand as a source. |

**For the CEO:** “Investing in Wikipedia (if eligible), press, structured data, and clear category content strengthens the signals that AI systems use to mention and rank us.”

---

## 4. Where Do Visibility Gaps Exist?

**Answer:** Gaps can be:

- **By prompt:** Prompts (or intent groups) where the brand is never or rarely mentioned.  
- **By model:** Models where the brand appears in fewer prompts than others.  
- **By position:** Prompts where we’re mentioned but in a late position (e.g. 4th or 5th).  
- **By competitor:** Prompts where specific competitors are mentioned and we are not.

**For the CEO:** “Our gap analysis lists the exact prompts and contexts where we’re missing. Closing these gaps — through content, authority, and technical GEO — is the roadmap to improving our AI Visibility Score and Share of Voice.”

---

# Part D — One-Page CEO Summary (Template)

**GEO Visibility Report — [Company Name]**

| Metric | Result | Benchmark |
|--------|--------|-----------|
| AI Visibility Score | X% | Category avg: Y% |
| Share of Voice | X% | Leader: [Name] at Y% |
| Prompt coverage | X% of prompts | — |
| Average rank when mentioned | X.X | Leader: X.X |

**Top insight:** [One sentence: e.g. “We rank #2 in Share of Voice but are missing in 30% of prompts, especially ‘alternatives’ and ‘startup lending’.”]

**Competitors dominating AI results:** [Name 1], [Name 2], [Name 3].

**Prompts that drive discovery:** [2–3 example prompts where we’re strong], [2–3 where we’re missing].

**Authority signals to strengthen:** [e.g. Wikipedia, press, structured data].

**Recommended actions:**  
1. [Action 1 — e.g. Create comparison pages for top 5 “alternatives” prompts.]  
2. [Action 2 — e.g. Add Organization/Product schema and FAQ content.]  
3. [Action 3 — e.g. Pursue Wikipedia presence and press coverage.]

---

This framework supports your existing GEO audit (prompts, models, mentions, citations) and turns the output into a consistent methodology plus CEO-ready narrative with clear takeaways and actions.
