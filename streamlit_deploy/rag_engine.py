from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path

from industry_profiles import DOC_CATEGORY_MAP


@dataclass
class PolicyChunk:
    chunk_id: str
    source: str
    category: str
    content: str
    relevance_score: float


def _tokenize(text: str) -> list[str]:
    return [t for t in re.sub(r"[^a-z0-9\s-]", " ", text.lower()).split() if len(t) > 2]


def _chunk_text(source: str, category: str, text: str, prefix: str) -> list[PolicyChunk]:
    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    chunks: list[PolicyChunk] = []
    for i, para in enumerate(paragraphs, start=1):
        chunks.append(
            PolicyChunk(
                chunk_id=f"{prefix}_{i:03d}",
                source=source,
                category=category,
                content=para,
                relevance_score=0.0,
            )
        )
    return chunks


def load_policy_chunks(data_dir: Path | str) -> list[PolicyChunk]:
    data_path = Path(data_dir)
    all_chunks: list[PolicyChunk] = []
    for file_path in sorted(data_path.glob("*.txt")):
        category = DOC_CATEGORY_MAP.get(file_path.name, "other")
        text = file_path.read_text(encoding="utf-8")
        source = file_path.stem.replace("-", " ").title() + " (Demo)"
        prefix = file_path.stem.split("-")[0]
        all_chunks.extend(_chunk_text(source, category, text, prefix))
    return all_chunks


def retrieve_chunks(
    query: str,
    category: str,
    chunks: list[PolicyChunk],
    top_k: int = 5,
) -> list[PolicyChunk]:
    query_tokens = _tokenize(query)
    scored: list[PolicyChunk] = []

    for chunk in chunks:
        content_tokens = set(_tokenize(chunk.content))
        boost = 0.35 if chunk.category == category else (-0.15 if category != "other" else 0.0)
        score = boost
        for token in query_tokens:
            if token in content_tokens:
                score += 2
            if token in chunk.content.lower():
                score += 0.5

        max_possible = max(len(query_tokens) * 2.5 + abs(boost), 1)
        relevance = min(1.0, max(0.0, score / max_possible))
        if relevance > 0.05 or chunk.category == category:
            scored.append(
                PolicyChunk(
                    chunk_id=chunk.chunk_id,
                    source=chunk.source,
                    category=chunk.category,
                    content=chunk.content,
                    relevance_score=relevance,
                )
            )

    category_matches = [c for c in scored if c.category == category]
    if len(category_matches) >= 2:
        pool = category_matches
    else:
        pool = scored

    pool.sort(key=lambda c: c.relevance_score, reverse=True)
    return pool[:top_k]
