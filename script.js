

let array = [];


function ElementBTN(){

    let input = Number(document.getElementById("input_id").value);

    let result = document.getElementById("result");

    result.innerHTML = "";

    for(let i=0;i<input;i++){
        result.innerHTML +=`<input type="text" class="num" placeholder="enter array size" id="elementArray${i}">` 
    }
}

function createArray(){
    array = [];

    let num = document.getElementsByClassName("num");

    for(let i=0;i<num.length;i++){
        array.push(Number(num[i].value));
    }

    display();
}

function display(){
    document.getElementById("display").innerText = array;
}
    
function pushM(){

    let result = Number(prompt("Enter value"));

    array.push(result);

    display();
}


function unshiftM(){

        let result = Number(prompt("Enter value"));

  array.unshift(result)

  display();

}

function popM(){

  array.pop();

  display();
}

function spliceM(){



    array.splice(1,2);

    display();
}

function lengthM(){

    document.getElementById("buttonResult").innerHTML = "Length : "+array.length;


    display();
}

function concatM(){

    let arr = array.concat([1000,2000])

   document.getElementById("buttonResult").innerText = arr;
    display();
}

function joinM(){

 document.getElementById("buttonResult").innerText = array.join("+");

 display();
}

function sliceM(){

    console.log(array);

    document.getElementById("buttonResult").innerText = array.slice(1,5)

display();
}

function reverseM(){
    array.reverse();
  display();
}

function indexOFM(){

    let result = Number(prompt("Enter element"));

    document.getElementById("buttonResult").innerText = array.indexOf(result);
    

    display();
}


function includesM(){


    let result = Number(prompt("Enter value"));

    document.getElementById("buttonResult").innerText = array.includes(123);

    display();

}

function sortM(){

    array.sort((a,b)=>a-b);
    document.getElementById("display").innerText = array;
    display();
    
}


function findM(){

    let result = Number(prompt("Enter element"));

    document.getElementById("buttonResult").innerText = array.find((x)=> x == result)
    display();
}


function findindexM(){

    let result = Number(prompt("Enter element"));

    document.getElementById("buttonResult").innerText = array.findIndex((x)=> x == result)

    display();
}

function everyM(){

    let result = Number(prompt("Enter element"));

    document.getElementById("buttonResult").innerText = array.every((x)=> x > result);

    display();
}

function mapM(){

      buttonResult.innerText = array.map((x)=> x*5);  

    
    display();
}


function filterM(){

    buttonResult.innerText = array.filter((x)=> x % 2 === 0)
    display();
}

function reduceM(){

    let all = array.reduce((a,b)=>a+b,0);

    buttonResult.innerText = "Reduce Sum :" + all;

    display();

}
