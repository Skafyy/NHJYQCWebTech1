$(document).ready(function () {
    $("#p_elrejt").click(function () {
        $("#bekezdesek p").hide();
    });
    $("#p_megjelenit").click(function () {
        $("#bekezdesek p").show();
    });
    $("#p_kapcsolo").click(function () {
        $("#bekezdesek p").toggle();
    });

    $("#op_01").click(function () {
        $("#urlap_doboz").fadeTo(400, 0.1);
    });
    $("#op_05").click(function () {
        $("#urlap_doboz").fadeTo(400, 0.5);
    });
    $("#op_08").click(function () {
        $("#urlap_doboz").fadeTo(400, 0.8);
    });

    $("#f_elrejt").click(function () {
        $("#urlap_doboz").hide();
    });
    $("#f_megjelenit").click(function () {
        $("#urlap_doboz").show();
    });
    $("#f_kapcsolo").click(function () {
        $("#urlap_doboz").toggle();
    });
});