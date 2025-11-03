const signUp= document.getElementsByClassName("button1")[0];
const Name = document.getElementById("inpt1");
const email = document.getElementById("inpt2");
const password = document.getElementById("inpt3");


signUp.addEventListener('click', () => {
    const data = {
         userName: Name.value,
         userEmail: email.value,
         userPassword: password.value
    };
    
    fetch("http://localhost:5000/signup", {
           method: "POST",
           headers: {
               "Content-Type": "application/json"
           },
           body: JSON.stringify(data)
       })
       .then(res => res.json())
       .then(result => {
           console.log(result);
           alert("User Registered Successfully");
       })
       .catch(err => console.log(err));
});


