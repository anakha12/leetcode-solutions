/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @return {boolean}
 */
var validPath = function(n, edges, source, destination) {
    let map={};
    if(source == destination) return true
    for(let i=0;i<n;i++){
        map[i]=[];
    }
    for(let [x,y] of edges){
        map[x].push(y);
        map[y].push(x);
    }
    let queue=[source];
    let visited=new Set();
    visited.add(source);
    while(queue.length){
        let current=queue.shift();
        if(current===destination) return true
        for(let neighbour of map[current]){
            if(!visited.has(neighbour)){
                visited.add(neighbour);
                queue.push(neighbour);
            }
        }
    }
    return false
};