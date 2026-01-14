from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth import get_user_model
from .models import (
    School, ExpenseCategory, ExpenseItem, Tag, Rating, Comment, CommentVote, Submission
)

User = get_user_model()


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['username', 'email', 'is_staff', 'is_approved', 'is_banned', 'date_joined']
    list_filter = ['is_staff', 'is_approved', 'is_banned', 'date_joined']
    fieldsets = BaseUserAdmin.fieldsets + (
        ('额外信息', {'fields': ('avatar_url', 'is_approved', 'is_banned', 'warnings')}),
    )


@admin.register(School)
class SchoolAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'province', 'created_at']
    search_fields = ['name', 'city', 'province']


@admin.register(ExpenseCategory)
class ExpenseCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']


@admin.register(ExpenseItem)
class ExpenseItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'school', 'category', 'price', 'created_at']
    list_filter = ['school', 'category', 'created_at']
    search_fields = ['name', 'description']


@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ['name', 'created_at']
    search_fields = ['name']


@admin.register(Rating)
class RatingAdmin(admin.ModelAdmin):
    list_display = ['user', 'expense', 'overall_rating', 'created_at']
    list_filter = ['created_at', 'overall_rating']
    search_fields = ['user__username', 'expense__name']


@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['user', 'rating', 'created_at']
    list_filter = ['created_at']
    search_fields = ['user__username', 'content']


@admin.register(CommentVote)
class CommentVoteAdmin(admin.ModelAdmin):
    list_display = ['user', 'comment', 'is_upvote', 'created_at']
    list_filter = ['is_upvote', 'created_at']


@admin.register(Submission)
class SubmissionAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'school', 'category', 'status', 'created_at']
    list_filter = ['status', 'created_at']
    search_fields = ['name', 'user__username']

