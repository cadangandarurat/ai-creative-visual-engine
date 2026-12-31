import * as Phaser from 'phaser';
const $ = (id: string) => document.getElementById(id)!;
let dir = 0, running = false, score = 0, time = 30;
class Main extends Phaser.Scene {
  player!: Phaser.GameObjects.Rectangle; star!: Phaser.GameObjects.Star;
  create() {
    this.player = this.add.rectangle(180, 440, 80, 20, 0x4cc9f0);
    this.star = this.add.star(180, 0, 5, 10, 22, 0xffd166);
    this.time.addEvent({ delay: 1000, loop: true, callback: () => {
      if (running && --time <= 0) { running = false; $('start').textContent = 'Main lagi'; } } });
  }
  update(_: number, dt: number) {
    $('s').textContent = `Skor ${score} | Waktu ${time}`;
    if (!running) return;
    const k = this.input.keyboard!.createCursorKeys();
    const d = dir || (k.left.isDown ? -1 : k.right.isDown ? 1 : 0);
    this.player.x = Phaser.Math.Clamp(this.player.x + d * dt * 0.4, 40, 320);
    this.star.y += dt * (0.2 + score * 0.01); this.star.angle += 3;
    const hit = Math.abs(this.star.y - 440) < 20 && Math.abs(this.star.x - this.player.x) < 55;
    if (hit) { score++; this.cameras.main.flash(100, 255, 209, 102); }
    if (hit || this.star.y > 490) this.star.setPosition(Phaser.Math.Between(30, 330), 0);
  }
}
new Phaser.Game({ type: Phaser.AUTO, parent: 'g', width: 360, height: 480, backgroundColor: '#1b3a5f', scene: Main,
  scale: { mode: Phaser.Scale.FIT, width: 360, height: 480 } });
$('start').onclick = () => { score = 0; time = 30; running = true; $('start').textContent = 'Ulangi'; };
for (const [id, v] of [['l', -1], ['r', 1]] as const) {
  $(id).onpointerdown = () => (dir = v); $(id).onpointerup = $(id).onpointerleave = () => (dir = 0);
}
