// menu.js
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");

  // Hamburger show/hide
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("show");
    });
  }

  // Find top-level anchors that have a submenu (a + ul)
  const parentLinks = Array.from(
    document.querySelectorAll("#nav-menu > li > a")
  ).filter(a => a.nextElementSibling && a.nextElementSibling.tagName === "UL");

  // Add helper class for caret styling
  parentLinks.forEach(a => a.parentElement.classList.add("has-submenu"));

  // Helper to know if we're in mobile mode (matches your CSS breakpoint)
  const isMobile = () => window.matchMedia("(max-width: 768px)").matches;

  // Close all other submenus (optional, for accordion behavior)
  const closeSiblings = (li) => {
    const siblings = Array.from(li.parentElement.children).filter(el => el !== li);
    siblings.forEach(sib => {
      sib.classList.remove("open");
      const link = sib.querySelector(":scope > a");
      if (link) link.setAttribute("aria-expanded", "false");
    });
  };

  // Tap-to-toggle behavior on mobile
  parentLinks.forEach(a => {
    const li = a.parentElement;

    // a11y
    a.setAttribute("aria-haspopup", "true");
    a.setAttribute("aria-expanded", "false");

    a.addEventListener("click", (e) => {
      if (!isMobile()) {
        // Desktop: let hover CSS handle it; allow normal navigation
        return;
      }

      // Mobile: first tap opens submenu, second tap navigates
      if (!li.classList.contains("open")) {
        e.preventDefault();               // prevent navigation on first tap
        closeSiblings(li);                // optional: close others
        li.classList.add("open");
        a.setAttribute("aria-expanded", "true");
      } else {
        // already open -> allow navigation
      }
    });
  });

  // When resizing to desktop, clean up mobile state
  window.addEventListener("resize", () => {
    if (!isMobile()) {
      document.querySelectorAll("#nav-menu li.open").forEach(li => {
        li.classList.remove("open");
        const link = li.querySelector(":scope > a");
        if (link) link.setAttribute("aria-expanded", "false");
      });
      // ensure menu is visible on desktop even if user hid it on mobile
      menu.classList.remove("show");
    }
  });
});
;





  // Get items that have dropdowns
  const submenuItems =
    document.querySelectorAll(".has-submenu");


  // Loop through each dropdown
  submenuItems.forEach((item) => {

    const link =
      item.querySelector(":scope > a");


    link.addEventListener("click", (event) => {

      // Only do this on mobile
      if (window.innerWidth <= 768) {

        event.preventDefault();

        item.classList.toggle("open");

      }

    });

  });




  // these are button for selected amount of guest
const guest50 = document.querySelector("#guest50");
const guest100 = document.querySelector("#guest100");

// these are tighed to the pricing for each package
const essentialPrice = document.querySelector("#essential");
const signaturePrice = document.querySelector("#signature")
const luxuryPrice = document.querySelector("#luxury");

// 3. SELECT ALL GUEST COUNTS

const guestCounts = document.querySelectorAll(".guest-count");
const guestButtons = document.querySelectorAll(".guest-btn");

const packages = {
  essential: {
    50: 1200,
    100: 1500,
  },

  signature: {
    50: 2000,
    100: 2500,
  },

  luxury: {
    50: 3000,
    100: 3700,
  }
};



function updatePrices(guests) {

  essentialPrice.textContent =
    "$" + packages.essential[guests].toLocaleString();

  signaturePrice.textContent =
    "$" + packages.signature[guests].toLocaleString();

  luxuryPrice.textContent =
    "$" + packages.luxury[guests].toLocaleString();


  // Update all three guest counts

  guestCounts.forEach((count) => {
    count.textContent = guests;
  });


  // Remove active class from all buttons

  guestButtons.forEach((button) => {
    button.classList.remove("active");
  });


  // Add active class to selected button

  if (guests === 50) {
    guest50.classList.add("active");
  }

  else if (guests === 100) {
    guest100.classList.add("active");
  }


}


// 6. BUTTON EVENT LISTENERS

if (guest50 && guest100) {

    guest50.addEventListener("click", () => {
        updatePrices(50);
    });

    guest100.addEventListener("click", () => {
        updatePrices(100);
    });

}




const canopyPackages = {

    "10x20": {
        guests: 20,

        essential: {
            price: 400,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "Installation"
            ]
        },

        deluxe: {
            price: 719,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "2 round or 3 rectangular tables",
                "20 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 999,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "2 round or 3 rectangular tables",
                "20 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    },

    "10x30": {
        guests: 30,

        essential: {
            price: 585,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "Installation"
            ]
        },

        deluxe: {
            price: 1065,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "3 round or 4 rectangular tables",
                "30 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 1425,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "3 round or 4 rectangular tables",
                "30 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    },

    "10x40": {
        guests: 40,

        essential: {
            price: 740,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "Installation"
            ]
        },

        deluxe: {
            price: 1380,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "4 round or 6 rectangular tables",
                "40 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 1860,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "4 round or 6 rectangular tables",
                "40 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    },

    "20x20": {
        guests: 40,

        essential: {
            price: 640,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "Installation"
            ]
        },

        deluxe: {
            price: 1280,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "4 round or 6 rectangular tables",
                "40 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 1760,
            items: [
                "Canopy draping",
                "1 Chandelier",
                "4 round or 6 rectangular tables",
                "40 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    },

    "20x30": {
        guests: 60,

        essential: {
            price: 780,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "Installation"
            ]
        },

        deluxe: {
            price: 1740,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "6 round or 8 rectangular tables",
                "60 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 2460,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "6 round or 8 rectangular tables",
                "60 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    },

    "20x40": {
        guests: 80,

        essential: {
            price: 930,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "Installation"
            ]
        },

        deluxe: {
            price: 2290,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "8 round or 10 rectangular tables",
                "80 Patio chairs",
                "Choice of 2 centerpiece styles",
                "Tablecloths",
                "Diamonds or runners",
                "Installation"
            ]
        },

        premium: {
            price: 3170,
            items: [
                "Canopy draping",
                "2 Chandeliers",
                "8 round or 10 rectangular tables",
                "80 Chiavari chairs",
                "Tablecloths",
                "Diamonds or runners",
                "Choice of available centerpieces",
                "Champagne glasses",
                "Decorative plates",
                "Napkins",
                "Bows",
                "Installation"
            ]
        }
    }
};


// SELECT CANOPY BUTTONS

const canopy10x20 = document.querySelector("#tent-size-10x20");
const canopy10x30 = document.querySelector("#tent-size-10x30");
const canopy10x40 = document.querySelector("#tent-size-10x40");
const canopy20x20 = document.querySelector("#tent-size-20x20");
const canopy20x30 = document.querySelector("#tent-size-20x30");
const canopy20x40 = document.querySelector("#tent-size-20x40");


// SELECT PACKAGE PRICES

const essential = document.querySelector("#essential");
const deluxe = document.querySelector("#deluxe");
const premium = document.querySelector("#premium");


// SELECT GUEST COUNTS

const essentialGuests = document.querySelector("#essential-guests");
const deluxeGuests = document.querySelector("#deluxe-guests");
const premiumGuests = document.querySelector("#premium-guests");


// SELECT INCLUDED ITEMS

const essentialItems = document.querySelector("#essential-items");
const deluxeItems = document.querySelector("#deluxe-items");
const premiumItems = document.querySelector("#premium-items");


// SELECT CANOPY HEADINGS

const canopySizes = document.querySelectorAll(".canopy-size");


// FUNCTION TO UPDATE ALL THREE CARDS

function updatePackages(size) {

    const selectedPackage = canopyPackages[size];


    // UPDATE PRICES

    essential.textContent = `$${selectedPackage.essential.price}`;

    deluxe.textContent = `$${selectedPackage.deluxe.price}`;

    premium.textContent = `$${selectedPackage.premium.price}`;


    // UPDATE GUEST COUNTS

    essentialGuests.textContent = "Draping and lighting only";

    deluxeGuests.textContent = `Guest count: ${selectedPackage.guests}`;

    premiumGuests.textContent = `Guest count: ${selectedPackage.guests}`;


    // UPDATE CANOPY SIZE HEADINGS

    canopySizes.forEach((canopy) => {

        canopy.textContent = size;

    });


    // CLEAR PREVIOUS LIST ITEMS

    essentialItems.innerHTML = "";

    deluxeItems.innerHTML = "";

    premiumItems.innerHTML = "";


    // UPDATE ESSENTIAL LIST

    selectedPackage.essential.items.forEach((item) => {

        essentialItems.innerHTML += `<li>${item}</li>`;

    });


    // UPDATE DELUXE LIST

    selectedPackage.deluxe.items.forEach((item) => {

        deluxeItems.innerHTML += `<li>${item}</li>`;

    });


    // UPDATE PREMIUM LIST

    selectedPackage.premium.items.forEach((item) => {

        premiumItems.innerHTML += `<li>${item}</li>`;

    });

}


// BUTTON EVENT LISTENERS

if (canopy10x20 && canopy10x30 && canopy10x40 &&
    canopy20x20 && canopy20x30 && canopy20x40) {

    canopy10x20.addEventListener("click", () => {
        updatePackages("10x20");
    });

    canopy10x30.addEventListener("click", () => {
        updatePackages("10x30");
    });

    canopy10x40.addEventListener("click", () => {
        updatePackages("10x40");
    });

    canopy20x20.addEventListener("click", () => {
        updatePackages("20x20");
    });

    canopy20x30.addEventListener("click", () => {
        updatePackages("20x30");
    });

    canopy20x40.addEventListener("click", () => {
        updatePackages("20x40");
    });

    // Default package when the page loads
    updatePackages("10x20");
}
