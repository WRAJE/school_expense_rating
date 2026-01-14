from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import (
    School, ExpenseCategory, ExpenseItem, Tag, Rating, Comment, CommentVote, Submission
)

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    """用户序列化器"""
    is_admin = serializers.BooleanField(source='is_staff', read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'avatar_url', 'is_admin', 'is_approved', 'is_banned', 'warnings', 'date_joined']
        read_only_fields = ['id', 'date_joined']


class SchoolSerializer(serializers.ModelSerializer):
    """学校序列化器"""
    class Meta:
        model = School
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class ExpenseCategorySerializer(serializers.ModelSerializer):
    """费用类别序列化器"""
    class Meta:
        model = ExpenseCategory
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class ExpenseItemSerializer(serializers.ModelSerializer):
    """费用项目序列化器"""
    school_name = serializers.CharField(source='school.name', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = ExpenseItem
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class TagSerializer(serializers.ModelSerializer):
    """标签序列化器"""
    class Meta:
        model = Tag
        fields = '__all__'
        read_only_fields = ['created_at']


class RatingSerializer(serializers.ModelSerializer):
    """评价序列化器"""
    user_name = serializers.CharField(source='user.username', read_only=True)
    user_avatar = serializers.CharField(source='user.avatar_url', read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.PrimaryKeyRelatedField(many=True, queryset=Tag.objects.all(), write_only=True, required=False)
    
    class Meta:
        model = Rating
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at', 'user']
    
    def create(self, validated_data):
        tag_ids = validated_data.pop('tag_ids', [])
        rating = Rating.objects.create(**validated_data)
        if tag_ids:
            rating.tags.set(tag_ids)
        return rating
    
    def update(self, instance, validated_data):
        tag_ids = validated_data.pop('tag_ids', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tag_ids is not None:
            instance.tags.set(tag_ids)
        return instance


class CommentSerializer(serializers.ModelSerializer):
    """评论序列化器"""
    user_name = serializers.CharField(source='user.username', read_only=True)
    user_avatar = serializers.CharField(source='user.avatar_url', read_only=True)
    upvote_count = serializers.SerializerMethodField()
    downvote_count = serializers.SerializerMethodField()
    user_vote_status = serializers.SerializerMethodField()
    
    class Meta:
        model = Comment
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at', 'user']
    
    def get_upvote_count(self, obj):
        return obj.votes.filter(is_upvote=True).count()
    
    def get_downvote_count(self, obj):
        return obj.votes.filter(is_upvote=False).count()
    
    def get_user_vote_status(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            vote = obj.votes.filter(user=request.user).first()
            if vote:
                return 'upvote' if vote.is_upvote else 'downvote'
        return None


class CommentVoteSerializer(serializers.ModelSerializer):
    """评论投票序列化器"""
    class Meta:
        model = CommentVote
        fields = '__all__'
        read_only_fields = ['created_at', 'user']
    
    def create(self, validated_data):
        comment = validated_data['comment']
        user = validated_data['user']
        is_upvote = validated_data['is_upvote']
        
        # 检查是否已存在投票
        existing_vote = CommentVote.objects.filter(comment=comment, user=user).first()
        
        if existing_vote:
            # 如果点击的是相同的投票类型，则删除（取消）
            if existing_vote.is_upvote == is_upvote:
                existing_vote.delete()
                return None
            else:
                # 如果点击的是不同的投票类型，则切换
                existing_vote.is_upvote = is_upvote
                existing_vote.save()
                return existing_vote
        
        # 创建新投票
        return CommentVote.objects.create(**validated_data)


class SubmissionSerializer(serializers.ModelSerializer):
    """投稿序列化器"""
    school_name = serializers.CharField(source='school.name', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    user_name = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = Submission
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at', 'user', 'status']

