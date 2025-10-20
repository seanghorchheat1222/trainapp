// a bridge between your frontend UI and your backend API;
const url = "http://localhost:5110/api/Passenger";
const apikey = "5e7eusfjfsjyeer7skdnvnks8smsh";

export async function GetPassenger(searchTerm = "")
{
  const respone = await fetch(`${url}?search=${encodeURIComponent(searchTerm)}`,
  {
    headers:{
      'Content-Type': 'application/json',
      'X-Api-Key': `${apikey}`
    }
  });
  const data = await respone.json();
  console.log(data);
  return data;
}

export async function SetPassenger(passenger)
{
 const respone = await fetch(url, 
  {method: "POST",  // tell backend sent POST request
   headers: {"Content-Type": "application/json",     'X-Api-Key': `${apikey}`},  // tell back end please convert javascript object to json string
   body: JSON.stringify(passenger),  // opertation convert javascript object to json string
});
 
 const data = await respone.json();
 console.log(`Passenger add: ${data}`);
 return data;
}

export async function UpdatePassenger(passenger)
{
 const respone = await fetch(`${url}/${passenger.passengerID}`,
 {
  method: "PUT",
  headers: {"Content-Type": "application/json", 'X-Api-Key': `${apikey}`},
  body: JSON.stringify(passenger),
 }
)
 const data = await respone.json();
 console.log(data);
}

export async function DeletePassenger(passengerID){
 const respone = await fetch(`${url}/${passengerID}`, {
  method: "DELETE", headers: {"Content-Type": "application/json", 'X-Api-Key': `${apikey}`}
 })
 respone.json();
}

