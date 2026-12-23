/* ════════════════════════════════════════════════════════════════
   標示位置資料（marking.html 使用）：PRODUCT LABEL／CARTON／MANUAL
   ※ 公開網站：只放法規條號、短引文與通用警語。
     公司名、機種、地址、證號、FCC ID、電池廠一律不放。
   r(id, 區域, 類別, 認證, 項目, LOGO, 法規, 條號, Label, Carton, Manual, {…})
     狀態：M 必須　A 擇一（同列的 A 選一處）　V 自定義　N NA　? 待確認
     on   哪些組態要帶入（c.f＝選配、c.v＝std/c1d2/atex、c.cls＝tablet/notebook）
     trig 觸發條件　q 原文短引　txt 警語／標示文字　rg 對應 regs.js 的說明書原句 id
     ok   1＝已對原文　0.5＝二手或部分　0＝待對原文
     ver  ship＝只有出貨版要放
   ════════════════════════════════════════════════════════════════ */
(function(){
const rows = [];
function r(id,reg,cat,cert,item,logo,law,cl,L,C,M,o){
  rows.push(Object.assign({id,reg,cat,cert,item,logo,law,cl,L,C,M,ok:1,trig:"所有組態",on:()=>true},o||{}));
}
const radio = c => c.f.wifi || c.f.bt || c.f.wwan || c.f.nfc;
const lic   = c => c.f.wifi || c.f.bt || c.f.nfc;
const ex    = c => c.v === "atex";
const c1d2  = c => c.v === "c1d2" || c.v === "atex";
const F     = k => c => !!c.f[k];
window.MK = {rows, r, radio, lic, ex, c1d2, F};

window.MARK_CATS = [["safety","Safety"],["emc","EMC"],["rf","RF"],["energy","能源"],["env","環保"],["haz","防爆"],["cyber","資安"],["ship","運輸"]];
window.MARK_AREAS = [["all","共通"],["us","美國"],["ca","加拿大"],["eu","歐盟"],["uk","英國"],["jp","日本"],["tw","台灣"],["cn","中國"],["kr","韓國"],["au","澳洲／紐西蘭"],["eaeu","EAEU"],["ua","烏克蘭"],["in","印度"],["br","巴西"],["iecex","IECEx"],["pack","包裝／運輸"]];

/* ───────── 共通：IEC 62368-1:2018 Annex F ───────── */
const I = "IEC 62368-1:2018";
r("g-mfr","all","safety","CB／UL／LVD","製造商名稱或商標","文字",I,"F.3.2.1","M","N","N",{q:"shall be identified by means of a marking on the equipment"});
r("g-model","all","safety","CB／UL／LVD","型號","文字",I,"F.3.2.2","M","N","N",{q:"shall be identified by means of a marking on the equipment"});
r("g-rating","all","safety","CB／UL／LVD","額定輸入（V、A 或 W）","文字",I,"F.3.3.1／F.3.3.2","V","N","N",{trig:"DC 輸入主機（不直接接市電）",q:"it need not be marked with any electrical rating",note:"有標就要符合 B.2.5。直接接市電的設備才是必須。各國另有規定時從嚴，例：中國、美國 OSHA。"});
r("g-ip","all","safety","CB／UL／LVD","IP 等級","文字",I,"F.3.7","M","N","N",{trig:"宣告 IPX0 以外",q:"the equipment shall bear the IP number"});
r("g-batt","all","safety","CB／UL／LVD","電池更換警語","⚠",I,"F.3.5.4；M.10","A","N","A",{trig:"一般人可更換的電池",rg:"g-batt",q:"the complete instructional safeguard may be provided in the instructions",txt:"CAUTION: Risk of fire or explosion if the battery is replaced by an incorrect type",note:"可以整段只放說明書。M.10 另要考慮四種情境：裝錯型號、丟火裡或壓碎、高溫、低氣壓。"});
r("g-inst","all","safety","CB／UL／LVD","安全使用說明","文字",I,"F.4","N","N","M",{rg:"g-inst",q:"shall be given in an instruction for installation or instruction for initial use",note:"首次使用前就要拿得到，沒限定紙本。"});
r("g-label-loc","all","safety","CB／UL／LVD","label 貼在底部時，說明書要寫位置","文字",I,"F.3.1","N","N","M",{trig:"銘牌在底部（≤ 18 kg）",q:"provided that the location of the marking is given in the instructions"});
r("g-sym","all","safety","CB／UL／LVD","機身安全圖示的意義","圖示說明",I,"F.4","N","N","M",{trig:"機身有當作安全防護的圖示",q:"Graphical symbols placed on the equipment and used as an instructional safeguard shall be explained"});
r("g-temp","all","safety","CB／UL／LVD","操作溫度","文字","送審報告的測試條件","—","V","V","V",{ok:0,rg:"g-temp",note:"沒有找到指定位置的條文。認證版寫送審的 Ta，出貨版照 spec。ATEX 例外：見 ATEX 列。"});

/* ───────── 美國 ───────── */
const E = "https://www.ecfr.gov/current/title-";
r("us-1519","us","emc","FCC","FCC 兩項條件聲明","文字","47 CFR 15.19","(a)(3)–(5)","M","N","N",{q:"shall bear the following statement in a conspicuous location on the device",url:E+"47/section-15.19",rg:"us-1519",note:"可改 e-label（2.935）。有螢幕的機種不能用「太小」為由移到說明書。走 SDoC 時，說明書的合規資訊也要有這句。"});
r("us-id","us","rf","FCC","FCC ID（整機認證）","文字","47 CFR 2.925","(a)、(d)、(f)","M","N","N",{trig:"整機自己有 FCC ID",on:c=>c.f.hostid&&radio(c),q:"shall bear a label listing",url:E+"47/section-2.925",note:"可改 e-label。"});
r("us-contains","us","rf","FCC","Contains FCC ID（模組）","文字","47 CFR 15.212","(a)(1)(vi)","M","N","N",{trig:"用已認證模組，外面看不到模組 ID",on:c=>!c.f.hostid&&radio(c),q:"must also display a label referring to the enclosed module",url:E+"47/section-15.212",txt:"Contains FCC ID: XXXXXX"});
r("us-elabel","us","rf","FCC","e-label：實體標示＋查看方法","文字","47 CFR 2.935","(b)、(c)、(f)","A","A","M",{trig:"用 e-label",on:c=>c.f.elabel&&radio(c),q:"either on the device or its packaging",url:E+"47/section-2.935",note:"FCC ID 或型號＋網頁：機身／包裝擇一。查看方法：說明書、包裝插頁或網站都可以，這裡從嚴列在說明書。3 步內要看得到。"});
r("us-logo","us","emc","FCC","FCC logo","fcc","47 CFR 2.1074","(b)","V","N","N",{trig:"走 SDoC",q:"may be labeled with the following logo on a voluntary basis",url:E+"47/section-2.1074",note:"自願，貼了也不能取代合規資訊。"});
r("us-sdoc","us","emc","FCC","SDoC 合規資訊（美國責任方）","文字","47 CFR 2.1077","(a)–(c)","N","N","M",{trig:"走 SDoC",q:"shall be included in the user's manual or as a separate sheet",url:E+"47/section-2.1077",rg:"us-sdoc",note:"說明書或單張擇一。責任方要在美國境內。"});
r("us-15105","us","emc","FCC","Class B 干擾聲明","文字","47 CFR 15.105","(b)、(e)","N","N","M",{q:"placed in a prominent location in the text of the manual",url:E+"47/section-15.105",rg:"us-15b"});
r("us-1521","us","rf","FCC","擅自改裝警語","文字","47 CFR 15.21","15.21","N","N","M",{q:"could void the user's authority",url:E+"47/section-15.21",rg:"us-1521"});
r("us-sar","us","rf","FCC","SAR 資訊","文字","47 CFR 1.1310、2.1093","KDB 447498","N","N","M",{ok:.5,trig:"貼身使用的無線設備",on:radio,rg:"us-sar",note:"限值已對原文；「要寫在說明書」的依據在 KDB 與授權條件，請 lab 確認。"});
r("us-6g","us","rf","FCC","6 GHz 禁用無人機","文字","47 CFR 15.407","(d)(1)(v)","N","N","V",{trig:"Wi-Fi 6E／7",on:F("wifi6"),rg:"us-6g",note:"條文是使用限制，沒有寫一定要印在說明書。建議寫（我的判斷）。"});
r("us-nrtl","us","safety","UL（NRTL）","UL／cUL 或其他 NRTL 標誌","ⓊⓁ","29 CFR 1910.303、.399","1910.303(a)","M","N","N",{trig:"工作場所使用",q:"by a nationally recognized testing laboratory",url:E+"29/section-1910.399",note:"法規要的是 NRTL 核可，沒指定 UL。用機身標誌證明是實務作法。紙箱放 UL 標誌的規則還沒讀。"});
r("us-osha","us","safety","UL（NRTL）","製造商＋電氣額定","文字","29 CFR 1910.303","(e)(1)、(2)","M","N","N",{trig:"工作場所使用",q:"unless the following markings have been placed on the equipment",url:E+"29/section-1910.303"});
r("us-party","us","safety","UL（NRTL）","UL party site／製造日期碼說明","文字","UL 規定","待對原文","?","N","?",{ok:0,rg:"us-party"});
r("us-cdrh-cert","us","safety","CDRH","雷射認證聲明","文字","21 CFR 1010.2","(b)","M","N","N",{trig:"Barcode scanner／光碟機",on:c=>c.f.scan||c.f.dvd,q:"permanently affixed to or inscribed on such product",url:E+"21/section-1010.2",txt:"Complies with 21 CFR 1040.10 and 1040.11 except for conformance with IEC 60825-1 Ed. 3., as described in Laser Notice No. 56, dated May 8, 2019",note:"內含已認證的雷射模組時，(e)(1)–(8) 全部符合才可用模組的標籤。"});
r("us-cdrh-id","us","safety","CDRH","雷射產品製造商名址＋製造年月","文字","21 CFR 1010.3","(a)","M","N","N",{trig:"Barcode scanner／光碟機",on:c=>c.f.scan||c.f.dvd,q:"The full name and address of the manufacturer of the product",url:E+"21/section-1010.3"});
r("us-cdrh-warn","us","safety","CDRH","Class II 雷射警語＋出光口標示","laser","21 CFR 1040.10","(g)(1)(ii)、(4)、(5)","M","N","M",{trig:"Barcode scanner",on:F("scan"),q:"shall have affixed a label bearing the warning logotype",url:E+"21/section-1040.10",rg:"us-las2",note:"說明書要附標籤樣式並標出位置（(h)(1)(iii)）。走 Laser Notice 56 時改照 IEC 60825-1 的對應條款。"});
r("us-cdrh-user","us","safety","CDRH","雷射使用者資訊","文字","21 CFR 1040.10","(h)(1)","N","N","M",{trig:"Barcode scanner／光碟機",on:c=>c.f.scan||c.f.dvd,q:"as an integral part of any user instruction or operation manual",url:E+"21/section-1040.10",note:"型錄、規格書也要寫等級與警語（(h)(2)(i)）。"});
r("us-coin","us","safety","UL 4200A","鈕扣電池警語","coin","16 CFR 1263 → UL 4200A","1263.3；UL 7A–7C、9.1","M","M","M",{trig:"內含 coin cell 的消費性產品",on:c=>c.f.coin&&c.f.consumer,q:"packaging of consumer products containing button cell or coin batteries",url:E+"16/part-1263",rg:"us-coin",note:"使用者不能更換也算。純商用／工業機是否適用要先判定。本體做不到才移到包裝或說明書。UL 4200A-2026 預計 2027/2/13 生效：三角形高度 ≥ WARNING 字高。"});
r("us-c1d2","us","haz","C1D2","Class／Div／Group／T-code","文字","29 CFR 1910.307","(c)(2)(ii)","M","N","N",{trig:"C1D2／ATEX 版",on:c1d2,q:"Equipment shall be marked to show the class, group, and operating temperature",url:E+"29/section-1910.307",note:"環溫超過 40 °C 時，要同時標最高環溫。"});
r("us-c1d2w","us","haz","C1D2","爆炸危險警語（英法）","⚠","ANSI/UL 121201；CSA C22.2 No. 213","待對原文","M","N","M",{ok:0,trig:"C1D2／ATEX 版",on:c1d2,rg:"us-c1d2",note:"依現有認證 label 與說明書的作法列為必須，條文還沒對。"});
r("us-cec","us","energy","CEC","California BC 標誌","Ⓑ Ⓒ","20 CCR 1607","(d)(10)","A","A","A",{trig:"附充電功能，且為非消費品",on:c=>!c.f.consumer,q:"shall be marked with a \"BC\" inside a circle",url:"https://www.law.cornell.edu/regulations/california/20-CCR-1607",note:"只適用州管制的充電系統。擇一：機身銘牌；或零售包裝＋說明書封面（兩處都要）。消費品走聯邦 DOE，不用 BC。"});
r("us-doe","us","energy","DOE","DOE 充電器（BCS）標示","—","10 CFR 430.32","(z)","N","N","N",{ok:.5,trig:"消費性充電產品",on:F("consumer"),url:E+"10/section-430.32",note:"是能效限值＋申報。讀到的條文沒有標示要求，Part 429／430 沒有逐條讀完。"});
r("us-estar","us","energy","ENERGY STAR","ENERGY STAR 標誌","★","ENERGY STAR Computers V9.0","6.1–6.4","A","M","M",{trig:"有取得 ENERGY STAR",on:F("estar"),q:"Partner must use the ENERGY STAR mark on product packaging for products sold at retail",url:"https://www.energystar.gov/sites/default/files/2025-01/ENERGY%20STAR%20Computers%20Version%209.0%20Final%20Specification.pdf",rg:"us-estar",note:"計畫自願，加入後才必須。機身：貼紙或開機畫面 ≥ 5 秒擇一。包裝只限零售。"});
r("us-p65","us","env","Prop 65","Prop 65 警語","⚠","27 CCR 25602","(a)(1)–(4)","A","A","N",{trig:"材質測試後需要警語",on:F("p65"),q:"is provided using one or more of the following methods",url:"https://www.law.cornell.edu/regulations/california/27-CCR-25602",rg:"us-p65",note:"也可用貨架或電子方式。放外箱是否算「label」是我的判斷（待確認）。只寫在說明書不算。"});
r("us-perch","us","env","Perchlorate","加州 perchlorate 標示","文字","22 CCR 67384.4","(a)、(b)(4)","N","A","A",{trig:"含 CR 型鋰錳鈕扣電池",on:F("coin"),q:"on the exterior of all outer shipping packages and on consumer packages",url:"https://www.law.cornell.edu/regulations/california/22-CCR-67384.4",txt:"Perchlorate Material – special handling may apply. See www.dtsc.ca.gov/hazardouswaste/perchlorate",note:"外箱與彩盒都要；有隨附文件寫同樣文字可免。先確認電池是否含 perchlorate。說明書算不算隨附文件是我的判斷（待確認）。"});
r("us-rbrc","us","env","電池回收","充電電池回收說明","♻","各州規定","待對原文","?","?","V",{ok:0,rg:"us-batt"});

/* ───────── 加拿大 ───────── */
const D = "https://ised-isde.canada.ca/site/spectrum-management-telecommunications/en/devices-and-equipment/";
const RG = D+"radio-equipment-standards/radio-standards-specifications-rss/rss-gen-general-requirements-compliance-radio-apparatus";
r("ca-ices","ca","emc","ISED","CAN ICES(B)／NMB(B)","文字","ICES-Gen Issue 2；ICES-003 Issue 7","6.3.3；4.2","M","N","N",{q:"This label shall be permanently affixed to each unit of the equipment",url:D+"interference-causing-equipment-standards-ices/ices-gen-general-requirements-compliance-interference-causing-equipment",txt:"CAN ICES(B) / NMB(B)",rg:"ca-ices",note:"可改 e-label。整機已有 ISED 號碼時為自願。舊寫法 CAN ICES-3(B)/NMB-3(B) 仍可用。"});
r("ca-id","ca","rf","ISED","IC 號碼＋HVIN（整機認證）","文字","RSS-Gen Issue 6","9.4.3、9.4.4","M","N","N",{trig:"整機自己有 IC 號碼",on:c=>c.f.hostid&&radio(c),q:"Each unit of a radio apparatus model shall bear a label",url:RG,note:"可改 e-label。"});
r("ca-contains","ca","rf","ISED","Contains IC（模組）","文字","RSS-Gen Issue 6","9.4.4.2","M","N","N",{trig:"用已認證模組",on:c=>!c.f.hostid&&radio(c),q:"shall be preceded by the word \"contains\", \"contient\"",url:RG,txt:"Contains/Contient IC: XXXXX-XXXXXX"});
r("ca-pmn","ca","rf","ISED","PMN／HMN（銷售名稱）","文字","RSS-Gen Issue 6","9.4.4","A","A","A",{on:radio,trig:"有無線功能",q:"or indicated on the product packaging or in the product literature",url:RG});
r("ca-elabel","ca","rf","ISED","e-label：包裝實體標示＋查看方法","文字","RSS-Gen Issue 6","Annex B","N","M","A",{trig:"用 e-label",on:c=>c.f.elabel&&radio(c),q:"shall have a physical label on the product packaging at the time of importation",url:RG,note:"和 FCC 不同，指定在包裝。查看方法放說明書、包裝或網站擇一。"});
r("ca-notice","ca","rf","ISED","免執照兩項條件（英法）","文字","RSS-Gen Issue 6","9.3.2.1","A","N","A",{trig:"Wi-Fi／BT／NFC",on:lic,q:"either in the user manual or on the device, or both",url:RG,rg:"ca-gen"});
r("ca-102","ca","rf","ISED","RF 暴露距離（英法）","文字","RSS-102 Issue 6","4.5","N","N","M",{on:radio,trig:"有無線功能",q:"shall be clearly stated in a prominent location in the user manual",url:D+"radio-equipment-standards/radio-standards-specifications-rss/rss-102-radio-frequency-rf-exposure-compliance-radiocommunication-apparatus-all-frequency-bands",rg:"ca-102"});
r("ca-247","ca","rf","ISED","5150–5250 MHz 限室內","文字","RSS-247 Issue 4","7.3.7","N","N","M",{trig:"5 GHz Wi-Fi",on:F("wifi"),q:"shall only be used indoors",url:D+"radio-equipment-standards/radio-standards-specifications-rss/rss-247-digital-transmission-systems-dtss-frequency-hopping-systems-fhss-and-licence-exempt-local",rg:"ca-247"});
r("ca-248","ca","rf","ISED","6 GHz 禁用場所","文字","RSS-248 Issue 3","7.1","N","N","M",{trig:"Wi-Fi 6E／7",on:F("wifi6"),q:"shall include the following text in the user manual",url:D+"radio-equipment-standards/radio-standards-specifications-rss/rss-248-radio-local-area-network-rlan-devices-operating-5925-7125-mhz-band",rg:"ca-uas",note:"VLP 以外的模式還限制汽車、火車、船舶。車載用途要先確認。"});
r("ca-cul","ca","safety","cUL／CSA","cUL／CSA 認證標誌","cⓊⓁ","Canadian Electrical Code","Rule 2-024","M","N","N",{ok:.5,note:"CEC 原文付費未讀，依公用事業公告的二手摘要。"});
r("ca-fr","ca","safety","cUL／CSA","安全警語附法文","文字","CSA C22.2 No. 0","6.3.1","M","N","M",{ok:.5,rg:"ca-fr",note:"依 NRTL 公開摘要。"});
r("ca-nrcan","ca","energy","NRCan","能效驗證標誌（cUL Energy Verified）","EV","Energy Efficiency Regulations, 2016","s. 4","A","A","N",{ok:.5,q:"may be on the exterior of the product's package",url:"https://laws-lois.justice.gc.ca/eng/regulations/SOR-2016-311/page-1.html",note:"官方頁擋自動讀取，文字取自搜尋摘要，請人工開頁核對。"});

/* ───────── 歐盟 ───────── */
const X = n => "https://eur-lex.europa.eu/eli/"+n;
const RED = X("dir/2014/53/oj");
r("eu-ce","eu","rf","CE（RED）","CE 標誌","ce","RED 2014/53/EU","Art. 19、20(1)","M","M","N",{trig:"有無線功能",on:radio,q:"It shall also be affixed visibly and legibly to the packaging",url:RED,note:"RED 產品：機身與包裝都要。機身高度可小於 5 mm，但要清楚。說明書放 CE 為自願。"});
r("eu-ce2","eu","safety","CE（EMC／RoHS）","CE 標誌","ce","RoHS 2011/65/EU","Art. 15(1)","M","N","N",{trig:"沒有無線功能",on:c=>!radio(c),url:X("dir/2011/65/oj"),note:"機身做不到才放包裝＋隨附文件。"});
r("eu-mfr","eu","rf","CE（RED）","製造商名稱＋郵政地址","文字","RED 2014/53/EU","Art. 10(7)","M","N","N",{on:radio,trig:"有無線功能",url:RED,note:"尺寸或性質不允許，才可放包裝或隨附文件。只有商標不夠。"});
r("eu-type","eu","rf","CE（RED）","型號／批號／序號","文字","RED 2014/53/EU","Art. 10(6)","M","N","N",{on:radio,trig:"有無線功能",url:RED,note:"尺寸或性質不允許，才可放包裝或隨附文件。"});
r("eu-imp","eu","rf","CE（RED）","進口商名稱＋地址","文字","RED 2014/53/EU","Art. 12(3)","M","N","N",{on:radio,trig:"有無線功能；進口商的義務",url:RED,note:"做不到（包含要拆開包裝才能貼）可改放包裝或隨附文件。由歐盟進口商負責，出貨前先談好誰貼。"});
r("eu-doc","eu","rf","CE（RED）","DoC 或簡化 DoC＋網址","文字","RED 2014/53/EU","Art. 10(9)；Annex VII","N","N","M",{on:radio,trig:"有無線功能",url:RED,rg:"eu-dir",note:"每台隨附，可另附單張。"});
r("eu-band","eu","rf","CE（RED）","頻段＋最大發射功率","文字","RED 2014/53/EU","Art. 10(8)","N","N","M",{on:radio,trig:"有無線功能",url:RED,rg:"eu-band",note:"WLAN、BT、WWAN、NFC 都要列。"});
r("eu-restrict","eu","rf","CE（RED）","使用限制國家圖示","restrict","RED 2014/53/EU；(EU) 2017/1354","Art. 10(10)；Art. 2","N","M","M",{trig:"5 GHz／6 GHz 有使用限制",on:c=>c.f.wifi||c.f.wifi6,url:X("reg_impl/2017/1354/oj"),rg:"eu-5g6g",note:"包裝：書本圖示表格，或文字「Restrictions or Requirements in」＋國碼。說明書列國家與限制內容。"});
r("eu-chg","eu","env","CE（RED）","附／不附充電器圖示","charger","RED（經 (EU) 2022/2380）","Art. 3a(2)；Annex Ia Part III","N","M","N",{ver:"ship",trig:"USB-C 可充電，且 USB PD 對外宣告",on:F("pd"),url:RED,note:"圖示 a ≥ 7 mm。認證版維持 No PD，所以不放。"});
r("eu-chglbl","eu","env","CE（RED）","充電功率標示（XX–YY W、USB PD）","pdlabel","RED（經 (EU) 2022/2380）","Art. 10(8)；Annex Ia Part II、IV","N","M","M",{ver:"ship",trig:"USB-C 可充電，且 USB PD 對外宣告",on:F("pd"),url:RED,rg:"eu-usbc",note:"說明書必須。包裝上印刷或貼標籤。沒有包裝時才貼在機身。"});
r("eu-weee","eu","env","WEEE","打叉垃圾桶","weee","WEEE 2012/19/EU；EN 50419","Art. 14(4)；Annex IX","M","N","V",{url:X("dir/2012/19/oj"),rg:"eu-weee",note:"產品太小才移到包裝、說明書與保證書。回收說明（Art. 14(2)）常放說明書，要依會員國法。"});
r("eu-rohs","eu","env","RoHS","RoHS 符合聲明","文字","RoHS 2011/65/EU","Art. 7、15","N","N","V",{ok:1,rg:"eu-rohs",url:X("dir/2011/65/oj"),note:"RoHS 用 CE＋DoC 表示。另外的 RoHS logo 或聲明句為自定義。"});
r("eu-reach","eu","env","REACH","SVHC 資訊","文字","REACH (EC) 1907/2006","Art. 33(1)","N","A","A",{trig:"物品含 SVHC > 0.1 %",rg:"eu-reach",note:"要把資訊給收受者，沒指定位置；說明書是常用方式，也可另附文件。"});
r("eu-bat","eu","env","電池法規","分類回收符號（電池本體）","weee","(EU) 2023/1542","Art. 13(4)、(7)","M","N","N",{trig:"電池本體",url:X("reg/2023/1542/oj"),note:"這裡的 Label 指電池 label。2025/8/18 起。電池太小才放包裝，≥ 1×1 cm。"});
r("eu-batce","eu","env","電池法規","CE（電池本體）","ce","(EU) 2023/1542","Art. 20","M","N","N",{trig:"電池本體",url:X("reg/2023/1542/oj"),note:"Label 指電池 label。做不到才放包裝＋隨附文件。"});
r("eu-batinfo","eu","env","電池法規","電池標示資訊＋QR code（還沒開始適用）","QR","(EU) 2023/1542","Art. 13(1)、(6)","M","N","N",{ok:1,trig:"電池本體",url:X("reg/2023/1542/oj"),note:"一般資訊：2026/8/18 或實施法規生效後 18 個月，取晚的。QR：2027/2/18。"});
r("eu-batrm","eu","env","電池法規","電池使用、拆下與更換說明","文字","(EU) 2023/1542","Art. 11(1)","N","N","M",{trig:"2027/2/18 起",url:X("reg/2023/1542/oj"),rg:"eu-bat",note:"還要永久放在網站上。"});
r("eu-erp","eu","energy","能效","產品能效資訊","文字","適用的 ecodesign 法規","待對原文","?","?","?",{ok:0,note:"只留一列提醒，內容依貴部門既有的整理。"});
r("eu-cyber","eu","cyber","EN 18031","資安資訊（支援期間、通報窗口）","文字","RED (EU) 2022/30；CRA (EU) 2024/2847","CRA Art. 13(18)、Annex II","N","N","M",{trig:"可連網",on:radio,url:X("reg/2024/2847/oj"),rg:"eu-cyber",note:"EN 18031 從 2025/8/1 適用；CRA 的使用者資訊從 2027/12/11 起才是必須。"});
r("eu-laser","eu","safety","IEC 60825-1","雷射等級標示","laser","IEC 60825-1:2014","Clause 7／8（待對原文）","M","N","M",{ok:0,trig:"Barcode scanner／光碟機",on:c=>c.f.scan||c.f.dvd,rg:"us-las2"});
const AT = X("dir/2014/34/oj");
r("eu-ex","eu","haz","ATEX","Ex 標誌＋II 3G／3D＋防爆代號","ex","ATEX 2014/34/EU","Annex II 1.0.5","M","N","M",{trig:"ATEX 版",on:ex,url:AT,rg:"eu-atex",note:"1.0.6：說明書要重述機身標示（序號除外）。"});
r("eu-exname","eu","haz","ATEX","製造商名址、型號、序號、製造年份","文字","ATEX 2014/34/EU","Annex II 1.0.5","M","N","M",{trig:"ATEX 版",on:ex,url:AT,note:"說明書不用寫序號。"});
r("eu-exce","eu","haz","ATEX","CE（ATEX）","ce","ATEX 2014/34/EU","Art. 16","M","N","N",{trig:"ATEX 版",on:ex,url:AT,note:"NB 參與生產管制時，CE 後面才加 NB 號碼。"});
r("eu-exta","eu","haz","ATEX","環境溫度 Ta","文字","證書＋EN IEC 60079-0","標示條款待對原文","M","N","M",{ok:.5,trig:"ATEX 版",on:ex,note:"出貨版不能照 product spec 改寫，要跟證書與 Ex label 一致。"});
r("eu-exsc","eu","haz","ATEX","特殊使用條件（證書號碼有 X）","文字","ATEX 證書","Special Conditions","V","N","M",{trig:"ATEX 版",on:ex,rg:"eu-atexsc",ok:.5,note:"和證書逐字一致。指定 adapter 與 PD 充電的寫法不可互相衝突。"});
r("eu-exlang","eu","haz","ATEX","當地語言說明書","文字","ATEX 2014/34/EU","Art. 6(8)；Annex II 1.0.6","N","N","M",{trig:"ATEX 版",on:ex,url:AT,rg:"eu-atexlang"});
/* ───────── 台灣 ───────── */
const TW = p => "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode="+p;
r("tw-bsmi","tw","safety","BSMI","商品檢驗標識（安全標章＋R 字軌＋RoHS）","bsmi","商品檢驗法","第 12 條","M","N","N",{q:"報驗義務人應於商品本體標示商品檢驗標識",url:TW("J0100001"),note:"本體太小或有特殊原因才可用其他方式。RoHS 或 RoHS(XX) 放在標識第二行。"});
r("tw-art11","tw","safety","BSMI","商品名稱＋報驗義務人名稱、地址","文字","商品檢驗法","第 11 條","A","A","A",{q:"於商品之本體、包裝、標貼或說明書內",url:TW("J0100001")});
r("tw-label","tw","safety","商品標示法","品名、廠商、原產地、製造年月等（中文）","文字","商品標示法","第 6、7、10、11 條","A","A","A",{q:"商品標示，應於商品本體、內外包裝或說明書為之",url:TW("J0080011")});
r("tw-rohs","tw","env","BSMI RoHS","限用物質含有情況表","文字","CNS 15663 第 5 節","BSMI 公告","A","A","A",{ok:.5,url:"https://www.bsmi.gov.tw/wSite/public/Attachment/f1735873704979.pdf",rg:"tw-rohs",note:"也可放網頁，但網址要印在其中一處。讀的是其他品目的同款條文，電腦類公告待核對。"});
r("tw-eye","tw","safety","BSMI","視力警語","文字","資訊、通訊及消費性電子產品之加註警語規範","三(一)","M","M","M",{trig:"筆電、平板",q:"標示位置：產品本體、說明書及外包裝",url:"https://hsinchu.bsmi.gov.tw/wSite/public/Data/f1438675442881.pdf",txt:"使用過度恐傷害視力",rg:"tw-eye",note:"文字要完全一致。本體可用貼紙、烙印或開機畫面。內容取自 BSMI 會議紀錄，公告正本待核對。"});
r("tw-eye2","tw","safety","BSMI","視力注意事項","文字","資訊、通訊及消費性電子產品之加註警語規範","三(二)","N","M","M",{trig:"筆電、平板",q:"標示位置：產品說明書及外包裝",url:"https://hsinchu.bsmi.gov.tw/wSite/public/Data/f1438675442881.pdf",txt:"(1) 使用 30 分鐘請休息 10 分鐘。(2) 未滿 2 歲幼兒不看螢幕，2 歲以上每天看螢幕不要超過 1 小時。"});
r("tw-ncc","tw","rf","NCC","審驗合格標籤（含模組）＋最終產品型號","ncc","電信管制射頻器材審驗管理辦法","第 18 條","M","N","N",{on:radio,trig:"有無線功能",q:"最終產品應於本體明顯處標示",url:TW("K0060137"),note:"可用螢幕顯示代替，但包裝盒或說明書要寫操作方式。"});
r("tw-nccbox","tw","rf","NCC","NCC 標章（包裝盒）","ncc","電信管制射頻器材審驗管理辦法","第 18 條 I(1)","N","M","N",{on:radio,trig:"有無線功能",q:"並於包裝盒標示主管機關標章",url:TW("K0060137"),note:"只要標章，不要求審驗號碼。"});
r("tw-mod","tw","rf","NCC","「本產品內含射頻模組」字樣","文字","NCC","查無條文","V","V","V",{ok:0,on:radio,trig:"有無線功能",note:"現行辦法全文沒有這句。要不要保留請問 RCB。"});
r("tw-lp","tw","rf","NCC","低功率射頻器材警語","文字","LP0002（109/7/1）","3.8.2","N","N","M",{trig:"Wi-Fi／BT",on:lic,ok:.5,url:"https://forum.flipper.net/uploads/short-url/5qQHHxW40bD5Vs4cEaPzTiDwmmU.pdf",rg:"tw-ncc",txt:"取得審驗證明之低功率射頻器材，非經核准，公司、商號或使用者均不得擅自變更頻率、加大功率或變更原設計之特性及功能。低功率射頻器材之使用不得影響飛航安全及干擾合法通信；經發現有干擾現象時，應立即停用，並改善至無干擾時方得繼續使用。前述合法通信，指依電信管理法規定作業之無線電通信。低功率射頻器材須忍受合法通信或工業、科學及醫療用電波輻射性電機設備之干擾。",note:"讀的是第三方站上的 NCC 文件；113 年修正版待對 NCC 官網。"});
r("tw-radar","tw","rf","NCC","5 GHz 雷達注意事項","文字","LP0002（109/7/1）","5.7.9","N","N","M",{trig:"5 GHz Wi-Fi",on:F("wifi"),ok:.5,url:"https://forum.flipper.net/uploads/short-url/5qQHHxW40bD5Vs4cEaPzTiDwmmU.pdf",txt:"應避免影響附近雷達系統之操作。"});
r("tw-emf","tw","rf","NCC","電磁波警語＋SAR／MPE 值","文字","審驗管理辦法 → 技術規範","第 18 條 I(2)","?","?","?",{on:F("wwan"),trig:"WWAN",ok:.5,url:TW("K0060137"),txt:"減少電磁波影響，請妥適使用",note:"辦法只寫「依技術規範指定位置」，技術規範沒讀到。請問 RCB。"});
r("tw-battery","tw","env","電池回收","廢電池回收標誌","batt-tw","廢棄物清理法","第 19 條","A","A","N",{trig:"電池本體",q:"應於物品或其包裝、容器上標示回收相關標誌",url:TW("O0050001"),note:"Label 指電池 label。尺寸與確切位置在 93/1/28 公告，內容還沒讀。"});

/* ───────── 中國 ───────── */
const CCC="https://www.cnca.gov.cn/zwxx/gg/2023/art/2023/art_926495084f4740b792f914829b1be5c5.html";
r("cn-ccc","cn","safety","CCC","CCC 標誌","ccc","认监委公告 2023 年第 12 号 附件 2","三(一)、(二)、(四)","M","V","N",{q:"加施在产品外表面或铭牌的明显位置",url:CCC,note:"主機、adapter、電池各自認定。包裝可自願使用。改電子標註時：包裝必須有實體 CCC、說明書必須寫查閱路徑。"});
r("cn-srrc","cn","rf","SRRC","型號核准代碼 CMIIT ID","文字","无线电发射设备管理规定（2023）","第十五条","M","N","N",{on:radio,trig:"有無線功能",q:"应当在无线电发射设备上标注或者采用电子形式显示",url:"https://www.gov.cn/zhengce/202310/content_6908877.htm",note:"無法標註才改放外包裝或說明書。模組裝進整機後外殼怎麼標，條文沒寫。"});
r("cn-cel","cn","energy","CEL","中國能效標識","CEL","微型计算机能源效率标识实施规则（2025）","1.2、5.1、5.4","A","A","V",{trig:"筆電 ≥ 11.6 吋",on:c=>c.cls==="notebook",q:"也可以加施在最小包装的明显部位",url:"https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/202509/t20250926_1400696.html",note:"平板與工業用微型計算機不適用。放機身或開機畫面時，包裝或說明書要再說明（擇一）。"});
r("cn-efup","cn","env","China RoHS","環保使用期限標誌","efup","有害物质限制使用管理办法","第十四条","M","N","N",{q:"标注环保使用期限",url:"https://www.gov.cn/zhengce/2022-08/23/content_5722699.htm",note:"體積、表面受限才改放說明書。GB 26572-2025 從 2027/8/1 起實施，標誌會改。"});
r("cn-rohs","cn","env","China RoHS","有害物質名稱及含量表","文字","有害物质限制使用管理办法","第十三条","A","N","A",{q:"应当在产品说明中注明",url:"https://www.gov.cn/zhengce/2022-08/23/content_5722699.htm",rg:"cn-rohs",note:"原則在產品上，放不下才放說明書；實務都放說明書。"});
r("cn-bat","cn","safety","GB 31241","電池中文警示說明","文字","GB 31241-2022","5.3.2","A","A","N",{ok:.5,trig:"電池本體",url:"https://www.chinesestandard.net/PDF.aspx/GB31241-2022",note:"Label 指電池 label。讀的是第三方英譯節錄。"});
r("cn-batlbl","cn","safety","GB 31241","電池中文標識（型號、額定容量、能量、充電限制電壓…）","文字","GB 31241-2022","5.3.1、表 7","M","?","?",{ok:.5,trig:"電池本體",url:"https://www.chinesestandard.net/PDF.aspx/GB31241-2022",note:"項目已知，確切位置在表 7，還沒讀到。機身列必須是依現行電池 label 作法（我的判斷）。"});
r("cn-ex","cn","haz","CCC-Ex","防爆 CCC 標誌","ccc","CNCA-C23-01","9.2","M","N","N",{ok:.5,trig:"ATEX 版",on:ex,rg:"cn-ex",note:"本體放不下時，最小包裝與隨附文件都要。讀的是認證機構細則，官方原文待核對。"});

/* ───────── 日本 ───────── */
const JP = n => "https://laws.e-gov.go.jp/api/1/lawdata/"+n;
r("jp-vcci","jp","emc","VCCI","VCCI マーク（Class B）","vcci","VCCI 自主規制","運用規程","M","N","?",{q:"次に示すマークを容易に見える場所に表示しなければなりません",url:"https://www.vcci.jp/general/flow.html",rg:"jp-vcci",note:"會員義務，不是法律。可電子顯示。Class B 說明書要不要放：官網概要寫機器與說明書都要，規程讀到的只要標誌，請問 VCCI。"});
r("jp-giteki","jp","rf","技適","技適マーク＋番号","giteki","技術基準適合証明等に関する規則","第 8 条","M","N","N",{on:radio,trig:"有無線功能",q:"見やすい箇所",url:JP("356M50001000037"),note:"可用螢幕顯示，但要隨附說明叫出步驟（通常寫在說明書）。機身做不到時，說明書與包裝都要。"});
r("jp-indoor","jp","rf","技適","5.2／5.3 GHz 屋內限定","文字","平成 19 年総務省告示第 48 号","第 3 項","A","N","A",{ok:.5,trig:"W52／W53",on:F("wifi"),q:"屋内においてのみ可能である旨が表示",url:"https://www.soumu.go.jp/main_content/000214478.pdf",note:"外殼標示；或螢幕顯示＋說明書寫叫出方式。只寫說明書不夠。讀的是 2013 年版，後續修正待核對。"});
r("jp-pse-b","jp","safety","PSE","PSE（圓形）＋届出事業者名","PSE ◯","電気用品安全法施行規則","第 17 条、別表第五","M","N","N",{trig:"鋰電池本體",q:"表面の見やすい箇所に容易に消えない方法で表示すること",url:JP("337M50000400084"),note:"Label 指電池 label。"});
r("jp-pse-a","jp","safety","PSE","PSE（菱形）＋届出事業者名＋検査機関名","PSE ◇","電気用品安全法施行規則","第 17 条、別表第五","M","N","N",{trig:"AC adapter",q:"表面の見やすい箇所に容易に消えない方法で表示すること",url:JP("337M50000400084"),note:"Label 指 adapter label。"});
r("jp-bat","jp","env","電池回收","Li-ion 回收標誌","♻ Li-ion","密閉形蓄電池の表示省令","第 2 条、様式七・八","M","N","N",{trig:"電池本體",url:JP("405M50000400033"),note:"Label 指電池 label。高度 < 10 mm 用樣式七，≥ 10 mm 用樣式八。"});
r("jp-pcbat","jp","env","電池回收","使用密閉形蓄電池的告知","文字","PC 再生資源省令（平 13 省令 77）","第 3、13 条","M","N","M",{trig:"PC 製造或輸入販賣業者",on:c=>true,ok:.5,url:JP("413M60000400077"),note:"屬努力義務，沒有固定字句。平板是否算 PC，條文沒寫。"});
r("jp-jmoss","jp","env","J-Moss","含有マーク","J-Moss","JIS C 0950:2021","待對原文","?","?","?",{ok:0,note:"超過基準值且非除外項目才要。綠色標誌為自願。"});
r("jp-pcr","jp","env","PC リサイクル","PC リサイクルマーク","PC♻","業界制度（PC3R）","待對原文","?","N","N",{ok:0,trig:"家用 PC",on:F("consumer"),note:"省令沒有標章位置的規定。"});
r("jp-ex","jp","haz","防爆検定","日本防爆標示","ex","防爆検定","待對原文","?","?","?",{ok:0,trig:"ATEX 版",on:ex,rg:"jp-ex"});

/* ───────── 韓國 ───────── */
r("kr-kc","kr","rf","KC（RF／EMC）","KC 標誌＋型號、認證號、商號等","kc","적합성평가 고시（2026-10 호）","제 26 조、별표 5","A","A","N",{q:"기자재 또는 포장에 표시하여야 한다",url:"https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000289256",note:"現行是機身或包裝擇一（2026/12/7 起）。內建已認證模組要一併標模組號。用 e-label 時，包裝或說明書要註明。"});
r("kr-classb","kr","emc","KC（RF／EMC）","Class B 使用者告知文","文字","적합성평가 고시","별표 4","N","N","N",{url:"https://www.law.go.kr/LSW/flDownload.do?flSeq=172386117",note:"現行附表 4 只剩業務用等告知文，沒有 Class B 文句。申請業務用（Class A）才要放說明書。"});
r("kr-kcs","kr","safety","KC（安全）","KC 安全標示","kc","전기용품 및 생활용품 안전관리법 시행규칙","제 37 조、별표 9","A","A","N",{trig:"電池、adapter",url:"https://www.law.go.kr/LSW/flDownload.do?flSeq=172097277",note:"Label 指電池或 adapter label。KC 62133-2 可能另外指定電池本體，待核對。"});
r("kr-ex","kr","haz","KCs","KCs 防爆標示","KCs","산업안전보건법","제 85 조","A","A","N",{ok:.5,trig:"ATEX 版",on:ex,rg:"kr-ex",url:"https://www.nepla.ai/law/%EC%82%B0%EC%97%85%EC%95%88%EC%A0%84%EB%B3%B4%EA%B1%B4%EB%B2%95",note:"防爆記號可能另要求標在本體，待核對。"});
/* ───────── 歐盟：包裝法規 ───────── */
const PPWR="https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040";
r("eu-ppwr-id","eu","env","PPWR","包裝的型號／批號＋包裝製造商名址","文字","(EU) 2025/40","Art. 15(5)、(6)","N","M","N",{trig:"2026/8/12 起已適用",q:"Manufacturers shall indicate on the packaging or on a QR code",url:PPWR,note:"可用 QR code；放不下才放隨附文件。「包裝的製造商」是誰要先確認。"});
r("eu-ppwr-label","eu","env","PPWR","歐盟統一材質標示（還沒開始適用）","♻","(EU) 2025/40","Art. 12(1)","N","M","N",{trig:"最早 2028/8/12；彩盒",on:F("gift"),url:PPWR,note:"外運箱不在此列（電商包裝除外），彩盒適用。"});

/* ───────── 英國 ───────── */
const UK="https://www.legislation.gov.uk/uksi/";
r("uk-mark","uk","rf","UKCA／CE","UKCA 或 CE（擇一種標誌）","ukca","Radio Equipment Regulations 2017","reg. 44","M","M","N",{on:radio,trig:"有無線功能",q:"The UK marking must be affixed visibly and legibly",url:UK+"2017/1206",note:"機身與包裝都要。英國政府網站寫 CE 也接受，二選一即可。北愛爾蘭用 CE。UKCA 在 2027/12/31 前可用貼紙或隨附文件。"});
r("uk-mfr","uk","rf","UKCA／CE","型號／序號＋製造商名址","文字","Radio Equipment Regulations 2017","reg. 12","M","N","N",{on:radio,trig:"有無線功能",q:"a manufacturer must indicate on the radio equipment",url:UK+"2017/1206",note:"尺寸或性質不允許，才可放包裝或隨附文件。"});
r("uk-imp","uk","rf","UKCA／CE","進口商名址","文字","Radio Equipment Regulations 2017","reg. 23","M","N","N",{on:radio,trig:"進口商的義務",url:UK+"2017/1206",note:"機身放不下，或過渡期內（至 2027/12/31）自歐洲經濟區進口，可放包裝或隨附文件。"});
r("uk-doc","uk","rf","UKCA／CE","DoC 或簡化 DoC","文字","Radio Equipment Regulations 2017","reg. 13(3)","N","N","M",{on:radio,trig:"有無線功能",q:"accompanied by either a copy of the declaration of conformity or a simplified",url:UK+"2017/1206",rg:"uk-mark"});
r("uk-restrict","uk","rf","UKCA／CE","使用限制資訊","restrict","Radio Equipment Regulations 2017","reg. 14","N","M","M",{ok:.5,trig:"5 GHz／6 GHz 有使用限制",on:c=>c.f.wifi||c.f.wifi6,url:UK+"2017/1206",rg:"uk-5g6g",note:"說明書是條文直接寫的。包裝必須是從嚴讀法（待確認）；北愛爾蘭條文明寫包裝。"});
r("uk-chg","uk","env","UKCA／CE","共用充電器圖示／功率標示","charger","英國政府 2026/10/15 回應","—","N","N","N",{ver:"ship",on:F("pd"),trig:"USB PD",q:"does not intend to introduce common charger regulations in Great Britain at this time",url:"https://www.gov.uk/government/calls-for-evidence/common-charger-for-electrical-devices-call-for-evidence",note:"北愛爾蘭仍要照歐盟。"});
r("uk-weee","uk","env","WEEE","打叉垃圾桶＋日期標記","weee","WEEE Regulations 2013","reg. 22、23","M","N","N",{q:"affixed in a visible, legible and indelible form to each item of equipment",url:UK+"2013/3113",note:"尺寸或功能例外時，包裝、說明書、保固書三處都要。日期標記的樣式條文沒寫。"});
r("uk-psti","uk","cyber","PSTI","PSTI 符合聲明","文字","PSTI Act 2022；SI 2023/1007","s. 9；Sch. 4","N","N","M",{trig:"消費性產品；平板要有 WWAN 才適用",on:c=>c.f.consumer&&(c.f.wwan||(c.cls==="notebook")),ok:.5,url:UK+"2023/1007",rg:"uk-psti",note:"條文寫「隨附」，可另附單張。Wi-Fi only 平板排除。筆電是否也有排除、純 B2B 是否適用，待確認。"});
r("uk-ex","uk","haz","UKEX","UKCA 或 CE＋Ex 標示","ex","SI 2016/1107","reg. 12、41；Sch. 1","M","N","M",{trig:"ATEX 版",on:ex,q:"a recapitulation of the information with which the equipment or protective system is marked",url:UK+"2016/1107",rg:"uk-ukex",note:"說明書要重述標示內容（序號除外）。"});

/* ───────── 澳洲／紐西蘭 ───────── */
const AU="https://www.legislation.gov.au/";
r("au-rcm","au","rf","RCM","RCM","rcm","Radiocommunications Equipment (General) Rules 2021","Sch. 3 Pt 2","M","N","N",{on:radio,trig:"有無線功能",q:"applied to the surface of the device in a place that is readily accessible",url:AU+"F2021L00661/2024-06-25/2024-06-25/text/original/epub/OEBPS/document_1/document_1.html",note:"高度 ≥ 3 mm。機身不可行時，包裝＋隨附文件都要。用 e-label 時，說明書必須寫叫出步驟。"});
r("au-tel","au","rf","RCM","RCM（電信終端）","rcm","Telecommunications Labelling Notice 2025","s. 12–14","M","N","N",{on:F("wwan"),trig:"WWAN",url:AU+"F2025L00401/asmade/2025-03-21/text/original/pdf",note:"和上一列共用一個 RCM。"});
r("nz-rcm","au","rf","R-NZ","紐西蘭：RCM 或 R-NZ","R-NZ","RSM 供應商指引","Step 7","M","N","N",{ok:.5,on:radio,trig:"有無線功能",q:"on an external surface of a product",url:"https://www.rsm.govt.nz/business-individuals/supplier-compliance/steps/step-7",note:"R-NZ 用在沒有和澳洲調和的無線產品。讀的是主管機關網站，不是公告原文。"});
r("au-coin","au","safety","AU 鈕扣電池","Coin cell 警語","coin","Information Standard 2020","s. 9","N","N","M",{on:c=>c.f.coin&&c.f.consumer,trig:"消費性產品，電池密閉或不給使用者換",url:AU+"F2020L01657/asmade/2020-12-21/text/original/epub/OEBPS/document_1/document_1.html",note:"使用者可更換時改用 s. 8：包裝與說明書都要。讀的是 2020 年版，後續修正沒查。"});

/* ───────── EAEU ───────── */
const AL="https://www.alta.ru/tamdoc/";
r("ea-eac","eaeu","emc","EAC","EAC（EMC、RoHS、低電壓共用）","eac","TR CU 020/2011；TR EAEU 037/2016","020 Art. 8；037 標示章","M","N","M",{q:"наносится на каждое техническое средство",url:AL+"11sr0879/",note:"機身做不到時，改放包裝＋說明書。TR CU 004/2011（低電壓）規則相同，adapter 適用；DC 主機是否適用待確認。"});
r("ea-id","eaeu","safety","EAC","品名／型號＋製造商名稱","文字","TR EAEU 037/2016；TR CU 004/2011","第 9 項；Art. 5(1)","M","M","M",{url:AL+"16sr0113/",note:"包裝只要品名型號＋製造商。原產國與主要參數放機身＋說明書。"});
r("ea-ex","eaeu","haz","EAC Ex","Ex 標誌＋Ex 標示＋證號＋序號","ex","TR CU 012/2011","Art. 7；標示項目","M","N","M",{on:ex,trig:"ATEX 版",ok:.5,url:AL+"11sr0825/",note:"俄文，不拆機就看得到。標示項目的條次還沒確認。"});

/* ───────── 烏克蘭 ───────── */
const UA="https://zakon.rada.gov.ua/laws/show/355-2017-%D0%BF/print";
r("ua-mark","ua","rf","UA TR","烏克蘭合格標誌（三叉戟）","ua","CMU Resolution 355 (2017)","第 59–61 項","M","M","N",{on:radio,trig:"有無線功能",q:"також наноситься на упаковку",url:UA,note:"機身與包裝都要。"});
r("ua-addr","ua","rf","UA TR","製造商／進口商名址","文字","CMU Resolution 355 (2017)","第 25 項起","M","N","N",{on:radio,trig:"有無線功能",url:UA,note:"機身放不下才可放包裝或隨附文件。"});

/* ───────── 印度 ───────── */
r("in-bis","in","safety","BIS CRS","BIS 標誌＋R 號碼","BIS","BIS Regulations 2018 Scheme-II","待對原文","?","?","N",{ok:.5,url:"https://lakshmisri.com/insights/articles/decoding-conformity-assessment-scheme-ii-of-bis-the-registration-scheme",note:"二手資料寫機身或包裝。請實驗室提供 Annexure 原文。"});
r("in-wpc","in","rf","WPC","ETA 號碼","文字","DoT OM 2019、2024","查無標示規定","?","?","?",{ok:0,on:radio,trig:"有無線功能",note:"只看到摘要，不能當成不用標的依據。"});
r("in-rohs","in","env","India RoHS","RoHS 符合聲明＋成分資訊","文字","E-Waste (Management) Rules 2022","有害物質章","N","N","M",{q:"in the product user documentation",url:"https://andamannicobar.gov.in/admin-pannel/pressupload/1780374771_The%20E-Waste(Management)%20Rules-2022.pdf",note:"規則編號待確認。同一法規沒有寫打叉垃圾桶。"});

/* ───────── 巴西 ───────── */
const BR="https://informacoes.anatel.gov.br/legislacao/atos-de-certificacao-de-produtos/2020/1451-ato-4088";
r("br-anatel","br","rf","ANATEL","ANATEL 核准號標示","ANATEL","Ato Anatel 4088/2020","5.5、5.6","M","V","N",{on:radio,trig:"有無線功能",url:BR,note:"空間不足要有證明，才改放說明書（必須）。用 e-label 或 QR 時，包裝必須再標一次。更新案公開諮詢中，現行版待確認。"});
r("br-mod","br","rf","ANATEL","內含已核准模組聲明","文字","Ato Anatel 4088/2020","9.1","A","N","A",{on:c=>radio(c)&&!c.f.hostid,trig:"整機不用核准、模組已核准",url:BR,txt:"Incorpora produto homologado pela Anatel sob número HHHHH-AA-FFFFF",note:"和上一列二選一，看整機要不要申請核准。"});
r("br-ex","br","haz","INMETRO Ex","INMETRO 防爆標章","INMETRO","Portaria Inmetro 115/2022","Art. 12；Anexo II","M","M","?",{ok:.5,on:ex,trig:"ATEX 版",rg:"br-ex",url:"https://www.legisweb.com.br/legislacao/?id=429252",note:"包裝規定出自既有認證的過渡條款，附件本文還沒讀。"});

/* ───────── IECEx ───────── */
r("ix-cert","iecex","haz","IECEx","IECEx 證書號碼＋Ex 標示","ex","IECEx 公開文件；IEC 60079-0 第 29 章","—","M","N","?",{ok:.5,on:ex,trig:"ATEX 版",rg:"iecex",q:"must carry on the marking plate the IECEx Certificate number",url:"https://iecex.com/dmsdocument/2654",note:"IEC 60079-0 還沒讀。"});

/* ───────── 包裝／運輸 ───────── */
const IATA="https://www.iata.org/contentassets/05e6d8742b0047259bf3a700bc9d42b9/lithium-battery-guidance-document.pdf";
r("pk-3481","pack","ship","鋰電池運輸","鋰電池標記 UN3481","lith","IATA 電池指引 2026；49 CFR 173.185(c)(3)","PI 967 Section II","N","M","N",{trig:"電池裝在機內，電池 ≤ 100 Wh",on:c=>!c.f.spare,q:"for consignments of two packages or less",url:IATA,note:"免貼：一批 ≤ 2 箱，且每箱 ≤ 2 顆電池都裝在機內。100×100 mm，箱子太小可用 100×70 mm。美國 49 CFR 的舊版標記只能用到 2026/12/31。"});
r("pk-3481b","pack","ship","鋰電池運輸","鋰電池標記 UN3481（另附備用電池）","lith","IATA PI 966；49 CFR 173.185(c)(3)","PI 966 Section II","N","M","N",{ok:.5,trig:"同箱附備用電池",on:F("spare"),url:IATA,note:"2 箱以下免貼的例外只適用裝在機內，所以這裡一律要貼。PI 966 本文還沒讀。"});
r("pk-3480","pack","ship","鋰電池運輸","單獨出電池：UN3480＋Cargo Aircraft Only","lith","49 CFR 173.185","(c)(1)(iii)、(c)(3)","N","M","N",{ok:.5,trig:"電池單獨出貨才適用",on:F("spare"),url:"https://www.ecfr.gov/current/title-49/section-173.185",note:"整機出貨不用。空運請照當年 IATA DGR。"});
r("pk-wh","pack","ship","鋰電池運輸","電池標 Wh","文字","49 CFR 173.185","(c)(1)(i)","M","N","N",{trig:"電池本體",q:"must be marked with the Watt-hour rating on the outside case",url:"https://www.ecfr.gov/current/title-49/section-173.185",note:"Label 指電池 label。"});
r("pk-it","pack","env","義大利包裝","包裝材質代碼：外箱、配件盒","pap20","D.Lgs. 152/2006","Art. 219(5)","N","M","N",{ok:.5,trig:"歐盟（銷往義大利）",on:c=>c.reg.eu,url:"https://www.brocardi.it/codice-dell-ambiente/parte-quarta/titolo-ii/art219.html",note:"歐盟層級（97/129/EC）是自願，義大利是強制。讀的是法規彙編網站。"});
r("pk-ldpe","pack","env","義大利包裝","包裝材質代碼：塑膠袋、緩衝材","ldpe4","D.Lgs. 152/2006","Art. 219(5)","N","M","N",{ok:.5,trig:"歐盟（銷往義大利）",on:c=>c.reg.eu,url:"https://www.brocardi.it/codice-dell-ambiente/parte-quarta/titolo-ii/art219.html",note:"標在袋子或緩衝材本身。"});
r("pk-tri","pack","env","法國 Triman","Triman＋分類說明（產品）","Triman","Code de l'environnement","L.541-9-3","A","A","A",{ok:.5,trig:"歐盟（銷往法國的家用產品）",on:c=>c.reg.eu&&c.f.consumer,url:"https://www.assemblee-nationale.fr/15/ta/tap0385.pdf",note:"說明書排最後。讀的是法案文本，現行法典待核對。純 B2B 是否適用待確認。"});
r("pk-tri2","pack","env","法國 Triman","Triman＋分類說明（包裝）","Triman","Décret 2021-835","條號待確認","N","M","N",{ok:.5,trig:"歐盟（銷往法國的家用包裝）",on:c=>c.reg.eu&&c.f.consumer,url:"https://aida.ineris.fr/reglementation/decret-ndeg-2021-835-290621-relatif-a-linformation-consommateurs-regle-tri-dechets"});
[["pk-frag","易碎","fragile"],["pk-up","向上","up"],["pk-dry","防潮","dry"],["pk-stack","堆疊層數","stack"]].forEach(x=>
 r(x[0],"pack","ship","搬運圖示",x[1],x[2],"ISO 780:2015","標準，非法規","N","V","N",{ok:.5,note:"依公司包裝規範或客戶要求。列自定義是我的判斷。"}));


/* ───────── 出貨版／認證版差異：[項目, 出貨版, 認證版, ATEX 版注意] ───────── */
window.MARK_DIFF = [
["操作溫度","照 product spec","照送審報告的測試條件","兩版都照證書 Ta，不可寫 product spec 的範圍"],
["儲存溫度","照 product spec","照送審資料","證書有寫才跟證書"],
["PD 充電章節","寫","不寫（No PD）","特殊條件若限用指定 adapter，出貨版也不能寫 PD 充電"],
["歐盟充電功率句（XX–YY W、USB PD）","有宣告 USB PD 就要寫","不寫","同上"],
["附／不附充電器圖示（包裝）","有宣告 USB PD 就要放","不放","同上"],
["USB-C／Thunderbolt 額定","照 product spec","照送測組態，例：5 V 0.5 A","危險場所內是否可用，照證書"],
["雷射等級","Scanner：Class 2；沒有光碟機就刪掉 Class 1","同出貨版","有 scanner 時，確認 Ex 標示是否涵蓋雷射（op is）"],
["C1D2 警語","C1D2 版才寫","C1D2 送審時要寫","ATEX＋C1D2 雙認證時兩套都寫"],
["選配與配件","照 product spec","只寫送測過的選配","只寫證書列出的電池與配件"],
["Coin cell 警語","有 coin cell 就寫","有 coin cell 就寫","同左"],
["出貨版宣稱超出送測範圍","是否要先告知 lab：待確認","—","不可超出證書"]
];
})();
