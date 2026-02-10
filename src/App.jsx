import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function Register () {
  // let submit = "submit";
  let isvalid1 = true;
  let isvalid2 = true;
  let isvalid3 = true;
  let isvalid4 = true;
  let isvalid5 = true;
  let isvalid6 = true;
 

  const [users, setUsers] = useState([]);
  const [editindex, seteditindex] = useState(null);
  

  useEffect (() => {
    const data = JSON.parse(localStorage.getItem("users"));
    if(data) setUsers(data);
  }, [])
  // const [entries, setEntries] = useState([]);

  const [name, setname] = useState("");
  const [nameError, setnameError] = useState("");
  let namev = "";

  const [email, setemail] = useState("");
  const [emailError, setemailError] = useState("");
  let emailv = "";

  const [password, setpassword] = useState("");
  const [passwordError, setpasswordError] = useState("");
  let passwordv ="";

  const [confirmpassword, setconfirmpassword] = useState("");
  const [confirmpasswordError, setconfirmpasswordError] = useState("");
  let confirmpasswordv ="";

  const [phonenumber, setphonenumber] = useState(" ");
  const [phonenumberError, setphonenumberError] = useState("");
  let phonenumberv = "";

  const [selectgender, setselectgender] = useState(" ");
  const [genderError, setgenderError] = useState(" ");
  let genderv = " ";

  const [address, setaddress] = useState("");
  let addressv = " ";

   function handleChangename(e){
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    namev = e.target.value;
    setname(namev);
    validatename(namev);
  }

  function handleChangeemail(e) {
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    emailv = e.target.value;
    setemail(emailv);
    validateemail(emailv);
  }

  function handleChangepassword(e){
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    passwordv = e.target.value;
    setpassword(passwordv);
    validatepassword(passwordv);
  }
  
  function handleChangeconfirmpassword(e){
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    confirmpasswordv = e.target.value;
    setconfirmpassword(confirmpasswordv);
    validateconfirmpassword(confirmpasswordv);
  }

  function handleChangephonenumber(e){
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    phonenumberv = e.target.value;
    setphonenumber(phonenumberv);
    validatephonenumber(phonenumberv);
  }

  function handleChangegender (e){
    genderv = e.target.value;
    setselectgender(genderv);
    validategender(genderv);
  }

  function handleChangeAddress(e) {
    if (e.target.value.startsWith(' ')) {
      e.target.value = e.target.value.replace(/^\s+/, '');
    }
    addressv = e.target.value;
    setaddress(addressv);
  }

  function validateemail(emailv){
    if(emailv === ""){
      setemailError("Email is required");
      isvalid2 = false;
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailv)){
      setemailError("Valid Email Properly");
      isvalid2 = false;
    }
    else{
      setemailError("");
      isvalid2 = true;
    }
  }

  function validatename(namev) {
    if(namev === ""){
      setnameError ("name is required");
      isvalid1 = false;
    }
    else if(!/^[A-Za-z]+([' -]?[A-Za-z]+)*$/.test(namev)){
      setnameError("enter your name properly");  
      isvalid1 = false;
    }
    else if(namev.length < 4){
      setnameError("Your Name must contain 4 letters");
      isvalid1 = false;
    }
    else{
      setnameError("");
      isvalid1 = true;
    }
  }

  function validatepassword(passwordv){
    if(passwordv === " "){
      setpasswordError("Password is required");
    }
    else {
      let text = "Password contains\n";
      if (passwordv.length < 8){
        text += "Must be at least 8 Characters\n";
        isvalid3 = false;
      }
       if (!/[A-Z]/.test(passwordv)){
            text += "Must contain an uppercase letter\n";
            isvalid3 = false;
        }
        if (!/[a-z]/.test(passwordv)){
            text += "Must contain a lowercase letter.\n";
            isvalid3 = false;
        }
        if (!/[0-9]/.test(passwordv)){
            text += "Must contain a number.\n";
            isvalid3= false;
        }
        if (!/[!@#$%^&*()]/.test(passwordv)){
            text += "Must contain a special character.\n";
            isvalid3 = false;
        }
        if (text !== "Password contains\n"){
            setpasswordError(text);
        }
        else {
            setpasswordError(" ");
            isvalid3 = true;
        }
    }
  }

  function validateconfirmpassword( confirmpasswordv){
      if (confirmpasswordv == ""){
        setconfirmpasswordError("Confirm Password required");
        isvalid4 = false;
      }
      else if(confirmpasswordv!= password){
        setconfirmpasswordError("does not match confirm-password");
        isvalid4 = false;
      }
      else{
        setconfirmpasswordError("");
        isvalid4 = true;
      }
  }

  function validatephonenumber(phonenumberv){
   
    if (phonenumberv == ""){
      setphonenumberError("Phone number is required");
      isvalid5 = false;
    }
    else if(!/^[1-9][0-9]{9}$/.test(phonenumberv)){
      setphonenumberError("Invalid Phone number");
      isvalid5 = false;
    }
    else{
      setphonenumberError("");
      isvalid5 = true;
    }
  }

  function validategender(genderv){
    if(genderv == " "){
      setgenderError("Gender is required");
      isvalid6 = false;
    }
    else{
      setgenderError("");
      isvalid6 = true;
    }
  }

  const handleSubmit = (event) =>{
    event.preventDefault();
    let isvalid = false;
   
    validatename(name);
    validateemail(email);
    validatepassword(password);
    validateconfirmpassword(confirmpassword);
    validatephonenumber(phonenumber);
    validategender(selectgender);
    if(isvalid1 && isvalid2 && isvalid3 && isvalid4 && isvalid5 && isvalid6){
      isvalid = true;
    }
    if(isvalid){
      let updatedusers;
      if(editindex === null){
        const newuser = {name, email, password, phonenumber, selectgender, address};
        updatedusers = [...users, newuser];

        setUsers(updatedusers);
        localStorage.setItem("users", JSON.stringify(updatedusers));

        alert(`Form submitted successfully`);
        resetinputs();
      }
      else {
        updatedusers = users.map((user, index) =>
        index === editindex ? {name, email, password, phonenumber, selectgender, address} : user);

        setUsers(updatedusers);
        localStorage.setItem("users", JSON.stringify(updatedusers));

        alert(`Form submitted successfully`);
        resetinputs();
        seteditindex(null);
      }
      return true;
    }
    else{
      return false;
    }
  }


  function resetinputs() {
    setname("");
    setemail("");
    setpassword("");
    setconfirmpassword("");
    setselectgender("");
    setphonenumber("");
    setaddress("");
  }
  function handleReset (){
    setnameError("");
    setemailError("");
    setpasswordError("");
    setconfirmpasswordError("");
    setgenderError("");
    setphonenumberError("");
  }

  const deleteData = (deleteindex) => {
    const updatedusers = users.filter(
      (user, index) => index !== deleteindex);
      setUsers(updatedusers);
      localStorage.setItem("users",JSON.stringify(updatedusers));
  }

  const editData = (index) => {
    setname(users[index].name);
    setpassword(users[index].password);
    setemail(users[index].email);
    setconfirmpassword(users[index].password);
    setphonenumber(users[index].phonenumber);
    setselectgender(users[index].selectgender);
    setaddress(users[index].address);
    seteditindex(index);
    handleSubmit();
  }

  return(
    <div className='body'>
      <div className='inner'>
        <h1>Registration Form</h1>
        <form onSubmit={handleSubmit} onReset={handleReset}>
          <div>
            <label className="required">Name:</label>
            <input type="text" name="name" value={name} onChange={handleChangename} maxLength={25}/>
            <p className='error-message'>{nameError}</p>
          </div>
          <div>
            <label className='required'>Email:</label>
            <input type="text" name="name" value={email} onChange={handleChangeemail}/>
            <p className='error-message'>{emailError}</p>
          </div>
          <div>
            <label className='required'>Password:</label>
            <input type="password" name="password" value={password} onChange={handleChangepassword}/>
            <pre className='error-message'>{passwordError}</pre>
          </div>
          <div>
            <label className='required'>ConfirmPassword</label>
            <input type="password" name="password" value={confirmpassword} onChange={handleChangeconfirmpassword}/>
            <p className='error-message'>{confirmpasswordError}</p>
          </div>
          <div>
            <label className='required'>Phonenumber</label>
            <input type="tel" name="phonenumber" value={phonenumber} onChange={handleChangephonenumber} maxLength={10}/>
            <p className='error-message'>{phonenumberError}</p>
          </div>
          <div>
            <label className='required'>Gender:</label>
            <label>
              <input 
                type = "radio"
                name = "gender"
                value = "male"
                checked = {selectgender === 'male'}
                onChange={handleChangegender}
                />Male
            </label>
            
            <label>
              <input 
                type = "radio"
                name = "gender"
                value = "female"
                checked = {selectgender === 'female'}
                onChange={handleChangegender}
                />Female
            </label>
            
            <label>
              <input 
                type = "radio"
                name = "gender"
                value = "other"
                checked = {selectgender === 'other'}
                onChange={handleChangegender}
                />Other
            </label>
            <p className='error-message'>{genderError}</p>
          </div>
          <div>
            <label>Address:</label>
            <textarea
              value = {address}
              onChange={handleChangeAddress}
            />
          </div>
          <div>
            { editindex === null  ? 
            (<button type='submit' className='update'>submit</button>) :
            (<button type='submit' className='update'>update</button>)
            }
            <input type="reset" value = 'Reset'/>
          </div>
        </form>
        <h2>Stored Login Data</h2>
      <table style={{width :"100%"}} border='1' cellPadding="8">
        <thead>
          <tr>
            <th style={{width:"10%"}}>Name</th>
            <th style={{width:"15%"}}>Email</th>
            <th style={{width:"10%"}}>Password</th>
            <th style={{width:"10%"}}>Phonenumber</th>
            <th style={{width:"5%"}}>Gender</th>
            <th style={{width:"30%"}}>Address</th>
            <th style={{width:"20%"}}>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="7">No Users Found</td>
            </tr>
          ): (
            users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.phonenumber}</td>
                <td>{user.selectgender}</td>
                <td>{user.address}</td>
                <td>
                  <button className='update' onClick={() => editData(index)}>Edit</button>
                  <button className='update'onClick={() => deleteData(index)}>Delete</button>
                </td>
            </tr>
          ))
             
          )}
          
        </tbody>
      </table>
      </div>
      

     
      {/* <table style="width:100%">
        
        <tbody ></tbody>
      </table> */}
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Register /> 
    </div>
    </>
  )
}

export default App
