// 処理の内容の表示機能を実装
class ResultDisplay {
    constructor(resutlDispaly) {
        if (!resutlDispaly) throw new Error('resultDisplayが指定されていません');

        this._resutlDispaly = resutlDispaly;
    }

    // 初期状態を設定
    initialize() {
        this._resutlDispaly.innerHTML = `
            <div style="color: #6c757d; text-align: center; padding: 30px; background-color: #f8f9fa; border: 2px dashed #dee2e6; border-radius: 8px;">
                <h3>📷 ゴミ分別システム</h3>
                <p style="font-size: 16px; margin: 15px 0;">
                    画像をアップロードして、ゴミの分別を開始してください
                </p>
                <p style="font-size: 14px; color: #868e96;">
                    対応形式: JPG, PNG, GIF, BMP
                </p>
            </div>
        `;
    }

    // 処理中のロード表示
    displayLoading() {
        this._resutlDispaly.innerHTML = `
            <div style="color: #007bff; text-align: center; padding: 20px; background-color: #e7f3ff; border: 1px solid #b8daff; border-radius: 8px;">
                <h3>🔄 処理中</h3>
                <p>画像を分析しています...</p>
                <div style="margin: 20px 0;">
                    <div class="loading-spinner" style="
                        border: 4px solid #f3f3f3;
                        border-top: 4px solid #007bff;
                        border-radius: 50%;
                        width: 40px;
                        height: 40px;
                        animation: spin 1s linear infinite;
                        margin: 0 auto;
                    "></div>
                </div>
                <p style="font-size: 14px; color: #666;">
                    しばらくお待ちください...
                </p>
                <style>
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                </style>
            </div>
        `;
    }

    // 処理結果を表示
    displayResult(result) {
        // test_image.jpgをイラストとして表示し、左右に動かすアニメーションを追加
        // const illustration = `
        //     <img src="resultImage/test_image.jpg" alt="分別イラスト" class="move-left-right" style="width:80px; height:auto; margin-bottom: 10px; border-radius: 8px; box-shadow: 0 2px 8px #b2dfdb55;">
        //     <style>
        //         @keyframes leftRight {
        //             0% { transform: translateX(0); }
        //             20% { transform: translateX(-20px); }
        //             50% { transform: translateX(20px); }
        //             80% { transform: translateX(-20px); }
        //             100% { transform: translateX(0); }
        //         }
        //         .move-left-right {
        //             animation: leftRight 2s infinite linear;
        //             display: inline-block;
        //         }
        //     </style>
        // `;
        this._resutlDispaly.innerHTML = `
            <div style="color: #28a745; text-align: center; padding: 20px; background-color: #d4edda; border: 1px solid #c3e6cb; border-radius: 8px;">
                <h3>✅ 処理完了</h3>
                <p><strong>分類結果:</strong> ${result.sepalation}</p>
                <p><strong>信頼度:</strong> ${result.reliability}</p>
            </div>
        `;
    }

    // エラー結果を表示
    displayError(message) {
        this._resutlDispaly.innerHTML = `
            <div style="color: #dc3545; text-align: center; padding: 20px; background-color: #f8d7da; border: 1px solid #f5c6cb; border-radius: 8px;">
                <h3>❌ エラー</h3>
                <p>${message}</p>
            </div>
        `;
    }
}

