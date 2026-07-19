# Project, Milestone 3: Design Journal

[← Table of Contents](journal.md)


> **Replace ALL _TODOs_ with your work.** (There should be no TODOs in the final submission.)
>
> Be clear and concise in your writing. Bullets points are encouraged.
>
> Place all design journal images inside the "design-plan" folder and then link them in Markdown so that they are visible in Markdown Preview.
>
> **Everything, including images, must be visible in _Markdown: Open Preview_.** If it's not visible in the Markdown preview, then we can't grade it. We also can't give you partial credit either. **Please make sure your design journal is easy to read for the grader** (no side-ways images, etc.); in Markdown preview the **question _and_ answer should have a blank line between them**.


## Modal Interactivity Brainstorm
> Using the audience goals you identified, brainstorm possible options for **modal** interactivity to enhance the functionality of the site while also assisting the audience with their goals.
> Briefly explain each idea. (1 sentence)
> Note: You may find it easier to sketch for brainstorming. That's fine too. Do whatever you need to do to explore your ideas.

- Expand on what exactly what is in each food group, such as what ingredients of the recipe is part of the food group in the recipes page.
- Expanding on the image of the food to take a closer examination of the cuisine.

## Interactivity Design Ideation
> Explore the possible design solutions for the interactivity.
> Sketch (design sketch) at least one idea for the modal and at least one idea for the hamburger menu interactivity.
> Annotate each sketch explaining what happens when a user takes an action. (e.g. When user clicks this, something else appears.)
> Do not include HTML/CSS annotations in your sketches!

![Interactivity Design Ideation Sketches](m3-1.jpg)


## Final Interactivity Design Sketches
> Create _polished_ design sketch(es) (it's still a sketch, but with a little more care taken to communicate ideas clearly to the graders) to plan your interactivity.
> Add annotations to explain what happens when the user takes an action.
> Include as many sketches as necessary to communicate your design (ask yourself, could another 1300 take these sketches an implement my design?)

**Modal design sketches:**

![Final Interactivity Design Ideation Sketches](finaldesignsketch-2.jpg)

**Hamburger drop-down navigation menu design sketches:**

![Final Interactivity Design Ideation Sketches](finaldesignsketch-3.jpg)


## Interactivity Rationale
> Describe the purpose of your proposed interactivity.
> Provide a brief rationale explaining how your proposed interactivity addresses the goals of your site's audience.
> This should be about a paragraph. (2-3 sentences)

Modal Design Rationale:
The reason that I am implementing a modal within my website is because it would address the user's goal of recipes to be concise and legible. Adding a modal that would zoom in on an image to view it better would make it more legible to address accessibility issues if the image is too small for them to see.

Hamburger Design Rationale:
The reason that I am implementing a hamburger design wtihin my website is to address the user's goals of clarity. If they have no need for the rest of the pages that are within the website, they should be able to close it at will, and when they do need it, they should be able to open it at will.


## Interactivity Planning Sketches
> Produce planning sketches that include all the details another 1300 student would need to implement your interactivity design.
> Your planning sketches should include _all_ HTML elements needed for the interactivity; _annotations_ for the element types, their unique IDs, and CSS classes; and lastly the initial CSS classes.

**Modal planning sketches:**

![Final Interactivity Design Ideation Sketches - modal](m3-4.jpg)

**Hamburger drop-down navigation menu planning sketches:**

![Final Interactivity Design Ideation Sketches - hamburger](m3-5.jpg)


## Interactivity Pseudocode Plan
> Write your interactivity pseudocode plan here.
> Pseudocode is not JavaScript. Do not put JavaScript code here.

**Modal pseudocode:**

> Pseudocode to open the modal:

```
when #seafoodbutton is clicked:
remove hidden from #transparent
```

> Pseudocode to close the modal:

```
when #close is clicked:
add .hidden to #transparent
```

**Hamburger menu pseudocode:**

> Pseudocode to show/hide (toggle) the navigation menu (narrow screens) when the hamburger button is clicked:

```
when the hamburger button is clicked:
  if the navigation menu is not visible:
    remove .hidden from #menu
  else:
    add .hidden from #menu
```

> If the browser window is wide when the page loads, the hamburger button should not be visible.
> Showing and hiding the hamburger button should be accomplished using media queries.
>
> However, JavaScript should be used for the navigation menu's visibility.
> If the browser window is narrow when the page loads, the navigation should be hidden.
> Complete the pseudocode to show/hide (toggle) the navigation on page load:

```
on page load (ready):
  if window is narrow:
    remove .hidden from #burger
   else if window is wide:
     add .hidden to #burger
```

> If the browser window is resized from wide to narrow, the navigation should be hidden.
> If the browser window is resized from narrow to wide, the navigation should be visible.

```
on window resize:
  if window is narrow:
    add .hidden to #menu
  else if window is wide:
    remove .hidden from #menu
```

## References

### Collaborators
> List any persons you collaborated with on this project.

I did not collaborate with anyone on this project.

### Reference Resources
> Did you use any resources not provided by this class to help you complete this assignment? (Do not list the course resources or the Mozilla documentation.)
> List any external resources you referenced in the creation of your project. (i.e. ChatGPT, etc.)
>
> Provide the URL to the resources you used and include a short description of how you used each resource.

https://thetableofspice.com/recipes/kulfi-tres-leches-cupcakes/ - I used this website for content to add additional pages to my website.

[← Table of Contents](journal.md)
