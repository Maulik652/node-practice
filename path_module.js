const path  = require("path");

// console.log(__dirname);
// console.log(__filename);


// const file  = path.join("folder", "student","studdent.txt");
// console.log(file);

// const parseData = path.parse(file);
// const ReslovePath = path.resolve(file);
// const extname = path.extname(file);
// const baseName = path.basename(file);
// const dirname = path.dirname(file);


// console.log({parseData,ReslovePath,extname,baseName,dirname});


// console.log(__filename);
// console.log(__dirname);
// const fileName = path.join("home","app","user","profile.json");
// console.log(fileName);

// // const extension = path.extname(fileName)
// const baseName = path.basename(fileName);
// console.log(baseName);
// const joinFile  = path.join("project" , "images");
// console.log(joinFile);
// const finalPath = path.normalize("users//maulik/../docs/file.txt");
// console.log(finalPath);

    function getFileInfo(filepath) {
    return{
        
        name: path.basename(filepath , path.extname(filepath)),
        ext: path.extname(filepath),
        folder: path.dirname(filepath)
    }
    }

    const info = getFileInfo("C:/home/user/file.txt");
console.log(info);


