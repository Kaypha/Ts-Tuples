function getPoint():[x:number, y:number]{
    return [5,10];
}

const [x,y]=getPoint();//Sequential array Destructuring.
//Ts reads the return signature of getPoint(),maps the positions and automatically infers 
//that both x and y are indipendent local variables of type number.
const point=getPoint();
//Golden rule:
//TS types are completely stripped away during compilation. Because those labels diappear when running
//code, you cannot access the elements as if they were object keys.You must access them using
//std array indices.
console.log(point[0]);
console.log(point[1]);