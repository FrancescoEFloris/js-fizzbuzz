//  1. la console deve stampare da 1 a 100 e poi scrivere i numeri.
//  2. Scrivo un altra condizione che è vera solo se, sia la divisione per 3 sia quella per 5
//     da come resto 0 e in questo caso sovrascrivo la variabile con FizzBuzz.
//  3. scrivo una condizione if che divide il risultato per 3 e se il resto è zero sovrascrive il numero con Fizz.
//  4. scrivo una condizione if che divide il risultato per 5 e se il resto è zero sovrascrive il numero con Buzz.
//  5. se nessuna delle 3 condizioni si verifica scrivo il numero direttamente



// conto da 1 a 100
for (let num = 1; num <= 100; num += 1) {
    //controllo se il numero è un multiplo sia di 3 che di 5
    if (num % 3 === 0 && num % 5 === 0) {
        console.log(`FizzBuzz`);
    }
    //controllo se il numero è un multiplo di 3
    else if (num % 3 === 0) {
        console.log(`Fizz`);
    }
    //controllo se il numero è un multiplo di 5
    else if (num % 5 === 0) {
        console.log(`Buzz`);
    }
    //se non fosse multiplo ne di 3 ne di 5 scrivo il numero stampato dalla console
    else {
        console.log(num);
    }
}