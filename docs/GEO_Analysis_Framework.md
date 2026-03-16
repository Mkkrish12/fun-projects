# GEO Data Analysis Framework  
## SMB Lending — AI Visibility Metrics

A clean analytical framework for measuring how often SMB lending companies appear in AI-generated answers. Designed for 50 prompts, multiple AI models, and competitor comparison. Implementable in **Python** or **spreadsheets**.

---

## 1. Metrics & Formulas

### 1.1 AI Visibility Score

**Definition:** Share of all prompt×model combinations where the brand is mentioned.

**Formula:**

```
AI_Visibility_Score = (Brand_Mentions / Total_Combinations) × 100
```

- **Brand_Mentions** = count of (prompt, model) pairs where the brand appeared in the answer  
- **Total_Combinations** = number of prompts × number of AI models tested  

**Range:** 0–100 (percentage).  
**Interpretation:** Higher = brand appears in more AI answers across prompts and models.

---

### 1.2 Share of Voice in AI Answers

**Definition:** Brand’s share of all company mentions in the collected answers.

**Formula:**

```
Share_of_Voice = (Brand_Mention_Count / Total_Company_Mentions) × 100
```

- **Brand_Mention_Count** = total times the brand was mentioned across all responses  
- **Total_Company_Mentions** = sum of all company mentions (brand + every competitor) across all responses  

**Range:** 0–100 (percentage).  
**Interpretation:** Higher = the brand is cited more often relative to competitors in the same answer set.

---

### 1.3 Prompt Coverage Rate

**Definition:** Share of prompts where the brand appears in **at least one** model’s answer.

**Formula:**

```
Prompt_Coverage_Rate = (Prompts_Where_Brand_Appears / Total_Prompts) × 100
```

- **Prompts_Where_Brand_Appears** = count of distinct prompts that had ≥1 response mentioning the brand  
- **Total_Prompts** = total number of prompts tested (e.g. 50)  

**Range:** 0–100 (percentage).  
**Interpretation:** Higher = brand shows up for more query types, not just a few.

---

### 1.4 AI Ranking Distribution

**Definition:** How the brand’s average ranking position (when mentioned) compares to the best possible (1) and worst observed.

**Formulas:**

**Per (prompt, model) where brand is mentioned:**  
- **Position** = 1-based rank of the brand in the list of companies cited (1 = first mentioned).

**Aggregate metric — Average Position Score (0–100):**

```
Avg_Position = mean(Position) over all (prompt, model) where brand mentioned

Position_Score = max(0, 100 − (Avg_Position − 1) × Decay_Factor)
```

Suggested **Decay_Factor** = 25 → so position 1 = 100, position 2 = 75, position 3 = 50, position 4 = 25, position 5+ = 0.  
Alternative (linear): `Position_Score = max(0, 100 × (1 − (Avg_Position − 1) / Max_Rank))` with Max_Rank = 10.

**Range:** 0–100.  
**Interpretation:** Higher = brand tends to be cited earlier in answers (more prominent).

---

### 1.5 Citation Source Authority

**Definition:** Quality of URLs/sources that appear when the brand is mentioned (e.g. trusted domains).

**Formula (conceptual):**

```
Citation_Authority_Score = weighted_average(Authority_Domain_Score) over citations when brand mentioned
```

**Scoring logic (per domain):**

| Domain type              | Authority score (0–100) |
|--------------------------|--------------------------|
| Wikipedia, .gov, major news | 90–100               |
| Known industry / fintech sources | 70–89             |
| Company’s own domain     | 60–79                    |
| Generic / low-trust      | 0–59                     |

**Aggregate:**

```
Citation_Authority_Score = (1 / N) × Σ Authority_Score(citation_domain)
```

N = number of unique citations (or citation instances) when brand was mentioned. If brand never cited with URLs, score can be 0 or N/A.

**Range:** 0–100.  
**Interpretation:** Higher = AI answers that mention the brand tend to reference more authoritative sources.

---

### 1.6 Competitor Visibility Gap

**Definition:** Difference between the brand’s visibility and the visibility of the top competitor(s).

**Formula (vs. single top competitor):**

```
Visibility_Gap = Competitor_Visibility_Score − Brand_Visibility_Score
```

Use the same **AI_Visibility_Score** (or Share of Voice) for both.  
**Gap &gt; 0** = competitor ahead; **Gap &lt; 0** = brand ahead.

**Multi-competitor (average gap):**

```
Avg_Competitor_Gap = mean(Top_K_Competitors’ AI_Visibility_Scores) − Brand_AI_Visibility_Score
```

**Gap as “opportunity” score (0–100):**  
Map the gap so that “far behind” = high opportunity, “ahead” = low opportunity:

```
Competitor_Gap_Score = clamp(50 + (Competitor_Visibility − Brand_Visibility), 0, 100)
```

Then invert if you want “opportunity”: `Opportunity_Score = 100 − Competitor_Gap_Score` so that being behind = high opportunity.

---

## 2. Scoring Logic (per metric)

| Metric                   | Raw output     | Normalized to 0–100      |
|--------------------------|----------------|---------------------------|
| AI Visibility Score      | Already %      | Use as-is (0–100)        |
| Share of Voice          | Already %      | Use as-is (0–100)        |
| Prompt Coverage Rate    | Already %      | Use as-is (0–100)        |
| AI Ranking Distribution | Avg position   | Position_Score formula above |
| Citation Source Authority | Avg domain score | Use as-is (0–100)     |
| Competitor Visibility Gap | Gap value     | Use for comparison; optional 0–100 map |

---

## 3. Weighting System for Composite GEO Score

Suggested weights (sum = 1) for a single **GEO Score out of 100**:

| Metric                   | Weight | Rationale                          |
|--------------------------|--------|-------------------------------------|
| AI Visibility Score      | 0.25   | Core: how often brand appears      |
| Share of Voice           | 0.20   | Relative to competitors            |
| Prompt Coverage Rate     | 0.20   | Breadth across query types         |
| AI Ranking Distribution | 0.15   | Prominence when mentioned          |
| Citation Source Authority| 0.10   | Quality of supporting sources      |
| Competitor Visibility Gap| 0.10   | Optional: use “opportunity” score   |

**Composite formula:**

```
GEO_Score = 0.25×AI_Visibility + 0.20×Share_of_Voice + 0.20×Prompt_Coverage
          + 0.15×Ranking_Score + 0.10×Citation_Authority + 0.10×Gap_Score
```

If Citation Authority or Gap is missing (e.g. no URLs or no competitors), rescale the others so weights sum to 1 (e.g. give Visibility 0.28 and Share of Voice 0.22).

---

## 4. Example Dataset Structure

### 4.1 Raw results (one row per prompt × model × company)

| prompt_id | prompt_text                    | model  | company    | mentioned | position | citations                    |
|-----------|--------------------------------|--------|------------|-----------|----------|------------------------------|
| 1         | best SMB lenders               | tavily | Bluevine   | 1         | 1        | https://bluevine.com,...     |
| 1         | best SMB lenders               | tavily | OnDeck     | 1         | 2        | https://ondeck.com,...       |
| 1         | best SMB lenders               | groq   | Bluevine   | 1         | 1        |                              |
| 2         | fintech lending platforms      | tavily | Fundbox    | 1         | 1        | https://fundbox.com,...      |
| …         | …                              | …      | …          | …         | …        | …                            |

### 4.2 Aggregated by (prompt, model) — one row per combination

| prompt_id | prompt_text                    | model  | brands_mentioned (list)     | citation_urls (list)     |
|-----------|--------------------------------|--------|------------------------------|---------------------------|
| 1         | best SMB lenders               | tavily | [Bluevine, OnDeck, Kabbage]  | [url1, url2, ...]         |
| 1         | best SMB lenders               | groq   | [Bluevine, Fundbox]          | []                        |
| …         | …                              | …      | …                            | …                         |

### 4.3 Schema (Python / spreadsheet)

```python
# Raw row
{
    "prompt_id": int,
    "prompt_text": str,
    "model": str,           # e.g. "tavily", "groq"
    "company": str,
    "mentioned": 0 | 1,
    "position": int | None,  # 1-based when mentioned
    "citations": list[str]   # URLs
}

# Or flattened for CSV:
# prompt_id, prompt_text, model, company, mentioned, position, citation_1, citation_2, ...
```

---

## 5. GEO Score out of 100 — Implementation Steps

1. **Compute each component (0–100):**
   - AI_Visibility = (brand mentions / total combinations) × 100  
   - Share_of_Voice = (brand mention count / total company mentions) × 100  
   - Prompt_Coverage = (prompts where brand appears / total prompts) × 100  
   - Ranking_Score = from average position (e.g. decay formula above)  
   - Citation_Authority = average domain authority when brand mentioned (or 0 if none)  
   - Gap_Score = from competitor vs brand visibility (e.g. 50 + gap, clamped 0–100)

2. **Handle missing:** If Citation_Authority or Gap_Score is N/A, set to 0 and rescale other weights to sum to 1.

3. **Composite:**
   ```
   GEO_Score = Σ (weight_i × component_i)
   ```

4. **Optional:** Cap or floor GEO_Score to [0, 100] and round for reporting.

---

## 6. Comparing Competitors

### 6.1 Per-metric comparison table

| Company   | AI Visibility | Share of Voice | Prompt Coverage | Ranking Score | Citation Authority | GEO Score |
|-----------|----------------|----------------|-----------------|---------------|--------------------|-----------|
| Bluevine  | 72             | 28             | 80              | 70            | 65                 | 68        |
| OnDeck    | 68             | 22             | 76              | 65            | 70                 | 62        |
| Fundbox   | 55             | 18             | 60              | 58            | 60                 | 54        |
| …         | …              | …              | …               | …             | …                  | …         |

### 6.2 Relative metrics

- **Share of Voice** is inherently relative (same denominator for all).  
- **Visibility gap:** For each competitor C, `Gap(C) = AI_Visibility(C) − AI_Visibility(Brand)`.  
- **Ranking:** Compare average position when mentioned (lower position = better).  
- **Prompt coverage:** Compare % of prompts where each company appears at least once.

### 6.3 Benchmarking

- **Industry benchmark:** Average GEO Score across all measured SMB lenders.  
- **Leader:** Company with highest GEO Score.  
- **Opportunity:** For your brand, `Opportunity = max(0, Leader_GEO_Score − Brand_GEO_Score)`.

---

## 7. Python Pseudocode (high level)

```python
def ai_visibility_score(brand_mentions, total_combinations):
    return 100 * brand_mentions / total_combinations if total_combinations else 0

def share_of_voice(brand_mention_count, total_company_mentions):
    return 100 * brand_mention_count / total_company_mentions if total_company_mentions else 0

def prompt_coverage_rate(prompts_with_brand, total_prompts):
    return 100 * prompts_with_brand / total_prompts if total_prompts else 0

def ranking_score(positions_list, decay=25):
    # positions_list: 1-based positions when brand mentioned
    if not positions_list: return 0
    avg_pos = sum(positions_list) / len(positions_list)
    return max(0, 100 - (avg_pos - 1) * decay)

def citation_authority_score(domain_scores_list):
    return sum(domain_scores_list) / len(domain_scores_list) if domain_scores_list else 0

def geo_score(weights, components):
    return sum(w * c for w, c in zip(weights, components))
```

---

## 8. Spreadsheet Implementation

- **Sheet 1:** Raw data (prompt_id, prompt_text, model, company, mentioned, position, citations).  
- **Sheet 2:** Pivot / formulas to get per-(prompt, model) brand mentions and totals.  
- **Sheet 3:** Metrics: total combinations, brand mentions, total company mentions, prompts where brand appears, average position, citation authority.  
- **Sheet 4:** GEO_Score = SUMPRODUCT(weights, components).  
- **Sheet 5:** Competitor table with same metrics and GEO scores for comparison.

---

This framework aligns with your existing GEO audit (prompts × models, brand/competitor extraction, citations) and extends it with explicit formulas, weights, and a 0–100 GEO score suitable for Python or spreadsheets.
