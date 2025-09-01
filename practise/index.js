// // var sentence = prompt("Enter your name");
// // for(var i=0; i<sentence.length; i++){
// // if(sentence.charAt(i)== 'a'||'e'||'i'||'o'||'u'||'A'||'E'||'I'||'O'||'U'){
// //     document.writeln(Number(sentence[i]));

// // }

// // }

// // (function make(num1,num2){
// //     document.writeln("IIFE: " +num1 +"<br>" + num2)
// // })(5,10);

// // //iife cannot be called only

// //  (function show_1(message){
// //     document.writeln(message);
// // })("<br/>IIFEs Immediately Invokeable Function Expressions Execution");


// function paraClick(){
// var text = document.getElementById("paraid");
// text.innerHTML = "This is second text of the para.";
// }

// function imageClick(){
// var text = document.querySelector("#imageId");
// text.src = 'images/img2.png'
// }

// const images = ["images/kid.jpg","images/img1.jpg", "images/img2.png", "images/img3.jpg"];
//         let currentIndex = 0;

//         function showImage(i) {
//             const img = document.getElementById("imgSliderof3");
//             img.src = images[i];
//         }

//         function previousImage() {
//             currentIndex--;
//             if (currentIndex < 0) {
//                 currentIndex = images.length - 1; // loop back to last
//             }
//             showImage(currentIndex);
//         }

//         function nextImage() {
//             currentIndex++;
//             if (currentIndex >= images.length) {
//                 currentIndex = 0; // loop back to first
//             }
//             showImage(currentIndex);
//         }

//         document.getElementById("deleteAddBtn").addEventListener("click", function () {
//   // remove first image from array
//   images.shift();

//   // add new image to the end
//   images.push("images/image1.jpg");

//   // reset index to 0 to avoid out-of-range
//   index = 0;
//   imgElement.src = images[index];
// });

// Array of images
let images = [
  "images/img1.jpg",
  "images/img2.png",
  "images/img3.jpg",
  "images/kid.jpg"
];

let index = 0;
const imgElement = document.getElementById("toggleImage");

// Toggle images on click
imgElement.addEventListener("click", function () {
  index = (index + 1) % images.length; // 0 → 1 → 2 → 3 → 0 ...
  imgElement.src = images[index];
});

// Delete first image and add a new one
document.getElementById("delete").addEventListener("click", function () {
  // remove first image from array
  images.shift();
  index = 0;
  imgElement.src = images[index];
});

document.getElementById("Add").addEventListener("click", function () {
  
  // add new image to the end
  images.push("images/image1.jpg");

  // reset index to 0 to avoid out-of-range
  index = 0;
  imgElement.src = images[index];
});
