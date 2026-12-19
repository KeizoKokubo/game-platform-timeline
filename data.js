// id | 国内名（または原名） | 海外別名 | メーカー | 分類 | 国内初販 | 米国初販 | 開発年 | 概要 | 参考資料キー
// 分類: H=据置、P=携帯、B=両用、X=拡張、T=試作。日付は確認できる精度で記す。
// 発売日の「-」は資料で未発売を確認済み（画面では「未発売」）。空欄は正式な発売を特定できていない（画面では「掲載なし」）。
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
 wp_pong:['Wikipedia（英語）｜Pong（家庭用版はSears専売）','https://en.wikipedia.org/wiki/Pong'],
 wp_colortv:['Wikipedia（英語）｜Color TV-Game（日本のみで発売）','https://en.wikipedia.org/wiki/Color_TV-Game'],
 wp_cv:['Wikipedia（英語）｜Cassette Vision（日本のみで発売）','https://en.wikipedia.org/wiki/Cassette_Vision'],
 wp_intv_ja:['Wikipedia（日本語）｜インテレビジョン（バンダイ版の国内発売）','https://ja.wikipedia.org/wiki/%E3%82%A4%E3%83%B3%E3%83%86%E3%83%AC%E3%83%93%E3%82%B8%E3%83%A7%E3%83%B3'],
 wp_coleco:['Wikipedia（英語）｜ColecoVision（発売地域）','https://en.wikipedia.org/wiki/ColecoVision'],
 wp_sg1000:['Wikipedia（英語）｜SG-1000（米国では未発売）','https://en.wikipedia.org/wiki/SG-1000'],
 wp_scv:['Wikipedia（英語）｜Super Cassette Vision（発売地域）','https://en.wikipedia.org/wiki/Super_Cassette_Vision'],
 wp_fds:['Wikipedia（英語）｜Family Computer Disk System（米国発売の中止）','https://en.wikipedia.org/wiki/Family_Computer_Disk_System'],
 wp_7800:['Wikipedia（英語）｜Atari 7800（発売地域）','https://en.wikipedia.org/wiki/Atari_7800'],
 wp_playdia:['Wikipedia（英語）｜Playdia（日本のみで発売）','https://en.wikipedia.org/wiki/Playdia'],
 wp_ngp:['Wikipedia（英語）｜Neo Geo Pocket（モノクロ版は北米で正式発売されず）','https://en.wikipedia.org/wiki/Neo_Geo_Pocket'],
 wp_ws:['Wikipedia（英語）｜WonderSwan（全機種が日本のみで発売）','https://en.wikipedia.org/wiki/WonderSwan'],
 media:['Museum of Obsolete Media｜家庭用ゲーム機の記録媒体','https://obsoletemedia.org/data/video-game-console-media/']
};
window.platformRows = `
brown-box|ブラウンボックス|Brown Box|Sanders Associates|T|||1968|ラルフ・ベアらが開発した家庭用テレビゲームの試作機。Smithsonianでは製作年を1967–1968年と記録している。発売されていないため、年表上だけ1968年に置く。後のMagnavox Odysseyの原型。|brown,odyssey
odyssey|Magnavox Odyssey||Magnavox|H||1972||テレビにつないで遊ぶ初期の市販家庭用機。画面に貼るシートや付属品を組み合わせて遊んだ。|odyssey
home-pong|Atari Home Pong|Sears Tele-Games Pong|Atari / Sears|H|-|1975||アーケード版Pongを家庭向けにした専用機。ここで扱うのはSearsで販売された家庭用モデルで、1972年の業務用Pongとは別。家庭用版はSearsの専売品として米国で売られ、日本での正式発売は確認できない。|strong,wp_pong
channel-f|Fairchild Channel F|Video Entertainment System|Fairchild|H||1976||交換式ROMカートリッジを採用した初期の家庭用機。ソフトを換えて遊ぶという販売モデルの先駆け。|strong,media
rca-studio-ii|RCA Studio II||RCA|H||1977||本体に数字キーを備える初期のカートリッジ式ゲーム機。白黒表示でゲームを描いた。|media
color-tv-game-6|カラーテレビゲーム6||任天堂|H|1977|-||テレビにつないで内蔵の対戦ゲームを遊ぶ専用機。カートリッジでソフトを交換する方式ではない。カラーテレビゲームのシリーズは日本のみで発売された。|n,wp_colortv
atari-2600|Atari VCS|Atari 2600|Atari|H||1977||登場時の名称はVideo Computer System。後にAtari 2600と改称された。日本向けのAtari 2800は別カード。|strong,media
odyssey2|オデッセイ2|Magnavox Odyssey²|Magnavox|H|1982|1978||交換式カートリッジと本体のキーボードを備えた、初代Odysseyとは別の世代。日本は資料によって月が異なるため年のみ掲載。|media
cassette-vision|カセットビジョン||エポック社|H|1981-07|-||エポック社のカートリッジ式家庭用ゲーム機。本体には複数の操作部が組み込まれた。日本のみで発売され、米国では発売されていない。|media,wp_cv
intellivision|Intellivision||Mattel Electronics|H|1982-07|1980||方向入力用ディスクと数字キーが特徴。年表は米国の全国展開年で、先行販売は含めない。日本ではバンダイが1982年7月に49,800円で発売した。|media,wp_intv_ja
game-and-watch|ゲーム＆ウオッチ|Game & Watch|任天堂|P|1980-04-28|1980||液晶・時計・ゲームを一体にしたシリーズ。国内日は最初の機種「ボール」を基準とする。|n,nen
colecovision|ColecoVision||Coleco|H|-|1982||『Donkey Kong』などのアーケード移植を展開した米国のカートリッジ機。発売地域は北米と欧州で、日本では正式発売されていない。|media,wp_coleco
vectrex|光速船|Vectrex|GCE / ミルトン・ブラッドリー / バンダイ（日本）|H|1983|1982||画面を内蔵し、ベクタースキャンで線を描く家庭用機。日本ではバンダイが光速船として展開した。|media
famicom|ファミリーコンピュータ|Nintendo Entertainment System / NES|任天堂|H|1983-07-15|1985-10||ファミコンの海外仕様がNES。米国欄はニューヨークでの先行販売を示す。米国の全国展開は1986年。|f,nen
sg-1000|SG-1000||セガ|H|1983-07-15|-||ファミコンと同日に日本で発売されたセガの初期家庭用機。海外には展開先があるが、米国欄とは区別する。|sega,wp_sg1000
atari-2800|Atari 2800||Atari|H|1983|||Atari 2600系を日本市場向けにしたモデル。米国の元モデルの発売はAtari VCSのカードを参照。|strong
super-cassette-vision|スーパーカセットビジョン||エポック社|H|1984-07|-||カセットビジョンの後継機。海外展開の有無と米国発売の有無は同じではない。発売地域は日本と欧州（フランス）で、米国では発売されていない。|media,wp_scv
mark-iii|セガ・マークIII|Sega Master System|セガ|H|1985-10-20|1986||海外向けMaster Systemは外装・仕様に違いがある同系統の機種。日本では1987年に「マスターシステム」名の別モデルも発売された。|sega
fds|ファミリーコンピュータ ディスクシステム||任天堂|X|1986-02-21|-||ファミコン用の拡張機器。ディスクカードを使い、店頭での書き換えサービスが行われた。1986年に米国発売が発表されたが、1988年までに中止された。|f,wp_fds
atari-7800|Atari 7800||Atari|H|-|1986||一般流通での米国発売年を採用。Atari 2600用ゲームとの互換性を持つ。発売地域は北米と欧州で、日本では発売されていない。|media,wp_7800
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
playdia|プレイディア||バンダイ|H|1994-09|-||赤外線リモコンとCD-ROMを使う機種。映像を選択肢で進める作品などが発売された。日本のみで発売された。|media,wp_playdia
saturn|セガサターン|Sega Saturn|セガ|H|1994-11-22|1995-05||CD-ROMを使う32ビット世代の据置機。米国では当初予定より早く、一部店舗で発売された。|sega
32x|スーパー32X|Sega 32X|セガ|X|1994-12-03|1994-11||メガドライブ／Genesis用の拡張機器。32X専用カートリッジがあり、セガサターンとは別系統。|sega
playstation|プレイステーション|PlayStation / PS1|ソニー・コンピュータエンタテインメント|H|1994-12-03|1995-09||CD-ROMを採用したソニー初のPlayStation。初期の日本・米国向けハードとソフトには地域の互換性制約があった。|sony,sony95
virtual-boy|バーチャルボーイ|Virtual Boy|任天堂|H|1995-07-21|1995-08||のぞき込んで立体映像を見る赤黒表示のゲーム機。電池駆動できるが、スタンドで使う設計のため本サイトでは据置に分類。|n,nen
pippin|ピピンアットマーク|Bandai Pippin @WORLD|バンダイ / Apple|H|1996-03|1996||AppleのPippin規格を使ったCD-ROM対応機。日本と米国で商品名が異なる。米国の発表日や販売予定と実売時期を区別し、ここでは年までを載せる。日本は一般販売の月を採用し、それ以前の試験販売は含めない。|pippin,pippin_jp,apple
nintendo64|NINTENDO 64|Nintendo 64|任天堂|H|1996-06-23|1996-09||カートリッジを採用した3D世代の据置機。標準コントローラにアナログスティックを備えた。|n,nen
gbc|ゲームボーイカラー|Game Boy Color|任天堂|P|1998-10-21|1998-11||カラー液晶への移行。従来のゲームボーイ用ソフトも動作する。|n,nen
neo-geo-pocket|ネオジオポケット||SNK|P|1998-10|-||SNKのモノクロ液晶携帯機。米国でも発売されたカラー版とは分けて掲載した。モノクロ版は北米で正式発売されず、通販で2台が売れただけだった。|media,wp_ngp
dreamcast|ドリームキャスト|Dreamcast|セガ|H|1998-11-27|1999-09-09||セガ最後の家庭用据置プラットフォーム。通信用モデムや、画面を備えたビジュアルメモリを活用した。|sega
wonderswan|ワンダースワン||バンダイ|P|1999-03-04|-||横向き・縦向きの両方で遊べるボタン配置。日本で展開された携帯機。米国展開の計画はあったが、どの機種も日本国外では正式発売されなかった。|media,wp_ws
neo-geo-pocket-color|ネオジオポケットカラー|Neo Geo Pocket Color|SNK|P|1999-03|1999||カラー化した後継機。SNKのアーケード作品をもとにした携帯向けタイトルも発売された。|media
ps2|プレイステーション2|PlayStation 2 / PS2|ソニー・コンピュータエンタテインメント|H|2000-03-04|2000-10-26||ゲームのほかDVDビデオの再生にも対応。初代PlayStation用ゲームとの互換性を持つ。|sony,media
wonderswan-color|ワンダースワンカラー||バンダイ|P|2000-12-09|-||液晶をカラー化したワンダースワン。縦横に持ち替えられる設計を引き継いだ。シリーズのどの機種も日本国外では正式発売されなかった。|media,wp_ws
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
    "tagline": "茶色い箱が、テレビに卓球を教えた",
    "taglineNote": "木目調の試作機をテレビにつなぎ、ダイヤルで光点を動かして卓球を遊べた。"
  },
  "odyssey": {
    "article": "Magnavox Odyssey",
    "cpu": "ディスクリート回路",
    "memory": "汎用RAMなし",
    "feature": "テレビに色付きのシートを重ねて遊ぶ",
    "games": "Table Tennis、Cat and Mouse",
    "tagline": "コートの設営は、テレビにシートをぺたり",
    "taglineNote": "透明なシートをテレビ画面に貼り、白い光点にコートや舞台を足した。"
  },
  "home-pong": {
    "article": "Pong",
    "cpu": "Pong専用LSI",
    "memory": "汎用RAMなし",
    "feature": "ダイヤルでパドルを上下させる",
    "games": "Pong（内蔵）",
    "tagline": "ダイヤル二つ、本日は卓球日和",
    "taglineNote": "左右のプレイヤーがそれぞれダイヤルでパドルの高さを調節する。"
  },
  "channel-f": {
    "article": "Fairchild Channel F",
    "cpu": "Fairchild F8",
    "memory": "画面用2 KB",
    "feature": "ひねる・押す操作ができるスティック",
    "games": "Hockey、Tennis",
    "tagline": "選手交代？　いいえ、カセット交代！",
    "taglineNote": "プログラムを収めたROMカートリッジを差し替えると、別のゲームが起動する。"
  },
  "rca-studio-ii": {
    "article": "RCA Studio II",
    "cpu": "RCA CDP1802",
    "memory": "512 B",
    "feature": "本体左右のテンキーで2人プレイ",
    "games": "Bowling、Freeway",
    "tagline": "テンキーが二組。電卓なら一組で足りる",
    "taglineNote": "本体の左右に数字キーを一組ずつ備え、二人で操作できた。"
  },
  "color-tv-game-6": {
    "article": "Color TV-Game",
    "cpu": "専用LSI",
    "memory": "汎用RAMなし",
    "feature": "本体のダイヤルで6種類のゲームを操作",
    "games": "テニス、ホッケー",
    "tagline": "テニス部の部室は、茶の間です",
    "taglineNote": "本体のダイヤルを回して、テレビに映るテニスなどの球技を遊ぶ。"
  },
  "atari-2600": {
    "article": "Atari 2600",
    "cpu": "MOS 6507",
    "memory": "128 B",
    "feature": "TIAチップでテレビの走査に合わせて描画",
    "games": "Adventure、Pitfall!",
    "tagline": "レバー一本、ボタン一個。さて、何して遊ぶ？",
    "taglineNote": "標準ジョイスティックの入力は、方向レバーと赤いボタン一つ。"
  },
  "odyssey2": {
    "article": "Magnavox Odyssey 2",
    "cpu": "Intel 8048",
    "memory": "CPU内64 B＋外部128 B",
    "feature": "薄膜式キーボードを内蔵",
    "games": "K.C. Munchkin!",
    "tagline": "鍵盤ぎっしり、文字も打てる二代目",
    "taglineNote": "本体前面の薄膜式キーボードから文字や数字を入力できる。"
  },
  "cassette-vision": {
    "article": "Cassette Vision",
    "cpu": "カセットごとに異なるゲーム用チップ",
    "memory": "カセット側に搭載（作品別）",
    "feature": "本体側にレバーとダイヤルを装備",
    "games": "きこりの与作、バトルベーダー",
    "tagline": "カセットを替えると、頭脳まで交代",
    "taglineNote": "ゲームの処理を担うチップを、作品ごとにカセット側に搭載した。"
  },
  "intellivision": {
    "article": "Intellivision",
    "cpu": "General Instrument CP1610",
    "memory": "作業用16ビットRAM 352ワードほか",
    "feature": "16方向ディスクとテンキーを備える",
    "games": "Astrosmash、Utopia",
    "tagline": "十六方向に気が回る、丸い親指係",
    "taglineNote": "コントローラー下部の円盤は、親指の押し分けで16方向を認識する。"
  },
  "game-and-watch": {
    "article": "Game & Watch",
    "cpu": "シャープ製4ビットマイコン（機種別）",
    "memory": "マイコン内蔵（機種別）",
    "feature": "液晶上の決まった絵柄を点灯",
    "games": "ボール、ドンキーコング",
    "tagline": "時刻は正確、つい遊びすぎて遅刻",
    "taglineNote": "液晶ゲームとデジタル時計を一台に収め、遊びと時刻表示を切り替えられる。"
  },
  "colecovision": {
    "article": "ColecoVision",
    "cpu": "Z80A",
    "memory": "主RAM 1 KB、映像用16 KB",
    "feature": "テンキー付きコントローラー",
    "games": "Donkey Kong、Zaxxon",
    "tagline": "ゴリラを連れて、ゲーセンからお引っ越し",
    "taglineNote": "業務用『ドンキーコング』を移植し、北米では本体にも同梱した。"
  },
  "vectrex": {
    "article": "Vectrex",
    "cpu": "Motorola 6809",
    "memory": "1 KB",
    "feature": "内蔵CRTに線を直接描く",
    "games": "Mine Storm、Star Castle",
    "tagline": "線だけで魅せる、ブラウン管の一筆画家",
    "taglineNote": "内蔵ブラウン管の電子ビームで輪郭を直接なぞるベクター表示を採用。"
  },
  "famicom": {
    "article": "Family Computer",
    "cpu": "リコー RP2A03",
    "memory": "主RAM 2 KB、映像用2 KB",
    "feature": "PPUが背景とスプライトを描画",
    "games": "スーパーマリオブラザーズ、ドンキーコング",
    "tagline": "二コンのマイクで、弟も一言",
    "taglineNote": "初期型のIIコントローラーには、声を入力できるマイクが付いている。"
  },
  "sg-1000": {
    "article": "SG-1000",
    "cpu": "Z80A",
    "memory": "主RAM 1 KB、映像用16 KB",
    "feature": "カートリッジ交換式",
    "games": "サファリハンティング、ガールズガーデン",
    "tagline": "ファミコンと誕生日がかぶったセガの長男",
    "taglineNote": "国内発売は1983年7月15日。ファミコンと同じ日に店頭に並んだ。"
  },
  "atari-2800": {
    "article": "Atari 2800",
    "cpu": "MOS 6507",
    "memory": "128 B",
    "feature": "スティックとパドルの機能を一体化",
    "games": "Space Invaders、Pac-Man",
    "tagline": "回しても倒しても働く、二刀流のレバー",
    "taglineNote": "スティックと回転式パドルの機能を一本の操作部にまとめた。"
  },
  "super-cassette-vision": {
    "article": "Super Cassette Vision",
    "cpu": "NEC μPD7801G",
    "memory": "映像用4 KB",
    "feature": "本体にコントローラーを収納",
    "games": "アストロウォーズ、ドラゴンボール ドラゴン大秘境",
    "tagline": "遊んだあとは、コントローラーも帰宅",
    "taglineNote": "左右のコントローラーは、本体のふたの中に収納できる。"
  },
  "mark-iii": {
    "article": "Master System",
    "cpu": "Z80互換",
    "memory": "主RAM 8 KB、映像用16 KB",
    "feature": "マイカードとカートリッジに対応（国内マークIII）",
    "games": "ファンタシースター、アレックスキッドのミラクルワールド",
    "tagline": "名刺サイズのカードにも、冒険が一枚",
    "taglineNote": "カートリッジに加え、薄いカード型ソフト「セガ・マイカード」に対応。"
  },
  "fds": {
    "article": "Famicom Disk System",
    "cpu": "ファミコン本体のCPUを使用",
    "memory": "アダプタに主RAM 32 KB、画像用8 KB",
    "feature": "書き換え可能なディスクカード",
    "games": "ゼルダの伝説、メトロイド",
    "tagline": "勇者よ、まずはB面にしてください",
    "taglineNote": "両面のディスクカードを使う作品では、指示に合わせて裏返して読み込ませる。"
  },
  "atari-7800": {
    "article": "Atari 7800",
    "cpu": "6502系",
    "memory": "4 KB",
    "feature": "MARIAチップによる描画",
    "games": "Food Fight、Ballblazer",
    "tagline": "昔のカセットまで面倒を見る三代目",
    "taglineNote": "旧機種Atari 2600のカートリッジにも対応する。"
  },
  "pc-engine": {
    "article": "TurboGrafx-16",
    "cpu": "HuC6280",
    "memory": "主RAM 8 KB、映像用64 KB",
    "feature": "薄型のHuカードを採用",
    "games": "THE 功夫、PC原人",
    "tagline": "名刺入れに収まりそうな、大冒険",
    "taglineNote": "ゲームを収録したHuカードは、財布にも入りそうな薄いカード型。"
  },
  "pc-engine-cd": {
    "article": "TurboGrafx-CD",
    "cpu": "PCエンジン本体のHuC6280",
    "memory": "初代CD-ROM²の追加RAM 64 KB、ADPCM用64 KB",
    "feature": "CD音源と音声再生",
    "games": "イースI・II、天外魔境 ZIRIA",
    "tagline": "勇者がしゃべった。テレビの前で聞き直す",
    "taglineNote": "CD-ROMの容量と音声再生機能を生かし、せりふを音声で収録できた。"
  },
  "megadrive": {
    "article": "Sega Genesis",
    "cpu": "Motorola 68000、補助Z80A",
    "memory": "主RAM 64 KB＋Z80用8 KB、映像用64 KB",
    "feature": "YM2612によるFM音源",
    "games": "ソニック・ザ・ヘッジホッグ、ベア・ナックル",
    "tagline": "青いハリネズミにつき、スピード注意",
    "taglineNote": "『ソニック・ザ・ヘッジホッグ』では、背景が高速で流れる中を駆け抜ける。"
  },
  "game-boy": {
    "article": "Game Boy",
    "cpu": "シャープ製SM83コア",
    "memory": "作業用8 KB、映像用8 KB",
    "feature": "160×144ドット・4階調の液晶",
    "games": "テトリス、ポケットモンスター 赤・緑",
    "tagline": "落ちものパズルで、帰り道が短くなる",
    "taglineNote": "カートリッジ式の携帯機で、落ちてくるブロックを積む『テトリス』をどこでも遊べた。"
  },
  "lynx": {
    "article": "Atari Lynx",
    "cpu": "65C02系",
    "memory": "64 KB",
    "feature": "左右を反転して持てるカラー携帯機",
    "games": "California Games、Blue Lightning",
    "tagline": "左利き？　じゃあ本体ごとひっくり返そう",
    "taglineNote": "本体を上下逆さに持ち、画面の向きを切り替えて左右の操作を入れ替えられる。"
  },
  "game-gear": {
    "article": "Game Gear",
    "cpu": "Z80A",
    "memory": "主RAM 8 KB、映像用16 KB",
    "feature": "バックライト付きカラー液晶",
    "games": "コラムス、ソニック＆テイルス",
    "tagline": "夜道も照らしそうな、電池六本の輝き",
    "taglineNote": "バックライト付きのカラー液晶を搭載し、持ち歩くときは単3電池を6本使う。"
  },
  "super-famicom": {
    "article": "Super Nintendo Entertainment System",
    "cpu": "リコー 5A22",
    "memory": "作業用128 KB、映像用64 KB",
    "feature": "モード7で背景を回転・拡大縮小",
    "games": "スーパーマリオワールド、F-ZERO",
    "tagline": "ハンドルを切れば、コースのほうが回る",
    "taglineNote": "モード7は背景を回転・拡大縮小でき、『F-ZERO』のコース描画にも使われた。"
  },
  "neo-geo": {
    "article": "Neo Geo (system)",
    "cpu": "Motorola 68000、補助Z80",
    "memory": "主RAM 64 KB",
    "feature": "業務用MVSと同系統の基板構成",
    "games": "餓狼伝説、メタルスラッグ",
    "tagline": "ゲーセンを丸ごと連れてきた御曹司",
    "taglineNote": "業務用MVSと同系統の設計で、アーケードの対戦ゲームを家庭でも楽しめた。"
  },
  "pc-engine-gt": {
    "article": "TurboExpress",
    "cpu": "HuC6280",
    "memory": "主RAM 8 KB、映像用64 KB",
    "feature": "PCエンジンのHuカードを携帯して遊べる",
    "games": "PC原人、ボンバーマン",
    "tagline": "Huカードはそのまま、テレビはお留守番",
    "taglineNote": "据置型PCエンジンと同じHuカードを差し、内蔵カラー液晶で遊べる。"
  },
  "mega-cd": {
    "article": "Sega CD",
    "cpu": "追加のMotorola 68000（12.5 MHz）",
    "memory": "プログラム・画像・音声用6 Mbit、PCM波形用512 Kbitほか",
    "feature": "画像の回転・拡大縮小用回路を追加",
    "games": "ソニック・ザ・ヘッジホッグCD、シルフィード",
    "tagline": "メガドラに音楽室を増築しました",
    "taglineNote": "メガドライブにつなぐ拡張機器で、作品にCD音源を使えるようになった。"
  },
  "3do": {
    "article": "3DO Interactive Multiplayer",
    "cpu": "ARM60",
    "memory": "主RAM 2 MB、映像用1 MB",
    "feature": "CD-ROMと専用画像処理チップ",
    "games": "Road Rash、The Need for Speed",
    "tagline": "同じ3DO、メーカーが違えば顔も違う",
    "taglineNote": "共通の3DO規格をもとに、松下電器や三洋電機などが異なる筐体を製造した。"
  },
  "jaguar": {
    "article": "Atari Jaguar",
    "cpu": "Motorola 68000、Tom・Jerryに処理コア",
    "memory": "2 MB",
    "feature": "専用チップが画像・音声を分担",
    "games": "Tempest 2000、Alien vs Predator",
    "tagline": "ジャガーの足元、ボタンがいっぱい",
    "taglineNote": "コントローラーの方向キーとアクションボタンの下に、12個のキーが並ぶ。"
  },
  "playdia": {
    "article": "Playdia",
    "cpu": "東芝製TLCS-870系",
    "memory": "構成別の容量は未確認",
    "feature": "赤外線コントローラーで映像の展開を選ぶ",
    "games": "ドラゴンボールZ 真サイヤ人絶滅計画 地球編",
    "tagline": "リモコン片手に、アニメの監督席へ",
    "taglineNote": "赤外線リモコンのボタンで、再生中のアニメの展開を選べる。"
  },
  "saturn": {
    "article": "Sega Saturn",
    "cpu": "日立SH-2を2基",
    "memory": "作業用16 Mbit（2 MB）、映像用12 Mbit",
    "feature": "VDP1・VDP2が図形と背景を分担",
    "games": "バーチャファイター2、NiGHTS",
    "tagline": "土星の下で、SH-2が二人三脚",
    "taglineNote": "メインCPUに日立SH-2を2基搭載。処理を分担できる設計だった。"
  },
  "32x": {
    "article": "32X",
    "cpu": "日立SH-2を2基追加",
    "memory": "RAM 2 Mbit（256 KB）、映像用2 Mbit",
    "feature": "本体と拡張機の映像を合成",
    "games": "バーチャレーシング デラックス、スター・ウォーズ アーケード",
    "tagline": "メガドラの頭に、32ビットの重ね着",
    "taglineNote": "メガドライブのカートリッジ端子に差し込み、32ビットCPUを2基追加する。"
  },
  "playstation": {
    "article": "PlayStation (console)",
    "cpu": "MIPS R3000A互換",
    "memory": "主RAM 2 MB、映像用1 MB",
    "feature": "GTEが3D座標演算を支援",
    "games": "リッジレーサー、ファイナルファンタジーVII",
    "tagline": "丸、バツ、三角、四角。指が覚えた新しい言葉",
    "taglineNote": "右手の四つのボタンを、それぞれ○・×・△・□の記号で区別した。"
  },
  "virtual-boy": {
    "article": "Virtual Boy",
    "cpu": "NEC V810",
    "memory": "作業用64 KB",
    "feature": "左右別々の赤色LED表示で立体視",
    "games": "マリオズテニス、バーチャルボーイワリオランド",
    "tagline": "早すぎた立体派、赤一色の個展",
    "taglineNote": "左右の目に別々の赤いLED映像を見せ、奥行きを生み出す。"
  },
  "pippin": {
    "article": "Apple Pippin",
    "cpu": "PowerPC 603",
    "memory": "標準6 MB（映像と共用）",
    "feature": "CD-ROMから起動するMacintosh系の設計",
    "games": "Gundam Virtual Modeler",
    "tagline": "ゲーム機の顔をした、リンゴの親戚",
    "taglineNote": "AppleのMacintosh技術をもとに、バンダイが製品化した。"
  },
  "nintendo64": {
    "article": "Nintendo 64",
    "cpu": "NEC VR4300",
    "memory": "RDRAM 36 Mbit（標準構成）",
    "feature": "アナログの3Dスティックを搭載",
    "games": "スーパーマリオ64、ゼルダの伝説 時のオカリナ",
    "tagline": "三つ又の持ち手に、手は二本",
    "taglineNote": "三つのグリップのどれを握るかで、十字キーと3Dスティックを使い分ける。"
  },
  "gbc": {
    "article": "Game Boy Color",
    "cpu": "SM83系",
    "memory": "作業用32 KB、映像用16 KB",
    "feature": "カラー表示と初代ゲームボーイ互換",
    "games": "ポケットモンスター クリスタルバージョン",
    "tagline": "あの日のポケモン、今日はカラーでご対面",
    "taglineNote": "カラー液晶を採用し、初代ゲームボーイ用の対応ソフトにも配色を加えられる。"
  },
  "neo-geo-pocket": {
    "article": "Neo Geo Pocket",
    "cpu": "東芝TLCS-900/H、音声用Z80系",
    "memory": "主RAM 12 KB",
    "feature": "モノクロ8階調液晶",
    "games": "キング・オブ・ファイターズR-1",
    "tagline": "親指にだけ聞こえる、カチカチのゲーセン",
    "taglineNote": "親指で倒す小さな方向スティックには、カチッとしたクリック感がある。"
  },
  "dreamcast": {
    "article": "Dreamcast",
    "cpu": "日立SH-4（200 MHz）",
    "memory": "メイン16 MB、テクスチャ用8 MB、サウンド用2 MB",
    "feature": "GD-ROMと液晶付きビジュアルメモリ",
    "games": "ソニックアドベンチャー、シェンムー",
    "tagline": "メモリーカードのくせに、ひとりで遊べる",
    "taglineNote": "液晶と操作ボタンを備えたビジュアルメモリは、外してミニゲームを遊べる。"
  },
  "wonderswan": {
    "article": "WonderSwan",
    "cpu": "NEC V30MZ",
    "memory": "16 KB",
    "feature": "縦持ち・横持ち両方に対応",
    "games": "グンペイ、チョコボの不思議なダンジョン for ワンダースワン",
    "tagline": "縦でも横でも、白鳥はご機嫌",
    "taglineNote": "二組の方向ボタンを備え、ソフトに応じて本体を縦にも横にも持てる。"
  },
  "neo-geo-pocket-color": {
    "article": "Neo Geo Pocket Color",
    "cpu": "東芝TLCS-900/H、音声用Z80系",
    "memory": "主RAM 12 KB",
    "feature": "160×152ドットのカラー液晶",
    "games": "SNK VS. CAPCOM 激突カードファイターズ",
    "tagline": "小さなリングに、SNKとカプコンが同席",
    "taglineNote": "『激突カードファイターズ』には、SNKとカプコン両社のキャラクターが登場する。"
  },
  "ps2": {
    "article": "PlayStation 2",
    "cpu": "Emotion Engine",
    "memory": "メインメモリ32 MB",
    "feature": "DVD-ROMとCD-ROMに対応し、Graphics Synthesizerで描画",
    "games": "ファイナルファンタジーX、ICO",
    "tagline": "昼は冒険、夜は家族のDVD係",
    "taglineNote": "DVDドライブを搭載し、ゲームのほかに市販のDVDビデオも再生できる。"
  },
  "wonderswan-color": {
    "article": "WonderSwan Color",
    "cpu": "NEC V30MZ",
    "memory": "64 KB",
    "feature": "4096色から最大241色を同時表示",
    "games": "ファイナルファンタジー、ロマンシング サ・ガ",
    "tagline": "着せ替え上手な白鳥、今度は総天然色",
    "taglineNote": "初代のモノクロ液晶から、4096色中最大241色を同時表示するカラー液晶へ。"
  },
  "gba": {
    "article": "Game Boy Advance",
    "cpu": "ARM7TDMI",
    "memory": "外部WRAM 256 KB＋CPU内32 KB・映像用96 KB",
    "feature": "240×160ドットの液晶とL・Rボタン",
    "games": "黄金の太陽 開かれし封印、メトロイド フュージョン",
    "tagline": "横に広がる冒険、肩にはLとR",
    "taglineNote": "横長の液晶を左右から挟んで持ち、人差し指で本体上部のL・Rを押せる。"
  },
  "gamecube": {
    "article": "GameCube",
    "cpu": "IBM Gekko",
    "memory": "メインメモリ24 MB、Aメモリ16 MB",
    "feature": "8 cmの専用光ディスク",
    "games": "大乱闘スマッシュブラザーズDX、ピクミン",
    "tagline": "取っ手はあるけど、お弁当は入ってません",
    "taglineNote": "ほぼ立方体の本体は、背面の取っ手を握って持ち運べる。"
  },
  "xbox": {
    "article": "Xbox (console)",
    "cpu": "Intel製Pentium III系",
    "memory": "64 MB（映像と共用）",
    "feature": "ハードディスクとLAN端子を標準搭載",
    "games": "Halo、Project Gotham Racing",
    "tagline": "黒い大箱、ハードディスクも同居中",
    "taglineNote": "大ぶりな初代筐体に、セーブデータなどを保存するハードディスクを内蔵した。"
  },
  "gba-sp": {
    "article": "Game Boy Advance SP",
    "cpu": "ARM7TDMI",
    "memory": "外部WRAM 256 KB＋CPU内32 KB・映像用96 KB",
    "feature": "折りたたみ式。初期型はフロントライト付き",
    "games": "ポケットモンスター ファイアレッド・リーフグリーン",
    "tagline": "パタンと閉じて、冒険にしおりを",
    "taglineNote": "画面を内側に折りたたみ、液晶を保護して持ち運べる。"
  },
  "nintendo-ds": {
    "article": "Nintendo DS",
    "cpu": "ARM946E-S、ARM7TDMI",
    "memory": "主RAM 4 MB",
    "feature": "上下2画面と下画面のタッチ操作",
    "games": "nintendogs、おいでよ どうぶつの森",
    "tagline": "画面が二枚。下の子は、つつくと喜ぶ",
    "taglineNote": "上下の液晶のうち、下の画面はタッチペンで直接操作できる。"
  },
  "psp": {
    "article": "PlayStation Portable",
    "cpu": "MIPS系Allegrex",
    "memory": "初期型32 MB、PSP-2000以降64 MB",
    "feature": "UMD光ディスクを採用（PSP goを除く）",
    "games": "モンスターハンターポータブル 2nd G",
    "tagline": "小さな円盤を連れて、ひと狩りいこう",
    "taglineNote": "携帯機用の小型光ディスクUMDを採用。『モンスターハンターポータブル』もこの形式。"
  },
  "xbox360": {
    "article": "Xbox 360",
    "cpu": "IBM Xenon",
    "memory": "512 MB（映像と共用）",
    "feature": "GPUに10 MBのeDRAMを併設",
    "games": "Halo 3、Gears of War",
    "tagline": "光る輪を囲んで、今夜もオンライン集合",
    "taglineNote": "初期型の電源ボタンを囲むリングは、接続したコントローラーの番号を光で示す。"
  },
  "ps3": {
    "article": "PlayStation 3",
    "cpu": "Cell Broadband Engine",
    "memory": "主RAM 256 MB、映像用256 MB",
    "feature": "Blu-ray DiscとRSXを搭載",
    "games": "リトルビッグプラネット、グランツーリスモ5",
    "tagline": "ディスクは青く、頭脳はCell",
    "taglineNote": "青紫色レーザーで読むBlu-ray Discと、Cellプロセッサーを採用した。"
  },
  "wii": {
    "article": "Wii",
    "cpu": "IBM Broadway",
    "memory": "内蔵24 MB＋外部64 MB",
    "feature": "Wiiリモコンで動きと指し示す位置を検出",
    "games": "Wii Sports、スーパーマリオギャラクシー",
    "tagline": "茶の間でボウリング。テレビの前を空けて！",
    "taglineNote": "Wiiリモコンを振る動作が、『Wii Sports』ではボウリングの投球になる。"
  },
  "3ds": {
    "article": "Nintendo 3DS",
    "cpu": "ARM11系",
    "memory": "初代128 MB",
    "feature": "上画面で裸眼立体視",
    "games": "スーパーマリオ 3Dランド、とびだせ どうぶつの森",
    "tagline": "メガネいらずの奥行き、加減は親指で",
    "taglineNote": "上画面は裸眼立体視に対応し、脇のスライダーで立体感を調節できる。"
  },
  "vita": {
    "article": "PlayStation Vita",
    "cpu": "ARM Cortex-A9（4コア）",
    "memory": "主RAM 512 MB、映像用128 MB",
    "feature": "背面タッチパッドと左右のアナログスティック",
    "games": "GRAVITY DAZE、ペルソナ4 ザ・ゴールデン",
    "tagline": "背中をなでると反応するゲーム機",
    "taglineNote": "画面の裏側にもタッチパッドがあり、背面を指でなぞって操作できる。"
  },
  "wii-u": {
    "article": "Wii U",
    "cpu": "IBM Espresso",
    "memory": "2 GB",
    "feature": "画面付きGamePadに無線で映像を転送",
    "games": "スプラトゥーン、マリオカート8",
    "tagline": "テレビはどうぞ。続きは手元で",
    "taglineNote": "対応ソフトは、テレビを使わず画面付きのWii U GamePadだけで遊べる。"
  },
  "ps4": {
    "article": "PlayStation 4",
    "cpu": "AMD Jaguar（8コア）",
    "memory": "GDDR5 8 GB（初期型）",
    "feature": "タッチパッド付きのDUALSHOCK 4",
    "games": "Bloodborne、Horizon Zero Dawn",
    "tagline": "名場面が撮れたら、左手でSHARE",
    "taglineNote": "コントローラー左側のSHAREボタンから、スクリーンショットや動画を共有できる。"
  },
  "xbox-one": {
    "article": "Xbox One",
    "cpu": "AMD Jaguar（8コア）",
    "memory": "初期型DDR3 8 GB、ESRAM 32 MB",
    "feature": "Blu-rayドライブとHDMI入力",
    "games": "Forza Motorsport 5、Sunset Overdrive",
    "tagline": "テレビも通す、リビングの世話焼き",
    "taglineNote": "HDMI入力にテレビのセットトップボックスなどをつなぎ、映像を取り込める。"
  },
  "switch": {
    "article": "Nintendo Switch",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "着脱式Joy-Conとテレビ出力用ドック",
    "games": "ゼルダの伝説 ブレス オブ ザ ワイルド、スーパーマリオ オデッセイ",
    "tagline": "テレビを抜け出す、冒険の脱走名人",
    "taglineNote": "ドックから本体を持ち上げると、テレビに映っていたゲームが手元の画面に移る。"
  },
  "switch-lite": {
    "article": "Nintendo Switch Lite",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "操作部を一体化した携帯専用機",
    "games": "あつまれ どうぶつの森、ポケットモンスター ソード・シールド",
    "tagline": "旅支度は万全、テレビの出番はお休み",
    "taglineNote": "操作部と本体が一体の携帯専用機で、テレビ出力機能は省かれている。"
  },
  "xbox-series": {
    "article": "Xbox Series X and Series S",
    "cpu": "AMD Zen 2（8コア）",
    "memory": "Series Xは16 GB、Series Sは10 GB",
    "feature": "両機ともNVMe SSDを内蔵",
    "games": "Forza Horizon 5、Halo Infinite",
    "tagline": "兄弟そろって俊足、靴箱サイズは別々",
    "taglineNote": "両機とも高速SSDを搭載し、Series Sの筐体はSeries Xより小さい。"
  },
  "ps5": {
    "article": "PlayStation 5",
    "cpu": "AMD Zen 2（8コア）",
    "memory": "GDDR6 16 GB（初期型）",
    "feature": "専用SSDとDualSenseのアダプティブトリガー",
    "games": "Astro’s Playroom、Demon’s Souls",
    "tagline": "雨粒ひとつ、手のひら宛てにお届け",
    "taglineNote": "DualSenseの触覚フィードバックは、対応作品で雨粒など細かな振動も伝える。"
  },
  "switch-oled": {
    "article": "Nintendo Switch OLED",
    "cpu": "NVIDIA Tegra X1系",
    "memory": "4 GB",
    "feature": "7インチ有機EL画面と幅広いスタンド",
    "games": "メトロイド ドレッド、スプラトゥーン3",
    "tagline": "黒が自慢の七インチ、立ち姿もどっしり",
    "taglineNote": "黒い部分は画素自体が消灯する7インチ有機EL画面と、幅広のスタンドを備える。"
  },
  "switch2": {
    "article": "Nintendo Switch 2",
    "cpu": "NVIDIA製カスタムプロセッサー",
    "memory": "12 GB",
    "feature": "7.9インチ・1920×1080の液晶、磁力で装着するJoy-Con 2",
    "games": "マリオカート ワールド、ドンキーコング バナンザ",
    "tagline": "カチッと相棒、横に寝かせばマウス役",
    "taglineNote": "磁石で着脱するJoy-Con 2は、対応ソフトで側面を机に当ててマウスとして使える。"
  }
};

// 仕様（CPU・メモリなど）の一次資料。ここに無い機種は英語版Wikipediaを参照中。
window.specSources = {
 "channel-f":[["Computer History Museum｜Channel F（F8を初採用）", "https://www.computerhistory.org/revolution/computer-games/16/210/869"]],
 "atari-2600":[["Computer History Museum｜VCS開発試作機（RAM 128バイト）", "https://www.computerhistory.org/collections/catalog/X725.86"]],
 "sg-1000":[["セガ｜セガハード大百科 SG-1000（仕様）", "https://www.sega.jp/history/hard/sg1000/index.html"]],
 "megadrive":[["セガ｜セガハード大百科 メガドライブ（仕様）", "https://www.sega.jp/history/hard/megadrive/index.html"]],
 "game-gear":[["セガ｜セガハード大百科 ゲームギア（仕様）", "https://www.sega.jp/history/hard/gamegear/index.html"]],
 "mega-cd":[["セガ｜セガハード大百科 メガCD（仕様）", "https://www.sega.jp/history/hard/mega-cd/index.html"]],
 "saturn":[["セガ｜セガハード大百科 セガサターン（仕様）", "https://www.sega.jp/history/hard/segasaturn/index.html"]],
 "32x":[["セガ｜セガハード大百科 スーパー32X（仕様）", "https://www.sega.jp/history/hard/super32x/index.html"]],
 "dreamcast":[["セガ｜セガハード大百科 ドリームキャスト（仕様）", "https://www.sega.jp/history/hard/dreamcast/index.html"]],
 "famicom":[["Nintendo UK｜NES技術仕様（CPU・メモリ）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-Entertainment-System/Technical-Details/Technical-Details-627027.html"]],
 "super-famicom":[["Nintendo UK｜Super Nintendo技術仕様（CPU・メモリ・モード7）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Technical-Details/Technical-Details-627042.html"]],
 "nintendo64":[["Nintendo UK｜Nintendo 64技術仕様（CPU・メモリ）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Nintendo-64/Technical-Details/Technical-Details-627050.html"]],
 "game-boy":[["Nintendo UK｜Game Boy（CPU・RAM・画面）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy/Game-Boy-627031.html"]],
 "gba":[["Nintendo UK｜Game Boy Advance（CPU・メモリ・画面）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html"]],
 "gba-sp":[["Nintendo UK｜Game Boy Advance SP（CPU・メモリ・ライト）", "https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance-SP/Game-Boy-Advance-SP-627141.html"]],
 "gamecube":[["任天堂｜ニンテンドーゲームキューブ 本体仕様", "https://www.nintendo.co.jp/ngc/specific/index.html"]],
 "nintendo-ds":[["任天堂｜ニンテンドーDS 仕様（CPU・タッチスクリーン）", "https://www.nintendo.co.jp/ds/spec/index.html"]],
 "wii-u":[["任天堂｜Wii U 仕様（CPU）", "https://www.nintendo.co.jp/wiiu/hardware/specs/index.html"]],
 "switch":[["Nintendo（マレーシア）｜Nintendo Switch 本体仕様（CPU）", "https://www.nintendo.com/my/hardware/switch/modal/specs/body.html"]],
 "ps2":[["SCE｜次世代PlayStation発表資料 1999年3月（CPU・メモリ）", "https://sonyinteractive.com/uploads/sites/5/2023/02/990302_3.pdf"], ["SCE｜同 基本仕様（DVD-ROM・GS）", "https://sonyinteractive.com/uploads/sites/5/2023/02/990302_4.pdf"]],
 "ps4":[["SCE｜PS4発表のプレスリリース（CPU・メモリ）", "https://sonyinteractive.com/en/press-releases/sony-computer-entertainment-inc-introduces-playstation4-ps4/"]],
 "ps5":[["PlayStation Blog｜PS5ハードウェア仕様", "https://blog.playstation.com/2020/03/18/unveiling-new-details-of-playstation-5-hardware-technical-specs/"]],
 "xbox-series":[["Microsoft｜Xbox Series Xの技術解説（仕様）", "https://ukstories.microsoft.com/features/xbox-series-x-a-closer-look-at-the-technology-powering-the-next-generation/"], ["Xbox｜Xbox Series S 製品仕様", "https://www.xbox.com/en-us/consoles/xbox-series-s"]]
};

window.historyEvents = [
  {
    "date": "1976",
    "context": "米国",
    "title": "ROMカートリッジでソフト交換",
    "body": "フェアチャイルドのChannel Fは、ソフトを差し替えられるカートリッジを採用した初期の家庭用機で、F8マイクロプロセッサーを初めて製品に載せた。本体を買い替えず、別の作品を買い足せる。のちの家庭用ゲーム機を支える売り方がここに見える。",
    "source": "https://www.computerhistory.org/revolution/computer-games/16/210/869",
    "sourceLabel": "Computer History Museum｜Channel F Video Entertainment System"
  },
  {
    "date": "1980-04-28",
    "context": "日本",
    "title": "携帯ゲームが時計と一緒にポケットへ",
    "body": "任天堂のゲーム＆ウオッチ第1作『ボール』は、1台に1つのゲームを収めた手のひらサイズの液晶ゲーム機で、時計機能も備えた。ゲームごとに専用機を持ち歩く時代から、のちにはカートリッジを替えて遊ぶゲームボーイへと形が変わっていく。",
    "source": "https://iwataasks.nintendo.com/interviews/clubn/game-and-watch-ball-reward/0/1",
    "sourceLabel": "Nintendo｜社長が訊く：ゲーム＆ウオッチ ボール（英語版）"
  },
  {
    "date": "1983",
    "context": "北米",
    "title": "アタリショック",
    "body": "北米では参入した開発会社が新作を次々に投入し、出来の粗いソフトも店頭にあふれた。性能を上げるパソコンとの競争も重なり、家庭用ゲーム機の市場はほぼ崩れた。一本の失敗作だけでは説明できない急縮小だった。同じ年、日本ではファミコンとSG-1000が発売されている。",
    "source": "https://www.museumofplay.org/blog/what-video-game-crash/",
    "sourceLabel": "The Strong National Museum of Play｜What Video Game Crash?"
  },
  {
    "date": "1988-12-04",
    "context": "日本",
    "title": "CD-ROMが家庭用ゲーム機へ",
    "body": "PCエンジン用CD-ROM²が登場。大容量の光ディスクによって、長いせりふを声で聞かせたり、楽曲をCD音源で流したりできた。容量と引き換えに、読み込みを待つ時間もゲーム体験の一部になった。",
    "source": "https://en.wikipedia.org/wiki/TurboGrafx-CD",
    "sourceLabel": "英語版Wikipedia｜TurboGrafx-CD（一次資料は未確認）"
  },
  {
    "date": "1989-03",
    "context": "欧州",
    "title": "WWWの構想が生まれる",
    "body": "CERNのティム・バーナーズ＝リーが、研究資料をリンクで結ぶ仕組みを提案した。翌年にはブラウザーとサーバーが動き始める。ゲームの攻略記事や公式サイトをリンクでたどる習慣も、この仕組みの上にある。",
    "source": "https://home.cern/science/computing/the-birth-of-the-web",
    "sourceLabel": "CERN｜The birth of the Web"
  },
  {
    "date": "1996-06-23",
    "context": "日本",
    "title": "アナログスティックで3D空間を歩く",
    "body": "NINTENDO64のコントローラーは、倒し具合で速さを変えられる3Dスティックを中央に備えた。同日発売の『スーパーマリオ64』では、歩く・走るを指先の加減で切り替え、カメラを回しながら立体のステージを探索できた。十字キー中心だった操作の常識が変わり始める。",
    "source": "https://en.wikipedia.org/wiki/Nintendo_64_controller"
  },
  {
    "date": "1997",
    "context": "米国",
    "title": "オンラインRPGで世界を共有",
    "body": "1997年9月に始まったPC用『Ultima Online』では、多数のプレイヤーが同じ世界に接続した。戦うだけでなく、鉱夫や木こりのような技能を自由に育てて暮らせる。オンラインゲームの特徴を広く伝えた作品の一つだ。",
    "source": "https://uo.com/?p=1469",
    "sourceLabel": "Ultima Online公式｜15周年時のEAプレスリリース"
  },
  {
    "date": "1998-11-27",
    "context": "日本",
    "title": "ゲーム機にモデムを標準搭載",
    "body": "国内で発売されたドリームキャストは、インターネット用のモデムを標準装備した。家庭のテレビからウェブを閲覧し、チャットやオンラインゲームで離れた人と遊べる。ネットワーク機能を生かした作品も多数発売された。",
    "source": "https://www.sega.jp/history/hard/dreamcast/index.html",
    "sourceLabel": "セガ｜セガハード大百科 ドリームキャスト"
  },
  {
    "date": "1999-02",
    "context": "日本",
    "title": "iモード、携帯電話をネットの入口に",
    "body": "NTTドコモのiモードは、携帯電話からメールや各種サイトを利用できるサービスとして始まった。ゲーム攻略情報を外出先で読む入口になり、後にはiアプリ対応端末でゲームそのものも楽しめるようになった。",
    "source": "https://www.docomo.ne.jp/info/news_release/2019/10/29_00.html",
    "sourceLabel": "NTTドコモ｜報道発表資料"
  },
  {
    "date": "2000-03-04",
    "context": "日本",
    "title": "ゲーム機がDVDプレーヤーを兼ねる",
    "body": "PlayStation 2はDVD-ROMを採用し、映画のDVDも再生できた。当時は単体のDVDプレーヤーがまだ高価で、「ゲーム機を買えば映画も観られる」ことが普及を後押しした。ゲーム機が居間の映像機器の座を取りにいった一例だ。",
    "source": "https://en.wikipedia.org/wiki/PlayStation_2"
  },
  {
    "date": "2002-11-15",
    "context": "北米",
    "title": "Xbox Liveでブロードバンド対戦",
    "body": "MicrosoftはXbox向けにXbox Liveを始めた。ブロードバンド接続を前提に、全ソフト共通のゲーマータグ、フレンドリスト、ボイスチャットを用意した。ソフトごとに別々だったオンラインの入口を、本体側の仕組みにまとめた点が大きい。",
    "source": "https://en.wikipedia.org/wiki/Xbox_Live"
  },
  {
    "date": "2003-09-12",
    "context": "米国",
    "title": "Steamでダウンロード販売と自動更新",
    "body": "ValveがPC向けにSteamを公開した。最初は自社ゲームの更新配信が主な役割だったが、やがて他社の作品も扱うダウンロード販売の場に育つ。パッケージを店で買う以外の流通が、家庭用機にも広がっていくきっかけの一つになった。",
    "source": "https://en.wikipedia.org/wiki/Steam_(service)"
  },
  {
    "date": "2005-11-22",
    "context": "北米",
    "title": "実績（Achievements）が遊びの記録に",
    "body": "Xbox 360は、ソフトごとの達成条件を満たすと得点が貯まる「実績」を全タイトル共通の仕組みにした。得点はゲーマースコアとして他人にも見える。クリア以外の目標を作り出すこの仕組みは、のちにPlayStationのトロフィーなどにも広がった。",
    "source": "https://en.wikipedia.org/wiki/Xbox_360"
  },
  {
    "date": "2007-06-29",
    "context": "米国",
    "title": "初代iPhone発売",
    "body": "画面に直接触れて操作する初代iPhoneが米国で発売された。翌年のApp Store開設で、専用機を持っていない人にも、普段使う電話にゲームを追加して遊ぶ道が開けた。",
    "source": "https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/",
    "sourceLabel": "Apple Newsroom｜iPhone発売の告知（2007年6月）"
  },
  {
    "date": "2011-06-06",
    "context": "米国",
    "title": "Twitch、ゲーム配信が見るエンタメに",
    "body": "ゲーム配信に特化したTwitchが独立したサービスとして始まった。上手なプレイや大会を、遊ぶのではなく見て楽しむ文化が広がる。のちのゲーム機には、配信や録画を前提にした機能が標準で載るようになった。",
    "source": "https://en.wikipedia.org/wiki/Twitch_(service)"
  },
  {
    "date": "2012-02-20",
    "context": "日本",
    "title": "基本無料とガチャがスマホで主流に",
    "body": "スマートフォン向け『パズル＆ドラゴンズ』が配信された。ダウンロードは無料で、キャラクターを抽選で手に入れる「ガチャ」などで収益を得る。パッケージを買ってから遊ぶ形とは逆に、遊び始めてから払うかを選ぶ形が日本で大きく広がった。",
    "source": "https://en.wikipedia.org/wiki/Puzzle_%26_Dragons"
  },
  {
    "date": "2013-11-15",
    "context": "北米",
    "title": "コントローラーにSHAREボタン",
    "body": "PlayStation 4のコントローラーにはSHAREボタンが付いた。押すと直前数分のプレイを振り返って切り出し、遊び続けながら動画をアップロードできる。画像や動画をSNSで友人に見せることが、ボタン一つの標準機能になった。",
    "source": "https://sonyinteractive.com/en/press-releases/sony-computer-entertainment-inc-introduces-playstation4-ps4/",
    "sourceLabel": "SCE｜PS4発表のプレスリリース（2013年2月）"
  },
  {
    "date": "2017-06-01",
    "context": "米国",
    "title": "Xbox Game Pass、定額で遊び放題",
    "body": "月額料金で多数のゲームを入れ替えながら遊べるXbox Game Passが始まった。のちに自社の新作を発売日から収録する方針も打ち出す。一本ずつ買う形に加えて、ゲームを「サービスとして契約する」選択肢が家庭用機に定着した。",
    "source": "https://en.wikipedia.org/wiki/Xbox_Game_Pass"
  },
  {
    "date": "2018-09",
    "context": "世界",
    "title": "機種をまたいだクロスプレイ",
    "body": "ソニーが『フォートナイト』でPlayStation 4と他機種との対戦・協力を認めると発表し、主要な家庭用機・PC・スマホが同じ試合に並べるようになった。友だちと同じゲーム機を持っていなくても一緒に遊べる時代が近づいた。（月は発表時期を基準にした推定）",
    "source": "https://en.wikipedia.org/wiki/Cross-platform_play"
  },
  {
    "date": "2019-11-19",
    "context": "北米・欧州",
    "title": "Stadia、クラウドで遊ぶ挑戦",
    "body": "GoogleのStadiaは、データセンターで動かしたゲームの映像をネットで送り届ける方式で始まった。高性能な本体がなくても遊べる構想だったが、2023年1月にサービスを終了した。クラウドゲーミングの可能性と難しさの両方を示した例だ。",
    "source": "https://en.wikipedia.org/wiki/Google_Stadia"
  }
];
window.featuredGames = [
  {
    "date": "1976",
    "context": "アーケード → Atari VCS",
    "title": "Breakout（ブレイクアウト）",
    "body": "パドルで球を跳ね返してブロックを崩す。1976年にアーケードで登場し、1978年にはAtari VCS（2600）用のカートリッジ版も出た。同機で長く親しまれた一本になった。",
    "source": "https://www.computerhistory.org/revolution/artifact/185/756",
    "sourceLabel": "Computer History Museum｜Breakout game cartridge"
  },
  {
    "date": "1980",
    "context": "アーケード → Atari 2600",
    "title": "パックマン",
    "body": "迷路で追いかけっこをするパックマンは、キャラクターそのものが目印になった。1982年に出た家庭用のAtari版は700万本以上を売り、有名作を家で遊びたいという期待の大きさを示した。",
    "source": "https://artsandculture.google.com/story/EQURMn3lzjV8JQ",
    "sourceLabel": "The Strong（Google Arts & Culture）｜初期の家庭用ビデオゲーム"
  },
  {
    "date": "1981-07-09",
    "context": "アーケード → ColecoVision",
    "title": "ドンキーコング",
    "body": "樽をよけて足場を登り、さらわれた女性を助ける。北米ではColecoVisionの同梱ソフトになり、アーケードの人気作を家でほぼそのまま遊べることが本体の売りになった。のちのマリオが「ジャンプマン」として初登場した作品でもある。",
    "source": "https://en.wikipedia.org/wiki/Donkey_Kong_(1981_video_game)"
  },
  {
    "date": "1985",
    "context": "ファミコン／NES",
    "title": "スーパーマリオブラザーズ",
    "body": "走って跳ぶ操作と横に広がるコースを、家庭のテレビで何度でも練習できた。横スクロールのアクションを代表する作品として、2015年に世界ビデオゲームの殿堂入りを果たした。",
    "source": "https://www.museumofplay.org/games/super-mario-bros/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Super Mario Bros."
  },
  {
    "date": "1986-02-21",
    "context": "ファミコン ディスクシステム",
    "title": "ゼルダの伝説",
    "body": "広い地上と地下迷宮を、自分で道を選びながら探索する。書き換えできるディスクカードを使い、冒険の途中を記録して続きから遊べた。何日もかけて一つの世界を攻略する遊び方を家庭用機に持ち込んだ。",
    "source": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda_(video_game)"
  },
  {
    "date": "1986-05-27",
    "context": "ファミコン",
    "title": "ドラゴンクエスト",
    "body": "コマンドを選んで戦い、少しずつ強くなって竜王に挑む。パソコンで育ったRPGの仕組みを、ファミコンのコントローラーで遊べるように整理した。日本の家庭用ゲームでRPGが大きなジャンルになる出発点の一つ。",
    "source": "https://en.wikipedia.org/wiki/Dragon_Quest_(video_game)"
  },
  {
    "date": "1989",
    "context": "ゲームボーイ版",
    "title": "テトリス",
    "body": "短い時間でも遊べる落ちものパズルは携帯機と好相性。北米では1989年のゲームボーイ発売時に本体と同梱され、携帯機の遊び方を広く知らせた。",
    "source": "https://www.museumofplay.org/games/tetris/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Tetris"
  },
  {
    "date": "1990-11-21",
    "context": "スーパーファミコン",
    "title": "スーパーマリオワールド",
    "body": "スーパーファミコンと同じ日に発売。ヨッシーに乗る、マントで空を飛ぶなどの新しいアクションと、隠し道でつながる広いマップで、新しい本体の表現力を伝えた。",
    "source": "https://en.wikipedia.org/wiki/Super_Mario_World"
  },
  {
    "date": "1991",
    "context": "メガドライブ／Genesis",
    "title": "ソニック・ザ・ヘッジホッグ",
    "body": "坂やループを減速せずに駆け抜ける画面が、メガドライブの個性を伝えた。社内コンテストから生まれた青いハリネズミはセガの新しいマスコットになり、Genesis用ソフトで最も売れた作品になった。",
    "source": "https://www.museumofplay.org/games/sonic-the-hedgehog/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Sonic the Hedgehog"
  },
  {
    "date": "1991",
    "context": "アーケード → スーパーファミコン",
    "title": "ストリートファイターII",
    "body": "ゲームセンターで人気を集めた対戦格闘。任天堂との契約で、他社機より一年早くスーパーファミコンへ移植された。多彩な格闘スタイルと必殺技を、自宅で練習して友人と対戦できた。",
    "source": "https://www.museumofplay.org/games/street-fighter-ii/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Street Fighter II"
  },
  {
    "date": "1992-08-27",
    "context": "スーパーファミコン",
    "title": "スーパーマリオカート",
    "body": "画面を上下に分けて二人で同時に走れるレースゲーム。拡大・回転の表現で奥行きのあるコースを描き、アイテムで逆転できる作りが、腕前に差がある友人や家族との対戦を盛り上げた。",
    "source": "https://en.wikipedia.org/wiki/Super_Mario_Kart"
  },
  {
    "date": "1996-02-27",
    "context": "ゲームボーイ",
    "title": "ポケットモンスター 赤・緑",
    "body": "集めたモンスターを通信ケーブルで交換し、対戦させる。二つのバージョンで出現するポケモンが違い、全部そろえるには友だちとの交換が欠かせなかった。発売から数年たったゲームボーイを再び売れる機種に押し上げた。",
    "source": "https://en.wikipedia.org/wiki/Pok%C3%A9mon_Red_and_Blue"
  },
  {
    "date": "1996-03-22",
    "context": "PlayStation",
    "title": "バイオハザード",
    "body": "洋館に閉じ込められ、限られた弾薬と回復アイテムでゾンビから逃げ延びる。固定カメラの映画的な画面と緊張感で、「サバイバルホラー」というジャンル名を広めた。",
    "source": "https://en.wikipedia.org/wiki/Resident_Evil_(1996_video_game)"
  },
  {
    "date": "1997",
    "context": "PlayStation",
    "title": "ファイナルファンタジーVII（FFVII）",
    "body": "開発はスーパーファミコン、さらにNINTENDO 64用ディスクドライブを検討したのち、PlayStationに移った。シリーズ初のCD-ROM作品で、三枚のディスクに収めたムービー演出は、次に選ぶ本体としてPlayStationを意識させる理由になった。",
    "source": "https://www.museumofplay.org/games/final-fantasy-vii/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Final Fantasy VII"
  },
  {
    "date": "1997-12-23",
    "context": "PlayStation",
    "title": "グランツーリスモ",
    "body": "実在の車を数多く収録し、走りの違いを細かく再現したドライビングゲーム。賞金で車を買い、チューンして大会に挑む。PlayStationを代表するシリーズになった。",
    "source": "https://en.wikipedia.org/wiki/Gran_Turismo_(1997_video_game)"
  },
  {
    "date": "1998-09-03",
    "context": "PlayStation",
    "title": "メタルギアソリッド",
    "body": "敵に見つからないよう身を隠して進む「潜入」を3Dで描いた。ボイスと演出を多用した物語は、ゲームが映画に近い語り方をできることを示した。",
    "source": "https://en.wikipedia.org/wiki/Metal_Gear_Solid"
  },
  {
    "date": "1998-11-21",
    "context": "NINTENDO64",
    "title": "ゼルダの伝説 時のオカリナ",
    "body": "敵に視点を合わせて戦う「注目」の仕組みで、3D空間での剣の戦いを分かりやすくした。この考え方は、のちの多くの3Dアクションゲームに取り入れられた。",
    "source": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Ocarina_of_Time"
  },
  {
    "date": "2001-10-22",
    "context": "PlayStation 2",
    "title": "グランド・セフト・オートIII",
    "body": "街全体を3Dで描き、どこへ行き何をするかをプレイヤーに委ねた。ミッションの合間に車で街を流すだけでも楽しめる作りは、「オープンワールド」というジャンルを家庭用機で広く知らせた。暴力表現をめぐる議論も呼んだ。",
    "source": "https://en.wikipedia.org/wiki/Grand_Theft_Auto_III"
  },
  {
    "date": "2001-11-15",
    "context": "Xbox",
    "title": "Halo: Combat Evolved",
    "body": "初代Xboxと同時に北米で発売されたSF一人称シューティング。左右のスティックで移動と視点を分ける操作を整え、コントローラーでも撃ち合いが快適にできることを示した。Xboxを代表するシリーズになった。",
    "source": "https://en.wikipedia.org/wiki/Halo:_Combat_Evolved"
  },
  {
    "date": "2005-05-19",
    "context": "ニンテンドーDS",
    "title": "脳を鍛える大人のDSトレーニング",
    "body": "タッチペンで計算や音読を短時間こなし、「脳年齢」を毎日確かめる。ゲームを遊ばなかった大人や高齢者にもDSを手に取らせ、ゲーム機の利用者層を広げた代表例になった。",
    "source": "https://en.wikipedia.org/wiki/Brain_Age:_Train_Your_Brain_in_Minutes_a_Day!"
  },
  {
    "date": "2006",
    "context": "Wii",
    "title": "Wii Sports",
    "body": "リモコンを振るだけでテニスやボウリングの動きを試せた。日本以外では本体に同梱され、ゲームに不慣れな人にも、親子でも、すぐ遊び方を伝えられた。",
    "source": "https://www.museumofplay.org/games/wii-sports/",
    "sourceLabel": "The Strong｜World Video Game Hall of Fame：Wii Sports"
  },
  {
    "date": "2007-12-01",
    "context": "Wii",
    "title": "Wii Fit",
    "body": "板状のバランスWiiボードに乗り、ヨガや筋トレ、体重の記録をする。ゲーム機を、居間で毎日の健康管理に使う道具として売り込んだ。",
    "source": "https://en.wikipedia.org/wiki/Wii_Fit"
  },
  {
    "date": "2008-03-27",
    "context": "PSP",
    "title": "モンスターハンターポータブル 2nd G",
    "body": "本体を持ち寄り、無線通信で最大四人が協力して大型モンスターに挑む。日本では友人と集まって遊ぶ「協力狩り」が流行し、PSPの販売を大きく押し上げた。",
    "source": "https://en.wikipedia.org/wiki/Monster_Hunter_Freedom_Unite"
  },
  {
    "date": "2009-07-11",
    "context": "ニンテンドーDS",
    "title": "ドラゴンクエストIX 星空の守り人",
    "body": "本体を閉じて持ち歩くと、近くのプレイヤーと自動でデータを交換できる「すれちがい通信」が話題になった。駅や繁華街にファンが集まる光景も生まれた。",
    "source": "https://en.wikipedia.org/wiki/Dragon_Quest_IX"
  },
  {
    "date": "2011-09-22",
    "context": "PlayStation 3／Xbox 360",
    "title": "DARK SOULS（ダークソウル）",
    "body": "死んで覚える高い難しさと、つながった世界の作り込みで評価された。他のプレイヤーが残したメッセージや、協力・侵入といった緩やかなオンライン要素も特徴だ。",
    "source": "https://en.wikipedia.org/wiki/Dark_Souls_(video_game)"
  },
  {
    "date": "2011-11-18",
    "context": "PC → 各機種",
    "title": "Minecraft（マインクラフト）",
    "body": "ブロックを掘って積み、自分だけの世界を組み立てる。開発中から有料で公開し、遊び手の声を受けて育てる手法でも注目された。のちに家庭用機・スマホにも広がり、学校の教材としても使われている。日付はPC版の正式版公開日。",
    "source": "https://en.wikipedia.org/wiki/Minecraft"
  },
  {
    "date": "2013-09-17",
    "context": "PlayStation 3／Xbox 360",
    "title": "グランド・セフト・オートV",
    "body": "三人の主人公を切り替えながら、巨大な都市を舞台に強盗計画を進める。オンラインモードは長く更新され続け、一本のソフトを何年も遊び続ける形の代表例になった。",
    "source": "https://en.wikipedia.org/wiki/Grand_Theft_Auto_V"
  },
  {
    "date": "2015-05-28",
    "context": "Wii U",
    "title": "スプラトゥーン",
    "body": "インクを塗り合って陣地の広さを競う、四人対四人のシューティング。相手を倒すより塗ることが勝ちにつながるため、撃ち合いが苦手な人でもチームに貢献できた。",
    "source": "https://en.wikipedia.org/wiki/Splatoon_(video_game)"
  },
  {
    "date": "2016-07-06",
    "context": "スマートフォン",
    "title": "Pokémon GO",
    "body": "スマホのGPSを使い、現実の街を歩いてポケモンを探す位置情報ゲーム。公園や駅前に人が集まる光景が社会現象になった。日付は米国などでの配信開始日で、日本では同年7月22日に配信された。",
    "source": "https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go"
  },
  {
    "date": "2017-03-03",
    "context": "Nintendo Switch／Wii U",
    "title": "ゼルダの伝説 ブレス オブ ザ ワイルド",
    "body": "見えた場所にはほぼどこへでも登れる広大なハイラルを、物理法則や化学反応を組み合わせて攻略する。Switch本体と同じ日に発売され、テレビでも携帯でも同じ大作を続けて遊べる新しい機種の魅力を伝えた。",
    "source": "https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_Breath_of_the_Wild"
  },
  {
    "date": "2017-09-26",
    "context": "PC・家庭用機・スマホ",
    "title": "フォートナイト バトルロイヤル",
    "body": "百人が一つの島に降り、最後の一人（一組）になるまで戦う。基本無料で、見た目を変えるアイテムなどで収益を得た。機種をまたいだ対戦や、ゲーム内ライブイベントの場としても使われた。",
    "source": "https://en.wikipedia.org/wiki/Fortnite_Battle_Royale"
  },
  {
    "date": "2020-03-20",
    "context": "Nintendo Switch",
    "title": "あつまれ どうぶつの森",
    "body": "無人島で家を建て、島を飾り、オンラインで友人の島を訪ねる。外出が難しくなった時期と重なり、ゲームの中で会って過ごす場所として世界中で遊ばれた。",
    "source": "https://en.wikipedia.org/wiki/Animal_Crossing:_New_Horizons"
  },
  {
    "date": "2022-02-25",
    "context": "PS5・PS4・Xbox・PC",
    "title": "エルデンリング",
    "body": "広い「狭間の地」を自由に進み、難しい強敵には寄り道で力をつけてから挑める。高い難度のアクションRPGに、オープンワールドの自由さを組み合わせて大ヒットした。",
    "source": "https://en.wikipedia.org/wiki/Elden_Ring"
  },
  {
    "date": "2024-09-06",
    "context": "PlayStation 5",
    "title": "ASTRO BOT",
    "body": "小さなロボットを操る3Dアクション。DualSenseコントローラーの細かな振動や、押し込むと抵抗が変わるトリガーを生かし、触った感覚まで遊びの一部にした。",
    "source": "https://en.wikipedia.org/wiki/Astro_Bot"
  },
  {
    "date": "2025-06-05",
    "context": "Nintendo Switch 2",
    "title": "マリオカート ワールド",
    "body": "Switch 2と同じ日に発売されたレースゲーム。コースどうしがつながった広い世界を走り、最大24人でのレースにも対応した。新しい本体を手に取る最初の一本として選ばれた。",
    "source": "https://en.wikipedia.org/wiki/Mario_Kart_World"
  }
];
