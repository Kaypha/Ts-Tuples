function add(a:number, b:number): number{
    return a +b;
}

function calculate(
    operation:(x:number, y:number)=>number,
    a:number,
    b:number
):number{
    return operation(a,b);

}
console.log(calculate(add, 5,3));//add is passed to the calculate function
