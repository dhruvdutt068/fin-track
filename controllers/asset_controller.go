package controllers

import (
	"fintrack-backend/config"
	"fintrack-backend/models"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetAssets(c *gin.Context) {
	userID, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	// Type assert userID to int
	uid, ok := userID.(int)
	if !ok {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid user ID type"})
		return
	}

	fmt.Printf("Fetching assets for user ID: %d\n", uid)

	assets := []models.Asset{}
	err := config.DB.Select(&assets, "SELECT * FROM assets WHERE user_id=$1", uid)
	if err != nil {
		fmt.Printf("Database error: %v\n", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch assets: " + err.Error()})
		return
	}

	fmt.Printf("Found %d assets\n", len(assets))
	c.JSON(http.StatusOK, assets)
}

func CreateAsset(c *gin.Context) {
	var asset models.Asset
	if err := c.ShouldBindJSON(&asset); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

	if uid, ok := userID.(float64); ok {
		asset.UserID = int(uid)
	} else if uid, ok := userID.(int); ok {
		asset.UserID = uid
	} else {
		asset.UserID = 0
	}

	query := "INSERT INTO assets (user_id, name, type, quantity, buy_price, current_price) VALUES (:user_id, :name, :type, :quantity, :buy_price, :current_price) RETURNING id"

	rows, err := config.DB.NamedQuery(query, asset)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create asset: " + err.Error()})
		return
	}
	defer rows.Close()

	if rows.Next() {
		rows.Scan(&asset.ID)
	}

	c.JSON(http.StatusCreated, asset)
}

func UpdateAsset(c *gin.Context) {
	id := c.Param("id")
	var asset models.Asset
	if err := c.ShouldBindJSON(&asset); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	query := "UPDATE assets SET name=:name, type=:type, quantity=:quantity, buy_price=:buy_price, current_price=:current_price WHERE id=" + id

	_, err := config.DB.NamedExec(query, asset)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update asset"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Asset updated"})
}

func DeleteAsset(c *gin.Context) {
	id := c.Param("id")
	_, err := config.DB.Exec("DELETE FROM assets WHERE id=$1", id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete asset"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Asset deleted"})
}
