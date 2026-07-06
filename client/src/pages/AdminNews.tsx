import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";
import { Trash2, Edit2, Plus } from "lucide-react";

export default function AdminNews() {
  const { user } = useAuth();
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({
    titleZhTW: "",
    titleZhCN: "",
    titleEn: "",
    descriptionZhTW: "",
    descriptionZhCN: "",
    descriptionEn: "",
    contentZhTW: "",
    contentZhCN: "",
    contentEn: "",
    categoryZhTW: "公司動態",
    categoryZhCN: "公司动态",
    categoryEn: "Company News",
    imageUrl: "",
  });

  const { data: newsList = [] } = trpc.news.list.useQuery();
  const createMutation = trpc.news.create.useMutation();
  const updateMutation = trpc.news.update.useMutation();
  const deleteMutation = trpc.news.delete.useMutation();

  // Only admin can access this page
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>Only administrators can access this page.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const handleSubmit = async () => {
    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
        });
      } else {
        await createMutation.mutateAsync(formData);
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        titleZhTW: "",
        titleZhCN: "",
        titleEn: "",
        descriptionZhTW: "",
        descriptionZhCN: "",
        descriptionEn: "",
        contentZhTW: "",
        contentZhCN: "",
        contentEn: "",
        categoryZhTW: "公司動態",
        categoryZhCN: "公司动态",
        categoryEn: "Company News",
        imageUrl: "",
      });
    } catch (error) {
      console.error("Error saving news:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("確定要刪除此新聞嗎？")) {
      try {
        await deleteMutation.mutateAsync({ id });
      } catch (error) {
        console.error("Error deleting news:", error);
      }
    }
  };

  const handleEdit = (newsItem: any) => {
    setFormData({
      titleZhTW: newsItem.titleZhTW,
      titleZhCN: newsItem.titleZhCN,
      titleEn: newsItem.titleEn,
      descriptionZhTW: newsItem.descriptionZhTW,
      descriptionZhCN: newsItem.descriptionZhCN,
      descriptionEn: newsItem.descriptionEn,
      contentZhTW: newsItem.contentZhTW || "",
      contentZhCN: newsItem.contentZhCN || "",
      contentEn: newsItem.contentEn || "",
      categoryZhTW: newsItem.categoryZhTW,
      categoryZhCN: newsItem.categoryZhCN,
      categoryEn: newsItem.categoryEn,
      imageUrl: newsItem.imageUrl || "",
    });
    setEditingId(newsItem.id);
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">新聞管理中心</h1>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingId(null);
                setFormData({
                  titleZhTW: "",
                  titleZhCN: "",
                  titleEn: "",
                  descriptionZhTW: "",
                  descriptionZhCN: "",
                  descriptionEn: "",
                  contentZhTW: "",
                  contentZhCN: "",
                  contentEn: "",
                  categoryZhTW: "公司動態",
                  categoryZhCN: "公司动态",
                  categoryEn: "Company News",
                  imageUrl: "",
                });
              }}>
                <Plus className="w-4 h-4 mr-2" />
                新增新聞
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? "編輯新聞" : "新增新聞"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">標題 (繁體中文)</label>
                  <Input
                    value={formData.titleZhTW}
                    onChange={(e) => setFormData({ ...formData, titleZhTW: e.target.value })}
                    placeholder="輸入繁體中文標題"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">標題 (簡體中文)</label>
                  <Input
                    value={formData.titleZhCN}
                    onChange={(e) => setFormData({ ...formData, titleZhCN: e.target.value })}
                    placeholder="輸入簡體中文標題"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Title (English)</label>
                  <Input
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    placeholder="Enter English title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">描述 (繁體中文)</label>
                  <Textarea
                    value={formData.descriptionZhTW}
                    onChange={(e) => setFormData({ ...formData, descriptionZhTW: e.target.value })}
                    placeholder="輸入繁體中文描述"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">描述 (簡體中文)</label>
                  <Textarea
                    value={formData.descriptionZhCN}
                    onChange={(e) => setFormData({ ...formData, descriptionZhCN: e.target.value })}
                    placeholder="輸入簡體中文描述"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Description (English)</label>
                  <Textarea
                    value={formData.descriptionEn}
                    onChange={(e) => setFormData({ ...formData, descriptionEn: e.target.value })}
                    placeholder="Enter English description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">分類 (繁體中文)</label>
                  <Input
                    value={formData.categoryZhTW}
                    onChange={(e) => setFormData({ ...formData, categoryZhTW: e.target.value })}
                    placeholder="公司動態 / 行業洞見 / 案例研究"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">分類 (簡體中文)</label>
                  <Input
                    value={formData.categoryZhCN}
                    onChange={(e) => setFormData({ ...formData, categoryZhCN: e.target.value })}
                    placeholder="公司动态 / 行业洞见 / 案例研究"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category (English)</label>
                  <Input
                    value={formData.categoryEn}
                    onChange={(e) => setFormData({ ...formData, categoryEn: e.target.value })}
                    placeholder="Company News / Insights / Case Studies"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">圖片 URL</label>
                  <Input
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </div>
                <Button onClick={handleSubmit} className="w-full">
                  {editingId ? "更新新聞" : "新增新聞"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4">
          {newsList.map((newsItem: any) => (
            <Card key={newsItem.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle>{newsItem.titleZhTW}</CardTitle>
                    <CardDescription>{newsItem.descriptionZhTW}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(newsItem)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(newsItem.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p>分類: {newsItem.categoryZhTW}</p>
                  <p>發佈時間: {new Date(newsItem.publishedAt).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
