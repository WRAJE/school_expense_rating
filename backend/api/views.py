from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from django.contrib.auth import get_user_model
from django.db.models import Q, Avg, Count
from .models import (
    School, ExpenseCategory, ExpenseItem, Tag, Rating, Comment, CommentVote, Submission
)
from .serializers import (
    UserSerializer, SchoolSerializer, ExpenseCategorySerializer, ExpenseItemSerializer,
    TagSerializer, RatingSerializer, CommentSerializer, CommentVoteSerializer, SubmissionSerializer
)

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """用户视图集"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
    
    def get_permissions(self):
        """根据操作设置权限"""
        if self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy', 'approve', 'reject', 'ban', 'unban', 'warn', 'pending']:
            return [IsAdminUser()]
        return [AllowAny()]
    
    def get_queryset(self):
        """根据查询参数过滤用户"""
        queryset = User.objects.all()
        # 如果请求待审核用户列表
        if self.request.query_params.get('pending') == 'true':
            queryset = queryset.filter(is_approved=False)
        return queryset.order_by('-date_joined')
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def register(self, request):
        """用户注册"""
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')
        
        if User.objects.filter(email=email).exists():
            return Response({'success': False, 'message': '该邮箱已被注册'}, status=status.HTTP_400_BAD_REQUEST)
        
        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            avatar_url=f"https://api.dicebear.com/7.x/avataaars/svg?seed={username}",
            is_approved=False
        )
        
        return Response({
            'success': True,
            'message': '注册成功',
            'user': UserSerializer(user).data
        })
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def login(self, request):
        """用户登录（支持用户名或邮箱）"""
        from django.contrib.auth import authenticate
        
        username_or_email = request.data.get('email') or request.data.get('username')
        password = request.data.get('password')
        
        if not username_or_email or not password:
            return Response({'success': False, 'message': '请输入用户名/邮箱和密码'}, status=status.HTTP_400_BAD_REQUEST)
        
        # 尝试通过邮箱查找用户
        user = None
        try:
            user = User.objects.get(email=username_or_email)
        except User.DoesNotExist:
            # 如果邮箱找不到，尝试通过用户名查找
            try:
                user = User.objects.get(username=username_or_email)
            except User.DoesNotExist:
                pass
        
        if user and user.check_password(password):
            # 检查用户是否已通过审核
            if not user.is_approved:
                return Response({
                    'success': False,
                    'message': '您的账号正在等待管理员审核，审核通过后即可登录'
                }, status=status.HTTP_403_FORBIDDEN)
            
            # 检查用户是否被封禁
            if user.is_banned:
                return Response({
                    'success': False,
                    'message': '您的账号已被封禁，无法登录'
                }, status=status.HTTP_403_FORBIDDEN)
            
            from django.contrib.auth import login
            login(request, user)
            return Response({
                'success': True,
                'user': UserSerializer(user).data
            })
        
        return Response({'success': False, 'message': '用户名/邮箱或密码错误'}, status=status.HTTP_401_UNAUTHORIZED)
    
    @action(detail=False, methods=['post'], permission_classes=[AllowAny])
    def admin_login(self, request):
        """管理员登录（支持用户名或邮箱）"""
        username_or_email = request.data.get('email') or request.data.get('username')
        password = request.data.get('password')
        
        if not username_or_email or not password:
            return Response({'success': False, 'message': '请输入用户名/邮箱和密码'}, status=status.HTTP_400_BAD_REQUEST)
        
        # 尝试通过邮箱查找用户
        user = None
        try:
            user = User.objects.get(email=username_or_email)
        except User.DoesNotExist:
            # 如果邮箱找不到，尝试通过用户名查找
            try:
                user = User.objects.get(username=username_or_email)
            except User.DoesNotExist:
                pass
        
        if user and user.check_password(password) and user.is_staff:
            # 管理员自动通过审核
            if not user.is_approved:
                user.is_approved = True
                user.save()
            
            # 检查用户是否被封禁
            if user.is_banned:
                return Response({
                    'success': False,
                    'message': '您的账号已被封禁，无法登录'
                }, status=status.HTTP_403_FORBIDDEN)
            
            from django.contrib.auth import login
            login(request, user)
            return Response({
                'success': True,
                'user': UserSerializer(user).data
            })
        
        return Response({
            'success': False,
            'message': '管理员用户名/邮箱或密码错误，或该账号不是管理员'
        }, status=status.HTTP_401_UNAUTHORIZED)
    
    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def logout(self, request):
        """用户登出"""
        from django.contrib.auth import logout
        logout(request)
        return Response({'success': True})
    
    @action(detail=False, methods=['get'], permission_classes=[IsAuthenticated])
    def me(self, request):
        """获取当前登录用户信息"""
        return Response(UserSerializer(request.user).data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        """审核通过用户"""
        user = self.get_object()
        user.is_approved = True
        user.save()
        return Response({'success': True, 'user': UserSerializer(user).data})
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def reject(self, request, pk=None):
        """拒绝用户注册（删除未审核用户）"""
        user = self.get_object()
        # 只允许拒绝未审核的用户
        if not user.is_approved:
            user.delete()
            return Response({'success': True, 'message': '已拒绝该用户注册'})
        return Response({'success': False, 'message': '只能拒绝未审核的用户'}, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'], permission_classes=[IsAdminUser])
    def pending(self, request):
        """获取待审核用户列表"""
        pending_users = User.objects.filter(is_approved=False).order_by('-date_joined')
        serializer = self.get_serializer(pending_users, many=True)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def ban(self, request, pk=None):
        """禁言用户"""
        user = self.get_object()
        user.is_banned = True
        user.save()
        return Response({'success': True, 'user': UserSerializer(user).data})
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def unban(self, request, pk=None):
        """解除禁言"""
        user = self.get_object()
        user.is_banned = False
        user.save()
        return Response({'success': True, 'user': UserSerializer(user).data})
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def warn(self, request, pk=None):
        """警告用户"""
        user = self.get_object()
        user.warnings = (user.warnings or 0) + 1
        user.save()
        return Response({'success': True, 'warnings': user.warnings, 'user': UserSerializer(user).data})


class SchoolViewSet(viewsets.ModelViewSet):
    """学校视图集"""
    queryset = School.objects.all()
    serializer_class = SchoolSerializer
    permission_classes = [AllowAny]
    
    def get_permissions(self):
        """根据操作设置权限"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]


class ExpenseCategoryViewSet(viewsets.ModelViewSet):
    """费用类别视图集"""
    queryset = ExpenseCategory.objects.all()
    serializer_class = ExpenseCategorySerializer
    permission_classes = [AllowAny]
    
    def get_permissions(self):
        """根据操作设置权限"""
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [AllowAny()]


class ExpenseItemViewSet(viewsets.ModelViewSet):
    """费用项目视图集"""
    queryset = ExpenseItem.objects.select_related('school', 'category').all()
    serializer_class = ExpenseItemSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = ExpenseItem.objects.select_related('school', 'category').all()
        
        # 搜索
        search = self.request.query_params.get('search', None)
        if search:
            queryset = queryset.filter(
                Q(name__icontains=search) | Q(school__name__icontains=search)
            )
        
        # 按学校筛选
        school_id = self.request.query_params.get('school_id', None)
        if school_id:
            queryset = queryset.filter(school_id=school_id)
        
        # 按类别筛选
        category_id = self.request.query_params.get('category_id', None)
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        
        # 排序
        sort_by = self.request.query_params.get('sort_by', None)
        if sort_by == 'price_asc':
            queryset = queryset.order_by('price')
        elif sort_by == 'price_desc':
            queryset = queryset.order_by('-price')
        elif sort_by == 'rating':
            queryset = queryset.annotate(
                avg_rating=Avg('ratings__overall_rating')
            ).order_by('-avg_rating')
        elif sort_by == 'comments':
            queryset = queryset.annotate(
                comment_count=Count('ratings__comments')
            ).order_by('-comment_count')
        
        return queryset
    
    @action(detail=True, methods=['get'])
    def ratings(self, request, pk=None):
        """获取费用的所有评价"""
        expense = self.get_object()
        ratings = Rating.objects.filter(expense=expense).select_related('user').prefetch_related('tags', 'comments')
        serializer = RatingSerializer(ratings, many=True)
        return Response(serializer.data)


class TagViewSet(viewsets.ModelViewSet):
    """标签视图集"""
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [AllowAny]


class RatingViewSet(viewsets.ModelViewSet):
    """评价视图集"""
    queryset = Rating.objects.select_related('user', 'expense').prefetch_related('tags').all()
    serializer_class = RatingSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    def get_queryset(self):
        queryset = Rating.objects.select_related('user', 'expense').prefetch_related('tags').all()
        
        # 按费用筛选
        expense_id = self.request.query_params.get('expense_id', None)
        if expense_id:
            queryset = queryset.filter(expense_id=expense_id)
        
        # 按用户筛选
        user_id = self.request.query_params.get('user_id', None)
        if user_id:
            queryset = queryset.filter(user_id=user_id)
        
        return queryset.order_by('-created_at')


class CommentViewSet(viewsets.ModelViewSet):
    """评论视图集"""
    queryset = Comment.objects.select_related('user', 'rating').all()
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_permissions(self):
        """根据操作设置权限"""
        if self.action == 'destroy':
            return [IsAdminUser()]
        return [IsAuthenticated()]
    
    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    def get_queryset(self):
        queryset = Comment.objects.select_related('user', 'rating').all()
        
        # 按评价筛选
        rating_id = self.request.query_params.get('rating_id', None)
        if rating_id:
            queryset = queryset.filter(rating_id=rating_id)
        
        return queryset.order_by('created_at')


class CommentVoteViewSet(viewsets.ModelViewSet):
    """评论投票视图集"""
    queryset = CommentVote.objects.all()
    serializer_class = CommentVoteSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        vote = serializer.save()
        
        if vote is None:
            # 投票被取消
            return Response({'success': True, 'action': 'cancelled'})
        
        return Response({
            'success': True,
            'action': 'added' if not CommentVote.objects.filter(
                comment=vote.comment, user=vote.user
            ).exclude(id=vote.id).exists() else 'switched',
            'vote': CommentVoteSerializer(vote).data
        })


class SubmissionViewSet(viewsets.ModelViewSet):
    """投稿视图集"""
    queryset = Submission.objects.select_related('user', 'school', 'category').all()
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status='pending')
    
    def get_queryset(self):
        queryset = Submission.objects.select_related('user', 'school', 'category').all()
        
        # 普通用户只能看到自己的投稿
        if not self.request.user.is_staff:
            queryset = queryset.filter(user=self.request.user)
        
        # 管理员可以筛选状态
        if self.request.user.is_staff:
            status_filter = self.request.query_params.get('status', None)
            if status_filter:
                queryset = queryset.filter(status=status_filter)
        
        return queryset.order_by('-created_at')
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        """审核通过投稿"""
        submission = self.get_object()
        if submission.status == 'pending':
            # 创建费用项目
            expense = ExpenseItem.objects.create(
                school=submission.school,
                category=submission.category,
                name=submission.name,
                description=submission.description,
                price=submission.price
            )
            submission.status = 'approved'
            submission.save()
            return Response({
                'success': True,
                'expense': ExpenseItemSerializer(expense).data
            })
        return Response({'success': False, 'message': '投稿状态不正确'}, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def reject(self, request, pk=None):
        """拒绝投稿"""
        submission = self.get_object()
        if submission.status == 'pending':
            submission.status = 'rejected'
            submission.save()
            return Response({'success': True})
        return Response({'success': False, 'message': '投稿状态不正确'}, status=status.HTTP_400_BAD_REQUEST)

