import { TrendingUp, FileText, Zap, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useLanguage } from "../contexts/LanguageContext";

const dailyUsageData = [
  { date: "5/1", blog: 12, ad: 8, email: 5, social: 10 },
  { date: "5/3", blog: 15, ad: 10, email: 7, social: 12 },
  { date: "5/5", blog: 10, ad: 15, email: 8, social: 9 },
  { date: "5/7", blog: 18, ad: 12, email: 10, social: 15 },
  { date: "5/9", blog: 14, ad: 9, email: 6, social: 11 },
  { date: "5/11", blog: 20, ad: 14, email: 12, social: 18 },
  { date: "5/13", blog: 16, ad: 11, email: 9, social: 14 },
];

const monthlyTrendData = [
  { month: "12", value: 3200 },
  { month: "1", value: 4100 },
  { month: "2", value: 3800 },
  { month: "3", value: 5200 },
  { month: "4", value: 6100 },
  { month: "5", value: 7500 },
];

export function AnalyticsPage() {
  const { language, t } = useLanguage();

  const statsCards = [
    {
      title: t("analytics.stats.total"),
      value: "12,847",
      change: `+23.5% ${t("analytics.stats.vsLastMonth")}`,
      icon: FileText,
      color: "text-blue-400",
    },
    {
      title: t("analytics.stats.credits"),
      value: "43,520",
      change: `+18.2% ${t("analytics.stats.vsLastMonth")}`,
      icon: Zap,
      color: "text-purple-400",
    },
    {
      title: t("analytics.stats.quality"),
      value: "4.6/5.0",
      change: `+0.3 ${t("analytics.stats.vsLastMonth")}`,
      icon: TrendingUp,
      color: "text-green-400",
    },
    {
      title: t("analytics.stats.active"),
      value: "28/30",
      change: t("analytics.stats.month"),
      icon: Calendar,
      color: "text-orange-400",
    },
  ];

  const contentTypeData = [
    { id: "blog", name: t("history.type.blog"), value: 340, color: "#8b5cf6" },
    { id: "ad", name: t("history.type.ad"), value: 280, color: "#3b82f6" },
    { id: "email", name: t("history.type.email"), value: 180, color: "#10b981" },
    { id: "social", name: t("history.type.social"), value: 220, color: "#f59e0b" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="mb-2 text-xl sm:text-2xl">{t("analytics.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {t("analytics.description")}
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <Card key={index} className="border-border/40">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-xs text-green-500">{stat.change}</p>
                </div>
                <div className={`rounded-lg bg-muted/30 p-3 ${stat.color}`}>
                  <stat.icon className="size-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("analytics.daily.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyUsageData}>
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
                <Legend />
                <Bar dataKey="blog" name={t("analytics.daily.blog")} fill="#8b5cf6" />
                <Bar dataKey="ad" name={t("analytics.daily.ad")} fill="#3b82f6" />
                <Bar dataKey="email" name={t("analytics.daily.email")} fill="#10b981" />
                <Bar dataKey="social" name={t("analytics.daily.social")} fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("analytics.distribution.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={contentTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {contentTypeData.map((entry) => (
                    <Cell key={`cell-${entry.id}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #333",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/40">
        <CardHeader>
          <CardTitle>{t("analytics.trend.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: "#8b5cf6", r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("analytics.popular.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contentTypeData
                .sort((a, b) => b.value - a.value)
                .map((item, index) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="flex size-8 items-center justify-center rounded-lg font-semibold" style={{ backgroundColor: item.color + "20", color: item.color }}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{item.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {item.value} {t("analytics.popular.times")}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${(item.value / 340) * 100}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/40">
          <CardHeader>
            <CardTitle>{t("analytics.insights.title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg border border-border/40 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-500/10">
                    <TrendingUp className="size-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t("analytics.insights.growth")}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("analytics.insights.growthDesc")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border/40 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
                    <FileText className="size-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t("analytics.insights.peak")}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("analytics.insights.peakDesc")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border/40 p-4">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                    <Zap className="size-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{t("analytics.insights.efficiency")}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t("analytics.insights.efficiencyDesc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
