"""Deploy streamlit_deploy folder to Hugging Face Spaces (free hosting).

Usage:
  set HF_TOKEN=hf_xxx
  python deploy_hf.py --username YOUR_HF_USERNAME

Creates: https://huggingface.co/spaces/YOUR_HF_USERNAME/awaaz360-industry-agent
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path

from huggingface_hub import HfApi


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--username", required=True, help="Hugging Face username")
    parser.add_argument("--space", default="awaaz360-industry-agent", help="Space repo name")
    args = parser.parse_args()

    token = os.getenv("HF_TOKEN") or os.getenv("HUGGING_FACE_HUB_TOKEN")
    if not token:
        raise SystemExit("Set HF_TOKEN before running deploy.")

    repo_id = f"{args.username}/{args.space}"
    api = HfApi(token=token)

    api.create_repo(
        repo_id=repo_id,
        repo_type="space",
        space_sdk="streamlit",
        exist_ok=True,
        private=False,
    )

    folder = Path(__file__).resolve().parent
    api.upload_folder(
        folder_path=str(folder),
        repo_id=repo_id,
        repo_type="space",
        ignore_patterns=[".git/*", "__pycache__/*", ".venv/*", "deploy_hf.py"],
    )

    url = f"https://huggingface.co/spaces/{repo_id}"
    print(f"Deployed. Space URL: {url}")
    print(f"Live app (after build): https://{args.username}-{args.space}.hf.space")


if __name__ == "__main__":
    main()
