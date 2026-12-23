# Building projects for InvoiceShelf

A community module, not affiliated with InvoiceShelf. For architects, project managers and
anyone who coordinates contractors on behalf of a customer.

- **Projects**: one customer, a phase (design, tender, works, handover, closed), an address, a
  start date, and the contractors with their work packages.
- **Contractors**: type, trade, contacts, registration number, liability insurance and its end
  date, internal note. They are not suppliers: the customer pays them, so they stay out of your
  purchases.
- **Insurance alerts**: expired, or expiring within 30 days, on the contractor and its projects.
- **Customer page**: the customer's projects appear under their details.
- Types and trades are lists you edit. Records are archived, never deleted.

Screens in English and French. Requires InvoiceShelf 3.0.0-alpha.17 or later.

## Install

Copy this folder to `Modules/BuildingProjects` in your InvoiceShelf, then:

```bash
php artisan install:module BuildingProjects 0.1.0
```

If routes are cached (production images), restart the application afterwards.

| Setting | Default | Role |
|---|---|---|
| `BUILDING_PROJECTS_REGISTRATION` | `free` | `siret` checks French SIRET numbers |
| `BUILDING_PROJECTS_INSURANCE_WARNING_DAYS` | `30` | Days before the end date from which an insurance is flagged |

Members need the ability "Manage building projects and contractors".

Limit: the customer list offers the first 1,000 customers, by name.

## Licence

AGPL-3.0-only.
