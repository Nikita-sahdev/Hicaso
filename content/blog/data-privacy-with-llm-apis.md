---
headline: LLM data privacy: what happens to data you send to model APIs
seoTitle: LLM Data Privacy: What APIs Do With Your Data — Hicaso
description: Learn what model providers do with API data, which contract terms and settings to check, and how GDPR and India's DPDP Act apply.
category: ai
date: 2028-03-03
keyword: llm data privacy
---

When you send text to a hosted LLM API, it leaves your systems and is processed on the provider's servers. What happens next depends on the provider's terms and your account settings: whether the data is stored, for how long, who can see it, and whether it can be used to train models. Read those terms before the first prototype touches real customer data.

This post lists what to check, what to put in your contract, how privacy law such as the GDPR and India's Digital Personal Data Protection Act (DPDP Act) applies, and the engineering steps that reduce exposure. It is general information, not legal advice, so confirm decisions with a lawyer who knows your market.

## What actually happens to a request

A typical API call goes through these stages:

1. Your server sends the prompt, including any documents or user messages, over an encrypted connection.
2. The provider runs the model on its infrastructure, in a region that may or may not be your choice.
3. The response comes back to you.
4. The provider may keep logs of the request and response for some period, for abuse monitoring, debugging or other purposes.

Steps 2 and 4 are where privacy questions live. Providers differ, and the same provider often has different terms for its consumer chat product and its business API. Do not assume what applies to a chat app applies to the API, or the reverse. Read the current documentation, because these terms change.

## Questions to answer before you send real data

Put these in a short vendor checklist and keep the answers on file.

| Question | Why it matters |
|---|---|
| Is API data used to train models? | Training use can expose your data to future outputs and may conflict with your own privacy notice |
| How long is data retained, and why? | Retention is a copy you must account for |
| Can retention be reduced or switched off for your account? | Some providers offer zero or limited retention options, sometimes on request or for approved use cases |
| Who at the provider can access the data? | Staff access for abuse review is common |
| Where is data processed and stored? | Matters for cross-border transfer rules |
| Is there a data processing agreement (DPA)? | Required in many cases under the GDPR |
| Which subprocessors does the provider use? | They become part of your chain |
| What security certifications and audits are available? | Your customers may ask for them |
| How are deletion requests handled? | You must be able to honor deletion requests from your users |

If a provider cannot answer one of these in writing, treat that as an answer.

## Contracts and settings to look for

### Data processing agreement

If you handle personal data of people in the EU or UK, the GDPR expects a contract with any processor that handles it for you. For model APIs this is normally a DPA published by the provider that you accept or sign. Check that it names the subprocessors and covers international transfers.

### Training and retention controls

Look for the account-level or contract-level statement on whether your inputs and outputs are used for training. Business and API offerings often state that they are not used by default, but verify this in the current terms rather than from memory. Also look for retention settings and any special program for sensitive workloads.

### Region and residency

Some providers let you choose the processing region. If your customers or your regulator require data to stay in a region, check for that option before you design around it. Cloud platforms that host models, such as the major hyperscalers, often provide region controls and private networking that go beyond the model vendor's own API.

### Sector rules

Health data, payment data and children's data come with extra rules. Health records may bring HIPAA in the US, which needs a business associate agreement with the vendor. Card data falls under PCI DSS and should stay out of prompts. Our posts on [medical AI chatbot considerations](/blog/medical-ai-chatbot-considerations) and [AI in fintech apps](/blog/ai-in-fintech-apps) go into the sector detail.

## GDPR and the DPDP Act in practice

### GDPR (EU and UK)

The main ideas that touch an AI feature:

- **Lawful basis.** You need a legal ground to process personal data, such as consent, contract or legitimate interests, and the purpose must be stated in your privacy notice.
- **Data minimization.** Send only what the task needs.
- **Processor contracts.** The DPA discussed above.
- **International transfers.** Moving personal data out of the EU or UK needs a valid transfer mechanism.
- **Automated decisions.** There are rights around decisions made solely by automated means that significantly affect a person.
- **Data subject rights.** Access, correction and deletion requests must be workable, including for chat logs and stored prompts you keep.
- **Impact assessments.** A data protection impact assessment may be needed for higher-risk processing.

### India's DPDP Act

India's Digital Personal Data Protection Act, 2023 sets out duties for organizations that process digital personal data, using the terms data fiduciary (the organization deciding why and how data is processed) and data processor. Points relevant to AI features include notice and consent for processing, purpose limitation, security safeguards, handling of breach notification, and rights for individuals such as access, correction and erasure. Rules under the Act specify details and timelines, and their commencement has been phased, so check the current rules and with a local lawyer before relying on a summary like this one.

If you serve users in both regions, design to the stricter requirement on each point, and keep a record of which data goes where.

## Engineering steps that reduce exposure

Contracts help, but the strongest protection is not sending the data in the first place.

1. **Classify your data.** Mark what is public, internal, personal and highly sensitive. Decide which classes may go to an external API.
2. **Minimize the prompt.** Send the paragraph, not the entire file. Send the order status, not the customer profile.
3. **Redact or tokenize.** Replace names, emails, phone numbers and account numbers with placeholders before the call, then restore them in your own code after the response. Simple pattern matching catches some of it, and dedicated detection services catch more.
4. **Keep secrets out of prompts.** API keys, passwords and tokens never belong in text sent to a model.
5. **Control access.** Retrieve documents using the end user's own permissions, so the model never sees what that person could not open. This matters especially for retrieval systems that search company documents.
6. **Log carefully.** Your own logs of prompts and responses are another copy of the data. Set retention limits and restrict access.
7. **Handle deletion.** If a user asks you to delete their data, make sure stored conversations, embeddings and caches are included.
8. **Limit tool permissions.** If a model can call tools, give it the smallest set of actions it needs and require human approval for anything irreversible.

## When to consider self-hosting

If the data cannot leave your environment, an open-weight model that you run yourself keeps it inside your infrastructure. That trades a privacy question for an operations job: GPUs, updates, monitoring and security are now yours. It is worth evaluating when rules forbid external processing or when volume is steady and high. Our comparison of [open-source LLMs versus API models](/blog/open-source-llm-vs-api-models) lays out the trade-off, and [run LLMs locally](/blog/run-llms-locally) covers the practical side.

A middle path is a hosted model inside your own cloud account, with private networking and region controls. Your [cloud and DevOps](/services/cloud-devops) setup then decides what traffic can reach it.

## Update your own documents

Using an AI provider changes what your privacy notice must say. Name the categories of data involved, the purposes, and the fact that a service provider processes it. Update your internal record of processing activities, and tell your users when an AI feature handles their messages. If the feature is new, test the wording with your lawyer.

## Questions people ask

### Does OpenAI or another provider train on my API data?

It depends on the provider, the product and your plan, and the terms change. Many business APIs state that inputs are not used for training by default, but confirm this in the current documentation and your contract rather than relying on a summary.

### Is it GDPR compliant to use an LLM API?

It can be, if you have a lawful basis, a DPA with the provider, a valid transfer mechanism where needed, data minimization and a way to honor user rights. The API itself is not compliant or non-compliant. Your whole setup is assessed.

### Can I send customer data to an LLM API?

You can when the contract, the settings and your privacy notice allow it, and when you send only what the task requires. For highly sensitive data such as card numbers or health records, redact it or keep it out of the prompt entirely.

### Are local models more private?

They keep data inside your environment, which removes the third-party processing question. You still need access controls, logging policies and security for the servers that run them.

If you want an outside view on how to design an AI feature around your data rules, see [AI consulting from Hicaso](/services/ai-consulting).
