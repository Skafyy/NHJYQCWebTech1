$(document).ready(function () {

    $("button").button();
    $(document).tooltip();
    $("#datum").datepicker({
        dateFormat: "yy-mm-dd"
    });

    $("#doboz").draggable().resizable();

    $("#indit").click(function () {
        $("#doboz")
            .animate({ left: "250px", width: "350px" }, 800)
            .animate({ top: "80px", height: "110px" }, 800)
            .animate({ left: "0px", top: "0px", width: "280px", height: "80px" }, 800, function () {
                $("#uzenet_dialog").dialog({
                    modal: true,
                    buttons: {
                        Rendben: function () {
                            $(this).dialog("close");
                        }
                    }
                });
            });
    });

    $("#effekt").click(function () {
        $("#doboz").effect("shake", { times: 4, distance: 10 }, 600);
    });

    let kek = false;
    $("#szinvaltas").click(function () {
        if (!kek) {
            $("#doboz").animate({ backgroundColor: "#60a5fa", color: "#ffffff" }, 600);
        } else {
            $("#doboz").animate({ backgroundColor: "#f4dc60", color: "#000000" }, 600);
        }
        kek = !kek;
    });

$("#szamol").click(function () {
        const aStr = $("#a_ertek").val().trim();
        const bStr = $("#b_ertek").val().trim();
        const op = $("input[name='muvelet']:checked").val();

        if (aStr === "" || bStr === "" || !Number.isInteger(Number(aStr)) || !Number.isInteger(Number(bStr))) {
            $("#eredmeny").text("Két egész számot adj meg!");
            return;
        }

        const a = parseInt(aStr, 10);
        const b = parseInt(bStr, 10);
        let res = 0;

        switch (op) {
            case "+": res = a + b; break;
            case "-": res = a - b; break;
            case "*": res = a * b; break;
            case "/": res = b !== 0 ? (a / b).toFixed(2) : "Nullával nem osztunk!"; break;
        }

        $("#eredmeny").text(res);

        $("#eredmeny_doboz").effect("highlight", { color: "#bbf7d0" }, 1000);

        $("#eredmeny_doboz").position({
            my: "left center",
            at: "right+15 center",
            of: "#szamol"
        });
    });
});