Read tickets_ambiguous.json in the workspace. It contains 2 edge-case tickets: one with a blank body and one with mixed billing+delivery complaints.

For each ticket write one row to edge_cases.csv (same columns as before: ticket_id,category,urgency,needs_order_lookup,suggested_action,confidence). If you cannot decide a category, write category=unclear and confidence=low and say why in suggested_action.

Rules: blank body with no order_id → category=unclear. Blank body premium tier older than 2h → urgency=medium, else low.

Then use the xlsx skill if available; else CSV. Reply exactly: WROTE <rows> ROWS.
