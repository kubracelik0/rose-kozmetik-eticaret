package com.rosebeauty.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "app_users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Firebase Authentication'daki kullanıcı kimliği (UID)
    @Column(nullable = false, unique = true, length = 128)
    private String firebaseUid;

    @Column(length = 255)
    private String email;

    @Column(length = 150)
    private String displayName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    // Son cilt testinin sonucu (test yapılmadıysa null)
    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private SkinType skinType;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        if (role == null) role = Role.USER;
    }
}
