const fs=require("fs/promises");
const path =require("path");

const fileName = "updatefaasyncAwait.txt";
const pathFile = path.join(__dirname , fileName);
console.log(pathFile);

// const pathname = __dirname;


// create file with the async await function

// const fileCreate = async () =>
// {
//     try {
//            await fs.writeFile(pathFile, "this is the best way ", "utf-8");
//            console.log("file is create successfully !");
        
//     } catch (error) {
//         console.log("error message is :-" , error);
        
        
//     }


// }

// fileCreate()


// read file example of the async await


// const readFileexample = async () =>{
//     try {

//         const  data  = await fs.readFile(pathFile , "utf-8");
//         console.log(data);
        
        
//     } catch (error) {
//         console.error(error);
        
        
//     }
// }

// readFileexample();



// aapend the file with async await method

// const appendexample = async () =>{
//     try {

//         const  data  = await fs.appendFile(pathFile ,"\n this is updated text" ,"utf-8");
//         console.log(data);
        
        
//     } catch (error) {
//         console.error(error);
        
        
//     }
// }

// appendexample();


// rename the file for the async await

// const newFilePath = "updatefaasyncAwait.txt";

// const  renamefilExample = async () => {
//     try {
//         await fs.rename(pathFile , newFilePath )
//         console.log("file is sucessfully rename");
        
        
//     } catch (error) {
//         console.error(error);
        
//     }
// }

// renamefilExample() 


// delete the file async await methd
  
const  deletefileExample = async () => {
    try {
        await fs.unlink(pathFile)
        console.log("file is sucessfully unlink!");
        
        
    } catch (error) {
        console.error(error);
        
    }
}

deletefileExample() 




