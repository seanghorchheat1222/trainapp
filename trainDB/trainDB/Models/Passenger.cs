namespace trainDB.Models
{
    public class Passenger // table name
    {

        public int PassengerID { get; set; }

        public required string FirstName { get; set; }

        public required string LastName { get; set; }

        public required string Email { get; set; }

        public required string Phone { get; set; }

        public required string Password { get; set; }
 
    }
}
