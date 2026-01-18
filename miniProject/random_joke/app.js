import https from 'https'
import chalk from 'chalk'


const getjoke = () =>{
    const url ='https://official-joke-api.appspot.com/random_joke';
    https.get(url , (response) =>{
        let data ="";

        response.on("data", (chunk) =>{
            data += chunk;
        })
        response.on('end', () =>{
            const joke = JSON.parse(data)
            console.log(`Here is a random joke ${joke.type} joke:`);
            console.log(chalk.bgMagenta(`${joke.setup}`));
            console.log(chalk.blue.bgCyanBright.bold(`${joke.punchline}`));
            
            
            
        });
        response.on("error" , (err) => {
            console.error(err.message);
            
        })

    })
}
 getjoke();
