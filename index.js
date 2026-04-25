/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [X] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
 document.addEventListener("DOMContentLoaded", () => {

    const themeButton = document.getElementById("theme-button");

    // Safety check
    if (!themeButton) {
        console.error("Theme button not found in DOM.");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Toggle function
    const toggleDarkMode = () => {
        document.body.classList.toggle("dark-mode");

        // Save preference
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    };

    // Register click event
    themeButton.addEventListener("click", toggleDarkMode);

});


/*** Form Handling ***
  
  Purpose:
  - When the user submits the RSVP form, the name and state they 
    entered should be added to the list of participants.

  When To Modify:
  - [X] Project 6 (REQUIRED FEATURE)
  - [ ] Project 6 (STRETCH FEATURE) 
  - [X] Project 7 (REQUIRED FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: Add your query for the submit RSVP button here

  const submitButton = document.getElementById("rsvp-button");

    // Step 2: Write your code to manipulate the DOM here
  const addParticipant = (event, person) => {

    // Create a new <p> element
    const newParticipant = document.createElement("p");

    // Set the text content
    newParticipant.textContent = "🎟️" + person.name + " is joining to play " + person.game + "!";

    // Find the participants div
    const participantsList = document.querySelector(".participants");

    // Add the new participant
    participantsList.appendChild(newParticipant);

};
// Step 3: Add a click event listener to the submit RSVP button here

/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [X] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {
  event.preventDefault();

  let containsErrors = false;
  const rsvpInputs = form.querySelectorAll("input");

  let person = {
    name: rsvpInputs[0].value,
    email: rsvpInputs[1].value,
    game: rsvpInputs[2].value
  }

  rsvpInputs.forEach((input) => {
    const value = input.value.trim();

    if (value.length < 2) {
      containsErrors = true;
      input.classList.add("error");
    } else {
      input.classList.remove("error");
    }
  });

  if (!containsErrors) {
    addParticipant(event,person);

    toggleModal(person);

    rsvpInputs.forEach(input => input.value = "");
  }
};

const form = document.getElementById("rsvp-form");

form.addEventListener("submit", validateForm);

/*** Scroll Animations ***
  
  Purpose:
  - Use this starter code to add scroll animations to your website.

  When To Modify:
  - [ ] Project 8 (REQUIRED FEATURE)
  - [ ] Any time after
***/

// Step 1: Select all elements with the class 'revealable'.
let revealableContainers = document.querySelectorAll(".revealable");

// Step 2: Write function to reveal elements when they are in view.
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        // Get current height of container and window
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = revealableContainers[i].getBoundingClientRect().top;
        let revealDistance = 200;

        // If the container is within range, add the 'active' class to reveal
        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add("active");
        }
        // If the container is not within range, hide it by removing the 'active' class
        else { 
            current.classList.remove("active");
        }
    }
}

// Step 3: Whenever the user scrolls, check if any containers should be revealed
window.addEventListener("scroll", reveal);

reveal();
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/
/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [X] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal"); // TODO
    let modalContent = document.getElementById("modal-text");
    
    // TODO: Update modal display to flex
    modal.style.display = "flex";

    // TODO: Update modal text to personalized message
    modalContent.textContent = "Thanks for RSVPing, " + person.name + "! We can't wait to see you at the event!";

    // Set modal timeout to 5 seconds
    let intervalId = setInterval(animateImage, 500);
    setTimeout(() => {
      modal.style.display = "none";
      clearInterval(intervalId);
    }, 5000);
}


// TODO: animation variables and animateImage() function
let rotateFactor = 0;

const modalImage = document.getElementById("modal-image");

const animateImage = () => {
  // Toggle rotation value
  if (rotateFactor === 0) {
    rotateFactor = -10;
  } else {
    rotateFactor = 0;
  }

  // Apply rotation to the image
  modalImage.style.transform = `rotate(${rotateFactor}deg)`;
};