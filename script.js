let condition ={
  upperCase:true,
  lowerCase:true,
  numbers:false,
  specialCharacter:true,
}
console.log(condition)

let character = [
  ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","v","w","X","Y","Z"],
  ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
  [1,2,3,4,5,6,7,8,9,0],
  ["!","@","#","*","_"]
]


let passCondition=[];
let passLength = 12;
let password = []

// function conditions(){
//   condition.upperCase && passCondition.push( "upper")
//   condition.lowerCase && passCondition.push( "lower")
//   condition.numbers && passCondition.push( "number")
//   condition.specialCharacter && passCondition.push( "special")
// }

// conditions()

for (let i = 0; i < passLength ; i++){
  let randomIndex1 = Math.floor(Math.random()* 4)
  let randomIndex2 = Math.floor(Math.random()* character[randomIndex1].length)
  password += character[randomIndex1][randomIndex2]
}

console.log(password)