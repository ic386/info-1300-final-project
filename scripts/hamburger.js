/* when the hamburger button is clicked:
  if the navigation menu is not visible:
    remove .hidden from #menu
  else:
    add .hidden from #menu */

$("#burger").on("click", function () { // ← click event

    // ↓ action snippets ↓
    if ($("#menu").hasClass("accessible-hidden")) { // ← element has css class

        // ↓ action snippets (class on element) ↓
        $("#menu").removeClass("accessible-hidden");
        // ↑ action snippets (class on element) ↑

    } else { // ← element has css class

        // ↓ action snippets (class not on element) ↓
        $("#menu").addClass("accessible-hidden");
        // ↑ action snippets (class not on element) ↑

    } // ← element has css class

}); // ← click event

/* on page load (ready):
  if window is narrow:
    remove .hidden from #burger
   else if window is wide:
     add .hidden to #burger */

$(document).ready(function () { // ← page ready event

    if (window.matchMedia("(max-width: 650px)").matches) { // ← get browser width

        // ↓ action snippets (< width) ↓
        $("#burger").removeClass("hidden");
        $("#menu").addClass("accessible-hidden");
        // ↑ action snippets (< width) ↑

    } else { // ← get browser width

        // ↓ action snippets (> width) ↓
        $("#burger").addClass("hidden");
        $("#menu").removeClass("accessible-hidden");
        // ↑ action snippets (> width) ↑

    } // ← get browser width

}); // ← page ready event

/* on window resize:
  if window is narrow:
    add .hidden to #menu
  else if window is wide:
    remove .hidden from #menu */

$(window).on("resize", function () { // ← resize browser window event

    if (window.matchMedia("(max-width: 650px)").matches) { // ← get browser width

        // ↓ action snippets (< width) ↓
        $("#burger").removeClass("hidden");
        $("#menu").addClass("accessible-hidden");
        // ↑ action snippets (< width) ↑

    } else { // ← get browser width

        // ↓ action snippets (> width) ↓
        $("#burger").addClass("hidden");
        $("#menu").removeClass("accessible-hidden");

        // ↑ action snippets (> width) ↑

    } // ← get browser width

}); // ← resize browser window event
