const person = document.getElementById('person')
const name = document.getElementById("name");
const age = document.getElementById("age");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const employeeGrid = document.getElementById("employeeGrid");


const submit = document.getElementById("submit");

submit.addEventListener('click', function(e){
    e.preventDefault()
   
    const gender = document.querySelector("input[name='gender']:checked");
    if(!gender || 
       !name.value ||
       !age.value ||
       !phone.value ||
       !email.value ||
       !person.value){
          alert("Please fill all fields");
        return;
        
    } else{
        const employee =( {name: name.value,
                        gender: gender.value,
                        age: age.value,
                        phone: phone.value,
                        email: email.value,
                        person: person.files[0]});
        
        
        

        const card = document.createElement("div");

    card.className = `
        bg-white
        rounded-2xl
        shadow-md
        hover:shadow-xl
        transition-all
        duration-300
        border
        border-gray-100
        overflow-hidden
        hover:-translate-y-1
    `;

    const image = document.createElement("img");

    image.src = URL.createObjectURL(employee.person);
    image.alt = employee.name;

    image.className = `
        w-24
        h-24
        rounded-full
        object-cover
        border-4
        border-blue-100
        mx-auto
        mt-6
    `;

    const content = document.createElement("div");

    content.className = "p-5 text-center";

    content.innerHTML = `
        <h3 class="text-xl font-bold text-gray-800 mb-2">
            ${employee.name}
        </h3>

        <span class="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-xs font-semibold mb-4">
            ${employee.gender}
        </span>

        <div class="text-left space-y-3 border-t pt-4">

            <p class="text-sm text-gray-600">
                <span class="font-semibold text-gray-800">Age:</span>
                ${employee.age}
            </p>

            <p class="text-sm text-gray-600 break-all">
                <span class="font-semibold text-gray-800">Email:</span>
                ${employee.email}
            </p>

            <p class="text-sm text-gray-600">
                <span class="font-semibold text-gray-800">Phone:</span>
                ${employee.phone}
            </p>

        </div>
    `;

    card.append(image, content);

   employeeGrid.appendChild(card); 
    
    }
 
    


    
    
})
