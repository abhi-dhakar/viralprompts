"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PromptCard from "./PromptCard";

// This component receives the pre-fetched data as props from the server component
export default function ProfileTabs({ submittedPrompts, savedPrompts }) {
  return (
    <Tabs defaultValue="my-prompts" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="my-prompts">My Prompts</TabsTrigger>
        <TabsTrigger value="saved-prompts">Saved Prompts</TabsTrigger>
      </TabsList>

      <TabsContent value="my-prompts">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {submittedPrompts.length > 0 ? (
            submittedPrompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">
              You haven't submitted any prompts yet.
            </p>
          )}
        </div>
      </TabsContent>

      <TabsContent value="saved-prompts">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {savedPrompts.length > 0 ? (
            savedPrompts.map((prompt) => (
              <PromptCard key={prompt._id} prompt={prompt} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">
              You haven't saved any prompts yet.
            </p>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
}
