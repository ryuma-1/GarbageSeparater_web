class GomisakuUrl {
    static KEYWORD_TAG = "#gomisaku_keyword:";

    constructor(pref, city, separation) {
        if (!pref) throw new Error('都道府県が指定されていません');
        if (!city) throw new Error('市町村が指定されていません');

        this._url = this.searchLink(pref, city, separation);
    }

    searchLink(pref, city, separation) {
        // 都道府県・市町村ごとのリンクマッピング（全市町村）
        // locationSelecter.js の cityOptions に対応する全ての都道府県・市町村を空文字で作成
        const urlMap = {
            "北海道": {
                "別海町": "https://www.gomisaku.jp/0257/?lang=ja",
                "深川市": "https://www.gomisaku.jp/0266/?lang=ja",
                "斜里町": "https://www.gomisaku.jp/0269/?lang=ja",
                "上富良野町": "https://www.gomisaku.jp/0271/?lang=ja",
                "池田町": "https://www.gomisaku.jp/0273/?lang=ja",
                "富良野市": "https://www.gomisaku.jp/0036/?lang=ja",
                "恵庭市": "https://www.gomisaku.jp/0047/?lang=ja",
                "留萌南部衛生組合": "https://www.gomisaku.jp/0318/?lang=ja",
                "網走市": "https://www.gomisaku.jp/0064/?lang=ja",
                "東神楽町": "https://www.gomisaku.jp/0324/?lang=ja",
                "江別市": "https://www.gomisaku.jp/0073/?lang=ja",
                "西天北五町衛生施設組合": "https://www.gomisaku.jp/0336/?lang=ja",
                "黒松内町": "https://www.gomisaku.jp/0337/?lang=ja",
                "美幌町": "https://www.gomisaku.jp/0095/?lang=ja",
                "北見市（北見自治区）": "https://www.gomisaku.jp/0352/?lang=ja",
                "北見市（端野自治区）": "https://www.gomisaku.jp/0353/?lang=ja",
                "北見市（常呂自治区）": "https://www.gomisaku.jp/0354/?lang=ja",
                "北見市（留辺蘂自治区）": "https://www.gomisaku.jp/0355/?lang=ja",
                "南富良野町": "https://www.gomisaku.jp/0372/?lang=ja",
                "置戸町": "https://www.gomisaku.jp/0144/?lang=ja",
                "ニセコ町": "https://www.gomisaku.jp/0171/?lang=ja",
                "札幌市": "https://www.gomisaku.jp/0186/?lang=ja",
                "大空町": "https://www.gomisaku.jp/0195/?lang=ja",
                "士別市": "https://www.gomisaku.jp/0212/?lang=ja",
                "音更町": "https://www.gomisaku.jp/0220/?lang=ja"
            },
            "岩手県": {
                "金ケ崎町": "https://www.gomisaku.jp/0062/?lang=ja",
                "久慈市": "https://www.gomisaku.jp/0072/?lang=ja",
                "花巻市": "https://www.gomisaku.jp/0143/?lang=ja",
                "田野畑村": "https://www.gomisaku.jp/0146/?lang=ja",
                "一関地区広域行政組合": "https://www.gomisaku.jp/0161/?lang=ja",
                "奥州金ケ崎行政事務組合": "https://www.gomisaku.jp/0235/?lang=ja"
            },
            "宮城県": {
                "気仙沼市": "https://www.gomisaku.jp/0157/?lang=ja",
                "仙台市": "https://www.gomisaku.jp/0199/?lang=ja"
            },
            "秋田県": {
                "羽後町": "https://www.gomisaku.jp/0077/?lang=ja",
                "北秋田市": "https://www.gomisaku.jp/0340/?lang=ja",
                "男鹿市": "https://www.gomisaku.jp/0214/?lang=ja"
            },
            "福島県": {
                "郡山市": "https://www.gomisaku.jp/0335/?lang=ja",
                "須賀川市": "https://www.gomisaku.jp/0085/?lang=ja",
                "柳津町": "https://www.gomisaku.jp/0236/?lang=ja"
            },
            "茨城県": {
                "下妻市": "https://www.gomisaku.jp/0014/?lang=ja",
                "土浦市": "https://www.gomisaku.jp/0034/?lang=ja",
                "筑西市": "https://www.gomisaku.jp/0160/?lang=ja",
                "鹿嶋市": "https://www.gomisaku.jp/0172/?lang=ja"
            },
            "栃木県": {
                "茂木町": "https://www.gomisaku.jp/0328/?lang=ja",
                "鹿沼市": "https://www.gomisaku.jp/0097/?lang=ja",
                "那須町": "https://www.gomisaku.jp/0233/?lang=ja",
                "宇都宮市": "https://www.gomisaku.jp/0253/?lang=ja"
            },
            "埼玉県": {
                "加須市": "https://www.gomisaku.jp/0007/?lang=ja",
                "蓮田白岡衛生組合": "https://www.gomisaku.jp/0013/?lang=ja",
                "熊谷市": "https://www.gomisaku.jp/0028/?lang=ja",
                "草加市": "https://www.gomisaku.jp/0029/?lang=ja",
                "宮代町": "https://www.gomisaku.jp/0325/?lang=ja",
                "久喜市（久喜地区）": "https://www.gomisaku.jp/0326/?lang=ja",
                "久喜市（菖蒲地区）": "https://www.gomisaku.jp/0327/?lang=ja",
                "久喜市（栗橋地区）": "https://www.gomisaku.jp/0329/?lang=ja",
                "久喜市（鷲宮地区）": "https://www.gomisaku.jp/0330/?lang=ja",
                "鴻巣市": "https://www.gomisaku.jp/0096/?lang=ja",
                "ふじみ野市": "https://www.gomisaku.jp/0102/?lang=ja",
                "所沢市": "https://www.gomisaku.jp/0361/?lang=ja",
                "深谷市": "https://www.gomisaku.jp/0135/?lang=ja",
                "狭山市": "https://www.gomisaku.jp/0213/?lang=ja",
                "川口市": "https://www.gomisaku.jp/0229/?lang=ja",
                "本庄市": "https://www.gomisaku.jp/0239/?lang=ja",
                "美里町": "https://www.gomisaku.jp/0240/?lang=ja",
                "上里町": "https://www.gomisaku.jp/0241/?lang=ja",
                "神川町": "https://www.gomisaku.jp/0242/?lang=ja",
                "坂戸市": "https://www.gomisaku.jp/0245/?lang=ja",
                "羽生市": "https://www.gomisaku.jp/0246/?lang=ja"
            },
            "千葉県": {
                "浦安市": "https://www.gomisaku.jp/0012/?lang=ja",
                "鎌ケ谷市": "https://www.gomisaku.jp/0018/?lang=ja",
                "市川市": "https://www.gomisaku.jp/0033/?lang=ja",
                "山武郡市環境衛生組合": "https://www.gomisaku.jp/0321/?lang=ja",
                "一宮町": "https://www.gomisaku.jp/0089/?lang=ja",
                "香取広域市町村圏事務組合": "https://www.gomisaku.jp/0092/?lang=ja"
            },
            "東京都": {
                "足立区": "https://www.gomisaku.jp/0258/?lang=ja",
                "新宿区": "https://www.gomisaku.jp/0263/?lang=ja",
                "品川区": "https://www.gomisaku.jp/0264/?lang=ja",
                "清瀬市": "https://www.gomisaku.jp/0015/?lang=ja",
                "西東京市": "https://www.gomisaku.jp/0017/?lang=ja",
                "日野市": "https://www.gomisaku.jp/0020/?lang=ja",
                "稲城市": "https://www.gomisaku.jp/0276/?lang=ja",
                "目黒区": "https://www.gomisaku.jp/0277/?lang=ja",
                "小金井市": "https://www.gomisaku.jp/0022/?lang=ja",
                "豊島区": "https://www.gomisaku.jp/0278/?lang=ja",
                "国分寺市": "https://www.gomisaku.jp/0023/?lang=ja",
                "墨田区": "https://www.gomisaku.jp/0279/?lang=ja",
                "文京区": "https://www.gomisaku.jp/0280/?lang=ja",
                "台東区": "https://www.gomisaku.jp/0282/?lang=ja",
                "東村山市": "https://www.gomisaku.jp/0027/?lang=ja",
                "中央区": "https://www.gomisaku.jp/0283/?lang=ja",
                "調布市": "https://www.gomisaku.jp/0030/?lang=ja",
                "昭島市": "https://www.gomisaku.jp/0049/?lang=ja",
                "大田区": "https://www.gomisaku.jp/0056/?lang=ja",
                "東久留米市": "https://www.gomisaku.jp/0069/?lang=ja",
                "立川市": "https://www.gomisaku.jp/0084/?lang=ja",
                "狛江市": "https://www.gomisaku.jp/0086/?lang=ja",
                "小平市": "https://www.gomisaku.jp/0101/?lang=ja",
                "北区": "https://www.gomisaku.jp/0370/?lang=ja",
                "葛飾区": "https://www.gomisaku.jp/0371/?lang=ja",
                "町田市（南地区）": "https://www.gomisaku.jp/0373/?lang=ja",
                "町田市（一般地区）": "https://www.gomisaku.jp/0374/?lang=ja",
                "港区": "https://www.gomisaku.jp/0166/?lang=ja",
                "練馬区": "https://www.gomisaku.jp/0170/?lang=ja",
                "江戸川区": "https://www.gomisaku.jp/0204/?lang=ja",
                "杉並区": "https://www.gomisaku.jp/0207/?lang=ja",
                "世田谷区": "https://www.gomisaku.jp/0210/?lang=ja",
                "八王子市": "https://www.gomisaku.jp/0230/?lang=ja"
            },
            "神奈川県": {
                "小田原市": "https://www.gomisaku.jp/0021/?lang=ja",
                "寒川町": "https://www.gomisaku.jp/0035/?lang=ja",
                "大井町": "https://www.gomisaku.jp/0037/?lang=ja",
                "松田町": "https://www.gomisaku.jp/0041/?lang=ja",
                "海老名市": "https://www.gomisaku.jp/0045/?lang=ja",
                "厚木市": "https://www.gomisaku.jp/0051/?lang=ja",
                "中井町": "https://www.gomisaku.jp/0066/?lang=ja",
                "開成町": "https://www.gomisaku.jp/0334/?lang=ja",
                "秦野市": "https://www.gomisaku.jp/0145/?lang=ja",
                "茅ヶ崎市": "https://www.gomisaku.jp/0147/?lang=ja",
                "横浜市": "https://www.gomisaku.jp/0183/?lang=ja",
                "川崎市": "https://www.gomisaku.jp/0196/?lang=ja",
                "相模原市": "https://www.gomisaku.jp/0206/?lang=ja",
                "南足柄市": "https://www.gomisaku.jp/0237/?lang=ja"
            },
            "新潟県": {
                "南魚沼市": "https://www.gomisaku.jp/0038/?lang=ja",
                "南魚沼市（大和地域）": "https://www.gomisaku.jp/0053/?lang=ja",
                "糸魚川市": "https://www.gomisaku.jp/0098/?lang=ja",
                "上越市": "https://www.gomisaku.jp/0152/?lang=ja",
                "新潟市": "https://www.gomisaku.jp/0203/?lang=ja",
                "小千谷市": "https://www.gomisaku.jp/0247/?lang=ja",
                "長岡市": "https://www.gomisaku.jp/0249/?lang=ja"
            },
            "富山県": {
                "富山市": "https://www.gomisaku.jp/0298/?lang=ja"
            },
            "石川県": {
                "金沢市": "https://www.gomisaku.jp/0268/?lang=ja",
                "小松市": "https://www.gomisaku.jp/0071/?lang=ja"
            },
            "山梨県": {
                "甲州市": "https://www.gomisaku.jp/0262/?lang=ja",
                "甲府市": "https://www.gomisaku.jp/0061/?lang=ja",
                "甲斐市（竜王地区）": "https://www.gomisaku.jp/0063/?lang=ja",
                "韮崎市": "https://www.gomisaku.jp/0319/?lang=ja",
                "甲斐市（敷島地区・双葉地区）": "https://www.gomisaku.jp/0065/?lang=ja"
            },
            "長野県": {
                "小諸市": "https://www.gomisaku.jp/0080/?lang=ja",
                "塩尻市": "https://www.gomisaku.jp/0141/?lang=ja"
            },
            "岐阜県": {
                "川辺町": "https://www.gomisaku.jp/0025/?lang=ja",
                "坂祝町": "https://www.gomisaku.jp/0046/?lang=ja",
                "大垣市": "https://www.gomisaku.jp/0100/?lang=ja",
                "富加町": "https://www.gomisaku.jp/0234/?lang=ja"
            },
            "静岡県": {
                "焼津市": "https://www.gomisaku.jp/0091/?lang=ja",
                "浜松市": "https://www.gomisaku.jp/0205/?lang=ja",
                "静岡市（葵・駿河区）": "https://www.gomisaku.jp/0208/?lang=ja",
                "静岡市（清水区）": "https://www.gomisaku.jp/0217/?lang=ja"
            },
            "愛知県": {
                "碧南市": "https://www.gomisaku.jp/0040/?lang=ja",
                "日進市": "https://www.gomisaku.jp/0074/?lang=ja",
                "春日井市": "https://www.gomisaku.jp/0356/?lang=ja",
                "弥富市": "https://www.gomisaku.jp/0142/?lang=ja",
                "名古屋市": "https://www.gomisaku.jp/0185/?lang=ja"
            },
            "三重県": {
                "鈴鹿市": "https://www.gomisaku.jp/0026/?lang=ja",
                "亀山市": "https://www.gomisaku.jp/0054/?lang=ja",
                "桑名市": "https://www.gomisaku.jp/0070/?lang=ja",
                "熊野市（旧熊野市）": "https://www.gomisaku.jp/0364/?lang=ja",
                "熊野市（旧紀和町）": "https://www.gomisaku.jp/0365/?lang=ja",
                "紀宝町": "https://www.gomisaku.jp/0254/?lang=ja"
            },
            "滋賀県": {
                "近江八幡市": "https://www.gomisaku.jp/0003/?lang=ja",
                "大津市": "https://www.gomisaku.jp/0006/?lang=ja",
                "高島市": "https://www.gomisaku.jp/0058/?lang=ja",
                "野洲市": "https://www.gomisaku.jp/0320/?lang=ja",
                "中部清掃組合": "https://www.gomisaku.jp/0323/?lang=ja",
                "多賀町": "https://www.gomisaku.jp/0076/?lang=ja",
                "湖北広域行政事務センター": "https://www.gomisaku.jp/0082/?lang=ja",
                "守山市": "https://www.gomisaku.jp/0218/?lang=ja"
            },
            "京都府": {
                "長岡京市": "https://www.gomisaku.jp/0004/?lang=ja",
                "宇治市": "https://www.gomisaku.jp/0005/?lang=ja",
                "向日市": "https://www.gomisaku.jp/0042/?lang=ja",
                "京丹後市": "https://www.gomisaku.jp/0052/?lang=ja",
                "精華町": "https://www.gomisaku.jp/0055/?lang=ja",
                "亀岡市": "https://www.gomisaku.jp/0079/?lang=ja",
                "京都市": "https://www.gomisaku.jp/0368/?lang=ja",
                "久御山町": "https://www.gomisaku.jp/0156/?lang=ja",
                "木津川市": "https://www.gomisaku.jp/0167/?lang=ja",
                "八幡市": "https://www.gomisaku.jp/0250/?lang=ja"
            },
            "大阪府": {
                "茨木市": "https://www.gomisaku.jp/0024/?lang=ja",
                "枚方市": "https://www.gomisaku.jp/0296/?lang=ja",
                "泉北環境整備施設組合": "https://www.gomisaku.jp/0043/?lang=ja",
                "島本町": "https://www.gomisaku.jp/0083/?lang=ja",
                "泉大津市": "https://www.gomisaku.jp/0099/?lang=ja",
                "吹田市": "https://www.gomisaku.jp/0358/?lang=ja",
                "八尾市": "https://www.gomisaku.jp/0140/?lang=ja",
                "大阪市": "https://www.gomisaku.jp/0184/?lang=ja",
                "堺市": "https://www.gomisaku.jp/0201/?lang=ja",
                "東大阪市": "https://www.gomisaku.jp/0231/?lang=ja"
            },
            "兵庫県": {
                "西宮市": "https://www.gomisaku.jp/0260/?lang=ja",
                "豊岡市": "https://www.gomisaku.jp/0261/?lang=ja",
                "高砂市": "https://www.gomisaku.jp/0050/?lang=ja",
                "赤穂市": "https://www.gomisaku.jp/0075/?lang=ja",
                "明石市": "https://www.gomisaku.jp/0348/?lang=ja",
                "神戸市": "https://www.gomisaku.jp/0188/?lang=ja",
                "尼崎市": "https://www.gomisaku.jp/0255/?lang=ja"
            },
            "奈良県": {
                "奈良市": "https://www.gomisaku.jp/0274/?lang=ja",
                "橿原市": "https://www.gomisaku.jp/0128/?lang=ja"
            },
            "島根県": {
                "奥出雲町": "https://www.gomisaku.jp/0081/?lang=ja",
                "浜田市": "https://www.gomisaku.jp/0362/?lang=ja",
                "川本町": "https://www.gomisaku.jp/0129/?lang=ja",
                "大田市": "https://www.gomisaku.jp/0179/?lang=ja"
            },
            "岡山県": {
                "倉敷市": "https://www.gomisaku.jp/0267/?lang=ja",
                "玉野市": "https://www.gomisaku.jp/0158/?lang=ja"
            },
            "広島県": {
                "世羅町": "https://www.gomisaku.jp/0272/?lang=ja",
                "廿日市市": "https://www.gomisaku.jp/0059/?lang=ja",
                "府中町": "https://www.gomisaku.jp/0068/?lang=ja",
                "広島市": "https://www.gomisaku.jp/0198/?lang=ja",
                "庄原市": "https://www.gomisaku.jp/0251/?lang=ja"
            },
            "山口県": {
                "下松市": "https://www.gomisaku.jp/0331/?lang=ja",
                "下関市": "https://www.gomisaku.jp/0351/?lang=ja"
            },
            "徳島県": {
                "阿南市": "https://www.gomisaku.jp/0367/?lang=ja"
            },
            "香川県": {
                "高松市": "https://www.gomisaku.jp/0284/?lang=ja"
            },
            "愛媛県": {
                "松山市": "https://www.gomisaku.jp/0252/?lang=ja"
            },
            "高知県": {
                "高知市": "https://www.gomisaku.jp/0359/?lang=ja"
            },
            "福岡県": {
                "久留米市": "https://www.gomisaku.jp/0349/?lang=ja",
                "福岡市": "https://www.gomisaku.jp/0187/?lang=ja",
                "北九州市": "https://www.gomisaku.jp/0200/?lang=ja"
            },
            "長崎県": {
                "長崎市": "https://www.gomisaku.jp/0265/?lang=ja"
            },
            "熊本県": {
                "宇城市": "https://www.gomisaku.jp/0094/?lang=ja",
                "熊本市": "https://www.gomisaku.jp/0103/?lang=ja",
                "宇土市": "https://www.gomisaku.jp/0127/?lang=ja",
                "美里町": "https://www.gomisaku.jp/0228/?lang=ja"
            },
            "宮崎県": {
                "日向市": "https://www.gomisaku.jp/0019/?lang=ja"
            }
        };
        if (urlMap[pref] && urlMap[pref][city]) {
            return urlMap[pref][city] + GomisakuUrl.KEYWORD_TAG + separation;;
        } else {
            // デフォルト: ごみサク公式サイト検索ページ
            return `https://gomisaku.jp/search/?pref=${encodeURIComponent(pref)}&city=${encodeURIComponent(city)}`;
        }
    }
}

