---
title: "The problem with patterns"
description: "This post discusses potential issues introduced by the use of design patterns from small interaction design patterns, to larger full service patterns."
permalink: posts/The-problem-with-patterns/index.html
date: '2018-08-14'
tags: Design

---

[Post link](https://alistapart.com/article/problem-with-patterns/)

[bridgy link](https://brid.gy/publish/twitter)

Published on August 14th 2018 [Cathy Dutton](https://cathydutton.co.uk/)

Originally posted on [A List Apart](https://alistapart.com/article/problem-with-patterns)

It started off as an honest problem with a brilliant solution. As the ways we use the web continue to grow and evolve, we, as its well-intentioned makers and stewards, needed something better than making simple collections of pages over and over again.

Design patterns, component libraries, or even style guides have become the norm for organizations big and small. Having reusable chunks of UI aids consistency and usability for users, and it lends familiarity and efficiency to designers. This in turn frees up designers time to focus on bigger problems, like solving for their users needs. In theory.

The use of design patterns, regardless of their scope or complexity, should never stifle creativity or hold back design progress. In order to achieve what they promise, they should be adaptable, flexible, and scalable. A good design pattern is undeterred by context, and most importantly, is unobtrusive. Again, in theory.

Before getting further into the weeds, let’s define what is meant by the term *pattern* here. You’re probably wondering what the difference is between all the different combinations of the same handful of words being used in the web community.

Initially, *design patterns* were small pieces of a user interface, like buttons and error messages.

![Two styled buttons: one dark blue, one green](/images/posts/patterns/fig1.jpg)

Design patterns go beyond the scope and function of a style guide, which deals more with documenting how something should look, feel, or work. Type scales, design principles, and writing style are usually found within the bounds of a style guide.

More recently, the scope of design patterns has expanded as businesses and organizations look to work more efficiently and consistently, especially if it involves a group or family of products and services. Collections of design patterns are then commonly used to create reusable components of a larger scope, such as account sign-up, purchase checkout, or search. This is most often known as the component library.

![A simple wireframe with tabbed content](/images/posts/patterns/fig2.jpg)

The final evolution of all these is known as a *design system* (or a *design language*). This encompasses the comprehensive set of design standards, documentation, and principles. It includes the design patterns and components to achieve those standards and adhere to those principles. More often than not, a design system is still used day-to-day by designers for its design patterns or components

## The service design pattern

A significant reason why designing for the web has irrevocably changed like this is due to the fact that more and more products and services live on it. This is why service design is becoming much more widely valued and sought after in the industry.

*Service patterns*—unlike all of the above patterns, which focus on relatively small and compartmentalized parts of a UI—go above and beyond. They aim to incorporate an entire task or chunk of a users journey. For example, a credit card application can be represented by some design patterns or components, but the *process of submitting an application* to obtain a credit card is a service pattern.

![A simple page layout from Gov.uk](/images/posts/patterns/fig3.jpg)

If thinking in terms of an analogy like *atomic design*, service patterns dont fit any one category (atoms, molecules, organisms, etc). For example, a design pattern for a form can be described as a *molecule*. It does one thing and does it well. This is the beauty of a good design pattern—it can be taken without context and used effectively across a variety of situations.

*Service design patterns* attempt to combine the goals of both design patterns and components by creating a reusable task. In theory.

## So, whats the problem?

### The design process is undervalued

Most obvious misuses of patterns are easy to avoid with good documentation, but do patterns actually result in better-designed products and services?

Having a library of design components can sometimes give the impression that all the design work has been completed. Designers or developers can revert to using a library as clip art to create “off-the-shelf” solutions. Projects move quickly into development.

Although patterns do help teams hesitate less and build things in shorter amounts of time, it is how and why a group of patterns and components are stitched together that results in great design.

For example, when designing digital forms, using button and input fields patterns will improve familiarity and consistency, without a doubt. However, there is no magic formula for the order in which questions on a form should be presented or for how to word them. To best solve for a users needs, an understanding of their goals and constraints is essential.

Patterns can even cause harm without considering a users context and the bearing it may have on their decision-making process.

For example, if a user will likely be filling out a form under stress (this can be anything from using a weak connection, to holding a mobile phone with one hand, to being in a busy airport), an interface should prioritize minimizing cognitive load over the number of steps or clicks needed to complete it. This decision architecture cannot be predetermined using patterns.

![A simple wireframe showing a multi-step form](/images/posts/patterns/fig4.jpg)

### Patterns don't start with user needs

Components and service patterns have a tendency to serve the needs of the business or organization, not the user.

Service patterns vs user needs

| Pattern | Service | User need | Organization need |
| --- | --- | --- | --- |
| Apply for something | Get a fishing license | Enjoy the outdoors | Keep rivers clean; generate income |
| Apply for something | Apply for a work visa | Work in a different country | Check eligibility |
| Create an account | Online bank account | Save money | Security; fraud prevention |
| Create an account | Join a gym | Lose weight | Capture customer information |
| Register | Register to vote | Make my voice heard | Check eligibility |
| Register | Online shopping | Find my order | Security; marketing |

If you are simply designing a way to apply for a work visa, having form field and button patterns is very useful. But any meaningful testing sessions with users will speak to how confident they felt in obtaining the necessary documents to work   abroad, not if they could simply locate a “submit” button.

### User needs are conflated with one another

Patterns are also sometimes a result of grouping together user needs, essentially creating a set of fictional users that in reality do not exist. Users usually have one goal that they want to achieve efficiently and effectively. Assembling a group of user needs can result in a complex system trying to be everything to everyone.

For example, when creating a design pattern for registering users to a service across a large organization, the challenge can very quickly move from:

“How can I check the progress of my application?”  
“Can I update or change my delivery address?”  
“Can I quickly repeat or renew an application?”

to:

“How can *we* get all the details we need from users to allow them to register for an account?”

The individual user needs are forgotten and replaced with a combined assumed need to “register for an account” in order to “view a dashboard.” In this case, the original problem has even been adapted to suit the design pattern instead of the other way around.

### Outcomes are valued over context

Even if they claim to address user context, the success of a service pattern might still be measured through an end result, output, or outcome. Situations, reactions, and emotions are still overlooked.

Take mass transit, for example. When the desired outcome is to get from Point A to Point B, we may find that a large number of users need to get there *quickly*, especially if theyre headed home from work. But we cannot infer from this need that the most important goal of transportation is speed. Someone traveling alone at night or in unfamiliar surroundings may place greater importance on safety or need more guidance and reassurance from the service.

Sometimes, service patterns cannot solve complex human problems like these. More often than not, an over-reliance on outcome-focused service patterns just defeats the purpose of building any empathy during the design process.

For example, date pickers tend to follow a similar pattern across multiple sectors, including transport, leisure, and healthcare. Widely-used patterns like this are intuitive and familiar to most users.

![Three screenshots of similar-looking date finder tools](/images/posts/patterns/fig5.jpg)

This does not mean that the same date picker pattern can be used seamlessly in any service. If a user is trying to book an emergency doctor appointment, the same patterns seen above are suddenly much less effective. Being presented with a full calendar of options is no longer helpful because choice is no longer the most valuable aspect of the service. The user needs to quickly see the first available appointment with minimal choices or distractions.

![Two screenshots: a traditional date picker and a simplified interface](/images/posts/patterns/fig6.jpg)

### Digital by default

Because patterns are built for reuse, they sometimes encourage us to use them without much question, particularly assuming that digital technology is the solution.

A *service* encompasses everything a user needs to complete their goal. By understanding the users entire journey, we start to uncover their motivations and can begin to think about new, potentially non-digital ways to solve their problems.

For example, the Canadian Immigration Service receives more than 5.2 million inquiries a year by email or phone from people looking for information about applications.

One of the most common reasons behind the complaints was the time it took to complete an application over the phone. Instead of just taking this data and speeding up the process with a digital form, the product team focused on understanding the service’s users and their reasons behind their reactions and behaviors.

For example, calls received were often bad-tempered, despite callers being greeted by a recorded message informing them of the length of time it could take to process an application, and advising them against verbally abusing the staff.

The team found that users were actually more concerned with the lack of information than they were with the length of time it took to process their application. They felt confused, lost, and clueless about the immigration process. They were worried they had missed an email or letter in the mail asking for missing documentation.

In response to this, the team decided to change the call centers greeting, setting the tone to a more positive and supportive one. Call staff also received additional training and began responding to questions even if the application had not reached its standard processing time.

The team made sure to not define the effectiveness of the design by how short new calls were. Although the handling time for each call went up by 16 percent, follow-up calls dropped by a whopping 30 percent in fewer than eight weeks, freeing up immigration agents time to provide better quality information to callers.

## Alternatives to patterns

As the needs of every user are unique, every service is also unique. To design a successful service you need to have an in-depth understanding of its users, their motivations, their goals, and their situations. While there are numerous methodologies to achieve this, a few key ones follow:

### Framing the problem

Use research or discovery phases to unearth the real issues with the existing service or process. Contextual research sessions can help create a deeper understanding of users, which helps to ensure that the root cause of a problem is being addressed, not just the symptoms.

### Journey maps

Journey maps are used to create a visual representation of a service through the eyes of the user. Each step a user takes is recorded against a timeline along with a series of details including:

* how the user interacts with the service;
* how the service interacts with the user;
* the medium of communication;
* the users emotions;
* and service pain points.

### Service teams, not product teams

Setting up specialist pattern or product teams creates a disconnect with users. There may be common parts to user journeys, such as sign-up or on-boarding, but having specialist design teams will ultimately not help an organization meet user (and therefore business) needs. Teams should consider taking an end-to-end, service approach.

Assign design teams to a full service rather than discrete parts of it

| Yes | No |
| --- | --- |
| Mortgage service | Registration; Application |
| Passports service | Registration; Application |
| Tax-return service | Registration; Submit Information |

### Be open and inclusive

Anyone on a wider team should be able to contribute to or suggest improvements to a design system or component library. If applicable, people should also be able to prune away patterns that are unnecessary or ineffective. This enables patterns to grow and develop in the most fruitful way.

Open-sourcing pattern libraries, like the ones managed by [a11yproject.com](https://a11yproject.com) or [WordPress.org](https://WordPress.org), is a good way to keep structure and process in place while still allowing people to contribute. The transparent and direct review process characteristic of the open-source spirit can also help reduce friction.

Across larger organizations, this can be harder to manage, and the time commitment can contradict the intended benefits. Still, some libraries, such as the [Carbon Design System](http://www.carbondesignsystem.com/), exist and are open to suggestions and feedback.

## In summary

A design pattern library can range from being thorough, trying to cover all the bases, to politely broad, so as to not step on the toes of a design team. But patterns should never sacrifice user context for efficiency and consistency. They should reinforce the importance of the design process while helping an organization think more broadly about its users needs and its own goals. Real-world problems rarely are solved with out-of-the-box solutions. Even in service design.

When working with any level of design system, we should remind ourselves of our abilities to think, and not miss the forest for the trees.

[Share on Bluesky](https://bsky.app/intent/compose?text=The problem with patterns+https://alistapart.com/article/problem-with-patterns/)

[Share on Twitter](https://twitter.com/intent/tweet?text=The problem with patterns&url=https://alistapart.com/article/problem-with-patterns/)
