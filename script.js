function scrollGallery(direction) {
    let gallery = document.getElementById('gallery');
    let step = gallery.querySelector('.space').offsetWidth + 20;
    gallery.scrollLeft = gallery.scrollLeft + (direction * step);
}

function sendForm(event) {
    event.preventDefault();
    let name = document.getElementById('name').value;
    document.getElementById('form-message').textContent = 'Thank you, ' + name + '! We will contact you soon.';
    document.getElementById('contact-form').reset();
}