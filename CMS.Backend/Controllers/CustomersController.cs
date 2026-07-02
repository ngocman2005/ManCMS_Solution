using CMS.Data;
using CMS.Data.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace CMS.Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CustomersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================
        // GET ALL
        // GET: api/Customers
        // =========================
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var customers = await _context.Customers
                    .OrderByDescending(c => c.Id)
                    .Select(c => new
                    {
                        c.Id,
                        c.FullName,
                        c.Email,
                        c.Phone,
                        c.Address,
                        TotalOrders = c.Orders.Count()
                    })
                    .ToListAsync();

                return Ok(customers);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy danh sách khách hàng",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // GET BY ID
        // GET: api/Customers/1
        // =========================
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var customer = await _context.Customers
                    .Where(c => c.Id == id)
                    .Select(c => new
                    {
                        c.Id,
                        c.FullName,
                        c.Email,
                        c.Phone,
                        c.Address,
                        Orders = c.Orders.Select(o => new
                        {
                            o.Id,
                            o.OrderDate,
                            o.Status,
                            o.Notes
                        }).ToList()
                    })
                    .FirstOrDefaultAsync();

                if (customer == null)
                    return NotFound(new { message = "Không tìm thấy khách hàng" });

                return Ok(customer);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi lấy chi tiết khách hàng",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // POST
        // POST: api/Customers
        // =========================
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CustomerDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var emailExists = await _context.Customers
                    .AnyAsync(c => c.Email == input.Email);

                if (emailExists)
                    return BadRequest(new { message = "Email khách hàng đã tồn tại" });

                var customer = new Customer
                {
                    FullName = input.FullName,
                    Email = input.Email,
                    Phone = input.Phone,
                    Address = input.Address,
                    Password = input.Password
                };

                _context.Customers.Add(customer);
                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Thêm khách hàng thành công",
                    data = new
                    {
                        customer.Id,
                        customer.FullName,
                        customer.Email,
                        customer.Phone,
                        customer.Address
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi thêm khách hàng",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // PUT
        // PUT: api/Customers/1
        // =========================
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] CustomerDTO input)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var customer = await _context.Customers.FindAsync(id);

                if (customer == null)
                    return NotFound(new { message = "Không tìm thấy khách hàng" });

                var emailExists = await _context.Customers
                    .AnyAsync(c => c.Email == input.Email && c.Id != id);

                if (emailExists)
                    return BadRequest(new { message = "Email khách hàng đã tồn tại" });

                customer.FullName = input.FullName;
                customer.Email = input.Email;
                customer.Phone = input.Phone;
                customer.Address = input.Address;
                customer.Password = input.Password;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Cập nhật khách hàng thành công",
                    data = new
                    {
                        customer.Id,
                        customer.FullName,
                        customer.Email,
                        customer.Phone,
                        customer.Address
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi cập nhật khách hàng",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DELETE
        // DELETE: api/Customers/1
        // =========================
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var customer = await _context.Customers
                    .FirstOrDefaultAsync(c => c.Id == id);

                if (customer == null)
                    return NotFound(new { message = "Không tìm thấy khách hàng cần xóa" });

                var hasOrders = await _context.Orders
                    .AnyAsync(o => o.CustomerId == id);

                if (hasOrders)
                    return BadRequest(new { message = "Khách hàng đang có đơn hàng, không được xóa" });

                _context.Customers.Remove(customer);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Xóa khách hàng thành công" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = "Lỗi xóa khách hàng",
                    detail = ex.Message
                });
            }
        }

        // =========================
        // DTO
        // =========================
        public class CustomerDTO
        {
            [Required(ErrorMessage = "Họ tên không được để trống")]
            [StringLength(100, ErrorMessage = "Họ tên không được vượt quá 100 ký tự")]
            public string FullName { get; set; }

            [Required(ErrorMessage = "Email không được để trống")]
            [EmailAddress(ErrorMessage = "Email không đúng định dạng")]
            public string Email { get; set; }

            public string? Phone { get; set; }

            public string? Address { get; set; }

            [Required(ErrorMessage = "Mật khẩu không được để trống")]
            public string Password { get; set; }
        }
    }
}