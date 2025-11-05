// Your code here.
function toggleMenu(){
    const burgerButton = document.querySelector("#menu-toggle");
    console.log(burgerButton);
    burgerButton.classList.toggle('active');

    //target the ul element and save in variable
    const nav = document.querySelector("#nav-links");
    console.log(nav);
    nav.classList('active');
    //turn some classes on and off from above two elements 
}