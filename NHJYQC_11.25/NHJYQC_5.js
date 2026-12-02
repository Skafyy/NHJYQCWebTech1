$(document).ready(function() {
    $("#start-anim").click(function() {
        var doboz = $("#doboz");
        doboz.animate({ left: "600px", width: "450px", fontSize: "30pt" }, 1000)
             .animate({ top: "150px", width: "200px", height: "66px" }, 1000)
             .animate({ left: "50px", opacity: 0.4 }, 1000)
             .animate({ top: "0px", left: "300px", width: "300px", height: "60px", opacity: 1, fontSize: "12pt" }, 1000, function() {
                 alert("VÉGE");
             });
    });

    $("#hide-p").click(function() {
        $("#szovegek").slideUp(500, function() {
            alert("Bekezdések elrejtése");
        });
    });

    $("#toggle-box").click(function() {
        $("#doboz").slideToggle(500).slideToggle(500).animate({ left: "500px" }, 800);
    });
});