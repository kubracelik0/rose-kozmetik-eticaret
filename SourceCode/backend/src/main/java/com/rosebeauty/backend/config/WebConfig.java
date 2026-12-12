package com.rosebeauty.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.rosebeauty.backend.service.FileStorageService;

import lombok.RequiredArgsConstructor;

/** Yüklenen görselleri http://localhost:8080/uploads/... adresinden sunar. */
@Configuration
@RequiredArgsConstructor
public class WebConfig implements WebMvcConfigurer {

    private final FileStorageService storage;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
            .addResourceLocations(storage.getUploadDir().toUri().toString());
    }
}
