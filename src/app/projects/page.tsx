import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ProjectsPage() {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center px-6 py-12"
    >
      <h2 className="text-3xl font-semibold mb-8">Projects</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-4xl">
        <Card className="rounded-2xl shadow-md border border-gray-700 bg-[#1B1B1B]">
          <CardHeader>
            <CardTitle>Project One</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-300">
              Short description about project one.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-700 bg-[#1B1B1B]">
          <CardHeader>
            <CardTitle>Project Two</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-300">
              Short description about project two.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-600">
          <CardHeader>
            <CardTitle>Project Three</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-300">
              Short description about project three.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md border border-gray-600">
          <CardHeader>
            <CardTitle>Project Four</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-300">
              Short description about project four.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
