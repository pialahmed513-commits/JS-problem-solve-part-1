const beyraniKhor = ['abul','babul','kabul','abul','cabul','babul'];
const number = [22,33,45,55,55,56,22];

function noDuplicate(array) {
    const uniqe = [];
    for(const item of array ){
        if (uniqe.includes(item) === false) {
            uniqe.push(item)
            
        }

    }
    return uniqe;
}

const arrayof = noDuplicate(beyraniKhor);
console.log(arrayof);