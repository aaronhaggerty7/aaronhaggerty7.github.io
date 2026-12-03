function bigger() {
  var textArea = document.getElementById("textArea");
  textArea.style.fontSize = "24pt";
}
function changeStyle() {
  var textArea = document.getElementById("textArea");

  if (document.getElementById("fancy").checked) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}
function moo() {
  var textArea = document.getElementById("textArea");
  var sentences = textArea.value.toUpperCase().split(".");

  for (var i = 0; i < sentences.length; i++) {
    var sentence = sentences[i].trim();

    if (sentence !== "") {
      var words = sentence.split(" ");
      words[words.length - 1] += "-Moo";
      sentences[i] = words.join(" ");
    }
  }

  textArea.value = sentences.join(". ");
}