from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UserViewSet, SchoolViewSet, ExpenseCategoryViewSet, ExpenseItemViewSet,
    TagViewSet, RatingViewSet, CommentViewSet, CommentVoteViewSet, SubmissionViewSet
)

router = DefaultRouter()
router.register(r'users', UserViewSet, basename='user')
router.register(r'schools', SchoolViewSet, basename='school')
router.register(r'categories', ExpenseCategoryViewSet, basename='category')
router.register(r'expenses', ExpenseItemViewSet, basename='expense')
router.register(r'tags', TagViewSet, basename='tag')
router.register(r'ratings', RatingViewSet, basename='rating')
router.register(r'comments', CommentViewSet, basename='comment')
router.register(r'votes', CommentVoteViewSet, basename='vote')
router.register(r'submissions', SubmissionViewSet, basename='submission')

urlpatterns = [
    path('', include(router.urls)),
]




