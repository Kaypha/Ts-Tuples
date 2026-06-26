//const userMap=new Map<number, >

/*const parsedData=JSON.parse<{
    name:string;
    age:number;
}>({"name": "Alice", "age": 30});*/

const parsedData:{
    name:string;
    age:number;
}=JSON.parse(`{"name": "Alice", "age": 30}`)

//Example 2
interface User{
    id:number;
    name:string;
    email:string;
}

const userJsonString=`{"id":1, "name":"Kepha", "email": "kephs00@gmail.com"}`

const activeUser: User=JSON.parse(userJsonString);
console.log(activeUser.name);