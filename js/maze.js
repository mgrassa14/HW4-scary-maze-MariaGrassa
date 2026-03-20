class Maze {
  constructor(onFailCallback, lvl1TOlvl2, lvl2TOlvl3, spookUser) {
    this.wallElement = document.querySelector('#wall');
    this.tolvl2Element = document.querySelector(".next-lvl1");
    this.tolvl3Element = document.querySelector(".next-lvl2");
    this.spookElement = document.querySelector(".scare");
    this.scaryFaceElement = document.querySelector(".scarylady");
    this.onFail = onFailCallback;
    this.tolvl2 = lvl1TOlvl2;
    this.tolvl3 = lvl2TOlvl3;
    this.spook = spookUser;

    this.checkTouch = this.checkTouch.bind(this);

    // Detect when the mouse touches the wall, level transition, 
    // and scare boxs
    this.wallElement.addEventListener('mouseover', this.checkTouch);
    if(this.tolvl2Element){
      this.tolvl2Element.addEventListener('mouseover', this.checkTouch);
    }
    if(this.tolvl3Element){
      this.tolvl3Element.addEventListener('mouseover', this.checkTouch);
    }
    if(this.spookElement){
      this.spookElement.addEventListener('mouseover', this.checkTouch);
    }

    console.log("Maze initialized. Listening for mouseover on #wall and next-lvl2 and next-lvl3");

  }

  checkTouch(event) {
    console.log("Mouseover detected on:", event.target);
    // If the mouse touches jump scare box
    if(event.target.classList.contains('scare')) {
      this.spook();
      this.scaryFaceElement.style.display = this.scaryFaceElement.style.display = "block";
      return;
    }
    // If the mouse touches end of level 1
    if (event.target.classList.contains('next-lvl1')) {
      this.tolvl2();
      return;
    }
    // If the mouse touches end of level 2
    if (event.target.classList.contains('next-lvl2')) {
      this.tolvl3();
      return;
    }
    // If the mouse touches the gray wall area
    if (event.target.id === 'wall') {
      console.log("FAIL triggered: touched the wall");
      this.onFail();
    } else {
      console.log("Safe: touched", event.target.id);
    } 
  }
}