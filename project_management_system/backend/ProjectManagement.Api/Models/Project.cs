namespace ProjectManagement.Api.Models
{
    public class Project
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string UserId { get; set; }
        public User User { get; set; }
        public List<TaskItem> Tasks { get; set; }
    }
}
