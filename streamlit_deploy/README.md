---
title: Awaaz360 Industry Agent
emoji: 🏛️
colorFrom: blue
colorTo: cyan
sdk: streamlit
sdk_version: 1.41.1
app_file: streamlit_app.py
pinned: false
license: mit
---

# Awaaz360 Industry Agent

Industry-wise RAG civic case builder for Pakistan.

**Pipeline:** Classify industry → Retrieve policy chunks → Draft complaint → Export-ready case file.

## Secrets (optional)

Add `OPENAI_API_KEY` in Space Settings → Secrets for live GPT drafting.

Without it, the app uses rule-based fallbacks and still runs fully.
