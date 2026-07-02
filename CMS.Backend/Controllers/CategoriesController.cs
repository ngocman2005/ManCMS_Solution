using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =====================
        // GET ALL
        // GET: api/Categories
        // =====================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var categories = await _context.Categories
                .OrderByDescending(x => x.Id)
                .ToListAsync();

            return Ok(categories);
        }

        // =====================
        // GET BY ID
        // GET: api/Categories/1
        // =====================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDetail(int id)
        {
            var category = await _context.Categories
                .FirstOrDefaultAsync(x => x.Id == id);

            if (category == null)
                return NotFound(new { message = "Không tìm thấy danh mục" });

            return Ok(category);
        }

        // =====================
        // POST
        // POST: api/Categories
        // =====================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Category category)
        {
            if (category == null)
                return BadRequest(new { message = "Dữ liệu không hợp lệ" });

            if (string.IsNullOrWhiteSpace(category.Name))
                return BadRequest(new { message = "Tên danh mục không được để trống" });

            var exists = await _context.Categories
                .AnyAsync(x => x.Name == category.Name);

            if (exists)
                return BadRequest(new { message = "Tên danh mục đã tồn tại" });

            category.Id = 0;

            _context.Categories.Add(category);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Thêm danh mục thành công",
                data = category
            });
        }

        // =====================
        // PUT
        // PUT: api/Categories/1
        // =====================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] Category category)
        {
            if (category == null)
                return BadRequest(new { message = "Dữ liệu không hợp lệ" });

            if (string.IsNullOrWhiteSpace(category.Name))
                return BadRequest(new { message = "Tên danh mục không được để trống" });

            var existingCategory = await _context.Categories
                .FirstOrDefaultAsync(x => x.Id == id);

            if (existingCategory == null)
                return NotFound(new { message = "Không tìm thấy danh mục cần sửa" });

            var nameExists = await _context.Categories
                .AnyAsync(x => x.Name == category.Name && x.Id != id);

            if (nameExists)
                return BadRequest(new { message = "Tên danh mục đã tồn tại" });

            existingCategory.Name = category.Name;
            existingCategory.Description = category.Description;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Cập nhật danh mục thành công",
                data = existingCategory
            });
        }

        // =====================
        // DELETE
        // DELETE: api/Categories/1
        // =====================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var category = await _context.Categories
                .Include(x => x.Posts)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (category == null)
                return NotFound(new { message = "Không tìm thấy danh mục cần xóa" });

            if (category.Posts != null && category.Posts.Any())
                return BadRequest(new { message = "Danh mục đang có bài viết, không được xóa" });

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Xóa danh mục thành công" });
        }
    }
}