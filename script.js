const person = document.getElementById('person')
const name = document.getElementById("name");
const age = document.getElementById("age");
const phone = document.getElementById("phone");
const email = document.getElementById("email");



const submit = document.getElementById("submit");

submit.addEventListener('click', function(e){
    e.preventDefault()
    const gender = document.querySelector("input[name='gender']:checked");
    if(!gender.value, !name.value, !age.value, !phone.value, !email.value, !person.value){
        console.log('emgty');
        
    } else{
   console.log(gender.value);
    console.log(name.value);
    console.log(age.value);
    console.log(phone.value);
    console.log(email.value);
    console.log(person.value);
    
    }
 
    


    
    
})
