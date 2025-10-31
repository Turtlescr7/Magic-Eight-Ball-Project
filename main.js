let username = "Turtles";
let userQuestion = "Am I goint to win the jackpot?";
const randomNumber = Math.floor(Math.random() * 8);
let eightBall = "";

username ? console.log(`Hello, ${username}!`) : console.log("Hello!");

console.log(`${username} asked: ${userQuestion}`);

console.log(`You're randon number is: ${randomNumber}`);

switch (randomNumber) {
  case 0:
    eightBall = "It is certain";
    break;
  case 1:
    eightBall = "It is decidedly so";
    break;
  case 2:
    eightBall = "Reply hazy try again";
    break;
  case 3:
    eightBall = "Cannot predict now";
    break;
  case 4:
    eightBall = "Do not count on it";
    break;
  case 5:
    eightBall = "My sources say no";
    break;
  case 6:
    eightBall = "Outlook not so good";
    break;
  case 7:
    eightBall = "Signs point to yes";
    break;
  default:
    eightBall = "Eightball not working at the moment";
    break;
}

console.log(`The magic ball asnwer is: ${eightBall}`);
