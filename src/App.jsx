import { useState } from "react";

function App() {

  const [open, setOpen] = useState(false);

  const handleScroll = (target) => {
  if (target === "contact") {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  } else {
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
    });
  }
  setOpen(false); // close mobile sidebar
};

  return (
    <>
      {/* NavBar */}
      <nav className=" h-24 w-full flex items-center justify-between px-10 fixed bg-white z-20">
        <img className="lg:h-24 h-20  w-fit lg:ml-8 z-20" src="Img/Logo.png" alt="" />
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" onClick={() => setOpen(true)} className="lg:hidden md:size-9 size-6 ">
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
</svg>

        {/* Desktop */}
        <ul className="hidden md:hidden w-fit h-fit lg:flex items-center py-40 flex-row gap-12 mr-12 text-black font-semibold font-lato text-2xl  z-10">
          <li onClick={() => handleScroll("home")} className="hover:underline cursor-pointer ">Home</li>
          <li onClick={() => handleScroll("about")} className="hover:underline cursor-pointer">About Us</li>
          <li onClick={() => handleScroll("pets")} className="hover:underline cursor-pointer">Pets</li>
          <li onClick={() => handleScroll("products")} className="hover:underline cursor-pointer">Products</li>
          <li onClick={() => handleScroll("contact")} className="hover:underline cursor-pointer">Contact Us</li>
        </ul>

         <div
        className={`fixed top-0 left-0 h-screen w-2/3 bg-white z-40 transform transition-transform duration-300 lg:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-6 right-6"
        >
          ✕
        </button>

        {/*Mobile Menu */}
        <ul className="flex flex-col items-center gap-10 mt-32 text-xl font-semibold font-lato">
          <li onClick={() => handleScroll("home")} className="hover:underline cursor-pointer">Home</li>
          <li onClick={() => handleScroll("about")} className="hover:underline cursor-pointer">About Us</li>
          <li onClick={() => handleScroll("pets")} className="hover:underline cursor-pointer">Pets</li>
          <li onClick={() => handleScroll("products")} className="hover:underline cursor-pointer">Products</li>
          <li onClick={() => handleScroll("contact")} className="hover:underline cursor-pointer">Contact Us</li>
        </ul>
      </div>
      </nav>
      {/* Hero */}
      <div id="home" className="h-[calc(100vh-90px)] w-full flex flex-col items-center justify-center lg:flex-row gap-4 py-10">
        <div className="h-1/3 lg:h-full lg:w-1/2 w-full flex flex-col items-center lg:items-start  justify-center lg:px-16  gap-2 px-4 font-lato">
          <h1 className="font-fredoka text-4xl lg:text-6xl font-semibold text-center lg:text-left">
            Bringing Joy to Every Paw & Claw!
          </h1>
          <h3 className="text-xl lg:text-2xl font-medium text-center lg:text-left">
            Your neighborhood pet shop for healthy, happy pets and all their
            needs.
          </h3>
          <a href="tel:9686675949" className="px-4 lg:px-6 py-2 lg:py-4 bg-blue-300 rounded-xl font-semibold text-lg cursor-pointer hover:bg-blue-400 hover:scale-101 ease-in-out duration-300">
            Contact Us
          </a>
        </div>
        <div className="h-1/2 lg:h-full w-full lg:w-1/2  flex flex-col items-center justify-center object-cover">
          <img className="h-full lg:h-3/4 w-fit" src="Img/Hero.png" alt="" />
        </div>
      </div>
      {/* About Us Section */}
      <div id="about" className="h-[calc(100vh-330px)] md:h-[calc(100vh-200px)] lg:h-[calc(100vh-200px)] w-full flex flex-col items-center justify-center relative gap-3">
        <img
          className="hidden lg:flex absolute top-0 left-0 w-full h-full object-cover -z-10"
          src="Img/WhoAreWe_Img.png"
          alt=""
        />
        <img
          className=" lg:hidden md:h-screen absolute top-0 left-0 w-fit h-fit object-cover md:scale-115 -z-10"
          src="Img/WhoAreWe_Img_Mob.png"
          alt=""
        />
        <h1 className="font-fredoka text-4xl lg:text-5xl font-medium mb-5 lg:mb-0">Who Are We?</h1>
        <p className="font-lato text-xl lg:text-2xl font-normal w-4/5 lg:w-1/2 text-center">
          At The Pet Shop, we've been helping pets find loving homes and giving
          them the best care since. We offer a variety of pets, quality products
          for your lovely pets.
        </p>
      </div>
      {/* Pets Section */}
      <div id="pets" className="h-screen md:h-[calc(100vh-250px)] lg:h-[calc(100vh-300px)] w-full flex flex-col items-center justify-center gap-5 md:gap-0 ">
        <div className="h-1/5 w-full flex flex-col items-center justify-center gap-3">
          <h1 className="font-fredoka text-center text-4xl lg:text-5xl font-medium">
            Meet Our Lovely Pets
          </h1>
          <p className="font-lato text-xl lg:text-2xl font-normal w-4/5 lg:w-1/2 text-center">
            From playful puppies to chirpy birds, we have companions for every
            home.
          </p>
        </div>
        {/* Scrollable Div */}
        <div className="h-3/5 w-4/5 flex items-center justify-start gap-8 overflow-x-scroll scrollbar-thin hide-scrollbar">
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet1.png"
            alt=""
          />
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet2.png"
            alt=""
          />
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet3.png"
            alt=""
          />
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet4.png"
            alt=""
          />
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet5.png"
            alt=""
          />
          <img
            className="h-96 w-52 shrink-0 rounded-3xl object-cover object-center shadow-xl hover:scale-101 transition-all duration-300"
            src="Img/Pet6.png"
            alt=""
          />
        </div>
      </div>
      {/* Essentials Section */}
      <div id="products" className="min-h-screen w-full flex flex-col items-center justify-center gap-5 lg:gap-5">
        <div className="h-1/5 w-full flex flex-col items-center justify-center gap-3">
          <h1 className="font-fredoka text-4xl lg:text-5xl font-medium">
            Pet Essentials & More
          </h1>
          <p className="font-lato text-xl lg:text-2xl font-normal w-4/5 lg:w-1/2 text-center">
            We stock everything your pet needs from nutritious food and cozy
            bedding to grooming supplies and toys.
          </p>
        </div>
        <div className="h-screen lg:h-2/3 w-full lg:w-3/4 flex flex-col lg:flex-row items-center justify-start gap-5">
          <img
            className="h-2/3 w-3/4 lg:h-full lg:w-fit object-cover rounded-4xl shadow-sm hover:shadow-xl hover:scale-101 ease-in-out
                transition-shadow duration-300"
            src="Img/EssentialHero_Img.png"
            alt=""
          />
          <div className="h-3/4 w-full grid-rows-2 grid-cols-2 grid lg:gap-5">
            <div className="flex flex-col items-center justify-center gap-3">
              <img
                className="h-2/3 md:h-3/4 lg:h-fit w-fit object-cover rounded-3xl shadow-sm hover:shadow-xl hover:scale-101 ease-in-out
                transition-shadow duration-300"
                src="Img/Essential1.png"
                alt=""
              />
              <h4 className="font-lato text-center font-medium text-xl">
                Foods & Treats
              </h4>
            </div>
            <div className="flex flex-col items-center justify-center gap-3">
              <img
                className="h-2/3 md:h-3/4 lg:h-fit w-fit object-cover rounded-3xl shadow-sm hover:shadow-xl hover:scale-101 ease-in-out
                transition-shadow duration-300"
                src="Img/Essential2.png"
                alt=""
              />
              <h4 className="font-lato text-center font-medium text-xl">
                Toys
              </h4>
            </div>
            <div className="flex flex-col items-center justify-center gap-3">
              <img
                className="h-2/3 md:h-3/4 lg:h-fit w-fit object-cover rounded-3xl shadow-sm hover:shadow-xl hover:scale-101 ease-in-out
                transition-shadow duration-300"
                src="Img/Essential3.png"
                alt=""
              />
              <h4 className="font-lato text-center font-medium text-xl">
                Health & Hygiene
              </h4>
            </div>
            <div className="flex flex-col items-center justify-center gap-3">
              <img
                className="h-2/3 md:h-3/4 lg:h-fit w-fit object-cover rounded-3xl shadow-sm hover:shadow-xl hover:scale-101 ease-in-out
                transition-shadow duration-300"
                src="Img/Essential4.png"
                alt=""
              />
              <h4 className="font-lato text-center font-medium text-xl">
                Accessories
              </h4>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Us Section */}
      <div id="contact" className=" mt-30 lg:mt-0 h-screen lg:h-4/5 w-full flex flex-col items-center justify-center">
        <h1 className="font-fredoka text-5xl font-medium text-center mt-20 md:mt-50 lg:mt-0 mb-10 lg:mb-30 ">
          Contact Us
        </h1>
        <div className="h-full w-full flex flex-col lg:flex-row items-center justify-center gap-10 px-5 lg:px-40">
          <div className="h-94 w-76 md:w-86 lg:h-132 lg:w-114 border-4 rounded-4xl flex flex-col items-center justify-center gap-10">
            <img src="Img/ContactLogo.png" alt="" />
            <h4 className="w-full font-lato text-xl lg:text-2xl font-normal text-center">
              Karkala | Moodbidri | Manglore<br></br>Mob: 9686675949
            </h4>
          </div>
          <div className="h-fit w-full lg:h-132 lg:w-134 flex flex-col items-center lg:items-start justify-center md:px-40 lg:px-0 gap-10">
            <div className=" flex items-start justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-12"
              >
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="h-fit w-full text-left">
                <h2 className="text-3xl lg:text-4xl font-semibold font-fredoka">
                  Manglore Branch
                </h2>
                <p className="font-lato  font-medium text-xl lg:text-2xl">
                  Opp. Rohan Corporation, Pumpwell, Manglore<br></br> Mob:
                  9148841869
                </p>
              </div>
            </div>
            <div className=" flex items-start justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-12"
              >
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
              <div className="h-fit w-full text-left">
                <h2 className="text-3xl lg:text-4xl font-semibold font-fredoka">
                  Moodbidri Branch
                </h2>
                <p className="font-lato  font-medium text-xl lg:text-2xl">
                  Near Hanuman Temple, Opp. Kantheshwara Jewellery, Moodbidri
                  <br></br> Mob: 7022177178
                </p>
              </div>
            </div>
            <div className="flex-row flex items-start justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-12">
              <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" /></svg>
              <div className="h-fit w-full text-left">
                <h2 className="text-3xl lg:text-4xl font-semibold font-fredoka">Karkala Branch</h2>
                <p className="font-lato text-left font-medium text-xl lg:text-2xl">Near Auto stand, Opp. Bus stand, Karkala<br></br> Mob: 9148841869</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
