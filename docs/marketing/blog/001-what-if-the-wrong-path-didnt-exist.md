# What If the Wrong Path Just... Didn't Exist?

*A different way to think about permissions, safety, and why AI agents keep doing the wrong thing*

---

## The Problem Nobody's Naming

Here's a pattern I keep seeing.

Someone sets up an AI agent to do infrastructure work. Deploy something. Configure something. Run a script somewhere. The agent gets stuck. Maybe there's a connection issue, maybe a permission it doesn't have.

And then the agent does what any good problem-solver does: it works around it.

SSH keys get deployed to weird places. Credentials get logged. Secrets get passed in ways that technically work but would make your security team cry.

The agent isn't broken. It's doing exactly what we asked: make it work.

The problem is that "make it work" and "make it safe" aren't the same thing. And there's no mechanism telling the agent where the line is.

---

## A Different Mental Model

I've been thinking about this differently lately. Instead of permissions — "are you allowed to do this?" — what if we thought about *capabilities*?

Here's the distinction.

A permission is something you check at the moment of action. You try to open a door, the system checks if you're allowed, and you either get in or you don't.

A capability is something you *have* before you even try. If you don't have the key, you don't see the door.

Most systems work like the first version. You attempt things, they succeed or fail, and you find out at runtime whether you had the right to do them.

What if we built systems that worked like the second version? Where the wrong path doesn't fail — it just isn't there?

---

## Imagine You're Building a Neighborhood

Okay, strange metaphor, but stay with me.

Imagine you're not writing code. You're building a place. A neighborhood. And in this neighborhood, there's a control panel — a panel of buttons that let you do things.

The trick is: **the buttons only appear if you have the right keys.**

Want to SSH to a server? There's a button for that. But it only shows up if you've already established that you have the credential. You don't try to SSH and then find out you can't. You look at the panel and either the button is there or it isn't.

Want to run a dangerous command in production? There's probably a button for that too. But it's behind a different set of keys. Keys that require you to explicitly say "I know what I'm doing, and here's proof."

The point is: the control panel reflects what you're actually able to do. Not what you might be able to get away with.

---

## What This Means for AI Agents

This is where it gets interesting.

An AI agent working with this kind of system can't accidentally do the wrong thing, because the wrong thing doesn't appear as an option.

The agent says "I need to use this credential." The system acknowledges that. And then the agent can press the button that requires that credential.

But — and this is the key part — **the agent never has the credential itself.**

It knows the credential exists. It can use it. But it never possesses it. Never has it in memory. Never has the opportunity to log it, send it somewhere, or expose it.

The separation is: *permission to use* is not the same as *possession of*.

The agent gets the first without the second.

---

## The Pit of Success

There's an old design principle called the Pit of Success. The idea is: the right way to use something should be the easiest way to use it.

Most tools get this backwards. The quick and dirty path is one line. The safe path is three steps and a config file.

So people take the quick path. Not because they're careless. Because they're busy. Because it's 2am. Because the safe path is annoying.

What if we flipped that?

What if the annoying path was the unsafe one? What if doing it "right" was just the obvious thing to do?

That's what I've been building toward. A system where you fall into doing things safely, because the unsafe thing is harder to reach than the safe thing.

---

## What This Doesn't Tell You

I'm deliberately not explaining *how* this works.

Partly because it's still being built. Partly because the implementation details aren't the point right now.

The point is the mental model.

- Capabilities, not just permissions
- Buttons that appear based on what you have, not what you try
- Use without possession
- The Pit of Success

If you're building anything where AI agents interact with sensitive systems — and increasingly, who isn't — these ideas might be worth sitting with.

More soon.

---

*Follow for updates on what we're building.*
