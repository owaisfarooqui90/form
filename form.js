const button = document.querySelector("button");

button.addEventListener("click", function (e) {
  e.preventDefault();

  let inputs = document.querySelectorAll("input, select, textarea");
  let valid = true;

  inputs.forEach(input => {
    if (input.value.trim() === "") {
      input.style.boxShadow = "0 0 8px red";
      valid = false;
    } else {
      input.style.boxShadow = "none";
    }
  });

  if (!valid) {
    alert("Please fill all fields properly");
  } else {
    alert("Form submitted successfully 🎉");
  }
});
;