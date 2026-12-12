package com.rosebeauty.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.rosebeauty.backend.dto.MessageRequest;
import com.rosebeauty.backend.dto.MessageResponse;
import com.rosebeauty.backend.dto.ReplyRequest;
import com.rosebeauty.backend.security.CurrentUserService;
import com.rosebeauty.backend.service.MessageService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final CurrentUserService currentUser;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponse send(@Valid @RequestBody MessageRequest req) {
        return messageService.send(currentUser.requireUser(), req);
    }

    @GetMapping("/my")
    public List<MessageResponse> mine() {
        return messageService.findMine(currentUser.requireUser());
    }

    // Admin: tüm mesajlar
    @GetMapping
    public List<MessageResponse> all() {
        currentUser.requireAdmin();
        return messageService.findAll();
    }

    @PutMapping("/{id}/reply")
    public MessageResponse reply(@PathVariable Long id, @Valid @RequestBody ReplyRequest req) {
        currentUser.requireAdmin();
        return messageService.reply(id, req.reply());
    }
}
