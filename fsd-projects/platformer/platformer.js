$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(600, 700, 700, 30);
createPlatform(800, 600, 40, 60);
createPlatform(900, 500, 500, 50);
createPlatform(1110, 500, 100, 50);
createPlatform(600, 700, 40, 50);
createPlatform(1300, 700, 40, 50);
createPlatform(1300, 500, 20, 30);
createPlatform(1200, 400, 60, 60); 
createPlatform(700, 600, 70, 70); 

// TODO 3 - Create Collectables 
    createCollectable("diamond", 1000, 300);
    createCollectable("steve", 1350, 600);
    createCollectable("grace", 1200, 600);

    
    // TODO 4 - Create Cannons
createCannon("top", 500, 600);
createCannon("right", 500, 2000);
createCannon("top", 1000, 600);    
createCannon("top", 1200, 600);    
   
//////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});

