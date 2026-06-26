//Append <T> or any identifier after the class Name. 
//Can use T as a placeholder for property types, method parameters or 
// return types

class Box<T>{
    private content:T;

    constructor(value:T){
        this.content=value;
    }

    getContent():T{
        return this.content;
    }
}
