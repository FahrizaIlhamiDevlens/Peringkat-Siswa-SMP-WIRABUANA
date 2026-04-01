function cekNilai(value) {
  value = Number(value);

  if (value >= 90) {
    return "A";
  } else if (value >= 80) {
    return "B";
  } else if (value >= 70) {
    return "C";
  } else {
    return "D";
  }
}

function tampilNilai(button) {
  let baris = button.closest("tr");

  let nilai = baris.querySelector(".masukNilai").value;

  let hasil = cekNilai(nilai);

  baris.querySelector(".hasilNilai").innerHTML = hasil;
}
