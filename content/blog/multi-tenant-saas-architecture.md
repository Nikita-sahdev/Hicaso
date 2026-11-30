---
headline: Multi-tenant SaaS architecture: shared database, schema per tenant or database per tenant
seoTitle: Multi-Tenant SaaS Architecture Models Compared — Hicaso
description: Compare the three multi-tenant SaaS data models, shared database, schema per tenant and database per tenant, on isolation, cost and effort.
category: web
date: 2027-02-03
keyword: multi tenant saas
---

Multi-tenant SaaS means one running application serves many customers, called tenants, and keeps each tenant's data separate. There are three common ways to store that data: a shared database with a tenant ID on every row, a separate schema for each tenant, or a separate database for each tenant. They trade off isolation, cost and operational effort.

For most new products the shared database with a tenant ID is the right start. The other two make sense when customers demand stronger separation or when a few tenants are much larger than the rest. This post explains each model so you can choose and know what you would be giving up.

## What "tenant" means

A tenant is a customer organization with its own users and data. In a project tool, each company is a tenant. In a clinic system, each clinic is. Users belong to a tenant, and every request must be tied to exactly one tenant before any data is read or written.

Multi-tenancy is about sharing the application and infrastructure. The alternative, single-tenant, runs a separate copy of the whole application for each customer. That gives strong separation but is costly to run and slow to update, because each deployment must be upgraded.

## Model 1: shared database, shared schema

All tenants live in the same tables. Every tenant-owned table has a `tenant_id` column (or `organization_id`), and every query filters by it.

**Strengths**

- Lowest cost: one database, one set of tables.
- Simple deployments and migrations. One schema change applies to everyone.
- Easy to build analytics across all tenants.
- Scales to many small tenants without extra infrastructure per tenant.

**Weaknesses**

- A missing filter in one query can expose another tenant's data. This is the main risk.
- One heavy tenant can slow the database for the others, often called the noisy neighbor problem.
- Per-tenant backup, restore and deletion need careful queries, since data is mixed in shared tables.

**Reducing the risk**

You can make mistakes harder instead of relying on every developer to remember the filter:

- Use a data access layer or ORM scope that adds the tenant filter automatically.
- In PostgreSQL, use row-level security policies, which make the database itself enforce the tenant filter based on a session setting.
- Add automated tests that create two tenants and assert that one cannot read the other's records through every endpoint.
- Include `tenant_id` in composite indexes and unique constraints, so uniqueness is per tenant.

## Model 2: shared database, schema per tenant

Each tenant gets its own schema inside one database, with its own copy of the tables. PostgreSQL schemas are the typical example.

**Strengths**

- Stronger logical separation. A query in one tenant's schema cannot accidentally read another's rows.
- Per-tenant backup and export are easier, since the data is grouped.
- Some tenant-specific customization is possible, such as extra columns.

**Weaknesses**

- Migrations run once per tenant. With a large number of tenants, schema changes take longer and can partly fail, leaving tenants on different versions.
- Large numbers of schemas and tables can strain database tooling and catalogs.
- Cross-tenant reporting needs queries across schemas.
- Connection handling is more complex, since each request must set the correct schema.

This model fits products with a moderate number of tenants that want stronger separation without paying for a database each.

## Model 3: database per tenant

Each tenant has its own database, and the application connects to the right one for each request.

**Strengths**

- The strongest isolation. A query bug cannot cross databases.
- A heavy tenant does not slow others, and you can place large tenants on bigger machines.
- Simple per-tenant backup, restore, export and deletion. This helps with data residency, where a tenant's data must stay in a specific region.
- Easy to offer a dedicated or private deployment to a large customer.

**Weaknesses**

- Highest cost and operational load: many databases to monitor, back up and upgrade.
- Migrations must be orchestrated across every database.
- Connection pooling is harder when you have many databases.
- Cross-tenant analytics need data to be gathered into a separate store.

## Comparison

| | Shared schema | Schema per tenant | Database per tenant |
|---|---|---|---|
| Isolation | Logical, by row filter | Stronger, by schema | Strongest, by database |
| Cost per tenant | Lowest | Moderate | Highest |
| Migration effort | One change | One per tenant | One per database |
| Noisy neighbor risk | Highest | Shared database load | Lowest |
| Per-tenant restore | Hard | Easier | Easiest |
| Many small tenants | Good fit | Workable | Costly |

## Hybrid designs

You are not locked into one model. A common pattern is to start with a shared schema for everyone and move specific tenants, such as a large enterprise or one with data residency needs, to their own database. This works only if the application resolves the connection by tenant from the beginning. Build a single place in the code that answers the question "which database and schema does this tenant use?", even if the answer is always the same on day one.

## Other layers to plan for

The database is only part of tenant isolation.

- **Tenant identification.** Decide how each request names its tenant: a subdomain such as `acme.yourapp.com`, a path, or a value in the user's session. Resolve it once, early, and never trust a tenant ID sent by the client without checking the user belongs to it.
- **Files and storage.** Put tenant ID in object storage paths and check access on every download. Use signed, expiring URLs.
- **Caching.** Include the tenant in every cache key. A cache without it is a classic data leak.
- **Background jobs.** Jobs must carry the tenant context and run with the same filters as web requests.
- **Search indexes and analytics.** Filter by tenant here too.
- **Logging.** Record the tenant on log lines so support can trace an issue without exposing other customers' data.
- **Rate limits and quotas.** Apply them per tenant so one customer cannot use all capacity.

## How to choose

Work through these questions:

1. **How many tenants do you expect, and how big will they be?** Thousands of small tenants point to a shared schema. A few dozen large ones can justify a database each.
2. **What do your customers' contracts and regulators require?** Data residency or strict separation can decide the question.
3. **Do you need per-tenant customization?** Schema or database separation makes it easier, but custom logic per tenant creates its own maintenance burden.
4. **How big is your team?** Operating many databases takes time. A small team is usually better off with fewer moving parts.
5. **How hard would it be to move later?** Moving from shared to separate is possible if tenant resolution is centralized. Moving the other way is harder.

If you are unsure, start with a shared schema, row-level security where your database supports it, and strong tests. Many products never need more. For product teams planning this foundation, our [SaaS development](/services/saas-development) and [cloud and DevOps](/services/cloud-devops) services cover the architecture and infrastructure together.

## Questions people ask

### What is the difference between multi-tenant and single-tenant?

Multi-tenant serves many customers from one shared application and infrastructure. Single-tenant runs a separate copy of the application for each customer. Single-tenant isolates more strongly but costs more to run and update.

### Is multi-tenant SaaS secure?

It can be, if isolation is enforced consistently. The risk is a missing tenant filter or a shared cache or file path without tenant scoping. Use database-level protections where available, test cross-tenant access explicitly, and review how every layer handles tenant identity.

### Which model is best for a startup?

A shared database with a tenant ID column, plus automatic filtering and tests, is the usual starting point. It is cheapest to run and simplest to change. Move specific tenants to separate storage only when a real requirement appears.

### Can I switch tenancy models later?

Yes, with effort. It is far easier if your code already resolves each tenant's data location in one place. Splitting a large tenant into its own database is a common, manageable move. Rewriting a system that assumed one database everywhere is much harder.

If you want a team to design the tenancy model for your product, see [our SaaS development service](/services/saas-development) and tell Hicaso about your customers and data rules.
