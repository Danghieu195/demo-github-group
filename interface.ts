interface User{
    id?: number;
    name?: string;
    email?: string;
    age?: number;
}

let user: User = {
    id: 1,
    name: "Jun",
    email: "jun@gmail.com",
}

let listUser: User[] = [
    {
        id: 2,
        name: "Hieu",
    },

    {
        id: 3,
        name: "Hiu",
        email: "Hiu@gmail.com"    
    }
]

    for (let user of listUser){
        console.log(user)   
    }