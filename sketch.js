
function setup() {
  let canvas = createCanvas(400,600);
  canvas.parent('Mydrawing')
}

function draw() {
  background(220);
  

  //left Body
  fill(54, 21, 6)
  stroke('rgb(88,39,4)')
  strokeWeight(3)
  rect(120,200,80,46);
  rect(120,250,80,46);
  rect(120,300,80,46);
  rect(120,350,80,46);
  
  //right body
  rect(207,200,80,46);
  rect(207,250,80,46);
  rect(207,300,80,46);
  rect(207,350,80,46);
  
  // Stylergb(3,51,3)line.
  stroke('green');
  strokeWeight(3);

  line(240, 200, 280, 240);
  line(210,200,280,280);
  line(160,200,280,320);
  line(130,220,280,360);
  line(120,280,280,390);
  line(120,350,240,390)

  
  
 

  
  

  
  
  
  
  
  
  
  
  
  
  
  
  
  strokeWeight(1)
 // drawGrid()
}






















function drawGrid() {
  textSize(10);
  stroke(200);
  fill(120);
  for (let x = -width; x < width; x += 40) {
    line(x, -height, x, height);
    text(x, x + 1, 12);
  }
  for (let y = -height; y < height; y += 40) {
    line(-width, y, width, y);
    fill(255, 100, 0);
    text(y, 1, y + 12);
  }
}
