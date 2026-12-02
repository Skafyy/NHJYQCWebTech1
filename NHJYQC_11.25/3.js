$(document).ready(function() {
    $("#fejlec").mouseleave(function() {
        alert("Elhúztad az egeret a fejlécről!");
    });

    $("#katt1").click(function() {
        $("#p1").hide();
    });

    $("#katt2").dblclick(function() {
        $("#p2").hide();
    });

    $("#jelentkezes").mouseenter(function() {
        alert("Információs ablak: Kattints a jelentkezéshez!");
    });

    $("input").hover(
        function() {
            $(this).css("border", "2px solid red");
        },
        function() {
            $(this).css("border", "1px solid gray");
        }
    );

    $("input").focus(function() {
        $(this).css("background-color", "#e0f7fa");
    });

    $("input").blur(function() {
        $(this).css("background-color", "white");
    });
});