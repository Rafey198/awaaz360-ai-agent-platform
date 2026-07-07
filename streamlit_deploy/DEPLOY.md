# Deploy Awaaz360 Streamlit Agent (free)

## Option A — Hugging Face Spaces (recommended, permanent free URL)

1. Create a free account at https://huggingface.co/join
2. Create a token at https://huggingface.co/settings/tokens (Write access)
3. From this folder run:

```powershell
cd streamlit_deploy
$env:HF_TOKEN="hf_your_token_here"
python deploy_hf.py --username YOUR_HF_USERNAME
```

4. Open your live app:
   `https://YOUR_HF_USERNAME-awaaz360-industry-agent.hf.space`

5. In Space **Settings → Secrets**, add:
   - `OPENAI_API_KEY` = your OpenAI key (optional; rules fallback works without it)

---

## Option B — Streamlit Community Cloud (permanent)

1. Push this `streamlit_deploy` folder to a public GitHub repo
2. Go to https://share.streamlit.io
3. New app → select repo → main file: `streamlit_app.py`
4. Add secret `OPENAI_API_KEY` in app settings

---

## Option C — Render (permanent free tier)

1. Push folder to GitHub
2. https://dashboard.render.com → New → Blueprint
3. Point to `render.yaml` in this folder
4. Add `OPENAI_API_KEY` env var

---

## Run locally

```powershell
cd streamlit_deploy
python -m pip install -r requirements.txt
python -m streamlit run streamlit_app.py
```

Open http://localhost:8501
