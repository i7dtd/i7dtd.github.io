import { SectionPage } from "@/components/site";
import { pageMetadata, publishedSections, type Section } from "@/lib/site";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ section: string }> };
const language = "en";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedSections.map((section) => ({ section }));
}

async function resolveSection(params: Props["params"]): Promise<Section> {
  const { section } = await params;
  return publishedSections.find((value) => value === section) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(language, await resolveSection(params));
}

export default async function Page({ params }: Props) {
  return <SectionPage language={language} section={await resolveSection(params)} />;
}
