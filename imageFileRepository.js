// 画像ファイルの保存場所
class ImageFileRepository {
    static #maxFileSize = 10 * 1024 * 1024; // 10MB
    static #allowedTypes = ['jpeg', 'png', 'gif', 'webp'];

    #imageFile = null;

    setImageFile(file) {
        if (!file) throw new Error('ファイルが指定されていません');
        if (this.#isInvalidImageFile(file)) throw new Error('無効なファイル形式です');
        if (this.#isInvalidFileSize(file)) throw new Error('ファイルサイズが大きすぎます');

        this.#imageFile = file;
        console.log('画像ファイルが設定されました:', file.name);
    }

    getImageFile() {
        if (!this.#imageFile) throw new Error('画像ファイルが設定されていません');

        return this.#imageFile;
    }

    clearImageFile() {
        this.#imageFile = null;
    }
    
    formatFileSize() {
        const bytes = this.#imageFile.size;
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        const size = parseFloat((bytes / Math.pow(k, i)).toFixed(2));
        return `${size} ${sizes[i]}`;
    }

    #isInvalidImageFile(file) {
        return ImageFileRepository.#allowedTypes.includes(file.type);
    }

    #isInvalidFileSize(file) {
        return file.size > ImageFileRepository.#maxFileSize;
    }

}