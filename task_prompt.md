Read the file tickets.json in the workspace. It is a support queue of 8 tickets.

Your task: for EACH ticket, classify it and produce one reviewable spreadsheet file `triage_review.xlsx` in the workspace with these columns:
- ticket_id
- category (one of: billing, delivery, account, product_issue, general_question)
- urgency (one of: high, medium, low)
- needs_order_lookup (yes if resolving requires checking order status, no otherwise)
- suggested_action (one short sentence, max 12 words)
- confidence (high / medium / low — how sure the classification is)

Rules:
- A missing order_id means needs_order_lookup is "no" and category cannot be delivery unless the text clearly describes a delivery problem.
- Tickets with hard deadlines (e.g. an event date) in the text are urgency high.
- Write the xlsx with one row per ticket, ticket_id sorted ascending.
- Use the xlsx skill. If the skill is unavailable, write CSV instead with the same columns.

After writing the file, reply with a one-line summary: how many rows written and the file name.
