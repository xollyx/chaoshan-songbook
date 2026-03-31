// 导航栏功能
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 移动端菜单切换
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接时关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 考虑固定导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // 滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 为需要动画的元素添加观察
    const animateElements = document.querySelectorAll('.feature-card, .gallery-item, .timeline-item, .about-text, .about-image');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 表单提交处理
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // 简单的表单验证
            if (!name || !email || !message) {
                showNotification('请填写所有必填字段', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('请输入有效的邮箱地址', 'error');
                return;
            }
            
            // 模拟表单提交
            showNotification('消息发送成功！我们会尽快回复您。', 'success');
            this.reset();
        });
    }

    // 邮箱验证函数
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 返回顶部按钮
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #d4af37;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(backToTop);
    
    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    // 返回顶部功能
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 鼠标悬停效果
    const cards = document.querySelectorAll('.feature-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // 时间轴动画
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserver.observe(item);
    });

    // 加载动画
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // 社交链接点击处理
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('功能开发中，敬请期待！', 'info');
        });
    });

    // 通知
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#2196F3'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${colors[type] || '#333'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // 作品展示：曲目清单 + 播放界面
    const WORKS = [
        // 潮汕风情
        { category: '潮汕风情', title: '出花园', audio: '潮汕风情-出花园.mp3', lyric: '潮汕风情-出花园.md' },
        { category: '潮汕风情', title: '嵌瓷大师卢芝高', audio: '潮汕风情-嵌瓷大师卢芝高.mp3', lyric: '潮汕风情-嵌瓷大师卢芝高.md' },
        { category: '潮汕风情', title: '欢欢喜喜过大年', audio: '潮汕风情-欢欢喜喜过大年.mp3', lyric: '潮汕风情-欢欢喜喜过大年.md' },
        { category: '潮汕风情', title: '正月十五闹元宵', audio: '潮汕风情-正月十五闹元宵.mp3', lyric: '潮汕风情-正月十五闹元宵.md' },
        { category: '潮汕风情', title: '汕头牛肉丸出名', audio: '潮汕风情-汕头牛肉丸出名.mp3', lyric: '潮汕风情-汕头牛肉丸出名.md' },

        // 古韵新声
        { category: '古韵新声', title: '人人来当志愿者', audio: '古韵新声-人人来当志愿者.mp3', lyric: '古韵新声-人人来当志愿者.md' },
        { category: '古韵新声', title: '年轻市长沦为阶下囚', audio: '古韵新声-年轻市长沦为阶下囚.mp3', lyric: '古韵新声-年轻市长沦为阶下囚.md' },
        { category: '古韵新声', title: '摘星英雄今归来', audio: '古韵新声-摘星英雄今归来.mp3', lyric: '古韵新声-摘星英雄今归来.md' },
        { category: '古韵新声', title: '爷爷嬷嬷来打针', audio: '古韵新声-爷爷嬷嬷来打针.mp3', lyric: '古韵新声爷爷嬷嬷来打针.md' },
        { category: '古韵新声', title: '金平“百千万工程”开新篇', audio: '古韵新声-金平“百千万工程”开新篇.mp3', lyric: '古韵新声-金平“百千万工程”开新篇.md' },

        // 乡愁记忆
        { category: '乡愁记忆', title: '赤子千里回乡来', audio: null, lyric: '乡愁记忆-赤子千里回乡来.md' },
        { category: '乡愁记忆', title: '今日续走侨批路', audio: null, lyric: '乡愁记忆-今日续走侨批路.md' },
        { category: '乡愁记忆', title: '徐世元办学', audio: null, lyric: '乡愁记忆-徐世元办学.md' },
        { category: '乡愁记忆', title: '侨批情', audio: '乡愁记忆-侨批情.mp3', lyric: '乡愁记忆-侨批情.md' },
        { category: '乡愁记忆', title: '血泪侨批情·引首', audio: '乡愁记忆-血泪侨批情引首.mp3', lyric: '乡愁记忆-血泪侨批情．引首.md' },

        // 生活智慧
        { category: '生活智慧', title: '乌桥外甥陈振勇', audio: null, lyric: '生活智慧-乌桥外甥陈振勇.md' },
        { category: '生活智慧', title: '有件好事唱恁听', audio: null, lyric: '生活智慧-有件好事唱恁听.md' },
        { category: '生活智慧', title: '司马光砸缸', audio: '生活智慧-司马光砸缸.mp3', lyric: '生活智慧-司马光砸缸.md' },
        { category: '生活智慧', title: '孔融让梨', audio: '生活智慧-孔融让梨.mp3', lyric: '生活智慧-孔融让梨.md' },
        { category: '生活智慧', title: '用药安全呾你知', audio: '生活智慧-用药安全呾你.mp3', lyric: '生活智慧-用药安全呾你知.md' }
    ];

    const worksListEl = document.getElementById('worksList');
    const playerViewEl = document.getElementById('playerView');
    const playerBackEl = document.getElementById('playerBack');
    const playerCategoryEl = document.getElementById('playerCategory');
    const playerTitleEl = document.getElementById('playerTitle');
    const audioPlayerEl = document.getElementById('audioPlayer');
    const lyricsContentEl = document.getElementById('lyricsContent');
    const downloadAudioEl = document.getElementById('downloadAudio');
    const worksSearchEl = document.getElementById('worksSearch');
    const lyricsBiggerEl = document.getElementById('lyricsBigger');
    const lyricsSmallerEl = document.getElementById('lyricsSmaller');

    let activeCategory = '潮汕风情';
    let activeQuery = '';

    const tabs = document.querySelectorAll('.works-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.dataset.category;
            if (!category) return;
            activeCategory = category;
            tabs.forEach(t => t.classList.toggle('is-active', t === tab));
            tabs.forEach(t => t.setAttribute('aria-selected', t === tab ? 'true' : 'false'));
            hidePlayer();
            renderWorks();
        });
    });

    if (worksSearchEl) {
        worksSearchEl.addEventListener('input', () => {
            activeQuery = (worksSearchEl.value || '').trim();
            hidePlayer();
            renderWorks();
        });
    }

    if (playerBackEl) {
        playerBackEl.addEventListener('click', () => {
            hidePlayer();
            const y = document.getElementById('gallery')?.offsetTop ?? 0;
            window.scrollTo({ top: Math.max(0, y - 70), behavior: 'smooth' });
        });
    }

    const LYRICS_FONT_STEP = 0.06;
    const LYRICS_FONT_MIN = 0.86;
    const LYRICS_FONT_MAX = 1.32;
    let lyricsFontSize = 1.02;

    function applyLyricsFontSize() {
        document.documentElement.style.setProperty('--lyrics-font-size', `${lyricsFontSize.toFixed(2)}rem`);
    }

    if (lyricsBiggerEl) {
        lyricsBiggerEl.addEventListener('click', () => {
            lyricsFontSize = Math.min(LYRICS_FONT_MAX, lyricsFontSize + LYRICS_FONT_STEP);
            applyLyricsFontSize();
        });
    }

    if (lyricsSmallerEl) {
        lyricsSmallerEl.addEventListener('click', () => {
            lyricsFontSize = Math.max(LYRICS_FONT_MIN, lyricsFontSize - LYRICS_FONT_STEP);
            applyLyricsFontSize();
        });
    }

    applyLyricsFontSize();
    renderWorks();

    function renderWorks() {
        if (!worksListEl) return;

        const items = WORKS
            .filter(w => w.category === activeCategory)
            .filter(w => {
                if (!activeQuery) return true;
                const q = activeQuery.toLowerCase();
                return (w.title || '').toLowerCase().includes(q) || (w.category || '').toLowerCase().includes(q);
            });

        if (!items.length) {
            worksListEl.innerHTML = `
                <div class="works-empty">
                    <strong>没有找到匹配作品。</strong><br/>
                    你可以换一个板块，或清空搜索关键词再试。
                </div>
            `;
            return;
        }

        worksListEl.innerHTML = items.map(w => workCardHTML(w)).join('');
        worksListEl.querySelectorAll('[data-work-key]').forEach(btn => {
            const activate = () => {
                const key = btn.getAttribute('data-work-key');
                const work = key ? findWorkByKey(key) : null;
                if (!work) return;
                showPlayer(work);
            };

            btn.addEventListener('click', activate);
            btn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate();
                }
            });
        });
    }

    function workKey(w) {
        return encodeURIComponent(`${w.category}__${w.title}`);
    }

    function findWorkByKey(key) {
        const decoded = decodeURIComponent(key);
        const [category, title] = decoded.split('__');
        return WORKS.find(w => w.category === category && w.title === title) || null;
    }

    function workCardHTML(w) {
        const hasAudio = !!w.audio;
        const hasLyric = !!w.lyric;
        const badge = hasAudio ? '音频可播' : '仅歌词';
        const sub = hasLyric ? '点击进入播放/阅读界面' : '歌词未配置';
        const action = hasAudio ? '进入播放' : '阅读歌词';

        return `
            <div class="work-card" data-work-key="${workKey(w)}" role="button" tabindex="0" aria-label="${w.category} - ${w.title}">
                <div class="work-topline">
                    <h4 class="work-title">${escapeHTML(w.title)}</h4>
                    <span class="work-badge">${badge}</span>
                </div>
                <p class="work-sub">${escapeHTML(sub)}</p>
                <div class="work-actions">
                    <i class="fas fa-play" aria-hidden="true"></i>
                    <span>${escapeHTML(action)}</span>
                </div>
            </div>
        `;
    }

    async function showPlayer(work) {
        if (!playerViewEl || !playerCategoryEl || !playerTitleEl || !lyricsContentEl || !audioPlayerEl) return;

        playerCategoryEl.textContent = work.category;
        playerTitleEl.textContent = work.title;

        // 音频
        if (work.audio) {
            audioPlayerEl.src = work.audio;
            audioPlayerEl.removeAttribute('disabled');
            if (downloadAudioEl) {
                downloadAudioEl.href = work.audio;
                downloadAudioEl.style.display = '';
            }
        } else {
            audioPlayerEl.removeAttribute('src');
            audioPlayerEl.load();
            if (downloadAudioEl) {
                downloadAudioEl.removeAttribute('href');
                downloadAudioEl.style.display = 'none';
            }
        }

        lyricsContentEl.textContent = '正在加载歌词…';
        if (work.lyric) {
            try {
                const res = await fetch(work.lyric, { cache: 'no-store' });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const text = await res.text();
                const trimmed = text.trim();
                if (!trimmed) {
                    lyricsContentEl.textContent = '（歌词文件为空）';
                } else {
                    lyricsContentEl.textContent = trimmed;
                }
            } catch (err) {
                const isFileProtocol = typeof location !== 'undefined' && location.protocol === 'file:';
                lyricsContentEl.textContent = isFileProtocol
                    ? '歌词加载失败：你可能是直接双击用 file:// 打开网页，浏览器会拦截读取本地歌词文件。\n\n解决方法：请用本地服务器方式打开（例如在该文件夹运行：python -m http.server 5173），然后访问 http://127.0.0.1:5173/index.html 。'
                    : '歌词加载失败。请确认歌词文件与网页位于同一文件夹，且文件名完全一致。';
                showNotification('歌词加载失败（请检查文件名/路径）', 'error');
            }
        } else {
            lyricsContentEl.textContent = '（未找到对应歌词文件）';
        }

        // 切换视图
        playerViewEl.hidden = false;
        if (worksListEl) worksListEl.style.display = 'none';

        const rect = playerViewEl.getBoundingClientRect();
        const top = rect.top + window.scrollY - 90;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }

    function hidePlayer() {
        if (playerViewEl) playerViewEl.hidden = true;
        if (worksListEl) worksListEl.style.display = '';
        if (audioPlayerEl) {
            try { audioPlayerEl.pause(); } catch (_) {}
        }
    }

    function escapeHTML(str) {
        return String(str ?? '')
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');
    }
});
