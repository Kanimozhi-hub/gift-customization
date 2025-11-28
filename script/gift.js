
//register popup page:
//Nested popup:
 // Show main popup
 function openMainPopup() {
    document.getElementById("mainPopup").style.display = "block";
  }
  
  // Hide main popup
  function closeMainPopup() {
    document.getElementById("mainPopup").style.display = "none";
  }
  
  // Show nested popup
  function openNestedPopup() {
    document.getElementById("nestedPopup").style.display = "block";
  }
  
  // Hide nested popup
  function closeNestedPopup() {
    document.getElementById("nestedPopup").style.display = "none";
  }
  
  // Close popups if clicked outside
  window.onclick = function(event) {
    let main = document.getElementById("mainPopup");
    let nested = document.getElementById("nestedPopup");
    if (event.target == main) main.style.display = "none";
    if (event.target == nested) nested.style.display = "none";
  }
  
  
  //autofill mail and password when click input field:
  function fillEmail() {
    document.getElementById("email").value = "amjaann@gmail.com";
  }
  
  function fillPassword() {
    document.getElementById("password").value = "mypassword123";
  }



  //autofill searchbox:
  const input = document.getElementById("searchInput");

  // default text to auto-fill
  const defaultText = "Personalization gifts";

  input.addEventListener("focus", () => {
      if (input.value === "") {
          input.value = defaultText;   // auto fill on click
      }
  });



  
  function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
  }
  
  // Close the dropdown if the user clicks outside of it
  window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
      var dropdowns = document.getElementsByClassName("dropdown-content");
      var i;
      for (i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    }
  }


  //single popup bell:
  document.addEventListener('DOMContentLoaded', function() {
    const openPopupBtn = document.getElementById('openPopupBtns');
    const closePopupBtn = document.getElementById('closePopupBtns');
    const popupOverlay = document.getElementById('popupOverlayinfo');
  
    // Open the popup
    openPopupBtn.addEventListener('click', function() {
      popupOverlay.style.display = 'flex'; // Use flex to center content
    });
  
    // Close the popup when 'x' is clicked
    closePopupBtn.addEventListener('click', function() {
      popupOverlay.style.display = 'none';
    });
  
    // Close the popup when clicking outside the content
    popupOverlay.addEventListener('click', function(event) {
      if (event.target === popupOverlay) {
        popupOverlay.style.display = 'none';
      }
    });
  });



 //personal information:
// Autofill data
const autofillData = {
  fname: "Amjath",
  lname: "Althaf",
  femail: "amjaan@gmail.com",
  fphone: "787980688",
  gender: "Male"
};

// Add click event listeners for each field
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("click", function() {
    const id = this.id;
    if (autofillData[id]) {
      this.value = autofillData[id];
    }
  });
});



//password:
function fillOldPassword() {
  document.getElementById("oldpassword").value = "mypassword123";
}
function fillNewPassword() {
  document.getElementById("npassword").value = "newpassword123";
}
function fillConfirmPassword() {
  document.getElementById("cpassword").value = "newpassword123";
}



//password:
function fillOldPassword() {
  document.getElementById("oldpassword").value = "mypassword123";
}
function fillNewPassword() {
  document.getElementById("npassword").value = "newpassword123";
}
function fillConfirmPassword() {
  document.getElementById("cpassword").value = "newpassword123";
}



//checkout:
// Predefined autofill data
const autofillDatas = {
  firstname: "Amjath",
  lastname: "Althaf",
  country: "India",
  address: "3/277 long street Ravanasamudram, Tirunelveli 627424",
  city: "Tirunelveli",
  state: "Tamilnadu",
  zipcode: "627424",
  email: "amjaan@gmail.com",
  phone: "787980688"
};

// Assign event listeners to each field
for (let key in autofillDatas) {
  document.getElementById(key).addEventListener("click", () => {
      document.getElementById(key).value = autofillDatas[key];
  });
}



