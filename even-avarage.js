

function EvenAvarage(numbers) {
         const even= [];
    for ( const number of numbers){
        if ( number % 2 === 0) {
            // console.log(number);
            even.push(number) ;
            
        } 

    }
    let sum= 0;
    for(const number of numbers){
        sum = sum + number;
    }
        const count = even.length;
        console.log(sum,count); 
        const avg = sum/count
        return avg;

}

const numbers = [22,33,44,55,66];
const evenNum = EvenAvarage(numbers);
console.log( 'avg number is :',evenNum);