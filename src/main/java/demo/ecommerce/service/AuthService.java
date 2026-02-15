package demo.ecommerce.service;

import demo.ecommerce.dto.ForgotPasswordDTO;
import demo.ecommerce.dto.LoginDTO;
import demo.ecommerce.dto.RegisterDTO;
import demo.ecommerce.entity.User;
import demo.ecommerce.repository.UserRepository;
import demo.ecommerce.utils.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private JavaMailSender mailSender;

    public String register(RegisterDTO dto) {
        if (userRepository.findByUsername(dto.getUsername()) != null) {
            throw new RuntimeException("User exists");
        }
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setEmail(dto.getEmail());
        user.setRole("USER");
        userRepository.save(user);
        return "Registered";
    }

    public String login(LoginDTO dto) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(dto.getUsername(), dto.getPassword())
        );
        return jwtUtil.generateToken(dto.getUsername());
    }

    public String forgotPassword(ForgotPasswordDTO dto) {
        User user = userRepository.findByEmail(dto.getEmail());
        if (user == null) {
            throw new RuntimeException("User not found");
        }
        // Generate reset token (simplified)
        String resetToken = "reset-token-example"; // Use UUID in real
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(dto.getEmail());
        message.setSubject("Password Reset");
        message.setText("Reset link: http://localhost:3000/reset?token=" + resetToken);
        mailSender.send(message);
        return "Email sent";
    }
}