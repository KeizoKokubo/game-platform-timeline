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
