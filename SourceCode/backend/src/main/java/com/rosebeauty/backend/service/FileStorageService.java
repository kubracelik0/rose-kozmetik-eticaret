package com.rosebeauty.backend.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.rosebeauty.backend.exception.BadRequestException;

/** Yüklenen görselleri sunucudaki uploads/ klasörüne kaydeder. */
@Service
public class FileStorageService {

    private static final Map<String, String> ALLOWED = Map.of(
        "image/jpeg", ".jpg",
        "image/png", ".png",
        "image/webp", ".webp",
        "image/gif", ".gif");

    private final Path uploadDir;

    public FileStorageService(@Value("${app.upload-dir}") String uploadDir) throws IOException {
        this.uploadDir = Path.of(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(this.uploadDir);
    }

    public Path getUploadDir() {
        return uploadDir;
    }

    public String saveImage(MultipartFile file) {
        if (file == null || file.isEmpty()) throw new BadRequestException("Please choose an image file");
        String ext = ALLOWED.get(file.getContentType());
        if (ext == null) throw new BadRequestException("Only JPG, PNG, WEBP or GIF images are allowed");

        // Dosya adı rastgele üretilir; kullanıcının verdiği ad kullanılmaz (güvenlik)
        String name = UUID.randomUUID() + ext;
        Path target = uploadDir.resolve(name).normalize();
        try (InputStream in = file.getInputStream()) {
            Files.copy(in, target, StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e) {
            throw new IllegalStateException("Could not save the image", e);
        }
        return "/uploads/" + name;
    }
}
