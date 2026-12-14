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

/* COOKIE */

function setCookie(cookie_name, cookie_value, cookie_validity_in_days) {
    const d = new Date();
    d.setTime(d.getTime() + (cookie_validity_in_days * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cookie_name + "=" + cookie_value + ";" + expires + ";path=/";
    console.log("ok, I'm setting:", cookie_name, "=", cookie_value);
}

function getCookie(cname) {
    let name = cname + "=";
    let ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

function checkCookie() {
    console.log("Now, the available cookies are:", document.cookie);
    let user = getCookie("username");
    if (user != "") {
        document.getElementById('salutation').textContent = 'Welcome back, ' + user + '!';
    } else {
        user = prompt("Welcome to Villa Elisa! Please enter your name:", "");
        if (user != "" && user != null) {
            setCookie("username", user, 30);
            document.getElementById('salutation').textContent = 'Welcome, ' + user + '!';
        }
    }
}

setTimeout(checkCookie, 1500);   // wait 1.5 seconds, then run checkCookie