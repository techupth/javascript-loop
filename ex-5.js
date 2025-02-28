// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here
let orderOfCharactor = [];
let word = [];
for(let i = 0; i < companyName.length; i++){
    orderOfCharactor[i] = i+1;
    word[i] = companyName[i];
}

// console.log(orderOfCharactor)
// console.log(word)

for(let i = 0; i < companyName.length; i++){
    console.log(`Number ${orderOfCharactor[i]} character is ${word[i]}`);
}
