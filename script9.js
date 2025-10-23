// // // // //document.getElementById("docu").innerHTML= 5+21;

// // // // //window.alert(10 + 20)
// // // // //console.log(11 + 22);
// // // // //document.write(12)
// // // // var value_cake=200;
// // // // var value_toffee=300;
// // // // var value_lays=10;
// // // // var total_amount= value_cake + value_lays + value_toffee;
// // // // document.write(total_amount)

// // // for(initialexpression;updateexpression;condition){

// // // }
// // // do{

// // // }
// // // while(condition)

// // // if(expression){
// // //     statement(s)
// // // }    
// // // for(let i=0;i<selectobject.option.length;i++){
// // //     if(selectobject.option[i])
// // //         numberselected++;
// // // }
// // let i=0;
// // do{
// //     i +=1;
// //     console.log(i);
// // }while(i<5);


// let n=0;
// let x=0;
// while(n<3){
//     n++;
//     x+=n
// }

let x=0;
let z=0;
labelcancelledloops: while(true){
    console.log("outer loop:",x);
    x+=1;
    z =1;
    while(true){
        console.log("inner loop:",z);
        z+=1;
        if(z === 10 && x=== 10){
            break labelcancelledloops;
        }else if(z===10);
        break;
    }
}

let i=0;
let n=o;
while(i<5){
    i ++;
    if(i === 3){
        continue;
    }
    n +=1;
    console.log(n)
}

function great(){
    console.log("hello world!")
}
let displaypi = function(){
    console.log("pi = 3.14")
}
great();
displaypi();