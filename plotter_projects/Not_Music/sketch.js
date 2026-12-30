'use strict';
//setup variables
const gif = false;
const animation = false;
const fr = 10;
const capture = false;
const capture_time = 5;

const suggested_palettes = [];

let title_font, expressive_font, notation_font, bg_c, scale_clef;
let weight = 0;

function gui_values(){
  parameterize("num_rows",  floor(random(4,8)), 1, 100, 1, false);
  parameterize("x_margin", base_x * 0.05, -base_x/4, base_x/4, 1, true);
  parameterize("min_measures_per_row", random(3, 10), 1, 100, 1, false);
  parameterize("staff_lines", floor(random(4,8)), 2, 20, 1, false);
  parameterize("max_note_rot", 30, 0, 360, 1, false);
  parameterize("title_margin", base_y/8, 0, base_y/2, 1, true);
  parameterize("title_size", 30, 1, base_y/2, 1, true);
  parameterize("clef_rnd_pct", 0.02, 0, 1, 0.01, false);
} 

function setup() {
  common_setup();
  gui_values();
  bg_c = png_bg(true);
  if(!redrawn){
    const buffer = fetch('..\\..\\..\\fonts\\Palatino.ttf').then(res => res.arrayBuffer());
    buffer.then(data => {
      title_font = opentype.parse(data);
      draw();
    });
    const buffer2 = fetch('..\\..\\..\\fonts\\Times New Roman Italic.ttf').then(res => res.arrayBuffer());
    buffer2.then(data => {
      expressive_font = opentype.parse(data);
      draw();
    });
    const buffer1 = fetch('..\\..\\..\\fonts\\Bravura.otf').then(res => res.arrayBuffer());
    buffer1.then(data => {
      notation_font = opentype.parse(data);
      draw();
    });
  }
}

//titles, "Not Music", "Music to be Seen, Not Heard", "Don't Play", 
//"Listen With Your Eyes", "Sing Along if You Know It", "All Together Now"
//earplugs
//fake descriptive text, cantilevered, delicatessen, molto bene, espresso, TBD

//accidental specifics. Oops all naturals, play naturally, the way nature intended
// sharp object, do not touch
// does anyone know how to fix a flat?
// 10 yr. Cheddar
// On Purpose
// Fender Bender
// Perfectly Level
// How to change a tire
// As Nature Intended
// Au Naturel
// My Eyes Are Up Here, big naturals

//***************************************************
function draw() {
  if(!title_font || !notation_font || !expressive_font) return;
  global_draw_start();

  //actual drawing stuff
  push();
  background(bg_c);
  noFill();
  weight = LEPEN * global_scale;
  strokeWeight(weight);

  const row_width = width - 2 * x_margin;
  const total_size = (height - title_margin) / num_rows;
  const staff_size = total_size /3;
  const above_spacing = total_size /3;
  const below_spacing = total_size /3;
  const min_measure_width = row_width / min_measures_per_row;
  const nominal_note_size = staff_size / (staff_lines-1);
  const notes_per_staff = staff_lines * 2 - 1;
  
  scale_clef = staff_size / 200;

  //title
  push();
  const title = title_font.getPath("Oops Au Naturel", 0, 0, title_size);
  const title_bbox = title.getBoundingBox();
  translate(width/2 - (title_bbox.x2-title_bbox.x1)/2, title_margin/2 + (title_bbox.y2 - title_bbox.y1)/2);
  draw_open_type_js_path_p5_commands(title);
  pop();
  // body
  translate(x_margin, title_margin + above_spacing);
  for(let i=0; i<num_rows; i++){
    push();
    translate(0, i * total_size);
    let current_x = 0;
    while(current_x < row_width){
      push();
      translate(current_x,0);
      let measure_width = random(1,2) * min_measure_width;
      //measure too big
      if((current_x + measure_width) > row_width) measure_width = row_width - current_x;
      //next measure too small
      if(row_width - current_x - measure_width < min_measure_width) measure_width = row_width - current_x;
      let measure_x = measure(measure_width, staff_size, current_x == 0, staff_lines);

      //expressive notation
      express(staff_size, below_spacing);

      while(measure_x < measure_width){
        push();
        measure_x += nominal_note_size * random(1.2,3);
        if(measure_width - measure_x < nominal_note_size){
          pop();
          break;
        }
        // const note_integer = floor(notes_per_staff * random(-0.5, 1.5));
        const note_integer = floor(notes_per_staff * map(noise(i, (current_x+measure_x)/20), 0,1, -1, 2));
        let stem_dir = -1;
        if(note_integer/staff_lines < 0.8) stem_dir = 1;
        const note_y = nominal_note_size/2 * note_integer;

        translate(measure_x, 0);
        line_note(note_integer, notes_per_staff, nominal_note_size);

        translate(0, note_y);
        rotate(random(-max_note_rot,max_note_rot));
        note(nominal_note_size, staff_size, stem_dir);
        pop();
      }

      current_x += measure_width;
      pop();
    }
    pop();
  }
  
  pop();
  global_draw_end();
}
//***************************************************
//custom funcs
function measure(w,h, first_in_row=false, num_lines){
  const line_spacing = h / (num_lines - 1);
  
  for(let i=0; i<num_lines; i++){
    push();
    translate(0, i * line_spacing);
    line(0, 0, w, 0);
    pop();
  }
  line(w,0, w,h); //ending vert line

  if(first_in_row){
    line(0,0, 0,h); //starting ver_line
    return here_comes_treble(w,h);
  }
  return 0;
}


function express(staff_h, below_h){

}


function here_comes_treble(w,h){
  push();
  //TODO center shape
  //TODO correct for size of staff when shrinking clef
  // const shape_pts = [];
  // const num_pts = floor(random(6, 12));
  // const max_width = w * random(1/8, 1/4);
  // const max_height = h * random(1, 2);
  // let last_y = 1;
  // let last_x = 1;
  // let min_x = max_width;
  // let max_x = 0;
  // let min_y = max_height;
  // let max_y = 0;

  // for(let i=0; i<num_pts; i++){
  //   let x;
  //   //force x to be in different thirds than previous
  //   while(true){
  //     x = random(0, max_width);
  //     if(last_x < 0.3){
  //       if(x >= 0.3) break;
  //     }
  //     else if(last_x < 0.6){
  //       if(x >= 0.6 || x <0.3) break;
  //     }
  //     else if(last_x < 1){
  //       if(x < 0.6) break;
  //     }
  //     else break;
  //   }

  //   let y;
  //   //force y to be in different thirds than previous
  //   while(true){
  //     y = random(0, max_height);
  //     if(last_y < 0.3){
  //       if(y >= 0.3) break;
  //     }
  //     else if(last_y < 0.6){
  //       if(y >= 0.6 || y <0.3) break;
  //     }
  //     else if(last_y < 1){
  //       if(y < 0.6) break;
  //     }
  //     else break;
  //   }

  //   shape_pts.push({x:x,y:y});

  //   if(x < min_x) min_x = x;
  //   if(x > max_x) max_x = x;
  //   if(y < min_y) min_y = y;
  //   if(y > max_y) max_y = y;

  //   last_y = y;
  //   last_x = x;
  // }

  // translate(0, h/2);
  // const num_iterations = 3;
  // splineProperty("tightness", -3);
  // for(let j=0; j<num_iterations; j++){
  //   push();
  //   const y_mod = j * 0.03;
  //   beginShape();
  //   for(let i=0; i<shape_pts.length; i++){
  //     const pt = shape_pts[i];
  //     const y = map(pt.y, min_y, max_y, min_y *(1+ y_mod), max_y * (1 - y_mod));
  //     splineVertex(pt.x, y);
  //   }
  //   endShape();
  //   pop();
  // }
  // pop();

  const pts = [{"x":286.5,"y":312},{"x":270.5,"y":316},{"x":273.5,"y":303},{"x":295.5,"y":297},{"x":299.5,"y":310},{"x":283.5,"y":328},{"x":261.5,"y":329},{"x":246.5,"y":304},{"x":285.5,"y":279},{"x":305.5,"y":259},{"x":301.5,"y":221},{"x":273.5,"y":202},{"x":285.5,"y":362},{"x":269.5,"y":374},{"x":262.5,"y":359},{"x":272.5,"y":359},{"x":274.5,"y":364},{"x":272.5,"y":368}];
  const min_x = Math.min(...pts.map(p => p.x)) * scale_clef * global_scale;
  const max_x = Math.max(...pts.map(p => p.x)) * scale_clef * global_scale;
  const min_y = Math.min(...pts.map(p => p.y)) * scale_clef * global_scale;
  translate(-min_x, -min_y);
  translate(3 * global_scale,-h/4) //TODO Correct for this garbage
  splineProperty("tightness", random(-1,0));
  beginShape();
  for(let i=0; i<pts.length; i++){
    const pt = pts[i];
    let x = pt.x * scale_clef * global_scale;
    let y = pt.y * scale_clef * global_scale;

    x *= random(1-clef_rnd_pct, 1+clef_rnd_pct);
    y *= random(1-clef_rnd_pct, 1+clef_rnd_pct);

    splineVertex(x,y);
  }
  endShape();
  pop();

  return (max_x - min_x)*2;
}

/* Measure varieties

below:
p/pp/...
mp/mf
f/ff/...
(de)crescendo, elongated < >
fz
sfz
rfz
fp

expressive marks (cantabile, deciso, etc.)

above:
Fine (end)
Coda/coda symbol, crosshairs
Segno sign
trill, tr, or squiggles
repeat symbol :|

*/

function line_note(note_integer, notes_per_staff, step_size){
  if(note_integer >= 0 && note_integer <= notes_per_staff) return;

  const line_size = step_size * 1.5;
  let lines = 0; 
  if(note_integer < 0) lines = floor(abs(note_integer)/2);
  else lines = ceil((note_integer - notes_per_staff)/2);
  
  for(let i=0; i<lines; i++){
    push();
    if(note_integer < 0) translate(0, -(i+1) * step_size);
    else translate(0, (floor(notes_per_staff/2) + (i+1)) * step_size);
    line(-line_size/2, 0, line_size/2, 0);
    pop();
  }  
}

function note(note_size, h, dir){
  push();
  const h_modifier = 0.8;
  const filled = random() > 0.1;
  accidentals(note_size);
  if(filled){
    push();
    //stem
    line(dir * -note_size/2,0, dir * -note_size/2, dir * h*3/4);
    pop();
    while(note_size > 0){
      ellipse(0,0, note_size, note_size * h_modifier);
      note_size -= weight;
    }
  }
  else{
    ellipse(0,0, note_size, note_size * h_modifier);
    rotate(10);
    ellipse(0,0, note_size, note_size * h_modifier);
    rotate(-20);
    ellipse(0,0, note_size, note_size * h_modifier);
  }
  pop();
}

function accidentals(note_size){
  push();
  //TODO thicker horizontals
  const ns = note_size*1.25; //nominal_size
  translate(-note_size*1.5, 0);
  //origin on center of shape
  const n = 1//random();
  if(n < 0.3){ //sharp

    line(ns/4, -ns, ns/4, ns*3/4);
    line(-ns/4, -ns*3/4, -ns/4, ns);

    rotate(-15);
    line(-ns/2, -ns/4, ns*2/3, -ns/4);
    line(-ns/2, ns/4, ns*2/3, ns/4);
  } else if(n < 0.6){ //flat
    
  } else{ //natural
    line(ns/4, -ns/4, ns/4, ns);
    line(-ns/4, -ns, -ns/4, ns/4);

    rotate(-15);
    line(-ns/4, -ns/4, ns/3, -ns/4);
    line(-ns/4, ns/4, ns/4, ns/4);
  }
  

  pop();
}

/*Note Varieties

if above or below staff, include lines under/through to indicate

whole notes, not filled, no stem
half notes, not filled, stem
quarter, filled, stem
8th, filled, stem, bar (or )
16th, and higher, filled stem, bar x2

Options:
sharps,flats, neutral? before

dotted after 
accent under >
tenuto _ under
staccato dotted under

tie connecting two notes
slur ties across notes

tremelo bars across note stems
glis, squiggles between two different notes

Rests
whole, bar under
half, bar over
quarter, squiggly thing
8th and above, stacked flag things

*/
