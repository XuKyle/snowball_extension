/**
 * 监听页面地址，判断是否为目标格式（两个数字段，否则不执行）
 * 隐藏页面指定元素，让页面更纯净
 */

function checkUrlAndClean() {
    const pathMatch = window.location.pathname.match(/^\/\d+\/\d+$/);
    if (!pathMatch) return;

    document.querySelectorAll('.user__col--lf').forEach(node => node.style.display = "none");
    document.querySelectorAll('.home__col--rt').forEach(node => node.style.display = "none");
}

checkUrlAndClean();
