// 1. Terdapat string "NEGIE1", silahkan reverse alphabet nya dengan angka tetap diakhir kata Hasil = "EIGEN1"

/**
 *
 * @param {string} str
 * @returns {string}
 */
function transform(str) {
  const prefix = str.match('[a-zA-Z]+')?.[0];
  const suffix = str.slice(prefix.length);

  return prefix.split('').reverse().join('') + suffix;
}

const value = 'NEGIE1';
const result = transform(value);
console.info(result);

// 2. Diberikan contoh sebuah kalimat, silahkan cari kata terpanjang dari kalimat tersebut, jika ada kata dengan panjang yang sama silahkan ambil salah satu
/**
 *
 * @param {string} str
 * @returns {string}
 */
function longest(str) {
  const word = str.split(' ');
  const longestWord = word.sort((a, b) => b.length - a.length)[0];

  return `${longestWord}: ${longestWord.length} character`;
}

const sentence = 'Saya sangat senang mengerjakan soal algoritma';
console.info(longest(sentence));

// 3. Terdapat dua buah array yaitu array INPUT dan array QUERY, silahkan tentukan berapa kali kata dalam QUERY terdapat pada array INPUT
const INPUT = ['xc', 'dz', 'bbb', 'dz'];
const QUERY = ['bbb', 'ac', 'dz'];
const found = QUERY.map((q) => INPUT.filter((i) => i === q).length);

console.info(found);

//  4. Cari hasil dari pengurangan dari jumlah diagonal sebuah matrik NxN
const matrix = [
  [1, 2, 0],
  [4, 5, 6],
  [7, 8, 9],
];

function calcuteM(matrixN) {
  let n = matrix.length;
  let primary = 0;
  let secondary = 0;

  for (let i = 0; i < n; i++) {
    primary += matrixN[i][i];
    secondary += matrixN[i][n - 1 - i];
  }

  return primary - secondary;
}

console.info(calcuteM(matrix));
