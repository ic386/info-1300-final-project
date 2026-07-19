/* when #seafoodbutton is clicked:
remove hidden from #transparent */

$("#seafoodbutton").on("click", function () { // ← click event

  // ↓ action snippets ↓
  $("#transparent").removeClass("hidden");
  // ↑ action snippets ↑

}); // ← click event

/* when #close is clicked:
add .hidden to #transparent */

$("#closebutton").on("click", function () { // ← click event

  // ↓ action snippets ↓
  $("#transparent").addClass("hidden");
  // ↑ action snippets ↑

}); // ← click event
