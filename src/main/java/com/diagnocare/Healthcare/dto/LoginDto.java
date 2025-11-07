package com.diagnocare.Healthcare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.NotBlank;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginDto {
    
    @NotBlank(message = "Username or email is required")
    private String usernameOrEmail;
    
    @NotBlank(message = "Password is required")
    private String password;
    
    // Additional convenience fields for different naming conventions
    public String getUsername() {
        return usernameOrEmail;
    }
    
    public void setUsername(String username) {
        this.usernameOrEmail = username;
    }
}