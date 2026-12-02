# Example: a call campaign (`call`)

Fictional. Northbeam is described in the [workspace example](../../reachloom-workspace/examples/northbeam.md).

## What the person said

> I want to talk to Shopify store owners whose store is slow. A call, not a pitch.

## The brief

```yaml brief
kind: call
name: Slow Shopify stores
ask: Have a short 20-minute call with us about your store's speed.
target: Owners and founders of Shopify stores with 50 to 500 products, whose store has a visibly heavy home page or slow product pages. Small brands, not large retailers. Write to the owner or the person who runs the store.
angle: Northbeam fixes the three usual causes of a slow Shopify store: heavy images, slow theme code and too many apps. It starts with a paid audit and works at a fixed price. It has done about 60 stores.
exclusions: Large retailers and brands with an in-house team. Other speed agencies and Shopify app makers. Stores on other platforms. Stores that look closed or abandoned.
```

## The call

`create_campaign` with `kind: "call"` and the four parts. Then `get_task`, `list_pages`, and a small `write_emails`.

## Why this works

- The ask says what the call is about. A bare "have a call" gives the writer nothing to explain.
- `angle` states the paid audit and the fixed price as facts, so the first email does not promise something free.
- The brief does not promise results. The profile also says not to.
- No booking link in the ask. The first email never carries one. Replies use the booking link set in the app.
