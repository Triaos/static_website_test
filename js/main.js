var graph;  // 全局变量，方便保存与加载时访问
var canvas;

// 确保 DOM 加载完成后再执行
document.addEventListener("DOMContentLoaded", function() {

    // 0. 检查 LiteGraph 是否加载成功
    if (typeof LiteGraph === "undefined") {
        alert("LiteGraph 库加载失败，请检查网络或 CDN 链接！");
        return;
    }

    // 1. 初始化图对象 (Graph)
    // 这是数据层，存储所有的节点信息和连接关系
    graph = new LiteGraph.LGraph();

    // 2. 初始化渲染画布 (Canvas)
    // 这是视图层，负责把 Graph 画在 HTML 的 canvas 元素上
    // 参数1: canvas元素的ID, 参数2: 关联的 graph 对象
    canvas = new LiteGraph.LGraphCanvas("#mycanvas", graph);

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


    var myNode = LiteGraph.createNode("我的工具/智能加法");
    myNode.pos = [400, 300];
    graph.add(myNode);

    // 我们可以连线测试一下
    // 连线：常量节点(0) -> 我的节点(0)
    node_const.connect(0, myNode, 0); 
    // 连线：我的节点(0) -> 观察节点(0)
    myNode.connect(0, node_watch, 0);

    document.querySelector("#toolbar button:nth-child(1)").addEventListener("click", saveGraph);
    document.querySelector("#toolbar button:nth-child(2)").addEventListener("click", () => {
        document.getElementById('file-input').click();
    });

    // 6. 启动运行循环
    // LiteGraph 需要持续运行以检测数据流和重绘
    graph.start();

    console.log("编辑器已启动...");
});

// ==========================================
//  保存与加载功能
// ==========================================

// 1. 保存功能 (Serialize + Download)
function saveGraph() {
    // 核心：将 graph 对象转为普通 JS 对象
    // LiteGraph 会自动处理节点位置、连线关系、属性值
    var data = graph.serialize();
    
    // 将对象转为 JSON 字符串
    var fileContent = JSON.stringify(data);
    
    // 创建一个虚拟的下载链接并点击它 (Web 前端标准下载法)
    var filename = "workflow.json";
    var blob = new Blob([fileContent], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a); // 火狐浏览器需要挂载到 DOM
    a.click();
    
    // 清理
    setTimeout(function() {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 0);
    
    console.log("流程图已保存");
}

// 2. 加载功能 (FileReader + Configure)
function loadGraph(inputElement) {
    var file = inputElement.files[0];
    if (!file) return;

    var reader = new FileReader();
    
    // 文件读取完成后的回调
    reader.onload = function(e) {
        try {
            var content = e.target.result;
            var data = JSON.parse(content);
            
            // 核心：加载数据前，先清空当前画面，防止重叠
            graph.clear();
            
            // 核心：将数据注入到 graph 中
            graph.configure(data);
            
            console.log("流程图加载成功");
        } catch (error) {
            console.error("加载失败，JSON 格式可能有误", error);
            alert("加载失败，请检查文件格式");
        }
    };
    
    // 开始读取文本
    reader.readAsText(file);
    
    // 清空 input，确保下次选择同一个文件也能触发 change 事件
    inputElement.value = ""; 
}

// 3. 绑定 Ctrl+S 快捷键
document.addEventListener("keydown", function(e) {
    // 检查是否按下了 Ctrl+S (Mac 上是 Command+S)
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault(); // 阻止浏览器默认的“保存网页”行为
        saveGraph();        // 触发我们的保存函数
    }
});