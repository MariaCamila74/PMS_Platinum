using PMS.Api.Data;
using PMS.Api.Repositories;

var builder = WebApplication.CreateBuilder(args);

// =========================
// Servicios
// =========================
builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:5173",
                "https://localhost:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


// =========================
// Base de datos
// =========================
builder.Services.AddSingleton<DapperContext>(sp =>
    new DapperContext(
        builder.Configuration.GetConnectionString("DefaultConnection")
        ?? "Server=.\\SQLEXPRESS;Database=PMS_Platinum;Integrated Security=True;TrustServerCertificate=True;Encrypt=False;"
    )
);


// =========================
// REPOSITORIOS
// =========================
builder.Services.AddScoped<IReservationRepository, ReservationRepository>();

builder.Services.AddScoped<IPropertyRepository, PropertyRepository>();

builder.Services.AddScoped<IRoomRepository, RoomRepository>();

builder.Services.AddScoped<IGuestRepository, GuestRepository>();

builder.Services.AddScoped<IUserRepository, UserRepository>();


// =========================
// Puerto backend
// =========================
builder.WebHost.UseUrls("http://localhost:5000");

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowFrontend");

app.UseAuthorization();

app.MapControllers();

app.Run();