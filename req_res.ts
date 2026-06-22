interface Todo{
    userId:number;
    id:number;
    title:string;
    completed:boolean;
}

async function getTodo(id:number): Promise<Todo>{
    const response =await fetch('https://jsonplaceholdr.typicode.com/todos/${id}');

    if(!response.ok){
        throw new Error('Network  response was not ok');
    }

    const data: Todo =await response.json();
    return data;
}