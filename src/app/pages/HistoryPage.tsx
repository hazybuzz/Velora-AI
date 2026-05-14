import { useState } from "react";
import {
  Search,
  FileText,
  Mail,
  Image as ImageIcon,
  Twitter,
  MoreVertical,
  Eye,
  Copy,
  Trash2,
} from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import { useLanguage } from "../contexts/LanguageContext";

const typeIcons: Record<string, any> = {
  blog: FileText,
  ad: ImageIcon,
  email: Mail,
  social: Twitter,
};

const mockHistoryData = {
  en: [
    {
      id: 1,
      type: "blog",
      title: "AI Applications in Marketing Guide",
      preview: "In today's fast-paced digital marketing landscape, artificial intelligence is transforming the way we create content...",
      date: "2026-05-14 14:30",
      tone: "Professional",
      words: 1200,
    },
    {
      id: 2,
      type: "ad",
      title: "Summer Sale Campaign Copy",
      preview: "Hot summer, cool deals! All items 50% off, plus gifts with purchase...",
      date: "2026-05-14 09:15",
      tone: "Friendly",
      words: 300,
    },
    {
      id: 3,
      type: "social",
      title: "Product Launch Tweet Series",
      preview: "🚀 Big announcement! New AI features are live, making content creation easier...",
      date: "2026-05-13 16:20",
      tone: "Casual",
      words: 150,
    },
    {
      id: 4,
      type: "email",
      title: "User Retention Email Template",
      preview: "Dear user, we noticed it's been a while since your last login...",
      date: "2026-05-12 11:45",
      tone: "Friendly",
      words: 450,
    },
    {
      id: 5,
      type: "blog",
      title: "10 Key Strategies for Content Marketing",
      preview: "Successful content marketing requires strategic planning and consistent execution. Here are 10 proven strategies...",
      date: "2026-05-11 13:00",
      tone: "Professional",
      words: 1500,
    },
    {
      id: 6,
      type: "ad",
      title: "Mother's Day Special Campaign",
      preview: "Celebrating motherly love with heartfelt gifts. Selected items on sale, send mom the most thoughtful wishes...",
      date: "2026-05-10 10:30",
      tone: "Friendly",
      words: 280,
    },
  ],
  zh: [
    {
      id: 1,
      type: "blog",
      title: "AI 在营销领域的应用指南",
      preview: "在当今快节奏的数字营销环境中，人工智能正在改变内容创作的方式...",
      date: "2026-05-14 14:30",
      tone: "专业",
      words: 1200,
    },
    {
      id: 2,
      type: "ad",
      title: "夏季促销活动文案",
      preview: "夏日炎炎，清凉来袭！全场商品 5 折起，更有满额赠礼...",
      date: "2026-05-14 09:15",
      tone: "友好",
      words: 300,
    },
    {
      id: 3,
      type: "social",
      title: "产品发布推文系列",
      preview: "🚀 重磅发布！全新 AI 功能上线，让内容创作更简单...",
      date: "2026-05-13 16:20",
      tone: "随意",
      words: 150,
    },
    {
      id: 4,
      type: "email",
      title: "用户留存邮件模板",
      preview: "亲爱的用户，我们注意到你已经有一段时间没有登录了...",
      date: "2026-05-12 11:45",
      tone: "友好",
      words: 450,
    },
    {
      id: 5,
      type: "blog",
      title: "内容营销的 10 个关键策略",
      preview: "成功的内容营销需要战略规划和持续执行。以下是 10 个经过验证的策略...",
      date: "2026-05-11 13:00",
      tone: "专业",
      words: 1500,
    },
    {
      id: 6,
      type: "ad",
      title: "母亲节特别活动文案",
      preview: "感恩母爱，温馨献礼。精选礼品限时优惠，为妈妈送上最贴心的祝福...",
      date: "2026-05-10 10:30",
      tone: "友好",
      words: 280,
    },
  ],
};

export function HistoryPage() {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const historyData = mockHistoryData[language];

  const filteredHistory = historyData.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.preview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || item.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleView = (item: typeof historyData[0]) => {
    toast.success(`${t("history.toast.view")}: ${item.title}`);
  };

  const handleCopy = (item: typeof historyData[0]) => {
    toast.success(`${t("history.toast.copied")}: ${item.title}`);
  };

  const handleDelete = (item: typeof historyData[0]) => {
    toast.success(`${t("history.toast.deleted")}: ${item.title}`);
  };

  const getTypeBadge = (type: string) => {
    const badges: Record<string, string> = {
      blog: t("history.type.blog"),
      ad: t("history.type.ad"),
      email: t("history.type.email"),
      social: t("history.type.social"),
    };
    return badges[type] || type;
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="mb-2 text-xl sm:text-2xl">{t("history.title")}</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {t("history.description")}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("history.search")}
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("history.filter.all")}</SelectItem>
            <SelectItem value="blog">{t("history.filter.blog")}</SelectItem>
            <SelectItem value="ad">{t("history.filter.ad")}</SelectItem>
            <SelectItem value="email">{t("history.filter.email")}</SelectItem>
            <SelectItem value="social">{t("history.filter.social")}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4">
        {filteredHistory.map((item) => {
          const Icon = typeIcons[item.type];
          return (
            <Card
              key={item.id}
              className="border-border/40 transition-all hover:shadow-lg hover:shadow-purple-500/5"
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-purple-500/10">
                  <Icon className="size-6 text-purple-400" />
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-medium leading-none">{item.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.preview}
                      </p>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="shrink-0">
                          <MoreVertical className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleView(item)}>
                          <Eye className="mr-2 size-4" />
                          {t("history.menu.view")}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopy(item)}>
                          <Copy className="mr-2 size-4" />
                          {t("history.menu.copy")}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(item)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="mr-2 size-4" />
                          {t("history.menu.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="secondary">{getTypeBadge(item.type)}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {t("history.tone")}: {item.tone}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.words} {t("history.words")}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredHistory.length === 0 && (
        <div className="flex min-h-[400px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
              <Search className="size-8 text-muted-foreground" />
            </div>
            <p className="font-medium">{t("history.empty")}</p>
            <p className="text-sm text-muted-foreground">
              {t("history.emptyDesc")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
