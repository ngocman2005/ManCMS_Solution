using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;
using System.ComponentModel.DataAnnotations;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CategoriesProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =====================
        // GET ALL
        // GET: api/CategoriesProducts
        // =====================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var categories = await _context.CategoriesProducts
                    .OrderBy(c => c.DisplayOrder ?? int.MaxValue)
                    .ThenByDescending(c => c.Id)
                    .Select(c => new
                    {
                        c.Id,
                        c.Name,
                        c.Description,
                        c.DisplayOrder,
                        c.IsActive
                    })
                    .ToListAsync();

                return Ok(categories);
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi kết nối cơ sở dữ liệu hệ thống",
                    detail = ex.Message
                });
            }
        }

        // =====================
        // GET BY ID
        // GET: api/CategoriesProducts/1
        // =====================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDetail(int id)
        {
            var category = await _context.CategoriesProducts
                .Where(c => c.Id == id)
                .Select(c => new
                {
                    c.Id,
                    c.Name,
                    c.Description,
                    c.DisplayOrder,
                    c.IsActive
                })
                .FirstOrDefaultAsync();

            if (category == null)
                return NotFound(new { message = "Không tìm thấy danh mục sản phẩm" });

            return Ok(category);
        }

        // =====================
        // POST
        // POST: api/CategoriesProducts
        // =====================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CategoryProductRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var exists = await _context.CategoriesProducts
                .AnyAsync(c => c.Name == request.Name);

            if (exists)
                return BadRequest(new { message = "Tên danh mục sản phẩm đã tồn tại" });

            var category = new CategoryProduct
            {
                Name = request.Name,
                Description = request.Description,
                DisplayOrder = request.DisplayOrder,
                IsActive = request.IsActive
            };

            _context.CategoriesProducts.Add(category);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Thêm danh mục sản phẩm thành công",
                data = new
                {
                    category.Id,
                    category.Name,
                    category.Description,
                    category.DisplayOrder,
                    category.IsActive
                }
            });
        }

        // =====================
        // PUT
        // PUT: api/CategoriesProducts/1
        // =====================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CategoryProductRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var category = await _context.CategoriesProducts
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
                return NotFound(new { message = "Không tìm thấy danh mục sản phẩm cần sửa" });

            var nameExists = await _context.CategoriesProducts
                .AnyAsync(c => c.Name == request.Name && c.Id != id);

            if (nameExists)
                return BadRequest(new { message = "Tên danh mục sản phẩm đã tồn tại" });

            category.Name = request.Name;
            category.Description = request.Description;
            category.DisplayOrder = request.DisplayOrder;
            category.IsActive = request.IsActive;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Cập nhật danh mục sản phẩm thành công",
                data = new
                {
                    category.Id,
                    category.Name,
                    category.Description,
                    category.DisplayOrder,
                    category.IsActive
                }
            });
        }

        // =====================
        // DELETE
        // DELETE: api/CategoriesProducts/1
        // =====================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var category = await _context.CategoriesProducts
                .FirstOrDefaultAsync(c => c.Id == id);

            if (category == null)
                return NotFound(new { message = "Không tìm thấy danh mục sản phẩm cần xóa" });

            var hasProducts = await _context.Products
                .AnyAsync(p => p.CategoryProductId == id);

            if (hasProducts)
                return BadRequest(new { message = "Danh mục đang có sản phẩm, không được xóa" });

            _context.CategoriesProducts.Remove(category);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Xóa danh mục sản phẩm thành công" });
        }
    }

    public class CategoryProductRequest
    {
        [Required(ErrorMessage = "Tên danh mục không được để trống")]
        [StringLength(100, ErrorMessage = "Tên danh mục không được vượt quá 100 ký tự")]
        public string Name { get; set; }

        public string? Description { get; set; }

        public int? DisplayOrder { get; set; }

        public bool IsActive { get; set; } = true;
    }
}