package com.rosebeauty.backend.security;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.Role;
import com.rosebeauty.backend.exception.ForbiddenException;
import com.rosebeauty.backend.exception.UnauthorizedException;
import com.rosebeauty.backend.repository.AppUserRepository;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;

/**
 * İsteği yapan kullanıcıyı bulur.
 *
 * TODO (Firebase): Şimdilik kullanıcı "X-User-Uid" başlığından okunuyor (geçici, güvenli değil).
 * Firebase eklenince "Authorization: Bearer <idToken>" doğrulanacak ve UID token'dan alınacak.
 */
@Service
@RequiredArgsConstructor
public class CurrentUserService {

    public static final String UID_HEADER = "X-User-Uid";
    public static final String EMAIL_HEADER = "X-User-Email";
    public static final String NAME_HEADER = "X-User-Name";

    private final AppUserRepository userRepository;

    /** Giriş yapmış kullanıcıyı döndürür; ilk kez geliyorsa kaydını oluşturur. */
    @Transactional
    public AppUser requireUser() {
        HttpServletRequest request = currentRequest();
        String uid = request.getHeader(UID_HEADER);
        if (uid == null || uid.isBlank()) {
            throw new UnauthorizedException("Bu işlem için giriş yapmalısınız");
        }
        String email = request.getHeader(EMAIL_HEADER);
        String name = decode(request.getHeader(NAME_HEADER));

        return userRepository.findByFirebaseUid(uid)
            .map(user -> {
                if (email != null && !email.isBlank()) user.setEmail(email);
                if (name != null && !name.isBlank()) user.setDisplayName(name);
                return user;
            })
            .orElseGet(() -> userRepository.save(AppUser.builder()
                .firebaseUid(uid)
                .email(email)
                .displayName(name)
                .role(Role.USER)
                .build()));
    }

    /** Admin değilse 403 hatası verir. */
    @Transactional
    public AppUser requireAdmin() {
        AppUser user = requireUser();
        if (user.getRole() != Role.ADMIN) {
            throw new ForbiddenException("Bu işlem için admin yetkisi gerekir");
        }
        return user;
    }

    // Ön yüz Türkçe karakterler için adı URL-kodlu gönderir (ör. Ay%C5%9Fe)
    private static String decode(String value) {
        if (value == null) return null;
        try {
            return URLDecoder.decode(value, StandardCharsets.UTF_8);
        } catch (IllegalArgumentException e) {
            return value;
        }
    }

    private HttpServletRequest currentRequest() {
        ServletRequestAttributes attrs = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attrs == null) throw new UnauthorizedException("İstek bilgisi bulunamadı");
        return attrs.getRequest();
    }
}
