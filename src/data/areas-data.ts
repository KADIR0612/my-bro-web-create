export type AreaPage = {
  slug: string;
  area: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  paragraphs: string[];
  landmarks: string[];
  contentSectionTitle: string;
  contentSectionParagraphs: string[];
  faqs: { question: string; answer: string }[];
  photoPlaceholder: string;
  feedbackPlaceholder: string;
};

export const AREA_SERVICE_LINE = "Gomtipur aur aas-paas ke ilaake mein service";

const photoPlaceholder = "[ADD REAL WORK PHOTO]";
const feedbackPlaceholder = "[ADD REAL CUSTOMER FEEDBACK]";

export const areaPages: AreaPage[] = [
  {
    slug: "/electrician-in-gomtipur",
    area: "Gomtipur",
    metaTitle: "Electrician in Gomtipur Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Electrician in Gomtipur for wiring, MCB trips, fan and light fitting, inverter, flat and shop work. Call Zuber Shaikh at 84888 97375.",
    h1: "Electrician in Gomtipur, Ahmedabad",
    intro:
      "Gomtipur mein purane makaan, flats aur chhoti dukano ke electrical kaam ke liye Zuber Shaikh ko call karein. Pehle issue aur address share karke visit availability confirm karein.",
    paragraphs: [
      "Gomtipur ke purane gharon mein wiring, loose connection aur switch board ki jaanch zaroori ho sakti hai. Kaam shuru karne se pehle problem ka sahi hissa samajhna helpful hota hai. Zuber Shaikh wiring repair, nayi line aur switch board ke kaam ke liye visit karte hain. Ghar ki zaroorat aur maujooda setup dekhkar kaam ka scope bataya jata hai.",
      "MCB baar-baar trip ho, fan dheere chale ya light flicker kare, toh pehle kaunsa appliance chal raha tha aur problem kab shuru hui yeh note kar lein. Inverter aur battery fitting, fan-light installation, MCB replacement aur basic fault finding ke liye call par details bhej sakte hain. Panel ko khud kholne ke bajay supply band karke electrician se check karana safe rehta hai.",
      "Gomtipur ke flats aur local shops dono ke liye kaam plan kiya ja sakta hai. Shop mein extra point, light fitting ya switch board repair ho, aur flat mein wiring ya inverter connection ho, toh exact requirement pehle batayein. Isse visit aur material ki planning aasaan hoti hai. Kaam shuru hone se pehle estimate aur available timing discuss kar sakte hain.",
    ],
    landmarks: ["Gomtipur Darwaja", "Rajpur", "Rakhial", "Amraiwadi"],
    contentSectionTitle: "Gomtipur ke purane ghar aur local shops",
    contentSectionParagraphs: [
      "Gomtipur mein ghar ki wiring purani ho ya kisi ek room ka switch kaam na kare, dono situations mein pehle safe inspection se shuru karte hain. Wire ki condition, board par heat ke nishaan aur MCB ka response dekhne se agla step tay karna aasaan hota hai. Zaroorat ke mutabik ek point repair, nayi wiring ya chhote electrical parts ka replacement suggest kiya ja sakta hai.",
      "Fan, tube light, LED, socket aur inverter jaise kaam ghar ke daily use se jude hote hain. Naya fan lagana ho toh mounting aur connection check hota hai; inverter ke liye battery connection aur alag line ki requirement samjhi jati hai. MCB trip ka issue aaye toh load aur connected devices ki details share karein. Bina wajah breaker ko baar-baar reset karna theek nahi.",
      "Gomtipur ke aas-paas Rajpur, Rakhial aur Amraiwadi jaise naam se apni location batana aasaan hota hai. Aap Gomtipur Darwaja ke paas hon ya kisi nearby gali mein, WhatsApp par landmark aur kaam ki photo bhej sakte hain. Isse pehle se samajh aata hai ki wiring, light, inverter ya shop work mein se kis cheez ki zaroorat hai aur visit ke liye kaunsa waqt theek rahega.",
    ],
    faqs: [
      {
        question: "Gomtipur mein wiring check kaise book karun?",
        answer:
          "Apna address, paas ka landmark aur wiring ki dikkat call ya WhatsApp par batayein. Visit ka waqt availability dekhkar confirm hoga.",
      },
      {
        question: "MCB baar-baar trip ho toh kya karna chahiye?",
        answer:
          "Kaunse appliance ke saath trip hota hai yeh note karein aur panel khud na kholein. Zuber ko call karke inspection ka time poochhein.",
      },
      {
        question: "Kya Gomtipur ki shops aur flats ka kaam hota hai?",
        answer:
          "Haan, flat aur shop dono ke wiring, MCB, fan-light aur inverter kaam ke liye contact karein. Pehle details share kar dein.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
  {
    slug: "/electrician-in-saraspur",
    area: "Saraspur",
    metaTitle: "Electrician in Saraspur Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Saraspur electrician for home wiring, MCB trips, fan-light fitting, inverter and shop repairs. Call or WhatsApp Zuber Shaikh 84888 97375.",
    h1: "Electrician in Saraspur, Ahmedabad",
    intro:
      "Saraspur ke ghar, flats aur dukano mein wiring ya electrical repair chahiye? Zuber Shaikh ko problem aur paas ka landmark bhejkar visit ka samay confirm karein.",
    paragraphs: [
      "Saraspur ke gharon mein wiring repair, switch board badalna aur naye point lagana common zarooratein hain. Purane connection mein loose wire ya garam hota switch dikhe toh use ignore na karein. Pehle problem ki location aur kitni der se issue aa raha hai batayein. Site dekhne ke baad repair, replacement ya nayi line ka option samjhaya ja sakta hai.",
      "MCB trip, fan ka slow hona, light ka blink karna aur inverter backup na milna alag-alag causes se ho sakta hai. Kaunsa room ya device affected hai yeh note karke batana useful hai. Fan-light fitting, inverter connection, MCB change aur wiring ke liye help mil sakti hai. Electrical panel ko khud kholne ya loose wire ko touch karne se bachein.",
      "Saraspur mein residential flat ke saath chhoti shop ka kaam bhi hota hai. Shop ki lighting, extra socket, fan fitting ya switch board ki dikkat ho toh pehle opening hours aur kaam ka area share karein. Flat mein repair ke liye building access aur location clear karna visit plan karne mein madad karta hai. Kaam ka estimate aur timing site ki condition ke mutabik discuss hota hai.",
    ],
    landmarks: ["Saraspur Darwaja", "Gomtipur", "Rakhial", "Bapunagar"],
    contentSectionTitle: "Saraspur ke flats, ghar aur dukano ki madad",
    contentSectionParagraphs: [
      "Saraspur ke aas-paas kisi room ka power point band ho ya poore ghar ki light chali jaaye, symptoms ko dhyan se note karna pehla useful step hai. Breaker up/down position, burning smell ya awaaz ke baare mein electrician ko batayein. Agar smell ya sparking ho toh affected supply band karke jagah se door rahein; live connection ko kholne ki koshish na karein.",
      "Ghar ki wiring, MCB board, fan aur light fitting, inverter line aur damaged socket jaise kaam alag tools aur parts maang sakte hain. Isliye WhatsApp par clear photo aur short description bhejna helpful hota hai. Nayi fitting se pehle ceiling ya wall ki condition aur purana connection dekha jaata hai. Repair ke baad point ko test karne ka scope kaam ke hisaab se tay hota hai.",
      "Gomtipur, Rakhial aur Bapunagar ke paas hone ki wajah se Saraspur ka landmark batakar exact ghar tak pahunchna simple rehta hai. Saraspur Darwaja ke nazdeek ya kisi inner street par service chahiye toh gali ka naam ya map pin share karein. Isse location clear hoti hai aur available time ka jawab dena aasaan hota hai. Har kaam ke liye booking se pehle requirement discuss kar sakte hain.",
    ],
    faqs: [
      {
        question: "Saraspur mein MCB trip ki jaanch ho sakti hai?",
        answer:
          "Haan, breaker trip hone ka time aur affected room/device batayein. Panel ko khud na kholen; inspection ki availability call par poochhein.",
      },
      {
        question: "Saraspur mein inverter fitting ke liye kya details bhejun?",
        answer:
          "Inverter aur battery ki photo, ghar ka landmark aur existing wiring ki detail WhatsApp karein. Visit ka samay confirm kiya jayega.",
      },
      {
        question: "Kya shop ki light aur socket repair hoti hai?",
        answer:
          "Shop lighting, socket, fan aur switch board ka kaam liya jata hai. Shop ka time aur issue pehle share karein.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
  {
    slug: "/electrician-in-bapunagar",
    area: "Bapunagar",
    metaTitle: "Electrician in Bapunagar Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Electrician in Bapunagar for wiring, MCB, fan and light fitting, inverter, flats and shops. Call Zuber Shaikh on 84888 97375.",
    h1: "Electrician in Bapunagar, Ahmedabad",
    intro:
      "Bapunagar ke flat, ghar ya dukaan ke electrical kaam ke liye Zuber Shaikh se baat karein. Issue ke saath nearby landmark bhejein, visit timing confirm karne ke liye.",
    paragraphs: [
      "Bapunagar ke residential homes mein purani wiring, naye appliance ke liye extra point aur switch board repair ki zaroorat ho sakti hai. Har fault ka reason alag hota hai, isliye sirf breaker reset karne ke bajay issue kab aur kahan aata hai yeh batana madad karta hai. Wiring ka kaam ghar ke layout aur maujooda connection ko dekhkar plan hota hai.",
      "MCB trip, fan ya light fitting, inverter backup aur socket ki dikkat ke liye pehle symptom share karein. Agar MCB turant wapas trip ho, jalne ki smell aaye ya spark dikhe toh us line ko band rakhein aur panel ko touch na karein. Zuber Shaikh ghar ke chhote repair se lekar flat ke wiring aur fitting kaam tak ke liye visit availability batate hain.",
      "Bapunagar mein ghar ke saath workshop aur local shop ke liye bhi electrical kaam plan ho sakta hai. Shop ke liye light, fan, socket ya board repair ho toh kaam ki jagah aur shop timings bhejein. Flat work mein floor, society access aur kaunsa room affected hai yeh batana useful hota hai. Estimate aur material ki baat kaam shuru hone se pehle ki ja sakti hai.",
    ],
    landmarks: ["India Colony", "Thakkarbapa Nagar", "Rakhial", "Hirawadi"],
    contentSectionTitle: "Bapunagar ke homes, flats aur workshops",
    contentSectionParagraphs: [
      "Bapunagar ke ghar mein ek point par current na ho, switch warm ho ya ceiling fan se awaaz aaye, toh location aur symptom ko clearly explain karein. Zaroorat ke mutabik connection, switch ya fitting inspect ki ja sakti hai. Purani wiring ko change karna ho toh poore ghar ki requirement pehle discuss karein, taaki kaam room by room plan kiya ja sake.",
      "Naye fan, LED light, switch board, inverter aur MCB ke kaam mein existing wire aur load ko dekhna important hota hai. Inverter ke liye backup par chalne wale points identify karne padte hain. MCB trip ke issue mein appliances ki list aur breaker ki details batane se fault samajhna aasaan hota hai. Shop ya workshop mein bhi extra light aur socket ka setup site ke mutabik hota hai.",
      "India Colony, Thakkarbapa Nagar aur Hirawadi jaise paas ke naam se apni Bapunagar location batayein. Rakhial ke nazdeek hone par bhi gali ya landmark ka detail dena helpful hai. Call ya WhatsApp par kaam ki photo bhejkar pehle availability pooch sakte hain. Isse flat, shop ya workshop ke kaam ke liye sahi visit plan karna aasaan rehta hai.",
    ],
    faqs: [
      {
        question: "Bapunagar mein ghar ki purani wiring check karte hain?",
        answer:
          "Haan, purani wiring ya loose connection ki jaanch ke liye ghar ka address aur issue share karein. Kaam site ke hisaab se bataya jayega.",
      },
      {
        question: "Bapunagar ki shop ya workshop mein kaam hota hai?",
        answer:
          "Haan, light, fan, socket, MCB aur wiring ke liye contact karein. Shop ka landmark aur convenient time bhej dein.",
      },
      {
        question: "Inverter ya MCB ka kaam book karne ka tareeqa kya hai?",
        answer:
          "Issue ki photo, inverter details ya MCB trip ka waqt WhatsApp par bhejein. Visit availability Zuber se confirm karein.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
  {
    slug: "/electrician-in-rakhial",
    area: "Rakhial",
    metaTitle: "Electrician in Rakhial Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Rakhial electrician for wiring repairs, MCB trips, fan-light fitting, inverter and shop work. Call or WhatsApp 84888 97375.",
    h1: "Electrician in Rakhial, Ahmedabad",
    intro:
      "Rakhial mein ghar ya shop ka electrical issue ho toh Zuber Shaikh ko call karein. Apni location, paas ka landmark aur kaam ki detail bhejkar visit confirm karein.",
    paragraphs: [
      "Rakhial mein residential homes aur dukano ke electrical setup alag ho sakte hain. Kisi ghar mein purani wiring ka point check karna ho, aur kisi shop mein nayi light ya socket lagana ho, toh pehle jagah ka use samajhna zaroori hai. Exact room ya work area batane se inspection ka scope clear hota hai aur estimate discuss karna aasaan rehta hai.",
      "MCB trip, fan-light fitting, inverter connection aur wiring repair jaise kaam ke liye phone par symptoms share karein. MCB baar-baar band ho toh uske saath chal rahe appliance ka naam note karein. Burning smell ya spark ho toh power band karke panel khud na kholein. Sahi jaanch ke baad hi repair ya replacement ka option decide kiya ja sakta hai.",
      "Rakhial ke ghar, flat aur shop ke liye chhota repair ho ya kai points ka kaam, pehle list bana lena helpful hai. Shop ki working hours aur ghar mein access ka waqt batayein. Inverter ya fan fitting ke liye existing wiring aur fitting ki photo bhej sakte hain. Visit aur material ki availability location aur kaam ke hisaab se confirm hoti hai.",
    ],
    landmarks: ["Rakhial Road", "Gomtipur", "Bapunagar", "Amraiwadi"],
    contentSectionTitle: "Rakhial Road ke aas-paas electrical support",
    contentSectionParagraphs: [
      "Rakhial Road ke aas-paas apna exact landmark batane se service location ko samajhna aasaan hota hai. Purane ghar mein switch board, plug point ya wiring ka issue ho toh affected jagah ki clear photo bhejein. Ek se zyada points kharab hon toh sabki list bana kar share karein. Isse visit ke dauran zaroori tools aur parts ki planning mein madad milti hai.",
      "Fan, light, MCB aur inverter ke kaam mein har baar naya product lagana zaroori nahi hota; pehle existing connection ki halat check karni hoti hai. Fan fitting mein ceiling point aur bracket, light mein holder ya driver, aur inverter setup mein battery connection aur backup points dekhe jaate hain. Fault ki wajah samjhe bina repeated reset ya wire jodna avoid karein.",
      "Gomtipur, Bapunagar aur Amraiwadi ke paas hone se Rakhial ki location call par in familiar names se batayi ja sakti hai. Shop ka kaam ho toh shutter timing aur work area ka size share karein; flat ke liye floor aur society entry detail dein. Ghar, shop, wiring ya repair ke liye estimate aur visit timing pehle discuss ki ja sakti hai.",
    ],
    faqs: [
      {
        question: "Rakhial Road ke paas electrician kaise bulayein?",
        answer:
          "Call ya WhatsApp par Rakhial ka exact landmark, gali aur issue bhejein. Zuber visit ki available timing confirm karenge.",
      },
      {
        question: "Rakhial mein MCB aur inverter dono ka kaam hota hai?",
        answer:
          "Haan, MCB trip checking aur inverter connection ke liye contact karein. Existing setup ki photo bhejne se baat clear hoti hai.",
      },
      {
        question: "Kya Rakhial ki dukano mein light fitting karte hain?",
        answer:
          "Shop light, fan, socket aur wiring work ke liye shop ka time aur requirement share karein. Availability confirm kar di jayegi.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
  {
    slug: "/electrician-in-maninagar",
    area: "Maninagar",
    metaTitle: "Electrician in Maninagar Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Maninagar electrician for home wiring, MCB, fan-light fitting, inverter and shop repairs. Call Zuber Shaikh at 84888 97375.",
    h1: "Electrician in Maninagar, Ahmedabad",
    intro:
      "Maninagar ke ghar, flat aur market shop mein electrical repair ya fitting ke liye Zuber Shaikh ko call karein. Pehle address aur issue share karke timing poochhein.",
    paragraphs: [
      "Maninagar ke homes mein daily use ke points jaise fan, light, socket aur kitchen appliance ki line kaam karte rehna zaroori hai. Wiring purani ho ya ek room mein power issue aaye, toh pehle affected point aur kab problem hoti hai yeh batayein. Nayi wiring ya repair ka scope ghar ke layout aur existing connection ko dekhkar samjha ja sakta hai.",
      "MCB trip, inverter backup, fan installation, light replacement aur switch board repair ke liye help mang sakte hain. Agar breaker ke saath burning smell, heat ya spark ho, supply band karein aur panel ko na kholein. Repeated trip par appliance aur time ki detail note karne se inspection mein madad milti hai. Material aur kaam ki baat pehle discuss ho sakti hai.",
      "Maninagar mein flat ke andar fitting ke saath market ki shop ka lighting, socket aur wiring work bhi ho sakta hai. Flat mein society timing aur entry rules pehle batayein. Shop ke kaam ke liye opening hours, signboard ya display light ki requirement share karein. Isse visit ka waqt aur kaam ka order business ya ghar ke routine ke mutabik plan hota hai.",
    ],
    landmarks: ["Maninagar Railway Station", "Krishnabaug", "Rambaug", "Jawahar Chowk"],
    contentSectionTitle: "Maninagar flats aur market shops ke kaam",
    contentSectionParagraphs: [
      "Maninagar Railway Station, Krishnabaug, Rambaug ya Jawahar Chowk ke paas apni location batate waqt exact building ya gali ka landmark bhi share karein. Ek apartment mein ceiling fan aur light fitting chahiye ho sakti hai, jabki dusre mein switch board ya old wire repair. Kaam se pehle problem ka short description aur photo bhejne se expected visit samajhna aasaan hota hai.",
      "Agar MCB trip hota hai, toh dhyan dein ki problem kis room mein aur kaunse appliance ke baad aati hai. Inverter ka backup kam ho toh battery ki age aur connected load batayein. Fan ya light fitting ke liye available point aur fitting ki type share karein. Yeh basic details repair ka direction samajhne mein help karti hain, lekin final check site par hota hai.",
      "Market shop ke electrical kaam mein light, display, socket, fan aur wiring ka arrangement business ki need par depend karta hai. Kaam ke waqt customers ke aane-jaane aur shop hours ko dhyan mein rakhkar visit poochhein. Flat ke liye floor, parking ya society entry ka detail bhejein. Maninagar aur Gomtipur ke aas-paas ke area mein service ke liye apni exact location confirm karein.",
    ],
    faqs: [
      {
        question: "Maninagar mein flat wiring ka estimate kaise milega?",
        answer:
          "Kitne rooms aur kya kaam hai batayein; final estimate existing wiring dekhkar hi clear hota hai. Pehle visit availability poochhein.",
      },
      {
        question: "Maninagar market ki shop ka kaam karte hain?",
        answer:
          "Haan, shop lighting, socket, fan aur wiring work ke liye contact karein. Shop timing aur work area share kar dein.",
      },
      {
        question: "Kya Maninagar mein inverter aur MCB repair bhi hoti hai?",
        answer:
          "Inverter connection aur MCB trip checking ke liye call karein. Existing setup aur issue ki detail WhatsApp par bhejein.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
  {
    slug: "/electrician-in-amraiwadi",
    area: "Amraiwadi",
    metaTitle: "Electrician in Amraiwadi Ahmedabad | Zuber Shaikh",
    metaDescription:
      "Amraiwadi electrician for home wiring, MCB trips, fan and light fitting, inverter and shop work. Call or WhatsApp 84888 97375.",
    h1: "Electrician in Amraiwadi, Ahmedabad",
    intro:
      "Amraiwadi mein flat, ghar ya shop ka wiring aur repair kaam ho toh Zuber Shaikh ko call karein. Location, issue aur paas ka landmark bhejkar availability poochhein.",
    paragraphs: [
      "Amraiwadi ke gharon aur flats mein wiring ki dikkat ek point tak limited ho sakti hai ya multiple rooms mein aa sakti hai. Problem ka area, switch ki condition aur issue kab se hai yeh batayein. Agar connection purana hai toh inspection ke baad repair ya section-wise rewiring ka scope samjha ja sakta hai. Bina check kiye har fault ka ek hi solution nahi hota.",
      "MCB trip, fan aur light fitting, inverter connection aur socket repair ke liye Zuber Shaikh se baat karein. MCB baar-baar trip ho, board garam lage ya spark ho toh supply band karein aur board ko na chhuyein. Inverter ke liye battery aur current setup ki photo bhejna useful hai. Fan-light fitting ke liye ceiling point ya holder ki detail share karein.",
      "Amraiwadi mein ghar ke kaam ke saath local shop ka wiring, lighting aur switch board work bhi zaroorat ke mutabik kiya ja sakta hai. Shop mein kaam karte waqt business hours aur affected area batana helpful hota hai. Flat ke liye floor aur building entry ka detail dein. Visit ka samay aur expected scope kaam aur exact location dekhkar confirm hota hai.",
    ],
    landmarks: ["CTM", "Gomtipur", "Rakhial", "Bapunagar"],
    contentSectionTitle: "Amraiwadi aur CTM ke aas-paas home aur shop work",
    contentSectionParagraphs: [
      "Amraiwadi mein call karte waqt CTM ya aas-paas ke familiar landmark ka naam batayein, saath mein gali ya building detail bhi likhein. Kisi ek light ka band hona, multiple socket ka kaam na karna ya main MCB ka trip hona alag issues hain. WhatsApp par problem ka short video ya photo bhejne se initial discussion clear hota hai aur timing poochna aasaan rehta hai.",
      "Flat ke wiring, fan-light fitting, inverter aur MCB work mein existing condition ka check important hai. Naya fan lagane se pehle mounting aur point dekhein; light change mein holder aur driver match karna padta hai. Inverter line ke liye backup points identify karein. Agar board mein unusual heat ya smell ho toh us circuit ko band karke electrician se check karayein.",
      "CTM ke paas ya Gomtipur, Rakhial aur Bapunagar ki taraf location ho, apna exact address share karke Amraiwadi service ki availability poochhein. Shop ke liye kaunsi light ya socket ki zaroorat hai aur kaam kis waqt ho sakta hai yeh batayein. Ghar ke repair ke liye affected room aur building access share karein. Is tarah kaam ka scope pehle se samajhkar visit plan hoti hai.",
    ],
    faqs: [
      {
        question: "Amraiwadi mein CTM ke paas service kaise book hogi?",
        answer:
          "CTM ke paas apni gali ya building ka naam, issue aur preferred time call ya WhatsApp par bhejein. Availability confirm hogi.",
      },
      {
        question: "Amraiwadi mein ghar ki MCB trip problem check hoti hai?",
        answer:
          "Haan, trip kab hota hai aur kaunsa appliance chal raha hota hai yeh batayein. Panel ko khud kholne se bachein.",
      },
      {
        question: "Kya Amraiwadi ki shops mein fan-light fitting bhi hoti hai?",
        answer:
          "Shop ki fan, light, socket aur wiring requirement share karein. Shop timing ke mutabik visit availability batayi jayegi.",
      },
    ],
    photoPlaceholder,
    feedbackPlaceholder,
  },
];

export function getAreaPage(slug: string): AreaPage {
  const area = areaPages.find((page) => page.slug === slug);
  if (!area) {
    throw new Error(`Area page data is missing for ${slug}.`);
  }
  return area;
}
