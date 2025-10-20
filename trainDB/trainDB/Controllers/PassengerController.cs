using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using trainDB.Models;

namespace trainDB.Controllers
{
    [ApiController]
    [Route("api/[controller]")]

    public class PassengerController : ControllerBase
    {
        private readonly TrainContext _context;


        public PassengerController(TrainContext context)
        {
            _context = context;
        }


        [HttpGet] // route
        public async Task<IActionResult> Get([FromQuery]string? search)
        {
            IQueryable<Passenger> query = _context.Passengers;    // get record from table

            if (!string.IsNullOrWhiteSpace(search))
            {
                search = search.Trim().ToLower();

                query = query.Where(p => (p.FirstName != null && p.FirstName.ToLower().Contains(search))
                
                );
                
                
            }

            var passengers = await query.ToListAsync();
            return Ok(passengers); // return object convert to json sent back to frontend 
        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] Passenger passenger) 
        {
            await _context.Passengers.AddAsync(passenger); // to record to table Passengers
            await _context.SaveChangesAsync(); // commit table
            return Ok(passenger); 
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] Passenger passenger) // [fromBody] reads json and created a Passenger object 
        {
            if(id != passenger.PassengerID)
            {
                return BadRequest("PassengerID mismatch!");
            }

            var existingPassenger = await _context.Passengers.FindAsync(id);
            if (existingPassenger == null)
            {
                return NotFound("Passenger not found");
            }

            // update field
            existingPassenger.FirstName = passenger.FirstName;
            existingPassenger.LastName = passenger.LastName;
            existingPassenger.Email = passenger.Email;
            existingPassenger.Phone = passenger.Phone;
            existingPassenger.Password = passenger.Password;

            await _context.SaveChangesAsync();
            return Ok(existingPassenger);

        }

        [HttpDelete("{id}")]
        
        public async Task<IActionResult> Delete(int id) 
        {
            var existingPassenger = await _context.Passengers.FindAsync(id);
            if(existingPassenger == null)
            {
                return NotFound("Passenger not found!");
            }

            _context.Passengers.Remove(existingPassenger);
            await _context.SaveChangesAsync();
            return Ok();
        }
        
    }
}
