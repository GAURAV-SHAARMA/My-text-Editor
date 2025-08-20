// let btns = document.querySelectorAll('button')

// for(btn of btns){
//     btn.onclick = sayHello; // this is not function execution it is just assigning the name of function

//     btn.onmouseenter=function(){
//         console.log('You scrolled a button')
//     };

// }
// console.dir(btn)

// // btn.onclick =function(){
// //     alert("button was clicked")
// // }


// function sayHello(){
//     alert("hello")
// }
    // btn.onclick = sayHello





    // >>>>>>>>>>>>>>>>>>>>>>>EventListner

// let btns = document.querySelectorAll('button')

// for(btn of btns){
  
//     // btn.addEventListener('click' , sayHello);
//     // btn.addEventListener('click' , sayName);
//     btn.addEventListener('dblclick' , function(){
//         console.log('yoou double clicked a button')
//     });

// }

// function sayHello(){
//     alert("hello")
// }

// function sayName(){
//     alert("Alpha")
// }






// >>>>>>>>>>>>>>>>>>>>>>>>>....Activity


// let btn = document.querySelector("button");

// btn.addEventListener('click', function () {
//     let h3 = document.querySelector('h3');
//     let randomColor = getrandomColor();
//     h3.innerText = randomColor;

//     let div = document.querySelector('div');
//     div.style.backgroundColor = randomColor;

//     console.log('color updated');
// });

// function getrandomColor() {
//     let red = Math.floor(Math.random() * 256);
//     let green = Math.floor(Math.random() * 256);
//     let blue = Math.floor(Math.random() * 256);

//     let color = `rgb(${red},${green},${blue})`;  
//     return color;
// }






// >>>>>>>>>>>>>>>

// let p = document.querySelector('p')
// p.addEventListener('click', function(){
//     console.log('paragraph was clicked')
// })


// let box = document.querySelector('.box');
// box.addEventListener('mouseenter', function(){
//     console.log('mouse inside div')
// })








//>>>>.this in EventListner


// let btn = document.querySelector("button")
// let p= document.querySelector("p")
// let h1 = document.querySelector("h1")
// let h3 = document.querySelector("h3")


//redundant (same thing again and again)
// btn.addEventListener('click' , function(){
 
//     console.dir(this.innerText)
//     this.style.backgroundColor='blue'; 
// })


// p.addEventListener('click' , function(){
 
//     console.dir(this.innerText)
//     this.style.backgroundColor='red';  
// })

// h1.addEventListener('click' , function(){
   

//     console.dir(this.innerText)
//     this.style.backgroundColor='green';
// })

// h3.addEventListener('click' , function(){
    
    
//     console.dir(this.innerText)
//     this.style.backgroundColor='pink'; 
// })



// function changeColor(){
//     console.dir(this.innerText)
//     this.style.backgroundColor='blue'; 

// }

// btn.addEventListener('click' , changeColor)


// p.addEventListener('click' ,  changeColor)

// h1.addEventListener('click' , changeColor)

// h3.addEventListener('click' , changeColor)










// >>>>Event Argument




// let btn = document.querySelector("button")

// btn.addEventListener('click', function(event){
//     console.log(event)
//     //output ->> PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …}

//     console.log('button clicked!')
// })


// btn.addEventListener('dblclick', function(event){
//     console.log(event)
//     //output ->> PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …} // foor first click

//     // PointerEvent {isTrusted: true, pointerId: 1, width: 1, height: 1, pressure: 0, …}// for second click


//     // output>> MouseEvent {isTrusted: true, screenX: 60, screenY: 112, clientX: 60, clientY: 25, …} // for dbl click event
    
//     console.log('button clicked!')
// })








// >>>>>Keyboard Event

// let inp = document.querySelector("input")


// inp.addEventListener('keydown' , function(event){
//     console.log('key = ' , event.key)
//     console.log('code = ' , event.code)
    // console.log(event);
    //output -> KeyboardEvent {isTrusted: true, key: 's', code: 'KeyS', location: 0, ctrlKey: false, …}
//     console.log("key was pressed")//keydown event triggerd when any key is presses
// })



// let inp = document.querySelector("input")
// inp.addEventListener('keyup' , function(){
//     console.log("key was released")
// })


// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>







// let inp = document.querySelector("input")


// inp.addEventListener('keydown' , function(event){
  
//     console.log('code = ' , event.code)//arrowup(U) , arraydown , arrayright , arrayleft

//     if(event.code="keyU"){
//         console.log("character moves Forward")
//     }

//     else if(event.code="ArrowDown"){
//         console.log("character moves backward")
//     }

//     else if(event.code="ArrowRight"){
//         console.log("character moves Right")
//     }

//     else if(event.code="ArrowLeft"){
//         console.log("character moves Left")
//     }

// })








// >>>>>>>>>>>>>>Form Event 

// let form=  document.querySelector('form')

// form.addEventListener('submit' , function(event){
//     event.preventDefault();// due to tghis we will not get shifted to action 
//     alert("form  Submitted")
// })




//>>>>>>>>>>>>>>>>>>>>>>Extracting Form data 

// let form=  document.querySelector('form')

// form.addEventListener('submit' , function(event){
//     event.preventDefault();


//     let inp = document.querySelector('input')
//     console.dir(inp.value); // value part store that enterd part

//     alert(`hi ${inp.value} , your pass is set`)
// })





// >>>>>>>>>>..Change evet

// let form=  document.querySelector('form')

// form.addEventListener('submit' , function(event){
//     event.preventDefault();
// })

// let user = document.querySelector("#user")// using id

// user.addEventListener('change' , function(){// change event track the change in initial and final state 
//     console.log('change event')
//     console.log('final value =' , this.value)
// })
// user.addEventListener('input' , function(){// input event track the change in evary state just by clicking any key 
//     console.log('input event')
//     console.log('final value =' , this.value)
// })



// >>>>>>>>>>>>>>>>>>>  Activity

let inp = document.querySelector("#text") 
let p = document.querySelector('p');

inp.addEventListener('input' , function(){
    console.log(inp.value)
    p.innerText=inp.value
})