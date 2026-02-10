import type { User,UserEntity } from "./types"



const user :User= Object.freeze({

    name:'midudev',
    age:30,
    email:"dfdfdf",
    role:'admin',
    company:{
        name:'mi empresa',
        address:'mi direccion'
    }
    
})




const otroUser: User={
    name: 'pepe',
    age:25,
    email:"djsdjsjd",
    role:'editor'
}

const anotherUser: User={
    name: 'ana',
    age:20,
    role:'user'
}

type Dictionary={
    [key:string]:string
}

const dictionary: Dictionary={
    apple:"sdsfdsfdsfsd",
    banana:"dsjkfhdijhfiudsghfiu",
    cheerry:"sasasasassas",
    date:"fdfssdfdsfdsf"
}

//anidados 

console.log(user.age, user.role);