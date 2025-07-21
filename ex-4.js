// Exercise #4: Displaying Restaurant Name
let restaurants = ["KFC", "MOMO PARADISE", "Nabezo"];
let newRestaurants = [];
// Start coding here
//เพิ่มคำ
for (let i = 0; i < restaurants.length; i++) {
  let newName = "Restaurant Name:" + restaurants[i];
  newRestaurants.push(newName);
}

console.log(newRestaurants);
