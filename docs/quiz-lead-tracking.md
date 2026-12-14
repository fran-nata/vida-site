# Lead tracking for the quote tool

The quote tool (vitres-quiz.vibepreview.com) is a separate app shown in a frame on the
homepage. The website cannot see what happens inside it, so the tool has to say when a
form was sent successfully. Until it does, `generate_lead` is never recorded.

## Change to make in the quote tool

Paste this request into the tool's builder:

> After the "Vida Vitres - Website Form" (id `vida-vitres-website-quiz`) has been submitted
> successfully, and only on success, run:
> `window.parent.postMessage({ type: 'vv-quiz-lead' }, '*');`
> Send no other data in that message. Do not change anything else.

The message carries no personal information. The website accepts it only from
https://vitres-quiz.vibepreview.com and records `generate_lead` once, with `form_location`.

## Test

1. Open https://vidavitres.com/?ga_debug=1 and send a test request.
2. In GA4, open Admin > DebugView. You should see `quote_start` and `generate_lead`.
3. Click a phone number: `click_phone` should appear.
