function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier
  }
}
const double=createMultiplier(2)
console.log(double(5))
console.log(double(10)) 
const triple=createMultiplier(3)
console.log(triple(5))
console.log(triple(10))



let person = { name: 'rahim', age: 25, city: 'dhaka' };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
const courses = [
  { id: 1, title: 'JS Basics', price: 0 },
  { id: 2, title: 'React', price: 0 },
  { id: 3, title: 'Node.js', price: 15 },
];
let freeCourses = [];
for (let free of courses) {
  if (free.price === 0) {
    freeCourses.push(free.title);
  }
}
console.log(freeCourses)
//for getting index and value
const colors = ['blue', 'green', 'red', 'yellow'];
for(const [index, value] of colors.entries()){
  console.log(index, value)
}
let students = ['rahim', 'karim', 'jamal', 'kamal'];
let Name=students.map(name => name.toUpperCase());
console.log(Name);
let numbers=[1,2,3,4,5,6,7,8,9,10];
let evenNum = numbers.filter(num => num % 2 === 0);
console.log(evenNum);
let sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum);

//forEach method

const numbersArray = [1, 2, 3, 4, 8, 9];
const doubledArray = [];
numbersArray.forEach(num => {
  doubledArray.push(num * 2);
})
console.log(doubledArray)

const marks = [33,23, 44, 50, 55, 66, 77, 66, 89, 90];
marks.forEach((mark) => {
  if (mark > 50) {
    console.log(mark)

  }
})

let passMark = [];
let failMark = [];
marks.map((mark) => {
  if (mark >= 50) {
    passMark.push(mark)
  }
  else failMark.push(mark)
})
console.log(passMark);
console.log(failMark)