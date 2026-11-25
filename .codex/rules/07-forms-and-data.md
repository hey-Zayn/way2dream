# Forms and data
- One Zod schema per form in `features/<x>/schemas`, shared by client and server.
- Booking wizard: 7 steps, step schemas composed into one final schema; progress persisted in a reducer.
- Server Action returns a typed result: `{ ok: true, id } | { ok: false, fieldErrors }`.
- On submit: save → email applicant → email consultancy (queue via BullMQ) → return reference ID.
- Slot booking uses a DB transaction + unique constraint to prevent double booking.
- Show inline field errors, preserve input on failure, disable submit while pending.