let password =prompt("Enter your password");
let lenth = password.length;
if(lenth < 7){
    alert("week password")
}
else if (lenth >=5 && lenth <=10){
    alert("medium")
}
else if (lenth >=15){
    alert("strong password")
}