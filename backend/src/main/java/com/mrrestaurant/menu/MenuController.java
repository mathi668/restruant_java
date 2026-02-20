package com.mrrestaurant.menu;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
public class MenuController {

  private final MenuRepository repo;

  public MenuController(MenuRepository repo) {
    this.repo = repo;
  }

  // Public: list menu
  @GetMapping
  public List<MenuItem> all() {
    return repo.findAll();
  }

  // Admin: create item (simple)
  @PostMapping
  public MenuItem create(@RequestBody MenuItem item) {
    return repo.save(item);
  }

  // Admin: delete
  @DeleteMapping("/{id}")
  public void delete(@PathVariable Long id) {
    repo.deleteById(id);
  }
}
