class Animator {
    constructor (header, uploadSection, separateBtn, imagePreview) {
        if (!header)        throw new Error('headerが指定されていません')
        if (!uploadSection) throw new Error('uploadSectionが指定されていません')
        if (!separateBtn)   throw new Error('separateBtnが指定されていません')
        if (!imagePreview)  throw new Error('imagePreviewが指定されていません')
        
        this._header        = header;
        this._uploadSection = uploadSection;
        this._separateBtn   = separateBtn;
        this._imagePreview  = imagePreview;
    }

    animateFileSelect(file) {
        if (file) {
            // ボタンを滑らかに表示
            this.slideIn(this._separateBtn, 'bottom');
            this._separateBtn.style.display = 'block';
            
            // プレビューエリアをフェードイン
            this.fadeIn(this._imagePreview);
        }
    }

    // ホバー時のアニメーション
    animateBtnHover(btn) {
        btn.animate([
            { 
                transform: 'scale(1)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            },
            { 
                transform: 'scale(1.05)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
            }
        ], {
            duration: 200,
            easing: 'ease-out',
            fill: 'forwards'
        });
    }

    // ホバー解除時のアニメーション
    animateBtnLeave(btn) {
        btn.animate([
            { 
                transform: 'scale(1.05)',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
            },
            { 
                transform: 'scale(1)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }
        ], {
            duration: 200,
            easing: 'ease-out',
            fill: 'forwards'
        });
    }

    // ボタンを押した瞬間に一瞬暗くする（色・影を濃くする）
    animateBtnPush(btn) {
        btn.animate([
            {
                filter: 'brightness(1)'
            },
            {
                filter: 'brightness(0.85)'
            },
            {
                filter: 'brightness(0.7)'
            },
            {
                filter: 'brightness(0.85)'
            },
            {
                filter: 'brightness(1)'
            }
        ], {
            duration: 320,
            easing: 'cubic-bezier(0.4,0,0.2,1)',
            fill: 'forwards'
        });
    }

    fadeIn(element, duration = 500) {
        return element.animate([
            { opacity: 0 },
            { opacity: 1 }
        ], {
            duration: duration,
            fill: 'forwards'
        });
    }

    slideIn(element, direction = 'left', duration = 500) {
        let startTransform;
        
        switch(direction) {
            case 'top':
                startTransform = 'translateY(-50px)';
                break;
            case 'bottom':
                startTransform = 'translateY(50px)';
                break;
            case 'left':
                startTransform = 'translateX(-50px)';
                break;
            case 'right':
                startTransform = 'translateX(50px)';
                break;
        }

        return element.animate([
            { 
                transform: startTransform,
                opacity: 0 
            },
            { 
                transform: 'translate(0)',
                opacity: 1 
            }
        ], {
            duration: duration,
            easing: 'ease-out',
            fill: 'forwards'
        });
    }

}