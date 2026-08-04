let condition ={
  upperCase:true,
  lowerCase:true,
  numbers:false,
  specialCharacter:true,
}
console.log(condition)
let characterList = ["upper","lower","number","special"]
let character = {
  upper:["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","v","w","X","Y","Z"],
  lower:["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
  number:[1,2,3,4,5,6,7,8,9,0],
  special:["!","@","#","$","%","&","*","_","/"]
}
let passCondition=[];
let passLength = 12;
let password = []

function conditions(){
  passCondition.push( condition.upperCase && "upper")
  passCondition.push( condition.lowerCase && "lower")
  passCondition.push( condition.numbers && "number")
  passCondition.push( condition.specialCharacter && "special")
  console.log(passCondition)
}
conditions()


for (let i = 0; i < passLength.length ; i++){
  let randomInt = Math.floor(Math.random()* passLength.length)
  
}