package com.mrrestaurant.orders;

import com.mrrestaurant.menu.MenuItem;
import com.mrrestaurant.menu.MenuRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.mrrestaurant.menu.MenuRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

  private final OrderRepository orderRepo;
  private final MenuRepository menuRepo;

  public OrderController(OrderRepository orderRepo, MenuRepository menuRepo) {
    this.orderRepo = orderRepo;
    this.menuRepo = menuRepo;
  }

  // Customer: place order
  @PostMapping
  public ResponseEntity<?> place(@RequestBody OrderRequestDTO req) {
    if (req == null || req.items == null || req.items.isEmpty()) {
      return ResponseEntity.badRequest().body("Cart is empty");
    }

    Order order = new Order();
    order.setCustomerName(req.customerName);
    order.setPhone(req.phone);
    order.setAddress(req.address);

    double total = 0;

    for (OrderRequestDTO.Item it : req.items) {
      if (it.qty <= 0) continue;

      MenuItem mi = menuRepo.findById(it.menuItemId).orElse(null);
      if (mi == null) return ResponseEntity.badRequest().body("Invalid menu item: " + it.menuItemId);

      OrderItem oi = new OrderItem();
      oi.setOrder(order);
      oi.setMenuItem(mi);
      oi.setQty(it.qty);
      oi.setPrice(mi.getPrice());

      order.getItems().add(oi);
      total += (mi.getPrice() * it.qty);
    }

    if (order.getItems().isEmpty()) return ResponseEntity.badRequest().body("No valid items");

    order.setTotal(total);
    Order saved = orderRepo.save(order);
    return ResponseEntity.ok(saved);
  }

  // Admin: list all orders
  @GetMapping("/admin")
  public List<Order> all() {
    return orderRepo.findAll();
  }

  // Admin: update status
  @PutMapping("/admin/{id}/status")
  public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam OrderStatus status) {
    Order o = orderRepo.findById(id).orElse(null);
    if (o == null) return ResponseEntity.notFound().build();
    o.setStatus(status);
    return ResponseEntity.ok(orderRepo.save(o));
  }

  // Customer: view single order by id (simple)
  @GetMapping("/{id}")
  public ResponseEntity<?> get(@PathVariable Long id) {
    return orderRepo.findById(id)
        .<ResponseEntity<?>>map(ResponseEntity::ok)
        .orElseGet(() -> ResponseEntity.notFound().build());
  }
}
