const login=()=>{
    let uname=document.getElementById("one").value
let pass=document.getElementById("two").value
if( uname==='sathyabama' && pass==='123'){
   document.getElementById("answer").innerHTML="valid"
}
else {
    document.getElementById("answer").innerHTML= "invalid"
}
}
const sumit=()=>{
 let pn=document.getElementById("pn").value
 let age=document.getElementById("age").value
 if( pn.length==10 && Number(age)<20){
   document.getElementById("er").innerHTML="sucessfull"
}
else{
    document.getElementById("er").innerHTML="incorrect"
}
}


