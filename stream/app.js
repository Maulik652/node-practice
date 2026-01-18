import { createReadStream, createWriteStream} from "fs";
import path from "path";

const inputFilePath = path.join(import.meta.dirname , "input.txt");
const outputFilePath = path.join(import.meta.dirname , "output.txt");

const ReadStreamm  = createReadStream(inputFilePath, {encoding:"utf-8", highWaterMark:16} );

const writeStream = createWriteStream(outputFilePath);


ReadStreamm.pipe(writeStream);


ReadStreamm.on("error",(err) => console.log("Error",err));
writeStream.on("error",(err) => console.log("Error",err));

