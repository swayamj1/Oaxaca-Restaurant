package example.arms.repository;

import org.springframework.data.repository.CrudRepository;
import example.arms.model.NotifyWaiter;

/**
 * A repository manages Movie instances.
 */
public interface NotifyWaiterRepository extends CrudRepository<NotifyWaiter, Long> {

}
