/**
 * 对雪球主页内容卡片，增强点击特性
 * 将 <div class="timeline__item__main"> 变为“整块可点击”,
 * 点击后跳转到内部 <a class="date-and-source"> 指定的页面
 */
function enhanceTimelineClick() {
    // 获取所有内容卡片
    document.querySelectorAll('.timeline__item__main').forEach(container => {
        const dateLink = container.querySelector('.date-and-source');
        if (!dateLink) return;
        let rawHref = dateLink.getAttribute('href');
        if (!rawHref || rawHref.startsWith('http')) return;

        // 构造新的链接
        const fullHref = `https://xueqiu.com${rawHref}`;
        // 更新 dateLink 的 href
        dateLink.setAttribute('href', fullHref);

        // 整个卡片添加点击事件
        // 只允许点击一次（避免事件叠加），可设置自定义属性做标记
        if (!container.__enhanced) {
            container.style.cursor = "pointer";
            container.addEventListener('click', function(e) {
                // 如果是点击到某些a标签，放行原跳转（比如用户名等）
                if (e.target.tagName === 'A' && e.target !== dateLink) return;
                window.open(fullHref, '_blank');
            });
            container.__enhanced = true; // 避免多次绑定
        }
    });
}

// 首次运行
enhanceTimelineClick();

// 若页面动态加载内容（如瀑布流），需定期再执行一次
setInterval(enhanceTimelineClick, 2000);