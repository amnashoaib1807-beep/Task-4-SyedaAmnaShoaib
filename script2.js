let amount = Number(prompt("Enter total shopping amount:"))

if (amount > 5000) { console.log("You get a 20% discount!") }
else if (amount >= 3000 && amount <= 5000) { console.log("You get a 10% discount!") }
else { console.log("No discount available.") }