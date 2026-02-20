package com.mrrestaurant.orders;

import com.mrrestaurant.menu.MenuItem;
import jakarta.persistence.*;
import jakarta.persistence.*;


@Entity
@Table(name = "order_items")
public class OrderItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(optional = false)
  @JoinColumn(name = "order_id")
  private Order order;

  @ManyToOne(optional = false)
  @JoinColumn(name = "menu_item_id")
  private MenuItem menuItem;

  private int qty;
  private double price; // price at order time

  // getters/setters
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public Order getOrder() { return order; }
  public void setOrder(Order order) { this.order = order; }

  public MenuItem getMenuItem() { return menuItem; }
  public void setMenuItem(MenuItem menuItem) { this.menuItem = menuItem; }

  public int getQty() { return qty; }
  public void setQty(int qty) { this.qty = qty; }

  public double getPrice() { return price; }
  public void setPrice(double price) { this.price = price; }
}
