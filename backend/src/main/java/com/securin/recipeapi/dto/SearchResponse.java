package com.securin.recipeapi.dto;

import java.util.List;

public class SearchResponse {
    private List<Object> data;

    public SearchResponse() {}

    public SearchResponse(List<Object> data) {
        this.data = data;
    }

    public List<Object> getData() {
        return data;
    }

    public void setData(List<Object> data) {
        this.data = data;
    }
}