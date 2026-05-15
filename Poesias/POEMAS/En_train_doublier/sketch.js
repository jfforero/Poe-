let active1 = false;
let scrollerMiddle1;


// Todo no es como es
const memorias = [
  'abandoned/tren1b.jpg',
    'abandoned/tren2b.jpg',
      'abandoned/tren3b.jpg',
        'abandoned/tren4b.jpg',
          'abandoned/tren5b.jpg',
            'abandoned/tren6b.jpg',
              'abandoned/tren8b.jpg',
                'abandoned/tren9b.jpg',
                  'abandoned/tren10b.jpg',
                    'abandoned/tren11b.jpg',
];

// Y si es
const recuerdos = [
                     'abandoned/tren01.jpg',
                 'abandoned/tren02.jpg',
             'abandoned/tren03.jpg',
         'abandoned/tren04.jpg',
     'abandoned/tren05.jpg',
  'abandoned/tren06.jpg',
];

// Es al rev[és]
function setup() {
  createCanvas(0, 0);
  piénsalo();
}


document.addEventListener('DOMContentLoaded', function () {
  scrollerMiddle1 = document.querySelector('.scroller-middle');
  scrollerMiddle1.addEventListener('mousedown', function () {
    active1 = "middle";
    scrollerMiddle1.classList.add('scrolling');
  });

  document.body.addEventListener('mouseup', function () {
    active1 = false;
    scrollerMiddle1.classList.remove('scrolling');
  });

  document.body.addEventListener('mouseleave', function () {
    active1 = false;
    scrollerMiddle1.classList.remove('scrolling');
  });

  document.body.addEventListener('mousemove', function (e) {
    if (!active1) return;
    let x = e.pageX;
    x -= document.querySelector('.wrapper').getBoundingClientRect().left;
    scrollIt(x, scrollerMiddle1);
  });

  function scrollIt(x, scroller) {
    let transform = Math.max(0, Math.min(x, scroller.parentElement.offsetWidth));

    if (active1 === "middle" && scroller === scrollerMiddle1) {
      document.querySelector('.middle1').style.width = transform + "px";
      scroller.style.left = transform - 25 + "px";
    }
  }
  active1 = "middle";
  scrollIt(460, scrollerMiddle1);
  active1 = false;
});

function piénsalo() {
  const randomIndex1 = Math.floor(Math.random() * memorias.length);
  const randomIndex2 = Math.floor(Math.random() * recuerdos.length);
  image1.src = memorias[randomIndex1];
  image2.src = recuerdos[randomIndex2];
}
