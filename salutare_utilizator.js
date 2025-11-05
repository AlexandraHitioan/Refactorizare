function creeazaMesaj(nume, oras) {
    // Concatenarea tradițională este anevoioasă și greu de urmărit.
    let mesaj = `Salut, mă numesc ${nume} și locuiesc în orașul ${oras}.`;
    return mesaj;
}

// Apelarea funcției pentru test
console.log(creeazaMesaj("Alex", "Oradea"));
