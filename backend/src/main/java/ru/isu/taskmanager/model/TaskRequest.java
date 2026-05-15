package ru.isu.taskmanager.model;

public class TaskRequest {
    private String title;
    private String description;
    private Integer user_id;
    private Integer category_id;

    public TaskRequest() {
    }

    // Геттеры
    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Integer getUser_id() {
        return user_id;
    }

    public Integer getCategory_id() {
        return category_id;
    }

    // Сеттеры
    public void setTitle(String title) {
        this.title = title;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setUser_id(Integer user_id) {
        this.user_id = user_id;
    }

    public void setCategory_id(Integer category_id) {
        this.category_id = category_id;
    }
}