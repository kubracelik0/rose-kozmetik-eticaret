package com.rosebeauty.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.MessageRequest;
import com.rosebeauty.backend.dto.MessageResponse;
import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.ContactMessage;
import com.rosebeauty.backend.exception.ResourceNotFoundException;
import com.rosebeauty.backend.repository.ContactMessageRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final ContactMessageRepository messageRepository;

    @Transactional
    public MessageResponse send(AppUser user, MessageRequest req) {
        ContactMessage m = ContactMessage.builder()
            .user(user)
            .subject(req.subject().trim())
            .message(req.message().trim())
            .sentAt(LocalDateTime.now())
            .build();
        return DtoMapper.toDto(messageRepository.save(m));
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findMine(AppUser user) {
        return messageRepository.findByUserIdOrderBySentAtDesc(user.getId()).stream()
            .map(DtoMapper::toDto).toList();
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> findAll() {
        return messageRepository.findAllByOrderBySentAtDesc().stream().map(DtoMapper::toDto).toList();
    }

    @Transactional
    public MessageResponse reply(Long id, String reply) {
        ContactMessage m = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Message not found: " + id));
        m.setReply(reply.trim());
        m.setRepliedAt(LocalDateTime.now());
        return DtoMapper.toDto(m);
    }
}
