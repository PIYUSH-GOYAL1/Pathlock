// var builder = WebApplication.CreateBuilder(args);
// var app = builder.Build();

// app.MapGet("/", () => "Hello World!");

// app.Run();


using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using TodoApi.Models;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});

// In-memory storage
var tasks = new List<TaskItem>();


var app = builder.Build();
app.UseCors();


app.MapGet("/api/tasks", () => Results.Ok(tasks));


app.MapPost("/api/tasks", (TaskItem input) =>
{
    var item = new TaskItem
    {
        Id = Guid.NewGuid(),
        Description = input.Description ?? string.Empty,
        IsCompleted = input.IsCompleted
    };
    tasks.Add(item);
    return Results.Created($"/api/tasks/{item.Id}", item);
});

app.MapPut("/api/tasks/{id}", (Guid id, TaskItem updated) =>
{
    var existing = tasks.FirstOrDefault(t => t.Id == id);
    if (existing == null) return Results.NotFound();


    existing.Description = updated.Description;
    existing.IsCompleted = updated.IsCompleted;
    return Results.NoContent();
});

app.MapDelete("/api/tasks/{id}", (Guid id) =>
{
    var existing = tasks.FirstOrDefault(t => t.Id == id);
    if (existing == null) return Results.NotFound();
    tasks.Remove(existing);
    return Results.NoContent();
});

app.Run();