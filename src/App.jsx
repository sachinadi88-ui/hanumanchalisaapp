import HTMLFlipBook from "react-pageflip";
import { useRef } from "react";

export default function HanumanChalisaBookApp() {
  const pages = [
    {
      title: "॥ श्री हनुमान चालीसा ॥",
      content: "श्रीगुरु चरन सरोज रज, निज मन मुकुर सुधारि।बरनऊँ रघुबर बिमल जसु, जो दायक फल चारि॥",
    },
    {
      title: "दोहा",
      content: "बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।बल बुद्धि विद्या देहु मोहिं, हरहु कलेश विकार॥",
    },
    {
      title: "चौपाई 1",
      content: "जय हनुमान ज्ञान गुन सागर।जय कपीस तिहुँ लोक उजागर॥ Jai Hanuman gyan gun sagar||     Jai Kapis tihun lok ujagar||"       
      ,
    },
    {
      title: "चौपाई 2",
      content: "राम दूत अतुलित बल धामा।अंजनि-पुत्र पवनसुत नामा॥ Ram Doot Atulit Bal Dhama | Anjani Putra Pavan Sut Nama ||",
    },
    {
      title: "चौपाई 3",
      content: "महाबीर बिक्रम बजरंगी।कुमति निवार सुमति के संगी॥ Mahabir Vikram Bajrangi | Kumati Nivar Sumati Ke Sangi ||",
    },
    {
      title: "चौपाई 4",
      content: "कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥ Kanchan Varan Viraj Subesa | Kanan Kundal Kunchit Kesha ||",
    },
    {
      title: "चौपाई 5",
      content: "हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥ Hath Vajra Aur Dhwaja Viraje | Kaandhe Moonj Janeu Saaje ||",
    },
    {
      title: "चौपाई 6",
      content: "शंकर सुवन केसरी नंदन। तेज प्रताप महा जग वंदन॥ Sankar Suvan Kesri Nandan | Tej Prataap Maha Jag Vandan ||",
    },
    {
      title: "चौपाई 7",
      content: "विद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥ Vidyavaan Guni Ati Chatur | Ram Kaj Karibe Ko Aatur ||",
    },
    {
      title: "चौपाई 8",
      content: "प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥ Prabhu Charitra Sunibe Ko Rasiya | Ram Lakhan Sita Man Basiya ||",
    },
    {
      title: "चौपाई 9",
      content: "सूक्ष्म रूप धरि सियहिं दिखावा। विकट रूप धरि लंक जरावा॥ Sukshma Roop Dhari Siyahi Dikhava | Vikat Roop Dhari Lank Jalava ||",
    },
    {
      title: "चौपाई 10",
      content: "भीम रूप धरि असुर सँहारे। रामचंद्र के काज सँवारे॥ Bhim Roop Dhari Asur Sanhare | Ramachandra Ke Kaj Sanvare ||",
    },
    {
      title: "चौपाई 11",
      content: "लाय सजीवन लखन जियाए। श्रीरघुबीर हरषि उर लाए॥ Laye Sanjivan Lakhan Jiyaye | Shri Raghuvir Harashi Ur. Laye ||",
    },
    {
      title: "चौपाई 12",
      content: "रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥ Raghupati Kinhi Bahut Badai | Tum Mama Priya Bharat-Hi-Sam Bhai || ",
    },
    {
      title: "चौपाई 13",
      content: "सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥ Sahas Badan Tumharo Yash Gaave | As Kahi Shripati Kanth Lagaave ||",
    },
    {
      title: "चौपाई 14",
      content: "सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥ Sankadhik Brahmaadi Muneesa | Narad Sarad Sahit Aheesa ||",
    },
    {
      title: "चौपाई 15",
      content: "जम कुबेर दिगपाल जहाँ ते। कवि कोविद कहि सके कहाँ ते॥ Yam Kuber Dikpaal Jahan Te | Kavi Kovid Kahi Sake Kahan Te ||",
    },
    {
      title: "चौपाई 16",
      content: "तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥ Tum Upkar Sugreevahin Keenha | Ram Milaye Rajpad Deenha || ",
    },
    {
      title: "चौपाई 17",
      content: "तुम्हरो मंत्र विभीषण माना। लंकेश्वर भए सब जग जाना॥ Tumhro Mantra Vibheeshan Maana | Lankeshwar Bhaye Sab Jag Jana ||",
    },
    {
      title: "चौपाई 18",
      content: "जुग सहस्त्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥ Yug Sahasra Yojan Par Bhanu | Leelyo Tahi Madhur Phal Janu ||",
    },
    {
      title: "चौपाई 19",
      content: "प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गए अचरज नाहीं॥ Prabhu Mudrika Meli Mukh Mahee | Jaladhi Langhi Gaye Achraj Nahee ||",
    },
    {
      title: "चौपाई 20",
      content: "दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥ Durgam Kaj Jagat Ke Jete | Sugam Anugraha Tumhre Tete || ",
    },
    {
      title: "चौपाई 21",
      content: "राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥ Ram Duwaare Tum Rakhvare | Hot Na Agya Binu Paisare ||",
    },
    {
      title: "चौपाई 22",
      content: "सब सुख लहै तुम्हारी सरना। तुम रक्षक काहू को डरना॥ Sab Sukh Lahai Tumhari Sarna | Tum Rakshak Kahu Ko Darna ||",
    },
    {
      title: "चौपाई 23",
      content: "आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥ Aapan Tej Samharo Aapai | Teenon Lok Hank Te Kanpai ||",
    },
    {
      title: "चौपाई 24",
      content: "भूत पिशाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥ Bhoot Pisaach Nikat Nahin Aavai | Mahavir Jab Naam Sunavai || ",
    },
    {
      title: "चौपाई 25",
      content: "नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥ Nase Rog Harae Sab Peera | Japat Nirantar Hanumat Beera ||",
    },
    {
      title: "चौपाई 26",
      content: "संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥ Sankat Se Hanuman Chhudavai | Man Kram Vachan Dhyan Jo Lavai ||",
    },
    {
      title: "चौपाई 27",
      content: "सब पर राम तपस्वी राजा। तिनके काज सकल तुम साजा॥ Sab Par Ram Tapasvee Raja | Tin Ke Kaj Sakal Tum Saja ||",
    },
    {
      title: "चौपाई 28",
      content: "और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥ Aur Manorath Jo Koi Lavai | Soi Amit Jeevan Phal Pavai ||",
    },
    {
      title: "चौपाई 29",
      content: "चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥ Charon Jug Partap Tumhara | Hai Parsiddh Jagat Ujiyara ||",
    },
    {
      title: "चौपाई 30",
      content: "साधु संत के तुम रखवारे। असुर निकंदन राम दुलारे॥ Sadhu Sant Ke Tum Rakhware | Asur Nikandan Ram Dulare",
    },
    {
      title: "चौपाई 31",
      content: "अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥ Ashta Siddhi Nav Nidhi Ke Data | As Var Deen Janki Mata ||",
    },
    {
      title: "चौपाई 32",
      content: "राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥ Ram Rasayan Tumhare Pasa | Sada Raho Raghupati Ke Dasa ||",
    },
    {
      title: "चौपाई 33",
      content: "तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥ Tumhare Bhajan Ram Ko Pavai | Janam Janam Ke Dukh Bisraavai",
    },
    {
      title: "चौपाई 34",
      content: "अंतकाल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥ Antkaal Raghuvar Pur Jayee | Jahan Janam Hari Bhakt Kahayee ||",
    },
    {
      title: "चौपाई 35",
      content: "और देवता चित्त न धरई। हनुमत सेइ सर्व सुख करई॥ Aur Devta Chitt Na Dharahin | Hanumat Sei Sarv Sukh Karahin ||",
    },
    {
      title: "चौपाई 36",
      content: "संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥ Sankat Kate Mite Sab Peera | Jo Sumirai Hanumat Balbeera || ",
    },
    {
      title: "चौपाई 37",
      content: "जय जय जय हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥ Jai Jai Jai Hanuman Gosain | Kripa Karahun Gurudev Ki Nayin ||",
    },
    {
      title: "चौपाई 38",
      content: "जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥ Jo Shat Bar Path Kare Koi | Chhutahin Bandi Maha Sukh Hoi ||",
    },
    {
      title: "चौपाई 39",
      content: "जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥ Jo Yeh Padhe Hanuman Chalisa | Hoye Siddhi Saakhi Gaureesa ||",
    },
    {
      title: "चौपाई 40",
      content: "तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥ Tulsidas Sada Hari Chera | Keejai Nath Hriday Mahn Dera || ",
    },
    {
      title: "समापन दोहा",
      content: "पवनतनय संकट हरन, मंगल मूरति रूप। राम लखन सीता सहित, हृदय बसहु सुर भूप॥ Pavan Tanay Sankat Harana, Mangala Murati Roop | Ram Lakhan Sita Sahita, Hriday Basahu Soor Bhoop ||",
    },
  ];

  const bookRef = useRef(null);

  const nextPage = () => {
    bookRef.current.pageFlip().flipNext();
  };

  const prevPage = () => {
    bookRef.current.pageFlip().flipPrev();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-200 via-yellow-100 to-amber-50 flex items-center justify-center p-4 overflow-hidden">
      <div className="relative w-full max-w-md h-[92vh] flex flex-col items-center justify-center">
        <HTMLFlipBook
          width={380}
          height={700}
          size="stretch"
          minWidth={315}
          maxWidth={500}
          minHeight={400}
          maxHeight={900}
          drawShadow={true}
          flippingTime={1000}
          usePortrait={true}
          startPage={0}
          autoSize={true}
          mobileScrollSupport={true}
          showCover={true}
          className="shadow-2xl"
          ref={bookRef}
        >
          {pages.map((page, index) => (
            <div
              key={index}
              className="bg-[#fdf6e3] border border-amber-200 rounded-r-2xl h-full relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-20"></div>

              <div className="absolute top-0 left-0 w-5 h-full bg-gradient-to-r from-amber-900/20 to-transparent"></div>

              <div className="relative z-10 h-full flex flex-col justify-between px-8 py-10">
                <div>
                  <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-orange-700 leading-relaxed">
                      {page.title}
                    </h1>

                    <div className="w-24 h-1 bg-orange-400 mx-auto mt-4 rounded-full"></div>
                  </div>

                  <div className="text-[24px] leading-[52px] text-center text-gray-800 whitespace-pre-line font-medium mt-12">
                    {page.content}
                  </div>
                </div>

                <div className="text-center text-gray-500 font-semibold mt-10">
                  Page {index + 1} / {pages.length}
                </div>
              </div>
            </div>
          ))}
        </HTMLFlipBook>

        <div className="flex items-center gap-6 mt-6">
          <button
            onClick={prevPage}
            className="px-6 py-3 bg-orange-500 text-white rounded-full shadow-xl font-semibold"
          >
            Previous
          </button>

          <button
            onClick={nextPage}
            className="px-6 py-3 bg-orange-500 text-white rounded-full shadow-xl font-semibold"
          >
            Next
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade {
          from {
            opacity: 0;
            transform: rotateY(12deg) translateX(20px);
          }
          to {
            opacity: 1;
            transform: rotateY(0deg) translateX(0px);
          }
        }
      `}</style>
    </div>
  );
}
