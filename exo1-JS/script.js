const input1 = document.createElement('input');
input1.type = 'number';
input1.id = 'counter';
input1.value = '0';

document.body.appendChild(input1);

const signe = document.createElement('span');
signe.textContent = '+';
document.body.appendChild(signe);
document.querySelector('span').style.margin = '0 10px';

const input2 = document.createElement('input');
input2.type = 'number';
input2.id = 'counter2';
input2.value = '0';

document.body.appendChild(input2);

const resultat = document.createElement('div');
document.body.appendChild(resultat);
document.querySelector('div').style.marginLeft = '10px';

// axe d'amélioration : les ecouteurs d'événements sont identiques, on pourrait factoriser le code pour éviter la répétition
// on pourrait créer une fonction qui sera appelé avec pour argument counter et counter2 pour éviter la répétition du code

document.getElementById('counter').addEventListener('input', function() {
    const value1 = parseInt(document.getElementById('counter').value) || 0;
    const value2 = parseInt(document.getElementById('counter2').value) || 0;
    const sum = value1 + value2;
    resultat.textContent = `= ${sum}`;
});

document.getElementById('counter2').addEventListener('input', function() {
    const value1 = parseInt(document.getElementById('counter').value) || 0;
    const value2 = parseInt(document.getElementById('counter2').value) || 0;
    const sum = value1 + value2;
    resultat.textContent = `= ${sum}`;
});


document.body.style.display = 'flex';