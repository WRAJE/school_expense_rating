from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """用户模型"""
    avatar_url = models.URLField(max_length=500, blank=True, null=True, verbose_name='头像URL')
    is_approved = models.BooleanField(default=False, verbose_name='是否已审核')
    is_banned = models.BooleanField(default=False, verbose_name='是否被封禁')
    warnings = models.IntegerField(default=0, verbose_name='警告次数')
    # AbstractUser 已有 date_joined 字段作为创建时间

    class Meta:
        verbose_name = '用户'
        verbose_name_plural = '用户'
        db_table = 'user'


class School(models.Model):
    """学校模型"""
    name = models.CharField(max_length=200, verbose_name='学校名称')
    address = models.CharField(max_length=500, blank=True, verbose_name='地址')
    city = models.CharField(max_length=100, blank=True, verbose_name='城市')
    province = models.CharField(max_length=100, blank=True, verbose_name='省份')
    country = models.CharField(max_length=100, default='中国', verbose_name='国家')
    website = models.URLField(max_length=500, blank=True, null=True, verbose_name='官网')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '学校'
        verbose_name_plural = '学校'
        db_table = 'school'

    def __str__(self):
        return self.name


class ExpenseCategory(models.Model):
    """费用类别模型"""
    name = models.CharField(max_length=100, verbose_name='类别名称')
    description = models.TextField(blank=True, verbose_name='类别描述')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '费用类别'
        verbose_name_plural = '费用类别'
        db_table = 'expense_category'

    def __str__(self):
        return self.name


class ExpenseItem(models.Model):
    """费用项目模型"""
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name='expenses', verbose_name='所属学校')
    category = models.ForeignKey(ExpenseCategory, on_delete=models.CASCADE, related_name='expenses', verbose_name='所属类别')
    name = models.CharField(max_length=200, verbose_name='费用名称')
    description = models.TextField(blank=True, verbose_name='费用描述')
    price = models.DecimalField(max_digits=10, decimal_places=2, verbose_name='价格')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '费用项目'
        verbose_name_plural = '费用项目'
        db_table = 'expense_item'

    def __str__(self):
        return self.name


class Tag(models.Model):
    """标签模型"""
    name = models.CharField(max_length=50, unique=True, verbose_name='标签名称')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')

    class Meta:
        verbose_name = '标签'
        verbose_name_plural = '标签'
        db_table = 'tag'

    def __str__(self):
        return self.name


class Rating(models.Model):
    """评价模型"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ratings', verbose_name='用户')
    expense = models.ForeignKey(ExpenseItem, on_delete=models.CASCADE, related_name='ratings', verbose_name='费用项目')
    overall_rating = models.IntegerField(verbose_name='总体评分')
    value_for_money = models.IntegerField(verbose_name='性价比评分')
    transparency = models.IntegerField(verbose_name='透明度评分')
    necessity = models.IntegerField(verbose_name='必要性评分')
    comment = models.TextField(blank=True, verbose_name='文字评论')
    tags = models.ManyToManyField(Tag, related_name='ratings', blank=True, verbose_name='标签')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '评价'
        verbose_name_plural = '评价'
        db_table = 'rating'

    def __str__(self):
        return f"{self.user.username} 对 {self.expense.name} 的评价"


class Comment(models.Model):
    """评论模型"""
    rating = models.ForeignKey(Rating, on_delete=models.CASCADE, related_name='comments', verbose_name='评价')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments', verbose_name='用户')
    content = models.TextField(verbose_name='评论内容')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '评论'
        verbose_name_plural = '评论'
        db_table = 'comment'

    def __str__(self):
        return f"{self.user.username} 的评论"


class CommentVote(models.Model):
    """评论投票模型"""
    comment = models.ForeignKey(Comment, on_delete=models.CASCADE, related_name='votes', verbose_name='评论')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='votes', verbose_name='用户')
    is_upvote = models.BooleanField(default=True, verbose_name='是否点赞')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')

    class Meta:
        verbose_name = '评论投票'
        verbose_name_plural = '评论投票'
        db_table = 'comment_vote'
        unique_together = [['comment', 'user']]

    def __str__(self):
        vote_type = '点赞' if self.is_upvote else '踩'
        return f"{self.user.username} {vote_type} {self.comment.id}"


class Submission(models.Model):
    """投稿模型"""
    STATUS_CHOICES = [
        ('pending', '待审核'),
        ('approved', '已通过'),
        ('rejected', '已拒绝'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='submissions', verbose_name='用户')
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name='submissions', verbose_name='学校')
    category = models.ForeignKey(ExpenseCategory, on_delete=models.CASCADE, related_name='submissions', verbose_name='类别')
    name = models.CharField(max_length=200, verbose_name='费用名称')
    description = models.TextField(blank=True, verbose_name='费用描述')
    price = models.DecimalField(max_digits=10, decimal_places=2, verbose_name='价格')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending', verbose_name='状态')
    created_at = models.DateTimeField(auto_now_add=True, verbose_name='创建时间')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='更新时间')

    class Meta:
        verbose_name = '投稿'
        verbose_name_plural = '投稿'
        db_table = 'submission'

    def __str__(self):
        return f"{self.name} - {self.get_status_display()}"

