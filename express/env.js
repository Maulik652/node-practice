import {z} from 'zod';

// const ageSchema = z.number().min(18).max(100).int();

// const userAge = 17;


//  const parseUser = ageSchema.parse(userAge)
// console.log(parseUser);


const PortSchema  = z.coerce.number().min(1).max(6553).default(3000);
 export const PORT = PortSchema.parse(process.env.PORT);

//  export default  PORT;