// --- 元素引用 ---
const els = {
    previewText: document.getElementById('previewTextInput'),
    fontFamily: document.getElementById('fontFamilyInput'),
    textColor: document.getElementById('textColorInput'),
    textColorHex: document.getElementById('textColorHex'),
    fontSize: document.getElementById('fontSizeInput'),
    letterSpacing: document.getElementById('letterSpacingInput'),
    letterSpacingVal: document.getElementById('letterSpacingVal'),
    scaleX: document.getElementById('scaleXInput'),
    scaleXVal: document.getElementById('scaleXVal'),
    scaleY: document.getElementById('scaleYInput'),
    scaleYVal: document.getElementById('scaleYVal'),
    fontWeight: document.getElementById('fontWeightInput'),
    customFontWeight: document.getElementById('customFontWeight'),
    italic: document.getElementById('italicInput'),
    
    shadowX: document.getElementById('shadowX'),
    shadowXInput: document.getElementById('shadowXInput'),
    shadowY: document.getElementById('shadowY'),
    shadowYInput: document.getElementById('shadowYInput'),
    shadowBlur: document.getElementById('shadowBlur'),
    shadowBlurInput: document.getElementById('shadowBlurInput'),
    shadowSpread: document.getElementById('shadowSpread'),
    shadowSpreadInput: document.getElementById('shadowSpreadInput'),
    shadowColor: document.getElementById('shadowColorInput'),
    shadowColorHex: document.getElementById('shadowColorHex'),

    canvasW: document.getElementById('canvasW'),
    canvasH: document.getElementById('canvasH'),
    sizeModes: document.getElementsByName('sizeMode'),
    fixedSizeControls: document.getElementById('fixedSizeControls'),
    previewContainer: document.getElementById('previewContainer'),
    
    downloadSingle: document.getElementById('downloadSingleBtn'),
    batchList: document.getElementById('batchList'),
    batchDownload: document.getElementById('batchDownloadBtn'),
    progressBar: document.getElementById('progressBar'),
    progressText: document.getElementById('progressText'),
    batchProgressContainer: document.getElementById('batchProgressContainer'),
    
    canvas: document.getElementById('renderCanvas'),
    toast: document.getElementById('toast'),

    themeToggle: document.getElementById('themeToggleBtn'),
    sunIcon: document.getElementById('sunIcon'),
    moonIcon: document.getElementById('moonIcon'),
    fontModeSystem: document.getElementById('fontModeSystem'),
    fontModeUpload: document.getElementById('fontModeUpload'),
    systemFontContainer: document.getElementById('systemFontContainer'),
    uploadFontContainer: document.getElementById('uploadFontContainer'),
    fontFileInput: document.getElementById('fontFileInput'),
    uploadStatusText: document.getElementById('uploadStatusText'),

    textureFileInput: document.getElementById('textureFileInput'),
    textureStatusText: document.getElementById('textureStatusText'),
    texturePreviewThumb: document.getElementById('texturePreviewThumb'),
    texturePreviewImg: document.getElementById('texturePreviewImg'),
    textureBlendMode: document.getElementById('textureBlendMode'),
    textureOpacity: document.getElementById('textureOpacity'),
    textureOpacityVal: document.getElementById('textureOpacityVal'),
    textureScale: document.getElementById('textureScale'),
    textureScaleVal: document.getElementById('textureScaleVal'),
    clearTextureBtn: document.getElementById('clearTextureBtn'),

    bgFileInput: document.getElementById('bgFileInput'),
    bgStatusText: document.getElementById('bgStatusText'),
    bgPreviewThumb: document.getElementById('bgPreviewThumb'),
    bgPreviewImg: document.getElementById('bgPreviewImg'),
    bgOpacity: document.getElementById('bgOpacity'),
    bgOpacityVal: document.getElementById('bgOpacityVal'),
    bgScale: document.getElementById('bgScale'),
    bgScaleVal: document.getElementById('bgScaleVal'),
    bgPosition: document.getElementById('bgPosition'),
    clearBgBtn: document.getElementById('clearBgBtn')
};

const ctx = els.canvas.getContext('2d');
let uploadedFontName = "";
let uploadedFontDataUrl = "";
let textureDataUrl = "";
let bgDataUrl = "";

// --- localStorage 持久化 ---
const SETTINGS_KEY = 'fontToPng_settings';

function saveSettings() {
    const settings = {
        fontFamily: els.fontFamily.value,
        fontSourceMode: fontSourceMode,
        textColor: els.textColor.value,
        textColorHex: els.textColorHex.value,
        fontSize: els.fontSize.value,
        letterSpacing: els.letterSpacing.value,
        fontWeight: els.fontWeight.value,
        italic: els.italic.checked,
        shadowX: els.shadowX.value,
        shadowY: els.shadowY.value,
        shadowBlur: els.shadowBlur.value,
        shadowSpread: els.shadowSpread.value,
        shadowColor: els.shadowColor.value,
        shadowColorHex: els.shadowColorHex.value,
        scaleX: els.scaleX.value,
        scaleY: els.scaleY.value,
        textureBlendMode: els.textureBlendMode.value,
        textureOpacity: els.textureOpacity.value,
        textureScale: els.textureScale.value,
        sizeMode: document.querySelector('input[name="sizeMode"]:checked').value,
        canvasW: els.canvasW.value,
        canvasH: els.canvasH.value,
        batchList: els.batchList.value,
        bgOpacity: els.bgOpacity.value,
        bgScale: els.bgScale.value,
        bgPosition: els.bgPosition.value
    };
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
}

function restoreSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (!raw) return;
        const s = JSON.parse(raw);

        if (s.fontFamily !== undefined) els.fontFamily.value = s.fontFamily;
        if (s.textColor !== undefined) { els.textColor.value = s.textColor; els.textColorHex.value = s.textColor; }
        if (s.textColorHex !== undefined) els.textColorHex.value = s.textColorHex;
        if (s.fontSize !== undefined) els.fontSize.value = s.fontSize;
        if (s.letterSpacing !== undefined) { els.letterSpacing.value = s.letterSpacing; els.letterSpacingVal.value = s.letterSpacing; }
        if (s.scaleX !== undefined) { els.scaleX.value = s.scaleX; els.scaleXVal.value = s.scaleX; }
        if (s.scaleY !== undefined) { els.scaleY.value = s.scaleY; els.scaleYVal.value = s.scaleY; }
        if (s.fontWeight !== undefined) els.fontWeight.value = s.fontWeight;
        if (s.italic !== undefined) els.italic.checked = s.italic;
        if (s.shadowX !== undefined) { els.shadowX.value = s.shadowX; els.shadowXInput.value = s.shadowX; }
        if (s.shadowY !== undefined) { els.shadowY.value = s.shadowY; els.shadowYInput.value = s.shadowY; }
        if (s.shadowBlur !== undefined) { els.shadowBlur.value = s.shadowBlur; els.shadowBlurInput.value = s.shadowBlur; }
        if (s.shadowSpread !== undefined) { els.shadowSpread.value = s.shadowSpread; els.shadowSpreadInput.value = s.shadowSpread; }
        if (s.shadowColor !== undefined) { els.shadowColor.value = s.shadowColor; els.shadowColorHex.value = s.shadowColor; }
        if (s.shadowColorHex !== undefined) els.shadowColorHex.value = s.shadowColorHex;
        if (s.textureBlendMode !== undefined) els.textureBlendMode.value = s.textureBlendMode;
        if (s.textureOpacity !== undefined) { els.textureOpacity.value = s.textureOpacity; els.textureOpacityVal.value = s.textureOpacity; }
        if (s.textureScale !== undefined) { els.textureScale.value = s.textureScale; els.textureScaleVal.value = s.textureScale; }
        if (s.canvasW !== undefined) els.canvasW.value = s.canvasW;
        if (s.canvasH !== undefined) els.canvasH.value = s.canvasH;
        if (s.batchList !== undefined) els.batchList.value = s.batchList;

        if (s.sizeMode !== undefined) {
            document.querySelectorAll('input[name="sizeMode"]').forEach(r => {
                r.checked = (r.value === s.sizeMode);
            });
            if (s.sizeMode === 'auto') {
                els.fixedSizeControls.classList.add('opacity-50', 'pointer-events-none');
            }
        }

        if (s.fontSourceMode === 'upload') {
            fontSourceMode = 'upload';
            els.fontModeUpload.classList.add('active');
            els.fontModeSystem.classList.remove('active');
            els.uploadFontContainer.classList.remove('hidden');
            els.systemFontContainer.classList.add('hidden');
        } else {
            fontSourceMode = 'system';
            els.fontModeSystem.classList.add('active');
            els.fontModeUpload.classList.remove('active');
            els.systemFontContainer.classList.remove('hidden');
            els.uploadFontContainer.classList.add('hidden');
        }

        // 恢复背景图片设置
        if (s.bgOpacity !== undefined) { els.bgOpacity.value = s.bgOpacity; els.bgOpacityVal.value = s.bgOpacity; }
        if (s.bgScale !== undefined) { els.bgScale.value = s.bgScale; els.bgScaleVal.value = s.bgScale; }
        if (s.bgPosition !== undefined) els.bgPosition.value = s.bgPosition;
    } catch (e) {}
}

// --- 核心逻辑 ---

const PRESETS = {
    numbers: Array.from({length: 10}, (_, i) => i).join('\n'),
    uppercase: Array.from({length: 26}, (_, i) => String.fromCharCode(65 + i)).join('\n'),
    lowercase: Array.from({length: 26}, (_, i) => String.fromCharCode(97 + i)).join('\n'),
    days: "Monday\nTuesday\nWednesday\nThursday\nFriday\nSaturday\nSunday",
    months: "January\nFebruary\nMarch\nApril\nMay\nJune\nJuly\nAugust\nSeptember\nOctober\nNovember\nDecember",
    symbols: "! @ # $ % ^ & * ( ) _ + - = [ ] { } ; : ' \" , . < > ? / | \\".split(' ').join('\n')
};

function applyPreset(type) {
    if (type === 'clear') {
        els.batchList.value = "";
    } else {
        els.batchList.value = PRESETS[type];
    }
    showToast(`已应用预设: ${type}`);
    saveSettings();
}

els.textColor.oninput = (e) => els.textColorHex.value = e.target.value;
els.textColorHex.oninput = (e) => els.textColor.value = e.target.value;
els.shadowColor.oninput = (e) => els.shadowColorHex.value = e.target.value;
els.shadowColorHex.oninput = (e) => els.shadowColor.value = e.target.value;

els.themeToggle.onclick = () => {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
        els.sunIcon.classList.add('hidden');
        els.moonIcon.classList.remove('hidden');
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.classList.add('dark');
        els.sunIcon.classList.remove('hidden');
        els.moonIcon.classList.add('hidden');
        localStorage.setItem('theme', 'dark');
    }
};

if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
    els.sunIcon.classList.remove('hidden');
    els.moonIcon.classList.add('hidden');
}

let fontSourceMode = "system"; 

els.fontModeSystem.onclick = () => {
    fontSourceMode = "system";
    els.fontModeSystem.classList.add('active');
    els.fontModeUpload.classList.remove('active');
    els.systemFontContainer.classList.remove('hidden');
    els.uploadFontContainer.classList.add('hidden');
    updatePreview();
    saveSettings();
};

els.fontModeUpload.onclick = () => {
    fontSourceMode = "upload";
    els.fontModeUpload.classList.add('active');
    els.fontModeSystem.classList.remove('active');
    els.uploadFontContainer.classList.remove('hidden');
    els.systemFontContainer.classList.add('hidden');
    updatePreview();
    saveSettings();
};

els.textureFileInput.onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        textureDataUrl = event.target.result;
        els.texturePreviewImg.src = textureDataUrl;
        els.texturePreviewThumb.classList.remove('hidden');
        els.clearTextureBtn.classList.remove('hidden');
        els.textureStatusText.textContent = file.name;
        showToast("纹理图片已载入");
        updatePreview();
    };
    reader.readAsDataURL(file);
};

els.clearTextureBtn.onclick = () => {
    textureDataUrl = "";
    els.textureFileInput.value = "";
    els.texturePreviewThumb.classList.add('hidden');
    els.clearTextureBtn.classList.add('hidden');
    els.textureStatusText.textContent = "点击上传纹理图片";
    showToast("纹理已移除");
    updatePreview();
};

// Texture sliders are handled by bidirectional sync below

// 背景图片上传和预览
els.bgFileInput.onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        bgDataUrl = event.target.result;
        els.bgPreviewImg.src = bgDataUrl;
        els.bgPreviewThumb.classList.remove('hidden');
        els.clearBgBtn.classList.remove('hidden');
        els.bgStatusText.textContent = file.name;
        showToast("背景图片已载入");
        updatePreview();
    };
    reader.readAsDataURL(file);
};

els.clearBgBtn.onclick = () => {
    bgDataUrl = "";
    els.bgFileInput.value = "";
    els.bgPreviewThumb.classList.add('hidden');
    els.clearBgBtn.classList.add('hidden');
    els.bgStatusText.textContent = "点击上传背景图片";
    showToast("背景已移除");
    updatePreview();
};

// Background sliders are handled by bidirectional sync below

els.fontFileInput.onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fontName = 'CustomFont_' + Date.now();
    const reader = new FileReader();

    els.uploadStatusText.textContent = "正在加载字体文件...";
    
    reader.onload = async (event) => {
        try {
            const buffer = event.target.result;
            const fontFace = new FontFace(fontName, buffer);
            
            els.uploadStatusText.textContent = "解析并激活字体中...";
            const loadedFace = await fontFace.load();
            document.fonts.add(loadedFace);
            
            uploadedFontName = fontName;
            const base64 = btoa(new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), ''));
            uploadedFontDataUrl = `data:font/opentype;base64,${base64}`;
            els.uploadStatusText.innerHTML = `已成功载入: <span class="text-indigo-600 dark:text-indigo-400 font-bold">${file.name}</span>`;
            showToast("字体文件注入成功！");
            updatePreview();
        } catch (err) {
            els.uploadStatusText.textContent = "字体加载失败，请重试";
            showToast("外部字体解析失败，请确保格式正确", true);
        }
    };

    reader.readAsArrayBuffer(file);
};

function getActiveFontFamily() {
    if (fontSourceMode === "upload") {
        return uploadedFontName ? uploadedFontName : 'sans-serif';
    }
    return els.fontFamily.value || 'sans-serif';
}

function calculateAutoSize(text) {
    ctx.save();
    const fontSize = parseInt(els.fontSize.value);
    const style = els.italic.checked ? 'italic' : 'normal';
    const weight = els.fontWeight.value;
    const font = getActiveFontFamily();
    
    ctx.font = `${style} ${weight} ${fontSize}px "${font}"`;
    
    const metrics = ctx.measureText(text);
    const letterSpacing = parseInt(els.letterSpacing.value);
    let textW = metrics.width;
    if (text.length > 1) {
        textW += (text.length - 1) * letterSpacing;
    }

    const sX = Math.abs(parseInt(els.shadowX.value));
    const sY = Math.abs(parseInt(els.shadowY.value));
    const sBlur = parseInt(els.shadowBlur.value);
    const sSpread = parseInt(els.shadowSpread.value);

    const padding = 40; 
    
    const w = Math.ceil(textW + (sBlur * 2) + (sSpread * 2) + sX + padding);
    const h = Math.ceil(fontSize + (sBlur * 2) + (sSpread * 2) + sY + padding * 1.5);

    ctx.restore();
    return { w, h };
}

function createSvgMarkup(text) {
    const isAuto = document.querySelector('input[name="sizeMode"]:checked').value === 'auto';
    let w, h;

    if (isAuto) {
        const size = calculateAutoSize(text);
        w = size.w;
        h = size.h;
    } else {
        w = parseInt(els.canvasW.value);
        h = parseInt(els.canvasH.value);
    }

    const fontSize = parseInt(els.fontSize.value);
    const letterSpacing = parseInt(els.letterSpacing.value);
    const color = els.textColor.value;
    const font = getActiveFontFamily();
    const weight = els.fontWeight.value;
    const style = els.italic.checked ? 'italic' : 'normal';

    const sX = parseInt(els.shadowX.value);
    const sY = parseInt(els.shadowY.value);
    const sBlur = parseInt(els.shadowBlur.value);
    const sSpread = parseInt(els.shadowSpread.value);
    const sColor = els.shadowColor.value;

    let filterId = "advShadow";
    let filterMarkup;
    let fillOpacity = "1";

    filterMarkup = `
        <filter id="${filterId}" x="-50%" y="-50%" width="200%" height="200%">
            <feMorphology in="SourceAlpha" result="expanded" operator="dilate" radius="${sSpread}" />
            <feOffset in="expanded" result="offset" dx="${sX}" dy="${sY}" />
            <feGaussianBlur in="offset" result="blur" stdDeviation="${sBlur / 2}" />
            <feFlood flood-color="${sColor}" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="shadow" />
            <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="SourceGraphic" />
            </feMerge>
        </filter>
    `;

    let fontFaceStyle = '';
    if (fontSourceMode === 'upload' && uploadedFontDataUrl) {
        fontFaceStyle = `<style>@font-face { font-family: '${font}'; src: url('${uploadedFontDataUrl}'); }</style>`;
    }

    const scaleX = parseInt(els.scaleX.value) / 100;
    const scaleY = parseInt(els.scaleY.value) / 100;
    const transform = (scaleX !== 1 || scaleY !== 1) ? `transform="translate(${w/2}, ${h/2}) scale(${scaleX}, ${scaleY}) translate(${-w/2}, ${-h/2})"` : '';

    const textAttrs = `x="50%" y="50%" text-anchor="middle" dominant-baseline="central" font-family="${font}" font-size="${fontSize}" font-weight="${weight}" font-style="${style}" letter-spacing="${letterSpacing}" filter="url(#${filterId})" fill-opacity="${fillOpacity}" ${transform}`;

    let contentMarkup;

    if (textureDataUrl) {
        const blendMode = els.textureBlendMode.value;
        const opacity = parseInt(els.textureOpacity.value) / 100;
        const scale = parseInt(els.textureScale.value) / 100;

        const scaledW = Math.round(w / scale);
        const scaledH = Math.round(h / scale);

        contentMarkup = `
            <defs>
                ${filterMarkup}
                ${fontFaceStyle}
                <mask id="textMask">
                    <rect width="100%" height="100%" fill="black"/>
                    <text ${textAttrs} fill="white">${text}</text>
                </mask>
                <pattern id="texPattern" patternUnits="userSpaceOnUse" width="${scaledW}" height="${scaledH}">
                    <image href="${textureDataUrl}" width="${scaledW}" height="${scaledH}" preserveAspectRatio="xMidYMid slice"/>
                </pattern>
            </defs>
            <rect width="${w}" height="${h}" fill="${color}" mask="url(#textMask)"/>
            <rect width="${w}" height="${h}" fill="url(#texPattern)" mask="url(#textMask)" style="mix-blend-mode: ${blendMode}; opacity: ${opacity}"/>
        `;
    } else {
        contentMarkup = `
            <defs>${filterMarkup}${fontFaceStyle}</defs>
            <text ${textAttrs} fill="${color}">${text}</text>
        `;
    }

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
            ${contentMarkup}
        </svg>
    `;
    return svg;
}

function updatePreview() {
    els.letterSpacingVal.value = els.letterSpacing.value;
    els.scaleXVal.value = els.scaleX.value;
    els.scaleYVal.value = els.scaleY.value;
    const text = els.previewText.value || "Preview";
    const svg = createSvgMarkup(text);

    els.previewContainer.innerHTML = '';

    // Add the crop brackets
    const cropTopLeft = document.createElement('div');
    cropTopLeft.className = "absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-300 dark:border-slate-700 pointer-events-none select-none";
    const cropTopRight = document.createElement('div');
    cropTopRight.className = "absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-300 dark:border-slate-700 pointer-events-none select-none";
    const cropBottomLeft = document.createElement('div');
    cropBottomLeft.className = "absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-300 dark:border-slate-700 pointer-events-none select-none";
    const cropBottomRight = document.createElement('div');
    cropBottomRight.className = "absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-300 dark:border-slate-700 pointer-events-none select-none";
    
    els.previewContainer.appendChild(cropTopLeft);
    els.previewContainer.appendChild(cropTopRight);
    els.previewContainer.appendChild(cropBottomLeft);
    els.previewContainer.appendChild(cropBottomRight);

    // 背景图片
    if (bgDataUrl) {
        const bgDiv = document.createElement('div');
        bgDiv.style.cssText = `position:absolute;top:0;left:0;width:100%;height:100%;z-index:0;overflow:hidden;`;
        const bgImg = document.createElement('img');
        bgImg.src = bgDataUrl;
        bgImg.style.cssText = `width:100%;height:100%;object-fit:cover;object-position:${els.bgPosition.value};opacity:${els.bgOpacity.value / 100};transform:scale(${els.bgScale.value / 100});`;
        bgDiv.appendChild(bgImg);
        els.previewContainer.appendChild(bgDiv);
    }

    // 文字SVG
    const wrap = document.createElement('div');
    wrap.style.cssText = `position:relative;z-index:1;display:flex;align-items:center;justify-content:center;width:100%;height:100%;`;
    wrap.innerHTML = svg;
    els.previewContainer.appendChild(wrap);

    const svgEl = wrap.querySelector('svg');
    if (svgEl) {
        svgEl.style.maxWidth = '100%';
        svgEl.style.maxHeight = '100%';
        svgEl.style.height = 'auto';
        svgEl.style.filter = 'drop-shadow(0 12px 24px rgba(15,23,42,0.15))';
        svgEl.style.backgroundColor = 'transparent';
        
        const isAuto = document.querySelector('input[name="sizeMode"]:checked').value === 'auto';
        if (!isAuto) {
            svgEl.style.border = '2px dashed #94a3b8';
            svgEl.style.outline = '1px solid rgba(148, 163, 184, 0.3)';
        } else {
            svgEl.style.border = '1px dashed rgba(148, 163, 184, 0.4)';
        }
    }
}

function renderToBlob(svgStr) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        // 确保对生成的样式表与上下文保持 UTF-8 支持
        const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const isAuto = document.querySelector('input[name="sizeMode"]:checked').value === 'auto';

        img.onload = () => {
            let w, h;
            if (isAuto) {
                w = img.width;
                h = img.height;
            } else {
                w = parseInt(els.canvasW.value);
                h = parseInt(els.canvasH.value);
            }

            els.canvas.width = w;
            els.canvas.height = h;
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0);
            
            els.canvas.toBlob((res) => {
                URL.revokeObjectURL(url);
                resolve(res);
            }, 'image/png');
        };
        img.onerror = () => reject(new Error("SVG 解析失败，请检查字体或特殊字符"));
        img.src = url;
    });
}

function showToast(msg, isError = false) {
    const toast = els.toast;
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.remove('translate-x-[150%]');
    toast.classList.add('toast-active');
    
    if (isError) {
        toast.classList.add('bg-red-50', 'dark:bg-red-950', 'border-red-500');
        toast.classList.remove('bg-white', 'dark:bg-slate-900', 'border-slate-950', 'dark:border-white');
        document.getElementById('toastIcon').textContent = '⚠️';
    } else {
        toast.classList.remove('bg-red-50', 'dark:bg-red-950', 'border-red-500');
        toast.classList.add('bg-white', 'dark:bg-slate-900', 'border-slate-950', 'dark:border-white');
        document.getElementById('toastIcon').textContent = '👍';
    }
    
    setTimeout(() => {
        toast.classList.remove('toast-active');
        toast.classList.add('translate-x-[150%]');
    }, 3000);
}

// --- 事件绑定 ---

[els.previewText, els.fontFamily, els.textColor, els.fontSize,
 els.fontWeight, els.italic, els.shadowColor, els.canvasW, els.canvasH,
 els.textureBlendMode, els.bgPosition].forEach(input => {
    input.addEventListener('input', () => { updatePreview(); saveSettings(); });
    input.addEventListener('change', () => { updatePreview(); saveSettings(); });
});

// Helper function to sync slider and number inputs bidirectionally
function syncSliderAndNumber(sliderEl, numberEl) {
    sliderEl.addEventListener('input', (e) => {
        numberEl.value = e.target.value;
        updatePreview();
        saveSettings();
    });
    numberEl.addEventListener('input', (e) => {
        sliderEl.value = e.target.value;
        updatePreview();
        saveSettings();
    });
}

// Bind all 11 parameter pairs
syncSliderAndNumber(els.letterSpacing, els.letterSpacingVal);
syncSliderAndNumber(els.scaleX, els.scaleXVal);
syncSliderAndNumber(els.scaleY, els.scaleYVal);
syncSliderAndNumber(els.shadowXInput, els.shadowX);
syncSliderAndNumber(els.shadowYInput, els.shadowY);
syncSliderAndNumber(els.shadowBlurInput, els.shadowBlur);
syncSliderAndNumber(els.shadowSpreadInput, els.shadowSpread);
syncSliderAndNumber(els.textureOpacity, els.textureOpacityVal);
syncSliderAndNumber(els.textureScale, els.textureScaleVal);
syncSliderAndNumber(els.bgOpacity, els.bgOpacityVal);
syncSliderAndNumber(els.bgScale, els.bgScaleVal);

els.sizeModes.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'fixed') {
            els.fixedSizeControls.classList.remove('opacity-50', 'pointer-events-none');
        } else {
            els.fixedSizeControls.classList.add('opacity-50', 'pointer-events-none');
        }
        updatePreview();
        saveSettings();
    });
});

els.downloadSingle.onclick = async () => {
    try {
        const svg = createSvgMarkup(els.previewText.value);
        const blob = await renderToBlob(svg);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${els.previewText.value || 'export'}.png`;
        a.click();
        showToast("导出成功！");
    } catch (err) {
        showToast(err.message, true);
    }
};

els.batchDownload.onclick = async () => {
    const lines = els.batchList.value.split('\n').map(s => s.trim()).filter(s => s);
    if (lines.length === 0) return showToast("请输入批量文本列表", true);

    els.batchDownload.disabled = true;
    els.batchProgressContainer.classList.remove('hidden');
    
    const zip = new JSZip();
    let count = 0;

    try {
        for (const text of lines) {
            const svg = createSvgMarkup(text);
            const blob = await renderToBlob(svg);
            
            const fileName = text === ":" ? "colon" : 
                           text === "," ? "comma" : 
                           text === "-" ? "minus" : 
                           text.replace(/[/\\?%*:|"<>]/g, '-');
                           
            zip.file(`${fileName}.png`, blob);
            
            count++;
            const percent = Math.round((count / lines.length) * 100);
            els.progressBar.style.width = percent + '%';
            els.progressText.textContent = percent + '%';
        }

        const content = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = `font_assets_${Date.now()}.zip`;
        a.click();
        showToast(`成功打包 ${count} 个资源`);
    } catch (err) {
        showToast("批量导出失败", true);
    } finally {
        els.batchDownload.disabled = false;
        setTimeout(() => {
            els.batchProgressContainer.classList.add('hidden');
            els.progressBar.style.width = '0%';
        }, 2000);
    }
};

restoreSettings();
window.onload = updatePreview;
