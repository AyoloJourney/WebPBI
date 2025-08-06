// tombol menu
const menuicon = document.getElementById("menu-icon");
const menubar = document.getElementById("menu-bar");

menuicon.addEventListener('click', function(){
    menubar.classList.toggle('active');
})

document.addEventListener('click', (e) => {
    if (!menuicon.contains(e.target) && !menubar.contains(e.target)){
        menubar.classList.remove('active')
    }
})


// tombol submit
const submit = document.getElementById('submit');
const email = document.getElementById('email');
const message = document.getElementById('message')
submit.addEventListener('click', function(){
    if ( !email.value ){
        alert('masukan email!')
    } else if (!email.value || !email.value.includes("@")){
        alert('Email tidak Valid!')
    } else if ( !message.value ) {
        alert('masukan pesan!')
    } else {
        alert('pesan berhasil dikirim!')
    }
})


// saat di scroll
function scrollAnimation() {
  const elements = document.querySelectorAll('.scroll-fade');
  const triggerBottom = window.innerHeight * 0.85;

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('active');
    }
  });

}

window.addEventListener('scroll', scrollAnimation);
window.addEventListener('load', scrollAnimation);


