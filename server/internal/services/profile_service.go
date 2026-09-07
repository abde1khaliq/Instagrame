package services

import (
	"net/http"
	"time"

	"github.com/abde1khaliq/Instagrame/internal/db/sqlc"
	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgtype"
)

type updateUserProfileForm struct {
	Bio      *string `json:"bio"`
	Birthday *string `json:"birthday"`
}

func GetMyProfile(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		UserIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "user context missing."})
			return
		}
		userId := UserIDVal.(int32)

		profile, err := queries.GetUserProfileByUserID(c.Request.Context(), userId)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "an error has occured while getting user profile."})
			return
		}

		c.JSON(http.StatusOK, profile)
	}
}

func UpdateMyProfile(queries *sqlc.Queries) gin.HandlerFunc {
	return func(c *gin.Context) {
		UserIDVal, exists := c.Get("user_id")
		if !exists {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "user context missing."})
			return
		}
		userId := UserIDVal.(int32)

		user, err := queries.GetUserById(c.Request.Context(), userId)
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "user not found."})
		}

		var form updateUserProfileForm
		if err := c.ShouldBindJSON(&form); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}

		var bioParam pgtype.Text
		if form.Bio != nil {
			bioParam = pgtype.Text{String: *form.Bio, Valid: true}
		}

		var birthdayParam pgtype.Date
		if form.Birthday != nil {
			t, err := time.Parse("2008-06-02", *form.Birthday)
			if err != nil {
				c.JSON(http.StatusBadRequest, gin.H{"error": "invalid birthday format"})
				return
			}
			birthdayParam = pgtype.Date{Time: t, Valid: true}
		}

		profile, err := queries.UpdateUserProfile(c.Request.Context(), sqlc.UpdateUserProfileParams{
			ID:       user.ProfileID,
			Bio:      bioParam,
			Birthday: birthdayParam,
		})

		c.JSON(http.StatusOK, profile)
	}
}
