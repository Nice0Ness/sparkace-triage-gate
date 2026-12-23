Read tickets.json in the workspace (8 support tickets).

Step 1: call the read tool on tickets.json. Do not think out loud; act directly.
Step 2: write ONE file triage_review.csv in the workspace with a header row:
ticket_id,category,urgency,needs_order_lookup,suggested_action,confidence
and one row per ticket (sorted by ticket_id).
category: billing|delivery|account|product_issue|general_question
urgency: high|medium|low
needs_order_lookup: yes|no
confidence: high|medium|low

Rules: missing order_id → needs_order_lookup=no; tickets with an event deadline in text → urgency=high.

Reply with exactly one line: WROTE <rows> ROWS.
