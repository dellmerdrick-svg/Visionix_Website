


document.getElementById("navbar1").innerHTML = `
<nav class="navbar navbar-expand-lg main-nav fixed-top">
  <div class="container">
    
    <a class="navbar-brand" href="#">
      <img src="assests/images/Logo (2).png" style="height:70px;" alt="VISIONIX">
    </a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNavDropdown">

      <ul class="navbar-nav mx-auto d-flex gap-4">

        <li class="nav-item">
          <a class="nav-link" href="index.html">Home</a>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Eyeframes</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="rayban glases.html">RAY-BAN</a></li>
            <li><a class="dropdown-item" href="nike glases.html">NIKE</a></li>
            <li><a class="dropdown-item" href="calvinklein glases.html">CALVIN KLEIN</a></li>
          </ul>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Sunglasses</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="rayban sunglass.html">RAY-BAN</a></li>
            <li><a class="dropdown-item" href="nike sunglass.html">NIKE</a></li>
            <li><a class="dropdown-item" href="calvinklein sunglass.html">CALVIN KLEIN</a></li>
          </ul>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Contact Lenses</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="acuvue.html">Acuvue</a></li>
            <li><a class="dropdown-item" href="air optic.html">Air Optix</a></li>
            <li><a class="dropdown-item" href="avaira.html">Avaira</a></li>
          </ul>
        </li>

       

      </ul>

    </div>
  </div>
</nav>
`;


let myfooter = document.querySelector("footer");

myfooter.innerHTML = `
<footer class="footer">
  <div class="section__container footer__container">

    <!-- COLUMN 1 -->
    <div class="footer__col">
      <h3>The Visionix Edge</h3>
      <p>
        Your one-stop destination for premium eyewear and contact lenses.
        We bring style, comfort, and clarity together.
      </p>
    </div>

    <!-- COLUMN 2 -->
    <div class="footer__col">
      <h4>Quick Links</h4>
      <p><a href="index.html">Home</a></p>
      <p><a href="about us.html">About</a></p>
      <p><a href="contact.html">Contact</a></p>
      <p><a href="feedback.html">Feedback</a></p>
    </div>

    <!-- COLUMN 3 -->
    <div class="footer__col">
      <h4>Follow Us</h4>
      <p><a href="#">Facebook</a></p>
      <p><a href="#">Instagram</a></p>
      <p><a href="#">Twitter</a></p>
      <p><a href="#">YouTube</a></p>
    </div>

  </div>

  <div class="section__container footer__bar">
    <p>© 2026 Visionix | All rights reserved</p>

    <div class="socials">
      <span><i class="ri-facebook-fill"></i></span>
      <span><i class="ri-instagram-line"></i></span>
      <span><i class="ri-twitter-fill"></i></span>
      <span><i class="ri-youtube-fill"></i></span>
    </div>
  </div>
</footer>
`;









