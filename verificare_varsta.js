function poateVota(varsta) {
    // Această structură funcționează, dar este prea lungă pentru o decizie simplă.
    let rezultat;
    if (varsta >= 18) {
        rezultat = true;
    } else {
        rezultat = false;
    }
    return rezultat;
}

// Apelarea funcției pentru test
console.log(poateVota(20)); // Ar trebui să afișeze: true
console.log(poateVota(16)); // Ar trebui să afișeze: false
