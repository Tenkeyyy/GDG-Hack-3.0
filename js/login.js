const mailx = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const passwx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const emailEl = document.getElementById("userEmail");
const passwEl = document.querySelector("#userPass");
const submit = document.querySelector(".login main form .submitBtn");
const errornot = document.querySelectorAll(".login .error");
const registerSwitch = document.querySelector(".login main .joinus");
const username = document.querySelector(".login main form #username");
const birth = document.querySelector(".login main form #birthdate");
const text = document.querySelector(".login main h3");
const intext = text.innerHTML;
const exit = document.querySelector(".login .exitLogin");
const loginpage = document.querySelector(".login");
const mainpage = document.querySelector("section.main");
let textclick = false;
let emailValidation;
let passwValidation;

function testPass(s) {
  return passwx.test(s);
}
function testEmail(s) {
  return mailx.test(s);
}

registerSwitch.onclick = (e) => {
  username.classList.add("active");
  birth.classList.add("active");
  submit.value = "Sign In";
  text.innerHTML = "Already have account!";
  text.classList.add("logintext");
  textclick = true;
  e.target.classList.remove("active");
};

text.onclick = (e) => {
  if (textclick == true) {
    e.target.innerHTML = intext;
    console.log(intext);
    e.target.classList.remove("logintext");
    username.classList.remove("active");
    birth.classList.remove("active");
    submit.value = "Login";
    registerSwitch.classList.add("active");
  }
};

passwEl.addEventListener("input", (e) => {
  const isValid = testPass(e.target.value);
  console.log(isValid ? "Valid" : "Invalid");
  passwValidation = isValid ? true : false;
});
emailEl.addEventListener("input", (e) => {
  const isValid = testEmail(e.target.value);
  console.log(isValid ? "Valid" : "Invalid");
  emailValidation = isValid ? true : false;
});

submit.addEventListener("click", (e) => {
  console.log(emailValidation);
  e.preventDefault();
  if (
    (emailValidation && passwValidation && !textclick) ||
    (emailValidation &&
      passwValidation &&
      username.value.length > 0 &&
      birth.value.length == 10 &&
      textclick)
  ) {
    username.style.backgroundColor = "lightgrey";
    birth.style.backgroundColor = "lightgrey";
    errornot.forEach((el) => {
      el.classList.remove("activeerr");
    });
  } else if (username.value.length == 0 && textclick) {
    username.style.backgroundColor = "red";
    birth.style.backgroundColor = "lightgrey";
    errornot.forEach((el) => {
      el.classList.remove("activeerr");
    });
  } else if (birth.value.length !== 10 && textclick) {
    birth.style.backgroundColor = "red";
    username.style.backgroundColor = "lightgrey";
    errornot.forEach((el) => {
      el.classList.remove("activeerr");
    });
  } else if (!emailValidation) {
    username.style.backgroundColor = "lightgrey";
    birth.style.backgroundColor = "lightgrey";
    errornot.forEach((el) => {
      if (el.classList.contains("mail")) {
        el.classList.add("activeerr");
      } else {
        el.classList.remove("activeerr");
      }
    });
  } else if (!passwValidation) {
    username.style.backgroundColor = "lightgrey";
    birth.style.backgroundColor = "lightgrey";
    errornot.forEach((el) => {
      if (el.classList.contains("pass")) {
        el.classList.add("activeerr");
      } else {
        el.classList.remove("activeerr");
      }
    });
  }
});

exit.onclick = () => {
  console.log("hello");
  loginpage.classList.remove("active");
  mainpage.classList.add("active");
};
