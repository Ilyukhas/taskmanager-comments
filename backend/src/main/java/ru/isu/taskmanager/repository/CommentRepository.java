package ru.isu.taskmanager.repository;

import ru.isu.taskmanager.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByTaskIdOrderByTimestampAsc(Long taskId);
    void deleteByTaskId(Long taskId);
}