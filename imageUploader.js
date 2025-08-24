// 画像読み込みとプレビュー機能を実装
class ImageUploader {
    constructor(separateBtn, imagePreview, resultDisplay, imageFileRepository, waySearchPanel) {
        if (!separateBtn)               throw new Error('loadBtnが指定されていません');
        if (!imagePreview)          throw new Error('imagePreviewが指定されていません');
        if (!resultDisplay)         throw new Error('resultDisplayが指定されていません');
        if (!imageFileRepository)   throw new Error('imageFileRepositoryが指定されていません');
        if (!waySearchPanel)      throw new Error('waySearchSectionが指定されていません');

        this._separateBtn               = separateBtn;
        this._imagePreview          = imagePreview;
        this._resultDisplay         = resultDisplay;
        this._imageFileRepository   = imageFileRepository;
        this._waySearchPanel      = waySearchPanel;
    }

    // 画像がアップロードされたときの処理
    onUpload(event) {
        const selectedFile = event.target.files[0];

        if (selectedFile) {
            this._waySearchPanel.hide();
            this._imageFileRepository.setImageFile(selectedFile);
            this._separateBtn.enable();
            this._separateBtn.display();
            this._showPreviewImage(this._imageFileRepository);
            this._resultDisplay.initialize()
        } else {
            this._separateBtn.hide();
        }
    }

    _showPreviewImage(fileRepository) {
        const file = fileRepository.getImageFile();
        const reader = new FileReader();
        
        reader.onload = (event) => {
            const imageUrl = event.target.result;
            this._imagePreview.innerHTML = `
                <div class="image-preview-container">
                    <img src="${imageUrl}" alt="Image Preview" style="max-width: 100%; max-height: 300px; object-fit: contain;">
                    <p>ファイル名: ${file.name}</p>
                    <p>サイズ: ${fileRepository.formatFileSize()}</p>
                </div>
            `;
        };

        reader.onerror = (error) => {
            console.error('ファイル読み込みエラー:', error);
            this._imagePreview.innerHTML = '<p style="color: red;">画像の読み込みに失敗しました</p>';
        };
        
        // Data URLとして読み込み
        reader.readAsDataURL(file);
    }
}
