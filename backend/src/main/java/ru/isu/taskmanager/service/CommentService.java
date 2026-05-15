package ru.isu.taskmanager.service;

import ru.isu.taskmanager.entity.Comment;
import ru.isu.taskmanager.repository.CommentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    public Comment addComment(Long taskId, Long userId, String content) {
        Comment comment = new Comment(taskId, userId, content, LocalDateTime.now());
        return commentRepository.save(comment);
    }

    // ИСПРАВЛЕНО: правильное имя метода
    public List<Comment> getCommentsByTaskId(Long taskId) {
        return commentRepository.findByTaskIdOrderByTimestampAsc(taskId);
    }

    public void deleteComment(Long id) {
        commentRepository.deleteById(id);
    }

    public Comment updateComment(Long id, String content) {
        Comment comment = commentRepository.findById(id).orElse(null);
        if (comment != null) {
            comment.setContent(content);
            comment.setTimestamp(LocalDateTime.now());
            return commentRepository.save(comment);
        }
        return null;
    }
}