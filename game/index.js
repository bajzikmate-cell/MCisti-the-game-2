var characther = document.getElementById("characther");
var block = document.getElementById("block");
function jump() {
    if (characther.classList != "animate"){
    characther.classList.add("animate");
    }
    setTimeout(function() {
        characther.classList.remove("animate");
    },500)
} 
var checkDead = setInterval(function() {
    var charactherTop = parseInt(
    window.getComputedStyle(characther).getPropertyValue("top"));
     var blockLeft = parseInt(
    window.getComputedStyle(block).getPropertyValue("left"));
    if(blockLeft<20 && blockLeft>0 && charactherTop>=130){
        block.style.animation = "none";
        block.style.display = "none";
        alert("Game Over press f5 to play again");
    }
},10); 