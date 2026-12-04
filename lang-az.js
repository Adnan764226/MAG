/* EN | AZ language switch for the Green Azerbaijan page.
   Add ONE line just above </body>:  <script src="lang-az.js"></script>
   Nothing else in the page changes. */
(function () {
  'use strict';
  var P = [
    ["Green Azerbaijan Initiative — Evidence-Based Ecological Transformation", "Yaşıl Azərbaycan Təşəbbüsü — Sübuta əsaslanan ekoloji transformasiya"],
    ["Green Azerbaijan", "Yaşıl Azərbaycan"], ["Ecological Initiative", "Ekoloji Təşəbbüs"],
    ["Overview", "Ümumi baxış"], ["Scientific Data", "Elmi məlumatlar"], ["Transformation", "Transformasiya"],
    ["Impact Simulator", "Təsir simulyatoru"], ["Solutions", "Həllər"], ["Regions", "Regionlar"], ["Take Action", "Fəaliyyətə qoşul"],
    ["Slide Mode", "Slayd rejimi"], ["Exit Slide Mode", "Slayd rejimindən çıx"], ["Send Gmail", "Gmail göndər"], ["Message via Gmail", "Gmail ilə yaz"],
    ["Toggle Full-Screen Slide Presentation Mode", "Tam ekran slayd təqdimat rejimini aç/bağla"], ["Toggle Menu", "Menyunu aç/bağla"],
    ["National Ecological Modernization & Reforestation Report", "Milli ekoloji modernləşmə və yenidən meşələndirmə hesabatı"],
    ["Making Azerbaijan", "Ölçülə bilən elmlə Azərbaycanı"], ["Greener", "daha yaşıl"], ["Through Measurable Science", "edirik"],
    ["From remediating Absheron's historic industrial zones to establishing Green Energy & Reforestation corridors across the Caucasus and Karabakh—explore the verified evidence shaping a resilient Azerbaijan.",
     "Abşeronun tarixi sənaye zonalarının təmizlənməsindən Qafqaz və Qarabağ boyunca Yaşıl Enerji və Yenidən Meşələndirmə dəhlizlərinin yaradılmasına qədər — dayanıqlı Azərbaycanı formalaşdıran təsdiqlənmiş sübutlarla tanış olun."],
    ["Join Planting Initiative", "Əkin təşəbbüsünə qoşul"], ["Explore Scientific Data", "Elmi məlumatlara bax"],
    ["M+", " mln+"], ["M t", " mln t"], ["Native Trees Planted", "Əkilmiş yerli ağaclar"], ["Canopy Growth Since 2010", "2010-cu ildən tac örtüyünün artımı"], ["Annual CO₂ Absorbed", "İllik udulan CO₂"],
    ["Lush mountain forests and valleys of Azerbaijan", "Azərbaycanın sıx dağ meşələri və vadiləri"],
    ["Greater Caucasus & Hirkan Biosphere", "Böyük Qafqaz və Hirkan biosferi"], ["UNESCO Protected", "UNESCO tərəfindən qorunur"],
    ["Relict temperate rainforests and reforestation zones preserving over 4,500 endemic plant species.", "4 500-dən çox endemik bitki növünü qoruyan relikt mülayim yağış meşələri və yenidən meşələndirmə zonaları."],
    ["Urban & Regional Parks", "Şəhər və regional parklar"], ["850+ Green Zones", "850+ yaşıl zona"],
    ["Empirical Monitoring", "Empirik monitorinq"], ["Scientific Evidence & Impact", "Elmi sübutlar və təsir"],
    ["Longitudinal telemetry from environmental monitoring stations across Baku, Ganja, Sumqayit, and agricultural basins demonstrates steady ecological recovery.", "Bakı, Gəncə, Sumqayıt və kənd təsərrüfatı hövzələrindəki ekoloji monitorinq stansiyalarının uzunmüddətli ölçmələri sabit ekoloji bərpanı göstərir."],
    ["Urban Air Quality (PM2.5)", "Şəhər hava keyfiyyəti (PM2.5)"], ["Annual mean particulate concentration (µg/m³)", "İllik orta hissəcik konsentrasiyası (µq/m³)"], ["-21% Since 2015", "2015-ci ildən -21%"],
    ["Expansion of windbreak shelterbelts along the Absheron Peninsula and electrification of Baku's public transit fleet have consistently reduced fine particulate pollution.", "Abşeron yarımadası boyunca küləkdən qoruyucu meşə zolaqlarının genişləndirilməsi və Bakının ictimai nəqliyyat parkının elektrikləşdirilməsi incə hissəcik çirklənməsini ardıcıl olaraq azaldıb."],
    ["Water Efficiency & Yield", "Suya qənaət və məhsuldarlıq"], ["Kura-Aras Basin Smart Irrigation Transition", "Kür-Araz hövzəsində ağıllı suvarmaya keçid"], ["-28% Water Loss", "-28% su itkisi"],
    ["Replacing open earthen canals with lined conduits and sensor-guided drip irrigation preserves Kura River inflows while boosting orchard productivity.", "Açıq torpaq kanalların örtülü kanallarla və sensorla idarə olunan damcı suvarma ilə əvəz edilməsi Kür çayının axınını qoruyur, bağların məhsuldarlığını artırır."],
    ["Verified National Carbon Sink", "Təsdiqlənmiş milli karbon uducu"], ["Carbon Sequestration & Biodiversity Recovery", "Karbonun tutulması və biomüxtəlifliyin bərpası"],
    ["Azerbaijan's newly established green belts, olive groves, and restored mountain forests sequester over", "Azərbaycanın yeni salınmış yaşıl qurşaqları, zeytun bağları və bərpa olunmuş dağ meşələri ildə"],
    ["2.3 million metric tons of CO₂ annually", "2,3 milyon metrik ton CO₂"],
    ["—equivalent to taking 500,000 passenger vehicles off the road each year.", " udur — bu, hər il 500 000 minik avtomobilinin yoldan çıxarılmasına bərabərdir."],
    ["Trees Planted", "Əkilmiş ağaclar"], ["4.2M+", "4,2 mln+"], ["Protected Territory", "Qorunan ərazi"], ["Green Parks", "Yaşıl parklar"], ["Solar & Wind Share", "Günəş və külək payı"], ["30% Target", "30% hədəf"],
    ["2030 Milestone", "2030 mərhələsi"], ["Progress toward Azerbaijan's 2030 National Forest & Green Belt Expansion Target", "Azərbaycanın 2030-cu il Milli Meşə və Yaşıl Qurşaq Genişləndirmə hədəfinə doğru irəliləyiş"],
    ["Visual Proof", "Vizual sübut"], ["Ecological Transformation", "Ekoloji transformasiya"],
    ["Drag the interactive slider below to compare remediated industrial land against newly established urban green corridors.", "Təmizlənmiş sənaye torpaqlarını yeni yaradılmış şəhər yaşıl dəhlizləri ilə müqayisə etmək üçün aşağıdakı interaktiv sürüşdürücünü çəkin."],
    ["Legacy industrial zone before ecological remediation", "Ekoloji təmizlənmədən əvvəl köhnə sənaye zonası"], ["Green urban park and tree-lined promenade after remediation", "Təmizlənmədən sonra yaşıl şəhər parkı və ağaclı gəzinti yolu"],
    ["Before: Industrial Soil", "Əvvəl: sənaye torpağı"], ["After: Urban Eco-Park", "Sonra: şəhər eko-parkı"], ["Before and after image comparison slider", "Əvvəl və sonra şəkil müqayisə sürüşdürücüsü"],
    ["Baku White City & Black City Remediation (2016–2026)", "Bakı Ağ Şəhər və Qara Şəhərin təmizlənməsi (2016–2026)"],
    ["Over 220 hectares of oil-contaminated industrial land detoxified and converted into pedestrian green boulevards.", "220 hektardan çox neftlə çirklənmiş sənaye torpağı zərərsizləşdirilib və piyada yaşıl bulvarlara çevrilib."],
    ["Drag or Use Arrow Keys", "Sürüşdürün və ya ox düymələrindən istifadə edin"],
    ["Urban green parks in Baku", "Bakıda şəhər yaşıl parkları"], ["Baku & Sumqayit", "Bakı və Sumqayıt"], ["Urban Green Corridors", "Şəhər yaşıl dəhlizləri"],
    ["Over 120 new community parks and coastal promenades engineered to reduce urban heat island temperatures by up to 2.8°C.", "Şəhər istilik adasının temperaturunu 2,8°C-yə qədər azaltmaq üçün layihələndirilmiş 120-dən çox yeni icma parkı və sahil gəzinti yolu."],
    ["87 Parks Completed", "87 park tamamlanıb"], ["Phase II Active", "II mərhələ davam edir"],
    ["Sustainable terraced agriculture", "Davamlı terraslı kənd təsərrüfatı"], ["Aran & Shirvan", "Aran və Şirvan"], ["Regenerative Agriculture", "Regenerativ kənd təsərrüfatı"],
    ["Precision drip irrigation, soil salinity reversal, and organic orchard cultivation across 45,000+ hectares of fertile plains.", "Münbit düzənliklərin 45 000+ hektarında dəqiq damcı suvarma, torpaq şorlaşmasının geri qaytarılması və üzvi bağçılıq."],
    ["62 Agro-Zones Active", "62 aqro-zona aktivdir"], ["+24% Soil Health", "+24% torpaq sağlamlığı"],
    ["Sunlight filtering through restored forest", "Bərpa olunmuş meşədən süzülən gün işığı"], ["Karabakh & Caucasus", "Qarabağ və Qafqaz"], ["Reforestation & Eco-Zones", "Yenidən meşələndirmə və eko-zonalar"],
    ["Large-scale replanting of drought-resilient Eldar pine, Caucasian oak, and oriental plane trees in degraded mountain watersheds.", "Deqradasiyaya uğramış dağ su hövzələrində quraqlığa davamlı Eldar şamı, Qafqaz palıdı və Şərq çinarının geniş miqyaslı yenidən əkilməsi."],
    ["34 Watersheds Restored", "34 su hövzəsi bərpa olunub"], ["92% Survival Rate", "92% yaşama dərəcəsi"],
    ["Interactive Ecological Simulator", "İnteraktiv ekoloji simulyator"], ["Calculate Your Green Impact", "Yaşıl təsirinizi hesablayın"],
    ["Adjust the sliders to simulate how community tree-planting campaigns and native shrub restoration translate into measurable climate benefits for Azerbaijan.", "İcma ağac əkini kampaniyalarının və yerli kol bitkilərinin bərpasının Azərbaycan üçün ölçülə bilən iqlim faydalarına necə çevrildiyini simulyasiya etmək üçün sürüşdürücüləri tənzimləyin."],
    ["Trees Planted (Eldar Pine / Oak / Olive)", "Əkilən ağaclar (Eldar şamı / palıd / zeytun)"], ["10 (Family)", "10 (ailə)"], ["1,000 (School)", "1 000 (məktəb)"], ["5,000 (Community Forest)", "5 000 (icma meşəsi)"],
    ["Growth Horizon", "Böyümə üfüqü"], ["Pledge This Goal via Gmail", "Bu hədəfi Gmail ilə öhdəlik götür"],
    ["Total CO₂ Sequestered", "Tutulan ümumi CO₂"], ["Based on 21.77 kg CO₂/tree/year", "Hər ağac üçün ildə 21,77 kq CO₂ əsasında"],
    ["Clean Oxygen Generated", "İstehsal olunan təmiz oksigen"], ["Supports ~1,000 people annually", "İldə ~1 000 nəfəri dəstəkləyir"],
    ["Car Emissions Offset", "Avtomobil emissiyasının kompensasiyası"], ["Equivalent annual vehicle footprint", "Ekvivalent illik nəqliyyat izi"],
    ["Canopy Area Restored", "Bərpa olunan tac sahəsi"], ["At optimal 1,000 trees/hectare density", "Optimal 1 000 ağac/hektar sıxlığında"],
    ["Science-Backed Methodology", "Elmi əsaslı metodologiya"], ["Proven Ecological Solutions", "Sübut olunmuş ekoloji həllər"],
    ["Four core engineering and botanical strategies driving high survival rates across Azerbaijan's diverse microclimates.", "Azərbaycanın müxtəlif mikroiqlimlərində yüksək yaşama dərəcəsini təmin edən dörd əsas mühəndislik və botanika strategiyası."],
    ["Endemic Species", "Endemik növlər"], ["Prioritizing Eldar pine (", "Eldar şamına ("],
    ["), olive, and pomegranate cultivars adapted to Caspian winds and arid summers.", "), zeytuna və Xəzər küləklərinə, quraq yaylara uyğunlaşmış nar sortlarına üstünlük verilir."],
    ["92% Sapling Survival", "92% tinglərin yaşaması"], ["IoT Drip Irrigation", "IoT damcı suvarma"],
    ["Soil-moisture telemetry and recycled greywater networks cut freshwater consumption by 40% across Absheron green belts.", "Torpaq nəmliyi telemetriyası və təkrar istifadə olunan çirkli su şəbəkələri Abşeron yaşıl qurşaqlarında şirin su istehlakını 40% azaldır."],
    ["1.2M m³ Saved/Yr", "İldə 1,2 mln m³ qənaət"], ["Circular Bio-Compost", "Dövrü bio-kompost"],
    ["Municipal organic waste is converted into nutrient-dense humus to enrich sandy coastal soils without synthetic fertilizers.", "Bələdiyyə üzvi tullantıları sintetik gübrə olmadan qumlu sahil torpaqlarını zənginləşdirmək üçün qida maddələri ilə zəngin humusa çevrilir."],
    ["15,000 t Waste Diverted", "15 000 t tullantı yönləndirilib"], ["Youth & Civic Action", "Gənclər və vətəndaş fəaliyyəti"],
    ["School eco-clubs, university researchers, and citizen stewards maintain local tree plots, tripling long-term retention.", "Məktəb eko-klubları, universitet tədqiqatçıları və vətəndaş könüllüləri yerli ağac sahələrinə qulluq edir və uzunmüddətli yaşamanı üç dəfə artırır."],
    ["85,000+ Volunteers", "85 000+ könüllü"],
    ["Field Documentation", "Sahə sənədləşdirməsi"], ["Regional Case Studies", "Regional nümunə təhlilləri"], ["Click any region card to inspect detailed environmental metrics.", "Ətraflı ekoloji göstəriciləri görmək üçün istənilən region kartına klikləyin."],
    ["Greater Caucasus alpine meadows and forests", "Böyük Qafqazın alp çəmənləri və meşələri"], ["Gabala & Ismayilli", "Qəbələ və İsmayıllı"], ["Greater Caucasus Preservation", "Böyük Qafqazın qorunması"],
    ["Protected alpine forest cover expanded by 25% since 2018.", "Qorunan alp meşə örtüyü 2018-ci ildən 25% genişlənib."],
    ["Tree-lined urban green corridor", "Ağaclarla əhatə olunmuş şəhər yaşıl dəhlizi"], ["Absheron Peninsula", "Abşeron yarımadası"], ["Baku Green Corridor", "Bakı yaşıl dəhlizi"],
    ["12 km of interconnected botanical parks and coastal windbreaks.", "12 km bir-biri ilə əlaqəli botanika parkları və sahil küləkqoruyucuları."],
    ["Misty subtropical forest canopy in Lankaran", "Lənkəranda dumanlı subtropik meşə tacı"], ["Lankaran & Astara", "Lənkəran və Astara"], ["Hirkan Biosphere & Agro-Forests", "Hirkan biosferi və aqro-meşələr"],
    ["350+ sustainable tea & citrus farms buffering ancient forests.", "Qədim meşələri qoruyan 350+ davamlı çay və sitrus təsərrüfatı."],
    ["Citizen Science Photo Archive", "Vətəndaş elmi foto arxivi"],
    ["Over 5,000 geotagged before-and-after observations contributed by students and residents help verify sapling survival across all 66 districts.", "Tələbələrin və sakinlərin təqdim etdiyi 5 000-dən çox geoetiketli əvvəl-sonra müşahidəsi bütün 66 rayonda tinglərin yaşamasını yoxlamağa kömək edir."],
    ["Contribute Field Photo", "Sahə fotosu təqdim et"],
    ["Gabala & Ismayilli • Greater Caucasus", "Qəbələ və İsmayıllı • Böyük Qafqaz"], ["Greater Caucasus Forest Preservation", "Böyük Qafqaz meşələrinin qorunması"],
    ["Buffer zones bordering Shahdag National Park have undergone intensive native reforestation and anti-erosion watershed restoration. Wildlife corridors now safely connect alpine meadows with broadleaf oak and beech forests.", "Şahdağ Milli Parkı ilə həmsərhəd bufer zonalarda intensiv yerli yenidən meşələndirmə və eroziyaya qarşı su hövzəsi bərpası aparılıb. Vəhşi təbiət dəhlizləri indi alp çəmənlərini enliyarpaqlı palıd və fısdıq meşələri ilə təhlükəsiz birləşdirir."],
    ["+25% Protected Cover", "+25% qorunan örtük"], ["Caucasian Oak & Beech", "Qafqaz palıdı və fısdıq"], ["Active Stewardship", "Aktiv qayğı"],
    ["Absheron Peninsula • Baku", "Abşeron yarımadası • Bakı"], ["Baku Green Corridor & Windbreaks", "Bakı yaşıl dəhlizi və küləkqoruyucuları"],
    ["Engineered to counter Caspian Khazri winds and summer heat islands, the 12 km Baku Green Corridor links Seaside Boulevard, White City parks, and newly remediated peripheral green belts irrigated with treated greywater.", "Xəzər Xəzri küləklərinə və yay istilik adalarına qarşı layihələndirilmiş 12 km-lik Bakı Yaşıl Dəhlizi Dənizkənarı Bulvarı, Ağ Şəhər parklarını və təmizlənmiş çirkli su ilə suvarılan yeni bərpa olunmuş kənar yaşıl qurşaqları birləşdirir."],
    ["12 km Green Belt", "12 km yaşıl qurşaq"], ["Eldar Pine & Olive", "Eldar şamı və zeytun"],
    ["Lankaran & Astara • Southern Zone", "Lənkəran və Astara • Cənub zonası"], ["Hirkan Biosphere & Sustainable Agro-Forests", "Hirkan biosferi və davamlı aqro-meşələr"],
    ["Surrounding the UNESCO-listed Hirkan Forests, over 350 local farms have transitioned to organic shade-grown tea, citrus, and subtropical agro-forestry—protecting ancient Tertiary-era relict flora while boosting rural incomes.", "UNESCO siyahısındakı Hirkan meşələrini əhatə edən 350-dən çox yerli təsərrüfat kölgədə becərilən üzvi çaya, sitrusa və subtropik aqro-meşəçiliyə keçib — bu, Tersiyer dövrünün qədim relikt florasını qoruyur və kənd gəlirlərini artırır."],
    ["350+ Eco-Farms", "350+ eko-təsərrüfat"], ["Ironwood & Chestnut", "Dəmirağac və şabalıd"], ["UNESCO Buffer Zone", "UNESCO bufer zonası"],
    ["Region showcase", "Region təqdimatı"], ["Key Metric", "Əsas göstərici"], ["Primary Flora", "Əsas flora"], ["Status", "Status"], ["Close", "Bağla"], ["Volunteer in This Region", "Bu regionda könüllü ol"],
    ["Direct Participation", "Birbaşa iştirak"], ["Take Action Now", "İndi fəaliyyətə qoşulun"],
    ["Every initiative below is directly connected to our coordination desk (", "Aşağıdakı hər təşəbbüs birbaşa koordinasiya masamızla ("],
    ["). Choose how you want to contribute today.", "). Bu gün necə töhfə vermək istədiyinizi seçin."],
    ["Plant a Tree", "Ağac əkin"], ["Register yourself, your school, or your organization for upcoming weekend planting drives in Baku, Ganja, Gabala, and Lankaran.", "Özünüzü, məktəbinizi və ya təşkilatınızı Bakı, Gəncə, Qəbələ və Lənkəranda keçiriləcək həftə sonu əkin aksiyalarına qeydiyyatdan keçirin."],
    ["Join Planting Event", "Əkin tədbirinə qoşul"], ["Educate & Present", "Maarifləndirin və təqdim edin"],
    ["Download our verified Ecological Fact Sheet immediately for classroom presentations, or request workshop materials via Gmail.", "Sinif təqdimatları üçün təsdiqlənmiş Ekoloji Məlumat Vərəqəmizi dərhal yükləyin və ya seminar materiallarını Gmail ilə sorğulayın."],
    ["Download Fact Sheet", "Məlumat vərəqəsini yüklə"], ["Request School Kit via Gmail", "Məktəb dəstini Gmail ilə sorğula"],
    ["Document Progress", "İrəliləyişi sənədləşdirin"], ["Submit local environmental observations, tree-planting photos, or areas needing greening directly to our review team.", "Yerli ekoloji müşahidələri, ağac əkini fotoşəkillərini və ya yaşıllaşdırma tələb edən əraziləri birbaşa nəzərdən keçirmə komandamıza göndərin."],
    ["Submit Photos via Gmail", "Şəkilləri Gmail ilə göndər"],
    ["Stay Informed & Connect Directly", "Məlumatlı qalın və birbaşa əlaqə saxlayın"],
    ["Subscribe for monthly ecological briefings or send a direct inquiry to", "Aylıq ekoloji icmallara abunə olun və ya birbaşa sorğu göndərin:"],
    ["Instant Gmail Dispatch", "Dərhal Gmail göndərişi"], ["Enter your email address (e.g., name@gmail.com)", "E-poçt ünvanınızı daxil edin (məs., ad@gmail.com)"], ["Subscribe via Gmail", "Gmail ilə abunə ol"],
    ["Evidence-based environmental action, urban greening, and scientific conservation across the Republic of Azerbaijan.", "Azərbaycan Respublikası üzrə sübuta əsaslanan ekoloji fəaliyyət, şəhər yaşıllaşdırılması və elmi mühafizə."],
    ["Copy Address", "Ünvanı kopyala"],
    ["© 2026 Green Azerbaijan Initiative. Reference Datasets: Ministry of Ecology & Natural Resources, UNEP, World Bank. |", "© 2026 Yaşıl Azərbaycan Təşəbbüsü. İstinad məlumat bazaları: Ekologiya və Təbii Sərvətlər Nazirliyi, UNEP, Dünya Bankı. |"],
    ["Presented by", "Təqdim edir:"], ["• Evidence matters.", "• Sübut önəmlidir."],
    ["Connect with Green Azerbaijan", "Yaşıl Azərbaycanla əlaqə saxlayın"], ["Recipient: adnankhalidov25@gmail.com", "Alıcı: adnankhalidov25@gmail.com"],
    ["Your Full Name *", "Tam adınız *"], ["e.g., Leyla Mammadova", "məs., Leyla Məmmədova"], ["Region / City *", "Region / şəhər *"],
    ["Baku (Absheron)", "Bakı (Abşeron)"], ["Ganja", "Gəncə"], ["Sumqayit", "Sumqayıt"], ["Gabala", "Qəbələ"], ["Lankaran", "Lənkəran"], ["Shusha / Karabakh", "Şuşa / Qarabağ"], ["Sheki", "Şəki"], ["Other Region", "Digər region"],
    ["Participants Count", "İştirakçı sayı"], ["Preferred Weekend", "Uyğun həftə sonu"], ["Attach Field Photo Preview (Optional)", "Sahə fotosunun önbaxışını əlavə edin (könüllü)"],
    ["Note: Your photo metadata will be formatted into the email; remember to attach the image file directly inside the Gmail window.", "Qeyd: Fotonun məlumatları e-poçta əlavə olunacaq; şəkil faylını birbaşa Gmail pəncərəsində əlavə etməyi unutmayın."],
    ["Selected evidence preview", "Seçilmiş sübutun önbaxışı"], ["Subject", "Mövzu"], ["Message / Details *", "Mesaj / təfərrüatlar *"],
    ["Open & Send in Gmail", "Gmail-də aç və göndər"], ["Mail App", "Poçt tətbiqi"],
    ["Join a Tree-Planting Event", "Ağac əkini tədbirinə qoşulun"], ["Submit Ecological Photo Evidence", "Ekoloji foto sübut göndərin"],
    ["Request Educational Presentation Kit", "Təhsil təqdimat dəstini sorğulayın"], ["Send Gmail to Green Azerbaijan", "Yaşıl Azərbaycana Gmail göndərin"],
    ["Slide Presentation Mode enabled (full-height sections).", "Slayd təqdimat rejimi aktivdir (tam hündürlüklü bölmələr)."], ["Standard scroll layout restored.", "Standart sürüşmə görünüşü bərpa olundu."],
    ["Downloaded Green_Azerbaijan_Evidence_Brief_2026.txt!", "Yükləndi: Green_Azerbaijan_Evidence_Brief_2026.txt!"], ["Opening Gmail to confirm subscription...", "Abunəliyi təsdiqləmək üçün Gmail açılır..."]
  ];
  var V = [
    ["Volunteer Registration: Green Azerbaijan Tree Planting", "Könüllü qeydiyyatı: Yaşıl Azərbaycan ağac əkini"],
    ["Hello Green Azerbaijan Team,\n\nI would like to participate in an upcoming tree-planting event. Please let me know the schedule, meeting location, and how we can prepare.", "Salam, Yaşıl Azərbaycan komandası,\n\nGələcək ağac əkini tədbirində iştirak etmək istərdim. Zəhmət olmasa cədvəl, görüş yeri və necə hazırlaşa biləcəyimiz barədə məlumat verin."],
    ["Photo Evidence Submission — Green Azerbaijan Archive", "Foto sübut göndərişi — Yaşıl Azərbaycan arxivi"],
    ["Hello Green Azerbaijan Team,\n\nI am submitting environmental photo evidence from my area (I will attach the image file directly to this Gmail message).\n\nLocation / Landmark:\nObservation Date:\nNotes:", "Salam, Yaşıl Azərbaycan komandası,\n\nÖz ərazimdən ekoloji foto sübut göndərirəm (şəkil faylını birbaşa bu Gmail məktubuna əlavə edəcəyəm).\n\nYer / əlamətdar nöqtə:\nMüşahidə tarixi:\nQeydlər:"],
    ["Request for Green Azerbaijan Educational & School Kit", "Yaşıl Azərbaycan təhsil və məktəb dəstinin sorğusu"],
    ["Hello Green Azerbaijan Team,\n\nI would like to request the full educational presentation slides and workshop guide to share environmental data with students and my community.", "Salam, Yaşıl Azərbaycan komandası,\n\nEkoloji məlumatları şagirdlərlə və icmamla bölüşmək üçün tam təhsil təqdimat slaydlarını və seminar bələdçisini sorğulamaq istərdim."],
    ["Inquiry — Green Azerbaijan Initiative", "Sorğu — Yaşıl Azərbaycan Təşəbbüsü"],
    ["Hello Green Azerbaijan Team,\n\nI would like to connect regarding your ecological initiatives in Azerbaijan.", "Salam, Yaşıl Azərbaycan komandası,\n\nAzərbaycandakı ekoloji təşəbbüsləriniz barədə əlaqə saxlamaq istərdim."],
    ["Newsletter Subscription: Green Azerbaijan Monthly Updates", "Bülletenə abunə: Yaşıl Azərbaycan aylıq yenilikləri"]
  ];
  var nz = function (s) { return String(s).replace(/[\u2018\u2019]/g, "'").replace(/\u03bc/g, '\u00b5').replace(/\s+/g, ' ').trim(); };
  var D = new Map(); P.forEach(function (p) { D.set(nz(p[0]), p[1]); });
  var VM = new Map(), REV = new Map(); V.forEach(function (p) { VM.set(p[0], p[1]); REV.set(p[1], p[0]); });
  var R = [
    [/^([\d.,]+) Trees$/, function (m) { return m[1] + ' ağac'; }],
    [/^(\d+) Years?$/, function (m) { return m[1] + ' il'; }],
    [/^([\d.,]+) kg$/, function (m) { return m[1] + ' kq'; }],
    [/^([\d.,]+) Cars(?:\/yr)?$/, function (m) { return m[1] + ' avtomobil/il'; }],
    [/^Gmail compose opened for (.+)!$/, function (m) { return 'Gmail yazı pəncərəsi açıldı: ' + m[1] + '!'; }],
    [/^Opening default mail client for (.+)\.\.\.$/, function (m) { return 'Standart poçt tətbiqi açılır: ' + m[1] + '...'; }],
    [/^Copied (.+) to clipboard!$/, function (m) { return 'Buferə kopyalandı: ' + m[1] + '!'; }],
    [/^Gmail compose window launched to register (.+) with (.+)\.$/, function (m) { return 'Gmail pəncərəsi açıldı: ' + m[1] + ' ünvanını ' + m[2] + ' ilə qeydiyyatdan keçirmək üçün.'; }]
  ];
  function tr(s) { var k = nz(s); if (D.has(k)) return D.get(k); for (var i = 0; i < R.length; i++) { var m = k.match(R[i][0]); if (m) return R[i][1](m); } return null; }
  function t2(s) { var t = tr(s); return t == null ? s : t; }
  function trv(v) {
    if (VM.has(v)) return VM.get(v); var m;
    if ((m = v.match(/^Tree Planting Pledge: (\d+) Native Trees \((.*) CO₂ Impact\)$/))) return 'Ağac əkmə öhdəliyi: ' + m[1] + ' yerli ağac (' + t2(m[2]) + ' CO₂ təsiri)';
    if ((m = v.match(/^Hello Green Azerbaijan Team,\n\nI would like to pledge support for planting (\d+) native trees across Azerbaijan \(projected (\d+)-year sequestration of (.*)\)\. Please share upcoming planting event locations and volunteer details\.$/)))
      return 'Salam, Yaşıl Azərbaycan komandası,\n\nAzərbaycan üzrə ' + m[1] + ' yerli ağac əkilməsinə dəstək öhdəliyi götürmək istəyirəm (' + m[2] + ' illik proqnozlaşdırılan karbon tutumu: ' + t2(m[3]) + '). Zəhmət olmasa gələcək əkin tədbirlərinin yerlərini və könüllü məlumatlarını paylaşın.';
    if ((m = v.match(/^Regional Volunteer Inquiry: (.*)$/))) return 'Regional könüllü sorğusu: ' + t2(m[1]);
    if ((m = v.match(/^Hello Green Azerbaijan Initiative,\n\nI reviewed the case study for "(.*)" \((.*)\) and would like to get involved in upcoming conservation or planting activities in this region\.$/)))
      return 'Salam, Yaşıl Azərbaycan Təşəbbüsü,\n\n"' + t2(m[1]) + '" (' + t2(m[2]) + ') nümunə təhlili ilə tanış oldum və bu regionda gələcək mühafizə və ya əkin fəaliyyətlərində iştirak etmək istərdim.';
    if ((m = v.match(/^Hello Green Azerbaijan Team,\n\nPlease subscribe my email address \((.*)\) to monthly ecological progress updates, scientific evidence reports, and volunteer planting announcements\.\n\nThank you!$/)))
      return 'Salam, Yaşıl Azərbaycan komandası,\n\nZəhmət olmasa ' + m[1] + ' e-poçt ünvanımı aylıq ekoloji irəliləyiş yeniliklərinə, elmi sübut hesabatlarına və könüllü əkin elanlarına abunə edin.\n\nTəşəkkürlər!';
    return null;
  }
  function azBody(b) {
    var rep = [['--- Participant Details ---', '--- İştirakçı məlumatları ---'], ['\nName: ', '\nAd: '], ['\nRegion/City: ', '\nRegion/şəhər: '], ['\nParticipants: ', '\nİştirakçı sayı: '], ['\nPreferred Date: ', '\nUyğun tarix: '], ['\nReferenced Photo File: ', '\nFoto faylı: '], ['Flexible weekend', 'Çevik həftə sonu'], ['To be attached in Gmail', 'Gmail-də əlavə ediləcək'], ['Sent via Green Azerbaijan Initiative Web Portal', 'Yaşıl Azərbaycan Təşəbbüsü veb portalı vasitəsilə göndərilib']];
    rep.forEach(function (r) { b = b.split(r[0]).join(r[1]); }); return b;
  }
  var lang = (navigator.language || '').toLowerCase().indexOf('az') === 0 ? 'az' : 'en';
  try { var s = localStorage.getItem('ga-lang'); if (s === 'az' || s === 'en') lang = s; var q = new URLSearchParams(location.search).get('lang'); if (q === 'az' || q === 'en') lang = q; } catch (e) {}
  var AT = ['placeholder', 'title', 'alt', 'aria-label'], mo;
  function node(n) {
    if (!/[A-Za-z]/.test(n.data)) return;
    var o = n.__ga;
    if (!o || (n.data !== o.en && n.data !== o.az)) o = n.__ga = { en: n.data, az: null };
    if (lang === 'az') {
      var t = tr(o.en);
      if (t != null) { var a = o.en.match(/^\s*/)[0], z = o.en.match(/\s*$/)[0]; o.az = a + t + z; if (n.data !== o.az) n.data = o.az; }
    } else if (n.data !== o.en) n.data = o.en;
  }
  function attrs(el) {
    if (!el.hasAttribute) return;
    AT.forEach(function (a) {
      if (!el.hasAttribute(a)) return; var key = '__ga_' + a, cur = el.getAttribute(a), o = el[key];
      if (!o || (cur !== o.en && cur !== o.az)) o = el[key] = { en: cur, az: null };
      if (lang === 'az') { var t = tr(o.en); if (t != null) { o.az = t; if (cur !== t) el.setAttribute(a, t); } } else if (cur !== o.en) el.setAttribute(a, o.en);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { node(root); return; }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode && n.parentNode.nodeName; return (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n;
    while ((n = w.nextNode())) node(n);
    attrs(root); root.querySelectorAll('[placeholder],[title],[alt],[aria-label]').forEach(attrs);
  }
  function observe() { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  mo = new MutationObserver(function (recs) {
    mo.disconnect();
    recs.forEach(function (r) { if (r.type === 'characterData') node(r.target); else r.addedNodes.forEach(function (a) { if (a.nodeType === 3 || a.nodeType === 1) walk(a); }); });
    observe();
  });
  var CH = [['airQualityChart', ['Bakı metrosu PM2.5 (µq/m³)', 'Sumqayıt eko-zonası PM2.5 (µq/m³)']], ['waterChart', ['Su istifadəsi indeksi (baza = 100)', 'Kənd təsərrüfatı məhsuldarlıq indeksi']]];
  function charts() {
    if (!window.Chart || !Chart.getChart) return;
    CH.forEach(function (c) { var ch = Chart.getChart(c[0]); if (!ch) return; ch.data.datasets.forEach(function (d, i) { if (d.__en === undefined) d.__en = d.label; d.label = lang === 'az' ? c[1][i] : d.__en; }); ch.update('none'); });
  }
  function values() {
    ['form-subject', 'form-message'].forEach(function (id) {
      var el = document.getElementById(id); if (!el) return; var v = el.value;
      if (lang === 'az') { var t = trv(v); if (t != null) el.value = t; } else if (REV.has(v)) el.value = REV.get(v);
    });
  }
  function apply() {
    mo.disconnect(); document.documentElement.lang = lang; document.title = lang === 'az' ? (D.get(nz('Green Azerbaijan Initiative — Evidence-Based Ecological Transformation'))) : (document.title.__en || document.title);
    walk(document.body); charts(); values(); observe();
    document.querySelectorAll('.ga-sw button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang); });
  }
  var enTitle = document.title;
  function setLang(l) { lang = l; try { localStorage.setItem('ga-lang', l); } catch (e) {} apply(); if (lang === 'en') document.title = enTitle; }
  function makeSwitch(cls) {
    var d = document.createElement('div'); d.className = 'ga-sw ' + cls; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language');
    d.innerHTML = '<button type="button" data-l="en">EN</button><button type="button" data-l="az">AZ</button>';
    d.querySelectorAll('button').forEach(function (b) { b.onclick = function () { setLang(b.getAttribute('data-l')); }; }); return d;
  }
  function init() {
    var st = document.createElement('style');
    st.textContent = '.ga-sw{display:inline-flex;border:1px solid #BCE0CE;border-radius:12px;overflow:hidden;background:#F2F8F5;font:600 12px Inter,system-ui,sans-serif}.ga-sw button{padding:8px 12px;border:0;background:transparent;color:#15442B;cursor:pointer}.ga-sw button[aria-pressed=true]{background:#237045;color:#fff}.ga-sw.m{margin-right:6px}@media(min-width:640px){.ga-sw.m{display:none}}.ga-sw.fl{position:fixed;top:78px;right:12px;z-index:65;box-shadow:0 4px 14px rgba(0,0,0,.18)}';
    document.head.appendChild(st);
    var pt = document.getElementById('presentation-toggle'), mb = document.getElementById('mobile-menu-btn');
    if (pt && pt.parentNode) { pt.parentNode.insertBefore(makeSwitch('d'), pt); if (mb) mb.parentNode.insertBefore(makeSwitch('m'), mb); }
    else document.body.appendChild(makeSwitch('fl'));
    var ow = window.openActionModal; if (typeof ow === 'function') window.openActionModal = function () { var r = ow.apply(this, arguments); if (lang === 'az') values(); return r; };
    var bf = window.buildFormattedEmail; if (typeof bf === 'function') window.buildFormattedEmail = function () { var r = bf.apply(this, arguments); if (lang === 'az') { r.subject = trv(r.subject) || r.subject; r.body = azBody(r.body); } return r; };
    var og = window.openGmailCompose; if (typeof og === 'function') window.openGmailCompose = function (s, b) { if (lang === 'az') { s = trv(s) || s; b = azBody(trv(b) || b); } return og.call(this, s, b); };
    var dl = window.downloadEvidenceReport; if (typeof dl === 'function') window.downloadEvidenceReport = function () {
      if (lang !== 'az') return dl.apply(this, arguments);
      var E = window.TARGET_EMAIL || 'adnankhalidov25@gmail.com';
      var txt = '====================================================================\nYAŞIL AZƏRBAYCAN TƏŞƏBBÜSÜ — ELMİ SÜBUT VƏ İRƏLİLƏYİŞ İCMALI\n====================================================================\nKoordinasiya masası: ' + E + '\nTarix: 2026 Milli Ekoloji İcmal\n\n1. XÜLASƏ\nAzərbaycan şəhər yaşıllaşdırılması, sənaye torpaqlarının təmizlənməsi, ağıllı kənd təsərrüfatı suvarması və Böyük Qafqaz, Abşeron, Aran və Qarabağ üzrə yerli yenidən meşələndirmə vasitəsilə ekoloji modernləşməni sürətləndirir.\n\n2. ƏSAS GÖSTƏRİCİLƏR\n- Əkilmiş yerli ağaclar (2020-2026): 4 200 000+\n- 2010-cu ildən meşə və tac örtüyünün artımı: +12,5%\n- İllik karbon tutumu: ildə 2,3 milyon ton CO2\n- Yaradılmış şəhər və regional yaşıl zonalar: 850+\n- Bakı metrosunda PM2.5 hava keyfiyyətinin yaxşılaşması: 2015-ci ildən -21%\n- Kənd təsərrüfatında su itkisinin azalması: -28% (damcı və örtülü suvarma)\n\n3. SÜBUT OLUNMUŞ BOTANİKA VƏ MÜHƏNDİSLİK HƏLLƏRİ\n- Endemik növlərin seçimi: Eldar şamı, Qafqaz palıdı, zeytun və nar — 92% ting yaşama dərəcəsi.\n- Çirkli su və IoT damcı suvarma: ildə 1,2 mln m3 şirin su qənaəti.\n- Şəhər torpaqlarının təmizlənməsi: Bakıda 220+ hektar köhnə sənaye torpağı ictimai yaşıl dəhlizlərə çevrilib.\n\n4. QOŞULUN\nHəftə sonu əkin aksiyalarına qoşulmaq, geoetiketli sahə fotoları göndərmək və ya məktəb təqdimatı təşkil etmək üçün bizə yazın: ' + E + '\n====================================================================';
      var u = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a');
      a.href = u; a.download = 'Yasil_Azerbaycan_Elmi_Icmal_2026.txt'; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(u);
      if (typeof window.showToast === 'function') window.showToast('Yükləndi: Yasil_Azerbaycan_Elmi_Icmal_2026.txt!');
    };
    apply();
    window.addEventListener('load', function () { charts(); });
    window.langMissing = function () { var out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var p = n.parentNode.nodeName; if (p === 'SCRIPT' || p === 'STYLE' || !/[A-Za-z]/.test(n.data) || (n.parentNode.closest && n.parentNode.closest('.ga-sw'))) continue; var o = n.__ga; if (lang === 'az' && (!o || o.az == null) && tr(n.data) == null) out.push(nz(n.data)); } return out; };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
