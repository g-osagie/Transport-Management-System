function getMonthName(MonthNumber){ 
// Creating array
const Month=[
    "January","February","March",
    "April","May","June","July","August",
    "September","October","November","December"
];
//if and else statement
if((MonthNumber >=1) && (MonthNumber <=12)){
    return Month [MonthNumber -1];
}else{
    return "Invalid Month"
}
}
module.exports =getMonthName