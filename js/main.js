// 确保 DOM 加载完成后再执行
document.addEventListener("DOMContentLoaded", function() {

    // 0. 检查 LiteGraph 是否加载成功
    if (typeof LiteGraph === "undefined") {
        alert("LiteGraph 库加载失败，请检查网络或 CDN 链接！");
        return;
    }

    // 1. 初始化图对象 (Graph)
    // 这是数据层，存储所有的节点信息和连接关系
    var graph = new LiteGraph.LGraph();

    // 2. 初始化渲染画布 (Canvas)
    // 这是视图层，负责把 Graph 画在 HTML 的 canvas 元素上
    // 参数1: canvas元素的ID, 参数2: 关联的 graph 对象
    var canvas = new LiteGraph.LGraphCanvas("#mycanvas", graph);

    // 3. 设置画布占满全屏
    canvas.resize(); 
    // 监听窗口大小变化，自动调整画布大小
    window.addEventListener("resize", () => {
            canvas.resize();
        });

    // 4. 添加几个基础节点做演示
    // 创建一个常量节点 (Constant Number)
    var node_const = LiteGraph.createNode("basic/const");
    node_const.pos = [200, 200]; // 设置位置 [x, y]
    node_const.setValue(4.5);    // 设置内部值
    graph.add(node_const);       // 添加到图中

    // 创建一个监视节点 (Watch) - 类似 print，用于查看结果
    var node_watch = LiteGraph.createNode("basic/watch");
    node_watch.pos = [500, 200];
    graph.add(node_watch);

    // 5. 连接节点
    // 语法: originNode.connect(originSlotIndex, targetNode, targetSlotIndex)
    node_const.connect(0, node_watch, 0);

    // 6. 启动运行循环
    // LiteGraph 需要持续运行以检测数据流和重绘
    graph.start();

    console.log("编辑器已启动...");
});