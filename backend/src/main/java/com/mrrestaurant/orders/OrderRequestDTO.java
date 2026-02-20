package com.mrrestaurant.orders;

import java.util.List;

public class OrderRequestDTO {
  public String customerName;
  public String phone;
  public String address;
  public List<Item> items;

  public static class Item {
    public Long menuItemId;
    public int qty;
  }
}
