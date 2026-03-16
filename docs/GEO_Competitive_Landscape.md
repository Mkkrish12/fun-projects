# Competitive GEO Landscape — SMB Lending  
## Comparing Your Company vs. Competitors in AI-Generated Answers

A framework for evaluating how the **user-selected company** appears in AI-generated answers relative to competitors, and for mapping the market into a **competitive GEO landscape**: leaders, challengers, emerging players, and invisible players.

---

# Part 1 — Five Dimensions of Evaluation

## 1. Frequency of AI Mentions

**What it is:** How often each company is mentioned across all (prompt × model) combinations tested.

**How to measure:**

- **Mention count:** For each brand, count how many responses (prompt + model pairs) included that brand. Your audit already produces this as `brand_mention_count` for the selected company and `competitor_counts` for others.
- **AI Visibility Score:** (Mention count / Total combinations) × 100. Puts frequency on a 0–100 scale.

**Comparison:** Rank all brands by mention count or Visibility Score. Higher = more frequent presence in AI answers.

**Why it matters:** Frequency is the most direct measure of “how often do we show up when users ask?” Leaders have the highest mention counts; invisible players have zero or near-zero.

---

## 2. Ranking Position in Responses

**What it is:** When a company is mentioned, where does it appear in the list (first, second, third, etc.)?

**How to measure:**

- **Position:** 1-based order of the brand in the list of companies cited in each response. Your extraction can provide `position` per competitor in `ExtractedMention.competitors`.
- **Average position:** For each brand, average position over all responses where that brand was mentioned. Lower = better (more prominent).
- **Top-3 rate:** % of that brand’s mentions where it was in position 1, 2, or 3.
- **#1 rate:** % of mentions where the brand was cited first.

**Comparison:** Rank brands by average position (ascending) or by top-3 / #1 rate (descending). Leaders typically have low average position and high #1 rate.

**Why it matters:** Two brands can have similar mention counts but very different prominence. Better rank = more visibility and trust in the answer.

---

## 3. Citation Sources

**What it is:** Which URLs or domains appear when a company is mentioned? Do answers link to the company’s site, Wikipedia, news, or other sources?

**How to measure:**

- **Per response:** Collect `urls` (or `citations_or_urls`) when the brand or competitor is mentioned.
- **Aggregate:** Group by domain (e.g. company site, Wikipedia, news, directories). Count or % of citations per domain type when each brand is mentioned.
- **Authority of sources:** Score domains (e.g. 0–100); average = citation authority score per brand.

**Comparison:** Brands with more Wikipedia, news, and high-authority citations tend to be cited more and rank better. Company-only citations = weaker signal.

**Why it matters:** AI systems rely on cited sources. Strong, diverse citations reinforce presence; weak or absent citations limit visibility.

---

## 4. Narrative Positioning

**What it is:** How is the company described when it appears? What context, themes, and differentiators show up in the snippet?

**How to measure:**

- **Snippet review:** For each response where the brand (or competitor) is mentioned, extract the sentence or phrase containing the mention (`text_snippet` in your data).
- **Themes:** Tag snippets by theme — e.g. “speed/fast funding”, “ease of application”, “startup-friendly”, “alternatives to X”, “best for Y segment”.
- **Co-mention:** When brand A is mentioned, who else is mentioned in the same answer? Surfaces “consideration set” and competitive framing.
- **Sentiment (optional):** Neutral / positive / negative.

**Comparison:** Compare themes and co-mentions across brands. Leaders often have consistent, positive narratives and appear alongside other leaders; emerging players may have narrow or inconsistent framing.

**Why it matters:** Narrative shapes how users perceive the brand in AI answers. Clear, differentiated positioning supports both visibility and conversion.

---

## 5. Authority Signals

**What it is:** Off-page and on-page factors that influence whether AI systems mention and rank a company: Wikipedia, press, structured data, domain authority, comparison content.

**How to measure:**

| Signal | How to assess |
|--------|----------------|
| **Wikipedia** | Does the company have a Wikipedia page? Is it cited in AI responses? |
| **Press / news** | Count of recent articles, inclusion in “best” roundups, press releases. |
| **Structured data** | Organization, Product, FAQ schema on the company site. |
| **Domain authority** | Backlink metrics (e.g. Domain Rating, referring domains). |
| **Comparison content** | Presence in “X vs Y”, “alternatives to Z”, “best [category]” on own site and third-party. |
| **Citation frequency** | How often the company’s domain appears in AI citations (from dimension 3). |

**Comparison:** Score each brand on each signal (e.g. 0–5 or present/absent). Aggregate into an authority score. Leaders typically score high on multiple signals; invisible players score low or zero.

**Why it matters:** These signals are what “makes” some companies appear more. Improving them is the lever for GEO growth.

---

# Part 2 — Competitive GEO Landscape (Four Tiers)

Use the five dimensions above to assign each company to one tier. Criteria can be based on your actual data (e.g. percentiles or thresholds from your GEO audit).

## Leaders

**Definition:** Companies that appear frequently, rank well, have strong citations and authority, and are consistently framed as top options.

**Typical profile:**

- **Frequency:** Top quartile in mention count / AI Visibility Score.
- **Ranking:** Average position in top 3; high #1 or top-3 rate.
- **Citations:** Cited with Wikipedia, news, or other high-authority domains when mentioned.
- **Narrative:** Consistently in “best” and “alternatives” lists; clear differentiators in snippets.
- **Authority:** Wikipedia presence (where applicable), strong press, schema, comparison content.

**Example:** “OnDeck, Bluevine — appear in most answers, often first or second, with Wikipedia and press citations.”

**What to say in the report:** “Leaders dominate AI answers. They have the highest mention counts, best average rank, and strongest authority signals. They set the standard for GEO in this category.”

---

## Challengers

**Definition:** Companies that appear often and rank reasonably well but trail leaders on one or more dimensions (e.g. fewer #1 positions, weaker citations, or less narrative consistency).

**Typical profile:**

- **Frequency:** Second quartile; solid mention count but below leaders.
- **Ranking:** Often in top 3 but lower #1 rate than leaders; average position 2–4.
- **Citations:** Some strong sources but less Wikipedia/news than leaders.
- **Narrative:** Present in comparisons but not always the default “top” option.
- **Authority:** Good content and some press; may lack Wikipedia or top-tier list inclusion.

**Example:** “Fundbox, Kabbage — strong visibility and rank but slightly behind OnDeck/Bluevine on citations and #1 share.”

**What to say in the report:** “Challengers are close to leaders and have room to move up by improving authority (e.g. Wikipedia, press) and rank (e.g. comparison content, schema).”

---

## Emerging Players

**Definition:** Companies that appear in some answers but with lower frequency, weaker rank, or narrower prompt coverage. Visible but not yet dominant.

**Typical profile:**

- **Frequency:** Third quartile or lower; appear in a minority of prompt×model combinations.
- **Ranking:** When mentioned, often position 3–5; low #1 rate.
- **Citations:** Fewer or lower-authority citations; may rely on company site.
- **Narrative:** Mentioned in specific contexts (e.g. one segment or product) rather than broadly.
- **Authority:** Some content and possibly press; missing key signals (Wikipedia, broad comparison presence).

**Example:** “Newer fintechs or niche players — show up for ‘startup lending’ or ‘invoice financing’ but not for ‘best SMB lenders’.”

**What to say in the report:** “Emerging players have a foothold in AI answers. Growth comes from expanding prompt coverage and strengthening authority so they appear for more queries and rank higher when they do.”

---

## Invisible Players

**Definition:** Companies that rarely or never appear in the tested AI answers despite being relevant to the category.

**Typical profile:**

- **Frequency:** Zero or near-zero mention count; bottom quartile.
- **Ranking:** N/A or rarely in top 5.
- **Citations:** No or almost no citations when they do appear.
- **Narrative:** No consistent narrative; may appear only in a single response or not at all.
- **Authority:** Weak or absent on Wikipedia, press, comparison content, and schema.

**Example:** “Smaller or newer lenders with little third-party content and no Wikipedia — models don’t yet have enough signals to cite them.”

**What to say in the report:** “Invisible players are absent from AI answers in our test. To become visible, they need foundational authority: category content, structured data, and at least one strong signal (e.g. press, Wikipedia, or inclusion in a major list).”

---

# Part 3 — Mapping the User-Selected Company

**Steps:**

1. **Compute the five dimensions** for the selected company using your GEO audit:
   - Frequency: `brand_mention_count`, AI Visibility Score.
   - Ranking: derive from `competitors[].position` in each result where the brand is in the list; aggregate average position and top-3 / #1 rate.
   - Citations: aggregate `urls` (or `citations_or_urls`) when brand is mentioned; group by domain.
   - Narrative: analyze `text_snippet` where brand_mentioned; tag themes and co-mentions.
   - Authority: score using the table in Part 1 (can be manual or enriched data).

2. **Compute the same (where data exists)** for all competitors in `competitor_counts` and any other brands you track.

3. **Rank** all companies on frequency (and optionally on a composite of the five dimensions).

4. **Assign tier** using the criteria above:
   - Top quartile + strong rank/citations/authority → **Leaders**
   - Second quartile or strong frequency but weaker elsewhere → **Challengers**
   - Third quartile or narrow coverage → **Emerging**
   - Bottom quartile or zero → **Invisible**

5. **Write a short narrative** for the selected company: “Company X is a [Leader / Challenger / Emerging / Invisible] player. It appears in [Y]% of answers, with an average rank of [Z]. Key strengths: [citations / narrative / authority]. Key gaps: [rank / coverage / authority].”

---

# Part 4 — Why Some Companies Appear More Frequently

**Summary:** Companies appear more often in AI answers when they have **strong, citable presence** in the sources and patterns that models use to build answers.

**1. Wikipedia presence**  
Models treat Wikipedia as a reference. A neutral, well-sourced article gives the company a clear “entity” and description. Companies with Wikipedia are cited more often and rank better in list-style answers.

**2. Press and third-party lists**  
“Best SMB lenders”, “top fintech lenders”, and similar roundups are scraped or cited. Inclusion in these lists gives models a reason to mention the company and often a rank order. More list inclusion → more mentions and better average position.

**3. Clear category and comparison content**  
Own-site content that clearly defines the company (e.g. “we are a fintech SMB lender”) and appears in comparisons (“X vs Y”) gives models extractable, citable text. Strong coverage on key topics (small business loans, working capital, etc.) supports inclusion for those prompts.

**4. Structured data**  
Organization and Product schema help models parse who the company is and what it offers. FAQ and HowTo schema support direct extraction into answers. Companies with schema tend to be mentioned more consistently when the topic matches.

**5. Citation diversity and authority**  
When AI answers cite a company, they often include URLs. Companies that are linked from high-authority domains (news, Wikipedia, .gov) get reinforced as “trusted.” Those with only their own domain or low-authority backlinks have weaker signals.

**6. Narrative consistency**  
Companies that are consistently described the same way across the web (e.g. “fast funding”, “startup-friendly”) are easier for models to summarize and rank. Inconsistent or sparse narrative → less reliable inclusion and rank.

**7. Prompt and segment coverage**  
Companies that have content and signals for a wide set of intents (best lists, alternatives, product-specific, segment-specific) appear in more prompt×model combinations. Narrow coverage → only appear for a few prompts.

**Takeaway for the report:** “Leaders and challengers tend to have Wikipedia, press, comparison content, and schema. Emerging and invisible players lack one or more of these. Closing those gaps is how a company moves up the GEO landscape.”

---

# Part 5 — Output Format for the Report

**Competitive GEO Landscape — [User-Selected Company]**

**Your company:** [Name]  
**Tier:** [Leader / Challenger / Emerging / Invisible]  
**AI Visibility Score:** [X]%  
**Mention count:** [N] of [Total] combinations  
**Average position when mentioned:** [X.X]  
**Top-3 rate:** [X]%  
**#1 rate:** [X]%

**Landscape:**

| Tier | Companies | Why |
|------|-----------|-----|
| **Leaders** | [Names] | Highest visibility, rank, and authority. |
| **Challengers** | [Names] | Strong visibility; minor gaps vs leaders. |
| **Emerging** | [Names] | Visible in some answers; room to grow. |
| **Invisible** | [Names] | Rarely or never cited in our test. |

**Why some companies appear more:** [2–3 sentences using Part 4 — e.g. Wikipedia, list inclusion, schema, comparison content.]

**Recommendation for [Selected Company]:** [1–2 sentences: what to do next to maintain position (if leader) or move up (if challenger/emerging/invisible).]

---

This framework uses your existing audit data (mention count, competitor_counts, by_query with position and citations) and adds clear definitions for ranking, citations, narrative, and authority so you can build the competitive GEO landscape and explain why the user-selected company and others appear where they do.
