package com.rosebeauty.backend.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.FileStorageService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/uploads")
@RequiredArgsConstructor
public class UploadController {

    private final FileStorageService storage;
    private final CurrentUserService currentUser;

    // Admin: ürün görseli yükler, {"url": "/uploads/<dosya>"} döner
    @PostMapping(consumes = "multipart/form-data")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) {
        currentUser.requireAdmin();
        return Map.of("url", storage.saveImage(file));
    }
}
