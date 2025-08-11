import React from 'react';

export default function Signup() {

    function handleSubmit() {
        event.preventDefault();
        const formEl = event.currentTarget;
        const formData = new FormData(formEl);
        const email = formData.get("email");
        const diet = formData.getAll("include");  // we can use getAll to get all the values checked 
        formEl.reset();

        // to get all the data at once
        const data = object.formEntries(formData);
        // since the entries inside the data object only hold one values 
        // for the checkbox we can have more thant one data so we manyally have to get those and combine with the data we get here
        const checkboxData = formData.getAll("include");
        const finalData = {
            ...data,
            include: checkboxData
        }
    
    }

    {/* This is the signup form component that handles user registration simple than above one
        function SignUp(formData){
            const email = formData.get("email");
        }
    */}


    return (

        <section>
            <h1>This is the signup form</h1>
            {/* form action = "signup"    this i am using in the above form to make it easier which is  commentet out*/} 
            <form action="phpfile.php" onSubmit={handleSubmit} method='post'>
                <label> Email:
                    <input type="text" name="email" placeholder="nih@gmail.com" />
                </label>
                <br />

                <label htmlFor="password">Password : </label>
                <input type="password" id="password" name="password" />
                <br />


                 {/*when you want to write the description of something like the long text*/}
                <label htmlFor="textarea"> Description </label>
                <textarea name="textarea" id="textarea"></textarea>
                <br />

                 {/* always keep the labels inside the fieldset and Set flex-direction : column */}
                <fieldset>
                    <label>
                        <input type="radio" name="status"  value="unemployed" />
                        unemployed
                    </label>
                    <label>
                        <input type="radio" name='status' value="employed" />
                        employed
                    </label>
                </fieldset>
                {/* this code is to make a checkbox which is similar to radio butons but we can select multiple option st*/}
                <fieldset>
                    <label>
                        <input type="checkbox" name="include"  value="rice" />
                        rice
                    </label>
                    <label>
                        <input type="checkbox" name='include' value="dal" />
                        dal
                    </label>
                </fieldset> 

                {/* drop down */}

                <label htmlFor="favColor"> Select the Color</label>
                <select id="favColor" name="favColor" defaultValue="">
                    <option value="" disabled> -- Select a color -- </option>
                    <option value= "blue"> blue</option>
                    <option value= "red"> red</option>
                    <option value="green"> green</option>
                    <option value="yellow"> yellow</option>
                </select>
                <br />

                <button>    Button</button>
            </form>
        </section>


    )



}
