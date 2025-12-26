// --- 步骤 1: 定义节点类 (构造函数) ---
function MySmartAddNode() {
    // 1. 定义输入 (Input Slots)
    // addInput("显示名称", "数据类型")
    this.addInput("数值 A", "number"); 
    this.addInput("数值 B", "number");

    // 2. 定义输出 (Output Slots)
    this.addOutput("计算结果", "number");

    // 3. 定义内部属性 (Properties)
    // 这些属性是可以保存到 JSON 里的，也可以通过右键菜单编辑
    this.properties = {
        multiplier: 1.0, // 默认倍率为 1.0
        precision: 2     // 保留几位小数
    };
    
    // 4. (可选) 给节点加个可调节的滑块控件 (Widget)
    // 这种写法最像 Blender/ComfyUI，可以直接在节点上拖动数值
    // addWidget("类型", "标签", 默认值, 回调函数, 参数配置)
    this.addWidget("number", "倍率", 1.0, (value) => {
        this.properties.multiplier = value;
    }, { min: 0, max: 10, step: 0.1 });
}

// 设置节点的标题 (显示在顶部条上)
MySmartAddNode.title = "智能加法器";
MySmartAddNode.desc = "计算 (A + B) * 倍率";


// --- 步骤 2: 定义执行逻辑 (onExecute) ---
// 系统每帧(或者每次触发时)都会调用这个函数
MySmartAddNode.prototype.onExecute = function() {
    // 1. 获取输入数据
    // getInputData(索引) 如果没有连线，通常返回 undefined
    var A = this.getInputData(0);
    var B = this.getInputData(1);

    // 简单的数据校验：如果没有输入，默认为 0
    if (A === undefined) A = 0;
    if (B === undefined) B = 0;

    // 2. 获取内部属性
    var mult = this.properties.multiplier;

    // 3. 执行核心计算
    var result = (A + B) * mult;

    // 4. 输出数据
    // setOutputData(索引, 数据)
    this.setOutputData(0, result);
    
    // (可选) 调试用：改变节点的颜色表示正在运行
    // if(result > 10) this.boxcolor = "#F00";
    // else this.boxcolor = "#000";
};


// --- 步骤 3: 注册节点 ---
// registerNodeType("分类/节点名", 类名)
// 这决定了你在右键菜单里哪里能找到它
LiteGraph.registerNodeType("我的工具/智能加法", MySmartAddNode);