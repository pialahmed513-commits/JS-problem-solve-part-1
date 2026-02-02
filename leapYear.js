// 1.firste amk 100 year re vag korte hbe thrn 4 yaer deya
// 2. tarpor 400 re vag deya lagbe



function leapYear(year) {
    if (year % 100 !== 0 && year % 4 === 0) {
        return true;
        
    }
    else if (year % 400 !==0 && year % 4 === 0) {
        return true;
        
    }
    else{
        return false;
    }
    
}

const isleap = leapYear (2100);
const isleap2 = leapYear (1900);
const isleap3 = leapYear (2400);
const isleap4 = leapYear (2052);

console.log(isleap,isleap2,isleap3,isleap4);