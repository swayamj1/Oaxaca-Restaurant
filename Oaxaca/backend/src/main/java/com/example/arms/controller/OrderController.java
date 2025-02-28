package example.arms.controller;

import org.springframework.web.bind.annotation.RestController;
import example.arms.repository.NotifyWaiterRepository;
import example.arms.repository.OrderRepository;
/**
 * A rest controller handles rate instances.
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*") 
public class OrderController {
  private final OrderRepository orderRepository;
  private final NotifyWaiterRepository notifyWaiterRepository;

  public OrderController(OrderRepository orderRepository,
      NotifyWaiterRepository notifyWaiterRepository) {
    this.orderRepository = orderRepository;
    this.notifyWaiterRepository = notifyWaiterRepository;

  }

}
