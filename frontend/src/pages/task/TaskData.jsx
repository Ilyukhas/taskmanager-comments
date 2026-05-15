import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import axios from 'axios';
import CommentSection from '../components/CommentSection';

const TaskData = () => {
    const { id } = useParams();
    const taskId = id;
    const userId = 1;

    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTask = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/task/${taskId}`);
                setTask(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Ошибка загрузки задачи:', error);
                setLoading(false);
            }
        };

        if (taskId) {
            fetchTask();
        }
    }, [taskId]);

    if (loading) {
        return <div className="container mt-4">Загрузка...</div>;
    }

    if (!task) {
        return (
            <div className="container mt-4">
                <div className="alert alert-danger">
                    Задача с ID {taskId} не найдена
                </div>
                <CommentSection taskId={Number(taskId)} userId={userId} />
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="card">
                <div className="card-header">
                    <h2>{task.title}</h2>
                </div>
                <div className="card-body">
                    <p><strong>Описание:</strong> {task.description}</p>
                    {task.file_name && (
                        <p>
                            <strong>Файл:</strong> {task.file_name}
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-4">
                <CommentSection
                    taskId={Number(taskId)}
                    userId={userId}
                />
            </div>
        </div>
    );
};

export default TaskData;