class GarbageSeparater {
    constructor(cnnAccessor, toResultViewConverter) {
        if (!cnnAccessor)           throw new Error("cnn_accessorが指定されていません");
        if (!toResultViewConverter) throw new Error ('toResultViewConverterが指定されません')

        this.cnnAccessor = cnnAccessor;
        this.toResultViewConverter = toResultViewConverter;
    }

    /**
     * 入力 → 分別対象のゴミの画像
     * ごみを分別してその結果を結果表示モジュールに渡す関数
     * @param {*} garbageImg - 分別対象のゴミの画像
     * @returns {Promise<string>} 分類結果
     */
    async separate(garbageImg) {
        if (!garbageImg) {
            throw new Error("garbage_imgが指定されていません");
        }

        try {
            // CNNモデルでゴミの種類を判定（非同期処理）
            const separateResult = await this.cnnAccessor.calcType(garbageImg);
            console.log(`分別結果: ${separateResult[0]}, 信頼度: ${separateResult[1]}`);
            const result = this.toResultViewConverter.Convert(separateResult[0], separateResult[1]);

            return result;
        } catch (error) {
            console.error("ゴミ分別処理でエラーが発生しました:", error);
            throw error;
        }
    }
}
