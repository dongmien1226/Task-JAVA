package demo.ecommerce.service;

import demo.ecommerce.entity.Order;
import demo.ecommerce.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {
    @Autowired
    private OrderRepository repository;

    public Order create(Order order) {
        // Set user from auth
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        // Assume user service to find user
        // order.setUser(currentUser);
        return repository.save(order);
    }

    public List<Order> getAll() {
        return repository.findAll();
    }

    public List<Order> getByUserId(Long userId) {
        return repository.findByUserId(userId);
    }

    public void updateStatus(Long id, String status) {
        Order order = repository.findById(id).orElse(null);
        if (order != null) {
            order.setStatus(status);
            repository.save(order);
        }
    }
}