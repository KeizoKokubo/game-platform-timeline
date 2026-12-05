// id | 国内名（または原名） | 海外別名 | メーカー | 分類 | 国内初販 | 米国初販 | 開発年 | 概要 | 参考資料キー
// 分類: H=据置、P=携帯、B=両用、X=拡張、T=試作。日付は確認できる精度で記す。
window.sources = {
 brown:['Smithsonian｜Brown Box（所蔵資料）','https://www.si.edu/object/brown-box-1967-68%3Anmah_1301997'],
 odyssey:['Smithsonian｜Magnavox Odyssey（所蔵資料）','https://www.si.edu/object/magnavox-odyssey-video-game-unit-1972%3Anmah_1302004'],
 strong:['The Strong｜初期の家庭用ビデオゲーム（所蔵品展）','https://artsandculture.google.com/story/EQURMn3lzjV8JQ'],
 n:['任天堂｜会社の沿革（世代・国内発売時期）','https://www.nintendo.co.jp/corporate/history/index.html'],
 nen:['Nintendo｜Company History（米国展開の年・背景）','https://www.nintendo.co.jp/corporate/en/history/index.html'],
 f:['任天堂｜ファミコン年表','https://www.nintendo.com/jp/famicom/history/index.html'],
 sega:['セガ｜セガハード大百科（国内発売日・仕様）','https://www.sega.jp/history/hard/'],
 sony:['PlayStation｜30周年・歴史年表','https://www.playstation.com/ja-jp/playstation-history/1994-ps-one/'],
 sony95:['ソニー｜1996年年次報告書（初代PSの米国展開）','https://www.sony.com/en/SonyInfo/IR/library/ar/ar_sony_1996.pdf#page=25'],
 sony07:['ソニー｜2007年年次報告書（PS3の日米発売）','https://www.sony.com/en/SonyInfo/IR/library/ar/ar_sony_2007.pdf#page=37'],
 ps5:['PlayStation Blog｜PS5発売日の発表','https://blog.playstation.com/2020/09/16/playstation-5-launches-in-november-starting-at-399-99/'],
 xbox:['Xbox Wire｜初代Xboxの北米発売を振り返る','https://news.xbox.com/en-us/2016/11/15/celebrating-15-years-xbox/'],
 xboxone:['Xbox Wire｜Xbox Oneの初回発売地域と日程','https://news.xbox.com/en-us/2013/09/04/xbox-one-to-launch-on-november-22-2013-in-13-markets/'],
 xboxseries:['Xbox Wire｜Xbox Series X・Sの発売発表','https://news.xbox.com/en-us/2020/09/09/xbox-series-x-and-xbox-series-s-launching-november-10/'],
 pippin:['バンダイ・デジタル・エンタテインメント｜米国発表資料（保存版）','https://marathon.bungie.org/story/Bandai_Digital_Entertainment_pressrelease_16May96.html'],
 apple:['Apple｜Pippin開発資料（Computer History Museum保存版）','https://bitsavers.computerhistory.org/pdf/apple/mac/pippin/PPDV-ES001-DM_The_66_Most_Asked_Questions_Regarding_Pippin_Mar95.pdf'],
 real_launch:['The 3DO Company｜1994年2月の発表資料（保存版）','https://3do.world/index.php?title=Press_release%3A_1994-02-22%3A_3DO_System_price_Lowered_to_%24499'],
 pippin_jp:['Apple Directions｜日本での展開予定（1995年11月・保存版）','https://www.savagetaylor.com/wp-content/uploads/documents/Apple_Directions/Apple_Directions_1995/Apple_Directions_11-95.pdf#page=26'],
 real:['Virginia Computer Museum｜Panasonic 3DO FZ-1（所蔵機）','https://www.vacomputermuseum.org/collections/hardware/panasonic-3do/'],
 switch2:['Nintendo｜Switch 2発売発表','https://www.nintendo.com/us/whatsnew/nintendo-switch-2-launches-june-5-bringing-new-forms-of-game-communication-to-life/'],
 media:['Museum of Obsolete Media｜家庭用ゲーム機の記録媒体','https://obsoletemedia.org/data/video-game-console-media/']
};
window.platformRows = `
brown-box|ブラウンボックス|Brown Box|Sanders Associates|T|||1968|ラルフ・ベアらが開発した家庭用テレビゲームの試作機。Smithsonianでは製作年を1967–1968年と記録している。発売されていないため、年表上だけ1968年に置く。後のMagnavox Odysseyの原型。|brown,odyssey
odyssey|Magnavox Odyssey||Magnavox|H||1972||テレビにつないで遊ぶ初期の市販家庭用機。画面に貼るシートや付属品を組み合わせて遊んだ。|odyssey
home-pong|Atari Home Pong|Sears Tele-Games Pong|Atari / Sears|H||1975||アーケード版Pongを家庭向けにした専用機。ここで扱うのはSearsで販売された家庭用モデルで、1972年の業務用Pongとは別。|strong
channel-f|Fairchild Channel F|Video Entertainment System|Fairchild|H||1976||交換式ROMカートリッジを採用した初期の家庭用機。ソフトを換えて遊ぶという販売モデルの先駆け。|strong,media
rca-studio-ii|RCA Studio II||RCA|H||1977||本体に数字キーを備える初期のカートリッジ式ゲーム機。白黒表示でゲームを描いた。|media
color-tv-game-6|カラーテレビゲーム6||任天堂|H|1977|||テレビにつないで内蔵の対戦ゲームを遊ぶ専用機。カートリッジでソフトを交換する方式ではない。|n
atari-2600|Atari VCS|Atari 2600|Atari|H||1977||登場時の名称はVideo Computer System。後にAtari 2600と改称された。日本向けのAtari 2800は別カード。|strong,media
odyssey2|オデッセイ2|Magnavox Odyssey²|Magnavox|H|1982|1978||交換式カートリッジと本体のキーボードを備えた、初代Odysseyとは別の世代。日本は資料によって月が異なるため年のみ掲載。|media
cassette-vision|カセットビジョン||エポック社|H|1981-07|||エポック社のカートリッジ式家庭用ゲーム機。本体には複数の操作部が組み込まれた。|media
intellivision|Intellivision||Mattel Electronics|H||1980||方向入力用ディスクと数字キーが特徴。年表は米国の全国展開年で、先行販売は含めない。|media
game-and-watch|ゲーム＆ウオッチ|Game & Watch|任天堂|P|1980-04-28|1980||液晶・時計・ゲームを一体にしたシリーズ。国内日は最初の機種「ボール」を基準とする。|n,nen
colecovision|ColecoVision||Coleco|H||1982||『Donkey Kong』などのアーケード移植を展開した米国のカートリッジ機。|media
vectrex|光速船|Vectrex|GCE / ミルトン・ブラッドリー / バンダイ（日本）|H|1983|1982||画面を内蔵し、ベクタースキャンで線を描く家庭用機。日本ではバンダイが光速船として展開した。|media
famicom|ファミリーコンピュータ|Nintendo Entertainment System / NES|任天堂|H|1983-07-15|1985-10||ファミコンの海外仕様がNES。米国欄はニューヨークでの先行販売を示す。米国の全国展開は1986年。|f,nen
sg-1000|SG-1000||セガ|H|1983-07-15|||ファミコンと同日に日本で発売されたセガの初期家庭用機。海外には展開先があるが、米国欄とは区別する。|sega
atari-2800|Atari 2800||Atari|H|1983|||Atari 2600系を日本市場向けにしたモデル。米国の元モデルの発売はAtari VCSのカードを参照。|strong
super-cassette-vision|スーパーカセットビジョン||エポック社|H|1984-07|||カセットビジョンの後継機。海外展開の有無と米国発売の有無は同じではない。|media
mark-iii|セガ・マークIII|Sega Master System|セガ|H|1985-10-20|1986||海外向けMaster Systemは外装・仕様に違いがある同系統の機種。日本では1987年に「マスターシステム」名の別モデルも発売された。|sega
fds|ファミリーコンピュータ ディスクシステム||任天堂|X|1986-02-21|||ファミコン用の拡張機器。ディスクカードを使い、店頭での書き換えサービスが行われた。|f
atari-7800|Atari 7800||Atari|H||1986||一般流通での米国発売年を採用。Atari 2600用ゲームとの互換性を持つ。|media
pc-engine|PCエンジン|TurboGrafx-16|NECホームエレクトロニクス / ハドソン|H|1987-10-30|1989||日本では小型のゲームカード「HuCARD」を採用。米国版では外装と名称が異なる。|media
pc-engine-cd|PCエンジン CD-ROM²|TurboGrafx-CD|NECホームエレクトロニクス / ハドソン|X|1988-12-04|1989||PCエンジン系のCD-ROM拡張。音声や大きなデータを活用するソフトが登場した。|media
megadrive|メガドライブ|Sega Genesis|セガ|H|1988-10-29|1989||セガの16ビット機。米国ではGenesisとして展開され、欧州のMega Drive表記とは異なる。|sega
game-boy|ゲームボーイ|Game Boy|任天堂|P|1989-04-21|1989||カートリッジ交換式のモノクロ液晶携帯機。単三電池で駆動する。|n,nen
lynx|Atari Lynx||Atari|P|1990|1989||カラー液晶を搭載した初期の携帯ゲーム機。日本・米国での登場年が異なる。|media
game-gear|ゲームギア|Game Gear|セガ|P|1990-10-06|1991||バックライト付きカラー液晶を備えたセガの携帯機。|sega
super-famicom|スーパーファミコン|Super Nintendo Entertainment System / SNES|任天堂|H|1990-11-21|1991-08||北米版は本体・カートリッジの形状が日本版と異なる。日本版では色分けされたボタンも外観の特徴。|n,nen
neo-geo|ネオジオ|NEO GEO AES|SNK|H|1991-07-01|1991||家庭用販売のAESを掲載。1990年の業務用MVSや先行レンタルとは区別した。|media
pc-engine-gt|PCエンジンGT|TurboExpress|NECホームエレクトロニクス|P|1990-12-01|1990||PCエンジン系のカードを持ち歩いて遊べるカラー液晶携帯機。|media
mega-cd|メガCD|Sega CD|セガ|X|1991-12-12|1992||メガドライブ用CD-ROM拡張。追加の処理能力とCDの容量を使える。|sega
3do|3DO REAL|Panasonic R.E.A.L. 3DO Interactive Multiplayer|松下電器 / The 3DO Company|H|1994-03-20|1993-10||初代FZ-1を掲載。3DO社が規格を提供し、松下電器などが機器を製造した。CD-ROMのゲームとマルチメディア体験を前面に出した。|real_launch,real,media
jaguar|Atari Jaguar||Atari|H|1994|1993||米国は限定地域での初回発売年。全国展開とは区別し、日本は年までを掲載した。|media
playdia|プレイディア||バンダイ|H|1994-09|||赤外線リモコンとCD-ROMを使う機種。映像を選択肢で進める作品などが発売された。|media
saturn|セガサターン|Sega Saturn|セガ|H|1994-11-22|1995-05||CD-ROMを使う32ビット世代の据置機。米国では当初予定より早く、一部店舗で発売された。|sega
32x|スーパー32X|Sega 32X|セガ|X|1994-12-03|1994-11||メガドライブ／Genesis用の拡張機器。32X専用カートリッジがあり、セガサターンとは別系統。|sega
playstation|プレイステーション|PlayStation / PS1|ソニー・コンピュータエンタテインメント|H|1994-12-03|1995-09||CD-ROMを採用したソニー初のPlayStation。初期の日本・米国向けハードとソフトには地域の互換性制約があった。|sony,sony95
virtual-boy|バーチャルボーイ|Virtual Boy|任天堂|H|1995-07-21|1995-08||のぞき込んで立体映像を見る赤黒表示のゲーム機。電池駆動できるが、スタンドで使う設計のため本サイトでは据置に分類。|n,nen
pippin|ピピンアットマーク|Bandai Pippin @WORLD|バンダイ / Apple|H|1996-03|1996||AppleのPippin規格を使ったCD-ROM対応機。日本と米国で商品名が異なる。米国の発表日や販売予定と実売時期を区別し、ここでは年までを載せる。日本は一般販売の月を採用し、それ以前の試験販売は含めない。|pippin,pippin_jp,apple
nintendo64|NINTENDO 64|Nintendo 64|任天堂|H|1996-06-23|1996-09||カートリッジを採用した3D世代の据置機。標準コントローラにアナログスティックを備えた。|n,nen
gbc|ゲームボーイカラー|Game Boy Color|任天堂|P|1998-10-21|1998-11||カラー液晶への移行。従来のゲームボーイ用ソフトも動作する。|n,nen
neo-geo-pocket|ネオジオポケット||SNK|P|1998-10|||SNKのモノクロ液晶携帯機。米国でも発売されたカラー版とは分けて掲載した。|media
dreamcast|ドリームキャスト|Dreamcast|セガ|H|1998-11-27|1999-09-09||セガ最後の家庭用据置プラットフォーム。通信用モデムや、画面を備えたビジュアルメモリを活用した。|sega
wonderswan|ワンダースワン||バンダイ|P|1999-03-04|||横向き・縦向きの両方で遊べるボタン配置。日本で展開された携帯機。|media
neo-geo-pocket-color|ネオジオポケットカラー|Neo Geo Pocket Color|SNK|P|1999-03|1999||カラー化した後継機。SNKのアーケード作品をもとにした携帯向けタイトルも発売された。|media
ps2|プレイステーション2|PlayStation 2 / PS2|ソニー・コンピュータエンタテインメント|H|2000-03-04|2000-10-26||ゲームのほかDVDビデオの再生にも対応。初代PlayStation用ゲームとの互換性を持つ。|sony,media
wonderswan-color|ワンダースワンカラー||バンダイ|P|2000-12-09|||液晶をカラー化したワンダースワン。縦横に持ち替えられる設計を引き継いだ。|media
gba|ゲームボーイアドバンス|Game Boy Advance|任天堂|P|2001-03-21|2001-06-11||横長の本体にL/Rボタンを搭載。従来のゲームボーイ系のゲームにも対応した。|n,nen
gamecube|ニンテンドーゲームキューブ|Nintendo GameCube|任天堂|H|2001-09-14|2001-11-18||小型の光ディスクを採用した任天堂の据置機。日本と米国で発売が約2か月ずれた。|n,nen
xbox|Xbox||マイクロソフト|H|2002-02-22|2001-11-15||マイクロソフト初の据置ゲーム機。米国が先行し、翌年に日本で発売された。|xbox
gba-sp|ゲームボーイアドバンスSP|Game Boy Advance SP|任天堂|P|2003-02-14|2003-03-23||折りたたみ式のGBA。画面照明と充電式バッテリーを採用した。|n,nen
nintendo-ds|ニンテンドーDS|Nintendo DS|任天堂|P|2004-12-02|2004-11-21||2画面のうち下画面をタッチ操作に対応させた携帯機。米国が日本より先に発売した。|n,nen
psp|プレイステーション・ポータブル|PlayStation Portable / PSP|ソニー・コンピュータエンタテインメント|P|2004-12-12|2005-03-24||ワイド画面を備え、ゲームや映像の媒体としてUMDを採用した。|sony07,media
xbox360|Xbox 360||マイクロソフト|H|2005-12-10|2005-11-22||Xboxの第2世代。オンラインサービスとダウンロード配信を据置機の体験に組み込んだ。|xbox
ps3|プレイステーション3|PlayStation 3 / PS3|ソニー・コンピュータエンタテインメント|H|2006-11-11|2006-11-17||Blu-ray Discを採用し、Cellプロセッサを搭載した据置機。|sony07
wii|Wii||任天堂|H|2006-12-02|2006-11-19||Wiiリモコンで振る・指す操作を前面に出した据置機。米国、日本の順に発売。|n,nen
3ds|ニンテンドー3DS|Nintendo 3DS|任天堂|P|2011-02-26|2011-03-27||上画面で裸眼立体視に対応。ニンテンドーDS用ソフトとの互換にも対応した。|n,nen
vita|PlayStation Vita||ソニー・コンピュータエンタテインメント|P|2011-12-17|2012-02-22||左右のアナログスティックと背面タッチを搭載。米国欄は一般発売日で、先行バンドルは含めない。|sony,media
wii-u|Wii U||任天堂|H|2012-12-08|2012-11-18||画面付きコントローラのWii U GamePadを採用。本体と通信する機器であり、単独で動く携帯機ではない。|n,nen
ps4|PlayStation 4||ソニー・コンピュータエンタテインメント|H|2014-02-22|2013-11-15||米国が先行。ゲーム画面を録画・共有する操作をコントローラに組み込んだ。|sony
xbox-one|Xbox One||マイクロソフト|H|2014-09-04|2013-11-22||米国は初回発売地域。日本では翌年に発売された。|xboxone
switch|Nintendo Switch||任天堂|B|2017-03-03|2017-03-03||1台でテレビ・テーブル・携帯モードを切り替えられる。Joy-Conは左右に分離できる。|n,nen
switch-lite|Nintendo Switch Lite||任天堂|P|2019-09-20|2019-09-20||Switch系の携帯専用モデル。操作部を本体に一体化し、テレビへの出力機能はない。|n,nen
xbox-series|Xbox Series X / S||マイクロソフト|H|2020-11-10|2020-11-10||同日に発売された2機種を1カードに掲載。初期のSeries Xにはディスクドライブがあり、Series Sはダウンロード専用。|xboxseries
ps5|PlayStation 5||ソニー・インタラクティブエンタテインメント|H|2020-11-12|2020-11-12||通常版とデジタル・エディションが登場。SSDとDualSenseコントローラを採用。|ps5
switch-oled|Nintendo Switch（有機ELモデル）|Nintendo Switch – OLED Model|任天堂|B|2021-10-08|2021-10-08||有機EL画面と幅広いスタンドを採用したSwitch系モデル。新世代ではなく、初代Switchのソフトを共用する。|n,nen
switch2|Nintendo Switch 2||任天堂|B|2025-06-05|2025-06-05||据置・携帯の両用を引き継いだ後継機。磁力で着脱するJoy-Con 2などを導入した。|switch2,n
`.trim().split('\n').map(line=>line.split('|'));

window.hardwareDetails = {
  "brown-box": {
    "article": "Magnavox Odyssey",
    "cpu": "個別トランジスタによる回路",
    "memory": "汎用RAMなし",
    "feature": "テレビ上の光点をダイヤルで操作",
    "games": "卓球（試作ゲーム）",
    "tagline": "茶色い箱が、テレビに卓球を教えた"
  },
  "odyssey": {
    "article": "Magnavox Odyssey",
    "cpu": "ディスクリート回路",
    "memory": "汎用RAMなし",
    "feature": "テレビに色付きのシートを重ねて遊ぶ",
    "games": "Table Tennis、Cat and Mouse",
    "tagline": "コートの設営は、テレビにシートをぺたり"
  },
  "home-pong": {
    "article": "Pong",
    "cpu": "Pong専用LSI",
    "memory": "汎用RAMなし",
    "feature": "ダイヤルでパドルを上下させる",
    "games": "Pong（内蔵）",
    "tagline": "ダイヤル二つ、本日は卓球日和"
  },
  "channel-f": {
    "article": "Fairchild Channel F",
    "cpu": "Fairchild F8",
    "memory": "画面用2 KB",
    "feature": "ひねる・押す操作ができるスティック",
    "games": "Hockey、Tennis",
    "tagline": "選手交代？　いいえ、カセット交代！"
  },
  "rca-studio-ii": {
    "article": "RCA Studio II",
    "cpu": "RCA CDP1802",
    "memory": "512 B",
    "feature": "本体左右のテンキーで2人プレイ",
    "games": "Bowling、Freeway",
    "tagline": "テンキーが二組。電卓なら一組で足りる"
  },
  "color-tv-game-6": {
    "article": "Color TV-Game",
    "cpu": "専用LSI",
    "memory": "汎用RAMなし",
    "feature": "本体のダイヤルで6種類のゲームを操作",
    "games": "テニス、ホッケー",
    "tagline": "テニス部の部室は、茶の間です"
  },
  "atari-2600": {
    "article": "Atari 2600",
    "cpu": "MOS 6507",
    "memory": "128 B",
    "feature": "TIAチップでテレビの走査に合わせて描画",
    "games": "Adventure、Pitfall!",
    "tagline": "レバー一本、ボタン一個。さて、何して遊ぶ？"
  },
  "odyssey2": {
    "article": "Magnavox Odyssey 2",
    "cpu": "Intel 8048",
    "memory": "CPU内64 B＋外部128 B",
    "feature": "薄膜式キーボードを内蔵",
    "games": "K.C. Munchkin!",
    "tagline": "鍵盤ぎっしり、文字も打てる二代目"
  },
  "cassette-vision": {
    "article": "Cassette Vision",
    "cpu": "カセットごとに異なるゲーム用チップ",
    "memory": "カセット側に搭載（作品別）",
    "feature": "本体側にレバーとダイヤルを装備",
    "games": "きこりの与作、バトルベーダー",
    "tagline": "カセットを替えると、頭脳まで交代"
  },
  "intellivision": {
    "article": "Intellivision",
    "cpu": "General Instrument CP1610",
    "memory": "作業用16ビットRAM 352ワードほか",
    "feature": "16方向ディスクとテンキーを備える",
    "games": "Astrosmash、Utopia",
    "tagline": "十六方向に気が回る、丸い親指係"
  },
  "game-and-watch": {
    "article": "Game & Watch",
    "cpu": "シャープ製4ビットマイコン（機種別）",
    "memory": "マイコン内蔵（機種別）",
    "feature": "液晶上の決まった絵柄を点灯",
    "games": "ボール、ドンキーコング",
    "tagline": "時刻は正確、つい遊びすぎて遅刻"
  },
  "colecovision": {
    "article": "ColecoVision",
    "cpu": "Z80A",
    "memory": "主RAM 1 KB、映像用16 KB",
    "feature": "テンキー付きコントローラー",
    "games": "Donkey Kong、Zaxxon",
    "tagline": "ゴリラを連れて、ゲーセンからお引っ越し"
  },
  "vectrex": {
    "article": "Vectrex",
    "cpu": "Motorola 6809",
    "memory": "1 KB",
    "feature": "内蔵CRTに線を直接描く",
    "games": "Mine Storm、Star Castle",
    "tagline": "線だけで魅せる、ブラウン管の一筆画家"
  },
  "famicom": {
    "article": "Family Computer",
    "cpu": "リコー RP2A03",
    "memory": "主RAM 2 KB",
    "feature": "PPUが背景とスプライトを描画",
    "games": "スーパーマリオブラザーズ、ドンキーコング",
    "tagline": "二コンのマイクで、弟も一言"
  },
  "sg-1000": {
    "article": "SG-1000",
    "cpu": "Z80互換",
    "memory": "主RAM 1 KB、映像用16 KB",
    "feature": "カートリッジ交換式",
    "games": "サファリハンティング、ガールズガーデン",
    "tagline": "ファミコンと誕生日がかぶったセガの長男"
  },
  "atari-2800": {
    "article": "Atari 2800",
    "cpu": "MOS 6507",
    "memory": "128 B",
    "feature": "スティックとパドルの機能を一体化",
    "games": "Space Invaders、Pac-Man",
    "tagline": "回しても倒しても働く、二刀流のレバー"
  },
  "super-cassette-vision": {
    "article": "Super Cassette Vision",
    "cpu": "NEC μPD7801G",
    "memory": "映像用4 KB",
    "feature": "本体にコントローラーを収納",
    "games": "アストロウォーズ、ドラゴンボール ドラゴン大秘境",
    "tagline": "遊んだあとは、コントローラーも帰宅"
  },
  "mark-iii": {
    "article": "Master System",
    "cpu": "Z80互換",
    "memory": "主RAM 8 KB、映像用16 KB",
    "feature": "マイカードとカートリッジに対応（国内マークIII）",
    "games": "ファンタシースター、アレックスキッドのミラクルワールド",
    "tagline": "名刺サイズのカードにも、冒険が一枚"
  },
  "fds": {
    "article": "Famicom Disk System",
    "cpu": "ファミコン本体のCPUを使用",
    "memory": "アダプタに主RAM 32 KB、画像用8 KB",
    "feature": "書き換え可能なディスクカード",
    "games": "ゼルダの伝説、メトロイド",
    "tagline": "勇者よ、まずはB面にしてください"
  },
  "atari-7800": {
    "article": "Atari 7800",
    "cpu": "6502系",
    "memory": "4 KB",
    "feature": "MARIAチップによる描画",
    "games": "Food Fight、Ballblazer",
    "tagline": "昔のカセットまで面倒を見る三代目"
  },
  "pc-engine": {
    "article": "TurboGrafx-16",
    "cpu": "HuC6280",
    "memory": "主RAM 8 KB、映像用64 KB",
    "feature": "薄型のHuカードを採用",
    "games": "THE 功夫、PC原人",
    "tagline": "名刺入れに収まりそうな、大冒険"
  },
  "pc-engine-cd": {
    "article": "TurboGrafx-CD",
    "cpu": "PCエンジン本体のHuC6280",
    "memory": "初代CD-ROM²の追加RAM 64 KB、ADPCM用64 KB",
    "feature": "CD音源と音声再生",
    "games": "イースI・II、天外魔境 ZIRIA",
    "tagline": "勇者がしゃべった。テレビの前で聞き直す"
  },
  "megadrive": {
    "article": "Sega Genesis",
    "cpu": "Motorola 68000、補助Z80",
    "memory": "主RAM 64 KB、映像用64 KB",
    "feature": "YM2612によるFM音源",
    "games": "ソニック・ザ・ヘッジホッグ、ベア・ナックル",
    "tagline": "青いハリネズミにつき、スピード注意"
  },
  "game-boy": {
    "article": "Game Boy",
    "cpu": "シャープ製SM83コア",
    "memory": "作業用8 KB、映像用8 KB",
    "feature": "160×144ドット・4階調の液晶",
    "games": "テトリス、ポケットモンスター 赤・緑",
    "tagline": "落ちものパズルで、帰り道が短くなる"
  },
  "lynx": {
    "article": "Atari Lynx",
    "cpu": "65C02系",
    "memory": "64 KB",
    "feature": "左右を反転して持てるカラー携帯機",
    "games": "California Games、Blue Lightning",
    "tagline": "左利き？　じゃあ本体ごとひっくり返そう"
  },
  "game-gear": {
    "article": "Game Gear",
    "cpu": "Z80互換",
    "memory": "主RAM 8 KB、映像用16 KB",
    "feature": "バックライト付きカラー液晶",
    "games": "コラムス、ソニック＆テイルス",
    "tagline": "夜道も照らしそうな、電池六本の輝き"
  },
  "super-famicom": {
    "article": "Super Nintendo Entertainment System",
    "cpu": "リコー 5A22",
    "memory": "作業用128 KB、映像用64 KB",
    "feature": "モード7で背景を回転・拡大縮小",
    "games": "スーパーマリオワールド、F-ZERO",
    "tagline": "ハンドルを切れば、コースのほうが回る"
  },
  "neo-geo": {
    "article": "Neo Geo (system)",
    "cpu": "Motorola 68000、補助Z80",
    "memory": "主RAM 64 KB",
    "feature": "業務用MVSと同系統の基板構成",
    "games": "餓狼伝説、メタルスラッグ",
    "tagline": "ゲーセンを丸ごと連れてきた御曹司"
  },
  "pc-engine-gt": {
    "article": "TurboExpress",
    "cpu": "HuC6280",
    "memory": "主RAM 8 KB、映像用64 KB",
    "feature": "PCエンジンのHuカードを携帯して遊べる",
    "games": "PC原人、ボンバーマン",
    "tagline": "Huカードはそのまま、テレビはお留守番"
  },
  "mega-cd": {
    "article": "Sega CD",
    "cpu": "追加のMotorola 68000",
    "memory": "プログラム用512 KB、ワードRAM 256 KB",
    "feature": "画像の回転・拡大縮小用回路を追加",
    "games": "ソニック・ザ・ヘッジホッグCD、シルフィード",
    "tagline": "メガドラに音楽室を増築しました"
  },
  "3do": {
    "article": "3DO Interactive Multiplayer",
    "cpu": "ARM60",
    "memory": "主RAM 2 MB、映像用1 MB",
    "feature": "CD-ROMと専用画像処理チップ",
    "games": "Road Rash、The Need for Speed",
    "tagline": "同じ3DO、メーカーが違えば顔も違う"
  },
  "jaguar": {
    "article": "Atari Jaguar",
    "cpu": "Motorola 68000、Tom・Jerryに処理コア",
    "memory": "2 MB",
    "feature": "専用チップが画像・音声を分担",
    "games": "Tempest 2000、Alien vs Predator",
    "tagline": "ジャガーの足元、ボタンがいっぱい"
  },
  "playdia": {
    "article": "Playdia",
    "cpu": "東芝製TLCS-870系",
    "memory": "構成別の容量は未確認",
    "feature": "赤外線コントローラーで映像の展開を選ぶ",
    "games": "ドラゴンボールZ 真サイヤ人絶滅計画 地球編",
    "tagline": "リモコン片手に、アニメの監督席へ"
  },
  "saturn": {
    "article": "Sega Saturn",
    "cpu": "日立SH-2を2基",
    "memory": "主RAM 2 MB",
    "feature": "VDP1・VDP2が図形と背景を分担",
    "games": "バーチャファイター2、NiGHTS",
    "tagline": "土星の下で、SH-2が二人三脚"
  },
  "32x": {
    "article": "32X",
    "cpu": "日立SH-2を2基追加",
    "memory": "主RAM 256 KB、画像用256 KB",
    "feature": "本体と拡張機の映像を合成",
    "games": "バーチャレーシング デラックス、スター・ウォーズ アーケード",
    "tagline": "メガドラの頭に、32ビットの重ね着"
  },
  "playstation": {
    "article": "PlayStation (console)",
    "cpu": "MIPS R3000A互換",
    "memory": "主RAM 2 MB、映像用1 MB",
    "feature": "GTEが3D座標演算を支援",
    "games": "リッジレーサー、ファイナルファンタジーVII",
    "tagline": "丸、バツ、三角、四角。指が覚えた新しい言葉"
  },
  "virtual-boy": {
    "article": "Virtual Boy",
    "cpu": "NEC V810",
    "memory": "作業用64 KB",
    "feature": "左右別々の赤色LED表示で立体視",
    "games": "マリオズテニス、バーチャルボーイワリオランド",
    "tagline": "早すぎた立体派、赤一色の個展"
  },
  "pippin": {
    "article": "Apple Pippin",
    "cpu": "PowerPC 603",
    "memory": "標準6 MB（映像と共用）",
    "feature": "CD-ROMから起動するMacintosh系の設計",
    "games": "Gundam Virtual Modeler",
    "tagline": "ゲーム機の顔をした、リンゴの親戚"
  },
  "nintendo64": {
    "article": "Nintendo 64",
    "cpu": "NEC VR4300",
    "memory": "標準4 MB、増設時8 MB",
    "feature": "アナログの3Dスティックを搭載",
    "games": "スーパーマリオ64、ゼルダの伝説 時のオカリナ",
    "tagline": "三つ又の持ち手に、手は二本"
  },
  "gbc": {
    "article": "Game Boy Color",
    "cpu": "SM83系",
    "memory": "作業用32 KB、映像用16 KB",
    "feature": "カラー表示と初代ゲームボーイ互換",
    "games": "ポケットモンスター クリスタルバージョン",
    "tagline": "あの日のポケモン、今日はカラーでご対面"
  },
  "neo-geo-pocket": {
    "article": "Neo Geo Pocket",
    "cpu": "東芝TLCS-900/H、音声用Z80系",
    "memory": "主RAM 12 KB",
    "feature": "モノクロ8階調液晶",
    "games": "キング・オブ・ファイターズR-1",
    "tagline": "親指にだけ聞こえる、カチカチのゲーセン"
  },
  "dreamcast": {
    "article": "Dreamcast",
    "cpu": "日立SH-4",
    "memory": "主RAM 16 MB、映像用8 MB",
    "feature": "GD-ROMと液晶付きビジュアルメモリ",
    "games": "ソニックアドベンチャー、シェンムー",
    "tagline": "メモリーカードのくせに、ひとりで遊べる"
  },
  "wonderswan": {
    "article": "WonderSwan",
    "cpu": "NEC V30MZ",
    "memory": "16 KB",
    "feature": "縦持ち・横持ち両方に対応",
    "games": "グンペイ、チョコボの不思議なダンジョン for ワンダースワン",
    "tagline": "縦でも横でも、白鳥はご機嫌"
  },
  "neo-geo-pocket-color": {
    "article": "Neo Geo Pocket Color",
    "cpu": "東芝TLCS-900/H、音声用Z80系",
    "memory": "主RAM 12 KB",
    "feature": "160×152ドットのカラー液晶",
    "games": "SNK VS. CAPCOM 激突カードファイターズ",
    "tagline": "小さなリングに、SNKとカプコンが同席"
  },
  "ps2": {
    "article": "PlayStation 2",
    "cpu": "Emotion Engine",
    "memory": "主RAM 32 MB、描画用4 MB",
    "feature": "DVD-ROMとGraphics Synthesizerを採用",
    "games": "ファイナルファンタジーX、ICO",
    "tagline": "昼は冒険、夜は家族のDVD係"
  },
  "wonderswan-color": {
    "article": "WonderSwan Color",
    "cpu": "NEC V30MZ",
    "memory": "64 KB",
    "feature": "4096色から最大241色を同時表示",
    "games": "ファイナルファンタジー、ロマンシング サ・ガ",
    "tagline": "着せ替え上手な白鳥、今度は総天然色"
  },
  "gba": {
    "article": "Game Boy Advance",
    "cpu": "ARM7TDMI",
    "memory": "作業用256 KB＋内蔵32 KB",
    "feature": "240×160ドットの液晶とL・Rボタン",
    "games": "黄金の太陽 開かれし封印、メトロイド フュージョン",
    "tagline": "横に広がる冒険、肩にはLとR"
  },
  "gamecube": {
    "article": "GameCube",
    "cpu": "IBM Gekko",
    "memory": "主メモリ24 MB、補助16 MB",
    "feature": "8 cmの専用光ディスク",
    "games": "大乱闘スマッシュブラザーズDX、ピクミン",
    "tagline": "取っ手はあるけど、お弁当は入ってません"
  },
  "xbox": {
    "article": "Xbox (console)",
    "cpu": "Intel製Pentium III系",
    "memory": "64 MB（映像と共用）",
    "feature": "ハードディスクとLAN端子を標準搭載",
    "games": "Halo、Project Gotham Racing",
    "tagline": "黒い大箱、ハードディスクも同居中"
  },
  "gba-sp": {
    "article": "Game Boy Advance SP",
    "cpu": "ARM7TDMI",
    "memory": "作業用256 KB＋内蔵32 KB",
    "feature": "折りたたみ式。初期型はフロントライト付き",
    "games": "ポケットモンスター ファイアレッド・リーフグリーン",
    "tagline": "パタンと閉じて、冒険にしおりを"
  },
  "nintendo-ds": {
    "article": "Nintendo DS",
    "cpu": "ARM946E-S、ARM7TDMI",
    "memory": "主RAM 4 MB",
    "feature": "上下2画面と下画面のタッチ操作",
    "games": "nintendogs、おいでよ どうぶつの森",
    "tagline": "画面が二枚。下の子は、つつくと喜ぶ"
  },
  "psp": {
    "article": "PlayStation Portable",
    "cpu": "MIPS系Allegrex",
    "memory": "初期型32 MB、PSP-2000以降64 MB",
    "feature": "UMD光ディスクを採用（PSP goを除く）",
    "games": "モンスターハンターポータブル 2nd G",
    "tagline": "小さな円盤を連れて、ひと狩りいこう"
  },
  "xbox360": {
    "article": "Xbox 360",
    "cpu": "IBM Xenon",
    "memory": "512 MB（映像と共用）",
    "feature": "GPUに10 MBのeDRAMを併設",
    "games": "Halo 3、Gears of War",
    "tagline": "光る輪を囲んで、今夜もオンライン集合"
  },
  "ps3": {
    "article": "PlayStation 3",
    "cpu": "Cell Broadband Engine",
    "memory": "主RAM 256 MB、映像用256 MB",
    "feature": "Blu-ray DiscとRSXを搭載",
    "games": "リトルビッグプラネット、グランツーリスモ5",
    "tagline": "ディスクは青く、頭脳はCell"
  },
  "wii": {
    "article": "Wii",
    "cpu": "IBM Broadway",
    "memory": "内蔵24 MB＋外部64 MB",
    "feature": "Wiiリモコンで動きと指し示す位置を検出",
    "games": "Wii Sports、スーパーマリオギャラクシー",
    "tagline": "茶の間でボウリング。テレビの前を空けて！"
  },
  "3ds": {
    "article": "Nintendo 3DS",
    "cpu": "ARM11系",
    "memory": "初代128 MB",
    "feature": "上画面で裸眼立体視",
    "games": "スーパーマリオ 3Dランド、とびだせ どうぶつの森",
    "tagline": "メガネいらずの奥行き、加減は親指で"
  },
  "vita": {
    "article": "PlayStation Vita",
    "cpu": "ARM Cortex-A9（4コア）",
    "memory": "主RAM 512 MB、映像用128 MB",
    "feature": "背面タッチパッドと左右のアナログスティック",
    "games": "GRAVITY DAZE、ペルソナ4 ザ・ゴールデン",
    "tagline": "背中をなでると反応するゲーム機"
  },
  "wii-u": {
    "article": "Wii U",
    "cpu": "IBM Espresso",
    "memory": "2 GB",
    "feature": "画面付きGamePadに無線で映像を転送",
    "games": "スプラトゥーン、マリオカート8",
    "tagline": "テレビはどうぞ。続きは手元で"
  },
  "ps4": {
    "article": "PlayStation 4",
    "cpu": "AMD Jaguar（8コア）",
    "memory": "GDDR5 8 GB（初期型）",
    "feature": "タッチパッド付きのDUALSHOCK 4",
    "games": "Bloodborne、Horizon Zero Dawn",
    "tagline": "名場面が撮れたら、左手でSHARE"
  },
  "xbox-one": {
    "article": "Xbox One",
    "cpu": "AMD Jaguar（8コア）",
    "memory": "初期型DDR3 8 GB、ESRAM 32 MB",
    "feature": "Blu-rayドライブとHDMI入力",
    "games": "Forza Motorsport 5、Sunset Overdrive",
    "tagline": "テレビも通す、リビングの世話焼き"
  },
  "switch": {
    "article": "Nintendo Switch",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "着脱式Joy-Conとテレビ出力用ドック",
    "games": "ゼルダの伝説 ブレス オブ ザ ワイルド、スーパーマリオ オデッセイ",
    "tagline": "テレビを抜け出す、冒険の脱走名人"
  },
  "switch-lite": {
    "article": "Nintendo Switch Lite",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "操作部を一体化した携帯専用機",
    "games": "あつまれ どうぶつの森、ポケットモンスター ソード・シールド",
    "tagline": "旅支度は万全、テレビの出番はお休み"
  },
  "xbox-series": {
    "article": "Xbox Series X and Series S",
    "cpu": "AMD Zen 2（8コア）",
    "memory": "Series Xは16 GB、Series Sは10 GB",
    "feature": "両機ともNVMe SSDを内蔵",
    "games": "Forza Horizon 5、Halo Infinite",
    "tagline": "兄弟そろって俊足、靴箱サイズは別々"
  },
  "ps5": {
    "article": "PlayStation 5",
    "cpu": "AMD Zen 2（8コア）",
    "memory": "GDDR6 16 GB（初期型）",
    "feature": "専用SSDとDualSenseのアダプティブトリガー",
    "games": "Astro’s Playroom、Demon’s Souls",
    "tagline": "雨粒ひとつ、手のひら宛てにお届け"
  },
  "switch-oled": {
    "article": "Nintendo Switch OLED",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "7インチ有機EL画面と幅広いスタンド",
    "games": "メトロイド ドレッド、スプラトゥーン3",
    "tagline": "黒が自慢の七インチ、立ち姿もどっしり"
  },
  "switch2": {
    "article": "Nintendo Switch 2",
    "cpu": "NVIDIA製カスタムプロセッサー",
    "memory": "12 GB",
    "feature": "7.9インチ・1920×1080の液晶、磁力で装着するJoy-Con 2",
    "games": "マリオカート ワールド、ドンキーコング バナンザ",
    "tagline": "カチッと相棒、横に寝かせばマウス役"
  }
};
