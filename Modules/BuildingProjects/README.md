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
- **Customer page**: the customer's projects appear under their details.
- Types and trades are lists you edit. Records are archived, never deleted.

Screens in English and French. Requires InvoiceShelf 3.0.0-alpha.17 or later.

## Install

Copy this folder to `Modules/BuildingProjects` in your InvoiceShelf, then:

```bash
php artisan install:module BuildingProjects 0.3.0
```

If routes are cached (production images), restart the application afterwards.

| Setting | Default | Role |
|---|---|---|
| `BUILDING_PROJECTS_REGISTRATION` | `free` | `siret` checks French SIRET numbers |
| `BUILDING_PROJECTS_INSURANCE_WARNING_DAYS` | `30` | Days before the end date from which an insurance is flagged |
| `BUILDING_PROJECTS_DISK` | `local` | Private disk for the documents. Never use a public one |
| `BUILDING_PROJECTS_MAIL_COLOR` | `#1f2937` | Button of the emails, as `#rrggbb` |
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

InvoiceShelf does not let modules register portal pages yet: this module adds its own to the portal's
router and menu. If an update moves them, a test fails.

## Good to know

Answers of contractors, and of anyone else outside, are recorded by your team. Files are PDF, images, Word, Excel, OpenDocument and DWG/DXF; there is no virus scan.
Uninstalling the module with its data deletes the files.

Limit: the customer list offers the first 1,000 customers, by name.

## Licence

AGPL-3.0-only.
