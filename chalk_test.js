import chalk from "chalk";

const error = chalk.red.bold;
const success = chalk.green.bold;

// console.log(success("User created successfully"));
// console.log(error("User creation failed"));


const age  = 27;

if(age> 18) console.log(success("you are egible to the vote!! thnks!!!"));
else console.log(error("opps ! 'you are not egible to the vote '"));



