var text = prompt("Matn yozing:").trim();
var letter = prompt("Bitta harf yozing:").trim();

text = text.toLowerCase();
letter = letter.toLowerCase();

var count = 0;

for (var m = 0; m < text.length; m++) {
  if (text[m] === letter) {
    count++;
  }
}

alert("Matnda '" + letter + "' harfi " + count + " ta bor.");