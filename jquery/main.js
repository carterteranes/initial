$(".dark-btn").click(
    function(){
  $(".container").toggleClass("dark");
  $(".box").toggleClass("dark");
}
);

$(".reveal-btn").click(
    function(){
        $(".chair").toggleClass("reveal");
    }
);

    $( ".draggable" ).draggable({
        grid: [20,20]
    });