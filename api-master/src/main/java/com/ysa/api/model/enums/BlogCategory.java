package com.ysa.api.model.enums;

public enum BlogCategory {
    TUTORIAL("Tutorial"),
    CHANGELOG("Changelog");

    private final String displayName;

    BlogCategory(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}