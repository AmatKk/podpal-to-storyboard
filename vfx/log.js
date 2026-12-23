// VFX dron test – work log data. Newest entry first.
window.VFX_STEPS = [
  {name: "1 · Príprava plate", state: "done"},
  {name: "2 · 3D track kamery", state: "done"},
  {name: "3 · Maska cesty", state: "done"},
  {name: "4 · CG prostredie", state: "done"},
  {name: "5 · Stills na schválenie", state: "done"},
  {name: "6 · Render + kompozit", state: "now"},
];
window.VFX_LOG = [
  {step: "Magisterský projekt · pozadie", when: "23. 12. 2026",
   title: "Pozadie za titulok Magisterský projekt: nádvorie UNITY",
   html: `<p>Vizualizácia z technického ridera v novom zábere s fontánou vľavo, vpravo je miesto na text. Rozsvietia sa prvé mobily, pridávajú sa svetelné hadice, na soche sa objaví projekcia a nakoniec svieti celé nádvorie.</p>
<ul><li>Svetlá sú vyrendrované ako samostatné vrstvy, farby a časovanie sa dajú meniť bez nového renderu.</li></ul>`,
   video: {src: "25_mgr_unity_v2.mp4", poster: "25_mgr_poster.jpg", cap: "Pozadie bez textu · 8 s · 1920×1080 · 25 fps · bez zvuku"},
   imgs: [{src: "25_mgr_1_prvy.jpg", cap: "Prvé mobily a prvá hadica"}, {src: "25_mgr_2_pridavaju.jpg", cap: "Pridávajú sa ďalší"}, {src: "25_mgr_3_plna.jpg", cap: "Plná show"}]},
  {step: "Making Of · pozadie", when: "23. 12. 2026",
   title: "Pozadie za titulok Making Of s ohňostrojom z portfólia",
   html: `<p>Rovnaký princíp ako doterajšie Making Of pozadia: šesť kurzorov po dlaždiciach mení drôtený model na hotový obraz. Tentoraz je pod nimi živý ohňostroj nad hlavným stageom z portfólia, nie statický obrázok.</p>
<ul><li>Dráhy komét a výbuchov sú z rovnakej simulácie ako na webe.</li>
<li>Pribudli titulky Vzduch a Oheň zarovnané doprava, PNG s priehľadným pozadím.</li></ul>`,
   video: {src: "24_makingof_ohnostroj_v1.mp4", poster: "24_mo_poster.jpg", cap: "Making Of s titulkom · 8 s · 1920×1080 · 25 fps · bez zvuku"},
   imgs: [{src: "24_mo_1_dlazdice.jpg", cap: "Dlaždice nad drôteným modelom"}, {src: "24_mo_2_vejare.jpg", cap: "Vejáre zo strechy stageu"}, {src: "24_mo_3_finale.jpg", cap: "Hotový obraz, finále"}, {src: "24_mo_4_titulky.jpg", cap: "Titulky Vzduch a Oheň"}]},
  {step: "Breakdown v1", when: "23. 12. 2026",
   title: "VFX breakdown: od finálu k originálu a späť za 5,3 s",
   html: `<p>Podľa predlohy Drive – The Pretenders. Finálny záber sa zastaví, lišta odkryje pôvodný plate, od cesty sa rozrastie terén a zhora napadajú sivé modely. Potom prídu textúry, svetlo s oblohou, kompozit a finálny záber beží ďalej.</p>
<ul><li>Zhora padá 1 173 modelov a asi 80-tisíc rastlín, vo vlne zľava doprava.</li>
<li>Cesta a auto sú vo všetkých krokoch z reálneho záberu.</li></ul>`,
   video: {src: "23_breakdown_v1.mp4", poster: "23_bd_poster.jpg", cap: "Breakdown v1 · 5,3 s · 1920×816 · 23,976 fps · bez zvuku"},
   imgs: [{src: "23_bd_1_lista.jpg", cap: "Lišta odkrýva pôvodný plate"}, {src: "23_bd_2_teren.jpg", cap: "Terén sa rozrastá od cesty"}, {src: "23_bd_3_pad.jpg", cap: "Modely padajú zhora"}, {src: "23_bd_4_clay.jpg", cap: "Všetky sivé modely na mieste"}, {src: "23_bd_5_textury.jpg", cap: "Textúry bez svetla"}, {src: "23_bd_6_svetlo.jpg", cap: "Svetlo a obloha"}]},
  {step: "Breakdown · stills", when: "23. 12. 2026",
   title: "VFX breakdown: vrstvy na zastavenej snímke 88",
   html: `<p>Podľa predlohy Drive – The Pretenders, spolu asi 5,3 s: finálny záber sa zastaví, lišta odkryje pôvodný plate, zhora napadajú sivé modely, potom textúry, svetlo, kompozit a finálny záber beží ďalej.</p>
<ul><li>Cesta a auto sú vo všetkých krokoch z reálneho záberu.</li>
<li>Sivé vrstvy sú z testu v polovičnom rozlíšení. Pád modelov v plnej kvalite čaká na render.</li></ul>`,
   imgs: [{src: "22_bd_1_original.jpg", cap: "1 · Pôvodný plate"}, {src: "22_bd_2_pad.jpg", cap: "2 · Modely padajú zhora"}, {src: "22_bd_3_clay.jpg", cap: "3 · Sivé modely na mieste"}, {src: "22_bd_4_textury.jpg", cap: "4 · Textúry bez svetla"}, {src: "22_bd_5_svetlo.jpg", cap: "5 · Svetlo a obloha"}, {src: "22_bd_6_final.jpg", cap: "6 · Kompozit"}]},
  {step: "Krok 6 · Kompozit v13", when: "22. 12. 2026",
   title: "Celý záber v13: 174 snímok, nový render a nový kompozit",
   html: `<p>Kompletný záber (7,3 s) s prestavaným okolím.</p>
<ul><li><b>Render:</b> Cycles, 40 vzoriek + denoise, CG v 70 % rozlíšení. Plate je komprimovaný a mäkký, viac detailu by v ňom nebolo vidno.</li>
<li><b>Kompozit:</b> cesta, auto a asi 2 m trávy pri ceste sú z plate, zvyšok je CG. Farba trávy je oproti stills menej oranžová.</li>
<li><b>Kontrola:</b> jas medzi snímkami neskáče viac než v pôvodnom plate.</li></ul>
<p><b>Ešte otvorené:</b> vzdialený koniec cesty pri horizonte sa mierne láme tam, kde plate prechádza do CG cesty.</p>`,
   video: {src: "21_comp_v13.mp4", poster: "21_comp_poster.jpg", cap: "Kompozit v13 · celý záber · 1920×816 · 23,976 fps"},
   imgs: [{src: "21_comp_0001.jpg", cap: "Snímka 1"}, {src: "21_comp_0095.jpg", cap: "Snímka 95"}, {src: "21_comp_0125.jpg", cap: "Snímka 125"}, {src: "21_comp_0174.jpg", cap: "Snímka 174"}]},
  {step: "Krok 6 · v13 stills", when: "22. 12. 2026",
   title: "Prestavba na fotorealizmus: súvislá lúka, reálna krajnica, nový lineárny kompozit",
   html: `<p>Na každom obrázku: hore pôvodný plate, v strede v12, dole nová v13. Stills sú z testovacieho renderu v polovičnom rozlíšení. Celý záber sa práve renderuje.</p>
<ul><li><b>Krajnica a križovatka:</b> z trackovanej kamery vzniklo ortofoto reálnej cesty. Podľa neho sa v zábere necháva skutočná tráva pri ceste a skutočné ústia odbočiek, CG začína až za nimi.</li>
<li><b>Lúka:</b> namiesto samostatných trsov súvislý porast suchej trávy, kríky a podrast pod stromami.</li>
<li><b>Farba a svetlo:</b> CG sa rendruje do lineárneho EXR. Jas a kontrast sú kalibrované na reálne pole v plate, opar ide podľa vzdialenosti.</li>
<li><b>Ostrosť:</b> CG malo na jemných detailoch skoro 2× viac kresby než plate, teraz je zhodné.</li></ul>`,
   imgs: [{src: "20_v13_0001.jpg", cap: "Snímka 1: plate / v12 / v13"}, {src: "20_v13_0060.jpg", cap: "Snímka 60: plate / v12 / v13"}, {src: "20_v13_0165.jpg", cap: "Snímka 165: plate / v12 / v13"}]},
  {step: "Krok 6 · Kompozit v12", when: "1. 12. 2026",
   title: "Oprava masky na križovatke: auto a hlavná cesta vždy z plate",
   html: `<p>Podľa Maťovej poznámky (screenshot 0:06: maska nesedí za autom, cez auto ide CG pás):</p>
<ul><li><b>Príčina:</b> keď dron prelieta nad križovatkou (snímky ~150–174), pás bočnej cesty v matte renderi prekryl hlavnú cestu. Matte má na každý pixel len jeden kód, takže tam, kde bola bočná cesta, sa stratila hlavná cesta aj s autom a namiesto plate sa vložilo CG.</li>
<li><b>Oprava:</b> nový matte render len s hlavnou cestou (<code>matte_main/</code>). Na celej ploche hlavnej cesty má prednosť, takže auto aj asfalt za ním sú vždy z plate.</li>
<li><b>Hnedý pás cez križovatku:</b> farebný posun krajnice (CG štrk → farba štrku z plate) sa omylom aplikoval aj na CG asfalt bočných ciest. Teraz bočné cesty vynecháva, takže ich asfalt sa zlaďuje s asfaltom plate.</li></ul>
<p>Snímky 1–145 sú bez zmeny. Zmena je len na konci záberu.</p>
<p><b>Ešte otvorené:</b> na pravom okraji križovatky (snímky ~160–170) je tenká červenkastá hrana a tmavá čiara CG obrubníka. Skutočná odbočka vpravo je asi o 5 m ďalej ako CG odbočka.</p>`,
   video: {src: "19_comp_v12.mp4", poster: "19_comp_poster.jpg", cap: "Kompozit v12 · celý záber · 1920×816 · 23,976 fps"},
   imgs: [{src: "19_v11_vs_v12.jpg", cap: "Snímky 167 a 171: vľavo v11, vpravo v12"},
          {src: "19_comp_0160.jpg", cap: "Snímka 160"}, {src: "19_comp_0167.jpg", cap: "Snímka 167"}, {src: "19_comp_0174.jpg", cap: "Snímka 174"}]},
  {step: "Krok 6 · Render + kompozit", when: "1. 12. 2026",
   title: "Celý záber: 174 snímok, render zo školského PC + kompozit s plate",
   html: `<p>Prvá kompletná verzia celého záberu (7,3 s) v nastaveniach schválených stills v11.</p>
<ul><li><b>Render:</b> CG sa rendroval na školskom PC z jedného zabaleného .blend súboru. Všetky textúry a modely sú v ňom, dym sa načítava z VDB cache uloženej vedľa súboru. Jeden „Render Animation“ zapíše naraz hlavný CG pass aj EDGE pass (trsy trávy na krajnici). Cycles 64 spp, motion blur 0,3, priehľadné pozadie.</li>
<li><b>Kompozit:</b> plate (cesta + auto) cez masku cesty, obloha z plate podľa solvnutej kamery, grade CG na plate z pevných snímok 1 · 40 · 120 · 174 (bez blikania), farebný posun krajnice a trsy cez šev.</li>
<li><b>Oprava po ceste:</b> EDGE pass vyšiel zo školského PC ako 16-bit PNG a v prvom kompozite robil biele fľaky pri krajnici. Pass som previedol na 8-bit a kompozit spustil znova. V balíku na školský PC je to už opravené.</li></ul>
<p>Kontrola: snímky 1, 40, 120 a 174 sa od schválených stills v11 líšia v priemere o 1–2 úrovne z 255, čo je šum renderu.</p>`,
   video: {src: "18_comp_v11.mp4", poster: "18_comp_poster.jpg", cap: "Kompozit v11 · celý záber · 1920×816 · 23,976 fps"},
   imgs: [{src: "18_comp_0001.jpg", cap: "Snímka 1"}, {src: "18_comp_0060.jpg", cap: "Snímka 60"},
          {src: "18_comp_0120.jpg", cap: "Snímka 120"}, {src: "18_comp_0174.jpg", cap: "Snímka 174"}]},
  {step: "Krok 5 · Stills v11", when: "30. 11. 2026",
   title: "Bočné cesty bez ostrej hrany + vietor v tráve a stromoch",
   html: `<p>Podľa Maťovej poznámky (hrana pri bočných cestách je moc ostrá):</p>
<ul><li><b>CG odbočky</b> mali biele krajné čiary a svetlý ostrý asfalt, takže vyzerali ako biele dosky. Teraz sú bez čiar, s tmavším hladkým asfaltom a rozdrobeným okrajom. Popri nich je štrková krajnica a trsy trávy ako pri hlavnej ceste.</li>
<li><b>Ústie odbočky:</b> plate asfalt odbočky plynule prechádza 3 m do CG asfaltu. CG asfalt sa v kompozite zlaďuje s farbou a kontrastom plate asfaltu.</li>
<li><b>Okraj plate:</b> namiesto rovného rezu je nepravidelný, rozdrobený okraj. Šum je ukotvený na zemi (pixely premietnuté cez kameru na cestu), takže sa pri pohybe neplazí.</li>
<li><b>Vietor:</b> tráva sa kýva (±6°, nárazy v škvrnách ~3 m), stromy pomaly (±1,5°). Motion blur s tým počíta.</li></ul>
<p><b>Ešte otvorené:</b> na úplnom konci (snímka 174) je skutočná odbočka vpravo asi o 5 m ďalej ako CG odbočka. Plate tam končí rozdrobeným okrajom do štrku a CG odbočka začína kúsok vedľa. Ak to bude rušiť v pohybe, CG odbočku posuniem.</p>`,
   imgs: [{src: "17_v11_0001.jpg", cap: "Snímka 1"}, {src: "17_v11_0040.jpg", cap: "Snímka 40"}, {src: "17_v11_0090.jpg", cap: "Snímka 90"},
          {src: "17_v11_0120.jpg", cap: "Snímka 120"}, {src: "17_v11_0150.jpg", cap: "Snímka 150"}, {src: "17_v11_0174.jpg", cap: "Snímka 174"},
          {src: "17_v10_vs_v11_0150.jpg", cap: "Snímka 150: hore v10, dole v11 (odbočky)"}, {src: "17_v10_vs_v11_0174.jpg", cap: "Snímka 174: hore v10, dole v11"}]},
  {step: "Krok 5 · Stills v10", when: "27. 11. 2026",
   title: "Nové napojenie plate a CG pri ceste + motion blur",
   html: `<p>Podľa Maťových poznámok (sivý pás za bielou čiarou, rozmazaný štrk na konci, tvrdá čiara medzi plate a CG):</p>
<ul><li><b>Zmeraný skutočný okraj asfaltu:</b> hranicu kľúčovanej masky som cez solvnutú kameru premietol na rovinu cesty na každej 3. snímke (138 tisíc bodov). Asfalt končí ~4,0 m od stredu cesty, biele čiary sú na 3,44 m.</li>
<li><b>Plate iba po hranu asfaltu:</b> štrk, tráva pri ceste a rozšírená križovatka na konci sú teraz CG. Na plate sú to rozmazané sivé fľaky, z ktorých robili tie šmuhy.</li>
<li><b>Štrková krajnica v 3D:</b> 0,25–0,75 m široký pás štrku s nepravidelným okrajom, ktorý prechádza do suchej hliny a trávy. Začína pod plate, takže na okraji nie je medzera. Vysoká tráva už nerastie priamo z asfaltu.</li>
<li><b>Trsy trávy cez šev:</b> malé suché trsy na hrane asfaltu, v štrku a na začiatku trávy. Renderujú sa v samostatnej vrstve a v kompozite idú <i>nad</i> plate, takže okraj masky nie je rovná čiara. Nad autom nikdy.</li>
<li><b>Farba:</b> CG tesne za okrajom je posunuté k farbe posledných 30 cm plate asfaltu, takže sivá plynule prechádza do CG.</li>
<li><b>Motion blur:</b> plate je pôvodne 60 fps prevedené na 24, uzávierka je teda max. 1/60 s. Pri nízkom prelete sa zem dole v zábere pohne o 60–230 px na snímku, takže aj krátka uzávierka dá 20–60 px šmuhy. CG bez blúru pôsobilo nalepene. Blur je zapnutý (shutter 0,3), dym ho nemá.</li></ul>
<p><b>Ešte doladím:</b> pravý roh križovatky na snímke 174 (plate končí rovným rezom a CG odbočka je trochu posunutá) a celkovú farbu lúky (je žltšia ako plate).</p>`,
   imgs: [{src: "16_v10_0001.jpg", cap: "Snímka 1"}, {src: "16_v10_0040.jpg", cap: "Snímka 40"}, {src: "16_v10_0090.jpg", cap: "Snímka 90"},
          {src: "16_v10_0120.jpg", cap: "Snímka 120"}, {src: "16_v10_0150.jpg", cap: "Snímka 150"}, {src: "16_v10_0174.jpg", cap: "Snímka 174"},
          {src: "16_v09_vs_v10_0120.jpg", cap: "Snímka 120: hore v09, dole v10"}, {src: "16_v09_vs_v10_0174.jpg", cap: "Snímka 174: hore v09, dole v10"}]},
  {step: "Krok 2 · 3D track", when: "27. 11. 2026",
   title: "Track check v03: kužele s opraveným trackom",
   html: `<p>Rovnaká kontrola ako prvé video s kužeľmi, ale s finálnym trackom: kamera je prerovnaná na povrch cesty a od 5. sekundy lokálne doladená (bundle adjustment). Mriežka 5 × 5 m a oranžové kužele sú CG, vyrenderované solvnutou kamerou cez plate v plnom rozlíšení.</p>
<p>Kužele majú stáť na asfalte a nekĺzať, aj na konci pri nízkom prelete za autom.</p>
<p>Scéna: <code>VFX_Dron_test/VFX_Dron_test.blend</code> (kamera <code>CAM_solve</code>), video <code>track_check_v03.mp4</code>.</p>`,
   video: {src: "15_track_check_v03.mp4", poster: "15_track_poster.jpg", cap: "Track check v03 · celý záber · 1280×544"},
   imgs: [{src: "15_track_sheet.jpg", cap: "Snímky 1 · 121 · 151 · 174"}]},
  {step: "Krok 5 · Stills v09", when: "26. 11. 2026",
   title: "Obloha a svetlo podľa pôvodného záberu, svetlejší dym",
   html: `<p>Podľa Maťovej poznámky (obloha ako na pôvodnom zábere, dym menej čierny, kvalita ako do filmu):</p>
<ul><li><b>Obloha priamo z plate:</b> každý pixel oblohy zo všetkých snímok plate je cez solvnutú kameru prevedený na smer vo svete (azimut, výška nad horizontom) a z toho vznikla mapa oblohy. CG obloha sa z nej číta podľa smeru pohľadu, takže sedí aj farebný prechod: teplejšia broskyňová smerom k slnku vľavo, chladnejšia vpravo.</li>
<li><b>Slnko podľa plate:</b> na plate je slnko ~45° vľavo od smeru letu a 2–3° nad horizontom (zlatá hodinka, takmer bez tieňov). CG malo slnko vpravo a 11° vysoko s tvrdými tieňmi. Teraz svieti HDRI západu slnka natočené na rovnaký smer a stará lampa je vypnutá.</li>
<li><b>Farby:</b> zladenie CG s plate cez histogram jasu a tónovanie podľa jasu (tyrkysové tiene, teplé svetlá ako grade plate). Predchádzajúci prenos stláčal tiene do fialovočiernej.</li>
<li><b>Opravená chyba:</b> tmavý rozmazaný pás nad stromami robil „opar pri horizonte“ v kompozite, ktorý bol pásom v obraze bez ohľadu na hĺbku. Je vypnutý, vzdialenostný opar ostáva z Blendru.</li>
<li><b>Dym</b> je svetlejší sivohnedý a redší.</li>
<li><b>Poľná cesta</b> k junkyardu: namiesto leteckej textúry (zblízka biele fľaky) je zhutnená hlina s koľajami (snímka 120).</li></ul>
<p><b>Ešte opravím:</b> prechod plate cesty a CG krajnice (sivý pás za bielou čiarou), pravý roh križovatky na konci (zubatý štrk z plate), rovný okraj poľnej cesty a hladký „koberec“ pri ceste na 120.</p>`,
   imgs: [{src: "14_v09_0001.jpg", cap: "Snímka 1"}, {src: "14_v09_0040.jpg", cap: "Snímka 40"},
          {src: "14_v09_0120.jpg", cap: "Snímka 120 · nová poľná cesta"}, {src: "14_v09_0174.jpg", cap: "Snímka 174"},
          {src: "14_v09_plate_vs_comp.jpg", cap: "Snímka 174: vľavo pôvodný plate, vpravo kompozit"}]},
  {step: "Krok 5 · Stills v08", when: "26. 11. 2026",
   title: "Dym z pneumatík už nie je zrezaný",
   html: `<p>Dym pri pravom okraji mal rovno odseknutý vrch. Simulačný box mal len 46 m na výšku a dym narážal do jeho stropu.</p>
<ul><li>Box je teraz 105 m vysoký a natiahnutý po smere vetra, rozlíšenie je vyššie (voxel 0,7 m). Dym stúpa a odchádza z obrazu celý.</li>
<li>Hustota je nižšia a odtieň trochu svetlejší, takže stĺp má objem a mäkké okraje. Predtým to bola plochá čierna plocha.</li></ul>
<p><b>Čaká na Maťa:</b> obloha a svetlo (zladiť s plate, alebo protisvetlo a opar ako v Dacia referenciách), koľko dymu, či je tento plate finálny, prach za autom, formát výstupu.</p>`,
   imgs: [{src: "13_v08_0001.jpg", cap: "Snímka 1"}, {src: "13_v08_0040.jpg", cap: "Snímka 40"},
          {src: "13_v08_dym_crop.jpg", cap: "Detail dymu, snímka 1"}]},
  {step: "Krok 5 · Stills v07", when: "25. 11. 2026",
   title: "Scéna podľa reálnych leteckých fotiek: lúka, ihličnany, bordel pri poľnej ceste",
   html: `<p>Podľa 112 reálnych leteckých fotiek (skládky, zarastené plochy, suché lúky, dym z pneumatík) je scéna prerobená:</p>
<ul><li><b>Zem:</b> namiesto piesku a bodkovanej trávy je súvislá suchá lúka z Megascans tráv (divoká tráva, suchá tráva, trstina), ~500 tisíc trsov. Hustota a druhy idú v nepravidelných fľakoch. Pod porastom je reálna textúra suchej trávy so zemou, aj v diaľke.</li>
<li><b>Stromy:</b> savanové stromy nahradili jedle, borovice a menšie listnáče (Poly Haven) v skupinkách a remízkach, ako na fotkách.</li>
<li><b>Junkyard:</b> nie je oplotený pozemok. Hlinená poľná cesta odbočuje doprava a bordel je rozsypaný popri nej do trávy a krovia: vysypané kopy, vraky medzi stromami, opustený kontajner, dve horiace kopy pneumatík. Tráva ostáva všade okrem koľají.</li></ul>
<p><b>Ďalej:</b> junkyard je z diaľky ešte málo čitateľný a dym pri pravom okraji je orezaný. Ďalej treba oblohu, svetlo a vyladenie farieb celku.</p>`,
   imgs: [{src: "12_v07_0001.jpg", cap: "Snímka 1"}, {src: "12_v07_0020.jpg", cap: "Snímka 20"}, {src: "12_v07_0040.jpg", cap: "Snímka 40"}]},
  {step: "Krok 5 · Stills v05", when: "25. 11. 2026",
   title: "Junkyard so stiahnutými modelmi: vraky, kontajnery, pneumatiky",
   html: `<p>Do junkyardu pribudli veľké tvary zo stiahnutých Megascans modelov (~145 kusov):</p>
<ul><li>rady autovrakov vzadu, časť stlačená do stohov po 2–3 kusoch, ďalšie vraky voľne po ploche (niektoré na boku alebo na streche),</li>
<li>modré a červené lodné kontajnery pozdĺž zadnej strany (jeden na druhom) a jeden pri bráne,</li>
<li>stohy veľkých pneumatík z nakladačov, pridané aj do horiacich kôp,</li>
<li>hrdzavé dvere a súčiastky po celej ploche.</li></ul>
<p>Na rozbalenie som upravil nástroj, aby zvládol aj „ploché“ Fab zipy. Kopu betónovej sute som vyradil, sken leží na boku.</p>`,
   imgs: [{src: "11_v05_0001.jpg", cap: "Snímka 1"}, {src: "11_v05_0020.jpg", cap: "Snímka 20"}, {src: "11_v05_0040.jpg", cap: "Snímka 40"}]},
  {step: "Krok 5 · Stills v04", when: "25. 11. 2026",
   title: "Nová maska, junkyard s horiacimi pneumatikami",
   html: `<p><b>Maska je prerobená.</b> Predtým z plate ostával široký rozmazaný pás krajnice, ktorý pôsobil umelo. Teraz:</p>
<ul><li>z plate ostáva len asfalt, auto a rozšírené rohy križovatky,</li>
<li>hranu určuje farebný kľúč priamo z plate (asfalt má nízku sýtosť, suchá tráva vysokú), takže strih ide po skutočnom okraji asfaltu,</li>
<li>maska nesie vzdialenosť od osi cesty v metroch, takže hranice sa dajú ladiť bez nového renderu,</li>
<li>až po asfalt je CG krajnica: ~88 tisíc trsov trávy prefarbenej na suchú, aby sedela k jesennému plate.</li></ul>
<p><b>Junkyard vpravo</b> (70 × 130 m, ~1 100 Megascans objektov):</p>
<ul><li>tri kopy pneumatík, stohy pneumatík, dvor s barelmi a plynové fľaše,</li>
<li>kopy šrotu (suť obsypaná ozubenými kolesami, ráfikmi, rúrami a plechmi),</li>
<li>palety, big bagy, betónové rúry, dosky a obvod z betónových zátarasov.</li></ul>
<p><b>Horiace pneumatiky:</b> simulácia dymu a ohňa (Mantaflow) s predbehom od snímky −80, aby dym v prvom zábere už stúpal. Dym ide cez vlastnú render vrstvu, aby ho nezbelil opar.</p>
<p><b>Ďalej:</b> pribudnú stiahnuté autovraky, kontajnery, pneumatiky a šrot, aby bol junkyard plnší a mal veľké tvary.</p>`,
   imgs: [{src: "10_v04_0001.jpg", cap: "Snímka 1 · široký záber, junkyard vpravo"}, {src: "10_v04_0020.jpg", cap: "Snímka 20"},
          {src: "10_v04_0040.jpg", cap: "Snímka 40"}, {src: "10_v04_0120.jpg", cap: "Snímka 120 · nová maska"},
          {src: "10_v04_0162.jpg", cap: "Snímka 162 · križovatka"}, {src: "10_v04_0174.jpg", cap: "Snímka 174"}]},
  {step: "Krok 5 · Clay v03", when: "25. 11. 2026",
   title: "Clay s novým terénom: cesta na násype",
   html: `<p>Celý záber v clayi so zmenami zo stillok v03: zem vľavo 1,5 m a vpravo 0,5 m pod cestou, mäkký svah od krajnice, vegetácia posadená na novom povrchu, bez dosky pri ceste.</p>
<p>Tmavé pásy smerom doľava a doprava (snímky 62, 120, 150) sú asfalt odbočiek z plate. Drží ich maska predĺžená na 40 m, a keďže je okolo biely clay, vyzerajú ako tmavá čiara. Ak budú rušiť aj vo farbe, masku skrátim.</p>`,
   video: {src: "09_clay_v03.mp4", poster: "09_clay_v03_poster.jpg", cap: "Clay v03 + plate · celý záber · 1280×544"},
   imgs: [{src: "09_clay_v03_sheet.jpg", cap: "Snímky 62 · 120 · 150 · 174"}]},
  {step: "Krok 5 · Stills v03", when: "25. 11. 2026",
   title: "Cesta na miernom násype: vľavo nižšie, vpravo trochu",
   html: `<p><b>Prečo bol CG svet vysoko:</b> terén mesta má pri renderi modifikátor kopcov (±7 m), takže zem pri ceste bola náhodne 1,4 m nad aj 2,9 m pod cestou, na každej strane inak. Tráva, kríky a rekvizity pritom stáli na úrovni cesty a pri krajnici tvorili „val“.</p>
<p><b>Oprava:</b></p>
<ul><li>Okolo cesty je nová zem s presným profilom: plochá krajnica do 6,5 m od osi, potom mäkký svah.</li>
<li>Vľavo je zem 1,5 m pod cestou, vpravo 0,5 m. Ďalej od cesty (150–320 m) plynulo prechádza späť do kopcov.</li>
<li>Vegetácia a rekvizity stoja presne na novom povrchu. Odbočky majú vlastné svahy.</li>
<li>Zvislá doska pri ceste na 2 s bola Megascans rekvizita, je odstránená. Ploché kríky z kariet som nahradil 3D kríkmi.</li>
<li>Maska odbočiek je predĺžená z 13 na 40 m, takže CG už neprekrýva asfalt ľavej odbočky z plate (snímka 150).</li></ul>
<p>Hĺbka terénu vľavo a vpravo je jedno číslo pre každú stranu, dá sa ľahko doladiť. Clay v pohybe s touto zmenou príde neskôr.</p>`,
   imgs: [{src: "08_v03_0001.jpg", cap: "Snímka 1"}, {src: "08_v03_0062.jpg", cap: "Snímka 62 · bez dosky"},
          {src: "08_v03_0090.jpg", cap: "Snímka 90"}, {src: "08_v03_0120.jpg", cap: "Snímka 120 · 5 s"},
          {src: "08_v03_0150.jpg", cap: "Snímka 150 · ľavá odbočka z plate"}, {src: "08_v03_0162.jpg", cap: "Snímka 162 · križovatka"},
          {src: "08_v03_0174.jpg", cap: "Snímka 174 · koniec"}]},
  {step: "Krok 5 · Stills v02", when: "25. 11. 2026",
   title: "Stillky s Megascans: smeti, stavba, odbočky",
   html: `<p>Prvé stillky po prestavbe scény z Megascans (Junkyard, Unfinished Building, Roadside Construction, Slate Quarry) a s opravenou kamerou. Cycles 64 spp, ~10 s na snímku, motion blur vypnutý (plate je točený krátkou uzávierkou).</p>
<p><b>Čo pribudlo:</b></p>
<ul><li>Smeti a haraburdie v zhlukoch popri ceste (10–17 m od osi).</li>
<li>Stavebný úsek vpravo s betónovými zátarasmi, kužeľmi, paletami a rúrami (dobre ho vidno na snímke 174).</li>
<li>Rozostavaný betónový skelet vľavo za cestou a balvany z lomu.</li>
<li>Koberec trávy a buriny z reálnych skenov namiesto tmavých trsov.</li>
<li>Cesta pokračuje podľa modrej čiary, CG svet sedí na asfalte. V križovatke (snímka 162) sú CG odbočky doľava aj doprava.</li></ul>
<p><b>Čo ešte nesedí (ďalšie kolo):</b></p>
<ul><li>Obloha je biela a plochá, chýba teplé protisvetlo z plate.</li>
<li>Stromy sú stále hnedočervené a tvarom ako savana. Vymením ich za ihličnany a brezy.</li>
<li>CG asfalt pravej odbočky je príliš modrý a čistý oproti plate a pri kamere (snímka 174, vpravo dole) má rušivý biely okraj.</li>
<li>Rekvizity sú zatiaľ drobné a pri tejto výške dronu sa strácajú. Pridám väčšie kusy bližšie ku krajnici.</li></ul>`,
   imgs: [{src: "07_ms_0001.jpg", cap: "Snímka 1 · začiatok"}, {src: "07_ms_0090.jpg", cap: "Snímka 90"},
          {src: "07_ms_0120.jpg", cap: "Snímka 120 · 5 s"}, {src: "07_ms_0162.jpg", cap: "Snímka 162 · križovatka s CG odbočkami"},
          {src: "07_ms_0174.jpg", cap: "Snímka 174 · koniec, stavebný úsek vpravo"}]},
  {step: "Krok 5 · Clay v02", when: "25. 11. 2026",
   title: "Track sa od 5 s už netrasie + odbočky v križovatke",
   html: `<p><b>Prečo sa to od 5 s triaslo:</b> samotné video má zapečený judder. Dron sa striedavo posunie o 0,96 a 1,45 m na snímku (pomer 2 : 3), typický podpis 60 fps záznamu prevedeného na 23,976 zahadzovaním snímok. Kým dron letí vysoko, nevidno to. Od 5 s je však nízko (4 → 2,7 m) a CG zem bola asi 0,6 m nad reálnou zemou, takže sa pri každom dlhšom kroku posunula voči plate viac. Vyzeralo to ako trasenie tracku.</p>
<p><b>Oprava:</b></p>
<ul><li>CG svet je posadený presne na asfalt z plate (re-level podľa bodov na ceste).</li>
<li>Kamera od snímky 91 je dopočítaná z ~1 900 pevných bodov scény (lokálny bundle adjustment, body na aute vyradené). Snímky 1–90 ostali bez zmeny. Opravy sú pod 0,06° a pár cm, priemerná chyba 0,5 px. Vyrovnal sa aj šum v križovatke (snímky 158–168).</li></ul>
<p><b>Križovatka (~6 s):</b> podľa modrých čiar pribudli CG odbočky doľava aj doprava (6 m asfalt, 300 m do diaľky). Maska drží prvých ~13 m asfaltu odbočiek z plate a ďalej pokračuje CG. Tráva, kríky a rekvizity na odbočkách sú odpratané. V clayi je asfalt sivý ako zem, rozdiel bude vidno až na stillkach s materiálmi.</p>`,
   video: {src: "06_clay_v02.mp4", poster: "06_clay_v02_poster.jpg", cap: "Clay v02 + plate · celý záber · 1280×544"},
   imgs: [{src: "06_clay_v02_sheet.jpg", cap: "Snímky 1 · 90 · 120 · 162 (križovatka)"}]},
  {step: "Krok 5 · Clay A/B", when: "25. 11. 2026",
   title: "Porovnanie od 4 s: hore v01, dole v02",
   html: `<p>Hore starý clay (CG zem príliš vysoko, kĺže a trasie sa voči plate), dole nový. Sleduj prechod krajnice z plate do CG terénu pri nízkom prelete.</p>`,
   video: {src: "06_clay_ab.mp4", poster: "06_clay_ab_poster.jpg", cap: "Hore v01 · dole v02 · snímky 97–174"}},
  {step: "Krok 5 · Clay", when: "25. 11. 2026",
   title: "Clay render celého záberu s autom",
   html: `<p>Celých 174 snímok: CG scéna v sivej clay (bez textúr), cez ňu cesta, krajnica a auto z plate cez masku. Je tu vidno, ako track drží v pohybe: zem, kríky aj mesto sa hýbu presne s kamerou, od pohľadu zhora až po nízky prelet za autom.</p>
<p>Cycles, 16 spp + denoise, ~3 s na snímku. Clay je zámerne bez farieb a materiálov. Na realizme scény sa pracuje (Megascans).</p>`,
   video: {src: "05_clay_comp.mp4", poster: "05_clay_poster.jpg", cap: "Clay render + plate (cesta, auto) · 7,3 s · 1280×544"},
   imgs: [{src: "05_clay_sheet.jpg", cap: "Snímky 1 · 61 · 121 · 174"}]},
  {step: "Krok 5 · Stills v01", when: "25. 11. 2026",
   title: "Prvé stills: začiatok · stred · koniec",
   html: `<p>Prvý kompozit troch snímok: plate cez masku cesty, pod ním CG z Blendru (Cycles, 64 spp, ~6 s na snímku). Na CG je zladenie farieb podľa plate s jednými koeficientmi pre celý záber, aby neblikalo. Navrch jemné rozostrenie a zrno.</p>
<p><b>Čo už sedí:</b> kamera, mierka a horizont. Mesto, komíny, stožiare a vedenie sú na správnom mieste a krajnica z plate prechádza do CG terénu.</p>
<p><b>Čo ešte nesedí (ďalšie kolo):</b></p>
<ul><li>Obloha je po zladení farieb sivá a matná, plate má svetlú teplú oblohu s protisvetlom. Treba oddeliť oblohu a opar a zladiť ich zvlášť.</li>
<li>Stromy sú príliš červené a tvarom pôsobia ako savana. Plate má ihličnany a brezy, takže vymením zdroje vegetácie a ubratím jesenné farbenie.</li>
<li>CG má tvrdé slnko s ostrými tieňmi, plate mäkké nízke svetlo. Treba slabšie slnko, viac oblohy a opar podľa vzdialenosti.</li>
<li>Odbočka na konci (vpravo) je maskou rovno odrezaná.</li></ul>
<p><b>Cestou opravené:</b> po presune projektu do <code>4_Rocnik</code> chýbalo 95 textúr (ružové plochy na prvom pokuse), teraz sú prelinkované v kópii. Motion blur v CG bol oveľa silnejší ako na plate, ten je točený krátkou uzávierkou, tak som ho vypol. Prechod masky je užší.</p>`,
   imgs: [{src: "04_comp_0001.jpg", cap: "Snímka 1: kompozit"}, {src: "04_comp_0090.jpg", cap: "Snímka 90: kompozit"},
          {src: "04_comp_0174.jpg", cap: "Snímka 174: kompozit"}, {src: "04_plate_vs_comp.jpg", cap: "Vľavo pôvodný plate, vpravo kompozit v01"},
          {src: "04_v0_missing_tex.jpg", cap: "Pokus v00: chýbajúce textúry (ružová) a rovnaká kamera na všetkých snímkach, opravené"}]},
  {step: "Krok 4 · CG prostredie", when: "25. 11. 2026",
   title: "Staviam mesto okolo dronovej kamery",
   html: `<p>Mesto z <code>Dacia_mesto.blend</code> (sídlisko, rafinéria, stožiare, komíny) beží v <b>kópii</b> súboru <code>VFX_Dron_test/VFX_mesto.blend</code>, originál ostáva nedotknutý.</p>
<ul><li>Dronovú kameru som postavil na miesto pôvodnej proxy kamery, takže kompozícia v03 ostáva. Smer letu je rovnaký ako jej pohľad.</li>
<li>Celé mesto je posunuté o 35 m do strany, inak by stožiar vysokého napätia stál priamo na ceste z plate. Teraz vedenie cestu križuje nad hlavou.</li>
<li>Sídlisko je pregenerované pre širší objektív (89° namiesto 54°), od ~330 m pred koncom letu. Pozdĺž cesty nechávam 88 m voľný koridor.</li>
<li>CG cesta (asfalt + čiary) nadväzuje na cestu z plate a pokračuje do mesta.</li>
<li>Blízke okolie (0–300 m) tvorí nový rozptyl krovín, náletových drevín a remízok s hustejšími aj redšími miestami. Pôvodná vegetácia bola postavená len pre starú kameru.</li></ul>`},
  {step: "Krok 3 · Maska cesty", when: "25. 11. 2026",
   title: "Cesta nájdená v 3D, maska podľa kamery",
   html: `<p>Na každom 6. snímku automaticky detegujem asfalt (sivá s nízkou saturáciou + biele čiary) a stred cesty premietam cez solvnutú kameru na zem. Z 1 351 bodov vychádza priebeh cesty v 3D s rozptylom ±0,6 m. Asfalt má ~8 m.</p>
<p>Maska je pás v 3D: asfalt plus ~2,5 m krajnice s trávou na každú stranu, s mäkkým prechodom ďalších 3,5 m. Renderuje sa tou istou kamerou, preto nekĺže a netreba ju ručne rotovať. Ďaleko (250–330 m) sa plate postupne stráca a cestu do mesta preberá CG.</p>`,
   imgs: [{src: "03_asfalt_maska.jpg", cap: "Automatická detekcia asfaltu: snímky 1 · 61 · 121 · 169 (svetlé = asfalt)"}]},
  {step: "Krok 2 · 3D track", when: "25. 11. 2026",
   title: "Track sedí: 174/174 snímok",
   html: `<p>Solve vyšiel. Zaregistrovaných je všetkých 174 snímok, máme 12 220 3D bodov a priemernú chybu 0,78 px. Pri skomprimovanom stiahnutom videe s motion blurom je to dobrý výsledok.</p>
<ul><li><b>Objektív:</b> 18,3 mm ekvivalent (horizontálne ~89°), skreslenie takmer nulové.</li>
<li><b>Orientácia:</b> rovina zeme nájdená z 3D bodov (RANSAC), +Z hore, +Y v smere letu.</li>
<li><b>Mierka:</b> podľa auta (Audi A6 Avant, šírka 1,87 m) má cesta ~7,0 m medzi krajnými čiarami. Prvý odhad z posledného snímku bol o 40 % vedľa, lebo tam sa cesta pri križovatke rozširuje.</li>
<li><b>Pohyb:</b> dron klesá z ~23 m na ~3 m nad cestou a za 7,3 s preletí ~200 m (~100 km/h).</li></ul>
<p><b>Kontrola:</b> mriežka 5 × 5 m a oranžové kužele sú CG v Blendri, vyrenderované so solvnutou kamerou cez plate. Celý záber sedia na ceste a nekĺžu. Mriežka končí po 300 m, preto je pod horizontom vidieť jej okraj.</p>
<p>Scéna: <code>VFX_Dron_test/VFX_Dron_test.blend</code> (kamera <code>CAM_solve</code>, plate ako pozadie kamery, mračno bodov).</p>`,
   video: {src: "02_track_check.mp4", poster: "02_poster.jpg", cap: "Track check: CG mriežka + kužele cez plate (960×408)"},
   imgs: [{src: "02_track_check.jpg", cap: "Snímky 1 · 101 · 156 · 174"}]},
  {step: "Krok 2 · 3D track", when: "25. 11. 2026",
   title: "Spúšťam solve kamery",
   html: `<p>Blender bol zavretý, takže solve kamery robím mimo neho cez COLMAP (photogrammetria / structure-from-motion). Výsledok, teda pohyb kamery, ohnisko a mračno 3D bodov, potom prenesiem do Blendru ako animovanú kameru.</p>
<ul><li>Jedna spoločná kamera pre všetky snímky (model SIMPLE_RADIAL, ohnisko a skreslenie sa dopočítajú).</li>
<li>Sekvenčné párovanie, každá snímka s 12 nasledujúcimi.</li>
<li>Auto sa hýbe, takže jeho body vypadnú ako outliery (RANSAC).</li></ul>`},
  {step: "Krok 1 · Príprava", when: "25. 11. 2026",
   title: "Plate: 174 snímok, 1920×816",
   html: `<p>Zdroj <code>Inspo/Dron_Shot_Inspo_1.mp4</code>: 7,3 s, 23,976 fps. Čierne pruhy sú vypálené v obraze, tak som ich orezal (1920×1080 → 1920×816) a vyexportoval PNG sekvenciu do <code>VFX_Dron_test/plate/</code>.</p>
<p>Kamera začína takmer zhora nad lesom a klesá za auto skoro do vodorovnej polohy. Vďaka veľkej paralaxe treba plný 3D solve, 2D track by nestačil.</p>
<table><tr><th>Pásmo</th><th>Vzdialenosť</th><th>Zdroj</th></tr>
<tr><td>Cesta, auto, krajnica s trávou</td><td>0 – ~8 m</td><td>plate</td></tr>
<tr><td>Prechod: tráva, burina, pustatina</td><td>~8 – 150 m</td><td>CG</td></tr>
<tr><td>Sídlisko, stožiare vedenia</td><td>150 – 800 m</td><td>CG (Dacia_mesto.blend)</td></tr>
<tr><td>Rafinéria, vzdialené mesto</td><td>1,5 – 2,5 km</td><td>CG</td></tr></table>`,
   imgs: [{src: "00_plate_strip.jpg", cap: "Plate po orezaní, snímky 1 · 36 · 71 · 106 · 141"}]},
];
