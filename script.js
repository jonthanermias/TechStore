// Funktion som körs när användaren klickar på "Skicka"-knappen
function skickaFormular() {
    // Hämtar värdet från namnfältet via dess id
var namn = document.getElementById("namn").value;

    // Hämtar värdet från e-postfältet via dess id
var epost = document.getElementById("epost").value;

    // Hämtar värdet från meddelandefältet via dess id
var meddelande = document.getElementById("meddelande").value;

    // Kontrollerar om något fält är tomt
if (namn === "" || epost === "" || meddelande === "") {
        // Visar en varning om något fält saknas
        alert("Vänligen fyll i alla fält!");
    } else {
        // Visar bekräftelsetexten som är dold från början
    document.getElementById("bekräftelse").style.display = "block"
    
        // Tömmer namnfältet efter att formuläret skickats
    document.getElementById("namn").value = "";

        // Tömmer e-postfältet efter att formuläret skickats
    document.getElementById("epost").value = "";

        // Tömmer meddelandefältet efter att formuläret skickats
    document.getElementById("meddelande").value = "";
    }
}
