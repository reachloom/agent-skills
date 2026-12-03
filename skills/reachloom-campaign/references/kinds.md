# Kinds of campaign

Pass one of these as `kind` to `create_campaign`. Each campaign has one kind and one ask.

| `kind` | The ask | Pages to look for | Not these |
| --- | --- | --- | --- |
| `docs` | A mention with a link inside an article that is already published | Blog posts and tutorials on independent blogs and company sites, on a topic the product really helps with | Lists on GitHub, directories, forums |
| `list` | A new entry in an existing curated list | Maintained lists the product belongs in: "awesome" lists, resource pages, tool directories, "free tools for ..." collections, with an owner who accepts additions | Ordinary blog articles |
| `guest` | An article you write for their publication | Blogs and publications that accept outside authors | Paid guest posts, content farms |
| `review` | They try the product and review it | Writers who review tools of this kind | Paid reviews, ratings directories |
| `podcast` | A guest spot on their show | Shows in the product's space that interview people and still publish | Lists of podcasts, shows that charge guests |
| `partner` | A partnership or integration | Products that serve the same people without competing | Competitors |
| `opensource` | Share an open-source project. Only for a product that is open source | Developer newsletters, blogs and lists that feature such projects | Paid sponsorships, code hosting pages |
| `call` | A short call | People or small companies who would plausibly use the product or work with its maker. Say what the call is about | Large enterprises, competitors |
| `custom` | Anything else | Whatever the person says | |

## Picking the kind

- "Get a mention in blog posts" or "backlinks from articles" is `docs`.
- "Get listed" or "get into awesome lists" is `list`.
- "Write guest posts" is `guest`. "Get reviewed" is `review`. "Be on podcasts" is `podcast`. "Find partners" or "integrations" is `partner`.
- "Promote our open-source project" is `opensource`.
- "Talk to potential users" is `call`.
- If it is none of these, use `custom`, and write the `ask` and `target` very clearly. The search has no built-in idea of what you want.

## Default asks

The app has a default ask for each kind. Use your own when you can, since it can name the page or the list.

| `kind` | Default ask |
| --- | --- |
| `docs` | Mention us in your blog post, with a link. |
| `list` | Add us to your list. |
| `guest` | Let us write a guest article for your blog. |
| `review` | Try our product and review it. |
| `podcast` | Have our founder as a guest on your show. |
| `partner` | Talk about a partnership or integration between our products. |
| `opensource` | Share our open-source project with your readers. |
| `call` | Have a short 20-minute call with us. |
| `custom` | (none, you must write one) |

## One page or the whole site

By default a campaign promotes the whole site. To promote one page, pass `contentAssetId` from `list_content`. Then:

- the search and the emails are about that page,
- only a link to that page counts as a win (a link to the home page does not).

`list_content` only shows pages the app found from the site's feeds and sitemaps. Adding a feed or sitemap is done in the app, under Content. If the list is empty, tell the person.
