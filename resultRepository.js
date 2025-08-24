class ResultRepository {
    #result = null;

    save(result){
        if (!result) throw new Error('結果が指定されていません');
        this.#result = result;
    }

    load() {
        if (!this.#result) throw new Error('結果が保存されていません');
        return this.#result;
    }

    clear() {
        this.#result = null;
    }
}