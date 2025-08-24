class WaySearcher {
    constructor(locationRepository, resultRepository) {
        if (!locationRepository) throw new Error('locationRepositoryが指定されていません');
        if (!resultRepository) throw new Error('resultRepositoryが指定されていません');

        this.locationRepository = locationRepository;
        this.resultRepository   = resultRepository;
    }

    search() {
        try {
            const pref = this.locationRepository.loadPref();
            const city = this.locationRepository.loadCity();

            console.log(`ごみサクを呼び出し: 都道府県=${pref}, 市町村=${city}`);
            const separation = this.resultRepository.load();
            console.log(`ターゲット: ${separation}`);
            const url = new GomisakuUrl(pref, city, separation);
            console.log(`検索URL: ${url._url}`);
            window.open(url._url, '_blank'); // 新しいタブでリンクを開く

        } catch (error) {
            console.error('WaySearcher: 検索処理でエラーが発生しました:', error);
        }
    }
}