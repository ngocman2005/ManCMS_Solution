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
    public class BannersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public BannersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================
        // GET ALL
        // GET: api/Banners
        // =========================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var banners = await _context.Banners
                    .OrderBy(b => b.Order)
                    .ThenByDescending(b => b.Id)
                    .Select(b => new
                    {
                        b.Id,
                        b.Title,
                        b.Description,
                        b.ImageUrl,
                        b.LinkUrl,
                        b.Order,
                        b.IsActive,
                        b.CreatedDate
                    })
                    .ToListAsync();

                return Ok(banners);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy danh sách banner",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET ACTIVE
        // GET: api/Banners/active
        // =========================
        [HttpGet("active")]
        public async Task<IActionResult> GetActiveBanners()
        {
            try
            {
                var banners = await _context.Banners
                    .Where(b => b.IsActive)
                    .OrderBy(b => b.Order)
                    .Select(b => new
                    {
                        b.Id,
                        b.Title,
                        b.Description,
                        b.ImageUrl,
                        b.LinkUrl,
                        b.Order,
                        b.IsActive,
                        b.CreatedDate
                    })
                    .ToListAsync();

                return Ok(banners);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy banner đang hiển thị",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY ID
        // GET: api/Banners/1
        // =========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var banner = await _context.Banners
                    .Where(b => b.Id == id)
                    .Select(b => new
                    {
                        b.Id,
                        b.Title,
                        b.Description,
                        b.ImageUrl,
                        b.LinkUrl,
                        b.Order,
                        b.IsActive,
                        b.CreatedDate
                    })
                    .FirstOrDefaultAsync();

                if (banner == null)
                    return NotFound(new { message = "Không tìm thấy banner" });

                return Ok(banner);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy chi tiết banner",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // POST
        // POST: api/Banners
        // =========================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] BannerDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var banner = new Banner
                {
                    Title = input.Title,
                    Description = input.Description,
                    ImageUrl = input.ImageUrl,
                    LinkUrl = input.LinkUrl,
                    Order = input.Order,
                    IsActive = input.IsActive,
                    CreatedDate = DateTime.Now
                };

                _context.Banners.Add(banner);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Thêm banner thành công",
                    data = new
                    {
                        banner.Id,
                        banner.Title,
                        banner.Description,
                        banner.ImageUrl,
                        banner.LinkUrl,
                        banner.Order,
                        banner.IsActive,
                        banner.CreatedDate
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi thêm banner",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // PUT
        // PUT: api/Banners/1
        // =========================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] BannerDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var banner = await _context.Banners.FindAsync(id);

                if (banner == null)
                    return NotFound(new { message = "Không tìm thấy banner cần sửa" });

                banner.Title = input.Title;
                banner.Description = input.Description;
                banner.ImageUrl = input.ImageUrl;
                banner.LinkUrl = input.LinkUrl;
                banner.Order = input.Order;
                banner.IsActive = input.IsActive;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Cập nhật banner thành công",
                    data = new
                    {
                        banner.Id,
                        banner.Title,
                        banner.Description,
                        banner.ImageUrl,
                        banner.LinkUrl,
                        banner.Order,
                        banner.IsActive,
                        banner.CreatedDate
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi cập nhật banner",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DELETE
        // DELETE: api/Banners/1
        // =========================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var banner = await _context.Banners.FindAsync(id);

                if (banner == null)
                    return NotFound(new { message = "Không tìm thấy banner cần xóa" });

                _context.Banners.Remove(banner);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Xóa banner thành công" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi xóa banner",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DTO
        // =========================
        public class BannerDTO
        {
            [Required(ErrorMessage = "Tiêu đề banner không được để trống")]
            [StringLength(150, ErrorMessage = "Tiêu đề banner không được vượt quá 150 ký tự")]
            public string Title { get; set; }

            public string? Description { get; set; }

            public string? ImageUrl { get; set; }

            public string? LinkUrl { get; set; }

            public int Order { get; set; }

            public bool IsActive { get; set; } = true;
        }
    }
}