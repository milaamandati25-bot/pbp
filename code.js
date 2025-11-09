let lahan = [
  ["subur", "subur", "kering", "subur"],
  ["kering", "tandus", "subur", "kering"],
  ["subur", "subur", "kering", "subur"],
  ["tandus", "kering", "kering", "kering"],
];


let cuaca = {
  suhu: 23, 
  kelembapan: 60,
  angin: 14, 
};



for (let i = 0; i < lahan.length; i++) {
  let baris = lahan[i];
  let suburCount = 0;

  for (let j = 0; j < baris.length; j++) {
    if (baris[j] === "subur") suburCount++;
  }

  if (suburCount < baris.length / 2) {
    for (let j = 0; j < baris.length; j++) baris[j] = "kering";
  }
}



let totalSubur = 0;

for (let i = 0; i < lahan.length; i++) {
  for (let j = 0; j < lahan[i].length; j++) {
    if (lahan[i][j] === "subur") totalSubur++;
  }
}


let cuacaCocok = true;

if (cuaca.suhu < 20 || cuaca.suhu > 30) cuacaCocok = false;
if (cuaca.kelembapan <= 50) cuacaCocok = false;
if (cuaca.angin >= 15) cuacaCocok = false;


let totalDitanami = cuacaCocok ? totalSubur : 0;


console.log("Total petak subur:", totalSubur);
console.log("Total petak yang ditanami:", totalDitanami);


if (cuacaCocok) {
  console.log("Cuaca cocok untuk bercocok tanam.");
} else {
  console.log("Peringatan: Cuaca tidak cocok untuk bercocok tanam.");
}