const add = (a,b)=>{
    return a+b;
}
 

const sub  = (a,b) =>{
    return a - b;
}

const multi  = (a,b) =>{
    return a*b;
}

const div = (a,b) =>{
    return a/b;
}
const pi = 3.14;

// module.exports.add = add;
// module.exports.sub = sub;
// module.exports.multi = multi;
// module.exports.div = div;
// module.exports.pi = pi;


//second method
module.exports = {add,sub,multi,div,pi};