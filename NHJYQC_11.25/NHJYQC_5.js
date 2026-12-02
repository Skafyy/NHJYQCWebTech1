$(document).ready(function () {
    $("#anim_indit").click(function () {
        $("#doboz")
            .animate({ left: "600px", width: "450px", fontSize: "30pt" }, 1000)
            .animate({ top: "200px", width: "250px", height: "66px" }, 1000)
            .animate({ left: "0px", opacity: 0.4 }, 1000)
            .animate({ left: "300px", top: "0px", width: "300px", height: "60px", opacity: 1, fontSize: "12pt" }, 1000, function () {
                alert("VÉGE");
            });
    });

    $("#p_elrejt").click(function () {
        $("#szoveg_blokk").slideUp(600, function () {
            alert("Bekezdések elrejtése");
        });
    });

    $("#osszecsuk_kinyit").click(function () {
        $("#doboz")
            .slideUp(500)
            .slideDown(500)
            .animate({ left: "500px" }, 800);
    });
});