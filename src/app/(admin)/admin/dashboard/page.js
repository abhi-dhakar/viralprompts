import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import StatCard from "@/components/admin/StatCard";
import {
  getTotalPrompts,
  getTotalUsers,
  getTotalLikes,
  getRecentPrompts,
} from "@/lib/actions/admin.actions";
import { PenSquare, Users, Heart, BotMessageSquare } from "lucide-react";

export default async function AdminDashboardPage() {
  // Fetch all data in parallel for maximum performance
  const [promptCount, userCount, likeCount, recentPrompts] = await Promise.all([
    getTotalPrompts(),
    getTotalUsers(),
    getTotalLikes(),
    getRecentPrompts(5),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            A quick overview of your platform.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/submit">
            <PenSquare className="mr-2 h-4 w-4" /> Add New Prompt
          </Link>
        </Button>
      </div>

      {/* Statistics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Prompts"
          value={promptCount}
          icon={BotMessageSquare}
        />
        <StatCard title="Total Users" value={userCount} icon={Users} />
        <StatCard title="Total Likes" value={likeCount} icon={Heart} />
      </div>

      {/* Recent Prompts Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Prompts</CardTitle>
          <CardDescription>
            The last 5 prompts submitted to the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Prompt</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Date Added</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPrompts.map((prompt) => (
                <TableRow key={prompt._id}>
                  <TableCell className="font-medium truncate max-w-xs">
                    <Link
                      href={`/prompts/${prompt.slug}`}
                      className="hover:underline"
                    >
                      {prompt.promptText}
                    </Link>
                  </TableCell>
                  <TableCell>{prompt.author?.name || "N/A"}</TableCell>
                  <TableCell>
                    {new Date(prompt.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
