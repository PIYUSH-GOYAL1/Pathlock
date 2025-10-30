using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProjectManagement.Api.Data;
using ProjectManagement.Api.Models;

namespace ProjectManagement.Api.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TasksController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("{projectId}")]
        public async Task<IActionResult> AddTask(int projectId, string title)
        {
            var task = new TaskItem { ProjectId = projectId, Title = title };
            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();

            return Ok(task);
        }
    }
}
