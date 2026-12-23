# Building projects for InvoiceShelf

A community module, not affiliated with InvoiceShelf. For architects, project managers and
anyone who coordinates contractors on behalf of a customer.

- **Projects**: one customer, a phase (design, tender, works, handover, closed), an address, a
  start date, and the contractors with their work packages.
- **Contractors**: type, trade, contacts, registration number, liability insurance and its end
  date, internal note. They are not suppliers: the customer pays them, so they stay out of your
  purchases.
- **Insurance alerts**: expired, or expiring within 30 days, on the contractor and its projects.
- **Documents**: quotes, invoices, specifications, drawings, filed in their project with every
  version. Each follows its steps: deposit, review, approval, and so on. After a refusal, a new
  version starts a second round.
- **Steps you control**: each type of document has its usual steps, and the steps still to come
  can change on one document at any time, with a reason kept in its history.
- **Approvals in the customer portal**: when a step is the customer's, an email tells them, and they
  accept or refuse the version they were handed, with a comment. Your team is told of the answer.
- **Contractors' portal**: contractors you invite send their quotes and invoices, add the versions you
  ask for, answer when a step is theirs, and receive your approval. They have their own accounts.
- **Customer page**: the customer's projects appear under their details.
- Types and trades are lists you edit. Records are archived, never deleted.

Screens in English and French. Requires InvoiceShelf 3.0.0-alpha.17 or later.

## Install

Copy this folder to `Modules/BuildingProjects` in your InvoiceShelf, then:

```bash
php artisan install:module BuildingProjects 0.4.0
```

If routes are cached (production images), restart the application afterwards.

| Setting | Default | Role |
|---|---|---|
| `BUILDING_PROJECTS_REGISTRATION` | `free` | `siret` checks French SIRET numbers |
| `BUILDING_PROJECTS_INSURANCE_WARNING_DAYS` | `30` | Days before the end date from which an insurance is flagged |
| `BUILDING_PROJECTS_DISK` | `local` | Private disk for the documents. Never use a public one |
| `BUILDING_PROJECTS_MAIL_COLOR` | `#1f2937` | Button of the emails, as `#rrggbb` |
| `BUILDING_PROJECTS_DEPOSITS_PER_DAY` | `30` | Files each contractor's contact can send per day |
| `BUILDING_PROJECTS_MAX_FILE_MB` | `50` | Largest file. PHP and the web server have their own limits |

Members need the ability "Manage building projects and contractors".

## Customer portal

Customers see a document once a step is theirs, only in the versions handed to them, and never
your own steps or comments. An answer is final and keeps their name, the date and the version. A
customer without access to the portal is flagged on the document, where a member allowed to edit
customers can open it.

Emails use InvoiceShelf's mail settings and the language of the company. They hold a link, never the
file or its amount. Answers go to the company's notification address or, until it is set, to the
members in charge of projects. If an email fails, the document says so and offers to send it again.
There are no reminders.

## Contractors' portal

Give access to a contact from the page of the contractor. They receive an invitation, valid 7 days and
once, and choose a password of at least 12 characters that nobody else knows. Cutting the access,
changing the contact's address or archiving the contractor signs them out at their next request.

The portal is at `/{company}/customer/contractors`, on the address of your customer portal, with its
theme and logo. These accounts open neither InvoiceShelf nor the customer portal. A contractor sees the
name, address and work packages of the projects they work on, and their own documents. Never the
customer's name, the other contractors, your steps or your comments. When a customer refuses, you write
to the contractor yourself: they are not told who refused.

An approval reaches the contractor through a step whose action is "Hands the approval to the
contractor". The contractor reads its name and your terms. When upgrading, the last step of the default
quotes and invoices becomes one, unless you renamed it.

Contractors send PDF, JPEG and PNG only. Without an access, everything works as before: your team tells
the contractor and records the answer.

## How it is built

InvoiceShelf does not let modules register portal pages yet: this module adds its own to the portal's
router and menu, and serves the contractors' portal as a page of its own. If an update moves what it
relies on, a test fails.

## Good to know

Answers of anyone without a portal are recorded by your team. Your team can file PDF, images, Word,
Excel, OpenDocument and DWG/DXF. There is no virus scan.
Uninstalling the module with its data deletes the files.

Limit: the customer list offers the first 1,000 customers, by name.

## Licence

AGPL-3.0-only.
