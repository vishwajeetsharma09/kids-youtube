Analyze why our underperforming 7+ minute Kids Long-Form Episode(s) trailed top-performing animated kids educational & story videos, and extract concrete improvements so future runs scale toward **1,000,000 monthly views**.

Our Underperforming Episodes:
{{flops}}

Our Channel Top Performers:
{{winners}}

Top Viral 7+ Min Kids Videos Found Across YouTube Corpus ({{corpusCount}} videos scanned across {{channelCount}} channels):
{{viralCorpus}}

Current Channel Lessons:
{{lessons}}

Return JSON with:
1. `diagnosis`: sharp 2-3 sentence root-cause audit explaining WHY our episodes lagged (comparing thumbnail/title appeal, first-15s kid hook, 5-chapter pacing, visual energy, and autoplay series structure vs. top kids channels).
2. `newLessons`: 2 concise, non-duplicate rules (max 40 words each) for `data/lessons.json`.
3. `viralUpgrades`: `{ topicRule, hookRule, scriptPacingRule, visualRule, titlePackagingRule }` — sharp rules injected directly into every future long-form kids run.
4. `hookPatterns`: 4-6 high-curiosity kid-safe `Wonder` / `Mystery` / `Adventure` / `Contrast` opening templates (12–22 spoken words, joyful & vivid).
5. `recommendedChannels`: top 5-10 discovered handles from the corpus best matching wholesome 7+ min kids educational/storytelling videos (`{ handle, why }`).
