package ru.isu.taskmanager.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

public class TaskResponse {

    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Task task;
    private String file;
    private Integer category_id;

    public TaskResponse() {
    }

    public TaskResponse(Task task, String file, Integer category_id) {
        this.task = task;
        this.file = file;
        this.category_id = category_id;
    }

    // Геттеры
    public Task getTask() {
        return task;
    }

    public String getFile() {
        return file;
    }

    public Integer getCategory_id() {
        return category_id;
    }

    // Сеттеры
    public void setTask(Task task) {
        this.task = task;
    }

    public void setFile(String file) {
        this.file = file;
    }

    public void setCategory_id(Integer category_id) {
        this.category_id = category_id;
    }
}