class Panel{
    constructor(panel, animator) {
        if (!panel)       throw new Error('panelが指定されていません');
        if (!animator)  throw new Error('animatorが指定されていません');
        
        this._panel       = panel;
        this._animator  = animator;
    }

    display() {
        this._panel.style.display = 'block';
        this._animator.slideIn(this._panel, 'left', 150);
    }

    hide() {
            this._panel.style.display = 'none';
    }
}