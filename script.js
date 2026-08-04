let condition ={
  upperCase:true,
  lowerCase:false,
  numbers:false,
  specialCharacter:false,
}

let character = [
  ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],
  ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
  [1,2,3,4,5,6,7,8,9,0],
  ["!","@","#","*","_"]
]

let passwordHolder = document.getElementById("password-holder")

let selectedList=[];
let passLength = 12;
let password =""

function conditions(){
  condition.upperCase && selectedList.push(character[0])
  condition.lowerCase && selectedList.push( character[1])
  condition.numbers && selectedList.push(character[2])
  condition.specialCharacter && selectedList.push(character[3])
}

conditions()

function generatePass(){
  if (selectedList.length != 0) {
    for (let i = 0; i < passLength ; i++){
      let randomIndex1 = Math.floor(Math.random()* selectedList.length)
      let randomIndex2 = Math.floor(Math.random()* selectedList[randomIndex1].length)
      password += selectedList[randomIndex1][randomIndex2]
    }
  }else {
    password = "Tick any one box to continue"
  }
  passwordHolder.textContent = password
  password=""
}
