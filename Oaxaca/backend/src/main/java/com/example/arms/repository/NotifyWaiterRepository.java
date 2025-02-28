package example.arms.repository;

import org.springframework.data.repository.CrudRepository;
import example.arms.model.NotifyWaiter;

/**
 * A repository manages Notification instances.
 */
@Repository
public interface NotifyWaiterRepository extends JpaRepository<NotifyWaiter, Long> {

}
