// Exercise #5: Concatenate the Alphabets
let companyName = "TechUp";

// Start coding here
//บอกลำดับตัวอักษร
for (let i = 0; i < companyName.length; i++) {
    let newName = " Number " + (i + 1) + " character is " + companyName[i];
    console.log(newName);
}