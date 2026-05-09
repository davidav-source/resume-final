function check(){

    let output=document.getElementById("output");
    let container=document.getElementById("container");

    let age=document.getElementById("age").value;
    age=Number(age);

    if(isNaN(age)){
        output.style.display="block";
        output.innerHTML="Didn't enter age";
        container.style.visibility="hidden";
    }

    else if(age>120){
        output.style.display="block";
        output.innerHTML="you're too old";
        conatiner.style.visibility="hidden";
    }

    else if(age<=0){
        output.style.display="block";
        output.innerHTML="You're too young";
        container.style.visibility="hidden";
    }

    else if(age%1!==0){
        output.style.display="block";
        output.innerHTML="you, decimals are not accpeted";
        container.style.visibility="hidden";
    }

    else if(Number(age)>=18){
        output.style.display="none";
        container.style.visibility="visible";
    }

    else if(age<=18){
        output.style.display="block";
        output.innerHTML="still too young";
        container.style.visibility="hidden";
    }



}

//let boolVar=true;

//function changeTheme(){
//if (num===0){

//document.getElementByID("main").style.backgroundColor="burlywood"
//boolVar====false;
// else{
//document.get ElementByID("main").stylr.backgroundColor="white";
//num=num-1;
//}
//}