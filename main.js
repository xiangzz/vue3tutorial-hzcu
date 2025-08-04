document.addEventListener('DOMContentLoaded', () => {
    // --- 导航栏动态高亮 ---
    const sections = document.querySelectorAll('.card');
    const navLinks = document.querySelectorAll('nav a');

    const observerOptions = {
        root: null, // 视口
        rootMargin: '0px',
        threshold: 0.6 // 60% 可见时触发
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // --- 代码复制功能 ---
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const pre = e.target.closest('.example-code').querySelector('pre');
            const code = pre.innerText;

            navigator.clipboard.writeText(code).then(() => {
                const originalText = e.target.innerText;
                e.target.innerText = '已复制!';
                e.target.style.backgroundColor = 'var(--success)';
                setTimeout(() => {
                    e.target.innerText = originalText;
                    e.target.style.backgroundColor = ''; 
                }, 2000);
            }).catch(err => {
                console.error('无法复制到剪贴板', err);
                e.target.innerText = '复制失败';
                e.target.style.backgroundColor = 'var(--danger)';
            });
        });
    });

    // --- DOM 操作示例脚本 ---
    const changeTextBtn = document.getElementById('change-text-btn');
    if (changeTextBtn) {
        const heading = document.getElementById('dom-heading');
        changeTextBtn.addEventListener('click', () => {
            heading.textContent = '标题被 JS 改变了！';
            heading.style.color = 'var(--primary)';
        });
    }

    const resetTextBtn = document.getElementById('reset-text-btn');
    if (resetTextBtn) {
        const heading = document.getElementById('dom-heading');
        resetTextBtn.addEventListener('click', () => {
            heading.textContent = '原始标题';
            heading.style.color = '';
            heading.style.fontSize = '';
        });
    }

    // --- 事件处理示例脚本 ---
    const eventInput = document.getElementById('event-input');
    if (eventInput) {
        const outputText = document.getElementById('output-text');
        const charCount = document.getElementById('char-count');
        
        eventInput.addEventListener('input', (event) => {
            if (outputText) outputText.textContent = event.target.value;
            if (charCount) charCount.textContent = event.target.value.length;
        });
    }

    const demoForm = document.getElementById('demo-form');
    if (demoForm) {
        const eventInput = document.getElementById('event-input');
        demoForm.addEventListener('submit', (event) => {
            event.preventDefault();
            if (eventInput) {
                alert(`你输入的是: ${eventInput.value}`);
                eventInput.value = '';
                
                const outputText = document.getElementById('output-text');
                const charCount = document.getElementById('char-count');
                if (outputText) outputText.textContent = '';
                if (charCount) charCount.textContent = '0';
            }
        });
    }

    // --- 模板字符串演示 ---
    const templateDemoBtn = document.querySelector('[onclick="showTemplateDemo()"]');
    if (templateDemoBtn) {
        window.showTemplateDemo = function() {
            const name = '小明';
            const age = 18;
            const message = `你好，${name}，你今年${age}岁了。明年你就${age + 1}岁了！`;
            const demoDiv = document.getElementById('template-demo');
            if (demoDiv) {
                demoDiv.innerHTML = `
                    <div style="padding: 10px; background: var(--light); border-radius: 8px;">
                        <strong>模板字符串结果：</strong><br>
                        ${message}
                    </div>
                `;
            }
        };
    }

    // --- 年龄检查功能 ---
    const ageCheckBtn = document.querySelector('[onclick="checkAge()"]');
    if (ageCheckBtn) {
        window.checkAge = function() {
            const ageInput = document.getElementById('age-input');
            const result = document.getElementById('age-result');
            
            if (!ageInput || !result) return;
            
            const age = parseInt(ageInput.value);
            
            if (isNaN(age)) {
                result.textContent = '请输入有效的年龄！';
                result.style.color = 'red';
                return;
            }
            
            if (age >= 18) {
                result.textContent = `你是成年人，可以投票！`;
                result.style.color = 'green';
            } else {
                result.textContent = `你还未成年，${18 - age}年后可以投票。`;
                result.style.color = 'orange';
            }
        };
    }

    // --- 循环演示 ---
    const loopDemoBtn = document.querySelector('[onclick="showLoopDemo()"]');
    if (loopDemoBtn) {
        window.showLoopDemo = function() {
            const result = document.getElementById('loop-result');
            if (!result) return;
            
            result.innerHTML = '<h4>循环结果：</h4>';
            
            // for循环演示
            result.innerHTML += '<strong>for循环:</strong><br>';
            for (let i = 0; i < 3; i++) {
                result.innerHTML += `第${i + 1}次循环<br>`;
            }
            
            // while循环演示
            result.innerHTML += '<br><strong>while循环:</strong><br>';
            let count = 0;
            while (count < 3) {
                result.innerHTML += `计数：${count}<br>`;
                count++;
            }
            
            // for...of循环演示
            result.innerHTML += '<br><strong>for...of循环:</strong><br>';
            const fruits = ['苹果', '香蕉', '橙子'];
            for (const fruit of fruits) {
                result.innerHTML += `我喜欢${fruit}<br>`;
            }
        };
    }

    // --- 函数演示 ---
    const functionDemoBtn = document.querySelector('[onclick="runFunctionDemo()"]');
    if (functionDemoBtn) {
        window.runFunctionDemo = function() {
            console.log('=== 函数演示开始 ===');
            
            // 传统函数声明
            function greet(name) {
                return `你好，${name}！`;
            }
            
            // 函数表达式
            const add = function(a, b) {
                return a + b;
            };
            
            // 箭头函数
            const multiply = (a, b) => a * b;
            
            // 带默认参数的函数
            const introduce = (name, age = 18) => {
                return `我是${name}，今年${age}岁。`;
            };
            
            // 调用并输出结果
            console.log(greet('小明'));
            console.log('5 + 3 =', add(5, 3));
            console.log('4 × 7 =', multiply(4, 7));
            console.log(introduce('小红'));
            console.log(introduce('小刚', 25));
            
            alert('打开浏览器控制台查看函数演示结果！按F12打开开发者工具');
        };
    }

    // --- 数组方法演示 ---
    const arrayDemoBtn = document.querySelector('[onclick="runArrayDemo()"]');
    if (arrayDemoBtn) {
        window.runArrayDemo = function() {
            const result = document.getElementById('array-demo-result');
            if (!result) return;
            
            const numbers = [1, 2, 3, 4, 5];
            
            // map - 转换数组
            const doubled = numbers.map(n => n * 2);
            
            // filter - 过滤数组
            const evens = numbers.filter(n => n % 2 === 0);
            
            // find - 查找第一个匹配项
            const firstBig = numbers.find(n => n > 3);
            
            // reduce - 累积计算
            const sum = numbers.reduce((acc, n) => acc + n, 0);
            
            result.innerHTML = `
                <h4>数组方法结果：</h4>
                <p><strong>原始数组:</strong> [${numbers.join(', ')}]</p>
                <p><strong>map ×2:</strong> [${doubled.join(', ')}]</p>
                <p><strong>filter 偶数:</strong> [${evens.join(', ')}]</p>
                <p><strong>find >3:</strong> ${firstBig}</p>
                <p><strong>reduce 求和:</strong> ${sum}</p>
            `;
        };
    }

    // --- 解构赋值演示 ---
    const destructuringDemoBtn = document.querySelector('[onclick="runDestructuringDemo()"]');
    if (destructuringDemoBtn) {
        window.runDestructuringDemo = function() {
            const result = document.getElementById('destructuring-result');
            if (!result) return;
            
            // 数组解构
            const colors = ['红色', '绿色', '蓝色'];
            const [first, second] = colors;
            
            // 对象解构
            const user = { name: '张三', age: 20, city: '北京' };
            const { name, age } = user;
            
            result.innerHTML = `
                <h4>解构结果：</h4>
                <p><strong>数组解构:</strong> first = "${first}", second = "${second}"</p>
                <p><strong>对象解构:</strong> name = "${name}", age = ${age}</p>
            `;
        };
    }

    // --- DOM操作功能 ---
    const changeColorBtn = document.querySelector('[onclick="changeColor()"]');
    if (changeColorBtn) {
        window.changeColor = function() {
            const box = document.getElementById('color-box');
            if (!box) return;
            
            const colors = ['#007bff', '#28a745', '#dc3545', '#ffc107', '#6f42c1'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            box.style.backgroundColor = randomColor;
        };
    }

    const addBoxBtn = document.querySelector('[onclick="addBox()"]');
    if (addBoxBtn) {
        window.addBox = function() {
            const container = document.querySelector('#dom .example-output');
            if (!container) return;
            
            const newBox = document.createElement('div');
            newBox.style.cssText = 'width: 100px; height: 100px; background: #28a745; margin: 10px 0; border-radius: 8px;';
            newBox.className = 'dynamic-box';
            container.appendChild(newBox);
        };
    }

    const removeBoxBtn = document.querySelector('[onclick="removeBox()"]');
    if (removeBoxBtn) {
        window.removeBox = function() {
            const boxes = document.querySelectorAll('.dynamic-box');
            if (boxes.length > 0) {
                boxes[boxes.length - 1].remove();
            }
        };
    }

    // --- 待办事项应用 ---
    let todos = [];

    const addTodoBtn = document.querySelector('[onclick="addTodo()"]');
    if (addTodoBtn) {
        window.addTodo = function() {
            const input = document.getElementById('todo-input');
            if (!input) return;
            
            const text = input.value.trim();
            
            if (text === '') {
                alert('请输入待办事项！');
                return;
            }
            
            // 添加到数组
            todos.push({
                id: Date.now(),
                text: text,
                completed: false
            });
            
            input.value = '';
            renderTodos();
        };

        window.toggleTodo = function(id) {
            todos = todos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
            renderTodos();
        };

        window.deleteTodo = function(id) {
            todos = todos.filter(todo => todo.id !== id);
            renderTodos();
        };

        function renderTodos() {
            const list = document.getElementById('todo-list');
            const count = document.getElementById('todo-count');
            
            if (!list || !count) return;
            
            list.innerHTML = '';
            todos.forEach(todo => {
                const li = document.createElement('li');
                li.style.cssText = 'margin: 5px 0; padding: 8px; background: var(--light); border-radius: 4px; display: flex; justify-content: space-between; align-items: center;';
                li.innerHTML = `
                    <span style="text-decoration: ${todo.completed ? 'line-through' : 'none'}; flex: 1">
                        ${todo.text}
                    </span>
                    <div>
                        <button onclick="toggleTodo(${todo.id})" style="margin-right: 5px; padding: 4px 8px; font-size: 12px;">
                            ${todo.completed ? '撤销' : '完成'}
                        </button>
                        <button onclick="deleteTodo(${todo.id})" style="padding: 4px 8px; font-size: 12px;">删除</button>
                    </div>
                `;
                list.appendChild(li);
            });
            
            count.textContent = todos.length;
        }

        // 初始化待办事项
        renderTodos();

        // 监听回车键
        const todoInput = document.getElementById('todo-input');
        if (todoInput) {
            todoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') addTodo();
            });
        }
    }

    // --- 年龄输入回车键监听 ---
    const ageInput = document.getElementById('age-input');
    if (ageInput) {
        ageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const checkBtn = document.querySelector('[onclick="checkAge()"]');
                if (checkBtn) checkBtn.click();
            }
        });
    }

    console.log('JavaScript基础教程交互功能已加载完成！');
});