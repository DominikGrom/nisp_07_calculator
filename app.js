function dodaj(wartosc) {
  document.getElementById("wynik").value += wartosc;
}

function wyczysc() {
  document.getElementById("wynik").value = "";
}

function oblicz() {
  try {
    document.getElementById("wynik").value = eval(document.getElementById("wynik").value);
  } catch {
    alert("Błąd!");
  }
}