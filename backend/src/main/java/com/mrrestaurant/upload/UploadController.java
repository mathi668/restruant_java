package com.mrrestaurant.upload;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/upload")
public class UploadController {

  @Value("${app.upload.dir:uploads}")
  private String uploadDir;

  @PostMapping
  public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) throws Exception {
    if (file.isEmpty()) return ResponseEntity.badRequest().body("No file selected");

    // Create folder if not exist
    File dir = new File(uploadDir);
    if (!dir.exists()) dir.mkdirs();

    String original = StringUtils.cleanPath(file.getOriginalFilename());
    String ext = "";
    int dot = original.lastIndexOf(".");
    if (dot >= 0) ext = original.substring(dot);

    String filename = UUID.randomUUID() + ext;
    Path path = Paths.get(uploadDir, filename);

    Files.write(path, file.getBytes());

    String publicUrl = "/uploads/" + filename; // served by WebConfig
    return ResponseEntity.ok(Map.of("url", publicUrl));
  }
}
