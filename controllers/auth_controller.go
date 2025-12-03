package controllers

import (
    "fintrack-backend/config"
    "fintrack-backend/models"
    "net/http"
    "os"
    "time"

    "github.com/dgrijalva/jwt-go"
    "github.com/gin-gonic/gin"
    "golang.org/x/crypto/bcrypt"
)

func Register(c *gin.Context) {
    var user models.User
    if err := c.ShouldBindJSON(&user); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(user.Password), bcrypt.DefaultCost)
    user.Password = string(hashedPassword)

    query := "INSERT INTO users (username, email, password) VALUES (:username, :email, :password) RETURNING id"
    rows, err := config.DB.NamedQuery(query, user)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user: " + err.Error()})
        return
    }
    defer rows.Close()
    if rows.Next() {
        rows.Scan(&user.ID)
    }

    token, _ := generateToken(user.ID)
    c.JSON(http.StatusCreated, gin.H{"token": token, "username": user.Username, "id": user.ID})
}

func Login(c *gin.Context) {
    var input models.User
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    var user models.User
    err := config.DB.Get(&user, "SELECT * FROM users WHERE email=$1", input.Email)
    if err != nil {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
        return
    }

    if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(input.Password)); err != nil {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid credentials"})
        return
    }

    token, _ := generateToken(user.ID)
    c.JSON(http.StatusOK, gin.H{"token": token, "username": user.Username, "id": user.ID})
}

func generateToken(userID int) (string, error) {
    claims := jwt.MapClaims{
        "user_id": userID,
        "exp":     time.Now().Add(time.Hour * 72).Unix(),
    }
    token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
    return token.SignedString([]byte(os.Getenv("JWT_SECRET")))
}

func GetUserProfile(c *gin.Context) {
    userID, _ := c.Get("userID")
    var user models.User
    err := config.DB.Get(&user, "SELECT id, username, email FROM users WHERE id=$1", userID)
    if err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "User not found"})
        return
    }
    c.JSON(http.StatusOK, user)
}

func GetPortfolio(c *gin.Context) {
     // Placeholder
     c.JSON(http.StatusOK, gin.H{"message": "Portfolio data"})
}
