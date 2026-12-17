import { Suspense } from "react";
import { EditLoader } from "@/components/edit-loader";

async function MemoEdit({ params }: { params: PageProps<"/memos/[id]/edit">["params"] }) {
  const { id } = await params;
  return <EditLoader id={id} />;
}

export default function MemoEditPage({ params }: PageProps<"/memos/[id]/edit">) {
  return (
    <Suspense fallback={null}>
      <MemoEdit params={params} />
    </Suspense>
  );
}
