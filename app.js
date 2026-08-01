/* =============================================================
   日本語の練習 — App Logic
   Canvas drawing, character data, word builder, sakura petals
   ============================================================= */

// ─── Character Data (Static JSON) ─────────────────────────────
const CHARACTER_DATA = {
  hiragana: [
    // Vocales
    { char: 'あ', romaji: 'a' },
    { char: 'い', romaji: 'i' },
    { char: 'う', romaji: 'u' },
    { char: 'え', romaji: 'e' },
    { char: 'お', romaji: 'o' },
    // K-
    { char: 'か', romaji: 'ka' },
    { char: 'き', romaji: 'ki' },
    { char: 'く', romaji: 'ku' },
    { char: 'け', romaji: 'ke' },
    { char: 'こ', romaji: 'ko' },
    // S-
    { char: 'さ', romaji: 'sa' },
    { char: 'し', romaji: 'shi' },
    { char: 'す', romaji: 'su' },
    { char: 'せ', romaji: 'se' },
    { char: 'そ', romaji: 'so' },
    // T-
    { char: 'た', romaji: 'ta' },
    { char: 'ち', romaji: 'chi' },
    { char: 'つ', romaji: 'tsu' },
    { char: 'て', romaji: 'te' },
    { char: 'と', romaji: 'to' },
    // N-
    { char: 'な', romaji: 'na' },
    { char: 'に', romaji: 'ni' },
    { char: 'ぬ', romaji: 'nu' },
    { char: 'ね', romaji: 'ne' },
    { char: 'の', romaji: 'no' },
    // H-
    { char: 'は', romaji: 'ha' },
    { char: 'ひ', romaji: 'hi' },
    { char: 'ふ', romaji: 'fu' },
    { char: 'へ', romaji: 'he' },
    { char: 'ほ', romaji: 'ho' },
    // M-
    { char: 'ま', romaji: 'ma' },
    { char: 'み', romaji: 'mi' },
    { char: 'む', romaji: 'mu' },
    { char: 'め', romaji: 'me' },
    { char: 'も', romaji: 'mo' },
    // Y-
    { char: 'や', romaji: 'ya' },
    { char: 'ゆ', romaji: 'yu' },
    { char: 'よ', romaji: 'yo' },
    // R-
    { char: 'ら', romaji: 'ra' },
    { char: 'り', romaji: 'ri' },
    { char: 'る', romaji: 'ru' },
    { char: 'れ', romaji: 're' },
    { char: 'ろ', romaji: 'ro' },
    // W- & N
    { char: 'わ', romaji: 'wa' },
    { char: 'を', romaji: 'wo' },
    { char: 'ん', romaji: 'n' },
  ],
  katakana: [
    // Vocales
    { char: 'ア', romaji: 'a' },
    { char: 'イ', romaji: 'i' },
    { char: 'ウ', romaji: 'u' },
    { char: 'エ', romaji: 'e' },
    { char: 'オ', romaji: 'o' },
    // K-
    { char: 'カ', romaji: 'ka' },
    { char: 'キ', romaji: 'ki' },
    { char: 'ク', romaji: 'ku' },
    { char: 'ケ', romaji: 'ke' },
    { char: 'コ', romaji: 'ko' },
    // S-
    { char: 'サ', romaji: 'sa' },
    { char: 'シ', romaji: 'shi' },
    { char: 'ス', romaji: 'su' },
    { char: 'セ', romaji: 'se' },
    { char: 'ソ', romaji: 'so' },
    // T-
    { char: 'タ', romaji: 'ta' },
    { char: 'チ', romaji: 'chi' },
    { char: 'ツ', romaji: 'tsu' },
    { char: 'テ', romaji: 'te' },
    { char: 'ト', romaji: 'to' },
    // N-
    { char: 'ナ', romaji: 'na' },
    { char: 'ニ', romaji: 'ni' },
    { char: 'ヌ', romaji: 'nu' },
    { char: 'ネ', romaji: 'ne' },
    { char: 'ノ', romaji: 'no' },
    // H-
    { char: 'ハ', romaji: 'ha' },
    { char: 'ヒ', romaji: 'hi' },
    { char: 'フ', romaji: 'fu' },
    { char: 'ヘ', romaji: 'he' },
    { char: 'ホ', romaji: 'ho' },
    // M-
    { char: 'マ', romaji: 'ma' },
    { char: 'ミ', romaji: 'mi' },
    { char: 'ム', romaji: 'mu' },
    { char: 'メ', romaji: 'me' },
    { char: 'モ', romaji: 'mo' },
    // Y-
    { char: 'ヤ', romaji: 'ya' },
    { char: 'ユ', romaji: 'yu' },
    { char: 'ヨ', romaji: 'yo' },
    // R-
    { char: 'ラ', romaji: 'ra' },
    { char: 'リ', romaji: 'ri' },
    { char: 'ル', romaji: 'ru' },
    { char: 'レ', romaji: 're' },
    { char: 'ロ', romaji: 'ro' },
    // W- & N
    { char: 'ワ', romaji: 'wa' },
    { char: 'ヲ', romaji: 'wo' },
    { char: 'ン', romaji: 'n' },
  ],
  kanji: [
    // Naturaleza
    { char: '水', romaji: 'mizu' },
    { char: '火', romaji: 'hi' },
    { char: '木', romaji: 'ki' },
    { char: '山', romaji: 'yama' },
    { char: '川', romaji: 'kawa' },
    { char: '田', romaji: 'ta' },
    { char: '石', romaji: 'ishi' },
    { char: '花', romaji: 'hana' },
    { char: '雨', romaji: 'ame' },
    { char: '風', romaji: 'kaze' },
    // Tiempo / Cielo
    { char: '日', romaji: 'hi' },
    { char: '月', romaji: 'tsuki' },
    { char: '空', romaji: 'sora' },
    { char: '星', romaji: 'hoshi' },
    // Personas / Cuerpo
    { char: '人', romaji: 'hito' },
    { char: '女', romaji: 'onna' },
    { char: '男', romaji: 'otoko' },
    { char: '子', romaji: 'ko' },
    { char: '目', romaji: 'me' },
    { char: '口', romaji: 'kuchi' },
    { char: '手', romaji: 'te' },
    { char: '足', romaji: 'ashi' },
    // Tamaño / Número
    { char: '大', romaji: 'ō' },
    { char: '小', romaji: 'shō' },
    { char: '中', romaji: 'chū' },
    { char: '一', romaji: 'ichi' },
    { char: '二', romaji: 'ni' },
    { char: '三', romaji: 'san' },
    { char: '四', romaji: 'shi' },
    { char: '五', romaji: 'go' },
    { char: '六', romaji: 'roku' },
    { char: '七', romaji: 'shichi' },
    { char: '八', romaji: 'hachi' },
    { char: '九', romaji: 'kyū' },
    { char: '十', romaji: 'jū' },
    { char: '百', romaji: 'hyaku' },
  ],
};

// ─── Word Examples (2+ per character) ─────────────────────────
const WORD_EXAMPLES = {
  hiragana: {
    'あ': [
      { word: 'あめ', romaji: 'ame', meaning: 'Lluvia' },
      { word: 'あさ', romaji: 'asa', meaning: 'Mañana' },
      { word: 'あか', romaji: 'aka', meaning: 'Rojo' },
    ],
    'い': [
      { word: 'いぬ', romaji: 'inu', meaning: 'Perro' },
      { word: 'いえ', romaji: 'ie', meaning: 'Casa' },
      { word: 'いし', romaji: 'ishi', meaning: 'Piedra' },
    ],
    'う': [
      { word: 'うみ', romaji: 'umi', meaning: 'Mar' },
      { word: 'うた', romaji: 'uta', meaning: 'Canción' },
    ],
    'え': [
      { word: 'えき', romaji: 'eki', meaning: 'Estación' },
      { word: 'えん', romaji: 'en', meaning: 'Yen / Círculo' },
    ],
    'お': [
      { word: 'おに', romaji: 'oni', meaning: 'Demonio' },
      { word: 'おと', romaji: 'oto', meaning: 'Sonido' },
      { word: 'おか', romaji: 'oka', meaning: 'Colina' },
    ],
    'か': [
      { word: 'かわ', romaji: 'kawa', meaning: 'Río' },
      { word: 'かみ', romaji: 'kami', meaning: 'Papel / Dios' },
      { word: 'かぜ', romaji: 'kaze', meaning: 'Viento' },
    ],
    'き': [
      { word: 'きく', romaji: 'kiku', meaning: 'Crisantemo' },
      { word: 'きた', romaji: 'kita', meaning: 'Norte' },
    ],
    'く': [
      { word: 'くも', romaji: 'kumo', meaning: 'Nube' },
      { word: 'くに', romaji: 'kuni', meaning: 'País' },
      { word: 'くち', romaji: 'kuchi', meaning: 'Boca' },
    ],
    'け': [
      { word: 'けさ', romaji: 'kesa', meaning: 'Esta mañana' },
      { word: 'けむり', romaji: 'kemuri', meaning: 'Humo' },
    ],
    'こ': [
      { word: 'ここ', romaji: 'koko', meaning: 'Aquí' },
      { word: 'こえ', romaji: 'koe', meaning: 'Voz' },
      { word: 'こい', romaji: 'koi', meaning: 'Carpa / Amor' },
    ],
    'さ': [
      { word: 'さくら', romaji: 'sakura', meaning: 'Cerezo' },
      { word: 'さかな', romaji: 'sakana', meaning: 'Pescado' },
    ],
    'し': [
      { word: 'しろ', romaji: 'shiro', meaning: 'Castillo / Blanco' },
      { word: 'しま', romaji: 'shima', meaning: 'Isla' },
    ],
    'す': [
      { word: 'すし', romaji: 'sushi', meaning: 'Sushi' },
      { word: 'すな', romaji: 'suna', meaning: 'Arena' },
    ],
    'せ': [
      { word: 'せかい', romaji: 'sekai', meaning: 'Mundo' },
      { word: 'せなか', romaji: 'senaka', meaning: 'Espalda' },
    ],
    'そ': [
      { word: 'そら', romaji: 'sora', meaning: 'Cielo' },
      { word: 'そと', romaji: 'soto', meaning: 'Afuera' },
    ],
    'た': [
      { word: 'たまご', romaji: 'tamago', meaning: 'Huevo' },
      { word: 'たべる', romaji: 'taberu', meaning: 'Comer' },
    ],
    'ち': [
      { word: 'ちず', romaji: 'chizu', meaning: 'Mapa' },
      { word: 'ちから', romaji: 'chikara', meaning: 'Fuerza' },
    ],
    'つ': [
      { word: 'つき', romaji: 'tsuki', meaning: 'Luna' },
      { word: 'つくえ', romaji: 'tsukue', meaning: 'Escritorio' },
    ],
    'て': [
      { word: 'てがみ', romaji: 'tegami', meaning: 'Carta' },
      { word: 'てんき', romaji: 'tenki', meaning: 'Clima' },
    ],
    'と': [
      { word: 'とり', romaji: 'tori', meaning: 'Pájaro' },
      { word: 'ともだち', romaji: 'tomodachi', meaning: 'Amigo' },
    ],
    'な': [
      { word: 'なつ', romaji: 'natsu', meaning: 'Verano' },
      { word: 'なまえ', romaji: 'namae', meaning: 'Nombre' },
    ],
    'に': [
      { word: 'にほん', romaji: 'nihon', meaning: 'Japón' },
      { word: 'にわ', romaji: 'niwa', meaning: 'Jardín' },
    ],
    'ぬ': [
      { word: 'ぬの', romaji: 'nuno', meaning: 'Tela' },
      { word: 'ぬる', romaji: 'nuru', meaning: 'Pintar' },
    ],
    'ね': [
      { word: 'ねこ', romaji: 'neko', meaning: 'Gato' },
      { word: 'ねる', romaji: 'neru', meaning: 'Dormir' },
    ],
    'の': [
      { word: 'のり', romaji: 'nori', meaning: 'Alga' },
      { word: 'のむ', romaji: 'nomu', meaning: 'Beber' },
    ],
    'は': [
      { word: 'はな', romaji: 'hana', meaning: 'Flor / Nariz' },
      { word: 'はし', romaji: 'hashi', meaning: 'Puente / Palillos' },
    ],
    'ひ': [
      { word: 'ひかり', romaji: 'hikari', meaning: 'Luz' },
      { word: 'ひと', romaji: 'hito', meaning: 'Persona' },
    ],
    'ふ': [
      { word: 'ふね', romaji: 'fune', meaning: 'Barco' },
      { word: 'ふゆ', romaji: 'fuyu', meaning: 'Invierno' },
    ],
    'へ': [
      { word: 'へや', romaji: 'heya', meaning: 'Habitación' },
      { word: 'へいわ', romaji: 'heiwa', meaning: 'Paz' },
    ],
    'ほ': [
      { word: 'ほし', romaji: 'hoshi', meaning: 'Estrella' },
      { word: 'ほん', romaji: 'hon', meaning: 'Libro' },
    ],
    'ま': [
      { word: 'まち', romaji: 'machi', meaning: 'Ciudad' },
      { word: 'まど', romaji: 'mado', meaning: 'Ventana' },
    ],
    'み': [
      { word: 'みず', romaji: 'mizu', meaning: 'Agua' },
      { word: 'みち', romaji: 'michi', meaning: 'Camino' },
    ],
    'む': [
      { word: 'むし', romaji: 'mushi', meaning: 'Insecto' },
      { word: 'むら', romaji: 'mura', meaning: 'Aldea' },
    ],
    'め': [
      { word: 'めがね', romaji: 'megane', meaning: 'Lentes' },
      { word: 'めし', romaji: 'meshi', meaning: 'Comida' },
    ],
    'も': [
      { word: 'もり', romaji: 'mori', meaning: 'Bosque' },
      { word: 'もも', romaji: 'momo', meaning: 'Durazno' },
    ],
    'や': [
      { word: 'やま', romaji: 'yama', meaning: 'Montaña' },
      { word: 'やさい', romaji: 'yasai', meaning: 'Verdura' },
    ],
    'ゆ': [
      { word: 'ゆき', romaji: 'yuki', meaning: 'Nieve' },
      { word: 'ゆめ', romaji: 'yume', meaning: 'Sueño' },
    ],
    'よ': [
      { word: 'よる', romaji: 'yoru', meaning: 'Noche' },
      { word: 'よむ', romaji: 'yomu', meaning: 'Leer' },
    ],
    'ら': [
      { word: 'らいねん', romaji: 'rainen', meaning: 'Próximo año' },
      { word: 'らく', romaji: 'raku', meaning: 'Fácil / Cómodo' },
    ],
    'り': [
      { word: 'りんご', romaji: 'ringo', meaning: 'Manzana' },
      { word: 'りゅう', romaji: 'ryū', meaning: 'Dragón' },
    ],
    'る': [
      { word: 'るす', romaji: 'rusu', meaning: 'Ausencia' },
      { word: 'みる', romaji: 'miru', meaning: 'Ver / Mirar' },
    ],
    'れ': [
      { word: 'れきし', romaji: 'rekishi', meaning: 'Historia' },
      { word: 'れい', romaji: 'rei', meaning: 'Ejemplo / Cero' },
    ],
    'ろ': [
      { word: 'ろうそく', romaji: 'rōsoku', meaning: 'Vela' },
      { word: 'ろく', romaji: 'roku', meaning: 'Seis' },
    ],
    'わ': [
      { word: 'わたし', romaji: 'watashi', meaning: 'Yo' },
      { word: 'わさび', romaji: 'wasabi', meaning: 'Wasabi' },
    ],
    'を': [
      { word: 'みずをのむ', romaji: 'mizu wo nomu', meaning: 'Beber agua' },
      { word: 'ほんをよむ', romaji: 'hon wo yomu', meaning: 'Leer un libro' },
    ],
    'ん': [
      { word: 'にほん', romaji: 'nihon', meaning: 'Japón' },
      { word: 'てんき', romaji: 'tenki', meaning: 'Clima' },
      { word: 'おんがく', romaji: 'ongaku', meaning: 'Música' },
    ],
  },
  katakana: {
    'ア': [
      { word: 'アイス', romaji: 'aisu', meaning: 'Helado (ice)' },
      { word: 'アニメ', romaji: 'anime', meaning: 'Animación' },
    ],
    'イ': [
      { word: 'インク', romaji: 'inku', meaning: 'Tinta (ink)' },
      { word: 'イタリア', romaji: 'itaria', meaning: 'Italia' },
    ],
    'ウ': [
      { word: 'ウイルス', romaji: 'uirusu', meaning: 'Virus' },
      { word: 'ウェブ', romaji: 'webu', meaning: 'Web' },
    ],
    'エ': [
      { word: 'エネルギー', romaji: 'enerugī', meaning: 'Energía' },
      { word: 'エレベーター', romaji: 'erebētā', meaning: 'Elevador' },
    ],
    'オ': [
      { word: 'オレンジ', romaji: 'orenji', meaning: 'Naranja' },
      { word: 'オフィス', romaji: 'ofisu', meaning: 'Oficina' },
    ],
    'カ': [
      { word: 'カメラ', romaji: 'kamera', meaning: 'Cámara' },
      { word: 'カレー', romaji: 'karē', meaning: 'Curry' },
    ],
    'キ': [
      { word: 'キッチン', romaji: 'kitchin', meaning: 'Cocina' },
      { word: 'キャンプ', romaji: 'kyanpu', meaning: 'Campamento' },
    ],
    'ク': [
      { word: 'クラス', romaji: 'kurasu', meaning: 'Clase' },
      { word: 'クリスマス', romaji: 'kurisumasu', meaning: 'Navidad' },
    ],
    'ケ': [
      { word: 'ケーキ', romaji: 'kēki', meaning: 'Pastel (cake)' },
      { word: 'ケチャップ', romaji: 'kechappu', meaning: 'Ketchup' },
    ],
    'コ': [
      { word: 'コーヒー', romaji: 'kōhī', meaning: 'Café' },
      { word: 'コンピュータ', romaji: 'konpyūta', meaning: 'Computadora' },
    ],
    'サ': [
      { word: 'サッカー', romaji: 'sakkā', meaning: 'Fútbol' },
      { word: 'サラダ', romaji: 'sarada', meaning: 'Ensalada' },
    ],
    'シ': [
      { word: 'シャツ', romaji: 'shatsu', meaning: 'Camisa' },
      { word: 'システム', romaji: 'shisutemu', meaning: 'Sistema' },
    ],
    'ス': [
      { word: 'スポーツ', romaji: 'supōtsu', meaning: 'Deporte' },
      { word: 'スマホ', romaji: 'sumaho', meaning: 'Smartphone' },
    ],
    'セ': [
      { word: 'セーター', romaji: 'sētā', meaning: 'Suéter' },
      { word: 'センター', romaji: 'sentā', meaning: 'Centro' },
    ],
    'ソ': [
      { word: 'ソファー', romaji: 'sofā', meaning: 'Sofá' },
      { word: 'ソース', romaji: 'sōsu', meaning: 'Salsa' },
    ],
    'タ': [
      { word: 'タクシー', romaji: 'takushī', meaning: 'Taxi' },
      { word: 'タオル', romaji: 'taoru', meaning: 'Toalla' },
    ],
    'チ': [
      { word: 'チーズ', romaji: 'chīzu', meaning: 'Queso' },
      { word: 'チョコレート', romaji: 'chokorēto', meaning: 'Chocolate' },
    ],
    'ツ': [
      { word: 'ツアー', romaji: 'tsuā', meaning: 'Tour' },
      { word: 'ツイッター', romaji: 'tsuittā', meaning: 'Twitter' },
    ],
    'テ': [
      { word: 'テレビ', romaji: 'terebi', meaning: 'Televisión' },
      { word: 'テスト', romaji: 'tesuto', meaning: 'Examen (test)' },
    ],
    'ト': [
      { word: 'トマト', romaji: 'tomato', meaning: 'Tomate' },
      { word: 'トイレ', romaji: 'toire', meaning: 'Baño (toilet)' },
    ],
    'ナ': [
      { word: 'ナイフ', romaji: 'naifu', meaning: 'Cuchillo (knife)' },
      { word: 'ナプキン', romaji: 'napukin', meaning: 'Servilleta' },
    ],
    'ニ': [
      { word: 'ニュース', romaji: 'nyūsu', meaning: 'Noticias (news)' },
      { word: 'ニット', romaji: 'nitto', meaning: 'Tejido de punto' },
    ],
    'ヌ': [
      { word: 'ヌードル', romaji: 'nūdoru', meaning: 'Fideos (noodle)' },
      { word: 'カヌー', romaji: 'kanū', meaning: 'Canoa' },
    ],
    'ネ': [
      { word: 'ネクタイ', romaji: 'nekutai', meaning: 'Corbata' },
      { word: 'ネット', romaji: 'netto', meaning: 'Red / Internet' },
    ],
    'ノ': [
      { word: 'ノート', romaji: 'nōto', meaning: 'Cuaderno (note)' },
      { word: 'ピアノ', romaji: 'piano', meaning: 'Piano' },
    ],
    'ハ': [
      { word: 'ハンバーガー', romaji: 'hanbāgā', meaning: 'Hamburguesa' },
      { word: 'ハート', romaji: 'hāto', meaning: 'Corazón (heart)' },
    ],
    'ヒ': [
      { word: 'ヒーロー', romaji: 'hīrō', meaning: 'Héroe' },
      { word: 'コーヒー', romaji: 'kōhī', meaning: 'Café' },
    ],
    'フ': [
      { word: 'フランス', romaji: 'furansu', meaning: 'Francia' },
      { word: 'フルーツ', romaji: 'furūtsu', meaning: 'Frutas' },
    ],
    'ヘ': [
      { word: 'ヘリコプター', romaji: 'herikoputā', meaning: 'Helicóptero' },
      { word: 'ヘルメット', romaji: 'herumetto', meaning: 'Casco' },
    ],
    'ホ': [
      { word: 'ホテル', romaji: 'hoteru', meaning: 'Hotel' },
      { word: 'ホーム', romaji: 'hōmu', meaning: 'Hogar (home)' },
    ],
    'マ': [
      { word: 'マンガ', romaji: 'manga', meaning: 'Manga / Cómic' },
      { word: 'マスク', romaji: 'masuku', meaning: 'Máscara' },
    ],
    'ミ': [
      { word: 'ミルク', romaji: 'miruku', meaning: 'Leche (milk)' },
      { word: 'ミュージック', romaji: 'myūjikku', meaning: 'Música' },
    ],
    'ム': [
      { word: 'ゲーム', romaji: 'gēmu', meaning: 'Juego (game)' },
      { word: 'チーム', romaji: 'chīmu', meaning: 'Equipo (team)' },
    ],
    'メ': [
      { word: 'メニュー', romaji: 'menyū', meaning: 'Menú' },
      { word: 'メール', romaji: 'mēru', meaning: 'Correo (mail)' },
    ],
    'モ': [
      { word: 'モデル', romaji: 'moderu', meaning: 'Modelo' },
      { word: 'モニター', romaji: 'monitā', meaning: 'Monitor' },
    ],
    'ヤ': [
      { word: 'タイヤ', romaji: 'taiya', meaning: 'Neumático (tire)' },
      { word: 'ヤクルト', romaji: 'yakuruto', meaning: 'Yakult' },
    ],
    'ユ': [
      { word: 'ユニフォーム', romaji: 'yunifōmu', meaning: 'Uniforme' },
      { word: 'ユーザー', romaji: 'yūzā', meaning: 'Usuario' },
    ],
    'ヨ': [
      { word: 'ヨーグルト', romaji: 'yōguruto', meaning: 'Yogurt' },
      { word: 'ヨーロッパ', romaji: 'yōroppa', meaning: 'Europa' },
    ],
    'ラ': [
      { word: 'ラーメン', romaji: 'rāmen', meaning: 'Ramen' },
      { word: 'ライオン', romaji: 'raion', meaning: 'León' },
    ],
    'リ': [
      { word: 'リモコン', romaji: 'rimokon', meaning: 'Control remoto' },
      { word: 'リュック', romaji: 'ryukku', meaning: 'Mochila' },
    ],
    'ル': [
      { word: 'ルール', romaji: 'rūru', meaning: 'Regla (rule)' },
      { word: 'ホテル', romaji: 'hoteru', meaning: 'Hotel' },
    ],
    'レ': [
      { word: 'レストラン', romaji: 'resutoran', meaning: 'Restaurante' },
      { word: 'レモン', romaji: 'remon', meaning: 'Limón' },
    ],
    'ロ': [
      { word: 'ロボット', romaji: 'robotto', meaning: 'Robot' },
      { word: 'ロケット', romaji: 'roketto', meaning: 'Cohete' },
    ],
    'ワ': [
      { word: 'ワイン', romaji: 'wain', meaning: 'Vino (wine)' },
      { word: 'ワイファイ', romaji: 'waifai', meaning: 'WiFi' },
    ],
    'ヲ': [
      { word: 'ヲタク', romaji: 'otaku', meaning: 'Otaku / Fanático' },
      { word: 'ミズヲノム', romaji: 'mizu wo nomu', meaning: 'Beber agua' },
    ],
    'ン': [
      { word: 'パン', romaji: 'pan', meaning: 'Pan' },
      { word: 'ラーメン', romaji: 'rāmen', meaning: 'Ramen' },
      { word: 'レモン', romaji: 'remon', meaning: 'Limón' },
    ],
  },
  kanji: {
    '水': [
      { word: '水曜日', romaji: 'suiyōbi', meaning: 'Miércoles' },
      { word: '水泳', romaji: 'suiei', meaning: 'Natación' },
    ],
    '火': [
      { word: '火曜日', romaji: 'kayōbi', meaning: 'Martes' },
      { word: '花火', romaji: 'hanabi', meaning: 'Fuegos artificiales' },
    ],
    '木': [
      { word: '木曜日', romaji: 'mokuyōbi', meaning: 'Jueves' },
      { word: '大木', romaji: 'taiboku', meaning: 'Árbol grande' },
    ],
    '山': [
      { word: '富士山', romaji: 'fujisan', meaning: 'Monte Fuji' },
      { word: '火山', romaji: 'kazan', meaning: 'Volcán' },
    ],
    '川': [
      { word: '小川', romaji: 'ogawa', meaning: 'Arroyo' },
      { word: '川上', romaji: 'kawakami', meaning: 'Río arriba' },
    ],
    '田': [
      { word: '田んぼ', romaji: 'tanbo', meaning: 'Arrozal' },
      { word: '田舎', romaji: 'inaka', meaning: 'Campo / Rural' },
    ],
    '石': [
      { word: '宝石', romaji: 'hōseki', meaning: 'Joya / Gema' },
      { word: '石橋', romaji: 'ishibashi', meaning: 'Puente de piedra' },
    ],
    '花': [
      { word: '花見', romaji: 'hanami', meaning: 'Ver flores de cerezo' },
      { word: '花火', romaji: 'hanabi', meaning: 'Fuegos artificiales' },
    ],
    '雨': [
      { word: '大雨', romaji: 'ōame', meaning: 'Lluvia fuerte' },
      { word: '雨天', romaji: 'uten', meaning: 'Día lluvioso' },
    ],
    '風': [
      { word: '台風', romaji: 'taifū', meaning: 'Tifón' },
      { word: '風景', romaji: 'fūkei', meaning: 'Paisaje' },
    ],
    '日': [
      { word: '日本', romaji: 'nihon', meaning: 'Japón' },
      { word: '日曜日', romaji: 'nichiyōbi', meaning: 'Domingo' },
      { word: '毎日', romaji: 'mainichi', meaning: 'Todos los días' },
    ],
    '月': [
      { word: '月曜日', romaji: 'getsuyōbi', meaning: 'Lunes' },
      { word: '今月', romaji: 'kongetsu', meaning: 'Este mes' },
    ],
    '空': [
      { word: '空港', romaji: 'kūkō', meaning: 'Aeropuerto' },
      { word: '青空', romaji: 'aozora', meaning: 'Cielo azul' },
    ],
    '星': [
      { word: '星座', romaji: 'seiza', meaning: 'Constelación' },
      { word: '流れ星', romaji: 'nagareboshi', meaning: 'Estrella fugaz' },
    ],
    '人': [
      { word: '日本人', romaji: 'nihonjin', meaning: 'Persona japonesa' },
      { word: '大人', romaji: 'otona', meaning: 'Adulto' },
    ],
    '女': [
      { word: '女の子', romaji: 'onnanoko', meaning: 'Niña' },
      { word: '女性', romaji: 'josei', meaning: 'Mujer' },
    ],
    '男': [
      { word: '男の子', romaji: 'otokonoko', meaning: 'Niño' },
      { word: '男性', romaji: 'dansei', meaning: 'Hombre' },
    ],
    '子': [
      { word: '子供', romaji: 'kodomo', meaning: 'Niño/a' },
      { word: '女の子', romaji: 'onnanoko', meaning: 'Niña' },
    ],
    '目': [
      { word: '目玉', romaji: 'medama', meaning: 'Globo ocular' },
      { word: '一目', romaji: 'hitome', meaning: 'Una mirada' },
    ],
    '口': [
      { word: '入口', romaji: 'iriguchi', meaning: 'Entrada' },
      { word: '出口', romaji: 'deguchi', meaning: 'Salida' },
    ],
    '手': [
      { word: '手紙', romaji: 'tegami', meaning: 'Carta' },
      { word: '上手', romaji: 'jōzu', meaning: 'Hábil / Bueno' },
    ],
    '足': [
      { word: '足跡', romaji: 'ashiato', meaning: 'Huella' },
      { word: '遠足', romaji: 'ensoku', meaning: 'Excursión' },
    ],
    '大': [
      { word: '大学', romaji: 'daigaku', meaning: 'Universidad' },
      { word: '大好き', romaji: 'daisuki', meaning: 'Me encanta' },
    ],
    '小': [
      { word: '小学校', romaji: 'shōgakkō', meaning: 'Escuela primaria' },
      { word: '小さい', romaji: 'chiisai', meaning: 'Pequeño' },
    ],
    '中': [
      { word: '中学校', romaji: 'chūgakkō', meaning: 'Secundaria' },
      { word: '中国', romaji: 'chūgoku', meaning: 'China' },
    ],
    '一': [
      { word: '一人', romaji: 'hitori', meaning: 'Una persona / Solo' },
      { word: '一番', romaji: 'ichiban', meaning: 'El número uno' },
    ],
    '二': [
      { word: '二人', romaji: 'futari', meaning: 'Dos personas' },
      { word: '二月', romaji: 'nigatsu', meaning: 'Febrero' },
    ],
    '三': [
      { word: '三月', romaji: 'sangatsu', meaning: 'Marzo' },
      { word: '三角', romaji: 'sankaku', meaning: 'Triángulo' },
    ],
    '四': [
      { word: '四月', romaji: 'shigatsu', meaning: 'Abril' },
      { word: '四季', romaji: 'shiki', meaning: 'Las cuatro estaciones' },
    ],
    '五': [
      { word: '五月', romaji: 'gogatsu', meaning: 'Mayo' },
      { word: '五人', romaji: 'gonin', meaning: 'Cinco personas' },
    ],
    '六': [
      { word: '六月', romaji: 'rokugatsu', meaning: 'Junio' },
      { word: '六本木', romaji: 'roppongi', meaning: 'Roppongi (barrio)' },
    ],
    '七': [
      { word: '七月', romaji: 'shichigatsu', meaning: 'Julio' },
      { word: '七夕', romaji: 'tanabata', meaning: 'Fiesta de las estrellas' },
    ],
    '八': [
      { word: '八月', romaji: 'hachigatsu', meaning: 'Agosto' },
      { word: '八百屋', romaji: 'yaoya', meaning: 'Verdulería' },
    ],
    '九': [
      { word: '九月', romaji: 'kugatsu', meaning: 'Septiembre' },
      { word: '九州', romaji: 'kyūshū', meaning: 'Kyūshū (isla)' },
    ],
    '十': [
      { word: '十月', romaji: 'jūgatsu', meaning: 'Octubre' },
      { word: '十分', romaji: 'jūbun', meaning: 'Suficiente' },
    ],
    '百': [
      { word: '百円', romaji: 'hyakuen', meaning: 'Cien yenes' },
      { word: '百科', romaji: 'hyakka', meaning: 'Enciclopedia' },
    ],
  },
};

// ─── State ─────────────────────────────────────────────────────
let currentMode = 'hiragana';
let selectedChar = null;
let guideEnabled = true;
let wordChars = [];
let strokes = [];       // Array of strokes, each stroke is array of points
let currentStroke = [];
let isDrawing = false;

// ─── DOM References ────────────────────────────────────────────
const canvas = document.getElementById('draw-canvas');
const ctx = canvas.getContext('2d');
const guideLabel = document.getElementById('guide-label');
const canvasRomaji = document.getElementById('canvas-romaji');
const charGrid = document.getElementById('char-grid');
const wordCharsEl = document.getElementById('word-chars');
const canvasWrapper = document.getElementById('canvas-wrapper');

const btnUndo = document.getElementById('btn-undo');
const btnClear = document.getElementById('btn-clear');
const btnConfirm = document.getElementById('btn-confirm');
const btnGuide = document.getElementById('btn-guide');
const btnDeleteLast = document.getElementById('btn-delete-last');
const btnClearWord = document.getElementById('btn-clear-word');
const btnRandom = document.getElementById('btn-random');

// ─── Initialize ────────────────────────────────────────────────
function init() {
  setupCanvas();
  setupModeNav();
  setupCanvasControls();
  setupWordControls();
  setupRandomBtn();
  renderCharGrid();
  createSakuraPetals();

  // Select first character by default
  const firstChar = CHARACTER_DATA[currentMode][0];
  if (firstChar) selectCharacter(firstChar);
}

// ─── Canvas Setup ──────────────────────────────────────────────
function setupCanvas() {
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse events
  canvas.addEventListener('mousedown', startStroke);
  canvas.addEventListener('mousemove', continueStroke);
  canvas.addEventListener('mouseup', endStroke);
  canvas.addEventListener('mouseleave', endStroke);

  // Touch events
  canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
  canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
  canvas.addEventListener('touchend', handleTouchEnd);
  canvas.addEventListener('touchcancel', handleTouchEnd);
}

function resizeCanvas() {
  const wrapper = canvasWrapper;
  const rect = wrapper.getBoundingClientRect();
  const padding = 16; // 8px padding on each side
  const size = Math.min(rect.width, rect.height) - padding;

  canvas.width = size * window.devicePixelRatio;
  canvas.height = size * window.devicePixelRatio;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';

  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  redrawCanvas();
}

// ─── Drawing Logic ─────────────────────────────────────────────
function getCanvasPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / (rect.width * window.devicePixelRatio)),
    y: (e.clientY - rect.top) * (canvas.height / (rect.height * window.devicePixelRatio)),
  };
}

function startStroke(e) {
  isDrawing = true;
  const pos = getCanvasPos(e);
  currentStroke = [pos];
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function continueStroke(e) {
  if (!isDrawing) return;
  const pos = getCanvasPos(e);
  currentStroke.push(pos);

  // Draw smooth line
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#3d1f2e';

  if (currentStroke.length >= 3) {
    const len = currentStroke.length;
    const p0 = currentStroke[len - 3];
    const p1 = currentStroke[len - 2];
    const p2 = currentStroke[len - 1];
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;

    ctx.beginPath();
    ctx.moveTo((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
    ctx.quadraticCurveTo(p1.x, p1.y, midX, midY);
    ctx.stroke();
  } else if (currentStroke.length === 2) {
    ctx.beginPath();
    ctx.moveTo(currentStroke[0].x, currentStroke[0].y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }
}

function endStroke() {
  if (!isDrawing) return;
  isDrawing = false;
  if (currentStroke.length > 0) {
    strokes.push([...currentStroke]);
    currentStroke = [];
  }
}

// Touch handlers
function handleTouchStart(e) {
  e.preventDefault();
  const touch = e.touches[0];
  startStroke({ clientX: touch.clientX, clientY: touch.clientY });
}

function handleTouchMove(e) {
  e.preventDefault();
  const touch = e.touches[0];
  continueStroke({ clientX: touch.clientX, clientY: touch.clientY });
}

function handleTouchEnd(e) {
  endStroke();
}

function redrawCanvas() {
  ctx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);

  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#3d1f2e';

  for (const stroke of strokes) {
    if (stroke.length < 2) continue;
    ctx.beginPath();
    ctx.moveTo(stroke[0].x, stroke[0].y);

    for (let i = 1; i < stroke.length - 1; i++) {
      const midX = (stroke[i].x + stroke[i + 1].x) / 2;
      const midY = (stroke[i].y + stroke[i + 1].y) / 2;
      ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, midX, midY);
    }

    const last = stroke[stroke.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }
}

// ─── Mode Navigation ──────────────────────────────────────────
function setupModeNav() {
  const buttons = document.querySelectorAll('.mode-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      if (mode === currentMode) return;

      currentMode = mode;
      buttons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      selectedChar = null;
      clearCanvas();
      renderCharGrid();

      // Select first character
      const firstChar = CHARACTER_DATA[currentMode][0];
      if (firstChar) selectCharacter(firstChar);
    });
  });
}

function setupRandomBtn() {
  if (btnRandom) {
    btnRandom.addEventListener('click', () => {
      const chars = CHARACTER_DATA[currentMode];
      if (chars && chars.length > 0) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        const charData = chars[randomIndex];
        selectCharacter(charData);
        
        // Scroll the button into view if possible
        const activeBtn = Array.from(charGrid.querySelectorAll('.char-btn')).find(
          btn => btn.querySelector('.char-jp').textContent === charData.char
        );
        if (activeBtn) {
          activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  }
}

// ─── Character Grid ────────────────────────────────────────────
function renderCharGrid() {
  const chars = CHARACTER_DATA[currentMode];
  charGrid.innerHTML = '';

  chars.forEach((charData, idx) => {
    const btn = document.createElement('button');
    btn.className = 'char-btn';
    btn.setAttribute('aria-label', `${charData.char} (${charData.romaji})`);
    btn.innerHTML = `
      <span class="char-jp">${charData.char}</span>
      <span class="char-romaji">${charData.romaji}</span>
    `;
    btn.style.animationDelay = `${idx * 0.04}s`;
    btn.addEventListener('click', () => selectCharacter(charData));
    charGrid.appendChild(btn);
  });
}

function selectCharacter(charData) {
  selectedChar = charData;

  // Update active state
  const btns = charGrid.querySelectorAll('.char-btn');
  btns.forEach(btn => {
    const jp = btn.querySelector('.char-jp').textContent;
    btn.classList.toggle('active', jp === charData.char);
  });

  // Update guide
  updateGuide();

  // Update word examples
  renderExamples(charData);

  // Clear canvas for new character
  clearCanvas();
}

function updateGuide() {
  if (selectedChar && guideEnabled) {
    guideLabel.textContent = selectedChar.char;
    guideLabel.style.opacity = '1';
    canvasRomaji.textContent = selectedChar.romaji;
  } else {
    guideLabel.textContent = '';
    guideLabel.style.opacity = '0';
    canvasRomaji.textContent = '';
  }
}

// ─── Canvas Controls ──────────────────────────────────────────
function setupCanvasControls() {
  btnUndo.addEventListener('click', undoStroke);
  btnClear.addEventListener('click', clearCanvas);
  btnConfirm.addEventListener('click', confirmCharacter);
  btnGuide.addEventListener('click', toggleGuide);
}

function undoStroke() {
  if (strokes.length === 0) return;
  strokes.pop();
  redrawCanvas();

  // Button animation
  btnUndo.style.transform = 'scale(0.92)';
  setTimeout(() => btnUndo.style.transform = '', 150);
}

function clearCanvas() {
  strokes = [];
  currentStroke = [];
  redrawCanvas();
}

function confirmCharacter() {
  if (!selectedChar) return;

  // Add character to word builder
  wordChars.push({ ...selectedChar });
  renderWord();

  // Pulse animation on confirm button
  btnConfirm.style.transform = 'scale(0.9)';
  setTimeout(() => btnConfirm.style.transform = '', 200);

  // Clear canvas for next character
  clearCanvas();
}

function toggleGuide() {
  guideEnabled = !guideEnabled;
  btnGuide.classList.toggle('active', guideEnabled);
  updateGuide();
}

// Initialize guide button state
btnGuide.classList.add('active');

// ─── Word Builder ─────────────────────────────────────────────
function setupWordControls() {
  btnDeleteLast.addEventListener('click', deleteLastChar);
  btnClearWord.addEventListener('click', clearWord);
}

function renderWord() {
  wordCharsEl.innerHTML = '';

  if (wordChars.length === 0) {
    wordCharsEl.innerHTML = '<span class="placeholder-text">Dibuja y confirma caracteres...</span>';
    return;
  }

  wordChars.forEach((charData, idx) => {
    const el = document.createElement('div');
    el.className = 'word-char';
    el.style.animationDelay = `${idx * 0.06}s`;
    el.innerHTML = `
      <span class="wc-jp">${charData.char}</span>
      <span class="wc-romaji">${charData.romaji}</span>
    `;
    wordCharsEl.appendChild(el);
  });
}

function deleteLastChar() {
  if (wordChars.length === 0) return;
  wordChars.pop();
  renderWord();

  btnDeleteLast.style.transform = 'scale(0.92)';
  setTimeout(() => btnDeleteLast.style.transform = '', 150);
}

function clearWord() {
  wordChars = [];
  renderWord();
}

// ─── Sakura Petals Animation ──────────────────────────────────
function createSakuraPetals() {
  const container = document.getElementById('sakura-container');
  const petalCount = 30;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    const isLeaf = Math.random() > 0.75;
    petal.className = isLeaf ? 'petal leaf' : 'petal';

    // Randomize properties
    const size = isLeaf ? (6 + Math.random() * 8) : (10 + Math.random() * 12);
    const left = Math.random() * 100;
    const delay = Math.random() * 20;
    const duration = 10 + Math.random() * 15;
    const rotation = Math.random() * 360;

    petal.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${isLeaf ? size * 0.6 : size}px;
      animation-delay: ${delay}s;
      animation-duration: ${duration}s;
      transform: rotate(${rotation}deg);
    `;

    container.appendChild(petal);
  }
}

// ─── Keyboard Shortcuts ───────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey) {
    if (e.key === 'z') {
      e.preventDefault();
      undoStroke();
    }
  }

  if (e.key === 'Enter') {
    e.preventDefault();
    confirmCharacter();
  }

  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (!isDrawing && strokes.length === 0) {
      deleteLastChar();
    }
  }
});

// ─── Word Examples Rendering ──────────────────────────────────
function renderExamples(charData) {
  const examplesList = document.getElementById('examples-list');
  const examples = WORD_EXAMPLES[currentMode]?.[charData.char];

  if (!examples || examples.length === 0) {
    examplesList.innerHTML = '<p class="examples-placeholder">No hay ejemplos para este carácter.</p>';
    return;
  }

  examplesList.innerHTML = '';

  examples.forEach((ex, idx) => {
    const card = document.createElement('div');
    card.className = 'example-card';
    card.style.animationDelay = `${idx * 0.08}s`;

    // Highlight the selected character within the word
    const highlightedWord = ex.word.split('').map(ch => {
      if (ch === charData.char) {
        return `<span class="highlight">${ch}</span>`;
      }
      return ch;
    }).join('');

    card.innerHTML = `
      <span class="example-word">${highlightedWord}</span>
      <div class="example-info">
        <span class="example-romaji">${ex.romaji}</span>
        <span class="example-meaning">${ex.meaning}</span>
      </div>
    `;

    examplesList.appendChild(card);
  });
}

// ─── Start ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
