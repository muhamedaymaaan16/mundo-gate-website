/* ===== 2. DATA: each entry is [value saved in the sheet / English label, Arabic label] ===== */
MG.countries = [["Spain","إسبانيا"],["France","فرنسا"],["Germany","ألمانيا"],["Hungary","المجر"],["Sweden","السويد"],["Netherlands","هولندا"],["Greece","اليونان"],["Austria","النمسا"],["Switzerland","سويسرا"],["Portugal","البرتغال"],["Poland","بولندا"],["Belgium","بلجيكا"],["Other Schengen","دولة شنجن تانية"]];
MG.featured = ""; // optional: a country name here gets a small "featured" label

/* Soft skylines behind the landmarks (200x80), shared between the country cards */
MG.sky = {
  alps: '<path class="k" d="M0 80V58l22-24 16 14 30-38 26 30 18-18 30 34 24-22 34 30v16z"/><path class="k2" d="M0 80V68l30-14 28 12 34-20 30 20 36-14 42 16v12z"/>',
  town: '<path class="k" d="M0 80V44h14V32l8-12 8 12v12h16V36h18v12h12V26h4V10h2v16h4v22h14V38l12-10 12 10v14h16V34h16v14h14V40h16v40z"/><path class="k2" d="M0 80V62h22V54h20v10h30v-8h22v10h28v-8h26v8h52v12z"/>',
  hills: '<path class="k" d="M0 80V46q26-26 58-8 22-26 56-4 30-18 86 14v32z"/><path class="k2" d="M0 80V64q40-18 84-4 44-16 116 4v16z"/>',
  domes: '<path class="k" d="M0 80V48h18a13 13 0 0 1 26 0h12V30h3V16h2v14h3v18h14a18 18 0 0 1 36 0h16V34l6-14 6 14v14h22a11 11 0 0 1 22 0h12v32z"/><path class="k2" d="M0 80V64h40v-6h34v8h42v-8h36v8h48v14z"/>'
};

/* Card art. s = skyline from MG.sky, f = flag (30x20), a = landmark sketch (120x80) */
MG.art = {
  "Spain": { s:"domes", f:'<path fill="#C8102E" d="M0 0h30v20H0z"/><path fill="#FFC400" d="M0 5h30v10H0z"/>',
    a:'<path class="a" d="M8 80V52h20V80zM98 80V56h22v24z"/><path class="b" d="M34 80V40l6-28 6 28v40zM50 80V30l6-28 6 28v50zM66 80V30l6-28 6 28v50zM82 80V40l6-28 6 28v40z"/><path class="c" d="M30 80V58h68v22z"/><path class="w" d="M57 80V68a7 7 0 0 1 14 0v12zM38 80V70a4 4 0 0 1 8 0v10zM82 80V70a4 4 0 0 1 8 0v10zM39 42h2v8h-2zM55 34h2v12h-2zM71 34h2v12h-2zM87 42h2v8h-2z"/><path class="o" d="M56 0l3 5h-6zM72 0l3 5h-6z"/>' },
  "France": { s:"town", f:'<path fill="#002654" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#CE1126" d="M20 0h10v20H20z"/>',
    a:'<path class="a" d="M0 80V62h18v-6h16v24zM88 80V58h14v6h18v16z"/><path class="b" d="M61 4h2l3 30 7 22 13 24H73q-3-13-11-13T51 80H38l13-24 7-22z"/><path class="w" d="M55 40h14v3H55zM49 57h26v3H49z"/><path class="o" d="M61 0h2v8h-2z"/>' },
  "Germany": { s:"town", f:'<path d="M0 0h30v7H0z"/><path fill="#DD0000" d="M0 6.700h30v7H0z"/><path fill="#FFCE00" d="M0 13.300h30V20H0z"/>',
    a:'<path class="a" d="M0 80V48h16v32zM106 80V44h14v36z"/><path class="b" d="M18 80V36h86v44H94V48h-8v32h-8V48h-9v32H53V48h-9v32h-8V48h-8v32z"/><path class="c" d="M14 30h94v8H14zM36 20h50v10H36z"/><path class="o" d="M50 20v-7h6l3-7 4 7h9v7z"/>' },
  "Hungary": { s:"domes", f:'<path fill="#CE2939" d="M0 0h30v7H0z"/><path fill="#fff" d="M0 6.700h30v7H0z"/><path fill="#477050" d="M0 13.300h30V20H0z"/>',
    a:'<path class="c" d="M4 80V52h112v28z"/><path class="b" d="M44 52V38a16 16 0 0 1 32 0v14zM58 22h4V6h-4zM14 52l4-24 4 24zM98 52l4-24 4 24zM30 52l3-16 3 16zM84 52l3-16 3 16z"/><path class="w" d="M10 60h4v12h-4zM20 60h4v12h-4zM30 60h4v12h-4zM40 60h4v12h-4zM76 60h4v12h-4zM86 60h4v12h-4zM96 60h4v12h-4zM106 60h4v12h-4zM54 80V66a6 6 0 0 1 12 0v14zM52 40h3v10h-3zM58.500 40h3v10h-3zM65 40h3v10h-3z"/><path class="o" d="M60 0l3 8h-6z"/>' },
  "Sweden": { s:"town", f:'<path fill="#006AA7" d="M0 0h30v20H0z"/><path fill="#FECC00" d="M9 0h4v8h17v4H13v8H9v-8H0V8h9z"/>',
    a:'<path class="a" d="M0 72h120v8H0z"/><path class="c" d="M8 72V48h66v24z"/><path class="b" d="M74 72V22h22v50zM6 48l8-8h54l8 8z"/><path class="c" d="M77 24v-6h16v6z"/><path class="w" d="M14 72V60a4 4 0 0 1 8 0v12zM27 72V60a4 4 0 0 1 8 0v12zM40 72V60a4 4 0 0 1 8 0v12zM53 72V60a4 4 0 0 1 8 0v12zM80 30h3v8h-3zM87 30h3v8h-3zM80 46h3v8h-3zM87 46h3v8h-3z"/><path class="o" d="M77 18 84 0h2l7 18z"/>' },
  "Netherlands": { s:"town", f:'<path fill="#AE1C28" d="M0 0h30v7H0z"/><path fill="#fff" d="M0 6.700h30v7H0z"/><path fill="#21468B" d="M0 13.300h30V20H0z"/>',
    a:'<path class="o" d="M4 76V34h4v-6h4v-6h8v6h4v6h4v42z"/><path class="c" d="M30 76V30q12 0 12-14 0 14 12 14v46z"/><path class="o" d="M56 76V36l12-14 12 14v40z"/><path class="b" d="M82 76V28h5v-6h4v-6h8v6h4v6h5v48z"/><path class="w" d="M9 40h5v9H9zM18 40h5v9h-5zM9 56h5v9H9zM18 56h5v9h-5zM35 38h5v9h-5zM44 38h5v9h-5zM35 56h5v9h-5zM44 56h5v9h-5zM61 42h5v9h-5zM70 42h5v9h-5zM61 58h5v9h-5zM70 58h5v9h-5zM88 36h5v9h-5zM97 36h5v9h-5zM88 54h5v9h-5zM97 54h5v9h-5z"/><path class="a" d="M0 76h120v4H0z"/>' },
  "Greece": { s:"hills", f:'<path fill="#0D5EAF" d="M0 0h30v20H0z"/><path fill="#fff" d="M11 2.200h19v2.200H11zM11 6.700h19v2.200H11zM0 11.100h30v2.200H0zM0 15.600h30v2.200H0zM4.400 0h2.200v11.100H4.400zM0 4.400h11.100v2.200H0z"/>',
    a:'<path class="a" d="M0 50q30-18 60-6t60-8v44H0z"/><path class="w s" d="M10 80V54h30v26zM44 80V44h34v36zM82 80V58h32v22z"/><path class="b" d="M46 44a15 15 0 0 1 30 0zM13 54a12 12 0 0 1 24 0z"/><path class="c" d="M88 58a10 10 0 0 1 20 0z"/><path class="o" d="M60 20h2v10h-2zM57 23h8v2h-8z"/><path class="b" d="M56 80V66a5 5 0 0 1 10 0v14zM22 80V70a4 4 0 0 1 8 0v10zM94 80V72a4 4 0 0 1 8 0v8z"/>' },
  "Austria": { s:"alps", f:'<path fill="#EF3340" d="M0 0h30v20H0z"/><path fill="#fff" d="M0 6.700h30v6.600H0z"/>',
    a:'<path class="a" d="M0 80l26-40 18 22 28-46 48 64z"/><path class="w" d="M72 16l-9 15 6-2 4 5 5-5 6 2z"/><path class="c" d="M30 80V56h40v24z"/><path class="b" d="M26 58l8-14h32l8 14zM72 80V34h14v46z"/><path class="o" d="M69 34 78 4h2l9 30zM33 42h34v3H33z"/><path class="c" d="M70 34h18v4H70z"/><path class="w" d="M76 46h6v8h-6zM36 64h5v9h-5zM47 64h5v9h-5zM58 64h5v9h-5z"/>' },
  "Switzerland": { s:"alps", f:'<path fill="#DA291C" d="M0 0h30v20H0z"/><path fill="#fff" d="M13 4h4v4h4v4h-4v4h-4v-4H9V8h4z"/>',
    a:'<path class="a" d="M0 80l22-30 16 14 20-20 62 36z"/><path class="b" d="M30 80 62 26l8-20 12 26 34 48z"/><path class="c" d="M70 6l12 26 34 48H78l-8-30z"/><path class="w s" d="M70 6l12 26-7-4-4 10-5-9-6 1 2-4z"/><path class="o" d="M9 80V66L22 55l13 11v14z"/><path class="n" d="M5 67 22 52l17 15-2 3-15-13L7 70z"/><path class="w" d="M13 70h6v5h-6zM24 80v-9h6v9z"/>' },
  "Portugal": { s:"hills", f:'<path fill="#DA291C" d="M0 0h30v20H0z"/><path fill="#046A38" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="4" fill="#FFE900"/><circle cx="12" cy="10" r="2.200" fill="#DA291C"/>',
    a:'<path class="a" d="M4 72V34l14-10 14 10v38zM86 72V28l15-10 15 10v44z"/><path class="c" d="M0 14h120v2H0z"/><path class="b" d="M58 28 66 16h3l-7 12z"/><path class="o" d="M24 34q0-6 6-6h60q6 0 6 6v32H24z"/><path class="b" d="M22 31q0-5 5-5h66q5 0 5 5v2H22z"/><path class="w" d="M30 37h13v12H30zM47 37h12v12H47zM62 37h12v12H62zM78 37h12v12H78z"/><path class="b" d="M24 53h72v3H24z"/><circle class="w" cx="60" cy="61" r="3"/><path class="b" d="M22 66h76v6H22z"/><circle class="b" cx="42" cy="74" r="6"/><circle class="b" cx="78" cy="74" r="6"/>' },
  "Poland": { s:"town", f:'<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#DC143C" d="M0 10h30v10H0z"/>',
    a:'<path class="a" d="M0 80V56h20v24zM102 80V52h18v28z"/><path class="c" d="M36 80V46l22-16 24 16v34z"/><path class="b" d="M18 80V26h20v54zM80 80V34h20v46z"/><path class="b" d="M80 34a10 10 0 0 1 20 0z"/><path class="o" d="M15 27 27 0h2l12 27z"/><path class="w" d="M25 34h6v10h-6zM25 52h6v10h-6zM87 42h6v10h-6zM87 58h6v10h-6zM54 80V66a6 6 0 0 1 12 0v14zM56 46h8v10h-8z"/>' },
  "Belgium": { s:"hills", f:'<path d="M0 0h10v20H0z"/><path fill="#FAE042" d="M10 0h10v20H10z"/><path fill="#ED2939" d="M20 0h10v20H20z"/>',
    a:'<path class="a" d="M0 76q60-10 120 0v4H0z"/><path class="ln" d="M60 10 34 26v26l26 16 26-16V26zM60 10v58M34 26l52 26M86 26 34 52M60 68 48 79M60 68l12 11"/><path class="lo" d="M60 10v29L34 52M60 39l26-13"/><circle class="o" cx="60" cy="10" r="9"/><circle class="c" cx="34" cy="26" r="9"/><circle class="o" cx="86" cy="26" r="9"/><circle class="b" cx="60" cy="39" r="10"/><circle class="o" cx="34" cy="52" r="9"/><circle class="b" cx="86" cy="52" r="9"/><circle class="c" cx="60" cy="67" r="9"/>' }
};

MG.governorates = [["Cairo","القاهرة"],["Giza","الجيزة"],["Alexandria","الإسكندرية"],["Qalyubia","القليوبية"],["Dakahlia","الدقهلية"],["Sharqia","الشرقية"],["Gharbia","الغربية"],["Monufia","المنوفية"],["Beheira","البحيرة"],["Kafr El Sheikh","كفر الشيخ"],["Damietta","دمياط"],["Port Said","بورسعيد"],["Ismailia","الإسماعيلية"],["Suez","السويس"],["Faiyum","الفيوم"],["Beni Suef","بني سويف"],["Minya","المنيا"],["Asyut","أسيوط"],["Sohag","سوهاج"],["Qena","قنا"],["Luxor","الأقصر"],["Aswan","أسوان"],["Red Sea","البحر الأحمر"],["New Valley","الوادي الجديد"],["Matrouh","مطروح"],["North Sinai","شمال سيناء"],["South Sinai","جنوب سيناء"]];

/* General checklist. Requirements differ by consulate. */
MG.documents = {
  common: [["Passport valid for 6+ months when you apply","باسبور ساري 6+ شهور عند التقديم"],["Valid Egyptian residency (non-Egyptians)","إقامة مصرية سارية (لغير المصريين)"],["Completed visa application form","استمارة الفيزا"],["Recent passport photos","صور شخصية حديثة"],["Bank statement","كشف حساب بنكي"],["Proof of work or income","إثبات شغل أو دخل"],["Travel medical insurance","تأمين طبي للسفر"],["Flight and accommodation reservations","حجوزات الطيران والإقامة"]],
  tourist: [["Day-by-day itinerary","خط سير الرحلة"]],
  business: [["Invitation letter from the host company","دعوة من الشركة المضيفة"],["Letter from your employer or company","خطاب من شركتك أو جهة عملك"]]
};
