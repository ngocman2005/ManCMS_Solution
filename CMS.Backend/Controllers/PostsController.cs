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
    public class PostsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PostsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================
        // GET ALL
        // GET: api/Posts
        // =========================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var posts = await _context.Posts
                    .OrderByDescending(p => p.Id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Title,
                        p.Content,
                        p.ImageUrl,
                        p.CreatedDate,
                        p.CategoryId,
                        CategoryName = p.Category != null ? p.Category.Name : null
                    })
                    .ToListAsync();

                return Ok(posts);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy danh sách bài viết",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY CATEGORY
        // GET: api/Posts/category/1
        // =========================
        [HttpGet("category/{categoryId}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            try
            {
                var posts = await _context.Posts
                    .Where(p => p.CategoryId == categoryId)
                    .OrderByDescending(p => p.Id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Title,
                        p.Content,
                        p.ImageUrl,
                        p.CreatedDate,
                        p.CategoryId,
                        CategoryName = p.Category != null ? p.Category.Name : null
                    })
                    .ToListAsync();

                return Ok(posts);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy bài viết theo danh mục",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY ID
        // GET: api/Posts/1
        // =========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDetail(int id)
        {
            try
            {
                var post = await _context.Posts
                    .Where(p => p.Id == id)
                    .Select(p => new
                    {
                        p.Id,
                        p.Title,
                        p.Content,
                        p.ImageUrl,
                        p.CreatedDate,
                        p.CategoryId,
                        CategoryName = p.Category != null ? p.Category.Name : null
                    })
                    .FirstOrDefaultAsync();

                if (post == null)
                    return NotFound(new { message = "Không tìm thấy bài viết này trong hệ thống" });

                return Ok(post);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy chi tiết bài viết",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // POST
        // POST: api/Posts
        // =========================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] PostDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var categoryExists = await _context.Categories
                    .AnyAsync(c => c.Id == input.CategoryId);

                if (!categoryExists)
                    return BadRequest(new { message = "Danh mục bài viết không tồn tại" });

                var post = new Post
                {
                    Title = input.Title,
                    Content = input.Content,
                    ImageUrl = input.ImageUrl,
                    CategoryId = input.CategoryId,
                    CreatedDate = DateTime.Now
                };

                _context.Posts.Add(post);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Thêm bài viết thành công",
                    data = new
                    {
                        post.Id,
                        post.Title,
                        post.Content,
                        post.ImageUrl,
                        post.CreatedDate,
                        post.CategoryId
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi thêm bài viết",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // PUT
        // PUT: api/Posts/1
        // =========================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] PostDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var post = await _context.Posts.FindAsync(id);

                if (post == null)
                    return NotFound(new { message = "Không tìm thấy bài viết cần sửa" });

                var categoryExists = await _context.Categories
                    .AnyAsync(c => c.Id == input.CategoryId);

                if (!categoryExists)
                    return BadRequest(new { message = "Danh mục bài viết không tồn tại" });

                post.Title = input.Title;
                post.Content = input.Content;
                post.ImageUrl = input.ImageUrl;
                post.CategoryId = input.CategoryId;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Cập nhật bài viết thành công",
                    data = new
                    {
                        post.Id,
                        post.Title,
                        post.Content,
                        post.ImageUrl,
                        post.CreatedDate,
                        post.CategoryId
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi cập nhật bài viết",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DELETE
        // DELETE: api/Posts/1
        // =========================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var post = await _context.Posts.FindAsync(id);

                if (post == null)
                    return NotFound(new { message = "Không tìm thấy bài viết cần xóa" });

                _context.Posts.Remove(post);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Xóa bài viết thành công" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi xóa bài viết",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DTO
        // =========================
        public class PostDTO
        {
            [Required(ErrorMessage = "Tiêu đề bài viết không được để trống")]
            [StringLength(200, ErrorMessage = "Tiêu đề không được vượt quá 200 ký tự")]
            public string Title { get; set; }

            [Required(ErrorMessage = "Nội dung bài viết không được để trống")]
            public string Content { get; set; }

            public string? ImageUrl { get; set; }

            [Required(ErrorMessage = "Danh mục bài viết không được để trống")]
            public int CategoryId { get; set; }
        }
    }
}