import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Globe, 
  Users, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Video, 
  Newspaper,
  Download,
  ChevronRight,
  Facebook,
  Megaphone
} from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"zh" | "en">("zh");

  const content = {
    zh: {
      title: "食力 foodNEXT",
      subtitle: "食事求實的知識頻道",
      tagline: "華文界第一個專注於食品產業、食品安全、食品科學與食品知識的整合媒體",
      about: "關於我們",
      aboutDesc: "食力於2015年10月在台灣創立，由一群對推廣食品科學與知識充滿熱情的媒體工作者所組成。我們希望重建人們對食品的信任，不同於恐嚇與誤導的報導，我們堅持以正確且專業的方式為忠實讀者報導。",
      coreValue: "核心價值：真實性",
      coreValueDesc: "我們對所報導的內容負責",
      platforms: "三大平台",
      platformsDesc: "與消費者溝通的多元方式",
      quarterly: "季刊出版",
      newsVideo: "新聞影音",
      speech: "創業家演講",
      strengths: "四大優勢",
      media: "媒體",
      mediaStats: [
        "每月超過200萬瀏覽量",
        "瀏覽量第一名",
        "獲得100位台灣學者、專家、食品產業的支持",
        "17萬+ Facebook粉絲（截至2025/10）"
      ],
      database: "大數據庫",
      databaseStats: [
        "7萬網站會員資料庫",
        "10萬電子報，定期發送EDM"
      ],
      publication: "出版",
      publicationStats: [
        "季刊已出版第40期",
        "內容授權給20+家媒體"
      ],
      events: "活動組織",
      eventsStats: [
        "每月舉辦活動",
        "食品安全演講",
        "創業家演講",
        "超過5萬人參加活動（截至2025/10）"
      ],
      awards: "獎項與肯定",
      awardsDesc: "榮獲2016~2025年消費者權益報導獎，持續收到演講分享邀請",
      international: "國際報導能力",
      internationalDesc: "具備採訪國外組織的能力，包括香港禽流感防治、日本FOODEX國際食品展等",
      channels: "知識頻道",
      channelsDesc: "六大內容分類，涵蓋食品產業各個面向",
      downloadBilingual: "下載雙語版簡介",
      downloadEnglish: "下載英文版簡介",
      footer: "© 2016 食力股份有限公司 版權所有"
    },
    en: {
      title: "foodNEXT",
      subtitle: "Knowledge Channel for Food Truth",
      tagline: "Chinese's word's FIRST integrated media which specializes in food industry, food safety, food science and food knowledge",
      about: "About Us",
      aboutDesc: "FoodNEXT was founded in October 2015 in Taiwan by a group of media workers who have great passion for promoting food science and knowledge. We want to rebuild people's trust about FOOD. Instead of threatening and misunderstood reports, we consist on reporting in a correct and professional way for our loyal readers.",
      coreValue: "Core Value: Authenticity",
      coreValueDesc: "We are responsible of what we report",
      platforms: "3 Platforms",
      platformsDesc: "Various ways to communicate with our consumers",
      quarterly: "Quarterly Publication",
      newsVideo: "News Video",
      speech: "Entrepreneur's Speech",
      strengths: "4 Strengths",
      media: "Media",
      mediaStats: [
        "Over 2,000,000 views per month",
        "The 1st place of pageviews",
        "Support from 100 Taiwanese Scholars & Specialists",
        "170,000+ Facebook followers (until 2025/10)"
      ],
      database: "Big Database",
      databaseStats: [
        "70,000 website member database",
        "100,000 electronic journal, EDM sent regularly"
      ],
      publication: "Publication",
      publicationStats: [
        "40th Quarterly Publication issued",
        "Content authorized for 20+ media"
      ],
      events: "Event Organization",
      eventsStats: [
        "Monthly events",
        "Food Safety Speech",
        "Entrepreneur's Speech",
        "50,000+ attendees (until 2025/10)"
      ],
      awards: "Awards & Recognition",
      awardsDesc: "Won The Consumer Rights Reporting Awards in 2016~2025, constantly receiving lecture invitations",
      international: "International Reports",
      internationalDesc: "Capability to interview foreign organisations including Hong Kong bird flu prevention and Japan FOODEX exhibition",
      channels: "Knowledge Channels",
      channelsDesc: "Six major content categories covering all aspects of food industry",
      downloadBilingual: "Download Bilingual Version",
      downloadEnglish: "Download English Version",
      footer: "© 2016 foodNEXT Inc. All rights reserved"
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 border-b border-teal-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl font-bold text-teal-600">食力</div>
              <div className="text-2xl font-light text-gray-600">foodNEXT</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
              className="border-teal-200 hover:bg-teal-50"
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === "zh" ? "English" : "中文"}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-teal-100 text-teal-700 hover:bg-teal-200 text-sm px-4 py-2">
            {language === "zh" ? "華文界第一" : "Chinese's Word's FIRST"}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600 mb-8 font-light">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12 leading-relaxed">
            {t.tagline}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white">
              <Download className="w-5 h-5 mr-2" />
              <a href="/foodnext-intro-bilingual.pdf" download>
                {t.downloadBilingual}
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-teal-600 text-teal-600 hover:bg-teal-50">
              <Download className="w-5 h-5 mr-2" />
              <a href="/foodnext-intro-en.pdf" download>
                {t.downloadEnglish}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 bg-white/60">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">
              {t.about}
            </h2>
            <Card className="border-teal-100 shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {t.aboutDesc}
                </p>
                <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-r-lg">
                  <h3 className="text-xl font-bold text-teal-800 mb-2">
                    {t.coreValue}
                  </h3>
                  <p className="text-gray-700 italic">
                    {t.coreValueDesc}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center text-gray-800">
            {t.platforms}
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            {t.platformsDesc}
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-teal-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{t.quarterly}</h3>
                <p className="text-gray-600">{language === "zh" ? "第40期已發行" : "40th Issue Published"}</p>
              </CardContent>
            </Card>
            <Card className="border-teal-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Video className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{t.newsVideo}</h3>
                <p className="text-gray-600">{language === "zh" ? "每日更新" : "Daily Updates"}</p>
              </CardContent>
            </Card>
            <Card className="border-teal-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Megaphone className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{t.speech}</h3>
                <p className="text-gray-600">{language === "zh" ? "每月舉辦" : "Monthly Events"}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-teal-600 to-emerald-600 text-white">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            {t.strengths}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Media */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Newspaper className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{t.media}</h3>
                </div>
                <ul className="space-y-2">
                  {t.mediaStats.map((stat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{stat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Database */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{t.database}</h3>
                </div>
                <ul className="space-y-2">
                  {t.databaseStats.map((stat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{stat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Publication */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{t.publication}</h3>
                </div>
                <ul className="space-y-2">
                  {t.publicationStats.map((stat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{stat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Events */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Megaphone className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{t.events}</h3>
                </div>
                <ul className="space-y-2">
                  {t.eventsStats.map((stat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <span>{stat}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-4 bg-white/60">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-teal-100 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-10 h-10 text-yellow-600" />
                  <h3 className="text-2xl font-bold text-gray-800">{t.awards}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{t.awardsDesc}</p>
              </CardContent>
            </Card>

            <Card className="border-teal-100 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-10 h-10 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-800">{t.international}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">{t.internationalDesc}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-600 mb-2">200萬+</div>
              <div className="text-gray-600">{language === "zh" ? "月瀏覽量" : "Monthly Views"}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">17萬+</div>
              <div className="text-gray-600">
                <Facebook className="w-5 h-5 inline mr-1" />
                {language === "zh" ? "粉絲" : "Followers"}
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">5萬+</div>
              <div className="text-gray-600">{language === "zh" ? "活動參與" : "Event Attendees"}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">40期</div>
              <div className="text-gray-600">{language === "zh" ? "季刊發行" : "Quarterly Issues"}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="text-2xl font-bold text-teal-400">食力</div>
            <div className="text-xl font-light text-gray-300">foodNEXT</div>
          </div>
          <p className="text-gray-400 text-sm">{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}

