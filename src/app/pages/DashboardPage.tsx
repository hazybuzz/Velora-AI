import { TrendingUp, FileText, Users, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useLanguage } from "../contexts/LanguageContext";

const chartData = [
  { date: "5/8", value: 120 },
  { date: "5/9", value: 180 },
  { date: "5/10", value: 150 },
  { date: "5/11", value: 240 },
  { date: "5/12", value: 200 },
  { date: "5/13", value: 280 },
  { date: "5/14", value: 320 },
];

const mockRecentGenerations = {
  en: [
    {
      type: "Blog Post",
      title: "AI Applications in Marketing Guide",
      time: "2 hours ago",
      status: "completed",
    },
    {
      type: "Ad Copy",
      title: "Summer Sale Campaign Copy",
      time: "5 hours ago",
      status: "completed",
    },
    {
      type: "Social Media",
      title: "Product Launch Tweet Series",
      time: "1 day ago",
      status: "completed",
    },
    {
      type: "Email Content",
      title: "User Retention Email Template",
      time: "2 days ago",
      status: "completed",
    },
  ],
  zh: [
    {
      type: "博客文章",
      title: "AI 在营销领域的应用指南",
      time: "2 小时前",
      status: "completed",
    },
    {
      type: "广告文案",
      title: "夏季促销活动文案",
      time: "5 小时前",
      status: "completed",
    },
    {
      type: "社交媒体",
      title: "产品发布推文系列",
      time: "1 天前",
      status: "completed",
    },
    {
      type: "邮件内容",
      title: "用户留存邮件模板",
      time: "2 天前",
      status: "completed",
    },
  ],
};

export function DashboardPage() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const statsCards = [
    {
      title: t("dashboard.stats.generated"),
      value: "2,847",
      change: "+12.5%",
      icon: FileText,
      trend: "up",
    },
    {
      title: t("dashboard.stats.credits"),
      value: "8,420",
      change: `${t("dashboard.stats.used")} 42%`,
      icon: Zap,
      trend: "neutral",
    },
    {
      title: t("dashboard.stats.conversion"),
      value: "68.2%",
      change: "+8.1%",
      icon: TrendingUp,
      trend: "up",
    },
    {
      title: t("dashboard.stats.projects"),
      value: "12",
      change: `+3 ${t("dashboard.stats.thisWeek")}`,
      icon: Users,
      trend: "up",
    },
  ];

  const recentGenerations = mockRecentGenerations[language];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="mb-2 text-xl sm:text-2xl">{t("dashboard.welcome")}, {language === "zh" ? "李明" : "John"} 👋</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {language === "zh"
            ? new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" })
            : new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
          }
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card key={index} className="border-border/40 transition-all hover:shadow-lg hover:shadow-purple-500/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{stat.value}</div>
              <p
                className={`mt-1 text-xs ${stat.trend === "up"
                  ? "text-green-500"
                  : "text-muted-foreground"
                  }`}
              >
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("dashboard.usage.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("dashboard.recent.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGenerations.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-lg border border-border/40 p-3 transition-colors hover:bg-accent/50"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
                    <FileText className="size-5 text-purple-400" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-accent px-2 py-0.5 text-xs">
                        {item.type}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-sm">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="mt-4 w-full"
              onClick={() => navigate("/history")}
            >
              {t("dashboard.recent.viewAll")}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/40 bg-gradient-to-br from-purple-500/5 to-blue-500/5">
        <CardContent className="flex flex-col items-start gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <h3 className="text-base font-semibold sm:text-lg">{t("dashboard.cta.title")}</h3>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {t("dashboard.cta.description")}
            </p>
          </div>
          <Button
            size="lg"
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 sm:w-auto text-white"
            onClick={() => navigate("/generator")}
          >
            <Zap className="mr-2 size-4" />
            {t("dashboard.cta.button")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
