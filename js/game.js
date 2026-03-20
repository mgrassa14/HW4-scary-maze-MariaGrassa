class Game {
  constructor() {
    this.statusText = document.querySelector('#status');
    this.startBtn = document.querySelector('#start-btn');
    this.audio = document.querySelector(".spooky-audio");

    this.startGame = this.startGame.bind(this);
    this.loseGame = this.loseGame.bind(this);
    this.goTolvl2 = this.goTolvl2.bind(this);
    this.goTolvl3 = this.goTolvl3.bind(this);
    this.jumpScare = this.jumpScare.bind(this);

    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => {
        // unlock audio on first click
        if (this.audio) {
          this.audio.play().catch(() => {});
          this.audio.pause();
          this.audio.currentTime = 0;
        }
        // start the game
        this.startGame();
      });

    } else {
      this.startGame();
    }

  }

  startGame() {
    new Maze(this.loseGame, this.goTolvl2, this.goTolvl3, this.jumpScare);
  }

  loseGame() {
    window.location.href = 'game-over.html';
  }

  goTolvl2() {
    window.location.href = 'lvl2.html';
  }

  goTolvl3() {
    window.location.href = 'lvl3.html';
  }

  jumpScare() {
    this.audio.play();
  }
}
