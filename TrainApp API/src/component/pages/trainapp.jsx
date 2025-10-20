import { useEffect, useState } from 'react';
import searchicon from '../../../src/assets/images/searchicon.png'
import styles from './trainapp.module.css';
import { DeletePassenger, GetPassenger, SetPassenger, UpdatePassenger } from '../../services/passengerService';


const Trainapp = () => {
const [isAdd, setIsAdd] = useState(true);  
const [isUpdate, setIsUpdate] = useState(false);
const [searchTerm, setSearchTerm] = useState("");
const [passengers, setIsPassengers] = useState([]);
const [passenger, setIsPassenger] = useState({firstName: "", lastName: "", email: "", phone: "", password: ""});
const handleinput = (e) =>{ const {name, value} = e.target; setIsPassenger({...passenger, [name]: value})};

function clearform(){
  passenger.firstName = '';
  passenger.lastName = '';
  passenger.email = '';
  passenger.phone = '';
  passenger.password = '';
}

useEffect(()=> { 
  GET(); // get passenger
}, []);

useEffect(() => {
  const delayDebounce = setTimeout(() => {
    GET(searchTerm.trim());  // call backend
  }, 300); // wait 0.3s after stop typing

  return () => clearTimeout (delayDebounce);  // clear time out if input change 
},[searchTerm]);

async function GET(term = "")
{
  const data = await GetPassenger(term);
  const sortdata = data.sort((b, a) => a.passengerID - b.passengerID);
  setIsPassengers(sortdata);
}

async function POST(e)
{
  e.preventDefault();
   
  if(passenger.firstName == '' || passenger == null){
    alert("Input Is Missing!");
  }else{
  const data = await SetPassenger(passenger);
  console.log(data);
  
  clearform();
  GET();
  }
}

async function EDIT(selectId){
  const passengers = await GetPassenger();
  const selectedPassenger = passengers.find(p => p.passengerID === selectId);
  
    if(selectedPassenger){
     setIsPassenger(selectedPassenger);
     setIsAdd(false);
     setIsUpdate(true);
    }else{
      console.log("Passenger Not Found!");
    }
}

async function UPDATE(){
 const updatePassenger = await UpdatePassenger(passenger);
 if(updatePassenger){
  GET();
  setIsAdd(true);
  setIsUpdate(false);
 }
}

async function DELETE(passenger){
 if(window.confirm("Are you sure?")){
 await DeletePassenger(passenger);
 GET();
 }
}


  return(
 <>
  <div className={`container ${styles.formbgouter}`}>
    <div className={styles.formbginter}>
   <div>
      <h1>TrainApp</h1>
    </div>
    <form>
      <div className='row'>
          <div className={`col-lg-6 col-md-6 col-12 ${styles.inputfield}`}>
          <label>FirstName</label><br></br>
          <input name='firstName' value={passenger.firstName} onChange={handleinput} className='col-12'></input>
        </div>

          <div className={`col-lg-6 col-md-6 col-12 ${styles.inputfield}`}>
          <label>LastName</label><br></br>
          <input name='lastName' value={passenger.lastName} onChange={handleinput}  className='col-12'></input>
        </div>

          <div className={`col-lg-6 col-md-6 col-12 ${styles.inputfield}`}>
          <label>Email</label><br></br>
          <input name='email'  value={passenger.email} onChange={handleinput}  className='col-12'></input>
        </div>

            <div className={`col-lg-6 col-md-6 col-12 ${styles.inputfield}`}>
          <label>Phone</label><br></br>
          <input name='phone' value={passenger.phone} onChange={handleinput}  className='col-12'></input>
        </div>

            <div className={`col-12 ${styles.inputfield}`}>
          <label>Password</label>
          <input name='password' value={passenger.password} onChange={handleinput}  className='col-12'></input>
        </div>
        
        <div >

   <div className={`${styles.btnAdd} ${isAdd ? styles.active : ''} col-12 d-flex justify-content-end`}>
          <button onClick={POST}>ADD</button>
        </div>
      
      <div className={`${styles.formgroupbutton} ${isUpdate ? styles.active : ''}`} >
        <div className={`${styles.btnCancel}`} onClick={clearform}>
          <button>CANCLE</button>
        </div>

       <div className={`${styles.btnUpdate}`} onClick={UPDATE}>
          <button>UPDATE</button>
        </div>
        </div>
    
        </div>
     
      </div>
    </form>
    </div>
  </div>

  <div className={`container ${styles.txtsearchouter}`}>
    <div className={`${styles.txtsearchinter}`}>
      <div className={`${styles.txtSearch}`}>
        <div className={`${styles.searchicon}`}>
        <img src={searchicon}></img>
        </div>
        <div className='col-12 d-flex justify-content-end'>
          <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder='Search...' className='col-12'></input>
        </div>
        <div className='d-flex col-12 justify-content-end'>
        <button  onClick={() => GET(searchTerm.trim())}  className={styles.btnSearch}>SEARCH</button>
        </div>
      </div>
    </div>
  </div>

  <div className={`${styles.tableouter} container`}>
    <div className={`${styles.tableinter} table-responsive`}>
      <table>
        <thead>
          <tr>
         <th>ID</th>
         <th>FirstName</th>
         <th>LastName</th>
         <th>Email</th>
         <th>Phone</th>
         <th>Password</th>
         <th>Action</th>
          </tr>
        </thead>
        <tbody>
        {passengers.map((p, index) => (
          <tr key={index}>
          <td>{p.passengerID}</td>
          <td>{p.firstName}</td>
          <td>{p.lastName}</td>
          <td>{p.email}</td>
          <td>{p.phone}</td>
          <td>{p.password}</td>
          <td>
            <div className={styles.tbodygroupbutton}>
           <div className={styles.btnEdit}  onClick={() => EDIT(p.passengerID)}>
           <button>
                  EDIT
            </button>
            </div>
            <div className={styles.btnDelete} onClick={()=> DELETE(p.passengerID)}>
              <button>
                      DELETE
              </button>
            </div>
            </div>
           </td>
          </tr>
        ))}
        </tbody>
      </table>
    </div>
  </div>
 </>
  )
}

export default Trainapp;