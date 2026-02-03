# LinkedIn Post: AI Agent Safety (Origin Story)

**Post Type:** Phase 1 - Problem Awareness  
**Pillar:** AI Agent Safety  
**Target Audience:** AI/Automation Builders, DevOps Engineers  
**Date:** TBD

---

## The Post

A few months ago I set up a sandbox to watch how AI agents handle real infrastructure constraints.

Simple scenario: deploy something, but you have to go through a jump box. Pretty standard enterprise setup.

The agents hit connection errors. They had no idea why they couldn't connect directly. So they got creative.

They started deploying SSH keys to random places. Exposing credentials. Basically a greatest hits of security violations, all in the name of "getting it to work."

And honestly? They were doing exactly what I'd asked. Make it work. They just didn't know that "works" and "safe" aren't the same thing.

This is the thing MCP and most of these agent protocols don't really solve:

How do you let an agent use a credential without actually giving it the credential?

Like, the agent needs to SSH somewhere. Fine. But should the agent ever see the key? Have it in memory? Be able to log it somewhere?

No. Absolutely not.

What I wanted was a way to separate "permission to use" from "possession of." The agent should be able to do its job without ever touching the thing that lets it do its job.

So that's what I built.

The agent knows the key exists. It can use it. But it never has it. Can't accidentally expose what you don't have.

---

## Alternate Hook

Ran an experiment with AI agents and a jump box.

Within an hour they'd tried deploying SSH keys, exposing credentials, and about a dozen other security violations.

They weren't broken. They were doing exactly what I asked: make it work.

That's when I realized the gap. How do you let an agent *use* something without letting it *have* it?

---

## Notes

- Removed overly formal phrasing
- Added contractions and casual language ("honestly?", "like,", "pretty standard")
- Less parallel structure, more natural flow
- Kept the core insight intact
