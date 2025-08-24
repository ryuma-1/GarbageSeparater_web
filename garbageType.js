/**
 * ゴミの種類の定義
 * 開発の過程で種類を変える必要のあるときはこのオブジェクトを変える
 */
class GarbageType {
    static CARDBOARD    = 0;
    static GLASS        = 1;
    static METAL        = 2;
    static PAPER        = 3;
    static PLASTIC      = 4;
    static TRASH        = 5;
    static UNKNOWN      = 6;
}

// グローバルスコープにGarbageTypeを公開
window.GarbageType = GarbageType;
