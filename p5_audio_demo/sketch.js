/*
instructions 
audio will toggle off on and when user clicks
the rectanges will represent the freuquency spectrum from the imported audio file (spectrumF function)
the waveform values are used to create a shape and get their info from the microphone (waveform function)
the energy levels are used to create circles that represent the treble and mid energy levels (energy function)
and receive their info from the audio file

Note: scale factors and globe scale used for practice purposes for adapting code for specific
projections

For our class using a scale factor isn't required, howevery making scalable code is best practice
The volume sensitivity slider is also not a requirement for Advanced Creative Coding

Students are allowed to se this code as a guide, however they are not allowed to incorporate vosuals aspects
of this code without making significant changes 

Starter code came from Sydney Parks
*/

let ratio = 1.333333333; // 4:3 aspect ratio, make sure to use an aspect ration that fits the projectors
let globeScale; // Scale factor for globe

let mic; // mic variable
let vol = 1; // microphone and volume
let normVol = 1; // normalized volume
let volSense = 100; // volume sensitivity
let volSenseSlider; // volume sensitivity slider
let sliderStep = 10; // steps 10

let fft; // fast fourier transform for sound
let micfft; // fast fourier transform for mic
let spectrum; // frequency spectrum
let waveform;  

let sound; // sound file

function preload() {
  // must preload the sound file, sets 
  sound = loadSound("sample_audio.wav");
}

function setup() {
  createCanvas(innerWidth, innerWidth / ratio); //innerWidth and innerHeight set the width and height to the length and width of screen
  //divide height by ratio to ensure it fits into the aspect ratio
  globeScale = min(width, height); //scale factor is the minimum value of width and heigth
  colorMode(HSB); //uses hue, saturation, and brightness

  // allows user to set the volume sensitivity
  volSenseSlider = createSlider(0, 200, volSense, sliderStep);

  // for sound
  fft = new p5.FFT(); // creates new fft object for sound
  fft.setInput(sound); //feeds the sound file as input for fft
  sound.amp(0.5); // set volume to 0.5
  sound.loop(); // makes the sound play

  // for mic
  mic = new p5.AudioIn(); //sets mic as the input
  mic.start(); //starts the mic
  micfft = new p5.FFT(); // creates new fft object for mic
  micfft.setInput(mic); //mic is fed as input
}

function draw() {
  background(200, 100, 100, 0.1);
  if (sound.isPlaying()) {
    // analyze the sound for spectrum and waveform
    spectrum = fft.analyze(); //must use analyze to get data
    waveform = micfft.waveform(); //sets waveform equal to the wave form
    volSense = volSenseSlider.value(); //sets values from the slider
  }
  waveForm();
  spectrumF();
  energy();
}

function mousePressed() {
  // prompts interaction to start and stop audio
  if (sound.isPlaying()) {
    sound.pause();
  } else {
    sound.loop();
  }
}

function waveForm() {
  if (sound.isPlaying()) {
    // Creates a shape based on the waveform
    //this code was written by Sydney Parks
    noFill();
    beginShape();
    stroke(20);
    for (let i = 0; i < waveform.length; i++) {
      let x = map(i, 0, waveform.length, 0, width);
      let y = map(waveform[i], -1, 1, height, 0);
      vertex(x, y);
    }
    endShape();
  }
}

function spectrumF() {
  if (sound.isPlaying()) {
    // draws rectangles based on frequency spectrum
    for (let i = 0; i < spectrum.length; i++) {
        let rectX = map(i, 0, spectrum.length, 0, width); // maps length of the spectrum to an x value
        let rectY = height;
        let rectWidth = globeScale * 0.05;
        let rectHeight = -map(spectrum[i], 0, 255, 0, height); //inverts
        noStroke();
        fill(spectrum[i], 100, 100, 0.1);
        rect(rectX, rectY, rectWidth, rectHeight);

        // draw mirrored rectangles
        let rectx2 = width - rectX - rectWidth;
        rect(rectx2, rectY, rectWidth, rectHeight);
    }
  }
}

function energy() {
  // gets energy levels of treble and mid from mic
  let treble = fft.getEnergy("treble");
  let mid = fft.getEnergy("mid");

  // draws circles based on energy levels
  fill(255);
  circle(width / 2, height / 2, treble * 2); 
  fill(0, 20);
  stroke(10);
  circle(width / 2, height / 2, mid * 2);
}
