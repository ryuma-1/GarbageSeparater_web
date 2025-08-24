class ToResultViewConverter {
    /**
     * GarbageTypeのenum値を日本語名に変換
     * @param {number} type
     * @returns {string}
     */
    Convert(type, reliability) {

        let viewType;
        let viewReliability;

        switch (type) {
            case GarbageType.CARDBOARD:
                viewType = 'ダンボール';
                break;
            case GarbageType.GLASS:
                viewType = 'ガラス';
                break;
            case GarbageType.METAL:
                viewType = '金属';
                break;
            case GarbageType.PAPER:
                viewType = '紙';
                break;
            case GarbageType.PLASTIC:
                viewType = 'プラスチック';
                break;
            case GarbageType.TRASH:
                viewType = 'その他のゴミ';
                break;;
            case GarbageType.UNKNOWN:
                throw new Error('未知のゴミの種類です');
            default:
                throw new Error('無効なゴミの種類です');
        }

        viewReliability = reliability.toFixed(2) * 100 + '%'; // 信頼度をパーセンテージ形式で表示

        return new Result(viewType, viewReliability);
    }
}

class Result {
    constructor(sepalation, reliability) {
        if (!sepalation)    throw new Error('sepalationが指定されていません');
        if (!reliability)   throw new Error('reliabilityが指定されていません');

        this.sepalation     = sepalation;
        this.reliability    = reliability;
    }
}