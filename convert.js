 
 function inchToFeet(inch) {
    let feet = inch / 12;
    return feet;
    
 }

 const pialHeight = inchToFeet(75);
 console.log(pialHeight);


//  way-2
   
function inchToFeet2(inch) {
    let feetFraction = inch / 12;
    const feetNumber = parseInt (feetFraction);
    const inchRemaing = inch % 12;
    const result = feetNumber + " fit " + inchRemaing +" inch ";
    return result;
}

const parvezHeight = inchToFeet2 (75);
// console.log(parvezHeight);


// mili to kimi

function miloTokimi(mili) {
    const kimi = mili *  1.60934;
    return kimi;

}

const km = miloTokimi( 1.60934) ;
console.log(km);