import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';
import p1 from '../assets/img/slider/p1.png';
import famousMilo from '../assets/img/slider/famousMilo.jpeg';
import m4 from '../assets/img/slider/m4.png';
import m6 from '../assets/img/slider/m6.png';
import m7 from '../assets/img/slider/m7.png';
import sunset from '../assets/img/slider/IMG_7360.png';
import cardinals from '../assets/img/slider/IMG_7467.png';
import hat from '../assets/img/slider/IMG_7674.png';
import wagon from '../assets/img/slider/IMG_7937.png';
import evening from '../assets/img/slider/IMG_8147.png';
import squirrel from '../assets/img/slider/IMG_8151.png';
import probe from '../assets/img/slider/IMG_8195.png';
import optics from '../assets/img/slider/IMG_8222.png';
import yawn from '../assets/img/slider/IMG_8645.png';
import trail from '../assets/img/slider/IMG_8672.png';
import dinner from '../assets/img/slider/IMG_8676.png';

const images = [
  { src: p1, caption: 'Jokers Hill trail' },
  { src: famousMilo, caption: 'Twinning with my dog Milo' },
  { src: m4, caption: 'Humber trail' },
  { src: m6, caption: 'Winter lights' },
  { src: m7, caption: 'Snow day' },
  { src: sunset, caption: 'Sunset' },
  { src: cardinals, caption: 'Cardinals!' },
  { src: hat, caption: 'Milo\'s an explorer' },
  { src: wagon, caption: 'First wagon ride' },
  { src: evening, caption: 'Evening walk' },
  { src: squirrel, caption: 'Squirrel outside Fields Institute' },
  { src: probe, caption: '16 channel mux-demux chip' },
  { src: optics, caption: 'Set up my first optics table' },
  { src: yawn, caption: 'Yawn' },
  { src: trail, caption: 'Newmarket trail' },
  { src: dinner, caption: 'Getting better at cooking' },
];

export const Gallery = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const count = images.length;
  const goTo = (index) => setCurrentImageIndex((index + count) % count);
  const current = images[currentImageIndex];

  return (
    <section id="gallery" aria-label="Photo gallery">
      <div className="gallery-frame">
        <img src={current.src} alt={current.caption} />
        <div className="gallery-caption">
          <p>{current.caption}</p>
        </div>
        <button
          type="button"
          className="gallery-nav-btn prev"
          aria-label="Previous photo"
          onClick={() => goTo(currentImageIndex - 1)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="gallery-nav-btn next"
          aria-label="Next photo"
          onClick={() => goTo(currentImageIndex + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="gallery-dots">
        {images.map((img, index) => (
          <button
            key={img.caption}
            type="button"
            className={`gallery-dot ${index === currentImageIndex ? 'active' : ''}`}
            aria-label={`Show photo: ${img.caption}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
