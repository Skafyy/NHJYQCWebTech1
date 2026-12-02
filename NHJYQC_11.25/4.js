$(document).ready(function() {
    $("#p-elrejt").click(function() {
        $("#bekezdesek p").hide();
    });
    $("#p-megjelenit").click(function() {
        $("#bekezdesek p").show();
    });
    $("#p-toggle").click(function() {
        $("#bekezdesek p").toggle();
    });

    $("#op-01").click(function() {
        $("#urlap-doboz").fadeTo("fast", 0.1);
    });
    $("#op-05").click(function() {
        $("#urlap-doboz").fadeTo("fast", 0.5);
    });
    $("#op-08").click(function() {
        $("#urlap-doboz").fadeTo("fast", 0.8);
    });

    $("#f-elrejt").click(function() {
        $("#urlap-doboz").hide();
    });
    $("#f-megjelenit").click(function() {
        $("#urlap-doboz").show();
    });
    $("#f-toggle").click(function() {
        $("#urlap-doboz").toggle();
    });
});