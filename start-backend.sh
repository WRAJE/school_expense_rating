#!/bin/bash
# 启动后端服务器

cd "$(dirname "$0")/backend"

# 检查虚拟环境是否存在
if [ ! -d "venv" ]; then
    echo "创建虚拟环境..."
    python3 -m venv venv
fi

# 激活虚拟环境
source venv/bin/activate

# 检查依赖是否安装
if ! python -c "import django" 2>/dev/null; then
    echo "安装依赖..."
    pip install -r requirements.txt
fi

# 运行数据库迁移
echo "运行数据库迁移..."
python manage.py makemigrations --noinput
python manage.py migrate --noinput

echo "启动后端服务器..."
echo "后端将在 http://127.0.0.1:8000 运行"
python manage.py runserver

