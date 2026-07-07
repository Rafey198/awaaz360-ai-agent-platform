import streamlit as st

from agent_core import run_case_builder

st.set_page_config(
    page_title="Awaaz360 Industry Agent",
    page_icon="🏛️",
    layout="wide",
)

st.markdown(
    """
    <style>
    .main { background: linear-gradient(180deg, #0b1220 0%, #111827 100%); }
    .hero { padding: 1rem 0 0.5rem 0; }
    .metric-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; }
    </style>
    """,
    unsafe_allow_html=True,
)

DEMO_COMPLAINTS = {
    "Electricity — disconnection": (
        "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal."
    ),
    "Telecom — internet outage": (
        "PTCL internet is down for 5 days and billing still charged. Complaint ref PT-77821. Area Gulshan Karachi."
    ),
    "Health — medicine refusal": (
        "DHQ Hospital pharmacy refused prescribed medicine. Patient ID HSP-441, token OPD-9921. Had to buy from private pharmacy."
    ),
}

with st.sidebar:
    st.title("Awaaz360")
    st.caption("Industry-wise RAG civic case builder")
    demo_mode = st.toggle("Demo mode (skip OpenAI)", value=False)
    st.divider()
    st.markdown("**Supported industries**")
    for label in [
        "Electricity",
        "Telecom",
        "Health",
        "Water",
        "NADRA",
        "Education",
        "Municipal",
    ]:
        st.markdown(f"- {label}")

st.markdown('<div class="hero"><h1>🏛️ Awaaz360 Industry Agent</h1></div>', unsafe_allow_html=True)
st.write("From citizen voice to verified, policy-backed case file — routed by industry with RAG.")

col1, col2 = st.columns([2, 1])

with col1:
    if "complaint_text" not in st.session_state:
        st.session_state.complaint_text = ""

    complaint = st.text_area(
        "Describe your civic complaint",
        height=160,
        placeholder="Type complaint in English, Urdu, or Roman Urdu...",
        key="complaint_text",
    )
    area = st.text_input("Area / City (optional)", placeholder="e.g. Gulshan-e-Iqbal, Karachi")

with col2:
    st.subheader("Quick demos")
    for label, text in DEMO_COMPLAINTS.items():
        if st.button(label, use_container_width=True):
            st.session_state.complaint_text = text
            st.rerun()

run = st.button("Build Case File", type="primary", use_container_width=False)

if run:
    if not complaint.strip():
        st.error("Please enter a complaint.")
    else:
        with st.spinner("Running industry agents: Classify → RAG → Draft → Verify..."):
            result = run_case_builder(complaint.strip(), area.strip(), demo_mode=demo_mode)

        st.success("Case file generated")

        m1, m2, m3, m4 = st.columns(4)
        m1.metric("Industry", result.industry_label)
        m2.metric("Readiness", f"{result.readiness_score}/100")
        m3.metric("RAG Chunks", len(result.chunks))
        m4.metric("LLM", "OpenAI" if result.used_llm else "Rules")

        tab1, tab2, tab3, tab4 = st.tabs(["Summary", "RAG Policy", "Draft", "Agent Trace"])

        with tab1:
            st.subheader("Case Summary")
            st.write(f"**Department:** {result.department}")
            st.write(f"**Severity:** {result.severity} | **Type:** {result.case_type}")
            st.write(f"**Policy summary:** {result.policy_summary}")
            if result.rights:
                st.markdown("**Rights / rules found**")
                for right in result.rights:
                    st.markdown(f"- {right}")
            st.markdown("**Escalation path**")
            st.write(" → ".join(result.escalation_path))

        with tab2:
            st.subheader("Industry RAG Chunks")
            if not result.chunks:
                st.warning("No policy chunks retrieved for this industry.")
            for chunk in result.chunks:
                with st.expander(
                    f"{chunk.source} — {int(chunk.relevance_score * 100)}% relevant ({chunk.category})"
                ):
                    st.write(chunk.content)

        with tab3:
            st.subheader(result.draft_subject)
            st.text_area("Formal complaint draft", result.draft_body, height=320)
            st.info(result.whatsapp_summary)

        with tab4:
            for step in result.trace:
                st.markdown(f"- ✅ {step}")

st.caption("Built for National AI Hackathon 2026 · Demo policy excerpts only")
