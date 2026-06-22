//Defining the contract
type Coordinates=[latitude:number, longitude:number];
//function uses strict Parameters by typing a and b as Coordinates. 
//Ts ensures that this function only accepts arrays containing exactly 2 numbers
//number syntax before opening braces ensures that this function must return a numeric value

function calculateDistance(a:Coordinates, b:Coordinates):number{
    const[lat1,lon1]=a;
    const[lat2,lon2]=b;
    return 0;//This is called a stub
    //
}

const nyc:Coordinates=[40.7128, -74.675];
const la:Coordinates=[34.6754, -112.432];

console.log(nyc);
console.log(la)