#!/bin/bash

# Apache Bench (ab) 性能测试脚本
# 使用方法: bash test_performance.sh

echo "=========================================="
echo "网站性能测试 - Apache Bench"
echo "=========================================="
echo ""

# 测试参数
REQUESTS=1000      # 总请求数
CONCURRENCY=10     # 并发数

echo "测试参数:"
echo "  总请求数: $REQUESTS"
echo "  并发数: $CONCURRENCY"
echo ""

# 1. 测试前端首页
echo "----------------------------------------"
echo "1. 测试前端首页 (http://localhost:3000/)"
echo "----------------------------------------"
ab -n $REQUESTS -c $CONCURRENCY http://localhost:3000/
echo ""

# 2. 测试 API - 获取学校列表（不需要认证）
echo "----------------------------------------"
echo "2. 测试 API - 获取学校列表"
echo "----------------------------------------"
ab -n $REQUESTS -c $CONCURRENCY http://localhost:3000/api/schools/
echo ""

# 3. 测试 API - 获取费用列表（不需要认证）
echo "----------------------------------------"
echo "3. 测试 API - 获取费用列表"
echo "----------------------------------------"
ab -n $REQUESTS -c $CONCURRENCY http://localhost:3000/api/expenses/
echo ""

# 4. 测试 API - 获取费用类别（不需要认证）
echo "----------------------------------------"
echo "4. 测试 API - 获取费用类别"
echo "----------------------------------------"
ab -n $REQUESTS -c $CONCURRENCY http://localhost:3000/api/categories/
echo ""

# 5. 测试 API - 获取当前用户（需要认证，可能会失败）
echo "----------------------------------------"
echo "5. 测试 API - 获取当前用户（需要认证）"
echo "----------------------------------------"
ab -n 100 -c 5 -C "sessionid=your_session_id_here" http://localhost:3000/api/users/current/
echo ""

echo "=========================================="
echo "测试完成！"
echo "=========================================="

