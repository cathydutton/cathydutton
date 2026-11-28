---
title: "Say no to nesting"
description: "Sass introduced a lot of new features to CSS, Tbut some, like nesting, afre not always an improvement."
permalink: posts/nesting-in-sass/index.html
date: '2014-07-04'
tags: SASS,CSS,Front End Development
---

Post link

[bridgy link](https://brid.gy/publish/twitter)

Published on July 4th 2014 [Cathy Dutton](https://cathydutton.co.uk/)

Sass, as well as making style sheets awesome, was created to take some of the pain out of writing css. It’s main purpose is to make code easier and quicker to write, modify and build upon. There are a lot of features within Sass which help achieve this, Variables, Lists, Mixins and loops to name a few.

Nesting however does none of the above and has to be my least favourite and least used feature of Sass. Nesting delivers the complete opposite of the desired Sass effect, adding confusion to stylesheets and increasing code repetition.

Scrolling through a stylesheet full of nested selectors is every bit as painful as the old fashioned 1000 plus lined css file. The Sass used is no more usable then vanilla css, is difficult to expand upon and creates selectors which are over reliant on HTML.

## Nested example

The example below demonstrates the effect of nesting selectors on a simple navigation…

**HTML**

```
<nav class="primary-navigation">
  <ul>
    <li><a href="/">home</a></li>
    <li><a href="/about">about us</a></li>
    <li><a href="/services">services</a></li>
    <li><a href="/contact">contact</a></li>
  <ul>
</nav>
```

**Sass**

```
.primary-navigation {

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
      float:left;
  }

  a {
    display: block;
    padding: 6px 12px;
    text-decoration: none;
    color:grey;
    background:white;
  }

    a:hover {
    text-decoration: undeline;
  }

}
```

**CSS**

```
.primary-navigation ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.primary-navigation li {
  float:left;
}

.primary-navigation a {
  display: block;
  padding: 6px 12px;
  text-decoration: none;
  color:grey;
  background:white;
}

.primary-navigation a:hover {
  text-decoration: underline;
}
```

The nested Sass creates the very specific css selectors above, this css output is difficult to re-use and relies completely on the HTML structure. The problem with this becomes apparent when a secondary navigation is added….

**HTML**

```
<nav class="secondary-navigation">
  <ul>
    <li><a href="/terms">terms and conditions</a></li>
    <li><a href="/privacy">privacy policy</a></li>
  <ul>
</nav>
```

None of the css already written can be used on this secondary navigation as the selectors are too specific due to the nested Sass approach. To style this navigation we would need to add the below Sass creating another chunk of css which is mostly duplicated code…

**Sass**

```
.secondary-navigation {

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
      float:left;
  }

  a {
    display: block;
    padding: 6px 12px;
    text-decoration: none;
    color:white;
    background:black;
  }

    a:hover {
    text-decoration: undeline;
  }

}
```

**CSS**

```
.secondary-navigation ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.secondary-navigation li {
  float:left;
}

.secondary-navigation a {
  display: block;
  padding: 6px 12px;
  text-decoration: none;
  color:white;
  background:black;
}

.secondary-navigation a:hover {
  text-decoration: underline;
}
```

## A better way

A much cleaner approach would be to add a class to each HTML element creating selectors with no reliance or hierarchy…

**HTML**

```
<nav class="primary-navigation">
  <ul>
    <li class="navigation-item"><a href="/">home</a></li>
    <li class="navigation-item"><a href="/about">about us</a></li>
    <li class="navigation-item"><a href="/services">services</a></li>
    <li class="navigation-item"><a href="/contact">contact</a></li>
  <ul>
</nav>

<nav class="secondary-navigation">
  <ul>
    <li class="navigation-item"><a href="/terms">terms and conditions</a></li>
    <li class="navigation-item"><a href="/privacy">privacy policy</a></li>
  <ul>
</nav>
```

**CSS**

```
/* styling for both navigation areas */
nav ul  {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .navigation-item{
    float:left;
  }

  .navigation-item a{
     display: block;
     padding: 6px 12px;
     text-decoration: none;
  }

  .navigation-item a:hover{
       text-decoration: undeline;
  }

/* styling for primary navigation */
.primary-navigation {
  color:grey;
  background:white;
}

/* styling for secondary navigation */
.secondary-navigation {
  color:white;
  background:black;
}
```

### Not all bad

Nesting however is not all bad, if used correctly. Sticking with the example from above we can use nesting to style the **a** and **a:hover** selectors. These selectors will always be associated with the **.navigation-item** class and by using nesting are easier to maintain should that class change in the future

**Sass**

```
.navigation-item{
    float:left;

    a{
     display: block;
     padding: 6px 12px;
     text-decoration: none;
  }

    a:hover{
       text-decoration: undeline;
  }

}
```

### Keep it simple

In summary becoming to reliant on nesting can create over specific css selectors making it almost impossible to re-use code. It can also create large un manageable chunks of css that other developers will find difficult to work with (particularly if the code doesn’t fit neatly into a coding window). Nesting however does have a place if kept to a minimum (2 or 3 layers deep) and used only where necessary.

[Share on Bluesky](https://bsky.app/intent/compose?text=Say no to nesting+)

[Share on Twitter](https://twitter.com/intent/tweet?text=Say no to nesting&url=)
