package com.mrrestaurant.menu;

import jakarta.persistence.*;

@Entity
@Table(name = "menu_items")
public class MenuItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String name;
  private String category;
  private double price;

  @Column(length = 1000)
  private String description;

  private String imageUrl;  // example: /uploads/abc.jpg
  private boolean available = true;

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }

  public String getCategory() { return category; }
  public void setCategory(String category) { this.category = category; }

  public double getPrice() { return price; }
  public void setPrice(double price) { this.price = price; }

  public String getDescription() { return description; }
  public void setDescription(String description) { this.description = description; }

  public String getImageUrl() { return imageUrl; }
  public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

  public boolean isAvailable() { return available; }
  public void setAvailable(boolean available) { this.available = available; }
}
