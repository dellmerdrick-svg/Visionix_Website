let head=`
<div class="d-flex justify-content-center align-items-center">
    <nav class="navbar navbar-expand-lg bg-body-tertiary opacity-75 mt-3 w-100 border border-dark position-fixed top-0 z-3">
        <div class="container">
            <a class="navbar-brand" href="#">
               <img src="assests/images/Logo (2).png" style="height:70px;" alt="EYEONIC">
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                <ul class="navbar-nav mx-auto ms-auto d-flex gap-5">
                    <li class="nav-item">
                        <a class="nav-link" href="index.html"><b>Home</b></a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <b>Eyeframes</b>
                        </a>
                        <ul class="dropdown-menu">
                            <li><h6 class="dropdown-header">Eyeframe Brands</h6></li>
                            <li><a class="dropdown-item" href="rayban glases.html">RAY-BAN</a></li>
                            <li><a class="dropdown-item" href="nike glases.html">NIKE</a></li>
                            <li><a class="dropdown-item" href="calvinklein glases.html">CALVIN KLEIN</a></li>
                        </ul>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <b>Sunglasses</b>
                        </a>
                        <ul class="dropdown-menu">
                            <li><h6 class="dropdown-header">Sunglass Brands</h6></li>
                            <li><a class="dropdown-item" href="rayban sunglass.html">RAY-BAN</a></li>
                            <li><a class="dropdown-item" href="nike sunglass.html">NIKE</a></li>
                            <li><a class="dropdown-item" href="calvinklein sunglass.html">CALVIN KLEIN</a></li>
                        </ul>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <b>Contact Lenses</b>
                        </a>
                        <ul class="dropdown-menu">
                            <li><h6 class="dropdown-header">Contact Lens Brands</h6></li>
                            <li><a class="dropdown-item" href="acuvue.html">Acuvue</a></li>
                            <li><a class="dropdown-item" href="air optic.html">Air Optix</a></li>
                            <li><a class="dropdown-item" href="avaira.html">Avaira</a></li>
                        </ul>
                    </li>
                    <li class="nav-item d-flex align-items-center">
                        <i class="fas fa-user me-2"></i>
                        <a class="nav-link" href="sign up.html"><b>Sign up</b></a>
                    </li>
                </ul>
            </div>
        </div>
    </nav> 
</div>



`
document.getElementById("navbar1").innerHTML=head

let end=`
    <!-- Remove the container if you want to extend the Footer to full width. -->
<div class="container-fluid">

  <footer class="text-center text-lg-start border border-white mt-xl-5 pt-4" style="background-color: black; height: 58vh">
  <!-- Grid container -->
  <div class="container p-4">
    <!--Grid row-->
    <div class="row d-flex justify-content-center" style="gap: 10%;">
      <!--Grid column-->
      
      <div class="col-lg-3 col-md-6 mb-5 mb-lg-0 box">
        <div class="line"></div>

        
        <ul class="list-unstyled mb-4">
                  
        <h6 class="text-uppercase mb-2 text-white"> <b>The Eyeconic Edge</b> </h6>
          <li>
            <a href="about us.html" class="text-white text-decoration-none" style="font-size: small;">About us</a>
          </li>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">Discounts & Promotions</a>
          </li>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">Gift Cards</a>
          </li>
        </ul>
      </div>
      <!--Grid column-->
      
      <!--Grid column-->
      <div class="col-lg-3 col-md-6 mb-5 mb-lg-0 box">

        <div class="line"></div>

        <ul class="list-unstyled mb-4">
          <h6 class="text-uppercase mb-2 text-white fw-bold">Help Me</h6>
          <li>
            <a href="contact.html" class="text-white text-decoration-none" style="font-size: small;">Help Center</a>
          </li>
          <li>
            <a href="contact.html" class="text-white text-decoration-none" style="font-size: small;">Contact Us</a>
          </li>
          <li>
            <a href="feedback.html" class="text-white text-decoration-none" style="font-size: small;">Feedback</a>
          </li>
        </ul>
      </div>
      <div class="col-lg-3 col-md-6 mb-lg-0 box">
        <div class="line"></div>

        
        <ul class="list-unstyled mb-3">
                  
        <h6 class="text-uppercase text-white"> <b>Team Members</b> </h6>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">ASRA</a>
          </li>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">ARFA</a>
          </li>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">RESHAEL</a>
          </li>
          <li>
            <a href="#!" class="text-white text-decoration-none" style="font-size: small;">SYED SAAD</a>
          </li>
        </ul>
      </div>
      <!--Grid column-->

    <!--Grid row-->
  </div>
  <br>
  <div class="text-center p-3" style="color: lightgray; font-size: small;">
    © 2025 Copyright:Eyeonic | All rights reserved
  </div>
  <!-- Copyright -->
</footer>

</div>
<!-- End of .container -->`
document.getElementById("footer").innerHTML=end

