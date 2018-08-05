console.log("if you see this message in the console, then we know this JavaScript file is running!");

// The code inside the setup function will run ONLY ONCE when you open the web page
function setup() {
  
  // The createCanvas function creates a <canvas> element on the page after it loads, which lets us draw stuff!
  createCanvas(500, 500);
  
  // Fix for retina displays where clear() only clears the top left corner of the canvas)
  pixelDensity(1);

  // 60 frames per second
  frameRate(60);
  
  
  
  ////////////////////////////////////////////////////////////////////////////////////////////////
  // Include your code here inside the setup() function
  // to draw some stuff once when the page loads.
  ////////////////////////////////////////////////////////////////////////////////////////////////
  // *** YOUR CODE HERE: ***

  fill(255, 204, 0);
  ellipse(250, 250, 40, 40);//First two parameters affect position the other two affect the size.
  
  fill(155, 254, 20);
  ellipse(250, 295, 40, 40);

let squareWidth = 90;
ellipse(400, 350, squareWidth, squareWidth);

let xPos =30 yPos=30;
rect(xPos, yPos, squareWidth, squareWidth);
  ////////////////////////////////////////////////////////////////////////////////////////////////
}  // end of setup() function




// The code inside the draw function will run OVER AND OVER again
function draw() {
  

  
  
  
}  // end of draw() function

