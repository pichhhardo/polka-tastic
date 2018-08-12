console.log("if you see this message in the console, then we know this JavaScript file is running!");
//PRE-Loaaaaaad!

// The code inside the setup function will run ONLY ONCE when you open the web page
function setup() {
  noCursor();
  // The createCanvas function creates a <canvas> element on the page after it loads, which lets us draw stuff!
  
  createCanvas(1080, 250);
  
  
  
  
  // Fix for retina displblend()ays where clear() only clears the top left corner of the canvas)
  pixelDensity(1);
  

  // 12 frames per second
  frameRate(12);
   
  
  
  ////////////////////////////////////////////////////////////////////////////////////////////////
  // Include your code here inside the setup() function
  // to draw some stuff once when the page loads.
  ////////////////////////////////////////////////////////////////////////////////////////////////
  // *** YOUR CODE HERE: ***

document.getElementById("click").innerHTML="Click to interact".style.position = "absolute";

  
  ////////////////////////////////////////////////////////////////////////////////////////////////
}  // end of setup() function




// The code inside the draw function will run OVER AND OVER again
function draw() {
   
 

  // Example 1 -- You can save the random number to a variable, then use that variable in your shape!
let randomNum1 = random(500);
  
let squareWidth = 40;

//clear();
let Pos=100;
noStroke();
//fill(0,random(2500),random(100),random(30));
let a = ellipse(random(1080), random(300), squareWidth, squareWidth);

   if (mouseIsPressed) { //If mouse is pressed will clear the screen
     fill(random(700),random(0),random(100),random(400));
     frameRate(100);
     
  } else {
  fill(0,random(700),random(100),random(400));
  frameRate(12);
    
  }
  
  
}  // end of draw() function

function keyTyped() {

  if (key === 'e') {
    // Play the snare drum sound file
    clear();
    
  }
   
  }



