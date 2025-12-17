// 处理封面点击，进入主界面
document.addEventListener('DOMContentLoaded', function() {
    const coverScreen = document.getElementById('coverScreen');
    const mainContent = document.getElementById('mainContent');
    
    // 点击封面任意位置进入主界面
    coverScreen.addEventListener('click', function() {
        // 淡出封面
        coverScreen.style.transition = 'opacity 0.5s ease-out';
        coverScreen.style.opacity = '0';
        
        // 延迟显示主界面，实现平滑过渡
        setTimeout(function() {
            coverScreen.style.display = 'none';
            mainContent.style.display = 'block';
            document.body.style.overflow = 'auto';
            
            // 淡入主界面
            mainContent.style.opacity = '0';
            mainContent.style.transition = 'opacity 0.5s ease-in';
            setTimeout(function() {
                mainContent.style.opacity = '1';
            }, 10);
        }, 500);
    });
    
    // 处理一级标题点击，显示对应模块内容
    const navItems = document.querySelectorAll('.nav-item');
    const contentArea = document.getElementById('contentArea');
    
    // 一级标题点击事件
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // 移除所有项目的活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            // 添加当前项目的活动状态
            this.classList.add('active');
            
            // 获取模块ID
            const moduleId = this.getAttribute('data-module');
            const moduleContent = document.getElementById(moduleId + '-content');
            
            if (moduleContent) {
                // 克隆内容并显示
                contentArea.innerHTML = '';
                const clonedContent = moduleContent.cloneNode(true);
                clonedContent.style.display = 'block';
                contentArea.appendChild(clonedContent);
                
                // 初始化二级标题点击事件
                initSubtitleLinks(clonedContent);
            }
        });
    });
    
    // 初始化二级标题点击事件
    function initSubtitleLinks(container) {
        const subtitleLinks = container.querySelectorAll('.subtitle-link');
        const contentSections = container.querySelectorAll('.content-section');
        
        subtitleLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // 移除所有活动状态
                subtitleLinks.forEach(l => l.classList.remove('active'));
                contentSections.forEach(s => s.classList.remove('active'));
                
                // 添加当前活动状态
                this.classList.add('active');
                
                // 显示对应的内容
                const targetId = this.getAttribute('data-target');
                const targetSection = container.querySelector('#' + targetId);
                if (targetSection) {
                    targetSection.classList.add('active');
                }
            });
        });
        
        // 默认显示第一个内容
        if (subtitleLinks.length > 0 && contentSections.length > 0) {
            subtitleLinks[0].classList.add('active');
            contentSections[0].classList.add('active');
        }
    }
});
