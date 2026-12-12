package com.rosebeauty.backend.security;

import java.util.List;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.Role;
import com.rosebeauty.backend.exception.ForbiddenException;
import com.rosebeauty.backend.exception.UnauthorizedException;
import com.rosebeauty.backend.repository.AppUserRepository;

/**
 * İsteği yapan kullanıcıyı bulur. Kullanıcı, Spring Security'nin doğruladığı
 * Firebase ID token'ından (sub = Firebase UID, email, name) okunur.
 * İlk kez gelen kullanıcı veritabanına kaydedilir.
 */
@Service
public class CurrentUserService {

    private final AppUserRepository userRepository;
    private final List<String> adminEmails;

    public CurrentUserService(AppUserRepository userRepository,
                              @Value("${app.admin-emails:}") List<String> adminEmails) {
        this.userRepository = userRepository;
        this.adminEmails = adminEmails.stream().map(e -> e.trim().toLowerCase(Locale.ROOT)).filter(e -> !e.isEmpty()).toList();
    }

    /** Giriş yapmış kullanıcıyı döndürür; ilk kez geliyorsa kaydını oluşturur. */
    @Transactional
    public AppUser requireUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof Jwt jwt)) {
            throw new UnauthorizedException("You need to sign in to do this");
        }
        String uid = jwt.getSubject();
        String email = jwt.getClaimAsString("email");
        String name = jwt.getClaimAsString("name");
        Role role = email != null && adminEmails.contains(email.toLowerCase(Locale.ROOT)) ? Role.ADMIN : Role.USER;

        AppUser user = userRepository.findByFirebaseUid(uid)
            .orElseGet(() -> AppUser.builder().firebaseUid(uid).build());
        if (email != null) user.setEmail(email);
        if (name != null && !name.isBlank()) user.setDisplayName(name);
        user.setRole(role);
        return userRepository.save(user);
    }

    /** Admin değilse 403 hatası verir. */
    @Transactional
    public AppUser requireAdmin() {
        AppUser user = requireUser();
        if (user.getRole() != Role.ADMIN) {
            throw new ForbiddenException("Admin permission required");
        }
        return user;
    }
}
