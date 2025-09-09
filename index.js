let random = Math.ceil(Math.random()*100)
let input = document.getElementById("input")
let result = document.getElementById("result")
let score = document.getElementById("score")
let count = 0
function guessbtn(){
    count++
    if(input.value == random){
        result.textContent = "Congrats! your guessing correct"
        result.style.color = "green"
        score.textContent = "No.of Chances : "+count;
    }else if( input.value< random){
        result.textContent = "Oops! your guessing is Too Low.Try again"
        result.style.color = "red"
    }else{
        result.textContent = "Oops! your guessing is Too High.Try again"
        result.style.color = "red"
    }
}