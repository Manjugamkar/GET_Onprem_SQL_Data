using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using ZayoFieldChangeAPI.Models;


var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "FieldChange API", Version = "v1" });
});

// ✅ Register your DbContext (replace FieldChangeContext with your actual one)
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// ✅ Add CORS policy for SPFx
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSPFx", policy =>
    {
        policy.WithOrigins(                          
            "https://powerede.sharepoint.com", "https://localhost:4321", "https://gamkar144.sharepoint.com", "https://exultpoc.sharepoint.com"   // Replace with actual tenant
        )
        .AllowAnyHeader()
        .AllowAnyMethod();
        
    });
});

// ✅ Add Controllers and Swagger



var app = builder.Build();

// ✅ Enable CORS before other middlewares


app.UseHttpsRedirection();

app.UseCors("AllowSPFx");
app.UseAuthorization();
app.MapControllers();

// ✅ Swagger for testing
app.UseSwagger();
app.UseSwaggerUI();

app.Run();
