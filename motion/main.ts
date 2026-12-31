import gsap from 'gsap';
const tl = gsap.timeline()
  .from('#t', { y: 40, opacity: 0, duration: 0.8 })
  .from('#b i', { scaleY: 0, transformOrigin: 'bottom', stagger: 0.2, ease: 'back.out' });
document.getElementById('again')!.onclick = () => tl.restart();
