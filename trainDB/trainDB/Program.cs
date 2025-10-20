using Microsoft.EntityFrameworkCore;
using trainDB.Authentication;
using trainDB.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<TrainContext>(options =>
{
    options.UseSqlServer("Server=DESKTOP-Q4QD6Q2\\SQLEXPRESS02;Database=TrainDB;Trusted_Connection=True;TrustServerCertificate=True;");
});

builder.Services.AddCors(options => 
{
    options.AddPolicy("AllowAll", policy => policy
    .AllowAnyOrigin() // allow any domain (host)
    .AllowAnyHeader() // allow any request headers
    .AllowAnyMethod()); // allow any http method (GET, POST, etc,)
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");

app.UseHttpsRedirection();

app.UseMiddleware<ApiKeyAuthMiddleware>();

app.UseAuthorization();

app.MapControllers();

app.Run();
