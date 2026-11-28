---
title: "Sass variables and how to use them"
description: "An introduction to Sass variables, including how too use them and how to name them."
permalink: posts/sass-variables-and-how-to-use-them/index.html
date: '2014-06-18'
tags: SASS,CSS,Front End Development
---

[Post link](https://cathydutton.co.uk/posts/sass-variables-and-how-to-use-them/)

[bridgy link](https://brid.gy/publish/twitter)

Published on June 18th 2014 [Cathy Dutton](https://cathydutton.co.uk/)

Sass variables are used to store information that you want to reuse throughout your project. Using variables allows you to make site wide changes by adjusting just one value, making updates much simpler and quicker.

Despite being one of the most basic features of Sass variables are still often misused…

## Good variable usage

```
$color-primary: #ffa600;

h1{
  color: $color-primary;
}

button-checkout {
  background-color: $color-primary
}
```

A websites primary colour will be used throughout the site on buttons, links, borders etc. If the colour is updated the change can be easily rolled out across the site by changing the variables value.

## Bad variable usage

```
$liststyle: none;

.main-navigation {
  list-style: $liststyle;
}

.tab-list{
  list-style: $liststyle;
}
```

List elements can appear in various sections of a website for example in the main navigation, in the footer as secondary navigation, or in the site copy as a list of services or products.

Changing the style of one list does not necessarily mean all list styles will need to be updated. The navigation for example my be set with list-style: none; whereas the list in the websites copy may have list-style:circle;.

Using a variable for list-style (as above) is therefore no more efficient then simply adding the style in each use case, or by setting a default which can be over-ridden where necessary.

```
ul, li {
  list-style: none;
}

.list-circle{
  list-style:circle;
}
```

Creating excess variables like this can bulk up the Sass files and although they don’t output any extra css it is better to keep variable to a minimum.

### Naming

Variables need to be named in a way which makes them simple to re-use. Keep the naming convention standard, start generic getting more specific with each word if necessary. This keeps the variables easier to identify or find further down the line.

```
$orange: #ffa600;
$grey: #f3f3f3;
$blue: #82d2e5;

$color-primary: $orange;
$color-secondary: $grey;
$color-tertiary: $blue;

$link-primary: $green;
$link- secondary: $blue;
$link- external: $grey;
```

Don’t be too generic with variable names. If it is not clear where the variable may have been used updating it could cause issues or prevent people from using it in the future.

### Structure

Keep variables on the correct pages, site wide variables should be kept on in variables.scss in the base folder of a site. Module specific variables should be kept on the relevant modules Sass file.

**Base.scss**

```
$font-primary: font-family: roboto, sans-serif;
$font-secondary: arial, helvetica, sans-serif;
```

**tab.scss**

```
$tab-radius: 5px;
$tab-color: $grey;
```

**Folder structure**

```
@import base/_variables.scss;
@import base/_mixins.scss;
@import base/_placeholders.scss;

@import modules/_buttons.scss;
@import modules/_lists.scss;
@import modules/_tabs.scss;
```

[Share on Bluesky](https://bsky.app/intent/compose?text=Sass variables and how to use them+https://cathydutton.co.uk/posts/sass-variables-and-how-to-use-them/)

[Share on Twitter](https://twitter.com/intent/tweet?text=Sass variables and how to use them&url=https://cathydutton.co.uk/posts/sass-variables-and-how-to-use-them/)
