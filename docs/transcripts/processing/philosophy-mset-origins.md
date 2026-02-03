# Philosophy and Evolution of Project MSET and the 01 Client

I am realizing that I need to document the philosophy and evolution of Project MSET, and how it has become—or extended to have—a client. And what this client represents.

So, Project MSET is an abbreviation for Project Mandelbrot Set, and the objective is agentic, recursive, self-improvement through the—you know, let's not get into the objective of MSET itself. Suffice to say, I think of MSET as a sort of amorphous blob that is suspended in a void that is bounded, and can adapt to any situation.

From this, the concept of the amorphous blob led to a client emerging, and the concept of this client is a specific implementation. And so I'm gonna— but the important detail is that reaching the implementation is an evolution of the amorphous blob into the final result.

So what we built is a TypeScript client that is type-safe, and allows for infrastructure management as the sort of universal glue that can sit around and in between tools like Terraform and Ansible and Proxmox and Kubernetes, and everything else. So that when all you have is a terminal, you are able to go from zero to one, whatever that looks like.

And so, in my mental model of my amorphous blob sitting in a bounded void, floating in a bounded void, I liken that to a terminal environment, where anything is theoretically possible, but there's no insight by default. You have no input of what's around you. You can begin using commands to understand and probe the environment.

And so initially— but this is also, I'm already jumping ahead philosophically.

---

## The Amorphous Blob in the Bounded Void

So the amorphous blob that we've got is in a bounded void. And I can liken this to a terminal on a single computer node. But I can also liken this amorphous blob as a legal entity that is isolated from other legal entities. I could also think of this as a robot, or human, or creature moving through the physical world, that is isolated from anything else.

And when I then take this abstraction a little bit further, I realized that the problem of working with infrastructure in a computer oftentimes involves working with network topology. And came to the realization that:

- The network topology,
- Legal structuring, the corporate veil, ownership of contracts and flow of money, and other things of that nature,
- Traversal between rooms in a building

...are conceptually modelable the same way.

And so, I think of MSET as this amorphous blob, and I think of the MSET 01 Client as the transformation of this amorphous blob into something that functions on the infrastructure domain—that it's been customized to the infrastructure domain. But that, in theory, you could build something that is not the MSET 01 Client. It's the, you know, legal entity boundary client, or whatever. Maybe it's not a client, but—anyways, the point here is that the principle, or the philosophy, is larger than just infrastructure management.

And academic review initially indicates that the science and concepts are larger as well. And so the system is not being limited. It's intentionally built as an abstraction to capture anything in reality that can be modeled with this system in a type-safe way.

---

## Type Safety and the Grant System

And what I noticed in the infrastructure modeling process is that I initially was working with agents in order to manage infrastructure. And the agents would often hallucinate details that did not exist. And so, I felt that type safety would alleviate many of these challenges, by providing feedback as to what was or wasn't valid.

And realized that with TypeScript and its generics, the concepts of grants and claims could be used to capture details like unknown network topology. For instance, you could accumulate verified claims that Room A is connected to Room B through Hallway C, and that as a result, you have the capability of moving between them.

And so this is still getting a little deeper into the implementation, and I need to back up to the philosophy. But it does capture that there is a grant system, that there are generics being used. And that really, that's the fundamental details of what I sort of imagine as the amorphous blob that could apply to anything: the grant management mechanism, as well as the extensibility mechanism.

---

## Extensibility and Composition

So, I mentioned that this is an amorphous blob, and the way that the MSET Client was built is that there is supposed to be a foundational mechanism that is able to evolve its capabilities through the use of projections and composition, polymorphism, adapters, facades, and other programming techniques—in order to represent an arbitrary domain while still capturing the concepts of:

- Grants
- Networks or topologies
- Claims and validated claims
- The evolvability of the system itself

And so, in theory, the MSET Core should be designed in a way that, as the MSET Core is progressively applied or opted into, the amorphous blob takes the shape of an infrastructure management tool that operates within the confines of a terminal-like environment on an isolated host on an arbitrary platform, unknown platform.

And that the system begins accumulating grants. It accumulates the platform grant when it identifies that it's actually on Linux or actually on Windows. It can accumulate a Debian grant versus an Alpine grant. It can accumulate a grant indicating that it has a network connection over certain ports, or any number of other things. The grant system can really represent anything, and it can do it in a type-safe way.

And so, our domain is— or our core is built somewhat like an erector set, where you can opt in to different pieces of the core to compose them together. And I'm saying this as composing them together to arrive at a specific shape of the amorphous blob, which kind of contradicts the idea that there is an amorphous blob. And so, you know, there's a little bit of a breakdown in the analogy here. But, you know, if you consider the amorphous blob as more like the atoms that are assembled as part of the erector set or something like that.

So, anyways, we have got the pieces that are brought together to create the amorphous blob. And then, those pieces are customizable so that that amorphous blob takes the shape of a harness that is designed to operate within a terminal to address the infrastructure automation domain. But the amorphous blob could just as easily be customized into a harness that would operate in a robotics domain, or a legal domain, or any other domain that I may not yet be able to conceive of that models the same fundamental principles.

---

## The Ethos of MSET

And so part of the ethos of MSET is that it can become everything. If you just dig in far enough, you'll keep seeing the same patterns over and over, able to be applied to whatever situation, in order to reach success.

---

## The Exoskeleton Metaphor

And so, when I think of MSET, and the 01 Client specifically, I then try to— you know, I've identified that the mental model is that the amorphous blob is being customized into something that operates within the terminal environment. And it's operated by the developer.

And it's around this point in time when it starts to feel like a different metaphor starts becoming useful. So, we had the amorphous blob, and we have customized it into something that fits the infrastructure management domain. And so I somewhat imagine this as an exoskeleton that an operator would utilize.

And that the operator is in the bounded void, they start out with no information, and they start out with the amorphous blob—or the pieces necessary to create the amorphous blob. And they begin orchestrating those pieces so that the amorphous blob becomes and exists. And then, from there, continue to utilize the primitives in order to evolve the shape of the amorphous blob into the exoskeleton that the operator utilizes.

And so, the exoskeleton is built from the core, and the amorphous blob is built from the core. And anything that is exposed or built into, or made as part of the exoskeleton, must extend from what the core is capable of. And so, the core mutates into the exoskeleton harness.

But there's no way for the operator to meaningfully interact with the exoskeleton harness. Let's say that the two are disconnected. And so the operator is able to utilize the exoskeleton through a control panel, or joystick, or otherwise.

And so, you could think that the operator may extend the exoskeleton in such a way, or evolve it in such a way, that it has a compartment for the operator to occupy—which has control interfaces that the operator would utilize in order to instruct the exoskeleton and control the exoskeleton to be able to interface with the bounded void and external things.

And so, the developer is limited. They can't do anything themselves other than interact with the control panel.

---

## The Control Panel: The Phoenix Client

And so, in my mind, the developer started with the control panel. We built all of the primitives. We built the core, and we've built a control panel that is:

1. Capable of assembling the amorphous blob
2. Capable of customizing the amorphous blob into the exoskeleton harness
3. Capable of customizing it in such a way that the control panel and operator then become part of it

And so, in this mental model and metaphor, I am seeing that the control panel that the developer initially interacts through, in order to build the amorphous blob, is the **Phoenix Client `mset()` function in TypeScript**. It's the factory, or top-level entry point, which creates the amorphous blob. And the amorphous blob encapsulates a connection to all of the primitives.

And the developer is then able to use the Phoenix Client to customize it with evolutions, which act to project a new type—or an extension of the existing type. It's a projection mechanism, and so it can be whatever we need it to be. So it basically allows the amorphous blob to evolve into a more unique shape, while still also preserving its evolutionary ability.

---

## Core, Domain Layer, and Infrastructure Services

And so, from there, with the client having been created, the client has the connection to the core, and the core is a series of functionalities or modules that have been developed specifically to model the MSET infrastructure management domain in an opt-in way.

Actually, I don't think that's right. I don't think that the core, specifically, was designed to model the MSET domain. Within the core, there is a **specific layer, a vertical slice**, that is modeling the MSET domain. And there are also many **services or packages** which are intended to actually touch the infrastructure tooling, like Terraform, Ansible, or SSH, or curl, et cetera.

And so, in this mental model, the developer is interacting through the client, which is the control panel. And using that in order to evolve and attach and use new pieces of functionality. And some of that evolution includes creating the ability to attach modules to the exoskeleton, or plugins.

---

## The Plugin Registry

We have something called a **Plugin Registry**, and that plugin registry is—actually, saying it attaches to the exoskeleton is wrong. The plugin registry is like attaching new buttons or controls or shortcuts into the control panel.

So, if you think of the client as the control panel—the Phoenix Client—we have a plugin system that allows the developer to attach new buttons or functions. And those buttons or functions—really, the entire client—it's all a facade. It's all a very thin layer intended to give the developer a convenient mechanism and high-level interface.

So, you know, the facade is going to abstract over implementation details. You, as a developer, might not care that the system that you are hopping from goes from Linux to Windows. All that matters is that you have the grant that indicates that your system is capable of doing that. So as long as we've confirmed that reality models your ability to do the thing, the system abstracts over the limitations of being able to do it.

---

## The Glass Box Mechanism

So with the plugin system, you know, we've basically built a customized area of the control panel that the developer can plug new buttons into, and those new pieces of functionality go in one of two places.

They either go in the unsafe section where they— actually, let's say by default, **everything goes behind a glass box**. When the developer adds in a new button, you can't use it by default. That's what happens if you just use the feature plugin registry. It adds the ability to connect new functionality, but that functionality is locked away.

Then, we also have the ability to evolve the system so that it has special compartments for those buttons. Where the default compartment is the **unsafe compartment**, which is still behind glass, but the glass can be opened. And so, in this particular circumstance, then, if you also use the unsafe mechanism, or the evolution which allows for unsafe, then you have this special region where your controls are available when you lift the glass.

We also have another mechanism that can be applied at the same time, which will automatically **promote the controls**, designed by the developer, into the section of the control space that does not require lifting the glass—when the system is able to identify that all of the grants and requirements are met.

---

## Namespacing and Strategy Resolution

There's also mechanisms that are capable of handling when the buttons want to control the same thing, or be placed in the same place—the metaphor might break down a little bit. But we have **namespace and strategy resolutions**.

And ultimately, a lot of what the MSET Client is allowing for is **multiple inheritance where it's not actually inheriting**. It is memoizing. Maybe. It's got a closure over the original input, or a function which accepts the input each time it's being processed, and intercepts incoming data and decides how to handle it.

And so, by using the grant system, and applying a couple of opinionated defaults, and allowing for the developer to customize this mechanism, essentially allows for the concept of multiple inheritance, with a default strategy of namespacing to avoid conflicts, and forcing the responsibility onto the developer for how to expose what has been made available through that inheritance chain.

But while I keep on saying "multiple inheritance," it's really not because we're not using actual inheritance at all. We're using **encapsulation**. Because inheritance is very, very often the wrong pattern. It ties you to specific types that violate the open-closed principle.

---

## Summary: The Control Panel and Exoskeleton

And so, anyways, all of this is to say that the client exposes a control panel, and that we have mechanisms where the control panel itself can be evolved—in addition to the functionality that the control panel can be customized with—and that the control panel, and how the control panel is evolved, also connects into the exoskeleton in order to evolve the exoskeleton to give it the capabilities of traversing the network, or interacting with external resources.

And so, I think anytime a developer is going to want to add new capabilities—like allowing the system to perform an HTTP request to a unique endpoint, and they want a custom, strongly typed client over it, rather than, you know, a generic HTTP client—you would need to build a customized core piece that the control panel would attach to the exoskeleton so that the exoskeleton is capable of interacting with that external resource.

---

## Call to Classify and Categorize

So with all of this philosophy in mind, we have:

- Plugins
- Modules
- Evolutions
- Projections
- Services
- Providers
- Context
- Sessions
- Grants
- Claims
- Validated Claims
- Auditing
- Pipelines
- The `use()` function
- And so much more

...which need to be classified and categorized into this mental model. So that developers who are not familiar with the tool, and not experts with development, can reason about the functionality that exists, and understand how they would modify the tool—if they needed to customize it to the insurance domain, or some other arbitrary system—and what that would look like based on the designs that we have built.

It should be very clear what specific things—primitives, interfaces, et cetera—we have that are unique to the MSET domain, and what things could apply to arbitrary domains.
