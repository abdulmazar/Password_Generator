
let condition ={
  upperCase:document.getElementById("upper-case"),
  lowerCase :document.getElementById("lower-case"),
  numbers:document.getElementById("numbers"),
  specialCharacter:document.getElementById("symbols"),
}
let character = [
  ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],
  ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
  [1,2,3,4,5,6,7,8,9,0],
  ["!","@","$","*","_"]
]

let passwordHolder = document.getElementById("password-holder")
let password
let selectedList = []
function conditions(){
  condition.upperCase.checked && selectedList.push(character[0])
  condition.lowerCase.checked && selectedList.push( character[1])
  condition.numbers.checked && selectedList.push(character[2])
  condition.specialCharacter.checked && selectedList.push(character[3])
}

function updateDisplay(){
  let numberDisplay = document.getElementById("input-value")
  numberDisplay.textContent =document.getElementById("length").value
}

function generatePass(){
  selectedList=[];
  password="";
  let passLength = document.getElementById("length").value;
  conditions()
  if (selectedList.length != 0) {
    for (let i = 0; i < parseInt(passLength) ; i++){
      let randomIndex1 = Math.floor(Math.random()* selectedList.length)
      let randomIndex2 = Math.floor(Math.random()* selectedList[randomIndex1].length)
      password += selectedList[randomIndex1][randomIndex2]}
    }else {
      password = "Please Select any One box"
    }
    
    passwordHolder.textContent = password
  }
  
function copytoClip(){
  if (selectedList.length!=0 ){
    navigator.clipboard.writeText(passwordHolder.textContent)
    alert("Password Copied!")
  }
}

