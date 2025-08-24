/**
 * 6クラス分類CNNモデルアクセサー
 * TensorFlow.jsを使用してゴミの種類を判定するクラス
 * 
 * 依存関係:
 * - abcCnnAccessor.js
 * - garbageType.js  
 * - garbagePredictor.js (またはpredict.js)
 */
class CnnModelAccessorIn6Class {
    constructor (predicter) {
        if (!predicter) throw new Error ('predicterが指定されていません')

        this._predicter = predicter
    }


    /**
     * 画像からゴミの種類を計算する
     * @param {HTMLImageElement|HTMLCanvasElement|ImageData|File} garbageImg - ゴミの画像
     * @returns {Promise<number>} ゴミの種類（GarbageTypeの値）
     */
    async calcType(garbageImg) {
        try {
            console.log('predictGarbageType6Class関数を呼び出し中...');
            
            // 6クラス分類を実行
            // result_6class = [predicted_class_name, probabilities]
            const result6Class = await this._predicter.predictGarbageType6Class(garbageImg);
            
            console.log(`predicted result : ${result6Class[0]}`);
            console.log(`probabilities : ${result6Class[1]}`);
            
            // 6クラス分類結果をGarbageTypeに変換
            return this._6classToGarbageType(result6Class);            
        } catch (error) {
            console.error('CnnModelAccessorIn6Class: 分類処理でエラーが発生しました:', error);
            throw error;
        }
    }

    /**
     * 6クラス分類結果をGarbageTypeに変換する
     * @param {string} result6class - 予測されたクラス名
     * @returns {number} ゴミの種類（GarbageTypeの値）
     * @private
     */
    _6classToGarbageType(result6class) {
        // 6クラス分類からGarbageTypeへのマッピング（GarbageType enumを使用）
        const key = result6class[0].trim()
        const probabilitiesArray = result6class[1];

        const mapping = {
            "cardboard": GarbageType.CARDBOARD,
            "glass":     GarbageType.GLASS,  
            "metal":     GarbageType.METAL,
            "paper":     GarbageType.PAPER,
            "plastic":   GarbageType.PLASTIC,
            "trash":     GarbageType.TRASH
        };

        const garbageType = mapping[key];
        const probability = probabilitiesArray[garbageType]

        console.log("マッピング結果:", garbageType); // ここで値を確認
        if (garbageType === undefined) {
            console.warn(`未知のクラス: ${result6class}`);
            return GarbageType.UNKNOWN;
        }

        return [garbageType, probability];
    }
}