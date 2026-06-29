type Mapper=(item:string)=>number;

const mapOverItems=(items:string[], map:Mapper)=>{
    return items.map(map)
}