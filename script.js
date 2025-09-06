document.getElementById('changeTextBtn').onclick = function() {
  document.getElementById('myParagraph').textContent = "Pandesal na malunggay ay masarap.";
};

document.getElementById('addItemBtn').onclick = function() {
  const ul = document.getElementById('hobbyList');
  const newLi = document.createElement('li');
  newLi.textContent = "Coding";
  ul.appendChild(newLi);
};

document.getElementById('removeElementBtn').onclick = function() {
  const ul = document.getElementById('hobbyList');
  if (ul.lastElementChild) {
    ul.removeChild(ul.lastElementChild);
  }
};
