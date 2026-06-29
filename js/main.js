document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeBtn');
    const root = document.documentElement;
    if (!themeBtn) {
        console.warn('主题切换按钮未找到，脚本已安全退出。');
        return;
    }

    // 简单的主题色切换功能
    themeBtn.addEventListener('click', () => {
        const currentColor = getComputedStyle(root).getPropertyValue('--primary-color').trim();
        const newColor = currentColor === '#2563eb' ? '#dc2626' : '#2563eb';

        root.style.setProperty('--primary-color', newColor);
        console.log(`主题色已切换为: ${newColor}`);
    });

    console.log('✅ 网站脚本加载成功！');
});