"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var user = Object.freeze({
    name: 'midudev',
    age: 30,
    email: "dfdfdf",
    role: 'admin',
    company: {
        name: 'mi empresa',
        address: 'mi direccion'
    }
});
var otroUser = {
    name: 'pepe',
    age: 25,
    email: "djsdjsjd",
    role: 'editor'
};
var anotherUser = {
    name: 'ana',
    age: 20,
    role: 'user'
};
//anidados 
console.log(user.age, user.role);
