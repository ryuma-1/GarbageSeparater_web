// DOMが完全に読み込まれた後に実行
document.addEventListener('DOMContentLoaded', function() {
    const app = new Main_Frontend();
    app.initialize();
});

class Main_Frontend {
    constructor() {
        console.log('Main_Frontendクラスが作成されました');
    }
    
    async initialize() {
        // HTML上のElementを取得
        const fileInputer       = document.getElementById('fileInputer');
        const separateBtnEle    = document.getElementById('separateBtn');
        const imagePreview      = document.getElementById('imagePreview');
        const uploadStatus      = document.getElementById('uploadStatus');
        const waySearchSection  = document.getElementById('waySearchSection');
        const waySearchBtnEle   = document.getElementById('waySearchBtn');

        // HTMLのqueryを取得
        const header        = document.querySelector('header');
        const uploadSection = document.querySelector('.image-upload-section');

        // インスタンス化
        const predecter             = new Predicter()
        const cnnAccessor           = new CnnModelAccessorIn6Class(predecter);
        const toResultViewConverter = new ToResultViewConverter()
        const garbageSeparater      = new GarbageSeparater(cnnAccessor, toResultViewConverter);
        const resultRepository      = new ResultRepository();
        const locationRepository    = new LocationRepository();
        const waySearcher           = new WaySearcher(locationRepository, resultRepository);
        const resultDisplay         = new ResultDisplay(uploadStatus);
        const imageFileRepository   = new ImageFileRepository();
        const animator              = new Animator(header, uploadSection, separateBtnEle, imagePreview);
        const waySearchPanel        = new Panel(waySearchSection, animator);
        const separateBtn           = new Btn(separateBtnEle, animator, 'ゴミを判別', '判別完了!');
        const imageUploader         = new ImageUploader(separateBtn, imagePreview, resultDisplay, imageFileRepository, waySearchPanel);
        const separateRequester     = new SeparateRequesterToFront(imageFileRepository, resultRepository, garbageSeparater, resultDisplay, waySearchPanel, separateBtn);
        const waySearchBtn          = new Btn(waySearchBtnEle, animator, 'ごみサク検索', 'これは表示されないはずだよ');
        const locationSelecter      = new LocationSelecter(locationRepository, waySearchBtn);


        document.getElementById('prefSelect')?.addEventListener('change', (e) => {
            locationSelecter.onSelectPref(e.target.value);
        });

        document.getElementById('citySelect')?.addEventListener('change', (e) => {
            locationSelecter.onSelectCity(e.target.value);
        });


        separateBtnEle?.addEventListener('mouseenter', () => {
            separateBtn.onMouseEnter();
        });

        separateBtnEle?.addEventListener('mouseleave', () => {
            separateBtn.onMouseLeave();
        });

        separateBtnEle?.addEventListener('click', () => {
            separateBtn.onPush();
            separateRequester.request(imageFileRepository);
        });

        // waySearchBtn（ごみサク検索ボタン）にもホバー・クリックアニメーションを追加
        waySearchBtnEle?.addEventListener('mouseenter', () => {
            waySearchBtn.onMouseEnter();
        });

        waySearchBtnEle?.addEventListener('mouseleave', () => {
            waySearchBtn.onMouseLeave();
        });

        waySearchBtnEle?.addEventListener('click', () => {
            waySearchBtn.onPush();
            waySearcher.search();
        });

        fileInputer?.addEventListener('change', (event) => {
            imageUploader.onUpload(event);
        });

        waySearchBtnEle?.addEventListener('click', () => {
            waySearcher.search();
        });

        // 結果表示ディスプレイを初期化
        resultDisplay.initialize();
        await predecter.Init();
        
        console.log('アプリケーションが初期化されました');
    }
}
