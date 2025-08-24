// TensorFlow Lieモデル（.tflite）とクラス名のパス
const MODEL_PATH        = './tfjs_model/model_ver2.0.tflite';
const CLASS_NAMES_PATH  = './tfjs_model/class_names_6class.json';

class Predicter {

    constructor(){}

    async Init() {
        this._tfliteModel   = await this.#loadTflite()
        this._className     = await this.#loadClassName()
    }
    

    async #loadTflite() {
        try {
            console.log(`TFLiteモデルを読み込み中: ${MODEL_PATH}`);
            return await tflite.loadTFLiteModel(MODEL_PATH);
        } catch (e) {
            console.error('TFLiteモデル読み込みエラー:', e);
        }
    }

    async #loadClassName() {

        try {
            console.log(`クラス名を読み込み中: ${CLASS_NAMES_PATH}`);
            const response = await fetch(CLASS_NAMES_PATH);

            if (!response.ok)
                throw new FileReadError(`クラス名ファイルが見つかりません: ${CLASS_NAMES_PATH}`);
            return await response.json();
        } catch (e) {
            console.error('クラス名読み込みエラー:', e);
        }
    }

        /**
     * 画像を機械学習モデルに入力し、6種類のゴミカテゴリを予測します
     * predict.pyのpredict_garbage_type_6class()と同等
     * 
     * @param {HTMLImageElement|File|string} imageInput - HTML画像要素、ファイル、またはBase64文字列
     * @returns {Promise<{predictedClass: string, probabilities: Object}>} 予測結果
     */
    async predictGarbageType6Class(imageInput) {
        let imageElement;

        // 入力タイプに応じて画像要素を作成
        if (imageInput instanceof HTMLImageElement) {
            imageElement = imageInput;
        } else if (imageInput instanceof HTMLCanvasElement) {
            // Canvas要素もサポート
            const img = new Image();
            img.src = imageInput.toDataURL();
            await new Promise((resolve) => {
                img.onload = resolve;
            });
            imageElement = img;
        } else if (imageInput instanceof File) {
            imageElement = await this.#fileToImageElement(imageInput);
        } else if (typeof imageInput === 'string') {
            imageElement = await this.#base64ToImageElement(imageInput);
        } else {
            throw new Error("対応していない画像ファイルタイプです。HTMLImageElement、Canvas、File、またはBase64文字列が必要です。");
        }

        // 画像の前処理
        const preprocessedTensor = this.#preprocessImage(imageElement);

        let predictions = null; // ← ここで宣言

        try {
            // TensorFlow Liteモデルで予測の実行
            predictions = this._tfliteModel.predict(preprocessedTensor);
            
            // 予測結果を取得
            const predictionData = await predictions.data();

            // 最も確率の高いクラスのインデックスを取得
            const predictedClassIndex = Array.from(predictionData).indexOf(Math.max(...predictionData));

            // 予測されたクラス名
            const predictedClassName =  this._className[predictedClassIndex];

            // 各クラスの予測確率を配列形式で返す（Python版と同じ形式）
            const probabilitiesArray = Array.from(predictionData);

            console.log(`予測完了: ${predictedClassName}`);
            console.log('確率:', probabilitiesArray);
            
            // [predicted_class_name, probabilities] の形式で返す（Python版と同じ）
            return [predictedClassName, probabilitiesArray];

        } finally {
            // メモリ解放
            preprocessedTensor.dispose();
            if (predictions) {
                predictions.dispose();
            }
        }
    }

    /**
     * 画像の前処理（predict.pyの前処理部分と同等）
     * @param {HTMLImageElement} imageElement 
     * @returns {tf.Tensor} 前処理済みテンソル
     */
    #preprocessImage(imageElement) {
        // HTMLImageElementからテンソルに変換
        let tensor = tf.browser.fromPixels(imageElement);

        // RGBに変換（必要に応じて）
        if (tensor.shape[2] === 4) { // RGBA
            tensor = tensor.slice([0, 0, 0], [-1, -1, 3]); // アルファチャンネル削除
        }

        // モデルの入力サイズに合わせてリサイズ (学習時と同じサイズ: 64x64)
        tensor = tf.image.resizeBilinear(tensor, [128, 128]);

        // バッチ次元を追加 (1, 128, 128, 3)
        tensor = tensor.expandDims(0);

        // 正規化 (学習時と同じく0-1の範囲に)
        tensor = tensor.div(255.0);

        return tensor;
    }

    /**
     * ファイルをHTMLImageElementに変換
     * @param {File} file 
     * @returns {Promise<HTMLImageElement>}
     */
    #fileToImageElement(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('画像の読み込みに失敗しました'));

            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error('ファイルの読み込みに失敗しました'));
            reader.readAsDataURL(file);
        });
    }

    /**
     * Base64文字列をHTMLImageElementに変換
     * @param {string} base64String 
     * @returns {Promise<HTMLImageElement>}
     */
    #base64ToImageElement(base64String) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('Base64画像の読み込みに失敗しました'));
            img.src = base64String;
        });
    }
}

