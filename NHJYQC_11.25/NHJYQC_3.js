$(document).ready(function () {
    $("#fejlec").mouseleave(function () {
        alert("Elhúztad az egeret a fejlécről!");
    });

    $("#katt1").click(function () {
        $("#p1").hide();
    });

    $("#katt2").dblclick(function () {
        $("#p2").hide();
    });

    $("#jelentkezes").mouseenter(function () {
        alert("Kattints a gombra a jelentkezés elküldéséhez!");
    });

    $(".mezo").hover(
        function () {
            $(this).css("border-color", "red");
        },
        function () {
            $(this).css("border-color", "#999");
        }
    );

    $(".mezo").focus(function () {
        $(this).css("background-color", "#e0f2fe");
    });

    $(".mezo").blur(function () {
        $(this).css("background-color", "#ffffff");
    });
});