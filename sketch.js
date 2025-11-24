let particles  = [];

let maxParticles = 100;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(0);

  for (i = 0; i < maxParticles; i++)
  {

    particles.push(new particle(random(0,width),random(0,height),random(3,10)));

  }


}

function draw() {


for (let i = 0; i < maxParticles; i++)
{

  particles[i].display(20);
  particles[i].update(5);

}


}
