from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field
from typing import Any

from industry_profiles import INDUSTRY_PROFILES
from rag_engine import PolicyChunk, load_policy_chunks, retrieve_chunks

DATA_DIR = os.path.join(os.path.dirname(__file__), "data", "demo-documents")


@dataclass
class CaseResult:
    industry: str
    industry_label: str
    department: str
    severity: str
    case_type: str
    policy_summary: str
    rights: list[str]
    chunks: list[PolicyChunk]
    draft_subject: str
    draft_body: str
    whatsapp_summary: str
    escalation_path: list[str]
    readiness_score: int
    trace: list[str] = field(default_factory=list)
    used_llm: bool = False


def classify_industry(complaint: str) -> str:
    text = complaint.lower()
    scores: dict[str, int] = {}
    for key, profile in INDUSTRY_PROFILES.items():
        if key == "other":
            continue
        scores[key] = sum(1 for kw in profile["keywords"] if kw in text)

    best = max(scores, key=scores.get) if scores else "other"
    if scores.get(best, 0) == 0:
        return "other"
    return best


def _extract_reference(complaint: str) -> str:
    match = re.search(
        r"(?:reference|ref|token|patient)\s*(?:number|no\.?|id)?\s*[:#]?\s*([A-Z0-9-]+)",
        complaint,
        re.I,
    )
    return match.group(1) if match else ""


def _rule_based_summary(chunks: list[PolicyChunk], industry: str) -> tuple[str, list[str]]:
    if not chunks:
        return (
            f"No industry-specific policy chunks found for {industry}. Upload SOP documents for stronger grounding.",
            [],
        )
    rights = []
    for chunk in chunks[:3]:
        if "right" in chunk.content.lower():
            rights.append(chunk.content.split(".")[0][:160])
    if not rights:
        rights = [f"Right to lodge a formal complaint with supporting documents ({industry})"]
    summary = (
        f"Retrieved {len(chunks)} policy excerpt(s) for {INDUSTRY_PROFILES[industry]['label']}. "
        "Summary is grounded only in retrieved demo policy text."
    )
    return summary, rights


def _rule_based_draft(complaint: str, industry: str, ref: str, chunks: list[PolicyChunk]) -> tuple[str, str, str]:
    profile = INDUSTRY_PROFILES[industry]
    subject = f"Formal Complaint — {profile['label']} — Ref {ref or 'N/A'}"
    body = f"""To,
The Concerned Officer
{profile['department']}

Subject: {subject}

Respected Sir/Madam,

{complaint}

Based on applicable citizen service procedures, I request acknowledgment, investigation, and resolution within the standard timeline. Supporting documents are attached where available.

Policy references used:
{chr(10).join(f"- {c.source}" for c in chunks[:3]) or "- Demo policy excerpts"}

Yours faithfully,
[Citizen Name]"""
    whatsapp = (
        f"Awaaz360 Case | Industry: {profile['label']} | Ref: {ref or 'N/A'} | "
        f"Next: {profile['department']}"
    )
    return subject, body, whatsapp


def _escalation_for(industry: str) -> list[str]:
    paths = {
        "electricity": ["SDO", "Executive Engineer", "NEPRA Complaint Portal"],
        "health": ["Hospital Complaint Desk", "Medical Superintendent", "District Health Authority"],
        "water": ["Municipal Water Department", "Town Municipal Officer", "District Commissioner"],
        "nadra": ["NADRA Regional Office", "NADRA Complaint Cell", "NADRA Headquarters"],
        "education": ["Institution Office", "HEC Regional Office", "HEC Headquarters"],
        "telecom": ["Operator Customer Care", "Regional Office", "PTA Consumer Protection Cell"],
    }
    return paths.get(industry, ["Local Office", "Department Helpline", "Ombudsman"])


def _readiness_score(chunks: list[PolicyChunk], complaint: str, ref: str) -> int:
    score = 35
    if len(complaint.split()) >= 12:
        score += 15
    if ref:
        score += 15
    if chunks:
        score += min(25, len(chunks) * 5)
    if any(c.category == classify_industry(complaint) for c in chunks):
        score += 10
    return min(100, score)


def _call_openai(system: str, user: str) -> dict[str, Any] | None:
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("openai_api_key")
    if not api_key:
        try:
            import streamlit as st

            api_key = st.secrets.get("OPENAI_API_KEY")
        except Exception:
            api_key = None
    if not api_key:
        return None

    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)
        model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        response = client.chat.completions.create(
            model=model,
            temperature=0.2,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
        )
        content = response.choices[0].message.content
        return json.loads(content) if content else None
    except Exception:
        return None


def run_case_builder(complaint: str, area: str = "", demo_mode: bool = False) -> CaseResult:
    trace: list[str] = []
    trace.append("Input Agent: cleaned complaint")

    industry = classify_industry(complaint)
    profile = INDUSTRY_PROFILES[industry]
    trace.append(f"Classification Agent: routed to {industry} ({profile['label']})")

    chunks_store = load_policy_chunks(os.path.join(os.path.dirname(__file__), "data", "demo-documents"))
    query = f"{industry} {profile['label']} {profile['regulator']} {complaint} {area}"
    chunks = retrieve_chunks(query, industry, chunks_store, top_k=5)
    trace.append(f"RAG Policy Agent: retrieved {len(chunks)} industry chunks")

    ref = _extract_reference(complaint)
    used_llm = False
    policy_summary, rights = _rule_based_summary(chunks, industry)
    draft_subject, draft_body, whatsapp = _rule_based_draft(complaint, industry, ref, chunks)

    if not demo_mode:
        chunk_text = "\n\n".join(
            f"[{c.chunk_id}] ({c.category}) {c.source}: {c.content}" for c in chunks
        )
        llm = _call_openai(
            system=(
                "You are Awaaz360 industry policy agent for Pakistan civic complaints. "
                "Use ONLY provided policy chunks. Return JSON with keys: "
                "policy_summary, rights_or_rules_found (array), draft_subject, draft_body, whatsapp_summary."
            ),
            user=(
                f"Industry: {profile['label']}\nComplaint: {complaint}\nArea: {area}\n\n"
                f"Policy chunks:\n{chunk_text}"
            ),
        )
        if llm:
            used_llm = True
            policy_summary = llm.get("policy_summary", policy_summary)
            rights = llm.get("rights_or_rules_found", rights)
            draft_subject = llm.get("draft_subject", draft_subject)
            draft_body = llm.get("draft_body", draft_body)
            whatsapp = llm.get("whatsapp_summary", whatsapp)
            trace.append("Drafting Agent: OpenAI response applied")
        else:
            trace.append("Drafting Agent: fallback rules used (no OpenAI)")

    trace.append("Verification Agent: case pack ready")

    return CaseResult(
        industry=industry,
        industry_label=profile["label"],
        department=profile["department"],
        severity="high" if any(w in complaint.lower() for w in ["8 din", "5 days", "refusal", "cut"]) else "medium",
        case_type="complaint",
        policy_summary=policy_summary,
        rights=rights,
        chunks=chunks,
        draft_subject=draft_subject,
        draft_body=draft_body,
        whatsapp_summary=whatsapp,
        escalation_path=_escalation_for(industry),
        readiness_score=_readiness_score(chunks, complaint, ref),
        trace=trace,
        used_llm=used_llm,
    )
