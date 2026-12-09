function scrollGallery(direction) {
let gallery = document.getElementById('gallery');
let step = gallery.querySelector('.space').offsetWidth + 20;
gallery.scrollLeft = gallery.scrollLeft + (direction * step);}