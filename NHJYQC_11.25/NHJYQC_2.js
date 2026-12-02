$(document).ready(function () {
    function fejlecHtml(adat) {
        let html = `<h3>${adat.egyetem}</h3>`;
        html += `<p><strong>Cím:</strong> ${adat.cim}</p>`;
        html += `<p><strong>Telefonszám:</strong><br>Vezetékes: ${adat.telefonszam.vezetekes}<br>Mobil: ${adat.telefonszam.mobil}</p>`;
        html += `<h4>MI, PTI Órarend 2025</h4>`;
        return html;
    }

    function oraHtml(ora) {
        return `
            <div class="ora-kartya">
                <p><strong>Tárgy:</strong> ${ora.targy}</p>
                <p><strong>Időpont:</strong><br>Nap: ${ora.idopont.nap}<br>Tól: ${ora.idopont.tol}<br>Ig: ${ora.idopont.ig}</p>
                <p><strong>Helyszín:</strong> ${ora.helyszin}</p>
                <p><strong>Oktató:</strong> ${ora.oktato}</p>
                <p><strong>Szak:</strong> ${ora.szak}</p>
                <p><strong>Típus:</strong> ${ora.tipus}</p>
            </div>
        `;
    }

    $("#betolt_egy").click(function () {
        $.getJSON("NHJYQC_orarend1.json", function (adat) {
            let html = fejlecHtml(adat);
            const kivalasztott = adat.orak[2];
            html += oraHtml(kivalasztott);
            $("#terulet").html(html);
        });
    });

    $("#betolt_teljes").click(function () {
        $.getJSON("NHJYQC_orarend1.json", function (adat) {
            let html = fejlecHtml(adat);
            adat.orak.forEach(function (ora) {
                html += oraHtml(ora);
            });
            $("#terulet").html(html);
        });
    });
});