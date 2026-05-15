import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CommentSection = ({ taskId, userId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComments();
    }, [taskId]);

    const fetchComments = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/comments/task/${taskId}`);
            setComments(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Ошибка загрузки:', error);
            setLoading(false);
        }
    };

    const addComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            await axios.post(`http://localhost:8080/api/comments`, {
                taskId: Number(taskId),
                userId: Number(userId),
                content: newComment
            });
            setNewComment('');
            fetchComments();
        } catch (error) {
            console.error('Ошибка добавления:', error.response?.data || error);
            alert('Ошибка добавления комментария: ' + (error.response?.data?.message || error.message));
        }
    };

    const deleteComment = async (id) => {
        if (window.confirm('Удалить комментарий?')) {
            try {
                await axios.delete(`http://localhost:8080/api/comments/${id}`);
                fetchComments();
            } catch (error) {
                console.error('Ошибка удаления:', error);
            }
        }
    };

    const startEdit = (comment) => {
        setEditingId(comment.id);
        setEditContent(comment.content);
    };

    const updateComment = async (id) => {
        try {
            await axios.put(`http://localhost:8080/api/comments/${id}`, {
                content: editContent
            });
            setEditingId(null);
            fetchComments();
        } catch (error) {
            console.error('Ошибка обновления:', error);
        }
    };

    if (loading) return <div>Загрузка комментариев...</div>;

    return (
        <div className="comment-section">
            <h3>Комментарии ({comments.length})</h3>

            <form onSubmit={addComment} className="comment-form">
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Напишите комментарий..."
                    rows="3"
                    className="form-control"
                />
                <button type="submit" className="btn btn-primary mt-2">Добавить комментарий</button>
            </form>

            <div className="comments-list mt-3">
                {comments.length === 0 ? (
                    <p>Нет комментариев. Будьте первым!</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className="card mb-2">
                            <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <strong>Пользователь {comment.userId}</strong>
                                    <small>{new Date(comment.timestamp).toLocaleString()}</small>
                                </div>

                                {editingId === comment.id ? (
                                    <div>
                                        <textarea
                                            value={editContent}
                                            onChange={(e) => setEditContent(e.target.value)}
                                            className="form-control mt-2"
                                        />
                                        <div className="mt-2">
                                            <button className="btn btn-sm btn-success me-1" onClick={() => updateComment(comment.id)}>Сохранить</button>
                                            <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Отмена</button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <p className="card-text mt-2">{comment.content}</p>
                                        {comment.userId === userId && (
                                            <div>
                                                <button className="btn btn-sm btn-warning me-1" onClick={() => startEdit(comment)}>✏️ Редактировать</button>
                                                <button className="btn btn-sm btn-danger" onClick={() => deleteComment(comment.id)}>🗑️ Удалить</button>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CommentSection;