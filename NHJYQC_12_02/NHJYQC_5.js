$(document).ready(function () {
    $("#indit").click(function () {
        $("#doboz").animate({ left: "300px", width: "400px", fontSize: "24pt" }, 1000);
        $("#doboz").animate({ top: "200px", height: "120px", fontSize: "16pt" }, 1000);
        $("#doboz").animate({ left: "0px", width: "300px", opacity: 0.4 }, 1000);
        $("#doboz").animate({ top: "0px", height: "70px", opacity: 1.0, fontSize: "12pt" }, 1000, function () {
            alert("VÉGE");
        });
    });

    $("#kapcsolo").click(function () {
        $("#doboz").slideToggle(600);
    });
});