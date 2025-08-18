import { ReactNode } from "react";

interface TimelineItem {
  title: string;
  content: string | ReactNode;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative border-l border-gray-300 dark:border-gray-700 pl-6">
      {items.map((item, index) => (
        <div key={index} className="mb-10 ml-2">
          <span className="absolute -left-[10px] flex h-4 w-4 items-center justify-center rounded-full bg-[#0095FF] ring-background" />

          <div className="space-y-2">
            <h3 className="text-md font-light">{item.title}</h3>
            <div className="text-sm text-gray-300">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
