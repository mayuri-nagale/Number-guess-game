let number = Math.floor(Math.random() * 100) + 1;
console.log(number)
let input = document.querySelector(".btn");
let score = document.querySelector("#Score_count");
let guess = document.querySelector(".guess_btn");
let guess_count = document.querySelector("#guess_count");
let again = document.querySelector(".again");
let count = 0;
let no_of_guess = 0;
let status = document.querySelector(".msg");

guess.addEventListener("click", () => {
  no_of_guess++;

  //   let status = document.querySelector(".msg");
  let guessed_no = Number(input.value);
  if (guessed_no <= 0 || guessed_no>100) {
    status.innerHTML = "⚠️Please enter a number between 1 to 100";
    status.style.backgroundColor = "rgba(360, 164, 176, 0.4)";
    status.style.fontSize = "25px";
    status.style.border = "2px solid red";
    

  } else if (0 <= guessed_no <= 100) {
    if (guessed_no > number) {
      status.innerHTML = "Too High!";
      status.style.backgroundColor = "#FCD299";
      status.style.fontSize = "25px";
      status.style.border = "2px solid orangered";
    } else if (guessed_no < number) {
      status.innerHTML = "Too Low!";
      status.style.backgroundColor = "rgba(209, 241, 29, 0.4)";
      status.style.fontSize = "25px";
      status.style.border = "2px solid #F6BE00";
    } else if (guessed_no == number) {
      status.innerHTML = "🎉Congratulations! You guessed it";
      status.style.backgroundColor = "rgba(26, 213, 64, 0.4)";
      status.style.fontSize = "25px";
      status.style.border = "2px solid #064606";
    }
   
  }

  guess_count.innerHTML = no_of_guess;
  score.innerHTML = 100 - no_of_guess;
  count++;
});

again.addEventListener("click", () => {
  console.log("play again was clicked");
  no_of_guess=0
  guess_count.innerHTML = 0;
  score.innerHTML = 100;
 
  status.innerHTML = "Start Guessing.....";
  status.style.backgroundColor = "rgba(73, 157, 208, 0.4)";
  status.style.color = "blue";
  status.style.border = "2px solid rgba(54, 126, 171, 0.4)";
  input.value = " ";
  number= Math.floor(Math.random() * 100) + 1;
});
