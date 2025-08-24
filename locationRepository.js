class LocationRepository {
    #pref = null;
    #city = null;


    savePref(Pref){
        if (!Pref) throw new Error('都道府県が指定されていません');
        this.#pref = Pref;
    }

    saveCity(City){
        if (!City) throw new Error('市町村が指定されていません');
        this.#city = City;
    }

    loadPref() {
        if (!this.#pref) throw new Error('都道府県が保存されていません');
        return this.#pref;
    }

    loadCity() {
        if (!this.#city) throw new Error('市町村が保存されていません');
        return this.#city;
    }

    clearLocation() {
        this.#pref = null;
        this.#city = null;
    }
}