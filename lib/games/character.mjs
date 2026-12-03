// Lightweight, turn-based arcade rules. No server or clock is required.
export const gridSize=4;
export function toggleRelay(board,index){
 if(!Number.isInteger(index)||index<0||index>=gridSize**2)return board;
 const r=Math.floor(index/gridSize),c=index%gridSize;
 return board.map((on,i)=>Math.abs(Math.floor(i/gridSize)-r)+Math.abs(i%gridSize-c)<=1?!on:on);
}
export function doomBoard(round=0){
 const patterns=[[0,5,10,15,11],[1,4,6,10,13,15],[2,3,5,8,11,12,14],[0,3,6,7,9,12]];
 const n=patterns.length;
 const pattern=patterns[((round%n)+n)%n];
 return pattern.reduce(toggleRelay,Array(gridSize**2).fill(false));
}
export function runeSequence(length,random=Math.random){
 return Array.from({length},()=>Math.min(3,Math.max(0,Math.floor(random()*4))));
}
export function runeInput(sequence, index, rune){
 if(!Number.isInteger(index)||index<0||index>=sequence.length)return 'idle';
 if(sequence[index]!==rune)return 'miss';
 return index===sequence.length-1?'complete':'next';
}
export const flightLength=15;
export function flightStart(){
 return {turn:0,lane:1,round:0,score:0,shields:3,finished:false};
}
export function flightRow(round,turn){
 const chart=[[2,0],[1,2],[0,2],[2,1],[0,1],[1,0],[2,0],[1,0],[0,2],[1,2],[0,1],[2,1],[1,0],[0,2],[2,1]];
 const [pickup, hazard]=chart[turn%chart.length].map(i=>(i+round)%3);
 return {pickup,hazard};
}
export function flightMove(state,delta){
 if(state.finished||![-1,0,1].includes(delta))return state;
 const lane=Math.max(0,Math.min(2,state.lane+delta));
 const row=flightRow(state.round,state.turn);
 const shields=state.shields-Number(lane===row.hazard);
 const score=state.score+Number(lane===row.pickup);
 const turn=state.turn+1;
 return {...state,lane,shields,score,turn,finished:shields===0||turn>=flightLength,event:lane===row.hazard?'hit':lane===row.pickup?'core':'clear'};
}
