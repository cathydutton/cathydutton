---
title: "Surviving CSS"
description: "A few simple techniques to keep your CSS in check."
permalink: posts/surviving-css/index.html
date: '2015-04-15'
tags: CSS,Front End Development
---

[Post link](https://cathydutton.co.uk/posts/surviving-css/)

[bridgy link](https://brid.gy/publish/twitter)

Published on April 15th 2015 [Cathy Dutton](https://cathydutton.co.uk/)

The ultimate goal of any CSS is to style the intended element with selectors that do not introduce side effects to the rest of the code base. Seemingly a simple request, but on large projects that lack structure or guidelines this task can lead to some pretty ugly usage of CSS.

> …the single hardest problem in CSS: Getting your rules to match the elements you want, without them accidentally matching the elements you don’t.”

Philip Walton, Engineer at Google

We have all at some point been forced to write the kind of CSS that would drive any good developer crazy.

Specific CSS like this…

```
#mediagalleryholder #mediagallery .mediagalleryimage {
   border: 1px solid #e3e3e3;
   width: 100%;
}
```

Contradictory CSS like this…

```
.fl {
   float: none;
}
```

or unnecessary correctional CSS like this..

```
.sidebar {
   border: 0;
   background: transparent;
}
```

**Specific selectors**

Using long, specific selectors is sometimes viewed as way of safe guarding a code base. If the target selector is preceded by one or two parent selectors the risk of accidentally effecting existing code is reduced. Adding extra selectors however reduces the efficiency of the CSS and will cause problems with older browsers that have selector limits. They could also hinder future development, forcing equally specific selectors or !important to be used to override styles.

**Correctional CSS**

If you have to remove unwanted styles from an element the chances are there is a previously added selector which is too generic and therefor effecting additional elements unintentionally.

**Contradicting selectors and properties**

Although not necessarily adding to CSS bloat, having CSS properties which contradict the selectors they are applied to is not good practice. Contradicting styles can make a code base confusing or difficult to work with.

**Bade code creates bad code**

In most cases selectors like the above examples are not written out of choice, but because they are needed to overwrite poorly written existing CSS or markup. Because of this it is hugely important to plan each project thoroughly, defining coding patterns, naming conventions and style guides before the build begins.

This article will look at a few tips to help keep your CSS in check and to avoid ever having to write such contradictory, correctional or overly specific selectors.

## Keep your markup opinion free

All style changes should be able to be carried out using only CSS. To achieve this the site markup needs to remain free of opinions or assumptions about the sites appearance.

Keeping style related classes out of the markup will also help to keep the CSS readable and remove the need to use specific selectors to override styling. This is turn provides better performance and increases usability.

**HTML**

```
<button class="button-primary">checkout</button>
<button class="button-secondary">more information</button>
<button class="button-primary">log in</button>
```

**CSS**

```
.button-primary {
   @extend %button-primary;
}
.button-secondary {
   @extend %button-secondary;
}
```

In this example there are two button styles each with a different background colour. If, at a later date it is decided that the Log In Button should be the primary colour instead of the secondary colour, a new selector would need to be added that has more specificity than the button-primary selector.

```
.account-drop-down .button-primary {
   @extend %button-secondary;
}
```

By using content classes for the markup and style selectors in the CSS, updates like this can be carried out in a more logical manor.

**HTML**

```
<button class="button-checkout">checkout</button>
<button class="button-information">more information</button> <button class="button-log-in">log in</button>
```

**CSS**

```
.button-checkout {
   @extend %button-primary;
}
.button-information {
   @extend %button-secondary;
}
.button-log-in {
   @extend %button-secondary;
}
```

## Be wary of helper (Utility) classes

A utility class applies a single rule or a universal pattern to a web element. Utility classes are intended to be as reusable as possible, and should therefore be used throughout a sites markup. Below are a few examples of Utility Classes…

```
.float-left,
.align-center
.font-large
.list-unstyled
.clearfix
```

These classes can be useful when used with projects that have fresh independent markup. They provide a way for a site to quickly take on a structure without the need to write any new CSS. On larger projects however the markup often stays in tact and/or is used across multiple site views. In these cases utility classes become more of a hinderance then a help.

For example a website that uses a common code base may be tied to certain markup. If utility classes have been used within this markup they can create issues as the site evolves. Layout or design changes may force us to override these utility classes in theme specific CSS, resulting in code like the examples below…

```
.text-left {
   text-align: center;
}
.float-left {
   float: none;
}
```

### 3 Avoid grid related markup

Grid based markup should be avoided at all costs, a common pitfall of responsive development once implemented the markup can be very difficult to work with or to remove.

Class names like .column-span-4 refer to the desktop version of a site, this often leads to some questionable CSS appearing within media queries…

```
.column-span-4 {
   width: 23%;
   float: left;
   margin-right: 2%;
}
@media (max-width: 767px) {
   .column-span-4 {
      width: 98%;
   }
}
```

CSS like this does not just fail to make sense, it also groups numerous sections of content together and forces them to respond in the same manor. This can lead to the use of very specific selectors in order to allow different sections of content to respond differently.

```
.column-span-4 {
   width: 23%;
   float: left;
   margin-right: 2%;
}
@media (max-width: 767px) {
.news-feed .column-span-4 {
      width: 48%;
   }

   .latest-testimonials .column-span-4 {
      width: 100%;
   }
}
```

These extra selectors prevent code from being re-used and reduce efficiency. Some frameworks including Bootstrap attempt to resolve this issue by adding more classes to each element to determine it’s size at each breakpoint.

```
<div class="col-sm-4 col-md-4 col-lg-4">
```

The above approach will improve the site’s CSS but leaves the HTML looking messy, particularly if you go on to add more classes for JavaScript use.

A much cleaner method is to separate the markup from the styling. Any grid widths can then be applied using a mixin keeping each element unique allowing for individual styling and individual targeting via media queries.

```
.news-feed,
.latest-testimonials {
   @include grid(span-4);
}
@media (max-width: 767px) {

   .news-feed {
      @include grid(span-6);
   }
   .latest-testimonials {
      @include grid(span-12);
   }

}
```

The key benefit of this is keeping specificity low and the number of selectors down. More information on this approach to grid layouts can be found [here] (https://cathydutton.co.uk/maze-re-factored).

### Use structural classes

Keeping your layout and theme selectors separate is good practice for many reasons. In CSS terms keeping structure separate ensures the layout and theme do not become intertwined, allowing structural changes to be applied in a much quicker and simpler manor.

Keeping structural classes free of presentational properties such as borders, background, colours and padding also helps ensure that those classes can be re-used throughout a project.

**Example**

```
.sidebar {
   width: 23%;
   float: left;
   margin-right: 2%;
   background: #f3f3f3;
   border: #e3e3e3;
   padding: 10px;
}
```

By applying these presentational styles to the sidebar we restrict the design of future pages. Any additions to the project that wish to include a sidebar without a border or background would have to override the existing CSS.

```
.account-section .sidebar {
   background: transparent;
   border: 0; padding: 0;
}
```

Creating page specific CSS like this is not maintainable, particularly on large projects. Any presentational properties should be applied to the elements inside the sidebar, creating modular blocks that can be included on any page.

### Have, and stick to a naming convention

As mentioned earlier a key reason behind the use of long and specific selectors is the fear of introducing unwanted style changes.

When a team of developers are working on one project it can be difficult to have complete confidence that your selectors haven’t been used elsewhere. Having a naming convention can help remove this fear and enable elements to be targeted directly instead of through nesting.

**Bad Example**

```
#mediagalleryholder #mediagallery .mediagalleryimageholder img {
   border: 1px solid #e3e3e3;
   width: 100%;
}
```

**Good Example**

```
.media-gallery__image {
   width: 100%;
   border: 1px solid #e3e3e3;
}
```

Working in this way will help keep the CSS output modular and lightweight. By targeting elements individually the styling will also be applied correctly regardless of page positioning, body classes or parent selectors.

**Nested navigation example**

```
.main-nav {
   background: #0060c1;
   li {
      float: left
      a {
         padding: 10px;
         display: block;
         }
   }
}
```

**Individually targeted navigation**

```
.main-nav {
   background: #0060c1;
}
.main-nav__list-item {
   float: left
}
.main-nav__link {
   padding: 10px;
   display: block;
}
```

#### Avoid DOM specific styling

Any styling relating to an elements positioning is risky, particularly in responsive websites. A very basic example of this would be the use of a ‘last-column’ class. Classes like this are often used to solve margin issues in grid layouts.

**HTML**

```
<div class="content-wrapper">
   <div class="content-block"></div>
   <div class="content-block"></div>
   <div class="content-block"></div>
   <div class="content-block last-column"></div>
</div>
```

**CSS**

```
.content-block {
   @include grid(span-3);
}
.last-column {
   margin-right: 0;
}
@media (max-width: 767px) {
   .content-block {
      @include grid(span-6);
   }
}
```

This technique will create problems at the breakpoint as the content blocks stack into two rows of two. At this point the 4th block will behave differently to the 2nd block despite both being the last column in their respective rows.

CSS3 selectors like X > Y, X ~ Y, X:nth-of-type(n) also rely on markup positioning and introduce unnecessary risk.

[Share on Bluesky](https://bsky.app/intent/compose?text=Surviving CSS+https://cathydutton.co.uk/posts/surviving-css/)

[Share on Twitter](https://twitter.com/intent/tweet?text=Surviving CSS&url=https://cathydutton.co.uk/posts/surviving-css/)
