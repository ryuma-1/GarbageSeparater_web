/**
 * TensorFlow.js版のゴミ分別リクエスター
 * predict.jsの機能を統合したフロントエンド処理クラス
 */
class SeparateRequesterToFront {
    constructor(imageFileRepository, reslultRepository, garbageSeparater, resultDisplay, waySearchPanel, separateBtn) {
        if (!imageFileRepository)   throw new Error('imageFileRepositoryが指定されていません');
        if (!reslultRepository)     throw new Error('resultRepositoryが指定されていません');
        if (!garbageSeparater)      throw new Error('garbageSeparaterが指定されていません')
        if (!resultDisplay)         throw new Error('resultDisplayerが指定されていません')
        if (!waySearchPanel)        throw new Error('waySearchBtnが指定されていません')
        if (!separateBtn)           throw new Error('separateBtnが指定されていません')
            
        this.imageFileRepository    = imageFileRepository;
        this.resultRepository       = reslultRepository;
        this.garbageSeparater       = garbageSeparater;
        this.resultDisplay          = resultDisplay;
        this.waySearchPanel         = waySearchPanel;
        this.separateBtn            = separateBtn;
    }
    async request() {
        try {
            this.resultDisplay.displayLoading()

            const imageFile = this.imageFileRepository.getImageFile();
            const result = await this.garbageSeparater.separate(imageFile)
            console.log(result.sepalation)
            this.resultRepository.save(result.sepalation);
            this.resultDisplay.displayResult(result)
            this.waySearchPanel.display();
            this.separateBtn.disable();

        } catch (e) {
            console.error(e.message);
            this.resultDisplay.displayError(e.message);
        }
    }
}
