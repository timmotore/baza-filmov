$(document).ready(function () {

    /* ---------- ZANRI ---------- */

    // Gumb "Dodaj" pri zanrih je omogocen samo, ce je v polju besedilo
    function posodobiGumbeZanrov() {
        var imaBesedilo = $.trim($("#vnosZanra").val()) !== "";
        $("#dodajZanr")
            .prop("disabled", !imaBesedilo)
            .toggleClass("btn-secondary", imaBesedilo)
            .toggleClass("btn-outline-secondary", !imaBesedilo);

        $("#brisiZanr").prop("disabled", $("#seznamZanrov .active").length === 0);
    }

    // Izbira zanra: hkrati je lahko izbran samo en
    $("#seznamZanrov").on("click", "li", function () {
        $("#seznamZanrov li").removeClass("active");
        $(this).addClass("active");
        posodobiGumbeZanrov();
        posodobiGumbeFilmov();
    });

    // Dodajanje novega zanra
    function dodajZanr() {
        var ime = $.trim($("#vnosZanra").val());
        if (ime === "") {
            return;
        }

        // prepreci podvojene zanre
        var obstaja = false;
        $("#seznamZanrov li").each(function () {
            if ($(this).text().toLowerCase() === ime.toLowerCase()) {
                obstaja = true;
            }
        });
        if (obstaja) {
            alert("Žanr \"" + ime + "\" že obstaja.");
            return;
        }

        var novZanr = $("<li>").addClass("list-group-item").text(ime);
        $("#seznamZanrov li").removeClass("active");
        novZanr.addClass("active");          // nov zanr je takoj izbran
        $("#seznamZanrov").append(novZanr);

        $("#vnosZanra").val("");
        posodobiGumbeZanrov();
        posodobiGumbeFilmov();
    }

    $("#dodajZanr").on("click", dodajZanr);
    $("#vnosZanra").on("input", posodobiGumbeZanrov);
    $("#vnosZanra").on("keypress", function (e) {
        if (e.which === 13) {               // Enter
            dodajZanr();
        }
    });

    // Brisanje izbranega zanra
    $("#brisiZanr").on("click", function () {
        $("#seznamZanrov .active").remove();
        posodobiGumbeZanrov();
        posodobiGumbeFilmov();
    });


    /* ---------- FILMI ---------- */

    // "Dodaj" je omogocen, ce je vpisan naslov IN je izbran zanr
    function posodobiGumbeFilmov() {
        var imaNaslov = $.trim($("#vnosFilma").val()) !== "";
        var imaZanr = $("#seznamZanrov .active").length > 0;
        $("#dodajFilm").prop("disabled", !(imaNaslov && imaZanr));

        $("#brisiFilme").prop("disabled", $("#tabelaFilmov tbody .table-danger").length === 0);
    }

    // Ponovno ostevilci vrstice (1, 2, 3, ...)
    function ostevilciFilme() {
        $("#tabelaFilmov tbody tr").each(function (indeks) {
            $(this).find("td:first").text(indeks + 1);
        });
    }

    // Dodajanje filma v tabelo
    function dodajFilm() {
        var naslov = $.trim($("#vnosFilma").val());
        var zanr = $("#seznamZanrov .active").text();

        if (naslov === "") {
            return;
        }
        if (zanr === "") {
            alert("Najprej izberi žanr.");
            return;
        }

        var stevilka = $("#tabelaFilmov tbody tr").length + 1;
        var datum = new Date().toISOString();

        var vrstica = $("<tr>")
            .append($("<td>").text(stevilka))
            .append($("<td>").text(naslov))
            .append($("<td>").text(zanr))
            .append($("<td>").text(datum));

        $("#tabelaFilmov tbody").append(vrstica);

        $("#vnosFilma").val("");
        posodobiGumbeFilmov();
    }

    $("#dodajFilm").on("click", dodajFilm);
    $("#vnosFilma").on("input", posodobiGumbeFilmov);
    $("#vnosFilma").on("keypress", function (e) {
        if (e.which === 13) {
            dodajFilm();
        }
    });

    // Klik na film ga oznaci / odznaci
    $("#tabelaFilmov tbody").on("click", "tr", function () {
        $(this).toggleClass("table-danger");
        posodobiGumbeFilmov();
    });

    // Brisanje vseh oznacenih filmov in posodobitev zaporednih stevilk
    $("#brisiFilme").on("click", function () {
        $("#tabelaFilmov tbody .table-danger").remove();
        ostevilciFilme();
        posodobiGumbeFilmov();
    });


    posodobiGumbeZanrov();
    posodobiGumbeFilmov();
});
