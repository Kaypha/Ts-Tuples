function createPairs<T,S>(v1:S, v2:T):[S,T]{
    return [v1, v2];
}

console.log(createPairs<number,string>('hello', 42))

