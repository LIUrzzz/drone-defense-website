#!/bin/bash

# 天盾防务官网启动脚本

cd "$(dirname "$0")"

# 检查命令
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ $1 未安装，请先安装"
        exit 1
    fi
}

start() {
    echo "🚀 启动天盾防务官网..."
    
    # 检查依赖
    check_command node
    check_command npm
    
    # 安装后端依赖
    echo "📦 安装后端依赖..."
    cd backend
    if [ ! -d "node_modules" ]; then
        npm install --silent
    fi
    
    # 启动后端
    echo "🔧 启动后端服务..."
    nohup node src/server.js > ../logs/backend.log 2>&1 &
    BACKEND_PID=$!
    echo "后端PID: $BACKEND_PID"
    cd ..
    
    # 安装前端依赖
    echo "📦 安装前端依赖..."
    cd frontend
    if [ ! -d "node_modules" ]; then
        npm install --silent
    fi
    
    # 启动前端
    echo "🌐 启动前端服务..."
    nohup npm run dev > ../logs/frontend.log 2>&1 &
    FRONTEND_PID=$!
    echo "前端PID: $FRONTEND_PID"
    cd ..
    
    # 保存PID
    mkdir -p .pids
    echo $BACKEND_PID > .pids/backend.pid
    echo $FRONTEND_PID > .pids/frontend.pid
    
    echo ""
    echo "✅ 启动完成!"
    echo "   前端地址: http://localhost:3000"
    echo "   后端地址: http://localhost:5050"
    echo ""
    echo "📝 日志位置: logs/"
}

stop() {
    echo "🛑 停止服务..."
    
    if [ -f ".pids/backend.pid" ]; then
        kill $(cat .pids/backend.pid) 2>/dev/null
        rm .pids/backend.pid
        echo "后端已停止"
    fi
    
    if [ -f ".pids/frontend.pid" ]; then
        kill $(cat .pids/frontend.pid) 2>/dev/null
        rm .pids/frontend.pid
        echo "前端已停止"
    fi
    
    # 清理可能的残留进程
    pkill -f "node src/server.js" 2>/dev/null
    pkill -f "vite" 2>/dev/null
    
    echo "✅ 所有服务已停止"
}

status() {
    echo "📊 服务状态..."
    
    # 检查后端
    if curl -s http://localhost:5000/api/health > /dev/null 2>&1; then
        echo "✅ 后端: 运行中 (http://localhost:5000)"
    else
        echo "❌ 后端: 未运行"
    fi
    
    # 检查前端
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        echo "✅ 前端: 运行中 (http://localhost:3000)"
    else
        echo "❌ 前端: 未运行"
    fi
}

logs() {
    echo "📋 显示日志..."
    if [ "$1" = "backend" ]; then
        tail -100 logs/backend.log
    elif [ "$1" = "frontend" ]; then
        tail -100 logs/frontend.log
    else
        echo "=== 后端日志 ==="
        tail -50 logs/backend.log 2>/dev/null || echo "无日志"
        echo ""
        echo "=== 前端日志 ==="
        tail -50 logs/frontend.log 2>/dev/null || echo "无日志"
    fi
}

build() {
    echo "🔨 构建前端生产版本..."
    cd frontend
    npm run build
    echo "✅ 构建完成，输出目录: frontend/dist/"
}

case "$1" in
    start)
        start
        ;;
    stop)
        stop
        ;;
    restart)
        stop
        sleep 2
        start
        ;;
    status)
        status
        ;;
    logs)
        logs $2
        ;;
    build)
        build
        ;;
    *)
        echo "天盾防务官网管理脚本"
        echo ""
        echo "用法: $0 <命令>"
        echo ""
        echo "命令:"
        echo "  start     启动前后端服务"
        echo "  stop      停止所有服务"
        echo "  restart   重启服务"
        echo "  status    查看服务状态"
        echo "  logs      查看日志 (backend/frontend)"
        echo "  build     构建前端生产版本"
        ;;
esac