package com.rosebeauty.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.rosebeauty.backend.dto.DtoMapper;
import com.rosebeauty.backend.dto.UserResponse;
import com.rosebeauty.backend.entity.AppUser;
import com.rosebeauty.backend.entity.SkinType;
import com.rosebeauty.backend.repository.AppUserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final AppUserRepository userRepository;

    /** Cilt testi sonucunu kullanıcının profiline kaydeder. */
    @Transactional
    public UserResponse updateSkinType(AppUser user, SkinType skinType) {
        user.setSkinType(skinType);
        return DtoMapper.toDto(userRepository.save(user));
    }
}
