from rest_framework.authentication import SessionAuthentication


class CsrfExemptSessionAuthentication(SessionAuthentication):
    """
    自定义Session认证类，绕过CSRF检查
    用于REST API端点
    """
    def enforce_csrf(self, request):
        # 不执行CSRF检查
        return

