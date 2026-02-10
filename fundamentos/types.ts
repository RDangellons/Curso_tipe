export type Company={
 name: string,
    address: string,
    phone?: string
}
type UserId={
    readonly id: string | number
}
type UserWhitBirthDate={
    birthdate: Date
}

export type User={
readonly name:string
readonly age:number
email?:string
company?: Company
role: "admin" | "user" | "editor"
}

export type UserEntity= User & UserId& UserWhitBirthDate

const entity: UserEntity = {
    id: 1234,
    name:"angel",
    age:30,
    email:"Angel2gol@hotmail.com",
    role: "editor",
   birthdate: new Date("1998-12-23")
}