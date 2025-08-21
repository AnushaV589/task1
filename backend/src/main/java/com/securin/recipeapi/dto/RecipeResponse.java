package com.securin.recipeapi.dto;

import java.util.List;

public class RecipeResponse {
    private int page;
    private int limit;
    private long total;
    private List<Object> data;

    public RecipeResponse() {}

    public RecipeResponse(int page, int limit, long total, List<Object> data) {
        this.page = page;
        this.limit = limit;
        this.total = total;
        this.data = data;
    }

    // Getters and Setters
    public int getPage() {
        return page;
    }

    public void setPage(int page) {
        this.page = page;
    }

    public int getLimit() {
        return limit;
    }

    public void setLimit(int limit) {
        this.limit = limit;
    }

    public long getTotal() {
        return total;
    }

    public void setTotal(long total) {
        this.total = total;
    }

    public List<Object> getData() {
        return data;
    }

    public void setData(List<Object> data) {
        this.data = data;
    }
}