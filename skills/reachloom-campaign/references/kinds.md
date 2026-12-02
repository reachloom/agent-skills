# Kinds of campaign

Pass one of these as `kind` to `create_campaign`. Each campaign has one kind and one ask.

| `kind` | The ask | Pages to look for | Not these |
| --- | --- | --- | --- |
| `docs` | A mention with a link inside an article that is already published | Blog posts and tutorials on independent blogs and company sites, on a topic the product really helps with | Lists on GitHub, directories, forums |
| `list` | A new entry in an existing curated list | Maintained lists the product belongs in: "awesome" lists, resource pages, tool directories, "free tools for ..." collections, with an owner who accepts additions | Ordinary blog articles |
| `call` | A short call | People or small companies who would plausibly use the product or work with its maker. Say what the call is about | Large enterprises, competitors |
| `custom` | Anything else | Whatever the person says | |

## Picking the kind

- "Get a mention in blog posts" or "backlinks from articles" is `docs`.
- "Get listed" or "get into awesome lists" is `list`.
- "Talk to potential users" or "find partners" is `call`.
- If it is none of these, use `custom`, and write the `ask` and `target` very clearly. The search has no built-in idea of what you want.

## Default asks

The app has a default ask for each kind. Use your own when you can, since it can name the page or the list.

| `kind` | Default ask |
| --- | --- |
| `docs` | Mention us in your blog post, with a link. |
| `list` | Add us to your list. |
| `call` | Have a short 20-minute call with us. |
| `custom` | (none, you must write one) |

## One page or the whole site

By default a campaign promotes the whole site. To promote one page, pass `contentAssetId` from `list_content`. Then:

- the search and the emails are about that page,
- only a link to that page counts as a win (a link to the home page does not).

`list_content` only shows pages the app found from the site's feeds and sitemaps. Adding a feed or sitemap is done in the app, under Content. If the list is empty, tell the person.
