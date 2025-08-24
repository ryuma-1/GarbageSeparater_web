class Btn{
    static ENABLE_COLOR = "#168b20";
    static DISABLE_COLOR = "#686868ff";

    constructor(btn, animator, enableStr, disableStr) {
        if (!btn)       throw new Error('btnが指定されていません');
        if (!animator)  throw new Error('animatorが指定されていません');
        if (!enableStr) throw new Error('enableStrが指定されていません');
        if (!disableStr)throw new Error('disableStrが指定されていません');
        
        this._btn           = btn;
        this._animator      = animator;
        this._enableStr     = enableStr;
        this._disableStr    = disableStr;
        this.isAnim         = false;
    }

    display() {
        this._btn.style.display = 'block';
        this._animator.slideIn(this._btn, 'left', 150);
    }

    hide() {
            this._btn.style.display = 'none';
    }

    onMouseEnter() {
        if(!this.isAnim) return;

        this._animator.animateBtnHover(this._btn);
    }

    onMouseLeave() {
        if(!this.isAnim) return;

        this._animator.animateBtnLeave(this._btn);
    }

    onPush() {
        this._animator.animateBtnPush(this._btn);
    }

    enable(){
        this._btn.disabled = false;
        this._btn.textContent = this._enableStr;
        this._btn.style.backgroundColor = Btn.ENABLE_COLOR; 
        this.isAnim = true;
    }

    disable(){
        this._btn.disabled = true;
        this._btn.textContent = this._disableStr;
        this._btn.style.backgroundColor = Btn.DISABLE_COLOR; 
        this.isAnim = false;
    }
}