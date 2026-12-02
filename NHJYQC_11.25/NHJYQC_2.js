$(document).ready(function() {
    $("#betolt-egy").click(function() {
        $.getJSON("NHJYQC_orarend1.json", function(data) {
            var ora = data.orarend[0];
            var html = "<h2>" + data.egyetem.nev + "</h2>" +
                       "<p><strong>Cím:</strong> " + data.egyetem.cim + "</p>" +
                       "<p><strong>Telefonszám:</strong><br>Vezetékes: " + data.egyetem.telefonszam.vezetekes + "<br>Mobil: " + data.egyetem.telefonszam.mobil + "</p>" +
                       "<h3>MI, PTI Órarend 2025</h3>" +
                       "<p><strong>Tárgy:</strong> " + ora.targy + "</p>" +
                       "<p><strong>Időpont:</strong><br>Nap: " + ora.idopont.nap + "<br>Tól: " + ora.idopont.tol + "<br>Ig: " + ora.idopont.ig + "</p>" +
                       "<p><strong>Helyszín:</strong> " + ora.helyszin + "</p>" +
                       "<p><strong>Oktató:</strong> " + ora.oktato + "</p>" +
                       "<p><strong>Szak:</strong> " + ora.szak + "</p>" +
                       "<p><strong>Típus:</strong> " + ora.tipus + "</p>";
            $("#TERULET").html(html);
        });
    });

    $("#betolt-mind").click(function() {
        $.getJSON("NHJYQC_orarend1.json", function(data) {
            var html = "<h2>" + data.egyetem.nev + "</h2>" +
                       "<p><strong>Cím:</strong> " + data.egyetem.cim + "</p>" +
                       "<h3>MI, PTI Teljes Órarend</h3>";
            
            $.each(data.orarend, function(index, ora) {
                html += "<div class='ora-blokk'>" +
                        "<p><strong>Tárgy:</strong> " + ora.targy + " (" + ora.tipus + ")</p>" +
                        "<p><strong>Időpont:</strong> " + ora.idopont.nap + ", " + ora.idopont.tol + " - " + ora.idopont.ig + "</p>" +
                        "<p><strong>Helyszín:</strong> " + ora.helyszin + " | <strong>Oktató:</strong> " + ora.oktato + "</p>" +
                        "</div>";
            });
            $("#TERULET").html(html);
        });
    });
});