# Reviewing drafts

Read the drafts with `list_emails` (the 40 most recent). Look at each first email (`kind` is `pitch`) before you tell the person it is ready.

## What a good first email does

- Gives **one specific reason** this page made the sender think of the business. It mentions something that is really on the page.
- Names the business once and gives the website once, as a plain address.
- Makes **one ask**, the same as the brief's `ask`. Only asks whether they are open to it.
- Is three to six short sentences.
- Says nothing the profile and brief do not support.

## Check each draft

- [ ] The reason refers to the page's real content, not to its general topic.
- [ ] The ask matches the campaign's `ask`, and there is only one.
- [ ] No number, customer, result or feature that is not in the profile.
- [ ] No booking link, price or discount.
- [ ] No sentence that sounds like a template ("I hope this finds you well", "I came across your amazing blog").
- [ ] No mention that AI or a tool wrote it, and no mention of Reachloom. Emails never say that, and the app drops drafts that do.
- [ ] No invented name, role or company detail about the person.

## The app's own draft check

The app refuses a first email that has: a subject longer than 150 characters or on more than one line, a body outside 40 to 4000 characters, a placeholder that was not filled in, or a link to any site other than the workspace's own site, its booking link, or the page's own domain. `edit_draft` and `draft_reply` go through the same check.

## If a draft is weak

1. **One draft is weak:** fix it with `edit_draft` (`emailId`, and the full new `subject` and `body`). It stays a draft. Add only facts you were given.
2. **Several drafts are weak in the same way:** the cause is the brief or the profile. Fix it (`update_brief`, `update_workspace`), tell the person what you changed, and offer to delete the weak drafts with `delete_draft` and write them again with `write_emails`. Delete only if the person agrees. Drafts the person wrote are never deleted.
3. **The page is a poor fit:** the writer may already have set it aside. Do not force an email for it. Offer to remove it with `delete_pages` if the person wants.
4. **The drafts are good:** say so, and hand over.

Drafts only exist for pages that have a contact address. If `list_pages` shows pages without one, say so. `find_emails` looks for one, and `update_page_contact` saves an address you read on the page or its site, or that the person gave you. Never guess one.

## Before anything can send

The person reviews drafts under **Inbox, then Drafts**. Use `approve_emails` or switch the campaign on only when they ask.

If `get_status` shows no mailbox, or `gmail: "not connected"`, tell the person to connect one first in **Settings → Mailbox**:

- Gmail and Outlook: <https://docs.reachloom.app/publishing/mailbox>
- Your own SMTP service: <https://docs.reachloom.app/publishing/smtp>
- Amazon SES, with ready Terraform files: <https://github.com/reachloom/terraform-examples>

New mailboxes warm up, so a first day sends fewer emails than the daily limit.
