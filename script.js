/**
 * SarahOS - Main Application Logic
 * Windows XP Style - COMPLETE FIXED VERSION WITH 10 WALLPAPERS & CUSTOM MUSIC
 */

console.log('Script loaded');

// ============================================
// ERROR HANDLING
// ============================================

window.onerror = function(msg, url, line, col, error) {
    console.error('Error:', msg);
    var boot = document.getElementById('boot');
    if (boot && boot.style.display !== 'none') {
        boot.innerHTML = `
            <div style="color:#ff6b6b;text-align:center;padding:20px;max-width:400px;">
                <h3 style="color:#fff;margin-bottom:10px;">⚠️ Error</h3>
                <p style="font-size:12px;color:#aaa;margin-bottom:10px;">${msg}</p>
                <button onclick="location.reload()" style="padding:8px 20px;background:#333;color:#fff;border:1px solid #666;border-radius:4px;cursor:pointer;">
                    Reload
                </button>
            </div>
        `;
    }
    return true;
};

// ============================================
// SOUND EFFECTS - Windows XP Style
// ============================================

var audioCtx = null;

function getAudioContext() {
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch(e) {
            console.log('AudioContext not supported');
        }
    }
    return audioCtx;
}

function playBeep(frequency, duration, volume, type) {
    try {
        var ctx = getAudioContext();
        if (!ctx) return;
        
        var oscillator = ctx.createOscillator();
        var gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.frequency.value = frequency || 440;
        oscillator.type = type || 'sine';
        gainNode.gain.value = volume || 0.15;
        
        oscillator.start();
        setTimeout(function() {
            oscillator.stop();
        }, duration || 200);
    } catch(e) {
        // Silently fail
    }
}

function playSound(soundFile) {
    try {
        var audio = new Audio('assets/sounds/' + soundFile);
        audio.volume = 0.3;
        audio.play().catch(function(e) {
            playFallbackSound(soundFile);
        });
    } catch(e) {
        playFallbackSound(soundFile);
    }
}

function playFallbackSound(soundFile) {
    var sounds = {
        'windows-xp-startup.wav': { freq: 523, dur: 300, vol: 0.2, type: 'sine' },
        'windows-xp-shutdown.wav': { freq: 392, dur: 400, vol: 0.15, type: 'sine' },
        'windows-xp-open.wav': { freq: 440, dur: 150, vol: 0.15, type: 'sine' },
        'windows-xp-close.wav': { freq: 330, dur: 150, vol: 0.15, type: 'sine' },
        'windows-xp-minimize.wav': { freq: 523, dur: 100, vol: 0.1, type: 'sine' },
        'windows-xp-maximize.wav': { freq: 659, dur: 100, vol: 0.1, type: 'sine' },
        'windows-xp-error.wav': { freq: 220, dur: 300, vol: 0.2, type: 'sawtooth' }
    };
    
    var sound = sounds[soundFile];
    if (sound) {
        playBeep(sound.freq, sound.dur, sound.vol, sound.type);
    } else {
        playBeep(440, 200, 0.15, 'sine');
    }
}

function playStartupSound() {
    playSound('windows-xp-startup.wav');
}

function playShutdownSound() {
    playSound('windows-xp-shutdown.wav');
}

function playWindowOpenSound() {
    playSound('windows-xp-open.wav');
}

function playWindowCloseSound() {
    playSound('windows-xp-close.wav');
}

function playErrorSound() {
    playSound('windows-xp-error.wav');
}

function playMinimizeSound() {
    playSound('windows-xp-minimize.wav');
}

function playMaximizeSound() {
    playSound('windows-xp-maximize.wav');
}

// ============================================
// STATE
// ============================================

var OS = document.getElementById('os');
var zIndex = 100;
var activeWindows = {};
var dragState = null;
var currentWallpaper = 'luna'; // DEFAULT: w2.jfif (Luna Blue)
var iconOrder = [];

// ============================================
// INITIALIZATION
// ============================================

function initOS() {
    console.log('Initializing OS...');
    renderDesktopIcons();
    startClock();
    bootSequence();
}

// ============================================
// BOOT SEQUENCE - OPENS ABOUT ME
// ============================================

function bootSequence() {
    console.log('Boot sequence started');
    var bar = document.getElementById('boot-bar');
    var boot = document.getElementById('boot');
    
    if (!bar || !boot) {
        console.error('Boot elements not found!');
        return;
    }
    
    setTimeout(function() {
        bar.style.width = '100%';
        bar.style.transition = 'width 2.2s ease';
    }, 100);
    
    setTimeout(function() {
        console.log('Boot complete');
        playStartupSound();
        
        boot.style.transition = 'opacity 0.7s ease';
        boot.style.opacity = '0';
        
        setTimeout(function() {
            boot.style.display = 'none';
            var desktop = document.getElementById('desktop');
            var taskbar = document.getElementById('taskbar');
            
            if (desktop) desktop.style.display = 'block';
            if (taskbar) taskbar.style.display = 'flex';
            
            // ===== FIX: Set default wallpaper on first load =====
            try {
                var saved = localStorage.getItem('sarahos-wallpaper');
                if (saved) {
                    setWallpaper(saved);
                } else {
                    // DEFAULT: w2.jfif (Luna Blue)
                    setWallpaper('luna');
                }
            } catch(e) {
                // DEFAULT: w2.jfif (Luna Blue)
                setWallpaper('luna');
            }
            
            setTimeout(function() {
                openWindow('about');
            }, 300);
        }, 700);
    }, 2400);
}

// ============================================
// CLOCK & DATE
// ============================================

function startClock() {
    function updateClock() {
        var now = new Date();
        
        var clock = document.getElementById('clock');
        if (clock) {
            var hours = now.getHours();
            var minutes = now.getMinutes();
            var ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            clock.textContent = hours + ':' + minutes + ' ' + ampm;
        }
        
        var date = document.getElementById('date');
        if (date) {
            var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            var dayName = days[now.getDay()];
            var monthName = months[now.getMonth()];
            var dayNum = now.getDate();
            var year = now.getFullYear();
            date.textContent = dayName + ', ' + monthName + ' ' + dayNum + ', ' + year;
        }
    }
    updateClock();
    setInterval(updateClock, 1000);
}

setTimeout(function() {
    var clockContainer = document.getElementById('clock-container');
    if (clockContainer) {
        clockContainer.addEventListener('click', function() {
            openWindow('contact');
        });
        clockContainer.style.cursor = 'pointer';
    }
}, 100);

// ============================================
// START MENU
// ============================================

function toggleStartMenu() {
    var menu = document.getElementById('start-menu');
    if (menu) menu.classList.toggle('open');
}

function closeStartMenu() {
    var menu = document.getElementById('start-menu');
    if (menu) menu.classList.remove('open');
}

document.addEventListener('click', function(e) {
    var menu = document.getElementById('start-menu');
    var btn = document.getElementById('start-btn');
    if (menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) {
        closeStartMenu();
    }
});

// ============================================
// DESKTOP ICONS - WITH YOUR OWN PNG ICONS
// ============================================

function renderDesktopIcons() {
    console.log('Rendering desktop icons with custom PNG icons...');
    
    var defaultIcons = [
        { id: 'recycle', label: 'Recycle Bin', icon: 'recycle.png' },
        { id: 'apps', label: 'Apps', icon: 'apps.png' },
        { id: 'music', label: 'Music Player', icon: 'music.png' },
        { id: 'calculator', label: 'Calculator', icon: 'calculator.png' },
        { id: 'paint', label: 'Paint', icon: 'paint.png' },
        { id: 'websites', label: 'Websites', icon: 'websites.png' },
        { id: 'posters', label: 'Posters', icon: 'posters.png' }
    ];
    
    var savedOrder = localStorage.getItem('sarahos-icon-order');
    if (savedOrder) {
        try {
            var parsed = JSON.parse(savedOrder);
            if (Array.isArray(parsed) && parsed.length === defaultIcons.length) {
                iconOrder = parsed;
                renderIcons(parsed);
                return;
            }
        } catch(e) {
            console.log('Could not load saved icon order');
        }
    }
    
    iconOrder = defaultIcons;
    renderIcons(defaultIcons);
}

function renderIcons(icons) {
    var container = document.querySelector('.icons-col');
    if (!container) {
        console.error('Desktop container not found!');
        return;
    }
    
    var html = '';
    for (var i = 0; i < icons.length; i++) {
        var item = icons[i];
        html += `
            <div class="desktop-icon" 
                 ondblclick="openWindow('${item.id}')"
                 draggable="true"
                 data-id="${item.id}"
                 data-index="${i}"
                 ondragstart="dragStart(event)"
                 ondragover="dragOver(event)"
                 ondrop="drop(event)"
                 ondragend="dragEnd(event)">
                <div class="icon-image">
                    <img src="assets/icons/${item.icon}" alt="${item.label}" 
                         style="width:40px;height:40px;object-fit:contain;"
                         onerror="this.style.display='none';this.parentElement.innerHTML='<span style=\\'font-size:32px;color:#fff;\\'>📁</span>'">
                </div>
                <span class="icon-label">${item.label}</span>
            </div>
        `;
    }
    container.innerHTML = html;
}

// ============================================
// DRAG & DROP FUNCTIONS FOR DESKTOP ICONS
// ============================================

var draggedItem = null;
var draggedIndex = null;

function dragStart(event) {
    draggedItem = event.target.closest('.desktop-icon');
    if (!draggedItem) return;
    
    var index = parseInt(draggedItem.getAttribute('data-index'));
    draggedIndex = index;
    
    event.dataTransfer.setData('text/plain', draggedItem.getAttribute('data-id'));
    event.dataTransfer.effectAllowed = 'move';
    
    setTimeout(function() {
        if (draggedItem) {
            draggedItem.style.opacity = '0.5';
            draggedItem.classList.add('dragging');
        }
    }, 0);
}

function dragOver(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    
    var target = event.target.closest('.desktop-icon');
    if (target && target !== draggedItem) {
        document.querySelectorAll('.desktop-icon').forEach(function(el) {
            el.style.border = 'none';
        });
        target.style.border = '2px dashed #fff';
        target.style.borderRadius = '4px';
    }
}

function drop(event) {
    event.preventDefault();
    
    var target = event.target.closest('.desktop-icon');
    if (!target || target === draggedItem) {
        clearDragStyles();
        return;
    }
    
    var targetIndex = parseInt(target.getAttribute('data-index'));
    
    if (draggedIndex !== null && draggedIndex !== targetIndex) {
        var currentOrder = JSON.parse(localStorage.getItem('sarahos-icon-order')) || iconOrder;
        var draggedItemData = currentOrder.splice(draggedIndex, 1)[0];
        currentOrder.splice(targetIndex, 0, draggedItemData);
        
        iconOrder = currentOrder;
        localStorage.setItem('sarahos-icon-order', JSON.stringify(currentOrder));
        renderIcons(currentOrder);
    }
    
    clearDragStyles();
}

function dragEnd(event) {
    clearDragStyles();
    if (draggedItem) {
        draggedItem.style.opacity = '1';
        draggedItem.classList.remove('dragging');
    }
    draggedItem = null;
    draggedIndex = null;
}

function clearDragStyles() {
    document.querySelectorAll('.desktop-icon').forEach(function(el) {
        el.style.border = 'none';
        el.style.opacity = '1';
        el.classList.remove('dragging');
    });
}

function resetIconOrder() {
    localStorage.removeItem('sarahos-icon-order');
    renderDesktopIcons();
    console.log('Icon order reset to default!');
}

// ============================================
// WINDOW MANAGEMENT
// ============================================

function createWindow(id, title, icon, content, width, height) {
    console.log('Creating window:', id);
    
    if (activeWindows[id]) {
        bringToFront(id);
        return;
    }
    
    var pos = getWindowPosition(width, height);
    var x = pos.x;
    var y = pos.y;
    
    var el = document.createElement('div');
    el.className = 'window';
    el.id = 'window-' + id;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.width = width + 'px';
    el.style.height = height + 'px';
    el.style.zIndex = ++zIndex;
    
    el.innerHTML = `
        <div class="window-titlebar" 
             onmousedown="startDrag(event, '${id}')" 
             ontouchstart="startDragTouch(event, '${id}')">
            <span class="window-icon">${icon}</span>
            <span class="window-title">${title}</span>
            <div class="window-controls">
                <button class="win-btn minimize" onclick="minimizeWindow('${id}')">_</button>
                <button class="win-btn maximize" onclick="maximizeWindow('${id}')">□</button>
                <button class="win-btn close" onclick="closeWindow('${id}')">✕</button>
            </div>
        </div>
        <div class="window-body">${content}</div>
    `;
    
    OS.appendChild(el);
    
    activeWindows[id] = {
        element: el,
        title: title,
        isMinimized: false,
        isMaximized: false,
        originalWidth: width,
        originalHeight: height,
        originalX: x,
        originalY: y
    };
    
    playWindowOpenSound();
    
    el.style.transform = 'scale(0.95)';
    el.style.opacity = '0';
    setTimeout(function() {
        el.style.transform = 'scale(1)';
        el.style.opacity = '1';
    }, 10);
    
    updateTaskbar();
}

function closeWindow(id) {
    console.log('Closing window:', id);
    var win = activeWindows[id];
    if (!win) return;
    
    playWindowCloseSound();
    
    var el = win.element;
    el.style.transition = 'transform 0.15s ease, opacity 0.15s ease';
    el.style.transform = 'scale(0.95)';
    el.style.opacity = '0';
    
    setTimeout(function() {
        el.remove();
        delete activeWindows[id];
        updateTaskbar();
    }, 150);
}

function minimizeWindow(id) {
    var win = activeWindows[id];
    if (!win) return;
    
    playMinimizeSound();
    
    win.isMinimized = !win.isMinimized;
    win.element.style.display = win.isMinimized ? 'none' : 'flex';
    updateTaskbar();
}

function maximizeWindow(id) {
    var win = activeWindows[id];
    if (!win) return;
    
    playMaximizeSound();
    
    if (win.isMaximized) {
        win.element.style.left = win.originalX + 'px';
        win.element.style.top = win.originalY + 'px';
        win.element.style.width = win.originalWidth + 'px';
        win.element.style.height = win.originalHeight + 'px';
        win.isMaximized = false;
    } else {
        win.originalX = parseInt(win.element.style.left) || 0;
        win.originalY = parseInt(win.element.style.top) || 0;
        win.originalWidth = parseInt(win.element.style.width) || 400;
        win.originalHeight = parseInt(win.element.style.height) || 300;
        
        win.element.style.left = '0';
        win.element.style.top = '0';
        win.element.style.width = OS.offsetWidth + 'px';
        win.element.style.height = (OS.offsetHeight - 46) + 'px';
        win.isMaximized = true;
    }
}

function bringToFront(id) {
    var win = activeWindows[id];
    if (!win) return;
    
    win.element.style.zIndex = ++zIndex;
    if (win.isMinimized) {
        win.isMinimized = false;
        win.element.style.display = 'flex';
    }
    updateTaskbar();
}

function getWindowPosition(width, height) {
    var count = Object.keys(activeWindows).length;
    var maxX = Math.max(0, OS.offsetWidth - width - 20);
    var maxY = Math.max(0, OS.offsetHeight - height - 60);
    
    return {
        x: Math.min(40 + count * 25, maxX),
        y: Math.min(30 + count * 25, maxY)
    };
}

// ============================================
// DRAG AND DROP FOR WINDOWS
// ============================================

function startDrag(event, id) {
    if (event.target.closest('.window-controls')) return;
    var win = activeWindows[id];
    if (!win || win.isMaximized) return;
    
    bringToFront(id);
    var rect = win.element.getBoundingClientRect();
    
    dragState = {
        id: id,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top
    };
    
    event.preventDefault();
}

function startDragTouch(event, id) {
    if (event.target.closest('.window-controls')) return;
    var win = activeWindows[id];
    if (!win || win.isMaximized) return;
    
    bringToFront(id);
    var touch = event.touches[0];
    var rect = win.element.getBoundingClientRect();
    
    dragState = {
        id: id,
        offsetX: touch.clientX - rect.left,
        offsetY: touch.clientY - rect.top
    };
}

function handleMove(clientX, clientY) {
    if (!dragState) return;
    var win = activeWindows[dragState.id];
    if (!win) return;
    
    var x = Math.max(0, Math.min(clientX - dragState.offsetX, OS.offsetWidth - 60));
    var y = Math.max(0, Math.min(clientY - dragState.offsetY, OS.offsetHeight - 60));
    
    win.element.style.left = x + 'px';
    win.element.style.top = y + 'px';
}

document.addEventListener('mousemove', function(e) {
    handleMove(e.clientX, e.clientY);
});

document.addEventListener('mouseup', function() {
    dragState = null;
});

document.addEventListener('touchmove', function(e) {
    if (dragState) {
        e.preventDefault();
        var touch = e.touches[0];
        handleMove(touch.clientX, touch.clientY);
    }
}, { passive: false });

document.addEventListener('touchend', function() {
    dragState = null;
});

// ============================================
// TASKBAR
// ============================================

function updateTaskbar() {
    var taskbar = document.getElementById('tb-apps');
    if (!taskbar) return;
    
    var keys = Object.keys(activeWindows);
    var html = '';
    
    for (var i = 0; i < keys.length; i++) {
        var id = keys[i];
        var win = activeWindows[id];
        var isActive = !win.isMinimized;
        var icon = win.element.querySelector('.window-icon') ? win.element.querySelector('.window-icon').textContent : '📄';
        var title = win.title.split(' — ')[0];
        
        html += `
            <button class="taskbar-item ${isActive ? 'active' : ''}" 
                    onclick="bringToFront('${id}')">
                <span>${icon}</span>
                <span class="taskbar-title">${title}</span>
            </button>
        `;
    }
    
    taskbar.innerHTML = html;
}

// ============================================
// OPEN WINDOW
// ============================================

function openWindow(id) {
    console.log('Opening window:', id);
    closeStartMenu();
    
    if (typeof PORTFOLIO_DATA === 'undefined') {
        console.error('PORTFOLIO_DATA not found!');
        return;
    }
    
    var content = getWindowContent(id);
    if (!content) {
        console.error('Content not found for:', id);
        return;
    }
    
    var configs = {
        'readme': { title: 'README.txt — Notepad', icon: '📄', width: 330, height: 260 },
        'recycle': { title: 'Recycle Bin', icon: '🗑️', width: 320, height: 320 },
        'apps': { title: 'Apps — My Work', icon: '📱', width: 460, height: 340 },
        'music': { title: 'Music Player', icon: '🎵', width: 450, height: 400 },
        'calculator': { title: 'Calculator', icon: '🧮', width: 240, height: 340 },
        'paint': { title: 'Paint', icon: '🎨', width: 540, height: 400 },
        'about': { title: 'About Me — Notepad', icon: '👤', width: 380, height: 300 },
        'skills': { title: 'Command Prompt', icon: '💻', width: 440, height: 320 },
        'resume': { title: 'Resume — Sara Hussain', icon: '📋', width: 400, height: 380 },
        'contact': { title: 'Contact Me', icon: '📧', width: 370, height: 340 },
        'settings': { title: 'Display Properties', icon: '⚙️', width: 360, height: 340 },
        'websites': { title: 'Websites — My Work', icon: '🌐', width: 480, height: 360 },
        'posters': { title: 'Posters — My Work', icon: '🎨', width: 460, height: 340 }
    };
    
    var cfg = configs[id];
    if (!cfg) {
        console.error('Config not found for:', id);
        return;
    }
    
    createWindow(id, cfg.title, cfg.icon, content, cfg.width, cfg.height);
}

// ============================================
// WINDOW CONTENT
// ============================================

function getWindowContent(id) {
    var data = window.PORTFOLIO_DATA;
    if (!data) {
        return '<div class="window-content">Error: Data not loaded</div>';
    }
    
    switch(id) {
        case 'readme':
            return `
                <div class="window-content notepad">
                    <pre>
Hello.

I'm ${data.user.fullName}

${data.user.title}

${data.user.bio}

Welcome to SarahOS v1.0

─────────────────────────
Double-click a folder on
the desktop to explore
my work.

Or use the Start menu.
─────────────────────────
                    </pre>
                </div>
            `;
            
        case 'recycle':
            var files = ['portfolio_v1.fig', 'portfolio_v2.fig', 'portfolio_final.fig', 
                        'portfolio_final_final.fig', 'portfolio_LAST.fig', 'portfolio_REAL_LAST.fig',
                        'portfolio_FINAL_v2.fig', 'portfolio_REAL_THIS_TIME.fig'];
            var fileHtml = '';
            for (var i = 0; i < files.length; i++) {
                var file = files[i];
                var size = Math.floor(Math.random() * 900 + 100);
                fileHtml += `
                    <div style="display:flex;align-items:center;gap:8px;padding:5px 10px;border-bottom:1px solid #f0f0f0;font-size:11px;">
                        <span>🗑️</span>
                        <span style="flex:1;">${file}</span>
                        <span style="color:#aaa;font-size:10px;">${size} KB</span>
                    </div>
                `;
            }
            return `
                <div style="height:100%;background:#fff;display:flex;flex-direction:column;">
                    <div style="background:#f0f4ff;border-bottom:1px solid #9ab;padding:4px 8px;font-size:10px;color:#444;">
                        🗑️ Recycle Bin — ${files.length} deleted items
                    </div>
                    <div style="flex:1;overflow-y:auto;">
                        ${fileHtml}
                    </div>
                    <div style="padding:8px;font-size:10px;color:#888;text-align:center;font-style:italic;border-top:1px solid #eee;">
                        The process of elimination is its own kind of design.
                    </div>
                </div>
            `;
            
        case 'calculator':
            return `
                <div style="height:100%;background:#ece9d8;display:flex;align-items:center;justify-content:center;padding:4px;">
                    <iframe src="calculator.html" style="width:100%;height:100%;border:none;background:#ece9d8;border-radius:2px;"></iframe>
                </div>
            `;
            
        case 'paint':
            return `
                <div style="height:100%;background:#ece9d8;display:flex;align-items:center;justify-content:center;padding:4px;">
                    <iframe src="paint.html" style="width:100%;height:100%;border:none;background:#ece9d8;border-radius:2px;"></iframe>
                </div>
            `;
            
        case 'music':
            return `
                <div style="padding:20px;height:100%;background:linear-gradient(135deg,#1a1a2e,#16213e);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow-y:auto;">
                    <div style="font-size:48px;margin-bottom:10px;">🎵</div>
                    <h3 style="margin-bottom:15px;color:#fff;">Music Player</h3>
                    
                    <!-- SONG 1: Shape of You - Ed Sheeran -->
                    <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:10px 15px;margin-bottom:8px;width:100%;max-width:350px;display:flex;align-items:center;gap:12px;border-left:3px solid #e74c8c;">
                        <img src="assets/music/song1.jpg" alt="Shape of You" 
                             style="width:40px;height:40px;border-radius:4px;object-fit:cover;"
                             onerror="this.style.display='none';">
                        <div style="flex:1;text-align:left;">
                            <div style="font-size:12px;font-weight:600;color:#fff;">Shape of You</div>
                            <div style="font-size:9px;color:#888;">Ed Sheeran</div>
                        </div>
                        <button onclick="playMusic('song1')" style="background:#e74c8c;color:#fff;border:none;padding:5px 12px;border-radius:15px;cursor:pointer;font-size:11px;">▶</button>
                    </div>
                    
                    <!-- SONG 2: Blinding Lights - The Weeknd -->
                    <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:10px 15px;margin-bottom:8px;width:100%;max-width:350px;display:flex;align-items:center;gap:12px;border-left:3px solid #3498db;">
                        <img src="assets/music/song2.jpg" alt="Blinding Lights" 
                             style="width:40px;height:40px;border-radius:4px;object-fit:cover;"
                             onerror="this.style.display='none';">
                        <div style="flex:1;text-align:left;">
                            <div style="font-size:12px;font-weight:600;color:#fff;">Blinding Lights</div>
                            <div style="font-size:9px;color:#888;">The Weeknd</div>
                        </div>
                        <button onclick="playMusic('song2')" style="background:#3498db;color:#fff;border:none;padding:5px 12px;border-radius:15px;cursor:pointer;font-size:11px;">▶</button>
                    </div>
                    
                    <!-- SONG 3: Bohemian Rhapsody - Queen -->
                    <div style="background:rgba(255,255,255,0.05);border-radius:8px;padding:10px 15px;margin-bottom:8px;width:100%;max-width:350px;display:flex;align-items:center;gap:12px;border-left:3px solid #2ecc71;">
                        <img src="assets/music/song3.jpg" alt="Bohemian Rhapsody" 
                             style="width:40px;height:40px;border-radius:4px;object-fit:cover;"
                             onerror="this.style.display='none';">
                        <div style="flex:1;text-align:left;">
                            <div style="font-size:12px;font-weight:600;color:#fff;">Bohemian Rhapsody</div>
                            <div style="font-size:9px;color:#888;">Queen</div>
                        </div>
                        <button onclick="playMusic('song3')" style="background:#2ecc71;color:#fff;border:none;padding:5px 12px;border-radius:15px;cursor:pointer;font-size:11px;">▶</button>
                    </div>
                    
                    <!-- Controls -->
                    <div style="display:flex;gap:10px;margin-top:10px;">
                        <button onclick="pauseMusic()" style="background:#333;color:#fff;border:none;padding:6px 20px;border-radius:20px;cursor:pointer;font-size:12px;">⏸ Pause</button>
                        <button onclick="stopMusic()" style="background:#c83030;color:#fff;border:none;padding:6px 20px;border-radius:20px;cursor:pointer;font-size:12px;">⏹ Stop</button>
                    </div>
                    
                    <div style="background:rgba(255,255,255,0.05);padding:6px 15px;border-radius:8px;margin-top:8px;width:100%;max-width:350px;">
                        <span id="music-status" style="font-size:10px;color:#888;">⏸ Not playing</span>
                    </div>
                    <p style="font-size:8px;color:#444;margin-top:6px;">Add music files to assets/music/</p>
                </div>
            `;
            
        case 'about':
            return `
                <div class="window-content about">
                    <h2>${data.user.fullName}</h2>
                    <p class="title">${data.user.title}</p>
                    <div class="bio">${data.user.bio}</div>
                    <div class="social-links">
                        <a href="mailto:${data.user.email}">📧 ${data.user.email}</a>
                        <a href="${data.user.github}" target="_blank">🐙 GitHub</a>
                        <a href="${data.user.linkedin}" target="_blank">🔗 LinkedIn</a>
                    </div>
                </div>
            `;
            
        case 'skills':
            var skillsHtml = '';
            for (var i = 0; i < data.skills.length; i++) {
                var skill = data.skills[i];
                skillsHtml += `
                    <div class="skill-row">
                        <span class="skill-name">${skill.name}</span>
                        <div class="skill-bar">
                            <div class="skill-fill" style="width: ${skill.percentage}%"></div>
                        </div>
                        <span class="skill-percent">${skill.percentage}%</span>
                    </div>
                `;
            }
            return `
                <div class="window-content skills">
                    <h3 style="margin-bottom:8px;">Core Competencies</h3>
                    ${skillsHtml}
                </div>
            `;
            
        case 'resume':
            var expHtml = '';
            for (var i = 0; i < data.resume.experience.length; i++) {
                var exp = data.resume.experience[i];
                expHtml += `
                    <div class="experience-item">
                        <h4>${exp.title}</h4>
                        <p class="company">${exp.company} — ${exp.period}</p>
                        <p style="font-size:11px;color:#555;">${exp.description}</p>
                    </div>
                `;
            }
            
            var eduHtml = '';
            for (var i = 0; i < data.resume.education.length; i++) {
                var edu = data.resume.education[i];
                eduHtml += `
                    <div class="education-item">
                        <h4>${edu.degree}</h4>
                        <p style="font-size:11px;color:#666;">${edu.institution} — ${edu.period}</p>
                        <p style="font-size:11px;color:#555;">${edu.description}</p>
                    </div>
                `;
            }
            
            return `
                <div class="window-content resume">
                    <div class="resume-header">
                        <h2>${data.user.fullName}</h2>
                        <p>${data.user.title}</p>
                        <div class="contact-info">
                            <span>📧 ${data.user.email}</span>
                            <span>📱 ${data.user.phone || ''}</span>
                            <span>🐙 ${data.user.github}</span>
                        </div>
                    </div>
                    
                    <h3 style="margin:12px 0 4px;">Experience</h3>
                    ${expHtml}
                    
                    <h3 style="margin:12px 0 4px;">Education</h3>
                    ${eduHtml}
                    
                    <div style="margin-top:12px;border-top:1px solid #eee;padding-top:10px;">
                        <p style="font-size:10px;color:#666;">
                            <strong>Languages:</strong> ${data.resume.additional.languages.join(', ')}
                        </p>
                        <p style="font-size:10px;color:#666;">
                            <strong>Interests:</strong> ${data.resume.additional.interests.join(', ')}
                        </p>
                    </div>
                    
                    <a href="assets/resume.pdf" target="_blank" style="text-decoration:none;display:block;margin-top:8px;">
                        <button class="download-btn" style="width:100%;cursor:pointer;background:#1e54c0;">
                            📄 View Resume (Opens in New Tab)
                        </button>
                    </a>
                    
                    <a href="assets/resume.pdf" download style="text-decoration:none;display:block;margin-top:4px;">
                        <button class="download-btn" style="width:100%;cursor:pointer;background:#2d8a1a;">
                            ⬇ Download PDF
                        </button>
                    </a>
                </div>
            `;
            
        case 'contact':
            return `
                <div class="window-content contact">
                    <div style="padding:20px;">
                        <h3 style="margin-bottom:15px;text-align:center;">📧 Contact Me</h3>
                        <p style="margin-bottom:15px;color:#666;text-align:center;">Email me directly using your email client:</p>
                        
                        <div style="background:#f0f4ff;padding:15px;border-radius:4px;text-align:center;margin-bottom:15px;border:1px solid #d0d8e8;">
                            <a href="mailto:sarahhussainn027@gmail.com" style="color:#1e54c0;font-size:16px;font-weight:600;text-decoration:none;">
                                sarahhussainn027@gmail.com
                            </a>
                        </div>
                        
                        <a href="mailto:sarahhussainn027@gmail.com?subject=Portfolio%20Inquiry&body=Hello%20Sara%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20talk%20about..." 
                           style="text-decoration:none;display:block;">
                            <button class="send-btn" style="width:100%;padding:12px;font-size:14px;cursor:pointer;">
                                📧 Send Email
                            </button>
                        </a>
                        
                        <p style="margin-top:10px;font-size:10px;color:#888;text-align:center;">
                            Your default email app will open with a pre-filled message.
                        </p>
                    </div>
                </div>
            `;
            
        case 'settings':
            var wpHtml = '';
            for (var i = 0; i < data.wallpapers.length; i++) {
                var wp = data.wallpapers[i];
                var selected = currentWallpaper === wp.id ? ' selected' : '';
                
                // Use the actual image for preview
                var previewStyle = "background: url('" + wp.file + "') center/cover no-repeat;";
                
                wpHtml += `
                    <div class="wallpaper-card${selected}" onclick="setWallpaper('${wp.id}')">
                        <div class="wallpaper-preview" style="${previewStyle}"></div>
                        <span>${wp.name}</span>
                    </div>
                `;
            }
            return `
                <div class="window-content settings">
                    <h3 style="margin-bottom:8px;">Wallpaper</h3>
                    <div class="wallpaper-grid">
                        ${wpHtml}
                    </div>
                    <p style="font-size:9px;color:#888;margin-top:8px;">Click a wallpaper to apply it</p>
                    
                    <hr style="margin:12px 0;border-color:#ddd;">
                    
                    <button onclick="resetIconOrder()" style="background:#333;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer;font-size:11px;width:100%;">
                        🔄 Reset Desktop Icon Order
                    </button>
                </div>
            `;
            
        case 'websites':
            return renderProjects(data.projects.websites, 'Websites');
            
        case 'posters':
            return renderProjects(data.projects.posters, 'Posters', true);
            
        case 'apps':
            return renderProjects(data.projects.apps, 'Apps');
            
        default:
            return '<div class="window-content">Content not found</div>';
    }
}

// ============================================
// PROJECT RENDERER
// ============================================

function renderProjects(projects, title, isPoster) {
    isPoster = isPoster || false;
    
    if (!projects || projects.length === 0) {
        return `
            <div class="xp-explorer">
                <div class="xp-toolbar">
                    <button class="xp-btn-tool">◀ Back</button>
                    <button class="xp-btn-tool">▶ Forward</button>
                    <button class="xp-btn-tool">📁 Up</button>
                    <input class="addr-bar" value="My Work\\${title}" readonly>
                </div>
                <div class="xp-main-area">
                    <div class="xp-sidebar">
                        <h3>File Tasks</h3>
                        <span class="xp-sidebar-link">📁 New Folder</span>
                        <h3 style="margin-top:8px;">Other Places</h3>
                        <span class="xp-sidebar-link">🏠 My Work</span>
                    </div>
                    <div class="xp-files" style="justify-content:center;align-items:center;color:#999;font-size:12px;">
                        No ${title.toLowerCase()} yet. Coming soon!
                    </div>
                </div>
                <div class="xp-statusbar">0 objects</div>
            </div>
        `;
    }
    
    var filesHtml = '';
    for (var i = 0; i < projects.length; i++) {
        var proj = projects[i];
        var color = isPoster ? '#e05' : '#4a6fb8';
        var label = isPoster ? 'Ps' : 'W';
        var ext = isPoster ? '.psd' : '.html';
        var onclick = isPoster ? "openPoster('" + proj.id + "')" : "openProject('" + proj.id + "')";
        
        filesHtml += `
            <div class="xp-file" ondblclick="${onclick}">
                <svg width="36" height="36" viewBox="0 0 36 36">
                    <rect x="2" y="2" width="14" height="14" rx="2" fill="${color}" opacity="0.9"/>
                    <text x="3" y="13" font-size="9" fill="#fff" font-weight="bold">${label}</text>
                    <rect x="4" y="18" width="28" height="16" rx="2" fill="#1a1a2e" stroke="#555" stroke-width="1"/>
                </svg>
                <p>${proj.title + ext}</p>
            </div>
        `;
    }
    
    return `
        <div class="xp-explorer">
            <div class="xp-toolbar">
                <button class="xp-btn-tool">◀ Back</button>
                <button class="xp-btn-tool">▶ Forward</button>
                <button class="xp-btn-tool">📁 Up</button>
                <input class="addr-bar" value="My Work\\${title}" readonly>
            </div>
            <div class="xp-main-area">
                <div class="xp-sidebar">
                    <h3>File Tasks</h3>
                    <span class="xp-sidebar-link">📁 New Folder</span>
                    <span class="xp-sidebar-link">${isPoster ? '🖼️ View Slideshow' : '📤 Export'}</span>
                    <h3 style="margin-top:8px;">Other Places</h3>
                    <span class="xp-sidebar-link">🏠 My Work</span>
                    <span class="xp-sidebar-link">🖥️ Desktop</span>
                </div>
                <div class="xp-files">
                    ${filesHtml}
                </div>
            </div>
            <div class="xp-statusbar">${projects.length} objects</div>
        </div>
    `;
}

// ============================================
// PROJECT OPENERS
// ============================================

function openProject(id) {
    console.log('Opening project:', id);
    var data = window.PORTFOLIO_DATA;
    if (!data) return;
    
    var proj = null;
    for (var i = 0; i < data.projects.websites.length; i++) {
        if (data.projects.websites[i].id === id) {
            proj = data.projects.websites[i];
            break;
        }
    }
    if (!proj) return;
    
    var techHtml = '';
    if (proj.tech) {
        for (var i = 0; i < proj.tech.length; i++) {
            techHtml += '<span style="background:#dce8ff;color:#1e3080;font-size:9px;padding:2px 6px;border-radius:2px;border:1px solid #9ab;">' + proj.tech[i] + '</span>';
        }
    }
    
    var content = `
        <div style="padding:14px;height:100%;overflow-y:auto;background:#f5f5f5;">
            <div style="background:#fff;border-radius:4px;padding:10px;margin-bottom:10px;box-shadow:0 1px 4px rgba(0,0,0,0.1);">
                <img src="${proj.image}" alt="${proj.title}" 
                     style="width:100%;height:auto;max-height:200px;object-fit:contain;border-radius:4px;"
                     onerror="this.style.display='none';this.parentElement.innerHTML='<div style=\\'padding:20px;text-align:center;color:#999;\\'><span style=\\'font-size:32px;\\'>🌐</span><br>Image not available<br><span style=\\'font-size:10px;color:#ccc;\\'>${proj.image}</span></div>'">
            </div>
            
            <div style="background:#fff;border-radius:4px;padding:15px;margin-bottom:10px;box-shadow:0 1px 4px rgba(0,0,0,0.1);">
                <h2 style="font-size:16px;color:#1a1a3a;margin-bottom:2px;">${proj.title}</h2>
                <p style="font-size:11px;color:#666;margin-bottom:8px;">${proj.subtitle || ''}</p>
                <p style="font-size:12px;color:#333;line-height:1.6;">${proj.description}</p>
                <div style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0;">
                    ${techHtml}
                </div>
            </div>
            
            ${proj.challenge ? `
            <div style="background:#fff;border-radius:4px;padding:15px;margin-bottom:10px;box-shadow:0 1px 4px rgba(0,0,0,0.1);">
                <p style="font-size:11px;font-weight:600;color:#1a1a3a;">💡 Challenge:</p>
                <p style="font-size:11px;color:#555;margin-bottom:6px;">${proj.challenge}</p>
                <p style="font-size:11px;font-weight:600;color:#1a1a3a;">✅ Solution:</p>
                <p style="font-size:11px;color:#555;">${proj.solution}</p>
            </div>
            ` : ''}
            
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a href="${proj.link}" target="_blank" style="flex:1;text-decoration:none;">
                    <button class="download-btn" style="width:100%;cursor:pointer;background:#1e54c0;">
                        🔗 Visit Website
                    </button>
                </a>
                <a href="${proj.github}" target="_blank" style="flex:1;text-decoration:none;">
                    <button class="download-btn" style="width:100%;cursor:pointer;background:#333;">
                        🐙 GitHub
                    </button>
                </a>
            </div>
        </div>
    `;
    
    createWindow('project-' + id, proj.title + ' — Internet Explorer', '🌐', content, 440, 380);
}

function openPoster(id) {
    console.log('Opening poster:', id);
    var data = window.PORTFOLIO_DATA;
    if (!data) return;
    
    var proj = null;
    for (var i = 0; i < data.projects.posters.length; i++) {
        if (data.projects.posters[i].id === id) {
            proj = data.projects.posters[i];
            break;
        }
    }
    if (!proj) return;
    
    var content = `
        <div style="padding:14px;height:100%;overflow-y:auto;background:#f0f0f0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div style="background:#ffffff;border-radius:4px;padding:15px;box-shadow:0 2px 8px rgba(0,0,0,0.15);width:95%;max-width:450px;text-align:center;">
                <img src="${proj.image}" alt="${proj.title}" 
                     style="width:100%;height:auto;max-height:350px;object-fit:contain;border-radius:4px;border:1px solid #ddd;"
                     onerror="this.style.display='none';document.getElementById('err-${id}').style.display='block';">
                <div id="err-${id}" style="display:none;padding:30px;color:#999;font-size:14px;">
                    <span style="font-size:48px;">🖼️</span>
                    <br><br>
                    Image not available
                    <br>
                    <span style="font-size:11px;color:#ccc;">${proj.image}</span>
                </div>
                <h3 style="font-size:15px;color:#1a1a3a;margin:8px 0 4px;">${proj.title}</h3>
                <p style="font-size:11px;color:#555;line-height:1.5;margin:0;">${proj.description || ''}</p>
                <div style="margin-top:8px;border-top:1px solid #eee;padding-top:8px;font-size:10px;color:#888;">
                    🎨 Design Work
                </div>
            </div>
        </div>
    `;
    
    createWindow('poster-' + id, proj.title + ' — Design Work', '🖼️', content, 380, 340);
}

// ============================================
// WALLPAPER FUNCTIONS - WITH 10 WALLPAPERS
// ============================================

function setWallpaper(id) {
    console.log('Setting wallpaper:', id);
    
    // Find the wallpaper data from PORTFOLIO_DATA
    var wpData = null;
    if (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.wallpapers) {
        for (var i = 0; i < PORTFOLIO_DATA.wallpapers.length; i++) {
            if (PORTFOLIO_DATA.wallpapers[i].id === id) {
                wpData = PORTFOLIO_DATA.wallpapers[i];
                break;
            }
        }
    }
    
    var wp = document.getElementById('wp');
    if (!wp) {
        console.error('Wallpaper element not found!');
        return;
    }
    
    // If we have image data, use the image
    if (wpData && wpData.file) {
        console.log('Loading wallpaper image:', wpData.file);
        
        // Set the background to the image
        wp.style.backgroundImage = 'url("' + wpData.file + '")';
        wp.style.backgroundSize = 'cover';
        wp.style.backgroundPosition = 'center';
        wp.style.backgroundRepeat = 'no-repeat';
        
        // Remove any gradient classes
        OS.className = '';
        
    } else {
        // Fallback to gradient colors if image not found
        console.log('No image found for wallpaper:', id, 'using gradient fallback');
        var colors = {
            // Original 4 wallpapers
            'xp': 'linear-gradient(180deg, #245edb 0%, #3a7bd5 40%, #57a832 40%, #3d7a1f 100%)',
            'luna': 'linear-gradient(160deg, #0f2744 0%, #1a4a7a 50%, #0f2744 100%)',
            'dark': 'radial-gradient(ellipse at 30% 40%, #0a0f2e 0%, #000510 100%)',
            'purple': 'linear-gradient(135deg, #0d0621 0%, #2d1060 40%, #1a0d3e 100%)',
            // 6 New wallpapers
            'nature': 'linear-gradient(135deg, #1a472a 0%, #2d6a4f 40%, #40916c 100%)',
            'ocean': 'linear-gradient(135deg, #023e8a 0%, #0077b6 40%, #00b4d8 100%)',
            'sunset': 'linear-gradient(135deg, #e76f51 0%, #f4a261 40%, #e9c46a 100%)',
            'forest': 'linear-gradient(135deg, #0d1f0d 0%, #1a3a1a 40%, #2d5a2d 100%)',
            'city': 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 40%, #2a2a5a 100%)',
            'abstract': 'linear-gradient(135deg, #2d1b69 0%, #6c2d82 40%, #b83a8a 100%)'
        };
        
        if (colors[id]) {
            wp.style.background = colors[id];
            wp.style.backgroundImage = 'none';
            wp.style.backgroundSize = 'auto';
        }
    }
    
    currentWallpaper = id;
    
    try {
        localStorage.setItem('sarahos-wallpaper', id);
    } catch(e) {}
    
    // Update UI
    var cards = document.querySelectorAll('.wallpaper-card');
    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove('selected');
        var onclick = cards[i].getAttribute('onclick');
        if (onclick && onclick.indexOf("'" + id + "'") !== -1) {
            cards[i].classList.add('selected');
        }
    }
    
    console.log('✅ Wallpaper applied:', id);
}

// ============================================
// MUSIC PLAYER FUNCTIONS - WITH CUSTOM SONGS
// ============================================

var musicPlayer = null;
var currentSong = '';

function playMusic(songId) {
    try {
        if (musicPlayer) {
            musicPlayer.pause();
            musicPlayer.currentTime = 0;
        }
        
        currentSong = songId;
        var songFile = 'assets/music/' + songId + '.mp3';
        musicPlayer = new Audio(songFile);
        musicPlayer.loop = true;
        musicPlayer.play();
        
        var status = document.getElementById('music-status');
        if (status) {
            var songNames = {
                'song1': 'Shape of You - Ed Sheeran',
                'song2': 'Blinding Lights - The Weeknd',
                'song3': 'Bohemian Rhapsody - Queen'
            };
            status.textContent = '▶ Playing: ' + (songNames[songId] || songId);
            status.style.color = '#4caf50';
        }
    } catch(e) {
        alert('No music file found!\n\nPlease add:\nassets/music/' + songId + '.mp3');
    }
}

function pauseMusic() {
    if (musicPlayer) {
        musicPlayer.pause();
        var status = document.getElementById('music-status');
        if (status) {
            status.textContent = '⏸ Paused';
            status.style.color = '#ff9800';
        }
    }
}

function stopMusic() {
    if (musicPlayer) {
        musicPlayer.pause();
        musicPlayer.currentTime = 0;
        var status = document.getElementById('music-status');
        if (status) {
            status.textContent = '⏹ Stopped';
            status.style.color = '#888';
        }
        currentSong = '';
    }
}

// ============================================
// STICKY NOTE FUNCTIONS
// ============================================

function hideStickyNote() {
    var note = document.getElementById('sticky-note');
    if (note) {
        note.classList.add('hidden');
        setTimeout(function() {
            note.style.display = 'none';
        }, 300);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function downloadResume() {
    window.open('assets/resume.pdf', '_blank');
}

function shutDown() {
    console.log('Shutting down...');
    playShutdownSound();
    
    OS.style.transition = 'opacity 0.8s';
    OS.style.opacity = '0';
    
    setTimeout(function() {
        OS.innerHTML = `
            <div style="background:#000;width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;width:40px;height:40px;opacity:0.3">
                    <div style="background:#e74c3c;border-radius:2px"></div>
                    <div style="background:#27ae60;border-radius:2px"></div>
                    <div style="background:#3498db;border-radius:2px"></div>
                    <div style="background:#f39c12;border-radius:2px"></div>
                </div>
                <p style="color:#333;font-size:12px;letter-spacing:2px">It is now safe to turn off your computer.</p>
                <button onclick="location.reload()" style="background:#111;color:#555;border:1px solid #333;border-radius:4px;padding:6px 18px;font-size:11px;cursor:pointer;margin-top:6px">↺ Restart</button>
            </div>
        `;
        OS.style.opacity = '1';
    }, 800);
}

// ============================================
// EMERGENCY BYPASS
// ============================================

setTimeout(function() {
    var boot = document.getElementById('boot');
    var desktop = document.getElementById('desktop');
    var taskbar = document.getElementById('taskbar');
    
    if (boot && boot.style.display !== 'none') {
        console.log('⚠️ Emergency bypass triggered!');
        boot.style.display = 'none';
        if (desktop) desktop.style.display = 'block';
        if (taskbar) taskbar.style.display = 'flex';
        
        setTimeout(function() {
            if (typeof openWindow === 'function') {
                try {
                    openWindow('about');
                } catch(e) {
                    console.error('Emergency open failed:', e);
                }
            }
        }, 500);
    }
}, 4500);

// ============================================
// INITIALIZE
// ============================================

console.log('Initializing SarahOS...');

if (typeof PORTFOLIO_DATA === 'undefined') {
    console.error('PORTFOLIO_DATA not defined!');
    document.getElementById('boot').innerHTML = `
        <div style="color:#ff6b6b;text-align:center;padding:20px;">
            <h3 style="color:#fff;">⚠️ Data Not Loaded</h3>
            <p style="font-size:12px;color:#aaa;margin-top:10px;">Make sure data.js is in the same folder</p>
            <button onclick="location.reload()" style="margin-top:20px;padding:8px 20px;background:#333;color:#fff;border:1px solid #666;border-radius:4px;cursor:pointer;">
                Reload
            </button>
        </div>
    `;
} else {
    console.log('Data loaded successfully!');
    try {
        var saved = localStorage.getItem('sarahos-wallpaper');
        if (saved) {
            currentWallpaper = saved;
        } else {
            // DEFAULT: w2.jfif (Luna Blue)
            currentWallpaper = 'luna';
        }
    } catch(e) {
        currentWallpaper = 'luna';
    }
    initOS();
}

console.log('SarahOS ready!');