package com.rosebeauty.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.rosebeauty.backend.entity.ContactMessage;

public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
    List<ContactMessage> findByUserIdOrderBySentAtDesc(Long userId);

    List<ContactMessage> findAllByOrderBySentAtDesc();
}
