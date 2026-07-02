using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CMS.Data;
using CMS.Data.Entities;
using System;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================
        // GET ALL
        // GET: api/Products
        // =========================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var products = await _context.Products
                    .OrderByDescending(p => p.Id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Name,
                        p.Description,
                        p.Price,
                        p.StockQuantity,
                        p.ImageUrl,
                        p.CategoryProductId,
                        CategoryProductName = p.CategoryProduct != null ? p.CategoryProduct.Name : null
                    })
                    .ToListAsync();

                return Ok(products);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy danh sách sản phẩm",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY CATEGORY PRODUCT
        // GET: api/Products/categoryproduct/1
        // =========================
        [HttpGet("categoryproduct/{categoryProductId}")]
        public async Task<IActionResult> GetByCategoryProduct(int categoryProductId)
        {
            try
            {
                var products = await _context.Products
                    .Where(p => p.CategoryProductId == categoryProductId)
                    .OrderByDescending(p => p.Id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Name,
                        p.Description,
                        p.Price,
                        p.StockQuantity,
                        p.ImageUrl,
                        p.CategoryProductId,
                        CategoryProductName = p.CategoryProduct != null ? p.CategoryProduct.Name : null
                    })
                    .ToListAsync();

                return Ok(products);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy sản phẩm theo danh mục",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY ID
        // GET: api/Products/1
        // =========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDetail(int id)
        {
            try
            {
                var product = await _context.Products
                    .Where(p => p.Id == id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Name,
                        p.Description,
                        p.Price,
                        p.StockQuantity,
                        p.ImageUrl,
                        p.CategoryProductId,
                        CategoryProductName = p.CategoryProduct != null ? p.CategoryProduct.Name : null
                    })
                    .FirstOrDefaultAsync();

                if (product == null)
                    return NotFound(new { message = "Không tìm thấy sản phẩm này trong hệ thống" });

                return Ok(product);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy chi tiết sản phẩm",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // POST
        // POST: api/Products
        // =========================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProductDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var categoryExists = await _context.CategoriesProducts
                    .AnyAsync(c => c.Id == input.CategoryProductId);

                if (!categoryExists)
                    return BadRequest(new { message = "Danh mục sản phẩm không tồn tại" });

                var product = new Product
                {
                    Name = input.Name,
                    Description = input.Description,
                    Price = input.Price,
                    StockQuantity = input.StockQuantity,
                    ImageUrl = input.ImageUrl,
                    CategoryProductId = input.CategoryProductId
                };

                _context.Products.Add(product);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Thêm sản phẩm thành công",
                    data = new
                    {
                        product.Id,
                        product.Name,
                        product.Description,
                        product.Price,
                        product.StockQuantity,
                        product.ImageUrl,
                        product.CategoryProductId
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi thêm sản phẩm",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // PUT
        // PUT: api/Products/1
        // =========================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] ProductDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var product = await _context.Products.FindAsync(id);

                if (product == null)
                    return NotFound(new { message = "Không tìm thấy sản phẩm cần sửa" });

                var categoryExists = await _context.CategoriesProducts
                    .AnyAsync(c => c.Id == input.CategoryProductId);

                if (!categoryExists)
                    return BadRequest(new { message = "Danh mục sản phẩm không tồn tại" });

                product.Name = input.Name;
                product.Description = input.Description;
                product.Price = input.Price;
                product.StockQuantity = input.StockQuantity;
                product.ImageUrl = input.ImageUrl;
                product.CategoryProductId = input.CategoryProductId;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Cập nhật sản phẩm thành công",
                    data = new
                    {
                        product.Id,
                        product.Name,
                        product.Description,
                        product.Price,
                        product.StockQuantity,
                        product.ImageUrl,
                        product.CategoryProductId
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi cập nhật sản phẩm",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DELETE
        // DELETE: api/Products/1
        // =========================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var product = await _context.Products.FindAsync(id);

                if (product == null)
                    return NotFound(new { message = "Không tìm thấy sản phẩm cần xóa" });

                _context.Products.Remove(product);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Xóa sản phẩm thành công" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi xóa sản phẩm",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DTO
        // =========================
        public class ProductDTO
        {
            [Required(ErrorMessage = "Tên sản phẩm không được để trống")]
            [StringLength(200, ErrorMessage = "Tên sản phẩm không được vượt quá 200 ký tự")]
            public string Name { get; set; }

            public string? Description { get; set; }

            [Range(0, double.MaxValue, ErrorMessage = "Giá sản phẩm không được âm")]
            public decimal Price { get; set; }

            [Range(0, int.MaxValue, ErrorMessage = "Số lượng tồn kho không được âm")]
            public int StockQuantity { get; set; }

            public string? ImageUrl { get; set; }

            [Required(ErrorMessage = "Danh mục sản phẩm không được để trống")]
            public int CategoryProductId { get; set; }
        }
    }
}