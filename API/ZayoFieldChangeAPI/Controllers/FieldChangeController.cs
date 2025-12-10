using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZayoFieldChangeAPI.Models;


namespace ZayoFieldFinderAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FieldChangeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public FieldChangeController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/FieldChange/search
        [HttpGet("search")]     
        public async Task<IActionResult> Search(
    [FromQuery] string? tableName = "Account_Contact_Role__c",  // 👈 New parameter
    [FromQuery] DateOnly? startDate = null,
    [FromQuery] DateOnly? endDate = null,
    [FromQuery] bool? mostRecentOnly = false,
    [FromQuery] string? dateFormat = null,
    [FromQuery] string? ids = null)
        {
            if (string.IsNullOrWhiteSpace(tableName))
                return BadRequest("Table name is required.");

            // ✅ Only allow known table(s) to prevent SQL injection
            if (!string.Equals(tableName, "Account_Contact_Role__c", StringComparison.OrdinalIgnoreCase))
                return BadRequest("Invalid table name.");

            // ✅ Query from your specific DbSet
            IQueryable<Account_Contact_Role__c> query = _context.Account_Contact_Role__c.AsQueryable();

            // ✅ Exact match for StartDate
            if (startDate.HasValue)
                query = query.Where(fc => fc.StartDate == startDate.Value);

            // ✅ Exact match for EndDate
            if (endDate.HasValue)
                query = query.Where(fc => fc.EndDate == endDate.Value);

            // ✅ Filter by "Most Recent"
            if (mostRecentOnly == true)
                query = query.Where(fc => fc.IsMostRecent == true);

            // ✅ Filter by DateFormat (exact match)
            if (!string.IsNullOrWhiteSpace(dateFormat))
                query = query.Where(fc => fc.DateFormat == dateFormat);

            // ✅ Filter by multiple IDs (comma-separated)
            if (!string.IsNullOrWhiteSpace(ids))
            {
                var idList = ids.Split(',')
                                .Select(id => int.TryParse(id.Trim(), out var parsedId) ? parsedId : (int?)null)
                                .Where(id => id.HasValue)
                                .Select(id => id.Value)
                                .ToList();

                if (idList.Any())
                    query = query.Where(fc => idList.Contains(fc.Id));
            }

            var results = await query.ToListAsync();

            if (!results.Any())
                return NotFound("No records found matching the criteria.");

            return Ok(results);
        }

    }

}




